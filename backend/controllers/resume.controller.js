import Resume from "../models/resume.model.js";
import User from "../models/user.model.js";
import Job from "../models/job.model.js";
import { calculateATS } from "../utils/atsEngine.js";
import { generatePdfBuffer } from "../utils/pdfGenerator.js";
import { parseRawResumeToJSON } from "../utils/resumeParser.js";
import { optimizeResumeJSON } from "../utils/resumeOptimizer.js";
import { v2 as cloudinary } from "cloudinary";
import mammoth from "mammoth";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

// NOTE: Cloudinary should be configured with env vars (CLOUDINARY_URL or CLOUDINARY_CLOUD_NAME, etc.)

export const createOrUpdateResume = async (req, res) => {
  try {
    const { resumeId, data, jobId, title, templateId } = req.body;
    const userId = req.user?._id || "64b0f9c2d1b7a2b9f3e4c1a2"; // Fallback if no auth

    let atsScore = 0;
    let atsDetails = null;
    
    if (jobId) {
      const job = await Job.findById(jobId);
      if (job) {
        const result = calculateATS({ data }, job);
        atsScore = typeof result === 'number' ? result : result.score;
        atsDetails = result.details || null;
      }
    }

    if (resumeId) {
      const resume = await Resume.findOne({ _id: resumeId, userId: req.user._id });
      if (!resume) return res.status(404).json({ success: false, message: "Resume not found" });

      resume.data = data;
      resume.atsScore = atsScore;
      if (title) resume.title = title;
      if (templateId) resume.templateId = templateId;
      
      await resume.save();
      
      const payload = resume.toObject();
      payload.atsDetails = atsDetails;
      
      return res.status(200).json({ success: true, data: payload });
    } else {
      const newResume = new Resume({
        userId: req.user._id,
        title: title || "My Resume",
        data,
        atsScore
      });

      await newResume.save();
      
      const payload = newResume.toObject();
      payload.atsDetails = atsDetails;
      
      return res.status(201).json({ success: true, data: payload });
    }
  } catch (error) {
    console.error("Resume Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getResume = async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);
    if (!resume) return res.status(404).json({ success: false, message: "Resume not found" });
    res.status(200).json({ success: true, data: resume });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const generateAndUploadPdf = async (req, res) => {
  try {
    const { html, download, filename } = req.body;
    if (!html) return res.status(400).json({ success: false, message: "HTML is required" });
    
    const pdfBuffer = await generatePdfBuffer(html);
    
    // If direct download requested, send buffer immediately
    if (download) {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${filename || 'resume.pdf'}"`);
      return res.send(pdfBuffer);
    }

    // Otherwise, upload to Cloudinary (for preview/storage)
    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { resource_type: "raw", filename: `resume_${Date.now()}.pdf`, folder: "generated_resumes" }, 
        (error, result) => {
          if (result) resolve(result); else reject(error);
        }
      );
      stream.end(pdfBuffer);
    });

    return res.status(200).json({ success: true, url: uploadResult.secure_url });
  } catch (error) {
    console.error("PDF Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const uploadAndParseResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const userId = req.user._id;

    // 1. Extract raw text from file buffer
    let rawText = "";
    if (req.file.mimetype === "application/pdf") {
      const pdfData = await pdfParse(req.file.buffer);
      rawText = pdfData.text;
    } else if (
      req.file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      const docxData = await mammoth.extractRawText({ buffer: req.file.buffer });
      rawText = docxData.value;
    } else {
      return res.status(400).json({ success: false, message: "Unsupported file type. Use PDF or DOCX." });
    }

    if (!rawText || rawText.trim().length < 50) {
      return res.status(400).json({ success: false, message: "Could not extract enough text from the document." });
    }

    // 2. Upload original file to Cloudinary
    let fileUrl = "";
    if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_KEY !== 'your_cloudinary_api_key') {
      try {
        const uploadResult = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { resource_type: "raw", format: req.file.mimetype === "application/pdf" ? "pdf" : "docx", folder: "raw_resumes" }, 
            (error, result) => {
              if (result) resolve(result); else reject(error);
            }
          );
          stream.end(req.file.buffer);
        });
        fileUrl = uploadResult.secure_url;
      } catch (err) {
        console.warn("Cloudinary Upload failed, proceeding without URL:", err.message);
      }
    }

    // 3. AI Parsing to JSON
    const parsedJsonData = await parseRawResumeToJSON(rawText);

    // 4. Save to DB
    const newResume = new Resume({
      userId,
      data: parsedJsonData,
      generatedPdfUrl: fileUrl, // using this field temporally to store the original upload link too
      title: parsedJsonData.personalInfo?.name ? `${parsedJsonData.personalInfo.name} - Imported` : "Imported Resume"
    });

    await newResume.save();
    
    // Attach to user profile
    await User.findByIdAndUpdate(userId, { $push: { resumes: newResume._id } });

    res.status(200).json({ success: true, data: newResume });
  } catch (error) {
    console.error("Upload/Parse Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const optimizeResume = async (req, res) => {
  try {
    const { resumeId, jobId } = req.body;
    if (!resumeId || !jobId) return res.status(400).json({ success: false, message: "resumeId and jobId required" });
    
    const resume = await Resume.findById(resumeId);
    const job = await Job.findById(jobId);
    
    if (!resume || !job) return res.status(404).json({ success: false, message: "Resume or Job not found" });

    // Pass the full structured job instead of just the string
    const proposedData = await optimizeResumeJSON(resume.data, job);

    res.status(200).json({ success: true, original: resume.data, proposed: proposedData });
  } catch (error) {
    console.error("Optimize Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    res.status(200).json({ success: true, data: resumes });
  } catch (error) {
    console.error("Fetch All Resumes Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

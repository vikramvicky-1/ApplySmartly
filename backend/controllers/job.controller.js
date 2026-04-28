import Job from "../models/job.model.js";
import { scrapeJobWithBrowser, cleanDescription } from "../utils/scraper.js";
import { extractKeywords } from "../utils/atsEngine.js";
import { parseRawJobWithAI } from "../utils/jobParser.js";

export const scrapeJob = async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ success: false, message: "URL is required" });
    }

    const scraped = await scrapeJobWithBrowser(url);
    const cleanedDesc = cleanDescription(scraped.description);
    
    // AI Structured Parsing
    const parsedData = await parseRawJobWithAI(cleanedDesc);
    
    // Explicit validation: Is this even a job?
    if (parsedData.isJob === false) {
      return res.status(400).json({ success: false, message: "Provided URL does not appear to be a valid job posting." });
    }

    const generatedKeywords = parsedData.keywords && parsedData.keywords.length > 0 ? parsedData.keywords : extractKeywords(cleanedDesc);

    // Save to DB strictly with rich schema
    const newJob = new Job({
      userId: req.user?._id || "64b0f9c2d1b7a2b9f3e4c1a2",
      title: parsedData.title || scraped.title || "Unknown Title",
      company: parsedData.company || "Unknown Company",
      location: parsedData.location,
      skills: parsedData.skills,
      keywords: generatedKeywords,
      responsibilities: parsedData.responsibilities,
      requirements: parsedData.requirements,
      experience: parsedData.experience,
      education: parsedData.education,
      jobType: parsedData.jobType,
      remote: parsedData.remote,
      domain: parsedData.domain,
      rawDescription: cleanedDesc,
      description: cleanedDesc,
      extractedKeywords: generatedKeywords,
      source: "url",
      url
    });

    await newJob.save();

    res.status(200).json({
      success: true,
      data: newJob
    });
  } catch (error) {
    console.error("Scraping Error:", error);
    res.status(400).json({ success: false, message: error.message || "Invalid URL or scraping failed." });
  }
};

export const addManualJob = async (req, res) => {
  try {
    const { title, company, description, url, source } = req.body;
    
    if (!description || description.trim().length < 20) {
      return res.status(400).json({ success: false, message: "Job description not found or too short." });
    }

    const cleanedDesc = cleanDescription(description);

    // Run the manual text through the Advanced AI parser too!
    const parsedData = await parseRawJobWithAI(cleanedDesc);
    const generatedKeywords = parsedData.keywords && parsedData.keywords.length > 0 ? parsedData.keywords : extractKeywords(cleanedDesc);

    const newJob = new Job({
      userId: req.user?._id || "64b0f9c2d1b7a2b9f3e4c1a2",
      title: parsedData.title || title || "Unknown Title",
      company: parsedData.company || company || "Unknown Company",
      location: parsedData.location,
      skills: parsedData.skills,
      keywords: generatedKeywords,
      responsibilities: parsedData.responsibilities,
      requirements: parsedData.requirements,
      experience: parsedData.experience,
      education: parsedData.education,
      jobType: parsedData.jobType,
      remote: parsedData.remote,
      domain: parsedData.domain,
      rawDescription: cleanedDesc,
      description: cleanedDesc,
      extractedKeywords: generatedKeywords,
      source: source || "manual",
      url
    });

    await newJob.save();

    res.status(201).json({ success: true, data: newJob });
  } catch (error) {
    console.error("Add Job Error:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

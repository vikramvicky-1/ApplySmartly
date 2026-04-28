import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: String,
    templateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Template",
    },
    data: {
      personalInfo: {
        name: String,
        email: String,
        phone: String,
        linkedin: String,
        github: String,
        portfolio: String,
      },
      summary: String,
      skills: {
        type: mongoose.Schema.Types.Mixed,
        default: {},
      },
      experience: {
        type: [
          {
            title: String,
            company: String,
            location: String,
            startDate: String,
            endDate: String,
            description: String,
          },
        ],
        default: [],
      },
      education: {
        type: [
          {
            institution: String,
            degree: String,
            fieldOfStudy: String,
            startDate: String,
            endDate: String,
          },
        ],
        default: [],
      },
      projects: {
        type: [
          {
            name: String,
            link: String,
            techStack: [String],
            description: String,
          },
        ],
        default: [],
      },
      certifications: {
        type: [
          {
            name: String,
            issuer: String,
            date: String,
          },
        ],
        default: [],
      },
      achievements: {
        type: [
          {
            title: String,
            date: String,
            description: String,
          },
        ],
        default: [],
      },
      languages: {
        type: [
          {
            language: String,
            proficiency: String,
          },
        ],
        default: [],
      },
      interests: {
        type: [String],
        default: [],
      },
    },
    atsScore: {
      type: Number,
      default: 0,
    },
    atsBreakdown: {
      keywords: Number,
      formatting: Number,
      experience: Number,
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
    },
    generatedPdfUrl: String,
    version: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true },
);

const Resume = mongoose.model("Resume", resumeSchema);
export default Resume;

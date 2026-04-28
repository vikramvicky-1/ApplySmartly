import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  title: { type: String },
  company: { type: String },
  location: { type: String },
  skills: {
    hard: [String],
    tools: [String],
    soft: [String]
  },
  keywords: [String],
  responsibilities: [String],
  requirements: {
    mustHave: [String],
    goodToHave: [String]
  },
  experience: {
    years: { type: Number, default: 0 },
    level: { type: String }
  },
  education: [String],
  jobType: { type: String },
  remote: { type: Boolean, default: false },
  domain: { type: String },
  rawDescription: { type: String, required: true },
  
  // Backwards compatibility for MVP frontend components
  description: { type: String },
  extractedKeywords: [String],

  source: {
    type: String,
    enum: ["manual", "url"],
    default: "manual"
  },
  url: String
}, { timestamps: true });

const Job = mongoose.model("Job", jobSchema);
export default Job;

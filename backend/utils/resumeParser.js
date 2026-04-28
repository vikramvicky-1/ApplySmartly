import { GoogleGenerativeAI } from "@google/generative-ai";
import { sanitizeAIJSON } from "./aiHelper.js";

export const parseRawResumeToJSON = async (rawText) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Gemini API key is missing. Please configure GEMINI_API_KEY in backend/.env");
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ 
    model: process.env.GEMINI_MODEL || "gemini-1.5-flash",
    generationConfig: { responseMimeType: "application/json" }
  });

  try {
    const prompt = `
      You are an expert ATS resume parser. I will provide raw text extracted from a user's resume PDF/DOCX.
      Extract information strictly into a JSON object matching this schema.

      Schema:
      {
        "personalInfo": {
          "name": "string",
          "email": "string",
          "phone": "string",
          "linkedin": "string",
          "github": "string",
          "portfolio": "string"
        },
        "summary": "string",
        "skills": {
          "languages": ["string"],
          "frontend": ["string"],
          "backend": ["string"],
          "tools": ["string"],
          "softSkills": ["string"]
        },
        "experience": [
          {
            "title": "string",
            "company": "string",
            "location": "string",
            "startDate": "string",
            "endDate": "string",
            "description": "string"
          }
        ],
        "education": [
          {
            "institution": "string",
            "degree": "string",
            "fieldOfStudy": "string",
            "startDate": "string",
            "endDate": "string"
          }
        ],
        "projects": [
          {
            "name": "string",
            "link": "string",
            "techStack": ["string"],
            "description": "string"
          }
        ],
        "certifications": [
          {
            "name": "string",
            "issuer": "string",
            "date": "string"
          }
        ],
        "awards": [
          {
            "title": "string",
            "date": "string",
            "description": "string"
          }
        ],
        "languages": [
          {
            "language": "string",
            "proficiency": "string"
          }
        ],
        "interests": ["string"]
      }

      CRITICAL INSTRUCTIONS:
      - IMPORTANT: Output ONLY valid JSON. 
      - Do not include trailing commas in arrays or objects. 
      - Do not include any text before or after the JSON block.
      - If a field is not found, use an empty string or empty array as appropriate.

      Raw Resume Text:
      ${rawText}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    try {
      return JSON.parse(sanitizeAIJSON(text));
    } catch (parseError) {
      console.error("Failed to parse Gemini Resume JSON. Raw text length:", text.length);
      console.error("Sanitized text snippet:", sanitizeAIJSON(text).substring(0, 200) + "...");
      throw parseError;
    }
  } catch (error) {
    console.error("Gemini Resume Parsing Error:", error);
    throw new Error("Failed to parse resume into structured data via Gemini AI. The AI output may be malformed.");
  }
};


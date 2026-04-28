import { GoogleGenerativeAI } from "@google/generative-ai";
import { sanitizeAIJSON } from "./aiHelper.js";

export const parseRawJobWithAI = async (rawText) => {
  if (!process.env.GEMINI_API_KEY) {
    console.warn("Gemini API key missing, running fallback extraction.");
    // Fallback if no specific key
    return {
      title: "Unknown Job",
      company: "Unknown Company",
      location: "",
      skills: { hard: [], tools: [], soft: [] },
      responsibilities: [],
      requirements: { mustHave: [], goodToHave: [] },
      experience: { years: 0, level: "" },
      keywords: [],
      education: [],
      jobType: "",
      remote: false,
      domain: ""
    };
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ 
    model: process.env.GEMINI_MODEL || "gemini-1.5-flash",
    generationConfig: { responseMimeType: "application/json", temperature: 0.1 }
  });
  
  const prompt = `
    You are an elite Google Staff Engineer with 20+ years of experience. Your task is to extract the absolute core hiring signals from this job description.
    
    Job Description:
    ${rawText}

    Extract strictly into this format, omitting nothing where possible. If a value isn't found, leave text strings empty and numeric values 0.
    {
      "isJob": true,
      "title": "",
      "company": "",
      "location": "",
      "skills": {
        "hard": [],
        "tools": [],
        "soft": []
      },
      "responsibilities": [],
      "requirements": {
        "mustHave": [],
        "goodToHave": []
      },
      "experience": {
        "years": 0,
        "level": ""
      },
      "keywords": [],
      "education": [],
      "jobType": "",
      "remote": false,
      "domain": ""
    }

    CRITICAL EXTRACTION RULES:
    1. SKILLS vs STRATEGIC KEYWORDS: You MUST clearly split technical skills from strategic keywords.
        * skills.hard: Languages, core frameworks (e.g., "Python", "React", "Node.js").
        * skills.tools: Clouds, platforms, databases (e.g., "AWS", "BigQuery", "Terraform").
    2. THE 15-20 STRATEGIC KEYWORDS: Extract exactly 15 to 20 strategic hiring keywords. These include architectural patterns, methodologies, and domain expertise. 
        - EXAMPLES: "Microservices", "TDD", "Serverless", "Agile", "RESTful APIs", "Event-Driven Architecture", "Scalability", "Financial Services", "High-Throughput Systems", "Low Latency".
    3. NO DUPLICATION: Do NOT repeat technical skills in the keywords array. Keywords should be high-level "concepts" or "industry terms".
    4. NO EMPTY KEYWORDS: If the job description is short, infer the most relevant industry keywords based on the title and tech stack. 
    - Set "isJob" to true if the text is a job post.
    - IMPORTANT: Output ONLY valid JSON. No markdown, no commentary.
    `;


  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    try {
      const sanitized = sanitizeAIJSON(text);
      return JSON.parse(sanitized);
    } catch (parseError) {
      console.error("Failed to parse Gemini JSON output. Raw text:", text);
      console.error("Sanitized text:", sanitizeAIJSON(text));
      throw new Error(`AI returned invalid JSON: ${parseError.message}`);
    }
  } catch (error) {
    console.error("AI Job Parse Error (Gemini):", error);
    throw new Error(`Gemini Parsing Failed: ${error.message}`);
  }
};


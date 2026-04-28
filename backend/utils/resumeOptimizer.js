import { GoogleGenerativeAI } from "@google/generative-ai";
import { sanitizeAIJSON } from "./aiHelper.js";

export const optimizeResumeJSON = async (currentJson, job) => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Gemini API key missing");
  }

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  
  const systemInstruction = `You are a world-class Executive Technical Recruiter, a Google Staff Engineer with 20+ years of experience, and a Professor of English Literature with 50 years of experience.
Your purpose is to transform a candidate's resume into an elite masterpiece that justifies a top-tier salary ($1M - $1.5M / 1 Crore+ per month range).

STRICT WRITING & ENFORCEMENT RULES:
1. BOLDING ERROR FIX: You MUST highlight all extracted high-priority keywords and core technical skills using **bold formatting** (e.g. **Microservices**, **React**, **AWS**). This is MANDATORY. Make them pop!
2. PERSONA: Write with the eloquence of a master literary author and the precision of a top developer. Avoid robotic phrasing. Make sentences wise, human-sounding, and profoundly impactful. 
3. KEYWORD DISTRIBUTION (15-20): You MUST spread exactly 15 to 20 strategic hiring keywords across the entire resume:
    * 5-7 keywords in the Professional Summary.
    * 2-3 keywords/skills per Experience role. 
    * All 15+ keywords must appear in bullets or skills.
4. METRICS-FIRST: Every achievement MUST include a quantified metric (%, $, time saved, users reached). 
5. SKILL HEADINGS: Ensure skill categories use proper spacing ("Tools and Methodologies", "Cloud and DevOps").
6. ATS ANALYZER: Act as a Google internal ATS. Ensure the text is perfectly optimized to catch a recruiter's eye and score 95%+ in alignment.

OUTPUT: Return ONLY valid JSON matching the schema.`;

  const model = genAI.getGenerativeModel({ 
    model: process.env.GEMINI_MODEL || "gemini-1.5-flash",
    systemInstruction,
    generationConfig: { responseMimeType: "application/json", temperature: 0.3 }
  });
  
  const topKeywords = job.keywords && job.keywords.length > 0 ? job.keywords.slice(0, 15).join(', ') : '';

  const mainPrompt = `Optimize this resume for an elite ${job.title || 'target'} role at ${job.company || 'a top-tier firm'}.

JOB CONTEXT (THE TARGET):
Target Title: ${job.title || 'Unknown Title'}
Core Tech Requirements: ${job.skills?.hard?.join(', ') || ''}
Ecosystem & Tools: ${job.skills?.tools?.join(', ') || ''}
High-Priority Keywords: ${topKeywords}
Mission/Context: ${job.description ? job.description.substring(0, 1500) : 'Optimize for general excellence'}

RESUME DATA (THE SOURCE):
${JSON.stringify(currentJson, null, 2)}

TASK:
1. SUMMARY: Write a 3-line "Executive Summary" that positions the candidate as a high-value leader for THIS specific role. INTEGRATE at least 5 high-priority keywords naturally.
2. EXPERIENCE: Rewrite each role using the "Impact-First" framework. Start with a metric or a massive architectural win. Infuse relevant technical keywords from the TARGET list into these bullets. 
3. TECHNICAL SKILLS: Categorize skills into professional, spaced headings (e.g. "Programming Languages", "Tools and Methodologies", "Cloud and Platforms"). Ensure 100% of the target job's hard skills are represented here. 
4. PROJECTS: Rewrite project descriptions to focus on tech stack complexity and quantifiable outcomes (e.g. "Reduced latency by 40%").
5. KEYWORD MATCHING: You are the Google ATS. Ensure the "Match Score" for this resume against the Job Context will be 95%+.

OUTPUT: Return the FULL resume JSON object.`;


  try {
    const result = await model.generateContent(mainPrompt);
    const response = await result.response;
    const text = response.text();
    
    try {
      const sanitized = sanitizeAIJSON(text);
      return JSON.parse(sanitized);
    } catch (parseError) {
      console.error("Failed to parse Gemini Optimization JSON. Raw text:", text);
      console.error("Sanitized text:", sanitizeAIJSON(text));
      throw new Error(`AI Optimization returned invalid JSON: ${parseError.message}`);
    }
  } catch (error) {
    console.error("Gemini Optimization Error:", error);
    throw new Error(`Optimization Failed: ${error.message}`);
  }
};


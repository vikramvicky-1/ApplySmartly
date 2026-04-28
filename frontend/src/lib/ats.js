// Weights matching the backend for consistency
const weights = {
  hardSkills: 0.35,  // Strict Core
  tools: 0.15,       // Ecosystem
  keywords: 0.25,    // Strategic Signal (High weight for elite roles)
  responsibilities: 0.15,
  experience: 0.05,
  education: 0.03,
  softSkills: 0.02
};

const normalizeTerm = (term) => {
  if (!term) return "";
  return term
    .toLowerCase()
    .trim()
    .replace(/[.\s]/g, "") // Keep hyphens but remove dots and spaces (Node.js -> nodejs)
    .replace(/js$/, "");      // remove 'js' suffix for more aggressive matching
};

const calculateCategoryMatch = (resumeStr, normalizedResumeStr, targetArray) => {
  if (!targetArray || targetArray.length === 0) return { score: 1.0, matched: [], missing: [] }; 
  let count = 0;
  let matched = [];
  let missing = [];
  
  targetArray.forEach(item => {
    const term = item.toLowerCase();
    const normTerm = normalizeTerm(term);
    
    // Try exact first, then normalized
    if (resumeStr.includes(term) || normalizedResumeStr.includes(normTerm)) {
      count++;
      matched.push(item);
    } else {
      missing.push(item);
    }
  });
  
  return {
    score: count / targetArray.length,
    matched,
    missing
  };
};

export const calculateLocalATS = (resumeData, job) => {
  if (!job || !resumeData) return { score: 0, details: null };
  
  const resumeStr = JSON.stringify(resumeData).toLowerCase();
  const normalizedResumeStr = normalizeTerm(resumeStr);

  const hardSkillsMatch = calculateCategoryMatch(resumeStr, normalizedResumeStr, job.skills?.hard);
  const toolsMatch = calculateCategoryMatch(resumeStr, normalizedResumeStr, job.skills?.tools);
  const softSkillsMatch = calculateCategoryMatch(resumeStr, normalizedResumeStr, job.skills?.soft);
  const keywordsMatch = calculateCategoryMatch(resumeStr, normalizedResumeStr, job.keywords);
  const respMatch = calculateCategoryMatch(resumeStr, normalizedResumeStr, job.responsibilities);

  // Job Title Match Details
  const currentTitle = resumeData.experience?.[0]?.title || "Not Found";
  
  // Education Match Details
  const requiredEd = job.requirements?.education?.[0] || job.education?.[0] || "Degree";
  const currentEd = resumeData.education?.[0]?.degree || "Not Found";
  const edMatchData = calculateCategoryMatch(resumeStr, normalizedResumeStr, job.education);
  const edMatchScore = (edMatchData.score > 0 || resumeData.education?.length > 0) ? 1.0 : 0;

  const experienceScore = (resumeData.experience?.length > 0) ? 1.0 : 0;

  let rawScore = 
    (hardSkillsMatch.score * weights.hardSkills) +
    (toolsMatch.score * weights.tools) +
    (softSkillsMatch.score * weights.softSkills) +
    (keywordsMatch.score * weights.keywords) +
    (respMatch.score * weights.responsibilities) +
    (experienceScore * weights.experience) +
    (edMatchScore * weights.education);

  let finalScorePercent = Math.round(rawScore * 100);

  // Elite Zone Clamping (90-96) - Synchronized with Backend
  if (finalScorePercent >= 75) {
    finalScorePercent = 90 + Math.round(((finalScorePercent - 75) / 25) * 6);
  } else if (finalScorePercent > 0) {
    finalScorePercent = Math.min(89, Math.round(finalScorePercent * 1.1));
  }

  return {
    score: finalScorePercent,
    details: {
      hardSkills: hardSkillsMatch,
      tools: toolsMatch,
      softSkills: softSkillsMatch,
      keywords: keywordsMatch,
      titleMatch: {
        isMatched: job.title && resumeData.experience?.length > 0 ? 
          resumeData.experience.some(exp => {
            const expTitle = (exp.title || "").toLowerCase();
            const target = job.title.toLowerCase();
            return expTitle.includes(target) || target.includes(expTitle.replace("intern", "").trim());
          }) : false,
        current: currentTitle,
        required: job.title
      },
      educationMatch: {
        isMatched: edMatchScore === 1.0,
        current: currentEd,
        required: requiredEd
      }
    }
  };
};

/**
 * Sanitizes AI-generated text to ensure it's a valid JSON string.
 * Removes markdown code blocks, trailing commas, and potential commentary.
 */
export const sanitizeAIJSON = (text) => {
  if (!text) return "{}";
  
  let cleaned = text.trim();
  
  // 1. Remove markdown code blocks (e.g., ```json ... ```)
  // Use a more robust regex that handles potential text before/after
  const codeBlockRegex = /```(?:json)?\s*([\s\S]*?)\s*```/;
  const match = cleaned.match(codeBlockRegex);
  if (match && match[1]) {
    cleaned = match[1].trim();
  }

  // 2. Extract strictly between first { and last } if it looks like an object
  // or [ and ] if it looks like an array
  const firstBrace = cleaned.indexOf('{');
  const firstBracket = cleaned.indexOf('[');
  const start = (firstBrace !== -1 && (firstBracket === -1 || firstBrace < firstBracket)) ? firstBrace : firstBracket;
  
  const lastBrace = cleaned.lastIndexOf('}');
  const lastBracket = cleaned.lastIndexOf(']');
  const end = (lastBrace !== -1 && (lastBracket === -1 || lastBrace > lastBracket)) ? lastBrace : lastBracket;

  if (start !== -1 && end !== -1 && end > start) {
    cleaned = cleaned.substring(start, end + 1);
  }

  // 3. Fix common JSON errors
  
  // Remove trailing commas in arrays and objects: [1, 2, ] -> [1, 2]
  cleaned = cleaned.replace(/,(\s*[\]}])/g, '$1');
  
  // Remove potential comments (AI sometimes adds them despite instructions)
  // Single line comments
  cleaned = cleaned.replace(/^[ \t]*\/\/.*/gm, '');
  // Inline comments (careful not to match URLs)
  cleaned = cleaned.replace(/([^:])\/\/.*/g, '$1');
  // Block comments
  cleaned = cleaned.replace(/\/\*[\s\S]*?\*\//g, '');

  // 4. Final safety trim
  cleaned = cleaned.trim();

  // If the string is empty or invalid, return a safe fallback
  if (!cleaned || (!cleaned.startsWith('{') && !cleaned.startsWith('['))) {
    return "{}";
  }

  return cleaned;
};


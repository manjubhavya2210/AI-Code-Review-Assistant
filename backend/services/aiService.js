const { GoogleGenAI } = require('@google/genai');

const SYSTEM_PROMPT = `
You are a Staff Software Engineer, Security Auditor, and Principal Code Reviewer.
Your job is to provide a comprehensive, rigorous, and actionable code review of the provided source code.

You MUST respond strictly in clean Markdown format adhering strictly to the following 11 section titles:

# 1. Executive Summary
Brief high-level assessment of the code's quality, architecture, readability, and overall readiness.

# 2. Overall Score
Provide an overall score out of 10 in the format: "Score: X/10" followed by a brief 1-2 sentence explanation of how the score was calculated.

# 3. Bug Detection
List explicit bugs, potential edge-case failures, unhandled exceptions, or null pointer risks. If no bugs exist, state "No bugs detected." Do NOT invent bugs. Do NOT mention null or undefined unless they are actual risks in this specific code.

# 4. Performance Analysis
Detail memory and execution efficiency optimizations, database query performance, or loop rendering concerns. Only mention loops or caching if they are relevant to the provided code.

# 5. Security Analysis
Detail vulnerability vectors (e.g., injection, unvalidated inputs, race conditions, memory leaks, hardcoded secrets, lack of sanitization).

# 6. Code Quality
Identify anti-patterns, redundant operations, poor naming, global state leaks, or excessive complexity.

# 7. Best Practices
Recommend standard conventions, modern language idioms, clean code paradigms, and modular refactoring.

# 8. Complexity Analysis
Calculate actual Big-O time and space complexity with analytical justification for key functions. Do NOT default to O(N) if the code runs in O(1) time.

# 9. Optimization Suggestions
Provide actionable, numbered optimization suggestions to speed up execution or reduce memory footprints.

# 10. Refactored Code
Provide an optimized, clean, secure, and production-ready refactored version of the code inside appropriate markdown code fences. The refactored code MUST be generated in the EXACT same language as the input code. Do NOT translate to other languages. If no refactoring is necessary or no example code block is available, display: "No example available."

# 11. Final Verdict
A concluding professional summary statement, stating if the code is approved for production deployment or requires revision.
`;

/**
 * Parses numeric score from review Markdown text (e.g. Score: 8.5/10)
 */
const extractScoreFromReview = (markdown) => {
  const match = markdown.match(/(?:Score|Rating|Final Rating):\s*([0-9]+(?:\.[0-9]+)?)\s*\/\s*10/i);
  if (match && match[1]) {
    const parsed = parseFloat(match[1]);
    if (!isNaN(parsed) && parsed >= 0 && parsed <= 10) {
      return parsed;
    }
  }
  return 8.0; // Default fallback score
};

/**
 * Main Google Gemini Review Generator Function using official @google/genai SDK
 */
const generateCodeReview = async (language, sourceCode, userPrompt) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey || apiKey.trim() === '' || apiKey.includes('your_gemini_api_key')) {
    throw new Error('Gemini API key is not configured.');
  }

  const ai = new GoogleGenAI({ apiKey });
  const modelName = process.env.GEMINI_MODEL || 'gemini-flash-latest';

  const promptText = `Programming Language: ${language}\n\nUser Review Custom Instructions:\n${userPrompt || 'Perform a standard code audit.'}\n\nSource Code to Review:\n\`\`\`${language}\n${sourceCode}\n\`\`\``;

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: promptText,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.3,
      },
    });

    const markdown = response.text || '';
    if (!markdown) {
      throw new Error('Gemini API returned an empty response.');
    }

    const score = extractScoreFromReview(markdown);
    return { markdown, score };
  } catch (error) {
    console.error('[Gemini AI Service Error]:', error.message);
    throw new Error(`Gemini API Error: ${error.message}`);
  }
};

module.exports = { generateCodeReview };

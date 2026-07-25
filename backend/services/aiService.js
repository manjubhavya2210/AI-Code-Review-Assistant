const OpenAI = require('openai');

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
 * Main Code Review Generator using OpenRouter API
 */
const generateCodeReview = async (language, sourceCode, userPrompt) => {
  const apiKey = process.env.OPENROUTER_API_KEY;
  const modelName = process.env.OPENROUTER_MODEL || 'google/gemini-2.5-flash';

  if (!apiKey || apiKey.trim() === '' || apiKey.includes('your_openrouter_api_key')) {
    throw new Error(
      'OPENROUTER_API_KEY is not configured. Please add OPENROUTER_API_KEY=sk-or-v1-... in backend/.env.'
    );
  }

  const openai = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: apiKey,
    defaultHeaders: {
      'HTTP-Referer': process.env.CLIENT_URL || 'http://localhost:5173',
      'X-Title': 'AI Code Review Assistant',
    },
  });

  const promptText = `Programming Language: ${language}\n\nUser Review Custom Instructions:\n${userPrompt || 'Perform a standard code audit.'}\n\nSource Code to Review:\n\`\`\`${language}\n${sourceCode}\n\`\`\``;

  try {
    const response = await openai.chat.completions.create({
      model: modelName,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: promptText },
      ],
      temperature: 0.3,
      max_tokens: 3500,
    });

    const markdown = response.choices?.[0]?.message?.content || '';
    if (!markdown) {
      throw new Error('OpenRouter returned an empty completion response.');
    }

    const score = extractScoreFromReview(markdown);
    return { markdown, score };
  } catch (error) {
    console.error('===== OPENROUTER SERVICE ERROR =====');
    console.error(error);
    console.error('===================================');

    const errStr = String(error.message || '');
    throw new Error(`OpenRouter Code Review Failed: ${errStr}`);
  }
};

module.exports = { generateCodeReview };

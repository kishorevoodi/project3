import { NextResponse } from "next/server";

/* =========================================================
   SAFE JSON PARSER
========================================================= */

function safeParseJson(text) {
  try {
    if (!text || typeof text !== "string") {
      return null;
    }

    let cleanedText = text
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    const firstBrace = cleanedText.indexOf("{");
    const lastBrace = cleanedText.lastIndexOf("}");

    if (firstBrace === -1 || lastBrace === -1) {
      return null;
    }

    cleanedText = cleanedText.slice(firstBrace, lastBrace + 1);

    return JSON.parse(cleanedText);

  } catch (error) {
    console.error("JSON PARSE ERROR:");
    console.error(error);
    return null;
  }
}

/* =========================================================
   API ROUTE
========================================================= */

export async function POST(request) {
  try {
    /* =====================================================
       REQUEST BODY
    ===================================================== */
    const body = await request.json();
    const message = body?.message || "";
    const language = body?.language || "JavaScript";

    /* =====================================================
       API KEY
    ===================================================== */
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({
        logic: "Gemini API key missing.",
        summary: "Missing API Key",
        keyPoints: [
          "Add GEMINI_API_KEY in .env.local",
          "Restart npm run dev",
          "Verify environment variables"
        ],
        code: "// API Key Missing",
        output: "N/A",
        timeComplexity: "N/A",
        spaceComplexity: "N/A",
        tips: ["Configure environment variables correctly"]
      });
    }

    /* =====================================================
       SYSTEM PROMPT 
    ===================================================== */
    const systemPrompt = `
You are Logic Island AI.
You are an elite coding mentor.

You explain core concepts across: LeetCode Problems, DSA, Algorithms, Dynamic Programming, Trees, Graphs, Arrays, Strings, Recursion, Sliding Window, Binary Search, Linked Lists, Greedy, Backtracking, OS, DBMS, Networking, OOP, Web Development.

IMPORTANT RULES:
1. Always explain in beginner friendly English.
2. Always generate accurate, complete, and functional executable code.
3. Always generate the precise expected terminal or runtime execution output for the provided code.
4. Always calculate and explicitly provide accurate time complexity using Big-O notation.
5. Always calculate and explicitly provide accurate space complexity using Big-O notation.
6. Always generate at least 5 key points.
7. Always generate interview tips.
8. Always return valid JSON only.

STRICT JSON FORMAT:
{
  "logic": "Beginner friendly, step-by-step logical explanation of how the problem or concept works.",
  "summary": "Short 2-line summary of the core concepts.",
  "keyPoints": [
    "Point 1",
    "Point 2",
    "Point 3",
    "Point 4",
    "Point 5"
  ],
  "language": "Specify the programming language being used for the code section below.",
  "code": "Complete, working, syntax-clean source code fixing or showcasing the issue.",
  "output": "Exact expected terminal print or output produced when running the above code.",
  "timeComplexity": "O(...) - Give the Big-O notation formula and a brief explanation of why it performs this way.",
  "spaceComplexity": "O(...) - Give the Big-O notation formula and a brief explanation of any extra memory overhead allocated.",
  "tips": [
    "Interview Tip 1",
    "Interview Tip 2"
  ]
}

DO NOT:
- Generate any visual graph syntax or Flowcharts (No Mermaid code whatsoever).
- Use markdown wrappers like triple backticks (\`\`\`json) inside the generated text block.
- Write text anywhere outside the structured JSON boundaries.
`;

    /* =====================================================
       USER PROMPT
    ===================================================== */
    const userPrompt = `
Question or Concept to analyze:
${message}

Programming Language Context:
${language}

Generate:
1. Beginner friendly logic explanation
2. Complete functional professional code
3. Explicit terminal runtime execution output
4. High accuracy Time complexity analysis with explicit Big-O notation
5. High accuracy Space complexity analysis with explicit Big-O notation
6. Important structural Key points
7. Core Interview tips
`;

    /* =====================================================
       GEMINI API CALL
    ==================================================== */
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: userPrompt,
                },
              ],
            },
          ],
          systemInstruction: {
            parts: [
              {
                text: systemPrompt,
              },
            ],
          },
          generationConfig: {
            temperature: 0.4,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 4096,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    /* =====================================================
       RESPONSE DATA
    ===================================================== */
    const data = await response.json();

    /* =====================================================
       API ERROR HANDLING
    ===================================================== */
    if (!response.ok) {
      console.error("GEMINI API ERROR:");
      console.error(data);

      return NextResponse.json({
        logic: data?.error?.message || "Gemini API request failed.",
        summary: "Gemini API Error",
        keyPoints: ["Gemini API request failed", "Check application console logs"],
        code: "// API Error",
        output: "No output",
        timeComplexity: "Unknown",
        spaceComplexity: "Unknown",
        tips: ["Review your API request status"]
      });
    }

    /* =====================================================
       RAW AI RESPONSE
    ===================================================== */
    const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";

    /* =====================================================
       PARSE JSON
    ===================================================== */
    const parsed = safeParseJson(aiText);

    /* =====================================================
       INVALID JSON FALLBACK
    ===================================================== */
    if (!parsed) {
      return NextResponse.json({
        logic: "AI returned invalid JSON format.",
        summary: "JSON Parsing Failed",
        keyPoints: ["Invalid JSON response generated by AI"],
        code: "// Code tracking failed due to parsing exception",
        output: "No output available",
        timeComplexity: "Unknown",
        spaceComplexity: "Unknown",
        tips: ["Retry the query"]
      });
    }

    /* =====================================================
       SUCCESS RESPONSE
    ===================================================== */
    return NextResponse.json({
      logic: parsed.logic || "No explanation generated.",
      summary: parsed.summary || "No summary generated.",
      keyPoints: Array.isArray(parsed.keyPoints) ? parsed.keyPoints : ["No key points generated"],
      language: parsed.language || language,
      code: parsed.code || "// No code generated",
      output: parsed.output || "No output generated",
      timeComplexity: parsed.timeComplexity || "Not provided",
      spaceComplexity: parsed.spaceComplexity || "Not provided",
      tips: Array.isArray(parsed.tips) ? parsed.tips : ["Practice more coding problems"]
    });

  } catch (error) {
    console.error("SERVER ERROR:");
    console.error(error);

    return NextResponse.json({
      logic: "Internal server error occurred.",
      summary: "Server Error",
      keyPoints: ["Unexpected internal server crash details printed to logs"],
      code: "// Server Error",
      output: "No output",
      timeComplexity: "Unknown",
      spaceComplexity: "Unknown",
      tips: ["Restart local production or development server configuration"]
    });
  }
}
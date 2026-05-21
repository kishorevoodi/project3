"use client";

import { motion } from "framer-motion";

export default function SmartQuestionAnalyzer({
  analysis,
  isLoading,
}) {
  // -------------------------------
  // Loading State
  // -------------------------------

  if (isLoading) {
    return (
      <div className="h-full rounded-2xl bg-white/80 p-6 overflow-auto border border-slate-200 shadow-sm">
        <p className="text-slate-700 font-semibold text-lg">
          🤖 AI is analyzing your question...
        </p>

        <div className="mt-5 space-y-3 animate-pulse">
          <div className="h-4 bg-slate-200 rounded w-full"></div>
          <div className="h-4 bg-slate-200 rounded w-5/6"></div>
          <div className="h-4 bg-slate-200 rounded w-4/6"></div>

          <div className="h-40 bg-slate-200 rounded-xl mt-6"></div>
        </div>
      </div>
    );
  }

  // -------------------------------
  // Empty State
  // -------------------------------

  if (!analysis) {
    return (
      <div className="h-full rounded-2xl bg-white/80 p-6 overflow-auto border border-slate-200 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-800">
          🧠 AI Analysis Panel
        </h2>

        <p className="text-slate-600 mt-3">
          Ask any coding or computer science question.
        </p>

        <ul className="mt-6 text-sm text-slate-700 space-y-3">
          <li>✅ Beginner Friendly Explanation</li>
          <li>✅ Professional Code Snippets</li>
          <li>✅ Expected Execution Output</li>
          <li>✅ Precise Time & Space Complexity</li>
          <li>✅ Core Interview Tips</li>
        </ul>
      </div>
    );
  }

  // -------------------------------
  // Main UI
  // -------------------------------

  return (
    <motion.div
      className="h-full overflow-y-auto rounded-2xl p-6 border border-white/30 shadow-xl"
      style={{
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {/* ========================================= */}
      {/* TITLE */}
      {/* ========================================= */}

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800">
          🧠 AI Analysis
        </h2>

        <p className="text-sm text-slate-500 mt-1">
          Beginner friendly explanation with working code & complexity analysis
        </p>
      </div>

      {/* ========================================= */}
      {/* EXPLANATION */}
      {/* ========================================= */}

      <section className="mb-8">
        <h3 className="text-lg font-bold text-slate-800 mb-3">
          💡 Explanation
        </h3>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="text-sm text-slate-700 leading-7 whitespace-pre-wrap">
            {analysis.logic || "No explanation available"}
          </p>
        </div>
      </section>

      {/* ========================================= */}
      {/* SUMMARY */}
      {/* ========================================= */}

      <section className="mb-8">
        <h3 className="text-lg font-bold text-slate-800 mb-3">
          📌 Summary
        </h3>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <p className="text-sm text-slate-700">
            {analysis.summary || "No summary available"}
          </p>
        </div>
      </section>

      {/* ========================================= */}
      {/* KEY POINTS */}
      {/* ========================================= */}

      <section className="mb-8">
        <h3 className="text-lg font-bold text-slate-800 mb-3">
          📚 Key Points
        </h3>

        <div className="space-y-3">
          {analysis.keyPoints?.length > 0 ? (
            analysis.keyPoints.map((point, index) => (
              <motion.div
                key={index}
                className="bg-slate-100 border border-slate-200 rounded-xl p-3 text-sm text-slate-700"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                ✅ {point}
              </motion.div>
            ))
          ) : (
            <div className="bg-slate-100 rounded-xl p-3 text-sm text-slate-600">
              No key points available
            </div>
          )}
        </div>
      </section>

      {/* ========================================= */}
      {/* CODE */}
      {/* ========================================= */}

      <section className="mb-8">
        <h3 className="text-lg font-bold text-slate-800 mb-3">
          💻 Professional Code
        </h3>

        <div className="bg-[#0f172a] rounded-2xl overflow-hidden border border-slate-800">
          <div className="bg-slate-900 px-4 py-2 border-b border-slate-700 text-xs text-slate-300">
            {analysis.language || "Code"}
          </div>

          <pre className="p-4 overflow-x-auto text-sm text-green-300 leading-7">
            <code>
              {analysis.code || "// No code available"}
            </code>
          </pre>
        </div>
      </section>

      {/* ========================================= */}
      {/* OUTPUT */}
      {/* ========================================= */}

      <section className="mb-8">
        <h3 className="text-lg font-bold text-slate-800 mb-3">
          🖥️ Expected Output
        </h3>

        <div className="bg-black rounded-2xl border border-slate-800 overflow-hidden">
          <div className="bg-slate-900 px-4 py-2 border-b border-slate-700 text-xs text-slate-300">
            Terminal Output
          </div>

          <pre className="p-4 text-sm text-green-400 overflow-x-auto whitespace-pre-wrap">
            {analysis.output || "No output available"}
          </pre>
        </div>
      </section>

      {/* ========================================= */}
      {/* COMPLEXITY ANALYSIS */}
      {/* ========================================= */}

      <section className="mb-8">
        <h3 className="text-lg font-bold text-slate-800 mb-3">
          ⚡ Complexity Analysis
        </h3>

        <div className="space-y-3">
          <div className="bg-slate-100 border border-slate-200 rounded-xl p-4 text-sm text-slate-700">
            ⏱️ <span className="font-semibold">Time Complexity:</span>
            <span className="font-bold ml-2 text-slate-900">
              {analysis.timeComplexity || "Not Available"}
            </span>
          </div>

          <div className="bg-slate-100 border border-slate-200 rounded-xl p-4 text-sm text-slate-700">
            🧠 <span className="font-semibold">Space Complexity:</span>
            <span className="font-bold ml-2 text-slate-900">
              {analysis.spaceComplexity || "Not Available"}
            </span>
          </div>
        </div>
      </section>

      {/* ========================================= */}
      {/* INTERVIEW TIPS */}
      {/* ========================================= */}

      <section>
        <h3 className="text-lg font-bold text-slate-800 mb-3">
          🎯 Interview Tips
        </h3>

        <div className="space-y-3">
          {analysis.tips?.length > 0 ? (
            analysis.tips.map((tip, index) => (
              <motion.div
                key={index}
                className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-slate-700"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                💡 {tip}
              </motion.div>
            ))
          ) : (
            <div className="bg-slate-100 border border-slate-200 rounded-xl p-4 text-sm text-slate-600">
              No interview tips available
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
}
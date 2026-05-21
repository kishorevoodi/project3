"use client";

import { motion } from "framer-motion";

export default function OutputBox({
  code = "",
  output = "",
  language = "JavaScript",
  isLoading = false,
}) {

  return (
    <motion.div
      className="h-full rounded-2xl overflow-hidden flex flex-col"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        background: "rgba(255,255,255,0.88)",
        backdropFilter: "blur(18px)",
        border: "1px solid rgba(255,255,255,0.5)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
      }}
    >

      {/* HEADER */}

      <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">

        <div>
          <h2 className="text-lg font-bold text-slate-800">
            💻 AI Generated Code
          </h2>

          <p className="text-xs text-slate-500 mt-1">
            Beginner friendly + professional
          </p>
        </div>

        <div className="px-3 py-1 rounded-full bg-slate-800 text-white text-xs font-semibold">
          {language}
        </div>

      </div>

      {/* BODY */}

      <div className="flex-1 overflow-y-auto p-4 space-y-5">

        {isLoading ? (

          <div className="space-y-4">

            <motion.div
              className="h-6 rounded bg-slate-200"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />

            <motion.div
              className="h-52 rounded bg-slate-100"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />

          </div>

        ) : (

          <>
            {/* CODE */}

            <div>

              <h3 className="text-sm font-bold text-slate-700 mb-2">
                🧠 Source Code
              </h3>

              <pre
                className="rounded-xl p-4 text-sm overflow-x-auto"
                style={{
                  background: "#0f172a",
                  color: "#e2e8f0",
                }}
              >
                <code>
                  {code || "// Ask a coding question"}
                </code>
              </pre>

            </div>

            {/* OUTPUT */}

            <div>

              <h3 className="text-sm font-bold text-slate-700 mb-2">
                ⚡ Program Output
              </h3>

              <div
                className="rounded-xl p-4 text-sm whitespace-pre-wrap"
                style={{
                  background: "#111827",
                  color: "#22c55e",
                  minHeight: "120px",
                }}
              >
                {output || "No output generated"}
              </div>

            </div>
          </>

        )}

      </div>

    </motion.div>
  );
}
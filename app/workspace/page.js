"use client";

import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { motion } from "framer-motion";

import AnimalAvatarSystem from "@/components/ui/AnimalAvatarSystem";
import OutputBox from "@/components/workspace/OutputBox";
import SmartQuestionAnalyzer from "@/components/workspace/SmartQuestionAnalyzer";

export default function LogicIslandWorkspace() {
  const { data: session } = useSession();

  const [inputMessage, setInputMessage] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState("JavaScript");

  const [latestCode, setLatestCode] = useState("");
  const [latestOutput, setLatestOutput] = useState("");

  const [analysis, setAnalysis] = useState({
    logic: "",
    keyPoints: [],
    summary: "",
    language: "",
    code: "",
    output: "",
    timeComplexity: "",
    spaceComplexity: "",
    tips: [],
  });

  const [currentAvatar, setCurrentAvatar] = useState("FOX");
  const [isLoadingAnalysis, setIsLoadingAnalysis] = useState(false);

  const [chatHistory, setChatHistory] = useState([
    {
      role: "ai",
      text: "🏄 Welcome to Logic Island! Ask me any coding, DSA, OS, DBMS, Networking, or Computer Science question.",
    },
  ]);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!inputMessage.trim()) return;

    const userMessage = {
      role: "user",
      text: inputMessage,
    };

    const updatedHistory = [...chatHistory, userMessage];

    setChatHistory(updatedHistory);
    setInputMessage("");
    setIsLoadingAnalysis(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: inputMessage,
          language: preferredLanguage,
        }),
      });

      const data = await response.json();

      console.log("AI RESPONSE:", data);

      setAnalysis({
        logic: data.logic || "",
        keyPoints: data.keyPoints || [],
        summary: data.summary || "",
        language: data.language || preferredLanguage,
        code: data.code || "",
        output: data.output || "",
        timeComplexity: data.timeComplexity || "",
        spaceComplexity: data.spaceComplexity || "",
        tips: data.tips || [],
      });

      setLatestCode(data.code || "");
      setLatestOutput(data.output || "");

      const aiMessage = {
        role: "ai",
        text: data.logic || "I analyzed your question successfully.",
      };

      setChatHistory([...updatedHistory, aiMessage]);
    } catch (error) {
      console.error("CHAT ERROR:", error);

      setChatHistory([
        ...updatedHistory,
        {
          role: "ai",
          text: "🌊 Server connection failed. Please try again.",
        },
      ]);
    } finally {
      setIsLoadingAnalysis(false);
    }
  };

  return (
    <div className="w-full h-screen bg-gradient-to-br from-slate-100 via-slate-200 to-yellow-100 flex flex-col overflow-hidden">

      {/* HEADER */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="px-8 py-4 flex justify-between items-center border-b border-slate-300 bg-white/70 backdrop-blur-md z-40 flex-shrink-0"
      >
        <div className="flex items-center gap-4">
          <div className="text-3xl">💻</div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">
              Logic Island
            </h1>
            <p className="text-xs text-slate-500">
              AI Coding Mentor
            </p>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <span className="text-sm text-slate-700 font-medium whitespace-nowrap">
            👋 {session?.user?.name || "Surfer"}
          </span>

          {/* Isolated flex container wrapper */}
          <div className="relative flex-shrink-0 w-12 h-12 flex items-center justify-center">
            <AnimalAvatarSystem
              currentAvatar={currentAvatar}
              onAvatarSelect={(avatar) => setCurrentAvatar(avatar)}
            />
          </div>

          <button
            onClick={() =>
              signOut({
                redirect: true,
                callbackUrl: "/login",
              })
            }
            className="px-4 py-2 rounded-lg bg-slate-700 text-white text-sm hover:bg-slate-800 flex-shrink-0 transition-colors"
          >
            Logout
          </button>
        </div>
      </motion.header>

      {/* MAIN CONTENT CONTAINER */}
      <div className="flex flex-1 gap-4 p-4 overflow-hidden w-full max-w-[100vw]">

        {/* LEFT PANEL */}
        <div className="w-1/3 flex flex-col min-w-[250px]">
          <OutputBox
            code={latestCode}
            output={latestOutput}
            language={preferredLanguage}
            isLoading={isLoadingAnalysis}
          />
        </div>

        {/* CENTER PANEL */}
        <div className="flex-1 flex flex-col bg-white/70 backdrop-blur-md rounded-2xl border border-white/40 overflow-hidden min-w-[350px]">

          {/* CHAT AREA */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {chatHistory.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[80%] px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-sky-500 text-white"
                      : "bg-white text-slate-800 border border-slate-100 shadow-sm"
                  }`}
                >
                  <div className="text-xs opacity-70 mb-1 font-bold">
                    {msg.role === "user" ? "You" : "Logic Island AI"}
                  </div>
                  {msg.text}
                </div>
              </div>
            ))}

            {isLoadingAnalysis && (
              <div className="text-3xl animate-pulse select-none">
                🤖
              </div>
            )}
          </div>

          {/* INPUT AREA */}
          <form
            onSubmit={handleSendMessage}
            className="border-t border-slate-200 p-4 space-y-3 bg-white/50 flex-shrink-0"
          >
            <div className="flex gap-3">
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              >
                <option>JavaScript</option>
                <option>Python</option>
                <option>Java</option>
                <option>C++</option>
                <option>C</option>
              </select>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask any coding or CS question..."
                className="flex-1 px-4 py-3 rounded-xl border border-slate-300 outline-none focus:border-slate-400 bg-white"
              />

              <button
                type="submit"
                disabled={isLoadingAnalysis}
                className="px-6 py-3 rounded-xl bg-slate-700 text-white font-semibold hover:bg-slate-800 disabled:opacity-50 transition-colors"
              >
                Ask
              </button>
            </div>
          </form>
        </div>

        {/* RIGHT PANEL */}
        <div className="w-1/3 flex flex-col min-w-[250px]">
          <SmartQuestionAnalyzer
            analysis={analysis}
            isLoading={isLoadingAnalysis}
          />
        </div>
      </div>
    </div>
  );
}
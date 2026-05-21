"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// 12 Companion Animals Matrix
const ANIMAL_AVATARS = {
  FOX: { emoji: "🦊", label: "Fox", color: "from-orange-400 to-red-500" },
  PANDA: { emoji: "🐼", label: "Panda", color: "from-gray-300 to-black" },
  TIGER: { emoji: "🐯", label: "Tiger", color: "from-yellow-400 to-orange-600" },
  WOLF: { emoji: "🐺", label: "Wolf", color: "from-gray-400 to-gray-600" },
  CAT: { emoji: "🐱", label: "Cat", color: "from-orange-300 to-yellow-400" },
  OWL: { emoji: "🦉", label: "Owl", color: "from-amber-700 to-yellow-600" },
  DOLPHIN: { emoji: "🐬", label: "Dolphin", color: "from-blue-400 to-cyan-500" },
  LION: { emoji: "🦁", label: "Lion", color: "from-yellow-500 to-orange-600" },
  DRAGON: { emoji: "🐉", label: "Dragon", color: "from-emerald-500 to-teal-700" },
  MONKEY: { emoji: "🐵", label: "Monkey", color: "from-amber-500 to-amber-800" },
  OCTOPUS: { emoji: "🐙", label: "Octopus", color: "from-pink-400 to-purple-600" },
  PENGUIN: { emoji: "🐧", label: "Penguin", color: "from-cyan-300 to-blue-600" },
};

export default function AnimalAvatarSystem({
  onAvatarSelect,
  currentAvatar = "FOX",
  showSelectionMode = false,
}) {
  const [showModal, setShowModal] = useState(false);
  const [showSelector, setShowSelector] = useState(showSelectionMode);
  const [selectedAvatar, setSelectedAvatar] = useState(currentAvatar);
  const [userData, setUserData] = useState(null);

  // Synchronize state when parent value scales or alters
  useEffect(() => {
    if (currentAvatar && ANIMAL_AVATARS[currentAvatar]) {
      setSelectedAvatar(currentAvatar);
    }
  }, [currentAvatar]);

  // Handle lazy loading profile metrics securely
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch("/api/user/profile");
        if (response.ok) {
          const data = await response.json();
          setUserData(data);
        }
      } catch (err) {
        console.error("Error fetching user data:", err);
      }
    };

    if (showModal) {
      fetchUserData();
    }
  }, [showModal]);

  const handleAvatarSelect = async (avatarKey) => {
    setSelectedAvatar(avatarKey);

    try {
      const response = await fetch("/api/user/avatar", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatar: avatarKey }),
      });

      if (response.ok) {
        onAvatarSelect?.(avatarKey);
        setShowSelector(false);
      } else {
        setSelectedAvatar(currentAvatar);
      }
    } catch (err) {
      console.error("Error updating avatar:", err);
      setSelectedAvatar(currentAvatar);
    }
  };

  const currentAvatarData = ANIMAL_AVATARS[selectedAvatar] || ANIMAL_AVATARS["FOX"];

  return (
    <>
      {/* ========================================= */}
      {/* AVATAR INTERFACE TRIGGER BUTTON           */}
      {/* ========================================= */}
      <motion.button
        onClick={() => setShowModal(true)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-12 h-12 rounded-full flex items-center justify-center cursor-pointer focus:outline-none flex-shrink-0"
        style={{
          background: `linear-gradient(135deg, #0ea5e9, #0284c7)`,
        }}
      >
        <div className="text-2xl absolute z-10 select-none">{currentAvatarData.emoji}</div>
        <motion.div
          className="absolute inset-0 rounded-full border border-sky-300/30"
          animate={{
            boxShadow: [
              "0 0 0 0 rgba(14, 165, 233, 0.4)",
              "0 0 0 8px rgba(14, 165, 233, 0)",
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
        />
      </motion.button>

      {/* ========================================= */}
      {/* PORTAL PROFILE OVERLAY MODAL              */}
      {/* ========================================= */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-[9999]">
            {/* Click Outside Backdrop Layer */}
            <div className="absolute inset-0" onClick={() => setShowModal(false)} />

            <motion.div
              className="bg-white rounded-3xl p-6 w-[90vw] max-w-sm shadow-2xl border border-slate-200 relative flex flex-col max-h-[85vh] overflow-hidden"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header Container */}
              <div className="text-center mb-5 flex-shrink-0">
                <div className="text-6xl mb-2 select-none">{currentAvatarData.emoji}</div>
                <h2 className="text-xl font-bold text-slate-800">
                  {currentAvatarData.label}
                </h2>
                <p className="text-slate-400 text-xs mt-0.5">Workspace Profile Companion</p>
              </div>

              {/* Scrollable Main Area (Shields text crushing layout fields) */}
              <div className="flex-1 overflow-y-auto pr-1 space-y-4 min-h-[100px]">
                {userData ? (
                  <div className="space-y-2">
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">User Name</p>
                      <p className="font-bold text-sm text-slate-800">{userData.name || "Anonymous"}</p>
                    </div>

                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">Email</p>
                      <p className="font-semibold text-slate-700 text-xs break-all">{userData.email}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-orange-50 border border-orange-100 rounded-xl p-2.5">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-orange-500">🔥 Streak</p>
                        <p className="text-sm font-bold text-orange-700">{userData.streak || 0} days</p>
                      </div>
                      <div className="bg-purple-50 border border-purple-100 rounded-xl p-2.5">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-purple-500">📈 Progress</p>
                        <p className="text-sm font-bold text-purple-700">{userData.progress || 0}%</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2 animate-pulse">
                    <div className="h-12 bg-slate-100 rounded-xl" />
                    <div className="h-12 bg-slate-100 rounded-xl" />
                  </div>
                )}

                {/* Grid Companion Picker Matrix */}
                {showSelector && (
                  <motion.div
                    className="mt-2 grid grid-cols-4 gap-2 p-2 border border-slate-200 rounded-2xl bg-slate-50 max-h-40 overflow-y-auto"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {Object.entries(ANIMAL_AVATARS).map(([key, data]) => (
                      <button
                        key={key}
                        onClick={() => handleAvatarSelect(key)}
                        type="button"
                        className={`aspect-square rounded-xl flex items-center justify-center text-2xl transition-all ${
                          selectedAvatar === key
                            ? "ring-4 ring-sky-500 bg-sky-100 shadow-sm scale-105"
                            : "bg-white hover:bg-slate-100 border border-slate-200"
                        }`}
                      >
                        <span className="select-none">{data.emoji}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>

              {/* Bottom Action Section Container */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex-shrink-0 space-y-2">
                <button
                  type="button"
                  onClick={() => setShowSelector(!showSelector)}
                  className="w-full py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl text-xs transition-all tracking-wide"
                >
                  {showSelector ? "✕ Close Selector Matrix" : "✨ Change Companion Avatar"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="text-center w-full text-slate-400 hover:text-slate-600 font-medium text-[11px] block py-1"
                >
                  Close Profile Panel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================= */}
      {/* SIGNUP ONBOARDING SELECTION SYSTEM        */}
      {/* ========================================= */}
      {showSelectionMode && (
        <AnimatePresence>
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4 z-[9999]">
            <motion.div
              className="bg-white rounded-3xl p-6 w-[95vw] max-w-xl border border-slate-200 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <div className="text-center mb-4 flex-shrink-0">
                <h2 className="text-2xl font-bold text-slate-800">
                  Choose Your Companion
                </h2>
                <p className="text-slate-400 text-xs mt-1">
                  Select an animal avatar to accompany your learning journey on Logic Island
                </p>
              </div>

              {/* Scrollable signup collection container */}
              <div className="flex-1 overflow-y-auto p-2 bg-slate-50 rounded-2xl border border-slate-200 grid grid-cols-4 gap-2.5 min-h-[150px]">
                {Object.entries(ANIMAL_AVATARS).map(([key, data]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => handleAvatarSelect(key)}
                    className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-1 transition-all ${
                      selectedAvatar === key
                        ? "ring-4 ring-sky-500 bg-sky-100 scale-105 shadow-md"
                        : "bg-white hover:bg-slate-100 border border-slate-200"
                    }`}
                  >
                    <div className="text-3xl select-none">{data.emoji}</div>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{data.label}</p>
                  </button>
                ))}
              </div>

              <div className="mt-4 pt-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    onAvatarSelect?.(selectedAvatar);
                    setShowSelector(false);
                  }}
                  className="w-full py-3 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl text-xs transition-all uppercase tracking-wider"
                >
                  Confirm Character Selection
                </button>
              </div>
            </motion.div>
          </div>
        </AnimatePresence>
      )}
    </>
  );
}
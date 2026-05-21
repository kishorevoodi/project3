"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

export default function PremiumLoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email: formData.email,
        password: formData.password,
      });

      if (!result || result.error || result.ok === false) {
        setError(result?.error || "Invalid email or password. Please try again.");
        return;
      }

      router.push("/workspace");
    } catch (err) {
      setError(err.message || "Something went wrong down at the coast.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 40%, #fef08a 100%)",
      fontFamily: "'Inter', sans-serif",
      position: "relative",
      overflow: "hidden",
      padding: "20px",
      margin: 0
    }}>
      {/* Animated Ocean Waves Background */}
      <motion.svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 400"
        preserveAspectRatio="none"
        style={{ opacity: 0.15 }}
      >
        <defs>
          <linearGradient id="waveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(14, 165, 233, 0.5)" />
            <stop offset="100%" stopColor="rgba(2, 132, 199, 0.2)" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0,200 Q300,100 600,200 T1200,200 L1200,400 L0,400 Z"
          fill="url(#waveGrad)"
          animate={{
            d: [
              "M0,200 Q300,100 600,200 T1200,200 L1200,400 L0,400 Z",
              "M0,220 Q300,120 600,220 T1200,220 L1200,400 L0,400 Z",
              "M0,200 Q300,100 600,200 T1200,200 L1200,400 L0,400 Z",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.svg>

      {/* Floating Particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-ocean-400"
          style={{
            left: `${20 + i * 15}%`,
            top: `${20 + i * 10}%`,
            opacity: 0.3,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Surfer in Background */}
      <motion.div
        className="absolute bottom-20 left-10 text-7xl"
        animate={{
          x: [0, 200, 0],
          y: [0, -40, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ opacity: 0.2 }}
      >
        🏄
      </motion.div>

      {/* Main Login Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.6)",
          borderRadius: "28px",
          padding: "45px 40px",
          width: "100%",
          maxWidth: "420px",
          boxShadow: "0 20px 60px rgba(12, 74, 110, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.3)",
          textAlign: "center",
          position: "relative",
          zIndex: 10
        }}
      >
        {/* Logo with Glow */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{
            fontSize: "50px",
            marginBottom: "12px",
            textShadow: "0 0 20px rgba(14, 165, 233, 0.4)",
          }}
        >
          💻
        </motion.div>

        <h2 style={{
          margin: "0 0 6px 0",
          color: "#0c4a6e",
          fontWeight: "700",
          fontSize: "30px",
          letterSpacing: "-0.5px",
        }}>
          Logic Island
        </h2>
        <p style={{
          margin: "0 0 32px 0",
          color: "#0284c7",
          fontSize: "15px",
          fontWeight: "500",
        }}>
          Welcome back to your coding sanctuary
        </p>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              backgroundColor: "rgba(254, 226, 226, 0.9)",
              color: "#991b1b",
              padding: "12px 16px",
              borderRadius: "12px",
              marginBottom: "24px",
              fontSize: "14px",
              border: "1px solid #fee2e2",
              textAlign: "left"
            }}
          >
            ⚠️ {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          textAlign: "left"
        }}>
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "#0c4a6e",
              fontWeight: "600",
              fontSize: "14px"
            }}>
              Email Address
            </label>
            <motion.input
              type="email"
              name="email"
              required
              placeholder="surfer@logicisland.com"
              value={formData.email}
              onChange={handleChange}
              whileFocus={{ scale: 1.02 }}
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: "14px",
                border: "1px solid rgba(15, 23, 42, 0.15)",
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                fontSize: "15px",
                outline: "none",
                boxSizing: "border-box",
                boxShadow: "0 2px 8px rgba(12, 74, 110, 0.05)",
              }}
            />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
            <label style={{
              display: "block",
              marginBottom: "8px",
              color: "#0c4a6e",
              fontWeight: "600",
              fontSize: "14px"
            }}>
              Password
            </label>
            <motion.input
              type="password"
              name="password"
              required
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              whileFocus={{ scale: 1.02 }}
              style={{
                width: "100%",
                padding: "14px 16px",
                borderRadius: "14px",
                border: "1px solid rgba(15, 23, 42, 0.15)",
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                fontSize: "15px",
                outline: "none",
                boxSizing: "border-box",
                boxShadow: "0 2px 8px rgba(12, 74, 110, 0.05)",
              }}
            />
          </motion.div>

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            style={{
              padding: "15px",
              background: loading
                ? "linear-gradient(135deg, #94a3b8 0%, #78909c 100%)"
                : "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)",
              color: "white",
              border: "none",
              borderRadius: "14px",
              cursor: loading ? "not-allowed" : "pointer",
              fontWeight: "600",
              fontSize: "16px",
              boxShadow: "0 6px 20px rgba(2, 132, 199, 0.25)",
              marginTop: "10px",
            }}
          >
            {loading ? (
              <motion.span
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                🌊 Catching the wave...
              </motion.span>
            ) : (
              "🏄 Dive In"
            )}
          </motion.button>
        </form>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          style={{
            marginTop: "32px",
            fontSize: "14px",
            color: "#475569",
            fontWeight: "500"
          }}
        >
          New to the island?{" "}
          <Link
            href="/signup"
            style={{
              color: "#0ea5e9",
              textDecoration: "none",
              fontWeight: "600",
              cursor: "pointer"
            }}
          >
            Create an account
          </Link>
        </motion.p>
      </motion.div>
    </div>
  );
}
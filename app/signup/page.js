"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Signup failed");
        return;
      }

      setMessage("✅ Signup successful! Redirecting to login...");
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (err) {
      setError("An error occurred. Please try again.");
      console.error("Signup Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style jsx>{`
        @keyframes waveFloat {
          0% {
            transform: translateY(0px);
          }

          50% {
            transform: translateY(-10px);
          }

          100% {
            transform: translateY(0px);
          }
        }

        @keyframes oceanWave {
          0% {
            border-radius: 55% 45% 60% 40% / 45% 60% 40% 55%;
          }

          50% {
            border-radius: 45% 55% 40% 60% / 60% 40% 55% 45%;
          }

          100% {
            border-radius: 55% 45% 60% 40% / 45% 60% 40% 55%;
          }
        }

        .wave-card {
          animation: waveFloat 5s ease-in-out infinite;
        }

        .wave-divider {
          animation: oceanWave 8s ease-in-out infinite;
        }

        input:focus {
          border-color: #14b8a6 !important;
          box-shadow: 0 0 0 4px rgba(20, 184, 166, 0.15);
        }

        .login-btn:hover {
          transform: translateY(-2px);
        }

        @media (max-width: 900px) {
          .main-card {
            flex-direction: column;
            height: auto !important;
          }

          .image-section {
            width: 100% !important;
            height: 260px !important;
          }

          .wave-divider {
            display: none;
          }

          .form-section {
            width: 100% !important;
            padding: 40px 30px !important;
          }
        }
      `}</style>

      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background:
            "linear-gradient(135deg, #73f0d0 0%, #5eead4 40%, #99f6e4 100%)",
          padding: "20px",
          fontFamily: "'Segoe UI', sans-serif",
        }}
      >
        {/* Main Card */}
        <div
          className="main-card wave-card"
          style={{
            width: "100%",
            maxWidth: "1150px",
            minHeight: "680px",
            background: "#ffffff",
            borderRadius: "30px",
            overflow: "hidden",
            display: "flex",
            position: "relative",
            boxShadow: "0 25px 60px rgba(0,0,0,0.18)",
          }}
        >
          {/* Left Ocean Image */}
          <div
            className="image-section"
            style={{
              width: "52%",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop"
              alt="Ocean"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />

            {/* Overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.25), rgba(0,0,0,0.05))",
              }}
            />
          </div>

          {/* Wave Divider */}
          <div
            className="wave-divider"
            style={{
              position: "absolute",
              left: "46%",
              top: "-10%",
              width: "180px",
              height: "120%",
              background: "#ffffff",
              zIndex: 2,
            }}
          />

          {/* Right Form Section */}
          <div
            className="form-section"
            style={{
              width: "48%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              padding: "60px",
              position: "relative",
              zIndex: 5,
              background: "#ffffff",
            }}
          >
            {/* Logo */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                marginBottom: "40px",
                color: "#14b8a6",
                fontWeight: "700",
                fontSize: "34px",
              }}
            >
              🌊 Focus
            </div>

            {/* Heading */}
            <h1
              style={{
                margin: 0,
                fontSize: "44px",
                color: "#111827",
                fontWeight: "700",
              }}
            >
              Create Account
            </h1>

            <p
              style={{
                color: "#6b7280",
                marginTop: "12px",
                marginBottom: "40px",
                fontSize: "17px",
              }}
            >
              Join your productivity workspace
            </p>

            {/* Error Message */}
            {error && (
              <div
                style={{
                  marginBottom: "20px",
                  padding: "12px 16px",
                  background: "#fee2e2",
                  color: "#991b1b",
                  borderRadius: "12px",
                  fontSize: "14px",
                  fontWeight: "500",
                }}
              >
                {error}
              </div>
            )}

            {/* Success Message */}
            {message && (
              <div
                style={{
                  marginBottom: "20px",
                  padding: "12px 16px",
                  background: "#dcfce7",
                  color: "#166534",
                  borderRadius: "12px",
                  fontSize: "14px",
                  fontWeight: "500",
                }}
              >
                {message}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit}>
              {/* Name */}
              <div style={{ marginBottom: "24px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    color: "#111827",
                    fontWeight: "600",
                  }}
                >
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={loading}
                  style={{
                    width: "100%",
                    padding: "16px 18px",
                    borderRadius: "18px",
                    border: "1px solid #d1d5db",
                    fontSize: "16px",
                    outline: "none",
                    transition: "0.3s",
                    boxSizing: "border-box",
                    opacity: loading ? 0.6 : 1,
                  }}
                />
              </div>

              {/* Email */}
              <div style={{ marginBottom: "24px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    color: "#111827",
                    fontWeight: "600",
                  }}
                >
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                  style={{
                    width: "100%",
                    padding: "16px 18px",
                    borderRadius: "18px",
                    border: "1px solid #d1d5db",
                    fontSize: "16px",
                    outline: "none",
                    transition: "0.3s",
                    boxSizing: "border-box",
                    opacity: loading ? 0.6 : 1,
                  }}
                />
              </div>

              {/* Password */}
              <div style={{ marginBottom: "18px" }}>
                <label
                  style={{
                    display: "block",
                    marginBottom: "10px",
                    color: "#111827",
                    fontWeight: "600",
                  }}
                >
                  Password
                </label>

                <div style={{ position: "relative" }}>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    required
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    disabled={loading}
                    style={{
                      width: "100%",
                      padding: "16px 18px",
                      borderRadius: "18px",
                      border: "1px solid #d1d5db",
                      fontSize: "16px",
                      outline: "none",
                      transition: "0.3s",
                      boxSizing: "border-box",
                      opacity: loading ? 0.6 : 1,
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                    style={{
                      position: "absolute",
                      right: "16px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      border: "none",
                      background: "transparent",
                      cursor: loading ? "not-allowed" : "pointer",
                      fontSize: "18px",
                      opacity: loading ? 0.6 : 1,
                    }}
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
              </div>

              {/* Already have account */}
              <div
                style={{
                  marginBottom: "35px",
                }}
              >
                <p
                  style={{
                    color: "#6b7280",
                    fontSize: "14px",
                  }}
                >
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    style={{
                      color: "#14b8a6",
                      textDecoration: "none",
                      fontWeight: "600",
                    }}
                  >
                    Login
                  </Link>
                </p>
              </div>

              {/* Buttons */}
              <div
                style={{
                  display: "flex",
                  gap: "18px",
                }}
              >
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    flex: 1,
                    padding: "15px",
                    borderRadius: "18px",
                    border: "none",
                    background:
                      "linear-gradient(135deg, #14b8a6 0%, #2dd4bf 100%)",
                    color: "#ffffff",
                    fontWeight: "700",
                    cursor: loading ? "not-allowed" : "pointer",
                    fontSize: "16px",
                    transition: "0.3s",
                    boxShadow: "0 10px 25px rgba(20,184,166,0.3)",
                    opacity: loading ? 0.7 : 1,
                  }}
                >
                  {loading ? "Creating Account..." : "Sign Up"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
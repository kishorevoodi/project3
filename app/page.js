"use client";

import Link from "next/link";

export default function IslandWelcomeRoot() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 40%, #fef08a 100%)",
      fontFamily: "'Segoe UI', Roboto, sans-serif",
      textAlign: "center",
      margin: 0,
      padding: "20px"
    }}>
      <div style={{
        backgroundColor: "rgba(255, 255, 255, 0.7)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        padding: "50px 40px",
        borderRadius: "32px",
        maxWidth: "500px",
        boxShadow: "0 20px 40px rgba(12, 74, 110, 0.08)",
        border: "1px solid rgba(255,255,255,0.5)"
      }}>
        <span style={{ fontSize: "65px" }}>🏝️</span>
        <h1 style={{ color: "#0c4a6e", fontSize: "36px", margin: "16px 0 8px 0", fontWeight: "800", letterSpacing: "-0.5px" }}>Coding Island</h1>
        <p style={{ color: "#0284c7", fontSize: "16px", margin: "0 0 36px 0", lineHeight: "1.6", fontWeight: "500" }}>
          Step off the boat, look at the ocean breeze, and level up your software engineering logic with an interactive AI coach.
        </p>

        <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
          <Link href="/signup" style={{
            flex: 1,
            padding: "16px 24px",
            background: "linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)",
            color: "white",
            textDecoration: "none",
            borderRadius: "14px",
            fontWeight: "600",
            boxShadow: "0 4px 14px rgba(2, 132, 199, 0.25)"
          }}>
            Claim a Cabin (Sign Up)
          </Link>
          
          <Link href="/login" style={{
            flex: 1,
            padding: "16px 24px",
            backgroundColor: "white",
            color: "#0c4a6e",
            textDecoration: "none",
            borderRadius: "14px",
            fontWeight: "600",
            border: "1px solid rgba(12, 74, 110, 0.15)",
            boxShadow: "0 4px 10px rgba(0,0,0,0.02)"
          }}>
            Walk In (Log In)
          </Link>
        </div>
      </div>
    </div>
  );
}
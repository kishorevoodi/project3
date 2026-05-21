import AuthProvider from "./provider";
import "./globals.css";

export const metadata = {
  title: "Logic Island - Premium AI Coding Platform",
  description: "Transform your coding skills with Logic Island - a premium futuristic productivity platform with AI-powered insights and ocean-themed animations",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {/* Our custom session context wrapper */}
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
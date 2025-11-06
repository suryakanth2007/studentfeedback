import React, { useState } from "react";
import { GraduationCap, User, Lock, AlertCircle, Palette } from "lucide-react";
import "./LoginPage.css";

export default function LoginPage({ onLogin }) {
  const backgroundThemes = [
    { name: "Ocean Blue", gradient: "ocean-gradient", logo: "ocean-logo", color: "ocean-color" },
    { name: "Forest Green", gradient: "forest-gradient", logo: "forest-logo", color: "forest-color" },
    { name: "Sunset Orange", gradient: "sunset-gradient", logo: "sunset-logo", color: "sunset-color" },
    { name: "Royal Purple", gradient: "royal-gradient", logo: "royal-logo", color: "royal-color" },
    { name: "Slate Gray", gradient: "slate-gradient", logo: "slate-logo", color: "slate-color" },
    { name: "Cyber Cyan", gradient: "cyber-gradient", logo: "cyber-logo", color: "cyber-color" },
  ];

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(0);
  const [showThemeSelector, setShowThemeSelector] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    setTimeout(() => {
      if (email === "admin@edu.com" && password === "admin123") {
        onLogin("admin");
      } else if (email === "student@edu.com" && password === "student123") {
        onLogin("student");
      } else if (email && password) {
        setError("Invalid email or password. Please try again.");
        setIsLoading(false);
      } else {
        setError("Please enter both email and password.");
        setIsLoading(false);
      }
    }, 800);
  };

  const theme = backgroundThemes[currentTheme];

  return (
    <div className={`login-page ${theme.gradient}`}>
      {/* Theme selector */}
      <button
        className="theme-btn"
        onClick={() => setShowThemeSelector(!showThemeSelector)}
        title="Change Theme"
      >
        <Palette size={20} />
      </button>

      {showThemeSelector && (
        <div className="theme-panel">
          <h3>Choose Theme</h3>
          <div className="theme-grid">
            {backgroundThemes.map((t, i) => (
              <button
                key={i}
                onClick={() => {
                  setCurrentTheme(i);
                  setShowThemeSelector(false);
                }}
                className={`theme-option ${t.color} ${
                  currentTheme === i ? "selected" : ""
                }`}
                title={t.name}
              />
            ))}
          </div>
          <p className="theme-name">{theme.name}</p>
        </div>
      )}

      <div className="login-container">
        <div className="login-header">
          <div className={`logo ${theme.logo}`}>
            <GraduationCap size={38} color="white" />
          </div>
          <h1>Student Feedback System</h1>
          <p>Sign in to access your dashboard</p>
        </div>

        <div className="login-card">
          <h2>Welcome Back</h2>
          <p>Enter your credentials to continue</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email</label>
              <div className="input-wrapper">
                <User className="input-icon" size={16} />
                <input
                  type="email"
                  placeholder="your.email@edu.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="input-wrapper">
                <Lock className="input-icon" size={16} />
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                />
              </div>
            </div>

            {error && (
              <div className="alert">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            <button type="submit" className="login-btn" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="demo-credentials">
            <p>Demo Credentials:</p>
            <div className="demo-box">
              <div>
                <strong>Admin:</strong> admin@edu.com / admin123
              </div>
              <div>
                <strong>Student:</strong> student@edu.com / student123
              </div>
            </div>
          </div>
        </div>

        <p className="footer">© 2025 Student Feedback System. All rights reserved.</p>
      </div>
    </div>
  );
}

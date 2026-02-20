import { useState, useEffect } from "react";

function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme-preference");
    return saved === null ? true : saved === "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    localStorage.setItem("theme-preference", isDark ? "dark" : "light");
    
    if (isDark) {
      root.style.setProperty('--background-darker', '#0f0f23');
      root.style.setProperty('--background-dark', '#1a1a2e');
      root.style.setProperty('--text-light', '#e0e0e0');
      root.style.setProperty('--text-muted', '#888');
      root.style.setProperty('--border-color', '#333');
    } else {
      root.style.setProperty('--background-darker', '#f5f5f5');
      root.style.setProperty('--background-dark', '#ffffff');
      root.style.setProperty('--text-light', '#213547');
      root.style.setProperty('--text-muted', '#666');
      root.style.setProperty('--border-color', '#ddd');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}

export default ThemeToggle;
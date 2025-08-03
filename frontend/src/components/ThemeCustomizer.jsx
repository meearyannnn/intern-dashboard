import React from "react";

const ThemeCustomizer = ({ theme, setTheme, accent, setAccent }) => {
  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const changeAccent = (newAccent) => {
    setAccent(newAccent);
    localStorage.setItem("accent", newAccent);
    document.documentElement.style.setProperty("--accent", newAccent);
  };

  const applyPreset = (preset) => {
    switch (preset) {
      case "soloroid":
        changeTheme("dark");
        changeAccent("#ff4c4c"); // red
        break;
      case "light":
        changeTheme("light");
        changeAccent("#f97316"); // orange
        break;
      case "oceanic":
        changeTheme("dark");
        changeAccent("#00bcd4"); // teal
        break;
      default:
        break;
    }
  };

  return (
    <div className="z-10 bg-[var(--card)] p-4 rounded-2xl shadow-lg text-[var(--text)]">
      <h2 className="text-xl mb-4 font-bold">🎨 Theme Customizer</h2>

      {/* Presets */}
      <div className="mb-4 space-x-2">
        <button
          onClick={() => applyPreset("soloroid")}
          className="px-3 py-1 rounded-lg bg-red-500 text-white"
        >
          Soloroid
        </button>
        <button
          onClick={() => applyPreset("light")}
          className="px-3 py-1 rounded-lg bg-orange-400 text-white"
        >
          Light
        </button>
        <button
          onClick={() => applyPreset("oceanic")}
          className="px-3 py-1 rounded-lg bg-teal-400 text-white"
        >
          Oceanic
        </button>
      </div>

      {/* Manual Theme Switch */}
      <div className="mb-4 space-x-4">
        <button
          onClick={() => changeTheme("light")}
          className={`px-4 py-2 rounded-lg font-bold ${
            theme === "light" ? "bg-yellow-400 text-black" : "bg-gray-700"
          }`}
        >
          ☀️ Dark
        </button>
        <button
          onClick={() => changeTheme("dark")}
          className={`px-4 py-2 rounded-lg font-bold ${
            theme === "dark" ? "bg-blue-700 text-white" : "bg-gray-700"
          }`}
        >
          🌙 Light
        </button>
      </div>

      {/* Accent Picker */}
      <div className="mb-2">
        <label className="font-semibold mr-2">Change Color:</label>
        <input
          type="color"
          value={accent}
          onChange={(e) => changeAccent(e.target.value)}
          className="w-10 h-10 border-none cursor-pointer"
        />
      </div>
    </div>
  );
};

export default ThemeCustomizer;

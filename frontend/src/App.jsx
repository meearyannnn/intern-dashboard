import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import Dashboard from "./components/Dashboard";
import Leaderboard from "./components/Leaderboard";
import Profile from "./components/Profile";
import ActivityFeed from "./components/ActivityFeed";
import Analytics from "./components/Analytics";
import ThemeCustomizer from "./components/ThemeCustomizer";
import MusicPlayer from "./components/MusicPlayer";
import AnimatedBackground from "./components/AnimatedBackground";
import Pattern from "./components/Pattern";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./App.css";

// Dummy Login Page
const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white font-arcade">
      <h1 className="text-4xl mb-8">🎮 Intern Login</h1>
      <input
        type="text"
        placeholder="Username"
        className="p-2 mb-4 bg-gray-800 rounded"
      />
      <input
        type="password"
        placeholder="Password"
        className="p-2 mb-6 bg-gray-800 rounded"
      />
      <button
        onClick={handleLogin}
        className="px-6 py-2 bg-green-500 text-black rounded hover:bg-green-400"
      >
        Login
      </button>
    </div>
  );
};

// Main Dashboard Page
const DashboardPage = () => {
  const [theme, setTheme] = useState("dark");
  const [accent, setAccent] = useState("#3b82f6");
  const [showLoading, setShowLoading] = useState(true);
  const [tapCount, setTapCount] = useState(0);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") || "dark";
    const storedAccent = localStorage.getItem("accent") || "#3b82f6";
    setTheme(storedTheme);
    setAccent(storedAccent);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.setProperty("--accent", accent);
    localStorage.setItem("theme", theme);
    localStorage.setItem("accent", accent);
  }, [theme, accent]);

  useEffect(() => {
    const timer = setTimeout(() => setShowLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleBgTap = () => {
    setTapCount((prev) => prev + 1);
    if (tapCount + 1 === 3) {
      toast.success("🎉 Secret Badge Unlocked!", {
        className: "power-up-toast",
      });
    }
  };

  const user = {
    name: "Aryan Singh",
    contact: "aryan@example.com",
    referralCode: "ARYAN123",
  };

  const activities = [
    "Donated ₹200 to Save Earth",
    "Invited John via referral code",
    "Claimed Bronze Badge",
    "Updated profile",
  ];

  const topInterns = [
    { name: "Aryan Singh", donations: 1500 },
    { name: "Isha Sharma", donations: 900 },
    { name: "Rahul Verma", donations: 400 },
  ];

  const pieData = [
    { category: "Health", value: 500 },
    { category: "Education", value: 700 },
    { category: "Environment", value: 300 },
  ];

  const lineData = [
    { date: "Week 1", donation: 200 },
    { date: "Week 2", donation: 300 },
    { date: "Week 3", donation: 600 },
    { date: "Week 4", donation: 400 },
  ];

  const barData = [
    { week: "Week 1", amount: 2 },
    { week: "Week 2", amount: 3 },
    { week: "Week 3", amount: 5 },
    { week: "Week 4", amount: 4 },
  ];

  if (showLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-green-400 font-arcade text-xl animate-boot">
        <p>🕹️ Booting Intern Dashboard...</p>
      </div>
    );
  }

  return (
    <div
      className="relative min-h-screen text-lg transition-all duration-300 bg-[var(--bg)] text-[var(--text)] font-arcade overflow-hidden"
      onClick={handleBgTap}
    >
      {/* 🎨 Background Effects Layer */}
      <div className="absolute inset-0 z-0">
        <Pattern /> {/* 💡 Placed below everything */}
        <AnimatedBackground />
        <div className="backdrop-blur-sm bg-black/10 absolute inset-0 z-10" />
        <div
          className="bg-repeat animate-backgroundScroll absolute inset-0 opacity-80 z-10"
          style={{ backgroundImage: "url('/gaming-bg-icons.png')" }}
        />
      </div>

      {/* 💫 Floating Blobs */}
      <div className="absolute z-10 w-full h-full overflow-hidden">
        <div className="blob w-72 h-72 bg-pink-500 top-10 left-10"></div>
        <div className="blob w-96 h-96 bg-blue-500 top-1/2 left-2/3 animate-delay-2000"></div>
        <div className="blob w-64 h-64 bg-purple-500 top-2/3 left-2/3 animate-delay-4000"></div>
      </div>

      {/* 🥚 Gum Gum Easter Egg */}
      <img
        src="/assets/gumgum.gif"
        alt="Gum Gum Style"
        className="w-60 h-40 object-contain drop-shadow-lg relative z-20"
      />

      <ToastContainer position="top-center" />
      <MusicPlayer />

      <header className="relative z-20 p-10 text-center">
        <h1
          className="text-5xl font-arcade text-[var(--accent)] mb-2 glitch"
          data-text="🎮 Intern Dashboard"
        >
          🎮 Intern Dashboard
        </h1>
        <p className="text-gray-300 text-xl">
          Track your impact, referrals, and more!
        </p>
      </header>

      <div className="relative z-20 max-w-6xl mx-auto px-6 space-y-12">
        <ThemeCustomizer
          theme={theme}
          setTheme={setTheme}
          accent={accent}
          setAccent={setAccent}
        />
        <Dashboard
          name={user.name}
          referralCode={user.referralCode}
          totalDonations={1500}
        />
        <Analytics
          pieData={pieData}
          lineData={lineData}
          barData={barData}
        />
        <Leaderboard topInterns={topInterns} />
        <ActivityFeed activities={activities} />
        <Profile user={user} />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<DashboardPage />} />
      </Routes>
    </Router>
  );
};

export default App;

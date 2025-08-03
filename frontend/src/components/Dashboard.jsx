import React from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import GlassCard from "./GlassCard";

const Dashboard = ({ name, referralCode, totalDonations }) => {
  const copyCode = () => {
    navigator.clipboard.writeText(referralCode);
    toast.success("Referral code copied!");
  };

  const getBadge = (amount) => {
    if (amount >= 1000) return "🥇 Gold";
    if (amount >= 500) return "🥈 Silver";
    if (amount >= 100) return "🥉 Bronze";
    return "🎯 Keep Going!";
  };

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <GlassCard>
        <h2 className="text-xl font-semibold text-[var(--accent)]">👤 Intern Name</h2>
        <p className="text-lg text-gray-300 mt-2">{name}</p>
      </GlassCard>

      <GlassCard>
        <h2 className="text-xl font-semibold text-[var(--accent)]">🏆 Referral Code</h2>
        <div className="flex items-center gap-2 mt-2">
          <p className="text-lg text-gray-300">{referralCode}</p>
          <button
            onClick={copyCode}
            className="text-sm px-2 py-1 bg-[var(--accent)] text-white rounded-md hover:bg-white hover:text-[var(--accent)] transition-all duration-300"
          >
            Copy
          </button>
        </div>
      </GlassCard>

      <GlassCard>
        <h2 className="text-xl font-semibold text-[var(--accent)]">💰 Total Donations</h2>
        <p className="text-lg text-gray-300 mt-2">₹{totalDonations}</p>
        <p className="text-sm mt-2 text-yellow-400 font-bold">{getBadge(totalDonations)}</p>
      </GlassCard>
    </div>
  );
};

export default Dashboard;


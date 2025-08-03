import React from "react";
import { motion } from "framer-motion";
import GlassCard from "./GlassCard";

const Leaderboard = ({ topInterns }) => {
  return (
    <GlassCard>
      <h2 className="text-2xl font-bold text-[var(--accent)] mb-4">🏆 Leaderboard</h2>
      <div className="space-y-2">
        {topInterns.map((intern, index) => (
          <motion.div
            key={intern.name}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-[var(--accent)] shadow-sm"
          >
            <span className="font-semibold text-[var(--accent)]">
              #{index + 1}
            </span>{" "}
            {intern.name} — ₹{intern.donations}
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
};

export default Leaderboard;

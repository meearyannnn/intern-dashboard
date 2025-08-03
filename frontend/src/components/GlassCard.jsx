import React from "react";
import { motion } from "framer-motion";

const GlassCard = ({ children, className = "" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.05 }}
      className={`
        bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 
        p-6 shadow-xl text-white transition-transform duration-300 ease-in-out 
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;



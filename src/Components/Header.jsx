// Header.jsx
import { motion } from "framer-motion";
import { useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-[#1E1E1E] text-white fixed top-0 left-0 z-50 border-b border-white/10 backdrop-blur-lg">
      {/* Container */}
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">

        {/* Logo */}
        <motion.h1
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-2xl font-semibold tracking-wide"
        >
          <span className="text-[#2962FF]">HSE</span>
          <span className="text-white">Engineer</span>
        </motion.h1>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-10 text-lg font-medium">
          <a className="hover:text-[#00C853] transition">Home</a>
          <a className="hover:text-[#00C853] transition">About</a>
          <a className="hover:text-[#00C853] transition">Projects</a>
          <a className="hover:text-[#00C853] transition">Certificates</a>
          <a className="hover:text-[#00C853] transition">Contact</a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white focus:outline-none"
        >
          <motion.div
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <svg width="28" height="28" fill="none" stroke="white" strokeWidth="2">
              <path d="M4 7h20M4 14h20M4 21h20" />
            </svg>
          </motion.div>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="md:hidden bg-[#1E1E1E] px-6 pb-4 text-lg space-y-4 font-medium"
        >
          <a className="block hover:text-[#FFD600] transition">Home</a>
          <a className="block hover:text-[#FFD600] transition">About</a>
          <a className="block hover:text-[#FFD600] transition">Projects</a>
          <a className="block hover:text-[#FFD600] transition">Certificates</a>
          <a className="block hover:text-[#FFD600] transition">Contact</a>
        </motion.div>
      )}
    </header>
  );
}
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import rmImage from "../assets/rm.png";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Hero = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="h-screen pt-20 flex flex-col md:flex-row items-center justify-center gap-20 px-8 md:px-20 bg-[#0b0f19] text-white relative overflow-hidden"
    >
      {/* Left Arrow */}
      <div className="hidden md:flex absolute left-8">
        <ChevronLeft size={48} className="text-red-500 hover:scale-125 transition-transform cursor-pointer" />
      </div>

      {/* Right Arrow */}
      <div className="hidden md:flex absolute right-8">
        <ChevronRight size={48} className="text-red-500 hover:scale-125 transition-transform cursor-pointer" />
      </div>

      {/* Profile image with glowing circle */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative flex-shrink-0 flex items-center justify-center"
      >
        {/* Outer glowing circle */}
        <div className="absolute rounded-full w-[320px] h-[320px] md:w-[450px] md:h-[450px] bg-gradient-to-tr from-red-700 via-red-500 to-red-700 opacity-30 animate-pulse"></div>
        
        {/* Border circle */}
        <div className="absolute rounded-full border-8 border-red-500 w-[280px] h-[280px] md:w-[400px] md:h-[400px]"></div>

        {/* Profile image */}
        <img
          src={rmImage}
          alt="Profile"
          className="relative w-[240px] md:w-[360px] rounded-full object-cover z-10 transition-transform duration-500 hover:scale-105"
        />
      </motion.div>

      {/* Right text */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.4 }}
        className="text-center md:text-left max-w-md z-20"
      >
        <h2 className="text-2xl md:text-3xl font-light mb-2">
          Hello<span className="text-red-500">.</span>
        </h2>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          I’m Pham Huu Than Thuong
        </h1>
        <h3 className="text-3xl md:text-4xl font-semibold mb-8">
          Software Developer
        </h3>
        <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
          <Link
            to="/contact"
            className="bg-red-500 text-white px-6 py-3 rounded border border-red-500 hover:bg-red-600 transition"
          >
            Got a project?
          </Link>
          <Link
            to="/resume"
            className="px-6 py-3 border border-red-500 rounded hover:bg-red-500 hover:text-white transition"
          >
            My resume
          </Link>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;

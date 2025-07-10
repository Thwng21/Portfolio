import React from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaUserTie, FaCode, FaLaptopCode } from "react-icons/fa";

const About = () => {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="h-screen flex flex-col md:flex-row items-center justify-center gap-12 px-8 pt-9 md:px-20 bg-[#0f1320] text-white"
    >
      {/* Left icon */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex-shrink-0"
      >
        <FaUserTie className="text-[150px] md:text-[200px] text-red-500" />
      </motion.div>

      {/* Right content */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="text-center md:text-left max-w-xl"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
        <p className="text-gray-300 mb-4">
          I am a passionate Software Developer with a love for modern web &
          mobile applications. I enjoy crafting clean code and bringing ideas to
          life with great design.
        </p>
        <p className="text-gray-300 mb-6">
          My main stack: React, Node.js, Tailwind. Always learning, always
          building better products.
        </p>
        <div className="flex flex-wrap gap-4">
          <span className="flex items-center gap-2 bg-red-500/20 text-red-400 px-4 py-2 rounded-full">
            <FaCode /> JavaScript
          </span>
          <span className="flex items-center gap-2 bg-red-500/20 text-red-400 px-4 py-2 rounded-full">
            <FaLaptopCode /> ReactJS
          </span>
          <span className="flex items-center gap-2 bg-red-500/20 text-red-400 px-4 py-2 rounded-full">
            <FaLaptopCode /> Node.js
          </span>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default About;

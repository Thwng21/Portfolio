import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiHome, FiFolder, FiDownload } from "react-icons/fi";

import rmImage from "../assets/rm.png";

const AboutMe = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#0b0f19] text-white">
      <Header />

      <main className="flex-grow flex flex-col justify-center items-center px-6 md:px-20 py-16 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-24 max-w-6xl"
        >
          {/* Left text content */}
          <div className="max-w-xl text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              About Me
            </h1>
            <p className="text-lg text-gray-300 mb-4 leading-relaxed">
              Hello! I’m <strong>Pham Huu Than Thuong</strong>, a passionate
              Frontend Developer with a love for modern web technologies and
              clean design.
            </p>
            <p className="text-lg text-gray-300 mb-4 leading-relaxed">
              I have over 3 years of experience building responsive, high-performance web applications with a strong focus on user experience.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              I’m always eager to learn new tech, contribute to exciting projects, and share knowledge with the community.
            </p>

            <div className="flex flex-col md:flex-row gap-4 mt-6 justify-center md:justify-start">
              <Link
                to="/"
                className="flex items-center gap-2 justify-center bg-green-600 px-6 py-3 rounded hover:bg-green-700 transition"
              >
                <FiHome /> Home
              </Link>
              <Link
                to="/projects"
                className="flex items-center gap-2 border border-green-600 justify-center px-6 py-3 rounded hover:bg-green-600 hover:text-white transition"
              >
                <FiFolder /> Projects
              </Link>
            </div>
          </div>

          {/* Right image with unique decor */}
          <div className="relative w-[220px] md:w-[300px] group">
            {/* Hexagon background */}
            <div className="absolute inset-0 w-full h-full flex items-center justify-center">
              <div className="w-[250px] h-[250px] md:w-[330px] md:h-[330px] bg-green-600/20 rotate-45 rounded-[20%] blur-2xl"></div>
            </div>

            {/* Floating dots */}
            <motion.div
              className="absolute w-3 h-3 bg-green-500 rounded-full opacity-70"
              animate={{ y: [0, 20, 0], x: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              style={{ top: "-30px", left: "-30px" }}
            />
            <motion.div
              className="absolute w-3 h-3 bg-green-500 rounded-full opacity-70"
              animate={{ y: [0, -20, 0], x: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              style={{ bottom: "-30px", right: "-30px" }}
            />

            {/* Portrait */}
            <motion.img
              src={rmImage}
              alt="About Me Portrait"
              className="rounded-full object-cover relative z-10 transition-transform duration-500 shadow-2xl group-hover:scale-105"
              whileHover={{ scale: 1.1, rotate: 2 }}
            />
          </div>
        </motion.div>

        {/* Resume link */}
        <motion.a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex items-center gap-2 bg-green-600 px-6 py-3 rounded hover:bg-green-700 transition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <FiDownload /> Download Resume
        </motion.a>
      </main>
    </div>
  );
};

export default AboutMe;

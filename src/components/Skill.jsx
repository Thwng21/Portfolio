import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaGithub,
} from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiMongodb, SiMysql, SiTrello } from "react-icons/si";

const skills = [
  { id: 1, name: "HTML5", icon: <FaHtml5 />, level: 90 },
  { id: 2, name: "CSS3", icon: <FaCss3Alt />, level: 85 },
  { id: 3, name: "JavaScript", icon: <FaJsSquare />, level: 90 },
  { id: 4, name: "ReactJS", icon: <FaReact />, level: 85 },
  { id: 5, name: "Next.js", icon: <SiNextdotjs />, level: 80 },
  { id: 6, name: "TailwindCSS", icon: <SiTailwindcss />, level: 85 },
  { id: 7, name: "Node.js", icon: <FaNodeJs />, level: 80 },
  { id: 8, name: "MongoDB", icon: <SiMongodb />, level: 75 },
  { id: 9, name: "MySQL", icon: <SiMysql />, level: 70 },
  { id: 10, name: "GitHub", icon: <FaGithub />, level: 85 },
  { id: 11, name: "Trello", icon: <SiTrello />, level: 80 },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const Skills = () => {
  return (
    <section className="bg-[#0f1320] py-20 px-6 md:px-20">
      <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-white">
        My Skills
      </h2>

      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 text-white gap-8 max-w-7xl mx-auto"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {skills.map((skill) => (
          <motion.div
            key={skill.id}
            className="bg-[#121826] p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            variants={item}
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="text-green-500 text-3xl">{skill.icon}</span>
              <h3 className="text-xl font-semibold">{skill.name}</h3>
            </div>

            <div className="w-full bg-gray-700 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full transition-all duration-700"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
            <p className="text-right text-sm text-gray-400 mt-1">
              {skill.level}%
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Skills;

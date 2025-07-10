import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaClock, FaCalendarAlt, FaMapMarkerAlt, FaTimes } from "react-icons/fa";

import a1 from "../assets/a1.jpg";
import a2 from "../assets/a2.jpg";
import a3 from "../assets/a3.jpg";
import a4 from "../assets/a4.jpg";
import a5 from "../assets/a5.jpg";
import a6 from "../assets/a6.jpg";

const activities = [
  {
    id: 1,
    title: "OFF Team ",
    image: a1,
    date: "April 10, 2025",
    duration: "3 hours",
    location: "Nguyen Tat Thanh beach, Da Nang",
    description:
      "Off with my team to relax and recharge after a busy quarter. Enjoying the, sea, and bears",
  },
  {
    id: 2,
    title: "Coding Retreat",
    image: a2,
    date: "September 1, 2025",
    duration: "Full Day",
    location: "18 Hoa Nam 6, Da Nang",
    description:
      "Coding retreat focused on team building and brainstorming new ideas for upcoming projects.",
  },
  {
    id: 3,
    title: " After Final Exam",
    image: a3,
    date: "June 12, 2024",
    duration: "2 hours",
    location: "Ham Nghi Lake, Da Nang",
    description:
      "Relaxing by the lake after final exams, celebrating the end of a challenging semester with friends.",
  },
  {
    id: 4,
    title: "Football IT Championship",
    image: a4,
    date: "November 11, 2024",
    duration: "1,5 hours",
    location: "Hoa My Stadium, Da Nang",
    description:
      "Annual football championship for IT students, showcasing skills on and off the field.",
  },
  {
    id: 5,
    title: "Community Meetup",
    image: a5,
    date: "November 20, 2025",
    duration: "2 hours",
    location: "Nguyen Van Troi, Da Nang",
    description:
      "Join us for a community meetup to discuss tech trends, share knowledge, and network with fellow developers.",
  },
  {
    id: 6,
    title: "Design and Coding",
    image: a6,
    date: "December 1, 2025",
    duration: "Full Day",
    location: "110 dh 10 Hoa Giang, Go Noi, Da Nang",
    description:
      "A full day event focused on design and coding best practices, featuring workshops and hands-on sessions.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const modalBackdrop = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
};

const modalContent = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1 },
};

const Activity = () => {
  const [selected, setSelected] = useState(null);

  return (
    <div className="flex flex-col min-h-screen bg-[#0b0f19] text-white">
      <main className="flex-grow px-6 md:px-20 py-16 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          Activities & Events
        </h1>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {activities.map((activity) => (
            <motion.div
              key={activity.id}
              className="bg-[#121826] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer"
              variants={item}
              onClick={() => setSelected(activity)}
              whileHover={{ scale: 1.02 }}
            >
              <img
                src={activity.image}
                alt={activity.title}
                className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
              />
              <div className="p-5">
                <h2 className="text-2xl font-semibold mb-3">{activity.title}</h2>
                <div className="flex items-center text-gray-400 text-sm mb-1">
                  <FaCalendarAlt className="mr-2 text-green-500" />
                  {activity.date}
                </div>
                <div className="flex items-center text-gray-400 text-sm">
                  <FaClock className="mr-2 text-green-500" />
                  {activity.duration}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <AnimatePresence>
          {selected && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50"
              variants={modalBackdrop}
              initial="hidden"
              animate="show"
              exit="hidden"
            >
              <motion.div
                className="bg-[#121826] rounded-lg max-w-lg w-full p-6 relative text-white"
                variants={modalContent}
              >
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-4 right-4 text-white hover:text-green-500 transition text-xl"
                >
                  <FaTimes />
                </button>
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="w-full h-52 object-cover rounded mb-4"
                />
                <h2 className="text-3xl font-bold mb-2">{selected.title}</h2>
                <p className="text-gray-300 mb-4">{selected.description}</p>
                <div className="flex items-center mb-2">
                  <FaCalendarAlt className="mr-2 text-green-500" />
                  <span>{selected.date}</span>
                </div>
                <div className="flex items-center mb-2">
                  <FaClock className="mr-2 text-green-500" />
                  <span>{selected.duration}</span>
                </div>
                <div className="flex items-center">
                  <FaMapMarkerAlt className="mr-2 text-green-500" />
                  <span>{selected.location}</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Activity;

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import rmImage from "../assets/rm.png";
import altImage from "../assets/avt2.png"; // Slide 2 nếu có

const slides = [
  {
    image: rmImage,
    name: "Pham Huu Than Thuong",
    title: "Software Developer",
    desc: "Got a project?",
    button1: "/projects",
    button2: "/about",
  },
  {
    image: altImage,
    name: "GWOUTH",
    title: "Fullstack Engineer",
    desc: "See my work",
    button1: "/projects",
    button2: "/contact",
  },
];

const HeroSlider = () => {
  const [index, setIndex] = useState(0);
  const nextSlide = () => setIndex((index + 1) % slides.length);
  const prevSlide = () => setIndex((index - 1 + slides.length) % slides.length);

  const { image, name, title, button1, button2, desc } = slides[index];

  const triangles = Array.from({ length: 20 });

  return (
    <section className="h-screen pt-20 bg-[#0b0f19] flex items-center justify-center relative overflow-hidden">
      {/* Nút điều hướng LUÔN hiện */}
      <button
        onClick={prevSlide}
        className="absolute left-6 md:left-12 text-green-600 hover:scale-125 transition-transform z-30"
      >
        <ChevronLeft size={42} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-6 md:right-12 text-green-600 hover:scale-125 transition-transform z-30"
      >
        <ChevronRight size={42} />
      </button>

      {/* Vùng click rộng hơn ở MOBILE */}
      <div
        onClick={prevSlide}
        className="absolute left-0 top-0 w-1/2 h-full md:hidden z-10 cursor-pointer"
      ></div>
      <div
        onClick={nextSlide}
        className="absolute right-0 top-0 w-1/2 h-full md:hidden z-10 cursor-pointer"
      ></div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 px-6 md:px-20 text-white w-full max-w-6xl relative"
        >
          {/* Ảnh với trang trí */}
          <div className="relative w-[240px] md:w-[380px] flex items-center justify-center group">
            {/* Vòng tròn đỏ */}
            <div className="absolute rounded-full border-8 border-red-500 w-full h-full z-10"></div>

            {/* Tam giác động */}
            {triangles.map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-5 h-5 bg-green-700 opacity-50 clip-triangle"
                style={{
                  top: `${Math.random() * 120 - 10}%`,
                  left: `${Math.random() * 120 - 10}%`,
                }}
                animate={{
                  x: [0, Math.random() > 0.5 ? 15 : -15, 0],
                  y: [0, Math.random() > 0.5 ? 15 : -15, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 4 + Math.random() * 4,
                  ease: "easeInOut",
                }}
              />
            ))}

            {/* Ảnh chính */}
            <motion.img
              src={image}
              alt="Profile"
              className="rounded-full w-full object-cover relative z-20"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.4 }}
            />
          </div>

          {/* Nội dung */}
          <div className="text-center md:text-left max-w-xl z-20">
            <h2 className="text-2xl md:text-3xl font-light mb-2">
              Hello<span className="text-red-500">.</span>
            </h2>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              I’m {name}
            </h1>
            <h3 className="text-3xl md:text-4xl font-semibold mb-8">
              {title}
            </h3>
            <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
              <Link
                to={button1}
                className="bg-red-500 text-white px-6 py-3 rounded border border-red-500 hover:bg-red-600 transition"
              >
                {desc}
              </Link>
              <Link
                to={button2}
                className="px-6 py-3 border border-red-500 rounded hover:bg-red-500 hover:text-white transition"
              >
                My resume
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <style>{`
        .clip-triangle {
          clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
        }
      `}</style>
    </section>
  );
};

export default HeroSlider;

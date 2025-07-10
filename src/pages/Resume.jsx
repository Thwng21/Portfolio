import React from "react";
import Footer from "../components/Footer.jsx";

const Resume = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#0b0f19] text-white">
      <main className="flex-grow flex flex-col items-center justify-center p-8">
        <h1 className="text-4xl font-bold mb-4">My Resume</h1>
        <p className="text-gray-300 max-w-xl text-center mb-8">
          Here's an overview of my education, experience and skills.
        </p>
        <a
          href="#"
          download
          className="px-6 py-3 bg-red-500 hover:bg-red-600 rounded text-white"
        >
          Download PDF
        </a>
      </main>
      <Footer />
    </div>
  );
};

export default Resume;

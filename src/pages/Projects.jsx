import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FiExternalLink, FiFolder, FiX } from "react-icons/fi";

const projects = [
  {
    id: 1,
    title: "Personal Portfolio Website",
    description:
      "A responsive portfolio website built with React, Vite and Tailwind CSS to showcase my projects and skills.",
    image: "https://via.placeholder.com/600x300", // Thay link thật
    link: "https://your-portfolio.vercel.app",
    tech: ["React", "TailwindCSS", "Vite"],
  },
  {
    id: 2,
    title: "E-commerce Store",
    description:
      "An online store with shopping cart and payment integration using React, Node.js, Express and MongoDB.",
    image: "https://via.placeholder.com/600x300",
    link: "https://your-store.vercel.app",
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 3,
    title: "Blog Platform",
    description:
      "A full-stack blog platform with authentication, CRUD posts, and comments system.",
    image: "https://via.placeholder.com/600x300",
    link: "https://your-blog.vercel.app",
    tech: ["React", "Express", "MongoDB"],
  },
  {
    id: 4,
    title: "Personal Portfolio Website",
    description:
      "A responsive portfolio website built with React, Vite and Tailwind CSS to showcase my projects and skills.",
    image: "https://via.placeholder.com/600x300", // Thay link thật
    link: "https://your-portfolio.vercel.app",
    tech: ["React", "TailwindCSS", "Vite"],
  },
  {
    id: 5,
    title: "E-commerce Store",
    description:
      "An online store with shopping cart and payment integration using React, Node.js, Express and MongoDB.",
    image: "https://via.placeholder.com/600x300",
    link: "https://your-store.vercel.app",
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 6,
    title: "Blog Platform",
    description:
      "A full-stack blog platform with authentication, CRUD posts, and comments system.",
    image: "https://via.placeholder.com/600x300",
    link: "https://your-blog.vercel.app",
    tech: ["React", "Express", "MongoDB"],
  },
  {
    id: 7,
    title: "Personal Portfolio Website",
    description:
      "A responsive portfolio website built with React, Vite and Tailwind CSS to showcase my projects and skills.",
    image: "https://via.placeholder.com/600x300", // Thay link thật
    link: "https://your-portfolio.vercel.app",
    tech: ["React", "TailwindCSS", "Vite"],
  },
  {
    id: 8,
    title: "E-commerce Store",
    description:
      "An online store with shopping cart and payment integration using React, Node.js, Express and MongoDB.",
    image: "https://via.placeholder.com/600x300",
    link: "https://your-store.vercel.app",
    tech: ["React", "Node.js", "MongoDB"],
  },
  {
    id: 9,
    title: "Blog Platform",
    description:
      "A full-stack blog platform with authentication, CRUD posts, and comments system.",
    image: "https://via.placeholder.com/600x300",
    link: "https://your-blog.vercel.app",
    tech: ["React", "Express", "MongoDB"],
  },
];

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="flex flex-col min-h-screen mt-16 bg-[#0b0f19] text-white">
      <Header />

      <main className="flex-grow p-8 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center">
          <span className="inline-flex items-center gap-2">
            <FiFolder /> My Projects
          </span>
        </h1>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-[#121826] rounded-xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 flex flex-col overflow-hidden group"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-2xl font-semibold mb-2 flex items-center gap-2">
                  <FiFolder /> {project.title}
                </h2>
                <p className="text-gray-300 flex-grow">{project.description.slice(0, 80)}...</p>
                <button
                  onClick={() => setSelectedProject(project)}
                  className="mt-4 inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 transition text-white py-2 px-4 rounded"
                >
                  <FiExternalLink /> View Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />

      {/* Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
          <div className="bg-[#121826] rounded-lg shadow-xl max-w-2xl w-full overflow-hidden relative">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition"
            >
              <FiX size={24} />
            </button>
            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
                <FiFolder /> {selectedProject.title}
              </h2>
              <p className="text-gray-300 mb-4">{selectedProject.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-green-700/20 text-green-400 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={selectedProject.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 transition text-white py-2 px-4 rounded"
              >
                <FiExternalLink /> Visit Live Project
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;

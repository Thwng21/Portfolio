import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const projects = [
  {
    id: 1,
    title: "Personal Portfolio Website",
    description: "A responsive portfolio website built with React and Tailwind CSS to showcase my projects and skills.",
    image: "https://via.placeholder.com/400x200", // Thay link ảnh thật của bạn
    link: "#",
  },
  {
    id: 2,
    title: "E-commerce Store",
    description: "An online store with shopping cart and payment integration using React, Node.js and MongoDB.",
    image: "https://via.placeholder.com/400x200",
    link: "#",
  },
  {
    id: 3,
    title: "Blog Platform",
    description: "A full-stack blog platform with authentication, CRUD posts, and comments system.",
    image: "https://via.placeholder.com/400x200",
    link: "#",
  },
];

const Projects = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow p-8 max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
          My Projects
        </h1>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden flex flex-col"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 flex flex-col flex-grow">
                <h2 className="text-xl font-semibold mb-2">
                  {project.title}
                </h2>
                <p className="text-gray-600 flex-grow">{project.description}</p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-block bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600 transition"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Projects;

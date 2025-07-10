import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Home, User, Briefcase, Mail, FileText } from "lucide-react"; // Thêm FileText cho Blog

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-black font-sans text-white px-6 py-4 flex justify-between items-center shadow-md fixed w-full top-0 z-50">
      {/* Logo + tên */}
      <div className="flex items-center gap-2 text-2xl font-bold">
        <Link to="/" className="hover:text-green-400 transition-colors">
          GWOUTH PORTFOLIO
        </Link>
      </div>

      {/* Nav desktop */}
      <nav className="hidden md:flex gap-8 text-lg">
        <Link to="/" className="flex items-center gap-1 hover:text-green-400 transition-all">
          <Home size={20} /> Home
        </Link>
        <Link to="/about" className="flex items-center gap-1 hover:text-green-400 transition-all">
          <User size={20} /> About
        </Link>
        <Link to="/projects" className="flex items-center gap-1 hover:text-green-400 transition-all">
          <Briefcase size={20} /> Projects
        </Link>
        <Link to="/blog" className="flex items-center gap-1 hover:text-green-400 transition-all">
          <FileText size={20} /> Blog
        </Link>
        <Link to="/contact" className="flex items-center gap-1 hover:text-green-400 transition-all">
          <Mail size={20} /> Contact
        </Link>
      </nav>

      {/* Toggle mobile */}
      <div className="md:hidden">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white hover:text-green-400 transition-colors"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Nav mobile */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-black flex flex-col gap-4 p-6 md:hidden shadow-lg">
          <Link to="/" className="flex items-center gap-2 hover:text-green-400" onClick={() => setIsOpen(false)}>
            <Home size={20} /> Home
          </Link>
          <Link to="/about" className="flex items-center gap-2 hover:text-green-400" onClick={() => setIsOpen(false)}>
            <User size={20} /> About
          </Link>
          <Link to="/projects" className="flex items-center gap-2 hover:text-green-400" onClick={() => setIsOpen(false)}>
            <Briefcase size={20} /> Projects
          </Link>
          <Link to="/blog" className="flex items-center gap-2 hover:text-green-400" onClick={() => setIsOpen(false)}>
            <FileText size={20} /> Blog
          </Link>
          <Link to="/contact" className="flex items-center gap-2 hover:text-green-400" onClick={() => setIsOpen(false)}>
            <Mail size={20} /> Contact
          </Link>
        </div>
      )}
    </header>
  );
};

export default Header;

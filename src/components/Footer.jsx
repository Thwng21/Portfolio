import React from "react";
import { Facebook, Linkedin, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-black text-white p-6 flex flex-col md:flex-row justify-between items-center gap-4">
      <p className="text-sm">&copy; {new Date().getFullYear()} Im Gwouth. All rights reserved.</p>
      <div className="flex gap-4">
        <a href="https://www.facebook.com/pham.huu.than.thuong" target="_blank" rel="noreferrer" className="hover:text-green-400 transition">
          <Facebook size={20} />
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-green-400 transition">
          <Linkedin size={20} />
        </a>
        <a href="https://github.com/Thwng21" target="_blank" rel="noreferrer" className="hover:text-green-400 transition">
          <Github size={20} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;

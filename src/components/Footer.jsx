import React from "react";
import {
  Facebook,
  Linkedin,
  Github,
  Phone,
  Mail,
  MessageCircle,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0b0f19] text-white px-6 py-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8 border-b border-gray-700 pb-8">
        {/* Info */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Contact Me</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex items-center gap-2">
              <Phone size={18} className="text-green-500" /> 0903 129 370
            </li>
            <li className="flex items-center gap-2">
              <MessageCircle size={18} className="text-green-500" /> Zalo: 0903 129 370
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} className="text-green-500" /> thuong215204@gmail.com
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-xl font-semibold mb-4">Follow Me</h3>
          <div className="flex gap-4">
            <a
              href="https://www.facebook.com/pham.huu.than.thuong"
              target="_blank"
              rel="noreferrer"
              className="hover:text-green-400 transition"
            >
              <Facebook size={24} />
            </a>
            <a
              href="https://github.com/Thwng21"
              target="_blank"
              rel="noreferrer"
              className="hover:text-green-400 transition"
            >
              <Github size={24} />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-sm text-gray-500 mt-8">
        &copy; {new Date().getFullYear()} Im Gwouth. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

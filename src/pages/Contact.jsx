import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FiPhone, FiMail, FiFacebook } from "react-icons/fi";

const Contact = () => {
  return (
    <div className="flex flex-col mt-16 min-h-screen bg-[#0b0f19] text-white">
      <Header />

      <main className="flex-grow p-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">
          Contact Me
        </h1>
        <p className="text-lg text-gray-300 mb-8 text-center">
          Bạn có thể liên hệ với tôi qua form bên dưới hoặc qua thông tin trực tiếp.
        </p>

        {/* Thông tin liên hệ trực tiếp */}
        <div className="flex flex-col md:flex-row justify-center gap-9 mb-12 text-center">
          <a
            href="tel:0903129370"
            className="flex items-center gap-2 justify-center hover:text-green-400 transition"
          >
            <FiPhone size={20} /> 0903 129 370
          </a>
          <a
            href="mailto:thuong215204@gmail.com"
            className="flex items-center gap-2 justify-center hover:text-green-400 transition"
          >
            <FiMail size={20} /> thuong215204@gmail.com
          </a>
          <a
            href="https://www.facebook.com/pham.huu.than.thuong"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 justify-center hover:text-green-400 transition"
          >
            <FiFacebook size={20} /> Facebook
          </a>
        </div>

        {/* Form liên hệ dùng Formspree */}
        <form
          action="https://formspree.io/f/mzzgnerv"  // 🔑 Thay YOUR_FORM_ID bằng ID Formspree của bạn
          method="POST"
          className="flex flex-col gap-4 max-w-lg mx-auto"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="p-3 border border-gray-600 bg-transparent rounded focus:outline-none focus:border-green-500 transition"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="p-3 border  border-gray-600 bg-transparent rounded focus:outline-none focus:border-green-500 transition"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            className="p-3 border border-gray-600 bg-transparent rounded focus:outline-none focus:border-green-500 transition"
          ></textarea>
          <button
            type="submit"
            className="bg-green-600 text-white py-3 px-6 rounded hover:bg-green-700 transition"
          >
            Send Message
          </button>
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;

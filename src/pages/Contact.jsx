import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-grow p-8 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center">Contact Me</h1>
        <p className="text-lg text-gray-700 mb-8 text-center">
          Bạn có thể liên hệ với tôi qua form bên dưới hoặc qua email trực tiếp.
        </p>

        <form className="flex flex-col gap-4 max-w-lg mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border border-gray-300 rounded"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 border border-gray-300 rounded"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="p-3 border border-gray-300 rounded"
          ></textarea>
          <button
            type="submit"
            className="bg-green-500 text-white py-3 px-6 rounded hover:bg-green-600 transition"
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

import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Aboutme from "./pages/Aboutme";
import Contact from "./pages/Contact";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<Aboutme />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/resume" element={<Resume />} />
      {/* Thêm các route khác nếu cần */}
      <Route path="*" element={<Home />} /> {/* Redirect về Home nếu không tìm thấy route */}
    </Routes>
  );
};

export default App;

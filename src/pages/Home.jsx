import React from "react";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import HeroSlider from "../components/HeroSlider.jsx";
import AboutMe from "./Aboutme.jsx";
import Activity from "../components/Activity.jsx";
import Skills from "../components/Skill.jsx";

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#0b0f19]">
      {/* Header chỉ cho Home */}
      <Header />
      <main className="flex-grow">
        <HeroSlider />
        <AboutMe />
        <Skills />
        <Activity />
      </main>
      <Footer />
    </div>
  );
};

export default Home;

import React from "react";
import { MotionConfig } from "framer-motion";
import Banner from "./components/banner/Banner";
import Contact from "./components/contact/Contact";
import Features from "./components/features/Features";
import Footer from "./components/footer/Footer";
import Navbar from "./components/navbar/Navbar";
import Projects from "./components/projects/Projects";
import Resume from "./components/resume/Resume";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell w-full min-h-screen text-lightText">
        <div className="aurora" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <Navbar />
        <main className="site-content mx-auto">
          <Banner />
          <Features />
          <Projects />
          <Resume />
          <Contact />
          <Footer />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;

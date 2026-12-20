import React, { useCallback, useEffect, useState } from "react";
import Loader from "./components/Loader";
import Cursor from "./components/Cursor";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Recognition from "./components/Recognition";
import WhyMe from "./components/WhyMe";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Slideshow from "./components/Slideshow";
import Recruiter from "./components/Recruiter";
import { useRevealAll } from "./components/ui";

function App() {
  const [ready, setReady] = useState(false);
  const [openProject, setOpenProject] = useState(null); // index or null
  const [recruiter, setRecruiter] = useState(false);

  useRevealAll(ready);

  // Lock page scroll while an overlay is open
  useEffect(() => {
    document.body.classList.toggle("is-locked", openProject !== null || recruiter);
  }, [openProject, recruiter]);

  const handleReady = useCallback(() => setReady(true), []);
  const closeProject = useCallback(() => setOpenProject(null), []);
  const openRecruiter = useCallback(() => setRecruiter(true), []);
  const closeRecruiter = useCallback(() => setRecruiter(false), []);

  return (
    <div className={`App ${ready ? "is-ready" : ""}`}>
      <Loader onDone={handleReady} />
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <Header />
      <Hero onRecruiter={openRecruiter} />
      <main>
        <Marquee />
        <About />
        <Skills onOpenProject={setOpenProject} />
        <Experience />
        <Projects onOpen={setOpenProject} />
        <Recognition />
        <WhyMe onOpenProject={setOpenProject} onRecruiter={openRecruiter} />
        <Contact />
      </main>
      <Footer />
      <Slideshow index={openProject} onClose={closeProject} onChange={setOpenProject} />
      <Recruiter
        open={recruiter}
        onOpen={openRecruiter}
        onClose={closeRecruiter}
        onOpenProject={setOpenProject}
      />
    </div>
  );
}

export default App;

"use client";

import { useState } from "react";
import Loader from "@/components/layout/Loader";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import TechStack from "@/components/sections/TechStack";
import Achievements from "@/components/sections/Achievements";
import GithubStats from "@/components/sections/GithubStats";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <Loader onFinish={() => setLoading(false)} />
      ) : (
        <main className="grain-wrapper">
          <div className="grain" />
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <TechStack />
          <Achievements />
          {/* <GithubStats /> */}
          <Contact />
        </main>
      )}
    </>
  );
}

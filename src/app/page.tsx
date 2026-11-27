import React from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Work } from "@/components/Work";
import { Credentials } from "@/components/Credentials";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <main id="top" className="site">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Work />
      <Credentials />
      <Contact />
    </main>
  );
}

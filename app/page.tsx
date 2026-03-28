import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Projects from "@/sections/Projects";
import Contact from "@/sections/Contact";
import Navbar from "@/components/Navbar";
import Experience from "@/sections/Experience";

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-6">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience/>
      <Projects />
      <Contact />
    </main>
  );
}
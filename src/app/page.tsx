import Header from "@/app/components/Header";
import Hero from "@/app/components/Hero";
import Bio from "@/app/components/Bio";
import Experience from "@/app/components/Experience";
import Skills from "@/app/components/Skills";
import Projects from "@/app/components/Projects";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";

export default function Home() {
  return (
      <main id="top" className="bg-black text-white min-h-screen">
        <Header />
        <Hero />
        <Bio />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>
  );
}

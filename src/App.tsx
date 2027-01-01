import { Navbar } from "./components/Navbar";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Experience } from "./sections/Experience";
import { Skills } from "./sections/Skills";
import { Competitive } from "./sections/Competitive";
import { Education } from "./sections/Education";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";

export default function App() {
  return (
    <div className="min-h-dvh bg-ground font-sans text-ink">
      <Navbar />
      <main className="mx-auto w-[88%] md:w-4/5">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Competitive />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

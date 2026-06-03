import SceneBackground from "./components/SceneBackground";
import CursorGlow from "./components/CursorGlow";
import ScrollProgress from "./components/ScrollProgress";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


function App() {
  return (
    <main className="relative min-h-screen text-foreground overflow-x-hidden">
      <SceneBackground />
      <div className="fixed inset-0 z-[1] bg-black/25 pointer-events-none" />
      <CursorGlow />
      <ScrollProgress />

      <div className="relative z-20">
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}

export default App;
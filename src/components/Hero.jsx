import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MagneticButton from "./MagneticButton";

function Hero() {
  const { scrollY } = useScroll();
  const [activeSection, setActiveSection] = useState("home");

  const heroY = useTransform(scrollY, [0, 600], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.25]);

  const navLinks = [
    ["Home", "#home", "home"],
    ["About", "#about", "about"],
    ["Projects", "#projects", "projects"],
    ["Skills", "#skills", "skills"],
    ["Journey", "#experience", "experience"],
    ["Reach Me", "#contact", "contact"],
  ];

  useEffect(() => {
    const sectionIds = [
      "home",
      "about",
      "projects",
      "skills",
      "experience",
      "contact",
    ];

    const handleScroll = () => {
      let currentSection = "home";

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);

        if (section) {
          const sectionTop = section.offsetTop - 180;

          if (window.scrollY >= sectionTop) {
            currentSection = id;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden text-foreground"
    >
      <nav className="fixed top-0 left-0 w-full z-50 px-4 md:px-8 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between liquid-glass rounded-full px-5 md:px-6 py-3">
          <a
            href="#home"
            className="font-display text-2xl md:text-3xl tracking-tight text-foreground"
          >
            Sameer Ahmed
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(([name, path, id]) => (
              <a
                key={name}
                href={path}
                className={`relative text-sm transition-colors ${
                  activeSection === id
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {name}

                {activeSection === id && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-2 left-0 h-[1px] w-full bg-white/70"
                    transition={{ duration: 0.25 }}
                  />
                )}
              </a>
            ))}
          </div>

          <div className="hidden sm:block">
            <MagneticButton href="#projects" size="sm">
              View Work
            </MagneticButton>
          </div>
        </div>
      </nav>

      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative z-10 flex min-h-screen flex-col items-center justify-center text-center px-6 pt-40 pb-32"
      >
        <p className="animate-fade-rise text-muted-foreground text-sm md:text-base tracking-[0.22em] uppercase mb-6">
          BSc Computer Science Graduate
        </p>

        <h1 className="animate-fade-rise font-display text-5xl sm:text-7xl md:text-8xl leading-[0.95] tracking-[-2.46px] max-w-7xl font-normal">
          Building <em className="not-italic text-muted-foreground">AI</em>,
          Android and cloud systems{" "}
          <em className="not-italic text-muted-foreground">with purpose.</em>
        </h1>

        <p className="animate-fade-rise-delay text-muted-foreground text-base sm:text-lg max-w-2xl mt-8 leading-relaxed">
          I’m Sameer Ahmed, a Computer Science graduate from Birmingham City
          University. I build practical software projects across AI, backend
          systems, Android development, Firebase, and AWS cloud infrastructure.
        </p>

        <div className="animate-fade-rise-delay-2 flex flex-wrap justify-center gap-4 mt-12">
          <MagneticButton href="#projects">Explore Projects</MagneticButton>
          <MagneticButton href="#contact">Contact Me</MagneticButton>
        </div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 hidden md:flex flex-col items-center gap-3 text-muted-foreground">
        <span className="text-xs tracking-[0.25em] uppercase">Scroll</span>

        <div className="h-10 w-6 rounded-full border border-white/30 p-1">
          <motion.div
            className="h-2 w-2 rounded-full bg-white/70 mx-auto"
            animate={{ y: [0, 18, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data/projects";
import Reveal from "./Reveal";

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const closeModal = () => {
    setSelectedProject(null);
    setSelectedImage(null);
  };

  const closeImagePreview = () => {
    setSelectedImage(null);
  };

  const hasProjectLinks =
    selectedProject &&
    (selectedProject.github !== "#" || selectedProject.demo !== "#");

  return (
    <section id="projects" className="section-padding">
      <div className="section-container">
        <Reveal>
          <div className="mb-14 max-w-4xl">
            <p className="section-label">Selected Work</p>

            <h2 className="section-title text-5xl md:text-7xl mt-5">
              Projects built to show{" "}
              <em className="not-italic text-muted-foreground">
                real capability.
              </em>
            </h2>

            <p className="text-muted-foreground mt-6 max-w-3xl leading-relaxed">
              These projects demonstrate my experience across AI systems,
              Android development, backend APIs, Firebase, and AWS cloud
              infrastructure.
            </p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 35, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.65,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -12, scale: 1.02 }}
              style={{ transformStyle: "preserve-3d" }}
              onClick={() => setSelectedProject(project)}
              className="cursor-pointer liquid-glass rounded-[1.8rem] p-7 transition-transform hover:shadow-[0_30px_100px_rgba(255,255,255,0.08)]"
            >
              <p className="text-muted-foreground text-sm mb-4">
                {project.category}
              </p>

              <h3 className="font-display text-4xl leading-none mb-5">
                {project.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((item) => (
                  <motion.span
                    key={item}
                    whileHover={{ scale: 1.06, y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="text-xs px-3 py-1.5 rounded-full bg-white/[0.04] text-muted-foreground border border-white/10 hover:text-foreground hover:bg-white/[0.08] transition"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>

              <div className="mb-6">
                <h4 className="text-foreground font-medium mb-3">
                  Key Features
                </h4>

                <ul className="space-y-2 text-sm text-muted-foreground">
                  {project.features.slice(0, 4).map((feature) => (
                    <li key={feature}>• {feature}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-white/10">
                <p className="text-sm text-foreground">View case study →</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#031923]/45 backdrop-blur-md px-4 py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          >
            <motion.div
              className="relative w-full max-w-6xl max-h-[88vh] overflow-y-auto rounded-[2rem] border border-white/10 bg-[#031923]/35 backdrop-blur-2xl shadow-[0_30px_120px_rgba(0,0,0,0.35)] p-5 md:p-8 custom-scrollbar"
              initial={{ scale: 0.94, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 30 }}
              transition={{ duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeModal}
                className="sticky top-0 z-20 ml-auto flex h-11 w-11 items-center justify-center rounded-full liquid-glass text-2xl text-muted-foreground hover:text-foreground transition-transform hover:scale-105"
                aria-label="Close project details"
              >
                ×
              </button>

              <div className="mb-8">
                <p className="section-label mb-4">
                  {selectedProject.category}
                </p>

                <h3 className="font-display text-5xl md:text-7xl leading-[0.92] tracking-[-1.5px] max-w-4xl">
                  {selectedProject.title}
                </h3>

                <p className="mt-6 max-w-4xl text-muted-foreground leading-relaxed text-base md:text-lg">
                  {selectedProject.description}
                </p>
              </div>

              <div className="mb-10">
                <h4 className="font-display text-3xl md:text-4xl mb-4">
                  Tech Stack
                </h4>

                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((item) => (
                    <motion.span
                      key={item}
                      whileHover={{ scale: 1.06, y: -2 }}
                      transition={{ duration: 0.2 }}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-white/[0.08] transition"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5 mb-10">
                <div className="liquid-glass rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-6">
                  <h4 className="font-display text-3xl mb-4">Problem</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedProject.problem}
                  </p>
                </div>

                <div className="liquid-glass rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-6">
                  <h4 className="font-display text-3xl mb-4">My Role</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedProject.role}
                  </p>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 mb-10">
                <div>
                  <h4 className="font-display text-3xl md:text-4xl mb-4">
                    Key Features
                  </h4>

                  <ul className="space-y-3">
                    {selectedProject.features.map((feature) => (
                      <motion.li
                        key={feature}
                        whileHover={{ x: 6 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4 text-muted-foreground backdrop-blur-md hover:bg-white/[0.05] hover:text-foreground transition"
                      >
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-display text-3xl md:text-4xl mb-4">
                    Challenges Solved
                  </h4>

                  <ul className="space-y-3">
                    {selectedProject.challenges.map((challenge) => (
                      <motion.li
                        key={challenge}
                        whileHover={{ x: 6 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4 text-muted-foreground backdrop-blur-md hover:bg-white/[0.05] hover:text-foreground transition"
                      >
                        {challenge}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mb-10 liquid-glass rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-6">
                <h4 className="font-display text-3xl md:text-4xl mb-4">
                  Outcome
                </h4>

                <p className="text-muted-foreground leading-relaxed max-w-4xl">
                  {selectedProject.outcome}
                </p>
              </div>

              <div className="mb-10">
                <h4 className="font-display text-3xl md:text-4xl mb-2">
                  Screenshots / Preview
                </h4>

                <p className="text-sm text-muted-foreground mb-5">
                  Click any screenshot to view it larger.
                </p>

                <div className="grid md:grid-cols-3 gap-5">
                  {selectedProject.screenshots.map((screenshot) => (
                    <motion.button
                      key={screenshot.title}
                      type="button"
                      whileHover={{ y: -6, scale: 1.02 }}
                      transition={{ duration: 0.25 }}
                      onClick={() => setSelectedImage(screenshot)}
                      className="group overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/[0.025] text-left backdrop-blur-md hover:border-white/30 hover:bg-white/[0.05] transition"
                    >
                      <div className="h-60 bg-black/15 flex items-center justify-center">
                        <img
                          src={screenshot.image}
                          alt={screenshot.title}
                          className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-105"
                        />
                      </div>

                      <div className="border-t border-white/10 p-4">
                        <p className="text-sm text-muted-foreground group-hover:text-foreground transition">
                          {screenshot.title}
                        </p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {hasProjectLinks && (
                <div className="flex flex-wrap gap-4">
                  {selectedProject.github !== "#" && (
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noreferrer"
                      className="liquid-glass rounded-full px-7 py-3 text-foreground transition-transform hover:scale-[1.03]"
                    >
                      View GitHub
                    </a>
                  )}

                  {selectedProject.demo !== "#" && (
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="liquid-glass rounded-full px-7 py-3 text-foreground transition-transform hover:scale-[1.03]"
                    >
                      Watch Demo
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[60] flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeImagePreview}
          >
            <motion.div
              className="relative max-w-6xl w-full"
              initial={{ scale: 0.92, opacity: 0, y: 28 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={closeImagePreview}
                className="absolute -top-12 right-0 text-foreground text-3xl hover:text-muted-foreground transition-colors"
                aria-label="Close image preview"
              >
                ×
              </button>

              <div className="liquid-glass rounded-[2rem] overflow-hidden bg-background">
                <div className="max-h-[75vh] flex items-center justify-center bg-black/30">
                  <img
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    className="max-w-full max-h-[75vh] object-contain"
                  />
                </div>

                <div className="p-5 border-t border-white/10">
                  <p className="text-foreground font-medium">
                    {selectedImage.title}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Projects;
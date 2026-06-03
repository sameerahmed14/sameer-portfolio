import { motion } from "framer-motion";
import Reveal from "./Reveal";

function About() {
  return (
    <section id="about" className="section-padding">
      <Reveal>
        <div className="section-container grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <p className="section-label">About</p>

            <h2 className="section-title text-5xl md:text-7xl mt-5">
              A graduate developer focused on{" "}
              <em className="not-italic text-muted-foreground">
                practical systems.
              </em>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="liquid-glass rounded-[2rem] p-8 md:p-10"
          >
            <p className="text-muted-foreground leading-relaxed text-lg">
              I recently completed my BSc Computer Science from Birmingham City
              University. My work focuses on building real software projects
              that combine backend logic, AI integration, mobile development,
              cloud infrastructure, databases, and user-facing design.
            </p>

            <p className="text-muted-foreground leading-relaxed text-lg mt-6">
              My main projects include an AI Interviewer system, ColMusic
              Android application, and an AWS cloud infrastructure group
              project. Together, they show my ability to learn technologies,
              solve technical problems, and build systems with clear purpose.
            </p>

            <div className="grid sm:grid-cols-3 gap-4 mt-10">
              {[
                ["3", "Major Projects"],
                ["AI", "Interview System"],
                ["AWS", "Cloud Deployment"],
              ].map(([number, label]) => (
                <motion.div
                  key={label}
                  whileHover={{ y: -6, scale: 1.03 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 hover:bg-white/[0.07] transition"
                >
                  <p className="font-display text-4xl">{number}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </Reveal>
    </section>
  );
}

export default About;
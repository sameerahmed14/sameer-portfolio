import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="section-container grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className="section-label">Reach Me</p>

          <h2 className="section-title text-5xl md:text-7xl mt-5">
            Let’s connect for the next{" "}
            <em className="not-italic text-muted-foreground">opportunity.</em>
          </h2>

          <p className="text-muted-foreground mt-8 leading-relaxed text-lg max-w-xl">
            I am open to graduate software development, backend development,
            cloud, IT, and technology opportunities. My portfolio highlights
            practical project experience across AI, Android, Firebase, backend
            APIs, and AWS cloud infrastructure.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          viewport={{ once: true }}
          className="liquid-glass rounded-[2rem] p-8 md:p-10"
        >
          <div className="space-y-5 text-muted-foreground">
            <p>
              <span className="text-foreground">Name:</span> Sameer Ahmed
            </p>

            <p>
              <span className="text-foreground">Email:</span>{" "}
              <a
                href="mailto:sameer14102002@gmail.com"
                className="hover:text-foreground transition-colors"
              >
                sameer14102002@gmail.com
              </a>
            </p>

            <p>
              <span className="text-foreground">Location:</span> Birmingham,
              United Kingdom
            </p>

            <p>
              <span className="text-foreground">Education:</span> BSc Computer
              Science, Birmingham City University
            </p>

            <p>
              <span className="text-foreground">Focus:</span> Backend, Cloud,
              AI-powered applications, and Android development
            </p>
          </div>

          <div className="flex flex-col gap-4 mt-10">
            <MagneticButton
              href="mailto:sameer14102002@gmail.com?subject=Portfolio%20Opportunity"
              className="w-full"
            >
              Email Me
            </MagneticButton>

            <MagneticButton
              href="https://www.linkedin.com/in/sameer-ahmed-27t03m2025/"
              target="_blank"
              rel="noreferrer"
              className="w-full"
            >
              View LinkedIn
            </MagneticButton>

            <MagneticButton
              href="https://github.com/sameerahmed14"
              target="_blank"
              rel="noreferrer"
              className="w-full"
            >
              View GitHub
            </MagneticButton>

            <MagneticButton
              href="/Sameer_Ahmed_CV.pdf"
              download
              className="w-full"
            >
              Download CV
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
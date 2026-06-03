import { motion } from "framer-motion";
import Reveal from "./Reveal";

const skillGroups = [
  {
    title: "Programming",
    skills: ["Java", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Frontend",
    skills: ["React", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend",
    skills: ["Flask", "REST APIs", "SQLite", "Firebase Cloud Functions"],
  },
  {
    title: "Mobile",
    skills: ["Android Studio", "Java Android", "XML Layouts", "Firebase"],
  },
  {
    title: "Cloud",
    skills: ["AWS EC2", "Load Balancer", "Security Groups", "Firestore"],
  },
  {
    title: "Tools",
    skills: ["GitHub", "VS Code", "Postman", "Figma", "Excel"],
  },
];

function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="section-container">
        <Reveal>
          <div className="max-w-4xl mb-14">
            <p className="section-label">Skills</p>

            <h2 className="section-title text-5xl md:text-7xl mt-5">
              Technologies shaped through{" "}
              <em className="not-italic text-muted-foreground">
                hands-on projects.
              </em>
            </h2>

            <p className="text-muted-foreground mt-6 max-w-3xl leading-relaxed">
              These tools and technologies come from building practical academic
              and personal projects across AI, Android, backend systems,
              Firebase, and AWS cloud infrastructure.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 35, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="liquid-glass rounded-[1.6rem] p-7 hover:bg-white/[0.055] transition"
            >
              <h3 className="font-display text-3xl mb-5">{group.title}</h3>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.06, y: -2 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-white/[0.08] transition"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
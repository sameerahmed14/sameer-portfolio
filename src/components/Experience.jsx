import { motion } from "framer-motion";

const timeline = [
  {
    year: "2026",
    title: "BSc Computer Science",
    place: "Birmingham City University",
    description:
      "Completed BSc Computer Science with practical project experience in AI systems, Android development, backend APIs, databases, and cloud infrastructure.",
  },
  {
    year: "2026",
    title: "AI Interviewer System",
    place: "Final Year Project",
    description:
      "Designed and developed an AI-powered interview preparation system with Flask backend, SQLite storage, Azure OpenAI analysis, dashboard, and PDF reports.",
  },
  {
    year: "2025",
    title: "ColMusic Android App",
    place: "Android Development Project",
    description:
      "Built a Firebase-powered Android application for music collaboration, project management, file uploads, and secure AI lyrics generation.",
  },
  {
    year: "2025",
    title: "AWS Cloud Infrastructure",
    place: "Group Cloud Project",
    description:
      "Worked on EC2 web server deployment, Apache configuration, security groups, load balancing, target groups, and cloud testing.",
  },
];

function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="section-container">
        <div className="max-w-4xl mb-14">
          <p className="section-label">Journey</p>

          <h2 className="section-title text-5xl md:text-7xl mt-5">
            Education and project{" "}
            <em className="not-italic text-muted-foreground">experience.</em>
          </h2>
        </div>

        <div className="space-y-5">
          {timeline.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="liquid-glass rounded-[1.6rem] p-7 md:p-8 grid md:grid-cols-[120px_1fr] gap-6"
            >
              <p className="font-display text-4xl text-muted-foreground">
                {item.year}
              </p>

              <div>
                <h3 className="font-display text-3xl">{item.title}</h3>
                <p className="text-muted-foreground mt-1">{item.place}</p>
                <p className="text-muted-foreground mt-4 leading-relaxed max-w-3xl">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
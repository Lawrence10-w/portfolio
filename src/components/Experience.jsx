import { motion } from "framer-motion";
import { experience } from "../data/portfolio";
import { FiBriefcase } from "react-icons/fi";

export default function Experience() {
  return (
    <section id="experience">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="text-primary font-semibold text-sm mb-2 tracking-wider uppercase">
            Career Journey
          </p>
          <h2 className="section-heading">
            Professional <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-border to-transparent md:-translate-x-1/2" />

          <div className="space-y-12">
            {experience.map((e, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`relative flex flex-col md:flex-row gap-6 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="md:w-1/2 pl-12 md:pl-0 md:pr-12 md:text-right">
                  <div className="glass p-6 hover:border-primary/40 transition">
                    <div className="flex items-center gap-2 mb-2 md:justify-end">
                      <FiBriefcase className="text-primary md:order-last" />
                      <p className="text-sm font-medium text-primary">{e.period}</p>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-100 mb-1">
                      {e.role}
                    </h3>
                    <p className="text-accent text-sm mb-4">{e.company}</p>
                    <ul className="space-y-2 text-sm text-slate-400 text-left">
                      {e.points.map((p, j) => (
                        <li key={j} className="flex gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 top-6 w-3 h-3 rounded-full bg-primary ring-4 ring-dark md:ring-4">
                  <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-75" />
                </div>

                <div className="md:w-1/2 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
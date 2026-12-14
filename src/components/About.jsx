import { motion } from "framer-motion";
import { profile, competencies } from "../data/portfolio";
import { FiCheckCircle } from "react-icons/fi";

export default function About() {
  return (
    <section id="about">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="text-primary font-semibold text-sm mb-2 tracking-wider uppercase">
            Get to know me
          </p>
          <h2 className="section-heading">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-3"
          >
            <div className="glass p-8">
              <p className="text-slate-300 leading-relaxed text-[15.5px]">
                {profile.summary}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <div className="glass p-8">
              <h3 className="text-lg font-semibold mb-5 text-slate-100">
                Core Competencies
              </h3>
              <ul className="space-y-3">
                {competencies.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-slate-300">
                    <FiCheckCircle className="text-primary mt-0.5 shrink-0" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
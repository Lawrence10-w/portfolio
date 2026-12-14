import { motion } from "framer-motion";
import { education, certifications } from "../data/portfolio";
import { FiAward, FiBookOpen } from "react-icons/fi";

export default function Education() {
  return (
    <section id="education">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="text-primary font-semibold text-sm mb-2 tracking-wider uppercase">
            Academic background
          </p>
          <h2 className="section-heading">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {education.map((e, i) => (
            <motion.div
              key={e.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass p-7 hover:border-primary/40 transition"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary">
                  <FiBookOpen size={20} />
                </div>
                <span className="text-xs font-medium text-primary bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                  {e.period}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-slate-100 mb-1">{e.degree}</h3>
              <p className="text-accent text-sm mb-3">{e.school}</p>
              {e.detail && (
                <p className="text-sm text-slate-400 leading-relaxed">{e.detail}</p>
              )}
            </motion.div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {certifications.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 glass p-5 hover:border-primary/40 transition"
            >
              <div className="p-2.5 rounded-lg bg-accent/10 text-accent">
                <FiAward size={20} />
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-100">{c.name}</p>
                <p className="text-xs text-slate-400">{c.status}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
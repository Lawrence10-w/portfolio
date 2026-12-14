import { motion } from "framer-motion";
import { skills } from "../data/portfolio";
import { FiCode, FiLayers, FiDatabase, FiShield, FiBarChart2 } from "react-icons/fi";

const icons = {
  Programming: FiCode,
  "Application Development": FiLayers,
  "Databases & Tools": FiDatabase,
  "Networking & Security": FiShield,
  "Data & Analytics": FiBarChart2,
};

export default function Skills() {
  return (
    <section id="skills">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="text-primary font-semibold text-sm mb-2 tracking-wider uppercase">
            My toolkit
          </p>
          <h2 className="section-heading">
            Technical <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.entries(skills).map(([category, items], i) => {
            const Icon = icons[category] || FiCode;
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass p-6 hover:border-primary/40 transition group"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-dark transition">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-semibold text-slate-100">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <span
                      key={s}
                      className="text-xs bg-dark/60 border border-border text-slate-300 px-2.5 py-1 rounded-md hover:border-primary/40 hover:text-primary transition cursor-default"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
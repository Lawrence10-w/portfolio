import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiArrowUpRight } from "react-icons/fi";
import { profile, languages } from "../data/portfolio";

export default function Contact() {
  return (
    <section id="contact">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="text-primary font-semibold text-sm mb-2 tracking-wider uppercase">
            Let's talk
          </p>
          <h2 className="section-heading">
            Get In <span className="gradient-text">Touch</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-6">
          <div className="md:col-span-3 space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-5 glass p-6 hover:border-primary/50 transition group"
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-dark transition">
                <FiMail size={22} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                  Email
                </p>
                <p className="font-medium text-slate-100">{profile.email}</p>
              </div>
              <FiArrowUpRight className="text-slate-500 group-hover:text-primary transition" />
            </a>

            <a
              href={`tel:${profile.phone}`}
              className="flex items-center gap-5 glass p-6 hover:border-primary/50 transition group"
            >
              <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-dark transition">
                <FiPhone size={22} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                  Phone
                </p>
                <p className="font-medium text-slate-100">{profile.phone}</p>
              </div>
              <FiArrowUpRight className="text-slate-500 group-hover:text-primary transition" />
            </a>

            <div className="flex items-center gap-5 glass p-6">
              <div className="p-3 rounded-xl bg-primary/10 text-primary">
                <FiMapPin size={22} />
              </div>
              <div className="flex-1">
                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">
                  Location
                </p>
                <p className="font-medium text-slate-100">{profile.location}</p>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 glass p-7"
          >
            <h3 className="text-lg font-semibold text-slate-100 mb-5">Languages</h3>
            <ul className="space-y-3">
              {languages.map((l) => (
                <li key={l} className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  {l}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
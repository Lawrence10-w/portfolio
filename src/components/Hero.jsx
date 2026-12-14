import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiArrowRight } from "react-icons/fi";
import { profile } from "../data/portfolio";

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-28 pb-16">
      <div className="container-x w-full grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 text-xs font-medium bg-primary/10 border border-primary/20 text-primary px-3 py-1.5 rounded-full mb-6"
          >
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            Available for opportunities
          </motion.p>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-4 leading-[1.05] tracking-tight">
            Hi, I'm <br />
            <span className="gradient-text">{profile.name}</span>
          </h1>

          <p className="text-base md:text-lg text-slate-400 mb-6 max-w-lg leading-relaxed">
            {profile.title}
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400 mb-10">
            <span className="flex items-center gap-2">
              <FiMapPin className="text-primary" /> {profile.location}
            </span>
            <span className="flex items-center gap-2">
              <FiMail className="text-primary" /> {profile.email}
            </span>
            <span className="flex items-center gap-2">
              <FiPhone className="text-primary" /> {profile.phone}
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 bg-primary text-dark px-6 py-3 rounded-xl font-semibold hover:bg-sky-300 transition"
            >
              View Projects
              <FiArrowRight className="group-hover:translate-x-1 transition" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-border bg-surface/50 px-6 py-3 rounded-xl font-semibold text-slate-200 hover:border-primary/50 hover:bg-surface transition"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="relative flex justify-center"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-80 h-80 bg-primary/20 rounded-full blur-3xl animate-pulse" />
          </div>
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-tr from-primary via-accent to-primary rounded-full blur opacity-60" />
            <img
              src={profile.photo}
              alt={profile.name}
              className="relative w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-2 border-dark"
              onError={(e) => {
                e.currentTarget.src =
                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect fill='%230d1220' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-family='Inter,sans-serif' font-size='80' fill='%2338bdf8' text-anchor='middle' dominant-baseline='central'%3EPK%3C/text%3E%3C/svg%3E";
              }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
// src/components/Services.jsx
import { services } from "../data/portfolio";

export default function Services() {
  return (
    <section id="services" className="py-20 px-6">
      <div className="container-x">
        {/* Section header */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-3 gradient-text">
            Services
          </h2>
          <p className="text-slate-400 max-w-2xl">
            End-to-end IT solutions tailored to your business — from web and
            mobile apps to system integration and automation.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.id}
              className={`group relative rounded-2xl border overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                s.featured
                  ? "bg-primary/5 border-primary/30 hover:border-primary/60"
                  : "bg-white/5 border-border hover:border-primary/40"
              }`}
            >
              {/* Image with gradient overlay */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/40 to-transparent" />

                {/* Floating icon */}
                <div className="absolute bottom-3 left-4 w-11 h-11 rounded-xl bg-primary/90 text-dark flex items-center justify-center text-lg shadow-lg">
                  <i className={s.icon} />
                </div>

                {/* Featured badge */}
                {s.featured && (
                  <span className="absolute top-3 right-3 text-[10px] uppercase tracking-wider font-bold bg-primary text-dark px-2 py-1 rounded-full shadow">
                    Featured
                  </span>
                )}
              </div>

              {/* Text content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-slate-100 mb-2">
                  {s.name}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-slate-500 italic">
          …and many more IT solutions tailored to your business needs.
        </p>
      </div>
    </section>
  );
}
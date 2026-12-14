// src/Portfolio.js
import React from "react";
import {
  profile,
  competencies,
  services,
  experience,
  projects,
  skills,
  education,
  certifications,
  languages,
} from "./data/portfolio";
import "./Portfolio.css";

export default function Portfolio() {
  return (
    <div className="container">
      {/* ---------- HOME / PROFILE HEADER ---------- */}
      <header id="home" className="profile-header">
        <div className="photo-showcase">
          <div className="photo-reflection reflection-2" />
          <div className="photo-reflection reflection-3" />
          <div className="photo-reflection reflection-1" />
          <div className="photo-main">
            <img
              src={profile.photo}
              alt={profile.name}
              onError={(e) => {
                e.target.src =
                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect width='200' height='200' fill='%23cbdae8'/%3E%3Ctext x='50%25' y='50%25' font-family='Inter' font-size='14' fill='%231e4a6b' text-anchor='middle' dy='.3em'%3ENo photo%3C/text%3E%3C/svg%3E";
              }}
            />
          </div>
        </div>

        <div className="profile-info">
          <h1>{profile.name}</h1>
          <div className="badge-title">{profile.title}</div>
          <p className="summary">{profile.summary}</p>
          <div className="contact-row">
            <span>
              <i className="fas fa-map-pin" /> {profile.location}
            </span>
            <span>
              <i className="fas fa-phone-alt" /> {profile.phone}
            </span>
            <span>
              <i className="fas fa-envelope" /> {profile.email}
            </span>
          </div>
        </div>
      </header>

      {/* ---------- ABOUT / COMPETENCIES ---------- */}
      <section id="about">
        <h2>
          <i className="fas fa-check-circle" /> Competencies
        </h2>
        <div className="chip-list">
          {competencies.map((c) => (
            <span className="chip" key={c}>
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services">
        <h2>
          <i className="fas fa-cogs" /> Services
        </h2>
        <div className="services-grid">
          {services.map((s) => (
            <div
              key={s.id}
              className={`service-card ${s.featured ? "featured" : ""}`}
            >
              <div className="service-icon">
                <i className={s.icon} />
              </div>
              <h3 className="service-title">{s.name}</h3>
              <p className="service-desc">{s.description}</p>
            </div>
          ))}
        </div>
        <p className="services-note">
          <i className="fas fa-plus-circle" /> …and many more IT solutions
          tailored to your business needs.
        </p>
      </section>

      {/* ---------- EXPERIENCE ---------- */}
      <section id="experience">
        <h2>
          <i className="fas fa-briefcase" /> Experience
        </h2>
        {experience.map((e, i) => (
          <div className="exp-item" key={i}>
            <div className="exp-header">
              <span>
                <span className="exp-role">{e.role}</span>{" "}
                <span className="exp-company">{e.company}</span>
              </span>
              <span className="exp-period">{e.period}</span>
            </div>
            <ul className="exp-points">
              {e.points.map((p, j) => (
                <li key={j}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* ---------- PROJECTS ---------- */}
      <section id="projects">
        <h2>
          <i className="fas fa-code" /> Projects
        </h2>
        <div className="project-grid">
          {projects.map((p) => (
            <div className="project-card" key={p.title}>
              <div
                className="project-image"
                style={{ backgroundImage: `url(${p.image})` }}
              />
              <div className="project-content">
                <div className="project-title">{p.title}</div>
                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span className="tech-tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="project-desc">{p.description}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- SKILLS ---------- */}
      <section id="skills">
        <h2>
          <i className="fas fa-laptop-code" /> Skills
        </h2>
        <div className="skills-grid">
          {Object.entries(skills).map(([category, list]) => (
            <div className="skill-category" key={category}>
              <h3>{category}</h3>
              <div className="skill-tags">
                {list.map((s) => (
                  <span className="skill-tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- EDUCATION + CERTIFICATIONS + LANGUAGES ---------- */}
      <section id="education">
        <h2>
          <i className="fas fa-graduation-cap" /> Education
        </h2>
        {education.map((ed) => (
          <div className="edu-item" key={ed.degree}>
            <div className="edu-degree">{ed.degree}</div>
            <div className="edu-school">{ed.school}</div>
            <div className="edu-period">{ed.period}</div>
            {ed.detail && <div className="edu-detail">{ed.detail}</div>}
          </div>
        ))}

        <hr style={{ margin: "2rem 0 1.5rem" }} />

        <h2>
          <i className="fas fa-certificate" /> Certifications
        </h2>
        <div className="cert-list">
          {certifications.map((c) => (
            <span className="cert-item" key={c.name}>
              <i
                className={
                  c.status === "In Progress" ? "fas fa-spinner" : "fas fa-trophy"
                }
              />{" "}
              {c.name} — {c.status}
            </span>
          ))}
        </div>

        <h2 style={{ marginTop: "2rem" }}>
          <i className="fas fa-language" /> Languages
        </h2>
        <div className="lang-list">
          {languages.map((l) => (
            <span className="lang-item" key={l}>
              {l}
            </span>
          ))}
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact">
        <h2>
          <i className="fas fa-envelope" /> Contact
        </h2>
        <div
          className="contact-row"
          style={{ flexDirection: "column", gap: "0.75rem" }}
        >
          <span>
            <i className="fas fa-envelope" /> {profile.email}
          </span>
          <span>
            <i className="fas fa-phone-alt" /> {profile.phone}
          </span>
          <span>
            <i className="fas fa-map-pin" /> {profile.location}
          </span>
        </div>
      </section>

      <footer
        style={{
          textAlign: "center",
          color: "#7f9bb5",
          fontSize: "0.85rem",
          padding: "1rem 0 2rem",
        }}
      >
        {profile.name} · Portfolio
      </footer>
    </div>
  );
}
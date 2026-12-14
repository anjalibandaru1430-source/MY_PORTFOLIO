import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BrainCircuit, Check,
  ChevronRight, Code2, Cpu, Database, Download, ExternalLink,
  Github, Linkedin, Mail, Menu, Network, Sparkles, Terminal, X,
  Workflow, Zap
} from "lucide-react";
import { profile, skills, projects, experience, education, certifications } from "./data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } }
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div className="section-heading" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
      <span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Journey", "#journey"], ["Contact", "#contact"]];
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Go to home"><span className="brand-mark">A<span>.</span></span><span>ANJALI<span className="brand-muted"> / AI</span></span></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      <nav className={open ? "nav nav-open" : "nav"}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let's talk <ArrowUpRight size={15} /></a>
      </nav>
    </header>
  );
}



function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-grid" />
      <div className="hero-copy">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
          <span className="availability"><span className="pulse" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</span>
        </motion.div>
        <motion.p className="hero-kicker" initial="hidden" animate="visible" variants={fadeUp}>HELLO, I'M {profile.name.toUpperCase()}</motion.p>
        <motion.h1 initial="hidden" animate="visible" variants={fadeUp}>
          Engineering<br />ideas into <span className="gradient-text">intelligence.</span>
        </motion.h1>
        <motion.p className="hero-description" initial="hidden" animate="visible" variants={fadeUp}>
          {profile.intro}
        </motion.p>
        <motion.div className="hero-actions" initial="hidden" animate="visible" variants={fadeUp}>
          <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
          <a className="button button-ghost" href={profile.resume} download><Download size={16} /> Download resume</a>
        </motion.div>
        <motion.div className="social-row" initial="hidden" animate="visible" variants={fadeUp}>
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
          <span className="social-divider" />
          <span className="location-label">{profile.location}</span>
        </motion.div>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
        <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
        <div className="core-glow" />
        <div className="core-card">
          <div className="core-top"><span className="window-dots"><i /><i /><i /></span><span>INTELLIGENCE_CORE</span></div>
          <div className="brain-icon"><BrainCircuit size={82} strokeWidth={1.15} /></div>
          <div className="core-label">AI / ML ENGINEER</div>
          <div className="core-sub">LEARNING · BUILDING · ITERATING</div>
          <div className="core-bars"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
        </div>
        <div className="float-chip chip-top"><Network size={15} /> Neural networks</div>
        <div className="float-chip chip-bottom"><Workflow size={15} /> Intelligent workflows</div>
        <div className="visual-index">FIG 01 — SYSTEM OVERVIEW</div>
      </motion.div>
      <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
    </section>
  );
}

function About() {
  return (
    <section className="section-shell section-pad" id="about">
      <SectionHeading eyebrow="01 / ABOUT" title={<>Curiosity meets <span className="gradient-text">engineering.</span></>} description="A little about the person behind the projects." />
      <div className="about-layout">
        <motion.div className="about-main glass-panel" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="panel-icon"><Sparkles size={20} /></div>
          <h3>Building practical AI, one experiment at a time.</h3>
          <p>{profile.intro}</p>
          <p>My interests include machine learning, computer vision, natural language processing, LLM-powered applications and agentic automation. I enjoy learning new tools and translating ideas into working prototypes.</p>
          <a className="text-link" href="#contact">Let's connect <ArrowUpRight size={16} /></a>
        </motion.div>
        <motion.div className="about-side" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <div className="info-card"><span className="info-icon"><Code2 /></span><div><strong>Build</strong><p>Python applications & APIs</p></div></div>
          <div className="info-card"><span className="info-icon"><BrainCircuit /></span><div><strong>Explore</strong><p>ML, LLMs & intelligent systems</p></div></div>
          <div className="info-card"><span className="info-icon"><Zap /></span><div><strong>Improve</strong><p>Automation & useful experiences</p></div></div>
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section-shell section-pad" id="skills">
      <SectionHeading eyebrow="02 / TOOLKIT" title={<>My technical <span className="gradient-text">toolkit.</span></>} description="Technologies and concepts I use, practice and continue to develop." />
      <div className="skills-grid">
        {skills.map((group, i) => (
          <motion.div className="skill-card" key={group.group} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .06 }}>
            <div className="skill-card-top"><span className="skill-number">0{i + 1}</span><ChevronRight size={17} /></div>
            <h3>{group.group}</h3>
            <div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section-shell section-pad" id="projects">
      <SectionHeading eyebrow="03 / SELECTED WORK" title={<>Projects with a <span className="gradient-text">purpose.</span></>} description="A selection of projects across AI applications, computer vision and full-stack development." />
      <div className="projects-list">
        {projects.map((project, i) => (
          <motion.article className="project-card" key={project.number} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .15 }}>
            <div className="project-number">{project.number}</div>
            <div className="project-content">
              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <ul className="project-highlights">{project.highlights.map(point => <li key={point}><Check size={14} />{point}</li>)}</ul>
              <div className="tag-list project-tags">{project.stack.map(item => <span className="tag" key={item}>{item}</span>)}</div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">GitHub profile <Github size={15} /></a>
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={15} /></a>}
              </div>
            </div>
            <div className="project-art" aria-hidden="true">
              <div className="art-ring ring-a" /><div className="art-ring ring-b" />
              {i === 0 ? <BrainCircuit /> : i === 1 ? <Terminal /> : i === 2 ? <Cpu /> : <Database />}
              <span>0{i + 1}</span>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="project-note">Project descriptions are concise portfolio summaries. Add repository-specific links and screenshots before publishing.</p>
    </section>
  );
}

function Journey() {
  return (
    <section className="section-shell section-pad" id="journey">
      <SectionHeading eyebrow="04 / JOURNEY" title={<>Learning, building, <span className="gradient-text">growing.</span></>} description="Education and experience that shape my engineering foundation." />
      <div className="journey-grid">
        <div className="journey-column">
          <h3 className="column-title"><span><Workflow size={17} /></span> EXPERIENCE</h3>
          {experience.map(item => <div className="timeline-item" key={item.role}>
            <span className="timeline-dot" /><span className="timeline-period">{item.period}</span>
            <h4>{item.role}</h4><p className="timeline-org">{item.organization}</p><p>{item.description}</p>
          </div>)}
        </div>
        <div className="journey-column">
          <h3 className="column-title"><span><Code2 size={17} /></span> EDUCATION</h3>
          <div className="timeline-item"><span className="timeline-dot" /><span className="timeline-period">{education.period}</span>
            <h4>{education.degree}</h4><p className="timeline-org">{education.institution}</p><p>{education.score}</p>
          </div>
          <h3 className="column-title cert-title"><span><Sparkles size={17} /></span> CERTIFICATIONS</h3>
          <div className="cert-list">{certifications.map(cert => <div className="cert-item" key={cert}><Check size={15} />{cert}</div>)}</div>
        </div>
      </div>
    </section>
  );
}


function Contact() {
  return (
    <section className="section-shell section-pad contact-section" id="contact">
      <div className="contact-card">
        <div className="contact-orb" />
        <SectionHeading eyebrow="05 / CONTACT" title={<>Have an idea? Let's <span className="gradient-text">build it.</span></>} description="I'm interested in entry-level AI/ML, Generative AI and software engineering opportunities. Let's connect." />
        <a className="button button-primary contact-button" href={`mailto:${profile.email}?subject=${encodeURIComponent("Opportunity to connect")}`}>Say hello <Mail size={17} /></a>
        <div className="contact-details">
          <a href={`mailto:${profile.email}`}><Mail size={16} />{profile.email}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} />LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={16} />GitHub</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="footer section-shell"><a className="brand" href="#home"><span className="brand-mark">A<span>.</span></span><span>ANJALI<span className="brand-muted"> / AI</span></span></a><span>Designed & built with curiosity <span className="footer-heart">✦</span></span><span>© {new Date().getFullYear()} {profile.name}</span></footer>;
}

export default function App() {
  return <><div className="ambient ambient-one" /><div className="ambient ambient-two" /><Header /><main><Hero /><About /><Skills /><Projects /><Journey /><Contact /></main><Footer /></>;
}

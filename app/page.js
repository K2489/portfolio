"use client";

import { useEffect, useState } from "react";
import { motion, MotionConfig, useScroll, useSpring, useTransform } from "framer-motion";

const nav = ["About", "Skills", "Projects", "Journey", "Contact"];

const skills = [
  { group: "Programming", items: [
    ["Java", "JAVA", "Core language · OOP · Collections"],
    ["Python", "Py", "Programming · scripting"],
    ["JavaScript", "JS", "Web development"],
  ]},
  { group: "Web technologies", items: [
    ["HTML5", "5", "Semantic markup"],
    ["CSS3", "CSS", "Responsive styling"],
  ]},
  { group: "SAP S/4HANA EWM", items: [
    ["SAP EWM", "SAP", "Warehouse management"],
    ["ERP–EWM", "IDoc", "ALE distribution · IDocs"],
    ["Warehouse processes", "WH", "Inbound · outbound · POSC · LOSC"],
  ]},
  { group: "Data & databases", items: [
    ["SQL", "SQL", "RDBMS · query optimization"],
    ["NumPy", "NP", "Numerical computing"],
    ["Pandas", "PD", "Data analysis"],
    ["Matplotlib", "MPL", "Data visualization"],
    ["Power BI", "BI", "Business intelligence"],
  ]},
  { group: "Core concepts", items: [
    ["OOP", "OOP", "Object-oriented programming"],
    ["Collections", "COL", "Data structures"],
    ["Multithreading", "MT", "Concurrent programming"],
    ["File handling", "FILE", "Input / output"],
  ]},
];

const projects = [
  {
    number: "01", type: "SAP · ENTERPRISE SYSTEMS", title: "SAP S/4HANA EWM implementation",
    description: "Configured the ERP and EWM organisational structure, master data and warehouse layout for a logistics case study. Connected ERP and EWM using ALE distribution model, warehouse number and storage-location mapping.",
    details: ["Inbound: purchase order to putaway", "Outbound: sales order to goods issue", "POSC · LOSC · wave management"],
    tag: "Warehouse management",
  },
  {
    number: "02", type: "COMPUTER VISION · RESEARCH", title: "Colour detection system",
    description: "Developed an image-processing application using computer vision and RGB analysis, with potential industrial and automotive applications.",
    details: ["RGB colour analysis", "Image processing application", "Published in IJIRSET · May 2023"],
    tag: "Published research",
  },
];

const journey = [
  { year: "2017", title: "SSLC", place: "Devika English Medium High School · Ranebennur", detail: "Karnataka State Board · 90.08%" },
  { year: "2019", title: "Pre-University Course", place: "Devika PU College · Ranebennur", detail: "Karnataka PU Board · 65.00%" },
  { year: "2023", title: "B.E. Computer Science", place: "STJ Institute of Technology · Ranebennur", detail: "Visvesvaraya Technological University · CGPA 7.03" },
  { year: "2023", title: "Full Stack Web Development Training", place: "Tap Academy · Bengaluru", detail: "Intensive training in front-end and back-end technologies." },
  { year: "2022", title: "Web Development Intern", place: "Defence Research & Development Organisation (DRDO)", detail: "Internship period: 05 September 2022 – 04 October 2022. Assisted with front-end development projects and gained exposure to real-world web applications." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const svg = (d) => <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;

const tickerItems = [
  ["JAVA", <i key="j" className="devicon-java-plain colored" />],
  ["PYTHON", <i key="p" className="devicon-python-plain colored" />],
  ["SAP S/4HANA EWM", svg("M3 21V9l9-6 9 6v12M7 21v-8h10v8M7 17h10")],
  ["FULL STACK", svg("M12 3 3 8l9 5 9-5-9-5ZM3 13l9 5 9-5M3 17l9 5 9-5")],
  ["COMPUTER VISION", svg("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z")],
  ["DATA & ANALYTICS", svg("M4 20V10M10 20V4M16 20v-7M22 20H2")],
];

function SectionHeading({ eyebrow, title, index }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} className="section-heading">
      <div className="eyebrow"><span>{index}</span><i />{eyebrow}</div>
      <h2>{title}</h2>
    </motion.div>
  );
}

function SkillLogo({ name, mark, detail, index }) {
  const logoClasses = {
    Java: "devicon-java-plain colored",
    Python: "devicon-python-plain colored",
    JavaScript: "devicon-javascript-plain colored",
    HTML5: "devicon-html5-plain colored",
    CSS3: "devicon-css3-plain colored",
    SQL: "devicon-mysql-plain colored",
  };
  return (
    <motion.div className="skill-card" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: (index % 5) * 0.055, duration: 0.5 }} whileHover={{ y: -7, scale: 1.015 }}>
      <div className={`skill-mark mark-${mark.toLowerCase().replace(/[^a-z]/g, "")}`}>{logoClasses[name] ? <i className={logoClasses[name]} aria-label={`${name} logo`} /> : mark}</div>
      <div><h3>{name}</h3><p>{detail}</p></div>
    </motion.div>
  );
}

function MagneticLink({ href, children, className = "" }) {
  return <motion.a href={href} className={className} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>{children}</motion.a>;
}

export default function Home() {
  useEffect(() => {
    const items = document.querySelectorAll(".section-heading, .about-lead p, .about-facts > div, .about-note, .skill-group-title, .project-card, .contact-inner > *");
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    }), { threshold: 0.12 });
    items.forEach((el, i) => {
      el.classList.add("reveal");
      el.style.transitionDelay = `${(i % 4) * 90}ms`;
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const [activeYear, setActiveYear] = useState("2023");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, 100]);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <nav className="nav-shell">
        <a href="#top" className="brand-mark">KP<span>.</span></a>
        <div className="nav-links">{nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}</div>
        <a className="nav-cta" href="https://mail.google.com/mail/?view=cm&fs=1&to=kiran.kd2489@gmail.com">Let&apos;s talk <span>↗︎</span></a>
      </nav>

      <main id="top">
        <header className="hero wrap">
          <motion.div className="hero-copy" style={{ y: heroY }}>
            <motion.div className="availability" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}><span className="pulse-dot" /> DEVELOPER · SAP EWM · COMPUTER SCIENCE</motion.div>
            <motion.p className="hero-intro" initial="hidden" animate="show" variants={fadeUp}>Hello, I&apos;m Kiran Patil.</motion.p>
            <h1 className="hero-title"><span>KIRAN</span><span className="outline-word">PATIL</span></h1>
            <p className="hero-description">Computer Science Engineer with a foundation in full-stack development, SAP S/4HANA Extended Warehouse Management, and computer vision research.</p>
            <div className="hero-actions">
              <MagneticLink href="#projects" className="button button-primary">Explore my work <span>↘︎</span></MagneticLink>
              <MagneticLink href="/resume.pdf" className="button button-ghost" >View resume <span>↗︎</span></MagneticLink>
            </div>
            <div className="hero-meta"><span>BASED IN KARNATAKA, INDIA</span><span>SCROLL TO EXPLORE ↓</span></div>
          </motion.div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.88, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: 0.25 }}>
            <div className="art-orbit orbit-a" /><div className="art-orbit orbit-b" />
            <div className="art-grid" />
            <div className="art-photo" role="img" aria-label="Portrait of Kiran Patil" /><div className="art-monogram">K<span>P</span></div>
            <div className="art-caption"><span>CREATIVE MIND</span><b>Curious by nature.<br/>Driven by technology.</b></div>
          </motion.div>
        </header>

        <div className="ticker" aria-label="Areas of focus"><div className="ticker-track">{Array.from({ length: 2 }).map((_, i) => <div className="ticker-group" key={i}>{tickerItems.map(([x, logo]) => <span key={x}><b aria-hidden="true">{logo}</b>{x}</span>)}</div>)}</div></div>

        <section id="about" className="section wrap about-section">
          <SectionHeading index="01" eyebrow="A LITTLE INTRODUCTION" title={<>Curiosity is my<br/><em>starting point.</em></>} />
          <div className="about-grid">
            <div className="about-lead"><p>I&apos;m a Computer Science Engineer from <strong>Ranebennur, Karnataka</strong>, interested in building useful technology and understanding how things work.</p><p>My learning journey spans full-stack web development, enterprise warehouse management with SAP S/4HANA EWM, and computer vision. I enjoy connecting concepts, solving problems, and turning ideas into practical outcomes.</p></div>
            <div className="about-facts">
              <div><span>01 / EDUCATION</span><b>B.E. Computer Science</b><small>VTU · 2023</small></div>
              <div><span>02 / TRAINING</span><b>Full Stack Web Development</b><small>Tap Academy · Bengaluru</small></div>
              <div><span>03 / RESEARCH</span><b>Published research paper</b><small>IJIRSET · May 2023</small></div>
              <div><span>04 / EXPERIENCE</span><b>Web Development Intern</b><small>DRDO</small></div>
            </div>
          </div>
          <div className="about-note"><span>MY APPROACH</span><p>Stay curious. Keep learning. Build with purpose.</p><span className="note-star">✳</span></div>
        </section>

        <section id="skills" className="section wrap skills-section">
          <SectionHeading index="02" eyebrow="MY TOOLKIT" title={<>Skills & <em>technologies.</em></>} />
          <p className="section-intro">A growing toolkit across programming, web development, enterprise systems and data.</p>
          <div className="skills-groups">{skills.map((group, gi) => <div className="skill-group" key={group.group}><div className="skill-group-title"><span>0{gi + 1}</span><h3>{group.group}</h3><i /></div><div className="skill-grid">{group.items.map(([name, mark, detail], i) => <SkillLogo key={name} name={name} mark={mark} detail={detail} index={i + gi * 3} />)}</div></div>)}</div>
        </section>

        <section id="projects" className="section wrap projects-section">
          <SectionHeading index="03" eyebrow="SELECTED WORK" title={<>Ideas into <em>execution.</em></>} />
          <p className="section-intro">A selection of academic and hands-on work that reflects my interests and technical learning.</p>
          <div className="project-list">{projects.map((project) => <motion.article key={project.number} className="project-card" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} whileHover={{ borderColor: "rgba(199,255,92,.45)" }}><div className="project-number">{project.number}</div><div className="project-content"><div className="project-type">{project.type}</div><h3>{project.title}</h3><p>{project.description}</p><ul>{project.details.map((d) => <li key={d}>{d}</li>)}</ul><span className="project-tag">{project.tag}</span></div><div className="project-visual">{project.number === "01" ? <div className="warehouse-visual"><span>ERP</span><i>↔</i><span>EWM</span><b>WAREHOUSE FLOW</b><div className="warehouse-bars"><i/><i/><i/><i/><i/></div></div> : <div className="rgb-visual"><div/><div/><div/><span>RGB / 03</span></div>}</div></motion.article>)}</div>
        </section>

        <section id="journey" className="section wrap journey-section">
          <SectionHeading index="04" eyebrow="THE ROAD SO FAR" title={<>Learning is a <em>journey.</em></>} />
          <p className="section-intro">Every milestone adds a new perspective. Here&apos;s a snapshot of my education and early professional journey.</p>
          <div className="journey-layout">
            <aside className="year-rail"><span className="rail-label">TIMELINE</span>{["2017", "2019", "2023"].map((year) => <button key={year} className={activeYear === year ? "year-button active" : "year-button"} onClick={() => { setActiveYear(year); document.getElementById(`year-${year}`)?.scrollIntoView({ behavior: "smooth", block: "center" }); }}>{year}<i /></button>)}</aside>
            <div className="timeline">{journey.map((item, i) => <motion.article id={journey.findIndex((entry) => entry.year === item.year) === i ? `year-${item.year}` : `milestone-${i}`} key={`${item.year}-${item.title}`} className="timeline-item" initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.4 }} onViewportEnter={() => { if (["2017", "2019", "2023"].includes(item.year)) setActiveYear(item.year); }}><div className="timeline-year">{item.year}</div><div className="timeline-marker"><i /></div><div className="timeline-card"><span className="timeline-index">MILESTONE / 0{i + 1}</span><h3>{item.title}</h3><p className="timeline-place">{item.place}</p><p>{item.detail}</p></div></motion.article>)}</div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-inner wrap">
            <div className="eyebrow"><span>05</span><i /> OPEN TO MEANINGFUL OPPORTUNITIES</div>
            <h2>Have a project<br/>in <em>mind?</em></h2>
            <p>I&apos;m always interested in connecting with people, exploring ideas and discussing opportunities in technology.</p>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=kiran.kd2489@gmail.com" target="_blank" rel="noreferrer" className="button button-ghost contact-cta">Let&apos;s work together <span>↗︎</span></a>
            <div className="contact-bottom"><a href="https://mail.google.com/mail/?view=cm&fs=1&to=kiran.kd2489@gmail.com" target="_blank" rel="noreferrer">✉ kiran.kd2489@gmail.com</a><a href="https://www.linkedin.com/in/kiran-patil-a95b18254" target="_blank" rel="noreferrer"><b>in</b> LinkedIn ↗︎</a><span>📍 Karnataka, India</span></div>
          </div>
        </section>

        <footer className="signature-footer">
          <div className="wrap"><div className="footer-top"><span>THANK YOU FOR SCROLLING</span><a href="#top">BACK TO TOP ↑</a></div><motion.div className="signature-name" initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} role="img" aria-label="Kiran Patil">{[..."KIRAN PATIL"].map((c, i) => <span key={i} aria-hidden="true" style={{ animationDelay: `${i * 0.12}s` }}>{c === " " ? "\u00a0" : c}</span>)}</motion.div><div className="footer-bottom"><span>© 2026 KIRAN PATIL</span><span>DESIGNED WITH CURIOSITY · BUILT WITH PURPOSE</span><a href="#top">↑</a></div></div>
        </footer>
      </main>
    </MotionConfig>
  );
}

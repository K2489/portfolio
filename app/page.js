"use client";
import { motion, MotionConfig } from "framer-motion";

const nav = ["About", "Skills", "Projects", "Journey", "Contact"];
const tape = ["Java", "Python", "SQL", "JavaScript", "SAP EWM", "Power BI", "HTML5", "CSS3"];
const skills = [
  ["SAP EWM", ["Warehouse configuration", "ERP–EWM integration", "Inbound and outbound", "Wave management"]],
  ["Development", ["Java", "Python", "JavaScript", "SQL", "HTML5", "CSS3"]],
  ["Data", ["NumPy", "Pandas", "Matplotlib", "Power BI"]],
  ["Concepts", ["OOP", "Collections", "Multithreading", "File handling", "Query optimisation"]],
];
const flows = [
  ["Inbound", "Purchase order", "Putaway"],
  ["Outbound", "Sales order", "Goods issue"],
];
const card = "rounded-3xl border border-white/10 bg-white/5 p-6";
const primary = "rounded-full bg-lime-300 px-6 py-3 font-semibold text-indigo-950 hover:bg-lime-200";
const ghost = "rounded-full border border-white/25 px-6 py-3 font-semibold hover:bg-white/10";

const rise = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
};

function Section({ id, title, children }) {
  return (
    <motion.section id={id} className="py-14" {...rise}>
      <h2 className="mb-7 text-3xl font-bold md:text-4xl">{title}</h2>
      {children}
    </motion.section>
  );
}

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <nav className="sticky top-3 z-10 mx-auto flex w-fit max-w-[95%] flex-wrap justify-center gap-1 rounded-3xl border border-white/10 bg-indigo-950/80 p-2 text-sm backdrop-blur">
        {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="rounded-full px-3 py-1.5 hover:bg-white/10">{n}</a>)}
      </nav>

      <header className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 md:grid-cols-[1.4fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <p className="mb-5 w-fit rounded-full border border-lime-300/40 px-4 py-1 text-sm text-lime-300">Open to developer and SAP EWM roles</p>
          <h1 className="text-6xl font-extrabold tracking-tight md:text-7xl">Kiran Patil</h1>
          <p className="mt-3 text-2xl text-violet-300">Full stack developer</p>
          <p className="my-6 max-w-md text-lg text-indigo-200">Hands-on SAP S/4HANA warehouse management project experience, with Java, Python and JavaScript.</p>
          <div className="flex flex-wrap gap-3">
            <a className={primary} href="#projects">View projects</a>
            <a className={ghost} href="/resume.pdf" download>Download resume</a>
          </div>
        </motion.div>
        <motion.div
          className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[3rem] border border-white/15 bg-gradient-to-br from-violet-600 to-indigo-900"
          initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }}
        >
          <span className="absolute inset-0 grid place-items-center text-8xl font-extrabold text-white/80">KP</span>
          <div role="img" aria-label="Kiran Patil" className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url(/profile.jpg)" }} />
        </motion.div>
      </header>

      <div aria-hidden="true" className="overflow-hidden whitespace-nowrap border-y border-white/10 py-4 text-lg font-semibold text-violet-300">
        <motion.div className="inline-block" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 25, ease: "linear", repeat: Infinity }}>
          {[...tape, ...tape, ...tape, ...tape].map((t, i) => <span key={i} className="px-6">{t}</span>)}
        </motion.div>
      </div>

      <main className="mx-auto max-w-5xl px-5">
        <Section id="about" title="About me">
          <p className="max-w-3xl text-xl text-indigo-100 md:text-2xl">I’m a computer science engineer from Ranebennur, Karnataka. I trained in full stack development at Tap Academy, Bengaluru, and I have published work in computer vision.</p>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid gap-4 md:grid-cols-2">
            {skills.map(([group, items]) => (
              <div key={group} className={card}>
                <h3 className="mb-4 text-xl font-bold">{group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {items.map((s) => <li key={s} className="rounded-full bg-violet-500/20 px-3 py-1 text-sm">{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Featured projects">
          <div className="grid gap-4 md:grid-cols-2">
            <motion.article className={card} whileHover={{ y: -6 }}>
              <p className="text-sm text-lime-300"></p>
              <h3 className="my-2 text-2xl font-bold">SAP S/4HANA EWM implementation</h3>
              <p className="text-indigo-200">Configured the organisation structure, master data and warehouse layout for a logistics case study, including wave management.</p>
              {flows.map(([name, from, to]) => (
                <div key={name} className="mt-4">
                  <p className="text-sm text-indigo-300">{name}</p>
                  <div className="mt-1 flex items-center gap-2 text-sm font-semibold">
                    <span>{from}</span><span className="h-px flex-1 bg-lime-300" /><span>{to}</span>
                  </div>
                </div>
              ))}
            </motion.article>
            <motion.article className={card} whileHover={{ y: -6 }}>
              <p className="text-sm text-lime-300">Published in IJIRSET, May 2023</p>
              <h3 className="my-2 text-2xl font-bold">Colour detection system</h3>
              <p className="text-indigo-200">An image processing application that uses RGB analysis for industrial and automotive uses.</p>
              <div className="mt-6 flex h-24 overflow-hidden rounded-2xl" aria-hidden="true">
                <span className="flex-1 bg-red-500" /><span className="flex-1 bg-green-500" /><span className="flex-1 bg-blue-500" />
              </div>
            </motion.article>
          </div>
        </Section>

        <Section id="journey" title="Journey">
          <div className="space-y-4">
            <div className={card}>
              <h3 className="text-xl font-bold">Web development intern, DRDO</h3>
              <p className="text-indigo-200">Assisted with front-end development projects and gained exposure to real-world web applications.</p>
            </div>
            <div className={card}>
              <h3 className="text-xl font-bold">B.E. in Computer Science, 2023</h3>
              <p className="text-indigo-200">STJ Institute of Technology, Ranebennur (VTU). CGPA 7.03</p>
              <p className="text-indigo-200">Also: Power BI data visualisation training and a mobile app development workshop.</p>
            </div>
          </div>
        </Section>

        <Section id="contact" title="Let’s work together">
          <div className={`${card} text-center`}>
            <p className="mb-6 text-lg text-indigo-200">I’m glad to hear about developer and SAP EWM roles.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a className={primary} href="mailto:kiran.kd2489@gmail.com">Email me</a>
              <a className={ghost} href="https://www.linkedin.com/in/kiran-patil-a95b18254">LinkedIn</a>
            </div>
            <p className="mt-5 text-indigo-300">kiran.kd2489@gmail.com</p>
          </div>
        </Section>
        <footer className="py-8 text-center text-sm text-indigo-300">© 2026 Kiran Patil</footer>
      </main>
    </MotionConfig>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const navItems = ["Home", "About", "Education", "Skills", "Projects", "Experience", "Certifications", "Contact"];

const education = [
  { year: "2023 — 2027", title: "B.Tech in Computer Science and Engineering", school: "VIT-AP University", result: "CGPA: 8.54" },
  { year: "2021 — 2023", title: "Intermediate (MPC)", school: "Sri Chaitanya Junior College", result: "Percentage: 89%" },
  { year: "2020 — 2021", title: "Class X", school: "Sri Chaitanya School", result: "CGPA: 10/10" },
];

const skillGroups = [
  { icon: "</>", title: "Frontend", items: ["React", "HTML", "CSS", "Vite"] },
  { icon: "{ }", title: "Backend", items: ["Node.js", "Express.js", "JWT", "REST APIs"] },
  { icon: "DB", title: "Databases", items: ["MongoDB", "MySQL"] },
  { icon: "01", title: "Languages", items: ["Java", "JavaScript", "C", "SQL"] },
  { icon: "AI", title: "AI & APIs", items: ["Gemini API", "Gmail API"] },
  { icon: "↗", title: "Tools & Deployment", items: ["Git", "GitHub", "Postman", "Arduino IDE", "Vercel", "Render"] },
];

type Project = {
  title: string;
  kind: string;
  description: string;
  stack: string[];
  live?: string;
  github?: string;
  tone: string;
  preview: string;
};

const projects: Project[] = [
  {
    title: "AI Study Assistant",
    kind: "Full-stack AI platform",
    description: "A study platform that turns uploaded PDFs into AI summaries, answers, quizzes and flashcards, with authentication, score tracking and private saved study history.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Gemini API", "JWT"],
    live: "https://ai-study-assistant-psi-dusky.vercel.app/",
    github: "https://github.com/Tejaswini-1407/ai-study-assistant",
    tone: "violet",
    preview: "Study smarter, not harder.",
  },
  {
    title: "FocusFlow",
    kind: "AI-generated productivity website",
    description: "A polished student productivity concept with a responsive SaaS-style landing page, local task planner, FAQ accordion and browser-based task storage.",
    stack: ["React", "Vite", "CSS", "Lucide React", "localStorage"],
    live: "https://focusflow-ai-website.vercel.app/",
    github: "https://github.com/Tejaswini-1407/focusflow-ai-website",
    tone: "cyan",
    preview: "Make every study session count.",
  },
  {
    title: "PickSmart",
    kind: "E-commerce with Razorpay",
    description: "A responsive full-stack storefront for browsing products, managing a local cart and completing a Razorpay test-mode checkout with success and failure flows.",
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "Razorpay API"],
    live: "https://picksmart-razorpay.onrender.com/",
    github: "https://github.com/Tejaswini-1407/picksmart-dummy",
    tone: "orange",
    preview: "Smart choices. Simple shopping.",
  },
  {
    title: "Gmail Analyzer",
    kind: "Email analytics application",
    description: "A web app that signs users in with Gmail OAuth, searches inbox messages by keyword, displays email details and stores search results in MongoDB.",
    stack: ["Node.js", "Express.js", "Gmail API", "Google OAuth", "MongoDB", "EJS"],
    github: "https://github.com/Tejaswini-1407/gmail-analyzer",
    tone: "pink",
    preview: "Find the signal in your inbox.",
  },
  {
    title: "InAmigos NGO Awareness",
    kind: "Internship project",
    description: "A responsive NGO awareness website developed and deployed during the InAmigos Foundation AI Web Development internship.",
    stack: ["HTML", "CSS", "JavaScript"],
    live: "https://tejaswini-1407.github.io/inamigos-ngo-awareness/",
    tone: "green",
    preview: "Awareness that inspires action.",
  },
  {
    title: "IoT Smart Safety & Health Monitoring",
    kind: "IoT system",
    description: "An Arduino-based system for real-time health monitoring with data connected to ThingSpeak.",
    stack: ["Arduino", "Arduino IDE", "ThingSpeak", "IoT"],
    tone: "blue",
    preview: "Live safety & health signals.",
  },
];

const certifications = [
  { name: "Artificial Intelligence Fundamentals", issuer: "IBM" },
  { name: "Cybersecurity Fundamentals", issuer: "IBM" },
  { name: "Cloud Foundations", issuer: "AWS Academy" },
  { name: "Cloud Architecture", issuer: "AWS Academy" },
  { name: "AI for All", issuer: "Intel | Skill India" },
  { name: "Front End Developer Trainee Internship", issuer: "Certification" },
];

function ExternalLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function SectionHead({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="section-head reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className={`project-card ${project.tone} reveal`} style={{ "--delay": `${(index % 2) * 100}ms` } as React.CSSProperties}>
      <div className="project-visual">
        <div className="window-bar"><i /><i /><i /><span>{project.kind}</span></div>
        <div className="visual-content">
          <span className="visual-index">0{index + 1}</span>
          <div className="visual-orbit" />
          <p>{project.preview}</p>
          <div className="visual-lines"><i /><i /><i /></div>
        </div>
      </div>
      <div className="project-body">
        <span className="project-kind">{project.kind}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
        <div className="project-links">
          {project.live && <ExternalLink href={project.live} className="project-link primary">Live demo <span>↗</span></ExternalLink>}
          {project.github && <ExternalLink href={project.github} className="project-link">GitHub <span>↗</span></ExternalLink>}
        </div>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    }), { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => { window.removeEventListener("scroll", onScroll); observer.disconnect(); };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="ambient" aria-hidden="true"><i /><i /><i /></div>
      <header className={scrolled ? "site-header scrolled" : "site-header"}>
        <nav className="nav-shell" aria-label="Primary navigation">
          <a className="brand" href="#home" aria-label="Tejaswini home"><span>TS</span><strong>Tejaswini</strong></a>
          <button className="menu-button" aria-expanded={menuOpen} aria-controls="nav-links" onClick={() => setMenuOpen(!menuOpen)}>
            <span className="sr-only">Toggle navigation</span><i /><i />
          </button>
          <div id="nav-links" className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
          </div>
        </nav>
      </header>

      <main id="main">
        <section id="home" className="hero section-shell">
          <div className="hero-copy reveal visible">
            <span className="status"><i /> Open to internship opportunities</span>
            <p className="hero-kicker">Hello, I&apos;m</p>
            <h1>Kumbha Sai Lakshmi <span>Tejaswini.</span></h1>
            <div className="role-line"><span className="prompt">&gt;</span><span className="typing">Full-Stack Web Developer</span></div>
            <p className="hero-intro">Computer Science student building AI-powered applications, full-stack web experiences and connected IoT systems — with curiosity, care and a focus on useful outcomes.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">View projects <span>↘</span></a>
              <a className="button secondary" href="/KumbhaSaiLakshmiTejaswini_FullStackresume.pdf" target="_blank" rel="noopener noreferrer">Download resume <span>↓</span></a>
              <a className="text-link" href="#contact">Contact me <span>→</span></a>
            </div>
            <div className="social-row" aria-label="Social links">
              <ExternalLink href="https://www.linkedin.com/in/sailakshmitejaswini/" className="social-link"><span>in</span> LinkedIn</ExternalLink>
              <ExternalLink href="https://github.com/Tejaswini-1407" className="social-link"><span>GH</span> GitHub</ExternalLink>
              <a href="mailto:kumbhasailakshmitejaswini@gmail.com" className="social-link"><span>@</span> Email</a>
            </div>
          </div>
          <div className="hero-portrait reveal visible">
            <div className="portrait-halo" />
            <div className="portrait-frame">
              <Image
                src="/tejaswini-profile.png"
                alt="Kumbha Sai Lakshmi Tejaswini outdoors, smiling at the camera"
                width={1365}
                height={2048}
                sizes="(max-width: 760px) 91vw, 410px"
                priority
              />
              <div className="portrait-label"><span>Based in India</span><strong>CSE · VIT-AP</strong></div>
            </div>
            <div className="floating-code code-one">&lt;build /&gt;</div>
            <div className="floating-code code-two">{`{ create }`}</div>
          </div>
          <a className="scroll-cue" href="#about"><span>Scroll to explore</span><i /></a>
        </section>

        <section id="about" className="about section-shell section-pad">
          <SectionHead eyebrow="01 / About" title="Curious by nature. Practical by choice." />
          <div className="about-grid">
            <div className="about-copy reveal">
              <p className="lead">I&apos;m a Computer Science and Engineering student at VIT-AP University with hands-on experience in AI-powered applications, full-stack web development and IoT systems.</p>
              <p>I enjoy taking an idea from interface to deployment — working with React, Node.js, Express.js and MongoDB, then connecting the pieces through thoughtful APIs. My recent work explores how AI can make studying, productivity and everyday digital tasks more useful.</p>
            </div>
            <div className="about-notes reveal">
              <div><span>Currently</span><strong>B.Tech CSE · 2023—2027</strong></div>
              <div><span>Exploring</span><strong>AI integration + full-stack systems</strong></div>
              <div><span>Working style</span><strong>Communication · teamwork · adaptability</strong></div>
            </div>
          </div>
        </section>

        <section id="education" className="section-shell section-pad">
          <SectionHead eyebrow="02 / Education" title="The path so far." copy="A steady foundation in computer science, problem-solving and continuous learning." />
          <div className="timeline">
            {education.map((item, index) => (
              <article className="timeline-item reveal" key={item.title} style={{ "--delay": `${index * 80}ms` } as React.CSSProperties}>
                <span className="timeline-dot" /><span className="timeline-year">{item.year}</span>
                <div><h3>{item.title}</h3><p>{item.school}</p><strong>{item.result}</strong></div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="skills-section section-pad">
          <div className="section-shell">
            <SectionHead eyebrow="03 / Technical Skills" title="A toolkit built by making." copy="Technologies I have worked with across interfaces, APIs, databases, AI integrations and deployment." />
            <div className="skills-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-card reveal" key={group.title} style={{ "--delay": `${(index % 3) * 70}ms` } as React.CSSProperties}>
                  <div className="skill-icon">{group.icon}</div><h3>{group.title}</h3>
                  <div className="skill-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section-shell section-pad">
          <SectionHead eyebrow="04 / Featured Projects" title="Ideas, turned into working products." copy="Selected work spanning AI learning tools, productivity, e-commerce, email analytics and connected systems." />
          <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}</div>
        </section>

        <section id="experience" className="experience-section section-pad">
          <div className="section-shell">
            <SectionHead eyebrow="05 / Experience" title="Learning in the real world." />
            <article className="experience-card reveal">
              <div className="experience-date"><span>July 2026</span><strong>2 weeks · Remote</strong></div>
              <div className="experience-main">
                <span className="experience-type">Internship</span>
                <h3>AI Web Development Intern</h3><h4>InAmigos Foundation</h4>
                <ul>
                  <li>Developed and deployed an NGO awareness website using HTML, CSS and JavaScript.</li>
                  <li>Created AI-generated responsive web pages using modern web development tools.</li>
                  <li>Designed UI/UX improvement proposals and Figma mockups for the NGO website.</li>
                </ul>
              </div>
              <div className="experience-mark" aria-hidden="true">IA</div>
            </article>
          </div>
        </section>

        <section id="certifications" className="section-shell section-pad">
          <SectionHead eyebrow="06 / Certifications" title="Learning beyond the classroom." />
          <div className="cert-grid">
            {certifications.map((cert, index) => (
              <article className="cert-card reveal" key={cert.name} style={{ "--delay": `${(index % 3) * 70}ms` } as React.CSSProperties}>
                <span className="cert-number">0{index + 1}</span><div><p>{cert.issuer}</p><h3>{cert.name}</h3></div><span className="cert-seal">✓</span>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section section-pad">
          <div className="section-shell contact-inner reveal">
            <span className="eyebrow">07 / Contact</span>
            <h2>Let&apos;s build something <span>meaningful.</span></h2>
            <p>I&apos;m open to internship opportunities and conversations with recruiters, developers and collaborators. If my work connects with what you&apos;re building, I&apos;d love to hear from you.</p>
            <div className="contact-links">
              <a href="mailto:kumbhasailakshmitejaswini@gmail.com"><span>@</span><div><small>Email</small><strong>kumbhasailakshmitejaswini@gmail.com</strong></div><i>↗</i></a>
              <ExternalLink href="https://www.linkedin.com/in/sailakshmitejaswini/"><span>in</span><div><small>LinkedIn</small><strong>sailakshmitejaswini</strong></div><i>↗</i></ExternalLink>
              <ExternalLink href="https://github.com/Tejaswini-1407"><span>GH</span><div><small>GitHub</small><strong>Tejaswini-1407</strong></div><i>↗</i></ExternalLink>
              <a href="tel:+916305324424"><span>☎</span><div><small>Phone</small><strong>+91 63053 24424</strong></div><i>↗</i></a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="section-shell footer-grid">
          <div><a className="brand" href="#home"><span>TS</span><strong>Tejaswini</strong></a><p>Computer Science student crafting thoughtful full-stack experiences.</p></div>
          <div className="footer-nav">{["About", "Skills", "Projects", "Experience", "Contact"].map((item) => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</div>
          <div className="footer-social"><ExternalLink href="https://www.linkedin.com/in/sailakshmitejaswini/">in</ExternalLink><ExternalLink href="https://github.com/Tejaswini-1407">GH</ExternalLink><a href="mailto:kumbhasailakshmitejaswini@gmail.com">@</a></div>
        </div>
        <div className="section-shell footer-bottom"><p>© 2026 Kumbha Sai Lakshmi Tejaswini. Built with intention.</p><a href="#home" aria-label="Back to top">Back to top ↑</a></div>
      </footer>
    </>
  );
}

"use client";

const services = [
  { number: "01", title: "Web Development", description: "Modern, responsive websites that help businesses build a strong and memorable digital presence.", tags: ["Next.js", "TypeScript", "Tailwind CSS"] },
  { number: "02", title: "Web Applications", description: "Custom applications that simplify workflows, solve problems, and grow with your business.", tags: ["React", "Supabase", "APIs"] },
  { number: "03", title: "AI Solutions", description: "Intelligent digital products and AI-powered experiences made for a changing world.", tags: ["AI Integration", "LLMs", "Automation"] },
  { number: "04", title: "Digital Experiences", description: "Thoughtful interfaces that bring together usability, performance, and modern design.", tags: ["UI/UX", "Responsive", "PWA"] },
];

const projects = [
  {
    number: "01",
    name: "CRYXZZ AI",
    category: "ARTIFICIAL INTELLIGENCE",
    description: "An AI assistant platform built to make intelligent conversations and creative AI tools more accessible.",
    stack: ["AI Assistant", "Image Generation", "Web Platform"],
    url: "https://cryxzz-ai1.vercel.app/",
    source: "",
    action: "Explore live project",
    visual: "visual-cryxzz",
    visualLabel: "YOUR IDEAS. INTELLIGENCE, UNLEASHED.",
    visualMark: "C",
  },
  {
    number: "02",
    name: "KinetiFind",
    category: "FITNESS DISCOVERY & BOOKING",
    description: "A Bohol-wide platform connecting people with gyms, fitness coaches, and training opportunities.",
    stack: ["Next.js", "TypeScript", "Supabase"],
    url: "https://kinetifind-csx631j7p-samillanoclark56-8121.vercel.app/index.html",
    source: "https://github.com/samillanoclark56-ux/KinetiFind",
    action: "Explore live project",
    visual: "visual-kineti",
    visualLabel: "FIND YOUR NEXT MOVE",
    visualMark: "K",
  },
  {
    number: "03",
    name: "MotoCare Fleet",
    category: "MOTORCYCLE MANAGEMENT",
    description: "A preventive-maintenance concept for tracking motorcycle condition, service schedules, and mechanic checklists.",
    stack: ["Offline Web App", "PWA", "Maintenance"],
    url: "",
    source: "",
    action: "",
    visual: "visual-motocare",
    visualLabel: "MAINTENANCE, MADE SMARTER",
    visualMark: "M",
  },
  {
    number: "05",
    name: "BoholTambayan",
    category: "BOHOL-WIDE STRANGER CHAT",
    description: "A random stranger chat experience connecting people across Bohol through a simple online platform.",
    stack: ["Random Chat", "Realtime Communication", "Web Platform"],
    url: "https://boholtambayan.onrender.com",
    source: "",
    action: "Explore live project",
    visual: "visual-bohol",
    visualLabel: "MEET SOMEONE NEW IN BOHOL",
    visualMark: "B",
  },
  {
    number: "04",
    name: "Campus Helmet Hub",
    category: "SERVICE BOOKING PLATFORM",
    description: "A helmet-cleaning service platform with customer bookings, payment options, support, and cleaning progress updates.",
    stack: ["Next.js", "Supabase", "PWA"],
    url: "https://campus-helmet-hub.onrender.com/",
    source: "",
    action: "Explore live project",
    visual: "visual-helmet",
    visualLabel: "A CLEANER RIDE STARTS HERE",
    visualMark: "H",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <nav className="nav-container" aria-label="Main navigation">
          <a href="#home" className="brand">V3NOM<span>.DEV</span></a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#work">Our work</a>
            <a href="#about">About</a>
          </div>
          <a href="#contact" className="nav-cta">Let&apos;s talk <span>↗</span></a>
        </nav>
      </header>

      <section id="home" className="hero section-container">
        <div className="hero-top">
          <span className="eyebrow"><span className="status-dot" /> DIGITAL SOLUTIONS STUDIO</span>
          <span className="hero-location">INDEPENDENT STUDIO · PHILIPPINES</span>
        </div>
        <div className="hero-content">
          <p className="hero-kicker">DESIGNING AND BUILDING FOR WHAT&apos;S NEXT.</p>
          <h1>We build<br />digital things<br /><span>that matter.</span></h1>
          <div className="hero-bottom">
            <p>We design and develop modern websites, powerful applications, and intelligent digital experiences that move businesses forward.</p>
            <a href="#work" className="primary-button">Explore our work <span>↘</span></a>
          </div>
        </div>
        <div className="hero-index"><span>CREATIVITY × TECHNOLOGY</span><span>EST. 2026</span></div>
      </section>

      <section className="intro-section">
        <div className="section-container intro-grid">
          <span className="section-label">[ WHAT WE DO ]</span>
          <h2>Turning ideas into<br /><span>digital reality.</span></h2>
          <p>V3NOM.DEV is an independent digital solutions studio focused on building useful, thoughtful, and accessible technology.</p>
        </div>
      </section>

      <section id="services" className="section-container content-section">
        <div className="section-heading">
          <div><span className="section-label">[ 01 — SERVICES ]</span><h2>What we do.</h2></div>
          <p>From the first idea to the final product, we build digital solutions with purpose.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="card-number">{service.number}</span>
              <div><h3>{service.title}</h3><p>{service.description}</p></div>
              <div className="tag-list">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <span className="card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="work-section">
        <div className="section-container content-section">
          <div className="section-heading work-heading">
            <div><span className="section-label">[ 02 — SELECTED WORK ]</span><h2>Made to move<br />things forward.</h2></div>
            <p>A selection of digital products and prototypes from the V3NOM.DEV ecosystem. Each project starts with a problem worth solving.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-visual ${project.visual}`}>
                  <div className="visual-topline"><span>V3NOM.DEV / PROJECT {project.number}</span><span>↗</span></div>
                  <div className="visual-art">
                    <span className="visual-orbit orbit-one" />
                    <span className="visual-orbit orbit-two" />
                    <span className="visual-mark">{project.visualMark}</span>
                    <span className="visual-caption">{project.visualLabel}</span>
                  </div>
                  <div className="visual-bottomline"><span>INDEPENDENT DIGITAL PRODUCT</span><span>2026</span></div>
                </div>
                <div className="project-card-body">
                  <div className="project-meta"><span>{project.number} / 05</span><span>{project.category}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <div className="project-actions">
                    {project.url ? <a className="project-link" href={project.url} target="_blank" rel="noreferrer">{project.action} <span>↗</span></a> : <span className="project-status">Prototype / concept</span>}
                    {project.source ? <a className="source-link" href={project.source} target="_blank" rel="noreferrer">Source code ↗</a> : null}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="work-note">Selected projects — product details and availability may evolve as development continues.</p>
        </div>
      </section>

      <section id="about" className="section-container about-section">
        <span className="section-label">[ 03 — ABOUT THE STUDIO ]</span>
        <div className="about-content">
          <h2>Small studio.<br /><span>Big ambitions.</span></h2>
          <div>
            <p>We believe great technology starts with a simple idea and the determination to make it real.</p>
            <p>V3NOM.DEV brings together design, development, and innovation to create meaningful digital solutions for people and businesses.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="section-container contact-content">
          <span className="section-label">[ 04 — START A PROJECT ]</span>
          <h2>Have an idea?<br /><span>Let&apos;s build it.</span></h2>
          <p>Have a project in mind or need a digital solution for your business? Let&apos;s talk about what we can create together.</p>
          <a href="mailto:samillanoclark56@gmail.com" className="contact-button">samillanoclark56@gmail.com <span>↗</span></a>
          <div className="social-links" aria-label="Social links">
            <a href="https://www.facebook.com/clark.samillano.184/" target="_blank" rel="noreferrer">Facebook ↗</a>
            <a href="https://github.com/samillanoclark56-ux" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="mailto:samillanoclark56@gmail.com">Email ↗</a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-container footer-content">
          <a href="#home" className="brand footer-brand">V3NOM<span>.DEV</span></a>
          <p>Building what comes next.</p>
          <span>© 2026 V3NOM.DEV. All rights reserved.</span>
        </div>
      </footer>
    </main>
  );
}

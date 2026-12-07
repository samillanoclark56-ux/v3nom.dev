const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Modern, responsive websites that help businesses build a strong and memorable digital presence.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Web Applications",
    description:
      "Custom applications that simplify workflows, solve problems, and grow with your business.",
    tags: ["React", "Supabase", "APIs"],
  },
  {
    number: "03",
    title: "AI Solutions",
    description:
      "Intelligent digital products and AI-powered experiences made for a changing world.",
    tags: ["AI Integration", "LLMs", "Automation"],
  },
  {
    number: "04",
    title: "Digital Experiences",
    description:
      "Thoughtful interfaces that bring together usability, performance, and modern design.",
    tags: ["UI/UX", "Responsive", "PWA"],
  },
];

const projects = [
  {
    number: "01",
    name: "CRYXZZ AI",
    category: "ARTIFICIAL INTELLIGENCE",
    description:
      "An AI assistant platform exploring intelligent conversations and creative tools.",
  },
  {
    number: "02",
    name: "KinetiFind",
    category: "WEB APPLICATION",
    description:
      "A fitness discovery and booking platform connecting people with gyms and coaches.",
  },
  {
    number: "03",
    name: "Driveway Delivery",
    category: "DELIVERY TECHNOLOGY",
    description:
      "A digital solution concept for streamlining local delivery operations.",
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <nav className="nav-container" aria-label="Main navigation">
          <a href="#home" className="brand">
            V3NOM<span>.DEV</span>
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#work">Our work</a>
            <a href="#about">About</a>
          </div>
          <a href="#contact" className="nav-cta">
            Let&apos;s talk <span>↗</span>
          </a>
        </nav>
      </header>

      <section id="home" className="hero section-container">
        <div className="hero-top">
          <span className="eyebrow">
            <span className="status-dot" /> DIGITAL SOLUTIONS STUDIO
          </span>
          <span className="hero-location">INDEPENDENT STUDIO · PHILIPPINES</span>
        </div>

        <div className="hero-content">
          <p className="hero-kicker">DESIGNING AND BUILDING FOR WHAT&apos;S NEXT.</p>
          <h1>
            We build
            <br />
            digital things
            <br />
            <span>that matter.</span>
          </h1>
          <div className="hero-bottom">
            <p>
              We design and develop modern websites, powerful applications,
              and intelligent digital experiences that move businesses forward.
            </p>
            <a href="#work" className="primary-button">
              Explore our work <span>↘</span>
            </a>
          </div>
        </div>

        <div className="hero-index">
          <span>CREATIVITY × TECHNOLOGY</span>
          <span>EST. 2026</span>
        </div>
      </section>

      <section className="intro-section">
        <div className="section-container intro-grid">
          <span className="section-label">[ WHAT WE DO ]</span>
          <h2>
            Turning ideas into
            <br />
            <span>digital reality.</span>
          </h2>
          <p>
            V3NOM.DEV is an independent digital solutions studio focused on
            building useful, thoughtful, and accessible technology.
          </p>
        </div>
      </section>

      <section id="services" className="section-container content-section">
        <div className="section-heading">
          <div>
            <span className="section-label">[ 01 — SERVICES ]</span>
            <h2>What we do.</h2>
          </div>
          <p>
            From the first idea to the final product, we build digital
            solutions with purpose.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="card-number">{service.number}</span>
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
              <div className="tag-list">
                {service.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <span className="card-arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="work-section">
        <div className="section-container content-section">
          <div className="section-heading">
            <div>
              <span className="section-label">[ 02 — SELECTED WORK ]</span>
              <h2>Ideas in motion.</h2>
            </div>
            <p>
              A look at the digital products and projects we&apos;re exploring
              and building.
            </p>
          </div>
          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-row" key={project.number}>
                <span className="project-number">{project.number}</span>
                <div className="project-info">
                  <span>{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                </div>
                <span className="project-arrow" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
          <p className="work-note">
            Selected concepts and products from the V3NOM.DEV ecosystem.
          </p>
        </div>
      </section>

      <section id="about" className="section-container about-section">
        <span className="section-label">[ 03 — ABOUT THE STUDIO ]</span>
        <div className="about-content">
          <h2>
            Small studio.
            <br />
            <span>Big ambitions.</span>
          </h2>
          <div>
            <p>
              We believe great technology starts with a simple idea and the
              determination to make it real.
            </p>
            <p>
              V3NOM.DEV brings together design, development, and innovation to
              create meaningful digital solutions for people and businesses.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="section-container contact-content">
          <span className="section-label">[ 04 — START A PROJECT ]</span>
          <h2>
            Have an idea?
            <br />
            <span>Let&apos;s build it.</span>
          </h2>
          <p>
            Have a project in mind or need a digital solution for your business?
            Tell us what you&apos;re working on.
          </p>
          <a href="mailto:hello@v3nom.dev" className="contact-button">
            hello@v3nom.dev <span>↗</span>
          </a>
          <p className="contact-note">
            Update this email address with your preferred business email before
            launch.
          </p>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-container footer-content">
          <a href="#home" className="brand footer-brand">
            V3NOM<span>.DEV</span>
          </a>
          <p>Building what comes next.</p>
          <span>© 2026 V3NOM.DEV. All rights reserved.</span>
        </div>
      </footer>
    </main>
  );
}

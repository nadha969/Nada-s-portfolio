import PortfolioMotion from "./portfolio-motion";
import Image from "next/image";

const ArrowUpRight = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
    <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Home() {
  return (
    <main id="home" className="relative isolate min-h-screen overflow-hidden">
      <div className="ambient-background" aria-hidden="true">
        <span className="ambient-blob ambient-blob-one" />
        <span className="ambient-blob ambient-blob-two" />
        <span className="ambient-blob ambient-blob-three" />
      </div>
      <PortfolioMotion />
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <a href="#home" className="brand gsap-hero-item" aria-label="Nada Fathima, home">
          <span className="brand-mark">N<span>.</span></span>
          <span className="brand-name">NADA FATHIMA</span>
        </a>

        <nav aria-label="Main navigation" className="desktop-nav gsap-hero-item">
          <a className="nav-link nav-link-active" href="#home">Home</a>
          <a className="nav-link" href="#about">About</a>
          <a className="nav-link" href="#projects">Projects</a>
          <a className="nav-link" href="#contact">Contact</a>
        </nav>

        <a className="contact-link gsap-hero-item" href="#contact" aria-label="Go to contact section">
          Let&apos;s talk <ArrowUpRight />
        </a>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="availability gsap-hero-item"><span className="availability-dot" /> AVAILABLE FOR OPPORTUNITIES</div>
          <h3 className="eyebrow gsap-hero-item">HELLO, I&apos;M NADA FATHIMA</h3>
          <h1 id="hero-title">
            <span className="hero-title-line"><span className="hero-title-text">FULL-STACK  DEVELOPER</span></span>
          </h1>
          <p className="hero-description gsap-hero-item">
I'm a Full Stack Developer passionate about creating responsive, user-friendly web applications using modern technologies.          </p>
          <div className="hero-actions gsap-hero-item">
            <a className="primary-button" href="#projects">Explore my work <ArrowUpRight /></a>
            <a className="text-button" href="#contact">Get in touch <span aria-hidden="true">↗</span></a>
          </div>
         
        </div>

        <div className="hero-visual gsap-photo" aria-label="Profile photo placeholder">
          <span className="visual-orbit visual-orbit-one" aria-hidden="true" />
          <span className="visual-orbit visual-orbit-two" aria-hidden="true" />
          <div className="photo-frame">
            <div className="photo-placeholder">
              <span className="photo-monogram">NF</span>
              <span className="photo-note">PROFILE PHOTO</span>
            </div>
          </div>
        </div>
      </section>

      <div className="hero-bottom">
        <span className="scroll-cue"><span className="scroll-line" /> SCROLL TO EXPLORE</span>
        <span className="hero-count">01 <span>/</span> 04</span>
      </div>

      <section id="about" className="about-section" aria-labelledby="about-title">
        <div className="section-heading gsap-reveal">
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h2 id="about-title">Curious by nature.<br /><span>Developer by choice.</span></h2>
        </div>

        <div className="about-grid">
          <div className="about-intro gsap-reveal">
            <p className="about-lead">I enjoy turning thoughtful ideas into clear, useful experiences on the web.</p>
            <p className="about-copy">
I'm Nada, a Full Stack Developer passionate about building responsive, 
scalable, and user-friendly web applications. I work with modern frontend and backend technologies, 
bringing ideas to life through clean code, thoughtful design, and efficient functionality. I continuously expand my skills through hands-on projects and enjoy every stage of development,
 from designing interfaces to building backend systems            </p>
            <div className="about-facts">
              <div className="fact-card"><span className="fact-number" data-count="3">03</span><span className="fact-label">MONTHS OF REACT<br />INTERNSHIP EXPERIENCE</span></div>
              <div className="fact-card"><span className="fact-number" data-count="13">13</span><span className="fact-label">TOOLS &amp; TECHNOLOGIES<br />IN MY TOOLKIT</span></div>
            </div>
          </div>

          <div className="about-details gsap-reveal">
            <article className="education-card gsap-reveal" aria-labelledby="education-title">
              <div className="education-heading">
                <span className="detail-icon" aria-hidden="true">01</span>
                <h3 id="education-title">Education</h3>
              </div>
              <ol className="education-timeline">
                <li className="education-entry">
                  <span className="education-marker" aria-hidden="true" />
                  <div className="education-entry-heading">
                    <h4>Bachelor of Computer Science</h4>
                    <span className="education-year">2025</span>
                  </div>
                  <p className="education-institution">University of Calicut</p>
                </li>
                <li className="education-entry">
                  <span className="education-marker" aria-hidden="true" />
                  <div className="education-entry-heading">
                    <h4>Master of Computer Applications (MCA)</h4>
                    <span className="education-year">2026 – Present</span>
                  </div>
                  <p className="education-institution">Manipal University</p>
                  <p className="education-mode">Online</p>
                </li>
              </ol>
            </article>
            <article className="detail-card experience-card">
              <div className="detail-icon" aria-hidden="true">02</div>
              <div className="detail-content">
                <p className="detail-kicker">EXPERIENCE</p>
                <h3>React Developer Intern</h3>
                <p className="detail-subtitle">3-month internship</p>
                <p className="experience-note">Hands-on experience building and refining web interfaces with React.</p>
              </div>
            </article>
          </div>
        </div>

        <div className="skills-block">
          <div className="skills-heading gsap-reveal">
            <p className="detail-kicker">MY TOOLKIT</p>
            <h2>Technical Skills</h2>
            <p>Tools and technologies I use to build for the web.</p>
          </div>
          <div className="skill-groups">
            {[
              { name: "Frontend", number: "01", skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS", "Bootstrap"] },
              { name: "Backend", number: "02", skills: ["Python", "Node.js", "Express.js", "MongoDB"] },
              { name: "Tools", number: "03", skills: ["Git", "GitHub"] },
            ].map((group) => (
              <article className="skill-group gsap-reveal" key={group.name}>
                <div className="skill-group-title">
                  <span>{group.number}</span>
                  <h3>{group.name}</h3>
                </div>
                <div className="skill-list" aria-label={`${group.name} skills`}>
                  {group.skills.map((skill) => <span className="skill-chip" key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="projects-section" aria-labelledby="projects-title">
        <div className="projects-heading">
          <div className="section-heading project-title-block gsap-reveal">
            <p className="eyebrow">SELECTED WORK</p>
            <h2 id="projects-title">A few things<br /><span>I&apos;ve worked on.</span></h2>
          </div>
          <p className="projects-intro gsap-reveal">A selection of web projects built around useful ideas, thoughtful interfaces, and the details that make a product feel clear.</p>
        </div>

        <div className="project-grid">
          <a className="project-card" href="https://example.com/ac-product-management" target="_blank" rel="noopener noreferrer" aria-label="Open AC Product Management project in a new tab">
            <div className="project-art product-art">
              <Image className="project-preview-image" src="/images/Acmart.png" alt="AC Product Management dashboard preview" width={960} height={540} />
              <span className="project-art-cta">View project <ArrowUpRight /></span>
            </div>
            <div className="project-info">
              <div className="project-number">01 <span>—</span> WEB APPLICATION</div>
              <h3>AC Product Management</h3>
              <p>A product management web application designed to make product information easier to organize and work with.</p>
              <div className="project-tags"><span>React</span><span>Product UI</span><span>Web app</span></div>
            </div>
          </a>

          <a className="project-card" href="https://example.com/acmart-uae" target="_blank" rel="noopener noreferrer" aria-label="Open AcMart UAE project in a new tab">
            <div className="project-art market-art">
              <Image className="project-preview-image" src="/acmart-uae-preview.svg" alt="AcMart UAE storefront preview" width={960} height={540} />
              <span className="project-art-cta">View project <ArrowUpRight /></span>
            </div>
            <div className="project-info">
              <div className="project-number">02 <span>—</span> E-COMMERCE</div>
              <h3>AcMart UAE</h3>
              <p>An e-commerce experience for AcMart UAE, with a clean storefront focused on browsing and discovering products.</p>
              <div className="project-tags"><span>React</span><span>E-commerce</span><span>Responsive UI</span></div>
            </div>
          </a>

          <a className="project-card" href="https://example.com/trippens-holidays" target="_blank" rel="noopener noreferrer" aria-label="Open TRIPPENS Holidays project in a new tab">
            <div className="project-art travel-art">
              <Image className="project-preview-image" src="/trippens-holidays-preview.svg" alt="TRIPPENS Holidays travel website preview" width={960} height={540} />
              <span className="project-art-cta">View project <ArrowUpRight /></span>
            </div>
            <div className="project-info">
              <div className="project-number">03 <span>—</span> TRAVEL</div>
              <h3>TRIPPENS Holidays</h3>
              <p>A holiday and travel website concept that puts destinations and trip inspiration at the center of the experience.</p>
              <div className="project-tags"><span>React</span><span>Travel</span><span>Web design</span></div>
            </div>
          </a>
        </div>
      </section>

      <section id="contact" className="contact-section" aria-labelledby="contact-title">
        <div className="contact-orb" aria-hidden="true" />
        <div className="contact-content gsap-reveal">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2 id="contact-title">Let&apos;s make something<br /><span>people love to use.</span></h2>
          <p className="contact-copy">I'm open to exciting opportunities in Frontend and Full Stack Development, as well as meaningful collaborations. Let's connect and build something great together.</p>
          <a className="primary-button contact-button" href="mailto:hello@example.com" aria-label="Start an email to Nada">Start a conversation <ArrowUpRight /></a>
          <div className="contact-social-links" aria-label="Contact links">
            <a className="contact-social-link" href="https://www.linkedin.com/in/your-name" target="_blank" rel="noopener noreferrer" aria-label="Visit LinkedIn profile (replace sample link)" title="LinkedIn">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.4 9.5H7v11H3.4v-11Zm5.8 0h3.4V11h.1a3.7 3.7 0 0 1 3.3-1.8c3.5 0 4.1 2.3 4.1 5.2v6.1h-3.6v-5.4c0-1.3 0-3-1.8-3s-2 1.4-2 2.9v5.5H9.2v-11Z" /></svg>
             
            </a>
            <a className="contact-social-link" href="mailto:nadhafathima969@gmail.com" aria-label="Email hello@example.com (replace sample address)" title="Email">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.7" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              
            </a>
            <a className="contact-social-link" href="tel:+91 7736667542" aria-label="Call +1 555 010 2026 (replace sample number)" title="Call">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M7.1 3.5h2.7l1.3 4.1-1.8 1.8a14.6 14.6 0 0 0 5.3 5.3l1.8-1.8 4.1 1.3v2.7c0 1-.8 1.8-1.8 1.8A15.2 15.2 0 0 1 5.3 5.3c0-1 .8-1.8 1.8-1.8Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
           
            </a>
          </div>
        </div>
        <a className="back-to-top" href="#home"><span aria-hidden="true">↑</span> BACK TO TOP</a>
      </section>

      <footer className="site-footer">
        <a href="#home" className="footer-brand"><span className="brand-mark">N<span>.</span></span><span>NADA FATHIMA</span></a>
        <p>Designed &amp; built with care.</p>
        <span className="footer-year">© 2026 NADA FATHIMA</span>
      </footer>
    </main>
  );
}

import { useState } from "react";
import './App.css'

function App() {
  const [activeNav, setActiveNav] = useState("work");
  return (
    <div className="website">
      {/* Navigation */}
  
<nav className="navbar">
  <div className="logo">SITAN PIPARE</div>

  <div
    className="nav-links"
    data-active={activeNav}
  >
    <span className="nav-indicator"></span>

    
<a
  href="#work"
  className={activeNav === "work" ? "active" : ""}
  onClick={() => setActiveNav("work")}
>
  Work
</a>

<a
  href="#about"
  className={activeNav === "about" ? "active" : ""}
  onClick={() => setActiveNav("about")}
>
  About
</a>

<a
  href="#research"
  className={activeNav === "research" ? "active" : ""}
  onClick={() => setActiveNav("research")}
>
  Research
</a>

<a
  href="#contact"
  className={activeNav === "contact" ? "active" : ""}
  onClick={() => setActiveNav("contact")}
>
  Contact
</a>

  </div>

  <a
    href="/resume/Sitan_Pipare_Resume.pdf"
    className="resume-btn"
    target="_blank"
    rel="noreferrer"
  >
    Resume ↗
  </a>
</nav>



      {/* Hero Section */}
      <main>
        <section className="hero-section">
          <div className="hero-content">
            <p className="eyebrow">PRODUCT • PROBLEM SOLVING • RESEARCH</p>

           <h1>
  Good products start with
  <br />
  <span>understanding people.</span>
</h1>

           <p className="hero-description">
  I'm Sitan, a Computer Science graduate interested in building
  better products and solving everyday user problems. I'm working
  towards a career in Product Management, learning how to understand
  users, identify problems, and turn ideas into useful solutions.
</p>

            <div className="hero-buttons">
              <a href="#work" className="primary-btn">
                Explore my work →
              </a>

              <a href="#about" className="secondary-btn">
                About me
              </a>
            </div>
          </div>
        </section>

        {/* Work Section */}
        <section id="work" className="work-section">
          <div className="section-heading">
            <p className="section-label">SELECTED WORK</p>
            <h2>Projects I've worked on</h2>
          </div>

          <div className="project-grid">

            <article className="project-card">
              <img
  src="/project-images/cropsense-cover.png"
  alt="CropSense project cover"
  className="project-cover"
/>
              <div className="project-number">01</div>

              <div className="project-content">
                <p className="project-type">PRODUCT CASE STUDY</p>

                <h3>CropSense</h3>

                <p>
                  Helping first-time farmers understand possible causes behind
                  visible crop symptoms and make better decisions.
                </p>

                <a href="/projects/cropsense" className="project-link">
  View case study →
</a>
              </div>
            </article>

            <article className="project-card">
              <img
  src="/project-images/meesho-cover.png"
  alt="Meesho product teardown cover"
  className="project-cover"
/>
              <div className="project-number">02</div>

              <div className="project-content">
                <p className="project-type">PRODUCT TEARDOWN</p>

                <h3>Meesho</h3>

                <p>
                  Exploring opportunities to improve product evaluation,
                  review discovery, promotional discovery, and checkout clarity.
                </p>

                <a href="/projects/meesho" className="project-link">
  View teardown →
</a>
              </div>
            </article>

     
{/* Project 03 — Mobile Purchase Audit */}
<article className="project-card">
  <img
  src="/project-images/mobile-purchase-cover.png"
  alt="Mobile Purchase Audit project cover"
  className="project-cover"
/>
  <div className="project-number">03</div>

  <div className="project-content">
    <p className="project-type">
      DATA-DRIVEN PRODUCT ANALYSIS
    </p>

    <h3>Mobile Purchase Audit</h3>

    <p>
      Analysing 1,000 e-commerce journeys to identify
      purchase hesitation, prioritise product improvements,
      and design an A/B experiment.
    </p>

    <a
      href="/projects/mobile-purchase"
      className="project-link"
    >
      View case study →
    </a>
    
  </div>
</article>
<article className="project-card">
  <img
    src="/project-images/ecommerce-analytics-cover.png"
    alt="E-Commerce Sales Analytics Dashboard"
    className="project-cover"
  />

  <div className="project-number">04</div>

  <div className="project-content">
    <p className="project-type">DATA ANALYTICS PROJECT</p>

    <h3>E-Commerce Sales Analytics</h3>

    <p>
      Analysing e-commerce sales data using MySQL and Power BI
      to understand revenue trends, customer behaviour,
      and business performance.
    </p>

    <a
      href="https://github.com/sitan10/Ecommerce-Sales-Analytics"
      target="_blank"
      rel="noopener noreferrer"
      className="project-link"
    >
      View project →
    </a>
  </div>
</article>
          </div>
        </section>

        {/* About Section */}
        
{/* About Section */}
<section id="about" className="about-section">
  <div className="about-header">
    <p className="section-label">A LITTLE ABOUT ME</p>
    <h2>
      I’m interested in the <span>why</span> behind every product.
    </h2>
  </div>

  <div className="about-layout">

<div className="about-photo-wrap">
  <img
    src="/profile/sitan.png"
    alt="Portrait of Sitan Pipare"
    className="about-photo"
  />
  <div className="photo-caption">
ASPIRING PRODUCT MANAGER  </div>
</div>

    <div className="about-main">
      <p className="about-intro">
        Hello, I'm Sitan — a Computer Science graduate exploring
        the world of Product Management.
      </p>

      <p>
        I enjoy understanding how people interact with products,
        identifying where their experiences become difficult, and
        exploring how thoughtful product decisions can solve those
        problems.
      </p>

      <p>
        Through CropSense, my Meesho product teardown, and my
        Mobile Purchase Audit, I've been developing my skills in
        product discovery, user research, prioritisation, and
        data-driven problem solving.
      </p>

      <p>
        I'm currently looking for opportunities where I can learn
        from experienced teams, contribute fresh perspectives,
        and grow as a product professional.
      </p>
    </div>

    
<div className="about-details">

  {/* Education */}
  <div className="flip-card">
    <div className="flip-card-inner">
      <div className="flip-card-front">
        <h3>Education</h3>
      </div>
      <div className="flip-card-back">
        <h3>B.Tech — Computer Science</h3>
        <p>Amity University Rajasthan</p>
      </div>
    </div>
  </div>

  {/* Research */}
  <div className="flip-card">
    <div className="flip-card-inner">
      <div className="flip-card-front">
        <h3>Research & Achievements</h3>
      </div>
      <div className="flip-card-back">
        <h3>Research Paper Contributions</h3>
        <p>
          Presented and published research work at
          MICRO 2026 and ICRTSET 2026.
        </p>
      </div>
    </div>
  </div>

  {/* Areas of Interest */}
  <div className="flip-card">
    <div className="flip-card-inner">
      <div className="flip-card-front">
        <h3>Areas of Interest</h3>
      </div>
      <div className="flip-card-back">
        <h3>Product Management</h3>
        <p>
          Product Discovery · User Research ·
          Experimentation
        </p>
      </div>
    </div>
  </div>

  {/* Current Focus */}
  <div className="flip-card">
    <div className="flip-card-inner">
      <div className="flip-card-front">
        <h3>Current Focus</h3>
      </div>
      <div className="flip-card-back">
        <h3>Learning by Building</h3>
        <p>
          Product case studies, teardowns,
          funnel analysis and experimentation.
        </p>
      </div>
    </div>
  </div>

</div>
</div>
</section>


{/* Research & Publications Section */}
<section id="research" className="research-section">
  <div className="research-header">
    <p className="section-label">RESEARCH & PUBLICATIONS</p>
    <h2>
      Research that goes beyond the <span>screen.</span>
    </h2>
    <p className="research-description">
      Exploring technology and practical problem-solving
      through academic research.
    </p>
  </div>

  <div className="research-card">
    <div className="research-card-top">
      <span className="research-tag">PUBLISHED RESEARCH</span>
      <span className="research-year">2026</span>
    </div>

    <h3>
      Proposed Framework for Crop Stress Detection
      (Wheat, Maize, Rice)
    </h3>

    <p className="research-summary">
      Research exploring a framework for crop stress detection
      using image processing and agricultural data.
    </p>

    <div className="research-meta">
      <div>
        <span>CONFERENCE</span>
        <p>MICRO 2026</p>
      </div>

      <div>
        <span>ROLE</span>
        <p>Co-author</p>
      </div>

      <div>
        <span>PUBLICATION DATE</span>
        <p>1 August 2026</p>
      </div>
    </div>

    <a
      href="http://actsoft.org/science/micro2026-pro/356-micro2026.pdf"
      target="_blank"
      rel="noreferrer"
      className="research-link"
    >
      Read Published Paper <span>↗</span>
    </a>
  </div>
</section>

        
{/* Contact Section */}

{/* Contact Section */}
<section id="contact" className="contact-section">
  <p className="section-label">LET'S CONNECT</p>

  <h2>
    Let's build something <span>meaningful.</span>
  </h2>

  <p className="contact-description">
    I'm currently looking for entry-level Product Management opportunities. I'd love to connect with people in the product space, learn from their experiences, and explore opportunities to contribute.
  </p>

  <a
    href="mailto:sitanpipare@gmail.com"
    className="contact-email-btn"
  >
    Get in touch <span>↗</span>
  </a>

  <div className="contact-socials">
    <a
      href="https://www.linkedin.com/in/sitan-pipare-77a54227a/"
      target="_blank"
      rel="noreferrer"
    >
      LinkedIn ↗
    </a>

    <a
      href="https://github.com/sitan10"
      target="_blank"
      rel="noreferrer"
    >
      GitHub ↗
    </a>
  </div>
</section>


      </main>

      {/* Footer */}
      
{/* Footer */}
<footer className="footer">
  <p>© 2026 Sitan Pipare. All rights reserved.</p>

  <div className="footer-links">
    <a
      href="https://www.linkedin.com/in/sitan-pipare-77a54227a/"
      target="_blank"
      rel="noreferrer"
    >
      LinkedIn ↗
    </a>

    <a
      href="https://github.com/sitan10"
      target="_blank"
      rel="noreferrer"
    >
      GitHub ↗
    </a>

    <a href="mailto:sitanpipare@gmail.com">
      Email ↗
    </a>
  </div>
</footer>

    </div>
  )
}

export default App
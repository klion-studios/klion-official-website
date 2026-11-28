
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
  Sparkles,
  Code2,
  Smartphone,
  BrainCircuit,
} from "lucide-react";
import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="brand">
          <img src="/klion-logo.png" alt="KLION logo" />
          <span>KLION</span>
        </a>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>

        <a href="#contact" className="nav-cta">
          Let's Talk <ArrowUpRight size={17} />
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      
<section className="hero" id="home">
  <div className="hero-glow" />

  <div className="hero-content">
    <motion.div
      className="eyebrow"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <span className="accent-dot" />
      INNOVATION WITHOUT LIMITS
    </motion.div>

    <motion.h1
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.15 }}
    >
      Engineering
      <span className="hero-highlight"> Intelligence.</span>
      <br />
      Creating
      <span className="hero-highlight"> Impact.</span>
    </motion.h1>

    <motion.p
      className="hero-description"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
    >
      We build intelligent AI products, innovative applications,
      and powerful digital experiences that move businesses forward.
    </motion.p>

    <motion.div
      className="hero-actions"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.45 }}
    >
      <a href="#products" className="primary-button">
        Explore Our Work <ArrowUpRight size={17} />
      </a>

      <a href="#contact" className="secondary-button">
        Let's Connect <ArrowUpRight size={17} />
      </a>
    </motion.div>

    <motion.div
      className="hero-tagline"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.8 }}
    >
      SWIFT. SCALABLE. SUPREME.
    </motion.div>
  </div>

  <motion.div
    className="hero-emblem"
    initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
    animate={{ opacity: 1, scale: 1, rotate: 0 }}
    transition={{ duration: 1.2, delay: 0.3 }}
  >
    <div className="emblem-orbit orbit-one" />
    <div className="emblem-orbit orbit-two" />

    <div className="emblem-ring">
      <img src="/klion-logo.png" alt="KLION emblem" />
    </div>

    <div className="emblem-caption">
      BUILT TO LEAD
    </div>
  </motion.div>

  <div className="hero-bottom">
    <span>INDEPENDENT THINKING. INTELLIGENT BUILDING.</span>
    <span>01 — 05</span>
  </div>
</section>


    
<section className="intro-section" id="about">
  <motion.div
    className="about-heading"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
  >
    <div className="section-label">01 / ABOUT KLION</div>
    <h2 className="section-heading">
      Technology with
      <span className="about-highlight"> purpose.</span>
    </h2>
  </motion.div>

  <motion.div
    className="intro-content"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay: 0.15 }}
  >
    <p>
      KLION is a technology-driven company focused on building
      intelligent AI products, innovative applications, and
      reliable web solutions.
    </p>

    <p>
      We combine creativity, engineering, and emerging technologies
      to transform ideas into meaningful digital experiences.
      Our approach is simple: build with purpose, design with intent,
      and create solutions that make a difference.
    </p>

    <div className="about-details">
      <div className="about-detail">
        <span className="detail-number">01</span>
        <div>
          <h3>Our Mission</h3>
          <p>
            To develop intelligent products and dependable digital
            solutions that solve real-world problems and make
            technology more accessible.
          </p>
        </div>
      </div>

      <div className="about-detail">
        <span className="detail-number">02</span>
        <div>
          <h3>Our Vision</h3>
          <p>
            To become a trusted global technology company known
            for innovation, intelligent products, and exceptional
            digital solutions.
          </p>
        </div>
      </div>
    </div>
  </motion.div>
</section>

      {/* PRODUCTS */}
      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <div className="section-label">02 / OUR PRODUCTS</div>
            <h2>
              Ideas into <span>reality.</span>
            </h2>
          </div>

          <p>Technology designed around real human needs.</p>
        </div>

        <div className="product-card">
          <div className="product-number">PRODUCT 001</div>

          <div className="product-info">
            <div className="product-symbol">
              <Sparkles size={25} />
            </div>

            <h3>SAHAY AI</h3>

            <p>
              An AI-powered web application designed to support emotional
              well-being through accessible digital experiences.
            </p>

            <span className="product-status">
              KLION PRODUCT SHOWCASE
            </span>
          </div>

          <div className="product-visual">
            <BrainCircuit size={100} strokeWidth={0.8} />
            <span>INTELLIGENCE WITH PURPOSE</span>
          </div>
        </div>

        <p className="coming-soon">
          MORE INNOVATIONS ARE IN DEVELOPMENT.
        </p>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="section-label">03 / WHAT WE BUILD</div>

        <h2>Our capabilities.</h2>

        <div className="service-grid">
          <article className="service-card">
            <BrainCircuit />
            <h3>AI Product Development</h3>
            <p>
              Building intelligent products and practical AI-powered
              solutions.
            </p>
            <span>01</span>
          </article>

          <article className="service-card">
            <Code2 />
            <h3>Web Development</h3>
            <p>
              Creating modern, responsive, and reliable web experiences.
            </p>
            <span>02</span>
          </article>

          <article className="service-card">
            <Smartphone />
            <h3>App Development</h3>
            <p>
              Developing useful applications for everyday digital needs.
            </p>
            <span>03</span>
          </article>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="section-label">04 / START A CONVERSATION</div>

        <h2>Have an idea?</h2>

        <p>Let's explore what we can build together.</p>

        <a href="mailto:contact@klion.com" className="primary-button">
          Get in Touch <ArrowUpRight size={18} />
        </a>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">
          <img src="/klion-logo.png" alt="KLION logo" />
          <span>KLION</span>
        </div>

        <p>SWIFT. SCALABLE. SUPREME.</p>

        <span className="copyright">
          © {new Date().getFullYear()} KLION. All rights reserved.
        </span>
      </footer>
    </main>
  );
}

export default App;

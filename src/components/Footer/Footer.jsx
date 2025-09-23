import React from "react";
import "./Footer.css";

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const socialLinks = [
    { icon: "💼", href: "https://www.linkedin.com/in/darna-sai-naveen-kumar-489027288/", label: "LinkedIn", color: "social-linkedin" },
    { icon: "✉️", href: "mailto:sainaveen6812@gmail.com", label: "Dribbble", color: "social-mail" },
    { icon: "🔗", href: "", label: "Portfolio", color: "social-portfolio" },
    { icon: "💻", href: "https://github.com/Sai-Naveen6812", label: "GitHub", color: "social-github" },
  ];
  return (
    <footer id="contact" className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__brand">
            <div className="footer__logo text-gradient hero__heading">Sai Naveen</div>
            <p className="footer__tagline">
              UI/UX Designer crafting beautiful and functional digital
              experiences. Let's bring your ideas to life!
            </p>

            <div className="footer__contact">
              <a
                href="mailto:sainaveen6812@gmail.com"
                className="footer__contact-link"
              >
                <span className="footer__contact-icon">✉️</span>
                sainaveen6812@gmail.com
              </a>
              <a href="tel:+919390525656" className="footer__contact-link">
                <span className="footer__contact-icon">📞</span>
                +91 9390525656
              </a>
            </div>
          </div>

          <div className="footer__links">
            <h3 className="footer__section-title">Quick Links</h3>
            <div className="footer__nav">
              <button
                onClick={() => scrollToSection("home")}
                className="footer__nav-link"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="footer__nav-link"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="footer__nav-link"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("testimonials")}
                className="footer__nav-link"
              >
                Testimonials
              </button>
            </div>
          </div>

          <div className="footer__social-section">
            <h3 className="footer__section-title">Connect With Me</h3>

            <div className="footer__social">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className={`footer__social-link ${social.color}`}
                >
                  <span>{social.icon}</span>
                </a>
              ))}
            </div>

            <div className="footer__status">
              <p className="footer__status-text">
                Available for freelance projects and collaborations
              </p>
              <div className="footer__availability">
                <div className="footer__status-dot"></div>
                <span className="footer__status-label">
                  Currently accepting new clients
                </span>
              </div>
            </div>
          </div>
        </div>

        
        
      </div>
      <div className="footer__bottom">
          <p className="footer__copyright">
            © 2025 Alex Chen. All Rights Reserved.
          </p>
          <p className="footer__credits">
            Designed & Built with ❤️ using React & CSS
          </p>
        </div>
    </footer>
  );
};

export default Footer;

import React from "react";
import "./nav.css";

const Nav = () => {
  let nav = ["home", "about", "services", "testimonials", "contact"];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <div className="navbar nav-fix">
      <section className="logo">SN</section>
      <section className="navbar nav">
        <button
          onClick={() => scrollToSection("home")}
          className="nav-items nav-font"
        >
          Home
        </button>
        <button
          onClick={() => scrollToSection("about")}
          className="nav-items nav-font"
        >
          About
        </button>
        <button
          onClick={() => scrollToSection("services")}
          className="nav-items nav-font"
        >
          Services
        </button>
        <button
          onClick={() => scrollToSection("testimonials")}
          className="nav-items nav-font"
        >
          Testimonials
        </button>
        <button
          onClick={() => scrollToSection("contact")}
          className="nav-items nav-font"
        >
          Contact
        </button>

        <div className="header__cta"></div>
      </section>
      <button
        onClick={() => scrollToSection("contact")}
        className="hire-btn nav-font"
      >
        Hire Me
      </button>
    </div>
  );
};

export default Nav;

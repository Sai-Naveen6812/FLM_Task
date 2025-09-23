import React from "react";
import './Hero.css'

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };
      const onButtonClick = () => {
        const pdfUrl = "/Sai_Naveen_CV_.pdf";
        const link = document.createElement("a");
        link.href = pdfUrl;
        link.download = "Sai_Naveen_CV.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };
  return <div id="home">
        <section className="hero-banner">
            <div className="hero__title">
              <h1 className="hero__heading">
                Hi, I'm{" "}
                <span className="text-gradient">
                  D Sai Naveen
                </span>
              </h1>
              <h2 className="hero__subheading">
                UI/UX Designer & Creative Thinker
              </h2>
            </div>
            
            <p className="hero__description">
              I design clean, user-friendly, and impactful digital experiences that bring ideas to life.
            </p>

            <div className="hero__buttons">
              <button 
                onClick={() => scrollToSection('services')}
                className="btn btn-work"
              >
                View My Work
                <span className="hero__arrow">→</span>
              </button>
              
              <button className="btn btn-dwnld" onClick={onButtonClick}>
                <span className="hero__download-icon">↓</span>
                Download Resume
              </button>
            </div>
    </section>
    <section className="banner-container">
        <img src={require('../../assets/UIUx.avif')} alt="Ui/Ux-Image" />
    </section>
  </div>
};

export default Hero;

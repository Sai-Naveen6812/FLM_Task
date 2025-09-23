import React from "react";
import "./About.css";

const About = () => {
  const skills = [
    { icon: "🔍", label: "User Research", color: "skill-blue" },
    { icon: "📋", label: "Wireframing & Prototyping", color: "skill-purple" },
    { icon: "🎨", label: "UI Design", color: "skill-pink" },
    { icon: "📱", label: "Interaction Design", color: "skill-green" },
    { icon: "🎭", label: "Branding & Visual Design", color: "skill-yellow" },
  ];
  return (
    <div id="about" className="about">
      <div className="container">
        <section className="about-me">
          <h1 className="about-title">About Me</h1>
          <article className="line">{/* line */}</article>
          <article className="about-con">
            <p>
              I'm a passionate UI/UX designer with expertise in crafting
              intuitive interfaces and meaningful digital experiences. With
              experience in Figma, Adobe XD, Webflow, and React, I aim to design
              products that users love to use.
            </p>
            <p>
              My approach combines user-centered design principles with modern
              aesthetics to create solutions that not only look beautiful but
              also solve real problems and drive business results.
            </p>
          </article>
        </section>
        {/* flex */}
        <section className="key-skills">
          <h3 className="about__skills-title">Key Skills</h3>

          <div className="about__skills-grid">
            {skills.map((skill, index) => (
              <div
                key={skill.label}
                className={`about__skill-item ${skill.color}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="about__skill-icon">{skill.icon}</div>

                <div className="about__skill-content">
                  <h4 className="about__skill-name">{skill.label}</h4>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;

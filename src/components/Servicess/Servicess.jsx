import React from "react";
import './Servicess.css'

const Servicess = () => {
  const services = [
    {
      icon: "🎨",
      title: "UI/UX Design",
      description:
        "Intuitive and modern interfaces that provide exceptional user experiences and drive engagement.",
      gradient: "service-blue",
    },
    {
      icon: "📋",
      title: "Prototyping",
      description:
        "Interactive prototypes for testing and validation, bringing your ideas to life before development.",
      gradient: "service-purple",
    },
    {
      icon: "🎭",
      title: "Brand Identity",
      description:
        "Consistent and professional visual identities that represent your brand across all touchpoints.",
      gradient: "service-pink",
    },
    {
      icon: "💻",
      title: "Responsive Design",
      description:
        "Seamless experiences across all devices, ensuring your product works perfectly everywhere.",
      gradient: "service-green",
    },
  ];
  return <div>
     <section id="services" className="services">
      <div className="service-container">
        <div className="services__header">
          <h2 className="services__title">What I Do</h2>
          <br/>
          <div className="line"></div>
          <br />
          <p className="services__description">
            I offer comprehensive design services to help bring your digital vision to life
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className={`services__card ${service.gradient}`}
            >
              <div className="services__card-content">
                <div className="services__icon-container">
                  <div className="services__icon">
                    {service.icon}
                  </div>
                </div>

                <div className="services__content">
                  <h3 className="services__card-title">
                    {service.title}
                  </h3>
                  <br />
                  <p className="services__card-description">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>;
};

export default Servicess;

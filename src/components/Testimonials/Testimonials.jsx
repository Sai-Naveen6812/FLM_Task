import React from "react";
import './Testimonials.css'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Johnson",
      company: "TechStart Inc.",
      role: "CEO",
      content:
        "Working with Alex was a fantastic experience. Their design brought our vision to life and improved our product's usability significantly. The attention to detail and user-centered approach exceeded our expectations.",
      rating: 5,
      avatar: "👩‍💼",
    },
    {
      name: "Chen Michael",
      company: "Design Studios",
      role: "Product Manager",
      content:
        "Alex delivered exceptional UI/UX design that perfectly balanced aesthetics with functionality. The user feedback has been overwhelmingly positive since the redesign launch.",
      rating: 5,
      avatar: "👨‍💻",
    },
    {
      name: "Emily Rodriguez",
      company: "Creative Agency",
      role: "Creative Director",
      content:
        "The brand identity and digital experience Alex created for us perfectly captured our vision. Professional, responsive, and incredibly talented designer.",
      rating: 5,
      avatar: "👩‍🎨",
    },
  ];

  return (
    <div id="testimonials" className="testimonials">
      <div className="service-container">
        <div className="services__header">
          <h2 className="service__title">Words from Clients</h2>
          <div className="line"></div>
          <p className="testimonials__description">
            Don't just take my word for it - here's what clients say about
            working with me
          </p>
        </div>

        <div className="testimonials__grid">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="testimonials__card"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="testimonials__card-content">
                {/* Quote Icon and Rating */}
                <div className="testimonials__header-row">
                  <div className="testimonials__quote blue">"</div>
                  <div className="testimonials__rating">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="testimonials__star">
                        ★
                      </span>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <blockquote className="testimonials__content">
                  "{testimonial.content}"
                </blockquote>
                <br />
                {/* Author */}
                <div className="testimonials__author">
                  <div className="testimonials__avatar">
                    {testimonial.avatar}
                  </div>
                  <div className="testimonials__author-info">
                    <div className="testimonials__author-name blue">
                      {testimonial.name}
                    </div>
                    <div className="testimonials__author-role">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="testimonials__cta">
          <p className="testimonials__cta-text">
            Ready to join these satisfied clients?
          </p>
          <div className="testimonials__status">
            <div className="testimonials__status-item">
              <div className="testimonials__status-dot testimonials__status-dot--green"></div>
              <span>Available for new projects</span>
            </div>
            <div className="testimonials__status-item">
              <div className="testimonials__status-dot testimonials__status-dot--accent"></div>
              <span>Quick turnaround</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;

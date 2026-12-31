
import React from "react";
import { FiStar, FiMessageCircle } from "react-icons/fi";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Aarav Sharma",
    role: "Web Development Student",
    initials: "AS",
    review:
      "Improve helped me understand web development concepts in a simple and structured way."
  },
  {
    name: "Ananya Verma",
    role: "Programming Student",
    initials: "AV",
    review:
      "The learning experience is smooth and easy to follow. I feel more confident about my skills."
  },
  {
    name: "Rahul Mehta",
    role: "UI/UX Design Student",
    initials: "RM",
    review:
      "I love how everything is organised. It makes learning new skills feel easier and more interesting."
  }
];

function Testimonials() {
  return (
    <section className="testimonials-section">

      <div className="testimonials-heading">
        <span className="section-label">STUDENT EXPERIENCES</span>
        <h2>
          What Our Students <span>Say</span>
        </h2>
        <p>
          Every learning journey is different.
          Here is what our learners have to say.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>

            <div className="testimonial-top">
              <FiMessageCircle />
              <span>0{index + 1}</span>
            </div>

            <div className="testimonial-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <FiStar key={star} />
              ))}
            </div>

            <p className="testimonial-review">
              "{item.review}"
            </p>

            <div className="testimonial-user">
              <div className="user-avatar">
                {item.initials}
              </div>

              <div>
                <h4>{item.name}</h4>
                <span>{item.role}</span>
              </div>
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Testimonials;

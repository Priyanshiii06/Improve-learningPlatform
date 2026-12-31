
import React from "react";
import {
  FiBookOpen,
  FiTarget,
  FiTrendingUp,
  FiAward,
  FiArrowUpRight
} from "react-icons/fi";
import "./WhyChoose.css";

const features = [
  {
    icon: <FiBookOpen />,
    title: "Quality Learning",
    description:
      "Explore structured courses designed to build strong concepts and practical knowledge."
  },
  {
    icon: <FiTarget />,
    title: "Learn at Your Pace",
    description:
      "Manage your learning journey according to your schedule and personal goals."
  },
  {
    icon: <FiTrendingUp />,
    title: "Skill Development",
    description:
      "Develop valuable skills that help you grow academically and professionally."
  },
  {
    icon: <FiAward />,
    title: "Track Your Progress",
    description:
      "Monitor your learning achievements and celebrate every milestone."
  }
];

function WhyChoose() {
  return (
    <section className="why-section">

      <div className="why-heading">
        <span className="section-label">WHY IMPROVE?</span>

        <h2>
          Learning That Moves
          <br />
          <span>You Forward.</span>
        </h2>

        <p>
          More than just learning. Build knowledge,
          develop confidence and create opportunities
          for your future.
        </p>
      </div>

      <div className="why-grid">
        {features.map((feature, index) => (
          <div className="why-card" key={index}>

            <div className="why-icon">
              {feature.icon}
            </div>

            <span className="why-number">
              0{index + 1}
            </span>

            <h3>{feature.title}</h3>

            <p>{feature.description}</p>

            <div className="why-arrow">
              <FiArrowUpRight />
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default WhyChoose;

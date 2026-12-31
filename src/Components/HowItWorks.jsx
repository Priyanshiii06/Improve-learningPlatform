
import React from "react";
import {
  FiSearch,
  FiBookOpen,
  FiTrendingUp,
  FiArrowRight
} from "react-icons/fi";
import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    icon: <FiSearch />,
    title: "Explore Courses",
    description:
      "Browse different courses and find the skills you want to learn."
  },
  {
    number: "02",
    icon: <FiBookOpen />,
    title: "Start Learning",
    description:
      "Choose your course and begin learning with structured content."
  },
  {
    number: "03",
    icon: <FiTrendingUp />,
    title: "Grow Your Skills",
    description:
      "Track your progress, improve your knowledge and achieve your goals."
  }
];

function HowItWorks() {
  return (
    <section className="how-section">

      <div className="how-heading">
        <span className="section-label">YOUR PATH TO SUCCESS</span>
        <h2>
          How It <span>Works</span>
        </h2>
        <p>
          Start your learning journey with three simple steps.
          Your growth begins here.
        </p>
      </div>

      <div className="how-grid">
        {steps.map((step) => (
          <div className="how-card" key={step.number}>

            <div className="how-card-top">
              <div className="how-icon">
                {step.icon}
              </div>
              <span>{step.number}</span>
            </div>

            <h3>{step.title}</h3>

            <p>{step.description}</p>

            <div className="how-arrow">
              <FiArrowRight />
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default HowItWorks;

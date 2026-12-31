
import React from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiBookOpen } from "react-icons/fi";
import "./CTA.css";

function CTA() {
  return (
    <section className="cta-section">

      <div className="cta-container">

        <div className="cta-icon">
          <FiBookOpen />
        </div>

        <span className="cta-label">YOUR FUTURE STARTS HERE</span>

        <h2>
          Ready to Start Your
          <br />
          <span>Learning Journey?</span>
        </h2>

        <p>
          Take the first step towards your goals.
          Explore new skills, discover opportunities
          and become a better version of yourself.
        </p>

        <Link to="/courses" className="cta-button">
          Explore Courses <FiArrowUpRight />
        </Link>

        <div className="cta-bottom-text">
          LEARN • GROW • SUCCEED
        </div>

      </div>

    </section>
  );
}

export default CTA;

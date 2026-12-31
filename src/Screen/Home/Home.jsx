
import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiPlayCircle,
  FiBookOpen,
  FiUsers,
  FiAward
} from "react-icons/fi";
import "./Home.css";
import CTA from "../../Components/CTA";
import HowItWorks from "../../Components/HowItWorks";
import WhyChoose from "../../Components/WhyChoose";
import FeaturedCourses from "../../Components/FeaturedCourses";
import Testimonials from "../../Components/Testimonials";
function Home() {
  return (
    <main className="home-page">

      <section className="hero-section">
        <div className="hero-content">

          <div className="hero-tag">
            <span></span>
            YOUR LEARNING JOURNEY STARTS HERE
          </div>

          <h1>
            Build Skills.
            <br />
            Build <span>Confidence.</span>
            <br />
            Build Your Future.
          </h1>

          <p className="hero-description">
            Discover new opportunities, develop valuable skills
            and take your learning journey to the next level
            with Improve.
          </p>

          <div className="hero-buttons">
            <Link to="/courses" className="explore-btn">
              Explore Courses <FiArrowUpRight />
            </Link>

            <Link to="/about" className="watch-btn">
              <FiPlayCircle /> Discover More
            </Link>
          </div>

          <div className="hero-trust">
            <div className="trust-icon">
              <FiUsers />
            </div>
            <p>
              Learn at your own pace.
              <br />
              <span>Grow with confidence.</span>
            </p>
          </div>

        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <div className="visual-top">
              <span>YOUR POTENTIAL</span>
              <FiArrowUpRight />
            </div>

            <div className="visual-circle">
              <FiBookOpen />
            </div>

            <h2>Learn Something New</h2>
            <p>Every skill takes you one step forward.</p>

            <div className="visual-bottom">
              <span>LEARN</span>
              <span>GROW</span>
              <span>SUCCEED</span>
            </div>
          </div>

          <div className="floating-badge">
            <FiAward />
            <span>Keep Growing!</span>
          </div>
        </div>

      </section>

      <section className="stats-section">

        <div className="stat-item">
          <h2>01</h2>
          <p>Learn New Skills</p>
        </div>

        <div className="stat-item">
          <h2>02</h2>
          <p>Build Confidence</p>
        </div>

        <div className="stat-item">
          <h2>03</h2>
          <p>Achieve Your Goals</p>
        </div>

      </section>
      <FeaturedCourses />
      <WhyChoose />
      <HowItWorks />
      <Testimonials />
      <CTA />
    </main>
  );
}

export default Home;

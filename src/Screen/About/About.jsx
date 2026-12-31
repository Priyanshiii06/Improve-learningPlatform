
import "./About.css";

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <span className="about-tag">ABOUT IMPROVE</span>

        <h1>
          Learn Today.
          <span> Lead Tomorrow.</span>
        </h1>

        <p>
          We believe that learning should be simple, accessible,
          and meaningful. Improve helps students build skills
          and move closer to their career goals.
        </p>
      </section>

      <section className="about-story">
        <div className="about-story-content">
          <span className="about-tag">OUR STORY</span>
          <h2>Making Learning Better for Everyone</h2>

          <p>
            Improve is a learning platform designed to make
            skill development easier for students and beginners.
            Our goal is to provide a place where learners can
            explore different subjects and improve their knowledge.
          </p>

          <p>
            From programming to design, Improve encourages
            continuous learning, practical knowledge, and
            personal growth.
          </p>
        </div>

        <div className="about-highlight">
          <div className="about-highlight-icon">✦</div>
          <h3>Knowledge is the beginning of every achievement.</h3>
          <p>Keep learning. Keep improving.</p>
        </div>
      </section>

      <section className="about-values">
        <div className="about-section-heading">
          <span className="about-tag">WHAT DRIVES US</span>
          <h2>Our Core Values</h2>
          <p>The principles behind everything we do.</p>
        </div>

        <div className="about-values-grid">
          <div className="about-value-card">
            <div>🎯</div>
            <h3>Our Mission</h3>
            <p>
              To make skill-based learning accessible and
              understandable for every learner.
            </p>
          </div>

          <div className="about-value-card">
            <div>🚀</div>
            <h3>Our Vision</h3>
            <p>
              To encourage students to become confident,
              skilled, and future-ready individuals.
            </p>
          </div>

          <div className="about-value-card">
            <div>💡</div>
            <h3>Our Approach</h3>
            <p>
              To promote continuous learning through
              structured courses and a simple experience.
            </p>
          </div>
        </div>
      </section>

      <section className="about-bottom">
        <h2>Ready to Improve Yourself?</h2>
        <p>Start learning and take the next step towards your goals.</p>
        <a href="/courses">Explore Courses →</a>
      </section>
    </div>
  );
}

export default About;

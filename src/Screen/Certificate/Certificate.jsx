
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import courses from "../../Data/Courses";
import "./Certificate.css";

function Certificate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const course = courses.find((item) => item.id === Number(id));

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    const savedUser = JSON.parse(
      localStorage.getItem("improveUser") || "null"
    );

    if (loggedIn !== "true" || !savedUser) {
      navigate("/login");
      return;
    }

    setUser(savedUser);
  }, [navigate]);

  if (!course) {
    return (
      <div className="certificate-error">
        <h2>Course not found</h2>
        <Link to="/my-courses">Back to My Courses</Link>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="certificate-page">
      <div className="certificate-heading">
        <span>YOUR ACHIEVEMENT</span>
        <h1>Course <span>Certificate</span></h1>
        <p>Your learning journey deserves recognition.</p>
      </div>

      <div className="certificate">
        <div className="certificate-border">
          <div className="certificate-content">
            <div className="certificate-logo">improve.</div>

            <p className="certificate-small-title">
              CERTIFICATE OF COMPLETION
            </p>

            <h2>Congratulations!</h2>

            <p className="certificate-description">
              This certificate is presented to
            </p>

            <h1 className="certificate-student">
              {user.name}
            </h1>

            <p className="certificate-description">
              for successfully participating in the learning course
            </p>

            <h2 className="certificate-course">
              {course.title}
            </h2>

            <div className="certificate-footer">
              <div>
                <strong>Improve Learning</strong>
                <span>Learning Platform</span>
              </div>

              <div className="certificate-seal">
                ★
                <span>ACHIEVEMENT</span>
              </div>

              <div>
                <strong>{new Date().toLocaleDateString("en-IN")}</strong>
                <span>Date of Issue</span>
              </div>
            </div>

            <p className="certificate-note">
              Build Skills. Build Confidence. Build Your Future.
            </p>
          </div>
        </div>
      </div>

      <div className="certificate-actions">
        <button onClick={() => window.print()}>
          Print Certificate
        </button>

        <Link to="/my-courses">Back to My Courses</Link>
      </div>
    </div>
  );
}

export default Certificate;

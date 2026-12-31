
import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiBookOpen,
  FiUser,
  FiMail,
  FiPhone,
  FiCheckCircle,
  FiArrowLeft
} from "react-icons/fi";
import courses from "../../Data/Courses";
import "./Enrollment.css";

function Enrollment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = courses.find(
    (item) => item.id === Number(id)
  );

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [error, setError] = useState("");

  if (!course) {
    return (
      <div className="enrollment-error">
        <h2>Course Not Found</h2>
        <Link to="/courses">Explore Courses</Link>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      setError("Please fill in all the fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    const existingEnrollments = JSON.parse(
      localStorage.getItem("enrollments") || "[]"
    );

    const alreadyEnrolled = existingEnrollments.some(
      (item) =>
        item.courseId === course.id &&
        item.email.toLowerCase() === formData.email.trim().toLowerCase()
    );

    if (alreadyEnrolled) {
      setError("You are already enrolled in this course.");
      return;
    }

    const newEnrollment = {
      id: Date.now(),
      courseId: course.id,
      courseTitle: course.title,
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      price: course.price,
      enrolledAt: new Date().toISOString()
    };

    localStorage.setItem(
      "enrollments",
      JSON.stringify([...existingEnrollments, newEnrollment])
    );

    navigate("/dashboard");
  };

  return (
    <main className="enrollment-page">

      <div className="enrollment-container">

        <Link to={`/courses/${course.id}`} className="enrollment-back">
          <FiArrowLeft /> Back to Course
        </Link>

        <div className="enrollment-heading">
          <span>START LEARNING TODAY</span>
          <h1>Course <span>Enrollment</span></h1>
          <p>Fill in your details to register for your selected course.</p>
        </div>

        <div className="enrollment-layout">

          <div className="enrollment-form-card">

            <h2>Your Information</h2>
            <p>Enter your details carefully.</p>

            <form onSubmit={handleSubmit}>

              <label>Full Name</label>
              <div className="enrollment-input">
                <FiUser />
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <label>Email Address</label>
              <div className="enrollment-input">
                <FiMail />
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <label>Phone Number</label>
              <div className="enrollment-input">
                <FiPhone />
                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  maxLength="10"
                  required
                />
              </div>

              {error && (
                <p className="enrollment-error-message">
                  {error}
                </p>
              )}

              <button type="submit" className="enrollment-submit">
                Confirm Enrollment <FiCheckCircle />
              </button>

            </form>

          </div>

          <div className="enrollment-summary">

            <div className="summary-icon">
              <FiBookOpen />
            </div>

            <span>SELECTED COURSE</span>

            <h2>{course.title}</h2>

            <p>{course.description}</p>

            <div className="summary-detail">
              <span>Category</span>
              <strong>{course.category}</strong>
            </div>

            <div className="summary-detail">
              <span>Duration</span>
              <strong>{course.duration}</strong>
            </div>

            <div className="summary-detail">
              <span>Level</span>
              <strong>{course.level}</strong>
            </div>

            <div className="summary-price">
              <span>Course Price</span>
              <h3>₹{course.price}</h3>
            </div>

            <div className="summary-note">
              <FiCheckCircle />
              Your enrollment details will be saved locally.
            </div>

          </div>

        </div>

      </div>

    </main>
  );
}

export default Enrollment;

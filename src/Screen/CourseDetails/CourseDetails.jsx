
import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  FiClock,
  FiStar,
  FiBookOpen,
  FiUser,
  FiCheckCircle,
  FiArrowLeft,
  FiArrowUpRight
} from "react-icons/fi";
import courses from "../../Data/Courses";
import "./CourseDetails.css";

function CourseDetails() {
  const { id } = useParams();

  const course = courses.find(
    (item) => item.id === Number(id)
  );

  if (!course) {
    return (
      <div className="course-not-found">
        <h2>Course Not Found</h2>
        <p>The course you are looking for does not exist.</p>
        <Link to="/courses">Back to Courses</Link>
      </div>
    );
  }

  const learningPoints = [
    "Understand the fundamental concepts",
    "Develop practical knowledge and skills",
    "Work on real-world examples and exercises",
    "Improve problem-solving abilities",
    "Build confidence in the subject"
  ];

  return (
    <main className="course-details-page">

      <div className="course-breadcrumb">
        <Link to="/courses">
          <FiArrowLeft /> Back to Courses
        </Link>
        <span>/</span>
        <span>{course.category}</span>
      </div>

      <section className="course-details-hero">

        <div className="details-left">

          <span className="details-category">
            {course.category}
          </span>

          <h1>{course.title}</h1>

          <p className="details-description">
            {course.description}
            {" "}Start learning and develop valuable skills
            with this structured course.
          </p>

          <div className="details-meta">

            <span>
              <FiStar /> {course.rating} Rating
            </span>

            <span>
              <FiClock /> {course.duration}
            </span>

            <span>
              <FiBookOpen /> {course.level}
            </span>

          </div>

          <div className="details-instructor">
            <div className="instructor-avatar">
              <FiUser />
            </div>

            <div>
              <small>Course Instructor</small>
              <h4>{course.instructor}</h4>
            </div>
          </div>

        </div>

        <div className="details-right">

          <div className="details-course-icon">
            <FiBookOpen />
          </div>

          <span className="preview-label">
            YOUR LEARNING JOURNEY
          </span>

          <h2>Learn. Practice. Grow.</h2>

          <p>
            Build your knowledge step by step
            and move closer to your goals.
          </p>

          <div className="details-price">
            <small>Course Price</small>
            <h3>₹{course.price}</h3>
          </div>

          <Link
  to={`/payment/${course.id}`}
  className="enroll-button"
>
  Enroll Now <FiArrowUpRight />
</Link>

        </div>

      </section>

      <section className="what-learn-section">

        <div className="what-learn-content">

          <span className="section-label">COURSE OVERVIEW</span>

          <h2>What You Will <span>Learn</span></h2>

          <p>
            By completing this course, you will develop
            knowledge and practical understanding of the subject.
          </p>

          <div className="learning-list">
            {learningPoints.map((point, index) => (
              <div className="learning-point" key={index}>
                <FiCheckCircle />
                <span>{point}</span>
              </div>
            ))}
          </div>

        </div>

      </section>

    </main>
  );
}

export default CourseDetails;

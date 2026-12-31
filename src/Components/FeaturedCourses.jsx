
import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiClock,
  FiStar,
  FiBookOpen
} from "react-icons/fi";
import courses from "../Data/Courses";
import "./FeaturedCourses.css";

function FeaturedCourses() {
  return (
    <section className="featured-section">

      <div className="featured-heading">
        <div>
          <span className="section-label">EXPLORE & LEARN</span>
          <h2>Featured <span>Courses</span></h2>
          <p>
            Discover courses designed to help you learn,
            grow and achieve your goals.
          </p>
        </div>

        <Link to="/courses" className="view-all-btn">
          View All Courses <FiArrowUpRight />
        </Link>
      </div>

      <div className="featured-grid">

        {courses.slice(0, 3).map((course) => (

          <div className="course-card" key={course.id}>

            <div className="course-card-top">
              <div className="course-icon">
                <FiBookOpen />
              </div>

              <span className="course-category">
                {course.category}
              </span>
            </div>

            <div className="course-card-body">

              <div className="course-rating">
                <FiStar />
                {course.rating}
                <span>Rating</span>
              </div>

              <h3>{course.title}</h3>

              <p>{course.description}</p>

              <div className="course-details">
                <span>
                  <FiClock /> {course.duration}
                </span>

                <span>{course.level}</span>
              </div>

              <div className="course-card-footer">
                <div>
                  <small>Course Price</small>
                  <h4>₹{course.price}</h4>
                </div>

                <Link
                  to={`/courses/${course.id}`}
                  className="course-arrow"
                  aria-label={`View ${course.title}`}
                >
                  <FiArrowUpRight />
                </Link>
              </div>

            </div>
          </div>

        ))}

      </div>
    </section>
  );
}

export default FeaturedCourses;

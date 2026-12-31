
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiSearch,
  FiClock,
  FiStar,
  FiArrowUpRight,
  FiBookOpen
} from "react-icons/fi";
import courses from "../../Data/Courses";
import "./Courses.css";

function Courses() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Development",
    "Programming",
    "Design",
    "Marketing"
  ];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || course.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="courses-page">

      <section className="courses-hero">
        <span className="courses-label">EXPLORE YOUR POTENTIAL</span>

        <h1>
          Discover Courses.
          <br />
          <span>Build Your Future.</span>
        </h1>

        <p>
          Find the right course, develop valuable skills
          and take the next step towards your goals.
        </p>

        <div className="courses-search">
          <FiSearch />
          <input
            type="text"
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </section>

      <section className="courses-content">

        <div className="courses-heading">
          <div>
            <span className="section-label">OUR LEARNING LIBRARY</span>
            <h2>Explore All <span>Courses</span></h2>
          </div>

          <p>{filteredCourses.length} Courses Available</p>
        </div>

        <div className="category-filters">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "filter-active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {filteredCourses.length > 0 ? (
          <div className="all-courses-grid">

            {filteredCourses.map((course) => (
              <div className="all-course-card" key={course.id}>

                <div className="all-course-top">
                  <div className="all-course-icon">
                    <FiBookOpen />
                  </div>

                  <span className="all-course-category">
                    {course.category}
                  </span>
                </div>

                <div className="all-course-body">

                  <div className="all-course-rating">
                    <FiStar />
                    {course.rating}
                    <span>Rating</span>
                  </div>

                  <h3>{course.title}</h3>

                  <p>{course.description}</p>

                  <div className="all-course-details">
                    <span>
                      <FiClock /> {course.duration}
                    </span>
                    <span>{course.level}</span>
                  </div>

                  <div className="all-course-footer">
                    <div>
                      <small>Course Price</small>
                      <h4>₹{course.price}</h4>
                    </div>

                    <Link
                      to={`/courses/${course.id}`}
                      className="all-course-btn"
                    >
                      View Course <FiArrowUpRight />
                    </Link>
                  </div>

                </div>
              </div>
            ))}

          </div>
        ) : (
          <div className="no-courses">
            <FiSearch />
            <h3>No Courses Found</h3>
            <p>Try searching with another course name or category.</p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

      </section>

    </main>
  );
}

export default Courses;

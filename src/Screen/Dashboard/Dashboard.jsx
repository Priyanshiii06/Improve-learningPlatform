
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiBookOpen,
  FiAward,
  FiTrendingUp,
  FiClock,
  FiArrowUpRight,
  FiLogOut,
  FiUser,
  FiPlayCircle
} from "react-icons/fi";

import courses from "../../Data/Courses";
import lessonsData from "../../Data/Lessons";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");

    const savedUser = JSON.parse(
      localStorage.getItem("improveUser") || "null"
    );

    if (loggedIn !== "true" || !savedUser) {
      navigate("/login");
      return;
    }

    const allEnrollments = JSON.parse(
      localStorage.getItem("enrollments") || "[]"
    );

    const userEnrollments = allEnrollments.filter(
      (item) =>
        item.email === savedUser.email &&
        item.paymentStatus === "success"
    );

    setUser(savedUser);
    setEnrollments(userEnrollments);

  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("improveUser");

    navigate("/login");
  };

  if (!user) return null;

  const overallProgress = enrollments.length
    ? Math.round(
        enrollments.reduce((total, enrollment) => {
          const id = Number(enrollment.courseId);
          const lessons = lessonsData[id] || [];

          const completed = JSON.parse(
            localStorage.getItem(
              `improveProgress_${user.email}_${id}`
            ) || "[]"
          );

          const progress = lessons.length
            ? (completed.length / lessons.length) * 100
            : 0;

          return total + progress;
        }, 0) / enrollments.length
      )
    : 0;

  const certificates = enrollments.filter((enrollment) => {
    const id = Number(enrollment.courseId);
    const lessons = lessonsData[id] || [];

    const completed = JSON.parse(
      localStorage.getItem(
        `improveProgress_${user.email}_${id}`
      ) || "[]"
    );

    return lessons.length > 0 && completed.length >= lessons.length;
  }).length;

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">

        <section className="dashboard-welcome">
          <div>
            <span className="dashboard-label">
              STUDENT DASHBOARD
            </span>

            <h1>
              Welcome back, <span>{user.name}!</span>
            </h1>

            <p>
              Keep learning, keep growing and make every day count.
            </p>
          </div>

          <button
            className="dashboard-logout"
            onClick={handleLogout}
          >
            <FiLogOut /> Logout
          </button>
        </section>

        <section className="dashboard-stats">

          <div className="dashboard-stat-card">
            <div className="dashboard-stat-icon purple">
              <FiBookOpen />
            </div>
            <div>
              <h3>{enrollments.length}</h3>
              <p>Enrolled Courses</p>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="dashboard-stat-icon teal">
              <FiTrendingUp />
            </div>
            <div>
              <h3>{overallProgress}%</h3>
              <p>Overall Progress</p>
            </div>
          </div>

          <div className="dashboard-stat-card">
            <div className="dashboard-stat-icon orange">
              <FiAward />
            </div>
            <div>
              <h3>{certificates}</h3>
              <p>Completed Courses</p>
            </div>
          </div>

        </section>

        <section className="dashboard-main-content">

          <div className="dashboard-courses-section">

            <div className="dashboard-section-heading">
              <div>
                <span>YOUR LEARNING</span>
                <h2>My Courses</h2>
              </div>

              <Link to="/my-courses">
                View All <FiArrowUpRight />
              </Link>
            </div>

            {enrollments.length > 0 ? (

              <div className="dashboard-course-list">

                {enrollments.slice(0, 3).map((enrollment) => {

                  const course = courses.find(
                    (item) =>
                      item.id === Number(enrollment.courseId)
                  );

                  if (!course) return null;

                  return (
                    <div
                      className="dashboard-course-card"
                      key={`${course.id}-${enrollment.email}`}
                    >

                      <div className="dashboard-course-icon">
                        <FiBookOpen />
                      </div>

                      <div className="dashboard-course-info">
                        <span>{course.category}</span>
                        <h3>{course.title}</h3>

                        <div className="dashboard-course-meta">
                          <span>
                            <FiClock /> {course.duration}
                          </span>
                          <span>{course.level}</span>
                        </div>
                      </div>

                      <Link
                        to={`/learn/${course.id}`}
                        className="dashboard-course-link"
                        aria-label={`Continue ${course.title}`}
                      >
                        <FiArrowUpRight />
                      </Link>

                    </div>
                  );
                })}

              </div>

            ) : (

              <div className="dashboard-empty">
                <FiBookOpen />
                <h3>No Courses Yet</h3>
                <p>
                  Start your learning journey by exploring our courses.
                </p>

                <Link to="/courses">
                  Explore Courses <FiArrowUpRight />
                </Link>
              </div>

            )}

          </div>

          <aside className="dashboard-profile">

            <div className="profile-avatar">
              <FiUser />
            </div>

            <span>YOUR PROFILE</span>

            <h3>{user.name}</h3>
            <p>{user.email}</p>

            <div className="profile-divider"></div>

            <div className="profile-detail">
              <span>Phone Number</span>
              <strong>{user.phone || "Not available"}</strong>
            </div>

            <div className="profile-detail">
              <span>Enrolled Courses</span>
              <strong>{enrollments.length}</strong>
            </div>

            <Link
              to="/my-courses"
              className="profile-courses-btn"
            >
              <FiPlayCircle /> Continue Learning
            </Link>

          </aside>

        </section>

        <section className="dashboard-bottom">
          <div>
            <FiAward />
            <h3>Your Journey, Your Success.</h3>
            <p>
              Every small step brings you closer to your goals.
              Keep learning and building your future.
            </p>
          </div>

          <Link to="/courses">
            Discover More Courses <FiArrowUpRight />
          </Link>
        </section>

      </div>
    </main>
  );
}

export default Dashboard;

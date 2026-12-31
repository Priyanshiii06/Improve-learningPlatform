
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiPlay,
  FiCheckCircle,
  FiClock,
  FiArrowLeft,
  FiArrowRight,
  FiLock,
  FiBookOpen
} from "react-icons/fi";

import courses from "../../Data/Courses";
import lessonsData from "../../Data/Lessons";
import "./LearnCourse.css";

function LearnCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = courses.find(
    (item) => item.id === Number(id)
  );

  const lessons = lessonsData[id] || [];

  const [user, setUser] = useState(null);
  const [hasAccess, setHasAccess] = useState(false);
  const [checking, setChecking] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);

  const progressKey = user
    ? `improveProgress_${user.email}_${id}`
    : "";

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    const currentUser = JSON.parse(
      localStorage.getItem("improveUser") || "null"
    );

    if (loggedIn !== "true" || !currentUser) {
      navigate("/login");
      return;
    }

    setUser(currentUser);

    const enrollments = JSON.parse(
      localStorage.getItem("enrollments") || "[]"
    );

    const purchased = enrollments.some(
      (item) =>
        item.email === currentUser.email &&
        Number(item.courseId) === Number(id) &&
        item.paymentStatus === "success"
    );

    if (!purchased) {
      navigate(`/courses/${id}`);
      return;
    }

    setHasAccess(true);
    setChecking(false);

  }, [id, navigate]);

  useEffect(() => {
    if (!progressKey) return;

    const savedProgress = JSON.parse(
      localStorage.getItem(progressKey) || "[]"
    );

    setCompletedLessons(savedProgress);
  }, [progressKey]);

  if (checking) {
    return (
      <div className="learn-loading">
        Checking course access...
      </div>
    );
  }

  if (!course || !hasAccess || lessons.length === 0) {
    return null;
  }

  const currentLesson = lessons[currentIndex];

  const progress = Math.round(
    (completedLessons.length / lessons.length) * 100
  );

  const markCompleted = () => {
    if (completedLessons.includes(currentLesson.id)) return;

    const updatedLessons = [
      ...completedLessons,
      currentLesson.id
    ];

    setCompletedLessons(updatedLessons);

    localStorage.setItem(
      progressKey,
      JSON.stringify(updatedLessons)
    );
  };

  const nextLesson = () => {
    if (currentIndex < lessons.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const previousLesson = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <main className="learn-page">

      <header className="learn-header">

        <button
          className="learn-back"
          onClick={() => navigate("/my-courses")}
        >
          <FiArrowLeft /> My Courses
        </button>

        <div className="learn-header-title">
          <span>IMPROVE LEARNING</span>
          <h2>{course.title}</h2>
        </div>

        <div className="learn-header-progress">
          <span>{progress}% Completed</span>
          <div className="learn-progress-track">
            <div
              className="learn-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

      </header>

      <div className="learn-layout">

        <section className="learn-main">

          <div className="learn-video-container">

            {currentLesson.videoId ? (
              <iframe
                src={`https://www.youtube.com/embed/${currentLesson.videoId}`}
                title={currentLesson.title}
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              />
            ) : (
              <div className="learn-video-placeholder">
                <FiPlay />
                <h2>Lecture Video</h2>
                <p>
                  Video lecture will appear here.
                  We will add the relevant video shortly.
                </p>
              </div>
            )}

          </div>

          <div className="learn-lesson-info">

            <span className="learn-label">
              LESSON {currentIndex + 1} OF {lessons.length}
            </span>

            <h1>{currentLesson.title}</h1>

            <p>
              <FiClock /> {currentLesson.duration}
            </p>

            <div className="learn-actions">

              <button
                className="learn-complete-btn"
                onClick={markCompleted}
                disabled={completedLessons.includes(currentLesson.id)}
              >
                <FiCheckCircle />
                {completedLessons.includes(currentLesson.id)
                  ? "Completed"
                  : "Mark as Completed"}
              </button>

              <div className="learn-navigation">

                <button
                  onClick={previousLesson}
                  disabled={currentIndex === 0}
                >
                  <FiArrowLeft />
                </button>

                <button
                  onClick={nextLesson}
                  disabled={currentIndex === lessons.length - 1}
                >
                  Next <FiArrowRight />
                </button>

              </div>

            </div>

          </div>

        </section>

        <aside className="learn-sidebar">

          <div className="learn-sidebar-heading">
            <div>
              <span>YOUR CURRICULUM</span>
              <h2>Course Lessons</h2>
            </div>

            <FiBookOpen />
          </div>

          <div className="learn-sidebar-stats">
            {completedLessons.length} of {lessons.length} lessons completed
          </div>

          <div className="learn-lesson-list">

            {lessons.map((lesson, index) => {

              const completed = completedLessons.includes(lesson.id);

              return (
                <button
                  key={lesson.id}
                  className={`learn-lesson-item ${
                    currentIndex === index ? "active" : ""
                  }`}
                  onClick={() => setCurrentIndex(index)}
                >

                  <div className="learn-lesson-icon">
                    {completed ? (
                      <FiCheckCircle />
                    ) : (
                      <FiPlay />
                    )}
                  </div>

                  <div className="learn-lesson-text">
                    <span>LESSON {index + 1}</span>
                    <h4>{lesson.title}</h4>
                    <small>{lesson.duration}</small>
                  </div>

                  {completed && (
                    <FiCheckCircle className="lesson-done-icon" />
                  )}

                </button>
              );
            })}

          </div>

        </aside>

      </div>

    </main>
  );
}

export default LearnCourse;

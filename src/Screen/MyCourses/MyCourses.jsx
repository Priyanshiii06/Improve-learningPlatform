
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import courses from "../../Data/Courses";
import lessonsData from "../../Data/Lessons";
import "./MyCourses.css";

function MyCourses() {
  const navigate = useNavigate();
  const [myCourses, setMyCourses] = useState([]);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");

    const savedUser = JSON.parse(
      localStorage.getItem("improveUser") || "null"
    );

    if (loggedIn !== "true" || !savedUser) {
      navigate("/login");
      return;
    }

    const enrollments = JSON.parse(
      localStorage.getItem("enrollments") || "[]"
    );

    const userEnrollments = enrollments.filter(
      (item) =>
        item.email === savedUser.email &&
        item.paymentStatus === "success"
    );

    const updatedCourses = userEnrollments.map((enrollment) => {
      const courseId = Number(enrollment.courseId);

      const courseLessons = lessonsData[courseId] || [];

      const progressKey = `improveProgress_${savedUser.email}_${courseId}`;

      const completedLessons = JSON.parse(
        localStorage.getItem(progressKey) || "[]"
      );

      const progress = courseLessons.length
        ? Math.round(
            (completedLessons.length / courseLessons.length) * 100
          )
        : 0;

      return {
        ...enrollment,
        progress
      };
    });

    setMyCourses(updatedCourses);

  }, [navigate]);

  return (
    <div className="my-courses-page">

      <div className="my-courses-header">
        <span className="my-courses-tag">MY LEARNING</span>

        <h1>
          My <span>Courses</span>
        </h1>

        <p>
          Continue your learning journey and build new skills.
        </p>
      </div>

      <div className="my-courses-container">

        {myCourses.length > 0 ? (

          <div className="my-courses-grid">

            {myCourses.map((enrollment) => {

              const course = courses.find(
                (item) =>
                  item.id === Number(enrollment.courseId)
              );

              if (!course) return null;

              return (

                <div
                  className="my-course-card"
                  key={`${enrollment.courseId}-${enrollment.email}`}
                >

                  <div className="my-course-top">
                    <span>{course.category}</span>

                    <span className="course-status">
                      Enrolled
                    </span>
                  </div>

                  <h3>{course.title}</h3>

                  <p>
                    Instructor: {course.instructor}
                  </p>

                  <div className="my-course-info">
                    <span>{course.duration}</span>
                    <span>{course.level}</span>
                  </div>

                  <div className="my-course-progress">

                    <div className="progress-heading">
                      <span>Learning progress</span>
                      <span>{enrollment.progress}%</span>
                    </div>

                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${enrollment.progress}%`
                        }}
                      />
                    </div>

                    <small>
                      {enrollment.progress === 100
                        ? "Course completed!"
                        : enrollment.progress > 0
                        ? "Keep learning!"
                        : "Not started yet"}
                    </small>

                  </div>

                  <Link
                    to={`/learn/${course.id}`}
                    className="my-course-button"
                  >
                    {enrollment.progress === 0
                      ? "Start Learning →"
                      : "Continue Learning →"}
                  </Link>

                </div>

              );

            })}

          </div>

        ) : (

          <div className="my-courses-empty">

            <h2>No courses enrolled yet!</h2>

            <p>
              Explore our courses and start learning something new.
            </p>

            <Link
              to="/courses"
              className="my-course-button"
            >
              Explore Courses →
            </Link>

          </div>

        )}

      </div>

    </div>
  );
}

export default MyCourses;


import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  FiCreditCard,
  FiShield,
  FiCheckCircle,
  FiArrowLeft,
  FiLock
} from "react-icons/fi";
import courses from "../../Data/Courses";
import "./Payment.css";

function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();

  const course = courses.find(
    (item) => item.id === Number(id)
  );

  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = (e) => {
    e.preventDefault();

    const isLoggedIn = localStorage.getItem("isLoggedIn");
    const user = JSON.parse(
      localStorage.getItem("improveUser") || "null"
    );

    if (!isLoggedIn || !user) {
      navigate("/login");
      return;
    }

    if (!course) {
      setError("Course not found.");
      return;
    }

    setLoading(true);
    setError("");

    const enrollments = JSON.parse(
      localStorage.getItem("enrollments") || "[]"
    );

    const alreadyPurchased = enrollments.some(
      (item) =>
        item.email === user.email &&
        Number(item.courseId) === Number(course.id) &&
        item.paymentStatus === "success"
    );

    if (alreadyPurchased) {
      navigate("/my-courses");
      return;
    }

    const newEnrollment = {
      courseId: course.id,
      courseTitle: course.title,
      name: user.name,
      email: user.email,
      phone: user.phone,
      price: course.price,
      paymentMethod,
      paymentStatus: "success",
      enrolledAt: new Date().toISOString()
    };

    localStorage.setItem(
      "enrollments",
      JSON.stringify([...enrollments, newEnrollment])
    );

    setTimeout(() => {
      setLoading(false);
      navigate("/my-courses");
    }, 1200);
  };

  if (!course) {
    return (
      <div className="payment-page">
        <h2>Course not found</h2>
        <button onClick={() => navigate("/courses")}>
          Explore Courses
        </button>
      </div>
    );
  }

  return (
    <main className="payment-page">

      <div className="payment-container">

        <button
          className="payment-back"
          onClick={() => navigate(`/courses/${course.id}`)}
        >
          <FiArrowLeft /> Back to Course
        </button>

        <div className="payment-heading">
          <span>SECURE CHECKOUT</span>
          <h1>Complete Your Purchase</h1>
          <p>You're one step away from starting your learning journey.</p>
        </div>

        <div className="payment-content">

          <section className="payment-form-card">

            <h2>Payment Method</h2>
            <p>Select your preferred payment method.</p>

            <form onSubmit={handlePayment}>

              <label className={`payment-method ${paymentMethod === "upi" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>UPI Payment</span>
              </label>

              <label className={`payment-method ${paymentMethod === "card" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>Credit / Debit Card</span>
              </label>

              <label className={`payment-method ${paymentMethod === "netbanking" ? "active" : ""}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="netbanking"
                  checked={paymentMethod === "netbanking"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span>Net Banking</span>
              </label>

              {error && (
                <p className="payment-error">{error}</p>
              )}

              <button
                type="submit"
                className="payment-submit"
                disabled={loading}
              >
                {loading ? (
                  "Processing..."
                ) : (
                  <>
                    <FiLock /> Pay ₹{course.price}
                  </>
                )}
              </button>

            </form>

            <div className="payment-security">
              <FiShield />
              <span>Secure demo checkout</span>
            </div>

          </section>

          <section className="payment-summary-card">

            <span className="payment-summary-label">
              ORDER SUMMARY
            </span>

            <h2>{course.title}</h2>

            <div className="payment-summary-row">
              <span>Course Price</span>
              <strong>₹{course.price}</strong>
            </div>

            <div className="payment-summary-row">
              <span>Discount</span>
              <strong>₹0</strong>
            </div>

            <div className="payment-summary-total">
              <span>Total Amount</span>
              <strong>₹{course.price}</strong>
            </div>

            <div className="payment-benefits">
              <p><FiCheckCircle /> Lifetime course access</p>
              <p><FiCheckCircle /> Course lessons</p>
              <p><FiCheckCircle /> Progress tracking</p>
              <p><FiCheckCircle /> Certificate eligibility</p>
            </div>

          </section>

        </div>

        <p className="payment-demo-note">
          This is a simulated demo payment. No real money will be charged.
        </p>

      </div>

    </main>
  );
}

export default Payment;

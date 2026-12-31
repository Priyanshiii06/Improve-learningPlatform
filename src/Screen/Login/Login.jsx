
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowUpRight,
  FiBookOpen
} from "react-icons/fi";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password.trim()) {
      setError("Please enter your email and password.");
      return;
    }

    const email = formData.email.trim().toLowerCase();

    const users = JSON.parse(
      localStorage.getItem("improveUsers") || "[]"
    );

    const registeredUser = users.find(
      (item) => item.email.toLowerCase() === email
    );

    if (!registeredUser) {
      setError("No account found. Please sign up first.");
      return;
    }

    if (registeredUser.password !== formData.password) {
      setError("Incorrect password. Please try again.");
      return;
    }

    const user = {
      id: registeredUser.id,
      name: registeredUser.name,
      email: registeredUser.email,
      phone: registeredUser.phone
    };

    localStorage.setItem("improveUser", JSON.stringify(user));
    localStorage.setItem("isLoggedIn", "true");

    navigate("/dashboard");
  };

  return (
    <main className="login-page">
      <div className="login-container">

        <div className="login-left">

          <Link to="/" className="login-brand">
            improve<span>.</span>
          </Link>

          <div className="login-welcome">
            <span>WELCOME BACK</span>

            <h1>
              Continue Your
              <br />
              <span>Learning Journey.</span>
            </h1>

            <p>
              Your next achievement starts with one step.
              Sign in and continue growing with Improve.
            </p>

            <div className="login-feature">
              <div className="login-feature-icon">
                <FiBookOpen />
              </div>

              <div>
                <h3>Learn Without Limits</h3>
                <p>Explore knowledge. Build confidence.</p>
              </div>
            </div>
          </div>

          <div className="login-bottom">
            © 2026 Improve. All rights reserved.
          </div>

        </div>

        <div className="login-right">

          <div className="login-form-wrapper">

            <span className="login-small-label">
              YOUR ACCOUNT
            </span>

            <h2>Sign In</h2>

            <p className="login-subtitle">
              Enter your details to access your account.
            </p>

            <form onSubmit={handleSubmit}>

              <label>Email Address</label>

              <div className="login-input">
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

              <label>Password</label>

              <div className="login-input">
                <FiLock />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>

              {error && (
                <p className="login-error">{error}</p>
              )}

              <button type="submit" className="login-submit">
                Sign In <FiArrowUpRight />
              </button>

            </form>

            <div className="login-note">
              Don't have an account? Create one to start learning.
            </div>

            <Link to="/signup" className="login-courses-link">
              Create Account <FiArrowUpRight />
            </Link>

            <Link to="/courses" className="login-courses-link">
              Explore Courses <FiArrowUpRight />
            </Link>

          </div>

        </div>

      </div>
    </main>
  );
}

export default Login;

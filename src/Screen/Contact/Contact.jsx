
import { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() ||
        !formData.subject.trim() || !formData.message.trim()) {
      return;
    }

    const messages = JSON.parse(
      localStorage.getItem("improveMessages") || "[]"
    );

    messages.push({
      id: Date.now(),
      ...formData,
      submittedAt: new Date().toISOString()
    });

    localStorage.setItem("improveMessages", JSON.stringify(messages));

    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: ""
    });
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <span>GET IN TOUCH</span>
        <h1>Let's Start a <span>Conversation</span></h1>
        <p>
          Have a question or need help? We'd love to hear from you.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Contact Information</h2>
          <p>Feel free to reach out to us.</p>

          <div className="contact-info-item">
            <FaEnvelope />
            <div>
              <h4>Email</h4>
              <p>support@improve.com</p>
            </div>
          </div>

          <div className="contact-info-item">
            <FaPhoneAlt />
            <div>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-info-item">
            <FaMapMarkerAlt />
            <div>
              <h4>Location</h4>
              <p>India</p>
            </div>
          </div>
        </div>

        <div className="contact-form-box">
          <h2>Send Us a Message</h2>

          {submitted && (
            <div className="contact-success">
              Your message has been saved successfully!
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <label>Your Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />

            <label>Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Enter subject"
              required
            />

            <label>Your Message</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message..."
              rows="5"
              required
            />

            <button type="submit">Send Message →</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;

import { useState } from "react";
import "./Contact.css";
import API_BASE_URL from "../config/api";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);

  const handleSend = async () => {
    if (!name || !email || !message) {
      setIsError(true);
      setStatus("All fields are required");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      if (res.ok) {
        setIsError(false);
        setStatus("Message sent successfully");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setIsError(true);
        setStatus("Failed to send message");
      }
    } catch (error) {
      setIsError(true);
      setStatus("Server error. Try again later.");
    }
  };

  return (
    <>
      {/* CONTACT FORM */}
      <div className="contact-page">
        <div className="contact-card">
          <h1>Contact Us</h1>

          {status && (
            <p className={isError ? "status-error" : "status-success"}>
              {status}
            </p>
          )}

          <label>Name:</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Email:</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Message:</label>
          <textarea
            placeholder="Enter your message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button onClick={handleSend}>Send Message</button>
        </div>
      </div>

      {/* FOOTER */}
      <div className="contact-footer">
        <h2>Smart Manufacturing Tracking System</h2>
        <p>🚀 Master Front-End Web Development in Tamil</p>
        <p>📧 spts123@gmail.com</p>
        <p>📍 Sathyamangalam, Erode, Tamil Nadu, India</p>
        <p>📞 73456 28901</p>
      </div>
    </>
  );
}

export default Contact;

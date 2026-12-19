
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  }

  return (
    <section className="contact-page">
      <div className="contact-heading">
        <span className="section-tag">✦ Let's connect</span>

        <h1>
          Have an Idea? <span>Let's Talk!</span>
        </h1>

        <p>
          Have a question, opportunity or just want to say hello?
          I'd love to hear from you.
        </p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <h2>Let's make something wonderful together.</h2>

          <p>
            I'm always happy to connect with people, exchange ideas
            and explore new opportunities.
          </p>

          <div className="contact-detail">
            <div className="contact-icon">✉</div>
            <div>
              <span>Email</span>
              <p>anusha28787@gmail.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">⌖</div>
            <div>
              <span>Location</span>
              <p>India</p>
            </div>
          </div>

          <div className="contact-socials">
            <a
              href="https://github.com/anusha280107"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/anusha-m-164782328"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>

          <div className="contact-note">
            ✦ Every great connection starts with a hello!
          </div>
        </div>

        <div className="contact-form-card">
          <h2>Send me a message</h2>

          {submitted ? (
            <div className="success-message">
              <span>✨</span>
              <h3>Thank you!</h3>
              <p>Your message has been submitted in this demo.</p>

              <button onClick={() => setSubmitted(false)}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <label>Your Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Your Email</label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />

              <label>Your Message</label>

              <textarea
                name="message"
                placeholder="Write your message here..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />

              <button type="submit" className="send-button">
                Send Message ↗
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default Contact;

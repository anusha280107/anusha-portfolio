
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="home">
      <div className="home-content">

        <div className="welcome-tag">
          ✨ Welcome to my little corner!
        </div>

        <h1>
          Hello there,
          <br />
          I'm <span>Anusha.</span>
        </h1>

        <h3>Computer Science Engineering Student</h3>

        <p className="home-description">
          I love turning creative ideas into beautiful digital experiences.
          I'm passionate about web development, learning new technologies and
          building things that make a difference.
        </p>

        {/* Main Buttons */}
        <div className="home-buttons">
          <Link to="/projects" className="primary-button">
            Explore My Work ↗
          </Link>

          <Link to="/contact" className="secondary-button">
            Let's Connect
          </Link>
        </div>

        {/* Resume Buttons */}
        <div className="resume-buttons">

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="resume-view-button"
          >
            📄 View Resume ↗
          </a>

          <a
            href="/resume.pdf"
            download="Anusha_Resume.pdf"
            className="resume-download-button"
          >
            ↓ Download Resume
          </a>

        </div>

        {/* Social Links */}
        <div className="home-socials">
          <span>Find me here</span>

          <a
            href="https://github.com/anusha280107"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://linkedin.com/in/anusha-m-164782328"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>

      </div>

      {/* Right Side Image */}
      <div className="home-visual">

        <div className="decorative-star star-one">
          ✦
        </div>

        <div className="photo-card">

          <div className="photo-tape"></div>

          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700"
            alt="Creative workspace with laptop"
          />

          <div className="photo-caption">
            ✦ Dream. Create. Repeat.
          </div>

        </div>

        <div className="floating-note">
          ✨ Always learning!
        </div>

        <div className="decorative-star star-two">
          ✿
        </div>

      </div>

      <div className="home-bottom-text">
        A little creativity goes a long way.
      </div>

    </section>
  );
}

export default Home;

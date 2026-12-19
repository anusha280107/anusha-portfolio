
function About() {
  return (
    <section className="about-page">
      <div className="about-heading">
        <span className="section-tag">✦ Get to know me</span>

        <h1>
          Behind the <span>Code & Creativity</span>
        </h1>

        <p>
          A little introduction about who I am, what I do and what inspires me.
        </p>
      </div>

      <div className="about-container">
        <div className="about-image-section">
          <div className="about-image-card">
            <img
              src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700"
              alt="Portrait placeholder"
            />

            <div className="about-image-caption">
              A curious mind with big dreams ✨
            </div>
          </div>

          <div className="about-sticker">
            ♥ Creative soul
          </div>
        </div>

        <div className="about-content">
          <h2>Hello, I'm Anusha!</h2>

          <p>
            I'm a Computer Science Engineering student at Kamaraj College
            of Engineering and Technology. I enjoy exploring technology
            and creating meaningful digital experiences.
          </p>

          <p>
            I am interested in web development and programming. I love
            learning new skills, solving problems and bringing my ideas
            to life through code.
          </p>

          <p>
            Beyond technology, I enjoy drawing and exploring creative
            activities. I believe that creativity and logical thinking
            can work beautifully together.
          </p>

          <div className="education-card">
            <div className="education-icon">🎓</div>

            <div>
              <h3>My Education</h3>
              <h4>Kamaraj College of Engineering and Technology</h4>
              <p>B.E. Computer Science and Engineering</p>
            </div>
          </div>
        </div>
      </div>

      <div className="about-highlights">
        <div className="highlight-card">
          <div>⌘</div>
          <h3>Problem Solver</h3>
          <p>I enjoy finding solutions through logical thinking.</p>
        </div>

        <div className="highlight-card">
          <div>✨</div>
          <h3>Quick Learner</h3>
          <p>Always curious to learn new tools and technologies.</p>
        </div>

        <div className="highlight-card">
          <div>♥</div>
          <h3>Creative Thinker</h3>
          <p>I love combining creativity with technology.</p>
        </div>
      </div>
    </section>
  );
}

export default About;

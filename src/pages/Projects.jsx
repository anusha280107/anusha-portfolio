
function Projects() {
  const projects = [
    {
      number: "01",
      title: "Foodie",
      category: "React Web Application",
      description:
        "A food website where users can explore recipes, discover food categories and enjoy an interactive food browsing experience.",
      technologies: ["React.js", "JavaScript", "CSS", "HTML"],
      image:
        "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=800",
      github: "https://github.com/anusha280107/Foodiee",
      label: "Featured Project"
    },
    {
      number: "02",
      title: "Banking Reservation System",
      category: "Java Project",
      description:
        "A Java-based project developed to understand banking reservation concepts and Java Swing programming.",
      technologies: ["Java", "Java Swing"],
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
      github: "https://github.com/anusha280107",
      label: "Java Development"
    },
    {
      number: "03",
      title: "Digital Twin Enabled Predictive Analytics",
      category: "Proposed Conference Project",
      description:
        "A proposed approach exploring Digital Twin technology and predictive analytics for intelligent cyber-physical systems.",
      technologies: ["Digital Twin", "Predictive Analytics", "IoT"],
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
      github: "https://github.com/anusha280107",
      label: "Research Project"
    }
  ];

  return (
    <section className="projects-page">
      <div className="projects-heading">
        <span className="section-tag">✦ Things I've created</span>

        <h1>
          My Creative <span>Projects</span>
        </h1>

        <p>
          A collection of projects where I turn ideas, learning and
          creativity into reality.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
              <span className="project-label">{project.label}</span>
            </div>

            <div className="project-content">
              <span className="project-number">
                PROJECT / {project.number}
              </span>

              <p className="project-category">{project.category}</p>

              <h2>{project.title}</h2>

              <p className="project-description">
                {project.description}
              </p>

              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="more-projects">
        <h3>More ideas are on the way!</h3>
        <p>I'm always learning and building something new.</p>

        <a
          href="https://github.com/anusha280107"
          target="_blank"
          rel="noreferrer"
        >
          Explore GitHub ↗
        </a>
      </div>
    </section>
  );
}

export default Projects;

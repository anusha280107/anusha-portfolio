
function Skills() {
  const skills = [
    {
      name: "HTML5",
      level: "Advanced",
      percentage: 90,
      description: "Building structured web pages"
    },
    {
      name: "CSS3",
      level: "Advanced",
      percentage: 85,
      description: "Creating beautiful web designs"
    },
    {
      name: "JavaScript",
      level: "Intermediate",
      percentage: 75,
      description: "Adding interactive features"
    },
    {
      name: "Java",
      level: "Intermediate",
      percentage: 80,
      description: "Object-oriented programming"
    },
    {
      name: "React.js",
      level: "Intermediate",
      percentage: 75,
      description: "Developing reusable UI components"
    },
    {
      name: "MySQL",
      level: "Intermediate",
      percentage: 70,
      description: "Working with relational databases"
    }
  ];

  return (
    <section className="skills-page">
      <div className="skills-heading">
        <span className="section-tag">✦ What I know</span>

        <h1>
          My Creative <span>Toolkit</span>
        </h1>

        <p>
          Technologies and tools I explore to turn ideas into meaningful
          digital experiences.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-top">
              <div className="skill-icon">✧</div>
              <span className="skill-number">
                0{index + 1}
              </span>
            </div>

            <h2>{skill.name}</h2>
            <p>{skill.description}</p>

            <div className="skill-level">
              <span>{skill.level}</span>
              <span>{skill.percentage}%</span>
            </div>

            <div className="progress-background">
              <div
                className="progress-fill"
                style={{ width: `${skill.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="skills-note">
        <span>✨</span>
        <div>
          <h3>Always growing, always learning!</h3>
          <p>
            I believe every new project is an opportunity to improve
            my technical and creative skills.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Skills;

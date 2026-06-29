export default function Skills() {
  const skillGroups = [
    {
      icon: "{}",
      title: "Backend",
      skills: "Node.js, Express.js, RESTful APIs",
      description:
        "Building reliable server-side features, API routes, middleware, and business logic for production web apps.",
    },
    {
      icon: "DB",
      title: "Databases",
      skills: "MongoDB, MySQL",
      description:
        "Designing schemas, writing practical queries, and keeping application data organized, searchable, and consistent.",
    },
    {
      icon: "GH",
      title: "Tools",
      skills: "Git, GitHub, Postman, VS Code, Docker",
      description:
        "Using developer tooling to test APIs, manage source control, inspect changes, and ship projects cleanly.",
    },
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-shell container">
        <div className="skills-heading">
          <h2>
            Practical backend skills
            <span>for real product work.</span>
          </h2>
          <p>
            The stack I use to turn ideas into secure, maintainable APIs and
            data-driven applications.
          </p>
        </div>

        <div className="skills-container">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <div className="skill-icon" aria-hidden="true">
                {group.icon}
              </div>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <ul>
                {group.skills.split(", ").map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

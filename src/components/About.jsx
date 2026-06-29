import profile from "../assets/profile.png";
export default function About() {
  return (
    <section className="about container" id="about">
      <div className="text">
        <h1>Samson Thuo,</h1>
        <h2>Backend Engineer.</h2>
        <p>
          Engineering backend systems that are fast, secure, and built to last.
        </p>
        <div className="buttons">
          <button>
            <a href="#projects">View Projects</a>
          </button>
          <button>
            <a href="#contact">Contact Me</a>
          </button>
        </div>
      </div>
      <div className="img">
        <img src={profile} alt="Samson Thuo" />
      </div>
    </section>
  );
}

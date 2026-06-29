import images from "../assets/images";
export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <div className="project-box">
          <img src={images.cruzCarRentals} alt="project1" />
          <h3>Cruz Car Rentals</h3>
          <p>A web application for managing car rentals and reservations.</p>
          <div className="buttons">
            <button className="livelink">
              <a
                href="https://cruiz-car-rentals.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Link
              </a>
            </button>
            <button className="githubrepo">
              <a href="#" target="_blank" rel="noopener noreferrer">
                GitHub Repo
              </a>
            </button>
          </div>
        </div>
        <div className="project-box">
          <img src={images.farmManagement} alt="project2" />
          <h3>Farm Manager</h3>
          <p>
            An AI powered app helping farmers manage their farm operations and
            resources.
          </p>
          <div className="buttons">
            <button className="livelink">
              <a href="#" target="_blank" rel="noopener noreferrer">
                Live Link
              </a>
            </button>
            <button className="githubrepo">
              <a href="#" target="_blank" rel="noopener noreferrer">
                GitHub Repo
              </a>
            </button>
          </div>
        </div>
        <div className="project-box">
          <img src={images.lawnMowing} alt="project3" />
          <h3>Lawn Mowing</h3>
          <p>
            A web application for managing lawn mowing services and scheduling.
          </p>
          <div className="buttons">
            <button className="livelink">
              <a href="#" target="_blank" rel="noopener noreferrer">
                Live Link
              </a>
            </button>
            <button className="githubrepo">
              <a href="#" target="_blank" rel="noopener noreferrer">
                GitHub Repo
              </a>
            </button>
          </div>
        </div>
        <div className="project-box">
          <img src={images.rentLord} alt="project4" />
          <h3>Rent Lord</h3>
          <p>
            A web application for managing rental properties and tenant
            information.
          </p>
          <div className="buttons">
            <button className="livelink">
              <a href="#" target="_blank" rel="noopener noreferrer">
                Live Link
              </a>
            </button>
            <button className="githubrepo">
              <a href="#" target="_blank" rel="noopener noreferrer">
                GitHub Repo
              </a>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

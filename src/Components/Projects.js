import "../Components/Projects.css";

function Projects() {
  return (
    <div className="projects-container">
      <h2 className="section-title">Projects</h2>
      <h3 className="project-heading">Completed Projects</h3>
      <div className="project-grid">
        <div className="project-card">
          <h3>Pigeon Express</h3>
          <p>
            A courier management system with order tracking, status
            updates and backend integration for efficient delivery
            management.
          </p>
          <div className="tech-stack">
            <span>HTML</span>
            <span>CSS</span>
            <span>PHP</span>
            <span>Python</span>
          </div>
          <div className="project-buttons">
            <a href="#">
              <button>GitHub</button>
            </a>
          </div>
        </div>
        <div className="project-card">
          <h3>Minesweeper Game</h3>
          <p>
            A desktop implementation of the classic Minesweeper game
            featuring dynamic board generation and randomized mine
            placement using Python.
          </p>
          <div className="tech-stack">
            <span>Python</span>
            <span>Tkinter</span>
          </div>
          <div className="project-buttons">
            <a href="#">
              <button>GitHub</button>
            </a>
          </div>
        </div>
        <div className="project-card">
          <h3>Mini Python Games</h3>
          <p>
            Collection of GUI-based games including Quiz,
            Hashi Puzzle and Jigsaw Puzzle with score tracking
            and interactive gameplay.
          </p>
          <div className="tech-stack">
            <span>Python</span>
            <span>Pygame</span>
            <span>Tkinter</span>
            <span>Pillow</span>
          </div>
          <div className="project-buttons">
            <a href="#">
              <button>GitHub</button>
            </a>
          </div>
        </div>
      </div>
      <h3 className="project-heading">Ongoing Projects</h3>
      <div className="project-grid">
        <div className="project-card">
          <h3>Lacuna</h3>
          <p>
            Memory boosting game application for prolonging alzheimer's progression
          </p>
          <div className="tech-stack">
            <span>Unity</span>
            <span>c#</span>
          </div>
        </div>
        <div className="project-card">
          <h3>Issue Tracker</h3>
          <p>
            A web application for tracking issues.
          </p>
          <div className="tech-stack">
            <span>React</span>
            <span>Express.s</span>
            <span>Node.js</span>
            <span>Mongo</span>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Projects;
import "../Components/Home.css";
import profile from "../assets/Photo.jpg";
function Home() {
  return (
    <div className="home-container">
      <div className="home-left">
        <h3>Hello, I'm</h3>
        <h1>Shehnaaz Begum</h1>
        <h2>Master of Computer Applications Student</h2>
        <p>
          I am currently pursuing my Master of Computer Applications at
          BMS Institute of Technology & Management. I enjoy learning new
          technologies and building web applications, desktop software,
          and interactive projects using modern programming tools.
        </p>
        <div className="buttons">
          <a href="#projects">
            <button className="btn-primary">
              View Projects
            </button>
          </a>
          <a href="#contact">
            <button className="btn-secondary">
              Contact Me
            </button>
          </a>
        </div>
      </div>
      <div className="home-right">
        <img src={profile} alt="Profile" />
      </div>
    </div>
  );
}
export default Home;
import "../Components/Resume.css";
import resume from "../assets/Shehnaaz.pdf";

function Resume() {
  return (
    <div className="resume-container">
      <h2 className="section-title">Resume</h2>
      <a href={resume} download>
        <button className="resume-btn">
          Download Resume
        </button>
      </a>
    </div>
  );
}
export default Resume;
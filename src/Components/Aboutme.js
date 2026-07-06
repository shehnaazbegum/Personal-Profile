import "../Components/Aboutme.css";

function About() {
  return (
    <div className="about-container">
      <h2 className="section-title">About Me</h2>
      <p className="about-intro">
        I am a Master of Computer Applications (MCA) student at
        BMS Institute of Technology & Management with a strong
        interest in software development and problem solving.
        I enjoy building web applications, desktop applications,
        and interactive projects while continuously learning new
        technologies. My goal is to become a skilled full-stack
        developer and contribute to impactful software solutions.
      </p>
      <div className="education-section">
        <h3>Education</h3>
        <div className="timeline">
          <div className="timeline-card">
            <h4>MCA</h4>
            <p>BMS Institute of Technology & Management</p>
            <span>2025 - Present</span>
          </div>
          <div className="timeline-card">
            <h4>B.Sc Mathematics & Computer Science</h4>
            <p>Mount Carmel College, Bengaluru</p>
            <span>2022 - 2025</span>
          </div>
          <div className="timeline-card">
            <h4>PUC</h4>
            <p>Presidency PU College</p>
            <span>2019 - 2021</span>
          </div>
        </div>
      </div>
      <div className="achievement-section">
        <h3>Achievements</h3>
        <div className="achievement-grid">
          <div className="achievement-card">
            <h4>Techforte'23</h4>
            <p>
              Master of Ceremonies for the event conducted by
              MCC Carmel Chips Association.
            </p>
          </div>
          <div className="achievement-card">
            <h4>Amatora 2023</h4>
            <p>
              Worked with the Design and Logistics teams,
              supporting event planning and execution.
            </p>
          </div>
          <div className="achievement-card">
            <h4>MCC Math Association</h4>
            <p>
              Logistics Core Team member contributing to multiple
              academic and cultural events.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
export default About;
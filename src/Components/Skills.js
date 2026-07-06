import "../Components/Skills.css";

function Skills() {
  return (
    <div className="skills-container">
      <h2 className="section-title">My Skills</h2>
      <div className="skills-grid">
        <div className="skill-card">
          <h3>C</h3>
        </div>
        <div className="skill-card">
          <h3>Python</h3>
        </div>
        <div className="skill-card">
          <h3>Java</h3>
        </div>
        <div className="skill-card">
          <h3>MERN Stack</h3>
        </div>
        <div className="skill-card">
          <h3>MATLAb</h3>
        </div>
        <div className="skill-card">
          <h3>SQL</h3>
        </div>      
        <div className="skill-card">
          <h3>Git & Github</h3>
        </div>
      </div>
    </div>
  );
}
export default Skills;
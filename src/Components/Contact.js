import "../Components/Contact.css";
import resume from "../assets/Shehnaaz.pdf";
function Contact() {
  return (
    <div className="contact-container">
      <h2 className="section-title">Contact Me</h2>
      <div className="contact-card">
        <h3>Let's Connect</h3>
        <div className="contact-grid">
            <div className="contact-item">
                <h4>Email</h4>
                <p>shehnaazbegum79@gmail.com</p>
            </div>
            <div className="contact-item">
                <h4>Phone</h4>
                <p>+91 8971388110</p>
            </div>
            <div className="contact-item">
                <h4>Location</h4>
                <p>Bengaluru, Karnataka</p>
            </div>
            <div className="contact-item">
                <h4>GitHub</h4>
                <p>https://github.com/shehnaazbegum</p>
            </div>
            <div className="contact-item">
                <h4>LinkedIn</h4>
                <p>linkedin.com</p>
            </div>
            <div className="contact-item">
                <h4>Resume</h4>
                <a href={resume} download>
                    <button className="resume-btn">
                      Download Resume
                    </button>
                </a>
            </div>

    </div>
</div>
    </div>
  );
}
export default Contact;

import "./About.css";
import aboutImage from "../assets/about-student.png";
function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-container">

        {/* LEFT CONTENT */}
        <div className="about-content">
          <span className="about-label">ABOUT PROMPT MINDS</span>

          <h2>
            Empowering Minds Through
            <span> Digital Learning</span>
          </h2>

          <p>
            Prompt Minds is an online learning platform dedicated
            to helping students develop practical skills, explore
            new opportunities, and build a successful future
            through quality education.
          </p>

          <p>
            Our goal is to make learning simple, accessible,
            and practical for everyone. We focus on skill
            development, creativity, and real-world knowledge.
          </p>

          <button className="about-button">
            Discover More
          </button>
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-image">
          <img
  src={aboutImage}
  alt="Student learning online"
  className="about-photo"
/>
        </div>

      </div>

    </section>
  );
}

export default About;

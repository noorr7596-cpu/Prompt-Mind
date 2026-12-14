
import "./Hero.css";
import girlStudent from "../assets/girl-student.png";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <span className="hero-tag">
          🚀 Your Future Starts Here
        </span>

        <h1>
          Learn Today,
          <br />
          <span>Build Tomorrow</span>
        </h1>

        <p>
          Join our modern e-learning platform and unlock
          in-demand skills like Web Development, AI, and
          more — from anywhere, anytime.
        </p>

        <div className="hero-buttons">

          <a href="#courses" className="hero-btn-primary">
            Explore Courses <span>→</span>
          </a>

          <a href="#video" className="hero-btn-secondary">
            <span>▷</span> Watch Video
          </a>

        </div>

      </div>

      <div className="hero-image">
        <img
          src={girlStudent}
          alt="Girl student learning on laptop"
        />
      </div>

    </section>
  );
}

export default Hero;

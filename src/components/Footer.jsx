
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer-section">
      <div className="footer-container">

        <div className="footer-grid">

          {/* Brand Information */}
          <div className="footer-brand">
            <h2>Prompt <span>Minds</span></h2>

            <p>
              Empowering learners with practical skills,
              modern technology and quality education
              to build a brighter future.
            </p>

            <div className="footer-socials">
              <a href="#footer">Facebook</a>
              <a href="#footer">Instagram</a>
              <a href="#footer">LinkedIn</a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-column">
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="#about">About Us</a>
            <a href="#courses">Our Courses</a>
            <a href="#instructors">Instructors</a>
            <a href="#blog">Blog</a>
            <a href="#contact">Contact</a>
          </div>

          {/* Our Courses */}
          <div className="footer-column">
            <h3>Our Courses</h3>
            <a href="/courses/web-development">Web Development</a>
            <a href="#courses">Artificial Intelligence</a>
            <a href="#courses">Graphic Designing</a>
            <a href="#courses">Digital Marketing</a>
            <a href="#courses">Business & Freelancing</a>
          </div>

          {/* Contact Information */}
          <div className="footer-column footer-contact">
            <h3>Contact Us</h3>
            <p>✉ info@promptminds.com</p>
            <p>☎ +92 300 0000000</p>
            <p>⌖ Pakistan</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © 2026 Prompt Minds. All Rights Reserved.
          </p>

          <p>
            Designed with ♥ for Learners
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;

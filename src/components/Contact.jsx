
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span>GET IN TOUCH</span>
          <h2>Let's Start a Conversation</h2>
          <p>
            Have questions or need guidance? We are here
            to help you take the next step in your learning journey.
          </p>
        </div>

        <div className="contact-wrapper">

          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>
              Reach out to us. Our team will be happy
              to answer your questions.
            </p>

            <div className="contact-detail">
              <div className="contact-icon">✉</div>
              <div>
                <strong>Email Us</strong>
                <span>info@promptminds.com</span>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">☎</div>
              <div>
                <strong>Call Us</strong>
                <span>+92 300 0000000</span>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">⌖</div>
              <div>
                <strong>Our Location</strong>
                <span>Pakistan</span>
              </div>
            </div>

            <div className="contact-socials">
              <h4>Follow Us</h4>
              <div className="social-links">
                <a href="#contact">Facebook</a>
                <a href="#contact">Instagram</a>
                <a href="#contact">LinkedIn</a>
              </div>
            </div>
          </div>

          <div className="contact-form-area">
            <h3>Send Us a Message</h3>

            <form className="contact-form">
              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    type="email"
                    id="contact-email"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  type="text"
                  id="contact-subject"
                  placeholder="What is your message about?"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your Message</label>
                <textarea
                  id="contact-message"
                  rows="5"
                  placeholder="Write your message here..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="contact-submit">
                Send Message →
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Contact;

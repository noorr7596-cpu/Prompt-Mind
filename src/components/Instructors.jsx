
import "./Instructors.css";

import webInstructor from "../assets/instructor-web.png";
import aiInstructor from "../assets/instructor-ai.png";
import designInstructor from "../assets/instructor-design.png";

function Instructors() {
  const instructors = [
    {
      name: "John Smith",
      role: "Web Development Instructor",
      expertise: "Web Development, React & JavaScript",
      description:
        "Helping students build practical web development skills.",
      image: webInstructor,
    },
    {
      name: "Sarah Johnson",
      role: "AI & Technology Instructor",
      expertise: "Artificial Intelligence & Prompt Engineering",
      description:
        "Making modern AI technology easy to understand.",
      image: aiInstructor,
    },
    {
      name: "Michael Brown",
      role: "Graphic Design Instructor",
      expertise: "Graphic Design, Photoshop & Illustrator",
      description:
        "Teaching creative skills for real-world projects.",
      image: designInstructor,
    },
  ];

  return (
    <section className="instructors-section" id="instructors">

      <div className="instructors-container">

        <div className="instructors-heading">
          <span>MEET OUR TEAM</span>
          <h2>Learn From Our Expert Instructors</h2>
          <p>
            Meet the people who are passionate about
            sharing knowledge and helping you grow.
          </p>
        </div>

        <div className="instructors-grid">

          {instructors.map((instructor, index) => (
            <div className="instructor-card" key={index}>

              <div className="instructor-photo">
                <img
                  src={instructor.image}
                  alt={instructor.name}
                />
              </div>

              <div className="instructor-info">

                <h3>{instructor.name}</h3>

                <span>{instructor.role}</span>

                <p>{instructor.description}</p>

                <small>
                  <strong>Expertise:</strong>{" "}
                  {instructor.expertise}
                </small>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Instructors;

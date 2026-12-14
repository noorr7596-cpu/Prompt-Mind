
import "./Courses.css";

function Courses() {
  const courses = [
    {
      icon: "💻",
      category: "Development",
      title: "Web Development",
      description:
        "Learn to build modern websites and web applications.",
    },
    {
      icon: "🤖",
      category: "Artificial Intelligence",
      title: "AI & Agentic AI",
      description:
        "Explore AI tools and learn how to use them effectively.",
    },
    {
      icon: "🎨",
      category: "Creative Skills",
      title: "Graphic Designing",
      description:
        "Master creative design skills for digital and print media.",
    },
    {
      icon: "📱",
      category: "Marketing",
      title: "Digital Marketing",
      description:
        "Learn social media marketing and online promotion.",
    },
    {
      icon: "🚀",
      category: "Business",
      title: "Business & Freelancing",
      description:
        "Develop practical skills to start your online career.",
    },
  ];

  return (
    <section className="courses-section" id="courses">

      <div className="courses-heading">
        <span>OUR COURSES</span>
        <h2>Explore Our Popular Courses</h2>
        <p>
          Learn in-demand skills and take the next step
          towards your future.
        </p>
      </div>

      <div className="courses-container">

        {courses.map((course, index) => (
          <div className="course-card" key={index}>

            <div className="course-icon">
              {course.icon}
            </div>

            <span className="course-category">
              {course.category}
            </span>

            <h3>{course.title}</h3>

            <p>{course.description}</p>

            <a href="#contact" className="course-btn">
              View Course →
            </a>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Courses;

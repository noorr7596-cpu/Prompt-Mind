
import "./WhyChooseUs.css";

function WhyChooseUs() {
  const features = [
    {
      title: "Expert Instructors",
      description:
        "Learn from experienced instructors who guide you throughout your learning journey.",
    },
    {
      title: "Practical Learning",
      description:
        "Develop real-world skills through practical lessons and hands-on projects.",
    },
    {
      title: "Flexible Learning",
      description:
        "Learn at your own pace with a flexible and convenient learning experience.",
    },
    {
      title: "Career Growth",
      description:
        "Build valuable skills and prepare yourself for better career opportunities.",
    },
  ];

  return (
    <section className="why-section" id="why-choose-us">

      <div className="why-container">

        <div className="why-heading">
          <span>WHY CHOOSE US</span>
          <h2>Why Learn With Prompt Minds?</h2>
          <p>
            We provide the knowledge, skills, and guidance
            you need to move forward with confidence.
          </p>
        </div>

        <div className="why-grid">
          {features.map((feature, index) => (
            <div className="why-card" key={index}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;

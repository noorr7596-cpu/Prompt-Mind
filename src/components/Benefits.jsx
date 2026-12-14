
import "./Benefits.css";

function Benefits() {
  const benefits = [
    {
      icon: "🚀",
      title: "Lifetime Access",
      description: "Learn Anytime",
    },
    {
      icon: "🎓",
      title: "Certificates",
      description: "Boost Your Career",
    },
    {
      icon: "🎧",
      title: "Expert Support",
      description: "Always Here",
    },
    {
      icon: "👥",
      title: "Active Community",
      description: "Learn Together",
    },
    {
      icon: "⭐",
      title: "Beginner Friendly",
      description: "No Prior Experience",
    },
  ];

  return (
    <section className="benefits-section">
      <div className="benefits-container">
        {benefits.map((benefit, index) => (
          <div className="benefit-card" key={index}>
            <div className="benefit-icon">{benefit.icon}</div>

            <h3>{benefit.title}</h3>

            <p>{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Benefits;

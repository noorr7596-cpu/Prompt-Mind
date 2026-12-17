
import "./Pricing.css";

function Pricing() {
  const plans = [
    {
      name: "Basic",
      price: "$29",
      duration: "/ course",
      description: "Perfect for beginners starting their learning journey.",
      features: [
        "Complete Course Access",
        "Recorded Video Lessons",
        "Learning Resources",
        "Certificate of Completion",
      ],
      popular: false,
    },
    {
      name: "Professional",
      price: "$49",
      duration: "/ course",
      description: "For learners who want to build professional skills.",
      features: [
        "Everything in Basic",
        "Live Learning Sessions",
        "Practical Projects",
        "Instructor Support",
        "Certificate of Completion",
      ],
      popular: true,
    },
    {
      name: "Premium",
      price: "$79",
      duration: "/ course",
      description: "Advanced learning with personalized guidance.",
      features: [
        "Everything in Professional",
        "One-to-One Mentorship",
        "Advanced Projects",
        "Priority Support",
        "Career Guidance",
      ],
      popular: false,
    },
  ];

  return (
    <section className="pricing-section" id="pricing">
      <div className="pricing-container">

        <div className="pricing-heading">
          <span>OUR PRICING</span>
          <h2>Choose the Right Plan for You</h2>
          <p>
            Invest in your future with flexible learning
            plans designed to help you succeed.
          </p>
        </div>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div
              className={`pricing-card ${
                plan.popular ? "popular-plan" : ""
              }`}
              key={index}
            >
              {plan.popular && (
                <div className="popular-label">
                  MOST POPULAR
                </div>
              )}

              <h3>{plan.name}</h3>

              <div className="pricing-price">
                <strong>{plan.price}</strong>
                <span>{plan.duration}</span>
              </div>

              <p>{plan.description}</p>

              <div className="pricing-divider"></div>

              <ul>
                {plan.features.map((feature, i) => (
                  <li key={i}>
                    <span>✓</span> {feature}
                  </li>
                ))}
              </ul>

              <button className="pricing-button">
                Get Started
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Pricing;

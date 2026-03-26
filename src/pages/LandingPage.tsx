import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  const stats = [
    { label: "Fuel Savings", value: "25%" },
    { label: "Downtime Reduced", value: "40%" },
    { label: "CO₂ Reduction", value: "18%" },
  ];

  const features = [
    { title: "Predictive Maintenance", desc: "Detect failures before they happen using ML." },
    { title: "Fuel Optimization", desc: "Track and reduce fuel consumption intelligently." },
    { title: "Route Intelligence", desc: "Optimize routes for time and efficiency." },
  ];

  return (
    <div id="landing-page">
      <nav id="landing-nav">
        <h1 id="landing-logo">GreenFleet AI</h1>
        <div id="landing-links">
          <a href="#features">Features</a>
          <a href="#about">About</a>
        </div>
        <div id="landing-action">
          <button onClick={() => navigate("/dashboard")}>Dashboard</button>
        </div>
      </nav>

      <section id="landing-hero">
        <h2>
          AI-Powered Fleet Intelligence
          <br />
          <span id="hero-highlight">Without IoT Costs</span>
        </h2>
        <p>
          Optimize fuel, predict maintenance, and reduce emissions using machine learning — no expensive hardware required.
        </p>
        <div className="hero-buttons">
          <button onClick={() => navigate("/dashboard")}>View Dashboard</button>
          <button className="hero-secondary">Learn More</button>
        </div>
      </section>

      <section id="stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-card">
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>

      <section id="features-section">
        <h3>Core Features</h3>
        <div id="features-items">
          {features.map((feature, i) => (
            <div key={i} className="feature-card">
              <h4>{feature.title}</h4>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="cta-section">
        <h3>Start Optimizing Your Fleet Today</h3>
        <button onClick={() => navigate("/dashboard")}>Get Started</button>
      </section>

      <footer id="landing-footer">© {new Date().getFullYear()} GreenFleet AI</footer>
    </div>
  );
}
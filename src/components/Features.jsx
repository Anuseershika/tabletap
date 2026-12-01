import FeatureCard from "./FeatureCard.jsx";
import { features } from "../data/index.js";
import "../styles/features.css";

export default function Features() {
  return (
    <section id="features" className="features" aria-labelledby="features-heading">
      <div className="container">
        <header className="features__header">
          <span className="section-label" aria-hidden="true">Features</span>
          <h2 className="section-title" id="features-heading">
            Everything a restaurant needs
          </h2>
          <p className="section-subtitle">
            From the first order to end-of-day reports, TableTap handles every
            part of your restaurant workflow.
          </p>
        </header>

        {/* Semantic list of features — each card is an article */}
        <ul className="features__grid" role="list" aria-label="Feature list">
          {features.map((feature) => (
            <li key={feature.id}>
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

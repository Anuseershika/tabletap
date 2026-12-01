import PricingCard from "./PricingCard.jsx";
import { pricingPlans } from "../data/index.js";
import "../styles/pricing.css";

export default function Pricing({ onAddToCart }) {
  return (
    <section id="pricing" className="pricing" aria-labelledby="pricing-heading">
      <div className="container">
        <header className="pricing__header">
          <span className="section-label" aria-hidden="true">Pricing</span>
          <h2 className="section-title" id="pricing-heading">
            Simple, honest pricing
          </h2>
          <p className="section-subtitle">
            No setup fees, no hidden charges. Cancel any month. All plans
            include free onboarding and data migration.
          </p>
        </header>

        <div className="pricing__grid" role="list" aria-label="Pricing plans">
          {pricingPlans.map((plan) => (
            <div key={plan.id} role="listitem">
              <PricingCard plan={plan} onAddToCart={onAddToCart} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

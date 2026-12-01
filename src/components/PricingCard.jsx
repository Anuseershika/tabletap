import "../styles/pricing.css";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function PricingCard({ plan, onAddToCart }) {
  const { id, name, price, period, description, features, highlighted } = plan;

  return (
    <article
      className={`pricing-card${highlighted ? " pricing-card--highlighted" : ""}`}
      aria-label={`${name} plan, ${inr.format(price)} per ${period}`}
    >
      {highlighted && (
        <div className="pricing-card__badge" aria-label="Most popular plan">
          Most Popular
        </div>
      )}

      <div>
        <h3 className="pricing-card__name">{name}</h3>
        <p className="pricing-card__description">{description}</p>
      </div>

      <div className="pricing-card__price">
        <span className="pricing-card__amount">{inr.format(price)}</span>
        <span className="pricing-card__period">/ {period}</span>
      </div>

      {/* Semantic list of included features */}
      <ul className="pricing-card__features" aria-label={`${name} plan features`}>
        {features.map((feature) => (
          <li key={feature} className="pricing-card__feature">
            {/* Checkmark is decorative; the text conveys the feature */}
            <span className="pricing-card__feature-check" aria-hidden="true">✓</span>
            {feature}
          </li>
        ))}
      </ul>

      <button
        className={`btn pricing-card__cta ${highlighted ? "btn-primary" : "btn-secondary"}`}
        onClick={() => onAddToCart({ id, name, price })}
        /* Explicit accessible name disambiguates from other "Add to cart" buttons */
        aria-label={`Add ${name} plan to cart — ${inr.format(price)} per ${period}`}
      >
        Add to cart
      </button>
    </article>
  );
}

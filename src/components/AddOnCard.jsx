import { useState } from "react";
import "../styles/addons.css";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function AddOnCard({ addon, onAddToCart }) {
  const { id, name, description, price, image } = addon;
  const [qty, setQty] = useState(1);

  function decrement() {
    setQty((q) => Math.max(1, q - 1));
  }

  function increment() {
    setQty((q) => q + 1);
  }

  function handleAdd() {
    onAddToCart({ id, name, price, quantity: qty });
    setQty(1);
  }

  return (
    <article className="addon-card">
      {/* Emoji icon — decorative, label provided by heading */}
      <span className="addon-card__icon" aria-hidden="true">{image}</span>
      <h3 className="addon-card__name">{name}</h3>
      <p className="addon-card__description">{description}</p>
      <p className="addon-card__price">{inr.format(price)}</p>

      <div className="addon-card__actions">
        {/* Quantity stepper */}
        <div
          className="qty-stepper"
          role="group"
          aria-label={`Quantity for ${name}`}
        >
          <button
            className="qty-stepper__btn"
            onClick={decrement}
            aria-label={`Decrease quantity of ${name}`}
            disabled={qty <= 1}
          >
            −
          </button>
          {/* Not an input so screen readers read it as a live value */}
          <span
            className="qty-stepper__value"
            aria-live="polite"
            aria-atomic="true"
            aria-label={`Quantity: ${qty}`}
          >
            {qty}
          </span>
          <button
            className="qty-stepper__btn"
            onClick={increment}
            aria-label={`Increase quantity of ${name}`}
          >
            +
          </button>
        </div>

        <button
          className="btn btn-accent btn-sm"
          onClick={handleAdd}
          aria-label={`Add ${qty} ${name}${qty !== 1 ? "s" : ""} to cart — ${inr.format(price * qty)}`}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}

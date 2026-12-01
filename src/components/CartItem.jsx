import "../styles/cart.css";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function CartItem({ item, onUpdateQty, onRemove }) {
  const { id, name, price, quantity } = item;
  const lineTotal = price * quantity;

  return (
    <div className="cart-item" role="group" aria-label={`${name}, quantity ${quantity}`}>
      <span className="cart-item__name">{name}</span>
      <span className="cart-item__price">{inr.format(lineTotal)}</span>

      {/* Quantity controls */}
      <div className="cart-item__controls">
        <button
          className="cart-item__qty-btn"
          onClick={() => onUpdateQty(id, quantity - 1)}
          aria-label={`Decrease quantity of ${name}`}
          disabled={quantity <= 1}
        >
          −
        </button>
        <span
          className="cart-item__qty"
          aria-live="polite"
          aria-atomic="true"
          aria-label={`Quantity: ${quantity}`}
        >
          {quantity}
        </span>
        <button
          className="cart-item__qty-btn"
          onClick={() => onUpdateQty(id, quantity + 1)}
          aria-label={`Increase quantity of ${name}`}
        >
          +
        </button>
      </div>

      {/* Remove button */}
      <button
        className="cart-item__remove"
        onClick={() => onRemove(id)}
        aria-label={`Remove ${name} from cart`}
      >
        <span aria-hidden="true">✕</span> Remove
      </button>
    </div>
  );
}

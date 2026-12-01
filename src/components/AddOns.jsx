import AddOnCard from "./AddOnCard.jsx";
import { addOns } from "../data/index.js";
import "../styles/addons.css";

export default function AddOns({ onAddToCart }) {
  return (
    <section id="addons" className="addons" aria-labelledby="addons-heading">
      <div className="container">
        <header className="addons__header">
          <span className="section-label" aria-hidden="true">Hardware Add-ons</span>
          <h2 className="section-title" id="addons-heading">
            Complete your setup
          </h2>
          <p className="section-subtitle">
            Compatible hardware, pre-configured and ready to plug in. Ships
            within 3 business days anywhere in India.
          </p>
        </header>

        <div className="addons__grid" role="list" aria-label="Hardware add-ons">
          {addOns.map((addon) => (
            <div key={addon.id} role="listitem">
              <AddOnCard addon={addon} onAddToCart={onAddToCart} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState, useCallback, useRef } from "react";
import { useCart } from "./hooks/useCart.js";

import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Features from "./components/Features.jsx";
import Pricing from "./components/Pricing.jsx";
import AddOns from "./components/AddOns.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import CartDrawer from "./components/CartDrawer.jsx";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function App() {
  const {
    items,
    addItem,
    removeItem,
    updateQty,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  const [cartOpen, setCartOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  // Keep a stable ref to the latest items/totals so callbacks never go stale
  const stateRef = useRef({ items, totalItems, totalPrice });
  stateRef.current = { items, totalItems, totalPrice };

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  // Read current state through the ref — no stale closure risk
  const handleAddToCart = useCallback(
    (item) => {
      addItem(item);
      const { items: cur, totalItems: curCount, totalPrice: curTotal } = stateRef.current;
      const addedQty = item.quantity ?? 1;
      const exists = cur.find((i) => i.id === item.id);
      const newCount = curCount + addedQty;
      // If item already in cart, totalPrice already includes its current cost
      const newTotal = exists
        ? curTotal + item.price * addedQty
        : curTotal + item.price * addedQty;
      setAnnouncement(
        `${item.name} added to cart. ${newCount} item${newCount !== 1 ? "s" : ""}, total ${inr.format(newTotal)}.`
      );
    },
    [addItem]
  );

  const handleRemoveFromCart = useCallback(
    (id) => {
      const item = stateRef.current.items.find((i) => i.id === id);
      removeItem(id);
      if (item) setAnnouncement(`${item.name} removed from cart.`);
    },
    [removeItem]
  );

  const handleUpdateQty = useCallback(
    (id, qty) => {
      updateQty(id, qty);
      const item = stateRef.current.items.find((i) => i.id === id);
      if (item) {
        setAnnouncement(
          qty < 1
            ? `${item.name} removed from cart.`
            : `${item.name} quantity updated to ${qty}.`
        );
      }
    },
    [updateQty]
  );

  const handleClearCart = useCallback(() => {
    clearCart();
    setAnnouncement("Cart cleared.");
  }, [clearCart]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header cartCount={totalItems} onCartOpen={openCart} />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Features />
        <Pricing onAddToCart={handleAddToCart} />
        <AddOns onAddToCart={handleAddToCart} />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        onClose={closeCart}
        items={items}
        totalItems={totalItems}
        totalPrice={totalPrice}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
        onClear={handleClearCart}
        announcement={announcement}
      />
    </>
  );
}

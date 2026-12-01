import { useEffect, useRef } from "react";
import CartItem from "./CartItem.jsx";
import "../styles/cart.css";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

// ---------------------------------------------------------------------------
// Focus trap — keeps Tab/Shift+Tab cycling inside the drawer
// ---------------------------------------------------------------------------
function useFocusTrap(containerRef, isOpen) {
  useEffect(() => {
    if (!isOpen || !containerRef.current) return;

    const container = containerRef.current;

    // All normally focusable elements
    const FOCUSABLE =
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

    function handleKeyDown(e) {
      if (e.key !== "Tab") return;

      const focusable = Array.from(container.querySelectorAll(FOCUSABLE)).filter(
        (el) => !el.disabled && el.offsetParent !== null
      );

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        // Shift+Tab: if we're at the first element, wrap to last
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        // Tab: if we're at the last element, wrap to first
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, containerRef]);
}

// ---------------------------------------------------------------------------
// CartDrawer component
// ---------------------------------------------------------------------------
export default function CartDrawer({
  isOpen,
  onClose,
  items,
  totalItems,
  totalPrice,
  onUpdateQty,
  onRemove,
  onClear,
  announcement,
}) {
  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);

  // Apply focus trap
  useFocusTrap(drawerRef, isOpen);

  // Move focus into drawer when it opens; return focus to cart button on close
  useEffect(() => {
    if (isOpen) {
      // Small delay so the CSS transition has started (feels snappier)
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    } else {
      // Return focus to the cart open button
      document.getElementById("cart-open-btn")?.focus();
    }
  }, [isOpen]);

  // Escape key closes drawer
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent body scroll while open.
  // We DON'T use `inert` on #root because the drawer lives inside #root —
  // that would disable all cart buttons. Instead we rely on aria-hidden on
  // the drawer itself when closed, and focus-trap + modal role for AT.
  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("drawer-open");
    } else {
      document.body.classList.remove("drawer-open");
    }
    return () => {
      document.body.classList.remove("drawer-open");
    };
  }, [isOpen]);

  const isEmpty = items.length === 0;

  return (
    <>
      {/* Polite live region for cart change announcements — always in DOM */}
      <div
        className="cart-announce"
        aria-live="polite"
        aria-atomic="true"
        role="status"
      >
        {announcement}
      </div>

      {/* Backdrop */}
      <div
        className={`cart-backdrop${isOpen ? " is-open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        id="cart-portal"
        ref={drawerRef}
        className={`cart-drawer${isOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        /* hidden from AT when closed */
        aria-hidden={!isOpen}
      >
        {/* Header */}
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title" id="cart-drawer-title">
            Your cart
            {totalItems > 0 && (
              <span> ({totalItems} item{totalItems !== 1 ? "s" : ""})</span>
            )}
          </h2>
          <button
            ref={closeButtonRef}
            className="cart-drawer__close"
            onClick={onClose}
            aria-label="Close cart"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>

        {/* Body */}
        <div className="cart-drawer__body">
          {isEmpty ? (
            <div className="cart-empty">
              <span className="cart-empty__icon" aria-hidden="true">🛒</span>
              <p className="cart-empty__message">Your cart is empty.</p>
              <a href="#pricing" className="btn btn-secondary" onClick={onClose}>
                Browse pricing
              </a>
            </div>
          ) : (
            items.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onUpdateQty={onUpdateQty}
                onRemove={onRemove}
              />
            ))
          )}
        </div>

        {/* Footer — only shown when cart has items */}
        {!isEmpty && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__total-row">
              <span className="cart-drawer__total-label">Total</span>
              <span className="cart-drawer__total-amount">
                {inr.format(totalPrice)}
              </span>
            </div>
            <div className="cart-drawer__actions">
              <a href="#contact" className="btn btn-primary" onClick={onClose}>
                Request a demo
              </a>
              <button
                className="btn btn-ghost btn-sm"
                onClick={onClear}
                aria-label="Clear all items from cart"
              >
                Clear cart
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

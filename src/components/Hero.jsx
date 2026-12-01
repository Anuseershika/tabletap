import "../styles/hero.css";

/* Inline SVG product illustration — a stylised billing terminal mockup.
   The entire SVG carries a meaningful title for screen readers. */
function BillingMockup() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 480 360"
      width="100%"
      style={{ maxWidth: 480 }}
      role="img"
      aria-labelledby="mockup-title mockup-desc"
    >
      <title id="mockup-title">TableTap POS billing screen mockup</title>
      <desc id="mockup-desc">
        A simplified restaurant POS interface showing a table order with items,
        a subtotal of ₹1,840, GST, and a "Bill & Pay" button.
      </desc>

      {/* Background card */}
      <rect x="10" y="10" width="460" height="340" rx="16" fill="#ffffff" stroke="#d6d4cf" strokeWidth="1.5" />

      {/* Title bar */}
      <rect x="10" y="10" width="460" height="52" rx="16" fill="#1a6b3c" />
      <rect x="10" y="40" width="460" height="22" fill="#1a6b3c" />
      <text x="30" y="41" fontFamily="system-ui,sans-serif" fontSize="15" fontWeight="700" fill="white">TableTap POS</text>
      <text x="30" y="57" fontFamily="system-ui,sans-serif" fontSize="11" fill="rgba(255,255,255,0.75)">Table 7 — Dine In</text>
      <circle cx="444" cy="36" r="8" fill="rgba(255,255,255,0.2)" />
      <text x="444" y="40" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="11" fill="white">≡</text>

      {/* Order items header */}
      <text x="30" y="90" fontFamily="system-ui,sans-serif" fontSize="11" fontWeight="600" fill="#5c5952" letterSpacing="0.08em">ITEM</text>
      <text x="360" y="90" fontFamily="system-ui,sans-serif" fontSize="11" fontWeight="600" fill="#5c5952" textAnchor="end" letterSpacing="0.08em">QTY</text>
      <text x="450" y="90" fontFamily="system-ui,sans-serif" fontSize="11" fontWeight="600" fill="#5c5952" textAnchor="end" letterSpacing="0.08em">PRICE</text>
      <line x1="20" y1="96" x2="460" y2="96" stroke="#d6d4cf" strokeWidth="1" />

      {/* Order rows */}
      {[
        { name: "Paneer Butter Masala", qty: "1", price: "₹340" },
        { name: "Garlic Naan × 3", qty: "3", price: "₹210" },
        { name: "Dal Makhani", qty: "1", price: "₹280" },
        { name: "Lassi (Sweet)", qty: "2", price: "₹180" },
        { name: "Gulab Jamun", qty: "2", price: "₹160" },
      ].map((row, i) => (
        <g key={row.name}>
          <rect
            x="20" y={106 + i * 32}
            width="440" height="30"
            rx="6"
            fill={i % 2 === 0 ? "#f9f8f6" : "transparent"}
          />
          <text x="30" y={125 + i * 32} fontFamily="system-ui,sans-serif" fontSize="13" fill="#1a1917">{row.name}</text>
          <text x="360" y={125 + i * 32} fontFamily="system-ui,sans-serif" fontSize="13" fill="#5c5952" textAnchor="end">{row.qty}</text>
          <text x="450" y={125 + i * 32} fontFamily="system-ui,sans-serif" fontSize="13" fill="#1a1917" textAnchor="end">{row.price}</text>
        </g>
      ))}

      {/* Divider */}
      <line x1="20" y1="274" x2="460" y2="274" stroke="#d6d4cf" strokeWidth="1" />

      {/* Totals */}
      <text x="30" y="295" fontFamily="system-ui,sans-serif" fontSize="13" fill="#5c5952">Subtotal</text>
      <text x="450" y="295" fontFamily="system-ui,sans-serif" fontSize="13" fill="#1a1917" textAnchor="end">₹1,170</text>
      <text x="30" y="313" fontFamily="system-ui,sans-serif" fontSize="13" fill="#5c5952">GST (5%)</text>
      <text x="450" y="313" fontFamily="system-ui,sans-serif" fontSize="13" fill="#1a1917" textAnchor="end">₹58.50</text>

      {/* Bill & Pay button */}
      <rect x="20" y="322" width="210" height="22" rx="6" fill="#1a6b3c" />
      <text x="125" y="337" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="12" fontWeight="700" fill="white">Bill &amp; Pay ₹1,228.50</text>

      {/* UPI badge */}
      <rect x="244" y="322" width="96" height="22" rx="6" fill="#f97316" />
      <text x="292" y="337" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="12" fontWeight="700" fill="white">UPI Pay</text>

      {/* Card badge */}
      <rect x="354" y="322" width="96" height="22" rx="6" fill="#5c5952" />
      <text x="402" y="337" textAnchor="middle" fontFamily="system-ui,sans-serif" fontSize="12" fontWeight="700" fill="white">Card</text>
    </svg>
  );
}

export default function Hero({ onGetDemo, onViewPricing }) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero__inner">
          {/* Text content */}
          <div className="hero__content">
            <div className="hero__eyebrow" aria-hidden="true">
              🍽️ Restaurant POS Software
            </div>

            <h1 className="hero__title" id="hero-heading">
              Billing as fast as{" "}
              <span className="hero__title-accent">your kitchen.</span>
            </h1>

            <p className="hero__subtitle">
              TableTap is the all-in-one POS built for Indian restaurants —
              faster billing, smarter tables, and payments that never fail,
              even offline.
            </p>

            <div className="hero__cta-group">
              <a href="#contact" className="btn btn-primary" onClick={onGetDemo}>
                Get a demo
              </a>
              <a href="#pricing" className="btn btn-secondary" onClick={onViewPricing}>
                View pricing
              </a>
            </div>

            <div className="hero__trust" role="group" aria-label="Social proof">
              <div className="hero__trust-avatars" aria-hidden="true">
                {["PK", "AM", "RV", "SS"].map((initials) => (
                  <div key={initials} className="hero__trust-avatar">
                    {initials}
                  </div>
                ))}
              </div>
              <p>
                Trusted by <strong>2,400+</strong> restaurants across India
              </p>
            </div>
          </div>

          {/* Illustration */}
          <div className="hero__illustration">
            <BillingMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

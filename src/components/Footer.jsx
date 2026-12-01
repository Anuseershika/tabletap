import "../styles/footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__grid">
          {/* Brand column */}
          <div className="footer__brand">
            <a href="#" className="footer__logo" aria-label="TableTap — home">
              <div className="footer__logo-icon" aria-hidden="true">TT</div>
              <span className="footer__logo-text">TableTap</span>
            </a>
            <p className="footer__tagline">
              The all-in-one POS built for Indian restaurants. Fast billing,
              smart tables, and payments that never fail.
            </p>
          </div>

          {/* Product links */}
          <nav aria-label="Product navigation">
            <p className="footer__col-title">Product</p>
            <ul className="footer__links" role="list">
              {["Features", "Pricing", "Add-ons", "Security", "Changelog"].map(
                (item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="footer__link">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </nav>

          {/* Company links */}
          <nav aria-label="Company navigation">
            <p className="footer__col-title">Company</p>
            <ul className="footer__links" role="list">
              {["About us", "Blog", "Careers", "Press kit", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="footer__link">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </nav>

          {/* Support links */}
          <nav aria-label="Support navigation">
            <p className="footer__col-title">Support</p>
            <ul className="footer__links" role="list">
              {[
                "Help centre",
                "API docs",
                "System status",
                "Community forum",
                "Partner program",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="footer__link">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom row */}
        <div className="footer__bottom">
          <p className="footer__copy">
            &copy; {year} TableTap Technologies Pvt. Ltd. All rights reserved.
            Made with ♥ in India.
          </p>
          <nav aria-label="Legal navigation">
            <ul className="footer__legal-links" role="list">
              {["Privacy policy", "Terms of service", "Cookie policy"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="footer__link">
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}

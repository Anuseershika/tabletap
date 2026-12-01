import ContactForm from "./ContactForm.jsx";
import "../styles/contact.css";

export default function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact__inner">
          {/* Info column */}
          <div className="contact__info">
            <header>
              <span className="section-label" aria-hidden="true">Get in touch</span>
              <h2 className="section-title" id="contact-heading">
                See TableTap in action
              </h2>
              <p className="section-subtitle">
                Book a free, no-obligation demo. We'll walk through your
                restaurant workflow and show you exactly how TableTap fits.
              </p>
            </header>

            <dl>
              {[
                {
                  icon: "📞",
                  label: "Call us",
                  value: "+91 80 4567 8900",
                  href: "tel:+918045678900",
                },
                {
                  icon: "✉️",
                  label: "Email us",
                  value: "hello@tabletap.in",
                  href: "mailto:hello@tabletap.in",
                },
                {
                  icon: "🕐",
                  label: "Support hours",
                  value: "Mon–Sat, 9 am – 8 pm IST",
                },
              ].map(({ icon, label, value, href }) => (
                <div key={label} className="contact__info-item">
                  <div className="contact__info-icon" aria-hidden="true">
                    {icon}
                  </div>
                  <div>
                    <dt className="contact__info-label">{label}</dt>
                    <dd className="contact__info-text">
                      {href ? (
                        <a href={href}>{value}</a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Form column */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

import { testimonials } from "../data/index.js";
import "../styles/testimonials.css";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <header className="testimonials__header">
          <span className="section-label" aria-hidden="true">Testimonials</span>
          <h2 className="section-title" id="testimonials-heading">
            What our customers say
          </h2>
        </header>

        <div
          className="testimonials__grid"
          role="list"
          aria-label="Customer testimonials"
        >
          {testimonials.map((t) => (
            <div key={t.id} role="listitem">
              {/*
                figure/blockquote/figcaption pattern:
                - figure wraps the whole testimonial unit
                - blockquote holds the quoted text
                - figcaption holds authorship info
              */}
              <figure className="testimonial-card">
                <span className="testimonial-card__quote-mark" aria-hidden="true">
                  "
                </span>
                <blockquote cite="#">
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption>
                  <span className="testimonial-card__stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                  <cite className="testimonial-card__author">{t.author}</cite>
                  <span className="testimonial-card__role">{t.role}</span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState, useRef, useId } from "react";
import FormField from "./FormField.jsx";
import "../styles/contact.css";

// ---------------------------------------------------------------------------
// Validation helpers
// ---------------------------------------------------------------------------
function validate(fields) {
  const errors = {};

  if (!fields.name.trim()) {
    errors.name = "Full name is required.";
  }

  if (!fields.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!fields.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^\d{10}$/.test(fields.phone.replace(/\s/g, ""))) {
    errors.phone = "Please enter a valid 10-digit Indian mobile number.";
  }

  if (!fields.restaurantName.trim()) {
    errors.restaurantName = "Restaurant name is required.";
  }

  if (!fields.outlets) {
    errors.outlets = "Please select the number of outlets.";
  }

  return errors;
}

const INITIAL_FIELDS = {
  name: "",
  email: "",
  phone: "",
  restaurantName: "",
  outlets: "",
  message: "",
};

export default function ContactForm() {
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Refs for each input so error summary links can focus them
  const fieldRefs = {
    name: useRef(null),
    email: useRef(null),
    phone: useRef(null),
    restaurantName: useRef(null),
    outlets: useRef(null),
  };

  const errorSummaryRef = useRef(null);
  const successRef = useRef(null);

  // Field labels for the error summary
  const fieldLabels = {
    name: "Full name",
    email: "Email address",
    phone: "Phone number",
    restaurantName: "Restaurant name",
    outlets: "Number of outlets",
  };

  // ---------------------------------------------------------------------------
  // Handlers
  // ---------------------------------------------------------------------------
  function handleChange(e) {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    // Clear error on change so user gets immediate feedback
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleBlur(e) {
    const { name } = e.target;
    const fieldErrors = validate({ ...fields });
    setErrors((prev) => ({
      ...prev,
      [name]: fieldErrors[name],
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const allErrors = validate(fields);

    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      // Move focus to error summary after render
      requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    // Simulate success (no real backend)
    setSubmitted(true);
    requestAnimationFrame(() => {
      successRef.current?.focus();
    });
  }

  function focusField(fieldName) {
    // Find the DOM element inside the wrapper ref
    const wrapper = fieldRefs[fieldName]?.current;
    if (!wrapper) return;
    const el = wrapper.querySelector("input,select,textarea");
    el?.focus();
  }

  const errorEntries = Object.entries(errors).filter(([, v]) => v);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  if (submitted) {
    return (
      <div
        ref={successRef}
        className="form-success"
        aria-live="polite"
        tabIndex={-1}
        role="status"
      >
        <span className="form-success__icon" aria-hidden="true">✅</span>
        <h3 className="form-success__title">Request received!</h3>
        <p className="form-success__message">
          Thank you! Our team will reach out within one business day to schedule
          your personalised TableTap demo.
        </p>
      </div>
    );
  }

  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Demo request form"
    >
      {/* Error summary — appears on failed submit; role=alert announces to screen readers */}
      {errorEntries.length > 0 && (
        <div
          ref={errorSummaryRef}
          className="form-error-summary"
          role="alert"
          aria-labelledby="error-summary-title"
          tabIndex={-1}
        >
          <p className="form-error-summary__title" id="error-summary-title">
            <span aria-hidden="true">⚠ </span>
            Please fix the following errors before submitting:
          </p>
          <ul className="form-error-summary__list">
            {errorEntries.map(([field, msg]) => (
              <li key={field}>
                {/* Links jump focus to the offending field */}
                <button
                  type="button"
                  className="form-error-summary__link"
                  onClick={() => focusField(field)}
                >
                  <span aria-hidden="true">→ </span>
                  {fieldLabels[field]}: {msg}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="form-grid">
        {/* Each FormField wrapper is given a ref so focusField can find the input */}
        <div ref={fieldRefs.name}>
          <FormField
            id="name"
            label="Full name"
            type="text"
            value={fields.name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.name}
            required
            placeholder="e.g. Priya Nair"
            autoComplete="name"
          />
        </div>

        <div ref={fieldRefs.email}>
          <FormField
            id="email"
            label="Email address"
            type="email"
            value={fields.email}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.email}
            required
            placeholder="you@restaurant.com"
            autoComplete="email"
          />
        </div>

        <div ref={fieldRefs.phone}>
          <FormField
            id="phone"
            label="Phone number"
            type="tel"
            value={fields.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.phone}
            required
            placeholder="10-digit mobile number"
            autoComplete="tel"
          />
        </div>

        <div ref={fieldRefs.restaurantName}>
          <FormField
            id="restaurantName"
            label="Restaurant name"
            type="text"
            value={fields.restaurantName}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.restaurantName}
            required
            placeholder="e.g. Spice Garden"
            autoComplete="organization"
          />
        </div>

        <div ref={fieldRefs.outlets} className="form-field--full">
          <FormField
            id="outlets"
            label="Number of outlets"
            type="select"
            value={fields.outlets}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.outlets}
            required
            autoComplete="off"
            className="form-field--full"
          >
            <option value="">Select number of outlets…</option>
            <option value="1">1 — Single outlet</option>
            <option value="2-5">2–5 outlets</option>
            <option value="6-20">6–20 outlets</option>
            <option value="20+">20+ outlets (enterprise)</option>
          </FormField>
        </div>

        <div className="form-field--full" style={{ width: "100%", gridColumn: "1 / -1" }}>
          <FormField
            id="message"
            label="Message (optional)"
            type="textarea"
            value={fields.message}
            onChange={handleChange}
            onBlur={handleBlur}
            error={errors.message}
            placeholder="Tell us about your current setup or any specific requirements…"
            autoComplete="off"
            className="form-field--full"
          />
        </div>
      </div>

      <button type="submit" className="btn btn-primary form__submit">
        Request a free demo
      </button>
    </form>
  );
}

/**
 * FormField — reusable labelled input / select / textarea
 *
 * Accessibility:
 * - <label> linked to control via htmlFor / id
 * - aria-required on required fields
 * - aria-invalid toggled on error
 * - aria-describedby points to error message element
 * - Error message includes an icon so it's not communicated by colour alone
 */

export default function FormField({
  id,
  label,
  type = "text",
  value,
  onChange,
  onBlur,
  error,
  required = false,
  placeholder,
  autoComplete,
  children,       // used when type="select" to pass <option> elements
  className = "",
}) {
  const errorId = `${id}-error`;
  const isSelect = type === "select";
  const isTextarea = type === "textarea";

  const sharedProps = {
    id,
    name: id,
    value,
    onChange,
    onBlur,
    required,
    "aria-required": required ? "true" : undefined,
    "aria-invalid": error ? "true" : undefined,
    "aria-describedby": error ? errorId : undefined,
    autoComplete,
    placeholder: !isSelect ? placeholder : undefined,
  };

  return (
    <div className={`form-field ${className}`}>
      <label htmlFor={id} className="form-field__label">
        {label}
        {required && (
          <span className="form-field__required" aria-hidden="true"> *</span>
        )}
      </label>

      {isSelect ? (
        <select className="form-field__select" {...sharedProps}>
          {children}
        </select>
      ) : isTextarea ? (
        <textarea
          className="form-field__textarea"
          rows={4}
          {...sharedProps}
        />
      ) : (
        <input
          type={type}
          className="form-field__input"
          {...sharedProps}
        />
      )}

      {/* Error message — icon + text so not colour-only */}
      {error && (
        <span id={errorId} className="form-field__error" role="alert">
          <span className="form-field__error-icon" aria-hidden="true">⚠</span>
          {error}
        </span>
      )}
    </div>
  );
}

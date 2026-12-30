const FormField = ({ id, label, required, error, hint, children }) => (
  <div>
    <label
      htmlFor={id}
      className="mb-2 block text-sm font-medium text-[var(--text-secondary)]"
    >
      {label}
      {required && <span className="ml-1 text-[var(--danger)]">*</span>}
    </label>

    {children}

    {hint && !error && (
      <p className="mt-2 text-xs text-[var(--text-muted)]">{hint}</p>
    )}
    {error && (
      <p role="alert" className="mt-2 text-sm text-[var(--danger)]">
        {error.message}
      </p>
    )}
  </div>
);

export default FormField;

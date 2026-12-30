const EmptyState = ({ icon, title, message, children }) => (
  <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
    <div className="flex size-14 items-center justify-center rounded-2xl bg-[var(--tertiary)]/15 text-[var(--tertiary)]">
      {icon}
    </div>
    <h3 className="mt-4 font-semibold">{title}</h3>
    {message && (
      <p className="mt-1 max-w-sm text-sm text-[var(--text-muted)]">{message}</p>
    )}
    {children}
  </div>
);

export default EmptyState;

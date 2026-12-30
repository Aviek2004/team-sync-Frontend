import { Unplug } from "lucide-react";

// for modules whose backend API does not exist yet
const NotConnectedNotice = ({ children }) => (
  <div
    role="note"
    className="flex items-start gap-3 rounded-xl border border-[var(--warning)]/40 bg-[var(--warning)]/10 p-4 text-sm"
  >
    <Unplug size={19} className="mt-0.5 shrink-0 text-[var(--warning)]" />
    <p className="leading-6 text-[var(--text-primary)]">{children}</p>
  </div>
);

export default NotConnectedNotice;

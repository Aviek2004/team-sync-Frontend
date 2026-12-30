import { Loader2 } from "lucide-react";

const PageLoader = ({ fullScreen }) => (
  <div
    role="status"
    className={`flex items-center justify-center gap-3 text-sm text-[var(--text-muted)] ${
      fullScreen ? "min-h-screen" : "min-h-[50vh]"
    }`}
  >
    <Loader2 size={20} className="animate-spin text-[var(--accent)]" />
    Loading...
  </div>
);

export default PageLoader;

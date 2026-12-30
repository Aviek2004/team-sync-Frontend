import { Link } from "react-router";

const MessagePage = ({ code, title, message, children }) => (
  <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
    {code && <p className="text-5xl font-bold text-[var(--accent)]">{code}</p>}
    <h1 className="mt-4 text-2xl font-bold">{title}</h1>
    <p className="mt-2 max-w-md text-sm text-[var(--text-secondary)]">{message}</p>
    <div className="mt-6">
      {children || (
        <Link
          to="/home"
          className="inline-block rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
        >
          Go to dashboard
        </Link>
      )}
    </div>
  </main>
);

export default MessagePage;

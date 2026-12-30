import React from "react";
import MessagePage from "../../shared/ui/MessagePage";

const RouteError = () => (
  <MessagePage
    title="This page couldn't be displayed"
    message="Something went wrong while opening it. Reloading usually fixes this."
  >
    <button
      type="button"
      onClick={() => window.location.reload()}
      className="rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
    >
      Reload page
    </button>
  </MessagePage>
);

export default RouteError;

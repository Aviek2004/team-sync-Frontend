import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router";
import { currentLoggedEmployee } from "../../features/auth/state/auth/authAction";
import MessagePage from "../../shared/ui/MessagePage";
import PageLoader from "../../shared/ui/PageLoader";

const ProtectedRoute = () => {
  let dispatch = useDispatch();
  let location = useLocation();
  let { employee, isLoading, sessionError, hasLoggedOut } = useSelector(
    (store) => store.auth,
  );

  if (isLoading) return <PageLoader fullScreen />;

  if (!employee && sessionError) {
    return (
      <MessagePage title="We couldn't load your workspace" message={sessionError}>
        <button
          type="button"
          onClick={() => dispatch(currentLoggedEmployee())}
          className="rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
        >
          Try again
        </button>
      </MessagePage>
    );
  }

  if (!employee) {
    // come back to this page after signing in, unless the user chose to log out
    return (
      <Navigate
        to="/"
        replace
        state={hasLoggedOut ? null : { from: location.pathname }}
      />
    );
  }

  return <Outlet />;
};

export default ProtectedRoute;

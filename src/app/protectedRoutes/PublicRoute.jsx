import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router";
import PageLoader from "../../shared/ui/PageLoader";

const PublicRoute = () => {
  let location = useLocation();
  let { employee, isLoading } = useSelector((store) => store.auth);

  if (isLoading) return <PageLoader fullScreen />;

  if (employee) {
    return <Navigate to={location.state?.from || "/home"} replace />;
  }

  return <Outlet />;
};

export default PublicRoute;

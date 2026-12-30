import React, { Suspense } from "react";
import { Outlet } from "react-router";
import PageLoader from "../../shared/ui/PageLoader";

const AuthLayout = () => {
  return (
    <Suspense fallback={<PageLoader fullScreen />}>
      <Outlet />
    </Suspense>
  );
};

export default AuthLayout;

import React, { lazy, useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import { useDispatch } from "react-redux";
import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import Login from "../../features/auth/ui/pages/Login";
import { currentLoggedEmployee } from "../../features/auth/state/auth/authAction";
import PublicRoute from "../protectedRoutes/PublicRoute";
import ProtectedRoute from "../protectedRoutes/ProtectedRoute";
import RoleBaseRoute from "../protectedRoutes/RoleBaseRoute";
import MessagePage from "../../shared/ui/MessagePage";
import RouteError from "./RouteError";
import { commonRoutes } from "./commonRoutes";
import { adminRoutes } from "./adminRoutes";
import { employeeRoutes } from "./employeeRoutes";

const Register = lazy(() => import("../../features/auth/ui/pages/Register"));

let router = createBrowserRouter([
  {
    path: "/",
    element: <PublicRoute />,
    errorElement: <RouteError />,
    children: [
      {
        path: "",
        element: <AuthLayout />,
        children: [
          {
            path: "",
            element: <Login />,
          },
          {
            path: "register",
            element: <Register />,
          },
        ],
      },
    ],
  },

  {
    path: "/home",
    element: <ProtectedRoute />,
    errorElement: <RouteError />,
    children: [
      {
        path: "",
        element: <DashboardLayout />,
        children: [
          {
            // keeps the sidebar visible when a single page fails
            errorElement: <RouteError />,
            children: [
              ...commonRoutes,
              {
                element: <RoleBaseRoute allowedRoles={["admin"]} />,
                children: adminRoutes,
              },
              {
                element: <RoleBaseRoute allowedRoles={["employee"]} />,
                children: employeeRoutes,
              },
              {
                path: "*",
                element: (
                  <MessagePage
                    code="404"
                    title="Page not found"
                    message="This page doesn't exist or has moved."
                  />
                ),
              },
            ],
          },
        ],
      },
    ],
  },

  {
    path: "/unauthorized",
    element: (
      <MessagePage
        code="403"
        title="You don't have access to this page"
        message="Your account doesn't have permission to open it. Contact your administrator if you think this is a mistake."
      />
    ),
  },

  {
    path: "*",
    element: (
      <MessagePage
        code="404"
        title="Page not found"
        message="This page doesn't exist or has moved."
      />
    ),
  },
]);

const AppRoutes = () => {
  let dispatch = useDispatch();

  useEffect(() => {
    dispatch(currentLoggedEmployee());
  }, [dispatch]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;

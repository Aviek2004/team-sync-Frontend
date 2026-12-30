import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { loginEmployee, registerEmployee } from "../state/auth/authAction";
import { clearAuthError } from "../state/auth/authSlice";

export const emailRules = {
  required: "Email is required",
  validate: (value) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ||
    "Enter a valid email address",
};

export let useAuth = () => {
  let dispatch = useDispatch();
  let navigate = useNavigate();
  let { isSubmitting, error } = useSelector((store) => store.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // an error from the login page should not show up on the register page
  useEffect(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const onRegisterSubmit = (data) => {
    if (isSubmitting) return;
    dispatch(
      registerEmployee({
        name: data.fullname.trim(),
        email: data.email.trim(),
        password: data.password,
      }),
    );
  };

  const onLoginSubmit = (data) => {
    if (isSubmitting) return;
    dispatch(loginEmployee({ email: data.email.trim(), password: data.password }));
  };

  return {
    register,
    handleSubmit,
    errors,
    isSubmitting,
    serverError: error,
    onRegisterSubmit,
    onLoginSubmit,
    navigate,
  };
};

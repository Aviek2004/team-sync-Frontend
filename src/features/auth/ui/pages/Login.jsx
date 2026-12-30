import React from "react";
import { Link } from "react-router";
import { Cloud, ArrowRightToLine } from "lucide-react";
import { emailRules, useAuth } from "../../hooks/useAuth";

const Login = () => {
  let {
    register,
    handleSubmit,
    onLoginSubmit,
    errors,
    isSubmitting,
    serverError,
  } = useAuth();

  return (
    <div className="min-h-screen bg-[#09070F] relative overflow-hidden flex items-center justify-center px-4 py-20">
      {/* Background Glow */}
      <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-purple-700/10 blur-3xl rounded-full" />

      <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-purple-700/10 blur-3xl rounded-full" />

      {/* Small Decorative Card */}

      {/* Login Card */}
      <div className="w-full max-w-[380px] bg-[#15121D]/90 border border-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl relative z-10">
        {/* Logo */}
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-2xl bg-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <Cloud size={25} className="text-white" />
          </div>

          <h1 className="text-white text-3xl font-bold mt-4">
            team-sync
          </h1>

          <p className="text-gray-400 mt-1 text-base">
            Sign in to your workspace
          </p>
        </div>

        {/* Form */}
        <form
          noValidate
          onSubmit={handleSubmit(onLoginSubmit)}
          className="mt-6 space-y-4"
        >
          {/* Email */}
          <div>
            <label
              htmlFor="login-email"
              className="block mb-2 text-xs font-semibold tracking-wide text-gray-300 uppercase"
            >
              Email Address
            </label>

            <input
              id="login-email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              placeholder="name@company.com"
              className="w-full h-11 rounded-xl bg-[#09070F] border border-white/10 px-4 text-sm text-white outline-none focus:border-purple-500 placeholder:text-gray-500"
              {...register("email", emailRules)}
            />

            {errors.email && (
              <p className="text-red-400 text-sm mt-2">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="login-password"
              className="block mb-2 text-xs font-semibold tracking-wide text-gray-300 uppercase"
            >
              Password
            </label>

            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              aria-invalid={Boolean(errors.password)}
              placeholder="••••••••"
              className="w-full h-11 rounded-xl bg-[#09070F] border border-white/10 px-4 text-sm text-white outline-none focus:border-purple-500 placeholder:text-gray-500"
              {...register("password", {
                required: "Password is required",
              })}
            />

            {errors.password && (
              <p className="text-red-400 text-sm mt-2">
                {errors.password.message}
              </p>
            )}
          </div>

          {serverError && (
            <p
              role="alert"
              className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
            >
              {serverError}
            </p>
          )}

          {/* Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="disabled:cursor-wait disabled:opacity-60 w-full h-11 rounded-xl bg-purple-600 hover:bg-purple-500 transition text-white font-semibold text-base flex items-center justify-center gap-2"
          >
            {isSubmitting ? "Signing in..." : "Sign In"}
            <ArrowRightToLine size={18} />
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 border-t border-white/10 pt-4 text-center">
          <p className="text-gray-400 text-sm">
            Don&apos;t have an account?{" "}
            <Link
              to="/register"
              className="text-purple-300 font-semibold hover:text-purple-200"
            >
              Sign Up
            </Link>
          </p>
          <p className="mt-2 text-gray-500 text-xs">
            Forgot your password? Ask your administrator for help.
          </p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="absolute bottom-5 text-center text-gray-500 text-xs">
        <p>© {new Date().getFullYear()} team-sync. Enterprise Intelligence Platforms.</p>

      </div>
    </div>
  );
};

export default Login;
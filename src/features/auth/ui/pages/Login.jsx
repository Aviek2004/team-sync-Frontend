import React from "react";
import { Cloud, ArrowRightToLine } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const Login = () => {
  let { register, handleSubmit, onLoginSubmit, errors, navigate } = useAuth();

  return (
    <div className="min-h-screen bg-[#09070F] relative overflow-hidden flex items-center justify-center px-30 py-1">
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

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            type="button"
            className="h-11 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition flex items-center justify-center gap-2 text-white text-sm font-medium"
          >
            <Cloud size={18} />
            GOOGLE
          </button>

          <button
            type="button"
            className="h-11 rounded-xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] transition flex items-center justify-center gap-2 text-white text-sm font-medium"
          >
            GITHUB
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="h-px flex-1 bg-white/10"></div>

          <span className="text-gray-500 text-sm">
            or continue with email
          </span>

          <div className="h-px flex-1 bg-white/10"></div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onLoginSubmit)} className="space-y-4">
          {/* Email */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold tracking-wide text-gray-300 uppercase">
                Email Address
              </label>
            </div>

            <input
              type="email"
              placeholder="name@company.com"
              className="w-full h-11 rounded-xl bg-[#09070F] border border-white/10 px-4 text-sm text-white outline-none focus:border-purple-500 placeholder:text-gray-500"
              {...register("email", {
                required: "Email is required",
              })}
            />

            {errors.email && (
              <p className="text-red-400 text-sm mt-2">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-semibold tracking-wide text-gray-300 uppercase">
                Password
              </label>

              <button
                type="button"
                className="text-xs text-purple-300 hover:text-purple-200"
              >
                Forgot password?
              </button>
            </div>

            <input
              type="password"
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

          {/* Checkbox */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              className="w-4 h-4 accent-purple-600 rounded"
              {...register("remember")}
            />

            <p className="text-gray-400 text-sm">Stay signed in</p>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full h-11 rounded-xl bg-purple-600 hover:bg-purple-500 transition text-white font-semibold text-base flex items-center justify-center gap-2"
          >
            Sign In
            <ArrowRightToLine size={18} />
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 border-t border-white/10 pt-4 text-center">
          <p className="text-gray-400 text-sm">
            Don&apos;t have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-purple-300 font-semibold cursor-pointer hover:text-purple-200"
            >
              Sign Up
            </span>
          </p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="absolute bottom-5 text-center text-gray-500 text-xs">
        <p>© 2026 team-sync. Enterprise Intelligence Platforms.</p>

        <div className="flex items-center justify-center gap-5 mt-2">
          <button className="hover:text-gray-300">Privacy Policy</button>

          <button className="hover:text-gray-300">Terms of Service</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
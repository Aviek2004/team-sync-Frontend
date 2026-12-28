import React, { useState } from "react";
import { User, Mail, Lock, Sparkles, ShieldCheck } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";

const Register = () => {
  let { register, handleSubmit, onRegisterSubmit, errors, navigate } =
    useAuth();

  const [password, setPassword] = useState("");

  // Password Strength Calculator
  const getPasswordStrength = (password) => {
    let score = 0;

    if (password.length >= 6) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    return score;
  };

  const strength = getPasswordStrength(password);

  const strengthLabels = [
    "Very weak password",
    "Weak password",
    "Fair password",
    "Good password",
    "Strong password",
  ];

  const strengthColors = [
    "bg-red-500",
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-400",
    "bg-green-500",
  ];

  const strengthTextColors = [
    "text-red-400",
    "text-red-400",
    "text-orange-400",
    "text-yellow-400",
    "text-green-400",
  ];

  return (
    <div className="min-h-screen bg-[#09070F] text-white flex flex-col">
      {/* Main Section */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Left Side */}
        <div className="relative hidden lg:flex lg:w-1/2 border-r border-white/10 overflow-hidden">
          {/* Background Image */}
          <img
            src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop"
            alt="ai-bg"
            className="absolute inset-0 h-full w-full object-cover opacity-60"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#08112B]/70 to-[#09070F]" />

          {/* Content */}
          <div className="relative z-10 flex flex-col justify-between p-10 w-full">
            {/* Logo */}
            <h1 className="text-2xl font-bold tracking-wide">
              team-sync
            </h1>

            {/* Bottom Content */}
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs tracking-[0.3em] uppercase text-purple-300">
                <Sparkles size={16} />
                <span>One Workspace Smarter Teams.</span>
              </div>

              <div>
                <h2 className="text-4xl font-bold leading-tight max-w-lg">
                  Accelerate your team's intelligence.
                </h2>

                <p className="mt-4 text-base text-gray-300 leading-relaxed max-w-md">
                  Join TeamSync and experience smarter employee
                  management, seamless collaboration, and efficient task tracking.
                </p>
              </div>

              <div className="flex items-center gap-12 pt-6">
                <div>
                  <h3 className="text-3xl font-bold">Role-Based</h3>
                  <p className="text-gray-400 mt-1 text-sm">
                    Access Control
                  </p>
                </div>

                <div>
                  <h3 className="text-3xl font-bold">Centralized</h3>
                  <p className="text-gray-400 mt-1 text-sm">
                    Team Management
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex flex-1 items-center justify-center px-6 py-8">
          <div className="w-full max-w-md">
            <div className="mb-6">
              <h1 className="text-3xl font-bold">
                Create your account
              </h1>

              <p className="text-gray-400 mt-2 text-base">
                Experience the future of collaborative data intelligence.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onRegisterSubmit)}
              className="space-y-4"
            >
              {/* Full Name */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-300">
                  Full Name
                </label>

                <div className="flex items-center border border-white/10 bg-white/[0.03] rounded-xl px-4 h-12 focus-within:border-purple-400 transition">
                  <User className="text-gray-500" size={18} />

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    className="bg-transparent w-full h-full outline-none px-3 text-sm text-white placeholder:text-gray-500"
                    {...register("fullname", {
                      required: "Full name is required",
                    })}
                  />
                </div>

                {errors.fullname && (
                  <p className="text-red-400 text-sm mt-2">
                    {errors.fullname.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-300">
                  Email Address
                </label>

                <div className="flex items-center border border-white/10 bg-white/[0.03] rounded-xl px-4 h-12 focus-within:border-purple-400 transition">
                  <Mail className="text-gray-500" size={18} />

                  <input
                    type="email"
                    placeholder="name@company.com"
                    className="bg-transparent w-full h-full outline-none px-3 text-sm text-white placeholder:text-gray-500"
                    {...register("email", {
                      required: "Email is required",
                    })}
                  />
                </div>

                {errors.email && (
                  <p className="text-red-400 text-sm mt-2">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-300">
                  Password
                </label>

                <div className="flex items-center border border-white/10 bg-white/[0.03] rounded-xl px-4 h-12 focus-within:border-purple-400 transition">
                  <Lock className="text-gray-500" size={18} />

                  <input
                    type="password"
                    placeholder="••••••••"
                    className="bg-transparent w-full h-full outline-none px-3 text-sm text-white placeholder:text-gray-500"
                    {...register("password", {
                      required: "Password is required",
                      minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters",
                      },
                      onChange: (e) => setPassword(e.target.value),
                    })}
                  />
                </div>

                {/* Dynamic Password Strength */}
                <div className="flex gap-2 mt-3">
                  {[1, 2, 3, 4].map((level) => (
                    <div
                      key={level}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        password.length > 0 &&
                        level <= Math.max(1, strength)
                          ? strengthColors[strength]
                          : "bg-white/10"
                      }`}
                    />
                  ))}
                </div>

                {password.length > 0 && (
                  <p
                    className={`text-xs mt-1 ${strengthTextColors[strength]}`}
                  >
                    {strengthLabels[strength]}
                  </p>
                )}

                {errors.password && (
                  <p className="text-red-400 text-sm mt-2">
                    {errors.password.message}
                  </p>
                )}
              </div>


              {errors.terms && (
                <p className="text-red-400 text-sm">
                  {errors.terms.message}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-gradient-to-r from-purple-600 to-purple-300 text-black font-semibold text-base hover:opacity-90 transition"
              >
                Create Account
              </button>

              {/* Divider */}
              <div className="flex items-center gap-3 py-1">
                <div className="h-px flex-1 bg-white/10"></div>

                <p className="text-xs text-gray-500">
                  OR CONTINUE WITH
                </p>

                <div className="h-px flex-1 bg-white/10"></div>
              </div>

              {/* Social Buttons */}
              <div className="grid grid-cols-1 gap-3">
                <button
                  type="button"
                  className="h-12 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.04] transition flex items-center justify-center gap-2"
                >
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/281/281764.png"
                    alt="google"
                    className="w-5 h-5"
                  />

                  <span className="text-base text-2xl">Google</span>
                </button>
              </div>

              {/* Login */}
              <p className="text-center text-gray-400 pt-4 text-base">
                Already have an account?{" "}
                <span
                  onClick={() => navigate("/")}
                  className="text-purple-300 font-semibold cursor-pointer"
                >
                  Log In
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-4 flex flex-col lg:flex-row items-center justify-between gap-3 text-xs text-gray-400">
        <h2 className="text-xl font-bold text-white">
          team-sync
        </h2>

        <div className="flex items-center gap-6">
          <p className="hover:text-white cursor-pointer">
            Privacy Policy
          </p>

          <p className="hover:text-white cursor-pointer">
            Terms of Service
          </p>

          <p className="hover:text-white cursor-pointer">
            Security
          </p>

          <p className="hover:text-white cursor-pointer">
            System Status
          </p>
        </div>

        <p>
          © 2026 team-sync. Enterprise Intelligence Platforms.
        </p>
      </footer>
    </div>
  );
};

export default Register;
import React, { useState } from "react";
import {
  FiEye,
  FiEyeOff,
  FiMail,
  FiLock,
  FiUser,
  FiX,
  FiArrowRight,
} from "react-icons/fi";
import { useAuth } from "../auth/AuthProvider";

const API_BASE = "http://localhost:8080";
const LoginCard = ({ onClose = () => {} }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    isArtist: false,
    agreeToTerms: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login: setAuthUser } = useAuth();
  // const auth = useAuth();
  // const setAuthUser = auth.login();

  const validate = () => {
    setError("");
    if (!formData.email) return "Email is  required";
    if (!formData.password) return "Password is  required";
    if (!isLogin) {
      if (!formData.name) {
        return "Name is required";
      }
      if (formData.password !== formData.confirmPassword)
        return "Passwords do not match";
      if (!formData.agreeToTerms) return "You must agree to Terms & Policy";
    }
    return null;
  };
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  //submit handler (signup or login);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const verr = validate();
    if (verr) {
      setError(verr);
      return;
    }
    setLoading(true);

    try {
      if (isLogin) {
        //login
        const res = await fetch(`${API_BASE}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Login Failed");
          setLoading("false");
          return;
        }

        if (data.token) {
          localStorage.setItem("token", data.token);
          const user = data.user;
          setAuthUser(data.token, user);
        }
        setLoading(false);
        onClose();
      } else {
        const body = {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: formData.role,
        };
        const res = await fetch(`${API_BASE}/api/auth/signup`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });

        const data = await res.json();
        if (!res.ok) {
          setError(res.error || "Signup failed");
          setLoading(false);
          return;
        }
        //ELSE WE SHOULD DO AUTO LOGGING
        const loginres = await fetch(`${API_BASE}/api/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: formData.email,
            password: formData.password,
          }),
        });
        const loginData = await loginres.json();
        if (!loginres.ok) {
          setError(loginres.data || "Auto Logging in failed after signup");
          setLoading(false);
          return;
        }
        if (loginData.token) {
          localStorage.setItem("token", loginData.token);
          const user = loginData.user;
          setAuthUser(loginData.token, user);
        }
        setLoading(false);
        onClose();
      }
    } catch (err) {
      console.error("Auth error:", err);
      setError("Network error. Try again.");
      setLoading(false);
    }

    // replace with real auth logic
    console.log("submit", { isLogin, ...formData });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative w-full max-w-md">
        {/* decorative blobs */}
        <div className="absolute -top-20 -left-20 w-40 h-30 bg-gradient-to-r from-purple-300/30 to-pink-300/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-40 h-30 bg-gradient-to-r from-blue-300/30 to-purple-300/30 rounded-full blur-3xl pointer-events-none" />

        <div className="relative backdrop-blur-md bg-white/10 border border-white/20 rounded-3xl shadow-2xl overflow-y-auto max-h-[90vh]">
          {/* close */}
          <button
            onClick={onClose}
            aria-label="close"
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/10"
          >
            <FiX className="w-4 h-4 text-white" />
          </button>

          {/* header */}
          <div className="text-center pt-8 pb-6 px-8">
            <div className="backdrop-blur-sm bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-lg p-3 inline-block border border-white/30 mb-4">
              <h1 className="text-xl text-white font-semibold">ColorOstrich</h1>
            </div>
            <h2 className="text-xl text-white mb-2">
              {isLogin ? "Welcome Back" : "Join KalaKriti"}
            </h2>
            <p className="text-gray-300">
              {isLogin
                ? "Sign in to continue your artistic journey"
                : "Create your account and start collecting"}
            </p>
          </div>

          {/* toggle */}
          <div className="px-8 mb-6">
            <div className="backdrop-blur-sm bg-white/5 border border-white/10 rounded-xl p-1 flex">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 rounded-lg py-2 transition-all duration-300 font-medium ${
                  isLogin
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                    : "text-gray-300 hover:bg-white/5"
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 rounded-lg py-2 transition-all duration-300 font-medium ${
                  !isLogin
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg"
                    : "text-gray-300 hover:bg-white/5"
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>

          {/* social */}
          <div className="px-8 mb-6">
            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center gap-2 rounded-lg py-2 bg-white/10 border border-white/10 hover:bg-white/20">
                {/* Google SVG */}
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M21.35 11.1H12v2.8h5.35c-.23 1.34-1.04 2.48-2.23 3.24v2.66h3.6c2.11-1.96 3.33-4.98 3.33-8.7 0-.7-.06-1.39-.1-2.1z" />
                  <path d="M12 23c3.3 0 6.01-1.48 7.82-3.8l-3.6-2.66c-1.08.72-2.47 1.15-4.22 1.15-2.4 0-4.44-1.6-5.17-3.75H2.16v2.9C3.98 20.5 7.76 23 12 23z" />
                  <path d="M5.83 14.07a6.97 6.97 0 0 1-.36-2.07c0-.72.13-1.42.36-2.07V7.05H2.16A10.98 10.98 0 0 0 1 12c0 1.88.46 3.64 1.16 5.29l2.67-2.22z" />
                  <path d="M12 5.38c1.63 0 3.06.56 4.2 1.64L19.35 3.9C17.45 2.09 14.98 1 12 1 7.76 1 3.98 3.47 2.16 7.07l3.67 2.84c.73-2.15 2.77-3.75 5.17-3.75z" />
                </svg>
                <span className="text-sm text-white">Google</span>
              </button>

              <button className="flex items-center justify-center gap-2 rounded-lg py-2 bg-white/10 border border-white/10 hover:bg-white/20">
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M16.23 3.5c-.9.06-2.04.61-2.7 1.45-.58.73-.99 1.95-.82 3.13 1.08.06 2.33-.44 3.05-1.23.66-.72 1.19-1.97 1.19-3.35z" />
                  <path d="M12 21.97c-1.33 0-2.21-1.23-3.04-2.47C7.78 18.68 6.79 17.3 5.97 17.25 4.26 17.05 2.95 12.5 4.7 9.45 5.57 7.93 7.14 6.98 8.87 6.95c1.29-.02 2.5.9 3.27.9.77 0 2.19-1.07 3.75-.91.69.03 1.78.35 2.47 1.98-.1.07-2.18 1.3-2.17 3.83.03 3.02 2.65 4.03 2.68 4.04-.03.08-.42 1.45-1.38 2.84-1.2 1.31-2.08 2.52-3.32 2.48z" />
                </svg>
                <span className="text-sm text-white">Apple</span>
              </button>
            </div>

            <div className="flex items-center my-6">
              <div className="flex-1 h-px bg-white/10" />
              <span className="px-4 text-sm text-gray-400">or</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>
          </div>

          {/* form */}
          <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm text-gray-300">
                  Full Name
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full pl-10 pr-3 py-2 rounded-lg bg-white/5 border border-white/10 placeholder-gray-400 outline-none text-white"
                    required={!isLogin}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="email" className="text-sm text-gray-300">
                Email Address
              </label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-3 py-2 rounded-lg bg-white/5 border border-white/10 placeholder-gray-400 outline-none text-white"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm text-gray-300">
                Password
              </label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) =>
                    handleInputChange("password", e.target.value)
                  }
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-2 rounded-lg bg-white/5 border border-white/10 placeholder-gray-400 outline-none text-white"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 p-1"
                >
                  {showPassword ? (
                    <FiEyeOff className="w-4 h-4 text-gray-300" />
                  ) : (
                    <FiEye className="w-4 h-4 text-gray-300" />
                  )}
                </button>
              </div>
            </div>

            {!isLogin && (
              <div className="space-y-2">
                <label
                  htmlFor="confirmPassword"
                  className="text-sm text-gray-300"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      handleInputChange("confirmPassword", e.target.value)
                    }
                    placeholder="Confirm your password"
                    className="w-full pl-10 pr-10 py-2 rounded-lg bg-white/5 border border-white/10 placeholder-gray-400 outline-none text-white"
                    required={!isLogin}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((s) => !s)}
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 p-1"
                  >
                    {showConfirmPassword ? (
                      <FiEyeOff className="w-4 h-4 text-gray-300" />
                    ) : (
                      <FiEye className="w-4 h-4 text-gray-300" />
                    )}
                  </button>
                </div>
              </div>
            )}

            {!isLogin && (
              <div className="space-y-4">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={formData.isArtist}
                    onChange={(e) =>
                      handleInputChange("isArtist", e.target.checked)
                    }
                    className="accent-purple-500"
                  />
                  I'm an artist looking to sell my work
                </label>

                <label className="flex items-start gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={formData.agreeToTerms}
                    onChange={(e) =>
                      handleInputChange("agreeToTerms", e.target.checked)
                    }
                    className="accent-purple-500 mt-1"
                    required
                  />
                  <span className="text-sm text-gray-300">
                    I agree to the{" "}
                    <span className="text-purple-300 underline cursor-pointer">
                      Terms of Service
                    </span>{" "}
                    and{" "}
                    <span className="text-purple-300 underline cursor-pointer">
                      Privacy Policy
                    </span>
                  </span>
                </label>
              </div>
            )}

            {isLogin && (
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-gray-300">
                  <input type="checkbox" className="accent-purple-500" />
                  Remember me
                </label>
                <button
                  type="button"
                  className="text-sm text-purple-300 hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 font-medium hover:opacity-95"
            >
              <span>{isLogin ? "Sign In" : "Create Account"}</span>
              <FiArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* footer */}
          <div className="px-8 pb-8 text-center">
            <p className="text-sm text-gray-300">
              {isLogin
                ? "Don't have an account? "
                : "Already have an account? "}
              <button
                onClick={() => setIsLogin((s) => !s)}
                className="text-purple-300 hover:underline ml-1"
              >
                {isLogin ? "Sign up here" : "Sign in here"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginCard;

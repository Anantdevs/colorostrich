import React, { useState } from "react";
import { FaGoogle, FaApple, FaEnvelope, FaLock } from "react-icons/fa";

const LoginCard = ({ onClose }) => {
  const [isSignIn, setIsSignIn] = useState(true);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/15 backdrop-blur-sm z-50">
      <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-8 w-[90%] max-w-md shadow-xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-300 hover:text-white text-lg"
        >
          ✕
        </button>

        {/* Logo */}
        <div className="flex justify-center">
          <div className="px-4 py-1 rounded-lg text-lg font-semibold bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow">
            KalaKriti
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-center mt-6 text-white">
          {isSignIn ? "Welcome Back" : "Create Account"}
        </h2>
        <p className="text-center text-gray-300 text-sm mb-6">
          {isSignIn
            ? "Sign in to continue your artistic journey"
            : "Sign up to start your artistic journey"}
        </p>

        {/* Toggle Buttons */}
        <div className="flex bg-white/20 rounded-lg p-1 mb-6">
          <button
            className={`flex-1 py-2 rounded-md font-medium ${
              isSignIn
                ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                : "text-gray-300"
            }`}
            onClick={() => setIsSignIn(true)}
          >
            Sign In
          </button>
          <button
            className={`flex-1 py-2 rounded-md font-medium ${
              !isSignIn
                ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white"
                : "text-gray-300"
            }`}
            onClick={() => setIsSignIn(false)}
          >
            Sign Up
          </button>
        </div>

        {/* Social Login */}
        <div className="flex gap-3 mb-4">
          <button className="flex-1 flex items-center justify-center gap-2 border border-white/20 bg-white/10 rounded-lg py-2 text-white hover:bg-white/20">
            <FaGoogle /> Google
          </button>
          {/* <button className="flex-1 flex items-center justify-center gap-2 border border-white/20 bg-white/10 rounded-lg py-2 text-white hover:bg-white/20">
            <FaApple /> Apple
          </button> */}
        </div>

        <div className="flex items-center mb-4">
          <hr className="flex-1 border-gray-400" />
          <span className="px-2 text-gray-300 text-sm">or</span>
          <hr className="flex-1 border-gray-400" />
        </div>

        {/* Form */}
        <form className="space-y-4">
          {!isSignIn && (
            <div className="flex items-center bg-white/10 border border-white/20 rounded-lg px-3 py-2">
              <FaEnvelope className="text-gray-300 mr-2" />
              <input
                type="text"
                placeholder="Full Name"
                className="bg-transparent outline-none text-white flex-1 placeholder-gray-300"
              />
            </div>
          )}
          <div className="flex items-center bg-white/10 border border-white/20 rounded-lg px-3 py-2">
            <FaEnvelope className="text-gray-300 mr-2" />
            <input
              type="email"
              placeholder="Email Address"
              className="bg-transparent outline-none text-white flex-1 placeholder-gray-300"
            />
          </div>
          <div className="flex items-center bg-white/10 border border-white/20 rounded-lg px-3 py-2">
            <FaLock className="text-gray-300 mr-2" />
            <input
              type="password"
              placeholder="Password"
              className="bg-transparent outline-none text-white flex-1 placeholder-gray-300"
            />
          </div>
          {!isSignIn && (
            <div className="flex items-center bg-white/10 border border-white/20 rounded-lg px-3 py-2">
              <FaLock className="text-gray-300 mr-2" />
              <input
                type="password"
                placeholder="Confirm Password"
                className="bg-transparent outline-none text-white flex-1 placeholder-gray-300"
              />
            </div>
          )}

          {/* Remember Me + Forgot */}
          {isSignIn && (
            <div className="flex justify-between items-center text-sm text-gray-300">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="accent-pink-500" />
                Remember me
              </label>
              <button className="text-pink-400 hover:underline">
                Forgot password?
              </button>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-2 rounded-lg text-white font-semibold bg-gradient-to-r from-pink-500 to-purple-500 flex justify-center items-center gap-2"
          >
            {isSignIn ? "Sign In" : "Sign Up"} →
          </button>
        </form>

        {/* Bottom Toggle */}
        <p className="text-center text-sm text-gray-300 mt-4">
          {isSignIn ? "Don't have an account?" : "Already have an account?"}{" "}
          <button
            type="button"
            className="text-pink-400 hover:underline"
            onClick={() => setIsSignIn(!isSignIn)}
          >
            {isSignIn ? "Sign up here" : "Sign in here"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginCard;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedOrbitCards from "../components/AnimatedOrbitCards";
import { FaGooglePlusG, FaTwitter, FaPlayCircle } from "react-icons/fa";
import { FiUnlock } from "react-icons/fi";
import "./login.css";

export default function Login({ setIsAuth }) {
  const [loginField, setLoginField] = useState("");
  const [passwordField, setPasswordField] = useState("");
  const navigate = useNavigate();

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (setIsAuth) setIsAuth(true);
    navigate("/dashboard");
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="dark-signup"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen bg-[#090909] text-white flex flex-col lg:flex-row w-full"
      >
        {/* LEFT SECTION (Orbital Layout - Full Height & Width on Left) */}
        <div className="hidden lg:flex w-full lg:w-1/2 relative overflow-hidden bg-[#0c0c0c] items-center justify-center custom-bg-grid shadow-[inset_-20px_0_40px_rgba(0,0,0,0.8)] min-h-screen">
          <div className="w-full max-w-[650px] flex items-center justify-center scale-[1.15]">
            <AnimatedOrbitCards />
          </div>
          {/* Gradient Overlay for aesthetic fade near the edge */}
          <div className="absolute top-0 right-0 w-40 h-full bg-gradient-to-l from-[#090909] to-transparent z-20 pointer-events-none"></div>
        </div>

        {/* RIGHT SECTION (Arkia Light Form) */}
        <div className="w-full lg:w-1/2 flex items-start lg:items-center justify-center p-4 pt-4 sm:pt-8 lg:p-8 min-h-[100dvh] lg:min-h-screen bg-[#090909] overflow-y-auto">

          <div className="bg-[#fcfdfc] w-full max-w-[420px] shadow-2xl relative z-10 flex flex-col pt-10 pb-8 sm:pt-12 sm:pb-10 px-6 sm:px-10 border border-gray-200 rounded-xl lg:rounded-2xl lg:translate-x-12 xl:translate-x-20">

            {/* Logo Section */}
            <div className="flex items-center justify-center gap-[6px] mb-12">
              <span className="text-[48px] tracking-tight text-[#4d4d4d] font-normal leading-none" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>
                Arkia
              </span>
              <FaPlayCircle className="text-[#d82b6a] text-[34px] bg-white rounded-full" />
            </div>

            <form onSubmit={handleAuthSubmit} className="w-full flex flex-col text-black">

              {/* Inputs Section */}
              <div className="flex flex-col mb-4 drop-shadow-sm">
                <input
                  type="text"
                  placeholder="Login"
                  value={loginField}
                  onChange={(e) => setLoginField(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 border-b-0 focus:outline-none focus:bg-white text-[16px] text-gray-700 placeholder-gray-400 bg-white"
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={passwordField}
                  onChange={(e) => setPasswordField(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:bg-white text-[16px] text-gray-700 placeholder-gray-400 bg-white"
                />
              </div>

              {/* Links and Checkbox Row */}
              <div className="flex justify-between items-start mb-6">
                <label className="flex items-center gap-2 cursor-pointer mt-1">
                  <div className="w-[14px] h-[14px] border border-gray-400 rounded-sm bg-gray-200/50 flex items-center justify-center"></div>
                  <span className="text-[14px] text-gray-600 font-sans tracking-wide">Stay logged in</span>
                </label>
                <div className="flex flex-col items-end gap-1">
                  <a href="#" className="text-[14px] text-gray-600 hover:text-gray-900 transition-colors font-sans">Lost password</a>
                  <a href="#" className="text-[14px] text-gray-600 hover:text-gray-900 transition-colors font-sans">Register</a>
                </div>
              </div>

              {/* Login Button */}
              <div className="flex justify-center mb-8">
                <button type="submit" className="bg-[#00ba51] hover:bg-[#00a846] text-white py-2 px-6 rounded-[3px] flex items-center justify-center gap-2 font-semibold text-[16px] transition-colors shadow-md w-auto">
                  <FiUnlock className="text-[16px] stroke-[2.5]" />
                  Login
                </button>
              </div>
            </form>

            {/* Social Sign in */}
            <div className="w-full text-center mb-10 text-black">
              <p className="text-[15px] text-gray-600 mb-5 font-sans tracking-wide">Sign in with</p>
              <div className="flex justify-center gap-4">
                <button type="button" className="w-[54px] h-[54px] bg-[#363636] hover:bg-[#222] text-white flex items-center justify-center rounded-[6px] transition-colors shadow-md">
                  <FaGooglePlusG className="text-[32px]" />
                </button>
                <button type="button" className="w-[54px] h-[54px] bg-[#363636] hover:bg-[#222] text-white flex items-center justify-center rounded-[6px] transition-colors shadow-md">
                  <FaTwitter className="text-[26px]" />
                </button>
              </div>
            </div>

            {/* Quote Footer */}
            <div className="mt-2 text-center px-1">
              <p className="text-[14px] text-[#4d4d4d] leading-[1.6] font-sans font-medium">
                A project is complete when it starts working for<br />
                you, rather than you working for it.
              </p>
              <p className="text-[14px] text-[#4d4d4d] mt-2 italic font-sans font-medium">
                Scott Allen
              </p>
            </div>

          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
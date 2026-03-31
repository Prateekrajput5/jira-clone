import React from 'react';
import { FcGoogle } from 'react-icons/fc';
import { BsQrCodeScan } from 'react-icons/bs';
import { FaPinterest } from 'react-icons/fa';
import { FiEye } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function PinterestLogin({ onSignUpClick, onLogin }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen w-full bg-[#f0f0f0] md:bg-black/40 flex items-center justify-center p-4 relative font-sans"
    >
      {/* Background decoration to simulate pins randomly behind modal */}
      <div className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-10 left-10 w-40 h-64 bg-gray-100/10 rounded-3xl opacity-50 blur-sm"></div>
        <div className="absolute top-40 right-20 w-48 h-72 bg-gray-100/10 rounded-3xl opacity-50 blur-sm"></div>
        <div className="absolute bottom-10 left-1/4 w-32 h-40 bg-gray-100/10 rounded-3xl opacity-60 blur-sm"></div>
      </div>

      <motion.div 
        initial={{ scale: 0.95, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.4, type: "spring", bounce: 0.3 }}
        className="bg-white rounded-[32px] shadow-2xl w-full max-w-[484px] p-6 sm:p-10 flex flex-col items-center relative z-10"
      >
        <div className="text-[#E60023] mb-5">
          <FaPinterest size={45} />
        </div>
        
        <h1 className="text-[32px] font-semibold text-[#111] mb-8 tracking-tight text-center">
          Log in to see more
        </h1>

        <form onSubmit={onLogin} className="w-full flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[14px] text-[#111] ml-1">Email address</label>
            <input 
              type="email" 
              placeholder="Email" 
              className="w-full px-4 py-3.5 rounded-2xl border-2 border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all text-[16px] text-black"
            />
          </div>

          <div className="flex flex-col gap-1.5 mt-2">
            <label className="text-[14px] text-[#111] ml-1">Password</label>
            <div className="relative border-2 border-gray-300 rounded-2xl focus-within:border-gray-400 focus-within:ring-4 focus-within:ring-gray-100 transition-all">
              <input 
                type="password" 
                placeholder="Password" 
                className="w-full px-4 py-3.5 bg-transparent border-none focus:outline-none focus:ring-0 text-[16px] pr-12 text-black"
              />
              <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 transition-colors">
                <FiEye size={20} />
              </button>
            </div>
          </div>

          <div className="w-full mt-1 mb-2">
            <a href="#" className="text-[14px] font-semibold text-[#0066c8] hover:underline hover:text-blue-800 ml-1">
              Forgotten your password?
            </a>
          </div>

          <button type="submit" className="w-full bg-[#E60023] hover:bg-[#ad081b] text-white py-3.5 rounded-full font-semibold text-[16px] transition-colors">
            Log in
          </button>
        </form>

        <div className="flex items-center w-full my-6 font-bold text-[#111] text-[12px]">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-4 tracking-wide">OR</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        <div className="w-full flex flex-col gap-3">
          <button className="w-full py-3.5 rounded-full border-2 border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-3 font-semibold text-[16px] text-[#111] transition-colors">
            <FcGoogle size={24} />
            Continue with Google
          </button>
          
          <button className="w-full py-3.5 rounded-full border-2 border-gray-300 hover:bg-gray-50 flex items-center justify-center gap-3 font-semibold text-[16px] text-[#111] transition-colors">
            <BsQrCodeScan size={20} />
            Use QR code
          </button>
        </div>

        <div className="mt-8 flex flex-col items-center text-[12px] text-[#111] gap-1 text-center">
          <p>Facebook login is no longer available</p>
          <a href="#" className="font-bold hover:underline mb-2">Update login method</a>
          
          <p className="mt-2 text-[14px]">
            Not on Pinterest yet? <button onClick={onSignUpClick} className="font-bold hover:underline py-1">Sign up</button>
          </p>
          
          <p className="mt-2 text-[14px]">
            Are you a business? <a href="#" className="font-bold hover:underline">Get started here!</a>
          </p>
        </div>

        <div className="mt-6 text-center text-[11px] text-gray-500 leading-[1.6] px-2 sm:px-4">
          By continuing, you agree to Pinterest's <a href="#" className="font-bold hover:underline text-gray-700">Terms of Service</a> and acknowledge that you've read our <a href="#" className="font-bold hover:underline text-gray-700">Privacy Policy</a>. <a href="#" className="font-bold hover:underline text-gray-700">Notice at collection</a>.
        </div>
      </motion.div>
    </motion.div>
  );
}

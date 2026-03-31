import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const cards = [
  { id: 0, color: "bg-yellow-400/80 backdrop-blur-xl border border-yellow-200/50", text: "Building trust in blockchain technology", textColor: "text-black" },
  { id: 1, color: "bg-purple-500/80 backdrop-blur-xl border border-purple-300/50", text: "Own your power", textColor: "text-white" },
  { id: 2, color: "bg-indigo-500/80 backdrop-blur-xl border border-indigo-300/50", text: "Next-gen routing architecture", textColor: "text-white" },
  { id: 3, color: "bg-pink-400/80 backdrop-blur-xl border border-pink-200/50", text: "Total Care. Total Different.", textColor: "text-black" }
];

export default function AnimatedOrbitCards() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    // 8 seconds full loop, 4 cards = 2000ms per card sequence
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev > 0 ? prev - 1 : 3));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[600px] flex items-center justify-center bg-[#0D0D12] overflow-hidden rounded-[40px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/[0.05]">
      {/* Subtle modern background grid */}
      <div 
        className="absolute inset-0 opacity-[0.1]" 
        style={{ 
          backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }} 
      />
      
      {/* Glowing ambient center light */}
      <div className="absolute w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Orbit Container */}
      <motion.div 
        className="relative flex items-center justify-center z-10"
        style={{ width: 0, height: 0 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      >
        {cards.map((card, index) => {
          // Calculate precise positions along the 180px radius circle
          const angle = (index * 90) * (Math.PI / 180);
          const radius = 180; 
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          
          const isActive = index === activeIndex;

          return (
            <motion.div
              key={card.id}
              className="absolute"
              initial={{ x, y, marginLeft: -90, marginTop: -90 }}
            >
              {/* Anti-rotation so the cards remain strictly upright */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="w-[180px] h-[180px] flex items-center justify-center"
              >
                <div 
                  className={`w-full h-full rounded-[28px] p-6 flex flex-col items-center justify-center text-center shadow-2xl transition-all duration-700 ease-in-out
                    ${card.color} ${card.textColor}
                    ${isActive ? 'scale-[1.15] opacity-100 shadow-[0_0_50px_rgba(255,255,255,0.2)] z-30 brightness-110 blur-none' : 'scale-[0.85] opacity-40 blur-[4px] z-10 brightness-75'}
                  `}
                >
                  <h3 className="font-bold text-[1.1rem] leading-tight tracking-tight">
                    {card.text}
                  </h3>
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}

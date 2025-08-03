"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { useState, useEffect } from "react";

interface ScrollProgressProps {
  scrollProgress: MotionValue<number>;
  onSkip: () => void;
}

export default function ScrollProgress({ scrollProgress, onSkip }: ScrollProgressProps) {
  const [showSkipButton, setShowSkipButton] = useState(false);
  const [currentPhase, setCurrentPhase] = useState("");
  
  const progressPercentage = useTransform(scrollProgress, [0, 1], [0, 100]);
  
  // Phase tracking
  useEffect(() => {
    const unsubscribe = scrollProgress.on("change", (value) => {
      // Update phase based on scroll position
      if (value < 0.25) {
        setCurrentPhase("시작");
      } else if (value < 0.45) {
        setCurrentPhase("문제 인식");
      } else if (value < 0.5) {
        setCurrentPhase("압도감");
      } else if (value < 0.65) {
        setCurrentPhase("AI 품질 검사");
      } else if (value < 0.8) {
        setCurrentPhase("중복 제거");
      } else if (value < 0.9) {
        setCurrentPhase("최종 큐레이션");
      } else {
        setCurrentPhase("완료");
      }
    });
    
    return () => unsubscribe();
  }, [scrollProgress]);
  
  // Show skip button after 3 seconds on mobile, 5 on desktop
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const timer = setTimeout(() => setShowSkipButton(true), isMobile ? 3000 : 5000);
    return () => clearTimeout(timer);
  }, []);
  
  return (
    <>
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 z-50 h-1 bg-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <motion.div 
          className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
          style={{ width: useTransform(progressPercentage, v => `${v}%`) }}
        />
        
        {/* Phase Label - Hidden on mobile for cleaner look */}
        <div className="hidden md:block absolute top-2 left-1/2 -translate-x-1/2 text-white/60 text-sm">
          {currentPhase}
        </div>
      </motion.div>
      
      {/* Skip Button - Mobile optimized */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ 
          opacity: showSkipButton ? 1 : 0,
          y: showSkipButton ? 0 : 20
        }}
        transition={{ duration: 0.3 }}
        onClick={onSkip}
        className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 
                   px-3 py-1.5 md:px-4 md:py-2 
                   bg-white/10 backdrop-blur-sm
                   border border-white/20 rounded-full text-white/80 text-xs md:text-sm
                   hover:bg-white/20 hover:text-white transition-all duration-200
                   flex items-center gap-2"
      >
        <span>스킵</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.button>
    </>
  );
}
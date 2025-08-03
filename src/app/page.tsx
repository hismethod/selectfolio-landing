"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HeroSection from "@/components/sections/HeroSection";
import InteractivePhotoDemo from "@/components/InteractivePhotoDemo";
import BeforeAfterShowcase from "@/components/BeforeAfterShowcase";
import ValuePropositionSection from "@/components/sections/ValuePropositionSection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  
  const steps = [
    { id: "hero", label: "시작" },
    { id: "problem", label: "문제 체험" },
    { id: "solution", label: "AI 솔루션" },
    { id: "value", label: "가치 제안" },
    { id: "cta", label: "신청하기" }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Step Indicator */}
      <div className="fixed top-8 left-1/2 -translate-x-1/2 z-50 flex gap-2">
        {steps.map((step, index) => (
          <button
            key={step.id}
            onClick={() => setCurrentStep(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentStep 
                ? "w-8 bg-white" 
                : index < currentStep 
                ? "bg-white/60" 
                : "bg-white/20"
            }`}
            aria-label={step.label}
          />
        ))}
      </div>

      {/* Navigation Buttons */}
      <AnimatePresence>
        {currentStep > 0 && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            onClick={handlePrevious}
            className="fixed left-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full
                     bg-white/10 backdrop-blur-sm border border-white/20
                     hover:bg-white/20 transition-all duration-200"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
        )}
        
        {currentStep < steps.length - 1 && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onClick={handleNext}
            className="fixed right-8 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full
                     bg-white/10 backdrop-blur-sm border border-white/20
                     hover:bg-white/20 transition-all duration-200
                     animate-pulse"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Content Sections */}
      <AnimatePresence mode="wait">
        {currentStep === 0 && (
          <motion.div
            key="hero"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center justify-center"
          >
            <div className="text-center max-w-4xl px-6">
              <motion.h1 
                className="text-5xl md:text-7xl font-bold mb-6"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                결혼식 사진 정리,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  AI가 5분만에
                </span>
              </motion.h1>
              <motion.p 
                className="text-xl md:text-2xl text-gray-300 mb-8"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                1,200장 중 최고의 순간 47장만 엄선
              </motion.p>
              <motion.button
                onClick={handleNext}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 
                         rounded-full text-lg font-medium hover:scale-105 
                         transition-transform duration-200"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                직접 체험해보기
              </motion.button>
            </div>
          </motion.div>
        )}

        {currentStep === 1 && (
          <motion.div
            key="problem"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen"
          >
            <InteractivePhotoDemo onComplete={handleNext} />
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div
            key="solution"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen"
          >
            <BeforeAfterShowcase onComplete={handleNext} />
          </motion.div>
        )}

        {currentStep === 3 && (
          <motion.div
            key="value"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center"
          >
            <ValuePropositionSection />
            <motion.button
              onClick={handleNext}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 
                       px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 
                       rounded-full text-lg font-medium hover:scale-105 
                       transition-transform duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              대기 리스트 신청하기
            </motion.button>
          </motion.div>
        )}

        {currentStep === 4 && (
          <motion.div
            key="cta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen flex items-center"
          >
            <CTASection />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import InteractivePhotoDemo from "@/components/InteractivePhotoDemo";
import BeforeAfterShowcase from "@/components/BeforeAfterShowcase";
import ValuePropositionSection from "@/components/sections/ValuePropositionSection";
import CTASection from "@/components/sections/CTASection";
import { ANIMATION_DURATIONS } from "@/constants/animation";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSection, setCurrentSection] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  // Track current section based on scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (value) => {
      const section = Math.floor(value * 5); // 5 sections
      setCurrentSection(Math.min(section, 4));
    });
    
    return () => unsubscribe();
  }, [scrollYProgress]);
  
  // Optional: Allow keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === " ") {
        e.preventDefault();
        window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        window.scrollBy({ top: -window.innerHeight, behavior: "smooth" });
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);
  
  return (
    <div ref={containerRef} className="relative bg-black text-white">
      
      {/* Section Dots */}
      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-4 md:flex hidden">
        {[0, 1, 2, 3, 4].map((index) => (
          <button
            key={index}
            onClick={() => {
              const target = window.innerHeight * index;
              window.scrollTo({ top: target, behavior: "smooth" });
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSection
                ? "bg-white scale-125"
                : "bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to section ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Section 1: Hero */}
      <section className="relative min-h-screen flex items-center justify-center">
        <div className="text-center max-w-5xl px-6">
          <motion.h1 
            className="text-5xl md:text-7xl font-bold mb-6"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: ANIMATION_DURATIONS.FADE_IN_SLOW }}
          >
            결혼식 사진 정리,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              AI가 5분만에
            </span>
          </motion.h1>
          
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 mb-8"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: ANIMATION_DURATIONS.FADE_IN_SLOW }}
          >
            1,200장 중 최고의 순간 10장만 엄선
          </motion.p>
          
          <motion.div
            className="flex flex-col gap-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <a href="#cta-section" 
               className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium rounded-xl transition-all transform hover:scale-[1.02] mx-auto">
              사전 신청하기
            </a>
            
            <div className="text-sm text-gray-500">
              <p>아래로 스크롤하여 체험해보세요</p>
              <motion.div
                className="mt-4"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="mx-auto">
                  <path d="M12 5v14M5 12l7 7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Section 2: Interactive Problem Demo */}
      <section className="relative">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: ANIMATION_DURATIONS.FADE_IN_FAST }}
          className="h-full"
        >
          <InteractivePhotoDemo />
        </motion.div>
      </section>
      
      {/* Section 3: AI Solution Showcase */}
      <section id="ai-solution-section" className="relative min-h-screen py-20">
        <BeforeAfterShowcase />
      </section>
      
      {/* Section 4: Value Proposition */}
      <section className="relative min-h-screen flex items-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: ANIMATION_DURATIONS.FADE_IN_FAST }}
          className="w-full"
        >
          <ValuePropositionSection />
        </motion.div>
      </section>
      
      {/* Section 5: CTA */}
      <section id="cta-section" className="relative min-h-screen flex items-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: ANIMATION_DURATIONS.FADE_IN_FAST }}
          className="w-full"
        >
          <CTASection />
        </motion.div>
      </section>
    </div>
  );
}
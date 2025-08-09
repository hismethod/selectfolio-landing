"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import SaaSDemo from "@/components/SaaSDemo";
import CinematicPhotoFlow from "@/components/CinematicPhotoFlow";
import PainPointsSection from "@/components/sections/PainPointsSection";
import ValuePropositionSection from "@/components/sections/ValuePropositionSection";
import CTASection from "@/components/sections/CTASection";
import { ANIMATION_DURATIONS } from "@/constants/animation";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const saasRef = useRef<HTMLElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showScrollHint, setShowScrollHint] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Track current section based on scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (value) => {
      // Hide scroll hint after first scroll
      if (value > 0.02 && showScrollHint) {
        setShowScrollHint(false);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress, showScrollHint]);

  // Initial loading animation
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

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

  // Progress bar opacity based on scroll
  const progressOpacity = useTransform(scrollYProgress, [0, 0.02], [0, 1]);

  return (
    <>
      {/* Loading overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div className="fixed inset-0 z-[100] bg-black flex items-center justify-center" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <motion.div className="text-white" animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 6v6l4 2" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div ref={containerRef} className="relative bg-black text-white">
        {/* Progress bar */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-pink-600 z-[60] origin-left"
          style={{
            scaleX: scrollYProgress,
            opacity: progressOpacity,
          }}
        />

        {/* Section Dots with labels - Removed as SaaS demo has its own navigation */}

        {/* Section 1, 2 & 3: Hero + CinematicPhotoFlow + SaaS Demo */}
        <section ref={saasRef} className="relative h-[900vh]">
          <div className="sticky top-0 h-screen overflow-hidden">
            {/* Hero content that fades as scroll progresses */}
            <motion.div 
              className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
              style={{
                opacity: useTransform(scrollYProgress, [0, 0.02, 0.04], [1, 0.5, 0]),
              }}
            >
              {/* Animated background gradient - darker and more subtle */}
              <motion.div
                className="absolute inset-0 opacity-20"
                animate={{
                  background: [
                    "radial-gradient(circle at 20% 50%, #7c3aed 0%, transparent 70%)",
                    "radial-gradient(circle at 80% 50%, #ec4899 0%, transparent 70%)",
                    "radial-gradient(circle at 20% 50%, #7c3aed 0%, transparent 70%)",
                  ],
                }}
                transition={{ duration: 10, repeat: Infinity }}
              />

              <div className="text-center max-w-5xl px-6 relative">
                <motion.h1
                  className="text-5xl md:text-7xl font-bold mb-6"
                  initial={{ y: 30, opacity: 0, scale: 0.95 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{
                    duration: ANIMATION_DURATIONS.FADE_IN_SLOW,
                    type: "spring",
                    stiffness: 100,
                  }}
                  style={{
                    y: useTransform(scrollYProgress, [0, 0.1], [0, -300]),
                  }}
                >
                  혹시 이런 서비스가 있다면
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">어떠실까요?</span>
                </motion.h1>

                <motion.p
                  className="text-xl md:text-2xl text-gray-300 mb-8"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: ANIMATION_DURATIONS.FADE_IN_SLOW }}
                  style={{
                    y: useTransform(scrollYProgress, [0, 0.1], [0, -300]),
                  }}
                >
                  베스트컷만 골라 스튜디오로 보내세요
                </motion.p>

                <motion.div 
                  className="flex flex-col gap-4 pointer-events-auto" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ delay: 0.4 }}
                  style={{
                    opacity: useTransform(scrollYProgress, [0, 0.02, 0.04], [1, 0.3, 0]),
                    y: useTransform(scrollYProgress, [0, 0.1], [0, -300]),
                  }}>
                  <motion.a
                    href="#cta-section"
                    className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium rounded-xl transition-all transform hover:scale-[1.02] mx-auto shadow-lg shadow-purple-600/30 hover:shadow-xl hover:shadow-purple-600/40"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="mr-2">사전 신청하기</span>
                    <motion.svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </motion.svg>
                  </motion.a>

                  <AnimatePresence>
                    {showScrollHint && (
                      <motion.div className="text-sm text-gray-400" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 0.5 }}>
                        <p className="mb-2">아래로 스크롤하여 체험해보세요</p>
                        <motion.div className="mt-4 inline-block" animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
                          <div className="relative">
                            <motion.div
                              className="absolute inset-0 bg-white/20 rounded-full blur-xl"
                              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                              transition={{ repeat: Infinity, duration: 1.8 }}
                            />
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="mx-auto relative">
                              <path d="M12 5v14M5 12l7 7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                        </motion.div>
                        <p className="text-xs text-gray-600 mt-2">또는 Space/↓ 키를 누르세요</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            </motion.div>

            {/* CinematicPhotoFlow - appears after Hero, transitions to SaaS Demo */}
            <motion.div
              className="absolute inset-0 z-10"
              style={{
                opacity: useTransform(scrollYProgress, 
                  [0.02, 0.04, 0.18, 0.22], 
                  [0, 1, 1, 0]
                ),
                pointerEvents: "none"
              }}
            >
              <CinematicPhotoFlow 
                scrollProgress={useTransform(scrollYProgress, [0.04, 0.22], [0, 1])}
              />
            </motion.div>

            {/* SaaS Demo that appears after photo flow completes */}
            <motion.div
              style={{
                opacity: useTransform(scrollYProgress, 
                  [0.18, 0.22, 0.24], 
                  [0, 0, 1]
                ),
              }}
            >
              <SaaSDemo
                scrollProgress={
                  useTransform(scrollYProgress, [0.22, 1], [0, 1])
                }
              />
            </motion.div>
          </div>
        </section>

        {/* Section 3: Pain Points */}
        <section className="relative">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: ANIMATION_DURATIONS.FADE_IN_FAST }}
            className="w-full"
          >
            <PainPointsSection />
          </motion.div>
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
    </>
  );
}

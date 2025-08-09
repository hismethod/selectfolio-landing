"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import WaitlistForm from "@/components/WaitlistForm";
import { ANIMATION_DURATIONS } from "@/constants/animation";
import { LAYOUT, PRICING } from "@/constants/layout";

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  // Track mouse for interactive background
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = sectionRef.current?.getBoundingClientRect();
      if (rect) {
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height
        });
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  return (
    <section 
      ref={sectionRef}
      className={`relative ${LAYOUT.SECTION_HEIGHTS.CTA} flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden`}>
      {/* Interactive background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute w-full h-full bg-gradient-to-br from-purple-600/10 to-transparent rounded-full blur-3xl"
          animate={{
            x: mousePosition.x * 100 - 50,
            y: mousePosition.y * 100 - 50,
          }}
          transition={{ type: "spring", damping: 30, stiffness: 200 }}
          style={{
            width: "150%",
            height: "150%",
            left: "-25%",
            top: "-25%"
          }}
        />
        <motion.div 
          className="absolute w-full h-full bg-gradient-to-tl from-pink-600/10 to-transparent rounded-full blur-3xl"
          animate={{
            x: -mousePosition.x * 100 + 50,
            y: -mousePosition.y * 100 + 50,
          }}
          transition={{ type: "spring", damping: 30, stiffness: 200 }}
          style={{
            width: "150%",
            height: "150%",
            right: "-25%",
            bottom: "-25%"
          }}
        />
        
        {/* Floating particles */}
        {[...Array(15)].map((_, i) => {
          // Use deterministic values based on index
          const startX = ((i * 37) % 100) + "%";
          const startY = ((i * 53) % 100) + "%";
          const duration = 10 + (i % 10);
          const delay = (i % 5);
          
          return (
            <motion.div
              key={`cta-particle-${i}`}
              className="absolute w-1 h-1 bg-white/20 rounded-full"
              initial={{ 
                x: startX,
                y: startY,
                opacity: 0
              }}
              animate={{
                y: [
                  startY,
                  `${((i * 71) % 100)}%`,
                  `${((i * 97) % 100)}%`,
                  startY
                ],
                x: [
                  startX,
                  `${((i * 83) % 100)}%`,
                  `${((i * 61) % 100)}%`,
                  startX
                ],
                opacity: [0, 0.5, 0.5, 0]
              }}
              transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "easeInOut"
              }}
            />
          );
        })}
      </div>
      
      <motion.div 
        className={`relative text-center ${LAYOUT.SPACING.MAX_WIDTH_NARROW} mx-auto ${LAYOUT.SPACING.SECTION_PADDING}`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: ANIMATION_DURATIONS.FADE_IN_SLOW }}
        viewport={{ once: true }}
      >
        <motion.h2 
          className={`${LAYOUT.TEXT_SIZES.SECTION_SUBTITLE} font-bold mb-6`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            더 이상 고민하지 마세요
          </motion.span>
          <br />
          <motion.span 
            className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 inline-block"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
          >
            AI가 완벽하게 해결해드립니다
          </motion.span>
        </motion.h2>
        
        <motion.p 
          className={`${LAYOUT.TEXT_SIZES.BODY} text-gray-300 mb-8`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <motion.span
            className="inline-block"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            수천 장의 사진에서 최고의 순간만 골라내는 일,
          </motion.span>
          <br />
          더 이상 고민하지 마세요.
        </motion.p>
        
        {/* Trust indicators */}
        <motion.div 
          className="flex justify-center gap-8 mb-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div className="text-center">
            <motion.div 
              className="text-2xl font-bold text-white"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              100+
            </motion.div>
            <div className="text-xs text-gray-400">사전 신청자</div>
          </div>
          <div className="text-center">
            <motion.div 
              className="text-2xl font-bold text-white"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              5분
            </motion.div>
            <div className="text-xs text-gray-400">평균 완성 시간</div>
          </div>
          <div className="text-center">
            <motion.div 
              className="text-2xl font-bold text-white"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >
              99%
            </motion.div>
            <div className="text-xs text-gray-400">만족도</div>
          </div>
        </motion.div>
        
        <motion.div 
          className={`${LAYOUT.SPACING.MAX_WIDTH_FORM} mx-auto`}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1, type: "spring", stiffness: 100 }}
        >
          <WaitlistForm />
        </motion.div>
        
        {/* Urgency indicator */}
        <motion.div
          className="mt-6 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
        >
          <motion.p 
            className="text-sm text-orange-400"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🔥 선착순 100명 한정 특별 혜택
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  );
}
"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ANIMATION_DURATIONS } from "@/constants/animation";
import { LAYOUT, PRICING } from "@/constants/layout";

export default function ValuePropositionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredBenefit, setHoveredBenefit] = useState<number | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const benefits = [
    {
      icon: "💰",
      title: "90% 비용 절감",
      description: "스튜디오 셀렉션 대비 10분의 1 가격"
    },
    {
      icon: "⏰",
      title: "99.5% 시간 절약",
      description: "일주일 작업을 단 5분만에 완성"
    },
    {
      icon: "🎯",
      title: "스마트한 선별",
      description: "흐린 사진과 중복 자동 제거"
    },
    {
      icon: "✅",
      title: "최종 선택은 여러분이",
      description: "추천된 사진 중에서 마음에 드는 것만 선택"
    }
  ];
  
  return (
    <section 
      ref={sectionRef}
      className={`relative ${LAYOUT.SECTION_HEIGHTS.VALUE_PROP} flex items-center justify-center bg-gradient-to-b from-gray-900 to-black overflow-hidden`}>
      
      {/* Animated background elements */}
      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          background: useTransform(
            scrollYProgress,
            [0, 1],
            [
              "radial-gradient(circle at 0% 0%, purple 0%, transparent 50%)",
              "radial-gradient(circle at 100% 100%, blue 0%, transparent 50%)"
            ]
          )
        }}
      />
      <motion.div 
        className={`${LAYOUT.SPACING.MAX_WIDTH_CONTENT} mx-auto ${LAYOUT.SPACING.SECTION_PADDING}`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: ANIMATION_DURATIONS.FADE_IN_SLOW }}
        viewport={{ once: true }}
      >
        <motion.h2 
          className={`${LAYOUT.TEXT_SIZES.SECTION_TITLE} font-light text-white mb-4 text-center`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          스튜디오에 보내기 전에{" "}
          <span className={`text-transparent bg-clip-text bg-gradient-to-r ${LAYOUT.COLORS.GRADIENT_PRIMARY} font-normal inline-block`}>
            알아두면 좋은 것
          </span>
        </motion.h2>
        
        <motion.p 
          className={`${LAYOUT.TEXT_SIZES.BODY_LARGE} text-gray-300 mb-12 text-center`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          시간과 비용, 둘 다 아낄 수 있는 방법이 있습니다
        </motion.p>
        
        {/* Benefits Grid with enhanced interactions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-purple-400/50 transition-all overflow-hidden group cursor-pointer"
              initial={{ opacity: 0, y: 30, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                scale: 1.05,
                y: -5,
                transition: { duration: 0.2 }
              }}
              onHoverStart={() => setHoveredBenefit(index)}
              onHoverEnd={() => setHoveredBenefit(null)}
            >
              {/* Glow effect on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />
              
              {/* Icon with animation */}
              <motion.div 
                className="text-4xl mb-4 relative z-10"
                animate={{
                  rotate: hoveredBenefit === index ? [0, -10, 10, -10, 0] : 0,
                  scale: hoveredBenefit === index ? 1.2 : 1
                }}
                transition={{ duration: 0.5 }}
              >
                {benefit.icon}
              </motion.div>
              
              {/* Title with underline animation */}
              <div className="relative z-10">
                <h3 className="text-xl font-medium text-white mb-2">
                  {benefit.title}
                </h3>
                <motion.div
                  className="h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: hoveredBenefit === index ? "100%" : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              
              <p className="text-sm text-gray-400 mt-2 relative z-10">
                {benefit.description}
              </p>
              
              {/* Floating particles on hover */}
              {hoveredBenefit === index && (
                <>
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={`particle-${i}`}
                      className="absolute w-1 h-1 bg-purple-400 rounded-full"
                      initial={{ 
                        x: 30 + (i * 20),
                        y: 100,
                        opacity: 0
                      }}
                      animate={{
                        y: -20,
                        opacity: [0, 1, 0]
                      }}
                      transition={{
                        duration: 1.5,
                        delay: i * 0.2,
                        repeat: Infinity
                      }}
                    />
                  ))}
                </>
              )}
            </motion.div>
          ))}
        </div>
        
        {/* Enhanced Price Comparison with animation */}
        <motion.div 
          className="relative bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-2xl p-8 border border-white/10 overflow-hidden"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.02 }}
        >
          {/* Animated background gradient */}
          <motion.div
            className="absolute inset-0 opacity-30"
            animate={{
              background: [
                "linear-gradient(45deg, transparent 30%, rgba(147, 51, 234, 0.3) 50%, transparent 70%)",
                "linear-gradient(45deg, transparent 30%, rgba(59, 130, 246, 0.3) 50%, transparent 70%)",
                "linear-gradient(45deg, transparent 30%, rgba(147, 51, 234, 0.3) 50%, transparent 70%)"
              ],
              x: ["-100%", "100%", "-100%"]
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center relative z-10">
            {/* Studio price with fade effect */}
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <p className="text-sm text-gray-400 mb-2">일반 스튜디오</p>
              <motion.div 
                className="text-4xl font-bold text-gray-400 line-through"
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {PRICING.STUDIO_ORIGINAL}
              </motion.div>
              <p className="text-xs text-gray-500 mt-1">
                <motion.span
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                >
                  + 일주일 대기
                </motion.span>
              </p>
            </motion.div>
            
            {/* Animated arrow with glow */}
            <motion.div 
              className="relative"
              animate={{ x: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <motion.div
                className="absolute inset-0 bg-purple-400 blur-xl opacity-50"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
              <span className="text-3xl text-purple-400 relative">→</span>
            </motion.div>
            
            {/* AI price with emphasis */}
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              <p className="text-sm text-purple-400 mb-2 font-semibold">자동 선별 서비스</p>
              <motion.div 
                className={`text-4xl font-bold ${LAYOUT.COLORS.TEXT_PURPLE} relative`}
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {PRICING.AI_CURATION}
                <motion.div
                  className="absolute -inset-2 bg-purple-400/20 rounded-lg blur-md"
                  animate={{ opacity: [0, 0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <motion.p 
                className="text-xs text-purple-300 mt-1 font-medium"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                5분 즉시 완성
              </motion.p>
            </motion.div>
          </div>
          
          {/* Savings badge */}
          <motion.div
            className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg"
            initial={{ y: -20, opacity: 0, rotate: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            animate={{ rotate: [-2, 2, -2] }}
            transition={{ 
              y: { delay: 1, type: "spring", stiffness: 200 },
              opacity: { delay: 1, type: "spring", stiffness: 200 },
              rotate: { duration: 2, repeat: Infinity, delay: 1 }
            }}
          >
            90% 절약!
          </motion.div>
        </motion.div>
        
        {/* Simple hint */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2 }}
        >
          <motion.p 
            className="text-gray-400 text-sm"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            수천 장 중 베스트컷을 먼저 추려드리면
          </motion.p>
          <motion.p 
            className="text-white font-medium mt-2"
            initial={{ y: 10, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1.4 }}
          >
            그 중에서 원하는 것만 고르시면 됩니다
          </motion.p>
        </motion.div>
      </motion.div>
    </section>
  );
}
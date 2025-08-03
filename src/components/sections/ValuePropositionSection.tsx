"use client";

import { motion } from "framer-motion";
import { ANIMATION_DURATIONS } from "@/constants/animation";
import { LAYOUT, PRICING } from "@/constants/layout";

export default function ValuePropositionSection() {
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
      icon: "✨",
      title: "프리미엄 품질",
      description: "AI가 선별한 최고의 순간들"
    },
    {
      icon: "🎯",
      title: "정확한 큐레이션",
      description: "중복 제거, 품질 검사, 감정 분석"
    }
  ];
  
  return (
    <section className={`relative ${LAYOUT.SECTION_HEIGHTS.VALUE_PROP} flex items-center justify-center bg-gradient-to-b from-gray-900 to-black`}>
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
          왜 <span className={`text-transparent bg-clip-text bg-gradient-to-r ${LAYOUT.COLORS.GRADIENT_PRIMARY} font-normal`}>SelectFolio AI</span>인가요?
        </motion.h2>
        
        <motion.p 
          className={`${LAYOUT.TEXT_SIZES.BODY_LARGE} text-gray-300 mb-12 text-center`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          기존 서비스와는 차원이 다른 가치를 경험하세요
        </motion.p>
        
        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="text-4xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-medium text-white mb-2">{benefit.title}</h3>
              <p className="text-sm text-gray-400">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
        
        {/* Price Comparison */}
        <motion.div 
          className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-2xl p-8 border border-white/10"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            <div className="text-center">
              <p className="text-sm text-gray-400 mb-2">일반 스튜디오</p>
              <div className="text-4xl font-bold text-gray-400 line-through">{PRICING.STUDIO_ORIGINAL}</div>
              <p className="text-xs text-gray-500 mt-1">+ 일주일 대기</p>
            </div>
            <motion.div 
              className="text-3xl text-gray-400"
              animate={{ x: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              →
            </motion.div>
            <div className="text-center">
              <p className="text-sm text-purple-400 mb-2">SelectFolio AI</p>
              <div className={`text-4xl font-bold ${LAYOUT.COLORS.TEXT_PURPLE}`}>{PRICING.AI_CURATION}</div>
              <p className="text-xs text-purple-300 mt-1">5분 즉시 완성</p>
            </div>
            <div className="md:ml-8 mt-4 md:mt-0">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                사전신청 50% 할인 중
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
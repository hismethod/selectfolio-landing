"use client";

import { motion } from "framer-motion";
import WaitlistForm from "@/components/WaitlistForm";
import { ANIMATION_DURATIONS } from "@/constants/animation";
import { LAYOUT, PRICING } from "@/constants/layout";

export default function CTASection() {
  return (
    <section className={`relative ${LAYOUT.SECTION_HEIGHTS.CTA} flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black`}>
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-600/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-pink-600/10 to-transparent rounded-full blur-3xl" />
      </div>
      
      <motion.div 
        className={`relative text-center ${LAYOUT.SPACING.MAX_WIDTH_NARROW} mx-auto ${LAYOUT.SPACING.SECTION_PADDING}`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: ANIMATION_DURATIONS.FADE_IN_SLOW }}
        viewport={{ once: true }}
      >
        {/* Limited time badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-full border border-white/20 mb-6"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <span className="text-sm text-gray-300">🎉 한정 특가</span>
          <span className="text-sm text-yellow-400 font-medium">50% 할인 (~12월 31일)</span>
        </motion.div>
        
        <h2 className={`${LAYOUT.TEXT_SIZES.SECTION_SUBTITLE} font-bold mb-6`}>
          더 이상 고민하지 마세요<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            AI가 완벽하게 해결해드립니다
          </span>
        </h2>
        
        <p className={`${LAYOUT.TEXT_SIZES.BODY} text-gray-300 mb-8`}>
          <span className="text-white font-medium">✅ 1,247장 → 47장</span> 베스트 사진 엄선<br />
          <span className="text-white font-medium">✅ 단 5분</span>으로 모든 작업 완료<br />
          <span className="text-white font-medium">✅ 전문가 품질</span> 보장
        </p>
        
        {/* Trust indicators */}
        <div className="flex items-center justify-center gap-6 mb-8 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>안전한 결제</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
            </svg>
            <span>즉시 확인 메일</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 1.414L10.586 9.5H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
            </svg>
            <span>언제든 취소 가능</span>
          </div>
        </div>
        
        <div className={`${LAYOUT.SPACING.MAX_WIDTH_FORM} mx-auto`}>
          <WaitlistForm />
        </div>
        
        {/* Social proof */}
        <motion.p 
          className={`${LAYOUT.TEXT_SIZES.CAPTION} text-gray-500 mt-8`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          🔥 현재 <span className="text-white font-medium">127명</span>이 대기 중입니다
        </motion.p>
      </motion.div>
    </section>
  );
}
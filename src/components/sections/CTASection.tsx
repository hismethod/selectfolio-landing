"use client";

import { motion } from "framer-motion";
import WaitlistForm from "@/components/WaitlistForm";
import { ANIMATION_DURATIONS } from "@/constants/animation";
import { LAYOUT, PRICING } from "@/constants/layout";

export default function CTASection() {
  return (
    <section className={`relative ${LAYOUT.SECTION_HEIGHTS.CTA} flex items-center justify-center bg-gradient-to-b from-black to-gray-900`}>
      <motion.div 
        className={`text-center ${LAYOUT.SPACING.MAX_WIDTH_NARROW} mx-auto ${LAYOUT.SPACING.SECTION_PADDING}`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: ANIMATION_DURATIONS.FADE_IN_SLOW }}
        viewport={{ once: true }}
      >
        <h2 className={`${LAYOUT.TEXT_SIZES.SECTION_SUBTITLE} font-light mb-6`}>
          소중한 순간을 고르는 시간,<br />
          <span className="font-normal">이제는 AI에게 맡기세요.</span>
        </h2>
        <p className={`${LAYOUT.TEXT_SIZES.BODY} text-gray-400 mb-4`}>
          2024년 12월 정식 출시 예정<br />
          프리미엄 웨딩 스튜디오들이 선택한<br />
          AI 큐레이션 기술을 경험하세요.
        </p>
        <p className={`${LAYOUT.TEXT_SIZES.CAPTION} text-gray-500 mb-12`}>
          사전 신청자 한정 {PRICING.DISCOUNT_PERCENTAGE} 할인 혜택
        </p>
        
        <div className={`${LAYOUT.SPACING.MAX_WIDTH_FORM} mx-auto`}>
          <WaitlistForm />
        </div>
      </motion.div>
    </section>
  );
}
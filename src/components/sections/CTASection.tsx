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
        <h2 className={`${LAYOUT.TEXT_SIZES.SECTION_SUBTITLE} font-bold mb-6`}>
          더 이상 고민하지 마세요<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            AI가 완벽하게 해결해드립니다
          </span>
        </h2>
        
        <p className={`${LAYOUT.TEXT_SIZES.BODY} text-gray-300 mb-8`}>
          수천 장의 사진에서 최고의 순간만 골라내는 일,<br />
          더 이상 고민하지 마세요.
        </p>
        
        <div className={`${LAYOUT.SPACING.MAX_WIDTH_FORM} mx-auto`}>
          <WaitlistForm />
        </div>
      </motion.div>
    </section>
  );
}
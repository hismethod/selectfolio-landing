"use client";

import { motion } from "framer-motion";
import { ANIMATION_DURATIONS } from "@/constants/animation";
import { LAYOUT, PRICING } from "@/constants/layout";

export default function ValuePropositionSection() {
  return (
    <section className={`relative ${LAYOUT.SECTION_HEIGHTS.VALUE_PROP} flex items-center justify-center bg-gradient-to-b from-black to-gray-900`}>
      <motion.div 
        className={`text-center ${LAYOUT.SPACING.MAX_WIDTH_CONTENT} mx-auto ${LAYOUT.SPACING.SECTION_PADDING}`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: ANIMATION_DURATIONS.FADE_IN_SLOW }}
        viewport={{ once: true }}
      >
        <h2 className={`${LAYOUT.TEXT_SIZES.SECTION_TITLE} font-light text-white mb-8`}>
          스튜디오 셀렉션 서비스,<br />
          <span className={`text-transparent bg-clip-text bg-gradient-to-r ${LAYOUT.COLORS.GRADIENT_PRIMARY} font-normal`}>
            커피 한 잔 가격으로
          </span>
        </h2>
        <p className={`${LAYOUT.TEXT_SIZES.BODY_LARGE} text-gray-300 mb-6`}>
          전문가가 일주일 걸려 하는 작업을<br />
          AI가 단 5분 만에 완성합니다.
        </p>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-center mt-12">
          <div className="text-center">
            <div className="text-4xl font-bold text-gray-400 line-through mb-2">{PRICING.STUDIO_ORIGINAL}</div>
            <div className={`${LAYOUT.TEXT_SIZES.CAPTION} text-gray-500`}>스튜디오 셀렉션</div>
          </div>
          <div className="text-2xl text-gray-400">→</div>
          <div className="text-center">
            <div className={`text-4xl font-bold ${LAYOUT.COLORS.TEXT_PURPLE} mb-2`}>{PRICING.AI_CURATION}</div>
            <div className={`${LAYOUT.TEXT_SIZES.CAPTION} text-gray-300`}>AI 큐레이션</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
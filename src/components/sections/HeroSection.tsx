"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { ANIMATION_DELAYS, ANIMATION_DURATIONS, ANIMATION_TIMINGS } from "@/constants/animation";
import { LAYOUT } from "@/constants/layout";

interface HeroSectionProps {
  scrollYProgress: MotionValue<number>;
}

export default function HeroSection({ scrollYProgress }: HeroSectionProps) {
  const { SECTION_TRANSITION } = ANIMATION_TIMINGS;
  
  return (
    <section className={`relative ${LAYOUT.SECTION_HEIGHTS.HERO} flex items-center justify-center overflow-hidden`}>
      <motion.div 
        className={`relative z-${LAYOUT.Z_INDEX.CONTENT} text-center ${LAYOUT.SPACING.MAX_WIDTH_CONTENT} mx-auto ${LAYOUT.SPACING.SECTION_PADDING}`}
        style={{
          y: useTransform(scrollYProgress, [SECTION_TRANSITION.FADE_OUT_START, SECTION_TRANSITION.FADE_OUT_END], [0, -100]),
          opacity: useTransform(scrollYProgress, [SECTION_TRANSITION.OPACITY_START, SECTION_TRANSITION.OPACITY_END], [1, 0])
        }}
      >
        {/* 빠르게 연결된 메시지 */}
        <motion.h1 
          className={`${LAYOUT.TEXT_SIZES.HERO_TITLE} font-normal mb-6 tracking-tight`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: ANIMATION_DURATIONS.FADE_IN_FAST }}
        >
          결혼식 치르시느라 고생하셨습니다.
        </motion.h1>
        
        <motion.h2
          className={`${LAYOUT.TEXT_SIZES.HERO_SUBTITLE} font-light text-gray-300 mb-4`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: ANIMATION_DURATIONS.FADE_IN_NORMAL, delay: ANIMATION_DELAYS.HERO_SUBTITLE }}
        >
          자, 이제 사진을 고르셔야죠.
        </motion.h2>
        
        <motion.p
          className={`${LAYOUT.TEXT_SIZES.HERO_DESCRIPTION} text-gray-400`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: ANIMATION_DURATIONS.FADE_IN_NORMAL, delay: ANIMATION_DELAYS.HERO_DESCRIPTION }}
        >
          부모님이 앨범을 기다리시니까요.<br />
          수천 장에서 단 15장만 추리면 됩니다.
          <motion.span
            className="text-gray-300 ml-2 inline-block"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: ANIMATION_DURATIONS.TRANSITION_SHORT, delay: ANIMATION_DELAYS.HERO_SHAKE }}
            style={{
              animation: `shake ${ANIMATION_DURATIONS.SHAKE}s ease-in-out ${ANIMATION_DELAYS.HERO_SHAKE_ANIMATION}s`
            }}
          >
            참 쉽죠?
          </motion.span>
        </motion.p>
      </motion.div>

      {/* 배경 - 테이블 위의 노트북과 앨범 */}
      <motion.div 
        className={`absolute inset-0 z-${LAYOUT.Z_INDEX.BACKGROUND}`}
        style={{
          scale: useTransform(scrollYProgress, [0, 0.2], [1, 1.05]),
          opacity: useTransform(scrollYProgress, [0, 0.2], [0.3, 0])
        }}
      >
        <div className="w-full h-full bg-gradient-to-b from-gray-900 to-black">
          {/* 실제 이미지로 교체 필요 - 테이블 위의 노트북과 웨딩 앨범 */}
        </div>
      </motion.div>
    </section>
  );
}
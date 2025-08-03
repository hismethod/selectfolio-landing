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
          y: useTransform(scrollYProgress, [0.08, 0.15], [0, -150]),
          opacity: useTransform(scrollYProgress, [0, 0.08, 0.12], [1, 1, 0]),
          scale: useTransform(scrollYProgress, [0, 0.1], [1, 0.95])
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
          scale: useTransform(scrollYProgress, [0, 0.1], [1, 1.05]),
          opacity: useTransform(scrollYProgress, [0, 0.08], [0.2, 0.1]),
          filter: useTransform(scrollYProgress, [0, 0.08], ['blur(0px)', 'blur(5px)'])
        }}
      >
        <div className="w-full h-full bg-gradient-radial from-gray-900/50 via-black/70 to-black">
          {/* 노트북 화면의 사진들이 보이는 듯한 효과 */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 opacity-10">
            <div className="grid grid-cols-3 gap-2 p-4">
              {Array.from({ length: 9 }, (_, i) => (
                <div key={i} className="aspect-[3/4] bg-gray-800 rounded" />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* 스크롤 인디케이터 */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: useTransform(scrollYProgress, [0, 0.05], [1, 0])
        }}
      >
        <span className="text-sm text-gray-400">스크롤하세요</span>
        <motion.div 
          className="w-6 h-10 border-2 border-gray-400 rounded-full p-1"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div 
            className="w-1 h-2 bg-gray-400 rounded-full mx-auto"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
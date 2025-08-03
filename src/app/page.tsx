"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import PhotoCloud from "@/components/PhotoCloud";
import WaitlistForm from "@/components/WaitlistForm";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="relative bg-black text-white">
      {/* Section 1: 오프닝 (The Aftermath) */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          className="relative z-10 text-center max-w-4xl mx-auto px-6"
          style={{
            scale: useTransform(scrollYProgress, [0, 0.2], [1, 0.8]),
            opacity: useTransform(scrollYProgress, [0, 0.2], [1, 0])
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl font-light mb-6 tracking-tight">
              결혼이라는 행복한 여정의 끝,
            </h1>
          </motion.div>
          
          <motion.h2
            className="text-3xl md:text-4xl font-light text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
          >
            당신 앞엔 수천 장의 사진이 놓여있습니다.
          </motion.h2>
        </motion.div>

        {/* 배경 이미지 */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{
            scale: useTransform(scrollYProgress, [0, 0.2], [1, 1.1]),
            opacity: useTransform(scrollYProgress, [0, 0.2], [0.4, 0])
          }}
        >
          <div className="w-full h-full bg-gradient-to-b from-transparent to-black/50">
            {/* 임시 배경 - 실제 이미지로 교체 필요 */}
            <div className="w-full h-full bg-gray-900" />
          </div>
        </motion.div>
      </section>

      {/* Section 2: 문제의 시각화 (The Chaos) */}
      <section className="relative h-[200vh]">
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
          <PhotoCloud 
            photoUrls={[]} 
            scrollProgress={scrollYProgress}
          />
        </div>
      </section>

      {/* Section 3: AI 솔루션 제시 */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-b from-black via-gray-900 to-black">
        <motion.div 
          className="text-center max-w-4xl mx-auto px-6"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-light mb-8 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                SelectFolio의 AI
              </span>
              가<br />
              단 몇 초 만에,<br />
              최고의 순간을 찾아드립니다.
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex justify-center items-center gap-12 mt-12"
          >
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-purple-400 mb-2">3초</div>
              <div className="text-gray-400">분석 시간</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-pink-400 mb-2">95%</div>
              <div className="text-gray-400">시간 절약</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-purple-400 mb-2">AI</div>
              <div className="text-gray-400">자동 선별</div>
            </div>
          </motion.div>
        </motion.div>
      </section>


      {/* Section 4: 행동 촉구 (The Call to Action) */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-b from-black to-gray-900">
        <div className="text-center max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            지루한 정리는 AI에게 맡기고,<br />
            당신은 설렘만 간직하세요.
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            가장 먼저 SelectFolio의 출시 소식을 받아보세요.<br />
            커피 한 잔 가격으로 소중한 시간을 아낄 수 있습니다.
          </p>
          
          <div className="max-w-md mx-auto">
            <WaitlistForm />
          </div>
        </div>
      </section>
    </div>
  );
}
"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";
import PhotoCloud from "@/components/PhotoCloud";
import SolutionShowcase from "@/components/SolutionShowcase";
import WaitlistForm from "@/components/WaitlistForm";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const photoCloudRef = useRef<HTMLDivElement>(null);
  const solutionRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  // PhotoCloud 섹션을 위한 별도 스크롤 진행도
  const { scrollYProgress: photoCloudProgress } = useScroll({
    target: photoCloudRef,
    offset: ["start end", "end start"]
  });
  
  // Solution 섹션을 위한 별도 스크롤 진행도
  const { scrollYProgress: solutionProgress } = useScroll({
    target: solutionRef,
    offset: ["start end", "end start"]
  });

  return (
    <div ref={containerRef} className="relative bg-black text-white">
      {/* Section 1: 오프닝 (The Reality Check) */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          className="relative z-10 text-center max-w-4xl mx-auto px-6"
          style={{
            y: useTransform(scrollYProgress, [0, 0.15], [0, -100]),
            opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0])
          }}
        >
          {/* 빠르게 연결된 메시지 */}
          <motion.h1 
            className="text-4xl md:text-6xl font-normal mb-6 tracking-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            결혼식 치르시느라 고생하셨습니다.
          </motion.h1>
          
          <motion.h2
            className="text-3xl md:text-4xl font-light text-gray-300 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            자, 이제 사진을 고르셔야죠.
          </motion.h2>
          
          <motion.p
            className="text-xl md:text-2xl text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.4 }}
          >
            부모님이 앨범을 기다리시니까요.<br />
            수천 장에서 단 15장만 추리면 됩니다.
            <motion.span
              className="text-gray-300 ml-2 inline-block"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 2 }}
              style={{
                animation: "shake 0.5s ease-in-out 2.2s"
              }}
            >
              참 쉽죠?
            </motion.span>
          </motion.p>
        </motion.div>

        {/* 배경 - 테이블 위의 노트북과 앨범 */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{
            scale: useTransform(scrollYProgress, [0, 0.2], [1, 1.05]),
            opacity: useTransform(scrollYProgress, [0, 0.2], [0.3, 0])
          }}
        >
          <div className="w-full h-full bg-gradient-to-b from-gray-900 to-black">
            {/* 실제 이미지로 교체 필요 - 테이블 위의 노트북과 웨딩 앨범 */}
            {/* 이모지 제거 - 실제 이미지로 교체 필요 */}
          </div>
        </motion.div>
      </section>

      {/* Section 2: 문제의 시각화 (The Chaos) - 더 길게 */}
      <section ref={photoCloudRef} className="relative h-[400vh]">  {/* 300vh -> 400vh */}
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
          <PhotoCloud 
            photoUrls={[]} 
            scrollProgress={photoCloudProgress}
          />
        </div>
      </section>

      {/* Section 3: 해결책 제시 (The Solution) - 풍부한 시각적 체험 */}
      <section ref={solutionRef} className="relative h-[350vh]">
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black">
          <SolutionShowcase scrollProgress={solutionProgress} />
        </div>
      </section>

      {/* Section 3.5: 가치 제안 (Value Proposition) */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-b from-black to-gray-900">
        <motion.div 
          className="text-center max-w-4xl mx-auto px-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-5xl font-light text-white mb-8">
            스튜디오 셀렉션 서비스,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-normal">
              커피 한 잔 가격으로
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-6">
            전문가가 일주일 걸려 하는 작업을<br />
            AI가 단 5분 만에 완성합니다.
          </p>
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center mt-12">
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-400 line-through mb-2">₩100,000</div>
              <div className="text-sm text-gray-500">스튜디오 셀렉션</div>
            </div>
            <div className="text-2xl text-gray-400">→</div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">₩4,900</div>
              <div className="text-sm text-gray-300">AI 큐레이션</div>
            </div>
          </div>
        </motion.div>
      </section>


      {/* Section 4: 행동 촉구 (The Call to Action) */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-b from-black to-gray-900">
        <motion.div 
          className="text-center max-w-3xl mx-auto px-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-light mb-6">
            소중한 순간을 고르는 시간,<br />
            <span className="font-normal">이제는 AI에게 맡기세요.</span>
          </h2>
          <p className="text-xl text-gray-400 mb-4">
            2024년 12월 정식 출시 예정<br />
            프리미엄 웨딩 스튜디오들이 선택한<br />
            AI 큐레이션 기술을 경험하세요.
          </p>
          <p className="text-sm text-gray-500 mb-12">
            사전 신청자 한정 50% 할인 혜택
          </p>
          
          <div className="max-w-md mx-auto">
            <WaitlistForm />
          </div>
        </motion.div>
      </section>
    </div>
  );
}
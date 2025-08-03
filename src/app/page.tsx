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
      {/* Section 1: 오프닝 (The Reality Check) */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          className="relative z-10 text-center max-w-4xl mx-auto px-6"
          style={{
            y: useTransform(scrollYProgress, [0, 0.2], [0, -100]),
            opacity: useTransform(scrollYProgress, [0, 0.2], [1, 0])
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
      <section className="relative h-[400vh]">  {/* 300vh -> 400vh */}
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
          <PhotoCloud 
            photoUrls={[]} 
            scrollProgress={scrollYProgress}
          />
        </div>
      </section>

      {/* Section 3: 해결책 제시 (The Solution) - 더 구체적인 단계별 프로세스 */}
      <section className="relative h-[200vh]">
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black">
          {/* 단계별 해결 프로세스 */}
          <div className="relative w-full max-w-6xl mx-auto px-6">
            
            {/* Step 1: 흐린 사진 제거 */}
            <motion.div
              className="absolute left-0 top-1/4 text-left"
              style={{
                opacity: useTransform(scrollYProgress, [0.65, 0.7, 0.75, 0.8], [0, 1, 1, 0]),  // 타이밍 조정
                x: useTransform(scrollYProgress, [0.65, 0.7], [-50, 0])
              }}
            >
              <div className="flex items-center gap-4 mb-2">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <span className="text-purple-400 font-bold">1</span>
                </div>
                <h3 className="text-2xl font-light">흐릿하거나 눈 감은 사진 자동 제거</h3>
              </div>
              <p className="text-gray-400 ml-16">AI가 기술적으로 문제있는 사진들을 먼저 걸러냅니다</p>
            </motion.div>
            
            {/* Step 2: 유사 사진 그룹화 */}
            <motion.div
              className="absolute right-0 top-1/2 text-right"
              style={{
                opacity: useTransform(scrollYProgress, [0.75, 0.8, 0.85, 0.9], [0, 1, 1, 0]),  // 타이밍 조정
                x: useTransform(scrollYProgress, [0.75, 0.8], [50, 0])
              }}
            >
              <div className="flex items-center gap-4 mb-2 justify-end">
                <h3 className="text-2xl font-light">비슷한 구도의 사진들을 그룹으로 정리</h3>
                <div className="w-12 h-12 rounded-full bg-pink-500/20 flex items-center justify-center">
                  <span className="text-pink-400 font-bold">2</span>
                </div>
              </div>
              <p className="text-gray-400 mr-16">같은 순간의 여러 컷 중 최고의 한 장만 선별합니다</p>
            </motion.div>
            
            {/* Step 3: 최종 선별 */}
            <motion.div
              className="absolute left-1/2 bottom-1/4 transform -translate-x-1/2 text-center"
              style={{
                opacity: useTransform(scrollYProgress, [0.85, 0.9], [0, 1]),  // 타이밍 조정
                y: useTransform(scrollYProgress, [0.85, 0.9], [50, 0])
              }}
            >
              <div className="flex items-center gap-4 mb-4 justify-center">
                <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <span className="text-purple-400 font-bold">3</span>
                </div>
                <h3 className="text-2xl font-light">앨범에 들어갈 최종 사진 추천</h3>
              </div>
              <p className="text-gray-400 max-w-md mx-auto mb-8">
                구성과 감정, 스토리를 고려한 완벽한 셀렉션
              </p>
              
              {/* 최종 메시지 */}
              <motion.h2 
                className="text-3xl md:text-4xl font-light"
                style={{
                  opacity: useTransform(scrollYProgress, [0.9, 0.95], [0, 1])  // 타이밍 조정
                }}
              >
                스튜디오에 인건비 내고 고르는 것보다<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-normal">
                  빠르고 저렴하게
                </span>
                <br />
                단 몇 초면 충분합니다.
              </motion.h2>
            </motion.div>
          </div>
        </div>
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
            밤새 사진 고르느라 지치지 마세요.
          </h2>
          <p className="text-xl text-gray-400 mb-4">
            곧 출시됩니다.<br />
            스튜디오 선택 비용의 절반도 안 되는 가격으로,<br />
            최고의 사진을 골라드립니다.
          </p>
          <p className="text-sm text-gray-500 mb-12">
            출시 알림을 받으신 분들께는 얼리버드 할인 혜택을 드려요.
          </p>
          
          <div className="max-w-md mx-auto">
            <WaitlistForm />
          </div>
        </motion.div>
      </section>
    </div>
  );
}
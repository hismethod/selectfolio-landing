"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { useMemo, useState, useEffect } from "react";

interface CinematicPhotoExperienceLiteProps {
  scrollProgress: MotionValue<number>;
}

// 스크롤 섹션 정의
const SECTIONS = {
  INTRO: { start: 0, end: 0.15 },
  GRID_REVEAL: { start: 0.15, end: 0.3 },
  PROBLEM: { start: 0.3, end: 0.4 },
  AI_START: { start: 0.4, end: 0.5 },
  PROCESS: { start: 0.5, end: 0.8 },
  RESULT: { start: 0.8, end: 1.0 }
};

export default function CinematicPhotoExperienceLite({ scrollProgress }: CinematicPhotoExperienceLiteProps) {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 기본 사진 데이터 (재사용을 위한 최소한의 데이터)
  const basePhotos = useMemo(() => {
    const icons = ['👰', '🤵', '💐', '💍', '🎉', '❤️', '📸', '🥂'];
    const count = 40; // 실제 렌더링할 사진 수
    
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      icon: icons[i % icons.length],
      delay: Math.random() * 0.5,
      isBest: i % 8 === 0
    }));
  }, []);

  // 섹션별 애니메이션 값
  const introOpacity = useTransform(
    scrollProgress,
    [SECTIONS.INTRO.start, SECTIONS.INTRO.end, SECTIONS.GRID_REVEAL.start, SECTIONS.GRID_REVEAL.end],
    [0, 1, 1, 0]
  );

  const gridScale = useTransform(
    scrollProgress,
    [SECTIONS.GRID_REVEAL.start, SECTIONS.GRID_REVEAL.end],
    [0.5, 1]
  );

  const problemOpacity = useTransform(
    scrollProgress,
    [SECTIONS.PROBLEM.start, SECTIONS.PROBLEM.start + 0.05, SECTIONS.PROBLEM.end - 0.05, SECTIONS.PROBLEM.end],
    [0, 1, 1, 0]
  );

  const aiStartOpacity = useTransform(
    scrollProgress,
    [SECTIONS.AI_START.start, SECTIONS.AI_START.start + 0.05, SECTIONS.AI_START.end - 0.05, SECTIONS.AI_START.end],
    [0, 1, 1, 0]
  );

  const processProgress = useTransform(
    scrollProgress,
    [SECTIONS.PROCESS.start, SECTIONS.PROCESS.end],
    [0, 1]
  );

  const resultOpacity = useTransform(
    scrollProgress,
    [SECTIONS.RESULT.start, SECTIONS.RESULT.start + 0.05],
    [0, 1]
  );

  // 배경 오버레이
  const bgOverlay = useTransform(
    scrollProgress,
    [SECTIONS.GRID_REVEAL.end, SECTIONS.AI_START.start],
    [0, 0.7]
  );

  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      {/* 배경 오버레이 */}
      <motion.div 
        className="absolute inset-0 bg-black z-10"
        style={{ opacity: bgOverlay }}
      />

      {/* 사진 그리드 - 고정된 위치 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div 
          className="grid grid-cols-8 md:grid-cols-10 gap-2 p-4"
          style={{ 
            scale: gridScale,
            opacity: useTransform(scrollProgress, [0, SECTIONS.GRID_REVEAL.start, SECTIONS.RESULT.start, SECTIONS.RESULT.end], [0, 1, 1, 0.3])
          }}
        >
          {basePhotos.map((photo, i) => (
            <motion.div
              key={photo.id}
              className="relative"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                transition: { delay: photo.delay, duration: 0.5 }
              }}
            >
              {/* 사진 카드 */}
              <motion.div
                className={`
                  w-16 h-20 md:w-20 md:h-28 rounded-lg overflow-hidden shadow-xl
                  bg-gradient-to-br from-gray-700 to-gray-900
                  flex items-center justify-center relative
                  ${photo.isBest ? 'ring-2 ring-yellow-400' : ''}
                `}
                style={{
                  scale: useTransform(processProgress, [0, 0.5, 1], [
                    1,
                    photo.isBest ? 1.1 : 0.9,
                    photo.isBest ? 1.2 : 0.7
                  ]),
                  opacity: useTransform(processProgress, [0, 0.7, 1], [
                    1,
                    photo.isBest ? 1 : 0.5,
                    photo.isBest ? 1 : 0.2
                  ]),
                  rotateZ: useTransform(processProgress, [0, 0.3, 1], [
                    0,
                    (Math.random() - 0.5) * 20,
                    photo.isBest ? 0 : (Math.random() - 0.5) * 10
                  ])
                }}
              >
                <span className="text-2xl md:text-3xl opacity-70">{photo.icon}</span>
                
                {/* 처리 중 효과 */}
                <motion.div
                  className="absolute inset-0 bg-red-500/50 flex items-center justify-center"
                  style={{
                    opacity: useTransform(processProgress, [0.2, 0.3, 0.5, 0.6], [
                      0,
                      i % 3 === 0 ? 1 : 0,
                      i % 3 === 0 ? 1 : 0,
                      0
                    ])
                  }}
                >
                  <span className="text-white text-4xl">✕</span>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* 텍스트 레이어 */}
      <div className="absolute inset-0 pointer-events-none z-20">
        {/* 초기 텍스트 */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: introOpacity }}
        >
          <div className="text-center px-6">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">
              스크롤하여 시작하세요
            </h2>
            <p className="text-xl md:text-2xl text-gray-300">
              ↓
            </p>
          </div>
        </motion.div>

        {/* 문제 제시 */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: problemOpacity }}
        >
          <div className="text-center px-6 max-w-4xl">
            <div className="absolute inset-0 bg-gradient-radial from-black/90 via-black/70 to-transparent" />
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 relative">
              결혼식 사진 {isMobile ? '1,200장' : '2,400장'}
            </h2>
            <p className="text-xl md:text-3xl text-gray-200 relative">
              어떤 사진을 골라야 할까요?
            </p>
          </div>
        </motion.div>

        {/* AI 시작 */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: aiStartOpacity }}
        >
          <div className="text-center px-6 max-w-4xl">
            <div className="absolute inset-0 bg-gradient-radial from-black/90 via-black/70 to-transparent" />
            <h2 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 relative">
              AI가 5분 만에 해결합니다
            </h2>
          </div>
        </motion.div>

        {/* 최종 결과 */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: resultOpacity }}
        >
          <div className="text-center px-6 max-w-4xl">
            <div className="absolute inset-0 bg-gradient-radial from-black/90 via-black/70 to-transparent" />
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 relative">
              완료! 🎉
            </h2>
            <p className="text-2xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 relative">
              {isMobile ? '1,200장' : '2,400장'} → {basePhotos.filter(p => p.isBest).length}장
            </p>
          </div>
        </motion.div>
      </div>

      {/* 진행 표시기 */}
      <motion.div 
        className="fixed bottom-8 left-1/2 -translate-x-1/2 w-64 z-30"
        style={{
          opacity: useTransform(scrollProgress, 
            [SECTIONS.AI_START.start, SECTIONS.AI_START.end, SECTIONS.RESULT.start], 
            [0, 1, 0]
          )
        }}
      >
        <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
            style={{ scaleX: processProgress, originX: 0 }}
          />
        </div>
        <div className="mt-2 text-center text-sm text-gray-400">
          AI 처리 중...
        </div>
      </motion.div>
    </div>
  );
}
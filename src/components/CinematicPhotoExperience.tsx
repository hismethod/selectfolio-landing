"use client";

import { motion, MotionValue, useTransform, AnimatePresence } from "framer-motion";
import { useMemo, useEffect, useState } from "react";

interface CinematicPhotoExperienceProps {
  scrollProgress: MotionValue<number>;
}

interface PhotoData {
  id: string;
  isBlurry: boolean;
  isDuplicate: boolean;
  isBestCut: boolean;
  duplicateGroupId?: number;
  icon: string;
  gradient: string;
}

// 스크롤 타이밍 정의
const SCROLL_SECTIONS = {
  // 문제 제시 파트
  GRID_APPEAR: { start: 0.0, end: 0.05 },           // 그리드로 화면 가득
  PROBLEM_SHOW: { start: 0.05, end: 0.15 },         // 압도감 텍스트
  CHAOS_START: { start: 0.15, end: 0.25 },          // 사진들이 흩어짐
  
  // 솔루션 파트
  AI_START: { start: 0.25, end: 0.3 },              // AI 시작 안내
  BLUR_REMOVE: { start: 0.3, end: 0.45 },           // 흐릿한 사진 제거
  DUPLICATE_GROUP: { start: 0.45, end: 0.65 },      // 중복 그룹화
  BEST_SELECT: { start: 0.65, end: 0.85 },          // 베스트컷 선별
  FINAL_RESULT: { start: 0.85, end: 1.0 },          // 최종 결과
};

function PhotoItem({ 
  photo, 
  index, 
  scrollProgress, 
  totalPhotos 
}: {
  photo: PhotoData;
  index: number;
  scrollProgress: MotionValue<number>;
  totalPhotos: number;
}) {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  
  // 초기 그리드 위치 계산 - 더 촘촘하게 배치
  const gridPosition = useMemo(() => {
    const columns = isMobile ? 20 : 40; // 훨씬 더 많은 열
    const cellWidth = isMobile ? 40 : 50; // 더 작은 셀
    const cellHeight = isMobile ? 56 : 70;
    const col = index % columns;
    const row = Math.floor(index / columns);
    const totalCols = columns;
    const totalRows = Math.ceil(totalPhotos / columns);
    
    return {
      x: (col - (totalCols - 1) / 2) * cellWidth,
      y: (row - (totalRows - 1) / 2) * cellHeight,
    };
  }, [index, totalPhotos, isMobile]);

  // 랜덤 산란 위치 - 더 넓은 범위로
  const scatterPosition = useMemo(() => {
    const seed = index * 1337;
    const random1 = ((seed * 9301 + 49297) % 233280) / 233280;
    const random2 = ((seed * 12345 + 67890) % 233280) / 233280;
    
    return {
      x: (random1 - 0.5) * (isMobile ? 800 : 1400),
      y: (random2 - 0.5) * (isMobile ? 600 : 800),
      rotate: (random1 - 0.5) * 40,
    };
  }, [index, isMobile]);

  // 중복 그룹 위치
  const groupPosition = useMemo(() => {
    if (!photo.duplicateGroupId) return { x: 0, y: 0 };
    
    const positions = [
      { x: -400, y: -150 }, { x: 0, y: -150 }, { x: 400, y: -150 },
      { x: -400, y: 0 }, { x: 0, y: 0 }, { x: 400, y: 0 },
      { x: -400, y: 150 }, { x: 0, y: 150 }, { x: 400, y: 150 },
    ];
    
    const basePos = positions[photo.duplicateGroupId % positions.length];
    const offsetIndex = index % 5;
    const angleStep = (Math.PI * 2) / 5;
    const radius = 40;
    
    return {
      x: basePos.x + Math.cos(angleStep * offsetIndex) * radius,
      y: basePos.y + Math.sin(angleStep * offsetIndex) * radius,
    };
  }, [photo.duplicateGroupId, index]);

  // 베스트컷 최종 위치
  const finalPosition = useMemo(() => {
    if (!photo.isBestCut) return { x: 0, y: 0 };
    
    const bestCuts = Array.from({ length: totalPhotos })
      .map((_, i) => i)
      .filter(i => i % 10 === 0 && i % 3 !== 0);
    const bestIndex = bestCuts.indexOf(index);
    
    const cols = isMobile ? 5 : 10; // 더 많은 베스트컷 배치
    const spacing = isMobile ? 80 : 100;
    const col = bestIndex % cols;
    const row = Math.floor(bestIndex / cols);
    
    return {
      x: (col - (cols - 1) / 2) * spacing,
      y: row * spacing - 100,
    };
  }, [photo.isBestCut, index, totalPhotos, isMobile]);

  // 애니메이션 값들
  const x = useTransform(
    scrollProgress,
    [
      SCROLL_SECTIONS.GRID_APPEAR.start,
      SCROLL_SECTIONS.GRID_APPEAR.end,
      SCROLL_SECTIONS.CHAOS_START.start,
      SCROLL_SECTIONS.CHAOS_START.end,
      SCROLL_SECTIONS.DUPLICATE_GROUP.start,
      SCROLL_SECTIONS.DUPLICATE_GROUP.end,
      SCROLL_SECTIONS.BEST_SELECT.start,
      SCROLL_SECTIONS.BEST_SELECT.end,
      SCROLL_SECTIONS.FINAL_RESULT.start
    ],
    [
      gridPosition.x,
      gridPosition.x,
      scatterPosition.x,
      scatterPosition.x,
      photo.isDuplicate ? groupPosition.x : scatterPosition.x,
      photo.isDuplicate ? groupPosition.x : scatterPosition.x * 0.7,
      photo.isBestCut ? finalPosition.x * 0.5 : scatterPosition.x * 0.5,
      photo.isBestCut ? finalPosition.x : scatterPosition.x * 0.2,
      photo.isBestCut ? finalPosition.x : 0
    ]
  );

  const y = useTransform(
    scrollProgress,
    [
      SCROLL_SECTIONS.GRID_APPEAR.start,
      SCROLL_SECTIONS.GRID_APPEAR.end,
      SCROLL_SECTIONS.CHAOS_START.start,
      SCROLL_SECTIONS.CHAOS_START.end,
      SCROLL_SECTIONS.DUPLICATE_GROUP.start,
      SCROLL_SECTIONS.DUPLICATE_GROUP.end,
      SCROLL_SECTIONS.BEST_SELECT.start,
      SCROLL_SECTIONS.BEST_SELECT.end,
      SCROLL_SECTIONS.FINAL_RESULT.start
    ],
    [
      gridPosition.y,
      gridPosition.y,
      scatterPosition.y,
      scatterPosition.y,
      photo.isDuplicate ? groupPosition.y : scatterPosition.y,
      photo.isDuplicate ? groupPosition.y : scatterPosition.y * 0.7,
      photo.isBestCut ? finalPosition.y * 0.5 : scatterPosition.y * 0.5,
      photo.isBestCut ? finalPosition.y : scatterPosition.y * 0.2,
      photo.isBestCut ? finalPosition.y : 0
    ]
  );

  const rotate = useTransform(
    scrollProgress,
    [
      SCROLL_SECTIONS.GRID_APPEAR.end,
      SCROLL_SECTIONS.CHAOS_START.start,
      SCROLL_SECTIONS.CHAOS_START.end,
      SCROLL_SECTIONS.DUPLICATE_GROUP.end,
      SCROLL_SECTIONS.BEST_SELECT.end
    ],
    [0, 0, scatterPosition.rotate, photo.isDuplicate ? 5 : scatterPosition.rotate * 0.5, photo.isBestCut ? 0 : 10]
  );

  const scale = useTransform(
    scrollProgress,
    [
      SCROLL_SECTIONS.GRID_APPEAR.start,
      SCROLL_SECTIONS.CHAOS_START.end,
      SCROLL_SECTIONS.BLUR_REMOVE.end,
      SCROLL_SECTIONS.DUPLICATE_GROUP.end,
      SCROLL_SECTIONS.BEST_SELECT.end,
      SCROLL_SECTIONS.FINAL_RESULT.end
    ],
    [
      1,
      1,
      photo.isBlurry ? 0.7 : 1,
      photo.isBlurry ? 0.4 : (photo.isDuplicate ? 0.85 : 1),
      photo.isBlurry ? 0 : (photo.isBestCut ? 1.2 : 0.6),
      photo.isBestCut ? 1.3 : 0
    ]
  );

  const opacity = useTransform(
    scrollProgress,
    [
      SCROLL_SECTIONS.GRID_APPEAR.start,
      SCROLL_SECTIONS.GRID_APPEAR.end,
      SCROLL_SECTIONS.BLUR_REMOVE.start,
      SCROLL_SECTIONS.BLUR_REMOVE.end,
      SCROLL_SECTIONS.DUPLICATE_GROUP.end,
      SCROLL_SECTIONS.BEST_SELECT.end,
      SCROLL_SECTIONS.FINAL_RESULT.end
    ],
    [
      0,
      1,
      1,
      photo.isBlurry ? 0.3 : 1,
      photo.isBlurry ? 0 : (photo.isDuplicate && !photo.isBestCut ? 0.5 : 1),
      photo.isBlurry ? 0 : (photo.isBestCut ? 1 : 0.3),
      photo.isBestCut ? 1 : 0
    ]
  );

  // 마커 표시
  const blurryMarkOpacity = useTransform(
    scrollProgress,
    [SCROLL_SECTIONS.BLUR_REMOVE.start, SCROLL_SECTIONS.BLUR_REMOVE.start + 0.05],
    [0, photo.isBlurry ? 1 : 0]
  );

  const duplicateMarkOpacity = useTransform(
    scrollProgress,
    [SCROLL_SECTIONS.DUPLICATE_GROUP.start + 0.05, SCROLL_SECTIONS.DUPLICATE_GROUP.start + 0.1],
    [0, photo.isDuplicate && !photo.isBlurry ? 1 : 0]
  );

  const bestCutBorderOpacity = useTransform(
    scrollProgress,
    [SCROLL_SECTIONS.BEST_SELECT.start + 0.1, SCROLL_SECTIONS.BEST_SELECT.start + 0.15],
    [0, photo.isBestCut ? 1 : 0]
  );

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        zIndex: photo.isBestCut ? 100 : 10,
      }}
    >
      <div className="relative">
        {/* 베스트컷 테두리 */}
        <motion.div
          className="absolute inset-0 border-4 border-yellow-400 rounded-xl shadow-lg shadow-yellow-400/50"
          style={{ opacity: bestCutBorderOpacity }}
        />
        
        {/* 사진 카드 - 더 작게 */}
        <div className={`relative w-12 h-16 md:w-16 md:h-20 rounded-lg overflow-hidden shadow-xl 
                        bg-gradient-to-br ${photo.gradient} flex items-center justify-center`}>
          <span className="text-xl md:text-2xl opacity-70">{photo.icon}</span>
          
          {/* 흐릿한 사진 표시 */}
          <motion.div
            className="absolute inset-0 bg-red-500/40 backdrop-blur-sm flex items-center justify-center"
            style={{ opacity: blurryMarkOpacity }}
          >
            <div className="text-4xl text-white">✕</div>
          </motion.div>
          
          {/* 중복 그룹 표시 */}
          <motion.div
            className="absolute -top-2 -right-2 bg-orange-500 rounded-full w-6 h-6 flex items-center justify-center shadow-lg"
            style={{ opacity: duplicateMarkOpacity }}
          >
            <span className="text-white font-bold text-xs">{photo.duplicateGroupId}</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function CinematicPhotoExperience({ scrollProgress }: CinematicPhotoExperienceProps) {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 사진 데이터 생성 - 1500장의 웅장함
  const photos = useMemo<PhotoData[]>(() => {
    const count = isMobile ? 800 : 1500; // 모바일도 800장으로 증가
    const icons = ['👰', '🤵', '💐', '💍', '🎉', '❤️', '📸', '🥂', '🎂', '💌'];
    const gradients = [
      'from-rose-400 to-pink-600',
      'from-purple-400 to-indigo-600',
      'from-blue-400 to-cyan-600',
      'from-amber-400 to-orange-600',
      'from-emerald-400 to-teal-600',
      'from-red-400 to-rose-600',
      'from-indigo-400 to-purple-600',
      'from-gray-600 to-gray-800',
      'from-pink-400 to-rose-600',
      'from-cyan-400 to-blue-600',
    ];
    
    return Array.from({ length: count }, (_, i) => {
      const isBlurry = i % 3 === 0; // 33% 흐릿함
      const duplicateGroup = !isBlurry && i % 5 < 3 ? Math.floor(i / 5) : undefined;
      const isBestCut = i % 10 === 0 && !isBlurry; // 10% 베스트컷
      
      return {
        id: `photo-${i}`,
        isBlurry,
        isDuplicate: duplicateGroup !== undefined,
        isBestCut,
        duplicateGroupId: duplicateGroup,
        icon: icons[i % icons.length],
        gradient: gradients[i % gradients.length],
      };
    });
  }, [isMobile]);

  // 텍스트 애니메이션
  const problemTextOpacity = useTransform(
    scrollProgress,
    [SCROLL_SECTIONS.PROBLEM_SHOW.start, SCROLL_SECTIONS.PROBLEM_SHOW.start + 0.03, SCROLL_SECTIONS.CHAOS_START.end - 0.03, SCROLL_SECTIONS.CHAOS_START.end],
    [0, 1, 1, 0]
  );

  const aiStartTextOpacity = useTransform(
    scrollProgress,
    [SCROLL_SECTIONS.AI_START.start, SCROLL_SECTIONS.AI_START.start + 0.03, SCROLL_SECTIONS.BLUR_REMOVE.start - 0.03, SCROLL_SECTIONS.BLUR_REMOVE.start],
    [0, 1, 1, 0]
  );

  const processTextOpacity = useTransform(
    scrollProgress,
    [SCROLL_SECTIONS.BLUR_REMOVE.start, SCROLL_SECTIONS.BLUR_REMOVE.start + 0.03, SCROLL_SECTIONS.BEST_SELECT.end - 0.03, SCROLL_SECTIONS.BEST_SELECT.end],
    [0, 1, 1, 0]
  );

  const finalTextOpacity = useTransform(
    scrollProgress,
    [SCROLL_SECTIONS.FINAL_RESULT.start, SCROLL_SECTIONS.FINAL_RESULT.start + 0.05],
    [0, 1]
  );

  // 진행 상태 표시
  const progressBarWidth = useTransform(scrollProgress, [0, 1], ["0%", "100%"]);
  const timeProgress = useTransform(scrollProgress, [SCROLL_SECTIONS.AI_START.start, SCROLL_SECTIONS.FINAL_RESULT.end], [0, 300]);

  // 현재 단계 텍스트
  const currentStage = useTransform(scrollProgress, (value) => {
    if (value < SCROLL_SECTIONS.AI_START.start) return "";
    if (value < SCROLL_SECTIONS.BLUR_REMOVE.end) return "품질 검사 중...";
    if (value < SCROLL_SECTIONS.DUPLICATE_GROUP.end) return "중복 제거 중...";
    if (value < SCROLL_SECTIONS.BEST_SELECT.end) return "베스트컷 선별 중...";
    return "완료!";
  });

  // 배경 어둡기
  const bgOverlayOpacity = useTransform(
    scrollProgress,
    [SCROLL_SECTIONS.GRID_APPEAR.end, SCROLL_SECTIONS.PROBLEM_SHOW.end, SCROLL_SECTIONS.AI_START.start],
    [0, 0.4, 0.2]
  );

  return (
    <div className="relative w-full h-full">
      {/* 배경 레이어 - 사진들 */}
      <div className="absolute inset-0">
        {/* 배경 오버레이 */}
        <motion.div 
          className="absolute inset-0 bg-black pointer-events-none z-20"
          style={{ opacity: bgOverlayOpacity }}
        />
        
        {/* 사진들 - 배경으로 */}
        <div className="relative w-full h-full">
          <AnimatePresence>
            {photos.map((photo, index) => {
              // 성능 최적화: 화면에서 너무 멀리 있는 사진은 렌더링하지 않음
              const gridPos = (() => {
                const columns = isMobile ? 20 : 40;
                const cellHeight = isMobile ? 56 : 70;
                const row = Math.floor(index / columns);
                const y = (row - Math.ceil(photos.length / columns) / 2) * cellHeight;
                return y;
              })();
              
              // 뷰포트 기준으로 가시 영역 내의 사진만 렌더링
              const isInViewport = Math.abs(gridPos) < 800;
              
              if (!isInViewport && scrollProgress.get() < 0.1) {
                return null;
              }
              
              return (
                <PhotoItem
                  key={photo.id}
                  photo={photo}
                  index={index}
                  scrollProgress={scrollProgress}
                  totalPhotos={photos.length}
                />
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* 텍스트 레이어 - 전면에 배치 */}
      <div className="absolute inset-0 pointer-events-none z-40">
        {/* 문제 제시 텍스트 */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: problemTextOpacity }}
        >
          <div className="text-center max-w-4xl px-6">
            {/* 강화된 텍스트 배경 */}
            <div className="absolute inset-x-0 inset-y-1/4 bg-gradient-to-b from-transparent via-black/95 to-transparent blur-3xl scale-y-150" />
            <div className="absolute inset-0 bg-black/60 blur-xl scale-110 rounded-full" />
            
            <h2 className="text-4xl md:text-7xl font-bold text-white mb-6 relative drop-shadow-2xl"
                style={{ textShadow: '0 4px 60px rgba(0,0,0,1), 0 8px 120px rgba(0,0,0,0.9)' }}>
              결혼식 사진 {isMobile ? '800장' : '1,500장'}...
            </h2>
            <p className="text-xl md:text-3xl text-gray-100 relative drop-shadow-2xl"
               style={{ textShadow: '0 2px 40px rgba(0,0,0,1), 0 4px 80px rgba(0,0,0,0.9)' }}>
              어떤 사진을 골라야 할지<br />
              막막하시죠?
            </p>
          </div>
        </motion.div>

        {/* AI 시작 텍스트 */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: aiStartTextOpacity }}
        >
          <div className="text-center max-w-4xl px-6">
            <div className="absolute inset-x-0 inset-y-1/4 bg-gradient-to-b from-transparent via-black/95 to-transparent blur-3xl scale-y-150" />
            <div className="absolute inset-0 bg-black/60 blur-xl scale-110 rounded-full" />
            
            <h2 className="text-4xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-6 relative drop-shadow-2xl">
              AI가 5분 만에 해결합니다
            </h2>
            <p className="text-xl md:text-2xl text-gray-100 relative drop-shadow-2xl"
               style={{ textShadow: '0 2px 40px rgba(0,0,0,1)' }}>
              지금부터 시작합니다
            </p>
          </div>
        </motion.div>

        {/* 처리 중 텍스트 */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: processTextOpacity }}
        >
          <div className="text-center max-w-4xl px-6">
            <div className="absolute inset-x-0 inset-y-1/4 bg-gradient-to-b from-transparent via-black/95 to-transparent blur-3xl scale-y-150" />
            <div className="absolute inset-0 bg-black/60 blur-xl scale-110 rounded-full" />
            
            <motion.h2 className="text-3xl md:text-5xl font-bold text-white mb-4 relative drop-shadow-2xl"
                      style={{ textShadow: '0 4px 60px rgba(0,0,0,1)' }}>
              {currentStage}
            </motion.h2>
            <div className="space-y-4 text-lg md:text-xl text-gray-100 relative">
              <motion.p
                style={{
                  opacity: useTransform(scrollProgress, 
                    [SCROLL_SECTIONS.BLUR_REMOVE.start, SCROLL_SECTIONS.BLUR_REMOVE.start + 0.05], 
                    [0, 1]
                  ),
                  textShadow: '0 2px 40px rgba(0,0,0,1)'
                }}
              >
                ✓ 흐릿한 사진 자동 제거
              </motion.p>
              <motion.p
                style={{
                  opacity: useTransform(scrollProgress, 
                    [SCROLL_SECTIONS.DUPLICATE_GROUP.start, SCROLL_SECTIONS.DUPLICATE_GROUP.start + 0.05], 
                    [0, 1]
                  ),
                  textShadow: '0 2px 40px rgba(0,0,0,1)'
                }}
              >
                ✓ 비슷한 구도 그룹화
              </motion.p>
              <motion.p
                style={{
                  opacity: useTransform(scrollProgress, 
                    [SCROLL_SECTIONS.BEST_SELECT.start, SCROLL_SECTIONS.BEST_SELECT.start + 0.05], 
                    [0, 1]
                  ),
                  textShadow: '0 2px 40px rgba(0,0,0,1)'
                }}
              >
                ✓ 최고의 순간만 선별
              </motion.p>
            </div>
          </div>
        </motion.div>

        {/* 최종 결과 텍스트 */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: finalTextOpacity }}
        >
          <div className="text-center max-w-4xl px-6">
            <div className="absolute inset-x-0 inset-y-1/4 bg-gradient-to-b from-transparent via-black/95 to-transparent blur-3xl scale-y-150" />
            <div className="absolute inset-0 bg-black/60 blur-xl scale-110 rounded-full" />
            
            <h2 className="text-4xl md:text-7xl font-bold text-white mb-6 relative drop-shadow-2xl"
                style={{ textShadow: '0 4px 60px rgba(0,0,0,1)' }}>
              완료! 🎉
            </h2>
            <p className="text-xl md:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400 mb-4 relative drop-shadow-2xl">
              {isMobile ? '800장' : '1,500장'} → {photos.filter(p => p.isBestCut).length}장
            </p>
            <p className="text-lg md:text-2xl text-gray-100 relative drop-shadow-2xl"
               style={{ textShadow: '0 2px 40px rgba(0,0,0,1)' }}>
              AI가 엄선한 최고의 순간들
            </p>
          </div>
        </motion.div>
      </div>

      {/* 진행 표시기 */}
      <motion.div 
        className="fixed bottom-8 left-1/2 -translate-x-1/2 w-64 z-50"
        style={{
          opacity: useTransform(scrollProgress, 
            [SCROLL_SECTIONS.AI_START.start, SCROLL_SECTIONS.AI_START.end, SCROLL_SECTIONS.FINAL_RESULT.start, SCROLL_SECTIONS.FINAL_RESULT.end], 
            [0, 1, 1, 0]
          )
        }}
      >
        <div className="h-1 bg-gray-800 rounded-full overflow-hidden mb-2">
          <motion.div 
            className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
            style={{ width: progressBarWidth }}
          />
        </div>
        <div className="flex justify-between text-sm text-gray-400">
          <motion.span>{currentStage}</motion.span>
          <motion.span className="font-mono tabular-nums">
            {useTransform(timeProgress, (value) => {
              const minutes = Math.floor(value / 60);
              const seconds = Math.floor(value % 60);
              return `${minutes}:${seconds.toString().padStart(2, '0')}`;
            })}
          </motion.span>
        </div>
      </motion.div>
    </div>
  );
}
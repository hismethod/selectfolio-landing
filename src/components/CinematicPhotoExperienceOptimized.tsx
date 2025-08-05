"use client";

import { motion, MotionValue, useTransform, AnimatePresence } from "framer-motion";
import { useMemo, useEffect, useState, useRef, memo } from "react";

interface CinematicPhotoExperienceOptimizedProps {
  scrollProgress: MotionValue<number>;
}

// 스크롤 타이밍 정의 - 그리드 스크롤 후 해결책 시퀀스
const SCROLL_SECTIONS = {
  // 그리드 스크롤 파트 - 화면을 꾽 채운 사진들이 스크롤
  GRID_SCROLL: { start: 0.0, end: 0.35 },          // 35% - 사진 그리드 스크롤
  GRID_PAUSE: { start: 0.35, end: 0.4 },           // 5% - 지심 적중 시간
  
  // 해결책 시퀀스
  AI_START: { start: 0.4, end: 0.45 },             // AI 시작 알림
  QUALITY_CHECK: { start: 0.45, end: 0.55 },       // 품질 검사 (흐릿한 사진 제거)
  DUPLICATE_REMOVAL: { start: 0.55, end: 0.7 },    // 중복 제거 (그룹화)
  FINAL_SELECTION: { start: 0.7, end: 0.85 },      // 최종 선별 (베스트컷)
  RESULT_DISPLAY: { start: 0.85, end: 1.0 },       // 완료 및 결과 표시
};

// 실제로는 이 사진들만 사용하지만, 무한 반복으로 수천 장처럼 보이게 함
const generateBasePhotos = (count: number) => {
  const icons = ['👰', '🤵', '💐', '💍', '🎉', '❤️', '📸', '🥂', '🎂', '💌'];
  const gradients = [
    'from-rose-400 to-pink-600',
    'from-purple-400 to-indigo-600',
    'from-blue-400 to-cyan-600',
    'from-amber-400 to-orange-600',
    'from-emerald-400 to-teal-600',
  ];
  
  return Array.from({ length: count }, (_, i) => {
    // 더 자연스러운 분포를 위한 시드 기반 랜덤
    const seed = i * 1337;
    const random = ((seed * 9301 + 49297) % 233280) / 233280;
    
    return {
      id: `photo-${i}`,
      icon: icons[i % icons.length],
      gradient: gradients[i % gradients.length],
      isBlurry: i % 3 === 0 || (i % 4 === 1 && random > 0.5), // 약 40% 흐릿한 사진
      isDuplicate: i % 5 < 3 && i % 3 !== 0,
      duplicateGroupId: i % 5 < 3 && i % 3 !== 0 ? Math.floor(i / 5) : undefined,
      isBestCut: i % 10 === 1 && i % 3 !== 0, // 10장의 베스트컷
      // InteractiveSolutionDemo처럼 위치 정보 추가
      initialX: (random - 0.5) * 1200,
      initialY: ((((i * 12345) % 233280) / 233280) - 0.5) * 800,
      initialRotate: (random - 0.5) * 45,
      initialScale: 0.6 + random * 0.4,
    };
  });
};

interface Photo {
  id: string;
  icon: string;
  gradient: string;
  isBlurry: boolean;
  isDuplicate: boolean;
  duplicateGroupId?: number;
  isBestCut: boolean;
  initialX: number;
  initialY: number;
  initialRotate: number;
  initialScale: number;
}

// InteractiveSolutionDemo 스타일의 사진 아이템 컴포넌트
const PhotoItem = memo(({ 
  photo, 
  index,
  totalPhotos,
  currentStep,
  removedPhotos,
  bestPhotos,
  scrollProgressValue
}: {
  photo: Photo;
  index: number;
  totalPhotos: number;
  currentStep: number;
  removedPhotos: Set<string>;
  bestPhotos: Photo[];
  scrollProgressValue: number;
}) => {
  const isBest = bestPhotos.some(p => p.id === photo.id);
  const isRemoved = removedPhotos.has(photo.id);
  
  // 그리드 위치 계산 (화면을 꾽 채우는 그리드)
  const gridCols = 16;
  const row = Math.floor(index / gridCols);
  const col = index % gridCols;
  const cellSize = 70;
  const gridX = (col - (gridCols - 1) / 2) * cellSize;
  const gridY = (row - Math.floor(totalPhotos / gridCols / 2)) * cellSize;
  
  // 위치 계산
  let x = 0;
  let y = 0;
  let scale = 1;
  let rotate = 0;
  let opacity = 1;
  
  if (currentStep === 0) {
    // 그리드 스크롤 - 화면을 꾽 채운 상태
    x = gridX;
    y = gridY;
    scale = 1;
    rotate = 0;
    opacity = 1;
  } else if (currentStep === 1) {
    // AI 시작 - 사진들이 흩어지기 시작
    x = photo.initialX;
    y = photo.initialY;
    rotate = photo.initialRotate;
    scale = photo.initialScale;
    opacity = 0.9;
  } else if (currentStep === 2) {
    // 품질 검사 중 - 조금 정리되기 시작
    x = photo.initialX * 0.8;
    y = photo.initialY * 0.8;
    rotate = photo.initialRotate * 0.5;
    scale = photo.initialScale * 0.9;
    opacity = 0.8;
  } else if (currentStep === 3) {
    // 중복 제거 - 다시 그리드로 정렬
    const reducedCols = 12;
    const reducedRow = Math.floor(index / reducedCols);
    const reducedCol = index % reducedCols;
    const reducedSpacing = 85;
    x = (reducedCol - (reducedCols - 1) / 2) * reducedSpacing;
    y = (reducedRow - Math.floor(totalPhotos / reducedCols / 2)) * reducedSpacing;
    scale = 0.8;
    rotate = 0;
  } else if (currentStep >= 4 && isBest) {
    // 최종 상태 - 베스트 사진만 중앙에 크게
    const bestIndex = bestPhotos.findIndex(p => p.id === photo.id);
    const bestCols = 5;
    const bestRow = Math.floor(bestIndex / bestCols);
    const bestCol = bestIndex % bestCols;
    const spacing = 150;
    x = (bestCol - (bestCols - 1) / 2) * spacing;
    y = (bestRow - 0.5) * spacing;
    scale = 1.5;
    rotate = 0;
  }
  
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: isRemoved ? 0 : opacity,
        scale: isRemoved ? 0 : scale,
        x,
        y,
        rotate,
        transition: {
          type: "spring",
          stiffness: 50,
          damping: 20,
          delay: index * 0.002,
          mass: 0.8
        }
      }}
      exit={{ opacity: 0, scale: 0 }}
      className="absolute left-1/2 top-1/2"
      style={{ 
        width: 65,
        height: 91,
        marginLeft: -32.5,
        marginTop: -45.5,
        zIndex: isBest && currentStep >= 4 ? 20 : 10
      }}
    >
      <div className={`w-full h-full rounded-lg overflow-hidden bg-gradient-to-br ${photo.gradient} 
                      flex items-center justify-center transform-gpu shadow-lg
                      ${isBest && currentStep >= 4 ? 'ring-4 ring-yellow-400 shadow-2xl shadow-yellow-400/50' : ''}`}>
        <span className="text-2xl opacity-80">{photo.icon}</span>
      </div>
      
      {/* 제거 표시 */}
      <AnimatePresence>
        {photo.isBlurry && scrollProgressValue > SCROLL_SECTIONS.QUALITY_CHECK.start && scrollProgressValue < SCROLL_SECTIONS.DUPLICATE_REMOVAL.end && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-red-500/50 backdrop-blur-[2px] rounded-lg flex items-center justify-center"
          >
            <span className="text-white text-3xl drop-shadow-lg">✕</span>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* 베스트 표시 */}
      {isBest && currentStep >= 4 && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}
          className="absolute -top-2 -right-2 bg-yellow-400 rounded-full w-8 h-8 flex items-center justify-center shadow-lg"
        >
          <span className="text-black font-bold text-sm">✓</span>
        </motion.div>
      )}
    </motion.div>
  );
});

PhotoItem.displayName = 'PhotoItem';

export default function CinematicPhotoExperienceOptimized({ scrollProgress }: CinematicPhotoExperienceOptimizedProps) {
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [removedPhotos, setRemovedPhotos] = useState<Set<string>>(new Set());
  const [scrollProgressValue, setScrollProgressValue] = useState(0);
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 실제 사진 데이터 - 화면을 꾽 채울 많은 사진
  const photos = useMemo(() => generateBasePhotos(isMobile ? 150 : 300), [isMobile]);
  const bestPhotos = useMemo(() => photos.filter(p => p.isBestCut), [photos]);
  
  // 그리드 설정
  const gridCols = isMobile ? 8 : 16;
  const gridRows = Math.ceil(photos.length / gridCols);
  
  // 가상의 총 사진 수 (표시용)
  const virtualPhotoCount = 1200;
  
  // 현재 단계 추적
  useEffect(() => {
    const unsubscribe = scrollProgress.on("change", (value) => {
      setScrollProgressValue(value);
      
      // 단계별 진행
      if (value < SCROLL_SECTIONS.GRID_SCROLL.end) {
        setCurrentStep(0); // 그리드 스크롤
      } else if (value < SCROLL_SECTIONS.AI_START.end) {
        setCurrentStep(1); // AI 시작 안내
      } else if (value < SCROLL_SECTIONS.QUALITY_CHECK.end) {
        setCurrentStep(2); // 품질 검사
      } else if (value < SCROLL_SECTIONS.DUPLICATE_REMOVAL.end) {
        setCurrentStep(3); // 중복 제거
      } else if (value < SCROLL_SECTIONS.FINAL_SELECTION.end) {
        setCurrentStep(4); // 최종 선별
      } else {
        setCurrentStep(5); // 완료
      }
      
      // 그리드 스크롤 중에는 모든 사진 표시, 이후 점진적 제거
      if (value < SCROLL_SECTIONS.AI_START.start) {
        setRemovedPhotos(new Set());
      } else if (value >= SCROLL_SECTIONS.QUALITY_CHECK.start && value < SCROLL_SECTIONS.QUALITY_CHECK.end) {
        // 품질 검사 - 흐릿한 사진 제거
        const removeRatio = (value - SCROLL_SECTIONS.QUALITY_CHECK.start) / 
                          (SCROLL_SECTIONS.QUALITY_CHECK.end - SCROLL_SECTIONS.QUALITY_CHECK.start);
        const toRemove = new Set<string>();
        photos.forEach((photo, index) => {
          if (photo.isBlurry && index < photos.length * removeRatio * 0.4) {
            toRemove.add(photo.id);
          }
        });
        setRemovedPhotos(toRemove);
      } else if (value >= SCROLL_SECTIONS.DUPLICATE_REMOVAL.start && value < SCROLL_SECTIONS.DUPLICATE_REMOVAL.end) {
        // 중복 제거
        const removeRatio = (value - SCROLL_SECTIONS.DUPLICATE_REMOVAL.start) / 
                          (SCROLL_SECTIONS.DUPLICATE_REMOVAL.end - SCROLL_SECTIONS.DUPLICATE_REMOVAL.start);
        const toRemove = new Set<string>();
        photos.forEach((photo, index) => {
          if (photo.isBlurry) {
            toRemove.add(photo.id);
          } else if (photo.isDuplicate && index < photos.length * (0.4 + removeRatio * 0.3)) {
            toRemove.add(photo.id);
          }
        });
        setRemovedPhotos(toRemove);
      } else if (value >= SCROLL_SECTIONS.FINAL_SELECTION.start) {
        // 최종 선별 - 베스트컷만 남김
        const keepRatio = (value - SCROLL_SECTIONS.FINAL_SELECTION.start) / 
                        (SCROLL_SECTIONS.FINAL_SELECTION.end - SCROLL_SECTIONS.FINAL_SELECTION.start);
        const toRemove = new Set<string>();
        photos.forEach((photo) => {
          if (!photo.isBestCut) {
            if (keepRatio > 0.5 || !photo.isDuplicate) {
              toRemove.add(photo.id);
            }
          }
        });
        setRemovedPhotos(toRemove);
      }
    });
    
    return () => unsubscribe();
  }, [scrollProgress, photos]);
  
  // 활성 사진 및 통계
  const activePhotos = photos.filter(p => !removedPhotos.has(p.id));

  // 시간 진행 (0:00 ~ 5:00) - AI 시작 후부터
  const timeProgress = useTransform(scrollProgress, [SCROLL_SECTIONS.AI_START.start, 1], [0, 300]);
  
  // 현재 단계별 정보
  const steps = [
    {
      title: `결혼식 사진 ${virtualPhotoCount.toLocaleString()}장...`,
      subtitle: "하나하나 다 확인하시겠습니까?",
      status: "",
      color: "from-gray-500 to-gray-700"
    },
    {
      title: "AI가 대신 해드립니다",
      subtitle: "5분이면 충분합니다",
      status: "AI 시작",
      color: "from-blue-400 to-purple-400"
    },
    {
      title: "AI가 1,200장을 분석 중...",
      subtitle: "얼굴 인식, 초점, 구도를 동시에 검사합니다",
      status: "품질 검사",
      color: "from-red-500 to-orange-500"
    },
    {
      title: "비슷한 구도를 비교 분석 중...",
      subtitle: "최고의 한 컷만 선별합니다",
      status: "중복 제거",
      color: "from-orange-500 to-yellow-500"
    },
    {
      title: "감동적인 순간을 선정 중...",
      subtitle: "10장의 베스트 컷을 만듭니다",
      status: "최종 선별",
      color: "from-yellow-500 to-green-500"
    },
    {
      title: "완료! 🎉",
      subtitle: `${virtualPhotoCount.toLocaleString()}장 → ${bestPhotos.length}장`,
      status: "선별 완료",
      color: "from-green-500 to-blue-500"
    }
  ];
  
  // 배경 어둡기 정도 - 단계별로 조절
  const bgDarkness = useTransform(scrollProgress, 
    [0, SCROLL_SECTIONS.AI_START.start, SCROLL_SECTIONS.QUALITY_CHECK.start, SCROLL_SECTIONS.FINAL_SELECTION.start],
    [0, 0.7, 0.8, 0.6]
  );
  
  // 그리드 스크롤 효과 - 사진들이 위로 스크롤
  const gridScrollY = useTransform(scrollProgress, 
    [0, SCROLL_SECTIONS.GRID_SCROLL.end],
    [800, -(gridRows * 70 - 800)] // 아래에서 위로 스크롤
  );
  
  // 텍스트 투명도 - 그리드 스크롤 중에만 표시
  const gridTextOpacity = useTransform(scrollProgress,
    [0, 0.05, SCROLL_SECTIONS.GRID_SCROLL.end - 0.05, SCROLL_SECTIONS.GRID_SCROLL.end],
    [0, 1, 1, 0]
  );

  return (
    <div ref={containerRef} className="relative w-full h-full bg-black">
      {/* 사진 그리드 - 고정된 뷰포트 */}
      <motion.div 
        className="absolute inset-0 overflow-hidden pointer-events-none z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div 
          className="absolute inset-0 flex items-center justify-center"
          style={{ y: currentStep === 0 ? gridScrollY : 0 }}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <AnimatePresence>
              {activePhotos.map((photo, index) => (
                <PhotoItem
                  key={photo.id}
                  photo={photo}
                  index={index}
                  totalPhotos={activePhotos.length}
                  currentStep={currentStep}
                  removedPhotos={removedPhotos}
                  bestPhotos={bestPhotos}
                  scrollProgressValue={scrollProgressValue}
                />
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
      
      {/* 시네마틱 배경 어둠기 */}
      <motion.div 
        className="absolute inset-0 bg-black pointer-events-none z-20"
        style={{ opacity: bgDarkness }}
      />

      {/* 중앙 텍스트 - 깨끗한 투명 스타일 */}
      <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
        <motion.div 
          className="text-center max-w-4xl px-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          {/* 그리드 스크롤 중 텍스트 */}
          <motion.div
            style={{ opacity: gridTextOpacity }}
            className="mb-8"
          >
            <h2 className="text-4xl md:text-7xl font-bold mb-6 drop-shadow-2xl"
                style={{ textShadow: '0 4px 40px rgba(0,0,0,1), 0 8px 80px rgba(0,0,0,0.9)' }}>
              결혼식 사진 <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-pink-600">{virtualPhotoCount.toLocaleString()}장</span>...
            </h2>
            <p className="text-xl md:text-2xl text-gray-100 drop-shadow-2xl"
               style={{ textShadow: '0 2px 30px rgba(0,0,0,1)' }}>
              하나하나 다 확인하시겠습니까?
            </p>
          </motion.div>
          
          {/* AI 시작 후 텍스트 */}
          {currentStep > 0 && (
            <>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-2xl"
                  style={{ textShadow: '0 4px 30px rgba(0,0,0,0.9), 0 8px 60px rgba(0,0,0,0.8)' }}>
                {currentStep === 1 && (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    {steps[currentStep].title}
                  </span>
                )}
                {currentStep > 1 && steps[currentStep].title}
              </h2>
              <p className="text-lg md:text-xl text-gray-300 mb-8 drop-shadow-xl"
                 style={{ textShadow: '0 2px 20px rgba(0,0,0,0.9)' }}>
                {steps[currentStep].subtitle}
              </p>
            </>
          )}
          
          {/* 진행 표시기 */}
          <div className="mt-8 max-w-xl mx-auto">
            <div className="relative h-3 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                style={{ width: useTransform(scrollProgress, [0, 1], ["0%", "100%"]) }}
              />
            </div>
            
            {/* 시간 표시 - AI 시작 후부터 */}
            <AnimatePresence>
              {currentStep > 0 && (
                <motion.div 
                  className="mt-4 flex justify-between text-sm text-gray-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <span>실제 소요 시간</span>
                  <TimeDisplay timeProgress={timeProgress} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* 통계 표시 */}
          <motion.div 
            className="mt-8 flex justify-center gap-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div>
              <motion.p className="text-3xl font-bold text-white">
                {activePhotos.length}
              </motion.p>
              <p className="text-sm text-gray-400">남은 사진</p>
            </div>
            <div>
              <motion.p className="text-3xl font-bold text-red-400">
                {removedPhotos.size}
              </motion.p>
              <p className="text-sm text-gray-400">제거된 사진</p>
            </div>
            {currentStep >= 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <motion.p className="text-3xl font-bold text-green-400">
                  10장
                </motion.p>
                <p className="text-sm text-gray-400">베스트컷</p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* 최종 CTA */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40"
        style={{ 
          opacity: useTransform(scrollProgress, [SCROLL_SECTIONS.RESULT_DISPLAY.start, SCROLL_SECTIONS.RESULT_DISPLAY.end], [0, 1])
        }}
      >
        <motion.div
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 rounded-xl shadow-2xl"
        >
          <p className="text-white font-bold text-lg">
            5분 만에 완료! 지금 바로 시작하세요 →
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

// 시간 표시 컴포넌트 - InteractiveSolutionDemo와 동일
function TimeDisplay({ timeProgress }: { timeProgress: MotionValue<number> }) {
  return (
    <motion.span className="font-mono">
      {useTransform(timeProgress, (value) => {
        const minutes = Math.floor(value / 60);
        const seconds = Math.floor(value % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
      })}
    </motion.span>
  );
}
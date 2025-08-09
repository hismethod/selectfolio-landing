"use client";

import { motion, MotionValue, useTransform, AnimatePresence } from "framer-motion";
import { useMemo, useEffect, useState, useRef, memo } from "react";
import Image from "next/image";
import { SafariBrowserSimple } from "./SafariBrowserSimple";

interface CinematicPhotoFlowProps {
  scrollProgress: MotionValue<number>;
}

// 스크롤 타이밍 - Safari 브라우저가 나타나고 사진이 들어감
const SCROLL_SECTIONS = {
  // Phase 1: 무한 스크롤 (50%) - 막막함을 느끼도록
  INFINITE_SCROLL: { start: 0.0, end: 0.5 },
  
  // Phase 2: 혼돈과 흩어짐 (20%) - 정리 불가능함을 강조
  SCATTER_CHAOS: { start: 0.5, end: 0.7 },
  
  // Phase 3: Safari 등장 (10%) - 브라우저가 나타남
  SAFARI_APPEARS: { start: 0.7, end: 0.8 },
  
  // Phase 4: 사진이 Safari로 (20%) - 모든 사진이 브라우저로 들어감
  INTO_SAFARI: { start: 0.8, end: 1.0 },
};

// 사진 데이터 생성
const generatePhotos = (count: number) => {
  const gradients = [
    'from-rose-300 to-rose-500',
    'from-blue-300 to-blue-500',
    'from-purple-300 to-purple-500',
    'from-amber-300 to-amber-500',
    'from-emerald-300 to-emerald-500',
    'from-pink-300 to-pink-500',
    'from-indigo-300 to-indigo-500',
    'from-cyan-300 to-cyan-500',
    'from-orange-300 to-orange-500',
    'from-teal-300 to-teal-500',
  ];
  
  const scenes = ['👰', '🤵', '💐', '💍', '🎉', '❤️', '📸', '🥂', '🎂', '💌', '👨‍👩‍👧', '🎊', '🌹', '💏', '🎁'];
  
  // 그룹 정의 (유사한 사진끼리)
  const groups = new Map<number, number[]>();
  const selectedPhotos = new Set<number>();
  
  return Array.from({ length: count }, (_, i) => {
    const groupId = Math.floor(i / 5); // 5개씩 그룹
    const indexInGroup = i % 5;
    const isSelected = indexInGroup === 2; // 각 그룹에서 3번째 사진 선택
    
    if (isSelected) {
      selectedPhotos.add(i);
    }
    
    if (!groups.has(groupId)) {
      groups.set(groupId, []);
    }
    groups.get(groupId)!.push(i);
    
    return {
      id: i,
      gradient: gradients[groupId % gradients.length],
      scene: scenes[groupId % scenes.length],
      groupId,
      indexInGroup,
      isSelected,
      quality: isSelected ? 1 : 0.6 + Math.random() * 0.3,
    };
  });
};

interface Photo {
  id: number;
  gradient: string;
  scene: string;
  groupId: number;
  indexInGroup: number;
  isSelected: boolean;
  quality: number;
}

// 개별 사진 컴포넌트 - 성능 최적화
const PhotoCard = memo(({ 
  photo, 
  index,
  phase,
  scrollValue,
  totalPhotos,
  windowHeight,
  selectedPhotos,
  isVisible
}: {
  photo: Photo;
  index: number;
  phase: number;
  scrollValue: number;
  totalPhotos: number;
  windowHeight: number;
  selectedPhotos: number[];
  isVisible: boolean;
}) => {
  const isSelected = selectedPhotos.includes(index);
  
  // Phase 1 이후에는 가시성 체크
  if (phase > 0 && !isVisible && !isSelected) {
    return null;
  }
  
  // 위치 계산
  let x = 0, y = 0, scale = 1, rotate = 0, opacity = 1, zIndex = 1;
  
  // Phase별 애니메이션
  if (phase === 0) {
    // 무한 스크롤 - 화면 전체를 채우는 그리드
    const windowWidth = typeof window !== 'undefined' ? window.innerWidth : 1920;
    const cellWidth = 120;
    const cellHeight = 168; // 3:4 비율
    const cols = Math.ceil(windowWidth / cellWidth);
    const row = Math.floor(index / cols);
    const col = index % cols;
    const scrollOffset = scrollValue * 15000; // 더 긴 스크롤
    
    // 화면 전체를 채우도록 위치 계산
    x = col * cellWidth - windowWidth / 2 + cellWidth / 2;
    y = row * cellHeight - scrollOffset + windowHeight;
    scale = 1;
    rotate = 0;
    opacity = 1;
    
    // 화면 밖으로 나간 사진은 다시 위로 순환
    if (y < -windowHeight * 2) {
      const totalRows = Math.ceil(totalPhotos / cols);
      y += totalRows * cellHeight;
    }
  } 
  else if (phase === 1) {
    // 흩어짐 - 막막함을 강조하는 랜덤 배치
    const spread = 500;
    const seed = index * 137.5; // 황금각을 사용한 균등 분포
    x = (Math.sin(seed) * spread);
    y = (Math.cos(seed * 0.7) * spread * 0.7);
    rotate = ((index * 15) % 60) - 30;
    scale = 0.6 + (index % 5) * 0.15;
    opacity = 0.9;
  }
  else if (phase === 2) {
    // Safari 등장 - 사진들은 흩어진 상태 유지
    const spread = 500;
    const seed = index * 137.5;
    x = (Math.sin(seed) * spread);
    y = (Math.cos(seed * 0.7) * spread * 0.7);
    rotate = ((index * 15) % 60) - 30;
    scale = 0.6 + (index % 5) * 0.15;
    opacity = 0.9;
  }
  else if (phase === 3) {
    // Safari로 수렴 - 모든 사진이 브라우저 중앙으로 빨려들어감
    const progress = (scrollValue - SCROLL_SECTIONS.INTO_SAFARI.start) / 
                    (SCROLL_SECTIONS.INTO_SAFARI.end - SCROLL_SECTIONS.INTO_SAFARI.start);
    
    // 시작 위치 (흩어진 상태)
    const startX = (Math.sin(index * 137.5) * 500);
    const startY = (Math.cos(index * 137.5 * 0.7) * 350);
    
    // 목표 위치 (Safari 브라우저 중앙으로)
    const targetX = (Math.random() - 0.5) * 20; // 브라우저 중앙에 약간의 랜덤성
    const targetY = -50; // 브라우저 중앙 높이
    
    x = startX * (1 - progress) + targetX * progress;
    y = startY * (1 - progress) + targetY * progress;
    scale = (0.6 + (index % 5) * 0.15) * (1 - progress * 0.9) + 0.02 * progress;
    rotate = (((index * 15) % 60) - 30) * (1 - progress);
    opacity = 0.9 * (1 - progress * 0.9); // 브라우저에 들어가면서 사라짐
    zIndex = totalPhotos - index;
  }
  
  return (
    <motion.div
      className="absolute"
      initial={{ opacity: 0 }}
      animate={{
        x,
        y,
        scale,
        rotate,
        opacity,
        zIndex,
      }}
      transition={{
        type: phase === 0 ? "tween" : "spring",
        duration: phase === 0 ? 0.3 : undefined,
        stiffness: phase === 0 ? undefined : 60,
        damping: phase === 0 ? undefined : 25,
        mass: phase === 0 ? undefined : 0.8,
      }}
      style={{
        width: phase === 0 ? 110 : 100,
        height: phase === 0 ? 154 : 140,
        willChange: 'transform, opacity',
      }}
    >
      <div className={`w-full h-full rounded-lg bg-gradient-to-br ${photo.gradient} 
                      flex items-center justify-center shadow-xl
                      ${isSelected && phase >= 3 ? 'ring-2 ring-yellow-400' : ''}`}>
        <span className="text-3xl">{photo.scene}</span>
      </div>
      
    </motion.div>
  );
});

PhotoCard.displayName = 'PhotoCard';

// PhotoCard의 props 비교 함수 - 불필요한 리렌더링 방지
const areEqual = (prevProps: Parameters<typeof PhotoCard>[0], nextProps: Parameters<typeof PhotoCard>[0]) => {
  // phase가 변하면 리렌더링
  if (prevProps.phase !== nextProps.phase) return false;
  
  // 가시성이 변하면 리렌더링
  if (prevProps.isVisible !== nextProps.isVisible) return false;
  
  // phase 0에서는 scrollValue 변화 감지
  if (prevProps.phase === 0 && Math.abs(prevProps.scrollValue - nextProps.scrollValue) > 0.01) {
    return false;
  }
  
  // phase 5, 6에서는 선택된 사진만 업데이트
  if ((prevProps.phase === 5 || prevProps.phase === 6) && 
      prevProps.selectedPhotos.includes(prevProps.index)) {
    return Math.abs(prevProps.scrollValue - nextProps.scrollValue) < 0.01;
  }
  
  return true;
};

const OptimizedPhotoCard = memo(PhotoCard, areEqual);


export default function CinematicPhotoFlow({ scrollProgress }: CinematicPhotoFlowProps) {
  const [windowHeight, setWindowHeight] = useState(1080);
  const [windowWidth, setWindowWidth] = useState(1920);
  const [phase, setPhase] = useState(0);
  const [scrollValue, setScrollValue] = useState(0);
  
  // 화면 크기에 따라 사진 개수 계산
  const photoCount = useMemo(() => {
    const cellWidth = 120;
    const cellHeight = 168;
    const cols = Math.ceil(windowWidth / cellWidth);
    const rows = Math.ceil(windowHeight / cellHeight) + 20; // 여유분 추가
    return cols * rows;
  }, [windowWidth, windowHeight]);
  
  // 사진 데이터
  const photos = useMemo(() => generatePhotos(Math.max(200, photoCount)), [photoCount]);
  const selectedPhotos = useMemo(() => 
    photos.filter(p => p.isSelected).map(p => p.id), 
    [photos]
  );
  
  
  // Phase에 따라 표시할 사진 결정 (눈속임 최적화)
  const visiblePhotosIndices = useMemo(() => {
    if (phase === 0) {
      // 그리드에서는 모든 사진 표시
      return new Set(photos.map((_, i) => i));
    } else if (phase === 1) {
      // 흩어짐 - 30% 만 표시 (더 깔끔하게)
      return new Set(photos.map((_, i) => i).filter(i => i % 3 === 0));
    } else if (phase === 2 || phase === 3) {
      // AI 정렬 & 그룹화 - 40% 만 표시
      return new Set(photos.map((_, i) => i).filter(i => i % 5 < 2));
    } else {
      // 선택 이후 - 선택된 사진과 주변 일부만
      const visible = new Set(selectedPhotos);
      // 배경용으로 20% 추가
      photos.forEach((_, i) => {
        if (i % 5 === 0 && !visible.has(i)) {
          visible.add(i);
        }
      });
      return visible;
    }
  }, [phase, photos, selectedPhotos]);
  
  // 윈도우 크기 추적
  useEffect(() => {
    const updateSize = () => {
      setWindowHeight(window.innerHeight);
      setWindowWidth(window.innerWidth);
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);
  
  // 스크롤 진행 추적
  useEffect(() => {
    const unsubscribe = scrollProgress.on("change", (value) => {
      setScrollValue(value);
      
      // Phase 결정 (4단계)
      if (value < SCROLL_SECTIONS.SCATTER_CHAOS.start) {
        setPhase(0); // 무한 스크롤
      } else if (value < SCROLL_SECTIONS.SAFARI_APPEARS.start) {
        setPhase(1); // 흩어짐
      } else if (value < SCROLL_SECTIONS.INTO_SAFARI.start) {
        setPhase(2); // Safari 등장
      } else {
        setPhase(3); // Safari로 수렴
      }
    });
    
    return () => unsubscribe();
  }, [scrollProgress]);
  
  // 배경 어둡기 - 처음 선명 -> 중간 어둡게 -> 마지막 다시 선명
  const bgOpacity = useTransform(scrollProgress,
    [0, 0.2, 0.5, 0.8, 0.95, 1],
    [0, 0.3, 0.7, 0.6, 0.2, 0]
  );
  
  // 메시지 텍스트 - 막막함에서 솔루션으로
  const messages = [
    { title: "3,500장의 사진...", subtitle: "스튜디오로 보낼 사진을 골라야 합니다" },  // phase 0: 무한 스크롤
    { title: "이 많은 사진을 언제 다...", subtitle: "흐릿한 사진, 눈 감은 사진, 비슷한 구도들..." },  // phase 1: 막막함
    { title: "AI가 모두 처리합니다", subtitle: "단 5분이면 베스트컷 선별 완료" },  // phase 2: Safari 등장
    { title: "", subtitle: "" },  // phase 3: 사진이 Safari로 들어가는 중
  ];
  
  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      
      {/* 사진 컨테이너 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <AnimatePresence>
          {photos.map((photo, index) => (
            <OptimizedPhotoCard
              key={photo.id}
              photo={photo}
              index={index}
              phase={phase}
              scrollValue={scrollValue}
              totalPhotos={photos.length}
              windowHeight={windowHeight}
              selectedPhotos={selectedPhotos}
              isVisible={visiblePhotosIndices.has(index)}
            />
          ))}
        </AnimatePresence>
      </div>
      
      {/* 배경 오버레이 - 동적으로 변하는 어둡기 효과 */}
      <motion.div 
        className="absolute inset-0 bg-black pointer-events-none z-30"
        style={{ opacity: bgOpacity }}
      />
      
      {/* Safari 브라우저 - phase 2에서 등장 */}
      {phase >= 2 && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center z-35 pointer-events-none"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ 
            scale: phase >= 2 ? 1 : 0,
            opacity: phase >= 2 ? 1 : 0,
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="w-[90%] max-w-6xl">
            <SafariBrowserSimple url="app.selectfolio.ai">
              <div className="h-[600px] bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                {phase === 3 && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-center"
                  >
                    <div className="text-6xl mb-4">📸</div>
                    <p className="text-2xl text-gray-700 font-medium">사진 업로드 중...</p>
                    <motion.div 
                      className="mt-4 w-64 h-2 bg-gray-200 rounded-full overflow-hidden mx-auto"
                    >
                      <motion.div
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.5, ease: "linear" }}
                      />
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </SafariBrowserSimple>
          </div>
        </motion.div>
      )}
      
      {/* 텍스트 오버레이 */}
      <motion.div 
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-40"
        animate={{
          y: phase >= 2 ? -250 : 0,
          opacity: phase === 3 ? 0 : 1
        }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        <div className="text-center relative max-w-5xl px-6">
          <motion.h2 
            className="text-5xl md:text-7xl font-bold mb-4 text-white relative"
            key={`title-${phase}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {messages[phase].title}
          </motion.h2>
          <motion.p 
            className="text-xl md:text-2xl text-gray-300 relative"
            key={`subtitle-${phase}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {messages[phase].subtitle}
          </motion.p>
        </div>
      </motion.div>
      
      {/* 스크롤 힌트 (처음에만) */}
      {phase === 0 && (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 z-50"
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="flex flex-col items-center gap-2">
            <motion.span 
              className="text-sm"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              계속 스크롤하세요
            </motion.span>
            <motion.div
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M12 5v14M5 12l7 7 7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
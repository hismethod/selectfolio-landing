"use client";

import { motion, MotionValue, useTransform, AnimatePresence } from "framer-motion";
import { useMemo, useEffect, useState, useRef, memo } from "react";
import Image from "next/image";

interface CinematicPhotoFlowProps {
  scrollProgress: MotionValue<number>;
}

// 확장된 스크롤 타이밍 - 더 천천히 진행
const SCROLL_SECTIONS = {
  // Phase 1: 무한 스크롤 (50%) - 더 길게
  INFINITE_SCROLL: { start: 0.0, end: 0.5 },
  
  // Phase 2: 혼돈과 흩어짐 (10%)
  SCATTER_CHAOS: { start: 0.5, end: 0.6 },
  
  // Phase 3: AI 정렬 시작 (8%)
  AI_ORGANIZE: { start: 0.6, end: 0.68 },
  
  // Phase 4: 그룹화 (8%)
  GROUP_SIMILAR: { start: 0.68, end: 0.76 },
  
  // Phase 5: 선택 (8%)
  SELECT_BEST: { start: 0.76, end: 0.84 },
  
  // Phase 6: 폴더로 모으기 (8%)
  COLLECT_FOLDER: { start: 0.84, end: 0.92 },
  
  // Phase 7: ZIP 생성 (8%)
  CREATE_ZIP: { start: 0.92, end: 1.0 },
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

// 개별 사진 컴포넌트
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
  photo: any;
  index: number;
  phase: number;
  scrollValue: number;
  totalPhotos: number;
  windowHeight: number;
  selectedPhotos: number[];
  isVisible: boolean;
}) => {
  const isSelected = selectedPhotos.includes(index);
  const selectedIndex = selectedPhotos.indexOf(index);
  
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
    // 흩어짐 - 혼돈
    const angle = (index / totalPhotos) * Math.PI * 2;
    const radius = 200 + (index % 5) * 100;
    x = Math.cos(angle) * radius;
    y = Math.sin(angle) * radius;
    rotate = (index * 47) % 360;
    scale = 0.6 + (index % 3) * 0.2;
    opacity = 0.9;
  }
  else if (phase === 2) {
    // AI 정렬 시작
    const gridCols = 8;
    const gridRow = Math.floor(index / gridCols);
    const gridCol = index % gridCols;
    x = (gridCol - 3.5) * 100;
    y = (gridRow - 2) * 120;
    rotate = 0;
    scale = 0.8;
    opacity = 0.85;
  }
  else if (phase === 3) {
    // 그룹화 - 유사한 사진끼리 모임
    const groupX = (photo.groupId % 4 - 1.5) * 250;
    const groupY = (Math.floor(photo.groupId / 4) - 1) * 200;
    const offsetX = (photo.indexInGroup - 2) * 30;
    const offsetY = photo.indexInGroup * 5;
    
    x = groupX + offsetX;
    y = groupY + offsetY;
    rotate = photo.indexInGroup * 3 - 6;
    scale = photo.isSelected ? 0.9 : 0.75;
    opacity = photo.isSelected ? 1 : 0.7;
    zIndex = photo.isSelected ? 10 : photo.indexInGroup;
  }
  else if (phase === 4) {
    // 선택 - 베스트샷만 앞으로
    if (isSelected) {
      const cols = 5;
      const row = Math.floor(selectedIndex / cols);
      const col = selectedIndex % cols;
      x = (col - 2) * 140;
      y = (row - 0.5) * 180;
      scale = 1.2;
      rotate = 0;
      opacity = 1;
      zIndex = 20;
    } else {
      // 선택되지 않은 사진은 뒤로 희미하게
      x = photo.groupId * 10 - 200;
      y = photo.groupId * 5;
      scale = 0.4;
      opacity = 0.2;
      zIndex = 1;
    }
  }
  else if (phase === 5) {
    // 폴더로 모으기
    if (isSelected) {
      // 폴더 중앙으로 수렴
      const progress = (scrollValue - SCROLL_SECTIONS.COLLECT_FOLDER.start) / 
                      (SCROLL_SECTIONS.COLLECT_FOLDER.end - SCROLL_SECTIONS.COLLECT_FOLDER.start);
      const targetX = 0;
      const targetY = 50;
      
      x = x * (1 - progress) + targetX * progress;
      y = y * (1 - progress) + targetY * progress;
      scale = 1.2 * (1 - progress) + 0.3 * progress;
      rotate = selectedIndex * 2 * (1 - progress);
      opacity = 1;
      zIndex = 20 - selectedIndex;
    } else {
      opacity = 0;
    }
  }
  else if (phase === 6) {
    // ZIP 생성
    if (isSelected) {
      x = 0;
      y = 50;
      scale = 0.1;
      rotate = 0;
      opacity = 0.5;
      zIndex = 1;
    } else {
      opacity = 0;
    }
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
        type: "spring",
        stiffness: phase === 0 ? 100 : 50,
        damping: phase === 0 ? 30 : 20,
        mass: phase === 0 ? 0.5 : 1,
      }}
      style={{
        width: phase === 0 ? 110 : 100,
        height: phase === 0 ? 154 : 140,
      }}
    >
      <div className={`w-full h-full rounded-lg bg-gradient-to-br ${photo.gradient} 
                      flex items-center justify-center shadow-xl
                      ${isSelected && phase >= 3 ? 'ring-2 ring-yellow-400' : ''}`}>
        <span className="text-3xl">{photo.scene}</span>
      </div>
      
      {/* 선택 마크 */}
      {isSelected && phase >= 4 && phase < 6 && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full 
                     flex items-center justify-center shadow-lg"
        >
          <span className="text-white font-bold">✓</span>
        </motion.div>
      )}
    </motion.div>
  );
});

PhotoCard.displayName = 'PhotoCard';

// 폴더 아이콘 컴포넌트
const FolderIcon = ({ progress }: { progress: number }) => {
  return (
    <motion.div
      className="absolute"
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: progress > 0.85 ? 1 : 0,
        scale: progress > 0.85 ? 1 + (progress - 0.85) * 2 : 0,
        y: 0,
      }}
      transition={{ type: "spring", stiffness: 100 }}
      style={{ zIndex: 30 }}
    >
      <div className="relative">
        {/* 폴더 본체 */}
        <div className="w-48 h-36 bg-gradient-to-br from-yellow-400 to-amber-500 
                        rounded-lg shadow-2xl flex items-center justify-center">
          <span className="text-6xl">📁</span>
        </div>
        
        {/* ZIP 변환 애니메이션 */}
        {progress > 0.95 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-500 
                       rounded-lg flex items-center justify-center"
          >
            <span className="text-6xl">🗜️</span>
            <motion.span 
              className="absolute bottom-2 right-2 text-white font-bold text-sm"
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1 }}
            >
              ZIP
            </motion.span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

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
  
  // 파티클 효과를 위한 상태
  const [showParticles, setShowParticles] = useState(false);
  
  // Phase에 따라 표시할 사진 결정 (눈속임 최적화)
  const visiblePhotosIndices = useMemo(() => {
    if (phase === 0) {
      // 그리드에서는 모든 사진 표시
      return new Set(photos.map((_, i) => i));
    } else if (phase === 1) {
      // 흩어짐 - 50% 만 표시 (균등 분포)
      return new Set(photos.map((_, i) => i).filter(i => i % 2 === 0));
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
      
      // Phase 결정
      if (value < SCROLL_SECTIONS.SCATTER_CHAOS.start) {
        setPhase(0); // 무한 스크롤
        setShowParticles(false);
      } else if (value < SCROLL_SECTIONS.AI_ORGANIZE.start) {
        setPhase(1); // 흩어짐
        setShowParticles(true);
      } else if (value < SCROLL_SECTIONS.GROUP_SIMILAR.start) {
        setPhase(2); // AI 정렬
        setShowParticles(true);
      } else if (value < SCROLL_SECTIONS.SELECT_BEST.start) {
        setPhase(3); // 그룹화
        setShowParticles(false);
      } else if (value < SCROLL_SECTIONS.COLLECT_FOLDER.start) {
        setPhase(4); // 선택
        setShowParticles(false);
      } else if (value < SCROLL_SECTIONS.CREATE_ZIP.start) {
        setPhase(5); // 폴더로 모으기
        setShowParticles(false);
      } else {
        setPhase(6); // ZIP 생성
        setShowParticles(false);
      }
    });
    
    return () => unsubscribe();
  }, [scrollProgress]);
  
  // 배경 어둡기
  const bgOpacity = useTransform(scrollProgress,
    [0, 0.45, 0.5, 0.92, 1],
    [0, 0, 0.7, 0.7, 0.9]
  );
  
  // 메시지 텍스트
  const messages = [
    { title: "결혼식 사진 1,200장", subtitle: "끝없이 스크롤되는 추억들..." },
    { title: "너무 많은 사진들", subtitle: "어디서부터 정리해야 할까요?" },
    { title: "AI가 시작합니다", subtitle: "모든 사진을 분석 중..." },
    { title: "유사한 사진 그룹화", subtitle: "비슷한 구도와 순간들을 찾아냅니다" },
    { title: "베스트 컷 선별", subtitle: "각 순간의 최고의 한 장을 선택합니다" },
    { title: "선별된 사진 수집", subtitle: "특별한 순간들을 하나로 모읍니다" },
    { title: "완료!", subtitle: "1,200장 → 10장의 베스트 컷" },
  ];
  
  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      {/* AI 파티클 효과 */}
      {showParticles && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => {
            // Use deterministic values based on index
            const startX = ((i * 41) % windowWidth);
            const startY = ((i * 67) % windowHeight);
            const duration = 3 + (i % 2);
            const delay = (i % 2) * 0.5;
            
            return (
              <motion.div
                key={`particle-${i}`}
                className="absolute w-1 h-1 bg-blue-400 rounded-full"
                initial={{ 
                  x: startX,
                  y: startY,
                  opacity: 0
                }}
                animate={{
                  x: [
                    startX,
                    ((i * 79) % windowWidth),
                    ((i * 103) % windowWidth),
                    startX
                  ],
                  y: [
                    startY,
                    ((i * 89) % windowHeight),
                    ((i * 113) % windowHeight),
                    startY
                  ],
                  opacity: [0, 0.8, 0.8, 0],
                  scale: [0, 1.5, 1.5, 0]
                }}
                transition={{
                  duration: duration,
                  repeat: Infinity,
                  delay: delay,
                  ease: "linear"
                }}
              />
            );
          })}
        </div>
      )}
      
      {/* AI 스캔 라인 효과 */}
      {phase === 2 && (
        <motion.div
          className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent pointer-events-none"
          initial={{ top: -10 }}
          animate={{ top: windowHeight + 10 }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{ zIndex: 50 }}
        />
      )}
      {/* 사진 컨테이너 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <AnimatePresence>
          {photos.map((photo, index) => (
            <PhotoCard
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
        
        {/* 폴더 아이콘 */}
        <FolderIcon progress={scrollValue} />
      </div>
      
      {/* 배경 오버레이 */}
      <motion.div 
        className="absolute inset-0 bg-black pointer-events-none"
        style={{ opacity: bgOpacity }}
      />
      
      {/* 텍스트 오버레이 */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-40">
        <div className="text-center">
          {/* Phase 인디케이터 */}
          {phase > 0 && phase < 6 && (
            <motion.div
              className="absolute -top-20 left-1/2 -translate-x-1/2 flex gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <motion.div
                  key={`indicator-${i}`}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i <= phase ? 'bg-purple-400' : 'bg-gray-600'
                  }`}
                  animate={{
                    scale: i === phase ? [1, 1.5, 1] : 1
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: i === phase ? Infinity : 0
                  }}
                />
              ))}
            </motion.div>
          )}
          <motion.h2 
            className="text-5xl md:text-7xl font-bold mb-4 text-white"
            key={`title-${phase}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: phase < 6 ? 1 : 0.3 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {messages[phase].title}
          </motion.h2>
          <motion.p 
            className="text-xl md:text-2xl text-gray-300"
            key={`subtitle-${phase}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: phase < 6 ? 1 : 0.5 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {messages[phase].subtitle}
          </motion.p>
          
          {/* 진행 바 */}
          <motion.div 
            className="mt-8 w-64 h-2 bg-gray-800 rounded-full mx-auto overflow-hidden relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: phase > 0 ? 1 : 0 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 relative"
              style={{ width: useTransform(scrollProgress, [0.4, 1], ["0%", "100%"]) }}
            >
              {/* 진행바 끝 글로우 효과 */}
              <motion.div
                className="absolute right-0 top-0 w-4 h-full bg-white/50 blur-md"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </motion.div>
            
            {/* 퍼센트 표시 */}
            {phase > 1 && phase < 6 && (
              <motion.span
                className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-gray-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {Math.round(((phase - 1) / 5) * 100)}%
              </motion.span>
            )}
          </motion.div>
          
          {/* 최종 CTA */}
          {phase === 6 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-12"
            >
              <a href="#cta-section" 
                 className="inline-flex items-center justify-center px-8 py-4 
                           bg-gradient-to-r from-purple-600 to-pink-600 
                           hover:from-purple-700 hover:to-pink-700 
                           text-white font-medium rounded-xl 
                           transition-all transform hover:scale-[1.02]">
                지금 시작하기 →
              </a>
            </motion.div>
          )}
        </div>
      </div>
      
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
      
      {/* 사운드 인디케이터 (시뮬레이션) */}
      {phase === 2 && (
        <motion.div
          className="absolute top-8 right-8 flex items-center gap-2 text-cyan-400 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2 }}
        >
          <motion.div
            className="flex gap-1"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 0.5, repeat: Infinity }}
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={`sound-${i}`}
                className="w-1 h-4 bg-cyan-400"
                animate={{ height: [16, 8 + (i * 4), 16] }}
                transition={{ duration: 0.3, repeat: Infinity, delay: i * 0.1 }}
              />
            ))}
          </motion.div>
          <span className="text-xs">AI 분석 중...</span>
        </motion.div>
      )}
    </div>
  );
}
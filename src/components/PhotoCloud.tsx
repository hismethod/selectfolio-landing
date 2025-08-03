"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import Image from "next/image";
import { useMemo, useEffect, useState } from "react";
import { PHOTO_COUNTS, ANIMATION_TIMINGS, ANIMATION_PHYSICS, DIMENSIONS } from "@/constants/animation";

interface PhotoCloudProps {
  photoUrls: string[];
  scrollProgress: MotionValue<number>;
}

interface PhotoItemProps {
  src: string;
  index: number;
  scrollProgress: MotionValue<number>;
  totalPhotos: number;
}

function PhotoItem({ src, index, scrollProgress, totalPhotos }: PhotoItemProps) {
  // 각 사진마다 고유한 랜덤 값 생성
  const randomValues = useMemo(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    
    // Wave 패턴으로 cascade 효과 - 물결처럼 떨어지는 효과
    const waveColumn = index % 10; // 10개 열로 나누기
    const waveRow = Math.floor(index / 10);
    const waveDelay = (waveColumn * 0.02) + (waveRow * 0.03); // 열과 행에 따른 지연
    const randomDelay = Math.random() * 0.02; // 약간의 랜덤성
    
    // 중앙에서 바깥으로 퍼지는 효과
    const centerX = 5;
    const distanceFromCenter = Math.abs(waveColumn - centerX);
    const spreadFactor = distanceFromCenter * 0.15;
    
    return {
      xOffset: (Math.random() - 0.5) * (isMobile ? 800 : ANIMATION_PHYSICS.SCATTER_RANGE * 1.2) + 
               (waveColumn - centerX) * 100, // 열 기반 분산
      yOffset: -800 - Math.random() * ANIMATION_PHYSICS.Y_SCATTER_RANGE - waveRow * 50, // 더 높은 시작점
      rotation: (Math.random() - 0.5) * (isMobile ? 60 : ANIMATION_PHYSICS.ROTATION_RANGE * 2),
      scale: 0.5 + Math.random() * 0.7,
      zIndex: Math.floor(Math.random() * 200), // 더 많은 레이어
      cascadeDelay: waveDelay + randomDelay + spreadFactor * 0.1,
      fallSpeed: 0.7 + Math.random() * 0.5,
      wobble: Math.random() * 20 - 10, // 좌우 흔들림
    };
  }, [index, totalPhotos]);

  // 스크롤에 따른 애니메이션 값
  const { PHOTO_CLOUD } = ANIMATION_TIMINGS;

  // 그룹화된 위치 계산 (모바일/데스크탑 대응)
  const groupIndex = Math.floor(index / (totalPhotos / 3));
  const isMobileDevice = typeof window !== 'undefined' && window.innerWidth < 768;
  const groupPositions = [
    { x: isMobileDevice ? -150 : -400, y: isMobileDevice ? -80 : -150 }, // 신부 단독
    { x: 0, y: 0 },                                                      // 신랑신부
    { x: isMobileDevice ? 150 : 400, y: isMobileDevice ? 80 : 150 },    // 가족 및 친구
  ];
  const groupPos = groupPositions[groupIndex] || groupPositions[1];

  // Cascade 효과를 위한 진입 타이밍 계산 - 배경과 연속성
  const appearStart = PHOTO_CLOUD.APPEAR_START + randomValues.cascadeDelay * 0.1;
  const appearEnd = appearStart + 0.15; // 더 긴 진입 시간
  
  // 좌우 흔들림 효과 추가
  const wobbleX = useTransform(
    scrollProgress,
    [appearStart, appearEnd, PHOTO_CLOUD.SCATTER_END],
    [0, randomValues.wobble, 0]
  );
  
  const baseX = useTransform(
    scrollProgress,
    [
      appearStart,
      appearEnd,
      PHOTO_CLOUD.SCATTER_START,
      PHOTO_CLOUD.SCATTER_END,
      PHOTO_CLOUD.GROUP_START,
      PHOTO_CLOUD.GROUP_END,
      PHOTO_CLOUD.ORGANIZE_START
    ],
    [
      randomValues.xOffset * 0.8, 
      randomValues.xOffset,
      randomValues.xOffset * 1.2,
      randomValues.xOffset * 0.8, 
      randomValues.xOffset * 0.4, 
      groupPos.x + (Math.random() - 0.5) * 50, 
      groupPos.x
    ]
  );
  
  // 최종 x 값은 base + wobble
  const x = useTransform(() => baseX.get() + wobbleX.get());

  // Y 위치 - 더 혼란스럽고 어려운 움직임
  const y = useTransform(
    scrollProgress,
    [
      appearStart,
      appearStart + 0.03,
      appearEnd,
      PHOTO_CLOUD.SCATTER_START,
      PHOTO_CLOUD.SCATTER_END,
      PHOTO_CLOUD.SCATTER_END + 0.1, // 여기서 잠시 멈춤
      PHOTO_CLOUD.GROUP_START,
      PHOTO_CLOUD.GROUP_END,
      PHOTO_CLOUD.ORGANIZE_START
    ],
    [
      randomValues.yOffset - 300, // 더 높은 곳에서 시작
      randomValues.yOffset,
      randomValues.yOffset + 300 * randomValues.fallSpeed,
      randomValues.yOffset + 400 + Math.sin(index * 0.5) * 100,
      randomValues.yOffset + 300 + Math.cos(index * 0.3) * 150, // 혼란스러운 움직임
      randomValues.yOffset + 250,
      randomValues.yOffset * 0.3,
      groupPos.y + (Math.random() - 0.5) * 30,
      groupPos.y
    ]
  );

  const rotate = useTransform(
    scrollProgress,
    [
      appearStart,
      appearEnd,
      PHOTO_CLOUD.SCATTER_START,
      PHOTO_CLOUD.SCATTER_END,
      PHOTO_CLOUD.GROUP_START,
      PHOTO_CLOUD.GROUP_END,
      PHOTO_CLOUD.ORGANIZE_START
    ],
    [
      randomValues.rotation * 0.5, 
      randomValues.rotation,
      randomValues.rotation * 1.5,
      randomValues.rotation * 0.8, 
      randomValues.rotation * 0.3, 
      5, 
      0
    ]
  );

  const scale = useTransform(
    scrollProgress,
    [
      appearStart,
      appearEnd,
      PHOTO_CLOUD.SCATTER_END,
      PHOTO_CLOUD.GROUP_START,
      PHOTO_CLOUD.GROUP_END,
      PHOTO_CLOUD.ORGANIZE_START
    ],
    [
      randomValues.scale * 0.8,
      randomValues.scale,
      randomValues.scale * 1.1,
      0.9,
      0.95,
      1
    ]
  );
  
  const opacity = useTransform(
    scrollProgress,
    [appearStart, appearStart + 0.02, appearEnd, PHOTO_CLOUD.GROUP_START, 0.9],
    [0.3, 0.8, 1, 1, 0.3] // 배경에서 연속성 있게 시작
  );

  // Best 컷 강조 (각 그룹에서 첫 번째 사진)
  const isBestCut = index % Math.floor(totalPhotos / 3) === 0;
  const borderOpacity = useTransform(
    scrollProgress,
    [PHOTO_CLOUD.GROUP_END - 0.1, PHOTO_CLOUD.GROUP_END],
    [0, isBestCut ? 1 : 0]
  );

  const zIndex = useTransform(
    scrollProgress,
    [PHOTO_CLOUD.GROUP_END - 0.1, PHOTO_CLOUD.GROUP_END],
    [randomValues.zIndex, isBestCut ? 100 : randomValues.zIndex]
  );

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        zIndex,
        transform: "translate3d(0, 0, 0)", // GPU 가속
      }}
    >
      <div className="relative">
        <motion.div
          className="absolute inset-0 border-4 border-yellow-400 rounded-lg"
          style={{ opacity: borderOpacity }}
        />
        <div className={`relative w-20 h-28 md:w-28 md:h-40 bg-gray-800 rounded-lg overflow-hidden shadow-2xl transition-shadow duration-300`}>
          {/* 더 다양한 웨딩 사진 스타일 */}
          <div className={`w-full h-full flex items-center justify-center relative ${
            index % 7 === 0 ? 'bg-gradient-to-br from-gray-600 to-gray-800' :
            index % 7 === 1 ? 'bg-gradient-to-br from-gray-700 to-gray-900' :
            index % 7 === 2 ? 'bg-gradient-to-br from-gray-800 to-black' :
            index % 7 === 3 ? 'bg-gradient-to-br from-gray-500 to-gray-700' :
            index % 7 === 4 ? 'bg-gradient-to-br from-gray-400 to-gray-600' :
            index % 7 === 5 ? 'bg-gradient-to-br from-gray-900 to-gray-700' :
            'bg-gradient-to-br from-gray-600 to-gray-900'
          }`}>
            {/* 웨딩 사진 느낌의 아이콘/패턴 */}
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              {index % 4 === 0 && <div className="text-6xl">👰</div>}
              {index % 4 === 1 && <div className="text-6xl">🤵</div>}
              {index % 4 === 2 && <div className="text-6xl">💐</div>}
              {index % 4 === 3 && <div className="text-6xl">💍</div>}
            </div>
            <span className="text-gray-400 text-[10px] opacity-40 relative z-10">#{index + 1}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PhotoCloud({ photoUrls, scrollProgress }: PhotoCloudProps) {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 사진 배열 생성
  const photos = useMemo(() => 
    Array.from({ length: isMobile ? PHOTO_COUNTS.MOBILE : PHOTO_COUNTS.DESKTOP }, (_, i) => `photo-${i}`),
    [isMobile]
  );

  // 중앙 텍스트 opacity - 단계별로 다른 메시지
  const { PHOTO_CLOUD } = ANIMATION_TIMINGS;
  const textOpacity = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START,
      PHOTO_CLOUD.APPEAR_END,
      PHOTO_CLOUD.SCATTER_END - 0.1,
      PHOTO_CLOUD.SCATTER_END
    ],
    [0, 1, 1, 0]
  );
  
  // 두 번째 텍스트 - 어려움 강조
  const secondTextOpacity = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.SCATTER_START + 0.1,
      PHOTO_CLOUD.SCATTER_START + 0.15,
      PHOTO_CLOUD.GROUP_START - 0.1,
      PHOTO_CLOUD.GROUP_START - 0.05
    ],
    [0, 1, 1, 0]
  );

  // 그룹 라벨 opacity - 훨씬 늦게 나타남
  const groupLabelOpacity = useTransform(
    scrollProgress,
    [PHOTO_CLOUD.ORGANIZE_START, PHOTO_CLOUD.ORGANIZE_START + 0.05],
    [0, 1]
  );

  // 배경 blur 효과
  const backgroundBlur = useTransform(
    scrollProgress,
    [PHOTO_CLOUD.APPEAR_START, PHOTO_CLOUD.APPEAR_END, PHOTO_CLOUD.SCATTER_END],
    [0, 5, 0]
  );

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* 어두운 배경 오버레이 - 사진이 떨어질 때 점진적으로 어두워짐 */}
      <motion.div 
        className="absolute inset-0 bg-black pointer-events-none"
        style={{
          opacity: useTransform(
            scrollProgress,
            [PHOTO_CLOUD.APPEAR_START, PHOTO_CLOUD.APPEAR_END, PHOTO_CLOUD.GROUP_START],
            [0, 0.3, 0]
          )
        }}
      />
      
      {/* 사진들 */}
      <motion.div 
        className="relative w-full h-full"
        style={{
          filter: useTransform(backgroundBlur, (value) => `blur(${value}px)`)
        }}
      >
        {photos.map((photo, index) => (
          <PhotoItem
            key={photo}
            src={photo}
            index={index}
            scrollProgress={scrollProgress}
            totalPhotos={photos.length}
          />
        ))}
        
        {/* 그룹 라벨 */}
        <motion.div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full"
          style={{ opacity: groupLabelOpacity }}
        >
          <div className="flex justify-center items-center gap-8 md:gap-32">
            <div className="text-center">
              <div className="text-sm md:text-base text-yellow-400 font-medium mb-1">신부 단독</div>
              <div className="text-xs text-gray-400">120장 → 12장</div>
            </div>
            <div className="text-center">
              <div className="text-sm md:text-base text-yellow-400 font-medium mb-1">신랑신부</div>
              <div className="text-xs text-gray-400">200장 → 20장</div>
            </div>
            <div className="text-center">
              <div className="text-sm md:text-base text-yellow-400 font-medium mb-1">가족 및 친구</div>
              <div className="text-xs text-gray-400">150장 → 15장</div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* 중앙 텍스트 - 별도의 레이어로 분리하여 stacking context 해결 */}
      <motion.div
        className="fixed inset-0 flex items-center justify-center pointer-events-none"
        style={{ 
          opacity: textOpacity,
          zIndex: 100  // 높은 z-index로 항상 위에 표시
        }}
      >
        <div className="text-center max-w-3xl px-6">
          {/* 텍스트 배경으로 가독성 향상 */}
          <div className="absolute inset-0 bg-gradient-radial from-black/80 via-black/60 to-transparent blur-3xl scale-150" />
          
          <h2 className="text-3xl md:text-5xl font-normal text-white mb-6 relative" 
              style={{ 
                textShadow: '0 4px 30px rgba(0,0,0,0.9), 0 2px 10px rgba(0,0,0,0.8)',
                letterSpacing: '-0.02em'
              }}>
            어떤 사진을 골라야 할지,<br />
            어디서부터 시작해야 할지 막막합니다.
          </h2>
          <motion.p
            className="text-xl md:text-2xl text-gray-200 relative"
            style={{
              opacity: useTransform(scrollProgress, [PHOTO_CLOUD.APPEAR_END - 0.05, PHOTO_CLOUD.APPEAR_END], [0, 1]),
              textShadow: '0 2px 20px rgba(0,0,0,0.9), 0 1px 5px rgba(0,0,0,0.8)'
            }}
          >
            비슷한 사진이 너무 많아요...<br />
            하나하나 다 봐야 하나요?
          </motion.p>
        </div>
      </motion.div>
      
      {/* 두 번째 텍스트 - 어려움 강조 */}
      <motion.div
        className="fixed inset-0 flex items-center justify-center pointer-events-none"
        style={{ 
          opacity: secondTextOpacity,
          zIndex: 100
        }}
      >
        <div className="text-center max-w-3xl px-6">
          <div className="absolute inset-0 bg-gradient-radial from-black/80 via-black/60 to-transparent blur-3xl scale-150" />
          
          <h2 className="text-3xl md:text-5xl font-normal text-white mb-6 relative" 
              style={{ 
                textShadow: '0 4px 30px rgba(0,0,0,0.9), 0 2px 10px rgba(0,0,0,0.8)',
                letterSpacing: '-0.02em'
              }}>
            하루 종일 걸려도<br />
            겨우 100장 고를까 말까...
          </h2>
          <motion.p
            className="text-xl md:text-2xl text-gray-200 relative"
            style={{
              opacity: useTransform(scrollProgress, 
                [PHOTO_CLOUD.SCATTER_START + 0.2, PHOTO_CLOUD.SCATTER_START + 0.25], 
                [0, 1]
              ),
              textShadow: '0 2px 20px rgba(0,0,0,0.9), 0 1px 5px rgba(0,0,0,0.8)'
            }}
          >
            얼굴이 흐릿한 사진, 비슷한 구도의 사진들...<br />
            언제까지 골라야 할까요?
          </motion.p>
        </div>
      </motion.div>

    </div>
  );
}
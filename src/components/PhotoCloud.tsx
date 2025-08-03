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
    // Cascade 효과를 위한 delay 계산 - 인덱스 기반으로 순차적 등장
    const cascadeDelay = (index / totalPhotos) * 0.15; // 0-0.15 범위로 순차 지연
    const randomDelay = Math.random() * 0.05; // 약간의 랜덤성 추가
    
    return {
      xOffset: (Math.random() - 0.5) * (isMobile ? 600 : ANIMATION_PHYSICS.SCATTER_RANGE * 1.5),
      yOffset: -600 - Math.random() * ANIMATION_PHYSICS.Y_SCATTER_RANGE,
      rotation: (Math.random() - 0.5) * (isMobile ? 45 : ANIMATION_PHYSICS.ROTATION_RANGE * 3),
      scale: 0.6 + Math.random() * 0.8,
      zIndex: Math.floor(Math.random() * 100),
      cascadeDelay: cascadeDelay + randomDelay,
      fallSpeed: 0.8 + Math.random() * 0.4,
    };
  }, [index, totalPhotos]);

  // 그룹화된 위치 계산 (모바일/데스크탑 대응)
  const groupIndex = Math.floor(index / (totalPhotos / 3));
  const isMobileDevice = typeof window !== 'undefined' && window.innerWidth < 768;
  const groupPositions = [
    { x: isMobileDevice ? -150 : -400, y: isMobileDevice ? -80 : -150 }, // 신부 단독
    { x: 0, y: 0 },                                                      // 신랑신부
    { x: isMobileDevice ? 150 : 400, y: isMobileDevice ? 80 : 150 },    // 가족 및 친구
  ];
  const groupPos = groupPositions[groupIndex] || groupPositions[1];

  // Cascade 효과를 위한 진입 타이밍 계산
  const appearStart = 0.05 + randomValues.cascadeDelay;
  const appearEnd = appearStart + 0.08;

  // 스크롤에 따른 애니메이션 값
  const { PHOTO_CLOUD } = ANIMATION_TIMINGS;
  const x = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START + 0.05,
      PHOTO_CLOUD.APPEAR_END - 0.05,
      PHOTO_CLOUD.SCATTER_START + 0.05,
      PHOTO_CLOUD.SCATTER_END - 0.05,
      PHOTO_CLOUD.GROUP_START + 0.05,
      PHOTO_CLOUD.GROUP_END - 0.1,
      PHOTO_CLOUD.ORGANIZE_START + 0.05
    ],
    [
      randomValues.xOffset, 
      randomValues.xOffset * 1.3,
      randomValues.xOffset * 1.1,
      randomValues.xOffset * 0.7, 
      randomValues.xOffset * 0.3, 
      groupPos.x + (Math.random() - 0.5) * 50, 
      groupPos.x
    ]
  );

  // Cascade 진입 애니메이션 포함
  const y = useTransform(
    scrollProgress,
    [
      appearStart,
      appearEnd,
      PHOTO_CLOUD.APPEAR_END - 0.05,
      PHOTO_CLOUD.SCATTER_START + 0.05,
      PHOTO_CLOUD.SCATTER_END - 0.05,
      PHOTO_CLOUD.GROUP_START + 0.05,
      PHOTO_CLOUD.GROUP_END - 0.1,
      PHOTO_CLOUD.ORGANIZE_START + 0.05
    ],
    [
      randomValues.yOffset - 200,
      randomValues.yOffset, 
      randomValues.yOffset * 1.3,
      randomValues.yOffset * 1.1,
      randomValues.yOffset * 0.7,
      randomValues.yOffset * 0.3, 
      groupPos.y + (Math.random() - 0.5) * 50, 
      groupPos.y
    ]
  );

  const rotate = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START + 0.05,
      PHOTO_CLOUD.APPEAR_END - 0.05,
      PHOTO_CLOUD.SCATTER_START + 0.05,
      PHOTO_CLOUD.SCATTER_END - 0.05,
      PHOTO_CLOUD.GROUP_START + 0.05,
      PHOTO_CLOUD.GROUP_END - 0.1,
      PHOTO_CLOUD.ORGANIZE_START + 0.05
    ],
    [
      randomValues.rotation, 
      randomValues.rotation * 1.5,
      randomValues.rotation * 1.2,
      randomValues.rotation * 0.7, 
      randomValues.rotation * 0.3, 
      5, 
      0
    ]
  );

  const scale = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START + 0.05,
      PHOTO_CLOUD.APPEAR_END,
      PHOTO_CLOUD.SCATTER_END - 0.05,
      PHOTO_CLOUD.GROUP_START + 0.1,
      PHOTO_CLOUD.GROUP_END - 0.05,
      PHOTO_CLOUD.ORGANIZE_START + 0.05
    ],
    [randomValues.scale, randomValues.scale * 1.1, randomValues.scale, 0.9, 0.95, 1]
  );
  
  const opacity = useTransform(
    scrollProgress,
    [appearStart, appearEnd, 0.9, 0.95],
    [0, 1, 1, 0.3]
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
        <div className={`relative w-${DIMENSIONS.PHOTO.LARGE.WIDTH} h-${DIMENSIONS.PHOTO.LARGE.HEIGHT} md:w-32 md:h-48 bg-gray-800 rounded-lg overflow-hidden shadow-2xl`}>
          {/* 더 다양한 임시 이미지 */}
          <div className={`w-full h-full flex items-center justify-center ${
            index % 5 === 0 ? 'bg-gradient-to-br from-gray-600 to-gray-800' :
            index % 5 === 1 ? 'bg-gradient-to-br from-gray-700 to-gray-900' :
            index % 5 === 2 ? 'bg-gradient-to-br from-gray-800 to-black' :
            index % 5 === 3 ? 'bg-gradient-to-br from-gray-500 to-gray-700' :
            'bg-gradient-to-br from-gray-900 to-gray-700'
          }`}>
            <span className="text-gray-500 text-xs opacity-50">{index + 1}</span>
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

  // 중앙 텍스트 opacity - cascade 이후에 나타나도록
  const { PHOTO_CLOUD } = ANIMATION_TIMINGS;
  const textOpacity = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_END - 0.02,
      PHOTO_CLOUD.APPEAR_END + 0.03,
      PHOTO_CLOUD.GROUP_START + 0.15,
      PHOTO_CLOUD.GROUP_END - 0.1
    ],
    [0, 1, 1, 0]
  );

  // 그룹 라벨 opacity
  const groupLabelOpacity = useTransform(
    scrollProgress,
    [PHOTO_CLOUD.GROUP_END - 0.1, PHOTO_CLOUD.GROUP_END],
    [0, 1]
  );

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* 사진들 */}
      <div className="relative w-full h-full">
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
      </div>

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
              opacity: useTransform(scrollProgress, [0.35, 0.4], [0, 1]),
              textShadow: '0 2px 20px rgba(0,0,0,0.9), 0 1px 5px rgba(0,0,0,0.8)'
            }}
          >
            비슷한 사진이 너무 많아요...<br />
            하나하나 다 봐야 하나요?
          </motion.p>
        </div>
      </motion.div>

    </div>
  );
}
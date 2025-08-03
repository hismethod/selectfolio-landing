"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import Image from "next/image";
import { useMemo, useEffect, useState } from "react";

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
    return {
      xOffset: (Math.random() - 0.5) * (isMobile ? 400 : 800),
      yOffset: (Math.random() - 0.5) * (isMobile ? 400 : 600),
      rotation: (Math.random() - 0.5) * (isMobile ? 30 : 60),
      scale: 0.8 + Math.random() * 0.4,
      zIndex: Math.floor(Math.random() * 50),
    };
  }, []);

  // 그룹화된 위치 계산 (모바일/데스크탑 대응)
  const groupIndex = Math.floor(index / (totalPhotos / 3));
  const isMobileDevice = typeof window !== 'undefined' && window.innerWidth < 768;
  const groupPositions = [
    { x: isMobileDevice ? -150 : -400, y: isMobileDevice ? -80 : -150 }, // 신부 단독
    { x: 0, y: 0 },                                                      // 신랑신부
    { x: isMobileDevice ? 150 : 400, y: isMobileDevice ? 80 : 150 },    // 가족 및 친구
  ];
  const groupPos = groupPositions[groupIndex] || groupPositions[1];

  // 스크롤에 따른 애니메이션 값 (더 부드러운 전환)
  const x = useTransform(
    scrollProgress,
    [0.2, 0.35, 0.5, 0.65, 0.8],
    [randomValues.xOffset, randomValues.xOffset * 0.8, randomValues.xOffset * 0.3, groupPos.x + (Math.random() - 0.5) * 50, groupPos.x]
  );

  const y = useTransform(
    scrollProgress,
    [0.2, 0.35, 0.5, 0.65, 0.8],
    [randomValues.yOffset, randomValues.yOffset * 0.8, randomValues.yOffset * 0.3, groupPos.y + (Math.random() - 0.5) * 50, groupPos.y]
  );

  const rotate = useTransform(
    scrollProgress,
    [0.2, 0.35, 0.5, 0.65, 0.8],
    [randomValues.rotation, randomValues.rotation * 0.7, randomValues.rotation * 0.3, 5, 0]
  );

  const scale = useTransform(
    scrollProgress,
    [0.2, 0.35, 0.5, 0.65, 0.8],
    [randomValues.scale, randomValues.scale, 0.9, 0.95, 1]
  );

  const opacity = useTransform(
    scrollProgress,
    [0.15, 0.25, 0.85, 0.95],
    [0, 1, 1, 0.3]
  );

  // Best 컷 강조 (각 그룹에서 첫 번째 사진)
  const isBestCut = index % Math.floor(totalPhotos / 3) === 0;
  const borderOpacity = useTransform(
    scrollProgress,
    [0.65, 0.75],
    [0, isBestCut ? 1 : 0]
  );

  const zIndex = useTransform(
    scrollProgress,
    [0.65, 0.75],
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
        <div className="relative w-32 h-48 md:w-40 md:h-60 bg-gray-800 rounded-lg overflow-hidden shadow-xl">
          {/* 임시 이미지 대체 */}
          <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
            <span className="text-gray-600 text-xs">{index + 1}</span>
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

  // 모바일에서는 사진 개수를 줄임
  const photos = useMemo(() => 
    Array.from({ length: isMobile ? 30 : 60 }, (_, i) => `photo-${i}`),
    [isMobile]
  );

  // 중앙 텍스트 opacity
  const textOpacity = useTransform(
    scrollProgress,
    [0.2, 0.3, 0.6, 0.7],
    [0, 1, 1, 0]
  );

  // 그룹 라벨 opacity
  const groupLabelOpacity = useTransform(
    scrollProgress,
    [0.6, 0.7],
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

      {/* 중앙 텍스트 */}
      <motion.div
        className="absolute text-center z-50 max-w-3xl px-6"
        style={{ opacity: textOpacity }}
      >
        <h2 className="text-3xl md:text-4xl font-light text-white drop-shadow-lg">
          어떤 사진을 골라야 할지,<br />
          어디서부터 시작해야 할지 막막합니다.
        </h2>
      </motion.div>

    </div>
  );
}
"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { useMemo } from "react";
import { ANIMATION_TIMINGS, ANIMATION_PHYSICS } from "@/constants/animation";

interface BackgroundPhotosProps {
  scrollProgress: MotionValue<number>;
}

interface BackgroundPhotoProps {
  index: number;
  scrollProgress: MotionValue<number>;
}

function BackgroundPhoto({ index, scrollProgress }: BackgroundPhotoProps) {
  const { PHOTO_CLOUD } = ANIMATION_TIMINGS;
  
  // 초기 위치와 애니메이션 값 - 배경에서 천천히 흐르는 효과
  const initialValues = useMemo(() => {
    const layer = index % 3; // 3개 레이어로 깊이감
    const position = Math.random();
    
    const width = typeof window !== 'undefined' ? window.innerWidth : 1920;
    const height = typeof window !== 'undefined' ? window.innerHeight : 1080;
    
    return {
      // 화면 전체에 분산된 시작 위치
      initialX: (Math.random() - 0.5) * width * 1.5,
      initialY: -height + Math.random() * height * 2,
      rotation: (Math.random() - 0.5) * 30,
      scale: 0.4 + layer * 0.2 + Math.random() * 0.2, // 레이어별 크기 차이
      speed: 0.3 + layer * 0.2, // 레이어별 속도 차이로 깊이감
      floatX: (Math.random() - 0.5) * 100,
      floatY: (Math.random() - 0.5) * 50,
    };
  }, [index]);

  // 부드러운 floating 효과
  const floatOffset = useTransform(
    scrollProgress,
    [0, 0.5],
    [0, 1]
  );

  // Y 위치 - 천천히 위로 흐르는 효과
  const y = useTransform(
    scrollProgress,
    [0, 0.3],
    [
      initialValues.initialY,
      initialValues.initialY - 300 * initialValues.speed
    ]
  );

  // X 위치 - 약간의 좌우 움직임
  const x = useTransform(() => {
    const base = initialValues.initialX;
    const float = Math.sin(floatOffset.get() * Math.PI * 2) * initialValues.floatX;
    return base + float;
  });

  // 회전 - 천천히 회전
  const rotate = useTransform(
    scrollProgress,
    [0, 0.3],
    [
      initialValues.rotation,
      initialValues.rotation + 15 * initialValues.speed
    ]
  );

  // 투명도 - 항상 희미하게 유지, 천천히 페이드아웃
  const opacity = useTransform(
    scrollProgress,
    [0, 0.05, 0.25, 0.3],
    [0.03, 0.08, 0.08, 0]
  );

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
      style={{
        x,
        y,
        rotate,
        opacity,
        scale: initialValues.scale,
      }}
    >
      <div className="w-16 h-24 md:w-20 md:h-28 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg shadow-xl overflow-hidden">
        <div className="w-full h-full flex items-center justify-center opacity-30">
          {index % 4 === 0 && <div className="text-4xl">👰</div>}
          {index % 4 === 1 && <div className="text-4xl">🤵</div>}
          {index % 4 === 2 && <div className="text-4xl">💐</div>}
          {index % 4 === 3 && <div className="text-4xl">💍</div>}
        </div>
      </div>
    </motion.div>
  );
}

export default function BackgroundPhotos({ scrollProgress }: BackgroundPhotosProps) {
  // Hero 섹션에 보이는 배경 사진들 - 더 많이, 여러 레이어로
  const photos = useMemo(() => 
    Array.from({ length: 30 }, (_, i) => i),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* 배경 블러 효과 */}
      <div className="absolute inset-0 backdrop-blur-[1px]" />
      
      {photos.map((index) => (
        <BackgroundPhoto
          key={index}
          index={index}
          scrollProgress={scrollProgress}
        />
      ))}
    </div>
  );
}
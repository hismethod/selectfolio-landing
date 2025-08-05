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
    
    // 그리드 기반 초기 위치 계산
    const columns = isMobile ? 8 : 15; // 모바일 8열, 데스크탑 15열
    const rows = Math.ceil(totalPhotos / columns);
    const col = index % columns;
    const row = Math.floor(index / columns);
    
    // 화면을 가득 채우는 그리드 위치
    const cellWidth = isMobile ? 100 : 120;
    const cellHeight = isMobile ? 140 : 160;
    const startX = -((columns - 1) * cellWidth) / 2;
    const startY = -((rows - 1) * cellHeight) / 2;
    
    // 그리드 포지션 (화면을 가득 채움)
    const gridX = startX + col * cellWidth;
    const gridY = startY + row * cellHeight;
    
    // 중복 제거 시뮬레이션 - 일부 사진만 남김
    const survives = index % 3 === 0 || index % 5 === 0 || index < 20; // 약 40%만 생존
    const isBestCut = index % 10 === 0; // 10%가 베스트컷
    
    return {
      gridX,
      gridY,
      scatterX: gridX + (Math.random() - 0.5) * 200, // 약간의 흩어짐
      scatterY: gridY + (Math.random() - 0.5) * 150,
      rotation: (Math.random() - 0.5) * 30,
      scale: 0.8 + Math.random() * 0.3,
      zIndex: Math.floor(Math.random() * 100),
      survives,
      isBestCut,
      fadeDelay: Math.random() * 0.1,
    };
  }, [index, totalPhotos]);

  // 스크롤에 따른 애니메이션 값
  const { PHOTO_CLOUD } = ANIMATION_TIMINGS;

  // 그룹화된 위치 계산 (최종 정리 단계)
  const isMobileDevice = typeof window !== 'undefined' && window.innerWidth < 768;
  
  // 베스트컷들의 최종 위치
  let finalX = 0;
  let finalY = 0;
  
  if (randomValues.isBestCut) {
    // 베스트컷은 중앙에 가로로 정렬
    const bestCutIndex = Math.floor(index / 10);
    const spacing = isMobileDevice ? 90 : 140;
    const totalBestCuts = Math.floor(totalPhotos / 10);
    finalX = (bestCutIndex - totalBestCuts / 2) * spacing;
    finalY = 0;
  }
  
  // X 위치 - 그리드에서 시작해서 정리
  const x = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START,
      PHOTO_CLOUD.APPEAR_END,
      PHOTO_CLOUD.SCATTER_START,
      PHOTO_CLOUD.SCATTER_END,
      PHOTO_CLOUD.GROUP_START,
      PHOTO_CLOUD.GROUP_END,
      PHOTO_CLOUD.ORGANIZE_START
    ],
    [
      randomValues.gridX,
      randomValues.gridX,
      randomValues.scatterX,
      randomValues.scatterX,
      randomValues.survives ? (randomValues.isBestCut ? finalX * 0.5 : randomValues.scatterX * 0.7) : randomValues.scatterX,
      randomValues.survives ? (randomValues.isBestCut ? finalX * 0.8 : randomValues.scatterX * 0.5) : randomValues.scatterX,
      randomValues.isBestCut ? finalX : randomValues.scatterX * 0.3
    ]
  );

  // Y 위치 - 그리드에서 시작해서 정리
  const y = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START,
      PHOTO_CLOUD.APPEAR_END,
      PHOTO_CLOUD.SCATTER_START,
      PHOTO_CLOUD.SCATTER_END,
      PHOTO_CLOUD.GROUP_START,
      PHOTO_CLOUD.GROUP_END,
      PHOTO_CLOUD.ORGANIZE_START
    ],
    [
      randomValues.gridY,
      randomValues.gridY,
      randomValues.scatterY,
      randomValues.scatterY,
      randomValues.survives ? (randomValues.isBestCut ? finalY : randomValues.scatterY * 0.7) : randomValues.scatterY,
      randomValues.survives ? (randomValues.isBestCut ? finalY : randomValues.scatterY * 0.5) : randomValues.scatterY,
      randomValues.isBestCut ? finalY : randomValues.scatterY * 0.3
    ]
  );

  const rotate = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START,
      PHOTO_CLOUD.APPEAR_END,
      PHOTO_CLOUD.SCATTER_START,
      PHOTO_CLOUD.SCATTER_END,
      PHOTO_CLOUD.GROUP_START,
      PHOTO_CLOUD.GROUP_END,
      PHOTO_CLOUD.ORGANIZE_START
    ],
    [
      0,
      0,
      randomValues.rotation,
      randomValues.rotation,
      randomValues.survives ? randomValues.rotation * 0.5 : randomValues.rotation,
      randomValues.survives ? (randomValues.isBestCut ? 0 : randomValues.rotation * 0.3) : randomValues.rotation,
      randomValues.isBestCut ? 0 : randomValues.rotation * 0.2
    ]
  );

  const scale = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START,
      PHOTO_CLOUD.APPEAR_END,
      PHOTO_CLOUD.SCATTER_END,
      PHOTO_CLOUD.GROUP_START,
      PHOTO_CLOUD.GROUP_END,
      PHOTO_CLOUD.ORGANIZE_START
    ],
    [
      1,
      1,
      randomValues.scale,
      randomValues.survives ? (randomValues.isBestCut ? 1.1 : 0.9) : randomValues.scale * 0.8,
      randomValues.survives ? (randomValues.isBestCut ? 1.2 : 0.85) : randomValues.scale * 0.7,
      randomValues.isBestCut ? 1.3 : 0.8
    ]
  );
  
  // 중복 제거 효과를 위한 opacity
  const opacity = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START,
      PHOTO_CLOUD.APPEAR_END,
      PHOTO_CLOUD.GROUP_START - 0.05,
      PHOTO_CLOUD.GROUP_START + randomValues.fadeDelay,
      PHOTO_CLOUD.GROUP_END,
      PHOTO_CLOUD.ORGANIZE_START
    ],
    [
      1,
      1,
      1,
      randomValues.survives ? 1 : 0.3, // 중복 사진들은 흐려짐
      randomValues.survives ? 1 : 0.1,
      randomValues.isBestCut ? 1 : (randomValues.survives ? 0.5 : 0)
    ]
  );

  // Best 컷 강조
  const borderOpacity = useTransform(
    scrollProgress,
    [PHOTO_CLOUD.ORGANIZE_START - 0.05, PHOTO_CLOUD.ORGANIZE_START],
    [0, randomValues.isBestCut ? 1 : 0]
  );

  const zIndex = useTransform(
    scrollProgress,
    [PHOTO_CLOUD.GROUP_END - 0.1, PHOTO_CLOUD.GROUP_END],
    [randomValues.zIndex, randomValues.isBestCut ? 200 : (randomValues.survives ? 100 : randomValues.zIndex)]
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
      PHOTO_CLOUD.APPEAR_START + 0.05,
      PHOTO_CLOUD.APPEAR_START + 0.08,
      PHOTO_CLOUD.SCATTER_END - 0.05,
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
        
        {/* 최종 결과 라벨 */}
        <motion.div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full"
          style={{ opacity: groupLabelOpacity }}
        >
          <div className="text-center">
            <h3 className="text-2xl md:text-3xl text-white font-medium mb-4">AI가 선별한 베스트컷</h3>
            <p className="text-lg md:text-xl text-gray-300">
              {isMobile ? '100장' : '200장'}의 사진 중 가장 완벽한 {isMobile ? '10장' : '20장'}만 선별
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* 첫 번째 텍스트 - 압도감 */}
      <motion.div
        className="fixed inset-0 flex items-center justify-center pointer-events-none"
        style={{ 
          opacity: textOpacity,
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
            수천 장의 사진 중에서<br />
            어떤 사진을 골라야 할까요?
          </h2>
          <motion.p
            className="text-xl md:text-2xl text-gray-200 relative"
            style={{
              opacity: useTransform(scrollProgress, [PHOTO_CLOUD.SCATTER_START - 0.05, PHOTO_CLOUD.SCATTER_START], [0, 1]),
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
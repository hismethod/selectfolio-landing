"use client";

import { motion, MotionValue, useTransform, AnimatePresence } from "framer-motion";
import { useMemo, useEffect, useState } from "react";
import { PHOTO_COUNTS, ANIMATION_TIMINGS } from "@/constants/animation";

interface PhotoCloudEnhancedProps {
  scrollProgress: MotionValue<number>;
}

interface PhotoItemProps {
  src: string;
  index: number;
  scrollProgress: MotionValue<number>;
  totalPhotos: number;
  isBlurry: boolean;
  isDuplicate: boolean;
  isBestCut: boolean;
  duplicateGroupId?: number;
}

function PhotoItem({ 
  src, 
  index, 
  scrollProgress, 
  totalPhotos, 
  isBlurry, 
  isDuplicate, 
  isBestCut,
  duplicateGroupId 
}: PhotoItemProps) {
  const randomValues = useMemo(() => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    
    // 그리드 기반 초기 위치 계산
    const columns = isMobile ? 8 : 15;
    const rows = Math.ceil(totalPhotos / columns);
    const col = index % columns;
    const row = Math.floor(index / columns);
    
    // 화면을 가득 채우는 그리드 위치
    const cellWidth = isMobile ? 100 : 120;
    const cellHeight = isMobile ? 140 : 160;
    const startX = -((columns - 1) * cellWidth) / 2;
    const startY = -((rows - 1) * cellHeight) / 2;
    
    const gridX = startX + col * cellWidth;
    const gridY = startY + row * cellHeight;
    
    // 중복 그룹별 위치 계산
    const groupPositions = [
      { x: -400, y: -200 },
      { x: 0, y: -200 },
      { x: 400, y: -200 },
      { x: -300, y: 0 },
      { x: 300, y: 0 },
      { x: -400, y: 200 },
      { x: 0, y: 200 },
      { x: 400, y: 200 },
    ];
    
    const groupPos = duplicateGroupId !== undefined 
      ? groupPositions[duplicateGroupId % groupPositions.length] 
      : { x: 0, y: 0 };
    
    return {
      gridX,
      gridY,
      scatterX: gridX + (Math.random() - 0.5) * 300,
      scatterY: gridY + (Math.random() - 0.5) * 200,
      rotation: (Math.random() - 0.5) * 30,
      scale: 0.8 + Math.random() * 0.3,
      zIndex: Math.floor(Math.random() * 100),
      groupX: groupPos.x + (Math.random() - 0.5) * 80,
      groupY: groupPos.y + (Math.random() - 0.5) * 80,
      fadeDelay: Math.random() * 0.05,
    };
  }, [index, totalPhotos, duplicateGroupId]);

  const { PHOTO_CLOUD } = ANIMATION_TIMINGS;
  
  // 베스트컷들의 최종 위치
  const finalX = useMemo(() => {
    if (!isBestCut) return 0;
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const bestCutIndex = Math.floor(index / 10);
    const spacing = isMobile ? 90 : 140;
    const totalBestCuts = Math.floor(totalPhotos / 10);
    return (bestCutIndex - totalBestCuts / 2) * spacing;
  }, [index, totalPhotos, isBestCut]);

  // X 위치 애니메이션
  const x = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START,
      PHOTO_CLOUD.APPEAR_END,
      PHOTO_CLOUD.SCATTER_START,
      PHOTO_CLOUD.SCATTER_END,
      PHOTO_CLOUD.GROUP_START,
      PHOTO_CLOUD.GROUP_END,
      PHOTO_CLOUD.ORGANIZE_START,
      PHOTO_CLOUD.ORGANIZE_END
    ],
    [
      randomValues.gridX,
      randomValues.gridX,
      randomValues.scatterX,
      randomValues.scatterX,
      isDuplicate ? randomValues.groupX : randomValues.scatterX,
      isDuplicate ? randomValues.groupX : (isBestCut ? finalX * 0.5 : randomValues.scatterX * 0.5),
      isBestCut ? finalX * 0.8 : randomValues.scatterX * 0.3,
      isBestCut ? finalX : randomValues.scatterX * 0.1
    ]
  );

  // Y 위치 애니메이션
  const y = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START,
      PHOTO_CLOUD.APPEAR_END,
      PHOTO_CLOUD.SCATTER_START,
      PHOTO_CLOUD.SCATTER_END,
      PHOTO_CLOUD.GROUP_START,
      PHOTO_CLOUD.GROUP_END,
      PHOTO_CLOUD.ORGANIZE_START,
      PHOTO_CLOUD.ORGANIZE_END
    ],
    [
      randomValues.gridY,
      randomValues.gridY,
      randomValues.scatterY,
      randomValues.scatterY,
      isDuplicate ? randomValues.groupY : randomValues.scatterY,
      isDuplicate ? randomValues.groupY : (isBestCut ? 0 : randomValues.scatterY * 0.5),
      isBestCut ? 0 : randomValues.scatterY * 0.3,
      isBestCut ? 0 : randomValues.scatterY * 0.1
    ]
  );

  // 회전 애니메이션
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
      isDuplicate ? 5 : randomValues.rotation,
      isBestCut ? 0 : randomValues.rotation * 0.5,
      isBestCut ? 0 : randomValues.rotation * 0.2
    ]
  );

  // 크기 애니메이션
  const scale = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START,
      PHOTO_CLOUD.APPEAR_END,
      PHOTO_CLOUD.SCATTER_END,
      PHOTO_CLOUD.GROUP_START,
      PHOTO_CLOUD.GROUP_END,
      PHOTO_CLOUD.ORGANIZE_START,
      PHOTO_CLOUD.ORGANIZE_END
    ],
    [
      1,
      1,
      randomValues.scale,
      isBlurry ? 0.7 : (isDuplicate ? 0.85 : 1),
      isBlurry ? 0.5 : (isDuplicate ? 0.8 : (isBestCut ? 1.1 : 0.9)),
      isBestCut ? 1.2 : 0.7,
      isBestCut ? 1.3 : 0.5
    ]
  );

  // 투명도 애니메이션 - 단계별로 사라지는 효과
  const opacity = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START,
      PHOTO_CLOUD.APPEAR_END,
      PHOTO_CLOUD.SCATTER_END,
      PHOTO_CLOUD.GROUP_START,
      PHOTO_CLOUD.GROUP_START + randomValues.fadeDelay,
      PHOTO_CLOUD.GROUP_END,
      PHOTO_CLOUD.ORGANIZE_START,
      PHOTO_CLOUD.ORGANIZE_END
    ],
    [
      1,
      1,
      1,
      isBlurry ? 0.5 : 1,
      isBlurry ? 0.2 : 1,
      isBlurry ? 0 : (isDuplicate ? 0.7 : 1),
      isBlurry ? 0 : (isDuplicate ? 0.3 : (isBestCut ? 1 : 0.5)),
      isBestCut ? 1 : 0
    ]
  );

  // 베스트컷 강조 효과
  const borderOpacity = useTransform(
    scrollProgress,
    [PHOTO_CLOUD.ORGANIZE_START - 0.05, PHOTO_CLOUD.ORGANIZE_START],
    [0, isBestCut ? 1 : 0]
  );

  const zIndex = useTransform(
    scrollProgress,
    [PHOTO_CLOUD.GROUP_END - 0.1, PHOTO_CLOUD.GROUP_END],
    [randomValues.zIndex, isBestCut ? 200 : (isDuplicate ? 50 : randomValues.zIndex)]
  );

  // 흐릿한 사진 X 마크
  const blurryMarkOpacity = useTransform(
    scrollProgress,
    [PHOTO_CLOUD.SCATTER_END, PHOTO_CLOUD.SCATTER_END + 0.05],
    [0, isBlurry ? 1 : 0]
  );

  // 중복 사진 체크마크
  const duplicateMarkOpacity = useTransform(
    scrollProgress,
    [PHOTO_CLOUD.GROUP_START + 0.1, PHOTO_CLOUD.GROUP_START + 0.15],
    [0, isDuplicate && !isBlurry ? 1 : 0]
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
        {/* 베스트컷 테두리 */}
        <motion.div
          className="absolute inset-0 border-4 border-yellow-400 rounded-lg shadow-lg shadow-yellow-400/50"
          style={{ opacity: borderOpacity }}
        />
        
        {/* 사진 본체 */}
        <div className={`relative w-20 h-28 md:w-28 md:h-40 bg-gray-800 rounded-lg overflow-hidden shadow-2xl transition-shadow duration-300`}>
          <div className={`w-full h-full flex items-center justify-center relative ${
            index % 7 === 0 ? 'bg-gradient-to-br from-gray-600 to-gray-800' :
            index % 7 === 1 ? 'bg-gradient-to-br from-gray-700 to-gray-900' :
            index % 7 === 2 ? 'bg-gradient-to-br from-gray-800 to-black' :
            index % 7 === 3 ? 'bg-gradient-to-br from-gray-500 to-gray-700' :
            index % 7 === 4 ? 'bg-gradient-to-br from-gray-400 to-gray-600' :
            index % 7 === 5 ? 'bg-gradient-to-br from-gray-900 to-gray-700' :
            'bg-gradient-to-br from-gray-600 to-gray-900'
          }`}>
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              {index % 4 === 0 && <div className="text-6xl">👰</div>}
              {index % 4 === 1 && <div className="text-6xl">🤵</div>}
              {index % 4 === 2 && <div className="text-6xl">💐</div>}
              {index % 4 === 3 && <div className="text-6xl">💍</div>}
            </div>
            <span className="text-gray-400 text-[10px] opacity-40 relative z-10">#{index + 1}</span>
          </div>
          
          {/* 흐릿한 사진 표시 */}
          <motion.div
            className="absolute inset-0 bg-red-500/30 backdrop-blur-sm flex items-center justify-center"
            style={{ opacity: blurryMarkOpacity }}
          >
            <div className="text-4xl text-red-500">✕</div>
          </motion.div>
          
          {/* 중복 사진 표시 */}
          <motion.div
            className="absolute -top-2 -right-2 bg-orange-500 rounded-full w-6 h-6 flex items-center justify-center"
            style={{ opacity: duplicateMarkOpacity }}
          >
            <span className="text-white font-bold text-xs">{duplicateGroupId}</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PhotoCloudEnhanced({ scrollProgress }: PhotoCloudEnhancedProps) {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // 사진 데이터 생성 - 흐릿한 사진, 중복, 베스트컷 지정
  const photos = useMemo(() => {
    const count = isMobile ? PHOTO_COUNTS.MOBILE : PHOTO_COUNTS.DESKTOP;
    return Array.from({ length: count }, (_, i) => {
      const isBlurry = i % 3 === 0; // 33% 흐릿한 사진
      const duplicateGroup = !isBlurry && i % 5 < 3 ? Math.floor(i / 5) : undefined; // 중복 그룹
      const isBestCut = i % 10 === 0 && !isBlurry; // 10% 베스트컷
      
      return {
        id: `photo-${i}`,
        isBlurry,
        isDuplicate: duplicateGroup !== undefined,
        isBestCut,
        duplicateGroupId: duplicateGroup,
      };
    });
  }, [isMobile]);

  const { PHOTO_CLOUD } = ANIMATION_TIMINGS;
  
  // 단계별 텍스트 opacity
  const firstTextOpacity = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.APPEAR_START + 0.05,
      PHOTO_CLOUD.APPEAR_START + 0.08,
      PHOTO_CLOUD.SCATTER_START - 0.05,
      PHOTO_CLOUD.SCATTER_START
    ],
    [0, 1, 1, 0]
  );

  const secondTextOpacity = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.SCATTER_START + 0.05,
      PHOTO_CLOUD.SCATTER_START + 0.08,
      PHOTO_CLOUD.GROUP_START - 0.05,
      PHOTO_CLOUD.GROUP_START
    ],
    [0, 1, 1, 0]
  );

  const thirdTextOpacity = useTransform(
    scrollProgress,
    [
      PHOTO_CLOUD.GROUP_START + 0.05,
      PHOTO_CLOUD.GROUP_START + 0.08,
      PHOTO_CLOUD.ORGANIZE_START - 0.05,
      PHOTO_CLOUD.ORGANIZE_START
    ],
    [0, 1, 1, 0]
  );

  const finalTextOpacity = useTransform(
    scrollProgress,
    [PHOTO_CLOUD.ORGANIZE_START + 0.1, PHOTO_CLOUD.ORGANIZE_START + 0.15],
    [0, 1]
  );

  // 진행 상태 표시
  const progressBarWidth = useTransform(scrollProgress, [0, 1], ["0%", "100%"]);
  
  // 시간 표시 (5분으로 매핑)
  const timeProgress = useTransform(scrollProgress, [0.1, 1], [0, 300]); // 300초 = 5분

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* 어두운 배경 오버레이 - 텍스트 가독성을 위해 강화 */}
      <motion.div 
        className="absolute inset-0 bg-black pointer-events-none"
        style={{
          opacity: useTransform(
            scrollProgress,
            [PHOTO_CLOUD.APPEAR_START, PHOTO_CLOUD.APPEAR_END, PHOTO_CLOUD.SCATTER_END, PHOTO_CLOUD.GROUP_START, PHOTO_CLOUD.ORGANIZE_START],
            [0, 0.5, 0.4, 0.3, 0.2]
          )
        }}
      />
      
      {/* 사진들 */}
      <div className="relative w-full h-full">
        {photos.map((photo, index) => (
          <PhotoItem
            key={photo.id}
            src={photo.id}
            index={index}
            scrollProgress={scrollProgress}
            totalPhotos={photos.length}
            isBlurry={photo.isBlurry}
            isDuplicate={photo.isDuplicate}
            isBestCut={photo.isBestCut}
            duplicateGroupId={photo.duplicateGroupId}
          />
        ))}
      </div>

      {/* 첫 번째 텍스트 - 압도감 */}
      <motion.div
        className="fixed inset-0 flex items-center justify-center pointer-events-none"
        style={{ opacity: firstTextOpacity, zIndex: 100 }}
      >
        <div className="text-center max-w-3xl px-6 relative">
          {/* 강화된 배경 블러 효과 */}
          <div className="absolute inset-x-0 inset-y-[-100px] bg-black/90 blur-[100px] scale-150" />
          <div className="absolute inset-x-0 inset-y-[-50px] bg-gradient-radial from-black via-black/80 to-transparent blur-2xl" />
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 relative drop-shadow-2xl" 
              style={{ 
                textShadow: '0 0 80px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,1), 0 4px 20px rgba(0,0,0,1), 0 2px 10px rgba(0,0,0,1)',
                WebkitTextStroke: '1px rgba(0,0,0,0.5)'
              }}>
            수천 장의 사진 중에서<br />
            어떤 사진을 골라야 할까요?
          </h2>
        </div>
      </motion.div>
      
      {/* 두 번째 텍스트 - 품질 검사 */}
      <motion.div
        className="fixed inset-0 flex items-center justify-center pointer-events-none"
        style={{ opacity: secondTextOpacity, zIndex: 100 }}
      >
        <div className="text-center max-w-3xl px-6 relative">
          {/* 강화된 배경 블러 효과 */}
          <div className="absolute inset-x-0 inset-y-[-100px] bg-black/90 blur-[100px] scale-150" />
          <div className="absolute inset-x-0 inset-y-[-50px] bg-gradient-radial from-black via-black/80 to-transparent blur-2xl" />
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 relative drop-shadow-2xl" 
              style={{ 
                textShadow: '0 0 80px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,1), 0 4px 20px rgba(0,0,0,1), 0 2px 10px rgba(0,0,0,1)',
                WebkitTextStroke: '1px rgba(0,0,0,0.5)'
              }}>
            AI가 흐릿한 사진을<br />
            자동으로 제거합니다
          </h2>
          <p className="text-xl md:text-2xl text-gray-100 relative drop-shadow-xl"
             style={{ 
               textShadow: '0 0 40px rgba(0,0,0,1), 0 2px 20px rgba(0,0,0,1)'
             }}>
            초점, 노출, 구도를 분석하여 품질 검사
          </p>
        </div>
      </motion.div>

      {/* 세 번째 텍스트 - 중복 제거 */}
      <motion.div
        className="fixed inset-0 flex items-center justify-center pointer-events-none"
        style={{ opacity: thirdTextOpacity, zIndex: 100 }}
      >
        <div className="text-center max-w-3xl px-6 relative">
          {/* 강화된 배경 블러 효과 */}
          <div className="absolute inset-x-0 inset-y-[-100px] bg-black/90 blur-[100px] scale-150" />
          <div className="absolute inset-x-0 inset-y-[-50px] bg-gradient-radial from-black via-black/80 to-transparent blur-2xl" />
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 relative drop-shadow-2xl" 
              style={{ 
                textShadow: '0 0 80px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,1), 0 4px 20px rgba(0,0,0,1), 0 2px 10px rgba(0,0,0,1)',
                WebkitTextStroke: '1px rgba(0,0,0,0.5)'
              }}>
            비슷한 사진들을 그룹화하여<br />
            최고의 한 컷만 선별합니다
          </h2>
          <p className="text-xl md:text-2xl text-gray-100 relative drop-shadow-xl"
             style={{ 
               textShadow: '0 0 40px rgba(0,0,0,1), 0 2px 20px rgba(0,0,0,1)'
             }}>
            중복된 구도에서 가장 좋은 표정과 순간을 선택
          </p>
        </div>
      </motion.div>

      {/* 최종 텍스트 - 완료 */}
      <motion.div
        className="fixed inset-0 flex items-center justify-center pointer-events-none"
        style={{ opacity: finalTextOpacity, zIndex: 100 }}
      >
        <div className="text-center max-w-3xl px-6 relative">
          {/* 강화된 배경 블러 효과 */}
          <div className="absolute inset-x-0 inset-y-[-100px] bg-black/90 blur-[100px] scale-150" />
          <div className="absolute inset-x-0 inset-y-[-50px] bg-gradient-radial from-black via-black/80 to-transparent blur-2xl" />
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 relative drop-shadow-2xl" 
              style={{ 
                textShadow: '0 0 80px rgba(0,0,0,1), 0 0 40px rgba(0,0,0,1), 0 4px 20px rgba(0,0,0,1), 0 2px 10px rgba(0,0,0,1)',
                WebkitTextStroke: '1px rgba(0,0,0,0.5)'
              }}>
            AI가 선별한 베스트컷
          </h2>
          <p className="text-xl md:text-2xl text-gray-100 relative drop-shadow-xl"
             style={{ 
               textShadow: '0 0 40px rgba(0,0,0,1), 0 2px 20px rgba(0,0,0,1)'
             }}>
            {isMobile ? '100장' : '200장'}의 사진 중 가장 완벽한 {isMobile ? '10장' : '20장'}만 선별
          </p>
        </div>
      </motion.div>

      {/* 진행 표시기 */}
      <motion.div 
        className="fixed bottom-8 left-1/2 -translate-x-1/2 w-64 z-50"
        style={{
          opacity: useTransform(scrollProgress, [0.05, 0.1, 0.9, 0.95], [0, 1, 1, 0])
        }}
      >
        <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full"
            style={{ width: progressBarWidth }}
          />
        </div>
        <div className="mt-2 flex justify-between text-sm text-gray-400">
          <span>AI 처리 중...</span>
          <motion.span className="font-mono">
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
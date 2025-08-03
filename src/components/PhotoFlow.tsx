"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { Photo } from "@/constants/photos";
import { usePhotos } from "@/contexts/PhotoContext";

interface PhotoFlowProps {
  scrollProgress: MotionValue<number>;
}

interface PhotoItemProps {
  photo: Photo;
  index: number;
  scrollProgress: MotionValue<number>;
  photos: Photo[];
}

function PhotoItem({ photo, index, scrollProgress, photos }: PhotoItemProps) {
  // Animation timeline - 현실적인 감정 여정
  const timeline = {
    // Phase 1: 사진이 쏟아짐 (현실 직면)
    rainStart: 0,
    rainEnd: 0.25,
    
    // Phase 2: 압도감과 혼란 (장시간 지속)
    scatterStart: 0.2,
    scatterPeak: 0.35,     // 최대 혼란
    scatterEnd: 0.45,      // 압도감 지속
    
    // Phase 3: 포기하고 싶은 순간
    desperationStart: 0.45,
    desperationEnd: 0.5,
    
    // Phase 4: AI 솔루션 소개 (점진적)
    solutionStart: 0.5,
    rejectStart: 0.55,     // 품질 검사
    rejectEnd: 0.65,       // 충분한 시간
    
    // Phase 5: 카테고리 정리
    organizeStart: 0.7,
    organizeEnd: 0.8,
    
    // Phase 6: 최종 큐레이션
    highlightStart: 0.85,
    highlightEnd: 0.9,
  };

  // 초기 rain 효과를 위한 Y 움직임 - 지연된 시작
  const entryDelay = timeline.rainStart + photo.cascadeDelay;
  const rainY = useTransform(
    scrollProgress,
    [entryDelay, entryDelay + 0.1, timeline.rainEnd, timeline.scatterPeak, timeline.desperationEnd],
    [photo.initialY, photo.initialY + 300, photo.initialY + 600 * photo.floatSpeed, photo.initialY + 700 * photo.floatSpeed, photo.initialY + 750 * photo.floatSpeed]
  );

  // 흩어짐 효과 - 더 극적이고 지속적인 혼란
  const scatterX = useTransform(
    scrollProgress,
    [timeline.rainEnd, timeline.scatterStart, timeline.scatterPeak, timeline.scatterEnd, timeline.desperationEnd],
    [photo.initialX * 0.5, photo.initialX * 0.8, photo.initialX * 1.5, photo.initialX * 1.3, photo.initialX * 1.2]
  );

  // 더 혼란스러운 Y 움직임
  const scatterY = useTransform(
    scrollProgress,
    [timeline.scatterStart, timeline.scatterPeak, timeline.scatterEnd, timeline.desperationEnd],
    [0, -150 + Math.sin(index * 0.3) * 200, -100 + Math.cos(index * 0.4) * 150, -50]
  );

  // 거부된 사진들의 X 표시와 fade out 효과 (움직임 없음)
  const isRejected = photo.status === "initial";
  
  // 각 사진마다 약간 다른 타이밍으로 fade out
  const rejectDelay = index * 0.0002;
  const rejectX = useTransform(
    scrollProgress,
    [timeline.rejectStart + rejectDelay, timeline.rejectEnd + rejectDelay],
    [0, 0]  // 움직임 없음
  );

  const rejectOpacity = useTransform(
    scrollProgress,
    [timeline.rejectStart + rejectDelay, timeline.rejectEnd + rejectDelay],
    [1, isRejected ? 0 : 1]
  );

  const rejectMarkOpacity = useTransform(
    scrollProgress,
    [timeline.solutionStart, timeline.rejectStart],
    [0, isRejected ? 1 : 0]
  );

  // 선택된 사진들의 정리 - 더 명확한 그룹핑
  const selectedPhotos = photo.status === "selected" || photo.status === "best";
  const categoryPositions = {
    bride: { x: -400, y: 0 },
    couple: { x: 0, y: 0 },
    family: { x: 400, y: 0 }
  };
  const categoryPos = categoryPositions[photo.category];
  
  // 각 카테고리 내에서의 위치 계산
  const categoryIndex = photos.filter(p => p.category === photo.category && (p.status === "selected" || p.status === "best")).indexOf(photo);
  const gridX = (categoryIndex % 4) * 40 - 60;
  const gridY = Math.floor(categoryIndex / 4) * 50 - 100;

  // 중복 제거 단계에서 선택된 사진들이 서서히 모이기 시작
  const preOrganizeX = useTransform(
    scrollProgress,
    [timeline.rejectEnd, timeline.organizeStart],
    [0, selectedPhotos ? categoryPos.x * 0.3 : 0]
  );

  const preOrganizeY = useTransform(
    scrollProgress,
    [timeline.rejectEnd, timeline.organizeStart],
    [0, selectedPhotos ? -100 : 0]
  );

  const organizeX = useTransform(
    scrollProgress,
    [timeline.organizeStart, timeline.organizeEnd],
    [selectedPhotos ? categoryPos.x * 0.3 : 0, selectedPhotos ? categoryPos.x + gridX : 0]
  );

  const organizeY = useTransform(
    scrollProgress,
    [timeline.organizeStart, timeline.organizeEnd],
    [selectedPhotos ? -100 : 0, selectedPhotos ? categoryPos.y + gridY : 0]
  );

  // Best Cut 강조 및 수평 정렬
  const isBest = photo.status === "best";
  const highlightScale = useTransform(
    scrollProgress,
    [timeline.highlightStart, timeline.highlightEnd],
    [1, isBest ? 1.2 : 0.9]
  );

  const highlightBorder = useTransform(
    scrollProgress,
    [timeline.highlightStart, timeline.highlightEnd],
    [0, isBest ? 1 : 0]
  );

  // Step 3에서 BestCut 사진들만 수평으로 정렬
  const bestPhotos = photos.filter(p => p.status === "best");
  const bestIndex = isBest ? bestPhotos.indexOf(photo) : -1;
  const bestSpacing = 150;
  const bestTotalWidth = (bestPhotos.length - 1) * bestSpacing;
  const bestStartX = -bestTotalWidth / 2;
  const bestX = isBest ? bestStartX + bestIndex * bestSpacing : 0;
  
  const finalX = useTransform(
    scrollProgress,
    [timeline.highlightStart, timeline.highlightEnd],
    [0, bestX]
  );
  
  const finalY = useTransform(
    scrollProgress,
    [timeline.highlightStart, timeline.highlightEnd],
    [0, isBest ? 0 : 100]
  );

  // 중복 제거 단계에서 선택된 사진들의 z-index를 낮춤
  const baseZ = useTransform(
    scrollProgress,
    [timeline.rejectEnd, timeline.organizeStart],
    [photo.zIndex, selectedPhotos ? 50 : 10]
  );
  
  const highlightZ = useTransform(
    scrollProgress,
    [timeline.highlightStart, timeline.highlightEnd],
    [baseZ.get(), isBest ? 200 : baseZ.get()]
  );

  // 전체적인 위치 계산 - 더 부드러운 전환
  const x = useTransform(() => {
    const progress = scrollProgress.get();
    const scatter = scatterX.get();
    const reject = rejectX.get();
    const preOrganize = preOrganizeX.get();
    const organize = organizeX.get();
    const final = finalX.get();
    
    if (progress < timeline.rejectStart) return scatter;
    if (progress < timeline.rejectEnd) return scatter + reject;
    if (progress < timeline.organizeStart) {
      // 중복 제거 후 선택된 사진들이 서서히 모이기 시작
      return selectedPhotos ? scatter + preOrganize : scatter + reject;
    }
    if (progress < timeline.highlightStart) {
      if (selectedPhotos) return organize;
      return scatter + reject;
    }
    // Step 3: BestCut만 수평 정렬
    if (isBest) return final;
    return selectedPhotos ? organize : scatter + reject;
  });

  const y = useTransform(() => {
    const progress = scrollProgress.get();
    const rain = rainY.get();
    const scatter = scatterY.get();
    const preOrganize = preOrganizeY.get();
    const organize = organizeY.get();
    const final = finalY.get();
    
    if (progress < timeline.scatterStart) return rain;
    if (progress < timeline.rejectEnd) return rain + scatter;
    if (progress < timeline.organizeStart) {
      // 중복 제거 후 선택된 사진들이 서서히 올라오기 시작
      return selectedPhotos ? rain + scatter + preOrganize : rain + scatter;
    }
    if (progress < timeline.highlightStart) {
      if (selectedPhotos) return organize;
      return rain + scatter;
    }
    // Step 3: BestCut만 중앙, 나머지는 아래로
    if (isBest) return final;
    return selectedPhotos ? organize + final : rain + scatter;
  });

  // 회전 - 포기 순간에 더 극적인 회전
  const rotate = useTransform(
    scrollProgress,
    [timeline.rainStart, timeline.rainEnd, timeline.scatterPeak, timeline.desperationStart, timeline.desperationEnd, timeline.organizeEnd],
    [photo.rotation, photo.rotation * 1.5, photo.rotation * 2, photo.rotation * 2.5, photo.rotation * 0.5, selectedPhotos ? 0 : photo.rotation]
  );

  // 스케일 - 포기 순간에 축소
  const desperationScale = useTransform(
    scrollProgress,
    [timeline.desperationStart, timeline.desperationEnd, timeline.solutionStart],
    [1, 0.8, 1]
  );
  
  const scale = useTransform(() => {
    const base = photo.scale;
    const desperation = desperationScale.get();
    const highlight = highlightScale.get();
    return base * desperation * highlight;
  });

  // 투명도 - 더 부드러운 진입
  const appearOpacity = useTransform(
    scrollProgress,
    [entryDelay, entryDelay + 0.02],
    [0, 0.9]
  );
  
  // 선택된 사진들은 중복 제거 후 서서히 밝아짐
  const selectionBoost = useTransform(
    scrollProgress,
    [timeline.rejectEnd, timeline.organizeStart, timeline.organizeEnd],
    [1, selectedPhotos ? 1.1 : 0.5, selectedPhotos ? 1 : 0.3]
  );
  
  // Step 3 이후 fade out
  const finalFadeOut = useTransform(
    scrollProgress,
    [0.95, 0.98],
    [1, 0]
  );
  
  const opacity = useTransform(() => {
    const reject = rejectOpacity.get();
    const appear = appearOpacity.get();
    const boost = selectionBoost.get();
    const fadeOut = finalFadeOut.get();
    return appear * reject * boost * fadeOut;
  });

  return (
    <motion.div
      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      style={{
        x,
        y,
        rotate,
        scale,
        opacity,
        zIndex: photo.zIndex,
      }}
    >
      <div className="relative">
        {/* Best Cut 테두리 */}
        <motion.div
          className="absolute inset-0 border-4 border-yellow-400 rounded-lg shadow-glow"
          style={{ 
            opacity: highlightBorder,
            boxShadow: "0 0 20px rgba(250, 204, 21, 0.5)"
          }}
        />
        
        {/* X 마크 (거부된 사진) - 더 명확한 표시 */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
          style={{ opacity: rejectMarkOpacity }}
        >
          <motion.div 
            className="text-red-500 text-6xl font-bold"
            animate={{ rotate: [0, 12, -12, 12, 0] }}
            transition={{ duration: 0.5, delay: timeline.rejectStart }}
          >
            ✕
          </motion.div>
          <motion.div
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-red-500 text-white text-xs px-2 py-1 rounded"
            style={{ opacity: rejectMarkOpacity }}
          >
            {index % 3 === 0 ? "흐림" : index % 3 === 1 ? "눈감음" : "중복"}
          </motion.div>
        </motion.div>

        {/* 사진 본체 */}
        <div className={`relative w-20 h-28 md:w-28 md:h-40 bg-gradient-to-br ${photo.gradient} rounded-lg overflow-hidden shadow-2xl`}>
          <div className="w-full h-full flex items-center justify-center relative">
            <div className="absolute inset-0 flex items-center justify-center opacity-30">
              <div className="text-5xl">{photo.icon}</div>
            </div>
            <span className="text-gray-400 text-xs opacity-60 relative z-10">
              {photo.category === "bride" ? "B" : photo.category === "couple" ? "C" : "F"}{index + 1}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function PhotoFlow({ scrollProgress }: PhotoFlowProps) {
  const { photos } = usePhotos();
  
  // 배경 블러 효과 - 포기 순간과 솔루션 전환 시
  const backgroundBlur = useTransform(
    scrollProgress,
    [0.43, 0.46, 0.5, 0.53],
    [0, 8, 8, 0]
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {/* 배경 블러 오버레이 */}
      <motion.div 
        className="absolute inset-0 bg-black/20 z-[5]"
        style={{
          backdropFilter: useTransform(backgroundBlur, (value) => `blur(${value}px)`),
          opacity: useTransform(scrollProgress, [0.35, 0.4, 0.5, 0.55], [0, 0.3, 0.3, 0])
        }}
      />
      
      {/* 사진들 - 기본 z-index */}
      {photos.map((photo, index) => (
        <PhotoItem
          key={photo.id}
          photo={photo}
          index={index}
          scrollProgress={scrollProgress}
          photos={photos}
        />
      ))}
        {/* Phase 1: 현실 직면 */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center z-[100]"
          style={{
            opacity: useTransform(scrollProgress, [0.05, 0.1, 0.18, 0.22], [0, 1, 1, 0])
          }}
        >
          <div className="text-center max-w-3xl px-6">
            <h2 className="text-4xl md:text-6xl font-normal text-white mb-6" 
                style={{ textShadow: '0 4px 30px rgba(0,0,0,0.9)' }}>
            촬영 사진 1,247장
          </h2>
          <p className="text-xl md:text-2xl text-gray-200" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.9)' }}>
            작가님이 보내주신 원본 사진입니다
          </p>
        </div>
      </motion.div>
      
      {/* Phase 2: 압도감 */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-[100]"
        style={{
          opacity: useTransform(scrollProgress, [0.22, 0.25, 0.32, 0.35], [0, 1, 1, 0])
        }}
      >
        <div className="text-center max-w-3xl px-6 z-50">
          <h2 className="text-4xl md:text-6xl font-normal text-white mb-6" 
              style={{ textShadow: '0 4px 30px rgba(0,0,0,0.9)' }}>
            비슷한 사진이 너무 많아요
          </h2>
          <p className="text-xl md:text-2xl text-gray-200">
            어떤 게 더 나은지 어떻게 골라요?
          </p>
        </div>
      </motion.div>
      
      {/* Phase 3: 포기하고 싶은 순간 */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-[100]"
        style={{
          opacity: useTransform(scrollProgress, [0.43, 0.46, 0.48, 0.5], [0, 1, 1, 0])
        }}
      >
        <div className="text-center max-w-3xl px-6 z-50">
          <motion.h2 
              className="text-4xl md:text-6xl font-normal text-white mb-6" 
              style={{ 
                textShadow: '0 4px 30px rgba(0,0,0,0.9)',
                color: useTransform(scrollProgress, [0.45, 0.47], ['#ffffff', '#ef4444'])
              }}
              animate={{ x: [-2, 2, -2, 2, 0] }}
              transition={{ duration: 0.3, delay: 0.5 }}>
            하루 종일 걸려도 100장도 못 골라요
          </motion.h2>
          <p className="text-xl md:text-2xl text-gray-200">
            그냥... 아무거나 골라야 하나?
          </p>
        </div>
      </motion.div>
      
      {/* Transition Separator - Chaos to Solution */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/90 to-black/0 z-[99]"
        style={{
          opacity: useTransform(scrollProgress, [0.48, 0.5, 0.52, 0.54], [0, 1, 1, 0])
        }}
      />
      
      {/* Phase 4: 희망의 등장 - Enhanced with animation */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-[100]"
        style={{
          opacity: useTransform(scrollProgress, [0.5, 0.52, 0.54, 0.56], [0, 1, 1, 0])
        }}
      >
        <motion.div 
          className="text-center max-w-3xl px-6 z-50"
          initial={{ scale: 0.8, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5, ease: "easeOut" }}
        >
          <motion.h2 
            className="text-3xl md:text-5xl font-normal text-white mb-6" 
            style={{ 
              textShadow: '0 4px 30px rgba(0,0,0,0.9)',
              background: 'linear-gradient(to right, #60a5fa, #c084fc)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
            잠깐, 이제 AI가 해결해드립니다
          </motion.h2>
          <p className="text-xl md:text-2xl text-gray-200">
            <span className="text-yellow-400">5분</span> 안에 모든 작업이 완료됩니다
          </p>
          
          {/* Visual separator line */}
          <motion.div 
            className="w-32 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-6"
            initial={{ width: 0 }}
            animate={{ width: 128 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          />
        </motion.div>
      </motion.div>
      
      {/* Phase 5: AI 작업 과정 - Step 1 */}
      <motion.div
        className="absolute top-10 left-1/2 -translate-x-1/2 z-[100] text-center"
        style={{
          opacity: useTransform(scrollProgress, [0.56, 0.58, 0.62, 0.64], [0, 1, 1, 0])
        }}
      >
        <div className="flex items-center gap-3 mb-2 justify-center">
          <div className="w-10 h-10 rounded-full flex items-center justify-center">
            <span className="text-yellow-400 font-medium text-lg">1</span>
          </div>
          <h3 className="text-xl md:text-2xl font-light text-white">흐릿하거나 눈감은 사진을 제거합니다</h3>
        </div>
        <motion.p 
          className="text-sm md:text-base text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          1,247장 → <span className="text-red-400 font-medium">892장</span> (355장 제거)
        </motion.p>
      </motion.div>
      
      {/* Phase 6: AI 작업 과정 - Step 2 */}
      <motion.div
        className="absolute top-10 left-1/2 -translate-x-1/2 z-[100] text-center"
        style={{
          opacity: useTransform(scrollProgress, [0.68, 0.7, 0.78, 0.8], [0, 1, 1, 0])
        }}
      >
        <div className="flex items-center gap-3 mb-2 justify-center">
          <div className="w-10 h-10 rounded-full flex items-center justify-center">
            <span className="text-yellow-400 font-medium text-lg">2</span>
          </div>
          <h3 className="text-xl md:text-2xl font-light text-white">비슷한 구도의 사진 중 최고만 선별</h3>
        </div>
        <p className="text-sm md:text-base text-gray-300">
          892장 → 234장 (658장 제거)
        </p>
      </motion.div>
      
      {/* Phase 7: 최종 큐레이션 */}
      <motion.div
        className="absolute top-10 left-1/2 -translate-x-1/2 z-[100] text-center"
        style={{
          opacity: useTransform(scrollProgress, [0.82, 0.85, 0.92, 0.95], [0, 1, 1, 0])
        }}
      >
        <div className="flex items-center gap-3 mb-2 justify-center">
          <div className="w-10 h-10 rounded-full flex items-center justify-center">
            <span className="text-yellow-400 font-medium text-lg">3</span>
          </div>
          <h3 className="text-xl md:text-2xl font-light text-white">감동적인 순간만 엄선했습니다</h3>
        </div>
        <p className="text-sm md:text-base text-gray-300">
          최종 47장 선별 완료
        </p>
      </motion.div>
      
      {/* 카테고리 라벨 */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-[100]"
        style={{
          opacity: useTransform(scrollProgress, [0.78, 0.82, 0.95, 1], [0, 1, 1, 0])
        }}
      >
        <div className="flex justify-center items-center gap-16 md:gap-32 z-40">
          <div className="text-center">
            <div className="text-lg md:text-xl text-yellow-400 font-medium mb-2">신부 단독</div>
            <div className="text-sm md:text-base text-gray-300">120장 → 12장</div>
          </div>
          <div className="text-center">
            <div className="text-lg md:text-xl text-yellow-400 font-medium mb-2">신랑신부</div>
            <div className="text-sm md:text-base text-gray-300">180장 → 20장</div>
          </div>
          <div className="text-center">
            <div className="text-lg md:text-xl text-yellow-400 font-medium mb-2">가족 및 친구</div>
            <div className="text-sm md:text-base text-gray-300">100장 → 15장</div>
          </div>
        </div>
      </motion.div>
      
      {/* 최종 통계 및 신뢰성 요소 */}
      <motion.div
        className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center"
        style={{
          opacity: useTransform(scrollProgress, [0.92, 0.95, 0.98, 1], [0, 1, 1, 0])
        }}
      >
        <div className="bg-black/80 backdrop-blur-md rounded-lg p-6 max-w-md">
          <h3 className="text-2xl text-yellow-400 mb-4">작업 완료!</h3>
          <div className="grid grid-cols-2 gap-4 text-left">
            <div>
              <p className="text-gray-400 text-sm">소요 시간</p>
              <p className="text-white text-xl font-medium">5분</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">절약 시간</p>
              <p className="text-white text-xl font-medium">6시간 이상</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">처리 사진</p>
              <p className="text-white text-xl font-medium">1,247장</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">최종 선별</p>
              <p className="text-white text-xl font-medium">47장</p>
            </div>
          </div>
          <p className="text-sm text-gray-300 mt-4">
            같은 서비스를 이용한 신혼부부 3,847명 • 만족도 97.3%
          </p>
        </div>
      </motion.div>
    </div>
  );
}
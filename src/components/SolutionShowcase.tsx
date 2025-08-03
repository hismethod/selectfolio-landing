"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { useMemo } from "react";

interface SolutionShowcaseProps {
  scrollProgress: MotionValue<number>;
}

interface PhotoMiniatureProps {
  index: number;
  category: "blurry" | "duplicates" | "selected";
  scrollProgress: MotionValue<number>;
}

function PhotoMiniature({ index, category, scrollProgress }: PhotoMiniatureProps) {
  const randomValues = useMemo(() => ({
    x: (Math.random() - 0.5) * 800,
    y: (Math.random() - 0.5) * 400,
    rotation: (Math.random() - 0.5) * 30,
    delay: Math.random() * 0.3,
  }), []);

  // 타이밍 설정
  const timings = {
    blurry: {
      fadeIn: [0.55, 0.58],
      fadeOut: [0.62, 0.65],
      moveOut: [0.6, 0.65],
    },
    duplicates: {
      fadeIn: [0.65, 0.68],
      group: [0.68, 0.72],
      select: [0.72, 0.75],
    },
    selected: {
      fadeIn: [0.77, 0.79],
      arrange: [0.79, 0.82],
    }
  };

  const timing = timings[category];

  if (category === "blurry") {
    // 흐린 사진들 - 빨간 X표시와 함께 사라짐
    const opacity = useTransform(
      scrollProgress,
      [...timing.fadeIn, ...timing.fadeOut],
      [0, 1, 1, 0]
    );

    const scale = useTransform(
      scrollProgress,
      timing.moveOut,
      [1, 0.5]
    );

    const x = useTransform(
      scrollProgress,
      timing.moveOut,
      [randomValues.x, randomValues.x * 2]
    );

    const y = useTransform(
      scrollProgress,
      timing.moveOut,
      [randomValues.y, randomValues.y * 2 - 300]
    );

    return (
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          x,
          y,
          scale,
          opacity,
          rotate: randomValues.rotation,
        }}
      >
        <div className="relative w-16 h-24 md:w-20 md:h-30 bg-gray-800 rounded overflow-hidden shadow-lg">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-600 to-gray-800 opacity-50" />
          <div className="absolute inset-0 backdrop-blur-sm" />
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              opacity: useTransform(scrollProgress, [0.6, 0.62], [0, 1])
            }}
          >
            <div className="text-red-500 text-4xl font-bold">×</div>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  if (category === "duplicates") {
    // 중복 사진들 - 그룹으로 모이고 하나만 선택됨
    const groupIndex = Math.floor(index / 5);
    const inGroupIndex = index % 5;
    const isSelected = inGroupIndex === 0;

    const groupPositions = [
      { x: -300, y: -100 },
      { x: 0, y: -100 },
      { x: 300, y: -100 },
      { x: -200, y: 100 },
      { x: 200, y: 100 },
    ];

    const groupPos = groupPositions[groupIndex % groupPositions.length];

    // 초기 위치에서 그룹 위치로 이동
    const x = useTransform(
      scrollProgress,
      timing.group,
      [randomValues.x, groupPos.x + inGroupIndex * 15]
    );

    const y = useTransform(
      scrollProgress,
      timing.group,
      [randomValues.y, groupPos.y + inGroupIndex * 5]
    );

    const scale = useTransform(
      scrollProgress,
      timing.select,
      [1, isSelected ? 1.2 : 0.8]
    );

    // Stage 3에서 사라지도록 추가 타이밍
    const opacity = isSelected
      ? useTransform(
          scrollProgress,
          [0.65, 0.68, 0.72, 0.75, 0.76, 0.78],
          [0, 1, 1, 1, 1, 0]
        )
      : useTransform(
          scrollProgress,
          [0.65, 0.68, 0.72, 0.75, 0.76, 0.78],
          [0, 1, 1, 0.3, 0.3, 0]
        );

    const zIndex = isSelected ? 10 : 5 - inGroupIndex;

    return (
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          x,
          y,
          scale,
          opacity,
          zIndex,
          rotate: useTransform(scrollProgress, timing.group, [randomValues.rotation, 0]),
        }}
      >
        <div className="relative w-16 h-24 md:w-20 md:h-30 bg-gray-800 rounded overflow-hidden shadow-lg">
          <div className={`absolute inset-0 bg-gradient-to-br ${
            isSelected ? 'from-purple-600 to-pink-600' : 'from-gray-700 to-gray-900'
          }`} />
          {isSelected && (
            <motion.div
              className="absolute inset-0 border-2 border-yellow-400 rounded"
              style={{
                opacity: useTransform(scrollProgress, [0.73, 0.75], [0, 1])
              }}
            />
          )}
        </div>
      </motion.div>
    );
  }

  if (category === "selected") {
    // 최종 선택된 사진들 - 수평 정렬
    const horizontalX = -600 + (index % 15) * 85;
    
    const x = useTransform(
      scrollProgress,
      [0.77, 0.82],
      [randomValues.x * 0.5, horizontalX]
    );

    const y = useTransform(
      scrollProgress,
      [0.77, 0.82],
      [randomValues.y * 0.5, 0]
    );

    const scale = useTransform(
      scrollProgress,
      [0.77, 0.82],
      [0.8, 0.95]
    );

    const opacity = useTransform(
      scrollProgress,
      timing.fadeIn,
      [0, 1]
    );

    return (
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          x,
          y,
          scale,
          opacity,
          rotate: useTransform(scrollProgress, timing.arrange, [randomValues.rotation * 0.5, 0]),
        }}
      >
        <div className="relative w-20 h-30 md:w-24 md:h-36 bg-gray-800 rounded-lg overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-600 to-purple-600" />
          <div className="absolute inset-0 border-2 border-white/20 rounded-lg" />
          <div className="absolute bottom-2 right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-black">★</span>
          </div>
        </div>
      </motion.div>
    );
  }

  return null;
}

export default function SolutionShowcase({ scrollProgress }: SolutionShowcaseProps) {
  // UI 요소들의 opacity
  const step1Opacity = useTransform(scrollProgress, [0.55, 0.58, 0.63, 0.65], [0, 1, 1, 0]);
  const step2Opacity = useTransform(scrollProgress, [0.65, 0.68, 0.73, 0.74], [0, 1, 1, 0]);
  const step3Opacity = useTransform(scrollProgress, [0.76, 0.78, 0.85, 0.87], [0, 1, 1, 0]);

  return (
    <div className="relative w-full h-full">
      {/* 배경 그라데이션 */}
      <motion.div
        className="absolute inset-0 bg-gradient-radial from-purple-900/20 via-transparent to-transparent"
        style={{
          opacity: useTransform(scrollProgress, [0.55, 0.6, 0.9, 0.95], [0, 1, 1, 0])
        }}
      />

      {/* Step 1: 흐린 사진 제거 */}
      <motion.div
        className="absolute left-10 top-1/4 z-20"
        style={{ opacity: step1Opacity }}
      >
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
            <span className="text-purple-400 font-bold">1</span>
          </div>
          <h3 className="text-2xl font-light text-white">흐릿하거나 눈 감은 사진 자동 제거</h3>
        </div>
        <p className="text-gray-400 ml-16">AI가 기술적으로 문제있는 사진들을 먼저 걸러냅니다</p>
      </motion.div>

      {/* Step 2: 유사 사진 그룹화 */}
      <motion.div
        className="absolute right-10 top-1/2 text-right z-20"
        style={{ opacity: step2Opacity }}
      >
        <div className="flex items-center gap-4 mb-2 justify-end">
          <h3 className="text-2xl font-light text-white">비슷한 구도의 사진들을 그룹으로 정리</h3>
          <div className="w-12 h-12 rounded-full bg-pink-500/20 flex items-center justify-center">
            <span className="text-pink-400 font-bold">2</span>
          </div>
        </div>
        <p className="text-gray-400 mr-16">같은 순간의 여러 컷 중 최고의 한 장만 선별합니다</p>
      </motion.div>

      {/* Step 3: 최종 선별 */}
      <motion.div
        className="absolute left-1/2 bottom-1/4 transform -translate-x-1/2 text-center z-20"
        style={{ opacity: step3Opacity }}
      >
        <div className="flex items-center gap-4 mb-4 justify-center">
          <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
            <span className="text-purple-400 font-bold">3</span>
          </div>
          <h3 className="text-2xl font-light text-white">앨범에 들어갈 최종 사진 추천</h3>
        </div>
        <p className="text-gray-400 max-w-md mx-auto">
          구성과 감정, 스토리를 고려한 완벽한 셀렉션
        </p>
      </motion.div>

      {/* 사진 애니메이션들 */}
      <div className="absolute inset-0">
        {/* 흐린 사진들 (30개) */}
        {Array.from({ length: 30 }, (_, i) => (
          <PhotoMiniature
            key={`blurry-${i}`}
            index={i}
            category="blurry"
            scrollProgress={scrollProgress}
          />
        ))}

        {/* 중복 사진들 (50개) */}
        {Array.from({ length: 50 }, (_, i) => (
          <PhotoMiniature
            key={`duplicates-${i}`}
            index={i}
            category="duplicates"
            scrollProgress={scrollProgress}
          />
        ))}

        {/* 최종 선택된 사진들 (15개) */}
        {Array.from({ length: 15 }, (_, i) => (
          <PhotoMiniature
            key={`selected-${i}`}
            index={i}
            category="selected"
            scrollProgress={scrollProgress}
          />
        ))}
      </div>

    </div>
  );
}
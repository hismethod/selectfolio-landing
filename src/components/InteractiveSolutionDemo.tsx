"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { motion, useScroll, useTransform, AnimatePresence, MotionValue } from "framer-motion";
import { usePhotos } from "@/contexts/PhotoContext";

// Separate component to handle time display without conditional hooks
function TimeDisplay({ timeProgress }: { timeProgress: MotionValue<number> }) {
  return (
    <motion.span className="font-mono">
      {useTransform(timeProgress, (value) => {
        const minutes = Math.floor(value / 60);
        const seconds = Math.floor(value % 60);
        return `${minutes}:${seconds.toString().padStart(2, '0')}`;
      })}
    </motion.span>
  );
}

export default function InteractiveSolutionDemo() {
  const { photos } = usePhotos();
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [removedPhotos, setRemovedPhotos] = useState<Set<string>>(new Set());
  const [nearbyPhotoCount, setNearbyPhotoCount] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  // Safe zone configuration
  const safeZone = {
    x: 200,
    y: 100
  };
  
  // Memoize initial positions with stable random values
  const initialPositions = useMemo(() => {
    return photos.map((photo, index) => {
      // Use deterministic pseudo-random based on photo ID
      const seed = photo.id.charCodeAt(0) + photo.id.charCodeAt(1) || index;
      const random1 = ((seed * 9301 + 49297) % 233280) / 233280;
      const random2 = ((seed * 12345 + 67890) % 233280) / 233280;
      const random3 = ((seed * 54321 + 98765) % 233280) / 233280;
      const random4 = ((seed * 13579 + 24680) % 233280) / 233280;
      
      const x = (random1 - 0.5) * 1200;
      const y = (random2 - 0.5) * 800;
      const rotate = (random3 - 0.5) * 45;
      const scale = 0.6 + random4 * 0.8;
      
      return {
        id: photo.id,
        x,
        y,
        rotate,
        scale
      };
    });
  }, [photos]);
  
  // Track current step based on scroll - More granular control
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (value) => {
      // More detailed step calculation for smoother transitions
      if (value < 0.15) {
        setCurrentStep(0); // Initial chaos display
      } else if (value < 0.35) {
        setCurrentStep(1); // Quality check
      } else if (value < 0.6) {
        setCurrentStep(2); // Duplicate removal
      } else if (value < 0.85) {
        setCurrentStep(3); // Final selection
      } else {
        setCurrentStep(4); // Complete
      }
      
      // Progressive photo removal with smoother transitions
      if (value < 0.15) {
        // Show all photos in chaos
        setRemovedPhotos(new Set());
      } else if (value >= 0.15 && value < 0.35) {
        // Gradually remove blurry photos
        const removeRatio = (value - 0.15) / 0.2; // 0 to 1
        const toRemove = new Set<string>();
        photos.forEach((photo, index) => {
          // Deterministic removal based on index and ratio
          if ((index % 3 === 0 || index % 4 === 1) && index < photos.length * removeRatio * 0.3) {
            toRemove.add(photo.id);
          }
        });
        setRemovedPhotos(toRemove);
      } else if (value >= 0.35 && value < 0.6) {
        // Remove all blurry + gradually remove duplicates
        const removeRatio = (value - 0.35) / 0.25; // 0 to 1
        const toRemove = new Set<string>();
        photos.forEach((photo, index) => {
          if (index % 3 === 0 || index % 4 === 1) {
            toRemove.add(photo.id);
          } else if (index % 2 === 0 && index < photos.length * (0.3 + removeRatio * 0.2)) {
            toRemove.add(photo.id);
          }
        });
        setRemovedPhotos(toRemove);
      } else if (value >= 0.6 && value < 0.85) {
        // Gradually keep only best photos
        const keepRatio = (value - 0.6) / 0.25; // 0 to 1
        const toRemove = new Set<string>();
        const bestPhotos = photos.filter(p => p.status === "best");
        photos.forEach((photo) => {
          if (!bestPhotos.includes(photo)) {
            if (photo.status === "selected" && keepRatio < 0.5) {
              // Keep some selected photos initially
            } else {
              toRemove.add(photo.id);
            }
          }
        });
        setRemovedPhotos(toRemove);
      } else {
        // Keep only best 10
        const toRemove = new Set<string>();
        const bestPhotos = photos.filter(p => p.status === "best");
        photos.forEach((photo) => {
          if (!bestPhotos.includes(photo)) {
            toRemove.add(photo.id);
          }
        });
        setRemovedPhotos(toRemove);
      }
    });
    
    return () => unsubscribe();
  }, [scrollYProgress, photos]);
  
  // Time progress (0:00 to 5:00) - starts after chaos display
  const timeProgress = useTransform(scrollYProgress, [0.15, 1], [0, 300]); // 300 seconds = 5 minutes
  
  // Get active photos
  const activePhotos = photos.filter(p => !removedPhotos.has(p.id));
  const bestPhotos = photos.filter(p => p.status === "best");
  
  // Monitor photo density near text
  useEffect(() => {
    const count = activePhotos.filter(photo => {
      const pos = initialPositions.find(p => p.id === photo.id);
      return pos && Math.abs(pos.x) < 300 && Math.abs(pos.y) < 200;
    }).length;
    setNearbyPhotoCount(count);
  }, [activePhotos, initialPositions]);
  
  // Calculate dynamic background opacity based on nearby photos
  const textBgOpacity = nearbyPhotoCount > 10 ? 0.9 : 0.8;
  const textBgBlur = nearbyPhotoCount > 10 ? 15 : 10;
  
  // Individual step progress
  const finalReveal = useTransform(scrollYProgress, [0.85, 1], [0, 1]);
  
  const steps = [
    {
      title: "이렇게 많은 사진...",
      subtitle: "어떻게 정리하죠? 😰",
      status: "",
      color: "from-gray-500 to-gray-700"
    },
    {
      title: "AI가 1,200장을 분석 중...",
      subtitle: "얼굴 인식, 초점, 구도를 동시에 검사합니다",
      status: "품질 검사",
      color: "from-red-500 to-orange-500"
    },
    {
      title: "비슷한 구도를 비교 분석 중...",
      subtitle: "최고의 한 컷만 선별합니다",
      status: "중복 제거",
      color: "from-orange-500 to-yellow-500"
    },
    {
      title: "감동적인 순간을 선정 중...",
      subtitle: "10장의 베스트 컷을 만듭니다",
      status: "최종 선별",
      color: "from-yellow-500 to-green-500"
    },
    {
      title: "완료!",
      subtitle: "최고의 순간 10장이 선정되었습니다",
      status: "선별 완료",
      color: "from-green-500 to-blue-500"
    }
  ];
  
  return (
    <div ref={containerRef} className="relative min-h-[400vh] bg-black">
      {/* Photo grid first for immediate impact */}
      <motion.div 
        className="fixed inset-0 overflow-hidden pointer-events-none z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-full h-full flex items-center justify-center">
            <AnimatePresence>
              {activePhotos.map((photo, index) => {
                const totalPhotos = activePhotos.length;
                const isBest = bestPhotos.includes(photo);
                const initialPos = initialPositions.find(p => p.id === photo.id) || { x: 0, y: 0, rotate: 0, scale: 1 };
                
                // Calculate position based on step
                let x = 0;
                let y = 0;
                let scale = 1;
                let rotate = 0;
                let opacity = 1;
                
                if (currentStep === 0) {
                  // Initial overwhelming chaos - no safe zone
                  x = initialPos.x;
                  y = initialPos.y;
                  rotate = initialPos.rotate;
                  scale = initialPos.scale;
                  
                  // Slightly reduce opacity for photos directly behind text
                  if (Math.abs(x) < 200 && Math.abs(y) < 100) {
                    opacity = 0.7;
                  }
                } else if (currentStep === 1) {
                  // Start organizing with safe zone
                  x = initialPos.x * 0.8; // Slightly pull in
                  y = initialPos.y * 0.8;
                  rotate = initialPos.rotate * 0.5; // Less rotation
                  scale = initialPos.scale * 0.9;
                  
                  // Reduce opacity for photos behind text
                  if (Math.abs(x) < 300 && Math.abs(y) < 200) {
                    opacity = 0.6;
                  }
                } else if (currentStep === 2) {
                  // Grid formation avoiding center
                  const cols = 10;
                  const rows = Math.ceil(totalPhotos / cols);
                  const row = Math.floor(index / cols);
                  const col = index % cols;
                  const gridSpacing = 90;
                  const startX = -(cols - 1) * gridSpacing / 2;
                  const startY = -(rows - 1) * gridSpacing / 2;
                  x = startX + col * gridSpacing;
                  y = startY + row * gridSpacing;
                  
                  // Push away from center
                  if (Math.abs(x) < 150) {
                    x = x < 0 ? x - 150 : x + 150;
                  }
                  
                  scale = 0.9;
                  rotate = 0;
                } else if (currentStep >= 3 && isBest) {
                  // Final state - best photos only below text
                  const bestIndex = bestPhotos.indexOf(photo);
                  const bestCols = 5;
                  const bestRows = 2;
                  const bestRow = Math.floor(bestIndex / bestCols);
                  const bestCol = bestIndex % bestCols;
                  const spacing = 160;
                  x = (bestCol - (bestCols - 1) / 2) * spacing;
                  y = 150 + bestRow * spacing; // Position below text
                  scale = 1.3;
                  rotate = 0;
                }
                
                return (
                  <motion.div
                    key={photo.id}
                    layout
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{
                      opacity: removedPhotos.has(photo.id) ? 0 : opacity,
                      scale: removedPhotos.has(photo.id) ? 0 : scale,
                      x,
                      y,
                      rotate,
                      transition: {
                        type: "spring",
                        stiffness: 50,
                        damping: 20,
                        delay: index * 0.005
                      }
                    }}
                    exit={{ opacity: 0, scale: 0 }}
                    className="absolute w-16 h-20"
                    style={{ 
                      left: '50%',
                      top: '50%',
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    <div className={`w-full h-full rounded-lg overflow-hidden bg-gradient-to-br ${photo.gradient} 
                                    flex items-center justify-center transform-gpu
                                    ${isBest && currentStep >= 3 ? 'ring-4 ring-yellow-400 shadow-2xl shadow-yellow-400/50' : ''}`}>
                      <span className="text-2xl">{photo.icon}</span>
                    </div>
                    
                    {/* Removal indicator */}
                    {removedPhotos.has(photo.id) && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-red-500/50 rounded-lg flex items-center justify-center"
                      >
                        <span className="text-white text-4xl">❌</span>
                      </motion.div>
                    )}
                    
                    {/* Best photo indicator */}
                    {isBest && currentStep >= 3 && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 }}
                        className="absolute -top-2 -right-2 bg-yellow-400 rounded-full w-8 h-8 flex items-center justify-center"
                      >
                        <span className="text-black font-bold text-sm">✓</span>
                      </motion.div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
      
      {/* Fixed header with glassmorphism */}
      <div className="sticky top-0 z-30 h-screen flex items-center justify-center pointer-events-none">
        <motion.div 
          className="text-center max-w-4xl px-8 py-12 rounded-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          style={{
            background: `rgba(0, 0, 0, ${textBgOpacity})`,
            backdropFilter: `blur(${textBgBlur}px)`,
            boxShadow: '0 0 40px rgba(0, 0, 0, 0.5)',
          }}
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            {steps[currentStep].title}
          </h2>
          
          <p className="text-lg md:text-xl text-gray-300 mb-8">
            {steps[currentStep].subtitle}
          </p>
          
          {/* Progress indicator */}
          <div className="mt-8 max-w-xl mx-auto">
            <div className="relative h-3 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                style={{ width: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]) }}
              />
            </div>
            
            {/* Time display - only show after initial chaos */}
            <AnimatePresence>
              {currentStep > 0 && (
                <motion.div 
                  className="mt-4 flex justify-between text-sm text-gray-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <span>실제 소요 시간</span>
                  <TimeDisplay timeProgress={timeProgress} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Stats - show after initial delay */}
          <motion.div 
            className="mt-8 flex justify-center gap-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <div>
              <motion.p className="text-3xl font-bold text-white">
                {activePhotos.length}
              </motion.p>
              <p className="text-sm text-gray-400">남은 사진</p>
            </div>
            <div>
              <motion.p className="text-3xl font-bold text-red-400">
                {removedPhotos.size}
              </motion.p>
              <p className="text-sm text-gray-400">제거된 사진</p>
            </div>
            {currentStep >= 3 && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
              >
                <motion.p className="text-3xl font-bold text-green-400">
                  완료!
                </motion.p>
                <p className="text-sm text-gray-400">선별 완료</p>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
      
      {/* Final reveal CTA */}
      <motion.div 
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
        style={{ opacity: finalReveal }}
      >
        <motion.div
          initial={{ y: 50 }}
          animate={{ y: 0 }}
          className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 rounded-xl shadow-2xl"
        >
          <p className="text-white font-bold text-lg">
            5분 만에 완료! 지금 바로 시작하세요 →
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
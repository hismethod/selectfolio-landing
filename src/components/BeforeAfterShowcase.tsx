"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { usePhotos } from "@/contexts/PhotoContext";

interface BeforeAfterShowcaseProps {
  onComplete?: () => void;
}

export default function BeforeAfterShowcase({ }: BeforeAfterShowcaseProps) {
  const { photos } = usePhotos();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  // Transform scroll progress to step transitions
  const step1Progress = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const step2Progress = useTransform(scrollYProgress, [0.3, 0.6], [0, 1]);
  const step3Progress = useTransform(scrollYProgress, [0.6, 0.9], [0, 1]);
  
  // Photo counts for each step
  const step1Before = photos.length;
  const step1After = Math.floor(photos.length * 0.7);
  const step2Before = step1After;
  const step2After = Math.floor(photos.length * 0.2);
  const step3Before = step2After;
  const step3After = 10;
  
  // Filter photos based on status
  const bestPhotos = photos.filter(p => p.status === "best");
  const selectedPhotos = photos.filter(p => p.status === "selected" || p.status === "best");
  
  const steps = [
    {
      title: "Step 1: 품질 검사",
      subtitle: "AI가 흐릿하거나 눈을 감은 사진을 자동으로 감지합니다",
      description: "고급 이미지 분석 알고리즘으로 선명도, 초점, 얼굴 인식을 수행하여 품질이 낮은 사진을 제거합니다.",
      before: step1Before,
      after: step1After,
      removed: step1Before - step1After,
      beforePhotos: photos.slice(0, 24),
      afterPhotos: photos.slice(0, 18)
    },
    {
      title: "Step 2: 중복 제거",
      subtitle: "비슷한 구도의 사진 중 가장 좋은 컷만 선별합니다",
      description: "구도, 표정, 타이밍을 분석하여 연속 촬영된 사진이나 유사한 장면 중 최고의 순간만 남깁니다.",
      before: step2Before,
      after: step2After,
      removed: step2Before - step2After,
      beforePhotos: photos.slice(0, 18),
      afterPhotos: selectedPhotos.slice(0, 12)
    },
    {
      title: "Step 3: 최종 큐레이션",
      subtitle: "감동적이고 의미 있는 순간들만 엄선합니다",
      description: "구성, 감정, 스토리텔링 가치를 종합적으로 평가하여 앨범에 담을 최고의 사진만 선정합니다.",
      before: step3Before,
      after: step3After,
      removed: step3Before - step3After,
      beforePhotos: selectedPhotos.slice(0, 12),
      afterPhotos: bestPhotos
    }
  ];
  
  return (
    <div ref={containerRef} className="relative bg-black">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            AI가 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">5분</span>만에 해결합니다
          </h2>
          <p className="text-xl text-gray-300">
            스크롤하면서 3단계 프로세스를 확인하세요
          </p>
        </motion.div>
        
        {/* All Steps in Sequence */}
        <div className="space-y-32">
          {steps.map((step, index) => {
            const progress = index === 0 ? step1Progress : index === 1 ? step2Progress : step3Progress;
            
            return (
              <motion.div
                key={index}
                style={{ opacity: progress }}
                className="relative"
              >
                {/* Step header */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl md:text-3xl font-bold text-yellow-400 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-200 mb-2">
                    {step.subtitle}
                  </p>
                  <p className="text-sm text-gray-400 max-w-2xl mx-auto">
                    {step.description}
                  </p>
                </div>
            
            {/* Before/After comparison */}
            <div className="grid md:grid-cols-2 gap-8">
                    {/* Before */}
                    <motion.div 
                      className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                      <h4 className="text-xl font-bold mb-4 text-red-400">Before</h4>
                      <div className={`grid ${index === 2 ? 'grid-cols-4' : 'grid-cols-6'} gap-2 mb-4`}>
                        {step.beforePhotos.map((photo, photoIndex) => (
                          <motion.div
                            key={photo.id}
                            className="aspect-[3/4] rounded overflow-hidden relative"
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: photoIndex * 0.02 }}
                            viewport={{ once: true }}
                          >
                            <div className={`w-full h-full bg-gradient-to-br ${
                              index === 0 ? 'from-gray-600 to-gray-700' : photo.gradient
                            } flex items-center justify-center ${
                              index === 0 ? 'opacity-60' : ''
                            }`}>
                              <span className={`${index === 2 ? 'text-lg' : 'text-sm'} ${
                                index === 0 ? 'opacity-50' : ''
                              }`}>{photo.icon}</span>
                            </div>
                            {/* Quality indicators for step 1 */}
                            {index === 0 && photoIndex % 3 === 0 && (
                              <div className="absolute inset-0 bg-red-500/30 flex items-center justify-center">
                                <span className="text-red-500 text-xs font-bold bg-black/50 px-1 rounded">흐림</span>
                              </div>
                            )}
                            {index === 0 && photoIndex % 4 === 1 && (
                              <div className="absolute inset-0 bg-red-500/30 flex items-center justify-center">
                                <span className="text-red-500 text-xs font-bold bg-black/50 px-1 rounded">눈감음</span>
                              </div>
                            )}
                          </motion.div>
                        ))}
                      </div>
                      <div className="text-center">
                        <p className="text-gray-400">
                          전체: <span className="font-bold text-white text-xl">{step.before}장</span>
                        </p>
                      </div>
                    </motion.div>
                    
                    {/* After */}
                    <motion.div 
                      className="bg-gradient-to-br from-blue-900 to-purple-900 rounded-2xl p-6"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      viewport={{ once: true }}
                    >
                      <h4 className="text-xl font-bold mb-4 text-green-400">After</h4>
                      <div className={`grid ${
                        index === 2 ? 'grid-cols-3 md:grid-cols-6' : 
                        index === 1 ? 'grid-cols-4' : 'grid-cols-6'
                      } gap-2 mb-4`}>
                        {step.afterPhotos.map((photo, photoIndex) => (
                          <motion.div
                            key={photo.id}
                            className={`aspect-[3/4] rounded overflow-hidden relative ${
                              index === 2 ? 'ring-2 ring-yellow-400' : ''
                            }`}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ 
                              delay: photoIndex * 0.05
                            }}
                            viewport={{ once: true, amount: 0.5 }}
                          >
                            <div className={`w-full h-full bg-gradient-to-br ${photo.gradient} 
                                          flex items-center justify-center`}>
                              <span className={`${
                                index === 2 ? 'text-xl' : 
                                index === 1 ? 'text-lg' : 'text-sm'
                              }`}>{photo.icon}</span>
                            </div>
                            {/* Best cut indicator */}
                            {index === 2 && (
                              <motion.div 
                                className="absolute inset-0 pointer-events-none"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: photoIndex * 0.1 + 0.5 }}
                              >
                                <div className="absolute inset-0 bg-gradient-to-t from-yellow-400/20 to-transparent" />
                                <div className="absolute bottom-1 left-1 right-1">
                                  <motion.div
                                    initial={{ y: 10, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: photoIndex * 0.1 + 0.7 }}
                                    className="bg-yellow-400/90 py-0.5 rounded"
                                  >
                                    <p className="text-black text-[10px] text-center font-bold">선정</p>
                                  </motion.div>
                                </div>
                              </motion.div>
                            )}
                          </motion.div>
                        ))}
                      </div>
                      <div className="text-center">
                        <p className="text-gray-300">
                          선별 완료: <span className="font-bold text-green-400 text-xl">{step.after}장</span>
                        </p>
                        <p className="text-sm text-red-400 mt-1">
                          {step.removed}장 제거 (-{Math.round((step.removed / step.before) * 100)}%)
                        </p>
                      </div>
                    </motion.div>
                  </div>
            
                {/* Stats for final step */}
                {index === 2 && (
              <motion.div 
                className="mt-8 text-center bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="grid grid-cols-3 gap-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <motion.p 
                      className="text-3xl font-bold text-yellow-400"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                    >
                      5분
                    </motion.p>
                    <p className="text-sm text-gray-400">처리 시간</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <motion.p 
                      className="text-3xl font-bold text-green-400"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.9, type: "spring", stiffness: 200 }}
                    >
                      96.2%
                    </motion.p>
                    <p className="text-sm text-gray-400">감소율</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <motion.p 
                      className="text-3xl font-bold text-blue-400"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.0, type: "spring", stiffness: 200 }}
                    >
                      17시간
                    </motion.p>
                    <p className="text-sm text-gray-400">절약 시간</p>
                  </motion.div>
                </div>
              </motion.div>
            )}
              </motion.div>
            );
          })}
        </div>
        
      </div>
    </div>
  );
}
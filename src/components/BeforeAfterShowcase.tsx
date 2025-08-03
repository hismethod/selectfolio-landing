"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePhotos } from "@/contexts/PhotoContext";

interface BeforeAfterShowcaseProps {
  onComplete: () => void;
}

export default function BeforeAfterShowcase({ onComplete }: BeforeAfterShowcaseProps) {
  const { photos } = usePhotos();
  const [currentStep, setCurrentStep] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  
  const steps = [
    {
      title: "Step 1: 품질 검사",
      description: "흐릿하거나 눈감은 사진 자동 제거",
      before: photos.length,
      after: Math.floor(photos.length * 0.7),
      removed: Math.floor(photos.length * 0.3)
    },
    {
      title: "Step 2: 중복 제거",
      description: "비슷한 구도 중 최고만 선별",
      before: Math.floor(photos.length * 0.7),
      after: Math.floor(photos.length * 0.2),
      removed: Math.floor(photos.length * 0.5)
    },
    {
      title: "Step 3: 최종 큐레이션",
      description: "감동적인 순간만 엄선",
      before: Math.floor(photos.length * 0.2),
      after: 47,
      removed: Math.floor(photos.length * 0.2) - 47
    }
  ];
  
  const currentStepData = steps[currentStep];
  
  // Filter photos based on current step
  const beforePhotos = photos.slice(0, currentStepData.before);
  const afterPhotos = photos
    .filter(p => p.status === "selected" || p.status === "best")
    .slice(0, currentStepData.after);
  
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };
  
  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setSliderPosition(50);
    } else {
      onComplete();
    }
  };
  
  return (
    <div className="relative min-h-screen p-8 flex flex-col">
      {/* Header */}
      <div className="text-center mb-8">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold mb-4"
          key={currentStep}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          AI가 작업하는 과정
        </motion.h2>
        <div className="flex justify-center gap-2 mb-8">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`h-1 w-24 rounded-full transition-all duration-300 ${
                index <= currentStep ? 'bg-gradient-to-r from-blue-500 to-purple-500' : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>
      
      {/* Step Info */}
      <motion.div
        className="text-center mb-8"
        key={currentStep}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h3 className="text-2xl font-bold text-yellow-400 mb-2">
          {currentStepData.title}
        </h3>
        <p className="text-gray-300 text-lg mb-4">
          {currentStepData.description}
        </p>
        <div className="flex justify-center gap-8 text-lg">
          <div>
            <span className="text-gray-400">처리 전:</span>{' '}
            <span className="font-bold">{currentStepData.before}장</span>
          </div>
          <div>
            <span className="text-gray-400">처리 후:</span>{' '}
            <span className="font-bold text-green-400">{currentStepData.after}장</span>
          </div>
          <div>
            <span className="text-gray-400">제거:</span>{' '}
            <span className="font-bold text-red-400">-{currentStepData.removed}장</span>
          </div>
        </div>
      </motion.div>
      
      {/* Before/After Comparison */}
      <div className="flex-1 relative max-w-6xl mx-auto w-full">
        <div className="relative h-[500px] rounded-2xl overflow-hidden">
          {/* Before (Left) */}
          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 p-8">
              <h4 className="text-xl font-bold mb-4 text-red-400">Before</h4>
              <div className="grid grid-cols-8 gap-1 opacity-60">
                {beforePhotos.slice(0, 64).map((photo, index) => (
                  <motion.div
                    key={photo.id}
                    className="aspect-[3/4] rounded bg-gradient-to-br from-gray-600 to-gray-700"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.01 }}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-xs opacity-50">{photo.icon}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
              {beforePhotos.length > 64 && (
                <p className="text-center mt-4 text-gray-500">
                  +{beforePhotos.length - 64}장 더...
                </p>
              )}
            </div>
          </div>
          
          {/* After (Right) */}
          <div 
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-purple-900 p-8">
              <h4 className="text-xl font-bold mb-4 text-green-400">After</h4>
              <div className="grid grid-cols-6 gap-2">
                {afterPhotos.slice(0, 24).map((photo, index) => (
                  <motion.div
                    key={photo.id}
                    className={`aspect-[3/4] rounded overflow-hidden ${
                      photo.status === 'best' ? 'ring-2 ring-yellow-400' : ''
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.02 }}
                  >
                    <div className={`w-full h-full bg-gradient-to-br ${photo.gradient} 
                                  flex items-center justify-center`}>
                      <span className="text-2xl">{photo.icon}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
              {afterPhotos.length > 24 && (
                <p className="text-center mt-4 text-gray-400">
                  +{afterPhotos.length - 24}장 더...
                </p>
              )}
            </div>
          </div>
          
          {/* Slider Handle */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize"
            style={{ left: `${sliderPosition}%` }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                          w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2">
                <path d="M8 6l-4 6 4 6M16 6l4 6-4 6" />
              </svg>
            </div>
          </div>
          
          {/* Slider Input (invisible) */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={handleSliderChange}
            className="absolute inset-0 opacity-0 cursor-ew-resize"
          />
        </div>
        
        {/* Labels */}
        <div className="flex justify-between mt-4 px-8">
          <span className="text-red-400 font-medium">많고 정리 안 됨</span>
          <span className="text-green-400 font-medium">적고 잘 정리됨</span>
        </div>
      </div>
      
      {/* Action Button */}
      <div className="text-center mt-8">
        <motion.button
          onClick={handleNextStep}
          className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 
                   rounded-full text-lg font-medium hover:scale-105 
                   transition-transform duration-200"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {currentStep < steps.length - 1 ? '다음 단계 보기' : '완료'}
        </motion.button>
      </div>
    </div>
  );
}
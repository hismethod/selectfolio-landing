"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { usePhotos } from "@/contexts/PhotoContext";
import { ANIMATION_DURATIONS } from "@/constants/animation";

interface InteractivePhotoDemoProps {
  onComplete?: () => void;
  onGameComplete?: () => void;
}

export default function InteractivePhotoDemo({ }: InteractivePhotoDemoProps) {
  const { photos } = usePhotos();
  const [selectedPhotos, setSelectedPhotos] = useState<Set<string>>(new Set());
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hasEnteredSection, setHasEnteredSection] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.3, once: true });
  
  // Create many photos for truly overwhelming effect
  const displayPhotos = [...photos, ...photos, ...photos, ...photos, ...photos, ...photos, ...photos, ...photos].slice(0, 800);
  
  // Trigger animation when section comes into view
  useEffect(() => {
    if (isInView) {
      setHasEnteredSection(true);
    }
  }, [isInView]);
  
  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const scrollTop = scrollRef.current.scrollTop;
        const scrollHeight = scrollRef.current.scrollHeight;
        const clientHeight = scrollRef.current.clientHeight;
        const progress = scrollTop / (scrollHeight - clientHeight);
        
        setScrollProgress(progress);
      }
    };
    
    const element = scrollRef.current;
    if (element) {
      element.addEventListener('scroll', handleScroll);
      return () => element.removeEventListener('scroll', handleScroll);
    }
  }, []);
  
  const handlePhotoClick = (photoId: string) => {
    const newSelected = new Set(selectedPhotos);
    if (newSelected.has(photoId)) {
      newSelected.delete(photoId);
    } else {
      newSelected.add(photoId);
    }
    setSelectedPhotos(newSelected);
    
    // Auto-scroll to next section when 10 photos are selected
    if (newSelected.size === 10) {
      setTimeout(() => {
        const nextSection = document.querySelector('#ai-solution-section');
        if (nextSection) {
          nextSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 1500);
    }
  };
  
  return (
    <div ref={containerRef} className="relative">
      {/* Sticky Header */}
      <div className="sticky top-0 bg-black/95 backdrop-blur-sm z-40 p-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className="text-2xl md:text-3xl font-bold text-center mb-2"
            initial={{ opacity: 0, y: -20 }}
            animate={hasEnteredSection ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: ANIMATION_DURATIONS.FADE_IN_NORMAL }}
          >
            실제 결혼식 사진 1,200장 중 일부입니다
          </motion.h2>
          <motion.p 
            className="text-lg md:text-xl text-center text-gray-400"
            initial={{ opacity: 0 }}
            animate={hasEnteredSection ? { opacity: 1 } : {}}
            transition={{ delay: 0.3, duration: ANIMATION_DURATIONS.FADE_IN_NORMAL }}
          >
            마음에 드는 사진 10장만 골라보세요
          </motion.p>
          <motion.div
            className="text-center mt-4"
            initial={{ opacity: 0 }}
            animate={hasEnteredSection ? { opacity: 1 } : {}}
            transition={{ delay: 0.6, duration: ANIMATION_DURATIONS.FADE_IN_NORMAL }}
          >
            <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
              <span className={`text-lg font-medium ${
                selectedPhotos.size === 0 ? 'text-gray-400' : 
                selectedPhotos.size < 10 ? 'text-yellow-400' : 
                selectedPhotos.size === 10 ? 'text-green-400' : 'text-red-400'
              }`}>
                {selectedPhotos.size} / 10장 선택
              </span>
              {selectedPhotos.size > 0 && selectedPhotos.size < 10 && (
                <span className="text-sm text-gray-500">
                  {10 - selectedPhotos.size}장 더 선택하세요
                </span>
              )}
              {selectedPhotos.size === 10 && (
                <motion.span 
                  className="text-sm text-green-400 font-medium"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  ✓ 완료! AI가 분석을 시작합니다...
                </motion.span>
              )}
              {selectedPhotos.size > 10 && (
                <span className="text-sm text-red-400">
                  {selectedPhotos.size - 10}장 초과
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Photo Container */}
      <div 
        ref={scrollRef}
        className="relative bg-gray-950 min-h-screen pb-20"
      >
        {/* Overwhelming photo grid */}
        <motion.div 
          className="grid grid-cols-12 md:grid-cols-20 lg:grid-cols-25 gap-0.5 p-2"
          initial={{ opacity: 0 }}
          animate={hasEnteredSection ? { opacity: 1 } : {}}
          transition={{ duration: ANIMATION_DURATIONS.TRANSITION_SHORT }}
        >
          {displayPhotos.map((photo, index) => {
            return (
              <motion.div
                key={`${photo.id}-${index}`}
                className={`relative aspect-[3/4] cursor-pointer overflow-hidden
                          ${selectedPhotos.has(`${photo.id}-${index}`) ? 'ring-2 ring-yellow-400 z-10' : ''}
                          hover:z-20 transition-all duration-200`}
                onClick={() => handlePhotoClick(`${photo.id}-${index}`)}
                initial={{ opacity: 0 }}
                animate={hasEnteredSection ? { opacity: 1 } : {}}
                transition={{ 
                  delay: Math.min(index * 0.0002, 0.2),
                  duration: 0.1
                }}
                whileHover={{ scale: 1.05, zIndex: 30 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className={`w-full h-full bg-gradient-to-br ${photo.gradient} 
                              flex items-center justify-center relative`}>
                  <span className="text-xl md:text-2xl opacity-40">{photo.icon}</span>
                  
                  
                  {/* Selection overlay */}
                  {selectedPhotos.has(`${photo.id}-${index}`) && (
                    <motion.div
                      className="absolute inset-0 bg-yellow-400/30 flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <span className="text-2xl">✓</span>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
      
    </div>
  );
}
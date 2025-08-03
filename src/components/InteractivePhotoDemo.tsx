"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { usePhotos } from "@/contexts/PhotoContext";

interface InteractivePhotoDemoProps {
  onComplete?: () => void;
  onGameComplete?: () => void;
}

export default function InteractivePhotoDemo({ }: InteractivePhotoDemoProps) {
  const { photos } = usePhotos();
  const [selectedPhotos, setSelectedPhotos] = useState<Set<string>>(new Set());
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.1 });
  
  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (scrollRef.current) {
        const scrollTop = scrollRef.current.scrollTop;
        const scrollHeight = scrollRef.current.scrollHeight;
        const clientHeight = scrollRef.current.clientHeight;
        
        // Show message when scrolled halfway
        if (scrollTop > (scrollHeight - clientHeight) * 0.3 && !showMessage) {
          setShowMessage(true);
        }
        
        // Track if user has scrolled
        if (scrollTop > 100) {
          setIsScrolled(true);
        }
      }
    };
    
    const element = scrollRef.current;
    if (element) {
      element.addEventListener('scroll', handleScroll);
      return () => element.removeEventListener('scroll', handleScroll);
    }
  }, [showMessage]);
  
  const handlePhotoClick = (photoId: string) => {
    const newSelected = new Set(selectedPhotos);
    if (newSelected.has(photoId)) {
      newSelected.delete(photoId);
    } else {
      newSelected.add(photoId);
    }
    setSelectedPhotos(newSelected);
  };
  
  // Show more photos to create overwhelming effect
  const displayPhotos = photos.slice(0, 200);
  
  // Group similar photos together
  const groupedPhotos = displayPhotos.reduce((acc, photo, index) => {
    const groupIndex = Math.floor(index / 5);
    if (!acc[groupIndex]) acc[groupIndex] = [];
    acc[groupIndex].push(photo);
    return acc;
  }, {} as { [key: number]: typeof photos });
  
  return (
    <div ref={containerRef} className="relative min-h-screen">
      {/* Header */}
      <div className="sticky top-0 bg-black/90 backdrop-blur-sm z-40 p-6">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className="text-3xl md:text-4xl font-bold text-center mb-2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            1,247장의 결혼식 사진 중에서
          </motion.h2>
          <motion.p 
            className="text-xl md:text-2xl text-center text-gray-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            베스트 사진 47장을 골라보세요
          </motion.p>
          {selectedPhotos.size > 0 && (
            <motion.div
              className="text-center mt-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <span className="text-yellow-400 text-lg">선택한 사진: {selectedPhotos.size}장</span>
            </motion.div>
          )}
        </div>
      </div>
      
      {/* Scrollable Photo Container */}
      <div 
        ref={scrollRef}
        className="relative h-[70vh] overflow-y-auto px-8 pb-8"
        style={{ scrollbarWidth: 'thin' }}
      >
        {/* Similar photos grouped together */}
        {Object.values(groupedPhotos).map((group, groupIndex) => (
          <div key={groupIndex} className="mb-12">
            <div className="text-sm text-gray-500 mb-3 sticky top-0 bg-black/80 backdrop-blur-sm py-2">
              {groupIndex === 0 && "👰 신부 입장"}
              {groupIndex === 5 && "💐 부케 토스"}
              {groupIndex === 10 && "🎂 케이크 커팅"}
              {groupIndex === 15 && "💃 첫 춤"}
              {groupIndex === 20 && "📸 단체 사진"}
              {groupIndex === 25 && "🎉 축하 인사"}
              {groupIndex === 30 && "🍾 건배"}
              {groupIndex > 30 && "📷 기타 순간들..."}
            </div>
            <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
              {group.map((photo, photoIndex) => (
                <motion.div
                  key={photo.id}
                  className={`relative aspect-[3/4] rounded cursor-pointer overflow-hidden
                            ${selectedPhotos.has(photo.id) ? 'ring-2 ring-yellow-400' : ''}`}
                  onClick={() => handlePhotoClick(photo.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: photoIndex * 0.02 }}
                >
                  <div className={`w-full h-full bg-gradient-to-br ${photo.gradient} 
                                flex items-center justify-center relative`}>
                    <span className="text-2xl md:text-3xl opacity-50">{photo.icon}</span>
                    {photoIndex > 0 && photoIndex < 4 && (
                      <div className="absolute inset-0 bg-red-500/10" />
                    )}
                  </div>
                  {selectedPhotos.has(photo.id) && (
                    <motion.div
                      className="absolute inset-0 bg-yellow-400/20"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    />
                  )}
                  
                  {/* Similar photo badge */}
                  {photoIndex > 0 && photoIndex < 4 && (
                    <div className="absolute top-1 right-1 px-1 py-0.5 bg-red-500 text-white text-[10px] rounded">
                      유사
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
        
        {/* End message */}
        <div className="text-center py-12 text-gray-400">
          <p className="text-lg mb-2">아직 1,047장이 더 있습니다...</p>
          <p className="text-sm">모든 사진을 확인하려면 약 2시간이 필요합니다</p>
        </div>
      </div>
      
      {/* Floating Message */}
      <AnimatePresence>
        {showMessage && (
          <motion.div
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-gradient-to-r from-purple-900/90 to-pink-900/90 backdrop-blur-sm rounded-2xl p-6 max-w-md mx-4 z-50 border border-white/10"
            initial={{ opacity: 0, y: 100, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 100 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            <h3 className="text-xl font-bold mb-2 text-yellow-400">힘드시죠? 😓</h3>
            <p className="text-gray-200 mb-3">
              수백 장의 비슷한 사진 중에서 베스트를 고르는 건 정말 어려운 일입니다.
            </p>
            <p className="text-sm text-gray-300">
              <span className="text-purple-400 font-medium">AI는 5분</span>만에 모든 사진을 분석하고
              <span className="text-pink-400 font-medium"> 최고의 47장</span>을 선별합니다.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
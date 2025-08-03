"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { usePhotos } from "@/contexts/PhotoContext";

interface InteractivePhotoDemoProps {
  onComplete: () => void;
}

export default function InteractivePhotoDemo({ onComplete }: InteractivePhotoDemoProps) {
  const { photos } = usePhotos();
  const [selectedPhotos, setSelectedPhotos] = useState<Set<string>>(new Set());
  const [showOverwhelm, setShowOverwhelm] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [showGiveUp, setShowGiveUp] = useState(false);
  
  // Timer to show how long user is spending
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpent(prev => prev + 1);
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  // Show overwhelm message after 10 seconds
  useEffect(() => {
    if (timeSpent === 10) {
      setShowOverwhelm(true);
    }
    if (timeSpent === 20) {
      setShowGiveUp(true);
    }
  }, [timeSpent]);
  
  const handlePhotoClick = (photoId: string) => {
    const newSelected = new Set(selectedPhotos);
    if (newSelected.has(photoId)) {
      newSelected.delete(photoId);
    } else {
      newSelected.add(photoId);
    }
    setSelectedPhotos(newSelected);
  };
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  // Show only first 50 photos for interactive demo
  const displayPhotos = photos.slice(0, 50);
  
  return (
    <div className="relative min-h-screen p-8">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-black/80 backdrop-blur-sm z-40 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold mb-2">비슷한 사진 중에서 골라보세요</h2>
            <p className="text-gray-400">
              총 1,247장 중 처음 50장만 보여드립니다
            </p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-mono text-yellow-400">
              {formatTime(timeSpent)}
            </div>
            <div className="text-sm text-gray-400">
              선택한 사진: {selectedPhotos.size}장
            </div>
          </div>
        </div>
      </div>
      
      {/* Photo Grid */}
      <div className="mt-32 grid grid-cols-5 md:grid-cols-10 gap-2 max-w-7xl mx-auto">
        {displayPhotos.map((photo) => (
          <motion.div
            key={photo.id}
            className={`relative aspect-[3/4] rounded cursor-pointer overflow-hidden
                      ${selectedPhotos.has(photo.id) ? 'ring-2 ring-yellow-400' : ''}`}
            onClick={() => handlePhotoClick(photo.id)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: Math.random() * 0.5 }}
          >
            <div className={`w-full h-full bg-gradient-to-br ${photo.gradient} 
                          flex items-center justify-center`}>
              <span className="text-4xl opacity-50">{photo.icon}</span>
            </div>
            {selectedPhotos.has(photo.id) && (
              <motion.div
                className="absolute inset-0 bg-yellow-400/20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              />
            )}
            
            {/* Similar photo indicator */}
            {photo.category === photos[displayPhotos.indexOf(photo) + 1]?.category && (
              <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" 
                   title="비슷한 사진" />
            )}
          </motion.div>
        ))}
      </div>
      
      {/* More photos indicator */}
      <div className="text-center mt-8 text-gray-400">
        <p className="text-lg">아직 1,197장이 더 남았습니다...</p>
      </div>
      
      {/* Overwhelm Messages */}
      <AnimatePresence>
        {showOverwhelm && !showGiveUp && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 
                     flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-black/80 p-8 rounded-2xl max-w-md text-center"
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
            >
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">
                10초가 지났습니다
              </h3>
              <p className="text-gray-300 mb-6">
                아직 {selectedPhotos.size}장밖에 고르지 못했네요.<br />
                이 속도라면 전체를 고르는데 <span className="text-red-400 font-bold">7시간</span>이 걸립니다.
              </p>
              <button
                onClick={() => setShowOverwhelm(false)}
                className="px-6 py-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
              >
                계속 고르기
              </button>
            </motion.div>
          </motion.div>
        )}
        
        {showGiveUp && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 
                     flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="bg-black/90 p-8 rounded-2xl max-w-md text-center"
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
            >
              <motion.h3 
                className="text-3xl font-bold mb-4 text-red-400"
                animate={{ x: [-2, 2, -2, 2, 0] }}
                transition={{ duration: 0.3 }}
              >
                정말 힘드시죠?
              </motion.h3>
              <p className="text-gray-300 mb-6">
                비슷한 사진들 중에서 뭘 골라야 할지 모르겠고,<br />
                시간은 계속 흘러가고...
              </p>
              <p className="text-xl text-yellow-400 mb-8">
                AI가 도와드릴게요
              </p>
              <button
                onClick={onComplete}
                className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 
                         rounded-full text-lg font-medium hover:scale-105 
                         transition-transform duration-200"
              >
                AI 솔루션 보기
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
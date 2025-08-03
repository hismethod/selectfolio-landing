"use client";

import { forwardRef } from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import PhotoCloud from "@/components/PhotoCloud";
import { LAYOUT } from "@/constants/layout";

interface PhotoCloudSectionProps {
  scrollProgress: MotionValue<number>;
}

const PhotoCloudSection = forwardRef<HTMLElement, PhotoCloudSectionProps>(
  ({ scrollProgress }, ref) => {
    return (
      <section ref={ref} className={`relative ${LAYOUT.SECTION_HEIGHTS.PHOTO_CLOUD}`}>
        <div className={`sticky top-0 ${LAYOUT.SECTION_HEIGHTS.HERO} flex items-center justify-center overflow-hidden`}>
          <PhotoCloud 
            photoUrls={[]} 
            scrollProgress={scrollProgress}
          />
          
          {/* 스크롤 진행 표시기 */}
          <motion.div 
            className="fixed bottom-8 left-1/2 -translate-x-1/2 w-48 h-1 bg-gray-800 rounded-full overflow-hidden"
            style={{
              opacity: useTransform(scrollProgress, 
                [0, 0.1, 0.8, 0.9], 
                [0, 1, 1, 0]
              )
            }}
          >
            <motion.div 
              className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full"
              style={{
                width: useTransform(scrollProgress, [0, 1], ['0%', '100%'])
              }}
            />
          </motion.div>
          
          {/* 단계별 힌트 텍스트 */}
          <motion.div 
            className="fixed bottom-16 left-1/2 -translate-x-1/2 text-center"
            style={{
              opacity: useTransform(scrollProgress, 
                [0, 0.1, 0.8, 0.9], 
                [0, 1, 1, 0]
              )
            }}
          >
            <motion.p 
              className="text-sm text-gray-400"
              style={{
                opacity: useTransform(scrollProgress, 
                  [0.05, 0.1, 0.25, 0.3], 
                  [0, 1, 1, 0]
                )
              }}
            >
              수천 장의 사진들...
            </motion.p>
            <motion.p 
              className="text-sm text-gray-400"
              style={{
                opacity: useTransform(scrollProgress, 
                  [0.25, 0.3, 0.5, 0.55], 
                  [0, 1, 1, 0]
                )
              }}
            >
              하나하나 확인하려면 몇 시간이 걸릴지...
            </motion.p>
            <motion.p 
              className="text-sm text-gray-400"
              style={{
                opacity: useTransform(scrollProgress, 
                  [0.55, 0.6, 0.7, 0.75], 
                  [0, 1, 1, 0]
                )
              }}
            >
              조금만 더 기다려주세요...
            </motion.p>
          </motion.div>
        </div>
      </section>
    );
  }
);

PhotoCloudSection.displayName = "PhotoCloudSection";

export default PhotoCloudSection;
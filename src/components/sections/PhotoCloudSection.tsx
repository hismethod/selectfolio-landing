"use client";

import { forwardRef } from "react";
import { MotionValue } from "framer-motion";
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
        </div>
      </section>
    );
  }
);

PhotoCloudSection.displayName = "PhotoCloudSection";

export default PhotoCloudSection;
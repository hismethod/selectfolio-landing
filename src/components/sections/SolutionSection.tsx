"use client";

import { forwardRef } from "react";
import { MotionValue } from "framer-motion";
import SolutionShowcase from "@/components/SolutionShowcase";
import { LAYOUT } from "@/constants/layout";

interface SolutionSectionProps {
  scrollProgress: MotionValue<number>;
}

const SolutionSection = forwardRef<HTMLElement, SolutionSectionProps>(
  ({ scrollProgress }, ref) => {
    return (
      <section ref={ref} className={`relative ${LAYOUT.SECTION_HEIGHTS.SOLUTION}`}>
        <div className={`sticky top-0 ${LAYOUT.SECTION_HEIGHTS.HERO} flex items-center justify-center overflow-hidden ${LAYOUT.COLORS.GRADIENT_BACKGROUND}`}>
          <SolutionShowcase scrollProgress={scrollProgress} />
        </div>
      </section>
    );
  }
);

SolutionSection.displayName = "SolutionSection";

export default SolutionSection;
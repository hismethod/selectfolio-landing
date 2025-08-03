"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";
import HeroSection from "@/components/sections/HeroSection";
import PhotoCloudSection from "@/components/sections/PhotoCloudSection";
import SolutionSection from "@/components/sections/SolutionSection";
import ValuePropositionSection from "@/components/sections/ValuePropositionSection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const photoCloudRef = useRef<HTMLElement>(null);
  const solutionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  // PhotoCloud 섹션을 위한 별도 스크롤 진행도
  const { scrollYProgress: photoCloudProgress } = useScroll({
    target: photoCloudRef,
    offset: ["start end", "end start"]
  });
  
  // Solution 섹션을 위한 별도 스크롤 진행도
  const { scrollYProgress: solutionProgress } = useScroll({
    target: solutionRef,
    offset: ["start end", "end start"]
  });

  return (
    <div ref={containerRef} className="relative bg-black text-white">
      {/* Section 1: 오프닝 (The Reality Check) */}
      <HeroSection scrollYProgress={scrollYProgress} />

      {/* Section 2: 문제의 시각화 (The Chaos) */}
      <PhotoCloudSection ref={photoCloudRef} scrollProgress={photoCloudProgress} />

      {/* Section 3: 해결책 제시 (The Solution) */}
      <SolutionSection ref={solutionRef} scrollProgress={solutionProgress} />

      {/* Section 3.5: 가치 제안 (Value Proposition) */}
      <ValuePropositionSection />

      {/* Section 4: 행동 촉구 (The Call to Action) */}
      <CTASection />
    </div>
  );
}
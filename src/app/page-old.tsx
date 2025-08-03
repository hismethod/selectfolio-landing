"use client";

import { useScroll } from "framer-motion";
import { useRef } from "react";
import HeroSection from "@/components/sections/HeroSection";
import ValuePropositionSection from "@/components/sections/ValuePropositionSection";
import CTASection from "@/components/sections/CTASection";
import PhotoFlow from "@/components/PhotoFlow";
import ScrollProgress from "@/components/ScrollProgress";
import SectionNavigation from "@/components/SectionNavigation";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });
  
  // Skip animation handler
  const handleSkip = () => {
    ctaRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={containerRef} className="relative bg-black text-white">
      {/* Progress Indicator */}
      <ScrollProgress scrollProgress={scrollYProgress} onSkip={handleSkip} />
      
      {/* Section Navigation */}
      <SectionNavigation scrollProgress={scrollYProgress} />
      {/* 통합된 사진 플로우 - 전체 스크롤 경험을 관리 */}
      <div className="relative z-10">
        <PhotoFlow scrollProgress={scrollYProgress} />
      </div>

      {/* Section 1: 오프닝 (The Reality Check) */}
      <HeroSection scrollYProgress={scrollYProgress} />

      {/* Section 2: 문제의 시각화 (The Chaos) - 모바일 최적화 */}
      <section className="relative h-[250vh] md:h-[400vh]">
        {/* 이 섹션은 PhotoFlow가 처리하므로 비워둠 */}
        {/* 0-25%: 사진 비 효과 */}
        {/* 25-45%: 압도감과 혼란 */}
        {/* 45-50%: 포기하고 싶은 순간 */}
      </section>

      {/* Section 3: 해결책 제시 (The Solution) - AI 작업 과정 */}
      <section className="relative h-[200vh] md:h-[300vh]">
        {/* 이 섹션도 PhotoFlow가 처리 */}
        {/* 50-65%: 품질 검사 */}
        {/* 65-80%: 중복 제거 및 정리 */}
        {/* 80-90%: 최종 큐레이션 */}
      </section>

      {/* Section 3.5: 가치 제안 (Value Proposition) */}
      <ValuePropositionSection />

      {/* Section 4: 행동 촉구 (The Call to Action) */}
      <div ref={ctaRef}>
        <CTASection />
      </div>
    </div>
  );
}
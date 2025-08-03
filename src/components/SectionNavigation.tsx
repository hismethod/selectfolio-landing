"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import { useState, useEffect, useMemo } from "react";

interface Section {
  id: string;
  label: string;
  start: number;
  end: number;
}

interface SectionNavigationProps {
  scrollProgress: MotionValue<number>;
}

export default function SectionNavigation({ scrollProgress }: SectionNavigationProps) {
  const [activeSection, setActiveSection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  
  const sections: Section[] = useMemo(() => [
    { id: "hero", label: "시작", start: 0, end: 0.1 },
    { id: "chaos", label: "문제", start: 0.1, end: 0.5 },
    { id: "solution", label: "해결", start: 0.5, end: 0.9 },
    { id: "cta", label: "신청", start: 0.9, end: 1 },
  ], []);
  
  // Track active section
  useEffect(() => {
    const unsubscribe = scrollProgress.on("change", (value) => {
      const active = sections.findIndex(
        section => value >= section.start && value < section.end
      );
      setActiveSection(active !== -1 ? active : sections.length - 1);
    });
    
    return () => unsubscribe();
  }, [scrollProgress, sections]);
  
  // Show navigation after initial scroll
  useEffect(() => {
    const unsubscribe = scrollProgress.on("change", (value) => {
      if (value > 0.05) {
        setIsVisible(true);
      }
    });
    
    return () => unsubscribe();
  }, [scrollProgress]);
  
  const handleSectionClick = (sectionIndex: number) => {
    const section = sections[sectionIndex];
    const targetProgress = section.start + 0.01; // Slight offset to ensure we're in the section
    
    // Calculate scroll position based on document height
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    const targetScroll = targetProgress * documentHeight;
    
    window.scrollTo({
      top: targetScroll,
      behavior: "smooth"
    });
  };
  
  return (
    <motion.nav
      className="fixed right-8 top-1/2 -translate-y-1/2 z-[60] hidden md:block"
      initial={{ opacity: 0, x: 20 }}
      animate={{ 
        opacity: isVisible ? 1 : 0,
        x: isVisible ? 0 : 20
      }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col gap-6">
        {sections.map((section, index) => (
          <button
            key={section.id}
            onClick={() => handleSectionClick(index)}
            className="group relative flex items-center justify-end"
            aria-label={`Go to ${section.label} section`}
          >
            {/* Label on hover */}
            <span className="absolute right-6 px-2 py-1 bg-black/80 backdrop-blur-sm
                           text-white text-sm rounded opacity-0 group-hover:opacity-100
                           transition-opacity duration-200 whitespace-nowrap pointer-events-none">
              {section.label}
            </span>
            
            {/* Dot indicator */}
            <motion.div
              className={`w-3 h-3 rounded-full border-2 transition-all duration-300 ${
                activeSection === index
                  ? "bg-white border-white scale-125"
                  : "bg-transparent border-white/40 hover:border-white/80"
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          </button>
        ))}
      </div>
      
      {/* Progress indicator line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/10 -translate-x-1/2 -z-10" />
      
      {/* Active progress */}
      <motion.div
        className="absolute left-1/2 top-0 w-[1px] bg-gradient-to-b from-blue-500 to-purple-500 -translate-x-1/2 -z-10"
        style={{
          height: useTransform(
            scrollProgress,
            [0, 1],
            ["0%", "100%"]
          ),
          opacity: useTransform(
            scrollProgress,
            [0, 0.05, 0.95, 1],
            [0, 1, 1, 0]
          )
        }}
      />
    </motion.nav>
  );
}
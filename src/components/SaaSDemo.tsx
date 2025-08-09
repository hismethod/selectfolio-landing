"use client";

import { useEffect, useState, useRef } from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { SafariBrowserSimple } from "@/components/SafariBrowserSimple";

interface SaaSDemoProps {
  scrollProgress: MotionValue<number>;
}

export default function SaaSDemo({ scrollProgress }: SaaSDemoProps) {
  const [currentStep, setCurrentStep] = useState(0);
  
  // Track which step based on scroll - starts after photos enter Safari
  useEffect(() => {
    const unsubscribe = scrollProgress.on("change", (value) => {
      // SaaS Demo now starts immediately after photos enter Safari (value 0-1 is entire SaaS Demo)
      const stepSize = 0.16;
      const breakpoints = [
        0,                      // Step 0: Upload (photos just entered)
        stepSize,               // Step 1: AI Filtering
        stepSize * 2,           // Step 2: Grouping
        stepSize * 3,           // Step 3: Best Shot
        stepSize * 4,           // Step 4: Send
        stepSize * 5,           // Step 5: Complete
      ];
      
      let step = 0;
      
      // Find current step based on scroll position
      for (let i = breakpoints.length - 1; i >= 0; i--) {
        if (value >= breakpoints[i]) {
          step = i;
          break;
        }
      }
      
      setCurrentStep(step);
    });
    
    return () => unsubscribe();
  }, [scrollProgress]);
  
  // Use refs to avoid closure issues
  const isAnimatingRef = useRef(false);
  const currentStepRef = useRef(currentStep);
  
  // Update ref when currentStep changes
  useEffect(() => {
    currentStepRef.current = currentStep;
  }, [currentStep]);
  
  // Snap scrolling for SaaS demo section - set up once without dependencies
  useEffect(() => {
    let lastScrollTime = 0;
    
    const handleWheel = (e: WheelEvent) => {
      // Throttle scroll events
      const now = Date.now();
      if (now - lastScrollTime < 50) return;
      lastScrollTime = now;
      
      const section = document.querySelector('section[class*="h-[700vh]"]');
      if (!section) return;
      
      const rect = section.getBoundingClientRect();
      const isInSection = rect.top <= 100 && rect.bottom >= window.innerHeight - 100;
      
      if (!isInSection) return;
      
      // Check scroll position
      const scrollY = window.scrollY - (section as HTMLElement).offsetTop;
      const scrollProgress = scrollY / ((section as HTMLElement).scrollHeight - window.innerHeight);
      
      // Get current step from ref
      const current = currentStepRef.current;
      
      // Allow normal scroll in Hero section
      if (scrollProgress < 0.08 && current === -1) return;
      
      // Once past Hero or in SaaS demo steps
      if (scrollProgress >= 0.08 || current >= 0) {
        e.preventDefault();
        
        // Skip if animating
        if (isAnimatingRef.current) return;
        
        const direction = e.deltaY > 0 ? 1 : -1;
        let nextStep = current;
        
        if (current === -1) {
          // From Hero, can only go to step 0
          if (direction > 0) nextStep = 0;
        } else if (current >= 0) {
          // Normal step navigation
          nextStep = current + direction;
          
          // Clamp to valid range
          if (nextStep < 0) {
            // Going back to Hero from step 0
            if (current === 0 && scrollProgress < 0.15) {
              isAnimatingRef.current = true;
              window.scrollTo({
                top: (section as HTMLElement).offsetTop,
                behavior: 'smooth'
              });
              setTimeout(() => { isAnimatingRef.current = false; }, 800);
            }
            return;
          }
          
          nextStep = Math.min(5, Math.max(0, nextStep));
        }
        
        // Navigate if step changed
        if (nextStep !== current && nextStep >= 0) {
          isAnimatingRef.current = true;
          
          const baseOffset = 0.1;
          const stepSize = 0.14;
          const targetProgress = baseOffset + (nextStep * stepSize);
          const totalHeight = section.scrollHeight - window.innerHeight;
          const targetY = totalHeight * targetProgress + (section as HTMLElement).offsetTop;
          
          window.scrollTo({
            top: targetY,
            behavior: 'smooth'
          });
          
          setTimeout(() => { 
            isAnimatingRef.current = false; 
          }, 800);
        }
      }
    };
    
    // Add event listener
    window.addEventListener('wheel', handleWheel, { passive: false });
    
    return () => {
      window.removeEventListener('wheel', handleWheel);
    };
  }, []); // Empty dependency array - set up once

  // Step opacity with smooth transitions
  const stepOpacities = [0, 1, 2, 3, 4, 5].map(step => 
    currentStep === step ? 1 : 0
  );
  
  // Animation variants for content transitions
  const contentVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut" as const,
        staggerChildren: 0.1
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      scale: 0.95,
      transition: {
        duration: 0.3
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.4 }
    }
  };
  

  // Title text for each step
  const titles = [
    { main: "3,500장의 사진을", sub: "단 한 번의 드래그로" },
    { main: "AI가 자동으로", sub: "흔들림, 눈감음, 중복 제거" },
    { main: "똑똑한 자동 분류", sub: "시간대, 인물, 장소별로" },
    { main: "베스트컷만 자동 선택", sub: "AI가 분석한 완벽한 순간들" },
    { main: "원클릭 전송", sub: "스튜디오로 바로 전달" },
    { main: "모든 과정 5분 완료", sub: "8시간의 작업이 단 5분으로" }
  ];

  // Safari browser already visible from CinematicPhotoFlow, maintain position
  const safariY = useTransform(scrollProgress, [0, 0.1], ["0px", "0px"]);
  
  // Safari opacity - already visible from photo flow, stays visible
  const safariOpacity = useTransform(scrollProgress, [0, 0.98, 1], [1, 1, 0]);
  
  // Title opacity - appears immediately as SaaS Demo starts
  const titleOpacity = useTransform(scrollProgress, [0, 0.05], [1, 1]);
  
  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-gray-900 to-black">
      {/* New title that appears as Safari pushes Hero away - full size with more space */}
      <motion.div 
        className="absolute top-20 left-0 right-0 text-center z-30 pointer-events-none"
        style={{ opacity: titleOpacity }}
      >
        {currentStep >= 0 && currentStep < titles.length && (
          <motion.div
            key={currentStep}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              {titles[currentStep].main}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-16">
              {titles[currentStep].sub}
            </p>
          </motion.div>
        )}
      </motion.div>
      {/* Safari Browser Container - Positioned below text with adequate space */}
      <motion.div 
        className="absolute top-64 left-1/2 -translate-x-1/2 z-10 w-[90%] max-w-6xl"
        style={{ 
          y: safariY,
          opacity: safariOpacity
        }}>
        <SafariBrowserSimple 
          url="app.selectfolio.ai" 
          className="w-full"
        >
          {/* Modern SaaS Interface with Sidebar - fixed height, bottom may be cut off */}
          <div className="flex h-[700px] bg-gray-50">
            {/* Sidebar */}
            <div className="w-52 bg-white border-r border-gray-200 p-3 relative">
              {/* Logo */}
              <div className="mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg" />
                  <span className="font-bold text-gray-900 text-sm">SelectFolio</span>
                </div>
              </div>
              
              {/* Menu Items - Clickable */}
              <nav className="space-y-1">
                {[
                  { icon: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12", label: "업로드", step: 0 },
                  { icon: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4", label: "AI 필터링", step: 1 },
                  { icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10", label: "그룹핑", step: 2 },
                  { icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z", label: "베스트컷", step: 3 },
                  { icon: "M12 19l9 2-9-18-9 18 9-2zm0 0v-8", label: "전송", step: 4 },
                  { icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", label: "완료", step: 5 }
                ].map((item, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      // Calculate scroll position for this step
                      // First step (0) should start after Hero section fades out (around 0.1)
                      const baseOffset = 0.1;
                      const stepSize = 0.14; // Adjusted for 6 steps within remaining space
                      const scrollTo = baseOffset + (item.step * stepSize);
                      
                      // Get the parent section element to scroll
                      const section = document.querySelector('section[class*="h-[700vh]"]');
                      if (section) {
                        const totalHeight = section.scrollHeight - window.innerHeight;
                        window.scrollTo({
                          top: totalHeight * scrollTo + (section as HTMLElement).offsetTop,
                          behavior: 'smooth'
                        });
                      }
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all cursor-pointer ${
                      currentStep === item.step 
                        ? 'bg-purple-50 text-purple-700' 
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                    <span className="text-sm font-medium">{item.label}</span>
                    {currentStep === item.step && (
                      <span className="ml-auto w-2 h-2 bg-purple-600 rounded-full animate-pulse" />
                    )}
                  </button>
                ))}
              </nav>
              
              {/* Bottom Stats */}
              <div className="absolute bottom-4 left-3 right-3">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-xs text-gray-500 mb-1">처리 진행률</div>
                  <div className="text-xl font-bold text-gray-900">
                    {Math.min(100, Math.round((currentStep + 1) * 16.66))}%
                  </div>
                  <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                      initial={{ width: "0%" }}
                      animate={{ width: `${Math.min(100, (currentStep + 1) * 16.66)}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Main Content Area */}
            <div className="flex-1 relative overflow-hidden">
              {/* Top Bar */}
              <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <h2 className="text-lg font-semibold text-gray-900">자동 처리 중</h2>
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                    실시간 처리
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Step 1: Upload */}
              <motion.div
                className="absolute inset-0 top-16 flex flex-col items-center justify-center p-12"
                style={{ display: currentStep === 0 ? 'flex' : 'none' }}
                initial="hidden"
                animate={currentStep === 0 ? "visible" : "hidden"}
                variants={contentVariants}
              >
                <motion.div className="max-w-3xl w-full" variants={itemVariants}>
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <motion.div 
                      className="border-4 border-dashed border-purple-200 rounded-xl p-16 bg-purple-50/30 hover:bg-purple-50/50 transition-all cursor-pointer group"
                      whileHover={{ scale: 1.02, borderColor: "#9333ea" }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="flex flex-col items-center">
                        <motion.div
                          animate={{ y: [0, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="relative"
                        >
                          <motion.div
                            className="absolute inset-0 bg-purple-400 rounded-full blur-2xl opacity-30"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                          <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center mb-4 relative">
                            <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                          </div>
                        </motion.div>
                        <p className="text-xl font-semibold text-gray-900 mb-2">
                          사진을 여기에 드래그하세요
                        </p>
                        <p className="text-gray-500 mb-6">
                          또는 클릭하여 파일 선택
                        </p>
                        <motion.div 
                          className="flex gap-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                        >
                          <motion.span 
                            className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-lg"
                            whileHover={{ scale: 1.05, backgroundColor: "#e5e7eb" }}
                          >JPG</motion.span>
                          <motion.span 
                            className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-lg"
                            whileHover={{ scale: 1.05, backgroundColor: "#e5e7eb" }}
                          >PNG</motion.span>
                          <motion.span 
                            className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-lg"
                            whileHover={{ scale: 1.05, backgroundColor: "#e5e7eb" }}
                          >HEIC</motion.span>
                          <motion.span 
                            className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-lg font-medium"
                            whileHover={{ scale: 1.05, backgroundColor: "#ede9fe" }}
                          >최대 10,000장</motion.span>
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* Auto Upload Progress with Enhanced Animation */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.5 }}
                      className="mt-6"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-700">자동 업로드 중</span>
                          <motion.div className="flex gap-1">
                            {[0, 1, 2].map((i) => (
                              <motion.span
                                key={i}
                                className="w-1 h-1 bg-purple-600 rounded-full"
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{
                                  duration: 1.5,
                                  repeat: Infinity,
                                  delay: i * 0.2
                                }}
                              />
                            ))}
                          </motion.div>
                        </div>
                        <motion.span 
                          className="text-sm text-gray-500"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          2,847 / 3,500장
                        </motion.span>
                      </div>
                      <div className="h-3 bg-gray-200 rounded-full overflow-hidden relative">
                        <motion.div
                          className="h-full bg-gradient-to-r from-purple-600 to-pink-600 relative"
                          initial={{ width: "0%" }}
                          animate={{ width: "81%" }}
                          transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
                        >
                          <motion.div
                            className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-r from-transparent to-white/30"
                            animate={{ x: [-20, 0, -20] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          />
                        </motion.div>
                      </div>
                      <motion.div 
                        className="mt-2 text-xs text-gray-500"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                      >
                        예상 완료 시간: 약 2분
                      </motion.div>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Step 2: AI Filtering */}
              <motion.div
                className="absolute inset-0 top-16 flex flex-col items-center justify-center p-12"
                style={{ display: currentStep === 1 ? 'flex' : 'none' }}
                initial="hidden"
                animate={currentStep === 1 ? "visible" : "hidden"}
                variants={contentVariants}
              >
                <div className="max-w-5xl w-full">
                  <div className="grid grid-cols-3 gap-6">
                    {[
                      { 
                        title: "흔들린 사진", 
                        count: -387, 
                        color: "red",
                        icon: "M6 18L18 6M6 6l12 12"
                      },
                      { 
                        title: "눈 감은 사진", 
                        count: -256, 
                        color: "orange",
                        icon: "M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                      },
                      { 
                        title: "중복 사진", 
                        count: -512, 
                        color: "yellow",
                        icon: "M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                      }
                    ].map((item, index) => (
                      <motion.div
                        key={index}
                        className="bg-white rounded-xl shadow-lg p-6"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.2 }}
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-sm font-medium text-gray-700">{item.title}</span>
                          <span className={`px-2 py-1 bg-${item.color}-100 text-${item.color}-600 text-xs rounded-full`}>
                            자동 제거됨
                          </span>
                        </div>
                        <div className="h-32 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                          <svg className={`w-16 h-16 text-${item.color}-500`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                          </svg>
                        </div>
                        <div className="text-center">
                          <p className={`text-3xl font-bold text-${item.color}-600`}>{item.count}장</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <motion.div
                    className="mt-8 bg-white rounded-xl shadow-lg p-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500">AI 필터링 완료</p>
                        <p className="text-2xl font-bold text-gray-900">2,345장 선별 완료</p>
                      </div>
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Step 3: Smart Grouping */}
              <motion.div
                className="absolute inset-0 top-16 flex flex-col items-center justify-center p-12"
                style={{ display: currentStep === 2 ? 'flex' : 'none' }}
                initial="hidden"
                animate={currentStep === 2 ? "visible" : "hidden"}
                variants={contentVariants}
              >
                <div className="max-w-6xl w-full">
                  <div className="grid grid-cols-4 gap-4">
                    {[
                      { name: "신부 메이크업", count: 145, gradient: "from-pink-400 to-pink-600" },
                      { name: "신랑 준비", count: 98, gradient: "from-blue-400 to-blue-600" },
                      { name: "본식 - 입장", count: 234, gradient: "from-purple-400 to-purple-600" },
                      { name: "본식 - 예식", count: 456, gradient: "from-indigo-400 to-indigo-600" },
                      { name: "축하 인사", count: 312, gradient: "from-green-400 to-green-600" },
                      { name: "포토타임", count: 567, gradient: "from-yellow-400 to-yellow-600" },
                      { name: "피로연", count: 423, gradient: "from-orange-400 to-orange-600" },
                      { name: "여유 컷", count: 110, gradient: "from-red-400 to-red-600" },
                    ].map((group, i) => (
                      <motion.div
                        key={group.name}
                        className="bg-white rounded-xl shadow-lg p-4 hover:shadow-xl transition-all cursor-pointer group"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <div className={`h-24 bg-gradient-to-br ${group.gradient} rounded-lg mb-3 group-hover:shadow-lg transition-shadow`} />
                        <h3 className="font-semibold text-gray-900 text-sm">{group.name}</h3>
                        <p className="text-xs text-gray-500">{group.count}장</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Step 4: Best Shot Selection */}
              <motion.div
                className="absolute inset-0 top-16 flex flex-col items-center justify-center p-12"
                style={{ display: currentStep === 3 ? 'flex' : 'none' }}
                initial="hidden"
                animate={currentStep === 3 ? "visible" : "hidden"}
                variants={contentVariants}
              >
                <div className="max-w-5xl w-full">
                  <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900">AI 베스트컷 자동 선택</h3>
                        <p className="text-sm text-gray-500">구도, 표정, 조명을 종합 분석</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-lg font-medium">
                          AI 추천
                        </span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-6 gap-3">
                      {[...Array(12)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="relative aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden group"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.05 }}
                        >
                          {/* AI Score Badge */}
                          {i < 6 && (
                            <motion.div
                              className="absolute top-2 right-2 z-10"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ delay: 0.5 + i * 0.1 }}
                            >
                              <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span className="font-bold">{98 - i * 3}%</span>
                              </div>
                            </motion.div>
                          )}
                          
                          {/* Auto Selection Indicator */}
                          <motion.div
                            className="absolute inset-0 bg-purple-600/20 flex items-center justify-center"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: i < 6 ? 1 : 0 }}
                            transition={{ delay: 0.3 + i * 0.05 }}
                          >
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: i < 6 ? 1 : 0 }}
                              transition={{ delay: 0.5 + i * 0.05 }}
                            >
                              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                              </div>
                            </motion.div>
                          </motion.div>
                        </motion.div>
                      ))}
                    </div>
                    
                    <div className="mt-6 flex items-center justify-between">
                      <p className="text-sm text-gray-600">
                        자동으로 <span className="font-bold text-purple-600">523장</span>의 베스트컷이 선택되었습니다
                      </p>
                      <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">
                        수동 조정
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Step 5: Complete & Send */}
              <motion.div
                className="absolute inset-0 top-16 flex flex-col items-center justify-center p-12"
                style={{ display: currentStep === 4 ? 'flex' : 'none' }}
                initial="hidden"
                animate={currentStep === 4 ? "visible" : "hidden"}
                variants={contentVariants}
              >
                <div className="max-w-3xl w-full">
                  <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="text-center mb-8">
                      <motion.div
                        className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      >
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </motion.div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">스튜디오로 전송 중</h3>
                      <p className="text-gray-600">선택된 523장을 전송하고 있습니다</p>
                    </div>
                    
                    <div className="bg-gray-50 rounded-xl p-6 mb-6">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm font-medium text-gray-700">더베스트 스튜디오 - 강남점</span>
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">연결됨</span>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">전송 사진</span>
                          <span className="font-medium text-gray-900">523장</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">예상 시간</span>
                          <span className="font-medium text-gray-900">약 2분</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">파일 크기</span>
                          <span className="font-medium text-gray-900">3.2GB</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-purple-600 to-pink-600"
                        initial={{ width: "0%" }}
                        animate={{ width: "75%" }}
                        transition={{ duration: 2, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Step 6: Success */}
              <motion.div
                className="absolute inset-0 top-16 flex flex-col items-center justify-center p-12"
                style={{ display: currentStep === 5 ? 'flex' : 'none' }}
                initial="hidden"
                animate={currentStep === 5 ? "visible" : "hidden"}
                variants={contentVariants}
              >
                <motion.div
                  className="max-w-2xl w-full text-center"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <motion.div
                    className="mb-6"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="w-24 h-24 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto">
                      <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </motion.div>
                  
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    모든 과정이 완료되었습니다!
                  </h2>
                  <p className="text-lg text-gray-600 mb-8">
                    523장의 베스트컷이 스튜디오로 전송되었습니다
                  </p>
                  
                  <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div>
                        <p className="text-3xl font-bold text-purple-600">5분</p>
                        <p className="text-sm text-gray-500">소요 시간</p>
                      </div>
                      <div>
                        <p className="text-3xl font-bold text-green-600">85%</p>
                        <p className="text-sm text-gray-500">시간 절약</p>
                      </div>
                      <div>
                        <p className="text-3xl font-bold text-blue-600">₩150K</p>
                        <p className="text-sm text-gray-500">비용 절약</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-xl font-bold text-gray-900 mb-2">
                      이런 서비스를 원하셨나요?
                    </p>
                    <p className="text-gray-600 mb-6">
                      SelectFolio가 곧 출시됩니다!
                    </p>
                    <motion.div
                      className="inline-block"
                      animate={{ y: [0, 10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <svg className="w-8 h-8 text-purple-500 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </SafariBrowserSimple>
      </motion.div>
    </div>
  );
}
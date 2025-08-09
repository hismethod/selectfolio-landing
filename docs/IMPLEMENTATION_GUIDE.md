# SelectFolio - 구현 가이드 (처음부터 만들기)

## 🚀 프로젝트 초기 설정

### 1. 프로젝트 생성
```bash
# Next.js 프로젝트 생성
npx create-next-app@latest selectfolio-landing --typescript --tailwind --app --use-pnpm

# 프로젝트 디렉토리 이동
cd selectfolio-landing
```

### 2. 필수 패키지 설치
```bash
# 애니메이션 라이브러리
pnpm add framer-motion@11.16.0

# 유틸리티
pnpm add clsx tailwind-merge

# 개발 도구
pnpm add -D @types/node
```

### 3. 프로젝트 구조 생성
```bash
# 디렉토리 구조 생성
mkdir -p src/components/sections
mkdir -p src/app/api/waitlist
mkdir -p public/fonts
mkdir -p public/images/photos
```

## 📁 파일별 구현 순서

### Step 1: 글로벌 스타일 설정

#### `src/styles/globals.css`
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --gradient-primary: linear-gradient(135deg, #9333ea 0%, #db2777 100%);
    --gradient-secondary: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  }

  * {
    @apply border-border;
  }

  body {
    @apply bg-black text-white;
    font-family: 'Pretendard Variable', -apple-system, BlinkMacSystemFont, sans-serif;
  }

  /* 스크롤바 스타일 */
  ::-webkit-scrollbar {
    width: 8px;
  }
  
  ::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
  }
  
  ::-webkit-scrollbar-thumb {
    background: rgba(147, 51, 234, 0.5);
    border-radius: 4px;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: rgba(147, 51, 234, 0.7);
  }
}

@layer utilities {
  .text-gradient {
    background: var(--gradient-primary);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  .bg-gradient-primary {
    background: var(--gradient-primary);
  }
  
  .animate-shake {
    animation: shake 0.5s ease-in-out;
  }
  
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
}
```

### Step 2: 레이아웃 설정

#### `src/app/layout.tsx`
```typescript
import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const pretendard = localFont({
  src: "../fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "100 900",
  variable: "--font-pretendard",
});

export const metadata: Metadata = {
  title: "SelectFolio - AI가 골라주는 베스트 웨딩 포토",
  description: "수천 장의 결혼식 사진을 AI가 자동으로 정리하고 베스트 컷만 선별해드립니다.",
  keywords: "웨딩포토, 결혼사진, AI큐레이션, 사진정리, 베스트컷",
  openGraph: {
    title: "SelectFolio - AI 웨딩 포토 큐레이션",
    description: "3분 만에 완성되는 AI 웨딩 포토 큐레이션",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className={`${pretendard.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
```

### Step 3: PhotoCloud 컴포넌트 구현

#### `src/components/CinematicPhotoFlow.tsx`
```typescript
"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

interface Photo {
  id: string;
  src: string;
  category: 'ceremony' | 'reception' | 'couple' | 'family' | 'friends';
  quality: 'best' | 'good' | 'normal';
}

interface CinematicPhotoFlowProps {
  scrollProgress: MotionValue<number>;
}

// 스크롤 구간 정의
const SCROLL_SECTIONS = {
  SCATTER_CHAOS: { start: 0.1, end: 0.3 },
  AI_ORGANIZE: { start: 0.3, end: 0.5 },
  GROUP_SIMILAR: { start: 0.5, end: 0.65 },
  SELECT_BEST: { start: 0.65, end: 0.8 },
  COLLECT_FOLDER: { start: 0.8, end: 0.9 },
  CREATE_ZIP: { start: 0.9, end: 1.0 }
};

export default function CinematicPhotoFlow({ scrollProgress }: CinematicPhotoFlowProps) {
  const [windowSize, setWindowSize] = useState({ width: 1920, height: 1080 });
  const [phase, setPhase] = useState(0);
  const [showParticles, setShowParticles] = useState(false);
  
  // 반응형 사진 개수
  const photoCount = windowSize.width < 768 ? 80 : 150;
  
  // 더미 사진 데이터 생성
  const photos = useMemo(() => {
    return Array.from({ length: photoCount }, (_, i) => ({
      id: `photo-${i}`,
      src: `/images/photos/wedding-${(i % 20) + 1}.jpg`,
      category: ['ceremony', 'reception', 'couple', 'family', 'friends'][i % 5] as Photo['category'],
      quality: i % 10 === 0 ? 'best' : i % 5 === 0 ? 'good' : 'normal' as Photo['quality']
    }));
  }, [photoCount]);
  
  // 윈도우 크기 감지
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  // 스크롤에 따른 페이즈 변경
  useEffect(() => {
    const unsubscribe = scrollProgress.on("change", (value) => {
      if (value < SCROLL_SECTIONS.SCATTER_CHAOS.start) {
        setPhase(0);
        setShowParticles(false);
      } else if (value < SCROLL_SECTIONS.AI_ORGANIZE.start) {
        setPhase(1);
        setShowParticles(true);
      } else if (value < SCROLL_SECTIONS.GROUP_SIMILAR.start) {
        setPhase(2);
        setShowParticles(true);
      } else if (value < SCROLL_SECTIONS.SELECT_BEST.start) {
        setPhase(3);
        setShowParticles(false);
      } else if (value < SCROLL_SECTIONS.COLLECT_FOLDER.start) {
        setPhase(4);
        setShowParticles(false);
      } else if (value < SCROLL_SECTIONS.CREATE_ZIP.start) {
        setPhase(5);
        setShowParticles(false);
      } else {
        setPhase(6);
        setShowParticles(false);
      }
    });
    
    return () => unsubscribe();
  }, [scrollProgress]);
  
  // 사진 위치 계산
  const calculatePhotoStyle = (index: number) => {
    const gridX = (index % 10) * 140;
    const gridY = Math.floor(index / 10) * 180;
    
    // 각 페이즈별 스타일
    const x = useTransform(scrollProgress, 
      [0, 0.1, 0.3, 0.5, 0.65, 0.8, 0.9, 1],
      [
        gridX,
        gridX,
        gridX + Math.sin(index * 12.34) * 500,
        gridX,
        gridX + (photos[index].category === 'couple' ? -200 : 0),
        photos[index].quality === 'best' ? gridX : -2000,
        photos[index].quality === 'best' ? windowSize.width / 2 - 50 : -2000,
        photos[index].quality === 'best' ? windowSize.width / 2 - 50 : -2000
      ]
    );
    
    const y = useTransform(scrollProgress,
      [0, 0.1, 0.3, 0.5, 0.65, 0.8, 0.9, 1],
      [
        gridY,
        gridY,
        gridY + Math.cos(index * 56.78) * 400,
        gridY,
        gridY,
        photos[index].quality === 'best' ? gridY : -2000,
        photos[index].quality === 'best' ? windowSize.height / 2 - 60 : -2000,
        photos[index].quality === 'best' ? windowSize.height / 2 - 60 : -2000
      ]
    );
    
    const rotate = useTransform(scrollProgress,
      [0, 0.1, 0.3, 0.5, 1],
      [0, 0, Math.sin(index * 90.12) * 45, 0, 0]
    );
    
    const scale = useTransform(scrollProgress,
      [0, 0.1, 0.3, 0.5, 0.65, 0.8, 1],
      [1, 1, 0.8, 1, 1, photos[index].quality === 'best' ? 1.2 : 0, photos[index].quality === 'best' ? 1.5 : 0]
    );
    
    const opacity = useTransform(scrollProgress,
      [0, 0.05, 0.1, 0.8, 0.9, 1],
      [0, 0, 1, 1, photos[index].quality === 'best' ? 1 : 0, photos[index].quality === 'best' ? 1 : 0]
    );
    
    return { x, y, rotate, scale, opacity };
  };
  
  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      {/* AI 파티클 효과 */}
      {showParticles && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-1 h-1 bg-blue-400 rounded-full"
              initial={{ opacity: 0 }}
              animate={{
                x: [
                  Math.random() * windowSize.width,
                  Math.random() * windowSize.width,
                  Math.random() * windowSize.width,
                  Math.random() * windowSize.width
                ],
                y: [
                  Math.random() * windowSize.height,
                  Math.random() * windowSize.height,
                  Math.random() * windowSize.height,
                  Math.random() * windowSize.height
                ],
                opacity: [0, 0.8, 0.8, 0],
                scale: [0, 1.5, 1.5, 0]
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>
      )}
      
      {/* 사진들 */}
      <div className="relative w-full h-full">
        {photos.map((photo, index) => {
          const style = calculatePhotoStyle(index);
          
          return (
            <motion.div
              key={photo.id}
              className="absolute w-[120px] h-[160px] bg-white/10 rounded-lg overflow-hidden"
              style={{
                x: style.x,
                y: style.y,
                rotate: style.rotate,
                scale: style.scale,
                opacity: style.opacity,
                transform: "translate3d(0, 0, 0)",
              }}
            >
              <div className="w-full h-full bg-gradient-to-br from-purple-900/20 to-pink-900/20" />
              {photo.quality === 'best' && phase >= 4 && (
                <div className="absolute top-2 right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                  <span className="text-xs">★</span>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
      
      {/* 페이즈 인디케이터 */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase > 0 ? 1 : 0 }}
      >
        <motion.h3 
          className="text-2xl font-bold mb-2"
          key={phase}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {phase === 1 && "수천 장의 사진들..."}
          {phase === 2 && "AI가 분석 중..."}
          {phase === 3 && "유사한 사진 그룹화..."}
          {phase === 4 && "베스트 컷 선별..."}
          {phase === 5 && "폴더 정리 중..."}
          {phase === 6 && "완료!"}
        </motion.h3>
      </motion.div>
    </div>
  );
}
```

### Step 4: WaitlistForm 컴포넌트

#### `src/components/WaitlistForm.tsx`
```typescript
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [userType, setUserType] = useState<"B2C" | "B2B" | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [hoveredButton, setHoveredButton] = useState<"B2C" | "B2B" | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !userType) {
      setErrorMessage("이메일과 사용자 유형을 선택해주세요.");
      setStatus("error");
      return;
    }
    
    setStatus("loading");
    setErrorMessage(null);
    
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, userType }),
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "등록 중 오류가 발생했습니다.");
      }
      
      setStatus("success");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "등록 중 오류가 발생했습니다.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="text-center p-8 bg-gradient-to-br from-purple-900/20 to-pink-900/20 backdrop-blur-sm rounded-2xl border border-purple-400/30 shadow-2xl shadow-purple-600/20"
      >
        <motion.div 
          className="text-5xl mb-4"
          initial={{ scale: 0 }}
          animate={{ scale: [0, 1.2, 1] }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          ✨
        </motion.div>
        <motion.h3 
          className="text-2xl font-medium mb-2 text-white"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          등록 완료!
        </motion.h3>
        <motion.p 
          className="text-gray-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          출시 소식을 가장 먼저 알려드릴게요.
        </motion.p>
      </motion.div>
    );
  }

  return (
    <motion.form 
      onSubmit={handleSubmit} 
      className="space-y-6 relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-300">
          사용자 유형을 선택해주세요
        </label>
        <div className="grid grid-cols-2 gap-4">
          <motion.button
            type="button"
            onClick={() => setUserType("B2C")}
            onMouseEnter={() => setHoveredButton("B2C")}
            onMouseLeave={() => setHoveredButton(null)}
            className={`
              p-4 rounded-xl border-2 transition-all relative overflow-hidden
              ${userType === "B2C" 
                ? "border-purple-400 bg-purple-400/20" 
                : "border-white/20 hover:border-purple-400/50"}
            `}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {hoveredButton === "B2C" && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            )}
            <div className="relative z-10">
              <div className="text-2xl mb-2">💑</div>
              <div className="font-medium">신혼부부</div>
              <div className="text-xs text-gray-400 mt-1">개인 사용자</div>
            </div>
          </motion.button>
          
          <motion.button
            type="button"
            onClick={() => setUserType("B2B")}
            onMouseEnter={() => setHoveredButton("B2B")}
            onMouseLeave={() => setHoveredButton(null)}
            className={`
              p-4 rounded-xl border-2 transition-all relative overflow-hidden
              ${userType === "B2B" 
                ? "border-purple-400 bg-purple-400/20" 
                : "border-white/20 hover:border-purple-400/50"}
            `}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {hoveredButton === "B2B" && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            )}
            <div className="relative z-10">
              <div className="text-2xl mb-2">📸</div>
              <div className="font-medium">스튜디오</div>
              <div className="text-xs text-gray-400 mt-1">비즈니스 파트너</div>
            </div>
          </motion.button>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2 text-gray-300">
          이메일 주소
        </label>
        <motion.div
          className="relative"
          animate={{ scale: isEmailFocused ? 1.02 : 1 }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onFocus={() => setIsEmailFocused(true)}
            onBlur={() => setIsEmailFocused(false)}
            placeholder="your@email.com"
            className={`
              w-full px-4 py-3 rounded-xl 
              bg-white/5 border-2 transition-all
              ${isEmailFocused 
                ? "border-purple-400 bg-white/10" 
                : "border-white/20 hover:border-white/30"}
              placeholder:text-gray-500 focus:outline-none
            `}
            required
          />
          {isEmailFocused && (
            <motion.div
              className="absolute inset-0 rounded-xl pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{
                boxShadow: "0 0 20px rgba(147, 51, 234, 0.3)"
              }}
            />
          )}
        </motion.div>
      </div>
      
      <AnimatePresence>
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-red-400 text-sm"
          >
            {errorMessage}
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.button
        type="submit"
        disabled={status === "loading"}
        className={`
          w-full py-4 rounded-xl font-medium text-white
          bg-gradient-to-r from-purple-600 to-pink-600
          hover:from-purple-700 hover:to-pink-700
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all relative overflow-hidden
        `}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {status === "loading" ? (
          <motion.div
            className="flex items-center justify-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            <span>등록 중...</span>
          </motion.div>
        ) : (
          "대기자 명단 등록"
        )}
      </motion.button>
    </motion.form>
  );
}
```

### Step 5: API 엔드포인트

#### `src/app/api/waitlist/route.ts`
```typescript
import { NextResponse } from "next/server";

// In-memory storage (MVP용)
const waitlist = new Map<string, {
  email: string;
  userType: "B2C" | "B2B";
  registeredAt: string;
}>();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, userType } = body;
    
    // 유효성 검증
    if (!email || !userType) {
      return NextResponse.json(
        { error: "이메일과 사용자 유형은 필수입니다." },
        { status: 400 }
      );
    }
    
    // 이메일 형식 검증
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "올바른 이메일 형식이 아닙니다." },
        { status: 400 }
      );
    }
    
    // 중복 체크
    if (waitlist.has(email)) {
      return NextResponse.json(
        { error: "이미 등록된 이메일입니다." },
        { status: 400 }
      );
    }
    
    // 저장
    const entry = {
      email,
      userType,
      registeredAt: new Date().toISOString(),
    };
    
    waitlist.set(email, entry);
    
    return NextResponse.json({
      message: "성공적으로 등록되었습니다.",
      data: entry,
    });
    
  } catch (error) {
    console.error("Waitlist registration error:", error);
    return NextResponse.json(
      { error: "서버 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  // 관리자 인증
  const { searchParams } = new URL(request.url);
  const adminKey = request.headers.get("x-admin-key");
  
  if (adminKey !== process.env.ADMIN_API_KEY) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }
  
  // 통계 계산
  const entries = Array.from(waitlist.values());
  const b2cCount = entries.filter(e => e.userType === "B2C").length;
  const b2bCount = entries.filter(e => e.userType === "B2B").length;
  
  return NextResponse.json({
    total: entries.length,
    b2c: b2cCount,
    b2b: b2bCount,
    entries: entries.sort((a, b) => 
      new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime()
    ),
  });
}
```

### Step 6: 메인 페이지 조립

#### `src/app/page.tsx`
```typescript
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import CinematicPhotoFlow from "@/components/CinematicPhotoFlow";
import ValuePropositionSection from "@/components/sections/ValuePropositionSection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentSection, setCurrentSection] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showScrollHint, setShowScrollHint] = useState(true);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  
  // 섹션 추적
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (value) => {
      const section = Math.floor(value * 4);
      setCurrentSection(Math.min(section, 3));
      
      if (value > 0.05 && showScrollHint) {
        setShowScrollHint(false);
      }
    });
    
    return () => unsubscribe();
  }, [scrollYProgress, showScrollHint]);
  
  // 초기 로딩
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);
  
  const progressOpacity = useTransform(scrollYProgress, [0, 0.02], [0, 1]);
  
  return (
    <>
      {/* 로딩 오버레이 */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="text-white"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 6v6l4 2" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div ref={containerRef} className="relative bg-black text-white" style={{ height: "700vh" }}>
        
        {/* 프로그레스 바 */}
        <motion.div
          className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-pink-600 z-[60] origin-left"
          style={{ scaleX: scrollYProgress, opacity: progressOpacity }}
        />
        
        {/* 섹션 도트 */}
        <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 md:flex flex-col gap-4 hidden">
          {[0, 1, 2, 3].map((index) => (
            <button
              key={index}
              onClick={() => {
                const heights = [0, 100, 500, 600];
                const target = (heights[index] / 700) * document.body.scrollHeight;
                window.scrollTo({ top: target, behavior: "smooth" });
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSection
                  ? "bg-white scale-125"
                  : "bg-white/30 hover:bg-white/50"
              }`}
              aria-label={`Go to section ${index + 1}`}
            />
          ))}
        </div>
        
        {/* 스크롤 힌트 */}
        <AnimatePresence>
          {showScrollHint && (
            <motion.div
              className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 text-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: [0, 10, 0] }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ y: { duration: 1.5, repeat: Infinity } }}
            >
              <div className="text-white/50 text-sm">스크롤하여 시작</div>
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Section 1: Reality Check */}
        <section className="h-screen flex items-center justify-center sticky top-0">
          <div className="text-center px-6">
            <motion.h1 
              className="text-6xl md:text-8xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              결혼식 치르시느라
              <br />
              <span className="text-gradient">고생하셨습니다</span>
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-gray-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              이제 수천 장의 사진을 정리할 차례인데...
            </motion.p>
            <motion.p
              className="text-lg mt-4 text-gray-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.6 }}
            >
              <span className="animate-shake inline-block">참 쉽죠?</span> 😅
            </motion.p>
          </div>
        </section>
        
        {/* Section 2: The Chaos - Extended */}
        <section className="h-[400vh] relative">
          <div className="sticky top-0 h-screen">
            <CinematicPhotoFlow scrollProgress={scrollYProgress} />
          </div>
        </section>
        
        {/* Section 3: Solution */}
        <section className="h-screen sticky top-0">
          <ValuePropositionSection />
        </section>
        
        {/* Section 4: CTA */}
        <section className="h-screen sticky top-0">
          <CTASection />
        </section>
        
      </div>
    </>
  );
}
```

### Step 7: 섹션 컴포넌트들

#### `src/components/sections/ValuePropositionSection.tsx`
```typescript
"use client";

import { motion } from "framer-motion";

export default function ValuePropositionSection() {
  const steps = [
    { icon: "📤", title: "업로드", time: "30초", description: "드래그 앤 드롭으로 간단히" },
    { icon: "🤖", title: "AI 분석", time: "2분", description: "자동으로 베스트 컷 선별" },
    { icon: "📦", title: "다운로드", time: "즉시", description: "정리된 폴더로 받기" },
  ];
  
  return (
    <div className="h-full flex items-center justify-center px-6">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-5xl md:text-7xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          AI가 <span className="text-gradient">3분 만에</span> 해결
        </motion.h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="text-6xl mb-4">{step.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{step.title}</h3>
              <div className="text-purple-400 font-bold mb-2">{step.time}</div>
              <p className="text-gray-400">{step.description}</p>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div className="inline-flex items-center gap-8 text-2xl">
            <div>
              <span className="text-4xl font-bold text-gradient">95%</span>
              <p className="text-sm text-gray-400">시간 절약</p>
            </div>
            <div>
              <span className="text-4xl font-bold text-gradient">₩0</span>
              <p className="text-sm text-gray-400">추가 비용</p>
            </div>
            <div>
              <span className="text-4xl font-bold text-gradient">100%</span>
              <p className="text-sm text-gray-400">만족도</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
```

#### `src/components/sections/CTASection.tsx`
```typescript
"use client";

import { motion } from "framer-motion";
import WaitlistForm from "@/components/WaitlistForm";

export default function CTASection() {
  return (
    <div className="h-full flex items-center justify-center px-6">
      <div className="max-w-2xl mx-auto w-full">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            지금 <span className="text-gradient">무료로</span> 시작하세요
          </h2>
          <p className="text-xl text-gray-400">
            출시 알림 신청자에게는 평생 50% 할인 혜택
          </p>
          <motion.div
            className="mt-4 text-sm text-purple-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🎁 선착순 100명 한정
          </motion.div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <WaitlistForm />
        </motion.div>
        
        <motion.div
          className="mt-8 text-center text-sm text-gray-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          <p>이미 2,847명이 대기 중</p>
        </motion.div>
      </div>
    </div>
  );
}
```

## 🎯 체크리스트

### 필수 확인 사항
- [ ] pnpm 설치 및 사용
- [ ] Pretendard 폰트 파일 추가
- [ ] 환경 변수 설정 (.env.local)
- [ ] 더미 이미지 준비 또는 플레이스홀더 사용
- [ ] 모바일 반응형 테스트
- [ ] 애니메이션 성능 확인 (60fps)
- [ ] 브라우저 호환성 테스트

### 최적화 사항
- [ ] 이미지 최적화 (WebP 변환)
- [ ] 번들 크기 확인 (<500KB)
- [ ] Lighthouse 점수 측정
- [ ] 스크롤 성능 프로파일링

## 🚀 배포

### Vercel 배포
```bash
# Vercel CLI 설치
pnpm add -g vercel

# 배포
vercel

# 환경 변수 설정
vercel env add ADMIN_API_KEY
```

### 도메인 연결
1. Vercel 대시보드에서 도메인 추가
2. DNS 설정 업데이트
3. SSL 인증서 자동 발급 확인

---

*이 가이드를 따라 SelectFolio 랜딩 페이지를 처음부터 완전히 구현할 수 있습니다.*
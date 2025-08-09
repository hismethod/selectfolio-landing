# SelectFolio - 스크롤 애니메이션 구현 가이드

## 📜 스크롤 시스템 개요

SelectFolio는 Framer Motion의 `useScroll`과 `useTransform`을 활용한 고급 스크롤 기반 스토리텔링을 구현합니다.

## 🎬 전체 스크롤 구조

### 페이지 레이아웃 (참고용)

```
┌────────────────────────┐ 0vh (0%)
│   Section 1: Reality   │
│      Check (100vh)     │
├────────────────────────┤ 100vh (25%)
│   Section 2: Chaos     │
│   (100vh + Extended)   │
│  ┌──────────────────┐  │
│  │  PhotoCloud      │  │
│  │    (400vh)       │  │
│  └──────────────────┘  │
├────────────────────────┤ 500vh (62.5%)
│  Section 3: Solution   │
│      (100vh)          │
├────────────────────────┤ 600vh (75%)
│    Section 4: CTA      │
│      (100vh)          │
└────────────────────────┘ 700vh (100%)

Total: 700vh (100vh × 4 + 300vh extension)
```

## 🔧 핵심 구현 코드

### 1. 메인 스크롤 컨테이너 설정

```typescript
// src/app/page.tsx
export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  // 스크롤 추적 설정
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 섹션 계산
  const currentSection = useTransform(scrollYProgress, [0, 0.25, 0.625, 0.875, 1], [0, 1, 2, 3, 3]);

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: "700vh" }} // 전체 높이
    >
      {/* 섹션들 */}
    </div>
  );
}
```

### 2. PhotoCloud 스크롤 매핑

```typescript
// src/components/CinematicPhotoFlow.tsx
interface ScrollSection {
  start: number;
  end: number;
  description: string;
}

const SCROLL_SECTIONS: Record<string, ScrollSection> = {
  SCATTER_CHAOS: {
    start: 0.1,
    end: 0.3,
    description: "사진들이 혼돈스럽게 흩어짐",
  },
  AI_ORGANIZE: {
    start: 0.3,
    end: 0.5,
    description: "AI가 사진 분석 시작, 파티클 효과",
  },
  GROUP_SIMILAR: {
    start: 0.5,
    end: 0.65,
    description: "유사한 사진끼리 그룹화",
  },
  SELECT_BEST: {
    start: 0.65,
    end: 0.8,
    description: "각 그룹에서 베스트 선별",
  },
  COLLECT_FOLDER: {
    start: 0.8,
    end: 0.9,
    description: "선별된 사진 폴더로 모음",
  },
  CREATE_ZIP: {
    start: 0.9,
    end: 1.0,
    description: "최종 패키지 생성",
  },
};
```

## 📐 애니메이션 수학

### 1. 위치 변환 계산

```typescript
// 스크롤에 따른 사진 위치 계산
const calculatePhotoPosition = (scrollProgress: number, photoIndex: number, totalPhotos: number) => {
  // 기본 그리드 위치
  const gridX = (photoIndex % 10) * 140;
  const gridY = Math.floor(photoIndex / 10) * 180;

  // 카오스 단계 (0.1 - 0.3)
  if (scrollProgress >= 0.1 && scrollProgress < 0.3) {
    const chaosProgress = (scrollProgress - 0.1) / 0.2;
    const randomX = Math.sin(photoIndex * 12.34) * 500 * chaosProgress;
    const randomY = Math.cos(photoIndex * 56.78) * 400 * chaosProgress;
    const randomRotate = Math.sin(photoIndex * 90.12) * 45 * chaosProgress;

    return {
      x: gridX + randomX,
      y: gridY + randomY,
      rotate: randomRotate,
      scale: 1 - chaosProgress * 0.2,
    };
  }

  // AI 정리 단계 (0.3 - 0.5)
  if (scrollProgress >= 0.3 && scrollProgress < 0.5) {
    const organizeProgress = (scrollProgress - 0.3) / 0.2;
    // 부드러운 이징 적용
    const eased = 1 - Math.pow(1 - organizeProgress, 3);

    return {
      x: gridX * eased,
      y: gridY * eased,
      rotate: 0,
      scale: 0.8 + eased * 0.2,
    };
  }

  // 그룹화 단계 (0.5 - 0.65)
  if (scrollProgress >= 0.5 && scrollProgress < 0.65) {
    const groupProgress = (scrollProgress - 0.5) / 0.15;
    const category = getPhotoCategory(photoIndex);
    const groupOffset = getGroupOffset(category);

    return {
      x: gridX + groupOffset.x * groupProgress,
      y: gridY + groupOffset.y * groupProgress,
      rotate: 0,
      scale: 1,
    };
  }

  // 최종 위치
  return { x: gridX, y: gridY, rotate: 0, scale: 1 };
};
```

### 2. 스크롤 속도 기반 효과

```typescript
// 스크롤 속도 감지 및 효과 적용
const useScrollVelocity = () => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  // 속도에 따른 블러 효과
  const blurAmount = useTransform(smoothVelocity, [-1000, 0, 1000], [5, 0, 5]);

  // 속도에 따른 스케일 효과
  const scaleEffect = useTransform(smoothVelocity, [-500, 0, 500], [0.95, 1, 0.95]);

  return { blurAmount, scaleEffect };
};
```

## 🎭 고급 애니메이션 패턴

### 1. 패럴랙스 효과

```typescript
const ParallaxLayer = ({
  children,
  speed = 1
}: {
  children: ReactNode;
  speed?: number;
}) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -1000 * speed]
  );

  return (
    <motion.div style={{ y }}>
      {children}
    </motion.div>
  );
};

// 사용 예시
<ParallaxLayer speed={0.5}>
  <BackgroundImages />
</ParallaxLayer>
<ParallaxLayer speed={1}>
  <MainContent />
</ParallaxLayer>
<ParallaxLayer speed={1.5}>
  <ForegroundElements />
</ParallaxLayer>
```

### 2. 스크롤 트리거 애니메이션

```typescript
const ScrollTriggeredAnimation = ({ children, threshold = 0.5 }: { children: ReactNode; threshold?: number }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, threshold, threshold + 0.1, 1], [0, 0, 1, 1]);

  const scale = useTransform(scrollYProgress, [0, threshold, threshold + 0.1, 1], [0.8, 0.8, 1, 1]);

  return (
    <motion.div ref={ref} style={{ opacity, scale }}>
      {children}
    </motion.div>
  );
};
```

### 3. 파티클 시스템

```typescript
const ParticleSystem = ({ active }: { active: boolean }) => {
  const particles = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        startX: Math.random() * window.innerWidth,
        startY: Math.random() * window.innerHeight,
        duration: 3 + Math.random() * 2,
      })),
    []
  );

  if (!active) return null;

  return (
    <div className="absolute inset-0 pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute w-1 h-1 bg-blue-400 rounded-full"
          initial={{
            x: particle.startX,
            y: particle.startY,
            opacity: 0,
          }}
          animate={{
            x: [particle.startX, particle.startX + Math.random() * 200 - 100, particle.startX + Math.random() * 200 - 100, particle.startX],
            y: [particle.startY, particle.startY + Math.random() * 200 - 100, particle.startY + Math.random() * 200 - 100, particle.startY],
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
};
```

## 🎯 스크롤 인디케이터

### 1. 프로그레스 바

```typescript
const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-pink-600 z-50"
      style={{
        scaleX: scrollYProgress,
        transformOrigin: "left",
      }}
    />
  );
};
```

### 2. 섹션 도트 네비게이션

```typescript
const SectionDots = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (value) => {
      const section = Math.floor(value * 4);
      setCurrentSection(Math.min(section, 3));
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50">
      {[0, 1, 2, 3].map((index) => (
        <button
          key={index}
          onClick={() => {
            const target = (index / 4) * document.body.scrollHeight;
            window.scrollTo({ top: target, behavior: "smooth" });
          }}
          className={`
            w-3 h-3 rounded-full mb-4 transition-all
            ${index === currentSection ? "bg-white scale-125" : "bg-white/30 hover:bg-white/50"}
          `}
        />
      ))}
    </div>
  );
};
```

### 3. 스크롤 힌트

```typescript
const ScrollHint = ({ show }: { show: boolean }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ChevronDown className="w-6 h-6 text-white/70" />
          </motion.div>
          <span className="text-sm text-white/50 mt-2">스크롤하여 계속</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
```

## ⚡ 성능 최적화

### 1. 스크롤 스로틀링

```typescript
import { throttle } from "lodash";

const useThrottledScroll = (callback: (value: number) => void) => {
  const { scrollYProgress } = useScroll();

  const throttledCallback = useMemo(
    () => throttle(callback, 16), // 60fps
    [callback]
  );

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", throttledCallback);
    return () => {
      unsubscribe();
      throttledCallback.cancel();
    };
  }, [scrollYProgress, throttledCallback]);
};
```

### 2. 가시성 기반 렌더링

```typescript
const VisibilityOptimizedPhoto = ({ photo, scrollProgress }: { photo: PhotoData; scrollProgress: MotionValue<number> }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      threshold: 0.1,
      rootMargin: "100px", // 미리 로드
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{isVisible && <PhotoComponent photo={photo} />}</div>;
};
```

### 3. GPU 가속

```typescript
const GPUAcceleratedElement = styled(motion.div)`
  transform: translate3d(0, 0, 0);
  will-change: transform;
  backface-visibility: hidden;
  perspective: 1000px;
`;
```

## 🐛 일반적인 문제 해결

### 문제: 스크롤 버벅임

```typescript
// 해결: RAF를 사용한 부드러운 업데이트
const smoothUpdate = () => {
  requestAnimationFrame(() => {
    // 애니메이션 업데이트
  });
};
```

### 문제: 메모리 누수

```typescript
// 해결: cleanup 함수 확실히 실행
useEffect(() => {
  const unsubscribe = scrollYProgress.on("change", handler);
  return () => unsubscribe(); // 중요!
}, []);
```

### 문제: 모바일 성능

```typescript
// 해결: 모바일에서 애니메이션 단순화
const isMobile = window.innerWidth < 768;
const photoCount = isMobile ? 80 : 150;
const enableParticles = !isMobile;
```

## 📚 참고 자료

### Framer Motion 핵심 API

- `useScroll()`: 스크롤 위치 추적
- `useTransform()`: 값 변환
- `useSpring()`: 스프링 물리 적용
- `useVelocity()`: 속도 계산
- `useAnimation()`: 프로그래매틱 컨트롤

### 이징 함수

```typescript
const easings = {
  easeInOut: [0.42, 0, 0.58, 1],
  easeOut: [0, 0, 0.2, 1],
  easeIn: [0.4, 0, 1, 1],
  sharp: [0.4, 0, 0.6, 1],
  smooth: [0.25, 0.1, 0.25, 1],
};
```

---

_이 문서는 SelectFolio의 스크롤 애니메이션 구현을 상세히 설명합니다._

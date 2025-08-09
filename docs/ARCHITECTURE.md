# SelectFolio - 기술 아키텍처 문서

## 📋 목차
1. [시스템 아키텍처](#시스템-아키텍처)
2. [컴포넌트 상세 명세](#컴포넌트-상세-명세)
3. [애니메이션 시스템](#애니메이션-시스템)
4. [상태 관리](#상태-관리)
5. [성능 최적화](#성능-최적화)

## 시스템 아키텍처

### 기술 스택 결정 근거

#### Next.js 15.4.5 + App Router
- **선택 이유**: 
  - 최신 React 19 지원
  - 향상된 성능 (Turbopack)
  - SEO 최적화 필수 (랜딩 페이지)
  - Vercel 배포 최적화

#### Tailwind CSS v4
- **선택 이유**:
  - 빠른 프로토타이핑
  - 일관된 디자인 시스템
  - 번들 크기 최적화
  - tw-animate-css 통합

#### Framer Motion 11.16
- **선택 이유**:
  - 고급 스크롤 애니메이션
  - 성능 최적화된 라이브러리
  - React 19 호환성
  - 선언적 애니메이션 API

### 프로젝트 레이어 구조

```
┌─────────────────────────────────────┐
│          Presentation Layer         │
│  (React Components + Framer Motion) │
├─────────────────────────────────────┤
│           Business Logic            │
│    (Hooks + Event Handlers)        │
├─────────────────────────────────────┤
│            Data Layer               │
│    (In-Memory Store + API)         │
└─────────────────────────────────────┘
```

## 컴포넌트 상세 명세

### 1. Main Page (`src/app/page.tsx`)

#### 책임
- 전체 스크롤 컨테이너 관리
- 섹션 간 네비게이션 조정
- 로딩 상태 관리
- 키보드 네비게이션

#### 주요 상태
```typescript
interface PageState {
  currentSection: number;      // 0-3 (4개 섹션)
  isLoading: boolean;          // 초기 로딩
  showScrollHint: boolean;     // 스크롤 힌트 표시
}
```

#### 스크롤 매핑
```typescript
const scrollMapping = {
  section1: { start: 0.00, end: 0.25 },    // Reality Check
  section2: { start: 0.25, end: 0.50 },    // The Chaos
  section3: { start: 0.50, end: 0.75 },    // Solution
  section4: { start: 0.75, end: 1.00 }     // CTA
};
```

### 2. CinematicPhotoFlow Component

#### 목적
수천 장의 사진이 흩어졌다가 AI가 정리하는 과정을 시각화

#### 내부 구조
```typescript
interface PhotoData {
  id: string;
  position: { x: number; y: number; z: number };
  rotation: number;
  scale: number;
  category: 'ceremony' | 'reception' | 'couple' | 'family' | 'friends';
  quality: 'best' | 'good' | 'normal';
  groupId?: string;
}

interface AnimationPhase {
  0: 'infinite-scroll';     // 무한 스크롤 상태
  1: 'scatter-chaos';       // 혼돈 상태
  2: 'ai-processing';       // AI 처리 중
  3: 'group-similar';       // 유사 그룹화
  4: 'select-best';         // 베스트 선별
  5: 'collect-folder';      // 폴더 정리
  6: 'create-package';      // 최종 패키징
}
```

#### 애니메이션 타이밍
```typescript
// 각 페이즈별 스크롤 구간
const PHASE_TIMING = {
  phase1: { duration: '20%', easing: 'easeOut' },
  phase2: { duration: '20%', easing: 'easeInOut' },
  phase3: { duration: '15%', easing: 'easeIn' },
  phase4: { duration: '15%', easing: 'easeOut' },
  phase5: { duration: '10%', easing: 'easeIn' },
  phase6: { duration: '10%', easing: 'spring' }
};
```

#### 파티클 시스템
```typescript
interface ParticleSystem {
  count: 20;
  color: '#60a5fa';  // blue-400
  size: '1px';
  animation: {
    duration: [3000, 5000];  // 3-5초
    path: 'bezier';
    loop: true;
  };
  activePhases: [1, 2];  // AI 처리 단계에서만 활성
}
```

### 3. WaitlistForm Component

#### 기능
- 이메일 유효성 검증
- B2C/B2B 사용자 타입 선택
- 실시간 상태 피드백
- 성공/에러 애니메이션

#### 상태 머신
```typescript
type FormState = 
  | { type: 'idle' }
  | { type: 'focused'; field: 'email' | 'userType' }
  | { type: 'validating' }
  | { type: 'submitting' }
  | { type: 'success'; data: WaitlistEntry }
  | { type: 'error'; message: string };
```

#### 애니메이션 명세
```typescript
const animations = {
  buttonHover: {
    scale: 1.05,
    transition: { type: 'spring', stiffness: 400 }
  },
  successState: {
    scale: [0, 1.2, 1],
    opacity: [0, 1],
    transition: { duration: 0.5 }
  },
  errorShake: {
    x: [-10, 10, -10, 10, 0],
    transition: { duration: 0.4 }
  }
};
```

### 4. Section Components

#### ValuePropositionSection
```typescript
interface ValueProp {
  icon: '⚡' | '💰' | '😊';
  title: string;
  description: string;
  metric?: {
    value: string;
    label: string;
  };
}

// 3단계 솔루션 프로세스
const solutionSteps = [
  { step: 1, title: '업로드', time: '30초' },
  { step: 2, title: 'AI 분석', time: '2분' },
  { step: 3, title: '다운로드', time: '즉시' }
];
```

#### CTASection
```typescript
interface CTAConfig {
  headline: string;
  subheadline: string;
  urgency?: {
    type: 'limited' | 'early-bird';
    message: string;
  };
  socialProof?: {
    count: number;
    message: string;
  };
}
```

## 애니메이션 시스템

### 스크롤 기반 애니메이션 아키텍처

#### 1. 글로벌 스크롤 트래커
```typescript
const useGlobalScroll = () => {
  const { scrollYProgress } = useScroll();
  
  // 섹션별 진행도 계산
  const sectionProgress = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0, 1, 2, 3, 4]
  );
  
  return { scrollYProgress, sectionProgress };
};
```

#### 2. 애니메이션 큐 시스템
```typescript
interface AnimationQueue {
  id: string;
  trigger: number;  // 스크롤 위치 (0-1)
  animation: MotionValue;
  priority: 'high' | 'medium' | 'low';
}

// 우선순위별 실행
const executeAnimations = (queue: AnimationQueue[], scrollPos: number) => {
  queue
    .filter(item => item.trigger <= scrollPos)
    .sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority])
    .forEach(item => item.animation.start());
};
```

#### 3. 성능 최적화 전략
```typescript
// GPU 가속
const gpuAccelerated = {
  transform: 'translate3d(0, 0, 0)',
  willChange: 'transform',
  backfaceVisibility: 'hidden'
};

// 스로틀링
const throttledScroll = useCallback(
  throttle((value: number) => {
    updateAnimations(value);
  }, 16), // 60fps
  []
);

// 가시성 기반 렌더링
const useVisibilityOptimization = (elementRef: RefObject<HTMLElement>) => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    
    return () => observer.disconnect();
  }, [elementRef]);
  
  return isVisible;
};
```

## 상태 관리

### 전역 상태 구조
```typescript
interface GlobalState {
  user: {
    visitedSections: number[];
    interactionCount: number;
    sessionDuration: number;
  };
  waitlist: {
    entries: WaitlistEntry[];
    lastSubmission: Date | null;
  };
  ui: {
    isLoading: boolean;
    currentSection: number;
    scrollLocked: boolean;
  };
}
```

### 로컬 스토리지 전략
```typescript
const STORAGE_KEYS = {
  VISITED: 'sf_visited',
  EMAIL_SUBMITTED: 'sf_submitted',
  PREFERENCES: 'sf_prefs'
};

// 재방문자 감지
const isReturningVisitor = () => {
  return localStorage.getItem(STORAGE_KEYS.VISITED) !== null;
};

// 중복 제출 방지
const hasSubmittedEmail = () => {
  return localStorage.getItem(STORAGE_KEYS.EMAIL_SUBMITTED) === 'true';
};
```

## 성능 최적화

### 1. 이미지 최적화
```typescript
const imageOptimization = {
  formats: ['webp', 'avif'],
  sizes: {
    mobile: { width: 60, height: 80 },
    desktop: { width: 120, height: 160 }
  },
  loading: 'lazy',
  placeholder: 'blur'
};
```

### 2. 코드 스플리팅
```typescript
// 동적 임포트
const HeavyComponent = dynamic(
  () => import('@/components/HeavyComponent'),
  { 
    loading: () => <Skeleton />,
    ssr: false 
  }
);
```

### 3. 메모이제이션 전략
```typescript
// 무거운 계산 메모이제이션
const expensiveCalculation = useMemo(() => {
  return photos
    .filter(photo => photo.quality === 'best')
    .map(photo => calculatePosition(photo, scrollProgress))
    .sort((a, b) => b.zIndex - a.zIndex);
}, [photos, scrollProgress]);

// 콜백 메모이제이션
const handlePhotoSelect = useCallback((photoId: string) => {
  setSelectedPhotos(prev => [...prev, photoId]);
}, []);
```

### 4. 번들 최적화
```typescript
// next.config.js 설정
const nextConfig = {
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['framer-motion']
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production'
  }
};
```

### 5. 성능 모니터링
```typescript
// Core Web Vitals 추적
const reportWebVitals = (metric: NextWebVitalsMetric) => {
  const vitals = {
    FCP: metric.name === 'FCP',
    LCP: metric.name === 'LCP',
    CLS: metric.name === 'CLS',
    FID: metric.name === 'FID',
    TTFB: metric.name === 'TTFB'
  };
  
  if (vitals[metric.name]) {
    console.log(`${metric.name}: ${metric.value}ms`);
    // Analytics 전송
  }
};
```

## 배포 체크리스트

### 사전 배포
- [ ] 환경 변수 설정 확인
- [ ] 빌드 에러 체크
- [ ] 번들 크기 분석 (<500KB)
- [ ] Lighthouse 점수 확인 (>90)
- [ ] 크로스 브라우저 테스트

### 배포 중
- [ ] Vercel 환경 변수 설정
- [ ] 도메인 연결
- [ ] SSL 인증서 확인
- [ ] CDN 캐싱 설정

### 배포 후
- [ ] 실제 환경 성능 측정
- [ ] 에러 모니터링 설정
- [ ] 분석 도구 연동
- [ ] A/B 테스트 설정

---

*이 문서는 SelectFolio 프로젝트의 기술적 구현 세부사항을 담고 있습니다.*
# SelectFolio 컴포넌트 API 문서

## PhotoCloud Component

인터랙티브한 사진 구름 효과를 구현하는 핵심 컴포넌트입니다.

### Props

```typescript
interface PhotoCloudProps {
  photoUrls: string[];              // 표시할 사진 URL 배열
  scrollProgress: MotionValue<number>;  // 스크롤 진행도 (0-1)
}
```

### 주요 기능

#### 1. 반응형 사진 개수
```typescript
const PHOTO_COUNTS = {
  desktop: 150,  // 데스크톱 환경
  mobile: 80     // 모바일 환경
};
```

#### 2. 스크롤 기반 애니메이션
- **초기 (0.1-0.3)**: 사진들이 랜덤하게 흩어지며 등장
- **중간 (0.3-0.5)**: 최대로 분산되어 혼란스러움 극대화
- **후반 (0.5-0.8)**: 점진적으로 그룹화 시작
- **완료 (0.8-1.0)**: 완전히 정렬된 상태

#### 3. 텍스트 오버레이
```typescript
// 중앙 텍스트 표시 타이밍
const textOpacity = useTransform(
  scrollProgress,
  [0.25, 0.3, 0.65, 0.7],  // 더 오래 유지
  [0, 1, 1, 0]
);
```

### 사용 예시

```tsx
import { useScroll } from "framer-motion";
import PhotoCloud from "@/components/PhotoCloud";

export default function HomePage() {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <PhotoCloud 
      photoUrls={[]}  // 실제 구현 시 사진 URL 배열 전달
      scrollProgress={scrollYProgress}
    />
  );
}
```

## WaitlistForm Component

이메일 수집을 위한 대기자 명단 폼 컴포넌트입니다.

### Props

컴포넌트는 props를 받지 않으며, 내부 상태로 관리됩니다.

### 내부 상태

```typescript
const [email, setEmail] = useState<string>("");
const [userType, setUserType] = useState<"B2C" | "B2B" | null>(null);
const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
const [errorMessage, setErrorMessage] = useState<string | null>(null);
```

### API 엔드포인트

```typescript
POST /api/waitlist
{
  email: string;
  userType: "B2C" | "B2B";
}
```

### 사용자 유형
- **B2C**: 신혼부부 (개인 고객)
- **B2B**: 사진 스튜디오 (비즈니스 고객)

## 애니메이션 시스템

### Framer Motion 활용

#### 스크롤 기반 애니메이션
```typescript
const scrollBasedValue = useTransform(
  scrollProgress,
  [0, 0.5, 1],    // 입력 범위
  [0, 100, 200]   // 출력 값
);
```

#### 뷰포트 기반 애니메이션
```tsx
<motion.div
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true, amount: 0.5 }}
>
```

### CSS 애니메이션

#### shake 애니메이션
```css
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-2px); }
  20%, 40%, 60%, 80% { transform: translateX(2px); }
}

/* 사용 */
animation: shake 0.5s ease-in-out 2.2s;
```

## 성능 최적화

### GPU 가속
```css
transform: translate3d(0, 0, 0);  /* GPU 가속 활성화 */
will-change: transform;           /* 브라우저 최적화 힌트 */
```

### 조건부 렌더링
```typescript
const photos = useMemo(() => 
  Array.from({ length: isMobile ? PHOTO_COUNTS.mobile : PHOTO_COUNTS.desktop }, 
    (_, i) => `photo-${i}`
  ),
  [isMobile]
);
```

### 이벤트 최적화
```typescript
useEffect(() => {
  const checkMobile = () => {
    setIsMobile(window.innerWidth < 768);
  };
  checkMobile();
  window.addEventListener('resize', checkMobile);
  return () => window.removeEventListener('resize', checkMobile);
}, []);
```
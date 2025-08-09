# SelectFolio - 디자인 시스템 & UX 철학

## 🎯 디자인 비전

> "복잡함을 단순하게, 부담을 즐거움으로"

SelectFolio의 디자인은 결혼식 후 피로감을 느끼는 신혼부부에게 부담 없이 다가가면서도, 강력한 가치를 전달하는 것을 목표로 합니다.

## 🎨 브랜드 아이덴티티

### 핵심 가치
1. **Effortless** (노력 없는): 클릭 한 번으로 모든 것이 해결
2. **Intelligent** (똑똑한): AI가 알아서 최고의 선택
3. **Delightful** (즐거운): 사진 정리가 즐거운 경험으로

### 톤 & 보이스
- **공감적**: "결혼식 치르시느라 고생하셨습니다"
- **직접적**: 돌려 말하지 않고 문제를 직시
- **친근한**: 기술 용어 대신 일상 언어 사용
- **확신적**: "참 쉽죠?" (with 아이러니)

## 🎨 컬러 시스템

### Primary Palette
```css
:root {
  /* 메인 그라디언트 */
  --gradient-primary: linear-gradient(135deg, #9333ea 0%, #db2777 100%);
  --gradient-secondary: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  
  /* 주요 색상 */
  --purple-600: #9333ea;
  --purple-500: #a855f7;
  --purple-400: #c084fc;
  
  --pink-600: #db2777;
  --pink-500: #ec4899;
  --pink-400: #f472b6;
  
  /* 배경 */
  --black: #000000;
  --gray-950: #030712;
  --gray-900: #111827;
}
```

### Semantic Colors
```css
:root {
  /* 텍스트 */
  --text-primary: #ffffff;
  --text-secondary: #d1d5db;
  --text-muted: #9ca3af;
  
  /* 상태 */
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
  --info: #60a5fa;
  
  /* 인터랙션 */
  --hover: rgba(255, 255, 255, 0.1);
  --focus: rgba(147, 51, 234, 0.5);
  --disabled: rgba(255, 255, 255, 0.3);
}
```

### 색상 사용 가이드
- **Purple**: 주요 액션, AI 관련 요소
- **Pink**: 강조, 감정적 요소
- **Blue**: 정보, 파티클 효과
- **White**: 주요 텍스트, 중요 정보
- **Gray**: 보조 텍스트, 배경 요소

## 📝 타이포그래피

### 폰트 패밀리
```css
@font-face {
  font-family: 'Pretendard Variable';
  font-weight: 100 900;
  font-display: swap;
  src: url('/fonts/PretendardVariable.woff2') format('woff2-variations');
}
```

### Type Scale
```css
/* Display */
.text-display-large {
  font-size: 72px;
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.text-display-medium {
  font-size: 60px;
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: -0.015em;
}

/* Heading */
.text-h1 {
  font-size: 48px;
  line-height: 1.25;
  font-weight: 700;
  letter-spacing: -0.01em;
}

.text-h2 {
  font-size: 36px;
  line-height: 1.3;
  font-weight: 600;
}

.text-h3 {
  font-size: 28px;
  line-height: 1.4;
  font-weight: 600;
}

/* Body */
.text-body-large {
  font-size: 20px;
  line-height: 1.6;
  font-weight: 400;
}

.text-body {
  font-size: 16px;
  line-height: 1.5;
  font-weight: 400;
}

.text-body-small {
  font-size: 14px;
  line-height: 1.5;
  font-weight: 400;
}
```

### 텍스트 스타일링
```css
/* 그라디언트 텍스트 */
.text-gradient {
  background: linear-gradient(135deg, #9333ea 0%, #db2777 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* 강조 효과 */
.text-glow {
  text-shadow: 0 0 20px rgba(147, 51, 234, 0.5);
}

/* 애니메이션 텍스트 */
@keyframes text-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}
```

## 📐 레이아웃 시스템

### 그리드 시스템
```css
.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 20px;
}

@media (min-width: 768px) {
  .container { padding: 0 40px; }
}

@media (min-width: 1024px) {
  .container { padding: 0 60px; }
}
```

### 섹션 구조
```css
.section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.section-extended {
  height: 400vh; /* PhotoCloud 섹션 */
}
```

### 스페이싱 시스템
```css
:root {
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  --space-3xl: 64px;
  --space-4xl: 96px;
}
```

## 🎭 애니메이션 철학

### 원칙
1. **목적성**: 모든 애니메이션은 스토리텔링을 강화
2. **자연스러움**: 물리 법칙을 따르는 자연스러운 움직임
3. **성능**: 60fps 유지, GPU 가속 활용
4. **접근성**: prefers-reduced-motion 지원

### 애니메이션 타이밍
```javascript
const easings = {
  // 자연스러운 시작과 끝
  natural: [0.43, 0.13, 0.23, 0.96],
  
  // 부드러운 감속
  decelerate: [0.0, 0.0, 0.2, 1],
  
  // 부드러운 가속
  accelerate: [0.4, 0.0, 1, 1],
  
  // 스프링 효과
  spring: {
    type: "spring",
    stiffness: 300,
    damping: 20
  }
};

const durations = {
  instant: 100,    // 즉각 반응
  fast: 200,       // 빠른 전환
  normal: 300,     // 일반 전환
  slow: 500,       // 느린 전환
  slower: 800,     // 매우 느린 전환
  crawl: 1000      // 천천히
};
```

### 스크롤 애니메이션 패턴
```javascript
// 페이드 인 패턴
const fadeInPattern = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8 }
};

// 스케일 패턴
const scalePattern = {
  initial: { scale: 0.8, opacity: 0 },
  whileInView: { scale: 1, opacity: 1 },
  transition: { type: "spring", stiffness: 200 }
};

// 슬라이드 패턴
const slidePattern = {
  initial: { x: -100, opacity: 0 },
  whileInView: { x: 0, opacity: 1 },
  transition: { duration: 0.6, ease: "easeOut" }
};
```

## 🎮 인터랙션 디자인

### 버튼 스타일
```css
.button-primary {
  background: linear-gradient(135deg, #9333ea 0%, #db2777 100%);
  padding: 12px 32px;
  border-radius: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.button-primary:hover {
  transform: scale(1.05);
  box-shadow: 0 10px 30px rgba(147, 51, 234, 0.3);
}

.button-primary:active {
  transform: scale(0.98);
}

/* 리플 효과 */
.button-primary::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
  transform: scale(0);
  transition: transform 0.5s;
}

.button-primary:active::after {
  transform: scale(2);
  transition: transform 0s;
}
```

### 폼 요소
```css
.input {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 12px 16px;
  transition: all 0.3s ease;
}

.input:focus {
  background: rgba(255, 255, 255, 0.08);
  border-color: #9333ea;
  box-shadow: 0 0 0 3px rgba(147, 51, 234, 0.1);
  outline: none;
}

.input:hover:not(:focus) {
  border-color: rgba(255, 255, 255, 0.2);
}
```

### 피드백 상태
```css
/* 성공 */
.feedback-success {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  animation: pulse-success 2s infinite;
}

/* 에러 */
.feedback-error {
  background: #ef4444;
  animation: shake 0.5s;
}

/* 로딩 */
.feedback-loading {
  background: linear-gradient(90deg, transparent 0%, rgba(147, 51, 234, 0.3) 50%, transparent 100%);
  animation: shimmer 2s infinite;
}

@keyframes pulse-success {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-10px); }
  75% { transform: translateX(10px); }
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
```

## 📱 반응형 디자인

### 브레이크포인트
```css
:root {
  --mobile: 640px;
  --tablet: 768px;
  --laptop: 1024px;
  --desktop: 1280px;
  --wide: 1536px;
}
```

### 반응형 전략
```css
/* 모바일 우선 */
.component {
  /* 모바일 스타일 (기본) */
  font-size: 16px;
  padding: 16px;
}

@media (min-width: 768px) {
  .component {
    /* 태블릿 */
    font-size: 18px;
    padding: 24px;
  }
}

@media (min-width: 1024px) {
  .component {
    /* 데스크톱 */
    font-size: 20px;
    padding: 32px;
  }
}
```

### 적응형 컴포넌트
```javascript
// 반응형 사진 개수
const PHOTO_COUNT = {
  mobile: 80,
  tablet: 120,
  desktop: 150
};

// 디바이스 감지
const getDeviceType = () => {
  const width = window.innerWidth;
  if (width < 768) return 'mobile';
  if (width < 1024) return 'tablet';
  return 'desktop';
};
```

## ♿ 접근성

### WCAG 2.1 AA 준수
- **색상 대비**: 최소 4.5:1 (일반 텍스트), 3:1 (큰 텍스트)
- **키보드 네비게이션**: 모든 인터랙티브 요소 접근 가능
- **스크린 리더**: 의미 있는 대체 텍스트 제공
- **모션 감소**: prefers-reduced-motion 지원

### 접근성 구현
```css
/* 모션 감소 모드 */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* 포커스 표시 */
*:focus-visible {
  outline: 2px solid #9333ea;
  outline-offset: 2px;
}

/* 스킵 링크 */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #9333ea;
  color: white;
  padding: 8px;
  text-decoration: none;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
}
```

## 🎯 UX 원칙

### 1. Progressive Disclosure
정보를 단계적으로 공개하여 부담 감소
```
초기 → 문제 인식 → 해결책 제시 → 행동 유도
```

### 2. Emotional Journey
감정 곡선 설계
```
공감 → 좌절 → 희망 → 안도 → 기대
```

### 3. Micro-interactions
작은 인터랙션으로 즐거움 제공
- 버튼 호버 효과
- 성공 애니메이션
- 파티클 효과
- 스크롤 힌트

### 4. Visual Hierarchy
시각적 위계 명확화
- 크기: 중요도에 따른 크기 차별화
- 색상: 주목도에 따른 색상 강도
- 공간: 여백으로 그룹핑
- 움직임: 애니메이션으로 주의 유도

## 📊 성능 가이드라인

### 애니메이션 성능
- Transform, Opacity 속성만 애니메이션
- will-change 신중하게 사용
- GPU 가속 활용 (transform3d)
- 60fps 유지

### 이미지 최적화
- WebP/AVIF 포맷 사용
- 적절한 크기로 리사이징
- Lazy loading 적용
- Blur placeholder 제공

### 번들 최적화
- CSS: <50KB
- JS: <200KB
- 폰트: Variable font 사용
- 총 번들: <500KB

---

*이 문서는 SelectFolio의 디자인 시스템과 UX 철학을 정의합니다.*
// Animation timing constants
export const ANIMATION_TIMINGS = {
  // Section transitions
  SECTION_TRANSITION: {
    FADE_OUT_START: 0,
    FADE_OUT_END: 0.15,
    OPACITY_START: 0,
    OPACITY_END: 0.1,
  },
  
  // Photo Cloud animations
  PHOTO_CLOUD: {
    APPEAR_START: 0.05,     // 더 빠른 시작
    APPEAR_END: 0.25,       // cascade 효과
    SCATTER_START: 0.25,
    SCATTER_END: 0.55,      // 매우 긴 혼란 구간 - 정리의 어려움 강조
    GROUP_START: 0.75,      // 훨씬 늦게 그룹화 시작
    GROUP_END: 0.85,        // 짧은 그룹화 과정
    ORGANIZE_START: 0.85,
    ORGANIZE_END: 1.0,
  },
  
  // Solution showcase stages
  SOLUTION: {
    BLURRY: {
      FADE_IN: [0.55, 0.58],
      FADE_OUT: [0.62, 0.66],  // Simplified fade out
      X_MARK_APPEAR: [0.6, 0.62],
    },
    DUPLICATES: {
      FADE_IN: [0.67, 0.70],  // Start after Step 1 ends
      GROUP: [0.70, 0.74],
      SELECT: [0.74, 0.77],
      FADE_OUT: [0.79, 0.82],  // Fade out before Step 3
    },
    SELECTED: {
      FADE_IN: [0.83, 0.86],  // Start after Step 2 ends
      ARRANGE: [0.86, 0.90],
      FADE_OUT: [0.95, 0.98],  // Fade out at the end
    },
    UI_ELEMENTS: {
      STEP1_OPACITY: [0.55, 0.58, 0.63, 0.66],
      STEP2_OPACITY: [0.67, 0.70, 0.77, 0.80],
      STEP3_OPACITY: [0.83, 0.86, 0.92, 0.95],
      BACKGROUND_OPACITY: [0.55, 0.6, 0.95, 1.0],
    },
  },
};

// Animation delays
export const ANIMATION_DELAYS = {
  HERO_INITIAL: 0,
  HERO_SUBTITLE: 0.8,
  HERO_DESCRIPTION: 1.4,
  HERO_SHAKE: 2,
  HERO_SHAKE_ANIMATION: 2.2,
};

// Animation durations
export const ANIMATION_DURATIONS = {
  FADE_IN_FAST: 0.5,
  FADE_IN_NORMAL: 0.6,
  FADE_IN_SLOW: 0.8,
  SHAKE: 0.5,
  TRANSITION_SHORT: 0.3,
};

// Photo counts
export const PHOTO_COUNTS = {
  DESKTOP: 200,  // 더 많은 사진으로 압도감 증대
  MOBILE: 100,   // 모바일도 더 많이
  SOLUTION_BLURRY: 30,
  SOLUTION_DUPLICATES: 50,
  SOLUTION_SELECTED: 15,
  GROUP_SIZE: 5,
};

// Spacing and dimensions
export const DIMENSIONS = {
  PHOTO: {
    SMALL: { WIDTH: 16, HEIGHT: 24 },
    MEDIUM: { WIDTH: 20, HEIGHT: 30 },
    LARGE: { WIDTH: 24, HEIGHT: 36 },
  },
  STEP_BADGE: {
    SIZE: 12,
  },
  GROUP_SPACING: {
    X_OFFSET: 15,
    Y_OFFSET: 5,
  },
  SELECTED_SPACING: 85,
  SELECTED_BASE_X: -600,
};

// Animation physics
export const ANIMATION_PHYSICS = {
  SCATTER_RANGE: 1000,     // 더 넓은 분산
  Y_SCATTER_RANGE: 600,    // 더 큰 수직 분산
  ROTATION_RANGE: 45,      // 더 큰 회전 각도
  SCALE_FACTORS: {
    SHRINK: 0.5,
    SELECTED: 1.2,
    UNSELECTED: 0.8,
    FINAL_MIN: 0.8,
    FINAL_MAX: 0.95,
  },
  Y_OFFSET_MULTIPLIER: 2,
  Y_OFFSET_BASE: -400,     // 더 높은 시작점
  CASCADE_GRAVITY: 1.2,    // cascade 중력 효과
};
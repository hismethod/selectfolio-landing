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
    APPEAR_START: 0.1,
    APPEAR_END: 0.3,
    SCATTER_START: 0.3,
    SCATTER_END: 0.5,
    GROUP_START: 0.5,
    GROUP_END: 0.8,
    ORGANIZE_START: 0.8,
    ORGANIZE_END: 1.0,
  },
  
  // Solution showcase stages
  SOLUTION: {
    BLURRY: {
      FADE_IN: [0.55, 0.58],
      FADE_OUT: [0.62, 0.65],
      MOVE_OUT: [0.6, 0.65],
      X_MARK_APPEAR: [0.6, 0.62],
    },
    DUPLICATES: {
      FADE_IN: [0.65, 0.68],
      GROUP: [0.68, 0.72],
      SELECT: [0.72, 0.75],
      FADE_OUT_SEQUENCE: [0.65, 0.68, 0.72, 0.75, 0.76, 0.78],
    },
    SELECTED: {
      FADE_IN: [0.77, 0.79],
      ARRANGE: [0.79, 0.82],
    },
    UI_ELEMENTS: {
      STEP1_OPACITY: [0.55, 0.58, 0.63, 0.65],
      STEP2_OPACITY: [0.65, 0.68, 0.73, 0.74],
      STEP3_OPACITY: [0.76, 0.78, 0.85, 0.87],
      BACKGROUND_OPACITY: [0.55, 0.6, 0.9, 0.95],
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
  DESKTOP: 150,
  MOBILE: 80,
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
  SCATTER_RANGE: 800,
  Y_SCATTER_RANGE: 400,
  ROTATION_RANGE: 30,
  SCALE_FACTORS: {
    SHRINK: 0.5,
    SELECTED: 1.2,
    UNSELECTED: 0.8,
    FINAL_MIN: 0.8,
    FINAL_MAX: 0.95,
  },
  Y_OFFSET_MULTIPLIER: 2,
  Y_OFFSET_BASE: -300,
};
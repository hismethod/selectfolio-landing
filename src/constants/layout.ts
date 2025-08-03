// Layout constants
export const LAYOUT = {
  // Section heights
  SECTION_HEIGHTS: {
    HERO: "h-screen",
    PHOTO_CLOUD: "h-[400vh]",
    SOLUTION: "h-[350vh]",
    VALUE_PROP: "h-screen",
    CTA: "h-screen",
  },
  
  // Z-index layers
  Z_INDEX: {
    BACKGROUND: 0,
    CONTENT: 10,
    UI_ELEMENTS: 20,
    SELECTED_DUPLICATE: 10,
    UNSELECTED_DUPLICATE_BASE: 5,
  },
  
  // Spacing
  SPACING: {
    SECTION_PADDING: "px-6",
    MAX_WIDTH_CONTENT: "max-w-4xl",
    MAX_WIDTH_FORM: "max-w-md",
    MAX_WIDTH_NARROW: "max-w-3xl",
  },
  
  // Text sizes
  TEXT_SIZES: {
    HERO_TITLE: "text-4xl md:text-6xl",
    HERO_SUBTITLE: "text-3xl md:text-4xl",
    HERO_DESCRIPTION: "text-xl md:text-2xl",
    SECTION_TITLE: "text-3xl md:text-5xl",
    SECTION_SUBTITLE: "text-4xl md:text-5xl",
    STEP_TITLE: "text-2xl",
    BODY_LARGE: "text-xl md:text-2xl",
    BODY: "text-xl",
    CAPTION: "text-sm",
  },
  
  // Colors
  COLORS: {
    GRADIENT_PRIMARY: "from-purple-400 to-pink-400",
    GRADIENT_PURPLE: "from-purple-600 to-pink-600",
    GRADIENT_PURPLE_VIA: "from-purple-600 via-pink-600 to-purple-600",
    GRADIENT_GRAY: "from-gray-700 to-gray-900",
    GRADIENT_BACKGROUND: "from-black via-gray-900 to-black",
    STEP_BG_PURPLE: "bg-purple-500/20",
    STEP_BG_PINK: "bg-pink-500/20",
    TEXT_PURPLE: "text-purple-400",
    TEXT_PINK: "text-pink-400",
    BORDER_YELLOW: "border-yellow-400",
    BG_YELLOW: "bg-yellow-400",
  },
};

// Group positions for duplicates in solution showcase
export const GROUP_POSITIONS = [
  { x: -300, y: -100 },
  { x: 0, y: -100 },
  { x: 300, y: -100 },
  { x: -200, y: 100 },
  { x: 200, y: 100 },
];

// Pricing
export const PRICING = {
  STUDIO_ORIGINAL: "₩100,000",
  AI_CURATION: "₩4,900",
  DISCOUNT_PERCENTAGE: "50%",
};
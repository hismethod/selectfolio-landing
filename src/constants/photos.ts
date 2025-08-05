// 사진 타입 정의
export type PhotoCategory = "bride" | "couple" | "family";
export type PhotoStatus = "initial" | "rejected" | "selected" | "best";

export interface Photo {
  id: string;
  category: PhotoCategory;
  status: PhotoStatus;
  // Visual properties
  gradient: string;
  icon: string;
  // Animation properties
  initialX: number;
  initialY: number;
  rotation: number;
  scale: number;
  floatSpeed: number;
  cascadeDelay: number;
  zIndex: number;
}

// 카테고리별 사진 개수 - 더 현실적인 숫자
export const PHOTO_COUNTS = {
  BRIDE: 120,    // 신부 단독
  COUPLE: 180,   // 신랑신부  
  FAMILY: 100,   // 가족 및 친구
  TOTAL: 400     // 실제 결혼식 사진 수준
};

// 카테고리별 최종 선택 개수
export const SELECTED_COUNTS = {
  BRIDE: 12,
  COUPLE: 20,
  FAMILY: 15,
  TOTAL: 47
};

// 사진 생성 함수
export function generatePhotos(): Photo[] {
  const photos: Photo[] = [];
  let photoIndex = 0;

  // 카테고리별 사진 생성
  const categories: { type: PhotoCategory; count: number; icon: string }[] = [
    { type: "bride", count: PHOTO_COUNTS.BRIDE, icon: "👰" },
    { type: "couple", count: PHOTO_COUNTS.COUPLE, icon: "💑" },
    { type: "family", count: PHOTO_COUNTS.FAMILY, icon: "👨‍👩‍👧‍👦" }
  ];

  const gradients = [
    "from-gray-600 to-gray-800",
    "from-gray-700 to-gray-900",
    "from-gray-800 to-black",
    "from-gray-500 to-gray-700",
    "from-gray-400 to-gray-600",
    "from-gray-900 to-gray-700"
  ];

  categories.forEach(({ type, count, icon }) => {
    for (let i = 0; i < count; i++) {
      const isBest = i < SELECTED_COUNTS[type.toUpperCase() as keyof typeof SELECTED_COUNTS] / 3;
      const isSelected = i < SELECTED_COUNTS[type.toUpperCase() as keyof typeof SELECTED_COUNTS];
      
      photos.push({
        id: `photo-${type}-${i}`,
        category: type,
        status: isBest ? "best" : isSelected ? "selected" : "initial",
        gradient: gradients[i % gradients.length], // Deterministic gradient
        icon,
        // Animation properties - 화면 상단 위에서 시작
        initialX: ((i * 7919 + photoIndex * 1234) % 2400 - 1200), // Deterministic X
        initialY: -800 - (i * 337 % 300), // Deterministic Y
        rotation: ((i * 13 + photoIndex * 7) % 60 - 30), // Deterministic rotation
        scale: 0.6 + ((i * 17 + photoIndex * 5) % 40) / 100, // Deterministic scale
        floatSpeed: 0.5 + ((i * 23) % 50) / 100, // Deterministic float speed
        cascadeDelay: photoIndex * 0.002 + (i % 5) * 0.001, // Deterministic cascade
        zIndex: i % 100 // Deterministic z-index
      });
      
      photoIndex++;
    }
  });

  // Deterministic shuffle using Fisher-Yates with seed
  const shuffled = [...photos];
  let seed = 12345;
  for (let i = shuffled.length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// 상태별 사진 필터링
export function filterPhotosByStatus(photos: Photo[], status: PhotoStatus[]): Photo[] {
  return photos.filter(photo => status.includes(photo.status));
}

// 카테고리별 사진 그룹핑
export function groupPhotosByCategory(photos: Photo[]): Record<PhotoCategory, Photo[]> {
  return photos.reduce((acc, photo) => {
    if (!acc[photo.category]) {
      acc[photo.category] = [];
    }
    acc[photo.category].push(photo);
    return acc;
  }, {} as Record<PhotoCategory, Photo[]>);
}
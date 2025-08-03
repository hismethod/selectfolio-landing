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
        gradient: gradients[Math.floor(Math.random() * gradients.length)],
        icon,
        // Animation properties - 화면 상단 위에서 시작
        initialX: (Math.random() - 0.5) * (typeof window !== 'undefined' ? window.innerWidth : 1920) * 1.2,
        initialY: -800 - Math.random() * 300, // 화면 위에서 시작
        rotation: (Math.random() - 0.5) * 30,
        scale: 0.6 + Math.random() * 0.4,
        floatSpeed: 0.5 + Math.random() * 0.5,
        cascadeDelay: photoIndex * 0.002 + Math.random() * 0.005, // 더 빠른 cascade
        zIndex: Math.floor(Math.random() * 100)
      });
      
      photoIndex++;
    }
  });

  // 랜덤하게 섞기
  return photos.sort(() => Math.random() - 0.5);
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
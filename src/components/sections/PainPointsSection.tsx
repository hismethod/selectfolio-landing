"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Marquee } from "../magicui/marquee";

const painPoints = [
  {
    text: "스튜디오 셀렉션 비용 10만원... 너무 비싸요",
    author: "김*연",
    role: "2024년 10월 결혼",
  },
  {
    text: "사진이 3000장이나 되는데 언제 다 고르죠?",
    author: "이*준",
    role: "2024년 9월 결혼",
  },
  {
    text: "스튜디오에서 2주 걸린다는데 기다리기 힘들어요",
    author: "박*희",
    role: "2024년 11월 결혼",
  },
  {
    text: "눈 감은 사진, 흐린 사진 너무 많아서 정리가 안돼요",
    author: "최*수",
    role: "2024년 8월 결혼",
  },
  {
    text: "비슷한 사진이 수십 장씩... 뭐가 다른지 모르겠어요",
    author: "정*은",
    role: "2024년 10월 결혼",
  },
  {
    text: "친구들이 찍어준 사진까지 합치니 5000장이 넘어요",
    author: "강*민",
    role: "2024년 9월 결혼",
  },
  {
    text: "앨범 제작하려면 베스트컷 골라야 하는데 막막해요",
    author: "윤*서",
    role: "2024년 11월 결혼",
  },
  {
    text: "하루종일 사진 정리했는데 겨우 100장...",
    author: "임*진",
    role: "2024년 10월 결혼",
  },
  {
    text: "스튜디오 셀렉션 맡기자니 비싸고, 직접 하자니 시간이...",
    author: "조*현",
    role: "2024년 9월 결혼",
  },
  {
    text: "신혼여행 가기 전에 정리하고 싶은데 시간이 없어요",
    author: "송*아",
    role: "2024년 10월 결혼",
  },
];

const firstRow = painPoints.slice(0, painPoints.length / 3);
const secondRow = painPoints.slice(painPoints.length / 3, (painPoints.length / 3) * 2);
const thirdRow = painPoints.slice((painPoints.length / 3) * 2);

const ReviewCard = ({ text, author, role }: { text: string; author: string; role: string }) => {
  return (
    <figure
      className={cn(
        "relative w-80 cursor-pointer overflow-hidden rounded-xl border p-4",
        "border-gray-800 bg-gray-900/50 backdrop-blur-sm",
        "hover:bg-gray-900/70 transition-all duration-300"
      )}
    >
      <div className="flex flex-row items-center gap-2">
        <div className="flex flex-col">
          <figcaption className="text-xs font-medium text-gray-400">{author}</figcaption>
          <p className="text-xs text-gray-500">{role}</p>
        </div>
      </div>
      <blockquote className="mt-3 text-sm text-gray-200">&ldquo;{text}&rdquo;</blockquote>
    </figure>
  );
};

export default function PainPointsSection() {
  return (
    <section className="relative py-20 bg-black overflow-hidden">
      {/* 배경 그라데이션 */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900/20 to-black" />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 mb-12 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl text-white mb-4">혹시 여러분도 비슷한 고민을 하고 계신가요?</h2>
        <p className="text-gray-400">결혼식 후 사진 정리, 다들 이런 어려움을 겪고 계세요</p>
      </motion.div>

      <div className="relative flex h-[400px] w-full flex-col items-center justify-center overflow-hidden">
        <Marquee pauseOnHover className="[--duration:40s]">
          {firstRow.map((review, index) => (
            <ReviewCard key={`first-${index}`} {...review} />
          ))}
        </Marquee>
        <Marquee reverse pauseOnHover className="[--duration:40s]">
          {secondRow.map((review, index) => (
            <ReviewCard key={`second-${index}`} {...review} />
          ))}
        </Marquee>
        <Marquee pauseOnHover className="[--duration:40s]">
          {thirdRow.map((review, index) => (
            <ReviewCard key={`third-${index}`} {...review} />
          ))}
        </Marquee>

        {/* 좌우 페이드 효과 */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-black to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-black to-transparent" />
      </div>
    </section>
  );
}

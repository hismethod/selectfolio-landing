import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { PhotoProvider } from "@/contexts/PhotoContext";

const pretendard = localFont({
  src: "../fonts/pretendard/PretendardVariable.woff2",
  display: "swap",
  weight: "100 900",
  variable: "--font-pretendard",
});

export const metadata: Metadata = {
  title: "SelectFolio - AI로 완성하는 당신의 결혼식 앨범",
  description: "결혼의 마지막 추억을 숙제가 아닌, 설렘으로. AI가 수천 장의 사진 중 최고의 순간을 찾아드립니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${pretendard.variable} antialiased`}>
        <PhotoProvider>
          {children}
        </PhotoProvider>
      </body>
    </html>
  );
}

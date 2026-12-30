import type { Metadata } from "next";
import AllInOneLandingPage from "./all-in-one/page";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "사장님찬스 | 토스단말기·무선 카드단말기 대여·휴대폰·매장 인터넷",

  description:
    "토스단말기 설치, 무선 카드단말기 대여, 공부폰·키즈폰, SKT 법인폰과 매장 인터넷·CCTV를 비교하고 상담하세요.",

  alternates: {
    canonical: "https://www.sajangchance.com/",
  },

  openGraph: {
    title: "사장님찬스 | 토스단말기·무선 카드단말기 대여·휴대폰·매장 인터넷",

    description:
      "매장 인터넷, CCTV, 카드단말기, 인터넷전화까지 한 번에 비교하고 설치하세요.",

    url: "https://www.sajangchance.com/",

    siteName: "사장님찬스",

    locale: "ko_KR",

    type: "website",

    images: [
      {
        url: "/images/og-image1.png",
        width: 1200,
        height: 630,
        alt: "사장님찬스 매장 인터넷 CCTV 카드단말기",
      },
    ],
  },
};

export default function Home() {
  return <AllInOneLandingPage />;
}
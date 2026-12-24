import type { Metadata } from "next";
import type { ReactNode } from "react";

const title = "SKT 법인폰·업무폰 1대부터 개통 | 사장님찬스";
const description =
  "직원 한 명이 쓸 업무폰부터 여러 회선까지. 갤럭시 A175, SKT 요금제, 법인 명의 개통에 필요한 서류를 안내합니다.";
const url = "https://www.sajangchance.com/corporate-phone";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "사장님찬스",
    locale: "ko_KR",
    type: "website",
    images: [{ url: "/images/og-image1.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-image1.png"],
  },
};

export default function CorporatePhoneLayout({ children }: { children: ReactNode }) {
  return children;
}

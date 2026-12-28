import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { lguMoono3 as item } from "@/lib/lgu-moono3";
import { smartStoreDestination } from "@/lib/smartstore";

const canonical = "https://www.sajangchance.com" + item.detail_path;
const smartStore = smartStoreDestination(item.product_code);
const details = [
  { file: "benefits.webp", height: 2545, alt: "LG U+ 무너폰3 구매 혜택: 신규가입 전용, 단말 지원금 적용 시 기기값 0원, 참 쉬운 가족 결합 적용 시 12개월 통신비 지원" },
  { file: "plans.webp", height: 2044, alt: "무너폰3 가입 조건과 월 요금제: LTE 키즈22 22,000원, 데이터플랜 750MB 키즈 29,000원" },
  { file: "package.webp", height: 1922, alt: "무너 에디션3 구성품과 18인치 캐리어 별도 배송 안내" },
  { file: "care-education.webp", height: 2029, alt: "키위가드의 자녀 위치와 사용 시간 관리, LG U+ 키즈폰 AI 교육 혜택" },
];

export const metadata: Metadata = {
  title: item.name + " | 사장님찬스",
  description: item.short_description,
  alternates: { canonical },
  openGraph: { title: item.name, description: item.short_description, url: canonical, images: ["https://www.sajangchance.com" + item.thumbnail_url] },
};

export default function Moono3Page() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <section className="mx-auto max-w-7xl px-5 py-10 lg:py-16">
        <a href="/phone" className="text-sm font-semibold text-blue-700">← 휴대폰 상품 목록</a>
        <div className="mt-5 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-gray-100 bg-white">
            <Image src={item.thumbnail_url} alt="무너 테마가 적용된 라이트블루 갤럭시 A17 LTE 키즈폰 전면과 후면" fill preload sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" />
          </div>
          <div className="lg:pt-4">
            <p className="text-sm font-bold text-pink-700">LG U+ 신규가입 전용</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 md:text-4xl">{item.name}</h1>
            <p className="mt-4 leading-7 text-gray-600">{item.short_description}</p>
            <dl className="mt-6 space-y-3 rounded-2xl bg-pink-50 p-5 text-gray-900">
              <div className="flex justify-between gap-3"><dt>출고가</dt><dd className="line-through">352,000원</dd></div>
              <div className="flex justify-between gap-3"><dt>단말 구매가</dt><dd className="font-bold text-pink-700">0원</dd></div>
              <div className="flex justify-between gap-3"><dt>월 통신요금</dt><dd className="font-bold">22,000원부터</dd></div>
            </dl>
            <p className="mt-4 text-sm leading-6 text-gray-700">단말 구매가 0원은 LG U+ 신규가입 및 지원금 적용 기준입니다. 참 쉬운 가족 결합 적용 시 12개월 통신비를 지원합니다. 지원 금액과 적용 조건은 개통 전에 확인해 주세요.</p>
            <p className="mt-2 text-sm leading-6 text-gray-600">스마트스토어 상품에 표시된 결제금액 1,000원은 통신사 단말 구매가와 별도입니다.</p>
            <a href={smartStore} className="mt-6 flex min-h-12 items-center justify-center rounded-2xl bg-green-700 px-5 py-4 font-bold text-white hover:bg-green-800">스마트스토어에서 주문하기</a>
          </div>
        </div>
      </section>
      <section aria-label="무너폰3 상품 상세 안내" className="mx-auto max-w-4xl border-t">
        {details.map(({ file, height, alt }) => (
          <Image key={file} src={`/images/lgu-moono3/${file}`} width={1000} height={height} alt={alt} unoptimized sizes="(max-width: 896px) 100vw, 896px" className="block h-auto w-full" />
        ))}
      </section>
      <Footer />
    </main>
  );
}

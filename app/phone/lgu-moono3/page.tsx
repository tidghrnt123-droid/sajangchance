import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { lguMoono3 as item } from "@/lib/lgu-moono3";
import { smartStoreDestination } from "@/lib/smartstore";

const canonical = "https://www.sajangchance.com" + item.detail_path;
const smartStore = smartStoreDestination(item.product_code);
const details = [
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

function Moono3PurchaseBenefits() {
  const asset = "/images/lgu-moono3/benefits.webp";
  const sizes = "(max-width: 896px) 100vw, 896px";
  return (
    <>
      {/* Preserve the original product hero and common benefit artwork. Only the purchase offer area is replaced. */}
      <div className="relative aspect-[1000/960] overflow-hidden">
        <Image src={asset} width={1000} height={2545} alt="사장님찬스 LG U+ 키즈폰 무너폰3, 갤럭시 A17 LTE 128GB" unoptimized sizes={sizes} className="absolute inset-x-0 top-0 block h-auto w-full" />
      </div>
      <section aria-label="무너폰3 가입혜택 비교" className="bg-[#fae6e9] px-[4%] pb-[4%] pt-[4.3%] text-[#292131]">
        <div className="inline-block rounded-full bg-[#f5d2e3] px-4 py-1.5 text-[clamp(0.73rem,2.5vw,1.35rem)] font-bold text-[#c60079]">LG U+ 신규가입 전용</div>
        <h2 className="mt-[2%] text-[clamp(1.5rem,5.5vw,3.4rem)] font-black leading-tight tracking-tight">A17 무너폰3 <span className="text-[#c60079]">구매 혜택</span></h2>
        <p className="mt-[1.5%] text-[clamp(0.9rem,3.1vw,1.8rem)] font-bold">기기값 0원 · 두 가지 가입혜택 중 선택</p>
        <div className="mt-[4%] grid grid-cols-2 items-stretch gap-[2.1%]">
          <article className="min-w-0 overflow-hidden rounded-[clamp(0.7rem,3vw,1.6rem)] bg-white shadow-sm">
            <div className="bg-[#c60079] px-[6%] py-[5%] text-center text-white">
              <h3 className="text-[clamp(1rem,4vw,2.15rem)] font-black leading-tight">가입혜택 1</h3>
              <p className="mt-1 text-[clamp(0.65rem,2.1vw,1.05rem)] font-semibold">LG U+ 계속 이용</p>
            </div>
            <div className="space-y-[5%] px-[7%] py-[7%] text-center">
              <div className="rounded-xl bg-[#fff1f7] px-2 py-[5%]">
                <p className="text-[clamp(0.8rem,2.8vw,1.5rem)] font-bold">단말 구매가</p>
                <p className="text-[clamp(2.1rem,7vw,4rem)] font-black leading-tight text-[#c60079]">0원</p>
                <p className="mt-1 break-keep text-[clamp(0.6rem,1.9vw,0.98rem)] leading-snug text-[#57505b]">출고가 352,000원<br />지원금 적용 기준</p>
              </div>
              <div className="border-t border-[#ead9e1] pt-[5%]">
                <p className="break-keep text-[clamp(1rem,3.6vw,2.05rem)] font-black leading-tight text-[#c60079]">12개월<br />통신비 지원</p>
                <p className="mt-[3%] break-keep text-[clamp(0.7rem,2.4vw,1.23rem)] font-bold leading-snug">참 쉬운 가족 결합<br />적용 시</p>
                <p className="mt-[2%] break-keep text-[clamp(0.68rem,2.2vw,1.1rem)] font-bold text-[#57505b]">미결합 시 10개월 지원</p>
              </div>
              <div className="space-y-[4%] border-t border-[#ead9e1] pt-[5%]">
                <div className="rounded-lg bg-[#fff5f8] px-2 py-[4%]">
                  <p className="break-keep text-[clamp(0.67rem,2.2vw,1.1rem)] font-semibold">LTE 키즈22</p>
                  <p className="mt-1 whitespace-nowrap text-[clamp(0.83rem,3vw,1.7rem)] font-black text-[#c60079]">월 22,000원</p>
                </div>
                <div className="rounded-lg bg-[#fff5f8] px-2 py-[4%]">
                  <p className="break-keep text-[clamp(0.67rem,2.2vw,1.1rem)] font-semibold">데이터플랜<br />750MB 키즈</p>
                  <p className="mt-1 whitespace-nowrap text-[clamp(0.83rem,3vw,1.7rem)] font-black text-[#c60079]">월 29,000원</p>
                </div>
              </div>
            </div>
          </article>
          <article className="flex min-w-0 flex-col overflow-hidden rounded-[clamp(0.7rem,3vw,1.6rem)] bg-white shadow-sm ring-2 ring-inset ring-[#c60079]">
            <div className="bg-[#51388a] px-[6%] py-[5%] text-center text-white">
              <h3 className="text-[clamp(1rem,4vw,2.15rem)] font-black leading-tight">가입혜택 2</h3>
              <p className="mt-1 text-[clamp(0.65rem,2.1vw,1.05rem)] font-semibold">6개월 후 SK텔레콤 이동</p>
            </div>
            <div className="flex flex-1 flex-col gap-3 px-[7%] py-[7%] text-center sm:gap-5">
              <div className="rounded-xl bg-[#f3eefc] px-2 py-[5%]">
                <p className="break-keep text-[clamp(0.8rem,2.8vw,1.5rem)] font-bold text-[#51388a]">6개월 요금 지원</p>
                <p className="text-[clamp(2.1rem,7vw,4rem)] font-black leading-tight text-[#c60079]">0원</p>
                <p className="mt-1 text-[clamp(0.65rem,2.2vw,1.1rem)] font-semibold text-[#57505b]">LG U+ 6개월 사용</p>
              </div>
              <div className="border-t border-[#e4dbed] pt-[5%]">
                <p className="text-[clamp(0.7rem,2.4vw,1.25rem)] font-bold text-[#51388a]">6개월 이후</p>
                <p className="mt-1 break-keep text-[clamp(0.9rem,3vw,1.6rem)] font-black leading-tight">SK텔레콤으로<br />통신사만 이동</p>
                <div className="mt-[4%] rounded-lg bg-[#fff1f7] px-1 py-[4%]">
                  <p className="text-[clamp(0.67rem,2.2vw,1.05rem)] font-bold text-[#c60079]">사장님찬스가</p>
                  <p className="break-keep text-[clamp(0.85rem,2.9vw,1.65rem)] font-black leading-tight text-[#c60079]">위약금 전액 지원</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-center rounded-xl bg-[#f3eefc] px-[3%] py-[7%] sm:py-[10%]">
                <p className="break-keep text-[clamp(0.68rem,2.25vw,1.15rem)] font-bold text-[#51388a]">SK텔레콤 이동 후 결합 할인 <span className="whitespace-nowrap">적용 시 월</span></p>
                <p className="mt-[5%] whitespace-nowrap text-[clamp(0.8rem,3.4vw,2.05rem)] font-black leading-tight tracking-tight text-[#c60079]">8,850원~11,850원</p>
                <p className="mt-[4%] break-keep text-[clamp(0.6rem,1.9vw,0.95rem)] leading-snug text-[#57505b]">결합조건에 따라 월요금이 달라집니다.</p>
              </div>
            </div>
          </article>
        </div>
        <p className="mt-[3%] break-keep text-[clamp(0.68rem,2vw,1.05rem)] leading-relaxed text-[#57505b]">※ 가입혜택 1과 2는 선택형입니다. 혜택 1의 요금은 지원 전 월정액(부가세 포함)입니다. 지원 및 위약금 처리 조건·결합 할인은 개통 전 확인해 주세요.</p>
        <h3 className="mt-[5%] text-[clamp(1.05rem,3.6vw,2rem)] font-black">기존 구성 및 LG U+ 이용 혜택</h3>
      </section>
      <div className="relative aspect-[1000/575] overflow-hidden">
        <Image src={asset} width={1000} height={2545} alt="무너 액세서리, 18인치 캐리어, 키위가드, AI 교육 콘텐츠 안내" unoptimized sizes={sizes} className="absolute inset-x-0 bottom-0 block h-auto w-full" />
        <p className="absolute left-[52.8%] top-[35.2%] w-[40%] whitespace-nowrap text-[clamp(0.52rem,1.9vw,1.12rem)] font-bold leading-none text-[#c60079]">재고소진 시 종료됩니다:)</p>
      </div>
    </>
  );
}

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
              <div className="flex justify-between gap-3"><dt>혜택 1 월 통신요금</dt><dd className="font-bold">22,000원부터</dd></div>
            </dl>
            <p className="mt-4 text-sm leading-6 text-gray-700">단말 구매가 0원은 LG U+ 신규가입 및 지원금 적용 기준입니다. 가입혜택 1은 참 쉬운 가족 결합 적용 시 12개월(미결합 시 10개월) 통신비를 지원하며, 가입혜택 2는 LG U+ 6개월 요금 지원 후 SK텔레콤 이동 시 위약금 전액 지원을 제공합니다. 아래에서 두 혜택을 비교해 주세요. 지원 금액과 적용 조건은 개통 전에 확인해 주세요.</p>
            <p className="mt-2 text-sm leading-6 text-gray-600">스마트스토어 상품에 표시된 결제금액 1,000원은 통신사 단말 구매가와 별도입니다.</p>
            <a href={smartStore} className="mt-6 flex min-h-12 items-center justify-center rounded-2xl bg-green-700 px-5 py-4 font-bold text-white hover:bg-green-800">스마트스토어에서 주문하기</a>
          </div>
        </div>
      </section>
      <section aria-label="무너폰3 상품 상세 안내" className="mx-auto max-w-4xl border-t">
        <Moono3PurchaseBenefits />
        {details.map(({ file, height, alt }) => (
          <div key={file}>
            <Image src={`/images/lgu-moono3/${file}`} width={1000} height={height} alt={alt} unoptimized sizes="(max-width: 896px) 100vw, 896px" className="block h-auto w-full" />
            {file === "package.webp" && (
              <p className="bg-[#ffe941] px-[4%] py-[3%] text-center text-[clamp(0.9rem,3vw,1.6rem)] font-bold text-[#c60079]">18인치 캐리어는 재고소진 시 종료됩니다:)</p>
            )}
          </div>
        ))}
      </section>
      <Footer />
    </main>
  );
}

import { smartStoreProduct } from "@/lib/smartstore";
import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MetaViewContent from "@/components/MetaViewContent";
import MetaCheckoutButton from "@/components/MetaCheckoutButton";
import { ktSanrio as item } from "@/lib/kt-sanrio";
import zero from "@/public/images/skt-zem-charmander/detail-01.png";
import kakao from "@/public/images/skt-zem-charmander/detail-02.png";
import info from "@/public/images/kt-sanrio-a18/detail-03.png";

const canonical = "https://www.sajangchance.com" + item.detail_path;
const contact = "https://pf.kakao.com/_xcxhFen/chat";
const detailImages = [
  { src: zero, alt: "할부원금 0원 안내" },
  { src: kakao, alt: "사장님찬스 카카오 채널 문의 안내" },
  { src: info, alt: "KT 산리오 키즈폰 신규가입 요금제, 산리오 패키지와 KT 안심박스 안내" },
];

export const metadata: Metadata = {
  title: item.name + " | 사장님찬스",
  description: item.short_description,
  alternates: { canonical },
  openGraph: { title: item.name, description: item.short_description, url: canonical, images: [item.thumbnail_url.replace(/^\//, "https://www.sajangchance.com/")] },
};

export default function CharmanderPhonePage() {
  const price = item.price.toLocaleString("ko-KR") + "원";
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <MetaViewContent productId={item.product_code} productName={item.name} value={item.price} />
      <section className="mx-auto max-w-7xl px-5 py-10 lg:py-16">
        <a href="/phone" className="text-sm font-semibold text-blue-700">← 휴대폰 상품 목록</a>
        <div className="mt-5 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-gray-100 bg-white"><Image src={item.thumbnail_url} alt="KT 산리오 키즈폰 갤럭시 A18 라이트 블루 전면과 후면" fill preload sizes="(max-width: 1024px) 100vw, 50vw" className="object-contain" /></div>
          <div className="lg:pt-4">
            <p className="text-sm font-bold text-blue-700">KT 신규가입</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 md:text-4xl">{item.name}</h1>
            <p className="mt-4 leading-7 text-gray-600">{item.short_description}</p>
            <dl className="mt-6 space-y-3 rounded-2xl bg-gray-50 p-5 text-gray-900">
              <div className="flex justify-between gap-3"><dt>단말기 할부원금</dt><dd className="font-bold">0원</dd></div>
              <div className="flex justify-between gap-3"><dt>월 통신요금</dt><dd className="font-bold">별도 · 선택 요금제에 따라 다름</dd></div>
            </dl>
            <p className="mt-4 text-sm leading-6 text-gray-600">할부원금 0원은 사장님찬스 KT 신규가입 기준입니다. 월 통신요금은 별도이며, 요금 지원과 결합 할인 적용 여부는 개통 전에 확인해 주세요.</p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div>
                <MetaCheckoutButton productId={item.product_code} productName={item.name} value={item.price}>{price} 구매하기</MetaCheckoutButton>
              </div>
              <a href={smartStoreProduct(item.product_code)} className="mt-2 inline-flex font-semibold text-green-700 hover:underline">스마트스토어 리뷰 보기</a>
              <a href={contact} className="flex items-center justify-center rounded-2xl bg-yellow-400 px-5 py-4 font-bold text-black">카카오톡 상담</a>
            </div>
          </div>
        </div>
      </section>
      <section aria-label="상품 상세 이미지" className="mx-auto max-w-4xl border-t">
        {detailImages.map(({src, alt}) => (
          <Image key={src.src} src={src} alt={alt} unoptimized sizes="(max-width: 896px) 100vw, 896px" className="block h-auto w-full" />
        ))}
      </section>
      <Footer />
    </main>
  );
}

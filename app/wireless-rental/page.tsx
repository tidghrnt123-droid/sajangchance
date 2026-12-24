import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SMARTSTORE_REVIEW_CHECK_DATE, smartStoreReviewLabel } from "@/lib/smartstore";

const canonical = "https://www.sajangchance.com/wireless-rental";
const booking = "https://smartstore.naver.com/ho__/products/13737030827";
const images = "/images/wireless-rental";
const title = "무선 카드단말기 대여 LC-D300 | 사장님찬스";
const description = "플리마켓·팝업스토어·박람회용 LC-D300 무선단말기 대여. 1대 하루 10,000원, 최소 3일. 카드가맹 신청 무료. 출고·반납 일정과 보증금을 확인하세요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  robots: { index: true, follow: true },
  openGraph: { title, description, url: canonical, siteName: "사장님찬스", locale: "ko_KR", type: "website", images: [{ url: images + "/main.png", alt: "사장님찬스 LC-D300 무선 카드단말기 단기 대여" }] },
  twitter: { card: "summary_large_image", title, description, images: [images + "/main.png"] },
};

const faq = [
  ["대여 기간과 요금은 어떻게 되나요?", "최소 3일부터 대여할 수 있습니다. LC-D300 한 대의 대여료는 하루 10,000원(부가세 포함), 3일 30,000원입니다. 보증금 30,000원과 네이버 주문 기준 배송비 3,500원은 대여료와 별도입니다. 반납 조건과 추가 비용은 주문 전에 확인해 주세요."],
  ["카드가맹 신청도 무료인가요?", "네. 사장님찬스의 카드가맹 신청 안내에는 별도 신청비가 없습니다. 신규 가맹 심사는 서류 접수 후 개인사업자 보통 2~3일, 법인사업자 보통 3~5일이며, 서류 보완과 카드사 심사 상황에 따라 달라질 수 있습니다."],
  ["금요일 오전 행사라면 언제 주문하나요?", "금~일 대여는 보통 목요일에 출고합니다. 금요일 오전부터 사용한다면 목~일로 신청하세요. 수요일에 출고해 목요일 수령을 목표로 하며, 실제 도착은 택배 상황에 따라 달라집니다. 재고에 여유가 있으면 조기 출고가 가능합니다."],
  ["반납은 언제 하나요?", "금·토·일 사용 후 다음 날인 월요일에 반납해 주시면 됩니다. 리뷰 이벤트에 참여하시면 월요일에 택배로 자동 회수됩니다."],
  ["VAN(일반정산)과 PG(익일정산) 중 선택할 수 있나요?", "네, 선택하실 수 있습니다.\n\nVAN(일반정산): 각 카드사가 가맹점 등록 계좌에 직접 입금하며, 보통 3~5일 정도 걸립니다. 수수료는 약 0.3~1.5%가 안내 기준이며, 실제 적용률은 매출 규모·카드 종류·가맹 조건에 따라 달라질 수 있습니다.\n\nPG(익일정산): 주말·공휴일을 제외한 다음 영업일에 입금됩니다. 이 대여 상품의 PG 수수료는 3% 고정(부가세 별도)입니다. 정산 마감 시각과 적용 조건은 신청 시 안내해 드립니다."],
] as const;

const details = [
  ["detail-01.png", "LC-D300 대여 상품 안내", 1080, 1080],
  ["detail-02.png", "카드단말기 대여 추가 안내", 1080, 1500],
  ["detail-03.gif", "무선 카드단말기 대여 및 핵심 혜택", 860, 3710],
  ["detail-04.png", "무선단말기 대여 상세 조건과 이용 절차", 860, 3606],
  ["detail-05.gif", "카드단말기 구매와 단기 대여 비교", 860, 1998],
  ["detail-06.png", "정산 방식 안내", 860, 1320],
  ["detail-07.gif", "카드가맹 신청비 무료 안내", 860, 2036],
  ["detail-08.png", "대여 상품 추가 정보", 860, 17890],
  ["detail-09.png", "대여 상품 마무리 안내", 1080, 1080],
] as const;

const section = "mx-auto max-w-6xl px-5 md:px-8";
const primary = "inline-flex min-h-12 items-center justify-center rounded-2xl bg-blue-700 px-5 py-3 font-bold text-white hover:bg-blue-800";
const secondary = "inline-flex min-h-12 items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 py-3 font-bold text-slate-900 hover:border-blue-700";

export default function WirelessRentalPage() {
  const product = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "LC-D300 무선 카드단말기 단기 대여",
    description,
    serviceType: "무선 카드단말기 대여",
    url: canonical,
    image: "https://www.sajangchance.com" + images + "/main.png",
    provider: { "@type": "Organization", name: "사장님찬스", legalName: "주식회사 호", url: "https://www.sajangchance.com" },
    areaServed: { "@type": "Country", name: "대한민국" },
  };
  const crumbs = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "사장님찬스", item: "https://www.sajangchance.com/" },
      { "@type": "ListItem", position: 2, name: "카드단말기", item: "https://www.sajangchance.com/card-terminal" },
      { "@type": "ListItem", position: 3, name: "무선 카드단말기 대여", item: canonical },
    ],
  };
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([product, crumbs]).replace(/</g, "\\u003c") }} />
      <div className={section + " pt-24 pb-14 sm:pt-28"}>
        <nav aria-label="현재 위치" className="mb-6 text-sm text-slate-600">
          <Link href="/card-terminal" className="font-semibold text-blue-700 hover:underline">카드단말기</Link>
          <span aria-hidden="true"> / </span><span aria-current="page">무선 카드단말기 대여</span>
        </nav>
        <div className="grid gap-8 rounded-3xl bg-white p-5 shadow-sm sm:p-8 md:grid-cols-2 md:items-center md:gap-12">
          <Image src={images + "/main.png"} alt="사장님찬스 LC-D300 무선 카드단말기 대여 상품 이미지" width={1254} height={1254} sizes="(max-width: 767px) 90vw, 45vw" className="h-auto w-full rounded-2xl bg-slate-50" preload />
          <div>
            <p className="mb-3 text-sm font-bold text-blue-700">플리마켓 · 팝업스토어 · 박람회</p>
            <h1 className="text-3xl font-black leading-tight tracking-tight md:text-5xl">LC-D300 무선 카드단말기 대여</h1>
            <p className="mt-4 text-base leading-7 text-slate-700">행사 기간에 맞춰 휴대용 무선단말기를 빌리세요. 카드가맹 신청은 무료로 안내해 드립니다.</p>
            <dl className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-blue-50 p-4 text-sm sm:text-base">
              <div><dt>하루 대여료 · 1대</dt><dd className="mt-1 text-lg font-bold">10,000원</dd></div>
              <div><dt>최소 대여 · 3일</dt><dd className="mt-1 text-lg font-bold">30,000원</dd></div>
              <div><dt>보증금 별도</dt><dd className="mt-1 font-bold">30,000원</dd></div>
              <div><dt>배송비 별도</dt><dd className="mt-1 font-bold">3,500원</dd></div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className={primary} href={booking}>스마트스토어에서 주문하기</a>
              <a className={secondary} href="tel:01079083099">대여 문의 010-7908-3099</a>
              <a className="inline-flex items-center px-2 font-semibold text-green-700 hover:underline" href={booking} title={SMARTSTORE_REVIEW_CHECK_DATE + " 기준"}>{smartStoreReviewLabel("wireless-rental")}</a>
            </div>
            <p className="mt-3 text-sm text-slate-600">재고와 가맹 일정을 확인한 뒤 예약하세요. 금액·옵션과 최신 리뷰는 스마트스토어에서 확인할 수 있습니다.</p>
          </div>
        </div>
      </div>
      <section className={section + " pb-12"} aria-labelledby="rental-faq">
        <div className="rounded-3xl bg-white p-6 shadow-sm md:p-10">
          <h2 id="rental-faq" className="text-2xl font-black md:text-3xl">무선단말기 대여 전 확인하세요</h2>
          <div className="mt-5 divide-y divide-slate-200">
            {faq.map(([question, answer]) => <article className="py-4" key={question}><h3 className="font-bold">{question}</h3><p className="mt-1 whitespace-pre-line leading-7 text-slate-700">{answer}</p></article>)}
          </div>
        </div>
      </section>
      <section className={section + " pb-12"} aria-labelledby="rental-detail">
        <div className="mx-auto max-w-[848px] overflow-hidden rounded-3xl bg-white shadow-sm">
          <h2 id="rental-detail" className="px-6 py-5 text-2xl font-bold">상품 상세 안내</h2>
          {details.map(([filename, alt, width, height]) => <Image key={filename} src={images + "/" + filename} alt={alt} width={width} height={height} sizes="(max-width: 900px) 95vw, 848px" className="h-auto w-full" unoptimized />)}
        </div>
      </section>
      <div className={section + " pb-16"}><Link className="font-semibold text-blue-700 hover:underline" href="/card-terminal">다른 카드단말기 비교하기</Link></div>
      <Footer />
    </main>
  );
}

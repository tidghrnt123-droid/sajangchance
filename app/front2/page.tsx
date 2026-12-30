import type { Metadata } from "next";
import Image from "next/image";

import Header from "@/components/Header";
import BuyerGuide from "@/components/BuyerGuide";
import Footer from "@/components/Footer";
import ProductHero from "@/components/ProductHero";
import ContactBanner from "@/components/ContactBanner";
import ReviewSummary from "@/components/ReviewSummary";
import ReviewSection from "@/components/ReviewSection";

import { productShareMetadata } from "@/lib/product-share-metadata";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

const title = "토스 프론트2 카드단말기·토스단말기 설치 | 사장님찬스";
const description =
  "토스단말기 프론트2 설치 및 신청 안내. 토스포스 연동, 영수증 프린터·터미널 조합과 무료 제공 조건을 확인하세요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://www.sajangchance.com/front2",
  },
  ...productShareMetadata(title, description, "/front2"),
};

type Front2PageProps = {
  searchParams: Promise<{
    reviewPage?: string;
  }>;
};

type ProductRow = {
  product_code: string;
  product_type: string;
  name: string;
  short_description: string | null;
  price: number;
  thumbnail_url: string | null;
  naver_review_count: number;
  naver_review_url: string | null;
  is_visible: boolean;
};

export default async function Front2Page({
  searchParams,
}: Front2PageProps) {
  const params = await searchParams;

  const reviewPage = Math.max(
    1,
    Number(params.reviewPage ?? "1") || 1
  );

  /*
   * ================================
   * 상품정보
   * Supabase products 기준
   * ================================
   */
  const {
    data,
    error,
  } = await supabaseAdmin
    .from("products")
    .select(
      `
        product_code,
        product_type,
        name,
        short_description,
        price,
        thumbnail_url,
        naver_review_count,
        naver_review_url,
        is_visible
      `
    )
    .eq(
      "product_code",
      "front2"
    )
    .maybeSingle();

  if (error) {
    console.error(
      "Front2 product load error:",
      error
    );
  }

  const product =
    data as ProductRow | null;

  /*
   * 상품이 없거나 판매중지가 된 경우
   */
  if (
    !product ||
    !product.is_visible
  ) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Header />

        <section className="mx-auto max-w-3xl px-6 py-24 text-center">
          <p className="font-semibold text-blue-600">
            사장님찬스
          </p>

          <h1 className="mt-3 text-3xl font-bold text-gray-900">
            현재 판매하지 않는 상품입니다.
          </h1>

          <p className="mt-4 text-gray-500">
            다른 카드단말기 상품을 확인해주세요.
          </p>

          <a
            href="/card-terminal"
            className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-bold text-white"
          >
            카드단말기 보러가기
          </a>
        </section>

        <Footer />
      </main>
    );
  }

  /*
   * ================================
   * 기존 상세 이미지
   * ================================
   */
  const details = [
    "/images/01.gif",
    "/images/02.gif",

    ...Array.from(
      { length: 26 },
      (_, i) =>
        `/images/${String(
          i + 3
        ).padStart(
          2,
          "0"
        )}.png`
    ),
  ];

  /*
   * DB 대표이미지가 없을 경우
   * 기존 이미지 사용
   */
  const heroImage =
    product.thumbnail_url ||
    "/images/front2.png";

  /*
   * DB 설명이 없을 경우
   * 기존 설명 사용
   */
  const description =
    product.short_description ||
    "POS와 연동하여 사용하는 매장용 카드결제 단말기입니다.";

  return (
    <main className="bg-white">
      <Header />

      {/* =========================
          상품 이미지 + 상품 정보
      ========================= */}
      <ProductHero
        title={product.name}
        description={description}
        image={heroImage}
        imageAlt={`${product.name} 카드단말기`}
        price={`${Number(
          product.price
        ).toLocaleString()}원`}
        checkoutUrl="/checkout/front2"
        features={[
          "토스 프론트2 무료 제공",
          "POS 연동 가능",
          "월 사용료 없음",
          "카페·음식점·매장 추천",
        ]}
        metaProductId={
          product.product_code
        }
        metaProductName={
          product.name
        }
        metaValue={
          Number(
            product.price
          )
        }
      />

      {/* =========================
          상단 리뷰 요약
      ========================= */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-5">
          <ReviewSummary
            productCode={
              product.product_code
            }
            href="#reviews"
            naverReviewCount={
              product.naver_review_count
            }
            naverReviewUrl={
              product.naver_review_url ||
              undefined
            }
          />
        </div>
      </section>

      <BuyerGuide title="토스단말기 프론트2 구매·설치 전 확인하세요" items={[["토스단말기는 어떤 매장에 맞나요?","포스에서 주문 금액을 보내고 손님이 카드·간편결제를 하는 카페, 식당, 소매점에 적합한 매장 결제기입니다. 손님용 프론트2와 토스포스 운영 기기, 영수증 프린터의 역할은 다릅니다."],["프린터와 터미널이 꼭 필요한가요?","종이 영수증이 필요하면 프린터 구성을, 직원이 직접 결제를 조작하거나 별도 기기가 필요하면 터미널2 구성을 비교하세요. 기존 포스와의 연결 가능 여부는 모델과 운영 환경에 따라 달라집니다."],["무료 단말기 신청과 설치는 어떻게 진행되나요?","사장님찬스에서 매장 업종과 기존 포스 환경을 확인하고 제공 조건, 카드가맹, 배송 및 설치 방법을 안내드립니다. 기기 무료 제공은 적용되는 프로모션 조건을 주문 전에 확인하세요."]]} links={[["/front2-printer","프론트2 + 영수증 프린터"],["/front2-terminal2","프론트2 + 터미널2"],["tel:01079083099","토스단말기 상담 010-7908-3099"]]} />

      <ContactBanner />

      {/* =========================
          상세페이지 상단 이미지
      ========================= */}
      <section className="mx-auto max-w-5xl">
        <Image
          src="/images/SCTOP.png"
          alt={`${product.name} 상품 안내`}
          width={1200}
          height={1200}
          className="h-auto w-full"
          priority
        />
      </section>

      {/* =========================
          상품 상세 이미지
      ========================= */}
      <section className="mx-auto max-w-5xl pb-24">
        {details.map(
          (src, index) => (
            <Image
              key={src}
              src={src}
              alt={`${product.name} 상세 ${
                index + 1
              }`}
              width={1200}
              height={2000}
              className="h-auto w-full"
              unoptimized={
                src.endsWith(
                  ".gif"
                )
              }
            />
          )
        )}
      </section>

      {/* =========================
          구매 고객 리뷰
      ========================= */}
      <ReviewSection
        productCode={
          product.product_code
        }
        reviewPage={
          reviewPage
        }
        naverReviewUrl={
          product.naver_review_url ||
          undefined
        }
      />

      <Footer />
    </main>
  );
}
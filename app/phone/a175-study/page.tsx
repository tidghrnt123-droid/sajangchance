import type { Metadata } from "next";
import Image from "next/image";

import Header from "@/components/Header";
import BuyerGuide from "@/components/BuyerGuide";
import Footer from "@/components/Footer";
import ReviewSection from "@/components/ReviewSection";
import ReviewSummary from "@/components/ReviewSummary";
import MetaViewContent from "@/components/MetaViewContent";
import MetaCheckoutButton from "@/components/MetaCheckoutButton";
import MetaLeadLink from "@/components/MetaLeadLink";
import { productShareMetadata } from "@/lib/product-share-metadata";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export const dynamic = "force-dynamic";

const title = "초등학생·중학생 공부폰 갤럭시 A175 | 사장님찬스";
const description =
  "갤럭시 A175 공부폰 추천 및 구매 안내. 초등학생·중학생 학생용 휴대폰, 앱·데이터 사용 관리와 개통 조건을 확인하세요.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://www.sajangchance.com/phone/a175-study",
  },
  ...productShareMetadata(title, description, "/phone/a175-study"),
};

type A175StudyPageProps = {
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
  badge: string | null;
  naver_review_count: number;
  naver_review_url: string | null;
  is_visible: boolean;
};

export default async function A175StudyPage({
  searchParams,
}: A175StudyPageProps) {
  const params = await searchParams;

  const reviewPage = Math.max(
    1,
    Number(params.reviewPage ?? "1") || 1
  );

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
        badge,
        naver_review_count,
        naver_review_url,
        is_visible
      `
    )
    .eq("product_code", "a175-study")
    .maybeSingle();

  if (error) {
    console.error(
      "A175 study product load error:",
      error
    );
  }

  const product =
    data as ProductRow | null;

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
            다른 휴대폰 상품을 확인해주세요.
          </p>

          <a
            href="/phone"
            className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-bold text-white"
          >
            휴대폰 보러가기
          </a>
        </section>

        <Footer />
      </main>
    );
  }

  const detailImages = Array.from(
    { length: 17 },
    (_, i) =>
      `/images/study-detail-${String(
        i + 1
      ).padStart(2, "0")}.png`
  );

  const kakaoUrl =
    "https://pf.kakao.com/_xcxhFen/chat";

  const heroImage =
    product.thumbnail_url ||
    "/images/phone-a175-study.png";

  const description =
    product.short_description ||
    "공부에 필요한 기능은 남기고 불필요한 기능은 줄인 학생용 스마트폰입니다.";

  const price =
    Number(product.price);

  const priceText =
    `${price.toLocaleString()}원`;

  return (
    <main className="min-h-screen bg-white">
      <Header />

      {/* Meta - 공부폰 상세페이지 조회 */}
      <MetaViewContent
        productId={
          product.product_code
        }
        productName={
          product.name
        }
        value={price}
      />

      {/* 상품 상단 영역 */}
      <section className="border-b bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 lg:grid-cols-2 lg:items-center lg:py-16">
          {/* 대표 이미지 */}
          <div className="relative aspect-square overflow-hidden rounded-3xl bg-gray-100">
            <Image
              src={heroImage}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* 상품 정보 */}
          <div>
            <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-700">
              {product.badge ||
                "공부폰"}
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
              {product.name}
            </h1>

            <p className="mt-4 text-base leading-7 text-gray-600 md:text-lg">
              {description}
            </p>

            {/* 리뷰 요약 */}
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

            {/* 판매가 */}
            <div className="mt-8 border-y border-gray-200 py-6">
              <p className="text-sm font-medium text-gray-500">
                판매가
              </p>

              <div className="mt-1 flex items-end justify-between gap-4">
                <p className="text-4xl font-bold text-gray-900">
                  {priceText}
                </p>

                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-600">
                  온라인 판매가
                </span>
              </div>
            </div>

            {/* 상품 특징 */}
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="font-bold text-gray-900">
                  공부폰
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-500">
                  자녀의 스마트폰 사용을 편리하게 관리
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="font-bold text-gray-900">
                  갤럭시 A175
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-500">
                  실용적인 삼성 갤럭시 스마트폰
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="font-bold text-gray-900">
                  안전한 사용관리
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-500">
                  앱과 데이터 사용을 보호자가 관리
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="font-bold text-gray-900">
                  전문 상담
                </p>

                <p className="mt-1 text-sm leading-6 text-gray-500">
                  구매와 개통 관련 상담 가능
                </p>
              </div>
            </div>

            {/* 구매 영역 */}
            <div className="mt-8">
              <div className="grid gap-3 sm:grid-cols-2">
                <MetaCheckoutButton
                  productId={
                    product.product_code
                  }
                  productName={
                    product.name
                  }
                  value={price}
                >
                  {priceText} 구매하기
                </MetaCheckoutButton>

                <MetaLeadLink
                  href={kakaoUrl}
                  productId={
                    product.product_code
                  }
                  productName={
                    product.name
                  }
                  leadType="kakao_chat"
                  className="flex items-center justify-center rounded-2xl bg-yellow-400 px-6 py-4 text-base font-bold text-black transition hover:bg-yellow-500"
                >
                  카카오톡 상담
                </MetaLeadLink>
              </div>
            </div>

            <p className="mt-4 text-sm leading-6 text-gray-400">
              상품 및 개통 관련 자세한 내용은 상세페이지 또는 상담을
              통해 확인하실 수 있습니다.
            </p>
          </div>
        </div>
      </section>

      <BuyerGuide title="초등학생·중학생 공부폰 선택 가이드" items={[["공부폰과 키즈폰은 어떻게 다르나요?","공부폰은 학습·연락 중심으로 스마트폰 사용 습관을 관리하려는 학생에게 적합합니다. 초등학생 첫 폰으로 위치 확인, 통화 등 자녀 케어를 우선한다면 키즈폰도 비교하세요."],["게임이나 영상 앱을 제한할 수 있나요?","이 상품은 갤럭시 A175 기반으로 보호자가 앱 및 데이터 사용을 관리하는 공부폰입니다. 설치된 관리 서비스와 설정에 따라 허용 앱 및 기능이 달라질 수 있으므로 자녀에게 필요한 학습 앱, 통화와 문자 사용 여부를 먼저 확인하세요."],["구매 전 어떤 조건을 확인해야 하나요?","학생 나이, 현재 사용 통신사, 새 번호 또는 기존 번호 유지 여부, 필요한 앱을 알려주시면 개통 조건과 월 통신비를 확인해 드립니다. 온라인 상품 안내가와 통신사 단말기 지원·요금 조건은 별도로 확인하세요."]]} links={[["/kids-phone","초등학생 키즈폰 비교"],["tel:01081413099","공부폰 상담 010-8141-3099"]]} />

      {/* 사전승낙서 + 상세페이지 */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl">
          <div className="flex justify-center bg-white py-8 md:py-12">
            <Image
              src="/images/사전승낙서.png"
              alt="이동통신서비스 판매점 사전승낙서"
              width={636}
              height={900}
              sizes="(max-width: 768px) 100vw, 636px"
              className="block h-auto w-full max-w-[636px]"
              priority
            />
          </div>

          {detailImages.map(
            (src, index) => (
              <Image
                key={src}
                src={src}
                alt={`${product.name} 상세정보 ${
                  index + 1
                }`}
                width={1000}
                height={1500}
                sizes="(max-width: 1024px) 100vw, 1000px"
                className="block h-auto w-full"
              />
            )
          )}
        </div>
      </section>

      {/* 구매 고객 리뷰 */}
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

      {/* 하단 상담 영역 */}
      <section className="border-t bg-gray-50">
        <div className="mx-auto max-w-5xl px-5 py-12 text-center md:py-16">
          <p className="text-sm font-bold text-blue-600">
            {product.name}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">
            구매 전 궁금한 점이 있으신가요?
          </h2>

          <p className="mt-3 text-sm leading-6 text-gray-500">
            상품과 개통 관련 내용은 카카오톡을 통해 상담받으실 수 있습니다.
          </p>

          <MetaLeadLink
            href={kakaoUrl}
            productId={
              product.product_code
            }
            productName={
              product.name
            }
            leadType="kakao_chat"
            className="mx-auto mt-7 block max-w-sm rounded-2xl bg-yellow-400 px-6 py-4 font-bold text-black transition hover:bg-yellow-500"
          >
            카카오톡 상담
          </MetaLeadLink>
        </div>
      </section>

      <Footer />
    </main>
  );
}

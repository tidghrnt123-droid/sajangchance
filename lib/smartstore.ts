const STORE = "https://smartstore.naver.com/ho__";
export const SMARTSTORE_HOME = STORE;
const PHONE_CATEGORY = STORE + "/category/5dbb993ce135463aa24891cc7d556fe1?cp=1";
const PRODUCT_IDS: Record<string, string> = {
  front2: "12539725990",
  "front2-printer": "12617688944",
  "front2-terminal2": "12553296407",
  wireless: "12940013683",
  "wireless-rental": "13737030827",
  a175: "12798775914",
  "a175-study": "13331682072",
  m140: "12305235843",
  "aroot-a1": "13718447823",
  "kids-watch-phone": "13792407790",
  "kt-sanrio-a18": "13971127598",
  "lgu-moono3": "12978616625",
  "skt-zem-charmander": "13969218488",
};

export function smartStoreProduct(code: string): string | undefined {
  if (!Object.hasOwn(PRODUCT_IDS, code)) return undefined;
  return STORE + "/products/" + PRODUCT_IDS[code];
}

export function smartStoreDestination(code: string): string {
  if (code === "front2-printer" || code === "front2-terminal2") {
    return STORE + "/products/" + PRODUCT_IDS.front2;
  }

  return smartStoreProduct(code) ?? (code === "ikko" ? PHONE_CATEGORY : SMARTSTORE_HOME);
}

export function smartStoreButtonText(code: string): string {
  return smartStoreProduct(code) ? "스마트스토어에서 주문하기" : "스마트스토어 상품 둘러보기";
}

// Public review totals checked for these exact SmartStore listing IDs on 2026-12-24.
export const SMARTSTORE_REVIEW_CHECK_DATE = "2026-12-24";
const STORE_REVIEW_COUNTS: Readonly<Record<string, number>> = {
  "12539725990": 46,
  "12617688944": 6,
  "12553296407": 3,
  "12940013683": 51,
  "13737030827": 48,
  "12798775914": 7,
  "13331682072": 84,
  "12305235843": 1,
};
const STORE_REVIEW_RATINGS: Readonly<Record<string, { rating: number; count: number; checkedOn: string }>> = {
  "13792407790": { rating: 5.0, count: 14, checkedOn: "2026-12-25" },
};

export function smartStoreReviewRating(code: string) {
  return smartStoreProduct(code) ? STORE_REVIEW_RATINGS[PRODUCT_IDS[code]] : undefined;
}

export function smartStoreReviewLabel(code: string): string {
  const rated = smartStoreReviewRating(code);
  if (rated) {
    return `스마트스토어 ★ ${rated.rating.toFixed(1)} · 리뷰 ${rated.count.toLocaleString("ko-KR")}개`;
  }

  const count = smartStoreProduct(code) ? STORE_REVIEW_COUNTS[PRODUCT_IDS[code]] : undefined;
  return count === undefined ? "스마트스토어 리뷰 보기" : `스마트스토어 리뷰 ${count.toLocaleString("ko-KR")}개`;
}

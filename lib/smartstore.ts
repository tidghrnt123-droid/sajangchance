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
  "skt-zem-charmander": "13969218488",
};

export function smartStoreProduct(code: string): string | undefined {
  if (!Object.hasOwn(PRODUCT_IDS, code)) return undefined;
  return STORE + "/products/" + PRODUCT_IDS[code];
}

export function smartStoreDestination(code: string): string {
  return smartStoreProduct(code) ?? (code === "ikko" ? PHONE_CATEGORY : SMARTSTORE_HOME);
}

export function smartStoreButtonText(code: string): string {
  return smartStoreProduct(code) ? "스마트스토어에서 주문하기" : "스마트스토어 상품 둘러보기";
}

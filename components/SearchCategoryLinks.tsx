export default function SearchCategoryLinks() {
  const items = [
  {
    "href": "/front2",
    "name": "토스단말기",
    "desc": "토스 프론트2와 포스 연동, 영수증 프린터 구성 비교"
  },
  {
    "href": "/phone/a175-study",
    "name": "공부폰",
    "desc": "갤럭시 A175 학생용 공부폰과 보호자 사용 관리"
  },
  {
    "href": "/kids-phone",
    "name": "키즈폰",
    "desc": "SKT 파이리폰·KT 산리오폰·LG U+ 무너폰3·우들 워치폰 비교"
  },
  {
    "href": "/corporate-phone",
    "name": "SKT 법인폰",
    "desc": "법인 명의 업무폰 1대부터 개통과 직원별 요금제 상담"
  },
  {
    "href": "/wireless-rental",
    "name": "무선 카드단말기 대여",
    "desc": "LC-D300 행사·팝업·플리마켓 단기 대여와 카드가맹 안내"
  }
];
  return (
    <section aria-labelledby="service-directory" className="border-y border-slate-200 bg-slate-50 py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="service-directory" className="text-2xl font-black text-slate-900 md:text-3xl">필요한 상품과 서비스 바로 찾기</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">사장님찬스의 상품별 요금·개통·설치·대여 안내를 확인하세요.</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {items.map(({href,name,desc}) => <a key={href} href={href} className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-blue-500 hover:shadow-sm">
            <h3 className="font-bold text-blue-700">{name} →</h3><p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
          </a>)}
        </div>
      </div>
    </section>
  );
}

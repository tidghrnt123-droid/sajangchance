import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BuyerGuide from "@/components/BuyerGuide";
import { charmPhone } from "@/lib/charm-phone";
import { ktSanrio } from "@/lib/kt-sanrio";
import { lguMoono3 } from "@/lib/lgu-moono3";

const title = "초등학생 키즈폰 추천·비교 | SKT·KT·LG U+ | 사장님찬스";
const description = "초등학생 첫 휴대폰을 찾는 부모님을 위한 SKT 파이리폰, KT 산리오폰, LG U+ 무너폰3, 우들 워치폰 비교와 신규가입 상담.";
const url = "https://www.sajangchance.com/kids-phone";
export const metadata: Metadata = { title, description, alternates: {canonical:url}, openGraph:{title,description,url,siteName:"사장님찬스",locale:"ko_KR",type:"website"} };
const items = [
 {name:charmPhone.name,desc:charmPhone.short_description,href:charmPhone.detail_path},
 {name:ktSanrio.name,desc:ktSanrio.short_description,href:ktSanrio.detail_path},
 {name:lguMoono3.name,desc:lguMoono3.short_description,href:lguMoono3.detail_path},
 {name:"우들 워치 키즈폰",desc:"스마트폰이 아직 이른 아이의 통화와 위치 확인을 고려한 손목형 키즈폰.",href:"/phone/kids-watch-phone"},
];
export default function KidsPhonePage(){
 return <main className="min-h-screen bg-slate-50"><Header/>
 <section className="mx-auto max-w-6xl px-5 py-10 md:py-16"><p className="font-bold text-blue-700">사장님찬스 키즈폰</p>
 <h1 className="mt-3 text-3xl font-black text-slate-900 md:text-5xl">초등학생 키즈폰 추천 및 통신사별 비교</h1>
 <p className="mt-4 max-w-3xl leading-7 text-slate-700">학교·학원 연락, 위치 확인, 스마트폰 사용 관리 중 무엇이 가장 필요한지 먼저 생각해 보세요. SKT·KT·LG U+ 키즈폰과 워치폰의 구매 조건을 한 곳에서 확인할 수 있습니다.</p>
 <div className="mt-7 grid gap-4 sm:grid-cols-2">{items.map(({name,desc,href})=><article className="rounded-2xl border border-slate-200 bg-white p-6" key={href}><h2 className="text-xl font-bold text-slate-900">{name}</h2><p className="mt-2 leading-7 text-slate-700">{desc}</p><a className="mt-4 inline-block font-bold text-blue-700 underline" href={href}>상품 및 가입조건 보기 →</a></article>)}</div>
 </section><BuyerGuide title="키즈폰 구매 전 확인할 세 가지" items={[
 ["워치폰과 스마트폰 중 무엇이 좋나요?","연락과 위치 확인을 우선하는 경우 손목형을, 학습이나 자녀 보호 앱 등 스마트폰 기능을 원하면 키즈 스마트폰을 비교하세요."],
 ["부모와 자녀가 같은 통신사를 써야 하나요?","부모용 관리 앱 호환 여부와 가족결합 할인 조건은 별개입니다. 부모 휴대폰 모델과 운영체제, 자녀 회선의 신규가입 조건을 상품별로 확인하세요."],
 ["기기값만 보면 되나요?","단말기 지원금, 월 통신비, 약정 및 부가서비스 등 실제 가입 조건을 함께 확인해야 합니다. 상품별 상세페이지에서 비교하고 상담을 통해 정확한 조건을 확인하세요."]
 ]} links={[["/phone/a175-study","공부폰과 비교"],["tel:01081413099","키즈폰 상담 010-8141-3099"],["/phone","전체 휴대폰 상품"]]}/><Footer/></main>
}

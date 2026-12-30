export default function BuyerGuide({title,items,links=[]}: {title:string;items:readonly (readonly [string,string])[];links?:readonly (readonly [string,string])[]}) {
  return (
    <section className="mx-auto max-w-6xl px-5 py-10 md:py-14">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 md:p-9">
        <h2 className="text-2xl font-black text-slate-900 md:text-3xl">{title}</h2>
        <div className="mt-5 divide-y divide-slate-200">
          {items.map(([question,answer]) => <article key={question} className="py-4">
            <h3 className="font-bold text-slate-900">{question}</h3><p className="mt-2 leading-7 text-slate-700">{answer}</p>
          </article>)}
        </div>
        {links.length > 0 && <div className="mt-4 flex flex-wrap gap-3">{links.map(([href,label]) => <a key={href} href={href} className="rounded-xl border border-blue-200 px-4 py-2 text-sm font-bold text-blue-700 hover:bg-blue-50">{label} →</a>)}</div>}
      </div>
    </section>
  );
}

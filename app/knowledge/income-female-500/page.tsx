import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-04 確認）。
// ・未婚女性・未婚男性・女性全体の有業者数と、所得（主な仕事からの年間収入・収益）階級別の人数（年齢5歳階級別、従業上の地位「総数」と「うち正規の職員・従業員」）：
//   総務省「令和4年就業構造基本調査」全国結果 第40表「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」
//   （e-Stat statInfId=000040077301、xlsx を取得して「教育＝総数」列を集計。2023-07-21公開）。年収500万円以上＝「500～599万円」以上の階級の合計。割合・合計は当サイト算出
// ・未婚女性の人口（15歳以上・有業者と無業者の合計、年齢5歳階級別）：同 地域結果 第1-1表「男女、配偶関係、就業状態・仕事の主従、年齢別人口（15歳以上人口）」の全国行
//   （e-Stat statInfId=000040077221、xlsx。未婚の有業者数は第40表と一致することを確認）。人口に対する割合は当サイト算出
// ・女性の給与階級別の給与所得者数・構成比（令和3・5〜7年分）、男女別の平均給与（女性342万円・男性597万円）、正社員（正職員）の女性の平均給与444万円、
//   年齢階層別の平均給与（第10表その3「合計」行）：国税庁「令和7年分 民間給与実態統計調査」（2025_001.pdf の結果の概要 第16表・第8表・本文、統計表 2025_10.xlsx。2026-12-28 確認。令和6年分から更新）。500万円超の合計・割合は当サイト算出
// ・女性の入会資格・収入証明の扱い：リングベル「よくある質問」、婚活サロン marriage pro「入会の流れ」、エン婚活エージェント「よくある質問」（Q17・Q26）、ムスベル「よくある質問」
//   （いずれも2026-12-04に公式サイトを curl で取得して確認）
// ・IBJ会員の男女別の年収（2026年9月時点）：IBJ「数字でIBJチェック！」（2026-12-04確認）。階級は「〜399万円」「〜599万円」で500万円の境目がない
// ・民間の費用：当サイト /knowledge/cost/ の実査値（22社の1年総額125,400円〜807,400円・中央値399,200円）
// ・確認できなかったこと：年収と結婚のしやすさ（成婚率・婚姻率）の関係を女性について示す官公庁統計／IBJの年収データの集計対象（年収を登録していない会員の扱い）／
//   年収500万円以上の女性会員の人数を公表している相談所。いずれも本文に「確認できませんでした」と記載

const ESS_T40_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040077301";
const ESS_B1_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040077221";
const NTA_URL = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm";
const NTA_PDF_URL = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf";
const NTA_T10 = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_10.xlsx";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const MPRO_FLOW_URL = "https://prop-p.com/flow/";
const EN_FAQ_URL = "https://en-konkatsu.com/faq/";
const MUSBELL_FAQ_URL = "https://www.musbell.co.jp/faq/";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 令和4年就業構造基本調査 第40表（有業者・全国）と 第1-1表（15歳以上人口・全国）
// worker=未婚女性の有業者、o500=うち所得500万円以上、o400=うち400万円以上、pop=未婚女性の人口（有業者＋無業者）
// sWorker/sO500=未婚女性のうち正規の職員・従業員、mWorker/mO500=未婚男性の有業者、allWorker/allO500=女性有業者全体（配偶関係計）
const rows = [
  { age: "25〜29歳", worker: 1848300, o500: 90900, o400: 328600, pop: 2096100, sWorker: 1370600, sO500: 86000, mWorker: 2200100, mO500: 258700, allWorker: 2636800, allO500: 136100 },
  { age: "30〜34歳", worker: 1063700, o500: 111900, o400: 242600, pop: 1225300, sWorker: 697100, sO500: 104800, mWorker: 1447600, mO500: 292800, allWorker: 2540000, allO500: 265900 },
  { age: "35〜39歳", worker: 818200, o500: 108200, o400: 203100, pop: 966000, sWorker: 499100, sO500: 100200, mWorker: 1185400, mO500: 277000, allWorker: 2788100, allO500: 301300 },
  { age: "40〜44歳", worker: 702800, o500: 115600, o400: 199800, pop: 838900, sWorker: 431300, sO500: 109100, mWorker: 1040700, mO500: 249800, allWorker: 3138400, allO500: 388500 },
  { age: "45〜49歳", worker: 718400, o500: 137500, o400: 222600, pop: 867100, sWorker: 437800, sO500: 128900, mWorker: 1117600, mO500: 305500, allWorker: 3792900, allO500: 514700 },
];

// 令和7年分 民間給与実態統計調査 第16表（女性・1年を通じて勤務した給与所得者、千人）
const ntaFemale = [
  { cls: "300万円超 400万円以下", n: 4036, p: "18.1" },
  { cls: "400万円超 500万円以下", n: 3051, p: "13.7" },
  { cls: "500万円超 600万円以下", n: 1871, p: "8.4" },
  { cls: "600万円超 700万円以下", n: 936, p: "4.2" },
  { cls: "700万円超 800万円以下", n: 537, p: "2.4" },
  { cls: "800万円超 1,000万円以下", n: 468, p: "2.1" },
  { cls: "1,000万円超", n: 398, p: "1.8" },
];
const NTA_FEMALE_TOTAL = 22294;
const NTA_FEMALE_OVER500 = 4210; // 500万円超の合計（千人）
const ntaTrend = [
  { year: "令和3年分（2021年）", over: 2828, total: 21541 },
  { year: "令和5年分（2023年）", over: 3286, total: 21887 },
  { year: "令和6年分（2024年）", over: 3911, total: 22116 },
  { year: "令和7年分（2025年）", over: NTA_FEMALE_OVER500, total: NTA_FEMALE_TOTAL },
];
// 第10表その3 年齢階層別の平均給与（千円）
const ntaByAge = [
  { age: "25〜29歳", f: 3827, m: 4596 },
  { age: "30〜34歳", f: 3756, m: 5287 },
  { age: "35〜39歳", f: 3623, m: 5977 },
  { age: "40〜44歳", f: 3701, m: 6478 },
  { age: "45〜49歳", f: 3770, m: 6826 },
];

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);
const man = (sen: number) => (sen / 10).toFixed(1);

export const metadata: Metadata = {
  title: "年収500万円以上の女性と結婚｜働く未婚女性の該当割合は30代前半10.5%・30代後半13.2%",
  description:
    "総務省「令和4年就業構造基本調査」から当サイトが算出した、年収500万円以上の未婚女性の割合は、働く未婚女性のうち30代前半10.5%・30代後半13.2%・40代前半16.4%でした。国税庁の女性の給与分布と、結婚相談所での女性の年収の扱いもあわせて整理しています。",
  alternates: { canonical: "/knowledge/income-female-500/" },
};

const faqs = [
  {
    q: "年収500万円以上の未婚女性はどのくらいいますか？",
    a: "総務省「令和4年就業構造基本調査」から当サイトが算出した値では、仕事をしている未婚女性のうち主な仕事からの年収が500万円以上の人は、25〜29歳4.9%、30〜34歳10.5%、35〜39歳13.2%、40〜44歳16.4%、45〜49歳19.1%でした。25〜49歳の合計では約56万4千人で、働く未婚女性の11.0%、仕事をしていない人を含む未婚女性全体の9.4%にあたります。2022年10月時点の標本調査にもとづく推計値のため、目安としてご覧ください。",
  },
  {
    q: "年収500万円の女性は結婚していない人が多いのですか？",
    a: "同じ調査で、働いている女性のうち年収500万円以上の人の割合を未婚とそれ以外（配偶者あり・死別・離別）で比べると、30〜34歳はほぼ同じ（10.5%と10.4%）で、35〜39歳は未婚13.2%・それ以外9.8%、40〜44歳は未婚16.4%・それ以外11.2%でした（当サイト算出）。30代後半以降は未婚の女性のほうが500万円以上の割合が高い傾向がありますが、1時点の集計のため、年収が高いと結婚しにくいといった因果関係を示すものではありません。",
  },
  {
    q: "女性の平均年収はいくらですか？",
    a: "国税庁「令和7年分 民間給与実態統計調査」では、1年を通じて勤務した女性の給与所得者の平均給与は342万円（男性は597万円）で、正社員（正職員）の女性に限ると444万円でした。年齢階層別では25〜29歳が382.7万円でもっとも高く、30代・40代も360万〜380万円程度で推移しています。年収が500万円を超える女性は給与所得者の18.9%でした（当サイト算出）。",
  },
  {
    q: "結婚相談所に女性の年収条件はありますか？",
    a: "当サイトが2026年12月4日に公式サイトで確認した範囲では、リングベル（男性は年収500万円以上）とエン婚活エージェント（男性は安定した収入があること）は、年収や収入の条件を男性にだけ設けていました。この2社と婚活サロン marriage pro では、女性の収入証明書は年収を公開する場合や仕事をしている場合に提出するものとされています。ムスベルは入会資格を20歳以上の独身の方としており、性別による年収の条件は記載されていませんでした。すべての相談所を確認したものではないため、入会前に各社へご確認ください。",
  },
  {
    q: "結婚相談所で年収500万円以上の女性を探すことはできますか？",
    a: "IBJのプロフィールでは、年収はお相手の検索条件になる項目であるとリングベルが公式サイトで説明しています。ただし、当サイトが確認したリングベルと婚活サロン marriage pro では女性の年収公開は任意で、年収を登録していない女性は年収で絞り込んだ検索では見つからない可能性があります。年収500万円以上の女性会員の人数を公表している相談所は確認できませんでした。無料相談で、希望する年齢・年収で絞り込んだ人数を確認することをおすすめします。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "年収500万円以上の女性と結婚するには｜未婚女性の年齢別の該当割合と、結婚相談所での女性の年収の扱い",
  description: "総務省「令和4年就業構造基本調査」から年収500万円以上の未婚女性の人数と割合を年齢別に算出し、国税庁「民間給与実態統計調査」の女性の給与分布、結婚相談所での女性の年収の扱いとあわせて整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-04",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/income-female-500/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "年収500万円以上の女性と結婚", item: "https://mu-su-bi-ba.com/knowledge/income-female-500/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeIncomeFemale500() {
  const sumWorker = rows.reduce((s, r) => s + r.worker, 0);
  const sumO500 = rows.reduce((s, r) => s + r.o500, 0);
  const sumPop = rows.reduce((s, r) => s + r.pop, 0);
  const [r25, r30, r35, r40, r45] = rows;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "年収500万円以上の女性と結婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          年収500万円以上の女性と結婚するには｜未婚女性の年齢別の該当割合と、結婚相談所での女性の年収の扱い
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月28日（国税庁の民間給与実態統計調査を令和7年分に更新。就業構造基本調査は2026年12月4日に e-Stat の統計表を取得して当サイトが集計し、相談所の入会資格は同日に各社の公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結論：働く未婚女性のうち年収500万円以上は、30代前半で約10人に1人です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>総務省「令和4年就業構造基本調査」から当サイトが算出した、<strong>仕事をしている未婚女性のうち主な仕事からの年収が500万円以上の人の割合は、25〜29歳{pct(r25.o500, r25.worker)}%・30〜34歳{pct(r30.o500, r30.worker)}%・35〜39歳{pct(r35.o500, r35.worker)}%・40〜44歳{pct(r40.o500, r40.worker)}%</strong>でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>25〜49歳の合計では<strong>約{fmt(Math.round(sumO500 / 1000) / 10)}万人</strong>で、働く未婚女性の{pct(sumO500, sumWorker)}%、仕事をしていない人を含む未婚女性全体の{pct(sumO500, sumPop)}%にあたります（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>同じ年齢の未婚男性では、500万円以上の割合は30〜34歳{pct(r30.mO500, r30.mWorker)}%・35〜39歳{pct(r35.mO500, r35.mWorker)}%で、<strong>未婚女性はおおむね未婚男性の半分程度</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが確認した結婚相談所では、<strong>年収や収入の条件があっても対象は男性だけで、女性に年収の条件を設けている相談所はありませんでした</strong>。年収500万円以上の女性を希望する場合は、年収を公開している女性会員が何人いるかを無料相談で確認することをおすすめします。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢別：年収500万円以上の未婚女性の人数と割合（2022年）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            就業構造基本調査の第40表から、未婚女性の有業者（仕事をしている人）を所得階級別に集計しました。「年収」は表の区分名どおり<strong>主な仕事からの年間収入・収益</strong>で、副業の収入や資産収入は含みません。「有業者に占める割合」と「未婚女性全体に占める割合」は、当サイトが算出した値です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>未婚女性の有業者</th><th className={th}>うち500万円以上</th><th className={th}>有業者に占める割合</th><th className={th}>未婚女性全体に占める割合</th><th className={th}>（参考）400万円以上</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={td}>{r.age}</td><td className={td}>{fmt(r.worker)}人</td><td className={td}>{fmt(r.o500)}人</td>
                    <td className={`${td} font-medium`}>{pct(r.o500, r.worker)}%</td><td className={td}>{pct(r.o500, r.pop)}%</td><td className={td}>{pct(r.o400, r.worker)}%</td>
                  </tr>
                ))}
                <tr className="border-t border-[#E5DCCF] font-medium"><td className={td}>25〜49歳 計</td><td className={td}>{fmt(sumWorker)}人</td><td className={td}>{fmt(sumO500)}人</td><td className={td}>{pct(sumO500, sumWorker)}%</td><td className={td}>{pct(sumO500, sumPop)}%</td><td className={td}>―</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>年齢が上がるほど500万円以上の割合は高くなり、25〜29歳の{pct(r25.o500, r25.worker)}%に対して45〜49歳は{pct(r45.o500, r45.worker)}%でした。一方、未婚女性の人数は年齢が上がるほど少なくなるため、500万円以上の人数は30〜34歳から45〜49歳まで各年齢層とも約11万〜14万人で、大きな差はありません。</p>
            <p>「未婚女性全体に占める割合」は、仕事をしていない未婚女性（学生などを含む）も分母に含めた値です。結婚相手の候補として未婚女性全体を考える場合はこちらが目安になり、30〜34歳では{pct(r30.o500, r30.pop)}%（約11人に1人）でした。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：総務省「令和4年就業構造基本調査」全国結果 <a href={ESS_T40_URL} {...ext}>第40表 男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）</a>、地域結果 <a href={ESS_B1_URL} {...ext}>第1-1表 男女、配偶関係、就業状態・仕事の主従、年齢別人口（15歳以上人口）</a>（e-Stat。2026年12月4日に Excel を取得して確認）。調査時点は2022年10月1日です。標本調査にもとづく推計値で、所得が不詳の人は500万円以上に含めず、割合の分母（有業者数）には含めています。<Link href="/knowledge/income-male-400/" className="underline">年収400万円の男性のページ</Link>は所得不詳を除いて割合を算出しているため、同じ年齢の未婚男性の値が0.5ポイント前後異なります。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">正社員の未婚女性と、未婚男性との比較</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            同じ第40表から、未婚女性のうち「正規の職員・従業員」に限った割合と、同じ年齢の未婚男性（有業者）の割合を並べました。いずれも当サイトが算出した値です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>未婚女性（有業者全体）</th><th className={th}>未婚女性（正規の職員・従業員）</th><th className={th}>未婚男性（有業者全体）</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={td}>{r.age}</td><td className={td}>{pct(r.o500, r.worker)}%</td><td className={`${td} font-medium`}>{pct(r.sO500, r.sWorker)}%（{fmt(r.sO500)}人／{fmt(r.sWorker)}人）</td><td className={td}>{pct(r.mO500, r.mWorker)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>正社員の未婚女性に限ると、500万円以上の割合は35〜39歳で{pct(r35.sO500, r35.sWorker)}%（約5人に1人）、40〜44歳で{pct(r40.sO500, r40.sWorker)}%（約4人に1人）になります。年収500万円以上の未婚女性のうち、正規の職員・従業員が占める割合は各年齢層とも93〜95%です（当サイト算出）。</p>
            <p>未婚男性と比べると、どの年齢層でも未婚女性の割合は男性の4〜7割程度でした。年収500万円以上という条件は、男性に対して設定する場合よりも、女性に対して設定する場合のほうが候補を大きく絞り込む条件になるといえます。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：総務省「令和4年就業構造基本調査」全国結果 <a href={ESS_T40_URL} {...ext}>第40表</a>（e-Stat。2026年12月4日確認）。「正規の職員・従業員」は勤め先での呼称による区分です。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">未婚の女性とそれ以外の女性で、500万円以上の割合は違うか</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            「年収の高い女性は結婚していない人が多いのか」という疑問に対して、同じ表で、働いている女性のうち年収500万円以上の人の割合を、未婚とそれ以外（配偶者あり・死別・離別の合計）に分けて比べました。それ以外の値は、女性の有業者全体から未婚の有業者を差し引いて当サイトが算出しています。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>未婚</th><th className={th}>未婚以外（配偶者あり・死別・離別）</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={td}>{r.age}</td><td className={td}>{pct(r.o500, r.worker)}%</td><td className={td}>{pct(r.allO500 - r.o500, r.allWorker - r.worker)}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            25〜29歳は未婚のほうがやや低く、30〜34歳はほぼ同じで、35歳以上では未婚の女性のほうが500万円以上の割合が高くなっています（40〜44歳で{pct(r40.o500, r40.worker)}%と{pct(r40.allO500 - r40.o500, r40.allWorker - r40.worker)}%）。ただし、これは2022年10月時点の1回の集計で、同じ人を追跡した結果ではありません。結婚・出産を機に働き方を変えた人が「未婚以外」に含まれることも考えられ、年収が高い女性ほど結婚しにくいという因果関係を示すものではありません。女性について年収と結婚のしやすさの関係を直接示す官公庁統計は、当サイトでは確認できませんでした（2026年12月4日時点）。
          </p>
          <p className="text-xs text-[#2C2C2C]/55">出典：総務省「令和4年就業構造基本調査」全国結果 <a href={ESS_T40_URL} {...ext}>第40表</a>（e-Stat。2026年12月4日確認）。割合は当サイト算出です。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">国税庁の統計でみる女性の年収分布（2025年）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            国税庁「令和7年分 民間給与実態統計調査」は、民間の事業所で<strong>1年を通じて勤務した給与所得者</strong>の年間の給与（賞与を含む）を集計しています。配偶関係別の集計はないため、未婚・既婚を合わせた女性全体の値です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>給与階級（女性）</th><th className={th}>人数</th><th className={th}>構成比</th></tr></thead>
              <tbody>
                {ntaFemale.map((r) => (
                  <tr key={r.cls} className="border-t border-[#E5DCCF]"><td className={td}>{r.cls}</td><td className={td}>{fmt(r.n)}千人</td><td className={td}>{r.p}%</td></tr>
                ))}
                <tr className="border-t border-[#E5DCCF] font-medium"><td className={td}>500万円超の合計</td><td className={td}>{fmt(NTA_FEMALE_OVER500)}千人</td><td className={td}>{pct(NTA_FEMALE_OVER500, NTA_FEMALE_TOTAL)}%</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>女性の給与所得者{fmt(NTA_FEMALE_TOTAL)}千人のうち、年間給与が500万円を超える人は{pct(NTA_FEMALE_OVER500, NTA_FEMALE_TOTAL)}%でした（当サイト算出。800万円超の階級は当サイトで合算）。もっとも多いのは200万円超300万円以下（18.7%）で、平均給与は<strong>女性342万円・男性597万円</strong>、正社員（正職員）の女性に限ると444万円です。</p>
            <p>500万円を超える女性の割合は、{ntaTrend.map((t) => `${t.year} ${pct(t.over, t.total)}%`).join("、")}と上昇しています（当サイト算出）。</p>
          </div>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>女性の平均給与</th><th className={th}>男性の平均給与</th></tr></thead>
              <tbody>
                {ntaByAge.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{man(r.f)}万円</td><td className={td}>{man(r.m)}万円</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            女性の平均給与は25〜29歳の382.7万円がもっとも高く、30代・40代も360万〜380万円程度で、男性のように年齢とともに上がる傾向はみられません。年収500万円は、女性全体の平均給与（342万円）を約160万円上回る水準です。
          </p>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={NTA_URL} {...ext}>国税庁「令和7年分 民間給与実態統計調査」</a>（<a href={NTA_PDF_URL} {...ext}>報告書PDF</a>の結果の概要 第16表・第8表と、統計表の<a href={NTA_T10} {...ext}>第10表その3</a>〈Excel〉。2026年12月28日確認）。就業構造基本調査は「500万円以上」、民間給与実態統計調査は「500万円超」で区切っており、対象者（有業者全体と、1年を通じて勤務した給与所得者）や調査年も異なるため、両者の数値は直接比較できません。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所での女性の年収の扱い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトがレビューしている相談所のうち、公式サイトで入会資格と収入証明の扱いを確認できたものは次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>年収・収入の入会条件</th><th className={th}>女性の収入証明</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/review/ringbell/" className="text-[#A08447] underline">リングベル</Link></td><td className={td}>男性は年収500万円以上かつ安定した職業（収入証明書で確認）。女性の年収条件の記載なし</td><td className={td}>任意。年収を公開する場合は必須</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/review/en-konkatsu/" className="text-[#A08447] underline">エン婚活エージェント</Link></td><td className={td}>「定職に就いていて、安定した収入があること（男性の場合のみ）」</td><td className={td}>収入のある方・仕事をしている場合に提出</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/review/marriage-pro/" className="text-[#A08447] underline">婚活サロン marriage pro</Link></td><td className={td}>「入会の流れ」に年収の条件の記載なし</td><td className={td}>任意。年収を公開する場合は提出</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/review/musbell/" className="text-[#A08447] underline">ムスベル</Link></td><td className={td}>入会資格は20歳以上の独身の方。年収の条件の記載なし</td><td className={td}>必要書類に収入証明書（性別による区別の記載なし）</td></tr>
                </tbody>
              </table>
            </div>
            <p>リングベルは公式サイトで、IBJのプロフィールの年収は「お相手の検索条件になる選択式の欄」であり、女性の年収は公開している方のほうがお見合いの成立率が上がる傾向にあるとして公開をすすめています。同社の説明にもとづく傾向で、当サイトが検証した値ではありません。女性の年収公開が任意である以上、年収で絞り込んで検索すると、年収を公開していない女性は候補から外れる可能性がある点にご留意ください。</p>
            <p>IBJが公表している会員データ（2026年9月時点）では、女性会員の年収は「〜599万円」が46.5%でもっとも多く、「〜799万円」24.3%、「〜999万円」6.9%、「1,000万円以上」5.0%でした。階級が400万〜599万円でひとまとめのため、500万円以上の割合はこのデータからは算出できません。また、年収を登録していない会員を集計に含めているかどうかの記載は確認できませんでした。就業構造基本調査の値と比べて高い階級の割合が大きいため、年収を公開している女性会員の分布である可能性も含めて、目安としてご覧ください。</p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={RINGBELL_FAQ_URL} {...ext}>リングベル「よくある質問」</a>、<a href={EN_FAQ_URL} {...ext}>エン婚活エージェント「よくある質問」</a>（Q17・Q26）、<a href={MPRO_FLOW_URL} {...ext}>婚活サロン marriage pro「入会の流れ」</a>、<a href={MUSBELL_FAQ_URL} {...ext}>ムスベル「よくある質問」</a>、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>。いずれも2026年12月4日確認。ここに掲載していない相談所の条件を示すものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年収500万円以上の女性との結婚を考えるときの目安</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>希望する年齢層での割合を把握する</strong>：働く未婚女性のうち500万円以上の人は、20代後半で約20人に1人、30代前半で約10人に1人、30代後半で約8人に1人です（当サイト算出）。相手の年齢の希望とあわせて考えると、候補の数を見積もりやすくなります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>400万円以上まで広げた場合も確認する</strong>：30〜34歳の未婚女性の有業者では、400万円以上は{pct(r30.o400, r30.worker)}%で、500万円以上（{pct(r30.o500, r30.worker)}%）の約2倍です。世帯収入で考える場合は、条件の幅を変えたときの違いも参考になります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>相談所では年収の公開状況を確認する</strong>：当サイトが確認した相談所では女性の年収公開を任意としているところがあるため、年収で絞り込んだ人数と、年収を公開していない会員の扱いを無料相談で確認することをおすすめします。</span></li>
          </ol>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mt-4">
            民間の結婚相談所の費用は、当サイトが料金を確認した22社で、1年で成婚退会した場合の総額が125,400円〜807,400円（中央値399,200円）でした（最低額の相談所は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています・12月29日確認）。詳しくは<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の料金比較</Link>をご覧ください。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">無料相談で確認したい3つの質問</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>希望する年齢で、年収500万円以上を公開している女性会員は何人いますか</strong>：会員全体の人数ではなく、年齢と年収で絞り込んだ人数を聞くと、活動の見通しを立てやすくなります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>年収を公開していない女性会員は、検索でどのように表示されますか</strong>：年収で絞り込むと表示されない場合があるため、条件の設定方法を確認すると候補を見落としにくくなります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>女性の年収を条件にしてお申し込みした場合の成立状況はどうですか</strong>：相談所として把握している傾向があれば、条件の優先順位を考える材料になります。</span></li>
          </ol>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/income-male-400/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収400万円の男性の結婚</Link>
            <Link href="/knowledge/20s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">20代女性の婚活</Link>
            <Link href="/compare/30s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30代向けの相談所比較</Link>
            <Link href="/knowledge/40s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">40代の婚活の現状</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と平均初婚年齢</Link>
            <Link href="/mens/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">男性向けの相談所比較</Link>
            <Link href="/review/ringbell/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">リングベルの評判・料金</Link>
            <Link href="/review/en-konkatsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">エン婚活エージェントの評判・料金</Link>
            <Link href="/knowledge/seikon-ritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">成婚率の見方</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="border border-[#E5DCCF] rounded-xl">
                <summary className="cursor-pointer px-5 py-4 text-sm font-medium text-[#2C2C2C]">{f.q}</summary>
                <p className="px-5 pb-5 text-sm text-[#2C2C2C]/70 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

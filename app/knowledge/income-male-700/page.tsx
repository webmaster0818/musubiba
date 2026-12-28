import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記・計算（2026-12-26 確認）。計算は /tmp/kw1226n2-mu/income-male-700/scripts/ と verify.md を参照。
// ・20〜24歳・25〜29歳の未婚男性・男性有業者の所得階級別人数：総務省「令和4年就業構造基本調査」全国編 第40表
//   「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」
//   （e-Stat statInfId=000040077301、fileKind=0 の xlsx）。男・従業上の地位総数・教育総数の列。配偶関係は「総数」「うち未婚」の2区分のみ。
//   income-male-600・800・1000 と同じ定義：割合の分母は所得階級（50万円未満〜1500万円以上）の合計＝所得不詳を除く。
//   700万円以上＝700〜799万円・800〜899万円・900〜999万円・1000〜1249万円・1250〜1499万円・1500万円以上の合計。
//   20〜24歳 5,100÷1,985,200=0.26%、25〜29歳 44,400÷2,163,700=2.05%、20〜29歳 49,500÷4,148,900=1.19%。
//   700万円以上の男性のうち未婚：25〜29歳 44,400÷73,900=60.1%、20〜24歳 5,100÷5,400=94.4%、30〜34歳 64,400÷248,400=25.9%。
//   検算：25〜29歳 600万円以上 110,100人・5.1%（600ページ）、800万円以上 22,900人・1.1%（800・1000ページ）、700〜799万円の結婚経験 39.6%（600ページ）。
// ・20代の未婚率：総務省統計局「令和7年国勢調査 人口等基本集計」不詳補完値 第4-1表（e-Stat statInfId=000040506664）。全国・国籍総数。
//   未婚÷（総数－配偶関係「不詳」）。男性20〜24歳 3,076,748÷(3,180,541−25)=96.7%、25〜29歳 2,566,911÷(3,330,331−20)=77.1%、
//   25歳 599,980÷(674,948−4)=88.9%、29歳 429,328÷(657,996−3)=65.3%。/knowledge/20s-dansei/ の値と一致。
// ・男性20〜24歳2,938千円・25〜29歳4,596千円・30〜34歳5,287千円の平均給与：国税庁「令和7年分 民間給与実態統計調査」統計表 第10表 その3（2025_10.xlsx、2026-12-28 確認。令和6年分から更新）。
// ・IBJの〜29歳男性の年収別成婚率：IBJ「成婚白書 2024年度版」（2024IBJseikon_hakusyo.pdf）p.21 図2_11（図の数値を転記）。成婚率＝成婚者÷（成婚者＋退会者）。
// ・入会資格：IBJメンバーズ「よくあるご質問」（男性25〜44歳、25〜29歳はエリア①450万円以上・エリア②400万円以上）、
//   リングベル「よくある質問」（男性満20〜49歳・年収500万円以上かつ安定した職業）。いずれも 2026-12-26 確認。
// ・確認できなかったこと：20代の年収別の有配偶率、20〜24歳の700万円以上の精度の高い人数（標本が小さい）、各歳の年収分布、
//   図2_11の区分ごとの人数、2022年10月以降の未婚男性の所得分布

const ES_T40 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077301";
const ES_R7_41 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506664";
const NTA_URL = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm";
const NTA_T10 = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_10.xlsx";
const HAKUSHO24_PDF_URL = "https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf";
const IBJM_FAQ = "https://www.loungemembers.com/faq";
const RB_FAQ = "https://ringbell-marriage.com/faq";
const CHECKED = "2026年12月26日";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 第40表（男・未婚・有業者）。known＝所得不詳を除く人数、ge7＝700万円以上、all7＝男性有業者全体（既婚を含む）の700万円以上の割合
const byAge = [
  { age: "20〜24歳", known: 1985200, ge7: 5100, p: "0.26", one: "約390人に1人", all7: "0.26" },
  { age: "25〜29歳", known: 2163700, ge7: 44400, p: "2.05", one: "約49人に1人", all7: "2.56", hi: true },
  { age: "20〜29歳（合計）", known: 4148900, ge7: 49500, p: "1.19", one: "約84人に1人", all7: "1.59", hi: true },
  { age: "参考：30〜34歳", known: 1417500, ge7: 64400, p: "4.54", one: "約22人に1人", all7: "8.40" },
];

// 第40表（男・未婚・有業者）。年収階級別の割合（分母＝所得判明）
const dist = [
  { band: "300万円未満", p24: "72.04", n29: 835900, p29: "38.6", up29: "100.0" },
  { band: "300〜399万円", p24: "20.07", n29: 641100, p29: "29.6", up29: "61.4" },
  { band: "400〜499万円", p24: "5.80", n29: 428000, p29: "19.8", up29: "31.7" },
  { band: "500〜599万円", p24: "1.55", n29: 148600, p29: "6.9", up29: "12.0" },
  { band: "600〜699万円", p24: "0.29", n29: 65700, p29: "3.0", up29: "5.1" },
  { band: "700〜799万円", p24: "0.15", n29: 21500, p29: "1.0", up29: "2.1", hi: true },
  { band: "800〜999万円", p24: "0.03", n29: 13900, p29: "0.6", up29: "1.1", hi: true },
  { band: "1,000万円以上", p24: "0.09", n29: 9000, p29: "0.4", up29: "0.4", hi: true },
];

// 第40表（男・有業者）。年収700万円以上の男性と、うち未婚。base＝同年代の男性有業者（所得判明）全体の未婚割合
const high = [
  { age: "20〜24歳", all: 5400, single: 5100, base: "95.0" },
  { age: "25〜29歳", all: 73900, single: 44400, base: "75.0", hi: true },
  { age: "30〜34歳", all: 248400, single: 64400, base: "47.9" },
  { age: "35〜39歳", all: 562600, single: 82700, base: "34.4" },
];

// IBJ 成婚白書 2024年度版 図2_11（男性・〜29歳）
const ibj29 = [
  { band: "300万円未満", v: "21%" },
  { band: "300〜400万円", v: "27%" },
  { band: "400〜500万円", v: "45%" },
  { band: "500〜600万円", v: "55%" },
  { band: "600〜700万円", v: "55%" },
  { band: "700〜800万円", v: "65%", hi: true },
  { band: "800〜900万円", v: "61%" },
  { band: "900〜1,000万円", v: "50%" },
  { band: "1,000万円以上", v: "48%" },
];

export const metadata: Metadata = {
  title: "20代・年収700万円の男性の婚活｜20代後半の未婚男性で該当するのは2.1%【統計】",
  description:
    "総務省の令和4年就業構造基本調査から、25〜29歳の働く未婚男性のうち年収700万円以上は2.1%（約49人に1人）、20代全体では1.2%と当サイトで算出しました。年収700万円以上の20代男性の未婚割合、20代の未婚率と平均給与、結婚相談所での成婚率を整理しています。",
  alternates: { canonical: "/knowledge/income-male-700/" },
};

const faqs = [
  {
    q: "20代で年収700万円以上の未婚男性はどのくらいいますか？",
    a: "総務省の令和4年就業構造基本調査から当サイトが算出したところ、働いている未婚男性のうち、主な仕事の年収が700万円以上の方は25〜29歳で44,400人（2.1%、約49人に1人）、20〜29歳の合計で49,500人（1.2%、約84人に1人）でした。割合は所得が不詳の方を除いて算出しています。",
  },
  {
    q: "20代前半（20〜24歳）で年収700万円以上の未婚男性は？",
    a: "同調査の20〜24歳の働く未婚男性では、年収700万円以上の方は5,100人で0.26%（約390人に1人）でした（当サイト算出）。20〜24歳の働く未婚男性の72.0%は年収300万円未満です。該当する人数が少なく、標本調査による推計値のため誤差が大きい目安としてご覧ください。",
  },
  {
    q: "年収700万円以上の20代男性は、どのくらい結婚していますか？",
    a: "同調査で25〜29歳・年収700万円以上の男性有業者73,900人のうち、未婚の方は44,400人（60.1%）で、結婚経験がある方（有配偶・死別・離別）は39.9%でした。同年代の男性有業者全体の未婚割合（75.0%）より低い一方、30〜34歳の年収700万円以上の男性（未婚25.9%）と比べると、未婚の方が多い年代です（当サイト算出）。",
  },
  {
    q: "20代男性の平均年収はいくらですか？",
    a: "国税庁の令和7年分民間給与実態統計調査では、1年を通じて勤務した男性の平均給与は20〜24歳で294万円、25〜29歳で460万円でした。年収700万円は、25〜29歳の男性の平均給与の約1.5倍にあたります（当サイト算出）。既婚・未婚を合わせた値です。",
  },
  {
    q: "結婚相談所では、年収700万円台の20代男性は成婚しやすいですか？",
    a: "IBJの「成婚白書 2024年度版」では、29歳以下の男性の成婚率は年収700〜800万円で65%と、29歳以下の年収区分の中で最も高い値でした。800〜900万円は61%、1,000万円以上は48%で、年収が高いほど成婚率が上がり続けるわけではありません。成婚率は成婚者÷（成婚者＋退会者）で、区分ごとの人数は公表されていません。",
  },
  {
    q: "20代男性に年収の入会条件がある結婚相談所はありますか？",
    a: "当サイトが公式サイトで確認した範囲では、IBJメンバーズは男性の入会対象を25〜44歳とし、25〜29歳は新宿・銀座・有楽町・東京・横浜の各店で年収450万円以上、名古屋・大阪・神戸・福岡の各店で400万円以上です。リングベルは男性満20〜49歳・年収500万円以上かつ安定した職業の方が対象です（いずれも2026年12月26日確認）。年収700万円以上であれば両社の年収基準は満たしますが、年齢や職業などの条件もあります。",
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
  headline: "20代・年収700万円の男性の婚活｜20代の未婚男性で該当する割合と、年収700万円以上の20代男性の未婚割合",
  description: "総務省の令和4年就業構造基本調査、令和7年国勢調査、国税庁の民間給与実態統計調査、IBJの成婚白書にもとづき、20代の未婚男性のうち年収700万円以上の割合、年収700万円以上の20代男性の未婚割合、20代の未婚率と平均給与、結婚相談所での年収別の成婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-26",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/income-male-700/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "20代・年収700万円の男性の婚活", item: "https://mu-su-bi-ba.com/knowledge/income-male-700/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const lk = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);

export default function KnowledgeIncomeMale700() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "20代・年収700万円の男性の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          20代・年収700万円の男性の婚活｜20代の未婚男性で該当する割合と、年収700万円以上の20代男性の未婚割合
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月28日（国税庁の民間給与実態統計調査を令和7年分に更新。そのほかの統計値は2026年12月26日に e-Stat の統計表、IBJ の公開資料で確認。相談所の入会資格は同日に公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />25〜29歳の働く未婚男性で、年収700万円以上の方は2.1%です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>総務省の令和4年就業構造基本調査によると、25〜29歳の働いている未婚男性のうち<strong>年収700万円以上の方は44,400人（2.1%）</strong>で、約49人に1人の割合です。20〜24歳を合わせた20代全体では49,500人（1.2%）、20〜24歳だけでは0.26%でした（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>25〜29歳で年収700万円以上の男性73,900人のうち、<strong>未婚の方は60.1%</strong>です。30〜34歳の同じ年収層（25.9%）と比べると、未婚の方の割合が2倍以上高い年代です（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和7年国勢調査では、<strong>25〜29歳の男性の77.1%が未婚</strong>です。国税庁の統計による25〜29歳の男性の平均給与は460万円で、年収700万円はその約1.5倍にあたります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの成婚白書では、<strong>29歳以下・年収700〜800万円の男性の成婚率は65%</strong>で、29歳以下の年収区分の中で最も高い値でした。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          30代前半の年収800万円の該当割合は<Link href="/knowledge/income-male-800/" className={lk}>30歳・年収800万円の男性の婚活</Link>、年齢別の年収600万円・1,000万円の該当割合は<Link href="/knowledge/income-male-600/" className={lk}>年収600万円の男性と婚活</Link>・<Link href="/knowledge/income-male-1000/" className={lk}>年収1000万円の男性と婚活</Link>のページで整理しています。本ページでは<strong>20代（20〜24歳・25〜29歳）・年収700万円</strong>に絞り、同じ統計表から当サイトが算出した値と、結婚・婚活に関する公表データをご紹介します。
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">20代の未婚男性のうち、年収700万円以上の方の割合</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            令和4年就業構造基本調査（2022年10月1日現在）の有業者の集計です。年収は「主な仕事からの年間収入・収益」の区分で、副業などの収入は含みません。無業の方や学生で働いていない方は含まれません。700万円以上は、700〜799万円・800〜899万円・900〜999万円・1,000〜1,249万円・1,250〜1,499万円・1,500万円以上の6区分の合計です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[130px]`}>年齢</th><th className={th}>未婚男性（所得判明）</th><th className={th}>うち年収700万円以上</th><th className={th}>目安</th><th className={th}>参考：男性有業者全体の700万円以上</th></tr>
              </thead>
              <tbody>
                {byAge.map((r) => (
                  <tr key={r.age} className={`border-t border-[#E5DCCF] ${r.hi ? "bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td} font-medium`}>{r.age}</td>
                    <td className={td}>{fmt(r.known)}人</td>
                    <td className={td}><strong>{r.p}%</strong>（{fmt(r.ge7)}人）</td>
                    <td className={td}>{r.one}</td>
                    <td className={td}>{r.all7}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>計算式は「年収700万円以上の未婚男性 ÷ 所得が判明している未婚男性」です。25〜29歳は44,400人÷2,163,700人＝2.05%、20〜29歳の合計は（5,100人＋44,400人）÷（1,985,200人＋2,163,700人）＝1.19%でした（当サイト算出）。30〜34歳（4.5%）と比べると、20代後半で年収700万円以上の未婚男性は約半分の割合です。</p>
            <p>20〜24歳の年収700万円以上は5,100人と少なく、標本調査による推計値のため誤差が大きくなります。たとえば20〜24歳では1,000万円以上（1,700人）が800〜999万円（500人）を上回っており、区分ごとの値は目安としてご覧ください。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」</a>（男・従業上の地位総数・教育総数、e-Stat、{CHECKED}確認）。人数は表の値（百人単位で表章）で、割合・合計は当サイト算出です。割合の分母は所得が不詳の方（20〜24歳・25〜29歳とも36,400人）を除いた人数です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">20代の未婚男性の年収分布（20〜24歳・25〜29歳）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            同じ第40表から、20代の働く未婚男性の年収階級別の割合を算出しました。「この階級以上」は、その年収階級以上の方の合計の割合です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[130px]`}>年収（主な仕事）</th><th className={th}>20〜24歳 割合</th><th className={th}>25〜29歳 人数</th><th className={th}>25〜29歳 割合</th><th className={th}>25〜29歳 この階級以上</th></tr>
              </thead>
              <tbody>
                {dist.map((r) => (
                  <tr key={r.band} className={`border-t border-[#E5DCCF] ${r.hi ? "bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td} font-medium`}>{r.band}</td>
                    <td className={td}>{r.p24}%</td>
                    <td className={td}>{fmt(r.n29)}人</td>
                    <td className={td}>{r.p29}%</td>
                    <td className={td}>{r.hi ? <strong>{r.up29}%</strong> : `${r.up29}%`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>25〜29歳の働く未婚男性では、300万円未満が38.6%、300〜399万円が29.6%で、年収400万円以上は31.7%、500万円以上は12.0%、600万円以上は5.1%です。年収700万円以上（2.1%）は、500万円以上の約6分の1、600万円以上の約4割の割合です（当サイト算出）。</p>
            <p>25〜29歳の年収700万円以上44,400人の内訳は、700〜799万円が21,500人（1.0%）、800〜999万円が13,900人（0.6%）、1,000万円以上が9,000人（0.4%）でした。20〜24歳では72.0%が年収300万円未満で、年収500万円以上は2.1%です（当サイト算出）。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表</a>（男・従業上の地位総数・教育総数、e-Stat、{CHECKED}確認）。割合は所得が不詳の方を除いて当サイト算出です。20〜24歳の上位の階級は人数が少なく、誤差が大きい値です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年収700万円以上の男性のうち、未婚の方の割合（年齢別）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            同じ第40表から、年収700万円以上の男性有業者のうち未婚の方の割合を年齢別に算出しました。第40表の配偶関係は「総数」「うち未婚」の2区分のため、未婚ではない方には有配偶のほか死別・離別の方が含まれます。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[100px]`}>年齢</th><th className={th}>年収700万円以上の男性</th><th className={th}>うち未婚</th><th className={th}>参考：同年代の男性有業者全体の未婚割合</th></tr>
              </thead>
              <tbody>
                {high.map((r) => (
                  <tr key={r.age} className={`border-t border-[#E5DCCF] ${r.hi ? "bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td} font-medium`}>{r.age}</td>
                    <td className={td}>{fmt(r.all)}人</td>
                    <td className={td}>{r.hi ? <strong>{fmt(r.single)}人（{pct(r.single, r.all)}%）</strong> : `${fmt(r.single)}人（${pct(r.single, r.all)}%）`}</td>
                    <td className={td}>{r.base}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>25〜29歳で年収700万円以上の男性は73,900人で、そのうち未婚の方は44,400人（60.1%）でした。同年代の男性有業者全体の未婚割合（75.0%）を約15ポイント下回ります。年収700万円以上の男性のうち未婚の方の割合は、30〜34歳で25.9%、35〜39歳で14.7%と、年齢とともに大きく下がります（当サイト算出）。20代は、年収700万円以上の男性でも過半数が未婚の年代です。</p>
            <p>25〜29歳を年収階級別にみると、未婚の方の割合は700〜799万円で60.4%、800〜999万円で62.6%、1,000万円以上で55.9%で、700万円以上の階級の間では大きな差はみられません（当サイト算出）。20〜24歳では、年収700万円以上の男性5,400人のうち5,100人（94.4%）が未婚でした。統計は同時点の分布で、結婚後に収入が上がった方も含まれるため、因果関係を示すものではありません。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表</a>（男・従業上の地位総数・教育総数、e-Stat、{CHECKED}確認）。未婚の割合＝うち未婚÷総数で当サイト算出です。「同年代の男性有業者全体」は所得が不詳の方を除いた人数です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">20代の未婚率と平均給与</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>令和7年（2025年）国勢調査の不詳補完値では、男性の未婚率は20〜24歳で<strong>96.7%</strong>、25〜29歳で<strong>77.1%</strong>でした。各歳では25歳の88.9%から29歳の65.3%まで、20代後半の5年間で約24ポイント下がります（未婚率は配偶関係が不詳の方を除いて当サイト算出）。</p>
            <p>国税庁の令和7年分民間給与実態統計調査では、1年を通じて勤務した男性の平均給与は20〜24歳で294万円、25〜29歳で460万円、30〜34歳で529万円です。年収700万円は25〜29歳の男性の平均給与の約1.5倍（700÷460）にあたります（当サイト算出）。平均給与は既婚・未婚を合わせた値で、調査の対象と年次は就業構造基本調査と異なります。</p>
            <p>20代男性の初婚の年齢や結婚の意思は<Link href="/knowledge/20s-dansei/" className={lk}>20代男性の婚活</Link>、年齢別の平均初婚年齢は<Link href="/knowledge/tekireiki/" className={lk}>結婚適齢期と平均初婚年齢</Link>のページで整理しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省統計局「令和7年国勢調査 人口等基本集計」不詳補完値 <a href={ES_R7_41} {...ext}>第4-1表「男女、年齢（各歳）、配偶関係、国籍総数か日本人別人口及び平均年齢（15歳以上）」</a>（全国・国籍総数、e-Stat、{CHECKED}確認）。未婚率＝未婚÷（総数－配偶関係「不詳」）で当サイト算出です。平均給与は<a href={NTA_URL} {...ext}>国税庁「令和7年分 民間給与実態統計調査」</a>の統計表<a href={NTA_T10} {...ext}>第10表 その3 平均給与</a>（合計・男、Excel、2026年12月28日確認。千円単位の値を万円に四捨五入）。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所での29歳以下の男性の年収別成婚率（IBJ 成婚白書）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            IBJの「成婚白書 2024年度版」は、2024年にIBJの結婚相談所ネットワークで活動した男性の成婚率を、年齢層と年収層の組み合わせごとに公表しています。成婚率は成婚者÷（成婚者＋退会者）で、活動中の会員は含まれません。29歳以下の行を転記しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[150px]`}>年収（29歳以下・男性）</th><th className={th}>成婚率</th></tr>
              </thead>
              <tbody>
                {ibj29.map((r) => (
                  <tr key={r.band} className={`border-t border-[#E5DCCF] ${r.hi ? "bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td} font-medium`}>{r.band}</td>
                    <td className={td}>{r.hi ? <strong>{r.v}</strong> : r.v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>29歳以下の男性で年収700〜800万円の方の成婚率は65%で、29歳以下の年収区分の中で最も高い値でした。年収600〜700万円（55%）より10ポイント高く、800〜900万円（61%）、900〜1,000万円（50%）、1,000万円以上（48%）と、それより上の区分では下がっています。年収が高いほど成婚率が上がり続けるわけではない点は、30〜34歳の区分（700〜800万円で65%、1,000万円以上で54%）と同じ傾向です。</p>
            <p>成婚白書は区分ごとの人数を公表していないため、29歳以下・年収1,000万円以上のように会員が少ないと考えられる区分の値は、ぶれが大きい可能性があります。目安としてご覧ください。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：<a href={HAKUSHO24_PDF_URL} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a> 21ページ 図2_11「年齢層別の年収と成婚率の分布（2024年_男性成婚者）」（図の数値を転記、{CHECKED}確認）。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">20代男性に年収の入会条件がある結婚相談所</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>IBJメンバーズは、男性の入会対象を25〜44歳とし、昨年度1年間の年収基準を定めています。25〜29歳は、新宿・銀座・有楽町・東京・横浜の各店で年収450万円以上、名古屋・大阪・神戸・福岡の各店で400万円以上です。資産3,000万円以上の方は基準に満たなくても対象で、男性のパート・アルバイトは対象外です。20〜24歳の男性は入会の対象に含まれていません（{CHECKED} 公式サイトで確認）。</p>
            <p>リングベルは、男性の入会資格を満20歳以上49歳以下・年収500万円以上かつ安定した職業の方としており、年収は収入証明書で確認するとしています（{CHECKED} 公式サイトで確認）。</p>
            <p>上の就業構造基本調査で当てはめると、25〜29歳の働く未婚男性のうち年収400万円以上は31.7%、500万円以上は12.0%です（当サイト算出。450万円を境とする区分はないため、450万円以上の割合は算出していません）。年収700万円以上の方は両社の年収基準を満たしますが、年齢や職業などの条件もあり、条件は変更されることがあるため、入会前に各社の公式サイトでご確認ください。20代男性が入会できる相談所の料金は<Link href="/knowledge/20s-dansei/" className={lk}>20代男性の婚活</Link>、入会できる年齢は<Link href="/knowledge/nyukai-nenrei/" className={lk}>結婚相談所は何歳から入会できる？</Link>のページで整理しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：<a href={IBJM_FAQ} {...ext}>IBJメンバーズ「よくあるご質問」</a>、<a href={RB_FAQ} {...ext}>リングベル「よくある質問」</a>（いずれも{CHECKED}確認）。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">本ページで確認できなかったこと</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li>年齢各歳（例：27歳）の未婚男性の年収分布（就業構造基本調査の年齢区分は5歳刻みのため、20〜24歳・25〜29歳の値で示しています）</li>
            <li>20〜24歳の年収700万円以上の、誤差の小さい人数（該当者が少なく、推計値の誤差が大きくなります）</li>
            <li>年収別の有配偶率（第40表は配偶関係が「総数」「うち未婚」の2区分のため、未婚の割合で示しています）</li>
            <li>IBJ成婚白書の図2_11の区分ごとの人数と、2025年データでの年収×年齢別の成婚率</li>
            <li>2022年10月以降の未婚男性の所得分布（次回の就業構造基本調査の公表まで最新値はありません）</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/income-male-600/" className={pill}>年収600万円の男性と婚活</Link>
            <Link href="/knowledge/income-male-800/" className={pill}>30歳・年収800万円の男性の婚活</Link>
            <Link href="/knowledge/income-male-1000/" className={pill}>年収1000万円の男性と婚活</Link>
            <Link href="/knowledge/20s-dansei/" className={pill}>20代男性の婚活</Link>
            <Link href="/knowledge/wakamono-kekkon/" className={pill}>若者の結婚意思の推移（男女）</Link>
            <Link href="/knowledge/tekireiki/" className={pill}>結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>結婚相談所は何歳から入会できる？</Link>
            <Link href="/review/ibj-members/" className={pill}>IBJメンバーズの評判</Link>
            <Link href="/review/ringbell/" className={pill}>リングベルの評判</Link>
            <Link href="/mens/" className={pill}>男性の結婚相談所比較</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記・計算（2026-12-25 確認）。計算は /tmp/kw1225e-mu/income-male-800/scripts/ と verify.md を参照。
// ・30〜34歳の未婚男性・男性有業者の所得階級別人数：総務省「令和4年就業構造基本調査」全国編 第40表
//   「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」
//   （e-Stat statInfId=000040077301、fileKind=0 の xlsx）。男・従業上の地位総数・教育総数の列。配偶関係は「総数」「うち未婚」の2区分のみ。
//   income-male-600・income-male-1000 と同じ定義：割合の分母は所得階級（50万円未満〜1500万円以上）の合計＝所得不詳を除く。
//   800万円以上＝800〜899万円・900〜999万円・1000〜1249万円・1250〜1499万円・1500万円以上の合計。
//   検算：30〜39歳の未婚男性で600万円以上 286,800÷2,565,400=11.18%（600ページの11.2%）、1000万円以上 35,200÷2,565,400=1.37%（1000ページの1.4%）、
//   800万円以上 86,500÷2,565,400=3.37%（1000ページの3.4%）。30〜34歳の800万円以上 41,700÷1,417,500=2.94%（1000ページ表の2.9%）。
//   結婚経験がある割合＝（総数－うち未婚）÷総数（死別・離別を含む。有配偶率ではない）。
// ・30歳の未婚率：総務省統計局「令和7年国勢調査 人口等基本集計」不詳補完値 第4-1表（e-Stat statInfId=000040506664）。全国・国籍総数。
//   未婚÷（総数－配偶関係「不詳」）。男性30歳 403,064÷(665,542−2)=60.56%、女性30歳 310,796÷(633,325−2)=49.07%。
//   30〜34歳 男性 1,761,319÷(3,273,933−11)=53.80%、女性 1,303,738÷(3,110,265−9)=41.92%。/knowledge/30sai/ の値と一致。
// ・男性30〜34歳の平均給与5,287千円：国税庁「令和7年分 民間給与実態統計調査」統計表 第10表 その3（2025_10.xlsx、2026-12-28 確認。令和6年分から更新）。
// ・女性が結婚相手の経済力を重視・考慮する割合：国立社会保障・人口問題研究所「第17回出生動向基本調査」図表3-3 グラフデータCSV
//   （JNFS17gaiyoFigure3-3.csv）。第17回(2025)・女性・経済力 重視する541・考慮する712・総数1,388 → (541+712)÷1,388=90.3%、重視する39.0%。
//   第16回(2021) 重視する36.3%。/knowledge/omiai-shitsumon/ ほかの値と一致。
// ・IBJの男性の年収別成婚率：IBJ「成婚白書 2024年度版」（2024IBJseikon_hakusyo.pdf）p.21 図2_11（図の数値を転記）。成婚率＝成婚者÷（成婚者＋退会者）（同PDF p.13 の定義）。
// ・IBJの男性会員の年収分布（2026年9月時点）：IBJ「数字でIBJチェック！」男女別の年収。〜999万円11.8%＋1,000万円以上12.8%＝24.6%（当サイト算出）。
// ・確認できなかったこと：30歳単独の年収分布（就業構造基本調査は5歳階級）、年収別の有配偶率、女性が求める具体的な年収額の公的統計、
//   成婚白書の2025年データでの年収×年齢別成婚率、図2_11の区分ごとの人数、2022年10月以降の未婚男性の所得分布

const ES_T40 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077301";
const ES_R7_41 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506664";
const NTA_URL = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm";
const NTA_T10 = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_10.xlsx";
const IPSS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const IPSS_CSV_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure3-3.csv";
const HAKUSHO24_PDF_URL = "https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const CHECKED = "2026年12月25日";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 第40表（男・未婚・有業者・30〜34歳）。分母は所得判明 1,417,500人（総数 1,447,600人・所得不詳 30,100人）
const dist = [
  { band: "300万円未満", n: 511400, p: "36.1", up: "100.0" },
  { band: "300〜399万円", n: 343300, p: "24.2", up: "63.9" },
  { band: "400〜499万円", n: 270000, p: "19.0", up: "39.7" },
  { band: "500〜599万円", n: 161700, p: "11.4", up: "20.7" },
  { band: "600〜699万円", n: 66700, p: "4.7", up: "9.2" },
  { band: "700〜799万円", n: 22700, p: "1.6", up: "4.5" },
  { band: "800〜999万円", n: 24900, p: "1.8", up: "2.9", hi: true },
  { band: "1,000万円以上", n: 16800, p: "1.2", up: "1.2", hi: true },
];

// 第40表（男・有業者・30〜34歳）。年収階級別の総数・うち未婚・結婚経験がある割合
const band3034 = [
  { band: "500〜599万円", all: 506600, single: 161700, exp: "68.1" },
  { band: "600〜699万円", all: 251500, single: 66700, exp: "73.5" },
  { band: "700〜799万円", all: 102300, single: 22700, exp: "77.8" },
  { band: "800〜899万円", all: 48700, single: 14800, exp: "69.6" },
  { band: "900〜999万円", all: 36200, single: 10100, exp: "72.1" },
  { band: "1,000万円以上", all: 61200, single: 16800, exp: "72.5" },
  { band: "800万円以上（合計）", all: 146100, single: 41700, exp: "71.5", hi: true },
  { band: "参考：所得階級の合計", all: 2958100, single: 1417500, exp: "52.1" },
];

// IBJ 成婚白書 2024年度版 図2_11（男性・30〜34歳と40〜44歳）
const ibjBands = ["500〜600万円", "600〜700万円", "700〜800万円", "800〜900万円", "900〜1,000万円", "1,000万円以上"];
const ibjRows = [
  { age: "30〜34歳", v: ["56%", "59%", "65%", "63%", "54%", "54%"] },
  { age: "40〜44歳", v: ["37%", "44%", "48%", "51%", "52%", "51%"] },
];

export const metadata: Metadata = {
  title: "30歳・年収800万円の男性の婚活｜30代前半の未婚男性で該当するのは2.9%【統計】",
  description:
    "総務省の令和4年就業構造基本調査から、30〜34歳の働く未婚男性のうち年収800万円以上は2.9%と当サイトで算出しました。年収階級別の分布、年収800万円以上の男性の未婚割合、30歳の未婚率、女性が重視する条件を整理しています。",
  alternates: { canonical: "/knowledge/income-male-800/" },
};

const faqs = [
  {
    q: "30歳前後で年収800万円以上の未婚男性はどのくらいいますか？",
    a: "総務省の令和4年就業構造基本調査から当サイトが算出したところ、30〜34歳の働いている未婚男性のうち、主な仕事の年収が800万円以上の方は41,700人で2.9%でした。約34人に1人の割合です。就業構造基本調査の年齢区分は5歳刻みのため、30歳単独の値は公表されていません。割合は所得が不詳の方を除いて算出しています。",
  },
  {
    q: "30代前半の未婚男性の年収で多いのはどの階級ですか？",
    a: "同調査の30〜34歳の働く未婚男性では、300〜399万円が24.2%と最も多く、400〜499万円（19.0%）が続きます。年収500万円以上は20.7%、600万円以上は9.2%です（当サイト算出）。年収800万円は、30代前半の未婚男性の中では上位約3%にあたります。",
  },
  {
    q: "30代前半で年収800万円以上の男性は、どのくらい結婚していますか？",
    a: "同調査で30〜34歳・年収800万円以上の男性有業者146,100人のうち、未婚の方は41,700人（28.5%）で、結婚経験がある方（有配偶・死別・離別）は71.5%でした（当サイト算出）。同年代の男性有業者全体（52.1%）より高い割合ですが、年収700〜799万円（77.8%）を上回ってはいません。統計は同時点の分布で、因果関係を示すものではありません。",
  },
  {
    q: "30歳の男性で未婚の方の割合は？",
    a: "令和7年（2025年）国勢調査の不詳補完値では、30歳の男性の60.6%（403,064人）、30歳の女性の49.1%（310,796人）が未婚です。30〜34歳では男性53.8%・女性41.9%でした。詳しくは「30歳で結婚できないと感じたら」のページで整理しています。",
  },
  {
    q: "女性は結婚相手の年収をどのくらい重視していますか？",
    a: "第17回出生動向基本調査（2025年）では、結婚の意思がある18〜34歳の未婚女性のうち、結婚相手の経済力を「重視する」と答えた方は39.0%、「考慮する」までを含めると90.3%でした。人がら（重視する87.3%）を重視する方のほうが多くなっています。この調査では、相手に求める具体的な年収額は尋ねていません。",
  },
  {
    q: "結婚相談所では、年収800万円台の30代前半の男性は成婚しやすいですか？",
    a: "IBJの「成婚白書 2024年度版」では、30〜34歳の男性の成婚率は年収800〜900万円で63%でした。年収700〜800万円（65%）とほぼ同じ水準で、900万円以上では54%です。同じ年収800〜900万円でも、40〜44歳では51%に下がります。成婚率は成婚者÷（成婚者＋退会者）で、区分ごとの人数は公表されていません。",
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
  headline: "30歳・年収800万円の男性の婚活｜30代前半の未婚男性の年収分布と、年収800万円以上の男性の結婚経験",
  description: "総務省の令和4年就業構造基本調査、令和7年国勢調査、第17回出生動向基本調査、IBJの成婚白書にもとづき、30歳前後の未婚男性のうち年収800万円以上の割合、年収階級別の分布、30歳の未婚率、結婚相談所での年収別の成婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-25",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/income-male-800/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "30歳・年収800万円の男性の婚活", item: "https://mu-su-bi-ba.com/knowledge/income-male-800/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const lk = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);

export default function KnowledgeIncomeMale800() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "30歳・年収800万円の男性の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          30歳・年収800万円の男性の婚活｜30代前半の未婚男性の年収分布と、年収800万円以上の男性の結婚経験
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月28日（国税庁の民間給与実態統計調査を令和7年分に更新。そのほかの統計値は2026年12月25日に e-Stat の統計表、国立社会保障・人口問題研究所の公表資料、IBJ の公開資料で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />30〜34歳の働く未婚男性で、年収800万円以上の方は2.9%です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>総務省の令和4年就業構造基本調査によると、30〜34歳の働いている未婚男性のうち<strong>年収800万円以上の方は41,700人（2.9%）</strong>で、約34人に1人の割合です。最も多い年収階級は300〜399万円（24.2%）でした（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>同じ年代で年収800万円以上の男性146,100人のうち、<strong>未婚の方は28.5%</strong>、結婚経験がある方は71.5%です。年収700〜799万円（77.8%）と比べて高いわけではありません（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和7年国勢調査では、<strong>30歳の男性の60.6%、30歳の女性の49.1%が未婚</strong>です。国税庁の統計による30〜34歳の男性の平均給与は529万円です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚の意思がある18〜34歳の未婚女性で、結婚相手の経済力を「重視する」方は39.0%（「考慮する」を含めると90.3%）です。IBJの成婚白書では、<strong>30〜34歳・年収800〜900万円の男性の成婚率は63%</strong>でした。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          年齢をまとめた年収600万円・1,000万円の該当割合は<Link href="/knowledge/income-male-600/" className={lk}>年収600万円の男性と婚活</Link>・<Link href="/knowledge/income-male-1000/" className={lk}>年収1000万円の男性と婚活</Link>のページで整理しています。本ページでは<strong>30歳前後（30〜34歳）・年収800万円</strong>に絞り、同じ統計表から当サイトが算出した分布と、結婚・婚活に関する公表データをご紹介します。
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">30〜34歳の未婚男性の年収分布</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            令和4年就業構造基本調査（2022年10月1日現在）の有業者の集計です。年収は「主な仕事からの年間収入・収益」の区分で、副業などの収入は含みません。無業の方は含まれません。「この階級以上」は、その年収階級以上の方の合計の割合です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[130px]`}>年収（主な仕事）</th><th className={th}>人数</th><th className={th}>割合</th><th className={th}>この階級以上</th></tr>
              </thead>
              <tbody>
                {dist.map((r) => (
                  <tr key={r.band} className={`border-t border-[#E5DCCF] ${r.hi ? "bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td} font-medium`}>{r.band}</td>
                    <td className={td}>{fmt(r.n)}人</td>
                    <td className={td}>{r.p}%</td>
                    <td className={td}>{r.hi ? <strong>{r.up}%</strong> : `${r.up}%`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>30〜34歳の働く未婚男性（所得が判明している1,417,500人）のうち、年収800万円以上の方は41,700人で2.9%でした。年収500万円以上では20.7%、600万円以上では9.2%、700万円以上では4.5%です。年収の条件を800万円以上にすると、600万円以上と比べて該当する方は約3分の1になります（いずれも当サイト算出）。</p>
            <p>年齢別にみると、働く未婚男性のうち年収800万円以上の方は25〜29歳で1.1%、35〜39歳で3.9%、40〜44歳で4.4%です。既婚の方を含む30〜34歳の男性有業者全体では4.9%で、未婚男性に限ると割合が下がります（当サイト算出）。</p>
            <p>参考として、国税庁の令和7年分民間給与実態統計調査では、1年を通じて勤務した30〜34歳の男性の平均給与は529万円です。既婚・未婚を合わせた値で、調査の対象と年次は上の表と異なります。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」</a>（男・従業上の地位総数・教育総数、e-Stat、{CHECKED}確認）。人数は表の値（百人単位で表章）で、割合・合計は当サイト算出です。割合の分母は所得が不詳の方（30,100人）を除いた人数です。平均給与は<a href={NTA_URL} {...ext}>国税庁「令和7年分 民間給与実態統計調査」</a>の統計表<a href={NTA_T10} {...ext}>第10表 その3 平均給与</a>（合計・男、Excel、2026年12月28日確認。千円単位の値を万円に四捨五入）。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">30〜34歳・年収800万円以上の男性のうち、未婚の方の割合</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            同じ第40表から、30〜34歳の男性有業者を年収階級別に分け、未婚の方の人数と、結婚経験がある方（有配偶・死別・離別）の割合を算出しました。第40表の配偶関係は「総数」「うち未婚」の2区分のため、有配偶率ではありません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[150px]`}>年収（30〜34歳・男性）</th><th className={th}>男性有業者</th><th className={th}>うち未婚</th><th className={th}>結婚経験がある割合</th></tr>
              </thead>
              <tbody>
                {band3034.map((r) => (
                  <tr key={r.band} className={`border-t border-[#E5DCCF] ${r.hi ? "bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td} font-medium`}>{r.band}</td>
                    <td className={td}>{fmt(r.all)}人</td>
                    <td className={td}>{fmt(r.single)}人（{pct(r.single, r.all)}%）</td>
                    <td className={td}>{r.hi ? <strong>{r.exp}%</strong> : `${r.exp}%`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>30〜34歳で年収800万円以上の男性は146,100人で、そのうち未婚の方は41,700人（28.5%）でした。結婚経験がある方の割合は71.5%で、同年代の男性有業者全体（52.1%）を約19ポイント上回ります（当サイト算出）。</p>
            <p>一方、年収500万円台から700万円台までは年収が高い階級ほど結婚経験がある方の割合が高くなりますが、800万円台（69.6%）は700万円台（77.8%）を下回りました。年収800万円以上の階級は人数が少なく、標本調査による推計値でもあるため、階級間の小さな差は誤差を含む目安としてご覧ください。結婚後に収入が上がった方も含まれるため、因果関係を示すものではありません。</p>
            <p>年齢による違いをみると、年収800万円以上の男性のうち結婚経験がある方は、25〜29歳で40.2%、35〜39歳で87.3%、40〜44歳で91.9%です（当サイト算出）。30代前半は、年収800万円以上の男性のうち未婚の方がまだ約3割いる年代といえます。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表</a>（男・従業上の地位総数・教育総数、e-Stat、{CHECKED}確認）。割合は当サイト算出。結婚経験がある割合＝（総数－うち未婚）÷総数です。「所得階級の合計」は所得が不詳の方を除いた人数です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">30歳の未婚率（令和7年国勢調査）</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>令和7年（2025年）国勢調査の不詳補完値では、30歳の男性665,542人のうち未婚の方は403,064人で<strong>60.6%</strong>、30歳の女性633,325人のうち未婚の方は310,796人で<strong>49.1%</strong>でした。30〜34歳では男性53.8%・女性41.9%です（未婚率は配偶関係が不詳の方を除いて当サイト算出）。</p>
            <p>30歳の男性の約6割が未婚である一方、上の就業構造基本調査のとおり、30代前半の働く未婚男性のうち年収800万円以上の方は2.9%です。調査の年次と対象が異なるため、二つの値を掛け合わせた人数の推計は行っていません。30歳以降の初婚の割合や5年後の未婚率の変化は<Link href="/knowledge/30sai/" className={lk}>30歳で結婚できないと感じたら</Link>、年齢別の平均初婚年齢は<Link href="/knowledge/tekireiki/" className={lk}>結婚適齢期と平均初婚年齢</Link>のページで整理しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省統計局「令和7年国勢調査 人口等基本集計」不詳補完値 <a href={ES_R7_41} {...ext}>第4-1表「男女、年齢（各歳）、配偶関係、国籍総数か日本人別人口及び平均年齢（15歳以上）」</a>（全国・国籍総数、e-Stat、{CHECKED}確認）。未婚率＝未婚÷（総数－配偶関係「不詳」）で当サイト算出です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">女性が結婚相手の経済力を重視する割合</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>国立社会保障・人口問題研究所の第17回出生動向基本調査（2025年）では、結婚の意思がある18〜34歳の未婚女性1,388人のうち、結婚相手の条件として経済力を「重視する」と答えた方は541人（<strong>39.0%</strong>）、「考慮する」は712人（51.3%）で、合わせると<strong>90.3%</strong>でした（合計は当サイト算出）。前回の第16回調査（2021年）の「重視する」36.3%から2.7ポイント上がっています。</p>
            <p>同じ調査で人がらを「重視する」女性は87.3%で、経済力を重視する方の2倍以上です。また、この調査は「経済力」を重視するかどうかを尋ねたもので、相手に求める具体的な年収額は尋ねていません。年収800万円という水準そのものへの評価を示すデータではない点にご留意ください。結婚相手の条件の男女差は<Link href="/knowledge/omiai-shitsumon/" className={lk}>お見合いで聞くこと・控える話題</Link>のページで整理しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：<a href={IPSS_URL} {...ext}>国立社会保障・人口問題研究所「第17回出生動向基本調査（結婚と出産に関する全国調査）」</a>、<a href={IPSS_CSV_URL} {...ext}>同 図表3-3 グラフデータ（CSV）</a>（いずれも{CHECKED}確認）。「重視＋考慮」の割合は度数から当サイト算出です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所での年収別の成婚率（IBJ 成婚白書）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            IBJの「成婚白書 2024年度版」は、2024年にIBJの結婚相談所ネットワークで活動した男性の成婚率を、年齢層と年収層の組み合わせごとに公表しています。成婚率は成婚者÷（成婚者＋退会者）で、活動中の会員は含まれません。30〜34歳と40〜44歳の、年収500万円以上の区分を転記しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[90px]`}>年齢＼年収</th>{ibjBands.map((b) => <th key={b} className={th}>{b}</th>)}</tr>
              </thead>
              <tbody>
                {ibjRows.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.age}</td>
                    {r.v.map((v, i) => <td key={i} className={`${td} ${i === 3 ? "bg-[#FAF7F2] font-medium" : ""}`}>{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>30〜34歳の男性で年収800〜900万円の方の成婚率は63%で、700〜800万円（65%）とほぼ同じ水準です。900〜1,000万円と1,000万円以上はいずれも54%で、年収が高いほど成婚率が上がり続けるわけではありません。同じ年収800〜900万円でも、40〜44歳では51%と12ポイント低くなります。成婚白書では、この結果について、年収が高ければ必ずしも有利とは限らず、年齢による影響を考慮する必要があると説明しています。</p>
            <p>IBJの「数字でIBJチェック！」によると、男性会員のうち年収800〜999万円の方は11.8%、1,000万円以上の方は12.8%で、合わせて24.6%です（2026年9月時点、合計は当サイト算出）。50代以上を含む全年齢の会員の値のため、上の統計とは対象が異なります。30〜34歳の働く未婚男性（2.9%）より高い割合ですが、会員の年齢構成が異なるため、単純な比較はできません。相談所の選び方は<Link href="/mens/" className={lk}>男性の結婚相談所比較</Link>、料金は<Link href="/compare/" className={lk}>24社の料金比較</Link>のページで整理しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：<a href={HAKUSHO24_PDF_URL} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a> 21ページ 図2_11「年齢層別の年収と成婚率の分布（2024年_男性成婚者）」（図の数値を転記）、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>男女別の年収（いずれも{CHECKED}確認）。図2_11の区分ごとの人数は公表されていません。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">本ページで確認できなかったこと</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li>30歳単独の未婚男性の年収分布（就業構造基本調査の年齢区分は5歳刻みのため、30〜34歳の値で示しています）</li>
            <li>年収別の有配偶率（第40表は配偶関係が「総数」「うち未婚」の2区分のため、死別・離別を含む「結婚経験がある割合」で示しています）</li>
            <li>女性が結婚相手に求める具体的な年収額を尋ねた公的統計</li>
            <li>IBJ成婚白書の2025年データによる年収×年齢別の成婚率（当サイトでは2024年度版の図を使用しています）と、区分ごとの人数</li>
            <li>2022年10月以降の未婚男性の所得分布（次回の就業構造基本調査の公表まで最新値はありません）</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/income-male-600/" className={pill}>年収600万円の男性と婚活</Link>
            <Link href="/knowledge/income-male-1000/" className={pill}>年収1000万円の男性と婚活</Link>
            <Link href="/knowledge/income-male-700/" className={pill}>20代・年収700万円の男性の婚活</Link>
            <Link href="/knowledge/income-male-400/" className={pill}>年収400万円の男性と結婚</Link>
            <Link href="/knowledge/30sai/" className={pill}>30歳で結婚できないと感じたら</Link>
            <Link href="/knowledge/tekireiki/" className={pill}>結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/konkatsu-umakuikanai-dansei/" className={pill}>婚活がうまくいかない30代男性へ</Link>
            <Link href="/knowledge/omiai-shitsumon/" className={pill}>お見合いで聞くこと・控える話題</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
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

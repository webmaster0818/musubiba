import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から当サイトが直接取得して確認（2026-12-19 確認）。
// ・男性看護師・准看護師の人数の推移：厚生労働省「令和６年衛生行政報告例（就業医療関係者）の概況」結果の概要 1 表1（各年末現在、2025年7月29日公表）
//   https://www.mhlw.go.jp/toukei/saikin/hw/eisei/24/dl/kekka1.pdf
//   看護師と准看護師の男性の合計・合計に占める男性の割合・増加数・倍率・増加分に占める男性の割合は当サイトによる計算。
// ・年齢階級別の男性看護師数・看護師に占める男性の割合・病院勤務の割合：衛生行政報告例 令和６年 統計表
//   第８表－１「就業看護師数，実人員－常勤換算・就業場所・性・年齢階級別」（e-Stat statInfId=000040298312、CSV・cp932）。
//   実人員の「総数」「病院」列。統計表の総数（1,363,164人・男118,075人）は概況の表1（1,363,142人・男118,068人）と22人（男7人）異なるため、
//   人数の推移は表1、年齢別の割合は第８表－１で計算した。65歳以上は65〜69歳以降の5区分を当サイトが合算。
// ・未婚率・正規の職員の割合：総務省統計局「令和４年就業構造基本調査」全国編 第25表
//   「男女、配偶関係、年齢、職業、従業者規模、従業上の地位・雇用形態別人口（有業者）－全国」（statInfId=000040077283、fileKind=0 の xlsx）。
//   従業者規模「00_総数」、従業上の地位「0_総数」列。職業「02032_Ｂ133看護師（准看護師を含む）」と「00_総数」。
//   配偶関係は「0_総数」と「1_うち未婚」の2区分のみ。未婚率＝うち未婚÷総数（当サイト計算）。10歳階級は5歳階級の人数を合算してから計算。
//   正規の職員・従業員の割合＝「11_うち正規の職員・従業員」÷「1_うち雇用者」。標本調査の推計値（百人単位）。
// ・賃金：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 第1表（statInfId=000040421116、職種（小分類）「看護師」、企業規模計（10人以上）、男・女）
//   第16表（statInfId=000040421131、職種（特掲）「看護師」、男(規模計)・女(規模計)シート、経験年数計の年齢階級別）。
//   年収の目安＝第1表は きまって支給する現金給与額×12＋年間賞与その他特別給与額、第16表は 所定内給与額×12＋年間賞与その他特別給与額（当サイト計算）。
// ・結婚相手の条件：国立社会保障・人口問題研究所「第17回出生動向基本調査 結果の概要」図表3-3（グラフデータ JNFS17gaiyoFigure3-3.csv、cp932）。
//   対象は「いずれ結婚するつもり」と回答した18〜34歳の未婚者（女性1,388人）。「重視する＋考慮する」は度数から当サイトが計算。
// ・結婚相談所のプロフィール・提出書類：IBJ公式「プロフィール・写真撮影のコツ」「婚活の流れ」「会員検索システム」（2026-12-19 取得）。
// ・確認できなかったこと：看護師だけを取り出した有配偶率・離別率、男性看護師の夜勤の回数（性別の公的統計）、
//   結婚相談所に在籍する男性看護師の人数と成婚率。

const CHECKED = "2026年12月19日";
const MHLW_PAGE_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/eisei/24/";
const MHLW_KEKKA_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/eisei/24/dl/kekka1.pdf";
const EISEI_T8_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040298312";
const SHUGYO_T25_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077283";
const WAGE_T1_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116";
const WAGE_T16_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421131";
const IPSS_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const IPSS_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const IBJ_PROFILE_URL = "https://www.ibjapan.com/success/profile/";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const IBJ_SYSTEM_URL = "https://www.ibjapan.com/reason/method/system/";

// 衛生行政報告例 表1（各年末現在）。合計・割合は当サイト計算
const trend = [
  { year: "2014年末", nurse: "73,968人", jun: "22,877人", sum: "96,845人", ratio: "6.8%" },
  { year: "2016年末", nurse: "84,193人", jun: "22,140人", sum: "106,333人", ratio: "7.2%" },
  { year: "2018年末", nurse: "95,155人", jun: "21,777人", sum: "116,932人", ratio: "7.7%" },
  { year: "2020年末", nurse: "104,365人", jun: "20,726人", sum: "125,091人", ratio: "8.0%" },
  { year: "2022年末", nurse: "112,164人", jun: "18,808人", sum: "130,972人", ratio: "8.4%" },
  { year: "2024年末", nurse: "118,068人", jun: "17,691人", sum: "135,759人", ratio: "8.5%" },
];

// 衛生行政報告例 第８表－１（2024年末、実人員）。割合は当サイト計算
const ages = [
  { age: "25歳未満", male: "8,798人", share: "7.8%", hosp: "96.8%" },
  { age: "25〜29歳", male: "18,359人", share: "10.3%", hosp: "87.8%" },
  { age: "30〜34歳", male: "18,263人", share: "12.3%", hosp: "82.3%" },
  { age: "35〜39歳", male: "18,997人", share: "13.6%", hosp: "80.4%" },
  { age: "40〜44歳", male: "16,918人", share: "10.4%", hosp: "79.2%" },
  { age: "45〜49歳", male: "16,269人", share: "8.7%", hosp: "77.1%" },
  { age: "50〜54歳", male: "10,259人", share: "6.3%", hosp: "74.9%" },
  { age: "55〜59歳", male: "5,203人", share: "4.0%", hosp: "73.6%" },
  { age: "60〜64歳", male: "3,175人", share: "3.8%", hosp: "66.8%" },
  { age: "65歳以上", male: "1,834人", share: "3.1%", hosp: "55.6%" },
  { age: "総数", male: "118,075人", share: "8.7%", hosp: "80.9%" },
];

// 就業構造基本調査 第25表（2022年10月）。未婚率は当サイト計算（未婚÷総数）
const unmarried = [
  { age: "20〜29歳", mn: "69.6%（23,600人／33,900人）", ma: "83.4%", fn: "76.0%", fa: "81.2%" },
  { age: "30〜39歳", mn: "26.8%（12,000人／44,800人）", ma: "41.1%", fn: "25.5%", fa: "35.3%" },
  { age: "40〜49歳", mn: "15.1%（4,700人／31,100人）", ma: "26.3%", fn: "15.7%", fa: "20.5%" },
  { age: "（参考）25〜29歳", mn: "52.6%（10,200人／19,400人）", ma: "75.1%", fn: "61.1%", fa: "70.1%" },
  { age: "（参考）30〜34歳", mn: "31.4%（7,100人／22,600人）", ma: "48.1%", fn: "29.1%", fa: "41.9%" },
  { age: "（参考）35〜39歳", mn: "22.1%（4,900人／22,200人）", ma: "34.9%", fn: "22.1%", fa: "29.3%" },
];

// 賃金構造基本統計調査 第16表（所定内給与額・年間賞与、千円）。年収の目安は当サイト計算
const wages = [
  { age: "20〜24歳", m: "279.8", mb: "485.4", my: "約384万円", fy: "約397万円" },
  { age: "25〜29歳", m: "314.6", mb: "787.6", my: "約456万円", fy: "約452万円" },
  { age: "30〜34歳", m: "322.6", mb: "788.5", my: "約466万円", fy: "約449万円" },
  { age: "35〜39歳", m: "352.4", mb: "1,029.6", my: "約526万円", fy: "約472万円" },
  { age: "40〜44歳", m: "365.3", mb: "1,058.6", my: "約544万円", fy: "約506万円" },
  { age: "45〜49歳", m: "380.0", mb: "1,065.0", my: "約563万円", fy: "約516万円" },
];

// 第17回出生動向基本調査 図表3-3（女性1,388人）。合計は度数から当サイト計算
const conditions = [
  { item: "人がら", a: "87.3%", b: "9.4%", s: "96.7%" },
  { item: "家事・育児の能力や姿勢", a: "68.4%", b: "26.5%", s: "95.0%" },
  { item: "仕事への理解と協力", a: "53.9%", b: "37.5%", s: "91.4%" },
  { item: "経済力", a: "39.0%", b: "51.3%", s: "90.3%" },
  { item: "容姿", a: "24.6%", b: "57.9%", s: "82.4%" },
  { item: "職業", a: "25.9%", b: "53.9%", s: "79.8%" },
  { item: "共通の趣味", a: "24.1%", b: "45.9%", s: "70.0%" },
  { item: "学歴", a: "11.7%", b: "40.7%", s: "52.4%" },
];

export const metadata: Metadata = {
  title: "男性看護師の結婚を統計で確認｜30代の未婚率は26.8%、有業男性全体は41.1%",
  description:
    "令和4年就業構造基本調査で、30代の男性看護師（准看護師を含む）の未婚率は26.8%で、有業男性全体の41.1%を下回ります。男性看護師は2024年末に118,068人で、10年で約1.6倍です。年齢別の人数・年収の目安と結婚相談所での扱いも整理しています。",
  alternates: { canonical: "/knowledge/kangoshi-dansei/" },
};

const faqs = [
  {
    q: "男性看護師は結婚していない人が多いのですか？",
    a: "総務省「令和４年就業構造基本調査」で当サイトが計算すると、30〜39歳の男性看護師（准看護師を含む）の未婚率は26.8%で、同じ年代の有業男性全体（41.1%）を下回っています。40〜49歳でも15.1%で、有業男性全体の26.3%より低い値です。全年齢の未婚率は32.6%で有業男性全体（32.0%）とほぼ同じですが、これは男性看護師に若い年代が多いためです。標本調査の推計値であり、職業が未婚率の差の原因であることを示すものではありません。",
  },
  {
    q: "男性看護師は何人くらいいますか？",
    a: "厚生労働省「令和６年衛生行政報告例（就業医療関係者）」によると、2024年末現在の就業看護師1,363,142人のうち男性は118,068人（8.7%）です。2014年末の73,968人から44,100人増え、約1.6倍になりました（増加数と倍率は当サイトによる計算）。准看護師の男性17,691人を合わせると135,759人です。年代別では35〜39歳で看護師に占める男性の割合が13.6%と最も高くなっています。",
  },
  {
    q: "男性看護師の年収はどのくらいですか？",
    a: "厚生労働省「令和7年賃金構造基本統計調査」の看護師（男、企業規模10人以上）は、平均年齢39.1歳、きまって支給する現金給与額が月385.6千円、年間賞与その他特別給与額が892.8千円です。月額の12か月分と賞与を足すと約552万円になります（当サイトによる計算。夜勤手当などの実際の支給額は勤務先によって異なります）。年齢別では、30〜34歳が約466万円、35〜39歳が約526万円です（所定内給与額と賞与からの目安）。",
  },
  {
    q: "結婚相談所では、看護師という職業はどのように扱われますか？",
    a: "IBJの公式サイトでは、プロフィールの基本情報に「職業」と「年収（男性のみ必須）」が含まれ、会員検索の条件にも「職業」と「年収」があります。入会時の提出書類には「国家資格免許証のコピー（国家資格が必要とする職種のみ）」が挙げられており、看護師免許はこれに当たると考えられます。必要書類の扱いは相談所ごとに異なるため、入会前にご確認ください。",
  },
  {
    q: "結婚相手を選ぶとき、女性は相手の職業をどのくらい重視していますか？",
    a: "国立社会保障・人口問題研究所「第17回出生動向基本調査」（2025年）で、結婚の意思がある18〜34歳の未婚女性のうち、結婚相手の職業を「重視する」人は25.9%、「考慮する」人は53.9%でした。「人がら」（重視87.3%）、「家事・育児の能力や姿勢」（68.4%）、「仕事への理解と協力」（53.9%）を重視する割合のほうが高くなっています。看護師という職業そのものへの評価をたずねた調査ではありません。",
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
  headline: "男性看護師の結婚を統計で確認｜年齢別の未婚率・人数・年収の目安",
  description:
    "令和4年就業構造基本調査の男性看護師の未婚率、令和6年衛生行政報告例の男性看護師数、令和7年賃金構造基本統計調査の年収の目安、第17回出生動向基本調査の結婚相手の条件を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-19",
  dateModified: "2026-12-19",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kangoshi-dansei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "男性看護師の結婚", item: "https://mu-su-bi-ba.com/knowledge/kangoshi-dansei/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const table = "w-full min-w-[560px] text-sm border border-[#E5DCCF]";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeKangoshiDansei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "男性看護師の結婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          男性看護師の結婚を統計で確認｜年齢別の未婚率・人数・年収の目安
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（未婚率は2022年の就業構造基本調査、人数は2024年末の衛生行政報告例、年収は2025年の賃金構造基本統計調査を同日に確認。割合と年収の目安は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />30代・40代の男性看護師の未婚率は、同じ年代の有業男性全体より低い値です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>30〜39歳の男性看護師（准看護師を含む）の未婚率は<strong>26.8%</strong>で、有業男性全体の<strong>41.1%</strong>を下回ります。40〜49歳では15.1%（全体26.3%）です（令和4年就業構造基本調査から当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>男性看護師は2024年末に<strong>118,068人</strong>（看護師の8.7%）で、2014年末から約<strong>1.6倍</strong>に増えました。35〜39歳では看護師の13.6%が男性です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>男性看護師の平均は39.1歳・年収の目安は<strong>約552万円</strong>で、雇用されている男性看護師の<strong>92.9%</strong>が正規の職員です（賃金構造基本統計調査・就業構造基本調査から当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>統計は職業と未婚率の関係を示すもので、個人が結婚できるかどうかを示すものではありません。勤務形態や年代の違いも影響していると考えられます。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>年齢別の未婚率（男性看護師と有業男性全体）</h2>
          <div className={body}>
            <p>
              総務省「令和４年就業構造基本調査」は、職業小分類「看護師（准看護師を含む）」について、男女・年齢別の有業者数と、そのうち未婚の人数を公表しています。当サイトでは、この人数から年齢別の未婚率を計算し、同じ年代の有業男性全体・女性看護師・有業女性全体と並べました。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性看護師</th><th className={th}>有業男性全体</th><th className={th}>女性看護師</th><th className={th}>有業女性全体</th></tr></thead>
                <tbody>
                  {unmarried.map((r) => (
                    <tr key={r.age} className={tr}><td className={td}>{r.age}</td><td className={td}>{r.mn}</td><td className={td}>{r.ma}</td><td className={td}>{r.fn}</td><td className={td}>{r.fa}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20代・30代・40代のいずれでも、男性看護師の未婚率は有業男性全体より低くなっています。30〜39歳では14.3ポイント、40〜49歳では11.2ポイントの差があり、女性看護師（25.5%・15.7%）とほぼ同じ水準です。
            </p>
            <p>
              一方、全年齢をまとめた未婚率は男性看護師32.6%、有業男性全体32.0%でほぼ同じです。男性看護師は20代・30代の割合が高く（有業者129,300人のうち20〜39歳が78,700人）、若い年代ほど未婚の人が多いため、全年齢の値だけで比べると差が見えにくくなります。年代をそろえて比べることをおすすめします。
            </p>
            <p>
              この調査は標本調査で、男性看護師の人数は百人単位の推計値です。5歳階級では1区分あたりの人数が2万人前後と少なく、誤差が大きくなりやすいため、表では10歳階級を主に掲載し、5歳階級は参考値としています。また「未婚」は一度も結婚していない人で、離別・死別の人は未婚に含まれません。この調査の表では有配偶と離別・死別を分けていないため、当サイトでは有配偶率は計算していません。
            </p>
            <p className={src}>出典：<a href={SHUGYO_T25_URL} {...ext}>総務省統計局「令和４年就業構造基本調査」全国編 第25表 男女、配偶関係、年齢、職業、従業者規模、従業上の地位・雇用形態別人口（有業者）（e-Stat）</a>（2022年10月1日現在、{CHECKED}確認）。職業「看護師（准看護師を含む）」と「総数」、従業者規模・従業上の地位は総数。未婚率は「うち未婚」÷「総数」で当サイトが計算し、10歳階級は5歳階級の人数を合算してから計算しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>男性看護師の人数の推移（2014〜2024年末）</h2>
          <div className={body}>
            <p>
              厚生労働省「令和６年衛生行政報告例（就業医療関係者）」によると、2024年末現在の就業看護師1,363,142人のうち男性は118,068人（8.7%）です。2014年末の73,968人から44,100人（59.6%）増えました。同じ期間の女性看護師の増加率は22.9%で、看護師全体の増加数276,363人のうち16.0%を男性が占めています（増加数・増加率・割合は当サイトによる計算）。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年末</th><th className={th}>男性看護師</th><th className={th}>男性准看護師</th><th className={th}>合計</th><th className={th}>看護師・准看護師に占める男性の割合</th></tr></thead>
                <tbody>
                  {trend.map((r) => (
                    <tr key={r.year} className={tr}><td className={td}>{r.year}</td><td className={td}>{r.nurse}</td><td className={td}>{r.jun}</td><td className={td}>{r.sum}</td><td className={td}>{r.ratio}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性の准看護師は2014年末の22,877人から2024年末の17,691人に減っており、男性の看護職の増加は看護師によるものです。准看護師を含めた男性の割合は8.5%で、看護職の9割以上は女性という構成は変わっていません。
            </p>
            <p className={src}>出典：<a href={MHLW_KEKKA_URL} {...ext}>厚生労働省「令和６年衛生行政報告例（就業医療関係者）の概況」結果の概要 1</a> 表1（各年末現在、2025年7月29日公表、<a href={MHLW_PAGE_URL} {...ext}>概況ページ</a>）。{CHECKED}確認。合計と割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>年代別に見た男性看護師の割合と病院勤務</h2>
          <div className={body}>
            <p>
              衛生行政報告例の統計表（第８表－１）で、2024年末現在の看護師を年齢と性別で分けると次のとおりです。看護師に占める男性の割合は30代で高く、35〜39歳では13.6%です。男性看護師の54.6%が40歳未満で、女性看護師の41.2%より若い構成です（割合は当サイトによる計算）。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性看護師</th><th className={th}>その年代の看護師に占める男性の割合</th><th className={th}>男性看護師のうち病院で働く割合</th></tr></thead>
                <tbody>
                  {ages.map((r) => (
                    <tr key={r.age} className={tr}><td className={td}>{r.age}</td><td className={td}>{r.male}</td><td className={td}>{r.share}</td><td className={td}>{r.hosp}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性看護師の80.9%は病院で働いており、女性看護師（64.3%）より病院の割合が高くなっています。病院では夜勤を含む交代制勤務が一般的です。看護師全体の夜勤の実態は<Link href="/knowledge/kangoshi/" className={linkCls}>看護師の出会いと婚活</Link>のページで日本看護協会の調査をもとに紹介しています。性別ごとの夜勤の回数を示す公的な統計は、当サイトでは確認できていません。
            </p>
            <p className={src}>出典：<a href={EISEI_T8_URL} {...ext}>厚生労働省「衛生行政報告例」令和６年 統計表 第８表－１ 就業看護師数，実人員－常勤換算・就業場所・性・年齢階級別（e-Stat）</a>（2024年末現在、実人員、{CHECKED}確認）。統計表の総数は1,363,164人（男118,075人）で、概況の表1と22人（男7人）異なります。65歳以上は5区分の合算、割合はすべて当サイトによる計算です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>雇用形態と年収の目安</h2>
          <div className={body}>
            <p>
              就業構造基本調査によると、雇用されている男性看護師129,300人のうち正規の職員・従業員は120,100人で、<strong>92.9%</strong>です。有業男性全体の雇用者では71.6%、女性看護師では72.8%でした（当サイトによる計算）。
            </p>
            <p>
              厚生労働省「令和7年賃金構造基本統計調査」によると、看護師（男、企業規模10人以上）は平均年齢39.1歳・平均勤続9.1年で、きまって支給する現金給与額は月385.6千円、年間賞与その他特別給与額は892.8千円です。月額の12か月分と賞与を足した年収の目安は<strong>約552万円</strong>で、女性看護師（平均年齢42.5歳）の約521万円を上回ります（当サイトによる計算）。年齢別の目安は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性 所定内給与額（月・千円）</th><th className={th}>男性 年間賞与等（千円）</th><th className={th}>男性 年収の目安</th><th className={th}>女性 年収の目安</th></tr></thead>
                <tbody>
                  {wages.map((r) => (
                    <tr key={r.age} className={tr}><td className={td}>{r.age}</td><td className={td}>{r.m}</td><td className={td}>{r.mb}</td><td className={td}>{r.my}</td><td className={td}>{r.fy}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年齢別の目安は所定内給与額をもとにしているため、時間外勤務手当や深夜勤務手当などは含みません。夜勤の回数や勤務先の規模によって実際の年収は変わります。年収別の結婚経験の割合は<Link href="/knowledge/income-male-400/" className={linkCls}>年収400万円の男性と結婚</Link>のページで紹介しています。
            </p>
            <p className={src}>出典：<a href={WAGE_T1_URL} {...ext}>厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表</a>（職種「看護師」、企業規模計（10人以上）、男・女）、<a href={WAGE_T16_URL} {...ext}>同 第16表</a>（職種（特掲）「看護師」、規模計、経験年数計）、<a href={SHUGYO_T25_URL} {...ext}>総務省「令和４年就業構造基本調査」第25表</a>（e-Stat、{CHECKED}確認）。年収の目安は、第1表はきまって支給する現金給与額×12＋年間賞与その他特別給与額、第16表は所定内給与額×12＋年間賞与その他特別給与額で当サイトが計算しました。正規の職員・従業員の割合は「うち正規の職員・従業員」÷「うち雇用者」です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>未婚女性が結婚相手に求める条件（第17回出生動向基本調査）</h2>
          <div className={body}>
            <p>
              国立社会保障・人口問題研究所「第17回出生動向基本調査」（2025年）は、結婚の意思がある18〜34歳の未婚者に、結婚相手の条件として各項目を重視するか・考慮するかをたずねています。女性1,388人の回答は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>条件</th><th className={th}>重視する</th><th className={th}>考慮する</th><th className={th}>重視する＋考慮する</th></tr></thead>
                <tbody>
                  {conditions.map((r) => (
                    <tr key={r.item} className={tr}><td className={td}>{r.item}</td><td className={td}>{r.a}</td><td className={td}>{r.b}</td><td className={td}>{r.s}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「職業」を重視する女性は25.9%で、「人がら」（87.3%）、「家事・育児の能力や姿勢」（68.4%）、「仕事への理解と協力」（53.9%）を重視する割合のほうが高くなっています。交代勤務がある場合は、勤務の組み方や家事・育児の分担の考え方をお相手と早めに共有しておくと、お互いの理解につながると考えられます。この調査は職業ごとの評価をたずねたものではないため、看護師という職業がどう受け止められるかは示していません。
            </p>
            <p className={src}>出典：国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_PDF_URL} {...ext}>結果の概要</a> 図表3-3・<a href={IPSS_DATA_URL} {...ext}>グラフデータ</a>（対象は「いずれ結婚するつもり」と回答した18〜34歳の未婚者、{CHECKED}確認）。「重視する＋考慮する」は度数から当サイトが計算しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>結婚相談所で職業と年収が扱われる場面</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟）の公式サイトでは、職業と年収は次のように扱われています（{CHECKED}確認）。
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>プロフィールの基本情報の主な内容に「職業」と「年収（男性のみ必須）」があります（<a href={IBJ_PROFILE_URL} {...ext}>プロフィール・写真撮影のコツ</a>）。</li>
              <li>会員検索の主な検索条件に「年収」「職業」が含まれています（<a href={IBJ_SYSTEM_URL} {...ext}>会員検索システム</a>）。</li>
              <li>提出が必要になる書類として、独身証明書・収入証明書・本人確認書類・現住所証明書・卒業証明書（短大以上の教育機関を卒業された方のみ）・「国家資格免許証のコピー（国家資格が必要とする職種のみ）」が挙げられています（<a href={IBJ_FLOW_URL} {...ext}>婚活の流れ</a>）。看護師・准看護師の免許はこの国家資格に当たると考えられます。</li>
            </ul>
            <p>
              書類で職業と年収が確認されるため、プロフィールに載る情報の確かさを重視する方には、結婚相談所の仕組みが合う場合があります。プロフィールの項目と見られる範囲は<Link href="/knowledge/ibj-profile/" className={linkCls}>IBJのプロフィールの項目</Link>で、料金は<Link href="/knowledge/cost/" className={linkCls}>結婚相談所の料金</Link>で紹介しています。お見合いの日程の調整方法や平日・夜間の対応は相談所によって異なるため、勤務表が出る時期とあわせて無料相談でご確認ください。
            </p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>男性看護師の有配偶率・離別率</strong>：就業構造基本調査の第25表は配偶関係を「総数」と「うち未婚」の2区分で公表しているため、計算していません。令和2年国勢調査の職業別の配偶関係の表は中分類「保健医療従事者」までで、医師や薬剤師なども含まれるため掲載していません。</li>
              <li><strong>男性看護師の夜勤の回数・勤務形態</strong>：性別に分けた公的な統計は確認できませんでした。</li>
              <li><strong>結婚相談所に在籍する男性看護師の人数と成婚率</strong>：当サイトが確認したIBJの公式ページ（プロフィール・婚活の流れ・会員検索システム）には、職業別の会員数・成婚率の記載はありませんでした。</li>
              <li><strong>未婚率の差の理由</strong>：統計は人数を示すもので、職業が結婚に影響しているかどうかは分かりません。学歴・勤務地・年代の構成など、ほかの要因も含まれます。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kangoshi/" className={pill}>看護師の出会いと婚活</Link>
            <Link href="/knowledge/rigaku-ryouhoushi/" className={pill}>理学療法士の婚活</Link>
            <Link href="/knowledge/income-male-400/" className={pill}>年収400万円の男性と結婚</Link>
            <Link href="/knowledge/kekkon-fuan-dansei/" className={pill}>結婚できる気がしない男性へ</Link>
            <Link href="/knowledge/ibj-profile/" className={pill}>IBJのプロフィールの項目</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>よくある質問</h2>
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

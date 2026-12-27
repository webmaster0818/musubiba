import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, oneYearTotal, yen } from "@/data/fees";

// 数値はすべて一次統計・公式公表値から転記・計算（2026-12-27 に e-Stat から直接取得して確認）。
// ■ 国勢調査（各歳別の配偶関係・男性）
// ・令和7年（2025年）国勢調査 人口等基本集計【不詳補完値】第4-1表 e-Stat statInfId=000040506664（fileKind=0 で xlsx）。全国・国籍総数・男。
//   未婚率＝未婚÷（総数−配偶関係「不詳」）×100（当サイト計算）。35歳 299,404÷(656,479−1)=45.61%。
//   33歳 50.44・34歳 47.88・36歳 43.52・37歳 41.62・38歳 39.87・39歳 38.48・40歳 36.83（270,436÷(734,196−5)）。
//   35歳の離別 2.66%（同式）。女性35歳の未婚率 33.57%（参考）。
// ・令和2年（2020年）国勢調査 人口等基本集計【不詳補完値】第4-2表 e-Stat statInfId=000040317856（構成比をそのまま転記）。
//   男性 33歳 48.37603・34歳 45.55625・35歳 42.81954・36歳 40.28118・37歳 38.42062・38歳 36.78966・39歳 35.41886・40歳 34.1521。30歳 59.87847。
// ・同じ世代の5年後（当サイト計算）：2025年の40歳の未婚率÷2020年の35歳の未婚率＝36.834÷42.820=86.0%。
//   30歳→35歳は 45.608÷59.878=76.2%（/knowledge/30sai/ と同じ計算）。死亡・国際移動・推計方法の違いは考慮していない目安。
// ■ 人口動態統計（2025年・確定数）
// ・保管統計表 婚姻 第1表「婚姻件数，届出時の年齢（各歳）・夫－妻・初婚－再婚別」e-Stat statInfId=000040503822（fileKind=1 で CSV、cp932）。
//   夫－初婚：35歳 11,564・36歳 9,799・37歳 8,135・38歳 6,961・39歳 6,270・40歳 5,049。初婚の総数 403,606（年齢不詳1を含む）。
//   35〜39歳 計 42,729（10.6%）、35歳以上 計 76,947（19.1%）、40歳以上 34,218（8.5%）。夫－再婚 35歳 2,767。平均婚姻年齢 夫初婚 30.8歳。
//   35歳の初婚件数÷国勢調査の35歳の未婚者数＝11,564÷299,404=3.9%（約26人に1人）。40歳は 5,049÷270,436=1.9%。出典と時点が異なる参考値。
// ・中巻 婚姻 第5表「婚姻件数（当該年に結婚生活に入り届け出たもの），夫妻の初婚－再婚の組合せ・妻の年齢（各歳）・夫の年齢（各歳）別」
//   e-Stat statInfId=000040503722（fileKind=1 で CSV）。年齢は結婚式または同居を始めたときのうち早いほう。
//   「夫－初婚*妻－初婚」と「夫－初婚*妻－再婚」の2区分を合算した、夫35歳の列：計 7,622。
//   妻29歳以下 1,916（25.1%）・30〜34歳 3,441（45.1%）・35歳 865（11.3%）・36歳以上 1,400（18.4%）。妻の年齢の中央値 33歳。うち妻が再婚 833（10.9%）。
// ■ IBJ「成婚白書」（当サイトが 2026-12-25 に PDF で確認した値を転記。本ページ作成日には再取得していない）
// ・2024年度版 p.19 図2_7 年齢層ごとの成婚率（男性）29歳以下 42.5・30〜34歳 49.0・35〜39歳 46.2・40〜44歳 39.0・45歳以上 23.6。
//   成婚率＝成婚者÷（成婚者＋退会者）（p.14）。/knowledge/seikonritsu-40dai-josei/ のコメント参照。
// ・2023年度版 p.36 年齢別の成婚者像（男性35〜39歳・中央値）：在籍11か月・お見合い12回（/knowledge/omiai-30dai/ 参照）。
// ■ 結婚相談所の費用：data/fees.ts から oneYearTotal() で動的に算出（30sai と同じ）。

const ESTAT_R7_41_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506664";
const ESTAT_R2_42_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040317856";
const VITAL_1_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040503822";
const VITAL_5_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040503722";
const H24 = "https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf";
const H23 = "https://www.ibjapan.jp/information/wp-content/uploads/2024/04/2023IBJseikon_hakusyo.pdf";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 未婚の割合（男性・%）。2025年は第4-1表から当サイト計算、2020年は第4-2表の構成比
const mikon = [
  { age: 33, m25: "50.4", m20: "48.4" },
  { age: 34, m25: "47.9", m20: "45.6" },
  { age: 35, m25: "45.6", m20: "42.8" },
  { age: 36, m25: "43.5", m20: "40.3" },
  { age: 37, m25: "41.6", m20: "38.4" },
  { age: 38, m25: "39.9", m20: "36.8" },
  { age: 39, m25: "38.5", m20: "35.4" },
  { age: 40, m25: "36.8", m20: "34.2" },
];

// 人口動態統計 2025年 婚姻 第1表（夫の初婚・届出時の年齢）
const first = [
  { age: 35, n: 11564 },
  { age: 36, n: 9799 },
  { age: 37, n: 8135 },
  { age: 38, n: 6961 },
  { age: 39, n: 6270 },
  { age: 40, n: 5049 },
];
const HUSBAND_FIRST = 403606;
const H_3539 = 42729;
const H_35PLUS = 76947;
const H_40PLUS = 34218;

// 中巻 婚姻 第5表（夫が初婚・結婚生活に入ったとき35歳）の妻の年齢
const WIFE_TOTAL = 7622;
const wife = [
  { label: "29歳以下", n: 1916 },
  { label: "30〜34歳", n: 3441 },
  { label: "35歳（同い年）", n: 865 },
  { label: "36歳以上（年上）", n: 1400 },
];

// IBJ 成婚白書 2024年度版 図2_7（男性の成婚率・%）
const ibj = [
  { age: "29歳以下", r: "42.5" },
  { age: "30〜34歳", r: "49.0" },
  { age: "35〜39歳", r: "46.2" },
  { age: "40〜44歳", r: "39.0" },
  { age: "45歳以上", r: "23.6" },
];

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);

const totals = FEES.map((f) => oneYearTotal(f.slug)).filter((n): n is number => n !== null).sort((a, b) => a - b);
const median = (xs: number[]) => (xs.length % 2 ? xs[(xs.length - 1) / 2] : (xs[xs.length / 2 - 1] + xs[xs.length / 2]) / 2);

const TITLE = "35歳の男性は結婚できない？35歳の未婚は45.6%、初婚の夫の19.1%は35歳以上【国勢調査・人口動態統計】";
const DESCRIPTION =
  "2025年の国勢調査では、35歳の男性の未婚の割合は45.6%でした。同年に初婚した夫の19.1%は35歳以上です。35歳で初婚した男性の妻の年齢、35歳で未婚だった男性の5年後、結婚相談所の35〜39歳の成婚率を公的統計とIBJの公表値で整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/35sai-dansei/" },
};

const faqs = [
  {
    q: "35歳で未婚の男性はどのくらいいますか？",
    a: "令和7年（2025年）国勢調査の不詳補完値では、35歳の男性の未婚の割合は45.6%で、人数は299,404人でした。2020年の35歳（42.8%）より2.8ポイント高くなっています（当サイト算出）。35歳の男性のおよそ2人に1人弱が未婚です。",
  },
  {
    q: "35歳を過ぎてから初婚する男性はいますか？",
    a: "厚生労働省の人口動態統計（2025年・確定数）では、初婚の夫403,606人のうち76,947人（19.1%）が、婚姻届を出したときに35歳以上でした。35〜39歳が42,729人（10.6%）、40歳以上が34,218人（8.5%）です（割合は当サイト算出）。",
  },
  {
    q: "35歳で結婚した男性の妻は何歳くらいですか？",
    a: "人口動態統計の中巻 婚姻 第5表（2025年に結婚生活に入り届け出た夫婦）で、結婚生活に入ったときに35歳で初婚だった夫7,622人を見ると、妻が29歳以下は25.1%、30〜34歳は45.1%、同い年の35歳は11.3%、36歳以上は18.4%でした。妻の年齢の中央値は33歳です（当サイト算出）。",
  },
  {
    q: "35歳で未婚だった男性は、5年後までにどのくらい結婚していますか？",
    a: "2020年の国勢調査で35歳だった男性の未婚の割合は42.8%、同じ世代が40歳になった2025年は36.8%でした。2020年に35歳で未婚だった男性のうち、2025年も未婚の人は約86%と計算され、約7人に1人が5年の間に結婚した計算になります（当サイト算出の目安）。30歳から35歳の5年間（約4人に1人）より低い水準です。",
  },
  {
    q: "結婚相談所での35〜39歳の男性の成婚率はどのくらいですか？",
    a: "IBJの成婚白書（2024年度版）では、35〜39歳の男性の成婚率は46.2%で、30〜34歳（49.0%）と大きな差はありませんでした。40〜44歳では39.0%です。成婚率は成婚退会した人と成婚せずに退会した人の合計に占める成婚者の割合で、IBJ加盟相談所の会員の値です。",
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
  headline: "35歳の男性の結婚の状況｜35歳の未婚率と、35歳以上で初婚した男性の割合",
  description: "国勢調査の各歳別の未婚率、人口動態統計の各歳別の初婚件数と夫妻の年齢の組合せ、IBJ成婚白書の年齢層別の成婚率をもとに、35歳の男性の結婚の状況を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/35sai-dansei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "35歳の男性の結婚の状況", item: "https://mu-su-bi-ba.com/knowledge/35sai-dansei/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const lnk = "text-[#A08447] underline";

export default function Knowledge35saiDansei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "35歳の男性の結婚の状況" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          35歳の男性は結婚できない？35歳の未婚率と、35歳以上で初婚した男性の割合
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月27日（公的統計は同日にe-Statで確認。IBJ成婚白書の値は2026年12月25日に当サイトが確認したもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />35歳の男性の未婚は45.6%で、初婚の夫の約5人に1人は35歳以上です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和7年（2025年）国勢調査では、<strong>35歳の男性の未婚の割合は45.6%</strong>（299,404人）でした。2020年の35歳（42.8%）より2.8ポイント高くなっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年に初婚の婚姻届を出した夫のうち、<strong>35歳以上は{pct(H_35PLUS, HUSBAND_FIRST)}%</strong>（{fmt(H_35PLUS)}人）でした（人口動態統計・確定数。割合は当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>35歳で初婚した夫の妻は、<strong>30〜34歳が45.1%、29歳以下が25.1%</strong>で、年下の妻が約7割でした。妻の年齢の中央値は33歳です（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>一方、35歳で未婚だった男性が5年後までに結婚した割合は<strong>約7人に1人</strong>の計算で、30〜35歳の5年間（約4人に1人）より低くなります。結婚を希望する場合は、出会いの件数を早めに増やすことが現実的な対策です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">33〜40歳の男性の未婚の割合（各歳・国勢調査）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            各歳の男性人口のうち、一度も結婚したことがない人の割合です。2025年の値は、総務省統計局の人口（不詳補完値）から「未婚÷（総数−配偶関係不詳）」で当サイトが計算しました。2020年の値は統計局が公表している構成比です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性 2025年</th><th className={th}>男性 2020年</th></tr></thead>
              <tbody>
                {mikon.map((r) => (
                  <tr key={r.age} className={`border-t border-[#E5DCCF]${r.age === 35 ? " bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td}${r.age === 35 ? " font-medium" : ""}`}>{r.age}歳</td>
                    <td className={`${td}${r.age === 35 ? " font-medium" : ""}`}>{r.m25}%</td>
                    <td className={td}>{r.m20}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>未婚の割合は1歳上がるごとに1.4〜2.6ポイントずつ下がり、40歳では36.8%です。どの年齢も2020年より2.0〜3.2ポイント高く、35歳で未婚の男性は5年前より増えています。同じ35歳の女性の未婚の割合は33.6%で、男性より12ポイント低い水準です（いずれも当サイト算出）。</p>
            <p>35歳の男性のうち離別（離婚して再婚していない人）は2.7%でした。再婚の状況は<Link href="/knowledge/saikon-30dai/" className={lnk}>30代の再婚</Link>のページで整理しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：総務省統計局「令和7年国勢調査 人口等基本集計」不詳補完値 <a href={ESTAT_R7_41_URL} {...ext}>第4-1表</a>、「令和2年国勢調査 人口等基本集計」不詳補完値 <a href={ESTAT_R2_42_URL} {...ext}>第4-2表</a>（いずれも全国・国籍総数、e-Stat。2026年12月27日確認）。不詳補完値は、配偶関係などが不詳の人を統計局が補完した値です。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">35歳で未婚だった男性の5年後（同じ世代の比較）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            2020年の国勢調査で35歳だった人は、2025年の調査では40歳です。同じ世代の未婚の割合を2つの調査で比べると、5年の間に結婚した人の目安が分かります。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>世代（男性）</th><th className={th}>2020年の未婚の割合</th><th className={th}>2025年の未婚の割合</th><th className={th}>5年後も未婚の人の割合（目安）</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]"><td className={`${td} font-medium`}>2020年に35歳</td><td className={td}>42.8%</td><td className={td}>36.8%（40歳）</td><td className={`${td} font-medium`}>86.0%</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={td}>2020年に30歳（参考）</td><td className={td}>59.9%</td><td className={td}>45.6%（35歳）</td><td className={td}>76.2%</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>2020年に35歳で未婚だった男性のうち、2025年も未婚の人は約86%と計算されます。<strong>35歳で未婚だった男性の約7人に1人が40歳までに結婚</strong>した計算です。30歳で未婚だった男性では約4人に1人が35歳までに結婚しており、35歳からの5年間は結婚する人の割合が下がります。</p>
            <p>「5年後も未婚の人の割合」は、2025年の未婚の割合を2020年の未婚の割合で割った当サイトの計算値です。死亡や国外との移動、調査ごとの補完の違いを考慮していないため、目安としてご覧ください。30歳の場合の詳しい比較は<Link href="/knowledge/30sai/" className={lnk}>30歳の結婚の状況</Link>のページにあります。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：総務省統計局「令和2年国勢調査」不詳補完値 <a href={ESTAT_R2_42_URL} {...ext}>第4-2表</a>、「令和7年国勢調査」不詳補完値 <a href={ESTAT_R7_41_URL} {...ext}>第4-1表</a>（e-Stat。2026年12月27日確認）。比率は当サイト算出です。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">35〜40歳で初婚した男性の数（2025年）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            厚生労働省の人口動態統計（確定数）の保管統計表から、婚姻届を出したときの年齢が35〜40歳の夫の初婚の件数を抜き出しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>届出時の年齢</th><th className={th}>夫 初婚（2025年）</th><th className={th}>初婚の夫全体に占める割合</th></tr></thead>
              <tbody>
                {first.map((r) => (
                  <tr key={r.age} className={`border-t border-[#E5DCCF]${r.age === 35 ? " bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td}${r.age === 35 ? " font-medium" : ""}`}>{r.age}歳</td>
                    <td className={td}>{fmt(r.n)}人</td><td className={td}>{pct(r.n, HUSBAND_FIRST)}%</td>
                  </tr>
                ))}
                <tr className="border-t border-[#E5DCCF]"><td className={td}>35〜39歳 計</td><td className={td}>{fmt(H_3539)}人</td><td className={td}>{pct(H_3539, HUSBAND_FIRST)}%</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={td}>40歳以上 計</td><td className={td}>{fmt(H_40PLUS)}人</td><td className={td}>{pct(H_40PLUS, HUSBAND_FIRST)}%</td></tr>
                <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]"><td className={`${td} font-medium`}>35歳以上 計</td><td className={`${td} font-medium`}>{fmt(H_35PLUS)}人</td><td className={`${td} font-medium`}>{pct(H_35PLUS, HUSBAND_FIRST)}%</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>2025年に35歳で初婚した夫は11,564人で、30歳（29,255人）の約4割です。届出時の平均初婚年齢は夫30.8歳でした。同じ年に35歳で再婚した夫は2,767人です。</p>
            <p>参考として、35歳で初婚した夫の人数を、2025年の国勢調査の35歳の未婚男性の人数で割ると約3.9%（約26人に1人）、40歳では約1.9%（約53人に1人）になります。調査の時点と方法が異なる2つの統計を組み合わせた当サイトの概算です。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：厚生労働省「人口動態統計（確定数）」保管統計表 <a href={VITAL_1_URL} {...ext}>婚姻 第1表「婚姻件数，届出時の年齢（各歳）・夫－妻・初婚－再婚別」</a>（令和7年、e-Stat。2026年12月27日確認）。合計・割合は当サイト算出です。初婚の総数には年齢不詳（1件）を含みます。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">35歳で初婚した男性の妻の年齢</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            人口動態統計の中巻には、夫と妻の年齢を各歳で組み合わせた表があります。2025年に結婚生活に入り届け出た夫婦のうち、結婚生活に入ったときに35歳で初婚だった夫7,622人について、妻の年齢を集計しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>妻の年齢</th><th className={th}>人数</th><th className={th}>割合</th></tr></thead>
              <tbody>
                {wife.map((r) => (
                  <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={td}>{r.label}</td><td className={td}>{fmt(r.n)}人</td><td className={td}>{pct(r.n, WIFE_TOTAL)}%</td></tr>
                ))}
                <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]"><td className={`${td} font-medium`}>計</td><td className={`${td} font-medium`}>{fmt(WIFE_TOTAL)}人</td><td className={`${td} font-medium`}>100%</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>妻が年下の夫婦は70.3%で、そのうち30〜34歳が最も多くなっています。妻の年齢の中央値は33歳で、同い年（11.3%）や年上の妻（18.4%）も合わせて約3割です。妻が再婚だった夫婦は833組（10.9%）でした（いずれも当サイト算出）。</p>
            <p>この表の年齢は「結婚式をあげたとき、または同居を始めたときのうち早いほう」で、婚姻届を出したときの年齢とは異なります。夫婦の年齢差の全体像は<Link href="/knowledge/toshinosa/" className={lnk}>夫婦の年齢差</Link>のページで整理しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：厚生労働省「人口動態統計（確定数）」<a href={VITAL_5_URL} {...ext}>中巻 婚姻 第5表「婚姻件数（当該年に結婚生活に入り届け出たもの），夫妻の初婚－再婚の組合せ・妻の結婚生活に入ったときの年齢（各歳）・夫の結婚生活に入ったときの年齢（各歳）別」</a>（令和7年、e-Stat。2026年12月27日確認）。「夫－初婚・妻－初婚」と「夫－初婚・妻－再婚」の2区分を当サイトが合算しました。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所での35〜39歳の男性の成婚率（IBJ）</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[360px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>男性の年齢層</th><th className={th}>成婚率（2024年度）</th></tr></thead>
              <tbody>
                {ibj.map((r) => (
                  <tr key={r.age} className={`border-t border-[#E5DCCF]${r.age === "35〜39歳" ? " bg-[#FAF7F2]" : ""}`}><td className={`${td}${r.age === "35〜39歳" ? " font-medium" : ""}`}>{r.age}</td><td className={`${td}${r.age === "35〜39歳" ? " font-medium" : ""}`}>{r.r}%</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>IBJの成婚白書（2024年度版）では、35〜39歳の男性の成婚率は46.2%で、30〜34歳（49.0%）との差は2.8ポイントでした。40〜44歳では39.0%、45歳以上では23.6%に下がります。成婚率は「成婚者÷（成婚者＋成婚せずに退会した人）」で、IBJ加盟相談所の会員の値です。</p>
            <p>同じ成婚白書の2023年度版では、35〜39歳で成婚した男性の在籍期間は11か月、お見合いの回数は12回（いずれも中央値）でした。お見合いの回数と費用の試算は<Link href="/knowledge/omiai-30dai/" className={lnk}>30代のお見合いの回数</Link>のページで整理しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={H24} {...ext}>IBJ「成婚白書 2024年度版」</a> p.19 図2_7、<a href={H23} {...ext}>同 2023年度版</a> p.36（いずれも当サイトが2026年12月25日に確認）。他の連盟・相談所の会員には当てはまらない場合があります。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">35歳の男性が結婚相談所を使う場合の確認点</h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>費用の総額</strong>：当サイトが公式サイトで料金を確認している24社のうち、初期費用・月会費・成婚料をすべて公表している{totals.length}社で、1年で成婚退会した場合の総額（初期費用＋月会費×12か月＋成婚料）は{yen(totals[0])}〜{yen(totals[totals.length - 1])}、中央値は{yen(median(totals))}でした（当サイトの料金データから算出）。各社の内訳は<Link href="/knowledge/cost/" className={lnk}>結婚相談所の料金比較</Link>をご覧ください。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>入会の条件</strong>：男性には年収や安定した収入を入会条件とする相談所があります。年齢の上限とあわせて<Link href="/knowledge/nyukai-nenrei/" className={lnk}>結婚相談所に入会できる年齢</Link>でご確認ください。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>希望する相手の年齢幅</strong>：上の表のとおり、35歳で初婚した男性の妻は30〜34歳が最も多い一方、同い年・年上も約3割です。年齢幅を広げると申し込める人数が変わるため、無料相談で年齢幅ごとの会員数を確認すると見通しを立てやすくなります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>成婚率の表記</strong>：成婚率は相談所ごとに定義と分母が異なります。見方は<Link href="/knowledge/seikon-ritsu/" className={lnk}>成婚率の見方</Link>で解説しています。</span></li>
          </ul>
        </section>

        <A8Banner ad="hajimete" />

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/30sai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30歳の結婚の状況</Link>
            <Link href="/knowledge/40s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">40代の婚活の現状</Link>
            <Link href="/compare/30s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30代向けの相談所比較</Link>
            <Link href="/knowledge/kekkon-fuan-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚できる気がしない男性へ</Link>
            <Link href="/knowledge/omiai-30dai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30代のお見合いの回数</Link>
            <Link href="/knowledge/toshinosa/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">夫婦の年齢差</Link>
            <Link href="/knowledge/30s-deai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30代の出会いの場の比較</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">24社の料金比較</Link>
            <Link href="/compare/sunmarie-vs-ibj-members/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">サンマリエとIBJメンバーズの比較</Link>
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

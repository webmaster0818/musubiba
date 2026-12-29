import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-04 確認）。
// ・未婚男性の所得階級別人数、所得階級別の男性有業者数と未婚者数：総務省「令和4年就業構造基本調査」全国編 人口・就業に関する統計表 第40表
//   「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」（e-Stat statInfId=000040077301、
//   fileKind=0 で xlsx を取得。fileKind=4 は「ページが見つかりません」が返った）。教育＝総数の列を使用。
//   この表の配偶関係は「総数」と「うち未婚」の2区分のみで、有配偶・死別・離別の内訳はない。そのため本ページの「結婚経験がある割合」は（総数－未婚）÷総数で、
//   有配偶率ではない（死別・離別を含む）。割合の分母は所得不詳を除く所得階級の合計。合計・割合はすべて当サイト算出
// ・男性の給与階級別給与所得者数（令和3年分・令和7年分）・男性の平均給与597万円・男性給与所得者2,934万人・400万円超500万円以下が最多（487万人・16.6%）：
//   国税庁「令和7年分 民間給与実態統計調査」（2025_001.pdf、2026-12-28 確認。令和6年分から更新）第1部 概要・第16表「給与階級別給与所得者数・構成割合」。400万円超の人数・割合は当サイト算出
// ・男性の年齢階層別平均給与（25〜29歳4,596千円・30〜34歳5,287千円・35〜39歳5,977千円・40〜44歳6,478千円・45〜49歳6,826千円）：同 統計表（全国計表 2025_10.xlsx）第10表 その3 平均給与「合計」行
// ・リングベルの入会資格（男性20〜49歳・年収500万円以上かつ安定した職業・収入証明書で確認）、収入証明は1年分の書類で見込み年収は不可：公式トップ・公式FAQ
// ・IBJメンバーズの入会資格（男性25〜44歳・年齢とエリア別の年収基準・昨年度1年間の収入が対象・資産3,000万円以上は対象・男性のパート/アルバイトは対象外、
//   女性20〜39歳・年収250万円以上）：公式「よくあるご質問」。公式サイトは2026年12月4日にリニューアルしており、当サイトの /review/ibj-members/ も同日に新条件へ更新済み。
//   旧条件（男性25〜49歳・20代400万円以上〜40代600万円以上、2026年10月24日確認）とは異なる
// ・エン婚活エージェントの入会資格（定職に就いていて安定した収入があること（男性の場合のみ）・男性は年収証明書必須）：公式「よくある質問」。年収の金額基準の記載はない
// ・IBJの男性会員の年収分布（2026年9月時点）：IBJ「数字でIBJチェック！」男女別の年収。400万円以上の合計は当サイト算出
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・確認できなかったこと：所得階級別の有配偶率（第40表に有配偶の区分がない）、結婚相談所の成婚者の年収分布（各社・IBJとも公表なし）、
//   年収が結婚に与える因果関係（統計は同時点の分布のみ）、IBJ男性会員の年収区分「~399万円」の下限（グラフでは300万円未満の次の区分として表示）

const ES_T40 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077301";
const NTA_URL = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm";
const NTA_PDF = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf";
const NTA_T10 = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/excel/2025_10.xlsx";
const RINGBELL_URL = "https://ringbell-marriage.com/";
const RINGBELL_FAQ = "https://ringbell-marriage.com/faq";
const IBJM_FAQ = "https://www.loungemembers.com/faq";
const EN_FAQ = "https://en-konkatsu.com/faq/";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 就業構造基本調査 第40表（男・未婚・有業者）。known＝所得不詳を除く人数。
// ge4＝400万円以上、ge5＝500万円以上、all4＝男性有業者全体（既婚等を含む）の400万円以上の割合、reg4＝正規の職員・従業員の未婚男性の400万円以上の割合
const single = [
  { age: "25〜29歳", total: 2200100, known: 2163700, ge4: 686700, ge4p: "31.7", ge5: 258700, ge5p: "12.0", all4: "37.3", reg4: "38.5" },
  { age: "30〜34歳", total: 1447600, known: 1417500, ge4: 562800, ge4p: "39.7", ge5: 292800, ge5p: "20.7", all4: "55.9", reg4: "49.0" },
  { age: "35〜39歳", total: 1185400, known: 1147900, ge4: 484600, ge4p: "42.2", ge5: 277000, ge5p: "24.1", all4: "63.3", reg4: "52.5" },
  { age: "40〜44歳", total: 1040700, known: 1004400, ge4: 417200, ge4p: "41.5", ge5: 249800, ge5p: "24.9", all4: "67.0", reg4: "53.8" },
];

// 同 第40表（男・有業者・従業上の地位総数）。所得階級別に、結婚経験がある人（総数－未婚）の割合（%）
const brackets = ["200万円未満", "200〜299万円", "300〜399万円", "400〜499万円", "500〜599万円", "600〜699万円", "700万円以上"];
const married = [
  { age: "25〜29歳", v: ["9.3", "15.4", "24.0", "33.2", "42.0", "38.1", "39.9"] },
  { age: "30〜34歳", v: ["20.0", "28.7", "44.7", "58.3", "68.1", "73.5", "74.1"] },
  { age: "35〜39歳", v: ["32.1", "42.1", "54.8", "67.0", "77.8", "80.4", "85.3"] },
  { age: "40〜44歳", v: ["37.8", "47.7", "61.6", "73.6", "80.0", "85.8", "90.5"] },
];

// 民間給与実態統計調査 第16表（男・令和7年分、千人・%）
const ntaDist = [
  { label: "300万円以下", n: 5276, p: "18.0" },
  { label: "300万円超 400万円以下", n: 3950, p: "13.5" },
  { label: "400万円超 500万円以下", n: 4867, p: "16.6" },
  { label: "500万円超 600万円以下", n: 4274, p: "14.6" },
  { label: "600万円超 700万円以下", n: 3100, p: "10.6" },
  { label: "700万円超 1,000万円以下", n: 4871, p: "16.6" },
  { label: "1,000万円超", n: 2999, p: "10.2" },
];

// 同 第10表 その3（男・合計、千円）
const ntaAge = [
  { age: "25〜29歳", avg: 4596 },
  { age: "30〜34歳", avg: 5287 },
  { age: "35〜39歳", avg: 5977 },
  { age: "40〜44歳", avg: 6478 },
  { age: "45〜49歳", avg: 6826 },
];

export const metadata: Metadata = {
  title: "年収400万円の男性と結婚｜30代前半の未婚男性の39.7%が400万円以上・年収別の結婚経験の割合【統計】",
  description:
    "総務省の令和4年就業構造基本調査から、30〜34歳の未婚男性（有業者）のうち年収400万円以上は39.7%と当サイトで算出しました。年収別の結婚経験の割合、国税庁の男性の給与分布、結婚相談所の男性の年収条件を整理しています。",
  alternates: { canonical: "/knowledge/income-male-400/" },
};

const faqs = [
  {
    q: "年収400万円の男性は結婚できますか？",
    a: "統計上、年収400万円台で結婚している男性は多くいます。総務省の令和4年就業構造基本調査では、主な仕事からの年間収入が400〜499万円の男性有業者のうち、結婚経験がある方（有配偶・死別・離別）の割合は30〜34歳で58.3%、35〜39歳で67.0%でした（当サイト算出）。ただし、年収が高い階級ほどこの割合は高く、統計は年収と結婚の因果関係を示すものではありません。",
  },
  {
    q: "年収400万円以上の未婚男性はどのくらいいますか？",
    a: "同調査で当サイトが算出したところ、働いている未婚男性のうち年収400万円以上の方は、25〜29歳で31.7%、30〜34歳で39.7%、35〜39歳で42.2%、40〜44歳で41.5%でした。25〜44歳の合計では37.5%（約215万人）です。割合は所得が不詳の方を除いて算出しています。",
  },
  {
    q: "男性の年収400万円は平均と比べて低いですか？",
    a: "国税庁の令和7年分民間給与実態統計調査では、1年を通じて勤務した男性の平均給与は597万円で、年間給与400万円超500万円以下の方が487万人（16.6%）ともっとも多い層です。年齢階層別の男性の平均給与は25〜29歳が459.6万円、30〜34歳が528.7万円で、20代後半では400万円台後半が平均に近い水準です。",
  },
  {
    q: "年収400万円で入会できる結婚相談所はありますか？",
    a: "あります。ただし年収条件は相談所ごとに異なります。2026年12月4日に当サイトが公式サイトで確認したところ、エン婚活エージェントは男性に「定職に就いていて、安定した収入があること」を求めており、年収の金額基準は記載されていませんでした。IBJメンバーズは年齢とエリアで基準が変わり、400万円以上で対象となるのは名古屋・大阪・神戸・福岡の各店の25〜29歳です（神戸店は2026年12月末で営業を終了し、大阪店へ統合）。リングベルは男性の年収500万円以上を入会資格としています。",
  },
  {
    q: "結婚相談所の男性会員の年収はどのくらいですか？",
    a: "IBJは「数字でIBJチェック！」で男性会員の年収分布を公表しており（2026年9月時点）、400万円以上の方は合計88.8%でした（当サイト算出）。就業構造基本調査の25〜44歳の未婚男性（有業者）で400万円以上が37.5%であることと比べると高い割合ですが、IBJの数値には50代以上の会員も含まれ、対象が異なるため単純には比較できません。",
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
  headline: "年収400万円の男性と結婚｜未婚男性の年収分布と、年収別にみた結婚経験の割合",
  description: "総務省の令和4年就業構造基本調査と国税庁の民間給与実態統計調査にもとづき、未婚男性のうち年収400万円以上の割合、年収別の結婚経験の割合、男性の給与分布、結婚相談所の男性の年収条件を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-04",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/income-male-400/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "年収400万円の男性と結婚", item: "https://mu-su-bi-ba.com/knowledge/income-male-400/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const fmt = (n: number) => n.toLocaleString("ja-JP");
const man = (thousandYen: number) => (thousandYen / 10).toFixed(1);

export default function KnowledgeIncomeMale400() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "年収400万円の男性と結婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          年収400万円の男性と結婚｜未婚男性の年収分布と、年収別にみた結婚経験の割合
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月28日（国税庁の民間給与実態統計調査を令和7年分に更新。就業構造基本調査は2026年12月4日に e-Stat の統計表で確認し、結婚相談所の入会条件は同日に各社の公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />年収400万円以上の未婚男性は、30代前半で約4割です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>総務省の令和4年就業構造基本調査によると、働いている未婚男性のうち<strong>年収400万円以上の方は30〜34歳で39.7%（約56万人）</strong>、25〜44歳の合計で37.5%（約215万人）でした（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>年収400〜499万円の男性有業者のうち、<strong>結婚経験がある方は30〜34歳で58.3%、35〜39歳で67.0%</strong>です。年収400万円台で結婚している男性は多く、年収が高い階級ほど割合は高くなります（当サイト算出。因果関係を示すものではありません）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>国税庁の令和7年分民間給与実態統計調査では、1年を通じて勤務した<strong>男性の68.6%が年間給与400万円超</strong>、平均給与は597万円でした（割合は当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所の男性の年収条件は、<strong>金額基準なし（定職・安定した収入）から500万円以上まで</strong>相談所によって異なります。年収400万円前後の方は、入会資格を先に確認することをおすすめします。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          年齢別の未婚率や平均初婚年齢は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と平均初婚年齢</Link>のページで整理しています。本ページでは、<strong>男性の年収</strong>と結婚の関係に絞り、官公庁の統計表から当サイトが算出した値をご紹介します。女性の年収については<Link href="/knowledge/income-female-500/" className="text-[#A08447] underline">年収500万円の女性と結婚</Link>のページをご覧ください。
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">未婚男性のうち年収400万円以上の人数と割合</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            令和4年就業構造基本調査（2022年10月1日現在）の、ふだん収入を得ることを目的として仕事をしている方（有業者）の集計です。年収は「主な仕事からの年間収入・収益」の区分で、世帯の収入や副業の収入とは別の区分です。無業の方は含まれません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>未婚男性（有業者）</th><th className={th}>うち年収400万円以上</th><th className={th}>うち年収500万円以上</th><th className={th}>参考：男性有業者全体の400万円以上</th><th className={th}>参考：正規の職員・従業員の未婚男性の400万円以上</th></tr>
              </thead>
              <tbody>
                {single.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.age}</td>
                    <td className={td}>{fmt(r.total)}人</td>
                    <td className={td}><strong>{r.ge4p}%</strong>（{fmt(r.ge4)}人）</td>
                    <td className={td}>{r.ge5p}%（{fmt(r.ge5)}人）</td>
                    <td className={td}>{r.all4}%</td>
                    <td className={td}>{r.reg4}%</td>
                  </tr>
                ))}
                <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]">
                  <td className={`${td} font-medium`}>25〜44歳の合計</td>
                  <td className={td}>{fmt(single.reduce((s, r) => s + r.total, 0))}人</td>
                  <td className={td}><strong>37.5%</strong>（{fmt(single.reduce((s, r) => s + r.ge4, 0))}人）</td>
                  <td className={td}>18.8%（{fmt(single.reduce((s, r) => s + r.ge5, 0))}人）</td>
                  <td className={td}>—</td>
                  <td className={td}>—</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>働いている未婚男性のうち年収400万円以上の方は、25〜29歳で31.7%、30代以降は約4割です。年収500万円以上になると、30代・40代前半でも2割前後に下がります。年収400万円以上という条件は、年収500万円以上という条件と比べて、該当するお相手の数がおよそ2倍になる目安です（当サイト算出）。</p>
            <p>一方、既婚の方を含む男性有業者全体では、30〜34歳の55.9%、40〜44歳の67.0%が年収400万円以上です。同じ年齢でも、未婚の男性は全体より年収400万円以上の割合が低い傾向があります。正規の職員・従業員に限ると、30代・40代前半の未婚男性の約半数が年収400万円以上でした。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」</a>（e-Stat、2026年12月4日確認）。人数は表の値（百人単位で表章）で、割合と合計は当サイト算出です。割合の分母は所得が不詳の方を除いた人数です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年収別にみた、結婚経験がある男性の割合</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            同じ第40表から、男性有業者を年収の階級別に分け、未婚ではない方（有配偶・死別・離別）の割合を当サイトで算出しました。この表の配偶関係は「総数」と「うち未婚」の2区分のため、有配偶率（現在配偶者がいる方の割合）ではなく、結婚経験がある方の割合です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢＼年収</th>{brackets.map((b) => <th key={b} className={th}>{b}</th>)}</tr>
              </thead>
              <tbody>
                {married.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.age}</td>
                    {r.v.map((x, i) => (
                      <td key={i} className={`${td}${i === 3 ? " bg-[#FAF7F2] font-medium" : ""}`}>{x}%</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>30〜34歳では、年収300〜399万円の男性で結婚経験がある方は44.7%、400〜499万円では<strong>58.3%</strong>、500〜599万円では68.1%でした。35〜39歳でも、300万円台54.8%・400万円台<strong>67.0%</strong>・500万円台77.8%と、年収が高い階級ほど結婚経験がある方の割合が高くなっています（当サイト算出）。</p>
            <p>年収400万円台の男性は、30代前半で半数以上、30代後半で約3分の2が結婚を経験しています。「年収400万円では結婚できない」という状況ではないことが統計から読み取れます。ただし、この表は2022年時点の分布であり、結婚後に収入が上がった方や、配偶者の有無で働き方が変わった方も含まれます。年収が上がれば結婚しやすくなるという因果関係を示すものではありません。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表</a>（男・従業上の地位総数・教育総数、e-Stat、2026年12月4日確認）。割合は（総数－うち未婚）÷総数で当サイト算出。「200万円未満」は50万円未満〜150〜199万円、「200〜299万円」は200〜249万円と250〜299万円、「700万円以上」は700〜799万円から1500万円以上までの合計です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">男性の給与の分布と平均（国税庁 民間給与実態統計調査）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            国税庁の令和7年分民間給与実態統計調査は、民間の事業所に1年を通じて勤務した給与所得者（男性2,934万人）の年間給与の集計です。既婚・未婚の区別はなく、自営業の方は含まれません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年間給与額（男性・令和7年分）</th><th className={th}>人数</th><th className={th}>構成比</th></tr></thead>
              <tbody>
                {ntaDist.map((r) => (
                  <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={td}>{r.label}</td><td className={td}>{fmt(r.n)}千人</td><td className={td}>{r.p}%</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢（男性）</th><th className={th}>平均給与（令和7年分）</th></tr></thead>
              <tbody>
                {ntaAge.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{man(r.avg)}万円</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>男性で年間給与400万円超の方は2,011万人で、男性給与所得者の<strong>68.6%</strong>です。令和3年分の63.3%から上がっています（いずれも第16表の人数から当サイト算出）。男性で最も多いのは400万円超500万円以下の層（487万人・16.6%）で、男性の平均給与は597万円でした。</p>
            <p>年齢階層別の男性の平均給与は、25〜29歳が459.6万円、30〜34歳が528.7万円、35〜39歳が597.7万円です。年収400万円は、20代後半の平均を約60万円、30代前半の平均を約130万円下回る水準です（当サイト算出）。お相手の年収を考える際は、年齢とあわせてみることが目安になります。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：<a href={NTA_URL} {...ext}>国税庁「令和7年分 民間給与実態統計調査」</a>（<a href={NTA_PDF} {...ext}>調査結果報告 PDF</a>）第1部 概要、第16表「給与階級別給与所得者数・構成割合」、同調査の統計表<a href={NTA_T10} {...ext}>第10表 その3 平均給与</a>（合計・男、Excel）。2026年12月28日確認。表の階級は当サイトが一部を合算しています（300万円以下＝100万円以下〜200万円超300万円以下、700万円超1,000万円以下＝700万円超〜900万円超1,000万円以下、1,000万円超＝1,000万円超1,500万円以下以上の合計）。合算した構成比は人数から当サイト算出です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所の男性の年収条件</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            多くの結婚相談所では、男性に収入証明書の提出を求めています。年収の金額で入会資格を定めているかどうかは相談所によって異なります。2026年12月4日に当サイトが公式サイトで確認した例は次のとおりです。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>男性の年収・職業の条件</th><th className={th}>年収400万円の扱い</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF] align-top">
                  <td className={td}><Link href="/review/en-konkatsu/" className="text-[#A08447] underline">エン婚活エージェント</Link></td>
                  <td className={td}>定職に就いていて、安定した収入があること（男性の場合のみ）。男性は年収証明書が必須</td>
                  <td className={td}>年収の金額基準の記載なし</td>
                </tr>
                <tr className="border-t border-[#E5DCCF] align-top">
                  <td className={td}><Link href="/review/ibj-members/" className="text-[#A08447] underline">IBJメンバーズ</Link></td>
                  <td className={td}>男性25〜44歳。昨年度1年間の収入で、新宿・銀座・有楽町・東京・横浜の各店は25〜29歳450万円以上・30〜34歳500万円以上・35〜39歳550万円以上・40〜44歳650万円以上、名古屋・大阪・神戸・福岡の各店はそれぞれ50万円低い基準（福岡店の40〜44歳は550万円以上）。資産3,000万円以上の方は対象、男性のパート・アルバイトは対象外</td>
                  <td className={td}>名古屋・大阪・神戸・福岡の各店の25〜29歳のみ対象（神戸店は2026年12月末で営業を終了し、大阪店へ統合）</td>
                </tr>
                <tr className="border-t border-[#E5DCCF] align-top">
                  <td className={td}><Link href="/review/ringbell/" className="text-[#A08447] underline">リングベル</Link></td>
                  <td className={td}>男性は満20歳以上49歳以下、年収500万円以上かつ安定した職業（収入証明書で確認）</td>
                  <td className={td}>対象外</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>リングベルの公式FAQでは、年収の証明には源泉徴収票・確定申告書など1年分の年収がわかる書類が必要で、給与明細数ヶ月分から計算した見込み年収は使えないと案内しています。転職や昇給の直後で、前年の年収が条件に届かない場合は、入会前の無料相談で扱いを確認されることをおすすめします。</p>
            <p>IBJは「数字でIBJチェック！」で、男性会員の年収分布（2026年9月時点）を300万円未満2.8%・〜399万円8.5%・〜599万円36.0%・〜799万円28.2%・〜999万円11.8%・1,000万円以上12.8%と公表しています。<strong>400万円以上は合計88.8%</strong>です（当サイト算出）。IBJの会員には50代以上の方も含まれるため、上の就業構造基本調査の値とは対象が異なりますが、年収条件のある相談所が加盟する連盟では、年収400万円以上の男性会員が多数を占めていることが分かります。</p>
            <p>費用面では、当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）でした（最低額の相談所は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています・12月29日確認）。詳しくは<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の費用</Link>のページをご覧ください。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：<a href={EN_FAQ} {...ext}>エン婚活エージェント「よくある質問」</a>、<a href={IBJM_FAQ} {...ext}>IBJメンバーズ「よくあるご質問」</a>、<a href={RINGBELL_URL} {...ext}>リングベル公式トップ</a>・<a href={RINGBELL_FAQ} {...ext}>よくあるご質問</a>、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（いずれも2026年12月4日確認）。IBJメンバーズは2026年12月4日に公式サイトをリニューアルしており、それ以前の入会条件とは内容が異なります。条件は変更されることがあるため、入会前に各社の公式サイトでご確認ください。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">統計からみた、年収400万円前後の男性の婚活の目安</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p><strong>年収400万円以上の男性を希望する場合</strong>：働いている未婚男性のうち該当する方は、30代で約4割です（当サイト算出）。年収500万円以上に条件を上げると2割前後に下がるため、年収の条件をどこに置くかで、出会える人数は大きく変わります。年収に加えて、年齢・居住地などの条件を重ねるほど、該当する方はさらに少なくなる点にご留意ください。</p>
            <p><strong>年収400万円前後の男性ご本人の場合</strong>：年収400万円台の男性の結婚経験の割合は、30代前半で58.3%、30代後半で67.0%です（当サイト算出）。統計上は結婚している方が多い層ですが、結婚相談所によっては年収条件で入会できない場合があります。入会資格に年収の金額基準がない相談所や、年齢・エリアで基準が変わる相談所を比較したうえで、無料相談でご自身と近い年収の方の活動状況を確認することをおすすめします。</p>
            <p>30代・40代男性向けの相談所の比較は<Link href="/mens/" className="text-[#A08447] underline">男性の結婚相談所比較</Link>・<Link href="/compare/30s/" className="text-[#A08447] underline">30代の結婚相談所比較</Link>のページで整理しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/income-female-500/" className={pill}>年収500万円の女性と結婚</Link>
            <Link href="/knowledge/tekireiki/" className={pill}>結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活</Link>
            <Link href="/mens/" className={pill}>男性の結婚相談所比較</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の費用</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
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

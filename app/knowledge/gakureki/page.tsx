import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・記載はすべて一次情報から転記・計算（2026-12-13 確認）。
// ・学歴別の未婚率：総務省統計局「令和2年国勢調査 就業状態等基本集計」第11-1表
//   「男女，年齢（5歳階級），配偶関係，在学か否かの別・最終卒業学校の種類別人口（15歳以上）－全国，都道府県，21大都市，特別区，人口50万以上の市」
//   （e-Stat statInfId=000032201216、file-download?statInfId=000032201216&fileKind=0 の xlsx、シート c11_01）。
//   地域「00000_全国」、配偶関係「0_総数」「1_未婚」「5_配偶関係「不詳」」、列「12_中学校」「13_高校・旧中」「14_短大・高専」「15_大学」「16_大学院」「0_総数」。
//   未婚率＝未婚 ÷（総数 − 配偶関係「不詳」）で当サイトが計算。全数集計のため人数は1人単位。
//   学歴の構成比＝各学歴 ÷（11_小学校〜16_大学院の合計＝学歴が判明している卒業者）で当サイトが計算。
// ・学歴区分の定義（中途退学は前の卒業学校、専門学校の区分）：総務省統計局「令和2年国勢調査 利用者のための解説 Ⅲ 国勢調査の結果で用いる用語の解説」p.55〜56
// ・結婚相手の条件：国立社会保障・人口問題研究所「第16回出生動向基本調査（独身者調査）」単純集計表 問28（JNFS16S_FreqTable.xlsx）。
//   重視＋考慮の割合は人数から当サイトが計算し、報告書 図表3-2-1（JNFS16_Report03.pdf p.35）の2021年値と一致することを確認。
// ・結婚相談所の書類・入会資格：IBJ「婚活の流れ」「よくある質問」、サンマリエ「サンマリエの安心婚活」、オーネット「よくある質問」、パートナーエージェント トップページのよくある質問（各公式・2026-12-13 確認）
// ・会員の学歴構成：IBJ「数字でIBJチェック！」（2026年9月時点）、パートナーエージェント「会員プロフィールと活動実績」（2023年9月1日時点）
// ・確認できなかったこと：ツヴァイ（公式サイトがHTTP 403）、オーネット・パートナーエージェントで高卒の方が提出する学歴証明書の種類、
//   各社でお相手検索の条件に学歴を設定できるか、結婚相談所の成婚者の学歴構成、学歴と結婚の因果関係。

const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032201216";
const CENSUS_YOUGO_PDF = "https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/ug_03.pdf";
const IPSS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou16/doukou16_gaiyo.asp";
const IPSS_FREQ_XLSX = "https://www.ipss.go.jp/ps-doukou/j/doukou16/JNFS16S_FreqTable.xlsx";
const IPSS_REPORT_PDF = "https://www.ipss.go.jp/ps-doukou/j/doukou16/JNFS16_Report03.pdf";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const SUNMARIE_URL = "https://www.sunmarie.co.jp/merit/";
const ONET_QA_URL = "https://onet.co.jp/service/qa/";
const PA_URL = "https://www.p-a.jp/";
const PA_DATA_URL = "https://www.p-a.jp/introduce/data/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 第11-1表・全国。未婚 ÷（総数 − 配偶関係不詳）（当サイト計算）。total は学歴不詳・在学者を含む総数の列
const maleRows = [
  { age: "25〜29歳", chu: "63.5%", kou: "72.5%", tan: "70.7%", dai: "74.8%", in: "81.1%", total: "72.9%" },
  { age: "30〜34歳", chu: "50.5%", kou: "53.9%", tan: "46.2%", dai: "45.1%", in: "45.3%", total: "47.4%" },
  { age: "35〜39歳", chu: "41.4%", kou: "41.9%", tan: "33.9%", dai: "30.6%", in: "26.7%", total: "34.5%" },
  { age: "40〜44歳", chu: "39.8%", kou: "34.6%", tan: "28.5%", dai: "24.1%", in: "19.7%", total: "29.1%" },
  { age: "45〜49歳", chu: "38.4%", kou: "30.9%", tan: "26.7%", dai: "21.2%", in: "17.1%", total: "27.2%" },
  { age: "50〜54歳", chu: "35.9%", kou: "26.8%", tan: "23.7%", dai: "18.3%", in: "14.9%", total: "24.2%" },
];

const femaleRows = [
  { age: "25〜29歳", chu: "45.2%", kou: "57.7%", tan: "60.5%", dai: "70.6%", in: "77.8%", total: "62.4%" },
  { age: "30〜34歳", chu: "32.7%", kou: "37.0%", tan: "34.2%", dai: "38.2%", in: "42.8%", total: "35.2%" },
  { age: "35〜39歳", chu: "26.4%", kou: "25.7%", tan: "22.9%", dai: "24.8%", in: "28.4%", total: "23.6%" },
  { age: "40〜44歳", chu: "25.3%", kou: "20.5%", tan: "18.8%", dai: "19.9%", in: "24.3%", total: "19.4%" },
  { age: "45〜49歳", chu: "23.1%", kou: "17.2%", tan: "17.1%", dai: "18.5%", in: "25.2%", total: "17.6%" },
  { age: "50〜54歳", chu: "20.3%", kou: "13.7%", tan: "15.0%", dai: "17.0%", in: "26.2%", total: "15.2%" },
];

// 第16回出生動向基本調査 問28（いずれ結婚するつもりの18〜34歳未婚者。女性1,731人・男性1,654人）。（重視＋考慮）÷合計（当サイト計算）
const joken = [
  { item: "相手の学歴", f: "51.7%", fj: "9.0%", m: "27.3%", mj: "3.0%" },
  { item: "相手の職業", f: "80.7%", fj: "24.2%", m: "46.6%", mj: "5.9%" },
  { item: "相手の収入などの経済力", f: "91.6%", fj: "36.3%", m: "48.2%", mj: "4.7%" },
  { item: "相手の容姿", f: "81.3%", fj: "18.8%", m: "81.2%", mj: "24.6%" },
  { item: "相手の人がら", f: "98.0%", fj: "88.2%", m: "95.0%", mj: "77.0%" },
];

const docs = [
  { name: "IBJ", shikaku: "18歳以上の独身男女、男性は一定所得を有している方（学歴の条件の記載なし）", doc: "卒業証明書（短大以上の教育機関を卒業された方のみ）", url: IBJ_FLOW_URL, src: "IBJ「婚活の流れ」「よくある質問」" },
  { name: "サンマリエ", shikaku: "独身の方、男性は20歳以上で定職をお持ちの方、女性は20歳以上の方（学歴の条件の記載なし）", doc: "卒業証明書（短大、5年制高等専門学校卒業以上の方）", url: SUNMARIE_URL, src: "サンマリエ「サンマリエの安心婚活」" },
  { name: "オーネット", shikaku: "20歳以上で結婚・内縁関係のない独身の方、日本在住の方。男性は定職に就いている方（学歴の条件の記載なし）", doc: "学歴証明書（卒業証明書など）。高卒の方の扱いは記載なし", url: ONET_QA_URL, src: "オーネット「よくある質問」" },
  { name: "パートナーエージェント", shikaku: "20歳以上で結婚・内縁関係のない独身の方。男性は安定した収入がある方（学歴の条件の記載なし）", doc: "学歴証明書。高卒の方の扱いは記載なし", url: PA_URL, src: "パートナーエージェント公式サイト よくあるご質問" },
];

export const metadata: Metadata = {
  title: "婚活で高卒は不利？30代前半男性の未婚率 高卒53.9%・大卒45.1%【国勢調査】",
  description:
    "令和2年国勢調査から当サイトが計算した30〜34歳の未婚率は、男性が高卒53.9%・大卒45.1%、女性が高卒37.0%・大卒38.2%です。相手の学歴を重視・考慮する独身者の割合と、結婚相談所の学歴証明書・会員の学歴構成を公式資料で整理しています。",
  alternates: { canonical: "/knowledge/gakureki/" },
};

const faqs = [
  {
    q: "高卒は婚活で不利ですか？",
    a: "統計上、男性では学歴による未婚率の差がみられます。当サイトが令和2年国勢調査から計算した30〜34歳の未婚率は、高卒（高校・旧中）が53.9%、大卒が45.1%で、35〜39歳では41.9%と30.6%でした。一方、女性は30〜34歳で高卒37.0%・大卒38.2%と、差はほとんどありません。また、第16回出生動向基本調査では、結婚相手の学歴を「重視する」「考慮する」と答えた未婚男性は27.3%で、8項目のなかで最も低い割合でした。未婚率の差には収入・雇用形態・地域などの違いも含まれており、学歴そのものが結婚のしやすさを決めることを示すものではありません。",
  },
  {
    q: "女性の場合、高卒と大卒で未婚率に差はありますか？",
    a: "大きな差はみられません。当サイトの計算では、女性の未婚率は30〜34歳で高卒37.0%・大卒38.2%、35〜39歳で25.7%・24.8%、40〜44歳で20.5%・19.9%でした。25〜29歳では高卒57.7%・大卒70.6%と高卒のほうが低く、高卒の女性は大卒の女性より早い年齢で結婚している人が多いことがうかがえます。",
  },
  {
    q: "高卒でも結婚相談所に入会できますか？",
    a: "当サイトが確認した4社（IBJ・サンマリエ・オーネット・パートナーエージェント）の公式サイトの入会資格には、学歴の条件は記載されていませんでした（2026年12月13日確認）。入会資格は年齢・独身であること・男性の収入や定職が中心です。ツヴァイは当サイトの確認環境から公式サイトを表示できず、未確認です。相談所によっては独自の審査があるため、無料相談の際にご確認ください。",
  },
  {
    q: "高卒の場合も卒業証明書の提出は必要ですか？",
    a: "IBJは卒業証明書の提出対象を「短大以上の教育機関を卒業された方のみ」、サンマリエは「短大、5年制高等専門学校卒業以上の方」と公式サイトに記載しています。オーネットとパートナーエージェントは入会時の書類に「学歴証明書」を挙げていますが、高卒の方が何を提出するかは公式サイトでは確認できませんでした（2026年12月13日確認）。入会前にご確認ください。",
  },
  {
    q: "専門学校卒や大学中退は、国勢調査ではどの学歴になりますか？",
    a: "国勢調査の用語の解説によると、中途退学した人は、その前に卒業した学校を最終卒業学校としています。このため、大学を中退した人は「高校・旧中」に含まれます。専修学校専門課程（専門学校）は、高卒を入学資格とする修業年限2年以上4年未満のものが「短大・高専」、4年以上のものが「大学」に区分されています。本ページの「高卒」は国勢調査の「高校・旧中」の区分を指し、専門学校を卒業した人の多くは含まれません。",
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
  headline: "婚活で高卒は不利？国勢調査で見る学歴別の未婚率と、結婚相談所の学歴証明書・会員の学歴構成",
  description: "令和2年国勢調査の学歴別配偶関係から計算した男女・年齢別の未婚率、第16回出生動向基本調査の結婚相手の学歴を重視・考慮する割合、結婚相談所4社の学歴に関する提出書類と会員の学歴構成を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/gakureki/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "学歴と婚活（高卒の婚活）", item: "https://mu-su-bi-ba.com/knowledge/gakureki/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

function MikonTable({ rows, label }: { rows: typeof maleRows; label: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
        <caption className="text-left text-xs text-[#8B8580] pb-2">{label}</caption>
        <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>中学校</th><th className={th}>高校・旧中</th><th className={th}>短大・高専</th><th className={th}>大学</th><th className={th}>大学院</th><th className={th}>総数</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.chu}</td><td className={td}><strong>{r.kou}</strong></td><td className={td}>{r.tan}</td><td className={td}>{r.dai}</td><td className={td}>{r.in}</td><td className={td}>{r.total}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function KnowledgeGakureki() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "学歴と婚活（高卒の婚活）" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活で高卒は不利？国勢調査で見る学歴別の未婚率と、結婚相談所の学歴証明書・会員の学歴構成
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月13日（人数・割合は同日に総務省統計局・国立社会保障・人口問題研究所の公表資料で、結婚相談所の書類と会員構成は各社の公式サイトで確認。未婚率と割合の一部は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />統計上、男性は高卒のほうが未婚率が高く、女性は学歴による差がほとんどありません。結婚相談所の入会資格に学歴の条件は確認できませんでした
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査から当サイトが計算した30〜34歳男性の未婚率は、<strong>高卒53.9%・大卒45.1%</strong>です。35〜39歳では41.9%と30.6%で、差は約11ポイントに広がります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>女性の30〜34歳の未婚率は<strong>高卒37.0%・大卒38.2%</strong>で、ほぼ同じ水準です。25〜29歳では高卒のほうが13ポイント低くなっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相手の学歴を「重視する」「考慮する」と答えた未婚者は、<strong>男性27.3%・女性51.7%</strong>で、男女とも調査した8項目のなかで最も低い割合です（第16回出生動向基本調査）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが確認した結婚相談所4社の入会資格に<strong>学歴の条件はありません</strong>。IBJとサンマリエは、卒業証明書の提出を<strong>短大以上を卒業した方のみ</strong>としています（2026年12月13日確認）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">学歴別・年齢別の未婚率（令和2年国勢調査から当サイトが計算）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の就業状態等基本集計には、男女・年齢・配偶関係と最終卒業学校の種類を組み合わせた表があります。当サイトでは、全国の人数から、学歴ごと・年齢階級ごとに「未婚の人数 ÷（総数 − 配偶関係が不詳の人数）」で未婚率を計算しました。この集計は全数集計のため、人数に標本誤差はありません。
            </p>
            <MikonTable rows={maleRows} label="男性の未婚率（最終卒業学校の種類別）" />
            <MikonTable rows={femaleRows} label="女性の未婚率（最終卒業学校の種類別）" />
            <p>
              男性は、30歳以上のすべての年齢階級で、高卒の未婚率が大卒より高くなっています。差は30〜34歳で8.8ポイント、35〜39歳で11.3ポイント、40〜44歳で10.5ポイントです。25〜29歳では高卒（72.5%）のほうが大卒（74.8%）より低く、大学に進学した人は働き始める時期が遅い分、結婚する時期も遅いことがうかがえます。
            </p>
            <p>
              女性は、30〜34歳で高卒37.0%・大卒38.2%、35〜39歳で25.7%・24.8%と、30歳以上では高卒と大卒の差が1ポイント前後にとどまります。25〜29歳では高卒57.7%に対し大卒70.6%で、高卒の女性のほうが早い年齢で結婚している人が多い結果です。
            </p>
            <p>
              表の「総数」は、学歴が不詳の人と在学者を含む人数から計算した値です。30〜34歳男性では、卒業者のうち学校の種類が不詳の人が約64万6千人（総数の19.6%）おり、学歴別の未婚率はこの人たちを含んでいません。また、未婚率の差には、収入・雇用形態・住んでいる地域などの違いも含まれます。統計は2020年10月1日時点の状態を示すもので、学歴そのものが結婚のしやすさを決めることを示すものではない点にご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 就業状態等基本集計」（政府統計の総合窓口 e-Stat）</a> 第11-1表 男女，年齢（5歳階級），配偶関係，在学か否かの別・最終卒業学校の種類別人口（15歳以上）－全国（2026年12月13日確認）。未婚率と割合は同表の人数から当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">国勢調査の「高卒」に含まれる人・含まれない人</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国勢調査の用語の解説では、中途退学した人は、その前に卒業した学校を最終卒業学校としています。このため、大学や短大を中退した人は「高校・旧中」に含まれます。高等学校卒業程度認定試験の合格者も「高校・旧中」です。
            </p>
            <p>
              一方、専修学校専門課程（専門学校）は、高卒を入学資格とする修業年限2年以上4年未満のものが「短大・高専」、4年以上のものが「大学」に区分されています。日常的に「高卒」と呼ばれる方のうち、専門学校を卒業した方の多くは、上の表では「短大・高専」の列に含まれる点にご注意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_YOUGO_PDF} {...ext}>総務省統計局「令和2年国勢調査 利用者のための解説 Ⅲ 国勢調査の結果で用いる用語の解説」</a> p.55〜56「在学か否かの別」「最終卒業学校の種類」（2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">独身者は結婚相手の学歴をどの程度重視しているか</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国立社会保障・人口問題研究所の第16回出生動向基本調査（2021年）では、いずれ結婚するつもりの18〜34歳の未婚者に、結婚相手を決めるときに8つの項目をどの程度重視するかをたずねています。主な項目の結果は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>女性：重視＋考慮</th><th className={th}>うち重視</th><th className={th}>男性：重視＋考慮</th><th className={th}>うち重視</th></tr></thead>
                <tbody>
                  {joken.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.f}</td><td className={td}>{r.fj}</td><td className={td}>{r.m}</td><td className={td}>{r.mj}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              相手の学歴を「重視する」「考慮する」と答えた割合は、男性27.3%・女性51.7%でした。「重視する」に限ると男性3.0%・女性9.0%です。男女とも、学歴は8項目（ほかに共通の趣味の有無、自分の仕事に対する理解と協力、家事・育児に対する能力や姿勢）のなかで最も低い割合でした。同研究所の報告書は、男性に比べて女性のほうが相手の学歴・職業・経済力を重視・考慮する傾向があり、1992年の第10回調査以来その傾向は変わっていないと説明しています。
            </p>
            <p>
              女性の半数程度は相手の学歴を何らかの形で考慮していますが、「重視する」は1割に満たず、経済力（91.6%）や職業（80.7%）を考慮する割合のほうが高い結果です。高卒の男性にとっては、学歴よりも収入や仕事の内容がお相手選びで見られやすいことがうかがえます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IPSS_URL} {...ext}>国立社会保障・人口問題研究所「第16回出生動向基本調査」</a>、<a href={IPSS_FREQ_XLSX} {...ext}>同 独身者調査 単純集計表</a> 問28 結婚相手の条件（女性1,731人・男性1,654人）、<a href={IPSS_REPORT_PDF} {...ext}>同 報告書 第Ⅰ部 独身者調査の結果</a> 図表3-2-1（いずれも2026年12月13日確認）。「重視＋考慮」の割合は単純集計表の人数から当サイトが計算し、報告書の値と一致することを確認しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所の入会資格と、学歴に関する提出書類</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでは、大手の結婚相談所4社の公式サイトで、入会資格と学歴に関する提出書類を確認しました（2026年12月13日時点）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>入会資格（公式記載）</th><th className={th}>学歴に関する提出書類</th><th className={th}>出典</th></tr></thead>
                <tbody>
                  {docs.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.shikaku}</td><td className={td}>{r.doc}</td><td className={td}><a href={r.url} {...ext}>{r.src}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              4社とも、入会資格は年齢・独身であること・男性の収入や定職に関するもので、学歴を条件とする記載はありませんでした。IBJとサンマリエは、卒業証明書の提出を短大以上を卒業した方に限っています。オーネットとパートナーエージェントは提出書類に「学歴証明書」を挙げていますが、高卒の方が何を提出するかは公式サイトでは確認できませんでした。ツヴァイは当サイトの確認環境から公式サイトを表示できず（HTTP 403）、未確認です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a>、<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>、<a href={SUNMARIE_URL} {...ext}>サンマリエ「サンマリエの安心婚活」</a>、<a href={ONET_QA_URL} {...ext}>オーネット「よくある質問」</a>、<a href={PA_URL} {...ext}>パートナーエージェント公式サイト</a>（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所の会員の学歴構成と、未婚者全体との比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJは「数字でIBJチェック！」で、登録会員の最終学歴の構成を公表しています（2026年9月時点）。男性は大卒54.0%・大学院卒17.6%・専門卒9.1%・短大卒1.5%・その他17.7%、女性は大卒62.1%・大学院卒6.9%・専門卒11.3%・短大卒10.3%・その他9.5%です。高卒は区分として表示されておらず、「その他」に含まれるとみられますが、内訳は公表されていません。パートナーエージェントは、大卒以上の会員を男性76.1%・女性69.0%としています（2023年9月1日時点）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>集団</th><th className={th}>男性：大卒以上</th><th className={th}>女性：大卒以上</th><th className={th}>時点</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>IBJの登録会員（大卒＋大学院卒）</td><td className={td}>71.6%</td><td className={td}>69.0%</td><td className={td}>2026年9月</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>パートナーエージェントの会員</td><td className={td}>76.1%</td><td className={td}>69.0%</td><td className={td}>2023年9月1日</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>30〜34歳の未婚者（国勢調査・学歴判明者）</td><td className={td}>44.6%</td><td className={td}>41.0%</td><td className={td}>2020年10月1日</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>35〜39歳の未婚者（国勢調査・学歴判明者）</td><td className={td}>36.9%</td><td className={td}>33.9%</td><td className={td}>2020年10月1日</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              国勢調査から当サイトが計算すると、学歴が判明している30〜34歳の未婚男性のうち、高卒は38.1%、大卒以上は44.6%です。結婚相談所の会員は、未婚者全体と比べて大卒以上の割合が高いことがわかります。ただし、相談所の会員は年齢の幅が広く、学歴の区分（専門卒の扱いなど）も国勢調査とは異なるため、数値をそのまま比較することはできません。IBJの「大卒以上」の割合は、公表値の大卒と大学院卒を当サイトで合計したものです。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a> 最終学歴、<a href={PA_DATA_URL} {...ext}>パートナーエージェント「会員プロフィールと活動実績」</a> 学歴、<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 就業状態等基本集計」第11-1表</a>（いずれも2026年12月13日確認）。未婚者の学歴構成は、小学校〜大学院の卒業者の合計を分母として当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">高卒の方が結婚相談所を利用する際に確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              上記の統計と各社の公式情報をふまえ、当サイトでは、無料相談の際に次の点を確認されることをおすすめします。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>入会時に学歴に関する書類の提出が必要かどうか（高卒の場合に何を提出するか）</li>
              <li>プロフィールに学歴がどのように表示されるか、お相手が学歴を検索条件に設定できるかどうか</li>
              <li>同年代・同じ地域で活動している会員の学歴や年収の構成</li>
              <li>男性の場合、入会資格となる収入や定職の基準</li>
            </ul>
            <p>
              お相手が検索条件に学歴を設定できるかどうかや、設定している会員がどの程度いるかは相談所によって異なり、当サイトでは確認できていません。出生動向基本調査の結果からは、学歴よりも経済力や職業を考慮する独身者が多いことがわかります。年収の条件については<Link href="/knowledge/income-male-300/" className="text-[#A08447] underline">年収300万円の男性の婚活</Link>、雇用形態による未婚率の違いは<Link href="/knowledge/freeter/" className="text-[#A08447] underline">フリーターの婚活</Link>のページで紹介しています。入会できる年齢は<Link href="/knowledge/nyukai-nenrei/" className="text-[#A08447] underline">結婚相談所は何歳から入会できるか</Link>、相談所のタイプの違いは<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">結婚相談所の選び方</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、入会資格・必要書類は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/income-male-300/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収300万円の男性の婚活</Link>
            <Link href="/knowledge/freeter/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">フリーターの婚活</Link>
            <Link href="/knowledge/nyukai-nenrei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所は何歳から入会できるか</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/rigaku-ryouhoushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">理学療法士の結婚と婚活</Link>
            <Link href="/knowledge/shinkyuushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">鍼灸師の結婚と婚活</Link>
            <Link href="/knowledge/omiai-kekka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの結果と返事の期限</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">24社の料金比較</Link>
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

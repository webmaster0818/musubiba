import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記（2026-12-13 確認）。
// ・未婚率：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表（男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数・全国）
//   総数（statInfId=000032266803）・配偶関係「不詳」（000032266805）・未婚（000032266818）、地域「00000_全国」、
//   職業「12_保健医療従事者」と「0_総数」、従業上の地位「0_総数」「4_雇人のない業主（家庭内職者を含む）」の列から、
//   未婚 ÷（総数 − 不詳）で当サイトが計算。就業者全体の30〜34歳（男45.7%・女41.8%）は兄弟ページ（kenkyuusha・hoikushi）と一致、
//   雇人のない業主（全職業）30〜34歳男性50.8%は jieigyou と一致することを確認済み。
//   第7表の職業は中分類までで、鍼灸師を含む小分類「152_あん摩マッサージ指圧師，はり師，きゅう師，柔道整復師」は中分類「12_保健医療従事者」に含まれる。
// ・鍼灸師等（小分類152）の就業者数・男女・年齢・平均年齢：同 第9-1表（statInfId=000032266820）。
// ・鍼灸師等の従業上の地位、中分類12の雇人のない業主に占める割合：同 第10表（statInfId=000032266822）。割合は当サイトによる計算。
// ・就業はり師・きゅう師数、施術所数：厚生労働省「令和６年衛生行政報告例（就業医療関係者）の概況」結果の概要 3（kekka3.pdf）表5・表6、利用上の注意（gaiyo.pdf）。
//   施術所で従事する者・専ら出張のみで従事する者・届出区域外に滞在して施術する者のみの集計。男女別の公表は無し。
// ・国家試験：公益財団法人東洋療法研修試験財団「過去の受験者数・合格者数」（令和7年度 第34回）
// ・免許・施術所・出張の届出：あん摩マツサージ指圧師、はり師、きゆう師等に関する法律 第1条・第2条・第9条の2・第9条の3（e-Gov法令検索）
// ・賃金：令和7年賃金構造基本統計調査（職種）第1表に、あん摩マッサージ指圧師・はり師・きゅう師の単独の職種区分は無い。
//   「その他の保健医療従事者」に含まれるかは当サイトで確認できていないため、年収は掲載していない。
// ・当サイトの相談所DB（data-agencies-*.json・data-area-agencies.json）に名称に「鍼」「はりきゅう」「はり灸」「治療院」「整骨」「接骨」を含む相談所は無し（2026-12-13 確認）。

const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const CENSUS_T7_ALL_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266803&fileKind=0";
const CENSUS_T7_MIKON_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266818&fileKind=0";
const CENSUS_T7_FUSHO_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266805&fileKind=0";
const CENSUS_T9_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266820&fileKind=0";
const CENSUS_T10_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266822&fileKind=0";
const MHLW_PAGE_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/eisei/24/";
const MHLW_KEKKA3_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/eisei/24/dl/kekka3.pdf";
const MHLW_GAIYO_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/eisei/24/dl/gaiyo.pdf";
const EXAM_URL = "https://ahaki.or.jp/exam/examinees/";
const AHAKI_LAW_URL = "https://laws.e-gov.go.jp/law/322AC0000000217";
const WAGE_T1_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4";

const mikonM = [
  { age: "25〜29歳", hc: "67.7%", sole: "61.7%", soleAll: "71.2%", all: "71.9%" },
  { age: "30〜34歳", hc: "34.3%", sole: "48.2%", soleAll: "50.8%", all: "45.7%" },
  { age: "35〜39歳", hc: "20.7%", sole: "33.5%", soleAll: "36.4%", all: "32.2%" },
  { age: "40〜44歳", hc: "16.1%", sole: "26.2%", soleAll: "31.0%", all: "26.6%" },
  { age: "45〜49歳", hc: "14.5%", sole: "27.2%", soleAll: "28.0%", all: "24.0%" },
  { age: "50〜54歳", hc: "12.7%", sole: "23.8%", soleAll: "25.4%", all: "20.6%" },
];

const mikonF = [
  { age: "25〜29歳", hc: "68.2%", sole: "73.0%", soleAll: "68.1%", all: "69.1%" },
  { age: "30〜34歳", hc: "35.7%", sole: "40.4%", soleAll: "42.2%", all: "41.8%" },
  { age: "35〜39歳", hc: "21.7%", sole: "32.9%", soleAll: "31.0%", all: "27.8%" },
  { age: "40〜44歳", hc: "17.1%", sole: "27.7%", soleAll: "25.2%", all: "21.5%" },
  { age: "45〜49歳", hc: "16.6%", sole: "24.5%", soleAll: "24.8%", all: "18.4%" },
  { age: "50〜54歳", hc: "14.8%", sole: "21.6%", soleAll: "22.8%", all: "15.4%" },
];

const status = [
  { item: "雇用者（正規・派遣・パート等）", t: "44,310人（37.5%）", m: "28,510人（33.5%）", f: "15,800人（47.9%）" },
  { item: "役員", t: "5,210人（4.4%）", m: "4,300人（5.0%）", f: "910人（2.8%）" },
  { item: "雇人のある業主", t: "17,570人（14.9%）", m: "16,120人（18.9%）", f: "1,450人（4.4%）" },
  { item: "雇人のない業主", t: "46,440人（39.3%）", m: "34,580人（40.6%）", f: "11,860人（35.9%）" },
  { item: "家族従業者", t: "4,070人（3.4%）", m: "1,260人（1.5%）", f: "2,810人（8.5%）" },
];

const licence = [
  { name: "はり師", y14: "108,537人", y20: "126,798人", y24: "136,736人" },
  { name: "きゅう師", y14: "106,642人", y20: "124,956人", y24: "134,730人" },
  { name: "あん摩マッサージ指圧師", y14: "113,215人", y20: "118,103人", y24: "119,703人" },
  { name: "柔道整復師", y14: "63,873人", y20: "75,786人", y24: "78,666人" },
];

export const metadata: Metadata = {
  title: "鍼灸師は結婚できない？国勢調査で見る未婚率と、鍼灸師等の72.1%が男性・54.1%が業主という働き方",
  description:
    "令和2年国勢調査では、鍼灸師を含む職業小分類「あん摩マッサージ指圧師，はり師，きゅう師，柔道整復師」の72.1%が男性、54.1%が業主です。鍼灸師だけの未婚率は公表されていないため、近い区分の未婚率と就業はり師数（令和6年末13万6,736人）を公的統計で整理しています。",
  alternates: { canonical: "/knowledge/shinkyuushi/" },
};

const faqs = [
  {
    q: "鍼灸師は結婚できないというのは本当ですか？",
    a: "公表統計で確認できる範囲では、そのような傾向は確認できません。令和2年国勢調査の配偶関係と職業を組み合わせた表は職業中分類までのため、鍼灸師だけの未婚率は算出できません。そこで当サイトでは、鍼灸師等が約半数を占める「保健医療従事者のうち雇人のない業主」の未婚率を計算しました。30〜34歳の男性は48.2%で、就業者全体（45.7%）とほぼ同じ水準、雇人のない業主の全職業（50.8%）をやや下回ります。ただし、この区分には鍼灸師以外の職業も含まれ、人数も少ないため、目安としてご覧ください。",
  },
  {
    q: "鍼灸師は何人いますか？男女比はどのくらいですか？",
    a: "厚生労働省「令和６年衛生行政報告例」によると、2024年末現在の就業はり師は136,736人、就業きゅう師は134,730人です（施術所で従事する人、出張のみで従事する人などに限った人数で、男女別は公表されていません）。令和2年国勢調査では、鍼灸師を含む職業小分類「あん摩マッサージ指圧師，はり師，きゅう師，柔道整復師」の就業者118,210人のうち、男性が85,200人（72.1%）、女性が33,010人（27.9%）です。",
  },
  {
    q: "開業している鍼灸師はどのくらいいますか？",
    a: "令和2年国勢調査では、職業小分類「あん摩マッサージ指圧師，はり師，きゅう師，柔道整復師」の就業者のうち、雇人のある業主が14.9%、雇人のない業主が39.3%で、合わせて54.1%が業主です（当サイトによる計算）。就業者全体では業主の割合は8.3%です。なお、この小分類には柔道整復師やあん摩マッサージ指圧師も含まれるため、鍼灸師だけの割合ではありません。",
  },
  {
    q: "鍼灸師の年収は統計で分かりますか？",
    a: "当サイトでは確認できていません。令和7年賃金構造基本統計調査の職種別の表には、はり師・きゅう師の単独の区分がありません。また、国勢調査で鍼灸師等の過半数を占める業主（自営業）は、賃金構造基本統計調査の対象である雇用されて働く労働者に含まれません。年収はお相手の勤務先や開業の状況によって大きく異なると考えられるため、交際の中で確認されることをおすすめします。",
  },
  {
    q: "鍼灸師との出会いを探せる結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに作成）には、店舗名に「鍼」「はりきゅう」「はり灸」「治療院」「整骨」「接骨」を含む相談所は掲載されていません（2026年12月13日確認）。結婚相談所の会員に鍼灸師がどの程度在籍しているかも、当サイトでは確認できていません。無料相談の際に、希望する職業の会員の状況や、職業・収入をどのような書類で確認しているかを直接お問い合わせください。",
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
  headline: "鍼灸師は結婚できない？国勢調査で見る未婚率と、男女比・開業の割合・就業者数の推移",
  description: "令和2年国勢調査の職業別配偶関係から計算した保健医療従事者（雇人のない業主を含む）の年齢別未婚率、鍼灸師等の男女比・従業上の地位、令和6年衛生行政報告例の就業はり師・きゅう師数と施術所数、国家試験の合格者数を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shinkyuushi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "鍼灸師の結婚と婚活", item: "https://mu-su-bi-ba.com/knowledge/shinkyuushi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeShinkyuushi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "鍼灸師の結婚と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          鍼灸師は結婚できない？国勢調査で見る未婚率と、男女比・開業の割合・就業者数の推移
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月13日（人数・制度は同日に総務省統計局・厚生労働省の公表資料、東洋療法研修試験財団の公表資料、e-Gov法令検索で確認。未婚率と割合は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />統計上、鍼灸師が特に結婚しにくいという傾向は確認できません。開業しているかどうかで働き方が大きく異なる職業です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>国勢調査の配偶関係の表は職業中分類までのため、<strong>鍼灸師だけの未婚率は公表されていません</strong>。鍼灸師等が約半数を占める「保健医療従事者のうち雇人のない業主」の30〜34歳の未婚率は<strong>男性48.2%・女性40.4%</strong>で、就業者全体（男性45.7%・女性41.8%）と大きな差はありません（当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>鍼灸師を含む職業小分類「あん摩マッサージ指圧師，はり師，きゅう師，柔道整復師」の就業者は118,210人で、<strong>男性が72.1%</strong>です（令和2年国勢調査）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>同じ小分類の<strong>54.1%が業主</strong>（雇人のある業主14.9%・雇人のない業主39.3%）で、就業者全体の8.3%を大きく上回ります（当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>就業はり師は<strong>136,736人</strong>（2024年末）で、2014年末から約26%増えています（厚生労働省「令和６年衛生行政報告例」）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">鍼灸師に近い区分の年齢別未婚率（令和2年国勢調査から当サイトが計算）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の抽出詳細集計で、配偶関係と職業を組み合わせた表（第7表）は職業中分類までの集計です。鍼灸師が含まれる職業小分類「あん摩マッサージ指圧師，はり師，きゅう師，柔道整復師」は中分類「保健医療従事者」に含まれますが、この中分類は医師・看護師・薬剤師なども含む3,073,950人の区分で、鍼灸師等の小分類はその3.8%にとどまります。
            </p>
            <p>
              一方、従業上の地位を「雇人のない業主」に限ると、保健医療従事者の雇人のない業主のうち鍼灸師等の小分類が男性で48.2%、女性で43.9%を占めます（第10表から当サイトが計算）。そこで当サイトでは、「保健医療従事者（全体）」「保健医療従事者のうち雇人のない業主」「雇人のない業主（全職業）」「就業者全体」の4つについて、「未婚の人数 ÷（総数 − 配偶関係が不詳の人数）」で未婚率を計算しました。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">男性</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>保健医療従事者（全体）</th><th className={th}>保健医療従事者のうち雇人のない業主</th><th className={th}>雇人のない業主（全職業）</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonM.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.hc}</td><td className={td}>{r.sole}</td><td className={td}>{r.soleAll}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">女性</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>保健医療従事者（全体）</th><th className={th}>保健医療従事者のうち雇人のない業主</th><th className={th}>雇人のない業主（全職業）</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonF.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.hc}</td><td className={td}>{r.sole}</td><td className={td}>{r.soleAll}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              保健医療従事者全体の未婚率は、30〜34歳で男性34.3%・女性35.7%と就業者全体より低くなっていますが、この区分の大半は医師・看護師などの雇用者で、鍼灸師の状況を表すものではありません。鍼灸師等が約半数を占める「雇人のない業主」に限ると、男性の30〜34歳は48.2%で就業者全体（45.7%）とほぼ同じ水準、雇人のない業主の全職業（50.8%）をやや下回ります。40〜44歳は26.2%で、就業者全体（26.6%）とほぼ同じです。
            </p>
            <p>
              女性の雇人のない業主（保健医療従事者）は、30〜34歳で40.4%と就業者全体（41.8%）を下回りますが、35〜54歳では就業者全体より高く、雇人のない業主の全職業とはほぼ同じ水準です。統計上は、職業よりも自営で働いているかどうかによる差の方が大きいことがうかがえます。自営業全体の未婚率は<Link href="/knowledge/jieigyou/" className="text-[#A08447] underline">自営業の結婚と婚活</Link>のページで詳しく紹介しています。
            </p>
            <p>
              保健医療従事者のうち雇人のない業主は、年齢階級ごとの人数（総数から配偶関係の不詳を除いた人数）が男性の30〜34歳で約3,050人、女性の30〜34歳で約1,410人と少なく、25〜29歳は男性約1,280人、女性約630人です。人数は抽出による標本誤差を含み、10人単位に四捨五入されているため、特に人数の少ない年齢階級の値は誤差が大きい可能性があります。また、この区分には鍼灸師以外の職業（柔道整復師、あん摩マッサージ指圧師、その他の保健医療従事者など）も含まれます。未婚率は2020年10月1日時点の状態を示すもので、個人の結婚のしやすさを示すものではない点にご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（<a href={CENSUS_T7_ALL_URL} target="_blank" rel="noopener noreferrer" className="underline">総数</a>・<a href={CENSUS_T7_MIKON_URL} target="_blank" rel="noopener noreferrer" className="underline">未婚</a>・<a href={CENSUS_T7_FUSHO_URL} target="_blank" rel="noopener noreferrer" className="underline">配偶関係「不詳」</a>。全国、従業上の地位「総数」「雇人のない業主（家庭内職者を含む）」）、<a href={CENSUS_T10_URL} target="_blank" rel="noopener noreferrer" className="underline">第10表 男女，従業上の地位，職業（小分類）別就業者数</a>（いずれも2026年12月13日確認）。未婚率と割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">鍼灸師等の男女比・年齢と、業主の割合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の職業小分類「あん摩マッサージ指圧師，はり師，きゅう師，柔道整復師」の就業者は118,210人で、男性が85,200人（72.1%）、女性が33,010人（27.9%）です。平均年齢は47.5歳（男性48.1歳、女性46.0歳）で、40歳未満は41,340人（35.0%）、65歳以上は18,670人（15.8%）です（割合は当サイトによる計算）。国勢調査ではこれらの職業が1つの小分類にまとめられているため、鍼灸師だけの人数や男女比は分かりません。
            </p>
            <p>
              従業上の地位別にみると、この小分類では業主（雇人のある業主と雇人のない業主の合計）が64,010人、54.1%を占めます。就業者全体では業主の割合は8.3%で、鍼灸師等は自営で働く人の割合が高い職業です。男性は業主の割合が59.5%、女性は40.3%で、女性は雇用者として働く人の割合（47.9%）が男性（33.5%）より高くなっています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>従業上の地位</th><th className={th}>総数</th><th className={th}>男性</th><th className={th}>女性</th></tr></thead>
                <tbody>
                  {status.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.t}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              従業上の地位が「不詳」の600人（0.5%）は表に含めていません。開業している方との婚活では、収入が月ごとに変わる可能性や、施術所の営業日・営業時間に合わせた生活になることを前提に、お互いの働き方を話し合っておくことが大切です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」第9-1表 男女，年齢（5歳階級），職業（小分類）別就業者数…及び平均年齢</a>、<a href={CENSUS_T10_URL} target="_blank" rel="noopener noreferrer" className="underline">第10表 男女，従業上の地位，職業（小分類）別就業者数</a>（職業小分類「152 あん摩マッサージ指圧師，はり師，きゅう師，柔道整復師」・全国、いずれも2026年12月13日確認）。結果数値は10人単位に四捨五入され、抽出による標本誤差を含みます。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">就業はり師・きゅう師数と施術所数の推移（厚生労働省）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省「令和６年衛生行政報告例（就業医療関係者）」によると、2024年末現在の就業はり師は136,736人（2022年末比4.0%増）、就業きゅう師は134,730人（同4.1%増）です。2014年末と比べると、はり師は28,199人（約26.0%）、きゅう師は28,088人（約26.3%）増えています（増加数と増加率は当サイトによる計算）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>資格</th><th className={th}>2014年末</th><th className={th}>2020年末</th><th className={th}>2024年末</th></tr></thead>
                <tbody>
                  {licence.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF]"><td className={td}>{r.name}</td><td className={td}>{r.y14}</td><td className={td}>{r.y20}</td><td className={td}>{r.y24}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              この統計は、免許を持って働いている人のうち、施術所で従事している人、専ら出張のみで従事している人、施術所として届け出た区域外に滞在して施術を行っている人に限った人数です（柔道整復師は施術所で従事している人のみ）。病院などに勤務する人は含まれず、男女別の人数も公表されていません。はり師ときゅう師の両方の免許で働く人はそれぞれの人数に含まれるため、両者を合計しても人数にはなりません。
            </p>
            <p>
              施術所数は、2024年末現在で「はり及びきゅうを行う施術所」が35,494か所（2022年末比4.7%増）、「あん摩、マッサージ及び指圧、はり並びにきゅうを行う施術所」が38,595か所（同0.6%増）です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_KEKKA3_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和６年衛生行政報告例（就業医療関係者）の概況」結果の概要 3 就業あん摩マッサージ指圧師・はり師・きゅう師・柔道整復師及び施術所</a> 表5・表6、<a href={MHLW_GAIYO_URL} target="_blank" rel="noopener noreferrer" className="underline">同 概要（利用上の注意）</a>（各年末現在、<a href={MHLW_PAGE_URL} target="_blank" rel="noopener noreferrer" className="underline">概況ページ</a>）。2026年12月13日確認。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">鍼灸師になるまでの道のりと、開業・出張の届出</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              あん摩マツサージ指圧師、はり師、きゆう師等に関する法律（あはき法）では、医師以外の人がはり・きゅうを業として行うには、はり師免許・きゅう師免許が必要です（第1条）。免許は、文部科学大臣が認定した学校または厚生労働大臣・都道府県知事が認定した養成施設で3年以上必要な知識と技能を修得し、国家試験に合格した人に与えられます（第2条）。
            </p>
            <p>
              国家試験を実施する東洋療法研修試験財団によると、2025年度（第34回）のはり師国家試験は受験者3,920人・合格者2,634人（合格率67.2%）、きゅう師国家試験は受験者3,858人・合格者2,720人（同70.5%）でした。
            </p>
            <p>
              施術所を開設した人は、開設後10日以内に所在地の都道府県知事に届け出る必要があり（第9条の2）、施術所を持たず専ら出張のみで業務を行う人も、業務を開始したときに住所地の都道府県知事に届け出る必要があります（第9条の3）。鍼灸師の働き方には、施術所の開設、出張のみでの施術、施術所や医療機関などへの勤務があり、お相手がどの形で働いているかによって、収入の安定性や休日の取り方が異なると考えられます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={AHAKI_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">あん摩マツサージ指圧師、はり師、きゆう師等に関する法律（e-Gov法令検索）</a> 第1条・第2条・第9条の2・第9条の3、<a href={EXAM_URL} target="_blank" rel="noopener noreferrer" className="underline">公益財団法人東洋療法研修試験財団「過去の受験者数・合格者数」</a>（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">鍼灸師の年収について</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでは、鍼灸師の年収を示す公的統計を確認できていません。令和7年賃金構造基本統計調査の職種別の表（第1表）では、保健医療関係の職種は医師・看護師・理学療法士など14区分と「その他の保健医療従事者」に分かれており、はり師・きゅう師の単独の区分はありません。「その他の保健医療従事者」に鍼灸師が含まれるかどうかも確認できていないため、当サイトでは年収の目安を掲載していません。
            </p>
            <p>
              また、賃金構造基本統計調査は事業所に雇用されて働く労働者を対象としており、国勢調査で鍼灸師等の過半数を占める業主（自営業）の収入は含まれません。年収の条件で相手を探す場合の統計は<Link href="/knowledge/income-male-300/" className="text-[#A08447] underline">年収300万円の男性の婚活</Link>のページでも紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={WAGE_T1_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和7年賃金構造基本統計調査」（職種）第1表 職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）</a>（2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">鍼灸師との婚活で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              上記の統計と制度をふまえ、当サイトでは、交際の段階で次の点を話し合っておくことをおすすめします。いずれも働き方によって大きく異なるため、一般論ではなくお相手の状況を確認することが大切です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>働き方の形（施術所を開設している・出張のみ・施術所や医療機関に勤務している）</li>
              <li>開業している場合、施術所の営業日・営業時間と、休日の取り方</li>
              <li>開業や移転の予定がある場合、その時期と場所（結婚後の住まいに関わるため）</li>
              <li>収入の見通しと、家計の分担についての考え方</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">※この一覧は当サイトの考えに基づくもので、統計から直接導いたものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">鍼灸師との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成）では、店舗名に「鍼」「はりきゅう」「はり灸」「治療院」「整骨」「接骨」を含む相談所は確認できませんでした（2026年12月13日時点）。結婚相談所の会員に鍼灸師がどの程度在籍しているかについても、当サイトでは各社の会員構成を確認できていません。
            </p>
            <p>
              鍼灸師との出会いを希望される場合や、ご自身が鍼灸師で施術所の営業日に合わせて活動したい場合は、無料相談の際に、希望する職業の会員の状況、お見合いの曜日・時間帯の調整のしやすさ、職業・収入の確認方法を質問することをおすすめします。結婚相談所での活動の流れは<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>、料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ほかの職業・働き方の統計</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              同じ保健医療の職業として<Link href="/knowledge/kangoshi/" className="text-[#A08447] underline">看護師の出会いと婚活</Link>・<Link href="/knowledge/yakuzaishi/" className="text-[#A08447] underline">薬剤師の婚活</Link>のページで、人数・男女比・勤務先を厚生労働省の統計で紹介しています。開業している鍼灸師に関わる統計として<Link href="/knowledge/jieigyou/" className="text-[#A08447] underline">自営業の結婚と婚活</Link>、収入面の統計として<Link href="/knowledge/income-male-300/" className="text-[#A08447] underline">年収300万円の男性の婚活</Link>のページもあわせてご覧ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/biyoushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">美容師の結婚と婚活</Link>
            <Link href="/knowledge/kangoshi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">看護師の出会いと婚活</Link>
            <Link href="/knowledge/yakuzaishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">薬剤師の婚活</Link>
            <Link href="/knowledge/jieigyou/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自営業の結婚と婚活</Link>
            <Link href="/knowledge/income-male-300/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収300万円の男性の婚活</Link>
            <Link href="/knowledge/ishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">医者（医師）との婚活</Link>
            <Link href="/knowledge/hoikushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">保育士の結婚と婚活</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/rigaku-ryouhoushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">理学療法士の結婚と婚活</Link>
            <Link href="/knowledge/gakureki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">学歴と婚活（高卒の婚活）</Link>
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

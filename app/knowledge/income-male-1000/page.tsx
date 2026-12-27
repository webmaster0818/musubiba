import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-07 確認）。
// ・未婚男性・男性有業者の所得階級別人数：総務省「令和4年就業構造基本調査」全国編 第40表
//   「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」
//   （e-Stat statInfId=000040077301、fileKind=0 の xlsx）。男・従業上の地位総数・教育総数の列。配偶関係は「総数」「うち未婚」の2区分のみ。
//   割合の分母は所得階級（50万円未満〜1500万円以上）の合計＝所得不詳を除く。1000万円以上＝1000〜1249万円・1250〜1499万円・1500万円以上の合計。
//   800万円以上＝800〜899万円以上の合計。割合・合計・「結婚経験がある割合」（（総数－うち未婚）÷総数）はすべて当サイト算出
// ・男性の給与階級別給与所得者数（令和3年分・令和7年分）、男性の平均給与597万円・男性給与所得者2,934万人：国税庁「令和7年分 民間給与実態統計調査」（minkan2025/pdf/2025_001.pdf）第1部 概要・第16表（2026-12-27 確認。令和6年分から更新）。
//   1,000万円超・800万円超の合計と構成比は人数から当サイト算出
// ・IBJの男性会員の年収分布（2026年9月時点・1,000万円以上12.8%・〜999万円11.8%）：IBJ「数字でIBJチェック！」男女別の年収（ブラウザのUAで取得）
// ・IBJメンバーズの男性の年収基準（最も高い区分が40〜44歳・エリア①の650万円以上）：公式「よくあるご質問」（2026-12-07 確認）
// ・確認できなかったこと：年収1,000万円以上の男性の有配偶率（第40表に有配偶の区分がない）、結婚相談所の成婚者の年収分布（IBJ・各社とも公表なし）、
//   年収1,000万円以上を入会条件とする相談所の公式な条件一覧（本ページでは扱わない）、2022年10月以降の未婚男性の所得分布

const ES_T40 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077301";
const NTA_URL = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm";
const NTA_PDF = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const IBJM_FAQ = "https://www.loungemembers.com/faq";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 第40表（男・未婚・有業者）。known＝所得不詳を除く人数
const single = [
  { age: "25〜29歳", total: 2200100, known: 2163700, ge10: 9000, ge10p: "0.4", ge8: 22900, ge8p: "1.1", all10: "0.6" },
  { age: "30〜34歳", total: 1447600, known: 1417500, ge10: 16800, ge10p: "1.2", ge8: 41700, ge8p: "2.9", all10: "2.1" },
  { age: "35〜39歳", total: 1185400, known: 1147900, ge10: 18400, ge10p: "1.6", ge8: 44800, ge8p: "3.9", all10: "4.4" },
  { age: "40〜44歳", total: 1040700, known: 1004400, ge10: 19100, ge10p: "1.9", ge8: 44500, ge8p: "4.4", all10: "6.8" },
  { age: "45〜49歳", total: 1117600, known: 1080100, ge10: 18700, ge10p: "1.7", ge8: 55000, ge8p: "5.1", all10: "9.0" },
];

// 第40表（男・有業者）。年収1000万円以上の男性の人数と、うち未婚の人数
const high = [
  { age: "25〜29歳", all: 16100, single: 9000, exp: "44.1", exp4: "33.2" },
  { age: "30〜34歳", all: 61200, single: 16800, exp: "72.5", exp4: "58.3" },
  { age: "35〜39歳", all: 147400, single: 18400, exp: "87.5", exp4: "67.0" },
  { age: "40〜44歳", all: 251500, single: 19100, exp: "92.4", exp4: "73.6" },
  { age: "45〜49歳", all: 395200, single: 18700, exp: "95.3", exp4: "73.7" },
];

// 民間給与実態統計調査 第16表（男・千人・%）
const ntaTop = [
  { label: "800万円超 900万円以下", r3: 1359, r7: 1536, p: "5.2" },
  { label: "900万円超 1,000万円以下", r3: 903, r7: 1096, p: "3.7" },
  { label: "1,000万円超 1,500万円以下", r3: 1713, r7: 2135, p: "7.3" },
  { label: "1,500万円超 2,000万円以下", r3: 381, r7: 539, p: "1.8" },
  { label: "2,000万円超 2,500万円以下", r3: 114, r7: 147, p: "0.5" },
  { label: "2,500万円超", r3: 133, r7: 178, p: "0.6" },
];

export const metadata: Metadata = {
  title: "年収1000万円の男性と婚活｜30代の未婚男性で該当するのは1.4%・年収別の結婚経験【統計】",
  description:
    "総務省の令和4年就業構造基本調査から、30〜39歳の働く未婚男性のうち年収1,000万円以上は1.4%と当サイトで算出しました。年齢別の人数、年収1,000万円以上の男性の未婚割合、国税庁の給与分布を整理しています。",
  alternates: { canonical: "/knowledge/income-male-1000/" },
};

const faqs = [
  {
    q: "年収1,000万円以上の未婚男性はどのくらいいますか？",
    a: "総務省の令和4年就業構造基本調査から当サイトが算出したところ、働いている未婚男性のうち主な仕事の年収が1,000万円以上の方は、25〜29歳で0.4%、30〜34歳で1.2%、35〜39歳で1.6%、40〜44歳で1.9%でした。30〜39歳の合計では約3.5万人（1.4%）です。割合は所得が不詳の方を除いて算出しています。",
  },
  {
    q: "年収1,000万円以上の男性のうち、未婚の方の割合は？",
    a: "同調査で年収1,000万円以上の男性有業者のうち、未婚の方は30〜34歳で27.5%、35〜39歳で12.5%、40〜44歳で7.6%でした（当サイト算出）。30〜44歳の年収1,000万円以上の男性約46万人のうち、未婚の方は約5.4万人です。年齢が上がるほど、該当する男性の多くが結婚を経験しています。",
  },
  {
    q: "年収1,000万円を超える男性は全体の何%ですか？",
    a: "国税庁の令和7年分民間給与実態統計調査では、1年を通じて勤務した男性の給与所得者2,934万人のうち、年間給与が1,000万円を超える方は約300万人で10.2%でした（当サイト算出）。令和3年分の7.8%から増えています。既婚・未婚の区別はなく、自営業の方は含まれません。",
  },
  {
    q: "結婚相談所には年収1,000万円以上の男性会員がいますか？",
    a: "IBJは「数字でIBJチェック！」で、男性会員のうち年収1,000万円以上の方が12.8%（2026年9月時点）と公表しています。50代以上の会員も含む数値で、就業構造基本調査の未婚男性とは対象が異なるため、単純な比較はできません。",
  },
  {
    q: "年収1,000万円以上の男性を条件にすると、出会える人数はどう変わりますか？",
    a: "当サイトの算出では、30〜39歳の働く未婚男性のうち年収800万円以上は3.4%、1,000万円以上は1.4%です。年収400万円以上（30〜34歳39.7%）と比べると、該当する方は大きく減ります。年齢・居住地などの条件を重ねると、さらに少なくなります。",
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
  headline: "年収1000万円の男性と婚活｜未婚男性で該当する割合と、年収1,000万円以上の男性の結婚経験",
  description: "総務省の令和4年就業構造基本調査と国税庁の民間給与実態統計調査にもとづき、未婚男性のうち年収1,000万円以上・800万円以上の割合、年収1,000万円以上の男性の未婚割合、男性の高額給与の分布を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-07",
  dateModified: "2026-12-27",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/income-male-1000/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "年収1000万円の男性と婚活", item: "https://mu-su-bi-ba.com/knowledge/income-male-1000/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);

export default function KnowledgeIncomeMale1000() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "年収1000万円の男性と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          年収1000万円の男性と婚活｜未婚男性で該当する割合と、年収1,000万円以上の男性の結婚経験
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月27日（国税庁の民間給与実態統計調査を令和7年分に更新。就業構造基本調査・IBJ の値は2026年12月7日に確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />30代の働く未婚男性で、年収1,000万円以上の方は1.4%です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>総務省の令和4年就業構造基本調査によると、働いている未婚男性のうち<strong>年収1,000万円以上の方は30〜39歳の合計で約3.5万人（1.4%）</strong>でした。800万円以上に広げても3.4%です（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>年収1,000万円以上の男性のうち<strong>未婚の方は、35〜39歳で12.5%、40〜44歳で7.6%</strong>です。年収が高い層ほど結婚を経験している方の割合が高く、同年代の年収400万円台の男性を上回ります（当サイト算出。因果関係を示すものではありません）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>国税庁の令和7年分民間給与実態統計調査では、1年を通じて勤務した<strong>男性の10.2%（約300万人）が年間給与1,000万円超</strong>でした。既婚の方を含む全体の値で、平均給与は597万円です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの公開データでは、男性会員のうち年収1,000万円以上の方は<strong>12.8%</strong>（2026年9月時点）です。年収1,000万円以上を条件にする場合は、年齢などほかの条件の幅をあわせて検討することが目安になります。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          年収400万円前後の男性の状況は<Link href="/knowledge/income-male-400/" className="text-[#A08447] underline">年収400万円の男性と結婚</Link>、年収600万円前後は<Link href="/knowledge/income-male-600/" className="text-[#A08447] underline">年収600万円の男性と婚活</Link>のページで整理しています。本ページでは、<strong>年収800万円・1,000万円以上の高い年収</strong>に絞って、官公庁の統計表から当サイトが算出した値をご紹介します。
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">未婚男性のうち年収1,000万円以上・800万円以上の割合</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            令和4年就業構造基本調査（2022年10月1日現在）の有業者の集計です。年収は「主な仕事からの年間収入・収益」の区分で、副業や資産からの収入は含みません。無業の方は含まれません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>未婚男性（有業者）</th><th className={th}>うち年収1,000万円以上</th><th className={th}>うち年収800万円以上</th><th className={th}>参考：男性有業者全体の1,000万円以上</th></tr>
              </thead>
              <tbody>
                {single.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.age}</td>
                    <td className={td}>{fmt(r.total)}人</td>
                    <td className={td}><strong>{r.ge10p}%</strong>（{fmt(r.ge10)}人）</td>
                    <td className={td}>{r.ge8p}%（{fmt(r.ge8)}人）</td>
                    <td className={td}>{r.all10}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>働いている未婚男性のうち年収1,000万円以上の方は、どの年齢でも2%未満です。30〜39歳の合計は35,200人で、所得が判明している未婚男性の1.4%にあたります。年収800万円以上でも30〜39歳の合計は86,500人（3.4%）です（いずれも当サイト算出）。</p>
            <p>既婚の方を含む男性有業者全体では、年収1,000万円以上の割合は40〜44歳で6.8%、45〜49歳で9.0%に上がります。同じ年齢でも、未婚の男性は全体と比べて高い年収の方の割合が低い傾向があります。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」</a>（e-Stat、2026年12月7日確認）。人数は表の値（百人単位で表章）で、割合と合計は当サイト算出です。年収1,000万円以上＝1000〜1249万円・1250〜1499万円・1500万円以上の合計、800万円以上＝800〜899万円以上の合計です。割合の分母は所得が不詳の方を除いた人数です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年収1,000万円以上の男性のうち、未婚の方の人数</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            同じ第40表から、年収1,000万円以上の男性有業者の人数と、そのうち未婚の方の人数を年齢別に並べました。「結婚経験がある割合」は未婚ではない方（有配偶・死別・離別）の割合で、有配偶率ではありません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>年収1,000万円以上の男性</th><th className={th}>うち未婚</th><th className={th}>結婚経験がある割合</th><th className={th}>参考：年収400〜499万円の結婚経験がある割合</th></tr>
              </thead>
              <tbody>
                {high.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.age}</td>
                    <td className={td}>{fmt(r.all)}人</td>
                    <td className={td}>{fmt(r.single)}人（{pct(r.single, r.all)}%）</td>
                    <td className={td}><strong>{r.exp}%</strong></td>
                    <td className={td}>{r.exp4}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>30〜44歳で年収1,000万円以上の男性は約46万人（460,100人）で、そのうち未婚の方は約5.4万人（54,300人・11.8%）でした。35〜39歳では年収1,000万円以上の男性の87.5%、40〜44歳では92.4%が結婚を経験しています（いずれも当サイト算出）。</p>
            <p>年収1,000万円以上の男性は、30代後半以降では多くが既婚です。結婚後に収入が上がった方も含まれるため、この表から「年収が高いと結婚しやすい」という因果関係までは読み取れませんが、未婚で年収1,000万円以上という条件に当てはまる方が限られていることは確認できます。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表</a>（男・従業上の地位総数・教育総数、e-Stat、2026年12月7日確認）。割合は当サイト算出。結婚経験がある割合＝（総数－うち未婚）÷総数です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">男性の高額給与の分布（国税庁 民間給与実態統計調査）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            国税庁の民間給与実態統計調査は、民間の事業所に1年を通じて勤務した給与所得者の年間給与の集計です。既婚・未婚の区別はなく、自営業の方は含まれません。令和7年分の男性の給与所得者は2,934万人です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年間給与額（男性）</th><th className={th}>令和3年分</th><th className={th}>令和7年分</th><th className={th}>令和7年分の構成比</th></tr></thead>
              <tbody>
                {ntaTop.map((r) => (
                  <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={td}>{r.label}</td><td className={td}>{fmt(r.r3)}千人</td><td className={td}>{fmt(r.r7)}千人</td><td className={td}>{r.p}%</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>男性で年間給与1,000万円超の方は、令和7年分で2,999千人（<strong>10.2%</strong>）、令和3年分の2,341千人（7.8%）から増えています。800万円超では5,631千人（19.2%）です（合計と構成比は当サイト算出）。1,000万円超の方の多くは1,000万円超1,500万円以下の区分（2,135千人）に属しています。</p>
            <p>この調査の対象には既婚の方が多く含まれます。上の就業構造基本調査でみたとおり、未婚男性に限ると年収1,000万円以上の割合は大きく下がる点にご留意ください。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：<a href={NTA_URL} {...ext}>国税庁「令和7年分 民間給与実態統計調査」</a>（<a href={NTA_PDF} {...ext}>調査結果報告 PDF</a>）第1部 概要、第16表「給与階級別給与所得者数・構成割合」（男）。2026年12月27日確認。合計と合算した構成比は人数から当サイト算出です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所と年収1,000万円以上の男性</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>IBJは「数字でIBJチェック！」で、男性会員の年収分布を300万円未満2.8%・〜399万円8.5%・〜599万円36.0%・〜799万円28.2%・〜999万円11.8%・<strong>1,000万円以上12.8%</strong>と公表しています（2026年9月時点）。IBJの会員には50代以上の方も含まれるため、上の統計とは対象が異なり、単純には比較できません。</p>
            <p>結婚相談所では、多くの場合、男性に収入証明書の提出を求めています。年収の基準を設けている相談所の例として、IBJメンバーズは男性の年収基準を年齢とエリアで定めており、最も高い区分は新宿・銀座・有楽町・東京・横浜の各店の40〜44歳で650万円以上です（2026年12月7日 公式サイトで確認）。年収1,000万円以上の男性だけを紹介する仕組みかどうかは相談所ごとに異なるため、入会前の無料相談で、希望条件に合う会員の状況を確認されることをおすすめします。</p>
            <p>相談所ごとの料金は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>、費用の考え方は<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の費用</Link>のページで整理しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>男女別の年収、<a href={IBJM_FAQ} {...ext}>IBJメンバーズ「よくあるご質問」</a>（いずれも2026年12月7日確認）。条件は変更されることがあるため、入会前に各社の公式サイトでご確認ください。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">本ページで確認できなかったこと</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li>年収1,000万円以上の男性の有配偶率（第40表は配偶関係が「総数」「うち未婚」の2区分のため、死別・離別を含む「結婚経験がある割合」で示しています）</li>
            <li>結婚相談所で成婚した方の年収分布（IBJ・各社とも公表を確認できませんでした）</li>
            <li>2022年10月以降の未婚男性の所得分布（次回の就業構造基本調査の公表まで最新値はありません）</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/income-male-600/" className={pill}>年収600万円の男性と婚活</Link>
            <Link href="/knowledge/income-male-400/" className={pill}>年収400万円の男性と結婚</Link>
            <Link href="/knowledge/income-female-500/" className={pill}>年収500万円の女性と結婚</Link>
            <Link href="/knowledge/tekireiki/" className={pill}>結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活</Link>
            <Link href="/mens/" className={pill}>男性の結婚相談所比較</Link>
            <Link href="/review/celebkon/" className={pill}>セレブ婚（年収1,000万円以上の男性専門）の評判・料金</Link>
            <Link href="/knowledge/income-male-800/" className={pill}>30歳・年収800万円の男性の婚活</Link>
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

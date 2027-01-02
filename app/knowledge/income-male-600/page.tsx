import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-07 確認）。
// ・未婚男性・男性有業者の所得階級別人数：総務省「令和4年就業構造基本調査」全国編 第40表
//   「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」
//   （e-Stat statInfId=000040077301、fileKind=0 の xlsx）。男・従業上の地位総数・教育総数の列。配偶関係は「総数」「うち未婚」の2区分のみ。
//   割合の分母は所得階級の合計＝所得不詳を除く。600万円以上＝600〜699万円以上の合計。割合・合計・結婚経験がある割合はすべて当サイト算出
// ・男性の給与階級別給与所得者数（令和3年分・令和7年分）、男性の平均給与597万円：国税庁「令和7年分 民間給与実態統計調査」（2025_001.pdf、2026-12-28 確認。令和6年分から更新）第1部 概要・第16表。
//   600万円超の合計と構成比は人数から当サイト算出
// ・IBJの男性会員の年収分布（2026年9月時点）：IBJ「数字でIBJチェック！」男女別の年収。600万円以上（〜799万円・〜999万円・1,000万円以上）の合計は当サイト算出
// ・IBJメンバーズの男性の年収基準（40〜44歳はエリア①650万円以上・エリア②600万円以上・福岡店550万円以上）：公式「よくあるご質問」
// ・確認できなかったこと：所得階級別の有配偶率、結婚相談所の成婚者の年収分布、2022年10月以降の未婚男性の所得分布

const ES_T40 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077301";
const NTA_URL = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm";
const NTA_PDF = "https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/pdf/2025_001.pdf";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const IBJM_FAQ = "https://www.loungemembers.com/faq";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 第40表（男・未婚・有業者）。ge6＝600万円以上、ge5p＝500万円以上の割合、all6＝男性有業者全体の600万円以上の割合
const single = [
  { age: "25〜29歳", total: 2200100, ge6: 110100, ge6p: "5.1", ge5p: "12.0", all6: "6.2" },
  { age: "30〜34歳", total: 1447600, ge6: 131100, ge6p: "9.2", ge5p: "20.7", all6: "16.9" },
  { age: "35〜39歳", total: 1185400, ge6: 155700, ge6p: "13.6", ge5p: "24.1", all6: "28.0" },
  { age: "40〜44歳", total: 1040700, ge6: 146500, ge6p: "14.6", ge5p: "24.9", all6: "35.7" },
  { age: "45〜49歳", total: 1117600, ge6: 189800, ge6p: "17.6", ge5p: "28.3", all6: "40.4" },
];

// 同 第40表（男・有業者）。年収階級別に、結婚経験がある人（総数－未婚）の割合（%）
const married = [
  { age: "25〜29歳", v4: "33.2", v5: "42.0", v6: "38.1", v7: "39.6" },
  { age: "30〜34歳", v4: "58.3", v5: "68.1", v6: "73.5", v7: "77.8" },
  { age: "35〜39歳", v4: "67.0", v5: "77.8", v6: "80.4", v7: "82.0" },
  { age: "40〜44歳", v4: "73.6", v5: "80.0", v6: "85.8", v7: "88.0" },
  { age: "45〜49歳", v4: "73.7", v5: "80.4", v6: "84.6", v7: "86.5" },
];

export const metadata: Metadata = {
  title: "年収600万円の男性と婚活｜30代の未婚男性で該当するのは11.2%・年収別の結婚経験【統計】",
  description:
    "総務省の令和4年就業構造基本調査から、30〜39歳の働く未婚男性のうち年収600万円以上は11.2%と当サイトで算出しました。年齢別の割合、年収600万円台の男性の結婚経験、国税庁の給与分布、相談所の年収基準を整理しています。",
  alternates: { canonical: "/knowledge/income-male-600/" },
};

const faqs = [
  {
    q: "年収600万円以上の未婚男性はどのくらいいますか？",
    a: "総務省の令和4年就業構造基本調査から当サイトが算出したところ、働いている未婚男性のうち主な仕事の年収が600万円以上の方は、25〜29歳で5.1%、30〜34歳で9.2%、35〜39歳で13.6%、40〜44歳で14.6%でした。30〜39歳の合計では約28.7万人（11.2%）です。割合は所得が不詳の方を除いて算出しています。",
  },
  {
    q: "年収600万円台の男性は、どのくらい結婚していますか？",
    a: "同調査で年収600〜699万円の男性有業者のうち、結婚経験がある方（有配偶・死別・離別）は30〜34歳で73.5%、35〜39歳で80.4%、40〜44歳で85.8%でした（当サイト算出）。同年代の年収400〜499万円（58.3%・67.0%・73.6%）より高い割合です。統計は同時点の分布で、因果関係を示すものではありません。",
  },
  {
    q: "男性の年収600万円は平均より高いですか？",
    a: "国税庁の令和7年分民間給与実態統計調査では、1年を通じて勤務した男性の平均給与は597万円で、年間給与600万円超の男性は37.4%でした（当サイト算出）。既婚・未婚を合わせた値です。未婚男性に限ると、年収600万円以上の割合は30代で1割前後に下がります。",
  },
  {
    q: "年収600万円の条件がある結婚相談所はありますか？",
    a: "IBJメンバーズは男性の年収基準を年齢とエリアで定めており、40〜44歳は新宿・銀座・有楽町・東京・横浜の各店で650万円以上、名古屋・大阪・神戸の各店で600万円以上、福岡店で550万円以上です（2026年12月7日 公式サイトで確認）。なお、神戸店は2026年12月末で営業を終了し、2027年1月から大阪店へ統合すると案内されています（2026年12月22日確認）。基準は相談所ごとに異なります。",
  },
  {
    q: "結婚相談所の男性会員で年収600万円以上の方の割合は？",
    a: "IBJの「数字でIBJチェック！」の男性会員の年収分布（2026年9月時点）から当サイトが算出すると、600万円以上の方は52.8%でした。50代以上の会員も含む数値で、就業構造基本調査の未婚男性とは対象が異なります。",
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
  headline: "年収600万円の男性と婚活｜未婚男性で該当する割合と、年収600万円台の男性の結婚経験",
  description: "総務省の令和4年就業構造基本調査と国税庁の民間給与実態統計調査にもとづき、未婚男性のうち年収600万円以上の割合、年収600万円台の男性の結婚経験の割合、男性の給与分布、結婚相談所の年収基準を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-07",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/income-male-600/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "年収600万円の男性と婚活", item: "https://mu-su-bi-ba.com/knowledge/income-male-600/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const fmt = (n: number) => n.toLocaleString("ja-JP");

export default function KnowledgeIncomeMale600() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "年収600万円の男性と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          年収600万円の男性と婚活｜未婚男性で該当する割合と、年収600万円台の男性の結婚経験
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月28日（国税庁の民間給与実態統計調査を令和7年分に更新。就業構造基本調査と IBJ の公開データは2026年12月7日に確認し、相談所の年収基準は同日に公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />30代の働く未婚男性で、年収600万円以上の方は約1割です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>総務省の令和4年就業構造基本調査によると、働いている未婚男性のうち<strong>年収600万円以上の方は30〜39歳の合計で約28.7万人（11.2%）</strong>でした。25〜44歳では9.5%です（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>年収600〜699万円の男性のうち、<strong>結婚経験がある方は30〜34歳で73.5%、35〜39歳で80.4%</strong>です（当サイト算出。因果関係を示すものではありません）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>国税庁の令和7年分民間給与実態統計調査では、男性の平均給与は597万円で、<strong>年間給与600万円超の男性は37.4%</strong>でした。既婚の方を含む値のため、未婚男性に限った割合より高くなります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所の年収基準は相談所ごとに異なり、IBJメンバーズでは<strong>40〜44歳の基準が600万円以上〜650万円以上</strong>（エリアによる。福岡店は550万円以上）です。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          年収400万円前後については<Link href="/knowledge/income-male-400/" className="text-[#A08447] underline">年収400万円の男性と結婚</Link>、年収1,000万円以上については<Link href="/knowledge/income-male-1000/" className="text-[#A08447] underline">年収1000万円の男性と婚活</Link>のページで整理しています。本ページでは<strong>年収600万円</strong>を目安にした場合の該当割合を、年齢別にご紹介します。
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢別：未婚男性のうち年収600万円以上の割合</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            令和4年就業構造基本調査（2022年10月1日現在）の有業者の集計です。年収は「主な仕事からの年間収入・収益」の区分で、副業などの収入は含みません。無業の方は含まれません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>未婚男性（有業者）</th><th className={th}>うち年収600万円以上</th><th className={th}>参考：うち年収500万円以上</th><th className={th}>参考：男性有業者全体の600万円以上</th></tr>
              </thead>
              <tbody>
                {single.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.age}</td>
                    <td className={td}>{fmt(r.total)}人</td>
                    <td className={td}><strong>{r.ge6p}%</strong>（{fmt(r.ge6)}人）</td>
                    <td className={td}>{r.ge5p}%</td>
                    <td className={td}>{r.all6}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>働いている未婚男性のうち年収600万円以上の方は、20代後半で5.1%、30代前半で9.2%、30代後半で13.6%と、年齢とともに上がります。年収500万円以上と比べると、30代ではおよそ半分です。年収の条件を600万円にするか500万円にするかで、該当する方の数が大きく変わる目安になります（当サイト算出）。</p>
            <p>既婚の方を含む男性有業者全体では、35〜39歳の28.0%、40〜44歳の35.7%が年収600万円以上で、未婚男性の約2倍以上の割合です。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」</a>（e-Stat、2026年12月7日確認）。人数は表の値（百人単位で表章）で、割合と合計は当サイト算出です。割合の分母は所得が不詳の方を除いた人数です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年収400万円台〜700万円台の男性の結婚経験の割合</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            同じ第40表から、年収100万円刻みの階級ごとに、未婚ではない方（有配偶・死別・離別）の割合を当サイトで算出しました。有配偶率ではなく、結婚経験がある方の割合です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢＼年収</th><th className={th}>400〜499万円</th><th className={th}>500〜599万円</th><th className={th}>600〜699万円</th><th className={th}>700〜799万円</th></tr>
              </thead>
              <tbody>
                {married.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.age}</td>
                    <td className={td}>{r.v4}%</td>
                    <td className={td}>{r.v5}%</td>
                    <td className={`${td} bg-[#FAF7F2] font-medium`}>{r.v6}%</td>
                    <td className={td}>{r.v7}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>30歳以上では、年収が高い階級ほど結婚経験がある方の割合が高くなっています。年収600万円台の男性は、30代後半で約8割が結婚を経験しています。一方、25〜29歳では500万円台（42.0%）と600万円台（38.1%）の差は小さく、20代では年収と結婚経験の関係がはっきりしません（当サイト算出）。</p>
            <p>結婚後に収入が上がった方や、結婚を機に働き方が変わった方も含まれるため、年収が上がると結婚しやすくなるという因果関係を示すものではありません。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表</a>（男・従業上の地位総数・教育総数、e-Stat、2026年12月7日確認）。割合は（総数－うち未婚）÷総数で当サイト算出です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">男性の平均給与と年収600万円の位置（国税庁）</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>国税庁の令和7年分民間給与実態統計調査によると、1年を通じて勤務した男性の給与所得者2,934万人の平均給与は<strong>597万円</strong>です。年間給与600万円超の男性は10,970千人で<strong>37.4%</strong>、令和3年分の31.9%から上がっています（合計と構成比は第16表の人数から当サイト算出）。600万円超700万円以下の区分は3,100千人（10.6%）でした。</p>
            <p>この値は既婚の方を含む全体の分布で、自営業の方は含まれません。上の就業構造基本調査のとおり、未婚男性に限ると年収600万円以上の割合は30代で1割前後です。「平均程度の年収」という感覚で条件を決めると、未婚の方の中では該当する方が少なくなる点にご留意ください。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：<a href={NTA_URL} {...ext}>国税庁「令和7年分 民間給与実態統計調査」</a>（<a href={NTA_PDF} {...ext}>調査結果報告 PDF</a>）第1部 概要、第16表「給与階級別給与所得者数・構成割合」（男）。2026年12月28日確認。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所の年収基準と会員の年収</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>IBJメンバーズは、男性の入会資格として昨年度1年間の年収基準を定めています。新宿・銀座・有楽町・東京・横浜の各店は25〜29歳450万円以上・30〜34歳500万円以上・35〜39歳550万円以上・40〜44歳650万円以上、名古屋・大阪・神戸・福岡の各店はそれぞれ50万円低い基準です（福岡店の40〜44歳は550万円以上）。資産3,000万円以上の方は基準に満たなくても対象です（2026年12月7日 公式サイトで確認）。なお、神戸店は2026年12月末で営業を終了し、2027年1月から大阪店へ統合すると案内されています（2026年12月22日確認）。</p>
            <p>IBJは「数字でIBJチェック！」で、男性会員の年収分布（2026年9月時点）を〜599万円36.0%・〜799万円28.2%・〜999万円11.8%・1,000万円以上12.8%などと公表しています。<strong>600万円以上の合計は52.8%</strong>です（当サイト算出）。50代以上の会員も含むため、上の統計とは対象が異なります。</p>
            <p>年収基準のない相談所も含めた比較は<Link href="/mens/" className="text-[#A08447] underline">男性の結婚相談所比較</Link>、料金は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>のページで整理しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：<a href={IBJM_FAQ} {...ext}>IBJメンバーズ「よくあるご質問」</a>、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>男女別の年収（いずれも2026年12月7日確認）。条件は変更されることがあるため、入会前に各社の公式サイトでご確認ください。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">本ページで確認できなかったこと</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li>年収別の有配偶率（第40表は配偶関係が「総数」「うち未婚」の2区分のため、死別・離別を含む割合で示しています）</li>
            <li>結婚相談所で成婚した方の年収分布（IBJ・各社とも公表を確認できませんでした）</li>
            <li>2022年10月以降の未婚男性の所得分布</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/income-male-1000/" className={pill}>年収1000万円の男性と婚活</Link>
            <Link href="/knowledge/income-male-400/" className={pill}>年収400万円の男性と結婚</Link>
            <Link href="/knowledge/income-female-500/" className={pill}>年収500万円の女性と結婚</Link>
            <Link href="/knowledge/tekireiki/" className={pill}>結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/review/ibj-members/" className={pill}>IBJメンバーズの評判</Link>
            <Link href="/mens/" className={pill}>男性の結婚相談所比較</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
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

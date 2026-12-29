import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-11 確認）。
// ・未婚男性・男性有業者の所得階級別人数：総務省「令和4年就業構造基本調査」全国編 第40表
//   「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」
//   （e-Stat statInfId=000040077301、https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040077301&fileKind=0 の xlsx、シート a040）。
//   男・教育＝0_総数（M列）。従業上の地位は「0_総数」「22_うち正規の職員・従業員」「23_うち非正規の職員・従業員」を使用。
//   配偶関係は「総数」「うち未婚」の2区分のみのため、結婚経験がある割合＝（総数－うち未婚）÷総数（有配偶・死別・離別を含む。有配偶率ではない）。
//   未婚男性の割合の分母は所得階級（50万円未満〜1500万円以上）の合計＝所得不詳を除く。割合・合計・累積割合はすべて当サイト算出
// ・IBJの男性会員の年収分布（2026年9月時点・300万円未満2.8%・〜399万円8.5%）：IBJ「数字でIBJチェック！」男女別の年収。400万円未満の合計は当サイト算出
// ・IBJメンバーズの入会資格（男性25〜44歳・エリアと年齢別の年収基準 400万円以上〜650万円以上・資産3,000万円以上は対象・男性のパート/アルバイトは対象外）：公式「よくあるご質問」
// ・リングベルの入会資格（男性満20〜49歳・年収500万円以上かつ安定したご職業・収入証明書で確認）、見込み年収は不可：公式トップ・公式FAQ
// ・エン婚活エージェントの入会資格（定職に就いていて、安定した収入があること（男性の場合のみ）・男性は年収証明書必須）：公式「よくある質問」Q17
// ・オーネットの入会資格（男性は定職に就いている方が対象・収入証明書を提出）：公式サイト（https://www.onet.co.jp/）の「入会資格はありますか？」
// ・パートナーエージェントの入会資格（男性は安定した収入がある方が対象）：公式「よくあるご質問」（https://www.p-a.jp/visitor/questions/）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・確認できなかったこと：所得階級別の有配偶率、結婚相談所の成婚者の年収分布、年収と結婚の因果関係、2022年10月以降の分布、
//   IBJ男性会員の区分「~399万円」の下限（グラフでは300万円未満の次の区分として表示）、ツヴァイの入会資格（公式サイトが403を返し取得できず）

const ES_T40 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077301";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const IBJM_FAQ = "https://www.loungemembers.com/faq";
const RINGBELL_URL = "https://ringbell-marriage.com/";
const RINGBELL_FAQ = "https://ringbell-marriage.com/faq";
const EN_FAQ = "https://en-konkatsu.com/faq/";
const ONET_URL = "https://www.onet.co.jp/";
const PA_FAQ = "https://www.p-a.jp/visitor/questions/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 第40表（男・未婚・有業者・従業上の地位総数）。lt3＝300万円未満、b3＝300〜399万円、ge3p＝300万円以上の割合、cum4＝400万円未満の累積割合
const single = [
  { age: "20〜24歳", total: 2021600, lt3: 1430200, lt3p: "72.0", b3: 398400, b3p: "20.1", ge3p: "28.0", cum4: "92.1" },
  { age: "25〜29歳", total: 2200100, lt3: 835900, lt3p: "38.6", b3: 641100, b3p: "29.6", ge3p: "61.4", cum4: "68.3" },
  { age: "30〜34歳", total: 1447600, lt3: 511400, lt3p: "36.1", b3: 343300, b3p: "24.2", ge3p: "63.9", cum4: "60.3" },
  { age: "35〜39歳", total: 1185400, lt3: 410400, lt3p: "35.8", b3: 252900, b3p: "22.0", ge3p: "64.2", cum4: "57.8" },
  { age: "40〜44歳", total: 1040700, lt3: 377200, lt3p: "37.6", b3: 210000, b3p: "20.9", ge3p: "62.4", cum4: "58.5" },
  { age: "45〜49歳", total: 1117600, lt3: 373900, lt3p: "34.6", b3: 225300, b3p: "20.9", ge3p: "65.4", cum4: "55.5" },
];

// 同 第40表（男・有業者・従業上の地位総数）。年収階級別に、結婚経験がある人（総数－未婚）の割合（%）
const married = [
  { age: "25〜29歳", v200: "12.8", v250: "17.9", v300: "24.0", v400: "33.2" },
  { age: "30〜34歳", v200: "26.5", v250: "30.5", v300: "44.7", v400: "58.3" },
  { age: "35〜39歳", v200: "37.2", v250: "46.2", v300: "54.8", v400: "67.0" },
  { age: "40〜44歳", v200: "44.8", v250: "50.4", v300: "61.6", v400: "73.6" },
  { age: "45〜49歳", v200: "46.0", v250: "56.3", v300: "62.6", v400: "73.7" },
];

// 同 第40表。年収300〜399万円の男性有業者について、雇用形態別の結婚経験がある割合（%）と、
// 年収300〜399万円の未婚男性に占める正規の職員・従業員の割合（%）。nonRegN＝非正規の職員・従業員で年収300〜399万円の男性の人数
const byType = [
  { age: "25〜29歳", reg: "24.1", nonReg: "15.5", nonRegN: 54200, regShare: "91.4" },
  { age: "30〜34歳", reg: "45.7", nonReg: "30.5", nonRegN: 40700, regShare: "87.5" },
  { age: "35〜39歳", reg: "55.0", nonReg: "34.8", nonRegN: 34800, regShare: "85.8" },
  { age: "40〜44歳", reg: "61.9", nonReg: "39.7", nonRegN: 46900, regShare: "78.8" },
  { age: "45〜49歳", reg: "62.5", nonReg: "41.5", nonRegN: 45500, regShare: "78.6" },
];

export const metadata: Metadata = {
  title: "年収300万円の男性の婚活｜30代前半の働く未婚男性の24.2%が300万円台・年収別の結婚経験【統計】",
  description:
    "総務省の令和4年就業構造基本調査から、30〜34歳の働く未婚男性のうち年収300万円台は24.2%、300万円以上は63.9%と当サイトで算出しました。年収300万円台の男性の結婚経験の割合と、結婚相談所の男性の年収条件を整理しています。",
  alternates: { canonical: "/knowledge/income-male-300/" },
};

const faqs = [
  {
    q: "年収300万円台の男性は結婚できますか？",
    a: "統計上、年収300万円台で結婚している男性は多くいます。総務省の令和4年就業構造基本調査では、主な仕事からの年間収入が300〜399万円の男性有業者のうち、結婚経験がある方（有配偶・死別・離別）の割合は30〜34歳で44.7%、35〜39歳で54.8%、40〜44歳で61.6%でした（当サイト算出）。年収が高い階級ほどこの割合は高くなりますが、統計は同時点の分布であり、年収と結婚の因果関係を示すものではありません。",
  },
  {
    q: "働いている未婚男性の中で、年収300万円台はどのくらいの位置ですか？",
    a: "同調査から当サイトが算出したところ、働いている未婚男性のうち年収300〜399万円の方は、25〜29歳で29.6%、30〜34歳で24.2%、35〜39歳で22.0%でした。年収300万円未満の方は各年齢で35〜39%程度のため、25〜49歳の各年齢階級では、未婚男性の年収の中央値が300〜399万円の階級に含まれる計算です。割合は所得が不詳の方を除いて算出しています。",
  },
  {
    q: "年収300万円台で入会できる結婚相談所はありますか？",
    a: "あります。2026年12月11日に当サイトが公式サイトで確認したところ、エン婚活エージェント・オーネット・パートナーエージェントは、男性に定職や安定した収入を求めていますが、年収の金額基準は記載されていませんでした。一方、IBJメンバーズは男性の年収基準を年齢とエリアで定めており、もっとも低い基準でも400万円以上（資産3,000万円以上の方は対象）、リングベルは年収500万円以上を入会資格としています。",
  },
  {
    q: "正社員かどうかで、年収300万円台の男性の結婚経験の割合は変わりますか？",
    a: "同調査で年収300〜399万円の男性有業者のうち結婚経験がある方は、30〜34歳では正規の職員・従業員で45.7%、非正規の職員・従業員で30.5%、35〜39歳では55.0%と34.8%でした（当サイト算出）。同じ年収の階級でも、雇用形態によって割合に差があります。非正規の職員・従業員で年収300万円台の男性は各年齢で3〜5万人程度と人数が少ない点にご留意ください。",
  },
  {
    q: "結婚相談所の男性会員で、年収400万円未満の方はどのくらいいますか？",
    a: "IBJは「数字でIBJチェック！」で男性会員の年収分布（2026年9月時点）を公表しており、300万円未満が2.8%、〜399万円が8.5%で、合計11.3%でした（当サイト算出）。就業構造基本調査の働く未婚男性と比べると低い割合ですが、IBJの数値には50代以上の会員も含まれ、対象が異なるため単純には比較できません。",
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
  headline: "年収300万円の男性の婚活｜未婚男性の中での位置と、年収300万円台の男性の結婚経験",
  description: "総務省の令和4年就業構造基本調査にもとづき、働く未婚男性のうち年収300万円未満・300万円台の割合、年収300万円台の男性の結婚経験の割合（雇用形態別を含む）、結婚相談所の男性の年収条件を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/income-male-300/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "年収300万円の男性の婚活", item: "https://mu-su-bi-ba.com/knowledge/income-male-300/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const fmt = (n: number) => n.toLocaleString("ja-JP");

export default function KnowledgeIncomeMale300() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "年収300万円の男性の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          年収300万円の男性の婚活｜未婚男性の中での位置と、年収300万円台の男性の結婚経験
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月11日（統計値は同日に e-Stat の令和4年就業構造基本調査の統計表と IBJ の公開データで確認。結婚相談所の入会資格は同日に各社の公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />年収300万円台は、働く未婚男性の中で中央付近の層です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>総務省の令和4年就業構造基本調査によると、働いている未婚男性のうち<strong>年収300〜399万円の方は30〜34歳で24.2%（約34万人）</strong>、年収300万円以上は63.9%でした。25〜49歳の各年齢階級で、未婚男性の年収の中央値は300万円台の階級に含まれます（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>年収300〜399万円の男性有業者のうち、<strong>結婚経験がある方は30〜34歳で44.7%、35〜39歳で54.8%、40〜44歳で61.6%</strong>です。同じ年齢の250〜299万円の階級より8〜14ポイント高い割合です（当サイト算出。因果関係を示すものではありません）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>同じ年収300万円台でも、30代では<strong>正規の職員・従業員の方が非正規の方より結婚経験の割合が15〜20ポイント高い</strong>結果でした（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所では、<strong>年収の金額基準を設けず定職・安定した収入を条件とする相談所</strong>（エン婚活エージェント・オーネット・パートナーエージェント）と、400万円以上・500万円以上の基準を設ける相談所があります。年収300万円台の方は、入会資格を先に確認することをおすすめします。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          年収400万円以上の未婚男性の割合や国税庁の給与分布は<Link href="/knowledge/income-male-400/" className="text-[#A08447] underline">年収400万円の男性と結婚</Link>、年収600万円以上については<Link href="/knowledge/income-male-600/" className="text-[#A08447] underline">年収600万円の男性と婚活</Link>のページで整理しています。本ページでは、<strong>年収300万円未満と300万円台</strong>の層に絞り、同じ官公庁の統計表から当サイトが算出した値をご紹介します。
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢別：働く未婚男性のうち年収300万円未満・300万円台の割合</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            令和4年就業構造基本調査（2022年10月1日現在）の、ふだん収入を得ることを目的として仕事をしている方（有業者）の集計です。年収は「主な仕事からの年間収入・収益」の区分で、副業などの収入は含みません。無業の方は含まれません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>未婚男性（有業者）</th><th className={th}>うち年収300万円未満</th><th className={th}>うち年収300〜399万円</th><th className={th}>年収300万円以上</th><th className={th}>参考：400万円未満の累積</th></tr>
              </thead>
              <tbody>
                {single.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.age}</td>
                    <td className={td}>{fmt(r.total)}人</td>
                    <td className={td}>{r.lt3p}%（{fmt(r.lt3)}人）</td>
                    <td className={`${td} bg-[#FAF7F2]`}><strong>{r.b3p}%</strong>（{fmt(r.b3)}人）</td>
                    <td className={td}>{r.ge3p}%</td>
                    <td className={td}>{r.cum4}%</td>
                  </tr>
                ))}
                <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]">
                  <td className={`${td} font-medium`}>25〜44歳の合計</td>
                  <td className={td}>{fmt(single.slice(1, 5).reduce((s, r) => s + r.total, 0))}人</td>
                  <td className={td}>37.2%（{fmt(single.slice(1, 5).reduce((s, r) => s + r.lt3, 0))}人）</td>
                  <td className={td}><strong>25.2%</strong>（{fmt(single.slice(1, 5).reduce((s, r) => s + r.b3, 0))}人）</td>
                  <td className={td}>62.8%</td>
                  <td className={td}>—</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>25歳以上の働く未婚男性では、年収300万円未満の方が各年齢で35〜39%程度、300〜399万円の方が21〜30%程度です。年収400万円未満の累積は25〜49歳の各年齢で55〜69%程度となり、年収の低い方から数えて半数にあたる位置（中央値）は、いずれも300〜399万円の階級に含まれます（当サイト算出）。年収300万円台は、未婚男性の中では平均的な層といえます。</p>
            <p>20〜24歳では年収300万円未満の方が72.0%で、300万円以上は28.0%にとどまります。25歳を境に300万円以上の割合が6割台に上がり、その後は40代後半まで大きく変わりません。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」</a>（男・うち未婚・従業上の地位総数・教育総数、e-Stat、2026年12月11日確認）。人数は表の値（百人単位で表章）で、割合・合計・累積は当サイト算出です。割合の分母は所得が不詳の方を除いた人数です。「300万円未満」は50万円未満〜250〜299万円の6区分の合計です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年収200万円台・300万円台の男性の結婚経験の割合</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            同じ第40表から、男性有業者を年収の階級別に分け、未婚ではない方（有配偶・死別・離別）の割合を当サイトで算出しました。この表の配偶関係は「総数」と「うち未婚」の2区分のため、有配偶率（現在配偶者がいる方の割合）ではなく、結婚経験がある方の割合です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢＼年収</th><th className={th}>200〜249万円</th><th className={th}>250〜299万円</th><th className={th}>300〜399万円</th><th className={th}>参考：400〜499万円</th></tr>
              </thead>
              <tbody>
                {married.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.age}</td>
                    <td className={td}>{r.v200}%</td>
                    <td className={td}>{r.v250}%</td>
                    <td className={`${td} bg-[#FAF7F2] font-medium`}>{r.v300}%</td>
                    <td className={td}>{r.v400}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>年収300万円台の男性で結婚経験がある方は、30〜34歳で44.7%、35〜39歳で54.8%、40代では6割強でした。30代後半以降は、年収300万円台の男性の半数以上が結婚を経験しています。250〜299万円の階級と比べると、どの年齢でも6〜14ポイント高い割合です（当サイト算出）。</p>
            <p>この表は2022年時点の分布で、結婚後に収入が上がった方や、配偶者の有無で働き方が変わった方も含まれます。年収が上がれば結婚しやすくなるという因果関係を示すものではありません。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表</a>（男・従業上の地位総数・教育総数、e-Stat、2026年12月11日確認）。割合は（総数－うち未婚）÷総数で当サイト算出です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年収300万円台の男性：正規・非正規別の結婚経験</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            第40表は雇用形態別にも集計されています。年収300〜399万円の男性について、正規の職員・従業員と非正規の職員・従業員に分けて、結婚経験がある方の割合を当サイトで算出しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>正規の職員・従業員</th><th className={th}>非正規の職員・従業員</th><th className={th}>参考：非正規で年収300万円台の男性の人数</th><th className={th}>参考：年収300万円台の未婚男性のうち正規の割合</th></tr>
              </thead>
              <tbody>
                {byType.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.age}</td>
                    <td className={td}><strong>{r.reg}%</strong></td>
                    <td className={td}>{r.nonReg}%</td>
                    <td className={td}>{fmt(r.nonRegN)}人</td>
                    <td className={td}>{r.regShare}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>年収300万円台で結婚経験がある方の割合は、30〜34歳で正規45.7%・非正規30.5%、35〜39歳で正規55.0%・非正規34.8%、40〜44歳で正規61.9%・非正規39.7%でした。同じ年収の階級でも、雇用形態によって15〜22ポイント程度の差があります（当サイト算出）。</p>
            <p>また、年収300万円台の未婚男性のうち正規の職員・従業員の方は、25〜29歳で91.4%、30代で85〜88%程度です。年収300万円台の未婚男性の多くは正社員として働いている方といえます。なお、非正規の職員・従業員で年収300万円台の男性は各年齢で3〜5万人程度と人数が少なく、割合の幅には注意が必要です。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：総務省「令和4年就業構造基本調査」<a href={ES_T40} {...ext}>第40表</a>（男・うち正規の職員・従業員／うち非正規の職員・従業員・教育総数、e-Stat、2026年12月11日確認）。割合は当サイト算出です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年収300万円台で入会できる結婚相談所の条件</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            多くの結婚相談所では、男性に収入証明書の提出を求めています。年収の金額で入会資格を定めているかどうかは相談所によって異なります。2026年12月11日に当サイトが公式サイトで確認した例は次のとおりです。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>男性の年収・職業の条件（公式の記載）</th><th className={th}>年収300万円台の扱い</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF] align-top">
                  <td className={td}><Link href="/review/en-konkatsu/" className="text-[#A08447] underline">エン婚活エージェント</Link></td>
                  <td className={td}>「定職に就いていて、安定した収入があること（男性の場合のみ）」。男性は年収証明書が必須</td>
                  <td className={td}>年収の金額基準の記載なし</td>
                </tr>
                <tr className="border-t border-[#E5DCCF] align-top">
                  <td className={td}><Link href="/review/onet/" className="text-[#A08447] underline">オーネット</Link></td>
                  <td className={td}>「男性は定職に就いている方が対象」。入会時に収入証明書（確定申告書や源泉徴収票等）を提出</td>
                  <td className={td}>年収の金額基準の記載なし</td>
                </tr>
                <tr className="border-t border-[#E5DCCF] align-top">
                  <td className={td}><Link href="/review/partner-agent/" className="text-[#A08447] underline">パートナーエージェント</Link></td>
                  <td className={td}>「男性は安定した収入がある方が対象」</td>
                  <td className={td}>年収の金額基準の記載なし</td>
                </tr>
                <tr className="border-t border-[#E5DCCF] align-top">
                  <td className={td}><Link href="/review/ibj-members/" className="text-[#A08447] underline">IBJメンバーズ</Link></td>
                  <td className={td}>男性25〜44歳。昨年度1年間の収入で、年齢とエリア別に400万円以上〜650万円以上の基準。資産3,000万円以上の方は対象。男性のパート・アルバイトは対象外</td>
                  <td className={td}>年収基準では対象外（もっとも低い基準が400万円以上）</td>
                </tr>
                <tr className="border-t border-[#E5DCCF] align-top">
                  <td className={td}><Link href="/review/ringbell/" className="text-[#A08447] underline">リングベル</Link></td>
                  <td className={td}>男性は満20歳以上49歳以下、年収500万円以上かつ安定したご職業（収入証明書で確認）</td>
                  <td className={td}>対象外</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>「金額基準の記載なし」は、公式サイトの入会資格に年収の金額が書かれていないという意味で、入会時には各社の審査があります。年収300万円台で入会できるかどうかは、無料相談などで個別にご確認ください。リングベルの公式FAQでは、年収の証明には源泉徴収票・確定申告書など1年分の年収がわかる書類が必要で、給与明細数ヶ月分から計算した見込み年収は使えないと案内しています。雇用形態や収入証明書の扱いは<Link href="/knowledge/freeter/" className="text-[#A08447] underline">フリーターの婚活と結婚相談所の入会条件</Link>のページでも整理しています。</p>
            <p>IBJは「数字でIBJチェック！」で、男性会員の年収分布（2026年9月時点）を300万円未満2.8%・〜399万円8.5%・〜599万円36.0%・〜799万円28.2%・〜999万円11.8%・1,000万円以上12.8%と公表しています。<strong>400万円未満は合計11.3%</strong>です（当サイト算出）。就業構造基本調査では25〜44歳の働く未婚男性の6割強が年収400万円未満であることと比べると、IBJの男性会員は年収の高い方の割合が大きい構成です。ただし、IBJの数値には50代以上の会員も含まれ、対象が異なるため単純には比較できません。</p>
            <p>費用面では、当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）でした（最低額の相談所は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています・12月29日確認）。年収300万円台の方にとっては負担の大きい金額のため、<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の費用</Link>や<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>で総額を比べたうえで検討されることをおすすめします。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：<a href={EN_FAQ} {...ext}>エン婚活エージェント「よくある質問」</a>、<a href={ONET_URL} {...ext}>オーネット公式サイト</a>（「入会資格はありますか？」）、<a href={PA_FAQ} {...ext}>パートナーエージェント「よくあるご質問」</a>、<a href={IBJM_FAQ} {...ext}>IBJメンバーズ「よくあるご質問」</a>、<a href={RINGBELL_URL} {...ext}>リングベル公式トップ</a>・<a href={RINGBELL_FAQ} {...ext}>よくあるご質問</a>、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>男女別の年収（いずれも2026年12月11日確認）。条件は変更されることがあるため、入会前に各社の公式サイトでご確認ください。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">統計からみた、年収300万円台の男性の婚活の目安</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p><strong>年収300万円台の男性ご本人の場合</strong>：働く未婚男性の中では中央付近の年収で、同じ年収の階級の男性の結婚経験の割合は30代後半で54.8%です（当サイト算出）。統計上は珍しい層ではありませんが、結婚相談所によっては年収基準で入会できない場合があります。入会資格に年収の金額基準がない相談所を中心に比較し、無料相談でご自身と近い年収の方の活動状況を確認することをおすすめします。</p>
            <p><strong>お相手に年収300万円以上を希望する場合</strong>：25歳以上の働く未婚男性では、年収300万円以上の方が6割強です（当サイト算出）。年収400万円以上に条件を上げると30代で約4割になるため、年収の条件をどこに置くかで、該当する方の数は大きく変わります。</p>
            <p>男性向けの相談所の比較は<Link href="/mens/" className="text-[#A08447] underline">男性の結婚相談所比較</Link>、費用を抑えたい方は<Link href="/compare/cheap/" className="text-[#A08447] underline">安い結婚相談所の比較</Link>のページで整理しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">本ページで確認できなかったこと</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li>年収別の有配偶率（第40表は配偶関係が「総数」「うち未婚」の2区分のため、死別・離別を含む割合で示しています）</li>
            <li>結婚相談所で成婚した方の年収分布（IBJ・各社とも公表を確認できませんでした）</li>
            <li>IBJの男性会員の年収区分「〜399万円」の下限（グラフでは300万円未満の次の区分として表示されています）</li>
            <li>ツヴァイの入会資格（公式サイトを取得できず、確認できませんでした）</li>
            <li>2022年10月以降の未婚男性の所得分布</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/souryo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">僧侶（お坊さん）との結婚</Link>
            <Link href="/knowledge/jieigyou/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自営業の結婚と婚活</Link>
            <Link href="/knowledge/koumuin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">公務員との婚活・お見合い</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">退会後の結婚と成婚料</Link>
            <Link href="/knowledge/income-male-400/" className={pill}>年収400万円の男性と結婚</Link>
            <Link href="/knowledge/income-male-600/" className={pill}>年収600万円の男性と婚活</Link>
            <Link href="/knowledge/freeter/" className={pill}>フリーターの婚活と結婚相談所の入会条件</Link>
            <Link href="/knowledge/tekireiki/" className={pill}>結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/mens/" className={pill}>男性の結婚相談所比較</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の費用</Link>
            <Link href="/compare/cheap/" className={pill}>安い結婚相談所の比較</Link>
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

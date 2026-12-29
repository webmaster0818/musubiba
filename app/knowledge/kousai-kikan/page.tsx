import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値は一次資料から転記。第16回の値は 2026-12-07 確認。
// ・第17回（2025年）の平均交際期間・平均知り合い年齢・平均初婚年齢（結婚形態別）：国立社会保障・人口問題研究所『第17回出生動向基本調査 結果の概要』（2026年9月公表）図表5-1、
//   JNFS17gaiyoFigure5-1.csv。値（全結婚4.47年・恋愛5.52年・見合い1.81年・ネット2.13年、妻24.79歳・夫26.19歳（知り合い）、妻29.18歳・夫30.60歳（初婚）、
//   客体数（妻）536・恋愛375・見合い49・ネット108、形態別の年齢の1桁表示）と確認日（2026-12-14）は /knowledge/deai-nenrei/ の記録から転記。本ページでは新たに取得・計算していない。
//   推移表は第16回報告書の値のみ（第9回〜第16回）。第17回の値は表に入れず本文で示す（第16回と第17回を同じ表で比べない：tomomi-2 12/29）。
//   第17回の交際期間の分布：deai-nenrei の記録では 2026-12-14 時点で e-Stat に第17回の集計表は未掲載。このため分布は第16回の値のまま。
// ・平均交際期間・平均知り合い年齢・平均初婚年齢の推移（第9回〜第16回、結婚形態別）：国立社会保障・人口問題研究所『現代日本の結婚と出産―第16回出生動向基本調査（独身者調査ならびに夫婦調査）報告書』
//   第Ⅱ部 図表5-1-1「調査・結婚形態別にみた、平均知り合い年齢、平均初婚年齢、平均交際期間（調査時点より過去5年間に結婚した初婚どうしの夫婦）」（グラフ上の表示値と注）。
//   同研究所「報告書掲載グラフの数値データ」houkokuFigure5_1_1.csv（小数第2位まで。例：第16回 全結婚4.31年・恋愛4.88年・見合い1.48年・ネット2.83年）で照合済み
// ・本文の見出し「平均交際期間も4.3年で横ばい」・見合い結婚の知り合い年齢の若年化：同報告書 5.1 本文
// ・交際期間の分布（満年数別の夫婦数）：e-Stat 第16回出生動向基本調査 夫婦調査「知り合い年齢・初婚年齢・交際期間」statInfId=000040095001（CSV、fileKind=1）。
//   e-Stat 上の表題は表5-1-3-2（結婚時の妻の年齢別）、ファイル内の表題は表5-1-3-1（結婚時の夫の年齢別）と表記が一致しない。交際期間の分布は年齢の列に関係しないため、交際期間別・きっかけ別に合算して使用。
//   合計656組は図表5-1-1の第16回の客体数（656組）と一致し、満年数＋0.5で求めた平均は4.31年（恋愛4.88・見合い1.48・ネット2.83）で図表5-1-1と一致することを当サイトで確認。構成比・累積はすべて当サイト算出
// ・IBJの成婚者データ（2025年実績・成婚者19,112名・代表的な成婚者像・在籍期間の中央値・交際日数の分布）：IBJ「数字でIBJチェック！」（出典表記はIBJ結婚みらい研究所「成婚白書」）。成婚＝婚約の定義も同ページ
// ・確認できなかったこと：公表値としての交際期間の中央値（当サイトは分布から中央値の階級のみ算出）、第15回以前の交際期間の分布（e-Stat に表はあるが本ページでは未集計）、
//   知り合ってから婚約までの期間の平均（報告書に掲載なし）、IBJ「代表的な成婚者像」の算出方法（平均か中央値か）、IBJ交際日数の180日以上の区分、交際期間と離婚のしやすさの関係

const SURVEY_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou16/doukou16_gaiyo.asp";
const REPORT_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou16/JNFS16_Report04.pdf";
const CSV_URL = "https://www.ipss.go.jp/ps-doukou/j/db_16/16HoukokuBaseData/houkokuFigure5_1_1.csv";
const GAIYO17_PDF = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const FIG51_CSV = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure5-1.csv";
const ES_DIST = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040095001";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 第9回〜第16回：第16回報告書 図表5-1-1（調査時点より過去5年間に結婚した初婚どうしの夫婦）。グラフ上の表示値（年・歳）。n＝妻の平均初婚年齢の客体数（全結婚）
const trend = [
  { round: "第9回", year: "1987年", all: "2.6", renai: "3.2", miai: "0.7", net: "—", wMeet: "22.8", wMarry: "25.3", hMeet: "25.7", hMarry: "28.3", n: "1,289" },
  { round: "第10回", year: "1992年", all: "3.0", renai: "3.4", miai: "1.0", net: "—", wMeet: "22.8", wMarry: "25.8", hMeet: "25.4", hMarry: "28.4", n: "1,342" },
  { round: "第11回", year: "1997年", all: "3.4", renai: "3.7", miai: "0.9", net: "—", wMeet: "22.7", wMarry: "26.1", hMeet: "25.1", hMarry: "28.5", n: "1,145" },
  { round: "第12回", year: "2002年", all: "3.6", renai: "3.9", miai: "1.1", net: "—", wMeet: "23.3", wMarry: "26.9", hMeet: "24.9", hMarry: "28.5", n: "1,221" },
  { round: "第13回", year: "2005年", all: "3.8", renai: "4.1", miai: "1.0", net: "—", wMeet: "23.7", wMarry: "27.5", hMeet: "25.4", hMarry: "29.1", n: "885" },
  { round: "第14回", year: "2010年", all: "4.3", renai: "4.5", miai: "1.4", net: "—", wMeet: "24.3", wMarry: "28.6", hMeet: "25.6", hMarry: "29.9", n: "963" },
  { round: "第15回", year: "2015年", all: "4.3", renai: "4.6", miai: "1.2", net: "—", wMeet: "24.8", wMarry: "29.1", hMeet: "26.3", hMarry: "30.6", n: "738" },
  { round: "第16回", year: "2021年", all: "4.3", renai: "4.9", miai: "1.5", net: "2.8", wMeet: "24.9", wMarry: "29.1", hMeet: "26.4", hMarry: "30.7", n: "656" },
];

// e-Stat statInfId=000040095001 を交際期間（満年数）別に合算（第16回・結婚持続期間5年未満の初婚どうしの夫婦）。構成比は当サイト算出
const dist = [
  { label: "1年未満", n: 74, p: "11.3", cum: "11.3" },
  { label: "1年以上2年未満", n: 159, p: "24.2", cum: "35.5" },
  { label: "2年以上3年未満", n: 105, p: "16.0", cum: "51.5" },
  { label: "3年以上4年未満", n: 69, p: "10.5", cum: "62.0" },
  { label: "4年以上5年未満", n: 54, p: "8.2", cum: "70.3" },
  { label: "5年以上10年未満", n: 131, p: "20.0", cum: "90.2" },
  { label: "10年以上", n: 64, p: "9.8", cum: "100.0" },
];

// 同 表を知り合ったきっかけ別に合算（当サイト算出）
const byType = [
  { name: "恋愛結婚", n: 517, avg: "4.9", lt1: "5.0", lt2: "26.9", lt3: "43.7", ge5: "35.6" },
  { name: "見合い結婚", n: 62, avg: "1.5", lt1: "41.9", lt2: "77.4", lt3: "93.5", ge5: "3.2" },
  { name: "ネット（インターネット）で", n: 73, avg: "2.8", lt1: "30.1", lt2: "60.3", lt3: "69.9", ge5: "12.3" },
  { name: "全体", n: 656, avg: "4.3", lt1: "11.3", lt2: "35.5", lt3: "51.5", ge5: "29.7" },
];

// IBJ「数字でIBJチェック！」成婚者の交際日数（2025年実績・人）。ページに表示されている区分のみ
const ibjDays = [
  { label: "30〜59日", m: 498, f: 486 },
  { label: "60〜89日", m: 1504, f: 1554 },
  { label: "90〜119日", m: 2378, f: 2351 },
  { label: "120〜149日", m: 1969, f: 1941 },
  { label: "150〜179日", m: 1425, f: 1412 },
];

export const metadata: Metadata = {
  title: "結婚までの交際期間の平均は4.47年｜見合い1.81年・ネット2.13年・恋愛5.52年【出生動向基本調査】",
  description:
    "第17回出生動向基本調査（2025年）では、結婚までの平均交際期間は4.47年でした。1987年からの推移、第16回調査（2021年）の集計表による交際期間の分布（3年未満が51.5%）、結婚形態別の違い、IBJ成婚者の交際日数を整理しています。",
  alternates: { canonical: "/knowledge/kousai-kikan/" },
};

const faqs = [
  {
    q: "結婚までの交際期間の平均はどのくらいですか？",
    a: "国立社会保障・人口問題研究所の第17回出生動向基本調査（2025年6月実施）では、調査時点から過去5年間に結婚した初婚どうしの夫婦の平均交際期間は4.47年でした（結果の概要 図表5-1）。第16回調査（2021年）までの推移では、1987年の第9回調査の2.6年から長くなり、2010年の第14回調査から2021年の第16回調査までは4.3年で横ばいでした（第16回報告書 図表5-1-1）。交際期間は、夫婦が初めて知り合った年月から結婚生活を始めた年月までの期間です。",
  },
  {
    q: "交際期間はどのくらいの夫婦が多いのですか？",
    a: "第17回調査の交際期間の分布は公表資料で確認できていないため、第16回（2021年）調査の集計表（656組）を当サイトで交際期間別に合算しました。もっとも多いのは「1年以上2年未満」で24.2%でした。3年未満で結婚した夫婦は51.5%と約半数で、5年以上は29.7%、10年以上は9.8%です。第16回の平均4.3年は、交際期間が長い一部の夫婦によって押し上げられているため、半数の夫婦は平均より短い期間で結婚しています（いずれも当サイト算出）。",
  },
  {
    q: "見合い結婚や結婚相談所での結婚は交際期間が短いのですか？",
    a: "短い傾向があります。第17回調査（2025年）では、見合い結婚（調査では「見合いで」と「結婚相談所で」の合計）の平均交際期間は1.81年で、恋愛結婚の5.52年、ネットで知り合った夫婦の2.13年より短くなっています（結果の概要 図表5-1）。ただし第17回の見合い結婚の客体数は49組と少なく、数値には幅があると考えるのが妥当です。分布では、第16回（2021年）調査の見合い結婚の77.4%が2年未満で結婚していました（当サイト算出）。",
  },
  {
    q: "結婚相談所では、お見合いから成婚までどのくらいかかりますか？",
    a: "IBJは「数字でIBJチェック！」で、2025年に成婚した19,112名のデータを公表しています。代表的な成婚者像の交際日数は男性125日・女性124日で、成婚相手との交際日数は「90〜119日」がもっとも多い区分でした。在籍期間の中央値は男性約9.2ヶ月、女性約7.6ヶ月です。IBJの「成婚」は婚約を指し、交際日数はお見合い日から数えた日数のため、出生動向基本調査の交際期間（知り合ってから結婚生活を始めるまで）とは直接比較できません。",
  },
  {
    q: "交際期間が短いと離婚しやすいのですか？",
    a: "当サイトでは、交際期間の長さと離婚のしやすさの関係を示す公的統計を2026年12月7日時点で確認できませんでした。出生動向基本調査の夫婦調査は調査時点で夫婦である方を対象とする調査で、離婚した夫婦の交際期間は本ページの集計に含まれていません。根拠を確認できないため、当サイトでは交際期間の長短による比較は掲載していません。",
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
  headline: "結婚までの交際期間の平均と推移：出生動向基本調査で見る、知り合ってから結婚するまでの年数",
  description: "国立社会保障・人口問題研究所の第17回・第16回出生動向基本調査をもとに、結婚までの平均交際期間の推移（1987〜2021年）と第17回（2025年）の値、交際期間の分布、結婚形態別の違い、IBJが公表する成婚者の交際日数を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-07",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kousai-kikan/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚までの交際期間", item: "https://mu-su-bi-ba.com/knowledge/kousai-kikan/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const fmt = (n: number) => n.toLocaleString("ja-JP");

export default function KnowledgeKousaiKikan() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚までの交際期間" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚までの交際期間の平均と推移：出生動向基本調査で見る、知り合ってから結婚するまでの年数
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月（第17回出生動向基本調査の値は、当サイトが2026年12月14日に「結果の概要」の数値データで確認したものです。第16回調査の報告書・グラフ数値データ・e-Stat の集計表とIBJのデータは2026年12月7日に確認しています）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結論：結婚までの平均交際期間は4.47年（2025年調査）です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>第17回出生動向基本調査（2025年）では、過去5年間に結婚した初婚どうしの夫婦の<strong>平均交際期間は4.47年</strong>でした。妻の平均知り合い年齢は24.8歳、平均初婚年齢は29.2歳です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>第16回調査までの推移では、平均交際期間は1987年の2.6年から長くなり、<strong>2010年調査から2021年調査までは4.3年で横ばい</strong>でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>第16回（2021年）調査の集計表では、平均は長い交際の夫婦に引き上げられており、<strong>3年未満で結婚した夫婦は51.5%</strong>、もっとも多いのは「1年以上2年未満」（24.2%）でした（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>第17回調査の結婚形態別では、<strong>見合い結婚（結婚相談所を含む）1.81年、ネット2.13年、恋愛結婚5.52年</strong>です。IBJが公表する2025年の成婚者の交際日数は、男女とも約4ヶ月（124〜125日）でした。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          知り合ったきっかけ（見合い・恋愛・ネット）の割合の推移は<Link href="/knowledge/miai-renai/" className="text-[#A08447] underline">お見合い結婚と恋愛結婚の割合</Link>、平均初婚年齢と年齢別の初婚率は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と平均初婚年齢</Link>のページで整理しています。本ページでは、<strong>知り合ってから結婚するまでの交際期間</strong>に絞って、公的統計の値と当サイトの集計をご紹介します。
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">調査の概要と「交際期間」の定義</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              出生動向基本調査は、国立社会保障・人口問題研究所が結婚と夫婦の出生の動向を把握するために定期的に実施している全国調査です。報告書の図表5-1-1では、各調査時点から過去5年間に結婚した初婚どうしの夫婦について、平均知り合い年齢・平均初婚年齢・平均交際期間を示しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>交際期間</td><td className={td}>夫婦が初めて知り合った年月から、結婚生活を始めた年月までの期間（設問「初めてお知り合いになったのはいつですか」「結婚生活を始めた年月」の回答から算出）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>各調査時点から過去5年間に結婚した初婚どうしの夫婦。第15回以前は妻の調査時年齢50歳未満、第16回は妻が50歳未満で結婚し、調査時年齢55歳未満の夫婦</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>平均の算出方法</td><td className={td}>満年数に0.5を加えた値をもとに算出</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚形態の分類</td><td className={td}>見合い結婚＝「見合いで」「結婚相談所で（オンラインを含む）」、ネット＝第16回で新設の「ネット（インターネット）で」、恋愛結婚＝それ以外の学校・職場・友人の紹介など</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              このため、ここでの交際期間には婚約から結婚生活を始めるまでの期間も含まれます。婚約までの期間だけを示した平均値は、報告書には掲載されていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SURVEY_URL} {...ext}>国立社会保障・人口問題研究所「第16回出生動向基本調査（結婚と出産に関する全国調査）」</a>・<a href={REPORT_URL} {...ext}>同 報告書 第Ⅱ部「夫婦調査の結果」</a> 図表5-1-1の注（いずれも2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">平均交際期間の推移（1987〜2021年）と第17回の値</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              平均交際期間は、1987年の第9回調査の2.6年から2010年の第14回調査の4.3年まで長くなりました。その後の第15回（2015年）・第16回（2021年）も4.3年で、第16回の報告書では「伸長はみられず、4年前後で横ばい」としています。第16回の報告書の範囲では、1987年から2021年までの延びは1.7年です（第16回のグラフ数値データの2.56年・4.31年から当サイト算出）。最新の第17回（2025年）の平均交際期間は4.47年で、結婚形態別では恋愛結婚5.52年、見合い結婚1.81年、ネット2.13年です（第17回 結果の概要 図表5-1）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">調査・結婚形態別にみた平均交際期間（年）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>調査回（実施年）</th><th className={th}>全結婚</th><th className={th}>恋愛結婚</th><th className={th}>見合い結婚</th><th className={th}>ネットで</th><th className={th}>客体数</th></tr></thead>
                <tbody>
                  {trend.map((r) => (
                    <tr key={r.round} className="border-t border-[#E5DCCF]"><td className={td}>{r.round}（{r.year}）</td><td className={`${td} font-medium`}>{r.all}</td><td className={td}>{r.renai}</td><td className={td}>{r.miai}</td><td className={td}>{r.net}</td><td className={td}>{r.n}組</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              第9回から第16回までの期間に、知り合ったときの年齢と初婚年齢はともに上がっています。妻の平均知り合い年齢は22.8歳から24.9歳へ、平均初婚年齢は25.3歳から29.1歳へ上がりました。知り合う年齢の上昇（2.1歳）よりも初婚年齢の上昇（3.8歳）が大きく、その差が交際期間の延びにあたります（差は第16回報告書の表示値から当サイト算出）。第17回（2025年）の値は、妻の平均知り合い年齢24.8歳、平均初婚年齢29.2歳です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">調査別にみた平均知り合い年齢・平均初婚年齢（全結婚・歳）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>調査回（実施年）</th><th className={th}>妻の知り合い年齢</th><th className={th}>妻の初婚年齢</th><th className={th}>夫の知り合い年齢</th><th className={th}>夫の初婚年齢</th></tr></thead>
                <tbody>
                  {trend.map((r) => (
                    <tr key={r.round} className="border-t border-[#E5DCCF]"><td className={td}>{r.round}（{r.year}）</td><td className={td}>{r.wMeet}</td><td className={td}>{r.wMarry}</td><td className={td}>{r.hMeet}</td><td className={td}>{r.hMarry}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              ここでの平均初婚年齢は調査対象夫婦の値で、人口動態統計の平均初婚年齢（<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と平均初婚年齢</Link>で掲載）とは集計対象が異なります。また、平均初婚年齢から平均知り合い年齢を引いた値は、平均交際期間と小数点以下で一致しない場合があります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={REPORT_URL} {...ext}>国立社会保障・人口問題研究所『現代日本の結婚と出産―第16回出生動向基本調査（独身者調査ならびに夫婦調査）報告書』第Ⅱ部</a> 図表5-1-1「調査・結婚形態別にみた、平均知り合い年齢、平均初婚年齢、平均交際期間」（グラフ上の表示値）と5.1本文、<a href={CSV_URL} {...ext}>同 報告書掲載グラフの数値データ（図表5-1-1）</a>（いずれも2026年12月7日確認）。表は第16回報告書の値（第9回〜第16回）です。本文の第17回（2025年）の値は<a href={GAIYO17_PDF} {...ext}>『第17回出生動向基本調査 結果の概要』</a> 図表5-1と<a href={FIG51_CSV} {...ext}>同 掲載グラフの数値データ（図表5-1）</a>（2026年12月14日確認）によります。客体数は妻の平均初婚年齢の全結婚の客体数です。「ネットで」は第16回の新設選択肢のため、第16回のみの値です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">交際期間の分布（第16回調査）：3年未満が約半数</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              報告書の本文には平均値のみが掲載されています。当サイトでは、e-Stat で公表されている第16回（2021年）の集計表（交際期間別・知り合ったきっかけ別の夫婦数）を交際期間ごとに合算し、分布を算出しました。第17回の集計表は、当サイトが確認した2026年12月14日時点で e-Stat に掲載されていなかったため、分布は第16回の値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">交際期間別にみた夫婦の構成（第16回・656組）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>交際期間</th><th className={th}>夫婦数</th><th className={th}>構成比</th><th className={th}>累積</th></tr></thead>
                <tbody>
                  {dist.map((r) => (
                    <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={td}>{r.label}</td><td className={td}>{fmt(r.n)}組</td><td className={td}>{r.p}%</td><td className={td}>{r.cum}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              もっとも多いのは「1年以上2年未満」（24.2%）で、<strong>3年未満で結婚した夫婦は51.5%</strong>でした。交際期間の中央値は「2年以上3年未満」の階級にあり、第16回の平均4.3年より短くなります。一方で、5年以上の夫婦が29.7%、10年以上の夫婦も9.8%いるため、平均値は長めに出ています。第16回の「平均4.3年」は、多くの夫婦にあてはまる典型的な期間というよりも、長い交際を含めた全体の平均として読むのが妥当です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={ES_DIST} {...ext}>e-Stat 第16回出生動向基本調査 夫婦調査「知り合い年齢・初婚年齢・交際期間」（statInfId=000040095001）</a>（2026年12月7日確認）。対象は結婚持続期間5年未満、妻の初婚年齢が50歳未満、かつ妻が55歳未満の初婚どうしの夫婦です。交際期間は満年数で表章されており、当サイトで満年数に0.5を加えて平均を求めると4.31年となり、図表5-1-1の値と一致します。e-Stat 上の表題（表5-1-3-2・妻の年齢別）とファイル内の表題（表5-1-3-1・夫の年齢別）が異なりますが、年齢の区分を合算して交際期間別に集計しているため、分布の値には影響しません。構成比・累積・中央値の階級は当サイト算出です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚形態別の交際期間（第16回調査）：見合い結婚は2年未満が約8割</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              第16回（2021年）の同じ集計表を知り合ったきっかけ別に分けると、交際期間の長さは結婚形態によって大きく異なります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">結婚形態別にみた交際期間（第16回）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚形態</th><th className={th}>夫婦数</th><th className={th}>平均交際期間</th><th className={th}>1年未満</th><th className={th}>2年未満</th><th className={th}>3年未満</th><th className={th}>5年以上</th></tr></thead>
                <tbody>
                  {byType.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF]"><td className={td}>{r.name}</td><td className={td}>{fmt(r.n)}組</td><td className={`${td} font-medium`}>{r.avg}年</td><td className={td}>{r.lt1}%</td><td className={td}>{r.lt2}%</td><td className={td}>{r.lt3}%</td><td className={td}>{r.ge5}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              見合い結婚（見合い・結婚相談所）では、<strong>41.9%が1年未満、77.4%が2年未満</strong>で結婚しており、5年以上は3.2%にとどまります。ネットで知り合った夫婦も60.3%が2年未満でした。恋愛結婚は2年未満が26.9%で、35.6%が5年以上交際してから結婚しています（いずれも当サイト算出）。
            </p>
            <p>
              第17回（2025年）の図表5-1では、見合い結婚の平均知り合い年齢は妻29.6歳・夫31.2歳で、恋愛結婚（妻23.2歳・夫24.6歳）より高く、結婚を前提に出会うことが交際期間の短さの背景にあると考えられます。第17回の見合い結婚の客体数は49組と少ないため、数値には幅があると考えるのが妥当です。上の表（第16回）も、見合い結婚は62組、ネットは73組と少数です。年齢や出会い方の比較の詳細は<Link href="/knowledge/miai-renai/" className="text-[#A08447] underline">お見合い結婚と恋愛結婚の割合</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：表の平均交際期間は第16回の<a href={REPORT_URL} {...ext}>報告書 第Ⅱ部</a> 図表5-1-1、構成比は<a href={ES_DIST} {...ext}>e-Stat 集計表（statInfId=000040095001）</a>から当サイト算出（いずれも2026年12月7日確認）。本文の第17回の平均知り合い年齢は<a href={FIG51_CSV} {...ext}>第17回 結果の概要 図表5-1の数値データ</a>（2026年12月14日確認。小数第2位を当サイトが四捨五入）。全体656組には、きっかけが「その他・不詳」の4組を含みます。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所での交際期間（IBJの公表データ）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相談所の連盟であるIBJは、「数字でIBJチェック！」で成婚者のデータを公表しています。IBJでは「成婚」を「結婚に向けて二人の意思が固まり婚約したこと」と定義しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">IBJの代表的な成婚者像（2025年に成婚した19,112名）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>男性</th><th className={th}>女性</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>年齢</td><td className={td}>35歳</td><td className={td}>33歳</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>在籍日数</td><td className={td}>276日</td><td className={td}>230日</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>お見合い数</td><td className={td}>11回</td><td className={td}>11回</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>交際数</td><td className={td}>5名</td><td className={td}>4名</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>交際日数</td><td className={`${td} font-medium`}>125日</td><td className={`${td} font-medium`}>124日</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>在籍期間の中央値</td><td className={td}>約9.2ヶ月</td><td className={td}>約7.6ヶ月</td></tr>
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">IBJ成婚者の成婚相手との交際日数（2025年実績・人）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>交際日数</th><th className={th}>男性</th><th className={th}>女性</th></tr></thead>
                <tbody>
                  {ibjDays.map((r) => (
                    <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={td}>{r.label}</td><td className={td}>{fmt(r.m)}人</td><td className={td}>{fmt(r.f)}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJは、成婚相手との交際日数は「90〜119日」がもっとも多く、交際期間は男女ともに4ヶ月程度で、お見合い日から4ヶ月以内に成婚している方が多いと説明しています。上の表はIBJのページに表示されている区分のみで、180日以上の区分の人数はページの本文からは確認できなかったため、当サイトでは構成比を算出していません。
            </p>
            <p>
              なお、IBJの交際日数は「お見合い日から成婚（婚約）まで」、出生動向基本調査の交際期間は「初めて知り合ってから結婚生活を始めるまで」で、起点と終点がどちらも異なります。そのため、IBJの約4ヶ月と見合い結婚の平均1.81年（第17回）を並べて比べることはできません。また、IBJの「代表的な成婚者像」が平均値・中央値のどちらで算出されているかは、ページ上で確認できませんでした。入会から成婚までの一般的な流れ（お見合い・仮交際・真剣交際・成婚退会）は<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>で解説しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（成婚者の特徴・成婚者の交際日数。ページ上の出典表記はIBJ結婚みらい研究所「成婚白書」。2026年12月7日確認）。IBJ加盟相談所の会員のデータであり、結婚相談所の利用者全体を代表する値ではありません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイトで確認できなかったこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="space-y-2.5">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>交際期間の中央値（公表値）</strong>：報告書には平均値のみが掲載されています。本ページの中央値の階級は、集計表から当サイトが算出したものです。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>知り合ってから婚約までの期間</strong>：報告書の平均交際期間は結婚生活を始めるまでの期間で、婚約までの期間の平均は掲載されていません。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>第17回の交際期間の分布</strong>：当サイトが確認した2026年12月14日時点で、第17回の結果の概要に分布の図表はなく、e-Stat にも第17回の集計表は掲載されていませんでした。このため分布は第16回の値を掲載しています。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>第15回以前の交際期間の分布</strong>：e-Stat に過去調査の集計表はありますが、本ページでは第16回の分布のみを集計しています。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>交際期間と離婚・結婚満足度の関係</strong>：交際期間の長短が結婚生活に与える影響を示す公的統計は、2026年12月7日時点で確認できませんでした。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>IBJ以外の結婚相談所の交際期間</strong>：各社・各連盟で集計方法が異なり、比較できる公表データは確認できませんでした。</span></li>
            </ul>
            <p>
              また、第16回調査の対象期間には、新型コロナウイルス感染拡大で婚姻数が減った2020年が含まれます。交際期間の値に影響があったかどうかは、公表資料からは判断できません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">統計からみた交際期間の目安</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p><strong>一般的な目安</strong>：最近結婚した夫婦の平均交際期間は4.47年です（第17回）。第16回（2021年）調査の分布では、半数は3年未満で結婚しています。「交際期間は平均4年以上が普通」と考える必要はなく、1〜2年で結婚する夫婦がもっとも多い層です（当サイト算出）。</p>
            <p><strong>結婚相談所を利用する場合</strong>：見合い結婚（結婚相談所を含む）は、知り合ったときの年齢が高く、交際期間は平均1.81年（第17回）と短い傾向があります。IBJの公表データでは、お見合いから成婚（婚約）までの交際日数は約4ヶ月が中心です。短期間で結婚の意思を固める進め方が前提となるため、交際期間の考え方が合うかどうかも、相談所選びの際に確認されることをおすすめします。相談所の種類ごとの違いは<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">結婚相談所の選び方</Link>、各社の成婚率の公表状況は<Link href="/knowledge/seikon-ritsu/" className="text-[#A08447] underline">結婚相談所の成婚率</Link>、費用は<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の料金</Link>で整理しています。</p>
            <p>いずれの値も集団の平均や分布であり、個々の方の交際期間の良し悪しを示すものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/miai-renai/" className={pill}>お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/knowledge/tekireiki/" className={pill}>結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/toshinosa/" className={pill}>年の差婚と夫婦の年齢差</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/knowledge/seikon-ritsu/" className={pill}>結婚相談所の成婚率</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

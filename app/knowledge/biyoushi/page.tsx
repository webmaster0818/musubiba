import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記（2026-12-13 確認）。
// ・未婚率：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表（男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数・全国）
//   総数（statInfId=000032266803）・配偶関係「不詳」（000032266805）・未婚（000032266818）、地域「00000_全国」、
//   職業「38_生活衛生サービス職業従事者」と「0_総数」、従業上の地位「0_総数」（列I）「4_雇人のない業主（家庭内職者を含む）」（列P）から、
//   未婚 ÷（総数 − 不詳）で当サイトが計算。就業者全体の30〜34歳（男45.7%・女41.8%）は兄弟ページ（kenkyuusha・hoikushi・shinkyuushi）と一致、
//   雇人のない業主（全職業）30〜34歳男性50.8%は jieigyou・shinkyuushi と一致することを確認済み。
//   第7表の職業は中分類までで、小分類「382_美容師」の未婚率は算出できない。美容師は中分類「38_生活衛生サービス職業従事者」
//   （381 理容師・382 美容師・383 美容サービス従事者（美容師を除く）・384 浴場従事者・38a クリーニング職，洗張職）に含まれる。
// ・美容師（小分類382）の就業者数・男女・年齢・平均年齢、中分類38に占める割合：同 第9-1表（statInfId=000032266820）。割合は当サイトによる計算。
// ・美容師の従業上の地位、中分類38の雇人のない業主に占める割合：同 第10表（statInfId=000032266822）。割合は当サイトによる計算。
// ・従業美容師数・美容所数（理容師・理容所も）：厚生労働省「衛生行政報告例」令和6年度（統計表4・結果の概要3 表4）、令和2年度・平成26年度（統計表）。各年度末現在。
//   増減数・増減率・1施設あたり人数は当サイトによる計算。男女別・年齢別の公表は無し。
// ・国家試験：公益財団法人理容師美容師試験研修センター「過去の試験実施状況」（令和7年度 第52回・第53回美容師国家試験）
// ・免許・業務・美容所：美容師法 第2条・第3条・第4条・第6条・第7条・第11条（e-Gov法令検索、法令ID 332AC1000000163）
// ・賃金：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 第1表（statInfId=000040421116、職種「理容・美容師」、
//   企業規模計（10人以上）、男女計・男・女）。美容師単独の区分は無く理容師を含む。年収の目安は当サイトによる計算。
// ・美容所の定休日の曜日・休日の取り方は、当サイトでは公的な統計で確認できていないため未掲載（未確認）。
// ・当サイトの相談所DB（data-agencies-*.json 13ファイル・data-area-agencies.json、1,795件）で店舗名に「美容」「ヘア」「理容」「エステ」「ネイル」を含む相談所は0件。
//   「Hair」を含む相談所が1件（Ivory Salon ‐Hair＆Marriage‐、東京都武蔵野市）。公式サイト（https://www.ivorysalonhairmarriage.com/）で
//   「美容師カウンセラー」「女性専用の結婚相談所」「IBJシステム」の記載を確認（2026-12-13）。

const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const CENSUS_T7_ALL_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266803&fileKind=0";
const CENSUS_T7_MIKON_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266818&fileKind=0";
const CENSUS_T7_FUSHO_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266805&fileKind=0";
const CENSUS_T9_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266820&fileKind=0";
const CENSUS_T10_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266822&fileKind=0";
const MHLW_PAGE_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/eisei_houkoku/24/";
const MHLW_KEKKA3_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/eisei_houkoku/24/dl/kekka3.pdf";
const MHLW_T24_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/eisei_houkoku/24/dl/toukei.pdf";
const MHLW_T20_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/eisei_houkoku/20/dl/toukei.pdf";
const MHLW_T14_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/eisei_houkoku/14/dl/toukei.pdf";
const EXAM_URL = "https://www.rbc.or.jp/exam/past_result/";
const BIYOUSHI_LAW_URL = "https://laws.e-gov.go.jp/law/332AC1000000163";
const WAGE_T1_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4";
const IVORY_URL = "https://www.ivorysalonhairmarriage.com/";

const mikonM = [
  { age: "25〜29歳", ss: "65.8%", sole: "55.4%", soleAll: "71.2%", all: "71.9%" },
  { age: "30〜34歳", ss: "41.3%", sole: "29.1%", soleAll: "50.8%", all: "45.7%" },
  { age: "35〜39歳", ss: "25.2%", sole: "18.2%", soleAll: "36.4%", all: "32.2%" },
  { age: "40〜44歳", ss: "24.7%", sole: "19.9%", soleAll: "31.0%", all: "26.6%" },
  { age: "45〜49歳", ss: "22.4%", sole: "19.5%", soleAll: "28.0%", all: "24.0%" },
  { age: "50〜54歳", ss: "19.4%", sole: "16.7%", soleAll: "25.4%", all: "20.6%" },
];

const mikonF = [
  { age: "25〜29歳", ss: "65.8%", sole: "63.0%", soleAll: "68.1%", all: "69.1%" },
  { age: "30〜34歳", ss: "37.6%", sole: "40.6%", soleAll: "42.2%", all: "41.8%" },
  { age: "35〜39歳", ss: "25.7%", sole: "28.4%", soleAll: "31.0%", all: "27.8%" },
  { age: "40〜44歳", ss: "19.1%", sole: "19.9%", soleAll: "25.2%", all: "21.5%" },
  { age: "45〜49歳", ss: "17.4%", sole: "21.9%", soleAll: "24.8%", all: "18.4%" },
  { age: "50〜54歳", ss: "14.8%", sole: "20.6%", soleAll: "22.8%", all: "15.4%" },
];

const share = [
  { age: "25〜29歳", m: "64.0%", f: "50.2%" },
  { age: "30〜34歳", m: "64.7%", f: "51.9%" },
  { age: "35〜39歳", m: "67.6%", f: "54.2%" },
  { age: "40〜44歳", m: "54.0%", f: "54.7%" },
];

const status = [
  { item: "雇用者", t: "163,860人（46.7%）", m: "32,810人（37.1%）", f: "131,050人（49.9%）" },
  { item: "うち正規の職員・従業員", t: "108,030人（30.8%）", m: "31,030人（35.1%）", f: "77,000人（29.3%）" },
  { item: "うちパート・アルバイト・その他", t: "54,970人（15.7%）", m: "1,540人（1.7%）", f: "53,440人（20.3%）" },
  { item: "役員", t: "13,430人（3.8%）", m: "7,650人（8.6%）", f: "5,780人（2.2%）" },
  { item: "雇人のある業主", t: "38,220人（10.9%）", m: "17,270人（19.5%）", f: "20,950人（8.0%）" },
  { item: "雇人のない業主", t: "107,620人（30.7%）", m: "26,970人（30.5%）", f: "80,650人（30.7%）" },
  { item: "家族従業者", t: "25,060人（7.1%）", m: "2,920人（3.3%）", f: "22,140人（8.4%）" },
];

const trend = [
  { name: "従業美容師", y14: "496,697人", y20: "549,935人", y24: "588,291人" },
  { name: "美容所", y14: "237,525施設", y20: "257,890施設", y24: "277,752施設" },
  { name: "従業理容師", y14: "231,053人", y20: "210,849人", y24: "194,531人" },
  { name: "理容所", y14: "126,546施設", y20: "115,456施設", y24: "107,995施設" },
];

const wage = [
  { sex: "男女計", age: "30.0歳", tenure: "6.8年", kimatte: "31万4,900円", shotei: "30万3,100円", bonus: "10万6,400円", year: "約389万円" },
  { sex: "男性", age: "31.5歳", tenure: "8.6年", kimatte: "36万5,600円", shotei: "34万9,900円", bonus: "13万8,200円", year: "約453万円" },
  { sex: "女性", age: "29.2歳", tenure: "5.9年", kimatte: "28万9,700円", shotei: "27万9,700円", bonus: "9万500円", year: "約357万円" },
];

export const metadata: Metadata = {
  title: "美容師は結婚できない？国勢調査で見る30代前半の未婚率と、女性74.8%・業主41.5%の働き方、年収の目安",
  description:
    "令和2年国勢調査では、美容師35万1,060人の74.8%が女性、41.5%が業主です。美容師だけの未婚率は公表表から算出できないため、美容師が約半数を占める職業中分類の未婚率と、従業美容師数（令和6年度末58万8,291人）・年収の目安を公的統計で整理しています。",
  alternates: { canonical: "/knowledge/biyoushi/" },
};

const faqs = [
  {
    q: "美容師は結婚できないというのは本当ですか？",
    a: "公表統計で確認できる範囲では、そのような傾向は確認できません。令和2年国勢調査の配偶関係と職業を組み合わせた表は職業中分類までのため、美容師だけの未婚率は算出できません。美容師が約半数を占める中分類「生活衛生サービス職業従事者」の30〜34歳の未婚率は、当サイトの計算で男性41.3%・女性37.6%で、就業者全体（男性45.7%・女性41.8%）を下回ります。ただし、この中分類には理容師やエステティシャンなどの美容サービス従事者、クリーニング職なども含まれるため、美容師の値そのものではありません。目安としてご覧ください。",
  },
  {
    q: "美容師は何人いますか？男女比はどのくらいですか？",
    a: "令和2年国勢調査では、職業小分類「美容師」の就業者は351,060人で、女性が262,630人（74.8%）、男性が88,440人（25.2%）です（割合は当サイトによる計算）。厚生労働省「衛生行政報告例」によると、2024年度末現在の従業美容師は588,291人、美容所は277,752施設です。両者は集計の対象と方法が異なるため、人数は一致しません。",
  },
  {
    q: "独立・開業している美容師はどのくらいいますか？",
    a: "令和2年国勢調査では、美容師の就業者のうち雇人のある業主が10.9%、雇人のない業主が30.7%で、合わせて41.5%が業主です（当サイトによる計算）。就業者全体では業主の割合は8.3%です。男性は業主の割合が50.0%で、女性（38.7%）より高くなっています。",
  },
  {
    q: "美容師の年収は統計で分かりますか？",
    a: "厚生労働省「令和7年賃金構造基本統計調査」では、美容師は理容師と合わせて「理容・美容師」として集計されています。企業規模10人以上の事業所で働く一般労働者の値から、当サイトで「きまって支給する現金給与額×12か月＋年間賞与その他特別給与額」として計算すると、男女計は約389万円（平均30.0歳）、男性は約453万円（平均31.5歳）、女性は約357万円（平均29.2歳）です。従業員10人未満の企業で働く方や、業主（自営業）の収入は含まれません。",
  },
  {
    q: "美容師は休日が合わないため結婚しにくいと聞きますが、本当ですか？",
    a: "美容所の定休日の曜日や、美容師の休日の取り方を示す公的な統計は、当サイトでは確認できませんでした。休日と結婚のしやすさの関係も、統計では確認できていません。賃金構造基本統計調査では、「理容・美容師」（男女計）の月間の所定内実労働時間数は175時間、超過実労働時間数は6時間です。休日の曜日や取り方は勤務先や開業の有無によって異なるため、お相手に直接確認されることをおすすめします。",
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
  headline: "美容師は結婚できない？国勢調査で見る未婚率と、男女比・開業の割合・年収の目安",
  description: "令和2年国勢調査の職業別配偶関係から計算した生活衛生サービス職業従事者（雇人のない業主を含む）の年齢別未婚率、美容師の男女比・年齢・従業上の地位、衛生行政報告例の従業美容師数と美容所数の推移、令和7年賃金構造基本統計調査の理容・美容師の賃金を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/biyoushi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "美容師の結婚と婚活", item: "https://mu-su-bi-ba.com/knowledge/biyoushi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeBiyoushi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "美容師の結婚と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          美容師は結婚できない？国勢調査で見る未婚率と、男女比・開業の割合・年収の目安
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月13日（人数・賃金・制度は同日に総務省統計局・厚生労働省の公表資料、理容師美容師試験研修センターの公表資料、e-Gov法令検索で確認。未婚率・割合・年収の目安は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />「美容師は結婚できない」と言える統計は確認できません。女性が多く、開業している人の割合が高い職業です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>国勢調査の配偶関係の表は職業中分類までのため、<strong>美容師だけの未婚率は公表されていません</strong>。美容師が約半数を占める「生活衛生サービス職業従事者」の30〜34歳の未婚率は<strong>男性41.3%・女性37.6%</strong>で、就業者全体（男性45.7%・女性41.8%）を下回ります（当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>美容師の就業者は351,060人で、<strong>女性が74.8%</strong>です。平均年齢は48.2歳で、男性は43.7歳と女性（49.7歳）より若くなっています（令和2年国勢調査）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>美容師の<strong>41.5%が業主</strong>（雇人のある業主10.9%・雇人のない業主30.7%）で、就業者全体の8.3%を大きく上回ります（当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>職種「理容・美容師」の年収の目安は<strong>男性約453万円・女性約357万円</strong>です（令和7年賃金構造基本統計調査から当サイトが計算。企業規模10人以上の一般労働者）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">美容師を含む区分の年齢別未婚率（令和2年国勢調査から当サイトが計算）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の抽出詳細集計で、配偶関係と職業を組み合わせた表（第7表）は職業中分類までの集計です。美容師（職業小分類「美容師」）は中分類「生活衛生サービス職業従事者」に含まれます。この中分類は、理容師、美容師、美容サービス従事者（美容師を除く）、浴場従事者、クリーニング職・洗張職の5つの小分類からなる750,420人の区分で、美容師はその46.8%を占めます。
            </p>
            <p>
              当サイトでは、「生活衛生サービス職業従事者（全体）」「生活衛生サービス職業従事者のうち雇人のない業主」「雇人のない業主（全職業）」「就業者全体」の4つについて、「未婚の人数 ÷（総数 − 配偶関係が不詳の人数）」で未婚率を計算しました。美容師だけの未婚率ではない点にご注意ください。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">男性</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>生活衛生サービス職業従事者（全体）</th><th className={th}>同 雇人のない業主</th><th className={th}>雇人のない業主（全職業）</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonM.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.ss}</td><td className={td}>{r.sole}</td><td className={td}>{r.soleAll}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">女性</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>生活衛生サービス職業従事者（全体）</th><th className={th}>同 雇人のない業主</th><th className={th}>雇人のない業主（全職業）</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonF.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.ss}</td><td className={td}>{r.sole}</td><td className={td}>{r.soleAll}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              生活衛生サービス職業従事者（全体）の未婚率は、男女とも25〜54歳のすべての年齢階級で就業者全体を下回り、30〜34歳では男性41.3%（就業者全体45.7%）、女性37.6%（同41.8%）です。
            </p>
            <p>
              雇人のない業主に限ると、女性は30〜34歳で40.6%と、雇人のない業主の全職業（42.2%）・就業者全体（41.8%）をやや下回ります。35〜39歳と45〜54歳では就業者全体より高くなりますが、雇人のない業主の全職業と比べるとすべての年齢階級で低い値です。男性の雇人のない業主は30〜34歳で29.1%と低い値ですが、この区分の53.1%は理容師で、美容師は33.1%にとどまります（第10表から当サイトが計算）。一方、女性の雇人のない業主では美容師が62.4%を占めます。自営業全体の未婚率は<Link href="/knowledge/jieigyou/" className="text-[#A08447] underline">自営業の結婚と婚活</Link>のページで紹介しています。
            </p>
            <p>
              中分類（全体）に占める美容師の割合を年齢別にみると、次のとおりです（第9-1表から当サイトが計算）。30代では男性の6割以上、女性の5割以上が美容師で、上の表の「全体」の列は、男性の若い年齢階級ほど美容師の比重が大きい値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性（美容師の割合）</th><th className={th}>女性（美容師の割合）</th></tr></thead>
                <tbody>
                  {share.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              生活衛生サービス職業従事者のうち雇人のない業主は、年齢階級ごとの人数（総数から配偶関係の不詳を除いた人数）が男性の30〜34歳で約3,270人、女性の30〜34歳で約7,050人と少なく、25〜29歳は男性約1,750人、女性約3,590人です。人数は抽出による標本誤差を含み、10人単位に四捨五入されているため、特に人数の少ない年齢階級の値は誤差が大きい可能性があります。未婚率は2020年10月1日時点の状態を示すもので、個人の結婚のしやすさを示すものではない点にご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（<a href={CENSUS_T7_ALL_URL} target="_blank" rel="noopener noreferrer" className="underline">総数</a>・<a href={CENSUS_T7_MIKON_URL} target="_blank" rel="noopener noreferrer" className="underline">未婚</a>・<a href={CENSUS_T7_FUSHO_URL} target="_blank" rel="noopener noreferrer" className="underline">配偶関係「不詳」</a>。全国、従業上の地位「総数」「雇人のない業主（家庭内職者を含む）」）、<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">第9-1表</a>、<a href={CENSUS_T10_URL} target="_blank" rel="noopener noreferrer" className="underline">第10表 男女，従業上の地位，職業（小分類）別就業者数</a>（いずれも2026年12月13日確認）。未婚率と割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">美容師の男女比・年齢と、業主の割合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の職業小分類「美容師」の就業者は351,060人で、女性が262,630人（74.8%）、男性が88,440人（25.2%）です。平均年齢は48.2歳（男性43.7歳、女性49.7歳）です。40歳未満は128,290人（36.5%）で、就業者全体（31.9%）より高い割合です。一方、65歳以上も68,060人（19.4%）と就業者全体（15.2%）より高く、特に女性は65歳以上が22.9%を占めます。男性は40歳未満が46.4%で、女性（33.2%）より若い人の割合が高くなっています（割合は当サイトによる計算）。
            </p>
            <p>
              従業上の地位別にみると、業主（雇人のある業主と雇人のない業主の合計）は145,840人、41.5%を占めます。就業者全体では業主の割合は8.3%です。男性は雇人のある業主が19.5%と高く、業主の割合は50.0%です。女性は業主が38.7%で、雇用者として働く人が49.9%、そのうちパート・アルバイト・その他が20.3%を占めます。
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
              従業上の地位が「不詳」の2,880人（0.8%）は表に含めていません。家族従業者（7.1%）は、家族が営む美容所などで働く人です。開業している方や家族の美容所で働く方との婚活では、収入が月ごとに変わる可能性や、美容所の営業日・営業時間に合わせた生活になることを前提に、お互いの働き方を話し合っておくことが大切です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」第9-1表 男女，年齢（5歳階級），職業（小分類）別就業者数…及び平均年齢</a>、<a href={CENSUS_T10_URL} target="_blank" rel="noopener noreferrer" className="underline">第10表 男女，従業上の地位，職業（小分類）別就業者数</a>（職業小分類「382 美容師」・全国、いずれも2026年12月13日確認）。結果数値は10人単位に四捨五入され、抽出による標本誤差を含みます。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">従業美容師数と美容所数の推移（厚生労働省「衛生行政報告例」）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省「衛生行政報告例」によると、2024年度末現在の従業美容師は588,291人、美容所は277,752施設です。美容所は前年度に比べ3,682施設（1.3%）増えています。2014年度末と比べると、従業美容師は91,594人（約18.4%）、美容所は40,227施設（約16.9%）増えました。一方、従業理容師は36,522人（約15.8%）減っています（増減数と増減率は当サイトによる計算）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>2014年度末</th><th className={th}>2020年度末</th><th className={th}>2024年度末</th></tr></thead>
                <tbody>
                  {trend.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF]"><td className={td}>{r.name}</td><td className={td}>{r.y14}</td><td className={td}>{r.y20}</td><td className={td}>{r.y24}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2024年度末の従業美容師数を美容所数で割ると、1施設あたり約2.1人です（当サイトによる計算）。この統計は都道府県・指定都市・中核市からの報告をまとめたもので、男女別・年齢別の人数は公表されていません。国勢調査の美容師の人数（2020年10月時点で351,060人）とは、集計の対象と方法が異なるため一致しません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_KEKKA3_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和６(2024)年度衛生行政報告例の概況」結果の概要 3 生活衛生関係</a> 表4、<a href={MHLW_T24_URL} target="_blank" rel="noopener noreferrer" className="underline">同 統計表4 生活衛生関係施設（者）数</a>（<a href={MHLW_PAGE_URL} target="_blank" rel="noopener noreferrer" className="underline">概況ページ</a>）、<a href={MHLW_T20_URL} target="_blank" rel="noopener noreferrer" className="underline">令和2年度</a>・<a href={MHLW_T14_URL} target="_blank" rel="noopener noreferrer" className="underline">平成26年度</a>の同報告例 統計表（各年度末現在）。2026年12月13日確認。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">美容師になるまでの道のりと、美容所の届出</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              美容師法では、「美容師」を厚生労働大臣の免許を受けて美容を業とする者と定めており（第2条）、美容師でなければ美容を業として行うことはできません（第6条）。美容師試験は、都道府県知事が指定した美容師養成施設で、厚生労働省令で定める期間以上、必要な知識と技能を修得した人でなければ受験できず（第4条）、試験に合格した人が厚生労働大臣の免許を受けて美容師になることができます（第3条）。
            </p>
            <p>
              国家試験を実施する理容師美容師試験研修センターによると、令和7年度の美容師国家試験は、第53回が受験者19,850人・合格者17,273人（合格率87.0%）、第52回が受験者4,569人・合格者2,989人（同65.4%）でした。
            </p>
            <p>
              美容師は、政令で定める特別の事情がある場合を除き、美容所以外の場所で美容の業を行うことはできません（第7条）。美容所を開設しようとする人は、美容所の位置や構造設備、管理美容師その他の従業者の氏名などを、あらかじめ都道府県知事に届け出る必要があります（第11条）。お相手が美容所に勤務しているのか、自ら美容所を開設しているのかによって、収入の安定性や休日の取り方が異なると考えられます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={BIYOUSHI_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">美容師法（e-Gov法令検索）</a> 第2条・第3条・第4条・第6条・第7条・第11条、<a href={EXAM_URL} target="_blank" rel="noopener noreferrer" className="underline">公益財団法人理容師美容師試験研修センター「過去の試験実施状況」</a>（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">理容・美容師の給与と年収の目安（令和7年賃金構造基本統計調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の賃金構造基本統計調査では、美容師は理容師と合わせて「理容・美容師」として集計されており、美容師だけの値はありません。下表は企業規模10人以上の事業所で働く一般労働者（短時間労働者を除く）の値です。給与は2025年6月分、賞与は2024年1年間の支給額です。年収は「きまって支給する現金給与額×12か月＋年間賞与その他特別給与額」として当サイトで計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>平均年齢</th><th className={th}>平均勤続年数</th><th className={th}>きまって支給する現金給与額（月）</th><th className={th}>うち所定内給与額</th><th className={th}>年間賞与等</th><th className={th}>年収の目安（当サイト計算）</th></tr></thead>
                <tbody>
                  {wage.map((r) => (
                    <tr key={r.sex} className="border-t border-[#E5DCCF]"><td className={td}>{r.sex}</td><td className={td}>{r.age}</td><td className={td}>{r.tenure}</td><td className={td}>{r.kimatte}</td><td className={td}>{r.shotei}</td><td className={td}>{r.bonus}</td><td className={td}>{r.year}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              理容・美容師の平均年齢は30.0歳で、国勢調査の美容師の平均年齢（48.2歳）より大幅に低い値です。賃金構造基本統計調査は事業所に雇用されて働く労働者を対象としており、国勢調査で美容師の41.5%を占める業主（自営業）や、従業員10人未満の企業で働く人は含まれません。このため、上の表は企業に勤める比較的若い層の目安としてご覧ください。年間賞与等は男女計で10万6,400円と、月給のおよそ0.3か月分にとどまります。
            </p>
            <p>
              月間の実労働時間数は、男女計で所定内175時間、超過6時間です。美容所の定休日の曜日や休日の取り方については、当サイトでは公的な統計で確認できませんでした（未確認）。年収の条件で相手を探す場合の統計は<Link href="/knowledge/income-male-400/" className="text-[#A08447] underline">年収400万円の男性と結婚</Link>のページでも紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={WAGE_T1_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表 職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）</a>（職種「理容・美容師」・企業規模計（10人以上）、政府統計の総合窓口 e-Stat、2026年12月13日確認）。年収の目安は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">美容師との婚活で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              上記の統計と制度をふまえ、当サイトでは、交際の段階で次の点を話し合っておくことをおすすめします。いずれも働き方によって大きく異なるため、一般論ではなくお相手の状況を確認することが大切です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>働き方の形（美容所に勤務している・美容所を開設している・家族の美容所で働いている）</li>
              <li>勤務先または自身の美容所の定休日と、休日の取り方</li>
              <li>独立・開業や移転の予定がある場合、その時期と場所（結婚後の住まいに関わるため）</li>
              <li>収入の見通しと、家計の分担についての考え方</li>
              <li>出産・育児の時期の働き方（休業制度の有無や、業主の場合の休業中の営業）</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">※この一覧は当サイトの考えに基づくもので、統計から直接導いたものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">美容師との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成）では、店舗名に「美容」「ヘア」「理容」を含む相談所は確認できませんでした（2026年12月13日時点）。店舗名に「Hair」を含む相談所として<Link href="/agency/Ivory-Salon-Hair-Marriage-ff77/" className="text-[#A08447] underline">Ivory Salon ‐Hair＆Marriage‐</Link>（東京都武蔵野市）が1件あり、<a href={IVORY_URL} target="_blank" rel="noopener noreferrer" className="text-[#A08447] underline">公式サイト</a>では美容師の経験があるカウンセラーが運営する女性専用の結婚相談所と案内されています（2026年12月13日確認）。美容師の会員を紹介する相談所という意味ではありません。
            </p>
            <p>
              結婚相談所の会員に美容師がどの程度在籍しているかについては、当サイトでは各社の会員構成を確認できていません。美容師との出会いを希望される場合や、ご自身が美容師で休日に合わせて活動したい場合は、無料相談の際に、希望する職業の会員の状況、お見合いの曜日・時間帯の調整のしやすさ、職業・収入の確認方法を質問することをおすすめします。結婚相談所での活動の流れは<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>、料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ほかの職業・働き方の統計</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              女性の多い職業として<Link href="/knowledge/hoikushi/" className="text-[#A08447] underline">保育士の結婚と婚活</Link>・<Link href="/knowledge/kangoshi/" className="text-[#A08447] underline">看護師の出会いと婚活</Link>のページで、未婚率や職場の男女比を公的統計で紹介しています。業主の割合が高い職業として<Link href="/knowledge/shinkyuushi/" className="text-[#A08447] underline">鍼灸師の結婚と婚活</Link>、自営業全体の統計として<Link href="/knowledge/jieigyou/" className="text-[#A08447] underline">自営業の結婚と婚活</Link>、年齢別の未婚率の全体像は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と平均初婚年齢</Link>のページもあわせてご覧ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/hoikushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">保育士の結婚と婚活</Link>
            <Link href="/knowledge/kangoshi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">看護師の出会いと婚活</Link>
            <Link href="/knowledge/shinkyuushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">鍼灸師の結婚と婚活</Link>
            <Link href="/knowledge/rigaku-ryouhoushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">理学療法士の結婚と婚活</Link>
            <Link href="/knowledge/jieigyou/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自営業の結婚と婚活</Link>
            <Link href="/knowledge/tomobataraki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">共働きを希望する方の婚活</Link>
            <Link href="/knowledge/income-male-400/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収400万円の男性と結婚</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記（2026-12-14 確認）。
// ・未婚率：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表（男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数・全国）
//   総数（statInfId=000032266803）・配偶関係「不詳」（000032266805）・未婚（000032266818）、地域「00000_全国」、
//   職業「24_その他の専門的職業従事者」「23_音楽家，舞台芸術家」「0_総数」、従業上の地位「0_総数」（列I）と「4_雇人のない業主（家庭内職者を含む）」（列P）。
//   未婚率は 未婚 ÷（総数 − 不詳）で当サイトが計算。
//   照合：就業者全体の30〜34歳 男45.7%（1,148,040/2,510,070）・女41.8%（855,570/2,048,290）は biyoushi・kenkyuusha と一致。
//   雇人のない業主（全職業）の30〜34歳 男50.8%（41,330/81,380）・女42.2%（23,760/56,310）は biyoushi・jieigyou と一致。
//   職業「24」の30〜34歳：全体 男16,960/33,960=49.9%・女16,710/34,240=48.8%、雇人のない業主 男2,440/5,200=46.9%・女2,670/7,080=37.7%。
//   職業「23」の30〜34歳：全体 男3,360/5,980=56.2%・女2,690/4,320=62.3%。
//   第7表の職業は中分類までのため、小分類「24n_個人教師（音楽）」（ピアノ講師はここに分類されると当サイトでは判断）の未婚率は算出できない。
//   中分類24の内訳：24a 図書館司書，学芸員／24n 個人教師（音楽）／24p 個人教師（舞踊，俳優，演出，演芸）／24r 個人教師（スポーツ）／
//   24s 個人教師（学習指導）／24t 個人教師（他に分類されないもの）／245 職業スポーツ従事者／246 通信機器操作従事者／24c 他に分類されない専門的職業従事者。
// ・個人教師（音楽）の就業者数・男女・年齢・平均年齢、中分類24に占める割合：同 第9-1表（statInfId=000032266820）。
//   総数70,110（男8,860・女61,250）、平均年齢52.2歳（男54.1・女51.9）。40歳未満＝15〜39歳の合計、65歳以上＝R2列。割合は当サイトによる計算。
//   中分類24は909,330（男425,400・女483,930）。参考：231 音楽家 26,080（男16,100・女9,980、平均45.3歳）。
// ・従業上の地位：同 第10表（statInfId=000032266822）、24n 個人教師（音楽）・24 中分類・0_総数。割合は当サイトによる計算。
//   総数70,110：雇用者14,550（正規2,480・派遣560・パート等11,500）、役員2,000、雇人のある業主2,840、雇人のない業主48,920、家族従業者1,470、家庭内職者-、不詳340。
//   就業者全体の雇人のない業主 3,718,140/57,673,630=6.4%。中分類24・女性の雇人のない業主148,780のうち個人教師（音楽）42,970=28.9%。
// ・音楽教授業：総務省・経済産業省「令和3年経済センサス‐活動調査」産業別集計（サービス関連産業に関する集計）
//   第1表（statInfId=000040032976）産業小分類「82F_音楽教授業」全国：事業所15,710・従業者27,387・売上（収入）金額86,359百万円・うち個人（一般消費者）79,706百万円、
//   単独事業所13,802・従業者19,903。第7表（statInfId=000040033002、個人経営を除く）：事業所2,186・従業者9,309・売上63,770百万円・受講生数（会員数）622,394人。
//   個人経営の事業所数＝15,710−2,186＝13,524（当サイトによる計算）。1事業所あたりの売上は、売上の集計対象の範囲を確認できていないため計算していない。
// ・賃金：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 第1表（statInfId=000040421116、fileKind=4）、職種「個人教師」、企業規模計（10人以上）。
//   男女計 38.3歳・10.2年・所定内165h・超過7h・きまって322.2千円・所定内305.9千円・賞与554.0千円・労働者数3,350十人。
//   男 39.2歳・11.1年・167h・7h・338.0・320.3・604.0。女 36.5歳・8.3年・162h・6h・289.4・275.9・450.2。
//   年収の目安＝きまって×12＋賞与（当サイトによる計算）。職種表に音楽の個人教師だけの区分は無い（「個人教師」「音楽家，舞台芸術家」のみ）。
// ・特定サービス産業実態調査の音楽教授業は、当サイトでは今回確認していない（未使用）。
// ・当サイトの相談所DB（data-agencies-*.json 13ファイル・data-area-agencies.json、1,795件）で、店舗名に「ピアノ」「音楽」「ミュージック」「Music」「Piano」「音大」「声楽」「リトミック」を含む相談所は0件（2026-12-14）。

const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const CENSUS_T7_ALL_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266803&fileKind=0";
const CENSUS_T7_MIKON_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266818&fileKind=0";
const CENSUS_T7_FUSHO_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266805&fileKind=0";
const CENSUS_T9_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266820&fileKind=0";
const CENSUS_T10_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266822&fileKind=0";
const EC_T1_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040032976&fileKind=0";
const EC_T7_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040033002&fileKind=0";
const WAGE_T1_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4";

const mikonF = [
  { age: "25〜29歳", oth: "76.6%", sole: "66.2%", soleAll: "68.1%", all: "69.1%" },
  { age: "30〜34歳", oth: "48.8%", sole: "37.7%", soleAll: "42.2%", all: "41.8%" },
  { age: "35〜39歳", oth: "32.1%", sole: "23.4%", soleAll: "31.0%", all: "27.8%" },
  { age: "40〜44歳", oth: "24.9%", sole: "18.7%", soleAll: "25.2%", all: "21.5%" },
  { age: "45〜49歳", oth: "20.5%", sole: "18.7%", soleAll: "24.8%", all: "18.4%" },
  { age: "50〜54歳", oth: "16.5%", sole: "17.1%", soleAll: "22.8%", all: "15.4%" },
];

const mikonM = [
  { age: "25〜29歳", oth: "77.9%", sole: "74.2%", soleAll: "71.2%", all: "71.9%" },
  { age: "30〜34歳", oth: "49.9%", sole: "46.9%", soleAll: "50.8%", all: "45.7%" },
  { age: "35〜39歳", oth: "33.5%", sole: "36.1%", soleAll: "36.4%", all: "32.2%" },
  { age: "40〜44歳", oth: "27.0%", sole: "31.3%", soleAll: "31.0%", all: "26.6%" },
  { age: "45〜49歳", oth: "23.2%", sole: "30.9%", soleAll: "28.0%", all: "24.0%" },
  { age: "50〜54歳", oth: "20.5%", sole: "25.0%", soleAll: "25.4%", all: "20.6%" },
];

const share = [
  { age: "25〜29歳", m: "1.5%", f: "7.6%" },
  { age: "30〜34歳", m: "2.3%", f: "10.2%" },
  { age: "35〜39歳", m: "2.4%", f: "11.6%" },
  { age: "40〜44歳", m: "1.8%", f: "14.4%" },
  { age: "45〜49歳", m: "2.0%", f: "14.5%" },
  { age: "50〜54歳", m: "2.5%", f: "14.4%" },
];

const status = [
  { item: "雇用者", t: "14,550人（20.8%）", m: "1,670人（18.8%）", f: "12,880人（21.0%）" },
  { item: "うち正規の職員・従業員", t: "2,480人（3.5%）", m: "290人（3.3%）", f: "2,190人（3.6%）" },
  { item: "うちパート・アルバイト・その他", t: "11,500人（16.4%）", m: "1,340人（15.1%）", f: "10,170人（16.6%）" },
  { item: "役員", t: "2,000人（2.9%）", m: "430人（4.9%）", f: "1,560人（2.5%）" },
  { item: "雇人のある業主", t: "2,840人（4.1%）", m: "530人（6.0%）", f: "2,310人（3.8%）" },
  { item: "雇人のない業主", t: "48,920人（69.8%）", m: "5,950人（67.2%）", f: "42,970人（70.2%）" },
  { item: "家族従業者", t: "1,470人（2.1%）", m: "210人（2.4%）", f: "1,260人（2.1%）" },
];

const econ = [
  { item: "事業所数", all: "15,710事業所", corp: "2,186事業所" },
  { item: "従業者数", all: "27,387人", corp: "9,309人" },
  { item: "売上（収入）金額（2020年）", all: "863億5,900万円", corp: "637億7,000万円" },
  { item: "受講生数（会員数）", all: "公表なし", corp: "622,394人" },
];

const wage = [
  { sex: "男女計", age: "38.3歳", tenure: "10.2年", kimatte: "32万2,200円", shotei: "30万5,900円", bonus: "55万4,000円", year: "約442万円" },
  { sex: "男性", age: "39.2歳", tenure: "11.1年", kimatte: "33万8,000円", shotei: "32万300円", bonus: "60万4,000円", year: "約466万円" },
  { sex: "女性", age: "36.5歳", tenure: "8.3年", kimatte: "28万9,400円", shotei: "27万5,900円", bonus: "45万200円", year: "約392万円" },
];

export const metadata: Metadata = {
  title: "ピアノ講師は結婚できない？国勢調査で見る未婚率と、音楽の個人教師の87.4%が女性・69.8%が雇人のない業主という働き方",
  description:
    "令和2年国勢調査では、音楽の個人教師7万110人の87.4%が女性、69.8%が雇人のない業主です。ピアノ講師だけの未婚率は公表表から算出できないため、音楽の個人教師を含む職業中分類の未婚率、音楽教授業の事業所数、賃金の目安を公的統計で整理しています。",
  alternates: { canonical: "/knowledge/piano-koushi/" },
};

const faqs = [
  {
    q: "ピアノ講師は結婚できないというのは本当ですか？",
    a: "公表統計で確認できる範囲では、そのように言える根拠は確認できません。令和2年国勢調査の配偶関係と職業を組み合わせた表は職業中分類までのため、ピアノ講師を含む「個人教師（音楽）」だけの未婚率は算出できません。個人教師（音楽）が含まれる中分類「その他の専門的職業従事者」の30〜34歳女性の未婚率は、当サイトの計算で全体48.8%と就業者全体（41.8%）より高い一方、同じ中分類の雇人のない業主では37.7%と低くなります。この中分類には学習指導やスポーツの個人教師、図書館司書なども含まれ、30〜34歳女性に占める音楽の個人教師は10.2%にとどまるため、ピアノ講師の値そのものではありません。目安としてご覧ください。",
  },
  {
    q: "ピアノ講師（音楽の個人教師）は何人いますか？男女比はどのくらいですか？",
    a: "令和2年国勢調査では、職業小分類「個人教師（音楽）」の就業者は70,110人で、女性が61,250人（87.4%）、男性が8,860人（12.6%）です（割合は当サイトによる計算）。平均年齢は52.2歳で、40歳未満は19.6%と、就業者全体（31.9%）より低い割合です。国勢調査の分類ではピアノ以外の楽器や声楽の個人教師も含まれ、ピアノ講師だけの人数は公表されていません。",
  },
  {
    q: "自宅などで個人で教えているピアノ講師はどのくらいいますか？",
    a: "国勢調査では、個人教師（音楽）の69.8%（48,920人）が「雇人のない業主」で、就業者全体の6.4%を大きく上回ります（当サイトによる計算）。正規の職員・従業員は3.5%、パート・アルバイト・その他は16.4%です。国勢調査では教える場所（自宅・教室など）は集計されていないため、自宅で教えている人の割合は確認できません。",
  },
  {
    q: "ピアノ講師の年収は統計で分かりますか？",
    a: "ピアノ講師だけの年収を示す公的統計は、当サイトでは確認できませんでした。厚生労働省「令和7年賃金構造基本統計調査」の職種「個人教師」（企業規模10人以上の事業所で働く一般労働者）から当サイトで計算した年収の目安は、男女計約442万円、男性約466万円、女性約392万円です。ただし、この職種区分は音楽に限らない個人教師の値で、音楽の個人教師の約7割を占める業主（自営業）の収入は含まれません。",
  },
  {
    q: "音楽教室はどのくらいありますか？",
    a: "令和3年経済センサス‐活動調査では、産業小分類「音楽教授業」の事業所は全国15,710事業所、従業者は27,387人、2020年の売上（収入）金額は863億5,900万円です。個人経営を除く2,186事業所の受講生数（会員数）は622,394人です。個人経営の事業所（当サイトの計算で13,524事業所、86.1%）の受講生数は公表されていません。",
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
  headline: "ピアノ講師は結婚できない？国勢調査で見る未婚率と、音楽の個人教師の男女比・働き方・収入の目安",
  description:
    "令和2年国勢調査の職業別配偶関係から計算したその他の専門的職業従事者（雇人のない業主を含む）の年齢別未婚率、個人教師（音楽）の男女比・年齢・従業上の地位、令和3年経済センサス‐活動調査の音楽教授業の事業所数と受講生数、令和7年賃金構造基本統計調査の個人教師の賃金を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/piano-koushi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "ピアノ講師の結婚と婚活", item: "https://mu-su-bi-ba.com/knowledge/piano-koushi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgePianoKoushi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "ピアノ講師の結婚と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          ピアノ講師は結婚できない？国勢調査で見る未婚率と、音楽の個人教師の男女比・働き方・収入の目安
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月14日（人数・事業所数・賃金は同日に総務省統計局・総務省・経済産業省・厚生労働省の公表資料で確認。未婚率・割合・年収の目安は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />「ピアノ講師は結婚できない」と言える統計は確認できません。女性が多く、雇人のない業主として働く人が約7割の職業です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>国勢調査の配偶関係の表は職業中分類までのため、<strong>ピアノ講師（個人教師（音楽））だけの未婚率は公表されていません</strong>。音楽の個人教師を含む中分類の30〜34歳女性の未婚率は、全体で48.8%、雇人のない業主では37.7%です（就業者全体は41.8%。当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>個人教師（音楽）の就業者は70,110人で、<strong>女性が87.4%</strong>、平均年齢は52.2歳です（令和2年国勢調査）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>69.8%が雇人のない業主</strong>で、就業者全体（6.4%）を大きく上回ります。正規の職員・従業員は3.5%です（当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>音楽教授業の事業所は全国15,710事業所で、86.1%が個人経営です（令和3年経済センサス‐活動調査、割合は当サイトによる計算）。ピアノ講師だけの年収を示す公的統計は確認できませんでした。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">音楽の個人教師を含む区分の年齢別未婚率（令和2年国勢調査から当サイトが計算）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の抽出詳細集計で、配偶関係と職業を組み合わせた表（第7表）は職業中分類までの集計です。ピアノ講師などの音楽の個人教師は、職業小分類「個人教師（音楽）」として中分類「その他の専門的職業従事者」に含まれます。この中分類は909,330人の区分で、個人教師（音楽）のほか、学習指導・スポーツ・舞踊などの個人教師、図書館司書・学芸員、職業スポーツ従事者などを含み、個人教師（音楽）が占める割合は7.7%です（当サイトによる計算）。なお、学校で音楽を教える教員は、職業分類上は学校の種類ごとの「教員」に分類されます。
            </p>
            <p>
              当サイトでは、「その他の専門的職業従事者（全体）」「同 雇人のない業主」「雇人のない業主（全職業）」「就業者全体」の4つについて、「未婚の人数 ÷（総数 − 配偶関係が不詳の人数）」で未婚率を計算しました。個人教師（音楽）は女性が87.4%を占めるため、女性の表から掲載します。ピアノ講師だけの未婚率ではない点にご注意ください。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">女性</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>その他の専門的職業従事者（全体）</th><th className={th}>同 雇人のない業主</th><th className={th}>雇人のない業主（全職業）</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonF.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.oth}</td><td className={td}>{r.sole}</td><td className={td}>{r.soleAll}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">男性</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>その他の専門的職業従事者（全体）</th><th className={th}>同 雇人のない業主</th><th className={th}>雇人のない業主（全職業）</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonM.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.oth}</td><td className={td}>{r.sole}</td><td className={td}>{r.soleAll}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              女性の「その他の専門的職業従事者（全体）」は、25〜54歳のすべての年齢階級で就業者全体を上回り、30〜34歳では48.8%（就業者全体41.8%）です。一方、同じ中分類の雇人のない業主に限ると、30〜34歳で37.7%、35〜39歳で23.4%と、雇人のない業主の全職業（42.2%・31.0%）や就業者全体（41.8%・27.8%）を下回ります。この区分（女性の雇人のない業主148,780人）のうち28.9%が個人教師（音楽）で、中分類全体と比べて音楽の個人教師の比重が大きい区分です（第10表から当サイトが計算）。
            </p>
            <p>
              中分類（全体）に占める個人教師（音楽）の割合を年齢別にみると、次のとおりです（第9-1表から当サイトが計算）。女性でも30代で1割程度、男性では2%前後にとどまるため、上の表の「全体」の列は主にほかの職業の値を反映しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性（個人教師（音楽）の割合）</th><th className={th}>女性（個人教師（音楽）の割合）</th></tr></thead>
                <tbody>
                  {share.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              参考として、演奏家などの職業小分類「音楽家」は中分類「音楽家，舞台芸術家」（舞踊家・俳優などを含む）に含まれ、この中分類の30〜34歳の未婚率は男性56.2%、女性62.3%です（当サイトによる計算）。ただし、「音楽家」はこの中分類の29.6%で、ピアノ講師は含まれません。
            </p>
            <p>
              その他の専門的職業従事者のうち雇人のない業主は、年齢階級ごとの人数（総数から配偶関係の不詳を除いた人数）が女性の30〜34歳で約7,080人、25〜29歳で約3,790人と少なくなっています。人数は抽出による標本誤差を含み、10人単位に四捨五入されているため、特に人数の少ない年齢階級の値は誤差が大きい可能性があります。未婚率は2020年10月1日時点の状態を示すもので、個人の結婚のしやすさを示すものではない点にご留意ください。自営業全体の未婚率は<Link href="/knowledge/jieigyou/" className="text-[#A08447] underline">自営業の結婚と婚活</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（<a href={CENSUS_T7_ALL_URL} target="_blank" rel="noopener noreferrer" className="underline">総数</a>・<a href={CENSUS_T7_MIKON_URL} target="_blank" rel="noopener noreferrer" className="underline">未婚</a>・<a href={CENSUS_T7_FUSHO_URL} target="_blank" rel="noopener noreferrer" className="underline">配偶関係「不詳」</a>。全国、従業上の地位「総数」「雇人のない業主（家庭内職者を含む）」）、<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">第9-1表</a>、<a href={CENSUS_T10_URL} target="_blank" rel="noopener noreferrer" className="underline">第10表 男女，従業上の地位，職業（小分類）別就業者数</a>（いずれも2026年12月14日確認）。未婚率と割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">音楽の個人教師の男女比・年齢と、従業上の地位</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の職業小分類「個人教師（音楽）」の就業者は70,110人で、女性が61,250人（87.4%）、男性が8,860人（12.6%）です。平均年齢は52.2歳（男性54.1歳、女性51.9歳）です。40歳未満は13,710人（19.6%）で、就業者全体（31.9%）より低い割合です。65歳以上は12,120人（17.3%）で、就業者全体（15.2%）をやや上回り、男性では30.7%を占めます（割合は当サイトによる計算）。この分類にはピアノ以外の楽器や声楽などの個人教師も含まれ、ピアノ講師だけの人数は公表されていません。
            </p>
            <p>
              従業上の地位別にみると、雇人のない業主が48,920人（69.8%）を占め、就業者全体の6.4%を大きく上回ります。雇用者は20.8%で、その大半はパート・アルバイト・その他（16.4%）です。正規の職員・従業員は3.5%にとどまります。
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
              表のほか、労働者派遣事業所の派遣社員が560人（0.8%、雇用者に含む）、従業上の地位「不詳」が340人（0.5%）です。国勢調査では教える場所（自宅・音楽教室など）は集計されていないため、自宅で教室を開いている方の割合は確認できません。雇人のない業主として働く方との婚活では、収入が生徒数によって変わる可能性や、レッスンの曜日・時間帯に合わせた生活になることを前提に、お互いの働き方を話し合っておくことが大切です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」第9-1表 男女，年齢（5歳階級），職業（小分類）別就業者数…及び平均年齢</a>、<a href={CENSUS_T10_URL} target="_blank" rel="noopener noreferrer" className="underline">第10表 男女，従業上の地位，職業（小分類）別就業者数</a>（職業小分類「個人教師（音楽）」・全国、いずれも2026年12月14日確認）。結果数値は10人単位に四捨五入され、抽出による標本誤差を含みます。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">音楽教室の事業所数と受講生数（令和3年経済センサス‐活動調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和3年経済センサス‐活動調査では、ピアノ教室などを含む産業小分類「音楽教授業」の事業所は全国15,710事業所、従業者は27,387人です。2020年1年間の売上（収入）金額は863億5,900万円で、そのうち92.3%が個人（一般消費者）からの収入です。個人経営を除く2,186事業所の受講生数（会員数）は622,394人です（割合は当サイトによる計算）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>音楽教授業（全体）</th><th className={th}>うち個人経営を除く事業所</th></tr></thead>
                <tbody>
                  {econ.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.all}</td><td className={td}>{r.corp}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              全体から個人経営を除く事業所を差し引くと、個人経営の事業所は13,524事業所（86.1%）です。全体の1事業所あたりの従業者数は約1.7人、単独事業所（13,802事業所）では約1.4人です（いずれも当サイトによる計算）。少人数で運営されている事業所が多いことがうかがえます。なお、当サイトでは売上の集計対象となった事業所の範囲を確認できていないため、1事業所あたりの売上は計算していません。この調査は事業所を単位とする統計であり、国勢調査の個人教師（音楽）の人数とは集計の対象と方法が異なるため一致しません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：総務省・経済産業省「令和3年経済センサス‐活動調査」事業所に関する集計－産業別集計－サービス関連産業に関する集計 <a href={EC_T1_URL} target="_blank" rel="noopener noreferrer" className="underline">第1表 サービス関連産業(小分類)、単独・本所・支所別民営事業所数、従業者数、売上（収入）金額及び収入を得た相手先別収入額</a>、<a href={EC_T7_URL} target="_blank" rel="noopener noreferrer" className="underline">第7表 教養・技能教授業(小分類)別民営事業所数、従業者数、売上（収入）金額及び受講生数(会員数)</a>（産業小分類「音楽教授業」・全国、政府統計の総合窓口 e-Stat、2026年12月14日確認）。個人経営の事業所数・割合・1事業所あたり従業者数は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">個人教師の給与と年収の目安（令和7年賃金構造基本統計調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の賃金構造基本統計調査の職種表には、音楽の個人教師だけの区分はなく、「個人教師」の区分があります。名称に分野の限定がなく、国勢調査の職業分類では個人教師が音楽・舞踊等・スポーツ・学習指導などに分かれていることから、当サイトでは音楽以外の個人教師も含む区分と理解しています。下表は企業規模10人以上の事業所で働く一般労働者（短時間労働者を除く）の値です。給与は2025年6月分、賞与は2024年1年間の支給額です。年収は「きまって支給する現金給与額×12か月＋年間賞与その他特別給与額」として当サイトで計算しました。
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
              この調査は事業所に雇用されて働く労働者を対象としており、国勢調査で個人教師（音楽）の約7割を占める雇人のない業主や、短時間労働者、従業員10人未満の企業で働く人は含まれません。個人教師（音楽）の雇用者のうち正規の職員・従業員は2,480人にとどまるため、上の表はピアノ講師の収入を代表する値ではなく、企業に雇用される個人教師全体の参考値としてご覧ください。月間の実労働時間数は、男女計で所定内165時間、超過7時間です。ピアノ講師の年収やレッスン単価を示す公的統計は、当サイトでは確認できませんでした（未確認）。年収の条件で相手を探す場合の統計は<Link href="/knowledge/income-male-400/" className="text-[#A08447] underline">年収400万円の男性と結婚</Link>のページでも紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={WAGE_T1_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表 職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）</a>（職種「個人教師」・企業規模計（10人以上）、政府統計の総合窓口 e-Stat、2026年12月14日確認）。年収の目安は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ピアノ講師との婚活で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              上記の統計をふまえ、当サイトでは、交際の段階で次の点を話し合っておくことをおすすめします。いずれも働き方によって大きく異なるため、一般論ではなくお相手の状況を確認することが大切です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>働き方の形（自宅などで教室を開いている・音楽教室に勤務または講師として契約している・演奏活動と兼ねている）</li>
              <li>レッスンを行う曜日と時間帯、休日の取り方（夕方や土日にレッスンが入るかどうか）</li>
              <li>自宅で教室を開いている場合、結婚後の住まいでレッスンを続けるかどうか（防音設備や楽器の置き場所を含む）</li>
              <li>収入の見通しと、家計の分担についての考え方</li>
              <li>出産・育児の時期の働き方（業主の場合の休業中のレッスンの扱い）</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">※この一覧は当サイトの考えに基づくもので、統計から直接導いたものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ピアノ講師との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成、1,795件）では、店舗名に「ピアノ」「音楽」「ミュージック」「Music」「Piano」などを含む相談所は確認できませんでした（2026年12月14日時点）。結婚相談所の会員にピアノ講師がどの程度在籍しているかについても、当サイトでは各社の会員構成を確認できていません。
            </p>
            <p>
              ピアノ講師との出会いを希望される場合や、ご自身がピアノ講師でレッスンの合間に活動したい場合は、無料相談の際に、希望する職業の会員の状況、お見合いの曜日・時間帯の調整のしやすさ、自営業の方の職業・収入の確認方法を質問することをおすすめします。結婚相談所での活動の流れは<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>、料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ほかの職業・働き方の統計</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              学校の教員の未婚率や勤務の制度は<Link href="/knowledge/kyouin/" className="text-[#A08447] underline">教員の結婚と婚活</Link>のページで紹介しています。女性が多く業主の割合が高い職業として<Link href="/knowledge/biyoushi/" className="text-[#A08447] underline">美容師の結婚と婚活</Link>、女性の多い職業として<Link href="/knowledge/hoikushi/" className="text-[#A08447] underline">保育士の結婚と婚活</Link>、自営業全体の統計として<Link href="/knowledge/jieigyou/" className="text-[#A08447] underline">自営業の結婚と婚活</Link>、年齢別の未婚率の全体像は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と平均初婚年齢</Link>のページもあわせてご覧ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/wedding-planner/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">ウエディングプランナーの結婚と婚活</Link>
            <Link href="/knowledge/koukaishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">航海士・船員の結婚と婚活</Link>
            <Link href="/knowledge/deai-nenrei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相手と出会う年齢</Link>
            <Link href="/knowledge/kyouin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">教員の結婚と婚活</Link>
            <Link href="/knowledge/biyoushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">美容師の結婚と婚活</Link>
            <Link href="/knowledge/hoikushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">保育士の結婚と婚活</Link>
            <Link href="/knowledge/jieigyou/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自営業の結婚と婚活</Link>
            <Link href="/knowledge/tomobataraki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">共働きを希望する方の婚活</Link>
            <Link href="/knowledge/income-male-400/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収400万円の男性と結婚</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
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

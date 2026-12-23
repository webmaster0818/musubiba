import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・分類はすべて一次情報から転記（2026-12-15 確認）。
// ・職業分類：総務省「日本標準職業分類（平成21年12月統計基準設定）説明及び内容例示」（https://www.soumu.go.jp/main_content/000661290.pdf、
//   掲載ページ https://www.soumu.go.jp/toukei_toukatsu/index/seido/shokgyou/21index.htm）。総務省の日本標準職業分類ページでは平成21年分類が「現行」。
//   PDF全文を「ブライダル」「ウエディング」「ウェディング」「婚礼」「結婚式」「披露宴」「式場」「プランナー」「コーディネ」で検索し、
//   ウエディングプランナー・ブライダルコーディネーターの例示は0件。「介添役（結婚式場）」「結婚式場司会者」「結婚相談員（仲人業）」は
//   小分類429「他に分類されないサービス職業従事者」（中分類42「その他のサービス職業従事者」）の例示（PDF 153ページ）。「プランナー」は小分類253「企画事務員」の例示。
//   総務省統計局「令和2年国勢調査に用いる職業分類」（https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/occupation_2020.pdf）：
//   「結婚」「ブライダル」「ウエディング」「プランナー」等の例示は0件。429の例示は p.64。職業の決定方法（複数の分類項目に該当する場合）は p.6〜7：
//   一つの勤務先で二つ以上の仕事→就業時間の最も長い分類項目、それでも決められない場合は大分類の順位（E サービス職業従事者 が B・D 販売・A・C 事務より先）。
//   参考：総務省「国際標準職業分類2008年改定版（仮訳）グループ定義」（https://www.soumu.go.jp/main_content/000397967.pdf）小分類3332「会議・イベントプランナー」の例示に「ウェディングプランナー」。
//   以上から、ウエディングプランナーは国勢調査で小分類429に含まれる「可能性がある」と記載（当サイトによる判断。確定ではない）。
// ・未婚率：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表（男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数）
//   総数（statInfId=000032266803）・配偶関係「不詳」（000032266805）・未婚（000032266818）、地域「00000_全国」、従業上の地位「0_総数」（列I）、
//   職業「42_その他のサービス職業従事者」「34_営業職業従事者」「0_総数」。未婚率＝未婚 ÷（総数 − 不詳）で当サイトが計算。
//   照合：就業者全体の30〜34歳 男45.7%（1,148,040/2,510,070）・女41.8%（855,570/2,048,290）は biyoushi・piano-koushi と一致。
//   中分類42の30〜34歳：男 7,210/12,750=56.5%、女 11,860/28,700=41.3%。中分類34の30〜34歳：男 58,290/193,370=30.1%、女 22,660/59,730=37.9%。
//   第7表の職業は中分類までのため、小分類429の未婚率は算出できない。
// ・小分類429・中分類42の就業者数・男女・年齢・平均年齢：同 第9-1表（statInfId=000032266820）。
//   429：総数456,590（男71,160・女385,430）、平均年齢49.6歳。40歳未満＝15〜39歳の合計123,950。中分類42：613,220（男150,700・女462,520）。
//   中分類42に占める429の割合（年齢別）は当サイトによる計算。
// ・従業上の地位：同 第10表（statInfId=000032266822）、429・全国。割合は当サイトによる計算。
//   総数456,590：雇用者400,500（正規113,410・派遣8,100・パート等278,990）、役員8,430、雇人のある業主4,800、雇人のない業主33,530、家族従業者6,640、不詳2,700。
//   就業者全体（第7表 総数）：正規30,846,690/57,673,630=53.5%、パート等14,614,780/57,673,630=25.3%。
// ・結婚式場業（日本標準産業分類 細分類7962）：総務省・経済産業省「令和3年経済センサス‐活動調査」サービス関連産業に関する集計
//   第1表（statInfId=000040032976）産業「79B_結婚式場業」全国 総数：事業所1,127・従業者42,585・売上（収入）金額302,282百万円・うち個人（一般消費者）284,768百万円。
//   第2表（statInfId=000040032977、個人経営を除く）：事業所1,084・従業者42,021・売上298,491百万円・結婚式・披露宴の年間取扱件数94,609件。
//   第8-a-1表（statInfId=000040032988、個人経営を除く）：有給役員581・常用雇用者33,868（無期19,570・有期14,298）・臨時雇用者7,572。割合は当サイトによる計算。
//   売上・取扱件数は2020年1年間の値。
// ・経済産業省「特定サービス産業動態統計調査」結婚式場業（企業調査）。長期データ https://www.meti.go.jp/statistics/tyo/tokusabido/result/result_1/xls/hv148012j.xls
//   （年・実数、年・伸び率）、月次 https://www.meti.go.jp/statistics/tyo/tokusabido/result/excel/hv48_012j.xls（2024年各月の取扱件数）。
//   2022年 売上226,671百万円・件数73,237、2023年 234,617・70,022、2024年 229,253・63,190、2024年 従業者19,608（正社員7,295・パート等12,313）。
//   取扱件数の前年比：2019年+2.9%、2020年−58.6%、2021年+44.4%、2022年+21.1%、2023年−4.4%、2024年−8.0%（調整済みの伸び率）。
//   同調査は2024年12月分で終了（https://www.meti.go.jp/statistics/tyo/tokusabido/index.html）。2020年7月分より調査対象の見直しで実数は不連続。
//   月別構成比は当サイトによる計算（12か月合計63,190＝年計と一致）。
// ・総務省「サービス産業動態統計調査」参考表 事業活動の産業（細分類）別売上（収入）金額（https://www.stat.go.jp/data/mbss/kekka/zuhyou/sj10.xlsx、2026年9月分公表時点）
//   列「7962 結婚式場業」2025年1〜12月：29,058／44,382／56,927／47,840／62,712／41,293／34,289／33,593／54,183／65,303／87,024／48,912（百万円）、合計605,516（当サイトによる計算）。
//   利用上の注意（https://www.stat.go.jp/data/mbss/pdf/tokubetsu.pdf）：特別集計の参考値。特定サービス産業動態統計調査は母集団の復元を行っておらず、実数値での比較はできない。
// ・賃金：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 第1表（statInfId=000040421116、fileKind=4）、職種「その他のサービス職業従事者」、企業規模計（10人以上）。
//   男女計 43.4歳・9.6年・所定内163h・超過11h・きまって292.3千円・所定内264.1千円・賞与519.1千円。男 44.6・10.6・163・15・325.8・289.4・635.1。女 42.0・8.6・162・7・256.5・237.2・395.4。
//   年収の目安＝きまって×12＋賞与（当サイトによる計算）。職種表にウエディングプランナー・結婚式場の職種の区分は無い。この職種区分の範囲（国勢調査の中分類42との対応）は当サイトでは確認できていない。
// ・土日・祝日の勤務割合など曜日別の働き方は、当サイトでは公的統計で確認できていない（未確認）。

const JSOC_PAGE_URL = "https://www.soumu.go.jp/toukei_toukatsu/index/seido/shokgyou/21index.htm";
const JSOC_PDF_URL = "https://www.soumu.go.jp/main_content/000661290.pdf";
const CENSUS_OCC_URL = "https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/occupation_2020.pdf";
const ISCO_URL = "https://www.soumu.go.jp/main_content/000397967.pdf";
const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const CENSUS_T7_ALL_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266803&fileKind=0";
const CENSUS_T7_MIKON_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266818&fileKind=0";
const CENSUS_T7_FUSHO_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266805&fileKind=0";
const CENSUS_T9_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266820&fileKind=0";
const CENSUS_T10_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266822&fileKind=0";
const EC_T1_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040032976&fileKind=0";
const EC_T2_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040032977&fileKind=0";
const EC_T8_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040032988&fileKind=0";
const METI_PAGE_URL = "https://www.meti.go.jp/statistics/tyo/tokusabido/index.html";
const METI_LONG_URL = "https://www.meti.go.jp/statistics/tyo/tokusabido/result/result_1/xls/hv148012j.xls";
const METI_MONTH_URL = "https://www.meti.go.jp/statistics/tyo/tokusabido/result/excel/hv48_012j.xls";
const MBSS_PAGE_URL = "https://www.stat.go.jp/data/mbss/kekka.html";
const MBSS_SJ10_URL = "https://www.stat.go.jp/data/mbss/kekka/zuhyou/sj10.xlsx";
const MBSS_NOTE_URL = "https://www.stat.go.jp/data/mbss/pdf/tokubetsu.pdf";
const WAGE_T1_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4";

const mikonM = [
  { age: "25〜29歳", oth: "76.5%", sales: "64.3%", all: "71.9%" },
  { age: "30〜34歳", oth: "56.5%", sales: "30.1%", all: "45.7%" },
  { age: "35〜39歳", oth: "39.4%", sales: "16.6%", all: "32.2%" },
  { age: "40〜44歳", oth: "31.2%", sales: "13.2%", all: "26.6%" },
  { age: "45〜49歳", oth: "29.4%", sales: "11.8%", all: "24.0%" },
  { age: "50〜54歳", oth: "27.4%", sales: "9.9%", all: "20.6%" },
];

const mikonF = [
  { age: "25〜29歳", oth: "68.2%", sales: "70.2%", all: "69.1%" },
  { age: "30〜34歳", oth: "41.3%", sales: "37.9%", all: "41.8%" },
  { age: "35〜39歳", oth: "24.5%", sales: "29.1%", all: "27.8%" },
  { age: "40〜44歳", oth: "15.1%", sales: "22.7%", all: "21.5%" },
  { age: "45〜49歳", oth: "11.8%", sales: "20.7%", all: "18.4%" },
  { age: "50〜54歳", oth: "7.1%", sales: "18.4%", all: "15.4%" },
];

const share = [
  { age: "25〜29歳", m: "54.1%", f: "76.8%" },
  { age: "30〜34歳", m: "45.2%", f: "79.0%" },
  { age: "35〜39歳", m: "39.9%", f: "78.8%" },
  { age: "40〜44歳", m: "36.4%", f: "83.0%" },
];

const status = [
  { item: "雇用者", t: "400,500人（87.7%）", m: "54,190人（76.2%）", f: "346,300人（89.8%）" },
  { item: "うち正規の職員・従業員", t: "113,410人（24.8%）", m: "26,240人（36.9%）", f: "87,170人（22.6%）" },
  { item: "うちパート・アルバイト・その他", t: "278,990人（61.1%）", m: "26,370人（37.1%）", f: "252,610人（65.5%）" },
  { item: "役員", t: "8,430人（1.8%）", m: "2,970人（4.2%）", f: "5,460人（1.4%）" },
  { item: "雇人のある業主", t: "4,800人（1.1%）", m: "1,770人（2.5%）", f: "3,030人（0.8%）" },
  { item: "雇人のない業主", t: "33,530人（7.3%）", m: "10,900人（15.3%）", f: "22,630人（5.9%）" },
  { item: "家族従業者", t: "6,640人（1.5%）", m: "840人（1.2%）", f: "5,810人（1.5%）" },
];

const econ = [
  { item: "事業所数", all: "1,127事業所", corp: "1,084事業所" },
  { item: "従業者数", all: "42,585人", corp: "42,021人" },
  { item: "売上（収入）金額（2020年）", all: "3,022億8,200万円", corp: "2,984億9,100万円" },
  { item: "結婚式・披露宴の年間取扱件数（2020年）", all: "公表なし", corp: "94,609件" },
];

const meti = [
  { year: "2022年", sales: "2,266億7,100万円（+30.3%）", count: "73,237件（+21.1%）" },
  { year: "2023年", sales: "2,346億1,700万円（+3.5%）", count: "70,022件（−4.4%）" },
  { year: "2024年", sales: "2,292億5,300万円（−0.8%）", count: "63,190件（−8.0%）" },
];

const monthly = [
  { m: "1月", c: "2,791件", cs: "4.4%", ss: "4.8%" },
  { m: "2月", c: "5,067件", cs: "8.0%", ss: "7.3%" },
  { m: "3月", c: "6,498件", cs: "10.3%", ss: "9.4%" },
  { m: "4月", c: "5,385件", cs: "8.5%", ss: "7.9%" },
  { m: "5月", c: "6,052件", cs: "9.6%", ss: "10.4%" },
  { m: "6月", c: "4,754件", cs: "7.5%", ss: "6.8%" },
  { m: "7月", c: "3,806件", cs: "6.0%", ss: "5.7%" },
  { m: "8月", c: "3,038件", cs: "4.8%", ss: "5.5%" },
  { m: "9月", c: "5,836件", cs: "9.2%", ss: "8.9%" },
  { m: "10月", c: "7,191件", cs: "11.4%", ss: "10.8%" },
  { m: "11月", c: "8,274件", cs: "13.1%", ss: "14.4%" },
  { m: "12月", c: "4,498件", cs: "7.1%", ss: "8.1%" },
];

const wage = [
  { sex: "男女計", age: "43.4歳", tenure: "9.6年", kimatte: "29万2,300円", shotei: "26万4,100円", bonus: "51万9,100円", year: "約403万円" },
  { sex: "男性", age: "44.6歳", tenure: "10.6年", kimatte: "32万5,800円", shotei: "28万9,400円", bonus: "63万5,100円", year: "約454万円" },
  { sex: "女性", age: "42.0歳", tenure: "8.6年", kimatte: "25万6,500円", shotei: "23万7,200円", bonus: "39万5,400円", year: "約347万円" },
];

export const metadata: Metadata = {
  title: "ウエディングプランナーは結婚できない？国勢調査の未婚率と、結婚式場業の雇用形態・繁忙月・年収の目安",
  description:
    "ウエディングプランナーだけの未婚率は公的統計にありません。職業分類上で近い区分の30〜34歳の未婚率（男性56.5%・女性41.3%）、結婚式場業の雇用形態と月別の取扱件数、賃金の目安を、国勢調査・経済センサスなどの公的統計で整理しています。",
  alternates: { canonical: "/knowledge/wedding-planner/" },
};

const faqs = [
  {
    q: "ウエディングプランナーは結婚できないというのは本当ですか？",
    a: "公表統計で確認できる範囲では、そのように言える根拠は確認できません。日本標準職業分類にはウエディングプランナーという独立した項目がなく、ウエディングプランナーだけの未婚率は公表されていません。結婚式場の介添役や司会者が分類される小分類「他に分類されないサービス職業従事者」を含む中分類「その他のサービス職業従事者」の30〜34歳の未婚率は、当サイトの計算で男性56.5%・女性41.3%です。就業者全体（男性45.7%・女性41.8%）と比べると、男性は高く、女性はほぼ同じ水準です。この区分には占い師やペットシッター、葬儀師などさまざまな職業が含まれるため、ウエディングプランナーの値そのものではありません。目安としてご覧ください。",
  },
  {
    q: "ウエディングプランナーは職業分類ではどこに入りますか？",
    a: "総務省の日本標準職業分類（平成21年設定）の内容例示と、令和2年国勢調査に用いる職業分類には、「ウエディングプランナー」「ブライダルコーディネーター」の記載はありません（2026年12月15日に当サイトで確認）。日本標準職業分類では「介添役（結婚式場）」と「結婚式場司会者」が小分類429「他に分類されないサービス職業従事者」の例示に含まれており、当サイトではウエディングプランナーもこの小分類に含まれる可能性があると考えています。ただし、職業は実際の仕事の内容で分類されるため、営業の仕事が中心の方は営業職業従事者に分類される可能性もあり、確定はできません。",
  },
  {
    q: "結婚式場で働く人の雇用形態はどうなっていますか？",
    a: "令和3年経済センサス‐活動調査では、結婚式場業（個人経営を除く1,084事業所）の従業者42,021人のうち、常用雇用者の無期雇用者が46.6%、有期雇用者が34.0%、臨時雇用者が18.0%です（当サイトによる計算）。経済産業省の特定サービス産業動態統計調査の調査対象企業では、2024年の従業者19,608人のうち正社員が7,295人、パート・アルバイト等が12,313人です。いずれも職種別の内訳はなく、ウエディングプランナーの雇用形態は確認できません。",
  },
  {
    q: "結婚式場の繁忙期はいつですか？",
    a: "経済産業省の特定サービス産業動態統計調査では、2024年の結婚式場業の取扱件数63,190件のうち、10月と11月で24.5%、3〜5月で28.4%を占め、1月は4.4%、8月は4.8%です（当サイトによる計算）。総務省のサービス産業動態統計調査でも、2025年の結婚式場業の売上は11月が年間の14.4%と最も多く、1月が4.8%と最も少なくなっています。曜日別の件数や、土日・祝日の勤務割合を示す公的統計は、当サイトでは確認できませんでした。",
  },
  {
    q: "ウエディングプランナーの年収は統計で分かりますか？",
    a: "ウエディングプランナーだけの年収を示す公的統計は、当サイトでは確認できませんでした。厚生労働省「令和7年賃金構造基本統計調査」の職種「その他のサービス職業従事者」（企業規模10人以上の事業所で働く一般労働者）から当サイトで計算した年収の目安は、男女計約403万円、男性約454万円、女性約347万円です。この職種区分にウエディングプランナーが含まれるかどうかは確認できていないため、参考値としてご覧ください。",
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
  headline: "ウエディングプランナーは結婚できない？国勢調査で見る未婚率と、結婚式場業の雇用形態・繁忙月・年収の目安",
  description:
    "日本標準職業分類でのウエディングプランナーの位置づけ、令和2年国勢調査の職業別配偶関係から計算したその他のサービス職業従事者の年齢別未婚率、令和3年経済センサス‐活動調査と特定サービス産業動態統計調査の結婚式場業の雇用形態・取扱件数、令和7年賃金構造基本統計調査の賃金を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/wedding-planner/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "ウエディングプランナーの結婚と婚活", item: "https://mu-su-bi-ba.com/knowledge/wedding-planner/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeWeddingPlanner() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "ウエディングプランナーの結婚と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          ウエディングプランナーは結婚できない？国勢調査で見る未婚率と、結婚式場業の雇用形態・繁忙月・年収の目安
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月15日（職業分類・人数・事業所数・件数・賃金は同日に総務省・総務省統計局・経済産業省・厚生労働省の公表資料で確認。未婚率・割合・年収の目安は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />「ウエディングプランナーは結婚できない」と言える統計は確認できません
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>日本標準職業分類と国勢調査の職業分類には、<strong>ウエディングプランナーという独立した項目はありません</strong>。結婚式場の介添役・司会者が分類される小分類「他に分類されないサービス職業従事者」に含まれる可能性があります（当サイトの判断であり、確定ではありません）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>この小分類を含む中分類「その他のサービス職業従事者」の30〜34歳の未婚率は<strong>男性56.5%・女性41.3%</strong>で、就業者全体（男性45.7%・女性41.8%）と比べて男性は高く、女性はほぼ同じ水準です（令和2年国勢調査から当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚式場業の従業者は全国で42,021人（個人経営を除く）で、<strong>有期雇用者と臨時雇用者が合わせて52.0%</strong>を占めます（令和3年経済センサス‐活動調査、割合は当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚式・披露宴の取扱件数は<strong>10・11月に24.5%</strong>が集中し、1月は4.4%です（2024年、経済産業省の調査対象企業。当サイトによる計算）。土日・祝日の勤務割合を示す公的統計は確認できませんでした。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ウエディングプランナーの職業分類上の位置づけ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国勢調査の職業別の集計は、総務省の日本標準職業分類（平成21年12月設定。総務省のページでは現行の分類として掲載されています）にもとづいています。当サイトでは、同分類の「説明及び内容例示」と、総務省統計局の「令和2年国勢調査に用いる職業分類」の全文を検索しましたが、「ウエディングプランナー」「ブライダルコーディネーター」の記載はありませんでした（2026年12月15日確認）。
            </p>
            <p>
              日本標準職業分類の内容例示では、「介添役（結婚式場）」「結婚式場司会者」が、中分類「その他のサービス職業従事者」の小分類429「他に分類されないサービス職業従事者」に例示されています。同じ小分類には、占い師、便利屋、ペットシッター、リラクゼーションセラピスト、結婚相談員（仲人業）なども含まれます。結婚式場で接客や式の進行に関わる仕事がこの小分類に置かれていることから、当サイトでは、ウエディングプランナーもこの小分類に含まれる可能性があると考えています。
            </p>
            <p>
              ただし、職業は仕事の内容で分類されます。国勢調査の職業の決定方法では、一つの勤務先で複数の分類に当たる仕事をしている場合は就業時間の最も長い仕事で決め、それでも決められない場合はサービス職業従事者を販売従事者・事務従事者より優先するとされています。このため、成約のための営業が中心の方は営業職業従事者に、企画の仕事が中心の方は企画事務員に分類される可能性もあります。参考として、総務省が仮訳を公表している国際標準職業分類（ISCO-08）では、「ウェディングプランナー」は小分類「会議・イベントプランナー」に例示されていますが、日本標準職業分類には対応する項目がありません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JSOC_PDF_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省「日本標準職業分類（平成21年12月統計基準設定）説明及び内容例示」</a>（小分類429、<a href={JSOC_PAGE_URL} target="_blank" rel="noopener noreferrer" className="underline">掲載ページ</a>）、<a href={CENSUS_OCC_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査に用いる職業分類」</a>（職業の決定方法、中分類42）、<a href={ISCO_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省「国際標準職業分類2008年改定版（仮訳）グループ定義」</a>（小分類3332）。いずれも2026年12月15日確認。分類の当てはめは当サイトの判断です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ウエディングプランナーを含む可能性がある区分の年齢別未婚率（令和2年国勢調査から当サイトが計算）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の抽出詳細集計で、配偶関係と職業を組み合わせた表（第7表）は職業中分類までの集計です。このため、小分類「他に分類されないサービス職業従事者」の未婚率は算出できません。当サイトでは、この小分類を含む中分類「その他のサービス職業従事者」、参考として営業の仕事が中心の場合に分類される中分類「営業職業従事者」、および「就業者全体」の3つについて、「未婚の人数 ÷（総数 − 配偶関係が不詳の人数）」で未婚率を計算しました。ウエディングプランナーだけの未婚率ではない点にご注意ください。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">男性</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>その他のサービス職業従事者</th><th className={th}>（参考）営業職業従事者</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonM.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.oth}</td><td className={td}>{r.sales}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">女性</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>その他のサービス職業従事者</th><th className={th}>（参考）営業職業従事者</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonF.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.oth}</td><td className={td}>{r.sales}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性の「その他のサービス職業従事者」は、25〜54歳のすべての年齢階級で就業者全体を上回り、30〜34歳では56.5%（就業者全体45.7%）です。女性は25〜34歳で就業者全体とほぼ同じ水準で、35歳以上では就業者全体を下回ります。参考の営業職業従事者は、男性ではすべての年齢階級で就業者全体を下回り、女性では35歳以上で就業者全体を上回ります。どの区分に分類されるかによって値の傾向が異なるため、ウエディングプランナーの未婚率を統計から一つに定めることはできません。
            </p>
            <p>
              中分類「その他のサービス職業従事者」に占める小分類「他に分類されないサービス職業従事者」の割合を年齢別にみると、次のとおりです（第9-1表から当サイトが計算）。女性では約8割を占めますが、男性では30代で4割前後にとどまり、物品賃貸人や葬儀師・火葬作業員など、ほかの小分類の比重も大きい値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性（小分類429の割合）</th><th className={th}>女性（小分類429の割合）</th></tr></thead>
                <tbody>
                  {share.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年齢階級ごとの人数（総数から配偶関係の不詳を除いた人数）は、その他のサービス職業従事者の30〜34歳で男性約12,750人、女性約28,700人です。人数は抽出による標本誤差を含み、10人単位に四捨五入されています。未婚率は2020年10月1日時点の状態を示すもので、個人の結婚のしやすさを示すものではない点にご留意ください。30歳前後の未婚率の全体像は<Link href="/knowledge/30sai/" className="text-[#A08447] underline">30歳で結婚できないと感じたら</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（<a href={CENSUS_T7_ALL_URL} target="_blank" rel="noopener noreferrer" className="underline">総数</a>・<a href={CENSUS_T7_MIKON_URL} target="_blank" rel="noopener noreferrer" className="underline">未婚</a>・<a href={CENSUS_T7_FUSHO_URL} target="_blank" rel="noopener noreferrer" className="underline">配偶関係「不詳」</a>。全国、従業上の地位「総数」）、<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">第9-1表</a>（いずれも2026年12月15日確認）。未婚率と割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">小分類「他に分類されないサービス職業従事者」の男女比・年齢と従業上の地位</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の小分類「他に分類されないサービス職業従事者」の就業者は456,590人で、女性が385,430人（84.4%）、男性が71,160人（15.6%）です。平均年齢は49.6歳で、40歳未満は27.1%と、就業者全体（31.9%）より低い割合です（割合は当サイトによる計算）。
            </p>
            <p>
              従業上の地位別にみると、雇用者が87.7%で、そのうちパート・アルバイト・その他が61.1%、正規の職員・従業員が24.8%です。就業者全体では正規の職員・従業員が53.5%、パート・アルバイト・その他が25.3%で、この小分類はパート・アルバイトの割合が高い区分です。女性ではパート・アルバイト・その他が65.5%を占めます。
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
              表のほか、労働者派遣事業所の派遣社員が8,100人（1.8%、雇用者に含む）、従業上の地位「不詳」が2,700人（0.6%）です。この小分類には学童保育指導員やリラクゼーションセラピストなど多様な職業が含まれるため、上の値はウエディングプランナーの働き方を示すものではありません。結婚式場で働く人の雇用形態は、次の節の経済センサスの値もあわせてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」第9-1表 男女，年齢（5歳階級），職業（小分類）別就業者数…及び平均年齢</a>、<a href={CENSUS_T10_URL} target="_blank" rel="noopener noreferrer" className="underline">第10表 男女，従業上の地位，職業（小分類）別就業者数</a>（職業小分類「429 他に分類されないサービス職業従事者」・全国、いずれも2026年12月15日確認）。結果数値は10人単位に四捨五入され、抽出による標本誤差を含みます。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚式場業の事業所数・従業者の雇用形態（令和3年経済センサス‐活動調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和3年経済センサス‐活動調査では、産業「結婚式場業」の事業所は全国1,127事業所、従業者は42,585人です。2020年1年間の売上（収入）金額は3,022億8,200万円で、そのうち94.2%が個人（一般消費者）からの収入です。個人経営を除く1,084事業所の結婚式・披露宴の年間取扱件数は94,609件です（割合は当サイトによる計算）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>結婚式場業（全体）</th><th className={th}>うち個人経営を除く事業所</th></tr></thead>
                <tbody>
                  {econ.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.all}</td><td className={td}>{r.corp}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              個人経営を除く事業所の従業者42,021人の内訳は、有給役員が581人（1.4%）、常用雇用者が33,868人（80.6%）、臨時雇用者が7,572人（18.0%）です。常用雇用者のうち、雇用期間の定めのない無期雇用者は19,570人（46.6%）、有期雇用者は14,298人（34.0%）で、有期雇用者と臨時雇用者を合わせると52.0%になります（割合は従業者全体に対する当サイトの計算）。1事業所あたりの従業者数は約38.8人です。
            </p>
            <p>
              ご留意いただきたい点が2つあります。第一に、売上と取扱件数は新型コロナウイルス感染症の影響を受けた2020年の値で、後述の経済産業省の調査では2020年の取扱件数は前年比58.6%減でした。第二に、産業は事業所の主な事業で分類されるため、ホテルなどの婚礼部門は、この「結婚式場業」に含まれていない可能性があります。この統計は事業所の従業者全体の値で、ウエディングプランナーなど職種別の人数は公表されていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：総務省・経済産業省「令和3年経済センサス‐活動調査」事業所に関する集計－産業別集計－サービス関連産業に関する集計 <a href={EC_T1_URL} target="_blank" rel="noopener noreferrer" className="underline">第1表 サービス関連産業(小分類)、単独・本所・支所別民営事業所数、従業者数、売上（収入）金額及び収入を得た相手先別収入額</a>、<a href={EC_T2_URL} target="_blank" rel="noopener noreferrer" className="underline">第2表 冠婚葬祭業(小分類)別民営事業所数、従業者数、売上（収入）金額、結婚式・披露宴の年間取扱件数及び葬儀の年間取扱件数</a>、<a href={EC_T8_URL} target="_blank" rel="noopener noreferrer" className="underline">第8-a-1表 従業者規模(9区分)別民営事業所数、従業上の地位(4区分)別従業者数、売上（収入）金額及び年間取扱件数（冠婚葬祭業）</a>（産業「結婚式場業」・全国、政府統計の総合窓口 e-Stat、2026年12月15日確認）。割合と1事業所あたり従業者数は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚式場業の取扱件数の推移と、月別の繁閑</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              経済産業省の特定サービス産業動態統計調査（結婚式場業・企業調査）では、調査対象企業の取扱件数は2024年に63,190件で、前年比8.0%減でした。売上高は2,292億5,300万円（前年比0.8%減）です。この調査は母集団への復元を行っていない調査対象企業の合計値で、業界全体の件数ではありません。また、2020年7月分から調査対象が見直されているため、それ以前の実数とは比較できません（前年比は調整済みの値です）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>売上高（前年比）</th><th className={th}>取扱件数（前年比）</th></tr></thead>
                <tbody>
                  {meti.map((r) => (
                    <tr key={r.year} className="border-t border-[#E5DCCF]"><td className={td}>{r.year}</td><td className={td}>{r.sales}</td><td className={td}>{r.count}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              取扱件数の前年比は、2019年が2.9%増、2020年が58.6%減、2021年が44.4%増、2022年が21.1%増で、2023年（4.4%減）と2024年（8.0%減）は減少が続いています。2024年の調査対象企業の従業者19,608人のうち、正社員は7,295人（37.2%）、パート・アルバイト等は12,313人（62.8%）です（割合は当サイトによる計算）。なお、同調査は2024年12月分で終了し、2025年1月分からは総務省のサービス産業動態統計調査に統合されています。
            </p>
            <p>
              月別にみると、取扱件数は10月・11月の2か月で年間の24.5%、3〜5月の3か月で28.4%を占めます。一方、1月は4.4%、8月は4.8%と少なくなっています。総務省のサービス産業動態統計調査（特別集計の参考値）による2025年の結婚式場業の売上（収入）金額は6,055億1,600万円で、月別では11月が14.4%と最も多く、1月が4.8%と最も少ない点で、取扱件数と同じ傾向です（構成比はいずれも当サイトによる計算）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>月</th><th className={th}>取扱件数（2024年）</th><th className={th}>年間に占める割合</th><th className={th}>（参考）売上の割合（2025年）</th></tr></thead>
                <tbody>
                  {monthly.map((r) => (
                    <tr key={r.m} className="border-t border-[#E5DCCF]"><td className={td}>{r.m}</td><td className={td}>{r.c}</td><td className={td}>{r.cs}</td><td className={td}>{r.ss}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2つの調査は調査設計が異なり、総務省は実数値での比較はできないとしています。このため、上の表では各調査の年間に占める割合のみを並べています。曜日別の取扱件数や、結婚式場で働く人の土日・祝日の勤務割合を示す公的統計は、当サイトでは確認できませんでした（未確認）。休日の曜日や繁忙期の働き方は勤務先によって異なると考えられるため、お相手に直接確認されることをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={METI_PAGE_URL} target="_blank" rel="noopener noreferrer" className="underline">経済産業省「特定サービス産業動態統計調査」</a> 結婚式場業（企業調査）の<a href={METI_LONG_URL} target="_blank" rel="noopener noreferrer" className="underline">長期データ</a>・<a href={METI_MONTH_URL} target="_blank" rel="noopener noreferrer" className="underline">月次データ</a>、<a href={MBSS_PAGE_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「サービス産業動態統計調査」</a> <a href={MBSS_SJ10_URL} target="_blank" rel="noopener noreferrer" className="underline">参考表 事業活動の産業（細分類）別売上（収入）金額</a>（結婚式場業）、<a href={MBSS_NOTE_URL} target="_blank" rel="noopener noreferrer" className="underline">特別集計を見る上での利用上の注意</a>（いずれも2026年12月15日確認）。構成比・合計・割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">その他のサービス職業従事者の給与と年収の目安（令和7年賃金構造基本統計調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の賃金構造基本統計調査の職種表には、ウエディングプランナーや結婚式場の職種の区分はありません。下表は、名称が国勢調査の中分類と同じ職種「その他のサービス職業従事者」の値です。この職種区分にウエディングプランナーが含まれるかどうかは、当サイトでは確認できていません。企業規模10人以上の事業所で働く一般労働者（短時間労働者を除く）の値で、給与は2025年6月分、賞与は2024年1年間の支給額です。年収は「きまって支給する現金給与額×12か月＋年間賞与その他特別給与額」として当サイトで計算しました。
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
              月間の実労働時間数は、男女計で所定内163時間、超過11時間です。この調査は短時間労働者を別に集計しているため、結婚式場業で多いパート・アルバイト等の方の賃金は上の表に含まれません。ウエディングプランナーの年収を示す公的統計は、当サイトでは確認できませんでした（未確認）。年収の条件で相手を探す場合の統計は<Link href="/knowledge/income-male-400/" className="text-[#A08447] underline">年収400万円の男性と結婚</Link>のページでも紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={WAGE_T1_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表 職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）</a>（職種「その他のサービス職業従事者」・企業規模計（10人以上）、政府統計の総合窓口 e-Stat、2026年12月15日確認）。年収の目安は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ウエディングプランナーとの婚活で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              上記の統計をふまえ、当サイトでは、交際の段階で次の点を話し合っておくことをおすすめします。いずれも勤務先によって大きく異なるため、一般論ではなくお相手の状況を確認することが大切です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>勤務先の形態（結婚式場・ホテル・プロデュース会社など）と雇用形態（正社員・契約社員・パートなど）</li>
              <li>休日の曜日と取り方（土日・祝日の勤務があるかどうか、平日の休日の有無）</li>
              <li>繁忙期（統計上は春と秋に件数が多い時期）の勤務時間と、休暇を取りやすい時期</li>
              <li>ご自身の結婚式の時期や形式についての考え方（仕事として結婚式に関わっている方の希望）</li>
              <li>収入の見通しと、家計の分担や共働きについての考え方</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">※この一覧は当サイトの考えに基づくもので、統計から直接導いたものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ウエディングプランナーとの出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相談所の会員にウエディングプランナーがどの程度在籍しているかについては、当サイトでは各社の会員構成を確認できていません。なお、結婚相談所の屋号には「ブライダル」「ウエディング」を含むものが多くありますが、ウエディングプランナーの会員の多さを示すものではありません。
            </p>
            <p>
              ウエディングプランナーとの出会いを希望される場合や、ご自身がウエディングプランナーで平日中心に活動したい場合は、無料相談の際に、希望する職業の会員の状況、平日のお見合いの調整のしやすさ、オンラインでのお見合いの可否を質問することをおすすめします。結婚相談所での活動の流れは<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>、料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ほかの職業・働き方の統計</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              土日に仕事が入りやすい職業として<Link href="/knowledge/biyoushi/" className="text-[#A08447] underline">美容師の結婚と婚活</Link>・<Link href="/knowledge/piano-koushi/" className="text-[#A08447] underline">ピアノ講師の結婚と婚活</Link>、女性の多い職業として<Link href="/knowledge/hoikushi/" className="text-[#A08447] underline">保育士の結婚と婚活</Link>、勤務の都合で出会いの時間が限られる職業として<Link href="/knowledge/koukaishi/" className="text-[#A08447] underline">航海士の結婚と婚活</Link>のページで、未婚率や働き方を公的統計で紹介しています。年齢別の未婚率の全体像は<Link href="/knowledge/30sai/" className="text-[#A08447] underline">30歳で結婚できないと感じたら</Link>・<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と平均初婚年齢</Link>のページもあわせてご覧ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kyabajou/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">キャバ嬢・夜職の結婚と婚活</Link>
            <Link href="/knowledge/biyoushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">美容師の結婚と婚活</Link>
            <Link href="/knowledge/piano-koushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">ピアノ講師の結婚と婚活</Link>
            <Link href="/knowledge/hoikushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">保育士の結婚と婚活</Link>
            <Link href="/knowledge/koukaishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">航海士・船員の結婚と婚活</Link>
            <Link href="/knowledge/30sai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30歳で結婚できないと感じたら</Link>
            <Link href="/knowledge/tomobataraki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">共働きを希望する方の婚活</Link>
            <Link href="/knowledge/income-male-400/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収400万円の男性と結婚</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/heijitsu-yasumi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">平日休みの方の結婚と婚活</Link>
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

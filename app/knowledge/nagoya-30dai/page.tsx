import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, oneYearTotal, yen } from "@/data/fees";

// 書き分け：/knowledge/nagoya-40dai/ は40代が申し込めるプランと40代の公的支援、/knowledge/tokai/ は4県の比較。
//   本ページは「若年プランの年齢の上限（29歳・33歳・39歳）」と、30代が使えるプランの料金・公式照合・39歳以下の公的支援に絞る。
// ■ IBJ：www.ibjapan.com/area/aichi/nagoya/ の「相談所数 143」と各相談所ページ（143件・297プラン）。2026-12-25 取得（ibj_plans.csv）。
//   本文で扱う16件（80658 84749 08841 01838 61907 44143 99565 27558 88875 20206 37692 82770 07503 58724 22510 61001）は 2026-12-27 に再取得し、料金プラン欄に変更がないことを確認。市の件数も12/27に143件のまま。
//   代表プラン：30代のその性別の人が申し込めるプランのうち「入会時＋月会費×12」が最小のもの（同額なら1年総額が低い方）。1年総額＝入会時＋月会費×12＋成婚料。
//   年齢限定のうち30代が使えるもの（39歳以下・30代まで・33歳以下）は該当年齢だけ対象に含める。20代限定、40代以上限定、ひとり親・職業・移籍・再婚・お試し・短期・従量制は除外。
//   対象外2件：コスモスプリマリエ（IBJ掲載は20〜29歳・40〜60歳・再婚者向けのみ）、Compassion（45歳以上・再婚希望向けのみ）。男性専門1件（98593）は女性の集計から除外。
//   集計：scripts/plans30.py → rep30.csv・young_vs_30.csv、scripts/extra.py。
// ■ 公式サイトとの照合（2026-12-27）：Wedding Lead /couse/、Will・Partner /price/（料金表は画像）、ELIXIR /plan/、ViVi Plus /price/、jyujyu /price/、良縁会オフィス /plan/、
//   ファーレン /plan/、ラパンブラン U39応援プラン・プレミアプラン、ソレイユ /price、名古屋寺婚Mark /price/、Sweet Suite /price/（割引は画像）、other half名古屋 /plan、コスモスプリマリエ /plan/、プリヴェール /course.html。
// ■ 未婚率：令和7年国勢調査（不詳補完値）第4-3表（statInfId=000040506666・fileKind=0）国籍総数。未婚÷総数（census_30s.csv、scripts/census30.py）。xlsx は 2026-12-25 取得。
// ■ 公的支援（2026-12-27）：あいマリ トップ・FAQ・お知らせ・イベント情報（3ページ・13件）と各詳細、名古屋市 1049468・1009365・1033682・1054887。

const CHECKED = "2026年12月27日";
const IBJ_CHECKED = "2026年12月25日";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040506666&fileKind=0";
const IBJ_CITY_URL = "https://www.ibjapan.com/area/aichi/nagoya/";
const IBJ_SHOP = "https://www.ibjapan.com/area/aichi";
const LAPIN_U39_URL = "https://konkatsu-nagoya.jp/u39%e5%bf%9c%e6%8f%b4%e3%83%97%e3%83%a9%e3%83%b3/";
const LAPIN_PREMIUM_URL = "https://konkatsu-nagoya.jp/%e3%83%97%e3%83%ac%e3%83%9f%e3%82%a2%e3%83%97%e3%83%a9%e3%83%b3/";
const SOLEIYU_URL = "https://soleiyu-marriage.com/price";
const MARK_URL = "https://markseikon.com/price/";
const SWEET_URL = "https://mc-sweetsuite.com/price/";
const COSMOS_URL = "https://www.cosmosp.com/plan/";
const HALF_URL = "https://www.other-half.jp/plan";
const PRIMVERE_URL = "https://primvere-m.com/course.html";
const FAEN_URL = "https://www.fa-en.jp/plan/";
const RYOEN_URL = "https://nagoya-kekkon.com/plan/";
const AM = "https://ai-mari.pref.aichi.jp";
const AM_TOP_URL = `${AM}/`;
const AM_FAQ_URL = `${AM}/faq/`;
const AM_EVENT_URL = `${AM}/event/`;
const AM_NENMATSU_URL = `${AM}/%e5%b9%b4%e6%9c%ab%e5%b9%b4%e5%a7%8b%ef%bc%9a%e4%bc%91%e6%89%80%e6%97%a5%e3%83%bb%e9%96%8b%e6%89%80%e6%97%a5%e3%81%ae%e3%81%8a%e7%9f%a5%e3%82%89%e3%81%9b-2/`;
const AM_WINTER_URL = "https://ai-mari.pref.aichi.jp/%e3%81%82%e3%81%84%e3%81%a1%e7%b5%90%e5%a9%9a%e3%82%b5%e3%83%9d%e3%83%bc%e3%83%88%e3%82%bb%e3%83%b3%e3%82%bf%e3%83%bc%e3%80%8c%e3%81%82%e3%81%84%e3%83%9e%e3%83%aa%ef%bd%97%ef%bd%89%ef%bd%8e%ef%bd%94/";
const AM_TSUSHIMA_URL = "https://ai-mari.pref.aichi.jp/event/%e3%80%90%e6%84%9b%e7%9f%a5%e7%9c%8c%ef%bc%8f%e5%b2%90%e9%98%9c%e7%9c%8c%ef%bc%8f%e4%b8%89%e9%87%8d%e7%9c%8c%e3%81%ab%e5%9c%a8%e4%bd%8f%e3%81%be%e3%81%9f%e3%81%af%e5%9c%a8%e5%8b%a4%e3%81%a7%e3%80%81-3/";
const AM_ICHIKON2_URL = "https://ai-mari.pref.aichi.jp/event/%e3%80%90%e4%b8%80%e5%ae%ae%e5%b8%82%e5%a9%9a%e6%b4%bb%e6%94%af%e6%8f%b4%e4%ba%8b%e6%a5%ad%e3%80%91%e3%81%84%e3%81%a1%e5%a9%9a%ef%bc%8f%e7%ac%ac2%e5%bc%be%e3%80%80%e3%82%b9%e3%82%a4%e3%83%bc%e3%83%84/";
const AM_ICHIKON3_URL = "https://ai-mari.pref.aichi.jp/event/28%e6%ad%b3%e3%80%9c39%e6%ad%b3%e9%99%90%e5%ae%9a%e3%80%90%e4%b8%80%e5%ae%ae%e5%b8%82%e5%a9%9a%e6%b4%bb%e6%94%af%e6%8f%b4%e4%ba%8b%e6%a5%ad%e3%80%91%e3%81%84%e3%81%a1%e5%a9%9a%ef%bc%8f%e7%ac%ac3/";
const AM_NAGOYA_URL = "https://ai-mari.pref.aichi.jp/event/%e3%81%82%e3%81%84%e3%83%9e%e3%83%aa%e5%87%ba%e5%bc%b5%e7%99%bb%e9%8c%b2%e4%bc%9a%e3%80%80%e5%90%8d%e5%8f%a4%e5%b1%8b%e5%b8%82%e5%86%85%e9%96%8b%e5%82%ac%e6%83%85%e5%a0%b1-3/";
const NC = "https://www.city.nagoya.jp/kodomo/kodomomirai";
const NC_ANNAI_URL = `${NC}/1049468.html`;
const NC_DAIKIBO_URL = `${NC}/1009365.html`;
const NC_SHINSEIKATSU_URL = `${NC}/1033682.html`;

// 若い年代向けのプラン・割引を料金欄に載せている22件を、使える年齢の上限で分類（young_vs_30.csv）
const ageLimits = [
  { limit: "28歳まで", n: 1, use30: "使えない", ex: "U-28プラン（Achiever's）" },
  { limit: "29歳まで（20代限定・20代割など）", n: 17, use30: "使えない", ex: "20代限定プラン、アンダー29プランなど" },
  { limit: "33歳まで", n: 1, use30: "30〜33歳", ex: "33歳以下限定プラン（名古屋寺婚 Mark）" },
  { limit: "39歳まで", n: 2, use30: "30代全体", ex: "U39応援プラン（ラパンブラン）、レギュラープラン 30代まで（ソレイユ）" },
  { limit: "20代と30代で割引額が異なる", n: 1, use30: "30代全体", ex: "20代20,000円引き・30代10,000円引き（Sweet Suite）" },
];

// 30代が使える4件。y＝30代の1年総額、base＝比較対象の1年総額
const plans30 = [
  { id: "20206", name: "ラパンブラン", ward: "中区", plan: "U39応援プラン", age: "20〜39歳", ini: 55000, mo: 11000, fee: 220000, baseName: "プレミアプラン", base: 550000, url: LAPIN_U39_URL },
  { id: "37692", name: "ソレイユ", ward: "中区", plan: "レギュラープラン（30代まで）", age: "39歳まで", ini: 110000, mo: 11000, fee: 200000, baseName: "同プランの40代以降", base: 490000, url: SOLEIYU_URL },
  { id: "82770", name: "名古屋寺婚 Mark", ward: "中村区", plan: "33歳以下限定プラン", age: "33歳まで", ini: 77000, mo: 16500, fee: 220000, baseName: "寺婚プラン", base: 528000, url: MARK_URL },
  { id: "07503", name: "Sweet Suite", ward: "中村区", plan: "スタンダードコース（30代限定割）", age: "30代", ini: 100000, mo: 13200, fee: 220000, baseName: "割引前の同コース", base: 488400, url: SWEET_URL },
];

// 20代向けプランがあり、30代は通常プランになる17件の差額（30代男性の代表プラン−20代向けプランの1年総額。young_vs_30.csv）
const gap20 = [6600, 22400, 26400, 26400, 55000, 57200, 61600, 69000, 77000, 77000, 87000, 100000, 101200, 102080, 122000, 143000, 176000];

// 30代が申し込める代表プランの1年総額（rep30.csv）。b＝30万円未満／30万円台／40万円台／50万円台／60万円以上
const reps = [
  { label: "30〜33歳 男性", n: 141, med: 452000, b: [7, 25, 74, 25, 10] },
  { label: "34〜39歳 男性", n: 141, med: 452000, b: [7, 25, 73, 26, 10] },
  { label: "30〜33歳 女性", n: 140, med: 440000, b: [7, 26, 76, 22, 9] },
  { label: "34〜39歳 女性", n: 140, med: 440000, b: [7, 26, 75, 23, 9] },
];
const repRange = { min: 220000, max: 807400 };
// 活動期間別の総額の中央値（34〜39歳。入会時＋月会費×月数＋成婚料）
const byMonths = [
  { m: "6か月", male: 378400, female: 375500 },
  { m: "12か月", male: 452000, female: 440000 },
  { m: "24か月", male: 589600, female: 572000 },
];

// 公式サイトで当日照合できた7件（IBJ掲載額の代表プランが安い相談所）
const checkedShops = [
  { id: "01838", name: "Wedding Lead", ward: "中区", plan: "お気軽プラン", ini: 33000, mo: 5500, fee: 165000, omiai: "5,500円", res: "一致", url: "https://wedding-lead.com/couse/" },
  { id: "44143", name: "Will・Partner", ward: "中村区", plan: "ベーシック", ini: 55000, mo: 7700, fee: 165000, omiai: "3,300円", res: "一致", url: "https://will-partner.net/price/" },
  { id: "99565", name: "ELIXIR（エリクシールブライダル）", ward: "西区", plan: "エメラルド（男性）・プラチナ（女性）", ini: 59400, mo: 7700, fee: 165000, omiai: "男性5,000円・女性無料", res: "一致", url: "https://elixir-bridal.jp/plan/" },
  { id: "27558", name: "ViVi Plus", ward: "中川区", plan: "スタンダードコース（IBJではベーシックコース）", ini: 55000, mo: 8800, fee: 165000, omiai: "5,500円", res: "金額は一致", url: "https://viviplus21.com/price/" },
  { id: "88875", name: "jyujyu（ジュジュ）", ward: "中区", plan: "カジュアルプラン", ini: 66000, mo: 3300, fee: 220000, omiai: "11,000円", res: "一致", url: "https://jyujyu-bridal.com/price/" },
  { id: "61907", name: "良縁会オフィス", ward: "北区", plan: "シンプルコース", ini: 121000, mo: 5000, fee: 165000, omiai: "0円", res: "相違（IBJは289,000円）", url: RYOEN_URL },
  { id: "80658", name: "ファーレン名古屋", ward: "中区", plan: "スタンダードコース", ini: 100000, mo: 10000, fee: 150000, omiai: "0円", res: "金額は一致", url: FAEN_URL },
];

// 令和7年国勢調査（不詳補完値）第4-3表。未婚率＝未婚÷総数（当サイト算出）
const census = [
  { age: "30〜34歳", nM: 54.0, nF: 43.0, uM: 40350, uF: 30518, aM: 51.3, aF: 36.3, jM: 53.8, jF: 41.9 },
  { age: "35〜39歳", nM: 41.9, nF: 30.8, uM: 29858, uF: 20768, aM: 39.7, aF: 24.8, jM: 41.7, jF: 29.7 },
];
// 30〜34歳の男性の未婚率が高い3区と低い3区
const wards = [
  { w: "中区", m1: 67.3, f1: 60.5, m2: 57.6, f2: 53.7, uM: 6094, uF: 5018 },
  { w: "千種区", m1: 58.6, f1: 50.0, m2: 43.8, f2: 35.2, uM: 5011, uF: 4107 },
  { w: "熱田区", m1: 58.2, f1: 43.4, m2: 47.4, f2: 33.2, uM: 2370, uF: 1525 },
  { w: "名東区", m1: 50.1, f1: 38.4, m2: 35.9, f2: 24.9, uM: 3873, uF: 2854 },
  { w: "守山区", m1: 47.8, f1: 36.2, m2: 34.6, f2: 24.4, uM: 3944, uF: 2789 },
  { w: "緑区", m1: 42.8, f1: 30.7, m2: 30.3, f2: 19.2, uM: 5120, uF: 3470 },
];

const median = (xs: number[]) => (xs.length % 2 ? xs[(xs.length - 1) / 2] : (xs[xs.length / 2 - 1] + xs[xs.length / 2]) / 2);
const totals = FEES.map((f) => oneYearTotal(f.slug)).filter((n): n is number => n !== null).sort((a, b) => a - b);
const num = (n: number) => n.toLocaleString("ja-JP");

const TITLE = "名古屋の結婚相談所と30代｜若年プランが30代でも使えるのは22件中4件、1年総額の中央値は男性45.2万円";
const HEADLINE = "名古屋の結婚相談所と30代：若年プランの年齢の上限、30代が申し込めるプランの1年総額、39歳以下が対象の公的支援";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "名古屋市のIBJ加盟143件の料金を集計しました。若い年代向けのプラン・割引がある22件のうち30代も使えるのは4件です。30代が申し込めるプランの1年総額、公式サイトとの照合結果、39歳以下が条件の市の支援も整理しています。",
  alternates: { canonical: "/knowledge/nagoya-30dai/" },
};

const faqs = [
  {
    q: "名古屋の結婚相談所に30代で入会すると、1年でいくらかかりますか？",
    a: "IBJの相談所検索で名古屋市に所在する143件のうち、30代が申し込めるプランを確認できた相談所を集計すると、入会時の費用・月会費12か月分・成婚料を合計した1年総額の中央値は、男性452,000円（141件）、女性440,000円（140件）でした（2026年12月25日時点のIBJ掲載額）。各相談所で入会時の費用と月会費の合計が最も低いプランを選んだ値で、お見合い料やオプション費用は含みません。",
  },
  {
    q: "30代でも使える若年向けのプランや割引はありますか？",
    a: "143件のうち、若い年代向けのプランや割引を料金欄に掲載していたのは22件で、30代も対象になるのは4件でした。ラパンブランのU39応援プラン（39歳まで）、ソレイユのレギュラープラン（30代まで）、名古屋寺婚 Markの33歳以下限定プラン、Sweet Suiteの30代限定割（初期費用10,000円引き・ライトコースは対象外）です。残る18件は20代までが対象です。",
  },
  {
    q: "30代前半と30代後半で料金は変わりますか？",
    a: "集計した範囲では、30〜33歳と34〜39歳の1年総額の中央値は同じでした。代表プランの金額が変わったのは名古屋寺婚 Markの1件で、33歳以下は495,000円、34歳以上は528,000円です。35歳を境に料金を変えている相談所は、IBJの料金欄では確認できませんでした。",
  },
  {
    q: "20代のうちに入会した場合、30歳になると料金は変わりますか？",
    a: "相談所によって扱いが異なります。婚活サロンcoccoleは、20代婚活応援プランについて「30歳の誕生月から【スタンダードプラン】料金へと自動的に変更となります」とIBJのページに記載しています。ほかの相談所の多くは30歳以降の扱いを料金欄に記載していないため、契約前にご確認ください。",
  },
  {
    q: "名古屋市の結婚新生活支援は30代も対象ですか？",
    a: "対象です。名古屋市結婚新生活支援事業は、婚姻日等における年齢が夫婦等ともに39歳以下であることが条件の一つです。助成の上限は、夫婦等ともに29歳以下の世帯が60万円、それ以外の世帯が30万円のため、どちらかが30歳以上の場合は30万円になります。ほかに令和7年の夫婦等の合計所得金額が500万円未満などの条件があり、申請受付は2027年3月31日までです（予算上限に達した場合は早期終了）。",
  },
  {
    q: "名古屋市の30代の未婚率はどのくらいですか？",
    a: "令和7年国勢調査（不詳補完値）から算出すると、名古屋市の30〜34歳は男性54.0%・女性43.0%、35〜39歳は男性41.9%・女性30.8%です。30〜39歳の未婚者は男性70,208人、女性51,286人です。",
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
  headline: HEADLINE,
  description:
    "名古屋市のIBJ加盟143件について、若い年代向けプランの年齢の上限と、30代が申し込めるプランの1年総額を集計し、公式サイトの料金と照合しています。あわせて39歳以下が条件の公的支援と、30代の未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/nagoya-30dai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "名古屋の結婚相談所と30代", item: "https://mu-su-bi-ba.com/knowledge/nagoya-30dai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 min-w-[11rem]";
const tr = "border-t border-[#E5DCCF] align-top";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const note = "text-xs text-[#2C2C2C]/55";
const dot = "text-[#A08447] shrink-0";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const lnk = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeNagoya30dai() {
  const gapMed = median(gap20);
  const natMed = median(totals);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "名古屋の結婚相談所と30代" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{HEADLINE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（IBJ加盟143件の料金は{IBJ_CHECKED}に取得。各社の公式サイト、あいち結婚サポートセンター、名古屋市のページは{CHECKED}に確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />名古屋で30代が結婚相談所を選ぶときの数値
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className={dot}>●</span><span><strong>1年の費用</strong>：30代が申し込めるプランの1年総額の中央値は、<strong>男性{yen(reps[1].med)}・女性{yen(reps[3].med)}</strong>です（名古屋市のIBJ加盟143件のうち男性141件・女性140件、入会時の費用＋月会費12か月分＋成婚料）。</span></li>
            <li className="flex gap-2"><span className={dot}>●</span><span><strong>若年プランの年齢の境目</strong>：若い年代向けのプラン・割引を掲載する22件のうち<strong>18件は20代まで</strong>で、30代も使えるのは4件です。上限は33歳が1件、39歳が2件、30代向けの割引が1件でした。</span></li>
            <li className="flex gap-2"><span className={dot}>●</span><span><strong>30代前半と後半の差</strong>：1年総額の中央値は変わりません。30代の途中で代表プランの金額が変わるのは、33歳を上限とする1件のみでした。</span></li>
            <li className="flex gap-2"><span className={dot}>●</span><span><strong>公的な支援</strong>：県の<strong>あいマリは無料</strong>で30代も登録できます。名古屋市の結婚新生活支援は<strong>夫婦ともに39歳以下が条件</strong>で、どちらかが30歳以上の場合の上限は30万円です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>若い年代向けのプランは何歳まで使えるか</h2>
          <div className={body}>
            <p>
              名古屋市のIBJ加盟143件の料金プラン（計297プラン）から、若い年代に限定したプランや割引を抜き出し、使える年齢の上限で分けました。該当したのは22件です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>使える年齢</th><th className={th}>件数</th><th className={th}>30代の利用</th><th className={th}>プランの例</th></tr></thead>
                <tbody>
                  {ageLimits.map((a) => (
                    <tr key={a.limit} className={tr}><td className={tdName}>{a.limit}</td><td className={td}>{a.n}件</td><td className={`${td} font-medium whitespace-nowrap`}>{a.use30}</td><td className={td}>{a.ex}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              22件のうち18件は29歳以下が対象で、30歳になると申し込めません。「34歳以下」「35歳以下」を上限とするプランは、143件の料金欄では確認できませんでした。若年プランの対象かどうかは、多くの相談所で30歳が境目になっています。
            </p>
            <p>
              20代までのプランがある18件のうち、30代男性が申し込める通常プランも掲載している17件で、20代向けプランとの1年総額の差を計算しました。30代の方が高くなる額は中央値{yen(gapMed)}（{yen(gap20[0])}〜{yen(gap20[gap20.length - 1])}）で、10万円以上の差がある相談所は{gap20.filter((g) => g >= 100000).length}件です。20代向けプランはお見合いの申込数などの内容が通常プランと異なる場合があるため、差額がすべて年齢によるものとは限りません。
            </p>
            <p>
              20代で入会した後の扱いも相談所によって異なります。婚活サロンcoccoleは、20代婚活応援プラン（1年総額330,000円）について、30歳の誕生月からスタンダードプラン（同452,000円）の料金に自動的に変更すると記載しています。結婚相談所プリヴェールは、公式サイトで「29歳までにご入会すれば20代応援プランを利用することが可能」と案内しています。30歳の誕生日が近い方は、入会時と誕生日のどちらの年齢で料金が決まるかをご確認ください。
            </p>
            <p className={note}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「愛知県名古屋市の結婚相談所一覧」</a>と各相談所のページ（143件・{IBJ_CHECKED}取得）、<a href={`${IBJ_SHOP}/36294/`} {...ext}>婚活サロンcoccole（IBJ）</a>（{IBJ_CHECKED}取得）、<a href={PRIMVERE_URL} {...ext}>プリヴェール「コース料金」</a>（{CHECKED}確認）。件数・差額は当サイトの集計です。金額の記載がなく「20代割プランあり」のタグだけを表示している2件（プリヴェール、キャンマリアージュ）は22件に含めていません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>30代でも使える若年プラン・割引の4件</h2>
          <div className={body}>
            <p>
              30代も対象になる4件について、公式サイトの料金ページでも金額と年齢の条件を確認しました。4件とも、入会時の費用・月会費・成婚料はIBJの掲載額と一致しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>プラン</th><th className={th}>対象年齢</th><th className={th}>入会時</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th><th className={th}>比較対象との差</th></tr></thead>
                <tbody>
                  {plans30.map((p) => {
                    const t = p.ini + p.mo * 12 + p.fee;
                    return (
                      <tr key={p.id} className={tr}>
                        <td className={tdName}><a href={p.url} {...ext}>{p.name}</a><br />{p.ward}（<a href={`${IBJ_SHOP}/${p.id}/`} {...ext}>IBJ</a>）</td>
                        <td className={tdName}>{p.plan}</td>
                        <td className={`${td} whitespace-nowrap`}>{p.age}</td>
                        <td className={`${td} whitespace-nowrap`}>{yen(p.ini)}</td>
                        <td className={`${td} whitespace-nowrap`}>{yen(p.mo)}</td>
                        <td className={`${td} whitespace-nowrap`}>{yen(p.fee)}</td>
                        <td className={`${td} font-medium whitespace-nowrap`}>{yen(t)}</td>
                        <td className={tdName}>{yen(p.base - t)}低い（{p.baseName} {yen(p.base)}）</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <ul className="space-y-2 list-disc pl-5">
              <li>ラパンブランのU39応援プランは、公式サイトではお見合い料が1回1,100円（IBJの表示は1,000円）、2年目以降は活動サポート費が年間22,000円かかります。比較対象のプレミアプランはお見合い料が無料で、申込数や面談の回数も異なります。</li>
              <li>ソレイユは入会金と成婚料が同額で、月会費だけが30代以下11,000円、40代以上15,000円に分かれています。</li>
              <li>名古屋寺婚 Markは、33歳以下の方の初期費用を33,000円割り引いています。月会費と成婚料は34歳以上と同額です。</li>
              <li>Sweet Suiteの30代限定割は初期費用10,000円引きで、ライトコースは対象外です。割引のないライトコースの1年総額は393,800円で、割引後のスタンダードコース（{yen(478400)}）より低くなります。</li>
            </ul>
            <p>
              このほか、メイユーは30代の再出発を支えるプランとして「リスタートプラン」（1年総額660,000円）を掲載していますが、年齢による割引ではないため4件には含めていません。other half名古屋のスタンダードプラン（1年総額477,400円）は、30歳以上が対象と明記されています。
            </p>
            <p className={note}>出典：<a href={LAPIN_U39_URL} {...ext}>ラパンブラン「U39応援プラン」</a>・<a href={LAPIN_PREMIUM_URL} {...ext}>「プレミアプラン」</a>、<a href={SOLEIYU_URL} {...ext}>ソレイユ「プラン」</a>、<a href={MARK_URL} {...ext}>名古屋寺婚Mark「料金プラン」</a>、<a href={SWEET_URL} {...ext}>スイートスイート「料金プラン」</a>、<a href={`${IBJ_SHOP}/58724/`} {...ext}>メイユー（IBJ）</a>、<a href={HALF_URL} {...ext}>other half名古屋「プラン・料金」</a>（いずれも{CHECKED}確認）。1年総額と差は当サイトの計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>30代が申し込めるプランの1年総額と価格帯</h2>
          <div className={body}>
            <p>
              各相談所で30代が申し込めるプランのうち、入会時の費用と月会費12か月分の合計が最も低いものを代表プランとし、成婚料を加えた1年総額を年齢・性別ごとに集計しました。33歳が上限のプランがあるため、30〜33歳と34〜39歳に分けています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢・性別</th><th className={th}>件数</th><th className={th}>中央値</th><th className={th}>30万円未満</th><th className={th}>30万円台</th><th className={th}>40万円台</th><th className={th}>50万円台</th><th className={th}>60万円以上</th></tr></thead>
                <tbody>
                  {reps.map((r) => (
                    <tr key={r.label} className={tr}><td className={`${td} min-w-[8rem]`}>{r.label}</td><td className={td}>{r.n}件</td><td className={`${td} font-medium whitespace-nowrap`}>{yen(r.med)}</td>{r.b.map((x, i) => (<td key={i} className={td}>{x}件</td>))}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              最も多い価格帯は40万円台で、男女とも半数を超えます。全体の範囲は{yen(repRange.min)}〜{yen(repRange.max)}です。30代前半と後半で分布がほとんど変わらないのは、年齢で金額が変わる相談所が、30代の範囲では名古屋寺婚 Markの1件（33歳以下495,000円、34歳以上528,000円）に限られるためです。
            </p>
            <p>
              143件のうち2件は集計から除きました。コスモスプリマリエは、IBJの掲載プランが20〜29歳・40〜60歳・再婚希望者向けに分かれており、初婚の30代が申し込めるプランの記載がありません。ただし公式サイトには、20〜50歳が対象のコネクトシッププラン（入会金11,000円・月会費8,800円・成婚料88,000円、1年総額{yen(11000 + 8800 * 12 + 88000)}）など、30代が申し込めるプランが掲載されています。男性は高校卒業以上・年収300万円以上などが条件です。Compassionは、IBJの掲載プランが45歳以上・再婚希望の方向けのみのため除いています。女性の集計では、男性専門の1件も除きました。
            </p>
            <p>
              活動期間を変えて34〜39歳の総額を計算すると、中央値は次のとおりです。月会費がかかる期間が延びるほど総額が増えるため、入会前に想定する活動期間も含めて比較することをご検討ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>成婚までの期間</th><th className={th}>男性（141件）</th><th className={th}>女性（140件）</th></tr></thead>
                <tbody>
                  {byMonths.map((b) => (<tr key={b.m} className={tr}><td className={`${td} whitespace-nowrap`}>{b.m}</td><td className={`${td} whitespace-nowrap`}>{yen(b.male)}</td><td className={`${td} whitespace-nowrap`}>{yen(b.female)}</td></tr>))}
                </tbody>
              </table>
            </div>
            <p>
              当サイトが公式料金を確認している全国24社のうち、3項目を公表している{totals.length}社の1年総額の中央値は{yen(natMed)}です。加盟連盟や選び方が名古屋市の集計とは異なるため、目安としてご覧ください。
            </p>
            <p className={note}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「愛知県名古屋市の結婚相談所一覧」</a>と各相談所のページ（143件、{IBJ_CHECKED}取得。市の件数は{CHECKED}も143件）、<a href={COSMOS_URL} {...ext}>コスモスプリマリエ「料金・プラン」</a>（{CHECKED}確認）。お見合い料・オプション・更新料は含みません。ひとり親・職業・移籍・再婚などの条件つき、お試し・短期、お見合いごとの従量制のプランは除いています。期間別の総額は24か月まで同じ料金が続くと仮定した計算です。全国{totals.length}社の値は<Link href="/knowledge/cost/" className={lnk}>結婚相談所の料金</Link>と同じデータです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>料金の低い相談所の公式サイトとの照合結果</h2>
          <div className={body}>
            <p>
              IBJの掲載額が低い相談所のうち、{CHECKED}に公式サイトの料金ページで金額を確認できた7件を掲載します。表の金額は公式サイトの値です。IBJのページには「掲載している料金情報は最新ではない可能性があります」との注記があり、実際に相違がある相談所もありました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所（公式）</th><th className={th}>プラン</th><th className={th}>入会時</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th><th className={th}>お見合い料（1回）</th><th className={th}>IBJ掲載額との比較</th></tr></thead>
                <tbody>
                  {checkedShops.map((s) => (
                    <tr key={s.id} className={tr}>
                      <td className={tdName}><a href={s.url} {...ext}>{s.name}</a><br />{s.ward}（<a href={`${IBJ_SHOP}/${s.id}/`} {...ext}>IBJ</a>）</td>
                      <td className={tdName}>{s.plan}</td>
                      <td className={`${td} whitespace-nowrap`}>{yen(s.ini)}</td>
                      <td className={`${td} whitespace-nowrap`}>{yen(s.mo)}</td>
                      <td className={`${td} whitespace-nowrap`}>{yen(s.fee)}</td>
                      <td className={`${td} font-medium whitespace-nowrap`}>{yen(s.ini + s.mo * 12 + s.fee)}</td>
                      <td className={td}>{s.omiai}</td>
                      <td className={td}>{s.res}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              良縁会オフィスは、IBJでは入会時33,000円・月会費3,000円・成婚料220,000円ですが、公式サイトでは入会時の合計121,000円・月会費5,000円・成婚料165,000円で、1年総額は公式サイトの方が57,000円高くなります。同社の入会資格は男性20〜49歳、女性20〜45歳です。
            </p>
            <p>
              ファーレン名古屋は、IBJに「オンライン限定コース」（1年総額220,000円）を掲載していますが、公式の料金一覧にはスタンダードコースとダイヤモンドコースのみが掲載されていました。公式のスタンダードコースは初期費用に初回の月会費を含むため、初年度の実際の支払額は表の計算より10,000円少なくなる可能性があります。Wedding Leadは、お気軽プランを「20代から30代前半の方向け」、レギュラープラン（1年総額{yen(33000 + 12100 * 12 + 165000)}・お見合い料無料）を「30代、40代の方向け」と案内しています。
            </p>
            <p>
              月会費が低いプランには、お見合いのたびに料金がかかるものがあります。たとえばjyujyuのカジュアルプランで月1回、年12回お見合いをすると、お見合い料は{yen(11000 * 12)}となり、1年総額は{yen(66000 + 3300 * 12 + 220000 + 11000 * 12)}になります（すべて自己負担の対象になった場合の計算）。お見合いの回数の見込みを含めた比較が必要です。
            </p>
            <p className={note}>出典：表中の各社公式サイトとIBJの各ページ（いずれも{CHECKED}確認）。Will・Partnerの料金は公式サイトの料金表の画像によります。1年総額は「入会時＋月会費×12＋成婚料」で当サイトが計算しました。掲載順はIBJ掲載額や評価の順位を示すものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>30代が利用できる愛知県・名古屋市の結婚支援</h2>
          <div className={body}>
            <p>
              公的な支援には39歳を上限とするものが多く、30代のうちに利用できる制度と、30代後半で対象から外れるイベントがあります。{CHECKED}時点の受付状況は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・主催</th><th className={th}>年齢・住所などの条件</th><th className={th}>費用</th><th className={th}>受付の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={tdName}><a href={AM_TOP_URL} {...ext}>あいち結婚サポートセンター（あいマリ）</a><br />愛知県</td><td className={td}>18歳から概ね49歳までの独身で、県内在住・在勤・在学または県内へ移住の意思がある方</td><td className={td}>入会金・月会費・紹介料・成婚料なし</td><td className={td}>受付中。12月29日〜1月3日は休所、オンライン入会面談は1月7日に再開</td></tr>
                  <tr className={tr}><td className={tdName}><a href={NC_SHINSEIKATSU_URL} {...ext}>名古屋市結婚新生活支援事業</a><br />名古屋市</td><td className={td}>婚姻日等に夫婦等ともに39歳以下、令和7年の合計所得500万円未満、2026年1月1日〜2027年3月31日の婚姻など</td><td className={td}>助成上限30万円（夫婦等ともに29歳以下は60万円）</td><td className={td}>2027年3月31日まで受付（予算上限に達した場合は終了）</td></tr>
                  <tr className={tr}><td className={tdName}><a href={NC_DAIKIBO_URL} {...ext}>名古屋de大規模婚活2026</a><br />名古屋市</td><td className={td}>20歳以上39歳以下の独身で、市内在住・在勤・在学の方</td><td className={td}>500円</td><td className={td}>申込終了（2027年1月11日開催分の期限は12月14日）</td></tr>
                  <tr className={tr}><td className={tdName}><a href={AM_ICHIKON2_URL} {...ext}>いち婚 第2弾</a><br />一宮市</td><td className={td}>23〜35歳の独身の方。男性は一宮市内に在住・在勤・在学</td><td className={td}>男性2,500円・女性1,500円</td><td className={td}>2027年1月16日開催、締切1月3日</td></tr>
                  <tr className={tr}><td className={tdName}><a href={AM_TSUSHIMA_URL} {...ext}>バレンタイン婚活パーティー</a><br />津島市</td><td className={td}>25〜39歳の独身で、愛知・岐阜・三重に在住または在勤の方</td><td className={td}>男性2,500円・女性500円</td><td className={td}>2027年2月7日開催、締切1月24日</td></tr>
                  <tr className={tr}><td className={tdName}><a href={AM_ICHIKON3_URL} {...ext}>いち婚 第3弾</a><br />一宮市</td><td className={td}>28〜39歳の独身の方。男性は一宮市内に在住・在勤・在学</td><td className={td}>男性3,600円・女性2,000円</td><td className={td}>2027年2月13日開催、締切1月31日</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              名古屋市在住の30代が2027年1月以降に参加できる可能性があるイベントは、男性の場合、住所・勤務先の条件から津島市のバレンタイン婚活パーティーが中心です。一宮市の「いち婚」は、女性には居住地の条件がなく、第2弾は35歳まで、第3弾は39歳までが対象です。いずれも応募者多数の場合は抽選で、津島市のパーティーは半数を市内在住・在勤の方が優先されます。
            </p>
            <p>
              あいマリは、2026年12月1日から2027年3月31日までのキャンペーン期間中、条件検索でお見合いを申し込める人数を月4名から月6名に拡大しています。対象は登録済みの方と、2027年1月31日までに入会を申し込んだ方です。入会面談の名古屋市内での出張登録会は、1月16日と2月21日に<a href={AM_NAGOYA_URL} {...ext}>橘コミュニティセンター</a>で予定されています。登録の手順は<Link href="/knowledge/okazaki/" className={lnk}>岡崎市の婚活</Link>のページで説明しています。
            </p>
            <p>
              結婚新生活支援事業は、入会時の年齢ではなく婚姻日等の年齢で判定されます。39歳で相談所に入会し、40歳になってから結婚した場合は対象になりません。令和9年度の実施の有無と条件は、{CHECKED}時点で名古屋市の公式サイトでは確認できませんでした。
            </p>
            <p className={note}>出典：あいち結婚サポートセンター<a href={AM_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={AM_NENMATSU_URL} {...ext}>「年末年始：休所日・開所日のお知らせ」</a>・<a href={AM_WINTER_URL} {...ext}>「あいマリWINTERマッチングキャンペーン」</a>・<a href={AM_EVENT_URL} {...ext}>「イベント情報」</a>と各イベントのページ、名古屋市<a href={NC_ANNAI_URL} {...ext}>「出会いや結婚を希望される方・新婚世帯等の方へのご案内」（2026年12月4日更新）</a>・<a href={NC_DAIKIBO_URL} {...ext}>「名古屋de大規模婚活2026」（2026年11月13日更新）</a>・<a href={NC_SHINSEIKATSU_URL} {...ext}>「名古屋市結婚新生活支援事業」（2026年4月1日更新）</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>名古屋市の30代の未婚率と未婚者数</h2>
          <div className={body}>
            <p>
              令和7年国勢調査の不詳補完値をもとに、30代前半と後半の未婚率を算出しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>名古屋市の未婚率 男性・女性</th><th className={th}>名古屋市の未婚者数 男性・女性</th><th className={th}>愛知県 男性・女性</th><th className={th}>全国 男性・女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={`${td} whitespace-nowrap`}>{c.age}</td><td className={`${td} font-medium`}>{c.nM.toFixed(1)}%・{c.nF.toFixed(1)}%</td><td className={td}>{num(c.uM)}人・{num(c.uF)}人</td><td className={td}>{c.aM}%・{c.aF}%</td><td className={td}>{c.jM}%・{c.jF}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              30〜39歳の未婚者は男性{num(census[0].uM + census[1].uM)}人、女性{num(census[0].uF + census[1].uF)}人で、男性は女性の約{((census[0].uM + census[1].uM) / (census[0].uF + census[1].uF)).toFixed(2)}倍です。30代前半では男性の半数以上が未婚で、女性の未婚率（43.0%）は愛知県全体（36.3%）を6.7ポイント上回ります。
            </p>
            <p>
              市内16区のうち、30〜34歳の男性の未婚率が高い3区と低い3区は次のとおりです。中区は男女とも市内で最も高く、緑区は男女とも最も低い値でした。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区</th><th className={th}>30〜34歳の未婚率 男性・女性</th><th className={th}>35〜39歳の未婚率 男性・女性</th><th className={th}>30〜39歳の未婚者 男性・女性</th></tr></thead>
                <tbody>
                  {wards.map((w) => (
                    <tr key={w.w} className={tr}><td className={`${td} whitespace-nowrap`}>{w.w}</td><td className={td}>{w.m1.toFixed(1)}%・{w.f1.toFixed(1)}%</td><td className={td}>{w.m2.toFixed(1)}%・{w.f2.toFixed(1)}%</td><td className={td}>{num(w.uM)}人・{num(w.uF)}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              人数では、30代の未婚男性は中川区（7,039人）、未婚女性は中区（5,018人）が市内で最も多くなっています。相談所の検索システムでは市外や県外の会員も対象になるため、区の人数はお相手の数を示すものではありません。30歳を過ぎてから結婚する人の割合は<Link href="/knowledge/30sai/" className={lnk}>30歳で結婚できないと感じたら</Link>で扱っています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和7年国勢調査 人口等基本集計（不詳補完値）」第4-3表（e-Stat）</a>（{IBJ_CHECKED}取得）。国籍総数の値を使用し、未婚率（未婚者数÷人口）・合計・倍率は当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>30代が無料相談で確認する項目</h2>
          <div className={body}>
            <p>今回の集計で相談所ごとの差が見られた項目をもとに、入会前に確認する内容を整理しました。</p>
            <ul className="space-y-2 list-disc pl-5">
              <li>若年プランや割引の対象年齢と、入会後に上限の年齢を超えた場合の料金（33歳・39歳の方は特に確認が必要です）</li>
              <li>IBJの掲載額と公式サイトの料金が異なる場合に、契約時に適用される金額</li>
              <li>お見合い料の有無と、2年目以降にかかる費用（ラパンブランのように活動サポート費が加わる例があります）</li>
              <li>20代向けプランや低価格のプランと、通常プランとの間で、申込数・面談の回数に違いがあるか</li>
            </ul>
            <p>
              全国の相談所を料金や特徴で比較する場合は<Link href="/compare/30s/" className={lnk}>30代向けの相談所比較</Link>、相談所以外の方法も含めて検討する場合は<Link href="/knowledge/30s-deai/" className={lnk}>30代の出会いの場の比較</Link>をご覧ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>確認できなかった情報</h2>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed list-disc pl-5">
            <li>143件すべての公式サイトの料金（公式サイトと照合したのは、本ページに出典を掲載した相談所のみです）</li>
            <li>MUSUBU Marriageとプリヴェールの公式料金（公式の料金ページの本文からは金額を読み取れず、照合していません）</li>
            <li>名古屋市の相談所の30代の会員数、30代の成婚率</li>
            <li>IBJに加盟していない名古屋市内の相談所の料金と年齢条件</li>
            <li>名古屋市の令和9年度の婚活イベントと結婚新生活支援事業の予定</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/nagoya-40dai/" className={pill}>名古屋の結婚相談所と40代</Link>
            <Link href="/area/nagoya/" className={pill}>名古屋・愛知の結婚相談所</Link>
            <Link href="/compare/30s/" className={pill}>30代向けの相談所比較</Link>
            <Link href="/knowledge/30sai/" className={pill}>30歳の未婚率と結婚</Link>
            <Link href="/knowledge/30s-deai/" className={pill}>30代の出会いの場</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>結婚相談所の入会年齢</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/tokai/" className={pill}>東海の婚活</Link>
            <Link href="/knowledge/ichinomiya/" className={pill}>一宮市の婚活支援</Link>
            <Link href="/knowledge/fukuoka-20dai/" className={pill}>福岡の20代の婚活</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>よくある質問</h2>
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

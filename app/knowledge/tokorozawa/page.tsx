import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-20 確認）。
// ・IBJ 加盟相談所：IBJ「埼玉県所沢市のおすすめ結婚相談所一覧」https://www.ibjapan.com/area/saitama/tokorozawa/（相談所数6件）と
//   各相談所ページ https://www.ibjapan.com/area/saitama/<加盟番号>/ の料金プラン（6件・15プラン）。
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（成婚料込み。お見合い料・オプション・更新料は含まない。兄弟ページ koshigaya・fujisawa・nerima と同じ定義）。
//   各相談所の代表値は「プラン名に年代などの条件が書かれていないプラン」のうち1年総額が最も低いもの
//   （条件語：20代・30代・U29・29歳・39歳・Under33・33歳・シングル・限定。ハートフルブライドの「Under33 PLAN」が該当）。
//   中央値は6件の3番目と4番目の平均（418,000 + 418,000）÷ 2 = 418,000円。
//   元の行：ibj_plans.csv（全15プラン）・ibj_shop_summary.csv（代表値）。scripts/ibjplans.py・agg.py
// ・お見合い料の損益分岐：中央値418,000円との差 ÷ お見合い料（エスポワール所沢 (418,000−380,600)÷3,500＝10.7回、tocotto (418,000−389,400)÷5,000＝5.72回）
// ・公式サイトとの照合（2026-12-20）：BUDDY BRIDAL（buddy-bridal.tokyo/plan/）・ティアラマリッジコンサルティング（tiara-consulting.jp/plan）・
//   tocotto（tocotto.com/service-price、headless）・ハートフルブライド（h-bride.com/service/plan）・エスポワール所沢（espoir-tokorozawa.com、headless）・
//   サンゼンオーク マリッジ クラブ（sanzenoakmarriageclub.com/fee/）。ティアラのライトプランは公式の成婚料121,000円がIBJ掲載の264,000円と不一致。
// ・SAITAMA出会いサポートセンター（恋たま）：トップ（成婚退会773・お見合い47,791・交際18,294、お知らせ一覧）・入会金・条件・よくあるご質問・
//   センターへのアクセス・運営協議会 会員一覧（市町村会員の地図 map.jpg で所沢市が会員表示）・お知らせ（2026.12.01 2027年1月出張登録会、2026.12.17 定員間近、2026.04.23 20代キャンペーン）
// ・埼玉県「若者の出会い交流イベント」（2026年12月15日掲載）：令和8年度第1回は所沢市の角川武蔵野ミュージアムで2026年9月13日に実施
// ・埼玉県「令和8年度地域少子化対策重点推進交付金活用事業」（2026年6月16日掲載）・「令和7年度…」（2026年4月1日掲載）：所沢市の掲載なし
// ・所沢市「結婚・離婚」（かんたんあれこれ検索、2022年12月19日更新）・「補助・給付・貸付」（2025年9月24日更新）：結婚支援・新婚世帯向け補助の掲載なし
// ・婚姻件数・離婚件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（11埼玉県）e-Stat 各年CSV（fileKind=1）
//   2019=000031981467 / 2020=000032118490 / 2021=000032235731 / 2022=000040101484 / 2023=000040207077 / 2024=000040320339 / 2025=000040503603
//   元の行：vital_rows.csv。増減率・割合・順位（県内40市）は当サイト算出。
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出（census_rows.csv・census_calc.csv）
// ・民間24社の1年総額：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const IBJ_CITY_URL = "https://www.ibjapan.com/area/saitama/tokorozawa/";
const ibjShopUrl = (id: string) => `https://www.ibjapan.com/area/saitama/${id}/`;
const KOITAMA_URL = "https://koitama.jp/";
const KOITAMA_TERM_URL = "https://koitama.jp/term/";
const KOITAMA_FAQ_URL = "https://koitama.jp/faq/";
const KOITAMA_ACCESS_URL = "https://koitama.jp/access/";
const KOITAMA_MEMBER_URL = "https://koitama.jp/member/";
const KOITAMA_JAN_URL =
  "https://koitama.jp/topics/2027%e5%b9%b41%e6%9c%88%e5%87%ba%e5%bc%b5%e7%99%bb%e9%8c%b2%e4%bc%9a%e3%82%92%e9%96%8b%e5%82%ac%e3%81%97%e3%81%be%e3%81%99/";
const KOITAMA_FULL_URL =
  "https://koitama.jp/topics/%e3%80%90%e5%8b%9f%e9%9b%86%e5%ae%9a%e5%93%a1%e9%96%93%e8%bf%91%e3%80%9120%e4%bb%a3%e9%99%90%e5%ae%9a%ef%bc%81%e5%88%a9%e7%94%a8%e7%99%bb%e9%8c%b2%e6%96%99%e7%84%a1%e6%96%99%e3%82%ad%e3%83%a3%e3%83%b3/";
const KOITAMA_CAMPAIGN_URL =
  "https://koitama.jp/topics/20%e4%bb%a3%e9%99%90%e5%ae%9a-%e5%88%a9%e7%94%a8%e7%99%bb%e9%8c%b2%e6%96%99%e7%84%a1%e6%96%99%e3%82%ad%e3%83%a3%e3%83%b3%e3%83%9a%e3%83%bc%e3%83%b3/";
const PREF_EVENT_URL = "https://www.pref.saitama.lg.jp/a0607/kekkon/wakamononodeaikouryuu.html";
const PREF_R8_URL = "https://www.pref.saitama.lg.jp/a0607/kekkon/r8koufukin.html";
const PREF_R7_URL = "https://www.pref.saitama.lg.jp/a0607/kekkon/koufukin.html";
const CITY_KONIN_URL = "https://www.city.tokorozawa.saitama.jp/aboutweb/kantanarekore/koninkanke.html";
const CITY_HOJYO_URL = "https://www.city.tokorozawa.saitama.jp/aboutweb/kantanarekore/hojyo.html";
const TIARA_PLAN_URL = "https://www.tiara-consulting.jp/plan";
const TOCOTTO_PLAN_URL = "https://tocotto.com/service-price";
const ESPOIR_URL = "https://www.espoir-tokorozawa.com/";
const HBRIDE_PLAN_URL = "https://h-bride.com/service/plan";
const BUDDY_PLAN_URL = "https://buddy-bridal.tokyo/plan/";
const SANZEN_FEE_URL = "https://sanzenoakmarriageclub.com/fee/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503603";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981467";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJ掲載の所沢市内6件。各相談所の代表プラン（上記の規則）。omiai は IBJ 掲載のお見合い料（"" は掲載なし）
const shops = [
  { id: "44550", name: "エスポワール所沢", area: "所沢駅 徒歩5分", plan: "エメラルドコース", ini: 55000, mo: 8800, se: 220000, omiai: "3,500円" },
  { id: "88084", name: "婚活サロンtocotto", area: "新所沢駅 徒歩4分", plan: "シンプルプラン", ini: 77000, mo: 7700, se: 220000, omiai: "5,000円" },
  { id: "34059", name: "あなたの結婚相談所 BUDDY BRIDAL", area: "所沢駅 徒歩1分", plan: "バディブラサポート", ini: 55000, mo: 11000, se: 231000, omiai: "0円" },
  { id: "92897", name: "ティアラマリッジコンサルティング", area: "東所沢和田付近", plan: "スタンダードプラン", ini: 55000, mo: 11000, se: 231000, omiai: "0円" },
  { id: "85114", name: "サンゼンオーク マリッジ クラブ", area: "小手指駅 徒歩5分", plan: "ベーシックプラン", ini: 70000, mo: 11000, se: 220000, omiai: "0円" },
  { id: "14655", name: "ハートフルブライド", area: "所沢駅 徒歩8分", plan: "スタンダードプラン", ini: 88000, mo: 11000, se: 220000, omiai: "" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（11埼玉県）
const trend = [
  { year: 2019, city: 1575, divorce: 561, sayama: 586, iruma: 506, niiza: 647, pref: 33671 },
  { year: 2020, city: 1330, divorce: 478, sayama: 514, iruma: 466, niiza: 571, pref: 29260 },
  { year: 2021, city: 1274, divorce: 499, sayama: 563, iruma: 424, niiza: 554, pref: 28345 },
  { year: 2022, city: 1327, divorce: 453, sayama: 501, iruma: 414, niiza: 582, pref: 28823 },
  { year: 2023, city: 1278, divorce: 513, sayama: 495, iruma: 403, niiza: 533, pref: 27531 },
  { year: 2024, city: 1277, divorce: 482, sayama: 460, iruma: 388, niiza: 592, pref: 28250 },
  { year: 2025, city: 1267, divorce: 495, sayama: 452, iruma: 367, niiza: 615, pref: 28316 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は所沢市の未婚者数、率は配偶関係不詳を除いて算出（市／県／全国）
const census = [
  { age: "20〜24歳", cM: 6985, cF: 7197, rM: "96.9%", rF: "95.3%", kM: "96.0%", kF: "93.2%", jM: "95.2%", jF: "92.3%" },
  { age: "25〜29歳", cM: 4941, cF: 4894, rM: "76.8%", rF: "69.5%", kM: "74.4%", kF: "64.0%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 3734, cF: 2844, rM: "51.3%", rF: "39.8%", kM: "49.1%", kF: "35.3%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 3214, cF: 2234, rM: "38.5%", rF: "26.8%", kM: "36.2%", kF: "23.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 3180, cF: 2097, rM: "32.5%", rF: "21.5%", kM: "31.3%", kF: "18.8%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 3610, cF: 2333, rM: "30.6%", rF: "19.7%", kM: "30.0%", kF: "17.4%", jM: "27.2%", jF: "17.6%" },
];

export const metadata: Metadata = {
  title: "所沢の婚活｜市内の結婚相談所6件の1年総額は中央値418,000円、お見合い料と恋たまの登録料",
  description:
    "所沢市内のIBJ加盟相談所6件の公表料金から成婚料込みの1年総額を計算し、中央値418,000円を算出しました。お見合い料がかかるプランの損益分岐、恋たまの所沢市民向け登録料と市内の出張登録会、婚姻件数と未婚率を掲載しています。",
  alternates: { canonical: "/knowledge/tokorozawa/" },
};

const faqs = [
  {
    q: "所沢市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJ公式サイトに掲載されている所沢市内の加盟相談所6件について、年代などの条件がないプランのうち最も安いものの1年総額（入会時初期費用＋月会費12か月分＋成婚料）を当サイトで計算したところ、中央値は418,000円、範囲は380,600円〜440,000円でした。当サイトが料金を確認した全国24社の中央値399,200円を下回ったのは6件中2件で、2件ともお見合い1回ごとにお見合い料がかかるプランです（2026年12月20日確認）。",
  },
  {
    q: "お見合い料がかかるプランと、かからないプランのどちらが安くなりますか？",
    a: "お見合いの回数によって変わります。当サイトの計算では、エスポワール所沢のエメラルドコース（お見合い料3,500円）は1年で11回、婚活サロンtocottoのシンプルプラン（同5,000円）は1年で6回お見合いをすると、お見合い料を含めた総額が市内6件の中央値418,000円（お見合い料0円のプランと同水準）を上回ります。お見合いを多く組む予定の方は、お見合い料を含めて比較することをおすすめします。",
  },
  {
    q: "所沢市在住だと恋たまの登録料は安くなりますか？",
    a: "恋たま（SAITAMA出会いサポートセンター）の利用登録料は2年間で一般16,000円、お住まいの市町村やお勤め先が運営協議会の会員の場合は11,000円です。恋たまの「運営協議会 会員一覧」の地図では所沢市が市町村会員として表示されているため、所沢市にお住まいの方は11,000円の対象になると考えられます。正確な適用は登録の際にご確認ください。2027年1月24日（日）には、所沢市男女共同参画推進センターふらっとで出張登録会が予定されています。",
  },
  {
    q: "所沢市が主催する婚活イベントや、新婚世帯向けの補助はありますか？",
    a: "2026年12月20日時点で、所沢市の公式サイトの「結婚・離婚」「補助・給付・貸付」の分類に、市主催の婚活イベントや結婚新生活支援事業の掲載は確認できませんでした。埼玉県の交付金活用事業の一覧（令和7年度・令和8年度）にも所沢市は掲載されていません。なお、埼玉県の「若者の出会い交流イベント」の令和8年度第1回は、2026年9月13日に所沢市の角川武蔵野ミュージアムで開かれています。",
  },
  {
    q: "所沢市の婚姻件数は減っていますか？",
    a: "人口動態統計によると、所沢市の婚姻件数は2019年の1,575件から2025年の1,267件へ約19.6%減りました。埼玉県全体の減少率（約15.9%）より大きい一方、2021年以降は1,267件〜1,327件の範囲で推移しています。2025年の件数は県内40市のうち5番目です。",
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
  headline: "所沢市の婚活の場と費用：市内の結婚相談所6件の料金とお見合い料、恋たまの市民料金と出張登録会、婚姻件数と未婚率",
  description:
    "所沢市内のIBJ加盟相談所6件の料金の集計とお見合い料の損益分岐、SAITAMA出会いサポートセンター（恋たま）の所沢市民向け登録料と市内の出張登録会、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/tokorozawa/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "所沢市の婚活", item: "https://mu-su-bi-ba.com/knowledge/tokorozawa/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const table = "w-full min-w-[560px] text-sm border border-[#E5DCCF]";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const num = (n: number) => n.toLocaleString("ja-JP");
const total = (s: { ini: number; mo: number; se: number }) => s.ini + s.mo * 12 + s.se;
const rate = (a: number, b: number) => (((b - a) / a) * 100).toFixed(1);

// お見合い料がかかる2プランの年間お見合い回数別の総額（1年総額＋お見合い料×回数）
const omiaiCases = [
  { name: "エスポワール所沢 エメラルドコース", base: 380600, fee: 3500 },
  { name: "婚活サロンtocotto シンプルプラン", base: 389400, fee: 5000 },
];
const omiaiCounts = [0, 6, 12, 24];

export default function KnowledgeTokorozawa() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const mid = totals.length / 2;
  const median = totals.length % 2 === 0 ? (totals[mid - 1] + totals[mid]) / 2 : totals[Math.floor(mid)];
  const below = totals.filter((t) => t < 399200).length;
  const first = trend[0];
  const last = trend[trend.length - 1];
  const young = census.slice(1, 4);
  const sumM = young.reduce((s, c) => s + c.cM, 0);
  const sumF = young.reduce((s, c) => s + c.cF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "所沢市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          所沢市の婚活の場と費用：市内の結婚相談所6件の料金とお見合い料、恋たまの市民料金と出張登録会、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月20日（料金・イベント・制度の有無は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />所沢市の婚活は、市内の民間相談所6件と県の恋たまが主な選択肢です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ公式サイトに掲載されている所沢市内の加盟相談所は<strong>6件</strong>です。公表料金から成婚料込みの1年総額を計算すると、<strong>中央値は418,000円</strong>（380,600円〜440,000円）でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>全国24社の中央値399,200円を下回る2件は、どちらも<strong>お見合い1回ごとに3,500〜5,000円</strong>がかかるプランです。年6〜11回のお見合いで、お見合い料0円のプランと総額が逆転します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>埼玉県の公的な結婚支援センター<strong>「恋たま」</strong>は、所沢市が市町村会員のため<strong>利用登録料11,000円（2年間・一般16,000円）</strong>です。<strong>2027年1月24日に市内で出張登録会</strong>が予定されており、2026年12月20日時点で事業停止のお知らせはありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市主催の婚活イベントと新婚世帯向けの補助は、市の公式サイトで確認できませんでした。所沢市の婚姻件数は2025年に1,267件で、2019年から約19.6%減っています。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>所沢市にお住まいの方が利用できる婚活の場</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場</th><th className={th}>費用</th><th className={th}>対象</th><th className={th}>2026年12月20日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={IBJ_CITY_URL} {...ext}>市内のIBJ加盟相談所</a><br />（民間・6件）</td><td className={td}>1年総額の中央値 418,000円（380,600円〜440,000円）</td><td className={td}>各相談所の入会条件による</td><td className={td}>所沢駅周辺3件・新所沢駅1件・小手指駅1件・東所沢付近1件</td></tr>
                  <tr className={tr}><td className={td}><a href={KOITAMA_URL} {...ext}>SAITAMA出会いサポートセンター（恋たま）</a><br />（埼玉県の公的な結婚支援センター）</td><td className={td}>利用登録料 11,000円（2年間・所沢市が市町村会員のため）。月会費・紹介料・成婚料なし</td><td className={td}>20歳以上の独身で、県内に在住・在勤または移住を考えている方</td><td className={td}>受付中。2027年1月24日に所沢市内で出張登録会</td></tr>
                  <tr className={tr}><td className={td}><a href={PREF_EVENT_URL} {...ext}>埼玉県 若者の出会い交流イベント</a></td><td className={td}>県のページに参加費の記載なし</td><td className={td}>県内に在住・在勤・移住を考えている20〜35歳の未婚の方（恋たま登録者は対象外）</td><td className={td}>所沢市での第1回（2026年9月13日）は実施済み。第3回（2027年1月23日・大宮）を先着順で募集中</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所<br />（当サイト実査24社）</td><td className={td}>1年総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                  <tr className={tr}><td className={td}>市の婚活事業・新婚世帯向け補助</td><td className={td}>—</td><td className={td}>—</td><td className={td}>市の公式サイト・県の交付金活用事業の一覧（令和7・8年度）で確認できませんでした</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも2026年12月20日確認）。市内6件と24社の総額は、1年で成婚退会した場合の当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市内の結婚相談所6件の料金を集計しました</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで所沢市の加盟相談所を調べたところ、2026年12月20日時点で{shops.length}件が掲載されていました。各相談所のページに掲載された料金プラン（計15プラン）から、1年間活動して成婚した場合の総額を「入会時初期費用＋月会費×12か月＋成婚料」で計算しています。相談所ごとに、プラン名に年代などの条件が書かれていないプランのうち、総額が最も低いものを代表値としました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>所在地の目安</th><th className={th}>プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={td}><a href={ibjShopUrl(s.id)} {...ext}>{s.name}</a></td><td className={td}>{s.area}</td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{s.omiai || "IBJに掲載なし"}</td><td className={td}>{num(total(s))}円</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>※ハートフルブライドは、IBJに33歳までの方向けの「Under33 PLAN」（1年総額359,600円）も掲載していますが、年齢の条件があるため代表値から除いています。同社の公式サイトには「当社ではお見合い毎の費用は頂いておりません」と記載されています。</p>
            <p>
              6件の1年総額の中央値は{num(median)}円で、当サイトが料金を確認した全国24社の中央値399,200円より18,800円高い水準です。399,200円を下回る相談所は6件中{below}件でした。項目別の中央値は初期費用62,500円、月会費11,000円、成婚料220,000円です。月会費は6件中4件が11,000円、成婚料は4件が220,000円、2件が231,000円で、市内の相談所の料金は比較的近い範囲に集まっています。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">お見合い料がかかるプランは、回数によって総額が逆転します</h3>
            <p>
              1年総額が最も低いエスポワール所沢（380,600円）と婚活サロンtocotto（389,400円）は、月会費を抑える代わりに、お見合い1回ごとにお見合い料がかかります。年間のお見合い回数ごとの総額を当サイトで計算すると、次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>プラン（お見合い料）</th>{omiaiCounts.map((n) => <th key={n} className={th}>年{n}回</th>)}</tr></thead>
                <tbody>
                  {omiaiCases.map((c) => (
                    <tr key={c.name} className={tr}><td className={td}>{c.name}（{num(c.fee)}円）</td>{omiaiCounts.map((n) => <td key={n} className={td}>{num(c.base + c.fee * n)}円</td>)}</tr>
                  ))}
                  <tr className={tr}><td className={td}>参考：お見合い料0円のBUDDY BRIDAL・ティアラ（スタンダード）</td>{omiaiCounts.map((n) => <td key={n} className={td}>418,000円</td>)}</tr>
                </tbody>
              </table>
            </div>
            <p>
              エスポワール所沢は年11回、tocottoは年6回のお見合いで、お見合い料0円のプラン（418,000円）を上回ります。お見合いを月1回以上組む見込みの方は、お見合い料を含めた総額で比較することをおすすめします。なお、tocottoの公式サイトでは、お見合い料が無料のスタンダードプラン（1年総額455,400円）を「34歳以下で自分のペースで進めたい方のためのコース」と案内しています。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">公式サイトとの照合</h3>
            <p>
              6件すべての公式サイトの料金表を開いて照合しました。BUDDY BRIDAL、ハートフルブライド、エスポワール所沢、サンゼンオーク マリッジ クラブ、tocottoの代表プランは、IBJの掲載と同じ金額でした。ティアラマリッジコンサルティングは、スタンダードプランとプレミアムプランは一致した一方、ライトプランの成婚料が公式サイトでは121,000円、IBJでは264,000円と異なっていました。公式サイトの金額で計算するとライトプランの1年総額は276,100円になります。当サイトではIBJの掲載で集計をそろえており、代表値のスタンダードプランは両方で一致しています。
            </p>
            <p>
              また、tocottoの公式サイトには、公式LINEの友だち追加で入会金・登録料を無料とする期間限定の案内が掲載されています。適用条件と期間は公式サイトでご確認ください。成婚の扱いも相談所ごとに異なり、エスポワール所沢の料金表では、婚約などのほか、交際期間が6か月を経過した場合なども成婚とみなすと定めています。成婚料の発生条件は、契約前に各相談所の規約で確認することをおすすめします。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「埼玉県所沢市のおすすめ結婚相談所一覧」</a>と各相談所ページ（表内のリンク）、各相談所の公式料金ページ（<a href={BUDDY_PLAN_URL} {...ext}>BUDDY BRIDAL</a>・<a href={TIARA_PLAN_URL} {...ext}>ティアラ</a>・<a href={TOCOTTO_PLAN_URL} {...ext}>tocotto</a>・<a href={HBRIDE_PLAN_URL} {...ext}>ハートフルブライド</a>・<a href={ESPOIR_URL} {...ext}>エスポワール所沢</a>・<a href={SANZEN_FEE_URL} {...ext}>サンゼンオーク</a>）（いずれも2026年12月20日確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。IBJの掲載ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。1年総額にはお見合い料・オプション費用・更新料を含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>恋たまを所沢市から利用する場合の費用と登録の方法</h2>
          <div className={body}>
            <p>
              SAITAMA出会いサポートセンター（恋たま）は、2018年10月に開設された埼玉県の公的な結婚支援センターです。公式サイトのトップページでは、開設からの実績を成婚退会773組、お見合い47,791組、交際18,294組と掲載しています（2026年12月20日確認）。費用は2年間の利用登録料だけで、月会費・紹介料・成婚料はかかりません（有料のイベントやセミナーは別途）。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（2026年12月20日時点）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>利用登録料（2年間・税込）</td><td className={td}>市町村や勤務先企業等が会員の方 11,000円／一般 16,000円。所沢市は会員一覧の地図で市町村会員として表示</td></tr>
                  <tr className={tr}><td className={td}>所沢市内の出張登録会</td><td className={td}>2027年1月24日（日）所沢市男女共同参画推進センターふらっと（予約は恋たまの予約フォーム）</td></tr>
                  <tr className={tr}><td className={td}>常設のセンター</td><td className={td}>さいたま（JR大宮駅徒歩10分、木・土）・本庄（水・日）・坂戸（東武東上線北坂戸駅徒歩1分、土・日）の3か所。所沢市内にはありません</td></tr>
                  <tr className={tr}><td className={td}>20代の無料キャンペーン</td><td className={td}>登録時点で20〜29歳の方は無料（登録期間 2027年1月31日まで、予算上限で終了）。2026年12月17日に「募集定員にまもなく達する見込み」と告知</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              常設のセンターは所沢市から離れているため、本人確認の面談は、WEB面談か出張登録会を選ぶ方法があります。1月24日の出張登録会は、2027年1月に県内7か所で予定されている出張登録会の1つです。20代の無料キャンペーンは面談後に会員番号が発番された方から順に対象が確定するため、面談日までに定員に達する場合があると恋たまは案内しています。恋たまの公式サイトのお知らせ一覧には、2026年12月20日時点で受付や事業の停止に関するお知らせはありません。
            </p>
            <p className={src}>出典：恋たま<a href={KOITAMA_URL} {...ext}>トップページ</a>・<a href={KOITAMA_TERM_URL} {...ext}>「入会金・条件」</a>・<a href={KOITAMA_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={KOITAMA_ACCESS_URL} {...ext}>「センターへのアクセス」</a>・<a href={KOITAMA_MEMBER_URL} {...ext}>「運営協議会 会員一覧」</a>・<a href={KOITAMA_JAN_URL} {...ext}>「2027年1月出張登録会を開催します」（2026年12月1日）</a>・<a href={KOITAMA_CAMPAIGN_URL} {...ext}>「20代限定!! 利用登録料無料キャンペーン」（2026年4月23日）</a>・<a href={KOITAMA_FULL_URL} {...ext}>「【募集定員間近】20代限定！利用登録料無料キャンペーン」（2026年12月17日）</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>所沢市で開かれた県の出会いイベントと、市の結婚支援の状況</h2>
          <div className={body}>
            <p>
              埼玉県は、県内の地域資源を使った「若者の出会い交流イベント」を開いています。令和8年度の第1回は、2026年9月13日に所沢市の角川武蔵野ミュージアムを会場に、グループで謎解きに挑戦する形式で実施されました（募集は終了）。対象は県内に在住・在勤または移住を考えている20〜35歳の未婚の方で、定員は各回40人（男女各20人）、恋たまの登録者は対象外です。2026年12月20日時点では、第3回（2027年1月23日、大宮ラクーンよしもと劇場）の参加者を先着順で募集しています。
            </p>
            <p>
              所沢市の公式サイトでは、「結婚・離婚」の分類に婚姻届などの戸籍の手続きが、「補助・給付・貸付」の分類に住宅関係の制度などが掲載されていますが、市主催の婚活イベントや結婚新生活支援事業（新婚世帯の住居費などの補助）は確認できませんでした。埼玉県が掲載している地域少子化対策重点推進交付金の活用事業の一覧（令和7年度・令和8年度）にも所沢市は含まれていません。県の一覧には「下記以外の市町村でも、事業を行っている場合があります」との注記があるため、新居の契約前に市の窓口でもご確認ください。
            </p>
            <p className={src}>出典：<a href={PREF_EVENT_URL} {...ext}>埼玉県「若者の出会い交流イベント」（2026年12月15日掲載）</a>、埼玉県「地域少子化対策重点推進交付金活用事業」（<a href={PREF_R7_URL} {...ext}>令和7年度</a>・<a href={PREF_R8_URL} {...ext}>令和8年度</a>）、所沢市<a href={CITY_KONIN_URL} {...ext}>「結婚・離婚」</a>・<a href={CITY_HOJYO_URL} {...ext}>「補助・給付・貸付」</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>所沢市の婚姻件数の推移（近隣市との比較）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>所沢市の婚姻</th><th className={th}>所沢市の離婚</th><th className={th}>狭山市の婚姻</th><th className={th}>入間市の婚姻</th><th className={th}>新座市の婚姻</th><th className={th}>埼玉県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.sayama)}件</td><td className={td}>{num(t.iruma)}件</td><td className={td}>{num(t.niiza)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              所沢市の婚姻件数は、2019年の{num(first.city)}件から2025年の{num(last.city)}件へ約{Math.abs(Number(rate(first.city, last.city)))}%減りました。同じ期間の減少率は、埼玉県全体が約{Math.abs(Number(rate(first.pref, last.pref)))}%、隣接する狭山市が約{Math.abs(Number(rate(first.sayama, last.sayama)))}%、入間市が約{Math.abs(Number(rate(first.iruma, last.iruma)))}%、新座市が約{Math.abs(Number(rate(first.niiza, last.niiza)))}%です。所沢市の減少の大部分は2019年から2020年にかけての245件減で、2021年以降は1,267件〜1,327件の範囲で推移しています。
            </p>
            <p>
              2025年の件数は、さいたま市（6,407件）・川口市（2,536件）・越谷市（1,354件）・川越市（1,347件）に次いで県内40市のうち5番目です。県の婚姻件数に占める所沢市の割合は、2019年の{((first.city / first.pref) * 100).toFixed(2)}%から2025年の{((last.city / last.pref) * 100).toFixed(2)}%に下がりました。婚姻件数は届出の件数で、人口規模や年齢構成、転出入の影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（11埼玉県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月20日確認）。増減率・割合・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>所沢市の年代別の未婚率と未婚者の人数</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>市の未婚男性</th><th className={th}>市の未婚女性</th><th className={th}>女性1人に対する男性</th><th className={th}>男性の未婚率<br />市／県／全国</th><th className={th}>女性の未婚率<br />市／県／全国</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.cM)}人</td><td className={td}>{num(c.cF)}人</td><td className={td}>約{(c.cM / c.cF).toFixed(1)}人</td><td className={td}>{c.rM}／{c.kM}／{c.jM}</td><td className={td}>{c.rF}／{c.kF}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              所沢市の未婚率は、20〜49歳の男女とも、すべての年代で埼玉県と全国の値を上回っています。差が大きいのは女性で、25〜29歳は県より5.5ポイント、30〜34歳は4.5ポイント、35〜39歳は3.6ポイント高くなっています。20〜24歳では、未婚の女性（7,197人）が未婚の男性（6,985人）を上回ります。
            </p>
            <p>
              25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です。同じ計算で埼玉県は約1.34人、全国は約1.29人で、所沢市は未婚の男女の人数の差が県・全国より小さい構成です。令和2年（2020年）10月時点の常住者の集計で、結婚を希望しているかどうかは含まれないため、実際に婚活をしている方の人数や男女比とは異なる点にご留意ください。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月20日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>所沢市主催の婚活イベント・結婚新生活支援事業</strong>：市の公式サイトの<a href={CITY_KONIN_URL} {...ext}>「結婚・離婚」</a>・<a href={CITY_HOJYO_URL} {...ext}>「補助・給付・貸付」</a>の分類と、県の交付金活用事業の一覧で確認できませんでした。市の窓口での確認をおすすめします。</li>
              <li><strong>所沢市の公式サイトにある恋たまの案内ページ</strong>：市の公式サイト内では見つけられませんでした。所沢市が市町村会員であることは、恋たまの会員一覧の地図で確認しています。</li>
              <li><strong>県の出会い交流イベント（所沢市開催の回）の参加人数・カップル数</strong>：県のページに掲載がありません。参加費も県のページには記載されていません。</li>
              <li><strong>恋たまの20代キャンペーンの残り枠</strong>：公式サイトの告知は「定員間近」で、具体的な残り人数は掲載されていません。</li>
              <li><strong>ティアラマリッジコンサルティングのライトプランの成婚料</strong>：公式サイト（121,000円）とIBJ（264,000円）で金額が異なり、どちらが最新かは確認できていません。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/saitama/" className={pill}>埼玉の結婚相談所</Link>
            <Link href="/knowledge/kawagoe/" className={pill}>川越市の婚活</Link>
            <Link href="/knowledge/koshigaya/" className={pill}>越谷市の婚活</Link>
            <Link href="/knowledge/kumagaya/" className={pill}>熊谷市の婚活</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/seikon-ritsu/" className={pill}>成婚率の見方</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
          </div>
        </section>

        <section className={section}>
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

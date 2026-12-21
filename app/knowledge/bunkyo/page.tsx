import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-21 確認）。
// ・区内の相談所13件：IBJ「東京都文京区のおすすめ結婚相談所一覧」（https://www.ibjapan.com/area/tokyo/bunkyo/ 「相談所数 13 件」・1ページ）と各相談所ページ（/area/tokyo/<id>/）の料金プラン欄（全23プラン・税込）
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（/knowledge/koto/・/knowledge/katsushika/・/knowledge/cost/ と同じ定義。お見合い料・オプションは含まない）。1年の活動費（成婚料別）= 入会時初期費用 + 月会費×12
//   代表プラン：年齢などの条件がないプランのうち1年の活動費が最も低いもの。ウェルマリッジの30日間トライアルは除外。
//   SUTO結婚相談所は年代別プランだけのため30代専用プランを使用（20代専用なら中央値452,000円、40代専用なら493,000円、SUTOを除く12件なら472,500円）
//   グラッツェプレーゴのプレミアムコースは IBJ に年齢条件の記載がないため代表としたが、公式では「対象年齢35歳以上」
//   元の行は ibj_plans.csv（全プラン）・ibj_shop_summary.csv（代表プラン）。集計は scripts/ibjplans.py → scripts/agg.py
// ・公式料金との照合（8件・代表プランはすべて一致）：suto-kekkonsoudanjyo.jp/plan（画像）・salondeparite.com/course/・la-gemme.blog/plans/・tokyo-marriage-design.com/service・nma-sc.co.jp/service-2-2-2/・wellmari.com/20plan/・grazieprego.jp/20plan/・envisionlab-tokyo.com/service-price
// ・文京区：手続き・くらし／子育て・教育／まつり・催しの各ページとイベントカレンダー（2026年12月・2027年1月を「婚活」「結婚」で検索）に婚活事業・結婚新生活支援の記載なし。まちキュン文京区婚姻届（b027/p001552.html・2018年8月10日更新）、パートナーシップ宣誓制度（b005/p006239.html・2026年1月8日更新）、婚姻届（b013/p000252.html・2026年12月16日更新）
// ・令和8年度 地域少子化対策重点推進交付金の実施事業に文京区の掲載なし（区部は品川・大田・世田谷・北・板橋・練馬・江戸川）：東京都福祉局（2026年12月15日更新）
// ・TOKYO縁結び（約43,000人・令和8年12月15日時点、入会条件、登録料11,000円）・よくあるご質問・お試し結婚相談（対象は TOKYO縁結び会員）：TOKYOふたりSTORY
// ・新春のベイエリアde縁結び：江東区（105000/lifesupport/konnkatu.html）
// ・婚姻件数・出生数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（13東京都）「13105文京区」行。e-Stat statInfId 2019=000031981469 / 2020=000032118492 / 2021=000032235733 / 2022=000040101486 / 2023=000040207079 / 2024=000040320341 / 2025=000040503605（vital_rows.csv・scripts/vital.py）
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係「不詳」）で当サイト算出（census_calc.csv・scripts/census.py）

const IBJ_LIST_URL = "https://www.ibjapan.com/area/tokyo/bunkyo/";
const ibj = (id: string) => `https://www.ibjapan.com/area/tokyo/${id}/`;
const BUNKYO = "https://www.city.bunkyo.lg.jp";
const BUNKYO_LIFE_URL = `${BUNKYO}/tetsuzuki/index.html`;
const BUNKYO_EVENT_URL = `${BUNKYO}/cgi-bin/event_cal_multi/calendar.cgi?type=1`;
const BUNKYO_MACHIKYUN_URL = `${BUNKYO}/b027/p001552.html`;
const BUNKYO_PARTNER_URL = `${BUNKYO}/b005/p006239.html`;
const BUNKYO_KONIN_URL = `${BUNKYO}/b013/p000252.html`;
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const KOTO_EVENT_URL = "https://www.city.koto.lg.jp/105000/lifesupport/konnkatu.html";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const FS_TOP_URL = `${FS}/`;
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503605";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981469";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 公式サイトの料金ページで照合できた8件
const officialPrices = [
  { name: "Envision Lab.", url: "https://envisionlab-tokyo.com/service-price" },
  { name: "Noble Marriage Agency", url: "https://www.nma-sc.co.jp/service-2-2-2/" },
  { name: "ラジェム", url: "https://la-gemme.blog/plans/" },
  { name: "TOKYO Marriage Design", url: "https://tokyo-marriage-design.com/service" },
  { name: "SUTO結婚相談所", url: "http://www.suto-kekkonsoudanjyo.jp/plan" },
  { name: "ウェルマリッジ", url: "https://www.wellmari.com/20plan/" },
  { name: "サロン・ド・パリテ", url: "https://salondeparite.com/course/" },
  { name: "グラッツェプレーゴ", url: "https://www.grazieprego.jp/20plan/" },
];

// IBJの文京区のページに掲載された13件の代表プラン（2026-12-21・税込・1年総額の低い順）。init は入会時の支払い
const agencies = [
  { name: "Envision Lab.", id: "71763", area: "江戸川橋駅周辺・水道", access: "水道（町名のみ掲載）", plan: "スタンダードプラン", init: 66000, month: 11000, fee: 165000 },
  { name: "Noble Marriage Agency", id: "51648", area: "後楽園・小石川・飯田橋", access: "飯田橋駅 徒歩5分（後楽2丁目）", plan: "スタンダード（掲載はこの1プラン）", init: 88000, month: 11000, fee: 187000 },
  { name: "Haru BeLL", id: "71445", area: "根津・千駄木", access: "千駄木（町名のみ掲載）", plan: "出会い重視積極的婚活プラン", init: 88000, month: 8800, fee: 218000 },
  { name: "ラジェム", id: "39394", area: "白山・本駒込・西片", access: "西片（町名のみ掲載）", plan: "ライトプラン", init: 66000, month: 11000, fee: 220000 },
  { name: "結婚相談所 マリーウェル", id: "19051", area: "後楽園・小石川・飯田橋", access: "後楽園駅 徒歩5分（小石川1丁目）", plan: "お見合いし放題！定額プラン", init: 88000, month: 11000, fee: 220000 },
  { name: "Theoryeyes marriage", id: "48067", area: "根津・千駄木", access: "根津駅 徒歩1分", plan: "オーダーメイドプラン（登録費用3.3万円が無料の期間の金額）", init: 66000, month: 12000, fee: 242000 },
  { name: "TOKYO Marriage Design", id: "50928", area: "後楽園・小石川・飯田橋", access: "小石川（町名のみ掲載）", plan: "おまかせフルサポート", init: 113000, month: 15000, fee: 200000 },
  { name: "SUTO結婚相談所", id: "08635", area: "江戸川橋駅周辺・水道", access: "江戸川橋駅 徒歩8分（関口1丁目）", plan: "30代専用プラン（年代別プランのみ）", init: 99000, month: 15000, fee: 220000 },
  { name: "ナナモエwedding", id: "02727", area: "茗荷谷・大塚", access: "大塚（町名のみ掲載）", plan: "ナナモエ（全会員共通）", init: 75900, month: 22000, fee: 165000 },
  { name: "ウェルマリッジ", id: "13874", area: "白山・本駒込・西片", access: "千石駅 徒歩5分（白山5丁目）", plan: "プレミアムプラン", init: 88000, month: 16500, fee: 220000 },
  { name: "サロン・ド・パリテ", id: "21458", area: "江戸川橋駅周辺・水道", access: "江戸川橋駅 徒歩3分（関口1丁目）", plan: "ベーシックコース", init: 110000, month: 16500, fee: 220000 },
  { name: "結婚相談所 グラッツェプレーゴ", id: "18098", area: "後楽園・小石川・飯田橋", access: "後楽園駅 徒歩3分（本郷1丁目）", plan: "プレミアムコース（公式では対象年齢35歳以上）", init: 121000, month: 16500, fee: 275000 },
  { name: "大西明美結婚相談所", id: "17235", area: "白山・本駒込・西片", access: "駒込駅 徒歩13分（本駒込4丁目）", plan: "ベーシックプラン", init: 165000, month: 18900, fee: 330000 },
];

// 同じ13件のうち、年齢の条件がつくプラン（IBJ掲載額）。SUTOの30代専用は上の表に掲載
const agePlans = [
  { age: "20代", name: "Envision Lab.", plan: "20代応援プラン", init: 44000, month: 8800, fee: 165000 },
  { age: "20代", name: "SUTO結婚相談所", plan: "20代専用プラン", init: 88000, month: 11000, fee: 110000 },
  { age: "20代", name: "結婚相談所 グラッツェプレーゴ", plan: "20代応援スマートマリッジコース", init: 88000, month: 11000, fee: 220000 },
  { age: "30〜34歳", name: "結婚相談所 グラッツェプレーゴ", plan: "結婚につながるアラサー婚活応援コース", init: 88000, month: 12000, fee: 220000 },
  { age: "37歳以下", name: "サロン・ド・パリテ", plan: "U37応援コース", init: 66000, month: 14300, fee: 220000 },
  { age: "40代", name: "SUTO結婚相談所", plan: "40代専用プラン（公式では「40・50代」）", init: 110000, month: 15000, fee: 330000 },
  { age: "60歳以上", name: "Envision Lab.", plan: "シニア婚活応援プラン", init: 44000, month: 11000, fee: 220000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（13東京都）
const trend = [
  { year: 2019, ward: 1781, birth: 1991, kubu: 67298 },
  { year: 2020, ward: 1507, birth: 2059, kubu: 57796 },
  { year: 2021, ward: 1305, birth: 1855, kubu: 54381 },
  { year: 2022, ward: 1515, birth: 1810, kubu: 59211 },
  { year: 2023, ward: 1419, birth: 1820, kubu: 56920 },
  { year: 2024, ward: 1605, birth: 1735, kubu: 61219 },
  { year: 2025, ward: 1600, birth: 1685, kubu: 63920 },
];

// 令和2年国勢調査 第4-3表から算出（未婚者数は文京区）
const census = [
  { age: "25〜29歳", uM: 5313, uF: 5250, wM: "78.2%", wF: "70.8%", kM: "77.0%", kF: "69.5%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 3315, uF: 3123, wM: "46.0%", wF: "40.2%", kM: "48.7%", kF: "40.9%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 2312, uF: 2362, wM: "30.0%", wF: "27.9%", kM: "34.0%", kF: "27.6%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 2014, uF: 2212, wM: "24.9%", wF: "24.8%", kM: "28.3%", kF: "23.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 1918, uF: 2282, wM: "23.9%", wF: "25.1%", kM: "27.5%", kF: "22.5%", jM: "27.2%", jF: "17.6%" },
];

const COST_MEDIAN = 399200;
const AREAS = ["後楽園・小石川・飯田橋", "江戸川橋駅周辺・水道", "白山・本駒込・西片", "根津・千駄木", "茗荷谷・大塚"];

export const metadata: Metadata = {
  title: "文京区の結婚相談所｜IBJ加盟の区内13件の1年総額は中央値493,000円、後楽園・江戸川橋など地域別の所在地",
  description:
    "文京区の結婚相談所を探す方向けに、IBJに掲載された区内13件の料金を集計しました（成婚料込みの1年総額は363,000〜721,800円・中央値493,000円）。地域別の所在地、年齢別プラン、区の結婚支援の状況、婚姻件数と未婚率も公式情報で整理しています。",
  alternates: { canonical: "/knowledge/bunkyo/" },
};

const faqs = [
  {
    q: "文京区内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの文京区のページに掲載されている13件の代表プランについて、入会時の支払い・月会費12か月分・成婚料を合計した1年総額は363,000円〜721,800円、中央値は493,000円です（当サイト算出・税込）。13件のうち7件が40万円台、4件が50万円台です。写真撮影費やオプションの料金は含まないため、入会前に各相談所で最新の料金をご確認ください。",
  },
  {
    q: "後楽園・本郷・茗荷谷の近くに結婚相談所はありますか？",
    a: "IBJの掲載では、後楽園駅から徒歩圏の相談所が2件あります（グラッツェプレーゴ＝徒歩3分・本郷1丁目、マリーウェル＝徒歩5分・小石川1丁目）。本郷の所在地はグラッツェプレーゴの1件で、本郷三丁目駅を最寄り駅とする相談所の掲載はありません。茗荷谷駅を最寄り駅とする掲載もなく、周辺では大塚に所在するナナモエweddingが町名までの掲載です。",
  },
  {
    q: "文京区が主催する婚活イベントや結婚の補助金はありますか？",
    a: "2026年12月21日時点で、区の公式サイトの「手続き・くらし」などのページと、イベントカレンダーの2026年12月分・2027年1月分に、区が主催する婚活イベントや結婚新生活支援（新婚世帯の住居費などの補助）の案内は確認できませんでした。東京都福祉局が公表する令和8年度の地域少子化対策重点推進交付金の実施事業にも、文京区の掲載はありません。東京都の「TOKYO縁結び」は、文京区に在住・在勤・在学の方も利用できます。",
  },
  {
    q: "20代向けの割安なプランはありますか？",
    a: "20代限定のプランは3件の相談所にあります。1年総額は、Envision Lab.の20代応援プランが314,600円、SUTO結婚相談所の20代専用プランが330,000円、グラッツェプレーゴの20代応援スマートマリッジコースが440,000円です。サロン・ド・パリテには37歳以下を対象とするU37応援コース（457,600円）もあります。",
  },
  {
    q: "文京区の未婚率は高いですか？",
    a: "令和2年国勢調査をもとに当サイトが算出すると、文京区の男性の未婚率は30〜49歳のすべての年代で特別区部を下回っています（35〜39歳は文京区30.0%、特別区部34.0%）。女性は30〜34歳を除く25〜49歳の各年代で特別区部を上回り、45〜49歳は文京区25.1%、特別区部22.5%です。25〜39歳の未婚者は男性10,940人、女性10,735人で、人数はほぼ同じです。",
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
  headline: "文京区の結婚相談所：IBJに掲載された区内13件の料金の集計、地域ごとの所在地、年齢別プラン、区の結婚支援の状況",
  description:
    "IBJに掲載された文京区内の結婚相談所13件の料金と所在地、公式料金との照合、文京区の結婚支援の状況、東京都のTOKYO縁結び、人口動態統計の婚姻件数、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/bunkyo/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "文京区の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/bunkyo/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tr = "border-t border-[#E5DCCF] align-top";
const note = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const num = (n: number) => n.toLocaleString("ja-JP");
const yearly = (p: { init: number; month: number }) => p.init + p.month * 12;
const withFee = (p: { init: number; month: number; fee: number }) => yearly(p) + p.fee;
const median = (v: number[]) => {
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const pct = (from: number, to: number) => (((to - from) / from) * 100).toFixed(1);

export default function KnowledgeBunkyo() {
  const y = agencies.map(yearly);
  const w = agencies.map(withFee);
  const wMin = Math.min(...w);
  const wMax = Math.max(...w);
  const wMed = median(w);
  const under = agencies.filter((a) => withFee(a) < COST_MEDIAN);
  const fee220 = agencies.filter((a) => a.fee === 220000).length;
  const byArea = AREAS.map((ar) => ({ area: ar, list: agencies.filter((a) => a.area === ar) }));
  const total = (id: string) => yen(withFee(agencies.find((a) => a.id === id)!));
  const first = trend[0];
  const last = trend[trend.length - 1];
  const low = trend[2];
  const men = census.slice(0, 3).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(0, 3).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "文京区の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          文京区の結婚相談所：IBJ加盟の区内13件の1年総額は中央値493,000円、所在地は後楽園・小石川・飯田橋周辺が4件
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月21日（相談所の料金、区と東京都の事業は同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />文京区内のIBJ加盟の相談所は13件で、1年以内に成婚した場合の総額の中央値は493,000円です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの文京区のページに掲載された<strong>13件</strong>について、入会時の支払い・月会費12か月分・成婚料の合計は<strong>{yen(wMin)}〜{yen(wMax)}（中央値{yen(wMed)}）</strong>でした。40万円台が7件、50万円台が4件です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>所在地は<strong>後楽園・小石川・飯田橋周辺に4件、江戸川橋駅周辺・水道に3件、白山・本駒込・西片に3件</strong>、根津・千駄木に2件、大塚に1件です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>20代限定のプランは3件の相談所にあり、1年総額は314,600円〜440,000円です。公式サイトで料金を照合できた8件は、代表プランの金額がすべてIBJの掲載額と一致しました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>区が主催する婚活イベントや結婚新生活支援の案内は、区の公式サイトで<strong>確認できませんでした</strong>。文京区に在住・在勤・在学の方は、東京都の「TOKYO縁結び」（登録料11,000円・2年間）を利用できます。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>文京区内の結婚相談所13件の料金（当サイト集計）</h2>
          <div className={body}>
            <p>
              2026年12月21日時点で、IBJの公式サイトに文京区の相談所として掲載されているのは13件です。当サイトでは、各相談所のページに掲載された料金プラン（全23プラン）を集計しました。「1年総額」は、入会時の支払い・月会費12か月分・成婚料を合計した金額で、1年以内に成婚して退会した場合の目安です。複数のプランがある相談所は、年齢の条件がないプランのうち、成婚料を除いた活動費が最も低いものを代表としています。並びは1年総額の低い順で、サービスの評価を示すものではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>最寄り駅・所在地</th><th className={th}>入会時の支払い</th><th className={th}>月会費</th><th className={th}>1年の活動費（成婚料別）</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.id} className={tr}><td className={td}><a href={ibj(a.id)} {...ext}>{a.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{a.plan}</span></td><td className={td}>{a.access}</td><td className={td}>{yen(a.init)}</td><td className={td}>{yen(a.month)}</td><td className={td}>{yen(yearly(a))}</td><td className={td}>{yen(a.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(a))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              13件の中央値は、入会時の支払い88,000円、月会費15,000円、成婚料220,000円、成婚料を除いた1年の活動費{yen(median(y))}（{yen(Math.min(...y))}〜{yen(Math.max(...y))}）でした。入会時の支払いは9件が10万円未満です。成婚料は{fee220}件が220,000円で、165,000円から330,000円まで幅があります。
            </p>
            <p>
              月会費と成婚料の配分は相談所によって異なります。ナナモエweddingは成婚料が165,000円と13件の中で最も低い水準ですが、月会費は22,000円と最も高く、1年総額は{total("02727")}です。活動が長引く場合は月会費の低い相談所、短期間での成婚を見込む場合は成婚料の低い相談所の方が、総額を抑えやすくなります。
            </p>
            <p>
              SUTO結婚相談所は20代・30代・40代の専用プランだけを掲載しているため、30代専用プランを代表としました。20代専用プランで計算した場合の13件の中央値は452,000円、SUTO結婚相談所を除いた12件の中央値は472,500円です。ウェルマリッジの30日間トライアルプランは短期のプランのため、集計から除いています。
            </p>
            <p>
              当サイトが公式サイトで料金を確かめた<Link href="/knowledge/cost/" className="underline">民間24社の1年総額（成婚料込み・中央値{yen(COST_MEDIAN)}、125,400円〜807,400円）</Link>と比べると、文京区内13件の中央値は{yen(wMed - COST_MEDIAN)}高く、{yen(COST_MEDIAN)}を下回るのは{under.map((a) => a.name).join("・")}の{under.length}件です。同じ方法で集計した<Link href="/knowledge/koto/" className="underline">江東区内18件の中央値は462,000円</Link>、<Link href="/knowledge/katsushika/" className="underline">葛飾区内8件の中央値は499,000円</Link>でした。
            </p>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都文京区のおすすめ結婚相談所一覧」</a>と各相談所ページ（2026年12月21日確認）。1年総額・中央値は当サイトが算出したものです。IBJの加盟店に限った集計で、他の連盟だけに加盟する区内の相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>後楽園・江戸川橋・茗荷谷など地域ごとの所在地と料金の幅</h2>
          <div className={body}>
            <p>
              IBJに掲載された最寄り駅と所在地をもとに、13件を区内の地域ごとに分けました（町名までの掲載の相談所は、その町名で分類しています）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>件数</th><th className={th}>相談所</th><th className={th}>1年総額の幅</th></tr></thead>
                <tbody>
                  {byArea.map((g) => {
                    const t = g.list.map(withFee);
                    return (
                      <tr key={g.area} className={tr}><td className={td}>{g.area}</td><td className={td}>{g.list.length}件</td><td className={td}>{g.list.map((a) => a.name).join("、")}</td><td className={td}>{t.length > 1 ? `${yen(Math.min(...t))}〜${yen(Math.max(...t))}` : yen(t[0])}</td></tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p>
              後楽園駅から徒歩圏の記載があるのはグラッツェプレーゴ（徒歩3分）とマリーウェル（徒歩5分）です。グラッツェプレーゴの所在地は本郷1丁目で、水道橋駅・春日駅からも徒歩4分と案内されています。本郷に所在する相談所はこの1件で、本郷三丁目駅や東大前駅を最寄り駅とする掲載はありません。
            </p>
            <p>
              茗荷谷駅を最寄り駅とする掲載もありません。周辺で該当する可能性があるのは大塚のナナモエweddingですが、町名までの掲載のため、茗荷谷駅と新大塚駅のどちらに近いかはIBJのページからは分かりません。13件のうち5件（Envision Lab.・Haru BeLL・ラジェム・TOKYO Marriage Design・ナナモエwedding）は町名までの掲載です。
            </p>
            <p>
              面談の方法は、12件がオンライン面談、11件が出張面談に対応しています（IBJの掲載。大西明美結婚相談所はどちらも記載がなく、Noble Marriage Agencyはオンライン面談のみの記載です）。最寄り駅に相談所がない場合も、面談の場所や方法を相談所に確認すると候補が広がります。
            </p>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都文京区のおすすめ結婚相談所一覧」</a>と各相談所ページの「相談所情報」（2026年12月21日確認）。地域の分類と集計は当サイトによるものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>20代・30代・40代・60歳以上など年齢別のプラン</h2>
          <div className={body}>
            <p>
              13件のうち4件は、年齢の条件がつくプランを掲載しています。前の表に掲載したSUTO結婚相談所の30代専用プラン（1年総額{total("08635")}）を除く7プランは次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>対象年齢</th><th className={th}>相談所・プラン</th><th className={th}>入会時の支払い</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {agePlans.map((p) => (
                    <tr key={p.name + p.plan} className={tr}><td className={td}>{p.age}</td><td className={td}>{p.name}<br /><span className="text-xs text-[#2C2C2C]/55">{p.plan}</span></td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              SUTO結婚相談所は年代によって成婚料が異なり、20代は110,000円、30代は220,000円、40代は330,000円です。1年総額では20代と40代で290,000円の差があるため、誕生日を控えた方は、プランの判定が入会日と成婚日のどちらの年齢によるかを確認する必要があります。グラッツェプレーゴの20代向けコースは、公式サイトで、活動期間中に30歳になっても料金は変わらないと案内しています。20代の婚活の進め方は<Link href="/knowledge/20s/" className="underline">20代の婚活</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ</a>の各相談所ページ、<a href="http://www.suto-kekkonsoudanjyo.jp/plan" {...ext}>SUTO結婚相談所「料金プラン・サービス内容」</a>、<a href="https://www.grazieprego.jp/20plan/" {...ext}>グラッツェプレーゴ「コース・料金プラン」</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>公式サイトとの照合結果と、契約前に確認する条件</h2>
          <div className={body}>
            <p>
              IBJの相談所ページには、料金情報が最新ではない可能性がある旨の注記があります。そこで、公式サイトの料金ページを確認できた8件について照合したところ、代表プランの入会時の支払い・月会費・成婚料はすべてIBJの掲載額と一致しました。公式サイトだけに記載されていた条件や、IBJの掲載と異なる点は次のとおりです。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>グラッツェプレーゴ</strong>：公式では、プレミアムコースの対象を35歳以上とし、入会時の支払いは通常165,000円から121,000円に割り引いた金額と案内しています。IBJに掲載のないマイペースコース（入会時110,000円・月会費11,000円・成婚料275,000円、お見合い料1回5,500円）と、毎月1名限定のトライアルコース（登録料5,500円）もあります。</li>
              <li><strong>ウェルマリッジ</strong>：入会後1年を経過しても成婚に至らなかった場合、入会金（プレミアムプランは55,000円）を全額返金すると案内しています（途中で休会がある場合を除く）。30日間トライアルプランは、IBJでは入会時16,500円・月会費16,500円の掲載ですが、公式では入会金・登録料が無料で月会費16,500円です。</li>
              <li><strong>Noble Marriage Agency</strong>：プロポーズのほか、宿泊を伴う旅行、同棲、交際期間が6か月を超えた場合なども成婚とみなし、成婚料187,000円が発生すると案内しています。</li>
              <li><strong>SUTO結婚相談所</strong>：IBJの「40代専用プラン」は、公式では「40・50代」のプランとして同じ金額で掲載されています。</li>
              <li><strong>Theoryeyes marriage</strong>：IBJの掲載額は登録費用3.3万円を無料とする案内のもとでの金額で、終了時期は記載されていません。</li>
            </ul>
            <p>
              お見合い料は、IBJの代表プランの欄で10件が0円と記載し、マリーウェルは月に何度でもお見合いができる定額プラン、Noble Marriage Agencyは公式サイトで無料としています。成婚とみなす条件は相談所ごとに異なるため、契約書で確認することが重要です。相談所を比べる際の確認項目は<Link href="/knowledge/how-to-choose/" className="underline">結婚相談所の選び方</Link>で整理しています。
            </p>
            <p className={note}>出典：{officialPrices.map((o, i) => (<span key={o.url}>{i > 0 ? "・" : ""}<a href={o.url} {...ext}>{o.name}</a></span>))}の公式料金ページ、Theoryeyes marriageは<a href={ibj("48067")} {...ext}>IBJの相談所ページ</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>文京区の婚活事業・結婚支援の状況</h2>
          <div className={body}>
            <p>
              2026年12月21日時点で、文京区の公式サイトの「手続き・くらし」「子育て・教育」「まつり・催し」のページを確認し、イベントカレンダーの2026年12月分と2027年1月分を「婚活」「結婚」で検索しましたが、区が主催する婚活イベント、結婚相談の窓口、結婚新生活支援事業（新婚世帯の住居費などの補助）の案内は見当たりませんでした。東京都福祉局が公表する令和8年度の地域少子化対策重点推進交付金の実施事業には、区部では品川・大田・世田谷・北・板橋・練馬・江戸川の7区が掲載されており、文京区の掲載はありません。
            </p>
            <p>
              区の公式サイトで確認できた結婚に関する制度・サービスは、婚姻届の受付、結婚情報誌と連携してご当地デザインの婚姻届を配信する「まちキュン文京区婚姻届」、LGBTQ+に該当する方を対象とした「文京区パートナーシップ宣誓制度」です。いずれも出会いの機会を提供する事業ではありません。
            </p>
            <p>
              他の自治体が開く催しでは、江東区と東京都が共催する「新春のベイエリアde縁結び」が、2027年1月17日（日）にテレコムセンター展望室で開かれます。都内在住・在勤・在学の18歳以上の独身の方が対象のため、文京区の方も申し込めます。参加費は1,000円、申込みは1月6日（水）までで、事前の会員登録と独身証明書の提出が必要です（抽選）。
            </p>
            <p className={note}>出典：文京区<a href={BUNKYO_LIFE_URL} {...ext}>「手続き・くらし」</a>・<a href={BUNKYO_EVENT_URL} {...ext}>イベントカレンダー</a>・<a href={BUNKYO_KONIN_URL} {...ext}>「婚姻届」（2026年12月16日更新）</a>・<a href={BUNKYO_MACHIKYUN_URL} {...ext}>「まちキュン文京区婚姻届」（2018年8月10日更新）</a>・<a href={BUNKYO_PARTNER_URL} {...ext}>「文京区パートナーシップ宣誓制度」（2026年1月8日更新）</a>、<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年12月15日更新）</a>、<a href={KOTO_EVENT_URL} {...ext}>江東区「新春のベイエリアde縁結び（婚活交流イベント）」</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>文京区の方が利用できる東京都の制度と費用</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>利用先</th><th className={th}>費用</th><th className={th}>対象</th><th className={th}>支援の内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>TOKYO縁結び（東京都）</td><td className={td}>登録料11,000円（2年間）。月会費・お見合い料・成婚料なし</td><td className={td}>都内在住・在勤・在学で結婚を希望する18歳以上の独身の方</td><td className={td}>AIによる紹介（月最大4名）と自分での申込み（月6名まで）。専任担当はなし</td></tr>
                  <tr className={tr}><td className={td}>お試し結婚相談（東京都・JMIC）</td><td className={td}>無料（1人1回）</td><td className={td}>TOKYO縁結びの会員</td><td className={td}>婚活相談、プロフィール作成、無料お見合い1回など。2027年3月31日まで、毎月111名・先着順</td></tr>
                  <tr className={tr}><td className={td}>区内の結婚相談所（IBJ掲載の13件）</td><td className={td}>1年総額 {yen(wMin)}〜{yen(wMax)}（成婚料込み）</td><td className={td}>各相談所の入会条件による</td><td className={td}>担当者の支援を受けてIBJの会員とお見合いをする</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              TOKYO縁結びは完全オンラインのサービスで実店舗はなく、独身証明書・本人確認書類・年収を確認できる書類の提出が必要です。累計入会申込数は約43,000人（2026年12月15日時点）と公表されています。独身証明書は本籍地の市区町村で取得します。
            </p>
            <p>
              費用を抑えて自分のペースで進めたい方はTOKYO縁結び、担当者にプロフィールの添削や日程の調整を任せたい方は民間の相談所が選択肢になります。迷っている場合は、TOKYO縁結びに登録したうえで「お試し結婚相談」を利用すると、民間の相談所の支援を無料で体験できます。なお、TOKYOふたりSTORYの公式サイトのお知らせに、12月21日時点でTOKYO縁結びの停止の告知はありませんでした。
            </p>
            <p className={note}>出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={FS_TOP_URL} {...ext}>同 トップページ</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>文京区の婚姻件数：2025年は1,600件、2019年比{Math.abs(Number(pct(first.ward, last.ward)))}%減</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>文京区 婚姻件数</th><th className={th}>文京区 出生数</th><th className={th}>都区部 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.ward)}件</td><td className={td}>{num(t.birth)}人</td><td className={td}>{num(t.kubu)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              文京区の婚姻件数は、2019年の{num(first.ward)}件から2021年の{num(low.ward)}件まで減少した後、2025年は{num(last.ward)}件まで回復しました。2021年からの増加率は{pct(low.ward, last.ward)}%で都区部全体（{pct(low.kubu, last.kubu)}%）を上回りますが、2019年と比べると{Math.abs(Number(pct(first.ward, last.ward)))}%少なく、都区部全体の{Math.abs(Number(pct(first.kubu, last.kubu)))}%減より減少率が大きくなっています。2025年の件数は23区中21番目です。
            </p>
            <p>
              出生数は2019年の{num(first.birth)}人から2025年の{num(last.birth)}人へ{Math.abs(Number(pct(first.birth, last.birth)))}%減少しました。婚姻件数には人口や年齢構成の変化も影響し、区外で出会った方の届出も含まれるため、区内での出会いやすさを直接示すものではありません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（13東京都）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月21日確認）。増減率・順位は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>文京区の年代別の未婚者数と未婚率：35歳以上は女性の未婚者が男性より多い</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>文京区の未婚者（男性／女性）</th><th className={th}>文京区の未婚率（男性／女性）</th><th className={th}>特別区部（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.wM}／{c.wF}</td><td className={td}>{c.kM}／{c.kF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査をもとに算出すると、文京区の男性の未婚率は30〜49歳のすべての年代で特別区部と全国の両方を下回っています。一方、女性は35〜49歳で特別区部を上回り、45〜49歳は25.1%と特別区部（22.5%）より2.6ポイント高くなっています。
            </p>
            <p>
              25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の{(men / women).toFixed(2)}倍です。同じ計算で特別区部は1.08倍、全国は1.29倍のため、文京区は男女の人数の差が小さい区といえます。35〜49歳ではどの年代も女性の未婚者が男性を上回っています。区内の相談所の会員構成はこの統計からは分からないため、入会前の面談で同年代の会員の状況を確認すると参考になります。全国の傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月21日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>ナナモエweddingとHaru BeLLは、IBJに掲載された公式サイトに2026年12月21日時点で接続できず、マリーウェル・Theoryeyes marriage・大西明美結婚相談所はIBJのページに公式サイトの記載がないため、この5件の料金はIBJの掲載額との照合を行っていません。</li>
              <li>大西明美結婚相談所のお見合い料は、IBJのページに記載がありませんでした。</li>
              <li>文京区の結婚支援については、区の公式サイトの主な分類ページと、イベントカレンダーの2026年12月分・2027年1月分を確認したもので、区議会の会議録や今後の予定は確認していません。</li>
              <li>IBJ以外の連盟だけに加盟する区内の相談所の数と、TOKYO縁結びの会員のうち文京区在住の方の人数は、公式情報では確認できませんでした。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ueno/" className={pill}>上野の結婚相談所</Link>
            <Link href="/knowledge/akihabara/" className={pill}>秋葉原の結婚相談所</Link>
            <Link href="/knowledge/koto/" className={pill}>江東区の結婚相談所</Link>
            <Link href="/knowledge/katsushika/" className={pill}>葛飾区の結婚相談所</Link>
            <Link href="/knowledge/nerima/" className={pill}>練馬区の結婚相談所</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/knowledge/20s/" className={pill}>20代の婚活</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

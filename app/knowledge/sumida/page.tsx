import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-21 確認）。
// ・区内の相談所9件：IBJ「東京都墨田区のおすすめの結婚相談所一覧」（https://www.ibjapan.com/area/tokyo/sumida/ 「相談所数 9 件」・1ページ）と各相談所ページ（/area/tokyo/<id>/）の料金プラン欄（全15プラン・税込）
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（お見合い料・オプションは含まない）。IBJの掲載額が公式サイトと相違する場合は公式の額を採用（ブライダルリード。婚活保健室はお見合い料のみ相違）
//   代表プラン：年齢・勤務先などの条件がないプランのうち1年の活動費（成婚料別）が最も低いもの。Canael Partners の短期集中型エグゼクティブプランは短期プランのため代表から除外。
//   IBJ掲載は9件・料金の集計は税込の総額を確認できた8件。Ｅ-東京ライフケアセンターは集計対象外（IBJの掲載が法人会員専用の1コースだけで、公式サイトの一般向けコースには税込・税別の表記がなく、税込の総額を確定できないため）。所在地の件数には含める
//   元の行は ibj_plans.csv（IBJの全プラン）・ibj_shop_summary.csv（代表プラン。IBJの元の額は ibj_ 列）。集計は scripts/plans.py → scripts/adopt.py
// ・公式料金との照合：pabridal.net/service.html（3プラン一致）・wedding-s-hanaemi.com/40plan/（一致）・dosukoi2022.jp/plan（一致。/plan1 は「税別」表記）・konkatsubymine.jp/plan（3プラン一致、ライトのお見合料は公式0円・IBJ 3,300円）・switchmarry.hp.peraichi.com/service（安心サポート一致、墨田区在住者向けの地域密着プランはIBJに掲載なし）・bridal-lead.com/service/（リードコース 99,000円・17,600円で相違）・kan.jp.net/infomation.html（法人会員 入会金30,000円・お見合い費用0円）と service.html のコース画像（法人会員 月会費10,000円・100,000円、スタンダード会員 150,000円・10,000円・100,000円）で相違
// ・墨田区「結婚支援に関する案内」（ページID 151164882・2023年7月5日更新）、「結婚・離婚」（511757641）、「商店街チャレンジ戦略支援事業」（531551086・2026年4月1日更新）、「すみだセーフティネット住宅への入居を希望される方へ」（356788566・2026年12月18日更新）
// ・令和8年度 地域少子化対策重点推進交付金：こども家庭庁「活用状況【東京都】」（令和8年6月25日現在。結婚新生活支援は立川市のみ・墨田区の掲載なし）、東京都福祉局（2026年12月15日更新・墨田区の掲載なし）
// ・向島百花園の交流イベント：東京都 報道発表 2024年6月20日。新春のベイエリアde縁結び：江東区（ページ番号40505）
// ・TOKYO縁結び・お試し結婚相談：TOKYOふたりSTORY 各ページ。お知らせ一覧に停止の告知なし
// ・民間24社の1年総額（成婚料込み）：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）
// ・婚姻件数・出生数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（13東京都）「13107墨田区」行
//   e-Stat statInfId 2019=000031981469 / 2020=000032118492 / 2021=000032235733 / 2022=000040101486 / 2023=000040207079 / 2024=000040320341 / 2025=000040503605（fileKind=1）
//   増減率・23区中の順位は当サイト算出（vital_rows.csv・scripts/vital.py）
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係「不詳」）で当サイト算出（census_rows.csv・census_calc.csv・scripts/census.py）

const IBJ_LIST_URL = "https://www.ibjapan.com/area/tokyo/sumida/";
const ibj = (id: string) => `https://www.ibjapan.com/area/tokyo/${id}/`;
const SUMIDA = "https://www.city.sumida.lg.jp";
const SUMIDA_SHIEN_URL = `${SUMIDA}/kurashi/soudan/kekkonnsienn.html`;
const SUMIDA_KEKKON_URL = `${SUMIDA}/kurasi_guide/kekkon_rikon.html`;
const SUMIDA_SHOTEN_URL = `${SUMIDA}/sangyo_jigyosya/sangyo/syoutengai_sien/genkidase.html`;
const SUMIDA_SN_URL = `${SUMIDA}/kurashi/zyuutaku/minkan_chintai/safetynet-nyukyo.html`;
const CFA_R8_URL = "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/2bdd830a/20260907_policies_shoushika_koufukin_r8_16.pdf";
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const MUKOJIMA_URL = "https://www.metro.tokyo.lg.jp/information/press/2024/06/2024062011";
const KOTO_EVENT_URL = "https://www.city.koto.lg.jp/105000/lifesupport/konnkatu.html";
const SWITCH_URL = "https://switchmarry.hp.peraichi.com/service";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const FS_NEWS_URL = `${FS}/news/`;
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503605";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981469";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJの墨田区のページに掲載された9件のうち、税込の総額を確認できた8件の代表プラン（2026-12-21・1年総額の低い順）。公式サイトと相違がある場合は公式の額。init は入会時初期費用
const agencies = [
  { name: "婚活保健室（婚活サロンbymine）", id: "91694", area: "錦糸町駅周辺（江東橋・太平）", access: "錦糸町駅 徒歩3分（江東橋・公式サイト）", plan: "ライトプラン（お見合い料0円・公式サイトの額）", init: 66000, month: 9900, fee: 165000 },
  { name: "SWITCH MARRY", id: "98924", area: "墨田・東向島", access: "東向島（町名のみ掲載）", plan: "安心サポートプラン", init: 58000, month: 10000, fee: 200000 },
  { name: "Canael Partners", id: "79393", area: "錦糸町駅周辺（江東橋・太平）", access: "江東橋（町名のみ掲載）", plan: "スタンダード伴走支援プラン", init: 33000, month: 11000, fee: 220000 },
  { name: "P･A Bridal", id: "26780", area: "本所", access: "本所（町名のみ掲載）", plan: "セルフプラン", init: 50000, month: 12500, fee: 200000 },
  { name: "両国結婚相談所 どす恋", id: "27513", area: "千歳（両国駅・森下駅周辺）", access: "森下駅 徒歩3分（千歳・公式サイト）", plan: "どす恋！応援プラン（年収に合わせた減額あり）", init: 77000, month: 11000, fee: 220000 },
  { name: "True Wealth", id: "30180", area: "墨田・東向島", access: "墨田（町名のみ掲載）", plan: "Wealhプラン（IBJの表記）", init: 77000, month: 11000, fee: 220000 },
  { name: "ウエディングサポート はなえみ", id: "25017", area: "錦糸町駅周辺（江東橋・太平）", access: "錦糸町駅 徒歩7分（太平）", plan: "はなえみプラン（全会員共通）", init: 99000, month: 15400, fee: 242000 },
  { name: "ブライダルリード", id: "24950", area: "錦糸町駅周辺（江東橋・太平）", access: "錦糸町駅 徒歩5分（江東橋）", plan: "リードコース（公式サイトの額）", init: 99000, month: 17600, fee: 220000 },
];

// IBJに掲載されているが料金の集計対象外（所在地の件数には含める）
const excluded = [{ name: "Ｅ-東京ライフケアセンター", id: "06620", area: "千歳（両国駅・森下駅周辺）", access: "両国駅 徒歩8分（千歳）" }];

const AREAS = ["錦糸町駅周辺（江東橋・太平）", "千歳（両国駅・森下駅周辺）", "墨田・東向島", "本所"];

// 条件がつくプランと、代表プラン以外の主なプラン
const otherPlans = [
  { name: "SWITCH MARRY", plan: "地域密着プラン", cond: "墨田区在住の方（公式サイトのみに掲載）", init: 38000, month: 10000, fee: 150000 },
  { name: "P･A Bridal", plan: "U29プラン", cond: "29歳まで", init: 30000, month: 9800, fee: 170000 },
  { name: "P･A Bridal", plan: "サポートプラン", cond: "条件なし（お見合いの付き添い、月2名の個別紹介）", init: 70000, month: 14800, fee: 200000 },
  { name: "婚活保健室", plan: "スタンダードプラン", cond: "条件なし（月1回の定期カウンセリング）", init: 110000, month: 16500, fee: 220000 },
  { name: "True Wealth", plan: "Wealhプレミアム", cond: "条件なし（週1回の面談）", init: 110000, month: 20000, fee: 220000 },
  { name: "婚活保健室", plan: "プレミアムプラン", cond: "条件なし（月2回の定期カウンセリング、買い物同行）", init: 154000, month: 19800, fee: 253000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（13東京都）
const trend = [
  { year: 2019, ward: 2560, birth: 2354, kubu: 67298 },
  { year: 2020, ward: 2196, birth: 2293, kubu: 57796 },
  { year: 2021, ward: 2230, birth: 2230, kubu: 54381 },
  { year: 2022, ward: 2570, birth: 2113, kubu: 59211 },
  { year: 2023, ward: 2589, birth: 2123, kubu: 56920 },
  { year: 2024, ward: 2840, birth: 2084, kubu: 61219 },
  { year: 2025, ward: 2948, birth: 2225, kubu: 63920 },
];

// 令和2年国勢調査 第4-3表から算出（未婚者数は墨田区）
const census = [
  { age: "25〜29歳", uM: 6144, uF: 6122, wM: "71.7%", wF: "64.3%", kM: "77.0%", kF: "69.5%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 4134, uF: 4002, wM: "44.8%", wF: "40.3%", kM: "48.7%", kF: "40.9%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 3208, uF: 2748, wM: "34.5%", wF: "29.2%", kM: "34.0%", kF: "27.6%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 2844, uF: 2346, wM: "30.7%", wF: "25.2%", kM: "28.3%", kF: "23.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 3031, uF: 2498, wM: "29.6%", wF: "24.9%", kM: "27.5%", kF: "22.5%", jM: "27.2%", jF: "17.6%" },
];

const COST_MEDIAN = 399200;

export const metadata: Metadata = {
  title: "墨田区の結婚相談所｜区内8件の1年総額は中央値414,500円、錦糸町・両国の所在地と区民向けプラン",
  description:
    "墨田区の結婚相談所を探す方向けに、IBJに掲載された区内9件のうち、税込の総額を確認できた8件の料金を集計しました（成婚料込みの1年総額は349,800〜530,200円・中央値414,500円）。錦糸町・両国などの所在地、区民向けプラン、区の結婚支援も整理しています。",
  alternates: { canonical: "/knowledge/sumida/" },
};

const faqs = [
  {
    q: "墨田区内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの墨田区のページに掲載されている9件のうち、税込の総額を確認できた8件の代表プランについて、入会時初期費用・月会費12か月分・成婚料を合計した1年総額は349,800円〜530,200円、中央値は414,500円です（当サイト算出）。残る1件は、IBJの掲載が法人会員専用の1コースだけで、公式サイトの一般向けコースには税込・税別の表記がなく、税込の総額を確定できないため、集計対象外としています。IBJの掲載額と公式サイトの料金に相違がある場合は、公式サイトの額を採用しています。お見合い料やオプションは含まないため、入会前に各相談所で最新の料金をご確認ください。",
  },
  {
    q: "錦糸町・両国・押上に結婚相談所はありますか？",
    a: "IBJの掲載と各公式サイトの所在地で分けると、錦糸町駅周辺の江東橋・太平に4件、両国駅・森下駅に近い千歳に2件、墨田・東向島に2件、本所に1件あります。押上を所在地とする相談所は、2026年12月21日時点でIBJの墨田区のページに掲載されていません。オンライン面談に「可能」と記載しているのは7件、出張面談は6件です。",
  },
  {
    q: "墨田区に住んでいると安くなる相談所はありますか？",
    a: "東向島のSWITCH MARRYが、公式サイトで墨田区在住の方向けの「地域密着プラン」を案内しています。初期費用38,000円・月会費10,000円・成婚料150,000円（税込）で、1年総額は308,000円です。通常の安心サポートプラン（378,000円）より70,000円低くなります。IBJの同社のページには掲載がないため、申込みの際に区在住であることを伝えて確認する必要があります。",
  },
  {
    q: "墨田区に婚活イベントや結婚新生活支援の補助金はありますか？",
    a: "2026年12月21日時点で、区の公式サイトに区主催の婚活イベントの募集と、結婚新生活支援事業（新婚世帯の住居費などの補助）の案内は確認できませんでした。区の「結婚支援に関する案内」は東京都のポータルサイトを紹介しています。関連する制度には、商店会が開く婚活イベントへの補助（上限80万円）と、所得などの要件を満たす新婚世帯も対象になる「すみだセーフティネット住宅」の家賃減額（月額上限4万円）があります。",
  },
  {
    q: "TOKYO縁結びは墨田区民でも使えますか？",
    a: "使えます。結婚を希望する18歳以上の独身の方で、東京都内に在住・在勤・在学していれば入会できます。登録料は11,000円（税込）で、活動開始日の翌月1日から2年間利用でき、月会費・お見合い料・成婚料はかかりません。完全オンラインのサービスのため店舗はありません。2026年12月21日時点で、公式サイトのお知らせに停止の告知はありません。",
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
  headline: "墨田区の結婚相談所：IBJに掲載された区内9件のうち8件の料金の集計、錦糸町・両国などの所在地、区民向けプラン、区の結婚支援、婚姻件数と未婚率",
  description:
    "IBJに掲載された墨田区内の結婚相談所9件の所在地と、税込の総額を確認できた8件の料金、公式サイトとの料金の相違、墨田区在住の方向けのプラン、区の結婚支援と新婚世帯の住まいの制度、人口動態統計の婚姻件数、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/sumida/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "墨田区の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/sumida/" },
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

export default function KnowledgeSumida() {
  const y = agencies.map(yearly);
  const w = agencies.map(withFee);
  const yMin = Math.min(...y);
  const yMax = Math.max(...y);
  const yMed = median(y);
  const wMin = Math.min(...w);
  const wMax = Math.max(...w);
  const wMed = median(w);
  const under = agencies.filter((a) => withFee(a) < COST_MEDIAN);
  const byArea = AREAS.map((ar) => ({ area: ar, list: agencies.filter((a) => a.area === ar), out: excluded.filter((a) => a.area === ar) }));
  const first = trend[0];
  const low = trend[1];
  const last = trend[trend.length - 1];
  const men = census.slice(0, 3).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(0, 3).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "墨田区の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          墨田区の結婚相談所：IBJ加盟の区内8件の1年総額は中央値414,500円、錦糸町・両国などの所在地と区民向けプラン
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月21日（相談所の料金、区と東京都の制度は同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />墨田区内のIBJ加盟の相談所は9件で、集計できた8件の1年総額の中央値は414,500円です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの墨田区のページの掲載は9件で、うち1件は集計対象外です（IBJの掲載が法人会員専用の1コースだけで、公式サイトの一般向けコースには税込・税別の表記がなく、税込の総額を確定できないため）。残る<strong>8件</strong>について、入会時初期費用・月会費12か月分・成婚料の合計は<strong>{yen(wMin)}〜{yen(wMax)}（中央値{yen(wMed)}）</strong>でした。隣接する江東区（18件・中央値462,000円）より{yen(462000 - wMed)}低い水準です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>所在地は<strong>錦糸町駅周辺が4件</strong>、両国駅・森下駅に近い千歳が2件、墨田・東向島が2件、本所が1件です。押上を所在地とする相談所の掲載はありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東向島のSWITCH MARRYには、公式サイトに<strong>墨田区在住の方向けのプラン</strong>（1年総額308,000円）があります。IBJのページには掲載されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>区主催の婚活イベントと結婚新生活支援事業の案内は、区の公式サイトで確認できませんでした。一方で、所得などの要件を満たす<strong>新婚世帯も対象になる家賃減額</strong>の制度（すみだセーフティネット住宅）があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の婚姻件数は<strong>{num(last.ward)}件</strong>で、2019年より{pct(first.ward, last.ward)}%増えました。都区部全体が{Math.abs(Number(pct(first.kubu, last.kubu))).toFixed(1)}%減となるなか、23区では台東区に次いで2番目に高い増加率です。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>墨田区で使える婚活の場と費用の一覧</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場</th><th className={th}>費用</th><th className={th}>対象・出会い方</th><th className={th}>2026年12月21日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>区内の結婚相談所<br />（IBJ掲載の9件）</td><td className={td}>1年総額 {yen(wMin)}〜{yen(wMax)}（成婚料込み・集計できた8件）</td><td className={td}>担当者の支援を受けてIBJの会員とお見合いをする</td><td className={td}>9件とも掲載中</td></tr>
                  <tr className={tr}><td className={td}>地域密着プラン<br />（SWITCH MARRY）</td><td className={td}>1年総額 {yen(withFee(otherPlans[0]))}（成婚料込み）</td><td className={td}>墨田区在住の方。区内で対面の面談が可能</td><td className={td}>公式サイトに掲載中</td></tr>
                  <tr className={tr}><td className={td}>TOKYO縁結び<br />（東京都）</td><td className={td}>登録料11,000円（2年間）</td><td className={td}>都内在住・在勤・在学の18歳以上の独身の方。AIによる紹介など</td><td className={td}>受付中。公式サイトに停止の告知なし</td></tr>
                  <tr className={tr}><td className={td}>お試し結婚相談<br />（東京都・JMIC）</td><td className={td}>無料</td><td className={td}>TOKYO縁結びの会員が加盟相談所のサービスを体験</td><td className={td}>2027年3月31日まで。毎月111名・先着順</td></tr>
                  <tr className={tr}><td className={td}>新春のベイエリアde縁結び<br />（東京都・江東区の共催）</td><td className={td}>参加費1,000円</td><td className={td}>都内在住・在勤・在学の18歳以上の独身の方。墨田区民も応募可能</td><td className={td}>2027年1月17日開催。1月6日まで申込受付（抽選）</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都墨田区のおすすめの結婚相談所一覧」</a>・<a href={SWITCH_URL} {...ext}>SWITCH MARRY「サービス・料金」</a>・<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={KOTO_EVENT_URL} {...ext}>江東区「新春のベイエリアde縁結び（婚活交流イベント）」</a>（いずれも2026年12月21日確認）。1年総額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>墨田区内の結婚相談所8件の料金（当サイト集計）</h2>
          <div className={body}>
            <p>
              IBJの公式サイトに墨田区の相談所として掲載されているのは、2026年12月21日時点で9件です。当サイトでは、各相談所のページにある全15プランの料金を確認しました。「1年総額」は入会時初期費用・月会費12か月分・成婚料の合計で、1年以内に成婚して退会した場合の目安です。IBJの掲載額が公式サイトと相違する場合は公式の額を採用し、IBJの元の額は後の節に注記しています。複数のプランがある相談所は、年齢や勤務先などの条件がなく短期向けでもないプランのうち、成婚料を除いた活動費が最も低いものを代表としました。並びは1年総額の低い順で、サービスの評価を示すものではありません。
            </p>
            <p>
              IBJの掲載は9件で、うち1件（Ｅ-東京ライフケアセンター）は集計対象外です。IBJの掲載が法人会員専用の1コースだけで、公式サイトの一般向けコースには税込・税別の表記がなく、税込の総額を確定できないためです。同社の料金は、表の後に別枠で掲載しています。次の表は、税込の総額を確認できた8件です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>最寄り駅・所在地</th><th className={th}>入会時初期費用</th><th className={th}>月会費</th><th className={th}>1年の活動費（成婚料別）</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.id} className={tr}><td className={td}><a href={ibj(a.id)} {...ext}>{a.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{a.plan}</span></td><td className={td}>{a.access}</td><td className={td}>{yen(a.init)}</td><td className={td}>{yen(a.month)}</td><td className={td}>{yen(yearly(a))}</td><td className={td}>{yen(a.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(a))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              8件の1年総額は{yen(wMin)}〜{yen(wMax)}で、中央値は{yen(wMed)}でした。項目ごとの中央値は、入会時初期費用{yen(median(agencies.map((a) => a.init)))}、月会費{yen(median(agencies.map((a) => a.month)))}、成婚料{yen(median(agencies.map((a) => a.fee)))}、成婚料を除いた1年の活動費{yen(yMed)}（{yen(yMin)}〜{yen(yMax)}）でした。入会時初期費用は8件とも100,000円未満で、33,000円〜99,000円に収まっています。
            </p>
            <p>
              当サイトが公式サイトで料金を確かめた<Link href="/knowledge/cost/" className="underline">24社の1年総額（成婚料込み・中央値{yen(COST_MEDIAN)}、125,400円〜807,400円）</Link>と比べると、墨田区内の8件の中央値は{yen(wMed - COST_MEDIAN)}高い水準です。{yen(COST_MEDIAN)}未満は8件中{under.length}件（{under.map((a) => a.name).join("・")}）でした。IBJの掲載額をもとに集計した近隣の区の中央値は、<Link href="/knowledge/koto/" className="underline">江東区</Link>が462,000円（18件）、<Link href="/knowledge/katsushika/" className="underline">葛飾区</Link>が499,000円（8件）で、墨田区は3区のなかで最も低くなっています。墨田区の8件をIBJの掲載額だけで集計した場合も、中央値は414,500円で変わりません。
            </p>
            <p>集計対象外としたＥ-東京ライフケアセンター（両国駅 徒歩8分・千歳）の料金は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>掲載元・コース</th><th className={th}>対象</th><th className={th}>入会時の費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料金</th><th className={th}>税の表記</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href="http://www.kan.jp.net/service.html" {...ext}>公式サイト</a><br /><span className="text-xs text-[#2C2C2C]/55">スタンダード会員</span></td><td className={td}>条件の記載なし</td><td className={td}>150,000円</td><td className={td}>10,000円</td><td className={td}>100,000円</td><td className={td}>10,000円</td><td className={td}>表記なし</td></tr>
                  <tr className={tr}><td className={td}><a href={ibj("06620")} {...ext}>IBJ</a><br /><span className="text-xs text-[#2C2C2C]/55">プラチナコース</span></td><td className={td}>法人会員専用</td><td className={td}>150,000円</td><td className={td}>11,000円</td><td className={td}>110,000円</td><td className={td}>11,000円</td><td className={td}>税込</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              公式サイトのスタンダード会員は、記載額のまま計算すると1年総額が370,000円ですが、税別の場合は消費税10%を加えて407,000円になります。入会前に税込の金額を同社へご確認ください。
            </p>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都墨田区のおすすめの結婚相談所一覧」</a>と各相談所ページ・公式サイトの料金ページ（次節以降に記載。いずれも2026年12月21日確認）。IBJの加盟店に限った集計で、他の連盟だけに加盟する区内の相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>墨田区在住の方向けのプランと、代表プラン以外の料金</h2>
          <div className={body}>
            <p>
              SWITCH MARRYは、公式サイトの「サービス・料金」で墨田区在住の方に向けた「地域密着プラン」を案内しています。初期費用38,000円（登録料10,000円・入会金10,000円・年間活動サポート費18,000円）、月会費10,000円、お見合い料0円、成婚料150,000円で、1年総額は{yen(withFee(otherPlans[0]))}です。通常の安心サポートプランとは、初期費用が20,000円、成婚料が50,000円異なります。区内での対面の面談、写真撮影の同行、同社が開く婚活パーティーへの参加にも対応しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>条件・支援の内容</th><th className={th}>入会時初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {otherPlans.map((p) => (
                    <tr key={p.name + p.plan} className={tr}><td className={td}>{p.name}<br /><span className="text-xs text-[#2C2C2C]/55">{p.plan}</span></td><td className={td}>{p.cond}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              29歳までの方は、P･A BridalのU29プラン（1年総額{yen(withFee(otherPlans[1]))}）も選択肢になります。両国結婚相談所 どす恋は、公式サイトで年収に合わせて費用を減額すると案内しており、年収500万円以上の方は記載どおりの金額としています。減額の幅は公表されていないため、無料相談での確認が必要です。Canael Partnersには、初期費用55,000円・月会費22,000円・成婚料165,000円の短期集中型エグゼクティブプランもありますが、短期での活動を想定した名称のため1年総額の比較からは除きました。
            </p>
            <p>
              P･A BridalのIBJのページには、保育士資格を持つ担当者がお見合い中に子どもを預かるサービスの記載があります。ひとり親の方の婚活は<Link href="/knowledge/single-mother/" className="underline">シングルマザーの婚活</Link>でも整理しています。
            </p>
            <p className={note}>出典：<a href={SWITCH_URL} {...ext}>SWITCH MARRY「サービス・料金」</a>・<a href="https://pabridal.net/service.html" {...ext}>P.A Bridal「サービス・料金」</a>・<a href="http://www.konkatsubymine.jp/plan" {...ext}>婚活サロンbymine「プラン・料金のご案内」</a>・<a href="http://www.dosukoi2022.jp/plan1" {...ext}>両国結婚相談所 どす恋「どす恋プラン」</a>・IBJの各相談所ページ（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>公式サイトとIBJの掲載額の相違（注記）</h2>
          <div className={body}>
            <p>
              各相談所のIBJのページには、料金情報が最新ではない可能性がある旨の注記があります。そこで、公式サイトの記載がある7件について料金を照合しました。はなえみ（1プラン）、P･A Bridal（3プラン）は金額が一致し、SWITCH MARRYの安心サポートプランも一致しています。残る4件には、次の相違や表記の違いがありました。相違がある場合、このページの集計には公式サイトの額を使っています。Ｅ-東京ライフケアセンターは集計対象外です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>公式サイトの掲載</th><th className={th}>IBJの掲載</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>ブライダルリード<br /><span className="text-xs text-[#2C2C2C]/55">リードコース</span></td><td className={td}>入会金55,000円・登録料44,000円・月会費17,600円・成婚料220,000円（1年総額530,200円）</td><td className={td}>初期費用77,000円・月会費14,300円・成婚料220,000円（1年総額468,600円）</td></tr>
                  <tr className={tr}><td className={td}>Ｅ-東京ライフケアセンター<br /><span className="text-xs text-[#2C2C2C]/55">法人会員専用コース（集計外）</span></td><td className={td}>入会金30,000円・月会費10,000円・成婚料100,000円（1年総額250,000円・税の表記なし）</td><td className={td}>初期費用150,000円・月会費11,000円・成婚料110,000円・お見合い費11,000円（1年総額392,000円・税込）</td></tr>
                  <tr className={tr}><td className={td}>婚活保健室<br /><span className="text-xs text-[#2C2C2C]/55">ライトプラン</span></td><td className={td}>お見合い料0円（初期費用・月会費・成婚料はIBJと一致）</td><td className={td}>お見合い料3,300円</td></tr>
                  <tr className={tr}><td className={td}>両国結婚相談所 どす恋<br /><span className="text-xs text-[#2C2C2C]/55">どす恋！応援プラン</span></td><td className={td}>料金の案内ページはIBJと同額で「税込」、プランの詳細ページは「税別」と表記。入会時に月会費2か月分を前払い</td><td className={td}>初期費用77,000円・月会費11,000円・成婚料220,000円（税込）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              表の法人会員専用コースは、同社と法人契約をした企業の従業員とその子女・兄弟が対象で、誰でも利用できるものではありません。公式サイトの「法人会員制度のお知らせ」では入会金30,000円・お見合い費用0円ですが、「サービス内容」の表では入会金0円・活動サポート費30,000円を取り消し線で2,020円に改めた表示（期間の記載なし）、お見合い料金10,000円となっています。また、成婚料とした100,000円は、表の見出しが「お見合い料金」と重複しているため、ほかの2コースの表をもとに判断したものです。税の扱いと現在の金額は、入会前に相談所へご確認ください。
            </p>
            <p>
              婚活保健室は、公式サイトで「婚活保健室コース」も案内しています。入会金33,000円・月会費5,500円・成婚料0円の6か月のコースで、合計は{yen(33000 + 5500 * 6)}です。月1回のカウンセリングや、アプリで活動中の方のプロフィール添削などが中心で、相談所への入会とは異なる位置づけのため、集計には含めていません。
            </p>
            <p className={note}>出典：<a href="https://bridal-lead.com/service/" {...ext}>ブライダルリード「サービス案内」</a>・<a href="http://www.kan.jp.net/infomation.html" {...ext}>Ｅ-東京ライフケアセンター「法人会員制度のお知らせ」</a>・<a href="http://www.kan.jp.net/service.html" {...ext}>同「サービス内容」</a>・<a href="http://www.konkatsubymine.jp/plan" {...ext}>婚活サロンbymine「プラン・料金のご案内」</a>・<a href="http://www.dosukoi2022.jp/plan" {...ext}>両国結婚相談所 どす恋「プラン・料金のご案内」</a>・<a href="https://www.wedding-s-hanaemi.com/40plan/" {...ext}>はなえみ「料金プラン」</a>・<a href="https://pabridal.net/service.html" {...ext}>P.A Bridal「サービス・料金」</a>・<a href={SWITCH_URL} {...ext}>SWITCH MARRY「サービス・料金」</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>錦糸町・両国・押上など、地域ごとの相談所の数</h2>
          <div className={body}>
            <p>
              IBJの掲載と各公式サイトの所在地をもとに、9件を区内の地域ごとに分けました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>件数</th><th className={th}>相談所</th><th className={th}>1年総額の幅</th></tr></thead>
                <tbody>
                  {byArea.map((g) => {
                    const t = g.list.map(withFee);
                    return (
                      <tr key={g.area} className={tr}><td className={td}>{g.area}</td><td className={td}>{g.list.length + g.out.length}件</td><td className={td}>{[...g.list, ...g.out].map((a) => a.name).join("、")}</td><td className={td}>{t.length > 1 ? `${yen(Math.min(...t))}〜${yen(Math.max(...t))}` : yen(t[0])}{g.out.length > 0 && "（Ｅ-東京ライフケアセンターは集計対象外）"}</td></tr>
                    );
                  })}
                  <tr className={tr}><td className={td}>押上</td><td className={td}>0件</td><td className={td}>IBJの掲載なし</td><td className={td}>―</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              錦糸町駅周辺の4件は、集計した8件のうち1年総額が最も低い相談所と最も高い相談所の両方を含み、差は{yen(wMax - wMin)}です。徒歩圏に複数の相談所があるため、無料相談で支援の内容を比べやすい地域といえます。両国結婚相談所 どす恋は名称に「両国」とありますが、公式サイトが案内する最寄り駅は森下駅（徒歩3分）です。
            </p>
            <p>
              押上やスカイツリー周辺にお住まいの方は、同じ区内の錦糸町や東向島の相談所のほか、オンライン面談や出張面談に対応する相談所も候補になります。IBJの相談所情報でオンライン面談を「可能」としているのは7件、出張面談を「可能」としているのは6件（はなえみ・P･A Bridal・どす恋・Canael Partners・婚活保健室・SWITCH MARRY）です。台東区側で探す場合は<Link href="/knowledge/ueno/" className="underline">上野の結婚相談所</Link>も参考になります。
            </p>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都墨田区のおすすめの結婚相談所一覧」</a>と各相談所ページの「相談所情報」、<a href="http://www.dosukoi2022.jp/access" {...ext}>両国結婚相談所 どす恋「概要情報」</a>・<a href="http://www.konkatsubymine.jp/access" {...ext}>婚活サロンbymine「概要情報」</a>（いずれも2026年12月21日確認）。地域の分類と集計は当サイトによるものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>墨田区の結婚支援と新婚世帯の住まいの制度</h2>
          <div className={body}>
            <p>
              墨田区の公式サイトには「結婚支援に関する案内」のページがありますが、内容は東京都の結婚支援ポータルサイトの紹介です。区の「結婚・離婚」のページにも、戸籍の届け出や婚姻届出の記念撮影コーナーなどが並び、区主催の婚活イベントの募集は確認できませんでした。
            </p>
            <p>
              新婚世帯の家賃や引越費用を補助する結婚新生活支援事業も、区の公式サイトに案内がありません。こども家庭庁が公表している令和8年度の交付金の活用状況（2026年6月25日現在）では、都内で結婚新生活支援事業が掲載されているのは立川市だけで、墨田区の事業の掲載はありません。東京都福祉局の区市町村実施事業の一覧（2026年12月15日更新）にも、墨田区は掲載されていません。
            </p>
            <p>
              婚活や結婚に関連する区の制度としては、次の2つがあります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>制度</th><th className={th}>対象</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>すみだセーフティネット住宅</td><td className={td}>住宅確保要配慮者（新婚世帯を含む）で、世帯の年間所得が1,896,000円以下の方。区内に引き続き1年以上住んでいることなどが要件</td><td className={td}>家賃を月額上限4万円、原則10年間減額</td></tr>
                  <tr className={tr}><td className={td}>同上（所得の上限の特例）</td><td className={td}>年間所得1,896,001円〜2,568,000円の新婚世帯。床面積40平方メートル以上の住戸に限る</td><td className={td}>減額の期間は最長3年間</td></tr>
                  <tr className={tr}><td className={td}>商店街チャレンジ戦略支援事業<br />（こども応援・婚活応援事業）</td><td className={td}>区内の商店会（個人は対象外）</td><td className={td}>婚活や結婚に関連するイベントの費用を9分の8以内、上限80万円で補助</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              すみだセーフティネット住宅の所得は、公営住宅法施行令に定める控除をした後の金額で、給与収入の額とは異なります。登録されている住宅は62戸で、錦糸町ハイタウン（江東橋）や伊六番館（押上）などが含まれます。2026年12月21日時点で募集中の住宅はなく、空室が出るたびに不定期で募集するため、区のフォームで募集情報の配信に登録しておく方法があります。減額される金額は、住宅の家賃と公営住宅並みの家賃との差額で決まり、毎年の収入認定で見直されます。
            </p>
            <p>
              商店会への補助は個人が受け取るものではありませんが、区内の商店街で婚活イベントが開かれる場合の財源になり得る制度です。東京都の交流イベントが区内で開かれた例もあり、2024年7月21日には東向島の向島百花園で、男女各10名程度・2部制、参加費1,000円の催しが行われる予定と発表されていました。
            </p>
            <p className={note}>出典：<a href={SUMIDA_SHIEN_URL} {...ext}>墨田区「結婚支援に関する案内」（2023年7月5日更新）</a>・<a href={SUMIDA_KEKKON_URL} {...ext}>同「結婚・離婚」</a>・<a href={SUMIDA_SN_URL} {...ext}>同「すみだセーフティネット住宅への入居を希望される方へ」（2026年12月18日更新）</a>・<a href={SUMIDA_SHOTEN_URL} {...ext}>同「商店街チャレンジ戦略支援事業」（2026年4月1日更新）</a>・<a href={CFA_R8_URL} {...ext}>こども家庭庁「地域少子化対策重点推進交付金 活用状況【東京都】」（PDF）</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」</a>・<a href={MUKOJIMA_URL} {...ext}>東京都 報道発表（2024年6月20日）</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>墨田区民も使える東京都の制度（TOKYO縁結び・お試し結婚相談）</h2>
          <div className={body}>
            <p>
              区が案内している東京都の結婚支援のうち、費用を抑えて始められるのがAIマッチングシステム「TOKYO縁結び」です。都内に在住・在勤・在学する18歳以上の独身の方が対象で、登録料11,000円（税込）を支払うと、活動開始日の翌月1日から2年間利用できます。月会費・お見合い料・成婚料はかかりません。写真撮影や書類の取得、お見合いや交際にかかる費用は自己負担です。店舗はなく、入会後の相談はZoom・メール・電話で受け付けています。累計入会申込数は約43,000人（2026年12月15日時点）と公表されています。
            </p>
            <p>
              TOKYO縁結びの会員は、日本結婚相手紹介サービス協議会（JMIC）の加盟相談所を無料で体験できる「お試し結婚相談」に参加できます。期間は2027年3月31日まで、1人1回・全888人（毎月111名・先着順）で、婚活相談やプロフィール作成の支援、無料お見合い1回などの内容です。区内の相談所の1年総額は代表プランで{yen(wMin)}からのため、入会を決める前に相談所の支援を試す機会になります。
            </p>
            <p>
              2026年12月は他県の結婚支援システムで停止が続いていますが、TOKYOふたりSTORYのお知らせ一覧に、12月21日時点でTOKYO縁結びの停止の告知はありませんでした。
            </p>
            <p className={note}>出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={FS_NEWS_URL} {...ext}>同「お知らせ一覧」</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>墨田区の婚姻件数：2019年から15.2%増、23区で2番目の増加率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>墨田区 婚姻件数</th><th className={th}>墨田区 出生数</th><th className={th}>都区部 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.ward)}件</td><td className={td}>{num(t.birth)}人</td><td className={td}>{num(t.kubu)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              墨田区の婚姻件数は2020年に{num(low.ward)}件まで減りましたが、その後は5年続けて増え、2025年は{num(last.ward)}件でした。2020年からの増加率は{pct(low.ward, last.ward)}%で、都区部全体（{pct(low.kubu, last.kubu)}%増）を大きく上回ります。2019年の件数を超えたのは23区のうち台東区（26.8%増）・墨田区（15.2%増）・中央区（4.2%増）・大田区（1.3%増）の4区だけです。23区での件数の順位も、2019年の13番目から2025年は10番目に上がりました。
            </p>
            <p>
              出生数は2019年の{num(first.birth)}人から2025年の{num(last.birth)}人へ{Math.abs(Number(pct(first.birth, last.birth)))}%減りましたが、都区部全体の15.2%減と比べると小さい減少です。婚姻件数は届出時の住所で数えるため、区外で出会った方も含まれます。転入や人口の増減の影響も受けるため、区内での出会いやすさを直接示す数字ではありません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（13東京都）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月21日確認）。増減率・順位は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>墨田区の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>墨田区の未婚者（男性／女性）</th><th className={th}>墨田区の未婚率（男性／女性）</th><th className={th}>特別区部（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.wM}／{c.wF}</td><td className={td}>{c.kM}／{c.kF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査をもとに算出すると、墨田区の未婚率は34歳までと35歳以降で傾向が分かれます。25〜34歳は男女とも特別区部を下回りますが、35〜49歳は男女とも特別区部を上回っています。女性の45〜49歳は24.9%で、特別区部より2.4ポイント、全国より7.3ポイント高い水準です。
            </p>
            <p>
              25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の{(men / women).toFixed(2)}倍です。同じ計算で江東区は1.11倍、葛飾区は1.22倍、特別区部は1.08倍、全国は1.29倍となり、墨田区は未婚の男女の人数が比較的近い区です。区内の相談所の会員構成はこの統計からは分からないため、面談で希望する年代の会員の状況を確認すると参考になります。全国の傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月21日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>True WealthとCanael Partnersは、IBJのページに公式サイトの記載がないため、料金の照合を行っていません。</li>
              <li>Ｅ-東京ライフケアセンターの公式サイトの金額が税込か税別か、法人会員の活動サポート費2,020円の表示が現在も有効かは、公開情報では確定できませんでした。ブライダルリードの「ヤングコース」の対象年齢も公式サイトに記載がありません。</li>
              <li>すみだセーフティネット住宅の対象となる「新婚世帯」の範囲（婚姻からの年数など）は、入居希望者向けのページに記載がありません。申込みの前に区の住宅課へご確認ください。</li>
              <li>商店会への婚活応援の補助を使って開かれたイベントの実績と今後の予定は、区の公式サイトで確認できませんでした。</li>
              <li>IBJ以外の連盟だけに加盟する区内の相談所の数と、TOKYO縁結びの会員のうち墨田区在住の方の人数は、公式情報では確認できませんでした。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/koto/" className={pill}>江東区の結婚相談所</Link>
            <Link href="/knowledge/katsushika/" className={pill}>葛飾区の結婚相談所</Link>
            <Link href="/knowledge/ueno/" className={pill}>上野の結婚相談所</Link>
            <Link href="/knowledge/akihabara/" className={pill}>秋葉原の結婚相談所</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/20s/" className={pill}>20代の婚活</Link>
            <Link href="/knowledge/single-mother/" className={pill}>シングルマザーの婚活</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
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

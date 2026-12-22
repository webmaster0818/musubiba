import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-21 確認）。
// ・区内の相談所9件：IBJ「東京都北区のおすすめの結婚相談所一覧」（https://www.ibjapan.com/area/tokyo/kita/ 「相談所数 9 件」・1ページ）と各相談所ページ（/area/tokyo/<id>/）の料金プラン欄（全24プラン・税込）
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（/knowledge/koto/・/knowledge/katsushika/・/knowledge/cost/ と同じ定義。お見合い料・オプションは含まない）。1年の活動費（成婚料別）= 入会時初期費用 + 月会費×12
//   代表プラン：年齢・職業などの条件がないプランのうち1年の活動費が最も低いもの。短期・お試しのプランはIBJの料金プラン欄に掲載なし（Grand bonheur のお試し入会は公式サイトの制度で、集計に含めていない）
//   公式サイトと相違がある場合は公式の額を採用（該当は LAVIEN TOKYO の1件）
//   元の行は ibj_plans.csv（全プラン）・ibj_shop_summary.csv（代表プラン）。集計は scripts/ibjplans.py
// ・公式料金との照合：ichigo-ichien15.com/price/（通常・仲人紹介限定の金額が一致。4ヶ月目以降の月会費は5,000〜10,000円の段階式）、mariage-yumirai.com/service（3プラン一致）、3miraie.com（3プラン一致）、grandbonheur.jp/feature/（3プラン一致）、e-musubi.com（3プラン一致）
//   lavien-tokyo.jp/plan/ は「充実サポートプラン」入会金110,000円・月会費20,000円・成婚料220,000円のみの掲載で、IBJ の 80,000円・10,000円・150,000円（1年総額350,000円）と相違 → 公式の額（1年総額570,000円）を代表値に採用
// ・北区の婚活イベント「マッチング料理教室」（2026年12月5日・申込終了）：北区「【北区本気の婚活支援】マッチング料理教室」（ページ番号1026869・2026年10月20日更新）。「区として初めて」「第一弾」：北区の報道発表（atpress 2496515）
// ・地域少子化対策重点推進交付金の令和8年度 区市町村実施事業に北区の「婚活支援イベント」「北区若者meeting」：東京都福祉局（2026年12月15日更新）
// ・当初予算「若者支援・活躍応援事業費」12,270千円（新規）に（仮称）若者婚活イベントの開催を含む：北区「令和8年度 予算の概要」
// ・結婚新生活支援の掲載なし：北区「住まいに関する支援・助成」（ページ番号1009223）。親子住まいる応援事業（ページ番号1009225・2026年11月2日更新）
// ・独身証明書 300円・戸籍係のみ・北区に住民登録があれば本籍が区外でも発行：北区「独身証明書」（ページ番号1001544・2025年12月2日更新）
// ・TOKYO縁結び（約43,000人・令和8年12月15日時点、入会条件、登録料11,000円、翌月1日から2年間）：TOKYOふたりSTORY「AIマッチングシステム」。月会費等なし・実店舗なし・専任担当なし・申込件数：同「よくあるご質問」。お試し結婚相談（TOKYO縁結び会員が対象）：同ページ。停止告知なし：同トップのお知らせ
// ・新春のベイエリアde縁結び（2027年1月17日）：江東区（ページ番号40505・2026年12月18日更新）
// ・民間24社の1年総額（成婚料込み）：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）
// ・婚姻件数・出生数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（13東京都）「13117北区」「都区部」行
//   e-Stat statInfId 2019=000031981469 / 2020=000032118492 / 2021=000032235733 / 2022=000040101486 / 2023=000040207079 / 2024=000040320341 / 2025=000040503605（fileKind=1）
//   増減率・23区中の順位は当サイト算出（vital_rows.csv・scripts/stats.py）
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係「不詳」）で当サイト算出（census_calc.csv・census_23ku.csv）

const IBJ_LIST_URL = "https://www.ibjapan.com/area/tokyo/kita/";
const ibj = (id: string) => `https://www.ibjapan.com/area/tokyo/${id}/`;
const KITA = "https://www.city.kita.lg.jp";
const KITA_EVENT_URL = `${KITA}/living/counseling/1018867/1026869.html`;
const KITA_PRESS_URL = "https://www.atpress.ne.jp/news/2496515";
const KITA_BUDGET_URL = `${KITA}/_res/projects/default_project/_page_/001/014/485/r8gaiyou.pdf`;
const KITA_HOUSING_URL = `${KITA}/living/housing/1009223/index.html`;
const KITA_OYAKO_URL = `${KITA}/living/housing/1009223/1009225.html`;
const KITA_DOKUSHIN_URL = `${KITA}/living/registration/1001590/1001530/1001536/1001544.html`;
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

// IBJの東京都北区のページに掲載された9件の代表プラン（2026-12-21・税込・1年総額の低い順）。LAVIEN TOKYO は公式サイトの額。apply は1か月に申し込めるお見合いの件数
const agencies = [
  { name: "Mariage 結未来", id: "30206", area: "十条", access: "十条駅 徒歩5分・東十条駅 徒歩6分", plan: "スタンダードプラン", init: 55000, month: 9900, fee: 185000, apply: "150件" },
  { name: "THReeミライエ", id: "45660", area: "浮間（北赤羽）", access: "北赤羽駅 徒歩2分", plan: "スタンダードプラン", init: 60000, month: 9900, fee: 220000, apply: "100件" },
  { name: "いちご一縁", id: "00635", area: "赤羽", access: "赤羽駅 徒歩3分", plan: "仲人紹介限定コース（システム検索なし）", init: 45000, month: 10000, fee: 240000, apply: "50件" },
  { name: "婚活心理研究所", id: "33318", area: "赤羽", access: "赤羽駅 徒歩4分（赤羽南）", plan: "ライトプラン", init: 66000, month: 13500, fee: 188000, apply: "30件" },
  { name: "Grand bonheur", id: "64410", area: "赤羽", access: "赤羽駅 徒歩7分・赤羽岩淵駅 徒歩5分", plan: "スタンダードプラン", init: 88000, month: 11000, fee: 220000, apply: "100件" },
  { name: "Gentle Familia", id: "38203", area: "赤羽", access: "赤羽（町名のみ掲載）", plan: "スタンダードプラン", init: 110000, month: 11000, fee: 220000, apply: "20件" },
  { name: "結婚相談所 ふたりの絆", id: "73011", area: "志茂", access: "志茂（町名のみ掲載）", plan: "スタンダードプラン", init: 110000, month: 13500, fee: 220000, apply: "50件" },
  { name: "e-musubi", id: "76857", area: "赤羽", access: "赤羽駅 徒歩5分", plan: "ライトプラン（お見合い料1回1,650円）", init: 132000, month: 16500, fee: 165000, apply: "記載なし" },
  { name: "LAVIEN TOKYO（ラヴィアン東京）", id: "23403", area: "上中里", access: "上中里（町名のみ掲載）", plan: "充実サポートプラン（公式サイトの料金。IBJの掲載額とは相違）", init: 110000, month: 20000, fee: 220000, apply: "100件" },
];

// 同じ9件のうち、年齢・職業の条件がつくプラン（IBJ掲載額・1年総額の低い順）
const condPlans = [
  { name: "結婚相談所 ふたりの絆", plan: "20代婚活応援プラン", cond: "契約日時点で20代", init: 55000, month: 8800, fee: 110000 },
  { name: "Grand bonheur", plan: "20代応援プラン", cond: "29歳までに入会", init: 66000, month: 9900, fee: 110000 },
  { name: "Mariage 結未来", plan: "20代限定プラン", cond: "20代（30歳になる月からスタンダードプランの月会費・成婚料に移行）", init: 44000, month: 7700, fee: 165000 },
  { name: "いちご一縁", plan: "20代コース", cond: "20代のうちに活動を開始", init: 60000, month: 10000, fee: 180000 },
  { name: "Gentle Familia", plan: "有資格者応援プラン", cond: "資格職に就いている方", init: 55000, month: 11000, fee: 220000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（13東京都）
const trend = [
  { year: 2019, ward: 2385, birth: 2713, kubu: 67298 },
  { year: 2020, ward: 2094, birth: 2683, kubu: 57796 },
  { year: 2021, ward: 1984, birth: 2548, kubu: 54381 },
  { year: 2022, ward: 2177, birth: 2379, kubu: 59211 },
  { year: 2023, ward: 2031, birth: 2257, kubu: 56920 },
  { year: 2024, ward: 2216, birth: 2249, kubu: 61219 },
  { year: 2025, ward: 2292, birth: 2264, kubu: 63920 },
];

// 令和2年国勢調査 第4-3表から算出（未婚者数は北区、rankM・rankF は23区で未婚率が高い順）
const census = [
  { age: "25〜29歳", uM: 11075, uF: 9517, wM: "80.2%", wF: "71.0%", kM: "77.0%", kF: "69.5%", jM: "72.9%", jF: "62.4%", rankM: 4, rankF: 7 },
  { age: "30〜34歳", uM: 8149, uF: 5950, wM: "57.4%", wF: "45.0%", kM: "48.7%", kF: "40.9%", jM: "47.4%", jF: "35.2%", rankM: 2, rankF: 5 },
  { age: "35〜39歳", uM: 6165, uF: 4059, wM: "44.0%", wF: "32.7%", kM: "34.0%", kF: "27.6%", jM: "34.5%", jF: "23.6%", rankM: 1, rankF: 4 },
  { age: "40〜44歳", uM: 5489, uF: 3515, wM: "39.9%", wF: "28.6%", kM: "28.3%", kF: "23.3%", jM: "29.1%", jF: "19.4%", rankM: 1, rankF: 3 },
  { age: "45〜49歳", uM: 5800, uF: 3780, wM: "40.0%", wF: "28.5%", kM: "27.5%", kF: "22.5%", jM: "27.2%", jF: "17.6%", rankM: 1, rankF: 2 },
];

const COST_MEDIAN = 399200;
const AREAS = ["赤羽", "志茂", "浮間（北赤羽）", "十条", "上中里"];

export const metadata: Metadata = {
  title: "東京都北区の結婚相談所｜区内9件の1年総額は中央値440,000円、赤羽・十条など所在地別の料金と区の婚活事業",
  description:
    "東京都北区の結婚相談所について、IBJに掲載された区内9件の料金を集計しました（成婚料込みの1年総額は358,800〜570,000円・中央値440,000円）。赤羽5件ほか所在地別の料金、公式サイトとの照合結果、北区が2026年に初めて実施した婚活イベント、未婚率も整理しています。",
  alternates: { canonical: "/knowledge/kita/" },
};

const faqs = [
  {
    q: "東京都北区内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの東京都北区のページに掲載されている9件の代表プランについて、入会時の支払い・月会費12か月分・成婚料を合計した1年総額は358,800円〜570,000円、中央値は440,000円です（当サイト算出・税込）。IBJの掲載額と公式サイトの料金に相違がある1件は、公式サイトの額を採用しています。お見合い料やオプションは含まないため、入会前に各相談所で最新の料金をご確認ください。",
  },
  {
    q: "赤羽・王子・田端に結婚相談所はありますか？",
    a: "IBJの東京都北区のページでは、赤羽・赤羽南に5件、志茂・浮間・十条仲原・上中里に各1件が掲載されています。王子と田端を所在地とする相談所の掲載は、2026年12月21日時点でありませんでした。9件ともオンライン面談に、7件が出張面談に対応しているため、王子や田端にお住まいの方も区内の相談所を利用できます。",
  },
  {
    q: "北区が主催する婚活イベントはありますか？",
    a: "北区は2026年12月5日に、区として初めての婚活イベント「マッチング料理教室」を赤羽文化センターで実施する計画を発表し、11月12日に申込みを締め切りました。対象は区内在住・在勤・在学の20歳〜39歳の独身の方、定員は男女それぞれ10人、費用は3,000円です。2026年12月21日時点で、次回の募集は区の公式サイトに掲載されていません。",
  },
  {
    q: "結婚相談所の入会に必要な独身証明書は北区で取得できますか？",
    a: "取得できます。手数料は1通300円で、北区役所の戸籍係（第二庁舎2階）だけで発行しており、区民事務所では取り扱っていません。請求できるのは本人のみです。本籍が北区以外の方も、北区に住民登録があれば当面の間は窓口で発行を受けられますが、受付は午後4時までです。郵便で請求する場合は、本籍のある区市町村への請求が必要です。",
  },
  {
    q: "東京都北区の未婚率は高いですか？",
    a: "令和2年国勢調査をもとに当サイトが算出すると、北区の未婚率は男女とも25〜49歳のすべての年代で特別区部を上回っています。男性の35〜39歳（44.0%）、40〜44歳（39.9%）、45〜49歳（40.0%）は、いずれも23区で最も高い値です。25〜39歳の未婚者は男性25,389人、女性19,526人で、男性は女性の1.30倍でした。",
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
  headline: "東京都北区の結婚相談所：IBJに掲載された区内9件の料金と所在地、公式料金との照合、区の婚活事業、婚姻件数と未婚率",
  description:
    "IBJに掲載された東京都北区内の結婚相談所9件の料金と所在地、公式サイトとの照合結果、北区の婚活イベント、独身証明書の取得方法、東京都のTOKYO縁結び、人口動態統計の婚姻件数、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kita/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "東京都北区の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/kita/" },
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

export default function KnowledgeKita() {
  const y = agencies.map(yearly);
  const w = agencies.map(withFee);
  const yMin = Math.min(...y);
  const yMax = Math.max(...y);
  const yMed = median(y);
  const wMin = Math.min(...w);
  const wMax = Math.max(...w);
  const wMed = median(w);
  const under = agencies.filter((a) => withFee(a) < COST_MEDIAN);
  const byArea = AREAS.map((ar) => ({ area: ar, list: agencies.filter((a) => a.area === ar) }));
  const akabane = byArea[0].list.map(withFee);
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
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "東京都北区の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          東京都北区の結婚相談所：IBJ加盟の区内9件の1年総額は中央値440,000円、赤羽に5件が所在
        </h1>
        <p className="text-xs text-[#8B8580] mb-4">最終更新: 2026年12月21日（相談所の料金、北区と東京都の事業は同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>
        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-6">
          本ページは、<strong>東京都北区</strong>（赤羽・王子・十条・田端など）の結婚相談所と公的な結婚支援についてまとめたものです。大阪市・札幌市・名古屋市など、他の市にある北区の情報は含みません。
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />北区内のIBJ加盟の相談所は9件で、1年以内に成婚した場合の総額の中央値は440,000円です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの東京都北区のページに掲載された<strong>9件</strong>について、入会時の支払い・月会費12か月分・成婚料の合計は<strong>{yen(wMin)}〜{yen(wMax)}（中央値{yen(wMed)}）</strong>でした。IBJの掲載額と公式サイトの料金に相違がある1件は、公式サイトの額で計算しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>所在地は<strong>赤羽に5件</strong>、志茂・浮間（北赤羽駅）・十条・上中里に各1件です。王子と田端を所在地とする掲載はありませんが、9件ともオンライン面談に対応しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>北区は2026年12月5日開催の<strong>区として初めての婚活イベント</strong>「マッチング料理教室」（20〜39歳・男女各10人・3,000円）を募集しました。申込みは終了しており、次回の募集は12月21日時点で掲載されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>北区の<strong>35〜49歳の男性の未婚率は23区で最も高く</strong>、男女とも25〜49歳のすべての年代で特別区部を上回っています（令和2年国勢調査から当サイト算出）。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>東京都北区で利用できる結婚相談と婚活支援</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>対象・内容</th><th className={th}>2026年12月21日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>区内の結婚相談所<br />（IBJ掲載の9件）</td><td className={td}>1年総額 {yen(wMin)}〜{yen(wMax)}（成婚料込み）</td><td className={td}>担当者の支援を受けてIBJの会員とお見合いをする</td><td className={td}>9件とも掲載中</td></tr>
                  <tr className={tr}><td className={td}>マッチング料理教室<br />（北区）</td><td className={td}>3,000円</td><td className={td}>区内在住・在勤・在学の20歳〜39歳の独身の方。男女それぞれ10人</td><td className={td}>申込終了（2026年12月5日の回）。次回の掲載なし</td></tr>
                  <tr className={tr}><td className={td}>TOKYO縁結び<br />（東京都）</td><td className={td}>登録料11,000円（2年間）</td><td className={td}>都内在住・在勤・在学の18歳以上。AIによる紹介と自分での検索</td><td className={td}>受付中。公式サイトに停止の告知なし</td></tr>
                  <tr className={tr}><td className={td}>お試し結婚相談<br />（東京都・JMIC）</td><td className={td}>参加費無料（TOKYO縁結びへの会員登録が必要）</td><td className={td}>結婚相談所のサービスの体験（婚活相談・プロフィール作成、コースにより無料お見合い1回）</td><td className={td}>2027年3月31日まで。毎月111名・先着順</td></tr>
                  <tr className={tr}><td className={td}>新春のベイエリアde縁結び<br />（江東区・東京都の共催）</td><td className={td}>1,000円</td><td className={td}>都内在住・在勤・在学の18歳以上の独身の方（北区民も対象）</td><td className={td}>2027年1月17日開催。1月6日まで申込受付</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都北区の結婚相談所一覧」</a>・<a href={KITA_EVENT_URL} {...ext}>東京都北区「マッチング料理教室」</a>・<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={KOTO_EVENT_URL} {...ext}>江東区「新春のベイエリアde縁結び（婚活交流イベント）」</a>（いずれも2026年12月21日確認）。1年総額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>北区内の結婚相談所9件の料金（当サイト集計）</h2>
          <div className={body}>
            <p>
              2026年12月21日時点で、IBJの公式サイトに東京都北区の相談所として掲載されているのは9件です。各相談所のページに掲載された全24プランのうち、年齢や職業などの条件がなく、成婚料を除いた活動費が最も低いプランを1件ずつ選んで比較しました。公式サイトと相違がある場合は公式の額を採用しています（該当はLAVIEN TOKYOの1件）。「1年総額」は、入会時の支払い・月会費12か月分・成婚料の合計で、入会から1年で成婚した場合の目安です。並びは1年総額の低い順で、サービスの評価を示すものではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>最寄り駅・所在地</th><th className={th}>入会時の支払い</th><th className={th}>月会費</th><th className={th}>1年の活動費（成婚料別）</th><th className={th}>成婚料</th><th className={th}>1年総額</th><th className={th}>お見合いの申込み（月）</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.id} className={tr}><td className={td}><a href={ibj(a.id)} {...ext}>{a.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{a.plan}</span></td><td className={td}>{a.access}</td><td className={td}>{yen(a.init)}</td><td className={td}>{yen(a.month)}</td><td className={td}>{yen(yearly(a))}</td><td className={td}>{yen(a.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(a))}</td><td className={td}>{a.apply}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              9件の中央値は、入会時の支払い{yen(median(agencies.map((a) => a.init)))}、月会費{yen(median(agencies.map((a) => a.month)))}、成婚料{yen(median(agencies.map((a) => a.fee)))}、成婚料を除いた1年の活動費{yen(yMed)}（{yen(yMin)}〜{yen(yMax)}）でした。活動費と1年総額では順番が変わります。いちご一縁の仲人紹介限定コースは活動費が{yen(yMin)}と9件で最も低い一方、成婚料は240,000円と最も高く、1年総額では低い方から3番目です。e-musubiのライトプランは成婚料が165,000円と9件で最も低い一方、入会時の支払いが132,000円と最も高く、1年総額では2番目に高くなっています。1年総額が最も高いLAVIEN TOKYOは、月会費が20,000円と9件で最も高く、月2回のライフコーチングなどを含むプランです。
            </p>
            <p>
              1か月に申し込めるお見合いの件数にも、記載のある8件で20件から150件まで差があります。自分から多く申し込みたい方は、金額とあわせて申込件数の上限を確認すると、サービスの違いを把握しやすくなります。
            </p>
            <p>
              当サイトが公式サイトで料金を確認した<Link href="/knowledge/cost/" className="underline">全国の民間24社の1年総額（成婚料込み・中央値{yen(COST_MEDIAN)}、125,400円〜807,400円）</Link>と比べると、北区内9件の中央値{yen(wMed)}は{yen(wMed - COST_MEDIAN)}高い水準です。{yen(COST_MEDIAN)}を下回るのは{under.length}件（{under.map((a) => a.name).join("・")}）でした。
            </p>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都北区の結婚相談所一覧」</a>と各相談所ページの「料金プラン」、<a href="https://lavien-tokyo.jp/plan/" {...ext}>LAVIEN TOKYO「料金プラン」</a>（いずれも2026年12月21日確認・税込）。合計・中央値は当サイトが算出したものです。IBJの加盟店に限った集計で、他の連盟だけに加盟する区内の相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>公式サイトの料金との照合結果</h2>
          <div className={body}>
            <p>
              IBJの各相談所のページには、料金情報が最新ではない可能性がある旨の注記があります。そこで、IBJに公式サイトの記載がある6件について、公式サイトの料金と照合しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>照合結果</th><th className={th}>公式サイトで分かる補足</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href="https://lavien-tokyo.jp/plan/" {...ext}>LAVIEN TOKYO</a></td><td className={td}><strong>相違あり</strong>（公式の額を採用）</td><td className={td}>公式サイトに掲載されているのは「充実サポートプラン」のみで、入会金110,000円・月会費20,000円・成婚料220,000円（1年総額570,000円に相当）</td></tr>
                  <tr className={tr}><td className={td}><a href="https://ichigo-ichien15.com/price/" {...ext}>いちご一縁</a></td><td className={td}>通常・仲人紹介限定の2コースとも一致</td><td className={td}>月会費は4か月目以降5,000〜10,000円の段階式。成婚料は入会時29歳以下180,000円、30〜34歳220,000円</td></tr>
                  <tr className={tr}><td className={td}><a href="https://mariage-yumirai.com/service" {...ext}>Mariage 結未来</a></td><td className={td}>3プランとも一致</td><td className={td}>スタンダードプランの初期費用の内訳は入会金33,000円・登録料22,000円</td></tr>
                  <tr className={tr}><td className={td}><a href="https://3miraie.com/" {...ext}>THReeミライエ</a></td><td className={td}>3プランとも一致</td><td className={td}>全プランでお見合い費は無料。併設サロンの施術などの実費は別途</td></tr>
                  <tr className={tr}><td className={td}><a href="https://www.grandbonheur.jp/feature/" {...ext}>Grand bonheur</a></td><td className={td}>3プランとも一致</td><td className={td}>お見合いが成立するまで初期費用なし、月会費のみで利用できる「お試し入会制度」がある</td></tr>
                  <tr className={tr}><td className={td}><a href="https://www.e-musubi.com/" {...ext}>e-musubi</a></td><td className={td}>3プランとも一致</td><td className={td}>全プランでお見合い1回につき1,650円がかかる</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              LAVIEN TOKYOは、IBJのページではスタンダードプラン（入会時80,000円・月会費10,000円・成婚料150,000円、1年総額350,000円に相当）を掲載しており、公式サイトの額より1年総額で220,000円低くなっています。本ページの表と集計には公式サイトの額を使用しています。IBJに掲載されたプランで現在も入会できるかは公開情報から確認できないため、無料相談の際にご確認ください。
            </p>
            <p>
              いちご一縁は、4か月目以降の月会費が最も低い5,000円で続いた場合、仲人紹介限定コースの1年総額は360,000円となり、表の金額より45,000円低くなります。段階の決まり方は公式サイトの料金ページに記載がないため、入会前の面談で確認することをおすすめします。
            </p>
            <p className={note}>出典：表内の各公式サイト（いずれも2026年12月21日確認・税込）。差額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>赤羽・志茂・浮間・十条・上中里の所在地別の料金</h2>
          <div className={body}>
            <p>
              9件をIBJに掲載された住所で分けると、次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>所在地</th><th className={th}>件数</th><th className={th}>相談所</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {byArea.map((g) => {
                    const t = g.list.map(withFee);
                    return (
                      <tr key={g.area} className={tr}><td className={td}>{g.area}</td><td className={td}>{g.list.length}件</td><td className={td}>{g.list.map((a) => a.name).join("、")}</td><td className={td}>{t.length > 1 ? `${yen(Math.min(...t))}〜${yen(Math.max(...t))}（中央値${yen(median(t))}）` : yen(t[0])}</td></tr>
                    );
                  })}
                  <tr className={tr}><td className={td}>王子・田端・東十条・滝野川など</td><td className={td}>0件</td><td className={td}>IBJの掲載なし</td><td className={td}>−</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              <strong>赤羽</strong>の5件は1年総額の中央値が{yen(median(akabane))}で、区内9件の中央値と同じ金額です。十条と浮間の各1件は400,000円を下回り、上中里の1件は9件で最も高い570,000円です。赤羽の5件のうち、いちご一縁とe-musubiは同じ建物（赤羽1-7-9 第一葉山ビル4階）を住所としています。Gentle Familia、ふたりの絆、LAVIEN TOKYOの3件は町名までの掲載のため、面談場所を事前に確認する必要があります。
            </p>
            <p>
              <strong>王子・田端</strong>の周辺で探す場合、IBJの掲載で最も近いのは上中里のLAVIEN TOKYOです（JR京浜東北線の上中里駅は王子駅と田端駅の間にあります）。十条仲原のMariage 結未来は、十条駅から徒歩5分、東十条駅から徒歩6分と案内しています。また、9件ともオンライン面談に対応し、婚活心理研究所とふたりの絆を除く7件は出張面談にも対応しているため、所在地が離れていても相談できます。
            </p>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都北区の結婚相談所一覧」</a>と各相談所ページの「相談所情報」（2026年12月21日確認）。所在地の分類と集計は当サイトによるもので、赤羽には赤羽南を含みます。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>20代・資格職の方が対象の割安なプラン</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>条件</th><th className={th}>入会時の支払い</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {condPlans.map((p) => (
                    <tr key={p.name + p.plan} className={tr}><td className={td}>{p.name}<br /><span className="text-xs text-[#2C2C2C]/55">{p.plan}</span></td><td className={td}>{p.cond}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20代を対象とするプランは9件中4件にあり、1年総額は270,600円〜360,000円です。同じ相談所の代表プランと比べた差は、ふたりの絆が221,400円、Grand bonheurが145,200円、Mariage 結未来が57,400円、いちご一縁が45,000円でした。前の2件は成婚料が220,000円から110,000円に下がるため、差が大きくなっています。年齢を判定する時点は相談所によって異なり、30歳が近い方は契約日と活動開始日のどちらが基準になるかを確認する必要があります。20代の婚活の進め方は<Link href="/knowledge/20s/" className="underline">20代の婚活</Link>で整理しています。
            </p>
            <p className={note}>出典：IBJの各相談所ページの「料金プラン」（2026年12月21日確認・税込）。差額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>北区の婚活イベント「マッチング料理教室」と若者支援</h2>
          <div className={body}>
            <p>
              北区は2026年に、区として初めてとなる婚活イベント「マッチング料理教室～この冬、新しい出会いを～」の参加者を募集しました。区内の飲食店のシェフを講師に迎え、料理を通じて交流する内容で、担当は若者未来づくり応援担当課です。概要は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <tbody>
                  <tr className={tr}><th className={`${th} text-left`}>日時</th><td className={td}>2026年12月5日（土） 午後1時30分〜午後4時30分</td></tr>
                  <tr className={tr}><th className={`${th} text-left`}>会場</th><td className={td}>赤羽文化センター 料理室（赤羽駅西口駅前 パルロード2の3階）</td></tr>
                  <tr className={tr}><th className={`${th} text-left`}>対象</th><td className={td}>区内在住・在勤・在学の20歳〜39歳の独身の方</td></tr>
                  <tr className={tr}><th className={`${th} text-left`}>定員・費用</th><td className={td}>男女それぞれ10人（申込多数の場合は抽選）・3,000円</td></tr>
                  <tr className={tr}><th className={`${th} text-left`}>申込み</th><td className={td}>2026年11月12日に締切（終了）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              このイベントは、東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業に、北区の「婚活支援イベント」として掲載されています。区の令和8年度予算では、新規の「若者支援・活躍応援事業費」1,227万円に含まれる5つの取組の一つに位置付けられており、婚活イベント単独の金額は示されていません。北区は報道発表で今回を「第一弾」と説明していますが、2026年12月21日時点で次回の募集は区の公式サイトに掲載されていません。40歳以上の方は対象外のため、下記の東京都の事業や民間の相談所が選択肢になります。
            </p>
            <p>
              結婚新生活支援事業（新婚世帯の家賃や引越費用などの補助）の案内は、北区の「住まいに関する支援・助成」のページに掲載されていません。結婚後の住まいに関する制度としては、親と近居または同居するために区内で住宅を取得する際の登記費用を、20万円を上限に助成する「親子住まいる応援事業」があります。18歳未満の子どもがいる世帯のほか、申請年度の4月1日時点で夫婦のいずれかが40歳未満の世帯も対象です。床面積55平方メートル以上などの要件があり、登記の手続きより前に申請する必要があります。
            </p>
            <p className={note}>出典：<a href={KITA_EVENT_URL} {...ext}>東京都北区「【北区本気の婚活支援】マッチング料理教室」（2026年10月20日更新）</a>・<a href={KITA_PRESS_URL} {...ext}>東京都北区の報道発表（アットプレス掲載）</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年12月15日更新）</a>・<a href={KITA_BUDGET_URL} {...ext}>東京都北区「令和8年度 予算の概要」（PDF）</a>・<a href={KITA_HOUSING_URL} {...ext}>同「住まいに関する支援・助成」</a>・<a href={KITA_OYAKO_URL} {...ext}>同「親子住まいる応援事業」（2026年11月2日更新）</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>入会に必要な独身証明書を北区で取得する方法</h2>
          <div className={body}>
            <p>
              独身証明書は現在婚姻していないことを証明する書類で、結婚相談所への入会時に利用され、TOKYO縁結びの会員登録でも提出が必要です。北区での取得方法は次のとおりです。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>窓口：</strong>北区役所の戸籍係（第二庁舎2階）のみです。区民事務所では取り扱っていません。</li>
              <li><strong>受付時間：</strong>月曜日から金曜日（祝日・年末年始を除く）の午前8時30分〜午後5時です。本籍が北区外の方は午後4時までです。</li>
              <li><strong>手数料と請求者：</strong>1通300円で、請求できるのは本人のみです。代理人は請求できません。</li>
              <li><strong>本籍が北区以外の方：</strong>当面の間、北区に住民登録があれば窓口で発行を受けられます。郵便で請求する場合は、本籍のある区市町村に請求します。</li>
            </ul>
            <p>
              なお、TOKYO縁結びに提出する独身証明書は、発行日から3か月以内のものに限られます。戸籍抄本・謄本で代えることもできます。
            </p>
            <p className={note}>出典：<a href={KITA_DOKUSHIN_URL} {...ext}>東京都北区「独身証明書」（2025年12月2日更新）</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>TOKYOふたりSTORY「よくあるご質問」</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>北区民が利用できる東京都の結婚支援</h2>
          <div className={body}>
            <p>
              東京都のAIマッチングシステム「TOKYO縁結び」には、都内に在住・在勤・在学する18歳以上の独身の方が入会できます。登録料は11,000円（税込）で、活動を始めた日の翌月1日から2年間利用でき、月会費・お見合い料・成婚料はかかりません。累計入会申込数は約43,000人（2026年12月15日時点）です。
            </p>
            <p>
              民間の相談所との主な違いは、専任の担当者がつかないことと、申込みの件数です。AIによる紹介は月に最大4名、自分で検索しての申込みは月に6名までで、北区内の相談所の代表プラン（月20〜150件）より少なくなっています。実店舗はなく、入会後の相談はZoom・メール・電話で行います。費用を抑えて自分で進めたい方はTOKYO縁結び、担当者の支援を受けて多くの方に申し込みたい方は相談所、という選び方が考えられます。
            </p>
            <p>
              相談所の支援を事前に体験したい場合は、東京都が日本結婚相手紹介サービス協議会（JMIC）と連携して行う「お試し結婚相談」があります。参加費は無料で、1人1回、2027年3月31日まで利用できますが、対象はTOKYO縁結びの会員です。会員登録の際に上記の登録料がかかる点にご注意ください。
            </p>
            <p>
              2026年12月21日時点で、TOKYOふたりSTORYの公式サイトのトップページに掲載されたお知らせに、TOKYO縁結びの停止に関する告知はありませんでした。
            </p>
            <p className={note}>出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={FS_TOP_URL} {...ext}>同 トップページ</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>北区の年代別の未婚率：35〜49歳の男性は23区で最も高い</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>北区の未婚者（男性／女性）</th><th className={th}>北区の未婚率（男性／女性）</th><th className={th}>23区での順位（男性／女性）</th><th className={th}>特別区部（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.wM}／{c.wF}</td><td className={td}>{c.rankM}位／{c.rankF}位</td><td className={td}>{c.kM}／{c.kF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査をもとに算出すると、北区の未婚率は男女とも25〜49歳のすべての年代で特別区部と全国を上回っています。男性は35〜39歳・40〜44歳・45〜49歳の3つの年代で23区の1位で、45〜49歳は40.0%と特別区部（27.5%）より12.5ポイント高い値です。女性も40〜44歳が3位、45〜49歳が2位と、年齢が上がるほど順位が高くなっています。
            </p>
            <p>
              25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の{(men / women).toFixed(2)}倍です。同じ計算で特別区部は1.08倍、全国は1.29倍で、北区は23区の中で千代田区（1.34倍）に次いで男性の比率が高い区です。区内に限らず都内全体でお相手を探せるサービスを選ぶと、この偏りの影響を受けにくくなります。全国の傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月21日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。順位は未婚率の高い順です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>北区の婚姻件数：2025年は{num(last.ward)}件で2年連続の増加</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>北区 婚姻件数</th><th className={th}>北区 出生数</th><th className={th}>都区部 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.ward)}件</td><td className={td}>{num(t.birth)}人</td><td className={td}>{num(t.kubu)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              北区の婚姻件数は2021年の{num(low.ward)}件を底に増減を経て、2025年は{num(last.ward)}件（23区中15番目）でした。2021年からの増加率は{pct(low.ward, last.ward)}%で、都区部全体（{pct(low.kubu, last.kubu)}%）をやや下回ります。2019年と比べると{Math.abs(Number(pct(first.ward, last.ward)))}%少なく、都区部全体の減少率（{Math.abs(Number(pct(first.kubu, last.kubu)))}%）より小さい減少です。
            </p>
            <p>
              出生数は2019年の{num(first.birth)}人から2024年の2,249人まで毎年減少し、2025年は{num(last.birth)}人とわずかに増えました。婚姻件数には人口や年齢構成の変化も影響するため、区内での出会いやすさを直接示すものではありません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（13東京都）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月21日確認）。増減率・順位は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>LAVIEN TOKYOについて、IBJに掲載されたスタンダードプランで現在も入会できるかは確認できませんでした。</li>
              <li>婚活心理研究所・Gentle Familia・ふたりの絆は、IBJのページに公式サイトの記載がないため、公式料金との照合を行っていません。</li>
              <li>e-musubiの1か月のお見合い申込件数と、Gentle Familia・Mariage 結未来のお見合い料は、IBJの料金プラン欄に記載がありません。</li>
              <li>北区の「マッチング料理教室」の当日の参加人数やマッチングの結果、次回の開催予定は、区の公式サイトで確認できませんでした。</li>
              <li>IBJ以外の連盟だけに加盟する区内の相談所の数と、TOKYO縁結びの会員のうち北区在住の方の人数は、公式情報では確認できませんでした。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kitasenju/" className={pill}>北千住の結婚相談所</Link>
            <Link href="/knowledge/ueno/" className={pill}>上野の結婚相談所</Link>
            <Link href="/knowledge/nerima/" className={pill}>練馬区の結婚相談所</Link>
            <Link href="/knowledge/itabashi/" className={pill}>板橋区の結婚相談所</Link>
            <Link href="/knowledge/nakano/" className={pill}>中野の結婚相談所</Link>
            <Link href="/knowledge/koto/" className={pill}>江東区の結婚相談所</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活</Link>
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

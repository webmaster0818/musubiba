import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-23 確認）。
// ・区内の相談所12件：IBJ「東京都板橋区のおすすめの結婚相談所一覧」（https://www.ibjapan.com/area/tokyo/itabashi/ 「相談所数 12 件」・1ページ）と各相談所ページ（/area/tokyo/<id>/）の料金プラン欄（全29プラン・税込）
//   1年総額 = 入会時の支払い + 月会費×12 + 成婚料（/knowledge/kita/・/knowledge/nerima/・/knowledge/cost/ と同じ定義。お見合い料・オプションは含まない）
//   代表プラン：年齢・職業などの条件がないプランのうち、成婚料を除いた1年の活動費が最も低いもの。マリッジスタートは全プランが条件つきのため30代応援プラン、BEAR BRIDGE は公式でライト=20代向け・スタンダード=30代40代向けのためスタンダード。短期・お試しプランの掲載なし（星しるべの体験パックは公式サイトの別サービスで集計外）
//   公式と相違がある2件（エトワール・ケンマリアージュ）は公式の額。元の行は ibj_plans.csv・ibj_shop_summary.csv（scripts/shopsummary.py）
// ・公式料金：marriage-start.com/service-price、hoshi-shirube.com/price.html、mariageharmony.com/plan、plus-designbridal.com/plan/、bearbridge-tokyo.com/service-price、kenmariage.hp.peraichi.com、yuisakura-tokyo.com/service、etoile-fortune.com/service（plumeria-konkatsu.jp は接続できず未照合）
// ・5地域と町丁名の対応：板橋区「板橋区行政基礎資料」（平成26年8月）PDF 8ページ
// ・区の結婚相談所（昭和23年開設・昭和27年条例・昭和40年条例廃止、その後は生活館と区民相談室）：板橋区公文書館「電子展示室65号」（ページ番号1009242・2020年1月25日更新）。現在の相談種目11種：「区民相談室」（ページ番号1002130・2026年12月3日更新）に結婚相談の掲載なし
// ・令和8年度 地域少子化対策重点推進交付金の板橋区実施事業2件：東京都福祉局（2026年12月15日更新）
// ・ドラム缶ピザDE婚活in八ケ岳：広報いたばし 2025年4月26日号8面・2024年6月1日号4面。2026年度の掲載なし：広報いたばし令和8年度の各号の見出し（12月19日号まで）、itabashi-yatsugatake.com のイベント・お知らせ
// ・多世代住み替え支援事業（ページ番号1062629・2026年12月14日更新）、独身証明書（ページ番号1035174・2026年3月6日更新）、結婚記念カード（ページ番号1001583・2022年1月19日更新）
// ・TOKYO縁結び（約43,000人・令和8年12月15日時点、登録料11,000円、2年間、紹介月4名・申込月6名）、お試し結婚相談：TOKYOふたりSTORY 各ページ
// ・新春のベイエリアde縁結び：江東区（ページ番号40505・2026年12月18日更新）
// ・婚姻件数・出生数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（13東京都）
//   e-Stat statInfId 2019=000031981469 / 2020=000032118492 / 2021=000032235733 / 2022=000040101486 / 2023=000040207079 / 2024=000040320341 / 2025=000040503605（fileKind=1）→ vital_rows.csv
// ・未婚率：総務省統計局「令和7年国勢調査に関する不詳補完値」第4-3表（statInfId=000040506666・2026-09-29公開・国籍総数）。未婚÷総数で当サイト算出 → census.csv・census_ratio.csv（scripts/stats.py）

const IBJ_LIST_URL = "https://www.ibjapan.com/area/tokyo/itabashi/";
const ibj = (id: string) => `https://www.ibjapan.com/area/tokyo/${id}/`;
const ITA = "https://www.city.itabashi.tokyo.jp";
const ITA_REGION_URL = `${ITA}/_res/projects/default_project/_page_/001/010/639/attach_64010_10.pdf`;
const ITA_HISTORY_URL = `${ITA}/kusei/shiryo/koubunsho/ichiran/1009242.html`;
const ITA_SOUDAN_URL = `${ITA}/tetsuduki/soudan/kumin/1002130.html`;
const ITA_TASEDAI_URL = `${ITA}/tetsuduki/sumai/soudan/1062629.html`;
const ITA_DOKUSHIN_URL = `${ITA}/tetsuduki/koseki/shomeisho/1035174.html`;
const ITA_CARD_URL = `${ITA}/tetsuduki/koseki/koseki/1001583.html`;
const ITA_KOHO25_URL = `${ITA}/koho/1057119/1057675/1057680.html`;
const ITA_KOHO24_URL = `${ITA}/koho/1052086/1052996/1053000.html`;
const ITA_KOHO_IDX_URL = `${ITA}/koho/1062992/index.html`;
const ITA_NIGIWAI_URL = `${ITA}/_res/projects/default_project/_page_/001/015/682/5080601nigiwainoarumati.pdf`;
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const KOTO_EVENT_URL = "https://www.city.koto.lg.jp/105000/lifesupport/konnkatu.html";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const FS_TOP_URL = `${FS}/`;
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503605";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981469";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506666";

// 代表プラン（2026-12-23・税込・1年総額の低い順）。omiai はお見合い1回の料金（null=記載なし）、apply は1か月に申し込める件数
const agencies = [
  { name: "結婚相談所 阿闍梨", id: "14340", region: "志村地域", place: "志村（本蓮沼駅・志村坂上駅 各徒歩7分）", plan: "カジュアルプラン", init: 77000, month: 5500, fee: 220000, omiai: 5000, apply: 10 },
  { name: "結桜-YUISAKURA-", id: "60662", region: "志村地域", place: "前野町（ときわ台駅 徒歩15分以上）", plan: "花芽プラン", init: 50000, month: 10000, fee: 200000, omiai: 0, apply: 20 },
  { name: "星しるべ", id: "13408", region: "板橋地域", place: "向原（町名のみ掲載）", plan: "相談所プラン", init: 60000, month: 12000, fee: 200000, omiai: 0, apply: 30 },
  { name: "リエナ結婚相談所", id: "55259", region: "志村地域", place: "泉町（町名のみ掲載）", plan: "ライトプラン", init: 55000, month: 11000, fee: 220000, omiai: null, apply: 10 },
  { name: "エトワール結婚相談所・フォーチュン", id: "66012", region: "志村地域", place: "大原町（本蓮沼駅 徒歩5分）", plan: "カジュアルプラン（公式サイトの料金。IBJの掲載額とは相違）", init: 77000, month: 11000, fee: 220000, omiai: 5000, apply: 10 },
  { name: "Plus Design Bridal", id: "39845", region: "板橋地域", place: "板橋（町名のみ掲載）", plan: "マイペースプラン", init: 88000, month: 9900, fee: 242000, omiai: 3300, apply: 30 },
  { name: "マリッジスタート", id: "44398", region: "小茂根", place: "小茂根（町名のみ掲載）", plan: "30代応援プラン（全プランに年齢・職業の対象あり）", init: 110000, month: 11000, fee: 220000, omiai: 0, apply: 100 },
  { name: "結の彩", id: "95722", region: "板橋地域", place: "本町（町名のみ掲載）", plan: "スタンダードコース", init: 110000, month: 11000, fee: 220000, omiai: null, apply: 50 },
  { name: "婚活サロン ケンマリアージュ", id: "83677", region: "高島平地域", place: "新河岸（新高島平駅 徒歩9分）", plan: "スタンダードコース（公式サイトの料金。IBJの掲載額とは相違）", init: 121000, month: 13200, fee: 220000, omiai: 0, apply: 30 },
  { name: "マリアージュ・ハーモニー", id: "35587", region: "常盤台地域", place: "南常盤台（最寄り駅の掲載なし）", plan: "Mariage Harmony プラン", init: 110000, month: 16500, fee: 220000, omiai: 0, apply: 60 },
  { name: "BEAR BRIDGE 結婚相談所", id: "99698", region: "志村地域", place: "西台（町名のみ掲載）", plan: "スタンダードプラン（公式サイトでは30代・40代向け）", init: 132000, month: 13200, fee: 250000, omiai: 0, apply: 30 },
  { name: "Plumeria", id: "66295", region: "志村地域", place: "小豆沢（町名のみ掲載）", plan: "成果報酬型プラン", init: 66000, month: 16500, fee: 319000, omiai: null, apply: 100 },
];

// 年齢・職業の対象があるプラン（1年総額の低い順）
const condPlans = [
  { name: "結桜-YUISAKURA-", plan: "20代限定", cond: "20代（公式サイトのみに掲載）", init: 30000, month: 8000, fee: 150000 },
  { name: "結桜-YUISAKURA-", plan: "60歳以上限定", cond: "60歳以上（公式サイトのみに掲載。お見合い料1回3,000円）", init: 30000, month: 10000, fee: 200000 },
  { name: "マリッジスタート", plan: "20代応援プラン", cond: "20代", init: 55000, month: 11000, fee: 220000 },
  { name: "マリッジスタート", plan: "公務員限定プラン", cond: "公務員", init: 88000, month: 11000, fee: 220000 },
  { name: "Plumeria", plan: "U29プラン", cond: "20代", init: 77000, month: 16500, fee: 187000 },
  { name: "Plus Design Bridal", plan: "アクティブプラン 20代応援", cond: "入会時20〜29歳", init: 88000, month: 14300, fee: 220000 },
  { name: "BEAR BRIDGE 結婚相談所", plan: "ライトプラン", cond: "20代向け（公式サイトの料金。IBJの月会費は11,000円）", init: 110000, month: 12000, fee: 250000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（13東京都）
const trend = [
  { year: 2019, ward: 3598, birth: 4027, kubu: 67298 },
  { year: 2020, ward: 3013, birth: 3862, kubu: 57796 },
  { year: 2021, ward: 2915, birth: 3675, kubu: 54381 },
  { year: 2022, ward: 3166, birth: 3392, kubu: 59211 },
  { year: 2023, ward: 3052, birth: 3220, kubu: 56920 },
  { year: 2024, ward: 3198, birth: 3166, kubu: 61219 },
  { year: 2025, ward: 3273, birth: 3256, kubu: 63920 },
];

// 令和7年国勢調査 不詳補完値 第4-3表から算出（uM・uF は板橋区の未婚者数、rankM・rankF は23区で未婚率が高い順）
const census = [
  { age: "25〜29歳", uM: 20774, uF: 21364, wM: "83.1%", wF: "79.2%", kM: "83.7%", kF: "78.1%", jM: "77.1%", jF: "68.9%", rankM: 14, rankF: 9 },
  { age: "30〜34歳", uM: 13229, uF: 12585, wM: "61.4%", wF: "56.2%", kM: "61.2%", kF: "53.2%", jM: "53.8%", jF: "41.9%", rankM: 11, rankF: 6 },
  { age: "35〜39歳", uM: 9496, uF: 8048, wM: "49.2%", wF: "41.7%", kM: "47.8%", kF: "39.8%", jM: "41.7%", jF: "29.7%", rankM: 8, rankF: 8 },
  { age: "40〜44歳", uM: 8247, uF: 5949, wM: "40.7%", wF: "30.8%", kM: "38.9%", kF: "31.1%", jM: "34.4%", jF: "23.1%", rankM: 7, rankF: 13 },
  { age: "45〜49歳", uM: 7960, uF: 5414, wM: "36.7%", wF: "26.7%", kM: "34.3%", kF: "27.8%", jM: "30.6%", jF: "20.4%", rankM: 6, rankF: 15 },
];

// 隣接区との比較。相談所の件数・中央値は当サイトの各区ページ、婚姻件数・未婚者は本ページと同じ統計から算出
const neighbors = [
  { name: "板橋区", href: "", shops: "12件・455,400円", m: 3273, uM: 43499, uF: 41997 },
  { name: "北区", href: "/knowledge/kita/", shops: "9件・440,000円", m: 2292, uM: 28524, uF: 23190 },
  { name: "練馬区", href: "/knowledge/nerima/", shops: "15件・448,000円", m: 3923, uM: 45859, uF: 46984 },
  { name: "豊島区", href: "", shops: "29件・料金は未集計", m: 2007, uM: 30535, uF: 26035 },
];

const COST_MEDIAN = 399200;
const REGIONS = [
  { name: "志村地域", towns: "志村・前野町・泉町・大原町・西台・小豆沢" },
  { name: "板橋地域", towns: "板橋・本町・向原" },
  { name: "小茂根", towns: "丁目により板橋地域または常盤台地域" },
  { name: "常盤台地域", towns: "南常盤台" },
  { name: "高島平地域", towns: "新河岸" },
];

export const metadata: Metadata = {
  title: "板橋区の結婚相談所｜IBJ加盟の区内12件の1年総額は中央値455,400円、志村・板橋・高島平など所在地別の料金",
  description:
    "板橋区の結婚相談所について、IBJに掲載された区内12件の料金を集計しました（成婚料込みの1年総額は363,000〜583,000円・中央値455,400円）。所在地別の料金、公式サイトとの照合結果、区の結婚支援の状況、TOKYO縁結び、未婚率も整理しています。",
  alternates: { canonical: "/knowledge/itabashi/" },
};

const faqs = [
  {
    q: "板橋区の結婚相談所の料金はどのくらいですか？",
    a: "IBJの板橋区のページに掲載されている12件の代表プランについて、入会時の支払い・月会費12か月分・成婚料を合計した1年総額は363,000円〜583,000円、中央値は455,400円です（当サイト算出・税込）。IBJの掲載額と公式サイトの料金に相違がある2件は、公式サイトの額を採用しています。お見合い料やオプションは含まないため、入会前に各相談所で最新の料金をご確認ください。",
  },
  {
    q: "大山・成増・高島平に結婚相談所はありますか？",
    a: "2026年12月23日時点で、IBJの板橋区のページに大山・成増・高島平を町名とする相談所の掲載はありません。近い所在地では、大山と同じ板橋地域に3件（板橋・本町・向原）、高島平地域の新河岸に1件（新高島平駅から徒歩9分）があります。12件ともオンライン面談に、9件が出張面談に対応しています。",
  },
  {
    q: "板橋区の婚活イベントはありますか？",
    a: "区立の宿泊施設「八ケ岳荘」で、33〜45歳の独身の方を対象とする「ドラム缶ピザDE婚活in八ケ岳」が2025年5月25日の開催で募集されました。2026年度の募集は、2026年12月23日時点で広報いたばしの見出しと八ケ岳荘の公式サイトに確認できませんでした。東京都の交流イベントには、都内在住の独身の方として板橋区民も参加できます。",
  },
  {
    q: "板橋区役所で結婚相談を受けられますか？",
    a: "板橋区は1948年に区役所内へ結婚相談所を開設した歴史がありますが、2026年12月3日更新の「区民相談室」のページに掲載された11種目の相談に、結婚相談は含まれていません。結婚相手の紹介を希望する方は、東京都のTOKYO縁結びや民間の相談所が選択肢になります。",
  },
  {
    q: "板橋区に結婚新生活支援の補助金はありますか？",
    a: "2026年12月23日時点で、板橋区の公式サイトに結婚新生活支援事業の案内は確認できませんでした。関連する制度として、18歳以下の子どもがいる世帯などが区内の親世帯と近居・同居するための費用を20万円まで助成する「多世代住み替え支援事業」がありますが、子どものいない新婚世帯は原則として対象外です。",
  },
  {
    q: "結婚相談所の入会に必要な独身証明書は板橋区で取得できますか？",
    a: "取得できます。手数料は1通300円で、区役所1階の戸籍住民課証明係と各区民事務所で請求できます。請求できるのは本人のみです。本籍が板橋区以外の方も、顔写真付きの公的な本人確認書類を提示すれば請求できますが、火曜日の夜間と日曜日の開庁時は受け付けていません。",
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
  headline: "板橋区の結婚相談所：IBJ加盟の区内12件の1年総額と所在地、公式料金との照合、区と東京都の結婚支援、婚姻件数と未婚率",
  description:
    "IBJに掲載された板橋区内の結婚相談所12件の料金と所在地、公式サイトとの照合結果、板橋区の結婚支援の状況、独身証明書の取得方法、東京都のTOKYO縁結び、人口動態統計の婚姻件数、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/itabashi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "板橋区の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/itabashi/" },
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

export default function KnowledgeItabashi() {
  const y = agencies.map(yearly);
  const w = agencies.map(withFee);
  const wMin = Math.min(...w);
  const wMax = Math.max(...w);
  const wMed = median(w);
  const under = agencies.filter((a) => withFee(a) < COST_MEDIAN);
  const byRegion = REGIONS.map((r) => ({ ...r, list: agencies.filter((a) => a.region === r.name) }));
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
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "板橋区の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          板橋区の結婚相談所：IBJ加盟の区内12件の1年総額は中央値455,400円、半数の6件が志村地域に所在
        </h1>
        <p className="text-xs text-[#8B8580] mb-4">最終更新: 2026年12月23日（相談所の料金、板橋区と東京都の事業は同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和7年国勢調査の不詳補完値から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />板橋区内のIBJ加盟の相談所は12件で、1年以内に成婚した場合の総額は{yen(wMin)}〜{yen(wMax)}です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>入会時の支払い・月会費12か月分・成婚料を合計した1年総額の<strong>中央値は{yen(wMed)}</strong>です。最も低いのは結婚相談所 阿闍梨（{yen(wMin)}・お見合い料は1回5,000円）、次いで結桜（370,000円・お見合い料なし）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>所在地は<strong>志村地域に6件</strong>、板橋地域に3件、小茂根・南常盤台・新河岸（新高島平駅）に各1件です。大山・成増・高島平を町名とする掲載はありませんが、12件ともオンライン面談に対応しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>費用を抑える方法としては、東京都の<strong>TOKYO縁結び（登録料11,000円で2年間）</strong>を板橋区民も利用できます。専任の担当者はつきません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>板橋区関連の婚活イベントは、区立八ケ岳荘での催しが2024年と2025年に募集されました。<strong>2026年度の募集と、結婚新生活支援事業の案内は確認できませんでした</strong>。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>板橋区内の結婚相談所12件の料金一覧（当サイト集計）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>所在地・最寄り駅</th><th className={th}>入会時の支払い</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th><th className={th}>お見合い料（1回）</th><th className={th}>申込み（月）</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.id} className={tr}><td className={`${td} min-w-[180px]`}><a href={ibj(a.id)} {...ext}>{a.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{a.plan}</span></td><td className={td}>{a.place}</td><td className={td}>{yen(a.init)}</td><td className={td}>{yen(a.month)}</td><td className={td}>{yen(a.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(a))}</td><td className={td}>{a.omiai === null ? "記載なし" : a.omiai === 0 ? "無料" : yen(a.omiai)}</td><td className={td}>{a.apply}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2026年12月23日時点で、IBJの公式サイトに板橋区の相談所として掲載されているのは12件です。掲載された全29プランのうち、年齢や職業などの条件がなく、成婚料を除いた1年の活動費が最も低いプランを1件ずつ選びました。マリッジスタートは全プランに対象が定められているため、30代応援プランを用いています。並びは1年総額の低い順で、サービスの評価を示すものではありません。
            </p>
            <p>
              12件の中央値は、入会時の支払い{yen(median(agencies.map((a) => a.init)))}、月会費{yen(median(agencies.map((a) => a.month)))}、成婚料{yen(median(agencies.map((a) => a.fee)))}、成婚料を除いた1年の活動費{yen(median(y))}でした。Plumeriaは初期費用を抑えた成果報酬型プランを選んだため、成婚料が319,000円と最も高くなっています。同社のスタンダードプラン（入会時121,000円・月会費16,500円・成婚料253,000円）の1年総額は572,000円で、1年で成婚した場合は成果報酬型より11,000円低い計算です。
            </p>
            <p>
              当サイトが公式サイトで料金を確認した<Link href="/knowledge/cost/" className="underline">全国の民間24社のうち、3項目を公表している22社の1年総額は125,400円〜807,400円（中央値{yen(COST_MEDIAN)}）</Link>です。板橋区内12件の中央値{yen(wMed)}はこれを{yen(wMed - COST_MEDIAN)}上回り、{yen(COST_MEDIAN)}を下回るのは{under.length}件（{under.map((a) => a.name).join("・")}）でした。
            </p>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都板橋区の結婚相談所一覧」</a>と各相談所ページの「料金プラン」、「公式サイトの料金との照合結果」に掲載した各公式サイト（いずれも2026年12月23日確認・税込）。合計・中央値は当サイトが算出したものです。申込み件数は、公式サイトに記載がある場合は公式の件数です。IBJの加盟店に限った集計で、他の連盟だけに加盟する区内の相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>お見合い料を含めた場合の総額の違い</h2>
          <div className={body}>
            <p>
              お見合い料が1回ごとにかかるプランは、お見合いの回数によって総額が変わります。月1回、1年で12回お見合いをした場合の総額は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>お見合い料（1回）</th><th className={th}>1年総額（お見合い料なし）</th><th className={th}>12回分を加えた総額</th></tr></thead>
                <tbody>
                  {agencies.filter((a) => a.omiai).map((a) => (
                    <tr key={a.id} className={tr}><td className={`${td} min-w-[160px]`}>{a.name}</td><td className={td}>{yen(a.omiai ?? 0)}</td><td className={td}>{yen(withFee(a))}</td><td className={`${td} font-medium`}>{yen(withFee(a) + (a.omiai ?? 0) * 12)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              阿闍梨のカジュアルプランは1年総額が最も低い一方、12回分のお見合い料を加えると423,000円となり、お見合い料が無料の結桜（370,000円）や星しるべ（404,000円）を上回ります。同じ阿闍梨でも、スタンダードプラン（1年総額462,000円）はお見合い料が無料です。1年に20回お見合いをするとカジュアルプランの総額は463,000円となり、スタンダードプランを上回ります。
            </p>
            <p className={note}>出典：IBJの各相談所ページの「料金プラン」、エトワール結婚相談所・フォーチュンとPlus Design Bridalの公式サイト（いずれも2026年12月23日確認・税込）。総額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>志村・板橋・常盤台・高島平・赤塚の所在地別の料金</h2>
          <div className={body}>
            <p>
              板橋区の資料では、区内を板橋・常盤台・志村・赤塚・高島平の5地域に分けています。IBJに掲載された住所の町名をこの区分に当てはめると、次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>相談所の町名</th><th className={th}>件数</th><th className={th}>相談所</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {byRegion.map((g) => {
                    const t = g.list.map(withFee);
                    return (
                      <tr key={g.name} className={tr}><td className={`${td} min-w-[90px]`}>{g.name}</td><td className={td}>{g.towns}</td><td className={td}>{g.list.length}件</td><td className={td}>{g.list.map((a) => a.name).join("、")}</td><td className={td}>{t.length > 1 ? `${yen(Math.min(...t))}〜${yen(Math.max(...t))}（中央値${yen(median(t))}）` : yen(t[0])}</td></tr>
                    );
                  })}
                  <tr className={tr}><td className={td}>赤塚地域</td><td className={td}>成増・赤塚・徳丸など</td><td className={td}>0件</td><td className={td}>IBJの掲載なし</td><td className={td}>−</td></tr>
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>板橋・大山：</strong>板橋地域の3件は町名までの掲載です。大山町・大山東町などを所在地とする掲載はありませんが、同じ板橋地域の板橋・本町・向原に相談所があります。</li>
              <li><strong>志村・本蓮沼：</strong>駅からの所要時間が掲載されているのは、阿闍梨（本蓮沼駅・志村坂上駅から各徒歩7分）とエトワール（本蓮沼駅から徒歩5分）です。いずれも都営三田線の沿線です。</li>
              <li><strong>高島平：</strong>新河岸のケンマリアージュが、新高島平駅から徒歩9分と案内しています。</li>
              <li><strong>成増・赤塚：</strong>赤塚地域を所在地とする掲載は確認できませんでした。オンライン面談か、出張面談に対応する相談所が候補になります。</li>
            </ul>
            <p>
              面談の方法は、12件すべてがオンラインに対応し、マリッジスタート・結桜・結の彩を除く9件が出張面談にも対応しています。町名までの掲載となっている相談所では、対面で面談できる場所を事前に確認する必要があります。
            </p>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都板橋区の結婚相談所一覧」</a>と各相談所ページの「相談所情報」、<a href={ITA_REGION_URL} {...ext}>板橋区「板橋区行政基礎資料」（2014年8月・PDF）</a>（いずれも2026年12月23日確認）。地域への分類と集計は当サイトによるものです。西台は大部分が志村地域のため志村地域に含めましたが、西台二丁目・三丁目の一部は赤塚地域に区分されています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>公式サイトの料金との照合結果</h2>
          <div className={body}>
            <p>
              IBJに公式サイトの記載がある9件のうち、公式サイトを閲覧できた8件について料金を照合しました。代表プランの額は6件で一致し、2件に相違がありました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>照合結果</th><th className={th}>公式サイトで確認した内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href="https://etoile-fortune.com/service" {...ext}>エトワール結婚相談所・フォーチュン</a></td><td className={td}><strong>相違あり</strong>（公式の額を採用）</td><td className={td}>カジュアルプランの成婚料は220,000円（IBJは120,000円）。IBJの額で計算すると1年総額は329,000円で、公式の429,000円より100,000円低い</td></tr>
                  <tr className={tr}><td className={td}><a href="https://kenmariage.hp.peraichi.com/" {...ext}>婚活サロン ケンマリアージュ</a></td><td className={td}><strong>相違あり</strong>（公式の額を採用）</td><td className={td}>入会時は入会金110,000円と登録料11,000円の合計121,000円（IBJのスタンダードプランは110,000円）。IBJにある「ご紹介プラン」は公式サイトに掲載なし</td></tr>
                  <tr className={tr}><td className={td}><a href="https://bearbridge-tokyo.com/service-price" {...ext}>BEAR BRIDGE 結婚相談所</a></td><td className={td}>スタンダードプランは一致</td><td className={td}>ライトプランは20代向けで、月会費は12,000円（IBJは11,000円）</td></tr>
                  <tr className={tr}><td className={td}><a href="https://hoshi-shirube.com/price.html" {...ext}>星しるべ</a></td><td className={td}>一致</td><td className={td}>1年活動して成婚した場合の目安を404,000円と掲載。申込みは月30件まで（IBJは20件）</td></tr>
                  <tr className={tr}><td className={td}><a href="https://yuisakura-tokyo.com/service" {...ext}>結桜-YUISAKURA-</a></td><td className={td}>3プランとも一致</td><td className={td}>花芽プランの入会時の内訳は登録料30,000円・活動サポート費20,000円。定期面談は年0回</td></tr>
                  <tr className={tr}><td className={td}><a href="https://plus-designbridal.com/plan/" {...ext}>Plus Design Bridal</a></td><td className={td}>3プランとも一致</td><td className={td}>マイペースプランは1〜2年以内の成婚を目指す内容で、面談は3か月に1回</td></tr>
                  <tr className={tr}><td className={td}><a href="https://marriage-start.com/service-price" {...ext}>マリッジスタート</a></td><td className={td}>3プランとも一致</td><td className={td}>定期面談は月1〜2回。40代以上を対象に明記したプランは掲載なし</td></tr>
                  <tr className={tr}><td className={td}><a href="https://www.mariageharmony.com/plan" {...ext}>マリアージュ・ハーモニー</a></td><td className={td}>一致</td><td className={td}>入会金55,000円・登録料55,000円。申込みは月60件（IBJは100件）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              最も注意が必要なのは成婚料の相違です。エトワールは、IBJの掲載額だけで比べると12件で最も低くなりますが、公式サイトの額では低い方から5番目です。結桜の花芽プランは、入会時の支払いが低い代わりに定期面談が含まれていません。金額とあわせて面談の回数を確認すると、プランの違いを把握しやすくなります。
            </p>
            <p className={note}>出典：表内の各公式サイトとIBJの各相談所ページ（いずれも2026年12月23日確認・税込）。差額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>20代・60歳以上・公務員の方が対象のプラン</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>対象</th><th className={th}>入会時の支払い</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {condPlans.map((p) => (
                    <tr key={p.name + p.plan} className={tr}><td className={`${td} min-w-[170px]`}>{p.name}<br /><span className="text-xs text-[#2C2C2C]/55">{p.plan}</span></td><td className={td}>{p.cond}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20代向けのプランは5件の相談所にあり、1年総額は276,000円〜504,000円です。最も低い結桜の20代限定プランは、申込みが月10件までで、IBJのページには掲載されていません。結桜の公式サイトには、ひとり親の方を対象とするプランの欄もあります。20代の婚活の進め方は<Link href="/knowledge/20s/" className="underline">20代の婚活</Link>で整理しています。
            </p>
            <p className={note}>出典：IBJの各相談所ページの「料金プラン」、<a href="https://yuisakura-tokyo.com/service" {...ext}>結桜「サービス・料金」</a>・<a href="https://bearbridge-tokyo.com/service-price" {...ext}>BEAR BRIDGE「サービス・料金」</a>（いずれも2026年12月23日確認・税込）。1年総額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>板橋区の婚活イベント・結婚支援の状況</h2>
          <div className={body}>
            <p>
              板橋区の広報紙では、長野県富士見町にある区立の宿泊施設「八ケ岳荘」での婚活イベント「ドラム缶ピザDE婚活in八ケ岳」が、2024年と2025年に案内されていました。2025年の概要は次のとおりで、いずれの回も終了しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <tbody>
                  <tr className={tr}><th className={`${th} text-left whitespace-nowrap`}>日時</th><td className={td}>2025年5月25日（日）午前10時集合・午後5時15分解散予定（前年は2024年6月23日）</td></tr>
                  <tr className={tr}><th className={`${th} text-left whitespace-nowrap`}>対象・定員</th><td className={td}>33〜45歳の独身の方。男女各12人（抽選）</td></tr>
                  <tr className={tr}><th className={`${th} text-left whitespace-nowrap`}>費用</th><td className={td}>区内在住・在勤の方7,000円、区外の方7,500円</td></tr>
                  <tr className={tr}><th className={`${th} text-left whitespace-nowrap`}>内容</th><td className={td}>ドラム缶ピザづくり、森の散歩、コーヒータイムなど</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2026年度については、広報いたばしの2026年12月19日号までの見出しと、八ケ岳荘の公式サイトのイベント・お知らせのページに、婚活イベントの掲載を確認できませんでした。次回の予定は八ケ岳荘（電話0266-66-2323）への確認が必要です。また、区の補助金の要綱には、商店街などが婚活や結婚に関連したイベントを実施する場合の「婚活応援事業」が定められており、商店街が主催者となる場合もあります。
            </p>
            <p>
              新婚世帯の家賃や引越費用を補助する結婚新生活支援事業は、2026年12月23日時点で区の公式サイトに案内を確認できませんでした。東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の実施事業でも、板橋区の事業は「いたばしグッドバランス推進企業表彰」と「男性向け家事・育児サポート事業」の2件で、婚活支援は含まれていません。
            </p>
            <p>
              板橋区には、行政が結婚相談を行ってきた歴史があります。区の公文書館によると、1948年3月に区役所内に結婚相談所が開設され、1952年には利用を無料とする条例が施行されました。条例は1965年に廃止されましたが、相談はその後も続き、公文書館の解説（2020年更新）には区民相談室で専門相談員が対応していると記載されています。ただし、2026年12月3日に更新された区民相談室の案内に掲載されている11種目（法律、税務、家事、人権など）に、結婚相談はありません。家事相談は夫婦・親子の問題や恋愛・一身上の問題を扱うもので、結婚相手の紹介に関する記載はありません。
            </p>
            <p>
              結婚や転居に関連する区の制度は次のとおりです。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>多世代住み替え支援事業：</strong>18歳以下の子どもがいる世帯などが、区内に1年以上居住する親世帯と近居・同居するための転居費用を、20万円を上限に助成します。出産予定日が3か月以内の世帯も対象ですが、それ以外の子どものいない新婚世帯は対象になりません。2026年12月14日更新のページでは、予算に対する交付予定額の割合は68.9%で、上限に達し次第終了と案内しています。</li>
              <li><strong>結婚記念カード：</strong>板橋区に婚姻届を提出した夫婦に、一組につき1枚贈呈しています。</li>
            </ul>
            <p className={note}>出典：<a href={ITA_KOHO25_URL} {...ext}>広報いたばし 2025年4月26日号</a>・<a href={ITA_KOHO24_URL} {...ext}>同 2024年6月1日号</a>・<a href={ITA_KOHO_IDX_URL} {...ext}>同 令和8年度の一覧</a>・<a href="https://itabashi-yatsugatake.com/event.html" {...ext}>板橋区立八ケ岳荘「イベント」</a>・<a href={ITA_NIGIWAI_URL} {...ext}>板橋区にぎわいのあるまちづくり事業補助金交付要綱（PDF）</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年12月15日更新）</a>・<a href={ITA_HISTORY_URL} {...ext}>板橋区公文書館「公文書からみる戦後板橋の施策」（2020年1月25日更新）</a>・<a href={ITA_SOUDAN_URL} {...ext}>板橋区「区民相談室」（2026年12月3日更新）</a>・<a href={ITA_TASEDAI_URL} {...ext}>同「板橋区多世代住み替え支援事業」（2026年12月14日更新）</a>・<a href={ITA_CARD_URL} {...ext}>同「結婚記念カード」（2022年1月19日更新）</a>（いずれも2026年12月23日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>板橋区民が利用できる東京都の結婚支援</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[740px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>対象・内容</th><th className={th}>2026年12月23日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>TOKYO縁結び</td><td className={td}>登録料11,000円（2年間）。月会費・お見合い料・成婚料なし</td><td className={td}>都内在住・在勤・在学の18歳以上の独身の方。AIによる紹介は月最大4名、検索による申込みは月6名まで</td><td className={td}>会員登録を受付中。公式サイトのお知らせに停止の告知なし</td></tr>
                  <tr className={tr}><td className={td}>お試し結婚相談</td><td className={td}>無料</td><td className={td}>TOKYO縁結びの会員が、結婚相談所のサービスを1人1回体験できる</td><td className={td}>2027年3月31日まで。毎月111名・先着順</td></tr>
                  <tr className={tr}><td className={td}>新春のベイエリアde縁結び（江東区と共催）</td><td className={td}>1,000円</td><td className={td}>都内在住・在勤・在学の18歳以上の独身の方。1部は30歳以上、2部は18〜39歳で、男女各50人程度</td><td className={td}>2027年1月17日開催。申込みは1月6日まで（抽選・事前の会員登録が必要）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              TOKYO縁結びの累計入会申込数は約43,000人（2026年12月15日時点）です。区内の相談所の代表プランは申込みが月10〜100件であるのに対し、TOKYO縁結びは月6名までで、専任の担当者はつきません。実店舗はなく、入会後の相談はZoom・メール・電話で行います。費用を抑えて自分で進めたい方はTOKYO縁結び、担当者の支援を受けて多くの方に申し込みたい方は相談所、という選び方が考えられます。
            </p>
            <p className={note}>出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={FS_TOP_URL} {...ext}>同 トップページ</a>・<a href={KOTO_EVENT_URL} {...ext}>江東区「新春のベイエリアde縁結び」（2026年12月18日更新）</a>（いずれも2026年12月23日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>入会に必要な独身証明書を板橋区で取得する方法</h2>
          <div className={body}>
            <p>
              独身証明書は、結婚相談所への入会やTOKYO縁結びの会員登録で提出を求められる書類です。板橋区での取得方法は次のとおりです。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>窓口：</strong>区役所1階の戸籍住民課証明係と各区民事務所です。平日の午前8時30分〜午後5時に受け付けています（祝日と12月29日〜1月3日を除く）。</li>
              <li><strong>夜間・休日：</strong>証明係は火曜日の午後7時まで、毎月第2日曜日と3月最終日曜日の午前9時〜午後5時も受け付けています。</li>
              <li><strong>手数料と請求者：</strong>1通300円で、請求できるのは本人のみです。委任状による代理請求はできません。</li>
              <li><strong>本籍が板橋区以外の方：</strong>マイナンバーカードや運転免許証など、顔写真付きの公的な本人確認書類が必要です。火曜日の夜間と日曜日は請求できません。</li>
              <li><strong>郵送・オンライン：</strong>本籍が板橋区の方が利用できます。届くまで1週間から10日ほどかかります。</li>
            </ul>
            <p>
              TOKYO縁結びに提出する独身証明書は、発行日から3か月以内のものに限られます。状況によっては即日交付ができない場合があると案内されているため、入会日が決まっている方は早めの請求が必要です。
            </p>
            <p className={note}>出典：<a href={ITA_DOKUSHIN_URL} {...ext}>板橋区「独身証明書の請求」（2026年3月6日更新）</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>TOKYOふたりSTORY「よくあるご質問」</a>（いずれも2026年12月23日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>板橋区の年代別の未婚率：30〜34歳の女性は23区で6番目に高い</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>板橋区の未婚者（男性／女性）</th><th className={th}>板橋区の未婚率（男性／女性）</th><th className={th}>23区での順位（男性／女性）</th><th className={th}>特別区部（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.wM}／{c.wF}</td><td className={td}>{c.rankM}位／{c.rankF}位</td><td className={td}>{c.kM}／{c.kF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の国勢調査をもとに算出すると、板橋区の30〜34歳の女性の未婚率は56.2%で、特別区部（53.2%）を3.0ポイント上回ります。男性は45〜49歳が36.7%で23区の6位と、年齢が上がるほど順位が高くなっています。
            </p>
            <p>
              25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の{(men / women).toFixed(2)}倍です。特別区部の1.13倍、全国の1.29倍と比べて男女の人数差が小さい区です。ただし年代によって状況は異なり、25〜29歳は女性の方が多く、40〜44歳では男性が女性の{(census[3].uM / census[3].uF).toFixed(2)}倍、45〜49歳では{(census[4].uM / census[4].uF).toFixed(2)}倍です。40代の男性は、区内に限らず都内全体でお相手を探せるサービスを選ぶと、候補を広げやすくなります。全国の傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和7年国勢調査に関する不詳補完値」第4-3表（e-Stat・2026年9月29日公開）</a>（2026年12月23日確認）。未婚率は、国籍総数の未婚者数を同じ年齢・性別の人口で割って当サイトが算出しました。順位は未婚率の高い順です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>板橋区の婚姻件数：2025年は{num(last.ward)}件で23区中8番目</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>板橋区 婚姻件数</th><th className={th}>板橋区 出生数</th><th className={th}>都区部 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.ward)}件</td><td className={td}>{num(t.birth)}人</td><td className={td}>{num(t.kubu)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              板橋区の婚姻件数は2021年の{num(low.ward)}件から増減を経て、2025年は{num(last.ward)}件となり、2年続けて増加しました。2021年からの増加率は{pct(low.ward, last.ward)}%で、都区部全体（{pct(low.kubu, last.kubu)}%）を下回ります。2019年と比べると{Math.abs(Number(pct(first.ward, last.ward))).toFixed(1)}%少なく、減少率は都区部全体（{Math.abs(Number(pct(first.kubu, last.kubu))).toFixed(1)}%）より大きい状況です。婚姻件数には人口や年齢構成の変化も影響するため、区内での出会いやすさを直接示すものではありません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（13東京都）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月23日確認）。増減率・順位は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>隣接する北区・練馬区・豊島区との比較</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区</th><th className={th}>IBJ掲載の相談所（件数・1年総額の中央値）</th><th className={th}>2025年の婚姻件数</th><th className={th}>25〜39歳の未婚者（男性／女性）</th><th className={th}>女性1人に対する男性</th></tr></thead>
                <tbody>
                  {neighbors.map((n) => (
                    <tr key={n.name} className={tr}><td className={`${td} min-w-[70px]`}>{n.href ? <Link href={n.href} className="underline">{n.name}</Link> : n.name}</td><td className={td}>{n.shops}</td><td className={td}>{num(n.m)}件</td><td className={td}>{num(n.uM)}人／{num(n.uF)}人</td><td className={td}>{(n.uM / n.uF).toFixed(2)}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              1年総額の中央値は、北区が440,000円、練馬区が448,000円、板橋区が{yen(wMed)}で、3区の差は15,400円にとどまります。相談所の所在地が隣の区であっても費用の水準は大きく変わらないため、通いやすさや担当者との相性で選ぶ余地があります。北区の赤羽には5件、練馬区の小竹向原駅の周辺には1件の掲載があり、板橋区の北東部や小茂根・向原にお住まいの方は隣の区の相談所も候補になります。
            </p>
            <p>
              豊島区は、IBJの一覧に29件が掲載されており、4区で最も件数が多い区です。当サイトでは豊島区内の相談所の料金を集計していないため、件数のみを示しています。
            </p>
            <p className={note}>出典：当サイトの<Link href="/knowledge/kita/" className="underline">北区</Link>（2026年12月21日時点）と<Link href="/knowledge/nerima/" className="underline">練馬区</Link>（2026年12月19日時点）の集計、<a href="https://www.ibjapan.com/area/tokyo/toshima/" {...ext}>IBJ「東京都豊島区の結婚相談所一覧」</a>（2026年12月23日確認）。婚姻件数と未婚者数は、前の2つの節と同じ統計から当サイトが集計したものです。北区・練馬区のページに掲載している未婚率は令和2年国勢調査にもとづくため、この表とは調査年が異なります。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>Plumeriaの公式サイトは2026年12月23日に閲覧できず、料金はIBJの掲載額を用いています。阿闍梨・リエナ結婚相談所・結の彩は、IBJのページに公式サイトの記載がなく、照合していません。</li>
              <li>結の彩は、IBJの料金欄に入会時初期費用110,000円とは別に登録料33,000円の記載があります。初期費用に含まれるかは確認できませんでした。別に必要な場合の1年総額は495,000円ですが、12件の中央値は変わりません。</li>
              <li>リエナ結婚相談所・結の彩・Plumeriaのお見合い料は、IBJの料金欄に記載がありません。</li>
              <li>エトワールとケンマリアージュについて、IBJの掲載額で現在も入会できるかは確認できませんでした。</li>
              <li>結桜は、IBJのページで赤羽駅から徒歩10分とも案内されていますが、公式サイトに所要時間の記載がなく、確認できませんでした。</li>
              <li>板橋区の結婚相談が現在も別の窓口で行われているか、終了している場合はその時期について、区の公式サイトで確認できませんでした。</li>
              <li>IBJ以外の連盟だけに加盟する区内の相談所の数と、TOKYO縁結びの会員のうち板橋区在住の方の人数は、公式情報では確認できませんでした。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kita/" className={pill}>北区の結婚相談所</Link>
            <Link href="/knowledge/nerima/" className={pill}>練馬区の結婚相談所</Link>
            <Link href="/knowledge/bunkyo/" className={pill}>文京区の結婚相談所</Link>
            <Link href="/knowledge/nakano/" className={pill}>中野の結婚相談所</Link>
            <Link href="/knowledge/kitasenju/" className={pill}>北千住の結婚相談所</Link>
            <Link href="/knowledge/deai-tokyo/" className={pill}>東京の出会いの場</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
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

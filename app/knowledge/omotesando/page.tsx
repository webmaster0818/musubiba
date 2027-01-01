import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, oneYearTotal, yen } from "@/data/fees";

// 事実はすべて一次情報から転記（2026-12-16 確認）。
// ・IBJ加盟相談所の件数（南青山39・北青山7・神宮前12＝58件、最寄り駅別）：IBJ（日本結婚相談所連盟）公式の相談所検索
//   /area/tokyo/minato/（97件）・/area/tokyo/minato/minamiaoyama/（39件）・/area/tokyo/shibuya/（78件）の全件を取得し、所在地に南青山・北青山・神宮前を含むものを当サイトで集計。
//   最寄り駅は一覧に最初に表示される駅。番地を出していない「近辺」表記の16件は駅の表示がないため「駅の表示なし」に分類。同一建物（ウィン青山）の17件は、南青山2-2-15の表記または建物名で判定（「2-2-25ウィン青山」表記の1件、番地なしで「WIN青山」表記の1件を含む）
// ・表参道駅が最寄りの12件の所在地・徒歩分・出口：各相談所のIBJ公式ページ /area/tokyo/<加盟番号>/。マリーミー・サンセリテ青山は自社公式のアクセス欄を優先（サンセリテ青山は IBJ 4分・自社 5分）。La.La.塾の所在地は自社公式の会社概要（神宮前5-46-15）。IBJ公式は5-47-8
// ・12件の料金：自社公式サイトの料金表を優先し、自社公式の文字情報で確認できない3件（魅女活サロンRANZE・La.La.塾・Catch the Bouquet）はIBJ公式の掲載値。
//   掲載コースの選び方＝年齢・職業・乗り換えなどの条件がないコースのうち初期費用が最も低いもの（同額なら月会費が低いもの）。
//   自社公式とIBJ公式で金額が異なったのは4件（マリーミー・ブライダル・ハッピーフェアリー青山・結婚相談所Agedor・サンセリテ青山）
//   初期費用の内訳：マリーミー（プレミアム） 入会金150,000＋登録料30,000（税別180,000・税込198,000）／ハッピーフェアリー 入会金100,000＋登録料30,000／ぽかマリ 33,000＋33,000／エクリュ 55,000＋33,000＋活動サポート費22,000／サンセリテ（女性） 30,000＋70,000
//   ぽかマリは自社公式に「消費税免税事業者につき消費税相当額は含まれません」と記載。ESCALIERS は自社公式に税の表記がなく、IBJ公式では同額が税込表記
// ・1年総額＝初期費用＋月会費×12＋成婚料（お見合いごとの費用は含まない）。当サイト算出（コード内で計算）
// ・周辺の6件：当サイトの相談所データベース data-agencies-tokyo.json（Googleマップの公開情報、2026-08-18 取得）で所在地が南青山・北青山・神宮前、かつ個別ページがある12件のうち、
//   所在地を公式（自社またはIBJ）で確認できた8件から、上の表と重複するマリーミー・La.La.塾を除いたもの。確認できなかった4件は掲載しない
//   料金：ナレソメ予備校 naresome.co.jp/yobiko/plan/basic（2027-01-01 改定後の値に更新。旧 225,500／14,300／187,000）、サンマリー東京 sunmarry0909.com/course、エクセレンス青山 excellence-aoyama.jp/price.html、ボヌー・シャンス bonheur-chance.com/course、ALL愛NEED all-ai-need.com/plan-2-2
// ・大手7社の店舗：各社公式の店舗一覧
// ・都の交流イベント「表参道de縁結び」：東京都のチラシPDF（2026-04-24）とTOKYOふたりSTORYのイベントカレンダー
// ・TOKYO縁結び：TOKYOふたりSTORY（登録料・入会条件・累計入会申込数・よくあるご質問・会員データPDF・お試し結婚相談）
// ・港区：結婚支援、結婚＆恋愛フェスタ2026/2027、子育て世帯等住宅取得支援事業補助金。渋谷区：パートナーシップ証明書取得助成金、住宅セーフティネット制度
// ・港区・渋谷区に登録料助成や区主催の婚活イベントの案内が確認できないこと：2026-12-16 に両区公式ドメイン内を検索した範囲。都福祉局「令和8年度 区市町村実施事業」（2026-12-15更新）にも両区の掲載なし
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）。未婚者数の合計・差・不詳の割合も当サイト算出
// ・民間の1年総額：data/fees.ts の oneYearTotal()。2026-11-19 からサービス停止中のスマリッジは除外

const IBJ = "https://www.ibjapan.com/area/tokyo";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const ENMUSUBI_DATA_URL = `${FS}/ai-matching/file/enmusubi_data.pdf`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const CALENDAR_URL = `${FS}/hachimusubicalendar/`;
const EVENT_PDF_URL = "https://www.metro.tokyo.lg.jp/documents/d/tosei/20260424_16_10a";
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const MINATO = "https://www.city.minato.tokyo.jp";
const MINATO_KEKKON_URL = `${MINATO}/kosodatesien/kodomo/kate/index-shien.html`;
const MINATO_FESTA26_URL = `${MINATO}/kodomowakamonoshien/kekkonnahien/kaisaisimasita.html`;
const MINATO_FESTA27_URL = `${MINATO}/kodomowakamonoshien/kaigakonnkuru2026.html`;
const MINATO_HOUSE_URL = `${MINATO}/jutakushien/zyutakuhozyo.html`;
const SHIBUYA = "https://www.city.shibuya.tokyo.jp";
const SHIBUYA_PARTNER_URL = `${SHIBUYA}/kusei/shisaku/lgbt/shomeisho_josei.html`;
const SHIBUYA_SAFETY_URL = `${SHIBUYA}/kurashi/jutaku/jutaku-info/saftynet_jutaku.html`;
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJ公式の相談所検索（2026-12-16）を当サイトで集計
const ibjCount = [
  { town: "南青山（港区）", aoyama1: 18, omote: 7, gaien: 2, other: 1, none: 11 },
  { town: "北青山（港区）", aoyama1: 2, omote: 2, gaien: 2, other: 1, none: 0 },
  { town: "神宮前（渋谷区）", aoyama1: 0, omote: 3, gaien: 0, other: 4, none: 5 },
];
const rowTotal = (r: (typeof ibjCount)[number]) => r.aoyama1 + r.omote + r.gaien + r.other + r.none;
const colTotal = (k: "aoyama1" | "omote" | "gaien" | "other" | "none") => ibjCount.reduce((s, r) => s + r[k], 0);
const ibjAll = ibjCount.reduce((s, r) => s + rowTotal(r), 0);

type Soudanjo = {
  name: string;
  place: string;
  walk: string;
  plan: string;
  initial: number;
  monthly: number;
  success: number;
  omiai: string;
  feeUrl: string;
  feeSrc: "自社公式" | "IBJ公式";
  placeUrl: string;
  slug?: string;
};

// 表参道駅が最寄りの12件（徒歩分の短い順、同じ分数は所在地順）
const omotesando: Soudanjo[] = [
  { name: "Anniversary Partner AOYAMA", place: "南青山3丁目", walk: "A4出口・徒歩1分", plan: "プレミアムコース", initial: 99000, monthly: 11000, success: 198000, omiai: "5,500円/回", feeUrl: "https://anni-p.com/course", feeSrc: "自社公式", placeUrl: `${IBJ}/95598/` },
  { name: "ESCALIERS（エスカリエ）", place: "北青山3丁目", walk: "B5出口直結・徒歩1分", plan: "スタンダードプラン", initial: 100000, monthly: 15000, success: 250000, omiai: "0円", feeUrl: "https://www.escaliers.jp/plan/", feeSrc: "自社公式", placeUrl: `${IBJ}/68404/` },
  { name: "ブライダル・ハッピーフェアリー青山", place: "北青山3丁目", walk: "A3出口・徒歩2分", plan: "スタンダードコース", initial: 130000, monthly: 18000, success: 280000, omiai: "0円", feeUrl: "https://www.siawase-fairy.com/course/", feeSrc: "自社公式", placeUrl: `${IBJ}/35316/` },
  { name: "マリーミー", place: "神宮前5丁目", walk: "B2出口・徒歩2分", plan: "プレミアムコース（月会費16,500円のプラン）", initial: 198000, monthly: 16500, success: 308000, omiai: "5,280円/回", feeUrl: "https://marrymeweb.com/course/", feeSrc: "自社公式", placeUrl: "https://marrymeweb.com/corporate-profile/", slug: "マリーミー-f858" },
  { name: "魅女活サロン RANZE", place: "南青山3丁目", walk: "A4出口・徒歩3分", plan: "基本プラン", initial: 110000, monthly: 9800, success: 220000, omiai: "要確認", feeUrl: `${IBJ}/62427/`, feeSrc: "IBJ公式", placeUrl: `${IBJ}/62427/` },
  { name: "La.La.塾（ららじゅく）", place: "神宮前5丁目", walk: "B2出口・徒歩4分", plan: "スタンダードコース", initial: 153780, monthly: 10780, success: 107800, omiai: "0円", feeUrl: `${IBJ}/32204/`, feeSrc: "IBJ公式", placeUrl: "https://www.lalajuku.com/", slug: "La-La-塾-ららじゅく-2dac" },
  { name: "ぽかマリ", place: "南青山3丁目", walk: "A4出口・徒歩5分", plan: "ぽかマリプラン", initial: 66000, monthly: 19800, success: 198000, omiai: "0円", feeUrl: "https://pokamari.com/price/", feeSrc: "自社公式", placeUrl: `${IBJ}/06488/` },
  { name: "Lebliss Marriage", place: "南青山3丁目", walk: "A4出口・徒歩5分", plan: "シンプルプラン（相談窓口とシステム利用のみ）", initial: 110000, monthly: 4500, success: 126500, omiai: "0円", feeUrl: "https://lebliss-marriage.com/", feeSrc: "自社公式", placeUrl: `${IBJ}/87166/` },
  { name: "サンセリテ青山", place: "神宮前5丁目", walk: "A1出口・徒歩5分", plan: "女性プラン（男性は料金体系が異なる）", initial: 100000, monthly: 25000, success: 0, omiai: "10,000円/回", feeUrl: "https://www.club-sincerite.co.jp/women/", feeSrc: "自社公式", placeUrl: "https://www.club-sincerite.co.jp/access/" },
  { name: "結婚相談所 Agedor（アージュドール）", place: "南青山3丁目", walk: "徒歩7分（出口の記載なし）", plan: "ライトプラン", initial: 154000, monthly: 16500, success: 275000, omiai: "0円", feeUrl: "https://agedor.co.jp/price/", feeSrc: "自社公式", placeUrl: `${IBJ}/18010/` },
  { name: "エクリュブライダル", place: "南青山6丁目", walk: "B3出口・徒歩7分", plan: "基本プラン", initial: 110000, monthly: 11000, success: 220000, omiai: "3,300円/回（月2回まで0円）", feeUrl: "http://www.ecrubridal.jp/plan", feeSrc: "自社公式", placeUrl: `${IBJ}/61784/` },
  { name: "Catch the Bouquet", place: "南青山4丁目", walk: "A4出口・徒歩8分", plan: "ベーシック1年プラン", initial: 121000, monthly: 16500, success: 220000, omiai: "0円", feeUrl: `${IBJ}/22577/`, feeSrc: "IBJ公式", placeUrl: `${IBJ}/22577/` },
];
const total12 = (s: { initial: number; monthly: number; success: number }) => s.initial + s.monthly * 12 + s.success;
const median = (xs: number[]) => {
  const a = [...xs].sort((x, y) => x - y);
  const m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
};
const omoteTotals = omotesando.map(total12);
const omoteMin = yen(Math.min(...omoteTotals));
const omoteMax = yen(Math.max(...omoteTotals));
const omoteMedian = yen(median(omoteTotals));
const ibjFeeCount = omotesando.filter((s) => s.feeSrc === "IBJ公式").length;

// 最寄りが表参道駅以外の相談所（当サイトのデータベース収録分のうち所在地を公式で確認できたもの）
const nearby = [
  { slug: "結婚相談所ナレソメ予備校-4de6", name: "ナレソメ予備校", place: "北青山3丁目", walk: "外苑前駅 徒歩2分", placeUrl: `${IBJ}/17054/`, plan: "Basicプラン（30歳以上が対象）", initial: 231000, monthly: 17600, success: 198000, omiai: "2,200円/件（ナレソメ内は無料）", feeUrl: "https://naresome.co.jp/yobiko/plan/basic" },
  { slug: "ALL愛NEED-0927", name: "ALL愛NEED", place: "神宮前6丁目", walk: "明治神宮前駅 徒歩2分", placeUrl: `${IBJ}/54675/`, plan: "ベーシックコース", initial: 88000, monthly: 11000, success: 242000, omiai: "0円", feeUrl: "https://all-ai-need.com/plan-2-2/" },
  { slug: "BOOKLove結婚相談所-de79", name: "BOOKLove結婚相談所", place: "神宮前6丁目", walk: "渋谷駅 徒歩3分", placeUrl: `${IBJ}/16500/`, plan: null, initial: 0, monthly: 0, success: 0, omiai: "", feeUrl: "https://tenro-in.com/event/364938/" },
  { slug: "結婚相談所エクセレンス青山-8db1", name: "エクセレンス青山", place: "南青山2丁目", walk: "青山一丁目駅 5番出口 徒歩4分", placeUrl: "https://www.excellence-aoyama.jp/profile.html", plan: "スタンダードコース", initial: 55000, monthly: 7700, success: 220000, omiai: "男性8,800円・女性5,500円/回", feeUrl: "https://www.excellence-aoyama.jp/price.html" },
  { slug: "サンマリー東京-f37b", name: "サンマリー東京", place: "南青山2丁目", walk: "青山一丁目駅 徒歩2分", placeUrl: `${IBJ}/51274/`, plan: "スタンダードコース", initial: 121000, monthly: 13200, success: 264000, omiai: "0円", feeUrl: "https://www.sunmarry0909.com/course/" },
  { slug: "結婚相談所-ボヌー-シャンス-59c4", name: "ボヌー・シャンス", place: "南青山2丁目", walk: "公式サイトに徒歩分数の記載なし", placeUrl: "https://bonheur-chance.com/aboutus/", plan: "寄り添いコース", initial: 88000, monthly: 13500, success: 220000, omiai: "0円", feeUrl: "https://bonheur-chance.com/course/" },
];

// 大手7社の都内店舗（各社公式の店舗一覧、2026-12-16）
const majors = [
  { name: "ツヴァイ", review: "/review/zwei/", stores: "渋谷店（渋谷1丁目）：渋谷駅 宮益坂口・B2出口から徒歩1分。ほかに東京銀座・新宿・池袋・立川・町田", url: "https://www.zwei.com/branch/kantou/tokyo/shibuya/" },
  { name: "オーネット", review: "/review/onet/", stores: "渋谷店（渋谷1丁目）：JR渋谷駅 宮益坂口から徒歩6分。ほかに銀座・新宿・町田など", url: "https://onet.co.jp/branch/kanto/tokyo/shibuya/" },
  { name: "サンマリエ", review: "/review/sunmarie/", stores: "恵比寿サロン（恵比寿1丁目）：恵比寿駅から徒歩2分。ほかに新宿", url: "https://www.sunmarie.co.jp/store/kanto/" },
  { name: "IBJメンバーズ", review: "/review/ibj-members/", stores: "東京・銀座・有楽町・新宿西口", url: "https://www.loungemembers.com/lounge" },
  { name: "パートナーエージェント", review: "/review/partner-agent/", stores: "新宿・銀座・町田・立川", url: "https://www.p-a.jp/branch/" },
  { name: "ムスベル", review: "/review/musbell/", stores: "新宿本店・サテライト池袋・銀座・八王子", url: "https://www.musbell.co.jp/shop/" },
  { name: "フィオーレ", review: "/review/fiore/", stores: "東京店・新宿店", url: "https://www.total-marriage.com/salon/tokyo/" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", mM: "78.0%", mF: "65.9%", sM: "84.6%", sF: "76.2%", kuM: "77.0%", kuF: "69.5%" },
  { age: "30〜34歳", mM: "41.4%", mF: "33.1%", sM: "60.4%", sF: "51.3%", kuM: "48.7%", kuF: "40.9%" },
  { age: "35〜39歳", mM: "23.2%", mF: "21.9%", sM: "43.5%", sF: "37.6%", kuM: "34.0%", kuF: "27.6%" },
  { age: "40〜44歳", mM: "17.8%", mF: "20.1%", sM: "35.2%", sF: "33.2%", kuM: "28.3%", kuF: "23.3%" },
  { age: "45〜49歳", mM: "17.1%", mF: "21.4%", sM: "30.5%", sF: "31.9%", kuM: "27.5%", kuF: "22.5%" },
];

// 当サイトが料金を確認している全国の相談所の1年総額（停止中のスマリッジを除く）
const marketTotals = FEES.filter((f) => f.slug !== "smartread")
  .map((f) => oneYearTotal(f.slug))
  .filter((n): n is number => n !== null);
const marketN = marketTotals.length;
const marketMin = yen(Math.min(...marketTotals));
const marketMax = yen(Math.max(...marketTotals));
const marketMedian = yen(median(marketTotals));

export const metadata: Metadata = {
  title: "表参道の結婚相談所12件の料金と場所｜青山・神宮前の相談所、港区・渋谷区の公的支援",
  description:
    "表参道駅が最寄りの結婚相談所12件について、出口・徒歩分、初期費用・月会費・成婚料と1年総額を公式サイトで確認し、一覧にしました。南青山・北青山・神宮前の加盟相談所58件の集計、大手の最寄り店舗、TOKYO縁結び、港区・渋谷区の支援、選び方も整理しています。",
  alternates: { canonical: "/knowledge/omotesando/" },
};

const faqs = [
  {
    q: "表参道駅の近くに結婚相談所はどのくらいありますか？",
    a: `IBJ（日本結婚相談所連盟）の公式サイトの相談所検索を2026年12月16日に当サイトで集計したところ、所在地が南青山・北青山・神宮前の加盟相談所は${ibjAll}件で、このうち最寄り駅として表参道駅が表示されるのは${omotesando.length}件でした。番地を公開していない相談所や、IBJに加盟していない相談所は、この${omotesando.length}件に含まれていません。`,
  },
  {
    q: "表参道の結婚相談所の費用はいくらですか？",
    a: `表参道駅が最寄りの${omotesando.length}件について、条件のない標準的なコースのうち初期費用が最も低いもので計算すると、1年で成婚した場合の総額（初期費用＋月会費12か月分＋成婚料）は${omoteMin}〜${omoteMax}、中央値は${omoteMedian}でした（当サイト算出・お見合いごとの費用は含みません）。コースによって金額が変わるため、入会前に見積もりでご確認ください。`,
  },
  {
    q: "大手の結婚相談所は表参道に店舗がありますか？",
    a: "オーネット、サンマリエ、IBJメンバーズ、パートナーエージェント、ムスベル、フィオーレ、ツヴァイの7社の公式の店舗案内（2026年12月16日確認）には、表参道・青山・神宮前の店舗はありませんでした。近いのは、渋谷駅が最寄りのツヴァイ渋谷店・オーネット渋谷店と、恵比寿駅が最寄りのサンマリエ恵比寿サロンです。",
  },
  {
    q: "港区や渋谷区に、TOKYO縁結びの登録料の助成はありますか？",
    a: "2026年12月16日に両区の公式サイトを検索した範囲では、登録料の助成は確認できませんでした。TOKYO縁結びの登録料は11,000円（2年間）で、都内に在住・在勤・在学の18歳以上の独身の方が入会できます。表参道の職場に勤めている方は、都外にお住まいでも在勤の条件を満たします。",
  },
  {
    q: "「青山」と名前に付く相談所は、すべて表参道駅の近くにありますか？",
    a: `いいえ。IBJ公式サイトで所在地が南青山の39件を当サイトで集計すると、最寄り駅の表示は青山一丁目駅が18件、表参道駅が7件でした。南青山2丁目は青山一丁目駅に近い地域です。また、名称に「青山」が付いていても所在地が赤坂の相談所もあります。来店の前に、公式サイトの所在地と最寄り駅をご確認ください。`,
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
  headline: "表参道の結婚相談所：表参道駅が最寄りの12件の料金と場所、青山・神宮前の相談所と公的支援",
  description:
    "表参道駅が最寄りの結婚相談所12件の所在地・料金・1年総額、南青山・北青山・神宮前の加盟相談所の集計、大手の最寄り店舗、東京都・港区・渋谷区の結婚支援、両区の年代別未婚率、相談所の選び方を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-16",
  dateModified: "2027-01-01",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omotesando/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "表参道の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/omotesando/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tr = "border-t border-[#E5DCCF] align-top";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const note = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeOmotesando() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "表参道の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          表参道の結婚相談所：表参道駅が最寄りの{omotesando.length}件の料金と場所、青山・神宮前の相談所と公的支援
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2027年1月1日（ナレソメ予備校の料金を同日からの新料金に更新）。前回更新: 2026年12月16日（相談所の所在地・料金は各社の公式サイトとIBJ公式サイト、公的支援は東京都・港区・渋谷区の公式サイトで同日に確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />表参道駅が最寄りの相談所は{omotesando.length}件を確認。1年総額の中央値は{omoteMedian}です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ（日本結婚相談所連盟）の公式サイトで、所在地が南青山・北青山・神宮前の加盟相談所は{ibjAll}件です。このうち<strong>最寄り駅が表参道駅と表示されるのは{omotesando.length}件</strong>で、南青山では青山一丁目駅が最寄りの相談所のほうが多くなっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>{omotesando.length}件の標準的なコースで1年以内に成婚した場合の総額は<strong>{omoteMin}〜{omoteMax}</strong>です（当サイト算出・お見合いごとの費用を除く）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>大手7社の店舗案内には、表参道・青山・神宮前の店舗はありませんでした。近いのは渋谷駅と恵比寿駅の店舗です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>費用を抑える場合は、<strong>東京都の「TOKYO縁結び」（登録料11,000円・2年間）</strong>があります。港区・渋谷区による登録料の助成は確認できませんでした。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>表参道駅が最寄りの結婚相談所{omotesando.length}件の場所と料金</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJ公式サイトの相談所検索で、最寄り駅に表参道駅が表示される{omotesando.length}件です。料金は、年齢・職業・乗り換えなどの条件がないコースのうち、初期費用が最も低いもの（同額の場合は月会費が低いもの）を掲載しています。1年総額は「初期費用＋月会費×12か月＋成婚料」で当サイトが計算した値で、お見合いごとの費用は含みません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>所在地・表参道駅から</th><th className={th}>コース</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {omotesando.map((s) => (
                    <tr key={s.name} className={tr}>
                      <td className={td}>{s.slug ? <Link href={`/agency/${s.slug}/`} className="text-[#A08447] underline">{s.name}</Link> : s.name}</td>
                      <td className={td}>{s.place}<br />{s.walk}<br /><a href={s.placeUrl} {...ext}>所在地の出典</a></td>
                      <td className={td}>{s.plan}<br /><a href={s.feeUrl} {...ext}>料金の出典（{s.feeSrc}）</a></td>
                      <td className={td}>{yen(s.initial)}</td>
                      <td className={td}>{yen(s.monthly)}</td>
                      <td className={td}>{yen(s.success)}</td>
                      <td className={td}>{s.omiai}</td>
                      <td className={td}><strong>{yen(total12(s))}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              金額を見るときは、サポートの範囲もあわせて確認する必要があります。総額が最も低いLebliss Marriageのシンプルプランは、相談窓口とシステムの利用のみのプランで、担当者のサポートを含むプレミアムプランは月会費14,300円・成婚料253,000円（1年総額{yen(110000 + 14300 * 12 + 253000)}）です。マリーミーのプレミアムコースには、月会費22,000円でお見合い料が0円になるプランもあります。
            </p>
            <p>
              サンセリテ青山は男女で料金体系が異なります。女性は初期費用100,000円・月25,000円で成婚料は無料、男性は入会金と月額費用が無料で成婚料が400,000円です。男女とも、お見合いが成立するごとに10,000円がかかります。男性の入会には原則として年収700万円以上などの基準があります。
            </p>
            <p>
              料金は、自社の公式サイトとIBJ公式サイトで異なる場合があります。{omotesando.length}件のうち、マリーミー、ブライダル・ハッピーフェアリー青山、結婚相談所Agedor、サンセリテ青山の4件で金額に違いがあったため、表には自社の公式サイトの値を載せました。IBJ公式サイトも「掲載している料金情報は最新ではない可能性があります」と案内しています。自社サイトの文字情報で料金を確認できなかった{ibjFeeCount}件は、IBJ公式サイトの値です。
            </p>
            <p className={note}>※掲載順は駅からの徒歩分が短い順で、推奨順ではありません。いずれも2026年12月16日確認。金額は税込です。ただし、ぽかマリは公式サイトで「消費税免税事業者につき消費税相当額は含まれません」と案内されています。魅女活サロン RANZEは、お見合いにかかる費用の項目名をIBJ公式サイトで判別できなかったため「要確認」としました。La.La.塾の所在地は自社公式の会社概要（神宮前5丁目46-15）によります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>南青山・北青山・神宮前の加盟相談所{ibjAll}件の最寄り駅（当サイト集計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              表参道駅は、港区の北青山・南青山と渋谷区の神宮前にまたがる場所にあります。IBJ公式サイトで港区（97件）と渋谷区（78件）の全件を確認し、所在地がこの3地域の相談所を最寄り駅ごとに集計しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>所在地</th><th className={th}>表参道駅</th><th className={th}>青山一丁目駅</th><th className={th}>外苑前駅</th><th className={th}>その他の駅</th><th className={th}>駅の表示なし</th><th className={th}>合計</th></tr></thead>
                <tbody>
                  {ibjCount.map((r) => (
                    <tr key={r.town} className={tr}>
                      <td className={td}>{r.town}</td><td className={td}>{r.omote}件</td><td className={td}>{r.aoyama1}件</td><td className={td}>{r.gaien}件</td><td className={td}>{r.other}件</td><td className={td}>{r.none}件</td><td className={td}>{rowTotal(r)}件</td>
                    </tr>
                  ))}
                  <tr className={tr}><td className={td}>合計</td><td className={td}>{colTotal("omote")}件</td><td className={td}>{colTotal("aoyama1")}件</td><td className={td}>{colTotal("gaien")}件</td><td className={td}>{colTotal("other")}件</td><td className={td}>{colTotal("none")}件</td><td className={td}>{ibjAll}件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              南青山の39件のうち17件は、青山一丁目駅に近い「ウィン青山」（南青山2丁目）に所在地を置いています。「南青山」という住所だけでは表参道駅から近いとは限りません。「駅の表示なし」の{colTotal("none")}件は、番地を公開せず「南青山 近辺」「神宮前 近辺」と案内している相談所です。面談場所は予約の際に確認することをおすすめします。
            </p>
            <p className={note}>出典：IBJ公式サイト <a href={`${IBJ}/minato/`} {...ext}>港区の相談所一覧</a>・<a href={`${IBJ}/minato/minamiaoyama/`} {...ext}>南青山の相談所一覧</a>・<a href={`${IBJ}/shibuya/`} {...ext}>渋谷区の相談所一覧</a>（2026年12月16日確認・当サイト集計）。最寄り駅は一覧に最初に表示される駅です。IBJに加盟していない相談所は含みません。連盟の違いは<Link href="/knowledge/renmei/" className="underline">結婚相談所の連盟</Link>で整理しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>外苑前・青山一丁目・明治神宮前・渋谷駅側の相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトに個別ページがあり、南青山・北青山・神宮前の所在地を公式サイトで確認できた相談所のうち、最寄りが表参道駅以外の{nearby.length}件です。料金の選び方と1年総額の計算方法は、上の表と同じです。ただし、ナレソメ予備校は2027年1月1日の改定で、人数限定の勝倉専属を除く全プランが年齢別になったため、30歳以上の方が対象のBasicを載せています（29歳以下の方が対象のU29 Basicは初期費用187,000円・月会費16,500円・成婚料198,000円、1年総額{yen(187000 + 16500 * 12 + 198000)}）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>所在地・最寄り駅</th><th className={th}>コース</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {nearby.map((s) => (
                    <tr key={s.slug} className={tr}>
                      <td className={td}><Link href={`/agency/${s.slug}/`} className="text-[#A08447] underline">{s.name}</Link></td>
                      <td className={td}>{s.place}<br />{s.walk}<br /><a href={s.placeUrl} {...ext}>所在地の出典</a></td>
                      {s.plan ? (
                        <>
                          <td className={td}>{s.plan}<br /><a href={s.feeUrl} {...ext}>料金の出典</a></td>
                          <td className={td}>{yen(s.initial)}</td>
                          <td className={td}>{yen(s.monthly)}</td>
                          <td className={td}>{yen(s.success)}</td>
                          <td className={td}>{s.omiai}</td>
                          <td className={td}><strong>{yen(total12(s))}</strong></td>
                        </>
                      ) : (
                        <td className={td} colSpan={6}>通常コースの料金は、<a href={s.feeUrl} {...ext}>公式ページ</a>の文字情報では確認できませんでした</td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              ボヌー・シャンスには入会金0円・月会費10,000円のお試しコースもありますが、2か月以上続ける場合は本入会となるため、表には本入会のコースを載せています。エクセレンス青山のコースごとの違いは<Link href="/review/excellence-aoyama/" className="underline">エクセレンス青山のページ</Link>、2027年1月1日に料金を改定したナレソメ予備校の新旧料金は<Link href="/review/naresome/" className="underline">ナレソメ予備校の料金</Link>のページで整理しています。
            </p>
            <p className={note}>※掲載順は推奨順ではありません。ナレソメ予備校の料金は2027年1月1日、そのほかは2026年12月16日に公式サイトで確認。金額は税込です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>大手7社の、表参道から近い店舗</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              大手7社の公式の店舗案内では、表参道・青山・神宮前の店舗は確認できませんでした。大手を検討する場合は、表参道駅から東京メトロの銀座線・半蔵門線で1駅の渋谷にある店舗が通いやすい候補になります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>都内の店舗</th><th className={th}>出典</th></tr></thead>
                <tbody>
                  {majors.map((m) => (
                    <tr key={m.name} className={tr}>
                      <td className={td}><Link href={m.review} className="text-[#A08447] underline">{m.name}</Link></td>
                      <td className={td}>{m.stores}</td>
                      <td className={td}><a href={m.url} {...ext}>公式の店舗案内</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={note}>※いずれも2026年12月16日確認。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>東京都・港区・渋谷区の結婚支援（2026年12月16日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>実施主体</th><th className={th}>取組</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>東京都</td><td className={td}>TOKYO縁結び（AIマッチングシステム）</td><td className={td}>登録料11,000円（税込・2年間）。月会費・お見合い料・成婚料なし。都内に在住・在勤・在学の18歳以上の独身の方が対象</td></tr>
                  <tr className={tr}><td className={td}>東京都</td><td className={td}>お試し結婚相談</td><td className={td}>TOKYO縁結びの会員が結婚相談所のサービスを無料で体験できる。2027年3月31日まで、毎月111名・先着順（全888人）、1人1回限り</td></tr>
                  <tr className={tr}><td className={td}>東京都・JMIC</td><td className={td}>表参道de縁結び（終了）</td><td className={td}>2026年5月15日・29日に神宮前5丁目の結婚式場で開いた交流イベント。各回100名程度、参加費1,000円</td></tr>
                  <tr className={tr}><td className={td}>港区</td><td className={td}>結婚＆恋愛フェスタ</td><td className={td}>2027年2月23日に東京タワーで「2027」を開催予定。2026年2月11日の前回は人前式やライフデザインセミナーなどを行い、611名が参加</td></tr>
                  <tr className={tr}><td className={td}>港区</td><td className={td}>子育て世帯等住宅取得支援事業補助金</td><td className={td}>夫婦のいずれかが40歳未満の世帯などが、区内で50平方メートル以上などの要件を満たす住宅を取得した場合に一律10万円</td></tr>
                  <tr className={tr}><td className={td}>渋谷区</td><td className={td}>パートナーシップ証明書取得助成金</td><td className={td}>証明書の取得に必要な公正証書の作成費用の一部を助成（標準56,000円・特例15,000円）</td></tr>
                  <tr className={tr}><td className={td}>港区・渋谷区</td><td className={td}>TOKYO縁結びの登録料助成、区主催の婚活イベント</td><td className={td}>確認できませんでした</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              港区の「結婚支援」のページに掲載されているのは、結婚への機運を高める催しである結婚＆恋愛フェスタの案内が中心で、お相手を紹介する事業は確認できませんでした。渋谷区の公式サイトでも、区が運営する婚活事業は確認できませんでした。東京都福祉局が公表している令和8年度の区市町村実施事業（地域少子化対策重点推進交付金）にも、両区の掲載はありません。登録料の全額助成がある<Link href="/knowledge/akihabara/" className="underline">千代田区</Link>とは状況が異なります。
            </p>
            <p>
              公的な仕組みでお相手を探す場合は、TOKYO縁結びが選択肢になります。累計入会申込数は約42,000人、男女比は男性61%・女性39%です（いずれも2026年11月15日時点）。申込数は累計で、現在活動している会員の数ではありません。写真の撮影や書類の取得、お見合い・交際にかかる費用は自己負担です。渋谷区内で住まいを探す場合は、所得などの要件を満たすと家賃が抑えられる住宅セーフティネット制度もあり、対象には結婚後5年以内の方が含まれます。
            </p>
            <p className={note}>出典：TOKYOふたりSTORY <a href={ENMUSUBI_URL} {...ext}>「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={ENMUSUBI_DATA_URL} {...ext}>「会員データ」（PDF）</a>・<a href={OTAMESHI_URL} {...ext}>「お試し結婚相談」</a>・<a href={CALENDAR_URL} {...ext}>「イベントカレンダー」</a>、東京都 <a href={EVENT_PDF_URL} {...ext}>「表参道de縁結び」チラシ（PDF）</a>、<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」</a>、港区 <a href={MINATO_KEKKON_URL} {...ext}>「結婚支援」</a>・<a href={MINATO_FESTA27_URL} {...ext}>「結婚＆恋愛フェスタ2027」絵画コンクール</a>・<a href={MINATO_FESTA26_URL} {...ext}>「結婚＆恋愛フェスタ2026」開催報告</a>・<a href={MINATO_HOUSE_URL} {...ext}>「子育て世帯等住宅取得支援事業補助金」</a>、渋谷区 <a href={SHIBUYA_PARTNER_URL} {...ext}>「パートナーシップ証明書取得助成金」</a>・<a href={SHIBUYA_SAFETY_URL} {...ext}>「住宅セーフティネット制度」</a>（いずれも2026年12月16日確認）。「確認できませんでした」は、当サイトが同日に両区の公式サイトを検索した範囲での判断です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>港区・渋谷区の年代別未婚率（令和2年国勢調査・当サイト算出）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>港区 男性</th><th className={th}>港区 女性</th><th className={th}>渋谷区 男性</th><th className={th}>渋谷区 女性</th><th className={th}>特別区部 男性</th><th className={th}>特別区部 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}>
                      <td className={td}>{c.age}</td><td className={td}>{c.mM}</td><td className={td}>{c.mF}</td><td className={td}>{c.sM}</td><td className={td}>{c.sF}</td><td className={td}>{c.kuM}</td><td className={td}>{c.kuF}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              隣り合う2つの区ですが、傾向は異なります。渋谷区の未婚率は、25〜49歳のすべての年齢階級で男女とも特別区部を上回ります。一方、港区は男女とも30歳以上のすべての年齢階級で特別区部を下回り、35〜39歳の男性では23.2%と渋谷区（43.5%）より20.3ポイント低くなっています。25〜49歳の未婚者数は、港区が男性11,197人・女性12,744人で女性が多く、渋谷区は男性19,865人・女性19,234人で男性がやや多い状況です。
            </p>
            <p>
              相談所では、区内に限らず加盟相談所の会員からお相手を探すため、この数値は出会いやすさを直接示すものではありません。また、港区は配偶関係が「不詳」の方の割合が高く、25〜29歳の男性では42.0%（特別区部25.6%）です。未婚率は不詳を除いて計算しているため、実際の値とずれる可能性があります。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat、Excel）</a>（2026年12月16日確認）。未婚率は「未婚者数 ÷（総数 − 配偶関係不詳）」で、国籍総数の値から当サイトが算出しました。2020年10月時点の値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>費用の比較：表参道の{omotesando.length}件と、全国の{marketN}社・TOKYO縁結び</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>1年で成婚した場合の総額</th><th className={th}>中央値</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>表参道駅が最寄りの{omotesando.length}件</td><td className={td}>{omoteMin}〜{omoteMax}</td><td className={td}>{omoteMedian}</td></tr>
                  <tr className={tr}><td className={td}>当サイトが料金を確認した{marketN}社（オンライン型を含む）</td><td className={td}>{marketMin}〜{marketMax}</td><td className={td}>{marketMedian}</td></tr>
                  <tr className={tr}><td className={td}>TOKYO縁結び（東京都）</td><td className={td}>11,000円（2年間の登録料）</td><td className={td}>—</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              {marketN}社は、初期費用・月会費・成婚料の3項目を公表している社です。範囲で示されている項目は下限の金額で計算しています。スマリッジは、集計時点でサービスを停止していたため除外しました（12月28日に公式サイトで再開を告知）。来店にこだわらない場合は、{marketN}社に含まれる<Link href="/compare/online/" className="underline">オンライン型の相談所</Link>も比較の対象になります。
            </p>
            <p className={note}>※いずれもお見合いごとの費用は含みません。各社の料金は<Link href="/compare/" className="underline">料金比較</Link>、費用の内訳は<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>で整理しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>表参道で相談所を選ぶときの確認点</h2>
          <ol className="list-decimal pl-5 space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li><strong>所在地と出口</strong>：同じ「青山」でも、最寄りが表参道駅の相談所と青山一丁目駅の相談所があります。面談がサロンで行われるか、オンラインや近隣の施設で行われるかも確認してください。</li>
            <li><strong>同じ条件での総額</strong>：初期費用が低くても、月会費や成婚料で総額は変わります。お見合い料がかかる相談所では、予定している回数分を加えて比較してください。たとえば5,500円/回で年12回の場合は66,000円が加わります（当サイト算出）。</li>
            <li><strong>入会資格</strong>：年収や職業に基準がある相談所や、入会に審査があるコースもあります。対象になるかを無料相談の前に公式サイトで確認すると、比較を進めやすくなります。</li>
            <li><strong>最新の料金表</strong>：自社サイトと連盟サイトで金額が異なる例が4件ありました。契約前に渡される概要書面の金額で確認してください。</li>
            <li><strong>使っているネットワーク</strong>：IBJ加盟の相談所どうしは同じ会員ネットワークを利用します。会員数よりも、担当者の体制や申込件数、相談方法の違いを比べるほうが参考になります。</li>
          </ol>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/roppongi/" className={pill}>六本木の結婚相談所と料金</Link>
            <Link href="/review/happy-comecome/" className={pill}>ハッピーカムカム（恵比寿・銀座）の口コミ・料金</Link>
            <Link href="/knowledge/jiyugaoka/" className={pill}>自由が丘（目黒区）の結婚相談・婚活支援</Link>
            <Link href="/knowledge/akihabara/" className={pill}>秋葉原（千代田区）の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/setagaya/" className={pill}>世田谷区の結婚相談・婚活支援</Link>
            <Link href="/knowledge/ueno/" className={pill}>上野（台東区）の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/kaiyaku/" className={pill}>結婚相談所の解約・返金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

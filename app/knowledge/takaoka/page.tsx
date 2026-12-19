import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-20 確認）。
// ・市内の相談所：IBJ「富山県高岡市のおすすめ結婚相談所一覧」（https://www.ibjapan.com/area/toyama/takaoka/ 「相談所数 2 件」）
//   県内の相談所：IBJ「富山県のおすすめ結婚相談所一覧」（https://www.ibjapan.com/area/toyama/ 「相談所数 13 件」）と各相談所ページ（/area/toyama/<id>/）の料金プラン欄（全31プラン・税込）
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（兄弟ページ・/knowledge/cost/ と同じ定義）。1年の活動費（成婚料別）= 入会時初期費用 + 月会費×12。お見合い料・オプション・更新料は含まない（当サイト算出）
//   代表プラン：年齢・職業の条件つきプラン（黒部結婚相談所「マッチングプラン」20代限定、e - tokimeki「先生の婚活応援プラン」）と別料金のコースを前提とするプラン（e - tokimeki「最幸プレミアムプラン」コーチング料370,000円、アイリュ「プラチナ」恋愛塾220,000円）を除き、1年総額が最も低いもの。
//   北陸ブライダルnet は3プランとも年代別のため「30代の婚活応援プラン」を代表とした。元の行は ibj_plans.csv・ibj_shop_summary.csv、集計は scripts/agg.py
// ・北陸ブライダルnet 公式「プラン・料金のご案内」http://www.hb-net.jp/20plan/ ：入会金33,000円・登録料22,000円（20代）/33,000円（30代・40代）・活動サポート費月2,750円（40代は5,500円）・月会費・お見合い料・成婚料。
//   公式の金額による1年総額 = 入会金 + 登録料 + (活動サポート費 + 月会費)×12 + 成婚料（20代394,000円・30代425,000円・40代539,000円）
// ・アイリュ・ウェディングパートナー 公式 https://www.ayllu.love/ （トップ・company・recoa・event を headless で確認、料金の掲載なし）
// ・とやまマリッジサポートセンター 公式トップ（12/8 第1報・12/11 第2報・12/16 第3報、2026-12-20 時点で再開の告知なし）
// ・高岡地区広域圏事務組合「広域縁結びプロジェクト」・「あなたの婚活を応援します!」・「広域縁結び事業」・イベント情報（各イベントページ）・おしらせ「高岡サテライト会場 12月開催日程」（2026年11月16日）
//   同「令和８年度地域少子化対策重点推進事業実施計画書」（PDF）：縁結びボランティアによる成婚数 累計19件（令和7年12月末時点）・目標累計35件、イベント参加97人・引き合わせ成立14組（令和6年度）、サポート登録者96人（令和8年1月末時点）、
//   交流イベント8回・男女各8名程度の予定、「婚活イベントへの女性集客が困難な状況にある」、婚姻率 高岡市3.9（R6）
// ・高岡市「高岡市結婚新生活支援事業」（ページID 2847・2026年6月19日更新）と同 実施計画（PDF・総事業費1,500,000円、令和7年度申請見込5世帯・12月までの実績2世帯）
// ・高岡市「高岡市移住新婚世帯家賃支援金」（ページID 13848・2026年5月1日更新）
// ・婚姻件数・出生数・離婚件数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（16富山県）
//   e-Stat statInfId 2019=000031981472 / 2020=000032118495 / 2021=000032235736 / 2022=000040101489 / 2023=000040207082 / 2024=000040320344 / 2025=000040503608（fileKind=1）
//   増減率・順位・割合は当サイト算出（vital_rows.csv・scripts/vital.py）
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係「不詳」）で当サイト算出（census_rows.csv・census_calc.csv・scripts/census.py）
// ・民間24社の1年総額（成婚料込み）：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const IBJ_TAKAOKA_URL = "https://www.ibjapan.com/area/toyama/takaoka/";
const IBJ_TOYAMA_URL = "https://www.ibjapan.com/area/toyama/";
const ibj = (id: string) => `https://www.ibjapan.com/area/toyama/${id}/`;
const HBNET_PLAN_URL = "http://www.hb-net.jp/20plan/";
const HBNET_TOP_URL = "http://www.hb-net.jp/";
const AYLLU_URL = "https://www.ayllu.love/";
const MSC_TOP_URL = "https://www.msc-toyama.jp/";
const KOUIKI = "https://www.takaoka-kouiki.jp/enmusubi";
const KOUIKI_TOP_URL = `${KOUIKI}/`;
const KOUIKI_KIBOU_URL = `${KOUIKI}/kibou/`;
const KOUIKI_EVENT_URL = `${KOUIKI}/event/`;
const KOUIKI_SAT_URL = `${KOUIKI}/news/12-9.html`;
const KOUIKI_PLAN_URL = `${KOUIKI}/docs/50a39c4b6a3def1cbf30859446328cbc6bfc07c3.pdf`;
const CITY = "https://www.city.takaoka.toyama.jp";
const CITY_SHINSEIKATSU_URL = `${CITY}/soshiki/kenchikuseisakuka/2/3/4/2847.html`;
const CITY_SHINSEIKATSU_PLAN_URL = `${CITY}/material/files/group/45/R8sinseikatukohyou.pdf`;
const CITY_YACHIN_URL = `${CITY}/soshiki/kikakuka/2/2/13848.html`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503608";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981472";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 北陸ブライダルnet：IBJ掲載額と公式の金額（2026-12-20・税込）。hbInit/hbSupport は公式の入会金＋登録料、活動サポート費（月）
const hokuriku = [
  { plan: "20代の婚活応援プラン", init: 63250, month: 5500, fee: 240000, omiai: 2200, hbInit: 55000, hbSupport: 2750 },
  { plan: "30代の婚活応援プラン", init: 74250, month: 5500, fee: 260000, omiai: 3300, hbInit: 66000, hbSupport: 2750 },
  { plan: "40代からの婚活応援プラン", init: 82500, month: 11000, fee: 275000, omiai: 5500, hbInit: 66000, hbSupport: 5500 },
];

// アイリュ・ウェディングパートナー：IBJ掲載額（公式サイトに料金の掲載なし）
const ayllu = [
  { plan: "ゴールド（月1回の面談）", init: 66000, month: 16500, fee: 220000, extra: "" },
  { plan: "プレミアム（月2回の面談・撮影つき）", init: 88000, month: 19800, fee: 220000, extra: "" },
  { plan: "プラチナ（恋愛塾の受講者向け）", init: 33000, month: 11000, fee: 198000, extra: "別途「未来を創る恋愛塾」220,000円" },
];

// IBJの富山県のページに掲載された13件の代表プラン（2026-12-20・IBJ掲載額・税込・1年総額の低い順）
const prefShops = [
  { name: "縁むすびKEN", id: "26877", city: "富山市", plan: "ベーシックプラン", init: 66000, month: 6600, fee: 110000 },
  { name: "HAREKON縁樹", id: "13682", city: "射水市", plan: "ライトプラン", init: 66000, month: 5500, fee: 220000 },
  { name: "ご縁むすんでひらいて", id: "67496", city: "富山市", plan: "ライトプラン（お見合い料5,500円）", init: 49500, month: 8800, fee: 220000 },
  { name: "婚活サロン シャノワール", id: "73304", city: "富山市", plan: "シンプルプラン（お見合い料2,200円）", init: 88000, month: 8800, fee: 198000 },
  { name: "北陸ブライダルnet", id: "87239", city: "高岡市", plan: "30代の婚活応援プラン（お見合い料3,300円）", init: 74250, month: 5500, fee: 260000 },
  { name: "黒部結婚相談所", id: "62712", city: "黒部市", plan: "スタンダードプラン（お見合い料8,000円）", init: 63000, month: 5000, fee: 300000 },
  { name: "e - tokimeki", id: "46246", city: "富山市", plan: "ときめき♡プラン", init: 77000, month: 11000, fee: 220000 },
  { name: "egao結婚相談所", id: "33408", city: "富山市", plan: "ベーシックコース", init: 88000, month: 11000, fee: 220000 },
  { name: "アイリュ・ウェディングパートナー", id: "19443", city: "高岡市", plan: "ゴールド", init: 66000, month: 16500, fee: 220000 },
  { name: "はっぴーロード", id: "95396", city: "砺波市", plan: "スタンダードプラン", init: 88000, month: 11000, fee: 275000 },
  { name: "PIPLE mariage", id: "55137", city: "富山市", plan: "IBJアクティブプラン（お見合い料5,000円）", init: 110000, month: 11000, fee: 330000 },
  { name: "オフィス・ラッキーゲート", id: "68218", city: "富山市", plan: "ラッキーゲートプラン", init: 220000, month: 11000, fee: 220000 },
  { name: "ツヴァイ富山店", id: "79785", city: "富山市", plan: "IBJプラン", init: 129800, month: 18700, fee: 220000 },
];

// 高岡地区広域圏事務組合のイベント情報に掲載された2026年度（4月以降）の催し
const events = [
  { date: "5月31日（日）", title: "おとなの婚活（主催：キューピットTAKAOKA、後援：広域圏）", place: "高岡市ふれあい福祉センター", age: "概ね45歳以上・男女各10名程度", price: "男性2,500円／女性1,000円" },
  { date: "6月20日（土）", title: "プロフィールお見合い会", place: "高岡地区広域圏事務組合（氷見市）", age: "25〜45歳・定員なし", price: "無料" },
  { date: "7月11日（土）", title: "パフェ作り恋活", place: "ホテルニューオータニ高岡", age: "25〜35歳くらい・男女各8名", price: "男性3,000円／女性1,000円" },
  { date: "8月23日（日）", title: "らでん体験恋活", place: "小矢部市民交流プラザ", age: "30〜42歳くらい・男女各8名程度", price: "男性2,000円／女性1,000円" },
  { date: "10月10日（土）", title: "たかおか秋空恋さんぽ（主催：富山県）", place: "高岡古城公園", age: "県内在住の20〜39歳・男女各100名", price: "1,000円" },
  { date: "10月31日（土）", title: "マッチングアプリセミナー＆自己紹介・会話のコツ講座", place: "富山県高岡文化ホール", age: "20歳以上・18名まで", price: "無料" },
  { date: "11月14日（土）", title: "恋の予感はバスに乗って（3市を巡るバスツアー）", place: "集合：高岡広域エコ・クリーンセンター（氷見市）", age: "25〜40歳くらい・男女各20名", price: "男性4,000円／女性2,000円" },
  { date: "12月12日（土）", title: "ハーブに恋して。2026", place: "1970西繊ビル 紡（高岡市守山町）", age: "35〜47歳くらい・男女各8名", price: "男性2,000円／女性1,000円" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（16富山県）
const trend = [
  { year: 2019, city: 620, birth: 994, divorce: 214, toyamaCity: 1932, pref: 4226 },
  { year: 2020, city: 594, birth: 987, divorce: 164, toyamaCity: 1742, pref: 3720 },
  { year: 2021, city: 590, birth: 988, divorce: 207, toyamaCity: 1622, pref: 3548 },
  { year: 2022, city: 590, birth: 987, divorce: 173, toyamaCity: 1637, pref: 3496 },
  { year: 2023, city: 562, birth: 857, divorce: 176, toyamaCity: 1508, pref: 3276 },
  { year: 2024, city: 593, birth: 798, divorce: 177, toyamaCity: 1537, pref: 3324 },
  { year: 2025, city: 564, birth: 815, divorce: 193, toyamaCity: 1604, pref: 3336 },
];

// 令和2年国勢調査 第4-3表から算出（未婚者数は高岡市）
const census = [
  { age: "25〜29歳", uM: 2542, uF: 1874, cM: "73.6%", cF: "61.2%", pM: "74.2%", pF: "60.7%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 1895, uF: 1169, cM: "51.0%", cF: "34.8%", pM: "49.8%", pF: "33.3%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 1597, uF: 919, cM: "38.1%", cF: "22.8%", pM: "36.8%", pF: "21.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 1691, uF: 938, cM: "33.1%", cF: "19.5%", pM: "31.2%", pF: "18.0%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 1915, uF: 1000, cM: "29.6%", cF: "16.4%", pM: "27.5%", pF: "15.2%", jM: "27.2%", jF: "17.6%" },
];

const COST_MEDIAN = 399200;

export const metadata: Metadata = {
  title: "高岡市の婚活｜結婚相談所は市内2件・県内13件の1年総額中央値429,000円、広域圏の婚活イベントと引越費用補助30万円",
  description:
    "高岡市で婚活をする方向けに、IBJに掲載された市内2件と富山県内13件の結婚相談所の料金を集計しました。高岡地区広域圏の2026年度の婚活イベント、市の結婚新生活支援事業（上限30万円）、adoorの停止状況、婚姻件数と未婚率を整理しています。",
  alternates: { canonical: "/knowledge/takaoka/" },
};

const faqs = [
  {
    q: "高岡市内の結婚相談所はいくつありますか？料金はどのくらいですか？",
    a: "IBJの高岡市のページに掲載されている相談所は、2026年12月20日時点でアイリュ・ウェディングパートナー（丸の内）と北陸ブライダルnet（福岡町）の2件です。入会時初期費用・月会費12か月分・成婚料を合計した1年総額は、アイリュのゴールドプランが484,000円、北陸ブライダルnetは公式サイトの金額で計算すると20代394,000円・30代425,000円・40代以上539,000円です（当サイト算出・税込）。北陸ブライダルnetは別にお見合い料が1回2,200円〜5,500円かかります。",
  },
  {
    q: "富山県内の結婚相談所と比べて、高岡市の相談所の料金は高いですか？",
    a: "IBJに掲載された富山県内13件の代表プランでは、1年総額の中央値は429,000円（255,200円〜574,200円）でした（当サイト算出）。高岡市の2件の代表プラン（IBJ掲載額で400,250円と484,000円）は、この範囲の中ほどにあります。当サイトが調べた全国24社の中央値399,200円と比べると、県内13件の中央値は29,800円高い水準です。",
  },
  {
    q: "高岡市で参加できる公的な婚活イベントはありますか？",
    a: "高岡市・氷見市・小矢部市でつくる高岡地区広域圏事務組合が、出会いイベントやセミナーを開いています。2026年度は、7月のパフェ作り恋活（25〜35歳くらい）、8月のらでん体験恋活、11月のバスツアー、12月12日のハーブティー作り（35〜47歳くらい）などが開催され、参加費は男性2,000円〜4,000円、女性1,000円〜2,000円です。申込みが多い場合は3市に在住・在勤の方が優先されます。",
  },
  {
    q: "高岡市で結婚したときに受けられる補助はありますか？",
    a: "高岡市結婚新生活支援事業では、2026年4月1日〜2027年3月31日に婚姻届が受理され、夫婦ともに39歳以下、夫婦の所得の合計が500万円未満などの要件を満たす世帯に、市内の新居への引越費用を1世帯あたり上限30万円補助します。富山県外から移住した新婚世帯には、別に家賃の2分の1（上限月額25,000円・最大24か月）を支援する移住新婚世帯家賃支援金があります。",
  },
  {
    q: "とやまマリッジサポートセンター（adoor）は今使えますか？",
    a: "2026年12月20日時点で、adoorのマッチングシステムとホームページは2026年12月8日17時から停止したままです。12月16日の第3報では、再開時期は未定で、閲覧・初回登録・更新の予約は来所しても対応できないと案内されています。交際やお引き合わせの連絡はセンター（076-471-6510）で受け付けています。",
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
  headline: "高岡市の婚活：市内と富山県内の結婚相談所の料金集計、高岡地区広域圏の婚活イベント、結婚新生活支援事業、婚姻件数と未婚率",
  description:
    "IBJに掲載された高岡市内2件・富山県内13件の結婚相談所の料金、高岡地区広域圏事務組合の婚活イベントと縁結びボランティア、高岡市の結婚新生活支援事業と移住新婚世帯家賃支援金、とやまマリッジサポートセンターの停止状況、人口動態統計の婚姻件数、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/takaoka/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "高岡市の婚活", item: "https://mu-su-bi-ba.com/knowledge/takaoka/" },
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
const hbOfficial = (p: (typeof hokuriku)[number]) => p.hbInit + (p.hbSupport + p.month) * 12 + p.fee;
const median = (v: number[]) => {
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const pct = (from: number, to: number) => (((to - from) / from) * 100).toFixed(1);

export default function KnowledgeTakaoka() {
  const w = prefShops.map(withFee);
  const wMed = median(w);
  const wMin = Math.min(...w);
  const wMax = Math.max(...w);
  const under = w.filter((t) => t < COST_MEDIAN).length;
  const toyamaCityW = prefShops.filter((s) => s.city === "富山市").map(withFee);
  const first = trend[0];
  const last = trend[trend.length - 1];
  const men = census.slice(0, 3).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(0, 3).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "高岡市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          高岡市の婚活：市内の結婚相談所2件と富山県内13件の料金（1年総額の中央値429,000円）、高岡地区広域圏の婚活イベントと引越費用補助30万円
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月20日（相談所の料金、高岡市・高岡地区広域圏事務組合・とやまマリッジサポートセンターの情報は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />高岡市内のIBJ加盟の相談所は2件で、県内13件の1年総額の中央値は429,000円でした
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの高岡市のページに掲載されている相談所は<strong>2件</strong>（丸の内・福岡町）です。富山県全体では13件で、うち8件は富山市にあります。13件の代表プランの1年総額（入会時初期費用＋月会費12か月分＋成婚料）は<strong>{yen(wMin)}〜{yen(wMax)}、中央値{yen(wMed)}</strong>でした（当サイト集計）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>公的な出会いの場は、高岡市・氷見市・小矢部市でつくる<strong>高岡地区広域圏事務組合</strong>の婚活イベント（参加費 無料〜4,000円）と縁結びボランティアです。県の<strong>adoor</strong>は2026年12月8日からシステムが停止しており、12月20日時点で再開時期は未定です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後の住まいには、高岡市の<strong>結婚新生活支援事業（引越費用を上限30万円補助・夫婦ともに39歳以下）</strong>があり、県外から移住した新婚世帯には家賃支援（上限月額25,000円・最大24か月）もあります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の高岡市の婚姻件数は<strong>{num(last.city)}件</strong>で、2019年から{Math.abs(Number(pct(first.city, last.city)))}%の減少にとどまりました（富山県全体は{Math.abs(Number(pct(first.pref, last.pref)))}%減）。30〜34歳男性の未婚率は51.0%で、富山県（49.8%）・全国（47.4%）を上回ります。</span></li>
          </ul>
        </div>

        <CenterStopNotice center="toyama" />

        <section className={section}>
          <h2 className={h2}>高岡市在住・在勤の方が利用できる婚活の場と費用</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場</th><th className={th}>費用</th><th className={th}>出会い方</th><th className={th}>2026年12月20日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>市内の結婚相談所<br />（IBJ掲載の2件）</td><td className={td}>1年総額 394,000円〜539,000円（成婚料込み・プランによる）</td><td className={td}>カウンセラーの支援を受け、IBJの会員とお見合いをする</td><td className={td}>2件とも掲載中</td></tr>
                  <tr className={tr}><td className={td}>高岡地区広域圏事務組合の<br />婚活イベント・セミナー</td><td className={td}>1回 無料〜4,000円（男女で異なる）</td><td className={td}>少人数の体験型イベント、プロフィールお見合い会、セミナー</td><td className={td}>12月12日開催の回までを掲載。2027年1月以降の案内は未掲載</td></tr>
                  <tr className={tr}><td className={td}>縁結びボランティア<br />（高岡・氷見・小矢部）</td><td className={td}>相談・サポート登録は無料</td><td className={td}>ボランティアが希望条件を聞き、引き合わせを行う</td><td className={td}>受付中（20〜50歳）</td></tr>
                  <tr className={tr}><td className={td}>とやまマリッジサポートセンター<br />（adoor・富山県）</td><td className={td}>入会登録料10,000円（2年間）。満30歳以上の3市在住者は半額助成</td><td className={td}>会員制のマッチングシステムとお引き合わせ</td><td className={td}>2026年12月8日からシステム停止中・再開時期未定</td></tr>
                  <tr className={tr}><td className={td}>高岡市結婚新生活支援事業</td><td className={td}>引越費用を上限30万円補助</td><td className={td}>（結婚後の引越費用の支援）</td><td className={td}>受付中（2027年3月31日まで）</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={IBJ_TAKAOKA_URL} {...ext}>IBJ「富山県高岡市のおすすめ結婚相談所一覧」</a>・<a href={HBNET_PLAN_URL} {...ext}>北陸ブライダルnet「プラン・料金のご案内」</a>・<a href={KOUIKI_EVENT_URL} {...ext}>高岡地区広域圏事務組合「イベント情報」</a>・<a href={KOUIKI_KIBOU_URL} {...ext}>同「あなたの婚活を応援します!」</a>・<a href={MSC_TOP_URL} {...ext}>とやまマリッジサポートセンター</a>・<a href={CITY_SHINSEIKATSU_URL} {...ext}>高岡市「高岡市結婚新生活支援事業」</a>（いずれも2026年12月20日確認）。1年の金額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>高岡市内の結婚相談所2件の料金</h2>
          <div className={body}>
            <p>
              IBJの高岡市のページに掲載されている相談所は、高岡古城公園近くの高岡商工ビルにあるアイリュ・ウェディングパートナー（万葉線 広小路駅 徒歩1分）と、福岡町下老子の北陸ブライダルnet（あいの風とやま鉄道 福岡駅 徒歩15分以上）の2件です。いずれもIBJのページで駐車場ありと案内されています。表の「1年総額」は、入会時の費用・月額の費用12か月分・成婚料の合計で、1年以内に成婚して退会した場合の目安です。
            </p>
            <p className="font-medium text-[#2C2C2C]">北陸ブライダルnet（年代別の3プラン）</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>プラン</th><th className={th}>公式：入会金＋登録料</th><th className={th}>公式：活動サポート費＋月会費（月）</th><th className={th}>成婚料</th><th className={th}>お見合い料（1回）</th><th className={th}>1年総額（公式の金額）</th><th className={th}>参考：IBJ掲載額での1年総額</th></tr></thead>
                <tbody>
                  {hokuriku.map((p) => (
                    <tr key={p.plan} className={tr}><td className={td}>{p.plan}</td><td className={td}>{yen(p.hbInit)}</td><td className={td}>{yen(p.hbSupport)}＋{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={td}>{yen(p.omiai)}</td><td className={`${td} font-medium`}>{yen(hbOfficial(p))}</td><td className={td}>{yen(withFee(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              北陸ブライダルnetの公式サイトでは、月会費とは別に「活動サポート費」が毎月かかると記載されています（20代・30代は月2,750円、40代からは月5,500円）。IBJのページの入会時初期費用（63,250円・74,250円・82,500円）は、公式の入会金と登録料の合計より8,250円（40代からは16,500円）多く、活動サポート費の3か月分と同じ額です。IBJの掲載額だけで計算すると1年総額は公式の金額より24,750円〜49,500円低くなるため、表では公式の金額による1年総額を主に示しています。成婚料は240,000円〜275,000円で、お見合いのたびに2,200円〜5,500円がかかります。公式サイトでは、営業時間は9時〜17時、年末年始のみ休みで、土曜・日曜・祝日も相談を受け付けると案内されています（IBJのページでは土曜・日曜が定休日と表示されています）。
            </p>
            <p className="font-medium text-[#2C2C2C]">アイリュ・ウェディングパートナー（IBJ掲載額）</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>プラン</th><th className={th}>入会時初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年の活動費（成婚料別）</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {ayllu.map((p) => (
                    <tr key={p.plan} className={tr}><td className={td}>{p.plan}{p.extra && <><br /><span className="text-xs text-[#2C2C2C]/55">{p.extra}</span></>}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={td}>{yen(yearly(p))}</td><td className={`${td} font-medium`}>{yen(withFee(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              アイリュ・ウェディングパートナーは、3プランともお見合い料が0円です。プラチナプランは1年総額が363,000円と最も低く見えますが、IBJのページには「恋愛塾希望の方のみお申込可能」とあり、恋愛塾の220,000円を加えると583,000円になります。恋愛塾を受講しない場合の基本はゴールドプラン（月1回の面談）で、1年総額は484,000円です。オンライン面談・出張面談に対応し、サービス対応地域は新潟県・富山県・石川県・福井県・長野県とされています。公式サイトでは、2026年12月20日時点で料金の掲載を確認できませんでした。
            </p>
            <p className={note}>出典：<a href={ibj("87239")} {...ext}>IBJ 北陸ブライダルnet</a>・<a href={HBNET_PLAN_URL} {...ext}>北陸ブライダルnet「プラン・料金のご案内」</a>・<a href={HBNET_TOP_URL} {...ext}>同 公式トップ</a>・<a href={ibj("19443")} {...ext}>IBJ アイリュ・ウェディングパートナー</a>・<a href={AYLLU_URL} {...ext}>アイリュ 公式サイト</a>（いずれも2026年12月20日確認・税込）。IBJの相談所ページには「掲載している料金情報は最新ではない可能性があります」と記載されています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>富山県内のIBJ加盟13件の料金（当サイト集計）</h2>
          <div className={body}>
            <p>
              高岡市内の相談所は2件のため、通える範囲の比較として、IBJの富山県のページに掲載された13件（全31プラン）を同じ方法で集計しました。プランが複数ある相談所は、年齢・職業の条件つきのプランと、別料金のコースを前提とするプランを除き、1年総額が最も低いプランを代表としています（北陸ブライダルnetは年代別のため30代のプラン）。金額はIBJの掲載額で、並びは金額の順です。サービスの評価ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・代表プラン</th><th className={th}>所在地</th><th className={th}>入会時初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {prefShops.map((s) => (
                    <tr key={s.id} className={tr}><td className={td}><a href={ibj(s.id)} {...ext}>{s.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{s.plan}</span></td><td className={td}>{s.city}</td><td className={td}>{yen(s.init)}</td><td className={td}>{yen(s.month)}</td><td className={td}>{yen(s.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(s))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              13件の代表プランの中央値は、入会時初期費用77,000円、月会費11,000円、成婚料220,000円、1年総額{yen(wMed)}でした。成婚料は220,000円が7件で最も多く、300,000円以上も2件あります。当サイトが公式料金を確認した<Link href="/knowledge/cost/" className="underline">全国24社の1年総額（成婚料込み）の中央値{yen(COST_MEDIAN)}（125,400円〜807,400円）</Link>と比べると、県内13件の中央値は29,800円高く、{yen(COST_MEDIAN)}未満は13件中{under}件でした。北陸ブライダルnetを公式の金額（425,000円）に置き換えても、中央値は変わりません。
            </p>
            <p>
              所在地は富山市が8件（1年総額の中央値{yen(median(toyamaCityW))}）、高岡市が2件、射水市・砺波市・黒部市が各1件です。高岡市の2件の代表プラン（IBJ掲載額で400,250円・484,000円）は、県内の分布の中ほどに位置します。1年総額が最も低い縁むすびKENのベーシックプランは成婚料110,000円で、お見合いの申込みは月20件までです。月会費が5,000円〜5,500円と低いプランは、お見合い料が1回3,300円〜8,000円かかるものや、ご自身のペースで進める形式のものが中心です。お見合いの回数が多い方は、お見合い料を含めて比べると実際の負担に近づきます。
            </p>
            <p className={note}>出典：<a href={IBJ_TOYAMA_URL} {...ext}>IBJ「富山県のおすすめ結婚相談所一覧」</a>（「相談所数 13 件」）と各相談所ページの料金プラン欄（2026年12月20日確認・税込）。13件はIBJの加盟店に限った集計で、他の連盟だけに加盟する相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>高岡地区広域圏事務組合の婚活イベントと縁結びボランティア</h2>
          <div className={body}>
            <p>
              高岡市は、氷見市・小矢部市とともに高岡地区広域圏事務組合（事務局は氷見市）を通じて婚活支援を行っており、2015年度（平成27年度）から続く事業です。男女各8名程度の体験型イベントが中心で、2026年度（4月以降）にイベント情報へ掲載された催しは次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日（2026年）</th><th className={th}>内容</th><th className={th}>会場</th><th className={th}>対象・定員</th><th className={th}>参加費</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.date} className={tr}><td className={td}>{e.date}</td><td className={td}>{e.title}</td><td className={td}>{e.place}</td><td className={td}>{e.age}</td><td className={td}>{e.price}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              組合が主催するイベントは、申込みが多い場合に抽選となり、高岡市・氷見市・小矢部市に在住または勤務する方が優先されます。参加費は現金払いで、当日に連絡なく欠席した場合は以後の参加ができないと案内されています。12月20日時点で、2027年1月以降のイベントはイベント情報に掲載されていません。このほか、婚活用のプロフィール写真撮影会（3,000円・2027年2月28日まで、申込みは2月14日まで）と、本人や三親等内の親族が各分野の専門家に相談できる無料婚活相談（2027年2月28日まで）が実施されています。
            </p>
            <p>
              組合の「令和8年度地域少子化対策重点推進事業実施計画書」によると、2024年度のセミナー・イベントの参加者は97人、引き合わせ（カップリング）が成立したのは14組で、2026年度は140人・20組を目標としています。同じ計画書では、課題として「婚活イベントへの女性集客が困難な状況にある」と記載されています。縁結びボランティアによる成婚数は累計19件（2025年12月末時点）で、ボランティアのサポート登録者は96人（2026年1月末時点）です。縁結びボランティアの対象は20〜50歳の独身の方で、高岡地区のボランティアは、男性は高岡市内に在住または勤務する方、女性は住所の条件なしで登録できます。相談やサポート登録に費用はかかりません。
            </p>
            <p className={note}>出典：<a href={KOUIKI_TOP_URL} {...ext}>高岡地区広域圏事務組合「広域縁結びプロジェクト」</a>・<a href={KOUIKI_EVENT_URL} {...ext}>同「イベント情報」と各イベントのページ</a>・<a href={KOUIKI_KIBOU_URL} {...ext}>同「あなたの婚活を応援します!」</a>・<a href={KOUIKI_PLAN_URL} {...ext}>同「令和８年度地域少子化対策重点推進事業実施計画書」（PDF）</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>adoorの停止と高岡サテライト会場、登録料の助成</h2>
          <div className={body}>
            <p>
              富山県のとやまマリッジサポートセンター（adoor）は、ウイング・ウイング高岡（高岡市末広町）で日曜日に「高岡サテライト会場」を開いており、高岡地区広域圏事務組合の11月16日のお知らせでは、12月は6日・13日・20日・27日（10時〜16時、501研修室）が予定日とされていました。ただし、adoorのマッチングシステムは12月8日17時から停止しており、センターの12月16日の第3報では、閲覧・初回登録・更新の予約は停止期間中に来所しても対応できないとされています。サテライト会場へ行く前に、センター（076-471-6510、火〜金 10時〜17時・土日 10時〜15時、12月28日〜1月4日は休み）で状況をご確認ください。相談の予約はメールで受け付けています。
            </p>
            <p>
              高岡市・氷見市・小矢部市に住所がある満30歳以上の方は、adoorの入会登録料（10,000円）の半額（上限5,000円）を組合から助成されます。申請書・登録料の領収書の写し・住所を確認できる書類の写しを組合の総務課へ郵送または持参します。adoorの料金・入会条件・会員数は<Link href="/knowledge/toyama/" className="underline">富山県の結婚相談所と結婚支援</Link>で詳しく整理しています。
            </p>
            <p className={note}>出典：<a href={MSC_TOP_URL} {...ext}>とやまマリッジサポートセンター「マッチングシステム一時停止のお知らせ」（12月16日第3報）</a>・<a href={KOUIKI_SAT_URL} {...ext}>高岡地区広域圏事務組合「とやまマリッジサポートセンター『高岡サテライト会場』12月開催日程」（2026年11月16日）</a>・<a href={KOUIKI_KIBOU_URL} {...ext}>同「あなたの婚活を応援します!」</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>高岡市の結婚新生活支援事業と移住新婚世帯家賃支援金</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>結婚新生活支援事業（建築政策課）</th><th className={th}>移住新婚世帯家賃支援金（チェンジ推進課）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>対象となる婚姻</td><td className={td}>2026年4月1日〜2027年3月31日に婚姻届が受理された世帯</td><td className={td}>初回申請日前1年以内に婚姻届を提出した世帯</td></tr>
                  <tr className={tr}><td className={td}>年齢</td><td className={td}>夫婦ともに39歳以下（婚姻届の受理日）</td><td className={td}>夫婦のいずれかが満40歳未満</td></tr>
                  <tr className={tr}><td className={td}>主な要件</td><td className={td}>市内に新居、夫婦の所得の合計500万円未満、ライフデザイン講座などを夫婦ともに受講</td><td className={td}>夫婦のいずれかが富山県外から転入して1年以内、市内の民間賃貸住宅、5年以上定住する意思</td></tr>
                  <tr className={tr}><td className={td}>対象の費用</td><td className={td}>引越業者・運送業者に支払った引越費用</td><td className={td}>家賃（住宅手当を差し引いた額）</td></tr>
                  <tr className={tr}><td className={td}>金額</td><td className={td}>1世帯あたり上限30万円</td><td className={td}>2分の1（上限月額25,000円・最大24か月）</td></tr>
                  <tr className={tr}><td className={td}>申請期限</td><td className={td}>住所を移してから3か月以内、かつ2027年3月31日まで</td><td className={td}>予算の上限に達し次第終了</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              結婚新生活支援事業の対象は引越費用に限られ、ご自身でレンタカーを使って運んだ場合や、不用品の処分費用は対象外です。市の実施計画では、2026年度の総事業費は150万円で、2025年度の申請は5世帯の見込み（12月までの実績2世帯）と記載されています。家賃支援金は、2026年4月1日以降に県外から移住した世帯が対象で、市外へ転出したり2年未満で賃貸借契約を解除したりした場合は返還を求められることがあります。
            </p>
            <p className={note}>出典：<a href={CITY_SHINSEIKATSU_URL} {...ext}>高岡市「高岡市結婚新生活支援事業」（2026年6月19日更新）</a>・<a href={CITY_SHINSEIKATSU_PLAN_URL} {...ext}>同 実施計画（PDF）</a>・<a href={CITY_YACHIN_URL} {...ext}>高岡市「高岡市移住新婚世帯家賃支援金」（2026年5月1日更新）</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>高岡市の婚姻件数：2019年から9.0%減</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>高岡市 婚姻件数</th><th className={th}>高岡市 出生数</th><th className={th}>高岡市 離婚件数</th><th className={th}>富山市 婚姻件数</th><th className={th}>富山県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.birth)}人</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.toyamaCity)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              高岡市の婚姻件数は、2019年の{num(first.city)}件から2023年の562件まで減ったあと、2024年は593件、2025年は{num(last.city)}件でした。2019年と比べた減少率は{Math.abs(Number(pct(first.city, last.city)))}%で、富山県全体（{Math.abs(Number(pct(first.pref, last.pref)))}%減）や富山市（{Math.abs(Number(pct(first.toyamaCity, last.toyamaCity)))}%減）より小さくなっています。2025年の件数は県内10市のうち富山市に次ぐ2番目で、県全体の約{((last.city / last.pref) * 100).toFixed(1)}%にあたり、1か月あたりでは約47件です（当サイト算出）。一方、出生数は2019年の994人から2025年は815人へ{Math.abs(Number(pct(first.birth, last.birth)))}%減りました。
            </p>
            <p>
              高岡地区広域圏事務組合の実施計画書では、2024年の高岡市の婚姻率（人口千人当たり）は3.9で、国の4.0を下回ると記載されています。婚姻件数は夫婦の住所地で数えるため、転入・転出や年齢構成の影響も受けます。減少が小さい理由は、この統計からは断定できません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（16富山県）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月20日確認）、<a href={KOUIKI_PLAN_URL} {...ext}>高岡地区広域圏事務組合 実施計画書（PDF）</a>。増減率・順位・割合は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>高岡市の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>高岡市の未婚者（男性／女性）</th><th className={th}>高岡市の未婚率（男性／女性）</th><th className={th}>富山県（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.cM}／{c.cF}</td><td className={td}>{c.pM}／{c.pF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査で、高岡市の男性の未婚率は30歳以上のすべての年代で富山県と全国を上回りました。30〜34歳は51.0%で、富山県より1.2ポイント、全国より3.6ポイント高く、40〜44歳でも33.1%です。女性は富山県よりやや高いものの、30〜34歳（34.8%）では全国（35.2%）とほぼ同じです。25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の{(men / women).toFixed(2)}倍です（当サイト算出）。同じ計算で富山県は1.54倍、富山市は1.49倍、全国は1.29倍です。
            </p>
            <p>
              国勢調査は常住地で集計するため、市外から高岡市内に通勤する方は含まれません。都道府県別の比較は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>にまとめています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月20日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>アイリュ・ウェディングパートナーの料金は、公式サイトで確認できず、IBJの掲載額のみで掲載しています。</li>
              <li>県内13件のうち高岡市の2件以外の11件は、公式サイトとの照合を行っておらず、IBJの掲載額で集計しています。</li>
              <li>IBJ以外の連盟だけに加盟する高岡市内の相談所の数は、公式情報では確認できませんでした。</li>
              <li>adoorの再開時期と、停止期間中の高岡サテライト会場の開設の有無は、12月20日時点で公表されていません。</li>
              <li>高岡地区広域圏事務組合の2027年1月以降のイベント日程と、2026年度の各イベントの参加者数・マッチング数は掲載されていません。</li>
              <li>結婚新生活支援事業の2026年度の申請件数と予算の残額は公表されていません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/toyama/" className={pill}>富山県の結婚相談所と結婚支援</Link>
            <Link href="/knowledge/asahi-toyama/" className={pill}>朝日町（富山県）の婚活支援</Link>
            <Link href="/knowledge/kanazawa/" className={pill}>金沢市の婚活</Link>
            <Link href="/knowledge/ishikawa/" className={pill}>石川県の結婚支援</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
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

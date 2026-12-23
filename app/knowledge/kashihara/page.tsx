import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-20 確認）。
// ・IBJ 加盟相談所：IBJ「奈良県橿原市のおすすめ結婚相談所一覧」https://www.ibjapan.com/area/nara/kashihara/（相談所数4件）と
//   各相談所ページ https://www.ibjapan.com/area/nara/<加盟番号>/ の料金プラン（4件・10プラン）。
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（成婚料込み。お見合い料・オプション・更新料は含まない。兄弟ページ koshigaya・fujisawa・nerima と同じ定義）。
//   各相談所の代表値は「プラン名に年代などの条件が書かれていないプラン」のうち1年総額が最も低いもの（条件語：20代・30代・U29・29歳・39歳・シングル・限定）。
//   中央値は4件の2番目と3番目の平均（462,000 + 492,800）÷ 2 = 477,400円。
//   元の行：ibj_plans.csv（全10プラン）・ibj_shop_summary.csv（代表値）。scripts/ibjplans.py・agg.py
//   奈良県内の件数：IBJ 奈良県ページ（34件）・奈良市18・香芝市3・大和高田市2・生駒市2・桜井市1（ibj_near/）
// ・公式サイトとの照合：Ring the Bell（omiainara.com/price/）・HaRiS mariage（haris-haris.com/menu/）・さくら咲ク結婚相談所（sakurasaku-bridal.com/プラン）。
//   婚活サロン Rose rouge は IBJ 掲載の公式サイトがブログ（ameblo.jp/happy-happy0827/）で料金の記載なし
// ・橿原市「『かしはら婚活ルーム』終了のお知らせ」（ページID 2299、2026年12月17日更新）
// ・橿原市「婚活イベント【令和7年度開催分】」（14186）・「婚活イベント【令和8年度開催分】」（17502）と開催報告 14129・14972・20083・16625・17503、
//   チラシ PDF（20251130.pdf・konkatu.pdf）。5回分の元の行：kashihara_city_events.csv。合計は当サイト算出
// ・橿原市 結婚新生活支援補助金 令和7年度チラシ（material/files/group/28/R7kekkonpanhu.pdf）：市サイトでは2026年12月20日時点で404、
//   Wayback Machine 2025年7月17日保存版で確認。令和8年度の案内は市サイトで確認できず
// ・奈良県「なら結婚応援団」トップ・よくある質問・イベントカレンダー（https://www.naradeai.pref.nara.jp/event/）。
//   掲載25件（重複除く）・募集中13件の会場別集計：naradeai_events_unique.csv（scripts/naradeai.py）
// ・桜井市「アメリカンダイナーで楽しむ！カジュアル婚活ランチを開催します！」（2026年12月14日更新）・なら結婚応援団「さくらい恋と未来ラボ」
// ・婚姻件数・離婚件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（29奈良県）e-Stat 各年CSV（fileKind=1）
//   2019=000031981485 / 2020=000032118508 / 2021=000032235749 / 2022=000040101502 / 2023=000040207095 / 2024=000040320357 / 2025=000040503621
//   元の行：vital_rows.csv（scripts/vital.py）。増減率・割合・順位は当サイト算出。
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出（census_rows.csv・census_calc.csv）
// ・民間22社の1年総額：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const IBJ_CITY_URL = "https://www.ibjapan.com/area/nara/kashihara/";
const IBJ_PREF_URL = "https://www.ibjapan.com/area/nara/";
const ibjShopUrl = (id: string) => `https://www.ibjapan.com/area/nara/${id}/`;
const RTB_PRICE_URL = "https://www.omiainara.com/price/";
const HARIS_MENU_URL = "https://haris-haris.com/menu/";
const SAKURA_PLAN_URL = "https://www.sakurasaku-bridal.com/%E3%83%97%E3%83%A9%E3%83%B3";
const ROOM_URL = "https://www.city.kashihara.nara.jp/soshiki/1025/2/1/2299.html";
const EVENT_R7_URL = "https://www.city.kashihara.nara.jp/soshiki/1025/2/1/14186.html";
const EVENT_R8_URL = "https://www.city.kashihara.nara.jp/soshiki/1025/2/1/17502.html";
const SHINSEIKATSU_WB_URL =
  "https://web.archive.org/web/20250717030943/https://www.city.kashihara.nara.jp/material/files/group/28/R7kekkonpanhu.pdf";
const CITY_KEKKON_URL = "https://www.city.kashihara.nara.jp/living_scene/kekkon_rikon/index.html";
const CITY_IJU_URL = "https://www.city.kashihara.nara.jp/soshiki/1027/gyomu/ijusokushin/index.html";
const NARADEAI_URL = "https://www.naradeai.pref.nara.jp/";
const NARADEAI_FAQ_URL = "https://www.naradeai.pref.nara.jp/faq/";
const NARADEAI_EVENT_URL = "https://www.naradeai.pref.nara.jp/event/";
const SAKURAI_LAB_URL = "https://www.naradeai.pref.nara.jp/event/event0001036/";
const SAKURAI_LUNCH_URL =
  "https://www.city.sakurai.lg.jp/sosiki/kodomokateibu/kodomoseisakuka/kekkonnkannrenn/kekkonouen/haropato/10304.html";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503621";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981485";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJ掲載の橿原市内4件。各相談所の代表プラン（上記の規則）。omiai はお見合い料（IBJ 掲載。Ring the Bell は公式サイトの記載）
const shops = [
  { id: "66374", name: "婚活サロン Rose rouge", area: "醍醐町付近", plan: "Roserougeプラン", ini: 100000, mo: 10000, se: 200000, omiai: "掲載なし" },
  { id: "91215", name: "さくら咲ク結婚相談所 奈良サロン", area: "橿原神宮前駅 徒歩3分", plan: "スタンダードプラン", ini: 132000, mo: 11000, se: 198000, omiai: "0円" },
  { id: "79858", name: "Ring the Bell 結婚相談所", area: "橿原神宮前駅 徒歩2分", plan: "フルサポート", ini: 154000, mo: 15400, se: 154000, omiai: "無料（公式サイト）" },
  { id: "15866", name: "ブライダルサポート HaRiS mariage", area: "菖蒲町付近", plan: "大人幸せマリッジプラン", ini: 132000, mo: 13200, se: 220000, omiai: "0円" },
];

// 橿原市主催（かしはら結婚サポーター）の婚活イベント。各回の開催報告ページによる。men/women が null の回は人数の掲載なし
const events = [
  { date: "2025年7月27日", name: "夏の恋を見つけに行こう", venue: "市民活動交流広場", age: "20・30代", men: 15, women: 13, couples: 5 },
  { date: "2025年11月30日", name: "茶道体験で新しい恋、見つけてみませんか⁉", venue: "八木札の辻交流館", age: "35〜49歳", men: null, women: null, couples: 3 },
  { date: "2026年3月22日", name: "春を呼ぶ婚活", venue: "ミグランス（市役所分庁舎）", age: "30〜45歳", men: 10, women: 9, couples: 1 },
  { date: "2026年7月19日", name: "夏恋2026", venue: "市民活動交流広場", age: "20〜39歳", men: 12, women: 14, couples: 5 },
  { date: "2026年11月29日", name: "大人のためのトキメキ茶道体験（第2弾）", venue: "八木札の辻交流館", age: "30〜49歳", men: 12, women: 10, couples: 2 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（29奈良県）
const trend = [
  { year: 2019, city: 581, divorce: 200, nara: 1372, kashiba: 373, pref: 5249 },
  { year: 2020, city: 544, divorce: 184, nara: 1236, kashiba: 307, pref: 4574 },
  { year: 2021, city: 494, divorce: 182, nara: 1161, kashiba: 326, pref: 4435 },
  { year: 2022, city: 523, divorce: 171, nara: 1097, kashiba: 284, pref: 4205 },
  { year: 2023, city: 465, divorce: 190, nara: 1080, kashiba: 294, pref: 4019 },
  { year: 2024, city: 461, divorce: 171, nara: 1047, kashiba: 277, pref: 3856 },
  { year: 2025, city: 519, divorce: 183, nara: 1050, kashiba: 250, pref: 3910 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は橿原市の未婚者数、率は配偶関係不詳を除いて算出（市／県／全国）
const census = [
  { age: "25〜29歳", cM: 1819, cF: 1827, rM: "70.8%", rF: "64.6%", kM: "74.3%", kF: "67.0%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 1346, cF: 1116, rM: "47.3%", rF: "37.2%", kM: "47.4%", kF: "37.9%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 1017, cF: 815, rM: "33.2%", rF: "25.5%", kM: "34.3%", kF: "25.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 911, cF: 808, rM: "25.9%", rF: "20.6%", kM: "27.5%", kF: "20.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 1018, cF: 813, rM: "23.9%", rF: "17.7%", kM: "24.1%", kF: "17.4%", jM: "27.2%", jF: "17.6%" },
];

export const metadata: Metadata = {
  title: "橿原の婚活｜市内の結婚相談所4件の1年総額は中央値477,400円、市の婚活ルーム終了と婚姻件数",
  description:
    "橿原市内のIBJ加盟相談所4件の公表料金から成婚料込みの1年総額を計算し、中央値477,400円を算出しました。市の婚活ルームと縁結び制度の終了予定、市主催イベント5回の実績、婚姻件数と未婚率も公式情報で掲載しています。",
  alternates: { canonical: "/knowledge/kashihara/" },
};

const faqs = [
  {
    q: "橿原市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJ公式サイトに掲載されている橿原市内の加盟相談所4件について、年代などの条件がないプランのうち最も安いものの1年総額（入会時初期費用＋月会費12か月分＋成婚料）を当サイトで計算したところ、中央値は477,400円、範囲は420,000円〜510,400円でした。当サイトが料金を確認した全国22社の中央値399,200円を下回る相談所はありませんでした。お見合い料やオプション費用は含んでいません（2026年12月20日確認）。",
  },
  {
    q: "橿原市の「かしはら婚活ルーム」はまだ利用できますか？",
    a: "橿原市は2026年12月17日に、「かしはら婚活ルーム」と「かしはら縁結び制度」を2027年3月31日で終了すると告知しました。婚活ルームは3月まで開かれ、残りの日程は2027年1月9日・2月6日・3月6日です（各日13時30分〜15時、かしはらナビプラザ5階、予約不要）。縁結び制度の新規登録は12月末で終了するため、1月以降は新規の申込みができません。市のページには「新規登録は終了いたしました」との記載もあるため、登録を考えている方は市民協働課（0744-47-0766）にご確認ください。",
  },
  {
    q: "橿原市が主催する婚活イベントはありますか？",
    a: "かしはら結婚サポーターによる市の婚活イベントは、2025年7月から2026年11月までに5回開かれ、市の開催報告によるとカップルは合計16組成立しています。参加費は、チラシの文字で確認できた2回（2025年11月30日・2026年3月22日）とも1人1,000円で、応募多数の場合は市内在住・在勤の方などが優先されました。2026年12月20日時点で、次回の開催の案内は市の公式サイトで確認できませんでした。",
  },
  {
    q: "奈良県に公的な結婚相談所（マッチングの登録制度）はありますか？",
    a: "奈良県の「なら結婚応援団」は、県に登録した企業や店舗、NPOなどが出会いのイベントを主催し、県が情報を発信する仕組みです。公式サイトのよくある質問では「お見合い事業は行っておりません」と案内されており、会員登録制のマッチングはありません。2026年12月20日時点で、イベントカレンダーには募集中のイベントが13件掲載されていましたが、橿原市内の会場のものはありませんでした。",
  },
  {
    q: "橿原市に新婚世帯向けの補助金（結婚新生活支援事業）はありますか？",
    a: "2025年度は、奈良県外から転入した39歳以下の新婚夫婦（世帯所得500万円未満など）を対象に、住宅費や引越費用を最大30万円補助する「結婚新生活支援補助金」を先着順で実施していました。2026年12月20日時点では、市の公式サイトで2026年度の案内を確認できず、2025年度のチラシも表示されなくなっています。新居の契約前に、市の地域振興課（0744-21-1117）にご確認ください。",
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
  headline: "橿原市の婚活の場と費用：市内の結婚相談所4件の料金、市の婚活ルームの終了、市主催イベント5回の実績、婚姻件数と未婚率",
  description:
    "橿原市内のIBJ加盟相談所4件の料金の集計、かしはら婚活ルームと縁結び制度の終了予定、市主催の婚活イベント5回の参加者数とカップル数、なら結婚応援団、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kashihara/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "橿原市の婚活", item: "https://mu-su-bi-ba.com/knowledge/kashihara/" },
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

export default function KnowledgeKashihara() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const mid = totals.length / 2;
  const median = totals.length % 2 === 0 ? (totals[mid - 1] + totals[mid]) / 2 : totals[Math.floor(mid)];
  const below = totals.filter((t) => t < 399200).length;
  const couples = events.reduce((s, e) => s + e.couples, 0);
  const counted = events.filter((e) => e.men !== null);
  const evMen = counted.reduce((s, e) => s + (e.men ?? 0), 0);
  const evWomen = counted.reduce((s, e) => s + (e.women ?? 0), 0);
  const evCouples = counted.reduce((s, e) => s + e.couples, 0);
  const first = trend[0];
  const prev = trend[trend.length - 2];
  const last = trend[trend.length - 1];
  const young = census.slice(0, 3);
  const sumM = young.reduce((s, c) => s + c.cM, 0);
  const sumF = young.reduce((s, c) => s + c.cF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "橿原市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          橿原市の婚活の場と費用：市内の結婚相談所4件の料金、市の婚活ルームの終了、市主催イベント5回の実績、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月20日（料金・イベント・制度の有無は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />橿原市の公的な結婚相談の窓口は2027年3月で終了し、民間の相談所と出会いのイベントが中心になります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ公式サイトに掲載されている橿原市内の加盟相談所は<strong>4件</strong>で、奈良県内では奈良市（18件）に次いで多い市です。各相談所の公表料金から成婚料込みの1年総額を計算すると、<strong>中央値は477,400円</strong>（420,000円〜510,400円）で、全国22社の中央値399,200円を下回る相談所はありませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市の無料の結婚相談の場<strong>「かしはら婚活ルーム」と、無料でお見合いを仲介する「かしはら縁結び制度」は、2027年3月31日で終了</strong>します（2026年12月17日告知）。縁結び制度の新規登録は12月末で終了します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市主催の婚活イベントは2025年7月〜2026年11月に<strong>5回</strong>開かれ、カップルは<strong>合計{couples}組</strong>成立しました。奈良県の「なら結婚応援団」は会員登録制のマッチングを行っておらず、イベントの情報発信が中心です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>橿原市の婚姻件数は2025年に519件で、2019年より約10.7%減りましたが、県全体（約25.5%減）より減り方は小さく、県内の市では奈良市に次いで2番目に多い件数です。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>橿原市にお住まいの方が利用できる婚活の場</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場</th><th className={th}>費用</th><th className={th}>対象</th><th className={th}>2026年12月20日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={IBJ_CITY_URL} {...ext}>市内のIBJ加盟相談所</a><br />（民間・4件）</td><td className={td}>1年総額の中央値 477,400円（420,000円〜510,400円）</td><td className={td}>各相談所の入会条件による</td><td className={td}>相談所ごとの料金は下の表のとおり</td></tr>
                  <tr className={tr}><td className={td}><a href={ROOM_URL} {...ext}>かしはら婚活ルーム</a><br />（市・かしはら結婚サポーターが相談に対応）</td><td className={td}>無料・予約不要</td><td className={td}>市内在住、または結婚後に市内に住むことに関心があるご本人とご家族</td><td className={td}>2027年3月31日で終了。残りは2027年1月9日・2月6日・3月6日</td></tr>
                  <tr className={tr}><td className={td}>かしはら縁結び制度<br />（市・お見合いの仲介）</td><td className={td}>無料</td><td className={td}>市内在住、または結婚後に市内に住むことに関心がある20歳以上50歳未満の独身の方</td><td className={td}>新規登録は12月末で終了。制度は2027年3月31日で終了</td></tr>
                  <tr className={tr}><td className={td}><a href={EVENT_R8_URL} {...ext}>市主催の婚活イベント</a><br />（かしはら結婚サポーター）</td><td className={td}>確認できた回は1人1,000円</td><td className={td}>回ごとに年齢を設定（20〜49歳の範囲）</td><td className={td}>直近は2026年11月29日。次回の案内は確認できませんでした</td></tr>
                  <tr className={tr}><td className={td}><a href={NARADEAI_URL} {...ext}>なら結婚応援団</a><br />（奈良県・イベント情報の発信）</td><td className={td}>イベントごとに主催者が設定</td><td className={td}>イベントごとの年齢範囲の独身の方。県外在住の方も参加可</td><td className={td}>募集中13件を掲載。橿原市内の会場はなし</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所<br />（当サイト実査22社）</td><td className={td}>1年総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも2026年12月20日確認）。市内4件と22社の総額は、1年で成婚退会した場合の当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市内の結婚相談所4件の料金を集計しました</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで橿原市の加盟相談所を調べたところ、2026年12月20日時点で{shops.length}件が掲載されていました。奈良県全体の掲載は34件で、市町村別では奈良市18件、橿原市4件、香芝市3件、大和高田市2件、生駒市2件、桜井市1件です。各相談所のページに掲載された料金プラン（計10プラン）から、1年間活動して成婚した場合の総額を「入会時初期費用＋月会費×12か月＋成婚料」で計算しました。相談所ごとに、プラン名に年代などの条件が書かれていないプランのうち、総額が最も低いものを代表値としています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>所在地の目安</th><th className={th}>プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={td}><a href={ibjShopUrl(s.id)} {...ext}>{s.name}</a></td><td className={td}>{s.area}</td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{s.omiai}</td><td className={td}>{num(total(s))}円</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>※「付近」はIBJの掲載が町名までの相談所です。さくら咲ク結婚相談所の「U29プラン」（1年総額376,200円）と、HaRiS mariage の「20代幸せスタートプラン」（同418,000円）は、年齢の条件があるため代表値から除いています。</p>
            <p>
              4件の1年総額の中央値は{num(median)}円で、当サイトが料金を確認した全国22社の中央値399,200円より約7.8万円高い水準です。399,200円を下回る相談所は4件中{below}件でした。項目別の中央値は初期費用132,000円、月会費12,100円、成婚料199,000円です。最も総額が低いRose rougeは、初期費用100,000円・月会費10,000円と4件の中で最も低く設定されています。
            </p>
            <p>
              成婚料は4件とも異なり、Ring the Bell の154,000円が最も低く、HaRiS mariage の220,000円が最も高くなっています。Ring the Bell は初期費用と月会費が4件の中で最も高い一方で成婚料が低いため、活動期間が1年より長くなるほど、ほかの相談所との総額の差は広がります。どの費用に重きを置いた料金体系かを、活動期間の見込みと合わせて比べることをおすすめします。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">公式サイトとの照合で分かったこと</h3>
            <p>
              Ring the Bell（入会金33,000円＋登録料33,000円＋活動サポート費88,000円、月会費15,400円、成婚料154,000円、お見合い料無料）、HaRiS mariage（入会金88,000円＋登録料44,000円、月会費13,200円、成婚料220,000円）、さくら咲ク結婚相談所（スタンダードプランの初期費用132,000円、月会費11,000円、成婚料198,000円）は、公式サイトの料金表もIBJの掲載と同じ金額でした。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>HaRiS mariage の公式サイトでは、代表値とした「大人幸せマリッジプラン」を「30代以上の方のための」プランと説明しています。20代の方は「20代幸せスタートプラン」が案内されています。</li>
              <li>Ring the Bell は公式サイトで、IBJのほかTMS・JBAの3つのお見合いシステムに加盟していると案内しています。</li>
              <li>さくら咲ク結婚相談所は、公式サイトで「入会金10,000円OFF」のキャンペーン（12月末日まで）を掲載しています。上の表の総額には反映していません。</li>
            </ul>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「奈良県橿原市のおすすめ結婚相談所一覧」</a>・<a href={IBJ_PREF_URL} {...ext}>IBJ「奈良県の結婚相談所」</a>と各相談所ページ（表内のリンク）、<a href={RTB_PRICE_URL} {...ext}>Ring the Bell「Price」</a>・<a href={HARIS_MENU_URL} {...ext}>HaRiS mariage「メニュー」</a>・<a href={SAKURA_PLAN_URL} {...ext}>さくら咲ク結婚相談所「料金プラン」</a>（いずれも2026年12月20日確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。IBJの掲載ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。1年総額にはお見合い料・オプション費用・更新料を含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>かしはら婚活ルームと縁結び制度は2027年3月31日で終了します</h2>
          <div className={body}>
            <p>
              橿原市は2021年4月から、ボランティアの「かしはら結婚サポーター」が結婚の相談に応じる「かしはら婚活ルーム」と、登録者どうしのお見合いを仲介する「かしはら縁結び制度」を無料で実施してきました。市の案内では、縁結び制度で1年間に約60件のお見合いが行われているとしています。2026年12月17日、市はこの2つの事業を2027年3月31日で終了すると告知しました。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>かしはら婚活ルーム</th><th className={th}>かしはら縁結び制度</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>内容</td><td className={td}>かしはら結婚サポーターへの結婚の相談（本人・家族）</td><td className={td}>紙のプロフィールカードを閲覧し、サポーター経由でお見合いを申し込む（一度に2名まで）。お見合いは市民活動交流広場でサポーター立ち会いのもと実施</td></tr>
                  <tr className={tr}><td className={td}>対象</td><td className={td}>市内在住、または結婚後に市内に住むことに関心があるご本人とご家族</td><td className={td}>同上の20歳以上50歳未満の独身の方</td></tr>
                  <tr className={tr}><td className={td}>費用</td><td className={td}>無料・事前申込み不要</td><td className={td}>無料（写真付きの身分証明書の写しが必要）</td></tr>
                  <tr className={tr}><td className={td}>会場・時間</td><td className={td} colSpan={2}>橿原市市民活動交流広場（かしはらナビプラザ5階、大和八木駅南側）。原則毎月第1土曜日の13時30分〜15時（1月は9日）。駐車場・駐輪場はありません</td></tr>
                  <tr className={tr}><td className={td}>今後の予定</td><td className={td}>2027年1月9日・2月6日・3月6日に実施し、3月31日で終了</td><td className={td}>新規登録は12月末で終了。1月以降の婚活ルームでは新規の申込み不可。3月31日で終了</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              同じページの縁結び制度の欄には「新規登録は終了いたしました」との表示もあり、12月末までの登録の受付の扱いはページ上で判断できませんでした。登録を考えている方は、市民協働課（0744-47-0766）にお問い合わせください。終了後に代わりとなる市の相談窓口の案内は、2026年12月20日時点で掲載されていません。
            </p>
            <p className={src}>出典：<a href={ROOM_URL} {...ext}>橿原市「『かしはら婚活ルーム』終了のお知らせ」（ページID 2299、2026年12月17日更新）</a>（2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市主催の婚活イベント5回の参加者数とカップル数</h2>
          <div className={body}>
            <p>
              かしはら結婚サポーターによる市の婚活イベントは、2025年度に3回、2026年度に2回開かれています。市が公開している開催報告から、各回の対象年齢・参加者数・カップル数を当サイトで一覧にしました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>イベント</th><th className={th}>会場</th><th className={th}>対象</th><th className={th}>参加者（男性・女性）</th><th className={th}>カップル</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.date} className={tr}><td className={td}>{e.date}</td><td className={td}>{e.name}</td><td className={td}>{e.venue}</td><td className={td}>{e.age}</td><td className={td}>{e.men !== null ? `${e.men}名・${e.women}名` : "報告に記載なし"}</td><td className={td}>{e.couples}組</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              5回のカップルは合計{couples}組です。参加者数が報告されている4回では、男性{evMen}名・女性{evWomen}名が参加し、{evCouples}組のカップルが成立しました。2025年7月と2026年7月の20〜30代向けの回は、いずれも定員を上回る応募があり、定員を増やして開催したと報告されています。
            </p>
            <p>
              チラシの文字で確認できた2025年11月30日と2026年3月22日の回は、参加費が1人1,000円、定員は男女各12名で、応募多数の場合は橿原市内在住・在勤の方と、市の婚活イベントに初めて参加する方を優先して抽選するとしていました。申込みはチラシのQRコードからのみの受付です。2026年度の残りの期間に開催があるかどうかは、市の公式サイトで確認できませんでした。カップル数はイベント当日のマッチングの結果で、その後の交際や成婚の件数ではありません。
            </p>
            <p className={src}>出典：橿原市<a href={EVENT_R7_URL} {...ext}>「婚活イベント【令和7年度開催分】」</a>・<a href={EVENT_R8_URL} {...ext}>「婚活イベント【令和8年度開催分】」</a>と各回の開催報告・チラシ（いずれも2026年12月20日確認）。合計は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>奈良県のなら結婚応援団と、近隣の桜井市の事業</h2>
          <div className={body}>
            <p>
              奈良県の「なら結婚応援団」は、県に登録した企業や店舗、NPOなどが独身の方向けのイベントやセミナーを主催し、県がその情報を発信する仕組みです。公式サイトのよくある質問では「お見合い事業は行っておりません」と案内されており、近隣の府県のような会員登録制のマッチングはありません。申込みは各主催者に直接行い、奈良県外にお住まいの方も参加できます。2026年12月20日時点で、事業の停止に関するお知らせは掲載されていません。
            </p>
            <p>
              同日にイベントカレンダーを確認したところ、2026年12月〜2027年2月分として25件（重複を除く）が掲載され、うち募集中は13件でした。募集中13件の会場は、奈良市4件、田原本町4件、桜井市2件、オンライン2件、上牧町1件で、橿原市内の会場のイベントはありませんでした（当サイト集計）。
            </p>
            <p>
              橿原市に隣接する桜井市は、市の「愛の花咲くSAKURAIプロジェクト」として、2027年2月13日に25〜39歳の独身の方を対象とした婚活ランチ（桜井駅南口から徒歩2分、男性4,000円・女性3,000円、男女各10名、申込みは2月2日13時まで）を開きます。市の案内ページに居住地の条件は書かれていません。また、ボランティアのメンターが相談に応じ、登録者どうしの顔合わせを調整する「さくらい恋と未来ラボ」（毎月1回、無料・完全予約制）は、なら結婚応援団の掲載で「どなたでもご利用いただけます」とされています。
            </p>
            <p className={src}>出典：<a href={NARADEAI_URL} {...ext}>なら結婚応援団 トップページ</a>・<a href={NARADEAI_FAQ_URL} {...ext}>「よくある質問」</a>・<a href={NARADEAI_EVENT_URL} {...ext}>「イベントカレンダー」</a>・<a href={SAKURAI_LAB_URL} {...ext}>「さくらい恋と未来ラボ」</a>、<a href={SAKURAI_LUNCH_URL} {...ext}>桜井市「アメリカンダイナーで楽しむ！カジュアル婚活ランチを開催します！」（2026年12月14日更新）</a>（いずれも2026年12月20日確認）。会場の市町村別の件数は当サイト集計。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>橿原市の結婚新生活支援補助金（2025年度の内容）</h2>
          <div className={body}>
            <p>
              橿原市は2025年度、奈良県外から転入して市内で新生活を始める新婚夫婦を対象に、住宅の賃料・取得費・リフォーム費用や引越費用を最大30万円補助する「結婚新生活支援補助金」を先着順で実施していました。2025年度のチラシに記載された主な条件は次のとおりです。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>2025年4月1日〜2026年3月31日に結婚し、夫婦の一方または両方が奈良県外から転入したこと（転入前1年以内に県内の住民登録がないこと）</li>
              <li>婚姻の届出の受理日に夫婦とも39歳以下であること、夫婦の所得の合計が500万円未満であること</li>
              <li>夫婦とも橿原市に5年を超えて住む意思があること（申請日から5年以内に転出すると返還の対象）</li>
            </ul>
            <p>
              2026年12月20日時点では、市の公式サイトで2026年度の募集の案内を確認できず、2025年度のチラシのPDFも表示されなくなっていました（内容はインターネット上の保存版で確認しています）。市の「結婚・離婚」の分類や移住促進のページにも、この補助金の案内は見当たりませんでした。県外からの転入と結婚を予定している方は、地域振興課（0744-21-1117）に今年度の実施の有無をご確認ください。
            </p>
            <p className={src}>出典：橿原市「結婚新生活支援補助金」令和7年度チラシの<a href={SHINSEIKATSU_WB_URL} {...ext}>Wayback Machine 保存版（2025年7月17日）</a>、橿原市<a href={CITY_KEKKON_URL} {...ext}>「結婚・離婚」</a>・<a href={CITY_IJU_URL} {...ext}>「移住促進」</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>橿原市の婚姻件数の推移（奈良市・香芝市・県との比較）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>橿原市の婚姻</th><th className={th}>橿原市の離婚</th><th className={th}>奈良市の婚姻</th><th className={th}>香芝市の婚姻</th><th className={th}>奈良県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.nara)}件</td><td className={td}>{num(t.kashiba)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              橿原市の婚姻件数は、2019年の{num(first.city)}件から2025年の{num(last.city)}件へ約{Math.abs(Number(rate(first.city, last.city)))}%減りました。同じ期間の減少率は、奈良県全体が約{Math.abs(Number(rate(first.pref, last.pref)))}%、奈良市が約{Math.abs(Number(rate(first.nara, last.nara)))}%、香芝市が約{Math.abs(Number(rate(first.kashiba, last.kashiba)))}%で、橿原市の減り方は比較的小さくなっています。2024年から2025年にかけては、{num(prev.city)}件から{num(last.city)}件へ約{rate(prev.city, last.city)}%増えました。県の婚姻件数に占める橿原市の割合は、{((first.city / first.pref) * 100).toFixed(2)}%から{((last.city / last.pref) * 100).toFixed(2)}%に上がっています。
            </p>
            <p>
              2025年の件数は、県内12市の中で奈良市（1,050件）に次いで2番目に多く、3番目の生駒市（323件）を大きく上回ります。婚姻件数は届出の件数で、人口規模や年齢構成、転出入の影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（29奈良県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月20日確認）。増減率・割合・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>橿原市の年代別の未婚率と未婚者の人数</h2>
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
              橿原市の25〜29歳の未婚率は男性70.8%・女性64.6%で、奈良県（男性74.3%・女性67.0%）より低い一方、女性は全国（62.4%）を上回ります。30代以降は、男性は県・全国とほぼ同じかやや低く、女性は県とほぼ同じ水準です。
            </p>
            <p>
              25〜29歳では未婚の女性（{num(census[0].cF)}人）が男性（{num(census[0].cM)}人）をわずかに上回っています。25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です。同じ計算で奈良県は約1.12人、全国は約1.29人で、橿原市は全国と比べて未婚の男女の人数の差が小さい構成です。
            </p>
            <p>
              令和2年（2020年）10月時点の常住者の集計で、結婚を希望しているかどうかは含まれないため、実際に婚活をしている方の人数や男女比とは異なる点にご留意ください。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月20日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>縁結び制度の新規登録の受付状況</strong>：市のページには「12月末で終了」と「新規登録は終了いたしました」の両方の記載があり、2026年12月20日時点で登録できるかどうかは判断できませんでした。</li>
              <li><strong>婚活ルーム終了後の市の結婚支援</strong>：2027年4月以降の相談窓口やイベントの予定は、市の公式サイトに掲載されていません。</li>
              <li><strong>市主催イベントの次回の開催</strong>：2026年11月29日の回の後の開催予定は確認できませんでした。2025年7月27日と2026年7月19日の回の参加費は、チラシが画像のため確認できていません。</li>
              <li><strong>2026年度の結婚新生活支援補助金</strong>：市の公式サイトで案内を確認できませんでした。</li>
              <li><strong>Rose rouge の公式の料金表</strong>：IBJに掲載された公式サイトはブログで、料金の記載が見当たらなかったため、IBJの掲載料金のみで集計しています。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/osaka/" className={pill}>大阪の結婚相談所</Link>
            <Link href="/knowledge/kansai/" className={pill}>関西の公的な結婚支援</Link>
            <Link href="/knowledge/izumisano/" className={pill}>泉佐野市の婚活</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-20 確認）。
// ・市内の相談所6件：IBJ「愛知県半田市のおすすめ結婚相談所一覧」（https://www.ibjapan.com/area/aichi/handa/ 「相談所数 6 件」）と各相談所ページ（/area/aichi/<id>/）の料金プラン欄（全15プラン・税込）
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（兄弟ページ・/knowledge/cost/ と同じ定義）。1年の活動費（成婚料別）= 入会時初期費用 + 月会費×12（当サイト算出。お見合い料・オプション・更新料は含まない）
//   代表プラン：年齢・属性の条件があるプラン（エンハグ「20代応援コース」、A.F.Y「20代応援プラン」、enishie糸「シングルマザー、U29」、MARINE MARRIAGED「35歳以下プラン」）を除き、1年総額が最も低いもの
//   元の行は ibj_plans.csv（全プラン）・ibj_shop_summary.csv（代表プラン）。集計は scripts/agg.py
// ・公式料金との照合（official_check.csv）：enishi8.jp/plan/・enhug.com/menu/・bridal-stage.com/course/・bridalsupport-afy.com/plan・para-siempre.jp/plan・marinemarriaged.com/service（headless で描画して取得）
//   不一致：A.F.Y 20代応援プランの初期費用（IBJ 55,000円／公式 66,000円）、MARINE MARRIAGED 35歳以下プランの成婚料（IBJ 220,000円／公式 200,000円）
// ・民間24社の1年総額（成婚料込み）：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）
// ・半田市「結婚支援情報」（ページ番号1008366）：あいマリの半田市での出張登録会、知多半島で縁むすびプロジェクト（5市5町・事務局 美浜町・2026年度は5回）、出会い応援団
// ・半田市「地域少子化対策重点推進交付金」（ページ番号1010017・令和8年6月18日更新）と実施計画書（R8事業・PDF）：半田市の負担金241,000円、年5回・定員200人（男女各20人×5回）、対象おおむね25〜39歳、引き合わせ成立数の目標130人以上、婚姻件数440件(R6年)
// ・知多半島 de 縁むすび「ラポチタ」（https://rapochita.com/）：2026年12月7日のお知らせ「今年度のラポチタのイベントは、全5回すべて終了いたしました。」、第1〜10弾の日程・会場。handa.rapochita.com（第2弾・参加費2,500円）、agui.rapochita.com（第10弾・参加費1,000円）
// ・半田市「婚姻が祝福されるまち・はんだ」（ページ番号1008583・令和8年11月9日更新）、「“末広がりの日に末永い幸せを”…」（ページ番号1010172・令和8年7月30日更新）：婚姻届提出者へのお祝い品7品
// ・結婚新生活支援事業：半田市の結婚支援ページ・助成金ページ（1010198・1010303）で確認できず
// ・あいち結婚サポートセンター（あいマリ）：トップ（会員数4,890名・マッチング数累計6,542組・成婚数累計65組・2026年11月30日時点、お知らせ 12/17・12/09・11/24 に停止の告知なし）・初めての方へ・よくあるご質問・イベント情報。愛知県「令和8年度愛知県結婚支援事業及び市町村が開催する婚活イベント等について」（ページID 0531097・2026年11月19日更新）
// ・婚姻件数・出生数・離婚件数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（23愛知県）
//   e-Stat statInfId 2019=000031981479 / 2020=000032118502 / 2021=000032235743 / 2022=000040101496 / 2023=000040207089 / 2024=000040320351 / 2025=000040503615（fileKind=1）
//   増減率・県内順位・割合・知多半島10市町の合計は当サイト算出（vital_rows.csv・chita_marriage.csv・scripts/vital.py・scripts/chita.py）
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係「不詳」）で当サイト算出（census_rows.csv・census_calc.csv・scripts/census.py）

const IBJ_HANDA_URL = "https://www.ibjapan.com/area/aichi/handa/";
const ibj = (id: string) => `https://www.ibjapan.com/area/aichi/${id}/`;
const CITY = "https://www.city.handa.lg.jp";
const CITY_KEKKON_URL = `${CITY}/kosodate/1008364/1008366.html`;
const CITY_KOFUKIN_URL = `${CITY}/kosodate/1008364/1010017.html`;
const CITY_PLAN_URL = `${CITY}/_res/projects/default_project/_page_/001/010/017/r8syousika.pdf`;
const CITY_OIWAI_URL = `${CITY}/handa-life/living/1008583.html`;
const CITY_SUEHIRO_URL = `${CITY}/shisei/shisaku/1003846/1010172.html`;
const RAPOCHITA_URL = "https://rapochita.com/";
const RAPOCHITA_HANDA_URL = "https://handa.rapochita.com/";
const RAPOCHITA_AGUI_URL = "https://agui.rapochita.com/";
const AIMARI_TOP_URL = "https://ai-mari.pref.aichi.jp/";
const AIMARI_BEGINNER_URL = "https://ai-mari.pref.aichi.jp/beginner";
const AIMARI_FAQ_URL = "https://ai-mari.pref.aichi.jp/faq";
const AIMARI_EVENT_URL = "https://ai-mari.pref.aichi.jp/event";
const PREF_KEKKON_URL = "https://www.pref.aichi.jp/soshiki/kosodate/kekkonshien.html";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503615";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981479";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJの半田市のページに掲載された6件の代表プラン（2026-12-20・税込・1年総額の低い順）。omiai はお見合い1回の料金（null は記載なし）
const agencies = [
  { name: "結婚相談所 エンハグ", id: "77265", access: "知多半田駅 徒歩8分", plan: "通常プラン", init: 55000, month: 5500, fee: 200000, omiai: "3,300円" },
  { name: "ブライダルステージ", id: "87789", access: "青山駅 徒歩3分", plan: "Bコース", init: 55000, month: 5500, fee: 220000, omiai: "5,500円" },
  { name: "しあわせサロン enishie糸", id: "19183", access: "知多半田駅 徒歩5分", plan: "スタンダードプラン", init: 88000, month: 5500, fee: 220000, omiai: "5,500円" },
  { name: "Para siempre", id: "78079", access: "乙川駅 徒歩15分以上", plan: "スタンダードプラン", init: 75000, month: 8800, fee: 198000, omiai: "0円" },
  { name: "MARINE MARRIAGED", id: "40165", access: "住吉町駅 徒歩8分", plan: "スタンダードプラン", init: 88000, month: 10000, fee: 220000, omiai: "0円（公式）" },
  { name: "ブライダルサポート A.F.Y", id: "13619", access: "青山駅 徒歩14分", plan: "スタンダードプラン", init: 77000, month: 12100, fee: 220000, omiai: "0円" },
];

// 代表プラン以外のプラン（金額はIBJの掲載額。公式と異なるものは note に公式の金額を記載）
const otherPlans = [
  { name: "結婚相談所 エンハグ", plan: "20代応援コース", init: 44000, month: 5500, fee: 200000, note: "20代対象。お見合い料3,300円" },
  { name: "結婚相談所 エンハグ", plan: "プレミアムコース", init: 110000, month: 5500, fee: 200000, note: "1年間の短期集中コース。初期費用に年会費55,000円（お見合い料込み・中途解約時は返金清算）を含む" },
  { name: "ブライダルステージ", plan: "Aコース", init: 55000, month: 11000, fee: 220000, note: "お見合い料無料" },
  { name: "しあわせサロン enishie糸", plan: "プレミアムプラン", init: 88000, month: 13200, fee: 220000, note: "お見合い料0円" },
  { name: "しあわせサロン enishie糸", plan: "シングルマザー・U29プラン", init: 88000, month: 8800, fee: 176000, note: "18歳以下の高校生までの子と同居するシングルマザー、または30歳の誕生日の前日までに入会する方" },
  { name: "Para siempre", plan: "プレミアムプラン", init: 75000, month: 12100, fee: 198000, note: "お見合い料0円（IBJ）" },
  { name: "MARINE MARRIAGED", plan: "35歳以下プラン", init: 44000, month: 8800, fee: 220000, note: "35歳以下対象。公式の成婚料は200,000円（1年総額349,600円）" },
  { name: "ブライダルサポート A.F.Y", plan: "20代応援プラン", init: 55000, month: 11000, fee: 165000, note: "20代対象。公式の初期費用は66,000円（1年総額363,000円）" },
  { name: "ブライダルサポート A.F.Y", plan: "プレミアムプラン", init: 77000, month: 16500, fee: 220000, note: "お見合い料0円" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（23愛知県）
const trend = [
  { year: 2019, city: 586, birth: 841, divorce: 194, aichi: 39933 },
  { year: 2020, city: 511, birth: 866, divorce: 207, aichi: 35390 },
  { year: 2021, city: 461, birth: 759, divorce: 192, aichi: 33509 },
  { year: 2022, city: 440, birth: 736, divorce: 196, aichi: 33434 },
  { year: 2023, city: 454, birth: 692, divorce: 205, aichi: 31759 },
  { year: 2024, city: 440, birth: 605, divorce: 170, aichi: 32250 },
  { year: 2025, city: 377, birth: 581, divorce: 183, aichi: 32321 },
];

// 同表から知多半島で縁むすびプロジェクトの10市町（婚姻件数 2019年・2025年）
const chita = [
  { area: "半田市", y2019: 586, y2025: 377 },
  { area: "東海市", y2019: 673, y2025: 503 },
  { area: "大府市", y2019: 573, y2025: 394 },
  { area: "知多市", y2019: 374, y2025: 295 },
  { area: "常滑市", y2019: 226, y2025: 181 },
  { area: "武豊町", y2019: 194, y2025: 153 },
  { area: "東浦町", y2019: 231, y2025: 149 },
  { area: "阿久比町", y2019: 89, y2025: 42 },
  { area: "南知多町", y2019: 47, y2025: 34 },
  { area: "美浜町", y2019: 84, y2025: 32 },
];

// 令和2年国勢調査 第4-3表から算出（未婚者数は半田市）
const census = [
  { age: "25〜29歳", uM: 2340, uF: 1593, aM: "72.5%", aF: "55.9%", pM: "72.2%", pF: "58.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 1517, uF: 898, aM: "45.4%", aF: "29.2%", pM: "45.4%", pF: "29.9%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 1250, uF: 633, aM: "35.5%", aF: "19.5%", pM: "33.0%", pF: "19.4%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 1207, uF: 577, aM: "30.5%", aF: "15.9%", pM: "28.1%", pF: "16.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 1286, uF: 634, aM: "27.4%", aF: "13.8%", pM: "26.4%", pF: "14.5%", jM: "27.2%", jF: "17.6%" },
];

const COST_MEDIAN = 399200;

export const metadata: Metadata = {
  title: "半田市の婚活｜市内の結婚相談所6件の1年総額は中央値376,300円、知多半島5市5町の婚活イベントとあいマリ",
  description:
    "半田市で婚活をする方向けに、IBJに掲載された市内の結婚相談所6件の料金を集計しました（成婚料込みの1年総額は321,000〜442,200円）。知多半島で縁むすびプロジェクト、あいマリ、婚姻件数と未婚率も公式情報で整理しています。",
  alternates: { canonical: "/knowledge/handa/" },
};

const faqs = [
  {
    q: "半田市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの半田市のページに掲載されている6件について、年齢などの条件がないプランのうち最も低いものの1年総額（入会時初期費用＋月会費12か月分＋成婚料）は321,000円〜442,200円、中央値は376,300円です（当サイト算出・税込）。ただし、低い順の3件は月会費5,500円にお見合い1回ごとの料金（3,300円または5,500円）がかかるプランです。お見合い料がかからないプランに限ると、6件の中央値は417,500円になります。",
  },
  {
    q: "半田市が関わる婚活イベントはありますか？",
    a: "半田市は、知多半島の5市5町でつくる「知多半島で縁むすびプロジェクト実行委員会」に参加しています。イベントポータルサイト「ラポチタ」では、2026年度は5回（4月の武豊町から12月の阿久比町まで）が開かれ、2026年12月7日に「全5回すべて終了」と案内されています。半田市内では2025年10月18日に半田赤レンガ建物で第2弾が開かれました。2027年度の予定は、2026年12月20日時点で公式サイトに掲載がありませんでした。",
  },
  {
    q: "半田市に結婚新生活支援の補助金はありますか？",
    a: "2026年12月20日時点で、半田市の公式サイトの結婚支援ページと助成金・補助金のページでは、結婚新生活支援事業（新婚世帯の住居費・引越費用の補助）の案内を確認できませんでした。半田市は婚姻届を提出した方にお祝い品（通常7品）を贈っています。補助制度の有無は、市のこども未来部こども育成課にご確認ください。",
  },
  {
    q: "あいち結婚サポートセンター（あいマリ）は半田市民も使えますか？",
    a: "使えます。入会条件は、結婚を希望する18歳から概ね49歳までの独身の方で、愛知県内に在住・在勤・在学、または今後愛知県に移住する意思のある方などです。入会金・月会費・成婚料はかかりません。半田市の公式サイトでは、本人確認の面談で半田市での出張登録会を選べると案内しています。2026年12月20日時点で、あいマリのお知らせに停止の告知はありませんでした。",
  },
  {
    q: "半田市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査では、半田市の25〜39歳の未婚者は男性5,107人、女性3,124人で、男性は女性の1.63倍です（当サイト算出）。同じ計算で愛知県は1.49倍、全国は1.29倍です。男性の未婚率は35〜49歳の各年代で愛知県の値を上回っています。",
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
  headline: "半田市の婚活：市内の結婚相談所6件の料金の集計、知多半島で縁むすびプロジェクト、あいマリ、婚姻件数と未婚率",
  description:
    "IBJに掲載された半田市内の結婚相談所6件の料金とお見合い料、知多半島5市5町の婚活イベント、あいち結婚サポートセンター、人口動態統計の婚姻件数、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/handa/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "半田市の婚活", item: "https://mu-su-bi-ba.com/knowledge/handa/" },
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

export default function KnowledgeHanda() {
  const y = agencies.map(yearly);
  const w = agencies.map(withFee);
  const yMed = median(y);
  const wMin = Math.min(...w);
  const wMax = Math.max(...w);
  const wMed = median(w);
  const under = w.filter((t) => t < COST_MEDIAN).length;
  const first = trend[0];
  const last = trend[trend.length - 1];
  const chita2019 = chita.reduce((s, c) => s + c.y2019, 0);
  const chita2025 = chita.reduce((s, c) => s + c.y2025, 0);
  const men = census.slice(0, 3).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(0, 3).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "半田市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          半田市の婚活：市内の結婚相談所6件の1年総額は中央値376,300円、知多半島5市5町の婚活イベントとあいマリ
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月20日（相談所の料金、半田市・知多半島・愛知県の制度は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />半田市内のIBJ加盟の相談所は6件で、1年で成婚した場合の総額の中央値は376,300円でした
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの半田市のページには<strong>6件</strong>の相談所が掲載されています。1年で成婚した場合の総額（入会時初期費用＋月会費12か月分＋成婚料）は<strong>{yen(wMin)}〜{yen(wMax)}（中央値{yen(wMed)}）</strong>で、当サイトが調べた全国24社の中央値399,200円を下回ります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>ただし、低い順の3件は<strong>月会費5,500円＋お見合い1回ごとの料金</strong>のプランです。お見合い料がかからないプランで比べると、6件の中央値は<strong>417,500円</strong>になります。お見合いの回数の見込みでどちらが安いかが変わります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>半田市は知多半島の5市5町と合同で婚活イベント<strong>「ラポチタ」</strong>を開いています。2026年度の5回はすべて終了しました。県のあいマリ（無料）は停止の告知なく受付中です。市の結婚新生活支援の補助金は、市の公式サイトで確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の半田市の婚姻件数は<strong>{num(last.city)}件</strong>で、2019年から{Math.abs(Number(pct(first.city, last.city)))}%減り、愛知県全体（{Math.abs(Number(pct(first.aichi, last.aichi)))}%減）より大きく減っています。25〜39歳の未婚者は男性が女性の{(men / women).toFixed(2)}倍です。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>半田市在住・在勤の方が使える婚活の場と費用</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場</th><th className={th}>費用</th><th className={th}>出会い方</th><th className={th}>2026年12月20日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>市内の結婚相談所<br />（IBJ掲載の6件）</td><td className={td}>1年総額 {yen(wMin)}〜{yen(wMax)}（成婚料込み・お見合い料別）</td><td className={td}>担当者の支援を受け、IBJの会員とお見合いをする</td><td className={td}>6件とも掲載中</td></tr>
                  <tr className={tr}><td className={td}>知多半島 de 縁むすび「ラポチタ」<br />（知多半島5市5町）</td><td className={td}>1回 1,000円〜2,500円（確認できた回）</td><td className={td}>知多半島の各市町を会場にした体験型の交流イベント</td><td className={td}>2026年度の5回はすべて終了</td></tr>
                  <tr className={tr}><td className={td}>あいち結婚サポートセンター<br />（あいマリ・愛知県）</td><td className={td}>無料（入会金・月会費・成婚料なし）</td><td className={td}>AIによる紹介と、自分での検索・申込み。相談員がオンラインで対応</td><td className={td}>受付中。公式サイトに停止の告知なし</td></tr>
                  <tr className={tr}><td className={td}>民間団体の婚活イベント<br />（愛知県の出会い応援団）</td><td className={td}>団体ごとに異なる</td><td className={td}>半田商工会議所の女性会・青年部、NPOなどが企画</td><td className={td}>半田市の結婚支援ページに4団体の情報を掲載</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={IBJ_HANDA_URL} {...ext}>IBJ「愛知県半田市のおすすめ結婚相談所一覧」</a>・<a href={RAPOCHITA_URL} {...ext}>知多半島 de 縁むすび「ラポチタ」</a>・<a href={AIMARI_TOP_URL} {...ext}>あいち結婚サポートセンター</a>・<a href={CITY_KEKKON_URL} {...ext}>半田市「結婚支援情報」</a>（いずれも2026年12月20日確認）。1年の金額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>半田市内の結婚相談所6件の料金（当サイト集計）</h2>
          <div className={body}>
            <p>
              IBJの公式サイトの半田市のページに掲載された6件について、各相談所のページにある料金プラン（全15プラン）を当サイトで集計しました。「1年総額」は入会時初期費用・月会費12か月分・成婚料の合計で、1年以内に成婚して退会した場合の目安です。お見合い料・更新料・オプションは含みません。プランが複数ある相談所は、20代・35歳以下・シングルマザーなどの条件があるプランを除き、1年総額が最も低いプランを代表として使いました。並びは金額の順で、サービスの評価ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>最寄り駅</th><th className={th}>入会時初期費用</th><th className={th}>月会費</th><th className={th}>お見合い料（1回）</th><th className={th}>1年の活動費（成婚料別）</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.id} className={tr}><td className={td}><a href={ibj(a.id)} {...ext}>{a.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{a.plan}</span></td><td className={td}>{a.access}</td><td className={td}>{yen(a.init)}</td><td className={td}>{yen(a.month)}</td><td className={td}>{a.omiai}</td><td className={td}>{yen(yearly(a))}</td><td className={td}>{yen(a.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(a))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              6件の代表プランの中央値は、入会時初期費用76,000円、月会費7,150円、成婚料220,000円、1年の活動費（成婚料別）{yen(yMed)}でした。成婚料は220,000円が4件、200,000円（エンハグ）と198,000円（Para siempre）が各1件です。1年総額の中央値{yen(wMed)}は、当サイトが公式料金を確認した<Link href="/knowledge/cost/" className="underline">全国24社の1年総額（成婚料込み）の中央値{yen(COST_MEDIAN)}（125,400円〜807,400円）</Link>を22,900円下回り、{yen(COST_MEDIAN)}未満は6件中{under}件でした。
            </p>
            <p>
              所在地は、名鉄河和線の知多半田駅（徒歩5分・8分）と青山駅（徒歩3分・14分）が各2件、住吉町駅（徒歩8分）が1件、JR武豊線の乙川駅（徒歩15分以上）が1件です。IBJの一覧で最寄り駅として記載されているのは、6件中5件が名鉄河和線の駅です。
            </p>
            <p>代表プラン以外のプランは次のとおりです（IBJの掲載額）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>プラン</th><th className={th}>入会時初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th><th className={th}>条件・備考</th></tr></thead>
                <tbody>
                  {otherPlans.map((p) => (
                    <tr key={p.name + p.plan} className={tr}><td className={td}>{p.name}</td><td className={td}>{p.plan}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(p))}</td><td className={td}>{p.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJの相談所ページには「掲載している料金情報は最新ではない可能性があります」と記載されているため、6件の公式サイトの料金ページとも照合しました。代表プランは6件ともIBJの掲載額と公式サイトの金額が一致しました。条件つきのプランでは、ブライダルサポート A.F.Yの20代応援プランの初期費用が公式サイトでは66,000円（入会金33,000円・登録費用33,000円）でIBJの55,000円より11,000円高く、MARINE MARRIAGEDの35歳以下プランの成婚料が公式サイトでは200,000円でIBJの220,000円より20,000円低くなっていました。
            </p>
            <p>
              公式サイトでのみ確認できた料金として、しあわせサロン enishie糸には月会費19,800円・成婚料253,000円の「エクセレントプラン」（1年総額578,600円）があります。エンハグは、プレミアムコース以外は年更新10,000円の登録更新費用がかかると記載しています。短期間で試すプランとして、エンハグの「60日婚活お試しコース」（登録料11,000円・お見合い料1件5,500円）、Para siempreの「トライアルプラン（30日間）」（月会費10,000円・お見合料1回3,300円）、MARINE MARRIAGEDの「お試しコース（60日間）」（月会費8,800円のみ）が掲載されています。いずれもお見合いが決まった時点などで正式入会に切り替える仕組みのため、1年総額の集計からは除きました。
            </p>
            <p className={note}>出典：<a href={IBJ_HANDA_URL} {...ext}>IBJ「愛知県半田市のおすすめ結婚相談所一覧」</a>と各相談所ページ、<a href="https://www.enhug.com/menu/" {...ext}>エンハグ</a>・<a href="https://bridal-stage.com/course/" {...ext}>ブライダルステージ</a>・<a href="https://www.enishi8.jp/plan/" {...ext}>しあわせサロン enishie糸</a>・<a href="http://www.para-siempre.jp/plan" {...ext}>Para siempre</a>・<a href="https://marinemarriaged.com/service" {...ext}>MARINE MARRIAGED</a>・<a href="http://www.bridalsupport-afy.com/plan" {...ext}>ブライダルサポート A.F.Y</a>の公式料金ページ（いずれも2026年12月20日確認・税込）。6件はIBJの加盟店に限った集計で、他の連盟だけに加盟する市内の相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>月会費5,500円のプランとお見合い料の関係</h2>
          <div className={body}>
            <p>
              半田市内の6件のうち3件は、月会費を5,500円に抑え、お見合いのたびに料金がかかるプランを用意しています。1年総額は低くなりますが、お見合いの回数が多いと、お見合い料がかからないプランより高くなる場合があります。各社の公式サイトに記載された条件は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>お見合い料ありのプラン</th><th className={th}>お見合い料なしのプラン</th><th className={th}>公式サイトに記載された条件と、当サイトの計算</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>ブライダルステージ</td><td className={td}>Bコース：月会費5,500円＋お見合い設定料1回5,500円</td><td className={td}>Aコース：月会費11,000円（お見合い料は月会費に含む）</td><td className={td}>入会時費用と成婚料は同額のため、お見合いが1年に12回（月平均1回）でAコースと同じ金額になり、それより多いとAコースのほうが低くなります。</td></tr>
                  <tr className={tr}><td className={td}>しあわせサロン enishie糸</td><td className={td}>スタンダード：月会費5,500円＋お見合い料1件5,500円（申込みは月10人まで）</td><td className={td}>プレミアム：月会費13,200円（申込みは月50人まで）</td><td className={td}>公式サイトには「お見合いが２回を超えた場合についてはプレミアムプランと同等の13,200円を上限とさせていただきます」と記載されています。定期面談はスタンダードが3か月に1回、プレミアムが毎月1回です。</td></tr>
                  <tr className={tr}><td className={td}>結婚相談所 エンハグ</td><td className={td}>通常コース：月会費5,500円＋お見合い料3,300円</td><td className={td}>プレミアムコース：初期費用に年会費55,000円（お見合い料込み）を含む1年間のコース</td><td className={td}>公式サイトには、月のお見合いが4回以上の場合も請求は「月会費５,500円+お見合い料3,300円×4=18,700円」が上限と記載されています。毎月上限に達した場合の1年総額は479,400円です（55,000円＋18,700円×12＋200,000円）。</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              月に何回お見合いが組めるかは、年齢や希望条件によって異なり、入会前に見通すことは困難です。月会費の低いプランを検討する際は、お見合い料の上限の有無と、面談の回数などサポート内容の違いを無料相談で確認されることをおすすめします。
            </p>
            <p className={note}>出典：<a href="https://bridal-stage.com/course/" {...ext}>ブライダルステージ「料金コース」</a>・<a href="https://www.enishi8.jp/plan/" {...ext}>しあわせサロン enishie糸「プラン・料金」</a>・<a href="https://www.enhug.com/menu/" {...ext}>エンハグ「メニューと料金」</a>（いずれも2026年12月20日確認・税込）。計算は当サイトによるものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>知多半島で縁むすびプロジェクト（ラポチタ）</h2>
          <div className={body}>
            <p>
              半田市は単独の婚活イベントではなく、知多半島の5市5町（半田市・常滑市・東海市・大府市・知多市・阿久比町・東浦町・南知多町・美浜町・武豊町）でつくる「知多半島で縁むすびプロジェクト実行委員会」（事務局：美浜町）に参加しています。イベントはポータルサイト「ラポチタ」で募集され、会場の市町の地域資源を生かした体験型の交流イベントとして2025年度から開かれています。2026年度の5回は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>回</th><th className={th}>開催日</th><th className={th}>イベント名</th><th className={th}>会場</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>第6弾</td><td className={td}>2026年4月26日（日）</td><td className={td}>いちご時間のご縁むすび in 武豊</td><td className={td}>苺舎（ICHIGO-YA）</td></tr>
                  <tr className={tr}><td className={td}>第7弾</td><td className={td}>2026年6月27日（土）</td><td className={td}>恋するランチ会 in とまと記念館</td><td className={td}>とまと記念館</td></tr>
                  <tr className={tr}><td className={td}>第8弾</td><td className={td}>2026年9月26日（土）</td><td className={td}>秋のはじまり ご縁カフェ in 知多市</td><td className={td}>佐布里緑と花のふれあい公園</td></tr>
                  <tr className={tr}><td className={td}>第9弾</td><td className={td}>2026年10月25日（日）</td><td className={td}>特別席からはじまる出会い in BOAT RACE とこなめ</td><td className={td}>BOAT RACE とこなめ</td></tr>
                  <tr className={tr}><td className={td}>第10弾</td><td className={td}>2026年12月5日（土）</td><td className={td}>恋のゆるスポ時間 in 阿久比</td><td className={td}>阿久比町役場 芝生＆カフェスペース</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              ラポチタは2026年12月7日に「今年度のラポチタのイベントは、全5回すべて終了いたしました。」と告知しています。半田市内では、2025年10月18日に第2弾「半田 赤レンガ建物 謎解きツアー」が開かれました（対象25〜39歳の独身の方、男女各20名、参加費2,500円）。第10弾も対象25〜39歳・男女各20名で、参加費は1,000円でした。いずれも「愛知県在住、在勤、在学に関わらず申込いただけます」と案内されています。
            </p>
            <p>
              半田市が公表した2026年度の実施計画書では、この事業への半田市の負担金は241,000円で、年5回・定員200人（男女各20人×5回）、対象はおおむね25〜39歳の独身者です。成果目標として、参加者アンケートの満足度60%以上、引き合わせ成立数130人以上などが掲げられています。2026年度の実績と2027年度の開催予定は、12月20日時点で公式サイトに掲載がありませんでした。
            </p>
            <p className={note}>出典：<a href={RAPOCHITA_URL} {...ext}>知多半島 de 縁むすび「ラポチタ」</a>・<a href={RAPOCHITA_HANDA_URL} {...ext}>同 第2弾（半田）</a>・<a href={RAPOCHITA_AGUI_URL} {...ext}>同 第10弾（阿久比）</a>・<a href={CITY_KEKKON_URL} {...ext}>半田市「結婚支援情報」</a>・<a href={CITY_KOFUKIN_URL} {...ext}>半田市「地域少子化対策重点推進交付金」（令和8年6月18日更新）</a>・<a href={CITY_PLAN_URL} {...ext}>同 実施計画書（R8事業・PDF）</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>半田市の結婚関連の取り組み</h2>
          <div className={body}>
            <p>
              半田市の結婚支援ページ（こども未来部こども育成課）には、あいマリ、ラポチタのほか、愛知県が認定する「出会い応援団」として半田商工会議所青年部、NPO婚活親子の会、NPOライフプランニングが掲載されています。NPO婚活親子の会は毎月第2日曜日14時から16時30分に無料相談会を開くと案内されています。半田商工会議所女性会が半田赤レンガ建物で企画する婚活イベントのチラシも掲載されており、12月20日時点の同ページでは「男性枠は定員に達したため、女性のエントリーのみ受付中です」と表示されていました。
            </p>
            <p>
              婚姻後の取り組みとして、半田市は婚姻届（パートナーシップ宣誓書を含む）を提出した方に、事業者が提供するお祝い品（通常7品）を贈っています。2026年8月8日の「末広がりの日」には市役所で記念撮影会を開き、開催時間中に35件の婚姻届が提出されたと公表しています。
            </p>
            <p>
              一方、新婚世帯の住居費や引越費用を補助する結婚新生活支援事業は、12月20日時点で半田市の公式サイトの結婚支援ページと助成金・補助金のページでは確認できませんでした。
            </p>
            <p className={note}>出典：<a href={CITY_KEKKON_URL} {...ext}>半田市「結婚支援情報」</a>・<a href={CITY_OIWAI_URL} {...ext}>半田市「婚姻が祝福されるまち・はんだ」（令和8年11月9日更新）</a>・<a href={CITY_SUEHIRO_URL} {...ext}>半田市「“末広がりの日に末永い幸せを”半田市役所で特別イベントを開催します！」（令和8年7月30日更新）</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>愛知県のあいち結婚サポートセンター（あいマリ）</h2>
          <div className={body}>
            <p>
              あいマリは、愛知県が開設したオンライン型の結婚支援センターです。AIによる紹介とご自身での検索・申込みができ、相談員がスマートフォンやパソコンを通じて対応します。入会金・月会費・紹介料・成婚料はかかりません。入会条件は、結婚を希望する18歳から概ね49歳までの独身の方で、愛知県内に在住・在勤・在学、または今後愛知県に移住する意思のある方などです。入会申込みはWEBのみで、本人確認の面談はオンラインか出張登録会で行います。半田市の公式サイトでは、面談予約の際に半田市での出張登録会を選べると案内しています。
            </p>
            <p>
              公式サイトでは、会員数4,890名、マッチング数（累計）6,542組、成婚数（累計）65組（2026年11月30日時点）と公表されています。2026年12月は他県の結婚支援システムで停止が続いていますが、あいマリについては12月20日時点でお知らせに停止の告知はなく、12月17日にイベント情報が更新されていました。イベント情報には、県主催の18〜29歳向けライフデザインセミナー＆交流会（2027年1月23日）などが受付中として掲載されています。相談員の対応は月・木・金が12時〜20時、土・日・祝が10時〜18時で、火・水と年末年始は休所です。
            </p>
            <p className={note}>出典：<a href={AIMARI_TOP_URL} {...ext}>あいち結婚サポートセンター トップページ</a>・<a href={AIMARI_BEGINNER_URL} {...ext}>同「初めての方へ」</a>・<a href={AIMARI_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={AIMARI_EVENT_URL} {...ext}>同「イベント情報」</a>・<a href={PREF_KEKKON_URL} {...ext}>愛知県「令和8年度愛知県結婚支援事業及び市町村が開催する婚活イベント等について」（2026年11月19日更新）</a>（いずれも2026年12月20日確認）。県内の自治体の結婚支援は<Link href="/knowledge/ai-konkatsu-jichitai/" className="underline">自治体のAI婚活</Link>でも整理しています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>半田市の婚姻件数：2019年から35.7%減</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>半田市 婚姻件数</th><th className={th}>半田市 出生数</th><th className={th}>半田市 離婚件数</th><th className={th}>愛知県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.birth)}人</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.aichi)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              半田市の婚姻件数は、2019年の{num(first.city)}件から2022年に440件まで減り、2023年は454件、2024年は440件と横ばいでしたが、2025年は{num(last.city)}件に減りました。2019年と比べた減少率は{Math.abs(Number(pct(first.city, last.city)))}%で、愛知県全体（{Math.abs(Number(pct(first.aichi, last.aichi)))}%減）を大きく上回ります。2025年の件数は県内38市のうち19番目で、県全体の約{((last.city / last.aichi) * 100).toFixed(1)}%にあたります（当サイト算出）。出生数も2019年の841人から2025年は581人に減りました。
            </p>
            <p>知多半島で縁むすびプロジェクトの10市町で、2019年と2025年の婚姻件数を比べると次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市町</th><th className={th}>2019年</th><th className={th}>2025年</th><th className={th}>増減率</th></tr></thead>
                <tbody>
                  {chita.map((c) => (
                    <tr key={c.area} className={tr}><td className={td}>{c.area}</td><td className={td}>{num(c.y2019)}件</td><td className={td}>{num(c.y2025)}件</td><td className={td}>{pct(c.y2019, c.y2025)}%</td></tr>
                  ))}
                  <tr className={tr}><td className={`${td} font-medium`}>10市町の合計</td><td className={td}>{num(chita2019)}件</td><td className={td}>{num(chita2025)}件</td><td className={`${td} font-medium`}>{pct(chita2019, chita2025)}%</td></tr>
                  <tr className={tr}><td className={td}>愛知県</td><td className={td}>{num(first.aichi)}件</td><td className={td}>{num(last.aichi)}件</td><td className={td}>{pct(first.aichi, last.aichi)}%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              10市町の合計は{pct(chita2019, chita2025)}%で、5市の中では半田市の減少率が最も大きくなっています。町は件数が少なく、年ごとの変動が大きい点にご留意ください。婚姻件数は夫婦の住所地で数えるため、件数の増減は年齢構成や転入・転出の影響も受けます。この統計だけで理由を断定することはできません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（23愛知県）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月20日確認）。増減率・順位・割合・合計は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>半田市の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>半田市の未婚者（男性／女性）</th><th className={th}>半田市の未婚率（男性／女性）</th><th className={th}>愛知県（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.aM}／{c.aF}</td><td className={td}>{c.pM}／{c.pF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査では、半田市の男性の未婚率は25〜34歳で愛知県とほぼ同じですが、35〜39歳は35.5%（愛知県33.0%）、40〜44歳は30.5%（同28.1%）と、35歳以上の各年代で県の値を上回りました。女性は25〜29歳が55.9%（同58.4%）で県より低く、30歳以上は県とほぼ同じ水準です。25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の{(men / women).toFixed(2)}倍です（当サイト算出）。同じ計算で愛知県は1.49倍、全国は1.29倍です。
            </p>
            <p>
              国勢調査は常住地で集計するため、市外に住んで半田市内の職場に通う未婚の方は、この表の人数に含まれません。都道府県別の男女差は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で比較しています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月20日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>IBJ以外の連盟だけに加盟する市内の相談所の数は、公式情報では確認できませんでした。</li>
              <li>Para siempreのプレミアムプラン・スタンダードプランのお見合い料は、公式サイトの料金ページに記載がなく、IBJの掲載（0円）のみで確認しています。</li>
              <li>ブライダルステージの公式サイトには「３つの料金コース」と記載されていますが、料金が掲載されているのはAコースとBコースの2つです。</li>
              <li>ラポチタの2026年度の参加者数・引き合わせ成立数と、2027年度の開催予定は、公式サイトで確認できませんでした。</li>
              <li>半田市の結婚新生活支援事業の有無は、市の公式サイトで確認できませんでした。</li>
              <li>あいマリの会員のうち半田市に住んでいる方の人数は公表されていません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/anjo/" className={pill}>安城市の婚活</Link>
            <Link href="/knowledge/kariya/" className={pill}>刈谷市の婚活支援</Link>
            <Link href="/knowledge/okazaki/" className={pill}>岡崎市の婚活支援</Link>
            <Link href="/knowledge/toyokawa/" className={pill}>豊川市の婚活</Link>
            <Link href="/area/nagoya/" className={pill}>名古屋の結婚相談所一覧</Link>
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

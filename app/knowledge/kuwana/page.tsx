import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-22 確認）。
// ・桑名市結婚新生活支援補助金（最大60万円・要件・申請期間 令和8年6月16日〜令和9年2月26日13時・講座受講・他制度との併用）：桑名市 sdgs/20240319.html（2026年11月6日更新）
// ・同 実施計画書（総事業費2,100万円・見込64世帯（29歳以下50／その他14）・積算単価35万円／25万円・令和7年度4〜12月実績26世帯）：桑名市 documents/10148/kekkonkeikaku.pdf
// ・移住・定住促進事業補助金（転入者40万円／市内在住者20万円・35歳以下・取得価格1,000万円以上・180日以内）：桑名市 sdgs/20230530.html（2026年11月6日更新）
// ・市の出会い支援（Pairs運営事業者との連携協定 令和4年11月・ペアーズ恋愛ゼミ 令和5〜7年・幸せエピソード9組）：桑名市 sdgs/20260311.html（2026年3月25日更新）、市長定例記者会見 令和8年5月7日資料
// ・独身証明書（1通300円・受付場所と時間）：桑名市 koseki-dokushin.html（2025年12月2日更新）
// ・みえむすび停止（令和8年12月8日14時30分頃から・再開未定）、桑名市内のイベント（12月29日・2027年2月14日×2）と終了分、みえ結婚支援プロジェクト参加市町：みえ出逢いサポートセンター公式
// ・あいマリ（入会条件に「県内在勤」・費用無料・会員4,890名 2026年11月30日時点）、津島市のイベント（愛知・岐阜・三重に在住または在勤）：あいち結婚サポートセンター公式 faq／トップ／イベント情報
// ・IBJ加盟相談所：www.ibjapan.com/area/mie/{kuwana,yokkaichi,inabe}/ の 3+12+1=16件・38プラン（「近くにある結婚相談所」欄は除く）
//   1年総額 = 入会時の支払い + 月会費×12 + 成婚料。代表値は、IBJ掲載プランのうち性別・年齢・先着などの条件がないものの最低額
//   公式サイトを採用：EBA（入会時 33,000+33,000+44,000）／MARRY CRAFT（55,000+16,500）／FLELT MARIAGE（33,000+22,000、IBJは110,000）
//   中央値は16件の8・9番目（418,000円と423,500円）の平均 = 420,750円。元の行：ibj_plans.csv・ibj_shop_summary.csv（scripts/ibjplans.py・shopsummary.py）
// ・通勤：令和2年国勢調査 従業地・通学地による人口・就業状態等集計 第3表（三重県 総数 statInfId=000032214213／男 000032214234／女 000032214235）、25〜39歳は第1-2表（000032214142）。scripts/commute.py
// ・婚姻・離婚件数：人口動態統計（確定数）中巻 総覧 第2表（24三重県）statInfId 2019=000031981480 / 2020=000032118503 / 2021=000032235744 / 2022=000040101497 / 2023=000040207090 / 2024=000040320352 / 2025=000040503616
//   桑名市は 2024年=507件・2025年=499件（/knowledge/yokkaichi/ は2024年、/knowledge/inabe/ は2025年の値を掲載）
// ・未婚率：令和2年国勢調査 人口等基本集計 第4-3表（statInfId=000032142476）。未婚 ÷（総数 − 不詳）。scripts/stats.py → census.csv・vital.csv

const CITY = "https://www.city.kuwana.lg.jp";
const SHINSEIKATSU_URL = `${CITY}/sdgs/20240319.html`;
const PLAN_PDF = `${CITY}/documents/10148/kekkonkeikaku.pdf`;
const TEIJU_URL = `${CITY}/sdgs/20230530.html`;
const EPISODE_URL = `${CITY}/sdgs/20260311.html`;
const KAIKEN_PDF = `${CITY}/documents/1433/20260507pawapo.pdf`;
const DOKUSHIN_URL = `${CITY}/kosekijyumin/kurashi/todokede/koseki-dokushin.html`;
const DEAI = "https://deai-mie.jp";
const DEAI_EVENT_URL = `${DEAI}/event/`;
const DEAI_STOP_URL = `${DEAI}/information/%e3%81%bf%e3%81%88%e3%82%80%e3%81%99%e3%81%b3%e3%82%b5%e3%83%bc%e3%83%93%e3%82%b9%e3%81%ae%e4%b8%80%e6%99%82%e5%81%9c%e6%ad%a2%e3%81%ab%e3%81%a4%e3%81%84%e3%81%a6/`;
const DEAI_FES_URL = `${DEAI}/100-100fes/`;
const DEAI_CAFE_URL = `${DEAI}/%e3%82%ab%e3%83%95%e3%82%a7%e5%a9%9a-%e6%a1%91%e5%90%8d-in-%e3%82%b3%e3%83%b3%e3%83%81%e3%82%a7%e3%83%ab%e3%83%88-12-29%e3%80%8a%ef%bc%91%e9%83%a8%e3%83%bb%ef%bc%92%e9%83%a8%e3%80%8b/`;
const DEAI_VALENTINE_URL = `${DEAI}/%e3%83%90%e3%83%ac%e3%83%b3%e3%82%bf%e3%82%a4%e3%83%b3%e5%a9%9a%e3%80%80%e3%83%81%e3%83%a7%e3%82%b3%e3%81%a3%e3%81%a8%e6%81%8b%e6%b4%bb%e3%81%97%e3%81%a6%e3%81%bf%e3%81%be%e3%81%9b%e3%82%93%e3%81%8b/`;
const DEAI_R7_URL = `${DEAI}/r7kuwanapt/`;
const DEAI_PT_URL = `${DEAI}/information/r8pt/`;
const AIMARI_TOP_URL = "https://ai-mari.pref.aichi.jp/";
const AIMARI_FAQ_URL = "https://ai-mari.pref.aichi.jp/faq";
const TSUSHIMA_URL = "https://ai-mari.pref.aichi.jp/event/%e3%80%90%e6%84%9b%e7%9f%a5%e7%9c%8c%ef%bc%8f%e5%b2%90%e9%98%9c%e7%9c%8c%ef%bc%8f%e4%b8%89%e9%87%8d%e7%9c%8c%e3%81%ab%e5%9c%a8%e4%bd%8f%e3%81%be%e3%81%9f%e3%81%af%e5%9c%a8%e5%8b%a4%e3%81%a7%e3%80%81-3/";
const IBJ = "https://www.ibjapan.com/area/mie";
const estat = (id: string) => `https://www.e-stat.go.jp/stat-search/files?stat_infid=${id}`;
const COMMUTE_URL = estat("000032214213");
const COMMUTE_AGE_URL = estat("000032214142");
const VITAL_2025_URL = estat("000040503616");
const VITAL_2024_URL = estat("000040320352");
const VITAL_2019_URL = estat("000031981480");
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 国勢調査 第3表：桑名市に常住する15歳以上就業者の従業地（多い順）。分母は従業地「不詳」を含む就業者総数
const workers = { all: 68343, m: 37921, f: 30422 };
const commute = [
  { place: "桑名市内（自宅での就業を含む）", all: 37756, m: 17084, f: 20672 },
  { place: "愛知県", all: 11746, m: 8232, f: 3514 },
  { place: "（うち名古屋市）", all: 7610, m: 5231, f: 2379 },
  { place: "四日市市", all: 5907, m: 3964, f: 1943 },
  { place: "いなべ市", all: 3638, m: 2832, f: 806 },
  { place: "東員町", all: 1870, m: 1091, f: 779 },
];

// IBJ掲載の桑名市・四日市市・いなべ市の16件。代表プラン（上記の規則）
const shops = [
  { id: "29848", city: "桑名市", name: "三重結婚サポート 三重で結婚しよう", plan: "安心プラン", ini: 48800, mo: 10880, se: 188000 },
  { id: "93307", city: "桑名市", name: "結婚相談所 和奏（わかな）", plan: "セレクト", ini: 77000, mo: 11000, se: 220000 },
  { id: "33674", city: "桑名市", name: "結婚相談所アニバーサリー", plan: "ライトプラン", ini: 88000, mo: 11000, se: 275000 },
  { id: "29986", city: "四日市市", name: "ヒトトキラボ", plan: "トレジャープラン", ini: 99000, mo: 5500, se: 200000 },
  { id: "15825", city: "四日市市", name: "ブライダルサロン未来応援", plan: "シンプルプラン", ini: 55000, mo: 8800, se: 220000 },
  { id: "47485", city: "四日市市", name: "EBA 結婚相談所", plan: "スタンダードプラン（公式の額）", ini: 110000, mo: 5500, se: 220000 },
  { id: "88105", city: "四日市市", name: "みえ婚", plan: "プレミアムプラン", ini: 77000, mo: 13200, se: 165000 },
  { id: "22580", city: "四日市市", name: "DOGROW marriage", plan: "スタンダード", ini: 55000, mo: 11000, se: 220000 },
  { id: "69751", city: "四日市市", name: "FLELT MARIAGE", plan: "FLELT MARIAGEプラン（公式の額）", ini: 55000, mo: 11000, se: 220000 },
  { id: "81286", city: "四日市市", name: "マリッジサポートBBI", plan: "プレミアムプラン", ini: 66000, mo: 11000, se: 220000 },
  { id: "96100", city: "四日市市", name: "MARRY CRAFT", plan: "あなたと紡ぐプラン（公式の額）", ini: 71500, mo: 11000, se: 220000 },
  { id: "95117", city: "四日市市", name: "JMA四日市", plan: "セレクトプラン", ini: 76780, mo: 10780, se: 220000 },
  { id: "63587", city: "四日市市", name: "結婚相談所 HALEKOKO", plan: "スタンダードプラン", ini: 77000, mo: 11000, se: 220000 },
  { id: "88513", city: "四日市市", name: "fil marriage", plan: "スタンダードプラン", ini: 88000, mo: 11000, se: 220000 },
  { id: "92970", city: "四日市市", name: "ツヴァイ四日市店", plan: "IBJプラン", ini: 129800, mo: 18700, se: 220000 },
  { id: "37932", city: "いなべ市", name: "あおぞらmarry", plan: "マイペースサポートプラン", ini: 88000, mo: 11000, se: 220000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（24三重県）
const trend = [
  { year: 2019, city: 585, divorce: 210, yokkaichi: 1549, inabe: 165, pref: 7743 },
  { year: 2020, city: 597, divorce: 217, yokkaichi: 1474, inabe: 151, pref: 6855 },
  { year: 2021, city: 525, divorce: 194, yokkaichi: 1386, inabe: 161, pref: 6474 },
  { year: 2022, city: 515, divorce: 169, yokkaichi: 1394, inabe: 138, pref: 6443 },
  { year: 2023, city: 486, divorce: 183, yokkaichi: 1350, inabe: 121, pref: 6039 },
  { year: 2024, city: 507, divorce: 170, yokkaichi: 1368, inabe: 132, pref: 6095 },
  { year: 2025, city: 499, divorce: 156, yokkaichi: 1400, inabe: 123, pref: 5906 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は桑名市の未婚者数、率は配偶関係不詳を除いて算出（市／県／全国）
const census = [
  { age: "25〜29歳", cM: 2369, cF: 1878, rM: "74.3%", rF: "63.1%", kM: "73.2%", kF: "59.5%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 1586, cF: 994, rM: "46.2%", rF: "31.1%", kM: "47.1%", kF: "31.1%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 1285, cF: 775, rM: "32.4%", rF: "19.9%", kM: "33.9%", kF: "20.8%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 1275, cF: 684, rM: "27.3%", rF: "15.0%", kM: "27.9%", kF: "16.7%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 1282, cF: 683, rM: "23.3%", rF: "12.4%", kM: "25.0%", kF: "14.3%", jM: "27.2%", jF: "17.6%" },
];

export const metadata: Metadata = {
  title: "桑名の婚活｜新婚補助は最大60万円、市内と近隣の相談所16件の料金と名古屋通勤者が使える支援",
  description:
    "桑名市内で開かれる婚活イベント、最大60万円の結婚新生活支援補助金、名古屋へ通勤する方が使える愛知県の「あいマリ」、市内と近隣の結婚相談所16件の料金、婚姻件数と未婚率を公式情報で掲載しています。",
  alternates: { canonical: "/knowledge/kuwana/" },
};

const faqs = [
  {
    q: "桑名市が主催する婚活イベントはありますか？",
    a: "2026年12月22日時点で、参加者を募集している桑名市主催の婚活イベントは確認できませんでした。市は、県と市町による「みえ結婚支援プロジェクト」の北勢エリアに参加しており、2026年3月21日には桑名市内で30〜39歳程度を対象とした無料のイベントが開かれました。市内では、三重県主催の交流イベント（2027年2月14日・なばなの里・申込は1月17日まで）などが参加者を募集しています。",
  },
  {
    q: "桑名市に住んで名古屋に通勤しています。愛知県の「あいマリ」に登録できますか？",
    a: "あいち結婚サポートセンター（あいマリ）の入会条件には、愛知県内に在住・在勤・在学の方、または今後愛知県に移住する意思のある方と記載されています。愛知県内に勤務先がある桑名市民の方は「在勤」にあたります。年齢は18歳から概ね49歳までで、入会金・月会費・成婚料はかかりません（2026年12月22日確認）。",
  },
  {
    q: "桑名市の結婚新生活支援補助金はいくらですか？",
    a: "夫婦ともに29歳以下の世帯は最大60万円、それ以外で夫婦ともに39歳以下の世帯は最大30万円です。令和8年1月1日から申請日までに婚姻届が受理されていること、令和7年中の夫婦の所得の合計が500万円未満であることなどが条件です。申請期間は令和9年2月26日13時までで、予算の上限に達すると受付が終了します。",
  },
  {
    q: "桑名市に結婚祝金の制度はありますか？",
    a: "2026年12月22日時点で、婚姻届を出した夫婦に現金を支給する桑名市の結婚祝金は確認できませんでした。新婚世帯向けの制度としては、住居費や引越費用の実費を補助する結婚新生活支援補助金（最大60万円）があります。",
  },
  {
    q: "三重県の「みえむすび」は利用できますか？",
    a: "2026年12月8日14時30分頃からサービスを一時停止しており、再開日時は未定です（2026年12月22日確認）。停止中も、みえ出逢いサポートセンター（電話059-355-1322）のイベント情報は公開されており、桑名市内のイベントも参加者を募集しています。",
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
  headline: "桑名市の婚活の場と費用：市内のイベント、名古屋へ通勤する方が使える支援、結婚新生活支援補助金（最大60万円）、市内と近隣の結婚相談所16件の料金",
  description:
    "桑名市内で募集中の婚活イベント、愛知県のあいち結婚サポートセンターの入会条件、桑名市結婚新生活支援補助金、桑名市・四日市市・いなべ市のIBJ加盟相談所16件の料金の集計、通勤先・婚姻件数・未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kuwana/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "桑名市の婚活", item: "https://mu-su-bi-ba.com/knowledge/kuwana/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const h3 = "text-base font-medium text-[#2C2C2C] pt-2";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const table = "w-full min-w-[560px] text-sm border border-[#E5DCCF]";
const wideTable = "w-full min-w-[760px] text-sm border border-[#E5DCCF]";
const headRow = "bg-[#FAF7F2] text-left";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const inner = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const num = (n: number) => n.toLocaleString("ja-JP");
const total = (s: { ini: number; mo: number; se: number }) => s.ini + s.mo * 12 + s.se;
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);
const drop = (a: number, b: number) => pct(a - b, a);

export default function KnowledgeKuwana() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const median = (totals[totals.length / 2 - 1] + totals[totals.length / 2]) / 2;
  const below = totals.filter((t) => t < 399200).length;
  const first = trend[0];
  const last = trend[trend.length - 1];
  const young = census.slice(0, 3);
  const sumM = young.reduce((s, c) => s + c.cM, 0);
  const sumF = young.reduce((s, c) => s + c.cF, 0);
  const aichi = commute[1];
  const nagoya = commute[2];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "桑名市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          桑名市の婚活の場と費用：市内のイベント、名古屋へ通勤する方が使える支援、新婚世帯への補助、市内と近隣の結婚相談所16件の料金
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月22日（日程・制度・料金は、同日に各公式サイトで確認）</p>

        <CenterStopNotice center="mie" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />市内のイベントと民間の相談所に加え、愛知県内に勤める方は「あいマリ」にも無料で登録できます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>三重県の「みえむすび」は12月8日から停止中です。桑名市に住む就業者の<strong>{pct(aichi.all, workers.all)}%（{num(aichi.all)}人）は愛知県で働いており</strong>、愛知県内に在勤の方は、愛知県のあいち結婚サポートセンター（あいマリ）の入会条件にあてはまります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>桑名市内では3件のイベントが参加者を募集しています。申込期限が最も近いのは、12月29日の回（<strong>12月26日まで</strong>）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ加盟の相談所は市内3件で、成婚料込みの1年総額は367,360円〜495,000円です。四日市市・いなべ市を含む16件の<strong>中央値は{num(median)}円</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、<strong>最大60万円</strong>の桑名市結婚新生活支援補助金があります（夫婦ともに29歳以下の場合。その他の39歳以下は最大30万円）。申請は2027年2月26日13時までです。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>桑名市にお住まいの方が利用できる婚活の場</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>婚活の場</th><th className={th}>費用</th><th className={th}>対象</th><th className={th}>2026年12月22日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={DEAI_EVENT_URL} {...ext}>桑名市内で開かれるイベント</a><br />（県センターのサイトに掲載）</td><td className={td}>1,000円〜6,000円</td><td className={td}>回ごとに20〜39歳、28〜38歳、38〜48歳など</td><td className={td}>3件が募集中</td></tr>
                  <tr className={tr}><td className={td}><Link href="/knowledge/mie/" className={inner}>三重県「みえむすび」</Link></td><td className={td}>登録料・成婚料なし</td><td className={td}>18歳以上で三重県に在住・在勤・在学またはゆかりのある独身の方</td><td className={td}>停止中（再開日時は未定）</td></tr>
                  <tr className={tr}><td className={td}><a href={AIMARI_TOP_URL} {...ext}>愛知県「あいマリ」</a></td><td className={td}>入会金・月会費・成婚料なし</td><td className={td}>18歳から概ね49歳までの独身の方。愛知県に在住・在勤・在学、または移住の意思があること</td><td className={td}>入会を受付中</td></tr>
                  <tr className={tr}><td className={td}>桑名市・四日市市・いなべ市のIBJ加盟相談所（16件）</td><td className={td}>1年総額の中央値{num(median)}円</td><td className={td}>各相談所の入会条件による</td><td className={td}>随時（下の表のとおり）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              桑名市による出会いの支援は、マッチングアプリの活用が中心です。市は2022年11月に「Pairs」の運営事業者と連携協定を結び、2023年から2025年にかけて「ペアーズ恋愛ゼミ」を実施しました。2026年度は、アプリなどで出会った9組のエピソードと、安全な利用のための動画を市のページで紹介しています。
            </p>
            <p className={src}>出典：<a href={DEAI_STOP_URL} {...ext}>みえ出逢いサポートセンター「みえむすびサービスの一時停止について」（2026年12月8日）</a>、<a href={AIMARI_FAQ_URL} {...ext}>あいち結婚サポートセンター「よくあるご質問」</a>、<a href={EPISODE_URL} {...ext}>桑名市「幸せエピソード！」（2026年3月25日更新）</a>、<a href={KAIKEN_PDF} {...ext}>「市長定例記者会見 令和8年5月7日」（PDF）</a>（いずれも2026年12月22日確認）。相談所の総額は当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>桑名市内で募集中の婚活イベント</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>開催日</th><th className={th}>イベント・主催</th><th className={th}>会場</th><th className={th}>年齢・定員</th><th className={th}>参加費</th><th className={th}>申込期限</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>2026年12月29日（火）<br />1部13時〜、2部15時〜</td><td className={td}><a href={DEAI_CAFE_URL} {...ext}>カフェ婚 桑名 in コンチェルト</a><br />三重結婚サポート</td><td className={td}>パスタ・デ・コンチェルト（星見ヶ丘）</td><td className={td}>1部38〜48歳、2部28〜38歳・各部男女6名</td><td className={td}>男性6,000円<br />女性1,000円</td><td className={td}>12月26日（抽選）</td></tr>
                  <tr className={tr}><td className={td}>2027年2月14日（日）<br />13時45分〜17時40分頃</td><td className={td}><a href={DEAI_FES_URL} {...ext}>大規模交流FES in なばなの里</a><br />三重県、みえ出逢いサポートセンター</td><td className={td}>なばなの里 長島ビール園（長島町）</td><td className={td}>三重県に在住・在勤の20〜39歳・最大200名程度</td><td className={td}>2,000円（入村・ベゴニアガーデン入館を含む）</td><td className={td}>2027年1月17日（多数の場合は抽選）</td></tr>
                  <tr className={tr}><td className={td}>2027年2月14日（日）<br />14時45分〜17時30分</td><td className={td}><a href={DEAI_VALENTINE_URL} {...ext}>バレンタイン婚</a><br />諸戸アイサン住拓株式会社</td><td className={td}>パティスリー＆カフェ 魔法庵（星川）</td><td className={td}>20〜39歳・男女各6名</td><td className={td}>男性3,000円<br />女性2,000円</td><td className={td}>2027年2月8日（先着順）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2月14日の2件は開催時間が重なるため、両方に参加することはできません。20代から30代の方が多くの人と会うことを重視する場合は最大200名程度のなばなの里、参加者全員と1対1で話すことを重視する場合は男女各6名のバレンタイン婚が選択肢です。40代の方が参加できるのは、3件のうち12月29日の1部（38〜48歳）です。
            </p>
            <p>
              2026年12月6日の「恋するクリスマス」（30代）と12月12日の「カフェ婚 桑名」（30〜40歳）は、いずれも終了しています。また、三重県と桑名市を含む北勢の8市町による「みえ結婚支援プロジェクト」は、2026年3月21日に桑名市西別所で30〜39歳程度を対象とした無料のイベントを開きました。2026年度の北勢エリアの回は亀山市で11月21日に終了し、次回の日程は掲載されていません。
            </p>
            <p className={src}>出典：<a href={DEAI_EVENT_URL} {...ext}>みえ出逢いサポートセンター「イベント・セミナー」</a>と表内の各イベントページ（2026年12月26日に再確認）、<a href={DEAI_R7_URL} {...ext}>2026年3月21日のイベント</a>、<a href={DEAI_PT_URL} {...ext}>「みえ結婚支援プロジェクトについて」</a>（いずれも2026年12月22日確認）。募集状況は変わるため、申込み前に各ページをご確認ください。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>桑名市から名古屋へ通勤する方は7,610人：愛知県の支援も選択肢です</h2>
          <div className={body}>
            <p>
              令和2年国勢調査によると、桑名市に住む15歳以上の就業者{num(workers.all)}人のうち、{num(aichi.all)}人が愛知県、そのうち{num(nagoya.all)}人が名古屋市で働いています。四日市市で働く人（5,907人）より、名古屋市で働く人の方が多い状況です。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>働いている場所</th><th className={th}>人数</th><th className={th}>就業者に占める割合</th><th className={th}>男性</th><th className={th}>女性</th></tr></thead>
                <tbody>
                  {commute.map((c) => (
                    <tr key={c.place} className={tr}><td className={td}>{c.place}</td><td className={td}>{num(c.all)}人</td><td className={td}>{pct(c.all, workers.all)}%</td><td className={td}>{num(c.m)}人（{pct(c.m, workers.m)}%）</td><td className={td}>{num(c.f)}人（{pct(c.f, workers.f)}%）</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              愛知県で働く人の割合{pct(aichi.all, workers.all)}%は、三重県の29市町で木曽岬町（42.1%）に次いで2番目、14市の中では最も高い値です。三重県全体では3.7%、四日市市は5.5%にとどまります。25〜39歳に限ると、桑名市の就業者16,288人のうち3,411人（20.9%）が三重県外で働いており、男性は22.7%、女性は18.7%です（いずれも当サイト計算）。
            </p>
            <h3 className={h3}>「あいマリ」は愛知県内に在勤の方も入会できます</h3>
            <p>
              あいち結婚サポートセンター（あいマリ）は愛知県のマッチングシステムで、2026年11月30日時点の会員数は4,890名です。入会条件は「県内在住、在勤、在学の方又は今後愛知県に移住をする意思のある方」とされています。桑名市に住みながら名古屋市などに勤める方は、三重県のみえむすびと愛知県のあいマリの両方の居住・勤務の条件にあてはまることになります。申込みはウェブのみで、面談はオンラインでも受けられます。システムの詳しい内容は、<Link href="/knowledge/ichinomiya/" className={inner}>一宮市の婚活支援（いち婚・あいマリ）</Link>で紹介しています。
            </p>
            <h3 className={h3}>三重県に在住の方が参加できる愛知県津島市のイベント</h3>
            <p>
              津島市は、2027年2月7日（日）に「バレンタイン婚活パーティー」を開きます。対象は愛知県・岐阜県・三重県に在住または在勤の25〜39歳で、桑名市に住み、県外に通勤していない方も申し込めます。定員は男女各20名、参加費は男性2,500円・女性500円、申込締切は1月24日23時59分です。定員を超えた場合は抽選となり、半数は津島市に在住・在勤の方が優先されます。
            </p>
            <h3 className={h3}>独身証明書は、平日の夜や土日にも市内で取得できます</h3>
            <p>
              あいマリの登録には、発行から3か月以内の独身証明書が必要です。桑名市に本籍がある方は、サテライトオフィス（サンファーレ北館2階）で月曜から水曜と金曜は12時〜20時、土日祝は10時〜18時に請求できます。手数料は1通300円です。木曜日と年末年始（12月29日〜1月3日）は休館です。市外に本籍がある方は、本籍地の市区町村に請求します。
            </p>
            <p className={src}>出典：<a href={COMMUTE_URL} {...ext}>総務省統計局「令和2年国勢調査 従業地・通学地による人口・就業状態等集計」第3表（三重県）</a>・<a href={COMMUTE_AGE_URL} {...ext}>第1-2表</a>（e-Stat。2020年10月1日時点、割合の分母は従業地「不詳」を含む就業者数）、<a href={AIMARI_TOP_URL} {...ext}>あいち結婚サポートセンター トップページ</a>・<a href={AIMARI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={TSUSHIMA_URL} {...ext}>津島市のイベント情報</a>、<a href={DOKUSHIN_URL} {...ext}>桑名市「独身証明書がほしいとき」（2025年12月2日更新）</a>（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>桑名市と近隣の結婚相談所16件の料金</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトに掲載されている桑名市の相談所は3件です。比較のため、四日市市（12件）といなべ市（1件）を加えた{shops.length}件・38プランを集計しました。1年総額は「入会時の支払い＋月会費×12か月＋成婚料」です。IBJに掲載されたプランのうち、性別・年齢・先着などの条件がなく、総額が最も低いものを代表値としています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className={headRow}><th className={th}>市</th><th className={th}>相談所</th><th className={th}>プラン</th><th className={th}>入会時</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={td}>{s.city}</td><td className={td}><a href={`${IBJ}/${s.id}/`} {...ext}>{s.name}</a></td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{num(total(s))}円</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              16件の中央値{num(median)}円は、当サイトが料金を確認した24社のうち3項目をすべて公表している22社の中央値399,200円（範囲125,400円〜807,400円、<Link href="/knowledge/cost/" className={inner}>結婚相談所の料金</Link>）より21,550円高い水準です。399,200円を下回るのは{below}件で、桑名市内では三重結婚サポートの1件です。
            </p>
            <h3 className={h3}>桑名市内の3件の違い</h3>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>相談所</th><th className={th}>所在地</th><th className={th}>1年総額</th><th className={th}>成婚せず1年で退会した場合の支払い</th><th className={th}>お見合い料・申込み件数</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>三重結婚サポート</td><td className={td}>島田（最寄りは星川駅・徒歩15分以上）</td><td className={td}>367,360円</td><td className={td}>179,360円</td><td className={td}>お見合い料0円・月40件</td></tr>
                  <tr className={tr}><td className={td}>和奏（わかな）</td><td className={td}>中央町（桑名駅から徒歩5分）</td><td className={td}>429,000円</td><td className={td}>209,000円</td><td className={td}>お見合い料の記載なし・月10件</td></tr>
                  <tr className={tr}><td className={td}>アニバーサリー</td><td className={td}>赤尾台（最寄りは星川駅・徒歩15分以上）</td><td className={td}>495,000円</td><td className={td}>220,000円</td><td className={td}>お見合い料1回5,500円・月20件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              アニバーサリーはお見合い料が別にかかるため、1年に10回お見合いをした場合の総額は550,000円になります（当サイト計算）。女性の方は、女性限定プラン（1年総額378,400円、お見合い料は別途）も選べます。
            </p>
            <p>
              三重結婚サポートの公式サイトには、IBJのシステムを使わないプランも掲載されています。TMSのネットワークを使う「じっくりプラン」は333,360円、自社や提携先からの紹介による「カフェde縁結びメインプラン」は287,360円（お見合い料1回4,880円は別途）です。総額は低くなりますが、IBJ加盟相談所の会員から探す仕組みではないため、紹介されるお相手の範囲を入会前にご確認ください。
            </p>
            <h3 className={h3}>各相談所の公式サイトとの照合</h3>
            <p>
              12件は公式サイトの料金と照合し、そのうち次の3件はIBJの掲載と異なるため公式サイトの金額を採用しました。EBAは、IBJの初期費用欄が33,000円ですが、公式サイトでは入会金33,000円・登録料33,000円・婚活サポート費44,000円の合計110,000円です。MARRY CRAFTは、入会金55,000円のほかに登録料16,500円がかかります。FLELT MARIAGEは、公式サイトの入会金と登録料の合計が55,000円で、IBJの初期費用110,000円より低い金額です（IBJの掲載額では1年総額462,000円）。
            </p>
            <p className={src}>※DOGROW marriageの「ライトプラン」（203,500円）は先着10名の特別価格、20代限定・女性限定などのプランは条件があるため、代表値から除きました。IBJに掲載のないプランも集計に含めていません（例：ツヴァイの成婚料のない「ご紹介プラン」は310,200円）。ヒトトキラボの「トレジャープラン」は、公式サイトでは同じ月会費の「トライアルコース」にあたります。</p>
            <p className={src}>出典：IBJ公式サイトの<a href={`${IBJ}/kuwana/`} {...ext}>桑名市</a>・<a href={`${IBJ}/yokkaichi/`} {...ext}>四日市市</a>・<a href={`${IBJ}/inabe/`} {...ext}>いなべ市</a>の一覧と各相談所ページ、公式サイト（<a href="https://miekss.com/marriage/" {...ext}>三重結婚サポート</a>・<a href="https://www.anniversary2015.org/plan" {...ext}>アニバーサリー</a>・<a href="https://pr-mie.net/hitotokilabo/" {...ext}>ヒトトキラボ</a>・<a href="https://www.mirai-ohen.com/plan/" {...ext}>未来応援</a>・<a href="https://www.eba-marriage.jp/plan" {...ext}>EBA</a>・<a href="https://miekon.jp/about/course/" {...ext}>みえ婚</a>・<a href="https://www.fleltmariage.com/plan" {...ext}>FLELT MARIAGE</a>・<a href="https://ms-bbi.com/price/" {...ext}>マリッジサポートBBI</a>・<a href="https://marry-craft.jp/join" {...ext}>MARRY CRAFT</a>・<a href="https://jma1122.com/flow-plan/" {...ext}>JMA四日市</a>・<a href="https://www.filmarriage.jp/plan" {...ext}>fil marriage</a>・<a href="https://www.zwei.com/branch/chubu/mie/yokkaichi/" {...ext}>ツヴァイ四日市店</a>）（いずれも2026年12月22日確認）。金額は税込です。IBJの掲載ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>桑名市結婚新生活支援補助金（最大60万円）</h2>
          <div className={body}>
            <p>
              桑名市は、結婚を機に市内で新生活を始める世帯に、住居費や引越費用の実費を補助しています。令和8年度からは、申請前に市の指定するオンライン講座の受講などが必要になりました。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>項目</th><th className={th}>令和8年度の内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>上限額</td><td className={td}>夫婦ともに29歳以下の世帯は60万円、それ以外で夫婦ともに39歳以下の世帯は30万円（年齢は婚姻日時点）</td></tr>
                  <tr className={tr}><td className={td}>婚姻の時期</td><td className={td}>令和8年1月1日から申請日までに婚姻届が受理されていること</td></tr>
                  <tr className={tr}><td className={td}>所得</td><td className={td}>令和7年中の夫婦の所得の合計が500万円未満（貸与型奨学金の返済額を差し引いて計算）</td></tr>
                  <tr className={tr}><td className={td}>対象費用</td><td className={td}>令和8年4月1日から申請日までに支払った家賃・共益費・敷金・礼金・仲介手数料、住宅の購入・建築費、リフォーム費、引越費用</td></tr>
                  <tr className={tr}><td className={td}>申請前の手続き</td><td className={td}>夫婦ともに市の指定する講座（約6分半〜25分）を1つ受講するか、妊娠・出産について医療機関に相談すること</td></tr>
                  <tr className={tr}><td className={td}>申請期間</td><td className={td}>令和9年2月26日（金）13時まで。オンライン申請のみ。予算の上限に達し次第終了</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              申請できるのは1回限りで、複数回に分けることはできません。引越費用のうち不用品の処分費やレンタカー代、住居費のうち鍵の交換費、火災保険料、駐車場代などは対象外です。
            </p>
            <p>
              市の実施計画書では、令和8年度の事業費は2,100万円、見込みは64世帯（夫婦ともに29歳以下50世帯、その他14世帯）です。1世帯あたりの積算額は、29歳以下が35万円、その他が25万円とされています。上限額がそのまま支給されるとは限らないため、支払う予定の対象費用をもとに見積もることをおすすめします。令和7年度の申請は、12月までの実績で26世帯でした。
            </p>
            <h3 className={h3}>35歳以下で住宅を取得する場合の補助</h3>
            <p>
              市内で税込1,000万円以上の住宅を取得した35歳以下の方には、「移住・定住促進事業補助金」があります。金額は、市外から転入して1年以内の方が40万円、市内在住の方が20万円です。建物の所有権移転日から180日以内の申請が必要です。結婚新生活支援補助金とは、引越費用・賃貸借費用・リフォーム費用に限って併用できます。
            </p>
            <h3 className={h3}>近隣の市の新婚世帯向けの制度との違い</h3>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>市</th><th className={th}>制度</th><th className={th}>金額</th><th className={th}>所得の条件</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>桑名市</td><td className={td}>結婚新生活支援補助金（実費の補助）</td><td className={td}>上限60万円または30万円</td><td className={td}>夫婦で500万円未満</td></tr>
                  <tr className={tr}><td className={td}><Link href="/knowledge/inabe/" className={inner}>いなべ市</Link></td><td className={td}>結婚新生活支援事業補助金（実費の補助）</td><td className={td}>上限30万円</td><td className={td}>夫婦で500万円未満</td></tr>
                  <tr className={tr}><td className={td}><Link href="/knowledge/yokkaichi/" className={inner}>四日市市</Link></td><td className={td}>結婚祝金（定額の支給）</td><td className={td}>10万円</td><td className={td}>所得の上限の記載なし</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：<a href={SHINSEIKATSU_URL} {...ext}>桑名市「桑名市結婚新生活支援補助金」（2026年11月6日更新）</a>、<a href={PLAN_PDF} {...ext}>「結婚新生活支援事業実施計画書」（PDF）</a>、<a href={TEIJU_URL} {...ext}>「桑名市移住・定住促進事業補助金」（2026年11月6日更新）</a>（いずれも2026年12月22日確認）。いなべ市は2026年12月5日、四日市市は2026年12月1日に、それぞれの市の公式サイトで確認した内容です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>桑名市の婚姻件数の推移（2019〜2025年）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>年</th><th className={th}>桑名市の婚姻</th><th className={th}>桑名市の離婚</th><th className={th}>四日市市の婚姻</th><th className={th}>いなべ市の婚姻</th><th className={th}>三重県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.yokkaichi)}件</td><td className={td}>{num(t.inabe)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              桑名市の婚姻件数は、2019年の{num(first.city)}件から2025年の{num(last.city)}件へ約{drop(first.city, last.city)}%減りました。三重県全体の減少率（約{drop(first.pref, last.pref)}%）より小さく、県内の市での順位は2019年の5番目から、2024年以降は松阪市を上回って4番目になっています。直近の3年は486件、507件、499件で、ほぼ横ばいです。2025年の件数は、三重県全体の約{pct(last.city, last.pref)}%にあたります。
            </p>
            <p>
              婚姻件数は届出の件数で、人口や転出入の影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（24三重県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2024_URL} {...ext}>2024年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月22日確認）。減少率・順位・割合は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>桑名市の年代別の未婚率と未婚者の人数</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>年齢</th><th className={th}>市の未婚男性</th><th className={th}>市の未婚女性</th><th className={th}>女性1人に対する男性</th><th className={th}>男性の未婚率<br />市／県／全国</th><th className={th}>女性の未婚率<br />市／県／全国</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.cM)}人</td><td className={td}>{num(c.cF)}人</td><td className={td}>約{(c.cM / c.cF).toFixed(1)}人</td><td className={td}>{c.rM}／{c.kM}／{c.jM}</td><td className={td}>{c.rF}／{c.kF}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              桑名市の未婚率は、25〜29歳では男女とも三重県と全国を上回りますが、30歳以上では男女とも全国を下回ります。とくに女性は、25〜29歳の63.1%から30〜34歳の31.1%へと、約半分の水準になります。
            </p>
            <p>
              25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です。同じ計算で四日市市は約1.59人、三重県は約1.49人、名古屋市は約1.26人、全国は約1.29人です。市内や隣の四日市市では未婚男性の方が多いため、男性の方は、差が比較的小さい名古屋市を含む範囲で探せる方法も併せて検討すると、候補が広がります。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月22日確認）。2020年10月1日時点の集計です。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。結婚を希望しているかどうかは含まれないため、実際に婚活をしている方の人数とは異なります。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>桑名市が主催する婚活イベントの募集と、市の結婚祝金</strong>：市の公式サイトとウェブ検索で確認できませんでした。市の取り組みは、市長公室 SDGs推進課（電話0594-24-7441）にお問い合わせください。</li>
              <li><strong>結婚新生活支援補助金の予算の残り</strong>：市のページに申請件数や残額の掲載がありません。</li>
              <li><strong>「みえむすび」の再開時期</strong>：センターの公式サイトでは未定とされています。</li>
              <li><strong>桑名市民のあいマリの会員数</strong>：市町村別の会員数の掲載は確認できませんでした。</li>
              <li><strong>和奏・DOGROW marriage・HALEKOKO・あおぞらmarryの公式サイトの料金</strong>：公式サイトの料金表を確認できなかったため、IBJの掲載料金で集計しています。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と、独立系の相談所</strong>：件数と料金は集計していません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/mie/" className={pill}>三重県の結婚支援（みえむすび）</Link>
            <Link href="/knowledge/yokkaichi/" className={pill}>四日市市の婚活支援</Link>
            <Link href="/knowledge/inabe/" className={pill}>いなべ市の婚活支援</Link>
            <Link href="/area/nagoya/" className={pill}>名古屋・愛知の結婚相談所</Link>
            <Link href="/knowledge/ichinomiya/" className={pill}>一宮市の婚活支援（あいマリ）</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

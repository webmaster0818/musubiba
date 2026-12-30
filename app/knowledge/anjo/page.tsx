import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-19 確認）。
// ・市内の相談所8件：IBJ「愛知県安城市のおすすめ結婚相談所一覧」（https://www.ibjapan.com/area/aichi/anjo/ 「相談所数 8 件」）と各相談所ページ（/area/aichi/<id>/）の料金プラン欄（全17プラン・税込）
//   IBJの「入会時初期費用」は入会金・登録料などの合計額。1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（兄弟ページ・/knowledge/cost/ と同じ定義）。1年の活動費（成婚料別）= 入会時初期費用 + 月会費×12（当サイト算出。お見合い料・オプション・更新料は含まない）
//   代表プラン：年齢条件（BonBon Dragee「Under35プラン」）・期間限定（ID1「2ヶ月だけの婚活」）を除いたプランのうち、1年総額（成婚料込み）が最も低いもの
//   元の行は ibj_plans.csv（全プラン）・ibj_shop_summary.csv（代表プラン）。集計は scripts/agg.py
// ・公式料金との照合：sunfelice.com/service（3プラン＋パパママ応援プラン 初期66,000円・月11,000円・成婚料165,000円。画像内の表を撮影して確認）・eyes-story.jp/plan（2ヶ月体験プランを含む）・ryouen-merci.com・y-en.com/service-price（更新料10,000円）・id1-kekkon.com/service-price（婚活スタートアップの月会費7,700円＝IBJ掲載8,300円と差）・anjo-yuinohana10111929.com/service-price・c-attend.jp/system.html。BonBon Dragee は IBJ ページに公式サイトの記載がなく未照合
// ・民間22社の1年総額（成婚料込み）：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）
// ・安城市「出会い・結婚」（ページID 28306・2026年9月3日更新）：結婚新生活支援補助金・縁むすびプロジェクト・ライフデザインセミナー・地域少子化対策重点推進交付金の活用
// ・安城市「安城市縁むすびプロジェクト」（ページID 28592・2026年9月4日更新）、同プロジェクトのチラシ（PDF）、報道機関配付資料（2026年6月26日・PDF）、事務局サイト crie-anj.com（2026年の3回とも「募集終了」）
// ・安城市「安城市結婚新生活支援補助金」（ページID 28308・2026年9月3日更新）：要件・対象費用・上限額・申請期間
// ・安城市「令和8年度地域少子化対策重点推進交付金実施計画書」（PDF）：新生活補助 総事業費21,000,000円・新規41世帯見込（うち29歳以下26世帯）・令和7年度申請見込46世帯（〜12月実績19世帯）、縁むすびプロジェクト 総事業費3,000,000円・参加者目標120人・「令和6年度、7年度ともに、男性に比べて女性の応募が少なかった」
// ・安城市「縁むすびプロジェクト企画運営業務に係る公募型プロポーザル方式について」（2026年4月30日更新）：優先交渉権者 株式会社CRIE
// ・あいち結婚サポートセンター（あいマリ）：トップ（会員数4,890名・マッチング数累計6,542組・成婚数累計65組・2026年11月30日時点、お知らせに停止の告知なし）・初めての方へ（料金無料）・よくあるご質問（入会条件）・イベント情報
// ・婚姻件数・出生数・離婚件数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（23愛知県）
//   e-Stat statInfId 2019=000031981479 / 2020=000032118502 / 2021=000032235743 / 2022=000040101496 / 2023=000040207089 / 2024=000040320351 / 2025=000040503615（fileKind=1）
//   増減率・県内の順位・割合は当サイト算出（vital_rows.csv・scripts/vital.py）
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係「不詳」）で当サイト算出（census_rows.csv・census_calc.csv・scripts/census.py）

const IBJ_ANJO_URL = "https://www.ibjapan.com/area/aichi/anjo/";
const ibj = (id: string) => `https://www.ibjapan.com/area/aichi/${id}/`;
const CITY = "https://www.city.anjo.aichi.jp";
const CITY_KEKKON_URL = `${CITY}/kurasu/kekkonshien/index.html`;
const CITY_ENMUSUBI_URL = `${CITY}/kurasu/kekkonshien/enmusubiproject.html`;
const CITY_FLYER_URL = `${CITY}/kurasu/kekkonshien/documents/ennmusubitirashi.pdf`;
const CITY_PRESS_URL = `${CITY}/shisei/pressrelease/documents/26062605.pdf`;
const CITY_SHINSEIKATSU_URL = `${CITY}/kurasu/kekkonshien/kekkonshinseikatsushien.html`;
const CITY_PLAN_URL = `${CITY}/kurasu/kekkonshien/documents/chiikishoushika8-1.pdf`;
const CITY_PROPOSAL_URL = `${CITY}/shisei/marriage/enmusubi2025.html`;
const CRIE_URL = "https://crie-anj.com/";
const AIMARI_TOP_URL = "https://ai-mari.pref.aichi.jp/";
const AIMARI_BEGINNER_URL = "https://ai-mari.pref.aichi.jp/beginner";
const AIMARI_FAQ_URL = "https://ai-mari.pref.aichi.jp/faq";
const AIMARI_EVENT_URL = "https://ai-mari.pref.aichi.jp/event";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503615";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981479";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJの安城市のページに掲載された8件の代表プラン（2026-12-19・税込・1年総額の低い順）。init は入会時初期費用（入会金・登録料などの合計）
const agencies = [
  { name: "アイズストーリー", id: "09152", access: "安城駅 徒歩14分", plan: "オンラインストーリープラン（相談・活動サポートなし）", init: 44000, month: 8800, fee: 88000 },
  { name: "マリッジサポート サンフェリーチェ", id: "08172", access: "新安城駅 徒歩10分", plan: "マイスタイルプラン（面談は3か月に1回）", init: 55000, month: 11000, fee: 110000 },
  { name: "ID1", id: "73458", access: "三河安城町近辺", plan: "婚活スタートアップ", init: 89000, month: 8300, fee: 160000 },
  { name: "良縁メルシー", id: "12587", access: "新安城駅 徒歩15分以上", plan: "スタンダード（お見合い料1回6,000円）", init: 99000, month: 7000, fee: 200000 },
  { name: "良縁サロン 結の花", id: "73672", access: "三河安城東町近辺", plan: "結プラン", init: 55000, month: 11000, fee: 220000 },
  { name: "Y-en", id: "16506", access: "安城駅 徒歩10分", plan: "スタンダードコース", init: 55000, month: 11000, fee: 220000 },
  { name: "婚活恋活サポートサービスATTEND", id: "41915", access: "南安城駅 徒歩7分", plan: "基本コース", init: 80000, month: 10000, fee: 220000 },
  { name: "BonBon Dragee", id: "85320", access: "住吉町近辺", plan: "スタンダードプラン", init: 110000, month: 11000, fee: 220000 },
];

// 同じ8件の代表プラン以外のプラン（IBJ掲載額）
const otherPlans = [
  { name: "アイズストーリー", plan: "ストーリープラン（標準）", init: 99000, month: 16500, fee: 220000 },
  { name: "アイズストーリー", plan: "6ヶ月成婚ストーリー プラン", init: 110000, month: 19800, fee: 220000 },
  { name: "マリッジサポート サンフェリーチェ", plan: "スタンダードプラン", init: 66000, month: 16500, fee: 220000 },
  { name: "マリッジサポート サンフェリーチェ", plan: "フルコミットプラン", init: 88000, month: 22000, fee: 220000 },
  { name: "Y-en", plan: "ゴールドコース", init: 90000, month: 11000, fee: 220000 },
  { name: "Y-en", plan: "プラチナコース（撮影・衣装つき）", init: 200000, month: 11000, fee: 330000 },
  { name: "BonBon Dragee", plan: "Under35プラン（35歳まで）", init: 88000, month: 8800, fee: 220000 },
  { name: "BonBon Dragee", plan: "プレミアムプラン", init: 154000, month: 22000, fee: 220000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（23愛知県）
const trend = [
  { year: 2019, city: 1079, birth: 1639, divorce: 286, aichi: 39933 },
  { year: 2020, city: 980, birth: 1613, divorce: 270, aichi: 35390 },
  { year: 2021, city: 877, birth: 1456, divorce: 250, aichi: 33509 },
  { year: 2022, city: 932, birth: 1411, divorce: 254, aichi: 33434 },
  { year: 2023, city: 797, birth: 1325, divorce: 270, aichi: 31759 },
  { year: 2024, city: 865, birth: 1222, divorce: 248, aichi: 32250 },
  { year: 2025, city: 809, birth: 1256, divorce: 226, aichi: 32321 },
];

// 令和2年国勢調査 第4-3表から算出（未婚者数は安城市）
const census = [
  { age: "25〜29歳", uM: 3863, uF: 2552, aM: "70.0%", aF: "52.8%", pM: "72.2%", pF: "58.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 2532, uF: 1222, aM: "42.6%", aF: "23.5%", pM: "45.4%", pF: "29.9%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 1879, uF: 882, aM: "31.1%", aF: "15.6%", pM: "33.0%", pF: "19.4%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 1754, uF: 824, aM: "26.2%", aF: "13.1%", pM: "28.1%", pF: "16.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 1848, uF: 760, aM: "24.4%", aF: "10.4%", pM: "26.4%", pF: "14.5%", jM: "27.2%", jF: "17.6%" },
];

const COST_MEDIAN = 399200;

export const metadata: Metadata = {
  title: "安城市の婚活｜市内の結婚相談所8件の1年総額は中央値395,000円、市の婚活イベントと新生活補助最大60万円",
  description:
    "安城市で婚活をする方向けに、IBJに掲載された市内の結婚相談所8件の料金を集計しました（成婚料込みの1年総額は237,600〜462,000円）。市主催の縁むすびプロジェクト、結婚新生活支援補助金、あいマリ、婚姻件数と未婚率も公式情報で整理しています。",
  alternates: { canonical: "/knowledge/anjo/" },
};

const faqs = [
  {
    q: "安城市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの安城市のページに掲載されている8件について、入会時初期費用・月会費12か月分・成婚料を合計した1年総額は237,600円〜462,000円、中央値は395,000円です（当サイト算出・税込）。成婚料を除いた1年の活動費は中央値187,000円で、代表プランの月会費は8件とも11,000円以下でした。お見合い料・更新料・オプションは含まないため、入会前に各相談所で最新の料金をご確認ください。",
  },
  {
    q: "安城市が主催する婚活イベントはありますか？",
    a: "安城市は「安城市縁むすびプロジェクト」として、2026年は8月23日・10月18日・12月13日の3回、婚活イベントを開きました。対象は安城市内に在住・在勤・在学、または安城市に関心のある20〜39歳の独身の方で（回ごとに対象年齢が異なります）、2026年12月19日時点で3回とも募集は終了しています。参加者向けの個別フォロー相談は2027年2月28日まで受け付けると案内されています。",
  },
  {
    q: "安城市で結婚したときに受けられる補助金はありますか？",
    a: "安城市結婚新生活支援補助金があります。2026年1月1日以降に婚姻届等を提出し、夫婦ともに39歳以下、2025年の夫婦の合算所得が500万円未満で、市内の住宅に住む世帯などが対象です。住宅の取得・リフォーム・賃借・引越しの費用に対し、夫婦ともに29歳以下なら上限60万円、それ以外は上限30万円です。申請期間は2027年3月15日までで、予算の上限に達した時点で受付を終了する場合があります。",
  },
  {
    q: "あいち結婚サポートセンター（あいマリ）は安城市民も使えますか？",
    a: "使えます。入会条件は、結婚を希望する18歳から概ね49歳までの独身の方で、愛知県内に在住・在勤・在学、または今後愛知県に移住する意思のある方などです。入会料・登録更新料・成婚料はかかりません。2026年12月19日時点で、公式サイトのお知らせに受付やシステムの停止の告知はありませんでした。",
  },
  {
    q: "安城市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査では、安城市の25〜39歳の未婚者は男性8,274人、女性4,656人で、男性は女性の1.78倍です（当サイト算出）。同じ計算で愛知県は1.49倍、全国は1.29倍です。安城市も、縁むすびプロジェクトについて「男性に比べて女性の応募が少なかった」と実施計画書に記載しています。",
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
  headline: "安城市の婚活：市内の結婚相談所8件の料金の集計、市の縁むすびプロジェクトと結婚新生活支援補助金、婚姻件数と未婚率",
  description:
    "IBJに掲載された安城市内の結婚相談所8件の料金と所在地、安城市の縁むすびプロジェクトと結婚新生活支援補助金、あいち結婚サポートセンター、人口動態統計の婚姻件数、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-19",
  dateModified: "2026-12-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/anjo/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "安城市の婚活", item: "https://mu-su-bi-ba.com/knowledge/anjo/" },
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

export default function KnowledgeAnjo() {
  const y = agencies.map(yearly);
  const w = agencies.map(withFee);
  const yMed = median(y);
  const wMin = Math.min(...w);
  const wMax = Math.max(...w);
  const wMed = median(w);
  const under = w.filter((t) => t < COST_MEDIAN).length;
  const fee220 = agencies.filter((a) => a.fee === 220000).length;
  const first = trend[0];
  const last = trend[trend.length - 1];
  const men = census.slice(0, 3).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(0, 3).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "安城市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          安城市の婚活：市内の結婚相談所8件の1年総額は中央値395,000円、市の婚活イベントと結婚新生活支援補助金（最大60万円）
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月30日（個別フォロー相談の対面の相談日の終了を反映）。前回更新: 2026年12月19日（相談所の料金、安城市と愛知県の制度は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />安城市内のIBJ加盟の相談所は8件で、1年で成婚した場合の総額の中央値は395,000円でした
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの安城市のページには<strong>8件</strong>の相談所が掲載されています。1年で成婚した場合の総額（入会時初期費用＋月会費12か月分＋成婚料）は<strong>{yen(wMin)}〜{yen(wMax)}（中央値{yen(wMed)}）</strong>で、当サイトが調べた全国22社の中央値399,200円とほぼ同じ水準です。代表プランの月会費は8件とも11,000円以下でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>安城市は市主催の婚活イベント<strong>「縁むすびプロジェクト」</strong>を2024年度から続けています。2026年の3回は募集を終えており、参加者向けの個別相談は2027年2月28日までです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後の住まいの費用には、市の<strong>結婚新生活支援補助金（夫婦ともに29歳以下は上限60万円、39歳以下は上限30万円）</strong>があります。申請は2027年3月15日までです。県のあいマリ（無料）も停止の告知なく受付中です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の安城市の婚姻件数は<strong>{num(last.city)}件</strong>で、2019年から{Math.abs(Number(pct(first.city, last.city)))}%減りました。25〜39歳の未婚者は男性が女性の{(men / women).toFixed(2)}倍で、全国（1.29倍）より男性の多さが目立ちます。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>安城市在住・在勤の方が使える婚活の場と費用</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場</th><th className={th}>費用</th><th className={th}>出会い方</th><th className={th}>2026年12月19日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>市内の結婚相談所<br />（IBJ掲載の8件）</td><td className={td}>1年総額 {yen(wMin)}〜{yen(wMax)}（成婚料込み）</td><td className={td}>担当者の支援を受け、IBJの会員とお見合いをする（自分で検索・申込みをするプランもあり）</td><td className={td}>8件とも掲載中</td></tr>
                  <tr className={tr}><td className={td}>安城市縁むすびプロジェクト<br />（安城市）</td><td className={td}>1回 無料〜2,000円</td><td className={td}>セミナーつきの婚活イベント、希望者は個別フォロー相談</td><td className={td}>2026年の3回は募集終了。個別相談は2027年2月28日まで</td></tr>
                  <tr className={tr}><td className={td}>あいち結婚サポートセンター<br />（あいマリ・愛知県）</td><td className={td}>無料（入会料・登録更新料・成婚料なし）</td><td className={td}>AIによる紹介と、自分での検索・申込み。相談員がオンラインで対応</td><td className={td}>受付中。公式サイトに停止の告知なし</td></tr>
                  <tr className={tr}><td className={td}>結婚新生活支援補助金<br />（安城市）</td><td className={td}>上限60万円または30万円を補助</td><td className={td}>（結婚後の住居費・引越費用の支援）</td><td className={td}>申請受付中（2027年3月15日まで）</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={IBJ_ANJO_URL} {...ext}>IBJ「愛知県安城市のおすすめ結婚相談所一覧」</a>・<a href={CITY_ENMUSUBI_URL} {...ext}>安城市「安城市縁むすびプロジェクト」</a>・<a href={CRIE_URL} {...ext}>同プロジェクト事務局サイト</a>・<a href={CITY_SHINSEIKATSU_URL} {...ext}>安城市「安城市結婚新生活支援補助金」</a>・<a href={AIMARI_TOP_URL} {...ext}>あいち結婚サポートセンター</a>（いずれも2026年12月19日確認）。1年の金額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>安城市内の結婚相談所8件の料金（当サイト集計）</h2>
          <div className={body}>
            <p>
              IBJの公式サイトの安城市のページに掲載された8件について、各相談所のページにある料金プラン（全17プラン）を当サイトで集計しました。IBJの「入会時初期費用」は入会金・登録料などを合わせた金額です。表の「1年総額」は入会時初期費用・月会費12か月分・成婚料の合計で、1年以内に成婚して退会した場合の目安です。成婚料を除いた「1年の活動費」も併記しています。プランが複数ある相談所は、年齢条件や期間限定のプランを除き、1年総額が最も低いプランを代表として使いました。並びは金額の順で、サービスの評価ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>所在地・最寄り駅</th><th className={th}>入会時初期費用</th><th className={th}>月会費</th><th className={th}>1年の活動費（成婚料別）</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.id} className={tr}><td className={td}><a href={ibj(a.id)} {...ext}>{a.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{a.plan}</span></td><td className={td}>{a.access}</td><td className={td}>{yen(a.init)}</td><td className={td}>{yen(a.month)}</td><td className={td}>{yen(yearly(a))}</td><td className={td}>{yen(a.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(a))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              8件の代表プランの中央値は、入会時初期費用67,500円、月会費10,500円、成婚料210,000円、1年の活動費（成婚料別）{yen(yMed)}でした。成婚料は220,000円が{fee220}件で、残りの4件は88,000円〜200,000円です。1年総額の中央値{yen(wMed)}は、当サイトが公式料金を確認した<Link href="/knowledge/cost/" className="underline">全国22社の1年総額（成婚料込み）の中央値{yen(COST_MEDIAN)}（125,400円〜807,400円）</Link>を4,200円下回り、{yen(COST_MEDIAN)}未満は8件中{under}件でした。
            </p>
            <p>
              最も低いアイズストーリーのオンラインストーリープランは、IBJのページに「相談・戦略・分析・活動サポートは付きません」と明記された、ご自身でお相手を探して申し込む形式です。同じ相談所でカウンセラーが面談する標準のストーリープランは1年総額517,000円です。2番目のサンフェリーチェのマイスタイルプランも、面談が3か月に1回の自分で進める形式です。担当者の伴走を前提にしたプランで比べると、1年総額はおおむね35万円〜52万円の範囲に入ります。
            </p>
            <p>
              所在地は、安城駅（徒歩10分・14分）と新安城駅（徒歩10分・15分以上）が各2件、南安城駅（徒歩7分）が1件で、残りの3件は三河安城町・三河安城東町・住吉町の町名までの記載です。名鉄の新安城駅・南安城駅とJRの安城駅に分かれているため、通勤経路と面談場所の位置関係を確認して選ぶと通いやすくなります。町名までの記載の相談所は、面談場所を予約時にご確認ください。
            </p>
            <p>代表プラン以外のプランは次のとおりです（IBJの掲載額）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>プラン</th><th className={th}>入会時初期費用</th><th className={th}>月会費</th><th className={th}>1年の活動費（成婚料別）</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {otherPlans.map((p) => (
                    <tr key={p.name + p.plan} className={tr}><td className={td}>{p.name}</td><td className={td}>{p.plan}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(yearly(p))}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              表のほか、ID1には2か月の短期プラン「2ヶ月だけの婚活」（入会時初期費用45,000円・月会費6,500円・成婚料160,000円）があり、アイズストーリーの公式サイトには「2ヶ月体験プラン」（初期費用22,000円・月会費11,000円・成婚料220,000円）が掲載されています。いずれも短期間で相談所の活動を試す位置づけのため、1年総額の集計からは除きました。
            </p>
            <p>
              IBJの相談所ページには「掲載している料金情報は最新ではない可能性があります」と記載されているため、公式サイトの料金ページとも照合しました。サンフェリーチェ・アイズストーリー・良縁メルシー・Y-en・結の花・ATTENDの6件は、IBJの掲載額と公式サイトの金額が一致しました。ID1は、公式サイトの婚活スタートアップの月会費が7,700円（税込）で、IBJの8,300円より600円低く、公式の金額で計算すると1年総額は341,400円です。また、公式サイトでのみ確認できた料金として、良縁メルシーはお見合い料が1回6,000円（10回で60,000円）、Y-enは更新料10,000円が別途かかります。サンフェリーチェには、ひとり親の方を対象とする「パパママ応援プラン」（初期費用66,000円・月会費11,000円・成婚料165,000円、1年総額363,000円）が公式サイトに掲載されています。子育て中の方が相談所を選ぶ際の確認点は<Link href="/knowledge/single-mother/" className="underline">シングルマザーの婚活</Link>にまとめています。
            </p>
            <p className={note}>出典：<a href={IBJ_ANJO_URL} {...ext}>IBJ「愛知県安城市のおすすめ結婚相談所一覧」</a>と各相談所ページ、<a href="https://sunfelice.com/service" {...ext}>サンフェリーチェ</a>・<a href="https://www.eyes-story.jp/plan" {...ext}>アイズストーリー</a>・<a href="https://www.ryouen-merci.com/" {...ext}>良縁メルシー</a>・<a href="https://y-en.com/service-price" {...ext}>Y-en</a>・<a href="https://id1-kekkon.com/service-price" {...ext}>ID1</a>・<a href="https://anjo-yuinohana10111929.com/service-price" {...ext}>結の花</a>・<a href="https://c-attend.jp/system.html" {...ext}>ATTEND</a>の公式料金ページ（いずれも2026年12月19日確認・税込）。8件はIBJの加盟店に限った集計で、他の連盟だけに加盟する市内の相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>安城市縁むすびプロジェクト（市主催の婚活イベント）</h2>
          <div className={body}>
            <p>
              安城市は、こども健康部こども課の事業として「安城市縁むすびプロジェクト」を2024年度から実施しています。婚活イベントに、恋愛・結婚の傾向を12の指標で示す「CQパーソナリティ診断」と婚活のプチセミナーを組み合わせ、希望者にはイベント後の個別フォロー相談も行う形式です。2026年度の企画運営は、公募型プロポーザルで選ばれた株式会社CRIEが受託しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>回</th><th className={th}>開催日</th><th className={th}>会場</th><th className={th}>対象年齢</th><th className={th}>参加費</th><th className={th}>募集期間</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>第1回</td><td className={td}>2026年8月23日（日）</td><td className={td}>ホテルグランドティアラ南名古屋（三河安城駅南口 徒歩1分）</td><td className={td}>26〜39歳</td><td className={td}>2,000円</td><td className={td}>6月26日〜8月4日</td></tr>
                  <tr className={tr}><td className={td}>第2回</td><td className={td}>2026年10月18日（日）</td><td className={td}>碧海信用金庫本部（安城駅南口 徒歩3分）</td><td className={td}>20〜34歳</td><td className={td}>無料</td><td className={td}>8月5日〜9月29日</td></tr>
                  <tr className={tr}><td className={td}>第3回</td><td className={td}>2026年12月13日（日）</td><td className={td}>ホテルグランドティアラ南名古屋</td><td className={td}>24〜36歳</td><td className={td}>2,000円</td><td className={td}>9月30日〜11月24日</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              定員は各回男女20名ずつで、応募が多い場合は抽選です。事務局サイトでは、12月19日時点で3回とも「募集終了」と表示されています。個別フォロー相談は対面の相談日（9月5日・10月31日・12月27日、いずれも終了）のほか、事前予約でオンラインでも受け付け、2027年2月28日まで何度でも利用できると案内されています。2027年度の開催は、12月19日時点で市の公式サイトに案内がありませんでした。
            </p>
            <p>
              市の「令和8年度地域少子化対策重点推進交付金実施計画書」では、このプロジェクトの総事業費は300万円、婚活イベントの参加者の目標は120人です。同じ計画書には「令和6年度、7年度ともに、男性に比べて女性の応募が少なかった」と記載され、女性に向けた広報を強める方針が示されています。過去2年間の実績として、市はマッチング成立カップル65組・平均マッチング率58%を公表しています。参加条件には「安城市に関心のある独身男女」も含まれるため、市外に住む方も応募の対象になり得ます。周辺市から参加を検討する場合の整理は<Link href="/knowledge/kariya/" className="underline">刈谷市の婚活支援</Link>にもあります。
            </p>
            <p className={note}>出典：<a href={CITY_ENMUSUBI_URL} {...ext}>安城市「安城市縁むすびプロジェクト」（2026年9月4日更新）</a>・<a href={CITY_FLYER_URL} {...ext}>同チラシ（PDF）</a>・<a href={CITY_PRESS_URL} {...ext}>安城市 報道機関配付資料（2026年6月26日・PDF）</a>・<a href={CITY_PLAN_URL} {...ext}>安城市「令和8年度地域少子化対策重点推進交付金実施計画書」（PDF）</a>・<a href={CITY_PROPOSAL_URL} {...ext}>安城市「縁むすびプロジェクト企画運営業務に係る公募型プロポーザル方式について」</a>・<a href={CRIE_URL} {...ext}>事務局サイト</a>（いずれも2026年12月19日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>安城市結婚新生活支援補助金</h2>
          <div className={body}>
            <p>
              安城市は、結婚やパートナーシップ宣誓に伴う新生活の費用を補助しています。2026年度の新規申請の主な要件と内容は次のとおりです。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>2026年1月1日以降に婚姻届またはパートナーシップ宣誓届を提出した世帯</li>
              <li>届出日の年齢が夫婦等ともに39歳以下</li>
              <li>2025年の夫婦等の所得の合計が500万円未満（貸与型奨学金の年間返済額は控除可）</li>
              <li>申請する住宅が安城市内にあり、夫婦等ともに住民票がその住所にあること（市税の滞納がないこと、過去に同種の補助を受けていないことなども要件）</li>
              <li>対象費用は、2026年4月1日から2027年3月15日までに支払った住宅の取得費（土地代を除く）・リフォーム費用・家賃や敷金などの賃借費用・引越費用</li>
              <li>上限額は、夫婦等ともに29歳以下の世帯が60万円、それ以外の世帯が30万円</li>
              <li>夫婦等ともに、ライフデザイン講座の受講や妊娠・出産に関する相談などのメニューを1つ行い、報告書を提出すること</li>
              <li>申請期間は2026年6月1日〜2027年3月15日。予算の上限に達した時点で受付を終了する場合があります</li>
            </ul>
            <p>
              市の実施計画書では、2026年度の総事業費は2,100万円で、新規41世帯（うち夫婦ともに29歳以下が26世帯）と継続5世帯の申請を見込んでいます。2025年度は申請46世帯の見込みで、12月までの実績は19世帯と記載されています。12月19日時点で、補助金のページに受付終了の告知はありませんでした。
            </p>
            <p className={note}>出典：<a href={CITY_SHINSEIKATSU_URL} {...ext}>安城市「安城市結婚新生活支援補助金」（2026年9月3日更新）</a>・<a href={CITY_PLAN_URL} {...ext}>安城市「令和8年度地域少子化対策重点推進交付金実施計画書」（PDF）</a>・<a href={CITY_KEKKON_URL} {...ext}>安城市「出会い・結婚」</a>（いずれも2026年12月19日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>愛知県のあいち結婚サポートセンター（あいマリ）</h2>
          <div className={body}>
            <p>
              あいマリは、愛知県が開設したオンライン型の結婚支援センターです。AIによる紹介とご自身での検索・申込みができ、相談員がスマートフォンやパソコンを通じて対応します。入会料・登録更新料・成婚料はかからず、通信料やお見合い・デートの飲食代は自己負担です。入会条件は、結婚を希望する18歳から概ね49歳までの独身の方で、愛知県内に在住・在勤・在学、または今後愛知県に移住する意思のある方などです。入会には写真付き身分証明書、独身証明書（本籍地の市区町村が発行、発行から3か月以内）、所得を証明できる書類、写真が必要です。
            </p>
            <p>
              公式サイトでは、会員数4,890名、マッチング数（累計）6,542組、成婚数（累計）65組（2026年11月30日時点）と公表されています。2026年12月は他県の結婚支援システムで停止が続いていますが、あいマリについては12月19日時点でお知らせに停止の告知はなく、イベント情報も12月17日に更新されていました。相談員の対応は月・木・金が12時〜20時、土・日・祝が10時〜18時で、火・水と年末年始は休所です。
            </p>
            <p className={note}>出典：<a href={AIMARI_TOP_URL} {...ext}>あいち結婚サポートセンター トップページ</a>・<a href={AIMARI_BEGINNER_URL} {...ext}>同「初めての方へ」</a>・<a href={AIMARI_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={AIMARI_EVENT_URL} {...ext}>同「イベント情報」</a>（いずれも2026年12月19日確認）。県内の自治体の結婚支援は<Link href="/knowledge/ai-konkatsu-jichitai/" className="underline">自治体のAI婚活</Link>でも整理しています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>安城市の婚姻件数：2019年から25.0%減</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>安城市 婚姻件数</th><th className={th}>安城市 出生数</th><th className={th}>安城市 離婚件数</th><th className={th}>愛知県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.birth)}人</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.aichi)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              安城市の婚姻件数は、2019年の{num(first.city)}件から2023年の797件まで減り、2024年は865件に増えたものの、2025年は{num(last.city)}件でした。2019年と比べた減少率は{Math.abs(Number(pct(first.city, last.city)))}%で、愛知県全体（{Math.abs(Number(pct(first.aichi, last.aichi)))}%減）より大きくなっています。2025年の件数は県内38市のうち8番目で、県全体の約{((last.city / last.aichi) * 100).toFixed(1)}%にあたります（当サイト算出）。出生数も2019年の1,639人から2025年は1,256人に減りました。
            </p>
            <p>
              婚姻件数は夫婦の住所地で数えるため、市外で出会って安城市に住む方も、安城市で出会って市外に住む方もいます。件数の増減は年齢構成や転入・転出の影響も受けるため、この統計だけで理由を断定することはできません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（23愛知県）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月19日確認）。増減率・順位・割合は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>安城市の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>安城市の未婚者（男性／女性）</th><th className={th}>安城市の未婚率（男性／女性）</th><th className={th}>愛知県（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.aM}／{c.aF}</td><td className={td}>{c.pM}／{c.pF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査では、安城市の未婚率は25〜49歳のすべての年代で、男女とも愛知県と全国の値を下回りました。差が大きいのは女性で、30〜34歳の未婚率は23.5%と、愛知県（29.9%）より6.4ポイント、全国（35.2%）より11.7ポイント低くなっています。一方、25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の{(men / women).toFixed(2)}倍です（当サイト算出）。同じ計算で愛知県は1.49倍、全国は1.29倍で、安城市は未婚の男性が女性より多い地域です。
            </p>
            <p>
              国勢調査は常住地で集計するため、市外に住んで安城市内の職場に通う未婚の方は、この表の人数に含まれません。都道府県別の男女差は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で比較しています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月19日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>BonBon Drageeは、IBJのページに公式サイトの記載がなく、料金はIBJの掲載額のみで集計しています。</li>
              <li>IBJ以外の連盟だけに加盟する市内の相談所の数は、公式情報では確認できませんでした。</li>
              <li>縁むすびプロジェクトの2026年の各回の応募者数・マッチング数と、2027年度の開催予定は、市の公式サイトで確認できませんでした。</li>
              <li>結婚新生活支援補助金の2026年度の申請件数と予算の残額は公表されていません。</li>
              <li>あいマリの会員のうち安城市に住んでいる方の人数は公表されていません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kariya/" className={pill}>刈谷市の婚活支援</Link>
            <Link href="/knowledge/okazaki/" className={pill}>岡崎市の婚活支援</Link>
            <Link href="/knowledge/tahara/" className={pill}>田原市の婚活支援</Link>
            <Link href="/knowledge/ichinomiya/" className={pill}>一宮市の婚活支援</Link>
            <Link href="/area/nagoya/" className={pill}>名古屋の結婚相談所一覧</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/knowledge/single-mother/" className={pill}>シングルマザーの婚活</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/handa/" className={pill}>半田市の婚活と相談所の料金</Link>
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

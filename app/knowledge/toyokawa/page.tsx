import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-19 確認）。
// ・市内の相談所3件：IBJ「愛知県豊川市のおすすめの結婚相談所一覧」（https://www.ibjapan.com/area/aichi/toyokawa/ 「相談所数 3 件」）と各相談所ページ（/area/aichi/<id>/）の料金プラン欄（全8プラン・税込・お見合い申込み件数/月）
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（兄弟ページ・/knowledge/cost/ と同じ定義）。1年の活動費（成婚料別）= 入会時初期費用 + 月会費×12。お見合い料・オプションは含まない
//   代表プラン：年齢・性別・属性の条件がないプランのうち1年総額が最も低いもの。元の行は ibj_plans_toyokawa.csv・ibj_shop_summary.csv、集計は scripts/agg.py
// ・豊橋市の7件（比較用）：IBJ「愛知県豊橋市のおすすめの結婚相談所一覧」（/area/aichi/toyohashi/ 「相談所数 7 件」）と各相談所ページ。O-RINAS の「20代男性プラン&女性スタンダードプラン」・Cheers の「国際結婚コース」は条件つきとして除外。
//   ウエディング豊橋は全プランが性別別のため男性・女性の両方で計算（中央値は男性で431,200円・女性で430,000円）。Cheers は「初期登録料」の別記があり、入会時初期費用に含まれるかは判別できない（含めない値で集計。含めても中央値は不変）
// ・Lino 8 Marry の公式料金（登録料33,000円＋入会金33,000円・月会費11,000円/16,000円・お見合い料無料・成婚料220,000円・月20名/40名・面談年6回/12回）：lino8marry.com/service-price（headless で取得）。Blue hour・ちまりあーじゅは公式サイトを確認できず IBJ の掲載額のみ
// ・IBJ 愛知県の会員データ（登録会員数9,575名・男性63.5%/女性36.5%・先月末時点）：同 豊川市ページ
// ・とよマリサポート窓口（対象：市内在住・在勤の20〜49歳の独身男女・登録無料・3か月以内の独身証明書・CQ婚活パーソナリティ診断・対面/オンライン/メール/電話・対面は毎月第2土曜 13時〜17時・1人30分程度・プリオビル・企画運営 株式会社CRIE）：豊川市「豊川市婚活サポート窓口『とよマリサポート窓口』を開設します！」（ページID 23809・2026年5月21日更新）
//   ページ上の期間表記は「令和8年4月～令和8年3月」だが、相談日の一覧（4月11日〜3月13日）と豊橋市「ハピクル」の「令和8年4月～令和9年3月」から令和8年度と判断
// ・個別結婚相談会（8月22日・10月24日・12月26日・2月27日・各回30分程度・9枠・無料・対象20〜49歳と親・異性の紹介なし・相談員 株式会社CRIE）：豊川市「1人で悩まないで！ 個別結婚相談会！」（ページID 12269・2026年2月24日更新）。ページID 12268（2025年6月2日更新）は対象を20〜45歳と記載
// ・とよマリマッチングイベント（7月19日・8月2日・イオンモール豊川3階 イオンホール・参加費無料・男性は市内在住/在勤・女性は県内在住/在勤・各回男女8名程度）：豊川市（ページID 12270・2026年5月21日更新）・CRIE「とよマリ♡マッチングイベント」
// ・平成29年度から結婚支援事業を開始・地域少子化対策重点推進交付金を活用：豊川市（ページID 12268）。民間団体の婚活イベント補助（1イベント上限3万円・年度2回まで）：同（ページID 12267・2025年1月30日更新）。とよかわ結婚支援メール：同（ページID 12271・2026年5月19日更新）
// ・結婚新生活支援事業：豊川市の「結婚支援」の一覧（6ページ）とよくある質問（ページID 15445）に掲載なし
// ・あいマリ（入会料・登録更新料・成婚料なし・会員数4,890名/マッチング数6,542組/成婚数65組 2026年11月30日時点・18歳〜概ね49歳・県内在住/在勤/在学等・年末年始休所12月29日〜1月3日）：ai-mari.pref.aichi.jp トップ・beginner・faq・年末年始のお知らせ
//   あいマリ出張登録会 豊川市（2027年1月9日・プリオ生涯学習センター講義室・無料）：同 イベント情報
// ・県のリーフレット第2弾・第3弾の県内自治体主催イベントに豊川市の掲載なし：愛知県「令和8年度愛知県結婚支援事業…」（2026年11月19日更新）
// ・婚姻件数・出生数・離婚件数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（23愛知県）
//   e-Stat statInfId 2019=000031981479 / 2020=000032118502 / 2021=000032235743 / 2022=000040101496 / 2023=000040207089 / 2024=000040320351 / 2025=000040503615（fileKind=1）。増減率・割合は当サイト算出（vital_rows.csv・scripts/vital.py）
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係「不詳」）で当サイト算出（census_rows.csv・census_calc.csv）
// ・民間22社の1年総額（成婚料込み）：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const IBJ_TOYOKAWA_URL = "https://www.ibjapan.com/area/aichi/toyokawa/";
const IBJ_TOYOHASHI_URL = "https://www.ibjapan.com/area/aichi/toyohashi/";
const ibj = (id: string) => `https://www.ibjapan.com/area/aichi/${id}/`;
const LINO_PRICE_URL = "https://lino8marry.com/service-price";
const CITY = "https://www.city.toyokawa.lg.jp/kurashi_tetsuzuki/kekkonshien";
const CITY_INDEX_URL = `${CITY}/index.html`;
const CITY_MADOGUCHI_URL = `${CITY}/23809.html`;
const CITY_SODANKAI_URL = `${CITY}/12269.html`;
const CITY_JIGYO_URL = `${CITY}/12268.html`;
const CITY_EVENT_URL = `${CITY}/12270.html`;
const CITY_HOJO_URL = `${CITY}/12267.html`;
const CITY_MAIL_URL = `${CITY}/12271.html`;
const HAPIKURU_URL = "https://www.city.toyohashi.lg.jp/34585.htm";
const PREF_KEKKON_URL = "https://www.pref.aichi.jp/soshiki/kosodate/kekkonshien.html";
const AIMARI_TOP_URL = "https://ai-mari.pref.aichi.jp/";
const AIMARI_BEGINNER_URL = "https://ai-mari.pref.aichi.jp/beginner";
const AIMARI_FAQ_URL = "https://ai-mari.pref.aichi.jp/faq";
const AIMARI_EVENT_URL = "https://ai-mari.pref.aichi.jp/event/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503615";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981479";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJの豊川市のページに掲載された3件の全プラン（2026-12-19・税込）。init は入会時初期費用、apply はお見合い申込みの上限（件/月）
const plans = [
  { shop: "Blue hour", id: "55671", area: "白鳥町近辺", plan: "ライトプラン", init: 78000, month: 7800, fee: 117000, apply: 100, rep: true },
  { shop: "Blue hour", id: "55671", area: "白鳥町近辺", plan: "スタンダードプラン", init: 117000, month: 11700, fee: 175500, apply: 200, rep: false },
  { shop: "Blue hour", id: "55671", area: "白鳥町近辺", plan: "プレミアムプラン", init: 134000, month: 15600, fee: 234000, apply: 100, rep: false },
  { shop: "ちまりあーじゅ", id: "48941", area: "久保町近辺", plan: "Piano plan", init: 80000, month: 8000, fee: 200000, apply: 20, rep: true },
  { shop: "ちまりあーじゅ", id: "48941", area: "久保町近辺", plan: "Mezzo forte plan", init: 80000, month: 11000, fee: 200000, apply: 50, rep: false },
  { shop: "ちまりあーじゅ", id: "48941", area: "久保町近辺", plan: "Forte plan", init: 80000, month: 15000, fee: 200000, apply: 100, rep: false },
  { shop: "Lino 8 Marry", id: "70211", area: "江島町（JR飯田線 江島駅から徒歩15分以上・駐車場あり）", plan: "スタンダードプラン（面談年6回）", init: 66000, month: 11000, fee: 220000, apply: 20, rep: true },
  { shop: "Lino 8 Marry", id: "70211", area: "江島町（JR飯田線 江島駅から徒歩15分以上・駐車場あり）", plan: "アクティブプラン（面談年12回）", init: 66000, month: 16000, fee: 220000, apply: 40, rep: false },
];

// 人口動態統計（確定数）中巻 総覧 第2表（23愛知県）
const trend = [
  { year: 2019, city: 877, birth: 1345, divorce: 308, aichi: 39933 },
  { year: 2020, city: 804, birth: 1466, divorce: 273, aichi: 35390 },
  { year: 2021, city: 747, birth: 1311, divorce: 268, aichi: 33509 },
  { year: 2022, city: 787, birth: 1286, divorce: 266, aichi: 33434 },
  { year: 2023, city: 788, birth: 1204, divorce: 262, aichi: 31759 },
  { year: 2024, city: 752, birth: 1160, divorce: 265, aichi: 32250 },
  { year: 2025, city: 727, birth: 1129, divorce: 228, aichi: 32321 },
];

// 令和2年国勢調査 第4-3表から算出（未婚者数は豊川市）
const census = [
  { age: "25〜29歳", uM: 3290, uF: 2343, cM: "69.5%", cF: "53.8%", aM: "72.2%", aF: "58.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 2322, uF: 1270, cM: "45.0%", cF: "27.2%", aM: "45.4%", aF: "29.9%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 1858, uF: 980, cM: "33.0%", cF: "18.6%", aM: "33.0%", aF: "19.4%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 1783, uF: 844, cM: "28.3%", cF: "14.2%", aM: "28.1%", aF: "16.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 1998, uF: 943, cM: "26.0%", cF: "13.1%", aM: "26.4%", aF: "14.5%", jM: "27.2%", jF: "17.6%" },
];

const COST_MEDIAN = 399200;

export const metadata: Metadata = {
  title: "豊川市で婚活する方へ｜市内の結婚相談所3件の1年総額は中央値376,000円、市の無料サポート窓口と相談会の日程",
  description:
    "豊川市の婚活支援を公式情報で整理しました。市の無料の「とよマリサポート窓口」と個別結婚相談会の今後の日程、あいマリの市内出張登録会（2027年1月9日）、IBJ掲載の市内の結婚相談所3件の1年総額（288,600〜418,000円）、婚姻件数と未婚率を掲載しています。",
  alternates: { canonical: "/knowledge/toyokawa/" },
};

const faqs = [
  {
    q: "豊川市が行っている婚活支援には何がありますか？",
    a: "2026年12月19日に豊川市の公式サイトで確認した令和8年度の事業は、登録制で相談員が伴走する「とよマリサポート窓口」（登録無料・市内在住または在勤の20〜49歳の独身の方）、異性の紹介を行わない「個別結婚相談会」（無料・本人または親）、セミナーと交流をセットにした「とよマリマッチングイベント」（参加費無料・2026年は7月19日と8月2日に開催済み）、民間団体が開く婚活イベントへの補助（1イベント上限3万円）です。市の担当は子ども健康部 子育て支援課です。",
  },
  {
    q: "とよマリサポート窓口の対面相談は次にいつありますか？",
    a: "対面相談は毎月第2土曜日の13時〜17時（1人30分程度）で、2026年12月19日以降の日程は2027年1月9日・2月13日・3月13日です。会場はプリオビル（豊川市諏訪3-133）の5階または4階で、日によって異なります。オンライン・メール・電話の相談は日程に関係なく受け付けていますが、利用には対面での面談と登録が必要です。登録には3か月以内に発行された独身証明書が必要です。",
  },
  {
    q: "豊川市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの豊川市のページに掲載されている3件について、条件のないプランのうち最も低いものの1年総額（入会時初期費用＋月会費12か月分＋成婚料）は、Blue hourが288,600円、ちまりあーじゅが376,000円、Lino 8 Marryが418,000円で、中央値は376,000円です（当サイト算出・税込）。当サイトが調べた全国22社の中央値399,200円を下回るのは3件中2件です。お見合い料・オプションは含みません。",
  },
  {
    q: "あいマリ（あいち結婚サポートセンター）は豊川市で登録できますか？",
    a: "あいマリはオンライン型のセンターですが、入会面談（本人確認）を行う出張登録会が2027年1月9日（土）に豊川市プリオ生涯学習センター講義室（豊川市諏訪3丁目300番地 プリオ4階）で予定されています（参加無料）。入会申込みを済ませたうえで、マイページの「面談予約」から申し込む形式です。入会料・登録更新料・成婚料はかかりません。",
  },
  {
    q: "豊川市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査では、豊川市の25〜39歳の未婚者は男性7,470人、女性4,593人で、男性が女性の約1.63倍です（当サイト算出）。同じ計算で愛知県は1.49倍、全国は1.29倍です。市のマッチングイベントは女性の参加条件を愛知県内在住・在勤としており、市外の女性も参加できます。",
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
  headline: "豊川市で婚活する方へ：市内の結婚相談所3件の料金、とよマリサポート窓口と個別結婚相談会、あいマリ、婚姻件数と未婚率",
  description:
    "IBJに掲載された豊川市内の結婚相談所3件の全プランの料金、市の結婚支援事業（とよマリサポート窓口・個別結婚相談会・マッチングイベント）、あいマリの市内出張登録会、人口動態統計の婚姻件数、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-19",
  dateModified: "2026-12-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/toyokawa/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "豊川市の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/toyokawa/" },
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

export default function KnowledgeToyokawa() {
  const reps = plans.filter((p) => p.rep);
  const w = reps.map(withFee);
  const wMin = Math.min(...w);
  const wMax = Math.max(...w);
  const wMed = median(w);
  const under = w.filter((t) => t < COST_MEDIAN).length;
  const allW = plans.map(withFee);
  const first = trend[0];
  const last = trend[trend.length - 1];
  const y2023 = trend[4];
  const men = census.slice(0, 3).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(0, 3).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "豊川市の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          豊川市で婚活する方へ：市内の結婚相談所3件の料金、とよマリサポート窓口と個別結婚相談会、あいマリ、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月30日（個別結婚相談会の終了した回の表記を更新）。前回更新: 2026年12月19日（相談所の料金、市と県の事業は同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />豊川市には市の無料の婚活相談があり、市内のIBJ加盟の相談所3件の1年総額は中央値376,000円です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>豊川市は令和8年度、登録制で相談員が伴走する<strong>「とよマリサポート窓口」（登録無料）</strong>を開いています。今後の対面相談日は<strong>2027年1月9日・2月13日・3月13日</strong>で、異性の紹介を行わない<strong>個別結婚相談会</strong>の次回は2027年2月27日です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの豊川市のページには<strong>3件</strong>の相談所が掲載されています。条件のないプランで最も低いものの1年総額（入会時初期費用＋月会費12か月分＋成婚料）は<strong>{yen(wMin)}〜{yen(wMax)}（中央値{yen(wMed)}）</strong>で、全国22社の中央値399,200円を下回るのは3件中{under}件です。隣の豊橋市の7件の中央値は約43万円でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の<strong>あいマリ（入会料・成婚料なし）</strong>は、2027年1月9日に豊川市のプリオで出張登録会を予定しています。2026年12月19日時点で、あいマリの公式サイトにシステム停止の告知はありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の豊川市の婚姻件数は<strong>{num(last.city)}件</strong>で、2019年から{Math.abs(Number(pct(first.city, last.city)))}%減りました。25〜39歳の未婚者は男性が女性の約{(men / women).toFixed(2)}倍です（当サイト算出）。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>豊川市在住の方が使える婚活の場と費用（2026年12月19日時点）</h2>
          <div className={body}>
            <p>市・県の事業と市内の民間の相談所を、費用・対象・今後の日程の項目でそろえて当サイトが整理しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場</th><th className={th}>費用</th><th className={th}>対象</th><th className={th}>内容</th><th className={th}>今後の日程・状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>とよマリサポート窓口<br />（豊川市）</td><td className={td}>登録無料</td><td className={td}>市内在住・在勤の20〜49歳の独身の方</td><td className={td}>婚活診断をもとに相談員が助言。イベント後の相談や交際の進め方の相談も対象</td><td className={td}>対面は2027年1月9日・2月13日・3月13日。オンライン・メール・電話は随時</td></tr>
                  <tr className={tr}><td className={td}>個別結婚相談会<br />（豊川市）</td><td className={td}>無料</td><td className={td}>市内在住・在勤の20〜49歳の独身の方、またはその親</td><td className={td}>1回30分程度の相談（異性の紹介は行わない）</td><td className={td}>次回は2027年2月27日（2026年12月26日の回は終了）。先着順</td></tr>
                  <tr className={tr}><td className={td}>とよマリマッチングイベント<br />（豊川市）</td><td className={td}>無料</td><td className={td}>男性：市内在住・在勤／女性：県内在住・在勤（20〜49歳）</td><td className={td}>婚活セミナーと交流（1対1トーク・マッチング）</td><td className={td}>2026年は7月19日・8月2日に開催済み。次回の告知は未掲載</td></tr>
                  <tr className={tr}><td className={td}>あいマリ<br />（愛知県）</td><td className={td}>入会料・登録更新料・成婚料なし</td><td className={td}>18歳〜概ね49歳の独身の方で、県内在住・在勤・在学など</td><td className={td}>AIによる紹介と会員の検索、相談員のオンライン相談</td><td className={td}>豊川市での出張登録会 2027年1月9日。停止の告知なし</td></tr>
                  <tr className={tr}><td className={td}>市内の結婚相談所<br />（IBJ掲載の3件）</td><td className={td}>1年総額 {yen(wMin)}〜{yen(wMax)}（成婚料込み）</td><td className={td}>各相談所の入会資格による</td><td className={td}>担当者の支援を受けてIBJの会員とお見合い</td><td className={td}>3件とも掲載中</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={CITY_MADOGUCHI_URL} {...ext}>豊川市「とよマリサポート窓口」（2026年5月21日更新）</a>・<a href={CITY_SODANKAI_URL} {...ext}>同「個別結婚相談会」（2026年2月24日更新）</a>・<a href={CITY_EVENT_URL} {...ext}>同「とよマリマッチングイベント」（2026年5月21日更新）</a>・<a href={AIMARI_EVENT_URL} {...ext}>あいち結婚サポートセンター「イベント情報」</a>・<a href={IBJ_TOYOKAWA_URL} {...ext}>IBJ「愛知県豊川市のおすすめの結婚相談所一覧」</a>（いずれも2026年12月19日確認）。1年総額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>豊川市内の結婚相談所3件の全プラン（当サイト集計）</h2>
          <div className={body}>
            <p>
              IBJの公式サイトの豊川市のページに掲載された3件について、各相談所のページにあるすべての料金プラン（8プラン）を当サイトで転記し、1年総額を計算しました。1年総額は入会時初期費用・月会費12か月分・成婚料の合計で、1年以内に成婚して退会した場合の目安です。お見合い料・オプションは含みません。「申込み上限」は、IBJのページに記載された1か月にお見合いを申し込める件数です。太字は各相談所の代表プラン（条件のないプランのうち1年総額が最も低いもの）で、並びはサービスの評価ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・所在地</th><th className={th}>プラン</th><th className={th}>入会時初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>申込み上限</th><th className={th}>1年の活動費（成婚料別）</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {plans.map((p) => (
                    <tr key={p.id + p.plan} className={tr}>
                      <td className={td}><a href={ibj(p.id)} {...ext}>{p.shop}</a><br /><span className="text-xs text-[#2C2C2C]/55">{p.area}</span></td>
                      <td className={`${td} ${p.rep ? "font-medium" : ""}`}>{p.plan}</td>
                      <td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={td}>{p.apply}件/月</td><td className={td}>{yen(yearly(p))}</td>
                      <td className={`${td} ${p.rep ? "font-medium" : ""}`}>{yen(withFee(p))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              8プランの1年総額は{yen(Math.min(...allW))}〜{yen(Math.max(...allW))}です。3件とも月会費の異なるプランを用意しており、月会費が上がるほど申込み上限や面談回数が増える構成です。ちまりあーじゅは3プランとも入会時初期費用80,000円・成婚料200,000円で、月会費8,000円〜15,000円のみが異なります。Lino 8 Marryは2プランとも初期費用66,000円・成婚料220,000円で、月20件・面談年6回のスタンダードと、月40件・面談年12回のアクティブの違いです。Blue hourは成婚料が117,000円〜234,000円とプランごとに異なり、ライトプランの成婚料117,000円は3件の中で最も低い金額です。
            </p>
            <p>
              Lino 8 Marryは公式サイトの料金ページでも、登録料33,000円と入会金33,000円（合計66,000円）、月会費11,000円／16,000円、お見合い料無料、成婚料220,000円と記載されており、IBJの掲載額と一致しました。Blue hourのIBJのページには「オープン記念キャンペーン中」と記載されており、キャンペーンの内容は問い合わせとなっています。所在地は、Lino 8 Marryが番地まで公開しているほかは町名までの記載で、Blue hourとちまりあーじゅは出張面談とオンライン面談に対応しています。
            </p>
            <p>
              当サイトが公式料金を確認した<Link href="/knowledge/cost/" className="underline">全国22社の1年総額（成婚料込み）は中央値{yen(COST_MEDIAN)}（125,400円〜807,400円）</Link>です。豊川市内3件の代表プランの中央値{yen(wMed)}はこれを{yen(COST_MEDIAN - wMed)}下回ります。比較のため、IBJの豊橋市のページに掲載された7件を同じ方法で集計すると、1年総額は303,600円〜583,000円、中央値は約43万円（性別で料金が異なる1件を男性・女性どちらで数えるかにより431,200円または430,000円）でした。
            </p>
            <p>
              IBJの同じページによると、IBJの愛知県の登録会員は9,575名で、男女比は男性63.5%・女性36.5%です（先月末時点）。IBJの相談所ページには「掲載している料金情報は最新ではない可能性があります」と記載されているため、入会前の無料相談で初期費用の内訳とキャンペーンの適用条件を書面で確認するのが確実です。
            </p>
            <p className={note}>出典：<a href={IBJ_TOYOKAWA_URL} {...ext}>IBJ「愛知県豊川市のおすすめの結婚相談所一覧」</a>と各相談所ページ、<a href={IBJ_TOYOHASHI_URL} {...ext}>IBJ「愛知県豊橋市のおすすめの結婚相談所一覧」</a>と各相談所ページ、<a href={LINO_PRICE_URL} {...ext}>Lino 8 Marry「サービス・料金」</a>（いずれも2026年12月19日確認・税込）。集計はIBJ加盟店に限ったもので、他の連盟だけに加盟する市内の相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>豊川市の結婚支援事業（令和8年度）</h2>
          <div className={body}>
            <p>
              豊川市は平成29年度から結婚支援事業を行っており、国の地域少子化対策重点推進交付金を活用しています。令和8年度からは、セミナー・婚活イベントの愛称を「とよマリ マッチング」、婚活サポート窓口の愛称を「とよマリ サポート窓口」としています。窓口・相談会・イベントの企画運営は株式会社CRIEが担当し、市の担当は子ども健康部 子育て支援課 子育て支援係（0533-95-0250）です。
            </p>
            <p>
              <strong>とよマリサポート窓口</strong>は、登録した方が「CQ婚活パーソナリティ診断」を受け、その結果をもとに専門の相談員が婚活の助言、イベント参加後の相談、カップル成立後の進め方の相談などに対応する事業です。対面相談の会場はプリオ市民相談室（プリオビル5階）または、とよかわボランティア・市民活動センターのプリオ会議室1（同4階）で、相談方法は対面・オンライン（Zoom）・メール・電話の4通りから1つを選びます。登録には3か月以内に発行された独身証明書が必要で、本籍が豊川市の方は市民課のほか、土日・祝日もプリオ窓口センターで申請できます。本籍が市外の方は平日の開庁時間の申請に限られます。予約はWEBフォーム、または結婚支援イベント事務局（080-4222-2727・平日10時〜17時）で受け付けています。
            </p>
            <p>
              <strong>個別結婚相談会</strong>は、婚活の始め方や、子どもの結婚について悩む親の相談を受ける無料の相談会です。各日10時30分から16時20分開始の回まで9回の枠があり、対面（プリオ市民相談室）・電話・オンラインから選べます。参加には「とよかわ結婚支援メール」への登録が必要で、市の結婚支援イベントや相談会の情報は同メール（とよかわ安心メールの「結婚支援」項目）で配信されます。
            </p>
            <p>
              <strong>とよマリマッチングイベント</strong>は、婚活セミナーと交流をセットにした催しで、2026年は7月19日（概ね30代後半〜40代後半）と8月2日（概ね20代前半〜30代前半）にイオンモール豊川3階のイオンホールで開かれました。定員は各回男女8名程度、参加費は無料で、応募多数の場合は市内在住・在勤の方を優先して抽選するとされています。12月19日時点で、市の結婚支援の一覧に次回の開催の案内は掲載されていません。
            </p>
            <p>
              このほか、市内の団体・個人が市内で開く婚活イベントには、1イベントにつき上限3万円（同一年度2回まで）の補助制度があります。過半数の参加者が市内在住・在勤であることなどが条件です。
            </p>
            <p>
              東三河の5市（豊橋市・豊川市・蒲郡市・新城市・田原市）は連携プロジェクト「ハピクル」で、各市の事業を相互に紹介しています。愛知県が公表している県内自治体主催の婚活イベントの一覧（2026年度第2弾・第3弾のリーフレット）には、豊川市のイベントは掲載されていませんでした。東三河のほかの市の事業は<Link href="/knowledge/tahara/" className="underline">田原市の婚活支援</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={CITY_INDEX_URL} {...ext}>豊川市「結婚支援」</a>・<a href={CITY_JIGYO_URL} {...ext}>「結婚支援事業を行います！」（2025年6月2日更新）</a>・<a href={CITY_MADOGUCHI_URL} {...ext}>「とよマリサポート窓口」</a>・<a href={CITY_SODANKAI_URL} {...ext}>「個別結婚相談会」</a>・<a href={CITY_EVENT_URL} {...ext}>「とよマリマッチングイベント」</a>・<a href={CITY_HOJO_URL} {...ext}>「民間団体等が開催する結婚支援イベントへの補助」（2025年1月30日更新）</a>・<a href={CITY_MAIL_URL} {...ext}>「とよかわ結婚支援メール」（2026年5月19日更新）</a>・<a href={HAPIKURU_URL} {...ext}>豊橋市「ハピクル」</a>・<a href={PREF_KEKKON_URL} {...ext}>愛知県「令和8年度愛知県結婚支援事業…」（2026年11月19日更新）</a>（いずれも2026年12月19日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>あいマリ（あいち結婚サポートセンター）の豊川市での出張登録会</h2>
          <div className={body}>
            <p>
              あいマリは、愛知県が開設したオンライン型の結婚支援センターです。入会料・登録更新料・成婚料はかからず、通信料やお見合い・デートの飲食代は本人の負担です。対象は、結婚に向けて自ら努力する意思のある18歳から概ね49歳までの独身の方で、県内在住・在勤・在学の方、または今後愛知県に移住する意思のある方です。公表されている会員数は4,890名、マッチング数（累計）は6,542組、成婚数（累計）は65組です（2026年11月30日時点）。
            </p>
            <p>
              入会面談（本人確認）を行う出張登録会は、2027年1月9日（土）に豊川市プリオ生涯学習センター講義室（豊川市諏訪3丁目300番地 プリオ4階）で予定されています。参加は無料で、顔写真付きの身分証明書が必要です。入会申込みを済ませたあと、マイページの「面談予約」から日時を選ぶ形式で、男性と女性で時間帯が分かれています。同じ1月9日は、とよマリサポート窓口の対面相談日でもあります。
            </p>
            <p>
              2026年12月は、愛知県以外の県の結婚支援システムで停止が続いています。あいマリについては、12月19日時点で公式サイトのお知らせに停止の告知はなく、最新のお知らせは12月17日のイベント情報の更新でした。年末年始は2026年12月29日から2027年1月3日まで休所し、ウェブサイトとマッチングシステムは原則24時間365日利用できると案内されています。
            </p>
            <p className={note}>出典：<a href={AIMARI_TOP_URL} {...ext}>あいち結婚サポートセンター トップページ</a>・<a href={AIMARI_BEGINNER_URL} {...ext}>「初めての方へ」</a>・<a href={AIMARI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={AIMARI_EVENT_URL} {...ext}>「イベント情報」（あいマリ出張登録会 豊川市開催情報）</a>（いずれも2026年12月19日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>豊川市の婚姻件数：2025年は727件、東三河5市の約3割</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>豊川市 婚姻件数</th><th className={th}>豊川市 離婚件数</th><th className={th}>豊川市 出生数</th><th className={th}>愛知県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.birth)}人</td><td className={td}>{num(t.aichi)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              豊川市の婚姻件数は、2019年の{num(first.city)}件から2025年の{num(last.city)}件へ{Math.abs(Number(pct(first.city, last.city)))}%減りました。同じ期間の愛知県全体は{Math.abs(Number(pct(first.aichi, last.aichi)))}%減で、豊川市の減り方は県全体よりやや小さくなっています。一方、2023年から2025年にかけて愛知県全体は{pct(y2023.aichi, last.aichi)}%増えたのに対し、豊川市は{num(y2023.city)}件から{num(last.city)}件へ{Math.abs(Number(pct(y2023.city, last.city)))}%減りました（いずれも当サイト算出）。
            </p>
            <p>
              2025年の東三河5市の婚姻件数は、豊橋市1,285件、豊川市727件、蒲郡市237件、田原市144件、新城市71件の合計2,464件で、豊川市は約29.5%を占めます。婚姻件数は住所地で数える統計のため、市外の相談所や催しで出会った方も含まれ、件数の多さが市内での出会いやすさを直接示すものではありません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（23愛知県）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月19日確認）。増減率・割合は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>豊川市の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>豊川市の未婚者（男性／女性）</th><th className={th}>豊川市の未婚率（男性／女性）</th><th className={th}>愛知県（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.cM}／{c.cF}</td><td className={td}>{c.aM}／{c.aF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査では、豊川市の女性の未婚率は25〜49歳のすべての年代で愛知県・全国を下回り、25〜29歳では53.8%（愛知県58.4%・全国62.4%）でした。男性は30歳以上で愛知県とほぼ同じ水準です。25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の約{(men / women).toFixed(2)}倍です（当サイト算出）。同じ計算で愛知県は1.49倍、全国は1.29倍で、豊川市は未婚の男性が相対的に多い地域です。
            </p>
            <p>
              市のマッチングイベントは、男性を市内在住・在勤、女性を愛知県内在住・在勤としており、女性は市外の方も参加できます。国勢調査は住んでいる場所で数えるため、市外に通勤している方の出会いの範囲とは一致しません。全国の傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月19日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>豊川市の結婚新生活支援事業（新婚世帯の住居費・引越費用の補助）は、市の「結婚支援」の一覧に掲載された6ページと、住宅購入の補助に関するよくある質問のページでは確認できませんでした。</li>
              <li>Blue hourとちまりあーじゅの公式サイトは当サイトでは確認できず、料金はIBJの掲載額のみで集計しています。Blue hourのオープン記念キャンペーンの内容も確認できませんでした。</li>
              <li>個別結婚相談会の対象年齢は、相談会のページ（2026年2月24日更新）では20〜49歳、事業概要のページ（2025年6月2日更新）では20〜45歳と記載が異なります。申込み時に事務局へご確認ください。</li>
              <li>とよマリサポート窓口の登録者数・相談件数、マッチングイベントの成立数、令和9年度以降の事業の継続は公表されていません。</li>
              <li>IBJ以外の連盟だけに加盟する市内の相談所の数は、公式情報では確認できませんでした。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/tahara/" className={pill}>田原市の婚活支援</Link>
            <Link href="/knowledge/okazaki/" className={pill}>岡崎市の婚活支援</Link>
            <Link href="/knowledge/kariya/" className={pill}>刈谷市の結婚相談所と婚活支援</Link>
            <Link href="/knowledge/ichinomiya/" className={pill}>一宮市の婚活支援（いち婚・あいマリ）</Link>
            <Link href="/area/nagoya/" className={pill}>名古屋・愛知の結婚相談所</Link>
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

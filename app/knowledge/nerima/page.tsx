import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-19 確認）。
// ・区内の相談所15件：IBJ「東京都練馬区のおすすめ結婚相談所一覧」（https://www.ibjapan.com/area/tokyo/nerima/ 「相談所数 15 件」）と各相談所ページ（/area/tokyo/<id>/）の料金プラン欄（全37プラン・税込）
//   IBJの「入会時初期費用」は入会金・登録料などの合計額。1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（兄弟ページ・/knowledge/cost/ と同じ定義）。1年の活動費（成婚料別）= 入会時初期費用 + 月会費×12（当サイト算出。お見合い料・オプションは含まない）
//   代表プラン：年齢・属性・期間限定・SNS掲載協力などの条件がないプランのうち1年の活動費（成婚料別）が最も低いもの（並びは1年総額の順）。全プランが年齢・属性別の相談所は30代が入れるプラン（珊瑚礁はスタンダード=30〜39歳、良縁みなみ会は20代・30代コース）
//   元の行は ibj_plans.csv（全プラン）・ibj_shop_summary.csv（代表プラン）。集計は scripts/agg.py
// ・公式料金との照合：firstpath.jp（マイペース婚活プラン 月4,980円・入会金29,800円・成婚料49,800円 ほか）・konkatsu-enmusubi-lab.com/plan（プランの対象年齢と料金）・sakura-mariage.jp/price・hiromi-polaris.com/yourpolaris/service/（活動サポート費110,000円＋婚活開始コンサル・サポート費55,000円、IBJの初期費用181,500円と16,500円の差）。noam-marriage.com は名前解決できず未照合
// ・民間24社の1年総額（成婚料込み）：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）
// ・練馬区「結婚・離婚」（ページ番号372-099-286、更新日2014年7月14日）：婚姻届・年金・引越しの手続きのみ
// ・令和8年度 地域少子化対策重点推進交付金の練馬区実施事業は「ねりま子育て応援アプリの運用」：東京都福祉局「令和8年度 区市町村実施事業」（2026年12月15日更新）
// ・TOKYO八結び イベントカレンダーで会場が練馬区の催しは、共栄商店会の盆踊り大会（橋戸新田公園、7月24・25日）と上泉えびす通り商店会の納涼盆踊り大会（大泉つつじ公園、7月25・26日）の2件：TOKYOふたりSTORY /hachimusubicalendar/
// ・TOKYO縁結び（累計入会申込数 約43,000人・令和8年12月15日時点、入会条件、登録料11,000円・活動開始の翌月1日から2年間）：TOKYOふたりSTORY「AIマッチングシステム」。月会費・お見合い料・成婚料なし・実店舗なし：同「よくあるご質問」
// ・お試し結婚相談（令和8年6月8日〜令和9年3月31日・無料・TOKYO縁結び会員・一人1回・全888人・毎月111名先着順・A/Bコース）：同「お試し結婚相談」
// ・独身証明書の問合せ先（戸籍住民課 戸籍第一係 本庁舎2階 03-5984-4530／戸籍第二係 石神井庁舎2階 03-3995-1105）：練馬区「その他の証明」（2019年4月1日更新）
// ・婚姻件数・出生数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（13東京都）
//   e-Stat statInfId 2019=000031981469 / 2020=000032118492 / 2021=000032235733 / 2022=000040101486 / 2023=000040207079 / 2024=000040320341 / 2025=000040503605（fileKind=1）
//   増減率・23区中の順位・都区部に占める割合は当サイト算出（vital_rows.csv・scripts/vital.py）
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係「不詳」）で当サイト算出（census_rows.csv・census_calc.csv）

const IBJ_NERIMA_URL = "https://www.ibjapan.com/area/tokyo/nerima/";
const ibj = (id: string) => `https://www.ibjapan.com/area/tokyo/${id}/`;
const NERIMA = "https://www.city.nerima.tokyo.jp";
const NERIMA_KEKKON_URL = `${NERIMA}/kurashi/bamen/kekkon.html`;
const NERIMA_SHOMEI_URL = `${NERIMA}/kurashi/koseki/shomei/other.html`;
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const FS_TOP_URL = `${FS}/`;
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const CALENDAR_URL = `${FS}/hachimusubicalendar/`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503605";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981469";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJの練馬区のページに掲載された15件の代表プラン（2026-12-19・税込・1年総額の低い順）。init は入会時初期費用（入会金・登録料などの合計）
const agencies = [
  { name: "結婚相談所 First Path -ファーストパス-", id: "69421", access: "春日町近辺", plan: "マイペース婚活プラン", init: 29800, month: 4980, fee: 49800 },
  { name: "NOAM", id: "39541", access: "桜台近辺", plan: "ライトプラン", init: 44000, month: 9900, fee: 220000 },
  { name: "婚活＆結びラボ 珊瑚礁", id: "02555", access: "栄町近辺", plan: "スタンダードプラン（30〜39歳）", init: 59800, month: 10800, fee: 208000 },
  { name: "ブライダルサロン 雅殿", id: "16032", access: "中村橋駅 徒歩2分", plan: "ライトプラン", init: 66000, month: 11000, fee: 220000 },
  { name: "toiro", id: "60248", access: "東大泉近辺", plan: "toiroプラン", init: 77000, month: 11000, fee: 220000 },
  { name: "ア・ドゥ・クール結婚相談所", id: "86473", access: "高野台近辺", plan: "カジュアルプラン", init: 77000, month: 11000, fee: 220000 },
  { name: "with marry", id: "62912", access: "桜台駅 徒歩6分", plan: "with Lightコース", init: 44000, month: 14300, fee: 220000 },
  { name: "みらい縁 Future Promise", id: "35597", access: "豊島園駅 徒歩8分", plan: "スタンダードコース", init: 66000, month: 13500, fee: 220000 },
  { name: "ブライダルオフィス W5", id: "13670", access: "桜台近辺", plan: "スタンダードプラン（お見合い料1回2,200円）", init: 110000, month: 13200, fee: 220000 },
  { name: "10pigeons", id: "38560", access: "練馬駅 徒歩2分", plan: "10pigeonsコース", init: 77000, month: 16500, fee: 220000 },
  { name: "さくらマリアージュ東京", id: "97604", access: "練馬駅 徒歩1分", plan: "さくらプラン", init: 88000, month: 16500, fee: 242000 },
  { name: "Will Anniversary", id: "58508", access: "田柄近辺", plan: "アニバーサリープラン", init: 143000, month: 16500, fee: 220000 },
  { name: "AISWAY", id: "07348", access: "谷原近辺", plan: "AISWAYベーシック", init: 121000, month: 16500, fee: 253000 },
  { name: "良縁みなみ会", id: "06827", access: "小竹向原駅 徒歩7分", plan: "20代・30代コース（お見合い代5,500円）", init: 165000, month: 11000, fee: 330000 },
  { name: "Your Polaris 結婚相談所", id: "52334", access: "北町近辺", plan: "ベーシックコース", init: 181500, month: 16500, fee: 330000 },
];

// 同じ15件のうち、年齢・属性・期間などの条件がつくプラン（IBJ掲載額）
const condPlans = [
  { name: "10pigeons", plan: "ポジティブコース（SNS掲載への協力などが条件）", init: 77000, month: 5500, fee: 220000 },
  { name: "婚活＆結びラボ 珊瑚礁", plan: "ライトプラン（ひとり親または29歳まで）", init: 55000, month: 9800, fee: 198000 },
  { name: "toiro", plan: "オープンキャンペーンプラン（期間限定）", init: 55000, month: 11000, fee: 220000 },
  { name: "with marry", plan: "U-30コース", init: 44000, month: 12100, fee: 198000 },
  { name: "みらい縁 Future Promise", plan: "シングルパパ・ママ対象のコース", init: 60000, month: 12500, fee: 220000 },
  { name: "さくらマリアージュ東京", plan: "U29プラン", init: 66000, month: 13200, fee: 220000 },
  { name: "AISWAY", plan: "20代限定コース", init: 88000, month: 16500, fee: 187000 },
  { name: "Your Polaris 結婚相談所", plan: "UNDER29コース", init: 178200, month: 13200, fee: 220000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（13東京都）
const trend = [
  { year: 2019, ward: 4225, birth: 5536, kubu: 67298, tokyo: 86059 },
  { year: 2020, ward: 3603, birth: 5406, kubu: 57796, tokyo: 73931 },
  { year: 2021, ward: 3486, birth: 5236, kubu: 54381, tokyo: 69813 },
  { year: 2022, ward: 3576, birth: 5104, kubu: 59211, tokyo: 75179 },
  { year: 2023, ward: 3436, birth: 4880, kubu: 56920, tokyo: 71774 },
  { year: 2024, ward: 3631, birth: 4726, kubu: 61219, tokyo: 76441 },
  { year: 2025, ward: 3923, birth: 4844, kubu: 63920, tokyo: 79510 },
];

// 令和2年国勢調査 第4-3表から算出（未婚者数は練馬区）
const census = [
  { age: "25〜29歳", uM: 14432, uF: 16160, wM: "76.5%", wF: "71.5%", kM: "77.0%", kF: "69.5%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 9464, uF: 9477, wM: "47.0%", wF: "42.1%", kM: "48.7%", kF: "40.9%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 7084, uF: 6249, wM: "31.8%", wF: "26.5%", kM: "34.0%", kF: "27.6%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 6167, uF: 5067, wM: "26.0%", wF: "20.7%", kM: "28.3%", kF: "23.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 6896, uF: 5344, wM: "26.0%", wF: "19.1%", kM: "27.5%", kF: "22.5%", jM: "27.2%", jF: "17.6%" },
];

const COST_MEDIAN = 399200;

export const metadata: Metadata = {
  title: "練馬区の結婚相談所｜IBJ加盟15件の1年総額は中央値448,000円、都のTOKYO縁結びとの費用比較",
  description:
    "練馬区の結婚相談所を探す方向けに、IBJに掲載された区内15件の料金を集計しました（成婚料込みの1年総額は139,360〜709,500円・中央値448,000円）。区の結婚支援事業の有無、TOKYO縁結び（2年11,000円）、婚姻件数と未婚率も公式情報で整理しています。",
  alternates: { canonical: "/knowledge/nerima/" },
};

const faqs = [
  {
    q: "練馬区内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの練馬区のページに掲載されている15件について、入会時初期費用・月会費12か月分・成婚料を合計した1年総額は139,360円〜709,500円、中央値は448,000円です（当サイト算出・税込）。成婚料を除いた1年の活動費は中央値228,000円で、成婚料は15件中9件が220,000円です。お見合い料やオプションは含まないため、入会前に各相談所で最新の料金をご確認ください。",
  },
  {
    q: "練馬区で最も費用を抑えられる相談所はどこですか？",
    a: "IBJの掲載額で1年総額が最も低いのは、First Pathのマイペース婚活プラン（入会金29,800円・月会費4,980円・成婚料49,800円）で、1年総額は139,360円（成婚料を除く活動費は89,560円）です（公式サイトの金額と一致）。このプランは連絡や報告を最低限にし、ご自身でお相手を検索・申込みする形式です。担当者の伴走を受けるプランは同じ相談所で月会費9,800円です。",
  },
  {
    q: "練馬区が行っている婚活支援はありますか？",
    a: "2026年12月19日に当サイトが確認した範囲では、練馬区の公式サイトに、区が主催する婚活イベントや結婚相談の案内は見当たりませんでした。区の「結婚・離婚」のページは婚姻届や年金の手続きの案内です。東京都が公表している令和8年度の地域少子化対策重点推進交付金の練馬区の実施事業も、「ねりま子育て応援アプリの運用」です。区民が使える公的な婚活支援は、東京都のTOKYO縁結びとお試し結婚相談が中心です。",
  },
  {
    q: "TOKYO縁結びは練馬区民でも使えますか？",
    a: "使えます。入会条件は結婚を希望する18歳以上の独身の方で、都内在住・在勤・在学の方です。登録料11,000円（税込）で活動開始の翌月1日から2年間利用でき、月会費・お見合い料・成婚料はかかりません。独身証明書は本籍地の区市町村で取得します。本籍が練馬区の方は、区の戸籍住民課（本庁舎2階・石神井庁舎2階）が窓口です。",
  },
  {
    q: "練馬区は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査では、練馬区の25〜39歳の未婚者は男性30,980人、女性31,886人で、女性がやや多くなっています（男性は女性の0.97倍・当サイト算出）。同じ計算で特別区部は1.08倍、東京都は1.11倍、全国は1.29倍で、男性が多い地域が一般的です。",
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
  headline: "練馬区の結婚相談所：IBJに掲載された区内15件の料金の集計、区と東京都の婚活支援、婚姻件数と未婚率",
  description:
    "IBJに掲載された練馬区内の結婚相談所15件の料金と所在地、区の結婚支援事業の有無、東京都のTOKYO縁結びとお試し結婚相談、人口動態統計の婚姻件数、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-19",
  dateModified: "2026-12-19",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/nerima/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "練馬区の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/nerima/" },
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

export default function KnowledgeNerima() {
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
  const y2023 = trend[4];
  const men = census.slice(0, 3).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(0, 3).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "練馬区の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          練馬区の結婚相談所：IBJ加盟の区内15件の1年総額は中央値448,000円、区と東京都の婚活支援、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月19日（相談所の料金、区と東京都の制度は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />練馬区内のIBJ加盟の相談所は15件で、1年で成婚した場合の総額の中央値は448,000円でした
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの練馬区のページには<strong>15件</strong>の相談所が掲載されています。1年で成婚した場合の総額（入会時初期費用＋月会費12か月分＋成婚料）は<strong>{yen(wMin)}〜{yen(wMax)}（中央値{yen(wMed)}）</strong>です。成婚料を除いた1年の活動費は中央値{yen(yMed)}で、成婚料は15件中{fee220}件が220,000円です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが調べた全国24社の1年総額の中央値399,200円を下回るのは<strong>15件中{under}件</strong>です。最も低い{yen(wMin)}は、自分でお相手を検索して申し込む形式のプランです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>練馬区が主催する婚活イベントや結婚相談は、区の公式サイトで確認できませんでした。公的な支援は、東京都の<strong>TOKYO縁結び（登録料11,000円で2年間）</strong>と、会員が無料で相談所を体験できる<strong>お試し結婚相談（2027年3月31日まで）</strong>が中心です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の練馬区の婚姻件数は<strong>{num(last.ward)}件</strong>で23区中3番目に多く、2023年から{pct(y2023.ward, last.ward)}%増えました。25〜39歳の未婚者は女性が男性をわずかに上回ります。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>練馬区在住の方が使える婚活の場と費用</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場</th><th className={th}>費用</th><th className={th}>出会い方</th><th className={th}>2026年12月19日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>区内の結婚相談所<br />（IBJ掲載の15件）</td><td className={td}>1年総額 {yen(wMin)}〜{yen(wMax)}（成婚料込み）</td><td className={td}>担当者の支援を受け、IBJの会員とお見合いをする（自分で検索する形式のプランもあり）</td><td className={td}>15件とも掲載中</td></tr>
                  <tr className={tr}><td className={td}>TOKYO縁結び<br />（東京都）</td><td className={td}>登録料11,000円（2年間）</td><td className={td}>AIによる紹介と、自分での検索・申込み</td><td className={td}>受付中。公式サイトに停止の告知なし</td></tr>
                  <tr className={tr}><td className={td}>お試し結婚相談<br />（東京都・JMIC）</td><td className={td}>無料（TOKYO縁結びの会員が対象）</td><td className={td}>JMIC加盟の相談所で婚活相談・プロフィール作成・お見合い1回を体験</td><td className={td}>2027年3月31日まで実施。毎月111名・先着順</td></tr>
                  <tr className={tr}><td className={td}>練馬区の事業</td><td className={td}>―</td><td className={td}>―</td><td className={td}>区主催の婚活イベント・結婚相談の案内は確認できず</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={IBJ_NERIMA_URL} {...ext}>IBJ「東京都練馬区のおすすめ結婚相談所一覧」</a>・<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={NERIMA_KEKKON_URL} {...ext}>練馬区「結婚・離婚」</a>（いずれも2026年12月19日確認）。1年の金額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>練馬区内の結婚相談所15件の料金（当サイト集計）</h2>
          <div className={body}>
            <p>
              IBJの公式サイトの練馬区のページに掲載された15件について、各相談所のページの料金プランを当サイトで集計しました。IBJの「入会時初期費用」は入会金・登録料などを合わせた金額です。表の「1年総額」は入会時初期費用・月会費12か月分・成婚料の合計で、1年以内に成婚して退会した場合の目安です。成婚料を除いた「1年の活動費」も併記しています。プランが複数ある相談所は、年齢・属性・期間限定などの条件がないプランのうち活動費が最も低いものを使い、全プランに年齢条件がある2件は30代が入れるプランを使いました。並びは金額の順で、サービスの評価ではありません。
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
              15件の中央値は、入会時初期費用77,000円、月会費13,200円、成婚料220,000円でした。月会費は11,000円が4件、16,500円が5件で、16,500円の相談所はいずれも1年の活動費（成婚料別）が27万円を超えます。成婚料は220,000円が{fee220}件と最も多く、330,000円が2件（良縁みなみ会・Your Polaris）あります。入会時初期費用は29,800円から181,500円まで約6倍の開きがあり、相談所の比較では初期費用の差が最も大きくなっています。
            </p>
            <p>
              最も低いFirst Pathのマイペース婚活プランは、連絡や報告を必要最低限にして、ご自身でお相手を検索・申込みする形式です。同じ相談所で専任アドバイザーが伴走するプランは、入会金49,800円・月会費9,800円・成婚料99,800円（1年総額267,400円、活動費167,400円）です。First Pathを除く14件の代表プランの1年総額は382,800円〜709,500円の範囲です。
            </p>
            <p>
              最寄り駅の記載があるのは7件で、練馬駅が2件（徒歩1分・2分）、豊島園駅・桜台駅・中村橋駅・小竹向原駅が各1件です。練馬駅の2件（さくらマリアージュ東京・10pigeons）は、IBJのページ上で同じビルの同じ階の住所が記載されています。残りの8件は町名までの記載で、桜台近辺が2件あります。10pigeonsはオンラインと出張での対応を掲げているため、面談の場所は予約時に確認する必要があります。
            </p>
            <p>
              当サイトが公式料金を確認した<Link href="/knowledge/cost/" className="underline">全国24社の1年総額（成婚料込み）は中央値{yen(COST_MEDIAN)}（125,400円〜807,400円）</Link>です。練馬区内15件の1年総額の中央値{yen(wMed)}はこれを約{Math.round((wMed - COST_MEDIAN) / 10000)}万円上回り、{yen(COST_MEDIAN)}未満は15件中{under}件（First Path・NOAM・珊瑚礁）でした。
            </p>
            <p>年齢・属性・期間などの条件がつく主なプランは次のとおりです（IBJの掲載額。40歳以上・51歳以上向けのプランは省略）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>プラン・条件</th><th className={th}>入会時初期費用</th><th className={th}>月会費</th><th className={th}>1年の活動費（成婚料別）</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {condPlans.map((p) => (
                    <tr key={p.name + p.plan} className={tr}><td className={td}>{p.name}</td><td className={td}>{p.plan}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(yearly(p))}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20代・29歳以下・30歳未満を対象とするプランは5件の相談所にあり（珊瑚礁のライトプランはひとり親の方も対象）、同じ相談所の代表プランより1年総額が26,800円〜152,900円低くなります。ひとり親の方を対象とするプランは、珊瑚礁とみらい縁 Future Promiseの2件にあります。ひとり親の方の婚活は<Link href="/knowledge/single-mother/" className="underline">シングルマザーの婚活</Link>でも整理しています。
            </p>
            <p>
              IBJの相談所ページには「掲載している料金情報は最新ではない可能性があります」と記載されているため、公式サイトの料金ページとも照合しました。First Path・珊瑚礁・さくらマリアージュ東京の3件は、IBJの掲載額と同じ金額です。珊瑚礁の公式サイトでは、ライトプランは29歳までの方またはひとり親の方、スタンダードプランは30〜39歳、プレミアムプランは40歳以上が対象と明記されています。Your Polarisは、公式サイトの初期費用（活動サポート費110,000円と婚活開始コンサル・サポート費55,000円の合計165,000円）がIBJの181,500円より16,500円低く、差額の内訳は当サイトでは確定できませんでした。入会前の無料相談で、初期費用の内訳とお見合い料の有無を書面で確認するのが確実です。
            </p>
            <p className={note}>出典：<a href={IBJ_NERIMA_URL} {...ext}>IBJ「東京都練馬区のおすすめ結婚相談所一覧」</a>と各相談所ページ、<a href="https://firstpath.jp/" {...ext}>First Path</a>・<a href="https://konkatsu-enmusubi-lab.com/plan" {...ext}>珊瑚礁</a>・<a href="https://sakura-mariage.jp/price" {...ext}>さくらマリアージュ東京</a>・<a href="https://hiromi-polaris.com/yourpolaris/service/" {...ext}>Your Polaris</a>の公式料金ページ（いずれも2026年12月19日確認・税込）。15件はIBJの加盟店に限った集計で、他の連盟だけに加盟する区内の相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>練馬区の結婚支援の現状</h2>
          <div className={body}>
            <p>
              2026年12月19日に練馬区の公式サイトを確認したところ、「くらし・手続き」の「結婚・離婚」のページに掲載されているのは、婚姻届・年金・引越しの手続きでした（最終更新は2014年7月14日）。区が独身の方を対象に開く婚活イベントや、お相手を紹介する結婚相談の案内は見当たりませんでした。
            </p>
            <p>
              東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業では、練馬区の事業は「ねりま子育て応援アプリの運用」で、妊娠・出産・子育ての情報を配信するアプリです。同じ一覧で区部の出会いの場をつくる事業は、北区の婚活支援イベントと江戸川区の出会いイベント「えど恋」で、練馬区の事業に婚活は含まれていません。
            </p>
            <p>
              東京都の結婚応援キャンペーン「TOKYO八結び」のイベントカレンダーでは、会場が練馬区の催しは2026年7月の商店会の盆踊り大会2件（橋戸新田公園・大泉つつじ公園）で、都の交流イベント（「〇〇de縁結び」）の区内での開催は掲載されていません。
            </p>
            <p>
              TOKYO縁結びやお試し結婚相談には独身証明書が必要です。独身証明書は本籍のある区市町村で取得するもので、本籍が練馬区の方は、区民部 戸籍住民課（戸籍第一係：本庁舎2階・03-5984-4530、戸籍第二係：石神井庁舎2階・03-3995-1105）が問い合わせ先です。
            </p>
            <p className={note}>出典：<a href={NERIMA_KEKKON_URL} {...ext}>練馬区「結婚・離婚」</a>・<a href={NERIMA_SHOMEI_URL} {...ext}>練馬区「その他の証明」</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年12月15日更新）</a>・<a href={CALENDAR_URL} {...ext}>TOKYOふたりSTORY「TOKYO八結び イベントカレンダー」</a>（いずれも2026年12月19日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>東京都のTOKYO縁結びとお試し結婚相談</h2>
          <div className={body}>
            <p>
              TOKYO縁結びは、東京都が提供するAIマッチングシステムです。入会条件は結婚を希望する18歳以上の独身の方で、都内に在住・在勤・在学していることです。登録には写真付き本人確認書類、独身証明書、年収を確認できる書類、プロフィール写真、誓約書が必要で、登録料は11,000円（税込）です。有効期間は活動開始の翌月1日から2年間で、月会費・お見合い料・成婚料はかかりません。完全オンラインのサービスのため、区内に窓口はありません。累計入会申込数は約43,000人（2026年12月15日時点）と公表されています。
            </p>
            <p>
              お試し結婚相談は、TOKYO縁結びの会員が、日本結婚相手紹介サービス協議会（JMIC）に加盟する相談所のサービスを無料で体験できる事業です。実施期間は2026年6月8日から2027年3月31日まで、定員は全888人（毎月111名・先着順、1人1回）です。Aコースは婚活相談・プロフィール作成・お見合い1回、Bコースは婚活相談とプロフィール作成で、Aコースは各相談所の入会資格を満たす必要があります。お見合い後の交際のサポートは対象外です。区内の相談所に入会する前に、相談所の支援の進め方を確かめる方法として使えます。
            </p>
            <p>
              2026年12月は、他県の結婚支援システムで停止が続いています。TOKYO縁結びについては、12月19日時点で公式サイトのお知らせに停止の告知はなく、累計入会申込数の表示も12月15日時点に更新されていました。
            </p>
            <p className={note}>出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={FS_TOP_URL} {...ext}>同 トップページ</a>（いずれも2026年12月19日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>練馬区の婚姻件数：23区で3番目、2023年からは増加</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>練馬区 婚姻件数</th><th className={th}>練馬区 出生数</th><th className={th}>都区部 婚姻件数</th><th className={th}>東京都 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.ward)}件</td><td className={td}>{num(t.birth)}人</td><td className={td}>{num(t.kubu)}件</td><td className={td}>{num(t.tokyo)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              練馬区の婚姻件数は、2019年の{num(first.ward)}件から2023年の{num(y2023.ward)}件まで減ったあと、2025年は{num(last.ward)}件に戻りました。2019年と比べると{Math.abs(Number(pct(first.ward, last.ward)))}%減で、都区部全体（{Math.abs(Number(pct(first.kubu, last.kubu)))}%減）よりやや大きく、東京都全体（{Math.abs(Number(pct(first.tokyo, last.tokyo)))}%減）とほぼ同じです。2025年の件数は23区で世田谷区（5,701件）・大田区（5,123件）に次ぐ3番目で、都区部全体の約{((last.ward / last.kubu) * 100).toFixed(1)}%にあたります（当サイト算出）。
            </p>
            <p>
              出生数は2019年の5,536人から2024年の4,726人まで減り、2025年は4,844人でした。婚姻件数は住所地で数えるため、区外の相談所や催しで出会った方も含まれます。件数の多さは人口規模の影響が大きく、区内での出会いやすさを直接示すものではありません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（13東京都）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月19日確認）。増減率・順位・割合は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>練馬区の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>練馬区の未婚者（男性／女性）</th><th className={th}>練馬区の未婚率（男性／女性）</th><th className={th}>特別区部（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.wM}／{c.wF}</td><td className={td}>{c.kM}／{c.kF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査では、練馬区の男性の未婚率は25〜49歳のすべての年代で特別区部の値を下回りました。女性は25〜34歳で特別区部より高く（25〜29歳は2.0ポイント高い）、35歳以上では低くなっています。25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の{(men / women).toFixed(2)}倍です（当サイト算出）。同じ計算で特別区部は1.08倍、東京都は1.11倍、全国は1.29倍で、練馬区は未婚の男女の人数が近い地域です。
            </p>
            <p>
              国勢調査は住んでいる場所で数えるため、区外に通勤・通学している方の出会いの範囲とは一致しません。男女の人数差の全国の傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月19日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>練馬区独自の結婚新生活支援補助金や、民間の結婚相談所の費用の助成は、区の公式サイトの「結婚・離婚」のページと東京都福祉局の令和8年度実施事業の一覧では確認できませんでした。</li>
              <li>NOAMの公式サイト（noam-marriage.com）は12月19日に接続できず、料金はIBJの掲載額のみで集計しています。AISWAY・toiro・with marry・ア・ドゥ・クール・雅殿・W5・良縁みなみ会・10pigeons・Will Anniversary・みらい縁の公式料金は、当サイトでは照合していません。</li>
              <li>IBJ以外の連盟だけに加盟する区内の相談所の数は、公式情報では確認できませんでした。</li>
              <li>TOKYO縁結びの会員のうち練馬区に住んでいる方の人数や、お試し結婚相談の残り枠は公表されていません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/suginami/" className={pill}>杉並区の婚活支援</Link>
            <Link href="/knowledge/nakano/" className={pill}>中野区の婚活支援</Link>
            <Link href="/knowledge/kichijoji/" className={pill}>吉祥寺（武蔵野市）の婚活支援</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/single-mother/" className={pill}>シングルマザーの婚活</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
            <Link href="/knowledge/kita/" className={pill}>東京都北区の結婚相談所と料金</Link>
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

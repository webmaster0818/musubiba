import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-21 確認）。
// ・区内の相談所18件：IBJ「東京都江東区のおすすめ結婚相談所一覧」（https://www.ibjapan.com/area/tokyo/koto/ 「相談所数 18 件」・1ページ）と各相談所ページ（/area/tokyo/<id>/）の料金プラン欄（全37プラン・税込）
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（/knowledge/katsushika/・/knowledge/nerima/・/knowledge/cost/ と同じ定義。お見合い料・オプションは含まない）。1年の活動費（成婚料別）= 入会時初期費用 + 月会費×12
//   スマイルライフは IBJ で「登録料 33,000円」を入会時初期費用と別の行に掲載しているため、入会時の支払いに加算（22,000+33,000=55,000円）
//   代表プラン：年齢・勤務先・友人同伴などの条件がないプランのうち1年の活動費が最も低いもの。Blossom Life のライトプランは公式で「３カ月のお試しプラン」「仮交際になる際にはスタンダードプランへ変更」とあるため代表から除外。
//   掲載が1プランだけで条件つきの2件（みどり会 Bridal Vert＝会員企業の役職員限定、東京ベイソルテ＝20代限定）はそのプラン（2件を除いた16件の中央値も462,000円）
//   元の行は ibj_plans.csv（全プラン）・ibj_shop_summary.csv（代表プラン）。集計は scripts/ibjplans.py → scripts/agg.py
// ・公式料金との照合：enqreetesport1122.com/price/（そんなひろしの相談所 ライト・スタンダード一致）・halesugata.jp/plan（U40・スタンダード一致）・blossom-life.com/plan（スタンダード一致、ライトは3か月のお試し）・towarin.jp/plan（Platinum 66,000+22,000+初月17,600=105,600 一致、Bronze は 55,000+22,000+初月6,600=83,600 で IBJ の83,000と600円差）
// ・江東区「新春のベイエリアde縁結び（婚活交流イベント）」（ページ番号40505・2026年12月18日更新）、こうとう区報 令和8年12月11日号 10面
// ・令和8年度 地域少子化対策重点推進交付金の区部の実施事業に江東区の掲載なし：東京都福祉局（2026年12月15日更新）。江東区「結婚・離婚」（ページ番号6179）に結婚新生活支援の案内なし
// ・TOKYO縁結び（43,000人・令和8年12月15日時点、入会条件、登録料11,000円、翌月1日から2年間）：TOKYOふたりSTORY「AIマッチングシステム」。月会費等なし・実店舗なし：同「よくあるご質問」。お試し結婚相談：同ページ。停止告知なし：同トップのお知らせ
// ・民間24社の1年総額（成婚料込み）：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）
// ・婚姻件数・出生数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（13東京都）「13108江東区」行
//   e-Stat statInfId 2019=000031981469 / 2020=000032118492 / 2021=000032235733 / 2022=000040101486 / 2023=000040207079 / 2024=000040320341 / 2025=000040503605（fileKind=1）
//   増減率・23区中の順位は当サイト算出（vital_rows.csv・scripts/vital.py）
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係「不詳」）で当サイト算出（census_rows.csv・census_calc.csv）

const IBJ_LIST_URL = "https://www.ibjapan.com/area/tokyo/koto/";
const ibj = (id: string) => `https://www.ibjapan.com/area/tokyo/${id}/`;
const KOTO = "https://www.city.koto.lg.jp";
const KOTO_EVENT_URL = `${KOTO}/105000/lifesupport/konnkatu.html`;
const KOTO_KUHO_URL = `${KOTO}/011501/kuse/koho/kuho/r08/text/121110.html`;
const KOTO_KEKKON_URL = `${KOTO}/kekkon.html`;
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const FS_TOP_URL = `${FS}/`;
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503605";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981469";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJの江東区のページに掲載された18件の代表プラン（2026-12-21・税込・1年総額の低い順）。init は入会時の支払い
const agencies = [
  { name: "みどり会 Bridal Vert（ブライダルヴェール）", id: "46386", area: "門前仲町・清澄白河", access: "門前仲町駅 徒歩2分", plan: "プレミアムコース（みどり会会員企業の役職員またはその紹介者に限定）", init: 0, month: 16500, fee: 110000 },
  { name: "そんなひろしの相談所", id: "70526", area: "大島・南砂町", access: "大島駅 徒歩5分", plan: "ライトプラン（登録初月の月会費0円）", init: 60000, month: 11000, fee: 140000 },
  { name: "愛結良縁コネクト", id: "60288", area: "門前仲町・清澄白河", access: "門前仲町駅 徒歩5分", plan: "ジャスト・ワン・プラン", init: 0, month: 11000, fee: 220000 },
  { name: "towaRin", id: "12148", area: "臨海部（有明・青海）", access: "テレコムセンター駅 徒歩5分", plan: "Bronze（お見合い1回3,300円・初期費用に初月の月会費を含む）", init: 83000, month: 6600, fee: 220000 },
  { name: "スマイルライフ", id: "45474", area: "大島・南砂町", access: "南砂町駅 徒歩10分", plan: "カジュアルプラン（入会時初期費用22,000円＋登録料33,000円）", init: 55000, month: 11000, fee: 220000 },
  { name: "結婚相談所 東京ベイソルテ", id: "61097", area: "臨海部（有明・青海）", access: "東京ビッグサイト駅 徒歩3分", plan: "U-29（20代限定・掲載はこの1プラン）", init: 66000, month: 11000, fee: 220000 },
  { name: "結婚相談所 チーム真崎", id: "96187", area: "門前仲町・清澄白河", access: "門前仲町駅 徒歩5分", plan: "スタンダードプラン（婚活サポートプラン）", init: 66000, month: 12000, fee: 220000 },
  { name: "TM ハッピーライフ", id: "25014", area: "東陽", access: "東陽（町名のみ掲載）", plan: "ライトプラン", init: 88000, month: 11000, fee: 220000 },
  { name: "スポニチ婚活", id: "87572", area: "門前仲町・清澄白河", access: "門前仲町駅 徒歩12分（越中島）", plan: "スポニチ婚活 会員", init: 110000, month: 11000, fee: 220000 },
  { name: "婚活オフィス マリッジプロポーザル", id: "73231", area: "豊洲", access: "豊洲（町名のみ掲載）", plan: "お気軽ライトプラン（お見合セッティング費11,000円の記載あり）", init: 110000, month: 11000, fee: 220000 },
  { name: "Blossom Life", id: "68625", area: "亀戸", access: "亀戸（町名のみ掲載）", plan: "スタンダードプラン", init: 110000, month: 11000, fee: 220000 },
  { name: "Hale Sugata（はれすがた）", id: "69243", area: "大島・南砂町", access: "南砂町駅 徒歩8分（新砂）", plan: "スタンダードプラン（お見合い料1回5,500円）", init: 110000, month: 11000, fee: 220000 },
  { name: "BEwedding", id: "00914", area: "亀戸", access: "亀戸（町名のみ掲載）", plan: "スタンダードコース（30代以上の方向け）", init: 110000, month: 14300, fee: 220000 },
  { name: "ウェルフィット", id: "10652", area: "門前仲町・清澄白河", access: "清澄白河駅 徒歩1分", plan: "プレミアムプラン", init: 110000, month: 15000, fee: 220000 },
  { name: "L’ECRIN DE 都（レクラン ド ミヤコ）", id: "61061", area: "豊洲", access: "豊洲（町名のみ掲載）", plan: "ゴールドプラン", init: 120000, month: 13000, fee: 250000 },
  { name: "engine", id: "72525", area: "亀戸", access: "亀戸（町名のみ掲載）", plan: "ハイブリッド", init: 110000, month: 16500, fee: 220000 },
  { name: "結婚相談所 Sweet ten", id: "57348", area: "豊洲", access: "豊洲（町名のみ掲載）", plan: "ベーシックプラン", init: 110000, month: 16500, fee: 250000 },
  { name: "犬猫好き結婚相談所", id: "68828", area: "亀戸", access: "亀戸（町名のみ掲載）", plan: "スタンダードプラン", init: 0, month: 29000, fee: 220000 },
];

// 同じ18件のうち、年齢・友人同伴などの条件がつくプランと、お試し期間のプラン（IBJ掲載額）
const condPlans = [
  { name: "結婚相談所 チーム真崎", plan: "20代限定プラン", cond: "20代", init: 55000, month: 10000, fee: 180000 },
  { name: "Blossom Life", plan: "フレンドプラン", cond: "友人と一緒に活動（公式では料金は1人あたり）", init: 55000, month: 11000, fee: 180000 },
  { name: "TM ハッピーライフ", plan: "20代応援プラン", cond: "20代", init: 55000, month: 11000, fee: 220000 },
  { name: "BEwedding", plan: "20代応援コース", cond: "20代", init: 77000, month: 11000, fee: 220000 },
  { name: "犬猫好き結婚相談所", plan: "ライトプラン（20代限定）", cond: "20代", init: 0, month: 24000, fee: 180000 },
  { name: "Hale Sugata（はれすがた）", plan: "U40プラン（お見合い料は月会費に含む）", cond: "40歳以下", init: 55000, month: 16500, fee: 220000 },
  { name: "ウェルフィット", plan: "20代婚活応援プラン", cond: "入会時に20代", init: 99000, month: 15000, fee: 220000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（13東京都）
const trend = [
  { year: 2019, ward: 3227, birth: 4027, kubu: 67298 },
  { year: 2020, ward: 2890, birth: 4075, kubu: 57796 },
  { year: 2021, ward: 2657, birth: 3957, kubu: 54381 },
  { year: 2022, ward: 3048, birth: 3680, kubu: 59211 },
  { year: 2023, ward: 2826, birth: 3582, kubu: 56920 },
  { year: 2024, ward: 2981, birth: 3471, kubu: 61219 },
  { year: 2025, ward: 3142, birth: 3383, kubu: 63920 },
];

// 令和2年国勢調査 第4-3表から算出（未婚者数は江東区）
const census = [
  { age: "25〜29歳", uM: 9244, uF: 8861, wM: "76.2%", wF: "67.1%", kM: "77.0%", kF: "69.5%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 6280, uF: 5678, wM: "43.7%", wF: "35.1%", kM: "48.7%", kF: "40.9%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 5221, uF: 4182, wM: "28.9%", wF: "22.5%", kM: "34.0%", kF: "27.6%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 4723, uF: 3768, wM: "24.5%", wF: "19.0%", kM: "28.3%", kF: "23.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 5078, uF: 4073, wM: "23.1%", wF: "18.2%", kM: "27.5%", kF: "22.5%", jM: "27.2%", jF: "17.6%" },
];

const COST_MEDIAN = 399200;
const AREAS = ["門前仲町・清澄白河", "亀戸", "豊洲", "大島・南砂町", "臨海部（有明・青海）", "東陽"];

export const metadata: Metadata = {
  title: "江東区の結婚相談所｜区内18件の1年総額は中央値462,000円、2027年1月17日の区と都の婚活イベント",
  description:
    "江東区の結婚相談所を探す方向けに、IBJに掲載された区内18件の料金を集計しました（成婚料込みの1年総額は308,000〜568,000円・中央値462,000円）。駅ごとの所在地、区と東京都が共催する2027年1月17日の婚活イベント、婚姻件数と未婚率も公式情報で整理しています。",
  alternates: { canonical: "/knowledge/koto/" },
};

const faqs = [
  {
    q: "江東区内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの江東区のページに掲載されている18件の代表プランについて、入会時の支払い・月会費12か月分・成婚料を合計した1年総額は308,000円〜568,000円、中央値は462,000円です（当サイト算出・税込）。18件のうち14件は成婚料が220,000円で、入会時の支払い110,000円・月会費11,000円・成婚料220,000円という同じ組み合わせの相談所が4件あります。お見合い料やオプションは含まないため、入会前に各相談所で最新の料金をご確認ください。",
  },
  {
    q: "江東区の結婚相談所はどの駅の近くに多いですか？",
    a: "IBJの掲載を所在地で分けると、門前仲町・清澄白河周辺が5件（うち門前仲町駅から徒歩圏の記載が4件）、亀戸が4件、豊洲が3件、大島・南砂町周辺が3件、有明・青海の臨海部が2件です（東陽の1件を含めると18件）。このうち8件は町名までの掲載で、IBJのページでは16件がオンライン面談、11件が出張面談に対応しているため、所在地と面談場所が異なる場合があります。",
  },
  {
    q: "江東区が主催する婚活イベントはありますか？",
    a: "あります。江東区は東京都と共催で「新春のベイエリアde縁結び」を2027年1月17日（日）にテレコムセンター展望室で開きます。都内在住・在勤・在学の18歳以上の独身の方が対象で、1部は30歳以上、2部は18〜39歳の男女各50人程度（抽選）、参加費は1,000円です。申込みは1月6日（水）までにTOKYOふたりSTORY交流イベントのホームページで行い、事前の会員登録（本人確認書類・独身証明書の提出）が必要です。",
  },
  {
    q: "TOKYO縁結びは江東区民でも使えますか？",
    a: "使えます。結婚を希望する18歳以上の独身の方で、東京都内に在住・在勤・在学していれば入会できます。登録料は11,000円（税込）で、本登録後に活動を始めた日の翌月1日から2年間利用でき、月会費・お見合い料・成婚料はかかりません。完全オンラインのサービスのため窓口はありません。2026年12月21日時点で、公式サイトに停止の告知はありません。",
  },
  {
    q: "江東区の未婚率は高いですか？",
    a: "令和2年国勢調査をもとに当サイトが算出すると、江東区の未婚率は男女とも25〜49歳のすべての年代で特別区部を下回っています。差が大きいのは女性の30〜34歳（江東区35.1%、特別区部40.9%）と男性の35〜39歳（江東区28.9%、特別区部34.0%）です。25〜39歳の未婚者は男性20,745人、女性18,721人で、男性は女性の1.11倍でした。",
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
  headline: "江東区の結婚相談所：IBJに掲載された区内18件の料金の集計、地域ごとの所在地、区と都の婚活イベント、婚姻件数と未婚率",
  description:
    "IBJに掲載された江東区内の結婚相談所18件の料金と所在地、江東区と東京都が共催する婚活交流イベント、東京都のTOKYO縁結び、人口動態統計の婚姻件数、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/koto/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "江東区の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/koto/" },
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

export default function KnowledgeKoto() {
  const y = agencies.map(yearly);
  const w = agencies.map(withFee);
  const yMin = Math.min(...y);
  const yMax = Math.max(...y);
  const yMed = median(y);
  const wMin = Math.min(...w);
  const wMax = Math.max(...w);
  const wMed = median(w);
  const under = agencies.filter((a) => withFee(a) < COST_MEDIAN);
  const fee220 = agencies.filter((a) => a.fee === 220000).length;
  const same = agencies.filter((a) => a.init === 110000 && a.month === 11000 && a.fee === 220000);
  const byArea = AREAS.map((ar) => ({ area: ar, list: agencies.filter((a) => a.area === ar) }));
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
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "江東区の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          江東区の結婚相談所：IBJ加盟の区内18件の1年総額は中央値462,000円、区と東京都の婚活イベントは2027年1月17日
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月21日（相談所の料金、区と東京都の事業は同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />江東区内のIBJ加盟の相談所は18件で、1年以内に成婚した場合の総額の中央値は462,000円です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの江東区のページに掲載された<strong>18件</strong>について、入会時の支払い・月会費12か月分・成婚料の合計は<strong>{yen(wMin)}〜{yen(wMax)}（中央値{yen(wMed)}）</strong>でした。18件中{fee220}件は成婚料が220,000円で、料金の差は主に入会時の支払いと月会費から生じています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>所在地は<strong>門前仲町・清澄白河周辺に5件、亀戸に4件</strong>、豊洲と大島・南砂町周辺に各3件、有明・青海の臨海部に2件です。通勤経路や面談方法（オンライン16件・出張11件）とあわせて選ぶことができます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>江東区は東京都と共催で、<strong>2027年1月17日（日）</strong>にテレコムセンター展望室で婚活交流イベントを開きます（参加費1,000円・男女各50人程度×2部・抽選、申込みは1月6日まで）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の婚姻件数は<strong>{num(last.ward)}件</strong>（23区で9番目）で、2019年からの減少は{Math.abs(Number(pct(first.ward, last.ward)))}%と特別区部全体（{Math.abs(Number(pct(first.kubu, last.kubu)))}%減）より小さく、未婚率は男女とも25〜49歳のすべての年代で特別区部を下回っています。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>江東区で使える婚活の場と費用の一覧</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場</th><th className={th}>費用</th><th className={th}>対象・出会い方</th><th className={th}>2026年12月21日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>区内の結婚相談所<br />（IBJ掲載の18件）</td><td className={td}>1年総額 {yen(wMin)}〜{yen(wMax)}（成婚料込み）</td><td className={td}>担当者の支援を受けてIBJの会員とお見合いをする</td><td className={td}>18件とも掲載中</td></tr>
                  <tr className={tr}><td className={td}>新春のベイエリアde縁結び<br />（江東区・東京都の共催）</td><td className={td}>参加費1,000円</td><td className={td}>都内在住・在勤・在学の18歳以上の独身の方。グループトークとフリートーク</td><td className={td}>2027年1月17日開催。1月6日まで申込受付</td></tr>
                  <tr className={tr}><td className={td}>TOKYO縁結び<br />（東京都）</td><td className={td}>登録料11,000円（2年間）</td><td className={td}>都内在住・在勤・在学の18歳以上。AIによる紹介と自分での検索</td><td className={td}>受付中。公式サイトに停止の告知なし</td></tr>
                  <tr className={tr}><td className={td}>お試し結婚相談<br />（東京都・JMIC）</td><td className={td}>無料</td><td className={td}>結婚相談所のサービスを体験するプログラム（無料お見合い1回など）</td><td className={td}>2027年3月31日まで。毎月111名・先着順</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都江東区のおすすめ結婚相談所一覧」</a>・<a href={KOTO_EVENT_URL} {...ext}>江東区「新春のベイエリアde縁結び（婚活交流イベント）」</a>・<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>（いずれも2026年12月21日確認）。1年総額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>江東区内の結婚相談所18件の料金（当サイト集計）</h2>
          <div className={body}>
            <p>
              2026年12月21日時点で、IBJの公式サイトに江東区の相談所として掲載されているのは18件です。当サイトでは、各相談所のページに掲載された料金プラン（全37プラン）を集計しました。「1年総額」は、入会時の支払い・月会費12か月分・成婚料を合計した金額で、1年以内に成婚して退会した場合の目安です。複数のプランがある相談所は、年齢や友人同伴などの条件がないプランのうち、成婚料を除いた活動費が最も低いものを使用しています。並びは1年総額の低い順で、サービスの評価を示すものではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>最寄り駅・所在地</th><th className={th}>入会時の支払い</th><th className={th}>月会費</th><th className={th}>1年の活動費（成婚料別）</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.id} className={tr}><td className={td}><a href={ibj(a.id)} {...ext}>{a.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{a.plan}</span></td><td className={td}>{a.access}</td><td className={td}>{yen(a.init)}</td><td className={td}>{yen(a.month)}</td><td className={td}>{yen(yearly(a))}</td><td className={td}>{yen(a.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(a))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              18件の中央値は、入会時の支払い99,000円、月会費11,000円、成婚料220,000円、成婚料を除いた1年の活動費{yen(yMed)}（{yen(yMin)}〜{yen(yMax)}）でした。江東区の特徴は、料金体系が近い相談所が多いことです。成婚料は18件中{fee220}件が220,000円で、入会時の支払い110,000円・月会費11,000円・成婚料220,000円という同じ組み合わせの相談所が{same.length}件（{same.map((a) => a.name).join("・")}）あり、いずれも1年総額は{yen(withFee(same[0]))}です。このうちHale Sugataは、この組み合わせのプランを「IBJガイドライン料金プラン」と案内しています。
            </p>
            <p>
              一方で、入会時の支払いが0円の相談所が3件あります。愛結良縁コネクトは月会費11,000円・成婚料220,000円、犬猫好き結婚相談所は月会費29,000円・成婚料220,000円で、初期費用がない分、月会費の水準によって1年総額は{yen(withFee(agencies.find((a) => a.id === "60288")!))}から{yen(withFee(agencies.find((a) => a.id === "68828")!))}まで開きがあります。残る1件のみどり会 Bridal Vertは、みどり会の会員企業に勤める方またはその紹介を受けた方に限ったコースです。
            </p>
            <p>
              全国展開の相談所と比べる場合は、当サイトが公式サイトで料金を確かめた<Link href="/knowledge/cost/" className="underline">24社の1年総額（成婚料込み・中央値{yen(COST_MEDIAN)}、125,400円〜807,400円）</Link>が目安になります。江東区内18件の中央値{yen(wMed)}はこれを{yen(wMed - COST_MEDIAN)}上回り、{yen(COST_MEDIAN)}未満は18件中{under.length}件（{under.map((a) => a.name).join("・")}）でした。
            </p>
            <p>
              表の金額について、次の点にご注意ください。そんなひろしの相談所は登録初月の月会費を0円としており、towaRinは公式サイトで初期費用に初月分の月会費を含めているため、この2件は表の1年総額より月会費1か月分低くなる可能性があります。towaRinのBronzeは、公式サイトの内訳（入会金55,000円・登録料22,000円・初月の月会費6,600円）を合計すると83,600円で、IBJの掲載額83,000円と600円の差があります。また、towaRinのBronze（1回3,300円）、Hale Sugataのスタンダードプラン（1回5,500円）はお見合いごとに料金がかかり、マリッジプロポーザルのお気軽ライトプランにはIBJに「お見合セッティング費 11,000円」の記載があります。
            </p>
            <p>年齢などの条件がつくプランは次のとおりです（IBJの掲載額）。</p>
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
              20代を対象とするプランは、表の5件に加えて東京ベイソルテ（掲載はU-29の1プランのみ）にもあります。20代の方は、チーム真崎の20代限定プラン（1年総額355,000円）のように、成婚料も下がるプランを選べる場合があります。また、Blossom Lifeには入会金・登録料が0円で月会費8,800円のライトプランもありますが、公式サイトでは3か月のお試しプランで、仮交際に進む際はスタンダードプランへ変更すると案内しているため、代表プランの集計から除いています。20代の婚活の進め方は<Link href="/knowledge/20s/" className="underline">20代の婚活</Link>で整理しています。
            </p>
            <p>
              各相談所のIBJのページには、料金情報が最新ではない可能性がある旨の注記があります。そこで、公式サイトの料金ページで金額をテキストとして確認できた4件について照合しました。そんなひろしの相談所（ライト・スタンダード）、Hale Sugata（U40・スタンダード）、Blossom Life（スタンダード）はIBJの掲載額と同じ金額で、towaRinはPlatinumが一致し、Bronzeは上記のとおり600円の差がありました。入会前の無料相談で、税込の総額とお見合い料の有無を書面で確認することをおすすめします。
            </p>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都江東区のおすすめ結婚相談所一覧」</a>と各相談所ページ、<a href="https://enqreetesport1122.com/price/" {...ext}>そんなひろしの相談所</a>・<a href="https://halesugata.jp/plan" {...ext}>Hale Sugata</a>・<a href="http://www.blossom-life.com/plan" {...ext}>Blossom Life</a>・<a href="http://towarin.jp/plan" {...ext}>towaRin</a>の公式料金ページ（いずれも2026年12月21日確認）。スマイルライフはIBJで「登録料 33,000円」が別の行に掲載されているため、入会時の支払いに加算しています。18件はIBJの加盟店に限った集計で、他の連盟だけに加盟する区内の相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>地域ごとの相談所の数と料金の幅</h2>
          <div className={body}>
            <p>
              IBJに掲載された最寄り駅と所在地をもとに、18件を区内の地域ごとに分けました（町名までの掲載の相談所は、その町名で分類しています）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>件数</th><th className={th}>相談所</th><th className={th}>1年総額の幅</th></tr></thead>
                <tbody>
                  {byArea.map((g) => {
                    const t = g.list.map(withFee);
                    return (
                      <tr key={g.area} className={tr}><td className={td}>{g.area}</td><td className={td}>{g.list.length}件</td><td className={td}>{g.list.map((a) => a.name).join("、")}</td><td className={td}>{t.length > 1 ? `${yen(Math.min(...t))}〜${yen(Math.max(...t))}` : yen(t[0])}</td></tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p>
              門前仲町駅から徒歩圏の記載がある相談所は4件で、清澄白河駅徒歩1分のウェルフィットを含めると、この周辺に5件が集まっています。亀戸の4件と豊洲の3件はいずれも町名までの掲載で、具体的な所在地はIBJのページからは分かりません。IBJのページでは18件中16件がオンライン面談に、11件が出張面談に対応しているため、所在地にこだわらず、面談の場所や方法を相談所に確認するのが確実です。
            </p>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都江東区のおすすめ結婚相談所一覧」</a>と各相談所ページの「相談所情報」（2026年12月21日確認）。地域の分類と集計は当サイトによるものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>江東区と東京都が共催する婚活交流イベント</h2>
          <div className={body}>
            <p>
              江東区は、地域振興部青少年課が担当し、東京都と共催で婚活交流イベント「新春のベイエリアde縁結び」を開きます。日時は2027年1月17日（日）で、1部が14時15分〜16時30分、2部が17時15分〜19時30分です。会場は青海のテレコムセンタービル東棟21階の展望室です。
            </p>
            <p>
              対象は都内在住・在勤・在学で18歳以上の独身の方で、江東区民に限りません。定員は、1部が30歳以上の男女各50人程度、2部が18〜39歳の男女各50人程度で、いずれも抽選です。参加費は1,000円で、プロの相談員のサポートのもとでグループトークやフリートークを行います。申込みは1月6日（水）までにTOKYOふたりSTORYの交流イベントのホームページで受け付けており、事前に本人確認書類と独身証明書を提出して会員登録する必要があります。独身証明書は本籍地の市区町村で取得するため、本籍地が遠方の方は早めの準備が必要です。この催しは、こうとう区報 令和8年12月11日号でも案内されています。
            </p>
            <p>
              東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業には、江東区の事業は掲載されていません。また、江東区の「結婚・離婚」の案内ページには婚姻届などの手続きが掲載されていますが、結婚新生活支援事業（新婚世帯の住居費などの補助）の案内は区の公式サイトで確認できませんでした。
            </p>
            <p className={note}>出典：<a href={KOTO_EVENT_URL} {...ext}>江東区「新春のベイエリアde縁結び（婚活交流イベント）」（2026年12月18日更新）</a>・<a href={KOTO_KUHO_URL} {...ext}>こうとう区報 令和8年12月11日号 テキスト版10面</a>・<a href={KOTO_KEKKON_URL} {...ext}>江東区「結婚・離婚」</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年12月15日更新）</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>江東区民も使える東京都の制度（TOKYO縁結び・お試し結婚相談）</h2>
          <div className={body}>
            <p>
              東京都のAIマッチングシステム「TOKYO縁結び」は、結婚を希望する18歳以上の独身の方で、都内に在住・在勤・在学していれば入会できます。費用は登録料11,000円（税込）で、本登録を終えて活動を始めた日の翌月1日から2年間利用できます。月会費・お見合い料・成婚料はかかりませんが、プロフィール写真の撮影や書類の取得にかかる費用は自己負担です。完全オンラインのサービスのため実店舗はなく、入会後の相談はZoom・メール・電話で受け付けています。累計入会申込数は43,000人（2026年12月15日時点）と公表されています。
            </p>
            <p>
              東京都は日本結婚相手紹介サービス協議会（JMIC）と連携し、結婚相談所のサービスを無料で体験できる「お試し結婚相談」も実施しています。期間は2027年3月31日まで、1人1回・全888人（毎月111名・先着順）で、無料お見合い1回などを体験できます。区内の相談所に入会するか迷っている場合に、相談所の支援の進め方を知る機会として利用できます。
            </p>
            <p>
              2026年12月は他県の結婚支援システムで停止が続いていますが、TOKYOふたりSTORYの公式サイトのお知らせに、12月21日時点でTOKYO縁結びの停止の告知はありませんでした。
            </p>
            <p className={note}>出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={FS_TOP_URL} {...ext}>同 トップページ</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>江東区の婚姻件数：2019年比2.6%減、2021年から18.3%増</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>江東区 婚姻件数</th><th className={th}>江東区 出生数</th><th className={th}>都区部 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.ward)}件</td><td className={td}>{num(t.birth)}人</td><td className={td}>{num(t.kubu)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              江東区の婚姻件数は、2019年の{num(first.ward)}件から2021年の{num(low.ward)}件まで減少し、2025年は{num(last.ward)}件でした。2021年からの増加率は{pct(low.ward, last.ward)}%で、都区部全体（{pct(trend[2].kubu, last.kubu)}%増）とほぼ同じ水準です。2019年と比べた減少率は{Math.abs(Number(pct(first.ward, last.ward)))}%で、都区部全体の{Math.abs(Number(pct(first.kubu, last.kubu)))}%減より小さく、23区で減少率の小さい方から6番目でした（2019年より増えた4区を含めた順位・当サイト算出）。2025年の件数は23区中9番目です。
            </p>
            <p>
              一方、出生数は2019年の{num(first.birth)}人から2025年の{num(last.birth)}人へ{Math.abs(Number(pct(first.birth, last.birth)))}%減少しており、婚姻件数とは異なる動きをしています。婚姻件数は届出時の住所で数えるため、区外の相談所やイベントで出会った方も含まれます。件数には人口や年齢構成の変化も影響するため、区内での出会いやすさを直接示すものではありません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（13東京都）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月21日確認）。増減率・順位は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>江東区の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>江東区の未婚者（男性／女性）</th><th className={th}>江東区の未婚率（男性／女性）</th><th className={th}>特別区部（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.wM}／{c.wF}</td><td className={td}>{c.kM}／{c.kF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査をもとに算出すると、江東区の未婚率は男女とも25〜49歳のすべての年代で特別区部を下回っています。女性は30〜34歳で特別区部より5.8ポイント、男性は35〜39歳で5.1ポイント低くなっています。男性の30〜49歳は全国の値も下回っており、40〜44歳は24.5%と全国（29.1%）より4.6ポイント低い水準です。
            </p>
            <p>
              25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の{(men / women).toFixed(2)}倍です。同じ計算で特別区部は1.08倍、東京都は1.11倍、全国は1.29倍で、江東区は東京都全体と同じ比率でした。区内の相談所の会員構成はこの統計からは分からないため、入会前の面談で同年代の会員の状況を確認すると参考になります。全国の傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月21日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>ウェルフィット・チーム真崎の公式料金ページは金額がテキストとして読み取れず、TM ハッピーライフ・スマイルライフ・engineはIBJのページに公式サイトの記載がないため、IBJの掲載額との照合は行っていません。そのほかの相談所の公式料金も照合していません。</li>
              <li>スマイルライフの「登録料 33,000円」が入会時初期費用に含まれるのか、別に支払うものなのかは、IBJの掲載からは確定できませんでした（当サイトでは別に支払うものとして加算しています）。</li>
              <li>マリッジプロポーザルの「お見合セッティング費 11,000円」が1回あたりの料金かどうかは、IBJの掲載からは確認できませんでした。</li>
              <li>江東区独自の結婚新生活支援事業や、民間の相談所の費用の助成は、区の公式サイトで確認できませんでした。2027年1月17日以降の区の婚活イベントの予定も公表されていません。</li>
              <li>IBJ以外の連盟だけに加盟する区内の相談所の数と、TOKYO縁結びの会員のうち江東区在住の方の人数は、公式情報では確認できませんでした。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/katsushika/" className={pill}>葛飾区の結婚相談所</Link>
            <Link href="/knowledge/akihabara/" className={pill}>秋葉原の結婚相談所</Link>
            <Link href="/knowledge/ueno/" className={pill}>上野の結婚相談所</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/20s/" className={pill}>20代の婚活</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
            <Link href="/knowledge/sumida/" className={pill}>墨田区の結婚相談所と料金</Link>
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

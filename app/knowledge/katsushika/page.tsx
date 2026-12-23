import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-20 確認）。
// ・区内の相談所8件：IBJ「東京都葛飾区のおすすめ結婚相談所一覧」（https://www.ibjapan.com/area/tokyo/katsushika/ 「相談所数 8 件」・1ページ）と各相談所ページ（/area/tokyo/<id>/）の料金プラン欄（全17プラン・税込）
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（/knowledge/nerima/・/knowledge/cost/ と同じ定義。お見合い料・オプションは含まない）。1年の活動費（成婚料別）= 入会時初期費用 + 月会費×12
//   代表プラン：年齢・地域・属性・他社会員・共済会員などの条件がないプランのうち1年の活動費が最も低いもの。掲載が1プランだけの2件（おれんじはうす＝葛飾区・足立区在住在勤の男性向け、ラ・セレヴィーナ＝女性向け）はそのプラン
//   元の行は ibj_plans.csv（全プラン）・ibj_shop_summary.csv（代表プラン）。集計は scripts/ibjplans.py → scripts/agg.py
// ・公式料金との照合：f-marriage.jp/plan（3プランとも一致）・ll-bridal.jp/service/（3コース一致）・orange-house-m.com/admission（入会時初期費用77,000円は一致。月会費・成婚料は本文テキストに記載なし）・katsushika-sunny.com/content1.html（スタンダード 18,000円/8,000円/400,000円は同額だが「税別」表記、サブスクリプションプラン 月30,000円・初期費用と成婚料なし）
// ・葛飾区中小企業勤労者福利共済会（入会金200円・月500円、対象者）：葛飾区「中小企業勤労者福利共済」（ページ番号1035957・令和6年7月4日更新）。指定店の結婚相談所3件の会員料金：ほっと・たいむ葛飾 shop_sunny_marriage.html・shop_i_vision.html・shop_granpaz_partners.html
// ・葛飾区婚活イベント（令和8年9月13日・テクノプラザかつしか・20歳以上40歳未満・男女各20名・3,000円・区在住在勤は7月17日から先行申込）：葛飾区「婚活イベントを開催します！」（ページ番号1038929・令和8年7月17日更新）、TOKYO八結びイベントカレンダー
// ・葛飾区婚活支援事業費補助金（上限30万円・令和9年3月末までの事業・区内在住在勤の18歳以上40歳未満の独身男女10人以上・最終受付 令和9年2月26日17時）：葛飾区（ページ番号1039094・令和8年3月24日更新）
// ・令和8年度 地域少子化対策重点推進交付金の区部の実施事業（品川・大田・世田谷・北・板橋・練馬・江戸川）に葛飾区の掲載なし：東京都福祉局（2026年12月15日更新）
// ・TOKYO縁結び（約43,000人・令和8年12月15日時点、入会条件、登録料11,000円で2年間）：TOKYOふたりSTORY「AIマッチングシステム」。月会費等なし・実店舗なし：同「よくあるご質問」。お試し結婚相談：同ページ
// ・民間22社の1年総額（成婚料込み）：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）
// ・婚姻件数・出生数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（13東京都）「13122葛飾区」行
//   e-Stat statInfId 2019=000031981469 / 2020=000032118492 / 2021=000032235733 / 2022=000040101486 / 2023=000040207079 / 2024=000040320341 / 2025=000040503605（fileKind=1）
//   増減率・23区中の順位・減少率の順位は当サイト算出（vital_rows.csv・scripts/vital.py）
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係「不詳」）で当サイト算出（census_rows.csv・census_calc.csv）

const IBJ_LIST_URL = "https://www.ibjapan.com/area/tokyo/katsushika/";
const ibj = (id: string) => `https://www.ibjapan.com/area/tokyo/${id}/`;
const KATSU = "https://www.city.katsushika.lg.jp";
const KATSU_EVENT_URL = `${KATSU}/event/1000107/1038929.html`;
const KATSU_HOJO_URL = `${KATSU}/kosodate/1000056/1023387/1039094.html`;
const KATSU_KYOSAI_URL = `${KATSU}/business/1000011/1030233/1000070/1035957.html`;
const HOT_SUNNY_URL = "https://hot-time.net/shop_sunny_marriage.html";
const HOT_IVISION_URL = "https://hot-time.net/shop_i_vision.html";
const HOT_GRANPAZ_URL = "https://hot-time.net/shop_granpaz_partners.html";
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

// IBJの葛飾区のページに掲載された8件の代表プラン（2026-12-20・税込・1年総額の低い順）。init は入会時初期費用
const agencies = [
  { name: "LoveLaughBridal（エル・エル・ブライダル）", id: "74787", access: "金町駅 徒歩15分以上（水元）", plan: "じっくりコース（お見合い料1回2,200円）", init: 40000, month: 8500, fee: 160000 },
  { name: "こちら葛飾区結婚相談所", id: "91239", access: "新宿近辺（葛飾区）", plan: "スタンダードプラン（初月の月会費込み）", init: 100000, month: 10000, fee: 150000 },
  { name: "縁活さんぽ", id: "45595", access: "東立石近辺", plan: "通常プラン", init: 77000, month: 12000, fee: 220000 },
  { name: "True Harmony", id: "25167", access: "南水元近辺", plan: "婚活応援プラン", init: 80000, month: 16000, fee: 220000 },
  { name: "結婚相談室 おれんじはうす", id: "99270", access: "亀有駅 徒歩5分", plan: "地元男子応援コース（葛飾区・足立区在住在勤の男性向け）", init: 77000, month: 16500, fee: 231000 },
  { name: "F marriage", id: "64358", access: "立石近辺", plan: "スタンダードプラン", init: 88000, month: 16500, fee: 220000 },
  { name: "サニー結婚相談所", id: "62261", access: "新小岩駅 徒歩14分（奥戸）", plan: "スタンダードプラン（お見合い料5,000円）", init: 18000, month: 8000, fee: 400000 },
  { name: "ラ・セレヴィーナ", id: "16871", access: "金町駅 徒歩2分", plan: "エグゼクティブコースA（女性向け・初月の月会費込み）", init: 169980, month: 15980, fee: 162800 },
];

// 同じ8件のうち、年齢・地域・属性などの条件がつくプラン（IBJ掲載額）
const condPlans = [
  { name: "こちら葛飾区結婚相談所", plan: "アンダー25応援プラン", cond: "25歳以下", init: 50000, month: 5000, fee: 75000 },
  { name: "LoveLaughBridal", plan: "シングルお子様応援コース（お見合い料1,500円）", cond: "18歳以下の子どもがいるひとり親", init: 30000, month: 6500, fee: 100000 },
  { name: "サニー結婚相談所", plan: "葛飾区福利共催プラン", cond: "葛飾区の提供する会員限定サービス（IBJの記載）", init: 50000, month: 8000, fee: 100000 },
  { name: "F marriage", plan: "20代婚活応援プラン", cond: "20代", init: 60500, month: 11000, fee: 165000 },
  { name: "縁活さんぽ", plan: "他社様かけもちプラン", cond: "他社からの乗り換え・併用（他社の会員画面を提示）", init: 22000, month: 12000, fee: 220000 },
  { name: "True Harmony", plan: "25歳以下の応援プラン", cond: "25歳以下", init: 75000, month: 15000, fee: 185000 },
  { name: "F marriage", plan: "葛飾ハッピーご縁プラン", cond: "葛飾区在住", init: 71500, month: 16500, fee: 187000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（13東京都）
const trend = [
  { year: 2019, ward: 2464, birth: 3160, kubu: 67298, tokyo: 86059 },
  { year: 2020, ward: 2090, birth: 3132, kubu: 57796, tokyo: 73931 },
  { year: 2021, ward: 1966, birth: 2888, kubu: 54381, tokyo: 69813 },
  { year: 2022, ward: 2183, birth: 2916, kubu: 59211, tokyo: 75179 },
  { year: 2023, ward: 2012, birth: 2613, kubu: 56920, tokyo: 71774 },
  { year: 2024, ward: 2134, birth: 2695, kubu: 61219, tokyo: 76441 },
  { year: 2025, ward: 2178, birth: 2724, kubu: 63920, tokyo: 79510 },
];

// 令和2年国勢調査 第4-3表から算出（未婚者数は葛飾区）
const census = [
  { age: "25〜29歳", uM: 8459, uF: 7916, wM: "75.5%", wF: "66.8%", kM: "77.0%", kF: "69.5%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 5828, uF: 4505, wM: "48.2%", wF: "37.5%", kM: "48.7%", kF: "40.9%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 4548, uF: 3056, wM: "34.2%", wF: "23.3%", kM: "34.0%", kF: "27.6%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 4339, uF: 2780, wM: "29.2%", wF: "19.6%", kM: "28.3%", kF: "23.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 5094, uF: 3269, wM: "29.4%", wF: "19.5%", kM: "27.5%", kF: "22.5%", jM: "27.2%", jF: "17.6%" },
];

const COST_MEDIAN = 399200;

export const metadata: Metadata = {
  title: "葛飾区の結婚相談所｜区内8件の1年総額は中央値499,000円、区民向けプランと区の婚活イベント",
  description:
    "葛飾区の結婚相談所を探す方向けに、IBJに掲載された区内8件の料金を集計しました（成婚料込みの1年総額は302,000〜524,540円・中央値499,000円）。区在住・在勤の方向けの割引プラン、区主催の婚活イベント、婚姻件数と未婚率も公式情報で整理しています。",
  alternates: { canonical: "/knowledge/katsushika/" },
};

const faqs = [
  {
    q: "葛飾区内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの葛飾区のページに掲載されている8件の代表プランについて、入会時初期費用・月会費12か月分・成婚料を合計した1年総額は302,000円〜524,540円、中央値は499,000円です（当サイト算出・税込）。成婚料を除いた1年の活動費は114,000円〜361,740円（中央値246,500円）で、成婚料は150,000円〜400,000円と相談所による差が大きくなっています。お見合い料やオプションは含まないため、入会前に各相談所で最新の料金をご確認ください。",
  },
  {
    q: "葛飾区に住んでいる、または区内で働いていると安くなる相談所はありますか？",
    a: "IBJの掲載では、F marriageの「葛飾ハッピーご縁プラン」（葛飾区在住の方限定・1年総額456,500円）と、おれんじはうすの「地元男子応援コース」（葛飾区・足立区在住在勤の方向け）があります。また、葛飾区中小企業勤労者福利共済会（区内の中小企業で働く方などが入会金200円・月500円で加入）の会員は、指定店のサニー結婚相談所・アイビジョン・グランパスパートナーズを会員料金で利用できます。サニー結婚相談所の共済会員向け割引プランは初期費用50,000円・月会費5,000円・成婚料50,000円です。",
  },
  {
    q: "葛飾区が主催する婚活イベントはありますか？",
    a: "あります。2026年は9月13日にテクノプラザかつしかで、20歳以上40歳未満の独身の方を対象に、男女各20名・参加費3,000円の婚活イベントが開かれました（区在住・在勤の方は先行して申込みが可能）。2026年12月20日時点で、区の公式サイトに次回の開催は掲載されていません。区は婚活イベントを開く団体に上限30万円の補助も行っており、2027年3月末までに実施する事業が対象です。",
  },
  {
    q: "TOKYO縁結びは葛飾区民でも使えますか？",
    a: "使えます。結婚を希望する18歳以上の独身の方で、都内に在住・在勤・在学していれば入会できます。登録料11,000円（税込）で活動開始の翌月1日から2年間利用でき、月会費・お見合い料・成婚料はかかりません。完全オンラインのサービスのため、区内に窓口はありません。",
  },
  {
    q: "葛飾区は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査では、葛飾区の25〜39歳の未婚者は男性18,835人、女性15,477人で、男性は女性の1.22倍です（当サイト算出）。同じ計算で特別区部は1.08倍、東京都は1.11倍で、葛飾区は都内の平均より男性の割合が高くなっています。女性の未婚率は25〜49歳のすべての年代で特別区部を下回っています。",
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
  headline: "葛飾区の結婚相談所：IBJに掲載された区内8件の料金の集計、区民向けの割引プラン、区の婚活イベント、婚姻件数と未婚率",
  description:
    "IBJに掲載された葛飾区内の結婚相談所8件の料金と所在地、区在住・在勤の方や共済会員向けの割引プラン、葛飾区の婚活イベントと補助金、東京都のTOKYO縁結び、人口動態統計の婚姻件数、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/katsushika/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "葛飾区の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/katsushika/" },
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

export default function KnowledgeKatsushika() {
  const y = agencies.map(yearly);
  const w = agencies.map(withFee);
  const yMin = Math.min(...y);
  const yMax = Math.max(...y);
  const yMed = median(y);
  const wMin = Math.min(...w);
  const wMax = Math.max(...w);
  const wMed = median(w);
  const under = w.filter((t) => t < COST_MEDIAN).length;
  const sunny = agencies.find((a) => a.id === "62261")!;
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
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "葛飾区の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          葛飾区の結婚相談所：IBJ加盟の区内8件の1年総額は中央値499,000円、区民向けの割引プランと区の婚活イベント
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月20日（相談所の料金、区・共済会・東京都の制度は同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />葛飾区内のIBJ加盟の相談所は8件で、1年以内に成婚した場合の総額の中央値は499,000円です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの葛飾区のページに掲載された<strong>8件</strong>について、入会時初期費用・月会費12か月分・成婚料の合計は<strong>{yen(wMin)}〜{yen(wMax)}（中央値{yen(wMed)}）</strong>でした。成婚料を除いた1年の活動費は{yen(yMin)}〜{yen(yMax)}で、活動費が最も低い相談所は成婚料が400,000円と最も高く、安さの内訳は相談所ごとに異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>区民向けの料金があります。<strong>葛飾区在住の方限定</strong>のプラン（F marriage）、葛飾区・足立区在住在勤の男性向けのコース（おれんじはうす）のほか、<strong>葛飾区中小企業勤労者福利共済会</strong>の会員は指定店3件を会員料金で利用できます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>葛飾区は<strong>区主催の婚活イベント</strong>（2026年9月13日・参加費3,000円・男女各20名）を開き、婚活イベントを開く団体への補助（上限30万円）も行っています。2026年12月20日時点で次回のイベントは告知されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の婚姻件数は<strong>{num(last.ward)}件</strong>で、2019年から{Math.abs(Number(pct(first.ward, last.ward)))}%減と23区で3番目に大きい減少でした。25〜39歳の未婚者は男性が女性の<strong>{(men / women).toFixed(2)}倍</strong>で、特別区部（1.08倍）より男性の割合が高い地域です。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>葛飾区で使える婚活の場と費用の一覧</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場</th><th className={th}>費用</th><th className={th}>対象・出会い方</th><th className={th}>2026年12月20日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>区内の結婚相談所<br />（IBJ掲載の8件）</td><td className={td}>1年総額 {yen(wMin)}〜{yen(wMax)}（成婚料込み）</td><td className={td}>担当者の支援を受けてIBJの会員とお見合いをする</td><td className={td}>8件とも掲載中</td></tr>
                  <tr className={tr}><td className={td}>共済会の指定店<br />（葛飾区中小企業勤労者福利共済会）</td><td className={td}>共済会 入会金200円・月500円＋相談所の会員料金</td><td className={td}>区内の中小企業で働く方・事業主、区内在住で中小企業に勤める方</td><td className={td}>結婚相談所の指定店3件を掲載</td></tr>
                  <tr className={tr}><td className={td}>葛飾区婚活イベント</td><td className={td}>参加費3,000円</td><td className={td}>20歳以上40歳未満の独身の方。セミナーと1対1のトーク</td><td className={td}>9月13日に開催済み。次回の告知なし</td></tr>
                  <tr className={tr}><td className={td}>TOKYO縁結び<br />（東京都）</td><td className={td}>登録料11,000円（2年間）</td><td className={td}>都内在住・在勤・在学の18歳以上。AIの紹介と自分での検索</td><td className={td}>受付中。公式サイトに停止の告知なし</td></tr>
                  <tr className={tr}><td className={td}>お試し結婚相談<br />（東京都・JMIC）</td><td className={td}>無料</td><td className={td}>TOKYO縁結びの会員が加盟相談所のサービスを体験</td><td className={td}>2027年3月31日まで。毎月111名・先着順</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都葛飾区のおすすめ結婚相談所一覧」</a>・<a href={KATSU_KYOSAI_URL} {...ext}>葛飾区「中小企業勤労者福利共済」</a>・<a href={KATSU_EVENT_URL} {...ext}>葛飾区「婚活イベントを開催します！」</a>・<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>（いずれも2026年12月20日確認）。1年総額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>葛飾区内の結婚相談所8件の料金（当サイト集計）</h2>
          <div className={body}>
            <p>
              IBJの公式サイトで葛飾区に所在するとして掲載されている相談所は、2026年12月20日時点で8件です。各相談所のページの料金プラン（全17プラン）を当サイトで集計しました。「1年総額」は入会時初期費用・月会費12か月分・成婚料の合計で、1年以内に成婚して退会した場合の目安です。プランが複数ある相談所は、年齢・地域・属性などの条件がないプランのうち成婚料を除いた活動費が最も低いものを使いました。掲載プランが1つだけの2件は、そのプランを使っています。並びは1年総額の低い順で、サービスの評価を示すものではありません。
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
              8件の中央値は、入会時初期費用78,500円、月会費13,990円、成婚料220,000円、成婚料を除いた1年の活動費{yen(yMed)}でした。葛飾区の8件で目立つのは、成婚料の幅が150,000円から400,000円まで広いことです。サニー結婚相談所のスタンダードプランは、1年の活動費が{yen(yearly(sunny))}と8件で最も低い一方、成婚料が{yen(sunny.fee)}のため、1年以内に成婚した場合の総額は{yen(withFee(sunny))}になり、総額の約{Math.round((sunny.fee / withFee(sunny)) * 100)}%を成婚料が占めます。成婚するまでの期間が長くなるほど、月会費の低い相談所の負担は相対的に軽くなります。比較するときは、活動費と成婚料を分けて見ることをおすすめします。
            </p>
            <p>
              全国展開の相談所と比べる場合は、当サイトが公式サイトで料金を確かめた<Link href="/knowledge/cost/" className="underline">22社の1年総額（成婚料込み・中央値{yen(COST_MEDIAN)}、125,400円〜807,400円）</Link>が目安になります。葛飾区内8件の中央値{yen(wMed)}はこれを約{Math.round((wMed - COST_MEDIAN) / 10000)}万円上回り、{yen(COST_MEDIAN)}未満は8件中{under}件（LoveLaughBridal・こちら葛飾区結婚相談所）でした。
            </p>
            <p>
              IBJの一覧で最寄り駅の記載があるのは4件で、JR常磐線の金町駅が2件（徒歩2分・徒歩15分以上）、亀有駅が1件、JR総武線の新小岩駅が1件（徒歩14分）です。残りの4件は町名までの記載です。このうちF marriageは、公式サイトで京成線青砥駅から徒歩7分・京成立石駅から徒歩9分の所在地を示し、出張型の面談を案内しています。IBJのページでは8件ともオンライン面談に対応し、うち7件は出張面談も可能としているため、所在地と面談場所が異なる場合があります。
            </p>
            <p>
              表の金額の読み方について、2点補足します。こちら葛飾区結婚相談所とラ・セレヴィーナは、IBJのページで入会時初期費用に初月の月会費が含まれると記載しています。おれんじはうすも、公式サイトで入会当月の月会費はかからないと案内しています。この3件は、表の1年総額より月会費1か月分（10,000円・15,980円・16,500円）低くなる可能性があります。また、LoveLaughBridalのじっくりコースとサニー結婚相談所のスタンダードプランは、お見合い1回ごとに料金がかかります（LoveLaughBridalは公式サイトで1か月の上限8,800円と案内）。
            </p>
            <p>年齢・地域・属性などの条件がつくプランは次のとおりです（IBJの掲載額）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>条件</th><th className={th}>入会時初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {condPlans.map((p) => (
                    <tr key={p.name + p.plan} className={tr}><td className={td}>{p.name}<br /><span className="text-xs text-[#2C2C2C]/55">{p.plan}</span></td><td className={td}>{p.cond}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              25歳以下を対象とするプランは2件、20代を対象とするプランは1件にあり、こちら葛飾区結婚相談所のアンダー25応援プランは1年総額185,000円と、8件の全プランで最も低い金額です。ひとり親の方の婚活は<Link href="/knowledge/single-mother/" className="underline">シングルマザーの婚活</Link>・<Link href="/knowledge/single-father/" className="underline">シングルファザーの再婚</Link>でも整理しています。
            </p>
            <p>
              各相談所のIBJのページには、料金情報が「最新ではない可能性があります」との注記があります。そこで、公式サイトに料金ページがある4件について金額を突き合わせました。F marriage（3プラン）とLoveLaughBridal（3コース）は、IBJの掲載額と同じ金額です。おれんじはうすは、入会時初期費用77,000円が一致しました（月会費と成婚料は公式ページの本文では確認できませんでした）。サニー結婚相談所は、公式サイトのスタンダードプランが同じ数字（18,000円・8,000円・400,000円）ですが「税別」と表記されており、IBJの「税込」と表記が異なります。税別が正しい場合、税込の金額は1割高くなります。同社の公式サイトには、IBJに掲載のないサブスクリプションプラン（初期費用・成婚料なし、月会費30,000円・税別）も掲載されています。入会前の無料相談で、税込の金額とお見合い料の有無を書面で確認するのが確実です。
            </p>
            <p className={note}>出典：<a href={IBJ_LIST_URL} {...ext}>IBJ「東京都葛飾区のおすすめ結婚相談所一覧」</a>と各相談所ページ、<a href="https://www.f-marriage.jp/plan" {...ext}>F marriage</a>・<a href="https://www.ll-bridal.jp/service/index.html" {...ext}>LoveLaughBridal</a>・<a href="https://orange-house-m.com/admission" {...ext}>おれんじはうす</a>・<a href="http://katsushika-sunny.com/content1.html" {...ext}>サニー結婚相談所</a>の公式料金ページ（いずれも2026年12月20日確認）。8件はIBJの加盟店に限った集計で、他の連盟だけに加盟する区内の相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>区内で働く方が使える共済会の指定店割引</h2>
          <div className={body}>
            <p>
              葛飾区中小企業勤労者福利共済会は、区内の中小企業で働く方の福利厚生のための団体で、区の産業経済課が案内しています。入会できるのは、区内の中小企業の事業所や商店で働く従業員と事業主（区外在住の方も可）と、区内在住で中小企業や商店に勤める従業員です。入会金は1人200円、会費は月500円です。共済会のサイト「ほっと・たいむ葛飾」には、指定店として結婚相談所3件の会員料金が掲載されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>指定店・プラン</th><th className={th}>会員料金（税込）</th><th className={th}>1年で成婚した場合の目安</th><th className={th}>利用できる方</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>サニー結婚相談所（奥戸）<br /><span className="text-xs text-[#2C2C2C]/55">割引プラン</span></td><td className={td}>初期費用50,000円・月会費5,000円・成婚料50,000円（お見合い費無料）</td><td className={`${td} font-medium`}>{yen(50000 + 5000 * 12 + 50000)}</td><td className={td} rowSpan={2}>会員と2親等以内の親族</td></tr>
                  <tr className={tr}><td className={td}>サニー結婚相談所（奥戸）<br /><span className="text-xs text-[#2C2C2C]/55">月定額割引プラン</span></td><td className={td}>入会金9,800円・月会費13,800円（お見合い費・成婚料無料）</td><td className={`${td} font-medium`}>{yen(9800 + 13800 * 12)}</td></tr>
                  <tr className={tr}><td className={td}>アイビジョン（新宿区）<br /><span className="text-xs text-[#2C2C2C]/55">Bプラン（固定）</span></td><td className={td}>入会金16,500円（通常の半額）・月会費14,300円（お見合い成立月3回まで込み）・成婚料77,000円</td><td className={`${td} font-medium`}>{yen(16500 + 14300 * 12 + 77000)}</td><td className={td}>会員本人または2親等以内の家族で、独身の20歳以上の方</td></tr>
                  <tr className={tr}><td className={td}>グランパスパートナーズ（オンライン型）<br /><span className="text-xs text-[#2C2C2C]/55">スタンダードプラン</span></td><td className={td}>初期費用110,000円から5,000円割引・月会費13,200円・成婚料220,000円</td><td className={`${td} font-medium`}>{yen(105000 + 13200 * 12 + 220000)}</td><td className={td}>会員</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              サニー結婚相談所の共済会向けページでは、障害のある方、前年の個人所得が400万円以下の方、日本に定住して15年以内の方は、該当する条件1つにつき利用料が1割免除されると案内しています。利用時は共済会の会員証の提示が必要です。なお、IBJの同社のページに掲載された「葛飾区福利共催プラン」（初期費用50,000円・月会費8,000円・成婚料100,000円）は共済会のページの金額と異なるため、どちらが現行か入会前に確認する必要があります。アイビジョンには、月会費8,580円でお見合い成立ごとに5,500円がかかるAプランもあります。
            </p>
            <p className={note}>出典：<a href={KATSU_KYOSAI_URL} {...ext}>葛飾区「中小企業勤労者福利共済」（令和6年7月4日更新）</a>・ほっと・たいむ葛飾「指定店」<a href={HOT_SUNNY_URL} {...ext}>サニー結婚相談所</a>・<a href={HOT_IVISION_URL} {...ext}>アイビジョン</a>・<a href={HOT_GRANPAZ_URL} {...ext}>グランパスパートナーズ</a>（いずれも2026年12月20日確認）。1年の目安は初期費用＋月会費12か月分＋成婚料で当サイトが算出し、共済会の会費は含みません。アイビジョンの所在地は同社公式サイトの記載です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>葛飾区の婚活イベントと団体への補助</h2>
          <div className={body}>
            <p>
              葛飾区は、子育て政策課が担当する区主催の婚活イベントを開いています。2026年の回は9月13日（日）の午後1時から5時30分まで、テクノプラザかつしかで行われました。対象は結婚を希望する20歳以上40歳未満の独身の方で、定員は男女各20名、参加費は3,000円です。会話のコツを学ぶミニセミナー、レクリエーション、1対1のトークタイム、軽食つきのフリータイムという構成で、プロの仲人がサポートすると案内されていました。申込みは葛飾区在住・在勤の方が7月17日から、それ以外の方が8月7日からで、区民が先に申し込める仕組みです。当日は顔写真付きの身分証明書と独身証明書の原本が必要でした。
            </p>
            <p>
              このページは2026年12月20日時点で「このイベントは終了しました」と表示されており、次回の日程は区の公式サイトにも、東京都のTOKYO八結び イベントカレンダーにも掲載されていません。広報かつしか令和7年6月25日号にも同じページにつながる「婚活イベント」の記事があり、令和7年にも区の婚活イベントが案内されていました。
            </p>
            <p>
              あわせて区は、結婚を希望する若者向けの婚活イベントを開く団体に、経費の一部を補助しています（葛飾区婚活支援事業費補助金）。対象は2027年3月末までに実施し、区内在住または在勤の18歳以上40歳未満の独身男女が10人以上参加する見込みのあるイベントで、上限額は30万円です。飲食代や景品は対象外で、申請は事業開始の1か月前まで、最終受付は2027年2月26日17時です。区内で民間や地域団体の婚活イベントが増える可能性があるため、区の公式サイトや広報かつしかを確認しておくとよいでしょう。
            </p>
            <p>
              なお、東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業に、葛飾区の事業は掲載されていません。上記のイベントと補助金は、この交付金とは別に区が実施しているものです。結婚新生活支援事業（新婚世帯の住居費などの補助）の案内は、区の公式サイトで確認できませんでした。
            </p>
            <p className={note}>出典：<a href={KATSU_EVENT_URL} {...ext}>葛飾区「婚活イベントを開催します！」（令和8年7月17日更新）</a>・<a href={KATSU_HOJO_URL} {...ext}>葛飾区「婚活イベントを行う団体に事業費を補助します」（令和8年3月24日更新）</a>・<a href={CALENDAR_URL} {...ext}>TOKYOふたりSTORY「TOKYO八結び イベントカレンダー」</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年12月15日更新）</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>葛飾区民も使える東京都の制度（TOKYO縁結び・お試し結婚相談）</h2>
          <div className={body}>
            <p>
              東京都のAIマッチングシステム「TOKYO縁結び」は、都内に在住・在勤・在学する18歳以上の独身の方が入会できます。費用は登録料11,000円（税込）のみで、活動開始の翌月1日から2年間使えます。月会費・お見合い料・成婚料はかかりませんが、写真撮影や書類の取得などの費用は自己負担です。窓口はなく、入会後の相談はZoom・メール・電話で受け付けています。公式サイトでは、累計入会申込数を約43,000人（2026年12月15日時点）と公表しています。
            </p>
            <p>
              TOKYO縁結びの会員は、東京都と日本結婚相手紹介サービス協議会（JMIC）が実施する「お試し結婚相談」で、加盟相談所のサービスを無料で体験できます。期間は2027年3月31日まで、全888人（毎月111名・先着順、1人1回）で、お見合い1回を含むAコースと、婚活相談・プロフィール作成のBコースがあります。区内の相談所の料金は先の表のとおり幅があるため、入会前に相談所の支援の進め方を知る機会として使えます。
            </p>
            <p>
              2026年12月は他県の結婚支援システムで停止が続いていますが、TOKYOふたりSTORYの公式サイトのお知らせに、12月20日時点でTOKYO縁結びの停止の告知はありませんでした。
            </p>
            <p className={note}>出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={FS_TOP_URL} {...ext}>同 トップページ</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>葛飾区の婚姻件数：2019年から11.6%減、2021年を底に回復</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>葛飾区 婚姻件数</th><th className={th}>葛飾区 出生数</th><th className={th}>都区部 婚姻件数</th><th className={th}>東京都 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.ward)}件</td><td className={td}>{num(t.birth)}人</td><td className={td}>{num(t.kubu)}件</td><td className={td}>{num(t.tokyo)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              葛飾区の婚姻件数は、2019年の{num(first.ward)}件から2021年の{num(low.ward)}件まで減り、2025年は{num(last.ward)}件でした。2021年からは{pct(low.ward, last.ward)}%増えていますが、2019年と比べると{Math.abs(Number(pct(first.ward, last.ward)))}%減で、都区部全体（{Math.abs(Number(pct(first.kubu, last.kubu)))}%減）の2倍以上の減少率です。23区で比べると、2019年からの減少率は豊島区（14.1%）・渋谷区（13.4%）に次いで3番目に大きく、隣接する足立区（5.9%減）・江戸川区（6.0%減）より減少が目立ちます（当サイト算出）。2025年の件数は23区中16番目でした。
            </p>
            <p>
              出生数は2019年の3,160人から2023年の2,613人まで減り、2025年は2,724人でした。婚姻件数は届出時の住所で数えるため、区外の相談所やイベントで出会った方も含まれます。件数の増減には人口や年齢構成の変化も影響するため、区内での出会いやすさを直接示すものではありません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（13東京都）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月20日確認）。増減率・順位は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>葛飾区の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>葛飾区の未婚者（男性／女性）</th><th className={th}>葛飾区の未婚率（男性／女性）</th><th className={th}>特別区部（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.wM}／{c.wF}</td><td className={td}>{c.kM}／{c.kF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査をもとに算出すると、葛飾区の女性の未婚率は25〜49歳のすべての年代で特別区部を下回り、35〜39歳では4.3ポイント低くなっています。男性は25〜34歳では特別区部より低いものの、40〜49歳では特別区部・全国の値を上回りました（45〜49歳は29.4%で、特別区部より1.9ポイント高い）。
            </p>
            <p>
              25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の{(men / women).toFixed(2)}倍です。同じ計算で特別区部は1.08倍、東京都は1.11倍、全国は1.29倍で、葛飾区は都内では未婚の男性の割合が高い地域といえます。区内の相談所の会員構成はこの統計からは分からないため、入会前の面談で同年代の会員の状況を確認すると参考になります。全国の傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月20日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>ラ・セレヴィーナ・縁活さんぽ・True Harmony・こちら葛飾区結婚相談所の公式料金は、当サイトでは照合していません（ラ・セレヴィーナの公式料金ページは本文に金額の記載がなく、縁活さんぽ・True Harmony・こちら葛飾区結婚相談所はIBJのページに公式サイトの記載がありません）。ラ・セレヴィーナの男性向けコースの料金はIBJに掲載されていません。</li>
              <li>サニー結婚相談所の料金が税込か税別か、また「葛飾区福利共催プラン」と共済会の割引プランのどちらが現行かは、公開情報では確定できませんでした。</li>
              <li>葛飾区の次回の婚活イベントの日程、葛飾区婚活支援事業費補助金を使って開かれるイベントの予定は、2026年12月20日時点で公表されていません。</li>
              <li>葛飾区独自の結婚新生活支援事業や、民間の相談所の費用の助成は、区の公式サイトで確認できませんでした。</li>
              <li>IBJ以外の連盟だけに加盟する区内の相談所の数と、TOKYO縁結びの会員のうち葛飾区在住の方の人数は、公式情報では確認できませんでした。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kitasenju/" className={pill}>北千住（足立区）の結婚相談所</Link>
            <Link href="/knowledge/ueno/" className={pill}>上野の結婚相談所</Link>
            <Link href="/knowledge/nerima/" className={pill}>練馬区の結婚相談所</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/20s/" className={pill}>20代の婚活</Link>
            <Link href="/knowledge/single-mother/" className={pill}>シングルマザーの婚活</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
            <Link href="/knowledge/koto/" className={pill}>江東区の結婚相談所と料金</Link>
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

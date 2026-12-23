import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-20 確認）。
// ・IBJ 加盟相談所：IBJ「埼玉県越谷市のおすすめ結婚相談所一覧」https://www.ibjapan.com/area/saitama/koshigaya/（相談所数8件）と
//   各相談所ページ https://www.ibjapan.com/area/saitama/<加盟番号>/ の料金プラン（8件・15プラン）。
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（成婚料込み。お見合い料・オプション・更新料は含まない。兄弟ページ fujisawa・nerima と同じ定義）。
//   各相談所の代表値は「プラン名に年代などの条件が書かれていないプラン」のうち1年総額が最も低いもの（条件語：20代・30代・U29・29歳・39歳・シングル・限定）。
//   中央値は8件の4番目と5番目の平均（440,000 + 462,000）÷ 2 = 451,000円。
//   元の行：ibj_plans.csv（全15プラン）・ibj_shop_summary.csv（代表値）。scripts/ibjplans.py・agg.py
// ・公式サイトとの照合：結婚相談室 恵（megumi4122.com）・婚活サロン エコル（ecole.hp.peraichi.com/plan）・ミナ婚（laketown-minakon.com/service-price）・
//   Filo（filo-saitama.com/service-price、headless）。マリエ（marie-marriage.jp）は接続できず未照合。
// ・SAITAMA出会いサポートセンター（恋たま）：トップ（成婚退会773・お見合い47,791・交際18,294）・入会金・条件・よくあるご質問・ご利用の流れ・
//   センターへのアクセス・運営協議会 会員一覧（市町村会員の地図 map.jpg で越谷市が会員表示）・お知らせ（2026.12.17 定員間近、2026.10.30 12月出張登録会、2026.12.01 2027年1月出張登録会、2026.04.23 20代キャンペーン）
// ・埼玉県「若者の出会い交流イベント」（ページ番号285486、2026年12月15日掲載）
// ・埼玉県「令和8年度地域少子化対策重点推進交付金活用事業」（2026年6月16日掲載）・「令和7年度…」（2026年4月1日掲載）：越谷市の掲載なし
// ・越谷市「婚活まんまるバスツアーを開催します（令和7年11月15日開催）」（ページ番号108509、2025年10月9日更新）：
//   2026年12月20日時点で404。Wayback Machine 2026年8月15日保存版で内容を確認
// ・越谷市議会「議会だより 230号」6〜7ページ（2025年11月1日号、ページ番号110738）：婚活・出会いの支援に関する一般質問と市長答弁
// ・婚姻件数・離婚件数・出生数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（11埼玉県）e-Stat 各年CSV（fileKind=1）
//   2019=000031981467 / 2020=000032118490 / 2021=000032235731 / 2022=000040101484 / 2023=000040207077 / 2024=000040320339 / 2025=000040503603
//   元の行：vital_rows.csv（scripts/vital.py）。増減率・割合・順位は当サイト算出。
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出（census_rows.csv・census_calc.csv）
// ・民間22社の1年総額：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const IBJ_CITY_URL = "https://www.ibjapan.com/area/saitama/koshigaya/";
const ibjShopUrl = (id: string) => `https://www.ibjapan.com/area/saitama/${id}/`;
const KOITAMA_URL = "https://koitama.jp/";
const KOITAMA_TERM_URL = "https://koitama.jp/term/";
const KOITAMA_FAQ_URL = "https://koitama.jp/faq/";
const KOITAMA_FLOW_URL = "https://koitama.jp/flow/";
const KOITAMA_ACCESS_URL = "https://koitama.jp/access/";
const KOITAMA_MEMBER_URL = "https://koitama.jp/member/";
const KOITAMA_FULL_URL =
  "https://koitama.jp/topics/%e3%80%90%e5%8b%9f%e9%9b%86%e5%ae%9a%e5%93%a1%e9%96%93%e8%bf%91%e3%80%9120%e4%bb%a3%e9%99%90%e5%ae%9a%ef%bc%81%e5%88%a9%e7%94%a8%e7%99%bb%e9%8c%b2%e6%96%99%e7%84%a1%e6%96%99%e3%82%ad%e3%83%a3%e3%83%b3/";
const KOITAMA_CAMPAIGN_URL =
  "https://koitama.jp/topics/20%e4%bb%a3%e9%99%90%e5%ae%9a-%e5%88%a9%e7%94%a8%e7%99%bb%e9%8c%b2%e6%96%99%e7%84%a1%e6%96%99%e3%82%ad%e3%83%a3%e3%83%b3%e3%83%9a%e3%83%bc%e3%83%b3/";
const KOITAMA_DEC_URL =
  "https://koitama.jp/topics/2026%e5%b9%b41%e6%9c%88%e5%87%ba%e5%bc%b5%e7%99%bb%e9%8c%b2%e4%bc%9a%e3%82%92%e9%96%8b%e5%82%ac%e3%81%97%e3%81%be%e3%81%99/";
const KOITAMA_JAN_URL =
  "https://koitama.jp/topics/2027%e5%b9%b41%e6%9c%88%e5%87%ba%e5%bc%b5%e7%99%bb%e9%8c%b2%e4%bc%9a%e3%82%92%e9%96%8b%e5%82%ac%e3%81%97%e3%81%be%e3%81%99/";
const PREF_EVENT_URL = "https://www.pref.saitama.lg.jp/a0607/kekkon/wakamononodeaikouryuu.html";
const PREF_R8_URL = "https://www.pref.saitama.lg.jp/a0607/kekkon/r8koufukin.html";
const PREF_R7_URL = "https://www.pref.saitama.lg.jp/a0607/kekkon/koufukin.html";
const CITY_KONIN_URL = "https://www.city.koshigaya.saitama.jp/kurashi_shisei/kurashi/konin/index.html";
const BUS2025_WB_URL =
  "https://web.archive.org/web/20260815130434/https://www.city.koshigaya.saitama.jp/kurashi_shisei/shisei/boshu/boshusonota/bus-tour2025.html";
const GIKAI_URL = "https://www.city.koshigaya.saitama.jp/gikai/dayori/2025/230-6-7.html";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503603";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981467";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJ掲載の越谷市内8件。各相談所の代表プラン（上記の規則）。omiai は IBJ 掲載のお見合い料（"" は掲載なし）
const shops = [
  { id: "54459", name: "Filo（フィーロ）", area: "東越谷付近", plan: "ライトプラン", ini: 82500, mo: 5500, se: 220000, omiai: "5,000円" },
  { id: "39043", name: "unity", area: "越谷駅 徒歩13分", plan: "プランA", ini: 66000, mo: 13000, se: 200000, omiai: "" },
  { id: "03351", name: "結婚相談所 マリエ", area: "せんげん台駅 徒歩1分", plan: "スタンダードプラン", ini: 77000, mo: 11000, se: 220000, omiai: "0円" },
  { id: "78424", name: "ベルMe", area: "せんげん台駅 徒歩15分以上", plan: "スタンダードコース", ini: 55000, mo: 11000, se: 253000, omiai: "0円" },
  { id: "43253", name: "婚活サポートオフィス 春祺", area: "レイクタウン付近", plan: "基本", ini: 110000, mo: 11000, se: 220000, omiai: "" },
  { id: "49228", name: "レイクタウン結婚相談所 ミナ婚", area: "レイクタウン付近", plan: "スタンダードプラン", ini: 66000, mo: 16500, se: 220000, omiai: "0円" },
  { id: "22847", name: "婚活サロン エコル", area: "越谷駅 徒歩5分", plan: "成婚サポートコース", ini: 110000, mo: 16500, se: 220000, omiai: "" },
  { id: "77014", name: "結婚相談室 恵（めぐみ）", area: "赤山本町付近", plan: "スタンダードプラン", ini: 130000, mo: 15000, se: 250000, omiai: "0円" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（11埼玉県）
const trend = [
  { year: 2019, city: 1768, divorce: 581, soka: 1215, kasukabe: 909, pref: 33671 },
  { year: 2020, city: 1474, divorce: 553, soka: 1009, kasukabe: 817, pref: 29260 },
  { year: 2021, city: 1435, divorce: 532, soka: 1026, kasukabe: 830, pref: 28345 },
  { year: 2022, city: 1418, divorce: 500, soka: 1048, kasukabe: 765, pref: 28823 },
  { year: 2023, city: 1410, divorce: 518, soka: 1034, kasukabe: 739, pref: 27531 },
  { year: 2024, city: 1455, divorce: 499, soka: 948, kasukabe: 713, pref: 28250 },
  { year: 2025, city: 1354, divorce: 500, soka: 1071, kasukabe: 773, pref: 28316 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は越谷市の未婚者数、率は配偶関係不詳を除いて算出（市／県／全国）
const census = [
  { age: "25〜29歳", cM: 5506, cF: 4998, rM: "69.9%", rF: "60.1%", kM: "74.4%", kF: "64.0%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 3970, cF: 2987, rM: "45.3%", rF: "33.6%", kM: "49.1%", kF: "35.3%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 3284, cF: 2200, rM: "32.6%", rF: "21.2%", kM: "36.2%", kF: "23.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 3397, cF: 2109, rM: "28.5%", rF: "18.5%", kM: "31.3%", kF: "18.8%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 4115, cF: 2388, rM: "28.0%", rF: "16.9%", kM: "30.0%", kF: "17.4%", jM: "27.2%", jF: "17.6%" },
];

export const metadata: Metadata = {
  title: "越谷の婚活｜市内の結婚相談所8件の1年総額は中央値451,000円、恋たまの市民料金と婚姻件数",
  description:
    "越谷市内のIBJ加盟相談所8件の公表料金から成婚料込みの1年総額を計算し、中央値451,000円を算出しました。恋たまの越谷市民向け登録料、6市町の婚活バスツアー、婚姻件数と未婚率も公式情報で掲載しています。",
  alternates: { canonical: "/knowledge/koshigaya/" },
};

const faqs = [
  {
    q: "越谷市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJ公式サイトに掲載されている越谷市内の加盟相談所8件について、年代などの条件がないプランのうち最も安いものの1年総額（入会時初期費用＋月会費12か月分＋成婚料）を当サイトで計算したところ、中央値は451,000円、範囲は368,500円〜560,000円でした。当サイトが料金を確認した全国22社の中央値399,200円を下回ったのは8件中1件です。お見合い料やオプション費用は含んでいません（2026年12月20日確認）。",
  },
  {
    q: "越谷市在住だと恋たまの登録料は安くなりますか？",
    a: "恋たま（SAITAMA出会いサポートセンター）の利用登録料は2年間で一般16,000円、お住まいの市町村やお勤め先が運営協議会の会員の場合は11,000円です。恋たまの「運営協議会 会員一覧」の地図では越谷市が市町村会員として表示されているため、越谷市にお住まいの方は11,000円の対象になると考えられます。登録時点で20〜29歳の方は無料キャンペーンの対象ですが、恋たまは2026年12月17日に「募集定員にまもなく達する見込み」と告知しています。正確な適用は登録の際にご確認ください。",
  },
  {
    q: "越谷市が主催する婚活イベントはありますか？",
    a: "越谷市は、草加市・八潮市・三郷市・吉川市・松伏町とつくる埼玉県東南部都市連絡調整会議の主催で、婚活バスツアーを開いてきました。2025年11月15日の回は、6市町に在住・在勤の24〜42歳の独身の方が対象で、定員は男女各20名、参加費は4,000円でした。2026年12月20日時点では、市の公式サイトで2026年度の開催の案内は確認できず、2025年度の募集ページも表示されなくなっています。",
  },
  {
    q: "越谷市に新婚世帯向けの補助金（結婚新生活支援事業）はありますか？",
    a: "埼玉県が掲載している地域少子化対策重点推進交付金の活用事業の一覧（令和7年度・令和8年度）では、結婚新生活支援事業を行う市町に越谷市は含まれていません。越谷市の公式サイトの「結婚・離婚」の分類でも、該当する制度は見当たりませんでした（2026年12月20日確認）。県の一覧には「下記以外の市町村でも、事業を行っている場合があります」との注記があるため、新居の契約前に市の窓口でもご確認ください。",
  },
  {
    q: "越谷市の婚姻件数は増えていますか、減っていますか？",
    a: "人口動態統計によると、越谷市の婚姻件数は2019年の1,768件から2025年の1,354件へ約23.4%減りました。同じ期間の埼玉県全体の減少率（約15.9%）より大きく、2024年から2025年にかけても1,455件から1,354件へ減っています。2025年の件数は、さいたま市・川口市に次いで県内の市で3番目です。",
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
  headline: "越谷市の婚活の場と費用：市内の結婚相談所8件の料金、恋たまの市民料金、6市町の婚活バスツアー、婚姻件数と未婚率",
  description:
    "越谷市内のIBJ加盟相談所8件の料金の集計、SAITAMA出会いサポートセンター（恋たま）の越谷市民向け登録料、埼玉県東南部6市町の婚活バスツアー、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/koshigaya/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "越谷市の婚活", item: "https://mu-su-bi-ba.com/knowledge/koshigaya/" },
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

export default function KnowledgeKoshigaya() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const mid = totals.length / 2;
  const median = totals.length % 2 === 0 ? (totals[mid - 1] + totals[mid]) / 2 : totals[Math.floor(mid)];
  const below = totals.filter((t) => t < 399200).length;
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
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "越谷市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          越谷市の婚活の場と費用：市内の結婚相談所8件の料金、恋たまの市民料金、6市町の婚活バスツアー、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月20日（料金・イベント・制度の有無は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />越谷市の婚活は、市内の民間相談所と県の恋たまが主な選択肢です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ公式サイトに掲載されている越谷市内の加盟相談所は<strong>8件</strong>です。各相談所の公表料金から成婚料込みの1年総額を計算すると、<strong>中央値は451,000円</strong>（368,500円〜560,000円）で、全国22社の中央値399,200円を下回るのは1件でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>埼玉県の公的な結婚支援センター<strong>「恋たま」</strong>は、越谷市が市町村会員のため<strong>利用登録料11,000円（2年間・一般16,000円）</strong>で使えます。2026年12月20日時点で事業の停止のお知らせはありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市の出会いの事業は、近隣6市町による<strong>婚活バスツアー</strong>（直近の確認できた回は2025年11月15日）です。2026年度の開催と、市の新婚世帯向け補助は公式サイトで確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>越谷市の婚姻件数は2025年に1,354件で、2019年から約23.4%減りました。県全体（約15.9%減）より減り方が大きくなっています。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>越谷市にお住まいの方が利用できる婚活の場</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場</th><th className={th}>費用</th><th className={th}>対象</th><th className={th}>2026年12月20日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={IBJ_CITY_URL} {...ext}>市内のIBJ加盟相談所</a><br />（民間・8件）</td><td className={td}>1年総額の中央値 451,000円（368,500円〜560,000円）</td><td className={td}>各相談所の入会条件による</td><td className={td}>相談所ごとの料金は下の表のとおり</td></tr>
                  <tr className={tr}><td className={td}><a href={KOITAMA_URL} {...ext}>SAITAMA出会いサポートセンター（恋たま）</a><br />（埼玉県の公的な結婚支援センター）</td><td className={td}>利用登録料 11,000円（2年間・越谷市が市町村会員のため）。月会費・紹介料・成婚料なし</td><td className={td}>20歳以上の独身で、県内に在住・在勤または移住を考えている方</td><td className={td}>受付中。20代の登録料無料キャンペーンは「募集定員間近」</td></tr>
                  <tr className={tr}><td className={td}><a href={PREF_EVENT_URL} {...ext}>埼玉県 若者の出会い交流イベント</a></td><td className={td}>県のページに参加費の記載なし</td><td className={td}>県内に在住・在勤・移住を考えている20〜35歳の未婚の方（恋たま登録者は対象外）</td><td className={td}>第3回（2027年1月23日・大宮）を先着順で募集中</td></tr>
                  <tr className={tr}><td className={td}>埼玉県東南部6市町の婚活バスツアー<br />（越谷市・草加市・八潮市・三郷市・吉川市・松伏町）</td><td className={td}>2025年度は4,000円</td><td className={td}>2025年度は6市町に在住・在勤の24〜42歳の独身の方</td><td className={td}>2026年度の案内は市の公式サイトで確認できませんでした</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所<br />（当サイト実査22社）</td><td className={td}>1年総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                  <tr className={tr}><td className={td}>市の新婚世帯向け補助（結婚新生活支援事業）</td><td className={td}>—</td><td className={td}>—</td><td className={td}>県の交付金活用事業の一覧（令和7・8年度）に掲載なし。市の公式サイトでも確認できませんでした</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも2026年12月20日確認）。市内8件と22社の総額は、1年で成婚退会した場合の当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市内の結婚相談所8件の料金を集計しました</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで越谷市の加盟相談所を調べたところ、2026年12月20日時点で{shops.length}件が掲載されていました。各相談所のページに掲載された料金プラン（計15プラン）から、1年間活動して成婚した場合の総額を「入会時初期費用＋月会費×12か月＋成婚料」で計算しています。相談所ごとに、プラン名に年代などの条件が書かれていないプランのうち、総額が最も低いものを代表値としました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>所在地の目安</th><th className={th}>プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={td}><a href={ibjShopUrl(s.id)} {...ext}>{s.name}</a></td><td className={td}>{s.area}</td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{s.omiai || "掲載なし"}</td><td className={td}>{num(total(s))}円</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>※「付近」はIBJの掲載が町名までの相談所です。結婚相談室 恵は、IBJに39歳までの入会者向けの「30代割プラン」（1年総額500,000円）と29歳までの入会者向けの「20代割プラン」（同446,000円）も掲載していますが、年齢の条件があるため代表値から除いています。</p>
            <p>
              8件の1年総額の中央値は{num(median)}円で、当サイトが料金を確認した全国22社の中央値399,200円より約5.2万円高い水準です。399,200円を下回る相談所は8件中{below}件でした。項目別の中央値は初期費用79,750円、月会費12,000円、成婚料220,000円です。成婚料は8件中5件が220,000円で、残りは200,000円（unity）、250,000円（恵）、253,000円（ベルMe）でした。
            </p>
            <p>
              最も総額が低いFiloのライトプランは、月会費5,500円と低く抑えられている一方、お見合い1回ごとに5,000円のお見合い料がかかります。月に4回お見合いをすると1年で240,000円が加わる計算になるため、お見合いの回数を多く見込む方は、お見合い料0円のプランと合わせて比べることをおすすめします。なお、Filoの公式サイトの料金表は入会金・登録料・活動サポート費などの内訳がIBJの掲載と異なり、当サイトでは初期費用の金額が一致することを確認できませんでした。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">公式サイトとの照合と、所在地の分布</h3>
            <p>
              公式サイトの料金表を開いて照合したところ、結婚相談室 恵（入会金50,000円＋登録料80,000円、月会費15,000円、成婚料250,000円）、婚活サロン エコル（入会金＋登録料110,000円、月会費16,500円、成婚料220,000円）、ミナ婚（スタンダードプランの入会金33,000円＋登録費33,000円、月会費11,000円＋活動サポート費5,500円、成婚料220,000円）は、IBJの掲載と同じ金額でした。ミナ婚の公式サイトには、IBJに掲載のない20代限定の「U29プラン」（入会金11,000円・登録費33,000円・月額計11,000円・成婚料165,000円、1年総額341,000円）も掲載されています。
            </p>
            <p>
              所在地は、越谷駅周辺2件（エコル・unity）、せんげん台駅周辺2件（マリエ・ベルMe）、レイクタウン付近2件（春祺・ミナ婚）、東越谷付近1件、赤山本町付近1件です（IBJの掲載による当サイト集計）。町名までの掲載の相談所は面談場所を個別に案内している場合があるため、無料相談の予約時にご確認ください。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「埼玉県越谷市のおすすめ結婚相談所一覧」</a>と各相談所ページ（表内のリンク）、各相談所の公式サイトの料金ページ（いずれも2026年12月20日確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。IBJの掲載ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。1年総額にはお見合い料・オプション費用・更新料を含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>恋たまを越谷市から利用する場合の費用と登録の方法</h2>
          <div className={body}>
            <p>
              SAITAMA出会いサポートセンター（恋たま）は、2018年10月に開設された埼玉県の公的な結婚支援センターです。公式サイトのトップページでは、開設からの実績を成婚退会773組、お見合い47,791組、交際18,294組と掲載しています（2026年12月20日確認）。費用は2年間の利用登録料だけで、月会費・紹介料・成婚料はかかりません（有料のイベントやセミナーは別途）。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（2026年12月20日時点）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>利用登録料（2年間・税込）</td><td className={td}>市町村や勤務先企業等が会員の方 11,000円／一般 16,000円。越谷市は会員一覧の地図で市町村会員として表示</td></tr>
                  <tr className={tr}><td className={td}>20代の無料キャンペーン</td><td className={td}>登録時点で20〜29歳の方は無料（登録期間 2026年4月24日〜2027年1月31日、募集700人予定、予算上限で終了）。2026年12月17日に「募集定員にまもなく達する見込み」と告知</td></tr>
                  <tr className={tr}><td className={td}>登録の流れ</td><td className={td}>WEBで仮登録 → 本人確認の面談（WEB・センター来所・出張登録会から選択）→ 本登録</td></tr>
                  <tr className={tr}><td className={td}>常設のセンター</td><td className={td}>さいたま（大宮区、JR大宮駅徒歩10分、木・土）・本庄（水・日）・坂戸（土・日）の3か所。越谷市内にはありません</td></tr>
                  <tr className={tr}><td className={td}>近隣の出張登録会</td><td className={td}>2026年12月12日 八潮メセナ・アネックス（終了）、2027年1月15日 三郷中央におどりプラザ。越谷市内の開催は2027年1月分までの告知にありません</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              20代の無料キャンペーンは、面談後に会員番号が発番された方から順に対象が確定する仕組みです。恋たまは、面談の予約状況によっては面談日までに定員に達する場合があると案内しているため、利用を考えている20代の方は早めに面談の日程を確認する必要があります。恋たまの公式サイトでは、2026年12月20日時点で受付や事業の停止に関するお知らせは掲載されていません。
            </p>
            <p className={src}>出典：恋たま<a href={KOITAMA_URL} {...ext}>トップページ</a>・<a href={KOITAMA_TERM_URL} {...ext}>「入会金・条件」</a>・<a href={KOITAMA_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={KOITAMA_FLOW_URL} {...ext}>「ご利用の流れ」</a>・<a href={KOITAMA_ACCESS_URL} {...ext}>「センターへのアクセス」</a>・<a href={KOITAMA_MEMBER_URL} {...ext}>「運営協議会 会員一覧」</a>・<a href={KOITAMA_CAMPAIGN_URL} {...ext}>「20代限定!! 利用登録料無料キャンペーン」（2026年4月23日）</a>・<a href={KOITAMA_FULL_URL} {...ext}>「【募集定員間近】20代限定！利用登録料無料キャンペーン」（2026年12月17日）</a>・<a href={KOITAMA_DEC_URL} {...ext}>「2026年12月出張登録会を開催します」</a>・<a href={KOITAMA_JAN_URL} {...ext}>「2027年1月出張登録会を開催します」</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>越谷市など6市町の婚活バスツアーと、市議会での答弁</h2>
          <div className={body}>
            <p>
              越谷市は、草加市・八潮市・三郷市・吉川市・松伏町とともに埼玉県東南部都市連絡調整会議をつくっており、この会議の主催で「婚活まんまるバスツアー」を開いてきました。事務局は越谷市役所の総合政策部政策課です。2025年度の募集内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>2025年度（令和7年11月15日開催）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>日時</td><td className={td}>2025年11月15日（土）12時30分〜19時</td></tr>
                  <tr className={tr}><td className={td}>対象</td><td className={td}>越谷市・草加市・八潮市・三郷市・吉川市・松伏町に在住または在勤の24歳から42歳までの独身の方</td></tr>
                  <tr className={tr}><td className={td}>定員・参加費</td><td className={td}>男女各20名・4,000円（昼食代・体験料。当選後のキャンセルは100％のキャンセル料）</td></tr>
                  <tr className={tr}><td className={td}>集合・解散</td><td className={td}>東武スカイツリーライン 北越谷駅</td></tr>
                  <tr className={tr}><td className={td}>行程</td><td className={td}>松伏町中央公民館で自己紹介・トークタイム → 松伏町の珈琲店でコーヒー抽出体験 → 越谷市の結婚式場で立食パーティー・カップル発表</td></tr>
                  <tr className={tr}><td className={td}>募集期間・方法</td><td className={td}>2025年10月1日〜10月26日、メールで申し込み、応募多数の場合は抽選</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              このバスツアーの募集ページは、2026年12月20日時点で越谷市の公式サイトでは表示されず（ページが見つからない旨の表示）、2026年度の開催の案内も見当たりませんでした。内容はインターネット上の保存版（2026年8月15日保存）で確認しています。2026年度の開催を知りたい方は、越谷市の政策課（048-967-5167）にお問い合わせください。
            </p>
            <p>
              越谷市議会の2025年9月定例会では、婚活・出会いの支援について一般質問がありました。議会だより（2025年11月1日号）によると、議員が「本市の婚姻数も令和2年に1500件を割り込み減少が続く」と指摘し、市長は「自治体による出会いの支援は意義がある」として、東南部都市連絡調整会議で開く婚活イベントの拡充の協議や、県の結婚支援センターへの登録目標者数を増やす検討を行うと答弁しています。2026年12月20日時点で、この答弁を受けた新しい事業の告知は市の公式サイトで確認できていません。
            </p>
            <p className={src}>出典：越谷市「婚活まんまるバスツアーを開催します（令和7年11月15日開催）」（ページ番号108509、2025年10月9日更新）の<a href={BUS2025_WB_URL} {...ext}>Wayback Machine 保存版（2026年8月15日）</a>、<a href={GIKAI_URL} {...ext}>越谷市議会「議会だより 230号 6ページから7ページ」（2025年10月31日更新）</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>越谷市の婚姻件数の推移（近隣市との比較）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>越谷市の婚姻</th><th className={th}>越谷市の離婚</th><th className={th}>草加市の婚姻</th><th className={th}>春日部市の婚姻</th><th className={th}>埼玉県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.soka)}件</td><td className={td}>{num(t.kasukabe)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              越谷市の婚姻件数は、2019年の{num(first.city)}件から2025年の{num(last.city)}件へ約{Math.abs(Number(rate(first.city, last.city)))}%減りました。同じ期間の減少率は、埼玉県全体が約{Math.abs(Number(rate(first.pref, last.pref)))}%、草加市が約{Math.abs(Number(rate(first.soka, last.soka)))}%、春日部市が約{Math.abs(Number(rate(first.kasukabe, last.kasukabe)))}%で、越谷市の減り方が大きくなっています。2024年から2025年にかけても、県全体はほぼ横ばい（{num(prev.pref)}件→{num(last.pref)}件）だったのに対し、越谷市は{num(prev.city)}件から{num(last.city)}件へ減りました。県の婚姻件数に占める越谷市の割合は{((first.city / first.pref) * 100).toFixed(2)}%から{((last.city / last.pref) * 100).toFixed(2)}%に下がっています。
            </p>
            <p>
              それでも2025年の件数は、さいたま市（6,407件）・川口市（2,536件）に次いで県内の市で3番目に多く、川越市（1,347件）をわずかに上回ります。婚姻件数は届出の件数で、人口規模や年齢構成、転出入の影響も受けるため、この統計だけで減少の理由を断定することはできません。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（11埼玉県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月20日確認）。増減率・割合・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>越谷市の年代別の未婚率と未婚者の人数</h2>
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
              越谷市の未婚率は、25〜49歳の男女とも、すべての年代で埼玉県の値を下回っています。男性は25〜29歳で県より4.5ポイント、30〜34歳と35〜39歳で3.6〜3.8ポイント低く、全国と比べても45〜49歳の男性を除いて低い水準です。25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です。同じ計算で埼玉県は約1.34人、全国は約1.29人で、越谷市は未婚の男女の人数の差が県・全国より小さい構成です。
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
              <li><strong>2026年度の婚活バスツアーの開催予定</strong>：越谷市の公式サイトでは、2025年度の募集ページが表示されなくなっており、2026年度の案内も見当たりませんでした。過去の回のカップル成立数も公表を確認できていません。</li>
              <li><strong>越谷市の結婚新生活支援事業</strong>：市の公式サイトの<a href={CITY_KONIN_URL} {...ext}>「結婚・離婚」</a>の分類と、県の交付金活用事業の一覧（<a href={PREF_R7_URL} {...ext}>令和7年度</a>・<a href={PREF_R8_URL} {...ext}>令和8年度</a>）で確認できませんでした。市の窓口での確認をおすすめします。</li>
              <li><strong>市の恋たまの案内ページ</strong>：越谷市の公式サイトにあった恋たまの開設時の案内ページ（2018年掲載）は、2026年12月20日時点で表示されませんでした。越谷市が市町村会員であることは、恋たまの会員一覧の地図で確認しています。</li>
              <li><strong>恋たまの20代キャンペーンの残り枠</strong>：公式サイトの告知は「定員間近」で、具体的な残り人数は掲載されていません。</li>
              <li><strong>マリエ・ベルMe・unity・春祺の公式サイトの料金表</strong>：マリエの公式サイトには接続できず、ほかの3件はIBJにURLの掲載がないため、IBJの掲載料金のみで集計しています。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/saitama/" className={pill}>埼玉の結婚相談所</Link>
            <Link href="/knowledge/kawagoe/" className={pill}>川越市の婚活</Link>
            <Link href="/knowledge/kumagaya/" className={pill}>熊谷市の婚活</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-19 確認）。
// ・市主催の婚活イベント「さがマッチ！」：相模原市「市婚活イベント「さがマッチ！」」（ページ番号1033675・令和8年11月25日更新）
//   https://www.city.sagamihara.kanagawa.jp/kosodate/1026602/1033641/1033675.html
//   令和8年度 全4回（第1回 9/12 けやき会館 20〜39歳 男女各50名 500円・終了／第2回 10/25 WEDGE WOOD CLUB 30〜39歳 男女各12名 2,000円・終了／
//   第3回 12/19 ユニコムプラザさがみはら 20〜29歳 男女各15名 500円 募集11/6〜12/10／第4回 2/6 サンエールさがみはら→さがみ湖MORIMORI 20〜39歳 男女各20名 1,500円 募集12/25〜令和9年1/28）
//   令和7年度 4回（9/21 さがみ湖MORIMORI・10/25 相模湖・12/21 ギオンアリーナ・2/14 オギノパン本社工場）。開始の経緯は令和7年7月24日 相模原市発表資料
//   https://www.city.sagamihara.kanagawa.jp/_res/projects/default_project/_page_/001/032/917/20250724_08.pdf
//   令和7年度の募集人数・参加費：恋カナ！ support/sagamihara_01.html（50名・2,000円）・_03（32名・1,500円）・_04（60名・1,000円）・_05（24名・1,500円）
// ・結婚新生活・移住定住支援事業：相模原市（ページ番号1030229・令和8年7月1日更新）最大15万円、婚姻等 R8/1/1〜R9/3/31、39歳以下、合計所得500万円未満、申請 R8/6/1〜R9/3/31
//   https://www.city.sagamihara.kanagawa.jp/kurashi/1026489/sumai/1026513/1030229.html
// ・ライフデザインセミナー（ページ番号1034146・令和8年11月30日更新）：令和7年度 計10回・延べ580名
//   https://www.city.sagamihara.kanagawa.jp/kosodate/1026602/1033641/1034146.html
// ・神奈川県「恋カナ！プロジェクト」：トップ（NEWS 2026.12.17 第13〜15回の募集開始）、婚活イベント情報（令和8年度 相模原市内開催は第7回のみ）、
//   第7回 食品サンプル作り婚活＠相模原（2026/10/24 おださがプラザ 22〜35歳 2,750円 男女各20名・募集終了）/event/detail_2026_07.html、結婚祝い金 /oiwaikin/
// ・婚姻件数・離婚件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（14神奈川県）e-Stat 各年CSV
//   2019=000031981470 / 2020=000032118493 / 2021=000032235734 / 2022=000040101487 / 2023=000040207080 / 2024=000040320342 / 2025=000040503606
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
// ・IBJ 加盟相談所：IBJ「神奈川県相模原市のおすすめ結婚相談所一覧」（相談所数10件）と区別3ページ（緑区2・中央区3・南区5）、各相談所ページの料金プラン（10件・19プラン）
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（1年で成婚退会した場合。お見合い料・オプション・更新料は含まない）。
//   各相談所の代表値は、プラン名に年代（20代・U-29）や「優待」（相模原市在住・先着3名限定の説明つき）がないプランのうち1年総額が最も低いもの。
//   元の行：ibj_plans.csv（全プラン）・ibj_shop_summary.csv（代表値）。公式料金表との照合：enviamarriage.com/service・wedding-aisle.jp/plan・konkatsu-ane.com/price/・マリアージュ.com /price/・domarri.com
//   比較用：IBJ 川崎市46件・横浜市97件（各市の一覧ページの相談所数、2026-12-19）
// ・大手の店舗：オーネット公式「店舗一覧」（全国39店舗・神奈川県は横浜店）と町田店のページ
// ・民間24社の1年総額：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const D = "2026年12月19日";
const CITY = "https://www.city.sagamihara.kanagawa.jp";
const SAGAMATCH_URL = `${CITY}/kosodate/1026602/1033641/1033675.html`;
const SAGAMATCH_PR_URL = `${CITY}/_res/projects/default_project/_page_/001/032/917/20250724_08.pdf`;
const SHINSEIKATSU_URL = `${CITY}/kurashi/1026489/sumai/1026513/1030229.html`;
const LIFEDESIGN_URL = `${CITY}/kosodate/1026602/1033641/1034146.html`;
const KOIKANA = "https://www.pref.kanagawa.jp/osirase/0214/koikana";
const KOIKANA_URL = `${KOIKANA}/index.html`;
const KOIKANA_EVENT_URL = `${KOIKANA}/event/`;
const KOIKANA_EV07_URL = `${KOIKANA}/event/detail_2026_07.html`;
const KOIKANA_OIWAI_URL = `${KOIKANA}/oiwaikin/`;
const KOIKANA_R7_URL = `${KOIKANA}/support/sagamihara_04.html`;
const IBJ_CITY_URL = "https://www.ibjapan.com/area/kanagawa/sagamihara/";
const IBJ_KAWASAKI_URL = "https://www.ibjapan.com/area/kanagawa/kawasaki/";
const IBJ_YOKOHAMA_URL = "https://www.ibjapan.com/area/kanagawa/yokohama/";
const ONET_BRANCH_URL = "https://onet.co.jp/branch/";
const ONET_MACHIDA_URL = "https://onet.co.jp/branch/kanto/tokyo/machida/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503606";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981470";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 令和8年度「さがマッチ！」（相模原市公式、令和8年11月25日更新）
const sagamatch = [
  { no: "第1回", name: "謎解きde縁結び", date: "2026年9月12日（土）", place: "けやき会館", age: "20〜39歳", cap: "男女各50名", fee: "500円", status: "終了" },
  { no: "第2回", name: "大人のごほうびランチde縁結び", date: "2026年10月25日（日）", place: "WEDGE WOOD CLUB", age: "30〜39歳", cap: "男女各12名", fee: "2,000円", status: "終了" },
  { no: "第3回", name: "さがみっこクッキングde縁結び", date: "2026年12月19日（土）", place: "ユニコムプラザさがみはら", age: "20〜29歳", cap: "男女各15名", fee: "500円", status: "募集は12月10日で終了" },
  { no: "第4回", name: "イルミネーションde縁結び", date: "2027年2月6日（土）", place: "サンエールさがみはら（その後さがみ湖MORIMORIへ移動）", age: "20〜39歳", cap: "男女各20名", fee: "1,500円", status: "募集 2026年12月25日〜2027年1月28日" },
];

// IBJ加盟相談所10件の代表プラン（ibj_shop_summary.csv）。total = 初期費用 + 月会費×12 + 成婚料
const shops = [
  { name: "相模フューチャードリーム", ward: "緑区", plan: "スタンダードプラン", ini: 66000, mo: 7700, se: 187000, official: "—" },
  { name: "マリアージュ.com", ward: "南区", plan: "レギュラーコース", ini: 66000, mo: 10780, se: 165000, official: "一致" },
  { name: "縁viaマリッジ", ward: "中央区", plan: "シンプルプラン", ini: 80000, mo: 9000, se: 180000, official: "一致" },
  { name: "婚活サロン wedding aisle", ward: "南区", plan: "スタンダードプラン", ini: 66000, mo: 11000, se: 220000, official: "一致" },
  { name: "結婚相談所ルミナスシード", ward: "南区", plan: "ルミナス・スマート伴走プラン", ini: 77000, mo: 11000, se: 220000, official: "—" },
  { name: "marri and more...COCOKARA", ward: "南区", plan: "カジュアルプラン（お見合い料1回3,300円）", ini: 77000, mo: 11000, se: 220000, official: "—" },
  { name: "Tufilo", ward: "南区", plan: "マイペース婚活！", ini: 120000, mo: 12000, se: 220000, official: "—" },
  { name: "アネマリ結婚相談所", ward: "中央区", plan: "スタンダート", ini: 110000, mo: 16500, se: 220000, official: "一致" },
  { name: "Do Marri", ward: "中央区", plan: "DoMarriお勧め基本プラン", ini: 100000, mo: 16500, se: 330000, official: "初期費用・月会費は一致（成婚料は公式に記載なし）" },
  { name: "結 Marriage Support", ward: "緑区", plan: "スタンダードプラン", ini: 350000, mo: 15000, se: 200000, official: "—" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（14神奈川県）
const trend = [
  { year: 2019, city: 3314, midori: 695, chuo: 1284, minami: 1335, divorce: 1240, pref: 45922 },
  { year: 2020, city: 2880, midori: 599, chuo: 1050, minami: 1231, divorce: 1128, pref: 39641 },
  { year: 2021, city: 2785, midori: 577, chuo: 1026, minami: 1182, divorce: 1059, pref: 38664 },
  { year: 2022, city: 2759, midori: 559, chuo: 993, minami: 1207, divorce: 1036, pref: 40191 },
  { year: 2023, city: 2632, midori: 560, chuo: 907, minami: 1165, divorce: 1065, pref: 38176 },
  { year: 2024, city: 2696, midori: 553, chuo: 1013, minami: 1130, divorce: 1110, pref: 39586 },
  { year: 2025, city: 2682, midori: 548, chuo: 938, minami: 1196, divorce: 1057, pref: 40263 },
];

// 政令市3市の比較（婚姻：人口動態統計、未婚率：令和2年国勢調査 第4-3表、IBJ件数：各市の一覧ページ 2026-12-19）
const cities = [
  { city: "相模原市", m2019: 3314, m2025: 2682, rM: "49.7%", rF: "35.9%", ibj: 10 },
  { city: "川崎市", m2019: 10303, m2025: 9858, rM: "45.2%", rF: "34.2%", ibj: 46 },
  { city: "横浜市", m2019: 18637, m2025: 16418, rM: "48.4%", rF: "36.3%", ibj: 97 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は相模原市の未婚者数、率は配偶関係不詳を除いて算出
const census = [
  { age: "25〜29歳", cM: 12020, cF: 10679, rM: "74.3%", rF: "64.5%", kM: "75.8%", kF: "65.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 8563, cF: 6008, rM: "49.7%", rF: "35.9%", kM: "48.6%", kF: "35.7%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 7312, cF: 4709, rM: "37.0%", rF: "24.2%", kM: "34.9%", kF: "23.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 7300, cF: 4298, rM: "31.0%", rF: "19.0%", kM: "29.1%", kF: "18.6%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 8862, cF: 4789, rM: "30.9%", rF: "17.4%", kM: "28.1%", kF: "17.0%", jM: "27.2%", jF: "17.6%" },
];

// 区別（30〜34歳の未婚率、25〜39歳の未婚者の男女比：令和2年国勢調査 第4-3表）
const wards = [
  { ward: "緑区", rM: "51.4%", rF: "36.3%", ratio: "1.42" },
  { ward: "中央区", rM: "48.6%", rF: "34.7%", ratio: "1.35" },
  { ward: "南区", rM: "49.6%", rF: "37.0%", ratio: "1.21" },
];

export const metadata: Metadata = {
  title: "相模原の婚活｜市主催「さがマッチ！」の日程とIBJ加盟10件の料金、1年総額の中央値429,000円",
  description:
    "相模原市主催の婚活イベント「さがマッチ！」令和8年度の日程（第4回は2027年2月6日）、最大15万円の結婚新生活・移住定住支援、市内のIBJ加盟相談所10件の料金集計（1年総額の中央値429,000円）、婚姻件数と未婚率を掲載しています。",
  alternates: { canonical: "/knowledge/sagamihara/" },
};

const faqs = [
  {
    q: "相模原市が主催する婚活イベントはありますか？",
    a: "相模原市は令和7年度から市独自の婚活イベント「さがマッチ！」を開いており、令和8年度は全4回の予定です。次に申し込める第4回「イルミネーションde縁結び」は2027年2月6日（土）に開かれ、対象は20〜39歳、定員は男女各20名、参加費は1,500円、募集期間は2026年12月25日から2027年1月28日までです（申込多数の場合は抽選）。対象は市内在住・在学・在勤の方と、市内への移住を検討している独身の方です。",
  },
  {
    q: "相模原市に結婚した夫婦向けの補助金はありますか？",
    a: "相模原市は「結婚新生活・移住定住支援事業」として、引越業者や運送業者に支払った引越費用を最大15万円まで補助しています。令和8年度は、2026年1月1日から2027年3月31日までに婚姻届が受理された夫婦などで、双方が婚姻時に39歳以下、2025年分の合計所得が500万円未満などの条件があります。ライフデザイン支援講座などの受講を、夫婦のおふたりとも申請前に済ませる必要があります。申請期間は2027年3月31日までで、予算に達すると受付を終了する場合があります。",
  },
  {
    q: "相模原市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJ公式サイトに掲載されている相模原市内の加盟相談所10件について、条件のないプランのうち最も安いものの1年総額（初期費用＋月会費12か月分＋成婚料）を当サイトで計算すると、中央値は429,000円、範囲は345,400円〜730,000円でした。お見合い料・オプション費用・更新料は含んでいません。",
  },
  {
    q: "相模原市にオーネットの店舗はありますか？",
    a: "2026年12月19日にオーネット公式サイトの店舗一覧（全国39店舗）を確認したところ、神奈川県内の店舗は横浜店のみで、相模原市内の店舗は掲載されていませんでした。隣接する東京都町田市に町田店（小田急線町田駅東口から徒歩2分）があります。",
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
  headline: "相模原市の婚活：市主催イベント「さがマッチ！」、結婚新生活の補助、市内の結婚相談所10件の料金",
  description:
    "相模原市主催の婚活イベント「さがマッチ！」の日程、結婚新生活・移住定住支援事業、市内のIBJ加盟相談所10件の料金集計、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-19",
  dateModified: "2026-12-19",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/sagamihara/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "相模原市の婚活", item: "https://mu-su-bi-ba.com/knowledge/sagamihara/" },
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
const drop = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);
const total = (s: { ini: number; mo: number; se: number }) => s.ini + s.mo * 12 + s.se;

export default function KnowledgeSagamihara() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const young = census.slice(0, 3);
  const sumM = young.reduce((s, c) => s + c.cM, 0);
  const sumF = young.reduce((s, c) => s + c.cF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "相模原市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          相模原市の婚活：市主催イベント「さがマッチ！」、結婚新生活の補助、市内の結婚相談所10件の料金
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {D}（イベント・補助制度・料金は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />相模原市では、市主催の婚活イベントと結婚後の引越費用の補助を利用できます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>相模原市は令和7年度から<strong>市独自の婚活イベント「さがマッチ！」</strong>を開いています。令和8年度の第4回は<strong>2027年2月6日（20〜39歳・参加費1,500円）</strong>で、募集は2026年12月25日に始まります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚を機に市内で引っ越した39歳以下の夫婦などには、<strong>引越費用を最大15万円補助</strong>する制度があります（所得などの条件あり、申請は2027年3月31日まで）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ公式サイトに掲載されている市内の加盟相談所は<strong>10件</strong>（南区5・中央区3・緑区2）です。公表料金から1年総額を計算すると、<strong>中央値は429,000円</strong>（345,400円〜730,000円）でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>相模原市の婚姻件数は2025年に{num(last.city)}件で、2019年から{drop(first.city, last.city)}%減りました。減少率は横浜市・川崎市より大きく、30代の男性の未婚率は神奈川県・全国を上回っています。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>相模原市で使える婚活の場と支援の一覧</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場・支援</th><th className={th}>費用・金額</th><th className={th}>対象</th><th className={th}>{D}時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={SAGAMATCH_URL} {...ext}>さがマッチ！</a><br />（相模原市主催）</td><td className={td}>参加費 500円〜2,000円（回により異なる）</td><td className={td}>市内在住・在学・在勤、または市内への移住を検討している20〜30代の独身の方</td><td className={td}>令和8年度は全4回。第4回（2027年2月6日）の募集は2026年12月25日から</td></tr>
                  <tr className={tr}><td className={td}><a href={SHINSEIKATSU_URL} {...ext}>結婚新生活・移住定住支援事業</a><br />（相模原市）</td><td className={td}>引越費用を最大15万円補助</td><td className={td}>2026年1月1日〜2027年3月31日に婚姻等をした39歳以下の夫婦等（所得などの条件あり）</td><td className={td}>2026年6月1日から申込順で受付中（予算到達で終了の場合あり）</td></tr>
                  <tr className={tr}><td className={td}><a href={KOIKANA_EVENT_URL} {...ext}>恋カナ！婚活イベント</a><br />（神奈川県主催）</td><td className={td}>回により異なる</td><td className={td}>神奈川県在住の独身の方（年齢は回により異なる）</td><td className={td}>令和8年度の相模原市内開催は第7回（10月24日・終了）。県内他市町の回は申込可</td></tr>
                  <tr className={tr}><td className={td}><a href={IBJ_CITY_URL} {...ext}>市内のIBJ加盟相談所</a><br />（民間・10件）</td><td className={td}>1年総額の中央値 429,000円（345,400円〜730,000円）</td><td className={td}>各相談所の入会条件による</td><td className={td}>相談所ごとの料金は下の表のとおり</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所<br />（当サイト実査24社）</td><td className={td}>1年総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも{D}確認）。市内10件と24社の総額は、1年で成婚退会した場合の当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市主催の婚活イベント「さがマッチ！」の令和8年度の日程</h2>
          <div className={body}>
            <p>
              相模原市は、「適当な相手とめぐり会えない」と感じる人が多いという市民アンケートの結果と婚姻件数の減少傾向を受けて、令和7年度から市独自の婚活イベントを開いています。令和7年度はさがみ湖MORIMORI、相模湖の遊覧船、相模原ギオンアリーナ、オギノパン本社工場を会場に4回開かれ、令和8年度も市内で全4回が予定されています。各回の当日には、恋愛カウンセラーによる事前セミナーが行われます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>回・テーマ</th><th className={th}>日時・会場</th><th className={th}>対象年齢</th><th className={th}>定員・参加費</th><th className={th}>状況</th></tr></thead>
                <tbody>
                  {sagamatch.map((e) => (
                    <tr key={e.no} className={tr}><td className={td}>{e.no}<br />{e.name}</td><td className={td}>{e.date}<br />{e.place}</td><td className={td}>{e.age}</td><td className={td}>{e.cap}・{e.fee}</td><td className={td}>{e.status}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              申込は特設サイトからオンラインで行い、申込多数の場合は抽選です。対象は回ごとに異なり、第3回は20代のみ、第2回は30代のみが対象でした。令和7年度の4回は定員24〜60名、参加費1,000円〜2,000円で、令和8年度は定員24〜100名、参加費500円〜2,000円です。問い合わせ先は、市の委託を受けた「さがマッチ！事務局」（タメニー株式会社）です。
            </p>
            <p className={src}>出典：相模原市<a href={SAGAMATCH_URL} {...ext}>「市婚活イベント「さがマッチ！」」（令和8年11月25日更新）</a>・<a href={SAGAMATCH_PR_URL} {...ext}>令和7年7月24日 発表資料</a>、神奈川県 恋カナ！<a href={KOIKANA_R7_URL} {...ext}>「相模原市 出会いのイベント・セミナー」</a>（令和7年度の各回）（いずれも{D}確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>結婚後の引越費用を補助する「結婚新生活・移住定住支援事業」</h2>
          <div className={body}>
            <p>
              相模原市は、少子化対策と市への移住・定住の促進を目的に、新たに婚姻した夫婦やパートナーシップを宣誓したおふたりの引越費用を補助しています。補助の対象は引越業者や運送業者に支払った家財の運搬・荷造りの実費で、上限は15万円（千円未満切り捨て）です。家賃、不用品の処分費用、レンタカーで引っ越した場合の費用は対象外です。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>婚姻等の時期</strong>：2026年1月1日から2027年3月31日までに婚姻届が受理されたこと（相模原市以外に提出した婚姻届も対象）</li>
              <li><strong>年齢・所得</strong>：婚姻等の時点で双方が39歳以下、夫婦等の2025年分の合計所得が500万円未満（貸与型奨学金の返済額は控除可）</li>
              <li><strong>住所</strong>：申請時に双方が相模原市に住民登録があり、転居先が居住誘導区域内、または中山間地域（旧津久井町・旧相模湖町・旧藤野町）で災害ハザードの区域外であること</li>
              <li><strong>事前の講座など</strong>：ライフデザイン支援講座、プレコンセプションケアに関する講座、医療機関への妊娠・出産に係る相談、共家事・共育て講座のいずれかを、夫婦のおふたりとも2026年4月1日以降の申請前に実施していること</li>
              <li><strong>支払いの時期</strong>：2026年4月1日から2027年3月31日までに引越費用を支払っていること（2026年3月31日以前の支払いは対象外）</li>
            </ul>
            <p>
              申請は2027年3月31日まで申込順で受け付けており、申請額が予算額を上回った場合は周知なく受付を終了することがあります。所得の上限が設けられているため、共働きの夫婦は申請前に合計所得を確認されることをおすすめします。問い合わせ先は市の住宅課です。
            </p>
            <p>
              また、市は高校生・大学生・若手社会人向けにライフデザインセミナーを開いており、令和7年度は計10回・延べ580名が参加しました。
            </p>
            <p className={src}>出典：相模原市<a href={SHINSEIKATSU_URL} {...ext}>「結婚新生活・移住定住支援事業について」（令和8年7月1日更新）</a>・<a href={LIFEDESIGN_URL} {...ext}>「ライフデザインセミナー」（令和8年11月30日更新）</a>（いずれも{D}確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>神奈川県「恋カナ！プロジェクト」の相模原市での開催</h2>
          <div className={body}>
            <p>
              神奈川県の恋カナ！プロジェクトの婚活イベントは、令和8年度に第1〜15回と特別回が掲載されており、相模原市内での開催は第7回「共通体験から始まる出会い♡～食品サンプル作り婚活～＠相模原」の1回でした。2026年10月24日に小田急相模原駅前のおださがプラザで開かれ、対象は22〜35歳、参加費は2,750円、定員は男女各20名で、募集は終了しています。県のイベントは開催地にかかわらず県内在住であれば申し込めるため、2026年12月17日に募集が始まった第13〜15回（逗子市・二宮町・川崎市）も選択肢になります。
            </p>
            <p>
              恋カナ！のイベントを通じて成婚した夫婦は、県の結婚祝い金（成婚レポートへの協力で1組3万円、顔写真の掲載にも協力すると8万円、婚姻届の提出日から6か月以内に申請）の対象です。恋カナ！のサイトには会員登録制のマッチングシステムの案内はなく、{D}時点で事業の停止に関するお知らせは掲載されていません。
            </p>
            <p className={src}>出典：神奈川県<a href={KOIKANA_URL} {...ext}>「恋カナ！プロジェクト」</a>・<a href={KOIKANA_EVENT_URL} {...ext}>「婚活イベント情報」</a>・<a href={KOIKANA_EV07_URL} {...ext}>第7回の詳細</a>・<a href={KOIKANA_OIWAI_URL} {...ext}>「結婚祝い金について」</a>（いずれも{D}確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市内の結婚相談所10件の料金を1件ずつ集計しました</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで相模原市の加盟相談所を調べたところ、{D}時点で10件が掲載されていました。各相談所のページの料金プラン（計19プラン）から、1年間活動して成婚した場合の総額（入会時初期費用＋月会費×12か月＋成婚料）を当サイトで計算しました。相談所ごとの代表値には、年代や居住地などの条件が付いていないプランのうち、総額が最も低いものを使っています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所（区）</th><th className={th}>プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th><th className={th}>公式サイトとの照合</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.name} className={tr}><td className={td}>{s.name}<br />（{s.ward}）</td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}><strong>{num(total(s))}円</strong></td><td className={td}>{s.official}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              10件の1年総額の中央値は429,000円で、当サイトが料金を確認した全国24社の中央値399,200円より約3万円高く、399,200円を下回る相談所は3件でした。項目別の中央値は、初期費用78,500円、月会費11,000円、成婚料220,000円です。成婚料は10件中5件が220,000円で、165,000円〜200,000円の相談所も4件ありました。区別の中央値は南区（5件）が429,000円、中央区（3件）が528,000円で、緑区は2件（345,400円と730,000円）です。
            </p>
            <p>
              年代などの条件付きのプランを用意している相談所は4件あります。20代向けのプランは縁viaマリッジ、結婚相談所ルミナスシード（29歳以下）、Do Marriの3件で、条件付きプランを含めて最も低い1年総額は縁viaマリッジの20代向け応援プラン（336,000円）です。Tufiloには、相模原市在住の方を対象とした先着3名限定の「特別ご優待｜相模原応援プラン」（1年総額420,000円）が掲載されています。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">公式サイトの料金表との照合</h3>
            <p>
              IBJの掲載ページには「料金情報は最新ではない可能性があります」と注記されているため、料金を公開している5件の公式サイトと照合しました。縁viaマリッジ（3プラン）、婚活サロン wedding aisle、アネマリ結婚相談所、マリアージュ.com（2コース）は、初期費用・月会費・成婚料がIBJの掲載と一致しました。Do Marriは入会金55,000円と登録料45,000円の合計、月会費16,500円が一致しましたが、成婚料（IBJの掲載は330,000円）は公式サイトに記載がありませんでした。アネマリ結婚相談所は入会月の月会費を日割りで計算し、マリアージュ.comは入会時に月会費2か月分を支払う方式で、2年目以降の更新料はかからないと案内しています。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">政令市3市の比較と大手の店舗</h3>
            <p>
              2025年の婚姻1,000件あたりのIBJ加盟相談所の数は、相模原市が約{((10 / 2682) * 1000).toFixed(1)}件で、川崎市（46件・約{((46 / 9858) * 1000).toFixed(1)}件）、横浜市（97件・約{((97 / 16418) * 1000).toFixed(1)}件）より少なくなっています（当サイト算出）。オーネットの公式サイトの店舗一覧（全国39店舗）では、神奈川県内の店舗は横浜店のみで、相模原市内の店舗はありません。隣接する東京都町田市の町田店（小田急線町田駅東口から徒歩2分）が最寄りの店舗です。町田市の公的な支援は<Link href="/knowledge/machida/" className="text-[#A08447] underline">町田市の婚活支援</Link>、横浜市内の相談所は<Link href="/area/yokohama/" className="text-[#A08447] underline">横浜・神奈川の結婚相談所一覧</Link>をご覧ください。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市</th><th className={th}>婚姻件数 2019年→2025年</th><th className={th}>減少率</th><th className={th}>30〜34歳の未婚率<br />男性／女性</th><th className={th}>IBJ加盟の相談所</th></tr></thead>
                <tbody>
                  {cities.map((c) => (
                    <tr key={c.city} className={tr}><td className={td}>{c.city}</td><td className={td}>{num(c.m2019)}件→{num(c.m2025)}件</td><td className={td}>{drop(c.m2019, c.m2025)}%</td><td className={td}>{c.rM}／{c.rF}</td><td className={td}>{c.ibj}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「神奈川県相模原市のおすすめ結婚相談所一覧」</a>と区別の各ページ・各相談所ページ、<a href={IBJ_KAWASAKI_URL} {...ext}>IBJ 川崎市</a>・<a href={IBJ_YOKOHAMA_URL} {...ext}>横浜市</a>の一覧、縁viaマリッジ・婚活サロン wedding aisle・アネマリ結婚相談所・マリアージュ.com・Do Marri の各公式サイトの料金ページ、<a href={ONET_BRANCH_URL} {...ext}>オーネット「店舗一覧」</a>・<a href={ONET_MACHIDA_URL} {...ext}>「町田店」</a>（いずれも{D}確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。1年総額にはお見合い料・オプション費用・更新料を含みません。婚姻件数と未婚率の出典は次の節に記載しています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>相模原市の婚姻件数の推移（区別）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>相模原市の婚姻</th><th className={th}>緑区</th><th className={th}>中央区</th><th className={th}>南区</th><th className={th}>相模原市の離婚</th><th className={th}>県に占める割合</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.midori)}件</td><td className={td}>{num(t.chuo)}件</td><td className={td}>{num(t.minami)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{((t.city / t.pref) * 100).toFixed(1)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              相模原市の婚姻件数は、2019年の{num(first.city)}件から2023年の{num(trend[4].city)}件まで減り、2024年以降は2,700件前後で推移しています。2019年と比べた減少率は{drop(first.city, last.city)}%で、神奈川県全体（{drop(first.pref, last.pref)}%）を上回り、県の婚姻件数に占める割合は{((first.city / first.pref) * 100).toFixed(1)}%から{((last.city / last.pref) * 100).toFixed(1)}%に下がりました。区別では、中央区が{drop(first.chuo, last.chuo)}%、緑区が{drop(first.midori, last.midori)}%減ったのに対し、南区は{drop(first.minami, last.minami)}%の減少にとどまり、2025年は市全体の約{((last.minami / last.city) * 100).toFixed(1)}%を南区が占めています。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（14神奈川県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、{D}確認）。割合・減少率は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>年代別の未婚率と未婚者の人数</h2>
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
              相模原市の男性の未婚率は、30〜49歳のすべての年代で神奈川県・全国を上回っており、35〜39歳では37.0%と県より2.1ポイント、全国より2.5ポイント高くなっています。女性は30〜39歳で県・全国をわずかに上回る程度です。25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です（神奈川県は約1.31人、全国は約1.29人）。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区</th><th className={th}>30〜34歳の未婚率 男性</th><th className={th}>30〜34歳の未婚率 女性</th><th className={th}>25〜39歳の未婚者 女性1人に対する男性</th></tr></thead>
                <tbody>
                  {wards.map((w) => (
                    <tr key={w.ward} className={tr}><td className={td}>{w.ward}</td><td className={td}>{w.rM}</td><td className={td}>{w.rF}</td><td className={td}>約{w.ratio}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              区別では、緑区の30〜34歳の男性の未婚率が51.4%と最も高く、25〜39歳の未婚者の男女比も約1.42と男性が多くなっています。南区は女性の未婚率が3区で最も高く、男女比は約1.21です。いずれも令和2年（2020年）10月時点の常住者の集計で、結婚を希望しているかどうかは含まれないため、実際に婚活をしている方の人数や男女比とは異なる点にご留意ください。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（{D}確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>「さがマッチ！」の参加者数とカップル成立数</strong>：市の公式ページと発表資料では、令和7年度・令和8年度の各回の参加者数やマッチングの結果を確認できませんでした。</li>
              <li><strong>第4回の申込ページの詳細</strong>：申込は市の特設サイトから行う方式ですが、当サイトは特設サイトの申込画面を確認していません。募集開始後に特設サイトでご確認ください。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。</li>
              <li><strong>10件のうち5件の公式料金表</strong>：相模フューチャードリーム、結婚相談所ルミナスシード、marri and more...COCOKARA、Tufilo、結 Marriage Support は公式サイトで料金を確認できなかったため、IBJの掲載料金によります。入会前の無料相談で最新の料金をご確認ください。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/yokohama/" className={pill}>横浜・神奈川の結婚相談所</Link>
            <Link href="/knowledge/machida/" className={pill}>町田市の婚活支援</Link>
            <Link href="/knowledge/hachioji/" className={pill}>八王子の婚活</Link>
            <Link href="/knowledge/kawasaki/" className={pill}>川崎市の婚活</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/ebina/" className={pill}>海老名の婚活と相談所の料金</Link>
            <Link href="/review/onet/" className={pill}>オーネットの料金と特徴</Link>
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

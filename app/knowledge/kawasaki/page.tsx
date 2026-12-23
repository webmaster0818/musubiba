import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-18 確認）。
// ・市の結婚新生活支援事業（結婚助成金）は実施していない：川崎市 よくある質問 No.155315（2023年10月20日公開・2026年4月1日更新）
//   https://www.city.kawasaki.jp/templates/faq/450/0000155315.html
// ・神奈川県「恋カナ！プロジェクト」：トップ（NEWS 2026.12.17 第13〜15回の募集開始）・婚活イベント情報一覧（令和8年度 第1〜15回＋特別回）・
//   第15回 共家事コン＠川崎（2027年2月20日、セレサモス宮前店、28〜39歳・県内在住、3,000円、男女各18名、申込 2026年12月17日14:00〜2027年2月5日14:00）
//   https://www.pref.kanagawa.jp/osirase/0214/koikana/event/detail_2026_15.html
//   結婚祝い金（成婚レポートのみ3万円・顔写真付き8万円、令和5年度以降のイベントで成婚、婚姻届から6か月以内に申請）：/koikana/oiwaikin/
//   マッチングアプリ事業（認証を受けた6社の安全対策の紹介）：/koikana/match-apps/
//   川崎市 令和7年度ライフデザインセミナー（2026年2月28日・募集終了）：/koikana/support/kawasaki_01.html
//   市町村の結婚支援情報（出会いのイベント・セミナー）の現在の掲載は相模原市・三浦市・秦野市・厚木市：/koikana/support/index.html
// ・かわさきハッピーライフ（川崎市勤労者福祉共済）：加入は事業所単位・市内の従業員300人以下または資本金3億円以下、会費は1人月500円で事業主負担（join/）、
//   結婚祝金15,000円（benefit/）、オーネット入会金11,000円割引・パートナーエージェント登録料33,000円無料（life/bridal.html）、
//   恋活パーティー（12月6日 50〜64歳・6団体合同・59名・12組、6月20日 40〜59歳・7団体合同・50名・9組）（jigyouhoukoku/）、加入状況 2026年11月1日現在 1,283社・11,252人（トップ）
// ・婚姻件数・離婚件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（14神奈川県）e-Stat 各年CSV
//   2019=000031981470 / 2020=000032118493 / 2021=000032235734 / 2022=000040101487 / 2023=000040207080 / 2024=000040320342 / 2025=000040503606
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
// ・IBJ 加盟相談所：IBJ「神奈川県川崎市のおすすめ結婚相談所一覧」（相談所数46件）と区別の7ページ（川崎6・幸6・中原9・高津9・多摩6・宮前6・麻生4）、各相談所ページの料金プラン（46件・108プラン）
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（お見合い料・オプション・更新料は含まない）。
//   各相談所の代表値は「プラン名に年代・職業・家族構成などの条件が書かれていないプラン」のうち1年総額が最も低いもの（「IBJ限定」は条件に含めない）。全プランに条件がある1件（ベストパートナー武蔵小杉）は掲載1番目のプラン。
//   元の行：ibj_plans.csv（全プラン）・ibj_shop_summary.csv（代表値）。公式料金表との照合：kawasaki-ikuta.com/price/・marriport.jp 料金案内・ligos-kekkon.com/service
// ・大手の店舗：オーネット公式「店舗一覧」（全国39店舗・神奈川県は横浜店）、パートナーエージェント公式トップの店舗一覧（神奈川県は横浜店）、ツヴァイ川崎店は IBJ の掲載ページ（63499）
// ・民間22社の1年総額：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const CITY_FAQ_URL = "https://www.city.kawasaki.jp/templates/faq/450/0000155315.html";
const KOIKANA = "https://www.pref.kanagawa.jp/osirase/0214/koikana";
const KOIKANA_URL = `${KOIKANA}/index.html`;
const KOIKANA_EVENT_URL = `${KOIKANA}/event/`;
const KOIKANA_EV15_URL = `${KOIKANA}/event/detail_2026_15.html`;
const KOIKANA_OIWAI_URL = `${KOIKANA}/oiwaikin/`;
const KOIKANA_APP_URL = `${KOIKANA}/match-apps/`;
const KOIKANA_SEMINAR_URL = `${KOIKANA}/support/kawasaki_01.html`;
const KOIKANA_SUPPORT_URL = `${KOIKANA}/support/index.html`;
const HL = "https://www.city.kawasaki.jp/280/cmsfiles/contents/0000035/35792";
const HL_TOP_URL = `${HL}/index.html`;
const HL_JOIN_URL = `${HL}/join/index.html`;
const HL_BENEFIT_URL = `${HL}/benefit/index.html`;
const HL_BRIDAL_URL = `${HL}/life/bridal.html`;
const HL_REPORT_URL = `${HL}/jigyouhoukoku/index.html`;
const IBJ_CITY_URL = "https://www.ibjapan.com/area/kanagawa/kawasaki/";
const IBJ_ZWEI_URL = "https://www.ibjapan.com/area/kanagawa/63499/";
const ONET_BRANCH_URL = "https://onet.co.jp/branch/";
const PA_URL = "https://www.p-a.jp/";
const IKUTA_PRICE_URL = "https://kawasaki-ikuta.com/price/";
const MARRIPORT_PRICE_URL = "https://www.marriport.jp/service/%e6%96%99%e9%87%91%e6%a1%88%e5%86%85/";
const LIGOS_PRICE_URL = "https://ligos-kekkon.com/service";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503606";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981470";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（14神奈川県）
const trend = [
  { year: 2019, city: 10303, divorce: 2432, yokohama: 18637, pref: 45922 },
  { year: 2020, city: 8761, divorce: 2215, yokohama: 16100, pref: 39641 },
  { year: 2021, city: 8669, divorce: 2064, yokohama: 15746, pref: 38664 },
  { year: 2022, city: 9233, divorce: 2038, yokohama: 16339, pref: 40191 },
  { year: 2023, city: 8964, divorce: 2166, yokohama: 15648, pref: 38176 },
  { year: 2024, city: 9659, divorce: 2148, yokohama: 16042, pref: 39586 },
  { year: 2025, city: 9858, divorce: 2123, yokohama: 16418, pref: 40263 },
];

// 区別：IBJ加盟の相談所数と1年総額（各相談所の代表プラン、当サイト集計）、2025年の婚姻件数（人口動態統計）、30〜34歳の未婚率（令和2年国勢調査）
const wards = [
  { ward: "川崎区", ibj: 6, median: 428400, min: 386000, max: 717200, marriage: 1281, rM: "54.6%", rF: "34.7%" },
  { ward: "幸区", ibj: 6, median: 507100, min: 363000, max: 647000, marriage: 1063, rM: "42.2%", rF: "28.1%" },
  { ward: "中原区", ibj: 9, median: 455400, min: 378400, max: 675400, marriage: 2494, rM: "43.9%", rF: "35.4%" },
  { ward: "高津区", ibj: 9, median: 389400, min: 336600, max: 561000, marriage: 1593, rM: "43.6%", rF: "33.5%" },
  { ward: "多摩区", ibj: 6, median: 434500, min: 233000, max: 613000, marriage: 1746, rM: "47.1%", rF: "36.9%" },
  { ward: "宮前区", ibj: 6, median: 456000, min: 360800, max: 528000, marriage: 1010, rM: "39.6%", rF: "32.3%" },
  { ward: "麻生区", ibj: 4, median: 462000, min: 360800, max: 527000, marriage: 671, rM: "43.4%", rF: "37.8%" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は川崎市の未婚者数、率は配偶関係不詳を除いて算出
const census = [
  { age: "25〜29歳", cM: 32255, cF: 28316, rM: "74.5%", rF: "64.6%", kM: "75.8%", kF: "65.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 20636, cF: 15737, rM: "45.2%", rF: "34.2%", kM: "48.6%", kF: "35.7%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 16152, cF: 10945, rM: "31.9%", rF: "22.2%", kM: "34.9%", kF: "23.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 14069, cF: 9234, rM: "25.9%", rF: "17.2%", kM: "29.1%", kF: "18.6%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 15621, cF: 9799, rM: "25.6%", rF: "16.4%", kM: "28.1%", kF: "17.0%", jM: "27.2%", jF: "17.6%" },
];

export const metadata: Metadata = {
  title: "川崎の婚活｜IBJ加盟46件の料金を区別に集計、1年総額の中央値は445,000円",
  description:
    "川崎市内のIBJ加盟相談所46件の公表料金を区別に集計し、1年総額の中央値445,000円を算出しました。市の結婚助成金の有無、県の恋カナ！の川崎開催イベント（2027年2月20日）、婚姻件数と未婚率も掲載しています。",
  alternates: { canonical: "/knowledge/kawasaki/" },
};

const faqs = [
  {
    q: "川崎市に市の結婚相談所や結婚助成金はありますか？",
    a: "川崎市の「よくある質問」（2026年4月1日更新）では、結婚新生活支援事業（結婚助成金）は現時点では実施していないと回答しています。市が運営する会員登録制の結婚相談所も、2026年12月18日に当サイトが市と神奈川県の公式サイトを確認した範囲では見当たりませんでした。県の「恋カナ！プロジェクト」の婚活イベントは、川崎市在住の方も対象です。",
  },
  {
    q: "川崎市で開かれる県の婚活イベントはありますか？",
    a: "恋カナ！プロジェクトの令和8年度第15回「しあわせをシェア♡共家事(ともかじ)コン！クラムチャウダー＆サンドイッチ編＠川崎」が、2027年2月20日（土）10時〜14時30分に宮前区のJAセレサ川崎「セレサモス」宮前店で開かれます。対象は28歳以上39歳以下で神奈川県在住の独身の方、参加費は3,000円、定員は男女各18名（申込多数の場合は抽選）で、申込期間は2026年12月17日14時〜2027年2月5日14時です。",
  },
  {
    q: "川崎市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJ公式サイトに掲載されている川崎市内の加盟相談所46件について、条件のないプランのうち最も安いものの1年総額（初期費用＋月会費12か月分＋成婚料）を当サイトで計算すると、中央値は445,000円、範囲は233,000円〜717,200円でした。初期費用の中央値は88,000円、月会費は11,000円、成婚料は220,000円です。お見合い料やオプション費用は含んでいません。",
  },
  {
    q: "川崎市にオーネットやパートナーエージェントの店舗はありますか？",
    a: "2026年12月18日に各社の公式サイトの店舗一覧を確認したところ、オーネットとパートナーエージェントの神奈川県内の店舗はいずれも横浜店で、川崎市内の店舗は掲載されていませんでした。ツヴァイは、IBJ公式サイトに「ツヴァイ川崎店」（幸区中幸町、川崎駅から徒歩3分）が加盟相談所として掲載されています。",
  },
  {
    q: "川崎市の勤労者福祉共済に婚活の支援はありますか？",
    a: "かわさきハッピーライフ（川崎市勤労者福祉共済）では、会員向けに他の共済団体と合同の恋活パーティーを開いており、会員が結婚した際には結婚祝金15,000円が支給されます。結婚相談所の会員特典として、オーネットの入会金11,000円割引、パートナーエージェントの登録料33,000円無料なども掲載されています。加入は事業所単位で、市内の中小企業などが対象です。",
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
  headline: "川崎市の婚活の場と費用：市内の結婚相談所46件の料金、県の婚活イベント、婚姻件数と未婚率",
  description:
    "川崎市内のIBJ加盟相談所46件の料金の区別集計、市の結婚助成金の有無、恋カナ！プロジェクトの川崎開催イベント、かわさきハッピーライフの支援、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kawasaki/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "川崎市の婚活", item: "https://mu-su-bi-ba.com/knowledge/kawasaki/" },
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

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);
const num = (n: number) => n.toLocaleString("ja-JP");

export default function KnowledgeKawasaki() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const y2023 = trend[4];
  const young = census.slice(0, 3);
  const sumM = young.reduce((s, c) => s + c.cM, 0);
  const sumF = young.reduce((s, c) => s + c.cF, 0);
  const ibjTotal = wards.reduce((s, w) => s + w.ibj, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "川崎市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          川崎市の婚活の場と費用：市内の結婚相談所46件の料金、県の婚活イベント、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月18日（料金・イベント・制度の有無は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />川崎市には市の結婚相談所がないため、県のイベントと民間の結婚相談所が主な選択肢です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>川崎市は<strong>結婚新生活支援事業（結婚助成金）を実施していない</strong>と公表しています。市が運営する会員登録制の結婚相談所も、当サイトが確認した範囲ではありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>神奈川県の恋カナ！プロジェクトでは、<strong>2027年2月20日に宮前区で婚活イベント（28〜39歳・参加費3,000円）</strong>を開きます。申込は2027年2月5日14時までです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ公式サイトに掲載されている市内の加盟相談所は<strong>46件</strong>で、中原区と高津区が各9件です。各相談所の公表料金から1年総額を計算すると、<strong>中央値は445,000円</strong>（233,000円〜717,200円）でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>川崎市の婚姻件数は2025年に9,858件で、2023年から2年続けて増えています。30〜39歳の未婚率は、男女とも神奈川県・全国より低くなっています。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>川崎市で使える婚活の場と費用の一覧</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場</th><th className={th}>費用</th><th className={th}>対象</th><th className={th}>2026年12月18日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={KOIKANA_EV15_URL} {...ext}>恋カナ！婚活イベント 第15回</a><br />（神奈川県主催）</td><td className={td}>3,000円（税込）</td><td className={td}>28歳以上39歳以下・神奈川県在住の独身の方</td><td className={td}>2027年2月20日に宮前区で開催。2027年2月5日14時まで申込受付中</td></tr>
                  <tr className={tr}><td className={td}><a href={KOIKANA_OIWAI_URL} {...ext}>恋カナ！結婚祝い金</a><br />（神奈川県）</td><td className={td}>受け取る側：1組3万円（顔写真の掲載に協力すると8万円）</td><td className={td}>令和5年度以降の恋カナ！婚活イベントで出会い成婚した夫婦</td><td className={td}>婚姻届の提出日から6か月以内に申請</td></tr>
                  <tr className={tr}><td className={td}><a href={HL_REPORT_URL} {...ext}>かわさきハッピーライフ</a><br />（川崎市勤労者福祉共済）</td><td className={td}>会費は1人月500円で事業主負担</td><td className={td}>加入事業所の従業員</td><td className={td}>会員向けの恋活パーティー、結婚祝金15,000円、結婚相談所の会員特典</td></tr>
                  <tr className={tr}><td className={td}><a href={IBJ_CITY_URL} {...ext}>市内のIBJ加盟相談所</a><br />（民間・46件）</td><td className={td}>1年総額の中央値 445,000円（233,000円〜717,200円）</td><td className={td}>各相談所の入会条件による</td><td className={td}>区別の件数と料金は下の表のとおり</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所<br />（当サイト実査22社）</td><td className={td}>1年総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                  <tr className={tr}><td className={td}>市の結婚新生活支援（結婚助成金）</td><td className={td}>—</td><td className={td}>—</td><td className={td}>市は「現時点では実施しておりません」と回答</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも2026年12月18日確認）。市内46件と22社の総額は、1年で成婚退会した場合の当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市と神奈川県の結婚支援の現状</h2>
          <div className={body}>
            <p>
              川崎市は、市の「よくある質問」（2026年4月1日更新）で、結婚新生活支援事業（結婚助成金）は現時点では実施しておらず、令和8年3月に策定した「第3期こども・若者の未来応援プラン」で「かわさき子育て応援パッケージ」を示したと説明しています。市の支援は、結婚前よりも子育て期に重点が置かれています。
            </p>
            <p>
              神奈川県の結婚支援は「恋カナ！プロジェクト」として行われており、内容は県主催の婚活イベント、市町村の結婚支援情報の発信、認証を受けたマッチングアプリ6社の安全対策の紹介、イベントを通じて成婚した夫婦への結婚祝い金などです。恋カナ！のサイトには、会員登録をしてお相手を検索する県のマッチングシステムの案内はありません。同サイトでは2026年12月17日に第13〜15回イベントの募集開始が告知されており、2026年12月18日時点で事業の停止に関するお知らせは掲載されていません。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">令和8年度の県のイベントで川崎市内の開催は1回</h3>
            <p>
              恋カナ！の婚活イベント一覧には、令和8年度の第1〜15回と特別回（アプリ婚活のセミナー）の計16回が掲載されています。このうち川崎市内で開かれるのは第15回の1回で、横浜市内は3回です（当サイト集計）。開催地にかかわらず神奈川県在住であれば申し込めるため、川崎市にお住まいの方は県内各地の回も選択肢になります。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>第15回 共家事(ともかじ)コン！＠川崎</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>日時</td><td className={td}>2027年2月20日（土）10時〜14時30分</td></tr>
                  <tr className={tr}><td className={td}>集合場所</td><td className={td}>JAセレサ川崎大型農産物直売所「セレサモス」宮前店 モスぴーホール2階（アクセスは県のイベントページでご確認ください）</td></tr>
                  <tr className={tr}><td className={td}>内容</td><td className={td}>事前セミナー、自己紹介、クラムチャウダーとサンドイッチの調理と実食、フリータイム、マッチング</td></tr>
                  <tr className={tr}><td className={td}>参加条件</td><td className={td}>参加時点で28歳以上39歳以下、独身、神奈川県在住、婚活目的、イベント後のアンケートに協力できる方</td></tr>
                  <tr className={tr}><td className={td}>定員・参加費</td><td className={td}>男女各18名（申込多数の場合は抽選）・3,000円（税込、交通費は含まない）</td></tr>
                  <tr className={tr}><td className={td}>申込期間</td><td className={td}>2026年12月17日（木）14時〜2027年2月5日（金）14時</td></tr>
                  <tr className={tr}><td className={td}>持ち物</td><td className={td}>顔写真付きの身分証明書、エプロン</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              参加同意後のキャンセルにはキャンセル料がかかり、開催日の3営業日前からは100%と案内されています。川崎市が担当した県のライフデザインセミナー（令和7年度、2026年2月28日開催、市内在住・在学・在勤の高校生から30歳程度まで）は募集を終えており、令和8年度の川崎市の回は2026年12月18日時点で掲載されていません。
            </p>
            <p className={src}>出典：<a href={CITY_FAQ_URL} {...ext}>川崎市「川崎市では結婚新生活支援事業（結婚助成金）を実施していますか。」（2026年4月1日更新）</a>、神奈川県<a href={KOIKANA_URL} {...ext}>「恋カナ！プロジェクト」</a>・<a href={KOIKANA_EVENT_URL} {...ext}>「婚活イベント情報」</a>・<a href={KOIKANA_EV15_URL} {...ext}>第15回の詳細</a>・<a href={KOIKANA_APP_URL} {...ext}>「マッチングアプリ事業」</a>・<a href={KOIKANA_OIWAI_URL} {...ext}>「結婚祝い金について」</a>・<a href={KOIKANA_SEMINAR_URL} {...ext}>「川崎市 令和7年度ライフデザインセミナー」</a>・<a href={KOIKANA_SUPPORT_URL} {...ext}>「市町村の結婚支援情報」</a>（いずれも2026年12月18日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>勤め先が加入していれば使える「かわさきハッピーライフ」</h2>
          <div className={body}>
            <p>
              かわさきハッピーライフ（川崎市勤労者福祉共済）は、市内の中小企業などで働く方の福利厚生を事業所単位で支える制度です。加入できるのは、市内の事業所で、常時使用する従業員が300人以下か、資本金・出資の総額が3億円以下の会社と個人事業所などです。会費は1人あたり月500円で事業主が負担します。2026年11月1日現在の加入は1,283社・11,252人です。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>恋活パーティー</strong>：イベントレポートには、他の共済団体と合同で開いた12月6日（日）の50〜64歳対象の回（59名参加・12組成立）と、6月20日（土）の40〜59歳対象の回（50名参加・9組成立）が掲載されています。</li>
              <li><strong>結婚祝金</strong>：会員本人が結婚（事実婚、パートナーシップ宣誓を含む）したときに15,000円が、事業所を通じて支給されます。請求期限は結婚から1年以内です。</li>
              <li><strong>結婚相談所の会員特典</strong>：オーネットの入会金11,000円割引、ツヴァイの入会初期費用11,000円割引、パートナーエージェントの登録料33,000円無料（スタンダードコース）が掲載されています。</li>
            </ul>
            <p>勤め先が加入しているかどうかは、職場の担当部署にご確認ください。</p>
            <p className={src}>出典：かわさきハッピーライフ<a href={HL_TOP_URL} {...ext}>トップ</a>・<a href={HL_JOIN_URL} {...ext}>「入会について」</a>・<a href={HL_BENEFIT_URL} {...ext}>「給付金」</a>・<a href={HL_BRIDAL_URL} {...ext}>「ブライダル・貸衣装」</a>・<a href={HL_REPORT_URL} {...ext}>「イベントレポート」</a>（いずれも2026年12月18日確認）。イベントレポートには開催年が記載されていません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市内の結婚相談所46件の料金を区別に集計しました</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで川崎市の加盟相談所を調べたところ、2026年12月18日時点で{ibjTotal}件が掲載されていました。各相談所のページに掲載された料金プラン（計108プラン）から、1年間活動して成婚した場合の総額（入会時初期費用＋月会費×12か月＋成婚料）を当サイトで計算しました。相談所ごとの代表値には、プラン名に年代や職業などの条件が書かれていないプランのうち、総額が最も低いものを使っています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区</th><th className={th}>IBJ加盟の相談所</th><th className={th}>1年総額の中央値</th><th className={th}>1年総額の範囲</th><th className={th}>婚姻件数（2025年）</th><th className={th}>30〜34歳の未婚率<br />男性／女性</th></tr></thead>
                <tbody>
                  {wards.map((w) => (
                    <tr key={w.ward} className={tr}><td className={td}>{w.ward}</td><td className={td}>{w.ibj}件</td><td className={td}>{num(w.median)}円</td><td className={td}>{num(w.min)}円〜{num(w.max)}円</td><td className={td}>{num(w.marriage)}件</td><td className={td}>{w.rM}／{w.rF}</td></tr>
                  ))}
                  <tr className={tr}><td className={td}><strong>川崎市計</strong></td><td className={td}><strong>{ibjTotal}件</strong></td><td className={td}><strong>445,000円</strong></td><td className={td}>233,000円〜717,200円</td><td className={td}>{num(last.city)}件</td><td className={td}>45.2%／34.2%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市内46件の中央値445,000円は、当サイトが料金を確認した全国22社の中央値399,200円より約4.6万円高く、399,200円を下回る相談所は46件中12件でした。項目別の中央値は、初期費用88,000円、月会費11,000円、成婚料220,000円です。成婚料は46件中30件が220,000円でした。区別に見ると、高津区の中央値が389,400円と最も低く、幸区が507,100円と最も高くなっています。ただし、区ごとの件数は4〜9件と少ないため、1件の料金で中央値が大きく動く点にご留意ください。
            </p>
            <p>
              46件のうち、20代限定、30代限定、シングルマザー・シングルファザー向け、保育士向け、医療関係者向けなど、条件付きのプランを用意している相談所は20件ありました。条件付きプランを含めて最も低い1年総額は、多摩区のマリポート川崎 婚活サロンのシングルマザー・シングルファザープラン（224,000円）です。該当する方は、条件付きプランの有無も確認すると費用を抑えられる場合があります。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">公式サイトの料金表との照合</h3>
            <p>
              IBJの掲載ページには「料金情報は最新ではない可能性があります」と注記されています。そこで、料金表を公開している3件の公式サイトと照合しました。川崎生田相談室（2025年5月10日改定の料金表）とマリポート川崎 婚活サロンは、初期費用・月会費・成婚料がIBJの掲載と一致しました。結婚相談所 LIGOS 武蔵小杉は3プランの金額が一致しましたが、カジュアルプランのお見合い料は公式サイトが1回3,300円、IBJの掲載が2,500円で異なっていました。また、川崎生田相談室の初期費用には初月の月会費が含まれており、このような相談所では当サイトの計算が実際より月会費1か月分高くなります。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">大手の結婚相談所の店舗</h3>
            <p>
              オーネットの公式サイトの店舗一覧（全国39店舗）と、パートナーエージェントの公式サイトの店舗一覧では、神奈川県内の店舗はいずれも横浜店のみで、川崎市内の店舗は掲載されていませんでした。ツヴァイは、IBJ公式サイトに「ツヴァイ川崎店」（幸区中幸町、川崎駅から徒歩3分）が加盟相談所として掲載されており、IBJプランの料金は初期費用129,800円、月会費18,700円、成婚料220,000円（1年総額574,200円）です。横浜市内の相談所も比較する場合は、<Link href="/area/yokohama/" className="text-[#A08447] underline">横浜・神奈川の結婚相談所一覧</Link>をご覧ください。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「神奈川県川崎市のおすすめ結婚相談所一覧」</a>と区別の各ページ・各相談所ページ（<a href={IBJ_ZWEI_URL} {...ext}>ツヴァイ川崎店</a>ほか）、<a href={IKUTA_PRICE_URL} {...ext}>川崎生田相談室「料金表」</a>・<a href={MARRIPORT_PRICE_URL} {...ext}>マリポート川崎 婚活サロン「料金案内」</a>・<a href={LIGOS_PRICE_URL} {...ext}>結婚相談所 LIGOS 武蔵小杉「サービス・料金」</a>、<a href={ONET_BRANCH_URL} {...ext}>オーネット「店舗一覧」</a>・<a href={PA_URL} {...ext}>パートナーエージェント公式サイト</a>（いずれも2026年12月18日確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。1年総額にはお見合い料・オプション費用・更新料を含みません。婚姻件数と未婚率の出典は次の節に記載しています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>川崎市の婚姻件数の推移</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>川崎市の婚姻</th><th className={th}>川崎市の離婚</th><th className={th}>横浜市の婚姻</th><th className={th}>神奈川県の婚姻</th><th className={th}>県に占める川崎市の割合</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.yokohama)}件</td><td className={td}>{num(t.pref)}件</td><td className={td}>{((t.city / t.pref) * 100).toFixed(1)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              川崎市の婚姻件数は、2019年の{num(first.city)}件から2020年に{num(trend[1].city)}件へ減った後、2023年の{num(y2023.city)}件から2025年の{num(last.city)}件まで2年続けて増えました（2年間で約{(((last.city - y2023.city) / y2023.city) * 100).toFixed(1)}%増）。2019年と比べた減少率は約{pct(first.city, last.city)}%で、神奈川県全体（約{pct(first.pref, last.pref)}%）や横浜市（約{pct(first.yokohama, last.yokohama)}%）より小さく、県の婚姻件数に占める川崎市の割合は{((first.city / first.pref) * 100).toFixed(1)}%から{((last.city / last.pref) * 100).toFixed(1)}%に上がっています。2025年の区別では中原区の2,494件が最も多く、市全体の約{((2494 / last.city) * 100).toFixed(1)}%を占めます。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（14神奈川県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月18日確認）。割合・増減率は当サイト算出。</p>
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
              川崎市の30〜34歳の男性の未婚率は45.2%で、神奈川県より3.4ポイント、全国より2.2ポイント低くなっています。30〜49歳では、男女ともすべての年代で県・全国を下回りました。25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です。同じ計算で神奈川県は約1.31人、全国は約1.29人で、市の男女の人数の差は県・全国と同程度です。
            </p>
            <p>
              区別では、30〜34歳の男性の未婚率は川崎区が54.6%と最も高く、宮前区が39.6%と最も低くなっています（上の区別の表を参照）。令和2年（2020年）10月時点の常住者の集計で、結婚を希望しているかどうかは含まれないため、実際に婚活をしている方の人数や男女比とは異なる点にご留意ください。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月18日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>区役所・市の関係団体が主催する婚活イベント</strong>：市の公式サイトで、2026年12月18日時点で募集中の区役所主催の婚活イベントは見当たりませんでした。すべての区のお知らせを網羅的に確認できてはいないため、各区役所の広報もあわせてご確認ください。</li>
              <li><strong>かわさきハッピーライフの次回の恋活パーティー</strong>：イベントレポートには過去の開催のみが掲載されており、次回の日程と開催年は確認できませんでした。会報誌や共済への問い合わせでご確認ください。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。</li>
              <li><strong>46件すべての公式料金表</strong>：公式サイトと照合したのは3件で、残りはIBJの掲載料金によります。入会前の無料相談で最新の料金をご確認ください。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/yokohama/" className={pill}>横浜・神奈川の結婚相談所</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/machida/" className={pill}>町田市の婚活支援</Link>
            <Link href="/knowledge/setagaya/" className={pill}>世田谷区の婚活</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/review/zwei/" className={pill}>ツヴァイの料金と特徴</Link>
            <Link href="/knowledge/fujisawa/" className={pill}>藤沢市の結婚相談所の料金</Link>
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

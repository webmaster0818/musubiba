import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-21 確認）。
// ・IBJ 加盟相談所：IBJ「神奈川県大和市のおすすめ結婚相談所一覧」https://www.ibjapan.com/area/kanagawa/yamato/（相談所数5件、1ページ）と
//   各相談所ページ https://www.ibjapan.com/area/kanagawa/<加盟番号>/（07376・45362・96312・91698・28780）の料金プラン（5件・10プラン）。
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（成婚料込み。お見合い料・オプション・更新料は含まない。兄弟ページ ebina・fujisawa・kawasaki と同じ定義）。
//   各相談所の代表値は「プラン名に年代・年齢・家族構成・性別の条件が書かれていないプラン」のうち1年総額が最も低いもの
//   （条件語：U29・20代〜60代・「〇歳」・「~」・Z世代・シングル・男性コース・女性コース・限定。全プランが条件つきの相談所は掲載1番目のプラン）。
//   ブライダルピース大和の「入会金」「年会費」は IBJ で「入会時初期費用」と別行に表示されているが、初期費用の内訳とみなし二重に加算していない。
//   元の行：ibj_plans.csv（全10プラン）・ibj_shop_summary.csv（代表値）。scripts/ibjplans.py・agg.py
// ・近隣市：IBJ 海老名市・座間市・藤沢市の市ページの「相談所数」（綾瀬市は市ページが404）。neighbor_compare.csv（scripts/neighbors.py）
//   未婚者1万人あたり = 相談所数 ÷（令和2年国勢調査 25〜39歳の未婚男性＋未婚女性）× 10,000
// ・婚姻件数・離婚件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（14神奈川県）e-Stat 各年CSV（fileKind=1）
//   2019=000031981470 / 2020=000032118493 / 2021=000032235734 / 2022=000040101487 / 2023=000040207080 / 2024=000040320342 / 2025=000040503606
//   元の行：vital_rows.csv（scripts/vital.py）。増減率・順位は当サイト算出。
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出（census_rows.csv・census_calc.csv）
// ・大和市「総合戦略の策定に向けたアンケート結果」（2015年6月18日〜7月3日、郵送）https://www.city.yamato.lg.jp/material/files/group/7/000137682.pdf
//   独身者アンケート（18〜49歳の未婚者2,000人に配布・回収392）、夫婦世帯アンケート（回収854）、定住意向アンケート（回収951）
// ・神奈川県「恋カナ！プロジェクト」トップ（2026年12月17日のお知らせ）・婚活イベント情報・令和7年度第5回（大和市、2025年9月21日）の詳細とレポート・
//   令和8年度第13〜15回・結婚祝い金・市町村の結婚支援情報（出会いのイベント＝相模原市・三浦市・秦野市・厚木市／新婚世帯等への経済的補助事業＝13市町村、大和市なし）
// ・大和市の公式サイトはサイト内検索が Google カスタム検索のため、市の事業は恋カナ！の市町村一覧と Web 検索（site:city.yamato.lg.jp）で確認。
// ・民間22社の1年総額：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const IBJ_CITY_URL = "https://www.ibjapan.com/area/kanagawa/yamato/";
const ibjShopUrl = (id: string) => `https://www.ibjapan.com/area/kanagawa/${id}/`;
const IBJ_EBINA_URL = "https://www.ibjapan.com/area/kanagawa/ebina/";
const IBJ_ZAMA_URL = "https://www.ibjapan.com/area/kanagawa/zama/";
const IBJ_FUJISAWA_URL = "https://www.ibjapan.com/area/kanagawa/fujisawa/";
const SURVEY_URL = "https://www.city.yamato.lg.jp/material/files/group/7/000137682.pdf";
const KOIKANA = "https://www.pref.kanagawa.jp/osirase/0214/koikana";
const KOIKANA_URL = `${KOIKANA}/index.html`;
const KOIKANA_EVENT_URL = `${KOIKANA}/event/`;
const EV_YAMATO_URL = `${KOIKANA}/event/detail_2025_05.html`;
const EV_YAMATO_REPORT_URL = `${KOIKANA}/event/report2025_05.html`;
const EV13_URL = `${KOIKANA}/event/detail_2026_13.html`;
const EV14_URL = `${KOIKANA}/event/detail_2026_14.html`;
const EV15_URL = `${KOIKANA}/event/detail_2026_15.html`;
const OIWAI_URL = `${KOIKANA}/oiwaikin/`;
const SUPPORT_URL = `${KOIKANA}/support/index.html`;
const SUBSIDY_LIST_URL = `${KOIKANA}/support/list02.html`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503606";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981470";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJ掲載の大和市内5件。各相談所の代表プラン（上記の規則）。omiai は IBJ 掲載のお見合い料（"" は掲載なし）
const shops = [
  { id: "45362", name: "キャリアドメインマリッジ", area: "鶴間駅 徒歩3分", plan: "ベーシックコース", ini: 88000, mo: 9900, se: 154000, omiai: "" },
  { id: "28780", name: "スポ婚", area: "中央林間駅 徒歩7分", plan: "スタンダードプラン", ini: 55000, mo: 11000, se: 198000, omiai: "" },
  { id: "07376", name: "カンパネラ", area: "中央林間駅 徒歩1分", plan: "30代月会費コース ※1", ini: 33000, mo: 13000, se: 250000, omiai: "0円" },
  { id: "96312", name: "婚活サロンサンティエ", area: "つきみ野駅 徒歩5分", plan: "ベーシックコース", ini: 77000, mo: 13200, se: 242000, omiai: "" },
  { id: "91698", name: "ブライダルピース大和", area: "南林間駅 徒歩2分", plan: "スタンダートコース ※2", ini: 286000, mo: 0, se: 220000, omiai: "" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（14神奈川県）
const trend = [
  { year: 2019, city: 1345, divorce: 427, ebina: 706, zama: 634, fujisawa: 2137, pref: 45922 },
  { year: 2020, city: 1233, divorce: 430, ebina: 635, zama: 511, fujisawa: 1814, pref: 39641 },
  { year: 2021, city: 1199, divorce: 384, ebina: 642, zama: 498, fujisawa: 1847, pref: 38664 },
  { year: 2022, city: 1305, divorce: 409, ebina: 614, zama: 535, fujisawa: 1904, pref: 40191 },
  { year: 2023, city: 1121, divorce: 386, ebina: 612, zama: 448, fujisawa: 1775, pref: 38176 },
  { year: 2024, city: 1226, divorce: 397, ebina: 615, zama: 496, fujisawa: 1851, pref: 39586 },
  { year: 2025, city: 1226, divorce: 421, ebina: 604, zama: 508, fujisawa: 1957, pref: 40263 },
];

// 近隣市の比較（neighbor_compare.csv）。ibj＝IBJ市ページの相談所数（2026-12-21、null＝市ページ404）、m/f＝令和2年国勢調査の25〜39歳の未婚者数
const neighbors = [
  { city: "大和市", ibj: 5, url: IBJ_CITY_URL, mar19: 1345, mar25: 1226, m: 8711, f: 6923, f3034: "32.6%", m3034: "43.9%" },
  { city: "藤沢市", ibj: 21, url: IBJ_FUJISAWA_URL, mar19: 2137, mar25: 1957, m: 16675, f: 12416, f3034: "34.6%", m3034: "48.0%" },
  { city: "海老名市", ibj: 7, url: IBJ_EBINA_URL, mar19: 706, mar25: 604, m: 5577, f: 3768, f3034: "27.8%", m3034: "45.1%" },
  { city: "座間市", ibj: 4, url: IBJ_ZAMA_URL, mar19: 634, mar25: 508, m: 4970, f: 3717, f3034: "35.3%", m3034: "48.1%" },
  { city: "綾瀬市", ibj: null, url: "", mar19: 323, mar25: 268, m: 2935, f: 1867, f3034: "29.5%", m3034: "46.4%" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は大和市の未婚者数、率は配偶関係不詳を除いて算出
const census = [
  { age: "25〜29歳", cM: 3914, cF: 3452, rM: "70.6%", rF: "60.4%", kM: "75.8%", kF: "65.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 2634, cF: 1994, rM: "43.9%", rF: "32.6%", kM: "48.6%", kF: "35.7%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 2163, cF: 1477, rM: "32.0%", rF: "21.8%", kM: "34.9%", kF: "23.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 2200, cF: 1475, rM: "28.2%", rF: "19.1%", kM: "29.1%", kF: "18.6%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 2750, cF: 1659, rM: "29.2%", rF: "18.0%", kM: "28.1%", kF: "17.0%", jM: "27.2%", jF: "17.6%" },
];

export const metadata: Metadata = {
  title: "大和市の結婚相談所｜市内5件の1年総額は中央値439,000円、近隣市との比較と県・市の結婚支援",
  description:
    "大和市内のIBJ加盟相談所5件の公表料金から成婚料込みの1年総額を計算し、中央値439,000円を算出しました。駅別の所在地、近隣4市との比較、市と県の結婚支援、婚姻件数と未婚率を公式情報で掲載しています。",
  alternates: { canonical: "/knowledge/yamato/" },
};

const faqs = [
  {
    q: "大和市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJ公式サイトに掲載されている大和市内の加盟相談所5件について、条件のないプラン（全プランが年代別の相談所は掲載1番目のプラン）の1年総額（入会時初期費用＋月会費12か月分＋成婚料）を当サイトで計算したところ、中央値は439,000円、範囲は360,800円〜506,000円でした。当サイトが料金を確認した全国22社の中央値399,200円を下回ったのは5件中2件です。お見合い料やオプション費用は含んでいません。",
  },
  {
    q: "大和駅の近くに結婚相談所はありますか？",
    a: "2026年12月21日時点でIBJの大和市のページに掲載されている5件は、中央林間駅（2件）・鶴間駅・つきみ野駅・南林間駅が最寄りで、大和駅を最寄りとする相談所は掲載されていませんでした。IBJ以外の連盟や独立系の相談所は含まない件数です。",
  },
  {
    q: "大和市が運営する婚活イベントや新婚世帯向けの補助金はありますか？",
    a: "神奈川県の恋カナ！サイトの「市町村の結婚支援情報」では、出会いのイベントの掲載（相模原市・三浦市・秦野市・厚木市）と、新婚世帯等への経済的補助事業の実施13市町村のいずれにも、大和市は含まれていません（2026年12月21日確認）。市の公式サイトでも、現在募集中の市主催の婚活イベントや結婚新生活支援事業は確認できませんでした。2025年9月21日には、大和市の協力で県の婚活イベントが大和市文化創造拠点シリウスで開かれています。",
  },
  {
    q: "大和市在住で申し込める婚活イベントはありますか？",
    a: "神奈川県の恋カナ！婚活イベントは、開催地にかかわらず神奈川県在住の独身の方が申し込めます。2026年12月21日時点では、逗子市（2027年1月16日、22〜35歳）・二宮町（1月24日、30〜45歳）・川崎市（2月20日、28〜39歳）の3回を募集しています。参加費は3,000円〜3,800円で、申込多数の場合は抽選です。",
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
  headline: "大和市の結婚相談所：市内5件の料金と所在地、近隣市との比較、市と県の結婚支援、婚姻件数と未婚率",
  description:
    "大和市内のIBJ加盟相談所5件の料金の集計、藤沢市・海老名市・座間市・綾瀬市との比較、市と県の結婚支援の現状、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/yamato/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "大和市の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/yamato/" },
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

export default function KnowledgeYamato() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const median = totals[Math.floor(totals.length / 2)];
  const below = totals.filter((t) => t < 399200).length;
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
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "大和市の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          大和市の結婚相談所：市内5件の料金と所在地、近隣市との比較、市と県の結婚支援、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月21日（料金・イベント・制度の有無は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />大和市内の結婚相談所は5件で、成婚料込みの1年総額は中央値439,000円です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ公式サイトに掲載されている大和市内の加盟相談所は<strong>5件</strong>で、成婚料込みの1年総額は<strong>中央値439,000円</strong>（360,800円〜506,000円）でした。全国22社の中央値399,200円を下回るのは2件です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>5件の最寄り駅は<strong>中央林間（2件）・鶴間・つきみ野・南林間</strong>で、いずれも大和駅より北側の駅です。<strong>大和駅を最寄りとする相談所は掲載されていません</strong>。25〜39歳の未婚者1万人あたりの相談所数は3.2件で、藤沢市（7.2件）・海老名市（7.5件）・座間市（4.6件）より少なくなっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市主催の婚活イベントと新婚世帯向けの補助（結婚新生活支援事業）は、当サイトが確認した範囲では<strong>大和市にありません</strong>。県の恋カナ！婚活イベントは県内在住であれば申し込め、現在は逗子・二宮・川崎の3回を募集しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>大和市の婚姻件数は2025年に1,226件で、2019年比の減少は約8.8%と県全体（約12.3%）より小さく、政令指定都市を除く県内16市で3番目の件数です。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>大和市にお住まいの方が利用できる婚活の場</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場</th><th className={th}>費用</th><th className={th}>対象</th><th className={th}>2026年12月21日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={IBJ_CITY_URL} {...ext}>市内のIBJ加盟相談所</a><br />（民間・5件）</td><td className={td}>1年総額の中央値 439,000円（360,800円〜506,000円）</td><td className={td}>各相談所の入会条件による</td><td className={td}>相談所ごとの料金は下の表のとおり</td></tr>
                  <tr className={tr}><td className={td}><a href={KOIKANA_EVENT_URL} {...ext}>恋カナ！婚活イベント</a><br />（神奈川県主催）</td><td className={td}>1回 3,000円〜3,800円（募集中の3回）</td><td className={td}>神奈川県在住の独身の方（年齢条件は回ごとに異なる）</td><td className={td}>逗子市・二宮町・川崎市の回を募集中。大和市内の回は令和7年度（2025年9月21日）に開催</td></tr>
                  <tr className={tr}><td className={td}><a href={OIWAI_URL} {...ext}>恋カナ！結婚祝い金</a><br />（神奈川県）</td><td className={td}>1組3万円（成婚レポートの記事作成に協力）、顔写真の掲載にも協力すると8万円</td><td className={td}>令和5年度以降の恋カナ！婚活イベントを通じて成婚した夫婦（申請時に夫婦のどちらかが県内在住）</td><td className={td}>婚姻届の提出日から6か月以内に申請</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所<br />（当サイト実査22社）</td><td className={td}>1年総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                  <tr className={tr}><td className={td}>市主催の婚活イベント・結婚相談</td><td className={td}>—</td><td className={td}>—</td><td className={td}>県の市町村一覧に掲載なし。市の公式サイトでも確認できませんでした</td></tr>
                  <tr className={tr}><td className={td}>市の新婚世帯向け補助（結婚新生活支援事業）</td><td className={td}>—</td><td className={td}>—</td><td className={td}>県の実施市町村一覧（13市町村）に掲載なし。市の公式サイトでも確認できませんでした</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも2026年12月21日確認）。市内5件と22社の総額は、1年で成婚退会した場合の当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市内の結婚相談所5件の料金を集計しました</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで大和市の加盟相談所を検索すると、2026年12月21日時点で{shops.length}件が掲載されていました。当サイトでは、各相談所のページに掲載された料金プラン（計10プラン）について、1年間活動して成婚した場合の総額を「入会時初期費用＋月会費×12か月＋成婚料」で計算しています。相談所ごとの代表値は、プラン名に年代・年齢などの条件がないプランのうち、総額が最も低いものです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>最寄り駅</th><th className={th}>プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={td}><a href={ibjShopUrl(s.id)} {...ext}>{s.name}</a></td><td className={td}>{s.area}</td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{s.omiai || "掲載なし"}</td><td className={td}>{num(total(s))}円</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>※1 カンパネラは掲載3プランがすべて年代・年齢別（30代・20代・一般（40〜64歳））のため、掲載1番目の30代月会費コースを代表値としています。20代月会費コースは363,000円、一般（40〜64歳）月会費コースは567,000円です。<br />※2 ブライダルピース大和のスタンダートコース（IBJの表記のまま）は月会費0円で、年会費187,000円と入会金33,000円がIBJのページに別行で表示されています。当サイトでは入会時初期費用286,000円にこれらが含まれるものとして計算しました。同じ相談所の月会費コース（初期費用107,800円・月会費19,800円・成婚料275,000円）は620,400円です。</p>
            <p>
              5件の1年総額の中央値は{num(median)}円で、当サイトが料金を確認した全国22社の中央値399,200円を約4万円上回ります。399,200円を下回ったのは{below}件（キャリアドメインマリッジの360,800円、スポ婚の385,000円）でした。項目別の中央値は初期費用77,000円、月会費11,000円、成婚料220,000円です。
            </p>
            <p>
              料金の組み立ては相談所ごとに大きく異なります。キャリアドメインマリッジは成婚料が154,000円と5件で最も低く、IBJのページで「成功報酬型の料金プラン」と説明されています。カンパネラは初期費用が33,000円と最も低い一方、成婚料は250,000円です。ブライダルピース大和のスタンダートコースは、月会費の代わりに入会時にまとめて支払う形式で、初期費用は286,000円です。初期費用だけで比べると順位が入れ替わるため、1年総額と支払いの時期の両方を確認することをおすすめします。お見合い料が掲載されているのはカンパネラ（0円）のみで、残りの4件はIBJのページに記載がありません。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">駅別の所在地</h3>
            <p>
              5件の最寄り駅は、中央林間駅が2件（徒歩1分・徒歩7分）、鶴間駅・つきみ野駅・南林間駅が各1件（徒歩2〜5分）で、すべて駅から徒歩7分以内です。市役所のある大和駅や、市南部の桜ヶ丘駅・高座渋谷駅を最寄りとする相談所は、IBJの大和市のページには掲載されていません。市の南部にお住まいの方は、隣接する藤沢市（IBJ加盟21件）の相談所も選択肢になります。オンライン面談への対応状況は、当サイトでは確認していません。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「神奈川県大和市のおすすめ結婚相談所一覧」</a>と各相談所ページ（表内のリンク）（いずれも2026年12月21日確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。IBJの各相談所ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。1年総額にはお見合い料・オプション費用・更新料を含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>藤沢市・海老名市・座間市・綾瀬市との比較</h2>
          <div className={body}>
            <p>
              大和市と隣接する4市について、IBJの市ページに掲載された加盟相談所の数、婚姻件数、25〜39歳の未婚者数を並べました。相談所の数を未婚者数で割った値は、当サイトが独自に算出したものです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市</th><th className={th}>IBJ加盟相談所</th><th className={th}>婚姻件数<br />2019年→2025年</th><th className={th}>25〜39歳の未婚者<br />男性／女性</th><th className={th}>未婚者1万人あたりの相談所</th><th className={th}>30〜34歳の未婚率<br />女性／男性</th></tr></thead>
                <tbody>
                  {neighbors.map((n) => (
                    <tr key={n.city} className={tr}><td className={td}>{n.city}</td><td className={td}>{n.ibj === null ? "市ページなし" : <a href={n.url} {...ext}>{n.ibj}件</a>}</td><td className={td}>{num(n.mar19)}件→{num(n.mar25)}件（{rate(n.mar19, n.mar25)}%）</td><td className={td}>{num(n.m)}人／{num(n.f)}人</td><td className={td}>{n.ibj === null ? "—" : `${((n.ibj / (n.m + n.f)) * 10000).toFixed(1)}件`}</td><td className={td}>{n.f3034}／{n.m3034}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              大和市の25〜39歳の未婚者は約1万5,600人で、藤沢市に次いで多い一方、IBJ加盟相談所は5件にとどまり、未婚者1万人あたりでは3.2件と、比較した4市（綾瀬市を除く）で最も少なくなっています。婚姻件数の2019年比の減少率（約8.8%）は藤沢市（約8.4%）とほぼ同じで、海老名市（約14.4%）・綾瀬市（約17.0%）・座間市（約19.9%）より小さい水準です。25〜39歳の未婚者の男女比（女性1人に対する男性の人数）は約1.26人で、5市の中で最も男女の人数が近い構成です。
            </p>
            <p className={src}>出典：IBJ<a href={IBJ_CITY_URL} {...ext}>大和市</a>・<a href={IBJ_FUJISAWA_URL} {...ext}>藤沢市</a>・<a href={IBJ_EBINA_URL} {...ext}>海老名市</a>・<a href={IBJ_ZAMA_URL} {...ext}>座間市</a>の各市ページの「相談所数」（2026年12月21日確認。綾瀬市は市ページが見つかりませんでした）、厚生労働省「人口動態統計（確定数）」中巻 第2表、総務省統計局「令和2年国勢調査」第4-3表。相談所の数は面談の拠点の数で、市外在住の方も利用できます。1万人あたりの件数・増減率・男女比は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>大和市の結婚支援の現状</h2>
          <div className={body}>
            <p>
              神奈川県の恋カナ！サイトの「市町村の結婚支援情報」（2026年12月21日確認）では、出会いのイベント・セミナーの掲載は相模原市・三浦市・秦野市・厚木市、新婚世帯等への経済的補助事業の掲載は相模原市・横須賀市など13市町村で、いずれにも大和市は含まれていません。大和市の公式サイトでも、現在募集中の市主催の婚活イベントや、結婚新生活支援事業の案内は確認できませんでした。
            </p>
            <p>
              市が協力した事業としては、2025年9月21日に県の恋カナ！婚活イベント（令和7年度第5回）が大和市文化創造拠点シリウスで開かれています。市の「国際スポーツ＆ウェルネスウィークエンド関東、家族みんなで健幸イベント」と連動した企画で、ミニゲームとチェアヨガを取り入れた内容でした。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>令和7年度 第5回「楽しく動いて、健幸ライフスタイル恋活＠大和」</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>開催日時・会場</td><td className={td}>2025年9月21日（日）14時〜17時、大和市文化創造拠点シリウス6階（大和駅から徒歩3分）</td></tr>
                  <tr className={tr}><td className={td}>定員・参加費</td><td className={td}>54名（男女各27名、応募多数の場合は抽選）、2,500円（税込）</td></tr>
                  <tr className={tr}><td className={td}>参加条件</td><td className={td}>30歳以上45歳以下、独身、神奈川県在住、婚活目的、イベント後のアンケートに協力できる方</td></tr>
                  <tr className={tr}><td className={td}>内容</td><td className={td}>事前セミナー、自己紹介、ミニゲームとチェアヨガ体験、軽食、フリータイム、希望者は個別相談</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">市のアンケートに見る出会いのきっかけ（2015年）</h3>
            <p>
              大和市が総合戦略の策定に向けて2015年6〜7月に実施したアンケートでは、市内の夫婦世帯（回答854件）が知り合ったきっかけは「職場や仕事の関係で」が36.5%で最も多く、「結婚相談所で」は18件（約2.1%）でした。独身者（18〜49歳の未婚者、回答392件）では「交際している異性はいない」が61.0%で、そのうち「交際を望んでいる」は58.6%でした。定住意向アンケート（回答951件、複数回答）で市に求める取り組みとして「出会いの機会の提供支援」を選んだのは26件です。約10年前の調査で、回収率は独身者19.6%と低いため、現在の状況とは異なる可能性があります。
            </p>
            <p className={src}>出典：神奈川県 恋カナ！<a href={SUPPORT_URL} {...ext}>「市町村の結婚支援情報（出会いのイベント・セミナー）」</a>・<a href={SUBSIDY_LIST_URL} {...ext}>「新婚世帯等への経済的補助事業」</a>・<a href={EV_YAMATO_URL} {...ext}>令和7年度第5回の詳細</a>・<a href={EV_YAMATO_REPORT_URL} {...ext}>イベントレポート</a>（いずれも2026年12月21日確認）、<a href={SURVEY_URL} {...ext}>大和市「総合戦略の策定に向けたアンケート結果」</a>。割合は同資料の記載、約2.1%は当サイト算出（18÷854）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>2026年12月21日時点で申し込める県の婚活イベント</h2>
          <div className={body}>
            <p>恋カナ！のイベントは、開催地にかかわらず神奈川県在住の方が申し込めます（いずれも申込多数の場合は抽選）。恋カナ！のトップページでは2026年12月17日に第13〜15回の募集開始が告知されており、同日時点で事業の停止に関するお知らせは掲載されていません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催地</th><th className={th}>開催日</th><th className={th}>年齢</th><th className={th}>定員・参加費</th><th className={th}>申込締切</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={EV13_URL} {...ext}>第13回 逗子市</a></td><td className={td}>2027年1月16日（土）</td><td className={td}>22〜35歳</td><td className={td}>男女各20名・3,000円</td><td className={td}>2027年1月6日 14時</td></tr>
                  <tr className={tr}><td className={td}><a href={EV14_URL} {...ext}>第14回 二宮町</a></td><td className={td}>2027年1月24日（日）</td><td className={td}>30〜45歳</td><td className={td}>男女各25名・3,800円</td><td className={td}>2027年1月8日 14時</td></tr>
                  <tr className={tr}><td className={td}><a href={EV15_URL} {...ext}>第15回 川崎市</a></td><td className={td}>2027年2月20日（土）</td><td className={td}>28〜39歳</td><td className={td}>男女各18名・3,000円</td><td className={td}>2027年2月5日 14時</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：神奈川県<a href={KOIKANA_URL} {...ext}>「恋カナ！プロジェクト」トップ</a>・<a href={KOIKANA_EVENT_URL} {...ext}>「婚活イベント情報」</a>・第13〜15回の各詳細ページ・<a href={OIWAI_URL} {...ext}>「結婚祝い金について」</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>大和市の婚姻件数の推移</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>大和市の婚姻</th><th className={th}>大和市の離婚</th><th className={th}>藤沢市の婚姻</th><th className={th}>海老名市の婚姻</th><th className={th}>座間市の婚姻</th><th className={th}>神奈川県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.fujisawa)}件</td><td className={td}>{num(t.ebina)}件</td><td className={td}>{num(t.zama)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              大和市の婚姻件数は2019年の{num(first.city)}件から2020年に{num(trend[1].city)}件へ減り、2022年に{num(trend[3].city)}件まで戻ったのち、2023年の{num(trend[4].city)}件が7年間で最も少ない年でした。2024年と2025年はいずれも{num(last.city)}件で、2019年比では約{Math.abs(Number(rate(first.city, last.city)))}%の減少です。神奈川県全体の減少率（約{Math.abs(Number(rate(first.pref, last.pref)))}%）より小さく、2025年の婚姻件数は政令指定都市3市を除く県内16市のうち、藤沢市・横須賀市に次ぐ3番目です。離婚件数は2025年に{num(last.divorce)}件でした。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（14神奈川県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月21日確認）。増減率・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>大和市の年代別の未婚率と未婚者の人数</h2>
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
              大和市の未婚率は、25〜39歳では男女とも県と全国を下回っています。たとえば25〜29歳の男性は70.6%で、県（75.8%）より5.2ポイント低い水準です。一方、40歳以上では女性の未婚率が県をやや上回り（40〜44歳 19.1%、45〜49歳 18.0%）、45〜49歳の男性も29.2%と県（28.1%）より高くなっています。25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です。同じ計算で神奈川県は約1.31人、全国は約1.29人です。
            </p>
            <p>
              令和2年（2020年）10月時点の常住者の集計で、結婚を希望しているかどうかは含まれないため、実際に婚活をしている方の人数や男女比とは異なる点にご留意ください。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月21日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>5件の公式サイトの料金表</strong>：IBJの掲載料金のみで集計しており、各相談所の公式サイトとの照合は行っていません。ブライダルピース大和の入会金・年会費が入会時初期費用に含まれるかどうかも、IBJのページからは確定できませんでした。</li>
              <li><strong>お見合い料の有無</strong>：カンパネラ以外の4件はIBJのページに記載がなく、無料かどうかは確認できていません。無料相談でご確認ください。</li>
              <li><strong>大和市内で開かれた恋カナ！イベントの参加者数とカップル成立数</strong>：令和7年度第5回のイベントレポートに人数の記載はありませんでした。</li>
              <li><strong>大和市の公式サイト内の網羅的な検索</strong>：市のサイト内検索は外部の検索サービスを使っており、当サイトでは恋カナ！の市町村一覧とWeb検索で確認しています。地域の団体や施設が独自に開く出会いのイベントは網羅できていません。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。綾瀬市はIBJの市ページが見つからなかったため、相談所数の比較から除いています。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/yokohama/" className={pill}>横浜・神奈川の結婚相談所</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/ebina/" className={pill}>海老名市の婚活</Link>
            <Link href="/knowledge/fujisawa/" className={pill}>藤沢市の婚活</Link>
            <Link href="/knowledge/sagamihara/" className={pill}>相模原市の婚活</Link>
            <Link href="/knowledge/machida/" className={pill}>町田市の婚活</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

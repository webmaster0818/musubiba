import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-19 確認）。
// ・IBJ 加盟相談所：IBJ「神奈川県藤沢市のおすすめ結婚相談所一覧」https://www.ibjapan.com/area/kanagawa/fujisawa/（相談所数21件、1〜2ページ）と
//   各相談所ページ https://www.ibjapan.com/area/kanagawa/<加盟番号>/ の料金プラン（21件・47プラン）。
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（成婚料込み。お見合い料・オプション・更新料は含まない。兄弟ページ kawasaki・nerima と同じ定義）。
//   各相談所の代表値は「プラン名に年代・家族構成・性別の条件が書かれていないプラン」のうち1年総額が最も低いもの
//   （条件語：U29・20代・20歳・29歳・Z世代・シングル・男性コース・女性コース・限定。「IBJ限定」は条件に含めない）。
//   元の行：ibj_plans.csv（全47プラン）・ibj_shop_summary.csv（代表値）・ibj_town_groups.csv（町名別）。scripts/ibjplans.py・agg.py・town.py
// ・婚姻件数・離婚件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（14神奈川県）e-Stat 各年CSV（fileKind=1）
//   2019=000031981470 / 2020=000032118493 / 2021=000032235734 / 2022=000040101487 / 2023=000040207080 / 2024=000040320342 / 2025=000040503606
//   元の行：vital_rows.csv（scripts/vital.py）。増減率・割合は当サイト算出。
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出（census_rows.csv・census_calc.csv）
// ・藤沢市「藤沢市子ども・若者共育計画」（2025年3月）https://www.city.fujisawa.kanagawa.jp/documents/30504/keikakuhonntaizennbunn.pdf
//   図表10（若者世代意識調査の概要：15〜39歳の市民6,000人、有効回答1,320件・22.0％、2024年6月14日〜7月1日）、図表79・80、p.44（政策の希望）、
//   平均初婚年齢（2022年 夫31.9歳・妻30.3歳、資料：神奈川県衛生統計年報）
// ・藤沢市「2026年リニューアル！『ご当地婚姻届』」（ページ番号23762、2026年9月1日更新）https://www.city.fujisawa.kanagawa.jp/kouhou/2020gotoutikonintodoke.html
// ・神奈川県「恋カナ！プロジェクト」トップ・婚活イベント情報・第11回（2026年11月29日、江の島ヨットハーバー）・第11回（2025年11月30日）・同レポート・
//   第13〜15回（募集中）・結婚祝い金・市町村の結婚支援情報（出会いのイベント／新婚世帯等への経済的補助事業＝13市町村、藤沢市なし）
// ・大手の店舗：オーネット公式「店舗一覧」（全国39店舗・神奈川県は横浜店）、パートナーエージェント公式トップの店舗一覧（神奈川県は横浜店）
// ・民間24社の1年総額：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const IBJ_CITY_URL = "https://www.ibjapan.com/area/kanagawa/fujisawa/";
const ibjShopUrl = (id: string) => `https://www.ibjapan.com/area/kanagawa/${id}/`;
const PLAN_URL = "https://www.city.fujisawa.kanagawa.jp/documents/30504/keikakuhonntaizennbunn.pdf";
const GOTOUCHI_URL = "https://www.city.fujisawa.kanagawa.jp/kouhou/2020gotoutikonintodoke.html";
const KOIKANA = "https://www.pref.kanagawa.jp/osirase/0214/koikana";
const KOIKANA_URL = `${KOIKANA}/index.html`;
const KOIKANA_EVENT_URL = `${KOIKANA}/event/`;
const EV2026_11_URL = `${KOIKANA}/event/detail_2026_11.html`;
const EV2025_11_URL = `${KOIKANA}/event/detail_2025_11.html`;
const REPORT2025_11_URL = `${KOIKANA}/event/report2025_11.html`;
const EV13_URL = `${KOIKANA}/event/detail_2026_13.html`;
const EV14_URL = `${KOIKANA}/event/detail_2026_14.html`;
const EV15_URL = `${KOIKANA}/event/detail_2026_15.html`;
const OIWAI_URL = `${KOIKANA}/oiwaikin/`;
const SUPPORT_URL = `${KOIKANA}/support/index.html`;
const SUBSIDY_LIST_URL = `${KOIKANA}/support/list02.html`;
const ONET_BRANCH_URL = "https://onet.co.jp/branch/";
const PA_URL = "https://www.p-a.jp/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503606";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981470";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJ掲載の藤沢市内21件。各相談所の代表プラン（上記の規則）。omiai は IBJ 掲載のお見合い料（"" は掲載なし）
const shops = [
  { id: "22449", name: "婚活アトリエ ECLORE", area: "鵠沼海岸付近", plan: "ライトプラン", ini: 22000, mo: 8800, se: 110000, omiai: "8,800円" },
  { id: "34851", name: "結婚相談所ＫＨＭ", area: "辻堂神台付近", plan: "オンラインサポートプラン", ini: 30000, mo: 10000, se: 100000, omiai: "" },
  { id: "48514", name: "to Me", area: "藤沢駅 徒歩5分", plan: "to Me PLAN", ini: 0, mo: 3000, se: 300000, omiai: "" },
  { id: "83996", name: "湘南婚活サロン プリズムの詩", area: "辻堂神台付近", plan: "ライトプラン", ini: 66000, mo: 8800, se: 165000, omiai: "5,500円" },
  { id: "19744", name: "マリッジプロジェクト", area: "辻堂駅 徒歩8分", plan: "チャレンジプラン", ini: 330000, mo: 0, se: 10000, omiai: "" },
  { id: "03748", name: "湘南の結婚相談所 吉日結び", area: "下土棚付近", plan: "スタンダードプラン", ini: 77000, mo: 7700, se: 220000, omiai: "" },
  { id: "90186", name: "NITO.", area: "遠藤付近", plan: "ライトプラン", ini: 50000, mo: 10000, se: 220000, omiai: "0円" },
  { id: "30098", name: "Z婚", area: "辻堂元町付近", plan: "通常プラン", ini: 70000, mo: 10000, se: 200000, omiai: "" },
  { id: "52442", name: "湘南婚sulting", area: "善行付近", plan: "通常プラン", ini: 55000, mo: 11000, se: 220000, omiai: "" },
  { id: "31653", name: "choice marriage", area: "藤沢駅 徒歩4分", plan: "セルフプロデュースプラン", ini: 88000, mo: 8800, se: 220000, omiai: "2,200円" },
  { id: "24612", name: "ご縁の相談窓口セカンドマリアージュ湘南", area: "鵠沼海岸付近", plan: "ライトプラン", ini: 66000, mo: 11000, se: 220000, omiai: "0円" },
  { id: "42180", name: "サンテマリアージュ辻堂", area: "辻堂駅 徒歩5分", plan: "エコノミークラス", ini: 88000, mo: 11000, se: 198000, omiai: "0円" },
  { id: "73309", name: "縁結びPRINTEMPS", area: "鵠沼橘付近", plan: "レギュラーコース", ini: 80000, mo: 12000, se: 200000, omiai: "" },
  { id: "99321", name: "coco le mariage", area: "鵠沼東付近", plan: "スタンダードプラン", ini: 88000, mo: 13000, se: 187000, omiai: "" },
  { id: "62060", name: "Coco marie（ココマリエ）", area: "片瀬海岸付近", plan: "ライトプラン", ini: 82500, mo: 11000, se: 220000, omiai: "" },
  { id: "57551", name: "全国聴覚障がい者婚活支援協会", area: "湘南江の島駅 徒歩4分", plan: "特別婚活コース ※", ini: 290500, mo: 5500, se: 100000, omiai: "0円" },
  { id: "17031", name: "良縁本舗 源屋", area: "藤沢駅 徒歩5分", plan: "源屋『若草』プラン", ini: 99000, mo: 11000, se: 250000, omiai: "0円" },
  { id: "44603", name: "縁rich", area: "鵠沼松が岡付近", plan: "スタンダードコース", ini: 77000, mo: 13200, se: 253000, omiai: "0円" },
  { id: "91175", name: "PRIME ONE MARRIAGE", area: "片瀬海岸付近", plan: "PRIME PLAN：プライム", ini: 110000, mo: 16500, se: 220000, omiai: "0円" },
  { id: "13470", name: "ツヴァイ藤沢店", area: "藤沢駅 徒歩5分", plan: "IBJプラン", ini: 129800, mo: 18700, se: 220000, omiai: "" },
  { id: "12651", name: "婚活サロン ナネア", area: "藤沢駅 徒歩5分", plan: "naneaプラン", ini: 150000, mo: 15000, se: 250000, omiai: "" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（14神奈川県）
const trend = [
  { year: 2019, city: 2137, divorce: 743, chigasaki: 1015, kamakura: 691, pref: 45922 },
  { year: 2020, city: 1814, divorce: 629, chigasaki: 885, kamakura: 621, pref: 39641 },
  { year: 2021, city: 1847, divorce: 643, chigasaki: 842, kamakura: 556, pref: 38664 },
  { year: 2022, city: 1904, divorce: 699, chigasaki: 902, kamakura: 559, pref: 40191 },
  { year: 2023, city: 1775, divorce: 623, chigasaki: 850, kamakura: 539, pref: 38176 },
  { year: 2024, city: 1851, divorce: 699, chigasaki: 875, kamakura: 536, pref: 39586 },
  { year: 2025, city: 1957, divorce: 680, chigasaki: 853, kamakura: 597, pref: 40263 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は藤沢市の未婚者数、率は配偶関係不詳を除いて算出
const census = [
  { age: "25〜29歳", cM: 7524, cF: 5993, rM: "76.7%", rF: "64.6%", kM: "75.8%", kF: "65.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 5017, cF: 3563, rM: "48.0%", rF: "34.6%", kM: "48.6%", kF: "35.7%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 4134, cF: 2860, rM: "32.5%", rF: "21.8%", kM: "34.9%", kF: "23.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 4065, cF: 2741, rM: "26.7%", rF: "17.8%", kM: "29.1%", kF: "18.6%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 4717, cF: 2934, rM: "26.1%", rF: "16.0%", kM: "28.1%", kF: "17.0%", jM: "27.2%", jF: "17.6%" },
];

export const metadata: Metadata = {
  title: "藤沢の婚活｜市内の結婚相談所21件の1年総額は中央値418,000円、市の支援と県の江の島イベント",
  description:
    "藤沢市内のIBJ加盟相談所21件の公表料金から成婚料込みの1年総額を計算し、中央値418,000円を算出しました。市の若者意識調査、新婚補助の有無、県の恋カナ！の江の島イベント、婚姻件数と未婚率も公式情報で掲載しています。",
  alternates: { canonical: "/knowledge/fujisawa/" },
};

const faqs = [
  {
    q: "藤沢市に市の結婚相談所や婚活イベントはありますか？",
    a: "2026年12月19日に当サイトが藤沢市と神奈川県の公式サイトを確認した範囲では、藤沢市が運営する結婚相談所や、市が主催する婚活イベントは見当たりませんでした。神奈川県の恋カナ！サイトの「市町村の結婚支援情報（出会いのイベント・セミナー）」に掲載されている市は相模原市・三浦市・秦野市・厚木市で、藤沢市は含まれていません。藤沢市内では、県の恋カナ！プロジェクトが2025年度・2026年度とも江の島ヨットハーバーで婚活イベントを開いています。",
  },
  {
    q: "藤沢市に新婚世帯向けの補助金（結婚新生活支援事業）はありますか？",
    a: "神奈川県の恋カナ！サイトが掲載する「新婚世帯等への経済的補助事業」の実施市町村は13市町村（相模原市・横須賀市・三浦市・秦野市など）で、藤沢市は含まれていません。藤沢市の公式サイトと、市の総合指針の事業集（令和8年度版）でも、結婚新生活支援事業は確認できませんでした（2026年12月19日確認）。制度は年度ごとに変わるため、新居の契約前に市の窓口でもご確認ください。",
  },
  {
    q: "藤沢市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJ公式サイトに掲載されている藤沢市内の加盟相談所21件について、条件のないプランのうち最も安いものの1年総額（入会時初期費用＋月会費12か月分＋成婚料）を当サイトで計算したところ、中央値は418,000円、範囲は237,600円〜580,000円でした。21件中8件が、当サイトが料金を確認した全国24社の中央値399,200円を下回っています。お見合い料やオプション費用は含んでいません。",
  },
  {
    q: "藤沢市にオーネットやパートナーエージェントの店舗はありますか？",
    a: "2026年12月19日に各社の公式サイトの店舗一覧を確認したところ、オーネットとパートナーエージェントの神奈川県内の店舗はいずれも横浜店で、藤沢市内の店舗は掲載されていませんでした。ツヴァイは、IBJ公式サイトに「ツヴァイ藤沢店」（藤沢駅から徒歩5分）が加盟相談所として掲載されており、IBJプランの1年総額は574,200円です。",
  },
  {
    q: "藤沢市の若い世代は、市に婚活支援を求めていますか？",
    a: "藤沢市が2024年に15〜39歳の市民を対象に行った意識調査（有効回答1,320件）では、少子化対策として行政に実施してほしい政策のうち「出会いを目的とするイベント」は11.4％、「結婚を希望する人向け婚活セミナー」は7.0％で、子育て世帯への手当・補助金の拡充（72.4％）などの経済的支援を大きく下回りました。未婚と回答した方に限っても、それぞれ17.5％・10.1％です。",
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
  headline: "藤沢市の婚活の場と費用：市内の結婚相談所21件の料金、市の結婚支援の現状、県の婚活イベント、婚姻件数と未婚率",
  description:
    "藤沢市内のIBJ加盟相談所21件の料金の集計、市の若者世代意識調査、新婚世帯への補助の有無、恋カナ！プロジェクトの江の島イベント、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-19",
  dateModified: "2026-12-19",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/fujisawa/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "藤沢市の婚活", item: "https://mu-su-bi-ba.com/knowledge/fujisawa/" },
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

export default function KnowledgeFujisawa() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const median = totals[Math.floor(totals.length / 2)];
  const below = totals.filter((t) => t < 399200).length;
  const first = trend[0];
  const last = trend[trend.length - 1];
  const low = trend[4];
  const young = census.slice(0, 3);
  const sumM = young.reduce((s, c) => s + c.cM, 0);
  const sumF = young.reduce((s, c) => s + c.cF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "藤沢市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          藤沢市の婚活の場と費用：市内の結婚相談所21件の料金、市の結婚支援の現状、県の婚活イベント、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月19日（料金・イベント・制度の有無は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />藤沢市の婚活は、民間の結婚相談所と神奈川県の婚活イベントが中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ公式サイトに掲載されている藤沢市内の加盟相談所は<strong>21件</strong>です。各相談所の公表料金から成婚料込みの1年総額を計算すると、<strong>中央値は418,000円</strong>（237,600円〜580,000円）でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市が運営する結婚相談所・婚活イベントと、<strong>新婚世帯向けの補助（結婚新生活支援事業）は、当サイトが確認した範囲では藤沢市にありません</strong>。県が掲載する補助の実施13市町村にも藤沢市は含まれていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の恋カナ！プロジェクトは、2025年度・2026年度とも<strong>江の島ヨットハーバーで定員100名規模の婚活イベント（23〜35歳）</strong>を開きました。2026年度の回は終了しており、現在は逗子・二宮・川崎の回を募集しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>藤沢市の婚姻件数は2025年に1,957件で、政令指定都市を除く県内の市で最も多くなっています。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>藤沢市にお住まいの方が利用できる婚活の場</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場</th><th className={th}>費用</th><th className={th}>対象</th><th className={th}>2026年12月19日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={IBJ_CITY_URL} {...ext}>市内のIBJ加盟相談所</a><br />（民間・21件）</td><td className={td}>1年総額の中央値 418,000円（237,600円〜580,000円）</td><td className={td}>各相談所の入会条件による</td><td className={td}>相談所ごとの料金は下の表のとおり</td></tr>
                  <tr className={tr}><td className={td}><a href={KOIKANA_EVENT_URL} {...ext}>恋カナ！婚活イベント</a><br />（神奈川県主催）</td><td className={td}>1回 3,000円〜3,800円（募集中の3回）</td><td className={td}>神奈川県在住の独身の方（年齢条件は回ごとに異なる）</td><td className={td}>藤沢市内の回（2026年11月29日）は終了。逗子・二宮・川崎の回を募集中</td></tr>
                  <tr className={tr}><td className={td}><a href={OIWAI_URL} {...ext}>恋カナ！結婚祝い金</a><br />（神奈川県）</td><td className={td}>受け取る側：1組3万円（顔写真の掲載にも協力すると8万円）</td><td className={td}>令和5年度以降の恋カナ！婚活イベントを通じて成婚した夫婦</td><td className={td}>婚姻届の提出日から6か月以内に申請</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所<br />（当サイト実査24社）</td><td className={td}>1年総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                  <tr className={tr}><td className={td}>市の結婚相談所・婚活イベント</td><td className={td}>—</td><td className={td}>—</td><td className={td}>市の公式サイトで確認できませんでした</td></tr>
                  <tr className={tr}><td className={td}>市の新婚世帯向け補助（結婚新生活支援事業）</td><td className={td}>—</td><td className={td}>—</td><td className={td}>県の実施市町村一覧（13市町村）に掲載なし。市の公式サイトでも確認できませんでした</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも2026年12月19日確認）。市内21件と24社の総額は、1年で成婚退会した場合の当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>藤沢市の結婚支援の現状と、市の若者世代意識調査</h2>
          <div className={body}>
            <p>
              2026年12月19日に藤沢市の公式サイトを確認した範囲では、市が会員を登録してお相手を紹介する結婚相談所や、市が主催する婚活イベントの案内は見当たりませんでした。神奈川県の恋カナ！サイトの「市町村の結婚支援情報」でも、出会いのイベント・セミナーの掲載は相模原市・三浦市・秦野市・厚木市で、藤沢市の掲載はありません。新婚世帯への経済的補助についても、同サイトの一覧に掲載されている13市町村（相模原市・横須賀市・三浦市・秦野市・南足柄市・寒川町など）に藤沢市は含まれておらず、市の総合指針の事業集（令和8年度版）にも該当する事業は見当たりませんでした。
            </p>
            <p>
              結婚に関わる市の取り組みとしては、シティプロモーションの一環として「ご当地婚姻届」があります。市の公式マスコット「ふじキュン♡」のお披露目10周年を記念して2026年にリニューアルされ、市役所本庁舎1階の戸籍届出窓口、各市民センター（藤沢市民センター・村岡市民センターを除く）と石川分館の受付窓口で配布されているほか、市の公式サイトからもダウンロードできます（A3サイズで印刷）。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">市の調査では「相手がいない」が結婚しない理由の最多</h3>
            <p>
              藤沢市は2024年6月14日〜7月1日に、15〜39歳の市民6,000人を対象とする「藤沢市若者世代の結婚・子育てに関する意識調査」を行い、1,320件の有効回答（22.0％）を得ています。主な結果は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>設問</th><th className={th}>回答</th><th className={th}>割合</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td} rowSpan={2}>「結婚せず（パートナーを持たず）、仕事を続ける」と答えた割合（n=1,320）</td><td className={td}>理想の生き方として</td><td className={td}>7.2％</td></tr>
                  <tr className={tr}><td className={td}>実際になりそうな生き方として</td><td className={td}>19.7％</td></tr>
                  <tr className={tr}><td className={td} rowSpan={3}>将来結婚しないと思う理由（上の「実際になりそう」と答えた方、n=260、複数回答）</td><td className={td}>恋人・パートナーがいないから／見つからないと思うから</td><td className={td}>69.6％</td></tr>
                  <tr className={tr}><td className={td}>1人でいる方が、精神的な負担が少ないから</td><td className={td}>59.6％</td></tr>
                  <tr className={tr}><td className={td}>自由を失いたくないから</td><td className={td}>43.1％</td></tr>
                  <tr className={tr}><td className={td} rowSpan={3}>少子化対策として行政に実施してほしい政策（全体）</td><td className={td}>子育て世帯への手当・補助金の拡充</td><td className={td}>72.4％</td></tr>
                  <tr className={tr}><td className={td}>出会いを目的とするイベント</td><td className={td}>11.4％（未婚の方 17.5％）</td></tr>
                  <tr className={tr}><td className={td}>結婚を希望する人向け婚活セミナー</td><td className={td}>7.0％（未婚の方 10.1％）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              結婚しないと思う理由の最多は「相手がいない・見つからない」である一方、行政による出会いの場づくりを求める回答は1割前後にとどまっています。市の計画でも「結婚支援を望む割合は低い傾向」と整理されており、市が婚活イベントを主催していない現状と合わせると、藤沢市にお住まいの方の出会いの場は、県のイベントや民間のサービスが中心になります。なお、同じ計画に掲載された神奈川県衛生統計年報の値では、藤沢市の平均初婚年齢は2022年に夫31.9歳、妻30.3歳で、いずれも上昇傾向です。
            </p>
            <p className={src}>出典：<a href={PLAN_URL} {...ext}>藤沢市「藤沢市子ども・若者共育計画」（2025年3月）図表10・図表79・図表80・p.44、平均初婚年齢の記載</a>（調査の原典は「藤沢市若者世代の結婚・子育てに関する意識調査報告書」2024年8月）、<a href={GOTOUCHI_URL} {...ext}>藤沢市「2026年リニューアル！『ご当地婚姻届』」（2026年9月1日更新）</a>、神奈川県 恋カナ！<a href={SUPPORT_URL} {...ext}>「市町村の結婚支援情報（出会いのイベント・セミナー）」</a>・<a href={SUBSIDY_LIST_URL} {...ext}>「新婚世帯等への経済的補助事業」</a>（いずれも2026年12月19日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>江の島ヨットハーバーで開かれた県の婚活イベント</h2>
          <div className={body}>
            <p>
              神奈川県の恋カナ！プロジェクトは、令和7年度（2025年度）・令和8年度（2026年度）とも第11回を藤沢市の江の島ヨットハーバーで開いています。藤沢市の回は男女各50〜55名の大人数の形式で、2026年12月19日時点で募集中の3回（男女各18〜25名）と比べて定員が2倍以上です。2回の募集内容を比べると次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>令和7年度 第11回</th><th className={th}>令和8年度 第11回</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>名称</td><td className={td}>100人の大恋活祭 in 江の島ヨットハーバー</td><td className={td}>クイズでひらめく恋の予感＠江の島ヨットハーバー</td></tr>
                  <tr className={tr}><td className={td}>開催日時</td><td className={td}>2025年11月30日（日）14時〜17時</td><td className={td}>2026年11月29日（日）14時〜17時15分</td></tr>
                  <tr className={tr}><td className={td}>集合場所</td><td className={td} colSpan={2}>江の島ヨットハーバー内 ヨットハウス2階（小田急江ノ島線 片瀬江ノ島駅から徒歩20分）</td></tr>
                  <tr className={tr}><td className={td}>定員</td><td className={td}>男性50名・女性50名</td><td className={td}>男性55名・女性55名</td></tr>
                  <tr className={tr}><td className={td}>参加費</td><td className={td}>3,000円（税込）</td><td className={td}>2,500円（税込）</td></tr>
                  <tr className={tr}><td className={td}>参加条件</td><td className={td} colSpan={2}>23歳以上35歳以下、独身、神奈川県在住、婚活目的、イベント後のアンケートに協力できる方</td></tr>
                  <tr className={tr}><td className={td}>内容</td><td className={td}>自己紹介ビンゴ、謎解きゲーム、フリー交流（江の島サイダー・しらすコロッケ）</td><td className={td}>自己紹介、グループ対抗クイズ、フリータイム（軽食）、希望者は後日オンラインで個別相談</td></tr>
                  <tr className={tr}><td className={td}>募集の状況</td><td className={td}>県のレポートでは「定員を超えるたくさんのご応募」があり抽選</td><td className={td}>男性枠は申込多数で期日どおり終了、女性枠のみ11月24日まで募集を延長</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              令和8年度の募集では、男性枠が締切日までに埋まった一方で、女性枠は締切を6日間延長しています。参加を検討する方は、毎年秋に県のサイトで告知される募集開始日を確認しておくと申し込みやすくなります。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">2026年12月19日時点で募集中の県の婚活イベント</h3>
            <p>恋カナ！のイベントは開催地にかかわらず神奈川県在住であれば申し込めます。藤沢市から申し込める回は次の3回です（いずれも申込多数の場合は抽選）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>回・開催地</th><th className={th}>開催日</th><th className={th}>年齢</th><th className={th}>定員・参加費</th><th className={th}>申込締切</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={EV13_URL} {...ext}>第13回 逗子市</a>（リビエラ逗子マリーナ）</td><td className={td}>2027年1月16日（土）</td><td className={td}>22〜35歳</td><td className={td}>男女各20名・3,000円</td><td className={td}>2027年1月6日 14時</td></tr>
                  <tr className={tr}><td className={td}><a href={EV14_URL} {...ext}>第14回 二宮町</a>（AT TERRACE ninomiya）</td><td className={td}>2027年1月24日（日）</td><td className={td}>30〜45歳</td><td className={td}>男女各25名・3,800円</td><td className={td}>2027年1月8日 14時</td></tr>
                  <tr className={tr}><td className={td}><a href={EV15_URL} {...ext}>第15回 川崎市</a>（セレサモス宮前店）</td><td className={td}>2027年2月20日（土）</td><td className={td}>28〜39歳</td><td className={td}>男女各18名・3,000円</td><td className={td}>2027年2月5日 14時</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              第13回には、令和8年度の恋カナ！イベントに初めて参加する方の優先枠（男女合計10名）があります。第14回の参加費には、作った灯りを持ち帰る代金が含まれます。恋カナ！のトップページでは2026年12月17日に第13〜15回の募集開始が告知されており、2026年12月19日時点で事業の停止に関するお知らせは掲載されていません。
            </p>
            <p className={src}>出典：神奈川県<a href={KOIKANA_URL} {...ext}>「恋カナ！プロジェクト」トップ</a>・<a href={KOIKANA_EVENT_URL} {...ext}>「婚活イベント情報」</a>・<a href={EV2025_11_URL} {...ext}>令和7年度第11回</a>・<a href={REPORT2025_11_URL} {...ext}>同イベントレポート</a>・<a href={EV2026_11_URL} {...ext}>令和8年度第11回</a>・第13〜15回の各詳細ページ・<a href={OIWAI_URL} {...ext}>「結婚祝い金について」</a>（いずれも2026年12月19日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市内の結婚相談所21件の料金を集計しました</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで藤沢市の加盟相談所を調べたところ、2026年12月19日時点で{shops.length}件が掲載されていました。各相談所のページに掲載された料金プラン（計47プラン）から、1年間活動して成婚した場合の総額を「入会時初期費用＋月会費×12か月＋成婚料」で計算しています。相談所ごとに、プラン名に年代・家族構成・性別の条件が書かれていないプランのうち、総額が最も低いものを代表値としました。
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
            <p className={src}>※全国聴覚障がい者婚活支援協会は、聴覚に障がいのある方を専門とする相談所です。掲載3プランのうち2つが男性・女性別のコース（1年総額 男性440,000円・女性385,000円）のため、規則に従い性別の条件がない特別婚活コースを代表値としています。「付近」はIBJの掲載が町名までの相談所です。</p>
            <p>
              21件の1年総額の中央値は{num(median)}円で、当サイトが料金を確認した全国24社の中央値399,200円より約1.9万円高い水準です。399,200円を下回る相談所は21件中{below}件でした。項目別の中央値は初期費用80,000円、月会費11,000円、成婚料220,000円です。ただし、成婚料が220,000円の相談所は21件中8件にとどまり、100,000円以下（3件）から300,000円まで幅があります。
            </p>
            <p>
              費用の比べ方で注意したい点もあります。総額が低い順の上位4件のうち2件（ECLORE・プリズムの詩）は、お見合い1回ごとに5,500円〜8,800円のお見合い料がかかるプランです。マリッジプロジェクトのチャレンジプランは月会費0円・成婚料10,000円の代わりに初期費用が330,000円で、早く成婚するほど割安になる設計です。to Me は月会費3,000円・成婚料300,000円と、成婚時の負担が大きい料金体系です。1年総額だけでなく、活動期間とお見合いの回数を想定して比較することをおすすめします。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">所在地と条件付きプラン</h3>
            <p>
              所在地を町名で分けると、鵠沼8件、辻堂5件、片瀬3件、藤沢・南藤沢2件、善行・遠藤・下土棚が各1件で、相談所の多くは市の南部に集まっています（当サイト集計）。駅からの所要時間が掲載されている8件は、藤沢駅5件、辻堂駅2件、湘南江の島駅1件でした。残りの13件は町名までの掲載で、出張やオンラインでの面談を案内している相談所もあるため、面談場所は各相談所にご確認ください。
            </p>
            <p>
              29歳以下・20代向け、シングルマザー向けなどの条件付きプランを用意している相談所は4件ありました。条件付きプランを含めて最も低い1年総額は、Z婚の「Z世代時別プラン」（満29歳以下、200,000円）で、縁richの「シングルマザー応援コース」（249,700円）が続きます。該当する方は、条件付きプランの有無も確認すると費用を抑えられる場合があります。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">大手の結婚相談所の店舗</h3>
            <p>
              オーネットの公式サイトの店舗一覧（全国39店舗）と、パートナーエージェントの公式サイトの店舗一覧では、神奈川県内の店舗はいずれも横浜店のみで、藤沢市内の店舗は掲載されていませんでした。ツヴァイは、IBJ公式サイトに「ツヴァイ藤沢店」（藤沢市藤沢484-1、藤沢駅から徒歩5分）が掲載されており、上の表のとおり1年総額は574,200円です。横浜市内の相談所も比べる場合は、<Link href="/area/yokohama/" className="text-[#A08447] underline">横浜・神奈川の結婚相談所一覧</Link>をご覧ください。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「神奈川県藤沢市のおすすめ結婚相談所一覧」</a>と各相談所ページ（表内のリンク）、<a href={ONET_BRANCH_URL} {...ext}>オーネット「店舗一覧」</a>・<a href={PA_URL} {...ext}>パートナーエージェント公式サイト</a>（いずれも2026年12月19日確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。IBJの掲載ページには「料金情報は最新ではない可能性があります」と注記されています。1年総額にはお見合い料・オプション費用・更新料を含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>藤沢市の婚姻件数の推移（湘南の近隣市との比較）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>藤沢市の婚姻</th><th className={th}>藤沢市の離婚</th><th className={th}>茅ヶ崎市の婚姻</th><th className={th}>鎌倉市の婚姻</th><th className={th}>神奈川県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.chigasaki)}件</td><td className={td}>{num(t.kamakura)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              藤沢市の婚姻件数は、2023年の{num(low.city)}件を底に2024年・2025年と増え、2025年は{num(last.city)}件でした（2023年比で約{rate(low.city, last.city)}%増）。2019年の{num(first.city)}件と比べると約{Math.abs(Number(rate(first.city, last.city)))}%の減少で、神奈川県全体（約{Math.abs(Number(rate(first.pref, last.pref)))}%減）や茅ヶ崎市（約{Math.abs(Number(rate(first.chigasaki, last.chigasaki)))}%減）より減り方が小さくなっています。県の婚姻件数に占める藤沢市の割合は{((first.city / first.pref) * 100).toFixed(2)}%から{((last.city / last.pref) * 100).toFixed(2)}%に上がりました。2025年の件数は、横浜市・川崎市・相模原市の政令指定都市3市を除く県内16市の中で最も多く、2番目の横須賀市（1,233件）を700件余り上回ります。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（14神奈川県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月19日確認）。婚姻・離婚件数は届出の件数で、市内に住む方の件数とは一致しない場合があります。増減率・割合・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>藤沢市の年代別の未婚率と未婚者の人数</h2>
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
              藤沢市の未婚率は、25〜29歳の男性（76.7%）が県・全国を上回る一方、30歳以上では男女ともすべての年代で県を下回っています。35〜39歳と40〜44歳の男性は、いずれも県より2.4ポイント低くなっています。25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です。同じ計算で神奈川県は約1.31人、全国は約1.29人で、藤沢市は未婚の男性がやや多い構成です。
            </p>
            <p>
              令和2年（2020年）10月時点の常住者の集計で、結婚を希望しているかどうかは含まれないため、実際に婚活をしている方の人数や男女比とは異なる点にご留意ください。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月19日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>市民センター・公民館などが主催する出会いのイベント</strong>：市の公式サイトで、2026年12月19日時点で募集中の婚活イベントは見当たりませんでした。各地区の市民センター・公民館の広報は網羅的に確認できていません。</li>
              <li><strong>藤沢市で開かれた恋カナ！イベントのカップル成立数</strong>：令和7年度のレポートには成立数の記載がなく、令和8年度のレポートは2026年12月19日時点で掲載されていません。</li>
              <li><strong>若者世代意識調査の報告書の原本</strong>：市の計画に引用された数値を掲載しています。報告書本体（2024年8月）は市の公式サイト上で所在を確認できませんでした。</li>
              <li><strong>21件の公式サイトの料金表</strong>：IBJの掲載料金のみで集計しており、各相談所の公式サイトとの照合は行っていません。to Me の月会費3,000円など、他と大きく異なる金額は入会前の無料相談でご確認ください。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/yokohama/" className={pill}>横浜・神奈川の結婚相談所</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/kawasaki/" className={pill}>川崎市の婚活</Link>
            <Link href="/knowledge/yokosuka/" className={pill}>横須賀市の婚活</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/review/zwei/" className={pill}>ツヴァイの料金と特徴</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

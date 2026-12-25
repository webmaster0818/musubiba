import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-04 確認）。
// ・宇部市結婚定住応援イベント実施業務（結婚を希望し出逢いを求めている男女に対し、宇部市の新たな魅力の発掘や発信に繋がる婚活イベントを実施）と令和6年度の開催（R6.8.18 楠こもれびの郷「納涼！ゆうれい寿司恋活」／R6.12.1 アクトビレッジおの「恋のモルック体験コン」／R7.3.9 琴崎八幡宮「参集殿」「新年度に向けて！良縁開運お参り恋活」）：やまぐち子育て連盟「やまぐち婚活応縁隊 活動の手引き」（令和7年4月・PDF）
// ・同手引き：令和6年度やまぐちマッチングイベント ココランド宇部（R7.2.2・参加56人（男性29人・女性27人）・カップル成立12組）、住居費用補助（結婚新生活支援）の実施市町一覧（下関市・柳井市・美祢市・田布施町・平生町・阿武町）、成婚祝金（阿武町）、イベント開催補助（山口市・下関市・萩市）。いずれの一覧にも宇部市の記載なし
// ・宇部市の総合戦略の取組内容「08 結婚の支援」（県や企業、民間団体が実施する婚活イベントなどを支援するとともに、イベントの開催などを通じて、結婚につながる出会いや交流の場づくりを進める）、「未婚化・晩婚化による出生数の減少等により自然減が年々拡大」：宇部市「第2期宇部市まち・ひと・しごと創生総合戦略（改訂）」（令和7年3月改訂・PDF）
// ・宇部市の「結婚」ページの掲載内容（結婚するとき・国民年金の届出・やまぐち結婚応縁センターへのリンク）：宇部市「結婚」
// ・婚姻届の届出場所（市役所1階1番窓口・市民センター窓口）・受付時間（平日9時〜16時30分・閉庁時は時間外窓口）：宇部市「結婚するとき」（2026年9月3日更新）
// ・令和8年度施政方針・当初予算の概要（別冊）に「婚」を含む記載なし（当サイトが全文検索）：宇部市「令和8年度（2026年度）施政方針」「令和8年度当初予算の概要」
// ・センターの窓口4か所（山口市・下関・萩・岩国）：やまぐち結婚応縁センター「当センターアクセス」。宇部市内の窓口なし
// ・入会できる方（20歳以上）・入会金・更新料は無料：同「マッチング会員」
// ・成婚数295組（令和8年11月30日時点）：同 公式トップページ
// ・相談は完全予約制・30分・来所またはZoom：同 よくあるご質問「ご活動について」
// ・出張相談会（12月18日 周南市シビック交流センター・12月20日 防府グランドホテル・1組30分・1日4枠・無料・事前予約制）：同 お知らせ（2026年12月3日）
// ・やまぐち結婚応援団（出会いの場づくり事業を実施する企業・団体等の登録制度、結婚斡旋等を業務とする企業等は対象外）：同「やまぐち結婚応援団」
// ・宇部市内を会場とする婚活イベントの掲載（2026年1〜12月開催分27件・うち中止2件・主催5者・参加費）：同「イベント・セミナー情報」（event/single.php?id=560〜930 を当サイトが2026-12-04に確認・集計）。12月開催予定分は id=870・871・873・898
// ・やまぐちマッチングイベント（令和8年度は県内5か所・夏期は下関市・周南市・各回男女各30名・参加費2,000円）：山口県 記者配布資料（令和8年6月23日・PDF）
// ・2019〜2025年の婚姻件数・出生数（宇部市・山口県）、2025年の婚姻・離婚件数（宇部市・下関市・山口市・山陽小野田市）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（35山口県）（e-Stat・各年）。減少率は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（宇部市・山口県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・当サイトDBに山口県の相談所データはなく、宇部市内の相談所の収録はない（2026-12-04 確認）
// ・宇部市の結婚新生活支援・成婚祝金・婚活イベント開催補助・令和7〜8年度の結婚定住応援イベント：2026-12-04時点で宇部市公式サイトで確認できず（本文に記載）

const CITY = "https://www.city.ube.yamaguchi.jp";
const KEKKON_URL = `${CITY}/life_scene/life_kekkon/kekkon/index.html`;
const TODOKE_URL = `${CITY}/life_scene/life_kekkon/kekkon/1010842.html`;
const SENRYAKU_URL = `${CITY}/_res/projects/default_project/_page_/001/007/034/senryaku202503.pdf`;
const HOUSHIN_URL = `${CITY}/shisei/keikaku/houshin/1028644.html`;
const YOSAN_URL = `${CITY}/shisei/zaisei/yosan/1028599.html`;
const HANDBOOK_URL = "https://www.pref.yamaguchi.lg.jp/uploaded/attachment/210377.pdf";
const PRESS_EVENT_URL = "https://www.pref.yamaguchi.lg.jp/uploaded/attachment/243163.pdf";
const MSC = "https://www.yamaguchi-msc.jp";
const MSC_TOP_URL = `${MSC}/`;
const MSC_ACCESS_URL = `${MSC}/access/`;
const MSC_MATCHING_URL = `${MSC}/matching/`;
const MSC_FAQ_ACTIVITY_URL = `${MSC}/contents/faq/activity`;
const MSC_CHEERING_URL = `${MSC}/cheering/`;
const MSC_SODAN_URL = `${MSC}/contents/news_topics/1104`;
const MSC_EVENT = `${MSC}/event/single.php?id=`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503627";
const VITAL_2024_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040320363";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981491";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（35山口県）から転記（各年・件数）
const trend = [
  { year: 2019, ube: 732, ubeBirth: 1096, yamaguchi: 5620 },
  { year: 2020, ube: 634, ubeBirth: 1081, yamaguchi: 4810 },
  { year: 2021, ube: 626, ubeBirth: 1074, yamaguchi: 4773 },
  { year: 2022, ube: 639, ubeBirth: 1002, yamaguchi: 4593 },
  { year: 2023, ube: 531, ubeBirth: 992, yamaguchi: 4145 },
  { year: 2024, ube: 518, ubeBirth: 873, yamaguchi: 4189 },
  { year: 2025, ube: 508, ubeBirth: 770, yamaguchi: 4021 },
];

// 同 2025年 近隣の市（件数）
const neighbors = [
  { area: "下関市", marriage: 680, divorce: 330 },
  { area: "山口市", marriage: 632, divorce: 243 },
  { area: "宇部市", marriage: 508, divorce: 242 },
  { area: "山陽小野田市", marriage: 155, divorce: 81 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", uM: "69.3%", uF: "56.0%", yM: "68.1%", yF: "55.9%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: "44.9%", uF: "33.2%", yM: "46.3%", yF: "32.4%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: "34.1%", uF: "23.0%", yM: "35.1%", yF: "23.0%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: "29.5%", uF: "20.6%", yM: "29.5%", yF: "19.9%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: "26.6%", uF: "17.7%", yM: "26.6%", yF: "17.2%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 宇部市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [2244, 1567, 1409];
const unmarriedFemale = [1719, 1176, 964];

// 県の手引き（令和7年4月）に掲載された宇部市結婚定住応援イベント（令和6年度）
const cityEvents = [
  { date: "2024年8月18日（日）", name: "納涼！ゆうれい寿司恋活", place: "楠こもれびの郷" },
  { date: "2024年12月1日（日）", name: "恋のモルック体験コン", place: "アクトビレッジおの" },
  { date: "2025年3月9日（日）", name: "新年度に向けて！良縁開運お参り恋活", place: "琴崎八幡宮「参集殿」" },
];

// やまぐち結婚応縁センター「イベント・セミナー情報」に掲載された、宇部市内で12月に開かれるイベント（2026年12月4日時点で受付中）
const upcoming = [
  {
    date: "2026年12月13日（日）10:00〜12:00／13:00〜15:00（2部制）",
    name: "婚活マッチングイベント in 宇部市（男性は公務員・大手企業勤務の方に限定・審査制）",
    detail: "宇部市福祉ふれあいセンター。25〜35歳の独身男女、各部 男女各8人（抽選）。参加費 男女とも2,500円。受付締切12月8日",
    org: "Buzz com",
    href: `${MSC_EVENT}870`,
  },
  {
    date: "2026年12月19日（土）10:00〜12:00",
    name: "アンティークに囲まれた空間でクリスマス会",
    detail: "宇部市中宇部の店舗。20〜40歳の男女、男女各5人（抽選）。参加費 男性4,000円・女性2,000円。受付締切12月15日",
    org: "株式会社Strawberry Jam",
    href: `${MSC_EVENT}898`,
  },
  {
    date: "2026年12月19日（土）13:40〜16:20",
    name: "枕投げ婚活",
    detail: "アクトビレッジおの「体育館」。25〜45歳の独身男女、男女各15人。参加費 男性5,000円・女性500円。受付締切12月18日",
    org: "ステイゴールド",
    href: `${MSC_EVENT}873`,
  },
];

export const metadata: Metadata = {
  title: "宇部市の婚活｜市の結婚定住応援イベント・県センターの窓口・2025年の婚姻件数508件と未婚率",
  description:
    "宇部市の婚活支援を市と山口県の公式情報で整理しています。県の結婚応縁センターの窓口は市内になく、2026年12月25日時点でシステムを停止しています。市の結婚定住応援イベントの実績、2025年の婚姻件数508件、年代別未婚率、市内の民間婚活イベント27件の参加費も掲載しています。",
  alternates: { canonical: "/knowledge/ube/" },
};

const faqs = [
  {
    q: "宇部市は婚活イベントを開いていますか？",
    a: "山口県・やまぐち子育て連盟の「やまぐち婚活応縁隊 活動の手引き」（令和7年4月）によると、宇部市は「宇部市結婚定住応援イベント実施業務」として、令和6年度に3回（2024年8月18日 楠こもれびの郷、2024年12月1日 アクトビレッジおの、2025年3月9日 琴崎八幡宮）の婚活イベントを開いています。令和7年度・令和8年度の開催予定は、2026年12月4日時点で宇部市の公式サイトでは確認できませんでした。開催の有無は宇部市にお問い合わせください。",
  },
  {
    q: "宇部市にやまぐち結婚応縁センターの窓口はありますか？",
    a: "ありません。センターの窓口は、山口市の本センターと下関・萩・岩国の各サポートセンターの4か所です（2026年12月4日確認）。通常は、入会手続きをオンラインでも行え、会員の相談は来所またはZoomで受けられます。入会金・更新料は無料です。ただし、2026年12月25日時点ではシステムの停止により、新規の会員登録はできません。",
  },
  {
    q: "宇部市に結婚新生活支援や結婚祝金はありますか？",
    a: "当サイトでは、2026年12月4日時点で、宇部市の結婚新生活支援事業や結婚祝金を宇部市の公式サイトで確認できませんでした。県の手引き（令和7年4月）に掲載された結婚新生活支援の実施市町（下関市・柳井市・美祢市・田布施町・平生町・阿武町）と成婚祝金の実施町（阿武町）にも、宇部市は含まれていません。制度は年度ごとに変わるため、最新の状況は宇部市にご確認ください。",
  },
  {
    q: "宇部市内で開かれる婚活イベントはどこで探せますか？",
    a: "やまぐち結婚応縁センターの「イベント・セミナー情報」に、センターや「やまぐち結婚応援団」が実施するイベントが掲載されています。当サイトが2026年12月4日に確認したところ、2026年に宇部市内を会場として掲載されたイベントは27件（うち中止2件）で、主催は5者でした。参加費は男性2,500〜6,500円、女性500〜3,500円の範囲で、男女で金額が異なるものが多くなっています。",
  },
  {
    q: "宇部市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、宇部市の婚姻件数は2025年が508件で、2019年の732件から約30.6%減っています（当サイト算出）。同じ期間の山口県全体の減少率は約28.5%です。宇部市の2025年の件数は、1か月あたり約42件に相当します。",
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
  headline: "宇部市の婚活：市の結婚定住応援イベント、やまぐち結婚応縁センターの使い方、市内で開かれる婚活イベント、婚姻件数と未婚率、民間の結婚相談所との比較",
  description:
    "宇部市結婚定住応援イベントの開催実績、やまぐち結婚応縁センターの窓口と宇部市からの利用方法、センターに掲載された宇部市内の婚活イベントの件数と参加費、市の結婚支援の方針、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-04",
  dateModified: "2026-12-25",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/ube/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "宇部市の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/ube/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeUbe() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const ubeDrop = (((first.ube - last.ube) / first.ube) * 100).toFixed(1);
  const prefDrop = (((first.yamaguchi - last.yamaguchi) / first.yamaguchi) * 100).toFixed(1);
  const birthDrop = (((first.ubeBirth - last.ubeBirth) / first.ubeBirth) * 100).toFixed(1);
  const perMonth = Math.round(last.ube / 12);
  const share = ((last.ube / last.yamaguchi) * 100).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(2);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "宇部市の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          宇部市の婚活：市の結婚定住応援イベント、やまぐち結婚応縁センターの使い方、市内で開かれる婚活イベント、婚姻件数と未婚率、民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月25日（県センターのシステム停止を山口県の公式ページで確認して追記。宇部市・山口県・やまぐち結婚応縁センターの各ページと資料は、2026年12月4日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から転記・算出）</p>

        <CenterStopNotice center="yamaguchi" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />宇部市の公的な婚活支援はイベントが中心で、1対1の紹介は県のセンターを利用します
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>宇部市は<strong>「宇部市結婚定住応援イベント」</strong>として、令和6年度に<strong>3回</strong>の婚活イベントを市内で開いています（県の手引き・令和7年4月）。令和7年度以降の開催予定は、市の公式サイトでは確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>1対1のお見合いを仲介する県の<strong>やまぐち結婚応縁センター</strong>（入会金・更新料無料）は、<strong>宇部市内に窓口がありません</strong>。窓口は山口市・下関・萩・岩国の4か所です。<strong>システムの停止中は、オンライン・来所のいずれも新規の会員登録ができません</strong>（2026年12月25日確認）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>センターのイベント情報には、2026年に<strong>宇部市内を会場とする婚活イベントが27件</strong>（うち中止2件）掲載されていました（当サイト集計）。参加費は男性2,500〜6,500円、女性500〜3,500円です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>宇部市の婚姻件数は2025年が<strong>{last.ube}件</strong>で、2019年の{first.ube}件から<strong>約{ubeDrop}%減少</strong>しました（山口県全体は約{prefDrop}%減・当サイト算出）。年代別の未婚率は、山口県とほぼ同じ水準です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚新生活支援や結婚祝金は、当サイトでは宇部市の制度を確認できませんでした。担当者の紹介や交際中の助言を受けたい場合は民間の結婚相談所も選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">宇部市の結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              宇部市は、総合戦略の取組内容に「結婚の支援」を掲げ、県や企業、民間団体が実施する婚活イベントなどを支援するとともに、イベントの開催などを通じて、結婚につながる出会いや交流の場づくりを進めるとしています。同じ戦略では、未婚化・晩婚化による出生数の減少などにより、自然減が年々拡大していると説明しています。宇部市と山口県の公式情報を、当サイトが2026年12月4日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>支援</th><th className={th}>内容</th><th className={th}>確認できた状況</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>宇部市結婚定住応援イベント</td><td className={td}>結婚を希望し出逢いを求めている男女に、宇部市の新たな魅力の発掘や発信につながる婚活イベントを実施</td><td className={td}>令和6年度に3回開催（県の手引き）。令和7年度以降の予定は市のサイトで確認できず</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>やまぐち結婚応縁センター（山口県）</td><td className={td}>会員登録・お相手検索・お見合い・交際をスタッフがフォローする県のセンター。入会金・更新料は無料</td><td className={td}>宇部市の「結婚」ページから案内。宇部市内に窓口はなし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>やまぐちマッチングイベント（山口県）</td><td className={td}>県が開く交流イベント。令和6年度は2025年2月2日にココランド宇部で開催</td><td className={td}>令和8年度は県内5か所の計画。夏期は下関市・周南市。宇部市での開催は確認できず</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚新生活支援・結婚祝金</td><td className={td}>新婚世帯の住居費などの補助、婚姻時の祝金</td><td className={td}>宇部市の制度は確認できず。県の手引きの実施市町一覧にも宇部市の記載なし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間団体などの婚活イベント開催への補助</td><td className={td}>団体が開くイベントの経費の補助</td><td className={td}>宇部市の制度は確認できず。県の手引きの掲載は山口市・下関市・萩市</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              宇部市の「結婚」のページに掲載されているのは、婚姻届などの手続きの案内と、やまぐち結婚応縁センターへのリンクです。婚姻届は、市役所1階1番窓口または市民センター窓口に、平日9時から16時30分まで届け出ることができ、閉庁時は時間外窓口で受け付けています。また、宇部市の令和8年度の施政方針と当初予算の概要（別冊）を当サイトが確認したところ、結婚支援や婚活に関する記載は見当たりませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SENRYAKU_URL} {...ext}>宇部市「第2期宇部市まち・ひと・しごと創生総合戦略（改訂）」（令和7年3月改訂・PDF）</a>・<a href={KEKKON_URL} {...ext}>宇部市「結婚」</a>・<a href={TODOKE_URL} {...ext}>宇部市「結婚するとき」（2026年9月3日更新）</a>・<a href={HOUSHIN_URL} {...ext}>宇部市「令和8年度（2026年度）施政方針」</a>・<a href={YOSAN_URL} {...ext}>宇部市「令和8年度当初予算の概要」</a>・<a href={HANDBOOK_URL} {...ext}>やまぐち子育て連盟「やまぐち婚活応縁隊 活動の手引き」（令和7年4月・PDF）</a>・<a href={PRESS_EVENT_URL} {...ext}>山口県 記者配布資料（令和8年6月23日・PDF）</a>（いずれも2026年12月4日確認）。宇部市の公式サイトはサイト内検索がスクリプトで動作するため、当サイトはカテゴリページと関連ページを順にたどって確認しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">宇部市結婚定住応援イベント（令和6年度の開催実績）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              県の手引きでは、宇部市の「宇部市結婚定住応援イベント実施業務」を、市町の結婚支援イベントの一つとして紹介しています。令和6年度の開催は次の3回で、いずれも宇部市内の観光・交流施設などを会場にしています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>イベント名</th><th className={th}>会場</th></tr></thead>
                <tbody>
                  {cityEvents.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top"><td className={td}>{e.date}</td><td className={td}>{e.name}</td><td className={td}>{e.place}（宇部市）</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              手引きには、各回の対象年齢・定員・参加費・参加人数は掲載されていません。当サイトでは、2026年12月4日時点で、宇部市の公式サイトに令和7年度・令和8年度の結婚定住応援イベントの募集ページを確認できませんでした。開催の有無と次回の募集は、宇部市にお問い合わせください。
            </p>
            <p>
              なお、県の手引きによると、県が主催する令和6年度のやまぐちマッチングイベントは、2025年2月2日にココランド宇部でも開かれ、参加者56人（男性29人・女性27人）のうち12組のカップルが成立しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HANDBOOK_URL} {...ext}>やまぐち子育て連盟「やまぐち婚活応縁隊 活動の手引き」（令和7年4月・PDF）</a>の「市町の結婚支援事業」「県の結婚支援事業」（2026年12月4日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">宇部市からやまぐち結婚応縁センターを利用する場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              山口県のやまぐち結婚応縁センターは、20歳以上の結婚を希望する独身の方が登録でき、入会金・更新料は無料です。窓口は、山口市の本センター（パルトピアやまぐち内）と、下関・萩・岩国の各サポートセンターの4か所で、宇部市内には窓口がありません。来所はいずれも事前予約制です。
            </p>
            <p>
              2026年12月25日時点では、センターのシステムが停止しており、新規の会員登録、会員情報の閲覧、お見合いの申込みはできません。以下は通常稼働時の利用方法です。宇部市から利用する場合は、入会手続きをオンラインで行うか、山口市または下関市の窓口を予約して来所する方法が考えられます。会員の相談は完全予約制の30分で、センターへの来所のほか、Zoomを使ったオンラインでも受けられます。お見合いもZoomを使ったオンラインで行えます。2026年12月には、周南市（12月18日・シビック交流センター）と防府市（12月20日・防府グランドホテル）で、20歳以上の独身の方とその親御さんを対象とした無料の出張相談会（1組30分・事前予約制）が案内されていました（いずれも開催日を過ぎています）。
            </p>
            <p>
              センターの成婚数は、公式サイトのトップページで295組（令和8年11月30日時点）と表示されています。宇部市在住の会員数や、宇部市在住者の成婚数は、公式サイトでは確認できませんでした。センターの料金、登録条件、活動のルールは<Link href="/knowledge/yamaguchi/" className="text-[#A08447] underline">山口県の結婚支援（やまぐち結婚応縁センター）</Link>で、下関サポートセンターの受付日は<Link href="/knowledge/shimonoseki/" className="text-[#A08447] underline">下関市の婚活支援</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MSC_ACCESS_URL} {...ext}>やまぐち結婚応縁センター「当センターアクセス」</a>・<a href={MSC_MATCHING_URL} {...ext}>同「マッチング会員」</a>・<a href={MSC_FAQ_ACTIVITY_URL} {...ext}>同 よくあるご質問「ご活動について」</a>・<a href={MSC_SODAN_URL} {...ext}>同 お知らせ「出張相談会開催のお知らせ」（2026年12月3日）</a>・<a href={MSC_TOP_URL} {...ext}>同 公式トップページ</a>（いずれも2026年12月4日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">宇部市内で開かれる婚活イベント（センター掲載分の集計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              やまぐち結婚応縁センターの「イベント・セミナー情報」には、センターや「やまぐち結婚応援団」が実施するイベントが掲載されています。やまぐち結婚応援団は、趣旨に賛同して出会いの場づくりを行う企業・団体などを県側が確認して登録する制度で、結婚斡旋などを業務とする企業は対象外です。
            </p>
            <p>
              当サイトが2026年12月4日に掲載ページを順に確認したところ、2026年1月から12月に開催（予定を含む）され、会場が宇部市内のイベントは<strong>27件</strong>（うち中止2件）で、主催は5者でした。会場は宇部市福祉ふれあいセンター、アクトビレッジおの、ときわ公園周辺、市内の飲食店などです。掲載された参加費は男性2,500〜6,500円、女性500〜3,500円で、男女で金額が異なるものが多くなっています。掲載が終了したイベントは集計に含まれないため、件数は目安です。2026年12月4日の確認時に受付中だったイベントは次のとおりです。いずれも開催日を過ぎており、申込みの受付は終わっています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>名称・主催</th><th className={th}>会場・対象・定員・参加費</th></tr></thead>
                <tbody>
                  {upcoming.map((e) => (
                    <tr key={e.href} className="border-t border-[#E5DCCF] align-top"><td className={td}>{e.date}</td><td className={td}><a href={e.href} {...ext}>{e.name}</a>（主催：{e.org}）</td><td className={td}>{e.detail}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              これらは民間の主催者によるイベントで、宇部市の事業ではありません。当サイトは各主催者の内容を評価していません。申込条件やキャンセル規定は各イベントのページでご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MSC_CHEERING_URL} {...ext}>やまぐち結婚応縁センター「やまぐち結婚応援団」</a>・同「イベント・セミナー情報」の各ページ（<a href={`${MSC_EVENT}870`} {...ext}>12月13日</a>・<a href={`${MSC_EVENT}898`} {...ext}>12月19日 クリスマス会</a>・<a href={`${MSC_EVENT}873`} {...ext}>12月19日 枕投げ婚活</a>ほか）（いずれも2026年12月4日確認）。件数・主催者数・参加費の範囲は、当サイトが掲載ページ（イベント番号560〜930）を確認して集計したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">宇部市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）の市区町村別の表から、宇部市と山口県の婚姻件数、宇部市の出生数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>宇部市 婚姻件数</th><th className={th}>宇部市 出生数</th><th className={th}>山口県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.ube}件</td><td className={td}>{t.ubeBirth.toLocaleString("ja-JP")}人</td><td className={td}>{t.yamaguchi.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              宇部市の婚姻件数は2019年の{first.ube}件から2025年の{last.ube}件へ、約{ubeDrop}%減りました。同じ期間の山口県全体の減少率は約{prefDrop}%で、宇部市の出生数は約{birthDrop}%減っています（いずれも当サイト算出）。2025年の{last.ube}件は1か月あたり約{perMonth}件で、山口県全体の約{share}%にあたります。2022年は前年より増えるなど年ごとの増減があり、減少の理由はこの統計からは断定できません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>近隣の市（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {neighbors.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage}件</td><td className={td}>{v.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（35山口県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2024_URL} {...ext}>同 2024年</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2023年の同表（いずれも2026年12月4日確認）。減少率・1か月あたりの件数・県内の割合は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">宇部市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>宇部市 男性</th><th className={th}>宇部市 女性</th><th className={th}>山口県 男性</th><th className={th}>山口県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.uM}</td><td className={td}>{c.uF}</td><td className={td}>{c.yM}</td><td className={td}>{c.yF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。宇部市の未婚率は、どの年代も山口県との差がおおむね1ポイント前後で、県とほぼ同じ水準です。25〜34歳では男女ともに全国を下回っており、30〜34歳女性は33.2%（全国35.2%）、25〜29歳女性は56.0%（同62.4%）です。
            </p>
            <p>
              宇部市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。同年代の未婚者数では男性のほうが多いため、男性は市内のイベントに加えて、県のセンターや近隣市のイベントも含めて活動範囲を広げることが目安になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月4日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>やまぐち結婚応縁センター（山口県）</td><td className={td}>入会金・更新料無料（お見合いの飲食費などは自己負担）</td><td className={td}>お相手検索・お見合い・交際をスタッフがフォロー（窓口は山口市・下関・萩・岩国。オンライン手続き可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>やまぐちマッチングイベント（山口県）</td><td className={td}>1回2,000円（令和8年度夏期）</td><td className={td}>イベントでのトークとカップリング（各回男女各30名）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>宇部市内の民間主催の婚活イベント（センター掲載分）</td><td className={td}>男性2,500〜6,500円・女性500〜3,500円（2026年の掲載分）</td><td className={td}>イベントでの1対1トークやマッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい方は、まず県のセンターと、市内・近隣で開かれるイベントが選択肢になります。一方、宇部市内にはセンターの窓口がなく、宇部市が主催するイベントも令和7年度以降の予定が確認できない状況です。担当者から継続してお相手の紹介や交際中の助言を受けたい方や、対面の窓口に通いにくい方は、オンラインで面談できる民間の結婚相談所と比較して検討するのが目安です。なお、当サイトの相談所データベースには、2026年12月4日時点で山口県の相談所データがなく、宇部市内の結婚相談所の収録もありません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援とイベントの費用は、上記の各出典で2026年12月4日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/yamaguchi/" className={pill}>山口県の結婚支援（やまぐち結婚応縁センター）</Link>
            <Link href="/knowledge/shimonoseki/" className={pill}>下関市の婚活支援</Link>
            <Link href="/knowledge/oogata/" className={pill}>大潟村の婚活支援</Link>
            <Link href="/knowledge/shimanto/" className={pill}>四万十市の婚活支援</Link>
            <Link href="/knowledge/akihabara/" className={pill}>秋葉原の結婚相談所</Link>
            <Link href="/knowledge/kitasenju/" className={pill}>北千住の結婚相談所</Link>
            <Link href="/knowledge/20s/" className={pill}>20代の婚活</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
            <Link href="/compare/online/" className={pill}>オンライン型の結婚相談所</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">よくある質問</h2>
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

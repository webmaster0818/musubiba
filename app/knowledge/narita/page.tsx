import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-08 確認）。
// ・成田市結婚新生活支援事業（最大60万円・令和8年4月1日から夫婦そろっての対象講座受講が要件に追加・婚姻届 令和8年1月1日〜令和9年3月31日・前年度に助成を受け上限未達の夫婦も対象・申請期間 令和8年4月1日〜令和9年3月31日必着・原則1回限り・予算の都合で途中終了の場合あり・上限 婚姻日に夫婦ともに29歳以下60万円／39歳以下30万円・対象経費4種と対象外経費・支払期間 令和8年4月1日〜令和9年3月31日・住居手当相当額は控除・再婚/外国籍の扱い・補助対象要件9項目・貸与型奨学金返済額の控除・事前申請フォーム・直接または郵送で提出・企画政策部 企画政策課 0476-20-1500）：成田市「結婚新生活支援事業（Marriage new life support grant）」（2026年6月10日更新）
// ・所得の判定年（申請日が1〜6月は前々年、7〜12月は前年）、他の自治体に婚姻届を提出しても対象、住民登録が市外のままでは対象外：成田市「令和8年度成田市結婚新生活支援補助金Q＆A」（PDF）
// ・総事業費30,000,000円・事業開始年度 令和3年度・申請見込（新規53世帯うち夫婦ともに29歳以下34世帯、継続13世帯）・令和7年度の申請世帯数見込62世帯（12月までの実績27世帯）・令和6年の婚姻数502件／婚姻率4.1・支給世帯実績の割合81%（R6年度）・本事業の認知度57%（R6年度）：成田市「成田市結婚新生活支援事業実施計画書」（PDF）
// ・対象講座（1）ライフデザイン支援講座（2）プレコンセプションケアに関する講座（3）医療機関への妊娠・出産に関する相談（4）共家事・共育て講座、受講は申請期間内に完了・受講料は補助対象外・受講の確認書類・確認テストとアンケート：成田市「結婚新生活支援補助金の対象講座等について」（2026年8月7日更新）
// ・成田市「結婚・離婚」（くらしの場面から探す）に掲載の補助事業は結婚新生活支援事業のみ：成田市「結婚・離婚」（2025年1月8日更新）
// ・成田市が令和8年度に交付金を活用する事業は「成田市結婚新生活支援事業」のみ（ライフデザイン・結婚支援重点推進事業の一覧に成田市の記載なし）、県内38市町村・新婚補助30市町村：千葉県「令和8年度地域少子化対策重点推進交付金（結婚・妊娠・共育ての相談機会提供・支援プログラム 等）」（2026年8月27日更新）
// ・千葉県の令和8年度の県事業（ライフデザインセミナー・千葉県広域連携婚活支援事業・チーパス・広報事業・連携協議会・結婚支援コンシェルジュ・若者の仲間づくり支援事業（ちば部））：千葉県「地域少子化対策重点推進交付金の活用について」（2026年9月24日更新）
// ・ミラチバプロジェクトと「ちば部」の概要、令和8年度の3種類のイベント：千葉県「ミラチバプロジェクトについて」（2026年12月1日更新）
// ・「オケ友ランチ＆コンサート」（令和9年3月20日・千葉市中央区・参加費3,000円＋システム利用料165円・定員24名先着・千葉県在住/在勤/在学/出身の18歳以上・募集 令和8年12月1日〜令和9年2月26日）：千葉県 報道発表（2026年12月1日）
// ・ちばメタ婚（令和8年1月18日開催・男女各12名・参加費1,000円）：千葉県「メタバースを活用した婚活支援モデル事業の実施について（令和8年1月18日開催）」（2026年1月7日更新）
// ・2019〜2025年の婚姻件数・離婚件数・出生数（成田市・千葉県）、2025年の婚姻件数・離婚件数（成田市と周辺の市町・千葉市・千葉県）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（12千葉県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年CSV）。減少率・割合・県内順位は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（成田市・千葉県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの成田市の店舗：data-agencies-chiba.json（Googleマップの公開情報、2026年9月2日取得）に所在地が成田市のものは0件。周辺は印西市・佐倉市の各1件（評点・口コミ数は掲載しない）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・成田市主催の婚活イベント、市独自の結婚相談窓口、民間結婚相談所の利用助成、令和8年度の補助金の予算残額、千葉県広域連携婚活支援事業の開催地・日程、令和8年度のメタバース婚活の開催は確認できず（本文に記載）
// ・千葉県「メタバース婚活開催のお知らせ」の成田市掲載ページ（shisei/page0101_00096.html）は2026-12-08時点で「ページが見つかりません」

const CITY = "https://www.city.narita.chiba.jp";
const SHINSEIKATSU_URL = `${CITY}/shisei/page0101_00052.html`;
const KOUZA_URL = `${CITY}/shisei/page0101_00100.html`;
const QA_PDF = `${CITY}/content/000217767.pdf`;
const PLAN_PDF = `${CITY}/content/000221982.pdf`;
const LIFE_URL = `${CITY}/help/life06.html`;
const PREF_R8_LIST_URL = "https://www.pref.chiba.lg.jp/kosodate/shoshikataisaku/r8sicyousonzigyou.html";
const PREF_KOUFUKIN_URL = "https://www.pref.chiba.lg.jp/kosodate/syousikakouhukin.html";
const PREF_MIRACHIBA_URL = "https://www.pref.chiba.lg.jp/kosodate/shoshikataisaku/mirachibaproject.html";
const PREF_CHIBABU07_URL = "https://www.pref.chiba.lg.jp/kodowaka/press/2026/r8chibabu07.html";
const PREF_METAKON_URL = "https://www.pref.chiba.lg.jp/kosodate/press/2025/03metakon2025.html";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503604";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981468";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（12千葉県）から転記（各年・件数）
const trend = [
  { year: 2019, narita: 687, divorce: 226, birth: 895, chiba: 28649 },
  { year: 2020, narita: 590, divorce: 180, birth: 851, chiba: 24996 },
  { year: 2021, narita: 505, divorce: 226, birth: 790, chiba: 24234 },
  { year: 2022, narita: 554, divorce: 192, birth: 734, chiba: 24824 },
  { year: 2023, narita: 537, divorce: 183, birth: 689, chiba: 23251 },
  { year: 2024, narita: 502, divorce: 185, birth: 656, chiba: 24093 },
  { year: 2025, narita: 485, divorce: 193, birth: 599, chiba: 24539 },
];

// 同 2025年（成田市と周辺の市町・千葉市・千葉県）
const area2025 = [
  { area: "成田市", marriage: 485, divorce: 193 },
  { area: "佐倉市", marriage: 454, divorce: 199 },
  { area: "四街道市", marriage: 289, divorce: 139 },
  { area: "印西市", marriage: 226, divorce: 134 },
  { area: "八街市", marriage: 204, divorce: 123 },
  { area: "富里市", marriage: 163, divorce: 94 },
  { area: "香取市", marriage: 162, divorce: 83 },
  { area: "栄町", marriage: 48, divorce: 22 },
  { area: "酒々井町", marriage: 42, divorce: 27 },
  { area: "多古町", marriage: 24, divorce: 15 },
  { area: "芝山町", marriage: 16, divorce: 7 },
  { area: "神崎町", marriage: 13, divorce: 8 },
  { area: "千葉市", marriage: 4025, divorce: 1297 },
  { area: "千葉県", marriage: 24539, divorce: 8749 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", nM: "76.7%", nF: "67.9%", cM: "74.1%", cF: "63.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", nM: "52.6%", nF: "38.5%", cM: "48.2%", cF: "35.2%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", nM: "37.4%", nF: "22.5%", cM: "35.9%", cF: "23.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", nM: "29.7%", nF: "18.6%", cM: "30.7%", cF: "19.1%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", nM: "28.3%", nF: "15.8%", cM: "28.9%", cF: "17.1%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 成田市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [2961, 1985, 1588];
const unmarriedFemale = [2557, 1343, 924];

// 当サイトDB（data-agencies-chiba.json、Googleマップの公開情報 2026年9月2日取得）に所在地が成田市の結婚相談所は0件。周辺の市の掲載分
const nearbyAgencies = [
  { name: "結婚相談所 Air Lokahi｜印西・千葉ニュータウンの大人の婚活", city: "印西市大森", href: "/agency/結婚相談所-Air-Lokahi-印西-千葉ニュータウンの大人の婚活-0b7e/" },
  { name: "結婚相談所Les lien ユーカリが丘", city: "佐倉市ユーカリが丘", href: "/agency/結婚相談所Les-lien-ユーカリが丘-1cb3/" },
];

export const metadata: Metadata = {
  title: "成田市の婚活・結婚相談所｜新婚補助は夫婦29歳以下で最大60万円、婚姻件数は6年で約29%減の485件",
  description:
    "成田市の婚活支援を公式情報で整理しています。市の結婚新生活支援補助金（夫婦ともに29歳以下60万円・39歳以下30万円）、千葉県の結婚支援、婚姻件数の推移（2019年687件→2025年485件）と未婚率、市内の結婚相談所の掲載状況をまとめています。",
  alternates: { canonical: "/knowledge/narita/" },
};

const faqs = [
  {
    q: "成田市に公的な結婚相談所はありますか？",
    a: "2026年12月8日時点で、成田市の公式サイトでは、市が運営する結婚相談窓口や婚活イベントの案内は確認できませんでした。市の「結婚・離婚」のページに掲載されている補助事業は結婚新生活支援事業のみで、千葉県が公表している令和8年度の交付金の活用事業でも、成田市の事業は「成田市結婚新生活支援事業」のみです。また、千葉県には、埼玉県の「恋たま」のような会員登録制の県の結婚支援センターは、県の令和8年度の実施計画に掲載されていません。民間の結婚相談所については、当サイトのデータベースに所在地が成田市のものは掲載がなく、周辺では印西市と佐倉市に各1件を掲載しています。",
  },
  {
    q: "成田市主催の婚活イベントはありますか？",
    a: "2026年12月8日に当サイトが確認した範囲では、成田市が主催する婚活イベントの案内はありませんでした。千葉県が主催したメタバース婚活「ちばメタ婚」（2026年1月18日開催）について成田市が掲載していた案内ページは、同日時点で閲覧できなくなっています。千葉県は令和8年度に「千葉県広域連携婚活支援事業」として、対象エリアを限定したモデル的な婚活を実施する計画を公表していますが、開催地や日程は確認できませんでした。県が若者の仲間づくりとして行う「ちば部」のイベントは、婚活を目的としたものではありませんが、千葉県在住・在勤・在学・出身の18歳以上の方が参加できます。",
  },
  {
    q: "成田市の結婚新生活支援補助金はいくらもらえますか？",
    a: "婚姻日に夫婦ともに29歳以下の場合は上限60万円、夫婦ともに39歳以下（29歳以下の場合を除く）の場合は上限30万円です。2026年1月1日から2027年3月31日までに婚姻届を提出・受理された夫婦のうち、夫婦の合計所得が500万円未満（貸与型奨学金の返済額は控除）であること、夫婦双方または一方が補助対象の住宅に住民登録していること、申請日から2年以上成田市に住む意思があること、市が定める講座を受講することなどが条件です。申請期間は2026年4月1日から2027年3月31日（必着）までで、予算の都合で途中で受付を終了する場合があります。",
  },
  {
    q: "補助金の申請に必要な講座とは何ですか？",
    a: "令和8年4月1日から、夫婦そろって対象講座の受講等をすることが要件に加わりました。対象は、ライフデザイン支援講座、プレコンセプションケアに関する講座、医療機関への妊娠・出産に関する相談（不妊治療を含む）、共家事・共育て講座のいずれかで、国や都道府県等が配信する動画の視聴も対象になります。受講等は申請期間内に完了させ、受講を確認できる書類（参加証や領収書など）を申請時に持参する必要があります。受講後は、市の確認テストとアンケートに回答します。講座の受講料は補助の対象外です。",
  },
  {
    q: "成田市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、成田市の婚姻件数は2019年の687件から2025年は485件となり、6年間で約29.4%減少しました（当サイト算出）。同じ期間の千葉県全体の減少率は約14.3%で、成田市の減り方は県全体の約2倍です。2025年は千葉県全体の婚姻件数が前年より増えた一方、成田市は前年の502件から485件に減りました。2025年の485件は、千葉県内37市の中で12番目の件数です（当サイト算出）。",
  },
  {
    q: "成田市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査によると、成田市の25〜39歳の未婚者は男性6,534人、女性4,824人で、男性が女性の約1.4倍です（当サイト算出）。配偶関係「不詳」を除いて算出した未婚率は、25〜29歳と30〜34歳では男女とも千葉県・全国を上回り、たとえば30〜34歳の男性は52.6%（千葉県48.2%・全国47.4%）でした。35〜39歳では男性が37.4%（千葉県35.9%）と県を上回る一方、女性は22.5%（千葉県23.7%）と県を下回り、40〜49歳は男女とも千葉県をやや下回っています。",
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
  headline: "成田市で婚活をする方へ：結婚新生活支援補助金（最大60万円）、千葉県の結婚支援、婚姻件数と未婚率、結婚相談所の掲載状況",
  description:
    "成田市結婚新生活支援補助金の条件と対象講座、千葉県の令和8年度の結婚支援事業と若者交流事業「ちば部」、人口動態統計による成田市の婚姻件数の推移、国勢調査から算出した未婚率、当サイトに掲載している周辺の結婚相談所を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/narita/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "成田市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/narita/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeNarita() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const naritaDrop = pct(first.narita, last.narita);
  const chibaDrop = pct(first.chiba, last.chiba);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "成田市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          成田市で婚活をする方へ：結婚新生活支援補助金（最大60万円）、千葉県の結婚支援、婚姻件数と未婚率、結婚相談所の掲載状況
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月8日（成田市の結婚新生活支援事業・対象講座・Q＆A・実施計画書、千葉県の交付金の実施計画・ミラチバプロジェクトの各ページは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />成田市の結婚支援は、新婚世帯への最大60万円の補助が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>成田市には<strong>成田市結婚新生活支援補助金</strong>があり、上限は<strong>婚姻日に夫婦ともに29歳以下なら60万円、39歳以下なら30万円</strong>です。令和8年度は2027年3月31日（必着）まで申請でき、令和8年4月から<strong>夫婦そろっての対象講座の受講</strong>が要件に加わりました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市が運営する結婚相談窓口や市主催の婚活イベントは、公式サイトでは確認できませんでした（2026年12月8日時点）。千葉県には会員登録制の県の結婚支援センターがなく、県は<strong>広域連携婚活のモデル事業</strong>や若者の仲間づくり事業<strong>「ちば部」</strong>を実施しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>成田市の婚姻件数は2019年の<strong>{first.narita}件から2025年は{last.narita}件</strong>（約{naritaDrop}%減）で、千葉県全体（約{chibaDrop}%減）の約2倍のペースで減っています。25〜34歳の未婚率は、男女とも千葉県・全国を上回っています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトのデータベースに所在地が成田市の結婚相談所の掲載はなく、周辺では印西市と佐倉市に各1件を掲載しています。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">成田市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              成田市では、企画政策部 企画政策課が結婚新生活支援事業を担当しています。成田市と千葉県の公式サイトを当サイトで2026年12月8日に確認し、成田市在住の方が利用できる主な公的支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用・補助額</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHINSEIKATSU_URL} {...ext}>成田市結婚新生活支援補助金</a><br />成田市</td><td className={td}>新婚世帯の住宅取得費・住宅賃借費・引越費用・住宅リフォーム費用を補助</td><td className={td}>上限60万円（夫婦ともに29歳以下）、上限30万円（夫婦ともに39歳以下）</td><td className={td}>夫婦の合計所得500万円未満、対象講座の受講、2年以上の居住の意思など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_MIRACHIBA_URL} {...ext}>若者の仲間づくり支援事業「ちば部」</a><br />千葉県</td><td className={td}>趣味や関心をきっかけに若者が交流するイベント（婚活を目的とした事業ではない）</td><td className={td}>イベントごとに異なる（例：3,000円＋システム利用料165円）</td><td className={td}>イベントごとに異なる（例：千葉県在住・在勤・在学・出身の18歳以上）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_KOUFUKIN_URL} {...ext}>千葉県広域連携婚活支援事業</a><br />千葉県</td><td className={td}>対象エリアを限定し、地元企業・団体と連携したモデル的な官製婚活を実施する計画</td><td className={td}>確認できませんでした</td><td className={td}>開催地・日程は確認できませんでした（2026年12月8日時点）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              成田市の公式サイトの「結婚・離婚」のページで、補助事業として案内されているのは結婚新生活支援事業のみです。千葉県が公表している令和8年度の交付金の活用事業でも、成田市の事業は「成田市結婚新生活支援事業」のみで、婚活イベントなどの「ライフデザイン・結婚支援重点推進事業」の一覧に成田市の記載はありません。市が主催する婚活イベント、市独自の結婚相談窓口、民間の結婚相談所の入会費用を助成する制度は、公式サイトでは確認できませんでした（2026年12月8日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={LIFE_URL} {...ext}>成田市「結婚・離婚」（2025年1月8日更新）</a>・<a href={SHINSEIKATSU_URL} {...ext}>「結婚新生活支援事業」（2026年6月10日更新）</a>・<a href={PREF_R8_LIST_URL} {...ext}>千葉県「令和8年度地域少子化対策重点推進交付金（結婚・妊娠・共育ての相談機会提供・支援プログラム 等）」（2026年8月27日更新）</a>・<a href={PREF_KOUFUKIN_URL} {...ext}>「地域少子化対策重点推進交付金の活用について」（2026年9月24日更新）</a>・<a href={PREF_MIRACHIBA_URL} {...ext}>「ミラチバプロジェクトについて」（2026年12月1日更新）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">千葉県の結婚支援と若者の交流事業</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              千葉県が公表している令和8年度の実施計画では、県の事業として、働く若い世代を対象とした「ライフデザインセミナー」、対象エリアを限定して地元企業・団体と連携したモデル的な官製婚活を行う「千葉県広域連携婚活支援事業」、市町村の結婚支援を技術面・情報面から支援する「千葉県結婚支援コンシェルジュ事業」、若者の仲間づくりを支援する「若者の仲間づくり支援事業（ちば部）」などが挙げられています。他県のような会員登録制の県の結婚支援センター（お見合いの仲介など）は、県の実施計画には掲載されていません。
            </p>
            <p>
              「ちば部」は、スポーツやグルメなどの趣味や関心をきっかけに若者同士がつながる「部活動」のようなコミュニティで、婚活を目的とした事業ではありません。2026年12月1日に千葉県が発表したイベントは次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>オケ友ランチ＆コンサート「FRIEND LIKE CHIBAKYO」</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2027年3月20日（土）11時30分〜17時（11時から受付）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>ランチ交流：Inizio（千葉市中央区中央）、オーケストラ鑑賞：千葉県文化会館 大ホール（千葉市中央区市場町）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費・定員</td><td className={td}>3,000円（別途システム利用料165円）・24名（先着順）。複数人での申込みは2名まで</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>千葉県在住・在勤・在学・出身のいずれかを満たす18歳以上の若者</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>募集期間・申込み</td><td className={td}>2026年12月1日（火）〜2027年2月26日（金）。「ちば部」公式ホームページから申込み</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              令和7年度には、メタバース（インターネット上の仮想空間）を使った県の婚活イベント「ちばメタ婚」が2026年1月18日に開かれました（定員は男女各12名、参加費は1,000円）。成田市の公式サイトにもこのイベントの案内が掲載されていましたが、2026年12月8日時点ではそのページは閲覧できなくなっています。令和8年度にメタバース婚活が開かれるかどうか、また広域連携婚活支援事業が成田市を含むエリアで開かれるかどうかは、同日時点で確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_KOUFUKIN_URL} {...ext}>千葉県「地域少子化対策重点推進交付金の活用について」（2026年9月24日更新）</a>・<a href={PREF_MIRACHIBA_URL} {...ext}>「ミラチバプロジェクトについて」（2026年12月1日更新）</a>・<a href={PREF_CHIBABU07_URL} {...ext}>「若者の仲間づくり支援事業『ちば部』千葉交響楽団と楽しむ！音楽交流イベントの参加者募集について」（2026年12月1日発表）</a>・<a href={PREF_METAKON_URL} {...ext}>「メタバースを活用した婚活支援モデル事業の実施について（令和8年1月18日開催）」（2026年1月7日更新）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">成田市結婚新生活支援補助金（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象者</td><td className={td}>2026年1月1日〜2027年3月31日に婚姻届を提出・受理された夫婦（他の自治体に婚姻届を提出した場合も、成田市の要件を満たせば対象）。前年度に助成を受け、補助上限額に達していない夫婦も対象</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助の上限</td><td className={td}>婚姻日に夫婦ともに29歳以下：60万円／夫婦ともに39歳以下（29歳以下の場合を除く）：30万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>婚姻日に夫婦双方が39歳以下／新婚世帯の合計所得が500万円未満（貸与型奨学金の年間返済額は控除）／申請日に夫婦双方または一方が補助対象の住宅に住民登録／市が定める講座の受講等／申請日から2年以上継続して成田市に住む意思／新婚世帯の全員に市税の滞納がない／他の公的制度による同種の補助を受けていない／過去に本補助金（他の自治体を含む）を受けていない、など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>2026年4月1日〜2027年3月31日に支払った、婚姻を機にした住宅取得費（土地購入費用は対象外）、住宅賃借費（家賃・共益費・敷金・礼金・仲介手数料。駐車場代・鍵交換代・更新手数料等は対象外）、引越業者・運送業者への引越費用、住宅リフォーム費用（外構・車庫・家電の購入設置等は対象外）。勤務先から住居手当を受けている場合は、その相当額を控除</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間・方法</td><td className={td}>2026年4月1日〜2027年3月31日（必着）。原則1回限りで、予算の都合で途中で受付を終了する場合あり。事前申請フォームまたは電話・メール・窓口で事前相談のうえ、必要書類を企画政策課へ直接または郵送で提出（0476-20-1500）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              所得の判定に使う年は申請日によって異なり、1〜6月に申請する場合は前々年、7〜12月に申請する場合は前年の所得です。収入額ではなく、給与収入から給与所得控除を差し引いた「所得」で判定します。また、夫婦が成田市に住んでいても、住民登録が他の自治体のままの場合は対象外とされています。
            </p>
            <p>
              令和8年4月1日からは、夫婦そろって次のいずれかの講座の受講等をすることが要件になりました。受講等は申請期間内に完了させ、受講を確認できる書類（参加証や領収書など）を申請時に持参します。受講後は、市の確認テストとアンケートに回答する必要があります。講座の受講料は補助の対象外です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>対象講座等</th><th className={th}>内容・受講方法の例</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>（1）ライフデザイン支援講座</td><td className={td}>妊娠・出産・子育て・老後など人生の各段階を踏まえた将来設計に関する講座。国・都道府県・民間企業の講座や、国や都道府県等が配信する動画の視聴も対象</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>（2）プレコンセプションケアに関する講座</td><td className={td}>将来の健康を考えた健康管理に関する講座。市のページでは、国立研究開発法人のプレコンセプションケアセンターが公開している啓発動画が案内されている</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>（3）医療機関への妊娠・出産に関する相談</td><td className={td}>産婦人科などへの相談（不妊治療を含む）。申請時に受診の領収書と診療明細を持参</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>（4）共家事・共育て講座</td><td className={td}>夫婦が協力して家事・育児に取り組むことに関する講座。成田市の男女共同参画講座やパパママクッキング、厚生労働省「共育プロジェクト」などが案内されている</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              成田市の実施計画書によると、この事業は令和3年度に始まり、令和8年度の総事業費は3,000万円です。新規の申請は53世帯（うち夫婦ともに29歳以下が34世帯）、継続の申請は13世帯を見込んでいます。令和7年度の申請世帯数は62世帯の見込み（12月までの実績は27世帯）とされています。令和8年度の予算の残りは、2026年12月8日時点で公式サイトでは確認できませんでした。婚姻届の提出や住居の契約を予定している方は、早めに企画政策課へ事前相談をするのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>成田市「結婚新生活支援事業」（2026年6月10日更新）</a>・<a href={KOUZA_URL} {...ext}>「結婚新生活支援補助金の対象講座等について」（2026年8月7日更新）</a>・<a href={QA_PDF} {...ext}>「令和8年度成田市結婚新生活支援補助金Q＆A」（PDF）</a>・<a href={PLAN_PDF} {...ext}>「成田市結婚新生活支援事業実施計画書」（PDF）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">成田市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、成田市の婚姻件数・離婚件数・出生数と、千葉県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>成田市 婚姻件数</th><th className={th}>成田市 離婚件数</th><th className={th}>成田市 出生数</th><th className={th}>千葉県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.narita}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.chiba.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              成田市の婚姻件数は6年間で{first.narita - last.narita}件、約{naritaDrop}%減少し、千葉県全体の減少率（約{chibaDrop}%）の約2倍でした（当サイト算出）。2022年に一度増えたほかは毎年減っており、千葉県全体が前年より増えた2025年も、成田市は2024年の502件から485件に減りました。2025年の{last.narita}件は、1か月あたり約{(last.narita / 12).toFixed(0)}件に相当します。出生数は2019年の895人から2025年は599人に減少しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {area2025.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF]"><td className={td}>{a.area}</td><td className={td}>{a.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{a.divorce.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の成田市の婚姻件数は千葉県全体の約{((last.narita / last.chiba) * 100).toFixed(1)}%で、千葉県内37市の中では12番目の件数です（当サイト算出）。周辺の佐倉市（454件）・四街道市（289件）・印西市（226件）・富里市（163件）・香取市（162件）と比べると、成田市の件数が最も多くなっています。成田市の実施計画書では、令和6年の婚姻率（人口千人あたり）を4.1とし、経年的に低下傾向にあると分析しています。婚姻件数は年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（12千葉県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表・<a href={PLAN_PDF} {...ext}>成田市「成田市結婚新生活支援事業実施計画書」</a>（いずれも2026年12月8日確認）。減少率・割合・県内の順位・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">成田市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>成田市 男性</th><th className={th}>成田市 女性</th><th className={th}>千葉県 男性</th><th className={th}>千葉県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.nM}</td><td className={td}>{c.nF}</td><td className={td}>{c.cM}</td><td className={td}>{c.cF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。成田市の25〜29歳と30〜34歳の未婚率は、男女とも千葉県・全国を上回っており、25〜29歳の女性は67.9%（千葉県63.4%・全国62.4%）、30〜34歳の男性は52.6%（千葉県48.2%・全国47.4%）でした。35〜39歳では男性が37.4%（千葉県35.9%）と県を上回る一方、女性は22.5%（千葉県23.7%）と県を下回り、40〜49歳は男女とも千葉県をやや下回る水準です。
            </p>
            <p>
              未婚者の人数で見ると、成田市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。国勢調査は常住地による集計のため、通勤・通学先を含めた出会いの範囲とは一致しません。男女比の全国的な傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で解説しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月8日確認）。未婚率と人数の合計・倍率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>成田市の結婚支援</td><td className={td}>婚活向けの事業は確認できず（結婚後の新生活費用を最大60万円補助）</td><td className={td}>—</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>千葉県「ちば部」のイベント</td><td className={td}>イベントごとに異なる（例：3,000円＋システム利用料165円）</td><td className={td}>趣味をきっかけにした交流（婚活目的の事業ではない）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              成田市には、埼玉県の「恋たま」のような低料金で継続的にお相手を紹介する公的な仕組みが、2026年12月8日時点で確認できませんでした。継続的なお相手の紹介や交際中の助言を受けたい場合は、民間の結婚相談所が主な選択肢になります。成田市には民間の結婚相談所の入会費用を助成する制度も確認できなかったため、民間を利用する場合の費用は全額自己負担となる前提で比較するのが目安です。結婚が決まった後は、成田市の結婚新生活支援補助金を新居の費用に充てられる可能性があります。
            </p>
            <p>
              当サイトのデータベースには、所在地が成田市の結婚相談所の掲載はありません（2026年9月2日取得のデータ）。周辺の市では、次の{nearbyAgencies.length}か所を掲載しています。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {nearbyAgencies.map((a) => (
                <li key={a.href}><Link href={a.href} className="underline">{a.name}</Link><span className="text-[#2C2C2C]/55">（{a.city}）</span></li>
              ))}
            </ul>
            <p>
              千葉県内のほかの結婚相談所は<Link href="/area/chiba/" className="underline">千葉の結婚相談所</Link>で探すことができます。千葉駅周辺の相談所と千葉市の新婚世帯向けの補助は<Link href="/knowledge/chiba-station/" className="underline">千葉駅（千葉市中央区）の結婚相談所</Link>、市の結婚相談員による無料相談がある佐倉市の支援は<Link href="/knowledge/sakura/" className="underline">佐倉市の婚活支援</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。データベースの掲載は、Googleマップの公開情報（2026年9月2日取得）をもとにしており、市内のすべての結婚相談所を網羅しているものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/sakura/" className={pill}>佐倉市の婚活支援</Link>
            <Link href="/knowledge/chiba-station/" className={pill}>千葉駅（千葉市中央区）の結婚相談所</Link>
            <Link href="/area/chiba/" className={pill}>千葉の結婚相談所</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/kumagaya/" className={pill}>熊谷市の婚活支援</Link>
            <Link href="/knowledge/odawara/" className={pill}>小田原市の婚活支援</Link>
            <Link href="/knowledge/tachikawa/" className={pill}>立川市の婚活支援</Link>
            <Link href="/knowledge/kawagoe/" className={pill}>川越市の婚活支援</Link>
            <Link href="/knowledge/machida/" className={pill}>町田市の婚活支援</Link>
            <Link href="/knowledge/okazaki/" className={pill}>岡崎市の婚活支援</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の流れ</Link>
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

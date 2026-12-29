import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-13 確認）。
// ・延岡市「婚活支援」カテゴリの掲載が「『みやざき結婚サポートセンター』等入会登録料の一部を補助します」「婚活イベントの開催に対する補助をします」の2ページであること（いずれも2026年4月1日更新）：延岡市「婚活支援」（市政情報＞市の取り組み＞婚活支援）
// ・入会登録料補助（入会登録料（消費税を除く）の2分の1・上限1人5,000円）、センターは宮崎県が宮崎商工会議所に委託し開設した公的機関：延岡市「『みやざき結婚サポートセンター』等入会登録料の一部を補助します」（2026年4月1日更新）
// ・補助の対象となる「センター等」（みやざき結婚サポートセンター、または市内に事業所・看板等・ホームページがある結婚相談所）、対象者（平成29年4月1日以降に会員登録した独身者・市内に住所・市税等の滞納なし等）、申請は会員登録手続きの完了日以後1年以内・1人1回まで、添付書類、要綱の失効日（令和11年3月31日）：延岡市「みやざき結婚サポートセンター」等入会登録補助金交付要綱（PDF・令和8年4月1日施行）
// ・婚活イベント補助（対象団体・参加者要件・1事業上限15万円・同一年度2回まで・参加者1人2,000円（地場産業体験等は3,000円）・応募期間 各年度4月1日〜翌年2月28日・提出先 地域政策課）、問い合わせ先 総合政策部 地域政策課 広域連携係 0982-20-7176：延岡市「婚活イベントの開催に対する補助をします」（2026年4月1日更新）・延岡市婚活支援事業補助金交付要綱・同募集要項（PDF）
// ・住まい取得・定住促進事業補助金（中古住宅の購入、または市外から転入した世帯の1年以内の新築購入・基礎額は取得代金の1/10か上限30万円・子ども加算1人10万円・市内業者契約加算20万円・先着順・空家施策推進室 0982-20-7170）：延岡市「（R8年度）住まい取得・定住促進事業補助金のご案内」（2026年3月25日更新）
// ・令和8年度に地域少子化対策重点推進交付金を活用する県内市町村の一覧（延岡市の掲載なし。結婚新生活支援事業は日南市・小林市・三股町・国富町・都農町・高千穂町）：宮崎県「地域少子化対策重点推進交付金活用事業について（令和8年度実施）」（2026年6月19日更新）
// ・入会条件（18歳以上の独身・県内在住または移住の意向がある県外在住者）、入会登録料10,000円＋税（2年間有効・返金なし）、都城・延岡センターで登録する場合は銀行振込または宮崎センターで入金（振込手数料は別途）、登録方法：みやざき結婚サポートセンター「入会のご案内」
// ・登録後はどのセンターでも利用可：同「よくあるご質問」
// ・延岡センターの所在地・電話・開所時間・休み：同「センターのご案内」
// ・成婚数383組（会員同士194組・会員と非会員189組、2026年11月30日更新）：同 公式トップページ
// ・マッチングシステムの一時利用停止（2026年12月8日掲載・他自治体で不正アクセスとみられる事案・当センターでは不正アクセスの事実は確認されていない・再開時期は決まり次第告知）：同「マッチングシステムの一時利用停止について」
// ・Hanamichi個別相談DAY（12月20日（日）・12月25日（金）・各センターで開催・事前予約制・会員以外も参加可）：同「Hanamichi個別相談DAY開催のお知らせ（12月）」
// ・県北エリアの婚活応援イベント（2026年11月29日（日）・エンシティホテル延岡・参加無料・男性5名/女性5名・主に延岡センター利用者が対象）：同「【県北エリア】成婚事例から見つける！Hanamichi婚活応援イベント開催のお知らせ」
// ・延岡市の補助の掲載（2021年12月1日）：同「市町村の取り組み（延岡市）」
// ・お引合せ1回あたりの本人負担（1人1,000円）：当サイト /knowledge/miyazaki/ の確認内容（2026年11月21日）
// ・2019〜2025年の婚姻件数・離婚件数・出生数（延岡市・宮崎県）、2025年の婚姻件数・離婚件数（延岡市・日向市・門川町・美郷町・諸塚村・椎葉村・高千穂町・日之影町・五ヶ瀬町・宮崎市・都城市・宮崎県）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（45宮崎県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年CSV。2019年 000031981501・2020年 000032118524・2021年 000032235765・2022年 000040101518・2023年 000040207111・2024年 000040320373・2025年 000040503637）。減少率・割合・県内順位は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（延岡市・宮崎県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・延岡市主催の婚活イベント、市独自の結婚相談窓口、延岡市の結婚新生活支援事業、センターの会員数・延岡センターの会員数、マッチングシステムの再開時期は確認できず（本文に記載）
// ・当サイトDB（/agency/）に宮崎県の店舗データはないため、店舗一覧は掲載しない

const CITY = "https://www.city.nobeoka.miyazaki.jp";
const KONKATSU_URL = `${CITY}/life/3/24/113/`;
const CITY_SUBSIDY_URL = `${CITY}/soshiki/4/2626.html`;
const CITY_SUBSIDY_YOUKOU_URL = `${CITY}/uploaded/attachment/26909.pdf`;
const CITY_EVENT_URL = `${CITY}/site/miryoku/2627.html`;
const CITY_EVENT_YOUKOU_URL = `${CITY}/uploaded/attachment/27293.pdf`;
const CITY_EVENT_BOSHU_URL = `${CITY}/uploaded/attachment/27291.pdf`;
const CITY_HOUSING_URL = `${CITY}/site/miryoku/48275.html`;
const PREF_R8_URL = "https://www.pref.miyazaki.lg.jp/kodomo-seisaku/kyoikukosodate/kodomo/20260608180938.html";
const MMSC = "https://www.miyazakikekkon.com";
const MMSC_TOP_URL = `${MMSC}/`;
const MMSC_ADMISSION_URL = `${MMSC}/admission-information`;
const MMSC_FAQ_URL = `${MMSC}/faq`;
const MMSC_CENTER_URL = `${MMSC}/support-center-information`;
const MMSC_NOBEOKA_URL = `${MMSC}/municipalities/nobeoka/`;
const MMSC_STOP_URL = `${MMSC}/post-news/3848/`;
const MMSC_CONSULT_URL = `${MMSC}/event/hanamichi%e5%80%8b%e5%88%a5%e7%9b%b8%e8%ab%87day%e9%96%8b%e5%82%ac%e3%81%ae%e3%81%8a%e7%9f%a5%e3%82%89%e3%81%9b%ef%bc%881%e6%9c%88%ef%bc%89/`;
const MMSC_KENPOKU_URL = `${MMSC}/event/%e6%88%90%e5%a9%9a%e4%ba%8b%e4%be%8b%e3%81%8b%e3%82%89%e8%a6%8b%e3%81%a4%e3%81%91%e3%82%8b%ef%bc%81hanamichi%e5%a9%9a%e6%b4%bb%e5%bf%9c%e6%8f%b4%e3%82%a4%e3%83%99%e3%83%b3%e3%83%88%e9%96%8b/`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503637";
const VITAL_2024_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040320373";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981501";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

const fee = 11000; // 入会登録料 10,000円＋税（税込）
const cityAid = 5000; // 延岡市の補助（入会登録料（税抜）の1/2・上限5,000円）

// 人口動態統計（確定数）中巻 総覧 第2表（45宮崎県）から転記（各年・件数）
const trend = [
  { year: 2019, nobeoka: 485, divorce: 220, birth: 861, miyazaki: 4633 },
  { year: 2020, nobeoka: 485, divorce: 215, birth: 780, miyazaki: 4148 },
  { year: 2021, nobeoka: 415, divorce: 203, birth: 826, miyazaki: 3885 },
  { year: 2022, nobeoka: 470, divorce: 184, birth: 756, miyazaki: 3805 },
  { year: 2023, nobeoka: 438, divorce: 206, birth: 690, miyazaki: 3592 },
  { year: 2024, nobeoka: 444, divorce: 207, birth: 652, miyazaki: 3444 },
  { year: 2025, nobeoka: 382, divorce: 209, birth: 631, miyazaki: 3419 },
];

// 同 2025年（延岡市と県北の市町村・宮崎市・都城市・宮崎県）
const area2025 = [
  { area: "延岡市", marriage: 382, divorce: 209 },
  { area: "日向市", marriage: 187, divorce: 114 },
  { area: "門川町", marriage: 52, divorce: 26 },
  { area: "高千穂町", marriage: 16, divorce: 11 },
  { area: "美郷町", marriage: 9, divorce: 6 },
  { area: "椎葉村", marriage: 9, divorce: 2 },
  { area: "日之影町", marriage: 7, divorce: 8 },
  { area: "五ヶ瀬町", marriage: 6, divorce: 4 },
  { area: "諸塚村", marriage: 4, divorce: 2 },
  { area: "宮崎市", marriage: 1455, divorce: 680 },
  { area: "都城市", marriage: 595, divorce: 289 },
  { area: "宮崎県", marriage: 3419, divorce: 1793 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", nM: "68.4%", nF: "52.3%", pM: "66.8%", pF: "55.8%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", nM: "42.6%", nF: "29.9%", pM: "42.1%", pF: "32.3%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", nM: "32.8%", nF: "22.1%", pM: "30.1%", pF: "21.4%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", nM: "28.2%", nF: "19.6%", pM: "25.3%", pF: "18.1%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", nM: "26.0%", nF: "16.9%", pM: "24.0%", pF: "16.9%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 延岡市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [1580, 1049, 961];
const unmarriedFemale = [1004, 742, 666];

export const metadata: Metadata = {
  title: "延岡市の婚活｜県の結婚サポートセンター延岡センターの登録料は市の補助で自己負担6,000円、婚姻件数と未婚率",
  description:
    "延岡市の婚活支援を公式情報で整理しています。県のみやざき結婚サポートセンターは延岡センターがあり、登録料（税込11,000円）は市の補助5,000円で自己負担6,000円です。婚姻件数の推移（2019年485件→2025年382件）と年代別未婚率もまとめています。",
  alternates: { canonical: "/knowledge/nobeoka/" },
};

const faqs = [
  {
    q: "延岡市に公的な結婚相談所はありますか？",
    a: "宮崎県が設置する「みやざき結婚サポートセンター」の延岡センターが、延岡市紺屋町1丁目4-28（エンシティホテル延岡1階、0982-20-4110）にあります。延岡市の公式サイトでは、このセンターを宮崎県が少子化対策の一環として宮崎商工会議所に委託して開設した公的機関と案内しています。登録後は、延岡センターに限らず宮崎・都城のセンターも利用できます。延岡市が独自に運営する結婚相談窓口は、公式サイトでは確認できませんでした（2026年12月13日時点）。",
  },
  {
    q: "延岡市在住だと、みやざき結婚サポートセンターの登録料はいくらですか？",
    a: "センターの入会登録料は10,000円＋税（税込11,000円・2年間有効）です。延岡市は、市内に住所がある独身の方を対象に、入会登録料（消費税を除く）の2分の1、1人5,000円を上限として補助しています。補助を受けた場合の自己負担は6,000円です（当サイト算出）。申請は会員登録手続きの完了日から1年以内で、1人1回までです。延岡センターで登録する場合、登録料は銀行振込（振込手数料は本人負担）か、宮崎センターでの直接入金となります。",
  },
  {
    q: "延岡市の補助は民間の結婚相談所にも使えますか？",
    a: "使える場合があります。延岡市の交付要綱では、補助の対象を「みやざき結婚サポートセンター」のほか、延岡市内に事業所を置き、結婚相談所であることが分かる看板等を掲げ、インターネット上にホームページを掲載している結婚相談所としています。補助額は入会登録料（消費税を除く）の2分の1で、上限は1人5,000円です。民間の結婚相談所の入会登録料が高額でも、補助は5,000円までとなります。対象になるかどうかは、入会前に延岡市へご確認ください。",
  },
  {
    q: "延岡市主催の婚活イベントはありますか？",
    a: "2026年12月13日に当サイトが延岡市の公式サイトの「婚活支援」カテゴリを確認したところ、掲載されていたのは入会登録料の補助と、市民団体等が市内で開く婚活イベントへの補助（1事業につき上限15万円）の2ページで、市が主催する婚活イベントの案内は確認できませんでした。みやざき結婚サポートセンターでは、延岡センターでの個別相談会（2026年12月20日・25日）が予定されており、2026年11月29日にはエンシティホテル延岡で延岡センターの利用者を主な対象とした男女交流イベントが開かれました。",
  },
  {
    q: "延岡市に結婚新生活支援補助金はありますか？",
    a: "2026年12月13日時点で、延岡市の公式サイトでは結婚新生活支援事業（新婚世帯の住居費などの補助）の案内は確認できませんでした。宮崎県が公表している令和8年度の地域少子化対策重点推進交付金の活用事業一覧でも、結婚新生活支援事業を行う市町村は日南市・小林市・三股町・国富町・都農町・高千穂町で、延岡市は掲載されていません。延岡市には、新婚世帯に限らない住宅取得の補助（住まい取得・定住促進事業補助金）があります。",
  },
  {
    q: "延岡市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、延岡市の婚姻件数は2019年の485件から2025年は382件となり、6年間で約21.2%減少しました（当サイト算出）。同じ期間の宮崎県全体の減少率は約26.2%で、延岡市の減り方は県全体より小さくなっています。ただし、2025年は前年の444件から62件減りました。2025年の382件は、宮崎市・都城市に次いで県内の市で3番目の件数です（当サイト算出）。",
  },
  {
    q: "延岡市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査によると、延岡市の25〜39歳の未婚者は男性3,590人、女性2,412人で、男性が女性の約1.5倍です（当サイト算出）。配偶関係「不詳」を除いて算出した男性の未婚率は、25〜49歳のすべての年代で宮崎県を上回り、全国を下回っています。たとえば35〜39歳は32.8%（宮崎県30.1%・全国34.5%）でした。女性の未婚率は、25〜34歳で宮崎県・全国を下回っています。",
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
  headline: "延岡市で婚活をする方へ：みやざき結婚サポートセンター延岡センターと市の登録料補助、婚活イベント補助、婚姻件数と未婚率",
  description:
    "延岡市にある、みやざき結婚サポートセンター延岡センターの登録料と延岡市の入会登録料補助、市民団体向けの婚活イベント補助、結婚新生活支援事業の有無、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/nobeoka/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "延岡市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/nobeoka/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeNobeoka() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const prev = trend[trend.length - 2];
  const nobeokaDrop = pct(first.nobeoka, last.nobeoka);
  const miyazakiDrop = pct(first.miyazaki, last.miyazaki);
  const net = fee - cityAid;
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "延岡市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          延岡市で婚活をする方へ：みやざき結婚サポートセンター延岡センターと市の登録料補助、婚活イベント補助、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月13日（延岡市の「婚活支援」カテゴリの各ページと交付要綱、宮崎県の交付金活用事業一覧、みやざき結婚サポートセンターの入会のご案内・お知らせ・相談会の案内は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />延岡市の結婚支援は、市内にある県のセンターと、登録料の半額（上限5,000円）の補助が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>宮崎県の<strong>「みやざき結婚サポートセンター」の延岡センター</strong>が、エンシティホテル延岡1階にあります。入会登録料は10,000円＋税（税込{fee.toLocaleString("ja-JP")}円・2年間有効）で、成婚料はかかりません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>延岡市は、入会登録料（税抜）の<strong>2分の1・上限1人5,000円</strong>を補助しています。補助を受けた場合の自己負担は<strong>{net.toLocaleString("ja-JP")}円</strong>です（当サイト算出）。市内に事業所がある民間の結婚相談所も、要件を満たせば補助の対象です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>センターは2026年12月8日から<strong>マッチングシステムの利用を一時停止</strong>しています（再開時期は未定・12月13日時点）。延岡市主催の婚活イベントと、延岡市の結婚新生活支援事業は、公式サイトでは確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>延岡市の婚姻件数は2019年の<strong>{first.nobeoka}件から2025年は{last.nobeoka}件</strong>（約{nobeokaDrop}%減）で、県全体（約{miyazakiDrop}%減）より減り方は小さくなっています。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">延岡市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              延岡市の公式サイトの「婚活支援」カテゴリと、みやざき結婚サポートセンター・宮崎県の公式サイトを当サイトで2026年12月13日に確認し、延岡市にお住まいの方が利用できる主な支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用・補助額</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={MMSC_CENTER_URL} {...ext}>みやざき結婚サポートセンター 延岡センター</a><br />宮崎県（宮崎商工会議所に委託）</td><td className={td}>マッチングシステムでのお相手検索と、センターが調整する1対1のお引合せ</td><td className={td}>入会登録料10,000円＋税（2年間有効）。成婚料なし</td><td className={td}>18歳以上の独身で、宮崎県内在住、または県外在住で宮崎県への移住等の意向がある方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CITY_SUBSIDY_URL} {...ext}>「みやざき結婚サポートセンター」等入会登録補助金</a><br />延岡市</td><td className={td}>センターまたは市内の結婚相談所の入会登録料の一部を補助</td><td className={td}>入会登録料（消費税を除く）の2分の1、上限1人5,000円</td><td className={td}>市内に住所がある独身者、市税等の滞納がないことなど。会員登録の完了日から1年以内に申請・1人1回まで</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CITY_EVENT_URL} {...ext}>延岡市婚活支援事業補助金</a><br />延岡市</td><td className={td}>市民団体や関係機関が市内で開く婚活イベントの費用を補助（個人向けではない）</td><td className={td}>1事業につき上限15万円。同一団体は同一年度に2回まで</td><td className={td}>営利を目的としない5人以上の団体。参加者は18歳以上の独身で10人以上、過半数が市内在住・在勤など</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2026年12月13日時点で、延岡市の公式サイトの「婚活支援」カテゴリに掲載されているのは、入会登録料の補助と婚活イベントへの補助の2ページ（いずれも2026年4月1日更新）です。市が主催する婚活イベント、市独自の結婚相談窓口、結婚新生活支援事業の案内は、公式サイトでは確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KONKATSU_URL} {...ext}>延岡市「婚活支援」</a>・<a href={CITY_SUBSIDY_URL} {...ext}>「『みやざき結婚サポートセンター』等入会登録料の一部を補助します」（2026年4月1日更新）</a>・<a href={CITY_EVENT_URL} {...ext}>「婚活イベントの開催に対する補助をします」（2026年4月1日更新）</a>・<a href={MMSC_ADMISSION_URL} {...ext}>みやざき結婚サポートセンター「入会のご案内」</a>（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">延岡センターの利用方法と、延岡市の登録料補助</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所在地・電話</td><td className={td}>延岡市紺屋町1丁目4-28 エンシティホテル延岡1階（0982-20-4110）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>開所時間</td><td className={td}>平日12:00〜19:00、土・日・祝日10:00〜17:00。毎週火曜日・水曜日と年末年始（12月29日〜1月3日）は休み</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会登録料</td><td className={td}>10,000円＋税（2年間有効・退会時の返金なし）。延岡センターで登録する場合は、銀行振込（振込手数料は別途）か宮崎センターでの直接入金</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録方法</td><td className={td}>パソコンかスマートフォンで入会を申し込み、県内3センター（宮崎・都城・延岡）のいずれかに来所予約をして必要書類を持参。書類がそろわないと登録は完了しない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>利用できるセンター</td><td className={td}>登録後は延岡・宮崎・都城のどのセンターでも利用できる</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>成婚数</td><td className={td}>これまでの成婚数383組（会員同士194組・会員と非会員189組、2026年11月30日更新）。会員数は公式サイトに記載なし</td></tr>
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>延岡市「みやざき結婚サポートセンター」等入会登録補助金</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象者</td><td className={td}>平成29年4月1日以降にセンター等へ会員登録した独身者（未婚・離別・死別）で、延岡市に住所があり、市税等（国民健康保険税を含む）を滞納していない方など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象となる「センター等」</td><td className={td}>みやざき結婚サポートセンター、または次のすべてを満たす結婚相談所：市内に事業所がある／結婚相談所の名称を示した看板等を掲げている／インターネット上にホームページを掲載している</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助額</td><td className={td}>入会登録料（消費税を除く）の2分の1、上限1人5,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期限・回数</td><td className={td}>会員登録手続きの完了日以後1年以内。会員登録の回数にかかわらず1人1回まで</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な添付書類</td><td className={td}>入会登録料の領収書の写し、登録手続きの完了を証明する書類の写し（センターは領収書で確認できれば省略可）、現住所が記載された証明書の写し、市税等の滞納がないことを証する書類または完納確認同意書、誓約書</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              みやざき結婚サポートセンターの入会登録料10,000円（税抜）に延岡市の補助を適用すると補助額は5,000円で、税込11,000円から差し引いた自己負担は{net.toLocaleString("ja-JP")}円です（当サイト算出）。2年間の登録期間で換算すると、1年あたり{(net / 2).toLocaleString("ja-JP")}円になります（当サイト算出）。お引合せのたびに、同席する縁結びサポーターの交通費・お茶代として1人1,000円がかかります。交付要綱は令和8年4月1日施行で、令和11年3月31日に効力を失うと定められています。
            </p>
            <p>
              なお、センターは2026年12月8日に、同じマッチングシステムを導入している他の自治体で不正アクセスとみられる事案が発生したことを受け、当面の間、マッチングシステムの利用を停止すると告知しています。センターのシステムで不正アクセスの事実は確認されていないとしています。再開の時期は、2026年12月13日時点で公式サイトでは確認できませんでした。入会を検討している方は、延岡センターに利用状況をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MMSC_ADMISSION_URL} {...ext}>みやざき結婚サポートセンター「入会のご案内」</a>・<a href={MMSC_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={MMSC_CENTER_URL} {...ext}>「センターのご案内」</a>・<a href={MMSC_TOP_URL} {...ext}>公式トップページ</a>・<a href={MMSC_STOP_URL} {...ext}>「マッチングシステムの一時利用停止について」（2026年12月8日）</a>・<a href={MMSC_NOBEOKA_URL} {...ext}>「市町村の取り組み（延岡市）」</a>・<a href={CITY_SUBSIDY_URL} {...ext}>延岡市「『みやざき結婚サポートセンター』等入会登録料の一部を補助します」</a>・<a href={CITY_SUBSIDY_YOUKOU_URL} {...ext}>延岡市「みやざき結婚サポートセンター」等入会登録補助金交付要綱（PDF）</a>（いずれも2026年12月13日確認）。お引合せの費用は<Link href="/knowledge/miyazaki/" className="underline">宮崎県の結婚支援</Link>のページで2026年11月21日に確認した内容です。自己負担額・1年あたりの額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">延岡市内の婚活イベントと、延岡センターの相談会</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              延岡市は、市が婚活イベントを主催するのではなく、市民団体や関係機関が市内で開く婚活イベントの費用を補助する形をとっています。補助額は、参加者1人あたり2,000円（市の農林水産業・地場産業の体験、特産物の料理教室、自然環境を楽しむアウトドア体験、観光資源をめぐるツアーなどを含む事業は3,000円）に、広告料等の2分の1（上限50,000円）を加えた額などのうち最も低い額で、1事業につき15万円が上限です。応募期間は各年度の4月1日から翌年2月28日までで、予算の範囲内での補助のため早めに締め切る場合があります。
            </p>
            <p>
              2026年12月13日時点で、この補助を受けて開かれる個別のイベントの日程は、延岡市の公式サイトでは確認できませんでした。イベントを企画する団体の方は、延岡市 総合政策部 地域政策課（広域連携係 0982-20-7176）にお問い合わせください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>催し（みやざき結婚サポートセンター）</th><th className={th}>日時・会場</th><th className={th}>内容・申込み</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>Hanamichi個別相談DAY（2027年1月）</td><td className={td}>2027年1月24日（日）11時〜16時45分の5枠、1月29日（金）17時〜18時45分の2枠（各45分）。延岡会場はエンシティホテル延岡1階</td><td className={td}>システムの使い方、プロフィールの書き方、お見合い後の進め方などの個別相談。事前予約制で、会員以外も参加できる（0982-20-4110）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>【県北エリア】婚活応援イベント（終了）</td><td className={td}>2026年11月29日（日）13時〜16時、エンシティホテル延岡4階</td><td className={td}>主に延岡センターの利用者を対象とした男女交流イベント。参加無料・男性5名／女性5名で、会員以外も参加できた</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_EVENT_URL} {...ext}>延岡市「婚活イベントの開催に対する補助をします」（2026年4月1日更新）</a>・<a href={CITY_EVENT_YOUKOU_URL} {...ext}>「延岡市婚活支援事業補助金交付要綱」（PDF）</a>・<a href={CITY_EVENT_BOSHU_URL} {...ext}>「延岡市婚活支援事業補助金募集要項」（PDF）</a>・<a href={MMSC_CONSULT_URL} {...ext}>みやざき結婚サポートセンター「Hanamichi個別相談DAY開催のお知らせ（1月）」</a>（2026年12月27日確認）・<a href={MMSC_KENPOKU_URL} {...ext}>「【県北エリア】成婚事例から見つける！Hanamichi婚活応援イベント開催のお知らせ」</a>（記載のないものは2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">延岡市の結婚新生活支援と住宅取得の補助</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              新婚世帯の住居費や引っ越し費用を補助する「結婚新生活支援事業」は、2026年12月13日時点で延岡市の公式サイトでは確認できませんでした。宮崎県が公表している令和8年度の地域少子化対策重点推進交付金の活用事業一覧でも、結婚新生活支援事業を行う市町村は日南市・小林市・三股町・国富町・都農町・高千穂町の6市町で、延岡市は一覧に掲載されていません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>延岡市 住まい取得・定住促進事業補助金（令和8年度）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>市内の中古住宅を購入して3か月以上住んでいる方、または市外から転入した世帯で1年以内に新築住宅を購入して3か月以上住んでいる方（令和8年4月1日以降に取得した方）。新婚世帯に限った制度ではない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助額（上限）</td><td className={td}>基礎額：住宅の取得代金の10分の1か30万円の低い方。子ども加算：18歳以下の子ども1人につき10万円。市内業者契約加算（新築のみ）：20万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>受付</td><td className={td}>毎年4月1日から先着順。居住開始から3か月経過後、1年3か月以内に申請。都市建設部 空家施策推進室（0982-20-7170）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              結婚を機に延岡市内で住宅の購入を予定している方は、この補助の対象になるかを申請前に空家施策推進室へ確認するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_R8_URL} {...ext}>宮崎県「地域少子化対策重点推進交付金活用事業について（令和8年度実施）」（2026年6月19日更新）</a>・<a href={CITY_HOUSING_URL} {...ext}>延岡市「（R8年度）住まい取得・定住促進事業補助金（旧：移住・子育て住まい支援事業）のご案内」（2026年3月25日更新）</a>（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">延岡市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、延岡市の婚姻件数・離婚件数・出生数と、宮崎県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>延岡市 婚姻件数</th><th className={th}>延岡市 離婚件数</th><th className={th}>延岡市 出生数</th><th className={th}>宮崎県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.nobeoka}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.miyazaki.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              延岡市の婚姻件数は6年間で{first.nobeoka - last.nobeoka}件、約{nobeokaDrop}%減少しましたが、宮崎県全体の減少率（約{miyazakiDrop}%）よりは小さくなっています（当サイト算出）。2022年から2024年は430〜470件台で推移していましたが、2025年は前年の{prev.nobeoka}件から{prev.nobeoka - last.nobeoka}件減り、約{pct(prev.nobeoka, last.nobeoka)}%の減少となりました（当サイト算出）。2025年の{last.nobeoka}件は、1か月あたり約{(last.nobeoka / 12).toFixed(0)}件に相当します。出生数は2019年の861人から2025年は631人に減少しました。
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
              2025年の延岡市の婚姻件数は宮崎県全体の約{((last.nobeoka / last.miyazaki) * 100).toFixed(1)}%で、宮崎市（1,455件）・都城市（595件）に次いで県内の市で3番目の件数です（当サイト算出）。県北の日向市（187件）・門川町（52件）・西臼杵郡の3町（合計29件）と比べると、延岡市の件数が最も多くなっています（当サイト算出）。婚姻件数は年齢構成や転出入などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（45宮崎県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2024_URL} {...ext}>同 2024年</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2023年の同表（いずれも2026年12月13日確認）。減少率・割合・県内の順位・合計・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">延岡市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>延岡市 男性</th><th className={th}>延岡市 女性</th><th className={th}>宮崎県 男性</th><th className={th}>宮崎県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.nM}</td><td className={td}>{c.nF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。延岡市の男性の未婚率は、25〜49歳のすべての年代で宮崎県を上回り、全国を下回っています。35〜39歳では32.8%（宮崎県30.1%・全国34.5%）、40〜44歳では28.2%（宮崎県25.3%・全国29.1%）でした。女性の未婚率は、25〜29歳が52.3%（宮崎県55.8%・全国62.4%）、30〜34歳が29.9%（宮崎県32.3%・全国35.2%）と、宮崎県・全国を下回っています。
            </p>
            <p>
              未婚者の人数で見ると、延岡市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。国勢調査は常住地による集計のため、通勤・通学先を含めた出会いの範囲とは一致しません。みやざき結婚サポートセンターは県内全域の会員が同じシステムでお相手を探す仕組みのため、延岡市内だけでなく県内の会員も検索の対象になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月13日確認）。未婚率と人数の合計・倍率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>みやざき結婚サポートセンター（延岡市の補助を受けた場合）</td><td className={td}>入会登録料の自己負担{net.toLocaleString("ja-JP")}円（2年間・当サイト算出）。お引合せごとに1人1,000円。成婚料なし</td><td className={td}>マッチングシステムで自分で検索・申込み（2026年12月8日から一時停止中）、センターがお引合せを調整</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）。延岡市内に事業所がある相談所は、要件を満たせば登録料の補助（上限5,000円）の対象</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、市の補助を受けられるみやざき結婚サポートセンターが選択肢になります。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所が選択肢です。延岡市の補助は民間の結婚相談所にも使えますが、上限は5,000円のため、民間を利用する場合の費用はほぼ自己負担となる前提で比較するのが目安です。宮崎県内から利用できるオンライン型の結婚相談所も選択肢になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。最低額の社は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。センターの費用は<a href={MMSC_ADMISSION_URL} {...ext}>みやざき結婚サポートセンター「入会のご案内」</a>と延岡市の公式サイトで2026年12月13日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/izumisano/" className={pill}>泉佐野市の婚活支援</Link>
            <Link href="/knowledge/fujieda/" className={pill}>藤枝市の婚活支援</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活（AIマッチング）</Link>
            <Link href="/knowledge/miyazaki/" className={pill}>宮崎県の結婚支援（みやざき結婚サポートセンター・都城市ONIAI）</Link>
            <Link href="/knowledge/oita/" className={pill}>OITAえんむす部（大分県）</Link>
            <Link href="/knowledge/bungotakada/" className={pill}>豊後高田市の婚活支援</Link>
            <Link href="/knowledge/kumamoto/" className={pill}>Kumarry（熊本県）</Link>
            <Link href="/knowledge/kagoshima/" className={pill}>かごしま出会いサポートセンター（鹿児島県）</Link>
            <Link href="/area/fukuoka/" className={pill}>福岡の結婚相談所</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-08 確認）。
// ・小田原市の「結婚」のライフイベントページに掲載されているのが国民健康保険・国民年金の届け出・戸籍届出の本人確認・受理証明・婚姻届・無戸籍の相談と、よくある質問（婚姻・離婚届の提出先・必要なもの・結婚できる年齢・旧姓）であり、婚活イベント・結婚相談・結婚新生活支援補助金の掲載はないこと：小田原市「結婚」（ライフイベント）
// ・新婚世帯への経済的補助事業を行う市町村として掲載されているのが相模原市・横須賀市・三浦市・秦野市・南足柄市・寒川町・中井町・松田町・山北町・箱根町・湯河原町・愛川町・清川村で、小田原市は掲載されていないこと。各市町の事業名・補助上限額・要件：恋カナ！「市町村の結婚支援に関する情報 新婚世帯等への経済的補助事業」と各市町の個別ページ（南足柄市・中井町・松田町・山北町・箱根町・湯河原町）
// ・出会いのイベント・セミナーを実施する市町村として掲載されているのが相模原市・三浦市・秦野市・厚木市で、小田原市は掲載されていないこと：恋カナ！「市町村の結婚支援に関する情報 出会いのイベント・セミナー」
// ・令和8年度に地域少子化対策重点推進事業・結婚新生活支援事業（結婚・妊娠・共育ての相談機会提供・支援プログラム）を実施する県内自治体の一覧に小田原市が掲載されていないこと：神奈川県「令和8年度実施事業」（2026年7月2日更新）
// ・南足柄市結婚新生活移住支援補助金（令和8年1月1日〜令和9年3月31日に婚姻届受理等・婚姻等を機に市へ移住・双方39歳以下・合計所得650万円未満・5年以上居住の意思・講座の受講等・2人とも29歳以下は上限70万円/39歳以下は上限30万円・申請期間 令和9年2月26日まで・執行状況により終了あり）：南足柄市「結婚新生活移住支援補助金」（2026年11月24日更新）
// ・恋カナ！プロジェクトの内容（県の結婚支援事業・運営 福祉子どもみらい局子どもみらい部青少年課 045-210-3840）、婚活イベント一覧（令和7〜8年度の開催地・開催日）、結婚祝い金（令和5年度以降に恋カナ！の婚活イベントを通じて成婚・申請時に夫婦の一方以上が県内在住・成婚レポート作成で3万円、顔写真付きで8万円・婚姻届提出から6か月以内に郵送で申請）、マッチングアプリ事業（認証を受けた6アプリの安全対策の紹介）、コンシェルジュ事業（市町村等への助言）：恋カナ！トップ・「婚活イベント情報」・「結婚祝い金について」・「マッチングアプリ事業」・「コンシェルジュ事業」
// ・寄木細工婚活＠小田原（2026年7月18日・小田原市観光交流センター・1,500円・男女各15名・25〜39歳の神奈川県在住の独身者・神奈川県主催/株式会社JTB横浜支店が運営）：恋カナ！同イベント詳細ページ・イベントレポート
// ・おとなの放課後恋活＠南足柄（2026年11月1日・旧北足柄中学校 CAMPiece・小田原駅西口集合・2,500円・男女各20名・35〜49歳）：恋カナ！同イベント詳細ページ
// ・古民家×日本酒の和み婚活（2025年10月4日・開成町 あしがり郷瀬戸屋敷・小田原駅西口ロータリー集合・3,000円・男女各21名・28〜39歳）：恋カナ！同イベント詳細ページ
// ・恋カナ！ファスト恋活＠横浜（2026年12月16日・3,500円・男女各55名・25〜39歳・募集終了）：恋カナ！同イベント詳細ページ
// ・2019〜2025年の婚姻件数・離婚件数・出生数（小田原市・神奈川県）、2025年の婚姻件数・離婚件数（小田原市・南足柄市・足柄上郡5町・足柄下郡3町・横浜市・神奈川県）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（14神奈川県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年CSV）。減少率・割合・合計は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（小田原市・神奈川県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの小田原市の店舗：データベース収録7件のうち /agency/ のページを公開している3ページ（評点・口コミ数は掲載しない）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・小田原市独自の結婚支援、恋カナ！の令和9年1月以降の婚活イベント日程、県イベントの参加者数・カップル成立数は確認できず（本文に記載）

const CITY_MARRIAGE_URL = "https://www.city.odawara.kanagawa.jp/lifeevent/marriage/";
const KOIKANA = "https://www.pref.kanagawa.jp/osirase/0214/koikana";
const KOIKANA_TOP_URL = `${KOIKANA}/`;
const KOIKANA_EVENT_URL = `${KOIKANA}/event/`;
const KOIKANA_SUPPORT_URL = `${KOIKANA}/support/`;
const KOIKANA_SUBSIDY_URL = `${KOIKANA}/support/list02.html`;
const KOIKANA_OIWAI_URL = `${KOIKANA}/oiwaikin/`;
const KOIKANA_APPS_URL = `${KOIKANA}/match-apps/`;
const EVENT_ODAWARA_URL = `${KOIKANA}/event/detail_2026_01.html`;
const REPORT_ODAWARA_URL = `${KOIKANA}/event/report2026_01.html`;
const EVENT_MINAMIASHIGARA_URL = `${KOIKANA}/event/detail_2026_08.html`;
const EVENT_KAISEI_URL = `${KOIKANA}/event/detail_2025_06.html`;
const EVENT_YOKOHAMA_URL = `${KOIKANA}/event/detail_2026_12.html`;
const PREF_JIGYOU_URL = "https://www.pref.kanagawa.jp/docs/sy8/cnt/shousikataisaku/shousikataisaku-jigyou.html";
const MINAMIASHIGARA_URL = "https://www.city.minamiashigara.kanagawa.jp/teiju/ijyu-shien/p08275.html";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503606";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981470";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 恋カナ！「婚活イベント情報」に掲載された、県西地域で開催・小田原駅集合の県主催イベント（2026-12-08 時点）
const prefEvents = [
  {
    date: "2025年10月4日（土）",
    name: "開成町で恋が芽生える～古民家×日本酒の和み婚活～",
    place: "開成町 あしがり郷瀬戸屋敷（集合：小田原駅西口ロータリー）",
    target: "28〜39歳・男女各21名",
    fee: "3,000円",
    href: EVENT_KAISEI_URL,
  },
  {
    date: "2026年7月18日（土）",
    name: "ものづくりから始まる恋♡寄木細工婚活＠小田原",
    place: "小田原市観光交流センター（JR小田原駅から徒歩10分）",
    target: "25〜39歳・男女各15名",
    fee: "1,500円",
    href: EVENT_ODAWARA_URL,
  },
  {
    date: "2026年11月1日（日）",
    name: "昭和100年記念 おとなの放課後恋活＠南足柄",
    place: "南足柄市 旧北足柄中学校 CAMPiece（集合：小田原駅西口・バス送迎）",
    target: "35〜49歳・男女各20名",
    fee: "2,500円",
    href: EVENT_MINAMIASHIGARA_URL,
  },
];

// 恋カナ！「新婚世帯等への経済的補助事業」に掲載された県西地域の市町（2026-12-08 時点）
const kenseiSubsidy = [
  { area: "南足柄市", name: "結婚新生活移住支援補助金", amount: "夫婦ともに29歳以下は上限70万円、39歳以下は上限30万円", note: "婚姻等を機に夫婦の双方または一方が市へ移住した世帯が対象" },
  { area: "中井町", name: "結婚新生活支援事業", amount: "上限30万円（夫婦ともに29歳以下は上限60万円）", note: "夫婦の合計所得500万円未満など" },
  { area: "松田町", name: "結婚新生活支援補助金", amount: "上限15万円（住宅賃借費用）", note: "夫婦ともに39歳以下・世帯の所得500万円未満など" },
  { area: "山北町", name: "山北町結婚新生活支援事業", amount: "夫婦ともに29歳以下は上限60万円、39歳以下は上限30万円", note: "10年以上の定住の意思など" },
  { area: "箱根町", name: "住みたいまち箱根推進事業", amount: "実質家賃負担額の2分の1（月額上限2万円）", note: "町内の民間賃貸住宅に入居する40歳未満の新婚世帯など" },
  { area: "湯河原町", name: "湯河原町結婚新生活支援事業", amount: "夫婦ともに39歳以下は上限30万円、29歳以下は上限60万円", note: "世帯の所得500万円未満・2年以上の居住の意思など" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（14神奈川県）から転記（各年・件数）
const trend = [
  { year: 2019, odawara: 801, divorce: 295, birth: 1181, kanagawa: 45922 },
  { year: 2020, odawara: 635, divorce: 301, birth: 1047, kanagawa: 39641 },
  { year: 2021, odawara: 668, divorce: 264, birth: 1052, kanagawa: 38664 },
  { year: 2022, odawara: 683, divorce: 258, birth: 1020, kanagawa: 40191 },
  { year: 2023, odawara: 643, divorce: 270, birth: 927, kanagawa: 38176 },
  { year: 2024, odawara: 633, divorce: 279, birth: 851, kanagawa: 39586 },
  { year: 2025, odawara: 593, divorce: 249, birth: 808, kanagawa: 40263 },
];

// 同 2025年（小田原市・南足柄市・足柄上郡5町・足柄下郡3町、横浜市、神奈川県）
const kensei2025 = [
  { area: "小田原市", marriage: 593, divorce: 249 },
  { area: "南足柄市", marriage: 80, divorce: 58 },
  { area: "中井町", marriage: 17, divorce: 15 },
  { area: "大井町", marriage: 53, divorce: 20 },
  { area: "松田町", marriage: 26, divorce: 11 },
  { area: "山北町", marriage: 15, divorce: 9 },
  { area: "開成町", marriage: 58, divorce: 24 },
  { area: "箱根町", marriage: 24, divorce: 18 },
  { area: "真鶴町", marriage: 13, divorce: 8 },
  { area: "湯河原町", marriage: 54, divorce: 25 },
];
const yokohama2025 = { marriage: 16418, divorce: 5170 };
const kanagawa2025 = { marriage: 40263, divorce: 12930 };

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", oM: "73.9%", oF: "63.7%", pM: "75.8%", pF: "65.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", oM: "51.2%", oF: "37.7%", pM: "48.6%", pF: "35.7%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", oM: "36.6%", oF: "24.9%", pM: "34.9%", pF: "23.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", oM: "32.3%", oF: "20.7%", pM: "29.1%", pF: "18.6%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", oM: "30.2%", oF: "18.1%", pM: "28.1%", pF: "17.0%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 小田原市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [2689, 2066, 1745];
const unmarriedFemale = [2439, 1527, 1209];

// 当サイトDBに収録している、所在地が小田原市の結婚相談所のうち店舗ページを公開しているもの（2026-12-08 時点）
const dbAgencies = [
  { name: "結婚相談所Enishell 小田原", town: "栄町", href: "/agency/結婚相談所Enishell-小田原-78c7/" },
  { name: "大人の結婚相談所 ウイング小田原", town: "栄町", href: "/agency/大人の結婚相談所-ウイング小田原-9802/" },
  { name: "マリアージュメリッサ", town: "小台", href: "/agency/マリアージュメリッサ-bf4f/" },
];

export const metadata: Metadata = {
  title: "小田原市の婚活｜県「恋カナ！」の市内イベントは参加費1,500円、市の新婚補助は確認できず・婚姻593件",
  description:
    "小田原市の婚活支援を公式情報で整理しています。市独自の婚活イベントと結婚新生活支援補助金は2026年12月8日時点で確認できませんでした。県「恋カナ！」の市内開催イベント（参加費1,500円）、県西の市町の新婚補助、婚姻件数（2019年801件→2025年593件）をまとめています。",
  alternates: { canonical: "/knowledge/odawara/" },
};

const faqs = [
  {
    q: "小田原市に結婚新生活支援補助金はありますか？",
    a: "2026年12月8日に当サイトが確認した範囲では、小田原市の結婚新生活支援補助金は確認できませんでした。小田原市の公式サイトの「結婚」のページに新婚世帯向けの補助の案内はなく、神奈川県の恋カナ！サイトで新婚世帯への経済的補助事業を行う市町村として掲載されている13市町村にも、県の令和8年度の結婚新生活支援事業の実施自治体一覧にも、小田原市は含まれていません。県西地域では、南足柄市・中井町・松田町・山北町・箱根町・湯河原町が新婚世帯への補助を行っています。ただし、南足柄市の補助金は婚姻等を機に市へ移住した世帯が対象で、ほかの町も町内に住むことが条件です。",
  },
  {
    q: "小田原市主催の婚活イベントはありますか？",
    a: "2026年12月8日時点で、小田原市が主催する婚活イベントは公式サイトでは確認できませんでした。恋カナ！サイトで出会いのイベントを実施する市町村として掲載されているのは、相模原市・三浦市・秦野市・厚木市です。一方、神奈川県の恋カナ！プロジェクトの婚活イベントは小田原市内でも開かれており、2026年7月18日には小田原市観光交流センターで「寄木細工婚活＠小田原」（25〜39歳の県内在住の独身者・男女各15名・参加費1,500円）が開催されました。2026年11月1日の南足柄市での県のイベントも、小田原駅西口が集合場所でした。",
  },
  {
    q: "小田原市から利用できる神奈川県の結婚支援はありますか？",
    a: "神奈川県の恋カナ！プロジェクトでは、県内各地で婚活イベントを開いており、多くは神奈川県在住の独身者が対象です。県のイベントを通じて成婚した夫婦（申請時に夫婦の一方以上が県内在住）には、成婚レポートの作成に協力すると結婚祝い金（記事作成のみ3万円、顔写真の掲載も含めると8万円）が支給されます。申請は婚姻届の提出日から6か月以内です。このほか、恋カナ！サイトでは、第三者の認証を受けたマッチングアプリ6社の安全対策の紹介などを行っています。",
  },
  {
    q: "神奈川県に公的な結婚相談所（会員登録制のお見合い事業）はありますか？",
    a: "2026年12月8日に恋カナ！サイトを確認した範囲では、県が運営する会員登録制のお見合い・マッチング事業の案内は確認できませんでした。恋カナ！サイトの主な内容は、婚活イベント情報、市町村の結婚支援情報、婚活に役立つ動画、結婚祝い金、マッチングアプリ事業、市町村等への助言を行うコンシェルジュ事業です。担当者による継続的なお相手の紹介を希望する場合は、民間の結婚相談所が選択肢になります。",
  },
  {
    q: "小田原市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、小田原市の婚姻件数は2019年の801件から2025年は593件となり、6年間で約26.0%減少しました（当サイト算出）。同じ期間の神奈川県全体の減少率は約12.3%で、小田原市の減り方は県全体の約2倍です。2025年の593件は、南足柄市と足柄上郡・足柄下郡の8町を合わせた県西地域10市町の合計933件の約6割を占めます。",
  },
  {
    q: "小田原市の未婚率は高いですか？",
    a: "令和2年国勢調査から当サイトが算出した未婚率（配偶関係「不詳」を除く）では、小田原市の30〜34歳の男性は51.2%で、神奈川県（48.6%）・全国（47.4%）を上回ります。35〜49歳でも男女とも県と全国をやや上回っています。一方、25〜29歳は男性73.9%・女性63.7%で、県（男性75.8%・女性65.3%）より低い水準です。25〜39歳の未婚者は男性6,500人・女性5,175人で、男性が女性の約1.3倍です。",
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
  headline: "小田原市で婚活をする方へ：市の結婚支援の状況、神奈川県「恋カナ！」の婚活イベント、県西の市町の新婚補助、婚姻件数と未婚率",
  description:
    "小田原市の結婚支援の掲載状況、神奈川県の恋カナ！プロジェクトによる小田原市内・県西地域の婚活イベントと結婚祝い金、南足柄市など県西の市町の結婚新生活支援、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/odawara/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "小田原市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/odawara/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeOdawara() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const odawaraDrop = pct(first.odawara, last.odawara);
  const kanagawaDrop = pct(first.kanagawa, last.kanagawa);
  const kenseiSum = kensei2025.reduce((s, a) => s + a.marriage, 0);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "小田原市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          小田原市で婚活をする方へ：市の結婚支援の状況、神奈川県「恋カナ！」の婚活イベント、県西の市町の新婚補助、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月8日（小田原市の公式サイト、神奈川県の恋カナ！サイトと令和8年度実施事業の一覧、南足柄市の結婚新生活移住支援補助金は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />小田原市から使える公的な結婚支援は、市独自の事業ではなく神奈川県の「恋カナ！」が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年12月8日時点で、<strong>小田原市主催の婚活イベント、市の結婚相談、小田原市の結婚新生活支援補助金は、公式サイトでは確認できませんでした</strong>。県がまとめた市町村の結婚支援の一覧にも、小田原市は掲載されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>神奈川県の<strong>恋カナ！プロジェクトの婚活イベント</strong>は小田原市内でも開かれており、<strong>2026年7月18日に小田原市観光交流センターで参加費1,500円</strong>（25〜39歳の県内在住の独身者・男女各15名）の回がありました。県のイベントを通じて成婚した夫婦には<strong>結婚祝い金（最大8万円）</strong>があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県西地域では<strong>南足柄市（上限70万円）・中井町・山北町・湯河原町（上限60万円）</strong>などが新婚世帯への補助を行っています。いずれも各市町に住むことが条件で、南足柄市は婚姻等を機に市へ移住した世帯が対象です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>小田原市の婚姻件数は2019年の<strong>{first.odawara}件から2025年は{last.odawara}件</strong>（約{odawaraDrop}%減）で、県全体（約{kanagawaDrop}%減）より減り方が大きくなっています。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">小田原市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              小田原市・神奈川県・県西地域の市町の公式サイトを当サイトで2026年12月8日に確認し、小田原市在住の方が利用できる主な支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用・支給額</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KOIKANA_EVENT_URL} {...ext}>恋カナ！婚活イベント</a><br />神奈川県（運営は委託先の株式会社JTB横浜支店）</td><td className={td}>県内各地で開く婚活イベント。事前セミナー・自己紹介・体験・フリータイム・マッチングの形式</td><td className={td}>県西地域の回は1,500円〜3,000円</td><td className={td}>回ごとに年齢の条件あり（例：25〜39歳、35〜49歳）。神奈川県在住の独身者</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KOIKANA_OIWAI_URL} {...ext}>恋カナ！結婚祝い金</a><br />神奈川県</td><td className={td}>恋カナ！の婚活イベントを通じて成婚した夫婦への祝い金</td><td className={td}>成婚レポートの作成のみ3万円、顔写真の掲載も含めると8万円</td><td className={td}>令和5年度以降のイベントを通じた成婚、申請時に夫婦の一方以上が県内在住、婚姻届の提出日から6か月以内に申請</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KOIKANA_APPS_URL} {...ext}>恋カナ！マッチングアプリ事業</a><br />神奈川県</td><td className={td}>第三者の認証を受けたマッチングアプリ6社の基本データと安全対策の紹介</td><td className={td}>県サイトでの情報提供（アプリの利用料金は各社の規定による）</td><td className={td}>なし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KOIKANA_SUBSIDY_URL} {...ext}>県西の市町の結婚新生活支援</a><br />南足柄市・中井町・松田町・山北町・箱根町・湯河原町</td><td className={td}>新婚世帯の住宅費・引越費用などの補助</td><td className={td}>上限15万円〜70万円（箱根町は家賃の2分の1・月額上限2万円）</td><td className={td}>各市町に住むこと。南足柄市は婚姻等を機に市へ移住した世帯が対象</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              小田原市の公式サイトの「結婚」のページに掲載されているのは、婚姻届、戸籍届出の際の本人確認、国民健康保険・国民年金の届け出などの手続きと、婚姻届の提出先などのよくある質問です。市主催の婚活イベント、結婚相談、結婚新生活支援補助金、民間の結婚相談所の利用費用の助成は、公式サイトでは確認できませんでした（2026年12月8日時点）。
            </p>
            <p>
              神奈川県の恋カナ！サイトの「市町村の結婚支援に関する情報」でも、出会いのイベント・セミナーを実施する市町村（相模原市・三浦市・秦野市・厚木市）と、新婚世帯への経済的補助事業を行う13市町村のいずれにも、小田原市は掲載されていません。また、県の「令和8年度実施事業」（2026年7月2日更新）に掲載された、地域少子化対策重点推進事業と結婚新生活支援事業を実施する県内自治体の一覧にも、小田原市は含まれていませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_MARRIAGE_URL} {...ext}>小田原市「結婚」</a>・<a href={KOIKANA_SUPPORT_URL} {...ext}>恋カナ！「市町村の結婚支援に関する情報（出会いのイベント・セミナー）」</a>・<a href={KOIKANA_SUBSIDY_URL} {...ext}>「同（新婚世帯等への経済的補助事業）」</a>・<a href={PREF_JIGYOU_URL} {...ext}>神奈川県「令和8年度実施事業」（2026年7月2日更新）</a>・<a href={KOIKANA_OIWAI_URL} {...ext}>恋カナ！「結婚祝い金について」</a>・<a href={KOIKANA_APPS_URL} {...ext}>「マッチングアプリ事業」</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">神奈川県「恋カナ！」の婚活イベント（小田原市内・県西地域の開催）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              恋カナ！プロジェクトは、結婚を希望する方の希望の実現に向けて神奈川県が取り組んでいる結婚支援事業です（運営：神奈川県福祉子どもみらい局子どもみらい部青少年課）。婚活イベントは神奈川県が主催し、業務委託先の株式会社JTB横浜支店が参加者の募集と運営を行っています。恋カナ！サイトの「婚活イベント情報」に掲載されている令和7年度以降のイベントのうち、小田原市内で開かれた回と、小田原駅を集合場所とする県西地域の回は次の3回です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>名称</th><th className={th}>会場</th><th className={th}>対象・定員</th><th className={th}>参加費</th></tr></thead>
                <tbody>
                  {prefEvents.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}</td>
                      <td className={td}><a href={e.href} {...ext}>{e.name}</a></td>
                      <td className={td}>{e.place}</td>
                      <td className={td}>{e.target}</td>
                      <td className={td}>{e.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>寄木細工婚活＠小田原（2026年7月18日）の内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時・会場</td><td className={td}>2026年7月18日（土）12時30分〜16時15分。小田原市観光交流センター イベントスペース1階（JR小田原駅から徒歩10分）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>内容</td><td className={td}>事前セミナー、自己紹介、寄木細工の技法を使ったコースター作り、フリータイム、マッチング。希望者は後日オンラインで婚活アドバイザーに個別相談が可能</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>定員・参加費</td><td className={td}>男性15名・女性15名（申込多数の場合は抽選）。1,500円（税込・交通費は含まない）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加条件</td><td className={td}>参加時点で25歳以上39歳以下、独身、神奈川県在住、婚活目的で、イベント後のアンケートに協力できる方。当日は顔写真付きの身分証明書で本人確認</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込期間</td><td className={td}>2026年6月16日（火）14時〜7月8日（水）14時（募集は終了）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              県のイベントは回ごとに対象年齢が異なり、2026年11月1日の南足柄市の回は35〜49歳を対象としていました。2026年12月8日時点で恋カナ！サイトに掲載されている令和8年度のイベントは、12月16日の「恋カナ！ファスト恋活＠横浜」（25〜39歳・男女各55名・3,500円）を含めてすべて募集を終了しており、2027年1月以降の日程は掲載されていませんでした。各回の参加者数やカップルの成立数も、公式サイトでは確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOIKANA_TOP_URL} {...ext}>恋カナ！プロジェクト トップページ</a>・<a href={KOIKANA_EVENT_URL} {...ext}>「婚活イベント情報」</a>・<a href={EVENT_ODAWARA_URL} {...ext}>「ものづくりから始まる恋♡寄木細工婚活＠小田原」</a>・<a href={REPORT_ODAWARA_URL} {...ext}>同 イベントレポート</a>・<a href={EVENT_MINAMIASHIGARA_URL} {...ext}>「昭和100年記念 おとなの放課後恋活＠南足柄」</a>・<a href={EVENT_KAISEI_URL} {...ext}>「開成町で恋が芽生える～古民家×日本酒の和み婚活～」</a>・<a href={EVENT_YOKOHAMA_URL} {...ext}>「恋カナ！ファスト恋活＠横浜」</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">県西地域の市町の結婚新生活支援（小田原市は掲載なし）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              恋カナ！サイトの「新婚世帯等への経済的補助事業」に掲載されている市町のうち、小田原市に隣接・近接する県西地域の市町は次の6市町です。大井町・開成町・真鶴町と小田原市は、2026年12月8日時点でこの一覧に掲載されていません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市町</th><th className={th}>事業名</th><th className={th}>補助の上限</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  {kenseiSubsidy.map((s) => (
                    <tr key={s.area} className="border-t border-[#E5DCCF] align-top"><td className={td}>{s.area}</td><td className={td}>{s.name}</td><td className={td}>{s.amount}</td><td className={td}>{s.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              南足柄市の結婚新生活移住支援補助金は、2026年1月1日から2027年3月31日までに婚姻届が受理された（またはパートナーシップ宣誓証明を受けた）夫婦のうち、婚姻等を機に夫婦の双方または一方が南足柄市へ移住した世帯が対象です。夫婦ともに39歳以下、合計所得金額650万円未満、5年以上居住する意思があること、夫婦それぞれが講座の受講等（ライフデザイン支援講座の動画視聴など）を行うことなどが条件で、申請期間は2027年2月26日まで（補助金の執行状況により受付終了の場合あり）です。結婚後の住まいを小田原市に限定しない場合は、こうした近隣の市町の制度も比較の対象になります。補助の要件は市町ごとに異なるため、各市町の公式サイトで最新の内容をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOIKANA_SUBSIDY_URL} {...ext}>恋カナ！「市町村の結婚支援に関する情報（新婚世帯等への経済的補助事業）」と各市町の掲載ページ</a>・<a href={MINAMIASHIGARA_URL} {...ext}>南足柄市「結婚新生活移住支援補助金」（2026年11月24日更新）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">小田原市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、小田原市の婚姻件数・離婚件数・出生数と、神奈川県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>小田原市 婚姻件数</th><th className={th}>小田原市 離婚件数</th><th className={th}>小田原市 出生数</th><th className={th}>神奈川県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.odawara}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.kanagawa.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              小田原市の婚姻件数は6年間で{first.odawara - last.odawara}件、約{odawaraDrop}%減少し、神奈川県全体の減少率（約{kanagawaDrop}%）の約2倍でした（当サイト算出）。県全体は2022年・2024年・2025年に前年より増えていますが、小田原市は2021年・2022年に増えたあと、2023年以降は3年続けて減少しています。2025年の{last.odawara}件は、1か月あたり約{(last.odawara / 12).toFixed(0)}件に相当します。出生数は2019年の1,181人から2025年は808人に減少しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {kensei2025.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF]"><td className={td}>{a.area}</td><td className={td}>{a.marriage}件</td><td className={td}>{a.divorce}件</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>横浜市</td><td className={td}>{yokohama2025.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{yokohama2025.divorce.toLocaleString("ja-JP")}件</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>神奈川県</td><td className={td}>{kanagawa2025.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{kanagawa2025.divorce.toLocaleString("ja-JP")}件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2025年の小田原市の婚姻件数は、南足柄市と足柄上郡（中井町・大井町・松田町・山北町・開成町）・足柄下郡（箱根町・真鶴町・湯河原町）を合わせた県西地域10市町の合計{kenseiSum}件の約{((last.odawara / kenseiSum) * 100).toFixed(1)}%、神奈川県全体の約{((last.odawara / kanagawa2025.marriage) * 100).toFixed(1)}%です（当サイト算出）。県西地域では小田原市の件数が突出しており、ほかの市町はいずれも100件未満でした。婚姻件数は年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（14神奈川県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月8日確認）。減少率・割合・合計・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">小田原市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>小田原市 男性</th><th className={th}>小田原市 女性</th><th className={th}>神奈川県 男性</th><th className={th}>神奈川県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.oM}</td><td className={td}>{c.oF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。小田原市の25〜29歳の未婚率は男性73.9%・女性63.7%で、神奈川県（男性75.8%・女性65.3%）を下回ります。一方、30〜49歳では男女とも県と全国を上回っており、たとえば30〜34歳の男性は51.2%（神奈川県48.6%・全国47.4%）、女性は37.7%（神奈川県35.7%・全国35.2%）でした。
            </p>
            <p>
              未婚者の人数で見ると、小田原市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。国勢調査は常住地による集計のため、市外に通勤・通学する方も含めて小田原市在住の方の数を示しています。県のイベントは回ごとに定員が男女各15〜21名程度のため、イベントに加えて、マッチングアプリや民間の結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口及び平均年齢（e-Stat）</a>（2026年12月8日確認）。未婚率と人数の合計・倍率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>恋カナ！婚活イベント（県西地域の3回）</td><td className={td}>1回あたり1,500円〜3,000円</td><td className={td}>イベントでのマッチング（定員は男女各15〜21名）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>恋カナ！結婚祝い金</td><td className={td}>成婚後に3万円または8万円を受け取れる（費用負担なし）</td><td className={td}>県のイベントを通じて成婚した場合に限る</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              小田原市には、2026年12月8日時点で市の婚活イベントや公的な会員登録制のお見合い事業が確認できなかったため、公的な出会いの場は県のイベントが中心になります。県のイベントは開催回数と定員が限られているため、担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所が選択肢です。市には民間の結婚相談所の入会費用を助成する制度も確認できなかったため、民間を利用する場合の費用は全額自己負担となる前提で比較するのが目安です。
            </p>
            <p>
              当サイトのデータベースには所在地が小田原市の結婚相談所を7件収録しており、そのうち店舗ページを公開しているのは次の{dbAgencies.length}か所です（掲載順は当サイトの整理によるもので、順位ではありません）。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {dbAgencies.map((a) => (
                <li key={a.href}><Link href={a.href} className="underline">{a.name}</Link><span className="text-[#2C2C2C]/55">（小田原市{a.town}）</span></li>
              ))}
            </ul>
            <p>
              神奈川県内のほかの結婚相談所は<Link href="/area/yokohama/" className="underline">横浜・神奈川の結婚相談所一覧</Link>で探すことができます。近隣の静岡県東部の公的な支援は、<Link href="/knowledge/numazu/" className="underline">沼津市</Link>・<Link href="/knowledge/mishima/" className="underline">三島市</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用とイベントの参加費は、各公式サイトで2026年12月8日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/yokosuka/" className={pill}>横須賀市の婚活</Link>
            <Link href="/knowledge/kumagaya/" className={pill}>熊谷市の婚活支援</Link>
            <Link href="/knowledge/kushiro/" className={pill}>釧路市の婚活支援</Link>
            <Link href="/knowledge/nagaoka/" className={pill}>長岡市の婚活支援</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の結婚相談所の探し方（1都6県の公的支援）</Link>
            <Link href="/area/yokohama/" className={pill}>横浜・神奈川の結婚相談所</Link>
            <Link href="/knowledge/numazu/" className={pill}>沼津市の婚活支援</Link>
            <Link href="/knowledge/mishima/" className={pill}>三島市の婚活支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/hiratsuka/" className={pill}>平塚市と近隣の結婚相談所の料金</Link>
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

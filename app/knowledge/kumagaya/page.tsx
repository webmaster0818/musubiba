import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-08 確認）。
// ・熊谷市「結婚」カテゴリの掲載が、恋たま20代限定利用登録料無料キャンペーンのお知らせ・熊谷市結婚新生活支援事業・SAITAMA出会いサポートセンター「恋たま」・恋たま出張登録会の4ページであること：熊谷市「結婚」（くらし＞生活環境・結婚・住まい）
// ・恋たまの概要（平成30年10月オープン・埼玉県の公的な結婚支援センター・令和7年3月末時点の会員22,536人/お見合い38,751組/交際14,864組/成婚退会577組・AIマッチング・トリプルチェック・成婚料なし・対象・利用登録料 熊谷市在住11,000円（通常16,000円）・申込方法・本庄/さいたま/坂戸の各サポートセンター）、担当 総合政策部 企画課 048-524-1115：熊谷市「SAITAMA出会いサポートセンター『恋たま』」（2026年10月13日更新）
// ・20代限定利用登録料無料キャンペーン（20〜29歳（登録時点）・登録期間 令和8年4月24日〜令和9年1月31日・予算上限で終了・活動開始は令和8年7月1日以降・登録人数700人（予定）・無料（2年間有効）・通常16,000円/熊谷市在住11,000円）：熊谷市「SAITAMA出会いサポートセンター（恋たま）『20代限定！利用登録料無料キャンペーン』のお知らせ」（2026年10月21日更新）
// ・恋たま出張登録会（令和8年12月18日（金）10時〜16時（12時〜13時除く）・熊谷市立商工会館 2階1号室・12月15日（火）までに仮登録のうえ来所予約・事前予約制・定員に達し次第締切）：熊谷市「SAITAMA出会いサポートセンター（恋たま）出張登録会を開催します」（2026年12月4日更新）
// ・熊谷市結婚新生活支援補助金（申請期間 令和8年6月1日〜令和9年3月31日・先着/予算額到達で終了・1年度1回・令和9年度の継続申請の予定なし・2年以上の居住意思と住民登録・婚姻届 令和8年1月1日〜令和9年3月31日・夫婦とも39歳以下・令和7年分の夫婦の所得500万円未満（貸与型奨学金返済額は控除）・市税滞納なし等・対象講座4種・上限30万円・対象費用は令和8年4月1日〜令和9年3月31日の支払い・企画課へ提出・令和7年度資格認定/上限未達世帯の再申請）：熊谷市「【令和8年6月から受付開始】熊谷市結婚新生活支援事業」（2026年10月23日更新）
// ・恋たまの実績（2018年10月開設から成婚退会771組・お見合い47,791組・交際18,294組）・利用登録料（2年間・税込）一般16,000円/市町村や勤務先企業等が会員の場合11,000円・入会条件：恋たま トップページ・「入会金・条件」
// ・月会費・紹介料・成婚料はかからない・有料イベント等は別途・2年間は会員番号発行月から：恋たま「よくあるご質問」
// ・仮登録→面談（WEB・センター来所・出張登録会から選択・予約制）→本登録、必要書類（独身証明書（発行から3か月以内）、所得証明書/確定申告書の控え/源泉徴収票のいずれか）：恋たま「ご利用の流れ」
// ・3センターの所在地・最寄り駅・営業時間：恋たま「センターへのアクセス」
// ・2026年12月の出張登録会（桶川市役所12/5・羽生市役所12/8・八潮メセナ・アネックス12/12・深谷市役所12/13・熊谷市立商工会館12/18）、2027年1月の出張登録会（川島町役場・三郷中央におどりプラザ・志木市役所・上里町役場・川越市役所・所沢市男女共同参画推進センターふらっと・富士見市役所）：恋たま お知らせ（2026年10月30日・12月1日）
// ・2026-12-30: 熊谷市「結婚」カテゴリ・出張登録会（1009517・12月4日更新のまま）・20代キャンペーン（1007802）・恋たま（1001789 熊谷市在住11,000円）・結婚新生活支援事業（1001788 上限30万円・2027年3月31日まで）、恋たま お知らせ（12/23【募集定員間近】・2027年1月出張登録会7か所）・イベント情報（熊谷市内の開催なし）を確認
// ・企業等会員一覧に「県民結婚相談埼玉」：恋たま「会員一覧」
// ・恋たま「イベント情報」1〜3ページに熊谷市内開催・熊谷市主催のイベントの掲載なし（2026-12-08 確認）
// ・2019〜2025年の婚姻件数・離婚件数・出生数（熊谷市・埼玉県）、2025年の婚姻件数・離婚件数（熊谷市・深谷市・鴻巣市・東松山市・本庄市・行田市・寄居町・滑川町・嵐山町・吉見町・さいたま市・埼玉県）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（11埼玉県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年CSV）。減少率・割合・県内順位は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（熊谷市・埼玉県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの熊谷市の店舗：/agency/ の1ページ（評点・口コミ数は掲載しない）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・熊谷市主催の婚活イベント、市独自の結婚相談窓口、民間結婚相談所の利用助成、補助金の予算残額は確認できず（本文に記載）

const CITY = "https://www.city.kumagaya.lg.jp";
const KEKKON = `${CITY}/kurashi/seikatsu/1001785`;
const KEKKON_URL = `${KEKKON}/index.html`;
const SHINSEIKATSU_URL = `${KEKKON}/1001788.html`;
const CITY_KOITAMA_URL = `${KEKKON}/1001789.html`;
const CITY_CAMPAIGN_URL = `${KEKKON}/1007802.html`;
const CITY_SHUCCHO_URL = `${KEKKON}/1009517.html`;
const KOITAMA_URL = "https://koitama.jp/";
const KOITAMA_TERM_URL = "https://koitama.jp/term/";
const KOITAMA_FAQ_URL = "https://koitama.jp/faq/";
const KOITAMA_FLOW_URL = "https://koitama.jp/flow/";
const KOITAMA_ACCESS_URL = "https://koitama.jp/access/";
const KOITAMA_MEMBER_URL = "https://koitama.jp/member/";
const KOITAMA_EVENT_URL = "https://koitama.jp/event/";
const KOITAMA_CAP_URL =
  "https://koitama.jp/topics/%e3%80%90%e5%8b%9f%e9%9b%86%e5%ae%9a%e5%93%a1%e9%96%93%e8%bf%91%e3%80%9120%e4%bb%a3%e9%99%90%e5%ae%9a%ef%bc%81%e5%88%a9%e7%94%a8%e7%99%bb%e9%8c%b2%e6%96%99%e7%84%a1%e6%96%99%e3%82%ad%e3%83%a3%e3%83%b3/";
const KOITAMA_DEC_URL =
  "https://koitama.jp/topics/2026%e5%b9%b41%e6%9c%88%e5%87%ba%e5%bc%b5%e7%99%bb%e9%8c%b2%e4%bc%9a%e3%82%92%e9%96%8b%e5%82%ac%e3%81%97%e3%81%be%e3%81%99/";
const KOITAMA_FEB_URL =
  "https://koitama.jp/topics/2027%e5%b9%b42%e6%9c%88%e5%87%ba%e5%bc%b5%e7%99%bb%e9%8c%b2%e4%bc%9a%e3%82%92%e9%96%8b%e5%82%ac%e3%81%97%e3%81%be%e3%81%99/";
const KOITAMA_JAN_URL =
  "https://koitama.jp/topics/2027%e5%b9%b41%e6%9c%88%e5%87%ba%e5%bc%b5%e7%99%bb%e9%8c%b2%e4%bc%9a%e3%82%92%e9%96%8b%e5%82%ac%e3%81%97%e3%81%be%e3%81%99/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503603";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981467";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 恋たま「センターへのアクセス」に掲載された3センター（2026-12-08 時点）
const centers = [
  { name: "恋たまさいたまサポートセンター", place: "さいたま市大宮区高鼻町2丁目1-1 Bibli 2F（JR大宮駅徒歩10分）", hours: "木 10:00〜17:00、土 10:30〜17:00" },
  { name: "恋たま本庄サポートセンター", place: "本庄市銀座1-1-1 はにぽんプラザ（JR本庄駅徒歩5分）", hours: "水・日 13:00〜17:00" },
  { name: "恋たま坂戸サポートセンター", place: "坂戸市芦山町1-2 坂戸市文化施設オルモ1階（東武東上線北坂戸駅徒歩1分）", hours: "土・日 10:00〜17:00（火・金に開所の場合あり）" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（11埼玉県）から転記（各年・件数）
const trend = [
  { year: 2019, kumagaya: 833, divorce: 289, birth: 1143, saitama: 33671 },
  { year: 2020, kumagaya: 726, divorce: 276, birth: 1117, saitama: 29260 },
  { year: 2021, kumagaya: 682, divorce: 255, birth: 1085, saitama: 28345 },
  { year: 2022, kumagaya: 684, divorce: 262, birth: 1004, saitama: 28823 },
  { year: 2023, kumagaya: 650, divorce: 267, birth: 909, saitama: 27531 },
  { year: 2024, kumagaya: 669, divorce: 223, birth: 954, saitama: 28250 },
  { year: 2025, kumagaya: 691, divorce: 229, birth: 872, saitama: 28316 },
];

// 同 2025年（熊谷市と近隣の市町・さいたま市・埼玉県）
const area2025 = [
  { area: "熊谷市", marriage: 691, divorce: 229 },
  { area: "深谷市", marriage: 438, divorce: 193 },
  { area: "鴻巣市", marriage: 361, divorce: 140 },
  { area: "東松山市", marriage: 289, divorce: 125 },
  { area: "本庄市", marriage: 225, divorce: 115 },
  { area: "行田市", marriage: 194, divorce: 116 },
  { area: "寄居町", marriage: 76, divorce: 39 },
  { area: "滑川町", marriage: 47, divorce: 35 },
  { area: "嵐山町", marriage: 40, divorce: 17 },
  { area: "吉見町", marriage: 36, divorce: 21 },
  { area: "さいたま市", marriage: 6407, divorce: 1755 },
  { area: "埼玉県", marriage: 28316, divorce: 10362 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", kM: "76.9%", kF: "64.4%", pM: "74.4%", pF: "64.0%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", kM: "52.2%", kF: "36.9%", pM: "49.1%", pF: "35.3%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", kM: "41.3%", kF: "23.6%", pM: "36.2%", pF: "23.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", kM: "33.2%", kF: "20.2%", pM: "31.3%", pF: "18.8%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", kM: "31.9%", kF: "17.5%", pM: "30.0%", pF: "17.4%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 熊谷市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [3625, 2558, 2270];
const unmarriedFemale = [2576, 1629, 1234];

// 当サイトDBに収録している、所在地が熊谷市の結婚相談所（2026-12-08 時点）
const dbAgencies = [{ name: "県民結婚相談埼玉", town: "中央", href: "/agency/県民結婚相談埼玉-f5f9/" }];

export const metadata: Metadata = {
  title: "熊谷市の婚活｜恋たまの登録料は熊谷市民11,000円・20代無料キャンペーンは定員間近、新婚補助は最大30万円",
  description:
    "熊谷市の婚活支援を公式情報で整理しています。県の「恋たま」は熊谷市在住の方の登録料が11,000円（通常16,000円）で、20代の登録料無料キャンペーン（2027年1月31日まで）は12月23日に定員間近と告知されています。新婚補助（最大30万円）と婚姻件数の推移もまとめています。",
  alternates: { canonical: "/knowledge/kumagaya/" },
};

const faqs = [
  {
    q: "熊谷市に公的な結婚相談所はありますか？",
    a: "熊谷市の公式サイトでは、埼玉県・市町村・民間企業等が一体となって運営する「SAITAMA出会いサポートセンター（恋たま）」を、市民向けの結婚支援として案内しています。恋たまの常設のセンターはさいたま市（大宮）・本庄市・坂戸市の3か所で、熊谷市内にはありません。ただし、入会に必要な本人確認の面談は、センターへの来所のほか、WEB面談や出張登録会でも受けられます。熊谷市立商工会館での出張登録会は2026年12月18日（金）で終了しており、2027年1月の開催地に熊谷市は含まれていません。熊谷市が独自に運営する結婚相談窓口は、公式サイトでは確認できませんでした（2026年12月8日時点）。",
  },
  {
    q: "熊谷市在住だと恋たまの登録料はいくらですか？",
    a: "恋たまの利用登録料（税込・2年間有効）は通常16,000円ですが、熊谷市の公式サイトでは、熊谷市在住の方は11,000円と案内されています。恋たまの「よくあるご質問」では、入会時の利用登録料のほかに月会費・紹介料・成婚料などはかからないと説明されています（センターが開く有料のイベントやセミナー、必要書類の発行手数料、お見合いやデートの飲食代は自己負担です）。また、20〜29歳（登録時点）の方を対象に、利用登録料を無料とするキャンペーンが2027年1月31日まで実施されています（予算の上限に達し次第終了）。恋たまは2026年12月23日のお知らせで、このキャンペーンが募集定員にまもなく達する見込みで、対象者は面談後に会員番号が発番された方から順に確定するため、面談日までに終了している場合があるとしています（2026年12月30日確認）。",
  },
  {
    q: "熊谷市主催の婚活イベントはありますか？",
    a: "2026年12月8日に当サイトが熊谷市の公式サイトの「結婚」カテゴリを確認したところ、掲載されていたのは恋たまの案内（3ページ）と結婚新生活支援事業の4ページで、市が主催する婚活イベントの案内は確認できませんでした。恋たまの「イベント情報」に同日時点で掲載されていた催しにも、熊谷市内で開かれるものや熊谷市が主催するものはありませんでした。イベントの予定は年度によって変わる可能性があるため、熊谷市 総合政策部 企画課（048-524-1115）や恋たまの公式サイトで最新の情報をご確認ください。",
  },
  {
    q: "熊谷市の結婚新生活支援補助金はいくらもらえますか？",
    a: "1世帯あたり30万円が上限です（すでに支払った金額に応じて決まります）。2026年1月1日から2027年3月31日までに婚姻届を提出・受理され、婚姻届の提出日に夫婦ともに39歳以下であること、令和7年分の夫婦の所得が500万円未満（貸与型奨学金の返済額は控除）であること、夫婦ともに2年以上続けて住む意思をもって市内に住み住民登録をしていること、市が定める対象講座を夫婦ともに受講していることなどが条件です。申請期間は2026年6月1日から2027年3月31日までで、書類がそろった方から先着で受け付け、予算額に達した時点で終了します。",
  },
  {
    q: "熊谷市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、熊谷市の婚姻件数は2019年の833件から2025年は691件となり、6年間で約17.0%減少しました（当サイト算出）。同じ期間の埼玉県全体の減少率は約15.9%です。一方、2023年の650件を底に、2024年は669件、2025年は691件と2年続けて増えました。2025年の691件は、さいたま市を含む県内の市の中で11番目の件数です（当サイト算出）。",
  },
  {
    q: "熊谷市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査によると、熊谷市の25〜39歳の未婚者は男性8,453人、女性5,439人で、男性が女性の約1.6倍です（当サイト算出）。配偶関係「不詳」を除いて算出した男性の未婚率は、25〜49歳のすべての年代で埼玉県・全国を上回っており、たとえば35〜39歳は41.3%（埼玉県36.2%・全国34.5%）でした。女性の未婚率は、埼玉県・全国とおおむね同じ水準です。",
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
  headline: "熊谷市で婚活をする方へ：恋たま（SAITAMA出会いサポートセンター）の市民割引と出張登録会、結婚新生活支援補助金、婚姻件数と未婚率",
  description:
    "熊谷市が案内しているSAITAMA出会いサポートセンター（恋たま）の熊谷市民向け登録料と20代無料キャンペーン、熊谷市立商工会館での出張登録会、熊谷市結婚新生活支援補助金、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-08",
  dateModified: "2027-01-01",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kumagaya/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "熊谷市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/kumagaya/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeKumagaya() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const kumagayaDrop = pct(first.kumagaya, last.kumagaya);
  const saitamaDrop = pct(first.saitama, last.saitama);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "熊谷市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          熊谷市で婚活をする方へ：恋たま（SAITAMA出会いサポートセンター）の市民割引と出張登録会、結婚新生活支援補助金、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2027年1月1日（恋たまの2027年2月の出張登録会の日程を追加）。前回更新: 2026年12月30日（タイトルを、終了した12月18日の出張登録会から、恋たまの20代限定無料キャンペーンが定員間近となったこと〈12月23日の恋たまのお知らせ〉に合わせて更新。熊谷市の「結婚」カテゴリ・恋たまのお知らせ・2027年1月の出張登録会・イベント情報を同日に確認し、熊谷市での次回の出張登録会と市主催の婚活イベントは掲載されていませんでした）。2026年12月29日（12月18日の出張登録会の終了を反映。熊谷市公式サイトの案内を同日に確認）。前回更新: 2026年12月8日（熊谷市の「結婚」カテゴリの各ページ、恋たまの入会条件・よくあるご質問・ご利用の流れ・センターへのアクセス・お知らせ・イベント情報は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />熊谷市の結婚支援は、県の「恋たま」の市民割引と、新婚世帯への最大30万円の補助が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>熊谷市は、埼玉県の公的な結婚支援センター<strong>「SAITAMA出会いサポートセンター（恋たま）」</strong>を案内しています。利用登録料（2年間有効）は通常16,000円のところ、<strong>熊谷市在住の方は11,000円</strong>です。月会費・紹介料・成婚料はかかりません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>恋たまの常設センターは大宮・本庄・坂戸の3か所ですが、<strong>2026年12月18日（金）の熊谷市立商工会館での出張登録会は終了</strong>しました。面談はセンターへの来所かWEBで受けられます。20〜29歳の方は<strong>2027年1月31日まで登録料が無料</strong>のキャンペーンの対象です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>新婚世帯には<strong>熊谷市結婚新生活支援補助金（上限30万円・夫婦ともに39歳以下）</strong>があります。令和8年度の申請期間は2027年3月31日までで、予算額に達した時点で受付を終了します。市主催の婚活イベントは、公式サイトでは確認できませんでした（2026年12月8日時点）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>熊谷市の婚姻件数は2019年の<strong>{first.kumagaya}件から2025年は{last.kumagaya}件</strong>（約{kumagayaDrop}%減）で、県全体（約{saitamaDrop}%減）より減り方がやや大きくなっています。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">熊谷市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              熊谷市では、総合政策部 企画課が恋たまの案内と結婚新生活支援事業を担当しています。市の公式サイトの「結婚」カテゴリと、恋たまの公式サイトを当サイトで2026年12月8日に確認し、熊谷市在住の方が利用できる主な支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用・補助額</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CITY_KOITAMA_URL} {...ext}>SAITAMA出会いサポートセンター（恋たま）</a><br />埼玉県・市町村・民間企業等</td><td className={td}>AIによる自動マッチングとスマートフォンでのお相手検索・お見合い申込み、センターの相談員によるサポート</td><td className={td}>利用登録料 熊谷市在住11,000円（通常16,000円）・2年間有効。成婚料なし</td><td className={td}>20歳以上の独身で、埼玉県内に在住・在勤または近い将来埼玉県へ移住を考えている方。電話回線のあるスマートフォンが必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CITY_CAMPAIGN_URL} {...ext}>恋たま 20代限定 利用登録料無料キャンペーン</a><br />SAITAMA出会いサポートセンター運営協議会</td><td className={td}>成婚700組（1,400人）突破の記念キャンペーン</td><td className={td}>利用登録料 無料（2年間有効）</td><td className={td}>登録時点で20〜29歳の独身の方。登録期間は2027年1月31日まで（予算上限で終了）・登録人数700人（予定）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CITY_SHUCCHO_URL} {...ext}>恋たま 出張登録会（熊谷市）</a><br />SAITAMA出会いサポートセンター</td><td className={td}>恋たまへの登録に必要な面談（本人確認）を熊谷市内で受けられる</td><td className={td}>記載なし（利用登録料は上記のとおり）</td><td className={td}>2026年12月18日の回は終了。次回の熊谷市での開催は掲載なし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHINSEIKATSU_URL} {...ext}>熊谷市結婚新生活支援補助金</a><br />熊谷市</td><td className={td}>新婚世帯の住居費（取得費・賃借費・リフォーム工事費）と引っ越し費用を補助</td><td className={td}>1世帯あたり上限30万円</td><td className={td}>夫婦ともに39歳以下、令和7年分の夫婦の所得500万円未満、2年以上の居住の意思、対象講座の受講など</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2026年12月8日時点で、熊谷市の公式サイトの「結婚」カテゴリに掲載されているのは、恋たまに関する3ページ（センターの案内・20代限定無料キャンペーン・出張登録会）と、結婚新生活支援事業の1ページです。市が主催する婚活イベント、市独自の結婚相談窓口、民間の結婚相談所の入会費用を助成する制度は、公式サイトでは確認できませんでした（2026年12月8日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KEKKON_URL} {...ext}>熊谷市「結婚」</a>・<a href={CITY_KOITAMA_URL} {...ext}>「SAITAMA出会いサポートセンター『恋たま』」（2026年10月13日更新）</a>・<a href={CITY_CAMPAIGN_URL} {...ext}>「SAITAMA出会いサポートセンター（恋たま）『20代限定！利用登録料無料キャンペーン』のお知らせ」（2026年10月21日更新）</a>・<a href={CITY_SHUCCHO_URL} {...ext}>「SAITAMA出会いサポートセンター（恋たま）出張登録会を開催します」（2026年12月4日更新）</a>・<a href={SHINSEIKATSU_URL} {...ext}>「【令和8年6月から受付開始】熊谷市結婚新生活支援事業」（2026年10月23日更新）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">SAITAMA出会いサポートセンター「恋たま」の費用と入会の流れ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              恋たまは、平成30年（2018年）10月に開設された埼玉県の公的な結婚支援センターです。恋たまのトップページでは、開設からの実績を成婚退会771組、お見合い47,791組、交際18,294組と公表しています。利用登録料は、一般の方が16,000円、住んでいる市町村や勤務先の企業等が恋たまの会員である方が11,000円（いずれも2年間・税込）で、熊谷市の公式サイトでは熊谷市在住の方は11,000円と案内されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>利用登録料（2年間・税込）</td><td className={td}>熊谷市在住の方 11,000円（通常16,000円）。2年間は会員番号を発行した月から数える</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>その他の費用</td><td className={td}>月会費・紹介料・成婚料はかからない。センターが開く有料のイベント・セミナー、必要書類の発行手数料、お見合いやデートの飲食代は自己負担</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会条件</td><td className={td}>結婚を希望し自ら婚活する意思のある20歳以上の独身の方で、埼玉県内に在住・在勤または近い将来埼玉県への移住を考えている方。電話回線のあるスマートフォンを持っていること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会の流れ</td><td className={td}>WEBで仮登録・面談予約 → 面談（本人確認。WEB・センター来所・出張登録会から選択、いずれも予約制） → マイページでプロフィール登録・書類のアップロード・利用登録料の支払いで本登録</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>必要書類</td><td className={td}>面談時に写真付きの身分証明書（原本）。本登録時に、本籍地の市町村が発行する独身証明書（発行から3か月以内）と、所得証明書・確定申告書の控え・源泉徴収票のいずれか1つ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お相手探し</td><td className={td}>AIによる自動マッチング（希望条件・価値観診断・過去の交際や成婚事例から紹介）と、スマートフォンでの検索・お見合い申込み</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              恋たまの常設のセンターは次の3か所です。熊谷市から近いのは本庄サポートセンターですが、開所日は水曜・日曜の午後に限られます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>センター</th><th className={th}>所在地</th><th className={th}>営業時間</th></tr></thead>
                <tbody>
                  {centers.map((c) => (
                    <tr key={c.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{c.name}</td><td className={td}>{c.place}</td><td className={td}>{c.hours}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOITAMA_URL} {...ext}>恋たま トップページ</a>・<a href={KOITAMA_TERM_URL} {...ext}>「入会金・条件」</a>・<a href={KOITAMA_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={KOITAMA_FLOW_URL} {...ext}>「ご利用の流れ」</a>・<a href={KOITAMA_ACCESS_URL} {...ext}>「センターへのアクセス」</a>・<a href={CITY_KOITAMA_URL} {...ext}>熊谷市「SAITAMA出会いサポートセンター『恋たま』」（2026年10月13日更新）</a>（いずれも2026年12月8日確認）。熊谷市のページに掲載されている実績（令和7年3月末時点で会員22,536人・成婚退会577組）は、恋たまのトップページの数値より前の時点のものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">熊谷市での出張登録会（終了）と20代限定の登録料無料キャンペーン</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>熊谷市での出張登録会</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2026年12月18日（金）10時〜16時（12時〜13時を除く）・終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>熊谷市立商工会館 2階1号室</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>内容</td><td className={td}>恋たまへの登録手続きに必要な面談（本人確認）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み</td><td className={td}>2026年12月15日（火）に締切（終了）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>SAITAMA出会いサポートセンター（info@koitama.jp）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              恋たまのお知らせによると、2026年12月の出張登録会は桶川市役所（5日）、羽生市役所（8日）、八潮メセナ・アネックス（12日）、深谷市役所（13日）、熊谷市立商工会館（18日）の5か所です。2027年1月の出張登録会は川島町・三郷市・志木市・上里町・川越市・所沢市・富士見市の7か所で、熊谷市は含まれていません。熊谷市内の回は終了しているため、面談はセンターへの来所、WEB面談、近隣市町の出張登録会のいずれかで受けることになります。
            </p>
            <p>
              また、恋たまでは成婚700組（1,400人）の突破を記念して、20代限定の利用登録料無料キャンペーンを実施しています。対象は登録時点で20〜29歳の独身の方で、登録期間は2026年4月24日から2027年1月31日まで、登録人数は700人（予定）です。予算の上限に達し次第終了となるため、利用を検討している方は早めに恋たまの公式サイトで受付状況をご確認ください。恋たまは2026年12月23日のお知らせで、募集定員にまもなく達する見込みと告知しています。対象者は面談後に会員番号が発番・送付された方から順に確定するため、面談の予約状況によっては面談日までにキャンペーンが終了している場合があります（<a href={KOITAMA_CAP_URL} {...ext}>恋たま「【募集定員間近】20代限定！利用登録料無料キャンペーン」（2026年12月23日）</a>・2027年1月1日時点で受付終了の告知なし）。2027年1月の出張登録会の日程は、1月5日 川島町役場、1月15日 三郷中央におどりプラザ、1月19日 志木市役所、1月20日 上里町役場、1月22日 川越市役所、1月24日 所沢市男女共同参画推進センターふらっと、1月29日 富士見市役所です（2026年12月30日確認）。2月は、2月6日 秩父市歴史文化伝承館、2月7日 春日部市役所、2月9日 美里町役場、2月14日 ときがわ町 玉川公民館、2月16日 松伏町役場、2月27日 上尾市役所の6か所で、熊谷市での開催はありません（<a href={KOITAMA_FEB_URL} {...ext}>恋たま「2027年2月出張登録会を開催します」（2027年1月1日）</a>・同日確認）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SHUCCHO_URL} {...ext}>熊谷市「SAITAMA出会いサポートセンター（恋たま）出張登録会を開催します」（2026年12月4日更新）</a>・<a href={CITY_CAMPAIGN_URL} {...ext}>「SAITAMA出会いサポートセンター（恋たま）『20代限定！利用登録料無料キャンペーン』のお知らせ」（2026年10月21日更新）</a>・<a href={KOITAMA_DEC_URL} {...ext}>恋たま「2026年12月出張登録会を開催します」（2026年10月30日）</a>・<a href={KOITAMA_JAN_URL} {...ext}>「2027年1月出張登録会を開催します」（2026年12月1日）</a>（いずれも2026年12月8日確認）。キャンペーンの残り枠は、同日時点で公式サイトでは確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">熊谷市結婚新生活支援補助金（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（令和8年度に新規で申請する場合）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象世帯（主な要件）</td><td className={td}>2026年1月1日〜2027年3月31日に婚姻届を提出・受理／婚姻届の提出日に夫婦ともに39歳以下／申請日に夫婦ともに2年以上継続して住む意思をもって市内に居住し住民登録／令和7年分の夫婦の所得が500万円未満（貸与型奨学金の返済額は控除）／夫婦ともに市税（国民健康保険税を含む）の滞納がない／生活保護の住宅扶助を受けていない／熊谷市住宅リフォーム資金補助金を受けていない、など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象講座（原則として夫婦ともに）</td><td className={td}>ライフデザイン支援講座、プレコンセプションケアに関する講座、共家事・共育て講座（夫（主夫の場合は妻）のみの受講で可）、医療機関への妊娠・出産に関する相談のいずれか（動画の視聴なども可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象費用</td><td className={td}>2026年4月1日〜2027年3月31日に支払った（ローンは返済した）、婚姻に伴う住宅取得費用、住宅リフォーム費用、住宅賃借費用（賃料・敷金・礼金・共益費・仲介手数料）、引っ越し業者・運送業者に支払った引っ越し費用。夫婦の双方または一方が住民票の住所としている住宅に限る</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助の上限</td><td className={td}>1世帯あたり30万円（すでに支払った金額に応じて決定）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間・申請先</td><td className={td}>2026年6月1日〜2027年3月31日。書類がすべてそろった方から先着で受け付け、予算額に達した時点で終了。1年度につき1回限り。総合政策部 企画課（048-524-1115）へ提出</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              熊谷市の補助上限は年齢による区分がなく、夫婦ともに39歳以下であれば一律で30万円です。市のページでは、申請したものの補助上限額に満たなかった場合や、受付終了などで申請できなかった場合に、翌年度（令和9年度）に継続して申請できる予定はないと案内されています。なお、令和7年度に資格認定された世帯と補助上限額に達しなかった世帯は、要件を満たしていれば令和8年度に限り再度申請できます（上限は30万円から令和7年度の交付決定額を差し引いた額など）。
            </p>
            <p>
              令和8年度の予算の残りは、2026年12月8日時点で公式サイトでは確認できませんでした。婚姻届の提出や住居の契約を予定している方は、申請前に企画課へ受付状況を確認するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>熊谷市「【令和8年6月から受付開始】熊谷市結婚新生活支援事業」（2026年10月23日更新）</a>（2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">熊谷市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、熊谷市の婚姻件数・離婚件数・出生数と、埼玉県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>熊谷市 婚姻件数</th><th className={th}>熊谷市 離婚件数</th><th className={th}>熊谷市 出生数</th><th className={th}>埼玉県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.kumagaya}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.saitama.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              熊谷市の婚姻件数は6年間で{first.kumagaya - last.kumagaya}件、約{kumagayaDrop}%減少し、埼玉県全体の減少率（約{saitamaDrop}%）をやや上回りました（当サイト算出）。一方、2023年の650件から2024年は669件、2025年は691件と2年続けて増えています。2025年の{last.kumagaya}件は、1か月あたり約{(last.kumagaya / 12).toFixed(0)}件に相当します。出生数は2019年の1,143人から2025年は872人に減少しました。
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
              2025年の熊谷市の婚姻件数は埼玉県全体の約{((last.kumagaya / last.saitama) * 100).toFixed(1)}%で、さいたま市を含む県内の市の中では11番目の件数です（当サイト算出）。近隣の深谷市（438件）・鴻巣市（361件）・東松山市（289件）・行田市（194件）と比べると、熊谷市の件数が最も多くなっています。婚姻件数は年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（11埼玉県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月8日確認）。減少率・割合・県内の順位・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">熊谷市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>熊谷市 男性</th><th className={th}>熊谷市 女性</th><th className={th}>埼玉県 男性</th><th className={th}>埼玉県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.kM}</td><td className={td}>{c.kF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。熊谷市の男性の未婚率は、25〜49歳のすべての年代で埼玉県・全国を上回っており、35〜39歳では41.3%（埼玉県36.2%・全国34.5%）でした。女性の未婚率は、30〜34歳が36.9%（埼玉県35.3%・全国35.2%）など、埼玉県・全国とおおむね同じ水準です。
            </p>
            <p>
              未婚者の人数で見ると、熊谷市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。国勢調査は常住地による集計のため、通勤・通学先を含めた出会いの範囲とは一致しません。恋たまは埼玉県内に在住・在勤の方が登録できる県単位の仕組みのため、市内だけでなく県内全体の会員からお相手を探せる点が特徴です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月8日確認）。未婚率と人数の合計・倍率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>恋たま（熊谷市在住の方）</td><td className={td}>利用登録料11,000円（2年間）。月会費・紹介料・成婚料なし</td><td className={td}>AIによる自動マッチング・スマートフォンでの検索とお見合い申込み</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>恋たま（20〜29歳・キャンペーン期間中）</td><td className={td}>利用登録料 無料（2年間）。登録は2027年1月31日まで・予算上限で終了</td><td className={td}>同上</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、熊谷市在住の方の割引がある恋たまが選択肢になります。恋たまの利用登録料11,000円を1年あたりに換算すると5,500円です（当サイト算出）。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所が選択肢です。2026年12月8日時点で、熊谷市には民間の結婚相談所の入会費用を助成する制度は確認できなかったため、民間を利用する場合の費用は全額自己負担となる前提で比較するのが目安です。
            </p>
            <p>
              当サイトのデータベースに掲載している、所在地が熊谷市の結婚相談所は次の{dbAgencies.length}か所です。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {dbAgencies.map((a) => (
                <li key={a.href}><Link href={a.href} className="underline">{a.name}</Link><span className="text-[#2C2C2C]/55">（熊谷市{a.town}）</span></li>
              ))}
            </ul>
            <p>
              なお、恋たまの「会員一覧」では、同名の事業者が登録料の割引対象となる企業等会員として掲載されています（2026年12月8日確認）。埼玉県内のほかの結婚相談所は<Link href="/area/saitama/" className="underline">埼玉の結婚相談所</Link>で探すことができます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。恋たまの費用は、<a href={KOITAMA_TERM_URL} {...ext}>恋たま「入会金・条件」</a>・<a href={KOITAMA_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={KOITAMA_MEMBER_URL} {...ext}>「会員一覧」</a>と熊谷市の公式サイトで2026年12月8日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/odawara/" className={pill}>小田原市の婚活支援</Link>
            <Link href="/knowledge/kushiro/" className={pill}>釧路市の婚活支援</Link>
            <Link href="/knowledge/nagaoka/" className={pill}>長岡市の婚活支援</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援（恋たま・TOKYO縁結びなど）</Link>
            <Link href="/area/saitama/" className={pill}>埼玉の結婚相談所</Link>
            <Link href="/knowledge/gunma/" className={pill}>群馬県の結婚支援</Link>
            <Link href="/knowledge/maebashi/" className={pill}>前橋市の婚活支援</Link>
            <Link href="/knowledge/takasaki/" className={pill}>高崎市の婚活支援</Link>
            <Link href="/knowledge/tochigi/" className={pill}>栃木県の結婚支援</Link>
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

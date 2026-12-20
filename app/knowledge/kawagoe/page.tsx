import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-08 確認）。
// ・川越市の結婚相談は令和8年3月末日で終了（登録者数の減少・固定化等が理由）・市は恋たまの市町村会員、担当 市民部 広聴課 市民相談担当 049-224-5022：川越市「結婚相談」（2026年4月3日更新）
// ・恋たまの概要（埼玉県の公的な結婚支援センター・入会条件・利用登録料16,000円（2年間）・令和8年4月1日から川越市在住の方は11,000円（川越市が運営協議会の自治体会員となったため）・登録の手順・必要書類）、担当 こども未来部 こども政策課 049-224-6278：川越市「SAITAMA出会いサポートセンター（恋たま）について」（2026年12月2日更新）
// ・20代限定利用登録料無料キャンペーン（20〜29歳（登録時点）・登録期間 令和9年1月31日まで・予算上限で終了・活動開始は令和8年7月1日以降・登録人数700人（予定）・無料（2年間有効）・通常16,000円/川越市在住11,000円）：川越市「【恋たま】『20代限定！利用登録料無料キャンペーン』のお知らせ」（2026年4月30日更新）
// ・恋たま出張登録会（令和9年1月22日（金）午前10時〜午後4時（正午〜午後1時を除く）・川越市役所 本庁舎3階 相談室B・申込みは令和8年12月1日から・入会申込のうえ面談予約・定員に達し次第締切）：川越市「SAITAMA出会いサポートセンター（恋たま）出張登録会を開催します」（2026年12月2日更新）
// ・川越市「日常生活の悩み事」（市民相談）一覧の恋たま関連は「SAITAMA出会いサポートセンター（恋たま）」フォルダの3ページ（出張登録会・20代キャンペーン・恋たまについて）と「結婚相談」の1ページ（2026-12-08 確認）
// ・令和8年度地域少子化対策重点推進交付金活用事業の一覧（2026年6月16日掲載）に、結婚新生活支援事業等を行う17市町が掲載され、川越市の掲載事業は「子育て体験学習事業」のみ。同ページに「下記以外の市町村でも、事業を行っている場合があります」との注記：埼玉県「令和8年度地域少子化対策重点推進交付金活用事業」
// ・川越市の同交付金の個別事業（子育て体験学習事業・市内中学校（22校のうち希望校）で乳児と保護者との交流、妊婦疑似体験、誕生学講座・実施期間 令和8年4月1日〜令和9年3月31日）：埼玉県掲載の川越市 実施計画書（PDF）
// ・川越市「子育て（手当・助成）」一覧（児童手当・子育てファミリー応援給付金など9ページ）と「住宅」一覧に結婚新生活支援の掲載なし（2026-12-08 確認）
// ・恋たまの実績（2018年10月開設から成婚退会771組・お見合い47,791組・交際18,294組）・利用登録料（2年間・税込）一般16,000円/市町村や勤務先企業等が会員の場合11,000円・入会条件：恋たま トップページ・「入会金・条件」
// ・月会費・紹介料・成婚料はかからない・有料イベント等は別途・2年間は会員番号発行月から：恋たま「よくあるご質問」
// ・仮登録→面談（WEB・センター来所・出張登録会から選択・予約制）→本登録、必要書類：恋たま「ご利用の流れ」
// ・3センターの所在地・最寄り駅・営業時間：恋たま「センターへのアクセス」
// ・2027年1月の出張登録会（1/5川島町役場・1/15三郷中央におどりプラザ・1/19志木市役所・1/20上里町役場・1/22川越市役所・1/24所沢市男女共同参画推進センターふらっと・1/29富士見市役所）：恋たま お知らせ（2026年12月1日）
// ・企業等会員一覧に「結婚相談所アクト」：恋たま「会員一覧」
// ・恋たま「イベント情報」1〜3ページに川越市内開催・川越市主催のイベントの掲載なし（2026-12-08 確認）
// ・2019〜2025年の婚姻件数・離婚件数・出生数（川越市・埼玉県）、2025年の婚姻件数・離婚件数（川越市・所沢市・上尾市・富士見市・ふじみ野市・狭山市・坂戸市・鶴ヶ島市・日高市・三芳町・川島町・さいたま市・埼玉県）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（11埼玉県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年CSV）。減少率・割合・県内順位は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（川越市・埼玉県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの川越市の店舗：/agency/ の4ページ（評点・口コミ数は掲載しない）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・川越市主催の婚活イベント、市独自の結婚新生活支援補助金、民間結婚相談所の利用助成は確認できず（本文に記載）

const CITY = "https://www.city.kawagoe.saitama.jp";
const SODAN = `${CITY}/kurashi/sodan/1002247`;
const SODAN_URL = `${SODAN}/index.html`;
const KEKKON_SODAN_URL = `${SODAN}/1002263.html`;
const KOITAMA_DIR = `${SODAN}/1023684`;
const CITY_KOITAMA_URL = `${KOITAMA_DIR}/koitama.html`;
const CITY_CAMPAIGN_URL = `${KOITAMA_DIR}/1021444.html`;
const CITY_SHUCCHO_URL = `${KOITAMA_DIR}/1023602.html`;
const PREF_KOUFUKIN_URL = "https://www.pref.saitama.lg.jp/a0607/kekkon/r8koufukin.html";
const PLAN_PDF = "https://www.pref.saitama.lg.jp/documents/283516/02kawagoesir8.pdf";
const KOITAMA_URL = "https://koitama.jp/";
const KOITAMA_TERM_URL = "https://koitama.jp/term/";
const KOITAMA_FAQ_URL = "https://koitama.jp/faq/";
const KOITAMA_FLOW_URL = "https://koitama.jp/flow/";
const KOITAMA_ACCESS_URL = "https://koitama.jp/access/";
const KOITAMA_MEMBER_URL = "https://koitama.jp/member/";
const KOITAMA_EVENT_URL = "https://koitama.jp/event/";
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

// 恋たまのお知らせ「2027年1月出張登録会を開催します」（2026年12月1日）
const janSessions = [
  { date: "1月5日（火）", place: "川島町役場" },
  { date: "1月15日（金）", place: "三郷中央におどりプラザ" },
  { date: "1月19日（火）", place: "志木市役所" },
  { date: "1月20日（水）", place: "上里町役場" },
  { date: "1月22日（金）", place: "川越市役所" },
  { date: "1月24日（日）", place: "所沢市男女共同参画推進センターふらっと" },
  { date: "1月29日（金）", place: "富士見市役所" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（11埼玉県）から転記（各年・件数）
const trend = [
  { year: 2019, kawagoe: 1682, divorce: 594, birth: 2337, saitama: 33671 },
  { year: 2020, kawagoe: 1369, divorce: 470, birth: 2314, saitama: 29260 },
  { year: 2021, kawagoe: 1317, divorce: 522, birth: 2130, saitama: 28345 },
  { year: 2022, kawagoe: 1343, divorce: 508, birth: 2066, saitama: 28823 },
  { year: 2023, kawagoe: 1310, divorce: 495, birth: 2005, saitama: 27531 },
  { year: 2024, kawagoe: 1340, divorce: 503, birth: 1818, saitama: 28250 },
  { year: 2025, kawagoe: 1347, divorce: 520, birth: 1791, saitama: 28316 },
];

// 同 2025年（川越市と近隣の市町・さいたま市・埼玉県）
const area2025 = [
  { area: "川越市", marriage: 1347, divorce: 520 },
  { area: "所沢市", marriage: 1267, divorce: 495 },
  { area: "上尾市", marriage: 785, divorce: 347 },
  { area: "富士見市", marriage: 492, divorce: 145 },
  { area: "狭山市", marriage: 452, divorce: 202 },
  { area: "ふじみ野市", marriage: 384, divorce: 138 },
  { area: "坂戸市", marriage: 286, divorce: 142 },
  { area: "鶴ヶ島市", marriage: 227, divorce: 94 },
  { area: "日高市", marriage: 124, divorce: 77 },
  { area: "三芳町", marriage: 77, divorce: 46 },
  { area: "川島町", marriage: 43, divorce: 26 },
  { area: "さいたま市", marriage: 6407, divorce: 1755 },
  { area: "埼玉県", marriage: 28316, divorce: 10362 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", kM: "76.1%", kF: "65.4%", pM: "74.4%", pF: "64.0%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", kM: "51.2%", kF: "36.4%", pM: "49.1%", pF: "35.3%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", kM: "37.2%", kF: "24.0%", pM: "36.2%", pF: "23.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", kM: "33.0%", kF: "20.2%", pM: "31.3%", pF: "18.8%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", kM: "31.6%", kF: "18.0%", pM: "30.0%", pF: "17.4%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 川越市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [5401, 3975, 3326];
const unmarriedFemale = [4532, 2675, 2049];

// 当サイトDBに収録している、所在地が川越市の結婚相談所（2026-12-08 時点）
const dbAgencies = [
  { name: "結婚相談所ムスベル 川越店", town: "脇田町", href: "/agency/結婚相談所ムスベル-川越店-34aa/" },
  { name: "結婚相談所アクト", town: "小中居", href: "/agency/結婚相談所アクト-9427/" },
  { name: "マリッジコンシェルジュ Sweet Color", town: "砂", href: "/agency/マリッジコンシェルジュ-Sweet-Color-f5b2/" },
  { name: "結婚相談所 BestWishes - ベスト・ウィッシーズ", town: "仲町", href: "/agency/結婚相談所-BestWishes-ベスト-ウィッシーズ-bd90/" },
];

export const metadata: Metadata = {
  title: "川越市の婚活｜恋たまの登録料は川越市民11,000円・2027年1月22日に市役所で出張登録会、市の結婚相談は2026年3月に終了",
  description:
    "川越市の婚活支援を整理しています。県の「恋たま」は2026年4月から川越市在住の方の登録料が11,000円（通常16,000円）となり、2027年1月22日に川越市役所で出張登録会があります。市の結婚相談の終了、婚姻件数の推移（2019年1,682件→2025年1,347件）もまとめています。",
  alternates: { canonical: "/knowledge/kawagoe/" },
};

const faqs = [
  {
    q: "川越市に公的な結婚相談の窓口はありますか？",
    a: "川越市が市民相談の一つとして行っていた結婚相談は、2026年3月31日で終了しました。市の公式サイトでは、終了の理由として、結婚に対する価値観の多様化や、埼玉県の公的な結婚支援センター「SAITAMA出会いサポートセンター（恋たま）」の開始、民間事業者の結婚支援サービスの充実などにより、登録者数の減少・固定化が続いたことを挙げています。現在、川越市は恋たまの市町村会員となっており、市民に恋たまの利用を案内しています。恋たまの常設のセンターはさいたま市（大宮）・本庄市・坂戸市の3か所で、川越市内にはありませんが、2027年1月22日（金）に川越市役所で出張登録会が開かれます。",
  },
  {
    q: "川越市在住だと恋たまの登録料はいくらですか？",
    a: "恋たまの利用登録料（税込・2年間有効）は通常16,000円ですが、川越市が恋たまの運営協議会の自治体会員となったため、2026年4月1日から川越市在住の方は11,000円です。恋たまの「よくあるご質問」では、入会時の利用登録料のほかに月会費・紹介料・成婚料などはかからないと説明されています（センターが開く有料のイベントやセミナー、必要書類の発行手数料、お見合いやデートの飲食代は自己負担です）。また、20〜29歳（登録時点）の方を対象に、利用登録料を無料とするキャンペーンが2027年1月31日まで実施されています（予算の上限に達し次第終了）。",
  },
  {
    q: "川越市主催の婚活イベントはありますか？",
    a: "2026年12月8日に当サイトが川越市の公式サイトの市民相談の一覧を確認したところ、結婚に関する掲載は恋たまの案内（3ページ）と、終了した結婚相談のお知らせ（1ページ）で、市が主催する婚活イベントの案内は確認できませんでした。恋たまの「イベント情報」に同日時点で掲載されていた催しにも、川越市内で開かれるものや川越市が主催するものはありませんでした。予定は年度によって変わる可能性があるため、川越市 こども未来部 こども政策課（049-224-6278）や恋たまの公式サイトで最新の情報をご確認ください。",
  },
  {
    q: "川越市に結婚新生活支援補助金はありますか？",
    a: "2026年12月8日時点で、川越市の結婚新生活支援補助金（新婚世帯の住居費や引っ越し費用の補助）は、公式サイトでは確認できませんでした。埼玉県が公表している「令和8年度地域少子化対策重点推進交付金活用事業」の一覧（2026年6月16日掲載）には、結婚新生活支援事業などを行う17市町が掲載されていますが、川越市の掲載事業は中学生向けの子育て体験学習事業で、結婚新生活支援事業は含まれていません。ただし、県の一覧には「下記以外の市町村でも、事業を行っている場合があります」と注記されているため、婚姻や転居を予定している方は川越市 こども政策課に確認するのが確実です。",
  },
  {
    q: "川越市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、川越市の婚姻件数は2019年の1,682件から2025年は1,347件となり、6年間で約19.9%減少しました（当サイト算出）。同じ期間の埼玉県全体の減少率は約15.9%です。2020年に1,369件へ大きく減ったあとは、1,310件〜1,347件の範囲で推移しており、2023年の1,310件から2024年は1,340件、2025年は1,347件と2年続けて増えました。2025年の1,347件は、さいたま市を含む県内の市の中で4番目の件数です（当サイト算出）。",
  },
  {
    q: "川越市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査によると、川越市の25〜39歳の未婚者は男性12,702人、女性9,256人で、男性が女性の約1.4倍です（当サイト算出）。配偶関係「不詳」を除いて算出した未婚率は、男女とも25〜49歳のすべての年代で埼玉県・全国を上回っており、たとえば男性の30〜34歳は51.2%（埼玉県49.1%・全国47.4%）、女性の25〜29歳は65.4%（埼玉県64.0%・全国62.4%）でした。",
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
  headline: "川越市で婚活をする方へ：恋たま（SAITAMA出会いサポートセンター）の市民割引と出張登録会、市の結婚相談の終了、婚姻件数と未婚率",
  description:
    "川越市が案内しているSAITAMA出会いサポートセンター（恋たま）の川越市民向け登録料と20代無料キャンペーン、川越市役所での出張登録会、2026年3月に終了した市の結婚相談、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kawagoe/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "川越市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/kawagoe/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeKawagoe() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const kawagoeDrop = pct(first.kawagoe, last.kawagoe);
  const saitamaDrop = pct(first.saitama, last.saitama);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "川越市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          川越市で婚活をする方へ：恋たま（SAITAMA出会いサポートセンター）の市民割引と出張登録会、市の結婚相談の終了、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月8日（川越市の市民相談の一覧と恋たま関連の各ページ、埼玉県の交付金活用事業の一覧、恋たまの入会条件・よくあるご質問・ご利用の流れ・センターへのアクセス・お知らせ・イベント情報は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />川越市の結婚支援は、2026年4月から県の「恋たま」の市民割引に一本化されています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>川越市が行っていた<strong>結婚相談は2026年3月31日で終了</strong>しました。市は現在、埼玉県の公的な結婚支援センター<strong>「SAITAMA出会いサポートセンター（恋たま）」</strong>の市町村会員として、恋たまの利用を案内しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>恋たまの利用登録料（2年間有効）は通常16,000円のところ、<strong>2026年4月1日から川越市在住の方は11,000円</strong>です。月会費・紹介料・成婚料はかかりません。20〜29歳の方は<strong>2027年1月31日まで登録料が無料</strong>のキャンペーンの対象です（予算上限で終了）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>恋たまの常設センターは大宮・本庄・坂戸の3か所ですが、<strong>2027年1月22日（金）に川越市役所 本庁舎で出張登録会</strong>が開かれます（申込みは2026年12月1日から・定員に達し次第締切）。市独自の結婚新生活支援補助金と市主催の婚活イベントは、公式サイトでは確認できませんでした（2026年12月8日時点）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>川越市の婚姻件数は2019年の<strong>{first.kawagoe.toLocaleString("ja-JP")}件から2025年は{last.kawagoe.toLocaleString("ja-JP")}件</strong>（約{kawagoeDrop}%減）で、県全体（約{saitamaDrop}%減）より減り方が大きくなっています。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜709,500円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">川越市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              川越市では、こども未来部 こども政策課が恋たまの案内を担当しています。市の公式サイトの市民相談の一覧と恋たま関連のページ、恋たまの公式サイトを当サイトで2026年12月8日に確認し、川越市在住の方が利用できる主な支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CITY_KOITAMA_URL} {...ext}>SAITAMA出会いサポートセンター（恋たま）</a><br />埼玉県の公的な結婚支援センター</td><td className={td}>マッチングシステムと、県内のセンターの相談員による出会いから交際・結婚までのサポート</td><td className={td}>利用登録料 川越市在住11,000円（通常16,000円）・2年間有効。成婚料なし</td><td className={td}>20歳以上の独身で、埼玉県内に在住・在勤または近い将来埼玉県へ移住を考えている方。電話回線のあるスマートフォンが必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CITY_CAMPAIGN_URL} {...ext}>恋たま 20代限定 利用登録料無料キャンペーン</a><br />SAITAMA出会いサポートセンター</td><td className={td}>成婚700組（1,400人）突破の記念キャンペーン</td><td className={td}>利用登録料 無料（2年間有効）</td><td className={td}>登録時点で20〜29歳の独身の方。登録期間は2027年1月31日まで（予算上限で終了）・登録人数700人（予定）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CITY_SHUCCHO_URL} {...ext}>恋たま 出張登録会（川越市）</a><br />SAITAMA出会いサポートセンター</td><td className={td}>恋たまへの登録に必要な面談（本人確認）を川越市役所で受けられる</td><td className={td}>記載なし（利用登録料は上記のとおり）</td><td className={td}>恋たまのホームページで入会申込のうえ面談を予約（2026年12月1日から受付）。定員に達し次第締切</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KEKKON_SODAN_URL} {...ext}>川越市 結婚相談</a><br />川越市 市民部 広聴課</td><td className={td}>市民相談の一つとして行われていた結婚相談</td><td className={td}>―</td><td className={td}>2026年3月31日で終了</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              川越市の結婚相談のページでは、終了の理由として、結婚に対する価値観の多様化や新型コロナウイルスの影響などによる社会状況の変化に加え、恋たまの開始や民間事業者の結婚支援サービスの充実により、登録者数の減少・固定化が続いたことを挙げています。そのうえで、市は恋たまの市町村会員となっているため、恋たまの利用を検討するよう案内しています。
            </p>
            <p>
              2026年12月8日時点で、川越市の公式サイトの市民相談の一覧に掲載されている結婚関連のページは、恋たまに関する3ページ（恋たまの案内・20代限定無料キャンペーン・出張登録会）と、結婚相談の終了のお知らせ1ページです。市が主催する婚活イベント、民間の結婚相談所の入会費用を助成する制度は、公式サイトでは確認できませんでした（2026年12月8日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SODAN_URL} {...ext}>川越市「日常生活の悩み事」</a>・<a href={KEKKON_SODAN_URL} {...ext}>「結婚相談」（2026年4月3日更新）</a>・<a href={CITY_KOITAMA_URL} {...ext}>「SAITAMA出会いサポートセンター（恋たま）について」（2026年12月2日更新）</a>・<a href={CITY_CAMPAIGN_URL} {...ext}>「【恋たま】『20代限定！利用登録料無料キャンペーン』のお知らせ」（2026年4月30日更新）</a>・<a href={CITY_SHUCCHO_URL} {...ext}>「SAITAMA出会いサポートセンター（恋たま）出張登録会を開催します」（2026年12月2日更新）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">SAITAMA出会いサポートセンター「恋たま」の費用と入会の流れ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              恋たまは、2018年10月に開設された埼玉県の公的な結婚支援センターです。恋たまのトップページでは、開設からの実績を成婚退会771組、お見合い47,791組、交際18,294組と公表しています。利用登録料は、一般の方が16,000円、住んでいる市町村や勤務先の企業等が恋たまの会員である方が11,000円（いずれも2年間・税込）です。川越市は2026年4月1日から自治体会員となり、川越市在住の方に11,000円の割引料金が適用されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>利用登録料（2年間・税込）</td><td className={td}>川越市在住の方 11,000円（通常16,000円）。2年間は会員番号を発行した月から数える</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>その他の費用</td><td className={td}>月会費・紹介料・成婚料はかからない。センターが開く有料のイベント・セミナー、必要書類の発行手数料、お見合いやデートの飲食代は自己負担</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会条件</td><td className={td}>結婚を希望し自ら婚活する意思のある20歳以上の独身の方で、埼玉県内に在住・在勤または近い将来埼玉県への移住を考えている方。電話回線のあるスマートフォンを持ち、自ら支障なく操作できること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会の流れ</td><td className={td}>WEBで仮登録・面談予約 → 面談（本人確認。WEB・センター来所・出張登録会から選択、いずれも予約制） → マイページでプロフィール登録・書類のアップロード・利用登録料の支払いで本登録</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>必要書類</td><td className={td}>面談時に写真付きの身分証明書（原本）。本登録時に、本籍地の市町村が発行する独身証明書（発行から3か月以内）、所得証明書・確定申告書の控え・源泉徴収票のいずれか1つ、3か月以内に撮影した本人のみの写真（バストアップ1枚は必須）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お相手探し</td><td className={td}>AIによる自動マッチング（希望条件・価値観診断・過去の交際や成婚事例から紹介）と、スマートフォンでの検索・お見合い申込み</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              恋たまの常設のセンターは次の3か所です。川越市から近いのは坂戸サポートセンターで、土曜・日曜に開所しています。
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
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOITAMA_URL} {...ext}>恋たま トップページ</a>・<a href={KOITAMA_TERM_URL} {...ext}>「入会金・条件」</a>・<a href={KOITAMA_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={KOITAMA_FLOW_URL} {...ext}>「ご利用の流れ」</a>・<a href={KOITAMA_ACCESS_URL} {...ext}>「センターへのアクセス」</a>・<a href={CITY_KOITAMA_URL} {...ext}>川越市「SAITAMA出会いサポートセンター（恋たま）について」（2026年12月2日更新）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">川越市役所での出張登録会と20代限定の登録料無料キャンペーン</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>川越市での出張登録会</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2027年1月22日（金）午前10時〜午後4時（正午〜午後1時を除く）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>川越市役所 本庁舎3階 相談室B</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>内容</td><td className={td}>恋たまへの登録手続きに必要な面談（本人確認）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み</td><td className={td}>2026年12月1日から。恋たまのホームページで入会申込を行ったうえで面談を予約。定員に達し次第締切</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>SAITAMA出会いサポートセンター（info@koitama.jp）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              恋たまのお知らせによると、2027年1月の出張登録会は次の7か所で開かれます。川越市役所のほか、富士見市役所（1月29日）や所沢市（1月24日）・川島町（1月5日）の会場もあり、日程が合わない場合はWEB面談やセンターへの来所も選べます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>日付（2027年）</th><th className={th}>会場</th></tr></thead>
                <tbody>
                  {janSessions.map((s) => (
                    <tr key={s.date} className="border-t border-[#E5DCCF]"><td className={td}>{s.date}</td><td className={td}>{s.place}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              また、恋たまでは成婚700組（1,400人）の突破を記念して、20代限定の利用登録料無料キャンペーンを実施しています。対象は登録時点で20〜29歳の独身の方で、登録期間は2027年1月31日まで、登録人数は700人（予定）です。川越市での出張登録会（1月22日）は登録期間の終了前に開かれますが、予算の上限に達し次第終了となるため、利用を検討している方は早めに恋たまの公式サイトで受付状況をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SHUCCHO_URL} {...ext}>川越市「SAITAMA出会いサポートセンター（恋たま）出張登録会を開催します」（2026年12月2日更新）</a>・<a href={CITY_CAMPAIGN_URL} {...ext}>「【恋たま】『20代限定！利用登録料無料キャンペーン』のお知らせ」（2026年4月30日更新）</a>・<a href={KOITAMA_JAN_URL} {...ext}>恋たま「2027年1月出張登録会を開催します」（2026年12月1日）</a>（いずれも2026年12月8日確認）。キャンペーンの残り枠は、同日時点で公式サイトでは確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">川越市の結婚新生活支援補助金の有無</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              新婚世帯の住居費や引っ越し費用を補助する結婚新生活支援補助金について、川越市の制度は公式サイトでは確認できませんでした（2026年12月8日時点）。当サイトでは、川越市の公式サイトの子育ての手当・助成の一覧（児童手当や川越市子育てファミリー応援給付金など9ページ）と住宅の一覧を確認しましたが、結婚新生活支援の掲載はありませんでした。
            </p>
            <p>
              埼玉県が公表している「令和8年度地域少子化対策重点推進交付金活用事業」の一覧（2026年6月16日掲載）には、結婚新生活支援事業などを行う市町として、熊谷市・川口市・上尾市・坂戸市・川島町など17市町が掲載されています。一方、同じ一覧に掲載されている川越市の事業は「子育て体験学習事業」で、市内の中学校（22校のうち希望校）を対象に、乳児とその保護者との交流、妊婦疑似体験、誕生学講座を行う内容です。
            </p>
            <p>
              ただし、県の一覧には「下記以外の市町村でも、事業を行っている場合があります」と注記されています。婚姻届の提出や住居の契約を予定している方は、川越市 こども未来部 こども政策課（049-224-6278）に確認するのが確実です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_KOUFUKIN_URL} {...ext}>埼玉県「令和8年度地域少子化対策重点推進交付金活用事業」（2026年6月16日掲載）</a>・<a href={PLAN_PDF} {...ext}>同ページ掲載の川越市 実施計画書（PDF）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">川越市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、川越市の婚姻件数・離婚件数・出生数と、埼玉県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>川越市 婚姻件数</th><th className={th}>川越市 離婚件数</th><th className={th}>川越市 出生数</th><th className={th}>埼玉県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.kawagoe.toLocaleString("ja-JP")}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.saitama.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              川越市の婚姻件数は6年間で{first.kawagoe - last.kawagoe}件、約{kawagoeDrop}%減少し、埼玉県全体の減少率（約{saitamaDrop}%）を上回りました（当サイト算出）。減少の大部分は2019年から2020年にかけての313件の減少で、その後は1,310件〜1,347件の範囲で推移しています。2023年の1,310件から2024年は1,340件、2025年は1,347件と2年続けて増えました。2025年の{last.kawagoe.toLocaleString("ja-JP")}件は、1か月あたり約{(last.kawagoe / 12).toFixed(0)}件に相当します。出生数は2019年の2,337人から2025年は1,791人に減少しました。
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
              2025年の川越市の婚姻件数は埼玉県全体の約{((last.kawagoe / last.saitama) * 100).toFixed(1)}%で、さいたま市を含む県内の市の中ではさいたま市・川口市・越谷市に次ぐ4番目の件数です（当サイト算出）。近隣の所沢市（1,267件）・上尾市（785件）・狭山市（452件）・坂戸市（286件）と比べると、川越市の件数が最も多くなっています。婚姻件数は人口規模や年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（11埼玉県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月8日確認）。減少率・割合・県内の順位・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">川越市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>川越市 男性</th><th className={th}>川越市 女性</th><th className={th}>埼玉県 男性</th><th className={th}>埼玉県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.kM}</td><td className={td}>{c.kF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。川越市の未婚率は、男女とも25〜49歳のすべての年代で埼玉県・全国を上回っています。男性は30〜34歳で51.2%（埼玉県49.1%・全国47.4%）、女性は25〜29歳で65.4%（埼玉県64.0%・全国62.4%）でした。埼玉県との差は、男性が1.0〜2.1ポイント、女性が0.6〜1.4ポイントです（当サイト算出）。
            </p>
            <p>
              未婚者の人数で見ると、川越市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。国勢調査は常住地による集計のため、通勤・通学先を含めた出会いの範囲とは一致しません。恋たまは埼玉県内に在住・在勤の方が登録できる県単位の仕組みのため、市内だけでなく県内全体の会員からお相手を探せる点が特徴です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月8日確認）。未婚率と人数の合計・倍率・差は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>恋たま（川越市在住の方）</td><td className={td}>利用登録料11,000円（2年間）。月会費・紹介料・成婚料なし</td><td className={td}>AIによる自動マッチング・スマートフォンでの検索とお見合い申込み</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>恋たま（20〜29歳・キャンペーン期間中）</td><td className={td}>利用登録料 無料（2年間）。登録は2027年1月31日まで・予算上限で終了</td><td className={td}>同上</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜709,500円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、川越市在住の方の割引がある恋たまが選択肢になります。恋たまの利用登録料11,000円を1年あたりに換算すると5,500円です（当サイト算出）。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所が選択肢です。2026年12月8日時点で、川越市には民間の結婚相談所の入会費用を助成する制度は確認できなかったため、民間を利用する場合の費用は全額自己負担となる前提で比較するのが目安です。
            </p>
            <p>
              当サイトのデータベースに掲載している、所在地が川越市の結婚相談所は次の{dbAgencies.length}か所です。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {dbAgencies.map((a) => (
                <li key={a.href}><Link href={a.href} className="underline">{a.name}</Link><span className="text-[#2C2C2C]/55">（川越市{a.town}）</span></li>
              ))}
            </ul>
            <p>
              なお、恋たまの「会員一覧」では、「結婚相談所アクト」と同名の事業者が登録料の割引対象となる企業等会員として掲載されています（2026年12月8日確認）。埼玉県内のほかの結婚相談所は<Link href="/area/saitama/" className="underline">埼玉の結婚相談所</Link>で、同じ県内の熊谷市の支援は<Link href="/knowledge/kumagaya/" className="underline">熊谷市の婚活支援</Link>でご覧いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。恋たまの費用は、<a href={KOITAMA_TERM_URL} {...ext}>恋たま「入会金・条件」</a>・<a href={KOITAMA_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={KOITAMA_MEMBER_URL} {...ext}>「会員一覧」</a>と川越市の公式サイトで2026年12月8日に確認した内容です。恋たまの<a href={KOITAMA_EVENT_URL} {...ext}>「イベント情報」</a>には、同日時点で川越市内で開かれる催しの掲載はありませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kumagaya/" className={pill}>熊谷市の婚活支援</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援（恋たま・TOKYO縁結びなど）</Link>
            <Link href="/area/saitama/" className={pill}>埼玉の結婚相談所</Link>
            <Link href="/knowledge/odawara/" className={pill}>小田原市の婚活支援</Link>
            <Link href="/knowledge/takasaki/" className={pill}>高崎市の婚活支援</Link>
            <Link href="/knowledge/maebashi/" className={pill}>前橋市の婚活支援</Link>
            <Link href="/knowledge/gunma/" className={pill}>群馬県の結婚支援</Link>
            <Link href="/knowledge/tochigi/" className={pill}>栃木県の結婚支援</Link>
            <Link href="/knowledge/narita/" className={pill}>成田市の婚活支援</Link>
            <Link href="/knowledge/tachikawa/" className={pill}>立川市の婚活支援</Link>
            <Link href="/knowledge/machida/" className={pill}>町田市の婚活支援</Link>
            <Link href="/knowledge/okazaki/" className={pill}>岡崎市の婚活支援</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/tokorozawa/" className={pill}>所沢の婚活と相談所の料金</Link>
            <Link href="/knowledge/koshigaya/" className={pill}>越谷市の婚活と相談所の料金</Link>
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

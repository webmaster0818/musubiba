import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-08 確認）。
// ・岡崎市主催の街コン企画「恋結びin宵まいり」（家康公生誕月間の若者への周知が目的・令和8年12月19日（土）第1部13時〜15時/第2部16時〜19時・岡崎城二の丸能楽堂（康生町）・ミッションビンゴ・対象年齢 第1部28〜39歳/第2部20〜29歳（12月19日時点）・参加費 第1部 男性5,000円/女性2,000円、第2部 男性7,000円/女性1,000円（食事チケット1,000円分を含む）・募集人数 第1部50人/第2部110人・先着順・申込期間 令和8年11月13日〜12月18日・申込は岡崎おでかけナビから・おでかけナビ一時停止の記載）、担当 経済振興部 観光推進課 0564-23-6384：岡崎市 報道発表「家康公生誕月間 街コン企画『恋結びin宵まいり』を開催します。」（報道発表日 2026年10月27日）
// ・同イベントの「岡崎市主催の交流イベント」との記載・受付開始時刻・申込は街コンジャパン（販売先）の前売券による事前申込制・キャンセル規定（3日前〜当日は全額）・問い合わせ（一社）岡崎市観光協会 0564-64-1637：岡崎市公式観光サイト「岡崎おでかけナビ」イベントページ（2026-12-08 閲覧可能を確認）
// ・2025年の「恋結び in 宵まいり」は12月13日・20〜35歳対象の街コンとして初めて実施する旨の説明（開催実績は未確認）：岡崎市「市長定例記者会見（令和7年11月19日開催）」（2026年1月28日更新）
// ・結婚新生活支援：令和6年度の補助金等一覧表に「結婚新生活支援補助金 3,600千円 都市基盤部住宅計画課」の記載、令和7年度・令和8年度（令和8年11月定例会の補正後）の一覧表には記載なし：岡崎市「岡崎市が交付する補助金等の一覧」（2026年11月10日更新）の各年度PDF
// ・岡崎市結婚等新生活支援補助金（29歳以下 上限60万円・30歳以上 上限30万円・引越しのみは上限5万円・夫婦ともに39歳以下の新婚世帯またはパートナーシップの届出をした世帯・抽選・申込 1月6日〜2月28日）：「市政だより おかざき」2025年1月1日号（No.1432）
// ・こども・子育てに関する計画（計画期間2025年度〜2029年度）の策定過程の資料で「結婚等新生活支援補助」と数値目標「結婚等新生活支援補助金執行率（累計）」が「削除」：岡崎市 資料5「修正箇所一覧」（PDF）
// ・市の補助・助成制度一覧に結婚・新婚向けの制度の掲載なし：岡崎市「補助・助成・融資・減免制度の一覧」
// ・岡崎市オリジナル婚姻届（桜と乙川の図柄・A3印刷・配布場所）：岡崎市「岡崎市オリジナル婚姻届」（2026年12月1日更新）
// ・独身証明書（結婚相談業者提出用・本人申請・1通200円・市民課/7支所/市民サービスコーナー・郵送は本籍地へ）：岡崎市「独身証明書の交付申請」（2026年11月5日更新）
// ・結婚相手紹介サービスのトラブル相談（岡崎市消費生活センター 0564-23-6459・市役所開庁日9時〜16時・市内在住/在勤/在学）：岡崎市「消費生活センター」（2026年10月21日更新）
// ・県内自治体主催の婚活イベント一覧（第3弾に岡崎市「恋結びin宵まいり」（12月）、豊田市「とよ恋 価値観deつながる縁結び」（2月）、安城市「安城市縁むすびプロジェクト 第3回」（12月）など）、県の結婚支援事業の概要：愛知県「令和8年度愛知県結婚支援事業及び市町村が開催する婚活イベント等について」（2026年11月19日更新）。リーフレットPDFは取得できず
// ・あいマリの会員数4,890名・マッチング数（累計）6,542組・成婚数（累計）65組（2026年11月30日時点）、相談員の対応時間・電話：あいち結婚サポートセンター トップページ（2026-12-24 再確認で更新）
// ・入会料・登録更新料・成婚料なし、入会の流れ（仮登録→オンラインまたは出張登録会で面談→本登録）、必要書類：同「初めての方へ」
// ・入会条件（18歳から概ね49歳までの独身・県内在住/在勤/在学または移住の意思・スマートフォン等）、登録期間2年、AI紹介 月最大4人、検索による申込み 月4人まで：同「よくあるご質問」
// ・2024年11月開設、WINTERマッチングキャンペーン（2026年12月1日〜2027年3月31日・条件検索の申込み 月最大6名・2027年1月31日までの入会申込者が対象）：同 お知らせ（2026年11月24日）
// ・出張登録会（12月13日 名古屋市青少年交流プラザ本館ユースクエア、12月19日 東浦町勤労福祉会館）、婚活サポート相談会（非会員・無料・開催地と日程）：同 イベント情報
// ・2019〜2025年の婚姻件数・離婚件数・出生数（岡崎市・愛知県）、2019年・2025年の婚姻件数と2025年の離婚件数（豊田市・安城市・西尾市・幸田町・蒲郡市・豊川市・新城市・刈谷市・名古屋市）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（23愛知県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年CSV）。減少率・割合・県内順位は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（岡崎市・愛知県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの岡崎市の店舗：/agency/ の3ページ（評点・口コミ数は掲載しない）。同DBの「ゼクシィ岡崎イオンモールカウンター」は結婚式場の相談窓口のため掲載していない
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・2026-12-30: 岡崎おでかけナビ（次回の日程の掲載なし）・あいマリ イベント情報（豊川市の出張登録会 2027年1月9日 プリオ生涯学習センター講義室・参加無料、愛知県主催 ライフデザインセミナー＆交流会 2027年1月23日）を確認。市の公式サイトと愛知県のサイトは robots.txt が 403 のため開いていない
// ・岡崎市独自の結婚相談窓口、令和7年度以降の結婚新生活支援補助金の受付、民間結婚相談所の利用助成、「恋結びin宵まいり」の残り枠は確認できず（本文に記載）

const CITY = "https://www.city.okazaki.lg.jp";
const KOIMUSUBI_URL = `${CITY}/shisei/koho/1006195/1006358/1016621/1017417.html`;
const KAIKEN_R7_URL = `${CITY}/shisei/koho/1006195/1008581/1012168/1013111.html`;
const HOJO_LIST_URL = `${CITY}/shisei/yosan/1012590/1006148/1006149.html`;
const HOJO_R6_PDF = `${CITY}/_res/projects/default_project/_page_/001/006/149/r6hojo.pdf`;
const HOJO_R7_PDF = `${CITY}/_res/projects/default_project/_page_/001/006/149/hozyokinnitirann.pdf`;
const HOJO_R8_PDF = `${CITY}/_res/projects/default_project/_page_/001/006/149/r8hojo11.pdf`;
const KOHO_250101_PDF = `${CITY}/_res/projects/default_project/_page_/001/014/350/250101_1432.pdf`;
const KODOMO_SHIRYOU5_PDF = `${CITY}/_res/projects/default_project/_page_/001/008/397/r6-4shiryou5.pdf`;
const CITY_YUSHI_URL = `${CITY}/kurashi/yushi/1002041/index.html`;
const KONIN_URL = `${CITY}/kurashi/koseki/1001532/1017371.html`;
const DOKUSHIN_URL = `${CITY}/kurashi/koseki/1014112/1001586.html`;
const SHOHI_URL = `${CITY}/kurashi/shohi/1012500/1001889.html`;
const ODEKAKE_URL = "https://okazaki-kanko.jp/event/5108";
const PREF_KEKKON_URL = "https://www.pref.aichi.jp/soshiki/kosodate/kekkonshien.html";
const AIMARI_TOP_URL = "https://ai-mari.pref.aichi.jp/";
const AIMARI_BEGINNER_URL = "https://ai-mari.pref.aichi.jp/beginner";
const AIMARI_FAQ_URL = "https://ai-mari.pref.aichi.jp/faq";
const AIMARI_EVENT_URL = "https://ai-mari.pref.aichi.jp/event";
const AIMARI_SEMINAR_URL =
  "https://ai-mari.pref.aichi.jp/event/%e3%80%90%e6%84%9b%e7%9f%a5%e7%9c%8c%e4%b8%bb%e5%82%ac%e3%80%91%e3%80%80%e3%80%9018%ef%bd%9e29%e6%ad%b3%e9%99%90%e5%ae%9a%e3%80%91%e3%83%a9%e3%82%a4%e3%83%95%e3%83%87%e3%82%b6%e3%82%a4%e3%83%b3/";
const AIMARI_SOUDAN_URL =
  "https://ai-mari.pref.aichi.jp/event/%e3%80%90%e5%88%9d%e9%96%8b%e5%82%ac%e3%80%91%e5%a9%9a%e6%b4%bb%e3%82%b5%e3%83%9d%e3%83%bc%e3%83%88%e7%9b%b8%e8%ab%87%e4%bc%9a%e3%82%92%e9%96%8b%e5%82%ac%e3%81%97%e3%81%be%e3%81%99/";
const AIMARI_WINTER_URL =
  "https://ai-mari.pref.aichi.jp/%e3%81%82%e3%81%84%e3%81%a1%e7%b5%90%e5%a9%9a%e3%82%b5%e3%83%9d%e3%83%bc%e3%83%88%e3%82%bb%e3%83%b3%e3%82%bf%e3%83%bc%e3%80%8c%e3%81%82%e3%81%84%e3%83%9e%e3%83%aa%ef%bd%97%ef%bd%89%ef%bd%8e%ef%bd%94/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503615";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981479";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（23愛知県）から転記（各年・件数）
const trend = [
  { year: 2019, okazaki: 2043, divorce: 576, birth: 3055, aichi: 39933 },
  { year: 2020, okazaki: 1855, divorce: 598, birth: 2852, aichi: 35390 },
  { year: 2021, okazaki: 1757, divorce: 581, birth: 2885, aichi: 33509 },
  { year: 2022, okazaki: 1740, divorce: 538, birth: 2772, aichi: 33434 },
  { year: 2023, okazaki: 1667, divorce: 526, birth: 2502, aichi: 31759 },
  { year: 2024, okazaki: 1662, divorce: 547, birth: 2394, aichi: 32250 },
  { year: 2025, okazaki: 1659, divorce: 555, birth: 2198, aichi: 32321 },
];

// 同 2019年・2025年（岡崎市と隣接する市町・刈谷市・名古屋市・愛知県）
const area = [
  { area: "岡崎市", m2019: 2043, m2025: 1659, divorce: 555 },
  { area: "豊田市", m2019: 2422, m2025: 1698, divorce: 537 },
  { area: "安城市", m2019: 1079, m2025: 809, divorce: 226 },
  { area: "豊川市", m2019: 877, m2025: 727, divorce: 228 },
  { area: "西尾市", m2019: 680, m2025: 550, divorce: 227 },
  { area: "蒲郡市", m2019: 347, m2025: 237, divorce: 92 },
  { area: "幸田町", m2019: 210, m2025: 152, divorce: 62 },
  { area: "新城市", m2019: 109, m2025: 71, divorce: 37 },
  { area: "刈谷市", m2019: 1107, m2025: 969, divorce: 216 },
  { area: "名古屋市", m2019: 13874, m2025: 12612, divorce: 3729 },
  { area: "愛知県", m2019: 39933, m2025: 32321, divorce: 10963 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", oM: "70.9%", oF: "55.2%", aM: "72.2%", aF: "58.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", oM: "45.1%", oF: "26.9%", aM: "45.4%", aF: "29.9%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", oM: "32.4%", oF: "16.6%", aM: "33.0%", aF: "19.4%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", oM: "25.8%", oF: "13.7%", aM: "28.1%", aF: "16.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", oM: "25.5%", oF: "12.0%", aM: "26.4%", aF: "14.5%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 岡崎市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [7253, 5094, 4048];
const unmarriedFemale = [5104, 2739, 1911];

// 当サイトDBに収録している、所在地が岡崎市の結婚相談所（2026-12-08 時点）
const dbAgencies = [
  { name: "結婚相談所オーネット 岡崎店", town: "唐沢町", href: "/agency/結婚相談所オーネット-岡崎店-1eac/" },
  { name: "ツヴァイ 岡崎店", town: "唐沢町", href: "/agency/ツヴァイ-岡崎店-a7d0/" },
  { name: "小倉結婚相談所（本店）", town: "材木町", href: "/agency/小倉結婚相談所-本店-4a0f/" },
];

export const metadata: Metadata = {
  title: "岡崎市の婚活｜県のあいマリは登録無料・1月9日に隣の豊川市で出張登録会、市主催の街コン「恋結びin宵まいり」は12月19日で終了",
  description:
    "岡崎市の婚活支援を公式情報で整理しています。市主催の街コン「恋結びin宵まいり」（2026年12月19日・終了）、無料の県の結婚支援センター「あいマリ」と2027年1月9日の豊川市の出張登録会、結婚新生活支援補助金の状況、婚姻件数の推移と未婚率をまとめています。",
  alternates: { canonical: "/knowledge/okazaki/" },
};

const faqs = [
  {
    q: "岡崎市に公的な結婚相談所はありますか？",
    a: "2026年12月8日時点で、岡崎市が独自に運営する結婚相談窓口は、市の公式サイトでは確認できませんでした。岡崎市にお住まいの方が利用できる公的な結婚支援センターは、愛知県のあいち結婚サポートセンター（愛称：あいマリ）です。あいマリはオンライン型のセンターで、入会料・登録更新料・成婚料はかかりません。入会時の本人確認の面談は、オンラインまたは出張登録会で受けられます。",
  },
  {
    q: "岡崎市主催の婚活イベントはありますか？",
    a: "岡崎市は、家康公生誕月間の企画として街コン「恋結びin宵まいり」を2026年12月19日（土）に岡崎城二の丸能楽堂で開催する企画を案内していました。この回は終了しています。第1部（13時〜15時）は28〜39歳、第2部（16時〜19時）は20〜29歳が対象で、参加費は第1部が男性5,000円・女性2,000円、第2部が男性7,000円・女性1,000円でした（いずれも食事チケット1,000円分を含む）。2026年12月30日時点で、岡崎市公式観光サイト「岡崎おでかけナビ」のイベントページに次回の日程は掲載されていません。市長定例記者会見（令和7年11月19日開催）では、前年の2025年12月13日に初めて実施すると説明されていました。",
  },
  {
    q: "岡崎市の結婚新生活支援補助金は今も申請できますか？",
    a: "2026年12月8日時点で、現在受付中であることは確認できませんでした。岡崎市は「岡崎市結婚等新生活支援補助金」として、新婚世帯の住宅取得・リフォーム・引越しの費用を補助していました（市政だより2025年1月1日号では、29歳以下は上限60万円、30歳以上は上限30万円、夫婦ともに39歳以下の世帯が対象）。ただし、市が公表している補助金等の一覧表では、令和6年度には記載がある一方、令和7年度と令和8年度には記載がありません。最新の状況は都市基盤部 住宅計画課へお問い合わせください。",
  },
  {
    q: "あいち結婚サポートセンター（あいマリ）の費用と条件を教えてください。",
    a: "入会料・登録更新料・成婚料などの費用はかからず、無料で利用できます（通信料や、お見合い・デートの飲食代は自己負担です）。対象は、結婚を希望し自ら努力する意思のある18歳から概ね49歳までの独身の方で、愛知県内に在住・在勤・在学の方、または今後愛知県に移住する意思のある方です。入会には写真付きの身分証明書、本籍地の市区町村が発行した3か月以内の独身証明書、所得を証明できる書類、写真が必要です。登録期間は本登録から2年間です。",
  },
  {
    q: "岡崎市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、岡崎市の婚姻件数は2019年の2,043件から2025年は1,659件となり、6年間で約18.8%減少しました（当サイト算出）。愛知県全体の減少率（約19.1%）とほぼ同じです。2023年以降は1,667件、1,662件、1,659件と横ばいで推移しています。2025年の件数は名古屋市・豊田市に次いで県内の市で3番目です（当サイト算出）。",
  },
  {
    q: "岡崎市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査によると、岡崎市の25〜39歳の未婚者は男性16,395人、女性9,754人で、男性が女性の約1.7倍です（当サイト算出）。配偶関係「不詳」を除いて算出した未婚率は、25〜49歳のすべての年代で男女とも愛知県・全国を下回っており、特に女性は35〜39歳で16.6%（愛知県19.4%・全国23.6%）でした。",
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
  headline: "岡崎市で婚活をする方へ：市主催の街コン「恋結びin宵まいり」、あいち結婚サポートセンター（あいマリ）、結婚新生活支援補助金の状況、婚姻件数と未婚率",
  description:
    "岡崎市が主催する街コン「恋結びin宵まいり」、愛知県のあいち結婚サポートセンター（あいマリ）の費用・条件と出張登録会、岡崎市結婚等新生活支援補助金の状況、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-08",
  dateModified: "2026-12-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/okazaki/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "岡崎市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/okazaki/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeOkazaki() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const okazakiDrop = pct(first.okazaki, last.okazaki);
  const aichiDrop = pct(first.aichi, last.aichi);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "岡崎市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          岡崎市で婚活をする方へ：市主催の街コン「恋結びin宵まいり」、あいち結婚サポートセンター（あいマリ）、結婚新生活支援補助金の状況、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月30日（タイトルを、終了した「恋結びin宵まいり」の開催案内から、受付中の豊川市の出張登録会〈2027年1月9日〉に合わせて更新し、愛知県主催の「ライフデザインセミナー＆交流会」〈2027年1月23日〉を追記。岡崎おでかけナビ・あいマリの公式サイトで確認）。2026年12月29日（「恋結びin宵まいり」の終了と、あいマリの2027年の出張登録会を反映。岡崎おでかけナビ・あいマリの公式サイトで確認）。前回更新: 2026年12月8日（岡崎市の報道発表・補助金等の一覧・市政だより、愛知県の結婚支援事業のページ、あいマリのトップページ・初めての方へ・よくあるご質問・お知らせ・イベント情報は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />岡崎市の婚活支援は、市主催の街コンと、県の無料の結婚支援センター「あいマリ」が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>岡崎市は、家康公生誕月間の企画として<strong>街コン「恋結びin宵まいり」（2026年12月19日・岡崎城二の丸能楽堂）</strong>を案内していましたが、この回は終了しました。第1部は28〜39歳、第2部は20〜29歳が対象でした。次回の日程は、2026年12月30日時点で確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>会員登録してお相手を探す公的な窓口は、愛知県の<strong>あいち結婚サポートセンター（あいマリ）</strong>です。<strong>入会料・登録更新料・成婚料はかかりません</strong>。岡崎市独自の結婚相談窓口は、公式サイトでは確認できませんでした（2026年12月8日時点）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>新婚世帯向けの<strong>「岡崎市結婚等新生活支援補助金」は、市の補助金等の一覧表で令和6年度まで記載があり、令和7年度・令和8年度には記載がありません</strong>。現在受付中であることは確認できませんでした（2026年12月8日時点）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>岡崎市の婚姻件数は2019年の<strong>{first.okazaki.toLocaleString("ja-JP")}件から2025年は{last.okazaki.toLocaleString("ja-JP")}件</strong>（約{okazakiDrop}%減）で、県全体（約{aichiDrop}%減）とほぼ同じ減り方です。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">岡崎市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              岡崎市の公式サイト、愛知県の結婚支援事業のページ、あいち結婚サポートセンターの公式サイトを当サイトで2026年12月8日に確認し、岡崎市にお住まいの方が利用できる主な支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用・補助額</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KOIMUSUBI_URL} {...ext}>恋結びin宵まいり</a><br />岡崎市（観光推進課）</td><td className={td}>男女グループで謎解きや特別ミッションに挑戦してビンゴを完成させる街コン企画</td><td className={td}>第1部 男性5,000円・女性2,000円、第2部 男性7,000円・女性1,000円（食事チケット1,000円分を含む）</td><td className={td}>2026年12月19日時点で第1部28〜39歳・第2部20〜29歳。2026年の回は終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={AIMARI_TOP_URL} {...ext}>あいち結婚サポートセンター（あいマリ）</a><br />愛知県</td><td className={td}>AIマッチングシステムによる紹介と検索、相談員によるオンラインでの伴走型の支援</td><td className={td}>入会料・登録更新料・成婚料なし（登録期間は2年間）</td><td className={td}>18歳から概ね49歳までの独身で、県内在住・在勤・在学または今後愛知県に移住する意思のある方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={AIMARI_SOUDAN_URL} {...ext}>婚活サポート相談会</a><br />あいち結婚サポートセンター</td><td className={td}>婚活の進め方などを相談員と1対1で相談する個別相談会（あいマリ非会員が対象）</td><td className={td}>無料</td><td className={td}>あいマリの入会条件と同じ年齢・居住要件。開催地は県内の6市（岡崎市は含まれていない）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={HOJO_LIST_URL} {...ext}>岡崎市結婚等新生活支援補助金</a><br />岡崎市（住宅計画課）</td><td className={td}>新婚世帯の住宅取得・リフォーム・引越しの費用を補助（令和6年度まで）</td><td className={td}>令和6年度の募集時は29歳以下 上限60万円・30歳以上 上限30万円</td><td className={td}>令和7年度・令和8年度の補助金等一覧表には記載がなく、現在の受付は確認できず</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              岡崎市の公式サイトの「結婚・離婚」のページに掲載されているのは、婚姻届などの戸籍の届出と、社会保険・名義変更などの手続きです。市が運営する結婚相談窓口や、民間の結婚相談所の入会費用を助成する制度は、公式サイトでは確認できませんでした（2026年12月8日時点）。なお、岡崎市では桜と乙川の図柄が入った「岡崎市オリジナル婚姻届」を、市民課・各支所・市民サービスコーナー（イオンモール岡崎）で配布しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOIMUSUBI_URL} {...ext}>岡崎市「家康公生誕月間 街コン企画『恋結びin宵まいり』を開催します。」（報道発表日 2026年10月27日）</a>・<a href={HOJO_LIST_URL} {...ext}>「岡崎市が交付する補助金等の一覧」（2026年11月10日更新）</a>・<a href={KONIN_URL} {...ext}>「岡崎市オリジナル婚姻届」（2026年12月1日更新）</a>・<a href={AIMARI_BEGINNER_URL} {...ext}>あいち結婚サポートセンター「初めての方へ」</a>・<a href={AIMARI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={AIMARI_SOUDAN_URL} {...ext}>「【初開催】婚活サポート相談会を開催します」</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">岡崎市主催の街コン「恋結びin宵まいり」（2026年12月19日・終了）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              岡崎市は、徳川家康公の生誕日（12月26日）にちなんで12月を「家康公生誕月間」としており、その若者への周知を目的として街コン企画「恋結びin宵まいり」を開いています。2026年の回は12月19日で終了しており、次の表は募集時の内容です。担当は経済振興部 観光推進課で、婚活支援を専門とする部署の事業ではなく、観光イベントの一つとして位置づけられています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>第1部</th><th className={th}>第2部</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2026年12月19日（土）13時〜15時（12時30分受付開始）</td><td className={td}>2026年12月19日（土）16時〜19時（15時30分受付開始）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象年齢（12月19日時点）</td><td className={td}>28〜39歳</td><td className={td}>20〜29歳</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費（食事チケット1,000円分を含む）</td><td className={td}>男性5,000円・女性2,000円</td><td className={td}>男性7,000円・女性1,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>募集人数</td><td className={td}>50人（先着順）</td><td className={td}>110人（先着順）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td} colSpan={2}>岡崎城二の丸能楽堂（康生町）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み</td><td className={td} colSpan={2}>2026年11月13日（金）〜12月18日（金・終了）。岡崎市公式観光サイト「岡崎おでかけナビ」のイベントページから、販売委託先（街コンジャパン）の前売券を購入する事前申込制でした</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>キャンセル</td><td className={td} colSpan={2}>開催4日以上前までは無料、3日前から当日は前売券の料金の全額</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td} colSpan={2}>岡崎市 経済振興部 観光推進課（0564-23-6384）、（一社）岡崎市観光協会（0564-64-1637）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市長定例記者会見（令和7年11月19日開催）の記録によると、「恋結び in 宵まいり」は、おかざき宵まいりへの若者の誘客と認知度の向上を目的に、2025年12月13日に20歳から35歳までを対象とした街コンとして初めて実施すると説明されていました。2026年は対象年齢を2つの部に分けて募集されました。
            </p>
            <p>
              市の報道発表ページには、岡崎おでかけナビを脆弱性への対応のため一時停止している旨の記載があります。当サイトでは2026年12月30日にイベントページが閲覧できることを確認しましたが、次回の日程は掲載されていませんでした。次回の開催については観光推進課へお問い合わせください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOIMUSUBI_URL} {...ext}>岡崎市「家康公生誕月間 街コン企画『恋結びin宵まいり』を開催します。」（報道発表日 2026年10月27日）</a>・<a href={ODEKAKE_URL} {...ext}>岡崎おでかけナビ「恋結びin宵まいり」</a>・<a href={KAIKEN_R7_URL} {...ext}>岡崎市「市長定例記者会見（令和7年11月19日開催）」（2026年1月28日更新）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">あいち結婚サポートセンター（あいマリ）の費用と入会の流れ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              あいマリは、2024年11月に愛知県が開設したオンライン型の結婚支援センターです。トップページでは、2026年11月30日時点の会員数を4,890名、マッチング数（累計）を6,542組、成婚数（累計）を65組と公表しています。入会時の本人確認の面談はオンラインまたは出張登録会で行い、相談員への相談もスマートフォンやパソコンを介して受けられるため、岡崎市から利用する場合も移動の負担は大きくありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>費用</td><td className={td}>入会料・登録更新料・成婚料などは一切かからない。通信料、お見合いやデートの飲食代は自己負担</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会条件</td><td className={td}>結婚を希望し自ら努力する意思のある18歳から概ね49歳までの独身の方で、県内在住・在勤・在学または今後愛知県に移住する意思のある方。マッチングシステムにアクセスできるスマートフォンやPC等を持ち、自ら操作できること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会の流れ</td><td className={td}>WEBで入会申込（仮登録） → オンラインまたは出張登録会で本人確認の面談（要予約） → マイページでプロフィール入力・書類のアップロードを行い本登録</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>必要書類</td><td className={td}>写真付き身分証明書、本籍地の市区町村が発行した独身証明書（発行から3か月以内）、所得を証明できるもの（源泉徴収票・所得証明書・確定申告書控え等）、写真（3か月以内撮影）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お相手探し</td><td className={td}>AIによる紹介は月に最大4人。自分で検索してお見合いを申し込めるのは月4人まで</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録期間</td><td className={td}>本登録から2年間（本人確認が完了した月から2年後の同月末まで）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相談員の対応時間</td><td className={td}>月・木・金 12時〜20時、土・日・祝 10時〜18時（火・水と年末年始は休所）。電話 052-898-4224</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2026年12月1日から2027年3月31日までは「あいマリWINTERマッチングキャンペーン」として、条件検索でお見合いを申し込める人数が月4名から最大6名に拡大されています。対象は既存の会員と、2027年1月31日までに入会を申し込んだ方です。
            </p>
            <p>
              入会時の面談を対面で受けたい方のために出張登録会も開かれており、2026年12月29日時点で受付中の回は、2027年1月9日（土）の豊川市プリオ生涯学習センター、1月16日（土）・2月21日（日）の名古屋市橘コミュニティセンター、2月7日（日）の小牧市まなび創造館です（参加無料と明記されているのは豊川市・小牧市の回。面談は要予約）。岡崎市内の回は受付中の一覧にありません。非会員向けの婚活サポート相談会は2026年度、碧南市（8月2日）・大府市（8月8日）・知立市（9月12日）・豊田市（10月4日）・豊橋市（12月5日）・名古屋市（冬頃）で開かれ、岡崎市での開催は掲載されていません（2026年12月8日時点）。
            </p>
            <p>
              独身証明書は本籍地の市区町村で発行されます。岡崎市に本籍がある方は、市役所市民課・7か所の支所・市民サービスコーナー（イオンモール岡崎3階）で申請でき、手数料は1通200円です。本籍が他の市区町村にある場合は、本籍地へ郵送で申請します。あいマリの詳しい活動の流れは、<Link href="/knowledge/ichinomiya/" className="text-[#A08447] underline">一宮市の婚活支援（いち婚・あいマリ）</Link>でも整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={AIMARI_TOP_URL} {...ext}>あいち結婚サポートセンター トップページ</a>・<a href={AIMARI_BEGINNER_URL} {...ext}>「初めての方へ」</a>・<a href={AIMARI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={AIMARI_WINTER_URL} {...ext}>「あいマリＷＩＮＴＥＲマッチングキャンペーン」のお知らせ（2026年11月24日）</a>・<a href={AIMARI_EVENT_URL} {...ext}>「イベント情報」</a>・<a href={DOKUSHIN_URL} {...ext}>岡崎市「独身証明書の交付申請」（2026年11月5日更新）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">県内の自治体が主催する婚活イベント（2026年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              愛知県は、県内の自治体が主催する婚活イベントをリーフレットにまとめて公表しています。2026年11月19日に更新された第3弾の掲載内容には、岡崎市の「恋結びin宵まいり」（12月開催）のほか、岡崎市に隣接する市の催しとして、安城市の「安城市縁むすびプロジェクト 第3回」（12月開催）と、豊田市の「とよ恋 価値観deつながる縁結び」（2月開催）が含まれています。
            </p>
            <p>
              自治体主催のイベントは、市内在住・在勤を参加条件とするものと、居住地を問わないものがあります。たとえば一宮市の「いち婚」は男性のみ一宮市内在住・在勤・在学を条件としています。近隣市のイベントへの参加を検討する場合は、各主催者の募集要項で参加条件をご確認ください。安城市のイベントの参加条件は<Link href="/knowledge/kariya/" className="underline">刈谷市の婚活支援</Link>で、東三河の結婚支援は<Link href="/knowledge/tahara/" className="underline">田原市の婚活支援</Link>で整理しています。
            </p>
            <p>
              愛知県は、このほかに大規模婚活イベントの開催、民間の非営利団体が実施する婚活イベントへの補助、ライフデザインセミナーの開催、東京都と連携した「令和八年 結婚おうえんキャンペーン『ＡＩＣＨＩ－ＴＯＫＹＯ 八結び』」を行っています。
            </p>
            <p>
              あいマリのイベント情報では、愛知県主催の「ライフデザインセミナー＆交流会」が2027年1月23日（土）13時〜16時30分（受付12時30分〜）に愛・地球博記念公園（モリコロパーク）体験学習室（長久手市）で開かれると案内されています。対象は当日18〜29歳の独身で愛知県在住・在勤・在学の方、募集人数は200名程度、参加無料で、申込締切は2027年1月7日（木）です（応募者多数の場合は抽選）。セミナーの後に参加者同士の交流会があります（<a href={AIMARI_SEMINAR_URL} {...ext}>あいマリ イベント情報</a>・2026年12月30日確認）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_KEKKON_URL} {...ext}>愛知県「令和8年度愛知県結婚支援事業及び市町村が開催する婚活イベント等について」（2026年11月19日更新）</a>・<a href={AIMARI_EVENT_URL} {...ext}>あいち結婚サポートセンター「イベント情報」</a>（いずれも2026年12月8日確認）。各イベントの日程・参加条件の詳細は、リーフレットまたは各主催者のページでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">岡崎市結婚等新生活支援補助金の状況</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              岡崎市は、新婚世帯の住居費などを補助する「岡崎市結婚等新生活支援補助金」を実施していました。市政だより おかざき 2025年1月1日号に掲載された募集の内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>市政だより 2025年1月1日号の掲載内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象費用</td><td className={td}>結婚などに伴う住宅取得、リフォーム、引越しにかかる費用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助額</td><td className={td}>29歳以下は上限60万円、30歳以上は上限30万円（引越しのみの場合は上限5万円）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>夫婦ともに39歳以下の新婚世帯、またはパートナーシップの届出をした世帯（抽選）。予算がなくなり次第終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み</td><td className={td}>2025年1月6日〜2月28日に申請書で（必着）。担当は住宅計画課</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              一方、市が公表している「岡崎市が交付する補助金等の一覧」では、令和6年度の一覧表に「結婚新生活支援補助金」（予算額3,600千円・都市基盤部 住宅計画課）の記載がありますが、令和7年度と令和8年度（令和8年11月定例会の補正予算成立後）の一覧表には記載がありません。また、2025年度からのこども・子育てに関する計画の策定過程で公表された資料（資料5「修正箇所一覧」）では、「結婚等新生活支援補助」の施策と、その数値目標である「結婚等新生活支援補助金執行率（累計）」が「削除」とされています。市の「補助・助成・融資・減免制度の一覧」にも、新婚世帯向けの制度は掲載されていませんでした。
            </p>
            <p>
              以上から、2026年12月8日時点で、岡崎市の結婚新生活支援補助金が受付中であることは確認できませんでした。制度の終了を市が明示した案内も公式サイトでは見当たらなかったため、婚姻や住居の契約を予定している方は、都市基盤部 住宅計画課に最新の状況を確認するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOHO_250101_PDF} {...ext}>岡崎市「市政だより おかざき」2025年1月1日号（No.1432）</a>・<a href={HOJO_LIST_URL} {...ext}>「岡崎市が交付する補助金等の一覧」（2026年11月10日更新）</a>の<a href={HOJO_R6_PDF} {...ext}>令和6年度</a>・<a href={HOJO_R7_PDF} {...ext}>令和7年度</a>・<a href={HOJO_R8_PDF} {...ext}>令和8年度</a>の一覧表・<a href={KODOMO_SHIRYOU5_PDF} {...ext}>資料5「修正箇所一覧」（こども・子育てに関する計画の策定資料）</a>・<a href={CITY_YUSHI_URL} {...ext}>「補助・助成・融資・減免制度の一覧」</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">岡崎市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、岡崎市の婚姻件数・離婚件数・出生数と、愛知県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>岡崎市 婚姻件数</th><th className={th}>岡崎市 離婚件数</th><th className={th}>岡崎市 出生数</th><th className={th}>愛知県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.okazaki.toLocaleString("ja-JP")}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.aichi.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              岡崎市の婚姻件数は6年間で{first.okazaki - last.okazaki}件、約{okazakiDrop}%減少し、愛知県全体の減少率（約{aichiDrop}%）とほぼ同じでした（当サイト算出）。2020年に前年から約9.2%減った後は減り方が緩やかになり、2023年の1,667件以降は1,662件、1,659件と横ばいです。2025年の{last.okazaki.toLocaleString("ja-JP")}件は、1か月あたり約{(last.okazaki / 12).toFixed(0)}件に相当します。出生数は2019年の3,055人から2025年は2,198人に減少しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>2019年 婚姻件数</th><th className={th}>2025年 婚姻件数</th><th className={th}>減少率</th><th className={th}>2025年 離婚件数</th></tr></thead>
                <tbody>
                  {area.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF]"><td className={td}>{a.area}</td><td className={td}>{a.m2019.toLocaleString("ja-JP")}件</td><td className={td}>{a.m2025.toLocaleString("ja-JP")}件</td><td className={td}>約{pct(a.m2019, a.m2025)}%</td><td className={td}>{a.divorce.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の岡崎市の婚姻件数は愛知県全体の約{((last.okazaki / last.aichi) * 100).toFixed(1)}%で、名古屋市（12,612件）・豊田市（1,698件）に次いで県内の市で3番目の件数です（当サイト算出）。2019年からの減少率は、隣接する豊田市（約29.9%）・安城市（約25.0%）・幸田町（約27.6%）・蒲郡市（約31.7%）より小さく、西尾市（約19.1%）と同程度でした。婚姻件数は年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（23愛知県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月8日確認）。減少率・割合・県内の順位・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">岡崎市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>岡崎市 男性</th><th className={th}>岡崎市 女性</th><th className={th}>愛知県 男性</th><th className={th}>愛知県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.oM}</td><td className={td}>{c.oF}</td><td className={td}>{c.aM}</td><td className={td}>{c.aF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。岡崎市の未婚率は、25〜49歳のすべての年代で男女とも愛知県・全国を下回っています。差が大きいのは女性で、35〜39歳は16.6%（愛知県19.4%・全国23.6%）、40〜44歳は13.7%（愛知県16.3%・全国19.4%）でした。
            </p>
            <p>
              未婚者の人数で見ると、岡崎市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。国勢調査は常住地による集計のため、通勤・通学先を含めた出会いの範囲とは一致しません。あいマリは県内在住・在勤・在学の方が登録できる県単位の仕組みのため、市内だけでなく県内全体の会員からお相手を探せます。未婚者の男女比の全国的な傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口（e-Stat）</a>（2026年12月8日確認）。未婚率と人数の合計・倍率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>あいマリ（愛知県）</td><td className={td}>入会料・登録更新料・成婚料なし（2年間）</td><td className={td}>AIによる紹介（月最大4人）と検索によるお見合い申込み（月4人まで、キャンペーン期間中は最大6名）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>恋結びin宵まいり（岡崎市）</td><td className={td}>1回 1,000円〜7,000円（部・性別により異なる）</td><td className={td}>グループでのゲームを通じた交流（1日限り）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、まず無料のあいマリが選択肢になります。ただし、お見合いの申込みは会員ご自身で進める部分が大きく、相談員とのやり取りもオンラインが中心です。担当者による継続的なお相手の提案や、対面での交際中の助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。2026年12月8日時点で、岡崎市には民間の結婚相談所の入会費用を助成する制度は確認できなかったため、民間を利用する場合の費用は全額自己負担となる前提で比較してください。
            </p>
            <p>
              当サイトのデータベースに掲載している、所在地が岡崎市の結婚相談所は次の{dbAgencies.length}か所です。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {dbAgencies.map((a) => (
                <li key={a.href}><Link href={a.href} className="underline">{a.name}</Link><span className="text-[#2C2C2C]/55">（岡崎市{a.town}）</span></li>
              ))}
            </ul>
            <p>
              名古屋駅周辺の相談所や、自宅から活動できるオンライン型も含めて比べる場合は、<Link href="/area/nagoya/" className="underline">名古屋・愛知の結婚相談所</Link>をご覧ください。結婚相手紹介サービスの契約でトラブルが生じた場合は、岡崎市消費生活センター（0564-23-6459・市役所開庁日の9時〜16時）に相談できます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、<a href={AIMARI_FAQ_URL} {...ext}>あいマリ「よくあるご質問」</a>・<a href={KOIMUSUBI_URL} {...ext}>岡崎市の報道発表</a>で、消費生活センターの案内は<a href={SHOHI_URL} {...ext}>岡崎市「消費生活センター」（2026年10月21日更新）</a>で、2026年12月8日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kariya/" className={pill}>刈谷市の婚活支援</Link>
            <Link href="/knowledge/tahara/" className={pill}>田原市の婚活支援</Link>
            <Link href="/knowledge/ichinomiya/" className={pill}>一宮市の婚活支援（いち婚・あいマリ）</Link>
            <Link href="/area/nagoya/" className={pill}>名古屋・愛知の結婚相談所</Link>
            <Link href="/knowledge/gifu/" className={pill}>おみサポ・ぎふ（岐阜県）</Link>
            <Link href="/knowledge/mie/" className={pill}>三重県の結婚支援</Link>
            <Link href="/knowledge/narita/" className={pill}>成田市の婚活支援</Link>
            <Link href="/knowledge/tachikawa/" className={pill}>立川市の婚活支援</Link>
            <Link href="/knowledge/kawagoe/" className={pill}>川越市の婚活支援</Link>
            <Link href="/knowledge/machida/" className={pill}>町田市の婚活支援</Link>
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

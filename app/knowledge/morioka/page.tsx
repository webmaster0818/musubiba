import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-07 確認）。
// ・盛岡市公式サイトの「結婚支援」カテゴリに掲載されているのはi-サポの案内1件のみ（令和3年8月27日更新）。i-サポの入会条件・入会登録料1万円・登録から2年間有効・メールマガジンは会員以外も登録可・担当 子ども未来部 子ども青少年課（019-613-8354）：
//   盛岡市「結婚支援」、同「“いきいき岩手”結婚サポートセンター『i‐サポ』」（令和6年7月22日更新。2026年10月1日のサイトリニューアルでURL変更）
// ・盛岡市公式サイトの kurashi・kodomo_kyoiku・shisei・kenko_fukushi・faq・kanko_sports_bunka・shigoto の各階層（sitemap.xml 掲載の約13,000ページ）を当サイトで2026-12-07に取得し、
//   「結婚新生活」の語を含むページがないこと、i-サポ登録料の助成の案内がないことを確認
// ・「盛岡であい応援プロジェクト」（いわて結婚支援センター）への補助額 令和8年度470,000円・令和7年度1,272,000円、事業内容：
//   盛岡市「令和8年度盛岡市こども・子育て支援事業が決定しました」（令和8年11月19日更新）、同「令和7年度盛岡市こども・子育て支援事業が決定しました」（令和7年7月16日更新）
// ・令和8年度の募集で「結婚支援に係る活動等」が対象活動に含まれること：盛岡市「令和8年度盛岡市こども・子育て支援事業を募集します（※終了しました）」（令和8年10月5日更新）
// ・同プロジェクトの令和7年度の実績（はーとふる結婚相談会の日時・会場・申込数・参加数・対象、家族向け相談会、シンプルトークマッチング4回の対象・申込数・参加数・マッチング組数、
//   もりおか魅力探求交流会in南昌荘、盛岡八幡宮の回（予定）、「盛岡であい応援団」の創設、「盛岡であいマッチング紹介制度」の対象と申請者数）：
//   盛岡市「令和7年度中間実績報告（5月～12月）」（令和8年2月16日更新）掲載の、いわて結婚支援センター作成の活動報告書（PDF）。参加者アンケートの文面は掲載しない。率・倍率は当サイト算出
// ・（一社）日本結婚支援協会「もりおか結婚支援ボランティア情報交換会・マッチングサポート事業」（令和2〜4年度に採択・令和3年度46万4千円・令和4年度50万円）：
//   盛岡市「公募型協働推進事業（テーマ設定型事業）の実績」（令和8年9月25日更新）。令和5〜7年度の実施事業には掲載なし
// ・i-サポの登録料（通常1万円・会員有効期間2年間）、30市町村が助成（令和7年10月1日現在）、実施市町村はi-サポのサイトに掲載：岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』登録料助成について」（令和7年10月24日更新）
// ・i-サポ「入会登録料の補助実施市町村のお知らせ」（2026年1月16日掲載）の一覧に盛岡市がないこと、近隣の滝沢市・雫石町・岩手町・矢巾町・八幡平市が掲載されていること、条件は「下記の市町村に住民登録をしている方」：
//   i-サポ公式サイトは2026-12-07時点でメンテナンス中（HTTP 503）のため、Internet Archive の2026年7月19日の保存版で確認
// ・i-サポ盛岡の所在地・電話：同保存版のフッター、岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』」
// ・県の結婚新生活支援事業 令和8年度の実施30市町村（盛岡市・滝沢市・久慈市は含まれない。紫波町・矢巾町・雫石町・岩手町・八幡平市は含まれる）、補助上限：岩手県「結婚新生活支援事業」（令和8年12月2日更新）
// ・県主催の縁結びイベント 県央エリア（2025年12月7日・ベルヴィ盛岡・男性43名女性27名・27組成立（重複あり））：岩手県「令和7年度 県主催～縁結びイベントのお知らせ～」（令和8年2月16日更新）
// ・2019〜2025年の婚姻件数・離婚件数・出生数（盛岡市・岩手県）、2025年の婚姻件数・離婚件数（盛岡市・滝沢市・紫波町・矢巾町）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（03岩手県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年）。増減率・割合は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（盛岡市・岩手県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの盛岡の店舗：out/agency/ に盛岡市・岩手県の住所の店舗なし（2026-12-07 確認）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.morioka.iwate.jp";
const KEKKON_CAT_URL = `${CITY}/kurashi/sodan/kekkon_shien/index.html`;
const MORIOKA_ISAPO_URL = `${CITY}/kurashi/sodan/kekkon_shien/1024412.html`;
const KOSODATE = `${CITY}/shisei/keikaku/kosodatekeikaku/1016503/1017924`;
const R8_URL = `${KOSODATE}/1056830.html`;
const R7_URL = `${KOSODATE}/1052675.html`;
const R8_BOSHU_URL = `${KOSODATE}/1050271.html`;
const R7_REPORT_URL = `${KOSODATE}/1017935/1055669/1055670.html`;
const R7_REPORT_PDF = `${CITY}/_res/projects/default_project/_page_/001/055/670/03kekkonn.pdf`;
const KYODO_URL = `${CITY}/kurashi/chiikikatsudo_shiminkyodo/hojokin/1022500.html`;
const PREF = "https://www.pref.iwate.jp/kurashikankyou/kosodate/shoushika/1003458";
const PREF_ISAPO_URL = `${PREF}/1003467.html`;
const PREF_JOSEI_URL = `${PREF}/1067589.html`;
const PREF_SHINSEIKATSU_URL = `${PREF}/1043051.html`;
const PREF_EVENT_R7_URL = `${PREF}/1089764.html`;
const ISAPO_JOSEI_URL = "https://www.ikiiki-iwate.com/737";
const ISAPO_JOSEI_ARCHIVE = "https://web.archive.org/web/20260719085804/https://www.ikiiki-iwate.com/737";
const ESTAT = "https://www.e-stat.go.jp/stat-search/files?stat_infid=";
const VITAL_2025_URL = `${ESTAT}000040503595`;
const VITAL_2019_URL = `${ESTAT}000031981459`;
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（03岩手県）から転記（各年・件数）
const trend = [
  { year: 2019, morioka: 1344, divorce: 446, birth: 2004, iwate: 4489 },
  { year: 2020, morioka: 1184, divorce: 430, birth: 1873, iwate: 3918 },
  { year: 2021, morioka: 1116, divorce: 368, birth: 1938, iwate: 3673 },
  { year: 2022, morioka: 1094, divorce: 364, birth: 1710, iwate: 3508 },
  { year: 2023, morioka: 1022, divorce: 377, birth: 1596, iwate: 3376 },
  { year: 2024, morioka: 946, divorce: 359, birth: 1480, iwate: 3284 },
  { year: 2025, morioka: 1021, divorce: 458, birth: 1462, iwate: 3234 },
];

// 同 2025年（盛岡市と隣接する市町・岩手県）
const area2025 = [
  { area: "盛岡市", marriage: 1021, divorce: 458 },
  { area: "滝沢市", marriage: 149, divorce: 75 },
  { area: "矢巾町", marriage: 102, divorce: 31 },
  { area: "紫波町", marriage: 100, divorce: 46 },
  { area: "岩手県", marriage: 3234, divorce: 1494 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", mM: "69.7%", mF: "61.5%", pM: "71.0%", pF: "58.9%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", mM: "47.2%", mF: "37.3%", pM: "50.6%", pF: "34.7%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", mM: "34.2%", mF: "27.7%", pM: "38.2%", pF: "24.4%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", mM: "28.5%", mF: "21.0%", pM: "32.5%", pF: "19.7%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", mM: "26.1%", mF: "19.5%", pM: "29.9%", pF: "17.4%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 盛岡市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [4317, 3187, 2680];
const unmarriedFemale = [3923, 2684, 2356];

// 盛岡であい応援プロジェクト 令和7年度活動報告書（5〜12月分）のシンプルトークマッチング（会場はいずれもアイーナ）
const talkEvents = [
  { date: "2025年9月23日（火・祝）午前", target: "盛岡市内在住・在勤の40歳以上の男性／40歳以上の女性", apply: "男性15名・女性4名", join: "男性5名・女性4名", match: "のべ2組" },
  { date: "2025年9月23日（火・祝）午後", target: "盛岡市内在住・在勤の25〜39歳の男性／25〜39歳の女性", apply: "男性12名・女性7名", join: "男性10名・女性7名", match: "のべ8組" },
  { date: "2025年11月16日（日）午前", target: "40歳以上（男性は盛岡市内在住・在勤の方を優先）", apply: "男性17名・女性4名", join: "男性4名・女性3名", match: "のべ2組" },
  { date: "2025年11月16日（日）午後", target: "25〜39歳（男性は盛岡市内在住・在勤の方を優先）", apply: "男性7名・女性4名", join: "男性4名・女性4名", match: "のべ2組" },
];
const talkApply = { men: 51, women: 19 };
const talkJoin = { men: 23, women: 18 };

export const metadata: Metadata = {
  title: "盛岡市の婚活支援｜i-サポ盛岡と市の補助事業の出会いイベント、婚姻件数1,021件（2025年）",
  description:
    "盛岡市の婚活支援を公式資料で整理しています。i-サポ盛岡（登録料1万円・2年有効）、市が補助する「盛岡であい応援プロジェクト」の相談会・マッチングイベントの実績、登録料助成と新婚補助の実施状況、婚姻件数と未婚率をまとめています。",
  alternates: { canonical: "/knowledge/morioka/" },
};

const faqs = [
  {
    q: "盛岡市に市営の結婚相談所はありますか？",
    a: "2026年12月7日時点で、盛岡市の公式サイトの「結婚支援」カテゴリに掲載されているのは、岩手県の「“いきいき岩手”結婚サポートセンター（i-サポ）」の案内1件で、市が運営する結婚相談所の案内は確認できませんでした。市は、こども・子育て支援事業の補助金により、いわて結婚支援センターが実施する「盛岡であい応援プロジェクト」（結婚相談会やマッチングイベントなど）を支援しています（令和8年度の補助額は470,000円）。担当は子ども未来部 子ども青少年課（019-613-8354）です。",
  },
  {
    q: "盛岡市はi-サポの登録料を助成していますか？",
    a: "当サイトでは、2026年12月7日時点で、盛岡市が登録料を助成しているという案内を確認できませんでした。盛岡市のi-サポ紹介ページには入会登録料1万円（登録から2年間有効）と記載されていますが、助成の記載はありません。また、i-サポが2026年1月16日に掲載した「入会登録料の補助実施市町村のお知らせ」（i-サポのサイトがメンテナンス中のため、2026年7月19日の保存版で確認）の一覧にも盛岡市は含まれていません。一覧には隣接する滝沢市・矢巾町・雫石町などが掲載されていますが、助成の条件は各市町村に住民登録をしていることです。最新の取扱いは、i-サポ盛岡（019-601-9955）か市の子ども青少年課にご確認ください。",
  },
  {
    q: "盛岡市に結婚新生活支援の補助金はありますか？",
    a: "岩手県が2026年12月2日に更新した「結婚新生活支援事業」のページでは、令和8年度の実施市町村は30市町村で、盛岡市は含まれていません。当サイトが2026年12月7日に盛岡市の公式サイトを確認した範囲でも、結婚新生活支援の案内は見つかりませんでした。隣接する紫波町・矢巾町・雫石町・岩手町・八幡平市は実施市町村に含まれており、夫婦ともに39歳以下の世帯は上限30万円、夫婦ともに29歳以下の世帯は上限70万円（県独自の上乗せ10万円を含む）が目安です。新居の場所を検討している方は、各町の窓口で要件をご確認ください。",
  },
  {
    q: "盛岡市内では、どのような婚活イベントが開かれていますか？",
    a: "市が補助する「盛岡であい応援プロジェクト」では、令和7年度（2025年5〜12月）に、盛岡市内在住・在勤の20歳以上の方を対象とした個別面談型の「はーとふる結婚相談会」（1人45分・完全予約制）を6回、アイーナでの「シンプルトークマッチング」を4回、南昌荘での交流会を1回開催しています。シンプルトークマッチングは25〜39歳と40歳以上に分けて開かれ、4回の参加者は男性23名・女性18名、マッチングはのべ14組でした。このほか、岩手県主催の縁結びイベントが2025年12月7日にベルヴィ盛岡で開かれ、男性43名・女性27名が参加しています。令和8年度の日程は、当サイトでは公式サイトで確認できませんでした（2026年12月7日時点）。",
  },
  {
    q: "盛岡市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、盛岡市の婚姻件数は2019年の1,344件から2025年は1,021件となり、6年間で約24.0%減少しました（当サイト算出）。同じ期間の岩手県全体の減少率は約28.0%で、盛岡市の減り方は県全体より小さくなっています。2024年の946件から2025年は1,021件に増えており、2025年の盛岡市の婚姻件数は岩手県全体の約31.6%にあたります。",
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
  headline: "盛岡市で婚活をする方へ：i-サポ盛岡、市が補助する「盛岡であい応援プロジェクト」の相談会・マッチングイベント、登録料助成と新婚補助の状況、婚姻件数と未婚率",
  description:
    "盛岡市の結婚支援（i-サポ盛岡の案内、市のこども・子育て支援事業として補助されている「盛岡であい応援プロジェクト」の令和7年度の実績）、i-サポ登録料助成と結婚新生活支援事業の実施状況、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/morioka/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "盛岡市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/morioka/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeMorioka() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const prev = trend[trend.length - 2];
  const moriokaDrop = pct(first.morioka, last.morioka);
  const iwateDrop = pct(first.iwate, last.iwate);
  const share = ((last.morioka / last.iwate) * 100).toFixed(1);
  const yoy = (((last.morioka - prev.morioka) / prev.morioka) * 100).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(2);
  const applyRatio = (talkApply.men / talkApply.women).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "盛岡市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          盛岡市で婚活をする方へ：i-サポ盛岡、市が補助する「盛岡であい応援プロジェクト」の相談会・マッチングイベント、登録料助成と新婚補助の状況、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月7日（盛岡市の結婚支援・こども・子育て支援事業・活動報告書、岩手県のi-サポ登録料助成・結婚新生活支援事業・県主催イベントは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <CenterStopNotice center="iwate" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />盛岡市の公的な婚活支援は、県のi-サポ盛岡と、市が補助する民間団体の出会い支援事業が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年12月7日時点で、<strong>盛岡市が運営する結婚相談所の案内は確認できませんでした</strong>。市の「結婚支援」カテゴリに掲載されているのは、県の<strong>i-サポ</strong>（盛岡市菜園に「i-サポ盛岡」があり、入会登録料1万円・登録から2年間有効）の案内です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市は、いわて結婚支援センターの<strong>「盛岡であい応援プロジェクト」</strong>に補助しています（令和8年度470,000円・令和7年度1,272,000円）。令和7年度は、市内在住・在勤者向けの個別相談会6回、25〜39歳・40歳以上に分けたマッチングイベント4回などが開かれました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県内30市町村が実施している<strong>i-サポ登録料の助成</strong>と<strong>結婚新生活支援事業</strong>は、いずれも盛岡市での実施を確認できませんでした。隣接する矢巾町・雫石町・岩手町・八幡平市は両方の実施市町村に含まれています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>盛岡市の婚姻件数は2019年の<strong>{first.morioka.toLocaleString("ja-JP")}件から2025年は{last.morioka.toLocaleString("ja-JP")}件</strong>（約{moriokaDrop}%減）で、県全体（約{iwateDrop}%減）より減り方は小さくなっています。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">盛岡市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              盛岡市では、子ども未来部 子ども青少年課が結婚支援を担当しています。市と岩手県の公式サイトに掲載されている内容を、当サイトで2026年12月7日に確認し、次のとおり整理しました。i-サポの料金・入会条件・会員数などの詳細は、<Link href="/knowledge/iwate/" className="text-[#A08447] underline">岩手県の婚活支援（i-サポ）</Link>で解説しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用</th><th className={th}>盛岡市民の利用条件・状況</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={MORIOKA_ISAPO_URL} {...ext}>i-サポ盛岡</a><br />公益財団法人いきいき岩手支援財団（県・県内全市町村と連携）</td><td className={td}>会員登録制で1対1の出会いを提供。所在地は盛岡市菜園1-3-6 農林会館6階（019-601-9955）。予約制</td><td className={td}>入会登録料1万円（登録から2年間有効）</td><td className={td}>県内在住・在勤などの20歳以上の独身の方。盛岡市による登録料助成は確認できず</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={R8_URL} {...ext}>盛岡であい応援プロジェクト</a><br />いわて結婚支援センター（市のこども・子育て支援事業として補助）</td><td className={td}>結婚相談会、マッチングイベント、企業・団体との連携、紹介による1対1の出会い（盛岡であいマッチング紹介制度）</td><td className={td}>参加費は活動報告書に記載なし</td><td className={td}>相談会は盛岡市内在住・在勤の20歳以上。イベントは回ごとに年齢・居住地の条件あり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_EVENT_R7_URL} {...ext}>県主催の縁結びイベント（県央エリア）</a><br />岩手県</td><td className={td}>2025年12月7日にベルヴィ盛岡で「クリスマス スイーツブッフェde交流会」を開催</td><td className={td}>当サイトでは確認できず</td><td className={td}>男性43名・女性27名が参加し、27組が成立（重複あり）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_SHINSEIKATSU_URL} {...ext}>結婚新生活支援事業</a><br />岩手県・実施市町村</td><td className={td}>新婚世帯の住居費・引越費用などを補助</td><td className={td}>上限30万円（夫婦ともに29歳以下は上限70万円）</td><td className={td}>令和8年度の実施30市町村に盛岡市は含まれていない</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              盛岡市の公式サイトは2026年10月1日にリニューアルされ、ページのアドレスが変わっています。当サイトでは、新しいサイトのサイトマップに掲載された約13,000ページのうち、くらし・子育て・市政・健康福祉・よくある質問などの階層を2026年12月7日に取得し、「結婚新生活」の語を含むページや、i-サポ登録料の助成を案内するページがないことを確認しました。今後、市が新たな制度を設ける可能性もあるため、利用前に市の子ども青少年課（019-613-8354）へご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KEKKON_CAT_URL} {...ext}>盛岡市「結婚支援」</a>・<a href={MORIOKA_ISAPO_URL} {...ext}>「“いきいき岩手”結婚サポートセンター『i‐サポ』」（令和6年7月22日更新）</a>・<a href={R8_URL} {...ext}>「令和8年度盛岡市こども・子育て支援事業が決定しました」（令和8年11月19日更新）</a>・<a href={PREF_ISAPO_URL} {...ext}>岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』」</a>・<a href={PREF_EVENT_R7_URL} {...ext}>「令和7年度 県主催～縁結びイベントのお知らせ～」（令和8年2月16日更新）</a>・<a href={PREF_SHINSEIKATSU_URL} {...ext}>「結婚新生活支援事業」（令和8年12月2日更新）</a>（いずれも2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">市が補助する「盛岡であい応援プロジェクト」の令和7年度の実績</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              盛岡であい応援プロジェクトは、盛岡市のこども・子育て支援事業（市が民間団体の活動に補助する制度）として、いわて結婚支援センターが実施している事業です。市の資料では「結婚相談会や各種マッチングイベントなどを通して、婚活力の向上と婚活の悩みや不安の解消を図るとともに、出会いの機会を創出する」と説明されています。補助額は令和7年度が1,272,000円、令和8年度が470,000円です。市が2026年2月16日に公開した中間実績報告（2025年5〜12月分）の活動報告書から、主な取組みを整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>取組み</th><th className={th}>内容</th><th className={th}>実績（2025年5〜12月）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>はーとふる結婚相談会（独身者向け）</td><td className={td}>盛岡市内在住・在勤の20歳以上の方を対象とした個別面談型の相談会。完全予約制で1人45分。会場はアイーナ、プラザおでって、都南公民館、渋民公民館</td><td className={td}>2025年7月〜12月に6回。申込21名（男性10名・女性11名）、参加13名（男性9名・女性4名）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>はーとふる結婚相談会（家族向け）</td><td className={td}>結婚を希望する独身者の家族を対象とした個別面談型の相談会（1人45分・完全予約制）</td><td className={td}>2025年9月27日に2組4名が参加。11月8日の回は申込みがなく2026年1月17日に延期</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>シンプルトークマッチング</td><td className={td}>1対1のトークと、お題を設けた価値観トークを中心とする2時間のマッチングイベント。マッチングした人は会場で連絡先を交換</td><td className={td}>4回（下表）。参加41名、マッチングのべ14組</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>もりおか魅力探求交流会 in 南昌荘</td><td className={td}>2025年11月2日。25〜45歳の独身の方（男性は盛岡市内在住・在勤の方を優先）。弁当・そば・抹茶などを楽しみながら交流</td><td className={td}>申込23名（男性10名・女性13名）、参加16名（男性8名・女性8名）、マッチングのべ8組</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>盛岡であい応援団</td><td className={td}>市内の出会い応援事業所を登録認定する仕組みとして創設</td><td className={td}>登録事業所数の記載なし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>盛岡であいマッチング紹介制度</td><td className={td}>盛岡市在住・在勤の方、または結婚後にお相手と盛岡市内に居住できる、20歳以上49歳未満の方を対象に、紹介による1対1の出会いを提供</td><td className={td}>申請者 男性6名・女性7名</td></tr>
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日（会場：アイーナ）</th><th className={th}>対象</th><th className={th}>申込</th><th className={th}>参加</th><th className={th}>マッチング</th></tr></thead>
                <tbody>
                  {talkEvents.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top"><td className={td}>{e.date}</td><td className={td}>{e.target}</td><td className={td}>{e.apply}</td><td className={td}>{e.join}</td><td className={td}>{e.match}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              シンプルトークマッチング4回の申込者は男性{talkApply.men}名・女性{talkApply.women}名で、申込みの段階では男性が女性の約{applyRatio}倍でした（当サイト算出）。参加者は男性{talkJoin.men}名・女性{talkJoin.women}名で、男性は申込者の半数以下、女性は申込者のほぼ全員が参加しています。申込者と参加者の差が生じた理由は活動報告書に記載されていません。40歳以上の回は女性の申込みが各回4名で、男女の申込数の差は25〜39歳の回より大きくなっています。
            </p>
            <p>
              活動報告書には、2026年1月18日に盛岡八幡宮での交流会、2026年1月〜3月に独身者向け相談会3回（アイーナ）などが予定として記載されています。令和8年度の開催日程と参加費、申込方法は、2026年12月7日時点で盛岡市の公式サイトでは確認できませんでした。なお、マッチング組数はイベント当日の数で、交際や成婚の数ではありません。
            </p>
            <p>
              市は令和8年度のこども・子育て支援事業の募集でも、対象とする活動の一つに「結婚支援に係る活動等」（出会いの場の創出、マッチングサポーターの育成活動など）を挙げています。また、令和2〜4年度には、市の公募型協働推進事業として（一社）日本結婚支援協会の「もりおか結婚支援ボランティア情報交換会・マッチングサポート事業」が採択されていました（令和3年度46万4千円、令和4年度50万円）。同事業は、令和5〜7年度の実施事業一覧には掲載されていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={R8_URL} {...ext}>盛岡市「令和8年度盛岡市こども・子育て支援事業が決定しました」（令和8年11月19日更新）</a>・<a href={R7_URL} {...ext}>「令和7年度盛岡市こども・子育て支援事業が決定しました」（令和7年7月16日更新）</a>・<a href={R7_REPORT_URL} {...ext}>「令和7年度中間実績報告（5月～12月）」（令和8年2月16日更新）</a>掲載の<a href={R7_REPORT_PDF} {...ext}>いわて結婚支援センター 活動報告書（PDF）</a>・<a href={R8_BOSHU_URL} {...ext}>「令和8年度盛岡市こども・子育て支援事業を募集します」（令和8年10月5日更新）</a>・<a href={KYODO_URL} {...ext}>「公募型協働推進事業（テーマ設定型事業）の実績」（令和8年9月25日更新）</a>（いずれも2026年12月7日確認）。参加者アンケートの内容は掲載していません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">i-サポの登録料助成と結婚新生活支援：盛岡市と隣接市町の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              岩手県によると、i-サポの登録料は県内30市町村が全額または半額を助成しており（令和7年10月1日現在）、結婚新生活支援事業も令和8年度は30市町村が実施しています。県内の33市町村のうち、盛岡市はどちらの実施市町村にも掲載がありません。盛岡市と隣接する市町の状況は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市町</th><th className={th}>i-サポ登録料の助成（i-サポの一覧）</th><th className={th}>結婚新生活支援事業（令和8年度）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>盛岡市</td><td className={td}>掲載なし（市の公式サイトにも記載なし）</td><td className={td}>実施市町村に含まれていない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>滝沢市</td><td className={td}>掲載あり</td><td className={td}>実施市町村に含まれていない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>矢巾町</td><td className={td}>掲載あり</td><td className={td}>実施</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>紫波町</td><td className={td}>掲載なし</td><td className={td}>実施</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>雫石町</td><td className={td}>掲載あり</td><td className={td}>実施</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>岩手町</td><td className={td}>掲載あり</td><td className={td}>実施</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>八幡平市</td><td className={td}>掲載あり</td><td className={td}>実施</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              i-サポの助成市町村の一覧は、i-サポが2026年1月16日に掲載した「入会登録料の補助実施市町村のお知らせ」によるものです。i-サポの公式サイトは2026年12月7日時点でメンテナンス中のため、当サイトではInternet Archiveに保存された2026年7月19日時点のページで内容を確認しました。助成の条件は「下記の市町村に住民登録をしている方」とされており、盛岡市に住民登録がある方は、隣接市町の助成の対象にはなりません。
            </p>
            <p>
              結婚新生活支援事業は、令和8年1月1日〜令和9年3月31日に入籍し、夫婦の所得の合計が500万円未満、夫婦ともに婚姻日の年齢が39歳以下などの要件を満たす世帯が対象で、申請先はお住まいの市町村です。結婚後の住まいを盛岡市外で検討している方は、転居先の市町村の要件を確認するのが目安です。制度の詳細は<Link href="/knowledge/iwate/" className="text-[#A08447] underline">岩手県の婚活支援（i-サポ）</Link>のページでも整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_JOSEI_URL} {...ext}>岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』登録料助成について」（令和7年10月24日更新）</a>・<a href={ISAPO_JOSEI_URL} {...ext}>i-サポ「入会登録料の補助実施市町村のお知らせ」（2026年1月16日）</a>（<a href={ISAPO_JOSEI_ARCHIVE} {...ext}>2026年7月19日の保存版</a>で確認）・<a href={PREF_SHINSEIKATSU_URL} {...ext}>岩手県「結婚新生活支援事業」（令和8年12月2日更新）</a>・<a href={MORIOKA_ISAPO_URL} {...ext}>盛岡市「“いきいき岩手”結婚サポートセンター『i‐サポ』」</a>（いずれも2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">盛岡市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、盛岡市の婚姻件数・離婚件数・出生数と、岩手県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>盛岡市 婚姻件数</th><th className={th}>盛岡市 離婚件数</th><th className={th}>盛岡市 出生数</th><th className={th}>岩手県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.morioka.toLocaleString("ja-JP")}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.iwate.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              盛岡市の婚姻件数は6年間で{(first.morioka - last.morioka).toLocaleString("ja-JP")}件、約{moriokaDrop}%減少しましたが、岩手県全体の減少率（約{iwateDrop}%）よりは小さくなっています（当サイト算出）。2024年の{prev.morioka}件から2025年は{last.morioka.toLocaleString("ja-JP")}件となり、前年より約{yoy}%増えました。2025年の{last.morioka.toLocaleString("ja-JP")}件は、1か月あたり約{(last.morioka / 12).toFixed(0)}件に相当します。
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
              2025年の盛岡市の婚姻件数は岩手県全体の約{share}%を占めます（当サイト算出）。婚姻件数は年齢構成や転入・転出などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（03岩手県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月7日確認）。増減率・割合・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">盛岡市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>盛岡市 男性</th><th className={th}>盛岡市 女性</th><th className={th}>岩手県 男性</th><th className={th}>岩手県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.mM}</td><td className={td}>{c.mF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。盛岡市の女性の未婚率は30歳以上のすべての年代で岩手県・全国を上回り、たとえば30〜34歳は37.3%（岩手県34.7%・全国35.2%）です。25〜29歳は61.5%で、岩手県（58.9%）より高く全国（62.4%）より低い水準です。一方、男性は25〜49歳のすべての年代で岩手県を下回り、30〜34歳は47.2%（岩手県50.6%・全国47.4%）でした。
            </p>
            <p>
              未婚者の人数で見ると、盛岡市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。県全体では男性の未婚率が女性を大きく上回るのに対し、盛岡市は男女の差が比較的小さいことが特徴です。ただし、上記の婚活イベントの申込みでは男性が多い傾向がみられるため、統計上の未婚者の構成と、婚活サービスに登録・参加している方の構成は一致しない点に注意が必要です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月7日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/iwate/" className="text-[#A08447] underline">i-サポ（i-サポ盛岡）</Link>・盛岡市民</td><td className={td}>入会登録料1万円（登録から2年間有効。市の助成は確認できず）</td><td className={td}>マッチングシステムによる検索と1対1のお見合い</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>盛岡であい応援プロジェクトの相談会・イベント</td><td className={td}>活動報告書に参加費の記載なし。各回の募集時にご確認ください</td><td className={td}>個別相談、イベントでのマッチング、紹介制度</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、i-サポと市が補助する相談会・イベントが選択肢になります。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所が選択肢です。i-サポの会員数や男女比は<Link href="/knowledge/iwate/" className="underline">岩手県の婚活支援</Link>で整理しており、公的センターと民間の結婚相談所を併用する方法もあります。選び方は<Link href="/knowledge/how-to-choose/" className="underline">結婚相談所の選び方</Link>、入会から成婚までの流れは<Link href="/knowledge/flow/" className="underline">結婚相談所の流れ</Link>で解説しています。
            </p>
            <p>
              当サイトのデータベースには、2026年12月7日時点で盛岡市内の結婚相談所の店舗は掲載しておりません。オンラインでの面談やお見合いに対応している結婚相談所もあるため、各社の料金は<Link href="/compare/" className="underline">料金比較</Link>で、対応地域は各社の公式サイトでご確認ください。近隣のエリアの店舗は<Link href="/area/sendai/" className="underline">仙台の結婚相談所</Link>に掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。i-サポと盛岡であい応援プロジェクトの内容は、盛岡市・岩手県の公式サイトで2026年12月7日に確認したものです。料金や制度の内容は変更される場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kurume/" className={pill}>久留米市の婚活支援</Link>
            <Link href="/knowledge/hakodate/" className={pill}>函館市の婚活支援</Link>
            <Link href="/knowledge/yonago/" className={pill}>米子市の婚活支援</Link>
            <Link href="/knowledge/dairi-konkatsu/" className={pill}>代理婚活（親の代理お見合い）</Link>
            <Link href="/knowledge/iwate/" className={pill}>岩手県の婚活支援（i-サポ）</Link>
            <Link href="/knowledge/ichinoseki/" className={pill}>一関市の婚活支援</Link>
            <Link href="/knowledge/sendai/" className={pill}>仙台の婚活支援（みやマリ！・仙台市）</Link>
            <Link href="/knowledge/hachinohe/" className={pill}>八戸市の婚活支援</Link>
            <Link href="/knowledge/aomori/" className={pill}>青森県の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/akita/" className={pill}>あきた結婚支援センター（秋田県）</Link>
            <Link href="/area/sendai/" className={pill}>仙台の結婚相談所</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-18 確認）。
// ・横須賀市結婚新生活支援補助金（2026年1月1日〜2027年2月25日に婚姻・パートナーシップ宣誓／2人とも49歳以下／合計所得500万円未満／
//   上限 29歳以下60万円・39歳以下30万円・49歳以下20万円／39歳以下の夫婦は講座の受講または相談が必須／3年以上居住の意思／
//   対象経費は2026年4月〜2027年2月25日に支払った住宅購入・賃貸・リフォーム・引越し費用／受付 2026年4月1日〜2027年2月25日／英語版チラシあり／問合せ 企画調整課 046-822-8131）：
//   横須賀市「【令和8年度】結婚新生活支援事業」（更新日 2026年8月6日）
// ・新婚世帯への経済的補助を行う県内13市町村（横須賀市の上限60万円）：恋カナ！「市町村の結婚支援に関する情報 新婚世帯等への経済的補助事業」と横須賀市の個別ページ
// ・出会いのイベント・セミナーを掲載する市町村が相模原市・三浦市・秦野市・厚木市で、横須賀市の掲載がないこと：恋カナ！「市町村の結婚支援に関する情報 出会いのイベント・セミナー」
// ・横須賀市の令和8年度の地域少子化対策重点推進事業（結婚新生活支援事業の広報、子育て応援サイトのリニューアル）：神奈川県「令和8年度実施事業」（更新日 2026年7月2日）
// ・三浦市の婚活イベント（男性は三浦市在住に限る）：恋カナ！ 三浦市の各イベントページ
// ・恋カナ！の婚活イベント（県主催・JTB横浜支店が運営）：一覧（令和7・8年度）と「令和5年度」「令和6年度」の一覧から開催地を集計（オンライン開催を除き、午前・午後の部は1回として数えた）。
//   元の行は koikana_events_r5_r8.csv。横須賀市内の回の詳細：detail_2026_06（2026年10月4日）・report2026_06・detail_2025_04（2025年9月7日）
// ・募集中の近隣の回：detail_2026_13（逗子 2027年1月16日）・detail_2026_15（川崎 2027年2月20日）・detail_2026_14（二宮 2027年1月24日）
// ・結婚祝い金（恋カナ！のイベントで成婚・3万円／顔写真付き8万円）：恋カナ！「結婚祝い金について」
// ・市内の相談所5件・所在地・料金プラン：IBJ「神奈川県横須賀市のおすすめ結婚相談所一覧」と各相談所ページ。公式料金との照合：
//   pacific-bridal.com/service-price・musubiya-yk.com・espoir-yokosuka.com/plan・smiley-kanagawa.com/service（Peaceful Marriage は料金ページが404）
//   1年総額 = 初期費用 + 月会費×12 + 成婚料（当サイト算出。お見合い料・更新料・オプションは含まない）。元の行は agencies_ibj_yokosuka_20261218.csv
// ・婚姻件数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（14神奈川県）
//   e-Stat statInfId 2019=000031981470 / 2020=000032118493 / 2021=000032235734 / 2022=000040101487 / 2023=000040207080 / 2024=000040320342 / 2025=000040503606
//   横浜市は18区の合計。減少率と県内19市の順位は当サイト算出（元の行は marriages_2019_2025.csv）
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出（census_mikon_rates.csv）
// ・民間の相談所の全国比較：当サイト /knowledge/cost/ の24社・中央値399,200円

const CITY_SUBSIDY_URL = "https://www.city.yokosuka.kanagawa.jp/0810/kekkonshien.html";
const KOIKANA = "https://www.pref.kanagawa.jp/osirase/0214/koikana";
const KOIKANA_TOP_URL = `${KOIKANA}/`;
const KOIKANA_EVENT_URL = `${KOIKANA}/event/`;
const KOIKANA_R5_URL = `${KOIKANA}/event/list_reiwa5.html`;
const KOIKANA_R6_URL = `${KOIKANA}/event/list_reiwa6.html`;
const KOIKANA_SUPPORT_URL = `${KOIKANA}/support/`;
const KOIKANA_SUBSIDY_URL = `${KOIKANA}/support/list02.html`;
const KOIKANA_YOKOSUKA_URL = `${KOIKANA}/support/yokosuka_2026.html`;
const KOIKANA_MIURA_URL = `${KOIKANA}/support/miura_event_2026_03.html`;
const KOIKANA_OIWAI_URL = `${KOIKANA}/oiwaikin/`;
const EV_YOKOSUKA_2026_URL = `${KOIKANA}/event/detail_2026_06.html`;
const REPORT_YOKOSUKA_2026_URL = `${KOIKANA}/event/report2026_06.html`;
const EV_YOKOSUKA_2025_URL = `${KOIKANA}/event/detail_2025_04.html`;
const EV_ZUSHI_URL = `${KOIKANA}/event/detail_2026_13.html`;
const EV_NINOMIYA_URL = `${KOIKANA}/event/detail_2026_14.html`;
const EV_KAWASAKI_URL = `${KOIKANA}/event/detail_2026_15.html`;
const PREF_JIGYOU_URL = "https://www.pref.kanagawa.jp/docs/sy8/cnt/shousikataisaku/shousikataisaku-jigyou.html";
const IBJ_YOKOSUKA_URL = "https://www.ibjapan.com/area/kanagawa/yokosuka/";
const ibj = (id: string) => `https://www.ibjapan.com/area/kanagawa/${id}/`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503606";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981470";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 横須賀市結婚新生活支援補助金（令和8年度）の上限額
const subsidy = [
  { age: "2人とも29歳以下", cap: "60万円" },
  { age: "2人とも39歳以下", cap: "30万円" },
  { age: "2人とも49歳以下", cap: "20万円" },
];

// 恋カナ！の一覧に載った横須賀市内開催の回（令和5〜8年度）
const koikanaYokosuka = [
  { date: "2023年8月19日（土）", title: "ソレイユの丘でラブミーティング", place: "長井海の手公園 ソレイユの丘", state: "開催中止", href: KOIKANA_R5_URL },
  { date: "2024年2月10日（土）", title: "ソレイユの丘で春の婚活TIME", place: "長井海の手公園 ソレイユの丘", state: "終了", href: KOIKANA_R5_URL },
  { date: "2024年12月7日（土）", title: "共家事コン！パン作り編", place: "長井海の手公園 ソレイユの丘", state: "終了", href: KOIKANA_R6_URL },
  { date: "2025年9月7日（日）", title: "もふもふ&ひんやりスイート婚活（25〜39歳・2,500円・男女各21名）", place: "ソレイユの丘（三崎口駅からバス）", state: "終了", href: EV_YOKOSUKA_2025_URL },
  { date: "2026年10月4日（日）", title: "恋のモルック対決（27〜38歳・1,500円・男女各25名）", place: "生涯学習センター（まなびかん）", state: "終了", href: EV_YOKOSUKA_2026_URL },
];

// 12月18日時点で募集中の県の回（横須賀市から通える範囲）
const upcoming = [
  { date: "2027年1月16日（土）", place: "逗子市（リビエラ逗子マリーナ）", cond: "22〜35歳・3,000円・男女各20名（初参加の優先枠あり）", due: "1月6日 14時", href: EV_ZUSHI_URL },
  { date: "2027年1月24日（日）", place: "二宮町（AT TERRACE ninomiya）", cond: "30〜45歳・3,800円・男女各25名", due: "1月8日 14時", href: EV_NINOMIYA_URL },
  { date: "2027年2月20日（土）", place: "川崎市宮前区（セレサモス宮前店）", cond: "28〜39歳・3,000円・男女各18名", due: "2月5日 14時", href: EV_KAWASAKI_URL },
];

// IBJの横須賀市のページに掲載された5件（2026-12-18）。料金は各相談所ページの標準的なプラン（税込）
const agencies = [
  { name: "結び家よこすか", id: "68453", access: "記載なし（大滝町近辺）", plan: "スタンダードコース", init: 77000, month: 15000, fee: 150000, official: "一致（入会金55,000円＋登録料22,000円）" },
  { name: "smiley", id: "44088", access: "横須賀中央駅 徒歩5分（YRP野比駅 徒歩6分にも相談所）", plan: "スタンダードプラン", init: 66000, month: 13000, fee: 200000, official: "一致（別に更新料5,000円/回）" },
  { name: "Pacific Bridal", id: "09439", access: "横須賀中央駅 徒歩4分", plan: "安心サポートプラン", init: 110000, month: 11000, fee: 220000, official: "一致" },
  { name: "ヨコスカ中央ブライダル", id: "87909", access: "横須賀中央駅 徒歩1分", plan: "スタンダードコース", init: 95000, month: 12000, fee: 280000, official: "一致（入会金40,000円＋登録料55,000円）" },
  { name: "Peaceful Marriage", id: "81210", access: "記載なし（追浜東町近辺・店舗なし）", plan: "【整縁】プラン（女性限定）", init: 396000, month: 33000, fee: 330000, official: "公式の料金ページを表示できず未照合" },
];

// 同ページの年齢限定プラン
const youngPlans = [
  { name: "結び家よこすか", plan: "20代応援プラン", init: 62000, month: 11000, fee: 150000 },
  { name: "Pacific Bridal", plan: "U29応援サポートプラン（18〜29歳）", init: 77000, month: 7700, fee: 220000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（14神奈川県）の婚姻件数
const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
const marriages = [
  { area: "横須賀市", v: [1497, 1362, 1215, 1257, 1169, 1181, 1233] },
  { area: "逗子市", v: [214, 162, 192, 178, 164, 160, 148] },
  { area: "三浦市", v: [113, 103, 84, 93, 72, 65, 72] },
  { area: "葉山町", v: [76, 72, 73, 60, 65, 52, 54] },
  { area: "横浜市（18区の合計）", v: [18637, 16100, 15746, 16339, 15648, 16042, 16418] },
  { area: "神奈川県", v: [45922, 39641, 38664, 40191, 38176, 39586, 40263] },
];

// 令和2年国勢調査 第4-3表から算出
const census = [
  { age: "25〜29歳", uM: 7003, uF: 4693, aM: "79.2%", aF: "65.4%", pM: "75.8%", pF: "65.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 5162, uF: 3033, aM: "55.5%", aF: "38.4%", pM: "48.6%", pF: "35.7%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 4389, uF: 2429, aM: "42.5%", aF: "26.1%", pM: "34.9%", pF: "23.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 4504, uF: 2393, aM: "36.1%", aF: "20.9%", pM: "29.1%", pF: "18.6%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 5566, uF: 2820, aM: "35.0%", aF: "18.9%", pM: "28.1%", pF: "17.0%", jM: "27.2%", jF: "17.6%" },
];

export const metadata: Metadata = {
  title: "横須賀市の婚活｜新婚の住宅費補助は最大60万円、市内の結婚相談所5件の1年総額は407,000円から",
  description:
    "横須賀市で婚活をする方に向けて、市の結婚新生活支援補助金（最大60万円・2027年2月25日締切）、県の恋カナ！の市内開催イベント、IBJに掲載された市内の結婚相談所5件の料金、婚姻件数と未婚率を公式情報と統計で整理しています。",
  alternates: { canonical: "/knowledge/yokosuka/" },
};

const faqs = [
  {
    q: "横須賀市は婚活イベントを開いていますか？",
    a: "2026年12月18日時点で、横須賀市の公式サイトと、県の恋カナ！に掲載されている「市町村の結婚支援情報（出会いのイベント・セミナー）」のどちらにも、横須賀市が主催する婚活イベントの案内はありません。市内では、神奈川県が主催する恋カナ！の婚活イベントが開かれており、直近は2026年10月4日に生涯学習センター（まなびかん）で開催されました。市が実施している結婚支援は、結婚後の住宅費などを補助する結婚新生活支援補助金です。",
  },
  {
    q: "横須賀市の結婚新生活支援補助金はいくらまで受け取れますか？",
    a: "婚姻日または宣誓日の年齢で上限額が決まり、2人とも29歳以下は60万円、39歳以下は30万円、49歳以下は20万円です。2026年1月1日から2027年2月25日までに婚姻またはパートナーシップ宣誓をし、2人の合計所得が500万円未満であることなどが条件です。39歳以下の夫婦は、指定の講座の受講（動画視聴）または相談が申請の前に必要です。申請の締切は2027年2月25日で、上限額が一律に支払われるのではなく、支払った住宅費などの実額に基づいて交付されます。",
  },
  {
    q: "横須賀市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの横須賀市のページに掲載されている5件について、標準的なプランの初期費用・月会費12か月分・成婚料を合計すると、女性限定の1件を除く4件は407,000円〜519,000円です。5件の中央値は462,000円で、当サイトが調べた全国22社の中央値399,200円を上回ります（当サイト算出・税込）。20代向けのプランでは344,000円の相談所もあります。お見合い料・更新料・オプションは含まないため、入会前に各相談所で最新の料金をご確認ください。",
  },
  {
    q: "横須賀市に住んでいても、ほかの市町の婚活イベントに参加できますか？",
    a: "恋カナ！の婚活イベントは神奈川県在住の方が対象のため、開催地を問わず申し込めます。2026年12月18日時点では、逗子市（2027年1月16日・22〜35歳）、二宮町（1月24日・30〜45歳）、川崎市（2月20日・28〜39歳）の3回が募集中です。三浦市の実行委員会が開く婚活イベントは、男性の参加者を三浦市在住の方に限っている回があり、女性には住所の条件が書かれていません。",
  },
  {
    q: "神奈川県の結婚支援で、システムの停止の影響はありますか？",
    a: "2026年12月に一部の県で結婚支援のマッチングシステムの停止が続いていますが、神奈川県の恋カナ！は会員登録制のお見合いシステムではなく、婚活イベントや市町村の支援情報の発信が中心です。恋カナ！のお知らせ欄は12月17日に新しいイベントの募集開始を掲載しており、停止の告知はありませんでした（2026年12月18日確認）。",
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
  headline: "横須賀市で婚活をする方へ：結婚新生活支援補助金、市内で開かれる県の婚活イベント、市内の結婚相談所5件の料金",
  description:
    "横須賀市の結婚新生活支援補助金の条件、恋カナ！の市内開催の婚活イベント、IBJに掲載された市内の結婚相談所5件の料金と所在地、婚姻件数と未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/yokosuka/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "横須賀市の婚活", item: "https://mu-su-bi-ba.com/knowledge/yokosuka/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tr = "border-t border-[#E5DCCF] align-top";
const note = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const total = (p: { init: number; month: number; fee: number }) => p.init + p.month * 12 + p.fee;
const change = (v: number[]) => (((v[0] - v[v.length - 1]) / v[0]) * 100).toFixed(1);

export default function KnowledgeYokosuka() {
  const totals = agencies.map(total).sort((a, b) => a - b);
  const median = totals[Math.floor(totals.length / 2)];
  const four = agencies.filter((a) => a.id !== "81210").map(total).sort((a, b) => a - b);
  const men = census.slice(0, 4).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(0, 4).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "横須賀市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          横須賀市で婚活をする方へ：結婚新生活支援補助金、市内で開かれる県の婚活イベント、市内の結婚相談所5件の料金
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月18日（補助金の条件・イベントの募集状況・相談所の料金は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />横須賀市の婚活は、県の婚活イベントと市内の結婚相談所が中心で、市は結婚後の住宅費を補助しています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>横須賀市が主催する婚活イベントの案内は、市と県の公式サイトに見当たりません。市内では<strong>県の恋カナ！の婚活イベントがほぼ年1回</strong>開かれ、直近は2026年10月4日（27〜38歳・1,500円）でした。現在募集中の県の回は、逗子市・二宮町・川崎市の3回です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚した後の新居の費用には、市の<strong>結婚新生活支援補助金（2人とも29歳以下は上限60万円）</strong>があります。2026年1月1日以降の婚姻が対象で、申請の締切は<strong>2027年2月25日</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJに掲載された<strong>市内の結婚相談所は5件</strong>です。標準的なプランの1年総額は、女性限定の1件を除くと<strong>{yen(four[0])}〜{yen(four[four.length - 1])}</strong>で、3件が横須賀中央駅から徒歩5分以内にあります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2020年の国勢調査では、市内の25〜44歳の未婚者は<strong>男性が女性の約{(men / women).toFixed(2)}倍</strong>で、神奈川県全体（約1.35倍）より男性に偏っています。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>横須賀市で利用できる婚活の場と費用</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場</th><th className={th}>費用</th><th className={th}>頻度・方法</th><th className={th}>利用の条件</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>恋カナ！の婚活イベント<br />（神奈川県主催）</td><td className={td}>1回1,500〜3,800円（2026年度の横須賀・逗子・二宮・川崎の回）</td><td className={td}>県内各地で年10回以上。横須賀市内はほぼ年1回</td><td className={td}>神奈川県在住の独身者。年齢は回ごとに指定</td></tr>
                  <tr className={tr}><td className={td}>三浦市の婚活イベント<br />（市の実行委員会）</td><td className={td}>1回2,000〜4,500円（2026年度の回）</td><td className={td}>2026年度は3回。いずれも募集を終了</td><td className={td}>男性は三浦市在住（農業者限定の回あり）</td></tr>
                  <tr className={tr}><td className={td}>市内の結婚相談所<br />（IBJ掲載の5件）</td><td className={td}>1年総額 {yen(four[0])}〜{yen(four[four.length - 1])}（女性限定の1件を除く）</td><td className={td}>カウンセラーの支援を受けながら連盟の会員とお見合い</td><td className={td}>相談所ごとの入会審査（独身証明書など）</td></tr>
                  <tr className={tr}><td className={td}>横須賀市結婚新生活支援補助金</td><td className={td}>上限20万〜60万円を補助</td><td className={td}>婚姻後に新居の費用を申請</td><td className={td}>2人とも49歳以下・合計所得500万円未満など</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={KOIKANA_EVENT_URL} {...ext}>恋カナ！「婚活イベント情報」</a>・<a href={KOIKANA_SUPPORT_URL} {...ext}>「市町村の結婚支援情報」</a>・<a href={IBJ_YOKOSUKA_URL} {...ext}>IBJ「神奈川県横須賀市の結婚相談所一覧」</a>・<a href={CITY_SUBSIDY_URL} {...ext}>横須賀市「結婚新生活支援事業」</a>（いずれも2026年12月18日確認）。1年総額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>横須賀市結婚新生活支援補助金（令和8年度）</h2>
          <div className={body}>
            <p>
              横須賀市は、結婚またはパートナーシップ宣誓をして市内で暮らし始める2人に、新居の費用の一部を補助しています。担当は経営企画部企画調整課で、上限額は婚姻日（宣誓日）時点の2人の年齢で決まります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚姻日（宣誓日）時点の年齢</th><th className={th}>補助上限額（1組あたり）</th></tr></thead>
                <tbody>
                  {subsidy.map((s) => (
                    <tr key={s.age} className={tr}><td className={td}>{s.age}</td><td className={`${td} font-medium`}>{s.cap}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-5 space-y-2">
              <li>対象：2026年1月1日〜2027年2月25日に婚姻届またはパートナーシップ宣誓証明が受理された2人。2人の合計所得が500万円未満（市は年収650万円前後を目安としています）で、3年以上市内に住む意思があること、市税の滞納がないことなどが条件です。</li>
              <li>対象経費：2026年4月〜2027年2月25日に支払った住宅の購入費（建物のみ）、家賃・敷金・礼金・仲介手数料、リフォーム費、引越し業者への費用。婚姻日からさかのぼって1年以上2人で住んでいる住宅は対象外です。</li>
              <li>講座・相談：令和8年4月以降の申請から、39歳以下の夫婦は指定の動画講座の視聴または妊娠・出産に関する相談が要件に加わりました。</li>
              <li>申請：電子申請・郵送・窓口（市役所1号館4階）で、締切は2027年2月25日（木）です。交付までは申請から約1か月とされています。英語版のチラシも用意されています。</li>
            </ul>
            <p>
              県の恋カナ！が掲載している新婚世帯への補助は県内13市町村で、上限60万円以上の制度を持つ市は横須賀市・三浦市・秦野市・南足柄市です。横須賀市の制度は、婚活の段階では使えませんが、結婚後に市内で住まいを借りる・買うことを考えている方には、費用を見積もる際の材料になります。
            </p>
            <p className={note}>出典：<a href={CITY_SUBSIDY_URL} {...ext}>横須賀市「【令和8年度】結婚新生活支援事業」（2026年8月6日更新）</a>・<a href={KOIKANA_YOKOSUKA_URL} {...ext}>恋カナ！「横須賀市 新婚世帯等への経済的補助事業」</a>・<a href={KOIKANA_SUBSIDY_URL} {...ext}>「新婚世帯等への経済的補助事業」一覧</a>（いずれも2026年12月18日確認）。問い合わせ先は企画調整課（046-822-8131）です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>横須賀市内で開かれた恋カナ！の婚活イベント</h2>
          <div className={body}>
            <p>
              当サイトでは、恋カナ！の婚活イベントの一覧（令和5年度〜令和8年度）に載っている開催地を数えました。オンライン開催を除き、午前・午後の部を1回とすると60回で、横須賀市内の回は5回です。横浜市（13回）に次いで、逗子市と並ぶ回数です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>催し</th><th className={th}>会場</th><th className={th}>状況</th></tr></thead>
                <tbody>
                  {koikanaYokosuka.map((e) => (
                    <tr key={e.date} className={tr}><td className={td}>{e.date}</td><td className={td}><a href={e.href} {...ext}>{e.title}</a></td><td className={td}>{e.place}</td><td className={td}>{e.state}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              5回のうち4回は、市の西側の長井にある長井海の手公園 ソレイユの丘が会場でした。2026年10月の回は、JR横須賀駅・京急逸見駅から徒歩5分の生涯学習センター（まなびかん）に移り、申込期間は開催のおよそ1か月前からの3週間、応募多数の場合は抽選でした。県のレポートによると、当日は自己紹介・モルック・1対1の会話の時間を経て、気になる相手を3人まで記入して結果が発表されました。
            </p>
            <p>
              2026年12月18日時点で、2027年に横須賀市内で開く回は掲載されていません。次の回の募集は、恋カナ！のお知らせ欄に掲載されます。恋カナ！の婚活イベントを通じて成婚した夫婦には、県から結婚祝い金（成婚レポートの作成で3万円、顔写真付きで8万円）が贈られます。
            </p>
            <p className={note}>出典：<a href={KOIKANA_EVENT_URL} {...ext}>恋カナ！「婚活イベント情報」（令和7・8年度）</a>・<a href={KOIKANA_R5_URL} {...ext}>「令和5年度」</a>・<a href={KOIKANA_R6_URL} {...ext}>「令和6年度」</a>・<a href={EV_YOKOSUKA_2026_URL} {...ext}>「恋のモルック対決」</a>・<a href={REPORT_YOKOSUKA_2026_URL} {...ext}>同イベントレポート</a>・<a href={KOIKANA_OIWAI_URL} {...ext}>「結婚祝い金について」</a>（いずれも2026年12月18日確認）。回数は当サイトが一覧から数えたものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>横須賀市から申し込める県の婚活イベント（2026年12月18日時点で募集中）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>開催地</th><th className={th}>対象・費用・定員</th><th className={th}>申込締切</th></tr></thead>
                <tbody>
                  {upcoming.map((u) => (
                    <tr key={u.date} className={tr}><td className={td}>{u.date}</td><td className={td}><a href={u.href} {...ext}>{u.place}</a></td><td className={td}>{u.cond}</td><td className={td}>{u.due}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              3回とも神奈川県在住の独身の方が対象で、応募が定員を超えた場合は抽選です。逗子市の回は、令和8年度の恋カナ！に初めて参加する方の優先枠（男女合計10名）があり、逗子駅東口・逗子・葉山駅北口から京急バスで会場へ向かいます。
            </p>
            <p>
              三浦市の実行委員会による婚活イベントは2026年度に3回開かれ、いずれも募集を終えています。男性の参加者を三浦市在住（うち1回は市内の農業者）に限る一方、女性の住所の条件は記載されていません。
            </p>
            <p className={note}>出典：恋カナ！<a href={EV_ZUSHI_URL} {...ext}>「ハーバリウムボールペン作り婚活＠逗子」</a>・<a href={EV_NINOMIYA_URL} {...ext}>「灯りがつなぐ、輝く出会い＠二宮町」</a>・<a href={EV_KAWASAKI_URL} {...ext}>「共家事コン！＠川崎」</a>・<a href={KOIKANA_MIURA_URL} {...ext}>「三浦市 出会いのイベント・セミナー」</a>（いずれも2026年12月18日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>横須賀市内の結婚相談所5件の料金と所在地</h2>
          <div className={body}>
            <p>
              IBJの公式サイトにある横須賀市のページには、加盟する相談所5件が掲載されています。各相談所のページに載っている標準的なプランについて、「初期費用＋月会費12か月分＋成婚料」を当サイトで計算し、金額の低い順に並べました。この順番は料金だけによるもので、サービスの評価を示すものではありません。あわせて、相談所自身の公式サイトの料金表と照合した結果を載せています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>所在地</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th><th className={th}>公式料金表との照合</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.id} className={tr}><td className={td}><a href={ibj(a.id)} {...ext}>{a.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{a.plan}</span></td><td className={td}>{a.access}</td><td className={td}>{yen(a.init)}</td><td className={td}>{yen(a.month)}</td><td className={td}>{yen(a.fee)}</td><td className={`${td} font-medium`}>{yen(total(a))}</td><td className={td}>{a.official}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              5件の1年総額の中央値は{yen(median)}で、当サイトが公式料金を確認した<Link href="/knowledge/cost/" className="underline">全国22社の中央値399,200円</Link>を上回ります。Peaceful Marriageは女性限定で、初期費用396,000円（入会・登録諸経費88,000円と年間サポート308,000円の合計）を含むため、ほかの4件と料金の構成が異なります。4件の範囲は{yen(four[0])}〜{yen(four[four.length - 1])}で、成婚料が150,000円〜280,000円と幅があることが、総額の差の主な理由です。
            </p>
            <p>
              所在地は、3件が横須賀中央駅から徒歩5分以内に集まっています。smileyはYRP野比駅から徒歩6分の場所にも相談所があるとしています。久里浜・衣笠の各駅を最寄りとして掲載している相談所はありませんでした。ヨコスカ中央ブライダルは、IBJを含む4つの連盟に加盟していると公式サイトで説明しており、利用する連盟の数によって3つのコースを設けています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>20代向けのプラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {youngPlans.map((p) => (
                    <tr key={p.name} className={tr}><td className={td}>{p.name}</td><td className={td}>{p.plan}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(total(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              このほか、結び家よこすかは登録料22,000円のみの30日間の体験プランを、smileyはお見合いの付き添い（5,000円）を公式サイトに載せています。smileyのトップページにある入会費無料の案内は「9月〜10月限定」とされており、12月18日時点では対象期間外です。
            </p>
            <p className={note}>出典：<a href={IBJ_YOKOSUKA_URL} {...ext}>IBJ「神奈川県横須賀市の結婚相談所一覧」</a>と各相談所ページ、<a href="https://www.musubiya-yk.com/" {...ext}>結び家よこすか</a>・<a href="https://smiley-kanagawa.com/service" {...ext}>smiley</a>・<a href="https://pacific-bridal.com/service-price" {...ext}>Pacific Bridal</a>・<a href="https://www.espoir-yokosuka.com/plan" {...ext}>ヨコスカ中央ブライダル</a>の公式料金ページ（いずれも2026年12月18日確認・IBJの表示は税込）。ヨコスカ中央ブライダルの公式料金ページには税込・税別の表示がありません。IBJのページには、掲載の料金が最新でない可能性があると注記されています。IBJに加盟していない相談所は、この5件に含まれていません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>横須賀市の婚姻件数：2023年を底に2年続けて増加</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th>{years.map((y) => <th key={y} className={th}>{y}年</th>)}<th className={th}>2019年比</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.area} className={tr}><td className={td}>{m.area}</td>{m.v.map((n, i) => <td key={years[i]} className={td}>{n.toLocaleString("ja-JP")}</td>)}<td className={td}>−{change(m.v)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              横須賀市の婚姻件数は、2019年の1,497件から2023年の1,169件まで減り、2024年・2025年と続けて増えて1,233件になりました。2019年と比べると{change(marriages[0].v)}%の減少で、神奈川県全体（{change(marriages[5].v)}%減）より大きく、隣接する逗子市・三浦市・葉山町よりは小さい減り方です。県内19市の減少率を当サイトで計算すると、横須賀市は小さい方から11番目でした。2025年の件数は、横浜市・川崎市・相模原市・藤沢市に次ぐ5番目です。
            </p>
            <p>
              婚姻件数は、人口の増減や年齢構成、婚姻届の提出先の選び方にも左右されるため、この数字だけで市内の出会いやすさを判断することはできません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（14神奈川県）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか各年の同表（e-Stat・2026年12月18日確認）。横浜市は18区の件数の合計です。増減率と順位は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>横須賀市の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>横須賀市の未婚者（男性／女性）</th><th className={th}>横須賀市の未婚率（男性／女性）</th><th className={th}>神奈川県（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{c.uM.toLocaleString("ja-JP")}人／{c.uF.toLocaleString("ja-JP")}人</td><td className={td}>{c.aM}／{c.aF}</td><td className={td}>{c.pM}／{c.pF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査では、横須賀市の男性の未婚率はどの年代も神奈川県と全国を上回り、30〜44歳では県より約7〜8ポイント高い値です。女性の未婚率は25〜29歳で県とほぼ同じで、30歳以降は県より約2〜3ポイント高くなっています。25〜44歳の未婚者は男性{men.toLocaleString("ja-JP")}人、女性{women.toLocaleString("ja-JP")}人で、女性1人に対して男性は約{(men / women).toFixed(2)}人です。同じ年代の神奈川県全体は約1.35人、全国は約1.32人です。
            </p>
            <p>
              国勢調査は住んでいる場所で数えるため、勤務先の寮などに住む方も含まれます。統計からは差の理由までは分かりません。女性の方にとっては市内の同年代の男性の未婚者が多い一方、男性の方は市内だけで探すと範囲が限られるため、県内全域の方が参加する恋カナ！のイベントや、連盟に加盟する相談所を併用する方法があります。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月18日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>横須賀市が主催する婚活イベントや結婚相談の窓口は、市の公式サイトと恋カナ！の市町村情報では確認できませんでした。神奈川県の「令和8年度実施事業」に載っている横須賀市の事業は、結婚新生活支援事業の広報と、市・横須賀商工会議所・市内事業者による子育て応援サイトのリニューアルです。同サイトのトップページに、婚活の催しの案内は見当たりませんでした。</li>
              <li>結婚新生活支援補助金の交付件数や、横須賀市内で開かれた恋カナ！のイベントの参加者数・カップル成立数は、公式情報では確認できませんでした。</li>
              <li>Peaceful Marriageの公式サイトの料金ページは表示できず（404）、IBJの掲載料金との照合はできていません。</li>
              <li>IBJ以外の連盟だけに加盟する市内の相談所の数は、当サイトでは確認できていません。</li>
            </ul>
            <p className={note}>出典：<a href={PREF_JIGYOU_URL} {...ext}>神奈川県「令和8年度実施事業」（2026年7月2日更新）</a>・<a href="https://www.sukalive.jp/" {...ext}>子育て応援サイト（sukalive.jp・現在は「すかみらい」に移行）</a>・<a href={KOIKANA_TOP_URL} {...ext}>恋カナ！トップページ</a>（いずれも2026年12月18日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/odawara/" className={pill}>小田原市の婚活</Link>
            <Link href="/knowledge/machida/" className={pill}>町田市の婚活</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/area/yokohama/" className={pill}>横浜・神奈川の結婚相談所</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/ibj-profile/" className={pill}>IBJのプロフィール</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

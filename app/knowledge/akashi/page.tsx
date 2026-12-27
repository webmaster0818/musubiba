import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-18 確認）。
// ・“婚活”縁結び交流会（2025年2月9日・2026年2月11日・2027年2月11日の募集。主催は明石こころ豊かな人づくり500人委員会）：広報あかしテキスト版 2024年12月15日号・2025年12月15日号・2026年12月号
// ・スポーツ恋活イベント（2025年12月21日・石ケ谷公園 中央体育会館）：広報あかしテキスト版 2025年11月15日号
// ・広報の掲載件数：広報あかしテキスト版 2025年1月1日号〜2026年12月号の42号（別冊の財政号を除く）を「婚活」「恋活」「縁結び」「独身」「新婚」「婚姻」などの語で検索して当サイトが数えたもの
// ・市の回答「現在のところ婚活支援施策を実施する予定はございません」：明石市「令和7年1月 意見の要旨と回答」（2025年3月29日更新）
// ・県のセンターを紹介する市のページ：明石市「女性の活躍推進」（2026年10月26日更新）
// ・2021年4月の回答にある「東播磨出会いサポートセンター」：明石市「令和3年4月 意見の要旨と回答」（2021年6月30日更新）
// ・はばタン会員の登録料補助の9市町：ひょうご出会いサポートセンター お知らせ（2026年8月24日）
// ・結婚新生活支援事業の実施市町（令和7年度の一覧・平成28〜令和6年度の一覧）：兵庫県「結婚に伴う新生活支援事業について」。令和8年度の一覧は未掲載
// ・センターの料金・会員数・入会条件・紹介の上限：habatan-hyogo.jp（はばタン会員TOP・よくあるご質問）。停止の告知の有無：トップ・お知らせ・イベント一覧・入会申込ページを 2026-12-18 に閲覧
// ・出張登録会（2026年6月20日 明石市、12月19日 神戸市）と卓球婚活 in 稲美町（2027年1月31日）：センター イベント情報の各ページ
// ・他県の停止の例：岡山県「『おかやま縁むすびネット』システム及びホームページの停止に係る対応について」（2026年12月11日更新）
// ・市内の婚活パーティー：ベルノースパーティー（関西ブライダル）「パーティー一覧」
// ・市内の相談所8件・最寄り駅・料金プラン：IBJ「兵庫県明石市のおすすめ結婚相談所一覧」と各相談所ページ。公式料金表との照合：gon-marriage.com/plan/・kekkon-akashi.jp/plan/・alami-marriage.com/plan/・yoikon-hyougo.com/price/・twinklebridal.jp/price/
//   1年総額 = 初期費用 + 月会費×12 + 成婚料（当サイト算出。お見合い料・オプションは含まない）
// ・婚姻件数・出生数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（28兵庫県）
//   e-Stat statInfId 2019=000031981484 / 2020=000032118507 / 2021=000032235748 / 2022=000040101501 / 2023=000040207094 / 2024=000040320356 / 2025=000040503620
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出

const CITY = "https://www.city.akashi.lg.jp";
const KOHO = `${CITY}/shise/koho/kohotext`;
const KOHO_INDEX_URL = `${KOHO}/index.html`;
const KOHO_202412_URL = `${KOHO}/2024/1215.html`;
const KOHO_202511_URL = `${KOHO}/2025/1115.html`;
const KOHO_202512_URL = `${KOHO}/2025/1215.html`;
const KOHO_202612_URL = `${KOHO}/2026/1201.html`;
const IKEN_R7_URL = `${CITY}/seisaku/soudan_shitsu/ikenntokaitou/r701.html`;
const IKEN_R3_URL = `${CITY}/seisaku/soudan_shitsu/ikenntokaitou/r304.html`;
const JOSEI_URL = `${CITY}/community/danjyo_ka/joseikatuyaku/katuyakusuisin.html`;
const PREF_SHINSEIKATSU_URL = "https://web.pref.hyogo.lg.jp/kf11/kekkonnshien.html";
const HABATAN_URL = "https://habatan-hyogo.jp/";
const HABATAN_TOP_URL = "https://habatan-hyogo.jp/pages/habatan_top";
const HABATAN_FAQ_URL = "https://habatan-hyogo.jp/pages/faq";
const HABATAN_NEWS_URL = "https://habatan-hyogo.jp/blogs/news-topics";
const HABATAN_SUBSIDY_URL =
  "https://habatan-hyogo.jp/blogs/news-topics/%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6-%E3%81%AF%E3%81%B0%E3%82%BF%E3%83%B3%E4%BC%9A%E5%93%A1%E7%99%BB%E9%8C%B2%E6%96%99-%E8%A3%9C%E5%8A%A9%E9%87%91%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B";
const EV = "https://habatan-hyogo.jp/blogs/event/";
const EV_AKASHI = `${EV}%E6%98%8E%E7%9F%B3%E5%B8%82-%E3%81%B2%E3%82%87%E3%81%86%E3%81%94%E5%87%BA%E4%BC%9A%E3%81%84%E3%82%B5%E3%83%9D%E3%83%BC%E3%83%88%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC%E5%87%BA%E5%BC%B5%E7%99%BB%E9%8C%B2%E7%9B%B8%E8%AB%87%E4%BC%9A-6-20-%E5%9C%9F`;
const EV_INAMI = `${EV}%E5%85%B5%E5%BA%AB%E7%9C%8C%E4%B8%BB%E5%82%AC-%E5%88%9D%E5%BF%83%E8%80%85%E3%81%A7%E3%82%82%E6%A5%BD%E3%81%97%E3%82%81%E3%82%8B-%E5%8D%93%E7%90%83%E5%A9%9A%E6%B4%BB-in-%E7%A8%B2%E7%BE%8E%E7%94%BA-1-31-%E6%97%A5-%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85`;
const EV_KOBE = `${EV}%E7%A5%9E%E6%88%B8%E5%B8%82-%E3%81%B2%E3%82%87%E3%81%86%E3%81%94%E5%87%BA%E4%BC%9A%E3%81%84%E3%82%B5%E3%83%9D%E3%83%BC%E3%83%88%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC%E5%87%BA%E5%BC%B5%E7%99%BB%E9%8C%B2%E4%BC%9A-12-19-%E5%9C%9F`;
const OKAYAMA_URL = "https://www.pref.okayama.lg.jp/page/1070417.html";
const PARTY_URL = "https://party-akashi.com/party/";
const IBJ_AKASHI_URL = "https://www.ibjapan.com/area/hyogo/akashi/";
const ibj = (id: string) => `https://www.ibjapan.com/area/hyogo/${id}/`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503620";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981484";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// “婚活”縁結び交流会の募集内容（広報あかしテキスト版の3号から転記）
const enmusubi = [
  { date: "2025年2月9日（日）", age: "45歳まで", place: "ウィズあかし（北館7階）", due: "1月23日", state: "終了", href: KOHO_202412_URL, src: "2024年12月15日号" },
  { date: "2026年2月11日（水・祝）", age: "30〜45歳", place: "ウィズあかし（北館7階）", due: "1月22日", state: "終了", href: KOHO_202512_URL, src: "2025年12月15日号" },
  { date: "2027年2月11日（木・祝）", age: "30〜45歳", place: "ウィズあかし（北館8階）", due: "1月22日", state: "募集中", href: KOHO_202612_URL, src: "2026年12月号" },
];

// 明石市内と隣接する市町の日程（2026-12-18 時点の受付状況）
const schedule = [
  { date: "2026年12月19日（土）・26日（土）", name: "ベルノースパーティー（民間）", place: "明石市桜町（明石駅徒歩3分）", cond: "19日は男性35〜49歳・女性30〜45歳、26日は再婚の方と再婚に理解のある方で男女30〜48歳。男性2,980円・女性500円", state: "開催日を過ぎています", href: PARTY_URL },
  { date: "2026年12月20日（日）", name: "ベルノースパーティー（民間）", place: "明石市桜町（明石駅徒歩3分）", cond: "男女35〜43歳。男性2,980円・女性500円", state: "開催日を過ぎています", href: PARTY_URL },
  { date: "2026年12月19日（土）", name: "ひょうご出会いサポートセンター 出張登録会", place: "神戸市中央区（センタープラザ西館）", cond: "新規登録・更新を希望する方。無料", state: "申込締切（12月16日）を経過", href: EV_KOBE },
  { date: "2027年1月31日（日）", name: "卓球婚活 in 稲美町（兵庫県主催）", place: "稲美町（いなみ野体育センター）", cond: "おおむね25〜40歳・男女各10名程度。無料", state: "申込期日 1月19日", href: EV_INAMI },
  { date: "2027年2月11日（木・祝）", name: "“婚活”縁結び交流会", place: "明石市（ウィズあかし）", cond: "30〜45歳・男女各12人。2,000円", state: "申込期日 1月22日", href: KOHO_202612_URL },
];

// 登録料補助＝センターのお知らせ（令和8年度）／新生活支援＝兵庫県の一覧（令和7年度）
const cities = [
  { name: "明石市", fee: "掲載なし", life: "掲載なし" },
  { name: "神戸市", fee: "掲載なし", life: "掲載なし" },
  { name: "加古川市", fee: "登録料・更新料", life: "実施" },
  { name: "高砂市", fee: "登録料・更新料", life: "実施" },
  { name: "稲美町", fee: "掲載なし", life: "実施" },
  { name: "播磨町", fee: "掲載なし", life: "実施" },
  { name: "三木市", fee: "掲載なし", life: "実施" },
];

// IBJの明石市のページに掲載された8件（2026-12-18）。料金は各相談所ページの標準的なプラン（税込）
const agencies = [
  { name: "Alami", id: "09880", access: "明石駅 徒歩5分", plan: "スタンダードプラン", init: 55000, month: 11000, fee: 220000 },
  { name: "ツゥインクル", id: "92632", access: "西明石駅 徒歩3分", plan: "おすすめプラン", init: 55000, month: 16000, fee: 165000 },
  { name: "明石の婚活サロン Shell Partner", id: "72899", access: "明石駅 徒歩3分", plan: "スタンダードプラン", init: 88000, month: 11000, fee: 198000 },
  { name: "Yoi婚 兵庫", id: "10729", access: "明石駅・朝霧駅 徒歩15分以上", plan: "スタンダードプラン", init: 45000, month: 15000, fee: 200000 },
  { name: "結婚相談所 Loving Days", id: "39444", access: "記載なし（明南町近辺）", plan: "スタンダードプラン", init: 66000, month: 12000, fee: 220000 },
  { name: "ゴンちゃんの結婚相談所", id: "42823", access: "明石駅 徒歩3分", plan: "スタンダードプラン", init: 66000, month: 12100, fee: 220000 },
  { name: "ange clover", id: "05362", access: "記載なし（山下町近辺）", plan: "通常プラン", init: 110000, month: 11000, fee: 220000 },
  { name: "関西ブライダル 神戸明石店 ベルノース", id: "10877", access: "明石駅 徒歩3分", plan: "IBJサイト限定コース", init: 127600, month: 13200, fee: 220000 },
];

// 同ページの年齢限定プラン
const youngPlans = [
  { name: "明石の婚活サロン Shell Partner", plan: "U35プラン（35歳以下）", init: 66000, month: 9900, fee: 165000 },
  { name: "結婚相談所 Loving Days", plan: "20代婚活応援プラン", init: 55000, month: 11000, fee: 180000 },
  { name: "ゴンちゃんの結婚相談所", plan: "U-29プラン（20代）", init: 55000, month: 11000, fee: 220000 },
  { name: "関西ブライダル 神戸明石店 ベルノース", plan: "20代限定コース", init: 77000, month: 11000, fee: 198000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（28兵庫県）の婚姻件数
const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
const marriages = [
  { area: "明石市", v: [1625, 1503, 1413, 1334, 1322, 1383, 1434] },
  { area: "加古川市", v: [1191, 1075, 1060, 1005, 948, 975, 986] },
  { area: "神戸市西区", v: [925, 789, 731, 738, 633, 618, 629] },
  { area: "神戸市垂水区", v: [848, 748, 720, 671, 621, 610, 577] },
  { area: "兵庫県", v: [25109, 21964, 20938, 20844, 19629, 19676, 19734] },
];

// 令和2年国勢調査 第4-3表から算出
const census = [
  { age: "25〜29歳", uM: 4342, uF: 3902, aM: "63.7%", aF: "54.0%", pM: "71.3%", pF: "62.7%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 3025, uF: 2329, aM: "36.9%", aF: "28.3%", pM: "44.5%", pF: "34.7%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 2408, uF: 1874, aM: "27.4%", aF: "20.5%", pM: "32.3%", pF: "23.8%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 2387, uF: 1841, aM: "25.2%", aF: "18.9%", pM: "27.2%", pF: "19.8%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 2713, uF: 2040, aM: "24.9%", aF: "17.6%", pM: "24.5%", pF: "17.5%", jM: "27.2%", jF: "17.6%" },
];

export const metadata: Metadata = {
  title: "明石市の婚活｜2027年2月11日に縁結び交流会（30〜45歳・2,000円）、市内の相談所8件は1年総額407,000〜506,000円",
  description:
    "明石市で利用できる婚活の場を整理しています。広報あかしで募集中の縁結び交流会（2027年1月22日締切）、市内のパーティー、年5,000円の県のセンター、IBJに掲載された市内の結婚相談所8件の料金と最寄り駅、市の助成の有無、婚姻件数の推移を公式情報で確認しました。",
  alternates: { canonical: "/knowledge/akashi/" },
};

const faqs = [
  {
    q: "明石市が行っている婚活支援はありますか？",
    a: "明石市は、2025年1月に寄せられた意見への回答で「現在のところ婚活支援施策を実施する予定はございません」とし、兵庫県の「ひょうご出会いサポートセンター」を案内しています。一方で、市の広報には市民団体が主催する“婚活”縁結び交流会の募集が載っており、郵送の申込先は市役所分庁舎5階の青少年教育担当です。次回は2027年2月11日（木・祝）で、申込期日は1月22日です（2026年12月18日確認）。",
  },
  {
    q: "明石市民は、ひょうご出会いサポートセンターの登録料の補助を受けられますか？",
    a: "センターが2026年8月24日に公表した令和8年度の補助自治体は9市町で、明石市は含まれていません。明石市にお住まいの方がはばタン会員になる場合、登録手数料5,000円（1年）は自己負担です。月会費・紹介料・成婚料はかかりません。",
  },
  {
    q: "明石市に結婚新生活支援補助金はありますか？",
    a: "兵庫県が公表している令和7年度の実施市町の一覧に、明石市はありません。県のページでは、一覧にない市町は同年度に結婚新生活支援事業を実施していないと説明されています。令和8年度の一覧は2026年12月18日時点で掲載されておらず、明石市の公式サイトでも制度の案内は確認できませんでした。",
  },
  {
    q: "明石市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの明石市のページに掲載されている8件について、標準的なプランの初期費用・月会費12か月分・成婚料を合計すると、407,000円〜506,000円、中央値は427,500円です（当サイト算出・税込）。20代や35歳以下に限ったプランでは349,800円〜407,000円の相談所もあります。お見合い料やオプションは含まない目安のため、入会前に各相談所で最新の料金をご確認ください。",
  },
  {
    q: "20代でも明石市内の婚活イベントに参加できますか？",
    a: "2027年2月11日の縁結び交流会は30〜45歳が対象です。20代の方が申し込める近隣の公的な催しには、2027年1月31日に稲美町で開かれる兵庫県主催の卓球婚活（おおむね25〜40歳・無料・申込期日1月19日）があります。明石市内では、2025年12月21日に石ケ谷公園の中央体育会館で25歳〜おおむね40歳を対象としたスポーツ恋活イベントが募集されましたが、2026年度の開催は広報あかし2026年12月号までに掲載がありません。",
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
  headline: "明石市で婚活をする方へ：縁結び交流会とパーティーの日程、県のセンター、市内の結婚相談所8件の料金",
  description:
    "明石市内と近隣の婚活イベントの日程、ひょうご出会いサポートセンターの利用条件、IBJに掲載された市内の結婚相談所8件の料金と最寄り駅、市の助成の有無、婚姻件数と未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/akashi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "明石市の婚活", item: "https://mu-su-bi-ba.com/knowledge/akashi/" },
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

export default function KnowledgeAkashi() {
  const totals = agencies.map(total).sort((a, b) => a - b);
  const min = totals[0];
  const max = totals[totals.length - 1];
  const median = (totals[totals.length / 2 - 1] + totals[totals.length / 2]) / 2;
  const men = census.slice(1, 4).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(1, 4).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "明石市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          明石市で婚活をする方へ：縁結び交流会とパーティーの日程、県のセンター、市内の結婚相談所8件の料金
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月18日（催しの受付状況・料金・市と県の制度は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />明石市の婚活は、年1回の交流会・民間のパーティー・県のセンター・市内の相談所8件が主な選択肢です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市内で募集中の催しは、<strong>2027年2月11日（木・祝）の“婚活”縁結び交流会</strong>です。対象は30〜45歳の独身で1年以内に結婚を希望する男女、費用は2,000円、申込期日は<strong>1月22日</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>1対1のお見合いを低い費用で始める場合は、兵庫県の<strong>ひょうご出会いサポートセンター（年5,000円・成婚料なし）</strong>があります。明石市には登録料の補助がなく、全額が自己負担です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>担当者の支援を受けたい場合は、IBJに掲載された<strong>市内の結婚相談所8件</strong>が候補です。標準的なプランの1年総額は<strong>{yen(min)}〜{yen(max)}（中央値{yen(median)}）</strong>で、4件が明石駅から徒歩5分以内にあります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>新婚世帯向けの結婚新生活支援補助金は、兵庫県の令和7年度の実施市町の一覧に明石市の名前がありません。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>明石市で利用できる婚活の場と費用</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場</th><th className={th}>費用</th><th className={th}>出会い方</th><th className={th}>向いている方の目安</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>“婚活”縁結び交流会<br />（市民団体の主催）</td><td className={td}>1回2,000円</td><td className={td}>男女各12人の交流会。年1回</td><td className={td}>30〜45歳で、入会せずに地元の催しへ参加したい方</td></tr>
                  <tr className={tr}><td className={td}>ベルノースパーティー<br />（民間・明石駅徒歩3分）</td><td className={td}>市内の回は男性2,980円・女性500円</td><td className={td}>4対4の少人数制を毎週実施（公式サイトの説明）</td><td className={td}>日程の選択肢を多く持ちたい方。年齢の条件は回ごとに異なる</td></tr>
                  <tr className={tr}><td className={td}><Link href="/knowledge/hyogo-deai/" className="underline">ひょうご出会いサポートセンター</Link><br />（はばタン会員）</td><td className={td}>5,000円／年</td><td className={td}>AIによる紹介（月最大4人）と、自分での検索・申込み（月5人まで）</td><td className={td}>費用を抑え、自分で活動を進められる方</td></tr>
                  <tr className={tr}><td className={td}>市内の結婚相談所<br />（IBJ掲載の8件）</td><td className={td}>1年総額 {yen(min)}〜{yen(max)}</td><td className={td}>カウンセラーの支援を受けながらお見合いを重ねる</td><td className={td}>プロフィール作成や交際中の相談も任せたい方</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={KOHO_202612_URL} {...ext}>広報あかしテキスト版 2026年12月号</a>・<a href={PARTY_URL} {...ext}>ベルノースパーティー「パーティー一覧」</a>・<a href={HABATAN_FAQ_URL} {...ext}>ひょうご出会いサポートセンター「よくあるご質問」</a>・<a href={IBJ_AKASHI_URL} {...ext}>IBJ「兵庫県明石市の結婚相談所一覧」</a>（いずれも2026年12月18日確認）。1年総額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>2027年2月11日の“婚活”縁結び交流会</h2>
          <div className={body}>
            <p>
              縁結び交流会は、明石こころ豊かな人づくり500人委員会が主催する催しです。会場のウィズあかしは、明石駅の南にあるアスピア明石北館の中にあります。時間は午後1時から4時までで、応募が定員を超えた場合は抽選です。申込みは、氏名・性別・年齢・住所・電話番号を記入してメールで主催団体へ送るか、市役所分庁舎5階の青少年教育担当へ郵送します。送付先のメールアドレスは、広報あかし2026年12月号に掲載されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>対象年齢</th><th className={th}>会場</th><th className={th}>申込期日</th><th className={th}>状況</th><th className={th}>掲載号</th></tr></thead>
                <tbody>
                  {enmusubi.map((e) => (
                    <tr key={e.date} className={tr}><td className={td}>{e.date}</td><td className={td}>{e.age}</td><td className={td}>{e.place}</td><td className={td}>{e.due}</td><td className={td}>{e.state}</td><td className={td}><a href={e.href} {...ext}>{e.src}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              3回の募集を並べると、定員（男女各12人）、費用（2,000円）、「1年以内に結婚を希望する」という条件は変わっていません。一方、対象年齢は「45歳まで」から「30〜45歳」に変わり、2026年の回からは20代が対象外となっています。募集はいずれも12月の広報に載り、申込期日は1月下旬です。次の年度以降に参加を検討する方は、12月の広報を確認するのが目安です。
            </p>
            <p>
              当サイトでは、広報あかしのテキスト版を2025年1月1日号から2026年12月号まで42号分確認しました。婚活・恋活を目的とする催しの募集は、縁結び交流会の2回（2025年12月15日号・2026年12月号）と、石ケ谷公園の中央体育会館で2025年12月21日に予定された「スポーツ恋活イベント」（25歳〜おおむね40歳・男女各12人・1,000円、2025年11月15日号）の計3件でした。
            </p>
            <p className={note}>出典：<a href={KOHO_INDEX_URL} {...ext}>明石市「広報あかし（テキスト版）」</a>の各号、<a href={KOHO_202511_URL} {...ext}>2025年11月15日号</a>（いずれも2026年12月18日確認）。件数は当サイトが本文の語句を検索して数えたものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>明石市内と近隣の日程（2026年12月〜2027年2月）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>催し</th><th className={th}>会場</th><th className={th}>対象・費用</th><th className={th}>受付（12月18日時点）</th></tr></thead>
                <tbody>
                  {schedule.map((s) => (
                    <tr key={s.date + s.name} className={tr}><td className={td}>{s.date}</td><td className={td}><a href={s.href} {...ext}>{s.name}</a></td><td className={td}>{s.place}</td><td className={td}>{s.cond}</td><td className={td}>{s.state}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              ベルノースパーティーは、明石市桜町の結婚相談所「関西ブライダル 神戸明石店 ベルノース」が運営しています。市内の3回はいずれも同店のサロンが会場で、残席は掲載ページと電話で確認する必要があります。稲美町の卓球婚活は、応募が定員を超えた場合は抽選となり、結果は1月21日に連絡されます。
            </p>
            <p>
              ひょうご出会いサポートセンターの出張登録相談会は、明石市では2026年6月20日にウィズあかしで開かれ、終了しています。12月18日時点で、2027年に明石市で開く登録会の掲載はありません。
            </p>
            <p className={note}>出典：<a href={PARTY_URL} {...ext}>ベルノースパーティー</a>・<a href={EV_INAMI} {...ext}>ひょうご出会いサポートセンター「卓球婚活 in 稲美町」</a>・<a href={EV_AKASHI} {...ext}>「【明石市】出張登録相談会」</a>・<a href={EV_KOBE} {...ext}>「【神戸市】出張登録会」</a>（いずれも2026年12月18日確認）。稲美町のページの日時欄は「令和8年1月31日（日）」と記載されていますが、開催日の表示（2027年1月31日）・曜日・申込期日（令和9年1月19日）から2027年の催しと判断しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>明石市の助成の有無と、近隣の市町との比較</h2>
          <div className={body}>
            <p>
              明石市は、加古川市のような婚活パーティーや補助金を求める意見への回答（2025年1月分）で、子育て支援施策の充実に取り組んでいるとしたうえで、「現在のところ婚活支援施策を実施する予定はございません」と説明しています。その後も、市の「女性の活躍推進」のページ（2026年10月26日更新）では、県のセンターが紹介されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市町</th><th className={th}>県のセンターの登録料補助（令和8年度）</th><th className={th}>結婚新生活支援事業（令和7年度）</th></tr></thead>
                <tbody>
                  {cities.map((c) => (
                    <tr key={c.name} className={tr}><td className={td}>{c.name}</td><td className={td}>{c.fee}</td><td className={td}>{c.life}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2つの公表資料を突き合わせると、明石市と神戸市はどちらにも掲載がなく、加古川市と高砂市は両方に掲載されています。兵庫県のページには平成28年度から令和6年度までの実施市町も載っていますが、明石市の名前はいずれの年度にもありません。結婚後の住まいを明石市と近隣のどちらにするか決めていない場合は、婚姻届や賃貸契約の前に、転居先の市町の制度と申請条件を確認する方法があります。加古川市の補助の内容は<Link href="/knowledge/kakogawa/" className="underline">加古川市の婚活</Link>のページで説明しています。
            </p>
            <p className={note}>出典：<a href={IKEN_R7_URL} {...ext}>明石市「令和7年1月 意見の要旨と回答」</a>・<a href={JOSEI_URL} {...ext}>「女性の活躍推進」</a>・<a href={HABATAN_SUBSIDY_URL} {...ext}>ひょうご出会いサポートセンター「令和8年度 はばタン会員登録料 補助金のお知らせ」（2026年8月24日）</a>・<a href={PREF_SHINSEIKATSU_URL} {...ext}>兵庫県「結婚に伴う新生活支援事業について」</a>（いずれも2026年12月18日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>明石市から県のセンターを利用する場合</h2>
          <div className={body}>
            <p>
              はばタン会員の申込みは公式サイトで受け付けており、登録面談はオンラインで受けられるため、明石市内に窓口がなくても手続きを進められます。20歳以上の独身で兵庫県内に在住または在勤していることなどが条件で、年齢の上限は示されていません。イベントの参加だけを希望する場合は、無料のあいサポ会員があります。
            </p>
            <p>
              2026年12月は、岡山県などで結婚支援システムの停止が続いています。ひょうご出会いサポートセンターについては、12月18日時点でトップページとお知らせに停止の告知はなく、入会申込とログインのページも表示されました。イベント情報には12月17日付の新しい掲載もあります。ただし、当サイトでは会員としての動作までは確認していないため、申込みの前に公式サイトで最新のお知らせをご確認ください。
            </p>
            <p>
              会員の男女比は、申し込む先によって異なります。はばタン会員は3,351人のうち男性が1,920人（約57.3%）で、IBJが公表する兵庫県の会員5,129人は女性が53.3%です。両者は集計の時点と基準が異なるため、成婚のしやすさを示すものではありませんが、登録先を比べる際の参考になります。
            </p>
            <p className={note}>出典：ひょうご出会いサポートセンター<a href={HABATAN_URL} {...ext}>トップページ</a>・<a href={HABATAN_TOP_URL} {...ext}>「はばタン会員TOP」（会員数は令和7年度実績）</a>・<a href={HABATAN_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={HABATAN_NEWS_URL} {...ext}>「お知らせ」</a>、<a href={OKAYAMA_URL} {...ext}>岡山県「『おかやま縁むすびネット』システム及びホームページの停止に係る対応について」（2026年12月11日更新）</a>、<a href={IBJ_AKASHI_URL} {...ext}>IBJ「兵庫県の会員データ」（先月末時点）</a>（いずれも2026年12月18日確認）。男性の割合は当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>明石市内の結婚相談所8件の料金と最寄り駅</h2>
          <div className={body}>
            <p>
              IBJの公式サイトにある明石市のページには、加盟する相談所8件が掲載されています。各相談所のページに載っている標準的なプランについて、「初期費用＋月会費12か月分＋成婚料」を当サイトで計算し、金額の低い順に並べました。この順番は料金だけによるもので、サービスの評価を示すものではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>最寄り駅</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.id} className={tr}><td className={td}><a href={ibj(a.id)} {...ext}>{a.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{a.plan}</span></td><td className={td}>{a.access}</td><td className={td}>{yen(a.init)}</td><td className={td}>{yen(a.month)}</td><td className={td}>{yen(a.fee)}</td><td className={`${td} font-medium`}>{yen(total(a))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              8件のうち4件は明石駅から徒歩5分以内、1件は西明石駅から徒歩3分にあります。大久保駅・魚住駅・二見方面を最寄りとする相談所の掲載はありませんでした。成婚料は165,000円〜220,000円で、総額の差は主に初期費用と月会費から生じています。
            </p>
            <p>
              20代または35歳以下に限ったプランを設けている相談所は4件です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>20代・35歳以下のプラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {youngPlans.map((p) => (
                    <tr key={p.name} className={tr}><td className={td}>{p.name}</td><td className={td}>{p.plan}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(total(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJのページの料金は、相談所自身の公式サイトと異なることがあります。当サイトで5件の公式料金表と照合したところ、ゴンちゃんの結婚相談所・Alami・Yoi婚 兵庫の3件は上の表と一致しました。違いがあったのは次の2件です。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><a href="https://twinklebridal.jp/price/" {...ext}>ツゥインクルの公式料金</a>は、Aコースが入会金165,000円・成婚料55,000円、Bコースが入会金110,000円・成婚料165,000円で、月会費はいずれも12,000円（登録先1サイトの場合）です。同じ計算式ではAコースが364,000円、Bコースが419,000円になります。</li>
              <li><a href="https://kekkon-akashi.jp/plan/" {...ext}>ベルノースの公式料金</a>には、期間の異なる4つのコースが載っています。1年間のセレクトコースは初期費用155,100円・月額17,490円・成婚料242,000円で、総額は606,980円です。このほかに、お見合い料11,000円がかかります。上の表のIBJサイト限定コースは、公式料金表には載っていません。</li>
            </ul>
            <p>
              申込みの経路によって選べるコースが変わる場合があるため、無料相談では、希望するコースの名称、お見合い料の有無、途中で退会した場合の返金条件を書面で確認するのが確実です。当サイトが公式料金を確認した<Link href="/knowledge/cost/" className="underline">全国の22社の中央値は399,200円</Link>で、市内8件の中央値{yen(median)}はこれを上回ります。
            </p>
            <p className={note}>出典：<a href={IBJ_AKASHI_URL} {...ext}>IBJ「兵庫県明石市の結婚相談所一覧」</a>と各相談所ページ、<a href="https://gon-marriage.com/plan/" {...ext}>ゴンちゃんの結婚相談所</a>・<a href="https://alami-marriage.com/plan/" {...ext}>Alami</a>・<a href="https://yoikon-hyougo.com/price/" {...ext}>Yoi婚 兵庫</a>の公式料金ページ（いずれも2026年12月18日確認・税込）。IBJのページには、掲載の料金が最新でない可能性があると注記されています。IBJに加盟していない相談所は、この8件に含まれていません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>明石市の婚姻件数：2019年からの減少率は県内29市で最も小さい</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th>{years.map((y) => <th key={y} className={th}>{y}年</th>)}<th className={th}>2019年比</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.area} className={tr}><td className={td}>{m.area}</td>{m.v.map((n, i) => <td key={years[i]} className={td}>{n.toLocaleString("ja-JP")}</td>)}<td className={td}>−{change(m.v)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              明石市の婚姻件数は、2023年の1,322件を底に2年続けて増え、2025年は1,434件でした。2019年と比べると{change(marriages[0].v)}%の減少で、兵庫県全体（{change(marriages[4].v)}%減）や隣の神戸市西区・垂水区（いずれも32.0%減）より小さい減り方です。県内29市の減少率を当サイトで計算すると、明石市が最も小さく、尼崎市（11.9%減）が続きます。2025年の件数は、神戸市・尼崎市・姫路市・西宮市に次ぐ5番目です。
            </p>
            <p>
              婚姻件数は人口の増減や年齢構成の影響を受けるため、この差だけで市内の出会いやすさを判断することはできません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（28兵庫県）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか各年の同表（e-Stat・2026年12月18日確認）。増減率と順位は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>明石市の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>明石市の未婚者（男性／女性）</th><th className={th}>明石市の未婚率（男性／女性）</th><th className={th}>兵庫県（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{c.uM.toLocaleString("ja-JP")}人／{c.uF.toLocaleString("ja-JP")}人</td><td className={td}>{c.aM}／{c.aF}</td><td className={td}>{c.pM}／{c.pF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査では、25〜44歳の明石市の未婚率は、男女とも兵庫県と全国を下回っています。差が大きいのは25〜29歳で、兵庫県と比べて男性は約7.5ポイント、女性は約8.6ポイント低い値です。45〜49歳では県との差がほとんどありません。縁結び交流会の対象に近い30〜44歳の未婚者は、男性{men.toLocaleString("ja-JP")}人、女性{women.toLocaleString("ja-JP")}人で、女性1人に対して男性は約{(men / women).toFixed(2)}人です。同年代のお相手を市内だけで探すと範囲が限られるため、県全体の会員から探せるセンターや、連盟に加盟する相談所を併用する方法もあります。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月18日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>兵庫県の結婚新生活支援事業について、令和8年度の実施市町の一覧は掲載されていません。明石市の令和8年度の状況は、市の公式サイトに案内がないことまでを確認しています。</li>
              <li>明石市社会福祉協議会の「相談窓口一覧」に、結婚相談の窓口は載っていません。明石商工会議所の公式サイトのトップページにも、婚活の催しの案内は確認できませんでした。</li>
              <li>2021年4月分の市の回答には、市内に「東播磨出会いサポートセンター」があると書かれています。現在の県のセンターの公式サイトには、地域ごとの窓口の案内はありません。来所を希望する場合は、事前にセンター（050-1790-2805）への確認が必要です。</li>
              <li>縁結び交流会の過去の参加人数やカップル成立数、IBJ以外の連盟に加盟する市内の相談所の総数は、公式情報では確認できませんでした。</li>
            </ul>
            <p className={note}>出典：<a href="https://www.akashi-shakyo.jp/madoguchi/" {...ext}>明石市社会福祉協議会「相談窓口一覧」</a>・<a href="https://www.akashi-cci.or.jp/" {...ext}>明石商工会議所</a>・<a href={IKEN_R3_URL} {...ext}>明石市「令和3年4月 意見の要旨と回答」</a>（いずれも2026年12月18日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kakogawa/" className={pill}>加古川市の婚活</Link>
            <Link href="/knowledge/miki/" className={pill}>三木市の婚活</Link>
            <Link href="/knowledge/himeji/" className={pill}>姫路市の婚活</Link>
            <Link href="/knowledge/ono/" className={pill}>小野市の婚活</Link>
            <Link href="/knowledge/hyogo-deai/" className={pill}>ひょうご出会いサポートセンター</Link>
            <Link href="/knowledge/kansai/" className={pill}>関西の公的な結婚支援</Link>
            <Link href="/area/kobe/" className={pill}>神戸・兵庫の結婚相談所</Link>
            <Link href="/knowledge/ibj-profile/" className={pill}>IBJのプロフィール</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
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

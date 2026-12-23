import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-23 確認）。
// ・IBJ 加盟相談所：IBJ の茅ヶ崎市のページ https://www.ibjapan.com/area/kanagawa/chigasaki/（相談所数11件）と各相談所ページ /area/kanagawa/<加盟番号>/（11件・23プラン）
//   1年総額 = 入会時の支払い（入会金・登録料・活動サポート費など）+ 月会費×12 + 成婚料（税込。お見合い料・写真撮影料・オプションは含まない。兄弟ページと同じ定義）
//   代表プラン = 年齢・婚歴・居住地・モニター活動・法人の条件がなく、お試しでもないプランのうち1年総額が最も低いもの。元の行は ibj_plans.csv・ibj_shop_summary.csv（scripts/ibjplans.py・agg.py）
// ・公式サイトで照合した10件（Lien d’Amour 湘南だけ公式サイトを確認できず）：
//   Everything 湘南 everything-shonan.jp/plan/・/message/・/newsletter-policy/（特商法）、ウィズハート konkatsu-withheart.jp（トップの料金表画像「料金のご案内」）・/step/・/access/、
//   サザンカンフォート ssm-southerncomfort.com/service・/flow・/law・/Q-A、湘南結婚相談室 www.shonan-marriage.com/結婚相談所について/（料金表は画像）・トップ・シングルマザー応援プラン、
//   結はふ yuwau.com/support-price-detail/・/faq/・トップ、Coco de aer kekkon-chigasaki.jp/service/・/follow/、GLADDEST gladdest-konkatsu.com/service-price・/flow・/qa・/law、
//   ホワイトアルバム湘南 wa-shonan.jp/plan/・/faq/・/flow/、シーブリーズ湘南 seabreeze-marriage.jp/plan/・/k_dir/tokushou/・/access/、Enishell enishell.jp/menu/・/flow/・/faq/・/access/
//   IBJ と公式で代表プランの額が異なり公式を採用した行：湘南結婚相談室（IBJ はモニタープランのみ。公式料金表画像のオンラインプラン 88,000・11,000・253,000 を採用）、（ホワイトアルバム湘南は公式の「初期費用合計88,000円」＝IBJ を採用。公式の内訳3項目の合計は110,000円）
// ・茅ヶ崎市：「婚活」（ページ番号C1038248・令和2年3月10日更新）、「住まい（住宅政策）」、「結婚するとき（婚姻届）」（C1003166）、デジタル田園都市構想総合戦略（令和6年9月策定）PDF p.14
// ・恋カナ！（神奈川県）：トップ（2026.12.17 更新）・婚活イベント情報・第13〜15回詳細・市町村の結婚支援情報（出会い／新婚世帯補助13市町村）・結婚祝い金
// ・婚姻件数・離婚件数：人口動態統計（確定数）中巻 総覧 第2表（14神奈川県）2019=000031981470 / 2020=000032118493 / 2021=000032235734 / 2022=000040101487 / 2023=000040207080 / 2024=000040320342 / 2025=000040503606（fileKind=1、vital.csv）
// ・未婚率：令和7年国勢調査 不詳補完値 第4-3表（statInfId=000040506666・国籍総数、census.csv）。未婚÷総数。平塚・藤沢のページは令和2年の表を使っており、値を直接比べない
// ・民間22社の1年総額 125,400〜807,400円・中央値399,200円：当サイト /knowledge/cost/

const IBJ_CITY_URL = "https://www.ibjapan.com/area/kanagawa/chigasaki/";
const ibj = (id: string) => `https://www.ibjapan.com/area/kanagawa/${id}/`;
const EV = "https://everything-shonan.jp";
const WH = "https://konkatsu-withheart.jp";
const SS = "https://ssm-southerncomfort.com";
const SH = "https://www.shonan-marriage.com";
const SH_PRICE_URL = `${SH}/%E7%B5%90%E5%A9%9A%E7%9B%B8%E8%AB%87%E6%89%80%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6/`;
const SH_SINGLE_URL = `${SH}/%E3%82%B5%E3%83%BC%E3%83%93%E3%82%B9%E3%81%A8%E6%96%99%E9%87%91/%E3%82%B7%E3%83%B3%E3%82%B0%E3%83%AB%E3%83%9E%E3%82%B6%E3%83%BC%E5%BF%9C%E6%8F%B4%E3%83%97%E3%83%A9%E3%83%B3/`;
const YU = "https://yuwau.com";
const CO = "https://kekkon-chigasaki.jp";
const GL = "https://gladdest-konkatsu.com";
const WA = "https://wa-shonan.jp";
const SB = "https://seabreeze-marriage.jp";
const EN = "https://enishell.jp";
const CITY = "https://www.city.chigasaki.kanagawa.jp";
const CITY_KONKATSU_URL = `${CITY}/machidukuri/1014426/1038248.html`;
const CITY_HOUSING_URL = `${CITY}/machidukuri/1034650/index.html`;
const CITY_KEKKON_URL = `${CITY}/tetsuduki/koseki/1003166.html`;
const CITY_STRATEGY_URL = `${CITY}/_res/projects/default_project/_page_/001/038/237/digitaldenentoshisougousennryaku.pdf`;
const KOIKANA = "https://www.pref.kanagawa.jp/osirase/0214/koikana";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503606";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981470";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506666";

// 代表プラン（1年総額の低い順）。free はお見合い料が無料になる回数。src: 公式サイトの料金ページ（"" は確認できず IBJ の掲載額）
const shops = [
  { id: "49708", name: "Coco de aer", plan: "シンプルプラン", init: 55000, month: 5500, fee: 165000, omiai: 4400, free: 0, src: `${CO}/service/`, apply: "20名" },
  { id: "59708", name: "Lien d’Amour 湘南 結婚相談所", plan: "カジュアルプラン（IBJの掲載額）", init: 27500, month: 4400, fee: 220000, omiai: 0, free: 0, src: "", apply: "記載なし" },
  { id: "98373", name: "結婚相談所Enishell", plan: "マイペースプラン", init: 77000, month: 7700, fee: 220000, omiai: 2200, free: 0, src: `${EN}/menu/`, apply: "150名" },
  { id: "58191", name: "GLADDEST", plan: "GLADプラン", init: 66000, month: 8800, fee: 220000, omiai: 3200, free: 3, src: `${GL}/service-price`, apply: "150件（IBJ）" },
  { id: "28490", name: "Seaside Marriageサザンカンフォート", plan: "シーサイドコース", init: 77000, month: 11000, fee: 220000, omiai: 0, free: 0, src: `${SS}/service`, apply: "20件" },
  { id: "12285", name: "結婚相談所ウィズハート", plan: "スタンダードプラン", init: 77000, month: 12000, fee: 220000, omiai: 0, free: 0, src: `${WH}/`, apply: "200件（IBJ）" },
  { id: "76650", name: "結婚相談所シーブリーズ湘南", plan: "プレミアムプラン", init: 88000, month: 12100, fee: 220000, omiai: 0, free: 0, src: `${SB}/plan/`, apply: "50件（IBJ）" },
  { id: "58593", name: "結婚相談所ホワイトアルバム湘南", plan: "スタンダードプラン", init: 88000, month: 11000, fee: 220000, omiai: 0, free: 0, src: `${WA}/plan/`, apply: "記載なし" },
  { id: "38636", name: "湘南結婚相談室", plan: "オンラインプラン（面談はすべてオンライン）", init: 88000, month: 11000, fee: 253000, omiai: 0, free: 0, src: SH_PRICE_URL, apply: "記載なし" },
  { id: "07944", name: "Everything 湘南", plan: "本気の伴走プラン", init: 88000, month: 14000, fee: 240000, omiai: 0, free: 0, src: `${EV}/plan/`, apply: "100件" },
  { id: "44895", name: "結はふ（Yuwau）", plan: "Well-being婚活プラン", init: 150000, month: 15000, fee: 250000, omiai: 0, free: 0, src: `${YU}/support-price-detail/`, apply: "200件（IBJ）" },
];

// 所在地・面談場所・入会条件（公式サイト。公式にない項目は IBJ の相談所ページ）
const places = [
  { name: "Everything 湘南", loc: "共恵1-7-1", st: "茅ケ崎駅 徒歩2分", meet: "湘南オフィスまたはZoom。会員の面談は月1回（対面・オンライン）", cond: "男女とも20歳以上。同棲を含む事実婚の関係にないこと。男性は安定した収入" },
  { name: "GLADDEST", loc: "新栄町7-5 Chigasaki Biz-naz 3F", st: "茅ケ崎駅 徒歩5分", meet: "無料相談は希望の場所またはZoom（約60分）", cond: "明確な年齢制限なし（主に30代・40代）。県外からの入会も可" },
  { name: "結婚相談所ホワイトアルバム湘南", loc: "新栄町7-5 Chigasaki Biz-naz 3階 C41", st: "茅ケ崎駅 徒歩5分", meet: "無店舗型。カフェなど希望の場所への出張、またはZoom・LINE", cond: "必要書類を提出し、結婚の意思があること。離婚歴や独立直後の収入変動は支障なしと案内" },
  { name: "結婚相談所シーブリーズ湘南", loc: "東海岸南1-7-2", st: "茅ケ崎駅 徒歩10分", meet: "完全予約制。来所・出張・オンライン。会員の面談は月1回", cond: "年齢の条件は記載なし。子どものいる方も可" },
  { name: "Seaside Marriageサザンカンフォート", loc: "中海岸3-10-56 ブルードゥシエル1F東", st: "茅ケ崎駅 徒歩15分以上", meet: "対面・オンライン。シーサイドコースの定期面談は年2回", cond: "年齢の条件は記載なし。再婚・県外の方も可。収入証明は男性のみ必須" },
  { name: "湘南結婚相談室", loc: "南湖（自宅サロン）", st: "茅ケ崎駅 徒歩17分またはバス5分", meet: "自宅サロン、県内・都内への出張、オンライン", cond: "男性は23歳〜60歳くらいで安定した収入、女性は20歳〜60歳くらい" },
  { name: "Coco de aer", loc: "東海岸北付近", st: "記載なし", meet: "無料相談は電話も可。IBJの表示はオンライン面談対応。シンプルプランに定期面談の記載なし", cond: "年齢の条件は記載なし。収入証明書などの提出が必要" },
  { name: "結はふ（Yuwau）", loc: "松が丘付近", st: "記載なし", meet: "Zoomが基本。希望すれば対面も可", cond: "独身で事実婚の関係にないこと。男性は定職と安定した収入" },
  { name: "結婚相談所Enishell", loc: "浜竹2-2", st: "辻堂駅 徒歩5分", meet: "喫茶店やホテルのラウンジなど希望の場所、オンライン、電話。会員の面談は月1回", cond: "独身で結婚に前向きなこと。簡単な審査あり。離婚歴は可" },
  { name: "結婚相談所ウィズハート", loc: "常盤町3丁目", st: "辻堂駅 徒歩13分", meet: "月1回の「しあわせ会議」（面談）。IBJの表示はオンライン面談対応", cond: "年齢の条件は記載なし。収入証明書は男性のみ" },
  { name: "Lien d’Amour 湘南 結婚相談所", loc: "浜竹付近", st: "記載なし", meet: "IBJの表示はオンライン面談対応", cond: "公式サイトを確認できず" },
];

// 条件つきのプラン（公式サイトの額）
const condPlans = [
  { shop: "結婚相談所ホワイトアルバム湘南", plan: "20代限定プラン", init: 44000, month: 8800, fee: 176000, src: `${WA}/plan/` },
  { shop: "結婚相談所ウィズハート", plan: "20代応援プラン", init: 66000, month: 9900, fee: 187000, src: `${WH}/` },
  { shop: "結婚相談所ホワイトアルバム湘南", plan: "再婚応援プラン（離婚経験のある方）", init: 66000, month: 9900, fee: 198000, src: `${WA}/plan/` },
  { shop: "結婚相談所シーブリーズ湘南", plan: "茅ヶ崎割・サザンプラン（茅ヶ崎市に出身・在住・勤務などの縁がある方）", init: 66000, month: 9680, fee: 220000, src: `${SB}/plan/` },
];

// 人口動態統計（確定数）中巻 総覧 第2表（14神奈川県）
const trend = [
  { year: 2019, city: 1015, div: 368, fuji: 2137, hira: 1059, kama: 691, samu: 206, pref: 45922 },
  { year: 2020, city: 885, div: 351, fuji: 1814, hira: 925, kama: 621, samu: 191, pref: 39641 },
  { year: 2021, city: 842, div: 335, fuji: 1847, hira: 851, kama: 556, samu: 177, pref: 38664 },
  { year: 2022, city: 902, div: 373, fuji: 1904, hira: 889, kama: 559, samu: 198, pref: 40191 },
  { year: 2023, city: 850, div: 352, fuji: 1775, hira: 829, kama: 539, samu: 184, pref: 38176 },
  { year: 2024, city: 875, div: 338, fuji: 1851, hira: 902, kama: 536, samu: 169, pref: 39586 },
  { year: 2025, city: 853, div: 350, fuji: 1957, hira: 893, kama: 597, samu: 153, pref: 40263 },
];

// 令和7年国勢調査 不詳補完値 第4-3表（国籍総数）。t=総数 u=未婚。k=神奈川県 j=全国 の未婚率
const census = [
  { age: "25〜29歳", tM: 5300, uM: 4101, tF: 5325, uF: 3606, kM: "80.1%", kF: "71.9%", jM: "77.1%", jF: "68.9%" },
  { age: "30〜34歳", tM: 5745, uM: 2834, tF: 5779, uF: 2117, kM: "55.1%", kF: "42.2%", jM: "53.8%", jF: "41.9%" },
  { age: "35〜39歳", tM: 6504, uM: 2383, tF: 6392, uF: 1658, kM: "42.8%", kF: "29.6%", jM: "41.7%", jF: "29.7%" },
  { age: "40〜44歳", tM: 7632, uM: 2244, tF: 7987, uF: 1535, kM: "35.3%", kF: "22.8%", jM: "34.4%", jF: "23.1%" },
  { age: "45〜49歳", tM: 9103, uM: 2392, tF: 9190, uF: 1644, kM: "31.5%", kF: "19.7%", jM: "30.6%", jF: "20.4%" },
];

const COST_MEDIAN = 399200;

export const metadata: Metadata = {
  title: "茅ヶ崎の結婚相談所11件の料金｜1年総額は286,000〜580,000円、入会条件と面談場所",
  description:
    "茅ヶ崎市内のIBJ加盟相談所11件の1年総額（成婚料込み）は中央値440,000円です。10件は公式サイトで料金を照合し、所在地・面談場所・入会条件・お見合い料・お試しプラン、市と県の支援、婚姻件数を整理しました。",
  alternates: { canonical: "/knowledge/chigasaki/" },
};

const faqs = [
  {
    q: "茅ヶ崎市内に結婚相談所は何件ありますか？",
    a: "2026年12月23日時点で、IBJの茅ヶ崎市のページには11件が掲載されています。茅ケ崎駅から徒歩10分以内の表示があるのは、Everything 湘南（徒歩2分）、GLADDESTとホワイトアルバム湘南（いずれも徒歩5分）、シーブリーズ湘南（徒歩10分）の4件です。IBJ以外の連盟だけに加盟する相談所は、この件数に含まれません。",
  },
  {
    q: "茅ヶ崎の結婚相談所の費用は1年でいくらですか？",
    a: "11件の代表プランについて、入会時の支払い・月会費12か月分・成婚料を合計した1年総額は286,000円〜580,000円、中央値は440,000円です（当サイト算出・税込）。11件中7件は成婚料が220,000円です。最も低いCoco de aerのシンプルプランは、別にお見合い料が1回4,400円かかります。",
  },
  {
    q: "茅ヶ崎市民向けの割引がある結婚相談所はありますか？",
    a: "結婚相談所シーブリーズ湘南に、茅ヶ崎市に出身・在住・勤務などの縁がある方を対象とした「茅ヶ崎割・サザンプラン」があります。公式サイトの金額は入会金33,000円・システム登録料33,000円・月会費と活動サポート費の合計9,680円・成婚料220,000円で、1年総額は402,160円です。同じ相談所のプレミアムプランより51,040円低くなります。",
  },
  {
    q: "茅ヶ崎市の婚活支援や新婚世帯への補助はありますか？",
    a: "茅ヶ崎市の公式サイトには「婚活」のページがあり、神奈川県の「恋カナ！プロジェクト」を案内しています。市が主催する婚活イベントや結婚相談、結婚新生活支援事業の案内は、2026年12月23日の時点で確認できませんでした。恋カナ！の新婚世帯等への経済的補助事業の一覧（13市町村）にも茅ヶ崎市の掲載はありません。",
  },
  {
    q: "入会前に試せるプランはありますか？",
    a: "公式サイトでは、Everything 湘南（月会費14,000円のみで1か月間）、ウィズハート（月会費7,500円で2か月）、Enishell（月会費12,100円で2か月）、GLADDEST（登録料・入会金・月会費が無料）の4件がお試しのプランを案内しています。お見合いの成立後に通常プランへ移行するものや、成婚料が通常より高いものがあるため、移行の条件を事前にご確認ください。",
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
  headline: "茅ヶ崎の結婚相談所11件の1年総額、入会条件、面談場所と、市・神奈川県の結婚支援",
  description:
    "IBJに掲載された茅ヶ崎市内の結婚相談所11件について、公式サイトで照合した料金、所在地と面談場所、入会条件、お見合い料、お試しプラン、成婚とみなす条件を整理し、市と県の結婚支援、婚姻件数、未婚率を掲載しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/chigasaki/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "茅ヶ崎の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/chigasaki/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const nameCell = "min-w-[11rem]";
const tr = "border-t border-[#E5DCCF] align-top";
const note = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const num = (n: number) => n.toLocaleString("ja-JP");
const total = (p: { init: number; month: number; fee: number }) => p.init + p.month * 12 + p.fee;
const omiaiCost = (p: { omiai: number; free: number }, times: number) => p.omiai * Math.max(0, times - p.free);
const median = (v: number[]) => {
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const pct = (from: number, to: number) => (((to - from) / from) * 100).toFixed(1);
const rate = (u: number, t: number) => `${((u / t) * 100).toFixed(1)}%`;

export default function KnowledgeChigasaki() {
  const totals = shops.map(total);
  const tMin = Math.min(...totals);
  const tMax = Math.max(...totals);
  const tMed = median(totals);
  const under = totals.filter((t) => t < COST_MEDIAN).length;
  const under12 = shops.filter((s) => total(s) + omiaiCost(s, 12) < COST_MEDIAN).length;
  const fee220 = shops.filter((s) => s.fee === 220000).length;
  const first = trend[0];
  const y2023 = trend[4];
  const last = trend[trend.length - 1];
  const men = census.slice(0, 3).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(0, 3).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "茅ヶ崎の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          茅ヶ崎の結婚相談所11件：1年総額286,000〜580,000円の内訳、入会条件、面談場所
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月23日（料金・所在地・入会条件と、市・県の事業は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和7年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />茅ヶ崎市内のIBJ加盟相談所は11件で、1年総額の中央値は{yen(tMed)}です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>入会時の支払い・月会費12か月分・成婚料を合わせた1年総額は<strong>{yen(tMin)}〜{yen(tMax)}</strong>です。最も低いのはCoco de aerのシンプルプラン（{yen(tMin)}、ほかにお見合い料が1回4,400円）、お見合い料がかからないプランではLien d’Amour 湘南（300,300円）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>茅ケ崎駅から徒歩10分以内の表示があるのは<strong>Everything 湘南（2分）・GLADDEST（5分）・ホワイトアルバム湘南（5分）・シーブリーズ湘南（10分）</strong>の4件です。Enishell（徒歩5分）とウィズハート（徒歩13分）は辻堂駅が最寄りです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>茅ヶ崎市に出身・在住・勤務などの縁がある方は、<strong>シーブリーズ湘南の「茅ヶ崎割・サザンプラン」（1年総額402,160円）</strong>を利用できます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市の公式サイトの「婚活」のページは、神奈川県の「恋カナ！プロジェクト」を案内する内容です。市が主催する婚活イベントと新婚世帯への補助は、確認できませんでした。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>茅ヶ崎市内の結婚相談所11件の料金（1年総額の低い順）</h2>
          <div className={body}>
            <p>
              IBJの茅ヶ崎市のページに掲載されている11件すべての料金です。「1年総額」は、入会時の支払い（入会金・登録料・活動サポート費など）、月会費12か月分、成婚料の合計で、入会から1年で成婚した場合の目安です。お見合い料・写真撮影料・オプションは含めていません。プランが複数ある相談所は、年齢・婚歴・居住地・モニター活動などの条件がなく、お試しでもないプランのうち、1年総額が最も低いものを載せています。並びは金額の順で、サービスの評価ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} ${nameCell}`}>相談所・プラン</th><th className={th}>入会時の支払い</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th><th className={th}>お見合い料（1回）</th><th className={th}>申込みの上限（月）</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}>
                      <td className={`${td} ${nameCell}`}><a href={s.src || ibj(s.id)} {...ext}>{s.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{s.plan}</span></td>
                      <td className={td}>{yen(s.init)}</td>
                      <td className={td}>{yen(s.month)}</td>
                      <td className={td}>{yen(s.fee)}</td>
                      <td className={`${td} font-medium`}>{yen(total(s))}</td>
                      <td className={td}>{yen(s.omiai)}{s.free ? `（${s.free}回まで無料）` : ""}</td>
                      <td className={td}>{s.apply}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              11件の中央値は、入会時の支払い{yen(median(shops.map((s) => s.init)))}、月会費{yen(median(shops.map((s) => s.month)))}、成婚料{yen(median(shops.map((s) => s.fee)))}で、{fee220}件は成婚料が220,000円です。当サイトが料金を確認した<Link href="/knowledge/cost/" className="underline">民間22社の1年総額</Link>は125,400〜807,400円、中央値{yen(COST_MEDIAN)}で、これを下回る茅ヶ崎市内の相談所は{under}件です。月1回・年12回のお見合いをした場合のお見合い料を加えると、下回るのは{under12}件（Coco de aer・Lien d’Amour 湘南）になります。
            </p>
            <p>
              料金は、公式サイトを確認できた10件でIBJの掲載額と照合しました。上の表のプランで一致したのは9件です。湘南結婚相談室は公式サイトの金額を採用しています。あわせて、公式サイトの表示に確認が必要な点がある1件も記載します。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>湘南結婚相談室</strong>：IBJには、口コミやSNSへの投稿などのモニター活動を行う「モニタープラン」（公式サイトの金額で1年総額413,600円）だけが掲載されています。上の表には、モニター活動の条件がなく総額が最も低いオンラインプランを、公式サイトの料金表から載せました。入会金55,000円と登録料33,000円は全プラン共通で、入会時には当月の月会費も合わせて支払います。</li>
              <li><strong>ホワイトアルバム湘南</strong>：公式サイトは「初期費用合計88,000円」と表示しており、IBJの掲載額と一致します。ただし、内訳として記載されている入会金22,000円・システム登録料22,000円・活動サポート費66,000円を足すと110,000円になります。差22,000円の理由は確認できなかったため、入会時の支払い額は無料相談でご確認ください。公式サイトの料金表には税込・税抜の表記がありません。</li>
            </ul>
            <p>
              このほか、Coco de aerのベーシックプランは、公式サイトでは初期費用110,000円・申込み月40名、IBJでは66,000円・月50件と記載が分かれています。Everything 湘南の申込み上限も、公式サイトは月100件、IBJは月200件です。入会前に、最新の金額と件数を書面でご確認ください。
            </p>
            <p className={note}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ 茅ヶ崎市のページ</a>と各相談所ページ（<a href={ibj("59708")} {...ext}>Lien d’Amour 湘南</a>・<a href={ibj("38636")} {...ext}>湘南結婚相談室</a>・<a href={ibj("58593")} {...ext}>ホワイトアルバム湘南</a>・<a href={ibj("49708")} {...ext}>Coco de aer</a>・<a href={ibj("07944")} {...ext}>Everything 湘南</a>ほか）、表の各リンク先の公式料金ページ（いずれも2026年12月23日確認・税込。税表記のないものは本文に記載）。Lien d’Amour 湘南は、IBJで入会時初期費用0円とは別に掲載されている登録料11,000円と活動サポート費16,500円を加えています。「申込みの上限」に（IBJ）とあるものはIBJの掲載値です。1年総額と中央値は当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>相談所ごとの所在地・面談場所・入会条件</h2>
          <div className={body}>
            <p>
              茅ヶ崎市内の相談所には、来所できる事務所を持つ相談所のほか、出張やオンラインを中心とする相談所があります。通いやすさを重視する場合は、所在地に加えて、面談をどこで行うかを確認しておくと比較しやすくなります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} ${nameCell}`}>相談所</th><th className={`${th} min-w-[10rem]`}>所在地・最寄り駅</th><th className={th}>無料相談・面談の場所</th><th className={th}>入会条件</th></tr></thead>
                <tbody>
                  {places.map((p) => (
                    <tr key={p.name} className={tr}><td className={`${td} ${nameCell}`}>{p.name}</td><td className={`${td} min-w-[10rem]`}>{p.loc}<br /><span className="text-xs text-[#2C2C2C]/55">{p.st}</span></td><td className={td}>{p.meet}</td><td className={td}>{p.cond}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年齢の条件を数字で示しているのは、Everything 湘南（男女とも20歳以上）と湘南結婚相談室（男性23歳〜60歳くらい、女性20歳〜60歳くらい）の2件です。GLADDESTは明確な年齢制限を設けず、主に30代・40代の方が中心と案内しています。サザンカンフォートは、料金ページで20代限定と60代以上限定のプランがあることを案内しており、金額は問い合わせが必要です。
            </p>
            <p>
              入会時には、独身証明書や住民票（いずれも3か月以内に発行されたもの）、本人確認書類、短大卒以上の方は学歴の証明書などを求める相談所が多く、収入証明書は男性だけに求める相談所と、男女を分けずに求める相談所があります。Coco de aerは、IBJの独身証明書取得代行サービス（オンライン申請・郵送料込み2,600円）を利用できると案内しています。年齢の条件を全国の相談所で比べる場合は、<Link href="/knowledge/nyukai-nenrei/" className="underline">結婚相談所は何歳から入会できるか</Link>をご覧ください。
            </p>
            <p className={note}>出典：<a href={`${EV}/plan/`} {...ext}>Everything 湘南</a>・<a href={`${GL}/qa`} {...ext}>GLADDEST</a>・<a href={`${WA}/faq/`} {...ext}>ホワイトアルバム湘南</a>・<a href={`${SB}/faq/`} {...ext}>シーブリーズ湘南</a>・<a href={`${SS}/flow`} {...ext}>サザンカンフォート</a>・<a href={SH_PRICE_URL} {...ext}>湘南結婚相談室</a>・<a href={`${CO}/follow/`} {...ext}>Coco de aer</a>・<a href={`${YU}/faq/`} {...ext}>結はふ</a>・<a href={`${EN}/flow/`} {...ext}>Enishell</a>・<a href={`${WH}/step/`} {...ext}>ウィズハート</a>の公式サイトと、<a href={IBJ_CITY_URL} {...ext}>IBJ</a>の各相談所ページ（いずれも2026年12月23日確認）。駅からの徒歩分数は、Everything 湘南・湘南結婚相談室・Enishellが公式サイト、ほかはIBJの表示です。「記載なし」は、確認したページに記載が見当たらなかったことを示します。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>お見合い料のあるプランと無料のプランは、年何回で逆転するか</h2>
          <div className={body}>
            <p>
              1年総額が低いプランの一部は、お見合いのたびに料金がかかります。同じ相談所の「お見合い料あり」と「お見合い料なし」のプランについて、1年で成婚した場合の合計が並ぶ回数を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} ${nameCell}`}>相談所</th><th className={th}>お見合い料ありのプラン</th><th className={th}>お見合い料なしのプラン</th><th className={th}>合計が並ぶ回数（年間）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={`${td} ${nameCell}`}>Enishell</td><td className={td}>マイペースプラン<br />389,400円＋2,200円×回数</td><td className={td}>スタンダードプラン<br />442,200円</td><td className={td}>24回（月2回）で同額</td></tr>
                  <tr className={tr}><td className={`${td} ${nameCell}`}>GLADDEST</td><td className={td}>GLADプラン<br />391,600円＋3,200円×4回目以降の回数</td><td className={td}>GLADDESTプラン<br />441,000円</td><td className={td}>19回からGLADDESTプランが低い</td></tr>
                  <tr className={tr}><td className={`${td} ${nameCell}`}>Coco de aer</td><td className={td}>シンプルプラン<br />286,000円＋4,400円×回数</td><td className={td}>ベーシックプラン<br />462,000円</td><td className={td}>40回で同額</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Enishellは公式サイトでも、お見合いを月2回までと想定する方にマイペースプランを案内しており、計算の結果と一致します。プランの差はお見合い料だけではありません。Coco de aerのベーシックプランには年12回の面談が含まれますが、シンプルプランの説明に定期面談の記載はありません。GLADDESTの面談は、GLADDESTプランが月2回、GLADプランが月1回です。
            </p>
            <p className={note}>出典：<a href={`${EN}/menu/`} {...ext}>Enishell「プラン・料金」</a>・<a href={`${GL}/service-price`} {...ext}>GLADDEST「サービス・料金」</a>・<a href={`${CO}/service/`} {...ext}>Coco de aer「サービス・料金」</a>（いずれも2026年12月23日確認・税込）。回数は当サイトの計算です。お見合い時の飲食代・交通費は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>年齢・再婚・地元の条件がつくプランと、お試しプラン</h2>
          <div className={body}>
            <p>条件に当てはまる場合は、次のプランで費用を抑えられます。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} ${nameCell}`}>相談所</th><th className={`${th} min-w-[11rem]`}>プラン・条件</th><th className={th}>入会時の支払い</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {condPlans.map((p) => (
                    <tr key={p.plan} className={tr}><td className={`${td} ${nameCell}`}><a href={p.src} {...ext}>{p.shop}</a></td><td className={`${td} min-w-[11rem]`}>{p.plan}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(total(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              湘南結婚相談室は、公式サイトに「シングルマザー応援プラン」を掲載しています。金額は税別で、入会金25,000円・システム登録料30,000円・月会費8,000円・成婚料180,000円・お見合い料0円です。1年総額は税別331,000円、消費税10%を加えると364,100円になります。成婚後に毎年、家族写真つきの年賀状を送ることが条件です。Enishellには、他の相談所から移籍する方の登録料22,000円が0円になる割引があります（予告なく中止する場合があると記載）。お子さんのいる方の婚活は<Link href="/knowledge/single-mother/" className="underline">シングルマザーの婚活・再婚</Link>でも整理しています。
            </p>
            <p>入会前に活動を試せるプランは、4件が公式サイトで案内しています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} ${nameCell}`}>相談所・プラン</th><th className={th}>期間</th><th className={th}>費用</th><th className={th}>移行の条件など</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={`${td} ${nameCell}`}><a href={`${WH}/`} {...ext}>ウィズハート</a><br />2ヶ月おためしプラン</td><td className={td}>2か月</td><td className={td}>月会費7,500円。入会金・登録料0円、お見合い料は月2回まで無料、成婚料220,000円</td><td className={td}>写真撮影の同行などの「セブンサポート」は対象外。終了後は通常コースへ移行、または活動内容を相談</td></tr>
                  <tr className={tr}><td className={`${td} ${nameCell}`}><a href={`${EN}/menu/`} {...ext}>Enishell</a><br />トライアルプラン</td><td className={td}>2か月</td><td className={td}>月会費12,100円。入会金・登録料なし</td><td className={td}>お見合いが成立した段階で入会金・登録料を支払い。写真撮影料は自己負担</td></tr>
                  <tr className={tr}><td className={`${td} ${nameCell}`}><a href={`${EV}/plan/`} {...ext}>Everything 湘南</a><br />トライアルプラン</td><td className={td}>1か月</td><td className={td}>月会費14,000円のみ</td><td className={td}>申込みは月10件まで。お見合いが成立した時点で通常プランへ移行</td></tr>
                  <tr className={tr}><td className={`${td} ${nameCell}`}><a href={`${GL}/service-price`} {...ext}>GLADDEST</a><br />GLAD TRIALプラン</td><td className={td}>記載なし</td><td className={td}>登録料・入会金・月会費0円、お見合い料1回3,200円、成婚料330,000円</td><td className={td}>お見合いの確定後に通常会員へ登録（登録料・入会金は不要、月会費が発生）。登録後も成婚料は330,000円</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              GLADDESTのお試しプランは入会時の負担がない一方、成婚料が通常の220,000円より110,000円高く設定されています。GLADプランの登録料と入会金は計66,000円のため、成婚まで進んだ場合の合計はお試しプランのほうが高くなる可能性があります。
            </p>
            <p className={note}>出典：表の各リンク先の公式サイト、<a href={SH_SINGLE_URL} {...ext}>湘南結婚相談室「シングルマザー応援プラン」</a>（いずれも2026年12月23日確認）。ウィズハートと湘南結婚相談室の料金表は画像で掲載されています。ホワイトアルバム湘南の公式料金表には税込・税抜の表記がありません（IBJの同じプランは税込で同額）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>成婚料がかかる条件と、途中でやめた場合の返金</h2>
          <div className={body}>
            <p>
              成婚料は「結婚が決まったとき」に限らず、相談所が成婚とみなす状態になった時点で発生する場合があります。茅ヶ崎市内の相談所のうち、公式サイトで条件を確認できたのは次の4件です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} ${nameCell}`}>相談所</th><th className={th}>成婚とする状態（公式サイトの記載の要約）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={`${td} ${nameCell}`}><a href={`${EV}/plan/`} {...ext}>Everything 湘南</a></td><td className={td}>結婚・婚約のほか、結婚の口約束、宿泊を伴う旅行、婚前交渉、同棲、交際期間が6か月を経過した場合など</td></tr>
                  <tr className={tr}><td className={`${td} ${nameCell}`}><a href={`${SB}/plan/`} {...ext}>シーブリーズ湘南</a></td><td className={td}>結婚・婚約のほか、結婚の口約束、宿泊を伴う旅行、婚前交渉、同棲、交際期間が6か月を経過した場合など</td></tr>
                  <tr className={tr}><td className={`${td} ${nameCell}`}><a href={`${SS}/service`} {...ext}>サザンカンフォート</a></td><td className={td}>上記に加えて「宿泊」。交際期間は原則3か月で、延長して通算6か月を経過した場合も含む</td></tr>
                  <tr className={tr}><td className={`${td} ${nameCell}`}><a href={`${YU}/faq/`} {...ext}>結はふ</a></td><td className={td}>真剣交際を経て、2人が結婚に向けて進む意思を確認し、交際を終了（成婚退会）すること。入籍や挙式の有無は問わない</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              中途解約の扱いも相談所によって異なります。Everything 湘南とGLADDESTは、契約日から8日間のクーリング・オフ期間を過ぎた後も解約はできるものの、初期費用は返金しないと記載しています。シーブリーズ湘南は、未提供の役務に相当する料金がある場合は所定の計算方法で返金するとしています。サザンカンフォートは、料金ページで成婚以外の退会時に活動サポート費を月割りで返金すると案内する一方、特定商取引法に基づく表記では初期費用の返金はできないとしており、記載が分かれています。契約前に概要書面で返金の計算方法をご確認ください。
            </p>
            <p>
              法律上の解約料の上限などは<Link href="/knowledge/kaiyaku/" className="underline">解約・返金のルール</Link>、退会後に結婚した場合の扱いは<Link href="/knowledge/seikonryou-taikaigo/" className="underline">退会後の結婚と成婚料</Link>で整理しています。
            </p>
            <p className={note}>出典：表の各リンク先と、<a href={`${EV}/newsletter-policy/`} {...ext}>Everything 湘南</a>・<a href={`${GL}/law`} {...ext}>GLADDEST</a>・<a href={`${SB}/k_dir/tokushou/`} {...ext}>シーブリーズ湘南</a>・<a href={`${SS}/law`} {...ext}>サザンカンフォート</a>の特定商取引法に基づく表記（いずれも2026年12月23日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>茅ヶ崎市と神奈川県の婚活・結婚支援</h2>
          <div className={body}>
            <p>
              茅ヶ崎市の公式サイトには「婚活」のページがあります（2020年3月10日更新）。内容は神奈川県の「恋カナ！プロジェクト」の案内で、市が主催するイベントや相談窓口の掲載はありません。市の現在の総合戦略（2024年9月策定・2024〜2028年度）は「結婚・出産・子育ての希望をかなえ、茅ヶ崎への人の流れをつくる」を基本目標に掲げていますが、婚活イベントや新婚世帯への補助の記載は見当たりませんでした。
            </p>
            <p>
              新婚世帯の家賃や引越費用を補助する結婚新生活支援事業も、市の公式サイトの住宅政策のページや婚姻届のページ、Web検索では確認できませんでした。県の一覧に補助事業が掲載されている13市町村にも、茅ヶ崎市は含まれていません。隣の寒川町には、結婚新生活支援給付金（さむかわpay 6万5千ポイントまたは現金6万円）があり、町が定める要件を満たす世帯が対象です。
            </p>
            <p>
              恋カナ！の婚活イベントは、会員登録制のマッチングではなく、回ごとに申し込む形式です。令和7年度と令和8年度の開催一覧に、茅ヶ崎市内の回はありません。2026年12月17日に募集が始まった次の3回は、独身で神奈川県在住の方が対象のため、茅ヶ崎市民も年齢条件に合えば申し込めます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[9rem]`}>開催日・会場</th><th className={th}>内容</th><th className={th}>年齢条件</th><th className={th}>参加費</th><th className={th}>定員</th><th className={th}>申込期限</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={`${td} min-w-[9rem]`}><a href={`${KOIKANA}/event/detail_2026_13.html`} {...ext}>2027年1月16日</a><br />逗子市</td><td className={td}>ハーバリウムボールペン作り</td><td className={td}>22〜35歳</td><td className={td}>3,000円</td><td className={td}>男女各20名</td><td className={td}>2027年1月6日14時</td></tr>
                  <tr className={tr}><td className={`${td} min-w-[9rem]`}><a href={`${KOIKANA}/event/detail_2026_14.html`} {...ext}>2027年1月24日</a><br />二宮町</td><td className={td}>灯りのデザイン体験</td><td className={td}>30〜45歳</td><td className={td}>3,800円</td><td className={td}>男女各25名</td><td className={td}>2027年1月8日14時</td></tr>
                  <tr className={tr}><td className={`${td} min-w-[9rem]`}><a href={`${KOIKANA}/event/detail_2026_15.html`} {...ext}>2027年2月20日</a><br />川崎市</td><td className={td}>家事を分担する料理体験</td><td className={td}>28〜39歳</td><td className={td}>3,000円</td><td className={td}>男女各18名</td><td className={td}>2027年2月5日14時</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              応募が定員を超えた場合は抽選で、残席数は公表されていません。恋カナ！のイベントを通じて成婚し、成婚レポートの作成に協力するなどの要件を満たした夫婦には、県から結婚祝い金（1組3万円、顔写真を掲載する場合は8万円）が支給されます。恋カナ！のサイトの更新情報に、事業停止の告知はありませんでした。
            </p>
            <p className={note}>出典：<a href={CITY_KONKATSU_URL} {...ext}>茅ヶ崎市「婚活」</a>・<a href={CITY_STRATEGY_URL} {...ext}>茅ヶ崎市デジタル田園都市構想総合戦略</a>・<a href={CITY_HOUSING_URL} {...ext}>茅ヶ崎市「住まい（住宅政策）」</a>・<a href={CITY_KEKKON_URL} {...ext}>茅ヶ崎市「結婚するとき（婚姻届）」</a>・<a href={`${KOIKANA}/index.html`} {...ext}>恋カナ！プロジェクト</a>（2026年12月17日更新）・<a href={`${KOIKANA}/event/`} {...ext}>同「婚活イベント情報」</a>・<a href={`${KOIKANA}/support/list02.html`} {...ext}>同「新婚世帯等への経済的補助事業」</a>・<a href={`${KOIKANA}/oiwaikin/`} {...ext}>同「結婚祝い金について」</a>（いずれも2026年12月23日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>茅ヶ崎市の婚姻件数の推移</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>茅ヶ崎市の婚姻</th><th className={th}>茅ヶ崎市の離婚</th><th className={th}>藤沢市の婚姻</th><th className={th}>平塚市の婚姻</th><th className={th}>鎌倉市の婚姻</th><th className={th}>寒川町の婚姻</th><th className={th}>神奈川県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.div)}件</td><td className={td}>{num(t.fuji)}件</td><td className={td}>{num(t.hira)}件</td><td className={td}>{num(t.kama)}件</td><td className={td}>{num(t.samu)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の茅ヶ崎市の婚姻件数は{num(last.city)}件で、2019年の{num(first.city)}件から{Math.abs(Number(pct(first.city, last.city)))}%減りました。減少率は神奈川県全体（{Math.abs(Number(pct(first.pref, last.pref)))}%）より大きくなっています。2023年と比べた増加率は{pct(y2023.city, last.city)}%にとどまり、藤沢市（{pct(y2023.fuji, last.fuji)}%増）・平塚市（{pct(y2023.hira, last.hira)}%増）・鎌倉市（{pct(y2023.kama, last.kama)}%増）が持ち直しているのとは傾向が異なります。市外で出会って結婚した方も含むため、相談所の成婚数を示すものではありません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（14神奈川県）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月23日確認）。増減率は当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>茅ヶ崎市の年代別の未婚率（令和7年国勢調査）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>茅ヶ崎市の未婚者（男性／女性）</th><th className={th}>茅ヶ崎市の未婚率（男性／女性）</th><th className={th}>神奈川県（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{rate(c.uM, c.tM)}／{rate(c.uF, c.tF)}</td><td className={td}>{c.kM}／{c.kF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              茅ヶ崎市の未婚率は、25〜49歳の男女すべての年代で神奈川県の値を下回っています。差が最も大きいのは35〜39歳の男性で、6.2ポイントです。25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の{(men / women).toFixed(2)}倍です。同じ計算で神奈川県は1.33倍、全国は1.29倍のため、茅ヶ崎市は男女の人数差が県や全国より小さい地域といえます。
            </p>
            <p>
              IBJに加盟する相談所の会員は、市内に限らずIBJの会員とお見合いができるため、市内の未婚者数がそのままお相手の候補数になるわけではありません。全国の年代別の人数差は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>をご覧ください。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和7年国勢調査」不詳補完値 第4-3表（e-Stat）</a>（2026年12月23日確認）。未婚率は未婚者数を総数で割って当サイトが算出しました。配偶関係の不詳を補完した値のため、令和2年国勢調査の不詳を除いて算出した当サイトの他のページの値とは、そのまま比較できません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>Lien d’Amour 湘南は公式サイトを確認できず、IBJの掲載内容だけで料金と所在地を記載しています。入会条件は確認できていません。</li>
              <li>ホワイトアルバム湘南の公式サイトとIBJの初期費用の差（22,000円）の理由と、公式料金表が税込かどうかは確認できませんでした。</li>
              <li>ウィズハート・湘南結婚相談室・Coco de aer・GLADDEST・Enishell・ホワイトアルバム湘南が成婚とみなす具体的な条件は、確認した公式ページに記載が見当たりませんでした。</li>
              <li>茅ヶ崎市在住の会員数や成婚者数は、確認した各相談所の公式ページに記載が見当たりませんでした。</li>
              <li>IBJ以外の連盟だけに加盟する茅ヶ崎市内の相談所の数は確認できていません。</li>
              <li>茅ヶ崎市の結婚新生活支援事業と市主催の婚活イベントは、市の公式サイトとWeb検索で確認できませんでした。最新の状況は市の窓口にお問い合わせください。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/fujisawa/" className={pill}>藤沢市の婚活</Link>
            <Link href="/knowledge/hiratsuka/" className={pill}>平塚の婚活</Link>
            <Link href="/knowledge/odawara/" className={pill}>小田原市の婚活支援</Link>
            <Link href="/area/yokohama/" className={pill}>横浜の結婚相談所</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>入会できる年齢</Link>
            <Link href="/knowledge/kaiyaku/" className={pill}>解約・返金のルール</Link>
            <Link href="/knowledge/saikon/" className={pill}>離婚後の再婚</Link>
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

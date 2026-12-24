import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-19 確認）。
// ・平塚市内のIBJ加盟相談所：IBJ「神奈川県平塚市のおすすめ結婚相談所一覧」（https://www.ibjapan.com/area/kanagawa/hiratsuka/ 「相談所数 1 件」＝結婚相談所バディ）
//   同ページの神奈川県の会員データ（登録会員数10,289名・先月末時点／成婚者数1,989名・昨年実績／男性58.4%・女性41.6%）
// ・近隣3市：IBJ の茅ヶ崎市（/area/kanagawa/chigasaki/ 「相談所数 11 件」）・秦野市（/hadano/ 「2 件」）・厚木市（/atsugi/ 「6 件」）。「近くにある結婚相談所」欄の店は含めない
// ・料金：各相談所ページ（/area/kanagawa/<id>/）の料金プラン欄（全41プラン・税込）。1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（お見合い料・オプションは含めない。/knowledge/cost/ と兄弟ページと同じ定義）
//   代表プラン：年齢（20代）・婚歴（再婚）・居住地（茅ヶ崎割）・モニター活動・法人向けの条件がないプランのうち1年総額が最も低いもの。元の行は ibj_plans.csv・ibj_shop_summary.csv、集計は scripts/agg.py
//   公式サイトの値で置き換えた行：結婚相談所バディ（marriage-buddy.com/price/：入会金22,000＋登録料22,000＋活動サポート費60,500・月会費8,800・成婚料220,000のマイペースコース。IBJ未掲載）、
//   ハピ婚エージェント（hapikon-agent.com：入会金55,000＋登録料33,000・月会費10,000・成婚料195,000。IBJの掲載は初期55,000・成婚料19,500）。
//   Lien d’Amour 湘南はIBJの入会時初期費用0円の欄に別掲の登録料11,000円・活動サポート費16,500円を初期費用として加算（公式サイトの記載なし）
//   湘南結婚相談室は公式サイトの料金表画像（shonan-marriage.com/結婚相談所について/ ・2026-12-23確認）のオンラインプラン（入会金55,000＋登録料33,000・月会費11,000・成婚料253,000）。IBJの掲載は条件つきのモニタープランのみのため差し替え
//   シーブリーズ湘南（seabreeze-marriage.jp/plan/）・ホワイトアルバム湘南（wa-shonan.jp/plan/）は2026-12-23に公式とIBJを再確認。ホワイトアルバム湘南の公式は「初期費用合計88,000円」と表示（内訳3項目の合計は110,000円）
//   第一ステージは公式（dai1stg-primopasso.jp/cont3/main.html）の金額とIBJの掲載額が一致
// ・民間22社の1年総額（成婚料込み）：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）
// ・平塚市の公式サイト：「少子化対策」カテゴリ（/kodomo/index_00002.html）は「こども政策フレーム」「こどもまんなか応援サポーター宣言」の2件、「結婚・離婚」（/todokede/kekkon.html）は届出のリンク集
// ・平塚市「こども・若者に関するアンケート調査 集計結果」（令和7年2月、https://www.city.hiratsuka.kanagawa.jp/common/200173313.pdf）：16〜29歳3,000人・回答593件。問7-4・問8の件数を転記、割合は当サイト算出
// ・恋カナ！（神奈川県）：NEWS（2026.12.17 第13〜15回の募集開始）、婚活イベント一覧（令和8年度16回に平塚市内開催なし、令和7年度第7回が平塚市美術館 2025/11/1）、
//   第7回詳細（2,000円・35〜49歳・男女各22名）、第14回詳細（二宮町 2027/1/24・3,800円・30〜45歳・男女各25名・申込 12/17〜1/8）、
//   市町村の新婚世帯等への経済的補助事業の一覧（13市町村。平塚市の掲載なし、秦野市60万円・寒川町6万円等）、結婚祝い金（3万円／顔写真つき8万円）
// ・婚姻件数・離婚件数・出生数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（14神奈川県）
//   e-Stat statInfId 2019=000031981470 / 2020=000032118493 / 2021=000032235734 / 2022=000040101487 / 2023=000040207080 / 2024=000040320342 / 2025=000040503606（fileKind=1）。増減率は当サイト算出（vital_rows.csv）
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係「不詳」）で当サイト算出（census_rows.csv・census_calc.csv）

const IBJ_HIRATSUKA_URL = "https://www.ibjapan.com/area/kanagawa/hiratsuka/";
const IBJ_CHIGASAKI_URL = "https://www.ibjapan.com/area/kanagawa/chigasaki/";
const IBJ_HADANO_URL = "https://www.ibjapan.com/area/kanagawa/hadano/";
const IBJ_ATSUGI_URL = "https://www.ibjapan.com/area/kanagawa/atsugi/";
const ibj = (id: string) => `https://www.ibjapan.com/area/kanagawa/${id}/`;
const SHONAN_PRICE_URL = "https://www.shonan-marriage.com/%E7%B5%90%E5%A9%9A%E7%9B%B8%E8%AB%87%E6%89%80%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6/";
const BUDDY_PRICE_URL = "https://marriage-buddy.com/price/";
const BUDDY_ACCESS_URL = "https://marriage-buddy.com/access/";
const HAPIKON_URL = "https://hapikon-agent.com/";
const DAI1_PRICE_URL = "https://www.dai1stg-primopasso.jp/cont3/main.html";
const HIRA = "https://www.city.hiratsuka.kanagawa.jp";
const HIRA_SHOSHIKA_URL = `${HIRA}/kodomo/index_00002.html`;
const HIRA_KEKKON_URL = `${HIRA}/todokede/kekkon.html`;
const HIRA_SURVEY_URL = `${HIRA}/common/200173313.pdf`;
const KOIKANA = "https://www.pref.kanagawa.jp/osirase/0214/koikana";
const KOIKANA_TOP_URL = `${KOIKANA}/index.html`;
const KOIKANA_EVENT_URL = `${KOIKANA}/event/`;
const KOIKANA_HIRATSUKA_URL = `${KOIKANA}/event/detail_2025_07.html`;
const KOIKANA_NINOMIYA_URL = `${KOIKANA}/event/detail_2026_14.html`;
const KOIKANA_SUPPORT_URL = `${KOIKANA}/support/`;
const KOIKANA_SUBSIDY_URL = `${KOIKANA}/support/list02.html`;
const KOIKANA_OIWAI_URL = `${KOIKANA}/oiwaikin/`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503606";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981470";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJ の平塚市（1件）・茅ヶ崎市（11件）・秦野市（2件）・厚木市（6件）のページに掲載された20件の代表プラン（2026-12-19・税込・1年総額の低い順）
// init は入会時初期費用（入会金・登録料などの合計）。src: "official" は公式サイトの金額
const agencies = [
  { name: "第一ステージ", id: "68585", city: "厚木市", access: "本厚木駅 徒歩7分", plan: "正規会員Sコース（お見合い料1回5,000円）", init: 50000, month: 5000, fee: 100000 },
  { name: "Coco de aer", id: "49708", city: "茅ヶ崎市", access: "東海岸北近辺", plan: "シンプル（お見合い料1回4,400円）", init: 55000, month: 5500, fee: 165000 },
  { name: "Lien d’Amour 湘南 結婚相談所", id: "59708", city: "茅ヶ崎市", access: "浜竹近辺", plan: "カジュアルプラン（登録料11,000円・活動サポート費16,500円を初期費用に加算）", init: 27500, month: 4400, fee: 220000 },
  { name: "All Dayマリッジ", id: "11737", city: "厚木市", access: "上依知（本厚木駅 徒歩15分以上）", plan: "Smartプラン", init: 66000, month: 11000, fee: 110000 },
  { name: "結婚相談所フォアファーザー", id: "80058", city: "厚木市", access: "本厚木駅 徒歩7分", plan: "ライトプラン", init: 77500, month: 7500, fee: 199000 },
  { name: "結婚相談所Enishell", id: "98373", city: "茅ヶ崎市", access: "浜竹近辺", plan: "マイペースプラン（お見合い料1回2,200円）", init: 77000, month: 7700, fee: 220000 },
  { name: "GLADDEST", id: "58191", city: "茅ヶ崎市", access: "茅ケ崎駅 徒歩5分", plan: "GLADプラン（4回目以降のお見合い料1回3,200円）", init: 66000, month: 8800, fee: 220000 },
  { name: "愛幸良縁コンサルタント", id: "31200", city: "厚木市", access: "恩名（本厚木駅 徒歩15分以上）", plan: "特別会員（月会費1年分を前払い・お見合い料1回5,000円）", init: 112000, month: 0, fee: 280000 },
  { name: "ハピ婚エージェント", id: "91716", city: "秦野市", access: "秦野駅 徒歩9分", plan: "スタンダードプラン（公式サイトの金額）", init: 88000, month: 10000, fee: 195000 },
  { name: "Seaside Marriageサザンカンフォート", id: "28490", city: "茅ヶ崎市", access: "中海岸（茅ヶ崎駅 徒歩15分以上）", plan: "シーサイドコース", init: 77000, month: 11000, fee: 220000 },
  { name: "結婚相談所バディ", id: "86964", city: "平塚市", access: "八重咲町（公式サイトでは平塚駅 徒歩3分）", plan: "マイペースコース（公式サイトの金額・お見合い料1回5,500円）", init: 104500, month: 8800, fee: 220000 },
  { name: "結婚相談所Blue Moonstone", id: "39518", city: "秦野市", access: "渋沢近辺", plan: "スタンダードプラン", init: 66000, month: 12100, fee: 220000 },
  { name: "結婚相談所ホワイトアルバム湘南", id: "58593", city: "茅ヶ崎市", access: "茅ヶ崎駅 徒歩5分", plan: "スタンダードプラン", init: 88000, month: 11000, fee: 220000 },
  { name: "結婚相談所ウィズハート", id: "12285", city: "茅ヶ崎市", access: "辻堂駅 徒歩13分", plan: "スタンダードプラン", init: 77000, month: 12000, fee: 220000 },
  { name: "婚活サロン リーフズ厚木", id: "60473", city: "厚木市", access: "本厚木駅 徒歩4分", plan: "プランA", init: 99000, month: 11000, fee: 220000 },
  { name: "結婚相談所シーブリーズ湘南", id: "76650", city: "茅ヶ崎市", access: "茅ヶ崎駅 徒歩10分", plan: "プレミアムプラン", init: 88000, month: 12100, fee: 220000 },
  { name: "湘南結婚相談室", id: "38636", city: "茅ヶ崎市", access: "南湖近辺", plan: "オンラインプラン（公式サイトの金額・面談はすべてオンライン）", init: 88000, month: 11000, fee: 253000 },
  { name: "Everything 湘南", id: "07944", city: "茅ヶ崎市", access: "茅ヶ崎駅 徒歩2分", plan: "本気の伴走プラン", init: 88000, month: 14000, fee: 240000 },
  { name: "良縁ーおむすびー", id: "58130", city: "厚木市", access: "旭町近辺", plan: "おむすびプラン", init: 110000, month: 15000, fee: 230000 },
  { name: "結はふ（Yuwau）", id: "44895", city: "茅ヶ崎市", access: "松が丘近辺", plan: "後悔しないパートナー探し応援プラン", init: 150000, month: 15000, fee: 250000 },
];

// 代表プランから除いた、年齢・婚歴・居住地などの条件がつくプラン（IBJ掲載額）
const condPlans = [
  { name: "結婚相談所ホワイトアルバム湘南", plan: "20代限定プラン", init: 44000, month: 8800, fee: 176000 },
  { name: "結婚相談所Blue Moonstone", plan: "20’sスタートプラン", init: 55000, month: 9900, fee: 187000 },
  { name: "結婚相談所ウィズハート", plan: "20代応援プラン", init: 66000, month: 9900, fee: 187000 },
  { name: "結婚相談所ホワイトアルバム湘南", plan: "再婚応援プラン", init: 66000, month: 9900, fee: 198000 },
  { name: "結婚相談所シーブリーズ湘南", plan: "茅ヶ崎割・サザンプラン（茅ヶ崎市に出身・在住・勤務などの縁がある方）", init: 66000, month: 9680, fee: 220000 },
  { name: "湘南結婚相談室", plan: "モニタープラン（活動の様子の発信に協力する方）", init: 96800, month: 8800, fee: 220000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（14神奈川県）
const trend = [
  { year: 2019, city: 1059, div: 386, birth: 1579, chigasaki: 1015, hadano: 521, atsugi: 996, pref: 45922 },
  { year: 2020, city: 925, div: 391, birth: 1513, chigasaki: 885, hadano: 520, atsugi: 836, pref: 39641 },
  { year: 2021, city: 851, div: 406, birth: 1347, chigasaki: 842, hadano: 484, atsugi: 813, pref: 38664 },
  { year: 2022, city: 889, div: 379, birth: 1334, chigasaki: 902, hadano: 486, atsugi: 836, pref: 40191 },
  { year: 2023, city: 829, div: 384, birth: 1296, chigasaki: 850, hadano: 459, atsugi: 806, pref: 38176 },
  { year: 2024, city: 902, div: 393, birth: 1259, chigasaki: 875, hadano: 432, atsugi: 801, pref: 39586 },
  { year: 2025, city: 893, div: 381, birth: 1243, chigasaki: 853, hadano: 436, atsugi: 770, pref: 40263 },
];

// 令和2年国勢調査 第4-3表から算出（未婚者数は平塚市）
const census = [
  { age: "25〜29歳", uM: 4153, uF: 3196, hM: "76.0%", hF: "63.1%", kM: "75.8%", kF: "65.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 3032, uF: 2014, hM: "52.5%", hF: "36.7%", kM: "48.6%", kF: "35.7%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 2689, uF: 1645, hM: "39.7%", hF: "24.6%", kM: "34.9%", kF: "23.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 2627, uF: 1566, hM: "31.9%", hF: "19.7%", kM: "29.1%", kF: "18.6%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 3001, uF: 1670, hM: "30.4%", hF: "17.2%", kM: "28.1%", kF: "17.0%", jM: "27.2%", jF: "17.6%" },
];

// 平塚市「こども・若者に関するアンケート調査」問8（複数回答・回答593件）
const SURVEY_N = 593;
const survey = [
  { item: "子育てしやすい環境を整えるため、保育所等を整備する", n: 366 },
  { item: "育児休暇や育児のための時短勤務等、夫婦が共働きしやすい環境をつくる", n: 356 },
  { item: "給料等の雇用・労働条件を改善すること", n: 342 },
  { item: "住宅に関する費用を支援すること", n: 278 },
  { item: "結婚に関する費用を支援すること", n: 255 },
  { item: "出会いの場を提供するといった出会いを支援すること", n: 93 },
  { item: "交際や結婚に関する相談支援をすること", n: 56 },
];

const COST_MEDIAN = 399200;

export const metadata: Metadata = {
  title: "平塚の婚活｜市内のIBJ加盟相談所は1件、近隣3市を含む20件の1年総額は中央値429,550円",
  description:
    "平塚市で婚活をする方向けに、IBJに掲載された市内1件と近隣の茅ヶ崎・秦野・厚木の計20件の料金を集計しました（成婚料込みの1年総額は中央値429,550円）。市の婚活事業と新婚補助の有無、県「恋カナ！」の市内開催、婚姻件数と未婚率も公式情報で整理しています。",
  alternates: { canonical: "/knowledge/hiratsuka/" },
};

const faqs = [
  {
    q: "平塚市内に結婚相談所は何件ありますか？",
    a: "2026年12月19日時点で、IBJの平塚市のページに掲載されている相談所は「結婚相談所バディ」の1件です（公式サイトの所在地は平塚市八重咲町、JR平塚駅から徒歩3分）。IBJの茅ヶ崎市のページには11件、厚木市には6件、秦野市には2件が掲載されています。IBJ以外の連盟だけに加盟する市内の相談所は、この件数に含まれません。",
  },
  {
    q: "平塚市周辺の結婚相談所の費用はどのくらいですか？",
    a: "IBJに掲載された平塚市・茅ヶ崎市・秦野市・厚木市の20件について、入会時初期費用・月会費12か月分・成婚料を合計した1年総額は210,000円〜580,000円、中央値は429,550円です（当サイト算出・税込）。20件中10件は成婚料が220,000円です。20件中6件の代表プランには1回2,200〜5,500円のお見合い料がかかり、この金額は1年総額に含めていません。",
  },
  {
    q: "平塚市が行っている婚活支援や新婚世帯への補助はありますか？",
    a: "当サイトが2026年12月19日に確認した範囲では、平塚市の公式サイトに、市が主催する婚活イベントや結婚相談、結婚新生活支援事業の案内は見当たりませんでした。神奈川県「恋カナ！」の新婚世帯等への経済的補助事業の一覧（13市町村）にも平塚市は掲載されていません。同じ一覧には、秦野市（上限60万円）や寒川町（現金6万円またはポイント）が掲載されていますが、いずれもその市町に住む方が対象です。",
  },
  {
    q: "神奈川県の婚活イベントは平塚市でも開かれていますか？",
    a: "令和7年度は、県の「恋カナ！」の第7回が2025年11月1日に平塚市美術館で開かれました（35〜49歳・参加費2,000円・男女各22名）。令和8年度の16回には平塚市内での開催はありません。2026年12月19日時点で募集中の回のうち、平塚市から近いのは2027年1月24日の二宮町の回（30〜45歳・3,800円・申込は1月8日14時まで）です。参加条件は県内在住のため、平塚市民も申し込めます。",
  },
  {
    q: "平塚市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査では、平塚市の25〜39歳の未婚者は男性9,874人、女性6,855人で、男性は女性の1.44倍です（当サイト算出）。同じ計算で神奈川県は1.31倍、全国は1.29倍で、平塚市は男性の比率が高い地域です。30〜34歳と35〜39歳の男性の未婚率は、県の値を4〜5ポイント上回っています。",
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
  headline: "平塚の婚活：市内と近隣3市のIBJ加盟相談所20件の料金、市と神奈川県の結婚支援、婚姻件数と未婚率",
  description:
    "IBJに掲載された平塚市・茅ヶ崎市・秦野市・厚木市の結婚相談所20件の料金、平塚市の結婚支援事業の有無と若者アンケートの結果、神奈川県「恋カナ！」のイベントと市町村の新婚補助、人口動態統計の婚姻件数、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-19",
  dateModified: "2026-12-23",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/hiratsuka/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "平塚の婚活", item: "https://mu-su-bi-ba.com/knowledge/hiratsuka/" },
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
const num = (n: number) => n.toLocaleString("ja-JP");
const yearly = (p: { init: number; month: number }) => p.init + p.month * 12;
const withFee = (p: { init: number; month: number; fee: number }) => yearly(p) + p.fee;
const median = (v: number[]) => {
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const pct = (from: number, to: number) => (((to - from) / from) * 100).toFixed(1);

export default function KnowledgeHiratsuka() {
  const w = agencies.map(withFee);
  const wMin = Math.min(...w);
  const wMax = Math.max(...w);
  const wMed = median(w);
  const yMed = median(agencies.map(yearly));
  const under = w.filter((t) => t < COST_MEDIAN).length;
  const fee220 = agencies.filter((a) => a.fee === 220000).length;
  const cityMed = (c: string) => median(agencies.filter((a) => a.city === c).map(withFee));
  const cityCount = (c: string) => agencies.filter((a) => a.city === c).length;
  const first = trend[0];
  const last = trend[trend.length - 1];
  const y2023 = trend[4];
  const men = census.slice(0, 3).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(0, 3).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "平塚の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          平塚の婚活：市内のIBJ加盟相談所は1件、近隣3市を含む20件の1年総額は中央値429,550円、市と県の結婚支援、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月23日（シーブリーズ湘南・湘南結婚相談室・ホワイトアルバム湘南の料金は12月23日、そのほかの相談所の料金、平塚市と神奈川県の事業は12月19日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />平塚市内のIBJ加盟の相談所は1件で、近隣の茅ヶ崎市・秦野市・厚木市を合わせた20件の1年総額の中央値は429,550円でした
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの平塚市のページに掲載されている相談所は<strong>結婚相談所バディの1件</strong>です。近隣の茅ヶ崎市（11件）・厚木市（6件）・秦野市（2件）を合わせた20件の1年総額（入会時初期費用＋月会費12か月分＋成婚料）は<strong>{yen(wMin)}〜{yen(wMax)}（中央値{yen(wMed)}）</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>平塚市が主催する婚活イベント・結婚相談・結婚新生活支援事業は、<strong>市の公式サイトで確認できませんでした</strong>。県の新婚補助の一覧にも平塚市は掲載されていません。市の若者アンケート（16〜29歳）では、結婚したいと思う方が回答503件中378件でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>神奈川県「恋カナ！」の婚活イベントは、令和7年度に<strong>平塚市美術館で1回</strong>開かれましたが、令和8年度の16回に市内開催はありません。現在募集中の回では二宮町の回（2027年1月24日）が最も近い会場です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の平塚市の婚姻件数は<strong>{num(last.city)}件</strong>で、2023年から{pct(y2023.city, last.city)}%増えました。25〜39歳の未婚者は<strong>男性が女性の{(men / women).toFixed(2)}倍</strong>で、県（1.31倍）より男性の比率が高くなっています。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>平塚市にお住まいの方が利用できる婚活の場と費用</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場</th><th className={th}>費用</th><th className={th}>内容</th><th className={th}>2026年12月19日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>市内の結婚相談所<br />（IBJ掲載の1件）</td><td className={td}>1年総額 430,100円〜（公式サイトの金額で当サイト算出）</td><td className={td}>担当者の支援を受け、IBJの会員とお見合いをする</td><td className={td}>掲載中（結婚相談所バディ）</td></tr>
                  <tr className={tr}><td className={td}>近隣3市の結婚相談所<br />（IBJ掲載の19件）</td><td className={td}>1年総額 {yen(wMin)}〜{yen(wMax)}（成婚料込み）</td><td className={td}>同上。オンライン面談を行う相談所もある</td><td className={td}>茅ヶ崎市11件・厚木市6件・秦野市2件</td></tr>
                  <tr className={tr}><td className={td}>恋カナ！の婚活イベント<br />（神奈川県）</td><td className={td}>1回 2,000〜3,800円（平塚市・二宮町の回）</td><td className={td}>県内各地で開く定員制の交流イベント。年齢条件は回ごとに異なる</td><td className={td}>第13〜15回を募集中。平塚市内の回はなし</td></tr>
                  <tr className={tr}><td className={td}>平塚市の事業</td><td className={td}>―</td><td className={td}>―</td><td className={td}>市主催の婚活イベント・結婚相談・新婚補助の案内は確認できず</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={IBJ_HIRATSUKA_URL} {...ext}>IBJ「神奈川県平塚市のおすすめ結婚相談所一覧」</a>・<a href={BUDDY_PRICE_URL} {...ext}>結婚相談所バディ「料金コース」</a>・<a href={KOIKANA_EVENT_URL} {...ext}>恋カナ！「婚活イベント情報」</a>・<a href={HIRA_SHOSHIKA_URL} {...ext}>平塚市「少子化対策」</a>（いずれも2026年12月19日確認）。1年の金額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>平塚市と近隣3市の結婚相談所20件の料金（当サイト集計）</h2>
          <div className={body}>
            <p>
              平塚市内でIBJに掲載されている相談所は1件のため、平塚市に近い茅ヶ崎市・秦野市・厚木市のIBJのページに掲載された相談所を加えた20件の料金を、各相談所のページから集計しました。各市のページの「近くにある結婚相談所」の欄に表示される他市の店は含めていません。IBJの「入会時初期費用」は入会金・登録料などを合わせた金額です。表の「1年総額」は入会時初期費用・月会費12か月分・成婚料の合計で、1年以内に成婚した場合の目安としています。お見合い料とオプションは含めていません。
            </p>
            <p>
              プランが複数ある相談所は、20代・再婚・居住地・モニター活動などの条件がないプランのうち1年総額が最も低いものを代表としました。並びは金額の順で、サービスの評価ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>市・所在地</th><th className={th}>入会時初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.id} className={tr}><td className={td}><a href={ibj(a.id)} {...ext}>{a.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{a.plan}</span></td><td className={td}>{a.city}<br /><span className="text-xs text-[#2C2C2C]/55">{a.access}</span></td><td className={td}>{yen(a.init)}</td><td className={td}>{yen(a.month)}</td><td className={td}>{yen(a.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(a))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20件の中央値は、入会時初期費用82,750円、月会費11,000円、成婚料220,000円で、成婚料を除いた1年の活動費は中央値{yen(yMed)}でした。成婚料は{fee220}件が220,000円で、100,000円（第一ステージ）から280,000円（愛幸良縁コンサルタント）まで幅があります。市別の1年総額の中央値は、茅ヶ崎市（{cityCount("茅ヶ崎市")}件）{yen(cityMed("茅ヶ崎市"))}、厚木市（{cityCount("厚木市")}件）{yen(cityMed("厚木市"))}、秦野市（{cityCount("秦野市")}件）{yen(cityMed("秦野市"))}です。
            </p>
            <p>
              当サイトが公式料金を確認した<Link href="/knowledge/cost/" className="underline">全国22社の1年総額（成婚料込み）の中央値{yen(COST_MEDIAN)}</Link>と比べると、20件の中央値{yen(wMed)}は{yen(wMed - COST_MEDIAN)}高く、{yen(COST_MEDIAN)}を下回るのは20件中{under}件でした。下回る{under}件のうち5件（第一ステージ・Coco de aer・Enishell・GLADDEST・愛幸良縁コンサルタント）は、お見合い1回ごとに2,200〜5,000円のお見合い料がかかるプランです（GLADDESTは3回目まで無料）。お見合いの回数が多い場合は、表の金額より負担が大きくなります。
            </p>
            <p>
              平塚市内の結婚相談所バディは、公式サイトに2つのコースを掲載しています。アクティブコースは入会金22,000円・登録料22,000円・活動サポート費49,500円・月会費16,500円・成婚料220,000円で、お見合い料は無料、仮交際に入ると月会費が半額の8,250円になります（1年総額は511,500円・仮交際による減額は含まない）。マイペースコースは活動サポート費60,500円・月会費8,800円で、お見合い料が1回5,500円かかります（1年総額430,100円）。IBJのページに掲載されているのはアクティブコースのみで、入会時初期費用は110,000円と、公式サイトの3項目の合計93,500円より16,500円高く記載されています。差額の内訳は当サイトでは確認できませんでした。
            </p>
            <p>
              代表プランから除いた、条件つきのプランは次のとおりです（IBJの掲載額）。湘南結婚相談室は、IBJにはモニタープランのみが掲載されているため、代表プランには<a href={SHONAN_PRICE_URL} {...ext}>公式サイトの料金表</a>のオンラインプランを載せました。モニタープランの入会時初期費用96,800円は、公式サイトの入会金55,000円・登録料33,000円に当月の月会費8,800円を加えた額と一致します。このほか、GLADDESTには法人の福利厚生として利用する法人向けのプランがあります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>プラン・条件</th><th className={th}>入会時初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {condPlans.map((p) => (
                    <tr key={p.name + p.plan} className={tr}><td className={td}>{p.name}</td><td className={td}>{p.plan}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(withFee(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20代向けのプランは3件の相談所にあり、同じ相談所の代表プランより1年総額が69,200円〜114,400円低くなります。再婚の方を対象とするプランは1件です。再婚を考えている方の相談所選びは<Link href="/knowledge/saikon/" className="underline">再婚の婚活</Link>でも整理しています。
            </p>
            <p>
              IBJの相談所ページには「掲載している料金情報は最新ではない可能性があります」と記載されているため、一部は公式サイトとも照合しました。第一ステージは公式サイトの金額（入会金30,000円・登録料20,000円・月会費5,000円・成婚料100,000円ほか、税込）とIBJの掲載額が一致しました。ハピ婚エージェントは、公式サイトでは入会金55,000円・登録料33,000円・月会費10,000円・成婚料195,000円で、IBJの掲載（入会時初期費用55,000円・成婚料19,500円）と異なるため、公式サイトの金額を使いました（公式サイトに税込・税抜の表示はありません）。Lien d’Amour 湘南は公式サイトを確認できず、IBJの入会時初期費用0円の欄とは別に記載された登録料11,000円・活動サポート費16,500円を初期費用として加算しています。入会前の無料相談で、初期費用の内訳とお見合い料の有無を書面で確認するのが確実です。
            </p>
            <p className={note}>出典：<a href={IBJ_HIRATSUKA_URL} {...ext}>IBJ 平塚市</a>・<a href={IBJ_CHIGASAKI_URL} {...ext}>茅ヶ崎市</a>・<a href={IBJ_HADANO_URL} {...ext}>秦野市</a>・<a href={IBJ_ATSUGI_URL} {...ext}>厚木市</a>のページと各相談所ページ、<a href={BUDDY_PRICE_URL} {...ext}>結婚相談所バディ</a>・<a href={BUDDY_ACCESS_URL} {...ext}>同 アクセス</a>・<a href={HAPIKON_URL} {...ext}>ハピ婚エージェント</a>・<a href={DAI1_PRICE_URL} {...ext}>第一ステージ</a>の公式サイト（いずれも2026年12月19日確認・税込）。IBJの加盟店に限った集計で、他の連盟だけに加盟する相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>平塚市の結婚支援と、市の若者アンケートの結果</h2>
          <div className={body}>
            <p>
              2026年12月19日に平塚市の公式サイトを確認したところ、「子育て・教育」の「少子化対策」に掲載されているページは「こども政策フレーム」と「こどもまんなか応援サポーター宣言」の2件で、結婚を希望する方向けの事業の案内はありませんでした。「結婚・離婚」のページは婚姻届・国民健康保険などの手続きのリンク集です。市のサイト内を「婚活」「結婚新生活支援」で検索しても、市が主催する婚活イベントや結婚相談、新婚世帯への補助金の案内は見当たりませんでした。土屋公民館のページには過去の婚活パーティーの報告が掲載されていますが、開催年と現在の募集は確認できませんでした。
            </p>
            <p>
              平塚市が令和6年4〜5月に市内在住の16〜29歳3,000人を対象に行った「こども・若者に関するアンケート調査」（回答593件）では、今後結婚したいと「思う」が378件、「思わない」が125件でした（回答503件のうち約75%）。結婚を望む人が結婚できる環境を整えるために市が取り組むべきこと（複数回答）の件数は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>選択肢</th><th className={th}>件数</th><th className={th}>回答593件に対する割合（当サイト算出）</th></tr></thead>
                <tbody>
                  {survey.map((s) => (
                    <tr key={s.item} className={tr}><td className={td}>{s.item}</td><td className={td}>{num(s.n)}件</td><td className={td}>{((s.n / SURVEY_N) * 100).toFixed(1)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              出会いの場の提供（93件）や交際・結婚の相談支援（56件）を選んだ方は、子育て環境・共働き環境・雇用条件・住宅費・結婚費用の支援を選んだ方より少数でした。結婚したいと思わない理由（複数回答）では、「結婚していない方が自由で気楽だから」（71件）、「結婚する必要性を感じないから」（61件）、「趣味や娯楽を楽しみたいから」（56件）が多く挙がっています。
            </p>
            <p className={note}>出典：<a href={HIRA_SHOSHIKA_URL} {...ext}>平塚市「少子化対策」</a>・<a href={HIRA_KEKKON_URL} {...ext}>平塚市「結婚・離婚」</a>・<a href={HIRA_SURVEY_URL} {...ext}>平塚市「こども・若者に関するアンケート調査 集計結果」（令和7年2月）</a>（いずれも2026年12月19日確認）。割合は、問8の選択肢ごとの件数を回答数593件で割った当サイトの目安です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>神奈川県「恋カナ！」のイベントと、近隣の市町の新婚補助</h2>
          <div className={body}>
            <p>
              神奈川県の結婚支援「恋カナ！プロジェクト」では、県内各地で婚活イベントを開いています。平塚市内では、令和7年度の第7回「アートの秋！ミュージアム恋活in平塚」が2025年11月1日に平塚市美術館で開かれました。平塚市の協力による回で、対象は35〜49歳の県内在住の独身の方、参加費は2,000円（税込）、定員は男女各22名でした。学芸員がアートカードを使ったゲームを進行し、企画展の鑑賞の時間も設けられていました。
            </p>
            <p>
              令和8年度は第1〜15回と特別回の16回が予定・実施されていますが、平塚市内での開催はありません。平塚市に近い会場では、大磯町（第10回・2026年11月28日）と藤沢市（第11回・11月29日）の回が終了しています。12月17日に募集が始まった第14回は二宮町のAT TERRACE ninomiyaで2027年1月24日に開かれ、対象は30〜45歳の県内在住の方、参加費3,800円（税込）、定員は男女各25名、申込期間は1月8日14時までです（応募多数の場合は抽選）。恋カナ！のイベントを通じて成婚した夫婦には、成婚レポートへの協力を条件に県から結婚祝い金（3万円、顔写真の掲載を含む場合は8万円）が支給されます。
            </p>
            <p>
              恋カナ！のサイトの新着情報（2026年12月17日更新）は第13〜15回の募集開始の案内で、事業の停止の告知はありませんでした。神奈川県の恋カナ！は会員登録制のマッチングシステムではなく、イベントごとに申し込む形式です。
            </p>
            <p>
              同じサイトの「新婚世帯等への経済的補助事業」の一覧には13市町村が掲載されていますが、平塚市は含まれていません。平塚市の近隣では、秦野市の結婚新生活支援事業（住宅賃借費用・引越費用、上限60万円）、寒川町の結婚新生活支援給付金（さむかわpay 6万5千ポイントまたは現金6万円）、中井町の結婚新生活支援事業（上限60万円）が掲載されています。いずれも各市町に住む新婚世帯が対象で、平塚市から転居しない場合は対象になりません。
            </p>
            <p className={note}>出典：<a href={KOIKANA_TOP_URL} {...ext}>恋カナ！プロジェクト トップページ</a>・<a href={KOIKANA_EVENT_URL} {...ext}>同「婚活イベント情報」</a>・<a href={KOIKANA_HIRATSUKA_URL} {...ext}>同 第7回（平塚市・令和7年度）</a>・<a href={KOIKANA_NINOMIYA_URL} {...ext}>同 第14回（二宮町）</a>・<a href={KOIKANA_OIWAI_URL} {...ext}>同「結婚祝い金について」</a>・<a href={KOIKANA_SUPPORT_URL} {...ext}>同「市町村の結婚支援情報」</a>・<a href={KOIKANA_SUBSIDY_URL} {...ext}>同「新婚世帯等への経済的補助事業」</a>（いずれも2026年12月19日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>平塚市の婚姻件数の推移と近隣3市との比較</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>平塚市 婚姻件数</th><th className={th}>平塚市 離婚件数</th><th className={th}>茅ヶ崎市</th><th className={th}>秦野市</th><th className={th}>厚木市</th><th className={th}>神奈川県</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.div)}件</td><td className={td}>{num(t.chigasaki)}件</td><td className={td}>{num(t.hadano)}件</td><td className={td}>{num(t.atsugi)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              平塚市の婚姻件数は2019年の{num(first.city)}件から2023年の{num(y2023.city)}件まで減り、2024年は{num(trend[5].city)}件、2025年は{num(last.city)}件でした。2019年と比べると{Math.abs(Number(pct(first.city, last.city)))}%減で、神奈川県全体（{Math.abs(Number(pct(first.pref, last.pref)))}%減）より減り方が大きくなっています。一方、2023年から2025年にかけては{pct(y2023.city, last.city)}%増えており、同じ期間の茅ヶ崎市（{pct(y2023.chigasaki, last.chigasaki)}%）・秦野市（{pct(y2023.hadano, last.hadano)}%）・厚木市（{pct(y2023.atsugi, last.atsugi)}%）・県全体（{pct(y2023.pref, last.pref)}%）を上回りました（当サイト算出）。
            </p>
            <p>
              離婚件数は2019年以降379〜406件の範囲で推移しています。出生数は2019年の{num(first.birth)}人から2025年の{num(last.birth)}人まで毎年減りました。婚姻件数は夫婦の住所地で数えるため、市外で出会った方や市外の相談所を利用した方も含まれます。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（14神奈川県）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月19日確認）。増減率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>平塚市の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>平塚市の未婚者（男性／女性）</th><th className={th}>平塚市の未婚率（男性／女性）</th><th className={th}>神奈川県（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.hM}／{c.hF}</td><td className={td}>{c.kM}／{c.kF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査では、平塚市の男性の未婚率は25〜49歳のすべての年代で神奈川県の値を上回り、差は30〜34歳で3.9ポイント、35〜39歳で4.8ポイントでした。女性は25〜29歳で県より2.2ポイント低く、30歳以上では県より0.2〜1.4ポイント高い水準です。25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の{(men / women).toFixed(2)}倍です（当サイト算出）。同じ計算で神奈川県は1.31倍、全国は1.29倍です。
            </p>
            <p>
              IBJの平塚市のページに掲載されている神奈川県の会員データでは、県内に住む会員の男女比は男性58.4%・女性41.6%、登録会員数は10,289名（先月末時点）、成婚者数は1,989名（昨年実績）です。国勢調査は住んでいる場所で数えるため、市外へ通勤・通学している方の出会いの範囲とは一致しません。未婚者の男女の人数差は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>・<a href={IBJ_HIRATSUKA_URL} {...ext}>IBJ「神奈川県平塚市のおすすめ結婚相談所一覧」</a>（いずれも2026年12月19日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>平塚市独自の結婚新生活支援事業や婚活イベントは、市の公式サイトと恋カナ！の市町村一覧では確認できませんでした。土屋公民館の婚活パーティーの開催年と今後の予定も確認できていません。</li>
              <li>結婚相談所バディのIBJの入会時初期費用（110,000円）と公式サイトの合計額（93,500円）の差16,500円の内訳は確認できませんでした。ハピ婚エージェントの公式料金が税込か税抜かは、公式サイトに表示がありません。</li>
              <li>Lien d’Amour 湘南と愛幸良縁コンサルタントは公式サイトの記載がなく、IBJの掲載額のみで集計しています。上記3件と第一ステージ以外の相談所の公式料金は、当サイトでは照合していません。</li>
              <li>IBJ以外の連盟だけに加盟する平塚市内の相談所の数は、公式情報では確認できませんでした。</li>
              <li>恋カナ！のイベントに参加した平塚市民の人数や、市内開催の回のカップル成立数は公表されていません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/chigasaki/" className={pill}>茅ヶ崎市の結婚相談所</Link>
            <Link href="/knowledge/odawara/" className={pill}>小田原市の婚活</Link>
            <Link href="/knowledge/yokosuka/" className={pill}>横須賀市の婚活</Link>
            <Link href="/knowledge/kawasaki/" className={pill}>川崎の婚活</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/area/yokohama/" className={pill}>横浜の結婚相談所</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/saikon/" className={pill}>再婚の婚活</Link>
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

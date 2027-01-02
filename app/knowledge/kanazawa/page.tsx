import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-06 確認）。
// ・金沢市の窓口（子育て支援課 076-220-2285）と実施事業「かなざわ婚活支援事業」（市の外郭団体と連携し、団体の特徴を生かした婚活事業を開催。金沢の魅力や子育て施策も発信）、金沢市の欄に結婚新生活支援事業の掲載なし：いしかわ結婚支援センター「市町窓口・事業一覧」の石川中央・金沢市の欄
// ・令和8年度の結婚新生活支援事業の実施市町（県内15市町。七尾市・小松市・加賀市・羽咋市・かほく市・能美市・野々市市・川北町・津幡町・内灘町・志賀町・宝達志水町・中能登町・穴水町・能登町。金沢市は含まれない）・対象世帯（世帯所得500万円未満・夫婦ともに婚姻日に39歳以下）・上限60万円または30万円・各市町の担当課と電話番号：石川県「結婚新生活支援事業費補助金の活用について」（2026年6月17日更新）
// ・かなざわ婚活支援推進費 7,200千円（石川中央都市圏の市町と共同で大規模婚活イベントを開催・開催時期5月、11月（予定）・募集人数男女各50名）、プレ妊活健診助成費 6,600千円：金沢市「予算概要 令和8年度（2026年度）当初予算」（PDF）の少子化対策費
// ・「将来結婚したいと思う・どちらかといえば思う」15-22歳66.8%・22-45歳58.2%、結婚の希望が叶えられない理由として「適当な相手にめぐり会わない」、新規事業「大規模婚活イベントの開催」（子育て支援課）・参加者数（年間）現状値（R6）55人・目標値（R11）100人：金沢市「金沢こどもまんなか未来プラン（金沢市こども計画）」（令和7年3月・PDF）
// ・恋フェス2026 in KANAZAWA（令和8年11月14日・金沢市駅西健康ホール「すこやか」・20代、30代の独身の方 男女各50名・参加費1,000円・募集期間 令和8年10月15日〜10月29日）：いしかわ結婚支援センター お知らせ（公開日2026年10月19日）
// ・恋フェス2025 in KANAZAWA 第2弾（令和7年11月2日・ハイアット セントリック 金沢・男女各50名・1,000円・先着順・定員に達しキャンセル待ち）、同年5月に第1弾を開催した旨：同 お知らせ（公開日2025年10月3日）
// ・かなざわ縁結びparty（令和7年1月19日・DESTINO BROOKLYN NEW YORK・3,000円・男女各16名・金沢市在住/通勤通学者を優先し抽選・問合せ 金沢市こども未来局子育て支援課）：同 お知らせ（公開日2024年12月3日）
// ・恋するおみちょクッキング（令和6年3月2日・近江町ふれあい館・2,000円・25〜39歳 男女各12名・問合せ 近江町市場商店街振興組合）：同 お知らせ（公開日2024年1月29日）
// ・かなざわキャンプ婚活in銀河の里キゴ山（2023年10月14日・キゴ山ふれあい研修センター・1,000円・20代、30代 男女各12名・問合せ 金沢市こども未来局子育て支援課）：同 お知らせ（公開日2023年9月5日）
// ・金沢市公式サイトの恋フェスのページ（oshirase/28727.html）・かなざわ縁結びpartyのページ（oshirase/22877.html）は2026年12月6日時点で「ページが見つかりません」（404）
// ・いしかわ縁結びイベントの地域「金沢市」の検索結果（2025年 65件うち中止15件、2026年 45件うち中止12件。2026年12月6日時点で受付中5件）と受付中の各イベント詳細（主催・会場・日時・定員・対象・参加費）：いしかわ縁結びイベント（いしかわ結婚支援センター）。件数は当サイトが一覧を数えたもの
// ・2019〜2024年の婚姻件数・離婚件数・出生数（金沢市・白山市・野々市市・石川県）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（17石川県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年）。増減率・県内に占める割合は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（金沢市・石川県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・プレ妊活健診（対象：金沢市に住所を有する夫婦（一方でも可）で妻が40歳未満、妻30歳以上は婚姻日から2年以内、事実婚を含む・費用無料・問合せ 健康政策課 076-220-2233）：金沢市「プレ妊活健診」
// ・いしかわ縁結びマッチングの利用登録料10,000円／2年・お見合い時の交通費1,000円：いしかわ結婚支援センター「縁結びマッチング」。登録キャンペーン（令和8年10月1日〜令和9年3月31日・新規の20歳代無料・30歳代5,000円）：同 お知らせ（公開日2026年10月1日）。婚カフェいしかわ（金沢市鞍月東・火〜木曜9:30〜13:00、土曜9:30〜13:30（予約者のみ・第1土曜除く））：同「婚カフェいしかわ」。会員登録の対象：同「あいきゅん会員登録について」。制度の詳細は /knowledge/ishikawa/ に譲る
// ・当サイトDBに石川県の相談所データはなく、/agency/ へのリンクは掲載しない
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www4.city.kanazawa.lg.jp";
const CITY_BUDGET_PDF = `${CITY}/material/files/group/16/r8_yosangaiyou.pdf`;
const CITY_PLAN_PDF = `${CITY}/material/files/group/60/kodomo_mannaka_miraiplan.pdf`;
const CITY_PRENINKATSU_URL = `${CITY}/soshikikarasagasu/kenkoseisakuka/gyomuannai/9/1/7268.html`;
const PREF_SHINKON_URL = "https://www.pref.ishikawa.lg.jp/kodomoseisaku/kekkonhozyokin.html";
const IK_TOWN_URL = "https://kekkon.i-oyacomi.net/town/";
const IK_KOIFES2026_URL = "https://kekkon.i-oyacomi.net/news/2026/10/19/253/";
const IK_KOIFES2025_URL = "https://kekkon.i-oyacomi.net/news/2025/10/03/208";
const IK_ENMUSUBI_URL = "https://kekkon.i-oyacomi.net/news/2024/12/03/193";
const IK_OMICHO_URL = "https://kekkon.i-oyacomi.net/news/2024/01/29/167";
const IK_CAMP_URL = "https://kekkon.i-oyacomi.net/news/2023/09/05/158/";
const IK_MATCHING_URL = "https://kekkon.i-oyacomi.net/matching/";
const IK_CAMPAIGN_URL = "https://kekkon.i-oyacomi.net/news/2026/02/17/219/";
const IK_CAFE_URL = "https://kekkon.i-oyacomi.net/cafe/";
const IK_ABOUT_URL = "https://kekkon.i-oyacomi.net/ikyun/about/";
const IK_STOP_EVENTS_URL = "https://kekkon.i-oyacomi.net/news/2026/12/11/260/";
const EVENT_LIST_URL = "https://www.ishikawa-kekkon.jp/event/event/list.php?place=%E9%87%91%E6%B2%A2%E5%B8%82";
const EVENT_DETAIL = "https://www.ishikawa-kekkon.jp/event/event/detail.php?id=";
const VITAL_2024_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040320345";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981473";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（17石川県）から転記
const trend = [
  { year: "2019年", city: 2426, cityDivorce: 636, cityBirth: 3342, pref: 4985 },
  { year: "2020年", city: 2012, cityDivorce: 626, cityBirth: 3400, pref: 4336 },
  { year: "2021年", city: 1951, cityDivorce: 595, cityBirth: 3053, pref: 4214 },
  { year: "2022年", city: 1965, cityDivorce: 508, cityBirth: 3022, pref: 4214 },
  { year: "2023年", city: 1751, cityDivorce: 573, cityBirth: 2829, pref: 3792 },
  { year: "2024年", city: 1791, cityDivorce: 593, cityBirth: 2532, pref: 3761 },
];

// 同 2024年（金沢市と隣接する2市、石川県）
const area2024 = [
  { area: "金沢市", marriage: 1791, divorce: 593 },
  { area: "白山市", marriage: 274, divorce: 145 },
  { area: "野々市市", marriage: 338, divorce: 104 },
  { area: "石川県", marriage: 3761, divorce: 1356 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", kM: "71.5%", kF: "61.7%", iM: "71.7%", iF: "59.5%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", kM: "44.3%", kF: "35.9%", iM: "45.4%", iF: "33.4%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", kM: "33.5%", kF: "23.5%", iM: "33.7%", iF: "22.0%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", kM: "26.2%", kF: "19.9%", iM: "27.8%", iF: "18.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", kM: "24.0%", kF: "17.0%", iM: "25.2%", iF: "15.4%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 金沢市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [7246, 4861, 4088];
const unmarriedFemale = [6481, 4089, 2982];

// いしかわ結婚支援センターのお知らせに「金沢市」として掲載された市の婚活イベント（新しい順）
const cityEvents = [
  { url: IK_KOIFES2026_URL, name: "恋フェス2026 in KANAZAWA", date: "2026年11月14日（土）", place: "金沢市駅西健康ホール「すこやか」（西念3丁目）", target: "結婚を希望する20代、30代の独身の方 男女各50名", fee: "1,000円", note: "募集期間 10月15日〜10月29日" },
  { url: IK_KOIFES2025_URL, name: "恋フェス2025 in KANAZAWA（第2弾）", date: "2025年11月2日（日）", place: "ハイアット セントリック 金沢（広岡1丁目）", target: "結婚を希望する20代、30代の独身の方 男女各50名", fee: "1,000円", note: "先着順。男女とも定員に達しキャンセル待ちを受付" },
  { url: IK_ENMUSUBI_URL, name: "かなざわ縁結びparty", date: "2025年1月19日（日）", place: "DESTINO BROOKLYN NEW YORK（泉野出町）", target: "結婚を希望する20代・30代の独身の方 男女各16名", fee: "3,000円", note: "応募多数の場合は金沢市在住・通勤・通学の方を優先して抽選" },
  { url: IK_OMICHO_URL, name: "恋するおみちょクッキング", date: "2024年3月2日（土）", place: "近江町ふれあい館（上近江町）", target: "結婚を希望する25〜39歳の独身の方 男女各12名", fee: "2,000円", note: "問合せ 近江町市場商店街振興組合" },
  { url: IK_CAMP_URL, name: "かなざわキャンプ婚活in銀河の里キゴ山", date: "2023年10月14日（土）", place: "キゴ山ふれあい研修センター（平等本町）", target: "20代・30代の独身の方 男女各12名", fee: "1,000円", note: "希望者は市役所から会場まで送迎" },
];

// いしかわ縁結びイベントの地域「金沢市」の検索結果のうち、2026年12月6日時点で受付中のもの（開催日順）
const openEvents = [
  { id: 964, name: "2026年最後の 100人規模 婚活パーティ", date: "2026年12月13日（日）", org: "Brilliant Stars合同会社", place: "カフェレストラン「Fusion21」（金沢21世紀美術館内）", target: "男女とも25〜46歳／男性70名・女性50名", fee: "男性11,000円・女性5,000円（早期申込の割引あり）", status: "開催日を過ぎています" },
  { id: 978, name: "MEN'S MEET（オンライン）", date: "2026年12月19日（土）", org: "HEROs", place: "バーチャル空間（オンライン）", target: "23〜35歳の独身男性／12名", fee: "男性2,000円", status: "中止（公式の12月11日付のお知らせ）" },
  { id: 977, name: "少人数×秋のちょい呑み婚活 Vol.3", date: "2026年12月20日（日）", org: "ベスティ婚活サポート", place: "Dolce notte（片町2丁目）", target: "40歳までの独身男性・35歳までの独身女性／男女12人", fee: "男性5,000円・女性2,000円", status: "開催日を過ぎています" },
  { id: 975, name: "片町ナイトカジュアル合コン", date: "2026年12月26日（土）", org: "HEROs", place: "餃子のかっちゃん金沢片町店（片町2丁目）", target: "20〜32歳の独身男女／男女各8名", fee: "男性6,000円・女性3,000円", status: "中止（開催人数に達しなかったため。公式のお知らせ）" },
  { id: 979, name: "2026年 締め括り婚活パーティ in 隠れ家サロン 茶々", date: "2026年12月29日（火）", org: "Brilliant Stars合同会社", place: "隠れ家 salon 茶々（駅西本町2丁目）", target: "男女とも25〜46歳／男性40名・女性30名", fee: "男性6,000円・女性1,000円", status: "終了（受付は12月25日締切）" },
  { id: 0, name: "新春婚活パーティー in 隠れ家サロン 茶々", date: "2027年1月11日（月）", org: "Brilliant Stars合同会社", place: "隠れ家 salon 茶々（駅西本町2丁目）", target: "男女とも25〜46歳／男性20名・女性15名", fee: "男性6,000円・女性1,000円", status: "受付終了（2027年1月1日締切）" },
];

export const metadata: Metadata = {
  title: "金沢市の婚活支援｜市の恋フェスは参加費1,000円、婚姻件数1,791件（2024年）と市内の婚活イベント",
  description:
    "金沢市の婚活支援を公式資料で整理しています。市主催の大規模婚活イベント「恋フェス」の条件と費用、結婚新生活支援事業の実施状況、市内の婚活イベント、婚姻件数の推移（2019年2,426件→2024年1,791件）と未婚率をまとめています。",
  alternates: { canonical: "/knowledge/kanazawa/" },
};

const faqs = [
  {
    q: "金沢市に市営の結婚相談所や市主催の婚活イベントはありますか？",
    a: "2026年12月6日時点で、金沢市が運営する結婚相談所の案内は確認できませんでした。市の結婚支援の中心は、子育て支援課が担当する大規模婚活イベント「恋フェス in KANAZAWA」です。金沢市の令和8年度当初予算には「かなざわ婚活支援推進費」として720万円が計上され、石川中央都市圏の市町と共同で、5月と11月（予定）に男女各50名の大規模婚活イベントを開くと記載されています。いしかわ結婚支援センターの「市町窓口・事業一覧」でも、金沢市（子育て支援課 076-220-2285）の事業として「かなざわ婚活支援事業」が掲載されています。",
  },
  {
    q: "恋フェスの参加条件と費用を教えてください。",
    a: "2026年11月14日に開かれた「恋フェス2026 in KANAZAWA」は、結婚を希望する20代、30代の独身の方が対象で、定員は男女各50名、参加費は1,000円（当日現金払い）でした。募集期間は10月15日から10月29日までです。2025年11月2日の第2弾は先着順の受付で、男女とも定員に達してキャンセル待ちの受付となっていました。次回の募集は、金沢市子育て支援課またはいしかわ結婚支援センターのお知らせでご確認ください（2026年12月6日確認）。",
  },
  {
    q: "金沢市に結婚新生活支援事業（新婚世帯への補助金）はありますか？",
    a: "石川県が公表している令和8年度の結婚新生活支援事業の実施市町は15市町で、金沢市は含まれていません（2026年12月6日確認）。いしかわ結婚支援センターの市町窓口・事業一覧でも、金沢市の欄に同事業の掲載はありませんでした。近隣では野々市市・かほく市・津幡町・内灘町が実施しており、対象は各市町の住民で世帯所得500万円未満・夫婦ともに婚姻日に39歳以下の新婚世帯、上限は60万円または30万円です。なお、金沢市には、妻が40歳未満の夫婦（妻が30歳以上の場合は婚姻日から2年以内）が無料で受けられる「プレ妊活健診」があります。",
  },
  {
    q: "金沢市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、金沢市の婚姻件数は2019年の2,426件から2024年は1,791件となり、5年間で約26.2%減少しました（当サイト算出）。同じ期間の石川県全体の減少率は約24.6%です。2024年は2023年（1,751件）より40件増えています。2024年の金沢市の婚姻件数は石川県全体の約47.6%を占めます（当サイト算出）。",
  },
  {
    q: "金沢市から県の結婚支援センターを利用できますか？",
    a: "いしかわ結婚支援センターは金沢市鞍月東にあり、会員登録は石川県内に在住・在勤の方、または石川県内での結婚を考えている方が対象です。1対1のお見合いを行う「いしかわ縁結びマッチング」の利用登録料は通常10,000円／2年で、令和8年10月1日から令和9年3月31日までは、新規登録の20歳代は無料、30歳代は5,000円となるキャンペーンが実施されています。対面の結婚相談「婚カフェいしかわ」はセンター内で火曜〜木曜（予約優先）と土曜（予約者のみ）に受けられます。制度の詳細は当サイトのいしかわ結婚支援センターのページで整理しています。",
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
  headline: "金沢市で婚活をする方へ：市主催の恋フェス、結婚新生活支援の有無、市内の婚活イベント、婚姻件数と未婚率、県センター・民間の結婚相談所との比較",
  description:
    "金沢市の結婚支援の状況、市主催の大規模婚活イベント「恋フェス」の条件と費用、結婚新生活支援事業の実施状況、いしかわ縁結びイベントに掲載された金沢市内の婚活イベント、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、いしかわ結婚支援センターと民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-06",
  dateModified: "2027-01-02",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kanazawa/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "金沢市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/kanazawa/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeKanazawa() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const prev = trend[trend.length - 2];
  const cityDrop = pct(first.city, last.city);
  const prefDrop = pct(first.pref, last.pref);
  const share = ((last.city / last.pref) * 100).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "金沢市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          金沢市で婚活をする方へ：市主催の恋フェス、結婚新生活支援の有無、市内の婚活イベント、婚姻件数と未婚率、県センター・民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2027年1月2日（1月11日の催しの受付終了と、県内のほかの市で受付中の催しを反映）。前回更新: 2026年12月30日（12月29日の催しの終了を反映）。前回更新: 2026年12月29日（イベントの受付状況を同日にいしかわ結婚支援センターのお知らせで再確認）。前回更新: 2026年12月6日（金沢市の予算概要・こども計画・プレ妊活健診のページ、石川県の結婚新生活支援事業の実施市町一覧、いしかわ結婚支援センターの市町窓口一覧・お知らせ・イベントサイトは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <CenterStopNotice center="ishikawa" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />金沢市の結婚支援の中心は、市が開く参加費1,000円の大規模婚活イベント「恋フェス」です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年12月6日時点で、<strong>金沢市が運営する結婚相談所の案内は確認できませんでした</strong>。市（子育て支援課）は大規模婚活イベント<strong>「恋フェス in KANAZAWA」</strong>を開いており、令和8年度予算では<strong>720万円・5月と11月（予定）・男女各50名</strong>と記載されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>直近の「恋フェス2026」（2026年11月14日）は、<strong>20代・30代の独身の方が対象で参加費1,000円</strong>でした。次回の募集は2026年12月6日時点で掲載されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>新婚世帯に住居費などを補助する<strong>結婚新生活支援事業は、令和8年度の県の実施市町一覧（15市町）に金沢市は含まれていません</strong>。近隣では野々市市・かほく市・津幡町・内灘町が実施しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>金沢市の婚姻件数は2019年の<strong>{first.city.toLocaleString("ja-JP")}件から2024年は{last.city.toLocaleString("ja-JP")}件</strong>（約{cityDrop}%減）です。県のイベントサイトには民間団体による金沢市内の婚活イベントが2025年に50件（中止を除く）掲載されています。担当者による紹介を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">金沢市の結婚支援の現状</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでは、金沢市の予算概要とこども計画、石川県の結婚新生活支援事業のページ、いしかわ結婚支援センターが公表している市町の窓口・事業一覧を2026年12月6日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>確認した資料</th><th className={th}>確認できた内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>いしかわ結婚支援センター「市町窓口・事業一覧」（石川中央）</td><td className={td}>金沢市の窓口は子育て支援課（076-220-2285）。実施事業は「かなざわ婚活支援事業」（市の外郭団体と連携し、団体の特徴を生かした婚活事業を開催。あわせて金沢の魅力や子育て施策を発信し、結婚意欲の醸成と金沢への定住促進につなげる）の1件</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>金沢市「予算概要 令和8年度当初予算」</td><td className={td}>少子化対策費のうち「かなざわ婚活支援推進費」7,200千円。石川中央都市圏の市町と共同で、結婚を希望する若者を対象とした大規模婚活イベントを開催（開催時期 5月、11月（予定）・募集人数 男女各50名）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>金沢市「金沢こどもまんなか未来プラン」（令和7年3月）</td><td className={td}>新規事業として「大規模婚活イベントの開催」（子育て支援課）を掲載。参加者数（年間）の現状値（R6）55人、目標値（R11）100人</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>石川県「結婚新生活支援事業費補助金の活用について」（2026年6月17日更新）</td><td className={td}>令和8年度の実施市町は県内15市町。金沢市は含まれていない</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              同プランによると、市が実施したアンケートでは「将来結婚したいと思う・どちらかといえば思う」と回答した割合は15〜22歳で66.8%、22〜45歳で58.2%でした。市は、結婚の希望が叶えられない理由として「適当な相手にめぐり会わない」ことが挙げられているため、出会いの機会・場の創出に取り組むとしています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IK_TOWN_URL} {...ext}>いしかわ結婚支援センター「市町窓口・事業一覧」</a>・<a href={CITY_BUDGET_PDF} {...ext}>金沢市「予算概要 令和8年度（2026年度）当初予算」（PDF）</a>・<a href={CITY_PLAN_PDF} {...ext}>金沢市「金沢こどもまんなか未来プラン（金沢市こども計画）」（令和7年3月・PDF）</a>・<a href={PREF_SHINKON_URL} {...ext}>石川県「結婚新生活支援事業費補助金の活用について」（2026年6月17日更新）</a>（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">県センターのお知らせに「金沢市」として掲載された婚活イベント（恋フェスほか）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              いしかわ結婚支援センターのお知らせに「金沢市」として掲載された婚活イベントを転記しました。2025年からは、定員男女各50名の大規模婚活イベント「恋フェス in KANAZAWA」が中心になっています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日・イベント名</th><th className={th}>会場</th><th className={th}>対象・定員</th><th className={th}>参加費・備考</th></tr></thead>
                <tbody>
                  {cityEvents.map((e) => (
                    <tr key={e.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}<br /><a href={e.url} {...ext}>{e.name}</a></td>
                      <td className={td}>{e.place}</td>
                      <td className={td}>{e.target}</td>
                      <td className={td}>{e.fee}<br />{e.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年10月のお知らせでは、同年5月に開いた「恋フェス2025 in KANAZAWA」で多くのマッチングが成立したため第2弾を開くと説明されています。ただし、5月の回の開催日・会場・参加者数と、令和8年度予算で予定されていた2026年5月の回の開催状況は、2026年12月6日時点で市や県センターの公式サイトから確認できませんでした。また、金沢市公式サイトの恋フェスのページとかなざわ縁結びpartyのページは、同日時点で「ページが見つかりません」と表示されます。
            </p>
            <p>
              恋フェスは年齢の条件が20代・30代で、募集期間も約2週間と短いため、参加を希望する方は秋と春に市子育て支援課や県センターのお知らせを確認するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：いしかわ結婚支援センター お知らせ「<a href={IK_KOIFES2026_URL} {...ext}>【募集終了】恋フェス2026 in KANAZAWA</a>」（2026年10月19日公開）・「<a href={IK_KOIFES2025_URL} {...ext}>恋フェス2025 in KANAZAWA</a>」（2025年10月3日公開）・「<a href={IK_ENMUSUBI_URL} {...ext}>【募集終了】かなざわ縁結びparty</a>」（2024年12月3日公開）・「<a href={IK_OMICHO_URL} {...ext}>【募集終了】恋するおみちょクッキング</a>」（2024年1月29日公開）・「<a href={IK_CAMP_URL} {...ext}>【募集終了】かなざわキャンプ婚活in銀河の里キゴ山</a>」（2023年9月5日公開）（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">いしかわ縁結びイベントに掲載された金沢市内の婚活イベント</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              いしかわ結婚支援センターのイベントサイト「いしかわ縁結びイベント」には、県に登録した民間の団体・企業が開く婚活イベントが掲載されます。地域を「金沢市」に指定して検索したところ、開催日が2025年のイベントは65件（うち中止15件）、2026年は12月6日時点で45件（うち中止12件）でした（当サイトが一覧を数えたもの。オンライン開催の一部を含みます）。なお、市主催の恋フェスはこの一覧には掲載されていません。2026年12月6日の確認時に受付中だったイベント5件と、センターの2026年12月11日付のお知らせに掲載された2027年1月の1件は次のとおりです（受付状況は2027年1月2日に同お知らせで確認）。12月に予定されていた5件は終了または中止となり、1月11日の1件も1月1日で申込みが締め切られました。2027年1月2日時点で、このお知らせに金沢市内で受付中のイベントはありません。県内のほかの市では、小松市・白山市・羽咋市・加賀市で1月17日〜31日に開かれる5件が掲載されており、申込締切は1月7日〜17日です。このうち羽咋市の回（1月17日・25〜35歳対象・1月7日締切）には、金沢駅からの送迎バスがあります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日・イベント名</th><th className={th}>主催・会場</th><th className={th}>対象・定員</th><th className={th}>参加費・受付状況</th></tr></thead>
                <tbody>
                  {openEvents.map((e) => (
                    <tr key={e.id} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}<br /><a href={e.id ? `${EVENT_DETAIL}${e.id}` : IK_STOP_EVENTS_URL} {...ext}>{e.name}</a></td>
                      <td className={td}>{e.org}<br />{e.place}</td>
                      <td className={td}>{e.target}</td>
                      <td className={td}>{e.fee}<br />{e.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              参加費は男女で異なり、この6件では男性2,000円〜11,000円、女性1,000円〜5,000円です。申込みには通常、同サイトの「あいきゅん」会員登録（無料）が必要ですが、システムの停止中は各主催団体へ直接申し込みます。多くのイベントの詳細ページには同時に申し込めるのは3件までと記載されています。キャンセル料の有無や参加者の決定方法（抽選・先着順）はイベントごとに異なるため、各詳細ページで確認するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={EVENT_LIST_URL} {...ext}>いしかわ縁結びイベント「イベント・セミナー一覧」（地域：金沢市）</a>と各イベントの詳細ページ（2026年12月6日確認）・<a href={IK_STOP_EVENTS_URL} {...ext}>「システム停止期間中のあいきゅんイベント・セミナーへの申込について」</a>（2026年12月11日公開・2027年1月2日確認）。掲載内容は主催者が登録したもので、受付状況は日々変わります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚新生活支援事業と、新婚夫婦が使える金沢市の制度</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国の結婚新生活支援事業費補助金を活用して、新婚世帯の家賃・住宅購入費用・リフォーム費用・引越費用を補助する事業は、令和8年度は石川県内15市町で実施されています。石川県の一覧に金沢市は含まれておらず、当サイトが金沢市の公式サイトを検索した範囲でも同様の事業の案内は確認できませんでした（2026年12月6日確認）。金沢市の近隣で実施している市町は次のとおりです。対象となるのは各市町の住民で、要件や上限額は市町ごとに異なります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市町</th><th className={th}>事業名</th><th className={th}>担当課・問合せ</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>野々市市</td><td className={td}>野々市市結婚新生活支援事業補助金</td><td className={td}>子育て支援課 076-227-6077</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>かほく市</td><td className={td}>かほく市結婚新生活支援事業</td><td className={td}>地域創生課 076-283-7132</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>津幡町</td><td className={td}>津幡町結婚新生活支援事業</td><td className={td}>企画課 076-288-2158</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>内灘町</td><td className={td}>定住促進新婚世帯新居費用助成事業補助金</td><td className={td}>企画課 076-286-6727</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              県の説明では、対象世帯は世帯所得500万円未満で夫婦ともに婚姻日における年齢が39歳以下の新規に婚姻した世帯、1世帯あたりの上限額は60万円または30万円です。
            </p>
            <p>
              金沢市には、将来子どもを望む夫婦が本格的な妊活の前に健康状態のチェックと健康教育を無料で受けられる「プレ妊活健診」があります。対象は金沢市に住所を有する（夫婦の一方でも可）妻の年齢が40歳未満の夫婦（事実婚を含む）で、妻の年齢が30歳以上の場合は婚姻日から2年以内であることが条件です。令和8年度予算には6,600千円が計上されています。問合せ先は金沢市健康政策課（076-220-2233）です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_SHINKON_URL} {...ext}>石川県「結婚新生活支援事業費補助金の活用について」（2026年6月17日更新）</a>・<a href={IK_TOWN_URL} {...ext}>いしかわ結婚支援センター「市町窓口・事業一覧」</a>・<a href={CITY_PRENINKATSU_URL} {...ext}>金沢市「プレ妊活健診」</a>・<a href={CITY_BUDGET_PDF} {...ext}>金沢市「予算概要 令和8年度当初予算」（PDF）</a>（いずれも2026年12月6日確認）。各市町の令和8年度の予算の残りは確認していません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">金沢市の婚姻件数の推移（2019〜2024年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、金沢市の婚姻件数・離婚件数・出生数と、石川県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>金沢市 婚姻件数</th><th className={th}>金沢市 離婚件数</th><th className={th}>金沢市 出生数</th><th className={th}>石川県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}</td><td className={td}>{t.city.toLocaleString("ja-JP")}件</td><td className={td}>{t.cityDivorce}件</td><td className={td}>{t.cityBirth.toLocaleString("ja-JP")}人</td><td className={td}>{t.pref.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              金沢市の婚姻件数は5年間で{(first.city - last.city).toLocaleString("ja-JP")}件、約{cityDrop}%減少し、石川県全体の減少率（約{prefDrop}%）をやや上回っています（当サイト算出）。2024年は2023年（{prev.city.toLocaleString("ja-JP")}件）より{last.city - prev.city}件増えました。2024年の{last.city.toLocaleString("ja-JP")}件は石川県全体の約{share}%、1か月あたり約{(last.city / 12).toFixed(0)}件に相当します。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域（2024年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {area2024.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF]"><td className={td}>{a.area}</td><td className={td}>{a.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{a.divorce.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              人口動態統計の婚姻件数は届出に基づく集計で、年齢構成や転入・転出の影響も受けるため、この統計だけで件数が増減した理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2024_URL} {...ext}>厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（17石川県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（2024年）</a>・<a href={VITAL_2019_URL} {...ext}>同（2019年）</a>ほか2020〜2023年の同表（e-Stat）（いずれも2026年12月6日確認）。減少率・県全体に占める割合・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">金沢市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>金沢市 男性</th><th className={th}>金沢市 女性</th><th className={th}>石川県 男性</th><th className={th}>石川県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.kM}</td><td className={td}>{c.kF}</td><td className={td}>{c.iM}</td><td className={td}>{c.iF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。金沢市の男性の未婚率は各年代で石川県・全国をやや下回り、たとえば30〜34歳は44.3%（石川県45.4%・全国47.4%）です。一方、女性は各年代で石川県を上回り、30〜34歳は35.9%（石川県33.4%・全国35.2%）でした。
            </p>
            <p>
              未婚者の人数で見ると、金沢市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人、女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。25〜39歳の未婚者は男女合わせて約{((sumM + sumF) / 10000).toFixed(1)}万人ですが、年代が上がるほど男性の比率が高くなる点に留意して、活動の範囲を検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月6日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">県の結婚支援センターと民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>金沢市からの利用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>金沢市主催の恋フェス</td><td className={td}>1回 1,000円（2025年11月・2026年11月の回）</td><td className={td}>20代・30代が対象。定員男女各50名</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>いしかわ縁結びイベント（金沢市内・12月6日時点で受付中だった5件）</td><td className={td}>男性2,000円〜11,000円・女性1,000円〜5,000円</td><td className={td}>あいきゅん会員登録（無料）のうえ申込み</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/ishikawa/" className="text-[#A08447] underline">いしかわ結婚支援センター いしかわ縁結びマッチング</Link></td><td className={td}>利用登録料10,000円／2年（令和9年3月31日までの新規登録は20歳代無料・30歳代5,000円）＋お見合い1回につき交通費1,000円</td><td className={td}>センターは金沢市鞍月東。婚カフェいしかわの対面相談（予約優先）、オンライン相談も可</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>店舗型（所在地は各社の公式サイトで確認）、またはオンライン型</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、市の恋フェスや県のマッチングが選択肢になります。県のマッチングは2026年10月から登録キャンペーンを実施しており、20歳代は登録料が無料です。登録条件やお見合いの仕組みは、<Link href="/knowledge/ishikawa/" className="text-[#A08447] underline">いしかわ結婚支援センターのページ</Link>で整理しています。担当者による継続的なお相手の提案や、交際中の助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。なお、当サイトのデータベースには石川県内の結婚相談所の店舗情報を収録していないため、金沢市内の相談所の一覧は掲載していません。自宅から活動できる相談所は<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>を、選び方は<Link href="/knowledge/how-to-choose/" className="underline">結婚相談所の選び方</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。県のセンターの費用は<a href={IK_MATCHING_URL} {...ext}>「縁結びマッチング」</a>・<a href={IK_CAMPAIGN_URL} {...ext}>お知らせ「いしかわ縁結びマッチング登録キャンペーン！」（2026年10月1日公開）</a>・<a href={IK_CAFE_URL} {...ext}>「婚カフェいしかわ」</a>・<a href={IK_ABOUT_URL} {...ext}>「あいきゅん会員登録について」</a>で、イベントの参加費は各イベントのお知らせ・詳細ページで確認した内容です（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/iwate/" className={pill}>岩手県の婚活支援（i-サポ）</Link>
            <Link href="/knowledge/sendai/" className={pill}>仙台の婚活支援（みやマリ！・仙台市）</Link>
            <Link href="/knowledge/ehime/" className={pill}>愛媛県の婚活支援（えひめ結婚支援センター）</Link>
            <Link href="/knowledge/himeji/" className={pill}>姫路市の婚活支援</Link>
            <Link href="/knowledge/ishikawa/" className={pill}>いしかわ結婚支援センター（石川県）</Link>
            <Link href="/knowledge/kaga/" className={pill}>加賀市の婚活支援</Link>
            <Link href="/knowledge/toyama/" className={pill}>とやまマリッジサポートセンター（富山県）</Link>
            <Link href="/knowledge/fukui/" className={pill}>ふく恋（福井県）</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
            <Link href="/knowledge/" className={pill}>結婚相談所の基礎知識</Link>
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

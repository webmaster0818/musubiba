import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-08 確認）。
// ・釧路市の第3期まち・ひと・しごと創生総合戦略（令和7〜11年度・令和7年3月策定）の「結婚や妊娠を支える環境づくり」「(ア) 結婚支援や社会気運の醸成」の記載：
//   釧路市「第3期釧路市まち・ひと・しごと創生総合戦略の策定」（2025年7月4日更新）と本文PDF
// ・第3期総合戦略事業一覧（令和7年度）で「ア 結婚支援や社会気運の醸成」に該当する事業が1件（住宅都市部住宅課 維持管理費）であること：
//   釧路市「第3期釧路市まち・ひと・しごと創生総合戦略の推進」（2026年9月29日更新）資料6（PDF）
// ・市の「結婚・離婚」のページ（2022年9月7日更新）の掲載内容が届出・年金・手当の案内であること：釧路市「結婚・離婚」
// ・オリジナル記念用婚姻届（デザインを一般公募・市内外から9件の応募・3作品・窓口配布は1組2部まで）：釧路市「釧路市『オリジナル記念用婚姻届』」（2022年8月25日更新）
// ・オリジナルデザインの婚姻届受理証明書（音別地区特産の富貴紙・B4判・1,400円・毎年度100枚限定・防災庁舎2階戸籍住民課のみ）：釧路市「釧路市オリジナルデザイン『婚姻届受理証明書』ができました」（2026年1月19日更新）
// ・市の公式サイトの分類ページをたどり、婚活イベント・結婚相談・結婚新生活支援の案内が見当たらなかったこと（当サイトで2026年12月8日に確認）
// ・道内市町村の結婚支援事業の取組状況（R7開催計画）釧路管内（釧路市・厚岸町・浜中町・標茶町・白糠町）：北海道「道内市町村の結婚支援に係る取組みについて」（2025年6月12日更新）と釧路管内のPDF
//   釧路市：釧路市農業担い手育成推進協議会「市内外の女性との交流会」（対象 釧路市内農業後継者・農業協同組合連合会開催の「EPF」への参加費の助成・実施日未定・原則協議会にて負担・0154-31-2552）
// ・陸別・足寄・本別町三町合同農業青年交流会（釧路市内で釧路圏在住女性との交流会・2026年2月上旬・男女20〜50歳・男性5,000円）：同 十勝管内のPDF
// ・結婚新生活支援の令和8年度実施市町村（61市町村）で、釧路管内は厚岸町・浜中町・白糠町の3町（釧路市は掲載なし）：
//   北海道「結婚･妊娠･共育ての相談機会提供･支援プログラム（旧結婚新生活支援事業）について」（2026年9月3日更新）
// ・厚岸町（婚姻届 令和8年1月1日〜令和9年3月31日・29歳以下かつ世帯所得500万円未満は上限60万円・39歳以下かつ同は上限30万円・それ以外は上限15万円・申請 令和8年4月1日〜令和9年2月26日）：厚岸町「新婚世帯の新生活を応援します！」
//   厚岸町の体験型婚活イベント（20〜40代の未婚の厚岸町民・16〜20人程度・年1回）：同ページの令和8年度地域少子化対策重点推進交付金事業実施計画書（体験型婚活イベント事業）PDF
// ・浜中町（婚姻届 令和8年1月1日〜令和9年3月31日・夫婦とも39歳以下・合計所得500万円未満・29歳以下は上限60万円/39歳以下は上限30万円・申請 令和8年4月1日〜令和9年3月31日）：浜中町「結婚新生活支援事業」
// ・白糠町（婚姻届 令和8年1月1日〜令和9年3月31日・夫婦とも39歳以下・講座の受講・上限60万円・申請期限 令和9年3月31日）：白糠町「白糠町結婚新生活支援事業」（2026年4月13日更新）
// ・釧路町の公式サイトの「結婚・離婚」のくらしのガイドが届出等の案内であること：釧路町「結婚・離婚｜くらしのガイド」
// ・釧路総合振興局のサイト（トップページから各部署のページを確認）で婚活・結婚支援の案内を確認できなかったこと
// ・道主催オンライン婚活イベント（令和8年度 全8回・残りの回の日程と対象年齢・各回男性8名程度・女性8名程度・参加費無料・Zoom・委託先 タメニー株式会社）：北海道「オンライン婚活イベントの開催について」（2026年12月3日更新）
//   12月11日の回の募集締切（12月6日）：北海道コンカツ情報コンシェルの同イベントのページ
// ・北海道コンカツ情報コンシェル（平成27年9月1日設置・令和5年度に完全オンライン化し札幌市内の窓口を廃止・紹介とマッチングは行わない・個別オンライン相談会は無料で約40分・開所時間 木〜月 11時〜18時・道の委託でタメニー株式会社が運営）：
//   同センター「わたしたちについて」「個別オンライン相談会」
// ・クラブアップル冬の婚活交流会「冬の婚活 in 阿寒」（2027年1月30〜31日・阿寒湖温泉（ホテル御前水・釧路市阿寒町阿寒湖温泉4丁目5番1号）・概ね35歳までの独身女性8名・男性は幕別町の20〜35歳の農業者・女性5,000円・締切 2026年12月11日・主催 公益財団法人幕別町農業振興公社 0155-57-2711）：
//   同センター「道東のイベント情報」と同イベントのページ
// ・2019〜2025年の婚姻件数・離婚件数・出生数（釧路市・北海道）、2025年の婚姻件数・離婚件数（釧路管内8市町村・帯広市・北見市・北海道）、2025年の道内の市の婚姻件数の順位：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（01北海道）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年の CSV）。減少率・割合・合計は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（釧路市・北海道・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat・xlsx）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの釧路市の店舗：ショパン・マリアージュ（釧路市浦見）の1件。個別ページはなく /area/sapporo/ の一覧に掲載。全国結婚相談事業者連盟の正規加盟店であることは同店の公式サイトで確認（評点・口コミ数・料金は掲載しない）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.kushiro.lg.jp";
const STRATEGY_URL = `${CITY}/shisei/shisaku/1006996/1015781.html`;
const STRATEGY_PDF = `${CITY}/_res/projects/default_project/_page_/001/015/781/250326.pdf`;
const STRATEGY_R7_URL = `${CITY}/shisei/shisaku/1006996/1017809.html`;
const STRATEGY_R7_LIST_PDF = `${CITY}/_res/projects/default_project/_page_/001/017/809/20251031-07.pdf`;
const CITY_KEKKON_URL = `${CITY}/etc/1007333.html`;
const KINEN_URL = `${CITY}/kurashi/koseki/1003913/1003896.html`;
const JURI_URL = `${CITY}/kurashi/koseki/1003913/1003897.html`;
const PREF_MUNI_URL = "https://www.pref.hokkaido.lg.jp/hf/kms/dounai-konkatsu.html";
const PREF_KUSHIRO_PDF = "https://www.pref.hokkaido.lg.jp/fs/1/1/7/3/2/2/7/4/_/13%E9%87%A7%E8%B7%AF.pdf";
const PREF_TOKACHI_PDF = "https://www.pref.hokkaido.lg.jp/fs/1/1/7/3/2/2/0/2/_/12%E5%8D%81%E5%8B%9D.pdf";
const PREF_SHINSEIKATSU_URL = "https://www.pref.hokkaido.lg.jp/hf/kms/kekkon-sinseikatusien.html";
const PREF_ONLINE_URL = "https://www.pref.hokkaido.lg.jp/hf/kms/online-event.html";
const AKKESHI_URL = "https://www.akkeshi-town.jp/izyuu/shinkon/";
const AKKESHI_TAIKEN_PDF = "https://www.akkeshi-town.jp/file/contents/2538/27253/R8syousikataisakukeikakusyo-taiken.pdf";
const HAMANAKA_URL = "https://www.townhamanaka.jp/kakuka/kikakuzaiseika/chiikishinkou/kekkon2021.html";
const SHIRANUKA_URL = "https://www.town.shiranuka.lg.jp/section/hoken/h8v21a000000dy5j.html";
const KUSHIROCHO_URL = "http://www.town.kushiro.lg.jp/living-guide/80005.html";
const KUSHIRO_BUREAU_URL = "https://www.kushiro.pref.hokkaido.lg.jp/";
const KIC_ABOUT_URL = "https://hokkaido-kic.com/about/";
const KIC_ONLINE_URL = "https://hokkaido-kic.com/online/";
const KIC_DOUTOU_URL = "https://hokkaido-kic.com/event_list/doutou";
const KIC_AKAN_URL =
  "https://hokkaido-kic.com/event/%e3%82%af%e3%83%a9%e3%83%96%e3%82%a2%e3%83%83%e3%83%97%e3%83%ab%e5%86%ac%e3%81%ae%e5%a9%9a%e6%b4%bb%e4%ba%a4%e6%b5%81%e4%bc%9a%e3%80%8c%e5%86%ac%e3%81%ae%e5%a9%9a%e6%b4%bb-in-%e9%98%bf%e5%af%92";
const KIC_DEC11_URL =
  "https://hokkaido-kic.com/event/%ef%bc%bc%e5%8c%97%e6%b5%b7%e9%81%93%e4%b8%bb%e5%82%ac%ef%bc%8f%e3%82%a4%e3%83%a4%e3%83%bc%e3%82%a8%e3%83%b3%e3%83%89%e3%83%bb%e3%83%80%e3%82%a4%e3%82%a2%e3%83%aa%e3%83%bcde%e7%b8%81%e7%b5%90%e3%81%b3";
const CHOPIN_URL = "https://cherry-piano.com/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503593";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981457";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032142476";

// 人口動態統計（確定数）中巻 総覧 第2表（01北海道）から転記（各年・件数）
const trend = [
  { year: 2019, kushiro: 732, divorce: 370, birth: 885, hokkaido: 23417 },
  { year: 2020, kushiro: 633, divorce: 308, birth: 863, hokkaido: 20904 },
  { year: 2021, kushiro: 602, divorce: 288, birth: 770, hokkaido: 19326 },
  { year: 2022, kushiro: 588, divorce: 302, birth: 705, hokkaido: 18665 },
  { year: 2023, kushiro: 464, divorce: 322, birth: 644, hokkaido: 17281 },
  { year: 2024, kushiro: 477, divorce: 293, birth: 598, hokkaido: 17618 },
  { year: 2025, kushiro: 513, divorce: 290, birth: 559, hokkaido: 17706 },
];

// 同 2025年（釧路管内の8市町村）
const kanai2025 = [
  { area: "釧路市", marriage: 513, divorce: 290 },
  { area: "釧路町", marriage: 75, divorce: 31 },
  { area: "厚岸町", marriage: 22, divorce: 10 },
  { area: "浜中町", marriage: 19, divorce: 6 },
  { area: "標茶町", marriage: 17, divorce: 10 },
  { area: "弟子屈町", marriage: 18, divorce: 8 },
  { area: "鶴居村", marriage: 3, divorce: 6 },
  { area: "白糠町", marriage: 15, divorce: 14 },
];

// 同 2025年（道東の主な市・北海道）
const compare2025 = [
  { area: "帯広市", marriage: 655, divorce: 315 },
  { area: "北見市", marriage: 347, divorce: 189 },
  { area: "北海道", marriage: 17706, divorce: 8421 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", kM: "69.0%", kF: "58.1%", pM: "70.8%", pF: "60.8%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", kM: "46.8%", kF: "34.6%", pM: "47.2%", pF: "36.8%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", kM: "34.4%", kF: "24.3%", pM: "35.2%", pF: "26.0%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", kM: "29.8%", kF: "20.1%", pM: "29.7%", pF: "21.5%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", kM: "26.3%", kF: "20.2%", pM: "27.1%", pF: "20.2%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 釧路市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [1993, 1487, 1308];
const unmarriedFemale = [1714, 1146, 982];

// 北海道「道内市町村における結婚支援事業に関する実施状況調査＜R7開催計画＞」釧路管内（令和7年5月時点）から転記
const kanaiPlan = [
  { city: "釧路市", name: "市内外の女性との交流会（釧路市農業担い手育成推進協議会）", target: "釧路市内の農業後継者", note: "農業協同組合連合会が開催する「EPF」への参加費の助成。実施日は未定、参加者の負担は原則として協議会が負担" },
  { city: "厚岸町", name: "町内外女性との交流会（厚岸町農業担い手育成支援協議会）", target: "農業後継者", note: "管内で開催される「EPF（Enjoy Party with Farmers）」や各種交流会への出席。実施日は未定、原則として協議会が負担" },
  { city: "浜中町", name: "町内外女性との交流会（浜中町農業後継者対策推進協議会）", target: "男性：農業後継者／女性：町内外在住者", note: "「EPF」への出席と、各種交流会による出会いの場の設定。1回目は5月24日、参加者負担額は5,000円" },
  { city: "標茶町", name: "北海道農業青年と関西女性との交流会", target: "未婚の農業後継者と、関西在住の20〜30代の女性（就学生を除く）", note: "令和7年11月中に関西地方で2日間の日程で開催。女性は3,000円、青年は実費負担（町とJAの助成あり）" },
  { city: "標茶町", name: "北海道ふれあい交流会inしべちゃ", target: "未婚の農業後継者と、20〜30代の女性（就学生を除く）", note: "令和8年2月中に標茶町内で2日間の日程で開催。女性は3,000円、青年は20,000円（町とJAの助成あり）" },
  { city: "白糠町", name: "しらぬか恋活イベント", target: "男性：町内在住の20歳以上の未婚者／女性：町内・町外在住の20歳以上の未婚者", note: "白糠産の食材の料理を提供する交流会や施設見学など（2025年8月中）。男性2,000円、女性は無料" },
];

export const metadata: Metadata = {
  title: "釧路市の婚活｜阿寒湖温泉の婚活交流会は女性5,000円、道の無料オンライン婚活と婚姻件数（6年で約30%減）",
  description:
    "釧路市の婚活支援を公式資料で整理しています。市主催の婚活イベントと市の新婚補助は確認できず、道の無料オンライン婚活、阿寒湖温泉の交流会（女性5,000円）、管内3町の新婚補助（最大60万円）、婚姻件数（2019年732件→2025年513件）をまとめています。",
  alternates: { canonical: "/knowledge/kushiro/" },
};

const faqs = [
  {
    q: "釧路市に市営の結婚相談所や、市主催の婚活イベントはありますか？",
    a: "2026年12月8日時点で、釧路市の公式サイトでは、市が運営する結婚相談所や、市が主催する婚活イベントの案内は確認できませんでした。市の第3期まち・ひと・しごと創生総合戦略（令和7〜11年度）では、「結婚支援や社会気運の醸成」として、講座等の開催、北海道等が開催するセミナー等への参加促進、民間が開催する事業への支援を行うとしています。北海道が取りまとめた令和7年の開催計画では、釧路市の欄に、釧路市農業担い手育成推進協議会が市内の農業後継者の交流会参加費を助成する事業が掲載されています。",
  },
  {
    q: "釧路市で結婚新生活支援（新居の家賃や引越費用の補助）は受けられますか？",
    a: "北海道が公表している令和8年度の実施市町村の一覧（2026年9月3日更新）では、釧路管内の実施市町村は厚岸町・浜中町・白糠町の3町で、釧路市は掲載されていません。釧路市の公式サイトでも、2026年12月8日時点で結婚新生活支援の補助制度の案内は確認できませんでした。3町の補助の上限は、厚岸町が最大60万円（夫婦ともに29歳以下などの条件あり）、浜中町が最大60万円（同）、白糠町が60万円で、いずれも町内に住むことが条件です。",
  },
  {
    q: "釧路市内で参加できる婚活イベントはありますか？",
    a: "北海道コンカツ情報コンシェルの「道東のイベント情報」には、2027年1月30日〜31日に釧路市の阿寒湖温泉で開かれる「冬の婚活 in 阿寒」（主催：公益財団法人幕別町農業振興公社）が掲載されています。対象は概ね35歳までの独身女性8名で、参加する男性は幕別町の20〜35歳の農業者です。女性の参加費は5,000円、募集は2026年12月11日で締め切られています。このほか、北海道主催の無料のオンライン婚活イベントが2027年1月29日（25〜39歳）と2月26日（35〜49歳）に予定されています。",
  },
  {
    q: "北海道の結婚サポートセンターは釧路から利用できますか？",
    a: "利用できます。道の結婚サポートセンター「北海道コンカツ情報コンシェル」は、令和5年度から完全オンライン化しており、電話・メール・オンラインで相談を受け付けています。個別オンライン相談会は無料で約40分です。ただし、同センターは「婚活におけるお相手様のご紹介・マッチングは行っておりません」としており、1対1のお相手の紹介は受けられません。",
  },
  {
    q: "釧路市の婚姻件数はどのくらい減っていますか？",
    a: "厚生労働省の人口動態統計（確定数）によると、釧路市の婚姻件数は2019年の732件から2025年は513件となり、6年間で約29.9%減少しました（当サイト算出）。同じ期間の北海道全体の減少率は約24.4%で、釧路市の減り方は道全体より大きくなっています。なお、2023年の464件を底に、2024年は477件、2025年は513件と2年続けて増えています。",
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
  headline: "釧路市で婚活をする方へ：市の結婚支援の位置付け、阿寒湖温泉の婚活交流会、道のオンライン婚活、釧路管内の町の支援、婚姻件数と未婚率",
  description:
    "釧路市の総合戦略における結婚支援の位置付け、釧路市内（阿寒湖温泉）で開かれる婚活交流会、北海道の結婚サポートセンターとオンライン婚活イベント、釧路管内の町の婚活事業と結婚新生活支援、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-08",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kushiro/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "釧路市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/kushiro/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeKushiro() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const kushiroDrop = pct(first.kushiro, last.kushiro);
  const hokkaidoDrop = pct(first.hokkaido, last.hokkaido);
  const kanaiSum = kanai2025.reduce((s, a) => s + a.marriage, 0);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "釧路市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          釧路市で婚活をする方へ：市の結婚支援の位置付け、阿寒湖温泉の婚活交流会、道のオンライン婚活、釧路管内の町の支援、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月29日（「冬の婚活 in 阿寒」の募集終了と、道主催オンライン婚活の受付状況を各公式サイトで確認）。前回更新: 2026年12月8日（釧路市の総合戦略・公式サイト、北海道の結婚支援のページ、釧路管内の町の公式サイト、北海道コンカツ情報コンシェルのイベント情報は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />釧路市から使える公的な婚活支援は、道のオンライン支援と、市内外の団体が開く交流会が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年12月8日時点で、<strong>釧路市が運営する結婚相談所や市主催の婚活イベント、市の結婚新生活支援の案内は確認できませんでした</strong>。市の総合戦略（令和7〜11年度）は、講座等の開催や、道のセミナー・民間の事業への参加促進と支援を掲げています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>釧路市の<strong>阿寒湖温泉で2027年1月30日〜31日に「冬の婚活 in 阿寒」</strong>が開かれます（幕別町の農業青年との交流会・概ね35歳までの独身女性8名・<strong>女性5,000円</strong>。募集は12月11日で締切済み）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>北海道の結婚サポートセンター「北海道コンカツ情報コンシェル」の<strong>無料オンライン相談</strong>と、<strong>道主催の無料オンライン婚活イベント</strong>（残り2回）が利用できます。結婚新生活支援は、釧路管内では<strong>厚岸町・浜中町・白糠町（最大60万円）</strong>が実施しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>釧路市の婚姻件数は2019年の<strong>{first.kushiro}件から2025年は{last.kushiro}件</strong>（約{kushiroDrop}%減）で、北海道全体（約{hokkaidoDrop}%減）より減り方が大きくなっています。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">釧路市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              釧路市の公式サイトと、北海道・釧路管内の町・道の結婚サポートセンターの情報を、当サイトで2026年12月8日に確認し、釧路市にお住まいの方に関係するものを次のとおり整理しました。北海道全体の制度と札幌市の結婚支援センターについては、<Link href="/knowledge/hokkaido/" className="text-[#A08447] underline">北海道の婚活支援</Link>のページで詳しくご説明しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用</th><th className={th}>釧路市での利用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KIC_ONLINE_URL} {...ext}>北海道コンカツ情報コンシェル</a><br />北海道（タメニー株式会社に委託）</td><td className={td}>婚活の相談（個別オンライン相談会は約40分）と婚活イベントの情報発信。お相手の紹介・マッチングは行わない</td><td className={td}>無料</td><td className={td}>完全オンラインのため、釧路市からも利用可能</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_ONLINE_URL} {...ext}>オンライン婚活イベント</a><br />北海道</td><td className={td}>Zoomを使った婚活イベント。令和8年度は全8回で、申込前の回は2027年1月29日・2月26日</td><td className={td}>無料（通信料は自己負担）</td><td className={td}>北海道在住の方などが対象。回ごとに対象年齢あり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KIC_AKAN_URL} {...ext}>冬の婚活 in 阿寒</a><br />公益財団法人幕別町農業振興公社</td><td className={td}>幕別町の農業青年との1泊2日の交流会（阿寒湖温泉・わかさぎ釣り）</td><td className={td}>女性5,000円</td><td className={td}>概ね35歳までの独身女性が対象（居住地の条件の記載なし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_KUSHIRO_PDF} {...ext}>市内外の女性との交流会</a><br />釧路市農業担い手育成推進協議会</td><td className={td}>市内の農業後継者が、農業協同組合連合会が開く交流会「EPF」に参加する費用を助成（道の令和7年開催計画）</td><td className={td}>原則として協議会が負担</td><td className={td}>対象は釧路市内の農業後継者。女性側の参加条件は確認できず</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_SHINSEIKATSU_URL} {...ext}>結婚新生活支援</a><br />（国の交付金を活用する市町村事業）</td><td className={td}>新婚世帯の住居費・引越費用などの補助</td><td className={td}>—</td><td className={td}>令和8年度の道の一覧に釧路市の掲載なし。管内では厚岸町・浜中町・白糠町が実施</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KIC_ABOUT_URL} {...ext}>北海道コンカツ情報コンシェル「わたしたちについて」</a>・<a href={KIC_ONLINE_URL} {...ext}>「個別オンライン相談会」</a>・<a href={KIC_AKAN_URL} {...ext}>「クラブアップル冬の婚活交流会『冬の婚活 in 阿寒』」</a>・<a href={PREF_ONLINE_URL} {...ext}>北海道「オンライン婚活イベントの開催について」（2026年12月3日更新）</a>・<a href={PREF_KUSHIRO_PDF} {...ext}>北海道「道内市町村の結婚支援に係る取組みについて」釧路管内（PDF）</a>・<a href={PREF_SHINSEIKATSU_URL} {...ext}>「結婚･妊娠･共育ての相談機会提供･支援プログラム（旧結婚新生活支援事業）について」（2026年9月3日更新）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">釧路市の結婚支援の位置付け（第3期まち・ひと・しごと創生総合戦略）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              釧路市が令和7年3月に策定した第3期まち・ひと・しごと創生総合戦略（計画期間は令和7〜11年度）では、基本目標「地域が支え、安心して働ける環境をつくる」の中に「結婚や妊娠を支える環境づくり」を置き、その施策の一つとして「結婚支援や社会気運の醸成」を挙げています。本文の記載は次のとおりです。
            </p>
            <blockquote className="border-l-2 border-[#E5DCCF] pl-4 text-[#2C2C2C]/70">
              若者の結婚・子育てに対する不安を解消するため、講座等の開催、北海道等が開催するセミナー等への参加促進や民間が開催する事業への支援を行うとともに、若年者の生活の安定化を図るための就労支援及び住環境の整備を行う。
            </blockquote>
            <p>
              市が公表している令和7年度の総合戦略事業一覧で、この「結婚支援や社会気運の醸成」に分類されている事業は、住宅都市部住宅課の「維持管理費」の1件でした。出会いの場の提供や結婚相談を目的とした市の事業名は、この一覧には見当たりませんでした。
            </p>
            <p>
              また、当サイトで釧路市の公式サイトの分類ページをたどって確認した範囲では、婚活イベント、結婚相談、結婚新生活支援の案内は見当たりませんでした（2026年12月8日時点）。市の「結婚・離婚」のページに掲載されているのは、婚姻・離婚の届出、住民登録、年金、児童手当などの手続きの案内です。
            </p>
            <p>
              結婚に関する市独自の取り組みとしては、市民環境部戸籍住民課が、一般公募でデザインを選んだ「オリジナル記念用婚姻届」（提出用ではなく記念用）を窓口で配布し、ダウンロードでも提供しています。また、音別地区特産の富貴紙を使い、タンチョウと市の花木をあしらったオリジナルデザインの婚姻届受理証明書（B4判・1,400円）を、毎年度100枚限定で防災庁舎2階の戸籍住民課窓口で受け付けています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={STRATEGY_URL} {...ext}>釧路市「第3期釧路市まち・ひと・しごと創生総合戦略の策定」（2025年7月4日更新）</a>・<a href={STRATEGY_PDF} {...ext}>同 本文（PDF）</a>・<a href={STRATEGY_R7_URL} {...ext}>「第3期釧路市まち・ひと・しごと創生総合戦略の推進」（2026年9月29日更新）</a>・<a href={STRATEGY_R7_LIST_PDF} {...ext}>同 資料6 事業一覧（令和7年度）（PDF）</a>・<a href={CITY_KEKKON_URL} {...ext}>「結婚・離婚」（2022年9月7日更新）</a>・<a href={KINEN_URL} {...ext}>「釧路市『オリジナル記念用婚姻届』」（2022年8月25日更新）</a>・<a href={JURI_URL} {...ext}>「釧路市オリジナルデザイン『婚姻届受理証明書』ができました」（2026年1月19日更新）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">釧路市内で開かれる婚活イベントと道のオンライン婚活（2026年12月29日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              北海道コンカツ情報コンシェルの「道東のイベント情報」に掲載されている開催前のイベントのうち、釧路市内で開かれるのは阿寒湖温泉の次の1件です。参加者の募集は12月11日で締め切られています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>名称</td><td className={td}><a href={KIC_AKAN_URL} {...ext}>クラブアップル冬の婚活交流会「冬の婚活 in 阿寒」</a></td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日程</td><td className={td}>2027年1月30日（土）〜31日（日）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>阿寒湖温泉（宿泊先：ホテル御前水・釧路市阿寒町阿寒湖温泉4丁目5番1号）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象・定員</td><td className={td}>概ね35歳までの独身女性8名（応募者多数の場合は抽選）。参加する男性は幕別町の20〜35歳の農業者</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費</td><td className={td}>女性5,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>募集締切</td><td className={td}>2026年12月11日（金・受付終了）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主催・問い合わせ</td><td className={td}>クラブアップル（公益財団法人幕別町農業振興公社）0155-57-2711</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              このイベントは十勝の幕別町の団体が主催するもので、男性側の参加者は幕別町の農業者に限られます。釧路市在住の男性が参加できるイベントではない点にご注意ください。
            </p>
            <p>
              道主催のオンライン婚活イベントは、令和8年度は全8回の予定で、各回の定員は男性8名程度・女性8名程度です。北海道在住の方と、道外在住で北海道への移住に関心のある方の組み合わせで開かれます（募集状況により道内同士となる場合があります）。2026年12月11日（金）の回（30〜45歳）は終了しており、残りは2027年1月29日（金）「新年の出会いde縁結び」（25〜39歳）と2月26日（金）「冬レジャー＆スポーツde縁結び」（35〜49歳）の2回です。2026年12月29日時点で、1月29日の回は1月24日まで申込みを受け付けており、2月26日の回は「申込準備中」と掲載されています。
            </p>
            <p>
              過去の例としては、北海道が取りまとめた十勝管内の令和7年開催計画に、陸別町・足寄町・本別町の三町合同農業青年交流会（2026年2月上旬・釧路市内で釧路圏在住の20〜50歳の未婚女性と交流・男性は5,000円）が掲載されていました。開催の結果と令和8年度の予定は、公式サイトでは確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KIC_DOUTOU_URL} {...ext}>北海道コンカツ情報コンシェル「道東のイベント情報」</a>・<a href={KIC_AKAN_URL} {...ext}>同イベントのページ</a>・<a href={KIC_DEC11_URL} {...ext}>「イヤーエンド・ダイアリーde縁結び」のページ</a>・<a href={PREF_ONLINE_URL} {...ext}>北海道「オンライン婚活イベントの開催について」（2026年12月3日更新）</a>・<a href={PREF_TOKACHI_PDF} {...ext}>「道内市町村の結婚支援に係る取組みについて」十勝管内（PDF）</a>（いずれも2026年12月8日確認）。イベントは申込状況により受付が終了している場合があります。お申込み前に各ページでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">釧路管内の町の婚活事業と結婚新生活支援</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              北海道が取りまとめた「道内市町村における結婚支援事業に関する実施状況調査＜R7開催計画＞」（令和7年5月時点）の釧路管内の掲載は、釧路市・厚岸町・浜中町・標茶町・白糠町です。各事業の内容は次のとおりです（開催時期は令和7年度の計画で、終了しているものを含みます）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市町村</th><th className={th}>事業名（実施主体）</th><th className={th}>主な対象者</th><th className={th}>内容・参加者負担額</th></tr></thead>
                <tbody>
                  {kanaiPlan.map((k) => (
                    <tr key={k.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{k.city}</td><td className={td}>{k.name}</td><td className={td}>{k.target}</td><td className={td}>{k.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              釧路管内の事業は、白糠町の「しらぬか恋活イベント」を除き、いずれも農業後継者を主な対象としています。厚岸町は、令和8年度の国の交付金の実施計画書で、20〜40代の未婚の厚岸町民を対象とする体験型の婚活イベント（16〜20人程度・年1回）を計画しています。一方、釧路市に隣接する釧路町の公式サイトでは、「結婚・離婚」のくらしのガイドは婚姻届・離婚届などの手続きの案内で、婚活事業の案内は確認できませんでした。釧路総合振興局のサイトについても、トップページから各部署のページを当サイトで確認した範囲では、婚活イベントや結婚支援の案内は見当たりませんでした。
            </p>
            <p>
              結婚新生活支援は、令和8年度の道の一覧で、釧路管内では次の3町が実施しています。いずれも、その町に住民登録をして住む新婚世帯が対象です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>町</th><th className={th}>補助の上限</th><th className={th}>主な条件</th><th className={th}>申請期間</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={AKKESHI_URL} {...ext}>厚岸町</a></td><td className={td}>夫婦ともに29歳以下は上限60万円、39歳以下は上限30万円（いずれも世帯所得500万円未満）、それ以外の新婚世帯は上限15万円</td><td className={td}>2026年1月1日〜2027年3月31日に婚姻届が受理／夫婦ともに町の住民基本台帳に記録／定住の意思。30万円・60万円は町が指定する講座等の受講等が必要</td><td className={td}>2026年4月1日〜2027年2月26日</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={HAMANAKA_URL} {...ext}>浜中町</a></td><td className={td}>夫婦ともに29歳以下は上限60万円、39歳以下は上限30万円</td><td className={td}>2026年1月1日〜2027年3月31日に婚姻届を提出・受理／夫婦ともに39歳以下／合計所得500万円未満／2年以上の居住の意思／講座の受講</td><td className={td}>2026年4月1日〜2027年3月31日</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHIRANUKA_URL} {...ext}>白糠町</a></td><td className={td}>1世帯あたり60万円</td><td className={td}>2026年1月1日〜2027年3月31日に婚姻届を提出・受理／夫婦ともに39歳以下／1年以上の定住の意思／講座の受講（動画の視聴）</td><td className={td}>2027年3月31日まで</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              3町の制度はいずれも町内に住む世帯が対象のため、釧路市に住み続ける場合は対象外です。釧路管内のほかの町村（釧路町・標茶町・弟子屈町・鶴居村）と釧路市は、令和8年度の道の一覧に掲載されていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_MUNI_URL} {...ext}>北海道「道内市町村の結婚支援に係る取組みについて」（2025年6月12日更新）</a>・<a href={PREF_KUSHIRO_PDF} {...ext}>同 釧路管内（PDF）</a>・<a href={PREF_SHINSEIKATSU_URL} {...ext}>「結婚･妊娠･共育ての相談機会提供･支援プログラム（旧結婚新生活支援事業）について」（2026年9月3日更新）</a>・<a href={AKKESHI_URL} {...ext}>厚岸町「新婚世帯の新生活を応援します！」</a>・<a href={AKKESHI_TAIKEN_PDF} {...ext}>同 令和8年度地域少子化対策重点推進交付金事業実施計画書（体験型婚活イベント事業）（PDF）</a>・<a href={HAMANAKA_URL} {...ext}>浜中町「結婚新生活支援事業」</a>・<a href={SHIRANUKA_URL} {...ext}>白糠町「白糠町結婚新生活支援事業」（2026年4月13日更新）</a>・<a href={KUSHIROCHO_URL} {...ext}>釧路町「結婚・離婚｜くらしのガイド」</a>・<a href={KUSHIRO_BUREAU_URL} {...ext}>釧路総合振興局</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">釧路市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、釧路市の婚姻件数・離婚件数・出生数と、北海道全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>釧路市 婚姻件数</th><th className={th}>釧路市 離婚件数</th><th className={th}>釧路市 出生数</th><th className={th}>北海道 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.kushiro}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth}人</td><td className={td}>{t.hokkaido.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              釧路市の婚姻件数は6年間で{first.kushiro - last.kushiro}件、約{kushiroDrop}%減少し、北海道全体の減少率（約{hokkaidoDrop}%）を上回っています（当サイト算出）。2023年の464件を底に、2024年は477件、2025年は513件と2年続けて増えましたが、2019年の水準には戻っていません。2025年の{last.kushiro}件は、1か月あたり約{(last.kushiro / 12).toFixed(0)}件に相当します。出生数は2019年の885人から2025年は559人に減っています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {kanai2025.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF]"><td className={td}>{a.area}</td><td className={td}>{a.marriage}件</td><td className={td}>{a.divorce}件</td></tr>
                  ))}
                  {compare2025.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF] bg-[#FAF7F2]/50"><td className={td}>{a.area}（参考）</td><td className={td}>{a.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{a.divorce.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の釧路管内8市町村の婚姻件数の合計は{kanaiSum}件で、そのうち釧路市が約{((last.kushiro / kanaiSum) * 100).toFixed(1)}%を占めます。釧路市の件数は北海道全体の約{((last.kushiro / last.hokkaido) * 100).toFixed(1)}%で、道内の市では札幌市・旭川市・函館市・帯広市・苫小牧市に次ぐ規模です（いずれも当サイト算出）。婚姻件数は夫の住所地で集計され、年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（01北海道）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月8日確認）。減少率・割合・合計・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">釧路市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>釧路市 男性</th><th className={th}>釧路市 女性</th><th className={th}>北海道 男性</th><th className={th}>北海道 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.kM}</td><td className={td}>{c.kF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。釧路市の女性の未婚率は、25〜44歳の各年代で北海道を下回っており、たとえば25〜29歳は58.1%（北海道60.8%・全国62.4%）、30〜34歳は34.6%（北海道36.8%・全国35.2%）です。男性はいずれの年代も北海道との差が2ポイント未満で、35〜39歳は34.4%（北海道35.2%・全国34.5%）でした。
            </p>
            <p>
              未婚者の人数で見ると、釧路市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。市内の未婚者だけでは男性の比率が高いため、男性は道のオンライン婚活や、オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口及び平均年齢（15歳以上）－全国，都道府県，市区町村（e-Stat）</a>（2026年12月8日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>北海道コンカツ情報コンシェル（個別オンライン相談会）</td><td className={td}>無料</td><td className={td}>紹介・マッチングは行わない（相談のみ）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>道主催のオンライン婚活イベント</td><td className={td}>無料（通信料は自己負担）</td><td className={td}>イベントでのマッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>冬の婚活 in 阿寒（女性のみ募集）</td><td className={td}>女性5,000円</td><td className={td}>交流会でのマッチング（相手は幕別町の農業者）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              釧路市から利用できる公的な支援は、相談とイベントが中心で、1対1でお相手を紹介する公的な窓口は、2026年12月8日時点で確認できませんでした。市が民間の結婚相談所の入会費用を助成する制度も確認できなかったため、民間を利用する場合の費用は全額自己負担となる前提で比較するのが目安です。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所が選択肢になります。
            </p>
            <p>
              当サイトのデータベースに登録している、所在地が釧路市の結婚相談所は、<a href={CHOPIN_URL} {...ext}>ショパン・マリアージュ</a>（釧路市浦見）の1件です。同店の公式サイトでは、全国結婚相談事業者連盟の正規加盟店と記載されています。当サイトでは個別ページを設けていないため、北海道内のほかの店舗とあわせて<Link href="/area/sapporo/" className="underline">札幌・北海道の結婚相談所</Link>の一覧に掲載しています。料金や活動方法は、同店に直接ご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用とイベントの参加費は、各公式サイトで2026年12月8日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kumagaya/" className={pill}>熊谷市の婚活支援</Link>
            <Link href="/knowledge/odawara/" className={pill}>小田原市の婚活支援</Link>
            <Link href="/knowledge/nagaoka/" className={pill}>長岡市の婚活支援</Link>
            <Link href="/knowledge/hokkaido/" className={pill}>北海道の婚活支援（道のセンター・さっぽろ結婚支援センター）</Link>
            <Link href="/area/sapporo/" className={pill}>札幌・北海道の結婚相談所</Link>
            <Link href="/knowledge/obihiro/" className={pill}>帯広市・十勝の婚活支援</Link>
            <Link href="/knowledge/kitami/" className={pill}>北見市の婚活支援</Link>
            <Link href="/knowledge/hakodate/" className={pill}>函館市の婚活支援</Link>
            <Link href="/knowledge/tomakomai/" className={pill}>苫小牧市の婚活支援</Link>
            <Link href="/knowledge/aomori/" className={pill}>青森県の婚活支援</Link>
            <Link href="/knowledge/dairi-konkatsu/" className={pill}>代理婚活（親の代理お見合い）</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の流れ</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

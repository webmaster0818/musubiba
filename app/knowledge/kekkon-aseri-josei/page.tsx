import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, oneYearTotal, yen } from "@/data/fees";

// 数値はすべて一次統計・公式公表値から転記・計算（2026-12-24 に当サイトが直接取得して確認）。作業ファイルは /tmp/kw1224e-mu/kekkon-aseri-josei/（census_all.py・vital.py・hope.py と各 CSV）。
// ■ 国勢調査（女性の年齢別未婚率）
// ・令和7年（2025年）国勢調査 人口等基本集計【不詳補完値】第4-3表「男女、年齢（5歳階級）、配偶関係、国籍総数か日本人別人口及び平均年齢（15歳以上）－全国、都道府県、市区町村」
//   e-Stat statInfId=000040506666（file-download?statInfId=000040506666&fileKind=0 で xlsx）。全国・都道府県／国籍総数／女 の「総数」「未婚」「配偶関係「不詳」」行。
//   未婚率＝未婚÷（総数−配偶関係「不詳」）×100（当サイト計算）。全国：20〜24歳 2,895,867÷(3,052,421−9)=94.9%、25〜29歳 2,186,896÷(3,172,677−6)=68.9%、
//   30〜34歳 1,303,738÷(3,110,265−9)=41.9%、35〜39歳 976,283÷(3,281,887−22)=29.7%、40〜44歳 852,612÷(3,686,076−24)=23.1%、45〜49歳 850,677÷(4,163,011−3)=20.4%、50〜54歳 908,663÷(4,852,546−7)=18.7%。
//   30〜34歳は /knowledge/30sai/（第4-1表の各歳を合算）の 41.9% と一致。
//   都道府県（30〜34歳）：最高 東京都 51.3%（未婚249,985人＝全国の未婚女性1,303,738人の19.2%）・京都府46.2%・大阪府44.6%、最低 滋賀県34.3%・山口県36.0%・香川県36.2%。
// ・令和2年（2020年）国勢調査 人口等基本集計【不詳補完値】第4-3表（同名）e-Stat statInfId=000040317857（xlsx）。同じ式で計算：
//   20〜24歳92.9%、25〜29歳65.7%、30〜34歳38.9%、35〜39歳26.4%、40〜44歳21.5%、45〜49歳19.3%。
// ・同じ世代の5年後も未婚の割合（当サイト計算）＝2025年の未婚率（5歳上の階級）÷2020年の未婚率。25〜29歳→30〜34歳 41.92÷65.74=63.8%、30〜34歳→35〜39歳 29.75÷38.86=76.5%、
//   35〜39歳→40〜44歳 23.13÷26.44=87.5%、40〜44歳→45〜49歳 20.43÷21.51=95.0%。死亡・国際移動・不詳補完の推計誤差を調整していない目安（cohort-female.csv）。
// ■ 人口動態統計（妻の初婚年齢）
// ・厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 第1表「婚姻件数，届出時の年齢（各歳）・夫－妻・初婚－再婚別」令和7年（2025年）
//   e-Stat statInfId=000040503822（fileKind=1 で CSV、cp932）。列：妻－初婚。総数413,780（各歳18〜79歳＋80歳以上76＋不詳1 の合計と一致を確認）。平均婚姻年齢（妻・初婚）29.6歳。
//   30歳以上149,924（36.2%）、35歳以上55,745（13.5%）、40歳以上21,630（5.2%）、45歳以上9,760（2.4%）。28歳以下 55.3%（27歳以下45.4%）、37歳以上9.2%。最も多い年齢は27歳（44,471件）。
//   30歳以上・35歳以上の件数は /knowledge/30sai/ と一致。
//   未婚女性100人あたりの年間初婚件数（当サイト計算）＝5歳階級の妻の初婚件数÷令和7年国勢調査の同階級の未婚女性数×100：
//   20〜24歳 59,885÷2,895,867=2.1、25〜29歳 200,520÷2,186,896=9.2、30〜34歳 94,179÷1,303,738=7.2、35〜39歳 34,115÷976,283=3.5、40〜44歳 11,870÷852,612=1.4、45〜49歳 4,682÷850,677=0.6（vital-wife-first-2025.csv）。
//   届出時の年齢と国勢調査の年齢（10月1日現在）、日本人の婚姻と国籍総数の違いを調整していない目安。
// ■ 出生動向基本調査
// ・国立社会保障・人口問題研究所「第17回出生動向基本調査（結婚と出産に関する全国調査）結果の概要」（2025年6月実施・2026年9月11日公表）
//   https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html 、結果の概要 PDF https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf
//   グラフデータ https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html の CSV（17GaiyoBaseData/JNFS17gaiyoFigure<番号>.csv、cp932）。女性の行を転記。
//   ・図表1-3（PDF p.27）結婚意思をもつ18〜34歳未婚者の考え方。女性「ある程度の年齢までには結婚するつもり」2010年58.4%・2015年59.3%・2021年46.8%・2025年48.9%（度数679）、
//     「理想的な相手が見つかるまでは結婚しなくてもかまわない」40.5%・39.2%・51.7%・49.9%（度数693）。度数の合計1,388は図表1-1の女性「いずれ結婚するつもり」1,388と一致。
//   ・図表1-1 18〜34歳 いずれ結婚するつもり 2021年84.3%→2025年77.8%。図表1-2 年齢別（25〜29歳 84.0→77.0、30〜34歳 77.5→70.0）。図表13-2 35〜49歳 56.3→45.3%。
//   ・図表1-9 結婚の障害「年齢上のこと」 2021年4.9%→2025年4.0%（18〜34歳の未婚女性全体1,783に対する割合）。
//   ・図表11-1「結婚しているまわりの友人をみると、幸せそうだと思う」あてはまる 2021年51.2%→2025年48.7%（未婚女性1,783）。
//   ・図表2-1・13-3 恋人または婚約者がいる 18〜34歳27.8%（2021年27.8%）、25〜29歳32.8%、30〜34歳20.7%、35〜39歳12.4%、40〜44歳12.9%、45〜49歳14.2%（2021年 19.5・18.5・17.1）。
//   ・図表7-4（PDF p.81）結婚持続期間15〜19年の夫婦の完結出生子ども数（妻の初婚年齢別・2025年）：25歳未満 0人2.5%・3人以上42.4%、25〜29歳 0人8.0%・3人以上19.5%、30歳以上 0人17.5%・1人29.6%・3人以上9.0%。
//     図表7-5 本文（PDF p.81）「初婚年齢 30 歳以上だと 47.4%」が結婚当時の予定子ども数を達成していない。
// ・第16回出生動向基本調査（2021年）独身者調査 表3-1-2「男女・年齢（各歳）別、希望する結婚年齢（各歳）別、希望する結婚相手の年齢（各歳）別、未婚者数」（いずれ結婚するつもりと回答した18歳以上50歳未満の未婚者）
//   e-Stat statInfId=000040094921（fileKind=1 で CSV）。女性・希望する結婚年齢が「不詳」の方を除いて当サイトが集計（hope-female-2021.csv）。年齢は調査時の年齢。
//   希望する結婚年齢の中央値：25〜29歳30歳（有効408）、30〜34歳34歳（有効228）、35〜39歳38歳（有効146）。
//   希望年齢−現在の年齢が0〜2年の割合：25〜29歳47.1%、30〜34歳55.7%、35〜39歳68.5%。検算：18〜34歳の度数合計1,731（不詳を含む）は図表1-1の2021年女性「いずれ結婚するつもり」1,731と一致。
// ■ IBJ（結婚相談所の会員データ）
// ・IBJ「成婚白書 2024年度版」https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf
//   p.13「言葉の補足」成婚率＝成婚者÷（成婚者＋退会者）。p.19 図2_7「年齢層ごとの成婚率」女性：〜29歳36.4%、30〜34歳35.8%、35〜39歳30.3%、40〜44歳22.5%、45歳〜15.7%（画像の棒グラフのラベルを目視で転記）。
// ・IBJ結婚みらい研究所「データが導く『結婚できる人』の平均像と、加速する20代婚活のリアル」（2026.04.09）https://www.ibjapan.jp/mirai-lab/seikon-hakusho/286/
//   成婚年齢のピーク（最頻値）女性30歳・男性34歳付近。
// ■ 結婚相談所の費用
// ・当サイト data/fees.ts から oneYearTotal()（初期費用＋月会費×12＋成婚料）で計算。値は本ページで動的に算出。
//   スマリッジ（smartread）は2026-12-24時点でも公式サイト https://s-marriage.jp/ に「緊急システムメンテナンスのため、スマリッジをご利用いただけません」の表示があるため除外。
//   2026-12-24 時点の data/fees.ts では 21社・最小177,400円（セブン結婚相談所）・最大807,400円（IBJメンバーズ）・中央値422,400円。
// ■ 確認できなかったこと
// ・「結婚に焦りを感じている女性」の割合そのものを調べた公的統計。
// ・第17回（2025年）の希望する結婚年齢の集計表（e-Stat 掲載は第16回まで）。図表1-3 の年齢別の値（概要・グラフデータは18〜34歳の一括値のみ）。
// ・IBJ 成婚白書の女性の年齢別成婚率の2025年値（2025年度版の PDF は2026-12-24時点で確認できず。/2026/04/2025IBJseikon_hakusyo.pdf は404）。

const CHECKED = "2026年12月24日";
const JNFS17_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const JNFS17_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const JNFS17_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const JNFS16_HOPE_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040094921";
const ESTAT_R7_43_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506666";
const ESTAT_R2_43_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040317857";
const ESTAT_2025_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040503822";
const HAKUSHO24_URL = "https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf";
const MIRAI_286_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/286/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const lnk = "text-[#A08447] underline";

// 国勢調査 不詳補完値 第4-3表（全国・国籍総数・女）。未婚率＝未婚÷（総数−配偶関係「不詳」）
type MikonRow = { age: string; t25: number; u25: number; f25: number; t20: number; u20: number; f20: number };
const mikonRows: MikonRow[] = [
  { age: "20〜24歳", t25: 3052421, u25: 2895867, f25: 9, t20: 3089507, u20: 2870038, f20: 18 },
  { age: "25〜29歳", t25: 3172677, u25: 2186896, f25: 6, t20: 3108229, u20: 2043356, f20: 5 },
  { age: "30〜34歳", t25: 3110265, u25: 1303738, f25: 9, t20: 3294332, u20: 1280273, f20: 6 },
  { age: "35〜39歳", t25: 3281887, u25: 976283, f25: 22, t20: 3701525, u20: 978672, f20: 15 },
  { age: "40〜44歳", t25: 3686076, u25: 852612, f25: 24, t20: 4184127, u20: 900087, f20: 17 },
  { age: "45〜49歳", t25: 4163011, u25: 850677, f25: 3, t20: 4879925, u20: 939973, f20: 10 },
  { age: "50〜54歳", t25: 4852546, u25: 908663, f25: 7, t20: 4348366, u20: 719245, f20: 6 },
];
const r25 = (r: MikonRow) => (r.u25 / (r.t25 - r.f25)) * 100;
const r20 = (r: MikonRow) => (r.u20 / (r.t20 - r.f20)) * 100;

// 人口動態統計 2025年 婚姻 第1表（妻－初婚）の5歳階級（各歳を合算）
const firstByAge = [
  { age: "20〜24歳", first: 59885 },
  { age: "25〜29歳", first: 200520 },
  { age: "30〜34歳", first: 94179 },
  { age: "35〜39歳", first: 34115 },
  { age: "40〜44歳", first: 11870 },
  { age: "45〜49歳", first: 4682 },
];
const WIFE_FIRST_2025 = 413780;
const WIFE_30PLUS = 149924;
const WIFE_35PLUS = 55745;
const WIFE_40PLUS = 21630;
const WIFE_UPTO28 = 228779; // 18〜28歳の合計（55.3%）

// 都道府県別 30〜34歳女性の未婚率（令和7年 第4-3表から当サイト計算・上位5と下位5）
const prefHigh = [
  { p: "東京都", v: "51.3" }, { p: "京都府", v: "46.2" }, { p: "大阪府", v: "44.6" }, { p: "宮城県", v: "42.9" }, { p: "北海道", v: "42.7" },
];
const prefLow = [
  { p: "滋賀県", v: "34.3" }, { p: "山口県", v: "36.0" }, { p: "香川県", v: "36.2" }, { p: "福井県", v: "36.2" }, { p: "愛知県", v: "36.3" },
];

// 第16回出生動向基本調査 表3-1-2（女性・希望年齢不詳を除く。当サイト集計）
const hope = [
  { age: "25〜29歳", n: 408, med: 30, gap: 3, within2: "47.1" },
  { age: "30〜34歳", n: 228, med: 34, gap: 2, within2: "55.7" },
  { age: "35〜39歳", n: 146, med: 38, gap: 1, within2: "68.5" },
];

// 出生動向基本調査 図表1-3（結婚意思をもつ18〜34歳の未婚女性・%）
const timing = [
  { y: "2010年", age: "58.4", ideal: "40.5" },
  { y: "2015年", age: "59.3", ideal: "39.2" },
  { y: "2021年", age: "46.8", ideal: "51.7" },
  { y: "2025年", age: "48.9", ideal: "49.9" },
];

// 出生動向基本調査 図表1-2・13-2・2-1・13-3（未婚女性・%）
const status = [
  { age: "25〜29歳", will21: "84.0", will25: "77.0", lover25: "32.8" },
  { age: "30〜34歳", will21: "77.5", will25: "70.0", lover25: "20.7" },
  { age: "35〜39歳", will21: "—", will25: "—", lover25: "12.4" },
  { age: "40〜44歳", will21: "—", will25: "—", lover25: "12.9" },
  { age: "35〜49歳（総数）", will21: "56.3", will25: "45.3", lover25: "13.1" },
];

// IBJ 成婚白書 2024年度版 図2_7（女性）
const ibjRate = [
  { age: "29歳以下", v: "36.4" }, { age: "30〜34歳", v: "35.8" }, { age: "35〜39歳", v: "30.3" }, { age: "40〜44歳", v: "22.5" }, { age: "45歳以上", v: "15.7" },
];

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);

// スマリッジは2026-12-24時点で公式サイトにサービス停止の表示があるため除外
const totals = FEES.filter((f) => f.slug !== "smartread")
  .map((f) => oneYearTotal(f.slug))
  .filter((n): n is number => n !== null)
  .sort((a, b) => a - b);
const median = (xs: number[]) => (xs.length % 2 ? xs[(xs.length - 1) / 2] : (xs[xs.length / 2 - 1] + xs[xs.length / 2]) / 2);

const m3034 = mikonRows[2];
const m3539 = mikonRows[3];

const TITLE = "結婚に焦りを感じる女性へ｜30代前半の未婚は41.9%、初婚の妻の36.2%は30歳以上【2025年統計】";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "令和7年国勢調査では30〜34歳女性の41.9%が未婚で、2025年に初婚した妻の36.2%は30歳以上でした。年齢別の未婚率、5年後も未婚の割合、希望する結婚年齢、結婚相談所の年齢別成婚率を公的統計と公表資料で整理しています。",
  alternates: { canonical: "/knowledge/kekkon-aseri-josei/" },
};

const faqs = [
  {
    q: "結婚に焦りを感じている女性はどのくらいいますか？",
    a: "「結婚に焦りを感じている」女性の割合そのものを調べた公的統計は、当サイトでは確認できませんでした。関連する値として、第17回出生動向基本調査（2025年）では、結婚の意思がある18〜34歳の未婚女性の48.9%が「ある程度の年齢までには結婚するつもり」と回答し、49.9%が「理想的な相手が見つかるまでは結婚しなくてもかまわない」と回答しています。",
  },
  {
    q: "30代で未婚の女性は少数派ですか？",
    a: "令和7年（2025年）国勢調査では、30〜34歳の女性の41.9%、35〜39歳の女性の29.7%が未婚でした（配偶関係の不詳を除いて当サイトが計算）。30代前半では女性の約5人に2人が未婚です。2020年の同じ年齢層（38.9%・26.4%）より高くなっています。",
  },
  {
    q: "初婚の女性は何歳で結婚していますか？",
    a: "2025年の人口動態統計では、初婚の妻413,780人の平均婚姻年齢（届出時）は29.6歳で、最も多い年齢は27歳でした。28歳以下が55.3%、30歳以上が36.2%、35歳以上が13.5%、40歳以上が5.2%です（割合は当サイトが計算）。",
  },
  {
    q: "30代前半で未婚の女性は、5年後にどのくらい結婚していますか？",
    a: "2020年国勢調査の30〜34歳女性の未婚率38.9%に対し、5年後の2025年に35〜39歳となった同じ世代の未婚率は29.7%でした。2020年に未婚だった人のうち5年後も未婚の割合は約76.5%（当サイト計算）で、約4分の1が5年の間に結婚したことになります。死亡や国際移動などを調整していない目安です。",
  },
  {
    q: "結婚相談所の成婚率は女性の年齢で変わりますか？",
    a: "IBJの「成婚白書 2024年度版」では、成婚者÷（成婚者＋退会者）で算出した女性の成婚率は、29歳以下36.4%、30〜34歳35.8%、35〜39歳30.3%、40〜44歳22.5%、45歳以上15.7%でした。30代前半までは大きな差がなく、35歳以上で低くなっています。相談所ごとに成婚率の定義は異なるため、他社の数値とはそのまま比較できません。",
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
  headline: TITLE,
  description:
    "令和7年国勢調査の女性の年齢別未婚率と5年後の変化、2025年人口動態統計の妻の初婚年齢の分布、出生動向基本調査の結婚の時期の考え方と希望する結婚年齢、IBJの女性の年齢別成婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kekkon-aseri-josei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚に焦りを感じる女性の統計", item: "https://mu-su-bi-ba.com/knowledge/kekkon-aseri-josei/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 min-w-[7rem]";
const src = "text-xs text-[#2C2C2C]/55";

export default function KnowledgeKekkonAseriJosei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚に焦りを感じる女性の統計" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（数値は同日に e-Stat（総務省統計局・厚生労働省・国立社会保障・人口問題研究所）と IBJ の公表資料で確認。割合・比率の一部は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />30代前半の女性の約5人に2人は未婚で、初婚の妻の3分の1以上は30歳以上です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和7年（2025年）国勢調査では、女性の未婚率は25〜29歳{r25(mikonRows[1]).toFixed(1)}%、<strong>30〜34歳{r25(m3034).toFixed(1)}%</strong>、35〜39歳{r25(m3539).toFixed(1)}%でした。いずれも2020年より上昇しています（当サイト計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年に初婚した妻{fmt(WIFE_FIRST_2025)}人のうち、<strong>{pct(WIFE_30PLUS, WIFE_FIRST_2025)}%が30歳以上</strong>、{pct(WIFE_35PLUS, WIFE_FIRST_2025)}%が35歳以上でした。平均婚姻年齢（届出時）は29.6歳です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2020年に30〜34歳で未婚だった女性の世代は、5年後も約<strong>76.5%</strong>が未婚でした（国勢調査の未婚率から当サイトが計算した目安）。35〜39歳の世代では87.5%で、年齢が上がるほど5年間で結婚する人の比率は下がります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚の意思がある18〜34歳の未婚女性のうち、「ある程度の年齢までには結婚するつもり」は<strong>48.9%</strong>、「理想的な相手が見つかるまでは結婚しなくてもかまわない」は49.9%で、ほぼ半々です（2025年）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの女性会員の成婚率は、29歳以下36.4%・30〜34歳35.8%に対し、35〜39歳30.3%、40〜44歳22.5%でした（成婚白書 2024年度版）。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/60 mt-4 leading-relaxed">「結婚に焦りを感じている」女性の割合を直接調べた公的統計は、当サイトでは確認できませんでした。本ページでは、年齢別の未婚率・初婚年齢の分布・結婚の時期に関する意識・結婚相談所の年齢別成婚率から現状を示しています。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢別の女性の未婚率（2020年と2025年の国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和7年（2025年）と令和2年（2020年）の国勢調査（不詳補完値）から、女性の未婚率を5歳ごとに当サイトで計算しました。未婚率は、未婚の人数を、配偶関係が判明している人数（総数から配偶関係「不詳」を除いた人数）で割った値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢（女性）</th><th className={th}>未婚率 2020年</th><th className={th}>未婚率 2025年</th><th className={th}>未婚女性の人数 2025年</th></tr></thead>
                <tbody>
                  {mikonRows.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.age}</td><td className={td}>{r20(r).toFixed(1)}%</td><td className={`${td} font-medium`}>{r25(r).toFixed(1)}%</td><td className={td}>{fmt(r.u25)}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の30〜34歳の女性では{r25(m3034).toFixed(1)}%、約5人に2人が未婚です。35〜39歳でも{r25(m3539).toFixed(1)}%、40〜44歳で{r25(mikonRows[4]).toFixed(1)}%が未婚で、25〜39歳の各年齢層は2020年より3ポイント余り高くなりました。30〜34歳の未婚女性は全国に{fmt(m3034.u25)}人います。30歳単独の値や男性との比較は<Link href="/knowledge/30sai/" className={lnk}>30歳で結婚できないと感じたら</Link>、同じ年齢層の未婚男性の人数は<Link href="/knowledge/mikon-danjohi/" className={lnk}>未婚者の男女比</Link>のページで紹介しています。
            </p>
            <p className={src}>出典：総務省統計局「令和7年国勢調査 人口等基本集計【不詳補完値】」<a href={ESTAT_R7_43_URL} {...ext}>第4-3表</a>、「令和2年国勢調査 人口等基本集計【不詳補完値】」<a href={ESTAT_R2_43_URL} {...ext}>第4-3表</a>（全国・国籍総数・女）。{CHECKED}確認。未婚率は未婚÷（総数−配偶関係「不詳」）で当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">同じ世代の女性は5年でどのくらい結婚しているか</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              2020年の国勢調査で各年齢層だった女性は、2025年には5歳上の年齢層になります。2025年の未婚率を2020年の未婚率で割ると、2020年時点で未婚だった人のうち5年後も未婚の割合の目安になります（当サイト計算）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>2020年の年齢 → 2025年の年齢</th><th className={th}>未婚率 2020年</th><th className={th}>未婚率 2025年</th><th className={th}>5年後も未婚の割合（目安）</th></tr></thead>
                <tbody>
                  {mikonRows.slice(1, 5).map((r, i) => {
                    const next = mikonRows[i + 2];
                    return (
                      <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.age} → {next.age}</td><td className={td}>{r20(r).toFixed(1)}%</td><td className={td}>{r25(next).toFixed(1)}%</td><td className={`${td} font-medium`}>{((r25(next) / r20(r)) * 100).toFixed(1)}%</td></tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p>
              2020年に25〜29歳で未婚だった世代では、5年後も未婚の割合は約64%で、およそ3人に1人がこの5年の間に結婚しています。30〜34歳の世代では約77%（約4人に1人が結婚）、35〜39歳の世代では約88%（約8人に1人が結婚）でした。30代前半で未婚であることは少数ではありませんが、年齢が上がるほど同じ5年間で結婚する人の比率は下がっています。
            </p>
            <p>
              この値は、死亡・国際移動・調査ごとの不詳補完の推計の違いを調整していない目安で、離婚した人が再び未婚に戻ることはないため、結婚した人の比率をおおむね示しています。個人が何年以内に結婚できるかを示すものではありません。
            </p>
            <p className={src}>出典：総務省統計局「令和7年国勢調査」<a href={ESTAT_R7_43_URL} {...ext}>第4-3表</a>・「令和2年国勢調査」<a href={ESTAT_R2_43_URL} {...ext}>第4-3表</a>（不詳補完値・全国・女）から当サイトが計算。{CHECKED}確認。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">2025年に初婚した女性の年齢</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              2025年の人口動態統計で初婚した妻は{fmt(WIFE_FIRST_2025)}人で、届出時の平均婚姻年齢は29.6歳でした。最も多い年齢は27歳（44,471人）で、28歳以下が{pct(WIFE_UPTO28, WIFE_FIRST_2025)}%を占めます。一方、30歳以上は{fmt(WIFE_30PLUS)}人（{pct(WIFE_30PLUS, WIFE_FIRST_2025)}%）、35歳以上は{fmt(WIFE_35PLUS)}人（{pct(WIFE_35PLUS, WIFE_FIRST_2025)}%）、40歳以上は{fmt(WIFE_40PLUS)}人（{pct(WIFE_40PLUS, WIFE_FIRST_2025)}%）でした。
            </p>
            <p>同じ年齢層の未婚女性100人あたりで、1年間に何件の初婚があったかを当サイトで計算すると次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢（女性）</th><th className={th}>妻の初婚件数（2025年）</th><th className={th}>未婚女性の人数（2025年）</th><th className={th}>未婚女性100人あたりの初婚件数</th></tr></thead>
                <tbody>
                  {firstByAge.map((f, i) => {
                    const m = mikonRows[i];
                    return (
                      <tr key={f.age} className="border-t border-[#E5DCCF]"><td className={tdName}>{f.age}</td><td className={td}>{fmt(f.first)}件</td><td className={td}>{fmt(m.u25)}人</td><td className={`${td} font-medium`}>{((f.first / m.u25) * 100).toFixed(1)}件（約{Math.round(m.u25 / f.first)}人に1人）</td></tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p>
              未婚女性100人あたりの初婚件数は25〜29歳の9.2件が最も多く、30〜34歳で7.2件、35〜39歳で3.5件、40〜44歳で1.4件です。30〜34歳でも1年に約14人に1人が初婚している計算ですが、35〜39歳では約29人に1人と、比率が半分以下になります。届出時の年齢（暦年）と国勢調査の年齢（10月1日現在）、日本人の婚姻と国籍総数の人口という対象の違いを調整していない目安です。平均初婚年齢の推移は<Link href="/knowledge/tekireiki/" className={lnk}>結婚適齢期と平均初婚年齢</Link>、20代の値は<Link href="/knowledge/20s/" className={lnk}>20代女性の婚活</Link>、40代の値は<Link href="/knowledge/40s/" className={lnk}>40代の婚活の現状</Link>でも紹介しています。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 第1表（<a href={ESTAT_2025_URL} {...ext}>令和7年</a>、妻－初婚・届出時の年齢）、総務省統計局「令和7年国勢調査」<a href={ESTAT_R7_43_URL} {...ext}>第4-3表</a>。{CHECKED}確認。5歳ごとの件数と割合は各歳の値から当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">「ある程度の年齢までに」と考える女性と、希望する結婚年齢</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              第17回出生動向基本調査（2025年）では、結婚の意思がある18〜34歳の未婚者に、結婚の時期について「ある程度の年齢までには結婚するつもり」か「理想的な相手が見つかるまでは結婚しなくてもかまわない」かをたずねています。女性の回答の推移は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>調査年（18〜34歳の未婚女性）</th><th className={th}>ある程度の年齢までには結婚するつもり</th><th className={th}>理想的な相手が見つかるまでは結婚しなくてもかまわない</th></tr></thead>
                <tbody>
                  {timing.map((r) => (
                    <tr key={r.y} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.y}</td><td className={`${td} font-medium`}>{r.age}%</td><td className={td}>{r.ideal}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2010年・2015年は「ある程度の年齢までには」が約6割でしたが、2021年に46.8%へ下がり、2025年は48.9%でした。結婚の意思がある未婚女性のおよそ半数は、結婚する年齢に一定の目安を持っています。一方で、一年以内に結婚するとした場合の障害として「年齢上のこと」を挙げた未婚女性は4.0%（前回4.9%）にとどまり、障害として多いのは「結婚資金」（31.4%）でした。
            </p>
            <p>
              また、「結婚しているまわりの友人をみると、幸せそうだと思う」に「あてはまる」と回答した未婚女性は48.7%（前回51.2%）でした。同研究所は、周囲の結婚を肯定的にとらえている未婚者ほど結婚意欲が高い傾向があると説明しています。
            </p>
            <p>
              希望する結婚年齢は、第16回調査（2021年）の集計表で年齢別に確認できます。結婚の意思がある未婚女性の希望する結婚年齢を、当サイトが調査時の年齢別に集計しました（希望年齢が不詳の方を除く）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>調査時の年齢（未婚女性）</th><th className={th}>集計した人数</th><th className={th}>希望する結婚年齢（中央値）</th><th className={th}>希望までの年数（中央値）</th><th className={th}>希望まで2年以内の人の割合</th></tr></thead>
                <tbody>
                  {hope.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.age}</td><td className={td}>{r.n}人</td><td className={`${td} font-medium`}>{r.med}歳</td><td className={td}>{r.gap}年</td><td className={td}>{r.within2}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              30〜34歳の未婚女性が希望する結婚年齢の中央値は34歳で、55.7%は希望する年齢まで2年以内でした。35〜39歳では中央値38歳、68.5%が2年以内です。年齢が上がるほど、希望する結婚年齢までの残りの年数が短い人の割合が高くなります。希望する年齢差や独身でいる理由は<Link href="/knowledge/konkatsu-umakuikanai-josei/" className={lnk}>婚活がうまくいかない女性へ</Link>のページで整理しています。
            </p>
            <p className={src}>出典：<a href={JNFS17_URL} {...ext}>国立社会保障・人口問題研究所「第17回出生動向基本調査 結果の概要」</a>（2026年9月11日公表）、<a href={JNFS17_PDF_URL} {...ext}>結果の概要（PDF）</a> p.27、<a href={JNFS17_DATA_URL} {...ext}>掲載グラフのデータ</a>（図表1-3・1-9・11-1。女性の値）、第16回出生動向基本調査 <a href={JNFS16_HOPE_URL} {...ext}>独身者調査 表3-1-2（e-Stat）</a>。{CHECKED}確認。希望する結婚年齢は2021年の調査で、2025年調査の同じ集計表は確認できませんでした。希望年齢が調査時の年齢を下回る回答（30〜34歳で19人など）も含めて集計しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">未婚女性の結婚の意思と交際の状況（年齢別）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢（未婚女性）</th><th className={th}>いずれ結婚するつもり 2021年</th><th className={th}>同 2025年</th><th className={th}>恋人・婚約者がいる 2025年</th></tr></thead>
                <tbody>
                  {status.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.age}</td><td className={td}>{r.will21 === "—" ? "—" : `${r.will21}%`}</td><td className={`${td} font-medium`}>{r.will25 === "—" ? "—" : `${r.will25}%`}</td><td className={td}>{r.lover25}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              30〜34歳の未婚女性の70.0%が「いずれ結婚するつもり」と回答しており（前回77.5%）、恋人または婚約者がいるのは20.7%でした。35〜39歳では恋人または婚約者がいる人は12.4%で、前回の19.5%から下がっています。30代の未婚女性の多くは結婚の意思がある一方、交際相手がいない状態にあります。交際相手と知り合ったきっかけや出会いの場ごとの費用は<Link href="/knowledge/30s-deai/" className={lnk}>30代の出会いの場の比較</Link>のページで紹介しています。
            </p>
            <p className={src}>出典：<a href={JNFS17_DATA_URL} {...ext}>第17回出生動向基本調査 結果の概要 掲載グラフのデータ</a>（図表1-2・2-1・13-2・13-3。女性の値）。{CHECKED}確認。35〜39歳・40〜44歳の結婚の意思は、公表資料では35〜49歳の一括値のみのため「—」としています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">妻の初婚年齢と夫婦の子ども数</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚の時期を考える理由として、子どもを持つことを挙げる方もいます。出生動向基本調査の夫婦調査では、結婚から15〜19年が経過した夫婦の子ども数（完結出生子ども数）を、妻の初婚年齢別に公表しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>妻の初婚年齢</th><th className={th}>子ども0人</th><th className={th}>1人</th><th className={th}>2人</th><th className={th}>3人以上</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>25歳未満</td><td className={td}>2.5%</td><td className={td}>15.2%</td><td className={td}>38.6%</td><td className={td}>42.4%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>25〜29歳</td><td className={td}>8.0%</td><td className={td}>17.3%</td><td className={td}>54.7%</td><td className={td}>19.5%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>30歳以上</td><td className={td}>17.5%</td><td className={td}>29.6%</td><td className={td}>43.9%</td><td className={td}>9.0%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              妻の初婚年齢が30歳以上の夫婦では、子どもが2人の割合が43.9%で最も多く、0人は17.5%でした。同研究所は、結婚当時に予定していた子ども数を達成していない夫婦の割合が、妻の初婚年齢30歳未満では約4分の1、30歳以上では47.4%であったと公表しています。対象は2006〜2010年ごろに結婚した夫婦で、現在の30代の方の結婚にそのまま当てはまるものではありません。妊娠・出産に関する個別の判断は、医療機関にご相談ください。
            </p>
            <p className={src}>出典：<a href={JNFS17_PDF_URL} {...ext}>第17回出生動向基本調査 結果の概要（PDF）</a> p.81、<a href={JNFS17_DATA_URL} {...ext}>掲載グラフのデータ</a>（図表7-4、2025年調査の結婚持続期間15〜19年の夫婦）。{CHECKED}確認。不詳を除く表示のため、合計が100%にならない行があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所の女性会員の年齢別成婚率（IBJ）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJは「成婚白書 2024年度版」で、2024年の会員データから年齢層ごとの成婚率を公表しています。成婚率は、成婚退会した人÷（成婚退会した人＋成婚せずに退会した人）で算出されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢層（IBJの女性会員）</th><th className={th}>成婚率（2024年）</th></tr></thead>
                <tbody>
                  {ibjRate.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.age}</td><td className={`${td} font-medium`}>{r.v}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              29歳以下（36.4%）と30〜34歳（35.8%）の差は0.6ポイントで、35〜39歳は30.3%、40〜44歳は22.5%でした。結婚相談所の女性会員では、30代前半までは成婚率に大きな差がなく、35歳以降に低くなっています。IBJ結婚みらい研究所は、IBJで成婚した女性の年齢の最頻値（ピーク）を30歳と公表しており、全国の初婚の妻で最も多い27歳より3歳高くなっています。
            </p>
            <p>
              この成婚率は退会した人を分母にした値で、在籍中の会員は含まれていません。相談所ごとに成婚率の定義と分母が異なるため、他社の数値とはそのまま比較できません。見方は<Link href="/knowledge/seikon-ritsu/" className={lnk}>成婚率の見方</Link>で解説しています。
            </p>
            <p className={src}>出典：<a href={HAKUSHO24_URL} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a> p.13「言葉の補足」・p.19 図2_7（棒グラフの数値ラベルを当サイトが転記）、<a href={MIRAI_286_URL} {...ext}>IBJ結婚みらい研究所「データが導く『結婚できる人』の平均像と、加速する20代婚活のリアル」</a>（2026年4月9日）。{CHECKED}確認。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">都道府県による30代前半の女性の未婚率の違い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              30〜34歳の女性の未婚率を都道府県別に当サイトで計算すると、最も高い東京都（51.3%）と最も低い滋賀県（34.3%）で17ポイントの差がありました。住んでいる地域や周囲の環境によって、同年代で未婚の人の割合は大きく異なります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>未婚率が高い5都道府県</th><th className={th}>30〜34歳女性の未婚率</th><th className={th}>未婚率が低い5県</th><th className={th}>30〜34歳女性の未婚率</th></tr></thead>
                <tbody>
                  {prefHigh.map((h, i) => (
                    <tr key={h.p} className="border-t border-[#E5DCCF]"><td className={tdName}>{h.p}</td><td className={td}>{h.v}%</td><td className={tdName}>{prefLow[i].p}</td><td className={td}>{prefLow[i].v}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              東京都の30〜34歳の未婚女性は249,985人で、全国の同年齢の未婚女性の19.2%にあたります。35〜39歳でも東京都が37.6%で最も高く、滋賀県が23.6%で最も低い結果でした。
            </p>
            <p className={src}>出典：総務省統計局「令和7年国勢調査 人口等基本集計【不詳補完値】」<a href={ESTAT_R7_43_URL} {...ext}>第4-3表</a>（都道府県・国籍総数・女）から当サイトが計算。{CHECKED}確認。福井県（36.24%）と香川県（36.21%）は小数第2位で順位を付けています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚に向けて行動する場合の選択肢と費用</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>統計では、30代の未婚女性の多くが結婚の意思を持ちながら交際相手がいない状態にあり、年齢が上がるほど1年間に初婚する人の比率は下がります。結婚の時期に目安を持っている場合は、出会いの方法と費用を比べたうえで、活動の期間を決めて始めることが一つの方法です。</p>
            <ul className="space-y-2.5">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>結婚相談所</strong>：当サイトが公式サイトで料金を確認している相談所のうち、初期費用・月会費・成婚料をすべて公表している{totals.length}社で、1年で成婚退会した場合の総額（初期費用＋月会費×12か月＋成婚料）は{yen(totals[0])}〜{yen(totals[totals.length - 1])}、中央値は{yen(median(totals))}でした（当サイトの料金データから算出。集計時点でサービスを停止していたスマリッジは除いています）。各社の内訳は<Link href="/knowledge/cost/" className={lnk}>結婚相談所の料金比較</Link>、オンライン型は<Link href="/compare/online/" className={lnk}>オンライン結婚相談所の比較</Link>をご覧ください。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>自治体の結婚支援センター</strong>：都道府県などが運営するセンターは、登録料が結婚相談所より低く設定されています。導入状況と登録料、システム停止中のセンターは<Link href="/knowledge/ai-konkatsu-jichitai/" className={lnk}>自治体のAI婚活</Link>のページで整理しています。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>マッチングアプリ・婚活パーティー</strong>：1年あたりの費用と、交際相手と知り合ったきっかけの割合は<Link href="/knowledge/30s-deai/" className={lnk}>30代の出会いの場の比較</Link>で比較しています。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>入会できる年齢</strong>：結婚相談所によって入会できる年齢の範囲が異なります。各社の条件は<Link href="/knowledge/nyukai-nenrei/" className={lnk}>結婚相談所に入会できる年齢</Link>でご確認ください。</span></li>
            </ul>
            <p>
              結婚相談所を検討する場合は、無料相談で、在籍期間の目安、お見合いの申込みができる件数、途中で退会した場合の返金条件を確認しておくと、活動の期間と費用を見通しやすくなります。入会から成婚までの流れは<Link href="/knowledge/flow/" className={lnk}>入会から成婚までの流れ</Link>、結婚までの交際期間の統計は<Link href="/knowledge/kousai-kikan/" className={lnk}>結婚までの交際期間</Link>で紹介しています。
            </p>
            <p className={src}>※料金や条件は変わることがあるため、ご利用前に各社・各自治体の公式サイトにて最新情報をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">確認できなかった情報</h2>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed list-disc pl-5">
            <li>「結婚に焦りを感じている」女性の割合そのものを調べた公的統計</li>
            <li>第17回出生動向基本調査（2025年）の希望する結婚年齢の集計表（e-Stat で確認できたのは第16回まで）</li>
            <li>「ある程度の年齢までには結婚するつもり」の割合の年齢別の値（公表資料は18〜34歳の一括値のみ）</li>
            <li>IBJの女性の年齢別成婚率の2025年の値（{CHECKED}時点で、成婚白書の2025年度版は確認できませんでした）</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/30sai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30歳で結婚できないと感じたら</Link>
            <Link href="/knowledge/konkatsu-umakuikanai-josei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婚活がうまくいかない女性へ</Link>
            <Link href="/knowledge/futsuu-josei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婚活での「普通の女性」の統計</Link>
            <Link href="/knowledge/kekkon-fuan-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚できる気がしない男性へ</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/20s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">20代女性の婚活</Link>
            <Link href="/knowledge/40s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">40代の婚活の現状</Link>
            <Link href="/knowledge/mikon-danjohi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">未婚者の男女比</Link>
            <Link href="/knowledge/30s-deai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30代の出会いの場の比較</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金比較</Link>
            <Link href="/knowledge/seikon-ritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">成婚率の見方</Link>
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

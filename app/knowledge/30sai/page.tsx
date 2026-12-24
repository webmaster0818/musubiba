import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, oneYearTotal, yen } from "@/data/fees";

// 数値はすべて一次統計・公式公表値から転記・計算（2026-12-14 確認）。
// ■ 国勢調査（各歳別の配偶関係）
// ・令和7年（2025年）国勢調査 人口等基本集計【不詳補完値】第4-1表「男女、年齢（各歳）、配偶関係、国籍総数か日本人別人口及び平均年齢（15歳以上）」
//   e-Stat statInfId=000040506664（file-download?statInfId=000040506664&fileKind=0 で xlsx）。全国・国籍総数・男/女の行、年齢 25〜40歳の各歳列。
//   取得列：総数・未婚・有配偶・死別・離別・配偶関係「不詳」。不詳補完後も「不詳」が各歳0〜4人残るため、
//   未婚率＝未婚÷（総数−配偶関係「不詳」）×100 を当サイトで計算（例：男性30歳 403,064÷(665,542−2)=60.56%、女性30歳 310,796÷(633,325−2)=49.07%）。
//   30〜34歳は各歳を合算して同じ式で計算（男性 1,761,319÷(3,273,933−11)=53.8%、女性 1,303,738÷(3,110,265−9)=41.9%）。
// ・同 第4-2表「男女、年齢（各歳）、配偶関係、国籍総数か日本人別人口構成比［配偶関係別］（15歳以上）」（配偶関係「不詳」を除いて算出された構成比）
//   e-Stat statInfId=000040506665。上の計算値と小数第1位まで一致することを確認。
// ・令和2年（2020年）国勢調査 人口等基本集計【不詳補完値】第4-2表（同名）e-Stat statInfId=000040317856。全国・国籍総数・男/女の「未婚」行、25〜40歳の各歳列をそのまま転記。
// ・参考（本文の注記のみ）：令和2年国勢調査 人口等基本集計【原数値】第4-1表 e-Stat statInfId=000032142474。
//   未婚÷（総数−不詳）で計算すると 30歳は男性 316,304÷(627,959−55,409)=55.2%、女性 245,306÷(606,266−33,208)=42.8%。
//   当サイトの /knowledge/tekireiki/・/knowledge/mikon-danjohi/・/knowledge/20s/・/knowledge/40s/ は不詳補完値を使っているため、本ページも不詳補完値を主に掲載した。
// ・同じ世代の5年後（当サイト計算）：2025年の35歳の未婚率÷2020年の30歳の未婚率（いずれも不詳補完値の第4-2表）。
//   男性 45.60762÷59.87847=76.2%、女性 33.5709÷46.68495=71.9%。25歳→30歳は 男性 60.56195÷87.17101=69.5%、女性 49.07385÷79.73624=61.5%。
//   死亡・国際移動・推計方法の違いを考慮していない目安。
// ■ 人口動態統計（各歳別の初婚件数）
// ・厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 第1表「婚姻件数，届出時の年齢（各歳）・夫－妻・初婚－再婚別」
//   令和7年（2025年）＝e-Stat statInfId=000040503822（fileKind=1 で CSV、cp932）、令和6年（2024年）＝statInfId=000040320546（同）。
//   取得列：夫－初婚・妻－初婚（各歳・総数・平均婚姻年齢）。
//   30歳以上の初婚の割合＝30歳〜80歳以上の各歳の初婚件数の合計÷初婚の総数（年齢不詳1件を含む総数）。当サイト計算。
//   2025年：夫 179,066÷403,606=44.4%、妻 149,924÷413,780=36.2%。30〜34歳 夫102,119（25.3%）・妻94,179（22.8%）。35歳以上 夫76,947（19.1%）・妻55,745（13.5%）。
//   2024年：夫 179,848÷398,426=45.1%、妻 149,622÷409,361=36.6%。
//   届出時の平均初婚年齢（同表の「平均婚姻年齢」初婚列）：2025年 夫30.8歳・妻29.6歳。
//   30歳の未婚者に対する30歳での初婚の目安（当サイト計算・出典と時点が異なる参考値）：2025年の30歳の初婚件数÷令和7年国勢調査の30歳の未婚者数
//   男性 29,255÷403,064=7.3%（約14人に1人）、女性 28,596÷310,796=9.2%（約11人に1人）。
// ■ 出生動向基本調査
// ・国立社会保障・人口問題研究所「第17回出生動向基本調査（結婚と出産に関する全国調査）結果の概要」（2025年6月実施・2026年9月11日公表）
//   https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html
//   グラフデータ https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html の CSV：
//   図表1-2（JNFS17gaiyoFigure1-2.csv）30〜34歳・25〜29歳の「いずれ結婚するつもり」「一生結婚するつもりはない」（第16回・第17回）
//   図表1-3（同1-3.csv）「ある程度の年齢までには結婚するつもり」「理想的な相手が見つかるまでは結婚しなくてもかまわない」（18〜34歳・第17回）
//   図表1-10（同1-10.csv）25〜34歳の独身でいる理由（第16回・第17回、未婚者全体に対する選択割合）
//   図表2-1（同2-1.csv）30〜34歳の「恋人または婚約者がいる」、図表2-2（同2-2.csv）30〜34歳の交際相手なし・交際の希望
//   「一生結婚するつもりはない」の30〜34歳の値は、図表1-2の「これまでに思ったことがある」「思ったことはない」「これまでの結婚意思不詳」の3区分を当サイトが合計
//   （男性 10.9+22.7+0.5=34.1%、女性 14.6+14.0+0.3=28.9%。概要本文の 34.1%・28.9% と一致）。
//   アプリ等で知り合った夫婦 20.2%（前回11.0%）：概要ページの主な集計結果【夫婦調査】。
// ■ 結婚相談所の費用
// ・当サイト data/fees.ts（24社の公式料金の実査値。各社の確認日は FEE_CHECKED）から oneYearTotal()（初期費用＋月会費×12＋成婚料）で計算。値は本ページで動的に算出。
//   2026-12-14 時点の data/fees.ts では 22社・最小125,400円（スマリッジ。11/19からサービス一時停止中）・最大807,400円（IBJメンバーズ）・中央値399,200円。
// ・20代向け割引の年齢条件：当サイト /knowledge/20s/（2026-12-01 に4社の公式で確認）を参照。本ページでは再確認していない。
// ■ 確認できなかったこと
// ・出生動向基本調査の公表資料（概要・グラフデータ）では、30歳単独の結婚意思や「独身でいる理由」の値は公表されていない（年齢は5歳幅、理由は25〜34歳の一括）。

const ESTAT_R7_41_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506664";
const ESTAT_R7_42_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506665";
const ESTAT_R2_42_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040317856";
const ESTAT_R2_RAW_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032142474";
const ESTAT_2025_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040503822";
const ESTAT_2024_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040320546";
const JNFS17_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const JNFS17_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 国勢調査 不詳補完値 第4-2表（未婚の割合・%）。2025年は第4-1表から当サイトが計算した値と一致
const mikon = [
  { age: 29, m25: "65.2", f25: "54.7", m20: "64.9", f20: "52.2" },
  { age: 30, m25: "60.6", f25: "49.1", m20: "59.9", f20: "46.7" },
  { age: 31, m25: "56.7", f25: "44.8", m20: "55.4", f20: "42.2" },
  { age: 32, m25: "53.2", f25: "41.2", m20: "51.7", f20: "38.6" },
  { age: 33, m25: "50.4", f25: "38.3", m20: "48.4", f20: "35.3" },
  { age: 34, m25: "47.9", f25: "35.9", m20: "45.6", f20: "32.3" },
  { age: 35, m25: "45.6", f25: "33.6", m20: "42.8", f20: "29.9" },
];

// 人口動態統計（確定数）保管統計表 婚姻 第1表（届出時の年齢）。初婚件数（2024年は29〜31歳のみ掲載）
type FirstRow = { age: number; h25: number; w25: number; h24?: number; w24?: number };

const first: FirstRow[] = [
  { age: 29, h25: 33941, w25: 35076, h24: 32999, w24: 34615 },
  { age: 30, h25: 29255, w25: 28596, h24: 28200, w24: 27516 },
  { age: 31, h25: 23713, w25: 21598, h24: 22938, w24: 21031 },
  { age: 32, h25: 19388, w25: 17330 },
  { age: 33, h25: 16314, w25: 14617 },
  { age: 34, h25: 13449, w25: 12038 },
  { age: 35, h25: 11564, w25: 9654 },
];
const HUSBAND_FIRST_2025 = 403606;
const WIFE_FIRST_2025 = 413780;
const HUSBAND_30PLUS_2025 = 179066;
const WIFE_30PLUS_2025 = 149924;
const HUSBAND_3034_2025 = 102119;
const WIFE_3034_2025 = 94179;
const HUSBAND_35PLUS_2025 = 76947;
const WIFE_35PLUS_2025 = 55745;
const HUSBAND_FIRST_2024 = 398426;
const WIFE_FIRST_2024 = 409361;
const HUSBAND_30PLUS_2024 = 179848;
const WIFE_30PLUS_2024 = 149622;

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);

// 年齢による比較（2025年）。未婚の割合は国勢調査 不詳補完値 第4-2表、初婚件数は人口動態統計 婚姻 第1表
const compare = [
  { age: "25歳", m: "88.9", f: "83.6", h: 29617, w: 36920, href: "/knowledge/20s/", label: "20代女性の婚活" },
  { age: "30歳", m: "60.6", f: "49.1", h: 29255, w: 28596, href: "", label: "" },
  { age: "35歳", m: "45.6", f: "33.6", h: 11564, w: 9654, href: "/compare/30s/", label: "30代向けの相談所比較" },
  { age: "40歳", m: "36.8", f: "25.0", h: 5049, w: 3548, href: "/knowledge/40s/", label: "40代の婚活の現状" },
];

// 出生動向基本調査 図表1-2（30〜34歳の未婚者）
const intent = [
  { item: "「いずれ結婚するつもり」", m21: "70.8", m25: "65.2", f21: "77.5", f25: "70.0" },
  { item: "「一生結婚するつもりはない」", m21: "27.2", m25: "34.1", f21: "20.4", f25: "28.9" },
];

// 出生動向基本調査 図表1-10（25〜34歳の未婚者全体に対する選択割合・%）
const reasons = [
  { r: "適当な相手にまだめぐり会わないから", m21: "43.3", m25: "39.2", f21: "48.1", f25: "39.9" },
  { r: "独身の自由さや気楽さを失いたくないから", m21: "26.6", m25: "24.7", f21: "30.9", f25: "27.9" },
  { r: "結婚する必要性をまだ感じないから", m21: "25.8", m25: "22.9", f21: "29.2", f25: "23.3" },
  { r: "結婚資金が足りないから", m21: "23.1", m25: "22.4", f21: "13.4", f25: "12.4" },
  { r: "今は、趣味や娯楽を楽しみたいから", m21: "22.4", m25: "21.3", f21: "24.5", f25: "24.4" },
  { r: "異性とうまくつき合えないから", m21: "20.0", m25: "18.2", f21: "18.2", f25: "13.5" },
  { r: "（参考）一生結婚するつもりはない・意思不詳", m21: "22.3", m25: "29.1", f21: "18.7", f25: "25.8" },
];

const totals = FEES.map((f) => oneYearTotal(f.slug)).filter((n): n is number => n !== null).sort((a, b) => a - b);
const median = (xs: number[]) => (xs.length % 2 ? xs[(xs.length - 1) / 2] : (xs[xs.length / 2 - 1] + xs[xs.length / 2]) / 2);

export const metadata: Metadata = {
  title: "30歳で結婚できないと感じたら｜30歳の未婚は男性60.6%・女性49.1%、初婚の4割前後は30歳以上【国勢調査】",
  description:
    "2025年の国勢調査では、30歳の未婚の割合は男性60.6%・女性49.1%でした。同年に初婚した夫の44.4%・妻の36.2%は30歳以上です。30歳で未婚だった人の5年後の状況と、出生動向基本調査の結婚意思、結婚相談所の確認点を整理しています。",
  alternates: { canonical: "/knowledge/30sai/" },
};

const faqs = [
  {
    q: "30歳で未婚の人はどのくらいいますか？",
    a: "令和7年（2025年）国勢調査の不詳補完値では、30歳の未婚の割合は男性60.6%・女性49.1%でした。人数では、30歳の未婚男性は403,064人、未婚女性は310,796人です。2020年の30歳（男性59.9%・女性46.7%）と比べると、男性は0.7ポイント、女性は2.4ポイント高くなっています（差は当サイト算出）。",
  },
  {
    q: "30歳を過ぎてから初婚する人は少ないのですか？",
    a: "少数ではありません。厚生労働省の人口動態統計（2025年・確定数）では、初婚の夫の44.4%、初婚の妻の36.2%が、婚姻届を出したときに30歳以上でした（当サイト算出）。同じ表で、届出時の平均初婚年齢は夫30.8歳・妻29.6歳です。年齢は婚姻届を出したときの年齢で、同居や挙式の時期とは異なる場合があります。",
  },
  {
    q: "30歳で未婚だった人は、その後どのくらい結婚していますか？",
    a: "同じ世代の未婚の割合を5年おきに比べると目安が分かります。2020年に30歳だった世代の未婚の割合は、男性59.9%から2025年（35歳）に45.6%、女性46.7%から33.6%に下がりました。2020年に30歳で未婚だった人のうち、2025年も未婚の人は男性で約76%・女性で約72%と計算され、男性の約4人に1人、女性の約3.5人に1人が5年の間に結婚したことになります（当サイト算出の目安）。死亡や国外との移動などは考慮していません。",
  },
  {
    q: "30代前半の独身の人は、結婚したいと考えていますか？",
    a: "国立社会保障・人口問題研究所の第17回出生動向基本調査（2025年）では、30〜34歳の未婚者のうち「いずれ結婚するつもり」と答えた人は男性65.2%・女性70.0%でした。前回（2021年）の男性70.8%・女性77.5%からは減少しています。一方、「一生結婚するつもりはない」は男性34.1%・女性28.9%でした。",
  },
  {
    q: "30歳で結婚相談所に入会すると、20代より料金が高くなりますか？",
    a: "20代向けの割引を設けている相談所では、30歳になると割引の対象外になります。当サイトが2026年12月1日に確認した範囲では、パートナーエージェント・ツヴァイ・リングベル・フィオーレの4社が20代向けの割引を設けていました。詳しくは「20代女性の婚活」のページをご覧ください。年齢を判定する日や最新の条件は、各社の公式サイトでご確認ください。",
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
  headline: "30歳で結婚できないと感じたら｜30歳の未婚率と、30歳以降に初婚した人の割合",
  description: "国勢調査の各歳別の未婚率、人口動態統計の各歳別の初婚件数、出生動向基本調査の結婚意思と独身でいる理由をもとに、30歳の結婚の状況を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/30sai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "30歳の結婚の状況", item: "https://mu-su-bi-ba.com/knowledge/30sai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const lnk = "text-[#A08447] underline";

export default function Knowledge30sai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "30歳の結婚の状況" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          30歳で結婚できないと感じたら｜30歳の未婚率と、30歳以降に初婚した人の割合
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月14日（統計値は同日にe-Stat・国立社会保障・人口問題研究所の公表資料で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />30歳の未婚は男性の約6割・女性の約半数で、初婚の4割前後は30歳以上です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和7年（2025年）国勢調査では、<strong>30歳の未婚の割合は男性60.6%・女性49.1%</strong>でした。30歳で未婚であることは、統計上めずらしいことではありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年に初婚の婚姻届を出した人のうち、<strong>30歳以上は夫の{pct(HUSBAND_30PLUS_2025, HUSBAND_FIRST_2025)}%・妻の{pct(WIFE_30PLUS_2025, WIFE_FIRST_2025)}%</strong>でした（人口動態統計・確定数。割合は当サイト算出）。届出時の平均初婚年齢は夫30.8歳・妻29.6歳です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2020年に30歳だった世代では、5年後（35歳）までに<strong>未婚だった男性の約4人に1人、女性の約3.5人に1人が結婚</strong>した計算になります（当サイト算出の目安）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>一方で、30〜34歳の未婚者で「いずれ結婚するつもり」と答えた人は<strong>男性65.2%・女性70.0%</strong>に減っており（2025年・出生動向基本調査）、交際相手がいない人も多い状況です。結婚を希望する場合は、出会いの機会を意識して増やすことが現実的な対策です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">29〜35歳の未婚の割合（各歳・国勢調査）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            各歳の人口のうち、一度も結婚したことがない人の割合です。国勢調査は5年ごとの調査のため、最新の2025年と前回の2020年を並べています。2025年の値は、総務省統計局の人口（不詳補完値）から「未婚÷（総数−配偶関係不詳）」で当サイトが計算し、統計局が公表している構成比と一致することを確認しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性 2025年</th><th className={th}>女性 2025年</th><th className={th}>男性 2020年</th><th className={th}>女性 2020年</th></tr></thead>
              <tbody>
                {mikon.map((r) => (
                  <tr key={r.age} className={`border-t border-[#E5DCCF]${r.age === 30 ? " bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td}${r.age === 30 ? " font-medium" : ""}`}>{r.age}歳</td>
                    <td className={`${td}${r.age === 30 ? " font-medium" : ""}`}>{r.m25}%</td><td className={`${td}${r.age === 30 ? " font-medium" : ""}`}>{r.f25}%</td>
                    <td className={td}>{r.m20}%</td><td className={td}>{r.f20}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>2025年の30歳の未婚者は男性403,064人・女性310,796人でした。未婚の割合は1歳上がるごとに2〜6ポイント下がり、35歳では男性45.6%・女性33.6%です。30〜34歳をまとめると男性53.8%・女性41.9%でした（当サイト算出）。</p>
            <p>2020年と比べると、30歳の未婚の割合は男性で0.7ポイント、女性で2.4ポイント上昇しています。5歳幅の未婚率の長期的な推移は<Link href="/knowledge/tekireiki/" className={lnk}>結婚適齢期と平均初婚年齢</Link>、同年代の未婚者の男女比は<Link href="/knowledge/mikon-danjohi/" className={lnk}>未婚者の男女比</Link>のページで整理しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：総務省統計局「令和7年国勢調査 人口等基本集計」不詳補完値 <a href={ESTAT_R7_41_URL} {...ext}>第4-1表</a>・<a href={ESTAT_R7_42_URL} {...ext}>第4-2表</a>、「令和2年国勢調査 人口等基本集計」不詳補完値 <a href={ESTAT_R2_42_URL} {...ext}>第4-2表</a>（いずれも全国・国籍総数、e-Stat。2026年12月14日確認）。不詳補完値は、配偶関係などが不詳の人を統計局が補完した値です。参考として、補完前の<a href={ESTAT_R2_RAW_URL} {...ext}>原数値（2020年 第4-1表）</a>から不詳を除いて計算すると、2020年の30歳は男性55.2%・女性42.8%となり、補完値より低くなります（当サイト算出）。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">30歳で未婚だった人の5年後（同じ世代の比較）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            2020年の国勢調査で30歳だった人は、2025年の調査では35歳です。同じ世代の未婚の割合を2つの調査で比べると、5年の間にどのくらいの人が結婚したかの目安が分かります。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>世代</th><th className={th}>性別</th><th className={th}>2020年の未婚の割合</th><th className={th}>2025年の未婚の割合</th><th className={th}>5年後も未婚の人の割合（目安）</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]"><td className={`${td} font-medium`}>2020年に30歳</td><td className={td}>男性</td><td className={td}>59.9%</td><td className={td}>45.6%（35歳）</td><td className={`${td} font-medium`}>76.2%</td></tr>
                <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]"><td className={`${td} font-medium`}>2020年に30歳</td><td className={td}>女性</td><td className={td}>46.7%</td><td className={td}>33.6%（35歳）</td><td className={`${td} font-medium`}>71.9%</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={td}>2020年に25歳（参考）</td><td className={td}>男性</td><td className={td}>87.2%</td><td className={td}>60.6%（30歳）</td><td className={td}>69.5%</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={td}>2020年に25歳（参考）</td><td className={td}>女性</td><td className={td}>79.7%</td><td className={td}>49.1%（30歳）</td><td className={td}>61.5%</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>2020年に30歳で未婚だった人のうち、2025年も未婚の人は男性で約76%、女性で約72%と計算されます。言い換えると、<strong>30歳で未婚だった男性の約4人に1人、女性の約3.5人に1人が35歳までに結婚</strong>しています。25歳から30歳の5年間（男性で約3割、女性で約4割が結婚）よりは低いものの、30代前半も結婚する人が一定数いる年齢です。</p>
            <p>「5年後も未婚の人の割合」は、2025年の未婚の割合を2020年の未婚の割合で割った当サイトの計算値です。死亡や国外との移動、調査ごとの補完の違いを考慮していないため、目安としてご覧ください。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：総務省統計局「令和2年国勢調査」「令和7年国勢調査」人口等基本集計 不詳補完値 第4-2表（<a href={ESTAT_R2_42_URL} {...ext}>2020年</a>・<a href={ESTAT_R7_42_URL} {...ext}>2025年</a>、e-Stat。2026年12月14日確認）。比率は当サイト算出です。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">30歳前後で初婚した人の数と、30歳以上で初婚した人の割合</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            厚生労働省の人口動態統計（確定数）の保管統計表から、婚姻届を出したときの年齢が29〜35歳の初婚の件数を抜き出しました。年齢は婚姻届を出したときの年齢です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>届出時の年齢</th><th className={th}>夫 初婚（2025年）</th><th className={th}>妻 初婚（2025年）</th><th className={th}>夫 初婚（2024年）</th><th className={th}>妻 初婚（2024年）</th></tr></thead>
              <tbody>
                {first.map((r) => (
                  <tr key={r.age} className={`border-t border-[#E5DCCF]${r.age === 30 ? " bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td}${r.age === 30 ? " font-medium" : ""}`}>{r.age}歳</td>
                    <td className={td}>{fmt(r.h25)}人</td><td className={td}>{fmt(r.w25)}人</td>
                    <td className={td}>{r.h24 ? `${fmt(r.h24)}人` : "―"}</td><td className={td}>{r.w24 ? `${fmt(r.w24)}人` : "―"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>初婚した年齢（2025年）</th><th className={th}>夫</th><th className={th}>妻</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF]"><td className={td}>30〜34歳</td><td className={td}>{fmt(HUSBAND_3034_2025)}人（{pct(HUSBAND_3034_2025, HUSBAND_FIRST_2025)}%）</td><td className={td}>{fmt(WIFE_3034_2025)}人（{pct(WIFE_3034_2025, WIFE_FIRST_2025)}%）</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={td}>35歳以上</td><td className={td}>{fmt(HUSBAND_35PLUS_2025)}人（{pct(HUSBAND_35PLUS_2025, HUSBAND_FIRST_2025)}%）</td><td className={td}>{fmt(WIFE_35PLUS_2025)}人（{pct(WIFE_35PLUS_2025, WIFE_FIRST_2025)}%）</td></tr>
                <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]"><td className={`${td} font-medium`}>30歳以上 計</td><td className={`${td} font-medium`}>{fmt(HUSBAND_30PLUS_2025)}人（{pct(HUSBAND_30PLUS_2025, HUSBAND_FIRST_2025)}%）</td><td className={`${td} font-medium`}>{fmt(WIFE_30PLUS_2025)}人（{pct(WIFE_30PLUS_2025, WIFE_FIRST_2025)}%）</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={td}>初婚の総数</td><td className={td}>{fmt(HUSBAND_FIRST_2025)}人</td><td className={td}>{fmt(WIFE_FIRST_2025)}人</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>2025年に30歳で初婚した人は、夫{fmt(29255)}人・妻{fmt(28596)}人で、いずれも2024年より増えました。30歳以上で初婚した人の割合は、2024年が夫{pct(HUSBAND_30PLUS_2024, HUSBAND_FIRST_2024)}%・妻{pct(WIFE_30PLUS_2024, WIFE_FIRST_2024)}%、2025年が夫{pct(HUSBAND_30PLUS_2025, HUSBAND_FIRST_2025)}%・妻{pct(WIFE_30PLUS_2025, WIFE_FIRST_2025)}%で、初婚の夫の4割強、妻の3割台後半が30歳以上という状況が続いています（当サイト算出）。</p>
            <p>参考として、2025年に30歳で初婚した人数を、同年の国勢調査の30歳の未婚者数で割ると、男性で約7.3%（約14人に1人）、女性で約9.2%（約11人に1人）になります。調査の時点と集計の方法が異なる2つの統計を組み合わせた当サイトの概算です。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 第1表「婚姻件数，届出時の年齢（各歳）・夫－妻・初婚－再婚別」（<a href={ESTAT_2025_URL} {...ext}>令和7年（2025年）</a>・<a href={ESTAT_2024_URL} {...ext}>令和6年（2024年）</a>、e-Stat。2026年12月14日確認）。合計・割合は当サイト算出です。初婚の総数には年齢不詳（夫・妻とも1件）を含みます。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢による比較（25歳・30歳・35歳・40歳）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            2025年の未婚の割合と初婚の件数を、5歳おきに並べました。夫の初婚は25歳（29,617人）と30歳（29,255人）がほぼ同じ件数で、35歳では30歳の約4割です。妻の初婚は30歳が25歳の約8割、35歳が30歳の約3分の1です（当サイト算出）。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>未婚の割合 男性</th><th className={th}>未婚の割合 女性</th><th className={th}>初婚 夫</th><th className={th}>初婚 妻</th><th className={th}>詳しいページ</th></tr></thead>
              <tbody>
                {compare.map((r) => (
                  <tr key={r.age} className={`border-t border-[#E5DCCF]${r.age === "30歳" ? " bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td}${r.age === "30歳" ? " font-medium" : ""}`}>{r.age}</td>
                    <td className={td}>{r.m}%</td><td className={td}>{r.f}%</td>
                    <td className={td}>{fmt(r.h)}人</td><td className={td}>{fmt(r.w)}人</td>
                    <td className={td}>{r.href ? <Link href={r.href} className={lnk}>{r.label}</Link> : "このページ"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：未婚の割合は総務省統計局「令和7年国勢調査 人口等基本集計」不詳補完値 <a href={ESTAT_R7_42_URL} {...ext}>第4-2表</a>、初婚の件数は厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 第1表（<a href={ESTAT_2025_URL} {...ext}>令和7年</a>）。いずれも2026年12月14日確認。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">30代前半の未婚者の結婚意思と交際の状況（2025年調査）</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>30〜34歳の未婚者</th><th className={th}>男性 2021年</th><th className={th}>男性 2025年</th><th className={th}>女性 2021年</th><th className={th}>女性 2025年</th></tr></thead>
              <tbody>
                {intent.map((r) => (
                  <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.m21}%</td><td className={`${td} font-medium`}>{r.m25}%</td><td className={td}>{r.f21}%</td><td className={`${td} font-medium`}>{r.f25}%</td></tr>
                ))}
                <tr className="border-t border-[#E5DCCF]"><td className={td}>恋人または婚約者がいる</td><td className={td}>14.2%</td><td className={`${td} font-medium`}>11.6%</td><td className={td}>20.6%</td><td className={`${td} font-medium`}>20.7%</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>国立社会保障・人口問題研究所は、前回調査からとくに減少した層として30〜34歳の女性（77.5%→70.0%）を挙げています。30〜34歳の未婚者全体のうち、交際相手（異性の友人・恋人・婚約者）がおらず交際を望む人は男性35.1%・女性24.5%、交際相手がおらず交際を望まない人は男性40.2%・女性39.9%でした。</p>
            <p>また、結婚する意思のある18〜34歳の未婚者では、「ある程度の年齢までには結婚するつもり」（男性49.6%・女性48.9%）と「理想的な相手が見つかるまでは結婚しなくてもかまわない」（男性49.2%・女性49.9%）がほぼ半々でした。</p>
          </div>

          <h3 className="text-base font-medium text-[#2C2C2C] mb-3 mt-8">25〜34歳の未婚者が独身でいる理由</h3>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            同調査は、独身でいる理由を複数選べる形でたずね、未婚者全体に対する選択割合を公表しています。30歳単独の値は公表されていないため、25〜34歳の値を示します。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>独身でいる理由（25〜34歳）</th><th className={th}>男性 2021年</th><th className={th}>男性 2025年</th><th className={th}>女性 2021年</th><th className={th}>女性 2025年</th></tr></thead>
              <tbody>
                {reasons.map((r) => (
                  <tr key={r.r} className="border-t border-[#E5DCCF]"><td className={td}>{r.r}</td><td className={td}>{r.m21}%</td><td className={`${td} font-medium`}>{r.m25}%</td><td className={td}>{r.f21}%</td><td className={`${td} font-medium`}>{r.f25}%</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>25〜34歳では男女とも「適当な相手にまだめぐり会わない」がもっとも多く、男性39.2%・女性39.9%でした。前回から減少していますが、同研究所はこの間に「一生結婚するつもりはない」未婚者が増えており、交際に関わる困難が結婚意欲の低下に結びついた可能性も考えられると説明しています。</p>
            <p>同調査の夫婦調査では、アプリ等で知り合った夫婦が20.2%（前回11.0%）に増えています。出会いの経路は変わりつつあり、結婚相手と出会った年齢や交際期間については<Link href="/knowledge/deai-nenrei/" className={lnk}>結婚相手と出会った年齢</Link>・<Link href="/knowledge/kousai-kikan/" className={lnk}>結婚までの交際期間</Link>のページで整理しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JNFS17_URL} {...ext}>国立社会保障・人口問題研究所「第17回出生動向基本調査（結婚と出産に関する全国調査）結果の概要」</a>（2025年6月実施、2026年9月11日公表）と<a href={JNFS17_DATA_URL} {...ext}>掲載グラフのデータ</a>（図表1-2・1-3・1-10・2-1・2-2）。2026年12月14日確認。「一生結婚するつもりはない」の30〜34歳の値は、図表1-2の3区分を当サイトが合計したもので、概要の本文の値と一致します。対象は18〜34歳の独身者調査の回答者で、2025年の有効回収率は42.7%です。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所を使う場合の確認点</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>統計からは、30代前半でも結婚する人が一定数いる一方、交際相手がいない未婚者が多いことが分かります。出会いの機会を増やす方法の一つとして結婚相談所を検討する場合は、次の点を確認することをおすすめします。</p>
            <ul className="space-y-2.5">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>費用の総額</strong>：当サイトが公式サイトで料金を確認している24社のうち、初期費用・月会費・成婚料をすべて公表している{totals.length}社で、1年で成婚退会した場合の総額（初期費用＋月会費×12か月＋成婚料）は{yen(totals[0])}〜{yen(totals[totals.length - 1])}、中央値は{yen(median(totals))}でした（当サイトの料金データから算出）。各社の内訳は<Link href="/knowledge/cost/" className={lnk}>結婚相談所の料金比較</Link>をご覧ください。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>年齢で変わる条件</strong>：20代向けの割引を設けている相談所では、30歳になると対象外になります（当サイトが2026年12月1日に4社の公式サイトで確認。詳細は<Link href="/knowledge/20s/" className={lnk}>20代女性の婚活</Link>）。入会できる年齢の上限がある相談所もあるため、<Link href="/knowledge/nyukai-nenrei/" className={lnk}>結婚相談所に入会できる年齢</Link>もあわせてご確認ください。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>成婚率の表記</strong>：成婚率は相談所ごとに定義と分母が異なり、そのままでは比較できません。見方は<Link href="/knowledge/seikon-ritsu/" className={lnk}>成婚率の見方</Link>で解説しています。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>途中解約の条件</strong>：解約時の返金の計算方法は、相談所の規約によって異なります。法律上の扱いと各社の公表状況は<Link href="/knowledge/kaiyaku/" className={lnk}>結婚相談所の解約・返金</Link>で整理しています。</span></li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">無料相談で確認したい3つの質問</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>私が希望する年齢層の会員は何人いますか</strong>：会員全体の人数ではなく、希望する年齢幅で絞り込んだ人数を確認すると、活動の見通しを立てやすくなります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>30代前半で入会した会員の、成婚までの期間の目安はどのくらいですか</strong>：在籍期間によって月会費の合計が変わるため、期間の目安を聞くと費用の総額を見積もりやすくなります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>1か月にお見合いを申し込める件数と、お見合い料はいくらですか</strong>：交際相手がいない状態から活動を始める場合、出会いの件数が活動のペースを左右します。</span></li>
          </ol>
        </section>

        <A8Banner ad="hajimete" />

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/30s-deai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30代の出会いの場の比較</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/mikon-danjohi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">未婚者の男女比</Link>
            <Link href="/knowledge/20s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">20代女性の婚活</Link>
            <Link href="/knowledge/40s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">40代の婚活の現状</Link>
            <Link href="/compare/30s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30代向けの相談所比較</Link>
            <Link href="/knowledge/deai-nenrei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相手と出会った年齢</Link>
            <Link href="/knowledge/kousai-kikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚までの交際期間</Link>
            <Link href="/knowledge/kekkon-aseri-josei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚に焦りを感じる女性の統計</Link>
            <Link href="/knowledge/nyukai-nenrei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所に入会できる年齢</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">24社の料金比較</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「結婚したいけど恋愛したくない 男」。恋愛（交際）を望まない未婚男性の割合、結婚の意思との重なり、
// 結婚相手に求める条件、恋愛を経ずに結婚する方法（見合い結婚・結婚相談所の仕組み）を公的統計と公式情報で示す。
// 数値はすべて 2026-12-24 に当サイトが一次資料から直接取得・計算して確認。原本は /tmp/kw1224e-mu/renai-shitakunai-dansei/raw/。
// 兄弟ページとの分担：/knowledge/kekkon-fuan-dansei/（結婚意思・独身の理由・年齢別初婚）、/knowledge/20s-dansei/（20代の未婚率・年収）、
//   /knowledge/miai-renai/（第16回報告書の見合い結婚の推移）。本ページは「交際は望まないが結婚はしたい男性」に限定し、表・文は共有しない。
//
// ■ 国立社会保障・人口問題研究所「第17回出生動向基本調査」結果の概要（2025年6月実施・2026年9月11日公表）
// ・グラフデータ https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html の CSV（cp932・UA 付きで取得）。元の行：jnfs17_male_rows.csv
//   図表1-1 男性18〜34歳 いずれ結婚するつもり 1,259/1,676＝75.1%
//   図表2-2 男性 交際相手なし－交際を望まない（第16回・第17回、年齢別）。18〜34歳 第17回 599/1,676＝35.7%（第16回 682/2,033＝33.5%）
//     交際相手なし計（望む550＋望まない599＋不詳92）＝1,241/1,676＝74.0%（概要 PDF p.37 本文の74.0%と一致）。うち望まない 599/1,241＝48.3%（当サイト計算）
//   重なりの下限（当サイト計算）：同じ分母1,676人について 599＋1,259−1,676＝182人＝10.9%。交際を望まない599人に占める下限 182/599＝30.4%。上限は599人（35.7%）。
//     二つの設問のクロス集計は概要・グラフデータに掲載がないため、実数ではなく論理上の最小値として示す。
//   図表4-1・4-2 「一人の生活を続けても寂しくないと思う」男性 1,011/1,676＝60.3%、うち「いずれ結婚するつもり」698/1,011＝69.0%
//   図表3-3 結婚相手の条件（男性・いずれ結婚するつもり 1,259人）重視する＋考慮する は当サイト合算（人がら 991＋203＝94.8% など）
//   図表5-1 平均交際期間（第17回）恋愛結婚5.52年・見合い結婚1.81年・ネット2.13年・全体4.47年。見合い結婚の夫の平均知り合い年齢31.23歳・平均初婚年齢33.00歳（客体48）
//   図表5-2 結婚年2020〜24年 恋愛結婚71.4%・見合い結婚8.9%（52/587）・ネット18.6%。見合い結婚＝「見合い」と「結婚相談所」の合計（概要 PDF p.58 本文）
//   図表5-3 第17回（客体570）結婚相談所で（オンラインを含む）7.7%（44）・見合いで1.1%（6）。「街コン」の自由記述は結婚相談所に振り分け（PDF 注）
// ・結果の概要 PDF https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf（p.37 交際を望まない人の増加、p.57〜58 結婚過程）
//
// ■ こども家庭庁 令和6年度「若者のライフデザインや出会いに関する意識調査」ウェブアンケート調査 最終報告サマリ（2024年7月・Web調査・15〜39歳 本調査20,000人）
//   https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/3e9fd515-d6c1-416c-86d9-6df71d5213b1/eb02aed7/20241118_councils_lifedesign-wg_3e9fd515_05.pdf
//   資料の4〜6頁（PDF 5〜7枚目）Q31「あてはまる」＋「ややあてはまる」（TOP2）、21頁（PDF 22枚目）SQ9。画像にして列の対応を確認（pdftoppm）。元の行：cfa_r6_rows.csv
//   「結婚はしたい計」（未婚・男女計 11,097人）：恋愛や結婚は面倒だ47.2%、恋愛よりも趣味や勉強や仕事を優先したい49.3%、婚活を通じての結婚でもよい69.7%、恋愛と結婚は別だ65.5%
//   未婚男性 15〜24歳/25〜34歳/35〜39歳：恋愛や結婚は面倒だ 50.8/59.9/66.5、婚活を通じての結婚でもよい 61.3/64.4/64.8、自然に知り合う恋愛や結婚でないと嫌だ 49.6/40.9/33.8
//   SQ9（未婚・結婚したい・交際相手なし・行動していない人、1つ選択）25〜34歳男性1,698人・35〜39歳男性1,207人
//
// ■ 内閣府男女共同参画局「令和4年版 男女共同参画白書」特集 特−44図（出典調査：令和3年度「人生100年時代における結婚・仕事・収入に関する調査」内閣府委託）
//   https://www.gender.go.jp/about_danjo/whitepaper/r04/zentai/html/honpen/b1_s00_02.html 、CSV ./csv/zuhyo00-44.csv（naikakufu_r3_tokushu44.csv）
//   独身男性20〜39歳（n=1,592）：価値観が近い59.2・一緒にいて落ち着ける51.1・一緒にいて楽しい49.4・容姿25.4・恋愛感情がある23.7・金銭感覚21.7
//   独身男性40〜69歳（n=1,224）：価値観が近い67.1・落ち着ける59.4・楽しい50.9・容姿32.1・恋愛感情29.6
//
// ■ 結婚相談所の仕組み：IBJ「婚活の流れ」https://www.ibjapan.com/ibj/flow/ （仮交際1ヶ月～1ヶ月半・真剣交際は仮交際終了から1ヶ月半～2ヶ月が目安、
//   お見合い日時は双方の相談所のカウンセラーが調整、言いづらいことはカウンセラーを通じて確認）、
//   IBJ「よくある質問」https://www.ibjapan.com/faq/ （入会資格「18歳以上の独身男女、男性は一定所得を有している方」）、
//   IBJ「数字でIBJチェック！」https://www.ibjapan.com/ibj/data/ （2025年に成婚した19,112名の代表的な成婚者像 男性35歳・交際日数125日・在籍276日、在籍期間の中央値 男性約9.2ヶ月）
//
// ■ 確認できなかったこと：交際を望まない理由（第17回の概要・グラフデータに設問の集計なし）、交際希望×結婚意思のクロス集計（男性）、
//   こども家庭庁調査の「結婚はしたい」×Q31 の男性だけの値、結婚相談所で恋愛経験のない男性が成婚した割合。

const CHECKED = "2026年12月24日";
const TITLE = "結婚したいけど恋愛したくない男性へ｜交際を望まない未婚男性は35.7%、見合い結婚の交際期間は平均1.8年【公的統計】";
const DESCRIPTION =
  "第17回出生動向基本調査（2025年）では、18〜34歳の未婚男性の35.7%が交際相手がおらず交際も望んでいません。結婚の意思との重なり、結婚相手に求める条件、見合い結婚と結婚相談所の交際の仕組みを公的統計で整理しています。";

const JNFS17_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const JNFS17_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const JNFS17_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const CFA_URL =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/3e9fd515-d6c1-416c-86d9-6df71d5213b1/eb02aed7/20241118_councils_lifedesign-wg_3e9fd515_05.pdf";
const WP_R4_URL = "https://www.gender.go.jp/about_danjo/whitepaper/r04/zentai/html/honpen/b1_s00_02.html";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const lnk = "text-[#A08447] underline";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const section = "mb-12";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

// 第17回出生動向基本調査 図表2-2（未婚男性。交際相手なし－交際を望まない）度数／総数
const notWant = [
  { age: "18〜34歳（総数）", n21: 682, t21: 2033, n25: 599, t25: 1676 },
  { age: "18〜19歳", n21: 109, t21: 302, n25: 76, t25: 211 },
  { age: "20〜24歳", n21: 216, t21: 700, n25: 207, t25: 575 },
  { age: "25〜29歳", n21: 173, t21: 579, n25: 153, t25: 485 },
  { age: "30〜34歳", n21: 184, t21: 452, n25: 163, t25: 405 },
];

// 18〜34歳の未婚男性（第17回）。図表1-1・2-2 の度数
const MALE_TOTAL = 1676;
const MALE_INTEND = 1259; // いずれ結婚するつもり
const MALE_NOT_WANT = 599; // 交際相手なし－交際を望まない
const MALE_NO_PARTNER = 550 + 599 + 92; // 交際相手なし（望む＋望まない＋不詳）
const OVERLAP_MIN = MALE_NOT_WANT + MALE_INTEND - MALE_TOTAL; // 両方に当てはまる人の論理上の最小値

// こども家庭庁 令和6年度調査 Q31（あてはまる＋ややあてはまる、%）
const cfaMale = [
  { age: "15〜24歳（未婚男性 2,436人）", bother: "50.8", konkatsu: "61.3", natural: "49.6" },
  { age: "25〜34歳（未婚男性 4,079人）", bother: "59.9", konkatsu: "64.4", natural: "40.9" },
  { age: "35〜39歳（未婚男性 2,624人）", bother: "66.5", konkatsu: "64.8", natural: "33.8" },
];

// 内閣府 特−44図 結婚相手に求めること（独身男性・%）
const wants = [
  { r: "価値観が近い", m2039: "59.2", m4069: "67.1" },
  { r: "一緒にいて落ち着ける・気を遣わない", m2039: "51.1", m4069: "59.4" },
  { r: "一緒にいて楽しい", m2039: "49.4", m4069: "50.9" },
  { r: "容姿・ルックスに好感がもてる", m2039: "25.4", m4069: "32.1" },
  { r: "恋愛感情がある", m2039: "23.7", m4069: "29.6" },
  { r: "金銭感覚が近い", m2039: "21.7", m4069: "25.8" },
  { r: "家事力・家事分担できる", m2039: "17.4", m4069: "15.2" },
  { r: "仕事への理解がある", m2039: "15.4", m4069: "9.2" },
];

// 第17回 図表3-3（男性・いずれ結婚するつもり1,259人）重視する／考慮する の度数
const conds = [
  { r: "人がら", a: 991, b: 203 },
  { r: "家事・育児の能力や姿勢", a: 444, b: 672 },
  { r: "仕事への理解と協力", a: 504, b: 585 },
  { r: "容姿", a: 309, b: 753 },
  { r: "共通の趣味", a: 345, b: 605 },
  { r: "経済力", a: 87, b: 613 },
  { r: "職業", a: 73, b: 537 },
  { r: "学歴", a: 42, b: 313 },
];
const COND_TOTAL = 1259;

// こども家庭庁 SQ9（未婚・結婚したい・交際相手なし・相手を見つける行動をしていない男性。1つ選択・%）
const noAction = [
  { r: "自分のスペック（給料や学歴など）に自信がないから", m2534: "15.8", m3539: "19.6" },
  { r: "婚活が面倒だから", m2534: "14.6", m3539: "15.7" },
  { r: "何から始めればいいかわからないから", m2534: "10.1", m3539: "8.2" },
  { r: "婚活より優先したいことがあるから（仕事や推し活など）", m2534: "9.2", m3539: "7.3" },
  { r: "自分の性格に自信がないから", m2534: "8.5", m3539: "6.9" },
  { r: "自分の外見に自信がないから", m2534: "8.3", m3539: "8.2" },
  { r: "人にお金を使いたくないから", m2534: "7.5", m3539: "5.6" },
  { r: "婚活のための交際費などにお金を十分にかけられないから", m2534: "6.6", m3539: "7.3" },
  { r: "結婚相手とは自然に出会いたいと思っているから", m2534: "6.0", m3539: "5.5" },
];

// 第17回 図表5-1（調査時点より過去5年間に結婚した初婚どうしの夫婦）
const process = [
  { k: "恋愛結婚", period: "5.52", husbandMeet: "24.63", husbandMarry: "30.08", n: 375 },
  { k: "見合い結婚", period: "1.81", husbandMeet: "31.23", husbandMarry: "33.00", n: 48 },
  { k: "ネット（インターネット）で", period: "2.13", husbandMeet: "29.24", husbandMarry: "31.31", n: 108 },
  { k: "全結婚（総数）", period: "4.47", husbandMeet: "26.19", husbandMarry: "30.60", n: 535 },
];

const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);
const fmt = (n: number) => n.toLocaleString("ja-JP");

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/renai-shitakunai-dansei/" },
};

const faqs = [
  {
    q: "恋愛はしたくないが結婚はしたい男性は、どのくらいいますか？",
    a: `その組み合わせを直接集計した公的統計は、当サイトでは確認できませんでした。第17回出生動向基本調査（2025年）では、18〜34歳の未婚男性${fmt(MALE_TOTAL)}人のうち、交際相手がおらず交際も望まない人が${pct(MALE_NOT_WANT, MALE_TOTAL)}%、「いずれ結婚するつもり」の人が${pct(MALE_INTEND, MALE_TOTAL)}%でした。二つの割合から、両方に当てはまる人は少なくとも${pct(OVERLAP_MIN, MALE_TOTAL)}%（${OVERLAP_MIN}人）いると計算できます（当サイト計算。実数ではなく最小値です）。`,
  },
  {
    q: "恋愛結婚以外で結婚する人はどのくらいいますか？",
    a: "第17回出生動向基本調査によると、2020〜24年に結婚した初婚どうしの夫婦のうち、見合い結婚（見合いと結婚相談所の合計）は8.9%、ネットを通じた結婚は18.6%、恋愛結婚は71.4%でした。夫婦が知り合ったきっかけでは「結婚相談所で（オンラインを含む）」が7.7%です。",
  },
  {
    q: "見合い結婚は恋愛結婚より交際期間が短いのですか？",
    a: "第17回出生動向基本調査では、平均交際期間は見合い結婚が1.81年、恋愛結婚が5.52年でした。IBJは、仮交際の期間を1ヶ月～1ヶ月半、真剣交際の期間を仮交際終了から1ヶ月半～2ヶ月を目安として案内しています。なお、出生動向基本調査の見合い結婚の客体数は48組と少ないため、目安としてご覧ください。",
  },
  {
    q: "結婚相手に恋愛感情を求めない男性は多いのですか？",
    a: "内閣府の令和3年度の調査（令和4年版男女共同参画白書に掲載）では、20〜39歳の独身男性が結婚相手に求めることとして「恋愛感情がある」を選んだ割合は23.7%で、「価値観が近い」（59.2%）、「一緒にいて落ち着ける・気を遣わない」（51.1%）を下回りました。ただし、恋愛感情を不要と考えているかどうかまではこの設問からは分かりません。",
  },
  {
    q: "恋愛経験がなくても結婚相談所に入会できますか？",
    a: "IBJは入会資格を「18歳以上の独身男女、男性は一定所得を有している方」と案内しており、恋愛経験の有無は入会資格に含まれていません（2026年12月24日確認）。入会条件は相談所ごとに異なるため、各社の公式サイトでご確認ください。交際の進め方についてどの程度の助言を受けられるかは、無料相談で確認することをおすすめします。",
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
  description: DESCRIPTION,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/renai-shitakunai-dansei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "恋愛はしたくないが結婚はしたい男性", item: "https://mu-su-bi-ba.com/knowledge/renai-shitakunai-dansei/" },
  ],
};

export default function KnowledgeRenaiShitakunaiDansei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "恋愛はしたくないが結婚はしたい男性" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（数値は同日に国立社会保障・人口問題研究所、こども家庭庁、内閣府男女共同参画局、IBJの公表資料で確認。割合の一部は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />交際を望まず結婚の意思がある未婚男性は少数ではなく、恋愛を経ない結婚の経路も統計に表れています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>第17回出生動向基本調査（2025年）では、18〜34歳の未婚男性の<strong>{pct(MALE_NOT_WANT, MALE_TOTAL)}%</strong>が交際相手がおらず、交際も望んでいません（2021年は33.5%）。同じ未婚男性の{pct(MALE_INTEND, MALE_TOTAL)}%は「いずれ結婚するつもり」と回答しており、両方に当てはまる人は少なくとも<strong>{pct(OVERLAP_MIN, MALE_TOTAL)}%</strong>と計算できます（当サイト計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>こども家庭庁の調査（2024年）では、結婚したいと考える未婚者の<strong>47.2%</strong>が「恋愛や結婚は面倒だ」、<strong>69.7%</strong>が「婚活を通じての結婚でもよい」にあてはまると回答しています（男女計）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>内閣府の調査では、20〜39歳の独身男性が結婚相手に求めることとして「恋愛感情がある」を選んだ割合は<strong>23.7%</strong>で、「価値観が近い」（59.2%）を大きく下回ります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2020〜24年に結婚した初婚どうしの夫婦の<strong>8.9%</strong>は見合い結婚（見合い・結婚相談所）です。見合い結婚の平均交際期間は<strong>1.81年</strong>で、恋愛結婚の5.52年より短くなっています。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/60 mt-4 leading-relaxed">「恋愛はしたくないが結婚はしたい」男性の割合を直接集計した公的統計は、当サイトでは確認できませんでした。本ページでは、交際の希望・結婚の意思・恋愛や婚活に対する意識・結婚相手に求める条件を組み合わせて現状を示しています。</p>
        </div>

        <section className={section}>
          <h2 className={h2}>本ページで使用している調査</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[200px]`}>調査</th><th className={th}>実施時期</th><th className={th}>対象と方法</th><th className={th}>本ページでの用途</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>第17回出生動向基本調査（国立社会保障・人口問題研究所）</td><td className={td}>2025年6月</td><td className={td}>全国の18歳以上55歳未満の独身者と、妻が55歳未満の夫婦。独身者調査の有効票数6,756票（有効回収率42.7%）</td><td className={td}>交際の希望・結婚の意思・結婚相手の条件・見合い結婚の割合と交際期間</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>若者のライフデザインや出会いに関する意識調査（こども家庭庁）</td><td className={td}>2024年7月</td><td className={td}>15〜39歳の未婚・既婚の男女20,000人（未婚18,000人）。Web調査</td><td className={td}>恋愛や婚活に対する意識、相手を探す行動をしていない理由</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>人生100年時代における結婚・仕事・収入に関する調査（内閣府委託）</td><td className={td}>令和3年度</td><td className={td}>20〜69歳の男女。令和4年版男女共同参画白書の特集に掲載</td><td className={td}>独身者が結婚相手に求めること</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              出生動向基本調査は無作為抽出による全国調査で、こども家庭庁の調査はWeb調査です。調査方法と対象年齢が異なるため、両調査の数値を直接比較することはできません。こども家庭庁の調査の「結婚はしたい」と回答した人の内訳は男女計のみ公表されており、男性だけの値は最終報告サマリでは確認できませんでした。
            </p>
            <p className={src}>出典：<a href={JNFS17_URL} {...ext}>国立社会保障・人口問題研究所「第17回出生動向基本調査 結果の概要」</a>、<a href={CFA_URL} {...ext}>こども家庭庁「令和6年度 若者のライフデザインや出会いに関する意識調査 ウェブアンケート調査最終報告サマリ」</a>（1頁 調査概要）、<a href={WP_R4_URL} {...ext}>内閣府男女共同参画局「令和4年版 男女共同参画白書」特集 第2節</a>。いずれも{CHECKED}確認。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>交際を望まない未婚男性の割合（2021年と2025年）</h2>
          <div className={body}>
            <p>
              第17回出生動向基本調査では、交際している異性（異性の友人・恋人・婚約者）がいない未婚者に、異性との交際の希望をたずねています。回答の選択肢は「交際を望んでいる」と「とくに異性との交際を望んでいない」の2つです。未婚男性全体に占める「交際相手がおらず、交際を望んでいない」人の割合は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[140px]`}>年齢（未婚男性）</th><th className={th}>2021年</th><th className={th}>2025年</th><th className={th}>2025年の人数（回答者）</th></tr></thead>
                <tbody>
                  {notWant.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{pct(r.n21, r.t21)}%</td><td className={`${td} font-medium`}>{pct(r.n25, r.t25)}%</td><td className={td}>{fmt(r.n25)}人／{fmt(r.t25)}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              18〜34歳の未婚男性のうち交際相手がいない人は{pct(MALE_NO_PARTNER, MALE_TOTAL)}%で、その中で交際を望んでいない人の割合は{pct(MALE_NOT_WANT, MALE_NO_PARTNER)}%でした（当サイト計算）。交際相手のいない未婚男性のおよそ半数が、交際を望んでいないことになります。年齢別では30〜34歳が{pct(163, 405)}%と最も高くなっています。2021年と比べると、20〜24歳（30.9%→36.0%）と25〜29歳（29.9%→31.5%）で上昇し、18〜19歳と30〜34歳はほぼ横ばいでした。
            </p>
            <p>
              同研究所は結果の概要の中で、交際自体を望まない未婚者の割合が多くの年齢層で増加していると説明しています。交際相手の有無や交際経験の年齢別の値は<Link href="/knowledge/kekkon-fuan-dansei/" className={lnk}>結婚できる気がしない男性へ</Link>のページに掲載しています。
            </p>
            <p className={src}>出典：<a href={JNFS17_DATA_URL} {...ext}>第17回出生動向基本調査 結果の概要 掲載グラフのデータ</a>（図表2-2。男性の度数と総数から割合を表示）、<a href={JNFS17_PDF_URL} {...ext}>結果の概要（PDF）</a> p.37。{CHECKED}確認。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>交際を望まないことと結婚の意思の重なり</h2>
          <div className={body}>
            <p>
              出生動向基本調査の概要とグラフデータには、交際の希望と結婚の意思を掛け合わせた集計が掲載されていません。そこで当サイトでは、同じ18〜34歳の未婚男性{fmt(MALE_TOTAL)}人に対する二つの回答の人数から、両方に当てはまる人の最小値を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[220px]`}>項目（18〜34歳の未婚男性・2025年）</th><th className={th}>人数</th><th className={th}>割合</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>回答者全体</td><td className={td}>{fmt(MALE_TOTAL)}人</td><td className={td}>100%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>「いずれ結婚するつもり」</td><td className={td}>{fmt(MALE_INTEND)}人</td><td className={td}>{pct(MALE_INTEND, MALE_TOTAL)}%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>交際相手がおらず、交際を望まない</td><td className={td}>{fmt(MALE_NOT_WANT)}人</td><td className={td}>{pct(MALE_NOT_WANT, MALE_TOTAL)}%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>両方に当てはまる人の最小値（当サイト計算）</td><td className={`${td} font-medium`}>{OVERLAP_MIN}人</td><td className={`${td} font-medium`}>{pct(OVERLAP_MIN, MALE_TOTAL)}%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              「いずれ結婚するつもり」の{fmt(MALE_INTEND)}人と「交際を望まない」の{fmt(MALE_NOT_WANT)}人を足すと回答者数を{OVERLAP_MIN}人上回るため、少なくとも{OVERLAP_MIN}人（{pct(OVERLAP_MIN, MALE_TOTAL)}%）は両方に当てはまります。交際を望まない男性に限ると、少なくとも{pct(OVERLAP_MIN, MALE_NOT_WANT)}%が結婚の意思を持っている計算です。実際に重なる人数は公表されておらず、この値は最小値です。
            </p>
            <p>
              同じ調査で「一人の生活を続けても寂しくないと思う」にあてはまる未婚男性は60.3%（2021年は56.7%）でした。そのうち「いずれ結婚するつもり」と回答した人は69.0%で、一人の生活に不満がない男性でも、およそ7割は結婚の意思を持っています。
            </p>
            <p>
              こども家庭庁の調査（2024年）では、「結婚はしたい」と回答した未婚者（男女計11,097人）のうち、「恋愛や結婚は面倒だ」に47.2%、「恋愛よりも趣味や勉強や仕事を優先したい」に49.3%があてはまると回答しています。同じ人たちの69.7%は「婚活を通じての結婚でもよい」、65.5%は「恋愛と結婚は別だ」と回答しました。男女計の値ではありますが、結婚の意思を持ちながら恋愛を負担に感じている人が少なくないことが分かります。
            </p>
            <p className={src}>出典：<a href={JNFS17_DATA_URL} {...ext}>第17回出生動向基本調査 結果の概要 掲載グラフのデータ</a>（図表1-1・2-2・4-1・4-2。男性）、<a href={CFA_URL} {...ext}>こども家庭庁 最終報告サマリ</a> 4頁（Q31「あてはまる」と「ややあてはまる」の合計）。{CHECKED}確認。最小値の計算式：{fmt(MALE_NOT_WANT)}＋{fmt(MALE_INTEND)}−{fmt(MALE_TOTAL)}＝{OVERLAP_MIN}。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>年齢別に見た未婚男性の恋愛と婚活に対する意識</h2>
          <div className={body}>
            <p>こども家庭庁の調査で、未婚男性が次の考えに「あてはまる」「ややあてはまる」と回答した割合を年齢別に示します。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[200px]`}>年齢（2024年）</th><th className={th}>恋愛や結婚は面倒だ</th><th className={th}>婚活を通じての結婚でもよい</th><th className={th}>自然に知り合う恋愛や結婚でないと嫌だ</th></tr></thead>
                <tbody>
                  {cfaMale.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={`${td} font-medium`}>{r.bother}%</td><td className={td}>{r.konkatsu}%</td><td className={td}>{r.natural}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「恋愛や結婚は面倒だ」は15〜24歳の50.8%から35〜39歳の66.5%へと、年齢が上がるほど高くなります。一方、「自然に知り合う恋愛や結婚でないと嫌だ」は49.6%から33.8%に下がり、「婚活を通じての結婚でもよい」はどの年齢層でも6割を超えています。年齢が上がるにつれて、出会い方へのこだわりは弱まる傾向が見られます。
            </p>
            <p className={src}>出典：<a href={CFA_URL} {...ext}>こども家庭庁 最終報告サマリ</a> 5・6頁（Q31。未婚男性の性年代別の行）。{CHECKED}確認。Web調査のため、回答者の構成が全国の未婚男性と一致するとは限りません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>未婚男性が結婚相手に求める条件</h2>
          <div className={body}>
            <p>
              内閣府の調査では、独身者に結婚相手に求めること（理想）を複数回答でたずねています。独身男性の回答のうち、選択割合の高い項目と「恋愛感情がある」は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[220px]`}>結婚相手に求めること（独身男性）</th><th className={th}>20〜39歳（1,592人）</th><th className={th}>40〜69歳（1,224人）</th></tr></thead>
                <tbody>
                  {wants.map((r) => (
                    <tr key={r.r} className={`border-t border-[#E5DCCF]${r.r === "恋愛感情がある" ? " bg-[#FAF7F2]" : ""}`}><td className={td}>{r.r}</td><td className={`${td} font-medium`}>{r.m2039}%</td><td className={td}>{r.m4069}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20〜39歳の独身男性で「恋愛感情がある」を選んだのは23.7%で、「価値観が近い」（59.2%）、「一緒にいて落ち着ける・気を遣わない」（51.1%）、「一緒にいて楽しい」（49.4%）の半分以下でした。結婚相手を選ぶ際には、恋愛感情よりも価値観や一緒にいるときの居心地を重視する男性が多いことが分かります。
            </p>
            <p>
              出生動向基本調査でも、「いずれ結婚するつもり」の18〜34歳の未婚男性に結婚相手の条件をたずねています。「重視する」と「考慮する」の合計（当サイト計算）は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[200px]`}>結婚相手の条件（2025年・男性）</th><th className={th}>重視する</th><th className={th}>考慮する</th><th className={th}>合計</th></tr></thead>
                <tbody>
                  {conds.map((r) => (
                    <tr key={r.r} className="border-t border-[#E5DCCF]"><td className={td}>{r.r}</td><td className={td}>{pct(r.a, COND_TOTAL)}%</td><td className={td}>{pct(r.b, COND_TOTAL)}%</td><td className={`${td} font-medium`}>{pct(r.a + r.b, COND_TOTAL)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「人がら」を重視・考慮する男性は{pct(991 + 203, COND_TOTAL)}%で、「重視する」だけでも{pct(991, COND_TOTAL)}%に上ります。IBJは、結婚相談所ではプロフィールやお見合い写真を参考にお相手を探すと案内しています。相手に求める条件を整理しておくと、お見合いの申し込み先を選ぶ際の基準になります。お見合いで確認する事項は<Link href="/knowledge/omiai-shitsumon/" className={lnk}>お見合いで聞くこと・控える話題</Link>で紹介しています。
            </p>
            <p className={src}>出典：<a href={WP_R4_URL} {...ext}>内閣府男女共同参画局「令和4年版 男女共同参画白書」特集 特−44図</a>（CSV。出典調査は令和3年度「人生100年時代における結婚・仕事・収入に関する調査」）、<a href={JNFS17_DATA_URL} {...ext}>第17回出生動向基本調査 掲載グラフのデータ</a>（図表3-3。男性・度数から割合を計算）。{CHECKED}確認。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>結婚したいが相手を探す行動をしていない男性の理由</h2>
          <div className={body}>
            <p>
              こども家庭庁の調査では、結婚の意思があり交際相手がいない未婚者のうち、結婚も視野に入れた相手を見つける行動を「あまりしていない」「全くしていない」人に、その理由を1つだけたずねています。25歳以上の未婚男性の回答は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[260px]`}>行動をしていない理由（1つ選択）</th><th className={th}>25〜34歳男性（1,698人）</th><th className={th}>35〜39歳男性（1,207人）</th></tr></thead>
                <tbody>
                  {noAction.map((r) => (
                    <tr key={r.r} className="border-t border-[#E5DCCF]"><td className={td}>{r.r}</td><td className={`${td} font-medium`}>{r.m2534}%</td><td className={td}>{r.m3539}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              25〜34歳・35〜39歳の未婚男性で最も多い理由は「自分のスペック（給料や学歴など）に自信がないから」（15.8%・19.6%）で、「婚活が面倒だから」（14.6%・15.7%）が続きます。「結婚相手とは自然に出会いたいと思っているから」は6.0%・5.5%にとどまりました。この設問は交際を望まない理由をたずねたものではありませんが、結婚の意思があっても行動に移していない男性の事情を示しています。
            </p>
            <p className={src}>出典：<a href={CFA_URL} {...ext}>こども家庭庁 最終報告サマリ</a> 21頁（SQ9。対象は未婚で「結婚はしたい」「交際相手がいない」「結婚も視野に入れた相手を見つける行動をしていない」と回答した人）。25〜34歳男性で選択割合が6%以上の9項目を掲載しています。{CHECKED}確認。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>恋愛を経ずに結婚する方法：見合い結婚の割合と交際期間</h2>
          <div className={body}>
            <p>
              出生動向基本調査では、夫婦が知り合ったきっかけのうち「見合いで（親せき・上役などの紹介も含む）」と「結婚相談所で（オンラインを含む）」を合わせて「見合い結婚」と分類しています。2020〜24年に結婚した初婚どうしの夫婦では、恋愛結婚が71.4%、ネットを通じた結婚が18.6%、見合い結婚が8.9%でした。2025年調査の夫婦が知り合ったきっかけでは、「結婚相談所で」が7.7%、「見合いで」が1.1%です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[180px]`}>結婚の形態（2025年調査）</th><th className={th}>平均交際期間</th><th className={th}>夫の平均知り合い年齢</th><th className={th}>夫の平均初婚年齢</th><th className={th}>客体数</th></tr></thead>
                <tbody>
                  {process.map((r) => (
                    <tr key={r.k} className="border-t border-[#E5DCCF]"><td className={td}>{r.k}</td><td className={`${td} font-medium`}>{r.period}年</td><td className={td}>{r.husbandMeet}歳</td><td className={td}>{r.husbandMarry}歳</td><td className={td}>{r.n}組</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              見合い結婚の平均交際期間は1.81年で、恋愛結婚の5.52年の約3分の1です（当サイト計算：5.52÷1.81＝3.05倍）。見合い結婚の夫は平均31.23歳で相手と知り合い、33.00歳で初婚に至っています。見合い結婚の客体数は48組と少ないため、平均値は目安としてご覧ください。第16回調査（2021年）の値と推移は<Link href="/knowledge/miai-renai/" className={lnk}>お見合い結婚と恋愛結婚の割合</Link>、交際期間の分布は<Link href="/knowledge/kousai-kikan/" className={lnk}>結婚までの交際期間の平均</Link>で整理しています。
            </p>
            <p className={src}>出典：<a href={JNFS17_DATA_URL} {...ext}>第17回出生動向基本調査 掲載グラフのデータ</a>（図表5-1・5-2・5-3）、<a href={JNFS17_PDF_URL} {...ext}>結果の概要（PDF）</a> p.57〜58。{CHECKED}確認。対象は調査時点より過去5年間に結婚した初婚どうしの夫婦です。同調査の注では、自由記述の「街コン」は「結婚相談所で」に分類されています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>結婚相談所の交際の仕組み</h2>
          <div className={body}>
            <p>結婚相談所での交際は、一般的な恋愛と異なり、期間の目安と担当者の関与が定められています。IBJは公式サイトで次のように案内しています。</p>
            <ul className="space-y-2.5">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>お見合い</strong>：申し込みが成立すると、双方の結婚相談所の婚活カウンセラーが日時と場所を調整します。ホテルのラウンジなどで約1時間、結婚を前提に1対1で話します。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>仮交際（プレ交際）</strong>：相性を確かめるための交際期間で、期間は1ヶ月～1ヶ月半が目安です。複数の相手と同時に交際することもできます。連絡の取り方やデートの服装について、カウンセラーから助言を受けられます。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>真剣交際</strong>：相手を一人に絞り、結婚を前提に交際します。期間は仮交際終了から1ヶ月半～2ヶ月が目安です。相手に言いづらいことは、カウンセラーを通じて確認できます。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>成婚</strong>：IBJは、結婚に向けて二人の意思が固まり婚約したことを成婚としています。2025年に成婚した19,112名の代表的な成婚者像は、男性35歳・在籍日数276日・交際日数125日で、在籍期間の中央値は男性約9.2ヶ月と公表されています。</span></li>
            </ul>
            <p>
              交際の開始から婚約までに期限の目安があり、連絡や意思確認の一部を担当者が仲介する点が、恋愛を経る出会いとの違いです。ただし、交際期間の目安や同時交際のルールは連盟・相談所によって異なります。各社のルールは<Link href="/knowledge/kari-kousai-kakunin/" className={lnk}>仮交際で確認すること</Link>と<Link href="/knowledge/shinken-kousai/" className={lnk}>真剣交際とは</Link>で比較しています。
            </p>
            <p className={src}>出典：<a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a>、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（2025年実績）。{CHECKED}確認。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>結婚相談所を検討する場合の確認点</h2>
          <div className={body}>
            <ul className="space-y-2.5">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>交際中の助言の範囲</strong>：交際経験がない場合や恋愛に負担を感じる場合は、デートの進め方や連絡の頻度について、担当者がどの程度助言するかを無料相談で確認することをおすすめします。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>入会の条件</strong>：IBJは入会資格を「18歳以上の独身男女、男性は一定所得を有している方」とし、入会の際には独身証明書が必要と案内しています（<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>、{CHECKED}確認）。恋愛経験の有無は入会資格に含まれていません。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>費用の総額</strong>：入会金・月会費・お見合い料・成婚料の合計は相談所によって大きく異なります。各社の公式料金は<Link href="/knowledge/cost/" className={lnk}>結婚相談所の料金比較</Link>に掲載しています。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>活動の流れ</strong>：入会からお見合い・交際・成婚までの手順は<Link href="/knowledge/flow/" className={lnk}>結婚相談所の入会から成婚までの流れ</Link>で紹介しています。</span></li>
            </ul>
            <p className={src}>※料金や交際のルールは変更されることがあるため、ご利用前に各社の公式サイトにて最新情報をご確認ください。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>交際を望まない理由</strong>：第17回出生動向基本調査の結果の概要とグラフデータには、交際を望まない理由の集計は掲載されていませんでした。本ページでは、こども家庭庁の調査の「相手を見つける行動をしていない理由」を参考として掲載しています。</li>
              <li><strong>交際の希望と結婚の意思のクロス集計</strong>：2025年調査の概要・グラフデータ、e-Stat に掲載されている2021年調査の独身者調査のうち「結婚の意思」「異性との交際」の分類の表（{CHECKED}時点）では、男性について両者を掛け合わせた表を確認できませんでした。重なりは最小値のみを計算しています。</li>
              <li><strong>こども家庭庁の調査の男性だけの結婚意思別の値</strong>：「結婚はしたい」と回答した人の意識（Q31）は、最終報告サマリでは男女計のみ公表されています。</li>
              <li><strong>結婚相談所で成婚した男性の恋愛経験</strong>：恋愛経験のない男性が結婚相談所で成婚した割合を示す公表データは確認できませんでした。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kekkon-fuan-dansei/" className={pill}>結婚できる気がしない男性へ</Link>
            <Link href="/knowledge/20s-dansei/" className={pill}>20代男性の婚活</Link>
            <Link href="/knowledge/miai-renai/" className={pill}>お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間の平均</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className={pill}>仮交際で確認すること</Link>
            <Link href="/knowledge/shinken-kousai/" className={pill}>真剣交際とは</Link>
            <Link href="/knowledge/omiai-shitsumon/" className={pill}>お見合いで聞くこと</Link>
            <Link href="/knowledge/konkatsu-umakuikanai-dansei/" className={pill}>婚活がうまくいかない30代男性へ</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金比較</Link>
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

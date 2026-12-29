import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, oneYearTotal, yen } from "@/data/fees";

// 数値はすべて一次統計・公式公表値から転記・計算（2026-12-15 確認）。
// ■ 出生動向基本調査（未婚男性の意識）
// ・国立社会保障・人口問題研究所「第17回出生動向基本調査（結婚と出産に関する全国調査）結果の概要」（2025年6月実施・2026年9月11日公表）
//   概要ページ https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html （独身者調査 有効票数6,756票・有効回収率42.7%）
//   結果の概要 PDF https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf （「結婚したいが結婚できない」の記述は p.11〈第Ⅰ部の概観〉）
//   グラフデータ https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html の CSV（cp932）。いずれも「男性」の第16回(2021)・第17回(2025)の行を転記。
//   ・図表1-1（17GaiyoBaseData/JNFS17gaiyoFigure1-1.csv）18〜34歳未婚者の生涯の結婚意思。列：調査回・性別・生涯の結婚意思・度数・割合
//     男性 いずれ結婚するつもり 81.4%→75.1%、一生結婚するつもりはない 17.3%→24.0%（第17回 度数403）
//   ・図表1-2（同1-2.csv）年齢別「いずれ結婚するつもり」と「一生結婚するつもりはない（これまでに「いずれ結婚するつもり」と思ったことはない）」の割合
//   ・図表1-5（同1-5.csv）「結婚の利点」「独身生活の利点」が「利点がある」割合
//   ・図表1-6（同1-6.csv）各「結婚の利点」の選択割合（総数＝未婚男性全体 第16回2,033・第17回1,676）
//   ・図表1-8（同1-8.csv）一年以内に結婚するとした場合の障害が「障害になることがある」割合
//   ・図表1-9（同1-9.csv）各「結婚の障害」の選択割合（未婚者全体に対する割合）
//   ・図表1-10（同1-10.csv）25〜34歳の「独身でいる理由」の選択割合（未婚者全体に対する割合。総数 第16回1,031・第17回890）
//   ・図表1-11（同1-11.csv）「一生結婚するつもりはない」男性のうち「いずれ結婚するつもり」に変わる可能性「あると思う」「あるかもしれない」
//     第17回 9.9+29.8=39.7%、第16回 9.7+34.2=43.9%（当サイトが2区分を合計。概要本文は「4割程度」）
//   ・図表1-12（同1-12.csv）変わる場合の理由（男性・第17回 客体数237）
//   ・図表2-1（同2-1.csv）恋人または婚約者がいる割合（「恋人または婚約者がいる（再掲）」行）
//   ・図表2-2（同2-2.csv）交際相手（異性の友人・恋人・婚約者）なし－交際を望む／望まない の割合
//   ・図表2-3（同2-3.csv）異性との交際経験（恋人として交際）なし の割合
//   ・図表13-2（同13-2.csv）35〜49歳未婚男性の生涯の結婚意思、図表13-3（同13-3.csv）35〜49歳の恋人または婚約者がいる割合
// ■ 国勢調査（未婚男性の人数・割合）
// ・令和7年（2025年）国勢調査 人口等基本集計【不詳補完値】第4-1表「男女、年齢（各歳）、配偶関係、国籍総数か日本人別人口及び平均年齢（15歳以上）」
//   e-Stat statInfId=000040506664（file-download?statInfId=000040506664&fileKind=0 で xlsx）。全国・国籍総数・男 の「総数」「未婚」「配偶関係「不詳」」行、25〜49歳の各歳列。
//   5歳階級は各歳を合算し、未婚率＝未婚÷（総数−配偶関係「不詳」）×100 を当サイトで計算。
//   25〜29歳 2,566,911÷(3,330,331−20)=77.1%、30〜34歳 1,761,319÷(3,273,933−11)=53.8%、35〜39歳 1,430,329÷(3,426,488−7)=41.7%、
//   40〜44歳 1,302,630÷(3,790,372−13)=34.4%、45〜49歳 1,307,782÷(4,268,249−4)=30.6%。
//   （「不詳」の「-」は0として計算）
// ・同 第4-2表（配偶関係別構成比）e-Stat statInfId=000040506665。各歳の未婚の割合（男 25歳88.8933・30歳60.56195・35歳45.60762・40歳36.83456・45歳31.70217・50歳29.67929）が
//   第4-1表からの計算値と一致することを確認。
// ■ 人口動態統計（年齢別の初婚件数）
// ・厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 第1表「婚姻件数，届出時の年齢（各歳）・夫－妻・初婚－再婚別」
//   令和7年（2025年）＝e-Stat statInfId=000040503822（fileKind=1 で CSV、cp932）、令和6年（2024年）＝statInfId=000040320546（同）。取得列：夫－初婚。
//   2025年 夫の初婚 総数403,606。5歳階級（各歳の合算）：25〜29歳178,875、30〜34歳102,119、35〜39歳42,729、40〜44歳18,090、45〜49歳7,951。
//   30歳以上 179,066（44.4%）、35歳以上 76,947（19.1%）、40歳以上 34,218（40〜79歳の各歳34,124＋80歳以上94。8.5%）。
//   2024年 夫の初婚 総数398,426、40歳以上 35,472（35,383＋80歳以上89。8.9%）。
//   未婚男性100人あたりの年間初婚件数（当サイト計算）＝2025年の5歳階級の夫の初婚件数÷令和7年国勢調査の同じ5歳階級の未婚男性数×100
//   25〜29歳 6.97、30〜34歳 5.80、35〜39歳 2.99、40〜44歳 1.39、45〜49歳 0.61（約14人・17人・33人・72人・164人に1人）。
//   届出時の年齢（暦年）と国勢調査の年齢（10月1日現在）の違い、人口動態統計は日本における日本人の婚姻（夫が外国人の婚姻を含む）で国勢調査は国籍総数である点を考慮していない目安。
// ■ 結婚相談所の費用
// ・当サイト data/fees.ts（各社の公式料金の実査値。各社の確認日は FEE_CHECKED）から oneYearTotal()（初期費用＋月会費×12＋成婚料）で計算。値は本ページで動的に算出。
//   スマリッジ（smartread）は2026-12-15時点でも公式サイト https://s-marriage.jp/ に不正アクセス対応のためサービスを一時停止している旨の告知があるため除外。
//   2026-12-15 時点の data/fees.ts では 21社・最小177,400円（セブン結婚相談所）・最大807,400円（IBJメンバーズ）・中央値422,400円。
// ■ 結婚相談所の入会条件
// ・IBJ「よくある質問」https://www.ibjapan.com/faq/ 〈サービス入会について〉入会資格「18歳以上の独身男女、男性は一定所得を有している方」、入会の際は独身証明書が必要（2026-12-15 確認）。
// ■ 確認できなかったこと
// ・「結婚できる気がしない」と感じている人の割合そのものを調べた公的統計は確認できなかった。本ページは結婚意思・独身の理由・交際状況で代替して示している。
// ・出生動向基本調査の「独身でいる理由」は25〜34歳の一括値のみ公表されており、35歳以上の値は概要・グラフデータでは確認できなかった。

const CHECKED = "2026年12月15日";
const JNFS17_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const JNFS17_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const JNFS17_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const ESTAT_R7_41_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506664";
const ESTAT_R7_42_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506665";
const ESTAT_2025_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040503822";
const ESTAT_2024_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040320546";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const lnk = "text-[#A08447] underline";

// 出生動向基本調査 図表1-2・13-2（男性・%）。never＝「一生結婚するつもりはない」のうち、これまでも「いずれ結婚するつもり」と思ったことはない人
const intent = [
  { age: "18〜19歳", y21: "84.4", y25: "80.6", n21: "7.3", n25: "14.7" },
  { age: "20〜24歳", y21: "85.4", y25: "79.7", n21: "8.3", n25: "14.3" },
  { age: "25〜29歳", y21: "83.1", y25: "75.7", n21: "9.8", n25: "17.1" },
  { age: "30〜34歳", y21: "70.8", y25: "65.2", n21: "16.8", n25: "22.7" },
  { age: "35〜49歳", y21: "60.1", y25: "49.6", n21: "—", n25: "—" },
];

// 出生動向基本調査 図表1-10（25〜34歳の未婚男性全体に対する選択割合・%）
const reasons = [
  { r: "適当な相手にまだめぐり会わないから", y21: "43.3", y25: "39.2" },
  { r: "独身の自由さや気楽さを失いたくないから", y21: "26.6", y25: "24.7" },
  { r: "結婚する必要性をまだ感じないから", y21: "25.8", y25: "22.9" },
  { r: "結婚資金が足りないから", y21: "23.1", y25: "22.4" },
  { r: "今は、趣味や娯楽を楽しみたいから", y21: "22.4", y25: "21.3" },
  { r: "異性とうまくつき合えないから", y21: "20.0", y25: "18.2" },
  { r: "今は、仕事（または学業）にうちこみたいから", y21: "14.3", y25: "11.7" },
  { r: "結婚生活のための住居のめどがたたないから", y21: "5.2", y25: "7.0" },
  { r: "（参考）一生結婚するつもりはない・意思不詳", y21: "22.3", y25: "29.1" },
];

// 出生動向基本調査 図表1-9（18〜34歳の未婚男性全体に対する選択割合・%）
const barriers = [
  { r: "結婚資金（挙式や新生活の準備のための費用）", y21: "38.7", y25: "34.5" },
  { r: "結婚生活のための住居", y21: "18.4", y25: "20.6" },
  { r: "職業や仕事上の問題", y21: "12.5", y25: "11.8" },
  { r: "学校や学業上の問題", y21: "11.3", y25: "9.5" },
  { r: "親の承諾", y21: "8.3", y25: "5.1" },
  { r: "年齢上のこと", y21: "3.8", y25: "3.5" },
];

// 出生動向基本調査 図表2-1・2-2・2-3・13-3（男性・%）
const dating = [
  { age: "18〜34歳（総数）", lover21: "21.1", lover25: "19.6", want25: "32.8", notWant25: "35.7", never25: "42.3" },
  { age: "25〜29歳", lover21: "26.1", lover25: "23.9", want25: "33.6", notWant25: "31.5", never25: "42.3" },
  { age: "30〜34歳", lover21: "14.2", lover25: "11.6", want25: "35.1", notWant25: "40.2", never25: "40.5" },
  { age: "35〜39歳", lover21: "10.8", lover25: "8.1", want25: "—", notWant25: "—", never25: "—" },
  { age: "40〜44歳", lover21: "7.8", lover25: "6.6", want25: "—", notWant25: "—", never25: "—" },
  { age: "45〜49歳", lover21: "7.3", lover25: "6.5", want25: "—", notWant25: "—", never25: "—" },
];

// 出生動向基本調査 図表1-6（18〜34歳の未婚男性全体に対する選択割合・%）
const merits = [
  { r: "自分の子どもや家族をもてる", y21: "31.1", y25: "27.0" },
  { r: "精神的な安らぎの場が得られる", y21: "33.8", y25: "27.0" },
  { r: "現在愛情を感じている人と暮らせる", y21: "14.9", y25: "15.9" },
  { r: "社会的信用を得たり、周囲と対等になれる", y21: "8.9", y25: "11.2" },
  { r: "親を安心させたり周囲の期待にこたえられる", y21: "13.4", y25: "10.9" },
  { r: "経済的に余裕がもてる", y21: "8.4", y25: "7.0" },
  { r: "生活上便利になる", y21: "5.9", y25: "3.6" },
];

// 国勢調査（令和7年・不詳補完値 第4-1表）の未婚男性数と、人口動態統計（2025年・婚姻 第1表）の夫の初婚件数。5歳階級は各歳の合算
type AgeRow = { age: string; total: number; unknown: number; single: number; first: number };
const ageRows: AgeRow[] = [
  { age: "25〜29歳", total: 3330331, unknown: 20, single: 2566911, first: 178875 },
  { age: "30〜34歳", total: 3273933, unknown: 11, single: 1761319, first: 102119 },
  { age: "35〜39歳", total: 3426488, unknown: 7, single: 1430329, first: 42729 },
  { age: "40〜44歳", total: 3790372, unknown: 13, single: 1302630, first: 18090 },
  { age: "45〜49歳", total: 4268249, unknown: 4, single: 1307782, first: 7951 },
];
const HUSBAND_FIRST_2025 = 403606;
const HUSBAND_30PLUS_2025 = 179066;
const HUSBAND_35PLUS_2025 = 76947;
const HUSBAND_40PLUS_2025 = 34218;
const HUSBAND_FIRST_2024 = 398426;
const HUSBAND_40PLUS_2024 = 35472;

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);
const mikonRate = (r: AgeRow) => pct(r.single, r.total - r.unknown);
const per100 = (r: AgeRow) => ((r.first / r.single) * 100).toFixed(1);
const oneIn = (r: AgeRow) => Math.round(r.single / r.first);

// スマリッジは2026-12-15時点で公式サイトにサービス一時停止の告知があるため除外
const totals = FEES.filter((f) => f.slug !== "smartread")
  .map((f) => oneYearTotal(f.slug))
  .filter((n): n is number => n !== null)
  .sort((a, b) => a - b);
const median = (xs: number[]) => (xs.length % 2 ? xs[(xs.length - 1) / 2] : (xs[xs.length / 2 - 1] + xs[xs.length / 2]) / 2);

const r3034 = ageRows[1];
const r4044 = ageRows[3];

export const metadata: Metadata = {
  title: "結婚できる気がしない男性へ｜未婚男性の75.1%は結婚の意思あり・独身の理由と年齢別の初婚を統計で確認【2025年調査】",
  description:
    "第17回出生動向基本調査（2025年）では、18〜34歳の未婚男性の75.1%が「いずれ結婚するつもり」と回答しています（前回81.4%）。独身でいる理由、交際相手の有無、年齢別の未婚率と初婚件数を公的統計で整理しています。",
  alternates: { canonical: "/knowledge/kekkon-fuan-dansei/" },
};

const faqs = [
  {
    q: "「結婚できる気がしない」と感じている男性はどのくらいいますか？",
    a: "「結婚できる気がしない」と感じている人の割合そのものを調べた公的統計は、当サイトでは確認できませんでした。関連する値として、第17回出生動向基本調査（2025年）では、25〜34歳の未婚男性の39.2%が独身でいる理由に「適当な相手にまだめぐり会わないから」、18.2%が「異性とうまくつき合えないから」を選んでいます。18〜34歳の未婚男性のうち、交際相手がおらず交際を望んでいる人は32.8%でした。",
  },
  {
    q: "何歳までなら結婚できますか？",
    a: "統計から個人が何歳まで結婚できるかを判断することはできません。参考として、2025年の人口動態統計で初婚した男性（夫）403,606人のうち、30歳以上は44.4%、40歳以上は8.5%でした。未婚男性100人あたりの1年間の初婚件数を当サイトで計算すると、30〜34歳は5.8件、40〜44歳は1.4件で、年齢が上がるほど低くなります。",
  },
  {
    q: "結婚資金が足りないと結婚は難しいですか？",
    a: "第17回出生動向基本調査では、25〜34歳の未婚男性の22.4%が独身でいる理由に「結婚資金が足りないから」を選び、18〜34歳の未婚男性の34.5%が一年以内に結婚する場合の障害として「結婚資金」を挙げています。いずれも前回（2021年）より低下しています。資金の不安を感じている人は少なくありませんが、どの程度の資金が必要かは結婚式の有無や住まいによって異なります。",
  },
  {
    q: "交際経験がない未婚男性はどのくらいいますか？",
    a: "第17回出生動向基本調査では、恋人として異性と交際した経験がない未婚男性は、18〜34歳全体で42.3%（前回37.7%）、25〜29歳で42.3%、30〜34歳で40.5%でした。交際経験がない未婚男性は、30代前半でも未婚男性のおよそ4割を占めています。",
  },
  {
    q: "結婚相談所に入会すれば結婚できますか？",
    a: "入会すれば結婚できるという保証はありません。結婚相談所が公表する成婚率は、相談所ごとに定義と分母が異なり、そのままでは比較できません。入会を検討する場合は、費用の総額、入会できる年齢と収入の条件、在籍期間の目安、途中解約時の返金条件を、無料相談や公式サイトで確認することをおすすめします。",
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
  headline: "結婚できる気がしない男性へ｜未婚男性の75.1%は結婚の意思あり・独身の理由と年齢別の初婚を統計で確認【2025年調査】",
  description:
    "第17回出生動向基本調査（2025年）の未婚男性の結婚意思・独身でいる理由・交際状況・結婚の利点と、令和7年国勢調査・人口動態統計の年齢別の未婚率と初婚件数を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kekkon-fuan-dansei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚できる気がしない男性の現状", item: "https://mu-su-bi-ba.com/knowledge/kekkon-fuan-dansei/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeKekkonFuanDansei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚できる気がしない男性の現状" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚できる気がしない男性へ｜未婚男性の75.1%は結婚の意思あり・独身の理由と年齢別の初婚を統計で確認【2025年調査】
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（数値は同日に国立社会保障・人口問題研究所、e-Stat（総務省統計局・厚生労働省）の公表資料で確認。割合・比率の一部は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結婚の意思はあっても相手と出会えていない未婚男性が多く、年齢が上がるほど初婚の比率は下がります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>第17回出生動向基本調査（2025年）では、18〜34歳の未婚男性の<strong>75.1%</strong>が「いずれ結婚するつもり」と回答しました（前回2021年は81.4%）。「一生結婚するつもりはない」は24.0%（前回17.3%）に増えています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>25〜34歳の未婚男性が独身でいる理由で最も多いのは<strong>「適当な相手にまだめぐり会わないから」（39.2%）</strong>で、「結婚資金が足りないから」（22.4%）、「異性とうまくつき合えないから」（18.2%）が続きます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>18〜34歳の未婚男性のうち、恋人または婚約者がいるのは<strong>19.6%</strong>です。交際相手がおらず交際を望んでいる人は32.8%、交際経験がない人は42.3%でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年に初婚した男性の<strong>{pct(HUSBAND_30PLUS_2025, HUSBAND_FIRST_2025)}%が30歳以上</strong>、{pct(HUSBAND_40PLUS_2025, HUSBAND_FIRST_2025)}%が40歳以上でした。未婚男性100人あたりの年間初婚件数は、30〜34歳で{per100(r3034)}件、40〜44歳で{per100(r4044)}件です（当サイト計算）。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/60 mt-4 leading-relaxed">「結婚できる気がしない」と感じている人の割合を直接調べた公的統計は、当サイトでは確認できませんでした。本ページでは、結婚の意思・独身でいる理由・交際の状況・年齢別の初婚件数から現状を示しています。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">未婚男性の結婚の意思（2021年と2025年の比較）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国立社会保障・人口問題研究所の第17回出生動向基本調査は、2025年6月に全国の18歳以上55歳未満の独身者を対象に実施され、2026年9月11日に結果の概要が公表されました。未婚男性のうち「いずれ結婚するつもり」と回答した割合を、年齢別に前回（第16回・2021年）と比較すると次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢（未婚男性）</th><th className={th}>いずれ結婚するつもり 2021年</th><th className={th}>同 2025年</th><th className={th}>これまでも結婚するつもりはなかった 2021年</th><th className={th}>同 2025年</th></tr></thead>
                <tbody>
                  {intent.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.y21}%</td><td className={`${td} font-medium`}>{r.y25}%</td><td className={td}>{r.n21 === "—" ? "—" : `${r.n21}%`}</td><td className={`${td} font-medium`}>{r.n25 === "—" ? "—" : `${r.n25}%`}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「いずれ結婚するつもり」の割合は、すべての年齢層で前回より低下しました。35〜49歳の未婚男性では49.6%（前回60.1%）で、「一生結婚するつもりはない」（49.6%）と同じ割合になっています。右の2列は、「一生結婚するつもりはない」と回答した人のうち、これまでも「いずれ結婚するつもり」と思ったことはない人の割合で、30〜34歳では22.7%でした（35〜49歳は公表資料に区分がありません）。
            </p>
            <p>
              同研究所は結果の概要の中で、結婚の障害となる経済的な問題や仕事上の問題、異性との交際の困難を抱える一部の未婚者が、「結婚したいが結婚できない」という捉え方から「一生結婚するつもりはない」との考えを持つに至ったと考えられる状況も見られる、と説明しています。
            </p>
            <p>
              一方で、「一生結婚するつもりはない」と回答した18〜34歳の未婚男性に今後の変化をたずねると、「いずれ結婚するつもり」に変わる可能性が「あると思う」（9.9%）・「あるかもしれない」（29.8%）を合わせて39.7%でした（当サイトが2区分を合計。前回は43.9%）。変わる場合の理由（3つまで選択）は、「結婚したいと思う相手が現れる」65.0%、「収入や貯蓄が増える」56.1%、「自分や家族の個人的事情が変わる」32.5%、「異性と出会う機会が増える」27.8%の順でした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JNFS17_URL} {...ext}>国立社会保障・人口問題研究所「第17回出生動向基本調査（結婚と出産に関する全国調査）結果の概要」</a>（2026年9月11日公表）、<a href={JNFS17_PDF_URL} {...ext}>結果の概要（PDF）</a> p.11、<a href={JNFS17_DATA_URL} {...ext}>掲載グラフのデータ</a>（図表1-1・1-2・1-11・1-12・13-2）。{CHECKED}確認。独身者調査の有効回収率は42.7%です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">未婚男性が独身でいる理由と結婚の障害</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              同調査では、「いずれ結婚するつもり」と回答した未婚者に独身でいる理由をたずね、「一生結婚するつもりはない」と回答した人も含めた未婚者全体に対する割合を公表しています。複数回答のため、合計は100%を超えます。年齢は25〜34歳の一括値のみ公表されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>独身でいる理由（25〜34歳の未婚男性）</th><th className={th}>2021年</th><th className={th}>2025年</th></tr></thead>
                <tbody>
                  {reasons.map((r) => (
                    <tr key={r.r} className="border-t border-[#E5DCCF]"><td className={td}>{r.r}</td><td className={td}>{r.y21}%</td><td className={`${td} font-medium`}>{r.y25}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「適当な相手にまだめぐり会わないから」は39.2%で最も多いものの、前回の43.3%から低下しました。同時に「一生結婚するつもりはない・意思不詳」が22.3%から29.1%に増えています。同研究所は、交際に関わる困難が結婚意欲の低下に結びついた可能性も考えられると説明しています。女性の値との比較は<Link href="/knowledge/30sai/" className={lnk}>30歳で結婚できないと感じたら</Link>のページに掲載しています。
            </p>
            <p>「いずれ結婚するつもり」と回答した人に、一年以内に結婚するとした場合の障害をたずねた結果（18〜34歳の未婚男性全体に対する割合）は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚の障害（18〜34歳の未婚男性）</th><th className={th}>2021年</th><th className={th}>2025年</th></tr></thead>
                <tbody>
                  {barriers.map((r) => (
                    <tr key={r.r} className="border-t border-[#E5DCCF]"><td className={td}>{r.r}</td><td className={td}>{r.y21}%</td><td className={`${td} font-medium`}>{r.y25}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「障害になることがある」と回答した未婚男性は48.1%（前回53.0%）でした。具体的な障害では「結婚資金」が34.5%で最も多く、「結婚生活のための住居」は前回の18.4%から20.6%に増えています。年収と結婚の関係については、<Link href="/knowledge/income-male-300/" className={lnk}>年収300万円の男性の婚活</Link>のページで就業構造基本調査の値を整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JNFS17_DATA_URL} {...ext}>第17回出生動向基本調査 結果の概要 掲載グラフのデータ</a>（図表1-8・1-9・1-10。男性の値）。{CHECKED}確認。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">未婚男性の交際の状況</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢（未婚男性）</th><th className={th}>恋人・婚約者がいる 2021年</th><th className={th}>同 2025年</th><th className={th}>交際相手なし・交際を望む 2025年</th><th className={th}>交際相手なし・交際を望まない 2025年</th><th className={th}>交際経験なし 2025年</th></tr></thead>
                <tbody>
                  {dating.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.lover21}%</td><td className={`${td} font-medium`}>{r.lover25}%</td><td className={td}>{r.want25 === "—" ? "—" : `${r.want25}%`}</td><td className={td}>{r.notWant25 === "—" ? "—" : `${r.notWant25}%`}</td><td className={td}>{r.never25 === "—" ? "—" : `${r.never25}%`}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              恋人または婚約者がいる未婚男性の割合は、25〜29歳の23.9%から30〜34歳の11.6%、40代では6%台へと、年齢が上がるほど低くなります。30〜34歳の未婚男性では、交際相手がおらず交際を望んでいる人が35.1%、交際相手がおらず交際を望んでいない人が40.2%でした。
            </p>
            <p>
              恋人として異性と交際した経験がない未婚男性は、18〜34歳全体で42.3%（前回37.7%）、30〜34歳で40.5%（前回36.5%）です。交際相手がいない状態や交際経験がない状態は、統計上は未婚男性の中で少数ではありません。結婚した夫婦が出会った年齢や交際期間の分布は、<Link href="/knowledge/deai-nenrei/" className={lnk}>結婚相手と出会った年齢</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JNFS17_DATA_URL} {...ext}>第17回出生動向基本調査 結果の概要 掲載グラフのデータ</a>（図表2-1・2-2・2-3・13-3。男性の値）。{CHECKED}確認。交際相手は異性の友人・恋人・婚約者を指します。35〜49歳は交際の希望・交際経験の値が公表資料にないため「—」としています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">未婚男性が考える結婚の利点</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              18〜34歳の未婚男性のうち、結婚に「利点がある」と回答した人は56.3%で、前回の63.3%から低下しました。独身生活に「利点がある」と回答した人は85.4%（前回84.1%）でした。具体的な結婚の利点の選択割合（未婚男性全体に対する割合）は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚の利点（18〜34歳の未婚男性）</th><th className={th}>2021年</th><th className={th}>2025年</th></tr></thead>
                <tbody>
                  {merits.map((r) => (
                    <tr key={r.r} className="border-t border-[#E5DCCF]"><td className={td}>{r.r}</td><td className={td}>{r.y21}%</td><td className={`${td} font-medium`}>{r.y25}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の男性では、「自分の子どもや家族をもてる」と「精神的な安らぎの場が得られる」がともに27.0%で最も多く選ばれました。「現在愛情を感じている人と暮らせる」「社会的信用を得たり、周囲と対等になれる」は前回より増えています。結婚に何を求めるかを整理しておくと、相手に求める条件を考える際の手がかりになります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JNFS17_DATA_URL} {...ext}>第17回出生動向基本調査 結果の概要 掲載グラフのデータ</a>（図表1-5・1-6。男性の値）。{CHECKED}確認。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢別の未婚率と、その年齢で初婚した男性の数</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和7年（2025年）国勢調査の未婚男性の人数と、2025年の人口動態統計の初婚件数（夫・届出時の年齢）を5歳ごとに並べ、未婚男性100人あたりで1年間に何件の初婚があったかを当サイトで計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢（男性）</th><th className={th}>未婚率（2025年）</th><th className={th}>未婚男性の人数</th><th className={th}>初婚件数（2025年）</th><th className={th}>未婚男性100人あたりの初婚件数</th></tr></thead>
                <tbody>
                  {ageRows.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{mikonRate(r)}%</td><td className={td}>{fmt(r.single)}人</td><td className={td}>{fmt(r.first)}件</td><td className={`${td} font-medium`}>{per100(r)}件（約{oneIn(r)}人に1人）</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              30〜34歳の男性の未婚率は{mikonRate(r3034)}%で、未婚男性100人あたりの年間初婚件数は{per100(r3034)}件でした。40〜44歳では未婚率{mikonRate(r4044)}%に対し{per100(r4044)}件で、年齢が上がるほど1年間に初婚する人の比率は低くなります。一方、2025年に初婚した男性{fmt(HUSBAND_FIRST_2025)}人のうち、30歳以上は{fmt(HUSBAND_30PLUS_2025)}人（{pct(HUSBAND_30PLUS_2025, HUSBAND_FIRST_2025)}%）、35歳以上は{fmt(HUSBAND_35PLUS_2025)}人（{pct(HUSBAND_35PLUS_2025, HUSBAND_FIRST_2025)}%）、40歳以上は{fmt(HUSBAND_40PLUS_2025)}人（{pct(HUSBAND_40PLUS_2025, HUSBAND_FIRST_2025)}%）でした。2024年の40歳以上の割合は{pct(HUSBAND_40PLUS_2024, HUSBAND_FIRST_2024)}%です。
            </p>
            <p>
              この計算は、婚姻届を出した時点の年齢（暦年）と国勢調査の年齢（10月1日現在）の違いや、両統計の対象範囲（国籍）の違いを調整していない目安です。個人が結婚できるかどうかを示すものではありません。30歳単独の値は<Link href="/knowledge/30sai/" className={lnk}>30歳で結婚できないと感じたら</Link>、40代の再婚を含む婚姻の状況は<Link href="/knowledge/40s/" className={lnk}>40代の婚活の現状</Link>、未婚者の男女比は<Link href="/knowledge/mikon-danjohi/" className={lnk}>未婚者の男女比</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：総務省統計局「令和7年国勢調査 人口等基本集計【不詳補完値】」<a href={ESTAT_R7_41_URL} {...ext}>第4-1表</a>（全国・国籍総数・男。未婚率は未婚÷（総数−配偶関係「不詳」）で当サイトが計算し、<a href={ESTAT_R7_42_URL} {...ext}>第4-2表</a>の各歳の構成比と一致することを確認）、厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 第1表（<a href={ESTAT_2025_URL} {...ext}>令和7年</a>・<a href={ESTAT_2024_URL} {...ext}>令和6年</a>、夫－初婚）。{CHECKED}確認。5歳ごとの値は各歳の値を当サイトが合算したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所を使う場合の確認点</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>統計では、25〜34歳の未婚男性が独身でいる理由として「適当な相手にまだめぐり会わない」が最も多く選ばれています。出会いの機会を増やす方法の一つとして結婚相談所を検討する場合は、次の点を確認することをおすすめします。</p>
            <ul className="space-y-2.5">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>費用の総額</strong>：当サイトが公式サイトで料金を確認している相談所のうち、初期費用・月会費・成婚料をすべて公表している{totals.length}社で、1年で成婚退会した場合の総額（初期費用＋月会費×12か月＋成婚料）は{yen(totals[0])}〜{yen(totals[totals.length - 1])}、中央値は{yen(median(totals))}でした（当サイトの料金データから算出。集計時点でサービスを停止していたスマリッジは除いています）。結婚の障害として「結婚資金」を挙げる人が多いことから、活動費用と結婚後の資金を分けて見積もることをおすすめします。各社の内訳は<Link href="/knowledge/cost/" className={lnk}>結婚相談所の料金比較</Link>をご覧ください。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>入会の条件</strong>：IBJは、入会資格を「18歳以上の独身男女、男性は一定所得を有している方」とし、入会の際には独身証明書が必要と案内しています（<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>、{CHECKED}確認）。年齢や男性の年収に条件を設けている相談所もあるため、<Link href="/knowledge/nyukai-nenrei/" className={lnk}>結婚相談所に入会できる年齢</Link>と<Link href="/knowledge/income-male-300/" className={lnk}>年収300万円の男性の婚活</Link>もあわせてご確認ください。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>成婚率の表記</strong>：成婚率は相談所ごとに定義と分母が異なり、そのままでは比較できません。見方は<Link href="/knowledge/seikon-ritsu/" className={lnk}>成婚率の見方</Link>で解説しています。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>途中解約の条件</strong>：解約時の返金の計算方法は、相談所の規約によって異なります。法律上の扱いと各社の公表状況は<Link href="/knowledge/kaiyaku/" className={lnk}>結婚相談所の解約・返金</Link>で整理しています。</span></li>
            </ul>
            <p>
              交際経験がない場合は、お見合いの進め方や交際中の連絡方法について、担当者からどの程度の助言を受けられるかを無料相談で確認しておくと、入会後の活動を見通しやすくなります。入会からお見合い・交際・成婚までの流れは<Link href="/knowledge/flow/" className={lnk}>入会から成婚までの流れ</Link>で紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※料金や条件は変わることがあるため、ご利用前に各社の公式サイトにて最新情報をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/konkatsu-tettai-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婚活からの撤退と休会</Link>
            <Link href="/knowledge/youshi-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所で男性の容姿はどれくらい見られるか</Link>
            <Link href="/knowledge/wedding-planner/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">ウエディングプランナーの結婚と婚活</Link>
            <Link href="/knowledge/30sai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30歳で結婚できないと感じたら</Link>
            <Link href="/knowledge/40s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">40代の婚活の現状</Link>
            <Link href="/knowledge/mikon-danjohi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">未婚者の男女比</Link>
            <Link href="/knowledge/income-male-300/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収300万円の男性の婚活</Link>
            <Link href="/knowledge/deai-nenrei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相手と出会った年齢</Link>
            <Link href="/knowledge/renai-shitakunai-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">恋愛はしたくないが結婚したい男性の統計</Link>
            <Link href="/knowledge/wakamono-kekkon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">若者の結婚意思の推移（男女）</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と平均初婚年齢</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次資料から転記・集計（2026-12-14 確認）。
// ・平均知り合い年齢・平均初婚年齢・平均交際期間（第9回〜第17回、結婚形態別、小数第2位）：
//   国立社会保障・人口問題研究所『第17回出生動向基本調査 結果の概要』（令和8(2026)年9月公表）図表5-1、
//   同「結果の概要 掲載グラフの数値データ」JNFS17gaiyoFigure5-1.csv（列：調査回・対象・項目・知り合ったきっかけ・平均値・総数）。
//   例：第17回 妻24.79歳・夫26.19歳（知り合い）、妻29.18歳・夫30.60歳（初婚）、交際期間 全結婚4.47年・恋愛5.52年・見合い1.81年・ネット2.13年。
//   本文の1桁表示は当サイトが小数第2位を四捨五入したもの。形態別の動向（見合い・恋愛で若年化、ネットで上昇）は同 5.1 本文。
// ・知り合ったきっかけ（第17回：職場20.9%・友人20.2%・ネット20.2%・学校14.0%・結婚相談所7.7%、客体数570）：同 図表5-3、JNFS17gaiyoFigure5-3.csv。
// ・出会った年齢の分布（第16回・2021年。第17回の分布表は2026-12-14時点で e-Stat に未掲載、第17回の単純集計表 JNFS17C_FreqTable.html/.xlsx は404）：
//   e-Stat 第16回出生動向基本調査 夫婦調査「知り合い年齢・初婚年齢・交際期間」
//     表5-1-1-2 知り合い時の妻の年齢別、知り合ったきっかけ別、夫婦数 statInfId=000040094998（CSV fileKind=1）
//     表5-1-1-1 知り合い時の夫の年齢別、知り合ったきっかけ別、夫婦数 statInfId=000040094997（同。年齢「不詳」1組は除外）
//     列：知り合い時の年齢（満年齢・各歳）・知り合ったきっかけ・度数。年齢を5歳階級に合算し、構成比・累積・中央値・最頻値を当サイトが計算。
//     照合：満年齢＋0.5で求めた平均は妻24.86歳・夫26.44歳で、Figure5-1.csv の第16回の値（24.86・26.44）と一致。客体数 妻656・夫655 も一致。
//   婚約時の年齢：表5-1-2-2（妻）statInfId=000040095000、表5-1-2-1（夫）statInfId=000040094999。満年齢＋0.5で平均を当サイトが計算（妻28.57歳・夫30.12歳）。
//   結婚時の年齢別の交際期間：表5-1-3-2（妻）statInfId=000040095002、表5-1-3-1（夫）statInfId=000040095001。
//     列：結婚時の年齢・交際期間（満年数）・きっかけ・度数。結婚時の年齢を5歳階級（24歳以下・40歳以上はまとめ）に分け、
//     交際期間の満年数＋0.5の加重平均・3年未満の割合・見合い結婚の割合を当サイトが計算。全体の結婚年齢の平均（満年齢＋0.5）は妻29.12歳・夫30.72歳で図表5-1と一致。
// ・平均初婚年齢（2025年 夫31.0歳・妻29.7歳）：厚生労働省「令和7(2025)年人口動態統計月報年計（概数）の概況」結果の概要（本文と図表4-4）。
//   逆算の目安 31.0−4.47＝26.5歳、29.7−4.47＝25.2歳 は当サイトによる計算（集計対象の異なる統計の差であり、目安）。
// ・IBJ：IBJ「数字でIBJチェック！」（2025年に成婚した19,112名、代表的な成婚者像 男性35歳・女性33歳、在籍日数276日・230日、交際日数125日・124日）、
//   IBJ結婚みらい研究所「データが導く『結婚できる人』の平均像と、加速する20代婚活のリアル」（2026-04-09、中央値・初婚に限定、成婚年齢の最頻値 女性30歳・男性34歳）、
//   同「結婚相手と初めて出会うまでの期間、たった2か月？！加速する20代の『タイパ婚活』の実態を公開」（2026-12-11、20代2,927名・30代11,098名。
//   活動開始から成婚相手とのお見合いまでの中央値 20代男性65日・女性50日、30代男性117日・女性92日、60日以内 20代52.8%・30代37.8%、
//   30日以内 20代男性30.6%・女性36.7%、お見合いから成婚退会まで 20代112日・30代126日。活動開始＝会員情報の公開時点）。
// ・確認できなかったこと：第17回の出会い年齢の分布・中央値（未公表）、IBJ会員の入会時の平均年齢（会員の年代構成のみ公表）、IBJ以外の連盟・相談所の同種データ。

const GAIYO17_PDF = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const FIG51_CSV = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure5-1.csv";
const FIG53_CSV = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure5-3.csv";
const ES_MEET_W = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040094998";
const ES_MEET_H = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040094997";
const ES_ENGAGE_W = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040095000";
const ES_ENGAGE_H = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040094999";
const ES_MARRY_W = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040095002";
const ES_MARRY_H = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040095001";
const MHLW_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/geppo/nengai25/index.html";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const IBJ_HAKUSHO_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/286/";
const IBJ_DEAI_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/1364/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

// 第17回 図表5-1（Figure5-1.csv の小数第2位を1桁に四捨五入）。n＝妻の客体数
const byType = [
  { type: "全結婚", wMeet: "24.8", hMeet: "26.2", wMarry: "29.2", hMarry: "30.6", kousai: "4.5（4.47）", n: "536" },
  { type: "恋愛結婚", wMeet: "23.2", hMeet: "24.6", wMarry: "28.6", hMarry: "30.1", kousai: "5.5（5.52）", n: "375" },
  { type: "見合い結婚（結婚相談所を含む）", wMeet: "29.6", hMeet: "31.2", wMarry: "31.6", hMarry: "33.0", kousai: "1.8（1.81）", n: "49" },
  { type: "ネットで知り合った結婚", wMeet: "28.0", hMeet: "29.2", wMarry: "30.1", hMarry: "31.3", kousai: "2.1（2.13）", n: "108" },
];

// e-Stat statInfId=000040094998（妻）・000040094997（夫）を5歳階級に合算（第16回）。構成比は当サイト算出
const dist = [
  { age: "19歳以下", w: "142", wp: "21.6", wc: "21.6", h: "118", hp: "18.0", hc: "18.0" },
  { age: "20〜24歳", w: "227", wp: "34.6", wc: "56.2", h: "165", hp: "25.2", hc: "43.2" },
  { age: "25〜29歳", w: "166", wp: "25.3", wc: "81.6", h: "205", hp: "31.3", hc: "74.5" },
  { age: "30〜34歳", w: "72", wp: "11.0", wc: "92.5", h: "91", hp: "13.9", hc: "88.4" },
  { age: "35〜39歳", w: "36", wp: "5.5", wc: "98.0", h: "46", hp: "7.0", hc: "95.4" },
  { age: "40歳以上", w: "13", wp: "2.0", wc: "100.0", h: "30", hp: "4.6", hc: "100.0" },
];

// 同表の妻の知り合い年齢を結婚形態別に（第16回・%）。当サイト算出
const distType = [
  { type: "恋愛結婚（517組）", a: "25.3", b: "38.3", c: "23.4", d: "8.1", e: "4.8" },
  { type: "見合い結婚（62組）", a: "1.6", b: "11.3", c: "29.0", d: "25.8", e: "32.3" },
  { type: "ネットで知り合った結婚（73組）", a: "13.7", b: "28.8", c: "34.2", d: "17.8", e: "5.5" },
];

// e-Stat statInfId=000040095002（妻）・000040095001（夫）。交際期間は満年数＋0.5の平均。当サイト算出（第16回）
const byMarryAge = [
  { age: "24歳以下", wn: "124", wk: "3.5", w3: "53.2", wm: "0.8", hn: "74", hk: "3.8" },
  { age: "25〜29歳", wn: "305", wk: "4.8", w3: "41.6", wm: "5.9", hn: "293", hk: "4.6" },
  { age: "30〜34歳", wn: "141", wk: "3.9", w3: "60.3", wm: "13.5", hn: "151", hk: "4.0" },
  { age: "35〜39歳", wn: "63", wk: "4.0", w3: "73.0", wm: "30.2", hn: "83", hk: "4.3" },
  { age: "40歳以上", wn: "23", wk: "5.5", w3: "60.9", wm: "21.7", hn: "54", hk: "4.4" },
];

// Figure5-1.csv 全結婚の平均知り合い年齢（小数第2位のまま）
const trend = [
  { round: "第9回（1987年）", w: "22.76", h: "25.73" },
  { round: "第10回（1992年）", w: "22.84", h: "25.41" },
  { round: "第11回（1997年）", w: "22.75", h: "25.12" },
  { round: "第12回（2002年）", w: "23.29", h: "24.93" },
  { round: "第13回（2005年）", w: "23.69", h: "25.37" },
  { round: "第14回（2010年）", w: "24.31", h: "25.63" },
  { round: "第15回（2015年）", w: "24.85", h: "26.33" },
  { round: "第16回（2021年）", w: "24.86", h: "26.44" },
  { round: "第17回（2025年）", w: "24.79", h: "26.19" },
];

// 希望する結婚年齢 −（第17回の結婚形態別の平均交際期間）。当サイトによる計算
const reverse = [
  { target: "30歳", renai: "24.5歳", net: "27.9歳", miai: "28.2歳" },
  { target: "35歳", renai: "29.5歳", net: "32.9歳", miai: "33.2歳" },
  { target: "40歳", renai: "34.5歳", net: "37.9歳", miai: "38.2歳" },
];

export const metadata: Metadata = {
  title: "何歳で出会う人が多い？結婚相手と出会った年齢は妻22歳・夫25歳が最多、平均は妻24.8歳・夫26.2歳【国の調査】",
  description:
    "結婚相手と出会った年齢で最も多いのは妻22歳・夫25歳です（第16回出生動向基本調査・当サイト集計）。平均は妻24.8歳・夫26.2歳（第17回・2025年）で、結婚の約4年半前にあたります。年齢別の分布と、結婚年齢から逆算した出会いの目安を掲載しています。",
  alternates: { canonical: "/knowledge/deai-nenrei/" },
};

const faqs = [
  {
    q: "結婚相手に出会うのは平均で何歳ですか？",
    a: "国立社会保障・人口問題研究所の第17回出生動向基本調査（2025年）によると、調査時点から過去5年間に結婚した初婚どうしの夫婦が初めて知り合った平均年齢は、妻24.8歳、夫26.2歳です。平均初婚年齢は妻29.2歳、夫30.6歳で、平均交際期間は4.47年でした。平均知り合い年齢は第16回（2021年）の妻24.9歳・夫26.4歳からほぼ横ばいです。",
  },
  {
    q: "結婚相手とは、結婚の何年前に出会っていますか？",
    a: "同調査の平均交際期間は4.47年で、平均するとおよそ4年半前に出会っています。結婚形態別では、恋愛結婚5.52年、ネットで知り合った結婚2.13年、見合い結婚（結婚相談所を含む）1.81年と大きく異なります。当サイトが第16回調査の集計表から計算したところ、知り合ってから婚約までは平均約3.7年、婚約から結婚生活の開始までは約0.6年でした。",
  },
  {
    q: "結婚相手と出会った年齢で最も多いのは何歳ですか？",
    a: "第17回調査では出会った年齢の分布は公表されていないため、第16回調査（2021年）の集計表で当サイトが集計しました。最も多いのは妻22歳（53組）、夫25歳（56組）で、中央値は妻24歳、夫25歳です。妻の56.2%、夫の43.2%は24歳までに結婚相手と知り合っていました。",
  },
  {
    q: "30代で出会って結婚する人はどのくらいいますか？",
    a: "第16回調査の集計表から当サイトが計算すると、30歳以上で結婚相手と知り合った人は妻18.4%、夫25.5%でした。35歳以上に限ると妻7.5%、夫11.6%です。見合い結婚（結婚相談所を含む）に限ると、妻の58.1%、夫の61.3%が30歳以上で知り合っており、30代以降の出会いでは見合い結婚の比重が高くなります。ただし見合い結婚の客体数は62組と少ないため、数値には幅があります。",
  },
  {
    q: "結婚相談所では、入会してからどのくらいで結婚相手に出会いますか？",
    a: "IBJ結婚みらい研究所は、2025年にIBJで成婚退会した20代・30代の会員について、活動開始（会員情報の公開時点）から成婚相手とのお見合いまでの期間の中央値を、20代男性65日・女性50日、30代男性117日・女性92日と公表しています。お見合いから成婚退会までは20代112日、30代126日です。IBJ加盟相談所の成婚者のみのデータであり、成婚に至らなかった会員は含まれていません。",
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
  headline: "何歳で出会う人が多い？結婚相手と出会った年齢は妻22歳・夫25歳が最多、平均は妻24.8歳・夫26.2歳",
  description:
    "第17回出生動向基本調査の平均知り合い年齢・平均交際期間、第16回調査の集計表から当サイトが集計した出会った年齢の分布と結婚年齢別の交際期間、人口動態統計の平均初婚年齢から逆算した目安、IBJが公表する成婚相手と出会うまでの日数を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-14",
  dateModified: "2027-01-01",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/deai-nenrei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚相手と出会う年齢", item: "https://mu-su-bi-ba.com/knowledge/deai-nenrei/" },
  ],
};

export default function KnowledgeDeaiNenrei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚相手と出会う年齢" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          何歳で出会う人が多い？結婚相手と出会った年齢は妻22歳・夫25歳が最多、平均は妻24.8歳・夫26.2歳
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2027年1月1日（冒頭の構成を変更。統計値は2026年12月14日に国立社会保障・人口問題研究所「第17回出生動向基本調査 結果の概要」と数値データ、e-Stat の第16回調査の集計表、厚生労働省「令和7(2025)年人口動態統計月報年計（概数）」で確認。IBJのデータは同日に公式サイトで確認。分布・割合・逆算の値は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />出会った年齢で最も多いのは妻22歳・夫25歳、平均は妻24.8歳・夫26.2歳です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相手と出会った年齢を1歳ごとに数えると、<strong>最も多いのは妻22歳・夫25歳</strong>です。5歳ごとの区分では、妻は20〜24歳（34.6%）、夫は25〜29歳（31.3%）が最も多くなっています（第16回調査・2021年の集計表から当サイトが集計）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>第17回出生動向基本調査（2025年）では、過去5年間に結婚した初婚どうしの夫婦の<strong>平均知り合い年齢は妻24.8歳・夫26.2歳</strong>、平均初婚年齢は妻29.2歳・夫30.6歳、<strong>平均交際期間は4.47年</strong>でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚形態によって出会う年齢は大きく異なり、恋愛結婚は妻23.2歳・夫24.6歳、ネットで知り合った結婚は妻28.0歳・夫29.2歳、<strong>見合い結婚（結婚相談所を含む）は妻29.6歳・夫31.2歳</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>第16回調査（2021年）の集計表から当サイトが集計すると、<strong>妻の56.2%・夫の43.2%は24歳までに</strong>結婚相手と知り合っていました。30歳以上で知り合った人は妻18.4%・夫25.5%です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの公表データでは、結婚相談所で活動を始めてから成婚相手とお見合いするまでの中央値は<strong>20代で50〜65日、30代で92〜117日</strong>、お見合いから成婚退会までは約4か月です。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          本ページでは、<strong>結婚相手と何歳で出会っているか</strong>（平均・分布・推移）と、結婚の何年前に出会っているかを、公的統計と当サイトの集計で整理しています。交際期間の長さそのものの推移と分布は<Link href="/knowledge/kousai-kikan/" className="text-[#A08447] underline">結婚までの交際期間の平均</Link>、出会いのきっかけの割合は<Link href="/knowledge/miai-renai/" className="text-[#A08447] underline">お見合い結婚と恋愛結婚の割合</Link>、平均初婚年齢と年齢別の未婚率は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と平均初婚年齢</Link>のページでご紹介しています。
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚形態別の平均知り合い年齢（第17回出生動向基本調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              出生動向基本調査は、国立社会保障・人口問題研究所が結婚と夫婦の出生の動向を把握するために定期的に実施している全国調査です。第17回調査は2025年6月に実施され、2026年9月に結果の概要が公表されました。図表5-1では、調査時点から過去5年間に結婚した初婚どうしの夫婦について、夫妻が初めて知り合ったときの平均年齢、平均初婚年齢、平均交際期間を結婚形態別に示しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">結婚形態別にみた平均知り合い年齢・平均初婚年齢・平均交際期間（第17回・2025年）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚形態</th><th className={th}>妻の知り合い年齢</th><th className={th}>夫の知り合い年齢</th><th className={th}>妻の初婚年齢</th><th className={th}>夫の初婚年齢</th><th className={th}>交際期間（年）</th><th className={th}>客体数（組）</th></tr></thead>
                <tbody>
                  {byType.map((r) => (
                    <tr key={r.type} className="border-t border-[#E5DCCF]"><td className={td}>{r.type}</td><td className={td}>{r.wMeet}歳</td><td className={td}>{r.hMeet}歳</td><td className={td}>{r.wMarry}歳</td><td className={td}>{r.hMarry}歳</td><td className={td}>{r.kousai}</td><td className={td}>{r.n}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              全結婚の平均値は前回調査からほぼ横ばいですが、結婚形態別では動きが異なります。報告では、平均知り合い年齢は恋愛結婚と見合い結婚で若年化し、ネットを通じた結婚では上昇したとされています。数値データで比べると、見合い結婚の妻の知り合い年齢は31.74歳（第16回）から29.64歳（第17回）へ、ネットで知り合った結婚の妻は26.24歳から28.04歳へ変化しました（差は当サイトの確認による）。
            </p>
            <p>
              見合い結婚の客体数は49組と少なく、数値には幅があると考えるのが妥当です。また、この調査の平均初婚年齢は調査対象の夫婦の値で、人口動態統計の平均初婚年齢（2025年は夫31.0歳・妻29.7歳）とは集計対象が異なります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={GAIYO17_PDF} {...ext}>国立社会保障・人口問題研究所『第17回出生動向基本調査 結果の概要』</a> 図表5-1「調査・結婚形態別にみた、平均知り合い年齢、平均初婚年齢、平均交際期間」と5.1本文、<a href={FIG51_CSV} {...ext}>同 掲載グラフの数値データ（図表5-1）</a>（いずれも2026年12月14日確認）。表の値は数値データの小数第2位を当サイトが四捨五入したものです。客体数は妻の平均初婚年齢の客体数です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相手と出会った年齢の分布（第16回調査から当サイトが集計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              平均値だけでは、何歳で出会う人が多いかは分かりません。第17回調査の出会った年齢の分布は2026年12月14日時点で公表されていないため、e-Stat に掲載されている第16回調査（2021年）の集計表「知り合い時の妻（夫）の年齢別、知り合ったきっかけ別、夫婦数」を、当サイトで5歳階級に合算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">結婚相手と知り合った年齢の分布（第16回・初婚どうしの夫婦）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>知り合った年齢</th><th className={th}>妻（組）</th><th className={th}>妻（%）</th><th className={th}>妻・累積</th><th className={th}>夫（組）</th><th className={th}>夫（%）</th><th className={th}>夫・累積</th></tr></thead>
                <tbody>
                  {dist.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.w}</td><td className={td}>{r.wp}</td><td className={td}>{r.wc}</td><td className={td}>{r.h}</td><td className={td}>{r.hp}</td><td className={td}>{r.hc}</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]/60"><td className={td}>合計</td><td className={td}>656</td><td className={td}>100.0</td><td className={td}>—</td><td className={td}>655</td><td className={td}>100.0</td><td className={td}>—</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              妻は20〜24歳（34.6%）、夫は25〜29歳（31.3%）で知り合った人が最も多く、各歳では妻22歳（53組）、夫25歳（56組）が最多でした。中央値は妻24歳、夫25歳です。19歳以下で知り合った人も妻21.6%、夫18.0%おり、学校などで早い時期に出会った相手と結婚する人が一定数いることが分かります。一方、30歳以上で知り合った人は妻18.4%、夫25.5%、35歳以上では妻7.5%、夫11.6%でした。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">結婚形態別にみた妻の知り合い年齢の分布（第16回・%）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚形態</th><th className={th}>19歳以下</th><th className={th}>20〜24歳</th><th className={th}>25〜29歳</th><th className={th}>30〜34歳</th><th className={th}>35歳以上</th></tr></thead>
                <tbody>
                  {distType.map((r) => (
                    <tr key={r.type} className="border-t border-[#E5DCCF]"><td className={td}>{r.type}</td><td className={td}>{r.a}</td><td className={td}>{r.b}</td><td className={td}>{r.c}</td><td className={td}>{r.d}</td><td className={td}>{r.e}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              恋愛結婚では妻の87.0%が29歳までに知り合っているのに対し、見合い結婚（結婚相談所を含む）では妻の58.1%が30歳以上で知り合っています。夫についても、見合い結婚の61.3%が30歳以上で知り合っていました（いずれも当サイト算出）。30代以降に結婚相手と出会う場合、見合い結婚の比重が高くなることが統計からうかがえます。ただし見合い結婚は62組、ネットで知り合った結婚は73組と客体数が少ないため、割合には幅があると考えるのが妥当です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：e-Stat 第16回出生動向基本調査 夫婦調査「知り合い年齢・初婚年齢・交際期間」の<a href={ES_MEET_W} {...ext}>表5-1-1-2 知り合い時の妻の年齢別、知り合ったきっかけ別、夫婦数（statInfId=000040094998）</a>、<a href={ES_MEET_H} {...ext}>表5-1-1-1 知り合い時の夫の年齢別、知り合ったきっかけ別、夫婦数（statInfId=000040094997）</a>（いずれも2026年12月14日確認）。対象は結婚持続期間5年未満、妻の初婚年齢が50歳未満、かつ妻が55歳未満の初婚どうしの夫婦です。夫は年齢不詳の1組を除いています。年齢は満年齢の各歳で表章されており、当サイトで満年齢に0.5を加えて平均を求めると妻24.86歳・夫26.44歳となり、図表5-1の第16回の値と一致します。5歳階級への合算・構成比・累積・中央値・最頻値は当サイト算出です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚の何年前に出会っているか</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              第17回調査の平均交際期間は4.47年で、平均すると結婚のおよそ4年半前に結婚相手と出会っています。第16回調査の集計表には婚約時の年齢もあるため、当サイトで「知り合い」「婚約」「結婚」の3時点の平均年齢を並べました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">知り合い・婚約・結婚の平均年齢（第16回・全結婚）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>時点</th><th className={th}>妻</th><th className={th}>夫</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>知り合ったとき</td><td className={td}>24.9歳</td><td className={td}>26.4歳</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>婚約したとき（当サイト算出）</td><td className={td}>28.6歳</td><td className={td}>30.1歳</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>結婚したとき（初婚）</td><td className={td}>29.1歳</td><td className={td}>30.7歳</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              平均年齢の差から、知り合ってから婚約までは約3.7年、婚約から結婚生活の開始までは約0.6年となります（妻の値による当サイトの計算）。結婚形態別では、知り合ってから婚約までが恋愛結婚約4.2年、ネットで知り合った結婚約2.5年、見合い結婚約1.0年でした。平均どうしの差であり、個々の夫婦の期間を集計したものではない点にご留意ください。
            </p>
            <p>
              結婚したときの年齢別に交際期間をみると、次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">結婚時の年齢別にみた平均交際期間（第16回・当サイト算出）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚時の年齢</th><th className={th}>妻（組）</th><th className={th}>妻の平均交際期間</th><th className={th}>妻・交際3年未満</th><th className={th}>妻・見合い結婚の割合</th><th className={th}>夫（組）</th><th className={th}>夫の平均交際期間</th></tr></thead>
                <tbody>
                  {byMarryAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.wn}</td><td className={td}>{r.wk}年</td><td className={td}>{r.w3}%</td><td className={td}>{r.wm}%</td><td className={td}>{r.hn}</td><td className={td}>{r.hk}年</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              妻が25〜29歳で結婚した夫婦の平均交際期間は4.8年と最も長く、30〜34歳では3.9年、35〜39歳では4.0年でした。35〜39歳で結婚した妻の73.0%は交際3年未満で、見合い結婚の割合も30.2%と高くなっています。一方で交際期間の長い夫婦も含まれるため、平均は4年前後にとどまっています。40歳以上は客体数が妻23組と少なく、参考値です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：e-Stat 第16回出生動向基本調査 夫婦調査の<a href={ES_ENGAGE_W} {...ext}>表5-1-2-2 婚約時の妻の年齢別（statInfId=000040095000）</a>、<a href={ES_ENGAGE_H} {...ext}>表5-1-2-1 婚約時の夫の年齢別（statInfId=000040094999）</a>、<a href={ES_MARRY_W} {...ext}>表5-1-3-2 結婚時の妻の年齢別、交際期間別（statInfId=000040095002）</a>、<a href={ES_MARRY_H} {...ext}>表5-1-3-1 結婚時の夫の年齢別、交際期間別（statInfId=000040095001）</a>（いずれも2026年12月14日確認）。婚約時の平均年齢は満年齢に0.5を加えて当サイトが計算しました。交際期間は満年数で表章されているため、0.5を加えて平均を求めています（全体の平均は4.31年で図表5-1の第16回の値と一致）。知り合い・結婚時の平均年齢は図表5-1の値です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">平均知り合い年齢の推移（1987〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              平均知り合い年齢は、1987年から2015年にかけて妻で約2歳上がり、その後の3回の調査では妻24.8〜24.9歳、夫26.2〜26.4歳でほぼ変わっていません。夫は1987年の25.7歳から2002年の24.9歳まで下がった後、上昇に転じています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">調査別にみた平均知り合い年齢（全結婚・歳）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>調査回（実施年）</th><th className={th}>妻</th><th className={th}>夫</th></tr></thead>
                <tbody>
                  {trend.map((r) => (
                    <tr key={r.round} className="border-t border-[#E5DCCF]"><td className={td}>{r.round}</td><td className={td}>{r.w}</td><td className={td}>{r.h}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              同じ期間に初婚年齢は大きく上がっており、交際期間も2.56年（1987年）から4.47年（2025年）へ延びています。交際期間の推移の詳細は<Link href="/knowledge/kousai-kikan/" className="text-[#A08447] underline">結婚までの交際期間の平均</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={FIG51_CSV} {...ext}>国立社会保障・人口問題研究所『第17回出生動向基本調査 結果の概要』掲載グラフの数値データ（図表5-1）</a>（2026年12月14日確認）。各調査時点から過去5年間に結婚した初婚どうしの夫婦の値で、小数第2位まで数値データのとおり掲載しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">平均初婚年齢から逆算した出会いの目安</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（2025年・概数）では、平均初婚年齢は夫31.0歳、妻29.7歳です。ここから出生動向基本調査の平均交際期間4.47年を差し引くと、夫26.5歳、妻25.2歳となります（当サイトによる計算）。出生動向基本調査の平均知り合い年齢（夫26.2歳・妻24.8歳）よりやや高いのは、人口動態統計が全国の婚姻届をもとにしており、妻が50歳以上で結婚した夫婦なども含むためと考えられます。集計対象の異なる統計を組み合わせた値のため、あくまで目安としてご覧ください。
            </p>
            <p>
              また、希望する結婚の年齢から結婚形態別の平均交際期間（第17回）を差し引くと、出会いの時期の目安は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">希望する結婚年齢から逆算した出会いの時期の目安（当サイトによる計算）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚したい年齢</th><th className={th}>恋愛結婚（交際5.52年）</th><th className={th}>ネット（2.13年）</th><th className={th}>見合い結婚（1.81年）</th></tr></thead>
                <tbody>
                  {reverse.map((r) => (
                    <tr key={r.target} className="border-t border-[#E5DCCF]"><td className={td}>{r.target}</td><td className={td}>{r.renai}</td><td className={td}>{r.net}</td><td className={td}>{r.miai}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              平均交際期間は、交際期間がとくに長い夫婦の影響を受けて大きくなる傾向があります。第16回調査では交際3年未満の夫婦が半数を超えており、実際には表の値より結婚に近い時期に出会う人も多くいます。交際期間の分布は<Link href="/knowledge/kousai-kikan/" className="text-[#A08447] underline">結婚までの交際期間の平均</Link>のページでご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={MHLW_URL} {...ext}>厚生労働省「令和7(2025)年人口動態統計月報年計（概数）の概況」</a> 結果の概要・図表4-4（2026年12月14日確認）、平均交際期間は<a href={FIG51_CSV} {...ext}>第17回出生動向基本調査 図表5-1の数値データ</a>。差し引いた値は当サイトによる計算です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所で成婚相手と出会うまでの期間（IBJの公表データ）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              出生動向基本調査では、結婚相談所での出会いは「見合い結婚」に含まれます。第17回調査で夫婦が知り合ったきっかけを「結婚相談所で（オンラインを含む）」と回答した割合は7.7%で、「職場や仕事で」20.9%、「友人・兄弟姉妹を通じて」20.2%、「ネット（インターネット）で」20.2%、「学校で」14.0%に次ぐ水準です。
            </p>
            <p>
              結婚相談所の連盟であるIBJは、成婚者の活動データを公表しています。IBJ結婚みらい研究所の2026年12月11日の公表では、2025年に成婚退会した20代・30代の会員について、活動開始から成婚相手とのお見合いまでの期間を次のように示しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">IBJ成婚者の活動開始から成婚相手と出会うまでの期間（2025年）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>20代</th><th className={th}>30代</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>成婚相手とのお見合いまでの中央値</td><td className={td}>男性65日・女性50日</td><td className={td}>男性117日・女性92日</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>60日以内に成婚相手とお見合いした割合</td><td className={td}>52.8%</td><td className={td}>37.8%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>30日以内に成婚相手とお見合いした割合</td><td className={td}>男性30.6%・女性36.7%</td><td className={td}>本文に記載なし（未確認）</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>お見合いから成婚退会までの期間</td><td className={td}>112日</td><td className={td}>126日</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>対象者数</td><td className={td}>2,927名</td><td className={td}>11,098名</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              また、IBJは2025年に成婚した19,112名（初婚に限定した中央値）の代表的な成婚者像を、男性35歳・在籍日数276日・交際日数125日、女性33歳・在籍日数230日・交際日数124日と公表しています。成婚した年齢の最頻値は女性30歳、男性34歳付近です。IBJの「成婚」は婚約を指し、「活動開始」は会員情報の公開時点と定義されています。
            </p>
            <p>
              出生動向基本調査の見合い結婚の平均知り合い年齢（妻29.6歳・夫31.2歳）と、IBJの成婚者像の年齢（女性33歳・男性35歳）は、集計対象・算出方法（平均と中央値）・時点が異なるため、直接比較することはできません。また、IBJのデータは成婚した会員のみを対象としており、成婚に至らなかった会員の活動期間は含まれていません。IBJ会員の入会時の平均年齢は、当サイトでは公表値を確認できませんでした（IBJは会員全体の年代構成のみを公表しています）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={FIG53_CSV} {...ext}>第17回出生動向基本調査 図表5-3の数値データ</a>（客体数570組）、<a href={IBJ_DEAI_URL} {...ext}>IBJ結婚みらい研究所「結婚相手と初めて出会うまでの期間、たった2か月？！加速する20代の『タイパ婚活』の実態を公開」</a>（2026年12月11日公表）、<a href={IBJ_HAKUSHO_URL} {...ext}>同「データが導く『結婚できる人』の平均像と、加速する20代婚活のリアル」</a>（2026年4月9日公表）、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（いずれも2026年12月14日確認）。IBJ加盟相談所の会員のデータであり、結婚相談所の利用者全体を代表する値ではありません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所を利用する場合に確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              統計上、30歳以降に結婚相手と出会う人では見合い結婚（結婚相談所を含む）の比重が高く、交際期間も短い傾向があります。結婚したい時期が決まっている場合は、出会うまでの期間と交際期間の両方を見込んで活動を始めることをおすすめします。結婚相談所を比較する際は、無料相談で次の点を確認しておくと、ご自身の予定と照らし合わせやすくなります。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>入会できる年齢の条件と、年齢によって料金や紹介の条件が変わるかどうか</li>
              <li>自分と同じ年代の会員が、入会から最初のお見合いまで、またお見合いから成婚までにかかっている期間（公表している場合は集計対象と算出方法も）</li>
              <li>成婚の定義（婚約か、入籍か）と、成婚料が発生する時点</li>
              <li>加盟している連盟と、お見合いを申し込める会員の範囲</li>
            </ul>
            <p>
              入会できる年齢は<Link href="/knowledge/nyukai-nenrei/" className="text-[#A08447] underline">結婚相談所は何歳から入会できるか</Link>、入会から成婚までの一般的な進み方は<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>、各社の成婚率の表記は<Link href="/knowledge/seikon-ritsu/" className="text-[#A08447] underline">結婚相談所の成婚率</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">掲載範囲について</h2>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>第17回調査の出会った年齢の分布</strong>：2026年12月14日時点で、結果の概要に分布の図表はなく、e-Stat にも第17回の集計表は掲載されていません（結果の概要のページにある単純集計表へのリンクも同日時点で表示できませんでした）。このため分布は第16回の値を掲載しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>再婚の場合の出会いの年齢</strong>：出生動向基本調査の図表は初婚どうしの夫婦が対象のため、本ページでは扱っていません。再婚については<Link href="/knowledge/saikon/" className="text-[#A08447] underline">再婚と結婚相談所</Link>のページをご覧ください。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>IBJ以外の結婚相談所のデータ</strong>：成婚相手と出会うまでの期間について、当サイトではIBJ以外の連盟・相談所の公表データを確認できていません。</span></li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/konzen-kosho/" className={pill}>婚前交渉と体の相性のルール</Link>
            <Link href="/knowledge/moukaru/" className={pill}>結婚相談所は儲かるのか</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間の平均</Link>
            <Link href="/knowledge/miai-renai/" className={pill}>お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/knowledge/tekireiki/" className={pill}>結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/toshinosa/" className={pill}>年の差婚と夫婦の年齢差</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>結婚相談所の入会年齢</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/knowledge/seikon-ritsu/" className={pill}>結婚相談所の成婚率</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次統計・公式公表値から転記・計算（2026-12-15 に当サイトが直接取得して確認）。
// ■ 第17回出生動向基本調査（2025年・国立社会保障・人口問題研究所）
//   グラフデータ https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html の CSV（cp932。17GaiyoBaseData/JNFS17gaiyoFigure<番号>.csv）
//   ・図表1-10（1-10.csv）独身でいる理由：性別「女性」×年齢「18～24歳」「25～34歳」×第16回(2021)・第17回(2025) の割合列を転記。分母は未婚者全体
//     （25～34歳 第16回932・第17回877、18～24歳 第17回906）。結婚の意思がある方に限った割合は、総数から「（参考）一生結婚するつもりはない・意思不詳」を除いて計算：
//     第17回 350÷(877−226)=53.8%、第16回 448÷(932−174)=59.1%
//   ・図表3-3（3-3.csv）結婚相手の条件：第17回「重視する」＋「考慮する」の度数÷総数。女性・経済力 (541+712)÷1,388=90.3%、男性・経済力 (87+613)÷1,259=55.6%
//   ・図表10-6（10-6.csv）25～34歳未婚者の昨年の年収、図表10-7（10-7.csv）25～34歳の夫・妻の昨年の年収。列：昨年の収入・度数。
//     300万円以上・400万円以上・500万円以上は度数を合算し、無職・学生を含む度数の合計で割った。
//     未婚男性 512・312・159÷850、未婚女性 430・205・102÷835、夫 545・466・346÷588、妻 287・182・95÷702
// ■ 第16回出生動向基本調査（2021年）独身者調査 表3-1-2「男女・年齢（各歳）別、希望する結婚年齢（各歳）別、希望する結婚相手の年齢（各歳）別、未婚者数（いずれ結婚するつもりと回答した未婚者）」
//   e-Stat statInfId=000040094921（file-download?statInfId=000040094921&fileKind=1 で CSV、cp932）。列：性別・年齢・希望する結婚年齢・希望する結婚相手の年齢・度数。
//   希望する年齢差＝（女性）希望する相手の年齢−希望する結婚年齢、（男性）希望する結婚年齢−希望する相手の年齢。どちらかが「不詳」の方は除外。年齢区分は調査時の年齢。
//   検算：18〜34歳の度数合計は女性1,731・男性1,654で、単純集計表 問27の合計と一致。
//   有効数（夫が年下／同い年／夫1〜2歳上／3〜4歳上／5歳以上上）：
//   女性 25〜29歳 396（27／157／87／57／68）、30〜34歳 223（24／85／38／40／36）、35〜39歳 138（24／57／20／13／24）
//   男性 25〜29歳 424（29／176／95／61／63）、30〜34歳 258（9／68／17／25／139）、35〜39歳 217（6／39／8／24／140）
// ■ 人口動態統計（確定数）2025年 中巻 婚姻 第5表（夫妻の初婚－再婚の組合せ・妻の年齢（各歳）・夫の年齢（各歳）別。当該年に結婚生活に入り届け出たもの）
//   e-Stat statInfId=000040503722（fileKind=1 で CSV、cp932）。「夫－初婚*妻－初婚」の表から、年齢差＝夫の年齢−妻の年齢（各歳）を妻の年齢階級ごとに集計。
//   妻25〜29歳 107,982組（24,661／28,837／28,256／12,547／13,681）、30〜34歳 51,573組（18,930／8,851／10,530／5,759／7,503）、
//   35〜39歳 19,123組（7,539／2,454／3,454／2,389／3,287）。検算：初婚どうし全体228,216組の「同い年」22.9%は /knowledge/toshinosa/ 掲載の公表値と一致。
// ■ IBJ（結婚相談所の会員データ）
//   ・IBJ「2023年度版 成婚白書」https://www.ibjapan.jp/information/wp-content/uploads/2024/04/2023IBJseikon_hakusyo.pdf 29ページ（PDFの30枚目）
//     「成婚者の特徴－全国－」「退会者の特徴－全国－」の女性。中央値：在籍日数251／364、申込数25／14、申受数94／60、お見合い数10／4、交際数4／1、年齢34／37。
//     平均値：申込数61.6／47.5、申受数146.4／111.7、お見合い数14.8／8.4。画像の表のため目視で転記。
//     当サイト計算：月あたり＝2024年度版の中央値÷在籍日数の中央値×30（申込 24÷246×30=2.9、10÷411×30=0.7／お見合い 1.2、0.3）。
//     お見合いになった割合＝平均お見合い数÷（平均申込数＋平均申受数）＝14.8÷208.0=7.1%、8.4÷159.2=5.3%
//   ・IBJ結婚みらい研究所 https://www.ibjapan.jp/mirai-lab/seikon-hakusho/760/ （2025年・女性 成婚者9,543名・退会者24,382名）
//     申込数26件／13件、お見合い数11回／5回（中央値）、9ヶ月未満で成婚した女性60.2%、1ヶ月あたりの申受数 20代48.5・30代35.7・40代24.8・50代13.8（図・中央値）
//   ・同 /511/ 図「お見合い回数と成婚率の相関」1回14.7%・5回37.5%・10回43.5%・12回45.8%・20回43.3%・30回45.0%（男女別の記載なし）
//   ・同 /664/ 成婚カップル9,394組（2025年）の平均年齢差2.77歳、妻年上16.8%（2017年 9.1%）
//   ・IBJ「お見合いと交際のルール＆マナー」https://www.ibjapan.com/success/manners 〈お見合い後の流れ〉ほか、「婚活の流れ」https://www.ibjapan.com/flow/
// ■ 結婚相談所6社の振り返り・相談の仕組み：supportRows の url 列（「6社」は行数。行を変えたら本文の数も直す）
// ■ 確認できなかったこと：第17回の希望する結婚相手の年齢のクロス集計、35歳以上の「独身でいる理由」、女性が希望する相手の年収額の公的統計、
//   お見合いのお断り理由の内訳

const CHECKED = "2026年12月15日";
const IPSS_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const IPSS_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const T_HOPE_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040094921";
const T_MARRIAGE_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503722";
const HAKUSHO24_PDF_URL = "https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf";
const HAKUSHO_PDF_URL = "https://www.ibjapan.jp/information/wp-content/uploads/2024/04/2023IBJseikon_hakusyo.pdf";
const LAB_760 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/760/";
const LAB_664 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/664/";
const LAB_511 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/511/";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const IBJ_FLOW_URL = "https://www.ibjapan.com/flow/";

const TITLE = "婚活がうまくいかない女性へ｜成婚した女性の申込数は26件、年齢差の希望は男女でずれ【公表データ】";
const DESCRIPTION =
  "婚活がうまくいかないと感じる女性に向けて、見直せる点を公表データで整理しました。独身でいる理由、男女で異なる年齢差の希望と実際の夫婦の差、IBJで成婚した女性と退会した女性の活動量、担当者への確認点を掲載しています。";

// 第17回・第16回 図表1-10（未婚女性。未婚者全体に対する割合・複数回答）。diff は 25〜34歳の 2025年−2021年（ポイント・当サイト計算）
const reasonRows = [
  { label: "適当な相手にまだめぐり会わないから", a: "39.9%", b: "48.1%", diff: "−8.2", young: "30.1%" },
  { label: "独身の自由さや気楽さを失いたくないから", a: "27.9%", b: "30.9%", diff: "−3.0", young: "14.2%" },
  { label: "今は、趣味や娯楽を楽しみたいから", a: "24.4%", b: "24.5%", diff: "−0.1", young: "23.5%" },
  { label: "結婚する必要性をまだ感じないから", a: "23.3%", b: "29.2%", diff: "−5.9", young: "32.2%" },
  { label: "異性とうまくつき合えないから", a: "13.5%", b: "18.2%", diff: "−4.7", young: "7.7%" },
  { label: "今は、仕事（または学業）にうちこみたいから", a: "12.7%", b: "14.4%", diff: "−1.7", young: "40.3%" },
  { label: "結婚資金が足りないから", a: "12.4%", b: "13.4%", diff: "−1.0", young: "16.9%" },
  { label: "（参考）一生結婚するつもりはない・意思不詳", a: "25.8%", b: "18.7%", diff: "+7.1", young: "18.7%" },
];

// 年齢差（夫−妻）の分布。希望＝第16回出生動向基本調査 表3-1-2、実際＝人口動態統計 2025年 中巻 婚姻 第5表（初婚どうし）。当サイト集計
const gapRows = [
  { group: "女性の希望", age: "25〜29歳", n: "396人", younger: "6.8%", same: "39.6%", g12: "22.0%", g34: "14.4%", g5: "17.2%" },
  { group: "女性の希望", age: "30〜34歳", n: "223人", younger: "10.8%", same: "38.1%", g12: "17.0%", g34: "17.9%", g5: "16.1%" },
  { group: "女性の希望", age: "35〜39歳", n: "138人", younger: "17.4%", same: "41.3%", g12: "14.5%", g34: "9.4%", g5: "17.4%" },
  { group: "男性の希望", age: "25〜29歳", n: "424人", younger: "6.8%", same: "41.5%", g12: "22.4%", g34: "14.4%", g5: "14.9%" },
  { group: "男性の希望", age: "30〜34歳", n: "258人", younger: "3.5%", same: "26.4%", g12: "6.6%", g34: "9.7%", g5: "53.9%" },
  { group: "男性の希望", age: "35〜39歳", n: "217人", younger: "2.8%", same: "18.0%", g12: "3.7%", g34: "11.1%", g5: "64.5%" },
  { group: "実際の初婚夫婦", age: "妻25〜29歳", n: "107,982組", younger: "22.8%", same: "26.7%", g12: "26.2%", g34: "11.6%", g5: "12.7%" },
  { group: "実際の初婚夫婦", age: "妻30〜34歳", n: "51,573組", younger: "36.7%", same: "17.2%", g12: "20.4%", g34: "11.2%", g5: "14.5%" },
  { group: "実際の初婚夫婦", age: "妻35〜39歳", n: "19,123組", younger: "39.4%", same: "12.8%", g12: "18.1%", g34: "12.5%", g5: "17.2%" },
];

// 第17回 図表10-6・10-7（25〜34歳・昨年の年収。無職・学生を含む度数の合計に対する割合・当サイト計算）
const incomeRows = [
  { label: "未婚男性", n: 850, over300: "60.2%", over400: "36.7%", over500: "18.7%" },
  { label: "結婚している男性（夫）", n: 588, over300: "92.7%", over400: "79.3%", over500: "58.8%" },
  { label: "未婚女性", n: 835, over300: "51.5%", over400: "24.6%", over500: "12.2%" },
  { label: "結婚している女性（妻）", n: 702, over300: "40.9%", over400: "25.9%", over500: "13.5%" },
];

// IBJ 成婚白書 2024年度版 16ページ 図2_3（女性・中央値。PDFの17枚目・画像から転記）。ratio は成婚÷退会（当サイト計算）
const activityRows = [
  { label: "申込数（自分から申し込んだ件数）", married: "24件", left: "10件", ratio: "2.4倍" },
  { label: "申受数（お相手から申し込まれた件数）", married: "101件", left: "60件", ratio: "約1.7倍" },
  { label: "お見合い数", married: "10回", left: "4回", ratio: "2.5倍" },
  { label: "交際数", married: "4人", left: "1人", ratio: "4.0倍" },
  { label: "在籍日数", married: "246日", left: "411日", ratio: "約0.6倍" },
];

// 各社公式の記載（2026-12-15 確認）
const supportRows = [
  {
    name: "パートナーエージェント",
    note: "全コース共通のサポートに「お見合いフィードバック/アドバイス」「お相手からのお断り理由の分析」を記載。面談はオンラインコースのみ「なし」（電話・メール・チャットで相談）",
    doc: "コースと料金",
    url: "https://www.p-a.jp/guide/course/",
  },
  {
    name: "リングベル",
    note: "「成婚PDCAプログラム」はハイブリッド・コミットメントの2プランが対象で、面談は月1回。ベーシックは対象外で、面談は初月・真剣交際時の2回",
    doc: "料金プラン",
    url: "https://ringbell-marriage.com/price",
  },
  {
    name: "オーネット",
    note: "担当者との「婚活1on1」を月1回・30分（プレステージプランは無制限）実施し、その月の振り返りと翌月の行動を決めると記載",
    doc: "活動サポート",
    url: "https://onet.co.jp/service/support/",
  },
  {
    name: "エン婚活エージェント",
    note: "月会費に専任アドバイザーとの電話面談、電話・メールでのサポート、活動のフィードバックが含まれると記載",
    doc: "よくある質問（Q61）",
    url: "https://en-konkatsu.com/faq/",
  },
  {
    name: "P!っと縁結び",
    note: "活動や交際に行き詰まったときは、電話・LINE・対面などでカウンセラーが無料で相談に応じると記載。30分以上の相談は面談1回として数える",
    doc: "よくある質問",
    url: "https://pi-enmusubi.pipjapan.co.jp/faq",
  },
  {
    name: "IBJメンバーズ",
    note: "他社での活動が難しいと感じた内容を入会前にアドバイザーへ相談でき、活動内容を聞いたうえで婚活プランを提案すると記載",
    doc: "よくあるご質問",
    url: "https://www.loungemembers.com/faq",
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/konkatsu-umakuikanai-josei/" },
};

const faqs = [
  {
    q: "婚活がうまくいかない女性は多いのですか？",
    a: "「婚活がうまくいかない」と感じている女性の割合を調べた公的統計は確認できませんでした。近い項目として、第17回出生動向基本調査（2025年）では、25〜34歳の未婚女性の39.9%が独身でいる理由に「適当な相手にまだめぐり会わないから」を挙げており、理由のなかで最も多くなっています。",
  },
  {
    q: "成婚した女性は、どのくらいお見合いをしていますか？",
    a: "IBJ結婚みらい研究所の公表では、2025年に成婚した女性のお見合い数は中央値で11回、自分からの申込数は26件でした。成婚せずに退会した女性は5回・13件です。いずれもIBJ加盟相談所の会員のデータで、お見合いの回数を増やせば成婚できることを示したものではありません。",
  },
  {
    q: "30代前半の女性は、お相手の年齢をどう考えるとよいですか？",
    a: "2025年に結婚生活に入った初婚どうしの夫婦のうち、妻が30〜34歳の夫婦では、夫が年下の割合が36.7%、同い年が17.2%でした（人口動態統計から当サイトが集計）。一方、年下の相手を希望する30〜34歳の未婚女性は10.8%です。年上に限らず、同い年や年下も検索範囲に含めるかどうかが、検討できる点の一つです。",
  },
  {
    q: "お見合いの後に断られることが続く場合、理由は教えてもらえますか？",
    a: "相談所によって異なります。パートナーエージェントは、全コース共通のサポートとして「お相手からのお断り理由の分析」を公式サイトに記載しています。お相手の相談所から理由が共有されるかどうか、どの範囲まで伝えてもらえるかは、所属する相談所の担当者にご確認ください。",
  },
  {
    q: "何か月くらい活動して変化がなければ、見直したほうがよいですか？",
    a: "見直しの時期を定めた公的な基準はありません。IBJの公表では、2025年に成婚した女性の60.2%が9か月未満で成婚しています。期間だけで判断せず、申し込み・お見合い・交際のどの段階で進みにくくなっているかを、担当者と定期的に確認することをおすすめします。",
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
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/konkatsu-umakuikanai-josei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "婚活がうまくいかない女性へ", item: "https://mu-su-bi-ba.com/knowledge/konkatsu-umakuikanai-josei/" },
  ],
};

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";
const h2Cls = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeKonkatsuUmakuikanaiJosei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "婚活がうまくいかない女性へ" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活がうまくいかない女性へ｜成婚した女性の活動量と、男女で異なる年齢差の希望を公表データで確認
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（同日に国立社会保障・人口問題研究所、e-Stat、IBJと結婚相談所各社の公式サイトで確認。割合の集計・倍率の計算は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />見直せる点は「申込数」「お相手の年齢の範囲」「進みにくい段階」の3つです
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>申込数</strong>：IBJで2025年に成婚した女性は、自分からの申し込みが<strong>26件</strong>、お見合いが<strong>11回</strong>でした（中央値）。成婚せずに退会した女性は13件・5回です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>お相手の年齢の範囲</strong>：30〜34歳の未婚男性の<strong>53.9%</strong>は5歳以上年下の相手を希望し、同じ年代の女性の希望とは差があります。一方、妻が30〜34歳の初婚夫婦では、<strong>36.7%</strong>が夫のほうが年下です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>進みにくい段階</strong>：申し込み・お見合い・交際のどこで止まっているかによって、担当者に確認する内容が変わります。本ページの後半で段階別に整理しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>婚活が進みにくい背景には、男女の希望のずれなど、ご本人の努力だけでは変えられない要因もあります。公表データは傾向を示すもので、個人の結果を決めるものではありません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2Cls}>未婚女性が独身でいる理由（2025年調査・年齢別）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国立社会保障・人口問題研究所の第17回出生動向基本調査（2025年）では、25〜34歳の未婚女性が独身でいる理由として最も多く挙げたのは、「適当な相手にまだめぐり会わないから」の<strong>39.9%</strong>でした。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>独身でいる理由（女性・複数回答）</th><th className={th}>25〜34歳 2025年</th><th className={th}>25〜34歳 2021年</th><th className={th}>増減（ポイント）</th><th className={th}>18〜24歳 2025年</th></tr></thead>
                <tbody>
                  {reasonRows.map((r) => (
                    <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={cell}>{r.label}</td><td className={td}><strong>{r.a}</strong></td><td className={td}>{r.b}</td><td className={td}>{r.diff}</td><td className={td}>{r.young}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              割合は、結婚の意思がない方を含む未婚女性全体を分母としています。「一生結婚するつもりはない・意思不詳」の方を除いて当サイトが計算すると、25〜34歳で「めぐり会わない」を挙げた割合は<strong>53.8%</strong>（2021年は59.1%）です。結婚を考えている女性の2人に1人以上が、相手とのめぐり会いを理由に挙げていることになります。
            </p>
            <p>
              18〜24歳では「結婚するにはまだ若すぎるから」（43.7%）や「仕事（または学業）にうちこみたいから」（40.3%）が上位で、年齢によって理由が異なります。「異性とうまくつき合えないから」は25〜34歳で13.5%にとどまり、2021年から4.7ポイント下がりました。35歳以上の理由は、公表資料では確認できませんでした。男性の独身理由と結婚の意思は<Link href="/knowledge/kekkon-fuan-dansei/" className={linkCls}>結婚できる気がしない男性へ</Link>のページで扱っています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_PDF_URL} {...ext}>結果の概要</a> 図表1-10、<a href={IPSS_DATA_URL} {...ext}>同 グラフデータ（CSV）</a>（いずれも{CHECKED}確認）。総数は25〜34歳が2025年877人・2021年932人、18〜24歳が2025年906人。主な理由を抜粋しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>年齢差の希望は、30代前半から男女のずれが大きくなります</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              第16回出生動向基本調査（2021年）は、結婚の意思がある未婚者に「何歳ぐらいのときに何歳ぐらいの相手と結婚したいか」をたずねています。この集計表から、当サイトが希望する年齢差を計算し、2025年に結婚生活に入った初婚どうしの夫婦の年齢差と並べました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>年齢</th><th className={th}>夫が年下</th><th className={th}>同い年</th><th className={th}>夫が1〜2歳年上</th><th className={th}>夫が3〜4歳年上</th><th className={th}>夫が5歳以上年上</th><th className={th}>集計数</th></tr></thead>
                <tbody>
                  {gapRows.map((r) => (
                    <tr key={r.group + r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.group}</td><td className={td}>{r.age}</td><td className={td}>{r.younger}</td><td className={td}>{r.same}</td><td className={td}>{r.g12}</td><td className={td}>{r.g34}</td><td className={td}>{r.g5}</td><td className={td}>{r.n}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>25〜29歳では男女の希望がほぼ一致</strong>：同い年を希望する割合は女性39.6%・男性41.5%で、年齢差の分布も近い形です。</li>
              <li><strong>30〜34歳で差が開く</strong>：5歳以上の年齢差（夫が年上）を希望する女性は16.1%ですが、男性は53.9%です。35〜39歳の男性では64.5%に上ります。</li>
              <li><strong>実際の夫婦は希望より幅が広い</strong>：妻が30〜34歳の初婚夫婦では、夫が年下の割合が36.7%で、年下を希望する同年代の女性（10.8%）の約3.4倍です。夫が5歳以上年上の夫婦は14.5%で、男性の希望ほど多くはありません。</li>
            </ul>
            <p>
              同年代の男性への申し込みが承諾されにくい場合、お相手側の年齢の希望が影響している可能性があります。そのため、断られた結果を、ご自身の人柄への評価と受け止める必要はありません。実際の夫婦の分布を踏まえると、検索する年齢の範囲に年下を含めることも選択肢の一つです。IBJの成婚カップルでも、妻が年上の割合は2017年の9.1%から2025年の16.8%に増え、平均の年齢差は2.77歳でした。
            </p>
            <p>
              夫婦全体の年齢差の分布と推移は<Link href="/knowledge/toshinosa/" className={linkCls}>年の差婚</Link>、年齢別の未婚者の男女比は<Link href="/knowledge/mikon-danjohi/" className={linkCls}>婚活の男女比</Link>のページで確認できます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：国立社会保障・人口問題研究所「第16回出生動向基本調査」<a href={T_HOPE_URL} {...ext}>独身者調査 表3-1-2（e-Stat）</a>、厚生労働省「人口動態統計（確定数）」2025年 <a href={T_MARRIAGE_URL} {...ext}>中巻 婚姻 第5表（e-Stat）</a>の初婚どうしの夫婦、<a href={LAB_664} {...ext}>IBJ結婚みらい研究所「縮まる夫婦の年齢差。」</a>（いずれも{CHECKED}確認）。希望は調査時の年齢別で、希望年齢が不詳の方を除いています。希望と実際では調査年と対象者が異なるため、目安としてご覧ください。第17回調査の同じ集計表は確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>年収の条件は、既婚男性ではなく未婚男性の分布で確認します</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              第17回出生動向基本調査では、結婚の意思がある未婚女性の<strong>90.3%</strong>が、結婚相手の経済力を「重視する」または「考慮する」と答えています。経済力を条件に含めること自体は一般的です。確認しておきたいのは、条件とする金額に当てはまる未婚男性がどのくらいいるかという点です。次の表は、同じ調査の25〜34歳について、調査前年の年収を未婚・既婚で比べたものです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>25〜34歳</th><th className={th}>年収300万円以上</th><th className={th}>年収400万円以上</th><th className={th}>年収500万円以上</th><th className={th}>集計数</th></tr></thead>
                <tbody>
                  {incomeRows.map((r) => (
                    <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={td}>{r.label}</td><td className={td}>{r.over300}</td><td className={td}>{r.over400}</td><td className={td}><strong>{r.over500}</strong></td><td className={td}>{r.n}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年収500万円以上の割合は、結婚している男性では58.8%ですが、未婚男性では<strong>18.7%</strong>です。既婚のご友人の夫などを基準にすると、未婚男性の実際の分布より高い条件になることがあります。なお、夫の年収は結婚後の時点のもので、独身のときの年収ではありません。
            </p>
            <p>
              また、女性の経済力を重視・考慮する未婚男性は55.6%です。お相手一人の年収だけでなく、二人の収入を合わせて考えると、条件の幅を調整しやすくなります。年収別の詳しい分布は<Link href="/knowledge/income-male-400/" className={linkCls}>年収400万円の男性と結婚</Link>・<Link href="/knowledge/income-male-600/" className={linkCls}>年収600万円の男性と婚活</Link>、共働きの希望は<Link href="/knowledge/tomobataraki/" className={linkCls}>婚活と共働き</Link>のページをご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_PDF_URL} {...ext}>結果の概要</a> 図表3-3・図表10-6・図表10-7、<a href={IPSS_DATA_URL} {...ext}>同 グラフデータ（CSV）</a>（いずれも{CHECKED}確認）。割合は無職・学生を含む集計数に対するもので、当サイトが年収区分を合算して計算しました。女性が希望する相手の年収額を調べた公的統計は、当サイトでは確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>成婚した女性と退会した女性の活動量（IBJ）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJ結婚みらい研究所によると、2025年に成婚した女性の申込数は26件、お見合い数は11回で、成婚せずに退会した女性（13件・5回）のそれぞれ約2.0倍・約2.2倍でした。申し込まれた件数や交際数まで含む表は、「成婚白書 2024年度版」（2024年の会員データ）で公表されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>女性の中央値（2024年）</th><th className={th}>成婚した女性</th><th className={th}>退会した女性</th><th className={th}>成婚÷退会</th></tr></thead>
                <tbody>
                  {activityRows.map((r) => (
                    <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={cell}>{r.label}</td><td className={td}><strong>{r.married}</strong></td><td className={td}>{r.left}</td><td className={td}>{r.ratio}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>1か月あたりに直すと</strong>：成婚した女性は申し込み約2.9件・お見合い約1.2回、退会した女性は約0.7件・約0.3回です（在籍日数の中央値で割った当サイトの計算）。</li>
              <li><strong>申し込みの多くは、お見合いに至りません</strong>：2023年度版の白書に掲載された平均値で計算すると、申込数と申受数の合計に対するお見合い数の割合は、成婚した女性でも7.1%（約14件に1回）、退会した女性は5.3%（約19件に1回）です。ご自身が辞退した分も含まれますが、承諾されないことが続くのは珍しいことではありません。</li>
              <li><strong>差は後の段階ほど大きい</strong>：申込数の差は2.4倍、お見合い数は2.5倍で、交際数では4.0倍に広がります。申し込みを増やすだけでなく、お見合いや交際の振り返りも大切といえます。</li>
            </ul>
            <p>
              一方で、お見合いの回数は多ければよいとは限りません。IBJの集計では、成婚率はお見合い5回で37.5%、10回で43.5%、12回で45.8%と上がった後、20回で43.3%、30回で45.0%と横ばいです（男女別の記載なし）。
            </p>
            <p>
              これらは成婚した方と退会した方を比べた結果で、活動量を増やせば成婚できるという因果関係を示すものではありません。退会した女性は年齢の中央値が37歳と、成婚した女性（34歳）より高いなど、活動量以外の違いもあります。月の申込数別の成婚率と各社の申し込み上限は<Link href="/knowledge/omiai-moshikomi/" className={linkCls}>お見合いの女性からの申し込み</Link>で紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={LAB_760} {...ext}>IBJ結婚みらい研究所「『受け身女子』に終止符を！…」</a>（2025年の女性の成婚者9,543名・退会者24,382名）、<a href={HAKUSHO24_PDF_URL} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a>16ページ、<a href={HAKUSHO_PDF_URL} {...ext}>IBJ「2023年度版 成婚白書」（PDF）</a>29ページ、<a href={LAB_511} {...ext}>IBJ結婚みらい研究所「データが示す『決断のタイムリミット』…」</a>（いずれも{CHECKED}確認）。IBJ加盟相談所の会員のデータで、婚活をしている女性全体を表すものではありません。1か月あたりの件数は、IBJが活動日数をもとに公表している値とは計算方法が異なります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>段階別に、結婚相談所の担当者へ確認する点</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>直近2〜3か月の申込数・申受数・お見合い数・交際数を書き出すと、どの段階で進みにくいかが分かります。当サイトでは、段階ごとに次の点を担当者へ確認することをおすすめします。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>進みにくい段階</th><th className={th}>目安になる公表データ</th><th className={th}>担当者に確認する点</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={cell}><strong>申し込み</strong><br />お見合いが成立しない</td><td className={cell}>成婚した女性の申込数は26件（2025年）。1か月に受ける申し込みは30代35.7件・40代24.8件（成婚した女性の中央値）</td><td className={cell}>検索条件に当てはまる会員の人数／年齢・地域・年収の条件を一つ広げた場合の人数の変化／プランの申し込み上限と残り件数／プロフィール文と写真の見直し</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={cell}><strong>お見合い</strong><br />交際に進まない</td><td className={cell}>成婚した女性はお見合い10回に対して交際4人（2024年・中央値）</td><td className={cell}>お相手のお断り理由を共有してもらえるか／ご自身がお断りした理由の共通点／話題や時間配分の助言、事前練習の有無</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={cell}><strong>交際</strong><br />真剣交際・成婚に進まない</td><td className={cell}>IBJの交際期間は、お見合い日から3か月間がルール（延長は担当者に相談）</td><td className={cell}>お相手の気持ちを相談所を通じて確認できるか／結婚後の住まい・仕事・子どもなど、話し合う時期と順番／交際を続けるかどうかの判断時期</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              IBJは、デートのたびに会員用システムで振り返りをレポートし、担当の婚活カウンセラーに共有するよう案内しています。また、お相手に言いづらいことはカウンセラーを通じて確認できるとしています。お見合いの話題は<Link href="/knowledge/omiai-shitsumon/" className={linkCls}>お見合いで聞くこと・控える話題</Link>、交際中の話し合いは<Link href="/knowledge/kari-kousai-kakunin/" className={linkCls}>仮交際で確認すること</Link>、各段階に進む割合は<Link href="/knowledge/kari-kousai-kakuritsu/" className={linkCls}>仮交際から真剣交際の確率</Link>で詳しく整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={LAB_760} {...ext}>IBJ結婚みらい研究所「『受け身女子』に終止符を！…」</a>、<a href={HAKUSHO24_PDF_URL} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a>、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>、<a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a>（いずれも{CHECKED}確認）。「担当者に確認する点」は、公表データと各社のサービス内容をもとに当サイトがまとめたものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>活動の振り返りを相談できる仕組み（公式に記載のある6社）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>面談の回数や、お断り理由の分析の有無は、相談所やプランによって異なります。公式サイトで確認できた内容は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>公式サイトの記載</th><th className={th}>確認したページ</th></tr></thead>
                <tbody>
                  {supportRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={cell}>{r.note}</td><td className={td}><a href={r.url} {...ext}>{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              担当者と話し合っても改善が難しい場合は、プランの変更や相談所の乗り換えも選択肢です。費用が二重にかからないよう、先に<Link href="/knowledge/norikae/" className={linkCls}>結婚相談所の乗り換えガイド</Link>と<Link href="/knowledge/kaiyaku/" className={linkCls}>解約・返金のルール</Link>をご確認ください。活動を負担に感じるときは、休会制度の有無と休会中の費用を担当者に確認する方法もあります。14社の休会の条件は<Link href="/knowledge/konkatsu-tettai-dansei/" className={linkCls}>婚活からの撤退を考える男性へ</Link>のページで比較しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ（いずれも{CHECKED}確認）。掲載順は優劣を示すものではありません。サービス内容は変更されることがあるため、ご契約前に各社の公式サイトで最新情報をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>確認できなかった情報</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>「婚活がうまくいかない」と感じている女性の割合と、その理由を直接たずねた公的統計</li>
              <li>35歳以上の未婚女性の「独身でいる理由」（第17回出生動向基本調査の概要では34歳までを掲載）</li>
              <li>女性が結婚相手に希望する年収額の公的統計</li>
              <li>お見合い後のお断り理由の内訳（IBJと上記6社の確認したページには記載なし）</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/futsuu-josei/" className={pill}>統計でみる「普通の女性」</Link>
            <Link href="/knowledge/konkatsu-shashin-josei/" className={pill}>婚活写真の女性の服装</Link>
            <Link href="/knowledge/konkatsu-line-hindo/" className={pill}>婚活のLINE頻度</Link>
            <Link href="/knowledge/omiai-moshikomi/" className={pill}>お見合いは女性から申し込めるか</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>年齢別の未婚者の男女比</Link>
            <Link href="/knowledge/toshinosa/" className={pill}>年の差婚と夫婦の年齢差</Link>
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/30sai/" className={pill}>30歳で結婚できないと感じたら</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/knowledge/konkatsu-umakuikanai-dansei/" className={pill}>婚活がうまくいかない30代男性へ</Link>
            <Link href="/knowledge/omiai-kekka/" className={pill}>お見合いの結果と返事の期限</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>よくある質問</h2>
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

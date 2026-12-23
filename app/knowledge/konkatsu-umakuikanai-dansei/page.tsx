import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「婚活 うまくいかない 男 30代」。30代男性が、婚活が進まないときに数字で確かめられる点（IBJの30代男性の成婚者・退会者の差、
// 年齢差の希望と実際、年収別の成婚率、女性が相手に求める条件）を一次資料で整理する。すべて 2026-12-23 に当サイトが直接取得して確認。
// 書き分け：撤退・休会は /knowledge/konkatsu-tettai-dansei/、結婚意思・独身理由・交際経験は /knowledge/kekkon-fuan-dansei/、
// 出会いの場は /knowledge/30s-deai/、年収別の分布は /knowledge/income-male-*/。本ページはこれらに無い30代男性の数字を中心にする。
//
// ■ 令和7年国勢調査 人口等基本集計【不詳補完値】第4-3表（男女、年齢5歳階級、配偶関係）e-Stat statInfId=000040506666（fileKind=0・xlsx・シート wb04_03）
//   行＝00000_全国・0_国籍総数・男／女の「総数」「未婚」「配偶関係「不詳」」、列＝04_30～34歳・05_35～39歳。未婚率＝未婚÷（総数−不詳）。→ census_43_zenkoku.csv
//   男 30〜34歳 1,761,319/(3,273,933−11)=53.8%、35〜39歳 1,430,329/(3,426,488−7)=41.7%
//   女 30〜34歳 1,303,738/(3,110,265−9)=41.9%、35〜39歳 976,283/(3,281,887−22)=29.7%
//   同じ年齢層の未婚女性100人あたりの未婚男性：1,761,319÷1,303,738×100=135.1、1,430,329÷976,283×100=146.5
// ■ IBJ「成婚白書 2024年度版」https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf（2024年の会員データ。図は画像から目視で転記）→ ibj_figures.csv
//   ・p.16 図2_3 成婚者・退会者代表値比較（男性・中央値）：年齢37／41、在籍日数305／465、申込数51／30、申受数36／6、お見合い数12／3、交際数5／1
//     1か月あたり（当サイト計算）＝中央値÷在籍日数の中央値×30：申込 51÷305×30=5.0、30÷465×30=1.9／お見合い 12÷305×30=1.2、3÷465×30=0.2
//   ・p.17 図2_4・図2_5 年代別 お見合い・交際の代表値（中央値）：男性30代 成婚者 お見合い12・交際5・交際移行率40.1%／退会者 5・1・23.1%
//   ・p.19 図2_7 年齢層ごとの成婚率（成婚者÷（成婚者＋退会者））：男性30〜34歳49.0%、35〜39歳46.2%
//   ・p.19 図2_8 男性 成婚相手の代表値（中央値）：30〜34歳 相手31歳・年齢差−1歳、35〜39歳 相手34歳・−3歳
//   ・p.21 図2_11 年齢層別の年収と成婚率（2024年・男性）：30〜34歳・35〜39歳の行（300万円未満〜1,000万円以上の9区分）
//   ・p.37 図4_4「喫煙」と成婚率（男性）：吸わない40.6%、あまり吸わない24.9%、吸う22.8%
// ■ IBJ「数字でIBJチェック！」https://www.ibjapan.com/ibj/data/（2026年9月時点の会員）男女比 男55.9%・女44.1%、年代比（男）20代8.3・30代前半21.0・30代後半23.9・
//   40代前半17.9・40代後半11.9・50代以上17.0、（女）16.5・27.9・25.7・14.8・6.5・8.6。
//   会員100人あたりの人数（当サイト計算）＝年代比×男女比÷100 → ibj_member_per100.csv（30代男性 (21.0+23.9)×0.559=25.1、20代女性 16.5×0.441=7.3）
// ■ IBJ結婚みらい研究所「結婚相手に求める優先度ランキング」https://www.ibjapan.jp/mirai-lab/survey-report/1251/（2026年10月8〜15日・IBJ会員2,888名＝男性2,021・女性867。図は画像から転記）
// ■ 第17回出生動向基本調査（2025年）結果の概要 図表3-3（p.47）グラフデータ https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure3-3.csv（cp932）
//   対象は「いずれ結婚するつもり」と回答した18〜34歳の未婚者。女性 総数1,388。重視＋考慮＝度数の和÷総数 → cond.csv
//   人がら (1212+130)/1388=96.7、家事・育児 (950+368)/1388=95.0、仕事への理解と協力 (748+520)/1388=91.4、経済力 (541+712)/1388=90.3、
//   容姿 (341+803)/1388=82.4、職業 (360+748)/1388=79.8、共通の趣味 (335+637)/1388=70.0、学歴 (163+565)/1388=52.4。「重視する」だけの割合も cond.csv
// ■ 希望する年齢差：第16回出生動向基本調査（2021年）独身者調査 表3-1-2 e-Stat statInfId=000040094921（fileKind=1・cp932）。
//   男性は 希望する結婚年齢−希望する相手の年齢、女性は 希望する相手の年齢−希望する結婚年齢。不詳は除外。年齢は調査時。→ agegap.csv
//   男性30〜34歳 258人（妻が年上9／同い年68／夫1〜2歳上17／3〜4歳上25／5歳以上上139）、35〜39歳 217人（6／39／8／24／140）
//   女性25〜29歳 396人（27／157／87／57／68）、30〜34歳 223人（24／85／38／40／36）
// ■ 実際の年齢差：人口動態統計（確定数）2025年 中巻 婚姻 第5表 e-Stat statInfId=000040503722（fileKind=1・cp932）「夫－初婚*妻－初婚」。
//   夫の年齢で集計し、年齢差＝夫−妻。夫30〜34歳 56,362組（11,755／8,851／14,843／10,620／10,293）、35〜39歳 25,038組（3,498／2,454／4,763／4,428／9,895）
//   検算：妻30〜34歳で集計すると夫が年下36.7%・同い年17.2%で、/knowledge/konkatsu-umakuikanai-josei/ の値と一致。
// ■ 確認できなかったこと：IBJの30代男性に限った申込数・申受数・在籍日数、お見合いのお断り理由の内訳、30代女性に限った「求める条件」の公的統計、
//   第17回出生動向基本調査の希望年齢のクロス集計

const CHECKED = "2026年12月23日";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506666";
const HAKUSHO24_PDF_URL = "https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const LAB_1251 = "https://www.ibjapan.jp/mirai-lab/survey-report/1251/";
const IPSS_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const IPSS_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const T_HOPE_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040094921";
const T_MARRIAGE_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503722";

const TITLE = "婚活がうまくいかない30代男性へ｜成婚者のお見合い12回、年齢差の希望と実際【公表データ】";
const DESCRIPTION =
  "婚活がうまくいかない30代男性に向けて、確かめられる点を公表データで整理しました。IBJで成婚した30代男性と退会した男性の活動量、年齢差の希望と実際の夫婦の差、年収別の成婚率、女性が相手に求める条件を掲載しています。";

// 令和7年国勢調査 不詳補完値 第4-3表（全国・国籍総数）
const censusRows = [
  { age: "30〜34歳", mRate: "53.8%", mNum: "1,761,319人", fRate: "41.9%", fNum: "1,303,738人", ratio: "135.1人" },
  { age: "35〜39歳", mRate: "41.7%", mNum: "1,430,329人", fRate: "29.7%", fNum: "976,283人", ratio: "146.5人" },
];

// 成婚白書 2024年度版 図2_4・図2_5（30代男性・中央値）
const activityRows = [
  { label: "お見合い数", married: "12回", left: "5回", note: "2.4倍" },
  { label: "交際数（プレ交際に進んだ人数）", married: "5人", left: "1人", note: "5.0倍" },
  { label: "交際移行率（交際数÷お見合い数）", married: "40.1%", left: "23.1%", note: "17.0ポイント差" },
];

// 年齢差（夫−妻）の分布。希望＝第16回出生動向基本調査 表3-1-2、実際＝人口動態統計 2025年 中巻 婚姻 第5表（初婚どうし・夫の年齢で集計）。当サイト集計
const gapRows = [
  { group: "未婚男性の希望", age: "30〜34歳", n: "258人", older: "3.5%", same: "26.4%", g12: "6.6%", g34: "9.7%", g5: "53.9%" },
  { group: "未婚男性の希望", age: "35〜39歳", n: "217人", older: "2.8%", same: "18.0%", g12: "3.7%", g34: "11.1%", g5: "64.5%" },
  { group: "実際の初婚夫婦", age: "夫30〜34歳", n: "56,362組", older: "20.9%", same: "15.7%", g12: "26.3%", g34: "18.8%", g5: "18.3%" },
  { group: "実際の初婚夫婦", age: "夫35〜39歳", n: "25,038組", older: "14.0%", same: "9.8%", g12: "19.0%", g34: "17.7%", g5: "39.5%" },
  { group: "（参考）未婚女性の希望", age: "25〜29歳", n: "396人", older: "6.8%", same: "39.6%", g12: "22.0%", g34: "14.4%", g5: "17.2%" },
  { group: "（参考）未婚女性の希望", age: "30〜34歳", n: "223人", older: "10.8%", same: "38.1%", g12: "17.0%", g34: "17.9%", g5: "16.1%" },
];

// 数字でIBJチェック！（2026年9月時点）の年代比×男女比（当サイト計算・会員100人あたり）
const memberRows = [
  { age: "20代", m: "4.6人", f: "7.3人" },
  { age: "30代前半", m: "11.7人", f: "12.3人" },
  { age: "30代後半", m: "13.4人", f: "11.3人" },
  { age: "40代前半", m: "10.0人", f: "6.5人" },
];

// 成婚白書 2024年度版 図2_11（男性・成婚率＝成婚者÷（成婚者＋退会者））
const incomeBands = ["300万円未満", "300〜400万円", "400〜500万円", "500〜600万円", "600〜700万円", "700〜800万円", "800〜900万円", "900〜1,000万円", "1,000万円以上"];
const incomeRows = [
  { age: "30〜34歳", v: ["17%", "28%", "44%", "56%", "59%", "65%", "63%", "54%", "54%"] },
  { age: "35〜39歳", v: ["13%", "23%", "37%", "47%", "57%", "58%", "59%", "68%", "57%"] },
];

// 第17回出生動向基本調査 図表3-3（18〜34歳・結婚の意思がある未婚女性 1,388人）。当サイトが度数から計算
const condRows = [
  { label: "人がら", both: "96.7%", strong: "87.3%" },
  { label: "家事・育児の能力や姿勢", both: "95.0%", strong: "68.4%" },
  { label: "仕事への理解と協力", both: "91.4%", strong: "53.9%" },
  { label: "経済力", both: "90.3%", strong: "39.0%" },
  { label: "容姿", both: "82.4%", strong: "24.6%" },
  { label: "職業", both: "79.8%", strong: "25.9%" },
  { label: "共通の趣味", both: "70.0%", strong: "24.1%" },
  { label: "学歴", both: "52.4%", strong: "11.7%" },
];

// IBJ結婚みらい研究所（2026年10月・IBJ会員）「条件が良くても『結婚は難しい』と感じる理由」（複数回答）
const ngRows = [
  { label: "会話が噛み合わない", f: "83.5%", m: "69.3%" },
  { label: "清潔感がない", f: "77.3%", m: "31.3%" },
  { label: "金銭感覚が合わない", f: "65.4%", m: "51.0%" },
  { label: "約束を守らない", f: "64.8%", m: "50.7%" },
  { label: "感情の起伏が激しい", f: "64.5%", m: "55.7%" },
  { label: "束縛・干渉が強い", f: "53.2%", m: "30.9%" },
  { label: "家事育児への考え方が合わない", f: "46.4%", m: "27.1%" },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/konkatsu-umakuikanai-dansei/" },
};

const faqs = [
  {
    q: "30代男性は結婚相談所で不利なのですか？",
    a: "IBJの「成婚白書 2024年度版」では、男性の成婚率（成婚者÷（成婚者＋退会者））は30〜34歳が49.0%、35〜39歳が46.2%で、年齢層のなかで最も高い水準でした。一方、2026年9月時点のIBJの会員100人あたりでは、30代後半の男性13.4人に対し30代後半の女性は11.3人で、同年代では男性のほうが多くなっています（当サイト計算）。",
  },
  {
    q: "成婚した30代男性は、何回くらいお見合いをしていますか？",
    a: "IBJの「成婚白書 2024年度版」では、成婚した30代男性のお見合い数は中央値で12回、交際に進んだ人数は5人でした。成婚せずに退会した30代男性は5回・1人です。IBJ加盟相談所の会員のデータで、お見合いを増やせば成婚できることを示したものではありません。",
  },
  {
    q: "お相手の年齢の条件は、どう考えるとよいですか？",
    a: "30〜34歳の未婚男性の53.9%が5歳以上年下の相手を希望していますが（2021年調査）、2025年に初婚どうしで結婚した30〜34歳の夫のうち、妻が5歳以上年下だったのは18.3%で、妻が年上だった夫は20.9%でした（当サイト集計）。検索する年齢の範囲に同い年や年上を含めるかどうかが、確認できる点の一つです。",
  },
  {
    q: "女性は結婚相手に何を求めていますか？",
    a: "第17回出生動向基本調査（2025年）では、結婚の意思がある18〜34歳の未婚女性が「重視する」と答えた割合は、人がら87.3%、家事・育児の能力や姿勢68.4%、仕事への理解と協力53.9%、経済力39.0%の順でした。IBJ会員への調査では、条件が良くても結婚は難しいと感じる理由に、女性の77.3%が「清潔感がない」を挙げています。",
  },
  {
    q: "お見合いの後に交際に進めないときは、何を確認すればよいですか？",
    a: "IBJのデータでは、成婚した30代男性の交際移行率（交際数÷お見合い数）は40.1%、退会した30代男性は23.1%でした。お相手の相談所からお断りの理由が共有されるか、どの範囲まで伝えてもらえるかは相談所によって異なるため、所属する相談所の担当者にご確認ください。",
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
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/konkatsu-umakuikanai-dansei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "婚活がうまくいかない30代男性へ", item: "https://mu-su-bi-ba.com/knowledge/konkatsu-umakuikanai-dansei/" },
  ],
};

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const nameCell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal min-w-[9rem]";
const linkCls = "text-[#A08447] underline";
const h2Cls = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const src = "text-xs text-[#2C2C2C]/55";

export default function KnowledgeKonkatsuUmakuikanaiDansei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "婚活がうまくいかない30代男性へ" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活がうまくいかない30代男性へ｜成婚した30代男性の活動量と、年齢差の希望と実際を公表データで確認
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（同日にe-Stat、国立社会保障・人口問題研究所、IBJの公式サイトで確認。割合の集計・倍率の計算は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />確認できる点は「お見合い後の交際移行率」「お相手の年齢の範囲」「女性が重視する条件」の3つです
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>交際移行率</strong>：IBJで成婚した30代男性はお見合い<strong>12回</strong>・交際<strong>5人</strong>（中央値）で、お見合いから交際に進んだ割合は<strong>40.1%</strong>でした。成婚せずに退会した30代男性は5回・1人・23.1%です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>お相手の年齢の範囲</strong>：30〜34歳の未婚男性の<strong>53.9%</strong>が5歳以上年下の相手を希望していますが、2025年に初婚どうしで結婚した30〜34歳の夫で、妻が5歳以上年下だったのは<strong>18.3%</strong>でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>女性が重視する条件</strong>：結婚の意思がある18〜34歳の未婚女性が「重視する」と答えた割合は、人がら87.3%、家事・育児の能力や姿勢<strong>68.4%</strong>、仕事への理解と協力53.9%で、経済力（39.0%）より高くなっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>30代はIBJで男性の成婚率が最も高い年代です（30〜34歳49.0%）。公表データは傾向を示すもので、個人の結果を決めるものではありません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2Cls}>30代男性の未婚率と、同じ年代の未婚女性の人数</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和7年（2025年）国勢調査では、30〜34歳の男性の<strong>53.8%</strong>、35〜39歳の男性の<strong>41.7%</strong>が未婚でした。同じ年齢層の女性の未婚率はそれぞれ41.9%・29.7%で、未婚の人数は男性のほうが多くなっています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性の未婚率</th><th className={th}>未婚男性</th><th className={th}>女性の未婚率</th><th className={th}>未婚女性</th><th className={th}>未婚女性100人あたりの未婚男性</th></tr></thead>
                <tbody>
                  {censusRows.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}><strong>{r.mRate}</strong></td><td className={td}>{r.mNum}</td><td className={td}>{r.fRate}</td><td className={td}>{r.fNum}</td><td className={td}>{r.ratio}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              同じ年齢層で比べると、35〜39歳では未婚女性100人に対して未婚男性が146.5人です。実際の夫婦は同い年どうしとは限らないため目安ですが、30代男性にとって、同年代のなかでお相手を探す人数の条件は女性より厳しいといえます。結婚の意思や独身でいる理由は<Link href="/knowledge/kekkon-fuan-dansei/" className={linkCls}>結婚できる気がしない男性へ</Link>、年齢を組み合わせた男女比は<Link href="/knowledge/mikon-danjohi/" className={linkCls}>年齢別の未婚者の男女比</Link>のページで扱っています。
            </p>
            <p className={src}>出典：総務省統計局「令和7年国勢調査」人口等基本集計【不詳補完値】<a href={CENSUS_URL} {...ext}>第4-3表（e-Stat）</a>（{CHECKED}確認）。全国・国籍総数。未婚率は、未婚の人数を総数から配偶関係「不詳」を除いた人数で割って当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>成婚した30代男性と退会した30代男性の活動量（IBJ）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJは「成婚白書 2024年度版」で、2024年に成婚した会員と、成婚せずに退会した会員のお見合い数・交際数を年代別に公表しています。30代男性の中央値は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>30代男性の中央値（2024年）</th><th className={th}>成婚した男性</th><th className={th}>退会した男性</th><th className={th}>差</th></tr></thead>
                <tbody>
                  {activityRows.map((r) => (
                    <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={nameCell}>{r.label}</td><td className={td}><strong>{r.married}</strong></td><td className={td}>{r.left}</td><td className={td}>{r.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>差はお見合いより交際の段階で大きい</strong>：お見合い数の差は2.4倍ですが、交際に進んだ人数は5.0倍です。退会した30代男性は、お見合い4〜5回で交際1人という割合でした。</li>
              <li><strong>申し込みの件数</strong>：年代を分けない男性全体の中央値では、成婚した男性の申込数は51件、退会した男性は30件です。在籍日数の中央値（305日・465日）で割ると、1か月あたり約5.0件と約1.9件、お見合いは約1.2回と約0.2回になります（当サイト計算）。</li>
              <li><strong>申し込まれる件数</strong>：男性全体の申受数（お相手から申し込まれた件数）の中央値は、成婚した男性36件、退会した男性6件でした。</li>
            </ul>
            <p>
              これらは成婚した方と退会した方を比べた結果で、活動量を増やせば成婚できるという因果関係を示すものではありません。男性全体では、退会した方の年齢の中央値は41歳と成婚した方（37歳）より高く、年収の中央値も550万円と成婚した方（650万円）より低いなど、活動量以外の違いもあります。在籍日数と休会の判断は<Link href="/knowledge/konkatsu-tettai-dansei/" className={linkCls}>婚活からの撤退を考える男性へ</Link>、IBJの成婚率の定義は<Link href="/knowledge/seikon-ritsu/" className={linkCls}>結婚相談所の成婚率</Link>のページで整理しています。
            </p>
            <p className={src}>出典：<a href={HAKUSHO24_PDF_URL} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a> 16ページ 図2_3、17ページ 図2_4・図2_5（{CHECKED}確認）。IBJ加盟相談所の会員のデータで、婚活をしている男性全体を表すものではありません。交際数はプレ交際に進んだ人数、交際移行率は交際数をお見合い数で割った値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>お相手の年齢の希望と、実際の夫婦の年齢差</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              第16回出生動向基本調査（2021年）の集計表から、結婚の意思がある未婚男性が希望する年齢差を当サイトが計算し、2025年に結婚生活に入った初婚どうしの夫婦の年齢差を夫の年齢別に並べました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>年齢</th><th className={th}>妻が年上</th><th className={th}>同い年</th><th className={th}>夫が1〜2歳年上</th><th className={th}>夫が3〜4歳年上</th><th className={th}>夫が5歳以上年上</th><th className={th}>集計数</th></tr></thead>
                <tbody>
                  {gapRows.map((r) => (
                    <tr key={r.group + r.age} className="border-t border-[#E5DCCF]"><td className={nameCell}>{r.group}</td><td className={td}>{r.age}</td><td className={td}>{r.older}</td><td className={td}>{r.same}</td><td className={td}>{r.g12}</td><td className={td}>{r.g34}</td><td className={td}><strong>{r.g5}</strong></td><td className={td}>{r.n}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>30代前半で、希望と実際の差が大きい</strong>：5歳以上年下の相手を希望する30〜34歳の未婚男性は53.9%ですが、実際に初婚どうしで結婚した30〜34歳の夫では18.3%でした。35〜39歳では希望64.5%に対し実際39.5%です。</li>
              <li><strong>妻が年上の夫婦は約5組に1組</strong>：30〜34歳の夫の20.9%は妻が年上でした。年上の相手を希望する同年代の未婚男性は3.5%です。</li>
              <li><strong>女性側の希望</strong>：5歳以上年上の相手を希望する25〜29歳の未婚女性は17.2%で、同い年の希望（39.6%）が最も多くなっています。</li>
            </ul>
            <p>
              IBJの成婚者でも、30〜34歳の男性の成婚相手の年齢は中央値で31歳（年齢差−1歳）、35〜39歳は34歳（−3歳）でした。また、2026年9月時点のIBJ会員の構成から計算すると、会員100人あたりの20代女性は7.3人で、30代男性（25.1人）の3分の1以下です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>IBJ会員の年代（2026年9月）</th><th className={th}>会員100人あたりの男性</th><th className={th}>会員100人あたりの女性</th></tr></thead>
                <tbody>
                  {memberRows.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              申し込みが承諾されにくい場合、検索している年齢の範囲に当てはまる女性会員の数と、その女性たちが希望する年齢の範囲の両方が影響している可能性があります。年齢の条件を同い年や年上まで広げた場合に対象の人数がどう変わるかは、担当者に確認できます。夫婦全体の年齢差の推移は<Link href="/knowledge/toshinosa/" className={linkCls}>年の差婚と夫婦の年齢差</Link>のページで確認できます。
            </p>
            <p className={src}>出典：国立社会保障・人口問題研究所「第16回出生動向基本調査」<a href={T_HOPE_URL} {...ext}>独身者調査 表3-1-2（e-Stat）</a>、厚生労働省「人口動態統計（確定数）」2025年 <a href={T_MARRIAGE_URL} {...ext}>中巻 婚姻 第5表（e-Stat）</a>の初婚どうしの夫婦、<a href={HAKUSHO24_PDF_URL} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a> 19ページ 図2_8、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（いずれも{CHECKED}確認）。希望は調査時の年齢別で、希望年齢が不詳の方を除いています。希望と実際では調査年と対象者が異なるため、目安としてご覧ください。会員100人あたりの人数は、IBJが公表する年代比に男女比（男性55.9%・女性44.1%）を掛けて当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>30代男性の年収別の成婚率（IBJ）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJは、男性の年齢層と年収の区分ごとに成婚率を公表しています。30代の2つの年齢層を抜き出すと次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年収</th>{incomeBands.map((b) => (<th key={b} className={th}>{b}</th>))}</tr></thead>
                <tbody>
                  {incomeRows.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={nameCell}>{r.age}の男性</td>{r.v.map((x, i) => (<td key={i} className={td}>{x}</td>))}</tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>400万円台までは成婚率が低い</strong>：30〜34歳では、300万円未満17%・300万円台28%・400万円台44%で、500万円台（56%）から5割を超えます。</li>
              <li><strong>年収が高いほど上がり続けるわけではない</strong>：30〜34歳の成婚率は700万円台の65%が最も高く、900万円以上では54%です。</li>
            </ul>
            <p>
              年収はすぐに変えられる条件ではありません。年収が400万円台までの方は、上の年齢差の節で取り上げた年齢の範囲や、次の節の女性が重視する条件など、ほかの点もあわせて見直すことが現実的です。年収別の未婚男性の分布は<Link href="/knowledge/income-male-400/" className={linkCls}>年収400万円の男性と結婚</Link>・<Link href="/knowledge/income-male-600/" className={linkCls}>年収600万円の男性と婚活</Link>のページで扱っています。
            </p>
            <p className={src}>出典：<a href={HAKUSHO24_PDF_URL} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a> 21ページ 図2_11「年齢層別の年収と成婚率の分布（2024年_男性成婚者）」（{CHECKED}確認）。成婚率は成婚者÷（成婚者＋退会者）で、活動中の会員は含まれません。区分ごとの人数は公表されていません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>女性が結婚相手に求める条件と、「難しい」と感じる理由</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              第17回出生動向基本調査（2025年）は、結婚の意思がある18〜34歳の未婚者に、結婚相手の8つの条件をどの程度重視するかをたずねています。女性の回答は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚相手の条件（未婚女性）</th><th className={th}>「重視する」</th><th className={th}>「重視する」＋「考慮する」</th></tr></thead>
                <tbody>
                  {condRows.map((r) => (
                    <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={nameCell}>{r.label}</td><td className={td}><strong>{r.strong}</strong></td><td className={td}>{r.both}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「考慮する」まで含めると、経済力も90.3%と高い割合です。一方、「重視する」に限ると、家事・育児の能力や姿勢（68.4%）と仕事への理解と協力（53.9%）が経済力（39.0%）を上回ります。プロフィールやお見合いの場で、家事の分担や共働きへの考え方を具体的に伝えられるかどうかが、確認できる点の一つです。
            </p>
            <p>
              IBJ結婚みらい研究所が2026年10月にIBJ会員へ行った調査では、条件が良くても結婚相手として「難しい」と感じる理由として、次の項目が挙げられました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>「結婚は難しい」と感じる理由</th><th className={th}>女性（867名）</th><th className={th}>男性（2,021名）</th></tr></thead>
                <tbody>
                  {ngRows.map((r) => (
                    <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={nameCell}>{r.label}</td><td className={td}><strong>{r.f}</strong></td><td className={td}>{r.m}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>清潔感の差が最も大きい</strong>：「清潔感がない」を挙げた女性は77.3%で、男性（31.3%）との差は46.0ポイントでした。</li>
              <li><strong>条件を超えて結婚したいと思える決め手</strong>：女性の78.4%が「一緒にいて自然体でいられる」、74.5%が「自分を大切にしてくれる」を挙げています。「自分を大切にしてくれる」を挙げた男性は45.9%で、男女の差が大きい項目です。</li>
              <li><strong>喫煙</strong>：IBJの2024年の男性会員の成婚率は、たばこを「吸わない」男性40.6%に対し、「吸う」男性は22.8%でした。</li>
            </ul>
            <p>
              お見合いでの話題は<Link href="/knowledge/omiai-shitsumon/" className={linkCls}>お見合いで聞くこと・控える話題</Link>、プロフィール写真は<Link href="/knowledge/omiai-shashin-dansei/" className={linkCls}>男性のお見合い写真</Link>、共働きの希望は<Link href="/knowledge/tomobataraki/" className={linkCls}>婚活と共働き</Link>のページで詳しく整理しています。
            </p>
            <p className={src}>出典：国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_PDF_URL} {...ext}>結果の概要</a> 図表3-3（47ページ）、<a href={IPSS_DATA_URL} {...ext}>同 グラフデータ（CSV）</a>（女性の総数1,388人。割合は度数から当サイトが計算）、<a href={LAB_1251} {...ext}>IBJ結婚みらい研究所「女性は『大切にされている』という実感が大事？結婚相手に求める優先度ランキング」</a>（2026年10月8〜15日・IBJ会員2,888名のオンライン調査・複数回答）、<a href={HAKUSHO24_PDF_URL} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a> 37ページ 図4_4（いずれも{CHECKED}確認）。出生動向基本調査は18〜34歳が対象で、30代後半の女性を含みません。</p>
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
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={nameCell}><strong>申し込み</strong><br />お見合いが成立しない</td><td className={cell}>成婚した男性の申込数は51件・1か月あたり約5.0件、申受数は36件（2024年・男性全体の中央値）</td><td className={cell}>検索している年齢・地域の条件に当てはまる女性会員の人数／年齢の範囲を同い年・年上まで広げた場合の人数の変化／プランの申し込み上限と残り件数／プロフィール文と写真の見直し</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={nameCell}><strong>お見合い</strong><br />交際に進まない</td><td className={cell}>成婚した30代男性の交際移行率は40.1%、退会した30代男性は23.1%（2024年）</td><td className={cell}>お相手のお断り理由を共有してもらえるか／服装・身だしなみの助言を受けられるか／会話の進め方と時間配分の振り返り</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={nameCell}><strong>交際</strong><br />真剣交際・成婚に進まない</td><td className={cell}>結婚の意思がある未婚女性の68.4%が、相手の家事・育児の能力や姿勢を「重視する」（2025年）</td><td className={cell}>お相手の気持ちを相談所を通じて確認できるか／住まい・仕事・家事の分担・子どもについて話し合う時期と順番／交際を続けるかどうかの判断時期</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              交際中の話し合いは<Link href="/knowledge/kari-kousai-kakunin/" className={linkCls}>仮交際で確認すること</Link>、各段階に進む割合は<Link href="/knowledge/kari-kousai-kakuritsu/" className={linkCls}>仮交際から真剣交際の確率</Link>のページで紹介しています。担当者と話し合っても改善が難しい場合は、プランの変更や相談所の乗り換えも選択肢です。費用が二重にかからないよう、先に<Link href="/knowledge/norikae/" className={linkCls}>結婚相談所の乗り換えガイド</Link>と<Link href="/knowledge/kaiyaku/" className={linkCls}>解約・返金のルール</Link>をご確認ください。
            </p>
            <p className={src}>出典：<a href={HAKUSHO24_PDF_URL} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a>、国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_PDF_URL} {...ext}>結果の概要</a>（いずれも{CHECKED}確認）。「担当者に確認する点」は、公表データをもとに当サイトがまとめたものです。サービス内容は相談所やプランによって異なります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>確認できなかった情報</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>「婚活がうまくいかない」と感じている30代男性の割合と、その理由を直接たずねた公的統計</li>
              <li>IBJの30代男性に限った申込数・申受数・在籍日数（成婚白書 2024年度版の年代別の表はお見合い数・交際数・交際移行率のみ）</li>
              <li>図2_11の年齢層・年収区分ごとの人数</li>
              <li>お見合い後のお断り理由の内訳</li>
              <li>30代後半の女性が結婚相手に求める条件の公的統計（第17回出生動向基本調査の概要は18〜34歳が対象）</li>
              <li>第17回出生動向基本調査の、希望する結婚相手の年齢の集計表</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kekkon-fuan-dansei/" className={pill}>結婚できる気がしない男性へ</Link>
            <Link href="/knowledge/konkatsu-tettai-dansei/" className={pill}>婚活からの撤退を考える男性へ</Link>
            <Link href="/knowledge/30s-deai/" className={pill}>30代の出会いの場</Link>
            <Link href="/compare/30s/" className={pill}>30代向けの結婚相談所の比較</Link>
            <Link href="/knowledge/konkatsu-umakuikanai-josei/" className={pill}>婚活がうまくいかない女性へ</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>年齢別の未婚者の男女比</Link>
            <Link href="/knowledge/toshinosa/" className={pill}>年の差婚と夫婦の年齢差</Link>
            <Link href="/knowledge/income-male-400/" className={pill}>年収400万円の男性と結婚</Link>
            <Link href="/knowledge/omiai-shashin-dansei/" className={pill}>男性のお見合い写真</Link>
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

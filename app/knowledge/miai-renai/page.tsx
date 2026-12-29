import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値は一次資料から転記。第17回の値は当サイトの他ページで確認済みの値をそのまま使用し、確認日は各ページの記録どおり。
// ■ 第17回出生動向基本調査（2025年6月実施・2026年9月公表）結果の概要
// ・結婚年2020〜24年の構成割合（恋愛結婚71.4%・見合い結婚8.9%（52/587）・ネット18.6%）：図表5-2。
//   値と確認日（2026-12-24）は /knowledge/renai-shitakunai-dansei/ の記録から転記（出典表記も同ページと同じ：掲載グラフのデータ・概要 PDF p.57〜58）
// ・知り合ったきっかけ（第15回・第16回・第17回の行。客体数894（当サイト合算）・718・570）：図表5-3、JNFS17gaiyoFigure5-3.csv。
//   値と確認日（2026-12-16）は /knowledge/kekkonsoudanjo-toha/ の記録から転記
// ・結婚形態別の平均知り合い年齢・平均初婚年齢・平均交際期間（第17回）：図表5-1、JNFS17gaiyoFigure5-1.csv。
//   値（年齢は小数第2位を四捨五入した1桁表示、交際期間は小数第2位）と確認日（2026-12-14）は /knowledge/deai-nenrei/ の記録から転記。
//   夫の平均知り合い年齢も同ページの表（恋愛24.6・見合い31.2・ネット29.2）から転記。客体数は妻の客体数（536・375・49・108）
// ■ 第16回出生動向基本調査（2021年6月実施）報告書・単純集計表（2026-11-23 確認。第17回の値がない項目のみ）
// ・見合い結婚・恋愛結婚・ネットの構成割合の推移（結婚年次別、1930〜39年〜2019〜21年（6月））：『現代日本の結婚と出産―第16回出生動向基本調査（独身者調査ならびに夫婦調査）報告書』（2023年8月公表）第Ⅱ部 図表5-2-1
// ・妻の初婚年齢別の見合い結婚の割合（30〜34歳13.3%・35歳以上26.9%）：同 図表5-2-3 本文。知り合った年齢35歳以上で見合い結婚が4割：同 図表5-2-4 本文
// ・「見合いで」「結婚相談所で」の内訳（5,482組）：第16回出生動向基本調査 単純集計表（夫婦調査）問3
// ・夫婦調査の有効票数・回収率：第16回
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・不一致の記録：図表5-3 CSV の第16回「ネット（インターネット）で」11.0%（718組）は、第16回報告書 図表5-2-2 の6.0%（486組）・13.6%（398組）と集計の区切り・客体数が異なる。
//   本ページでは第16回報告書 図表5-2-2 の表を図表5-3（同一CSVの3回分）に置き換え、両者を同じ表・文に並べない

const SURVEY_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou16/doukou16_gaiyo.asp";
const REPORT_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou16/JNFS16_Report04.pdf";
const FREQ_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou16/JNFS16C_FreqTable.html";
const JNFS17_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const JNFS17_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const JNFS17_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const FIG51_CSV = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure5-1.csv";
const FIG53_CSV = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure5-3.csv";

// 図表5-2-1 結婚年次別にみた、恋愛結婚・見合い結婚の構成割合（初婚どうしの夫婦・%）
const trend = [
  { year: "1930〜39年", renai: "13.4", miai: "69.0", net: "—" },
  { year: "1940〜44年", renai: "14.6", miai: "69.1", net: "—" },
  { year: "1945〜49年", renai: "21.4", miai: "59.8", net: "—" },
  { year: "1950〜54年", renai: "33.0", miai: "54.0", net: "—" },
  { year: "1955〜59年", renai: "36.2", miai: "53.9", net: "—" },
  { year: "1960〜64年", renai: "41.1", miai: "49.8", net: "—" },
  { year: "1965〜69年", renai: "48.6", miai: "44.9", net: "—" },
  { year: "1970〜74年", renai: "61.5", miai: "33.0", net: "—" },
  { year: "1975〜79年", renai: "66.7", miai: "30.4", net: "—" },
  { year: "1980〜84年", renai: "72.6", miai: "24.9", net: "—" },
  { year: "1985〜89年", renai: "80.2", miai: "17.7", net: "—" },
  { year: "1990〜94年", renai: "84.8", miai: "12.7", net: "—" },
  { year: "1995〜99年", renai: "87.2", miai: "7.7", net: "—" },
  { year: "2000〜04年", renai: "87.4", miai: "6.2", net: "—" },
  { year: "2005〜09年", renai: "88.0", miai: "5.3", net: "—" },
  { year: "2010〜14年", renai: "87.9", miai: "5.3", net: "—" },
  { year: "2015〜18年", renai: "84.9", miai: "8.1", net: "6.1" },
  { year: "2019〜21年（6月）", renai: "74.8", miai: "9.8", net: "15.1" },
];

// 第17回 結果の概要 図表5-3（JNFS17gaiyoFigure5-3.csv の割合列。過去5年間に結婚した初婚どうしの夫婦・%）
const routes = [
  { name: "職場や仕事で", r15: "28.2", r16: "25.6", r17: "20.9" },
  { name: "友人・兄弟姉妹を通じて", r15: "30.8", r16: "24.9", r17: "20.2" },
  { name: "ネット（インターネット）で", r15: "選択肢なし", r16: "11.0", r17: "20.2" },
  { name: "学校で", r15: "11.7", r16: "13.8", r17: "14.0" },
  { name: "結婚相談所で（オンラインを含む）", r15: "2.5", r16: "6.7", r17: "7.7" },
  { name: "見合いで（親せき・上役などの紹介も含む）", r15: "3.9", r16: "2.2", r17: "1.1" },
];

// 第17回 結果の概要 図表5-2（結婚年2020〜24年の初婚どうしの夫婦・%）
const recent = [
  { name: "恋愛結婚", p: "71.4" },
  { name: "見合い結婚（見合い・結婚相談所）", p: "8.9" },
  { name: "ネットを通じた結婚", p: "18.6" },
];

export const metadata: Metadata = {
  title: "お見合い結婚と恋愛結婚の割合｜見合いは8.9%、ネットの18.6%が上回る（出生動向基本調査）",
  description:
    "国立社会保障・人口問題研究所の第17回出生動向基本調査（2025年）では、2020〜24年に結婚した初婚どうしの夫婦のうち見合い結婚は8.9%、恋愛結婚は71.4%、ネットを通じた結婚は18.6%でした。第16回調査の報告書による1930年代からの推移、知り合ったきっかけの内訳、結婚相談所での出会いの割合を図表番号つきで整理しています。",
  alternates: { canonical: "/knowledge/miai-renai/" },
};

const faqs = [
  {
    q: "現在、お見合い結婚の割合はどのくらいですか？",
    a: "国立社会保障・人口問題研究所の第17回出生動向基本調査（2025年6月実施）では、2020〜24年に結婚した初婚どうしの夫婦のうち、見合い結婚は8.9%、恋愛結婚は71.4%、ネットを通じた結婚は18.6%でした（結果の概要 図表5-2）。調査では、知り合ったきっかけが「見合いで（親せき・上役などの紹介も含む）」または「結婚相談所で（オンラインを含む）」の結婚を見合い結婚としています。",
  },
  {
    q: "恋愛結婚が見合い結婚を上回ったのはいつごろですか？",
    a: "第16回出生動向基本調査（2021年）の結婚年次別の集計では、1960〜64年の結婚は見合い結婚49.8%・恋愛結婚41.1%でしたが、1965〜69年の結婚で恋愛結婚48.6%・見合い結婚44.9%となり、恋愛結婚が上回りました（報告書 図表5-2-1）。同じ第16回調査の集計では、見合い結婚は2005〜14年の結婚で5.3%まで下がり、2015〜18年の結婚で8.1%、2019〜21年（6月）の結婚で9.8%でした。第17回調査（2025年）では、2020〜24年の結婚の見合い結婚は8.9%です（結果の概要 図表5-2。結婚年の区切りが異なるため、第16回の推移とは別に示しています）。",
  },
  {
    q: "結婚相談所で知り合って結婚した夫婦はどのくらいいますか？",
    a: "出生動向基本調査では、結婚相談所での出会いは「見合い結婚」に含めて集計されています。第17回調査（2025年）の結果の概要 図表5-3では、調査時点から過去5年間に結婚した初婚どうしの夫婦（570組）のうち、知り合ったきっかけが「結婚相談所で（オンラインを含む）」の夫婦は7.7%、「見合いで」は1.1%でした。なお、第16回（2021年）調査の単純集計表（問3、初婚どうしの夫婦5,482組・結婚年を限定しない集計）では、「見合いで」が3.8%、「結婚相談所で（オンラインを含む）」が2.6%です。",
  },
  {
    q: "お見合い結婚は恋愛結婚より離婚しにくいのですか？",
    a: "公的統計では比較できません。出生動向基本調査の夫婦調査は調査時点で夫婦である方を対象とする調査で、離婚した夫婦の出会い方は集計されていません。当サイトでは、知り合ったきっかけ別に離婚率を集計した公的統計を2026年11月23日時点で確認できませんでした。見合い結婚と恋愛結婚のどちらが離婚しにくいかを示す根拠はないため、当サイトでは比較を掲載していません。",
  },
  {
    q: "マッチングアプリなどネットで知り合って結婚した夫婦はどのくらいいますか？",
    a: "第17回出生動向基本調査（2025年）では、2020〜24年に結婚した初婚どうしの夫婦のうち、ネットを通じた結婚は18.6%でした（結果の概要 図表5-2）。調査時点から過去5年間に結婚した夫婦の知り合ったきっかけでは、「ネット（インターネット）で」が20.2%で、「職場や仕事で」の20.9%とほぼ並んでいます（同 図表5-3）。「ネット（インターネット）で」は、SNS、ウェブサイト、アプリ等によるやりとりがきっかけで知り合った場合の選択肢で、第16回調査で新たに設けられました。",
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
  headline: "お見合い結婚と恋愛結婚の割合の推移：出生動向基本調査で見る、夫婦が知り合ったきっかけ",
  description: "国立社会保障・人口問題研究所の第17回・第16回出生動向基本調査をもとに、見合い結婚・恋愛結婚・ネットでの出会いの割合と推移、知り合ったきっかけの内訳、結婚形態別の交際期間を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-11-23",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/miai-renai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "お見合い結婚と恋愛結婚の割合", item: "https://mu-su-bi-ba.com/knowledge/miai-renai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

export default function KnowledgeMiaiRenai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "お見合い結婚と恋愛結婚の割合" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          お見合い結婚と恋愛結婚の割合の推移：出生動向基本調査で見る、夫婦が知り合ったきっかけ
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月（第17回出生動向基本調査の値は、当サイトが2026年12月14日・16日・24日に「結果の概要」と掲載グラフの数値データで確認したものです。第16回調査の報告書・単純集計表の値は2026年11月23日に確認しています。確認日は各出典に記載しています）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結論：最近の結婚では見合い結婚は約1割、恋愛結婚は約7割です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>第17回出生動向基本調査（2025年）では、2020〜24年に結婚した初婚どうしの夫婦のうち、<strong>見合い結婚は8.9%、恋愛結婚は71.4%、ネットを通じた結婚は18.6%</strong>でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>第16回調査（2021年）の結婚年次別の集計では、1930年代の結婚では見合い結婚が約7割でしたが、<strong>1965〜69年の結婚で恋愛結婚が見合い結婚を上回りました</strong>。同じ集計で、見合い結婚は2005〜14年の結婚で5.3%まで下がっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>調査では、<strong>結婚相談所での出会いは「見合い結婚」に含まれます</strong>。第17回調査では、過去5年間に結婚した夫婦の7.7%が「結婚相談所で」知り合っていました。第16回（2021年）調査では、妻の初婚年齢が35歳以上の夫婦の26.9%が見合い結婚でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>見合い結婚と恋愛結婚の<strong>離婚のしやすさは、公的統計では比較できません</strong>。当サイトでは根拠のない比較は掲載していません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">調査の概要と「見合い結婚」の定義</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              出生動向基本調査は、国立社会保障・人口問題研究所が結婚と夫婦の出生の動向を把握するために定期的に実施している全国調査です。最新の第17回調査は2025年6月に実施され、2026年9月に結果の概要が公表されました。本ページの結婚年次別の推移などは、報告書が公表されている第16回調査（2021年6月実施）の値です。第16回（2021年）調査の夫婦調査の有効票数は6,834票（有効回収率72.7%）で、対象は全国1,000調査区に住む妻の年齢が55歳未満の夫婦、回答者は妻です。
            </p>
            <p>
              調査では「あなた方ご夫婦はどのようなきっかけでお知り合いになりましたか」という設問の回答をもとに、結婚を次のように分類しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>分類</th><th className={th}>含まれる回答</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>見合い結婚</td><td className={td}>「見合いで（親せき・上役などの紹介も含む）」「結婚相談所で（オンラインを含む）」</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>恋愛結婚</td><td className={td}>「学校で」「職場や仕事の関係で」「幼なじみ・隣人関係」「学校以外のサークル活動やクラブ活動・習いごとで」「友人や兄弟姉妹を通じて」「街なかや旅行先で」「アルバイトで」</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ネット（インターネット）で</td><td className={td}>第16回で新設された選択肢。SNS、ウェブサイト、アプリ等によるやりとりがきっかけで知り合った場合（上記以外の場合に回答）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              このため、結婚相談所で出会った夫婦は「見合い結婚」として集計されています。また、知人の紹介は「友人や兄弟姉妹を通じて」に該当すれば恋愛結婚、親せきや上役の紹介であれば見合い結婚に分類されます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SURVEY_URL} {...ext}>国立社会保障・人口問題研究所「第16回出生動向基本調査（結婚と出産に関する全国調査）」</a>・<a href={REPORT_URL} {...ext}>同 報告書 第Ⅱ部「夫婦調査の結果」</a> 図表5-2-1・5-2-2の注（いずれも2026年11月23日確認）、<a href={JNFS17_URL} {...ext}>同「第17回出生動向基本調査 結果の概要」</a>（実施・公表時期）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">2020〜24年に結婚した夫婦の割合（第17回調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              第17回出生動向基本調査（2025年）の結果の概要では、2020〜24年に結婚した初婚どうしの夫婦のうち、恋愛結婚が71.4%、ネットを通じた結婚が18.6%、見合い結婚が8.9%でした。ネットを通じた結婚が見合い結婚を上回っています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">2020〜24年に結婚した初婚どうしの夫婦の構成割合（第17回・%）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚の形態</th><th className={th}>割合</th></tr></thead>
                <tbody>
                  {recent.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF]"><td className={td}>{r.name}</td><td className={td}>{r.p}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={JNFS17_DATA_URL} {...ext}>国立社会保障・人口問題研究所「第17回出生動向基本調査 結果の概要」掲載グラフのデータ</a>（図表5-2）、<a href={JNFS17_PDF_URL} {...ext}>結果の概要（PDF）</a> p.57〜58（2026年12月24日確認）。見合い結婚は「見合いで」と「結婚相談所で」の合計で、客体数587組のうち52組です。次の表（第16回調査の結婚年次別の推移）とは結婚年の区切りが異なるため、同じ表には加えていません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">見合い結婚と恋愛結婚の割合の推移（1930年代〜2021年・第16回調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              第16回調査（2021年）の報告書で結婚した年ごとに見ると、1930〜44年の結婚では見合い結婚が約7割を占めていました。1965〜69年の結婚で恋愛結婚（48.6%）が見合い結婚（44.9%）を初めて上回り、1990年代後半以降は恋愛結婚が8割台後半で推移しました。2015年以降は「ネットで」知り合った夫婦が増え、この集計で最も新しい2019〜21年（6月）の結婚では、ネット（15.1%）が見合い結婚（9.8%）を上回っています。2020〜24年の結婚の値（第17回調査）は、前の表をご覧ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">結婚年次別にみた構成割合（第16回調査・初婚どうしの夫婦・%）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚年</th><th className={th}>恋愛結婚</th><th className={th}>見合い結婚</th><th className={th}>ネットで</th></tr></thead>
                <tbody>
                  {trend.map((r) => (
                    <tr key={r.year} className="border-t border-[#E5DCCF]"><td className={td}>{r.year}</td><td className={td}>{r.renai}</td><td className={td}>{r.miai}</td><td className={td}>{r.net}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={REPORT_URL} {...ext}>国立社会保障・人口問題研究所『現代日本の結婚と出産―第16回出生動向基本調査（独身者調査ならびに夫婦調査）報告書』第Ⅱ部</a> 図表5-2-1「結婚年次別にみた、恋愛結婚・見合い結婚の構成割合」（グラフ上の表示値を転記。2026年11月23日確認）。第7回〜第16回調査の結果を結婚年ごとに並べたものです。「ネットで」は第16回の新設選択肢のため2015年以降のみです。第11回〜第15回の「その他」の自由記述から抽出した「メディアを通じて」（0.1〜1.3%）と、その他・不詳は掲載を省略しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">夫婦が知り合ったきっかけの内訳（第17回調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              きっかけをさらに細かく見ると、第17回調査（2025年）では「職場や仕事で」が20.9%、「友人・兄弟姉妹を通じて」と「ネット（インターネット）で」がともに20.2%で、「学校で」14.0%、「結婚相談所で（オンラインを含む）」7.7%が続きます。同じ図表に掲載されている2015年・2021年の値と比べると、「職場や仕事で」と「友人・兄弟姉妹を通じて」が下がり、「ネットで」と「結婚相談所で」が上がっています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">調査別にみた、夫と妻が知り合ったきっかけの構成割合（第17回 結果の概要 図表5-3・%）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>きっかけ（主な項目）</th><th className={th}>第15回（2015年）</th><th className={th}>第16回（2021年）</th><th className={th}>第17回（2025年）</th></tr></thead>
                <tbody>
                  {routes.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF]"><td className={td}>{r.name}</td><td className={td}>{r.r15}</td><td className={td}>{r.r16}</td><td className={td}>{r.r17}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              上の表は各調査時点から過去5年間に結婚した初婚どうしの夫婦の集計で、結婚年で区切った図表5-2や第16回調査の結婚年次別の推移とは期間の区切り方が異なるため、値が少し異なります。この割合は結婚した夫婦の構成比で、出会い方ごとの結婚しやすさを示すものではありません。また、「結婚相談所で」には、自由記述に街コンなどと書いた回答も含まれます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：国立社会保障・人口問題研究所<a href={JNFS17_URL} {...ext}>「第17回出生動向基本調査 結果の概要」</a>図表5-3（<a href={FIG53_CSV} {...ext}>掲載グラフの数値データ（CSV）</a>。2026年12月16日確認）。第15回・第16回・第17回の値はいずれも同じCSVの割合をそのまま転記しています。集計対象は第15回894組・第16回718組・第17回570組で、第15回の組数は当サイトによる合算です。主な項目のみを掲載し、その他の項目は省略しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所での出会いはどのくらいか</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              第17回調査（2025年）の結果の概要 図表5-3では、「結婚相談所で（オンラインを含む）」と「見合いで」が分けて示されており、過去5年間に結婚した初婚どうしの夫婦のうち「結婚相談所で」は7.7%、「見合いで」は1.1%でした（前の表）。第16回調査の報告書の図表では、両者は合算して「見合い結婚」として示されています。第16回（2021年）調査については、研究所が公表している夫婦調査の単純集計表で、知り合ったきっかけの回答が選択肢ごとに示されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">第16回（2021年）調査 単純集計表 問3（初婚どうしの夫婦5,482組）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>知り合ったきっかけ（選択肢）</th><th className={th}>回答数</th><th className={th}>割合</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>見合いで（親せき・上役などの紹介も含む）</td><td className={td}>206組</td><td className={td}>3.8%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>結婚相談所で（オンラインを含む）</td><td className={td}>141組</td><td className={td}>2.6%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>（1〜9以外で）ネット（インターネット）で</td><td className={td}>197組</td><td className={td}>3.6%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              この第16回（2021年）調査の単純集計は、結婚した年を限定せず、回答した初婚どうしの夫婦5,482組全体（結婚生活を始めた年は1990年代〜2021年が中心）を集計したものです。最近の結婚だけを対象にした値ではないため、ほかの表の値とは直接比べられません。最近の結婚に限った結婚相談所単独の割合は、第17回調査の図表5-3（過去5年間に結婚した夫婦）の値をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={FREQ_URL} {...ext}>国立社会保障・人口問題研究所「第16回出生動向基本調査 単純集計表（夫婦調査）」</a> 問3「夫婦が知り合ったきっかけ」（2026年11月23日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢・交際期間で見た見合い結婚と恋愛結婚の違い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              見合い結婚は、恋愛結婚に比べて知り合ったときの年齢が高く、交際期間が短い傾向があります。第17回調査（2025年。調査時点から過去5年間に結婚した初婚どうしの夫婦）の平均値は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">結婚形態別にみた平均知り合い年齢・平均初婚年齢・平均交際期間（第17回・2025年）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚形態</th><th className={th}>妻の平均知り合い年齢</th><th className={th}>妻の平均初婚年齢</th><th className={th}>平均交際期間</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>恋愛結婚</td><td className={td}>23.2歳</td><td className={td}>28.6歳</td><td className={td}>5.52年</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>見合い結婚</td><td className={td}>29.6歳</td><td className={td}>31.6歳</td><td className={td}>1.81年</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>ネットで</td><td className={td}>28.0歳</td><td className={td}>30.1歳</td><td className={td}>2.13年</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>全体</td><td className={td}>24.8歳</td><td className={td}>29.2歳</td><td className={td}>4.47年</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              第17回調査の夫の平均知り合い年齢は、恋愛結婚24.6歳、見合い結婚31.2歳、ネット29.2歳です。また、第16回（2021年）調査で妻の初婚年齢別に見ると、2018年7月〜2021年6月の結婚では、見合い結婚の割合が妻の初婚年齢30〜34歳で13.3%、35歳以上で26.9%でした。同じ第16回調査では、知り合ったときの妻の年齢が35歳以上の夫婦で、見合い結婚が約4割を占めています。年齢が高い層ほど、見合いや結婚相談所での出会いが一定の割合を占めていることが分かります。妻の初婚年齢別・知り合った年齢別の割合は、当サイトでは第17回の値を確認できていないため、第16回の値を掲載しています。
            </p>
            <p>
              なお、第17回の見合い結婚の客体数は49組と少なく、数値には幅があると考えるのが妥当です。第16回の妻の初婚年齢35歳以上の客体数も52組と少数です。ここでの平均初婚年齢は調査対象夫婦の値で、人口動態統計の平均初婚年齢（<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と平均初婚年齢</Link>で掲載）とは集計対象が異なります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：平均値は<a href={JNFS17_PDF_URL} {...ext}>国立社会保障・人口問題研究所『第17回出生動向基本調査 結果の概要』</a> 図表5-1「調査・結婚形態別にみた、平均知り合い年齢、平均初婚年齢、平均交際期間」、<a href={FIG51_CSV} {...ext}>同 掲載グラフの数値データ（図表5-1）</a>（いずれも2026年12月14日確認）。年齢は数値データの小数第2位を当サイトが四捨五入した値、交際期間は数値データの小数第2位までの値です。客体数は妻の平均初婚年齢の客体数で、全結婚536組・恋愛結婚375組・見合い結婚49組・ネット108組です。妻の初婚年齢別・知り合った年齢別の見合い結婚の割合は、第16回（2021年）の<a href={REPORT_URL} {...ext}>報告書 第Ⅱ部</a> 図表5-2-3「調査・妻の初婚年齢別にみた、夫妻が知り合ったきっかけの構成割合」本文・図表5-2-4「調査・妻の夫と知り合った年齢別にみた、夫妻が知り合ったきっかけの構成割合」本文（2026年11月23日確認）です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">離婚率などの比較について</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              「見合い結婚は離婚しにくい」「恋愛結婚のほうが長続きする」といった比較を見かけることがありますが、公的統計で裏付けることはできません。出生動向基本調査の夫婦調査は、調査時点で夫婦である方（妻の年齢55歳未満）を対象としており、離婚した夫婦の出会い方は集計されていません。当サイトでは、知り合ったきっかけ別に離婚率を集計した公的統計を2026年11月23日時点で確認できませんでした。
            </p>
            <p>
              このため当サイトでは、結婚形態による結婚生活の満足度や離婚のしやすさの比較は掲載していません。結婚相談所の利用を検討する際は、統計上の印象ではなく、相談所ごとの料金やサポート内容で比べることをおすすめします。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所を利用する場合の費用と選び方</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              出生動向基本調査で「見合い結婚」に分類される出会いのうち、現在は結婚相談所が主な窓口の一つです。結婚相談所は、入会時に独身証明書などで身元を確認し、結婚を前提とした会員同士でお見合いを組む点が、ネットでの出会いとの違いです。一方で、費用は相談所によって大きく異なります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>当サイトの実査値</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>1年で成婚退会した場合の総額</td><td className={td}>125,400円〜807,400円（中央値399,200円）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              担当者がお相手を提案する仲人型か、会員自身が検索して申し込むデータマッチング型かによって、サポートの内容と費用が変わります。相談所の種類ごとの違いは<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">結婚相談所の選び方</Link>、料金の内訳と各社の総額は<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の料金</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ueda/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">上田市の婚活</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の選び方</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/seikon-ritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の成婚率</Link>
            <Link href="/compare/online/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">オンライン結婚相談所の比較</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">24社の料金比較</Link>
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

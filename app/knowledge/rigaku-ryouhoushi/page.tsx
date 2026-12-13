import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記（2026-12-13 確認）。
// ・未婚率：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表（男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数・全国）
//   総数（statInfId=000032266803）・配偶関係「不詳」（000032266805）・未婚（000032266818）の「従業上の地位：0_総数」列、
//   地域「00000_全国」、職業「12_保健医療従事者」と「0_総数」から、未婚 ÷（総数 − 不詳）で当サイトが計算。
//   就業者全体の30〜34歳（男45.7%・女41.8%）は兄弟ページ（kenkyuusha・hoikushi）の値と一致することを確認済み。
// ・理学療法士，作業療法士の人数・年齢構成・平均年齢：同 第9-1表（statInfId=000032266820、職業小分類「144_理学療法士，作業療法士」・全国）。
//   中分類に占める割合、35歳未満の割合、男性の割合は当サイトによる計算。
// ・職業分類：総務省統計局「令和2年国勢調査に用いる職業分類」（中分類12 保健医療従事者＝日本標準職業分類の中分類12〜15、小分類144）、
//   総務省「日本標準職業分類（平成21年12月統計基準設定）説明及び内容例示」中分類14 医療技術者・小分類144
// ・賃金：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 第1表（statInfId=000040421116、職種（小分類）
//   「理学療法士，作業療法士，言語聴覚士，視能訓練士」、企業規模計（10人以上）、男女計・男・女）、
//   第16表（statInfId=000040421131、職種（特掲）同、男(規模計)・女(規模計)シート、経験年数計の年齢階級別）。年収の目安は当サイトによる計算。
// ・国家試験：厚生労働省「第61回理学療法士国家試験及び第61回作業療法士国家試験の合格発表について」
// ・会員数・年齢分布・平均年齢・合格累計：日本理学療法士協会「統計情報」（2026年3月末現在）。
// ・理学療法士の土日勤務・シフト勤務の実態は、当サイトでは公的な統計で確認できていないため未掲載（未確認）。
// ・当サイトの相談所DB（data-agencies-*.json 13ファイル・data-area-agencies.json）に店舗名等に「理学療法」「療法士」「リハビリ」「医療」を含む相談所は無し（2026-12-13 確認）。

const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const CENSUS_OCC_PDF = "https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/occupation_2020.pdf";
const JSCO_PDF = "https://www.soumu.go.jp/main_content/000661290.pdf";
const WAGE_T1_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4";
const WAGE_T16_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421131&fileKind=4";
const MHLW_PT_URL = "https://www.mhlw.go.jp/general/sikaku/successlist/2026/siken08_09/about.html";
const JPTA_URL = "https://www.japanpt.or.jp/about/data/statistics/";

const mikon = [
  { age: "25〜29歳", hm: "67.7%", am: "71.9%", hf: "68.2%", af: "69.1%" },
  { age: "30〜34歳", hm: "34.3%", am: "45.7%", hf: "35.7%", af: "41.8%" },
  { age: "35〜39歳", hm: "20.7%", am: "32.2%", hf: "21.7%", af: "27.8%" },
  { age: "40〜44歳", hm: "16.1%", am: "26.6%", hf: "17.1%", af: "21.5%" },
  { age: "45〜49歳", hm: "14.5%", am: "24.0%", hf: "16.6%", af: "18.4%" },
  { age: "50〜54歳", hm: "12.7%", am: "20.6%", hf: "14.8%", af: "15.4%" },
  { age: "55〜59歳", hm: "9.1%", am: "15.7%", hf: "11.4%", af: "11.1%" },
];

const naiwake = [
  { item: "理学療法士，作業療法士", m: "23,200人（21.0%）", f: "18,160人（8.0%）" },
  { item: "医師", m: "18,430人（16.7%）", f: "9,940人（4.4%）" },
  { item: "看護師（准看護師を含む）", m: "17,780人（16.1%）", f: "108,240人（47.6%）" },
  { item: "保健医療従事者 計", m: "110,250人（100%）", f: "227,570人（100%）" },
];

const kousei = [
  { item: "理学療法士，作業療法士", n: "202,540人", male: "52.9%", u35: "55.4%", age: "35.4歳" },
  { item: "保健医療従事者（中分類）", n: "3,073,950人", male: "29.2%", u35: "28.6%", age: "44.7歳" },
  { item: "就業者全体", n: "57,673,630人", male: "54.7%", u35: "22.8%", age: "48.0歳" },
];

const wage = [
  { sex: "男女計", age: "36.2歳", kimatte: "30万9,900円", shotei: "29万8,200円", bonus: "71万7,200円", year: "約444万円" },
  { sex: "男性", age: "36.7歳", kimatte: "32万5,100円", shotei: "31万2,400円", bonus: "76万6,900円", year: "約467万円" },
  { sex: "女性", age: "35.5歳", kimatte: "29万2,700円", shotei: "28万2,000円", bonus: "66万600円", year: "約417万円" },
];

const wageAge = [
  { age: "25〜29歳", m: "約397万円", f: "約372万円" },
  { age: "30〜34歳", m: "約430万円", f: "約407万円" },
  { age: "35〜39歳", m: "約472万円", f: "約401万円" },
  { age: "40〜44歳", m: "約481万円", f: "約447万円" },
];

export const metadata: Metadata = {
  title: "理学療法士は結婚できない？PT・OTの55.4%が35歳未満、年収の目安は男性約467万円【統計】",
  description:
    "理学療法士・作業療法士の就業者20万2,540人のうち55.4%は35歳未満で、平均年齢は35.4歳です（令和2年国勢調査）。理学療法士だけの未婚率は公表表から算出できないため、含まれる中分類の値を参考に示し、年収の目安と婚活で確認したい点を整理しています。",
  alternates: { canonical: "/knowledge/rigaku-ryouhoushi/" },
};

const faqs = [
  {
    q: "理学療法士は結婚しにくい職業なのですか？",
    a: "統計で確認できる範囲では、そのように判断できる根拠は見当たりません。令和2年国勢調査の配偶関係と職業を組み合わせた表は職業中分類までの集計のため、理学療法士だけの未婚率は算出できません。理学療法士を含む中分類「保健医療従事者」の30〜34歳の未婚率は、当サイトの計算で男性34.3%・女性35.7%と、就業者全体（男性45.7%・女性41.8%）を下回っています。ただし、この中分類には医師や看護師なども含まれるため、理学療法士の値そのものではありません。また、理学療法士・作業療法士は55.4%が35歳未満と若い人が多い職業で、職場に未婚の人が多いと感じられる場合は、年齢構成が影響している可能性があります（当サイトの推測です）。",
  },
  {
    q: "国勢調査で理学療法士はどの分類に含まれますか？",
    a: "総務省統計局「令和2年国勢調査に用いる職業分類」では、理学療法士は小分類「144 理学療法士，作業療法士」に分類され、作業療法士と同じ区分です。小分類144は中分類「12 保健医療従事者」に含まれ、この中分類には医師・歯科医師・薬剤師・看護師・臨床検査技師なども含まれます。なお、日本標準職業分類では小分類144は中分類「14 医療技術者」に属しますが、国勢調査の職業分類では日本標準職業分類の中分類12〜15をまとめて「保健医療従事者」としています。",
  },
  {
    q: "理学療法士の年収はどのくらいですか？",
    a: "厚生労働省「令和7年賃金構造基本統計調査」の職種「理学療法士，作業療法士，言語聴覚士，視能訓練士」（企業規模10人以上の一般労働者）の値から、当サイトで「きまって支給する現金給与額×12か月＋年間賞与その他特別給与額」として計算すると、男性は約467万円（平均36.7歳）、女性は約417万円（平均35.5歳）、男女計は約444万円です。この職種には作業療法士・言語聴覚士・視能訓練士も含まれ、理学療法士だけの値ではありません。標本調査のため、勤務先や地域によって実際の金額は異なります。",
  },
  {
    q: "理学療法士は全国に何人いますか？",
    a: "日本理学療法士協会の統計情報によると、2026年3月末現在の会員数は144,943人（男性87,897人・女性57,046人）です。同協会の集計では、第61回（令和8年）国家試験までの合格者の累計は247,546人です。厚生労働省の発表では、第61回理学療法士国家試験の合格者数は11,156人（合格率89.7%）でした。合格者の累計は資格を取得した人数の合計であり、現在働いている人数ではありません。",
  },
  {
    q: "理学療法士との出会いを探せる結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに作成）には、店舗名に「理学療法」「療法士」「リハビリ」「医療」を含む相談所は掲載されていません（2026年12月13日確認）。結婚相談所の会員に理学療法士がどの程度いるかは、当サイトでは確認できていません。無料相談の際に、希望する職業の会員の状況や、職業・資格をどのような書類で確認しているかを直接お問い合わせください。",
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
  headline: "理学療法士は結婚できない？国勢調査・賃金統計で見る年齢構成と未婚率の目安、年収と人数",
  description: "令和2年国勢調査の職業別配偶関係・職業小分類の就業者数、令和7年賃金構造基本統計調査の職種別賃金、第61回理学療法士国家試験の合格者数、日本理学療法士協会の会員統計を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/rigaku-ryouhoushi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "理学療法士の結婚と婚活", item: "https://mu-su-bi-ba.com/knowledge/rigaku-ryouhoushi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeRigakuRyouhoushi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "理学療法士の結婚と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          理学療法士は結婚できない？国勢調査・賃金統計で見る年齢構成と未婚率の目安、年収と人数
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月13日（人数・賃金は同日に総務省統計局・厚生労働省の公表資料と日本理学療法士協会の統計情報で確認。未婚率・割合・年収の目安は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />「理学療法士は結婚できない」と言える統計は確認できません。若い人が多い職業である点を踏まえてご覧ください
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>国勢調査の公表表では、理学療法士だけの未婚率は算出できません。理学療法士を含む中分類「保健医療従事者」の30〜34歳の未婚率は<strong>男性34.3%・女性35.7%</strong>で、就業者全体（男性45.7%・女性41.8%）を下回ります（当サイトの計算。医師・看護師なども含む参考値です）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>理学療法士・作業療法士の就業者20万2,540人のうち<strong>55.4%が35歳未満</strong>で、平均年齢は35.4歳です。就業者全体（35歳未満22.8%、平均48.0歳）と比べて若い人が多い職業です（令和2年国勢調査）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>職種「理学療法士，作業療法士，言語聴覚士，視能訓練士」の年収の目安は<strong>男性約467万円・女性約417万円</strong>です（令和7年賃金構造基本統計調査から当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>日本理学療法士協会の会員数は<strong>144,943人</strong>（2026年3月末現在）で、女性は39.4%です。第61回国家試験の合格者は11,156人でした。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">理学療法士を含む「保健医療従事者」の年齢別未婚率（参考値）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の抽出詳細集計で、職業と配偶関係を組み合わせた表（第7表）は職業中分類までの集計です。理学療法士は中分類「保健医療従事者」に含まれるため、当サイトでは、この中分類と就業者全体について、年齢階級ごとに「未婚の人数 ÷（総数 − 配偶関係が不詳の人数）」で未婚率を計算しました。理学療法士だけの未婚率ではない点にご注意ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>保健医療従事者・男性</th><th className={th}>就業者全体・男性</th><th className={th}>保健医療従事者・女性</th><th className={th}>就業者全体・女性</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.hm}</td><td className={td}>{r.am}</td><td className={td}>{r.hf}</td><td className={td}>{r.af}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              保健医療従事者の未婚率は、男性は25〜59歳のすべての年齢階級で就業者全体を下回り、30〜34歳では34.3%（就業者全体45.7%）です。女性も25〜54歳で就業者全体を下回り、30〜34歳では35.7%（同41.8%）です。
            </p>
            <p>
              ただし、この中分類に占める理学療法士・作業療法士の割合は大きくありません。30〜34歳の内訳を見ると、男性では理学療法士・作業療法士が21.0%を占める一方、女性では8.0%にとどまり、看護師が47.6%を占めます。このため、上の表は特に女性について、理学療法士の未婚率の目安としては参考程度にご覧ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>30〜34歳の内訳（主な小分類）</th><th className={th}>男性（構成比）</th><th className={th}>女性（構成比）</th></tr></thead>
                <tbody>
                  {naiwake.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              人数は抽出による標本誤差を含み、10人単位に四捨五入されています。未婚率は2020年10月1日時点の状態を示すもので、個人の結婚のしやすさを示すものではない点にご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（15歳以上）－全国（総数・未婚・配偶関係「不詳」の各表、従業上の地位総数）、第9-1表 男女，年齢（5歳階級），職業（小分類）別就業者数（2026年12月13日確認）。未婚率と構成比は同表の人数から当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">理学療法士・作業療法士は若い人が多い職業です</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国勢調査の職業小分類では、理学療法士は作業療法士とあわせて「理学療法士，作業療法士」として集計されています。令和2年国勢調査（第9-1表）の人数から、年齢構成を就業者全体と比べました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>就業者数</th><th className={th}>男性の割合</th><th className={th}>35歳未満の割合</th><th className={th}>平均年齢</th></tr></thead>
                <tbody>
                  {kousei.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.n}</td><td className={td}>{r.male}</td><td className={td}>{r.u35}</td><td className={td}>{r.age}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              理学療法士・作業療法士は、35歳未満が55.4%を占め、平均年齢は35.4歳です。就業者全体の35歳未満の割合（22.8%）の2倍以上にあたります。25〜29歳の未婚率は就業者全体でも7割前後あるため、職場で未婚の同僚が多いと感じられる場合は、こうした年齢構成が影響している可能性があります。これは当サイトの推測であり、理学療法士の未婚率を統計で確認したものではありません。
            </p>
            <p>
              また、他の保健医療の職業と比べて男性の割合が高い点も特徴です（52.9%。保健医療従事者全体では29.2%）。日本理学療法士協会の会員でも、男性87,897人・女性57,046人と男性が多くなっています（2026年3月末現在）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」</a> 第9-1表（全国、職業「0_総数」「12_保健医療従事者」「144_理学療法士，作業療法士」の就業者数・平均年齢）、<a href={JPTA_URL} target="_blank" rel="noopener noreferrer" className="underline">日本理学療法士協会「統計情報」</a> 年齢分布（いずれも2026年12月13日確認）。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">国勢調査の職業分類における理学療法士の位置づけ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              総務省「日本標準職業分類」では、理学療法士は小分類「144 理学療法士，作業療法士」に分類され、中分類「14 医療技術者」に属します。医療技術者には、診療放射線技師・臨床工学技士・臨床検査技師・視能訓練士・言語聴覚士・歯科衛生士・歯科技工士なども含まれます。
            </p>
            <p>
              一方、令和2年国勢調査で用いた職業分類では、日本標準職業分類の中分類12〜15（医師，歯科医師，獣医師，薬剤師／保健師，助産師，看護師／医療技術者／その他の保健医療従事者）をまとめて中分類「12 保健医療従事者」としています。このため、国勢調査の職業×配偶関係の表では「医療技術者」だけの未婚率も算出できず、本ページでは「保健医療従事者」の値を参考値として掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_OCC_PDF} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査に用いる職業分類」</a> 中分類12 保健医療従事者・小分類144、日本標準職業分類との対応表、<a href={JSCO_PDF} target="_blank" rel="noopener noreferrer" className="underline">総務省「日本標準職業分類（平成21年12月統計基準設定）説明及び内容例示」</a> 中分類14 医療技術者・小分類144（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">理学療法士などの給与と年収の目安（令和7年賃金構造基本統計調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の賃金構造基本統計調査では、理学療法士は「理学療法士，作業療法士，言語聴覚士，視能訓練士」としてまとめて集計されています。下表は企業規模10人以上の事業所で働く一般労働者（短時間労働者を除く）の値です。給与は2025年6月分、賞与は2024年1年間の支給額です。年収は「きまって支給する現金給与額×12か月＋年間賞与その他特別給与額」として当サイトで計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>平均年齢</th><th className={th}>きまって支給する現金給与額（月）</th><th className={th}>うち所定内給与額</th><th className={th}>年間賞与等</th><th className={th}>年収の目安（当サイト計算）</th></tr></thead>
                <tbody>
                  {wage.map((r) => (
                    <tr key={r.sex} className="border-t border-[#E5DCCF]"><td className={td}>{r.sex}</td><td className={td}>{r.age}</td><td className={td}>{r.kimatte}</td><td className={td}>{r.shotei}</td><td className={td}>{r.bonus}</td><td className={td}>{r.year}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年齢階級別の値は、所定内給与額と年間賞与等のみが公表されています（第16表）。残業代などを含まない「所定内給与額×12か月＋年間賞与等」で当サイトが計算した目安は次のとおりです。上の表の年収の目安より低めの値になります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性</th><th className={th}>女性</th></tr></thead>
                <tbody>
                  {wageAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              30〜34歳の男性は約430万円（所定内給与額29万4,600円、年間賞与等76万1,600円）です。同じ表で比べると、薬剤師（男女計 約567万円）や看護師（同 約525万円）より低い水準です。いずれも作業療法士・言語聴覚士・視能訓練士を含む値で、標本調査のため勤務先や地域によって実際の金額は異なります。目安としてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={WAGE_T1_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和7年賃金構造基本統計調査」一般労働者 職種 第1表</a> 職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計・企業規模計（10人以上））、<a href={WAGE_T16_URL} target="_blank" rel="noopener noreferrer" className="underline">同 第16表</a> 職種（特掲）、性、年齢階級、経験年数階級別所定内給与額及び年間賞与その他特別給与額（経験年数計・企業規模計）（いずれも政府統計の総合窓口 e-Stat、2026年12月13日確認）。年収の目安は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">理学療法士の人数と勤務日</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の発表によると、令和8年2月に実施された第61回理学療法士国家試験は、受験者12,436人、合格者11,156人、合格率89.7%（新卒者は94.9%）でした。日本理学療法士協会の集計では、第61回までの合格者の累計は247,546人です。累計は資格を取得した人の合計であり、現在理学療法士として働いている人数ではありません。
            </p>
            <p>
              同協会の会員数は2026年3月末現在で144,943人（男性87,897人・女性57,046人）、会員の平均年齢は男性36.9歳・女性35.9歳です。協会に加入していない理学療法士もいるため、会員の数値は理学療法士全体を表すものではありません。
            </p>
            <p>
              病院に勤務する理学療法士の土日・祝日の勤務やシフト勤務の状況については、当サイトでは公的な統計で確認できていません（未確認）。勤務日や休日は勤務先によって異なるため、お相手に直接確認されることをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_PT_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「第61回理学療法士国家試験及び第61回作業療法士国家試験の合格発表について」</a>、<a href={JPTA_URL} target="_blank" rel="noopener noreferrer" className="underline">日本理学療法士協会「統計情報」</a> 都道府県別会員数・年齢分布・平均年齢・理学療法士国家試験合格者の推移（2026年3月末現在）（いずれも2026年12月13日確認）。女性の割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">理学療法士との婚活で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              上記の統計をふまえ、当サイトでは、交際の段階で次の点を話し合っておくことをおすすめします。いずれも勤務先によって異なるため、一般論ではなくお相手の状況を確認することが大切です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>勤務先の種類（病院・診療所・介護施設・訪問リハビリなど）と、休日の曜日・シフトの有無</li>
              <li>勉強会や学会、認定資格の取得などで、休日に予定が入る頻度</li>
              <li>結婚後の住まいの場所と、転職や異動で勤務地が変わる可能性</li>
              <li>出産・育児の時期に利用できる休業制度と、復職後の勤務形態</li>
            </ul>
            <p>
              年齢別の未婚率の全体像は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と年齢別の未婚率</Link>のページで紹介しています。同じ医療の職業として<Link href="/knowledge/kangoshi/" className="text-[#A08447] underline">看護師の出会いと婚活</Link>・<Link href="/knowledge/yakuzaishi/" className="text-[#A08447] underline">薬剤師の婚活</Link>・<Link href="/knowledge/ishi/" className="text-[#A08447] underline">医者（医師）との婚活</Link>のページもあわせてご覧ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">理学療法士との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成）では、店舗名に「理学療法」「療法士」「リハビリ」「医療」を含む相談所は確認できませんでした（2026年12月13日時点）。結婚相談所の会員に理学療法士がどの程度在籍しているかについても、当サイトでは各社の会員構成を確認できていません。
            </p>
            <p>
              理学療法士との出会いを希望される場合や、ご自身が理学療法士で勤務の都合に合わせて活動したい場合は、無料相談の際に、希望する職業の会員の状況、お見合いの曜日・時間帯の調整のしやすさ、職業・資格の確認方法を質問することをおすすめします。年収の条件で相手を探す場合は<Link href="/knowledge/income-male-400/" className="text-[#A08447] underline">年収400万円の男性と結婚</Link>のページ、料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/biyoushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">美容師の結婚と婚活</Link>
            <Link href="/knowledge/kangoshi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">看護師の出会いと婚活</Link>
            <Link href="/knowledge/yakuzaishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">薬剤師の婚活</Link>
            <Link href="/knowledge/ishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">医者（医師）との婚活</Link>
            <Link href="/knowledge/income-male-400/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収400万円の男性と結婚</Link>
            <Link href="/knowledge/hoikushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">保育士の婚活</Link>
            <Link href="/knowledge/kenkyuusha/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">研究者の結婚と婚活</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/shinkyuushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">鍼灸師の結婚と婚活</Link>
            <Link href="/knowledge/gakureki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">学歴と婚活（高卒の婚活）</Link>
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

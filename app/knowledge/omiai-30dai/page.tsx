import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「30代 お見合い」。30代で成婚した人のお見合い件数・期間、交際に進む割合、成婚までの費用。すべて 2026-12-27 に当サイトが直接取得して確認。
// 書き分け：30歳の未婚率は /knowledge/30sai/、出会いの場の比較は /knowledge/30s-deai/、相談所選びは /compare/30s/、
// 女性の年代別成婚率は /knowledge/seikonritsu-40dai-josei/、申し込み件数の上限は /knowledge/omiai-moshikomi/。本ページは30代のお見合いの件数・期間・費用に限定。
//
// ■ IBJ「成婚白書」2023年度版 PDF p.36（男性）・p.37（女性）「年齢別の成婚者像」。表は画像のため目視で転記（平均・中央値）。成婚者13,516名。hakusho2023_30s.csv
// ■ IBJ「成婚白書」2024年度版 PDF p.17 図2_4・2_5（年代別のお見合い数・交際数・交際移行率）、p.19 図2_7（成婚率）・図2_8、p.20 図2_9（成婚相手の年齢）。成婚者15,374名
// ■ IBJ結婚みらい研究所（2025年の成婚者。グラフに表示された数値ラベルを転記）
//   /1364/（2026-12-11公開）30代11,098名（男性5,436・女性5,662）：30日以内 男性21.6%・女性25.1%、60日以内37.8%、
//     成婚相手と出会うまで 男性117日・女性92日、お見合いから成婚退会まで126日（男女計）、活動期間 男性257日・女性237日
//   /495/ 30代のお見合いからの交際率44.3%（中央値）、/511/ お見合い回数と成婚率（全年代）、/760/ 30代女性の1か月あたり申受数35.7
// ■ 2025年度版の白書 PDF は公式サイトで確認できず（2025年のデータは結婚みらい研究所の記事として公開）。
// ■ 当サイト算出（scripts/calc.py → ratios.csv・cost.csv）
//   割合＝平均お見合い数÷（平均申込数＋平均申受数）、平均交際数÷平均お見合い数
//   月数＝在籍日数の中央値÷30.4 を切り上げ：男性30-34 261日→9、男性35-39 308日→11、女性30-34 252日→9、女性35-39 273日→9
//   総額＝入会時＋月会費×月数＋お見合い料×回数＋成婚料。セブンは退会手数料1,800円を加算
// ■ 会員の年代構成（2026年9月）：https://www.ibjapan.com/ibj/data/ 男性 30代前半21.0・後半23.9、女性 27.9・25.7
// ■ 自治体：osaka-marriage.jp/membership/、futari-story.metro.tokyo.lg.jp/ai-matching/、koitama.jp（交際18,294組÷お見合い47,791組＝38.3%）

const CHECKED = "2026年12月27日";
const H23 = "https://www.ibjapan.jp/information/wp-content/uploads/2024/04/2023IBJseikon_hakusyo.pdf";
const H24 = "https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf";
const LAB_1364 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/1364/";
const LAB_495 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/495/";
const LAB_511 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/511/";
const LAB_760 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/760/";
const IBJ_DATA = "https://www.ibjapan.com/ibj/data/";
const IBJ_FLOW = "https://www.ibjapan.com/ibj/flow/";
const IBJ_OMIAI = "https://www.ibjapan.com/success/omiai/";
const PA_TOP = "https://www.p-a.jp/";
const IBJM_FAQ = "https://www.loungemembers.com/faq";
const KOITAMA = "https://koitama.jp/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 成婚白書2023年度版 p.36・37（中央値）
const ageRows = [
  { item: "お見合い数", m1: "11回", m2: "12回", f1: "11回", f2: "11回" },
  { item: "自分から申し込んだ数", m1: "35件", m2: "47件", f1: "25件", f2: "29件" },
  { item: "相手から申し込まれた数", m1: "33件", m2: "44.5件", f1: "87件", f2: "115件" },
  { item: "交際した人数", m1: "5人", m2: "5人", f1: "4人", f2: "4人" },
  { item: "入会から成婚退会までの日数", m1: "261日", m2: "308日", f1: "252日", f2: "273日" },
  { item: "成婚相手との交際日数", m1: "130日", m2: "129日", f1: "130日", f2: "131日" },
  { item: "成婚相手の年齢", m1: "30歳", m2: "34歳", f1: "35歳", f2: "40歳" },
];

// 成婚白書2024年度版 p.17（30代・中央値）
const resultRows = [
  { who: "成婚した男性", omiai: "12回", kosai: "5人", rate: "40.1%" },
  { who: "成婚せずに退会した男性", omiai: "5回", kosai: "1人", rate: "23.1%" },
  { who: "成婚した女性", omiai: "11回", kosai: "4人", rate: "40.0%" },
  { who: "成婚せずに退会した女性", omiai: "5回", kosai: "2人", rate: "25.0%" },
];

// 結婚みらい研究所 1364（2025年の成婚者）
const speedRows = [
  { item: "活動開始から30日以内に成婚相手とお見合いした人", m: "21.6%", f: "25.1%", t: "30.6%／36.7%" },
  { item: "活動開始から成婚相手とのお見合いまで", m: "117日", f: "92日", t: "65日／50日" },
  { item: "活動開始から成婚退会まで", m: "257日", f: "237日", t: "195日／183日" },
];

// 当サイト算出（2023年度版の平均値から。ratios.csv）
const ratioRows = [
  { who: "男性30〜34歳", total: "177.6件", omiai: "16.5回", per: "9.3%（約11件に1回）", kosai: "38.8%" },
  { who: "男性35〜39歳", total: "251.8件", omiai: "19.5回", per: "7.7%（約13件に1回）", kosai: "37.4%" },
  { who: "女性30〜34歳", total: "201.0件", omiai: "15.2回", per: "7.6%（約13件に1回）", kosai: "37.5%" },
  { who: "女性35〜39歳", total: "244.7件", omiai: "15.6回", per: "6.4%（約16件に1回）", kosai: "38.5%" },
];

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

type FeeRow = {
  name: string;
  review: string;
  plan: string;
  initial: number;
  monthly: number;
  omiai: string;
  success: number;
  /** 女性30代 9か月・11回 */
  f: number;
  /** 男性30〜34歳 9か月・11回 */
  m1: number;
  /** 男性35〜39歳 11か月・12回 */
  m2: number;
  url: string;
};

// cost.csv（女性の総額が低い順）
const feeRows: FeeRow[] = [
  { name: "セブン結婚相談所", review: "seven", plan: "1プラン", initial: 9800, monthly: 9800, omiai: "0円", success: 50000, f: 149800, m1: 149800, m2: 169400, url: "https://seven-007.net/price/" },
  { name: "ウェルスマ", review: "wellsma", plan: "マイペース", initial: 19800, monthly: 9800, omiai: "0円", success: 109800, f: 217800, m1: 217800, m2: 237400, url: "https://www.wealsma.com/plan-2/" },
  { name: "Code For Marriage", review: "code-for-marriage", plan: "スタンダード", initial: 77000, monthly: 11000, omiai: "0円", success: 220000, f: 396000, m1: 396000, m2: 418000, url: "https://cf-m.jp/price" },
  { name: "エクセレンス青山", review: "excellence-aoyama", plan: "スタンダード", initial: 55000, monthly: 7700, omiai: "女性5,500円・男性8,800円", success: 220000, f: 404800, m1: 441100, m2: 465300, url: "https://www.excellence-aoyama.jp/price.html" },
  { name: "マーズカフェ", review: "mars-cafe", plan: "Aコース", initial: 110000, monthly: 7700, omiai: "2,200円", success: 220000, f: 423500, m1: 423500, m2: 441100, url: "https://marzcafe.com/price/" },
  { name: "パートナーエージェント", review: "partner-agent", plan: "オンライン", initial: 99000, monthly: 14300, omiai: "0円", success: 220000, f: 447700, m1: 447700, m2: 476300, url: "https://www.p-a.jp/guide/course/" },
  { name: "P!っと縁結び", review: "pitto", plan: "エントリー", initial: 88000, monthly: 11000, omiai: "5,500円", success: 220000, f: 467500, m1: 467500, m2: 495000, url: "https://pi-enmusubi.pipjapan.co.jp/plan" },
  { name: "東京フォリパートナー", review: "folli-partner", plan: "ライト", initial: 110000, monthly: 16500, omiai: "0円", success: 250000, f: 508500, m1: 508500, m2: 541500, url: "https://folli.jp/price/" },
  { name: "サンマリエ", review: "sunmarie", plan: "ベーシックサポート", initial: 165000, monthly: 18700, omiai: "0円", success: 220000, f: 553300, m1: 553300, m2: 590700, url: "https://www.sunmarie.co.jp/price/" },
  { name: "IBJメンバーズ", review: "ibj-members", plan: "1プラン", initial: 308000, monthly: 18700, omiai: "記載なし", success: 275000, f: 751300, m1: 751300, m2: 788700, url: "https://www.loungemembers.com/price" },
  { name: "ムスベル", review: "musbell", plan: "カジュアル", initial: 181500, monthly: 16500, omiai: "11,000円", success: 330000, f: 781000, m1: 781000, m2: 825000, url: "https://www.musbell.co.jp/price/" },
];

const centerRows = [
  { name: "TOKYO縁結び（東京都のAIマッチングシステム）", who: "18歳以上の独身で、都内に在住・在勤・在学の方", fee: "登録料11,000円（2年間）", total: "11,000円", url: "https://www.futari-story.metro.tokyo.lg.jp/ai-matching/", link: "/knowledge/kanto/" },
  { name: "恋たま（埼玉県）", who: "20歳以上の独身で、県内に在住・在勤、または移住を考えている方", fee: "利用登録料16,000円（2年間。市町村や勤務先が会員の場合は11,000円）", total: "16,000円", url: KOITAMA, link: "/knowledge/kawagoe/" },
  { name: "なにわ縁結び（大阪府・JBA）", who: "20歳以上の独身で、府内に在住・在勤・在学、または移住の意思がある方", fee: "登録料38,500円（30歳以上・2年間）、お見合い料6,600円、成婚料66,000円", total: "177,100円〜183,700円", url: "https://osaka-marriage.jp/membership/", link: "/knowledge/izumisano/" },
];

const TITLE = "30代のお見合いは何回で成婚？中央値は男性12回・女性11回、期間は約8か月・費用は約15万〜83万円";
const DESCRIPTION =
  "30代で成婚した人のお見合い数は男性12回・女性11回、入会から成婚退会までは男性257日・女性237日です（IBJの公表値、中央値）。30代前半・後半別の件数と交際に進む割合、相談所11社の費用試算、自治体の3サービスの料金を掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/omiai-30dai/" },
};

const faqs = [
  {
    q: "30代は何回くらいのお見合いで成婚していますか？",
    a: "IBJの成婚白書（2024年度版）では、30代で成婚した会員のお見合い数の中央値は男性12回・女性11回です。成婚せずに退会した30代の会員は、男女とも5回でした。IBJ加盟相談所の会員の数値で、お見合い全般の平均ではありません。",
  },
  {
    q: "30代のお見合いは、成婚まで何か月かかりますか？",
    a: "2025年にIBJで成婚した30代の活動期間の中央値は、男性257日（約8.5か月）、女性237日（約7.8か月）です。成婚相手とお見合いをするまでが男性117日・女性92日、お見合いから成婚退会までが126日（男女計）でした。",
  },
  {
    q: "30代でお見合いから交際に進む割合はどのくらいですか？",
    a: "2024年に成婚した30代では男性40.1%・女性40.0%、成婚せずに退会した30代では男性23.1%・女性25.0%です（IBJ成婚白書2024年度版）。ここでの交際は、複数の相手と並行できるプレ交際（仮交際）を指します。",
  },
  {
    q: "30代のお見合いにはいくらかかりますか？",
    a: "30代の成婚者の中央値をもとに当サイトが試算したところ、入会から成婚までの総額は、女性（9か月・11回）が149,800円〜781,000円、男性は30〜34歳（9か月・11回）が149,800円〜781,000円、35〜39歳（11か月・12回）が169,400円〜825,000円でした。2026年12月27日に公式の料金ページを確認できた11社での比較です。お茶代・交通費・写真代は含みません。",
  },
  {
    q: "30代前半と後半で、お見合いの進み方に違いはありますか？",
    a: "お見合い数は大きく変わらず、男性は前半11回・後半12回、女性はどちらも11回です（2023年の成婚者の中央値）。一方、入会から成婚退会までの日数は、男性が261日から308日、女性が252日から273日に長くなっています。申し込みと申し受けの件数も後半のほうが多くなっています。",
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
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-30dai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "30代のお見合い", item: "https://mu-su-bi-ba.com/knowledge/omiai-30dai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75 min-w-[150px]";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal min-w-[150px]";
const num = "px-4 py-3 text-[#2C2C2C]/75 whitespace-nowrap";
const sec = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const trHead = "bg-[#FAF7F2] text-left";
const trBody = "border-t border-[#E5DCCF] align-top";

export default function KnowledgeOmiai30dai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "30代のお見合い" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          30代のお見合いは何回で成婚する？件数・期間・交際に進む割合と費用
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（成婚者のデータと各社の料金は同日に公式資料で確認。費用の試算と一部の割合は当サイトの計算によるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />30代の成婚者のお見合いは11〜12回、期間は約8か月です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>件数</strong>：IBJで2024年に成婚した30代のお見合い数は、<strong>男性12回・女性11回</strong>（中央値）です。成婚せずに退会した30代は男女とも5回でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>期間</strong>：2025年の成婚者では、活動開始から成婚退会まで<strong>男性257日・女性237日</strong>（中央値）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>交際に進む割合</strong>：お見合いから交際（プレ交際）に進んだ割合は、成婚した30代で約40%、成婚せずに退会した30代で23〜25%です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>費用</strong>：上の件数と期間に近い条件で試算した総額は、<strong>相談所11社で約15万〜83万円</strong>です（当サイト算出）。自治体のサービスには1万円台で利用できるものがあります。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>30代前半・後半別のお見合い件数と期間</h2>
          <div className={bodyCls}>
            <p>
              IBJの「成婚白書」には、成婚した会員の活動を5歳刻みで集計した表があります。確認できた範囲で最も新しい5歳刻みの表は2023年度版で、30代の中央値は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className={trHead}>
                    <th className={th}>成婚者の中央値</th>
                    <th className={th}>男性30〜34歳</th>
                    <th className={th}>男性35〜39歳</th>
                    <th className={th}>女性30〜34歳</th>
                    <th className={th}>女性35〜39歳</th>
                  </tr>
                </thead>
                <tbody>
                  {ageRows.map((r) => (
                    <tr key={r.item} className={trBody}>
                      <td className={td}>{r.item}</td>
                      <td className={num}>{r.m1}</td>
                      <td className={num}>{r.m2}</td>
                      <td className={num}>{r.f1}</td>
                      <td className={num}>{r.f2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              お見合い数と交際日数は、30代の前半と後半でほとんど変わりません。差が出ているのは、入会から成婚退会までの日数です。後半は前半と比べて男性が47日、女性が21日長くなっています。交際日数は約130日でそろっているため、期間の差は、主に成婚相手とお見合いをするまでの間に生じていると考えられます。
            </p>
            <p>
              中央値は、成婚者を回数の順に並べたときに真ん中にあたる値です。同じ表の平均値は、30〜34歳の男性16.5回・女性15.2回、35〜39歳の男性19.5回・女性15.6回で、いずれも中央値を上回ります。11〜12回を大きく超えてから成婚した方も含まれているため、12回を上限の目安と受け取る必要はありません。
            </p>
            <p className={src}>
              出典：IBJ「<a href={H23} {...ext}>成婚白書 2023年度版</a>」p.36・37（2023年の成婚者13,516名。表の画像から数値を転記、{CHECKED}確認）。「入会から成婚退会までの日数」は白書の在籍日数、「交際した人数」は交際数にあたります。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>成婚した30代と、成婚せずに退会した30代の違い</h2>
          <div className={bodyCls}>
            <p>
              2024年度版の白書では、30代をまとめた区分で、成婚した会員と成婚せずに退会した会員を比べられます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className={trHead}>
                    <th className={th}>30代の会員（2024年・中央値）</th>
                    <th className={th}>お見合い数</th>
                    <th className={th}>交際数</th>
                    <th className={th}>交際に進んだ割合</th>
                  </tr>
                </thead>
                <tbody>
                  {resultRows.map((r) => (
                    <tr key={r.who} className={trBody}>
                      <td className={td}>{r.who}</td>
                      <td className={num}>{r.omiai}</td>
                      <td className={num}>{r.kosai}</td>
                      <td className={num}>{r.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              成婚した30代は、退会した30代の2倍以上の回数のお見合いをしています。ただし、この差は「回数を増やせば成婚できる」ことを示すものではありません。お見合いが成立しにくい方ほど回数が少なくなるなど、ほかの要因も含まれているためです。5回前後で交際に進まない場合は、退会を決める前に、申し込む相手の条件やプロフィールを担当者と見直す方法があります。
            </p>
            <p>
              成婚した人と退会した人の合計に占める成婚者の割合（成婚率）は、30〜34歳で男性49.0%・女性35.8%、35〜39歳で男性46.2%・女性30.3%です。女性の成婚率の年代別の差は<Link href="/knowledge/seikonritsu-40dai-josei/" className={linkCls}>40代女性の成婚率のページ</Link>でご説明しています。
            </p>
            <p className={src}>
              出典：IBJ「<a href={H24} {...ext}>成婚白書 2024年度版</a>」p.17（図2_4・図2_5）、p.19（図2_7）（{CHECKED}確認）。割合は白書が会員全体のデータから算出した交際移行率の代表値で、表の交際数をお見合い数で割った値とは一致しません。「交際」はプレ交際（仮交際）を指します。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>成婚相手とのお見合いは、活動開始から3〜4か月後が目安</h2>
          <div className={bodyCls}>
            <p>
              2025年の成婚者については、IBJ結婚みらい研究所が2026年12月11日に、20代と30代の活動期間を公表しました。30代の対象は11,098名（男性5,436名・女性5,662名）です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className={trHead}>
                    <th className={th}>2025年の成婚者</th>
                    <th className={th}>30代男性</th>
                    <th className={th}>30代女性</th>
                    <th className={th}>参考：20代（男性／女性）</th>
                  </tr>
                </thead>
                <tbody>
                  {speedRows.map((r) => (
                    <tr key={r.item} className={trBody}>
                      <td className={td}>{r.item}</td>
                      <td className={num}>{r.m}</td>
                      <td className={num}>{r.f}</td>
                      <td className={num}>{r.t}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              30代の男性の約5人に1人、女性の4人に1人は、活動開始から30日以内に、後に成婚する相手とお見合いをしていました。60日以内では、男女合わせて37.8%です。成婚相手とのお見合いから成婚退会までは126日（男女計の中央値）でした。
            </p>
            <p>
              早い時期のお見合いが成婚につながる例も少なくないため、活動開始の時点でプロフィール写真と自己紹介文を整えておくことをおすすめします。写真の準備は<Link href="/knowledge/konkatsu-shashin-josei/" className={linkCls}>女性の婚活写真</Link>と<Link href="/knowledge/omiai-shashin-dansei/" className={linkCls}>男性のお見合い写真</Link>のページをご覧ください。
            </p>
            <p className={src}>
              出典：<a href={LAB_1364} {...ext}>IBJ結婚みらい研究所（2026年12月11日公開）</a>の本文とグラフの表示値（{CHECKED}確認）。日数は中央値、活動開始は会員情報の公開時点です。中央値どうしのため、足し合わせても全体の日数とは一致しません。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>お見合い1回に必要な申し込みの件数と、交際に進む割合</h2>
          <div className={bodyCls}>
            <p>
              30代の成婚者が、何件の申し込みから1回のお見合いに至ったのかを、2023年度版の白書の平均値から当サイトが計算しました。申し込みは、自分から申し込んだ件数と相手から申し込まれた件数の合計です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className={trHead}>
                    <th className={th}>成婚者（2023年）</th>
                    <th className={th}>申し込みの合計（平均）</th>
                    <th className={th}>お見合い数（平均）</th>
                    <th className={th}>お見合いに至った割合</th>
                    <th className={th}>お見合いから交際</th>
                  </tr>
                </thead>
                <tbody>
                  {ratioRows.map((r) => (
                    <tr key={r.who} className={trBody}>
                      <td className="px-4 py-3 text-[#2C2C2C]/75 min-w-[120px]">{r.who}</td>
                      <td className={num}>{r.total}</td>
                      <td className={num}>{r.omiai}</td>
                      <td className={num}>{r.per}</td>
                      <td className={num}>{r.kosai}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              お見合いに至ったのは申し込みの6〜9%台で、おおむね11〜16件に1回です。後半の年代のほうが割合は低く、同じ回数のお見合いをするために、より多くの申し込みが必要になっています。一方、お見合いから交際に進んだ割合は37〜39%で、年齢と性別による差はほとんどありません。
            </p>
            <p>
              申し込みの内訳は男女で異なります。30代の男性は、自分から申し込んだ件数と申し込まれた件数がほぼ同じです。女性は申し込まれる件数のほうが多く、2025年に成婚した30代の女性が1か月に受けた申し込みは35.7件（中央値）でした。1か月に申し込める件数は相談所のプランによって異なるため、<Link href="/knowledge/omiai-moshikomi/" className={linkCls}>申し込み件数の上限のページ</Link>で確認できます。
            </p>
            <p>
              自治体のセンターでも近い割合が公表されています。埼玉県の「恋たま」は、2018年10月の開設からの累計でお見合い47,791組、交際18,294組と掲載しており、割合は38.3%です（当サイト算出、全年代の合計）。
            </p>
            <p className={src}>
              出典：IBJ「<a href={H23} {...ext}>成婚白書 2023年度版</a>」p.36・37の平均値、<a href={LAB_760} {...ext}>IBJ結婚みらい研究所（2026年6月18日公開）</a>、<a href={KOITAMA} {...ext}>SAITAMA出会いサポートセンター</a>（{CHECKED}確認）。IBJの数値は成婚した会員だけの集計で、会員全体の割合はこれより低くなる可能性があります。なお、2025年の成婚者では、30代の交際率の中央値は44.3%と公表されています（<a href={LAB_495} {...ext}>同研究所</a>）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>30代がお見合いで成婚するまでの費用（11社の試算）</h2>
          <div className={bodyCls}>
            <p>
              30代の成婚者と同じ期間・回数で活動した場合の総額を試算しました。女性と30〜34歳の男性は9か月・11回、35〜39歳の男性は11か月・12回で計算しています。当サイトが料金を掲載している24社のうち、{CHECKED}に公式の料金ページで金額を確認し、総額を計算できた11社です。各社の料金ページに掲載されているプランのうち、30代が年齢や職業の条件なしに選べて、入会時の費用が最も低いものを選んでいます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className={trHead}>
                    <th className={th}>相談所・プラン</th>
                    <th className={th}>入会時</th>
                    <th className={th}>月会費</th>
                    <th className={th}>お見合い料（1回）</th>
                    <th className={th}>成婚料</th>
                    <th className={th}>女性30代</th>
                    <th className={th}>男性30〜34歳</th>
                    <th className={th}>男性35〜39歳</th>
                  </tr>
                </thead>
                <tbody>
                  {feeRows.map((r) => (
                    <tr key={r.name} className={trBody}>
                      <td className={cell}>
                        <Link href={`/review/${r.review}/`} className={linkCls}>{r.name}</Link>
                        <br />
                        <span className="text-xs">{r.plan}（<a href={r.url} {...ext}>公式</a>）</span>
                      </td>
                      <td className={num}>{yen(r.initial)}</td>
                      <td className={num}>{yen(r.monthly)}</td>
                      <td className="px-4 py-3 text-[#2C2C2C]/75 min-w-[110px]">{r.omiai}</td>
                      <td className={num}>{yen(r.success)}</td>
                      <td className={`${num} font-medium`}>{yen(r.f)}</td>
                      <td className={`${num} font-medium`}>{yen(r.m1)}</td>
                      <td className={`${num} font-medium`}>{yen(r.m2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>計算方法</strong>：入会時の費用＋月会費×月数＋お見合い料×回数＋成婚料。月数は、5歳刻みの在籍日数の中央値を30.4日で割り、切り上げています。税込・割引適用前の金額で、お茶代・交通費・写真代・オプションは含みません。</li>
              <li><strong>11社の中央値</strong>：女性と30〜34歳の男性が447,700円、35〜39歳の男性が476,300円です。</li>
              <li><strong>セブン結婚相談所</strong>：成婚退会時にもかかる手数料1,800円を加えています。1年ごとの更新料16,200円は、試算の期間内には発生しません。</li>
              <li><strong>パートナーエージェント</strong>：お見合い料は料金ページに記載がなく、<a href={PA_TOP} {...ext}>公式トップページのよくある質問</a>の「お見合い料は一切かかりません」という案内にもとづいています。</li>
              <li><strong>ムスベル</strong>：更新時に55,000円の更新料がかかりますが、更新の時期を料金ページで確認できないため含めていません。</li>
              <li><strong>IBJメンバーズ</strong>：料金ページとよくある質問にお見合い料の記載がないため、0円として計算しています。<a href={IBJM_FAQ} {...ext}>入会資格</a>に年収の基準があります。女性は250万円以上、男性は30〜34歳が500万円以上、35〜39歳が550万円以上です（名古屋・大阪・神戸・福岡では、男性の基準がそれぞれ450万円以上・500万円以上）。</li>
            </ul>
            <p>
              30代で対象になる年齢限定の料金もあります。Code For Marriageの「ライト U-30」は30歳以下が対象で、毎月1名に限り、入会費33,000円・月会費7,700円で利用できます。同じ9か月で計算すると322,300円です。パートナーエージェントの「30歳・31歳応援割プラン」は、初期費用が11,000円、月会費が1,100円の割引です。割引額はコースによって異なると案内されています。
            </p>
            <p>
              お見合い料がかかるプランでは、11回分がムスベルで121,000円、エクセレンス青山の男性で96,800円、P!っと縁結びで60,500円になります。お見合い料の有無で2つのコースから選べる相談所では、1か月あたりの回数で損益が分かれます。マーズカフェの場合、お見合い料が0円のBコースは月会費がAコースより3,300円高いため、1か月に2回以上のお見合いをする月はBコースのほうが安くなります。
            </p>
            <p className={src}>
              出典：表内の各公式ページ（{CHECKED}確認）。試算は中央値にもとづく目安で、この期間・費用での成婚を保証するものではありません。24社の1年間の総額は<Link href="/knowledge/cost/" className="underline">結婚相談所の料金のページ</Link>に掲載しています。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>30代がお見合いを始められる場所</h2>
          <div className={bodyCls}>
            <p>
              IBJの会員では、30代が最も人数の多い年代です。会員全体に占める30代の割合は、2026年9月時点で男性44.9%・女性53.6%でした（30代前半と後半の合計）。同年代の相手を探しやすい一方、希望する条件が近い会員も多くなります。
            </p>
            <p>
              費用を抑える場合は、自治体が関わるマッチングサービスも選択肢になります。公式サイトで料金と利用条件を確認できた3つを、上と同じ回数で比べました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className={trHead}>
                    <th className={th}>サービス</th>
                    <th className={th}>利用できる方</th>
                    <th className={th}>費用</th>
                    <th className={th}>11〜12回で成婚した場合</th>
                    <th className={th}>確認先</th>
                  </tr>
                </thead>
                <tbody>
                  {centerRows.map((r) => (
                    <tr key={r.name} className={trBody}>
                      <td className={cell}><Link href={r.link} className={linkCls}>{r.name}</Link></td>
                      <td className={cell}>{r.who}</td>
                      <td className={cell}>{r.fee}</td>
                      <td className={num}>{r.total}</td>
                      <td className={num}><a href={r.url} {...ext}>公式</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              なにわ縁結びは、29歳以下の登録料が27,500円、30歳以上が38,500円で、年齢によって料金が異なります。自治体のサービスは、担当者の関わり方や会員数が結婚相談所と異なるため、成婚までの回数や期間が上の試算と同じになるとは限りません。ほかの地域のサービスと受付の状況は、<Link href="/knowledge/ai-konkatsu-jichitai/" className={linkCls}>自治体のAIマッチングのページ</Link>にまとめています。
            </p>
            <p>
              アプリや婚活パーティーも含めて比べたい方は<Link href="/knowledge/30s-deai/" className={linkCls}>30代の出会いの場の比較</Link>、相談所の選び方を知りたい方は<Link href="/compare/30s/" className={linkCls}>30代の結婚相談所の比較</Link>をご覧ください。
            </p>
            <p className={src}>
              出典：<a href={IBJ_DATA} {...ext}>IBJ「数字でIBJチェック！」</a>、表内の各公式ページ（{CHECKED}確認）。総額は登録の有効期間2年以内に成婚した場合の当サイトの計算です。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>30代のお見合いの計画の立て方</h2>
          <div className={bodyCls}>
            <p>ここまでの数値をもとに、入会から成婚までの確認の時期を整理しました。</p>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>入会から1か月</strong>：プロフィールを公開し、申し込みと申し受けの件数を確認します。お見合い1回につき11〜16件が目安です。</li>
              <li><strong>3〜4か月</strong>：成婚した30代が、成婚相手とお見合いをした時期の中央値にあたります（男性117日・女性92日）。交際に進んだ人がいない場合は、担当者に相手からの断りの理由をたずね、条件や写真を見直します。</li>
              <li><strong>お見合い10〜12回</strong>：IBJの集計（全年代）では、お見合い回数ごとの成婚率は5回で37.5%、10回で43.5%、12回で45.8%と上がり、20回は43.3%、30回は45.0%とほぼ横ばいです。12回前後を、それまでに会った相手を振り返る区切りにできます。</li>
              <li><strong>交際開始から約4か月</strong>：成婚した30代の、お見合いから成婚退会までの中央値は126日です。結婚の時期や子どもの希望、住む場所を、この期間に話し合うことになります。</li>
            </ol>
            <p>
              IBJのお見合いは1時間程度が目安で、場所は主にシティホテルのラウンジです。交際に進むと、仮交際は1か月〜1か月半を目安に相手を1人に絞り、真剣交際に移ります。当日の話題は<Link href="/knowledge/omiai-shitsumon/" className={linkCls}>お見合いで聞くこと</Link>、返事の期限は<Link href="/knowledge/omiai-kekka/" className={linkCls}>お見合いの結果</Link>のページをご覧ください。IBJでは女性のお茶代を男性が負担するルールのため、男性は試算の総額とは別に、回数分のお茶代を見込んでおく必要があります。
            </p>
            <p className={src}>
              出典：<a href={LAB_1364} {...ext}>IBJ結婚みらい研究所（2026年12月11日公開）</a>、<a href={LAB_511} {...ext}>同研究所「データが示す決断のタイムリミット」</a>のグラフの表示値、<a href={IBJ_FLOW} {...ext}>IBJ「婚活の流れ」</a>、<a href={IBJ_OMIAI} {...ext}>IBJ「お見合いの仕組みと流れ」</a>（{CHECKED}確認）。確認の時期は当サイトの整理です。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>2024年以降の成婚者について、30代を前半と後半に分けたお見合い数と在籍日数（2024年度版の白書と2025年のデータは「30代」の区分）</li>
              <li>2025年のデータをまとめた成婚白書のPDF。2025年分は、IBJ結婚みらい研究所の記事として公開されています</li>
              <li>IBJ以外の結婚相談所や自治体のサービスで、30代に限ったお見合い数と成婚までの期間</li>
              <li>エン婚活エージェント（公式サイトがサービスの一時停止の案内を表示）とツヴァイ（公式サイトにアクセスできず）の{CHECKED}時点の料金。このため費用の表に含めていません</li>
            </ul>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所の比較</Link>
            <Link href="/knowledge/30s-deai/" className={pill}>30代の出会いの場の比較</Link>
            <Link href="/knowledge/30sai/" className={pill}>30歳の未婚率</Link>
            <Link href="/knowledge/omiai-50dai/" className={pill}>50代のお見合い</Link>
            <Link href="/knowledge/omiai-moshikomi/" className={pill}>お見合いの申し込み件数の上限</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className={pill}>仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/shinken-kousai/" className={pill}>真剣交際に進む時期</Link>
            <Link href="/knowledge/omiai-warikan/" className={pill}>お見合いのお茶代</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>結婚相談所の入会年齢</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
            <Link href="/knowledge/35sai-dansei/" className={pill}>35歳の男性の結婚の状況</Link>
            <Link href="/compare/sunmarie-vs-ibj-members/" className={pill}>サンマリエとIBJメンバーズの比較</Link>
          </div>
        </section>

        <section className={sec}>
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

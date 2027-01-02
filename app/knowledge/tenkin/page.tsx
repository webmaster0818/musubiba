import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記（2026-12-12 確認）。
// ・転勤の実態：労働政策研究・研修機構（JILPT）調査シリーズNo.174「企業の転勤の実態に関する調査」（2017年10月25日公表）
//   第Ⅰ部 調査結果（174_01.pdf）。調査期間 2016年8月19日〜9月9日、企業調査＝常用労働者300人以上の企業10,000社（有効回収1,852件・18.5%）、
//   正社員調査＝転勤経験のある正社員80,000人に配付（有効回収5,827件・7.3%）。
//   企業調査：図表2-2-1（p.6）転勤の状況、図表2-2-13（p.14）家族帯同原則、図表2-2-27（p.25）配偶者ありの転勤者に占める単身赴任者の割合、
//   図表2-3-1（p.32）勤務地限定正社員の雇用区分、図表2-4-7（p.45）家族的事情等の考慮、図表2-4-11（p.48）転勤免除制度、
//   図表2-6-1（p.58）配偶者の転勤を理由に退職した正社員、図表2-6-2（p.59）配偶者の転勤に伴う勤務地変更制度。
//   正社員調査：図表3-2-19（p.83）直近の転勤開始時の未・既婚（2027-01-02 に PDF を取得して確認）、図表3-2-22（p.85）家族帯同・単身赴任、図表3-2-25・3-2-26（p.87）配偶者の離職状況、
//   図表3-5-1（p.101）・3-5-2（p.102）転勤経験に照らして困難に感じること。ページは PDF 下部の印刷ページ番号。
// ・単身赴任割合：JILPT『ユースフル労働統計2026』6.2 単身赴任割合 表6-2（p.59、分割版 useful2026_06_p56_59.pdf）。
//   資料は総務省統計局「就業構造基本調査」。有配偶・雇用者の有業単身世帯数 ÷ 雇用者数で JILPT が推計した値（二重計上の注意書きあり）。
// ・制度：厚生労働省雇用均等・児童家庭局「転勤に関する雇用管理のヒントと手法」（平成29年3月30日）。厚労省本体サイトの掲載URLは
//   2026-12-12 時点で404のため、広島労働局（jsite.mhlw.go.jp）掲載のPDFで確認。第2・4・5・39・40パラグラフ、脚注17、参考資料（育児・介護休業法指針 第2の15）。
// ・育児・介護休業法 第26条（e-Gov法令API v2、law_id=403AC0000000076、revision 20261001 施行版）。
// ・労働基準法施行規則 第5条第1項第1号の3（e-Gov法令API v2、law_id=322M40000100023、revision 20260401 施行版）。
//   2024年4月改正の内容は厚生労働省「令和６年４月から労働条件明示のルールが改正されます」ページとリーフレットで確認。
// ・転勤族の会員数・転勤の有無で検索できる項目など、結婚相談所側の情報は本ページでは確認していない。

const JILPT_URL = "https://www.jil.go.jp/institute/research/2017/174.html";
const JILPT_PDF = "https://www.jil.go.jp/institute/research/2017/documents/174_01.pdf";
const USEFUL_URL = "https://www.jil.go.jp/kokunai/statistics/kako/2026/index.html";
const USEFUL_PDF = "https://www.jil.go.jp/kokunai/statistics/kako/2026/documents/useful2026_06_p56_59.pdf";
const HINT_PDF = "https://jsite.mhlw.go.jp/hiroshima-roudoukyoku/library/20170510_tenkin_koyoukanri.pdf";
const IKUKAI_URL = "https://laws.e-gov.go.jp/law/403AC0000000076";
const ROUKISOKU_URL = "https://laws.e-gov.go.jp/law/322M40000100023";
const MEIJI_URL = "https://www.mhlw.go.jp/stf/newpage_32105.html";
const MEIJI_PDF = "https://www.mhlw.go.jp/content/11200000/001298245.pdf";

const kigyou = [
  { item: "正社員（総合職）のほとんどが転勤の可能性がある", v: "33.7%" },
  { item: "正社員（総合職）でも転勤をする者の範囲は限られている", v: "27.5%" },
  { item: "転勤はほとんどない（転勤が必要な事業所がない）", v: "27.1%" },
  { item: "無回答", v: "11.8%" },
];

const tanshin = [
  { item: "ほとんど単身赴任", v: "28.6%" },
  { item: "6〜7割が単身赴任", v: "19.1%" },
  { item: "半々", v: "20.5%" },
  { item: "2〜4割が単身赴任", v: "19.2%" },
  { item: "ほとんど家族帯同", v: "8.4%" },
  { item: "無回答", v: "4.2%" },
];

const konnan = [
  { item: "全体", n: "5,827人", kekkon: "29.3%", kodomo: "32.4%" },
  { item: "男性", n: "4,762人", kekkon: "27.3%", kodomo: "28.6%" },
  { item: "女性", n: "1,061人", kekkon: "38.0%", kodomo: "48.8%" },
  { item: "男性・20代以下", n: "438人", kekkon: "47.5%", kodomo: "44.7%" },
  { item: "男性・30代", n: "1,364人", kekkon: "34.3%", kodomo: "36.2%" },
  { item: "女性・20代以下", n: "283人", kekkon: "54.1%", kodomo: "61.9%" },
  { item: "女性・30代", n: "413人", kekkon: "39.5%", kodomo: "51.6%" },
  { item: "男性・配偶者はいない", n: "1,185人", kekkon: "45.0%", kodomo: "39.0%" },
  { item: "女性・配偶者はいない", n: "712人", kekkon: "41.5%", kodomo: "48.5%" },
];

const taido = [
  { item: "全体", n: "2,846人", taido: "45.0%", tanshin: "51.5%" },
  { item: "男性・転勤時20代", n: "258人", taido: "83.3%", tanshin: "14.0%" },
  { item: "男性・転勤時30代", n: "948人", taido: "62.3%", tanshin: "35.1%" },
  { item: "男性・転勤時40代", n: "1,042人", taido: "29.4%", tanshin: "67.5%" },
  { item: "男性・転勤時50代以上", n: "405人", taido: "16.5%", tanshin: "79.5%" },
];

// 図表3-2-19 直近の国内転勤の開始時の未・既婚（％）。残りは無回答
const mikon = [
  { item: "男性・全体", n: "4,391人", mi: "37.0%", ki: "60.7%" },
  { item: "男性・20代", n: "1,123人", mi: "76.0%", ki: "23.0%" },
  { item: "男性・30代", n: "1,468人", mi: "34.5%", ki: "64.6%" },
  { item: "男性・40代", n: "1,275人", mi: "16.5%", ki: "81.7%" },
  { item: "男性・50代以上", n: "460人", mi: "10.9%", ki: "88.0%" },
  { item: "女性・全体", n: "1,036人", mi: "81.5%", ki: "17.0%" },
  { item: "女性・20代", n: "527人", mi: "92.2%", ki: "7.4%" },
  { item: "女性・30代", n: "306人", mi: "73.9%", ki: "24.8%" },
  { item: "女性・40代", n: "166人", mi: "68.1%", ki: "30.7%" },
  { item: "女性・50代以上", n: "29人", mi: "62.1%", ki: "31.0%" },
];

const wariai = [
  { item: "男性・総数", y2017: "3.0%", y2022: "2.1%" },
  { item: "男性・30〜39歳", y2017: "1.9%", y2022: "1.3%" },
  { item: "男性・40〜49歳", y2017: "2.9%", y2022: "2.1%" },
  { item: "男性・50〜59歳", y2017: "5.2%", y2022: "3.5%" },
  { item: "女性・総数", y2017: "1.2%", y2022: "1.0%" },
];

export const metadata: Metadata = {
  title: "転勤族の独身率は？30代男性34.5%・30代女性73.9%が転勤時に未婚｜「結婚できない」と言われる理由を公的調査で確認",
  description:
    "JILPTの調査で、国内転勤の開始時に未婚だった人は30代男性34.5%、30代女性73.9%でした。転勤により「結婚しづらい」と感じる人は29.3%です。単身赴任の割合、配偶者の離職、育児・介護休業法第26条、勤務地の変更範囲の明示ルールを公的資料で整理しています。",
  alternates: { canonical: "/knowledge/tenkin/" },
};

const faqs = [
  {
    q: "転勤族の独身率はどのくらいですか？",
    a: "転勤のある人全体の独身率を示す公的統計は、当サイトでは確認できていません。近い数値として、JILPT「企業の転勤の実態に関する調査」（2016年実施）では、直近の国内転勤の開始時に「未婚だった」人の割合が、男性37.0%、女性81.5%でした。年齢別では、男性は20代76.0%・30代34.5%・40代16.5%、女性は20代92.2%・30代73.9%・40代68.1%です。転勤を始めた時点の状況で、その後に結婚した人も含まれます。",
  },
  {
    q: "転勤族は結婚できないのですか？",
    a: "転勤の有無で結婚のしやすさを比べた公的統計は、当サイトでは確認できていません。そのため「転勤族は結婚できない」とは言えません。参考になる調査として、労働政策研究・研修機構（JILPT）「企業の転勤の実態に関する調査」（2016年実施）では、転勤経験のある正社員5,827人のうち29.3%が、転勤があることで「結婚しづらい」と思う（「そう思う」「ややそう思う」の合計）と回答しました。配偶者のいない男性では45.0%、20代以下の女性では54.1%と高い一方、「そう思わない」「あまりそう思わない」と答えた人も全体で41.1%（当サイトによる合計）います。これは本人の受け止め方を尋ねた結果であり、実際の結婚の割合を示すものではありません。",
  },
  {
    q: "転勤族と結婚すると、単身赴任になることが多いのですか？",
    a: "JILPTの同調査で、直近の国内転勤の時点で既婚だった転勤経験者2,846人のうち、家族帯同は45.0%、単身赴任は51.5%でした。ただし、男性の場合は転勤時の年齢で大きく異なり、20代では家族帯同が83.3%、30代では62.3%、40代では29.4%です。子どもの就学や持ち家の有無が単身赴任を選ぶ主な理由となっており、国内転勤で単身赴任を選んだ理由は「持ち家があったため」が61.6%、「子の就学・受験のため」が52.8%、「配偶者が働いていたから」が38.4%でした。",
  },
  {
    q: "配偶者の転勤で仕事を辞めることになりますか？",
    a: "JILPTの同調査では、直近の国内転勤の際に配偶者が働いていた転勤経験者1,557人のうち、配偶者が「会社を辞めた」とする割合は27.4%でした。男性の転勤者が家族帯同で国内転勤した場合に限ると、配偶者（妻）が会社を辞めた割合は73.3%です。企業側の調査でも、過去3年間に配偶者の転勤を理由に退職した正社員がいる企業は33.8%でした。一方、配偶者の転勤に伴う勤務地変更を「制度としてある」企業は2.0%、「制度はないが運用としてある」企業は16.1%です。共働きを続けたい場合は、ご自身の勤務先の制度もあわせて確認されることをおすすめします。",
  },
  {
    q: "会社は転勤の際に家庭の事情を考慮してくれますか？",
    a: "育児・介護休業法第26条は、事業主が就業の場所の変更を伴う配置の変更をしようとする場合に、それによって子の養育や家族の介護が困難となる労働者がいるときは、その状況に配慮しなければならないと定めています。ただし、これは「配慮」の義務であり、転勤の免除まで定めたものではありません。厚生労働省「転勤に関する雇用管理のヒントと手法」は、就業規則に定めがあり勤務地を限定する合意がない場合、裁判例では企業が労働者の同意なしに勤務地の変更を伴う配置転換を命じることが広く認められていると整理しています。なお、同法第26条は子の養育と家族の介護に関する規定で、結婚そのものは対象に含まれていません。",
  },
  {
    q: "転勤の範囲は、入社時に知ることができますか？",
    a: "労働基準法施行規則第5条第1項第1号の3により、使用者が労働契約の締結時に明示する労働条件には「就業の場所及び従事すべき業務に関する事項（就業の場所及び従事すべき業務の変更の範囲を含む。）」が含まれます。厚生労働省によると、この「変更の範囲」の明示は2024年4月から必要になりました。転勤の可能性がある方は、ご自身の労働条件通知書などに記載された就業場所の変更の範囲を確認しておくと、お相手に説明しやすくなります。",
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
  headline: "転勤族は結婚できない？｜公的調査で見る転勤と結婚・単身赴任・配偶者の仕事、結婚前に確認したい制度",
  description:
    "労働政策研究・研修機構「企業の転勤の実態に関する調査」による転勤の状況・単身赴任・配偶者の離職・転勤経験者が感じる困難、ユースフル労働統計の単身赴任割合、育児・介護休業法第26条と労働条件明示のルールを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-12",
  dateModified: "2027-01-02",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/tenkin/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "転勤族の結婚と婚活", item: "https://mu-su-bi-ba.com/knowledge/tenkin/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeTenkin() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "転勤族の結婚と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          転勤族の独身率と「結婚できない」と言われる理由｜公的調査で見る転勤と結婚・単身赴任・配偶者の仕事
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2027年1月2日（転勤時の未婚・既婚の割合は同日に、ほかの割合・人数は2026年12月12日に労働政策研究・研修機構（JILPT）の公表資料で、制度は2026年12月12日に厚生労働省の公表資料とe-Gov法令検索で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />「転勤族は結婚できない」と示す公的統計はありません。ただし、転勤経験者の約3割が「結婚しづらい」と感じており、結婚前に転勤の範囲と働き方を話し合っておくことが大切です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>直近の国内転勤の開始時に未婚だった人は、男性<strong>37.0%</strong>（30代34.5%・40代16.5%）、女性<strong>81.5%</strong>（30代73.9%・40代68.1%）でした（JILPT・2016年実施）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>JILPTの調査（2016年実施）で、転勤経験のある正社員の<strong>29.3%</strong>が、転勤があることで「結婚しづらい」と思うと回答しました。配偶者のいない男性では45.0%、配偶者のいない女性では41.5%です。実際の結婚の割合を示す数値ではありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>常用労働者300人以上の企業のうち、「正社員（総合職）のほとんどが転勤の可能性がある」企業は<strong>33.7%</strong>、勤務地限定正社員の雇用区分がある企業は15.8%でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>既婚で国内転勤をした人の単身赴任は51.5%で、男性では転勤時の年齢が上がるほど単身赴任が多くなります。過去3年間に配偶者の転勤を理由に退職した正社員がいる企業は<strong>33.8%</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>事業主には、転勤で子の養育や家族の介護が困難になる労働者への配慮義務があります（育児・介護休業法第26条）。2024年4月からは、労働契約の締結時に就業場所の「変更の範囲」の明示が必要になりました（労働基準法施行規則第5条）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">転勤族の独身率：転勤を始めた時点で未婚だった人の割合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              転勤のある人全体の独身率を示す公的統計は、当サイトでは確認できていません。JILPTの正社員調査には、転勤経験者に「直近の転勤を始めた時点で未婚だったか、既婚（事実婚を含む）だったか」を尋ねた結果があります。国内転勤の性別・年齢別の割合は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>性別・転勤時の年齢</th><th className={th}>回答数</th><th className={th}>未婚だった</th><th className={th}>既婚だった</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.n}</td><td className={td}>{r.mi}</td><td className={td}>{r.ki}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性は30代で既婚（64.6%）が未婚（34.5%）を上回り、40代では8割が既婚です。一方、女性は30代で73.9%、40代でも68.1%が未婚で、男性との差は30代で39.4ポイント、40代で51.6ポイントあります（当サイト計算）。
              転勤をしている男性の多くが結婚している一方で、転勤をしている女性は未婚の人が多い結果です。結婚や出産を機に転勤のない働き方へ移る人がいることも考えられるため、この割合だけで「転勤があると結婚できない」とはいえません。
            </p>
            <p>調査は2016年に、常用労働者300人以上の企業に勤める転勤経験者を対象に行われたものです。転勤を始めた時点の状況のため、現在の独身率とは異なります。女性の50代以上は回答が29人と少ない点にもご留意ください。</p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JILPT_PDF} target="_blank" rel="noopener noreferrer" className="underline">労働政策研究・研修機構「企業の転勤の実態に関する調査」第Ⅰ部 調査結果</a> 図表3-2-19 直近の転勤開始時の未・既婚の状況（2027年1月2日確認）。無回答を除いて掲載しているため、合計は100%になりません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">企業における転勤の実態（JILPT 企業調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              労働政策研究・研修機構（JILPT）「企業の転勤の実態に関する調査」は、厚生労働省の要請により2016年8〜9月に実施された調査で、全国の常用労働者300人以上の企業1,852社（有効回収率18.5%）が回答しています。この調査での「転勤」は、転居を伴う異動を指します。正社員（総合職）の転勤の状況は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>正社員（総合職）の転勤の状況</th><th className={th}>企業の割合（n=1,852）</th></tr></thead>
                <tbody>
                  {kigyou.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.v}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「ほとんどが転勤の可能性がある」の割合は企業規模が大きいほど高く、正社員1,000人以上の企業では50.9%、300人未満の企業では16.5%でした。業種別では建設業（61.5%）や卸売業（53.0%）が高くなっています。また、既婚者が転勤する場合に「家族帯同が原則」とする企業は、転勤がある企業の25.5%で、74.0%は「家族帯同原則はない」と回答しています。
            </p>
            <p>転勤がある企業に、配偶者のいる転勤者に占める単身赴任者の割合（国内転勤）を尋ねた結果は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>配偶者のいる転勤者に占める単身赴任者</th><th className={th}>企業の割合（n=1,124）</th></tr></thead>
                <tbody>
                  {tanshin.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.v}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「半々」以上を合計すると68.2%で、単身赴任者が半数以上を占める企業が約7割です。勤務地限定正社員の雇用区分がある企業は15.8%、育児・介護等に関わる転勤免除制度がある企業は5.6%でした。過去3年間に転勤で家族的事情等を考慮したことがある事情としては「親等の介護」（56.7%）が最も多く、「結婚」は23.8%、「配偶者の勤務（共働き）」は20.3%でした。
            </p>
            <p>
              調査は2016年に実施されたもので、対象は常用労働者300人以上の企業です。中小企業の状況や、その後の制度の見直しは反映されていない点にご留意ください。同様の項目で、より新しい全国調査は当サイトでは確認できていません（2026年12月12日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JILPT_URL} target="_blank" rel="noopener noreferrer" className="underline">労働政策研究・研修機構「調査シリーズNo.174 企業の転勤の実態に関する調査」</a>、<a href={JILPT_PDF} target="_blank" rel="noopener noreferrer" className="underline">同 第Ⅰ部 調査結果</a> 図表2-2-1・2-2-13・2-2-27・2-3-1・2-4-7・2-4-11（2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">転勤経験者が「結婚しづらい」と感じる割合（JILPT 正社員調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              同調査の正社員調査では、回答企業を通じて転勤経験のある正社員に配付し、5,827人が回答しました。「現在の会社での転勤経験に照らして、転勤があることにより困難に感じること」として、「結婚しづらい」「子供を持ちづらい」に「そう思う」「ややそう思う」と答えた人の合計の割合は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>回答者</th><th className={th}>回答数</th><th className={th}>結婚しづらい</th><th className={th}>子供を持ちづらい</th></tr></thead>
                <tbody>
                  {konnan.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.n}</td><td className={td}>{r.kekkon}</td><td className={td}>{r.kodomo}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              全体では、「結婚しづらい」に「そう思う」が10.3%、「ややそう思う」が19.0%、「どちらともいえない」が28.9%、「あまりそう思わない」が23.5%、「そう思わない」が17.6%でした。男女とも年齢が低いほど、また配偶者のいない人ほど「結婚しづらい」と感じる割合が高くなっています。他の項目では「育児がしづらい」が53.2%、「持ち家を所有しづらい」が68.1%、「介護がしづらい」が75.1%で、結婚よりも子育てや住まい、介護の面で困難を感じる人が多い結果です。
            </p>
            <p>
              この数値は転勤経験者本人の受け止め方を尋ねたもので、転勤のある人とない人の結婚の割合を比べたものではありません。また、正社員調査の有効回収率は7.3%で、回答者の偏りがありうる点にもご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JILPT_PDF} target="_blank" rel="noopener noreferrer" className="underline">労働政策研究・研修機構「企業の転勤の実態に関する調査」第Ⅰ部 調査結果</a> 図表3-5-1・3-5-2 現在の会社での転勤経験に照らして困難に感じること（2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚後の転勤：家族帯同・単身赴任と配偶者の仕事</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>JILPTの正社員調査で、直近の国内転勤の時点で既婚だった人の家族帯同・単身赴任の状況は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>回答数</th><th className={th}>家族帯同</th><th className={th}>単身赴任</th></tr></thead>
                <tbody>
                  {taido.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.n}</td><td className={td}>{r.taido}</td><td className={td}>{r.tanshin}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性は、転勤時の年齢が20代・30代では家族帯同が多く、40代以降は単身赴任が多くなります。子どもがいなかった男性の家族帯同は73.9%で、中学・高校の子どもがいた男性では単身赴任が84.6%でした。国内転勤で単身赴任を選んだ理由（複数回答）は、「持ち家があったため」61.6%、「子の就学・受験のため」52.8%、「配偶者が働いていたから」38.4%などです。
            </p>
            <p>
              配偶者の仕事への影響については、直近の国内転勤の際に配偶者が働いていた1,557人のうち、配偶者が「会社を辞めた」のは27.4%でした。男性の転勤者が家族帯同で国内転勤した場合（479人）は73.3%、単身赴任の場合（878人）は7.7%です。企業調査では、過去3年間に配偶者の転勤を理由に退職した正社員がいる企業は33.8%で、正社員1,000人以上の企業では57.6%でした。配偶者の転勤に伴う勤務地変更は、「制度としてある」企業が2.0%、「制度はないが運用としてある」企業が16.1%です。共働きと婚活については<Link href="/knowledge/tomobataraki/" className="text-[#A08447] underline">共働きを希望する方の婚活</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JILPT_PDF} target="_blank" rel="noopener noreferrer" className="underline">労働政策研究・研修機構「企業の転勤の実態に関する調査」第Ⅰ部 調査結果</a> 図表3-2-22・3-2-23・3-2-25・3-2-26・2-6-1・2-6-2（2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">単身赴任をしている人の割合（就業構造基本調査からの推計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              JILPT『ユースフル労働統計2026』は、総務省統計局「就業構造基本調査」を用いて、配偶者があり雇用者である人のうち単身世帯で暮らす人の割合を「単身赴任割合」として推計しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分（雇用者）</th><th className={th}>2017年</th><th className={th}>2022年</th></tr></thead>
                <tbody>
                  {wariai.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.y2017}</td><td className={td}>{r.y2022}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性の単身赴任割合は50歳代まで年齢が上がるほど高く、1992年から2017年にかけておおむね上昇した後、2022年は低下しました。この値は推計であり、共働きで夫婦以外に世帯員のいない世帯では、夫婦の両方が単身世帯として二重に数えられることがあると注記されています。単身赴任者の人数そのものを示す公的統計は、本ページでは確認できていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={USEFUL_PDF} target="_blank" rel="noopener noreferrer" className="underline">労働政策研究・研修機構『ユースフル労働統計2026』6 出向者、単身赴任者等 6.2 単身赴任割合 表6-2</a>、<a href={USEFUL_URL} target="_blank" rel="noopener noreferrer" className="underline">同 掲載ページ</a>（資料：総務省統計局「就業構造基本調査」。いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">転勤に関する法律・制度</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th><th className={th}>根拠</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>配転命令</td><td className={td}>就業規則に定めがあり、勤務地を限定する合意がない場合、裁判例では企業が労働者の同意なしに勤務地の変更を伴う配置転換を命じることが広く認められている。育児・介護などの事情への配慮の状況を考慮した下級審の例もある</td><td className={td}>厚生労働省「転勤に関する雇用管理のヒントと手法」第2パラグラフ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>育児・介護への配慮</td><td className={td}>就業の場所の変更を伴う配置の変更で、子の養育や家族の介護が困難となる労働者がいるときは、その状況に配慮しなければならない</td><td className={td}>育児・介護休業法第26条</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>配慮の内容の例</td><td className={td}>子の養育・家族の介護の状況の把握、本人の意向のしんしゃく、子の養育・家族の介護の代替手段の有無の確認など</td><td className={td}>育児・介護休業法に基づく指針 第2の15（「ヒントと手法」参考資料に掲載）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>間接差別の禁止</td><td className={td}>募集・採用・昇進・職種の変更で、転居を伴う配置の変更に応じられることを要件とすることなどは、合理的な理由がない限り性別による間接差別となる</td><td className={td}>男女雇用機会均等法第7条（「ヒントと手法」第5パラグラフ）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>就業場所の変更の範囲の明示</td><td className={td}>労働契約の締結時に明示する労働条件に「就業の場所及び従事すべき業務の変更の範囲」を含む（2024年4月から）</td><td className={td}>労働基準法施行規則第5条第1項第1号の3</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>勤務地限定正社員</td><td className={td}>勤務地の変更の有無や範囲で雇用区分を分ける制度。全国転勤型・地域ブロック内転勤型・転勤なしなど、企業ごとに設定される</td><td className={td}>「ヒントと手法」第39・40パラグラフ、脚注17</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              育児・介護休業法第26条は「配慮」を求める規定で、転勤そのものを免除することまでを定めたものではありません。また、対象は子の養育と家族の介護で、結婚や配偶者の仕事は条文上の対象に含まれていません。配偶者の転勤への対応（勤務地の変更、休職、再雇用など）は企業ごとの制度・運用によります。
            </p>
            <p>
              勤務地限定正社員については、JILPTの企業調査で、勤務地限定正社員の雇用区分がある企業（292社）のうち、全国転勤型との年収差（給与・賞与を含む）を「5〜10%未満」とする企業が27.4%、「10〜15%未満」とする企業が25.3%でした。結婚を機に勤務地限定の区分へ転換できるかどうかは企業によって異なるため、ご自身やお相手の勤務先の就業規則で確認されることをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IKUKAI_URL} target="_blank" rel="noopener noreferrer" className="underline">育児休業、介護休業等育児又は家族介護を行う労働者の福祉に関する法律（e-Gov法令検索）</a> 第26条、<a href={ROUKISOKU_URL} target="_blank" rel="noopener noreferrer" className="underline">労働基準法施行規則（e-Gov法令検索）</a> 第5条、<a href={MEIJI_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和６年４月から労働条件明示のルールが改正されます」</a>、<a href={MEIJI_PDF} target="_blank" rel="noopener noreferrer" className="underline">同 リーフレット「2024年4月から労働条件明示のルールが変わりました」</a>、<a href={HINT_PDF} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省雇用均等・児童家庭局「転勤に関する雇用管理のヒントと手法」（平成29年3月30日、広島労働局掲載）</a>、<a href={JILPT_PDF} target="_blank" rel="noopener noreferrer" className="underline">労働政策研究・研修機構「企業の転勤の実態に関する調査」</a> 図表2-3-7（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚前にお相手と確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              上記の調査と制度をふまえ、当サイトでは、ご自身またはお相手に転勤の可能性がある場合、交際の段階で次の点を話し合っておくことをおすすめします。転勤の頻度や範囲は企業・職種によって大きく異なるため、一般論ではなく実際の勤務先の状況を確認することが大切です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>転勤の範囲（全国・海外を含むか、地域ブロック内か）と、これまでの転勤の間隔</li>
              <li>労働条件通知書などに記載された「就業場所の変更の範囲」</li>
              <li>勤務地限定の雇用区分があるか、結婚や育児を理由に転換できるか</li>
              <li>結婚後に転勤があった場合、家族帯同にするか単身赴任にするかの考え方</li>
              <li>お相手（またはご自身）が仕事を続けたい場合、配偶者の転勤に伴う勤務地変更・休職・再雇用などの制度が勤務先にあるか</li>
              <li>子どもの就学や持ち家の購入の時期を、転勤の可能性とあわせてどう考えるか</li>
            </ul>
            <p>
              自衛官・警察官・公務員など、職業ごとの異動の制度は、<Link href="/knowledge/jieikan/" className="text-[#A08447] underline">自衛隊員との婚活</Link>、<Link href="/knowledge/keisatsu/" className="text-[#A08447] underline">警察官とのお見合い・婚活</Link>、<Link href="/knowledge/koumuin/" className="text-[#A08447] underline">公務員との婚活・お見合い</Link>、<Link href="/knowledge/kyouin/" className="text-[#A08447] underline">教員の結婚と婚活</Link>のページで紹介しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              転勤のある方の会員数や、転勤の有無で相手を検索できるかどうかについて、当サイトでは各社の情報を確認できていません。転勤の可能性がある方、または転勤のある方との結婚を考えている方は、入会前の無料相談で次の点を確認されることをおすすめします。
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>転勤の可能性や勤務地の範囲を、プロフィールや自己紹介文でどのように伝えられるか</li>
              <li>入会後に転勤した場合、店舗の変更やオンラインでの面談・お見合いで活動を続けられるか</li>
              <li>お相手の居住地を広い範囲で検索・紹介してもらえるか</li>
              <li>結婚後の働き方や住まいの希望について、カウンセラーがお見合い前に確認してくれるか</li>
            </ul>
            <p>
              料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>で、相談所の選び方は<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">タイプ別の選び方</Link>でご確認いただけます。年齢別の未婚率は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と年齢別の未婚率</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kenkyuusha/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">研究者の結婚と婚活</Link>
            <Link href="/knowledge/mukoyoushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婿養子の婚活</Link>
            <Link href="/knowledge/shincho/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">身長と婚活</Link>
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのお茶代と割り勘</Link>
            <Link href="/knowledge/tomobataraki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">共働きを希望する方の婚活</Link>
            <Link href="/knowledge/koumuin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">公務員との婚活・お見合い</Link>
            <Link href="/knowledge/jieikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自衛隊員との婚活</Link>
            <Link href="/knowledge/keisatsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">警察官とのお見合い・婚活</Link>
            <Link href="/knowledge/kyouin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">教員の結婚と婚活</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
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

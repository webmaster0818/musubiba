import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記・計算（2026-12-23 確認）。e-Stat の表は file-download?statInfId=<ID>&fileKind=0（下記の※は fileKind=4）で取得。
// ・未婚率：令和2年国勢調査 抽出詳細集計 第7表（000032266803 総数・000032266805 配偶関係不詳・000032266818 未婚）。職業「H_生産工程従事者」と「0_総数」、従業上の地位「0_総数」列。
//   未婚 ÷（総数−不詳）。例）男30〜34歳 249,140÷(514,470−1,020)=48.5%、女30〜34歳 70,240÷(166,840−660)=42.3%。就業者全体 男45.7%・女41.8%は兄弟ページ（nouka・engineer）と一致。
//   正規の職員・従業員（「11_」列）に限った値：男30〜34歳 45.7%（就業者全体の正規 41.5%）、35〜39歳 33.1%（28.1%）。
//   30〜34歳の未婚者の男女比：249,140÷70,240=3.5倍（就業者全体 1,148,040÷855,570=1.3倍）。
// ・職種別の男女の人数：同 第9-1表（000032266820）。女性割合＝女÷総数。例）生産工程 2,270,670÷7,534,000=30.1%。
// ・交替制・深夜業務：厚生労働省「令和7年労働安全衛生調査（実態調査）」個人調査 第00-05表（000040464243）・第00-06表（000040464244）。2026-08-07 公開。
// ・特殊勤務手当：厚生労働省「令和7年就労条件総合調査」第26表（000040425693※）。定義は結果の概況（gaikyou.pdf）用語の説明。
// ・賃金：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 第1表（000040421116※）・第5表（000040421120※）、企業規模計（10人以上）。
//   年収換算＝きまって支給する現金給与額×12＋年間賞与その他特別給与額。生産工程29職種＝「製銑・製鋼・非鉄金属製錬従事者」〜「製図その他生産関連・生産類似作業従事者」を労働者数で加重平均。
//   全職種＝同じ表の145職種の加重平均（545.5万円）。
// ・独身の理由・交際の状況・知り合ったきっかけ：国立社会保障・人口問題研究所 第17回出生動向基本調査（2025年）図表1-10・2-2・5-3 の CSV（cp932）。
// ・職業の定義：日本標準職業分類（平成21年12月設定）大分類H・中分類27（e-Stat 分類の説明）。
// ・相談所の営業時間・オンライン対応：各社公式ページ。ツヴァイ（403）とエン婚活エージェント（メンテナンス表示）は閲覧できず、掲載していない。
// ・22社の1年総額：data/fees.ts（入会時の支払い＋月会費×12＋成婚料）。3項目を公表する22社で 125,400〜807,400円・中央値399,200円。

const CENSUS7_TOTAL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266803";
const CENSUS7_FUSHO = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266805";
const CENSUS7_MIKON = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266818";
const CENSUS9_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266820";
const ANZEN5_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464243";
const ANZEN6_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464244";
const SHURO26_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040425693";
const SHURO_PDF = "https://www.mhlw.go.jp/toukei/itiran/roudou/jikan/syurou/25/dl/gaikyou.pdf";
const CHINGIN1_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116";
const CHINGIN5_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120";
const JSOC_H_URL = "https://www.e-stat.go.jp/classifications/terms/20/02/H";
const JSOC_27_URL = "https://www.e-stat.go.jp/classifications/terms/20/02/27";
const IPSS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const IPSS_CSV = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure";
const WEALSMA_FAQ_URL = "https://www.wealsma.com/faq/";
const PA_FAQ_URL = "https://www.p-a.jp/visitor/questions/";
const PA_NAGOYA_URL = "https://www.p-a.jp/branch/chubu/aichi/nagoya/";
const ONET_NAGOYA_URL = "https://onet.co.jp/branch/chubu/aichi/nagoya/";
const MUSBELL_NAGOYA_URL = "https://www.musbell.co.jp/shop/nagoya/";

const danjo = [
  { job: "生産工程従事者の全体", m: "5,263,320人", f: "2,270,670人", r: "30.1%" },
  { job: "機械整備・修理", m: "912,580人", f: "29,530人", r: "3.1%" },
  { job: "金属製品の製造・加工（工作機械、プレス、溶接など）", m: "970,440人", f: "103,080人", r: "9.6%" },
  { job: "自動車の組立", m: "291,780人", f: "52,790人", r: "15.3%" },
  { job: "化学製品の製造", m: "168,950人", f: "50,690人", r: "23.1%" },
  { job: "ゴム・プラスチック製品の製造", m: "219,140人", f: "79,740人", r: "26.7%" },
  { job: "電気機械器具の組立", m: "321,610人", f: "164,150人", r: "33.8%" },
  { job: "製品検査", m: "156,130人", f: "213,030人", r: "57.7%" },
  { job: "食料品の製造", m: "476,590人", f: "750,890人", r: "61.2%" },
  { job: "紡織・衣服・繊維製品の製造", m: "88,650人", f: "185,720人", r: "67.7%" },
];

const mikon = [
  { age: "25〜29歳", hm: "71.1%", am: "71.9%", hf: "67.9%", af: "69.1%" },
  { age: "30〜34歳", hm: "48.5%", am: "45.7%", hf: "42.3%", af: "41.8%" },
  { age: "35〜39歳", hm: "36.3%", am: "32.2%", hf: "29.1%", af: "27.8%" },
  { age: "40〜44歳", hm: "31.2%", am: "26.6%", hf: "21.4%", af: "21.5%" },
  { age: "45〜49歳", hm: "28.9%", am: "24.0%", hf: "18.1%", af: "18.4%" },
  { age: "50〜54歳", hm: "25.3%", am: "20.6%", hf: "13.9%", af: "15.4%" },
];

const kotai = [
  { g: "生産工程従事者（職種）", k: "33.9%", s: "29.6%" },
  { g: "労働者全体", k: "22.4%", s: "18.9%" },
  { g: "製造業全体（事務・技術職などを含む）", k: "13.7%", s: "15.2%" },
  { g: "食料品・飲料・たばこ・飼料製造業", k: "21.2%", s: "18.1%" },
  { g: "鉄鋼業", k: "20.6%", s: "24.6%" },
  { g: "化学工業", k: "20.6%", s: "21.3%" },
  { g: "輸送用機械器具製造業", k: "19.5%", s: "21.7%" },
  { g: "プラスチック製品製造業", k: "5.6%", s: "6.1%" },
  { g: "電気機械器具製造業", k: "1.3%", s: "5.3%" },
];

const nenshu = [
  { job: "生産工程29職種の平均", all: "472万円", a25: "406万円", a30: "455万円", a35: "502万円" },
  { job: "全145職種の平均", all: "546万円", a25: "448万円", a30: "507万円", a35: "557万円" },
  { job: "自動車組立", all: "592万円", a25: "469万円", a30: "540万円", a35: "623万円" },
  { job: "化学製品製造", all: "550万円", a25: "463万円", a30: "527万円", a35: "579万円" },
  { job: "金属工作機械作業", all: "484万円", a25: "418万円", a30: "455万円", a35: "517万円" },
  { job: "電気機械器具組立", all: "446万円", a25: "398万円", a30: "434万円", a35: "454万円" },
  { job: "食料品・飲料・たばこ製造", all: "397万円", a25: "356万円", a30: "399万円", a35: "423万円" },
];

const services = [
  {
    name: "ウェルスマ",
    href: WEALSMA_FAQ_URL,
    hours: "10時〜20時",
    off: "毎週水曜日と所定の日",
    online: "来店不要。入会から活動中まで LINE や Zoom で対応。相談は平日夜や土日の日中も可能",
  },
  {
    name: "パートナーエージェント名古屋店",
    href: PA_NAGOYA_URL,
    hours: "平日11時〜20時、土日祝10時〜19時",
    off: "火曜日",
    online: "近くに店舗がない方もオンラインで活動できるコースがある",
  },
  {
    name: "オーネット名古屋店",
    href: ONET_NAGOYA_URL,
    hours: "10時〜20時",
    off: "火曜日・金曜日",
    online: "来店が難しい場合はオンラインに対応",
  },
  {
    name: "ムスベル名古屋店",
    href: MUSBELL_NAGOYA_URL,
    hours: "10時〜19時（年末年始を除く）",
    off: "第2・第4水曜日",
    online: "会員同士が会う活動以外は、スマートフォンやPCで進められる",
  },
];

export const metadata: Metadata = {
  title: "工場勤務で出会いがない理由｜生産工程の女性は30.1%・交替制は33.9%、30代前半男性の未婚率48.5%",
  description:
    "工場で働く人に出会いが少ない理由を公的統計で確認しました。生産工程従事者の女性は30.1%、交替制勤務は33.9%、30〜34歳男性の未婚率は48.5%です。職種別の男女比、年収の目安、出会い方の選択肢と結婚相談所4社の営業時間を整理しています。",
  alternates: { canonical: "/knowledge/koujou/" },
};

const faqs = [
  {
    q: "工場勤務で出会いがないのは自分だけですか？",
    a: "同じ状況の方は少なくないと考えられます。第17回出生動向基本調査（2025年）では、職業を問わず、18〜34歳の未婚男性の74.0%、未婚女性の65.4%に交際相手がいませんでした。25〜34歳の未婚者が独身でいる理由で最も多いのも、男女とも「適当な相手にまだめぐり会わないから」（男性39.2%・女性39.9%）です。工場勤務の方だけを集計した値は確認できませんでした。",
  },
  {
    q: "工場で働く人の未婚率は高いのですか？",
    a: "令和2年国勢調査から当サイトが計算した生産工程従事者の未婚率は、30〜34歳の男性が48.5%で、就業者全体の45.7%を2.8ポイント上回ります。女性は42.3%で、就業者全体の41.8%とほぼ同じです。30代前半の男性の約半数は結婚の経験があり、工場勤務だから結婚できないとはいえません。",
  },
  {
    q: "工場はどこも男性が多い職場なのですか？",
    a: "職種によって異なります。令和2年国勢調査では、女性の割合は機械整備・修理が3.1%、金属製品の製造・加工が9.6%である一方、製品検査は57.7%、食料品の製造は61.2%、紡織・衣服・繊維製品の製造は67.7%です。",
  },
  {
    q: "交替制や夜勤があっても結婚相談所で活動できますか？",
    a: "交替制勤務を理由に入会できないという記載は、確認した4社の公式ページにはありませんでした。営業時間は店舗により10時〜20時などで、オンラインに対応する相談所もあります。一方、ウェルスマは土日休みの会員が多く、お見合いは基本的に土日に組まれると案内しています。平日休みの方は、平日のお見合いが組めるかを入会前にご確認ください。",
  },
  {
    q: "工場勤務の年収は婚活で不利になりますか？",
    a: "年収だけで有利・不利は判断できません。令和7年賃金構造基本統計調査から計算した30〜34歳の年収換算額は、生産工程の29職種の平均が約455万円、全145職種の平均が約507万円です。ただし、自動車組立は約540万円、食料品・飲料・たばこ製造は約399万円と、職種による差があります。勤務先の規模や夜勤の有無によっても異なります。",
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
  headline: "工場勤務で出会いがない理由｜統計で見る職種別の男女比・交替制の割合・未婚率と出会い方の選択肢",
  description: "国勢調査、労働安全衛生調査、賃金構造基本統計調査から、生産工程従事者の男女比、年齢別未婚率、交替制・深夜業務の割合、年収の目安を整理し、出会い方の選択肢と結婚相談所の営業時間を紹介しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/koujou/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "工場勤務の出会い", item: "https://mu-su-bi-ba.com/knowledge/koujou/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 min-w-[150px]";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const note = "text-xs text-[#2C2C2C]/55";
const link = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" };

export default function KnowledgeKoujou() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "工場勤務の出会い" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          工場勤務で出会いがない理由｜統計で見る職種別の男女比・交替制の割合・未婚率と出会い方の選択肢
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月23日（統計は総務省統計局・厚生労働省・国立社会保障・人口問題研究所の公表資料、相談所の営業時間などは各社の公式サイトで同日に確認。未婚率・女性の割合・年収換算額は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />出会いがないのはご自身だけではありません。職種による男女比の偏りと交替制勤務が背景にあると考えられ、職場の外で、勤務の予定に合わせられる方法を選ぶことが現実的です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>交際相手がいない未婚者は、職業を問わず18〜34歳の<strong>男性74.0%・女性65.4%</strong>です。25〜34歳が独身でいる理由も「適当な相手にまだめぐり会わないから」が最も多くなっています（2025年）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>生産工程で働く人のうち女性は<strong>30.1%</strong>です。金属製品の製造・加工では9.6%、食料品の製造では61.2%と、職種によって大きく異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>生産工程従事者の<strong>33.9%が交替制勤務</strong>、29.6%に深夜業務があり、労働者全体（22.4%・18.9%）より高い割合です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>30〜34歳の未婚率は<strong>男性48.5%・女性42.3%</strong>です。就業者全体との差は男性が2.8ポイント、女性が0.5ポイントで、30代前半の男性の約半数には結婚の経験があります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>「工場勤務」と統計の「生産工程従事者」の範囲</h2>
          <div className={body}>
            <p>
              公的統計には「工場勤務」という区分がないため、このページでは主に職業の区分である「生産工程従事者」の値を使用しています。日本標準職業分類では、生産設備の制御・監視、原料や材料の加工、機械の組立・調整・修理・検査、製版・印刷・製本などの仕事に従事する人を指します。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>含まれない人</strong>：同じ工場で働いていても、生産管理や出荷などの事務職は「生産関連事務従事者」、設計・開発の技術者は「専門的・技術的職業従事者」、構内の運搬や包装の担当者は「運搬・清掃・包装等従事者」に区分されます。</li>
              <li><strong>工場以外で働く人も含まれる</strong>：自動車整備士や塗装・看板の制作など、製造業の工場に限らない職種も含まれます。</li>
            </ul>
            <p>「製造業」と書いている箇所は勤務先の産業による区分で、事務職や技術職、営業職を含みます。設計や開発に携わる方は<Link href="/knowledge/engineer/" className={link}>エンジニアの婚活</Link>のページもご参照ください。</p>
            <p className={note}>出典：日本標準職業分類（平成21年12月統計基準設定）<a href={JSOC_H_URL} {...ext}>「大分類H 生産工程従事者」</a>・<a href={JSOC_27_URL} {...ext}>「中分類27 生産関連事務従事者」（e-Stat）</a>（2026年12月23日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>理由1：職種によって男女比が大きく偏っています</h2>
          <div className={body}>
            <p>令和2年国勢調査から、生産工程の主な職種の男女別人数と女性の割合をまとめました。就業者全体に占める女性の割合は45.3%です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職種</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>女性の割合</th></tr></thead>
                <tbody>
                  {danjo.map((r) => (
                    <tr key={r.job} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.job}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td><td className={td}>{r.r}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              機械整備・修理では女性が約32人に1人、金属製品の製造・加工では約10人に1人です。一方、製品検査や食料品、繊維製品の製造では女性のほうが多くなっています。「工場は男性ばかり」とは限らず、出会いの少なさの理由も、担当する仕事と性別によって変わります。
            </p>
            <p>
              年齢と未婚に絞ると、差はさらに広がります。30〜34歳で未婚の生産工程従事者は男性249,140人、女性70,240人で、男性が女性の約3.5倍です。就業者全体では約1.3倍です。男性の場合、同じ職種の中だけで相手を探すと人数が限られるため、職場の外にも出会いの場を持つことが選択肢になります。
            </p>
            <p className={note}>出典：<a href={CENSUS9_URL} {...ext}>総務省統計局「令和2年国勢調査 抽出詳細集計」第9-1表</a>、同 第7表 <a href={CENSUS7_MIKON} {...ext}>未婚（e-Stat）</a>（いずれも2026年12月23日確認）。全国の値で、職種名は表記を短くしています。割合と倍率は当サイトの計算です。勤務先ごとの男女比を示すものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>理由2：約3人に1人が交替制勤務です</h2>
          <div className={body}>
            <p>厚生労働省の令和7年労働安全衛生調査（個人調査）には、働く人自身が回答した勤務形態と深夜業務の有無の集計があります。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>交替制である</th><th className={th}>深夜業務がある</th></tr></thead>
                <tbody>
                  {kotai.map((r) => (
                    <tr key={r.g} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.g}</td><td className={td}>{r.k}</td><td className={td}>{r.s}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              生産工程従事者は、交替制・深夜業務とも労働者全体より約11ポイント高い割合です。交替制では休日や退勤時刻が週によって変わることがあるため、土日や平日夜に開かれる集まりに続けて参加しにくいことが考えられます。ただし、65.6%は交替制ではないと回答しており、業種による差も大きいため、工場勤務に共通する事情とはいえません。
            </p>
            <p>
              会社側の制度にも違いがあります。令和7年就労条件総合調査では、交替制勤務など特殊な勤務に対する「特殊勤務手当など」を支給した製造業の企業は21.8%で、従業員1,000人以上の企業に限ると70.8%でした（諸手当を支給した企業に占める割合）。
            </p>
            <p className={note}>出典：厚生労働省「令和7年労働安全衛生調査（実態調査）」個人調査 <a href={ANZEN5_URL} {...ext}>第00-05表</a>・<a href={ANZEN6_URL} {...ext}>第00-06表（e-Stat）</a>、同「令和7年就労条件総合調査」<a href={SHURO26_URL} {...ext}>第26表（e-Stat）</a>・<a href={SHURO_PDF} {...ext}>結果の概況</a>（いずれも2026年12月23日確認）。労働安全衛生調査は標本調査のため、細かい業種の値には誤差が含まれます。交替の組み方や休日の曜日は、この表では分かりません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>生産工程従事者の年齢別未婚率</h2>
          <div className={body}>
            <p>令和2年国勢調査の職業別・配偶関係別の表から、「未婚 ÷（総数 − 配偶関係不詳）」で未婚率を計算し、就業者全体と比較しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} whitespace-nowrap`}>年齢</th><th className={th}>生産工程・男性</th><th className={th}>就業者全体・男性</th><th className={th}>生産工程・女性</th><th className={th}>就業者全体・女性</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={`${td} whitespace-nowrap`}>{r.age}</td><td className={td}>{r.hm}</td><td className={td}>{r.am}</td><td className={td}>{r.hf}</td><td className={td}>{r.af}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性は20代後半では就業者全体を下回り、30代前半から上回ります。差は30代前半の2.8ポイントから、30代後半以降は4〜5ポイントに広がります。女性はすべての年齢で就業者全体との差が1.5ポイント以内です。
            </p>
            <p>
              雇用形態の影響を確認するため、正規の職員・従業員に限って計算しても、男性の30〜34歳は45.7%（就業者全体の正規は41.5%）、35〜39歳は33.1%（同28.1%）で、差は残りました。未婚者には結婚を希望していない方も含まれ、未婚率が高い理由は、この表からは分かりません。非正規を含む雇用形態別の状況は<Link href="/knowledge/freeter/" className={link}>フリーターの婚活</Link>のページで紹介しています。
            </p>
            <p className={note}>出典：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表 <a href={CENSUS7_TOTAL} {...ext}>総数</a>・<a href={CENSUS7_FUSHO} {...ext}>配偶関係不詳</a>・<a href={CENSUS7_MIKON} {...ext}>未婚（e-Stat）</a>（2026年12月23日確認）。2020年10月1日現在の全国の値で、未婚率は当サイトの計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>年収の目安：同じ生産工程でも職種で差があります</h2>
          <div className={body}>
            <p>令和7年賃金構造基本統計調査から、年収に換算した金額を計算しました（男女計、企業規模10人以上、一般労働者）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職種</th><th className={th}>全年齢</th><th className={th}>25〜29歳</th><th className={th}>30〜34歳</th><th className={th}>35〜39歳</th></tr></thead>
                <tbody>
                  {nenshu.map((r) => (
                    <tr key={r.job} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.job}</td><td className={td}>{r.all}</td><td className={td}>{r.a25}</td><td className={td}>{r.a30}</td><td className={td}>{r.a35}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              生産工程29職種の平均を男女別に計算すると、男性が515万円、女性が333万円です。金額には残業代や深夜の割増賃金が含まれます。月の超過労働時間は生産工程29職種の平均が約15時間、全職種の平均が約11時間のため、日勤への変更や残業の減少で年収が変わる可能性があります。プロフィールに年収を記載するときは、源泉徴収票の金額を基準にし、夜勤手当の割合も把握しておくと説明しやすくなります。
            </p>
            <p>年収別の未婚男性の割合は<Link href="/knowledge/income-male-400/" className={link}>年収400万円の男性と結婚</Link>のページで紹介しています。</p>
            <p className={note}>出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 <a href={CHINGIN1_URL} {...ext}>第1表</a>・<a href={CHINGIN5_URL} {...ext}>第5表（e-Stat）</a>（2026年12月23日確認）。年収換算額は「きまって支給する現金給与額 × 12 ＋ 年間賞与その他特別給与額」による当サイトの計算で、1万円未満を四捨五入しています。29職種と145職種の平均は、労働者数で加重平均した値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>出会い方の選択肢：職場での出会いは減り、ネットが友人の紹介と並びました</h2>
          <div className={body}>
            <p>
              第17回出生動向基本調査（2025年）によると、過去5年間に結婚した初婚どうしの夫婦が知り合ったきっかけは、「職場や仕事で」が20.9%、「友人・兄弟姉妹を通じて」と「ネット（インターネット）で」がともに20.2%、「学校で」が14.0%、「結婚相談所で（オンラインを含む）」が7.7%です。「職場や仕事で」は2015年の28.2%から低下しました。職業を問わない集計ですが、結婚した夫婦の約8割は職場以外で知り合っています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>方法</th><th className={th}>交替制勤務との相性（当サイトの整理）</th><th className={th}>始める前の確認点</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={tdName}>友人・同僚の紹介</td><td className={td}>日時を個別に決められる</td><td className={td}>勤務の予定と休日を先に伝えておく</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={tdName}>マッチングアプリなどのネット</td><td className={td}>時間帯を問わず連絡できるが、返信の時間がずれやすい</td><td className={td}>独身であることの確認方法、本人確認の有無</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={tdName}>婚活パーティー・自治体のイベント</td><td className={td}>開催日が決まっているため、勤務表が出てから探す</td><td className={td}>平日開催の有無、キャンセルの期限と費用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={tdName}>結婚相談所</td><td className={td}>面談はオンラインや平日を選べる所がある。お見合いは土日に集まりやすい</td><td className={td}>面談の時間帯、平日のお見合いの可否、総額</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：国立社会保障・人口問題研究所<a href={IPSS_URL} {...ext}>「第17回出生動向基本調査」</a> 図表1-10（<a href={`${IPSS_CSV}1-10.csv`} {...ext}>独身でいる理由のCSV</a>）、図表2-2（<a href={`${IPSS_CSV}2-2.csv`} {...ext}>交際相手をもたない割合のCSV</a>）、図表5-3（<a href={`${IPSS_CSV}5-3.csv`} {...ext}>知り合ったきっかけのCSV</a>）（いずれも2026年12月23日確認）。図表5-3の集計対象は2025年が570組です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所4社の営業時間とオンライン対応</h2>
          <div className={body}>
            <p>交替制や平日休みの方が面談の時間を取れるかを確認するため、公式サイトの記載を調べました。店舗型の3社は、名古屋店で条件をそろえています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>営業時間</th><th className={th}>定休日</th><th className={th}>オンライン対応</th></tr></thead>
                <tbody>
                  {services.map((s) => (
                    <tr key={s.name} className="border-t border-[#E5DCCF] align-top"><td className={tdName}><a href={s.href} {...ext}>{s.name}</a></td><td className={td}>{s.hours}</td><td className={td}>{s.off}</td><td className={td}>{s.online}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              4社とも平日に営業している日がありますが、定休日は主に平日です。平日休みの方は、ご自身の休日と定休日が重ならないかをご確認ください。また、ウェルスマは公式FAQで、土日休みの会員が多く、お見合いは基本的に土日に組まれると案内しています。面談を平日に行えても、お見合いやデートの日程は相手の休日に合わせる場面があるため、月に何日の土日休みを活動にあてられるかを先に数えておくことをおすすめします。
            </p>
            <p>
              オンラインで活動できる相談所の費用は<Link href="/compare/online/" className={link}>オンライン結婚相談所の比較</Link>、急な勤務変更でお見合いを取りやめる場合の費用は<Link href="/knowledge/omiai-cancel/" className={link}>お見合いのキャンセル料</Link>のページでご確認いただけます。
            </p>
            <p className={note}>出典：<a href={WEALSMA_FAQ_URL} {...ext}>ウェルスマ「よくあるご質問」</a>、パートナーエージェント<a href={PA_NAGOYA_URL} {...ext}>「名古屋店」</a>・<a href={PA_FAQ_URL} {...ext}>「よくある質問」</a>、<a href={ONET_NAGOYA_URL} {...ext}>オーネット「名古屋店」</a>、<a href={MUSBELL_NAGOYA_URL} {...ext}>ムスベル「名古屋店」</a>（いずれも2026年12月23日確認）。営業時間は店舗によって異なる場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>民間の結婚相談所の費用</h2>
          <div className={body}>
            <p>
              当サイトが公式サイトで料金を確認した24社のうち、入会時の費用・月会費・成婚料の3項目を公表している22社では、1年総額は125,400円〜807,400円、中央値は399,200円です（入会時の支払い ＋ 月会費12か月分 ＋ 成婚料、税込）。最も低い125,400円のスマリッジは、2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。同社を除くと、最も低いのはセブン結婚相談所の177,400円です。
            </p>
            <p>各社の内訳は<Link href="/knowledge/cost/" className={link}>結婚相談所の料金</Link>のページに掲載しています。繁忙期に活動できない月がある場合は、休会の制度と休会中の月額も含めて比較してください。</p>
            <p className={note}>出典：各社公式サイトの料金表をもとにした当サイトの集計（2026年12月23日時点の掲載値。各社の確認日と内訳は<Link href="/knowledge/cost/" className="underline">料金のページ</Link>に記載）。複数のコースがある場合は下限の金額で計算しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>工場勤務の方が婚活を始める前に整理しておきたいこと</h2>
          <div className={body}>
            <p>ここまでの統計と公式情報をふまえた、当サイトからのご提案です。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>勤務の周期を説明できるようにする</strong>：「2週間ごとに日勤と夜勤が替わる」など、交替の周期と連休の入り方を書き出しておくと、相手や担当者と日程を調整しやすくなります。</li>
              <li><strong>会社名より仕事の内容を書く</strong>：製品の種類、担当工程、取得した資格などをまとめると、業界の外の方にも仕事が伝わりやすくなります。</li>
              <li><strong>連絡できる時間帯を最初に伝える</strong>：夜勤の週は返信が遅くなることを先に伝えておくと、行き違いを防ぎやすくなります。</li>
              <li><strong>結婚後の働き方を考えておく</strong>：夜勤を続けるか、日勤に移る制度があるか、転勤や配置転換の可能性があるかは、相手が生活を想像するうえで大切な情報です。転勤がある方は<Link href="/knowledge/tenkin/" className={link}>転勤と婚活</Link>のページもご参照ください。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li>工場で働く人に限って、交際相手の有無や「出会いがない」と感じる割合を集計した公的統計は確認できませんでした。男女比や交替制勤務が出会いの少なさに影響しているという説明は、統計の値から当サイトが推測したものです。</li>
              <li>生産工程従事者のうち、夜勤の回数や休日の曜日ごとの割合は確認できませんでした。</li>
              <li>ツヴァイとエン婚活エージェントは、確認時点で公式サイトの該当ページを閲覧できなかったため、営業時間の比較に含めていません。</li>
              <li>工場勤務の方を対象とした割引や専用プランは、比較した4社の確認したページには記載がありませんでした。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/engineer/" className={pill}>エンジニアの婚活</Link>
            <Link href="/knowledge/kangoshi/" className={pill}>看護師の出会い</Link>
            <Link href="/knowledge/keisatsu/" className={pill}>警察官の婚活と交替制勤務</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/gakureki/" className={pill}>学歴別の未婚率</Link>
            <Link href="/knowledge/truck-driver/" className={pill}>トラック運転手の結婚と統計</Link>
            <Link href="/knowledge/deai-nenrei/" className={pill}>結婚相手と出会う年齢</Link>
            <Link href="/compare/online/" className={pill}>オンライン対応の比較</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
          </div>
        </section>

        <section className="mb-12">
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

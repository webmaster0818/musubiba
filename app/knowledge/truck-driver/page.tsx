import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記・計算（2026-12-23 確認）。e-Stat の表は file-download?statInfId=<ID>&fileKind=0（※は fileKind=4）で取得。
// ・未婚率：令和2年国勢調査 抽出詳細集計 第7表（000032266803 総数・000032266805 配偶関係不詳・000032266818 未婚）。
//   職業「61_自動車運転従事者」と「0_総数」、従業上の地位「0_総数」列（正規は「11_（雇用者）正規の職員・従業員」列）、全国。
//   未婚 ÷（総数−不詳）。例）男30〜34歳 61：21,270÷(49,670−30)=42.8%、就業者全体 1,148,040÷(2,526,140−16,070)=45.7%。
//   就業者全体の男30〜34歳 45.7%・25〜29歳 71.9% は兄弟ページ（koujou・koukaishi）と一致。
//   第7表・第9-1表とも職業は「61a_自動車運転従事者」が最も細かく、トラック（貨物自動車運転者）だけの値は算出できない（バス・タクシー等を含む）。
// ・死別・離別の割合：同 第7表 死別・離別（000032266819）÷（総数−不詳）。例）男45〜49歳 61：21,010÷(195,680−760)=10.8%、全体 220,030÷(3,917,200−13,830)=5.6%。
// ・人数・女性の割合・平均年齢・年齢構成：同 第9-1表（000032266820）。61 総数1,445,820人・女58,020人（4.0%）、平均年齢53.9歳（就業者全体48.0歳）、
//   40歳未満 201,400人（13.9%、全体31.9%）、60歳以上 498,540人（34.5%、全体23.6%）。
// ・賃金・労働時間：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 第1表（000040421116※）・第5表（000040421120※）、企業規模計（10人以上）。
//   年収換算＝きまって支給する現金給与額×12＋年間賞与その他特別給与額。年間の実労働時間＝（所定内実労働時間数＋超過実労働時間数）×12。
//   全職種＝同じ表の145職種の労働者数による加重平均（545.5万円、兄弟ページ koujou と一致）。
//   自動車運転の7職種のうち貨物3職種（営業用大型・営業用（大型車を除く）・自家用）の労働者数の割合 984,060÷1,305,670=75.4%。
// ・深夜業務・交替制：厚生労働省「令和7年労働安全衛生調査（実態調査）」個人調査 第00-05表（000040464243）・第00-06表（000040464244）。
// ・改善基準告示：厚生労働省「自動車運転者の長時間労働改善に向けたポータルサイト」トラック運転者の改善基準告示（https://driver-roudou-jikan.mhlw.go.jp/truck/notice）。
// ・結婚相談所の案内：IBJ「お見合いの仕組みと流れ」「よくある質問」、ウェルスマ「よくあるご質問」、日本仲人連盟「NNR お見合い・交際～ご成婚までの手引き」（男性会員向けPDF）。
// ・22社の1年総額：data/fees.ts（入会時の支払い＋月会費×12＋成婚料）。3項目を公表する22社で 125,400〜807,400円・中央値399,200円。
// 作業ファイル：/tmp/kw1223e-mu/truck-driver/（census7.csv・census7_rikon.csv・census9.csv・wage.csv・table_values.csv・calc.out・verify.md）

const CENSUS7_TOTAL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266803";
const CENSUS7_FUSHO = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266805";
const CENSUS7_MIKON = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266818";
const CENSUS7_RIBETSU = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266819";
const CENSUS9_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266820";
const CHINGIN1_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116";
const CHINGIN5_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120";
const ANZEN5_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464243";
const ANZEN6_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464244";
const KAIZEN_URL = "https://driver-roudou-jikan.mhlw.go.jp/truck/notice";
const IBJ_OMIAI_URL = "https://www.ibjapan.com/success/omiai/";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const WEALSMA_FAQ_URL = "https://www.wealsma.com/faq/";
const NNR_GUIDE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";

const mikon = [
  { age: "25〜29歳", d: "60.7%", a: "71.9%", ds: "59.2%", as: "69.2%" },
  { age: "30〜34歳", d: "42.8%", a: "45.7%", ds: "41.6%", as: "41.5%" },
  { age: "35〜39歳", d: "33.3%", a: "32.2%", ds: "30.9%", as: "28.1%" },
  { age: "40〜44歳", d: "28.7%", a: "26.6%", ds: "27.2%", as: "23.2%" },
  { age: "45〜49歳", d: "27.0%", a: "24.0%", ds: "25.4%", as: "21.1%" },
  { age: "50〜54歳", d: "23.4%", a: "20.6%", ds: "22.3%", as: "18.2%" },
];

const ribetsu = [
  { age: "30〜34歳", d: "4.6%", a: "2.0%" },
  { age: "35〜39歳", d: "6.4%", a: "3.2%" },
  { age: "40〜44歳", d: "8.0%", a: "4.2%" },
  { age: "45〜49歳", d: "10.8%", a: "5.6%" },
  { age: "50〜54歳", d: "13.4%", a: "7.1%" },
  { age: "55〜59歳", d: "15.2%", a: "8.1%" },
];

const nenshu = [
  { job: "営業用大型貨物自動車運転者", all: "507万円", a30: "512万円", a35: "524万円", a40: "527万円", h: "2,496時間" },
  { job: "営業用貨物自動車運転者（大型車を除く）", all: "449万円", a30: "462万円", a35: "482万円", a40: "481万円", h: "2,388時間" },
  { job: "全145職種の平均", all: "546万円", a30: "507万円", a35: "557万円", a40: "595万円", h: "2,071時間" },
];

const kaizen = [
  { item: "1年の拘束時間", before: "3,516時間以内", after: "原則3,300時間以内（労使協定により3,400時間以内）" },
  { item: "1か月の拘束時間", before: "293時間以内（労使協定により年6か月まで320時間）", after: "原則284時間以内（労使協定により年6か月まで310時間。284時間超は連続3か月まで）" },
  { item: "1日の拘束時間", before: "—", after: "13時間以内、延長する場合も最大15時間（長距離の一部は週2回まで16時間）" },
  { item: "勤務と勤務の間の休息期間", before: "継続8時間以上", after: "継続11時間以上を基本とし、9時間を下回らない（長距離の一部は週2回まで8時間）" },
];

const sodan = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    href: IBJ_OMIAI_URL,
    point: "お見合いは双方のカウンセラーが日程を調整し、時間は1時間程度が目安。一度成立したお見合いは原則としてキャンセルできず、成立後のキャンセルには所定の費用が発生する",
  },
  {
    name: "IBJ よくある質問",
    href: IBJ_FAQ_URL,
    point: "スマートフォンのアプリから、いつでもどこでも相手を検索できる。店舗が近くにない場合はオンライン完結の相談所もある",
  },
  {
    name: "ウェルスマ",
    href: WEALSMA_FAQ_URL,
    point: "土日休みの会員が多く、お見合いは基本的に土日に組まれる。カウンセラーへの相談は平日夜や土日の日中も対応。休会は3か月×2回まで（休会中はシステム利用料2,200円/月）",
  },
  {
    name: "日本仲人連盟",
    href: NNR_GUIDE_URL,
    point: "お見合いの実施方法を「対面」「オンライン」「両方可」からプロフィールに表記でき、申し込みごとにも選べる",
  },
];

export const metadata: Metadata = {
  title: "トラック運転手は結婚できない？運転職の30代前半男性の未婚率42.8%と年収・拘束時間を統計で比較",
  description:
    "トラック運転手は結婚できないのかを公的統計で確認しました。自動車運転従事者の30〜34歳男性の未婚率は42.8%で就業者全体の45.7%を下回り、40代以降は2〜3ポイント上回ります。年収、年間の労働時間、2024年4月の拘束時間の上限も整理しています。",
  alternates: { canonical: "/knowledge/truck-driver/" },
};

const faqs = [
  {
    q: "トラック運転手は結婚できないのですか？",
    a: "統計からはそのようにはいえません。令和2年国勢調査から当サイトが計算したところ、トラック・バス・タクシーなどの自動車運転従事者のうち、30〜34歳の男性の未婚率は42.8%で、就業者全体の45.7%を下回っていました。35歳以上では就業者全体を1〜3ポイント上回りますが、40〜44歳でも約7割の方に結婚の経験があります。",
  },
  {
    q: "トラック運転手の年収は婚活で不利になりますか？",
    a: "年収だけで有利・不利は判断できません。令和7年賃金構造基本統計調査から計算した30〜34歳の年収換算額は、営業用大型貨物自動車運転者が約512万円で全145職種の平均（約507万円）とほぼ同じ水準、大型車を除く営業用貨物自動車運転者は約462万円です。ただし、年間の実労働時間は大型が2,496時間で、全職種の平均より約420時間長くなっています。",
  },
  {
    q: "夜間の運行や不規則な勤務でも結婚相談所で活動できますか？",
    a: "確認した公式ページには、勤務形態を理由に入会できないという記載はありませんでした。相手の検索はアプリでいつでもでき、オンラインでお見合いができる相談所もあります。一方、IBJでは一度成立したお見合いは原則としてキャンセルできず、ウェルスマはお見合いが基本的に土日に組まれると案内しています。運行の予定が確定してから日程を入れるなど、入会前に担当者と進め方をご相談ください。",
  },
  {
    q: "2024年4月から何が変わったのですか？",
    a: "厚生労働省の改善基準告示が見直され、トラック運転者の1年の拘束時間は原則3,516時間以内から3,300時間以内に、勤務と勤務の間の休息期間は継続8時間以上から「継続11時間以上を基本とし、9時間を下回らない」に変わりました。時間外労働の上限も、臨時的な特別の事情がある場合で年960時間となりました。",
  },
  {
    q: "離婚を経験した運転手の方も結婚相談所を利用できますか？",
    a: "再婚を希望する方の入会を受け付けている相談所は多くあります。国勢調査では、自動車運転従事者の男性のうち死別・離別の方の割合は45〜49歳で10.8%と、就業者全体（5.6%）の約2倍でした。再婚の手続きや統計は再婚のページでご確認いただけます。",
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
  headline: "トラック運転手は結婚できない？年齢別の未婚率・年収・拘束時間を統計で比較し、結婚相談所での活動方法を整理",
  description: "国勢調査、賃金構造基本統計調査、労働安全衛生調査、改善基準告示をもとに、自動車運転従事者の年齢別未婚率、死別・離別の割合、トラック運転者の年収と労働時間、深夜業務の割合を整理し、結婚相談所での活動との関係を解説しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/truck-driver/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "トラック運転手の結婚", item: "https://mu-su-bi-ba.com/knowledge/truck-driver/" },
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

export default function KnowledgeTruckDriver() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "トラック運転手の結婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          トラック運転手は結婚できない？年齢別の未婚率・年収・拘束時間を統計で比較し、結婚相談所での活動方法を整理
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月23日（統計は総務省統計局・厚生労働省の公表資料、拘束時間の基準は厚生労働省のポータルサイト、結婚相談所の案内は各公式サイトで同日に確認。未婚率・割合・年収換算額は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />統計上、運転の仕事だから結婚できないとはいえません。30代前半の未婚率は就業者全体より低く、差が出るのは40代以降で2〜3ポイント程度です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>自動車運転従事者の30〜34歳男性の未婚率は<strong>42.8%</strong>で、就業者全体の45.7%を下回ります。40〜44歳は28.7%（全体26.6%）です（2020年）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>運転職は女性が<strong>4.0%</strong>、40歳未満が13.9%（就業者全体31.9%）で、職場で同世代の異性と知り合う機会は限られると考えられます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>30〜34歳の年収換算額は、営業用大型貨物自動車運転者が<strong>約512万円</strong>で全職種の平均（約507万円）と同水準です。一方、年間の実労働時間は2,496時間で全職種より約420時間長くなっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2024年4月から、1年の拘束時間は<strong>原則3,300時間</strong>、勤務間の休息期間は継続11時間を基本（9時間を下限）とする基準が適用されています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>「トラック運転手」と統計の区分の範囲</h2>
          <div className={body}>
            <p>
              国勢調査の職業別・配偶関係別の表は、職業を「自動車運転従事者」までしか分けていません。このため、未婚率や年齢構成の値には、トラックのほかバス・タクシー・ハイヤーなどの運転者も含まれます。
            </p>
            <p>
              賃金構造基本統計調査で自動車運転の7職種（雇用されている一般労働者）を見ると、営業用大型・営業用（大型車を除く）・自家用の貨物自動車運転者が労働者数の<strong>75.4%</strong>を占めています。国勢調査の「自動車運転従事者」も、約4分の3はトラックの運転者と推計できますが、自営業の方を含めた内訳は確認できませんでした。年収と労働時間は、トラックの職種に絞った値を掲載しています。
            </p>
            <p className={note}>出典：総務省統計局「令和2年国勢調査 抽出詳細集計」<a href={CENSUS9_URL} {...ext}>第9-1表（e-Stat）</a>、厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 <a href={CHINGIN1_URL} {...ext}>第1表（e-Stat）</a>（いずれも2026年12月23日確認）。75.4%は貨物3職種の労働者数984,060人 ÷ 自動車運転7職種の1,305,670人による当サイトの計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>自動車運転従事者の年齢別未婚率（男性）</h2>
          <div className={body}>
            <p>令和2年国勢調査の職業別・配偶関係別の表から、「未婚 ÷（総数 − 配偶関係不詳）」で男性の未婚率を計算し、就業者全体と比較しました。雇用形態の違いを除くため、正規の職員・従業員に限った値も並べています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} whitespace-nowrap`}>年齢</th><th className={th}>自動車運転従事者</th><th className={th}>就業者全体</th><th className={th}>運転従事者（正規）</th><th className={th}>就業者全体（正規）</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={`${td} whitespace-nowrap`}>{r.age}</td><td className={td}>{r.d}</td><td className={td}>{r.a}</td><td className={td}>{r.ds}</td><td className={td}>{r.as}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20代後半では就業者全体より11.2ポイント低く、30代前半でも2.9ポイント低くなっています。35〜39歳で就業者全体を1.1ポイント上回り、40代・50代前半の差は2〜3ポイントです。正規の職員・従業員に限ると、30代前半はほぼ同じ（41.6%と41.5%）で、35歳以上では2.8〜4.3ポイント上回ります。
            </p>
            <p>
              40〜44歳の自動車運転従事者の男性のうち、約7割は結婚の経験があります。年齢が上がるほど差が開く理由は、この表からは分かりません。また、未婚者には結婚を希望していない方も含まれます。女性の自動車運転従事者は人数が少ないため（30〜34歳で3,060人）、年齢別の比較は掲載していません。
            </p>
            <p className={note}>出典：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表 <a href={CENSUS7_TOTAL} {...ext}>総数</a>・<a href={CENSUS7_FUSHO} {...ext}>配偶関係不詳</a>・<a href={CENSUS7_MIKON} {...ext}>未婚（e-Stat）</a>（2026年12月23日確認）。2020年10月1日現在の全国の値で、未婚率は当サイトの計算です。抽出集計のため標本誤差を含みます。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>死別・離別の方の割合は就業者全体の約2倍です</h2>
          <div className={body}>
            <p>同じ表から、配偶関係が「死別・離別」の方の割合を計算しました（男性）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} whitespace-nowrap`}>年齢</th><th className={th}>自動車運転従事者</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {ribetsu.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={`${td} whitespace-nowrap`}>{r.age}</td><td className={td}>{r.d}</td><td className={td}>{r.a}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              どの年齢でも、自動車運転従事者の割合は就業者全体のおよそ2倍です。この表では、離婚の時期や、離婚後に運転の仕事に就いたのかどうかは分かりません。ただ、運転の仕事をする方の中には、再婚を考えている方が一定数いると考えられます。再婚の統計と手続きは<Link href="/knowledge/saikon/" className={link}>離婚後の再婚</Link>、婚活の進め方は<Link href="/knowledge/batsuichi/" className={link}>バツイチの婚活</Link>のページでご確認いただけます。
            </p>
            <p className={note}>出典：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表 <a href={CENSUS7_RIBETSU} {...ext}>死別・離別</a>・<a href={CENSUS7_TOTAL} {...ext}>総数</a>・<a href={CENSUS7_FUSHO} {...ext}>配偶関係不詳（e-Stat）</a>（2026年12月23日確認）。割合は「死別・離別 ÷（総数 − 不詳）」による当サイトの計算で、死別と離別を合わせた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>職場の年齢構成と男女比</h2>
          <div className={body}>
            <p>
              令和2年国勢調査の自動車運転従事者は1,445,820人で、女性は58,020人（<strong>4.0%</strong>）です。就業者全体の女性の割合45.3%と比べると、職場で異性と知り合う機会はかなり少ないと考えられます。
            </p>
            <p>
              年齢構成にも特徴があります。平均年齢は53.9歳（就業者全体48.0歳）で、40歳未満は13.9%（同31.9%）、60歳以上は34.5%（同23.6%）です。20代・30代の方にとっては、同世代の同僚が少ない職場が多いことになります。さらに、トラックの運転は1人で車両に乗る時間が長く、職場の同僚と顔を合わせる時間自体が短いことも考えられます（運転中の時間の割合を示す統計は確認できませんでした）。
            </p>
            <p className={note}>出典：総務省統計局「令和2年国勢調査 抽出詳細集計」<a href={CENSUS9_URL} {...ext}>第9-1表（e-Stat）</a>（2026年12月23日確認）。割合は当サイトの計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>年収と労働時間：30代の大型は全職種の平均と同水準です</h2>
          <div className={body}>
            <p>令和7年賃金構造基本統計調査から、年収に換算した金額を計算しました（男女計、企業規模10人以上、一般労働者）。年間の実労働時間は全年齢の値です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職種</th><th className={th}>全年齢</th><th className={th}>30〜34歳</th><th className={th}>35〜39歳</th><th className={th}>40〜44歳</th><th className={th}>年間の実労働時間</th></tr></thead>
                <tbody>
                  {nenshu.map((r) => (
                    <tr key={r.job} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.job}</td><td className={td}>{r.all}</td><td className={td}>{r.a30}</td><td className={td}>{r.a35}</td><td className={td}>{r.a40}</td><td className={td}>{r.h}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              全年齢の平均で比べると、大型は全職種より約38万円低くなります。ただし、トラックの運転者は平均年齢が高く、全職種は年齢とともに賃金が上がる職種を多く含むため、年齢をそろえると差の見え方が変わります。30〜34歳では大型が全職種の平均を約5万円上回り、40〜44歳では全職種が約68万円上回ります。大型を除く営業用貨物自動車運転者は、どの年齢でも全職種の平均を下回っています。
            </p>
            <p>
              一方、月の実労働時間は大型が208時間（所定内175時間・超過33時間）、全職種の平均が約173時間です。年収換算額を年間の実労働時間で割った1時間あたりの目安は、大型が約2,030円、大型を除く営業用が約1,880円、全職種が約2,630円です。婚活のプロフィールでは年収とあわせて、休日の取り方や帰宅時間の目安を伝えると、相手が生活を想像しやすくなります。
            </p>
            <p>年収別の未婚男性の割合は<Link href="/knowledge/income-male-400/" className={link}>年収400万円の男性と結婚</Link>、<Link href="/knowledge/income-male-600/" className={link}>年収600万円の男性と結婚</Link>のページで紹介しています。</p>
            <p className={note}>出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 <a href={CHINGIN1_URL} {...ext}>第1表</a>・<a href={CHINGIN5_URL} {...ext}>第5表（e-Stat）</a>（2026年12月23日確認）。年収換算額は「きまって支給する現金給与額 × 12 ＋ 年間賞与その他特別給与額」、年間の実労働時間は「（所定内実労働時間数 ＋ 超過実労働時間数）× 12」による当サイトの計算で、1万円未満・10円未満を四捨五入しています。全145職種の平均は労働者数で加重平均した値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>勤務の特徴：交替制は少なく、深夜の業務が多い働き方です</h2>
          <div className={body}>
            <p>厚生労働省の令和7年労働安全衛生調査（個人調査）では、働く人自身が勤務形態と深夜業務の有無を回答しています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>交替制である</th><th className={th}>深夜業務がある</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>輸送・機械運転従事者（職種）</td><td className={td}>23.0%</td><td className={td}>47.3%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>道路貨物運送業（産業。事務職などを含む）</td><td className={td}>8.2%</td><td className={td}>25.0%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>道路旅客運送業（バス・タクシーなど）</td><td className={td}>55.4%</td><td className={td}>61.8%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>労働者全体</td><td className={td}>22.4%</td><td className={td}>18.9%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              道路貨物運送業で交替制と回答した人は8.2%で、労働者全体より低い割合です。一方、輸送・機械運転従事者の47.3%に深夜業務があり、労働者全体の約2.5倍です。トラックの仕事は、決まった周期で日勤と夜勤が替わるというより、運行ごとに出発・帰着の時刻が変わる働き方が多いと考えられます。この表には運行の時刻や休日の曜日は含まれていないため、実際の予定は勤務先によって異なります。
            </p>
            <p className={note}>出典：厚生労働省「令和7年労働安全衛生調査（実態調査）」個人調査 <a href={ANZEN5_URL} {...ext}>第00-05表</a>・<a href={ANZEN6_URL} {...ext}>第00-06表（e-Stat）</a>（2026年12月23日確認）。標本調査のため、細かい区分の値には誤差が含まれます。職種の区分は「輸送・機械運転従事者」までで、トラックの運転者だけの値は公表されていません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>2024年4月から適用されている拘束時間の上限</h2>
          <div className={body}>
            <p>
              トラック運転者の拘束時間（労働時間と休憩時間の合計）と休息期間（勤務の終了から次の始業までの時間）には、厚生労働大臣告示「自動車運転者の労働時間等の改善のための基準」（改善基準告示）があります。令和4年12月に見直され、令和6年（2024年）4月1日から適用されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>2024年3月31日まで</th><th className={th}>2024年4月1日以降</th></tr></thead>
                <tbody>
                  {kaizen.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top"><td className={tdName}>{r.item}</td><td className={td}>{r.before}</td><td className={td}>{r.after}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              時間外労働の上限も、2024年4月から原則月45時間・年360時間、臨時的な特別の事情がある場合でも年960時間となりました。なお、この基準は上限などを定めたもので、実際の勤務時間は勤務先や運行の内容によって異なります。
            </p>
            <p className={note}>出典：厚生労働省<a href={KAIZEN_URL} {...ext}>「トラック運転者の改善基準告示」（自動車運転者の長時間労働改善に向けたポータルサイト）</a>（2026年12月23日確認）。「長距離の一部」は、1週間の運行がすべて走行距離450km以上の貨物運送で、休息期間が住所地以外の場所である場合を指します。表の「—」は、同ページの見直し前後の比較表に記載がない項目です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所の活動と勤務の予定の関係</h2>
          <div className={body}>
            <p>運行の予定が週ごとに変わる方が結婚相談所を使う場合に関係する記載を、公式サイトで確認しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>確認先</th><th className={th}>公式サイトの記載（要約）</th></tr></thead>
                <tbody>
                  {sodan.map((s) => (
                    <tr key={s.name} className="border-t border-[#E5DCCF] align-top"><td className={tdName}><a href={s.href} {...ext}>{s.name}</a></td><td className={td}>{s.point}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              相手の検索や担当者とのやり取りは、アプリやオンラインで、休憩中や勤務の前後にも進められます（運転中の操作は避けてください）。注意が必要なのはお見合いの日程です。IBJの案内では、一度成立したお見合いは原則としてキャンセルできず、キャンセルには費用がかかります。また、相手が土日休みの場合、お見合いは土日に組まれることが多くなります。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>運行の予定が確定してから申し込む</strong>：配車表が出る時期を担当者に伝え、確定した休日だけをお見合いの候補日にすると、キャンセルを避けやすくなります。</li>
              <li><strong>オンラインのお見合いを選択肢に入れる</strong>：移動時間が不要なため、休日が短い場合や遠方の方との場合にも日程を組みやすくなります。対応の有無は相談所と相手によって異なります。</li>
              <li><strong>休会の制度を確認する</strong>：運行の都合で活動できない月がありそうな場合は、休会の制度と休会中の費用を入会前に確認しておくと安心です。</li>
            </ul>
            <p>
              急な予定の変更でお見合いを取りやめる場合の費用は<Link href="/knowledge/omiai-cancel/" className={link}>お見合いのキャンセル料</Link>、オンラインで活動できる相談所は<Link href="/compare/online/" className={link}>オンライン結婚相談所の比較</Link>のページでご確認いただけます。
            </p>
            <p className={note}>出典：<a href={IBJ_OMIAI_URL} {...ext}>IBJ「お見合いの仕組みと流れ」</a>・<a href={IBJ_FAQ_URL} {...ext}>「よくある質問」</a>、<a href={WEALSMA_FAQ_URL} {...ext}>ウェルスマ「よくあるご質問」</a>、<a href={NNR_GUIDE_URL} {...ext}>日本仲人連盟「NNR お見合い・交際～ご成婚までの手引き」（男性会員向けPDF）</a>（いずれも2026年12月23日確認）。運用は加盟する相談所ごとに異なる場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>民間の結婚相談所の費用</h2>
          <div className={body}>
            <p>
              当サイトが公式サイトで料金を確認した24社のうち、入会時の費用・月会費・成婚料の3項目を公表している22社では、1年総額は125,400円〜807,400円、中央値は399,200円です（入会時の支払い ＋ 月会費12か月分 ＋ 成婚料、税込）。最も低い125,400円のスマリッジは、2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。同社を除くと、最も低いのはセブン結婚相談所の177,400円です。
            </p>
            <p>各社の内訳は<Link href="/knowledge/cost/" className={link}>結婚相談所の料金</Link>のページに掲載しています。</p>
            <p className={note}>出典：各社公式サイトの料金表をもとにした当サイトの集計（2026年12月23日時点の掲載値。各社の確認日と内訳は<Link href="/knowledge/cost/" className="underline">料金のページ</Link>に記載）。複数のコースがある場合は下限の金額で計算しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li>トラックの運転者（貨物自動車運転者）だけに限った未婚率・死別・離別の割合は、国勢調査の公表表では確認できませんでした。このページの値はバス・タクシーなどの運転者を含みます。</li>
              <li>トラックの運転者の休日の曜日、運行の開始・終了時刻、長距離運行の割合を全国で集計した公的統計は確認できませんでした。</li>
              <li>運転の仕事をする方の交際相手の有無や、「出会いがない」と感じる割合を集計した公的統計は確認できませんでした。職場の男女比や勤務の特徴が出会いに影響しているという説明は、統計の値から当サイトが推測したものです。</li>
              <li>運転の仕事をする方を対象とした割引や専用プランは、確認した相談所の公式ページには記載がありませんでした。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/koujou/" className={pill}>工場勤務の出会い</Link>
            <Link href="/knowledge/keisatsu/" className={pill}>警察官の婚活と交替制勤務</Link>
            <Link href="/knowledge/koukaishi/" className={pill}>航海士の結婚</Link>
            <Link href="/knowledge/jieikan/" className={pill}>自衛隊員との婚活</Link>
            <Link href="/knowledge/batsuichi/" className={pill}>バツイチの婚活</Link>
            <Link href="/knowledge/omiai-enkyori/" className={pill}>遠距離のお見合い</Link>
            <Link href="/compare/online/" className={pill}>オンライン対応の比較</Link>
            <Link href="/knowledge/birumen/" className={pill}>ビルメン（ビル設備管理）の未婚率</Link>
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

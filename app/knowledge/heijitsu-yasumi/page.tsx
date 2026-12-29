import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記・計算（2026-12-24 確認）。e-Stat の表は file-download?statInfId=<ID>&fileKind=0 で取得。
// ・曜日別の「仕事」の行動者率：総務省「令和3年社会生活基本調査」調査票A 生活時間－地域 第74-9表（000032224240）、全国、列「05_仕事」。
//   例）総数 平日82.4・土曜43.4・日曜28.0、サービス職業 71.1・60.4・44.9、販売 75.2・50.8・39.6、事務 85.7・23.3・13.7（%）。
//   日曜に仕事をした人に占める販売＋サービス職業の割合＝（8,076×39.6%＋7,930×44.9%）÷（68,229×28.0%）=35.4%（千人・当サイト計算）。
//   交際・付き合いの行動者率：同表 列「18_交際・付き合い」総数 平日4.2・土曜8.7・日曜8.6。
// ・「仕事のない日」の人口：同 生活時間－全国 第15-1表（000032223965）、従業上の地位「総数」。
//   平日 総数 7,542÷68,206=11.1%、25〜34歳 男586÷5,942=9.9%・女979÷4,963=19.7%。日曜 25〜34歳 男3,798÷6,073=62.5%・女3,579÷5,085=70.4%。
//   「仕事のない日」は休みの日のほか育児休業・子の看護休暇・介護休業・介護休暇を含む（用語の解説 kaisetsua.pdf）。
//   調査は2021年10月16日〜24日のうち指定された連続2日間（結果の概要 gaiyoua.pdf）。令和8年調査は実施済みだが結果は未公表。
// ・未婚率：令和2年国勢調査 抽出詳細集計 第7表（000032266803 総数・000032266805 配偶関係不詳・000032266818 未婚）、全国。未婚 ÷（総数−不詳）。
//   正規は「（雇用者）正規の職員・従業員」列。就業者全体 男30〜34歳45.7%・女41.8%、正規の男41.5%は兄弟ページ（koujou）と一致。
// ・お見合いの日程：IBJ「お見合いの日程が決まらない原因」（p_5124）・「夜のお見合いで食事はするべき？」（p_4738）・「お見合いの仕組みと流れ」・
//   「忙しい人におすすめの結婚相談所特集」、ウェルスマのFAQと2026-09-29の記事、セブン結婚相談所のQ&A。
// ・相談所の営業時間・オンライン対応：各社公式ページ（店舗型は新宿の店舗）。ツヴァイ（403）とエン婚活エージェント（503）は閲覧できず、掲載していない。
// ・22社の1年総額：data/fees.ts（入会時の支払い＋月会費×12＋成婚料）。3項目を公表する22社で 125,400〜807,400円・中央値399,200円。
// 書き分け：工場・交替制は /knowledge/koujou/、夜勤は /knowledge/kangoshi/、運転職は /knowledge/truck-driver/、美容師の未婚率は /knowledge/biyoushi/。

const SHAKAI_JOB = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032224240";
const SHAKAI_DAY = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032223965";
const SHAKAI_GAIYO = "https://www.stat.go.jp/data/shakai/2021/pdf/gaiyoua.pdf";
const SHAKAI_YOUGO = "https://www.stat.go.jp/data/shakai/2021/pdf/kaisetsua.pdf";
const CENSUS7_TOTAL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266803";
const CENSUS7_FUSHO = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266805";
const CENSUS7_MIKON = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266818";
const IBJ_NITTEI_URL = "https://www.ibjapan.com/marriage/p_5124/";
const IBJ_YORU_URL = "https://www.ibjapan.com/marriage/p_4738/";
const IBJ_OMIAI_URL = "https://www.ibjapan.com/success/omiai/";
const IBJ_BUSY_URL = "https://www.ibjapan.com/area/search/pickup/multi/23/";
const WEALSMA_FAQ_URL = "https://www.wealsma.com/faq/";
const WEALSMA_SHIFT_URL = "https://www.wealsma.com/register-consider/16539/";
const SEVEN_QA_URL = "https://seven-007.net/qa/";
const LOUNGE_URL = "https://www.loungemembers.com/shinjuku";
const SUNMARIE_URL = "https://www.sunmarie.co.jp/store/";
const PA_URL = "https://www.p-a.jp/branch/tokyo/tokyo/shinjuku/";
const PA_COURSE_URL = "https://www.p-a.jp/guide/course/";
const ONET_URL = "https://onet.co.jp/branch/kanto/tokyo/shinjuku/";
const ONET_SUPPORT_URL = "https://onet.co.jp/service/support/";
const FIORE_URL = "https://www.total-marriage.com/salon/tokyo/shinjuku/";
const FIORE_ONLINE_URL = "https://www.total-marriage.com/soudan/online/";
const MUSBELL_URL = "https://www.musbell.co.jp/shop/shinjuku/";

const youbi = [
  { job: "有業者全体", wd: "82.4%", sat: "43.4%", sun: "28.0%" },
  { job: "農林漁業", wd: "81.5%", sat: "72.0%", sun: "61.3%" },
  { job: "サービス職業（調理・接客・介護・理美容など）", wd: "71.1%", sat: "60.4%", sun: "44.9%" },
  { job: "保安職業（警察官・警備員など）", wd: "79.4%", sat: "53.1%", sun: "44.8%" },
  { job: "販売", wd: "75.2%", sat: "50.8%", sun: "39.6%" },
  { job: "輸送・機械運転", wd: "84.6%", sat: "57.9%", sun: "33.7%" },
  { job: "運搬・清掃・包装等", wd: "77.9%", sat: "46.4%", sun: "29.2%" },
  { job: "管理", wd: "86.0%", sat: "42.1%", sun: "26.9%" },
  { job: "専門的・技術的職業（医師・看護師・教員など）", wd: "86.0%", sat: "37.6%", sun: "22.8%" },
  { job: "建設・採掘", wd: "93.6%", sat: "63.3%", sun: "21.6%" },
  { job: "生産工程", wd: "88.5%", sat: "40.4%", sun: "20.8%" },
  { job: "事務", wd: "85.7%", sat: "23.3%", sun: "13.7%" },
];

const mikon = [
  { job: "就業者全体", m30: "45.7%", m30s: "41.5%", m35: "32.2%", f30: "41.8%", f30s: "46.8%", f35: "27.8%" },
  { job: "商品販売", m30: "59.3%", m30s: "48.2%", m35: "43.1%", f30: "45.0%", f30s: "57.2%", f35: "30.9%" },
  { job: "接客・給仕", m30: "59.1%", m30s: "50.5%", m35: "45.4%", f30: "40.8%", f30s: "57.8%", f35: "25.0%" },
  { job: "飲食物調理", m30: "55.1%", m30s: "48.1%", m35: "37.5%", f30: "32.7%", f30s: "52.7%", f35: "17.7%" },
  { job: "介護サービス", m30: "53.2%", m30s: "50.7%", m35: "42.5%", f30: "39.1%", f30s: "49.0%", f35: "24.1%" },
  { job: "生活衛生サービス（理容師・美容師など）", m30: "41.3%", m30s: "42.6%", m35: "25.2%", f30: "37.6%", f30s: "53.7%", f35: "25.7%" },
  { job: "保健医療（医師・看護師など）", m30: "34.3%", m30s: "33.2%", m35: "20.7%", f30: "35.7%", f30s: "39.8%", f35: "21.7%" },
  { job: "一般事務（比較用）", m30: "43.5%", m30s: "40.1%", m35: "27.6%", f30: "44.4%", f30s: "48.1%", f35: "30.1%" },
];

const hikaku = [
  { job: "サービス職業", s: "56.9%", m: "54.2%" },
  { job: "保安職業", s: "45.7%", m: "30.7%" },
  { job: "販売", s: "35.8%", m: "40.3%" },
  { job: "生産工程", s: "19.9%", m: "48.5%" },
  { job: "事務", s: "15.2%", m: "44.0%" },
];

const services = [
  { name: "IBJメンバーズ 新宿西口店", href: LOUNGE_URL, hours: "10時〜19時", off: "火曜日", online: "確認したページには記載なし", omiai: "確認したページには記載なし" },
  { name: "サンマリエ 新宿サロン", href: SUNMARIE_URL, hours: "10時〜19時", off: "火曜日", online: "店舗一覧に「オンラインもOK」と記載", omiai: "確認したページには記載なし" },
  { name: "パートナーエージェント 新宿店", href: PA_URL, hours: "平日11時〜20時、土日祝10時〜19時", off: "火曜日", online: "オンラインコースがある", omiai: "確認したページには記載なし" },
  { name: "オーネット 新宿店", href: ONET_URL, hours: "10時〜20時", off: "火曜日・金曜日", online: "入会前の相談も入会後の活動も、店舗とオンラインのどちらでも可", omiai: "平日の可否は記載なし。お見合いのサービスに「オンライン対応」と記載" },
  { name: "フィオーレ 新宿", href: FIORE_URL, hours: "平日11時〜20時、土日祝10時〜19時（最終受付は各30分前）", off: "水曜日", online: "入会前の相談は来店またはオンライン", omiai: "平日の可否は記載なし。オンラインお見合いを選択できる" },
  { name: "ムスベル 新宿店", href: MUSBELL_URL, hours: "10時〜19時（年末年始を除く）", off: "第2・第4水曜日", online: "会員同士が会う活動以外はオンラインで進められる", omiai: "確認したページには記載なし" },
  { name: "ウェルスマ（オンライン専業）", href: WEALSMA_FAQ_URL, hours: "10時〜20時", off: "毎週水曜日と所定の日", online: "来店不要。相談は平日夜や土日の日中も対応", omiai: "お見合いは基本的に土日に組まれると案内。オンラインお見合いも可" },
  { name: "セブン結婚相談所", href: SEVEN_QA_URL, hours: "確認したページには記載なし", off: "確認したページには記載なし", online: "公式トップの会員の声に、Zoomでのお見合いの記載がある", omiai: "平日のお見合いは「できます」。スタッフが日程を調整" },
];

export const metadata: Metadata = {
  title: "平日休みで結婚できない？日曜に働く人は28.0%・サービス職は44.9%、職種別の未婚率と相談所の平日対応",
  description:
    "平日休みの方の結婚について公的統計で確認しました。日曜に仕事をした人は有業者の28.0%、サービス職業では44.9%です。職種別・男女別の未婚率、結婚相談所8社の営業時間と定休日、平日のお見合いの可否、日程調整の確認点を整理しています。",
  alternates: { canonical: "/knowledge/heijitsu-yasumi/" },
};

const faqs = [
  {
    q: "平日休みの人は結婚できないのですか？",
    a: "平日休みを理由に結婚できないと示す公的統計は確認できませんでした。休日の曜日別に未婚率を集計した統計もありません。令和2年国勢調査から計算した30〜34歳男性の未婚率は、日曜に働く人の割合が高いサービス職業で54.2%と高い一方、同じく日曜に働く人が多い保安職業では30.7%と低く、日曜勤務の多さと未婚率は一致していません。",
  },
  {
    q: "土日に働いている人はどれくらいいますか？",
    a: "総務省の令和3年社会生活基本調査では、仕事をした人の割合は土曜日が有業者の43.4%、日曜日が28.0%です。日曜日はサービス職業で44.9%、販売で39.6%、事務で13.7%と、職業によって差があります。短時間だけ仕事をした人やパート・アルバイトの方も含む割合です。",
  },
  {
    q: "平日にお見合いはできますか？",
    a: "できる相談所があります。IBJは公式サイトで、お見合いは必ずしも土日に行う決まりはなく、平日の日中や夜にも行われていると案内しています。セブン結婚相談所も平日のお見合いができると回答しています。一方、ウェルスマは土日休みの会員が多く、お見合いは基本的に土日に組まれるとしています。お相手の休日にも左右されるため、入会前に実際の状況をご確認ください。",
  },
  {
    q: "結婚相談所は平日も営業していますか？",
    a: "営業時間を確認できた7社は、いずれも平日に営業している日があります。ただし、7社とも平日に定休日を設けており、火曜日または水曜日が中心です。火曜日や水曜日が休みの方は、担当者と連絡が取れる曜日と、定休日に当日連絡が必要になった場合の窓口をご確認ください。",
  },
  {
    q: "平日休みの相手に絞って探したほうがよいですか？",
    a: "休日が合う利点はありますが、候補の人数は少なくなると考えられます。令和3年社会生活基本調査では、25〜34歳の有業者のうち平日が「仕事のない日」だった人は、1日あたりの平均で男性9.9%、女性19.7%です（育児休業などを含みます）。土日休みの方も候補に含め、平日の夜やオンラインで会える時間を確保する方法と併せて検討することをおすすめします。",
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
  headline: "平日休みで結婚できない？曜日別に見る土日勤務の割合・職種別の未婚率と、結婚相談所の平日対応",
  description: "社会生活基本調査と国勢調査から、土日に働く人の割合と土日勤務の多い職種の男女別未婚率を整理し、結婚相談所8社の営業時間・定休日・オンライン対応と、お見合いの日程調整で確認したい点を紹介しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/heijitsu-yasumi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "平日休みの婚活", item: "https://mu-su-bi-ba.com/knowledge/heijitsu-yasumi/" },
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

export default function KnowledgeHeijitsuYasumi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "平日休みの婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          平日休みで結婚できない？曜日別に見る土日勤務の割合・職種別の未婚率と、結婚相談所の平日対応
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月24日（統計は総務省統計局の公表資料、相談所の営業時間などは各社の公式サイトで同日に確認。未婚率と一部の割合は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />平日休みだから結婚できないと示す統計はありません。休日が合う相手は限られるため、平日の夜やオンラインを含めて日程を組める方法を選ぶことが大切です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>日曜日に仕事をした人は有業者の<strong>28.0%</strong>、土曜日は43.4%です。日曜日はサービス職業で<strong>44.9%</strong>、販売で39.6%、事務で13.7%と差があります（2021年）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>30〜34歳男性の未婚率は、商品販売が<strong>59.3%</strong>、接客・給仕が59.1%で、就業者全体の45.7%を上回ります。女性は飲食物調理が32.7%と、全体の41.8%を下回る職種もあります（2020年）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>「平日休みの人の未婚率」という統計はありません。職種別の未婚率も、休日の曜日が結婚に影響していることを示すものではありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>営業時間を確認できた結婚相談所7社は平日にも営業していますが、定休日は<strong>火曜日か水曜日が中心</strong>です。平日のお見合いの可否は、相談所によって案内が異なります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>土日に働く人の割合：日曜日は有業者の28.0%です</h2>
          <div className={body}>
            <p>総務省の社会生活基本調査では、指定された日に実際に仕事をした人の割合（行動者率）を、曜日と職業の組み合わせで確認できます。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職業</th><th className={th}>平日</th><th className={th}>土曜日</th><th className={th}>日曜日</th></tr></thead>
                <tbody>
                  {youbi.map((r) => (
                    <tr key={r.job} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.job}</td><td className={td}>{r.wd}</td><td className={td}>{r.sat}</td><td className={td}>{r.sun}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              日曜日に仕事をした人の割合は、サービス職業が事務の約3.3倍です。サービス職業の男性に限ると56.9%で、日曜日に働く人のほうが多くなります。日曜日に仕事をした人のうち、販売とサービス職業の2つで35.4%を占めます（推定人口と行動者率から当サイトが計算）。
            </p>
            <p>
              この割合は、その日に仕事をした人を数えたもので、「毎週土日に働く人」や「平日が休みの人」の割合ではありません。月に数回だけ日曜日に出勤する方、持ち帰りの仕事をした方、パート・アルバイトの方も含まれます。
            </p>
            <p className={note}>出典：総務省「令和3年社会生活基本調査」調査票A <a href={SHAKAI_JOB} {...ext}>第74-9表（e-Stat）</a>、同<a href={SHAKAI_GAIYO} {...ext}>「結果の概要」</a>・<a href={SHAKAI_YOUGO} {...ext}>「用語の解説」</a>（いずれも2026年12月24日確認）。全国の15歳以上の有業者について、2021年10月16日から24日までのうち指定された2日間を調査した結果です。緊急事態宣言などの解除直後にあたり、営業時間の自粛が残っていた地域がある点にご留意ください。令和8年調査の結果は、確認時点で公表されていません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>平日が「仕事のない日」だった人は、25〜34歳の男性で9.9%です</h2>
          <div className={body}>
            <p>同じ調査の「仕事のない日」の人口から、有業者のうち何%がその曜日に休んでいたかを計算しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>有業者の区分</th><th className={th}>平日（1日平均）</th><th className={th}>土曜日</th><th className={th}>日曜日</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>全年齢・男女計</td><td className={td}>11.1%</td><td className={td}>49.6%</td><td className={td}>61.8%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>25〜34歳・男性</td><td className={td}>9.9%</td><td className={td}>54.0%</td><td className={td}>62.5%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>25〜34歳・女性</td><td className={td}>19.7%</td><td className={td}>58.4%</td><td className={td}>70.4%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>35〜44歳・男性</td><td className={td}>8.2%</td><td className={td}>50.6%</td><td className={td}>64.3%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>35〜44歳・女性</td><td className={td}>15.2%</td><td className={td}>57.9%</td><td className={td}>71.4%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              平日休みの方が「出会いがない」と感じやすい背景には、同じ日に休んでいる人の少なさがあると考えられます。平日は全年齢で1日平均754万人が「仕事のない日」でしたが、割合では約9人に1人です。日曜日は約6割が休んでいます。
            </p>
            <p>
              人と会う行動も週末に集まっています。「交際・付き合い」をした有業者の割合は、平日が4.2%、土曜日が8.7%、日曜日が8.6%です。土日に開かれる集まりや友人の紹介の場に参加しにくいことは、統計の傾向とも合っています。
            </p>
            <p className={note}>出典：総務省「令和3年社会生活基本調査」調査票A <a href={SHAKAI_DAY} {...ext}>第15-1表</a>・<a href={SHAKAI_JOB} {...ext}>第74-9表（e-Stat）</a>（2026年12月24日確認）。割合は「仕事のない日」の推定人口 ÷ 有業者の推定人口による当サイトの計算です。「仕事のない日」には、育児休業・子の看護休暇・介護休業・介護休暇の日を含みます。25〜44歳の女性の平日の割合には、育児休業中の方が含まれている点にご留意ください。既婚者も含む値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>土日勤務の多い職種の男女別未婚率</h2>
          <div className={body}>
            <p>
              令和2年国勢調査の職業別・配偶関係別の表から、「未婚 ÷（総数 − 配偶関係不詳）」で未婚率を計算しました。土日の勤務が多いと考えられる販売、飲食、介護、理美容、医療の職種と、比較用の一般事務を並べています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職種</th><th className={th}>男性30〜34歳</th><th className={th}>うち正規</th><th className={th}>男性35〜39歳</th><th className={th}>女性30〜34歳</th><th className={th}>うち正規</th><th className={th}>女性35〜39歳</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.job} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.job}</td><td className={td}>{r.m30}</td><td className={td}>{r.m30s}</td><td className={td}>{r.m35}</td><td className={td}>{r.f30}</td><td className={td}>{r.f30s}</td><td className={td}>{r.f35}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>男性</strong>：商品販売と接客・給仕は、30〜34歳で就業者全体を13ポイント以上上回ります。正規の職員・従業員に限ると差は商品販売で6.7ポイント、接客・給仕で9.0ポイントに縮まり、雇用形態の違いも数値に表れています。</li>
              <li><strong>女性</strong>：飲食物調理、介護、理美容などは就業者全体を下回ります。一方、正規に限ると、保健医療を除く5職種すべてで全体の46.8%を上回ります。全体の値には、結婚後にパートなどで働く方が多く含まれていることが考えられます。</li>
              <li><strong>保健医療</strong>：医師や看護師などは、男女とも就業者全体より低い値です。土日や夜間の勤務がある職種でも、未婚率が高いとは限りません。</li>
            </ul>
            <p className={note}>出典：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表 <a href={CENSUS7_TOTAL} {...ext}>総数</a>・<a href={CENSUS7_FUSHO} {...ext}>配偶関係不詳</a>・<a href={CENSUS7_MIKON} {...ext}>未婚（e-Stat）</a>（2026年12月24日確認）。2020年10月1日現在の全国の値で、未婚率は当サイトの計算です。職種には土日休みの方も含まれます。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>日曜勤務の多さと未婚率は一致していません</h2>
          <div className={body}>
            <p>日曜日に働く男性の割合と、30〜34歳男性の未婚率を職業の大分類で並べると、次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職業（男性）</th><th className={th}>日曜日に仕事をした割合</th><th className={th}>30〜34歳の未婚率</th></tr></thead>
                <tbody>
                  {hikaku.map((r) => (
                    <tr key={r.job} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.job}</td><td className={td}>{r.s}</td><td className={td}>{r.m}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              保安職業は日曜日に働く割合が事務の約3倍ですが、未婚率は13.3ポイント低くなっています。生産工程は日曜日の勤務が少ない職業でありながら、未婚率は48.5%です。未婚率には年収、雇用形態、職場の男女比、結婚を希望しているかどうかなど複数の要因が関わるため、これらの数値から「平日休みが原因で結婚できない」とはいえません。休日の曜日が結婚に影響しないことを証明するものでもありません。
            </p>
            <p>職業ごとの詳しい統計は、<Link href="/knowledge/biyoushi/" className={link}>美容師の結婚と婚活</Link>、<Link href="/knowledge/kangoshi/" className={link}>看護師の出会い</Link>、<Link href="/knowledge/truck-driver/" className={link}>トラック運転手の結婚と統計</Link>の各ページで紹介しています。</p>
            <p className={note}>出典：総務省「令和3年社会生活基本調査」<a href={SHAKAI_JOB} {...ext}>第74-9表（e-Stat）</a>、「令和2年国勢調査 抽出詳細集計」第7表 <a href={CENSUS7_MIKON} {...ext}>未婚（e-Stat）</a>ほか（2026年12月24日確認）。日曜日の割合は15歳以上の男性有業者全体の値で、年齢の範囲も調査年も未婚率とは異なります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所8社の平日の営業・オンライン対応・お見合いの案内</h2>
          <div className={body}>
            <p>平日に面談やお見合いができるかを、公式サイトの記載で確認しました。店舗型は新宿の店舗で条件をそろえています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>営業時間</th><th className={`${th} min-w-[110px]`}>定休日</th><th className={th}>面談などのオンライン対応</th><th className={th}>お見合いの案内</th></tr></thead>
                <tbody>
                  {services.map((s) => (
                    <tr key={s.name} className="border-t border-[#E5DCCF] align-top"><td className={tdName}><a href={s.href} {...ext}>{s.name}</a></td><td className={td}>{s.hours}</td><td className={td}>{s.off}</td><td className={td}>{s.online}</td><td className={td}>{s.omiai}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>定休日との重なり</strong>：営業時間を確認できた7社のうち、火曜日に休むのは4社、水曜日は3社（うち1社は第2・第4のみ）、金曜日は1社です。月曜日と木曜日を毎週の定休日とする相談所はありませんでした。</li>
              <li><strong>平日の夜</strong>：20時まで平日に営業しているのは、パートナーエージェント、オーネット、フィオーレ、ウェルスマの4社です。</li>
              <li><strong>平日のお見合い</strong>：セブン結婚相談所は「できます」、ウェルスマは「基本土日」と案内しており、方針を明記しているのは2社です。記載がない相談所は、できないという意味ではないため、直接ご確認ください。</li>
            </ul>
            <p>
              日本結婚相談所連盟（IBJ）の公式サイトには、「平日の夜間」や「土日祝日」の連絡・面談に柔軟に対応できると回答した相談所の特集があり、確認時点で全国の230件が掲載されています。店舗の近さと平日対応の両方で探したい場合に利用できます。オンラインで活動できる相談所の費用は<Link href="/compare/online/" className={link}>オンライン結婚相談所の比較</Link>のページをご参照ください。
            </p>
            <p className={note}>出典：<a href={LOUNGE_URL} {...ext}>IBJメンバーズ「新宿西口店」</a>、<a href={SUNMARIE_URL} {...ext}>サンマリエ「店舗一覧」</a>、パートナーエージェント<a href={PA_URL} {...ext}>「新宿店」</a>・<a href={PA_COURSE_URL} {...ext}>「コース」</a>、オーネット<a href={ONET_URL} {...ext}>「新宿店」</a>・<a href={ONET_SUPPORT_URL} {...ext}>「サポート」</a>、フィオーレ<a href={FIORE_URL} {...ext}>「新宿」</a>・<a href={FIORE_ONLINE_URL} {...ext}>「オンラインでの活動」</a>、<a href={MUSBELL_URL} {...ext}>ムスベル「新宿店」</a>、<a href={WEALSMA_FAQ_URL} {...ext}>ウェルスマ「よくあるご質問」</a>、<a href={SEVEN_QA_URL} {...ext}>セブン結婚相談所「Q&amp;A」</a>・<a href="https://seven-007.net/" {...ext}>公式トップ</a>、<a href={IBJ_BUSY_URL} {...ext}>IBJ「忙しい人におすすめの結婚相談所特集」</a>（いずれも2026年12月24日確認）。営業時間は店舗によって異なります。入会前の相談の受付時間は、営業時間と異なる場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>お見合いの日程と、相手の休みとの調整方法</h2>
          <div className={body}>
            <p>
              IBJは公式サイトで、お見合いは必ずしも土日に行う決まりはなく、平日や仕事帰りに行う方もいると説明しています。シフト勤務などの事情により、平日の夜に設定される場合もあるとしています。日程調整については、次のルールが案内されています。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>お見合いの成立後、<strong>1週間以内</strong>に希望日を担当カウンセラーへ伝える</li>
              <li>希望日は、原則として<strong>1か月以内</strong>の日程にする</li>
              <li>提示した日は、お見合いの日が決まるまで予定を入れずに空けておく</li>
              <li>成立したお見合いは原則としてキャンセルできず、成立後のキャンセルには所定の費用がかかる</li>
            </ul>
            <p>
              シフト制の方は、勤務表が出る前にお見合いが成立すると、希望日を出しにくくなります。ウェルスマは、勤務表の確定日と会える時間帯を先に担当者へ伝え、候補日は曜日と時間帯を変えて3つ出す方法を紹介しています。当サイトでは、休日の組み合わせごとに会いやすい時間を次のように整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>お相手の休み</th><th className={th}>候補になる時間</th><th className={th}>先に確認したいこと</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={tdName}>土日休み</td><td className={td}>ご自身の休日の夜（お相手の仕事後）、お互いの仕事後、オンライン、月に数回の土日休み</td><td className={td}>土日の休みを月に何日取れるか、希望休の申請期限</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={tdName}>同じ曜日の平日休み</td><td className={td}>休日の日中</td><td className={td}>休みの曜日が固定か、異動や繁忙期で変わるか</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={tdName}>シフト制</td><td className={td}>双方の勤務表が出た後に重なる日、早番の日の夜</td><td className={td}>それぞれの勤務表の確定日、次に候補を出せる日</td></tr>
                </tbody>
              </table>
            </div>
            <p>急な勤務変更でお見合いを取りやめる場合の費用は<Link href="/knowledge/omiai-cancel/" className={link}>お見合いのキャンセル料</Link>、成立後の流れは<Link href="/knowledge/flow/" className={link}>入会から成婚までの流れ</Link>のページに掲載しています。</p>
            <p className={note}>出典：IBJ<a href={IBJ_NITTEI_URL} {...ext}>「お見合いの日程が決まらない原因」</a>・<a href={IBJ_YORU_URL} {...ext}>「夜のお見合いで食事はするべき？」</a>・<a href={IBJ_OMIAI_URL} {...ext}>「お見合いの仕組みと流れ」</a>、ウェルスマ<a href={WEALSMA_SHIFT_URL} {...ext}>「平日休み・シフト勤務でも婚活できる？」（2026年9月29日）</a>（いずれも2026年12月24日確認）。表は当サイトの整理で、実際の運用は相談所によって異なります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>平日休みの方が無料相談で確認したいこと</h2>
          <div className={body}>
            <p>ここまでの統計と公式情報をふまえた、当サイトからのご提案です。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>平日に成立したお見合いの実績</strong>：「平日も可能ですか」だけでなく、直近で平日に行われたお見合いがどれくらいあるかを質問すると、実情を把握しやすくなります。</li>
              <li><strong>休日の曜日で相手を探せるか</strong>：検索条件に休日の項目があるか、担当者が休日を考慮して紹介できるかを確認します。</li>
              <li><strong>定休日の連絡方法</strong>：ご自身の休日と相談所の定休日が重なる場合に、連絡や変更の受付ができるかを確認します。</li>
              <li><strong>オンラインお見合いの扱い</strong>：平日の夜に短時間で会いたい場合、お相手の相談所も対応しているかが関わります。</li>
              <li><strong>結婚後の休日の考え方</strong>：休日が異なる夫婦の過ごし方、子どもの行事、異動や職種変更の可能性について、ご自身の考えをまとめておくとお相手に説明しやすくなります。</li>
            </ul>
            <p>
              費用も併せてご確認ください。当サイトが公式サイトで料金を確認した24社のうち、3項目を公表している22社の1年総額は125,400円〜807,400円、中央値は399,200円です（入会時の支払い ＋ 月会費12か月分 ＋ 成婚料、税込。最も低い1社は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています・12月29日確認）。繁忙期に活動できない月がある方は、休会の可否と休会中の月額も比較の対象になります。内訳は<Link href="/knowledge/cost/" className={link}>結婚相談所の料金</Link>のページに掲載しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li>「平日休みの人の未婚率」や、休日の曜日と結婚の関係を集計した公的統計は確認できませんでした。</li>
              <li>毎週決まって平日に休む人の割合は確認できませんでした。社会生活基本調査で分かるのは、調査した日に仕事をしたかどうかです。</li>
              <li>美容師、看護師、介護職員など、細かい職種ごとの日曜日の勤務割合は、確認した表にはありませんでした。医師や看護師は「専門的・技術的職業」に含まれます。</li>
              <li>お見合いが行われた曜日の割合について、公式の集計は確認できませんでした。</li>
              <li>ツヴァイとエン婚活エージェントは、確認時点で公式サイトを閲覧できなかったため、比較に含めていません。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/biyoushi/" className={pill}>美容師の結婚と婚活</Link>
            <Link href="/knowledge/kangoshi/" className={pill}>看護師の出会い</Link>
            <Link href="/knowledge/truck-driver/" className={pill}>トラック運転手の結婚と統計</Link>
            <Link href="/knowledge/koujou/" className={pill}>工場勤務の出会い</Link>
            <Link href="/knowledge/wedding-planner/" className={pill}>ウエディングプランナーの結婚</Link>
            <Link href="/knowledge/keisatsu/" className={pill}>警察官の婚活と交替制勤務</Link>
            <Link href="/knowledge/30s-deai/" className={pill}>30代の出会いの場</Link>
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

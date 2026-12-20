import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記（2026-12-21 確認）。割合・合計・年収の目安は当サイトによる計算（計算の元の行は aggregates.csv）。
// ・公認会計士の会員数・都道府県別・年齢階層別：日本公認会計士協会「県別・年齢構成別会員数（2025年12月末日現在）」
//   https://jicpa.or.jp/about/kaiinsuu_ken_nen_202512.pdf （公認会計士37,729人。40歳未満＝25歳未満65＋25〜29歳2,680＋30〜34歳3,208＋35〜39歳5,145＝11,098人、11,098÷37,729＝29.4%）
// ・最新の会員数：同協会「会員数等調（2026年10月31日現在）」 https://jicpa.or.jp/about/0-0-0-0-20261031.pdf （公認会計士38,820人）
// ・女性比率：同協会「会員・準会員の女性比率（2025年12月末現在）」 https://jicpa.or.jp/cpainfo/introduction/cpa_women/news/files/202512-02.pdf （会員37,730人のうち女性6,043人・16.0%）
// ・会員・準会員の年齢階層別男女別人数：同協会 女性会計士活躍促進協議会ページの図（2025年12月末日現在） https://jicpa.or.jp/cpainfo/introduction/cpa_women/about/
//   女性の割合＝女性÷（男性＋女性）。図の数値の合計（男性36,958人・女性7,507人）が上記PDFの合計と一致することを確認。
// ・公認会計士試験：公認会計士・監査審査会「令和8年公認会計士試験の合格発表について」（2026年11月20日）
//   https://www.fsa.go.jp/cpaaob/kouninkaikeishi-shiken/r8shiken/ronbungoukaku_2026.html の「合格発表の概要について」(01.pdf)・「令和8年公認会計士試験合格者調」(03.pdf) 2.年齢別合格者調
//   30歳未満の合格者＝25＋964＋465＝1,454人、1,454÷1,687＝86.2%
// ・就業者数・平均年齢：令和2年国勢調査 抽出詳細集計 第9-1表（職業小分類「181 公認会計士」「182 税理士」・全国）
//   https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266820&fileKind=0
// ・従業上の地位：同 第10表（同） https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266822&fileKind=0
//   業主＝雇人のある業主＋雇人のない業主。割合の分母は総数（従業上の地位「不詳」を含む）。
// ・賃金：令和7年賃金構造基本統計調査（職種）第1表「公認会計士，税理士」男女計・企業規模別
//   https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4 年収の目安＝きまって支給する現金給与額×12＋年間賞与その他特別給与額
// ・税理士登録者数：日本税理士会連合会「税理士登録者数」（令和8年11月末日現在 82,756人） https://www.nichizeiren.or.jp/cpta/about/enrollment/
// ・公認会計士である税理士登録者：国税庁 税務統計「税理士」(2)税理士登録者数（2025年3月31日現在 11,587人） https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040466422&fileKind=0
// ・監査業務の1年：日本公認会計士協会「監査業務の1年」 https://jicpa.or.jp/cpainfo/introduction/year/
// ・法令：公認会計士法第2条・第3条・第17条、金融商品取引法第24条第1項（e-Gov法令API v2、いずれも2026年11月30日施行時点の版）

const JICPA_OUTLINE_URL = "https://jicpa.or.jp/about/outline/";
const JICPA_AGE_URL = "https://jicpa.or.jp/about/kaiinsuu_ken_nen_202512.pdf";
const JICPA_COUNT_URL = "https://jicpa.or.jp/about/0-0-0-0-20261031.pdf";
const JICPA_WOMEN_PDF_URL = "https://jicpa.or.jp/cpainfo/introduction/cpa_women/news/files/202512-02.pdf";
const JICPA_WOMEN_URL = "https://jicpa.or.jp/cpainfo/introduction/cpa_women/about/";
const JICPA_YEAR_URL = "https://jicpa.or.jp/cpainfo/introduction/year/";
const CPAAOB_URL = "https://www.fsa.go.jp/cpaaob/kouninkaikeishi-shiken/r8shiken/ronbungoukaku_2026.html";
const CPAAOB_SUMMARY_URL = "https://www.fsa.go.jp/cpaaob/kouninkaikeishi-shiken/r8shiken/ronbungoukaku_r08/01.pdf";
const CPAAOB_TABLE_URL = "https://www.fsa.go.jp/cpaaob/kouninkaikeishi-shiken/r8shiken/ronbungoukaku_r08/03.pdf";
const CENSUS_T9_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266820&fileKind=0";
const CENSUS_T10_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266822&fileKind=0";
const WAGE_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4";
const NICHIZEIREN_URL = "https://www.nichizeiren.or.jp/cpta/about/enrollment/";
const NTA_STAT_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040466422&fileKind=0";
const CPA_LAW_URL = "https://laws.e-gov.go.jp/law/323AC0000000103";
const FIEA_LAW_URL = "https://laws.e-gov.go.jp/law/323AC0000000025";

const linkCls = "text-[#A08447] underline";
const srcLink = "underline";

const compareRows = [
  { item: "就業者数（令和2年国勢調査）", cpa: "21,850人", tax: "63,850人" },
  { item: "女性の割合（同）", cpa: "18.3%", tax: "16.0%" },
  { item: "平均年齢（同）", cpa: "45.0歳（男性46.2歳・女性39.7歳）", tax: "59.0歳（男性60.1歳・女性53.2歳）" },
  { item: "40歳未満の割合（同）", cpa: "43.1%", tax: "10.5%" },
  { item: "雇用者（勤務）の割合（同）", cpa: "60.8%", tax: "21.0%" },
  { item: "業主（開業）の割合（同）", cpa: "28.0%", tax: "65.2%" },
  { item: "登録者数（各団体の最新公表値）", cpa: "38,820人（2026年10月31日現在）", tax: "82,756人（2026年11月末日現在）" },
];

const memberAge = [
  { age: "30歳未満", n: "2,745人", r: "7.3%" },
  { age: "30〜39歳", n: "8,353人", r: "22.1%" },
  { age: "40〜49歳", n: "12,563人", r: "33.3%" },
  { age: "50〜59歳", n: "7,549人", r: "20.0%" },
  { age: "60歳以上", n: "6,519人", r: "17.3%" },
  { age: "合計", n: "37,729人", r: "100.0%" },
];

const genderByAge = [
  { age: "25〜29歳", m: "3,822人", f: "1,228人", fr: "24.3%" },
  { age: "30〜34歳", m: "3,232人", f: "813人", fr: "20.1%" },
  { age: "35〜39歳", m: "4,590人", f: "1,061人", fr: "18.8%" },
  { age: "40〜44歳", m: "5,972人", f: "1,277人", fr: "17.6%" },
  { age: "45〜49歳", m: "5,117人", f: "989人", fr: "16.2%" },
];

const examAge = [
  { age: "20歳未満", n: "25人", r: "1.5%" },
  { age: "20〜24歳", n: "964人", r: "57.1%" },
  { age: "25〜29歳", n: "465人", r: "27.6%" },
  { age: "30〜34歳", n: "153人", r: "9.1%" },
  { age: "35〜39歳", n: "49人", r: "2.9%" },
  { age: "40歳以上", n: "31人", r: "1.8%" },
  { age: "合計", n: "1,687人", r: "100.0%" },
];

const schedule = [
  { period: "4月中旬〜5月上旬", work: "期末監査（決算の数値が正しいかを確かめる手続）" },
  { period: "5月中旬", work: "監査役会への報告会" },
  { period: "5月下旬〜6月上旬", work: "有価証券報告書のドラフトのチェック" },
  { period: "6月下旬", work: "定時株主総会" },
  { period: "7月頃", work: "新年度の監査計画・キックオフミーティング" },
  { period: "8月中旬", work: "夏休み（同協会の例示）" },
  { period: "10月中旬〜11月上旬", work: "中間財務諸表のレビュー" },
  { period: "11月中旬〜3月", work: "期中監査。期末日付近に実査・棚卸立会" },
];

const wageRows = [
  { size: "企業規模計（10人以上）", age: "42.2歳", m: "57万1,300円", b: "125万2,500円", y: "約811万円" },
  { size: "1,000人以上", age: "35.5歳", m: "51万9,900円", b: "176万2,200円", y: "約800万円" },
  { size: "100〜999人", age: "39.1歳", m: "56万9,200円", b: "145万2,900円", y: "約828万円" },
  { size: "10〜99人", age: "46.4歳", m: "59万5,600円", b: "94万100円", y: "約809万円" },
];

export const metadata: Metadata = {
  title: "会計士との婚活｜公認会計士は40歳未満が29.4%、繁忙期は4〜6月。税理士との違いを公的データで比較",
  description:
    "日本公認会計士協会の会員数調では、公認会計士37,729人のうち40歳未満が29.4%、女性は16.0%です（2025年12月末）。令和8年試験の合格者の年齢、国勢調査の働き方、監査の繁忙期を一次資料で整理し、税理士との違いを比較しています。",
  alternates: { canonical: "/knowledge/kaikeishi/" },
};

const faqs = [
  {
    q: "公認会計士は全国に何人いますか？女性の割合はどのくらいですか？",
    a: "日本公認会計士協会の会員数等調によると、公認会計士は2026年10月31日現在で38,820人です。同協会の公表では、2025年12月末現在の会員（公認会計士）37,730人のうち女性は6,043人で、女性比率は16.0%です。試験に合格して登録前の準会員を含めると44,465人で、女性比率は16.9%です。",
  },
  {
    q: "公認会計士と税理士では、年齢や働き方にどのような違いがありますか？",
    a: "令和2年国勢調査で比べると、平均年齢は公認会計士45.0歳、税理士59.0歳で、40歳未満の割合は公認会計士43.1%、税理士10.5%です。働き方は、公認会計士は雇用者（勤務）が60.8%、税理士は業主（開業）が65.2%で、勤務と開業の比率がほぼ逆になっています（割合は当サイトによる計算）。",
  },
  {
    q: "公認会計士が忙しい時期はいつですか？",
    a: "日本公認会計士協会が紹介する3月決算の上場会社の監査の例では、4月中旬〜5月上旬に期末監査、5月下旬〜6月上旬に有価証券報告書のチェックがあり、6月下旬の定時株主総会まで続きます。有価証券報告書は事業年度経過後3か月以内に提出する必要があります（金融商品取引法第24条第1項）。担当する会社の決算月や、監査以外の業務に就いているかによって時期は異なります。",
  },
  {
    q: "公認会計士の未婚率はわかりますか？",
    a: "令和2年国勢調査の抽出詳細集計で配偶関係と職業を組み合わせた表は職業中分類（経営・金融・保険専門職業従事者）までのため、公認会計士だけの未婚率は公表統計から算出できません。中分類の値は税理士との婚活のページで紹介しています。",
  },
  {
    q: "公認会計士と出会える結婚相談所はありますか？",
    a: "当サイトの相談所データベースには、店舗名に「会計士」を含む相談所は掲載されていません（2026年12月21日確認）。各社の会員に公認会計士がどの程度在籍しているかも確認できていないため、無料相談の際に、希望する職業の会員数と、職業・資格の確認方法を直接お問い合わせください。",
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
  headline: "会計士との婚活｜公認会計士の年齢・男女比・働き方と監査の繁忙期、税理士との違い",
  description:
    "日本公認会計士協会の会員数調・女性比率、公認会計士・監査審査会の令和8年試験合格者調、令和2年国勢調査、令和7年賃金構造基本統計調査、公認会計士法・金融商品取引法をもとに、公認会計士との婚活で確認したい点を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kaikeishi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "会計士との婚活", item: "https://mu-su-bi-ba.com/knowledge/kaikeishi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const sectionCls = "mb-12 w-full min-w-0";
const h2Cls = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";

export default function KnowledgeKaikeishi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "会計士との婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          会計士との婚活｜公認会計士の年齢・男女比・働き方と監査の繁忙期、税理士との違い
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月21日（会員数は日本公認会計士協会、試験結果は公認会計士・監査審査会、就業者数は令和2年国勢調査、賃金は令和7年賃金構造基本統計調査、条文はe-Gov法令検索で同日に確認。割合と年収の目安は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />公認会計士は税理士より若く、勤務している人が多い職業です。結婚を考える際は、4〜6月の監査の繁忙期と勤務地を確認しておくことをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>公認会計士37,729人のうち<strong>40歳未満は11,098人（29.4%）</strong>で、女性比率は16.0%です（2025年12月末・日本公認会計士協会。割合は当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査では、平均年齢は<strong>公認会計士45.0歳・税理士59.0歳</strong>です。公認会計士は60.8%が雇用者（勤務）で、65.2%が業主（開業）の税理士とは働き方が大きく異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>3月決算の会社を担当する場合、<strong>4月中旬〜6月下旬</strong>に期末監査・有価証券報告書のチェック・株主総会が続きます（日本公認会計士協会「監査業務の1年」）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>公認会計士の57.4%は主たる事務所が東京都にあります。令和8年試験の合格者1,687人の平均年齢は25.0歳で、女性は413人（24.5%）です。</span></li>
          </ul>
        </div>

        <section className={sectionCls}>
          <h2 className={h2Cls}>公認会計士と税理士の違い（当サイトによる比較）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              「会計士」と「税理士」は同じ会計の専門職として一括りにされることがありますが、統計で見ると年齢層と働き方が大きく異なります。令和2年国勢調査（抽出詳細集計）の職業小分類「公認会計士」「税理士」と、各団体の登録者数を同じ項目で並べると次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>公認会計士</th><th className={th}>税理士</th></tr></thead>
                <tbody>
                  {compareRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.item}</td><td className={td}>{r.cpa}</td><td className={td}>{r.tax}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              割合は当サイトによる計算です。雇用者は会社や監査法人などに雇われて働く人、業主は自分で事業を営む人（雇人のある業主と雇人のない業主の合計）を指します。公認会計士は雇用者が60.8%、役員が11.1%、業主が28.0%であるのに対し、税理士は業主が65.2%を占めます。公認会計士の女性では76.9%が雇用者です。
            </p>
            <p>
              国勢調査の職業は本人の回答にもとづく分類のため、公認会計士の資格を持っていても、税理士や会社役員など別の職業として回答した人は「公認会計士」に含まれません。国勢調査の就業者数（21,850人）が協会の会員数より少ないのはこのためと考えられます。なお、公認会計士は税理士となる資格も有しており、国税庁の税務統計では、2025年3月31日現在で公認会計士の資格により税理士登録している人が11,587人います。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>総務省統計局「令和2年国勢調査 抽出詳細集計」第9-1表</a>・<a href={CENSUS_T10_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>第10表</a>（職業小分類「181 公認会計士」「182 税理士」・全国）、<a href={JICPA_COUNT_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>日本公認会計士協会「会員数等調」</a>（2026年10月31日現在）、<a href={NICHIZEIREN_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>日本税理士会連合会「税理士登録者数」</a>（令和8年11月末日現在）、<a href={NTA_STAT_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>国税庁 税務統計「税理士」(2)税理士登録者数</a>（e-Stat）（いずれも2026年12月21日確認）。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>公認会計士の年齢構成と男女比</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              公認会計士は、公認会計士試験の合格に加えて、業務補助等の期間が3年以上あり、実務補習を修了した人が資格を得て（公認会計士法第3条）、日本公認会計士協会に備える公認会計士名簿に登録を受けることでなることができます（同法第17条・第18条）。同協会によると、公認会計士と監査法人はすべて同協会に加入しています。
            </p>
            <p>
              同協会が公表している2025年12月末日現在の年齢階層別人数を、当サイトが10歳ごとにまとめたものが下表です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>公認会計士の人数</th><th className={th}>割合</th></tr></thead>
                <tbody>
                  {memberAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.n}</td><td className={td}>{r.r}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              最も多いのは40〜49歳（33.3%）で、30〜39歳は8,353人（22.1%）です。資格の取得に試験合格後の実務経験と実務補習が必要なため、30歳未満の登録者は7.3%にとどまります。
            </p>
            <p>
              男女別では、同協会の公表で会員（公認会計士）37,730人のうち女性は6,043人（16.0%）です。登録前の試験合格者などの準会員を含む年齢階層別の男女別人数は次のとおりで、若い年代ほど女性の割合が高くなっています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢（会員・準会員）</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>女性の割合（当サイト計算）</th></tr></thead>
                <tbody>
                  {genderByAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td><td className={td}>{r.fr}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              婚活の対象となりやすい30〜39歳の会員・準会員は、男性7,822人、女性1,874人です。公認会計士との出会いを希望する女性から見ると母数は男性が多く、男性から見ると女性の公認会計士は少数であることがわかります。同協会は、2048年度までに会員・準会員の女性比率を30%に引き上げる目標を掲げています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JICPA_AGE_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>日本公認会計士協会「県別・年齢構成別会員数（2025年12月末日現在）」</a>、<a href={JICPA_WOMEN_PDF_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>同「会員・準会員の女性比率（2025年12月末現在）」</a>、<a href={JICPA_WOMEN_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>同「女性会計士活躍促進協議会の取組について」</a>（会員・準会員の年齢階層別の男女別人数の図）、<a href={JICPA_OUTLINE_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>同「概要／会員数」</a>、<a href={CPA_LAW_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>公認会計士法（e-Gov法令検索）</a> 第3条・第17条・第18条（いずれも2026年12月21日確認）。10歳階級の人数・割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>勤務地：東京都に約6割が集中</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              日本公認会計士協会の会員数調（主たる事務所基準、2025年12月31日現在）では、公認会計士37,729人のうち東京都が21,655人（57.4%）です。次いで大阪府4,016人（10.6%）、神奈川県1,796人（4.8%）、愛知県1,775人（4.7%）、福岡県907人（2.4%）です（割合は当サイトによる計算）。東京都内では千代田区（8,457人）と新宿区（3,120人）が多くなっています。
            </p>
            <p>
              地方にお住まいの方が公認会計士との出会いを希望する場合は、地元で働いている人が少ない可能性があります。お相手の勤務先が東京などにある場合は、転勤の有無や、結婚後にどこで暮らすかを早めに話し合っておくと安心です。東京の結婚相談所の状況は<Link href="/area/tokyo/" className={linkCls}>東京の結婚相談所</Link>のページでご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JICPA_AGE_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>日本公認会計士協会「県別・年齢構成別会員数（2025年12月末日現在）」</a>（2026年12月21日確認）。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>公認会計士試験の合格者は20代が中心</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              公認会計士・監査審査会が2026年11月20日に発表した令和8年公認会計士試験の結果では、出願者22,657人（女性6,358人・28.1%）に対し、最終合格者は1,687人（女性413人・24.5%）、合格率は7.4%でした。合格者の平均年齢は25.0歳です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢（2026年11月20日時点）</th><th className={th}>合格者数</th><th className={th}>構成比</th></tr></thead>
                <tbody>
                  {examAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.n}</td><td className={td}>{r.r}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              30歳未満の合格者は1,454人で、全体の86.2%です（当サイトによる計算）。合格者のうち「学生」と「専修学校・各種学校受講生」が962人（57.0%）、「会社員」は131人（7.8%）です。40歳以上の欄は、同調の40歳以上の各階級（21人・6人・4人・0人）を当サイトが合算したものです。
            </p>
            <p>
              合格後は、監査法人などで業務補助等を3年以上経験し、実務補習を修了してから登録する流れになります。20代の婚活でお相手が試験合格者や受験生の場合は、実務補習の時期や登録までの見通しを確認しておくと、結婚の時期を考えやすくなります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CPAAOB_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>公認会計士・監査審査会「令和8年公認会計士試験の合格発表について」</a>（<a href={CPAAOB_SUMMARY_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>合格発表の概要について</a>、<a href={CPAAOB_TABLE_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>令和8年公認会計士試験合格者調</a> 2.年齢別合格者調）（2026年12月21日確認）。年齢・職業は出願時の申告にもとづきます。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>繁忙期：3月決算の会社を担当する場合は4〜6月</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              公認会計士の中心的な業務は、他人の求めに応じて報酬を得て財務書類の監査または証明をすることです（公認会計士法第2条第1項）。上場会社などは事業年度経過後3か月以内に有価証券報告書を提出する必要があり（金融商品取引法第24条第1項）、監査の日程もこの期限に合わせて組まれます。
            </p>
            <p>
              日本公認会計士協会は、3月決算の上場会社を担当する監査チームの1年間の例を次のように紹介しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>時期</th><th className={th}>主な監査業務</th></tr></thead>
                <tbody>
                  {schedule.map((r) => (
                    <tr key={r.period} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.period}</td><td className={td}>{r.work}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              同協会の説明では、上場会社は上半期終了後45日以内に半期報告書を提出する必要があるため、秋には中間財務諸表のレビューも行われます。<Link href="/knowledge/zeirishi/" className={linkCls}>税理士との婚活</Link>のページで紹介しているとおり、税理士は個人の申告期限が集中する2〜3月が忙しくなりやすいのに対し、3月決算の会社の監査を担当する公認会計士は4月から6月にかけて忙しくなる点が異なります。
            </p>
            <p>
              ただし、担当する会社の決算月や、監査法人以外の企業・コンサルティング会社で働いているかによって忙しい時期は変わります。結婚式や新婚旅行、引越しの日程を決める際は、お相手の担当業務と例年の繁忙期を確認しておくことをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JICPA_YEAR_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>日本公認会計士協会「監査業務の1年」</a>、<a href={CPA_LAW_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>公認会計士法</a> 第2条、<a href={FIEA_LAW_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>金融商品取引法</a> 第24条第1項（いずれもe-Gov法令検索）（2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>賃金：統計は「公認会計士，税理士」の合算</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の賃金構造基本統計調査では、公認会計士は税理士と合わせた職種「公認会計士，税理士」として集計されており、公認会計士だけの賃金は公表されていません。対象は常用労働者10人以上の企業に雇われている一般労働者で、開業している人は含まれません。参考までに、令和2年国勢調査で両職業の雇用者を比べると、公認会計士13,280人、税理士13,440人で、雇われて働く人の数はほぼ同じです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>企業規模</th><th className={th}>平均年齢</th><th className={th}>きまって支給する現金給与額（月）</th><th className={th}>年間賞与その他特別給与額</th><th className={th}>年収の目安（当サイト計算）</th></tr></thead>
                <tbody>
                  {wageRows.map((r) => (
                    <tr key={r.size} className="border-t border-[#E5DCCF]"><td className={td}>{r.size}</td><td className={td}>{r.age}</td><td className={td}>{r.m}</td><td className={td}>{r.b}</td><td className={td}>{r.y}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年収の目安は「きまって支給する現金給与額×12か月＋年間賞与その他特別給与額」で当サイトが計算した、税・社会保険料を差し引く前の額です（男女計）。1,000人以上の企業では平均年齢が35.5歳と若く、賞与の割合が高くなっています。いずれも税理士を含む職種の平均値であり、公認会計士の賃金を直接示すものではありません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={WAGE_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>厚生労働省「令和7年賃金構造基本統計調査」（職種）第1表 職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）</a>、<a href={CENSUS_T10_URL} target="_blank" rel="noopener noreferrer" className={srcLink}>令和2年国勢調査 抽出詳細集計 第10表</a>（いずれも2026年12月21日確認）。年収の目安は当サイトによる計算です。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>公認会計士との婚活で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>確認したいこと</th><th className={th}>理由（本ページの統計・資料との関係）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>担当している会社の決算月と、4〜6月の働き方</td><td className={td}>3月決算の会社の監査では4月中旬〜6月下旬に期末監査や有価証券報告書のチェックが続くため</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>勤務先の種類（監査法人・一般企業・独立開業）</td><td className={td}>国勢調査では公認会計士の60.8%が雇用者、28.0%が業主で、勤務先によって働き方が異なるため</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録済みか、試験合格後の実務経験・実務補習の途中か</td><td className={td}>登録には試験合格後に業務補助等3年以上と実務補習の修了が必要で、合格者の86.2%が30歳未満のため</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>勤務地と、結婚後に暮らす地域</td><td className={td}>公認会計士の57.4%は主たる事務所が東京都にあるため</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              これらは統計や公表資料から考えられる一般的な確認事項です。実際の働き方は人によって異なるため、交際の段階でお相手と率直に話し合うことをおすすめします。共働きを前提とした家事分担の考え方は<Link href="/knowledge/tomobataraki/" className={linkCls}>共働きを希望する方の婚活</Link>のページで紹介しています。
            </p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>確認できなかった情報</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-5 space-y-2">
              <li>公認会計士だけの未婚率：国勢調査の配偶関係×職業の表は職業中分類（経営・金融・保険専門職業従事者）までのため、算出できません。中分類の値は<Link href="/knowledge/zeirishi/" className={linkCls}>税理士との婚活</Link>のページで紹介しています。</li>
              <li>公認会計士だけの賃金・開業している公認会計士の所得：賃金構造基本統計調査は「公認会計士，税理士」の合算で、開業者は対象外です。</li>
              <li>監査法人・一般企業など勤務先別の人数：日本公認会計士協会の公開ページでは確認できませんでした。</li>
              <li>結婚相談所に在籍する公認会計士の人数：各社の会員構成は公表されておらず、当サイトでは確認できていません。</li>
            </ul>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>公認会計士との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成）には、店舗名に「会計士」を含む相談所は掲載されていません（2026年12月21日確認）。公認会計士との出会いを希望される場合は、無料相談の際に、希望する職業の会員がどの程度いるか、職業や資格をどのような書類で確認しているかを質問することをおすすめします。
            </p>
            <p>
              相談所の選び方は<Link href="/knowledge/how-to-choose/" className={linkCls}>タイプ別の選び方</Link>、費用の目安は<Link href="/knowledge/cost/" className={linkCls}>結婚相談所の料金</Link>、各社の料金は<Link href="/compare/" className={linkCls}>料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/zeirishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">税理士との婚活</Link>
            <Link href="/knowledge/ishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">医者（医師）との婚活</Link>
            <Link href="/knowledge/engineer/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">エンジニアの婚活</Link>
            <Link href="/knowledge/keieisha/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">経営者の婚活</Link>
            <Link href="/knowledge/income-male-1000/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収1000万円の男性と婚活</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/tomobataraki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">共働きを希望する方の婚活</Link>
            <Link href="/area/tokyo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">東京の結婚相談所</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">料金比較</Link>
          </div>
        </section>

        <section className={sectionCls}>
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

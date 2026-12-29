import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記・計算（2026-12-28 確認）。e-Stat の表は file-download?statInfId=<ID>&fileKind=0（※は fileKind=4）で取得。
// ・職業の区分：日本標準職業分類（平成21年12月設定）小分類649「その他の定置・建設機械運転従事者」の事例に「ビル設備管理人」、
//   小分類413「ビル管理人」の不適合事例に「ボイラー・オペレーター〔642〕；冷却装置運転員〔649〕；ビル設備管理人〔649〕」（e-Stat 分類の説明 terms/20/02/649・413）。
//   国勢調査の職業分類（occupation_2020.pdf p.90〜91）では 644・646・649 をまとめて「64a その他の定置・建設機械運転従事者」とし、例示に「ビル設備管理人」「空気調節装置運転工」「冷凍装置運転工」。
// ・未婚率：令和2年国勢調査 抽出詳細集計 第7表（000032266803 総数・000032266805 配偶関係不詳・000032266818 未婚）。第7表の職業は中分類までのため「64_定置・建設機械運転従事者」で計算。
//   従業上の地位「0_総数」列（正規は「11_（雇用者）正規の職員・従業員」列）、全国。未婚 ÷（総数−不詳）。
//   例）男30〜34歳 64：9,900÷(20,910−10)=47.4%、就業者全体 1,148,040÷(2,526,140−16,070)=45.7%（兄弟ページ truck-driver・koujou と一致）。
//   41_居住施設・ビル等管理人 男30〜34歳：2,220÷(4,330−0)=51.3%。
// ・人数・女性の割合・年齢構成：同 第9-1表（000032266820、小分類まで）。64 総数334,350人、うち 64a 157,500人（47.1%）・642 7,550人（2.3%）、
//   643＋645 134,900人（40.3%）。女性 64：5,120人（1.5%）、64a：3,550人（2.3%）。40歳未満 64：24.1%・64a：24.7%（就業者全体31.9%）。
//   413 ビル管理人 42,610人、60歳以上51.8%。就業者全体の女性45.3%・40歳未満31.9% は truck-driver と一致。
// ・賃金・労働時間：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 第1表（000040421116※）、男女計、企業規模計（10人以上）。
//   年収換算＝きまって支給する現金給与額×12＋年間賞与その他特別給与額。年間の実労働時間＝（所定内＋超過実労働時間数）×12。
//   その他の定置・建設機械運転従事者：321.6千円×12＋663.4千円＝452.3万円、(163+15)×12＝2,136時間。全145職種の加重平均545.5万円・2,071時間（兄弟ページと一致）。
//   ビル設備管理人の職種番号は「令和4年」「令和8年」の業種別主な職種早見表で［1649 その他の定置・建設機械運転従事者］。
// ・交替制・深夜業務：厚生労働省「令和7年労働安全衛生調査（実態調査）」個人調査 第00-05表（000040464243）・第00-06表（000040464244）。
// ・特定建築物・建築物環境衛生管理技術者：建築物における衛生的環境の確保に関する法律 第2条・第6条、同施行令 第1条（e-Gov 法令検索）。
// ・22社の1年総額：data/fees.ts（入会時の支払い＋月会費×12＋成婚料）。3項目を公表する22社で 125,400〜807,400円・中央値399,200円。
// 作業ファイル：/tmp/kw1228e-mu/birumen/（census7_raw.csv・mikon.csv・census9.csv・age_share.csv・wage.csv・calc.out・verify.md）

const CENSUS7_TOTAL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266803";
const CENSUS7_FUSHO = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266805";
const CENSUS7_MIKON = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266818";
const CENSUS9_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266820";
const CENSUS_OCC_PDF = "https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/occupation_2020.pdf";
const JSOC_649_URL = "https://www.e-stat.go.jp/classifications/terms/20/02/649";
const JSOC_413_URL = "https://www.e-stat.go.jp/classifications/terms/20/02/413";
const CHINGIN1_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116";
const HAYAMI_R8_URL = "https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/detail/dl/20260626-detail-03.pdf";
const ANZEN5_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464243";
const ANZEN6_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464244";
const BIRU_LAW_URL = "https://laws.e-gov.go.jp/law/345AC1000000020";
const BIRU_REI_URL = "https://laws.e-gov.go.jp/law/345CO0000000304";

const kosei = [
  { job: "その他の定置・建設機械運転従事者（ビル設備管理人、空気調節装置・冷凍装置の運転工、ポンプ運転工、ごみ処理プラント操作員など）", n: "157,500人", s: "47.1%" },
  { job: "建設・さく井機械運転従事者（ショベル・ブルドーザーなど）", n: "86,830人", s: "26.0%" },
  { job: "クレーン・ウインチ運転従事者", n: "48,070人", s: "14.4%" },
  { job: "発電員，変電員", n: "34,390人", s: "10.3%" },
  { job: "ボイラー・オペレーター", n: "7,550人", s: "2.3%" },
];

const mikon = [
  { age: "25〜29歳", d: "67.3%", a: "71.9%", ds: "66.9%", as: "69.2%", b: "71.3%" },
  { age: "30〜34歳", d: "47.4%", a: "45.7%", ds: "46.6%", as: "41.5%", b: "51.3%" },
  { age: "35〜39歳", d: "33.1%", a: "32.2%", ds: "32.9%", as: "28.1%", b: "35.4%" },
  { age: "40〜44歳", d: "28.4%", a: "26.6%", ds: "27.9%", as: "23.2%", b: "32.7%" },
  { age: "45〜49歳", d: "24.6%", a: "24.0%", ds: "23.2%", as: "21.1%", b: "33.9%" },
  { age: "50〜54歳", d: "22.7%", a: "20.6%", ds: "22.3%", as: "18.2%", b: "34.3%" },
];

const nenshu = [
  { job: "その他の定置・建設機械運転従事者（ビル設備管理人を含む）", age: "47.3歳", y: "452万円", h: "2,136時間", p: "約2,120円", w: "117,890人" },
  { job: "発電員，変電員", age: "42.3歳", y: "707万円", h: "2,064時間", p: "約3,430円", w: "21,030人" },
  { job: "居住施設・ビル等管理人", age: "57.6歳", y: "370万円", h: "1,968時間", p: "約1,880円", w: "43,590人" },
  { job: "全145職種の平均", age: "—", y: "546万円", h: "2,071時間", p: "約2,630円", w: "—" },
];

export const metadata: Metadata = {
  title: "ビルメンは結婚できない？設備管理を含む職業の未婚率47.4%と年収・勤務を統計で確認",
  description:
    "ビルメンは結婚できないのかを国勢調査で確認しました。ビル設備管理人を含む定置・建設機械運転従事者の30〜34歳男性の未婚率は47.4%で、就業者全体の45.7%より1.7ポイント高い水準です。女性の割合、年収換算額、深夜業務の割合も整理しています。",
  alternates: { canonical: "/knowledge/birumen/" },
};

const faqs = [
  {
    q: "ビルメンは結婚できないのですか？",
    a: "統計からはそのようにはいえません。令和2年国勢調査から当サイトが計算したところ、ビル設備管理人を含む「定置・建設機械運転従事者」の30〜34歳男性の未婚率は47.4%で、就業者全体（45.7%）より1.7ポイント高い水準でした。40〜44歳では28.4%で、約7割の方に結婚の経験があります。",
  },
  {
    q: "ビルメンだけの未婚率は分かりますか？",
    a: "公表されている表では算出できません。国勢調査の職業別・配偶関係別の表は中分類「定置・建設機械運転従事者」までで、ビル設備管理人のほか、クレーンや建設機械の運転者、発電員なども含みます。ビル設備管理人が分類される「その他の定置・建設機械運転従事者」は、この中分類の就業者の47.1%です。",
  },
  {
    q: "ビルメンの年収は婚活で不利になりますか？",
    a: "年収だけで有利・不利は判断できません。令和7年賃金構造基本統計調査で、ビル設備管理人が分類される「その他の定置・建設機械運転従事者」の年収換算額は約452万円（平均年齢47.3歳）で、全145職種の平均（約546万円）を下回ります。発電員・変電員は約707万円で、同じ設備系の職種でも差があります。",
  },
  {
    q: "宿直や夜勤がある勤務でも結婚相談所で活動できますか？",
    a: "勤務の予定に合わせて活動することは可能です。労働安全衛生調査では、輸送・機械運転従事者の47.3%に深夜業務があり、労働者全体（18.9%）の約2.5倍でした。お見合いは勤務表が確定した日に入れる、オンラインのお見合いを選択肢に入れるなど、入会前に担当者と進め方をご相談ください。",
  },
  {
    q: "ビル管理の資格は法律で必要とされていますか？",
    a: "一部の建物で必要です。建築物における衛生的環境の確保に関する法律では、店舗・事務所などの用途で延べ面積3,000平方メートル以上の「特定建築物」の所有者等に、建築物環境衛生管理技術者の選任を義務付けています。すべてのビルメンの方に資格が必要という意味ではありません。",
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
  headline: "ビルメンは結婚できない？ビル設備管理を含む職業の年齢別未婚率・年収・勤務の特徴を統計で確認",
  description: "日本標準職業分類、国勢調査、賃金構造基本統計調査、労働安全衛生調査、建築物衛生法をもとに、ビル設備管理人を含む職業区分の年齢別未婚率、男女比と年齢構成、年収換算額、深夜業務の割合を整理し、結婚相談所での活動との関係を解説しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/birumen/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "ビルメンの結婚", item: "https://mu-su-bi-ba.com/knowledge/birumen/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 min-w-[180px]";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const note = "text-xs text-[#2C2C2C]/55";
const link = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" };

export default function KnowledgeBirumen() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "ビルメンの結婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          ビルメンは結婚できない？ビル設備管理を含む職業の年齢別未婚率・年収・勤務の特徴を統計で確認
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月28日（職業の区分は総務省の日本標準職業分類と国勢調査の職業分類、統計は総務省統計局・厚生労働省の公表資料、資格の要件は e-Gov 法令検索で同日に確認。未婚率・割合・年収換算額は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />統計上、ビルメンだから結婚できないとはいえません。未婚率は就業者全体より1〜2ポイント高い程度で、40代前半でも約7割の方に結婚の経験があります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>ビル設備管理人を含む「定置・建設機械運転従事者」の30〜34歳男性の未婚率は<strong>47.4%</strong>で、就業者全体の45.7%を1.7ポイント上回ります。40〜44歳は28.4%（全体26.6%）です（2020年）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>この区分は女性が<strong>1.5%</strong>、40歳未満が24.1%（就業者全体31.9%）で、職場で同世代の異性と知り合う機会は限られると考えられます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>ビル設備管理人が分類される職種の年収換算額は<strong>約452万円</strong>（平均年齢47.3歳）で、全145職種の平均（約546万円）を下回ります（2025年）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>輸送・機械運転従事者の<strong>47.3%</strong>に深夜業務があり、労働者全体（18.9%）の約2.5倍です。ビルメンだけの値は公表されていません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>「ビルメン」と統計の職業区分の範囲</h2>
          <div className={body}>
            <p>
              「ビルメン」はビルメンテナンスの略称で、統計上の職業名ではありません。このページでは、ビルの電気・空調・給排水などの設備を点検・運転する仕事（ビル設備管理）を「ビルメン」として扱います。
            </p>
            <p>
              総務省の日本標準職業分類では、「ビル設備管理人」は小分類649「その他の定置・建設機械運転従事者」の事例に挙げられています。サービス職業の小分類413「ビル管理人」は、事務用・事業用ビルで設備管理・清掃・警備・苦情受付など各種の管理の仕事をする方の区分ですが、その不適合事例として「ボイラー・オペレーター〔642〕；冷却装置運転員〔649〕；ビル設備管理人〔649〕」が明記されています。設備の点検・運転を主に担う方は、大分類「輸送・機械運転従事者」に分類されることになります。
            </p>
            <p>
              一方、国勢調査の職業別・配偶関係別の表は中分類までしか分けていないため、未婚率は中分類「定置・建設機械運転従事者」で計算しています。令和2年国勢調査で、この中分類の就業者の内訳は次のとおりです。ビル設備管理人の区分が約半数を占めますが、クレーンや建設機械の運転者も約4割含まれており、ビルメンの方だけの値とは一致しません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>小分類（国勢調査）</th><th className={`${th} whitespace-nowrap`}>就業者数</th><th className={`${th} whitespace-nowrap`}>割合</th></tr></thead>
                <tbody>
                  {kosei.map((r) => (
                    <tr key={r.job} className="border-t border-[#E5DCCF] align-top"><td className={tdName}>{r.job}</td><td className={`${td} whitespace-nowrap`}>{r.n}</td><td className={td}>{r.s}</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>定置・建設機械運転従事者 計</td><td className={`${td} whitespace-nowrap`}>334,350人</td><td className={td}>100%</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：総務省「日本標準職業分類（平成21年12月設定）」分類の説明 <a href={JSOC_649_URL} {...ext}>小分類649</a>・<a href={JSOC_413_URL} {...ext}>小分類413（e-Stat）</a>、総務省統計局<a href={CENSUS_OCC_PDF} {...ext}>「令和2年国勢調査に用いる職業分類」（PDF、90〜91ページ）</a>、「令和2年国勢調査 抽出詳細集計」<a href={CENSUS9_URL} {...ext}>第9-1表（e-Stat）</a>（いずれも2026年12月28日確認）。国勢調査では小分類644・646・649をまとめて「その他の定置・建設機械運転従事者」としています。割合は当サイトの計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>定置・建設機械運転従事者の年齢別未婚率（男性）</h2>
          <div className={body}>
            <p>令和2年国勢調査の職業別・配偶関係別の表から、「未婚 ÷（総数 − 配偶関係不詳）」で男性の未婚率を計算し、就業者全体と比較しました。雇用形態の違いを除くため、正規の職員・従業員に限った値も並べています。参考として、サービス職業の「居住施設・ビル等管理人」の値も掲載しています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} whitespace-nowrap`}>年齢</th><th className={th}>定置・建設機械運転従事者</th><th className={th}>就業者全体</th><th className={th}>同（正規）</th><th className={th}>就業者全体（正規）</th><th className={th}>（参考）居住施設・ビル等管理人</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={`${td} whitespace-nowrap`}>{r.age}</td><td className={td}>{r.d}</td><td className={td}>{r.a}</td><td className={td}>{r.ds}</td><td className={td}>{r.as}</td><td className={td}>{r.b}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20代後半では就業者全体より4.6ポイント低く、30代以降は就業者全体を0.6〜2.1ポイント上回ります。正規の職員・従業員に限ると差はやや広がり、30〜34歳で5.1ポイント、40〜44歳で4.7ポイント上回ります。それでも40〜44歳の男性の7割以上は結婚の経験があり、この職業区分だから結婚できないとはいえません。
            </p>
            <p>
              居住施設・ビル等管理人は、40代・50代で就業者全体より6〜14ポイント高い値です。ただし、この区分はマンション・アパートの管理人が約6割を占め、就業者の70.1%が60歳以上です。30〜54歳の男性は各年齢で4,000〜8,000人程度と少なく、抽出集計の誤差の影響も受けやすいため、参考値としてご覧ください。女性はいずれの区分も人数が少ないため（定置・建設機械運転従事者の30〜34歳で550人）、掲載していません。
            </p>
            <p className={note}>出典：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表 <a href={CENSUS7_TOTAL} {...ext}>総数</a>・<a href={CENSUS7_FUSHO} {...ext}>配偶関係不詳</a>・<a href={CENSUS7_MIKON} {...ext}>未婚（e-Stat）</a>（2026年12月28日確認）。2020年10月1日現在の全国の値で、未婚率は当サイトの計算です。抽出集計のため標本誤差を含みます。未婚者には結婚を希望していない方も含まれます。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>職場の男女比と年齢構成</h2>
          <div className={body}>
            <p>
              令和2年国勢調査の定置・建設機械運転従事者334,350人のうち、女性は5,120人（<strong>1.5%</strong>）です。ビル設備管理人を含む「その他の定置・建設機械運転従事者」に限っても2.3%で、就業者全体の女性の割合45.3%と比べると、職場で異性と知り合う機会はかなり少ないと考えられます。
            </p>
            <p>
              40歳未満の割合は、定置・建設機械運転従事者が24.1%、その他の定置・建設機械運転従事者が24.7%で、就業者全体の31.9%を下回ります。60歳以上はそれぞれ27.5%・28.4%（就業者全体23.6%）です。また、ビル設備の仕事は1つの建物に少人数で常駐する形が多いと考えられますが、職場の人数を示す統計は確認できませんでした。
            </p>
            <p className={note}>出典：総務省統計局「令和2年国勢調査 抽出詳細集計」<a href={CENSUS9_URL} {...ext}>第9-1表（e-Stat）</a>（2026年12月28日確認）。割合は当サイトの計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>年収と労働時間：全職種の平均を下回る水準です</h2>
          <div className={body}>
            <p>厚生労働省の賃金構造基本統計調査では、ビル設備管理人は職種「その他の定置・建設機械運転従事者」に分類されます（調査票の記入に使う業種別主な職種早見表に記載）。令和7年調査から年収に換算した金額を計算しました（男女計、企業規模10人以上、一般労働者）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職種</th><th className={`${th} whitespace-nowrap`}>平均年齢</th><th className={`${th} whitespace-nowrap`}>年収換算額</th><th className={th}>年間の実労働時間</th><th className={th}>1時間あたりの目安</th><th className={th}>労働者数（推計）</th></tr></thead>
                <tbody>
                  {nenshu.map((r) => (
                    <tr key={r.job} className="border-t border-[#E5DCCF]"><td className={tdName}>{r.job}</td><td className={td}>{r.age}</td><td className={td}>{r.y}</td><td className={td}>{r.h}</td><td className={td}>{r.p}</td><td className={td}>{r.w}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              その他の定置・建設機械運転従事者の年収換算額は約452万円で、全145職種の平均より約93万円低くなります。この職種は、ビル設備管理人のほか、他の小分類に当たらない定置機械・建設機械の運転の仕事もまとめた区分のため、ビル設備管理人だけの金額ではありません。同じ設備系でも、発電所・変電所で働く発電員・変電員は約707万円です。月の実労働時間は178時間（所定内163時間・超過15時間）で、全職種の平均（約173時間）と大きな差はありません。
            </p>
            <p>年収別の未婚男性の割合は<Link href="/knowledge/income-male-400/" className={link}>年収400万円の男性と結婚</Link>のページで紹介しています。</p>
            <p className={note}>出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 <a href={CHINGIN1_URL} {...ext}>第1表（e-Stat）</a>、職種の区分は<a href={HAYAMI_R8_URL} {...ext}>「令和8年賃金構造基本統計調査 業種別主な職種早見表」（PDF）</a>（令和4年調査の早見表も同じ区分。いずれも2026年12月28日確認）。年収換算額は「きまって支給する現金給与額 × 12 ＋ 年間賞与その他特別給与額」、年間の実労働時間は「（所定内実労働時間数 ＋ 超過実労働時間数）× 12」による当サイトの計算で、1万円未満・10円未満を四捨五入しています。全145職種の平均は労働者数で加重平均した値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>勤務の特徴：深夜業務がある方の割合が高い区分です</h2>
          <div className={body}>
            <p>厚生労働省の令和7年労働安全衛生調査（個人調査）では、働く人自身が勤務形態と深夜業務の有無を回答しています。職種は大分類までの公表で、ビルメンだけの値はありません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>交替制である</th><th className={th}>深夜業務がある</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>輸送・機械運転従事者（職種。ビル設備管理人を含む大分類）</td><td className={td}>23.0%</td><td className={td}>47.3%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>その他の事業サービス業（産業。建物サービス業のほか警備業などを含む）</td><td className={td}>18.7%</td><td className={td}>24.2%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={tdName}>労働者全体</td><td className={td}>22.4%</td><td className={td}>18.9%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              輸送・機械運転従事者の47.3%に深夜業務があり、労働者全体の約2.5倍です。ただし、この大分類の多くはトラック・バスなどの運転者で、ビル設備の仕事に限った割合ではありません。宿直（泊まり勤務）の有無や回数を職種別に集計した公的統計は確認できませんでした。実際の勤務の組み方は、建物の用途や勤務先によって異なります。
            </p>
            <p className={note}>出典：厚生労働省「令和7年労働安全衛生調査（実態調査）」個人調査 <a href={ANZEN5_URL} {...ext}>第00-05表</a>・<a href={ANZEN6_URL} {...ext}>第00-06表（e-Stat）</a>（2026年12月28日確認）。標本調査のため、細かい区分の値には誤差が含まれます。産業「その他の事業サービス業」は日本標準産業分類の中分類で、建物サービス業だけの値は公表されていません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>建築物環境衛生管理技術者（ビル管理士）の選任が必要な建物</h2>
          <div className={body}>
            <p>
              ビルメンの仕事に関係する資格のうち、建築物環境衛生管理技術者は法律で選任が定められています。建築物における衛生的環境の確保に関する法律（建築物衛生法）第6条は、「特定建築物」の所有者等に対し、建築物環境衛生管理技術者免状を有する者のうちから建築物環境衛生管理技術者を選任するよう定めています。
            </p>
            <p>
              特定建築物は、同法施行令第1条で、興行場・百貨店・店舗・事務所・学校（学校教育法第1条の学校等を除く）・旅館などの用途に使う部分の延べ面積が3,000平方メートル以上の建築物（学校教育法第1条の学校等の専用建築物は8,000平方メートル以上）とされています。これに当たらない建物では、この資格の選任義務はありません。資格を持つ方の人数や、資格による賃金の差を示す公的統計は確認できませんでした。
            </p>
            <p className={note}>出典：e-Gov 法令検索<a href={BIRU_LAW_URL} {...ext}>「建築物における衛生的環境の確保に関する法律」</a>第2条・第6条（令和7年6月1日施行の版）、<a href={BIRU_REI_URL} {...ext}>「同法施行令」</a>第1条（令和7年4月16日施行の版）（いずれも2026年12月28日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所の活動と勤務の予定の関係</h2>
          <div className={body}>
            <p>
              宿直や夜間の勤務がある方が結婚相談所を利用する場合、注意が必要なのはお見合いの日程です。成立したお見合いを取りやめる場合の扱い（キャンセル料の有無や金額）は相談所ごとに異なるため、入会前に確認しておくと安心です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>勤務表が確定してから申し込む</strong>：勤務表が出る時期を担当者に伝え、確定した休日だけをお見合いの候補日にすると、日程変更を避けやすくなります。</li>
              <li><strong>オンラインのお見合いを選択肢に入れる</strong>：移動時間が不要なため、宿直明けや短い休日でも日程を組みやすくなります。対応の有無は相談所と相手によって異なります。</li>
              <li><strong>勤務の特徴をプロフィールで伝える</strong>：宿直の頻度や平日休みの曜日を伝えておくと、相手が交際後の生活を想像しやすくなります。</li>
            </ul>
            <p>
              平日休みの方の活動方法は<Link href="/knowledge/heijitsu-yasumi/" className={link}>平日休みの婚活</Link>、交替制勤務の方は<Link href="/knowledge/koujou/" className={link}>工場勤務の出会い</Link>、お見合いを取りやめる場合の費用は<Link href="/knowledge/omiai-cancel/" className={link}>お見合いのキャンセル料</Link>、オンラインで活動できる相談所は<Link href="/compare/online/" className={link}>オンライン結婚相談所の比較</Link>のページでご確認いただけます。
            </p>
            <p className={note}>各相談所の運用は異なります。ご利用前に、公式サイトにて最新情報をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>民間の結婚相談所の費用</h2>
          <div className={body}>
            <p>
              当サイトが公式サイトで料金を確認した24社のうち、入会時の費用・月会費・成婚料の3項目を公表している22社では、1年総額は125,400円〜807,400円、中央値は399,200円です（入会時の支払い ＋ 月会費12か月分 ＋ 成婚料、税込）。最も低い125,400円のスマリッジは、2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。同社を除くと、最も低いのはセブン結婚相談所の177,400円です。
            </p>
            <p>各社の内訳は<Link href="/knowledge/cost/" className={link}>結婚相談所の料金</Link>のページに掲載しています。</p>
            <p className={note}>出典：各社公式サイトの料金表をもとにした当サイトの集計（2026年12月28日時点の掲載値。各社の確認日と内訳は<Link href="/knowledge/cost/" className="underline">料金のページ</Link>に記載）。複数のコースがある場合は下限の金額で計算しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li>ビル設備管理人（ビルメン）だけに限った未婚率は、国勢調査の公表表では確認できませんでした。このページの未婚率は、クレーン・建設機械の運転者や発電員などを含む中分類「定置・建設機械運転従事者」の値です。</li>
              <li>ビル設備管理人だけの賃金は、賃金構造基本統計調査では公表されていません。年収換算額は、ビル設備管理人以外の定置機械・建設機械の運転の仕事も含む「その他の定置・建設機械運転従事者」の値です。</li>
              <li>ビルメンの宿直の回数、休日の曜日、1つの建物に常駐する人数を集計した公的統計は確認できませんでした。</li>
              <li>電気主任技術者・建築物環境衛生管理技術者などの資格の有無と、年収や未婚率との関係を示す公的統計は確認できませんでした。</li>
              <li>ビルメンの方の交際相手の有無や、「出会いがない」と感じる割合を集計した公的統計は確認できませんでした。職場の男女比や勤務の特徴が出会いに影響しているという説明は、統計の値から当サイトが推測したものです。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/truck-driver/" className={pill}>トラック運転手の結婚</Link>
            <Link href="/knowledge/koujou/" className={pill}>工場勤務の出会い</Link>
            <Link href="/knowledge/heijitsu-yasumi/" className={pill}>平日休みの婚活</Link>
            <Link href="/knowledge/engineer/" className={pill}>エンジニアの婚活</Link>
            <Link href="/knowledge/income-male-400/" className={pill}>年収400万円の男性と結婚</Link>
            <Link href="/knowledge/omiai-cancel/" className={pill}>お見合いのキャンセル料</Link>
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

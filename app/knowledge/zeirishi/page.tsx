import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記（2026-12-11 確認）。
// ・税理士の就業者数・男女・年齢・平均年齢：令和2年国勢調査 抽出詳細集計 第9-1表（職業小分類「182 税理士」・全国）
// ・従業上の地位：同 第10表（職業小分類「182 税理士」・全国）
// ・未婚者の割合：同 第7表（総数・未婚・配偶関係「不詳」）。分母は総数−配偶関係不詳。配偶関係×職業は中分類「18 経営・金融・保険専門職業従事者」まで（公認会計士・社会保険労務士等を含む）。割合は当サイトによる計算。
// ・税理士登録者数（令和8年11月末日現在）：日本税理士会連合会「税理士登録者数」
// ・税理士試験の受験者数・合格者数、登録者の資格別内訳（2025年3月31日現在）：国税庁 税務統計 結果表 1104「税理士」（e-Stat、2024年度、2026-06-26公開）
// ・賃金：令和7年賃金構造基本統計調査（職種）第1表「公認会計士，税理士」。年収の目安は当サイトによる計算。
// ・申告期限：所得税法第120条、相続税法第27条・第28条、法人税法第74条、租税特別措置法第86条の4、国税通則法第10条第2項（e-Gov法令検索）
// ・資格・登録：税理士法第3条・第18条（e-Gov法令検索）
// ・国税庁ホームページは2026年12月9日から停止中のため、税理士試験の男女別・年齢別の合格者数は確認できていない。

const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const CENSUS_T9_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266820&fileKind=0";
const CENSUS_T10_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266822&fileKind=0";
const CENSUS_T7_ALL_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266803&fileKind=0";
const CENSUS_T7_MIKON_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266818&fileKind=0";
const CENSUS_T7_FUSHO_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266805&fileKind=0";
const NICHIZEIREN_URL = "https://www.nichizeiren.or.jp/cpta/about/enrollment/";
const NTA_STAT_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040466422&fileKind=0";
const WAGE_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4";
const ZEIRISHI_LAW_URL = "https://laws.e-gov.go.jp/law/326AC1000000237";
const INCOME_TAX_LAW_URL = "https://laws.e-gov.go.jp/law/340AC0000000033";
const INHERIT_TAX_LAW_URL = "https://laws.e-gov.go.jp/law/325AC0000000073";
const CORP_TAX_LAW_URL = "https://laws.e-gov.go.jp/law/340AC0000000034";
const SPECIAL_TAX_LAW_URL = "https://laws.e-gov.go.jp/law/332AC0000000026";
const GENERAL_TAX_LAW_URL = "https://laws.e-gov.go.jp/law/337AC0000000066";

const byAge = [
  { age: "20〜29歳", all: "1,400人", m: "970人", f: "430人", fr: "30.7%" },
  { age: "30〜39歳", all: "5,290人", m: "4,280人", f: "1,000人", fr: "18.9%" },
  { age: "40〜49歳", all: "13,130人", m: "10,220人", f: "2,910人", fr: "22.2%" },
  { age: "50〜59歳", all: "11,210人", m: "8,450人", f: "2,760人", fr: "24.6%" },
  { age: "60〜69歳", all: "16,050人", m: "13,910人", f: "2,150人", fr: "13.4%" },
  { age: "70歳以上", all: "16,780人", m: "15,790人", f: "980人", fr: "5.8%" },
  { age: "総数", all: "63,850人", m: "53,630人", f: "10,220人", fr: "16.0%" },
];

const byStatus = [
  { item: "雇人のある業主", all: "24,110人", m: "21,820人", f: "2,300人" },
  { item: "雇人のない業主", all: "17,530人", m: "14,490人", f: "3,040人" },
  { item: "役員", all: "8,580人", m: "7,470人", f: "1,110人" },
  { item: "雇用者", all: "13,440人", m: "9,710人", f: "3,730人" },
  { item: "従業上の地位「不詳」", all: "190人", m: "150人", f: "40人" },
];

const mikon = [
  { age: "30〜34歳", m18: "31.5%", mAll: "45.7%", f18: "46.5%", fAll: "41.8%" },
  { age: "35〜39歳", m18: "20.8%", mAll: "32.2%", f18: "29.1%", fAll: "27.8%" },
  { age: "40〜44歳", m18: "16.4%", mAll: "26.6%", f18: "24.6%", fAll: "21.5%" },
];

const deadlines = [
  { item: "贈与税の申告", period: "贈与を受けた年の翌年2月1日〜3月15日", law: "相続税法第28条第1項" },
  { item: "所得税の確定申告", period: "翌年2月16日〜3月15日（第三期）", law: "所得税法第120条第1項" },
  { item: "個人事業者の消費税の確定申告", period: "翌年3月31日まで", law: "租税特別措置法第86条の4第1項" },
  { item: "法人税の確定申告", period: "各事業年度終了の日の翌日から2か月以内", law: "法人税法第74条第1項" },
  { item: "相続税の申告", period: "相続の開始があったことを知った日の翌日から10か月以内", law: "相続税法第27条第1項" },
];

export const metadata: Metadata = {
  title: "税理士との婚活｜働く税理士の女性は16.0%・平均年齢59.0歳、確定申告期の繁忙期を統計と法令で確認",
  description:
    "令和2年国勢調査では職業が税理士の就業者は63,850人、うち女性は10,220人（16.0%）、平均年齢は59.0歳です。登録者数、税理士試験の受験者数、令和7年賃金構造基本統計調査の賃金、確定申告期限などの繁忙期と、婚活で確認したい点を一次資料で整理しています。",
  alternates: { canonical: "/knowledge/zeirishi/" },
};

const faqs = [
  {
    q: "税理士は全国に何人いますか？女性の割合はどのくらいですか？",
    a: "日本税理士会連合会によると、税理士登録者数は令和8年11月末日現在で82,756人です。同会のページには男女別の人数は掲載されていません。令和2年国勢調査（抽出詳細集計）で職業が「税理士」に分類された就業者は63,850人で、うち男性53,630人、女性10,220人です。女性の割合は16.0%です（当サイトによる計算）。",
  },
  {
    q: "税理士の年齢層は高いのですか？",
    a: "令和2年国勢調査では、税理士の就業者の平均年齢は59.0歳（男性60.1歳、女性53.2歳）です。60歳以上が全体の約5割を占め、30〜39歳は5,290人（8.3%）です。女性の割合は20〜29歳で30.7%、30〜39歳で18.9%と、60歳以上より高くなっています（割合は当サイトによる計算）。",
  },
  {
    q: "税理士が忙しい時期はいつですか？",
    a: "法令上、贈与税の申告は翌年2月1日〜3月15日、所得税の確定申告は翌年2月16日〜3月15日、個人事業者の消費税の確定申告は翌年3月31日までと定められており、2月〜3月に個人の申告期限が集中します。法人税の確定申告は事業年度終了の日の翌日から2か月以内のため、顧問先の決算月によって忙しい時期が変わります。実際の繁忙の程度は勤務先や担当業務によって異なるため、お相手にご確認ください。",
  },
  {
    q: "税理士の未婚率はわかりますか？",
    a: "令和2年国勢調査の抽出詳細集計で配偶関係と職業を組み合わせた表は、職業中分類「経営・金融・保険専門職業従事者」（公認会計士・社会保険労務士なども含む区分）までのため、税理士だけの未婚率は算出していません。参考までに、この中分類の就業者に占める未婚者の割合は、男性30〜34歳で31.5%、35〜39歳で20.8%で、同年代の男性就業者全体（45.7%、32.2%）より低くなっています（配偶関係が不詳の人を除いて当サイトが計算）。",
  },
  {
    q: "税理士と出会える結婚相談所はありますか？",
    a: "当サイトの相談所データベースには、店舗名に「税理士」を含む相談所は掲載されていません（2026年12月11日確認）。また、各社の会員に税理士がどの程度在籍しているかも確認できていません。無料相談の際に、希望する職業の会員がどの程度いるか、職業や資格をどのような書類で確認しているかを直接お問い合わせいただくことをおすすめします。",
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
  headline: "税理士との婚活｜税理士の人数・男女比・年齢、働き方と賃金、確定申告期の繁忙期",
  description: "令和2年国勢調査の税理士の就業者数・男女別・年齢・従業上の地位、日本税理士会連合会の登録者数、国税庁の税理士試験の受験者数、令和7年賃金構造基本統計調査の賃金、申告期限の法令を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/zeirishi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "税理士との婚活", item: "https://mu-su-bi-ba.com/knowledge/zeirishi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeZeirishi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "税理士との婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          税理士との婚活｜税理士の人数・男女比・年齢、働き方と賃金、確定申告期の繁忙期
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月11日（人数は同日に令和2年国勢調査・日本税理士会連合会・国税庁の税務統計、賃金は令和7年賃金構造基本統計調査、申告期限はe-Gov法令検索で確認。割合と年収の目安は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />税理士は男性が約8割強で、年齢層は高めです。結婚を考える際は、2〜3月の繁忙期と働き方（開業か勤務か）を確認しておくことをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>税理士登録者数は<strong>82,756人</strong>です（令和8年11月末日現在・日本税理士会連合会）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査で職業が税理士の就業者は63,850人で、<strong>女性は10,220人（16.0%）</strong>、平均年齢は59.0歳です。30〜39歳は5,290人で、この年代の女性の割合は18.9%です（割合は当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>税理士の就業者の<strong>65.2%は業主（開業している人）</strong>で、雇用者は21.0%、役員は13.4%です（当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>法令上、<strong>2月1日〜3月31日</strong>に贈与税・所得税・個人事業者の消費税の申告期限が集中します（相続税法第28条、所得税法第120条、租税特別措置法第86条の4）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">税理士の人数と男女・年齢の内訳</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              税理士になるには、税理士となる資格を有する者が税理士名簿に登録を受ける必要があります（税理士法第18条）。日本税理士会連合会によると、税理士登録者数は令和8年11月末日現在で82,756人です。同会のページでは税理士会別の人数が掲載されており、東京税理士会（24,863人）と近畿税理士会（15,695人）で全体の約5割を占めます（当サイトによる計算）。
            </p>
            <p>
              登録者の男女別・年齢別の人数は同会の公開ページでは確認できなかったため、本ページでは国勢調査の結果を使います。令和2年国勢調査（抽出詳細集計）で、職業が「税理士」に分類された就業者の年齢階級別・男女別の人数は下表のとおりです。国勢調査は本人の回答にもとづく職業分類で、登録者数とは対象も時点も異なる点にご留意ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢階級</th><th className={th}>総数</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>女性の割合（当サイト計算）</th></tr></thead>
                <tbody>
                  {byAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.all}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td><td className={td}>{r.fr}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年齢階級は、統計表の5歳階級を当サイトが10歳ごとに合算したものです。統計表は1の位を四捨五入して10人単位で表章されているため、合計は総数と一致しない場合があります。
            </p>
            <p>
              平均年齢は59.0歳（男性60.1歳、女性53.2歳）で、60歳以上が32,830人と全体の約5割を占めます。一方で、女性の割合は20〜29歳で30.7%、30〜39歳で18.9%、40〜49歳で22.2%と、60歳以上（13.4%・5.8%）より高くなっています。婚活の対象となりやすい30〜39歳の税理士は、男性4,280人、女性1,000人です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={NICHIZEIREN_URL} target="_blank" rel="noopener noreferrer" className="underline">日本税理士会連合会「税理士登録者数」</a>（令和8年11月末日現在）、<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」第9-1表 男女，年齢（5歳階級），職業（小分類）別就業者数…及び平均年齢</a>（職業小分類「182 税理士」・全国）、<a href={ZEIRISHI_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">税理士法（e-Gov法令検索）</a> 第18条（いずれも2026年12月11日確認）。割合・10歳階級の人数は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">働き方：開業している人が約3分の2</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              同じ国勢調査で、税理士の就業者を従業上の地位別にみると次のとおりです。「業主」は自分で事業を営む人、「雇用者」は会社や事務所に雇われて働く人を指します。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>従業上の地位</th><th className={th}>総数</th><th className={th}>男性</th><th className={th}>女性</th></tr></thead>
                <tbody>
                  {byStatus.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.all}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              業主（雇人のある業主と雇人のない業主の合計）は41,640人で、全体の65.2%です。男性では67.7%、女性では52.3%が業主で、女性は雇用者の割合（36.5%）が男性（18.1%）より高くなっています（いずれも当サイトによる計算）。
            </p>
            <p>
              開業している税理士の場合、勤務時間や休日、収入は事務所の規模や顧問先の数によって大きく異なると考えられます。交際の段階で、開業か勤務か、事務所の承継や独立の予定があるかを確認しておくと、結婚後の生活設計を具体的に考えやすくなります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_T10_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」第10表 男女，従業上の地位，職業（小分類）別就業者数</a>（職業小分類「182 税理士」・全国、2026年12月11日確認）。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">税理士になる道筋と税理士試験の状況</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              税理士法第3条は、税理士となる資格を有する者として、税理士試験の合格者、試験科目の全部を免除された者、弁護士、公認会計士を定めています。試験合格者と全科目免除者は、租税または会計に関する事務に通算2年以上従事したことも必要です。
            </p>
            <p>
              国税庁の税務統計によると、2025年3月31日現在の税理士登録者81,696人の内訳は、最終科目が試験合格による者34,594人（42.3%）、最終科目が試験免除による者33,379人（40.9%）、公認会計士11,587人（14.2%）、特別試験合格者1,380人（1.7%）、弁護士755人などです（割合は当サイトによる計算）。
            </p>
            <p>
              2024年（第74回）の税理士試験の受験者数は34,757人で、5科目に到達した人は578人、一部科目の合格者は5,184人でした。税理士試験は科目ごとに合格を積み重ねる仕組みのため、資格の取得までに複数年かかる人も多いと考えられます。お相手が受験中の場合は、試験の時期や勉強時間の確保について話し合っておくと安心です。
            </p>
            <p>
              なお、税理士試験の男女別・年齢別の合格者数は国税庁ホームページで公表されていますが、同ホームページが2026年12月9日から一時停止しているため、本ページでは確認できていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ZEIRISHI_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">税理士法（e-Gov法令検索）</a> 第3条、<a href={NTA_STAT_URL} target="_blank" rel="noopener noreferrer" className="underline">国税庁 税務統計「税理士」（(1)税理士試験の受験・合格者数、(2)税理士登録者数）</a>（政府統計の総合窓口 e-Stat、2024年度分・2026年6月26日公開）（いずれも2026年12月11日確認）。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">賃金（雇われて働く公認会計士・税理士）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の令和7年賃金構造基本統計調査では、税理士は公認会計士と合わせた職種「公認会計士，税理士」として集計されています。対象は常用労働者10人以上の企業に雇われている一般労働者で、開業している税理士は含まれません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>平均年齢</th><th className={th}>きまって支給する現金給与額（月）</th><th className={th}>年間賞与その他特別給与額</th><th className={th}>年収の目安（当サイト計算）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>男女計</td><td className={td}>42.2歳</td><td className={td}>57万1,300円</td><td className={td}>125万2,500円</td><td className={td}>約811万円</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>男性</td><td className={td}>41.5歳</td><td className={td}>59万7,700円</td><td className={td}>133万8,700円</td><td className={td}>約851万円</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>女性</td><td className={td}>44.0歳</td><td className={td}>49万2,800円</td><td className={td}>99万6,200円</td><td className={td}>約691万円</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              年収の目安は「きまって支給する現金給与額×12か月＋年間賞与その他特別給与額」で当サイトが計算したもので、税・社会保険料を差し引く前の額です。公認会計士を含む職種の平均値であり、税理士だけの賃金ではありません。開業している税理士の所得は、この統計からはわかりません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={WAGE_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和7年賃金構造基本統計調査」（職種）第1表 職種（小分類）、性別きまって支給する現金給与額、所定内給与額及び年間賞与その他特別給与額（産業計）</a>（企業規模計（10人以上）、2026年12月11日確認）。年収の目安は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">繁忙期：法令で定められた主な申告期限</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              税理士の業務量は、顧問先の申告期限に左右されると考えられます。主な税目の申告期限は、法令で次のとおり定められています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>申告の種類</th><th className={th}>期限・期間</th><th className={th}>根拠</th></tr></thead>
                <tbody>
                  {deadlines.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.item}</td><td className={td}>{r.period}</td><td className={td}>{r.law}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              個人の申告期限は2月から3月末に集中しています。期限が日曜日・祝日などの休日にあたる場合は、その翌日が期限とみなされます（国税通則法第10条第2項）。法人税の申告期限は事業年度ごとに決まるため、たとえば3月決算の顧問先が多い事務所では5月に申告が集中することになります。
            </p>
            <p>
              結婚式や新婚旅行、引越しなどの予定を立てる際は、2月〜3月を避けるかどうか、お相手の担当業務（個人・法人・相続など）に応じて忙しい時期を事前に確認しておくことをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={INCOME_TAX_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">所得税法</a> 第120条、<a href={INHERIT_TAX_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">相続税法</a> 第27条・第28条、<a href={CORP_TAX_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">法人税法</a> 第74条、<a href={SPECIAL_TAX_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">租税特別措置法</a> 第86条の4、<a href={GENERAL_TAX_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">国税通則法</a> 第10条第2項（いずれもe-Gov法令検索、2026年12月11日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">税理士の未婚率について（公表統計で確認できる範囲）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の抽出詳細集計では、配偶関係と職業を組み合わせた表の職業区分は中分類までです。税理士は中分類「経営・金融・保険専門職業従事者」（就業者190,400人）に含まれ、税理士はそのうち63,850人（33.5%）です。この区分には公認会計士・社会保険労務士・金融や保険の専門職なども含まれるため、税理士だけの未婚率は算出していません。
            </p>
            <p>
              参考として、この中分類の就業者に占める未婚者の割合を、同年代の就業者全体と比べたものが下表です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性（経営・金融・保険専門職業）</th><th className={th}>男性（就業者全体）</th><th className={th}>女性（経営・金融・保険専門職業）</th><th className={th}>女性（就業者全体）</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.m18}</td><td className={td}>{r.mAll}</td><td className={td}>{r.f18}</td><td className={td}>{r.fAll}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              割合は、配偶関係が不詳の人を除いた就業者数に占める未婚者の割合として当サイトが計算したものです。男性は30代・40代前半のいずれの年齢でも就業者全体より未婚者の割合が低く、女性は就業者全体よりやや高くなっています。ただし、税理士以外の職業を含む区分の値であり、税理士の傾向を直接示すものではありません。
            </p>
            <p>
              年齢別の未婚率や平均初婚年齢は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と年齢別の未婚率</Link>のページで、年収の高い男性の結婚経験の統計は<Link href="/knowledge/income-male-1000/" className="text-[#A08447] underline">年収1000万円の男性と婚活</Link>のページで紹介しています。同じく資格職の統計をまとめた<Link href="/knowledge/ishi/" className="text-[#A08447] underline">医者（医師）との婚活</Link>のページもあわせてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（<a href={CENSUS_T7_ALL_URL} target="_blank" rel="noopener noreferrer" className="underline">総数</a>・<a href={CENSUS_T7_MIKON_URL} target="_blank" rel="noopener noreferrer" className="underline">未婚</a>・<a href={CENSUS_T7_FUSHO_URL} target="_blank" rel="noopener noreferrer" className="underline">配偶関係「不詳」</a>）、第9-1表（いずれも2026年12月11日確認）。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">税理士との婚活で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>確認したいこと</th><th className={th}>理由（本ページの統計・法令との関係）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>開業か勤務か、今後の独立・承継の予定</td><td className={td}>税理士の就業者の65.2%は業主で、勤務か開業かによって収入の安定性や働き方が異なるため</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2月〜3月、決算月前後の働き方</td><td className={td}>個人の申告期限が2月〜3月末に集中し、法人の申告期限は顧問先の決算月で決まるため</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>資格の取得状況（登録済みか受験中か）</td><td className={td}>税理士試験は科目ごとの合格を積み重ねる仕組みで、受験期間中は勉強時間の確保が必要になるため</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>勤務地・事務所の所在地</td><td className={td}>登録者は東京・近畿の税理士会で約5割を占め、地域によって人数に差があるため</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              これらは統計や法令から考えられる一般的な確認事項です。実際の働き方は人によって異なるため、交際の段階でお相手と率直に話し合うことをおすすめします。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">税理士との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成）には、店舗名に「税理士」を含む相談所は掲載されていません（2026年12月11日確認）。結婚相談所の会員に税理士がどの程度在籍しているかについても、当サイトでは各社の会員構成を確認できていません。
            </p>
            <p>
              税理士との出会いを希望される場合は、無料相談の際に、希望する職業の会員がどの程度いるか、職業や資格をどのような書類で確認しているかを質問することをおすすめします。相談所の選び方は<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">タイプ別の選び方</Link>、料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">医者（医師）との婚活</Link>
            <Link href="/knowledge/income-male-1000/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収1000万円の男性と婚活</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/keisatsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">警察官とのお見合い・婚活</Link>
            <Link href="/knowledge/kyouin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">教員の結婚と婚活</Link>
            <Link href="/knowledge/hoikushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">保育士の結婚と婚活</Link>
            <Link href="/knowledge/nouka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">農家の結婚と婚活</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/kaikeishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">会計士との婚活</Link>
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

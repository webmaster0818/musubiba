import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記（2026-12-10 確認）。
// ・就業看護師・准看護師の人数、男女別、年次推移、就業場所別、雇用形態別、年齢階級別：
//   厚生労働省「令和６年衛生行政報告例（就業医療関係者）の概況」結果の概要 1（kekka1.pdf）表1・表2・図1・表3（令和6年末現在、2025年7月29日公表）
// ・夜勤形態、夜勤時間、一般病棟の夜勤状況：日本看護協会「2025年 病院看護実態調査 報告書」（調査研究報告No.102）表52・表53・表55・表60
// ・夫婦が知り合ったきっかけ：国立社会保障・人口問題研究所「第16回出生動向基本調査 結果の概要」図表5-3
// ・40歳未満の割合、看護師と准看護師の合計、男性看護師の増加倍率、就業場所「上記以外」の合算は当サイトによる計算。
// ・令和2年国勢調査は、看護師単独の職業×配偶関係の公表統計表を確認できなかったため、未婚率は掲載していない。

const MHLW_PAGE_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/eisei/24/";
const MHLW_KEKKA_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/eisei/24/dl/kekka1.pdf";
const JNA_REPORT_URL = "https://www.nurse.or.jp/nursing/assets/102.pdf";
const JNA_LIST_URL = "https://www.nurse.or.jp/nursing/statistics_publication/publication/research/index.html";
const IPSS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou16/doukou16_gaiyo.asp";
const IPSS_GAIYO_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou16/JNFS16gaiyo.pdf";

const trend = [
  { year: "2014年末", total: "1,086,779人", male: "73,968人", ratio: "6.8%" },
  { year: "2016年末", total: "1,149,397人", male: "84,193人", ratio: "7.3%" },
  { year: "2018年末", total: "1,218,606人", male: "95,155人", ratio: "7.8%" },
  { year: "2020年末", total: "1,280,911人", male: "104,365人", ratio: "8.1%" },
  { year: "2022年末", total: "1,311,687人", male: "112,164人", ratio: "8.6%" },
  { year: "2024年末", total: "1,363,142人", male: "118,068人", ratio: "8.7%" },
];

const ages = [
  { age: "25歳未満", n: "112,853人", r: "8.3%", jn: "4,616人", jr: "2.0%" },
  { age: "25〜29歳", n: "177,515人", r: "13.0%", jn: "5,768人", jr: "2.5%" },
  { age: "30〜34歳", n: "147,911人", r: "10.9%", jn: "7,670人", jr: "3.3%" },
  { age: "35〜39歳", n: "139,445人", r: "10.2%", jn: "11,306人", jr: "4.9%" },
  { age: "40〜44歳", n: "162,129人", r: "11.9%", jn: "19,757人", jr: "8.5%" },
  { age: "45〜49歳", n: "186,529人", r: "13.7%", jn: "29,981人", jr: "12.9%" },
  { age: "50〜54歳", n: "164,077人", r: "12.0%", jn: "33,254人", jr: "14.3%" },
  { age: "55〜59歳", n: "129,202人", r: "9.5%", jn: "37,959人", jr: "16.3%" },
  { age: "60〜64歳", n: "84,049人", r: "6.2%", jn: "38,397人", jr: "16.5%" },
  { age: "65歳以上", n: "59,432人", r: "4.4%", jn: "44,314人", jr: "19.0%" },
];

const places = [
  { place: "病院", n: "895,944人", r: "65.7%" },
  { place: "診療所", n: "194,665人", r: "14.3%" },
  { place: "介護保険施設等", n: "107,984人", r: "7.9%" },
  { place: "訪問看護ステーション", n: "91,022人", r: "6.7%" },
  { place: "社会福祉施設", n: "28,093人", r: "2.1%" },
  { place: "看護師等学校養成所又は研究機関", n: "16,790人", r: "1.2%" },
  { place: "市区町村", n: "8,035人", r: "0.6%" },
  { place: "事業所", n: "5,879人", r: "0.4%" },
  { place: "上記以外（助産所・保健所・都道府県・その他の合計。当サイト計算）", n: "14,730人", r: "1.1%" },
];

const meet = [
  { name: "友人・兄弟姉妹を通じて", a: "27.0%", b: "25.9%" },
  { name: "職場や仕事で", a: "28.2%", b: "21.4%" },
  { name: "学校で", a: "14.2%", b: "14.1%" },
  { name: "ネット（SNS・アプリ等）で", a: "6.0%", b: "13.6%" },
  { name: "見合い結婚（見合い・結婚相談所）", a: "8.6%", b: "9.0%" },
  { name: "街なかや旅先で", a: "4.9%", b: "5.8%" },
  { name: "サークル・クラブ・習いごとで", a: "4.7%", b: "4.5%" },
  { name: "アルバイトで", a: "4.1%", b: "4.0%" },
  { name: "幼なじみ・隣人", a: "1.2%", b: "1.3%" },
];

export const metadata: Metadata = {
  title: "看護師に出会いがない理由を統計で確認｜女性が91.3%、病院の66.0%は夜勤16時間以上の二交代制",
  description:
    "就業看護師136万3,142人のうち女性は91.3%、65.7%が病院で働いています（令和6年末・厚生労働省）。病院の66.0%では夜勤1回16時間以上の二交代制が中心です（日本看護協会2025年調査）。夫婦が出会ったきっかけの統計とあわせて、看護師の出会いの経路を整理しています。",
  alternates: { canonical: "/knowledge/kangoshi/" },
};

const faqs = [
  {
    q: "看護師の男女比はどのくらいですか？",
    a: "厚生労働省「令和６年衛生行政報告例（就業医療関係者）」によると、2024年末現在の就業看護師は1,363,142人で、男性は118,068人（8.7%）、女性は1,245,074人（91.3%）です。准看護師は233,022人のうち男性が17,691人（7.6%）です。男性看護師は2014年末の73,968人から増えており、10年で約1.6倍になっています（倍率は当サイトによる計算）。",
  },
  {
    q: "看護師の夜勤はどのような形が多いのですか？",
    a: "日本看護協会「2025年 病院看護実態調査」（有効回答3,502病院）では、最も多くの看護職員に適用されている夜勤形態は「二交代制（夜勤1回あたり16時間以上）」が66.0%、「三交代制（変則含む）」が16.6%、「二交代制（夜勤1回あたり16時間未満）」が14.3%でした。二交代制の最も長い夜勤帯の平均は16.2時間（休憩時間を含む）です。勤務の組み方は病院や部署によって異なります。",
  },
  {
    q: "看護師は未婚の人が多いのですか？",
    a: "当サイトでは、令和2年国勢調査の公表統計表から看護師だけを取り出した職業×配偶関係の表を確認できませんでした（中分類の「保健医療従事者」には医師や薬剤師なども含まれます）。そのため、看護師の未婚率が他の職業より高いかどうかは、当サイトでは判断できていません。",
  },
  {
    q: "最近結婚した夫婦は、どのようなきっかけで出会っていますか？",
    a: "国立社会保障・人口問題研究所「第16回出生動向基本調査」（2021年）によると、2018年7月〜2021年6月に結婚した初婚どうしの夫婦では、「友人・兄弟姉妹を通じて」が25.9%、「職場や仕事で」が21.4%、「学校で」が14.1%、「ネットで」が13.6%、見合い・結婚相談所による「見合い結婚」が9.0%でした。この期間は新型コロナウイルス感染拡大期を含むため、報告書は構成割合の変化の読み方に注意を促しています。",
  },
  {
    q: "交代勤務でも結婚相談所で活動できますか？",
    a: "結婚相談所の活動は、入会後にプロフィールを作成し、お相手を探してお見合いを申し込み、日程を調整してお会いするのが一般的な流れです（詳しくは当サイトの「入会から成婚までの流れ」をご覧ください）。お見合いの日時や場所の調整方法、平日や夜間の対応の可否は相談所によって異なるため、勤務表の作成時期とあわせて無料相談で確認することをおすすめします。",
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
  headline: "看護師に出会いがないと感じる理由を統計で確認｜男女比・就業場所・夜勤の実態と夫婦の出会い方",
  description: "令和6年衛生行政報告例（就業医療関係者）の看護師数・男女比・年齢・就業場所、日本看護協会「2025年 病院看護実態調査」の夜勤形態、第16回出生動向基本調査の夫婦が知り合ったきっかけを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kangoshi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "看護師の出会いと婚活", item: "https://mu-su-bi-ba.com/knowledge/kangoshi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeKangoshi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "看護師の出会いと婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          看護師に出会いがないと感じる理由を統計で確認｜男女比・就業場所・夜勤の実態と夫婦の出会い方
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月10日（人数は令和6年末現在の厚生労働省統計、夜勤は日本看護協会の2025年調査、出会いのきっかけは2021年の出生動向基本調査を同日に確認。割合の一部は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />看護師は職場の大半が女性で、夜勤を含む交代勤務が中心です。職場以外の出会いの経路を意識して持つことが一つの方法と考えられます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>就業看護師は<strong>1,363,142人</strong>で、<strong>女性が91.3%</strong>、男性が8.7%です（2024年末現在・厚生労働省「令和６年衛生行政報告例」）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>看護師の<strong>65.7%が病院</strong>で働いています。40歳未満は全体の42.4%です（割合は当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>病院の<strong>66.0%</strong>では、最も多くの看護職員に<strong>夜勤1回16時間以上の二交代制</strong>が適用されています（日本看護協会「2025年 病院看護実態調査」）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>最近結婚した夫婦の出会いは「友人・兄弟姉妹を通じて」25.9%、「職場や仕事で」21.4%、「ネットで」13.6%、「見合い結婚（結婚相談所を含む）」9.0%です（第16回出生動向基本調査・2018年7月〜2021年6月の結婚）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">看護師の人数と男女比（2024年末現在）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省「令和６年衛生行政報告例（就業医療関係者）」によると、2024年末現在の就業看護師は1,363,142人（男性118,068人、女性1,245,074人）で、2022年末から51,455人（3.9%）増えています。就業准看護師は233,022人（男性17,691人、女性215,331人）で、2022年末から21,307人（8.4%）減っています。看護師と准看護師を合わせると1,596,164人で、このうち男性は135,759人（8.5%）です（合計と割合は当サイトによる計算）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年末</th><th className={th}>就業看護師</th><th className={th}>うち男性</th><th className={th}>男性の割合</th></tr></thead>
                <tbody>
                  {trend.map((r) => (
                    <tr key={r.year} className="border-t border-[#E5DCCF]"><td className={td}>{r.year}</td><td className={td}>{r.total}</td><td className={td}>{r.male}</td><td className={td}>{r.ratio}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性看護師は10年間で約1.6倍に増えましたが（倍率は当サイトによる計算）、2024年末でも看護師の9割以上は女性です。看護職どうしの職場では、異性と知り合う機会が限られやすいと考えられます。ただし、病院には医師や医療技術職、事務職など看護職以外の職員も勤務しており、職場の男女比は勤務先によって異なります。
            </p>
            <p>
              雇用形態は、看護師の81.8%（1,115,543人）が正規雇用、17.8%が非正規雇用、0.4%が派遣です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_KEKKA_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和６年衛生行政報告例（就業医療関係者）の概況」結果の概要 1 就業保健師・助産師・看護師・准看護師</a> 表1・図1（各年末現在。2025年7月29日公表、<a href={MHLW_PAGE_URL} target="_blank" rel="noopener noreferrer" className="underline">概況ページ</a>）。2026年12月10日確認。看護師と准看護師の合計・男性の割合・増加倍率は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢構成と働く場所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              看護師の年齢階級別の構成は次のとおりです。最も多いのは45〜49歳（13.7%）で、40歳未満の看護師は577,724人、全体の42.4%です（40歳未満の合計と割合は当サイトによる計算）。准看護師は65歳以上が19.0%で最も多く、看護師とは年齢構成が大きく異なります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>看護師</th><th className={th}>構成割合</th><th className={th}>准看護師</th><th className={th}>構成割合</th></tr></thead>
                <tbody>
                  {ages.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.n}</td><td className={td}>{r.r}</td><td className={td}>{r.jn}</td><td className={td}>{r.jr}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              就業場所別に見ると、看護師の65.7%が病院、14.3%が診療所で働いています（実人員）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>就業場所</th><th className={th}>看護師（実人員）</th><th className={th}>構成割合</th></tr></thead>
                <tbody>
                  {places.map((r) => (
                    <tr key={r.place} className="border-t border-[#E5DCCF]"><td className={td}>{r.place}</td><td className={td}>{r.n}</td><td className={td}>{r.r}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20代の婚活全体の状況は<Link href="/knowledge/20s/" className="text-[#A08447] underline">20代女性の婚活</Link>のページで、国の統計をもとに整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_KEKKA_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和６年衛生行政報告例（就業医療関係者）の概況」結果の概要 1</a> 表2（就業場所別）・表3（年齢階級別）（2024年末現在、2026年12月10日確認）。「介護保険施設等」は介護老人保健施設・介護医療院・指定介護老人福祉施設・居宅サービス事業所・居宅介護支援事業所等です。「上記以外」の人数と割合、40歳未満の合計は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">病院の夜勤・交代制勤務の実態（2025年調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              日本看護協会は全国の病院8,022施設を対象に「病院看護実態調査」を毎年実施しています。2025年調査（2025年10月1日時点、有効回収3,502病院・有効回収率43.7%）の夜勤に関する結果は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>夜勤形態</th><th className={th}>病棟で採用している（複数回答）</th><th className={th}>最も多くの看護職員に適用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>二交代制（夜勤1回あたり16時間以上）</td><td className={td}>78.3%</td><td className={td}>66.0%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>三交代制（変則含む）</td><td className={td}>27.8%</td><td className={td}>16.6%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>二交代制（夜勤1回あたり16時間未満）</td><td className={td}>18.8%</td><td className={td}>14.3%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>その他</td><td className={td}>1.1%</td><td className={td}>0.4%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              二交代制を行っている病院で最も長い夜勤帯は「16時間00分〜16時間59分」が61.2%で最も多く、平均は16.2時間（休憩時間を含む）です。また、一般病棟に勤務する看護職員246,300人（2025年9月分、2,104病院）のうち、ひと月に72時間を超える夜勤を行った人の割合は33.9%、ひと月に一度も夜勤をしていない人の割合は6.7%でした。
            </p>
            <p>
              夜勤明けや休日が週末に固定されない勤務では、決まった曜日や時間帯に開かれる集まりに続けて参加しにくい場合があると考えられます。一方で、平日に休みを取りやすい勤務表であれば、平日の日中に予定を組めるとも考えられます。どちらが当てはまるかは勤務先や部署によって異なります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JNA_REPORT_URL} target="_blank" rel="noopener noreferrer" className="underline">日本看護協会「2025年 病院看護実態調査 報告書」（日本看護協会調査研究報告No.102）</a> 調査概要、表52・表53・表55・表60（<a href={JNA_LIST_URL} target="_blank" rel="noopener noreferrer" className="underline">調査研究報告シリーズ一覧</a>）。2026年12月10日確認。病院単位の回答のため、看護職員一人ひとりの勤務形態の割合ではありません（表60を除く）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">夫婦はどこで出会っているか（第16回出生動向基本調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国立社会保障・人口問題研究所の「第16回出生動向基本調査」（2021年実施）は、初婚どうしの夫婦に知り合ったきっかけをたずねています。結婚した時期別の結果は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>知り合ったきっかけ</th><th className={th}>2015年7月〜2018年6月の結婚</th><th className={th}>2018年7月〜2021年6月の結婚</th></tr></thead>
                <tbody>
                  {meet.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF]"><td className={td}>{r.name}</td><td className={td}>{r.a}</td><td className={td}>{r.b}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2018年7月〜2021年6月の結婚では、「職場や仕事で」が前回調査（2015年）の28.2%から21.4%に下がり、「ネットで」が13.6%、見合い・結婚相談所による「見合い結婚」が9.0%でした。報告書は、この期間に新型コロナウイルスの感染拡大で結婚が減っていたため、構成割合の上昇が必ずしも件数の増加を意味しないと注意を促しています。
            </p>
            <p>
              夫婦の出会いでは「職場や仕事で」が大きな割合を占めてきましたが、看護師は職場の大半が女性であり、交代勤務で勤務時間帯も一定ではありません。そのため、職場以外の経路（友人の紹介、趣味の場、ネット、結婚相談所など）を意識して持つことが、出会いの機会を広げる一つの方法と考えられます。見合い結婚と恋愛結婚の割合の推移は<Link href="/knowledge/miai-renai/" className="text-[#A08447] underline">お見合い結婚と恋愛結婚の割合</Link>で詳しく紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IPSS_GAIYO_URL} target="_blank" rel="noopener noreferrer" className="underline">国立社会保障・人口問題研究所「第16回出生動向基本調査 結果の概要」</a> 図表5-3（対象は結婚持続期間6年未満で、妻が50歳未満で結婚し妻の調査時年齢55歳未満の初婚どうしの夫婦。客体数は2015年7月〜2018年6月の結婚486、2018年7月〜2021年6月の結婚398。「幼なじみ・隣人」は図表の注記の値）、<a href={IPSS_URL} target="_blank" rel="noopener noreferrer" className="underline">調査結果の公表ページ</a>。2026年12月10日確認。職業別の集計ではないため、看護師に限った割合ではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">看護師が結婚相談所を検討する場合に確認したいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相談所では、入会後にプロフィールを登録し、お相手を探してお見合いを申し込み、日程を調整してお会いするのが一般的な流れです。具体的な手順は<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>でまとめています。
            </p>
            <p>
              交代勤務の方は、無料相談の際に次の点を確認しておくと、入会後の活動を計画しやすくなります。
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>お見合いの日時の調整方法（勤務表が出てから日程を決められるか）</li>
              <li>平日・夜間のお見合いや面談に対応しているか、オンラインでの面談ができるか</li>
              <li>お見合いの申し込みや返事に期限がある場合、その日数</li>
              <li>月会費とお見合い料の有無（活動できない月があっても月会費がかかるか）</li>
            </ul>
            <p>
              当サイトでは、看護師の会員数や看護師向けの専用プランについての公的な統計は確認できていません。これらの取り扱いは相談所ごとに異なるため、各社の公式サイトと無料相談でご確認ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kangoshi-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">男性看護師の結婚と未婚率</Link>
            <Link href="/knowledge/miai-renai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/knowledge/20s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">20代女性の婚活</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/jieikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自衛隊員との婚活</Link>
            <Link href="/knowledge/ishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">医者（医師）との婚活</Link>
            <Link href="/knowledge/yakuzaishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">薬剤師の婚活</Link>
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

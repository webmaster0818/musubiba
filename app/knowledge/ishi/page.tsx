import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記（2026-12-10 確認）。
// ・医師数・男女別・前回（令和4年）比較・施設業務の種別：厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計の概況」1 医師 表1（2024年12月31日現在）
// ・医療施設従事医師の性・年齢階級別：同 表2／施設の種別・平均年齢：同 表3／診療科別の構成割合：同 表4／病院・診療所の男女割合：同 表5
// ・令和4年の女性割合（23.6%）は表1の令和4年医師数から当サイトが計算。
// ・時間外・休日労働の上限（A・連携B・B・C-1・C-2水準）：厚生労働省「医師の働き方改革」ページ掲載の「医師の働き方改革概要」PDF
// ・国勢調査（令和2年・抽出詳細集計）の配偶関係×職業のクロスは職業中分類「保健医療従事者」まで。医師単独の未婚率は 令和4年就業構造基本調査 全国編 第25表（statInfId=000040077283・Ｂ121医師・従業者規模総数・従業上の地位総数）から「うち未婚÷総数」で算出（2026-12-27）。

const MHLW_R6_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/index.html";
const MHLW_R6_DOCTOR_PDF = "https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/dl/R06_kekka-1.pdf";
const HK_URL = "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/ishi-hatarakikata_34355.html";
const HK_PDF = "https://www.mhlw.go.jp/content/10800000/001727403.pdf";
const HK_PUBLIC_URL = "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/ishi-hatarakikata_64393.html";
const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";

const total = [
  { item: "総数", n24: "347,772人", r24: "100.0%", n22: "343,275人", diff: "+4,497人（+1.3%）" },
  { item: "男性", n24: "262,801人", r24: "75.6%", n22: "262,136人", diff: "+665人（+0.3%）" },
  { item: "女性", n24: "84,971人", r24: "24.4%", n22: "81,139人", diff: "+3,832人（+4.7%）" },
];

const byAge = [
  { age: "29歳以下", all: "31,639人", m: "19,983人", f: "11,656人", fr: "36.8%" },
  { age: "30〜39歳", all: "67,729人", m: "46,115人", f: "21,614人", fr: "31.9%" },
  { age: "40〜49歳", all: "65,264人", m: "45,245人", f: "20,019人", fr: "30.7%" },
  { age: "50〜59歳", all: "65,939人", m: "50,804人", f: "15,135人", fr: "23.0%" },
  { age: "60〜69歳", all: "60,746人", m: "52,305人", f: "8,441人", fr: "13.9%" },
  { age: "70歳以上", all: "39,775人", m: "35,848人", f: "3,927人", fr: "9.9%" },
  { age: "総数", all: "331,092人", m: "250,300人", f: "80,792人", fr: "24.4%" },
];

const byFacility = [
  { type: "病院（医育機関附属の病院を除く）", n: "161,113人", age: "47.9歳", top: "30〜39歳（36,408人）" },
  { type: "医育機関附属の病院（大学病院など）", n: "58,280人", age: "39.7歳", top: "30〜39歳（24,100人）" },
  { type: "診療所", n: "111,699人", age: "60.1歳", top: "60〜69歳（31,845人）" },
];

const levels = [
  { lv: "一般則（一般の労働者）", reason: "—", cap: "原則360時間・例外720時間" },
  { lv: "A水準", reason: "臨時的に長時間労働が必要な場合の原則的な水準", cap: "960時間" },
  { lv: "連携B水準", reason: "地域医療の確保のため、派遣先の労働時間を通算すると長時間労働となるため", cap: "1,860時間（各院では960時間）" },
  { lv: "B水準", reason: "地域医療の確保のため", cap: "1,860時間" },
  { lv: "C-1水準", reason: "臨床研修・専攻医の研修のため", cap: "1,860時間" },
  { lv: "C-2水準", reason: "高度な技能の修得のため", cap: "1,860時間" },
];

export const metadata: Metadata = {
  title: "医者と婚活｜医師34.8万人のうち女性24.4%、年齢・勤務先の分布と時間外労働の上限（年960時間）",
  description:
    "令和6年医師・歯科医師・薬剤師統計（2024年12月31日現在）では、届出医師数は347,772人、うち女性は84,971人（24.4%）です。年齢・男女別と病院・診療所別の人数、2024年4月に始まった時間外労働の上限規制（A水準は年960時間）を厚生労働省の資料で整理しています。",
  alternates: { canonical: "/knowledge/ishi/" },
};

// 就業構造基本調査 第25表（2022年10月1日現在）。未婚率は当サイト計算
const mikon = [
  { age: "25〜29歳", m: "72.8%", mn: "17,700人／24,300人", f: "75.6%", fn: "11,800人／15,600人", am: "75.1%", af: "70.1%" },
  { age: "30代", m: "30.0%", mn: "15,200人／50,600人", f: "24.2%", fn: "5,600人／23,100人", am: "41.1%", af: "35.3%" },
  { age: "40代", m: "5.3%", mn: "2,600人／49,500人", f: "19.8%", fn: "4,900人／24,700人", am: "26.3%", af: "20.5%" },
  { age: "50代", m: "2.6%", mn: "1,400人／54,800人", f: "15.8%", fn: "2,600人／16,500人", am: "19.8%", af: "15.1%" },
];

const faqs = [
  {
    q: "医師は全国に何人いますか？女性の割合はどのくらいですか？",
    a: "厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計」によると、2024年12月31日現在の届出医師数は347,772人で、男性262,801人（75.6%）、女性84,971人（24.4%）です。前回の2022年と比べると、男性は665人（0.3%）の増加、女性は3,832人（4.7%）の増加でした。",
  },
  {
    q: "若い世代ほど女性の医師が多いのですか？",
    a: "同統計で医療施設（病院・診療所）に従事する医師331,092人を年齢階級別にみると、女性の割合は29歳以下で36.8%、30〜39歳で31.9%、40〜49歳で30.7%と、年齢階級が低いほど高くなっています。60〜69歳では13.9%、70歳以上では9.9%です（いずれも2024年12月31日現在）。",
  },
  {
    q: "医師の残業時間には上限がありますか？",
    a: "2024年4月から、勤務医にも時間外・休日労働の上限規制が適用されています。厚生労働省の資料では、原則的な水準であるA水準の年の上限は960時間、地域医療の確保や研修・技能修得のために指定を受けた連携B・B・C-1・C-2水準は1,860時間（連携B水準は各院では960時間）とされています。一般の労働者の上限（原則360時間・例外720時間）より長い水準である点にご留意ください。お相手に適用される水準は勤務先によって異なります。",
  },
  {
    q: "医師の未婚率はわかりますか？",
    a: "総務省の令和4年就業構造基本調査（2022年10月1日現在）から当サイトが計算すると、医師として働く人の未婚率は、25〜29歳が男性72.8%・女性75.6%、30代が男性30.0%・女性24.2%、40代が男性5.3%・女性19.8%です。30代は、有業者全体（男性41.1%・女性35.3%）より低い水準です（2026年12月27日確認）。標本調査による推計値で、年代別の人数が少ない区分は誤差が大きくなります。",
  },
  {
    q: "医師と出会える結婚相談所はありますか？",
    a: "結婚相談所の会員にどの程度医師がいるかについて、当サイトでは各社の会員構成を確認できていません。会員の職業の内訳は相談所や加盟する連盟によって異なると考えられるため、無料相談の際に、希望する職業の会員がどの程度いるか、職業の確認方法（資格の証明書類の提出の有無など）を直接お問い合わせいただくことをおすすめします。",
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
  headline: "医者と婚活｜医師の人数・男女比・年齢と勤務先の分布、2024年からの時間外労働の上限規制",
  description: "令和6年医師・歯科医師・薬剤師統計（2024年12月31日現在）の医師数・女性の割合・年齢階級別・施設種別の人数と、医師の働き方改革（時間外・休日労働の上限規制）を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-10",
  dateModified: "2026-12-27",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/ishi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "医者（医師）との婚活", item: "https://mu-su-bi-ba.com/knowledge/ishi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeIshi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "医者（医師）との婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          医者（医師）との婚活｜医師の人数・男女比・年齢と勤務先の分布、2024年から始まった時間外労働の上限規制
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月27日（医師の未婚率を同日に追加。人数は2026年12月10日に厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計の概況」、制度は厚生労働省「医師の働き方改革」ページで確認。2022年の女性割合は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />医師は全国に約34.8万人。女性は約4人に1人で、若い世代ほど女性の割合が高くなっています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>届出医師数は<strong>347,772人</strong>。男性262,801人（75.6%）、女性84,971人（24.4%）です（2024年12月31日現在・厚生労働省）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>病院・診療所で働く医師のうち、<strong>30〜39歳は67,729人</strong>で年齢階級別では最も多く、この年代の女性の割合は31.9%です。29歳以下では女性が36.8%を占めます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>平均年齢は大学病院など医育機関附属の病院で39.7歳、それ以外の病院で47.9歳、<strong>診療所で60.1歳</strong>と、勤務先によって年齢構成が大きく異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2024年4月から勤務医の時間外・休日労働に上限が設けられ、原則的なA水準は<strong>年960時間</strong>、地域医療や研修のための特例水準は年1,860時間です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">医師の人数と男女の内訳（2024年12月31日現在）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の「医師・歯科医師・薬剤師統計」は、日本国内に住所があり、医師法第6条第3項にもとづいて届け出た医師を集計した統計です。最新の令和6年（2024年12月31日現在）の結果と、前回の令和4年（2022年）を比べたものが下表です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>2024年</th><th className={th}>構成割合</th><th className={th}>2022年</th><th className={th}>増減</th></tr></thead>
                <tbody>
                  {total.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.n24}</td><td className={td}>{r.r24}</td><td className={td}>{r.n22}</td><td className={td}>{r.diff}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2年間の増加4,497人のうち3,832人が女性で、女性の割合は2022年の23.6%（当サイトによる計算）から2024年の24.4%へ上がっています。人口10万人あたりの医師数は280.9人です。
            </p>
            <p>
              主に従事している施設・業務の種別では、「医療施設（病院・診療所）の従事者」が331,092人で全体の95.2%を占めます。内訳は病院の従事者が219,393人（63.1%）、診療所の従事者が111,699人（32.1%）で、診療所の従事者のうち70,046人は診療所の開設者または法人の代表者です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_R6_DOCTOR_PDF} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計の概況」1 医師 表1 施設・業務の種別にみた医師数</a>（各年12月31日現在）、<a href={MHLW_R6_URL} target="_blank" rel="noopener noreferrer" className="underline">同 統計の概要</a>（いずれも2026年12月10日確認）。2022年の女性割合は同表の2022年の医師数から当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢階級別・男女別の医師数（病院・診療所に従事する医師）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              婚活の対象となりやすい年代を確認するため、医療施設（病院・診療所）に従事する医師331,092人の年齢階級別・男女別の人数を掲載します。女性の割合は、統計に掲載された「性別構成割合」の値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢階級</th><th className={th}>総数</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>女性の割合</th></tr></thead>
                <tbody>
                  {byAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.all}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td><td className={td}>{r.fr}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年齢階級別では30〜39歳が67,729人（20.5%）と最も多く、次いで50〜59歳（65,939人）、40〜49歳（65,264人）です。すべての年齢階級で男性が多数を占めますが、女性の割合は年齢階級が低いほど高く、29歳以下では36.8%です。30〜39歳の女性医師は21,614人、男性医師は46,115人です。
            </p>
            <p>
              なお、主たる診療科の構成割合を性別にみると、男性は内科（20.0%）、整形外科（8.5%）、消化器内科（5.3%）の順、女性は臨床研修医を除くと内科（14.9%）、小児科（8.3%）、皮膚科・眼科（各6.5%）の順に多くなっています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_R6_DOCTOR_PDF} target="_blank" rel="noopener noreferrer" className="underline">同 表2 性、年齢階級別にみた医療施設に従事する医師数、表4 主たる診療科別にみた医療施設に従事する医師数及び平均年齢</a>（2024年12月31日現在、2026年12月10日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">勤務先（病院・大学病院・診療所）別の人数と平均年齢</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>施設の種別</th><th className={th}>医師数</th><th className={th}>平均年齢</th><th className={th}>最も多い年齢階級</th></tr></thead>
                <tbody>
                  {byFacility.map((r) => (
                    <tr key={r.type} className="border-t border-[#E5DCCF]"><td className={td}>{r.type}</td><td className={td}>{r.n}</td><td className={td}>{r.age}</td><td className={td}>{r.top}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              医育機関附属の病院では30〜39歳が41.4%を占め、平均年齢は39.7歳です。一方、診療所の医師は60〜69歳が28.5%、70歳以上が23.8%で、平均年齢は60.1歳です。女性の割合は病院が25.2%、診療所が22.9%です。また、主たる診療科を「臨床研修医」とする医師は18,257人で、平均年齢は27.7歳です。
            </p>
            <p>
              30代・40代の医師は病院に勤務している人が多い一方、勤務の形態や休日の取り方は勤務先・診療科・役職によって異なると考えられます。交際の段階で、お相手の勤務先の種類や今後の勤務の見通し（異動や開業の予定など）を確認しておくと、結婚後の生活を具体的に考えやすくなります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_R6_DOCTOR_PDF} target="_blank" rel="noopener noreferrer" className="underline">同 表3 年齢階級、施設の種別にみた医療施設に従事する医師数及び施設の種別医師の平均年齢、表4、表5 主たる診療科、施設の種別にみた医療施設に従事する医師数及び平均年齢</a>（2024年12月31日現在、2026年12月10日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">医師の働き方改革（2024年4月からの時間外労働の上限規制）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              時間外労働の上限規制は、一般の労働者には2019年（平成31年）4月から適用されていますが、医師には2024年（令和6年）4月から適用されています。厚生労働省の資料では、勤務医の時間外・休日労働の年の上限が次のとおり示されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>水準</th><th className={th}>長時間労働が必要な理由</th><th className={th}>年の上限時間</th></tr></thead>
                <tbody>
                  {levels.map((r) => (
                    <tr key={r.lv} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.lv}</td><td className={td}>{r.reason}</td><td className={td}>{r.cap}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              勤務医の各水準には、追加的健康確保措置として、研修を受けた医師が健康状態を確認する「面接指導」が義務づけられています。勤務間インターバルと代償休息による「休息時間の確保」は、A水準では努力義務、連携B・B・C-1・C-2水準では義務とされています。連携B・B・C水準は、医療機関が都道府県の指定を受けて適用されるものです。
            </p>
            <p>
              年960時間はA水準の上限であり、特例水準では年1,860時間まで認められているため、制度が始まった後も勤務時間は勤務先や担当業務によって差があると考えられます。結婚後の家事・育児の分担を考える際は、お相手の勤務先にどの水準が適用されているか、当直の頻度はどの程度かを話し合っておくことをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HK_URL} target="_blank" rel="noopener noreferrer" className="underline">厚生労働省「医師の働き方改革」</a>、<a href={HK_PDF} target="_blank" rel="noopener noreferrer" className="underline">同ページ掲載「医師の働き方改革概要」（医師に対する時間外・休日労働の上限規制と健康確保措置の適用（2024年4月〜））</a>、<a href={HK_PUBLIC_URL} target="_blank" rel="noopener noreferrer" className="underline">国民のみなさま向け「医師の働き方改革」</a>（いずれも2026年12月10日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">医師の未婚率について（公表統計で確認できる範囲）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              総務省の「令和４年就業構造基本調査」は、職業別に有業者数と未婚の人数を公表しており、「医師」が独立した区分になっています。2022年10月1日現在の数値から未婚率を計算すると、次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3 font-medium text-[#2C2C2C]">年代</th><th className="px-4 py-3 font-medium text-[#2C2C2C]">医師 男性</th><th className="px-4 py-3 font-medium text-[#2C2C2C]">医師 女性</th><th className="px-4 py-3 font-medium text-[#2C2C2C]">有業者全体 男性</th><th className="px-4 py-3 font-medium text-[#2C2C2C]">有業者全体 女性</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF] align-top"><td className="px-4 py-3 text-[#2C2C2C]/75">{r.age}</td><td className="px-4 py-3 text-[#2C2C2C]/75">{r.m}<br /><span className="text-xs">{r.mn}</span></td><td className="px-4 py-3 text-[#2C2C2C]/75">{r.f}<br /><span className="text-xs">{r.fn}</span></td><td className="px-4 py-3 text-[#2C2C2C]/75">{r.am}</td><td className="px-4 py-3 text-[#2C2C2C]/75">{r.af}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              医師の未婚率は、20代後半では有業者全体と大きな差がなく、30代では男女とも全体を下回ります。40代では男性が5.3%まで下がる一方、女性は19.8%で全体（20.5%）に近い水準です。標本調査による推計値のため、人数の少ない区分は目安としてご覧ください。看護師などほかの医療職との比較は<Link href="/knowledge/iryou-jujisha/" className="text-[#A08447] underline">医療従事者の未婚率</Link>のページに掲載しています。
            </p>
            <p>
              なお、令和2年国勢調査の抽出詳細集計にも配偶関係と職業を組み合わせた表がありますが、職業の区分は中分類「保健医療従事者」までで、看護師などの他の職業と合わせた数値になっています。
            </p>
            <p>
              年齢別の未婚率や平均初婚年齢は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と年齢別の未婚率</Link>のページで、年収の高い男性の結婚経験の統計は<Link href="/knowledge/income-male-1000/" className="text-[#A08447] underline">年収1000万円の男性と婚活</Link>のページで紹介しています。医師と同じく勤務の制度が特徴的な職業として、<Link href="/knowledge/jieikan/" className="text-[#A08447] underline">自衛隊員との婚活</Link>のページもあわせてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href="https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077283" target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和４年就業構造基本調査」全国編 第25表（e-Stat）</a>（2026年12月27日確認）。未婚率は「うち未婚」÷「総数」による当サイトの計算で、小さい数字は「未婚の人数／有業者数」です。参照：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（2026年12月10日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">医師との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相談所の会員に医師がどの程度在籍しているかについて、当サイトでは各社の会員構成を確認できていません。会員の職業の内訳は、相談所や加盟する連盟によって異なると考えられます。
            </p>
            <p>
              医師との出会いを希望される場合は、無料相談の際に、希望する職業の会員がどの程度いるか、職業や資格をどのような書類で確認しているかを質問することをおすすめします。料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/income-male-1000/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収1000万円の男性と婚活</Link>
            <Link href="/knowledge/jieikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自衛隊員との婚活</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/iryou-jujisha/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">医療従事者の未婚率と医療職向けの割引</Link>
            <Link href="/knowledge/kangoshi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">看護師の出会いと婚活</Link>
            <Link href="/knowledge/kenshui/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">研修医の婚活</Link>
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

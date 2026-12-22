import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次資料から転記（2026-12-22 確認）。割合・中央値・2年分の合計は当サイトによる計算。
// ・臨床研修医の人数・男女・年齢：厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計」統計表5（主たる診療科×年齢階級）・統計表7（同×性別）、平均年齢は同 結果の概要 表4
//   https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/dl/R06_toukeihyo.pdf 総数18,257＝男11,915＋女6,342。29歳以下15,993・30〜39歳2,016・40〜49歳219・50〜59歳27・70歳以上2。
//   女性6,342÷18,257＝34.7%、15,993÷18,257＝87.6%、29歳以下の医師31,639人に占める割合50.5%（統計表5の構成割合と一致）
// ・採用実績：厚生労働省「令和８年度の臨床研修医の採用実績を公表します」（2026年9月4日） https://www.mhlw.go.jp/content/10803000/001744258.pdf
//   2年分＝令和7年度9,429＋令和8年度9,054＝18,483人（中断・未修了などの増減は含まない目安）
// ・マッチング：医師臨床研修マッチング協議会「令和８年度 研修医マッチングの結果」（2026年10月22日） https://www.mhlw.go.jp/content/10803000/001761255.pdf
// ・2年目研修医の既婚率・配偶者の職業：Nagasaki K, et al. Acad Med. 2026 Jul 1（doi:10.1093/acamed/wvag209・PMID 42384362）の抄録。2,721人中551人が既婚、うち282人の配偶者が医師
// ・一般人口の未婚率：令和7年国勢調査 人口等基本集計【不詳補完値】第4-1表（statInfId=000040506664）全国・国籍総数。未婚÷（総数−配偶関係「不詳」）
// ・勤務時間・年齢・当直：Ono R, et al. JMA J. 2026;9(6):1497-1511（doi:10.31662/jmaj.2026-0273）表1（マッチング前）。割合の分母は無回答を除く人数（2021年5,470人・2024年3,473人）
// ・2022年の平均勤務時間：厚生労働行政推進調査事業「医師の勤務環境把握に関する研究」令和4年度 表11（臨床研修医346人・47時間55分）
//   https://mhlw-grants.niph.go.jp/system/files/download_pdf/2022/202201009A.pdf
// ・上限規制：厚生労働省「医師の働き方改革概要」 https://www.mhlw.go.jp/content/10800000/001727403.pdf
// ・京都府内24病院の処遇：京都府「医師初期臨床研修ガイドブック2026」 https://www.pref.kyoto.jp/drkyoto/resident/file/2026guidebook.pdf（元の行は csv/kyoto_kyuyo.csv）
//   京都大学医学部附属病院は日給表示のため集計から除外（23病院）。京都府立医科大学附属病院の「320,000万円程度」は、同冊子の基礎研究医プログラムの「320,000円程度」と照らして32万円とした
// ・年収の例：高知赤十字病院（令和7年度平均年収）、京都第二赤十字病院（令和5年度実績）、千葉県立病院群（年収例）の各募集要項
// ・専念義務・研修期間：医師法第16条の2・第16条の5、アルバイト：厚生労働省「医師臨床研修に関するQ&A（研修医編）」No.1
// ・休止90日・地域医療4週以上・基幹型1年以上：施行通知（令和6年3月29日一部改正） https://www.mhlw.go.jp/content/10800000/001238728.pdf
// ・修了後の進路：厚生労働省「令和７年臨床研修修了者アンケート調査結果」3ページ。病院の種類が変わる人の下限＝(1,451×27.4%＋1,078×31.7%＋4,370×43.7%)÷6,899＝38.4%
// ・平均交際期間：第17回出生動向基本調査（2025年）図表5-1（見合い1.81年・ネット2.13年・恋愛5.52年）
// ・相談所の入会条件・必要書類：IBJ、IBJメンバーズ、リングベル、マリッジプロの公式ページ

const TOUKEI_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/dl/R06_toukeihyo.pdf";
const KEKKA_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/ishi/24/dl/R06_kekka-1.pdf";
const SAIYO_URL = "https://www.mhlw.go.jp/content/10803000/001744258.pdf";
const MATCH_URL = "https://www.mhlw.go.jp/content/10803000/001761255.pdf";
const ACAMED_URL = "https://pubmed.ncbi.nlm.nih.gov/42384362/";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506664";
const JMAJ_URL = "https://doi.org/10.31662/jmaj.2026-0273";
const KINMU_URL = "https://mhlw-grants.niph.go.jp/system/files/download_pdf/2022/202201009A.pdf";
const HK_URL = "https://www.mhlw.go.jp/content/10800000/001727403.pdf";
const KYOTO_URL = "https://www.pref.kyoto.jp/drkyoto/resident/file/2026guidebook.pdf";
const KOCHI_URL =
  "https://www.kochi-med.jrc.or.jp/file/upload/%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E6%8E%A1%E7%94%A8%E3%80%80%E5%88%9D%E6%9C%9F%E8%87%A8%E5%BA%8A%E7%A0%94%E4%BF%AE%E5%8C%BB%E5%8B%9F%E9%9B%86%E8%A6%81_%20.pdf";
const KYOTO2_URL =
  "https://www.kyoto2.jrc.or.jp/wp/wp-content/uploads/%E4%BB%A4%E5%92%8C9%E5%B9%B4%E5%BA%A6%E8%87%A8%E5%BA%8A%E7%A0%94%E4%BF%AE%E5%8C%BB%E5%8B%9F%E9%9B%86%E6%A6%82%E8%A6%812026.6.15.pdf";
const CHIBA_URL = "https://www.pref.chiba.lg.jp/byouin/rinsho/kengaku/documents/2026youkou.pdf";
const ISHIHOU_URL = "https://laws.e-gov.go.jp/law/323AC0000000201";
const ROUKI_URL = "https://laws.e-gov.go.jp/law/322AC0000000049";
const QA_URL = "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iryou/rinsyo/qa/kenshui.html";
const TSUUCHI_URL = "https://www.mhlw.go.jp/content/10800000/001238728.pdf";
const ENQ_URL = "https://www.mhlw.go.jp/content/001724645.pdf";
const KOSAI_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure5-1.csv";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const MEMBERS_URL = "https://www.loungemembers.com/faq";
const RINGBELL_URL = "https://ringbell-marriage.com/faq";
const MPRO_URL = "https://prop-p.com/flow/";

const byAge = [
  { age: "29歳以下", n: "15,993人", r: "87.6%" },
  { age: "30〜39歳", n: "2,016人", r: "11.0%" },
  { age: "40歳以上", n: "248人", r: "1.4%" },
  { age: "総数", n: "18,257人", r: "100.0%" },
];

const marital = [
  { item: "未婚", n: "2,170人", r: "79.8%" },
  { item: "既婚（配偶者が医師）", n: "282人", r: "10.4%" },
  { item: "既婚（配偶者が医師以外）", n: "269人", r: "9.9%" },
  { item: "総数", n: "2,721人", r: "100.0%" },
];

const prefs = [
  { name: "東京都", r7: "1,248人", r8: "1,215人", sum: "2,463人", r: "13.3%" },
  { name: "神奈川県", r7: "634人", r8: "622人", sum: "1,256人", r: "6.8%" },
  { name: "大阪府", r7: "634人", r8: "608人", sum: "1,242人", r: "6.7%" },
  { name: "愛知県", r7: "552人", r8: "517人", sum: "1,069人", r: "5.8%" },
  { name: "千葉県", r7: "467人", r8: "464人", sum: "931人", r: "5.0%" },
  { name: "埼玉県", r7: "456人", r8: "444人", sum: "900人", r: "4.9%" },
  { name: "兵庫県", r7: "402人", r8: "389人", sum: "791人", r: "4.3%" },
  { name: "福岡県", r7: "372人", r8: "366人", sum: "738人", r: "4.0%" },
  { name: "北海道", r7: "331人", r8: "337人", sum: "668人", r: "3.6%" },
  { name: "静岡県", r7: "287人", r8: "275人", sum: "562人", r: "3.0%" },
];

const hours = [
  { h: "50時間未満", a: "15.0%", b: "43.6%" },
  { h: "50時間以上60時間未満", a: "24.5%", b: "37.0%" },
  { h: "60時間以上80時間未満", a: "36.4%", b: "17.6%" },
  { h: "80時間以上", a: "24.1%", b: "1.8%" },
];

const kyotoPay = [
  { y: "1年次", min: "270,000円", med: "340,000円", max: "570,000円", over: "7病院" },
  { y: "2年次", min: "285,000円", med: "379,000円", max: "770,000円", over: "11病院" },
];

const incomeEx = [
  { name: "高知赤十字病院", y1: "584万円", y2: "696万円", note: "令和7年度の平均年収", url: KOCHI_URL },
  { name: "京都第二赤十字病院", y1: "約583万円", y2: "約671万円", note: "1人当たりの平均年間総支給額（令和5年度実績）", url: KYOTO2_URL },
  { name: "千葉県立病院群", y1: "約745万円", y2: "約879万円", note: "宿日直分の手当を含む年収例（2026年4月1日現在）", url: CHIBA_URL },
];

const agencies = [
  { name: "IBJメンバーズ", cond: "男性は25〜44歳で、25〜29歳は年収450万円以上（東京・横浜の店舗）または400万円以上（名古屋・大阪などの店舗）。昨年度1年間の収入で判定。女性は20〜39歳・年収250万円以上", doc: "昨年度の年収が確認できる収入証明書、資格や免許を有する職業の場合はその証明", url: MEMBERS_URL },
  { name: "リングベル", cond: "男性は20〜49歳で、年収500万円以上かつ安定した職業。女性は20〜39歳", doc: "男性は収入証明書が必須。プロフィールの「資格」に記載する場合は資格証明書が必須", url: RINGBELL_URL },
  { name: "マリッジプロ", cond: "「ご成婚までの流れ」のページに年収の基準の記載なし", doc: "男性は前年度の源泉徴収票が必須。医師・弁護士などは国家資格免許証のコピー", url: MPRO_URL },
];

export const metadata: Metadata = {
  title: "研修医の婚活｜2年目の既婚率は20.2%、配偶者の51.2%が医師。人数・年齢・収入・勤務時間を整理",
  description:
    "研修医（臨床研修医）は18,257人で、女性は34.7%、平均年齢は27.7歳です。2年目の研修医2,721人の調査では既婚率が20.2%でした。都道府県別の人数、週の勤務時間、京都府内23病院の月額給与、相談所の入会条件と必要書類を一次資料で整理しています。",
  alternates: { canonical: "/knowledge/kenshui/" },
};

const faqs = [
  {
    q: "研修医のうち、結婚している人はどのくらいいますか？",
    a: "2023年1月に全国の2年目の研修医を対象に行われた調査では、分析対象の2,721人（平均27.7歳）のうち既婚者は551人で、既婚率は20.2%でした。既婚者のうち282人（51.2%）は配偶者が医師です（Academic Medicine 2026年7月1日オンライン掲載の論文抄録）。調査に回答した方の集計であり、研修医全員の値ではありません。",
  },
  {
    q: "研修医は何歳くらいですか？",
    a: "厚生労働省の令和6年医師・歯科医師・薬剤師統計では、臨床研修医の平均年齢は27.7歳です（2024年12月31日現在）。18,257人のうち87.6%が29歳以下、11.0%が30代です。30代以上の研修医も1割強を占めています。",
  },
  {
    q: "研修医の年収はどのくらいですか？",
    a: "全国の最新の平均額は確認できませんでした。病院が募集要項で公表している例では、高知赤十字病院が令和7年度の平均年収として1年次584万円・2年次696万円、千葉県立病院群が宿日直分の手当を含む年収例として1年次約745万円・2年次約879万円を示しています。病院による差が大きいため、お相手の収入は個別にご確認ください。",
  },
  {
    q: "研修医は休みの日にアルバイトをして収入を増やせますか？",
    a: "診療のアルバイトはできません。医師法第16条の5は、臨床研修を受けている医師に臨床研修に専念する努力義務を定めており、厚生労働省のQ&Aでも「研修期間中に診療のアルバイトをすることはできません」と回答しています。",
  },
  {
    q: "研修医の1年目でも結婚相談所に入会できますか？",
    a: "年収の基準がない相談所であれば、ほかの入会資格を満たすことで検討できます。一方、男性に年収の基準を設けている相談所では、前年1年間の収入を示す書類が必要になるため、4月に働き始めた1年目は基準を確認できない場合があります。リングベルは、給与明細数か月分から計算した見込み年収は使えないと案内しています。申し込みの前に、必要な書類を無料相談でご確認ください。",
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
  headline: "研修医の婚活｜人数・年齢・男女比、2年目の既婚率、収入と勤務時間、研修の2年間に確認したいこと",
  description:
    "厚生労働省の統計・採用実績・マッチング結果、2年目の研修医を対象とした全国調査の論文、病院の募集要項をもとに、研修医の婚活と研修医との出会いに関する情報を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kenshui/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "研修医の婚活", item: "https://mu-su-bi-ba.com/knowledge/kenshui/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const sectionCls = "mb-12 w-full min-w-0";
const h2Cls = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const noteCls = "text-xs text-[#2C2C2C]/55";
const linkCls = "text-[#A08447] underline";
const pillCls = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

export default function KnowledgeKenshui() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "研修医の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          研修医の婚活｜2年目の既婚率と配偶者の職業、人数・年齢・男女比、収入と勤務時間
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月22日（統計・論文・条文・募集要項・相談所の公式ページは、すべて同日に確認。割合・中央値・合計のうち注記のあるものは当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />2年目の研修医は約8割が未婚です。研修は原則2年で、修了後に勤務先が変わる方も多くいます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2年目の研修医2,721人の全国調査では、<strong>既婚率は20.2%</strong>でした。既婚者の51.2%は配偶者が医師、48.8%は医師以外です（2023年1月調査）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>臨床研修医は<strong>18,257人</strong>で、男性11,915人、女性6,342人（34.7%）、平均年齢は27.7歳です（2024年12月31日現在）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>週の勤務時間が60時間未満の研修医は、2021年の39.5%から<strong>2024年は80.6%</strong>に増えています（研修医の自己申告による調査）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>京都府内23病院の月額給与の中央値は、<strong>1年次34万円、2年次37.9万円</strong>です。賞与や時間外手当の扱いは病院により異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>年収の基準がある結婚相談所では前年の収入を書類で確認するため、男性は<strong>1年目と2年目で入会できる相談所が変わる</strong>場合があります。</span></li>
          </ul>
        </div>

        <section className={sectionCls}>
          <h2 className={h2Cls}>研修医の人数・年齢・男女比</h2>
          <div className={bodyCls}>
            <p>
              このページの「研修医」は、医師免許の取得後に医師法にもとづく臨床研修を受けている医師（臨床研修医・初期研修医）を指します。診療に従事しようとする医師は、2年以上の臨床研修を受けることが義務づけられています（医師法第16条の2）。研修を終えて専門研修を受けている専攻医は含みません。
            </p>
            <p>
              厚生労働省の令和6年医師・歯科医師・薬剤師統計では、医療施設で主に「臨床研修医」として従事する医師は18,257人です。男性11,915人に対して女性は6,342人で、女性の割合は34.7%と、医療施設に従事する医師全体の24.4%より高くなっています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>臨床研修医</th><th className={th}>構成割合（当サイト計算）</th></tr></thead>
                <tbody>
                  {byAge.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.n}</td><td className={td}>{r.r}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              29歳以下の医師31,639人のうち、50.5%が臨床研修医です。20代の医師との出会いを希望する場合、お相手の約半数は研修中ということになります。より細かい年齢は、2024年度の研修医向け試験の受験者を対象とした調査で確認でき、25〜27歳が72.7%、30歳以上が10.3%でした（年齢の回答があった3,480人、当サイト計算）。
            </p>
            <p>
              今後の人数の目安として、2026年度に採用された研修医は9,054人で、前年度の9,429人から375人減りました。2027年4月に研修を始める方の組み合わせを決めるマッチングでは、8,939人の研修先が決まっています（2026年10月22日発表）。医師全体の人数や年齢の分布は<Link href="/knowledge/ishi/" className={linkCls}>医者（医師）との婚活</Link>のページで紹介しています。
            </p>
            <p className={noteCls}>出典：<a href={TOUKEI_URL} {...ext}>厚生労働省「令和6(2024)年医師・歯科医師・薬剤師統計」統計表5・統計表7</a>、<a href={KEKKA_URL} {...ext}>同 結果の概要 表4（平均年齢）</a>（2024年12月31日現在）、<a href={SAIYO_URL} {...ext}>厚生労働省「令和8年度の臨床研修医の採用実績」</a>、<a href={MATCH_URL} {...ext}>医師臨床研修マッチング協議会「令和8年度 研修医マッチングの結果」</a>、<a href={JMAJ_URL} {...ext}>Ono R, et al. JMA Journal 2026;9(6) 表1</a>、<a href={ISHIHOU_URL} {...ext}>医師法（e-Gov法令検索）</a>（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>研修医の既婚率と配偶者の職業</h2>
          <div className={bodyCls}>
            <p>
              研修医の婚姻状況を示す国の統計は確認できませんでしたが、藤田医科大学などの研究グループが全国の2年目の研修医を対象に行った調査で確認できます。調査は2023年1月に、基本的臨床能力評価試験（GM-ITE）の受験直後に行われました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚姻状況（2年目の研修医）</th><th className={th}>人数</th><th className={th}>割合</th></tr></thead>
                <tbody>
                  {marital.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.n}</td><td className={td}>{r.r}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              既婚者551人の配偶者は、医師が282人（51.2%）、医師以外が269人（48.8%）で、ほぼ半数ずつです。研修中に結婚している方は医師同士に限られるわけではなく、医師以外の方との結婚も同じ程度あることがわかります。
            </p>
            <p>
              参考として、同年代の一般人口の未婚率は、2025年の国勢調査で27歳が男性77.0%・女性68.4%、28歳が男性70.7%・女性61.1%です。2年目の研修医（平均27.7歳、女性32.3%）の未婚率79.8%は、これらの値を上回っています。ただし、調査の年が異なり、研修医の集計には30歳以上の方も含まれるため、差の大きさは目安としてご覧ください。
            </p>
            <p className={noteCls}>出典：<a href={ACAMED_URL} {...ext}>Nagasaki K, et al. Associations of marital status with well-being and career intentions among medical residents: a national survey in Japan. Academic Medicine 2026（PubMed掲載の抄録）</a>。医師以外の人数と総数に対する割合は、抄録の人数から当サイトが計算しました（四捨五入のため合計が100%にならない場合があります）。一般人口は<a href={CENSUS_URL} {...ext}>総務省統計局「令和7年国勢調査 人口等基本集計（不詳補完値）」第4-1表</a>の全国・国籍総数から、未婚÷（総数−配偶関係「不詳」）で当サイトが計算しました（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>都道府県別の研修医の人数</h2>
          <div className={bodyCls}>
            <p>
              研修期間は原則2年のため、2025年度と2026年度の採用者を合計すると、現在研修中の人数のおおよその目安になります。2年分の合計は全国で18,483人です。多い順に10都道府県を掲載します。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>都道府県</th><th className={th}>2025年度採用</th><th className={th}>2026年度採用</th><th className={th}>2年分の合計</th><th className={th}>全国に占める割合</th></tr></thead>
                <tbody>
                  {prefs.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF]"><td className={td}>{r.name}</td><td className={td}>{r.r7}</td><td className={td}>{r.r8}</td><td className={td}>{r.sum}</td><td className={td}>{r.r}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              東京都・神奈川県・千葉県・埼玉県の合計は全国の30.0%です。一方、2年分の合計が200人に満たない県は20県あり、最も少ない鳥取県は90人、高知県は91人です。人数の少ない地域で研修医との出会いを希望する場合は、近隣の県まで範囲を広げることが選択肢になります。
            </p>
            <p className={noteCls}>出典：<a href={SAIYO_URL} {...ext}>厚生労働省「令和8年度の臨床研修医の採用実績」研修医の採用人数（都道府県別）</a>（2026年9月4日公表、2026年12月22日確認）。合計と割合は当サイトによる計算です。研修の中断・未修了などによる増減は反映していません。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>研修医の勤務時間と当直</h2>
          <div className={bodyCls}>
            <p>
              医師の時間外労働の上限規制は2024年4月に始まりました。規制前の2021年度と規制後の2024年度に、研修医が自己申告した週の平均勤務時間を比べた調査の結果は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[460px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>週の平均勤務時間</th><th className={th}>2021年（5,470人）</th><th className={th}>2024年（3,473人）</th></tr></thead>
                <tbody>
                  {hours.map((r) => (
                    <tr key={r.h} className="border-t border-[#E5DCCF]"><td className={td}>{r.h}</td><td className={td}>{r.a}</td><td className={td}>{r.b}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              週80時間以上の割合は24.1%から1.8%に下がり、50時間未満が43.6%を占めるようになりました。ただし、論文の著者は、自己申告の調査であることなどから、結果を2つの時点の差として示しており、因果関係を証明するものではないとしています。2024年の調査では、月の救急当直が3〜5回の研修医が69%でした。平日の夜や週末に会えない日が月に数回あることを前提に、予定を立てることをおすすめします。
            </p>
            <p>
              上限規制では、勤務医の時間外・休日労働は原則として年960時間までです。臨床研修や専門研修のために長時間の労働が必要な医師には、都道府県の指定を受けた医療機関で「C-1水準」が適用され、上限は年1,860時間です。C-1水準では、勤務間インターバルと代償休息による休息時間の確保が医療機関に義務づけられています。適用される水準は研修先の病院によって異なります。
            </p>
            <p className={noteCls}>出典：<a href={JMAJ_URL} {...ext}>Ono R, et al. Comparison of Resident Physicians&apos; Self-reported Work Hours, Sleep Metrics, and General Medicine In-Training Examination Scores. JMA Journal 2026;9(6):1497-1511 表1</a>（1・2年目の研修医。表の割合は無回答を除く人数を分母に当サイトが計算）、<a href={HK_URL} {...ext}>厚生労働省「医師の働き方改革概要」</a>（いずれも2026年12月22日確認）。なお、<a href={KINMU_URL} {...ext}>厚生労働行政推進調査事業「医師の勤務環境把握に関する研究」（令和4年度）表11</a>では、2022年7月の1週間の勤務時間は臨床研修医346人の平均で47時間55分でした。調査方法が異なるため、上の表とは直接比較できません。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>研修医の収入：京都府内23病院の月額と年収の公表例</h2>
          <div className={bodyCls}>
            <p>
              研修医の給与は病院ごとに定められています。京都府が発行する「医師初期臨床研修ガイドブック2026」には府内24病院の2027年度採用の処遇が掲載されており、月額で示している23病院を当サイトが集計しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年次</th><th className={th}>最低</th><th className={th}>中央値</th><th className={th}>最高</th><th className={th}>月額40万円以上</th></tr></thead>
                <tbody>
                  {kyotoPay.map((r) => (
                    <tr key={r.y} className="border-t border-[#E5DCCF]"><td className={td}>{r.y}</td><td className={td}>{r.min}</td><td className={td}>{r.med}</td><td className={td}>{r.max}</td><td className={td}>{r.over}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              月額には、基本給のみの病院と、諸手当や一定時間分の時間外手当を含む病院があります。賞与の有無や当直手当も病院によって異なるため、月額だけで年収を比べることはできません。賞与や手当を含む金額は、一部の病院が募集要項で公表しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>病院</th><th className={th}>1年次</th><th className={th}>2年次</th><th className={th}>金額の内容</th></tr></thead>
                <tbody>
                  {incomeEx.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={r.url} {...ext}>{r.name}</a></td><td className={td}>{r.y1}</td><td className={td}>{r.y2}</td><td className={td}>{r.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              3つの例はいずれも、2年次が1年次を上回っています。また、研修医は診療のアルバイトで収入を増やすことができません。医師法第16条の5は臨床研修に専念するよう努めることを定めており、厚生労働省のQ&amp;Aは「研修期間中に診療のアルバイトをすることはできません」と回答しています。研修中の収入は、研修先の病院の給与が中心になります。
            </p>
            <p className={noteCls}>出典：<a href={KYOTO_URL} {...ext}>京都府「医師初期臨床研修ガイドブック2026」</a>（京都大学医学部附属病院は日給表示のため除外。年次の区分がない3病院は1年次・2年次とも同額として集計。基本給と毎月の定額手当が分けて示されている2病院は合算。京都府立医科大学附属病院の「320,000万円程度」は32万円として集計）、各病院の令和9年度の募集要項（表内のリンク先）、<a href={ISHIHOU_URL} {...ext}>医師法第16条の5</a>、<a href={QA_URL} {...ext}>厚生労働省「医師臨床研修に関するQ&amp;A（研修医編）」</a>（いずれも2026年12月22日確認）。最低・中央値・最高は当サイトによる計算です。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>研修の2年間と婚活・結婚の時期</h2>
          <div className={bodyCls}>
            <h3 className="text-base font-medium text-[#2C2C2C]">研修中と修了後の勤務地</h3>
            <p>
              厚生労働省の通知では、研修期間は原則として合計2年以上で、そのうち1年以上は中心となる病院（基幹型臨床研修病院）で研修を行います。地域医療の研修を4週以上行うことも必修とされているため、研修中に一時的に別の病院や地域で勤務する期間があります。
            </p>
            <p>
              修了後は勤務先が変わる方も多くいます。2025年3月に研修を修了する予定の研修医への調査（6,970人が回答）では、修了後の勤務先は、卒業した大学の大学病院が29.1%、それ以外の大学病院が25.9%、大学病院以外の病院が39.9%でした。大学病院以外で研修を受けた4,370人のうち43.7%は、修了後に大学病院へ移ると回答しています。病院の種類が変わる方だけを合計しても、全体の約38%にあたります（当サイト計算）。同じ種類の別の病院に移る方は、この割合に含まれていません。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C]">交際期間の平均と研修期間</h3>
            <p>
              第17回出生動向基本調査（2025年）では、結婚した夫婦の平均交際期間は、見合い結婚が1.8年、インターネットで知り合った結婚が2.1年、恋愛結婚が5.5年です。研修の開始と同時に交際を始めた場合でも、平均の期間で比べると、研修の2年間に収まるのは見合い結婚だけで、インターネットで知り合った結婚は2年をわずかに超えます。恋愛結婚では、修了後の勤務先が決まる時期が交際期間と重なりやすくなります。2年目の方と交際する場合は、修了後の勤務地の希望を早めに確認しておくと、結婚の時期や住まいを相談しやすくなります。前回の2021年調査による詳しい分布は<Link href="/knowledge/kousai-kikan/" className={linkCls}>結婚までの交際期間</Link>のページをご覧ください。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C]">研修中の妊娠・出産と休止期間</h3>
            <p>
              研修中の休止は、妊娠・出産・育児・傷病などの理由で認められ、上限は研修期間を通じて90日です。この90日には、病院が定める休日は含まれません。90日を超えると未修了となり、原則として同じプログラムで、超えた日数分以上の研修を続けます。
            </p>
            <p>
              労働基準法の産前産後休業は、産前6週間（請求した場合。多胎妊娠は14週間）と産後8週間です。合計14週間を休んだ場合、土日が休日の病院であれば、休止日数は70日と計算できます（祝日などを除かない場合）。ただし、年次休暇も休止日数に数えられ、必修分野ごとに必要な研修期間も定められています。育児休業を続けて取得する場合は90日を超えやすくなるため、研修先のプログラム責任者にご確認ください。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C]">結婚後の住まい</h3>
            <p>
              先に挙げた京都府のガイドブックの宿舎欄では、24病院のうち世帯用の宿舎があると明記しているのは2病院でした。7病院は「世帯用なし」「0戸」「単身のみ」などと記載しており、残る15病院には世帯用の有無の記載がありません。研修中に結婚して同居する場合は、世帯用の宿舎や住宅手当の有無を確認しておくことをおすすめします。
            </p>
            <p className={noteCls}>出典：<a href={TSUUCHI_URL} {...ext}>厚生労働省「医師法第16条の2第1項に規定する臨床研修に関する省令の施行について」（令和6年3月29日一部改正）</a>、<a href={ENQ_URL} {...ext}>厚生労働省「令和7年臨床研修修了者アンケート調査結果」3ページ</a>、<a href={KOSAI_URL} {...ext}>国立社会保障・人口問題研究所「第17回出生動向基本調査」図表5-1</a>、<a href={ROUKI_URL} {...ext}>労働基準法第65条（e-Gov法令検索）</a>、<a href={KYOTO_URL} {...ext}>京都府「医師初期臨床研修ガイドブック2026」</a>（いずれも2026年12月22日確認）。病院の種類が変わる方の割合は、研修先の種類が不明の71人を除く6,899人を分母としています。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>研修医が結婚相談所を利用する場合の条件と書類</h2>
          <div className={bodyCls}>
            <p>
              結婚相談所の連盟を運営するIBJは、入会時に提出する書類として、独身証明書・収入証明書・本人確認書類・現住所証明書・卒業証明書（短大以上）のほか、国家資格が必要な職種では国家資格免許証のコピーを挙げています。医師の場合は医師免許証が該当します。当サイトが公式ページで条件を確認できた3社の内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[120px]`}>相談所</th><th className={th}>年齢・収入の条件</th><th className={th}>収入・資格の書類</th></tr></thead>
                <tbody>
                  {agencies.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={r.url} {...ext}>{r.name}</a></td><td className={td}>{r.cond}</td><td className={td}>{r.doc}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性の研修医が確認しておきたいのは、収入を証明する時期です。4月に研修を始めた1年目には、前年に医師として得た収入がありません。2年目の初めに受け取っている源泉徴収票も、前年4月から12月までの9か月分の給与が対象です。リングベルは、給与明細数か月分から計算した見込み年収は使えないとし、源泉徴収票や確定申告書のほか、直近12か月分の給与明細と賞与明細を挙げています。病院から受け取る年収が基準を超える見込みでも、1年目のうちは書類で示せない場合があります。
            </p>
            <p>
              女性については、リングベルとマリッジプロでは収入証明書の提出が任意（年収を公開する場合は必須）です。IBJメンバーズは女性にも年収250万円以上の条件を設けています。
            </p>
            <p>
              当サイトが料金を実査した結婚相談所のうち、入会時の費用・月会費・成婚料の3項目を公表している22社では、1年で成婚退会した場合の総額は125,400〜807,400円、中央値は399,200円です。各社の内訳は<Link href="/knowledge/cost/" className={linkCls}>結婚相談所の料金</Link>、年齢の条件は<Link href="/knowledge/nyukai-nenrei/" className={linkCls}>結婚相談所は何歳から入会できるか</Link>のページで確認できます。
            </p>
            <p className={noteCls}>出典：<a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a>、<a href={MEMBERS_URL} {...ext}>IBJメンバーズ「よくあるご質問」</a>、<a href={RINGBELL_URL} {...ext}>リングベル「よくある質問」</a>、<a href={MPRO_URL} {...ext}>マリッジプロ「ご成婚までの流れ」</a>（いずれも2026年12月22日確認）。※掲載情報は変わることがあるため、条件・必要書類は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>研修医と出会いたい方が確認しておきたいこと</h2>
          <div className={bodyCls}>
            <p>
              既婚の研修医の配偶者は約半数が医師以外です。職場での出会いのほか、知人の紹介、マッチングアプリ、結婚相談所などが考えられますが、研修医がどの方法で配偶者と知り合ったかを示す統計は確認できませんでした。交際の段階では、次の点を確認しておくと、結婚後の生活を具体的に考えやすくなります。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>研修の年次と修了の時期</strong>：1年目か2年目かで、勤務先が変わるまでの期間が異なります。</li>
              <li><strong>修了後の希望地域と勤務先</strong>：大学病院に移るか、現在の病院に残るかで、住む場所が変わる可能性があります。</li>
              <li><strong>当直の回数と休日</strong>：救急当直は月3〜5回と回答した研修医が69%です。会える曜日や連絡の取りやすい時間を共有しておくと、行き違いを避けやすくなります。</li>
              <li><strong>現在の収入と今後の見通し</strong>：研修中は診療のアルバイトができず、月額給与は病院による差があります。医師全体の収入のイメージだけで判断しないことが大切です。</li>
              <li><strong>医師の資格の確認</strong>：国家資格の証明書を求める結婚相談所では、入会時に免許証のコピーを提出します。どの書類で確認しているかを、無料相談の際にお問い合わせください。</li>
            </ul>
            <p>
              転居の可能性がある方との結婚で話し合っておきたい点は<Link href="/knowledge/tenkin/" className={linkCls}>転勤のある方との結婚</Link>、奨学金の返還がある場合の扱いは<Link href="/knowledge/shougakukin/" className={linkCls}>婚活と奨学金</Link>のページで整理しています。
            </p>
            <p className={noteCls}>出典：<a href={ACAMED_URL} {...ext}>Nagasaki K, et al. Academic Medicine 2026（抄録）</a>、<a href={JMAJ_URL} {...ext}>Ono R, et al. JMA Journal 2026;9(6) 表1</a>、<a href={QA_URL} {...ext}>厚生労働省「医師臨床研修に関するQ&amp;A（研修医編）」</a>、<a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a>（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>確認できなかった情報</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-5 space-y-2">
              <li>男女別・1年目の既婚率：2年目の研修医の調査は、無料で公開されている抄録の範囲で確認しており、男女別の既婚率は記載がありませんでした。1年目を対象とした調査は確認できませんでした。</li>
              <li>国の統計による研修医の婚姻状況・子どもの有無：厚生労働省の臨床研修修了者アンケート（平成30年から令和7年までの各年の結果概要）には、婚姻状況・子どもの有無・年収を集計した項目が見当たりませんでした。</li>
              <li>研修医の給与の全国平均：厚生労働省の資料で確認できた全国の推計は2010年ごろまでの古いものに限られたため、掲載していません。</li>
              <li>医師国家試験の合格者の男女別人数：厚生労働省の第120回の合格発表ページに記載があるのは、全体（合格者9,139人）と新卒者の人数でした。</li>
              <li>結婚相談所に在籍する研修医の人数：各社の公表資料では確認できませんでした。</li>
            </ul>
            <p className={noteCls}>参照：<a href="https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/rinsyo/" {...ext}>厚生労働省「医師臨床研修制度のホームページ」</a>、<a href="https://www.mhlw.go.jp/general/sikaku/successlist/2026/siken01/about.html" {...ext}>同「第120回医師国家試験の合格発表について」</a>（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ishi/" className={pillCls}>医者（医師）との婚活</Link>
            <Link href="/knowledge/kangoshi/" className={pillCls}>看護師の出会いと婚活</Link>
            <Link href="/knowledge/yakuzaishi/" className={pillCls}>薬剤師の婚活</Link>
            <Link href="/knowledge/20s-dansei/" className={pillCls}>20代男性の婚活</Link>
            <Link href="/knowledge/20s/" className={pillCls}>20代女性の婚活</Link>
            <Link href="/knowledge/kousai-kikan/" className={pillCls}>結婚までの交際期間</Link>
            <Link href="/knowledge/tenkin/" className={pillCls}>転勤のある方との結婚</Link>
            <Link href="/knowledge/shougakukin/" className={pillCls}>婚活と奨学金</Link>
            <Link href="/knowledge/cost/" className={pillCls}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pillCls}>料金比較</Link>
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

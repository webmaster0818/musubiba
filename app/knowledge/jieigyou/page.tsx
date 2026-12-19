import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記・計算（2026-12-11 確認）。
// ・従業上の地位別の未婚率：令和2年国勢調査 抽出詳細集計 第7表（男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数）。
//   全国・職業「総数」の行。総数ファイル（statInfId=000032266803）・未婚（000032266818）・配偶関係「不詳」（000032266805）の
//   各シート d07-01、男30〜34歳＝1903行・35〜39歳＝1973行・40〜44歳＝2043行、女30〜34歳＝3513行・35〜39歳＝3583行・40〜44歳＝3653行。
//   列 I＝総数、J＝雇用者、O＝雇人のある業主、P＝雇人のない業主（家庭内職者を含む）、Q＝家族従業者。
//   未婚率＝未婚÷（総数−配偶関係不詳）で当サイトが計算。
// ・所得の分布：総務省「令和4年就業構造基本調査」全国結果 第40表（男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、
//   所得（主な仕事からの年間収入・収益）、教育別人口（有業者））statInfId=000040077301。配偶関係「総数」・教育「総数」（M列）。
//   男30〜34歳 自営業主＝6759〜6775行、正規の職員・従業員＝6827〜6843行。男35〜39歳 自営業主＝6946〜6962行、正規＝7014〜7030行。
//   割合は当サイトによる計算。所得の定義は同調査「用語の解説」（https://www.stat.go.jp/data/shugyou/2022/pdf/yougo.pdf）。
// ・結婚相談所の収入証明：エン婚活エージェント「よくあるご質問」Q17・Q26・Q30、マリッジプロ「料金」の「入会時必要書類」、
//   リングベル「よくあるご質問」、セブン結婚相談所「Q&A」（いずれも2026-12-11確認）。
//   IBJメンバーズ・スマリッジ・子持ち婚・naco-do の公式FAQには自営業者向けの記載を確認できなかったため掲載していない。
// ・年金：日本年金機構「年金に加入している方が結婚したときの手続き」「会社を退職したときの国民年金の手続き」「国民年金保険料」
//   「国民年金第3号被保険者の保険料について」、国民年金法第7条・第88条（e-Gov法令検索）。
// ・国民健康保険：国民健康保険法第5条・第6条・第9条・第76条（e-Gov法令検索）。
// ・事業所得：所得税法第27条第2項（e-Gov法令検索）。
// ・国税庁ホームページは2026年12月9日から停止中のため、確定申告書の様式に関する国税庁の案内は確認できていない。

const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const CENSUS_T7_ALL_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266803&fileKind=0";
const CENSUS_T7_MIKON_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266818&fileKind=0";
const CENSUS_T7_FUSHO_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266805&fileKind=0";
const SHUGYO_T40_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077301";
const SHUGYO_YOUGO_URL = "https://www.stat.go.jp/data/shugyou/2022/pdf/yougo.pdf";
const EN_FAQ_URL = "https://en-konkatsu.com/faq/";
const MPRO_PRICE_URL = "https://prop-p.com/price/";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const SEVEN_QA_URL = "https://seven-007.net/qa/";
const NENKIN_MARRY_URL = "https://www.nenkin.go.jp/service/kokunen/kanyu/20120325.html";
const NENKIN_TAISHOKU_URL = "https://www.nenkin.go.jp/service/kokunen/kanyu/20140710-03.html";
const NENKIN_HOKENRYO_URL = "https://www.nenkin.go.jp/service/kokunen/hokenryo/hokenryo.html";
const NENKIN_SANGO_URL = "https://www.nenkin.go.jp/service/kokunen/hokenryo/sango.html";
const NENKIN_LAW_URL = "https://laws.e-gov.go.jp/law/334AC0000000141";
const KOKUHO_LAW_URL = "https://laws.e-gov.go.jp/law/333AC0000000192";
const INCOME_TAX_LAW_URL = "https://laws.e-gov.go.jp/law/340AC0000000033";

// 第7表・未婚率（未婚÷（総数−配偶関係不詳）、当サイト計算）
const mikon = [
  { age: "男性 30〜34歳", emp: "26.6%", solo: "50.8%", fam: "67.1%", koyo: "45.5%", all: "45.7%" },
  { age: "男性 35〜39歳", emp: "17.7%", solo: "36.4%", fam: "56.7%", koyo: "32.1%", all: "32.2%" },
  { age: "男性 40〜44歳", emp: "13.7%", solo: "31.0%", fam: "53.1%", koyo: "26.6%", all: "26.6%" },
  { age: "女性 30〜34歳", emp: "36.4%", solo: "42.2%", fam: "20.1%", koyo: "42.0%", all: "41.8%" },
  { age: "女性 35〜39歳", emp: "22.0%", solo: "31.0%", fam: "12.3%", koyo: "28.0%", all: "27.8%" },
  { age: "女性 40〜44歳", emp: "21.7%", solo: "25.2%", fam: "8.7%", koyo: "21.6%", all: "21.5%" },
];

// 第7表・男性の人数（総数ファイルの値）
const counts = [
  { age: "30〜34歳", emp: "21,490人", solo: "81,460人", koyo: "2,293,940人", all: "2,526,140人" },
  { age: "35〜39歳", emp: "48,140人", solo: "126,130人", koyo: "2,511,710人", all: "2,883,290人" },
];

// 第40表・男性の所得分布（総数に占める割合、当サイト計算）
const income = [
  { item: "30〜34歳 自営業主", n: "102,700人", lt300: "56.4%", mid: "23.2%", ge500: "18.8%" },
  { item: "30〜34歳 正規の職員・従業員", n: "2,496,900人", lt300: "14.4%", mid: "46.7%", ge500: "38.3%" },
  { item: "35〜39歳 自営業主", n: "192,600人", lt300: "52.9%", mid: "22.9%", ge500: "22.4%" },
  { item: "35〜39歳 正規の職員・従業員", n: "2,752,300人", lt300: "11.3%", mid: "38.6%", ge500: "49.1%" },
];

const agencies = [
  {
    name: "エン婚活エージェント",
    href: "/review/en-konkatsu/",
    doc: "「年収証明書は、個人事業主の方であっても提出が必要です。確定申告書や課税証明書をご提出ください」と案内しています",
    note: "「確定申告書や課税証明書に記載のない収入については、年収に換算することができかねます」と記載。年収証明書は男性は必須、女性はお仕事をしている場合に提出",
    url: EN_FAQ_URL,
  },
  {
    name: "マリッジプロ",
    href: "/review/marriage-pro/",
    doc: "収入証明として「前年度の源泉徴収票のコピー、自営業の方は確定申告書や納税証明書」を挙げています",
    note: "男性は必須、女性は任意（年収を公開する場合は提出）。入会時必要書類には、勤務先確認（社員証、保険証など）も記載",
    url: MPRO_PRICE_URL,
  },
  {
    name: "リングベル",
    href: "/review/ringbell/",
    doc: "「源泉徴収票・確定申告書など、1年分の年収がわかる書類」が必要とし、確定申告書を「自営業・個人事業主の方はこちら」と案内しています",
    note: "「給与明細数ヶ月分から計算した見込み年収は使えません」と記載。収入証明書は男性は必須、女性は任意（年収を公開する場合は必須）",
    url: RINGBELL_FAQ_URL,
  },
  {
    name: "セブン結婚相談所",
    href: "/review/seven/",
    doc: "年収を証明する書類として「源泉徴収票・確定申告書・所得証明書等」のいずれか直近分を挙げ、確定申告書は所得金額の欄を見ると記載しています",
    note: "男性のみ必須。「節税している、副収入がある、などの場合は、ご相談ください」と記載。勤務先が確認できる書類は「会社に勤めている男性のみ必須」",
    url: SEVEN_QA_URL,
  },
];

const nenkin = [
  {
    c: "自営業者同士が結婚する",
    r: "双方とも国民年金第1号被保険者のままです。保険料は1人あたり月17,920円（令和8年度）で、夫婦2人分では月35,840円です（当サイトによる計算）。配偶者の一方は、他方の保険料を連帯して納付する義務を負います（国民年金法第88条第3項）。",
  },
  {
    c: "自営業者が、会社員・公務員と結婚して配偶者の扶養に入る",
    r: "配偶者の健康保険の被扶養者となる場合は、国民年金第3号被保険者となります。会社員である配偶者が勤務先（事業主）へ「健康保険 被扶養者（異動）届」と「国民年金 第3号被保険者関係届」を提出します。第3号被保険者は自分で国民年金保険料を納付する必要はありません。被扶養者として認定されるかどうかは、加入している健康保険の基準によります。",
  },
  {
    c: "会社員が退職し、自営業者の配偶者になる（家業を手伝う場合など）",
    r: "日本年金機構は、配偶者が適用事業所に勤務しない場合（自営業・主婦等）は国民年金第1号被保険者の手続きを行うと案内しています。自営業者の配偶者は第3号被保険者にはなりません（第3号は厚生年金保険の被保険者の被扶養配偶者が対象です。国民年金法第7条）。",
  },
  {
    c: "結婚で氏名・住所が変わる",
    r: "マイナンバーと基礎年金番号が結びついている場合は、原則として氏名変更・住所変更の届出は不要です。結びついていない第1号被保険者は、市区役所・町村役場に変更届を提出します。",
  },
];

export const metadata: Metadata = {
  title: "自営業は結婚できない？30代前半男性の未婚率は雇人のない業主50.8%・雇人のある業主26.6%【国勢調査】",
  description:
    "令和2年国勢調査から当サイトが計算した30〜34歳男性の未婚率は、雇人のない業主50.8%、雇人のある業主26.6%、雇用者45.5%です。自営業主の所得、相談所4社の収入証明、結婚後の年金・国保の手続きも整理しています。",
  alternates: { canonical: "/knowledge/jieigyou/" },
};

const faqs = [
  {
    q: "自営業は結婚できないのですか？",
    a: "統計からは、自営業だから結婚できないとは言えません。令和2年国勢調査を当サイトで集計すると、30〜34歳男性の未婚率は、雇人のある業主26.6%、雇人のない業主50.8%、雇用者45.5%、就業者全体45.7%です。従業員を雇って事業を営む男性は未婚率が低く、一人で事業を営む男性はやや高いという違いがあります。ただし、調査時点の働き方と配偶関係を同時に集計したもので、働き方が結婚のしやすさを決めていることを示すものではありません。",
  },
  {
    q: "自営業でも結婚相談所に入会できますか？収入証明は何を出せばよいですか？",
    a: "当サイトが2026年12月11日に公式サイトで確認したところ、エン婚活エージェントは確定申告書や課税証明書、マリッジプロは確定申告書や納税証明書、リングベルとセブン結婚相談所は確定申告書などを、自営業の方の収入証明として挙げています。4社とも男性は収入証明の提出が必須です。入会の可否や年収の条件は相談所ごとに異なるため、無料相談でご確認ください。",
  },
  {
    q: "確定申告書を出すと、プロフィールの年収はどの金額になりますか？",
    a: "セブン結婚相談所は確定申告書の所得金額の欄を見ると記載しており、エン婚活エージェントは「確定申告書や課税証明書に記載のない収入については、年収に換算することができかねます」としています。事業所得の金額は、総収入金額から必要経費を差し引いた金額です（所得税法第27条第2項）。売上ではなく所得で記載される可能性があるため、どの金額を年収として扱うかは入会前に相談所へご確認ください。",
  },
  {
    q: "自営業者が結婚すると、国民年金はどうなりますか？",
    a: "配偶者も自営業者の場合は、夫婦とも国民年金第1号被保険者のままで、保険料は1人あたり月17,920円（令和8年度）です。配偶者の一方は他方の保険料を連帯して納付する義務を負います（国民年金法第88条第3項）。会社員・公務員の配偶者の健康保険の被扶養者になる場合は第3号被保険者となり、配偶者の勤務先を通じて届け出ます。",
  },
  {
    q: "国民健康保険は夫婦でどうなりますか？",
    a: "国民健康保険の保険料は、被保険者の属する世帯の世帯主から徴収すると定められています（国民健康保険法第76条。国民健康保険税を課する市町村を除く）。資格の取得・喪失の届出も世帯主が市町村に行います（同法第9条）。会社員の配偶者の健康保険の被扶養者になる場合は、国民健康保険の被保険者ではなくなるため（同法第6条第5号）、市区町村への届出が必要です。保険料の額はお住まいの市区町村によって異なります。",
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
  headline: "自営業は結婚できない？従業上の地位別の未婚率、自営業主の所得、結婚相談所の収入証明と結婚後の年金・保険の手続き",
  description: "令和2年国勢調査から当サイトが計算した従業上の地位別の未婚率、令和4年就業構造基本調査の自営業主の所得分布、結婚相談所4社の収入証明の扱い（公式サイト確認）、日本年金機構と法令による結婚後の国民年金・国民健康保険の手続きを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/jieigyou/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "自営業の結婚と婚活", item: "https://mu-su-bi-ba.com/knowledge/jieigyou/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeJieigyou() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "自営業の結婚と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          自営業は結婚できない？従業上の地位別の未婚率、自営業主の所得、結婚相談所の収入証明と結婚後の年金・保険の手続き
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月11日（統計は同日に e-Stat の令和2年国勢調査・令和4年就業構造基本調査で、収入証明の扱いは同日に各社公式サイトで、年金・保険の手続きは日本年金機構とe-Gov法令検索で確認。未婚率と割合は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />統計上、自営業の未婚率は雇われて働く人とほぼ同じ水準で、「自営業だから結婚できない」とは言えません。違いが出るのは、従業員を雇っているかどうかです
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>30〜34歳男性の未婚率は、<strong>雇人のある業主26.6%</strong>、<strong>雇人のない業主50.8%</strong>、雇用者45.5%、就業者全体45.7%です（令和2年国勢調査から当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>35〜39歳男性では、雇人のある業主17.7%、雇人のない業主36.4%、雇用者32.1%です。業主を合わせた未婚率は31.2%で、就業者全体（32.2%）とほぼ同じです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>30〜34歳男性の自営業主は、<strong>56.4%が年間所得300万円未満</strong>です（正規の職員・従業員は14.4%）。ただし自営業主の所得は売上から必要経費を差し引いた額で、給与とは定義が異なります（令和4年就業構造基本調査 第40表から当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所では、当サイトが確認した4社とも<strong>自営業の方の収入証明に確定申告書</strong>などを挙げています。結婚後は、配偶者の働き方によって国民年金の種別（第1号・第3号）と健康保険の手続きが変わります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">従業上の地位別の未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の抽出詳細集計には、就業者を男女・年齢・配偶関係・従業上の地位別に集計した表があります。当サイトでは、全国・全職業の値から、配偶関係が不詳の人を除いた就業者数に占める未婚者の割合を計算しました。国勢調査では、自分で事業を営む人を「業主」とし、ふだん有給の従業員を雇っているかどうかで「雇人のある業主」と「雇人のない業主（家庭内職者を含む）」に分けています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>男女・年齢</th><th className={th}>雇人のある業主</th><th className={th}>雇人のない業主</th><th className={th}>家族従業者</th><th className={th}>雇用者</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.emp}</td><td className={td}>{r.solo}</td><td className={td}>{r.fam}</td><td className={td}>{r.koyo}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性では、どの年齢でも雇人のある業主の未婚率が最も低く、30〜34歳で26.6%と、雇用者（45.5%）を大きく下回ります。一方、雇人のない業主は30〜34歳で50.8%と、雇用者より5ポイントほど高くなっています。雇人のある業主と雇人のない業主を合わせた未婚率は、30〜34歳で45.7%、35〜39歳で31.2%で、就業者全体（45.7%・32.2%）とほぼ同じです（いずれも当サイトによる計算）。
            </p>
            <p>
              女性では、雇人のない業主の未婚率（30〜34歳で42.2%）は雇用者（42.0%）とほぼ同じです。家族従業者の未婚率は男女で大きく異なり、男性は30〜34歳で67.1%と高く、女性は20.1%と低くなっています。女性の家族従業者には、結婚後に配偶者の事業を手伝っている人が含まれると考えられますが、統計表からは理由まではわかりません。
            </p>
            <p>
              これらの数値は、調査時点（2020年10月1日）の働き方と配偶関係を同時に集計したものです。働き方が結婚のしやすさを決めていることを示すものではなく、結婚後に独立した人、事業が軌道に乗ってから従業員を雇った人なども含まれます。また、抽出詳細集計は標本にもとづく推計値で、1の位を四捨五入して10人単位で表章されています。目安としてご覧ください。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">参考：30代男性の業主・雇用者の人数</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>男性・年齢</th><th className={th}>雇人のある業主</th><th className={th}>雇人のない業主</th><th className={th}>雇用者</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {counts.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.emp}</td><td className={td}>{r.solo}</td><td className={td}>{r.koyo}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              30〜34歳の男性就業者のうち、業主（雇人のある業主と雇人のない業主の合計）は102,950人で、4.1%です（当サイトによる計算）。年齢が上がるにつれて業主の人数は増え、35〜39歳では174,270人です。
            </p>
            <p>
              年齢別の未婚率や平均初婚年齢は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と年齢別の未婚率</Link>で、雇用形態（正規・パート・アルバイト）別の未婚率は<Link href="/knowledge/freeter/" className="text-[#A08447] underline">フリーターの婚活</Link>で紹介しています。自営で働く人が多い職業については、<Link href="/knowledge/nouka/" className="text-[#A08447] underline">農家の結婚と婚活</Link>と<Link href="/knowledge/zeirishi/" className="text-[#A08447] underline">税理士との婚活</Link>のページでも、同じ第7表を使って職業別に整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（15歳以上）（<a href={CENSUS_T7_ALL_URL} target="_blank" rel="noopener noreferrer" className="underline">総数</a>・<a href={CENSUS_T7_MIKON_URL} target="_blank" rel="noopener noreferrer" className="underline">未婚</a>・<a href={CENSUS_T7_FUSHO_URL} target="_blank" rel="noopener noreferrer" className="underline">配偶関係「不詳」</a>、全国・職業「総数」）（2026年12月11日確認）。未婚率・割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">自営業主の所得の分布（令和4年就業構造基本調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              総務省「令和4年就業構造基本調査」の第40表には、有業者を男女・配偶関係・年齢・従業上の地位・所得別に集計した値があります。30代男性について、自営業主と正規の職員・従業員の所得（主な仕事からの年間収入・収益）の分布を当サイトで集計したものが下表です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>男性・年齢・働き方</th><th className={th}>総数</th><th className={th}>300万円未満</th><th className={th}>300〜499万円</th><th className={th}>500万円以上</th></tr></thead>
                <tbody>
                  {income.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.n}</td><td className={td}>{r.lt300}</td><td className={td}>{r.mid}</td><td className={td}>{r.ge500}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              割合は、各区分の総数（所得不詳を含む）に占める人数の割合として当サイトが計算したもので、合計は100%になりません。30〜34歳の自営業主は、300万円未満が56.4%と半数を超える一方、500万円以上も18.8%あり、所得の幅が大きいことがわかります。35〜39歳では、自営業主の1,000万円以上は11,300人（5.9%）で、正規の職員・従業員（4.1%）より割合が高くなっています（当サイトによる計算）。
            </p>
            <p>
              なお、同調査の用語の解説では、自営業主の所得を「過去１年間に事業から得た収益、すなわち、売上総額からそれに必要な経費を差し引いたもの」、雇用者の所得を「賃金、給料、手間賃、諸手当、ボーナスなど過去１年間に得た税込みの給与総額」と定義しています。定義が異なるため、同じ金額でも手取りや生活水準が同じとは限りません。また、就業構造基本調査の「自営業主」には、国勢調査の雇人のある業主・雇人のない業主のほか内職者も含まれます。
            </p>
            <p>
              同じ第40表から計算した30〜34歳男性の未婚率は、自営業主53.5%、正規の職員・従業員43.8%です（当サイトによる計算）。国勢調査（業主計45.7%）とは調査の対象・時点・区分が異なるため、値は一致しません。年収と結婚の関係は<Link href="/knowledge/income-male-400/" className="text-[#A08447] underline">年収400万円の男性と結婚</Link>のページでも統計で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHUGYO_T40_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省「令和4年就業構造基本調査」全国結果 第40表 男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）（e-Stat）</a>（2022年10月1日現在、教育「総数」の値）、<a href={SHUGYO_YOUGO_URL} target="_blank" rel="noopener noreferrer" className="underline">同調査「用語の解説」</a>（いずれも2026年12月11日確認）。割合・未婚率は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所で自営業の方が提出する収入証明（2026年12月11日確認）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでレビューしている相談所のうち、公式サイトで自営業・個人事業主の収入証明の書類を確認できた4社を下表にまとめました。記載は各社公式サイトの表現にもとづいています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>自営業の方の収入証明</th><th className={th}>補足（提出の要否など）</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><Link href={a.href} className="text-[#A08447] underline">{a.name}</Link><br /><a href={a.url} target="_blank" rel="noopener noreferrer" className="text-xs underline text-[#2C2C2C]/55">公式サイト</a></td>
                      <td className={td}>{a.doc}</td>
                      <td className={td}>{a.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              確認できた4社はいずれも確定申告書を収入証明として認めており、マリッジプロは納税証明書、エン婚活エージェントは課税証明書も挙げています。確定申告書に記載される事業所得の金額は、総収入金額から必要経費を差し引いた金額です（所得税法第27条第2項）。エン婚活エージェントは書類に記載のない収入は年収に換算できないとしており、セブン結婚相談所は節税している場合や副収入がある場合は相談するよう案内しています。売上と所得のどちらで年収を記載するか、開業して1年未満の場合にどの書類が使えるかは、入会前に無料相談で確認されることをおすすめします。
            </p>
            <p>
              上記以外の相談所（IBJメンバーズなど）については、当サイトが確認した公式FAQに自営業者向けの書類の記載がなかったため掲載していません。収入や雇用形態に関する入会条件は<Link href="/knowledge/freeter/" className="text-[#A08447] underline">フリーターの婚活</Link>のページで5社分を整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={EN_FAQ_URL} target="_blank" rel="noopener noreferrer" className="underline">エン婚活エージェント「よくあるご質問」</a>、<a href={MPRO_PRICE_URL} target="_blank" rel="noopener noreferrer" className="underline">マリッジプロ「料金」</a>（入会時必要書類）、<a href={RINGBELL_FAQ_URL} target="_blank" rel="noopener noreferrer" className="underline">リングベル「よくあるご質問」</a>、<a href={SEVEN_QA_URL} target="_blank" rel="noopener noreferrer" className="underline">セブン結婚相談所「Q&amp;A」</a>、<a href={INCOME_TAX_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">所得税法（e-Gov法令検索）</a> 第27条第2項（いずれも2026年12月11日確認）。条件は変更されることがあるため、最新の内容は各社公式サイトでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚で変わる国民年金の手続き</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              自営業者は通常、国民年金の第1号被保険者です。結婚後の種別と手続きは、配偶者の働き方と扶養に入るかどうかで変わります。日本年金機構の案内と国民年金法をもとに、主なケースを整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>ケース</th><th className={th}>国民年金の扱いと手続き</th></tr></thead>
                <tbody>
                  {nenkin.map((r) => (
                    <tr key={r.c} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.c}</td><td className={td}>{r.r}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              国民年金保険料の納付期限は納付対象月の翌月末日で、納付した保険料は所得税・個人住民税の社会保険料控除の対象になると日本年金機構は案内しています。夫婦とも第1号被保険者となる場合は、2人分の保険料を家計の中でどのように負担するかを結婚前に話し合っておくと安心です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：日本年金機構「<a href={NENKIN_MARRY_URL} target="_blank" rel="noopener noreferrer" className="underline">年金に加入している方が結婚したときの手続き</a>」「<a href={NENKIN_TAISHOKU_URL} target="_blank" rel="noopener noreferrer" className="underline">会社を退職したときの国民年金の手続き</a>」「<a href={NENKIN_HOKENRYO_URL} target="_blank" rel="noopener noreferrer" className="underline">国民年金保険料</a>」「<a href={NENKIN_SANGO_URL} target="_blank" rel="noopener noreferrer" className="underline">国民年金第3号被保険者の保険料について</a>」、<a href={NENKIN_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">国民年金法（e-Gov法令検索）</a> 第7条・第88条（いずれも2026年12月11日確認）。夫婦2人分の保険料は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">国民健康保険は世帯単位</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国民健康保険法では、都道府県の区域内に住所を有する人を国民健康保険の被保険者とし（第5条）、会社員などの健康保険の被保険者や被扶養者は対象外としています（第6条）。保険料は被保険者の属する世帯の世帯主から徴収し（第76条。国民健康保険税を課する市町村を除く）、資格の取得・喪失の届出も世帯主が市町村に行います（第9条）。
            </p>
            <p>
              このため、自営業者同士が結婚して同じ世帯になる場合は、夫婦の国民健康保険が1つの世帯にまとまり、世帯主が保険料を納めることになります。自営業者が会社員の配偶者の健康保険の被扶養者になる場合は、国民健康保険の被保険者ではなくなるため、市区町村への届出が必要です。保険料の算定方法や金額は市区町村によって異なるため、お住まいの市区町村の窓口でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOKUHO_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">国民健康保険法（e-Gov法令検索）</a> 第5条・第6条・第9条・第76条（2026年12月11日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">自営業の方の婚活で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>確認したいこと</th><th className={th}>理由（本ページの統計・公式情報との関係）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>年収としてどの金額を示すか（売上か所得か）</td><td className={td}>相談所は確定申告書などの書類をもとに年収を確認しており、事業所得は総収入金額から必要経費を差し引いた金額であるため</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>収入の変動と、ここ数年の推移</td><td className={td}>30代男性の自営業主は所得の分布の幅が大きく、1年分の書類だけでは事業の状況が伝わりにくいため</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚後に配偶者が事業を手伝うかどうか</td><td className={td}>配偶者が家族従業者として働くか、会社員として働き続けるかで、年金の種別や健康保険の手続きが変わるため</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>国民年金・国民健康保険の保険料の負担</td><td className={td}>夫婦とも第1号被保険者の場合は2人分の国民年金保険料がかかり、国民健康保険は世帯主が納付するため</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              これらは統計や公式情報から考えられる一般的な確認事項です。実際の事業の状況や働き方は人によって異なるため、交際の段階でお相手と率直に話し合うことをおすすめします。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所を検討する場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相談所では、入会時に収入証明のほか、独身証明書や本人確認書類などの提出を求められます。手続きの流れは<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>、相談所の選び方は<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">タイプ別の選び方</Link>、料金は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/souryo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">僧侶（お坊さん）との結婚</Link>
            <Link href="/knowledge/koumuin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">公務員との婚活・お見合い</Link>
            <Link href="/knowledge/income-male-300/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収300万円の男性の婚活</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">退会後の結婚と成婚料</Link>
            <Link href="/knowledge/freeter/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">フリーターの婚活</Link>
            <Link href="/knowledge/nouka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">農家の結婚と婚活</Link>
            <Link href="/knowledge/zeirishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">税理士との婚活</Link>
            <Link href="/knowledge/income-male-400/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収400万円の男性と結婚</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/keieisha/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">経営者・会社役員の婚活</Link>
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

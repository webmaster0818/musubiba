import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次統計・公式公表値から転記・計算（2026-12-24 に当サイトが直接取得して確認）。
// ■ 総務省「令和4年就業構造基本調査」（2022年10月1日現在・全国・標本調査）
//   ・全国結果 第40表（e-Stat statInfId=000040077301、xlsx）：女×配偶関係（総数／うち未婚）×年齢×雇用形態×所得×教育「0_総数」の列。対象は有業者。40〜44歳と45〜49歳を合算
//     未婚の有業者 1,421,200／正規 869,100（61.2%）／非正規 468,300（33.0%）。非正規の内訳 パート196,000・契約97,800・派遣87,800・アルバイト55,200・残り31,500（嘱託・その他）
//     非正規の所得 50万未満20,200／50〜99 50,000／100〜149 91,000／150〜199 87,600／200〜249 101,500／250〜299 50,000／300〜399 38,400／400以上15,900／不詳13,700
//     既婚者などを含む40代女性：有業者6,931,300・非正規3,342,900（48.2%）。未婚は非正規の14.0%
//   ・年収の中央値：各年収階級のなかで人数が均等に分布すると仮定した線形補間による当サイトの推計（年収不詳は除く）。正規383・非正規188・パート148・アルバイト138・派遣231・契約238、既婚者などを含む非正規123（万円）
//   ・地域結果 第1-1表（statInfId=000040077221）：40代未婚女性の人口1,706,000・無業者284,800（16.7%）
//   ・用語：結果の概要（PDF）の用語の解説。未婚＝結婚したことのない者。所得＝本業から通常得ている年間所得（税込み額）。正規・非正規は勤め先での呼称による区分
// ■ 総務省「令和7年国勢調査 人口等基本集計【不詳補完値】」第4-1表（statInfId=000040506664）全国・国籍総数・女の各歳を合算。率＝各区分÷（総数−配偶関係「不詳」）
//   40〜44歳 852,612÷3,686,052=23.1%、45〜49歳 850,677÷4,163,008=20.4%、40代 1,703,289÷7,849,060=21.7%。離別 710,974=9.1%
// ■ 厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 第1表（令和7年 statInfId=000040503822、令和6年 000040320546）妻の届出時年齢
//   令和7年 40〜44歳 初婚11,870・再婚9,129、45〜49歳 4,682・8,202、計16,552・17,331。令和6年 計17,420・17,983
// ■ 結婚相談所の入会条件・収入証明書・料金：各社公式サイト（URL は agencies / costRows）。当サイトがレビューする24社のうち、男性専門のヒーローマリッジ、
//   公式サイトがメンテナンス表示のスマリッジ・エン婚活エージェントを除く21社を分類（2＋7＋4＋8＝21、収入証明 9＋6＋6＝21）
// ■ 費用の割合＝1年総額（入会時の支払い＋月会費×12＋成婚料、税込）÷188万円（非正規の推計中央値）。税・社会保険料を引く前の年収に対する値
// ■ 自治体のセンター：各公式ページ。停止中の19県は components/CenterStopNotice.tsx の15県と岩手県・山形県・徳島県・高知県の各公式告知を 2026-12-24 に再確認し、再開の案内は0。2026-12-25 に山口県を加えて20県を再確認（再開0）
// ■ 社会保険・税：日本年金機構・厚生労働省・国税庁の各ページ（SS_ / NTA_ の URL）
// ■ 書き分け：25〜39歳の年収・働き方は futsuu-josei、雇用形態別の未婚率は freeter、各歳別の婚姻件数の一覧は 40s、500万円以上は income-female-500、24社の入会年齢は nyukai-nenrei

const CHECKED = "2026年12月24日";
const ESS_T40_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077301";
const ESS_B1_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077221";
const ESS_TERM_URL = "https://www.stat.go.jp/data/shugyou/2022/pdf/kgaiyou.pdf";
const CENSUS25_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506664";
const VITAL25_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503822";
const VITAL24_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040320546";
const SS_WAGE_URL = "https://www.nenkin.go.jp/oshirase/taisetu/jigyosho/2026/202610/100104.html";
const SS_SHORT_URL = "https://www.nenkin.go.jp/service/kounen/tekiyo/jigyosho/tanjikan.html";
const SS_THIRD_URL = "https://www.nenkin.go.jp/service/kokunen/kanyu/20140710-04.html";
const SS_KABE_URL = "https://www.mhlw.go.jp/stf/taiou_001_00002.html";
const NTA_SPOUSE_URL = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm";
const NTA_SPECIAL_URL = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1195.htm";

const TITLE = "40代・非正規の女性の婚活｜働く未婚女性の33.0%が非正規、年収は推計中央値188万円・結婚相談所21社の入会条件";
const DESCRIPTION =
  "40代の働く未婚女性のうち、非正規は約46.8万人（33.0%）、年収の中央値は推計188万円です。結婚相談所21社の公式サイトで確認した女性の入会条件と収入証明書の扱い、年収に対する費用の割合、2026年12月時点の社会保険の要件を掲載しています。";

// 就業構造基本調査 第40表（40〜49歳の女性・有業者）
const incomeRows = [
  { label: "100万円未満", non: "15.0%", reg: "0.8%", all: "36.4%" },
  { label: "100万〜199万円", non: "38.1%", reg: "5.2%", all: "40.7%" },
  { label: "200万〜249万円", non: "21.7%", reg: "11.7%", all: "11.7%" },
  { label: "250万〜299万円", non: "10.7%", reg: "11.4%", all: "4.9%" },
  { label: "300万〜399万円", non: "8.2%", reg: "24.2%", all: "3.5%" },
  { label: "400万円以上", non: "3.4%", reg: "45.0%", all: "1.5%" },
  { label: "年収不詳", non: "2.9%", reg: "1.6%", all: "1.3%" },
];

const typeRows = [
  { label: "パート", n: "19.6万人", med: "約148万円", low: "72.4%", over: "7.7%" },
  { label: "契約社員", n: "9.8万人", med: "約238万円", low: "26.0%", over: "41.8%" },
  { label: "派遣社員", n: "8.8万人", med: "約231万円", low: "32.1%", over: "38.5%" },
  { label: "アルバイト", n: "5.5万人", med: "約138万円", low: "68.3%", over: "7.8%" },
];

type Agency = { name: string; href: string; cond: string; doc: string; url: string };

const openAgencies: Agency[] = [
  { name: "ツヴァイ", href: "/review/zwei/", cond: "女性は18歳以上（高校生を除く）。「雇用形態は問いませんが、収入証明の提出が必要」と記載", doc: "必要", url: "https://www.zwei.com/price/" },
  { name: "Code For Marriage", href: "/review/code-for-marriage/", cond: "独身で真剣に結婚を希望する方。「年齢や職業に制限はありません」と記載", doc: "女性の扱いは確認できず", url: "https://cf-m.jp/faq" },
];

const maleOnlyAgencies: Agency[] = [
  { name: "naco-do", href: "/review/naco-do/", cond: "20歳以上。定職は男性の条件", doc: "女性の扱いは確認できず", url: "https://naco-do.com/question/" },
  { name: "ウェルスマ", href: "/review/wellsma/", cond: "満20歳以上65歳未満。定職は男性の条件", doc: "収入証明を確認すると記載", url: "https://www.wealsma.com/faq/" },
  { name: "オーネット", href: "/review/onet/", cond: "20歳以上。定職は男性の条件", doc: "必要（全員が提出と記載）", url: "https://onet.co.jp/service/qa/" },
  { name: "サンマリエ", href: "/review/sunmarie/", cond: "20歳以上。定職は男性の条件", doc: "定職をお持ちの方は必要", url: "https://www.sunmarie.co.jp/merit/" },
  { name: "東京フォリパートナー", href: "/review/folli-partner/", cond: "20歳以上。安定した収入は男性の条件", doc: "必要（勤務先を確認できるものも必要）", url: "https://folli.jp/faq/" },
  { name: "パートナーエージェント", href: "/review/partner-agent/", cond: "20歳以上。安定した収入は男性の条件", doc: "女性の扱いは確認できず", url: "https://www.p-a.jp/visitor/questions/" },
];

const womenCondAgencies: Agency[] = [
  { name: "nikoブライダル", href: "/review/niko-bridal/", cond: "20歳以上。男女とも「定職・定収入のある方（年収は250万円以上）」", doc: "年収を公開する場合のみ", url: "https://www.niko-bridal.jp/plan" },
  { name: "マーズカフェ", href: "/review/mars-cafe/", cond: "「20歳以上で定職をお持ちの方」（男女の区別の記載なし）", doc: "女性の扱いは確認できず", url: "https://marzcafe.com/qa/" },
  { name: "P!っと縁結び", href: "/review/pitto/", cond: "男女とも20歳以上で「経済的・身体的・精神的に支障のない方」", doc: "必要", url: "https://pi-enmusubi.pipjapan.co.jp/faq" },
  { name: "IBJメンバーズ", href: "/review/ibj-members/", cond: "女性は20〜39歳・年収250万円以上。40代の女性は対象外", doc: "必要", url: "https://www.loungemembers.com/faq" },
  { name: "リングベル", href: "/review/ringbell/", cond: "女性は満20〜39歳で、40代の女性は対象外（収入の条件は男性のみ）", doc: "任意（年収を公開する場合は必須）", url: "https://ringbell-marriage.com/faq" },
];

const agencyGroups = [
  { head: "雇用形態・職業を問わないと記載", rows: openAgencies },
  { head: "仕事・収入の条件を男性だけに記載", rows: maleOnlyAgencies },
  { head: "女性にも仕事・収入・年齢の上限の条件を記載", rows: womenCondAgencies },
];

// 1年総額＝入会時の支払い＋月会費×12＋成婚料。割合の分母は188万円
const costRows = [
  { name: "セブン結婚相談所", href: "/review/seven/", formula: "9,800円＋9,800円×12＋50,000円", total: "177,400円", rate: "9.4%", act: "127,400円（6.8%）", url: "https://seven-007.net/price/" },
  { name: "ベルロード縁結びサポート（1ヶ月プラン）", href: "/review/bellroad/", formula: "30,000円＋9,800円×12＋80,000円", total: "227,600円", rate: "12.1%", act: "147,600円（7.9%）", url: "https://online.bell-road.com/sitsu/" },
  { name: "ウェルスマ（マイペースプラン）", href: "/review/wellsma/", formula: "19,800円＋9,800円×12＋109,800円", total: "247,200円", rate: "13.1%", act: "137,400円（7.3%）", url: "https://www.wealsma.com/plan-2/" },
  { name: "naco-do（シンプルプラン）", href: "/review/naco-do/", formula: "66,000円＋16,800円×12＋0円", total: "267,600円", rate: "14.2%", act: "267,600円（14.2%）", url: "https://naco-do.com/price" },
  { name: "ツヴァイ（ご紹介プラン）", href: "/review/zwei/", formula: "118,800円＋15,950円×12＋0円", total: "310,200円", rate: "16.5%", act: "310,200円（16.5%）", url: "https://www.zwei.com/price/" },
];

const centerRows = [
  { pref: "宮城県", name: "みやマリ！", href: "/knowledge/sendai/", fee: "11,000円（2年間）", age: "面談時に20歳代の方は5,500円", doc: "直近の源泉徴収票など", url: "https://miya-mari.net/guide/" },
  { pref: "埼玉県", name: "恋たま", href: "/knowledge/kumagaya/", fee: "16,000円（2年間。市町村や勤務先が会員の方は11,000円）", age: "20歳以上", doc: "所得証明書・確定申告書の控え・源泉徴収票のいずれか", url: "https://koitama.jp/term/" },
  { pref: "東京都", name: "TOKYO縁結び", href: "/knowledge/deai-tokyo/", fee: "11,000円（2年間）", age: "18歳以上", doc: "年収を確認できる書類（源泉徴収票など）", url: "https://www.futari-story.metro.tokyo.lg.jp/ai-matching/" },
  { pref: "愛知県", name: "あいマリ", href: "/knowledge/okazaki/", fee: "無料", age: "確認したページに上限の記載なし", doc: "源泉徴収票・所得証明書・確定申告書控えなど", url: "https://ai-mari.pref.aichi.jp/beginner/" },
  { pref: "京都府", name: "きょう婚ナビ", href: "/knowledge/fukuchiyama/", fee: "3,000円（1回限り）", age: "20歳以上。上限なしと明記", doc: "必要書類に収入の証明の記載なし", url: "https://pref-kyoto-konkatsu.jp/faq/" },
  { pref: "兵庫県", name: "はばタン会員", href: "/knowledge/hyogo-deai/", fee: "5,000円（年間）", age: "20歳以上", doc: "就労状況等を確認する書類（給与明細・源泉徴収票・社員証などのいずれか）", url: "https://habatan-hyogo.jp/pages/habatan_terms" },
  { pref: "大分県", name: "OITAえんむす部", href: "/knowledge/oita/", fee: "10,000円（2年間）", age: "20歳以上、おおむね40歳代まで", doc: "任意（年収を公開する方のみ）", url: "https://oita-enmusubu.com/beginner/" },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/hiseiki-40dai-josei/" },
};

const faqs = [
  {
    q: "40代で非正規雇用の女性でも、結婚相談所に入会できますか？",
    a: "入会できる相談所があります。当サイトが2026年12月24日に公式サイトで確認した21社では、ツヴァイが「雇用形態は問いません」、Code For Marriageが「年齢や職業に制限はありません」と記載しています。naco-do、オーネット、サンマリエなどは、定職や安定した収入の条件を男性だけに設けています。いずれも入会審査や必要書類があるため、申し込みの前に無料相談でご確認ください。",
  },
  {
    q: "パートや派遣の場合、収入証明書は必要ですか？",
    a: "相談所によって異なります。確認した21社のうち、9社は必要書類や確認事項に収入の証明を挙げています。セブン結婚相談所、ベルロード縁結びサポート、流山おおたかの森結婚相談所、マリッジプロ、nikoブライダル、リングベルの6社は、男性のみ必須、または女性は任意・年収を公開する場合に提出としています。残る6社は、女性の扱いを確認できませんでした。",
  },
  {
    q: "40代の未婚女性で、非正規で働いている方はどのくらいいますか？",
    a: "総務省の令和4年就業構造基本調査を当サイトで集計すると、40〜49歳の未婚女性の有業者142万1,200人のうち、非正規の職員・従業員は46万8,300人で33.0%です。正規の職員・従業員は61.2%です。ここでの未婚は結婚したことのない方を指し、離婚・死別を経験した方と既婚の方は含みません。",
  },
  {
    q: "非正規だと結婚しにくいのでしょうか？",
    a: "40代の女性について、結婚の件数や成婚率を雇用形態別に示した公的統計は確認できませんでした。そのため、非正規であることが結婚のしやすさに影響するかどうかは、本ページの統計からは判断できません。令和7年に婚姻届を出した40代の女性は33,883人で、初婚が16,552人、再婚が17,331人です。",
  },
  {
    q: "結婚した後にパートで働く場合、年収の壁はどうなっていますか？",
    a: "社会保険の加入要件のうち、月額8.8万円以上（年収約106万円）という賃金の要件は2026年10月1日に撤廃されました。現在は、従業員51人以上の企業などで週20時間以上働き、学生でない方は、原則として勤め先の健康保険・厚生年金保険に加入します。加入の要件に当てはまらない方が配偶者の扶養に入る場合は、原則として年収130万円未満であることが要件です。",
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
  headline: TITLE,
  description: DESCRIPTION,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/hiseiki-40dai-josei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "40代・非正規の女性の婚活", item: "https://mu-su-bi-ba.com/knowledge/hiseiki-40dai-josei/" },
  ],
};

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const extSmall = { target: "_blank", rel: "noopener noreferrer", className: "text-xs underline text-[#2C2C2C]/55" } as const;
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const thName = "px-4 py-3 font-medium text-[#2C2C2C] min-w-[150px]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const linkCls = "text-[#A08447] underline";
const h2Cls = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const h3Cls = "text-base font-medium text-[#2C2C2C] pt-2";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const note = "text-xs text-[#2C2C2C]/55";

export default function KnowledgeHiseiki40daiJosei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "40代・非正規の女性の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          40代・非正規の女性の婚活｜年収の分布と、結婚相談所の入会条件・費用の割合
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（統計はe-Statの統計表、入会条件・料金・制度は各公式サイトで同日に確認。割合の集計と中央値の推計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />女性の雇用形態を問わない相談所があり、確認する項目は「年齢の上限」と「収入証明書」です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>人数と年収</strong>：40代の働く未婚女性のうち、非正規は約46.8万人で<strong>33.0%</strong>です。年収の中央値は推計<strong>約188万円</strong>、正規の方は約383万円です（2022年10月時点）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>入会条件</strong>：確認した21社のうち、ツヴァイとCode For Marriageは雇用形態や職業を問わないと記載しています。7社は、定職や収入の条件を男性だけに設けています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>対象外になる例</strong>：IBJメンバーズとリングベルは、女性の年齢の上限が39歳です。nikoブライダルは、男女とも定職と年収250万円以上を条件としています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>費用</strong>：民間の1年総額の中央値399,200円は、年収188万円の<strong>21.2%</strong>にあたります。総額が177,400円の相談所では9.4%です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2Cls}>40代の働く未婚女性のうち、非正規は33.0%です</h2>
          <div className={body}>
            <p>
              総務省の令和4年就業構造基本調査には、配偶関係・年齢・雇用形態・年収を組み合わせた集計表があります。40〜49歳の未婚女性で働いている方は142万1,200人です。このうち正規の職員・従業員が86万9,100人（61.2%）、非正規の職員・従業員が<strong>46万8,300人（33.0%）</strong>でした。割合は40〜44歳で33.1%、45〜49歳で32.8%と、ほとんど変わりません。
            </p>
            <p>
              仕事をしていない方も含めた40代の未婚女性170万6,000人を分母にすると、非正規は27.4%、仕事をしていない方は16.7%です。
            </p>
            <h3 className={h3Cls}>年収の分布（40〜49歳の女性）</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={thName}>年収（主な仕事・税込み）</th><th className={th}>非正規・未婚</th><th className={th}>正規・未婚</th><th className={th}>参考：非正規・既婚者などを含む全体</th></tr></thead>
                <tbody>
                  {incomeRows.map((r) => (
                    <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={td}>{r.label}</td><td className={td}><strong>{r.non}</strong></td><td className={td}>{r.reg}</td><td className={td}>{r.all}</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]"><td className={td}>中央値（当サイトの推計）</td><td className={td}><strong>約188万円</strong></td><td className={td}>約383万円</td><td className={td}>約123万円</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>人数</td><td className={td}>46万8,300人</td><td className={td}>86万9,100人</td><td className={td}>334万2,900人</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              未婚で非正規の方は、年収200万円未満が53.1%を占めます。一方で、250万円以上の方も22.3%います。
            </p>
            <p>
              「40代の非正規の女性」全体の統計には既婚の方が多く含まれ、未婚の方は14.0%にとどまります。全体の中央値は約123万円で、未婚の方の約188万円とは差があります。ご自身の状況と比べる際は、未婚の方の列をご覧ください。
            </p>
            <h3 className={h3Cls}>非正規の働き方別の年収（40〜49歳・未婚）</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>勤め先での呼称</th><th className={th}>人数</th><th className={th}>年収の中央値（推計）</th><th className={th}>200万円未満</th><th className={th}>250万円以上</th></tr></thead>
                <tbody>
                  {typeRows.map((r) => (
                    <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={td}>{r.label}</td><td className={td}>{r.n}</td><td className={td}><strong>{r.med}</strong></td><td className={td}>{r.low}</td><td className={td}>{r.over}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              同じ非正規でも、契約社員・派遣社員とパート・アルバイトでは、年収の中央値に80万円以上の差があります。年収250万円以上を条件とする相談所を検討する場合は、直近の源泉徴収票で金額をご確認ください。
            </p>
            <p className={note}>出典：総務省「令和4年就業構造基本調査」<a href={ESS_T40_URL} {...ext}>全国結果 第40表</a>・<a href={ESS_B1_URL} {...ext}>地域結果 第1-1表</a>、用語は<a href={ESS_TERM_URL} {...ext}>結果の概要（PDF）</a>の用語の解説（2022年10月1日現在。いずれも{CHECKED}確認）。「未婚」は結婚したことのない方で、既婚・離別・死別の方は含みません。「非正規」はパート・アルバイト・派遣社員・契約社員・嘱託などで、勤め先での呼称による区分です。表に掲載していない嘱託・その他は合計約3.2万人です。中央値は、各年収区分のなかで人数が均等に分布すると仮定した当サイトの推計で、年収不詳の方を除いています。標本調査のため、目安としてご覧ください。四捨五入により合計が100%にならない場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>40代の女性の未婚率は21.7%、2025年の婚姻は33,883人です</h2>
          <div className={body}>
            <p>
              令和7年国勢調査では、40代の女性の未婚率は<strong>21.7%</strong>（170万3,289人）です。離別の方も9.1%います。婚姻届を出した40代の女性は2025年に33,883人で、初婚が<strong>16,552人</strong>、再婚が<strong>17,331人</strong>でした。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>未婚率（女性）</th><th className={th}>初婚の人数</th><th className={th}>再婚の人数</th><th className={th}>再婚の割合</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>40〜44歳</td><td className={td}>23.1%</td><td className={td}>11,870人</td><td className={td}>9,129人</td><td className={td}>43.5%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>45〜49歳</td><td className={td}>20.4%</td><td className={td}>4,682人</td><td className={td}>8,202人</td><td className={td}>63.7%</td></tr>
                  <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]"><td className={td}>40代の合計</td><td className={td}><strong>21.7%</strong></td><td className={td}><strong>16,552人</strong></td><td className={td}><strong>17,331人</strong></td><td className={td}><strong>51.1%</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2024年は初婚17,420人、再婚17,983人で、2025年はどちらも前年より少なくなっています。初婚の人数は、40代の未婚女性100人に対して年間約1人の規模です。結婚を希望していない方も分母に含まれるため、婚活をしている方の成婚の割合を示すものではありません。
            </p>
            <p>
              婚姻の統計には雇用形態の項目がありません。非正規の方が何人結婚したか、正規の方と結婚のしやすさに差があるかは、この統計からは分かりません。40歳から44歳までの1歳ごとの件数は<Link href="/knowledge/40s/" className={linkCls}>42歳・40代の婚活の現状</Link>、離婚後の手続きや期間は<Link href="/knowledge/saikon/" className={linkCls}>離婚後の再婚</Link>のページに掲載しています。
            </p>
            <p className={note}>出典：総務省「令和7年国勢調査 人口等基本集計」<a href={CENSUS25_URL} {...ext}>不詳補完値 第4-1表</a>（全国・国籍総数。各歳の人数を合算し、配偶関係「不詳」を除いて当サイトが計算）、厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 第1表（<a href={VITAL25_URL} {...ext}>令和7年</a>・<a href={VITAL24_URL} {...ext}>令和6年</a>。妻の届出時の年齢。5歳ごとの合計と割合は当サイトが計算）。いずれも{CHECKED}確認。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>結婚相談所21社の入会条件：女性の雇用形態・収入証明書・年齢の上限</h2>
          <div className={body}>
            <p>
              当サイトがレビューしている24社のうち、公式サイトで条件を確認できた21社を分類しました。男性専門のヒーローマリッジと、公式サイトがメンテナンス表示だったスマリッジ・エン婚活エージェントは除いています。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>雇用形態または職業を問わないと記載</strong>：2社</li>
              <li><strong>定職・収入の条件を男性だけに記載</strong>：7社（リングベルを含む）</li>
              <li><strong>女性も対象になる仕事・収入などの条件を記載</strong>：4社（IBJメンバーズを含む）</li>
              <li><strong>雇用形態・収入の条件の記載を確認できず</strong>：8社</li>
            </ul>
            <p>
              女性のパート・派遣社員・無職の方をそれぞれ挙げて、入会の可否を明記している社は見つかりませんでした。条件が男性だけに書かれている場合も、仕事をしていない女性の入会が必ず認められるとは限りません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={thName}>相談所</th><th className={th}>女性の入会条件（公式の記載）</th><th className={thName}>女性の収入証明書</th></tr></thead>
                {agencyGroups.map((g) => (
                  <tbody key={g.head}>
                    <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]"><th colSpan={3} scope="colgroup" className="px-4 py-2 text-left text-xs font-medium text-[#A08447]">{g.head}</th></tr>
                    {g.rows.map((a) => (
                      <tr key={a.name} className="border-t border-[#E5DCCF] align-top">
                        <td className={td}><Link href={a.href} className={linkCls}>{a.name}</Link><br /><a href={a.url} {...extSmall}>公式サイト</a></td>
                        <td className={td}>{a.cond}</td>
                        <td className={td}>{a.doc}</td>
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
            <p>
              nikoブライダルとIBJメンバーズの条件である年収250万円以上に当てはまる方は、40代・未婚・非正規の女性の<strong>22.3%</strong>です。契約社員では41.8%、派遣社員では38.5%、パートでは7.7%となります。
            </p>
            <h3 className={h3Cls}>雇用形態・収入の条件の記載を確認できなかった8社</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>収入証明書は男性のみ、または女性は任意</strong>：<Link href="/review/seven/" className={linkCls}>セブン結婚相談所</Link>（20〜59歳）、<Link href="/review/bellroad/" className={linkCls}>ベルロード縁結びサポート</Link>、<Link href="/review/nagareyama-otakanomori/" className={linkCls}>流山おおたかの森結婚相談所</Link>、<Link href="/review/marriage-pro/" className={linkCls}>マリッジプロ</Link>。マリッジプロは、年収を公開する女性には提出を求め、社員証などの勤務先の確認書類も挙げています。</li>
              <li><strong>必要書類に収入の証明を記載</strong>：<Link href="/review/musbell/" className={linkCls}>ムスベル</Link>（20歳以上。年齢に限らず入会できると記載）、<Link href="/review/fiore/" className={linkCls}>フィオーレ</Link>（20歳以上。コースごとの入会規定と審査あり）</li>
              <li><strong>女性の収入証明書の扱いを確認できず</strong>：<Link href="/review/bridal-tulip/" className={linkCls}>Bridalチューリップ</Link>（20歳以上。42歳以上は別プラン）、<Link href="/review/excellence-aoyama/" className={linkCls}>エクセレンス青山</Link>（女性は21歳以上。年齢の上限なしと記載。収入を証明できるものとして示しているのは男性の書類のみ）</li>
            </ul>
            <h3 className={h3Cls}>無料相談で確認しておきたい項目</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>現在の雇用形態（パート・派遣社員・契約社員・無職）で入会の審査を受けられるか</li>
              <li>収入証明書が必要か。勤め始めて1年未満の場合や、勤め先が複数ある場合に使える書類は何か</li>
              <li>プロフィールに年収を載せない選択ができるか。載せない場合に、お相手からの見え方がどう変わるか</li>
              <li>40代の女性会員の人数と、直近1年の成婚の実績</li>
            </ul>
            <p>
              リングベルは、給与明細数ヶ月分から計算した見込み年収は使えず、1年分の年収がわかる書類が必要だと案内しています。転職や契約の更新が近い方は、書類を用意できる時期も含めてご相談ください。24社の入会年齢は<Link href="/knowledge/nyukai-nenrei/" className={linkCls}>結婚相談所は何歳から入会できるか</Link>、男性を含む雇用形態の条件は<Link href="/knowledge/freeter/" className={linkCls}>フリーターの婚活</Link>のページで整理しています。
            </p>
            <p className={note}>出典：表と本文のリンク先の各社公式サイトと、<a href="https://seven-007.net/price/" {...ext}>セブン結婚相談所</a>、<a href="https://online.bell-road.com/%e5%85%a5%e4%bc%9a%e6%99%82%e3%81%ab%e5%bf%85%e8%a6%81%e3%81%aa%e6%9b%b8%e9%a1%9e/" {...ext}>ベルロード縁結びサポート</a>、<a href="https://n-otakanomori.com/faq/" {...ext}>流山おおたかの森結婚相談所</a>、<a href="https://prop-p.com/price/" {...ext}>マリッジプロ</a>、<a href="https://www.musbell.co.jp/faq/" {...ext}>ムスベル</a>、<a href="https://www.total-marriage.com/pricing/" {...ext}>フィオーレ</a>、<a href="https://bridal-tulip.info/" {...ext}>Bridalチューリップ</a>、エクセレンス青山（<a href="https://www.excellence-aoyama.jp/question.html" {...ext}>質問</a>・<a href="https://www.excellence-aoyama.jp/nyukai.html" {...ext}>入会案内</a>）、<a href="https://www.wealsma.com/" {...ext}>ウェルスマ（書類の確認）</a>。いずれも{CHECKED}確認。条件と必要書類は変更される場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>費用の目安：1年総額は年収188万円の何%にあたるか</h2>
          <div className={body}>
            <p>
              当サイトが調べた民間22社の1年総額は125,400円〜807,400円で、中央値は399,200円です。非正規の40代未婚女性の年収の中央値（約188万円）で割ると、次のようになります。
            </p>
            <p className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-xl px-5 py-4">
              399,200円 ÷ 1,880,000円 ＝ <strong>21.2%</strong>（年収約383万円の正規の方では10.4%）
            </p>
            <p>
              22社には、男性専門の相談所と、確認日の時点でメンテナンス表示のため新規の申し込みを確認できなかった相談所も含まれます。そこで、40代の女性が年齢の条件に当てはまり、確認日に公式サイトで料金を確認できた5社について、総額と割合を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={thName}>相談所（プラン）</th><th className={th}>計算式（入会時＋月会費×12＋成婚料）</th><th className={th}>1年総額</th><th className={th}>年収188万円に対する割合</th><th className={th}>成婚料を除いた額</th></tr></thead>
                <tbody>
                  {costRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href={r.href} className={linkCls}>{r.name}</Link><br /><a href={r.url} {...extSmall}>公式の料金</a></td><td className={td}>{r.formula}</td><td className={td}><strong>{r.total}</strong></td><td className={td}><strong>{r.rate}</strong></td><td className={td}>{r.act}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              成婚料は、成婚が決まったときに支払う費用です。年収に対する負担を考える際は、成婚に至らなくてもかかる「成婚料を除いた額」もあわせてご確認ください。5社の比較では、総額が最も低いセブン結婚相談所が、成婚料を除いた額でも最も低くなりました。
            </p>
            <p>
              年収は税金や社会保険料を引く前の金額のため、手取りに対する負担は表の割合より大きくなります。写真撮影、独身証明書などの書類の取得、お見合いの飲食代と交通費も別にかかります。22社の料金は<Link href="/knowledge/cost/" className={linkCls}>結婚相談所の料金</Link>、貯蓄との関係は<Link href="/knowledge/chokin/" className={linkCls}>婚活と貯金</Link>のページで確認できます。
            </p>
            <p className={note}>出典：各社公式サイトの料金（{CHECKED}確認・税込）から当サイトが計算。オプション、割引、期間限定のキャンペーンは含みません。セブン結婚相談所は、活動1年ごとの更新料16,200円と、退会・成婚退会時の手数料1,800円が別にかかります。ツヴァイは、別プランでIBJの会員と成婚した場合に成婚料220,000円がかかります。22社の範囲と中央値は当サイトの実査値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>費用を抑える選択肢：自治体の結婚支援センター</h2>
          <div className={body}>
            <div className="border border-[#A08447] rounded-xl px-5 py-4 space-y-2">
              <p><strong>お申し込みの前に、システムの稼働状況をご確認ください。</strong>2026年12月7日以降、自治体のマッチングシステムの停止が相次いでいます。当サイトが2026年12月25日に各公式ページを確認したところ、次の20県で停止の案内が続いており、再開の案内は確認できませんでした。</p>
              <p>岩手県・山形県・新潟県・富山県・石川県・長野県・岐阜県・静岡県・三重県・鳥取県・島根県・岡山県・山口県・徳島県・香川県・愛媛県・高知県・熊本県（熊本市など）・宮崎県・鹿児島県</p>
              <p>停止中も相談やイベントを続けているセンターがあります。告知の内容と日付は<Link href="/knowledge/ai-konkatsu-jichitai/" className={linkCls}>自治体のAI婚活</Link>と各県のページでご確認ください。</p>
            </div>
            <p>
              停止の案内が見当たらず、40代の女性が年齢の条件に当てはまる公的なセンターの例は次のとおりです。登録料は2年間で0円〜16,000円程度と、民間の相談所より低く設定されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={thName}>実施主体・名称</th><th className={th}>登録料</th><th className={th}>年齢に関する記載</th><th className={th}>収入・仕事に関する書類</th></tr></thead>
                <tbody>
                  {centerRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.pref}<br /><Link href={r.href} className={linkCls}>{r.name}</Link><br /><a href={r.url} {...extSmall}>公式サイト</a></td><td className={td}>{r.fee}</td><td className={td}>{r.age}</td><td className={td}>{r.doc}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              TOKYO縁結びの登録料11,000円は、年収188万円の約0.6%です。公的なセンターでも、収入や勤務先の書類を求められることが多くあります。確認した範囲では、大分県は年収を公開する方のみの提出で、京都府の必要書類には収入の証明の記載がありませんでした。登録には、県内での居住・勤務や移住の希望などの条件もあります。
            </p>
            <p className={note}>出典：表の各公式サイト（埼玉県の書類は<a href="https://koitama.jp/flow/" {...ext}>ご利用の流れ</a>）。停止の案内は、<a href="https://www.ikiiki-iwate.jp/7516" {...ext}>岩手県</a>、<a href="https://www.dsc-yamagata.jp/2026/12/21/1221/" {...ext}>山形県</a>、<a href="https://www.pref.niigata.lg.jp/sec/kodomokatei/0812101.html" {...ext}>新潟県</a>、<a href="https://www.msc-toyama.jp/" {...ext}>富山県</a>、<a href="https://kekkon.i-oyacomi.net/notice/263/" {...ext}>石川県</a>、<a href="https://www.cheerful-nagano.com/news-marriage/33293/" {...ext}>長野県</a>、<a href="https://www.pref.gifu.lg.jp/page/8309.html" {...ext}>岐阜県</a>、<a href="https://sigma-jp.co.jp/education/public/shizumari_temporary/" {...ext}>静岡県</a>、<a href="https://deai-mie.jp/" {...ext}>三重県</a>、<a href="https://entry-tottori.jp/news/10459/" {...ext}>鳥取県</a>、<a href="https://www.shimane-enmusubi.com/archives/4717" {...ext}>島根県</a>、<a href="https://www.pref.okayama.lg.jp/page/1070417.html" {...ext}>岡山県</a>、<a href="https://www.pref.yamaguchi.lg.jp/soshiki/51/372962.html" {...ext}>山口県</a>、<a href="https://www.pref.tokushima.lg.jp/ippannokata/kurashi/kekkonshien/7318653/" {...ext}>徳島県</a>、<a href="https://www.pref.kochi.lg.jp/doc/2026120900295/" {...ext}>高知県</a>、<a href="https://www.pref.kagawa.lg.jp/kosodate-kyoiku/shoshika-kekkon/1022078/1027149/index.html" {...ext}>香川県</a>、<a href="https://www.pref.ehime.jp/page/7035.html" {...ext}>愛媛県</a>、<a href="https://www.city.kumamoto.jp/kiji00358895/index.html" {...ext}>熊本市</a>、<a href="https://www.miyazakikekkon.com/post-news/3858/" {...ext}>宮崎県</a>、<a href="https://www.pref.kagoshima.jp/ab14/kagosapo-deai.html" {...ext}>鹿児島県</a>（表は{CHECKED}、停止の案内は2026年12月25日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>結婚後の社会保険と税：2026年12月時点の主な基準</h2>
          <div className={body}>
            <p>
              社会保険の「106万円の壁」と呼ばれていた賃金の要件は、<strong>2026年10月1日に撤廃</strong>されました。現在は、年収の額ではなく、週の所定労働時間と勤め先の規模が主な基準です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={thName}>項目</th><th className={th}>確認日時点の基準</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>勤め先の健康保険・厚生年金保険への加入（短時間労働者）</td><td className={td}>週の所定労働時間が20時間以上、従業員数51人以上の企業など、学生ではないこと。企業の規模は2027年10月から36人以上に広がる予定です</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>配偶者の扶養（国民年金の第3号被保険者）</td><td className={td}>20歳以上60歳未満で、厚生年金保険に加入する配偶者に扶養され、原則として年収130万円未満。130万円未満でも、上の加入の要件に当てはまる方は対象になりません</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>配偶者控除（所得税・令和8年分）</td><td className={td}>配偶者の合計所得金額が62万円以下。給与のみの場合は年収136万円以下です。控除を受ける方の合計所得金額が1,000万円を超えると対象外です</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              配偶者の合計所得金額が62万円を超えても、133万円までは配偶者特別控除の対象になり、控除額は所得に応じて変わります。
            </p>
            <p>
              40代・未婚・非正規の女性では、年収150万円以上の方が62.7%を占めます。この方々が結婚後も同じ収入で働く場合は、原則として配偶者の扶養には入らず、勤め先の社会保険、または国民健康保険と国民年金にご自身で加入することになります。交際中に働き方を話し合う際は、扶養に入ることを前提とせず、希望する労働時間と勤め先の要件を確認すると具体的に検討できます。共働きに関する統計は<Link href="/knowledge/tomobataraki/" className={linkCls}>婚活と共働き</Link>、お子さまがいる方の手当と控除は<Link href="/knowledge/single-mother/" className={linkCls}>シングルマザーの婚活・再婚</Link>のページをご覧ください。
            </p>
            <p className={note}>出典：日本年金機構「<a href={SS_WAGE_URL} {...ext}>短時間労働者に係る賃金要件の撤廃</a>」（2026年10月1日更新）・「<a href={SS_SHORT_URL} {...ext}>短時間労働者に対する健康保険・厚生年金保険の適用の拡大</a>」・「<a href={SS_THIRD_URL} {...ext}>国民年金に加入するための手続き</a>」、厚生労働省「<a href={SS_KABE_URL} {...ext}>年収の壁への対応</a>」、国税庁タックスアンサー<a href={NTA_SPOUSE_URL} {...ext}>No.1191 配偶者控除</a>・<a href={NTA_SPECIAL_URL} {...ext}>No.1195 配偶者特別控除</a>（いずれも{CHECKED}確認）。最低賃金の減額の特例を受ける方など、例外があります。個別の判断は、勤め先・年金事務所・税務署にご確認ください。年収150万円以上の割合は、年収不詳の方を含む有業者を分母に当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li>40代の女性の婚姻件数や成婚率を、正規・非正規の雇用形態別に示した公的統計</li>
              <li>結婚相談所の40代の女性会員のうち、非正規の方が占める割合と成婚の実績</li>
              <li>パート・派遣社員・無職の女性それぞれについて、入会の可否を明記した公式の記載</li>
              <li>スマリッジとエン婚活エージェントの現在の入会条件（確認日の時点で公式サイトがメンテナンス表示）</li>
              <li>停止している自治体のマッチングシステムの再開日</li>
              <li>令和4年より新しい、配偶関係・雇用形態・年収を組み合わせた就業構造基本調査の集計</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/40s/" className={pill}>42歳・40代の婚活の現状</Link>
            <Link href="/knowledge/futsuu-josei/" className={pill}>婚活の「普通の女性」とは</Link>
            <Link href="/knowledge/income-female-500/" className={pill}>年収500万円以上の女性と結婚</Link>
            <Link href="/knowledge/freeter/" className={pill}>フリーターの婚活</Link>
            <Link href="/knowledge/tomobataraki/" className={pill}>婚活と共働き</Link>
            <Link href="/knowledge/chokin/" className={pill}>婚活と貯金</Link>
            <Link href="/knowledge/single-mother/" className={pill}>シングルマザーの婚活・再婚</Link>
            <Link href="/knowledge/konkatsu-umakuikanai-josei/" className={pill}>婚活がうまくいかない女性へ</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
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

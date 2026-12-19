import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「経営者 婚活」。数値・条文・料金はすべて一次情報から転記・計算（2026-12-20 確認）。原本と計算スクリプトは /tmp/kw1220n2-mu/keieisha/ に保存。
// ・役員・経営者の未婚率：令和2年国勢調査 抽出詳細集計 第7表（男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数）。
//   総数（statInfId=000032266803）・未婚（000032266818）・配偶関係「不詳」（000032266805）の xlsx（fileKind=0）、シート d07-01、全国。
//   職業「02_法人・団体役員」「A_管理的職業従事者」の総数列（I列）と、職業「0_総数」の従業上の地位 N列＝2_役員・O列＝3_雇人のある業主・K列＝11_正規の職員・従業員・I列＝総数。
//   例：男40〜44歳 法人・団体役員＝2046行、職業総数＝2043行（3ファイルとも同じ行番号）。
//   未婚率＝未婚÷（総数−配偶関係不詳）で当サイトが計算（兄弟ページ /knowledge/jieigyou/ 等と同じ分母）。元の行は census_t7_rows.csv、計算結果は census_t7_mikonritsu.csv。
// ・役員の年収・未婚率：総務省「令和4年就業構造基本調査」全国結果 第40表（statInfId=000040077301）、教育「総数」（M列）。
//   この表には「会社などの役員」の区分がないため、同調査「用語の解説」の定義（雇用者＝会社などの役員＋正規の職員・従業員＋非正規の職員・従業員）にもとづき、
//   会社などの役員＝「うち雇用者」−「うち正規の職員・従業員」−「うち非正規の職員・従業員」として所得階級ごとに当サイトが計算。
//   未婚率＝「うち未婚」÷「総数」（配偶関係）。所得の割合の分母は所得階級の合計（所得不詳を除く）。元の行は shugyo_t40_rows.csv、計算結果は shugyo_t40_calc.csv。
//   「起業者」の定義（自営業主及び会社などの役員のうち、今の事業を自ら起こした者）は用語の解説 https://www.stat.go.jp/data/shugyou/2022/pdf/yougo.pdf
// ・相談所の条件と料金（いずれも 2026-12-20 に公式サイトを取得して確認）：
//   サンセリテ青山 https://www.club-sincerite.co.jp/men/ （入会資格・料金・必要書類）
//   エクセレンス青山 https://www.excellence-aoyama.jp/price.html （「男性のかた」の表。プライム・エグゼクティブは「社長・医師・弁護士・一流企業社員・キャリア官僚等のエグゼクティブな方の為のコース」）
//   セレブ婚 https://celebkon.jp/ ・ https://celebkon.jp/question （入会資格・料金・証明書類）
//   IBJメンバーズ https://www.loungemembers.com/faq ・ https://www.loungemembers.com/price
//   リングベル https://ringbell-marriage.com/faq ・ https://ringbell-marriage.com/price
//   1年総額＝入会時の費用＋月会費×12＋成婚料（お見合い料・キャンペーン割引は含めない。/knowledge/cost/ と同じ式）。元の行は agencies_1year.csv。
//   全国比較は /knowledge/cost/ の24社・中央値399,200円（125,400〜807,400円）。
// ・法令：所得税法第28条（給与所得）、法人税法第34条第1項第1号（定期同額給与）。e-Gov法令API v2（law_data）で取得。
// ・確認できなかったこと：経営者の成婚率・成婚者数（各社とも公表なし）、会社の規模・業績を入会条件にする相談所の公式な基準、
//   国勢調査・就業構造基本調査での「社長（代表者）」だけの未婚率（役員全体の区分しかない）。

const CHECKED = "2026年12月20日";
const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const CENSUS_T7_ALL_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266803&fileKind=0";
const CENSUS_T7_MIKON_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266818&fileKind=0";
const CENSUS_T7_FUSHO_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266805&fileKind=0";
const SHUGYO_T40_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077301";
const SHUGYO_YOUGO_URL = "https://www.stat.go.jp/data/shugyou/2022/pdf/yougo.pdf";
const SINCERITE_URL = "https://www.club-sincerite.co.jp/men/";
const EXCELLENCE_PRICE_URL = "https://www.excellence-aoyama.jp/price.html";
const CELEB_URL = "https://celebkon.jp/";
const CELEB_QA_URL = "https://celebkon.jp/question";
const IBJM_FAQ_URL = "https://www.loungemembers.com/faq";
const IBJM_PRICE_URL = "https://www.loungemembers.com/price";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const RINGBELL_PRICE_URL = "https://ringbell-marriage.com/price";
const INCOME_TAX_LAW_URL = "https://laws.e-gov.go.jp/law/340AC0000000033";
const CORP_TAX_LAW_URL = "https://laws.e-gov.go.jp/law/340AC0000000034";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 国勢調査 第7表・男性の未婚率（未婚÷（総数−配偶関係不詳）、当サイト計算）
const mikonMale = [
  { age: "30〜34歳", hojin: "30.9%", yakuin: "32.7%", gyoshu: "26.6%", seiki: "41.5%", all: "45.7%" },
  { age: "35〜39歳", hojin: "17.0%", yakuin: "19.5%", gyoshu: "17.7%", seiki: "28.1%", all: "32.2%" },
  { age: "40〜44歳", hojin: "12.6%", yakuin: "14.2%", gyoshu: "13.7%", seiki: "23.2%", all: "26.6%" },
  { age: "45〜49歳", hojin: "9.7%", yakuin: "12.2%", gyoshu: "12.2%", seiki: "21.1%", all: "24.0%" },
  { age: "50〜54歳", hojin: "7.6%", yakuin: "10.0%", gyoshu: "11.0%", seiki: "18.2%", all: "20.6%" },
];

// 国勢調査 第7表・女性の未婚率（同）
const mikonFemale = [
  { age: "30〜34歳", hojin: "25.1%", yakuin: "31.1%", seiki: "46.8%", all: "41.8%" },
  { age: "35〜39歳", hojin: "17.1%", yakuin: "17.9%", seiki: "34.7%", all: "27.8%" },
  { age: "40〜44歳", hojin: "15.1%", yakuin: "14.1%", seiki: "29.2%", all: "21.5%" },
  { age: "45〜49歳", hojin: "14.5%", yakuin: "11.8%", seiki: "26.5%", all: "18.4%" },
];

// 就業構造基本調査 第40表・男性（会社などの役員は雇用者−正規−非正規で当サイト計算）
const shugyo = [
  { age: "35〜39歳", item: "会社などの役員", n: "132,600人", mikon: "26.0%", ge1000: "17.4%", lt300: "17.6%", med: "500〜599万円" },
  { age: "35〜39歳", item: "うち起業者（役員・雇用者のうち）", n: "56,300人", mikon: "25.6%", ge1000: "20.1%", lt300: "21.3%", med: "500〜599万円" },
  { age: "35〜39歳", item: "自営業主", n: "192,600人", mikon: "34.0%", ge1000: "6.0%", lt300: "53.9%", med: "250〜299万円" },
  { age: "35〜39歳", item: "正規の職員・従業員", n: "2,752,300人", mikon: "31.0%", ge1000: "4.1%", lt300: "11.5%", med: "400〜499万円" },
  { age: "35〜39歳", item: "有業者全体", n: "3,398,400人", mikon: "34.9%", ge1000: "4.4%", lt300: "19.9%", med: "400〜499万円" },
  { age: "40〜44歳", item: "会社などの役員", n: "206,600人", mikon: "15.6%", ge1000: "19.0%", lt300: "14.9%", med: "600〜699万円" },
  { age: "40〜44歳", item: "うち起業者（役員・雇用者のうち）", n: "90,900人", mikon: "14.4%", ge1000: "15.9%", lt300: "17.1%", med: "600〜699万円" },
  { age: "40〜44歳", item: "自営業主", n: "264,800人", mikon: "27.5%", ge1000: "6.4%", lt300: "49.1%", med: "300〜399万円" },
  { age: "40〜44歳", item: "正規の職員・従業員", n: "2,945,800人", mikon: "24.0%", ge1000: "6.7%", lt300: "9.7%", med: "500〜599万円" },
  { age: "40〜44歳", item: "有業者全体", n: "3,750,200人", mikon: "27.8%", ge1000: "6.8%", lt300: "18.2%", med: "400〜499万円" },
];

// 経営者・年収の条件を公式に設けている相談所（2026-12-20 公式確認・税込・1年総額は当サイト計算）
const agencies = [
  {
    name: "サンセリテ青山",
    href: "",
    url: SINCERITE_URL,
    target: "「医者・経営者など高収入エリート男性のための婚活プラン」として案内",
    cond: "原則年収700万円以上、安定した社会的地位の高い職業、大学卒以上、25歳以上59歳未満、喫煙しない（結婚を機にやめる意志がある）方。審査制",
    doc: "収入を証明するもの（源泉徴収票など）※男性のみ",
    fee: "入会金・月額活動費 無料、お見合い成立後のアレンジメント料10,000円、成婚料400,000円",
    total: "400,000円",
  },
  {
    name: "エクセレンス青山（男性プライムコース）",
    href: "/review/excellence-aoyama/",
    url: EXCELLENCE_PRICE_URL,
    target: "「社長・医師・弁護士・一流企業社員・キャリア官僚等のエグゼクティブな方の為のコース」",
    cond: "料金ページに年収の数値基準の記載はありません",
    doc: "料金ページに記載なし",
    fee: "初期費用110,000円、月額7,700円、お見合い料5,500円、成婚料220,000円（期間1年）",
    total: "422,400円",
  },
  {
    name: "エクセレンス青山（男性エグゼクティブコース）",
    href: "/review/excellence-aoyama/",
    url: EXCELLENCE_PRICE_URL,
    target: "プライムコースと同じ説明文（社長・医師・弁護士等のエグゼクティブな方の為のコース）",
    cond: "料金ページに年収の数値基準の記載はありません",
    doc: "料金ページに記載なし",
    fee: "初期費用220,000円、月額11,000円、お見合い料は月4名まで無料、成婚料220,000円（期間2年）",
    total: "572,000円",
  },
  {
    name: "セレブ婚",
    href: "/review/celebkon/",
    url: CELEB_QA_URL,
    target: "ページの表題で「医師・経営者・会社役員・投資家・金融マン・商社マンなど年収1000万円以上のハイクラス男性」と案内",
    cond: "男性は「高収入（最低基準：年収1,000万円程度）な方」",
    doc: "年収証明書（源泉徴収票）は任意",
    fee: "初期費用・お見合い料・成婚料 0円。1か月21,780円、3か月54,780円、6か月98,780円",
    total: "197,560円（6か月プラン×2）",
  },
  {
    name: "IBJメンバーズ",
    href: "/review/ibj-members/",
    url: IBJM_FAQ_URL,
    target: "職業の指定はなく、男性に年齢別の年収基準",
    cond: "男性25〜44歳。昨年度1年間の収入が、エリア①（新宿・銀座・有楽町・東京・横浜）で30〜34歳500万円以上・40〜44歳650万円以上など。資産3,000万円以上の方は基準に満たなくても対象",
    doc: "収入証明書（昨年度の年収が確認できるもの）",
    fee: "登録料33,000円、活動サポート費275,000円、月会費18,700円、成婚料275,000円",
    total: "807,400円",
  },
  {
    name: "リングベル（ベーシックプラン）",
    href: "/review/ringbell/",
    url: RINGBELL_FAQ_URL,
    target: "職業の指定はなく、男性に年収条件",
    cond: "男性は満20歳以上49歳以下、年収500万円以上かつ安定した職業",
    doc: "源泉徴収票・確定申告書・所得証明書、または直近12か月分の給与明細＋賞与明細（見込み年収は不可）",
    fee: "入会金55,000円、月会費17,600円、成婚料109,800円、お見合い料なし",
    total: "376,000円",
  },
];

export const metadata: Metadata = {
  title: "経営者の婚活｜40代前半の男性役員の未婚率12.6%・年収1,000万円以上は19.0%【統計と相談所5社】",
  description:
    "令和2年国勢調査から当サイトが計算した40〜44歳男性の未婚率は、法人・団体役員12.6%、就業者全体26.6%です。会社などの役員の年収分布、経営者・年収の条件を公式に設けている結婚相談所5社の料金と1年総額も整理しています。",
  alternates: { canonical: "/knowledge/keieisha/" },
};

const faqs = [
  {
    q: "経営者や会社役員は結婚しにくいのですか？",
    a: "統計からは、そのようには言えません。令和2年国勢調査を当サイトで集計すると、40〜44歳男性の未婚率は、法人・団体役員12.6%、役員（全職業）14.2%で、正規の職員・従業員（23.2%）や就業者全体（26.6%）より低くなっています。ただし、調査時点の働き方と配偶関係を同時に集計した値で、結婚してから役員に就いた方も含まれます。役員であることが結婚のしやすさを決めていることを示すものではありません。",
  },
  {
    q: "経営者向けの結婚相談所には、どのような入会条件がありますか？",
    a: `当サイトが${CHECKED}に公式サイトで確認したところ、サンセリテ青山は男性に原則年収700万円以上と安定した職業などの条件を設け、セレブ婚は男性の最低基準を年収1,000万円程度としています。エクセレンス青山はプライム・エグゼクティブコースを「社長・医師・弁護士・一流企業社員・キャリア官僚等」のためのコースと案内していますが、料金ページに年収の数値基準は記載されていません。職業を指定せず年収で条件を設けている例として、IBJメンバーズ（年齢・地域別）とリングベル（500万円以上）があります。`,
  },
  {
    q: "役員報酬を低めに設定している場合、プロフィールの年収はどうなりますか？",
    a: "役員報酬は給与所得として扱われ（所得税法第28条）、源泉徴収票に記載されます。リングベルは、IBJのプロフィールの選択式の年収欄は源泉徴収票・確定申告書などの書類をもとに記入し、見込み年収では記入できないと案内しています。会社の利益や資産はこの欄に反映されないため、IBJメンバーズのように資産3,000万円以上を入会資格の対象とする例もあります。どの金額を年収として扱うかは、入会前に各相談所へご確認ください。",
  },
  {
    q: "経営者向けの結婚相談所は、一般的な相談所より費用が高いですか？",
    a: "一概には言えません。本ページの5社6プランについて、入会時の費用＋月会費12か月分＋成婚料で1年総額を計算すると、197,560円（セレブ婚）から807,400円（IBJメンバーズ）までの幅があります。当サイトが料金を確認した24社の1年総額の中央値は399,200円で、サンセリテ青山（400,000円）やエクセレンス青山のプライムコース（422,400円）はこれに近い水準です。お見合い料は含めていないため、お見合いの回数が多いほど総額は増えます。",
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
  headline: "経営者・会社役員の婚活｜役員の未婚率と年収の統計、経営者・年収の条件を設けている結婚相談所の料金",
  description:
    "令和2年国勢調査から当サイトが計算した法人・団体役員と役員の未婚率、令和4年就業構造基本調査から計算した会社などの役員の年収分布、経営者・年収の条件を公式に設けている結婚相談所5社の入会条件と1年総額を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/keieisha/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "経営者・会社役員の婚活", item: "https://mu-su-bi-ba.com/knowledge/keieisha/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const lk = "text-[#A08447] underline";

export default function KnowledgeKeieisha() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "経営者・会社役員の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          経営者・会社役員の婚活｜役員の未婚率と年収の統計、経営者・年収の条件を設けている結婚相談所5社の料金
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（統計は同日に e-Stat の令和2年国勢調査・令和4年就業構造基本調査で、相談所の条件と料金は同日に各社公式サイトで、法令は e-Gov法令検索で確認。未婚率・割合・1年総額は当サイトによる計算）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />
            会社役員の未婚率は30代後半以降、会社員より低い水準です。経営者向けの相談所は、職業よりも年収の基準で入会資格を定めている例が多く見られます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>40〜44歳男性の未婚率は、<strong>法人・団体役員12.6%</strong>、正規の職員・従業員23.2%、就業者全体26.6%です（令和2年国勢調査から当サイトが計算）。30〜34歳では法人・団体役員も30.9%が未婚です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>40〜44歳男性の会社などの役員は、<strong>19.0%が年収1,000万円以上</strong>で、正規の職員・従業員（6.7%）の約2.8倍です。一方、年収300万円未満の役員も14.9%います（令和4年就業構造基本調査から当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>経営者・年収の条件を公式に設けている相談所5社（6プラン）の1年総額は、<strong>197,560円〜807,400円</strong>です（成婚料込み・お見合い料を除く。当サイトが料金を確認した24社の中央値は399,200円）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>相談所の年収は、源泉徴収票などの書類にもとづく<strong>役員報酬の額</strong>で確認されるのが一般的です。会社の利益や資産は年収欄に反映されないため、入会前の確認をおすすめします。</span></li>
          </ul>
        </div>

        <section className="mb-12 w-full min-w-0">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">会社役員・経営者の未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国勢調査では、経営者に当たる人を2つの切り口で集計しています。1つは従業上の地位の「役員」（会社・団体の役員として働く人。職業は問いません）、もう1つは職業の「法人・団体役員」（役員のうち、主な仕事が経営・管理である人）です。個人で事業を営み、従業員を雇っている人は「雇人のある業主」に区分されます。当サイトでは、全国の就業者について、配偶関係が不詳の人を除いた人数に占める未婚者の割合を計算しました。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">男性の未婚率</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>男性・年齢</th><th className={th}>法人・団体役員（職業）</th><th className={th}>役員（全職業）</th><th className={th}>雇人のある業主</th><th className={th}>正規の職員・従業員</th><th className={th}>就業者全体</th>
                  </tr>
                </thead>
                <tbody>
                  {mikonMale.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.hojin}</td><td className={td}>{r.yakuin}</td><td className={td}>{r.gyoshu}</td><td className={td}>{r.seiki}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              法人・団体役員の未婚率は、30〜54歳のどの年齢でも正規の職員・従業員を10〜11ポイント下回っています。30〜34歳でも、法人・団体役員30.9%に対し正規の職員・従業員41.5%です。法人・団体役員の男性は30〜34歳で11,350人と少なく、40〜44歳で48,260人、50〜54歳で86,740人と、年齢が上がるほど増えます。
            </p>
            <p>
              30〜49歳の男性で、役員として働き未婚の方は合計103,720人です（役員（全職業）の未婚者数の合計。当サイトによる計算）。経営者同士・役員同士の出会いを求める場合、この人数が全国の母数の目安になります。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">女性の未婚率</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>女性・年齢</th><th className={th}>法人・団体役員（職業）</th><th className={th}>役員（全職業）</th><th className={th}>正規の職員・従業員</th><th className={th}>就業者全体</th>
                  </tr>
                </thead>
                <tbody>
                  {mikonFemale.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.hojin}</td><td className={td}>{r.yakuin}</td><td className={td}>{r.seiki}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              女性の法人・団体役員も、正規の職員・従業員より未婚率が低くなっています。ただし、女性の役員には配偶者が経営する会社の役員に就いている方も含まれると考えられ、統計表からは就任の経緯まではわかりません。
            </p>
            <p>
              いずれの数値も、調査時点（2020年10月1日）の働き方と配偶関係を同時に集計したものです。結婚後に起業した方、家業を継いで役員に就いた方も含まれます。抽出詳細集計は標本にもとづく推計値で、10人単位で表章されているため、目安としてご覧ください。働き方全体の未婚率は<Link href="/knowledge/jieigyou/" className={lk}>自営業の結婚と婚活</Link>で、年齢別の未婚率は<Link href="/knowledge/tekireiki/" className={lk}>結婚適齢期と未婚率</Link>で紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 抽出詳細集計」（e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（<a href={CENSUS_T7_ALL_URL} {...ext}>総数</a>・<a href={CENSUS_T7_MIKON_URL} {...ext}>未婚</a>・<a href={CENSUS_T7_FUSHO_URL} {...ext}>配偶関係「不詳」</a>、全国）（{CHECKED}確認）。未婚率＝未婚÷（総数−配偶関係不詳）で当サイトが計算しています。
            </p>
          </div>
        </section>

        <section className="mb-12 w-full min-w-0">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">会社などの役員の年収と未婚率（令和4年就業構造基本調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              就業構造基本調査では、会社の社長・取締役・監査役、団体の理事・監事などを「会社などの役員」としています。第40表には役員だけの列がないため、同調査の定義（雇用者＝会社などの役員＋正規の職員・従業員＋非正規の職員・従業員）にもとづき、雇用者から正規・非正規を差し引いて役員の人数を所得階級ごとに計算しました。「起業者」は、自営業主と会社などの役員のうち、今の事業を自ら起こした方です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>男性・年齢</th><th className={th}>働き方</th><th className={th}>人数</th><th className={th}>未婚率</th><th className={th}>年収1,000万円以上</th><th className={th}>年収300万円未満</th><th className={th}>中央の所得階級</th>
                  </tr>
                </thead>
                <tbody>
                  {shugyo.map((r) => (
                    <tr key={r.age + r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.item}</td><td className={td}>{r.n}</td><td className={td}>{r.mikon}</td><td className={td}>{r.ge1000}</td><td className={td}>{r.lt300}</td><td className={td}>{r.med}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              40〜44歳の男性役員の未婚率は15.6%で、国勢調査の役員（全職業）の値（14.2%）と近い水準です。年収1,000万円以上の割合は19.0%と高い一方、300万円未満も14.9%あり、役員報酬の水準には大きな幅があります。会社を自ら起こした役員（起業者）の年収の中央の階級は、役員全体と同じ600〜699万円でした。
            </p>
            <p>
              未婚の方に限ると、35〜49歳の男性役員のうち年収1,000万円以上は約9.0%（103,900人中9,300人）で、未婚の正規の職員・従業員（約1.7%）を上回ります（当サイトによる計算）。ただし、役員の人数は差し引きで求めた推計値で、未婚者の所得階級別の値は標本が小さく誤差が大きいため、参考値としてご覧ください。
            </p>
            <p>
              割合の分母は所得階級の合計（所得不詳を除く）です。同調査の用語の解説では、雇用者（役員を含む）の所得を過去1年間に得た税込みの給与総額、自営業主の所得を売上総額から必要な経費を差し引いた額と定義しています。役員の所得は役員報酬の額であり、会社の利益とは異なります。年収1,000万円以上の男性全体の統計は<Link href="/knowledge/income-male-1000/" className={lk}>年収1000万円の男性と婚活</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={SHUGYO_T40_URL} {...ext}>総務省「令和4年就業構造基本調査」全国結果 第40表 男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）（e-Stat）</a>（2022年10月1日現在、教育「総数」の値）、<a href={SHUGYO_YOUGO_URL} {...ext}>同調査「用語の解説」</a>（いずれも{CHECKED}確認）。会社などの役員の人数・割合・未婚率は当サイトによる計算です。
            </p>
          </div>
        </section>

        <section className="mb-12 w-full min-w-0">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">経営者・年収の条件を公式に設けている結婚相談所（{CHECKED}確認）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              公式サイトで「経営者」「社長」「会社役員」を対象として明記している相談所3社と、職業を問わず男性に年収の基準を設けている相談所2社を、当サイトが同じ項目で整理しました。1年総額は、入会時の費用＋月会費×12か月＋成婚料で計算しています（お見合い料・キャンペーン割引は含めていません。<Link href="/knowledge/cost/" className={lk}>結婚相談所の料金</Link>のページと同じ計算方法です）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>相談所・プラン</th><th className={th}>対象（公式の表現）</th><th className={th}>男性の入会条件</th><th className={th}>収入の確認書類</th><th className={th}>料金（税込）</th><th className={th}>1年総額</th>
                  </tr>
                </thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>
                        {a.href ? <Link href={a.href} className={lk}>{a.name}</Link> : a.name}
                        <br />
                        <a href={a.url} {...ext} className="text-xs underline text-[#2C2C2C]/55">公式サイト</a>
                      </td>
                      <td className={td}>{a.target}</td>
                      <td className={td}>{a.cond}</td>
                      <td className={td}>{a.doc}</td>
                      <td className={td}>{a.fee}</td>
                      <td className={td}>{a.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              経営者を対象と明記している3社のうち、年収の数値基準を公式に示しているのはサンセリテ青山（原則700万円以上）とセレブ婚（最低基準1,000万円程度）です。セレブ婚は年収証明書の提出を任意としているため、年収の確認方法は登録前にお問い合わせください。エクセレンス青山はコースの説明で社長・医師などを挙げていますが、入会審査の基準は料金ページに記載されていません。
            </p>
            <p>
              1年総額は、成婚料のないセレブ婚が197,560円（6か月プランを2回利用）で最も低く、IBJメンバーズが807,400円で最も高くなりました。サンセリテ青山は入会金と月額活動費が無料で、費用の大半が成婚料（400,000円）です。お見合いのたびに費用がかかるプラン（サンセリテ青山のアレンジメント料10,000円、エクセレンス青山プライムコースのお見合い料5,500円）は、お見合いの回数に応じて総額が増えます。当サイトが料金を確認した24社の1年総額の中央値は399,200円（125,400〜807,400円）です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={SINCERITE_URL} {...ext}>サンセリテ青山「医者・経営者などハイクラス男性の婚活」</a>、<a href={EXCELLENCE_PRICE_URL} {...ext}>エクセレンス青山「料金」</a>（男性のかた）、<a href={CELEB_URL} {...ext}>セレブ婚 公式トップ</a>・<a href={CELEB_QA_URL} {...ext}>よくあるご質問</a>、<a href={IBJM_FAQ_URL} {...ext}>IBJメンバーズ「よくあるご質問」</a>・<a href={IBJM_PRICE_URL} {...ext}>「料金・費用」</a>、<a href={RINGBELL_FAQ_URL} {...ext}>リングベル「よくあるご質問」</a>・<a href={RINGBELL_PRICE_URL} {...ext}>「料金プラン」</a>（いずれも{CHECKED}確認）。1年総額は当サイトによる計算です。料金・条件は変更されることがあるため、最新の内容は各社公式サイトでご確認ください。
            </p>
          </div>
        </section>

        <section className="mb-12 w-full min-w-0">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">経営者が年収を示すときの確認事項</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              会社の役員が受け取る役員報酬は、所得税法上の給与所得（俸給、給料、賃金、歳費及び賞与並びにこれらの性質を有する給与）に当たり（所得税法第28条第1項）、源泉徴収票に記載されます。また、法人税法では、1か月以下の一定期間ごとに支給し、事業年度内の各支給額が同額である「定期同額給与」などに当たらない役員給与は、会社の損金に算入しないと定めています（法人税法第34条第1項）。このため、役員報酬は会社の利益に連動して毎月変わる金額ではなく、会社の業績が源泉徴収票の金額にそのまま表れるとは限りません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>確認したいこと</th><th className={th}>根拠（本ページの公式情報・法令）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>プロフィールの年収欄にどの金額を記載するか</td><td className={td}>リングベルは、IBJの選択式の年収欄は源泉徴収票・確定申告書などの書類にもとづいて記入し、見込み年収では記入できないと案内しています（見込み年収などは備考欄に記載可能）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>役員報酬のほかに事業所得や配当などがある場合の扱い</td><td className={td}>役員報酬は給与所得、個人事業の所得は事業所得と、所得の種類が異なります。どの書類のどの金額を合算できるかは相談所によって異なるため、入会前の確認が必要です</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>資産を入会資格に含められるか</td><td className={td}>IBJメンバーズは、年収基準に満たない場合でも資産3,000万円以上の方は入会資格の対象としています</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>年収証明の提出が必須か任意か</td><td className={td}>サンセリテ青山・IBJメンバーズ・リングベルは男性の収入証明を求め、セレブ婚は年収証明書の提出を任意としています</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              上記は公式情報と法令の条文から整理した一般的な確認事項です。役員報酬の決め方や税務の扱いは会社ごとに異なるため、個別の判断は税理士などの専門家にご相談ください。自営業（個人事業主）として事業を営んでいる方の収入証明は、<Link href="/knowledge/jieigyou/" className={lk}>自営業の結婚と婚活</Link>のページで4社分を整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={INCOME_TAX_LAW_URL} {...ext}>所得税法（e-Gov法令検索）</a> 第28条、<a href={CORP_TAX_LAW_URL} {...ext}>法人税法（e-Gov法令検索）</a> 第34条第1項、<a href={RINGBELL_FAQ_URL} {...ext}>リングベル「よくあるご質問」</a>、<a href={IBJM_FAQ_URL} {...ext}>IBJメンバーズ「よくあるご質問」</a>、<a href={SINCERITE_URL} {...ext}>サンセリテ青山</a>、<a href={CELEB_QA_URL} {...ext}>セレブ婚「よくあるご質問」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12 w-full min-w-0">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">本ページで確認できなかった情報</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-5 space-y-2">
              <li>経営者・会社役員の会員の成婚率や成婚者数（本ページの5社とも、職業別の値を公式サイトに掲載していません）</li>
              <li>会社の規模・売上・業績を入会条件とする相談所の公式な基準（確認した範囲では、年収と職業の記載のみでした）</li>
              <li>代表取締役（社長）だけの未婚率（国勢調査・就業構造基本調査とも、役員全体の区分のみです）</li>
              <li>エクセレンス青山のプライム・エグゼクティブコースの入会審査の具体的な基準（料金ページに記載がありません）</li>
              <li>IBJメンバーズのお見合い料（料金ページに記載がありません）</li>
            </ul>
            <p>
              結婚相談所の手続きの流れは<Link href="/knowledge/flow/" className={lk}>入会から成婚までの流れ</Link>、選び方は<Link href="/knowledge/how-to-choose/" className={lk}>タイプ別の選び方</Link>、各社の料金は<Link href="/compare/" className={lk}>24社の料金比較</Link>でご確認いただけます。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/jieigyou/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自営業の結婚と婚活</Link>
            <Link href="/knowledge/income-male-1000/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収1000万円の男性と婚活</Link>
            <Link href="/knowledge/income-male-600/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収600万円の男性の婚活</Link>
            <Link href="/knowledge/ishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">医師の婚活</Link>
            <Link href="/knowledge/zeirishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">税理士との婚活</Link>
            <Link href="/review/excellence-aoyama/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">エクセレンス青山</Link>
            <Link href="/review/celebkon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">セレブ婚</Link>
            <Link href="/review/ibj-members/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">IBJメンバーズ</Link>
            <Link href="/review/ringbell/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">リングベル</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・分類・条文はすべて一次情報から転記（2026-12-15 確認）。
// ・職業分類：総務省統計局「令和2年国勢調査に用いる職業分類」（https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/occupation_2020.pdf）p.61〜62。
//   中分類40「接客・給仕職業従事者」＝401 飲食店主・店長／402 旅館主・支配人／40a 飲食物給仕・身の回り世話従事者／40c 接客社交従事者／407 娯楽場等接客員。
//   40c の例示＝キャバレー社交係・キャバレーホステス・ナイトクラブホステス・ホスト・サロンホステス・バーホステス・フロアレディ・芸者・舞こ（妓）・
//   キャバレーダンサー・フロアダンサー。「キャバ嬢」「キャバクラ」の語は例示に無い。「キャバレーのボーイ」は40a、「バーテンダー」は392（中分類39）、バーマダム・キャバレーマネージャーは401。
//   40c は日本標準職業分類（平成21年12月統計基準設定）の405「接客社交従事者」と406「芸者，ダンサー」を統合した国勢調査の分類
//   （説明及び内容例示 https://www.soumu.go.jp/main_content/000661290.pdf p.150）。
//   職業の決定方法 p.7：二つ以上の勤務先で異なる仕事→報酬の最も多い分類項目、それにより難い場合は就業時間の最も長い分類項目。
// ・就業者の定義（調査年の9月24日〜30日の1週間の状態）：総務省統計局「令和2年国勢調査 就業状態等基本集計結果 結果の概要」用語の解説
//   （https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/outline_02.pdf）。
// ・未婚率：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表（男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数）
//   総数（statInfId=000032266803）・配偶関係「不詳」（000032266805）・未婚（000032266818）、地域「00000_全国」、従業上の地位「0_総数」（列I）、
//   職業「40_接客・給仕職業従事者」「0_総数」。未婚率＝未婚 ÷（総数 − 不詳）で当サイトが計算。
//   中分類40 女：25〜29歳 52,110/77,030、30〜34歳 28,550/69,910、35〜39歳 19,130/76,640、40〜44歳 16,150/85,780、45〜49歳 14,750/102,850、50〜54歳 10,680/82,210。
//   中分類40 男：25〜29歳 33,040/40,350、30〜34歳 22,740/38,450、35〜39歳 18,240/40,220、40〜44歳 13,510/38,470、45〜49歳 11,280/36,380、50〜54歳 7,110/25,250。
//   就業者全体30〜34歳 男45.7%（1,148,040/2,510,070）・女41.8%（855,570/2,048,290）は biyoushi・wedding-planner と一致。
//   第7表の職業は中分類までのため、小分類40cの未婚率は算出できない。
// ・40cの就業者数・男女・年齢・平均年齢、中分類40の小分類別人数：同 第9-1表（statInfId=000032266820）。
//   40c：総数18,460（男2,370・女16,090）、平均年齢39.8歳（男36.2・女40.3）。年齢は10歳ごとに合計し、65歳以上は（再掲）の値。割合は当サイトによる計算。
//   中分類40：1,452,570（401＝114,270、402＝24,510、40a＝887,020、40c＝18,460、407＝408,310）。
// ・従業上の地位：同 第10表（statInfId=000032266822）、40c・全国。割合は当サイトによる計算。
// ・2015年：「平成27年国勢調査 抽出詳細集計」第9表（statInfId=000031643878、fileKind=1 の CSV、cp932）全国「40c 接客社交従事者」
//   0101 総数28,160（平均39.2歳）・0201 男3,620・0301 女24,540。増減率は当サイトによる計算。
// ・源泉徴収：国税庁タックスアンサー No.2807、所得税法第204条第1項第6号・第2項第1号。確定申告：No.2020・No.1900・No.2024・No.1350。
//   源泉徴収票：No.7411、所得税法第226条第1項。納税証明書：国税庁「G-1 納税証明書の交付請求手続」。法令は e-Gov 法令API v2（asof=2026-12-15）。
// ・課税（非課税）証明書：新宿区「税証明の郵送申請」（https://www.city.shinjuku.lg.jp/hoken/zeimu01_001024.html）。
// ・婚姻：日本国憲法第24条第1項（e-Gov法令検索）。
// ・結婚相談所：当サイトの24社のうち、スマリッジ（停止中）とツヴァイ（HTTP 403で表示できず）を除く22社の公式サイトの入会資格・よくある質問・料金のいずれかのページを取得し、
//   「水商売」「夜の」「夜職」「風俗」「キャバ」「ホステス」「ナイトワーク」「接客業」で検索して0件。対象22社：naco-do／セブン／Bridalチューリップ／エクセレンス青山／
//   ベルロード／流山おおたかの森／マーズカフェ／Code For Marriage／P!っと縁結び／ウェルスマ／niko／エン婚活／ヒーローマリッジ／ムスベル／オーネット／サンマリエ／
//   東京フォリパートナー／IBJメンバーズ／パートナーエージェント／FIORE／マリッジプロ／リングベル。表はこのうち10社。
// ・40c（またはホステス等）の賃金・年収：賃金構造基本統計調査（令和7年・職種 第1表 statInfId=000040421116）の職種に該当する区分が無いため未掲載。

const CENSUS_OCC_URL = "https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/occupation_2020.pdf";
const CENSUS_OUTLINE_URL = "https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/outline_02.pdf";
const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const CENSUS_T7_ALL_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266803&fileKind=0";
const CENSUS_T7_MIKON_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266818&fileKind=0";
const CENSUS_T7_FUSHO_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266805&fileKind=0";
const CENSUS_T9_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266820&fileKind=0";
const CENSUS_T10_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266822&fileKind=0";
const CENSUS2015_T9_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000031643878&fileKind=1";
const WAGE_T1_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040421116&fileKind=4";
const NTA_2807_URL = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/gensen/2807.htm";
const NTA_2020_URL = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2020.htm";
const NTA_1900_URL = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1900.htm";
const NTA_2024_URL = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2024.htm";
const NTA_1350_URL = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1350.htm";
const NTA_7411_URL = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/hotei/7411.htm";
const NTA_NOZEI_URL = "https://www.nta.go.jp/taxes/nozei/nozei-shomei/01.htm";
const INCOME_TAX_LAW_URL = "https://laws.e-gov.go.jp/law/340AC0000000033";
const CONSTITUTION_URL = "https://laws.e-gov.go.jp/law/321CONSTITUTION";
const SHINJUKU_URL = "https://www.city.shinjuku.lg.jp/hoken/zeimu01_001024.html";
const EN_RULE_URL = "https://en-konkatsu.com/rule/";
const RINGBELL_TERMS_URL = "https://ringbell-marriage.com/terms";
const EN_FAQ_URL = "https://en-konkatsu.com/faq/";

const mikonF = [
  { age: "25〜29歳", svc: "67.6%", all: "69.1%" },
  { age: "30〜34歳", svc: "40.8%", all: "41.8%" },
  { age: "35〜39歳", svc: "25.0%", all: "27.8%" },
  { age: "40〜44歳", svc: "18.8%", all: "21.5%" },
  { age: "45〜49歳", svc: "14.3%", all: "18.4%" },
  { age: "50〜54歳", svc: "13.0%", all: "15.4%" },
];

const mikonM = [
  { age: "25〜29歳", svc: "81.9%", all: "71.9%" },
  { age: "30〜34歳", svc: "59.1%", all: "45.7%" },
  { age: "35〜39歳", svc: "45.4%", all: "32.2%" },
  { age: "40〜44歳", svc: "35.1%", all: "26.6%" },
  { age: "45〜49歳", svc: "31.0%", all: "24.0%" },
  { age: "50〜54歳", svc: "28.2%", all: "20.6%" },
];

const breakdown = [
  { name: "飲食物給仕・身の回り世話従事者", ex: "ホール係、喫茶店ウエイトレス、仲居、航空客室乗務員など", n: "887,020人", r: "61.1%" },
  { name: "娯楽場等接客員", ex: "劇場接客案内人、キャディー、ゲームセンター従業員など", n: "408,310人", r: "28.1%" },
  { name: "飲食店主・店長", ex: "飲食店支配人、喫茶店主、バーマダムなど", n: "114,270人", r: "7.9%" },
  { name: "旅館主・支配人", ex: "旅館主人、ホテル支配人", n: "24,510人", r: "1.7%" },
  { name: "接客社交従事者", ex: "キャバレーホステス、ナイトクラブホステス・ホスト、フロアレディ、芸者など", n: "18,460人", r: "1.3%" },
];

const ages = [
  { age: "15〜24歳", t: "3,900人（21.1%）", f: "3,220人（20.0%）", m: "680人（28.7%）", all: "7.4%" },
  { age: "25〜34歳", t: "4,410人（23.9%）", f: "3,740人（23.2%）", m: "680人（28.7%）", all: "15.4%" },
  { age: "35〜44歳", t: "3,770人（20.4%）", f: "3,370人（20.9%）", m: "400人（16.9%）", all: "19.7%" },
  { age: "45〜54歳", t: "3,170人（17.2%）", f: "2,850人（17.7%）", m: "320人（13.5%）", all: "23.8%" },
  { age: "55〜64歳", t: "1,570人（8.5%）", f: "1,370人（8.5%）", m: "200人（8.4%）", all: "18.5%" },
  { age: "65歳以上", t: "1,630人（8.8%）", f: "1,530人（9.5%）", m: "100人（4.2%）", all: "15.2%" },
];

const docs = [
  {
    doc: "給与所得の源泉徴収票",
    who: "給与として支払いを受けている方",
    how: "支払者が、翌年1月31日まで（年の途中で退職した場合は退職の日以後1か月以内）に交付することとされています",
  },
  {
    doc: "確定申告書",
    who: "報酬として支払いを受けている方、給与を2か所以上から受けていて申告が必要な方など",
    how: "原則として翌年2月16日から3月15日までに、所轄の税務署へ提出します",
  },
  {
    doc: "課税（非課税）証明書",
    who: "住民税の課税内容が確定している方",
    how: "その年度の1月1日に住民登録のある市区町村が交付します。前年1月から12月までの所得が記載されます",
  },
  {
    doc: "納税証明書（その2）",
    who: "確定申告書等を提出した方",
    how: "所得金額の証明です。住所地（納税地）を所轄する税務署に請求します（オンライン請求も可能）",
  },
];

const agencies = [
  {
    name: "Code For Marriage",
    href: "/review/code-for-marriage/",
    cond: "独身で、真剣に結婚を希望している方。「年齢や職業に制限はありません」と記載",
    doc: "身分証明書や独身証明書などの必要書類を提出（収入証明の記載は確認できませんでした）",
    url: "https://cf-m.jp/faq",
  },
  {
    name: "エン婚活エージェント",
    href: "/review/en-konkatsu/",
    cond: "女性は20〜55歳。定職・安定した収入の条件は男性のみ。男女とも債務超過状態や自己破産状態にないこと",
    doc: "源泉徴収票・確定申告書・課税証明書など。女性は収入のある方のみ。書類に記載のない収入は年収に換算できないと案内",
    url: EN_FAQ_URL,
  },
  {
    name: "オーネット",
    href: "/review/onet/",
    cond: "20歳以上で独身の方。定職の条件は男性のみ。規定の審査あり",
    doc: "確定申告書や源泉徴収票など",
    url: "https://onet.co.jp/service/qa/",
  },
  {
    name: "サンマリエ",
    href: "/review/sunmarie/",
    cond: "女性は20歳以上の方。男性は20歳以上で定職のある方。入会審査あり",
    doc: "20歳以上で定職のある方は、過去1年間の収入を証明する書類のコピー",
    url: "https://www.sunmarie.co.jp/merit/",
  },
  {
    name: "リングベル",
    href: "/review/ringbell/",
    cond: "女性は20〜39歳。年収500万円以上かつ安定した職業の条件は男性のみ。審査あり",
    doc: "女性は任意（年収を公開する場合は必須）。源泉徴収票・確定申告書など1年分の年収がわかる書類",
    url: "https://ringbell-marriage.com/faq",
  },
  {
    name: "マリッジプロ",
    href: "/review/marriage-pro/",
    cond: "料金ページに職業・年収の条件の記載は確認できませんでした",
    doc: "源泉徴収票、自営業の方は確定申告書や納税証明書。女性は任意（年収を公開する場合は提出）。社員証・保険証など勤務先を証明できる書類も必要",
    url: "https://prop-p.com/price/",
  },
  {
    name: "セブン結婚相談所",
    href: "/review/seven/",
    cond: "20〜59歳の独身の方（男女共通）。入会を断る場合があると記載",
    doc: "収入証明書と勤務先証明書は男性のみ",
    url: "https://seven-007.net/price/",
  },
  {
    name: "nikoブライダル",
    href: "/review/niko-bridal/",
    cond: "男女とも20歳以上で、定職・定収入のある方（年収250万円以上。2026年12月24日確認）",
    doc: "源泉徴収票または確定申告書のコピー。女性はプロフィールに公開する場合のみ",
    url: "https://www.niko-bridal.jp/plan",
  },
  {
    name: "IBJメンバーズ",
    href: "/review/ibj-members/",
    cond: "女性は20〜39歳・年収250万円以上。男性は25〜44歳・年齢とエリア別の年収基準あり（パート・アルバイトは対象外）",
    doc: "昨年度の年収が確認できる収入証明書",
    url: "https://www.loungemembers.com/faq",
  },
  {
    name: "マーズカフェ",
    href: "/review/mars-cafe/",
    cond: "20歳以上で定職のある方。独自の基準により断る場合があると記載",
    doc: "確認したページ（よくある質問）に収入証明の記載は確認できませんでした",
    url: "https://marzcafe.com/qa/",
  },
];

export const metadata: Metadata = {
  title: "キャバ嬢・夜職は結婚できない？接客・給仕職の女性30代前半の未婚率40.8%と、相談所10社の入会条件・収入証明",
  description:
    "「キャバ嬢は結婚できない」と示す公的統計は確認できません。令和2年国勢調査の接客社交従事者の人数・年齢、接客・給仕職の年齢別未婚率、夜職の方が結婚相談所に入会する際の条件10社分と、確定申告など収入を証明する方法を整理しています。",
  alternates: { canonical: "/knowledge/kyabajou/" },
};

const faqs = [
  {
    q: "キャバ嬢は結婚できないというのは本当ですか？",
    a: "そのように示す公的統計は、当サイトでは確認できませんでした。国勢調査の職業別の配偶関係は職業中分類までの公表で、キャバクラなどで接客をする方だけの未婚率は分かりません。接客社交従事者を含む中分類「接客・給仕職業従事者」の女性の未婚率は30〜34歳で40.8%で、女性の就業者全体（41.8%）と近い値です。ただし、この中分類に占める接客社交従事者の割合は1.3%で、飲食店のホール係などが大半を占めるため、キャバクラで働く方の値として読むことはできません。",
  },
  {
    q: "夜職でも結婚相談所に入会できますか？",
    a: "相談所によって異なります。当サイトが2026年12月15日に22社の公式サイトの入会資格・よくある質問・料金などのページを確認した範囲では、夜間の仕事や接客業を理由に入会を制限する記載は見当たりませんでした。Code For Marriageは「年齢や職業に制限はありません」と記載しています。一方、入会審査を設けている相談所や、定職・年収を条件とする相談所もあります。記載がないことは入会できることを保証するものではないため、無料相談で職業を伝えて確認されることをおすすめします。",
  },
  {
    q: "報酬で受け取っている場合、収入証明は何を出せばよいですか？",
    a: "確定申告書や、市区町村が交付する課税（非課税）証明書が候補になります。エン婚活エージェントは個人事業主の収入証明として確定申告書や課税証明書を、マリッジプロは自営業の方について確定申告書や納税証明書を挙げています。給与として受け取っている場合は、勤務先から交付される源泉徴収票が使えます。女性の収入証明を任意としている相談所もあります。",
  },
  {
    q: "確定申告をしていない年がある場合はどうすればよいですか？",
    a: "国税庁は、期限内に確定申告を忘れた場合でも、できるだけ早く申告するよう案内しています。期限後申告として取り扱われ、申告内容等によっては無申告加算税がかかり、延滞税もあわせて納付する必要があります。また、新宿区は、未申告の方には税証明を発行できない場合があると案内しています。申告が必要かどうかは収入の形や金額によって異なるため、所轄の税務署や税理士にご相談ください。",
  },
  {
    q: "結婚相談所やお見合い相手に、仕事の内容を伝える必要がありますか？",
    a: "相談所には正確に伝えることをおすすめします。リングベルの会員規約は登録事項に虚偽の内容を記載してはならないと定め、エン婚活エージェントの規約も登録情報に偽りがないことを求めています。お見合い相手への伝え方は相談所によって異なります。エン婚活エージェントは、勤務先の公開・非公開を選択できると案内しています。職業欄の表記や伝える時期は、入会前に担当者へご確認ください。",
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
  headline: "キャバ嬢・夜職は結婚できない？国勢調査で見る人数・年齢・未婚率と、結婚相談所の入会条件・収入証明",
  description: "国勢調査の接客社交従事者の人数・男女比・年齢構成、接客・給仕職業従事者の年齢別未婚率、結婚相談所10社の入会条件と収入証明の扱い、確定申告など収入を証明する方法を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kyabajou/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "キャバ嬢・夜職の方の結婚と婚活", item: "https://mu-su-bi-ba.com/knowledge/kyabajou/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const h2c = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const link = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeKyabajou() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "キャバ嬢・夜職の方の結婚と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          キャバ嬢・夜職は結婚できない？国勢調査で見る人数・年齢・未婚率と、結婚相談所の入会条件・収入証明
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月15日（統計・税の手続き・法令・各社の入会条件は、同日に総務省統計局・国税庁・e-Gov法令検索・各社の公式サイトで確認。未婚率・割合は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />「キャバ嬢は結婚できない」「夜職は結婚できない」と示す公的統計は確認できません
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>国勢調査の職業別の配偶関係は職業中分類までの公表で、<strong>キャバクラなどで接客をする方だけの未婚率は分かりません</strong>。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>最も近い区分「接客・給仕職業従事者」の女性の未婚率は、<strong>30〜34歳で40.8%</strong>です（女性の就業者全体は41.8%）。ただし、この区分の大半は飲食店のホール係などで、ホステスなどの「接客社交従事者」は1.3%です（当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所22社の公式サイトを確認した範囲では、<strong>夜間の仕事を理由に入会を制限する記載は見当たりませんでした</strong>。審査や定職・年収の条件を設ける相談所はあるため、個別の確認が必要です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>入会の準備では、<strong>1年分の収入を示す書類</strong>（源泉徴収票・確定申告書・課税証明書など）の有無を確認しておくと、手続きを進めやすくなります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2c}>接客・給仕職業従事者の年齢別未婚率（令和2年国勢調査から当サイトが計算）</h2>
          <div className={body}>
            <p>
              配偶関係と職業を組み合わせた表（抽出詳細集計 第7表）から、「未婚の人数 ÷（総数 − 配偶関係が不詳の人数）」で未婚率を計算しました。キャバクラなどで接客をする方が含まれると考えられる職業中分類「接客・給仕職業従事者」と、就業者全体の比較です。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">女性</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>接客・給仕職業従事者</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonF.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.svc}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">男性</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>接客・給仕職業従事者</th><th className={th}>就業者全体</th></tr></thead>
                <tbody>
                  {mikonM.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.svc}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              女性は25〜54歳のすべての年齢階級で就業者全体を下回り、男性はすべての年齢階級で上回ります。ただし、この値を「夜職の方の未婚率」として読むことはできません。接客・給仕職業従事者1,452,570人の内訳は次のとおりで、接客社交従事者は18,460人（1.3%）です。女性の30〜34歳に限っても、接客社交従事者の割合は2.7%です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職業小分類</th><th className={th}>分類表の例示（一部）</th><th className={th}>就業者数</th><th className={th}>割合</th></tr></thead>
                <tbody>
                  {breakdown.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.ex}</td><td className={td}>{r.n}</td><td className={td}>{r.r}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              接客社交従事者だけの未婚率は公表表から算出できないため、一般の就業者より高いとも低いとも言えません。また、未婚率は調査時点の状態を示すもので、本人の結婚の希望や、結婚のしやすさを示すものではありません。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（e-Stat）</a> 第7表（<a href={CENSUS_T7_ALL_URL} target="_blank" rel="noopener noreferrer" className="underline">総数</a>・<a href={CENSUS_T7_MIKON_URL} target="_blank" rel="noopener noreferrer" className="underline">未婚</a>・<a href={CENSUS_T7_FUSHO_URL} target="_blank" rel="noopener noreferrer" className="underline">配偶関係「不詳」</a>、全国、従業上の地位「総数」）、<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">第9-1表</a>、<a href={CENSUS_OCC_URL} target="_blank" rel="noopener noreferrer" className="underline">「令和2年国勢調査に用いる職業分類」</a> 中分類40（いずれも2026年12月15日確認）。未婚率と割合は当サイトによる計算です。結果数値は10人単位に四捨五入され、抽出による標本誤差を含みます。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2c}>国勢調査の「接客社交従事者」の人数・男女比・年齢</h2>
          <div className={body}>
            <p>
              国勢調査の職業分類では、バー・キャバレー・ナイトクラブなどで客の接待をして飲食をさせるなどの接客サービスの仕事と、芸者、フロアダンサーなどを、職業小分類「40c 接客社交従事者」としています。これは、日本標準職業分類の「405 接客社交従事者」と「406 芸者，ダンサー」を合わせた区分です。分類表の例示に「キャバ嬢」「キャバクラ」という語はありませんが、仕事の内容から、キャバクラで接客をする方はこの区分に当たると当サイトでは考えています。
            </p>
            <p>
              2020年の接客社交従事者は18,460人で、女性が16,090人（87.2%）、男性が2,370人（12.8%）です。平均年齢は39.8歳（女性40.3歳、男性36.2歳）でした。40歳未満が55.7%を占め、就業者全体（31.9%）より若い層の割合が高い一方、45歳以上も約3分の1を占めており、幅広い年齢の方が働いています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>総数</th><th className={th}>女性</th><th className={th}>男性</th><th className={th}>参考：就業者全体の構成比</th></tr></thead>
                <tbody>
                  {ages.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.t}</td><td className={td}>{r.f}</td><td className={td}>{r.m}</td><td className={td}>{r.all}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              従業上の地位は、雇用者が83.0%（うちパート・アルバイト・その他65.3%、正規の職員・従業員16.8%）、家族従業者が9.3%、役員が4.3%、雇人のない業主が1.7%です。国勢調査は調査票の回答にもとづくため、この区分は税務上の給与・報酬の区別とは一致しない場合があります。
            </p>
            <p>
              人数を読む際は、次の3点にご注意ください。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>2つ以上の勤務先で異なる仕事をしている方は、原則として報酬の最も多い仕事に分類されます。昼の仕事が主で、副業として夜間に働く方は、この人数に含まれない場合があります</li>
              <li>就業の状態は2020年9月24日から30日までの1週間について調べたもので、新型コロナウイルス感染症の流行期に当たります。2015年の同じ区分は28,160人で、2020年までに34.4%減少しました。減少の理由は、この統計からは分かりません</li>
              <li>「夜職」は統計上の区分ではありません。店舗のボーイは「飲食物給仕・身の回り世話従事者」、バーテンダーは別の中分類「飲食物調理従事者」に分類されるなど、夜間に働く方は複数の職業に分かれています</li>
            </ul>
            <p>
              接客社交従事者の年収は、当サイトでは公的統計で確認できませんでした。厚生労働省の<a href={WAGE_T1_URL} target="_blank" rel="noopener noreferrer" className={link}>賃金構造基本統計調査（令和7年）</a>の職種別の表には、該当する区分がありません。
            </p>
            <p className={src}>出典：<a href={CENSUS_OCC_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査に用いる職業分類」</a>（職業の決定方法、40c 接客社交従事者）、「令和2年国勢調査 抽出詳細集計」<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">第9-1表</a>・<a href={CENSUS_T10_URL} target="_blank" rel="noopener noreferrer" className="underline">第10表</a>、<a href={CENSUS2015_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">「平成27年国勢調査 抽出詳細集計」第9表（CSV）</a>、<a href={CENSUS_OUTLINE_URL} target="_blank" rel="noopener noreferrer" className="underline">「令和2年国勢調査 就業状態等基本集計結果 結果の概要」用語の解説</a>（いずれも2026年12月15日確認）。割合・増減率は当サイトによる計算です。10人単位の四捨五入のため、内訳の合計は総数と一致しない場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2c}>結婚相談所10社の入会条件と収入証明の比較（2026年12月15日確認）</h2>
          <div className={body}>
            <p>
              当サイトでレビューしている24社のうち、確認時点でサービスを停止していた1社と、公式サイトを表示できなかった1社を除く22社について、公式サイトの入会資格・よくある質問・料金などのページを確認しました。夜間の仕事や接客業を理由に入会を制限する記載は、確認した範囲では見当たりませんでした。ただし、審査の具体的な基準は公開されていないことが多く、記載がないことは入会できることを意味しません。
            </p>
            <p>
              下表は、22社のうち職業・収入の条件または収入証明の扱いを確認できた相談所から10社を選び、主に女性に関わる条件を整理したものです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>年齢・職業・収入の条件</th><th className={th}>収入・勤務先の書類</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><Link href={a.href} className={link}>{a.name}</Link><br /><a href={a.url} target="_blank" rel="noopener noreferrer" className="text-xs underline text-[#2C2C2C]/55">公式サイト</a></td>
                      <td className={td}>{a.cond}</td>
                      <td className={td}>{a.doc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              女性にも年収の金額を条件としているのは、10社のうちIBJメンバーズ（250万円以上）とnikoブライダル（250万円以上）の2社です。リングベル、マリッジプロ、nikoブライダルは、女性の収入証明を、年収を公開する場合に限って求めています。一方、男性は定職・安定した収入・年収基準のいずれかを条件とする相談所が多く、男性の条件は<Link href="/knowledge/freeter/" className={link}>フリーターの婚活</Link>のページでも整理しています。年齢の条件は<Link href="/knowledge/nyukai-nenrei/" className={link}>結婚相談所の入会年齢</Link>のページで24社分を比較しています。
            </p>
            <p className={src}>出典：表中の各社公式サイト（2026年12月15日確認）。条件は変更されることがあるため、最新の内容は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2c}>夜間の仕事の収入を証明する方法</h2>
          <div className={body}>
            <p>
              必要な書類は、支払いを「給与」と「報酬」のどちらで受けているかによって変わります。国税庁によると、バーやキャバレーの経営者がホステスなどに報酬・料金を支払うときは、支払者が所得税および復興特別所得税を源泉徴収します。支払いの内容が給与等に当たる場合は、給与所得として源泉徴収が行われます。ご自身がどちらに当たるかは、契約書や支払明細、勤務先への確認で把握できます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>書類</th><th className={th}>主な対象</th><th className={th}>入手・作成の方法</th></tr></thead>
                <tbody>
                  {docs.map((r) => (
                    <tr key={r.doc} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.doc}</td><td className={td}>{r.who}</td><td className={td}>{r.how}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">報酬で受け取っている場合</h3>
            <p>
              ホステス等の報酬の源泉徴収税額は、1回に支払われる金額から「5,000円×計算期間の日数」を差し引いた残額に10.21%を乗じて計算します。国税庁の計算例では、3月1日から31日までの報酬75万円に対して60,749円です。源泉徴収された税額は、確定申告で1年分の税額との過不足を精算します。
            </p>
            <p>
              報酬が事業所得に当たる場合、所得の金額は総収入金額から必要経費を差し引いて計算します。店舗から受け取った金額の合計と、確定申告書に記載される所得の金額は異なるため、プロフィールにどの金額を年収として記載するかは、相談所に確認することをおすすめします。個人事業主の収入証明は<Link href="/knowledge/jieigyou/" className={link}>自営業の結婚と婚活</Link>のページで詳しく紹介しています。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">昼の仕事と掛け持ちしている場合</h3>
            <p>
              給与を2か所以上から受けていて、その全部が源泉徴収の対象となる場合、年末調整されなかった給与の収入金額と、給与所得・退職所得以外の所得金額の合計が20万円を超える方は、原則として確定申告が必要です（例外があります）。給与が1か所で、ほかに報酬などの所得がある場合も、その所得金額の合計が20万円を超えるときは確定申告が必要です。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">申告していない年がある場合</h3>
            <p>
              国税庁は、期限内に確定申告を忘れた場合でも、できるだけ早く申告するよう案内しています。この場合は期限後申告として扱われ、申告内容等によって無申告加算税がかかり、延滞税もあわせて納付する必要があります。市区町村の証明書も、新宿区の例では、未申告の方には発行できない場合があるとされています。個別の税額や申告の要否は、所轄の税務署または税理士にご相談ください。
            </p>
            <p className={src}>出典：国税庁タックスアンサー <a href={NTA_2807_URL} target="_blank" rel="noopener noreferrer" className="underline">No.2807 ホステス等に支払う報酬・料金</a>、<a href={NTA_2020_URL} target="_blank" rel="noopener noreferrer" className="underline">No.2020 確定申告</a>、<a href={NTA_1900_URL} target="_blank" rel="noopener noreferrer" className="underline">No.1900 給与所得者で確定申告が必要な人</a>、<a href={NTA_2024_URL} target="_blank" rel="noopener noreferrer" className="underline">No.2024 確定申告を忘れたとき</a>、<a href={NTA_1350_URL} target="_blank" rel="noopener noreferrer" className="underline">No.1350 事業所得の課税のしくみ</a>、<a href={NTA_7411_URL} target="_blank" rel="noopener noreferrer" className="underline">No.7411「給与所得の源泉徴収票」の提出範囲と提出枚数等</a>（いずれも令和8年4月1日現在法令等）、<a href={NTA_NOZEI_URL} target="_blank" rel="noopener noreferrer" className="underline">納税証明書の交付請求手続</a>、<a href={INCOME_TAX_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">所得税法（e-Gov法令検索）</a> 第204条・第226条、<a href={SHINJUKU_URL} target="_blank" rel="noopener noreferrer" className="underline">新宿区「税証明の郵送申請」</a>（いずれも2026年12月15日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2c}>結婚相談所を利用するときの確認点</h2>
          <div className={body}>
            <p>
              日本国憲法第24条は、婚姻は両性の合意のみにもとづいて成立すると定めており、職業によって結婚が制限されることはありません。そのうえで、夜間に働く方が結婚相談所を利用する場合、当サイトでは、無料相談で次の点を確認することをおすすめします。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>現在の職業で入会できるか。審査がある場合は、申込金などを支払う前に結果が分かるか</li>
              <li>収入証明・勤務先の証明として使える書類と、プロフィールに記載する年収の基準</li>
              <li>職業欄の表記と、勤務先をお相手に公開する範囲・時期</li>
              <li>お見合いの日時やオンライン面談、担当者との連絡を、勤務時間に合わせて調整できるか</li>
              <li>活動中に転職・退職した場合の、登録内容の変更手続き</li>
            </ul>
            <p>
              職業は、相談所には正確に伝えることが大切です。<a href={RINGBELL_TERMS_URL} target="_blank" rel="noopener noreferrer" className={link}>リングベルの会員規約</a>は登録事項に虚偽の内容を記載してはならないと定め、<a href={EN_RULE_URL} target="_blank" rel="noopener noreferrer" className={link}>エン婚活エージェントの規約</a>も、登録情報に偽りがないことを求めています。一方で、お相手に伝わる情報の範囲は確認・選択できる場合があり、<a href={EN_FAQ_URL} target="_blank" rel="noopener noreferrer" className={link}>エン婚活エージェント</a>は勤務先の公開・非公開を選択できると案内しています。連盟内での個人情報の共有範囲は<Link href="/knowledge/kojinjouhou/" className={link}>結婚相談所の個人情報の扱い</Link>のページで整理しています。
            </p>
            <p>
              交際が進んだ段階では、結婚後の働き方、生活の時間帯、家計の分担、住まいについて、お互いの希望を話し合っておくことをおすすめします。これは職業を問わず共通する項目です。なお、夜間に働く会員の人数や成婚の状況を公表している相談所は、当サイトでは確認できていません（未確認）。
            </p>
            <p className={src}>出典：<a href={CONSTITUTION_URL} target="_blank" rel="noopener noreferrer" className="underline">日本国憲法（e-Gov法令検索）</a> 第24条第1項、表中および本文中の各社公式サイト（2026年12月15日確認）。確認点の一覧は当サイトの考えにもとづくもので、統計から直接導いたものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2c}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/jieigyou/" className={pill}>自営業の結婚と婚活</Link>
            <Link href="/knowledge/freeter/" className={pill}>フリーターの婚活</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>結婚相談所の入会年齢</Link>
            <Link href="/knowledge/kojinjouhou/" className={pill}>結婚相談所の個人情報の扱い</Link>
            <Link href="/knowledge/biyoushi/" className={pill}>美容師の結婚と婚活</Link>
            <Link href="/knowledge/wedding-planner/" className={pill}>ウエディングプランナーの結婚と婚活</Link>
            <Link href="/knowledge/tekireiki/" className={pill}>結婚適齢期と未婚率</Link>
            <Link href="/knowledge/omiai-shitsumon/" className={pill}>お見合いで聞くこと・控える話題</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2c}>よくある質問</h2>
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

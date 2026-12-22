import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-22 に当サイトが各公式ページ・PDF・CSV/xlsx を直接取得して確認。推測で埋めていない）。
// ・詐欺の手口別の認知・検挙件数：警察庁「令和７年の犯罪」第6表 年次別 都道府県別 詐欺 手口別（R07_006.xlsx、シート D-a-(1)〜(14)、2025年＝17行目）。
//   14区分の認知件数の合計72,532件は、同 第1表（R07_001.xlsx）の詐欺の認知件数と一致。「結婚詐欺」という区分はない
// ・SNS型ロマンス詐欺（令和7年確定値）の定義・件数・被害額・性別・年齢・当初接触ツール：警察庁「令和７年における特殊詐欺及びＳＮＳ型投資・ロマンス詐欺の認知・検挙状況等について（確定値版）」（PDF 1・14〜17ページ）
//   年代別の男女計と割合は当サイト算出（男性 7+165+430+729+1,100+903+268+31=3,633、女性 7+138+226+551+620+362+95+13=2,012、計5,645）
// ・令和8年10月末（暫定値）：警察庁 SOS47「令和８年10月末における特殊詐欺の認知・検挙状況等について（暫定値）」（2026年12月4日）
// ・裁判例1：横浜地方裁判所 平成15年6月4日判決（平成14(わ)1520 詐欺，窃盗被告事件）。裁判所ウェブサイト hanrei-pdf-5972.pdf。「結婚相談所で知り合った」とされる被害者7名（A・C・F・G・H・I・J）は当サイトが数えた
// ・裁判例2：名古屋地方裁判所 令和8年7月21日判決（令和7(ワ)2711 損害賠償請求事件）。同 hanrei-pdf-96965.pdf。サービス名・当事者の属性は本文に書かない
// ・規約の一覧：rows の url（14文書）。公開文書だけを対象とし、契約時の書面は未確認。行を変えたら title・description・本文・FAQ の数も直す
// ・刑法246条（140AC0000000045_20260521_507AC0000000039）、刑事訴訟法230条・250条（323AC0000000131_20261020_508AC0000000067）、
//   民法96条・709条・710条・724条（129AC0000000089_20260624_508AC0000000045）：e-Gov 法令API v2（asof=2026-12-22）
// ・振り込め詐欺救済法の対象と注意点：金融庁「振り込め詐欺等の被害にあわれた方へ」
// ・気づく点：警察庁 SOS47「SNS型ロマンス詐欺」、国民生活センター（2022年12月21日公表）のチェックリスト
// ・確認できなかったこと：結婚相談所の紹介による結婚詐欺の件数（区分なし）、結婚相手紹介サービスの最新の年度別相談件数 ほか（本文に記載）

const CHECKED = "2026年12月22日";
const NPA_MODE_URL = "https://www.npa.go.jp/toukei/soubunkan/R07/excel/R07_006.xlsx";
const NPA_MODE_INDEX = "https://www.npa.go.jp/toukei/soubunkan/R07/R07hanzaitoukei.htm";
const NPA_R7_PDF = "https://www.npa.go.jp/bureau/criminal/souni/tokusyusagi/hurikomesagi_toukei2025.pdf";
const NPA_R8_URL = "https://www.npa.go.jp/bureau/safetylife/sos47/new-topics/261204/01.html";
const NPA_ROMANCE_URL = "https://www.npa.go.jp/bureau/safetylife/sos47/case/sns-romance/romance/index.html";
const KOKUSEN_LIST_URL = "https://www.kokusen.go.jp/news/data/n-20221221_1.html";
const KOKUSEN_TOPICS_URL = "https://www.kokusen.go.jp/soudan_topics/index.html";
const CASE_YOKOHAMA_URL = "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-5972.pdf";
const CASE_NAGOYA_URL = "https://www.courts.go.jp/assets/hanrei/hanrei-pdf-96965.pdf";
const KEIHO_URL = "https://laws.e-gov.go.jp/law/140AC0000000045";
const KEISOHO_URL = "https://laws.e-gov.go.jp/law/323AC0000000131";
const MINPO_URL = "https://laws.e-gov.go.jp/law/129AC0000000089";
const FSA_URL = "https://www.fsa.go.jp/policy/kyuusai/furikome/index.html";
const GOV_9110_URL = "https://www.gov-online.go.jp/article/201309/entry-7508.html";
const CAA_188_URL = "https://www.caa.go.jp/policies/policy/local_cooperation/local_consumer_administration/hotline/";
const HOUTERASU_URL = "https://www.houterasu.or.jp/site/higaishashien/";
const IBJ_SAFETY_URL = "https://www.ibjapan.jp/sustainability/society/service";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const CMS_URL = "https://www.counselors.jp/cms/";
const KOBE_URL = "https://www.city.kobe.lg.jp/a53715/kurashi/registration/shomeisho/18_dokushin.html";
const YOKOHAMA_URL = "https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/todokede/koseki-juminhyo/shoumei/dokushin/mado.html";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 警察庁「令和７年の犯罪」第6表。認知件数（件）
const modes = [
  { label: "売付", r6: 9036, r7: 11272 },
  { label: "借用", r6: 1284, r7: 1578 },
  { label: "不動産利用", r6: 115, r7: 148 },
  { label: "有価証券等利用", r6: 1367, r7: 1253 },
  { label: "買受け", r6: 1104, r7: 1175 },
  { label: "無銭", r6: 4102, r7: 4639 },
  { label: "募集", r6: 11084, r7: 16009 },
  { label: "職権", r6: 3846, r7: 8732 },
  { label: "釣銭・両替", r6: 92, r7: 79 },
  { label: "留守宅", r6: 4649, r7: 7128 },
  { label: "保険", r6: 150, r7: 234 },
  { label: "横取り", r6: 280, r7: 287 },
  { label: "受託", r6: 628, r7: 701 },
  { label: "詐欺その他", r6: 19587, r7: 19297 },
];

// 警察庁 令和7年確定値 SNS型ロマンス詐欺 年代別認知件数（件）
const ages = [
  { label: "10代", m: 7, f: 7 },
  { label: "20代", m: 165, f: 138 },
  { label: "30代", m: 430, f: 226 },
  { label: "40代", m: 729, f: 551 },
  { label: "50代", m: 1100, f: 620 },
  { label: "60代", m: 903, f: 362 },
  { label: "70代", m: 268, f: 95 },
  { label: "80代以上", m: 31, f: 13 },
];
const ROMANCE_TOTAL = 5645;

type Row = {
  name: string;
  kind: "連盟" | "民間" | "公的";
  /** 会員間の金銭の貸し借りの扱い */
  money: string;
  moneyBan: boolean;
  /** 公開文書に書かれた独身の確認書類 */
  single: string;
  singleNamed: boolean;
  /** 違反時の扱い */
  action: string;
  /** プロフィールの記載事項を証明・保証しない旨の条項 */
  noGuarantee: boolean;
  doc: string;
  url: string;
};

const rows: Row[] = [
  {
    name: "日本仲人連盟（NNR）",
    kind: "連盟",
    money: "交際中の金品の貸し借り、高額なプレゼントの授受や要求、営業・勧誘などを禁止",
    moneyBan: true,
    single: "手引きに記載なし",
    singleNamed: false,
    action: "行為を受けた場合は相談所へ相談するよう案内",
    noGuarantee: false,
    doc: "お見合い・交際〜ご成婚までの手引き（202604）",
    url: "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf",
  },
  {
    name: "リングベル",
    kind: "民間",
    money: "会員間の金銭授受・貸借、物品等の販売、宗教の勧誘を禁止",
    moneyBan: true,
    single: "独身証明書（発行から3ヶ月以内の原本・必須）",
    singleNamed: true,
    action: "登録抹消",
    noGuarantee: true,
    doc: "利用規約 第11条・第12条",
    url: "https://ringbell-marriage.com/terms",
  },
  {
    name: "結婚相談所ブランズ",
    kind: "民間",
    money: "紹介相手との金銭の授受・貸借を禁止",
    moneyBan: true,
    single: "規約に書類名の記載なし",
    singleNamed: false,
    action: "登録抹消",
    noGuarantee: true,
    doc: "会員規約 第4条・第11条",
    url: "https://brans.jp/agreement/",
  },
  {
    name: "グレイスマリー",
    kind: "民間",
    money: "紹介相手との金銭の授受・貸借を禁止。ネットワークビジネス等の営業・勧誘も禁止",
    moneyBan: true,
    single: "公的独身証明書（発行より3か月以内）",
    singleNamed: true,
    action: "強制退会。営業・勧誘はクレームがあれば即日退会",
    noGuarantee: true,
    doc: "会員規約",
    url: "https://www.g-marry.jp/agreement/",
  },
  {
    name: "イーブライダル",
    kind: "民間",
    money: "会員同士の金銭授受を伴う取引、金銭の貸借、宗教やビジネスの勧誘等を禁止",
    moneyBan: true,
    single: "「本会が定めた書類等」と記載（書類名の記載なし）",
    singleNamed: false,
    action: "除名処分",
    noGuarantee: false,
    doc: "会員規約 第9条・第13条",
    url: "https://ii-kekkonn.com/kiyaku",
  },
  {
    name: "Chocole",
    kind: "民間",
    money: "紹介相手との金銭の授受・貸借を禁止。ネットワークビジネス等の営業・勧誘も禁止",
    moneyBan: true,
    single: "公的独身証明書（発行より3か月以内）",
    singleNamed: true,
    action: "除名処分。営業・勧誘はクレームがあれば即日退会",
    noGuarantee: true,
    doc: "会員規約",
    url: "https://chocole.net/terms/",
  },
  {
    name: "azcoブライダルサロン",
    kind: "民間",
    money: "紹介した相手との金銭の授受・貸借を禁止",
    moneyBan: true,
    single: "独身証明書（または戸籍謄本）",
    singleNamed: true,
    action: "除名処分",
    noGuarantee: false,
    doc: "会員規約 第5条・第9条・第13条",
    url: "https://azco.tv/membership/",
  },
  {
    name: "GYMCON（株式会社impactgym）",
    kind: "民間",
    money: "会員間の金銭授受・貸し借り（原文の表記は「賃借」）、物品等の販売、宗教の勧誘を禁止",
    moneyBan: true,
    single: "独身証明書（3カ月以内の原本）",
    singleNamed: true,
    action: "登録抹消",
    noGuarantee: true,
    doc: "会員規約",
    url: "https://impactgym-sapporo.jp/agreement/",
  },
  {
    name: "婚活マイスター（コナン販売株式会社）",
    kind: "民間",
    money: "会員間の貸し借りを名指しした記載は確認できず",
    moneyBan: false,
    single: "独身証明書（3ヶ月以内の原本）",
    singleNamed: true,
    action: "会員の責務に違反した場合は登録抹消",
    noGuarantee: true,
    doc: "会員規約 第4条・第17条",
    url: "https://www.konan-meister.net/member/rules",
  },
  {
    name: "縁結び株式会社",
    kind: "民間",
    money: "貸し借りを名指しした記載は確認できず。金銭の供与・享受を目的とした交際、マルチ商法等の勧誘、虚偽申告を禁止",
    moneyBan: false,
    single: "独身証明書の提出を義務付けと記載",
    singleNamed: true,
    action: "警告・活動停止・即時退会。警察等への通報もあり得ると記載",
    noGuarantee: false,
    doc: "コミュニティガイドライン・禁止事項",
    url: "https://www.e-musubi.com/community-guidelines",
  },
  {
    name: "さっぽろ結婚支援センター（札幌市）",
    kind: "公的",
    money: "会員間における金品の授受や貸借などは「厳に行わないこと」",
    moneyBan: true,
    single: "独身証明書または戸籍抄（謄）本（3か月以内）",
    singleNamed: true,
    action: "会員登録の抹消または活動の停止",
    noGuarantee: false,
    doc: "会員規約（令和7年4月28日施行）",
    url: "https://www.kekkon-center.city.sapporo.jp/sitepolicy",
  },
  {
    name: "SAITAMA出会いサポートセンター（恋たま）",
    kind: "公的",
    money: "貸し借りの記載は確認できず。「結婚詐欺目的」「営業目的」「勧誘目的」での登録を禁止",
    moneyBan: false,
    single: "独身証明書（発行日から3ヶ月以内）の写し",
    singleNamed: true,
    action: "会員登録の抹消。悪質な場合は法律に基づき対処",
    noGuarantee: false,
    doc: "結婚支援システム利用規約 17・18",
    url: "https://koitama.jp/assets/pdf/terms_250702.pdf",
  },
  {
    name: "OITAえんむす部 出会いサポートセンター（大分県）",
    kind: "公的",
    money: "貸し借りの記載は確認できず。「結婚詐欺目的」「営業目的」「勧誘目的」での登録を禁止",
    moneyBan: false,
    single: "独身証明書（3か月以内）",
    singleNamed: true,
    action: "登録の拒否・抹消",
    noGuarantee: false,
    doc: "利用規約（令和6年8月16日改訂）",
    url: "https://oita-enmusubu.com/terms/",
  },
  {
    name: "みえ出逢いサポートセンター（三重県）",
    kind: "公的",
    money: "貸し借りの記載は確認できず。「詐欺目的」「営業目的」「勧誘目的」での利用を禁止",
    moneyBan: false,
    single: "独身証明書（3か月以内）の写し",
    singleNamed: true,
    action: "会員登録の抹消。悪質な場合は法律に基づき対処",
    noGuarantee: false,
    doc: "マッチングシステム「みえむすび」利用規約 12・13",
    url: "https://www.pref.mie.lg.jp/common/content/001223749.pdf",
  },
];

export const metadata: Metadata = {
  title: "結婚相談所の結婚詐欺｜14の規約で金銭貸借の禁止と独身証明書を確認・裁判例と相談先",
  description:
    "結婚相談所で知り合った相手による詐欺の裁判例はありますが、件数は公的統計に区分がありません。相談所・連盟・公的センター14の規約のうち、9つが会員間の金銭の貸し借りを禁止し、11が独身証明書を明記していました。防ぎ方と相談先も整理しています。",
  alternates: { canonical: "/knowledge/kekkon-sagi/" },
};

const faqs = [
  {
    q: "結婚相談所でも結婚詐欺に遭うことはありますか？",
    a: "あります。横浜地方裁判所の平成15年6月4日の判決では、結婚相談所で知り合った相手などから借用の名目で金銭をだまし取ったとして、詐欺と窃盗の罪で懲役9年が言い渡されました。ただし、警察庁の統計には結婚詐欺や結婚相談所という区分がないため、現在の件数や、ほかの出会い方と比べた多さは確認できません。",
  },
  {
    q: "独身証明書を提出している相手なら、信用してもよいですか？",
    a: "独身証明書は、民法第732条（重婚の禁止）に抵触せず独身であることを証明する書類です。職業・資産・借金の有無や、結婚する意思があるかどうかを示すものではありません。当サイトが確認した14の文書のうち6つには、プロフィールの記載事項を証明・保証するものではないという趣旨の条項がありました。独身の確認と、お金の話への対応は分けて考えることをおすすめします。",
  },
  {
    q: "交際相手から、お金を貸してほしいと言われました。どうすればよいですか？",
    a: "その場で応じず、担当のカウンセラーや相談所の窓口にお伝えください。当サイトが確認した14の文書のうち9つは、会員間の金銭の貸し借りを禁止していました。日本仲人連盟の手引きも、金品の貸し借りなどの行為を受けた場合は相談所に相談するよう案内しています。すでにお金を渡していて不審に思う場合は、警察相談専用電話「#9110」や最寄りの警察署にご相談ください。",
  },
  {
    q: "SNS型ロマンス詐欺と、結婚相談所での結婚詐欺は同じものですか？",
    a: "警察庁は、SNS型ロマンス詐欺を、SNS等を通じて対面することなく交信を重ね、恋愛感情や親近感を抱かせて金銭等をだまし取る詐欺と定義しています。お見合いで実際に会ってから交際する結婚相談所の被害とは前提が異なります。2025年のSNS型ロマンス詐欺5,645件を、結婚相談所の被害件数として読むことはできません。",
  },
  {
    q: "だまし取られたお金は戻りますか？",
    a: "戻るとは限りません。銀行などの口座に振り込んだ場合は、振り込め詐欺救済法により、振込先の口座に残っているお金が分配される可能性があります。金融庁は、犯人が口座から引き出してしまうと支払は受けられないとし、警察と振込先の金融機関への連絡を呼びかけています。相手に対する損害賠償請求という方法もありますので、弁護士や法テラスにご相談ください。",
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
  headline: "結婚相談所の結婚詐欺｜14の規約で金銭貸借の禁止と独身証明書を確認・裁判例と相談先",
  description: "結婚相談所で知り合った相手による詐欺の裁判例、警察庁の統計の区分、相談所・連盟・公的センター14の規約で確認した金銭の貸し借りの禁止と必要書類、被害に遭ったときの相談先を一次情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kekkon-sagi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚相談所と結婚詐欺", item: "https://mu-su-bi-ba.com/knowledge/kekkon-sagi/" },
  ],
};

const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tr = "border-t border-[#E5DCCF] align-top";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const note = "text-xs text-[#2C2C2C]/55";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const fmt = (n: number) => n.toLocaleString("ja-JP");

export default function KnowledgeKekkonSagi() {
  const total = rows.length;
  const ban = rows.filter((r) => r.moneyBan).length;
  const single = rows.filter((r) => r.singleNamed).length;
  const noGuarantee = rows.filter((r) => r.noGuarantee);
  const sum6 = modes.reduce((s, m) => s + m.r6, 0);
  const sum7 = modes.reduce((s, m) => s + m.r7, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚相談所と結婚詐欺" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所の結婚詐欺｜14の規約で金銭貸借の禁止と独身証明書を確認・裁判例と相談先
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（統計・裁判例・条文・規約・相談窓口は、いずれも同日に警察庁、裁判所、e-Gov法令検索、各相談所・各団体の公式サイトで確認。規約の件数は当サイトの集計）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />結婚相談所でも結婚詐欺は起こり得ます。交際中にお金の話が出たら、応じる前に相談所へ、支払った後は警察（#9110）へご相談ください
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>結婚相談所で知り合った相手による詐欺の裁判例があります。</strong>横浜地方裁判所の平成15年の判決では、被害者11名、被害額は合計1億5,000万円余とされ、懲役9年が言い渡されました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>現在の件数は確認できません。</strong>警察庁の統計で詐欺の手口は14に区分されていますが、「結婚詐欺」や「結婚相談所」という区分はありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが相談所・連盟・公的センターの{total}の文書を確認したところ、<strong>{ban}が会員間の金銭の貸し借りを禁止</strong>し、<strong>{single}が独身証明書を提出書類として明記</strong>していました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>一方、{noGuarantee.length}の規約には<strong>プロフィールの記載事項を証明・保証するものではない</strong>という趣旨の条項があります。書類の確認は身元を確かめる手段であり、被害が起きないことを約束するものではありません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所で知り合った相手による詐欺の裁判例</h2>
          <div className={body}>
            <p>裁判所のウェブサイトには、結婚相談所で知り合った相手から借用の名目で金銭をだまし取った事件の判決が掲載されています。横浜地方裁判所の平成15年6月4日の判決（平成14年（わ）第1520号ほか）です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>判決に書かれた内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>罪名・刑</td><td className={td}>詐欺、窃盗。懲役9年（求刑は懲役12年）</td></tr>
                  <tr className={tr}><td className={td}>被害者と被害額</td><td className={td}>11名、合計1億5,000万円余。このうち「結婚相談所で知り合った」と記載された方は7名（当サイトが数えた値）</td></tr>
                  <tr className={tr}><td className={td}>知り合ったきっかけ</td><td className={td}>男性の被害者は、いずれも結婚相談所の紹介で知り合ったと認定</td></tr>
                  <tr className={tr}><td className={td}>経過</td><td className={td}>結婚の意思をほのめかされ、将来の伴侶として全面的に信頼するに至った後に被害に遭ったと認定</td></tr>
                  <tr className={tr}><td className={td}>弁償</td><td className={td}>被害弁償はほとんどされておらず、今後の見込みも乏しいと記載</td></tr>
                </tbody>
              </table>
            </div>
            <p>この判決からは、信頼関係ができた後に「貸してほしい」という形でお金の話が出たこと、支払ったお金がほとんど戻っていないことがわかります。ただし、平成10年から平成14年にかけての事件であり、1件の判決から現在の発生状況を推し量ることはできません。</p>
            <p>お金ではなく、独身と偽られた事例もあります。名古屋地方裁判所の令和8年7月21日の判決は、婚活・再婚を支援するマッチングアプリで知り合った相手が既婚者であることを隠して約1年3か月交際した事案で、慰謝料110万円と弁護士費用11万円の計121万円の賠償を命じました。結婚相談所の事案ではありませんが、独身かどうかを書類で確かめる意味を考える材料になります。</p>
            <p className={note}>出典：<a href={CASE_YOKOHAMA_URL} {...ext}>横浜地方裁判所 平成15年6月4日判決（裁判所ウェブサイト、PDF）</a>、<a href={CASE_NAGOYA_URL} {...ext}>名古屋地方裁判所 令和8年7月21日判決（同、PDF）</a>。いずれも{CHECKED}確認。確定したかどうかは掲載ページで確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>警察庁の統計に「結婚詐欺」の区分はありません</h2>
          <div className={body}>
            <p>警察庁「令和7年の犯罪」は、詐欺の認知件数を14の手口に分けて公表しています。2025年の合計は{fmt(sum7)}件でした。相手と知り合ったきっかけや、結婚を口実にしたかどうかによる区分はありません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>詐欺の手口（警察庁の区分）</th><th className={th}>2024年</th><th className={th}>2025年</th></tr></thead>
                <tbody>
                  {modes.map((m) => (
                    <tr key={m.label} className="border-t border-[#E5DCCF]"><td className={td}>{m.label}</td><td className={td}>{fmt(m.r6)}件</td><td className={td}>{fmt(m.r7)}件</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] font-medium"><td className={td}>合計</td><td className={td}>{fmt(sum6)}件</td><td className={td}>{fmt(sum7)}件</td></tr>
                </tbody>
              </table>
            </div>
            <p>結婚を口実に借金を申し込む行為が「借用」と「詐欺その他」のどちらに計上されるかは、公表資料では確認できませんでした。このため、当サイトでは「結婚詐欺は年間何件」「結婚相談所は被害が少ない」といった数値を掲載していません。</p>
            <p className={note}>出典：警察庁<a href={NPA_MODE_INDEX} {...ext}>「令和７年の犯罪」</a>第6表<a href={NPA_MODE_URL} {...ext}>「年次別 都道府県別 詐欺 手口別 認知・検挙件数及び検挙人員」（Excel）</a>（{CHECKED}確認）。合計は当サイトが14区分を足した値で、2025年は同資料の第1表にある詐欺の認知件数と一致します。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>SNS型ロマンス詐欺は、会わないまま進む別の類型です</h2>
          <div className={body}>
            <p>恋愛感情を利用した詐欺で公的な件数があるのは「SNS型ロマンス詐欺」です。警察庁は、SNS等を通じて<strong>対面することなく</strong>交信を重ねるなどして関係を深めて信用させ、恋愛感情や親近感を抱かせて金銭等をだまし取る詐欺と定義しています。お見合いで会ってから交際する結婚相談所の利用とは前提が異なり、次の数字は結婚相談所の被害件数ではありません。</p>
            <p>2025年の認知件数は{fmt(ROMANCE_TOTAL)}件（前年比47.6%増）、被害額は546.4億円（同36.3%増）でした。最初の接触に使われたツールは、マッチングアプリが1,846件（32.7%）、Instagramが1,288件（22.8%）、Facebookが1,049件（18.6%）の順です。結婚相談所という区分は示されていません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>被害者の年代（2025年）</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>計</th><th className={th}>割合</th></tr></thead>
                <tbody>
                  {ages.map((a) => (
                    <tr key={a.label} className="border-t border-[#E5DCCF]"><td className={td}>{a.label}</td><td className={td}>{fmt(a.m)}件</td><td className={td}>{fmt(a.f)}件</td><td className={td}>{fmt(a.m + a.f)}件</td><td className={td}>{(((a.m + a.f) / ROMANCE_TOTAL) * 100).toFixed(1)}%</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] font-medium"><td className={td}>合計</td><td className={td}>3,633件</td><td className={td}>2,012件</td><td className={td}>5,645件</td><td className={td}>100%</td></tr>
                </tbody>
              </table>
            </div>
            <p>男性が3,633件で、全体の64.4%を占めます。40代から60代を合わせると4,265件、75.6%です。2026年は10月末までの暫定値で4,456件（前年同期比2.2%減）、被害額は392.4億円（同7.7%減）となっています。</p>
            <p>結婚相談所での活動とマッチングアプリやSNSを併用している方は、会ったことのない相手とのやり取りでは、この類型にも注意が必要です。</p>
            <p className={note}>出典：警察庁<a href={NPA_R7_PDF} {...ext}>「令和７年における特殊詐欺及びＳＮＳ型投資・ロマンス詐欺の認知・検挙状況等について（確定値）」（PDF）</a>、警察庁<a href={NPA_R8_URL} {...ext}>「令和８年10月末における特殊詐欺の認知・検挙状況等について（暫定値）」</a>（2026年12月4日）。いずれも{CHECKED}確認。年代別の計と割合、男性と40〜60代の割合は当サイト算出です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>{total}の規約で確認した、金銭の貸し借りの禁止と独身証明書</h2>
          <div className={body}>
            <p>会員規約・利用規約・活動の手引きを公式サイトで公開している相談所・連盟・公的センターのうち、当サイトが本文を確認できた{total}の文書を同じ項目で整理しました。内訳は、連盟1、民間の相談所{rows.filter((r) => r.kind === "民間").length}、自治体が関わる結婚支援センター{rows.filter((r) => r.kind === "公的").length}です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1000px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[150px]`}>名称</th><th className={th}>種別</th><th className={`${th} min-w-[240px]`}>会員間の金銭などの扱い</th><th className={`${th} min-w-[170px]`}>独身の確認書類</th><th className={`${th} min-w-[170px]`}>違反したとき</th><th className={`${th} min-w-[150px]`}>確認した文書</th></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className={tr}>
                      <td className={`${td} font-medium`}>{r.name}</td><td className={`${td} whitespace-nowrap`}>{r.kind}</td><td className={td}>{r.money}</td><td className={td}>{r.single}</td><td className={td}>{r.action}</td><td className={td}><a href={r.url} {...ext}>{r.doc}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>金銭の貸し借りの禁止：{ban}／{total}</strong>。結婚相談所では、交際相手にお金を貸すこと自体が規約違反になる場合があります。「貸してほしい」と言われたときに、規約を理由に断ることができます。</li>
              <li><strong>詐欺目的の登録の禁止：3／{total}</strong>。埼玉県と大分県のセンターは「結婚詐欺目的」、三重県のセンターは「詐欺目的」と明記しています。</li>
              <li><strong>独身証明書の明記：{single}／{total}</strong>。有効期間を示す文書では、いずれも発行から3か月以内としていました。</li>
              <li><strong>プロフィールを証明・保証しない旨の条項：{noGuarantee.length}／{total}</strong>。{noGuarantee.map((r) => r.name).join("、")}の規約に、常にプロフィールの記載事項を証明・保証するものではないという趣旨の記載があります。</li>
            </ul>
            <p>「確認できず」は、公開文書に該当する文言が見当たらなかったという意味で、貸し借りを認めているという意味ではありません。契約時に渡される書面で定めている場合もあります。入会前に、担当者へ「会員同士のお金の貸し借りは規約でどう扱われますか」「相手から頼まれたときは誰に伝えればよいですか」とご確認ください。</p>
            <p>IBJは、運営する結婚相談所ネットワークについて、本人確認に加えて独身証明や年収証明、学歴証明の提出を義務付けていると説明しています。通報があれば確認し、注意や警告、場合によっては強制退会などの措置を講じ、通報した方の情報は相手に伝えないとしています。連盟ごとの違いは<Link href="/knowledge/renmei/" className="text-[#A08447] underline">結婚相談所の連盟の違い</Link>で説明しています。</p>
            <p className={note}>出典：表内の各公式文書、株式会社IBJ<a href={IBJ_SAFETY_URL} {...ext}>「健全で安心な出会いの場の提供」</a>、IBJ<a href={IBJ_FLOW_URL} {...ext}>「婚活の流れ」</a>（いずれも{CHECKED}確認）。件数は当サイトの集計です。公開文書を検索して確認できたものを対象としており、業界全体の割合を示すものではありません。掲載順は評価の順位ではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>独身証明書・収入証明書・マル適マークで確認できる範囲</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>書類・制度</th><th className={th}>確認できること</th><th className={th}>確認できないこと（当サイトの整理）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>独身証明書</td><td className={td}>民法第732条（重婚の禁止）に抵触せず、独身であること。神戸市では請求できるのは本人のみで、代理人は請求できない</td><td className={td}>発行後の婚姻、事実婚や別の交際相手の有無、結婚する意思</td></tr>
                  <tr className={tr}><td className={td}>収入証明書</td><td className={td}>源泉徴収票や確定申告書などに記載された収入</td><td className={td}>借金や資産の状況。女性は未提出でも年収を非公開として活動できる規約もある（リングベルなど）</td></tr>
                  <tr className={tr}><td className={td}>本人確認書類</td><td className={td}>氏名・生年月日など、本人であること</td><td className={td}>人柄やお金の使い方</td></tr>
                  <tr className={tr}><td className={td}>マル適マーク（CMS）</td><td className={td}>事業者が、経済産業省のガイドラインを基にした第三者機関の審査基準を満たしたこと</td><td className={td}>会員一人ひとりの身元や言動。審査の対象は事業者の運営</td></tr>
                </tbody>
              </table>
            </div>
            <p>書類を提出する仕組みは、身元を偽ることを難しくします。しかし、本人の書類を提出したうえで、後から事情を偽ってお金を求める行為までは防げません。相手がどの書類を提出済みかは、担当者を通じて確認してください。</p>
            <p className={note}>出典：<a href={KOBE_URL} {...ext}>神戸市「独身証明書」</a>、<a href={YOKOHAMA_URL} {...ext}>横浜市「独身証明書を窓口で請求する」</a>、日本ライフデザインカウンセラー協会<a href={CMS_URL} {...ext}>「マル適マーク認証制度」</a>、<a href="https://ringbell-marriage.com/terms" {...ext}>リングベル「利用規約」</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>交際中に気づきたい点と、応じる前の対処</h2>
          <div className={body}>
            <p>警察庁は「あなたと結婚するためにお金が必要」「2人の将来のために投資を」という言葉を、だましの手口として挙げています。国民生活センターも、相談事例から作成したチェックリストで、結婚資金を理由にした投資の誘いなどを示しています。いずれもSNSやマッチングアプリの相談を踏まえた注意喚起ですが、お金の話への対処は結婚相談所の交際でも共通します。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>気づきたい点</th><th className={th}>対処</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>立て替え・借金・急な出費への協力を頼まれる</td><td className={td}>その場で答えず、規約と担当者を理由に断る。金額が小さくても相談所に伝える</td></tr>
                  <tr className={tr}><td className={td}>結婚資金や将来のためとして、投資・暗号資産・副業を勧められる</td><td className={td}>指示された送金やアプリの導入をしない。国民生活センターは、相手に関わらずきっぱりと断るよう呼びかけている</td></tr>
                  <tr className={tr}><td className={td}>担当者や家族に話さないよう求められる</td><td className={td}>その時点で担当者に共有する</td></tr>
                  <tr className={tr}><td className={td}>相談所を通さない連絡や、早期の退会を強く求められる</td><td className={td}>退会の手続きを急がず、双方の相談所を通じて相手の意思を確認する</td></tr>
                  <tr className={tr}><td className={td}>職業・住まい・家族の説明が変わる</td><td className={td}>提出済みの書類と合っているかを、担当者に確認してもらう</td></tr>
                </tbody>
              </table>
            </div>
            <p>国民生活センターは、チェックリストの一部に当てはまる人が必ず詐欺であるとは限らず、反対に、当てはまらなければ必ず安心というわけでもないと説明しています。相手を疑うための表ではなく、お金を動かす前に第三者へ相談するための目安としてお使いください。</p>
            <p className={note}>出典：警察庁<a href={NPA_ROMANCE_URL} {...ext}>「SNS型ロマンス詐欺」</a>、国民生活センター<a href={KOKUSEN_LIST_URL} {...ext}>「マッチングアプリ等で知り合った人に騙されないためのチェックリスト」</a>（2022年12月21日公表）。いずれも{CHECKED}確認。1・3・4・5行目と対処は、規約の内容と裁判例を踏まえた当サイトの整理です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>被害に遭ったときの相談先と手順</h2>
          <div className={body}>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>追加の支払いを止める</strong>。返金のための手数料などを求められても、応じずに相談してください。</li>
              <li><strong>記録を残す</strong>。メッセージ、振込明細、相手のプロフィール、相談所からの紹介記録を保存します。連絡先を消したり、やり取りを削除したりしないでください。</li>
              <li><strong>振り込んだ場合は、警察と振込先の金融機関にすぐ連絡する</strong>。口座からお金が引き出されると、救済法による支払は受けられません。</li>
              <li><strong>相談所と連盟に伝える</strong>。相手の活動停止や登録抹消など、規約に基づく対応を求めます。</li>
            </ol>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>窓口</th><th className={th}>連絡先</th><th className={th}>相談できること</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>警察相談専用電話</td><td className={`${td} whitespace-nowrap`}>#9110</td><td className={td}>犯罪に当たるかわからない段階での相談。受付は平日8時30分〜17時15分（都道府県警察本部により異なる）</td></tr>
                  <tr className={tr}><td className={td}>警察署・緊急時</td><td className={`${td} whitespace-nowrap`}>最寄りの警察署・110番</td><td className={td}>だまし取られたときの届け出、身の危険があるとき</td></tr>
                  <tr className={tr}><td className={td}>振込先の金融機関</td><td className={td}>各金融機関</td><td className={td}>口座の取引停止、被害回復分配金の手続</td></tr>
                  <tr className={tr}><td className={td}>消費者ホットライン</td><td className={`${td} whitespace-nowrap`}>188</td><td className={td}>投資の勧誘や、相談所との契約・解約のトラブル。身近な消費生活センター等を案内</td></tr>
                  <tr className={tr}><td className={td}>法テラス 犯罪被害者支援ダイヤル</td><td className={`${td} whitespace-nowrap`}>0120-079714</td><td className={td}>犯罪被害に関する制度や相談窓口の案内</td></tr>
                </tbody>
              </table>
            </div>
            <p>金融庁によると、振り込め詐欺救済法の対象は、預金口座等への振込みが利用された詐欺等の被害で、SNS型投資・ロマンス詐欺も振込みによる場合は対象になります。口座に残っているお金が分配の原資となり、支払までには少なくとも半年以上かかるのが一般的とされています。この制度は振込みによる被害が対象ですので、現金を手渡した場合は警察や弁護士にご相談ください。</p>
            <p>断った後の連絡やつきまといが続く場合は、<Link href="/knowledge/stalker/" className="text-[#A08447] underline">婚活で知り合った相手からのストーカー被害</Link>をご覧ください。相談所そのものとの返金の問題は、<Link href="/knowledge/kaiyaku/" className="text-[#A08447] underline">結婚相談所の解約・返金</Link>で説明しています。</p>
            <p className={note}>出典：<a href={GOV_9110_URL} {...ext}>政府広報オンライン「警察に対する相談は警察相談専用電話『＃9110』番へ」</a>、<a href={FSA_URL} {...ext}>金融庁「振り込め詐欺等の被害にあわれた方へ」</a>、<a href={CAA_188_URL} {...ext}>消費者庁「消費者ホットライン」</a>、<a href={HOUTERASU_URL} {...ext}>法テラス「犯罪の被害にあわれた方へ」</a>（いずれも{CHECKED}確認）。手順の1・2・4は当サイトの整理です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚詐欺に関わる法律</h2>
          <div className={body}>
            <p>「結婚詐欺」という名前の罪はなく、人を欺いて財物を交付させた場合は刑法の詐欺罪が問題になります。民事では、契約の取消しや損害賠償の請求が考えられます。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>条文</th><th className={th}>内容（要約）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>刑法 第246条</td><td className={td}>人を欺いて財物を交付させた者は、10年以下の拘禁刑</td></tr>
                  <tr className={tr}><td className={td}>刑事訴訟法 第230条・第250条</td><td className={td}>被害者は告訴ができる。詐欺罪の公訴時効は7年（長期10年以上15年未満の拘禁刑に当たる罪）</td></tr>
                  <tr className={tr}><td className={td}>民法 第96条</td><td className={td}>詐欺による意思表示は取り消すことができる</td></tr>
                  <tr className={tr}><td className={td}>民法 第709条・第710条</td><td className={td}>故意または過失によって他人の権利や利益を侵害した者は、財産以外の損害も含めて賠償する責任を負う</td></tr>
                  <tr className={tr}><td className={td}>民法 第724条</td><td className={td}>不法行為の損害賠償請求権は、損害と加害者を知った時から3年、不法行為の時から20年で時効により消滅する</td></tr>
                </tbody>
              </table>
            </div>
            <p>交際が終わった、結婚に至らなかったという事実だけで、詐欺になるわけではありません。お金を受け取った時点で相手を欺いていたかどうかが問題になります。個別の事案が該当するかは当サイトでは判断できませんので、警察や弁護士にご相談ください。</p>
            <p className={note}>出典：e-Gov法令検索<a href={KEIHO_URL} {...ext}>「刑法」</a>（2026年5月21日施行時点）、<a href={KEISOHO_URL} {...ext}>「刑事訴訟法」</a>（2026年10月20日施行時点）、<a href={MINPO_URL} {...ext}>「民法」</a>（2026年6月24日施行時点）。いずれも{CHECKED}確認。条文は当サイトの要約です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li>結婚相談所で知り合った相手による詐欺の件数・被害額。警察庁の公表統計に区分がありません。</li>
              <li>国民生活センターに寄せられた、結婚相手紹介サービスの最新の年度別相談件数。同センターの「各種相談の件数や傾向」に項目がなく、公開ページでは確認できませんでした。</li>
              <li>結婚相談所の事業者が、会員の詐欺について責任を負うと判断した裁判例。裁判所のウェブサイトの掲載分を網羅的に調べたものではありません。</li>
              <li>IBJの連盟共通の会員規約のうち、金銭の貸し借りに関する条項の原文。加盟相談所のコラムに引用はありますが、IBJの公開ページでは確認できませんでした。</li>
              <li>岡山県・岐阜県・新潟県の結婚支援センターとエン婚活エージェントの規約。当サイトの環境から取得できませんでした。</li>
            </ul>
            <p className={note}>出典：<a href={NPA_MODE_INDEX} {...ext}>警察庁「令和７年の犯罪」</a>、<a href={KOKUSEN_TOPICS_URL} {...ext}>国民生活センター「各種相談の件数や傾向」</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/stalker/" className={pill}>婚活とストーカー被害</Link>
            <Link href="/knowledge/kojinjouhou/" className={pill}>結婚相談所の個人情報の扱い</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟の違い</Link>
            <Link href="/knowledge/kaiyaku/" className={pill}>結婚相談所の解約・返金</Link>
            <Link href="/knowledge/kekkonsoudanjo-toha/" className={pill}>結婚相談所とは</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, checkedRange, oneYearTotal, yen } from "@/data/fees";

// 結婚相談所の定義、ほかの婚活サービスとの違い、契約で守られることを、法令・官公庁資料・認証機関の公式ページで
// 2026-12-16 に当サイトが直接取得して確認したもの（推測で埋めていない）。
//
// ■ 法令（e-Gov 法令API v2 law_data、asof=2026-12-16）
// ・特定商取引に関する法律（351AC0000000057）第41条（定義）・第42条（書面）・第44条（禁止行為）・第45条（書類の閲覧）・
//   第48条（クーリング・オフ）・第49条（中途解約）・第50条1項3号（国又は地方公共団体は適用除外）
// ・同施行令（351CO0000000295）第24条2項（5万円）・別表第四 七の項「結婚を希望する者への異性の紹介」
//   （期間 二月／第三欄 二万円又は契約残額の百分の二十のいずれか低い額／第四欄 三万円）
// ・インターネット異性紹介事業を利用して児童を誘引する行為の規制等に関する法律（415AC0000000083）第2条2号・第7条・第11条
// ■ 官公庁の資料
// ・消費者庁 特定商取引法ガイド https://www.no-trouble.caa.go.jp/what/continuousservices/ （※2 契約金の総額・※3 インターネット等を含む）
// ・特商法の通達（令和4年6月22日）https://www.no-trouble.caa.go.jp/pdf/20220622la02_00.pdf 政令別表第4の7の項の解説
// ・警察庁 解釈基準（令和8年4月27日 丙人少発第15号）https://www.npa.go.jp/policy_area/no_cp/uploads/R8_deaikeikaishaku.pdf 第2の2
// ・日本標準産業分類（令和5年7月改定）細分類7992 https://www.e-stat.go.jp/classifications/terms/10/04/7992
// ・国民生活センター「国民生活」2024年6月号 p.9 https://www.kokusen.go.jp/wko/pdf/wko-202406_03.pdf
// ・国民生活センター 2017-10-19公表 https://www.kokusen.go.jp/news/data/n-20171019_1.html （親が関与する相談の件数）
// ・消費者庁公表「マッチングアプリの動向整理」（2021-12-23、三菱UFJリサーチ&コンサルティング）スライド3
//   https://www.caa.go.jp/policies/policy/consumer_policy/caution/internet/assets/caution_internet_220121_0001.pdf
// ・消費者委員会 資料4（2011-10-18）https://www.cao.go.jp/consumer/iinkai/2011/071/doc/071_111018_shiryou4.pdf （平成20年7月ガイドラインの9項目）
// ・こども家庭庁 検討会資料（2024-08-08）：JMIC 提出資料 p.2・8・9、同日資料 p.3（結婚支援センター37道府県・令和5年度末）
// ・東京都「最近の出会いの場（婚活サービス）事情」https://www.futari-story.metro.tokyo.lg.jp/matching/
// ■ 認証機関・事業者
// ・IMS https://www.ims-npo.org/about.html ・/store/outline.html（申請要件(4)(6)）・/net/standard.html
// ・JLCA https://www.counselors.jp/cms/ ・/cms/list/（店舗型の取得事業所一覧。「○年○月認証」の表示を数えて636件＝当サイト集計。重複の精査はしていない）
// ・オーネット https://onet.co.jp/ （自社を「結婚相談所」「結婚情報サービス」の両方で表記）
// ■ 統計：第17回出生動向基本調査 図表5-3（statInfId なし・IPSS の CSV、cp932）
//   https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure5-3.csv
//   列：調査回・知り合ったきっかけ・度数・割合。取得行：第15回(2015)・第16回(2021)・第17回(2025)。割合列をそのまま使用。
//   度数の合計：第15回894（当サイトで合算）・第16回718・第17回570（後の2つは概要PDFの客体数と一致）
// ■ 料金：data/fees.ts の FEES から停止中のスマリッジを除いて計算（2026-12-16時点：23社、3項目公表21社、
//   1年総額 177,400円〜807,400円・中央値422,400円、入会時の費用＋月会費12か月の最小 102,960円）。値は画面表示時も FEES から算出。

const CHECKED = "2026年12月16日";
const LAW_URL = "https://laws.e-gov.go.jp/law/351AC0000000057";
const ORDER_URL = "https://laws.e-gov.go.jp/law/351CO0000000295";
const DEAI_LAW_URL = "https://laws.e-gov.go.jp/law/415AC0000000083";
const CAA_GUIDE_URL = "https://www.no-trouble.caa.go.jp/what/continuousservices/";
const CAA_TSUTATSU_URL = "https://www.no-trouble.caa.go.jp/pdf/20220622la02_00.pdf";
const CAA_APP_URL =
  "https://www.caa.go.jp/policies/policy/consumer_policy/caution/internet/assets/caution_internet_220121_0001.pdf";
const NPA_URL = "https://www.npa.go.jp/policy_area/no_cp/uploads/R8_deaikeikaishaku.pdf";
const JSIC_URL = "https://www.e-stat.go.jp/classifications/terms/10/04/7992";
const KOKUSEN_WKO_URL = "https://www.kokusen.go.jp/wko/pdf/wko-202406_03.pdf";
const KOKUSEN_2017_URL = "https://www.kokusen.go.jp/news/data/n-20171019_1.html";
const CAO_URL = "https://www.cao.go.jp/consumer/iinkai/2011/071/doc/071_111018_shiryou4.pdf";
const CFA_BASE =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/922e7b84-c3e8-47d2-b85e-a421f327d21d/";
const CFA_JMIC_URL = `${CFA_BASE}220d1401/20240808_councils_lifedesign-wg_922e7b84_12.pdf`;
const CFA_CENTER_URL = `${CFA_BASE}5f405ff7/20240808_councils_lifedesign-wg_922e7b84_06.pdf`;
const TOKYO_URL = "https://www.futari-story.metro.tokyo.lg.jp/matching/";
const IMS_URL = "https://www.ims-npo.org/about.html";
const IMS_STORE_URL = "https://www.ims-npo.org/store/outline.html";
const IMS_NET_URL = "https://www.ims-npo.org/net/standard.html";
const JLCA_URL = "https://www.counselors.jp/cms/";
const JLCA_LIST_URL = "https://www.counselors.jp/cms/list/";
const ONET_URL = "https://onet.co.jp/";
const IPSS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const IPSS_CSV_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure5-3.csv";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 料金（サービス停止中のスマリッジを除く）
const feeRows = FEES.filter((f) => f.slug !== "smartread");
const totals = feeRows
  .map((f) => oneYearTotal(f.slug))
  .filter((t): t is number => t !== null)
  .sort((a, b) => a - b);
const mid = Math.floor(totals.length / 2);
const totalMedian = totals.length % 2 ? totals[mid] : Math.round((totals[mid - 1] + totals[mid]) / 2);
const beforeSuccess = feeRows
  .filter((f) => f.initial !== null && f.monthly !== null)
  .map((f) => f.initial! + f.monthly! * 12);
const feeRange = checkedRange(feeRows.map((f) => f.slug));

type ServiceRow = { name: string; how: string; single: string; fee: string; law: string };

const serviceRows: ServiceRow[] = [
  {
    name: "結婚相談所",
    how: "カウンセラーの紹介や検索システムで相手を探し、お見合いの日程調整や交際中の助言を受ける",
    single: "独身証明書や年収証明などを求める事業者が多い",
    fee: "入会時の費用・月会費・成婚料など",
    law: "2か月超・5万円超の契約は特定商取引法の特定継続的役務提供",
  },
  {
    name: "結婚情報サービス",
    how: "結婚相談所と区別する法令上の定義は確認できず。紹介の方法と担当者の関わり方は各社で確認が必要",
    single: "店舗型のIMS認証では、結婚相談所と同じく全入会者の独身証明書が申請要件",
    fee: "各社で異なる",
    law: "結婚相手を紹介する契約であれば、結婚相談所と同じ基準で判断",
  },
  {
    name: "マッチングアプリ・婚活サイト",
    how: "会員自身がプロフィールを検索し、双方の合意でメッセージを交換して、会う約束も自分で行う",
    single: "IMSの認証基準は独身の誓約。疑義や苦情がある場合に独身証明書を求める",
    fee: "月額の定額制が基本",
    law: "要件に該当すれば出会い系サイト規制法の届出と、18歳未満でないことの確認が必要",
  },
  {
    name: "婚活パーティー・街コン",
    how: "会場で1対1の会話や体験イベントに参加し、気になる相手を運営者に伝える",
    single: "受付で本人確認を行うこともある（独身の確認方法は催しごとに異なる）",
    fee: "催しごとの参加費",
    law: "1回ごとの参加は、特定継続的役務提供の「2か月超」にあたらないのが通常（当サイトの整理）",
  },
  {
    name: "自治体の結婚支援センター",
    how: "会員制のマッチングシステム、婚活イベント、お見合いの設定・立ち会い、セミナーなど",
    single: "センターごとに異なる（本ページでは未確認）",
    fee: "当サイトが12月13日に確認した登録料は0円〜16,000円",
    law: "国・地方公共団体が行う役務提供は特定継続的役務提供の規定の適用除外",
  },
];

// 第17回出生動向基本調査 図表5-3（過去5年間に結婚した初婚どうしの夫婦）
const meetRows = [
  { item: "職場や仕事で", y15: "28.2%", y21: "25.6%", y25: "20.9%" },
  { item: "友人・兄弟姉妹を通じて", y15: "30.8%", y21: "24.9%", y25: "20.2%" },
  { item: "ネット（インターネット）で", y15: "選択肢なし", y21: "11.0%", y25: "20.2%" },
  { item: "学校で", y15: "11.7%", y21: "13.8%", y25: "14.0%" },
  { item: "結婚相談所で（オンラインを含む）", y15: "2.5%", y21: "6.7%", y25: "7.7%" },
  { item: "見合いで（親せき・上役などの紹介も含む）", y15: "3.9%", y21: "2.2%", y25: "1.1%" },
];

const ruleRows = [
  { scene: "契約の前と後", rule: "事業者は、契約前に概要書面、契約後は遅滞なく契約書面を交付する義務がある", basis: "法第42条" },
  {
    scene: "契約書面を受け取った日から8日以内",
    rule: "書面または電磁的記録（電子メールなど）でクーリング・オフができる。損害賠償・違約金の請求はできず、提供済みのサービスの対価も支払う必要がない",
    basis: "法第48条",
  },
  { scene: "その後・サービス開始前の中途解約", rule: "事業者が請求できる額の上限は3万円", basis: "法第49条、施行令別表第四" },
  {
    scene: "その後・サービス開始後の中途解約",
    rule: "提供済みのサービスの対価に、「2万円」か「契約残額の20%」の低いほうを加えた額が上限",
    basis: "法第49条、施行令別表第四",
  },
  { scene: "勧誘・解約の申し出のとき", rule: "料金や解約条件などについて事実と違うことを告げる行為や、威迫して困惑させる行為は禁止", basis: "法第44条" },
  { scene: "5万円を超える前払いがあるとき", rule: "事業者の業務・財産の状況を記載した書類の閲覧を求めることができる", basis: "法第45条、施行令第27条" },
];

const TITLE = "結婚相談所とは｜結婚情報サービス・マッチングアプリとの違いと、クーリング・オフなど契約で守られること";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "結婚相談所とは、結婚を希望する方に相手を紹介し、お見合いから成婚までを支援する事業者です。結婚情報サービスとの違い、マッチングアプリ・婚活パーティー・自治体の支援との比較、2か月超・5万円超の契約に適用される解約ルールを法令と公的資料で整理しました。",
  alternates: { canonical: "/knowledge/kekkonsoudanjo-toha/" },
};

const faqs = [
  {
    q: "結婚相談所とは、簡単にいうと何をする事業者ですか？",
    a: "結婚を希望する方に相手を紹介し、お見合いの設定から交際、成婚までを支援する事業者です。国民生活センターの「国民生活」2024年6月号では、お見合い相手の紹介から成婚に至るまでのサポートを「仲人」と呼ばれる仲介人が行うものと説明されています。",
  },
  {
    q: "結婚情報サービスと結婚相談所の違いは何ですか？",
    a: "両者を区別する法令上の定義は、当サイトでは確認できませんでした。特定商取引法施行令では、どちらの名称でも「結婚を希望する者への異性の紹介」にあたるかどうかで判断されます。名称ではなく、担当者の紹介があるか、自分で検索するか、お見合いの調整や交際中の相談に対応しているかを確認することをおすすめします。",
  },
  {
    q: "結婚相談所とマッチングアプリの大きな違いは何ですか？",
    a: "相手探しと約束を誰が行うかです。消費者庁が公表している資料では、結婚相談所は担当のアドバイザーが相手の紹介やお見合いの設定、交際の助言を行うことが多いのに対し、マッチングアプリは会員自身が相手を探し、デートの約束も行うと整理されています。",
  },
  {
    q: "オンライン型の結婚相談所でもクーリング・オフはできますか？",
    a: "結婚相手の紹介を2か月を超えて受け、支払総額が5万円を超える契約であれば対象になります。消費者庁の特定商取引法ガイドは、インターネットなどを用いて役務が行われる場合も広く含まれるとしています。期間は、契約書面を受け取った日を含めて8日以内です。",
  },
  {
    q: "結婚相談所の開業に免許は必要ですか？",
    a: "認証機関の日本ライフデザインカウンセラー協会（JLCA）は、結婚相談業を「開業に際しての規制が全くない」業種と説明しています。ただし、会員情報をインターネットで公開して会員どうしが相互に連絡できるようにするなど、出会い系サイト規制法の要件に該当するサービスでは、公安委員会への届出が必要です。",
  },
  {
    q: "マル適マークがあれば結婚できる可能性が高いのですか？",
    a: "マル適マークは、契約・解約の手続き、本人確認、個人情報の管理などを審査する制度で、成婚のしやすさを示すものではありません。マークがないことだけで、法令に違反しているとも判断できません。",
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
  description:
    "結婚相談所の定義、結婚情報サービス・マッチングアプリ・婚活パーティー・自治体の結婚支援センターとの違い、特定商取引法による契約上の保護、認証制度を法令と公的資料で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kekkonsoudanjo-toha/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚相談所とは", item: "https://mu-su-bi-ba.com/knowledge/kekkonsoudanjo-toha/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";

export default function KnowledgeKekkonsoudanjoToha() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚相談所とは" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所とは｜結婚情報サービス・マッチングアプリとの違いと、契約で守られること
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（法令・官公庁の資料・認証機関の公式ページを同日に確認。料金の集計は当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結婚相談所は、相手の紹介から成婚までを担当者が支援する事業者です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>結婚情報サービスとの違い</strong>：両者を区別する法令上の定義は確認できませんでした。どちらも「結婚を希望する者への異性の紹介」にあたれば、<strong>同じ法律のルール</strong>が適用されます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>マッチングアプリとの違い</strong>：アプリは会員自身が相手を探して約束も行います。結婚相談所は<strong>担当者が紹介・お見合いの設定・交際の助言</strong>を行うことが多く、その分、料金は高くなる傾向があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>契約で守られること</strong>：期間が2か月を超え、金額が5万円を超える契約は、契約書面の受領日から<strong>8日以内のクーリング・オフ</strong>と、その後の<strong>中途解約</strong>が法律で認められています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>利用の広がり</strong>：2025年の調査では、過去5年間に結婚した初婚どうしの夫婦の<strong>7.7%</strong>が結婚相談所で知り合っています（2015年は2.5%）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所とは何をする事業者か</h2>
          <div className={body}>
            <p>
              国の統計で使う日本標準産業分類では、結婚相談所は「結婚相談業、結婚式場紹介業」の事例に挙げられています。この分類は、主として結婚相手の紹介や婚礼のための相談などを行う事業所と、婚礼のための施設の紹介・あっせんを行う事業所を指します。
            </p>
            <p>
              国民生活センターの「国民生活」2024年6月号は、結婚相談所について、お見合い相手の紹介から成婚に至るまでのサポートを「仲人」と呼ばれる仲介人が行うものと説明しています。特定商取引法では「結婚相手紹介サービス」と呼ばれ、施行令は対象となる役務を<strong>「結婚を希望する者への異性の紹介」</strong>と定めています。
            </p>
            <p>
              実際の活動では、入会後に希望条件を担当者に伝え、担当者の紹介や検索システムで相手を探して、お見合い・交際へと進みます。各段階の内容と期間は<Link href="/knowledge/flow/" className={linkCls}>入会から成婚までの流れ</Link>、相談所どうしが会員情報を共有する仕組みは<Link href="/knowledge/renmei/" className={linkCls}>結婚相談所の連盟</Link>で説明しています。
            </p>
            <p className={src}>
              出典：<a href={JSIC_URL} {...ext}>日本標準産業分類（令和5年7月改定）細分類7992</a>、<a href={KOKUSEN_WKO_URL} {...ext}>国民生活センター「国民生活」2024年6月号</a>、<a href={ORDER_URL} {...ext}>特定商取引に関する法律施行令 別表第四</a>、<a href={TOKYO_URL} {...ext}>東京都「最近の出会いの場（婚活サービス）事情」</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚情報サービスと結婚相談所の違い</h2>
          <div className={body}>
            <p>
              「結婚情報サービス」と「結婚相談所」は、名称だけで明確に分けることはできません。特定商取引法の通達は、対象を「男女を問わず結婚を希望する者に対して異性の紹介を行うもの」としており、事業者の名称による区別を設けていません。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>認証制度での扱い</strong>：結婚相手紹介サービス業認証機構（IMS）は、「結婚相談所」と「結婚情報サービス」を、いずれも店舗で契約手続きを行う「店舗型」として同じ制度の対象にしています。</li>
              <li><strong>業界団体の名称</strong>：1990年に「結婚情報サービス協議会」として設立された団体は、その後の改組を経て「日本結婚相手紹介サービス協議会（JMIC）」となっています。</li>
              <li><strong>事業者の表記</strong>：オーネットの公式サイトには、自社を「結婚相談所」とする記載と、「結婚情報サービスをご提供」とする記載の両方があります。</li>
            </ul>
            <p>
              そのため、比較の際は名称ではなく、相手を紹介する方法と担当者が関わる範囲を確認することが大切です。仲人型・データマッチング型などの違いは<Link href="/knowledge/how-to-choose/" className={linkCls}>結婚相談所の選び方</Link>で整理しています。
            </p>
            <p className={src}>
              出典：<a href={CAA_TSUTATSU_URL} {...ext}>消費者庁ほか「特定商取引に関する法律等の施行について」（令和4年6月22日）</a>、<a href={IMS_URL} {...ext}>IMS「認証制度の概要」</a>、<a href={CFA_JMIC_URL} {...ext}>JMIC「結婚相談事業の現状と婚活支援の一層の活性化に向けた取組みについて」（こども家庭庁の検討会、2024年8月）</a>、<a href={ONET_URL} {...ext}>オーネット公式サイト</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>マッチングアプリ・婚活パーティー・自治体の支援との比較</h2>
          <div className={body}>
            <p>{serviceRows.length}種類の婚活サービスを、相手の探し方・独身の確認・費用・関係する法律で比較しました。いずれも一般的な整理で、実際の内容は事業者によって異なります。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>サービス</th>
                    <th className={th}>相手の探し方</th>
                    <th className={th}>独身の確認</th>
                    <th className={th}>費用の形</th>
                    <th className={th}>関係する法律</th>
                  </tr>
                </thead>
                <tbody>
                  {serviceRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.name}</td>
                      <td className={cell}>{r.how}</td>
                      <td className={cell}>{r.single}</td>
                      <td className={cell}>{r.fee}</td>
                      <td className={cell}>{r.law}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              <strong>独身の確認方法</strong>は、認証基準にも違いがあります。IMSの店舗型の認証は、すべての入会者に独身証明書の提出を義務付けていることを申請の要件としています。一方、アプリなどのインターネット型では、独身であることの誓約を登録時に求め、疑義や苦情がある場合に独身証明書の提出を求める基準です。
            </p>
            <p>
              <strong>婚活パーティー</strong>は参加費を1回ごとに支払う形で、独身の確認は自己申告が中心です。参加費の相場と本人確認の方法は、<Link href="/review/ibj-matching/" className={linkCls}>IBJ Matching（旧PARTY☆PARTY）の口コミ・料金</Link>で具体的に整理しています。
            </p>
            <p>
              <strong>出会い系サイト規制法</strong>の「インターネット異性紹介事業」にあたるかどうかも、サービスの名称では決まりません。警察庁の解釈基準は、「結婚相談サイト」であっても、会員の情報を公衆が閲覧でき、会員どうしが相互に連絡できるなどの要件をすべて満たせば該当するとしています。該当する事業者には、公安委員会への届出（第7条）と、利用者が18歳未満でないことの確認（第11条）が義務付けられています。
            </p>
            <p>
              <strong>自治体の結婚支援センター</strong>は、令和5年度末時点で37道府県が設置・運営しています。登録料と運営状況は<Link href="/knowledge/ai-konkatsu-jichitai/" className={linkCls}>自治体のAI婚活</Link>に掲載しています。県の委託先や関係団体が運営するセンターに、特定商取引法の適用除外がどこまで及ぶかは確認できませんでした。
            </p>
            <p className={src}>
              出典：<a href={TOKYO_URL} {...ext}>東京都「最近の出会いの場（婚活サービス）事情」</a>、<a href={CAA_APP_URL} {...ext}>「マッチングアプリの動向整理」（消費者庁公表、2021年12月）</a>、<a href={IMS_STORE_URL} {...ext}>IMS 店舗型 応募要項</a>、<a href={IMS_NET_URL} {...ext}>IMS インターネット型 認証基準</a>、<a href={DEAI_LAW_URL} {...ext}>出会い系サイト規制法 第2条・第7条・第11条</a>、<a href={NPA_URL} {...ext}>警察庁 解釈基準（令和8年4月27日）</a>、<a href={CFA_CENTER_URL} {...ext}>こども家庭庁 検討会資料（2024年8月）</a>、<a href={LAW_URL} {...ext}>特定商取引法 第50条</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所で知り合った夫婦は7.7%【2025年調査】</h2>
          <div className={body}>
            <p>
              国立社会保障・人口問題研究所の第17回出生動向基本調査（2025年）によると、過去5年間に結婚した初婚どうしの夫婦のうち、結婚相談所で知り合った割合は7.7%です。「ネットで」の20.2%より低いものの、2015年の2.5%、2021年の6.7%から上昇しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>知り合ったきっかけ（主な項目）</th>
                    <th className={th}>2015年</th>
                    <th className={th}>2021年</th>
                    <th className={th}>2025年</th>
                  </tr>
                </thead>
                <tbody>
                  {meetRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]">
                      <td className={td}>{r.item}</td>
                      <td className={td}>{r.y15}</td>
                      <td className={td}>{r.y21}</td>
                      <td className={td}>{r.y25}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              この割合は結婚した夫婦の構成比で、サービスごとの結婚しやすさを示すものではありません。「結婚相談所で」には、自由記述に街コンなどと書いた回答も含まれます。知り合った年齢は<Link href="/knowledge/deai-nenrei/" className={linkCls}>結婚相手と出会う年齢</Link>、見合い結婚全体の推移は<Link href="/knowledge/miai-renai/" className={linkCls}>お見合い結婚と恋愛結婚の割合</Link>をご覧ください。
            </p>
            <p className={src}>
              出典：国立社会保障・人口問題研究所<a href={IPSS_URL} {...ext}>「第17回出生動向基本調査」</a>図表5-3（<a href={IPSS_CSV_URL} {...ext}>CSV</a>。集計対象は2015年894組・2021年718組・2025年570組。2015年の組数は当サイトによる合算）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所の契約で守られること（特定商取引法）</h2>
          <div className={body}>
            <p>
              結婚相手の紹介を<strong>2か月を超えて</strong>受け、入会金や月会費などの総額が<strong>5万円を超える</strong>契約は、特定商取引法の「特定継続的役務提供」にあたります。店舗での契約も、インターネットを用いたサービスも対象です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>場面</th>
                    <th className={th}>法律で定められていること</th>
                    <th className={th}>根拠</th>
                  </tr>
                </thead>
                <tbody>
                  {ruleRows.map((r) => (
                    <tr key={r.scene} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.scene}</td>
                      <td className={cell}>{r.rule}</td>
                      <td className={td}>{r.basis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              契約残額は、契約の総額から提供済みのサービスの対価を差し引いた額です。契約残額が10万円以上であれば20%が2万円以上になるため、加算される額の上限は2万円です（当サイトによる計算）。支払いが遅れた場合は、別に法定利率の遅延損害金が加わることがあります。各社の返金条件は<Link href="/knowledge/kaiyaku/" className={linkCls}>結婚相談所の解約・返金</Link>で比較しています。
            </p>
            <p>
              当サイトが料金を掲載し、集計時点でサービスを停止していなかった{feeRows.length}社では、入会時の費用と月会費12か月分の合計は最も低い会社でも{yen(Math.min(...beforeSuccess))}でした。1年間の契約であれば、いずれも5万円を超える計算です。契約期間が短いプランでは要件にあたらない場合もあるため、契約期間と総額を書面で確認してください。
            </p>
            <p className={src}>
              出典：<a href={LAW_URL} {...ext}>特定商取引に関する法律</a>、<a href={ORDER_URL} {...ext}>同施行令</a>、<a href={CAA_GUIDE_URL} {...ext}>消費者庁「特定商取引法ガイド」特定継続的役務提供</a>（{CHECKED}確認）。本ページは制度の一般的な説明です。個別の契約については、消費者ホットライン188または最寄りの消費生活センターにご相談ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所の費用の目安</h2>
          <div className={body}>
            <p>
              上記の{feeRows.length}社のうち、入会時の費用・月会費・成婚料をすべて確認できた{totals.length}社について、1年で成婚退会した場合の総額を計算すると、<strong>{yen(totals[0])}〜{yen(totals[totals.length - 1])}（中央値{yen(totalMedian)}）</strong>です。各社の下限の金額を使い、お見合い料などは含めていません。内訳は<Link href="/knowledge/cost/" className={linkCls}>結婚相談所の料金</Link>をご覧ください。
            </p>
            <p className={src}>出典：各社公式サイトの料金（{feeRange}に当サイトが確認、税込）。集計は当サイトによるもの。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>入会前に確認したい4つの点</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>支援の範囲</strong>：担当者からの紹介の有無、紹介人数、お見合いの調整、交際中の相談への対応を確認します。</li>
              <li><strong>契約期間と総額</strong>：概要書面で、入会時の費用・月会費・お見合い料・成婚料と、成婚料が発生する条件を確認します。</li>
              <li><strong>解約時の精算</strong>：提供済みのサービスの対価をどのように計算するかを確認します。国民生活センターは2017年に、解約料が高額であるなど、解約時の返金トラブルが多いと注意を呼びかけています。</li>
              <li><strong>証明書と第三者の認証</strong>：独身証明書などの提出を全会員に求めているか、マル適マークなどの認証があるかを確認します。</li>
            </ul>
            <p>
              マル適マークは、平成20年7月に公表された「結婚相手紹介サービス業認証制度に関するガイドライン」をもとに、民間の第三者機関が事業者を審査する制度です。ガイドラインは、情報提供、契約・解約、本人確認と独身証明、相談窓口、個人情報の保護など9項目を示しています。認証機関にはIMSと日本ライフデザインカウンセラー協会（JLCA）があり、JLCAの店舗型の一覧には{CHECKED}時点で636件が掲載されていました（認証年月の表示を当サイトが数えた値）。
            </p>
            <p>
              ご家族が契約に関わる場合も注意が必要です。国民生活センターによると、結婚相手紹介サービスの相談のうち親が関与するものは2016年度に549件あり、46.4%は家庭への訪問や電話勧誘がきっかけでした。
            </p>
            <p className={src}>
              出典：<a href={KOKUSEN_2017_URL} {...ext}>国民生活センター（2017年10月19日公表）</a>、<a href={CAO_URL} {...ext}>消費者委員会 資料4（2011年10月18日）</a>、<a href={JLCA_URL} {...ext}>JLCA「マル適マーク認証制度」</a>、<a href={JLCA_LIST_URL} {...ext}>JLCA「店舗型 取得事業所」</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>確認できなかったこと</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li>「結婚相談所」と「結婚情報サービス」を区別する法令・官公庁資料上の定義</li>
              <li>結婚相手紹介サービス全体の、直近年度の消費生活相談の件数（2017年公表の「親が関与する相談」のみ確認）</li>
              <li>自治体の委託先や関係団体が運営する結婚支援センターへの、特定商取引法の適用除外の範囲</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/kinshi-jikou/" className={pill}>結婚相談所の禁止事項</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟</Link>
            <Link href="/knowledge/kaiyaku/" className={pill}>解約・返金のルール</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>入会できる年齢</Link>
            <Link href="/knowledge/kojinjouhou/" className={pill}>個人情報の扱い</Link>
            <Link href="/knowledge/ibj-profile/" className={pill}>IBJのプロフィール</Link>
            <Link href="/knowledge/shinken-kousai/" className={pill}>真剣交際とは</Link>
            <Link href="/knowledge/propose/" className={pill}>結婚相談所のプロポーズ</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// お見合いのキャンセル料について、当サイトのレビュー対象24社（data/fees.ts の FEES）の公式文書（利用規約・料金ページ・よくある質問・特定商取引法に基づく表示）を
// 2026-12-12 に当サイトが直接取得して確認したもの（推測で埋めていない）。金額は公式の原文どおり（税込と明記がない社はその旨を表記しない）。
// ・IBJ（日本結婚相談所連盟）https://www.ibjapan.com/success/manners 〈お見合いのキャンセル料〉〈交際のキャンセル料〉、https://www.ibjapan.com/success/omiai 〈お見合いの費用〉
// ・金額を確認できた6社：
//   リングベル https://ringbell-marriage.com/terms 第18条（違約金等）・第5条2項・第7条④⑤、https://ringbell-marriage.com/faq 〈成立したお見合いのキャンセルは、ペナルティは発生しますか？〉、/price 〈お見合い料は？〉
//   東京フォリパートナー https://folli.jp/faq/ 〈気を付けるべき規定などありますか？〉〈会員期間中に解約はできますか？〉、https://folli.jp/price/ お見合い料0円
//   P!っと縁結び https://pi-enmusubi.pipjapan.co.jp/faq 〈お見合い成立しましたが、当日都合が悪くなった場合、キャンセル出来ますか?〉〈違約金はどんな時に発生しますか?〉、/plan/ お見合い料
//   naco-do https://naco-do.com/tos 第13条（利用料金及びキャンセル料）・第9条4項（2026年10月22日改定。JavaScript描画のため headless で取得）
//   エン婚活エージェント https://en-konkatsu.com/rule/ 第9条（ファーストコンタクトのキャンセル）（2026年7月1日改定）、/faq/ Q58
//   スマリッジ https://s-marriage.jp/userpolicy/ 第9条（お見合いのキャンセル）・利用料金④（2026年10月13日改定）。公式トップは 11/19 からの緊急メンテナンス（不正アクセス）表示のまま。
// ・記載を確認できなかった18社と確認したページは noneRows の url 列。お見合い料は各社の公式料金ページ・FAQ の記載（fees.ts PLAN_FEES の perOmiai と矛盾なし：Bridalチューリップ・ムスベル・マリッジプロ・リングベル・ウェルスマ）。
// ・法令：消費者契約法第9条（e-Gov法令検索 API v2・412AC0000000061_20260624_508AC0000000046）
// ・「6社」「3社」は rows・noneRows の件数（当サイトが数えた値）。行を変えたら本文の数も直す。

const CHECKED = "2026年12月12日";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const IBJ_OMIAI_URL = "https://www.ibjapan.com/success/omiai";
const SHOKEI_URL = "https://laws.e-gov.go.jp/law/412AC0000000061";

type Row = {
  name: string;
  /** 成立後〜前日のキャンセル */
  before: string;
  /** 当日キャンセル・遅刻 */
  sameDay: string;
  /** 当日扱いになる条件など */
  rule: string;
  /** お見合い料（1回ごとの料金） */
  fee: string;
  doc: string;
  url: string;
};

const rows: Row[] = [
  {
    name: "リングベル",
    before: "10,000円（税込）",
    sameDay: "20,000円（税込）",
    rule: "お見合い当日のキャンセル、15分以上の遅刻でお見合いが不可能と相手方が判断した場合が20,000円。前日17時以降の連絡（営業時間外を含む）は当日キャンセルとして扱う。再調整を依頼してもお相手が応じない場合はキャンセルとして扱う",
    fee: "なし（お見合いのたびに支払う費用はない）",
    doc: "利用規約 第18条（違約金等）、よくある質問",
    url: "https://ringbell-marriage.com/terms",
  },
  {
    name: "東京フォリパートナー",
    before: "1件につき1万円（税込）",
    sameDay: "1件につき2万円（税込）",
    rule: "お見合い当日のキャンセル、15分以上遅刻してお見合いが不可能と判断した場合が2万円",
    fee: "0円（全コース）",
    doc: "よくある質問〈気を付けるべき規定などありますか？〉",
    url: "https://folli.jp/faq/",
  },
  {
    name: "P!っと縁結び",
    before: "1万円",
    sameDay: "2万円",
    rule: "お見合い当日の日程変更、または15分以上の遅刻でお見合いが不可能と相手方が判断した場合が2万円。「IBJのルールに従い違約金が発生」と記載",
    fee: "ベーシックプランは無料、エントリープランは1回5,500円",
    doc: "よくある質問〈違約金はどんな時に発生しますか?〉",
    url: "https://pi-enmusubi.pipjapan.co.jp/faq",
  },
  {
    name: "naco-do（ナコード）",
    before: "成立後の会員都合のキャンセル 1件10,000円（日程確定後の変更も1回10,000円）",
    sameDay: "前日13時以降の会員都合の日程変更 1件20,000円に加え、お相手の交通費・飲食店等のキャンセル料などお見合い当日に実際にかかった費用の全て",
    rule: "naco-do内・JBA経由・SCRUM経由の場合。連絡の有無に関わらず、15分以上の遅刻・お相手を15分以上待たずに帰宅した場合は当日キャンセルとみなす。コネクトシップ経由は成立後550円・前日13時以降5,000円",
    fee: "公式で記載を確認できず",
    doc: "利用規約 第13条（2026年10月22日改定）",
    url: "https://naco-do.com/tos",
  },
  {
    name: "エン婚活エージェント",
    before: "金額の定めは確認できず（確定後は原則キャンセル不可。やむを得ない事情がある場合、当社が承認したときに限り可能）",
    sameDay: "当日キャンセル手数料 1件5,000円",
    rule: "お見合いにあたる「ファーストコンタクト」の規定。当日の遅刻・場所の間違い等でコンタクトが実現できなかった場合は理由を問わず当日キャンセル。前日の営業時間外のメール連絡なども当日キャンセルとみなす",
    fee: "かからない（よくある質問 Q58）",
    doc: "会員規約 第9条（2026年7月1日改定）",
    url: "https://en-konkatsu.com/rule/",
  },
  {
    name: "スマリッジ",
    before: "キャンセル手数料（加盟先連盟の定める額。コネクトシップの紹介相手は1件550円）",
    sameDay: "キャンセル手数料＋当日キャンセル手数料 1件5,000円",
    rule: "前日21時以降の連絡は当日キャンセルとみなす。IBJ onlineの初回のお見合い（トライアルデート）は、日程確定後のキャンセル・15分以上の遅刻で1件5,000円。サービスは2026年11月19日から停止していたが、12月28日に公式サイトで再開を告知（12月29日確認）",
    fee: "9回目以降のお見合い成立1件につきコンタクト成立料1,100円（税込）",
    doc: "利用規約 第9条（2026年10月13日改定）",
    url: "https://s-marriage.jp/userpolicy/",
  },
];

const noneRows: { name: string; fee: string; url: string; label: string }[] = [
  { name: "IBJメンバーズ", fee: "公式で記載を確認できず", url: "https://www.loungemembers.com/faq", label: "よくあるご質問・料金" },
  { name: "ツヴァイ", fee: "IBJ会員とのお見合い料は何度でも0円", url: "https://www.zwei.com/price/", label: "料金・よくあるご質問" },
  { name: "オーネット", fee: "公式で記載を確認できず", url: "https://onet.co.jp/service/qa/", label: "よくある質問・入会案内" },
  { name: "パートナーエージェント", fee: "一切かからない", url: "https://www.p-a.jp/visitor/questions/", label: "Q&A・コース・特定商取引法に基づく表記" },
  { name: "サンマリエ", fee: "0円", url: "https://www.sunmarie.co.jp/price/", label: "料金・よくある質問" },
  { name: "ムスベル", fee: "カジュアルコースは1回11,000円（税込）、レギュラー・エクセレントは無料", url: "https://www.musbell.co.jp/price/", label: "料金・よくあるご質問" },
  { name: "FIORE（フィオーレ）", fee: "お見合い成立時に3,300円（札幌・仙台・高松・大分店は0円）", url: "https://www.total-marriage.com/pricing/", label: "料金・よくあるご質問" },
  { name: "nikoブライダル", fee: "無料", url: "https://www.niko-bridal.jp/plan", label: "プラン・よくあるご質問" },
  { name: "ヒーローマリッジ", fee: "全プラン0円", url: "https://heromarriage.jp/newplan/", label: "料金・よくある質問・特定商取引法に基づく表記" },
  { name: "ウェルスマ", fee: "0円（3プラン）", url: "https://www.wealsma.com/plan-2/", label: "プラン・よくあるご質問・特定商取引法に基づく表示" },
  { name: "マリッジプロ", fee: "無料（パパママキッズ婚活は1回3,000円）", url: "https://prop-p.com/price/", label: "料金" },
  { name: "Code For Marriage", fee: "ライトU-30・スタンダードは無料、フルサポートは1回10,000円", url: "https://cf-m.jp/price", label: "料金・よくある質問・特定商取引法に基づく表記" },
  { name: "マーズカフェ", fee: "Aコースは1件2,200円、Bコース・乗り換え限定コースは0円", url: "https://marzcafe.com/price/", label: "料金・よくあるご質問・特定商取引について" },
  { name: "Bridalチューリップ", fee: "Aプラン・42歳以上プランは1件8,800円、Bプランは1件6,100円", url: "https://bridal-tulip.info/BasicPlan.htm", label: "基本プラン" },
  { name: "エクセレンス青山", fee: "コース・男女により無料〜8,800円（月4名まで無料のコースあり）", url: "https://www.excellence-aoyama.jp/price.html", label: "料金・よくあるご質問" },
  { name: "流山おおたかの森の相談所", fee: "0円", url: "https://n-otakanomori.com/price/", label: "料金・よくある質問" },
  { name: "ベルロード縁結びサポート", fee: "発生なし", url: "https://online.bell-road.com/sitsu/", label: "よくある質問集・特定商取引法の表示" },
  { name: "セブン結婚相談所", fee: "無料", url: "https://seven-007.net/price/", label: "料金・よくあるご質問" },
];

export const metadata: Metadata = {
  title: "お見合いのキャンセル料｜当日・前日のキャンセルと遅刻のペナルティを結婚相談所24社の規約で比較",
  description:
    "結婚相談所のお見合いキャンセル料を、当サイトのレビュー対象24社の利用規約・FAQで確認しました。金額を公開していたのは6社で、成立後は1万円、当日や15分以上の遅刻は2万円とする社が3社でした。IBJのルールと当日扱いになる条件も整理しています。",
  alternates: { canonical: "/knowledge/omiai-cancel/" },
};

const faqs = [
  {
    q: "結婚相談所のお見合いを当日キャンセルすると、いくらかかりますか？",
    a: "当サイトが2026年12月12日にレビュー対象24社の公式文書を確認したところ、当日キャンセルの金額を公開していたのは5社でした。リングベル・東京フォリパートナー・P!っと縁結びは2万円（リングベル・東京フォリパートナーは税込と明記）、エン婚活エージェントとスマリッジの当日キャンセル手数料は5,000円です。naco-doは前日13時以降の日程変更を20,000円とし、お相手の交通費など当日に実際にかかった費用も負担すると定めています。所属する連盟や経由するシステムによって金額が異なる場合があるため、契約前に各社の規約でご確認ください。",
  },
  {
    q: "前日までにキャンセルすれば無料ですか？",
    a: "当サイトが確認した範囲では、お見合いの成立後であれば前日までのキャンセルでも費用がかかるとする社がありました。リングベル・東京フォリパートナー・P!っと縁結び・naco-doは、成立後のキャンセルを1件1万円（naco-doは10,000円）と定めています。IBJも、成立後のお見合いは原則として取り消せず、キャンセルする場合は所定のキャンセル料がかかると案内しています。一方、エン婚活エージェントは、前日までのキャンセルについて金額の定めを確認できず、やむを得ない事情があり当社が承認した場合に限りキャンセルできるという規定です。",
  },
  {
    q: "遅刻もキャンセル扱いになりますか？",
    a: "IBJは、当日15分以上の遅刻でお見合いが不可能とお相手が判断した場合を「当日キャンセル」として扱うと案内しています。リングベル・東京フォリパートナー・P!っと縁結びも、15分以上の遅刻でお見合いができなかった場合を当日キャンセルと同じ2万円としています。naco-doは連絡の有無に関わらず15分以上の遅刻を当日キャンセルとみなし、エン婚活エージェントは時間の定めなく、遅刻などでお見合いが実現できなかった場合を当日キャンセルとみなすと定めています。遅れそうな場合は、所属先の定める方法ですぐに連絡することが大切です。",
  },
  {
    q: "体調不良や悪天候でもキャンセル料はかかりますか？",
    a: "リングベルは「理由のいかんに因らず」、エン婚活エージェントは「その理由にかかわらず」キャンセル料・手数料がかかると定めています。一方で、エン婚活エージェントとスマリッジは、悪天候や災害等で外出に危険を伴うおそれがあり中止となったお見合いについては、手数料が発生しないと定めています（エン婚活エージェントは当社が中止を決定した場合）。体調不良などの個別の事情がどう扱われるかは、当サイトでは公開文書から確認できませんでした。事情が生じた時点で担当者にご相談ください。",
  },
  {
    q: "お見合いのキャンセル料は高すぎて無効にならないのですか？",
    a: "消費者契約法第9条第1項第1号は、契約の解除に伴う損害賠償の予定や違約金の条項のうち、同種の契約の解除に伴い事業者に生ずべき「平均的な損害の額」を超える部分を無効と定めています。ただし、お見合い1件ごとのキャンセル料が同条の対象となる「契約の解除に伴う」違約金に当たるかどうかや、各社の金額が平均的な損害を超えるかどうかについて、当サイトでは判断できません。疑問がある場合は、まず相談所に算定の根拠を尋ね、必要に応じて消費生活センターなどにご相談ください。",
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
  headline: "お見合いのキャンセル料｜当日・前日のキャンセルと遅刻のペナルティを結婚相談所24社の規約で比較",
  description: "結婚相談所のお見合いを成立後・前日・当日にキャンセルした場合や遅刻した場合のキャンセル料を、IBJのルールと当サイトのレビュー対象24社の利用規約・よくある質問・料金ページで確認し、お見合い料とあわせて整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-cancel/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "お見合いのキャンセル料", item: "https://mu-su-bi-ba.com/knowledge/omiai-cancel/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeOmiaiCancel() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "お見合いのキャンセル料" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          お見合いのキャンセル料｜当日・前日のキャンセルと遅刻のペナルティを結婚相談所24社の規約で比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（金額・条件は同日に各社公式サイトの利用規約・よくある質問・料金ページ、IBJ公式サイト、e-Gov法令検索で確認。社数の集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />成立したお見合いのキャンセルには費用がかかるのが一般的で、金額を公開している社では成立後1万円・当日2万円が目安です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJは、成立後のお見合いは<strong>原則として取り消せず</strong>、キャンセルする場合は所定のキャンセル料がかかると案内しています。金額は公開ページには記載されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトのレビュー対象24社のうち、公開文書でキャンセル料の金額を確認できたのは<strong>6社</strong>でした。リングベル・東京フォリパートナー・P!っと縁結びの3社は、<strong>成立後のキャンセル1万円、当日キャンセル・15分以上の遅刻2万円</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>オンライン型のエン婚活エージェントとスマリッジの当日キャンセル手数料は<strong>5,000円</strong>です。naco-doは前日13時以降の日程変更を20,000円とし、お相手の交通費など当日に実際にかかった費用の負担も定めています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>「前日の営業時間後の連絡」や「15分以上の遅刻」も<strong>当日キャンセルとして扱われる</strong>ことがあります。残る18社は公開文書でキャンセル料の記載を確認できなかったため、無料相談の際に規約でご確認ください。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">IBJのお見合いのキャンセルのルール</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              日本結婚相談所連盟（IBJ）は、公式サイトの「お見合いと交際のルール＆マナー」で、成立後のお見合いは原則として取り消すことができず、成立後にキャンセルする場合は所定のキャンセル料を支払うと案内しています。行けなくなった場合は、すぐに所属相談所へIBJシステムの連絡ツールで連絡するよう求めています。
            </p>
            <p>
              同ページでは、次の2つのケースを「当日キャンセル」として扱うと記載されています。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>当日15分以上遅刻したことで、お見合いが不可能とお相手が判断した場合</li>
              <li>お見合いの前日、双方の相談所の営業時間が終わった後にキャンセルを申し出た場合</li>
            </ul>
            <p>
              また、交際を承諾した後に正当な理由なく一度も会わずに交際を中止することもルール違反とされ、やむを得ずキャンセルする場合は所定のキャンセル料がかかると案内されています。キャンセル料の具体的な金額は、IBJの公開ページでは確認できませんでした（{CHECKED}時点）。金額は加盟する各相談所の規約で定められているため、次の章で各社の記載を整理します。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_MANNERS_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いと交際のルール＆マナー」</a>〈お見合いのキャンセル料〉〈交際のキャンセル料〉、<a href={IBJ_OMIAI_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いの仕組みと流れ」</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">キャンセル料の金額を公開している6社の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトのレビュー対象24社の公式文書を確認し、キャンセル料の金額を確認できた6社の記載を、原文の金額・条件のまま整理しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>成立後〜前日のキャンセル</th><th className={th}>当日キャンセル・遅刻</th><th className={th}>当日扱いになる条件など</th><th className={th}>お見合い料</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.before}</td><td className={td}>{r.sameDay}</td><td className={td}>{r.rule}</td><td className={td}>{r.fee}</td><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              リングベル・東京フォリパートナー・P!っと縁結びの3社は、金額（成立後1万円・当日2万円）と「15分以上の遅刻」の条件がそろっています。P!っと縁結びは「IBJのルールに従い違約金が発生」と記載していますが、IBJの公開ページでは金額を確認できないため、IBJ加盟の相談所すべてが同じ金額かどうかは当サイトでは確認できていません。
            </p>
            <p>
              当日扱いになる締め切りは社によって異なり、リングベルは前日17時以降、naco-doは前日13時以降、スマリッジは前日21時以降の連絡を当日キャンセルとして扱います。また、リングベル・東京フォリパートナー・naco-doは、成立しているお見合いを残したまま退会や休会をする場合にも、1件ごとにキャンセル料がかかると定めています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各社公式文書（いずれも{CHECKED}確認）。naco-doの利用規約はJavaScriptで表示されるページのため、ブラウザで表示した内容を確認しました。社数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">キャンセル料の記載を確認できなかった18社とお見合い料</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              次の18社は、公式サイトの料金ページ・よくある質問・特定商取引法に基づく表示などを確認しましたが、お見合いのキャンセル料の記載を確認できませんでした。会員向けの規約や契約書面に定めがある可能性があるため、「キャンセル料がない」という意味ではありません。お見合い料（お見合い1回ごとの料金）は、公式の料金ページ等の記載です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>お見合いのキャンセル料</th><th className={th}>お見合い料</th><th className={th}>確認したページ</th></tr></thead>
                <tbody>
                  {noneRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>公式で記載を確認できず</td><td className={td}>{r.fee}</td><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.label}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJは、IBJの結婚相談所ではお見合い料0円のプランの相談所が多く、お見合い料が発生する場合は1回につき5,000円〜10,000円程度が相場の目安と案内しています。当サイトが確認した24社でも、お見合い料を無料・0円とする社やプランが多く見られました。お見合い料がかかるプランでは、お見合いの回数によって総額が変わるため、<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の料金</Link>のページもあわせてご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各社公式ページ、<a href={IBJ_OMIAI_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いの仕組みと流れ」</a>〈お見合いの費用〉（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">キャンセル料が定められている理由（規約の記載から）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>キャンセル料を設ける理由を明記している社は多くありませんが、各社の文書には次の記載があります。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>P!っと縁結びは、「違約金はお相手に対してご迷惑をおかけした場合に請求対象となります」と説明しています。</li>
              <li>naco-doは、前日13時以降の日程変更について、20,000円に加えて「お相手の交通費、飲食店等のキャンセル料などお見合い当日に実際にかかった費用の全て」を負担すると定めています。</li>
              <li>スマリッジは、IBJ onlineで当日キャンセルを受けた会員に、お詫び料として2,500円を当社から支払うと定めています（同月内の上限は月会費1ヶ月分）。</li>
            </ul>
            <p>
              このように、キャンセルされた側の負担を補う考え方が文書から読み取れる社がある一方、多くの社は理由を記載していません。当サイトでは、これ以外の理由を推測して記載することは控えています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">消費者契約法第9条との関係（参考）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              消費者契約法第9条第1項第1号は、消費者契約の解除に伴う損害賠償の額を予定し、または違約金を定める条項について、解除の事由・時期等の区分に応じて、同種の契約の解除に伴い事業者に生ずべき「平均的な損害の額」を超える部分を無効と定めています。また、同条第2項は、事業者がこうした条項に基づいて支払いを請求する場合に、消費者から求められたときは算定の根拠の概要を説明するよう努めなければならないと定めています。
            </p>
            <p>
              ただし、同条は「契約の解除に伴う」損害賠償や違約金についての規定です。結婚相談所の入会契約を続けたまま、お見合い1件をキャンセルする場合の費用が同条の対象に当たるかどうかや、各社の金額が平均的な損害を超えるかどうかについて、当サイトでは判断できません。退会（中途解約）時の費用の上限については、<Link href="/knowledge/kaiyaku/" className="text-[#A08447] underline">結婚相談所の解約・返金</Link>のページで特定商取引法の定めを紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHOKEI_URL} target="_blank" rel="noopener noreferrer" className="underline">消費者契約法（e-Gov法令検索）</a> 第9条（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">入会前とキャンセルが必要になったときに確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトでは、入会前の無料相談で次の点を確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>お見合い成立後・前日・当日のキャンセル料の金額と、当日扱いになる締め切りの時刻</li>
              <li>何分以上の遅刻がキャンセル扱いになるか、遅れそうなときの連絡方法</li>
              <li>悪天候・災害・体調不良などの場合の扱い</li>
              <li>連盟や経由するシステム（IBJ・コネクトシップなど）によって金額が変わるか</li>
              <li>退会・休会時に成立済みのお見合いが残っている場合の費用</li>
            </ul>
            <p>
              キャンセルが必要になった場合は、締め切りの時刻を過ぎると当日扱いになる社があるため、決まった時点ですぐに所属先の定める方法で連絡することが大切です。お見合いから成婚までの流れは<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>、退会後の結婚と成婚料の扱いは<Link href="/knowledge/seikonryou-taikaigo/" className="text-[#A08447] underline">退会後の結婚と成婚料</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kari-kousai-kakuritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/shougakukin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婚活と奨学金</Link>
            <Link href="/knowledge/kaiyaku/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">解約・返金と違約金の上限</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">退会後の結婚と成婚料</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/kousai-kikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚までの交際期間</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/norikae/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の乗り換え</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/nenmatsu-nenshi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年末年始の休業期間</Link>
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

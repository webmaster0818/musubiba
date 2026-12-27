import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 結婚相談所での交際中の婚前交渉・宿泊の扱いについて、連盟・結婚相談所の公式文書（ルール＆マナー・よくある質問・利用規約・特定商取引法の表示・会員向け手引き）を
// 2026-12-14 に当サイトが直接取得して確認したもの（推測で埋めていない）。引用は原文どおり。
// ・IBJ（日本結婚相談所連盟）https://www.ibjapan.com/success/manners 〈交際期間〉〈交際期間中の禁止事項〉〈初デート〉、
//   https://www.ibjapan.com/faq/ 〈成婚料は、どのタイミングでかかりますか？〉
// ・NNR（日本仲人連盟）会員向け手引き「NNR お見合い・交際～ご成婚までの手引き」男性用 https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf
//   （女性用 guidance_female.pdf も同文を確認。PDF作成日 2026-10-06）〈交際開始（仮交際）〉〈交際期間について〉〈交際期間の注意事項〉〈ご成婚〉
// ・naco-do https://naco-do.com/tos 第2条(5)（成婚の定義）・第8条(12)（禁止行為）・第9条2項〜4項（利用停止・交際の強制終了・違約金）。2026年10月22日改定。
//   JavaScript描画のため chrome-headless-shell --dump-dom で取得。
// ・リングベル https://ringbell-marriage.com/terms 第4条1項⑥（成婚料・成婚とみなす場合）・第18条（違約金等）、https://ringbell-marriage.com/faq 〈「成婚」とは何ですか？〉
// ・P!っと縁結び https://pi-enmusubi.pipjapan.co.jp/faq 〈成婚とは、どういう意味ですか?〉、https://pi-enmusubi.pipjapan.co.jp/terms（特定商取引法に基づく表示）〈お支払い時期について〉【成婚料】
// ・東京フォリパートナー https://folli.jp/faq/ 〈成婚はどのような定義ですか？〉〈気を付けるべき規定などありますか？〉
// ・ヒーローマリッジ https://heromarriage.jp/help-tradelaw/（特定商取引法の表示）〈成婚料〉
// ・ウェルスマ https://www.wealsma.com/faq/ 〈成婚の定義はなんですか。〉〈交際の期間に上限はありますか。〉
// ・記載を確認できなかったページ（「婚前交渉」「宿泊」「性的」「外泊」「旅行」の語で検索して該当なし）：
//   エン婚活エージェント https://en-konkatsu.com/rule/（利用規約 第16条 会員の義務・第23条 禁止行為。2026年7月1日改定）、
//   スマリッジ https://s-marriage.jp/userpolicy/（利用規約 第12条 禁止行為。2026年10月13日改定）、オーネット https://onet.co.jp/service/qa/ 、
//   ツヴァイ https://www.zwei.com/qa/（curl は403、headless で取得）、パートナーエージェント https://www.p-a.jp/visitor/questions/ ・https://www.p-a.jp/policy/rule/（特定商取引法に基づく表記）、
//   サンマリエ https://www.sunmarie.co.jp/qa/ 、IBJメンバーズ https://www.loungemembers.com/faq 、TMS（全国結婚相談事業者連盟）https://www.nakoudonet.com/faq/ 、
//   良縁ネット https://www.yoi-en.com/faq ・https://www.yoi-en.com/faq-category/member_faq/
//   日本仲人協会は omiaink.com/commerce/ の規約を 2026-12-27 に確認。コネクトシップ（CONNECT-ship）は公式サイトを特定できず、公開文書を確認できなかった。
// ・司法統計：最高裁判所事務総局「令和7年 司法統計年報 3 家事編」（令和8年6月公表）
//   https://www.courts.go.jp/saikosai/vc-files/saikosai/toukei/toukei-pdf-16677.pdf 第19表「婚姻関係事件数―申立ての動機別申立人別―全家庭裁判所」
//   取得列：申立人 夫・妻 の「総数」「性格が合わない」「性的不調和」ほか12の動機＋「その他」「不詳」。
//   夫：総数15,355・性格が合わない9,004・性的不調和1,524／妻：総数42,136・性格が合わない15,646・性的不調和2,695。
//   割合＝動機の件数÷申立人別の総数（当サイトによる計算。夫9.9%・妻6.4%・夫妻計4,219÷57,491＝7.3%）。順位は「その他」「不詳」を除く12の動機の中での順位（夫6位・妻7位、当サイトによる計算）。
//   動機は申立人の言う主なものを3個まで挙げる重複集計（同表注記）。婚姻関係事件は離婚の調停だけでなく円満調整なども含む。
// ・e-Stat の統計表は使用していない。「体の相性」そのものを尋ねた公的統計は、当サイトが確認した範囲では見つからなかった。
// ・本文の件数（確認19件・定めを確認8件・禁止と明記3件・成婚とみなす7件）は ruleRows・noneRows から計算している。行を変えると表示も変わる。

const CHECKED = "2026年12月14日";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const NNR_GUIDE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";
const NACODO_TOS_URL = "https://naco-do.com/tos";
const COURT_URL = "https://www.courts.go.jp/saikosai/vc-files/saikosai/toukei/toukei-pdf-16677.pdf";

type RuleRow = {
  name: string;
  kind: string;
  /** 婚前交渉・宿泊についての定め（原文の要旨） */
  rule: string;
  /** 定めの対象となる時期 */
  period: string;
  /** 該当・違反した場合の扱い */
  effect: string;
  doc: string;
  url: string;
  /** 交際中の婚前交渉を「禁止」と明記 */
  prohibited?: boolean;
  /** 婚前交渉・宿泊を「成婚」とみなすと明記 */
  deemed?: boolean;
};

const ruleRows: RuleRow[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    kind: "連盟",
    rule: "交際期間中の旅行や婚前交渉は禁止。「宿泊」「宿泊をともなう旅行」「婚前交渉」などは「成婚」とみなす",
    period: "交際期間中（仮交際・真剣交際）",
    effect: "外泊や旅行に行った場合、婚前交渉の事実が明白になった場合は、成婚の意思の有無にかかわらず成婚とみなし、成婚退会手続きを行う。よくある質問では、成婚料が発生する場合の1つ目に「婚前交渉」を挙げている",
    doc: "お見合いと交際のルール＆マナー〈交際期間中の禁止事項〉、よくある質問〈成婚料は、どのタイミングでかかりますか？〉",
    url: IBJ_MANNERS_URL,
    prohibited: true,
    deemed: true,
  },
  {
    name: "NNR（日本仲人連盟）",
    kind: "連盟",
    rule: "交際期間の注意事項として婚前交渉は禁止。仮交際の段階では「性的関係の要求」を禁止行為に挙げている。宿泊を伴う旅行（別室でも同等）・婚前交渉は成婚と同等",
    period: "交際期間中（仮交際・真剣交際）",
    effect: "成婚扱いとなり成婚料が発生する。その後入籍に至らなかった場合でも、成婚料の返金は基本的に行わないと記載",
    doc: "NNR お見合い・交際～ご成婚までの手引き（会員向けPDF）〈交際期間の注意事項〉〈ご成婚〉",
    url: NNR_GUIDE_URL,
    prohibited: true,
    deemed: true,
  },
  {
    name: "naco-do（ナコード）",
    kind: "相談所",
    rule: "「成婚とみなされる行為（宿泊、同棲、婚前交渉）を交際期間中に行うこと」を禁止行為と規定",
    period: "交際期間中",
    effect: "規約違反の場合、利用停止・アカウント削除などの措置の対象。利用停止となった場合は進行中の交際が強制終了となり、デートをしていない交際は1件につき10,000円などの違約金が定められている",
    doc: "利用規約 第8条(12)・第9条（2026年10月22日改定）",
    url: NACODO_TOS_URL,
    prohibited: true,
  },
  {
    name: "リングベル",
    kind: "相談所",
    rule: "「宿泊」「宿泊を伴う旅行」「婚前交渉」などは「成婚」とみなす。お相手が他社の会員の場合も同じと案内",
    period: "活動中（時期の限定の記載なし）",
    effect: "成婚料の対象となる。成婚を隠ぺいして退会した場合の違約金は220,000円",
    doc: "利用規約 第4条1項⑥・第18条、よくある質問〈「成婚」とは何ですか？〉",
    url: "https://ringbell-marriage.com/terms",
    deemed: true,
  },
  {
    name: "P!っと縁結び",
    kind: "相談所",
    rule: "宿泊、宿泊を伴う旅行、婚前交渉なども成婚の対象とみなす。成婚料の支払時期の「ご婚約」には婚前交渉などの事実を含むと記載",
    period: "活動中（時期の限定の記載なし）",
    effect: "成婚料の対象となる（支払時期は「ご婚約が決まった時点」）",
    doc: "よくあるご質問〈成婚とは、どういう意味ですか?〉、特定商取引法に基づく表示〈お支払い時期について〉",
    url: "https://pi-enmusubi.pipjapan.co.jp/faq",
    deemed: true,
  },
  {
    name: "東京フォリパートナー",
    kind: "相談所",
    rule: "婚前交渉、同棲や宿泊旅行のいずれかで成婚とみなす",
    period: "活動中（時期の限定の記載なし）",
    effect: "成婚とみなされる。成婚を隠ぺいして退会した場合の違約金は「成婚料相当」",
    doc: "よくある質問〈成婚はどのような定義ですか？〉〈気を付けるべき規定などありますか？〉",
    url: "https://folli.jp/faq/",
    deemed: true,
  },
  {
    name: "ヒーローマリッジ",
    kind: "相談所",
    rule: "成婚には婚前交渉・同居・同棲などの事実を含むと記載",
    period: "活動中（時期の限定の記載なし）",
    effect: "成婚料の対象となる（退会日前日までに支払い）",
    doc: "特定商取引法の表示〈成婚料〉",
    url: "https://heromarriage.jp/help-tradelaw/",
    deemed: true,
  },
  {
    name: "ウェルスマ",
    kind: "相談所",
    rule: "成婚の定義はIBJ共通とし、「宿泊」「宿泊を伴う旅行」「婚前交渉」などは「成婚」とみなすと記載",
    period: "交際期間中（仮交際と真剣交際を合わせて最大6か月）",
    effect: "成婚とみなされる",
    doc: "よくあるご質問〈成婚の定義はなんですか。〉〈交際の期間に上限はありますか。〉",
    url: "https://www.wealsma.com/faq/",
    deemed: true,
  },
];

const noneRows: { name: string; note: string; url: string; label: string }[] = [
  { name: "エン婚活エージェント", note: "会員の義務（第16条）・禁止行為（第23条）に婚前交渉・宿泊の記載は確認できず", url: "https://en-konkatsu.com/rule/", label: "利用規約（2026年7月1日改定）" },
  { name: "スマリッジ", note: "禁止行為（第12条）に婚前交渉・宿泊の記載は確認できず", url: "https://s-marriage.jp/userpolicy/", label: "利用規約（2026年10月13日改定）" },
  { name: "オーネット", note: "公開文書では確認できず", url: "https://onet.co.jp/service/qa/", label: "よくある質問" },
  { name: "ツヴァイ", note: "公開文書では確認できず", url: "https://www.zwei.com/qa/", label: "よくあるご質問" },
  { name: "パートナーエージェント", note: "公開文書では確認できず", url: "https://www.p-a.jp/visitor/questions/", label: "Q&A・特定商取引法に基づく表記" },
  { name: "サンマリエ", note: "公開文書では確認できず", url: "https://www.sunmarie.co.jp/qa/", label: "よくある質問" },
  { name: "IBJメンバーズ", note: "公開文書では確認できず（IBJのルール＆マナーは上の表を参照）", url: "https://www.loungemembers.com/faq", label: "よくあるご質問" },
  { name: "TMS（全国結婚相談事業者連盟）", note: "成婚は「プロポーズをして結婚を約束したタイミング」と記載。婚前交渉・宿泊の扱いは確認できず", url: "https://www.nakoudonet.com/faq/", label: "よくある質問" },
  { name: "良縁ネット", note: "公開文書では確認できず", url: "https://www.yoi-en.com/faq", label: "よくある質問" },
  { name: "日本仲人協会", note: "ペナルティー規定に婚前交渉・宿泊の記載は確認できず。お見合い日から交際期間が6か月を経過した場合（婚約や入籍をせずに同居する場合を含む）は成婚料相当額と記載（2026年12月27日確認）", url: "https://omiaink.com/commerce/", label: "特定商取引法に基づく表記・ご利用規約" },
  { name: "コネクトシップ（CONNECT-ship）", note: "公式サイトを特定できず、公開文書では確認できず", url: "", label: "" },
];

const totalChecked = ruleRows.length + noneRows.length;
const prohibitedCount = ruleRows.filter((r) => r.prohibited).length;
const deemedCount = ruleRows.filter((r) => r.deemed).length;

type CourtRow = { who: string; total: number; sexual: number; personality: number };

const courtRows: CourtRow[] = [
  { who: "夫", total: 15355, sexual: 1524, personality: 9004 },
  { who: "妻", total: 42136, sexual: 2695, personality: 15646 },
];

const pct = (n: number, d: number) => `${((n / d) * 100).toFixed(1)}%`;
const num = (n: number) => n.toLocaleString("ja-JP");
const courtTotal = courtRows.reduce((s, r) => s + r.total, 0);
const courtSexual = courtRows.reduce((s, r) => s + r.sexual, 0);

const TITLE = "結婚相談所で体の相性は確かめられる？婚前交渉・宿泊のルールを規約で比較（IBJ・NNR・naco-doほか）";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "結婚相談所の交際中の婚前交渉・宿泊の扱いを、IBJ・日本仲人連盟・naco-doなどの公式文書で確認しました。禁止とする連盟や、成婚とみなして成婚料の対象とする相談所があります。性的不調和に関する司法統計も掲載しています。",
  alternates: { canonical: "/knowledge/konzen-kosho/" },
};

const faqs = [
  {
    q: "結婚相談所で交際中に体の関係を持ってもよいですか？",
    a: "当サイトが2026年12月14日に確認したところ、IBJは公式サイトのルール＆マナーで「交際期間中の旅行や婚前交渉、金銭の授受・貸借は禁止です」と案内しています。日本仲人連盟（NNR）の会員向け手引きとnaco-doの利用規約も、交際期間中の婚前交渉を禁止しています。所属する連盟・相談所がこのように定めている場合、成婚退会の前に体の関係を持つことはルールに反する扱いになります。",
  },
  {
    q: "婚前交渉をした場合、どうなりますか？",
    a: "IBJは、外泊や旅行に行った場合や婚前交渉の事実が明白になった場合は、成婚の意思の有無にかかわらず成婚とみなし、成婚退会手続きを行うと案内しています。リングベル・P!っと縁結び・東京フォリパートナー・ヒーローマリッジ・ウェルスマも、婚前交渉を成婚とみなす（成婚料の対象とする）と記載しています。naco-doは禁止行為として定め、違反時は利用停止などの措置の対象としています。",
  },
  {
    q: "宿泊を伴う旅行だけで、婚前交渉がなくても成婚扱いになりますか？",
    a: "IBJは「宿泊」「宿泊をともなう旅行」を成婚とみなす行為に含めています。日本仲人連盟（NNR）の手引きは「宿泊を伴う旅行（別室でも同等とみなされます）」と記載しており、別室であっても成婚と同等に扱うとしています。旅行の計画を立てる前に、担当カウンセラーへご確認ください。",
  },
  {
    q: "体の相性を確かめられないまま結婚を決めるのは不安です。どうすればよいですか？",
    a: "当サイトが確認した連盟・相談所の公開文書には、交際中に体の相性を確かめる方法を案内した記載はありませんでした。ルールの範囲内でできることとして、当サイトでは、真剣交際の段階でスキンシップや夫婦生活、子どもを望むかどうかについての考え方を言葉で確認し合うこと、話しにくい場合は担当カウンセラーに相談することをおすすめしています。IBJとNNRはいずれも、悩みがあればカウンセラーに相談するよう案内しています。",
  },
  {
    q: "成婚退会した後であれば、相談所のルールは関係ありませんか？",
    a: "当サイトが確認した文書では、婚前交渉・宿泊の定めはいずれも交際期間中（活動中）の行為として書かれており、成婚退会後の交際について定めた記載は確認できませんでした。ただし、成婚退会後のサポートや再入会の条件は相談所によって異なるため、詳しくは各社にご確認ください。",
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
  description: "結婚相談所の交際期間中の婚前交渉・宿泊の扱いについて、IBJ・日本仲人連盟（NNR）と結婚相談所各社の公式文書の定めを比較し、司法統計年報の「性的不調和」を動機とする婚姻関係事件の件数とあわせて整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/konzen-kosho/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "婚前交渉と体の相性", item: "https://mu-su-bi-ba.com/knowledge/konzen-kosho/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeKonzenKosho() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "婚前交渉と体の相性" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（記載は同日に各連盟・相談所の公式サイトのルール＆マナー・よくある質問・利用規約・特定商取引法の表示・会員向け手引き、最高裁判所の司法統計年報で確認。件数・割合の集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結婚相談所の交際期間中は、婚前交渉を禁止または成婚とみなす定めがあり、体の相性を確かめることはルール上想定されていません
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJは<strong>「交際期間中の旅行や婚前交渉、金銭の授受・貸借は禁止です」</strong>と公式サイトで案内しています。日本仲人連盟（NNR）の会員向け手引きとnaco-doの利用規約（第8条(12)）も、交際期間中の婚前交渉を禁止しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJは、外泊や旅行、婚前交渉の事実が明白になった場合は<strong>成婚の意思の有無にかかわらず成婚とみなし</strong>、成婚退会手続きを行うとしています。成婚とみなされると、成婚料の対象になります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが確認した連盟・相談所<strong>{totalChecked}件</strong>のうち、婚前交渉・宿泊についての定めを公開文書で確認できたのは<strong>{ruleRows.length}件</strong>でした。そのうち禁止と明記していたのは{prohibitedCount}件、成婚とみなすと記載していたのは{deemedCount}件です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>体の相性そのものを尋ねた公的統計は確認できませんでした。参考として、令和7年の家庭裁判所の婚姻関係事件では、申立ての動機に「性的不調和」を挙げた割合が夫で<strong>{pct(courtRows[0].sexual, courtRows[0].total)}</strong>、妻で<strong>{pct(courtRows[1].sexual, courtRows[1].total)}</strong>でした（当サイトによる計算）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">連盟・結婚相談所ごとの婚前交渉・宿泊の定め</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>連盟・結婚相談所の公開文書で、交際中の婚前交渉・宿泊についての定めを確認し、原文の内容に沿って整理しました。「対象の時期」は文書に書かれている範囲を記載しており、時期の記載がない場合はその旨を示しています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>区分</th><th className={th}>婚前交渉・宿泊についての定め</th><th className={th}>対象の時期</th><th className={th}>該当した場合の扱い</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {ruleRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.kind}</td><td className={td}>{r.rule}</td><td className={td}>{r.period}</td><td className={td}>{r.effect}</td><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              定め方には2つの型があります。1つは、IBJ・日本仲人連盟（NNR）・naco-doのように、交際期間中の婚前交渉を「禁止」と明記する型です。もう1つは、リングベル・P!っと縁結び・東京フォリパートナー・ヒーローマリッジ・ウェルスマのように、婚前交渉や宿泊を「成婚」とみなし、成婚料の対象とする型です。IBJとNNRは両方を定めています。
            </p>
            <p>
              IBJの交際期間は「お見合い日から3ヵ月間がルール」で、延長して通算6ヵ月を経過した場合も成婚とみなされます。NNRの手引きも交際期間をお見合い日から3か月とし、仮交際と真剣交際の両方がこの期間に含まれると説明しています。このため、仮交際だけでなく真剣交際に進んだ後も、成婚退会までは同じ定めが適用されます。
            </p>
            <p>
              リングベルは、お相手が他社の会員の場合も同じ扱いになると案内しています。リングベルの利用規約第18条は、成婚を隠ぺいして退会した場合の違約金を220,000円と定めており、東京フォリパートナーも同様の場合の違約金を「成婚料相当」としています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ、<a href={IBJ_FAQ_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「よくある質問」</a>〈成婚料は、どのタイミングでかかりますか？〉（いずれも{CHECKED}確認）。NNRの手引きは会員向けに公開されているPDF（男性用・女性用とも同じ記載）です。naco-doの利用規約はJavaScriptで表示されるページのため、ブラウザで表示した内容を確認しました。件数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">婚前交渉・宿泊の定めを確認できなかった連盟・相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              次の連盟・相談所は、公式サイトのよくある質問・利用規約などを確認しましたが、婚前交渉・宿泊についての定めを公開文書では確認できませんでした。会員向けの資料や入会時の書面で定めている可能性があるため、「定めがない」という意味ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>確認結果</th><th className={th}>確認したページ</th></tr></thead>
                <tbody>
                  {noneRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.note}</td><td className={td}>{r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.label}</a> : "―"}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              複数の連盟に加盟している相談所では、お相手が所属する連盟のルールが関係することもあります。入会を検討している相談所がどの連盟に加盟しているかは、<Link href="/knowledge/renmei/" className="text-[#A08447] underline">結婚相談所の連盟</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ（いずれも{CHECKED}確認）。ツヴァイのよくあるご質問はブラウザで表示した内容を確認しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">「性的不調和」を動機とする家庭裁判所の申立て（司法統計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              体の相性そのものを尋ねた公的統計は、当サイトが確認した範囲では見つかりませんでした。関連する公的な数字として、最高裁判所の司法統計年報は、家庭裁判所に申し立てられた婚姻関係事件（離婚の調停や夫婦関係の円満調整など）の動機を集計しており、その項目に「性的不調和」があります。令和7年の件数は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>申立人</th><th className={th}>申立ての総数</th><th className={th}>「性的不調和」を動機に挙げた件数</th><th className={th}>割合（当サイトによる計算）</th><th className={th}>参考：「性格が合わない」の割合</th></tr></thead>
                <tbody>
                  {courtRows.map((r) => (
                    <tr key={r.who} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.who}</td><td className={td}>{num(r.total)}件</td><td className={td}>{num(r.sexual)}件</td><td className={td}>{pct(r.sexual, r.total)}</td><td className={td}>{pct(r.personality, r.total)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              夫と妻を合わせると、{num(courtTotal)}件のうち{num(courtSexual)}件（{pct(courtSexual, courtTotal)}）が「性的不調和」を動機に挙げていました。「その他」「不詳」を除く12の動機の中では、夫で6番目、妻で7番目に多い項目です。最も多いのは夫・妻とも「性格が合わない」でした。
            </p>
            <p>
              この統計は家庭裁判所に申し立てた夫婦だけを対象としており、結婚相談所で結婚した夫婦に限った数字ではありません。また、動機は申立人が挙げた主なものを3個まで数える重複集計です。体の相性が結婚生活にどの程度影響するかを示す数字ではないため、目安としてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={COURT_URL} target="_blank" rel="noopener noreferrer" className="underline">最高裁判所事務総局「令和7年 司法統計年報 3 家事編」第19表 婚姻関係事件数―申立ての動機別申立人別―全家庭裁判所</a>（令和8年6月公表、{CHECKED}取得）。割合・合計・順位は当サイトが計算した値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ルールの範囲内で、相性について確認できること</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトが確認した公開文書には、交際中に体の相性を確かめる方法を案内した記載はありませんでした。各社の定めを前提にすると、成婚退会の前に確認できるのは、価値観や考え方を言葉で伝え合うことに限られます。当サイトでは、次の点を真剣交際の段階で話し合っておくことをおすすめしています。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>手をつなぐ・ハグなどのスキンシップについて、お互いがどの程度を心地よいと感じるか</li>
              <li>結婚後の夫婦生活について、大切にしたいことや不安に思っていること</li>
              <li>子どもを望むかどうか、望む場合の時期や人数の考え方</li>
              <li>話しにくいことを、どのような形で相談し合える関係でいたいか</li>
            </ul>
            <p>
              IBJは、お見合い後の初デートで良い雰囲気になっても無理に手をつないだりボディタッチをしたりすることはNGと案内しています。NNRも、仮交際の段階での「性的関係の要求」を禁止しています。話題にするときは、相手の気持ちを尊重し、交際の段階に合わせて慎重に進めることが大切です。直接話しにくい場合は、IBJ・NNRが案内しているように、担当カウンセラーに相談する方法もあります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_MANNERS_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いと交際のルール＆マナー」</a>〈初デート〉、<a href={NNR_GUIDE_URL} target="_blank" rel="noopener noreferrer" className="underline">NNR お見合い・交際～ご成婚までの手引き</a>〈交際開始（仮交際）〉〈カウンセラーとの連携〉（いずれも{CHECKED}確認）。話し合う項目は当サイトの提案です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">入会前に相談所で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトでは、入会前の無料相談で次の点を確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>交際中の婚前交渉・宿泊・旅行が禁止されているか、成婚とみなされるか</li>
              <li>成婚とみなされた場合の成婚料の金額と、入籍に至らなかった場合の返金の有無</li>
              <li>日帰り旅行や、別室での宿泊がどのように扱われるか</li>
              <li>お相手が別の連盟・相談所の会員の場合に、どちらのルールが適用されるか</li>
              <li>交際期間の上限（IBJ・NNRは原則3か月、延長して6か月）と、延長の手続き</li>
            </ul>
            <p>
              成婚料がかかる条件や退会後の扱いは<Link href="/knowledge/seikonryou-taikaigo/" className="text-[#A08447] underline">退会後の結婚と成婚料</Link>、交際期間の一般的な長さは<Link href="/knowledge/kousai-kikan/" className="text-[#A08447] underline">結婚までの交際期間</Link>、仮交際から先に進む割合は<Link href="/knowledge/kari-kousai-kakuritsu/" className="text-[#A08447] underline">仮交際から真剣交際に進む確率</Link>のページで紹介しています。お見合いから成婚までの全体の流れは<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>、お見合い・デートの費用のルールは<Link href="/knowledge/omiai-warikan/" className="text-[#A08447] underline">お見合いのお茶代と割り勘</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※規約・ルールは改定されることがあるため、最新の内容は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/shinken-skinship/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">真剣交際で手をつなぐ・キスのルール</Link>
            <Link href="/knowledge/dousei-nashi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">同棲なしで結婚した夫婦の割合</Link>
            <Link href="/knowledge/moukaru/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所は儲かるのか</Link>
            <Link href="/knowledge/deai-nenrei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相手と出会う年齢</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">退会後の結婚と成婚料</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/kousai-kikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚までの交際期間</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのお茶代と割り勘</Link>
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/kaiyaku/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の解約・返金</Link>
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

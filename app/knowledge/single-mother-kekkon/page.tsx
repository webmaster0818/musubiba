import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「シングルマザーと結婚したい」。子どものいる女性との結婚を考える男性（初婚を含む）の視点に限る。すべて 2026-12-25 に当サイトが直接取得して確認。
// 重複を避けるページ：母親本人の手当・ひとり親控除・養育費の統計・ひとり親向けプランの料金＝/knowledge/single-mother/、父子世帯＝/knowledge/single-father/、
// 再婚の推移・再婚禁止期間＝/knowledge/saikon/、離婚歴のある方の再婚割合・成婚率＝/knowledge/batsuichi/、探す手段と費用の比較＝/knowledge/saikon-sagashikata/
//
// ■ 婚姻（2025年・人口動態統計 確定数。e-Stat file-download?statInfId=…&fileKind=1、cp932）
// ・上巻 婚姻 第9.5表 000040503697：総数489,158、夫初婚・妻再婚30,838（6.3%）、夫妻とも再婚44,540（9.1%）、夫再婚・妻初婚41,012（8.4%）
// ・上巻 婚姻 第9.9表-1 000040503701：結婚生活に入ったときの夫の年齢別。初婚の夫のうち妻が再婚（menRows）。総数21,207÷249,424=8.5%
// ■ 離婚（2025年）
// ・上巻 離婚 第10.9表-1 000040503737：総数179,073、親権を行う子あり89,922（50.2%）。子1人43,130・2人32,848・3人以上13,944
// ・上巻 離婚 第10.10表 000040503739：妻が全児の親権を行う 77,856（86.6%）
// ■ 母子世帯（2025年10月1日）
// ・令和7年国勢調査 人口等基本集計 第40-1表 000040506591（fileKind=0・原数値）「母子世帯（子20歳未満・他の世帯員がいる世帯を含む）」全国行。momRows は末子の年齢の列を合算
// ■ 親子交流・養育費・子の数：令和3年度 全国ひとり親世帯等調査（推計値）第137表 000032274013、第106表 000032273980
// ■ 40代の再婚女性の出生子ども数：第17回出生動向基本調査 結果の概要 図表13-10（2025年・現在の結婚 136人）
// ■ 法律：e-Gov 法令API v2（asof=2026-12-25）民法 725・728・750・760・766・766の3・791・795・796・797・798・809・810・811・814・818・819・877・887・900・964条、
//   児童扶養手当法 3・4条、所得税法 2・84・85条。健康保険法 3条7項は法令API v1。
// ■ 改正民法（2026-04-01施行）：法務省の案内ページ、パンフレット（001449160.pdf）、Q&A民法編（001462991.pdf・2026年10月更新）、省令の概要（001452582.pdf）
// ■ 家庭裁判所の手続き：裁判所「養育費請求調停」「子の氏の変更許可」「養子縁組許可」
// ■ 税・社会保険：国税庁 No.1180・質疑応答事例（配偶者の子／養育費の負担）、日本年金機構（2026-09-30更新）
// ■ 子どもとの関係づくり：東大阪市「ステップファミリーサポートぶっく おとな編」
// ■ 相談所・アプリ：各社公式ページ。IBJ結婚みらい研究所（2026-07-02公開・2025年の成婚退会者）

const CHECKED = "2026年12月25日";
const ES = "https://www.e-stat.go.jp/stat-search/files?stat_infid=";
const T95_URL = `${ES}000040503697`;
const T99_URL = `${ES}000040503701`;
const DIV_KIDS_URL = `${ES}000040503737`;
const DIV_PARENT_URL = `${ES}000040503739`;
const CENSUS_URL = `${ES}000040506591`;
const KORYU_URL = `${ES}000032274013`;
const YOIKU_URL = `${ES}000032273980`;
const IPSS_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const LAB_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/795/";
const MINPO_URL = "https://laws.e-gov.go.jp/law/129AC0000000089";
const TEATE_LAW_URL = "https://laws.e-gov.go.jp/law/336AC0000000238";
const KENPO_URL = "https://laws.e-gov.go.jp/law/211AC0000000070";
const CFA_TEATE_URL = "https://www.cfa.go.jp/policies/hitori-oya/fuyou-teate/";
const MOJ_URL = "https://www.moj.go.jp/MINJI/minji07_00357.html";
const MOJ_PAMPH_URL = "https://www.moj.go.jp/content/001449160.pdf";
const MOJ_QA_URL = "https://www.moj.go.jp/content/001462991.pdf";
const MOJ_SHOREI_URL = "https://www.moj.go.jp/content/001452582.pdf";
const COURT_YOIKU_URL = "https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_07_07/index.html";
const COURT_UJI_URL = "https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_06_07/index.html";
const COURT_ENGUMI_URL = "https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_06_08/index.html";
const NTA_FUYO_URL = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1180.htm";
const NTA_CHILD_URL = "https://www.nta.go.jp/law/shitsugi/shotoku/05/67.htm";
const NTA_YOIKU_URL = "https://www.nta.go.jp/law/shitsugi/shotoku/05/65.htm";
const NENKIN_URL = "https://www.nenkin.go.jp/service/kounen/tekiyo/hihokensha1/20141202.html";
const STEP_URL = "https://www.city.higashiosaka.lg.jp/kosodate/cmsfiles/contents/0000030/30447/stepfamily.otona.pdf";
const HOUTERASU_URL = "https://www.houterasu.or.jp/site/soudanmadoguchi-houseido/support-dial.html";
const JISO_URL = "https://www.cfa.go.jp/policies/jidougyakutai/gyakutai-taiou-dial";
const PA_URL = "https://www.p-a.jp/singlemother/";
const PROP_URL = "https://prop-p.com/price/";
const KOMOCHI_URL = "https://komochikon.jp/question";
const WEALSMA_URL = "https://www.wealsma.com/faq/";
const MARRISH_URL = "https://marrish.com/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 初婚の夫の婚姻のうち、妻が再婚だった件数（2025年に結婚生活に入り届け出たもの）
const menRows = [
  { age: "25〜29歳", all: 103197, re: 4540 },
  { age: "30〜34歳", all: 61285, re: 4923 },
  { age: "35〜39歳", all: 28764, re: 3726 },
  { age: "40〜44歳", all: 12763, re: 2351 },
  { age: "45〜49歳", all: 5765, re: 1657 },
  { age: "50〜54歳", all: 2910, re: 1233 },
  { age: "全年齢", all: 249424, re: 21207 },
];

// 母子世帯（他の世帯員がいる世帯を含む）の母の年齢と、最年少の子どもの年齢（世帯数）
const momRows = [
  { age: "25〜29歳", t: 47806, a: 32598, b: 14833, c: 323, d: 52 },
  { age: "30〜34歳", t: 95902, a: 38404, b: 48318, c: 7716, d: 1464 },
  { age: "35〜39歳", t: 156739, a: 32227, b: 73675, c: 30439, d: 20398 },
  { age: "40〜44歳", t: 198313, a: 19294, b: 73502, c: 49528, d: 55989 },
  { age: "45〜49歳", t: 169272, a: 4699, b: 43581, c: 44733, d: 76259 },
  { age: "50〜54歳", t: 100610, a: 341, b: 12144, c: 24158, d: 63967 },
  { age: "総数", t: 813644, a: 140683, b: 267586, c: 160848, d: 244527 },
];

const adoptRows = [
  {
    item: "法律上の関係",
    no: "妻の子は、夫から見て1親等の姻族（親子ではない）",
    yes: "縁組の日から、夫の嫡出子の身分を取得する",
    law: "民法 第725条・第809条",
  },
  {
    item: "親権",
    no: "夫は親権者にならない。妻（離婚後に共同親権を定めた場合は実父も）が親権者",
    yes: "夫と妻が親権者になる。実父が共同親権者だった場合も、実父は親権者ではなくなる",
    law: "民法 第818条第3項・第819条",
  },
  {
    item: "扶養義務",
    no: "当然には負わない。特別の事情があるときに、家庭裁判所が負わせることができる",
    yes: "親子として扶養義務を負う",
    law: "民法 第877条",
  },
  {
    item: "夫の財産の相続",
    no: "妻の子は相続人にならない。財産を渡すには遺言などの方法がある",
    yes: "夫の実子と同じ割合で相続人になる",
    law: "民法 第887条・第900条・第964条",
  },
  {
    item: "子の氏（名字）",
    no: "親の氏が変わっても、自動的には変わらない。氏が異なるときは、原則として家庭裁判所の許可を得て届け出る",
    yes: "養親の氏を称する",
    law: "民法 第791条・第810条",
  },
  {
    item: "夫婦が離婚した場合",
    no: "妻の子との姻族関係は終了する",
    yes: "養子縁組は自動的には解消されない。解消には離縁の手続きが必要",
    law: "民法 第728条・第811条・第814条",
  },
];

const moneyRows = [
  {
    item: "児童扶養手当",
    body: "子どもが「母の配偶者」に養育されているときは支給されません。届出をしていない事実婚の相手も配偶者に含まれます。夫の収入や、養子縁組の有無を条件とする定めではありません。",
    ask: "市区町村の窓口",
  },
  {
    item: "所得税の扶養控除",
    body: "養子縁組をしていなくても、生計を一にするなどの要件を満たす16歳以上の子は対象です。控除額は1人38万円、19歳以上23歳未満は63万円で、16歳未満は対象外です。",
    ask: "税務署・勤務先",
  },
  {
    item: "元夫も扶養控除を受けている場合",
    body: "養育費を継続して支払う元夫が、子を扶養控除の対象としている場合があります。同じ子を2人の控除の対象にすることはできません。",
    ask: "税務署・勤務先",
  },
  {
    item: "健康保険の被扶養者",
    body: "養子縁組をした子は、同居していなくても対象になり得ます。縁組をしていない妻の子は「三親等内の親族」にあたり、夫と同一の世帯に属することが要件です。どちらも、夫が主に生計を維持していることが前提で、収入の要件もあります。",
    ask: "勤務先・加入する健康保険",
  },
];

const talkRows = [
  { item: "子どもの気持ち", body: "再婚をどう伝えるか、いつから会うか、転居・転校・名字の変更をどう考えているか", ask: "2人で話し合い、子どもの話も聞く" },
  { item: "養子縁組", body: "縁組をするか、時期をいつにするか。離縁の手続きや相続への影響も理解しているか", ask: "市区町村の戸籍窓口・弁護士" },
  { item: "親権と実父との関係", body: "離婚後の親権は単独か共同か。親子交流（面会）の頻度と、再婚後の続け方", ask: "家庭裁判所・弁護士" },
  { item: "養育費", body: "取り決めの有無と内容。再婚後に見直しの話が出たときの対応", ask: "養育費・親子交流相談支援センター・家庭裁判所" },
  { item: "家計", body: "終了する手当、教育費の分担、2人の収入と貯蓄の管理方法", ask: "市区町村・税務署・勤務先" },
  { item: "住まい", body: "学区を変えずに暮らせるか、子どもが1人で過ごせる場所を用意できるか", ask: "2人で話し合う" },
  { item: "2人の間の子ども", body: "望むかどうか、望む場合の時期。いまいる子どもへの説明", ask: "2人で話し合う" },
];

const serviceRows = [
  {
    name: "パートナーエージェント",
    href: "/review/partner-agent/",
    body: "子どもが22歳までのシングルマザー向けプランを設けている。「お相手からのリクエスト紹介」は、子どもがいることを知った上での申し込みになると説明",
    men: "男性は通常のコースを利用する。独身証明書・収入証明書・学歴証明書などを提出",
    url: PA_URL,
  },
  {
    name: "マリッジプロ",
    href: "/review/marriage-pro/",
    body: "18歳以下の子と同居するひとり親限定の「パパママキッズ婚活」を設けている（IBJのシステムを利用）",
    men: "子どものいない男性は、このプランの対象外",
    url: PROP_URL,
  },
  {
    name: "ウェルスマ",
    href: "/review/wellsma/",
    body: "会員検索の項目に「子供の有無」「婚姻歴」「育児分担」「結婚後の子供の希望」がある",
    men: "満20歳以上65歳未満の独身で、定職に就いていることなどが条件",
    url: WEALSMA_URL,
  },
  {
    name: "子持ち婚",
    href: "/review/komochikon/",
    body: "子どものいる方を対象とする婚活サービス",
    men: "入会資格は「1人で子供を育てていること」。この記載によると、子どものいない男性は対象外",
    url: KOMOCHI_URL,
  },
  {
    name: "marrish（マリッシュ）",
    href: "",
    body: "シングルマザーや再婚者を理解し、応援する意思を表す「リボンマーク」がある",
    men: "リボンマークを付ける方法と料金は、登録前に公式サイトで確認が必要",
    url: MARRISH_URL,
  },
];

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;

const TITLE = "シングルマザーと結婚したい男性へ｜初婚の夫と再婚の妻は年3万838組、養子縁組・扶養・養育費の確認点";
const DESCRIPTION =
  "2025年に結婚した夫婦のうち、夫が初婚・妻が再婚は3万838組でした。子どもの年齢の統計、養子縁組をする場合としない場合の違い、2026年4月施行の改正民法、扶養控除と健康保険、結婚前に話し合う項目を一次情報で整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/single-mother-kekkon/" },
};

const faqs = [
  {
    q: "初婚の男性がシングルマザーと結婚することは珍しいですか？",
    a: "子どもの有無まで分かる婚姻の公的統計は、当サイトでは確認できませんでした。参考として、2025年の婚姻のうち、夫が初婚で妻が再婚の夫婦は3万838組（6.3%）です。結婚相談所のIBJでは、2025年に初婚の男性と成婚した再婚の女性494人のうち、25.5%に子どもがいました。",
  },
  {
    q: "結婚すると、相手の子どもの父親になりますか？",
    a: "婚姻届を出しただけでは、法律上の親子にはなりません。相手の子は、夫から見て1親等の姻族です。法律上の親子になるには、養子縁組の届出が必要です。縁組をするかどうかは夫婦と子どもの事情によって異なるため、相続や氏への影響も確認したうえでご検討ください。",
  },
  {
    q: "養子縁組には、子どもの実の父親の同意が必要ですか？",
    a: "子どもの年齢と、離婚後の親権の定め方によって異なります。15歳未満の子の縁組は、親権者が子に代わって承諾します。離婚後も父母の共同親権の場合は、原則として父母が共同で承諾する必要があります。母の単独親権でも、父が監護者と定められている場合などは同意が必要です。15歳以上の子は本人が縁組をします。個別の判断は、戸籍窓口や弁護士にご確認ください。",
  },
  {
    q: "結婚したら、元夫からの養育費は止まりますか？",
    a: "民法には、母の再婚によって養育費が自動的に終了するという定めはありません。裁判所は、再婚した場合や子どもが進学した場合など、事情の変更があったときは、養育費の額の変更を求める調停や審判を申し立てられると案内しています。養子縁組の有無や収入などによって結論が異なるため、弁護士などにご相談ください。",
  },
  {
    q: "養子縁組をしなくても、妻の子を扶養に入れられますか？",
    a: "入れられる場合があります。所得税の扶養控除は、養子縁組をしていなくても、生計を一にするなどの要件を満たす16歳以上の子が対象です。健康保険では、縁組をしていない妻の子は、夫と同一の世帯に属し、主に夫の収入で生計を維持していることなどが要件です。手続きは勤務先にご確認ください。",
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
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/single-mother-kekkon/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "シングルマザーとの結婚", item: "https://mu-su-bi-ba.com/knowledge/single-mother-kekkon/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const sec = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const lnk = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const dot = <span className="text-[#A08447] shrink-0">●</span>;

export default function KnowledgeSingleMotherKekkon() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "シングルマザーとの結婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          シングルマザーと結婚したい男性が確認したいこと｜統計・養子縁組・扶養・子どもとの関係
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（統計・法令・制度・各サービスの条件は同日に確認。割合のうち「当サイト算出」としたものは、公的統計の件数から計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結婚の前に、子どもの気持ち・養子縁組・家計の3点を2人で確認することが大切です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2">{dot}<span>2025年の婚姻のうち、<strong>夫が初婚・妻が再婚の夫婦は3万838組（6.3%）</strong>です。妻に子どもがいるかどうかは、この統計では分かりません。</span></li>
            <li className="flex gap-2">{dot}<span>婚姻届を出しただけでは、<strong>相手の子どもと法律上の親子にはなりません</strong>。養子縁組をすると、扶養義務・親権・相続・氏が変わります。</span></li>
            <li className="flex gap-2">{dot}<span>2026年4月に施行された改正民法により、<strong>離婚後も父母の共同親権</strong>の場合があります。15歳未満の子の養子縁組では、原則として父母双方の承諾が必要です。</span></li>
            <li className="flex gap-2">{dot}<span>結婚や事実婚により、<strong>児童扶養手当は支給されなくなります</strong>。扶養控除と健康保険は、養子縁組をしていなくても対象になる場合があります。</span></li>
            <li className="flex gap-2">{dot}<span>子どもとの関係は、すぐに父親になろうとせず、<strong>母親を支える立場から時間をかけて築く</strong>方法を、自治体の冊子が勧めています。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          本ページは、子どものいる女性との結婚を考えている男性に向けた内容です。母親ご本人の手当・控除・養育費については<Link href="/knowledge/single-mother/" className={lnk}>シングルマザーの婚活・再婚</Link>のページをご覧ください。法律に関する説明は一般的な内容です。個別の判断は、市区町村・家庭裁判所・法テラス・弁護士などにご相談ください。
        </p>

        <section className={sec}>
          <h2 className={h2}>初婚の男性と再婚の女性の結婚はどのくらいあるか</h2>
          <div className={bodyCls}>
            <p>
              2025年の婚姻48万9,158組のうち、夫が初婚で妻が再婚の夫婦は3万838組（6.3%）でした。夫妻とも再婚は4万4,540組（9.1%）、夫が再婚で妻が初婚は4万1,012組（8.4%）です。次の表は、2025年に結婚生活に入って届け出た初婚の夫について、妻が再婚だった割合を年齢別に計算したものです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>夫の年齢</th><th className={th}>初婚の夫</th><th className={th}>うち妻が再婚</th><th className={th}>割合（当サイト算出）</th></tr></thead>
                <tbody>
                  {menRows.map((r) => (
                    <tr key={r.age} className={`border-t border-[#E5DCCF] ${r.age === "全年齢" ? "bg-[#FAF7F2]" : ""}`}>
                      <td className={`${td} whitespace-nowrap`}>{r.age}</td><td className={td}>{fmt(r.all)}人</td><td className={td}>{fmt(r.re)}人</td><td className={td}>{pct(r.re, r.all)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              30代前半で初めて結婚した男性では約12人に1人、40代前半では約5人に1人、40代後半では約3.5人に1人の相手が再婚の女性です。初婚の男性と再婚の女性の結婚は、年齢が上がるほど割合が高くなります。
            </p>
            <p>
              妻の子どもの有無を示す参考値として、IBJ結婚みらい研究所のデータがあります。2025年に初婚の男性と成婚した再婚の女性494人のうち、25.5%（126人）に子どもがいました。同居している方は17.4%、別居している方は8.1%です。結婚相談所の会員のデータであり、結婚した方全体の割合ではありません。
            </p>
            <p className={src}>
              出典：厚生労働省「人口動態統計（確定数）」2025年 上巻 婚姻 <a href={T95_URL} {...ext}>第9.5表</a>・<a href={T99_URL} {...ext}>第9.9表-1</a>（e-Stat）、<a href={LAB_URL} {...ext}>IBJ結婚みらい研究所「データで見る、令和の『再婚力』」</a>（2026年7月2日公開。結婚相談所以外で知り合った方との成婚退会を含む）。いずれも{CHECKED}確認。第9.5表は2025年の全届出、第9.9表-1は同年に結婚生活に入ったものに限るため、件数が異なります。未婚で子どもを産んだ女性の結婚は、「妻が初婚」に含まれます。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>シングルマザーの年齢と、子どもの年齢・人数</h2>
          <div className={bodyCls}>
            <p>
              2025年の国勢調査では、20歳未満の子どもがいる母子世帯は、祖父母などと同居する世帯を含めて81万3,644世帯でした。母の年齢は40代が45.2%を占めます。母の婚姻歴は離別が76.5%、未婚が17.6%、死別が5.8%で、シングルマザーのすべてに離婚歴があるわけではありません。
            </p>
            <p>母の年齢別に、いちばん下の子どもの年齢を整理しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>母の年齢</th><th className={th}>世帯数</th><th className={th}>0〜5歳</th><th className={th}>6〜11歳</th><th className={th}>12〜14歳</th><th className={th}>15〜19歳</th></tr></thead>
                <tbody>
                  {momRows.map((r) => (
                    <tr key={r.age} className={`border-t border-[#E5DCCF] ${r.age === "総数" ? "bg-[#FAF7F2]" : ""}`}>
                      <td className={`${td} whitespace-nowrap`}>{r.age}</td><td className={td}>{fmt(r.t)}</td><td className={td}>{pct(r.a, r.t)}</td><td className={td}>{pct(r.b, r.t)}</td><td className={td}>{pct(r.c, r.t)}</td><td className={td}>{pct(r.d, r.t)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>30代前半</strong>：いちばん下の子が未就学の年齢（0〜5歳）の世帯が約4割、6〜11歳が約5割です。日中の預け先や送迎など、日々の育児の分担が話し合いの中心になります。</li>
              <li><strong>40代前半</strong>：12歳以上が5割を超えます。進学の費用や、子ども本人の意思の確認がより重要になります。</li>
              <li><strong>子どもの人数</strong>：1人が60.0%、2人が30.4%、3人以上が9.7%です。</li>
            </ul>
            <p>
              離婚の統計では、2025年の離婚17万9,073件のうち、親権を行う子（18歳未満）がいる離婚は8万9,922件（50.2%）でした。このうち、妻がすべての子の親権を行う離婚は7万7,856件（86.6%）です。
            </p>
            <p className={src}>
              出典：総務省統計局「令和7年国勢調査 人口等基本集計」<a href={CENSUS_URL} {...ext}>第40-1表</a>（全国・原数値。「母子世帯（子20歳未満・他の世帯員がいる世帯を含む）」。表の20〜24歳などは省略し、総数には含む）、厚生労働省「人口動態統計（確定数）」2025年 上巻 離婚 <a href={DIV_KIDS_URL} {...ext}>第10.9表-1</a>・<a href={DIV_PARENT_URL} {...ext}>第10.10表</a>。いずれも{CHECKED}確認、割合は当サイト算出。<Link href="/knowledge/single-mother/" className={lnk}>シングルマザーの婚活・再婚</Link>のページの119.5万世帯は、2021年の全国ひとり親世帯等調査の推計値で、時点と調査方法が異なります。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>結婚しただけでは親子にならない：養子縁組をする場合としない場合</h2>
          <div className={bodyCls}>
            <p>
              婚姻届によって法律上の関係が生じるのは夫婦です。妻の子と夫が法律上の親子になるには、別に養子縁組の届出をします。縁組は義務ではなく、結婚と同時に行う必要もありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[120px]`}>項目</th><th className={th}>縁組をしない場合</th><th className={th}>縁組をする場合（普通養子縁組）</th><th className={`${th} min-w-[130px]`}>根拠</th></tr></thead>
                <tbody>
                  {adoptRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top"><td className={`${td} font-medium`}>{r.item}</td><td className={td}>{r.no}</td><td className={td}>{r.yes}</td><td className={td}>{r.law}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              縁組をしない場合でも、夫婦は収入などに応じて、結婚生活の費用を分担します（民法第760条）。子どもと暮らす家計を夫婦でどう支えるかは、縁組の有無にかかわらず話し合いが必要です。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">縁組の手続きで確認すること</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>家庭裁判所の許可</strong>：配偶者の子を養子にする場合、原則として不要です（民法第798条ただし書）。養親または養子が外国人の場合は、必要になることがあります。</li>
              <li><strong>子どもの承諾</strong>：15歳未満の子は、親権者などの法定代理人が代わって承諾します（民法第797条）。15歳以上の子は、本人が縁組の当事者になります。</li>
              <li><strong>妻の同意</strong>：結婚後に夫だけが縁組をするときは、妻の同意が必要です（民法第796条）。</li>
              <li><strong>未婚で産んだ子の場合</strong>：夫だけで縁組ができるのは、妻の「嫡出である子」を養子にする場合などです（民法第795条）。未婚で産んだ子は扱いが異なることがあるため、戸籍窓口でご確認ください。</li>
            </ul>
            <p>
              養子縁組は、離婚しても自動的には終わりません。相続や扶養にも長く影響するため、「早く父親になりたい」という気持ちだけで急がず、子どもの理解を待って判断することをおすすめします。相続の割合の計算例は<Link href="/knowledge/saikon-50dai/" className={lnk}>50代の再婚</Link>のページに掲載しています。
            </p>
            <p className={src}>
              出典：<a href={MINPO_URL} {...ext}>民法（e-Gov法令検索）</a>、裁判所「<a href={COURT_ENGUMI_URL} {...ext}>養子縁組許可</a>」「<a href={COURT_UJI_URL} {...ext}>子の氏の変更許可</a>」（いずれも{CHECKED}確認）。表は当サイトが条文を要約したものです。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>2026年4月施行の改正民法で、結婚相手の男性に関係する点</h2>
          <div className={bodyCls}>
            <p>
              父母の離婚後の子の養育に関する改正民法が、2026年4月1日に施行されました。相手の女性の離婚の時期や親権の定め方によって、養子縁組と養育費の扱いが変わります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[130px]`}>項目</th><th className={th}>改正後の内容</th><th className={th}>確認すること</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={`${td} font-medium`}>共同親権</td><td className={td}>離婚の際に、父母の双方または一方を親権者と定める。施行前に単独親権と定めた場合、自動的に共同親権へ変わることはない</td><td className={td}>現在の親権者は誰か。施行後に、家庭裁判所の手続きで親権者が変更される場合もある</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={`${td} font-medium`}>養子縁組の承諾</td><td className={td}>15歳未満の子の縁組は、共同親権の場合、父母が共同で承諾する。意見が対立したときは、子の利益のため特に必要があると認められる場合に限り、家庭裁判所が一方を親権行使者に指定できる</td><td className={td}>共同親権の場合、実父と話し合いができる状況か</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={`${td} font-medium`}>縁組後の親権者</td><td className={td}>養親（夫）と、その配偶者である実親（妻）が親権者となる。他方の実親は親権を失う</td><td className={td}>縁組が実父と子の関係に与える影響を、子どもにどう説明するか</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={`${td} font-medium`}>法定養育費</td><td className={td}>養育費を取り決めずに離婚した場合に請求できる、暫定的な養育費。子1人につき月2万円。施行後に離婚した場合だけが対象</td><td className={td}>離婚の時期と、養育費の取り決めの有無</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              元夫から暴力などの被害を受けた経緯がある場合、連絡や話し合いを急ぐことは母子の安全に関わります。男性が直接連絡を取ろうとせず、相手の女性の意向を確認したうえで、弁護士や公的な窓口に相談する方法を選んでください。
            </p>
            <p className={src}>
              出典：<a href={MOJ_URL} {...ext}>法務省「民法等の一部を改正する法律（父母の離婚後等の子の養育に関する見直し）について」</a>、同ページ掲載の<a href={MOJ_PAMPH_URL} {...ext}>パンフレット</a>・<a href={MOJ_QA_URL} {...ext}>Q＆A形式の解説資料（民法編）</a>・<a href={MOJ_SHOREI_URL} {...ext}>養育費に関する法務省令の概要</a>、民法 第766条の3・第797条・第818条・第819条（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>結婚後の手当・税・健康保険</h2>
          <div className={bodyCls}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[130px]`}>項目</th><th className={th}>結婚後の扱い</th><th className={`${th} min-w-[120px]`}>確認先</th></tr></thead>
                <tbody>
                  {moneyRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top"><td className={`${td} font-medium`}>{r.item}</td><td className={td}>{r.body}</td><td className={td}>{r.ask}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              児童扶養手当は、子ども1人で全部支給の場合、2026年4月からの見込額で月48,050円です。年額では576,600円になります（当サイト算出）。受け取っている額は所得によって異なるため、終了後の家計を、実際の支給額をもとに2人で計算しておくと安心です。
            </p>
            <p>
              婚姻届の前に同居を始めた場合も、事実婚と同様の状態と判断されると、手当の対象外となる可能性があります。届出が遅れないよう、同居の時期を決める段階で市区町村の窓口にご相談ください。
            </p>
            <p className={src}>
              出典：<a href={TEATE_LAW_URL} {...ext}>児童扶養手当法</a> 第3条第3項・第4条第2項、<a href={CFA_TEATE_URL} {...ext}>こども家庭庁「児童扶養手当制度の概要」</a>（2026年4月8日更新の資料）、国税庁「<a href={NTA_FUYO_URL} {...ext}>No.1180 扶養控除</a>」・質疑応答事例「<a href={NTA_CHILD_URL} {...ext}>配偶者の子に係る扶養控除</a>」「<a href={NTA_YOIKU_URL} {...ext}>生計を一にするかどうかの判定（養育費の負担）</a>」、所得税法 第85条第6項、<a href={KENPO_URL} {...ext}>健康保険法</a> 第3条第7項、<a href={NENKIN_URL} {...ext}>日本年金機構「家族を被扶養者にするとき」</a>（いずれも{CHECKED}確認）。国民健康保険には被扶養者の制度がないため、加入の手続きは市区町村にご確認ください。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>元夫との関係：養育費と親子交流</h2>
          <div className={bodyCls}>
            <p>
              2021年の全国ひとり親世帯等調査では、離婚した父親などから養育費を現在も受けている母子世帯は28.1%、父と子の面会交流を現在も行っている母子世帯は30.2%でした。約3割の家庭で、結婚後も子どもと実の父親との交流が続く可能性があります。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>養育費</strong>：母の再婚で自動的に終わるという定めは、民法にはありません。裁判所は、再婚した場合や子どもが進学した場合など、事情の変更があったときに、額の変更を求める調停や審判を申し立てられると案内しています。</li>
              <li><strong>養子縁組をした場合</strong>：夫は養親として子を扶養する立場になります。元夫の養育費が減額または免除されるかどうかは、個別の事情によって判断されます。養育費が続くことを前提に家計を組まないほうが安全です。</li>
              <li><strong>親子交流</strong>：子どもが実の父親と会うことは、新しい家族を否定するものではありません。日程や送迎の方法は、子どもの希望と安全を優先し、母親と相談して決めることが大切です。</li>
            </ul>
            <p className={src}>
              出典：<a href={YOIKU_URL} {...ext}>「令和3年度 全国ひとり親世帯等調査」第106表</a>・<a href={KORYU_URL} {...ext}>第137表</a>（e-Stat。推計値。死別の世帯を除く。調査での名称は「面会交流」）、<a href={COURT_YOIKU_URL} {...ext}>裁判所「養育費請求調停」</a>、民法 第766条・第880条（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>子どもとの関係を築くときに大切なこと</h2>
          <div className={bodyCls}>
            <p>
              子どもを連れて再婚した家族は「ステップファミリー」と呼ばれます。東大阪市の冊子「ステップファミリーサポートぶっく」では、新しいパートナーの存在は子どもにとって複雑な気持ちになるものと説明し、次のような進め方を勧めています。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>準備に時間をかける</strong>：再婚や同居の前に、子どもとの交流を重ねて関係をつくる。</li>
              <li><strong>子どもに分かる言葉で説明する</strong>：再婚を考えていること、転居・転校・名前の変更など、生活がどう変わるかを伝える。</li>
              <li><strong>気持ちに耳を傾ける</strong>：怒りや悲しみも否定せずに聞き、何度も話し合う時間を持つ。</li>
              <li><strong>母親のサポート役から始める</strong>：しばらくは実の親が子育ての中心を担い、パートナーは相談役として少しずつ関係をつくる。</li>
              <li><strong>母と子の時間を残す</strong>：短い時間でも、実の親と子どもだけで過ごす時間を持つ。</li>
            </ul>
            <p>
              同じ冊子は、家族が「この家に慣れてきた」と感じるまでに、少なくとも4〜5年かかるといわれていると紹介しています。期間には家庭による差があります。すぐに打ち解けられなくても、男性や子どものどちらかに問題があるとは限りません。
            </p>
            <p>
              交際の初期には、子どもの名前・学校名・写真を尋ねたり、早く会わせるよう求めたりすることは控えてください。会う時期は母親が子どもの様子を見て判断し、最初は短い時間にとどめる進め方が、子どもの負担を抑えやすいと当サイトでは考えています。
            </p>
            <p>
              結婚後に子どもとの関係や子育てで悩んだときは、児童相談所相談専用ダイヤル（0120-189-783）に相談できます。児童相談所は、虐待に限らず、子どもの福祉に関するさまざまな相談を受け付けています。
            </p>
            <p className={src}>
              出典：<a href={STEP_URL} {...ext}>東大阪市「ステップファミリーサポートぶっく おとな編」（PDF）</a>、<a href={JISO_URL} {...ext}>こども家庭庁「児童相談所虐待対応ダイヤル『189』について」</a>（いずれも{CHECKED}確認）。交際の初期に関する説明は当サイトの見解です。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>結婚前に2人で話し合う項目</h2>
          <div className={bodyCls}>
            <p>ここまでの内容をもとに、当サイトが整理した確認項目です。すべてを一度に決める必要はありません。相手が話しにくい内容は、理由を尋ねすぎずに時期を改めてください。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[130px]`}>項目</th><th className={th}>話し合う内容</th><th className={th}>決め方・相談先</th></tr></thead>
                <tbody>
                  {talkRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top"><td className={`${td} font-medium`}>{r.item}</td><td className={td}>{r.body}</td><td className={td}>{r.ask}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2人の間の子どもについては、2025年の出生動向基本調査に参考となる数字があります。40代の再婚した女性136人のうち、現在の結婚で産んだ子どもの数は、0人が30.1%、1人が36.8%でした。残りの約3割は2人以上です。再婚前に子どもがいたかどうかは区別されていません。
            </p>
            <p>
              法律の相談先が分からない場合は、法テラス・サポートダイヤル（0570-078374。平日9時〜21時、土曜9時〜17時）で、制度や窓口の案内を受けられます。
            </p>
            <p className={src}>
              出典：国立社会保障・人口問題研究所<a href={IPSS_PDF_URL} {...ext}>「第17回出生動向基本調査」結果の概要（PDF）</a>図表13-10（妻が40〜49歳の再婚の夫婦）、<a href={HOUTERASU_URL} {...ext}>法テラス「サポートダイヤル」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>子どものいる女性と出会う方法</h2>
          <div className={bodyCls}>
            <p>
              ひとり親向けのプランには、男性も子どもを育てていることを条件とするものがあります。子どものいない男性が利用できるかどうかを、公式サイトの記載で整理しました。掲載順は、順位や優劣を示すものではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[150px]`}>サービス</th><th className={th}>子どものいる女性に関する記載</th><th className={th}>男性が確認したい点</th><th className={`${th} min-w-[70px]`}>出典</th></tr></thead>
                <tbody>
                  {serviceRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.href ? <Link href={r.href} className={lnk}>{r.name}</Link> : r.name}</td><td className={td}>{r.body}</td><td className={td}>{r.men}</td><td className={td}><a href={r.url} {...ext}>公式</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>結婚相談所</strong>：子どものいる女性との結婚を希望していることを、入会前の面談で伝えてください。子どもの人数・年齢・同居の有無を、どの段階で確認できるかも聞いておくと安心です。</li>
              <li><strong>希望条件の設定</strong>：検索で相手の婚姻歴を「初婚」に限定していると、離婚歴のある女性は表示されません。</li>
              <li><strong>プロフィール</strong>：「子どもが好き」とだけ書くより、平日の帰宅時間、休日の過ごし方、家事の経験など、生活の様子が伝わる内容が役立ちます。</li>
            </ul>
            <p>
              婚活パーティーや自治体の結婚支援センターを含む費用と条件の比較は<Link href="/knowledge/saikon-sagashikata/" className={lnk}>再婚相手の探し方</Link>、離婚歴のある方の成婚率は<Link href="/knowledge/batsuichi/" className={lnk}>バツイチの婚活</Link>のページをご覧ください。
            </p>
            <p className={src}>※各社の記載は{CHECKED}に公式サイトで確認しました。条件は変わることがあるため、ご利用前に公式サイトにて最新情報をご確認ください。記載のない相談所に、子どものいる会員がいないことを示すものではありません。プロフィールと希望条件に関する説明は当サイトの見解です。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li>初婚の男性と、子どものいる女性が結婚した件数（人口動態統計の婚姻の表のうち、本ページで使用したものには、子どもの有無の区分がありません）</li>
            <li>妻の子と養子縁組をした夫の割合</li>
            <li>子どものいる女性と結婚した男性の、離婚率や満足度に関する公的統計</li>
            <li>再婚や養子縁組をした場合に、養育費が減額される割合や金額の一律の基準</li>
          </ul>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/single-mother/" className={pill}>シングルマザーの婚活・再婚</Link>
            <Link href="/knowledge/single-father/" className={pill}>シングルファザーの再婚</Link>
            <Link href="/knowledge/saikon-sagashikata/" className={pill}>再婚相手の探し方</Link>
            <Link href="/knowledge/batsuichi/" className={pill}>バツイチの婚活</Link>
            <Link href="/knowledge/saikon/" className={pill}>離婚後の再婚</Link>
            <Link href="/knowledge/saikon-50dai/" className={pill}>50代の再婚</Link>
            <Link href="/knowledge/shibetsu-saikon/" className={pill}>死別後の再婚</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
          </div>
        </section>

        <section className={sec}>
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

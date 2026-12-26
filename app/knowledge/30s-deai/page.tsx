import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「30代 出会いの場」「30代 出会いがない」。30代が実際に相手と知り合ったきっかけ（公的統計）と、6つの出会いの場の条件・費用の比較。
// すべて 2026-12-17 に当サイトが直接取得して確認。
// 書き分け：30代向けの相談所選びは /compare/30s/、出会った年齢の分布は /knowledge/deai-nenrei/、30歳の未婚率・独身の理由は /knowledge/30sai/、
// 趣味コンの参加費は /knowledge/shumi/、コミュニティは /knowledge/community/、自治体システムの一覧と停止状況は /knowledge/ai-konkatsu-jichitai/。
//
// ■ 第16回出生動向基本調査（2021年6月）
// ・独身者調査 表2-2-1「男女・年齢別、交際相手と知り合ったきっかけ別、未婚者数」e-Stat statInfId=000040094913（fileKind=1・cp932）
//   対象は友人／恋人として交際している異性がいる、または婚約者がいる18歳以上50歳未満の未婚者。
//   30～34歳＋35～39歳の度数を合算し、不詳を含む総数（男性147・女性181・計328）で割った。20代は20～24歳＋25～29歳（886）。
//   30代計：職場101・友人69・ネット42・街なか24・結婚相談所20・学校14・サークル14・その他8・アルバイト4・幼なじみ2・見合い1・不詳29＝328。
// ・報告書 図表5-2-4 houkokuFigure5_2_4.csv（妻が夫と知り合った年齢別、知り合ったきっかけ）
//   第16回a（結婚が2015年7月～2018年6月）とb（2018年7月～2021年6月）の度数を合算。30～34歳101・35歳以上64・計165、30歳未満695。
//   30歳以上：友人50・見合い結婚45・職場28・ネット20・街なか10・サークル5・その他3・アルバイト2・幼なじみ2＝165。「35歳以上」は40歳以上を含む。
// ■ 第17回（2025年6月）図表2-1・2-2 の CSV：30～34歳の未婚者（男性405・女性343）。交際相手なし＝望む＋望まない＋希望不詳 男性(142+163+26)/405=81.7・女性(84+137+19)/343=70.0。
//   図表5-3 CSV：ネット 115/570=20.2%。年齢別のきっかけは第17回では公表を確認できず。
// ■ こども家庭庁 令和6年度「若者のライフデザインや出会いに関する意識調査」最終報告サマリ（2024年7月実施）Q43（資料15頁）・Q45（17頁）・SQ6（20頁）の「30代社会人（未婚）」の行。
// ■ リクルートブライダル総研「婚活実態調査2024」報告書 p.8・p.10（30代、恋愛もしくは結婚意向がある恋人のいない独身者）。
//
// ■ オトコン（https://www.otocon.jp/search 1～24ページ、申込受付中の全463件・12/18～2/21）→ otocon-463.csv
//   男女それぞれの参加条件（下限・上限の年齢）に30～39歳の各年齢が入る件数を数えた。男性32歳の205件は公式の絞り込み結果（205件）と一致。
// ■ IBJ Matching（こだわり条件「30代限定」・関東・空席あり、全171件・12/18～1/31）→ ibj-30s.csv
//   通常価格の表示がある企画は通常価格、ない企画は表示価格。男性3,000～6,900（中央値5,400）・女性0～3,500（中央値2,000）。171件すべてで男性＞女性。
//   一覧は随時変わるため、再取得では一致しない。
//
// ■ 費用の計算（costRows）。3か月／1年
//   Pairs 男性（Web）9,100／20,100、ブライダルネット 9,900／24,000、TOKYOふたりSTORY 11,000（2年有効）、恋たま 16,000（2年有効）
//   パーティー 月1回：男性5,400×3＝16,200・×12＝64,800、女性2,000×3＝6,000・×12＝24,000
//   オーネット アクティブ 99,000＋13,200×3＝138,600、＋13,200×12＝257,400（交際サポート料27,500・成婚料220,000は別）
//   パートナーエージェント オンラインコース 33,000＋66,000＋14,300×3＝141,900、＋14,300×12＝270,600（成婚料220,000は別）

const CHECKED = "2026年12月17日";
const ES_SINGLE_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040094913";
const JN16_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_16/db_16HoukokuBaseData.html";
const JN16_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou16/JNFS16_Report04.pdf";
const JN17_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const CFA_URL =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/3e9fd515-d6c1-416c-86d9-6df71d5213b1/eb02aed7/20241118_councils_lifedesign-wg_3e9fd515_05.pdf";
const RECRUIT_URL = "https://souken.zexy.net/data/konkatsu/konkatsu2024_document.pdf";
const OTO_URL = "https://www.otocon.jp/search";
const PP_URL =
  "https://www.partyparty.jp/party_detail_search/search?member_party_detail_search%5Bopposite_hope%5D%5B%5D=109";
const PP_QA_URL = "https://www.partyparty.jp/qa";
const PAIRS_URL = "https://www.pairs.lv/price/";
const PAIRS_SAFE_URL = "https://pairs.lv/static/safety_guide";
const BN_URL = "https://www.bridalnet.co.jp/price/";
const BN_POLICY_URL = "https://www.bridalnet.co.jp/policy/";
const TOKYO_URL = "https://www.futari-story.metro.tokyo.lg.jp/ai-matching/";
const KOITAMA_URL = "https://www.koitama.jp/term/";
const KOITAMA_TOP_URL = "https://www.koitama.jp/";
const ONET_URL = "https://onet.co.jp/service/entry/";
const ONET_QA_URL = "https://onet.co.jp/service/qa/";
const PA_URL = "https://www.p-a.jp/guide/course/";
const PA_TOP_URL = "https://www.p-a.jp/";
const TG_SAFE_URL = "https://tunagate.com/articles/rules/rules-and-guidelines/03a19f53";
const TG_URL = "https://tunagate.com/welcome";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 度数。single＝30代未婚者（交際相手あり）、wife＝30歳以上で夫と知り合った妻
const SINGLE_M = 147;
const SINGLE_F = 181;
const SINGLE_30 = 328;
const SINGLE_20 = 886;
const WIFE_30 = 165;
const singleRows = [
  { item: "職場や仕事の関係で", m: 42, f: 59, t20: 125 },
  { item: "友人や兄弟姉妹を通じて", m: 34, f: 35, t20: 133 },
  { item: "ネット（インターネット）で", m: 16, f: 26, t20: 141 },
  { item: "街なかや旅先で", m: 16, f: 8, t20: 28 },
  { item: "結婚相談所で", m: 7, f: 13, t20: 7 },
  { item: "学校以外のサークル・クラブ・習いごとで", m: 8, f: 6, t20: 54 },
  { item: "学校で", m: 5, f: 9, t20: 250 },
];
const wifeRows = [
  { item: "友人・兄弟姉妹を通じて", a: 31, b: 19, u: 176 },
  { item: "見合い結婚（見合い・結婚相談所）", a: 21, b: 24, u: 32 },
  { item: "職場や仕事で", a: 17, b: 11, u: 186 },
  { item: "ネットで", a: 15, b: 5, u: 63 },
  { item: "街なかや旅先で", a: 7, b: 3, u: 37 },
  { item: "サークル・クラブ・習いごとで", a: 4, b: 1, u: 35 },
];
const rate = (n: number, d: number) => `${((n / d) * 100).toFixed(1)}%`;

// オトコン 463件のうち、その年齢が参加条件に入る件数
const OTO_ALL = 463;
const ageRows = [
  { age: 30, m: 187, f: 238 },
  { age: 31, m: 184, f: 230 },
  { age: 32, m: 205, f: 255 },
  { age: 33, m: 208, f: 236 },
  { age: 34, m: 175, f: 195 },
  { age: 35, m: 176, f: 204 },
  { age: 36, m: 166, f: 185 },
  { age: 37, m: 171, f: 164 },
  { age: 38, m: 129, f: 144 },
  { age: 39, m: 110, f: 136 },
];

const costRows = [
  {
    place: "職場・友人の紹介",
    name: "—",
    cond: "条件なし",
    three: "0円",
    year: "0円",
    extra: "食事代などの実費",
    links: [],
  },
  {
    place: "マッチングアプリ・婚活サイト",
    name: "Pairs",
    cond: "独身のみ",
    three: "男性9,100円・女性0円",
    year: "男性20,100円・女性0円",
    extra: "Web購入の料金。オプションは別",
    links: [
      { label: "料金", url: PAIRS_URL },
      { label: "安全の案内", url: PAIRS_SAFE_URL },
    ],
  },
  {
    place: "マッチングアプリ・婚活サイト",
    name: "ブライダルネット",
    cond: "20歳以上の独身。独身証明書は任意提出",
    three: "男女とも9,900円",
    year: "男女とも24,000円",
    extra: "公式サイトの掲載料金。アプリ内決済は別料金",
    links: [
      { label: "料金", url: BN_URL },
      { label: "会員規約", url: BN_POLICY_URL },
    ],
  },
  {
    place: "婚活パーティー",
    name: "IBJ Matching（月1回参加）",
    cond: "18歳以上の独身で、企画ごとの年齢条件を満たす方。身分証で年齢を確認",
    three: "男性16,200円・女性6,000円",
    year: "男性64,800円・女性24,000円",
    extra: "「30代限定」171件の参加費の中央値（男性5,400円・女性2,000円）で計算",
    links: [
      { label: "30代限定の一覧", url: PP_URL },
      { label: "よくあるご質問", url: PP_QA_URL },
    ],
  },
  {
    place: "自治体の結婚支援",
    name: "TOKYOふたりSTORY AIマッチング",
    cond: "18歳以上の独身で、都内に在住・在勤・在学の方。独身証明書・年収の書類が必要",
    three: "11,000円",
    year: "11,000円",
    extra: "登録は2年間有効",
    links: [{ label: "公式", url: TOKYO_URL }],
  },
  {
    place: "自治体の結婚支援",
    name: "恋たま（埼玉県）",
    cond: "20歳以上の独身で、県内に在住・在勤または移住をお考えの方。独身証明書・年収の書類が必要",
    three: "16,000円",
    year: "16,000円",
    extra: "2年間有効。お住まいの市町村や勤務先が会員の場合は11,000円",
    links: [
      { label: "入会金・条件", url: KOITAMA_URL },
      { label: "ご利用の流れ", url: "https://www.koitama.jp/flow/" },
    ],
  },
  {
    place: "結婚相談所",
    name: "オーネット（アクティブプラン）",
    cond: "20歳以上の独身。独身証明書が必須。男性は定職に就いている方",
    three: "138,600円",
    year: "257,400円",
    extra: "会員どうしで本交際に進むと交際サポート料27,500円、IBJ会員と成婚すると成婚料220,000円",
    links: [
      { label: "料金", url: ONET_URL },
      { label: "Q&A", url: ONET_QA_URL },
    ],
  },
  {
    place: "結婚相談所",
    name: "パートナーエージェント（オンラインコース）",
    cond: "20歳以上の独身。独身証明書が必要。男性は安定した収入がある方",
    three: "141,900円",
    year: "270,600円",
    extra: "成婚時に成婚料220,000円",
    links: [
      { label: "コースと料金", url: PA_URL },
      { label: "入会資格", url: PA_TOP_URL },
    ],
  },
];

const fitRows = [
  {
    place: "職場・友人の紹介",
    fit: "相手の人柄を知ったうえで交際を始めたい方",
    care: "紹介を頼める相手がいることが前提。結婚の希望は自分で確かめる必要がある",
  },
  {
    place: "マッチングアプリ・婚活サイト",
    fit: "費用を抑え、平日の夜などの空き時間に探したい方",
    care: "独身証明書の提出が任意のサービスがある。結婚の時期の希望はプロフィールとメッセージで確認する",
  },
  {
    place: "婚活パーティー",
    fit: "文章のやり取りより、先に会って話したい方",
    care: "企画ごとに年齢の条件がある。30代後半は、参加できる企画を先に確かめる",
  },
  {
    place: "自治体の結婚支援",
    fit: "独身証明のある相手を、費用を抑えて探したい方",
    care: "在住・在勤などの条件がある。県により、12月からシステムを停止している",
  },
  {
    place: "結婚相談所",
    fit: "1年以内など、結婚の時期を決めて活動したい方",
    care: "ほかの方法より費用が高い。入会金・月会費のほか、成婚料の条件を確認する",
  },
  {
    place: "サークル・習いごと",
    fit: "交際を急がず、人とのつながりを増やしたい方",
    care: "恋活・婚活を目的とした募集を禁止しているサービスがある",
  },
];

const TITLE = "30代の出会いの場6つを比較｜きっかけは職場30.8%・友人21.0%、1年の費用は0円〜27万円台";
const DESCRIPTION =
  "30代の未婚者が交際相手と知り合ったきっかけは職場30.8%、友人の紹介21.0%、ネット12.8%です（出生動向基本調査を当サイトが集計）。アプリ・婚活パーティー・自治体・結婚相談所など6つの場の参加条件と1年の費用を、公式情報で比較しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/30s-deai/" },
};

const faqs = [
  {
    q: "30代はどこで相手と出会っていますか？",
    a: "第16回出生動向基本調査（2021年）を当サイトが集計したところ、交際相手がいる30代の未婚者では、職場や仕事の関係が30.8%で最も多く、友人や兄弟姉妹を通じてが21.0%、ネットが12.8%でした。30歳以上で夫と知り合って結婚した妻に限ると、友人・兄弟姉妹を通じてが30.3%、見合い・結婚相談所が27.3%、職場が17.0%です。",
  },
  {
    q: "30代で出会いがないのは珍しいことですか？",
    a: "珍しいことではありません。第17回出生動向基本調査（2025年）では、30〜34歳の未婚者のうち、恋人・婚約者・異性の友人のいずれもいない人は男性81.7%・女性70.0%でした（当サイトによる計算）。こども家庭庁の2024年の調査でも、未婚の30代社会人の34.1%が、結婚へのハードルとして「そもそも出会いの場所・機会がないこと」を挙げています。",
  },
  {
    q: "30代後半でも婚活パーティーに参加できますか？",
    a: "参加できますが、選べる企画は30代前半より少なくなります。当サイトが2026年12月17日にオトコンの受付中463件を集計したところ、年齢の条件に合う企画は33歳で男性208件・女性236件、39歳で男性110件・女性136件でした。40代前半まで含む企画もあるため、申し込みの前に企画ごとの条件をご確認ください。",
  },
  {
    q: "費用をかけずに出会う方法はありますか？",
    a: "友人や職場の紹介は、会費がかかりません。有料のサービスでは、Pairsの基本機能は女性が無料、男性は3か月9,100円（Web購入）です。独身証明書の提出が必要なサービスの例では、東京都のAIマッチングシステムが2年間有効で11,000円です。いずれも2026年12月17日に公式サイトで確認した金額です。",
  },
  {
    q: "30代向けの割引がある結婚相談所はありますか？",
    a: "パートナーエージェントに「30歳・31歳応援割プラン」があり、初期費用が11,000円、月会費が1,100円の割引になります（コミットメントコースは対象外）。一方、オーネットの「20代割」や、埼玉県の恋たまの利用登録料無料キャンペーンは20代限定です。条件は変わることがあるため、入会前に公式サイトでご確認ください。",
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
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/30s-deai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "30代の出会いの場", item: "https://mu-su-bi-ba.com/knowledge/30s-deai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const sec = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function Knowledge30sDeai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "30代の出会いの場" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          30代の出会いの場6つを比較｜知り合ったきっかけの統計と、参加条件・1年の費用
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（統計は国立社会保障・人口問題研究所、こども家庭庁、リクルートブライダル総研の公表資料、各サービスの条件と料金は公式サイトで同日に確認。30代の合算・割合・中央値・1年の費用は当サイトの計算）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />30代の出会いは職場と友人の紹介が中心で、結婚した人では見合い・結婚相談所も多くなります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>交際相手がいる30代の未婚者</strong>が知り合ったきっかけは、<strong>職場30.8%・友人や兄弟姉妹21.0%・ネット12.8%</strong>の順です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>30歳以上で夫と知り合い結婚した妻</strong>では、友人・兄弟姉妹30.3%に次いで、<strong>見合い・結婚相談所が27.3%</strong>です。30歳未満で知り合った妻の4.6%を大きく上回ります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>1年の費用</strong>は、アプリのPairsが男性20,100円・女性0円、東京都のAIマッチングが11,000円、結婚相談所が25万〜27万円台（成婚料を除く）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>職場や友人の紹介に心当たりがない場合</strong>は、費用を抑えるならアプリか自治体、結婚の時期を決めているなら結婚相談所が候補です。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>30代が交際相手・結婚相手と知り合ったきっかけ</h2>
          <div className={bodyCls}>
            <p>
              国立社会保障・人口問題研究所の第16回出生動向基本調査（2021年）には、年齢別の集計表があります。30〜34歳と35〜39歳を当サイトで合算したところ、交際相手がいる30代の未婚者のきっかけは次のとおりでした。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-xs text-[#2C2C2C]/60 pb-2">交際相手（異性の友人・恋人・婚約者）と知り合ったきっかけ（未婚者・2021年）</caption>
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>きっかけ</th>
                    <th className={th}>30代計</th>
                    <th className={th}>30代男性</th>
                    <th className={th}>30代女性</th>
                    <th className={th}>（参考）20代計</th>
                  </tr>
                </thead>
                <tbody>
                  {singleRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]">
                      <td className={cell}>{r.item}</td>
                      <td className={td}><strong>{rate(r.m + r.f, SINGLE_30)}</strong></td>
                      <td className={td}>{rate(r.m, SINGLE_M)}</td>
                      <td className={td}>{rate(r.f, SINGLE_F)}</td>
                      <td className={td}>{rate(r.t20, SINGLE_20)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20代で最も多い「学校で」（28.2%）は、30代では4.3%まで下がります。代わりに職場が14.1%から30.8%へ上がり、結婚相談所も0.8%から6.1%になります。友人や兄弟姉妹の紹介も15.0%から21.0%に上がります。一方、ネットは15.9%から12.8%へ下がります。
            </p>
            <p>
              結婚に至った夫婦では、順位が変わります。次の表は、夫と知り合ったときの妻の年齢別に、きっかけをまとめたものです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-xs text-[#2C2C2C]/60 pb-2">結婚した夫婦が知り合ったきっかけ（妻が夫と知り合った年齢別・2015年7月〜2021年6月の結婚）</caption>
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>きっかけ</th>
                    <th className={th}>30歳以上（計）</th>
                    <th className={th}>30〜34歳</th>
                    <th className={th}>35歳以上</th>
                    <th className={th}>（参考）30歳未満</th>
                  </tr>
                </thead>
                <tbody>
                  {wifeRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]">
                      <td className={cell}>{r.item}</td>
                      <td className={td}><strong>{rate(r.a + r.b, WIFE_30)}</strong></td>
                      <td className={td}>{rate(r.a, 101)}</td>
                      <td className={td}>{rate(r.b, 64)}</td>
                      <td className={td}>{rate(r.u, 695)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              35歳以上で知り合った妻では、見合い・結婚相談所が37.5%で最も多くなります。ただし、30〜34歳は101組、35歳以上は64組と少なく、割合には幅があります。「35歳以上」には40歳以上も含まれます。
            </p>
            <p>
              また、どちらも2021年までの集計です。2025年の第17回調査では、過去5年間に結婚した夫婦全体でネットがきっかけの割合が20.2%に上がっています（第16回は11.0%）。年齢別の内訳は公表を確認できていませんが、現在の30代でもネットの割合が上の表より高くなっている可能性があります。出会った年齢の分布は<Link href="/knowledge/deai-nenrei/" className={linkCls}>結婚相手と出会う年齢</Link>のページでご紹介しています。
            </p>
            <p className={src}>
              出典：<a href={ES_SINGLE_URL} {...ext}>e-Stat 第16回出生動向基本調査 独身者調査 表2-2-1</a>（30代328人・20代886人。割合の分母には不詳を含む）、<a href={JN16_DATA_URL} {...ext}>同 報告書グラフデータ 図表5-2-4</a>（2021a・2021bの度数を合算）、期間の定義は<a href={JN16_PDF_URL} {...ext}>報告書 第Ⅱ部</a>、<a href={JN17_DATA_URL} {...ext}>第17回 図表5-3</a>（{CHECKED}確認）。合算と割合は当サイトの計算。件数の少ない項目は省略しています。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>30代の出会いの場6つの参加条件と費用</h2>
          <div className={bodyCls}>
            <p>
              公式サイトで確認した料金をもとに、3か月と1年の費用を同じ条件で計算しました。サークル・習いごとは費用の幅が大きいため、表の後でご説明します。金額は税込です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>出会いの場</th>
                    <th className={th}>確認したサービス</th>
                    <th className={th}>参加条件</th>
                    <th className={th}>3か月</th>
                    <th className={th}>1年</th>
                    <th className={th}>備考</th>
                  </tr>
                </thead>
                <tbody>
                  {costRows.map((r) => (
                    <tr key={r.place + r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.place}</td>
                      <td className={cell}>
                        {r.name}
                        {r.links.map((l) => (
                          <span key={l.url} className="block text-xs"><a href={l.url} {...ext}>{l.label}</a></span>
                        ))}
                      </td>
                      <td className={cell}>{r.cond}</td>
                      <td className={cell}>{r.three}</td>
                      <td className={cell}><strong>{r.year}</strong></td>
                      <td className={cell}>{r.extra}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              結婚相談所の費用は入会時にまとまってかかるため、3か月でも14万円前後になります。一方、アプリ・婚活サイトと自治体は、1年続けても2万円台までに収まります。比較する際は、担当者の支援の有無と、独身・年収などの書類確認の範囲もあわせてご確認ください。
            </p>
            <p>
              自治体の結婚支援は、2026年12月から複数の県でマッチングシステムが停止しています。表の東京都と埼玉県は、12月17日に確認した公式サイトに停止の告知はありませんでした。ほかの県の状況は<Link href="/knowledge/ai-konkatsu-jichitai/" className={linkCls}>自治体のAI婚活</Link>のページをご覧ください。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">サークル・習いごとは、利用目的の決まりを先に確認します</h3>
            <p>
              社会人サークルの募集サイト「つなげーと」は、登録が無料で、チケットは約1,000円以下のものが多いと案内しています。月1回の参加なら、1年で12,000円以内が目安です。ただし、同サイトは共通の趣味の仲間づくりに特化しており、男女の出会い・恋活・婚活を目的とするイベントやサークルの募集を禁止しています。結婚相手を探す場としてではなく、人とのつながりを広げる場としての利用が適しています。婚活を目的とした集まりは<Link href="/knowledge/community/" className={linkCls}>婚活コミュニティの種類</Link>、趣味で選ぶパーティーは<Link href="/knowledge/shumi/" className={linkCls}>趣味と婚活</Link>のページでご紹介しています。
            </p>
            <p className={src}>
              出典：表内の各公式ページ、<a href={KOITAMA_TOP_URL} {...ext}>恋たま公式サイト</a>、つなげーと<a href={TG_URL} {...ext}>サービス案内</a>・<a href={TG_SAFE_URL} {...ext}>安心・安全への取り組み</a>（{CHECKED}確認）。計算式は、オーネットが入会時99,000円＋月会費13,200円×月数、パートナーエージェントが登録料33,000円＋初期費用66,000円＋月会費14,300円×月数です。パーティーの交通費などは含みません。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>30代が参加できる婚活パーティーの数（463件を年齢別に集計）</h2>
          <div className={bodyCls}>
            <p>
              婚活パーティーには、企画ごとに男女別の年齢条件があります。タメニー株式会社が運営する「オトコン」で、12月18日から2月21日までの受付中の全463件について、30〜39歳の各年齢で参加できる企画を数えました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[440px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>年齢</th>
                    <th className={th}>男性が参加できる企画</th>
                    <th className={th}>女性が参加できる企画</th>
                  </tr>
                </thead>
                <tbody>
                  {ageRows.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]">
                      <td className={td}>{r.age}歳</td>
                      <td className={td}>{r.m}件（{rate(r.m, OTO_ALL)}）</td>
                      <td className={td}>{r.f}件（{rate(r.f, OTO_ALL)}）</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              最も多いのは男性33歳の208件、女性32歳の255件です。38歳から減り、39歳では男性110件・女性136件になります。37歳を上限とする企画が、男性42件・女性41件あるためです。男性は40歳になると137件、女性は158件に増えるため、38〜39歳の方は「40代前半まで」の企画もあわせて探すと選択肢が広がります。
            </p>
            <p>
              参加費は、IBJ Matchingの「30代限定」の企画（関東・171件、12月18日〜1月31日）で集計しました。早割などを除く中央値は<strong>男性5,400円・女性2,000円</strong>、範囲は男性3,000円〜6,900円、女性0円〜3,500円です。171件すべてで、男性の参加費が女性より高く設定されていました。サービスの詳細は<Link href="/review/ibj-matching/" className={linkCls}>IBJ Matching</Link>のページでご紹介しています。
            </p>
            <p className={src}>
              出典：<a href={OTO_URL} {...ext}>オトコン「パーティーをさがす」</a>、<a href={PP_URL} {...ext}>IBJ Matching 検索結果（30代限定）</a>（いずれも{CHECKED}に取得し、当サイトが集計）。オトコンの件数には、残席が少ない企画やキャンセル待ちの企画を含みます。一覧は日々変わります。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>「本当に出会いがない」と感じる30代の状況</h2>
          <div className={bodyCls}>
            <p>
              第17回出生動向基本調査（2025年）では、30〜34歳の未婚者のうち、恋人・婚約者・異性の友人のいずれもいない人は<strong>男性81.7%・女性70.0%</strong>でした。未婚者全体に占める割合では、交際相手がおらず交際を望む人が男性35.1%・女性24.5%、望まない人が男性40.2%・女性39.9%です。30代で出会いがないと感じることは、少数の人に限った悩みではありません。
            </p>
            <p>こども家庭庁が2024年7月に実施した調査では、未婚の30代社会人について次の結果が公表されています。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>結婚へのハードルとして「そもそも出会いの場所・機会がないこと」を挙げた人は<strong>34.1%</strong>で、項目の中で最も高い割合です（6,682人、複数回答）。</li>
              <li>出会いの機会がなかった理由は、「自分に自信がないから」63.3%、「自分から積極的にアプローチすることが得意ではないから」53.1%、「人が集まる場が苦手だから」49.0%の順です。「身近に同世代の異性がいないから」は33.5%、「交際相手を紹介してもらえる友人・知人がいないから」は29.7%でした（2,194人、複数回答）。</li>
              <li>結婚したいと考え、交際相手がいない人のうち、結婚も視野に入れた相手を見つけるための行動を「全く行動していない」人は<strong>54.5%</strong>です（3,470人）。</li>
            </ul>
            <p>
              環境よりも、自信や苦手意識を理由に挙げる人が多い結果です。大人数の場が苦手な方は、1対1で会う形のアプリ・自治体のマッチング・結婚相談所から始める方法があります。自分から声をかけることが苦手な方には、担当者が日程の調整や交際の相談を支援する結婚相談所が選択肢になります。
            </p>
            <p>
              実際に利用した人の割合は、リクルートブライダル総研の「婚活実態調査2024」で確認できます。恋愛または結婚の意向があり恋人がいない30代の独身者のうち、婚活サービスの利用経験がある人は男性26.1%・女性36.3%でした。内訳は、アプリなどのネット系が男性22.6%・女性29.5%、婚活パーティー・イベントが男性6.8%・女性15.2%、結婚相談所が男性5.6%・女性6.5%です（複数回答）。
            </p>
            <p>
              30歳前後の未婚率や、独身でいる理由の統計は<Link href="/knowledge/30sai/" className={linkCls}>30歳で結婚できないと感じたら</Link>のページで整理しています。
            </p>
            <p className={src}>
              出典：<a href={JN17_DATA_URL} {...ext}>第17回出生動向基本調査 グラフデータ 図表2-2</a>（交際相手なしの3区分を当サイトが合計）、<a href={CFA_URL} {...ext}>こども家庭庁「若者のライフデザインや出会いに関する意識調査」最終報告サマリ</a> 15・17・20頁、<a href={RECRUIT_URL} {...ext}>リクルートブライダル総研「婚活実態調査2024」報告書</a> 8・10頁（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>30代の出会いの場の選び方</h2>
          <div className={bodyCls}>
            <p>ここまでの条件と費用をもとに、当サイトが向いている方と注意点を整理しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>出会いの場</th>
                    <th className={th}>向いている方</th>
                    <th className={th}>注意点</th>
                  </tr>
                </thead>
                <tbody>
                  {fitRows.map((r) => (
                    <tr key={r.place} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.place}</td>
                      <td className={cell}>{r.fit}</td>
                      <td className={cell}>{r.care}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>始める順序に迷う場合は、次の3点を先に決めておくと候補を絞りやすくなります。</p>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>結婚の時期</strong>：1年以内など期限がある場合は、全員に独身証明書の提出を求める結婚相談所や自治体のサービスを優先します。</li>
              <li><strong>1年の予算</strong>：3万円までならアプリ・婚活サイトか自治体、月1回のパーティーなら男性6万円台・女性2万円台、担当者の支援を受けるなら25万円以上と成婚料が目安です。</li>
              <li><strong>見直しの時期</strong>：3か月の費用で一度区切り、会えた人数を確認します。会う機会が増えない場合は、別の方法を加えることをご検討ください。</li>
            </ol>
            <p>
              30代の割引は、20代向けほど多くありません。オーネットの「20代割」や、恋たまの利用登録料無料キャンペーンは20代限定です。パートナーエージェントには「30歳・31歳応援割プラン」があり、初期費用が11,000円、月会費が1,100円の割引になります（コミットメントコースは対象外）。結婚相談所を候補にする場合は、<Link href="/compare/30s/" className={linkCls}>30代の結婚相談所の比較</Link>と<Link href="/knowledge/cost/" className={linkCls}>結婚相談所の費用</Link>のページをあわせてご覧ください。
            </p>
            <p className={src}>
              出典：<a href={PA_URL} {...ext}>パートナーエージェント「コースと料金」</a>、<a href={ONET_URL} {...ext}>オーネット「料金・プラン」</a>、<a href={KOITAMA_TOP_URL} {...ext}>恋たま「お知らせ」</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>2025年の第17回出生動向基本調査における、年齢別の知り合ったきっかけ（公表されたグラフデータは全年齢の合計のみ）</li>
              <li>夫が30代で知り合った場合の、職場・友人などの詳しいきっかけの内訳</li>
              <li>30代に限った、出会いの場ごとの交際・結婚に至る割合を同じ基準で比べた公的統計</li>
              <li>オトコンの各企画の参加費の一覧（検索結果に表示がないため、参加費の集計はIBJ Matchingのみ）</li>
            </ul>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所の比較</Link>
            <Link href="/knowledge/30sai/" className={pill}>30歳で結婚できないと感じたら</Link>
            <Link href="/knowledge/deai-nenrei/" className={pill}>結婚相手と出会う年齢</Link>
            <Link href="/knowledge/omiai-30dai/" className={pill}>30代のお見合いの件数・期間・費用</Link>
            <Link href="/knowledge/miai-renai/" className={pill}>お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/knowledge/community/" className={pill}>婚活コミュニティの種類と独身確認</Link>
            <Link href="/knowledge/shumi/" className={pill}>趣味と婚活</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/knowledge/kekkonsoudanjo-toha/" className={pill}>結婚相談所とは</Link>
            <Link href="/review/onet/" className={pill}>オーネット</Link>
            <Link href="/review/partner-agent/" className={pill}>パートナーエージェント</Link>
            <Link href="/knowledge/20s-deai/" className={pill}>20代で出会いがない人の割合ときっかけ</Link>
            <Link href="/knowledge/deai-tokyo/" className={pill}>東京で出会いがない人へ</Link>
            <Link href="/knowledge/koujou/" className={pill}>工場勤務で出会いがない理由</Link>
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

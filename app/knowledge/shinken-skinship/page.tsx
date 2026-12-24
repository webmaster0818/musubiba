import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 結婚相談所の仮交際・真剣交際で、手をつなぐ・キスがどこまで認められているかを、公式ルール4件（IBJ・NNR・naco-do・Mariage）と
// 結婚相談所17社の公式コラムで 2026-12-25 に当サイトが直接取得して確認したもの（推測で埋めていない）。
// 婚前交渉・宿泊の規約の比較（19件）は /knowledge/konzen-kosho/ にあるため繰り返さず、本ページは手つなぎ・キスの扱いと同意、断り方を扱う。
// 原本は /tmp/kw1225n2-mu/shinken-skinship/raw/、分類は scripts/rows.py（rows.csv）、集計結果は counts.txt。
//
// ■ 公式ルール（ruleRows の4件）
// ・IBJ ルール＆マナー https://www.ibjapan.com/success/manners/ 〈初デート〉〈交際期間中の禁止事項〉
//   よくある質問 https://www.ibjapan.com/faq/ 〈成婚料は、どのタイミングでかかりますか？〉
//   コラム https://www.ibjapan.com/marriage/p_7720/ 〈宿泊を伴う旅行や過度なスキンシップは禁止〉
// ・NNR 手引き（男性用・女性用）https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf ／ guidance_female.pdf 〈交際開始（仮交際）〉〈交際期間の注意事項〉〈ご成婚〉
// ・naco-do 利用規約 https://naco-do.com/tos 第8条(12)（2026年10月22日改定。headless で取得）
// ・Mariage（いわき市・BIU加盟）https://www.mariage-biu.com/blog_list/1141/ （2024年7月5日。〈成婚条件〉）
// ■ 相談所のコラム（agencyRows の17社）：URL は各行の docs。IBJ のルールを解説する相談所が中心で、無作為抽出ではない。
// ・ツヴァイは curl が403のため headless で取得。エン婚活エージェントの同種のコラムはサービス停止中で取得できず、対象に入れていない。
// ■ 公的情報
// ・内閣府「令和5年度 男女間における暴力に関する調査」概要 r05danjokan-gaiyo.pdf、報告書 r05danjokan-5.pdf（図3-1-1・図3-1-5）、r05danjokan-7.pdf（図5-1-1・5-2-1・5-6-1）
// ・法務省「性犯罪関係の法改正等 Q＆A」https://www.moj.go.jp/keiji1/keiji12_00200.html A5・A6・A11
// ・#8891 https://www.gender.go.jp/policy/no_violence/seibouryoku/consult.html ／ #8103 https://www.npa.go.jp/higaisya/seihanzai/seihanzai.html・令和7年版 犯罪被害者白書 資料9
// ■ 確認できなかったこと
// ・BIU本部・良縁ネット・TMS の公開ページで、手をつなぐ・キスに関する定めを確認できず
// ・ナレソメ予備校のコラムにある「仮交際で手をつなぐ人が半数以上、真剣交際中にキスまで進む人が7割」は、出典とされた記事の本文に人数・時期・設問が見当たらないため掲載していない

const CHECKED = "2026年12月25日";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners/";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const IBJ_SHINKEN_URL = "https://www.ibjapan.com/marriage/p_7720/";
const NNR_M_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";
const NNR_F_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";
const NACODO_TOS_URL = "https://naco-do.com/tos";
const MARIAGE_URL = "https://www.mariage-biu.com/blog_list/1141/";
const ENSHARE_URL = "https://www.konkatsu-enshare.com/physical-intimacy-in-serious-relationships/";
const ENSHARE_TE_URL = "https://www.konkatsu-enshare.com/holding-hands/";
const WEALSMA_URL = "https://www.wealsma.com/konkatu-knowledge/15581/";
const WEALSMA_KARI_URL = "https://www.wealsma.com/basic/12233/";
const ZWEI_URL = "https://www.zwei.com/blog/5041-2/";
const PIAHAPI_URL = "https://piahapi.piary.jp/b20260728/";
const SUNMARIE_URL = "https://www.sunmarie.co.jp/blog/konkatsu-blog-190712-1/";
const FOLLI_TE_URL = "https://folli.jp/konkatsu-dictionary/22222/";
const INNOCENT_TE_URL = "https://innocent-bridal.com/archives/8213";
const OMOTESANDO_URL = "https://omotesando-club-soudan.com/hand/";
const CAO_GAIYO_URL = "https://www.gender.go.jp/policy/no_violence/e-vaw/chousa/pdf/r05danjokan-gaiyo.pdf";
const CAO_DATING_URL = "https://www.gender.go.jp/policy/no_violence/e-vaw/chousa/pdf/r05/r05danjokan-5.pdf";
const CAO_FUDOUI_URL = "https://www.gender.go.jp/policy/no_violence/e-vaw/chousa/pdf/r05/r05danjokan-7.pdf";
const MOJ_URL = "https://www.moj.go.jp/keiji1/keiji12_00200.html";
const ONESTOP_URL = "https://www.gender.go.jp/policy/no_violence/seibouryoku/consult.html";
const NPA_URL = "https://www.npa.go.jp/higaisya/seihanzai/seihanzai.html";
const HAKUSHO_URL = "https://www.npa.go.jp/hanzaihigai/whitepaper/2025/zenbun/siryo/siryo-9.html";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type Doc = { label: string; url: string };

type RuleRow = {
  name: string;
  /** 手をつなぐ・キスについての記載 */
  touch: string;
  /** 禁止されている行為 */
  banned: string;
  /** 成婚とみなす行為と成婚料 */
  deemed: string;
  docs: Doc[];
};

const ruleRows: RuleRow[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    touch: "初デートで無理やり手をつなぐこと、ボディタッチは不可。手をつなぐ・キスを一律に禁止する記載はなし。公式コラムには「過度なスキンシップは禁止」との見出しがある",
    banned: "交際期間中の旅行、婚前交渉、金銭の授受・貸借",
    deemed: "宿泊、宿泊をともなう旅行、婚前交渉、同棲など。成婚の意思の有無にかかわらず成婚退会となり、よくある質問では婚前交渉などを成婚料が発生する場合に挙げている",
    docs: [
      { label: "ルール＆マナー", url: IBJ_MANNERS_URL },
      { label: "よくある質問", url: IBJ_FAQ_URL },
      { label: "真剣交際のコラム", url: IBJ_SHINKEN_URL },
    ],
  },
  {
    name: "NNR（日本仲人連盟）",
    touch: "記載なし。仮交際では「性的関係の要求」を禁止し、受けた場合は相談所に相談するよう案内",
    banned: "性的関係の要求、婚前交渉など",
    deemed: "宿泊を伴う旅行（別室でも同等）、婚前交渉、同棲など。成婚料が発生し、入籍に至らなくても基本的に返金はない",
    docs: [
      { label: "手引き（男性用PDF）", url: NNR_M_URL },
      { label: "手引き（女性用PDF）", url: NNR_F_URL },
    ],
  },
  {
    name: "naco-do（ナコード）",
    touch: "記載なし",
    banned: "成婚とみなされる行為（宿泊、同棲、婚前交渉）を交際期間中に行うこと",
    deemed: "宿泊、同棲、婚前交渉を「成婚とみなされる行為」と規定",
    docs: [{ label: "利用規約 第8条(12)（2026年10月22日改定）", url: NACODO_TOS_URL }],
  },
  {
    name: "Mariage（福島県・BIU加盟の相談所）",
    touch: "記載なし",
    banned: "身体的な接触についての禁止の記載なし",
    deemed: "宿泊を伴う旅行、同棲・同居の開始、婚前交渉などを成婚条件に含む",
    docs: [{ label: "ペナルティと注意事項（2024年7月5日）", url: MARIAGE_URL }],
  },
];

/** ok=同意などを前提に可 / careful=慎重に / avoid=控える・勧めない / ask=相談所により異なる / none=記載なし */
type Mark = "ok" | "careful" | "avoid" | "ask" | "none";

type AgencyRow = {
  name: string;
  kt: Mark;
  kariTe: string;
  kk: Mark;
  kariKiss: string;
  sk: Mark;
  shinKiss: string;
  /** 婚前交渉・宿泊の禁止や成婚扱いの説明があるか */
  ng: boolean;
  stay: string;
  date: string;
  docs: Doc[];
};

const agencyRows: AgencyRow[] = [
  {
    name: "サンマリエ",
    kt: "none",
    kariTe: "記載なし（スキンシップを急がないよう案内）",
    kk: "avoid",
    kariKiss: "禁止する相談所はほとんどないが、非推奨",
    sk: "ok",
    shinKiss: "原則可。目安は真剣交際開始後2〜3回目のデート以降、または2週間〜1か月程度",
    ng: true,
    stay: "宿泊・同棲・婚前交渉は成婚とみなされる場合が一般的",
    date: "2026年7月16日更新",
    docs: [{ label: "真剣交際のキス", url: "https://www.sunmarie.co.jp/blog/konkatsu-blog-190712-1/" }],
  },
  {
    name: "ツヴァイ",
    kt: "none",
    kariTe: "記載なし",
    kk: "avoid",
    kariKiss: "多くの相談所で規約違反にはならないが、真剣交際中にするのが無難",
    sk: "ok",
    shinKiss: "信頼関係ができてから。何回目からという明確な答えはない",
    ng: true,
    stay: "性交渉・同棲・泊まりがけの旅行には厳しいルールがあり、成婚料の支払いが必要な場合もある",
    date: "掲載日の表示なし",
    docs: [{ label: "交際中のキス", url: "https://www.zwei.com/blog/5041-2/" }],
  },
  {
    name: "東京フォリパートナー",
    kt: "ok",
    kariTe: "可。目安は3〜4回目のデート（同意の確認が前提）",
    kk: "avoid",
    kariKiss: "規約違反ではないが、控えるべきとされる",
    sk: "ok",
    shinKiss: "原則として問題ない（同意の確認と相手のペースの尊重が前提）",
    ng: true,
    stay: "婚前交渉・同棲・泊まりがけの旅行は禁止",
    date: "2026年5月22日",
    docs: [{ label: "手をつなぐタイミング", url: "https://folli.jp/konkatsu-dictionary/22222/" }, { label: "キスのタイミング", url: "https://folli.jp/konkatsu-dictionary/22226/" }],
  },
  {
    name: "イノセント",
    kt: "ok",
    kariTe: "可。目安は3回目のデートあたり",
    kk: "avoid",
    kariKiss: "IBJのルール上は可だが、しないよう案内",
    sk: "ok",
    shinKiss: "真剣交際に進み、信頼関係ができてからが最適",
    ng: true,
    stay: "宿泊・同棲・婚前交渉は規約違反で、成婚退会となる",
    date: "掲載日の表示なし",
    docs: [{ label: "仮交際で手を繋ぐ", url: "https://innocent-bridal.com/archives/8213" }, { label: "真剣交際のキス", url: "https://innocent-bridal.com/archives/7526" }],
  },
  {
    name: "グッドラックステージ",
    kt: "avoid",
    kariTe: "スキンシップは真剣交際に入ってから",
    kk: "avoid",
    kariKiss: "スキンシップは真剣交際に入ってから",
    sk: "ok",
    shinKiss: "手をつなぐ・ハグ・キスは可能",
    ng: true,
    stay: "体の関係は不可（宿泊・同棲なども成婚の定義に該当）",
    date: "2025年2月1日更新",
    docs: [{ label: "スキンシップのタイミング", url: "https://goodluck-stage.jp/blog/4139/" }],
  },
  {
    name: "結婚相談所 表参道倶楽部",
    kt: "ok",
    kariTe: "可。3回目のデートの帰り際を提案",
    kk: "ok",
    kariKiss: "可（交際の段階を分けずに説明）",
    sk: "ok",
    shinKiss: "可（交際の段階を分けずに説明）",
    ng: true,
    stay: "宿泊を伴うデート・婚前交渉は禁止",
    date: "2026年5月14日更新",
    docs: [{ label: "仮交際で手をつなぐ", url: "https://omotesando-club-soudan.com/hand/" }],
  },
  {
    name: "ウェルスマ",
    kt: "careful",
    kariTe: "慎重に（同意が必要）",
    kk: "avoid",
    kariKiss: "避けておいたほうが無難",
    sk: "ok",
    shinKiss: "信頼関係ができ、同意を得てから。何回目かは基準にならない",
    ng: true,
    stay: "婚前交渉・宿泊を伴う旅行・外泊は禁止。違反は成婚とみなされ成婚料が発生する可能性",
    date: "2026年10月27日更新",
    docs: [{ label: "真剣交際のスキンシップ", url: "https://www.wealsma.com/konkatu-knowledge/15581/" }, { label: "仮交際中のキス", url: "https://www.wealsma.com/basic/12233/" }],
  },
  {
    name: "ピアハピ",
    kt: "ok",
    kariTe: "多くの相談所で問題とされていない。目安は3〜5回目のデート",
    kk: "ask",
    kariKiss: "認めている相談所もあるため、仮交際に進んだ際に確認",
    sk: "none",
    shinKiss: "記載なし",
    ng: true,
    stay: "婚前交渉は禁止している場合が一般的",
    date: "2026年11月10日更新",
    docs: [{ label: "仮交際で手を繋ぐ", url: "https://piahapi.piary.jp/b20260728/" }],
  },
  {
    name: "ENSHARE",
    kt: "ok",
    kariTe: "双方が望む場合に可。回数の決まりはない",
    kk: "none",
    kariKiss: "記載なし",
    sk: "ok",
    shinKiss: "相手が自由に断れる状態で意思を確認。決まった回数や時期はない",
    ng: true,
    stay: "婚前交渉は禁止、宿泊・同棲は成婚とみなされる",
    date: "2026年11月13日更新",
    docs: [{ label: "真剣交際のスキンシップ", url: "https://www.konkatsu-enshare.com/physical-intimacy-in-serious-relationships/" }, { label: "仮交際で手を繋ぐ", url: "https://www.konkatsu-enshare.com/holding-hands/" }],
  },
  {
    name: "Presia",
    kt: "avoid",
    kariTe: "手をつなぐ以上のスキンシップは真剣交際に進んでから",
    kk: "avoid",
    kariKiss: "真剣交際に進んでから",
    sk: "ok",
    shinKiss: "段階を踏んでキスまでが基本",
    ng: true,
    stay: "婚前交渉・宿泊は成婚とみなされ、成婚退会の手続きになる",
    date: "2026年10月10日更新",
    docs: [{ label: "真剣交際のスキンシップ", url: "https://presia.jp/physical-contact/" }],
  },
  {
    name: "縁結び 幸せリボン",
    kt: "avoid",
    kariTe: "多くの女性には早すぎるとして、真剣交際から",
    kk: "avoid",
    kariKiss: "真剣交際から",
    sk: "ok",
    shinKiss: "手をつなぐ、ハグの次の最終段階",
    ng: true,
    stay: "性交渉・宿泊・同棲は成婚とみなされ、成婚料を支払って退会",
    date: "2026年1月25日",
    docs: [{ label: "真剣交際のスキンシップ", url: "https://www.shiawase-ribon.jp/16810282670604" }],
  },
  {
    name: "relife（リライフ）",
    kt: "ok",
    kariTe: "手をつなぐまで",
    kk: "avoid",
    kariKiss: "仮交際のスキンシップは手をつなぐまで",
    sk: "ok",
    shinKiss: "キスまで",
    ng: true,
    stay: "婚前交渉・同棲・宿泊は不可。発覚すると成婚料を支払って退会",
    date: "2024年4月5日更新",
    docs: [{ label: "交際中のスキンシップ", url: "https://relife-marriage.com/physical-contact/" }],
  },
  {
    name: "良縁コンシェルジュ町田",
    kt: "none",
    kariTe: "可否の記載なし",
    kk: "avoid",
    kariKiss: "仮交際ではまだ早い",
    sk: "ok",
    shinKiss: "真剣交際の申し込みに承諾を得た後、または移行後",
    ng: true,
    stay: "婚前交渉・宿泊を伴う旅行・同棲は禁止",
    date: "2025年2月3日",
    docs: [{ label: "スキンシップの範囲", url: "https://www.enyoshi.jp/2025/02/03/%E7%B5%90%E5%A9%9A%E7%9B%B8%E8%AB%87%E6%89%80%E3%81%AE%E4%BA%A4%E9%9A%9B%E3%81%A7%E3%81%AE-%E3%82%B9%E3%82%AD%E3%83%B3%E3%82%B7%E3%83%83%E3%83%97/" }],
  },
  {
    name: "ナレソメ予備校",
    kt: "ok",
    kariTe: "相手の気持ちと明確な同意を確認。必ずしも必要はない",
    kk: "none",
    kariKiss: "記載なし",
    sk: "ok",
    shinKiss: "お互いの合意があれば可能",
    ng: true,
    stay: "性交渉・宿泊を伴う旅行はIBJの規約で禁止",
    date: "2025年5月13日",
    docs: [{ label: "真剣交際のコラム", url: "https://naresome.co.jp/note/shinkenkousai-in-marriage-agency/" }, { label: "仮交際のコラム", url: "https://naresome.co.jp/note/karikousai-in-marriage-agency/" }],
  },
  {
    name: "ムスベル",
    kt: "none",
    kariTe: "記載なし",
    kk: "none",
    kariKiss: "記載なし",
    sk: "careful",
    shinKiss: "過度なスキンシップは避け、慎重に",
    ng: true,
    stay: "婚前交渉は多くの相談所で禁止。宿泊も退会処分の要因となる",
    date: "2024年1月31日",
    docs: [{ label: "真剣交際の進め方", url: "https://www.musbell.co.jp/blog/serious-relationship_process/" }],
  },
  {
    name: "Choice One結婚相談所",
    kt: "ok",
    kariTe: "ほとんどの相談所で、双方の同意があれば可",
    kk: "none",
    kariKiss: "記載なし",
    sk: "none",
    shinKiss: "記載なし",
    ng: true,
    stay: "婚前交渉・宿泊を伴う旅行は不可",
    date: "2025年8月15日",
    docs: [{ label: "仮交際で手を繋ぐ（IBJ公式サイト内）", url: "https://www.ibjapan.com/area/tokyo/16408/blog/145674/" }],
  },
  {
    name: "えひめ結婚相談所カメリア",
    kt: "ok",
    kariTe: "女性から手をつなぐよう案内",
    kk: "none",
    kariKiss: "記載なし",
    sk: "none",
    shinKiss: "記載なし",
    ng: false,
    stay: "このページには記載なし",
    date: "2025年11月17日",
    docs: [{ label: "手をつなぐタイミング", url: "https://ehime-camellia.com/2025/11/17/17753/" }],
  },
];

const total = agencyRows.length;
const count = (k: "kt" | "kk" | "sk", m: Mark) => agencyRows.filter((r) => r[k] === m).length;
const ngCount = agencyRows.filter((r) => r.ng).length;

const summaryRows: { label: string; key: "kt" | "kk" | "sk" }[] = [
  { label: "仮交際で手をつなぐ", key: "kt" },
  { label: "仮交際でのキス", key: "kk" },
  { label: "真剣交際でのキス", key: "sk" },
];

const TITLE = "真剣交際で手をつなぐ・キスはどこまで？公式ルール4件と相談所17社の案内を比較";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "結婚相談所の交際中に手をつなぐ・キスはどこまで認められるかを、IBJ・日本仲人連盟などの公式ルール4件と相談所17社の公式コラムで比較しました。成婚扱いとなる宿泊・婚前交渉、同意の確認、断り方と相談先も掲載しています。",
  alternates: { canonical: "/knowledge/shinken-skinship/" },
};

const faqs = [
  {
    q: "真剣交際に入ったら、手をつないでもよいですか？",
    a: "当サイトが確認した公式ルール4件（IBJ・日本仲人連盟・naco-do・Mariage）に、真剣交際中に手をつなぐことを一律に禁止する記載はありませんでした。ただし、IBJは初デートで無理やり手をつなぐことやボディタッチを不可としています。真剣交際でも手をつなぐ義務はなく、お相手の意思を確認することが前提です。",
  },
  {
    q: "真剣交際でのキスのタイミングは、何回目のデートですか？",
    a: "公式ルールに回数の定めはありません。サンマリエは真剣交際が始まってから2〜3回目のデート以降、または2週間〜1か月程度を目安としています。一方、ツヴァイは何回目からという明確な答えはないとし、ウェルスマとENSHAREは回数を基準にせず、同意を確認するよう案内しています。",
  },
  {
    q: "仮交際中にキスをするとルール違反になりますか？",
    a: "IBJの公式ルールに、仮交際中のキスを一律に禁止する記載はありませんでした。ただし、相談所17社の公式コラムでは10社が、仮交際中のキスは控える、または勧めないと案内しています。仮交際は複数の方と並行して交際できる段階のためです。相談所が独自の方針を定めている場合もあるため、担当者にご確認ください。",
  },
  {
    q: "泊まるだけなら、成婚扱いになりませんか？",
    a: "成婚扱いになる場合があります。IBJは「宿泊」「宿泊をともなう旅行」を成婚とみなす行為に含めており、成婚の意思の有無にかかわらず成婚退会の手続きを行うとしています。日本仲人連盟の手引きは、宿泊を伴う旅行は別室でも同等とみなすとし、成婚料が発生すると記載しています。",
  },
  {
    q: "手をつなぐことやキスを断ると、交際終了になりますか？",
    a: "断っただけで交際終了が決まるわけではありません。ENSHAREは、断ることで圧力を受けるなどの不安がある場合は担当カウンセラーに相談するよう案内しています。断った後も求められる場合や、同意のない性的な行為を受けた場合は、担当者のほか、ワンストップ支援センター（#8891）や警察の相談電話（#8103）に相談できます。",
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
    "結婚相談所の仮交際・真剣交際で手をつなぐ・キスがどこまで認められているかを、連盟・相談所の公式ルールと公式コラムを分けて比較し、成婚扱いとなる行為、同意の確認、断り方と相談先を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shinken-skinship/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "真剣交際で手をつなぐ・キスのルール", item: "https://mu-su-bi-ba.com/knowledge/shinken-skinship/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const thName = "px-4 py-3 font-medium text-[#2C2C2C] min-w-[140px]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 min-w-[140px]";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const sec = "mb-12 w-full min-w-0";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const note = "text-xs text-[#2C2C2C]/55";

function DocLinks({ docs }: { docs: Doc[] }) {
  return (
    <ul className="space-y-1">
      {docs.map((d) => (
        <li key={d.url}>
          <a href={d.url} {...ext}>{d.label}</a>
        </li>
      ))}
    </ul>
  );
}

export default function KnowledgeShinkenSkinship() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "真剣交際で手をつなぐ・キスのルール" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          真剣交際で手をつなぐ・キスはどこまで？結婚相談所の公式ルールと成婚扱いになる行為
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（ルール・案内は、同日に連盟・結婚相談所の公式サイトで確認。件数の集計は当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />手をつなぐ・キスを一律に禁止する記載はなく、宿泊・婚前交渉は成婚扱いになります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>手をつなぐ・キス</strong>：公式ルール<strong>{ruleRows.length}件</strong>（IBJ・日本仲人連盟・naco-do・Mariage）に、一律に禁止する記載はありませんでした。ただし、IBJは初デートで無理やり手をつなぐこと、ボディタッチを不可としています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>交際の段階</strong>：相談所{total}社の公式コラムでは、真剣交際でのキスを同意などを前提に可としたのは<strong>{count("sk", "ok")}社</strong>です。仮交際でのキスは<strong>{count("kk", "avoid")}社</strong>が控える、または勧めないと案内しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>禁止・成婚扱い</strong>：IBJ・日本仲人連盟は婚前交渉を禁止し、宿泊を伴う旅行・婚前交渉・同棲を<strong>成婚と同等</strong>に扱います。結婚の意思が固まっていなくても成婚退会となり、<strong>成婚料</strong>が発生する場合があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>同意が前提</strong>：真剣交際に進んでも、手をつなぐ・キスをする義務はありません。望まない場合は断ることができ、断りにくいときは担当者に相談できます。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>連盟・相談所の公式ルールでの扱い（4件）</h2>
          <div className={body}>
            <p>
              会員が守るルールとして公開されている文書を4件確認しました。手をつなぐことに具体的に触れていたのはIBJのみで、ほかの3件は宿泊・婚前交渉などを対象としています。「記載なし」は、公開文書で確認できなかったことを示し、認められているという意味ではありません。
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={thName}>連盟・相談所</th>
                    <th className={th}>手をつなぐ・キス</th>
                    <th className={th}>禁止されている行為</th>
                    <th className={th}>成婚とみなされる行為・成婚料</th>
                    <th className={th}>確認した文書</th>
                  </tr>
                </thead>
                <tbody>
                  {ruleRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={tdName}>{r.name}</td>
                      <td className={cell}>{r.touch}</td>
                      <td className={cell}>{r.banned}</td>
                      <td className={cell}>{r.deemed}</td>
                      <td className={td}><DocLinks docs={r.docs} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJの公式コラムは「宿泊を伴う旅行や過度なスキンシップは禁止」という見出しを設けていますが、どの行為が「過度」にあたるかは示していません。加盟相談所のコラムには「IBJのルールに手をつなぐこと・キスの規定はない」という説明も見られますが、初デートで無理やり手をつなぐことは、IBJのルール＆マナーで不可とされています。
            </p>
            <p className={note}>
              出典：表内の各公式文書（いずれも{CHECKED}確認）。IBJのコラムとMariageのお知らせは、規約の条文ではなく公式サイトでの説明です。NNRの手引きは、男性用・女性用とも該当箇所の内容が同じです。naco-doの利用規約はブラウザで表示した内容を確認しました。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>相談所17社の案内：仮交際と真剣交際での違い</h2>
          <div className={body}>
            <p>
              続いて、手をつなぐ・キスの扱いを説明している相談所{total}社の公式コラム・ブログを、交際の段階別に分類しました。いずれも規約ではなく、各社の考え方や目安を示したものです。
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={thName}>段階と行為（{total}社中）</th>
                    <th className={th}>同意などを前提に可</th>
                    <th className={th}>慎重に</th>
                    <th className={th}>控える・勧めない</th>
                    <th className={th}>相談所により異なる</th>
                    <th className={th}>記載なし</th>
                  </tr>
                </thead>
                <tbody>
                  {summaryRows.map((s) => (
                    <tr key={s.key} className="border-t border-[#E5DCCF] align-top">
                      <td className={tdName}>{s.label}</td>
                      <td className={td}>{count(s.key, "ok")}社</td>
                      <td className={td}>{count(s.key, "careful")}社</td>
                      <td className={td}>{count(s.key, "avoid")}社</td>
                      <td className={td}>{count(s.key, "ask")}社</td>
                      <td className={td}>{count(s.key, "none")}社</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              仮交際で手をつなぐことは、可とする相談所が{count("kt", "ok")}社、真剣交際に進んでからとする相談所が{count("kt", "avoid")}社（グッドラックステージ・Presia・縁結び 幸せリボン）で、案内が分かれました。仮交際でのキスを控えるよう案内する理由には、複数の方と並行して交際できる段階であること、お相手の気持ちが固まっていない場合があることが挙げられています。婚前交渉について禁止や成婚扱いなどの説明があったのは{ngCount}社です。
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[1120px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={thName}>相談所</th>
                    <th className={th}>仮交際で手をつなぐ</th>
                    <th className={th}>仮交際でのキス</th>
                    <th className={th}>真剣交際でのキス</th>
                    <th className={th}>宿泊・婚前交渉</th>
                    <th className={th}>確認したコラム</th>
                  </tr>
                </thead>
                <tbody>
                  {agencyRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={tdName}>{r.name}</td>
                      <td className={cell}>{r.kariTe}</td>
                      <td className={cell}>{r.kariKiss}</td>
                      <td className={cell}>{r.shinKiss}</td>
                      <td className={cell}>{r.stay}</td>
                      <td className={td}>
                        <DocLinks docs={r.docs} />
                        <span className="block text-xs text-[#2C2C2C]/55 mt-1">{r.date}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={note}>
              出典：表内の各社の公式コラム・ブログ（いずれも{CHECKED}確認）。分類と件数は当サイトによるものです。対象は、手をつなぐ・キスの扱いを説明した公式ページを検索で確認できた相談所で、IBJのルールを解説している相談所が中心です。無作為に選んだものではないため、結婚相談所全体の割合を示すものではありません。ツヴァイのコラムはブラウザで表示した内容を確認しました。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>手をつなぐ・キスのタイミング：回数の目安と考え方</h2>
          <div className={body}>
            <p>
              手をつなぐ時期やキスの時期について、公式ルールに回数の定めはありません。各社のコラムで示されている目安は次のとおりです。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>仮交際で手をつなぐ</strong>：回数の目安を示していたのは4社で、いずれも3〜5回目のデートの範囲です（イノセント・表参道倶楽部は3回目、東京フォリパートナーは3〜4回目、ピアハピは3〜5回目）。ENSHAREは、決められた回数はなく、お互いが望んでいなければ無理につなぐ必要はないとしています。</li>
              <li><strong>真剣交際でのキス</strong>：サンマリエは、真剣交際が始まってから2〜3回目のデート以降、または2週間〜1か月程度を目安としています。ツヴァイ・ウェルスマ・ENSHAREの3社は、回数では決められないという立場です。</li>
            </ul>
            <p>
              回数の目安は、お相手の同意に代わるものではありません。ウェルスマは、真剣交際への同意はキスへの同意ではないと説明しています。真剣交際に進むまでの回数や期間は<Link href="/knowledge/shinken-kousai/" className={linkCls}>真剣交際とは</Link>のページでご説明しています。
            </p>
            <p className={note}>
              出典：<a href={INNOCENT_TE_URL} {...ext}>イノセント</a>、<a href={OMOTESANDO_URL} {...ext}>表参道倶楽部</a>、<a href={FOLLI_TE_URL} {...ext}>東京フォリパートナー</a>、<a href={PIAHAPI_URL} {...ext}>ピアハピ</a>、<a href={ENSHARE_TE_URL} {...ext}>ENSHARE（仮交際）</a>・<a href={ENSHARE_URL} {...ext}>ENSHARE（真剣交際）</a>、<a href={SUNMARIE_URL} {...ext}>サンマリエ</a>、<a href={ZWEI_URL} {...ext}>ツヴァイ</a>、<a href={WEALSMA_URL} {...ext}>ウェルスマ</a>の公式コラム（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>成婚扱いになり、成婚料が発生する場合</h2>
          <div className={body}>
            <p>
              IBJのよくある質問は、成婚料が発生する場合として次の4つを挙げています。手をつなぐ・キスは含まれていません。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>婚前交渉</li>
              <li>結婚の口約束、同居、同棲（短期間の場合や、宿泊・宿泊を伴う旅行も含む）</li>
              <li>交際期間がお見合いの日から6か月を経過した場合</li>
              <li>退会後、過去に結婚相談所を通じてお見合いした方と結婚した場合</li>
            </ul>
            <p>
              IBJは、外泊や旅行に行った場合、婚前交渉の事実が明白になった場合は、成婚の意思の有無にかかわらず成婚とみなし、成婚退会の手続きを行うとしています。ENSHAREは、二人が同意していても、このルールは別に適用されると説明しています。日本仲人連盟の手引きは、その後に入籍に至らなかった場合でも、成婚料の返金は基本的に行わないと記載しています。
            </p>
            <p>
              日帰りの外出については、コラムと公式ルールで表現が異なります。イノセントのコラムは日帰り旅行を可としていますが、IBJのルール＆マナーは「交際期間中の旅行」を禁止事項に挙げ、日帰りの扱いを明記していません。遠方への外出を計画する場合は、事前に担当者にご確認ください。
            </p>
            <p>
              婚前交渉・宿泊に関する規約の各社比較は<Link href="/knowledge/konzen-kosho/" className={linkCls}>婚前交渉・宿泊のルール</Link>、退会後の結婚と成婚料は<Link href="/knowledge/seikonryou-taikaigo/" className={linkCls}>退会後の結婚と成婚料</Link>のページでご説明しています。
            </p>
            <p className={note}>
              出典：<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>〈成婚料は、どのタイミングでかかりますか？〉、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈交際期間中の禁止事項〉、<a href={NNR_M_URL} {...ext}>NNR「お見合い・交際～ご成婚までの手引き」男性用</a>〈ご成婚〉、<a href={ENSHARE_URL} {...ext}>ENSHAREのコラム</a>、<a href={INNOCENT_TE_URL} {...ext}>イノセントのコラム</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>同意の確認と、断りたいときの伝え方</h2>
          <div className={body}>
            <p>
              相談所のルールに反しないことと、お相手が同意していることは別の問題です。ENSHAREは、笑顔や沈黙、手を振りほどかないという反応だけでは同意があるとは判断できず、手をつなぐことへの同意はハグやキスへの同意にはならないと説明しています。いったん同意があっても、途中で気持ちが変わった場合はすぐにやめるよう案内しています。
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={thName}>場面</th>
                    <th className={th}>対応</th>
                    <th className={th}>伝え方の例（当サイト作成）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>意思を確認する</td>
                    <td className={cell}>断りやすい言葉で尋ね、返事が曖昧な場合は進めない</td>
                    <td className={cell}>「手をつないでもよいですか。気が進まなければ遠慮なく言ってください」</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>まだ早いと感じる</td>
                    <td className={cell}>交際への気持ちとは分けて、望むペースを伝える</td>
                    <td className={cell}>「お会いするのは楽しみですが、スキンシップはもう少し時間をかけたいです」</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>望まない</td>
                    <td className={cell}>理由の説明は必須ではない。断りにくい場合は担当者を通じて伝える</td>
                    <td className={cell}>「今日は控えたいです」「この点は担当の方から伝えてもらうことにします」</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>断られた</td>
                    <td className={cell}>その場で受け止め、理由を問い詰めたり、重ねて求めたりしない</td>
                    <td className={cell}>「教えてくださってありがとうございます。無理のないペースで進めましょう」</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>宿泊に誘われた</td>
                    <td className={cell}>ルール上できないことを伝え、担当者に報告する</td>
                    <td className={cell}>「相談所のルールで宿泊はできないため、日帰りでお願いします」</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              交際を続けても抵抗感が変わらない場合、ツヴァイとウェルスマは、交際をやめることも選択肢の一つとしています。交際を続けるか迷う場合は、<Link href="/knowledge/shinken-horyu/" className={linkCls}>真剣交際の返事の保留</Link>もあわせてご確認ください。お断りの返事は、お相手に直接ではなく担当者を通じて伝えます。
            </p>
            <p className={note}>
              出典：<a href={ENSHARE_URL} {...ext}>ENSHARE「真剣交際のスキンシップはどこまで？」</a>、<a href={ENSHARE_TE_URL} {...ext}>同「仮交際で手を繋ぐのはいつ？」</a>、<a href={WEALSMA_URL} {...ext}>ウェルスマ（真剣交際）</a>・<a href={WEALSMA_KARI_URL} {...ext}>ウェルスマ（仮交際）</a>、<a href={ZWEI_URL} {...ext}>ツヴァイ</a>、<a href={PIAHAPI_URL} {...ext}>ピアハピ</a>、<a href={IBJ_SHINKEN_URL} {...ext}>IBJ「結婚相談所の真剣交際とは？」</a>〈真剣交際のお別れも、結婚相談所を通す〉（いずれも{CHECKED}確認）。伝え方の例は、各社の案内を参考に当サイトが作成したものです。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>望まない行為を受けたときの相談先</h2>
          <div className={body}>
            <p>
              日本仲人連盟の手引きは、交際中に「性的関係の要求」などの禁止行為を受けた場合、相談所に相談するよう案内しています。IBJも、交際中に気になることがあれば、些細なことでも婚活カウンセラーに相談するよう案内しています。同意のない性的な行為を受けた場合は、相談所とは別に、次の公的な窓口に相談できます。
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={thName}>窓口</th>
                    <th className={thName}>番号</th>
                    <th className={th}>内容</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>性犯罪・性暴力被害者のためのワンストップ支援センター</td>
                    <td className={tdName}>#8891（はやくワンストップ）</td>
                    <td className={cell}>最寄りのセンターにつながる全国共通番号。通話料無料。産婦人科医療、カウンセリング、法律相談などの専門機関と連携。NTTひかり電話からは0120-8891-77（宮城県・埼玉県・高知県は別の番号）。受付日時はセンターによって異なる</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>警察の性犯罪被害相談電話</td>
                    <td className={tdName}>#8103（ハートさん）</td>
                    <td className={cell}>発信した地域を管轄する都道府県警察の窓口につながる全国共通番号。24時間、通話料無料</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              一部のIP電話などからは、#8891につながりません。緊急の場合は110番に通報してください。
            </p>
            <p>
              法務省は、性的な行為をしたくないという意思を示したにもかかわらず、恐怖を覚えるなどしてその意思のとおりにならなかった場合、不同意わいせつ罪や不同意性交等罪が成立し得ると説明しています。また、これらの罪が配偶者間でも成立することは、法改正により条文上明確にされています。交際中であること、真剣交際に進んでいることは、同意の代わりにはなりません。個別の事案の判断は、上記の窓口や弁護士にご相談ください。
            </p>
            <p className={note}>
              出典：<a href={NNR_F_URL} {...ext}>NNR「お見合い・交際～ご成婚までの手引き」女性用</a>〈交際開始（仮交際）〉、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈交際状況の振り返り〉、<a href={ONESTOP_URL} {...ext}>内閣府男女共同参画局「性犯罪・性暴力被害者のためのワンストップ支援センター」</a>、<a href={NPA_URL} {...ext}>警察庁「性犯罪被害相談電話全国共通番号」</a>、<a href={HAKUSHO_URL} {...ext}>警察庁「令和7年版 犯罪被害者白書」相談先一覧</a>、<a href={MOJ_URL} {...ext}>法務省「性犯罪関係の法改正等 Q＆A」</a>〈A5〉〈A11〉（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>交際相手からの性的強要に関する公的調査</h2>
          <div className={body}>
            <p>
              内閣府の「男女間における暴力に関する調査」（令和5年度、全国18〜59歳の男女2,950人が回答）には、交際相手から受けた行為を尋ねた項目があります。
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={thName}>項目</th>
                    <th className={thName}>割合</th>
                    <th className={th}>対象（回答者数）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>交際相手からの性的強要</td>
                    <td className={cell}>10歳代に2.3%、20歳代に3.6%、30歳代以上に1.2%（被害にあった時期別・複数回答）</td>
                    <td className={cell}>交際相手がいた（いる）人（2,112人）</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>不同意性交等の被害の加害者</td>
                    <td className={cell}>「交際相手」16.4%、「元交際相手」16.4%（複数回答）</td>
                    <td className={cell}>被害があった人（140人）</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>被害をどこにも相談しなかった</td>
                    <td className={cell}>55.7%</td>
                    <td className={cell}>被害があった人（140人）</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              この調査は国民全体を対象としたもので、結婚相談所の会員に限った数字ではありません。交際相手からの被害があること、被害を受けても相談していない人が半数を超えることを示す参考値としてご覧ください。
            </p>
            <p className={note}>
              出典：内閣府男女共同参画局「男女間における暴力に関する調査」令和5年度調査の<a href={CAO_GAIYO_URL} {...ext}>概要</a>、報告書<a href={CAO_DATING_URL} {...ext}>「交際相手からの暴力の被害経験」</a>（図3-1-5）、<a href={CAO_FUDOUI_URL} {...ext}>「不同意性交等をされた被害経験」</a>（図5-2-1・図5-6-2）（いずれも{CHECKED}確認）。性的強要には、嫌がっているのに性的な行為を強要されることのほか、見たくない映像を見せられることなどを含みます。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li>BIU（日本ブライダル連盟）本部・良縁ネット・TMS（全国結婚相談事業者連盟）の公開ページでの、手をつなぐ・キスに関する定め</li>
              <li>IBJの公式コラムにある「過度なスキンシップ」の具体的な範囲、日帰り旅行の扱い</li>
              <li>結婚相談所の会員のうち、仮交際で手をつないだ人、真剣交際でキスをした人の割合（割合を紹介する相談所のコラムはありましたが、回答者数・調査時期を確認できなかったため掲載していません）</li>
              <li>エン婚活エージェントの公式コラム（{CHECKED}時点でサービスの一時停止中のため、閲覧できませんでした）</li>
            </ul>
            <p>
              会員向けの規約や担当者の案内で、個別に定められている場合があります。所属する相談所の方針を、交際に入る前に担当者にご確認ください。各連盟の違いは<Link href="/knowledge/renmei/" className={linkCls}>結婚相談所の連盟</Link>のページでご説明しています。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/konzen-kosho/" className={pill}>婚前交渉・宿泊のルール</Link>
            <Link href="/knowledge/shinken-kousai/" className={pill}>真剣交際とは・何回目のデートで進むか</Link>
            <Link href="/knowledge/shinken-dashin/" className={pill}>真剣交際の打診と切り出し方</Link>
            <Link href="/knowledge/shinken-horyu/" className={pill}>真剣交際の返事の保留</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className={pill}>仮交際で確認すること</Link>
            <Link href="/knowledge/kari-kousai-shuryo/" className={pill}>仮交際の終了</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className={pill}>退会後の結婚と成婚料</Link>
            <Link href="/knowledge/dousei-nashi/" className={pill}>同棲なしで結婚した夫婦の割合</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟</Link>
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

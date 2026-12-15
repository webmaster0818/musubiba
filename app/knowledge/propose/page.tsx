import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 結婚相談所でのプロポーズの時期（成婚退会の前か後か）・交際期間の目安・担当者の関わり・成婚料の発生時点・指輪と場所について、
// 連盟・結婚相談所の公式ページと公表調査・裁判例を 2026-12-16 に当サイトが直接取得して確認したもの（推測で埋めていない）。文言は原文に沿って要約。
// e-Stat の表は使っていない（statInfId なし）。
//
// ■ 公式記載の比較（rows の14件。行を変えたら title・本文の「14件」「13件」「10件」も直す）
// ・IBJ 婚活の流れ https://www.ibjapan.com/ibj/flow/ 〈6 真剣交際〉〈7 プロポーズ〉〈8 成婚〉、ルール＆マナー https://www.ibjapan.com/success/manners 〈交際期間〉〈交際期間中の禁止事項〉
//   よくある質問 https://www.ibjapan.com/faq/ 〈成婚料は、どのタイミングでかかりますか？〉〈成婚の定義を教えてください。〉
//   プロポーズのPOINT https://www.ibjapan.com/success/propose/ 〈プロポーズまでに確認しておきたいこと〉ほか
//   コラム https://www.ibjapan.com/marriage/p_3928/ （お見合いから3ヶ月以内を目安・カウンセラー経由の意思確認・指輪の納期・場所）、https://www.ibjapan.com/marriage/p_8988/ （成婚退会の定義）
// ・NNR（日本仲人連盟）手引き 男性用 https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf ・女性用 guidance_female.pdf 〈交際期間について〉〈プロポーズ〉〈ご成婚に向けて〉
// ・日本仲人協会 https://omiaink.com/member/flow/ STEP7
// ・IBJメンバーズ https://www.loungemembers.com/faq 、https://www.loungemembers.com/flow 、https://www.loungemembers.com/blog/p_11841
// ・サンマリエ https://www.sunmarie.co.jp/qa/ 〈成婚の意味を教えてください。〉（回答は HTML 内のスクリプトのデータに含まれる）
// ・パートナーエージェント https://www.p-a.jp/visitor/questions/ 、https://www.p-a.jp/service/flow/ 、トップ https://www.p-a.jp/ （「プロポーズサポート」の記載）
// ・オーネット https://onet.co.jp/service/flow/ 、https://onet.co.jp/service/qa/
// ・ムスベル https://www.musbell.co.jp/faq/
// ・ベルロード縁結びサポート https://online.bell-road.com/sitsu/
// ・リングベル https://ringbell-marriage.com/faq 、https://ringbell-marriage.com/terms 第4条1項⑥
// ・P!っと縁結び https://pi-enmusubi.pipjapan.co.jp/faq 、https://pi-enmusubi.pipjapan.co.jp/terms 【成婚料】
// ・nikoブライダル https://www.niko-bridal.jp/faq 〈成婚とはどういうことですか？〉
// ・naco-do https://naco-do.com/tos 第2条(5)(6)・第8条(12)（2026年10月22日改定。JavaScript 描画のため chrome-headless-shell --dump-dom で取得）
// ・エン婚活エージェント https://en-konkatsu.com/faq/ Q14・Q58、https://en-konkatsu.com/rule/ 第15条（2026年7月1日改定）
// ・件数：stage が "before" の行＝13件（プロポーズ・婚約・結婚の意思確認を成婚退会の前に置く記載）、"during" の行＝1件（エン）。
//   「10件」は strict（成婚＝プロポーズの成立または婚約、と記載）の行を当サイトが数えた値：IBJ・日本仲人協会・IBJメンバーズ・サンマリエ・パートナーエージェント・ムスベル・ベルロード・P!っと・niko・naco-do。
//   サンマリエは「もしくはそれに近しい状態」、niko は「または親御様へご挨拶をした時点」を含む。
// ・ツヴァイは公式サイトが 2026-12-16 に 403 で取得できず、表に入れていない。Wayback Machine の保存ページ（2026-08-12）
//   https://web.archive.org/web/20260812151220/https://www.zwei.com/service/flow/ の活動シミュレーション（イメージ）は本文の注記のみ。
//
// ■ IBJ 成婚者データ
// ・2025年 IBJ 成婚白書 第三弾（2026-04-23）https://prtimes.jp/main/html/rd/p/000000964.000007950.html （交際開始から約120日以内に48.9%）
//   元記事 https://www.ibjapan.jp/mirai-lab/seikon-hakusho/511/ （交際＝仮交際＋真剣交際。対象：成婚した会員19,112名、2025-01-01～12-31）。
//   「51.1%」は 100−48.9（当サイトによる計算）。
// ・数字でIBJチェック！ https://www.ibjapan.com/ibj/data/ 〈成婚者の交際日数〉（90～119日が最多）。日数の分布表は /knowledge/kousai-kikan/ に掲載済みのため本ページでは載せない。
//
// ■ リクルートブライダル総研「結婚マーケット調査2025」【既婚編】調査結果報告書（2026-01-22）
//   https://souken.zexy.net/data/market2025/market2025_report.pdf
//   対象：2024年4月～2025年3月に結婚したと回答した全国20～49歳の男女821人（ウエイトバック集計。本調査 2025-05-12～05-20）。相談所の会員に限った調査ではない。
//   人数は報告書の「調査数（補正後）」。
//   ・p.105 プロポーズの有無：自分からした42.5・された43.8・なかった13.7（％、n=821）。86.3＝42.5＋43.8（当サイトによる計算）
//   ・p.65 婚約記念品の有無：自分から贈った30.5・もらった23.6・二人で購入13.0・なかった32.9（％、n=821）。67.1＝30.5＋23.6＋13.0（当サイトによる計算）
//   ・p.66 婚約記念品の内容：指輪67.9％ほか（記念品があった551人、複数回答）。p.67 指輪の費用 平均43.8万円（金額回答者258人）
//   ・p.104 結婚までに付き合った期間：全体 1年未満14.4％・平均57.5か月（n=821）、結婚相談所を通じて 1年未満67.6％・平均16.0か月（n=22）
//
// ■ 裁判例：最高裁判所第一小法廷 昭和38年9月5日判決（昭和37年(オ)第1200号）
//   https://www.courts.go.jp/hanrei/54939/detail2/index.html 、全文 https://www.courts.go.jp/assets/hanrei/hanrei-pdf-54939.pdf
//
// ・確認できなかったこと：プロポーズの成功率・断られた割合、相談所の会員に限った指輪・場所の統計、プロポーズ前に担当者へ報告する義務の有無（各社の公開文書）、ツヴァイ公式サイトの現在の記載

const CHECKED = "2026年12月16日";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const IBJ_PROPOSE_URL = "https://www.ibjapan.com/success/propose/";
const IBJ_COLUMN_URL = "https://www.ibjapan.com/marriage/p_3928/";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const IBJ_PR_URL = "https://prtimes.jp/main/html/rd/p/000000964.000007950.html";
const IBJ_LAB_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/511/";
const NNR_MALE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";
const NNR_FEMALE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";
const NAKOUDO_FLOW_URL = "https://omiaink.com/member/flow/";
const MEMBERS_FAQ_URL = "https://www.loungemembers.com/faq";
const MEMBERS_FLOW_URL = "https://www.loungemembers.com/flow";
const MEMBERS_BLOG_URL = "https://www.loungemembers.com/blog/p_11841";
const SUNMARIE_QA_URL = "https://www.sunmarie.co.jp/qa/";
const PA_QA_URL = "https://www.p-a.jp/visitor/questions/";
const PA_FLOW_URL = "https://www.p-a.jp/service/flow/";
const ONET_FLOW_URL = "https://onet.co.jp/service/flow/";
const ONET_QA_URL = "https://onet.co.jp/service/qa/";
const MUSBELL_FAQ_URL = "https://www.musbell.co.jp/faq/";
const BELL_SITSU_URL = "https://online.bell-road.com/sitsu/";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const RINGBELL_TERMS_URL = "https://ringbell-marriage.com/terms";
const PIP_FAQ_URL = "https://pi-enmusubi.pipjapan.co.jp/faq";
const PIP_TERMS_URL = "https://pi-enmusubi.pipjapan.co.jp/terms";
const NIKO_FAQ_URL = "https://www.niko-bridal.jp/faq";
const NACODO_TOS_URL = "https://naco-do.com/tos";
const EN_FAQ_URL = "https://en-konkatsu.com/faq/";
const EN_RULE_URL = "https://en-konkatsu.com/rule/";
const ZWEI_WB_URL = "https://web.archive.org/web/20260812151220/https://www.zwei.com/service/flow/";
const ZEXY_URL = "https://souken.zexy.net/data/market2025/market2025_report.pdf";
const COURT_URL = "https://www.courts.go.jp/hanrei/54939/detail2/index.html";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type Row = {
  name: string;
  /** 成婚の定義とプロポーズの位置づけ */
  def: string;
  /** 交際期間・プロポーズの時期の目安 */
  period: string;
  /** プロポーズへの担当者の関わり */
  support: string;
  /** 成婚料の発生・支払いの時点 */
  fee: string;
  doc: string;
  url: string;
  /** before＝プロポーズ・婚約・結婚の意思確認が成婚退会の前／during＝婚約より前の段階で成婚 */
  stage: "before" | "during";
  /** 成婚＝プロポーズの成立または婚約、と記載 */
  strict?: boolean;
};

const rows: Row[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    def: "成婚＝婚約。プロポーズが成功したら成婚（婚約）となる",
    period: "お見合い日から3ヵ月間がルール。公式コラムもお見合いから3ヶ月以内を目安にプロポーズをするようすすめている",
    support: "婚活カウンセラーがプロポーズを助言。お相手のカウンセラー経由で結婚の意思を確認",
    fee: "婚前交渉、結婚の口約束・同居・同棲（宿泊を含む）、交際6ヶ月の経過などに該当した場合に発生",
    doc: "婚活の流れ、よくある質問、ルール＆マナー、公式コラム",
    url: IBJ_FLOW_URL,
    stage: "before",
    strict: true,
  },
  {
    name: "NNR（日本仲人連盟）",
    def: "交際から3ヶ月でお相手と結婚の意思が固まれば成婚",
    period: "お見合い日を起点に3か月。お相手の同意があれば最長6か月まで延長可",
    support: "プロポーズのタイミングは、所属の相談室とお相手の相談室に確認を取りながら進める",
    fee: "成婚料を納めた時点で成婚退会。結婚の口約束などでも発生",
    doc: "お見合い・交際～ご成婚までの手引き（男性用・女性用）",
    url: NNR_MALE_URL,
    stage: "before",
  },
  {
    name: "日本仲人協会",
    def: "プロポーズ後、婚約が決まったら婚活アドバイザーに連絡し、成婚退会",
    period: "「お二人の意思が固まってきたら」（期間の記載なし）",
    support: "不安なことや分からないことは婚活アドバイザーに相談",
    fee: "—",
    doc: "成婚までの流れ STEP7",
    url: NAKOUDO_FLOW_URL,
    stage: "before",
    strict: true,
  },
  {
    name: "IBJメンバーズ",
    def: "プロポーズが成功し「婚約」した時点を成婚とする",
    period: "—（流れは、真剣交際→ご両親への挨拶・プロポーズ→婚約・成婚退会）",
    support: "両親への挨拶やプロポーズプランの演出を助言",
    fee: "成婚退会をする際に一律で必要",
    doc: "よくあるご質問、入会から成婚までの流れ",
    url: MEMBERS_FAQ_URL,
    stage: "before",
    strict: true,
  },
  {
    name: "サンマリエ",
    def: "プロポーズをしてお互いに結婚の意思が固まっている、もしくはそれに近しい状態を成婚と位置づけ",
    period: "—",
    support: "お見合いや交際中のアドバイス（プロポーズに関する記載はなし）",
    fee: "—",
    doc: "よくある質問",
    url: SUNMARIE_QA_URL,
    stage: "before",
    strict: true,
  },
  {
    name: "パートナーエージェント",
    def: "真剣交際中の二人が婚約したことを成婚とし、成婚退会となる",
    period: "—",
    support: "公式サイトのサポート一覧に「プロポーズサポート」。成婚退会後も12ヵ月間フォロー",
    fee: "—",
    doc: "よくある質問、ご入会後のプロセス",
    url: PA_QA_URL,
    stage: "before",
    strict: true,
  },
  {
    name: "オーネット",
    def: "流れは「真剣交際」→「プロポーズ～ご成婚」。成婚の定義は確認したページに記載なし",
    period: "IBJ加盟相談所の会員とは、お見合い～プロポーズまで約3カ月。オーネット会員同士は交際休止が最大12ヶ月で「お二人のタイミングでご成婚へ」",
    support: "会員同士の交際は双方の担当が連携し、プロポーズの作戦会議まで対応。IBJ会員との交際でも、プロポーズに進むタイミングを先方の相談所と調整",
    fee: "会員同士は0円（「超親切お見合い」を除く）。IBJ加盟相談所の会員との成婚時は220,000円",
    doc: "ご成婚までの流れ、よくある質問",
    url: ONET_FLOW_URL,
    stage: "before",
  },
  {
    name: "ムスベル",
    def: "プロポーズをして結婚を約束した二人を成婚と位置づけ",
    period: "交際から成婚までを3ヶ月と規定",
    support: "専任仲人がその都度、成婚への意思を確認",
    fee: "成婚が決まった時点で支払う",
    doc: "よくあるご質問",
    url: MUSBELL_FAQ_URL,
    stage: "before",
    strict: true,
  },
  {
    name: "ベルロード縁結びサポート",
    def: "基本的には男性がプロポーズを行い、女性がそれを受け入れれば成婚",
    period: "仮交際と真剣交際を合わせて原則3か月、最大6か月",
    support: "—",
    fee: "成婚時のみ（80,000円）",
    doc: "よくある質問",
    url: BELL_SITSU_URL,
    stage: "before",
    strict: true,
  },
  {
    name: "リングベル",
    def: "真剣交際を経て、二人が結婚に向けた意思確認をすることを成婚とする",
    period: "交際期間は原則3ヶ月。延長して通算6ヶ月を経過した場合も成婚とみなす",
    support: "成婚（プロポーズ）までサポート",
    fee: "成婚後、退会時に支払う",
    doc: "よくある質問、利用規約 第4条",
    url: RINGBELL_FAQ_URL,
    stage: "before",
  },
  {
    name: "P!っと縁結び",
    def: "「婚約」した状態を成婚とする。結婚の口約束・宿泊なども成婚の対象",
    period: "—（延長して通算6ヶ月を経過した場合も成婚の対象）",
    support: "プロポーズを断る場合も、カウンセラーがお相手の相談所へ取り次ぐ",
    fee: "婚約が決まった時点",
    doc: "よくあるご質問、特定商取引法に基づく表示",
    url: PIP_FAQ_URL,
    stage: "before",
    strict: true,
  },
  {
    name: "nikoブライダル",
    def: "正式なプロポーズをした時（受けた時）、または親御様へ挨拶をした時点のどちらかで成婚",
    period: "—",
    support: "「婚約」までをサポート",
    fee: "—",
    doc: "よくあるご質問",
    url: NIKO_FAQ_URL,
    stage: "before",
    strict: true,
  },
  {
    name: "naco-do（ナコード）",
    def: "知り合った相手方と婚約したことを、当社所定の方法で確認したことを成婚とする。成婚を理由とする退会が成婚退会",
    period: "—",
    support: "—",
    fee: "利用規約に成婚料の記載なし",
    doc: "利用規約 第2条（2026年10月22日改定）",
    url: NACODO_TOS_URL,
    stage: "before",
    strict: true,
  },
  {
    name: "エン婚活エージェント",
    def: "結婚を視野に入れて真剣に付き合うことを決めた状態が「成婚」。結婚の約束が成立して卒業（退会）する状態は「婚約成立」として区別",
    period: "—",
    support: "婚約成立までサポート。成婚後も会員を継続するか、成婚時点で退会するかを選べる",
    fee: "成婚料は一切かからない",
    doc: "よくあるご質問 Q14・Q58、会員規約 第15条",
    url: EN_FAQ_URL,
    stage: "during",
  },
];

const total = rows.length;
const beforeCount = rows.filter((r) => r.stage === "before").length;
const strictCount = rows.filter((r) => r.strict).length;

type StepRow = { step: string; when: string; what: string };
// IBJ・NNR・IBJメンバーズの公式記載をもとに当サイトが整理したもの
const stepRows: StepRow[] = [
  { step: "1. 真剣交際で結婚後の生活を話し合う", when: "仮交際終了から1ヶ月半～2ヶ月が目安（IBJ）", what: "住まい・子ども・働き方・家計など。入籍日と同居の時期も成婚退会の前に話し合う（IBJメンバーズ）" },
  { step: "2. 親への挨拶の要否を決める", when: "プロポーズの前", what: "プロポーズ前の挨拶が必要と考える家族もいるため二人で相談（IBJ）。成婚前に一度会っておく（NNR）" },
  { step: "3. 担当者を通じてお相手の意思を確かめる", when: "プロポーズの日程を決める前", what: "カウンセラー同士の連携で、結婚の意思や希望の場面を確認（IBJ・IBJメンバーズ）" },
  { step: "4. 指輪・場所を準備する", when: "真剣交際に進んだ時点から", what: "希望の会場は予約で埋まることがあり、指輪は納期がかかる（IBJ）" },
  { step: "5. プロポーズ", when: "お見合いから3ヶ月以内が目安（IBJ）", what: "お互いの結婚の意思が固まり、婚約が成立" },
  { step: "6. 相談所へ報告し、成婚退会", when: "婚約後", what: "双方の相談室の指示に従って手続きを進め、成婚料を納めた時点で成婚退会（NNR）" },
];

type StatRow = { item: string; value: string; base: string };
const statRows: StatRow[] = [
  { item: "プロポーズがあった", value: "86.3%（自分からした42.5%・お相手からされた43.8%の合計）", base: "結婚した人821人" },
  { item: "プロポーズがなかった", value: "13.7%", base: "結婚した人821人" },
  { item: "婚約記念品があった", value: "67.1%（贈った30.5%・もらった23.6%・二人で購入13.0%の合計）", base: "結婚した人821人" },
  { item: "婚約記念品がなかった", value: "32.9%", base: "結婚した人821人" },
  { item: "婚約記念品の内容が指輪", value: "67.9%", base: "婚約記念品があった551人（複数回答）" },
  { item: "婚約記念品の指輪にかかった費用", value: "平均43.8万円", base: "指輪の金額を回答した258人" },
];

const TITLE = `結婚相談所のプロポーズはいつ？成婚退会の前が${total}件中${beforeCount}件・お見合いから3か月が目安【公式記載の比較】`;

export const metadata: Metadata = {
  title: TITLE,
  description: `結婚相談所のプロポーズは、成婚退会の前に行うのが基本です。連盟・相談所${total}件の公式記載を比較し、成婚の定義、お見合いから3か月という時期の目安、担当者の関わり、成婚料が発生する時点、指輪や場所の準備をご説明します。`,
  alternates: { canonical: "/knowledge/propose/" },
};

const faqs = [
  {
    q: "結婚相談所では、プロポーズは成婚退会の前と後のどちらにしますか？",
    a: `当サイトが${CHECKED}に確認した連盟・相談所${total}件のうち${beforeCount}件は、プロポーズ・婚約または結婚の意思確認を成婚退会の前に置いていました。IBJは「成婚＝婚約」と定義し、プロポーズが成功したら成婚となると説明しています。エン婚活エージェントは、結婚を視野に入れて真剣に付き合うことを決めた状態を「成婚」、結婚の約束が成立して退会する状態を「婚約成立」と区別しているため、成婚時点で退会した場合は、退会後にプロポーズをすることになります。`,
  },
  {
    q: "お見合いから何か月でプロポーズしますか？",
    a: "IBJは公式コラムで、お見合いから3ヶ月以内を目安にプロポーズをするようすすめています。日本仲人連盟（NNR）も交際期間をお見合い日から3か月とし、お相手の同意があれば最長6か月まで延長できるとしています。一方、2025年にIBJで成婚した会員のうち、交際開始から約120日（4ヶ月）以内に成婚を決めた人は48.9%でした。3か月は目安で、実際には延長している人も少なくないと考えられます。延長する場合は担当者への相談が必要です。",
  },
  {
    q: "プロポーズの前に担当者へ伝える必要はありますか？",
    a: "事前の報告を義務とする記載は、当サイトが確認した公開文書では見つかりませんでした。ただし、日本仲人連盟（NNR）は、プロポーズのタイミングを所属の相談室とお相手の相談室に確認を取りながら進めるよう案内しています。IBJも、お相手に気持ちを直接確認しにくい場合は、担当カウンセラーを通じて結婚の意思を確認できるとしています。当サイトでは、日程を決める前に担当者へ相談することをおすすめしています。",
  },
  {
    q: "婚約指輪がなくてもプロポーズできますか？",
    a: "確認した公式文書に、婚約指輪を成婚の条件とする記載はありませんでした。リクルートブライダル総研の「結婚マーケット調査2025」では、結婚した人の32.9%が「婚約記念品はなかった」と回答しています（相談所の会員に限った調査ではありません）。IBJは、指輪を勝手に決めるとお相手の好みに合わないことがあるとして、後からデザインを決められる仮のプロポーズリングを用意する方法も紹介しています。",
  },
  {
    q: "女性からプロポーズしてもよいですか？",
    a: "確認した公式文書に、女性からのプロポーズを禁止する記載はありませんでした。日本仲人連盟（NNR）の女性用の手引きは、結婚の意思が芽生えた時点で自分の気持ちを率直に伝えることが望ましいとし、男性がなかなか行動を起こさない場合は、相談室同士の連携で男性に背中を押してもらえるよう依頼する方法も挙げています。ベルロード縁結びサポートのように「基本的には男性がプロポーズを行い」と説明している相談所もあります。",
  },
  {
    q: "プロポーズを断る場合は、どのように伝えますか？",
    a: "P!っと縁結びは、プロポーズのお断りなどお相手に言いづらいことは、カウンセラーがお相手の相談所へ取り次ぐと案内しています。IBJと日本仲人連盟（NNR）も、交際を終了する場合はお相手に直接伝えず、担当者を通じて連絡するルールです。お断りの意思が固まった時点で、早めに担当者へご連絡ください。",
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
  description: `結婚相談所でのプロポーズの時期と成婚退会の順序、担当者の関わり、成婚料が発生する時点、指輪や場所の準備を、連盟・相談所${total}件の公式記載と公表調査で整理しています。`,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/propose/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚相談所のプロポーズ", item: "https://mu-su-bi-ba.com/knowledge/propose/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const h2Cls = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";

export default function KnowledgePropose() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚相談所のプロポーズ" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所のプロポーズはいつ？成婚退会との順序と時期の目安
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（同日に連盟・相談所の公式サイト、公表調査、裁判所の裁判例を確認。件数の集計は当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />プロポーズは、真剣交際中・成婚退会の前に行うのが基本です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>順序</strong>：確認した連盟・相談所{total}件のうち<strong>{beforeCount}件</strong>が、プロポーズ・婚約または結婚の意思確認を成婚退会の前に置いています。IBJは「成婚＝婚約」と定義しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>時期</strong>：IBJは<strong>お見合いから3ヶ月以内</strong>を目安としています。ただし、2025年の成婚者で交際約120日以内に成婚を決めた人は48.9%で、約半数はそれより長く交際しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>担当者の関わり</strong>：プロポーズの前に、担当者同士の連携でお相手の結婚の意思を確かめられる相談所があります。日程を決める前の相談をおすすめします。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>指輪と場所</strong>：指輪を成婚の条件とする公式記載は確認できませんでした。公表調査では、結婚した人の32.9%が「婚約記念品はなかった」と回答しています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2Cls}>成婚の定義とプロポーズの位置づけ（連盟・相談所{total}件の比較）</h2>
          <div className={body}>
            <p>
              プロポーズが退会の前になるか後になるかは、相談所が「成婚」をどの時点とするかで決まります。公式サイトのよくある質問・規約・会員向け手引きの記載を比較しました。「—」は、確認したページに記載がなかった項目です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1040px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>連盟・相談所</th>
                    <th className={th}>成婚の定義とプロポーズ</th>
                    <th className={th}>時期・交際期間の目安</th>
                    <th className={th}>担当者の関わり</th>
                    <th className={th}>成婚料の発生・支払いの時点</th>
                    <th className={th}>確認した文書</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.name}</td>
                      <td className={cell}>{r.def}</td>
                      <td className={cell}>{r.period}</td>
                      <td className={cell}>{r.support}</td>
                      <td className={cell}>{r.fee}</td>
                      <td className={td}><a href={r.url} {...ext}>{r.doc}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              {total}件のうち{strictCount}件は、プロポーズの成立または婚約を成婚と説明しています（サンマリエは「それに近しい状態」、nikoブライダルは親への挨拶の時点も含みます）。NNRとリングベルは「結婚の意思」が固まること・確認することを成婚とし、オーネットは活動の流れでプロポーズを成婚の直前に置いています。
            </p>
            <p>
              エン婚活エージェントは、成婚を婚約より前の段階としています。成婚後も会員を継続すれば婚約成立までサポートを受けられ、成婚時点で退会することもできます。退会後にプロポーズをする場合は担当者の支援を受けられない可能性があるため、退会の時期を決める前にご確認ください。定義の違いが成婚率に与える影響は<Link href="/knowledge/seikon-ritsu/" className={linkCls}>結婚相談所の成婚率</Link>のページでご説明しています。
            </p>
            <p className={src}>
              出典：表内の各公式文書のほか、<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>、<a href={IBJ_COLUMN_URL} {...ext}>IBJ 公式コラム（プロポーズのタイミング）</a>、<a href={NNR_FEMALE_URL} {...ext}>NNR 手引き（女性用）</a>、<a href={MEMBERS_FLOW_URL} {...ext}>IBJメンバーズ「入会から成婚までの流れ」</a>、<a href={PA_FLOW_URL} {...ext}>パートナーエージェント「ご入会後のプロセス」</a>、<a href={ONET_QA_URL} {...ext}>オーネット「よくある質問」</a>、<a href={RINGBELL_TERMS_URL} {...ext}>リングベル 利用規約</a>、<a href={PIP_TERMS_URL} {...ext}>P!っと縁結び 特定商取引法に基づく表示</a>、<a href={EN_RULE_URL} {...ext}>エン婚活エージェント 会員規約</a>（2026年7月1日改定）（いずれも{CHECKED}確認）。naco-doの利用規約はJavaScriptで表示されるページのため、ブラウザで表示した内容を確認しました。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>時期の目安は3か月、実際の成婚は約4か月が中心です</h2>
          <div className={body}>
            <p>
              IBJの交際期間はお見合い日から3ヵ月間で、この期間内に担当の婚活カウンセラーへ成婚の意思表示をするルールです。延長を希望する場合は、必ず担当者に相談します。段階別の目安は、仮交際の終了から1ヶ月半～2ヶ月の真剣交際を経てプロポーズに進む流れです。
            </p>
            <p>
              一方、IBJが2025年に成婚した会員19,112名の活動データを分析した「成婚白書」では、成婚の意思決定は交際開始から約120日（4ヶ月）付近に集中し、この期間内に決めた人は<strong>48.9%</strong>でした。残りの51.1%（当サイトによる計算）は、それより後に成婚を決めています。ここでの交際は、仮交際と真剣交際を合わせた期間です。3か月は規約上の区切りであり、延長を経て成婚する会員も多いことが分かります。ただし、通算6ヵ月を経過すると、プロポーズの有無にかかわらず成婚とみなされます。
            </p>
            <p>
              相談所以外の出会いを含む調査では、結婚までの交際期間に差があります。リクルートブライダル総研「結婚マーケット調査2025」では、付き合ってから結婚までが1年未満の人は全体で14.4%、結婚相談所を通じて出会った人で67.6%でした。平均は全体57.5か月、結婚相談所16.0か月です。ただし、結婚相談所の回答者は22人（補正後）と少ないため、参考値としてご覧ください。日数別の分布や出会い方による違いは<Link href="/knowledge/kousai-kikan/" className={linkCls}>結婚までの交際期間</Link>、仮交際から次の段階に進む判断は<Link href="/knowledge/shinken-kousai/" className={linkCls}>真剣交際とは</Link>のページで整理しています。
            </p>
            <p className={src}>
              出典：<a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a>、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「ルール＆マナー」</a>〈交際期間〉、<a href={IBJ_PR_URL} {...ext}>株式会社IBJ プレスリリース（2026年4月23日）</a>、<a href={IBJ_LAB_URL} {...ext}>IBJ結婚みらい研究所「成婚白書」</a>、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（成婚相手との交際日数は「90～119日」が最多）、<a href={ZEXY_URL} {...ext}>リクルートブライダル総研「結婚マーケット調査2025」</a> 104ページ（いずれも{CHECKED}確認）。ツヴァイの公式サイトは同日にアクセスが拒否されたため、比較表に掲載していません。<a href={ZWEI_WB_URL} {...ext}>2026年8月12日時点の保存ページ</a>では、活動のイメージとして、真剣交際から2ヶ月後にカウンセラーに相談のうえプロポーズする例が示されています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>プロポーズから成婚退会までの進め方</h2>
          <div className={body}>
            <p>IBJ・NNR・IBJメンバーズの公式記載をもとに、真剣交際から成婚退会までの手順を当サイトで整理しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>手順</th>
                    <th className={th}>時期</th>
                    <th className={th}>内容</th>
                  </tr>
                </thead>
                <tbody>
                  {stepRows.map((r) => (
                    <tr key={r.step} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><strong>{r.step}</strong></td>
                      <td className={cell}>{r.when}</td>
                      <td className={cell}>{r.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJは、真剣交際に進んでもお相手に結婚の意思があるとは限らないとして、プロポーズの前に意思を確認することが大切としています。直接確認しにくい場合は、双方のカウンセラーを通じて確かめられます。話し合う項目の一覧は<Link href="/knowledge/kari-kousai-kakunin/" className={linkCls}>仮交際で確認すること</Link>のページに掲載しています。
            </p>
            <p className={src}>
              出典：<a href={IBJ_PROPOSE_URL} {...ext}>IBJ「プロポーズのPOINT」</a>、<a href={IBJ_COLUMN_URL} {...ext}>IBJ 公式コラム</a>、<a href={NNR_MALE_URL} {...ext}>NNR 手引き（男性用）</a>〈ご成婚に向けて〉、<a href={MEMBERS_BLOG_URL} {...ext}>IBJメンバーズ「成婚退会の定義」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>正式なプロポーズの前でも、口約束で成婚とみなされることがあります</h2>
          <div className={body}>
            <p>
              IBJ・NNR・リングベル・P!っと縁結びは、「結婚の口約束」や宿泊・同棲などを成婚と同等に扱うと明記しています。指輪を渡す正式なプロポーズを後日に予定していても、結婚の約束をした時点で成婚の手続きと成婚料の対象になる可能性があります。結婚の意思を伝え合う前に、どの時点を成婚とするかを担当者にご確認ください。
            </p>
            <p>
              NNRは、成婚後に何らかの理由で入籍に至らなかった場合も、成婚料の返金は基本的に行わないとしています。退会後の結婚の扱いや各社の成婚料は<Link href="/knowledge/seikonryou-taikaigo/" className={linkCls}>退会後の結婚と成婚料</Link>、宿泊・婚前交渉の扱いは<Link href="/knowledge/konzen-kosho/" className={linkCls}>婚前交渉・宿泊のルール</Link>のページで比較しています。
            </p>
            <p>
              相談所の規約上の成婚と、法律上の婚約は別の問題です。最高裁判所は昭和38年9月5日の判決で、真実夫婦として共同生活を営む意思で婚姻を約束し、長期間にわたり関係を継続していたなどの事情のもとで、結納や同棲がなく、両親兄弟に打ち明けていなくても、婚姻の予約（婚約）の成立を認めた原審の判断を是認しました。不当に破棄した側は慰謝料の支払い義務を負うとしています。個別の約束が婚約にあたるかどうかは事情によって異なるため、当サイトでは判断できません。
            </p>
            <p className={src}>
              出典：<a href={IBJ_MANNERS_URL} {...ext}>IBJ「ルール＆マナー」</a>〈交際期間中の禁止事項〉、<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>〈成婚料は、どのタイミングでかかりますか？〉、<a href={NNR_MALE_URL} {...ext}>NNR 手引き</a>、<a href={RINGBELL_TERMS_URL} {...ext}>リングベル 利用規約</a> 第4条、<a href={PIP_FAQ_URL} {...ext}>P!っと縁結び「よくあるご質問」</a>、<a href={COURT_URL} {...ext}>裁判所 裁判例検索（最高裁判所第一小法廷 昭和38年9月5日判決・昭和37年(オ)第1200号）</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>指輪や場所は必要か</h2>
          <div className={body}>
            <p>
              確認した公式文書に、指輪や特別な場所を成婚の条件とする記載はありませんでした。結婚した人を対象とした公表調査の結果は次のとおりです。<strong>結婚相談所の会員に限った調査ではない</strong>ため、一般的な傾向としてご覧ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>項目</th>
                    <th className={th}>結果</th>
                    <th className={th}>対象</th>
                  </tr>
                </thead>
                <tbody>
                  {statRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.item}</td>
                      <td className={cell}>{r.value}</td>
                      <td className={cell}>{r.base}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              指輪を用意する場合は納期に注意が必要です。IBJは、セミオーダーで3週間～1ヶ月半ほど、フルオーダーで2～3ヶ月を挙げています。真剣交際の目安は1ヶ月半～2ヶ月のため、真剣交際に進んでからフルオーダーの指輪を注文すると、プロポーズの時期に間に合わないことがあります。IBJは、好みの違いを避ける方法として、デート中に指輪を見に行くことや、後からデザインを決められる仮のプロポーズリングも紹介しています。
            </p>
            <p>
              場所について、IBJは夜景の見えるレストラン・チャペル・二人の思い出の場所・自宅などを例に挙げています。希望の会場は予約が埋まることがあるため、真剣交際に進んだ段階で段取りを考えるよう案内しています。IBJメンバーズは、お相手の希望を、カウンセラー同士の連携でそれとなく確認できる場合があるとしています。
            </p>
            <p className={src}>
              出典：<a href={ZEXY_URL} {...ext}>リクルートブライダル総研「結婚マーケット調査2025」【既婚編】</a> 65～67・105ページ（2024年4月～2025年3月に結婚した全国20～49歳の男女821人、2025年5月12日～20日にインターネット調査、ウエイトバック集計。人数は補正後の値）。「あった」の割合は、内訳を合計した当サイトによる計算です。指輪・場所は<a href={IBJ_COLUMN_URL} {...ext}>IBJ 公式コラム</a>、<a href={IBJ_PROPOSE_URL} {...ext}>IBJ「プロポーズのPOINT」</a>、<a href={MEMBERS_BLOG_URL} {...ext}>IBJメンバーズ 公式ブログ</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>プロポーズの前に担当者へ確認したいこと</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>成婚の定義</strong>：プロポーズの成立か、結婚の意思確認か、真剣な交際の開始か。お相手が別の相談所の会員の場合は、双方の定義を確認します。</li>
              <li><strong>交際期間の期限</strong>：お見合い日から数えた期限と、延長の手続き。</li>
              <li><strong>お相手の意思</strong>：結婚の意思、希望する時期、親への挨拶の順序。</li>
              <li><strong>成婚料</strong>：発生する時点、支払期限、入籍に至らなかった場合の扱い。</li>
              <li><strong>成婚退会の時期</strong>：退会後に受けられる支援の範囲。IBJメンバーズは、カウンセラーの支援は成婚退会の前までとし、入籍日を決めてから退会するようすすめています。パートナーエージェントは、成婚退会後も12ヵ月間のフォローを無料で行うとしています。</li>
            </ul>
            <p className={src}>
              出典：<a href={MEMBERS_BLOG_URL} {...ext}>IBJメンバーズ「成婚退会の定義」</a>、<a href={PA_FLOW_URL} {...ext}>パートナーエージェント「ご入会後のプロセス」</a>（いずれも{CHECKED}確認）。確認項目は当サイトの整理です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>当サイトで確認できなかったこと</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li>結婚相談所でのプロポーズの成功率や、断られた割合を示す公表データ</li>
              <li>結婚相談所の会員に限った、婚約指輪の有無やプロポーズの場所に関する統計</li>
              <li>プロポーズの前に担当者へ報告することを義務とする規約の有無（会員向け資料で定められている可能性があります）</li>
              <li>ツヴァイ公式サイトの現在の記載（{CHECKED}はアクセスが拒否されたため未確認）</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/shinken-kousai/" className={pill}>真剣交際とは</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className={pill}>仮交際で確認すること</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className={pill}>退会後の結婚と成婚料</Link>
            <Link href="/knowledge/seikon-ritsu/" className={pill}>結婚相談所の成婚率</Link>
            <Link href="/knowledge/konzen-kosho/" className={pill}>婚前交渉・宿泊のルール</Link>
            <Link href="/knowledge/kekkonsoudanjo-toha/" className={pill}>結婚相談所とは</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

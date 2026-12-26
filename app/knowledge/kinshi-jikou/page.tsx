import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 結婚相談所の会員に禁止されていること（お見合い時の連絡先交換、複数交際、婚前交渉・宿泊、金銭、勧誘、会員情報、SNS、虚偽申告・独身要件、交際終了後の連絡）を、
// 連盟・相談所の公開文書7件で 2026-12-26 に当サイトが直接取得して確認したもの（推測で埋めていない）。原本は /tmp/kw1226n2-mu/kinshi-jikou/raw/、根拠一覧は verify.md。
// ・IBJ ルール＆マナー https://www.ibjapan.com/success/manners/ 〈情報の取り扱い〉〈プロフィール情報の変更〉〈お見合い時の禁止事項〉〈交際期間中の禁止事項〉〈交際終了の流れ〉
//   よくある質問 https://www.ibjapan.com/faq/ 〈仮交際は何人まで同時に交際できますか？〉ほか、コラム https://www.ibjapan.com/marriage/p_7720/ （投稿日 2019/08/28）
// ・NNR 手引き（男性用）https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf （版表記 202604、PDF作成日 2026-10-06）
// ・日本仲人協会 よくあるご質問 https://omiaink.com/member/faq/
// ・naco-do 利用規約 https://naco-do.com/tos 第6条・第8条・第9条・第11条（2026年10月22日改定。headless で取得）
// ・リングベル 利用規約 https://ringbell-marriage.com/terms 第2条・第4条・第11条・第12条・第18条（改定日の表示なし）
// ・スマリッジ 利用規約 https://s-marriage.jp/userpolicy/ 第3条・第11条・第20条（2026年10月13日改定。サービスは不正アクセスにより一時停止中）
// ・エン婚活エージェント 会員規約 第16条・第24条（2026年7月1日改定）・よくあるご質問 Q47・Q51・Q52。公式は 503 のため Internet Archive 2026-11-17 保存版
// ・補足：東京フォリパートナー https://folli.jp/faq/ 、オーネット https://onet.co.jp/service/qa/ 、IBJメンバーズ https://www.loungemembers.com/faq 、
//   パートナーエージェント https://www.p-a.jp/policy/rule/ 、サンマリエ https://www.sunmarie.co.jp/qa/ 、TMS https://www.nakoudonet.com/faq/ 、良縁ネット https://www.yoi-en.com/faq
// ・件数（7件・9項目・各項目の「禁止と明記」の数）は sources・items・cells から計算している。行を変えると表示も変わる。title の数も合わせて直す。
// ・婚前交渉・宿泊（konzen-kosho）、手つなぎ・キス（shinken-skinship）、掛け持ち（kakemochi）、個人情報（kojinjouhou）、金銭と結婚詐欺（kekkon-sagi）、
//   仮交際の同時交際（kari-kousai-kakunin）の詳細は各ページに任せ、同じ出典の値はそれらと一致させている。

const CHECKED = "2026年12月26日";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners/";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const IBJ_SHINKEN_URL = "https://www.ibjapan.com/marriage/p_7720/";
const NNR_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";
const NAKOUDO_FAQ_URL = "https://omiaink.com/member/faq/";
const NACODO_TOS_URL = "https://naco-do.com/tos";
const RINGBELL_TERMS_URL = "https://ringbell-marriage.com/terms";
const SMARRIAGE_TERMS_URL = "https://s-marriage.jp/userpolicy/";
const EN_RULE_ARCHIVE = "https://web.archive.org/web/20261117171223/https://en-konkatsu.com/rule/";
const EN_FAQ_ARCHIVE = "https://web.archive.org/web/20261117185129/https://en-konkatsu.com/faq/";
const FOLLI_FAQ_URL = "https://folli.jp/faq/";
const ONET_QA_URL = "https://onet.co.jp/service/qa/";
const MEMBERS_FAQ_URL = "https://www.loungemembers.com/faq";
const PA_RULE_URL = "https://www.p-a.jp/policy/rule/";
const SUNMARIE_QA_URL = "https://www.sunmarie.co.jp/qa/";
const TMS_FAQ_URL = "https://www.nakoudonet.com/faq/";
const YOIEN_FAQ_URL = "https://www.yoi-en.com/faq";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type Doc = { label: string; url: string };

type SourceId = "ibj" | "nnr" | "nakoudo" | "nacodo" | "ringbell" | "smarriage" | "en";

type Source = { id: SourceId; name: string; short: string; kind: string; docs: Doc[]; date: string };

const sources: Source[] = [
  {
    id: "ibj",
    name: "IBJ（日本結婚相談所連盟）",
    short: "IBJ",
    kind: "連盟",
    docs: [
      { label: "お見合いと交際のルール＆マナー", url: IBJ_MANNERS_URL },
      { label: "よくある質問", url: IBJ_FAQ_URL },
      { label: "真剣交際のコラム", url: IBJ_SHINKEN_URL },
    ],
    date: "改定日の表示なし",
  },
  {
    id: "nnr",
    name: "NNR（日本仲人連盟）",
    short: "NNR",
    kind: "連盟",
    docs: [{ label: "お見合い・交際～ご成婚までの手引き（男性用PDF）", url: NNR_URL }],
    date: "版表記 202604",
  },
  {
    id: "nakoudo",
    name: "日本仲人協会",
    short: "日本仲人協会",
    kind: "協会",
    docs: [{ label: "よくあるご質問", url: NAKOUDO_FAQ_URL }],
    date: "改定日の表示なし",
  },
  {
    id: "nacodo",
    name: "naco-do（ナコード）",
    short: "naco-do",
    kind: "相談所",
    docs: [{ label: "利用規約", url: NACODO_TOS_URL }],
    date: "2026年10月22日改定",
  },
  {
    id: "ringbell",
    name: "リングベル",
    short: "リングベル",
    kind: "相談所",
    docs: [{ label: "利用規約", url: RINGBELL_TERMS_URL }],
    date: "改定日の表示なし",
  },
  {
    id: "smarriage",
    name: "スマリッジ",
    short: "スマリッジ",
    kind: "相談所",
    docs: [{ label: "利用規約", url: SMARRIAGE_TERMS_URL }],
    date: "2026年10月13日改定（サービスは一時停止中）",
  },
  {
    id: "en",
    name: "エン婚活エージェント",
    short: "エン婚活",
    kind: "相談所",
    docs: [
      { label: "会員規約（2026年11月17日の保存版）", url: EN_RULE_ARCHIVE },
      { label: "よくあるご質問（同）", url: EN_FAQ_ARCHIVE },
    ],
    date: "会員規約は2026年7月1日改定",
  },
];

type ItemId = "contact" | "multi" | "stay" | "money" | "solicit" | "info" | "sns" | "false" | "after";

type Item = { id: ItemId; label: string; more?: { href: string; text: string } };

const items: Item[] = [
  { id: "contact", label: "お見合いの場での連絡先交換・デートの誘い" },
  { id: "multi", label: "複数の方との同時交際", more: { href: "/knowledge/kari-kousai-kakunin/", text: "仮交際で確認すること" } },
  { id: "stay", label: "婚前交渉・宿泊", more: { href: "/knowledge/konzen-kosho/", text: "婚前交渉・宿泊のルール" } },
  { id: "money", label: "金銭の授受・貸し借り、高額な贈り物", more: { href: "/knowledge/kekkon-sagi/", text: "結婚相談所と結婚詐欺" } },
  { id: "solicit", label: "営業・勧誘（物品販売・宗教など）" },
  { id: "info", label: "会員情報の第三者への開示・持ち出し", more: { href: "/knowledge/kojinjouhou/", text: "結婚相談所の個人情報の扱い" } },
  { id: "sns", label: "SNS・ブログへの書き込み" },
  { id: "false", label: "虚偽の登録・独身でない方の入会" },
  { id: "after", label: "交際終了後の連絡" },
];

/** ban=禁止と明記 / banDeem=禁止と明記し成婚とみなす / deem=成婚とみなす（禁止の文言なし） / note=定めあり（禁止以外） / none=記載なし */
type Mark = "ban" | "banDeem" | "deem" | "note" | "none";

const markLabel: Record<Mark, string> = {
  ban: "禁止と明記",
  banDeem: "禁止と明記・成婚扱い",
  deem: "成婚とみなす",
  note: "定めあり（禁止以外）",
  none: "記載なし",
};

type Cell = { m: Mark; t: string; at: string };

const N: Cell = { m: "none", t: "", at: "" };

const cells: Record<ItemId, Record<SourceId, Cell>> = {
  contact: {
    ibj: { m: "ban", t: "「お見合い時に、名刺交換を含む当人同士での連絡先交換は禁止です。」「交際成立まで、お食事やデートに誘うのは禁止です。」", at: "ルール＆マナー〈お見合い時の禁止事項〉" },
    nnr: { m: "ban", t: "お見合いで「名刺を渡す」ことを、厳禁とする発言・行動に挙げている。連絡先は交際成立後に「相談室を通じて」交換", at: "手引き〈発言・行動に注意しましょう〉〈交際開始（仮交際）〉" },
    nakoudo: N,
    nacodo: N,
    ringbell: N,
    smarriage: N,
    en: { m: "note", t: "お見合い時は「お互いの連絡先や個人情報を交換することはお控えください」。双方の承諾後にシステムで連絡先が開示される", at: "よくあるご質問 Q47" },
  },
  multi: {
    ibj: { m: "note", t: "「仮交際に人数制限はありません。」真剣交際では「お相手を一人に絞らなくてはいけません」", at: "よくある質問、真剣交際のコラム" },
    nnr: N,
    nakoudo: { m: "ban", t: "「同時に2名以上の方と交際することは禁止しております。」交際中に別の方とお見合いをすることは可能", at: "よくあるご質問" },
    nacodo: N,
    ringbell: N,
    smarriage: N,
    en: { m: "note", t: "「交際」の段階は「複数名の方と交際が可能」。双方が1対1を希望した場合に真剣交際へ移行", at: "よくあるご質問 Q51" },
  },
  stay: {
    ibj: { m: "banDeem", t: "「交際期間中の旅行や婚前交渉、金銭の授受・貸借は禁止です。」「宿泊」「宿泊をともなう旅行」「婚前交渉」などは「成婚」とみなす", at: "ルール＆マナー〈交際期間中の禁止事項〉" },
    nnr: { m: "banDeem", t: "「婚前交渉、高額品の進呈、金銭の授受、高額商品の販売などは禁止です。」宿泊を伴う旅行（別室でも同等）・婚前交渉などは成婚と同等", at: "手引き〈交際期間の注意事項〉" },
    nakoudo: N,
    nacodo: { m: "ban", t: "「成婚とみなされる行為（宿泊、同棲、婚前交渉）を交際期間中に行うこと」を禁止行為と規定", at: "利用規約 第8条(12)" },
    ringbell: { m: "deem", t: "「宿泊」「宿泊を伴う旅行」「婚前交渉」などは「成婚」とみなす", at: "利用規約 第4条1項⑥" },
    smarriage: { m: "none", t: "記載なし（加盟する各連盟の利用規約・ガイドラインの遵守を規定）", at: "利用規約 第11条" },
    en: { m: "ban", t: "「宿泊を伴うデートは原則禁止しております。」", at: "よくあるご質問 Q52" },
  },
  money: {
    ibj: { m: "ban", t: "「金銭の授受・貸借は禁止です」（交際期間中）", at: "ルール＆マナー〈交際期間中の禁止事項〉" },
    nnr: { m: "ban", t: "交際中の「高額なプレゼントの授受や要求」「金品の貸し借り」は「すべて禁止されています」", at: "手引き〈交際開始（仮交際）〉" },
    nakoudo: N,
    nacodo: { m: "ban", t: "「交際中の会員同士による物品や金銭の授受・貸借」を禁止行為と規定", at: "利用規約 第8条(13)" },
    ringbell: { m: "ban", t: "「会員間で金銭授受・貸借」などをしてはならないと規定", at: "利用規約 第11条1項" },
    smarriage: N,
    en: N,
  },
  solicit: {
    ibj: N,
    nnr: { m: "ban", t: "交際中の「営業・勧誘などのセールス行為」を禁止。お見合いで「物品を販売する・紹介する」ことも厳禁", at: "手引き〈交際開始（仮交際）〉〈発言・行動に注意しましょう〉" },
    nakoudo: N,
    nacodo: N,
    ringbell: { m: "ban", t: "営利目的・営業活動などの行為、「サービス、物品等の販売、宗教の勧誘」をしてはならないと規定", at: "利用規約 第11条1項" },
    smarriage: { m: "ban", t: "「会員間での勧誘行為等、本サービスの目的を逸する行為をしてはならず」と規定", at: "利用規約 第11条" },
    en: { m: "ban", t: "「会員間での勧誘行為等、本サービスの目的を逸する行為をしてはならず」と規定", at: "会員規約 第16条(5)" },
  },
  info: {
    ibj: { m: "ban", t: "「郵送物及びパソコン・スマートフォン等ご利用端末上の会員プロフィール情報を第三者に閲覧させることは禁止です。」", at: "ルール＆マナー〈情報の取り扱い〉" },
    nnr: N,
    nakoudo: N,
    nacodo: { m: "ban", t: "本サービスの情報の複製、送信、譲渡（会員同士の売買を含む）、無断転載、二次使用などを禁止", at: "利用規約 第11条3項" },
    ringbell: { m: "ban", t: "「当社を通じて入手した情報を当社の許可なく印刷、改ざん、廃棄、流用、及び第三者への漏洩などをしてはなりません。」", at: "利用規約 第11条5項" },
    smarriage: { m: "ban", t: "他の会員に関する情報を「第三者へ一切漏らさないこと」。画面上の顔写真の撮影やメモも、許可なく行わないことと規定", at: "利用規約 第11条" },
    en: { m: "ban", t: "他の会員に関する情報を「第三者へ一切漏らさないこと」。画面上の顔写真の撮影やメモも、許可なく行わないことと規定", at: "会員規約 第16条(4)" },
  },
  sns: {
    ibj: { m: "ban", t: "活動中の事柄や交際状況の詳細、お相手への印象などを「不特定多数の閲覧者がいるSNSやブログ、掲示板などに書き込むことは厳禁です。」", at: "ルール＆マナー〈情報の取り扱い〉" },
    nnr: N,
    nakoudo: N,
    nacodo: N,
    ringbell: N,
    smarriage: N,
    en: N,
  },
  false: {
    ibj: { m: "note", t: "情報の変更を連絡せず「古い情報を掲載したままだと虚偽記載となり」と案内。入会の対象は18歳以上の独身男女で、独身証明書が必要", at: "ルール＆マナー〈プロフィール情報の変更〉、よくある質問" },
    nnr: N,
    nakoudo: N,
    nacodo: { m: "note", t: "「20歳以上で、独身の方のみが利用可能なサービスです。」登録情報に虚偽があった場合は登録の拒否・取消の対象", at: "利用規約 第6条1項・6項(2)" },
    ringbell: { m: "ban", t: "「提出書類、及びその他登録事項に虚偽の内容を記載してはなりません。」会員資格は「20歳以上の独身」", at: "利用規約 第11条2項・第2条(2)" },
    smarriage: { m: "ban", t: "「提供した登録情報に偽りがないようにすること」。入会資格は20歳以上65歳未満の独身者で、婚約者や事実上の婚姻関係にある方がいないこと", at: "利用規約 第11条・第3条" },
    en: { m: "ban", t: "「提供した登録情報に偽りがないこと」を会員の義務と規定。入会は独身であることが条件", at: "会員規約 第16条(1)、よくあるご質問" },
  },
  after: {
    ibj: { m: "ban", t: "「交際が終了したお相手に直接連絡をとることなどは厳禁です。」連絡先は速やかに削除", at: "ルール＆マナー〈交際終了の流れ〉" },
    nnr: { m: "ban", t: "「交際終了後はお相手と連絡を取る事は禁止ですので直ちに連絡先の削除をお願いします。」", at: "手引き〈交際のお断りについて〉" },
    nakoudo: N,
    nacodo: N,
    ringbell: { m: "ban", t: "交際終了の連絡を受けた場合は「直ちに通信・交際を停止・終了し」、個人情報を削除しなければならないと規定。つきまといなどのストーカー行為も禁止", at: "利用規約 第11条6項" },
    smarriage: N,
    en: { m: "ban", t: "「交際中止後は、速やかに相手方の連絡先その他個人情報を破棄するものとし、連絡も取ってはならないこと」", at: "会員規約 第16条(7)" },
  },
};

const isBan = (m: Mark) => m === "ban" || m === "banDeem";
const banCount = (id: ItemId) => sources.filter((s) => isBan(cells[id][s.id].m)).length;
const definedCount = (id: ItemId) => sources.filter((s) => cells[id][s.id].m !== "none").length;
const S = sources.length;
const I = items.length;

type PenaltyRow = { name: string; text: string; at: string; url: string };

const penaltyRows: PenaltyRow[] = [
  {
    name: "IBJ",
    text: "外泊・旅行に行った場合、婚前交渉の事実が明白になった場合は、成婚の意思の有無にかかわらず成婚とみなし成婚退会。SNS等への書き込みは、内容によって活動を継続できなくなることがある。退会後に活動で知り合った方と報告なく成婚した場合は、調査費用および成婚料相当。公式コラムは、ルールを破ると強制退会になることもあると説明",
    at: "ルール＆マナー〈情報の取り扱い〉〈交際期間中の禁止事項〉、真剣交際のコラム",
    url: IBJ_MANNERS_URL,
  },
  {
    name: "NNR",
    text: "宿泊を伴う旅行・婚前交渉などは成婚扱いとなり成婚料が発生し、入籍に至らなかった場合も返金は基本的に行わない。交際終了後や退会後に相談室を通さず交際相手と成婚した場合は、違約金として成婚料の倍額",
    at: "手引き〈交際期間について〉〈ご成婚〉",
    url: NNR_URL,
  },
  {
    name: "naco-do",
    text: "第8条の禁止行為に違反した場合、利用停止または強制退会などの措置。利用停止となった場合は進行中のお見合いを強制キャンセル、交際を強制終了とし、お見合い1件につき10,000円、一度もデートしていない交際1件につき10,000円の違約金。交際終了後の物品の返却に当社が介入する場合は手数料5,500円",
    at: "利用規約 第8条・第9条3項・4項",
    url: NACODO_TOS_URL,
  },
  {
    name: "リングベル",
    text: "会員の責務に違反し、当社が相当と判断した場合は登録を抹消し、受領金は返金しない。成婚を隠ぺいして退会した場合の違約金は220,000円",
    at: "利用規約 第12条・第18条",
    url: RINGBELL_TERMS_URL,
  },
  {
    name: "スマリッジ",
    text: "規約や会員の義務に違反した場合、事前の通知なく利用の一時停止または解約。解約された場合は、解約日の属する月の1か月分の利用料金を一括で支払う",
    at: "利用規約 第20条",
    url: SMARRIAGE_TERMS_URL,
  },
  {
    name: "エン婚活エージェント",
    text: "規約や会員の義務に違反した場合、事前の通知なく利用の一時停止または契約の解除。解約された場合は、解約日の属する月の1か月分の利用料金を一括で支払う",
    at: "会員規約 第24条（2026年11月17日の保存版）",
    url: EN_RULE_ARCHIVE,
  },
];

const TITLE = "結婚相談所の禁止事項｜連絡先交換・複数交際・金銭・SNSなど9項目を連盟・相談所の規約7件で比較";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "結婚相談所の会員に禁止されていることを、IBJ・日本仲人連盟・日本仲人協会・naco-doなど7件の規約・会員向け手引きで比較しました。お見合い時の連絡先交換、複数交際、婚前交渉・宿泊、金銭の貸し借り、勧誘、会員情報、SNS、虚偽申告、交際終了後の連絡の9項目と、違反時の扱い・違約金を掲載しています。",
  alternates: { canonical: "/knowledge/kinshi-jikou/" },
};

const faqs = [
  {
    q: "結婚相談所で禁止されていることは何ですか？",
    a: `当サイトが${CHECKED}に7件の規約・会員向け手引きを確認したところ、禁止と明記している文書が多かったのは、会員情報の第三者への開示（7件中5件）、交際中の金銭の授受・貸し借り（4件）、交際終了後に相手へ直接連絡すること（4件）でした。婚前交渉・宿泊は、IBJと日本仲人連盟が禁止したうえで成婚とみなし、naco-doも禁止行為としています。具体的な範囲は相談所ごとに異なるため、契約前に会員規約をご確認ください。`,
  },
  {
    q: "お見合いの場で連絡先を交換してもよいですか？",
    a: "IBJは「お見合い時に、名刺交換を含む当人同士での連絡先交換は禁止です。」と定め、交際成立までお食事やデートに誘うことも禁止しています。日本仲人連盟の手引きも、お見合いで名刺を渡すことを厳禁としています。連絡先は、交際が成立した後に担当者を通じて交換します。",
  },
  {
    q: "複数の人と同時に交際してもよいですか？",
    a: "扱いは連盟・相談所によって異なります。IBJは仮交際に人数制限はないとし、真剣交際ではお相手を一人に絞るとしています。一方、日本仲人協会は「同時に2名以上の方と交際することは禁止しております。」と案内しています。複数の相談所に同時に入会する掛け持ちは別の論点で、掛け持ちのページでご説明しています。",
  },
  {
    q: "交際相手にお金を貸してもよいですか？",
    a: "当サイトが確認した7件のうち、IBJ・日本仲人連盟・naco-do・リングベルの4件が、交際中の金銭の授受や貸し借りを禁止と明記していました。日本仲人連盟は、禁止行為を受けた場合は相談所に相談するよう案内しています。お金を求められた場合は応じず、担当者にご相談ください。",
  },
  {
    q: "婚活の様子をSNSに書いてもよいですか？",
    a: "IBJは、活動中の事柄や交際状況の詳細、お相手への印象などを、不特定多数の閲覧者がいるSNSやブログ、掲示板などに書き込むことは厳禁とし、内容によっては活動を継続できなくなることもあるとしています。ほかの6件の公開文書にSNSを名指しした記載は確認できませんでしたが、会員情報を第三者に漏らすことは、IBJを含む7件中5件が禁止しています。",
  },
  {
    q: "禁止事項に違反すると、どうなりますか？",
    a: "定め方は文書ごとに異なります。naco-doは利用停止または強制退会などの措置をとり、利用停止時の違約金をお見合い・未デートの交際1件につき10,000円と定めています。リングベルは登録抹消のうえ受領金を返金しないとし、成婚を隠して退会した場合の違約金を220,000円としています。IBJ・日本仲人連盟では、宿泊や婚前交渉は成婚とみなされ、成婚料の対象になります。",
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
    "結婚相談所の会員に禁止されている行為を、連盟・協会・相談所の規約と会員向け手引き7件で項目別に比較し、原文の引用と条番号、違反時の扱いと違約金を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kinshi-jikou/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚相談所の禁止事項", item: "https://mu-su-bi-ba.com/knowledge/kinshi-jikou/" },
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
const h3 = "text-base font-medium text-[#2C2C2C] pt-2";
const sec = "mb-12 w-full min-w-0";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const note = "text-xs text-[#2C2C2C]/55";

const markCls: Record<Mark, string> = {
  ban: "text-[#A08447] font-medium",
  banDeem: "text-[#A08447] font-medium",
  deem: "text-[#2C2C2C]/80",
  note: "text-[#2C2C2C]/75",
  none: "text-[#2C2C2C]/40",
};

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

export default function KnowledgeKinshiJikou() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚相談所の禁止事項" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所の禁止事項：連絡先交換・複数交際・金銭・SNSなどを規約で比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（規約・手引きは、同日に連盟・協会・結婚相談所の公式サイトで確認。件数の集計は当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />会員情報の持ち出し・金銭の貸し借り・交際終了後の連絡は、7件中4〜5件が禁止と明記しています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>共通する禁止</strong>：確認した{S}件のうち、会員情報の第三者への開示は<strong>{banCount("info")}件</strong>、交際中の金銭の授受・貸し借りは<strong>{banCount("money")}件</strong>、交際終了後の連絡は<strong>{banCount("after")}件</strong>が禁止と明記していました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>婚前交渉・宿泊</strong>：IBJ・日本仲人連盟は禁止したうえで<strong>成婚とみなし</strong>、成婚料の対象とします。naco-doは禁止行為、リングベルは成婚とみなす行為としています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>扱いが分かれる項目</strong>：複数の方との同時交際は、IBJが仮交際に人数制限なし、日本仲人協会は2名以上との交際を禁止です。SNSへの書き込みを名指しで禁止していたのはIBJのみでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>違反した場合</strong>：利用停止・強制退会・登録抹消のほか、naco-doは違約金1件10,000円、リングベルは成婚を隠して退会した場合に220,000円と定めています。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>禁止事項の早見表（{I}項目×{S}件）</h2>
          <div className={body}>
            <p>
              連盟・協会の会員向けルールと、結婚相談所の利用規約・会員規約のうち、公開されている{S}件を確認しました。「記載なし」は、確認した公開文書に記載がなかったことを示し、認められているという意味ではありません。会員向けの契約書面や担当者からの案内で、別に定められている場合があります。
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[1040px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={thName}>項目</th>
                    {sources.map((s) => (
                      <th key={s.id} className={th}>{s.short}</th>
                    ))}
                    <th className={th}>禁止と明記</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((it) => (
                    <tr key={it.id} className="border-t border-[#E5DCCF] align-top">
                      <td className={tdName}>{it.label}</td>
                      {sources.map((s) => {
                        const c = cells[it.id][s.id];
                        return (
                          <td key={s.id} className={`px-4 py-3 whitespace-normal ${markCls[c.m]}`}>{markLabel[c.m]}</td>
                        );
                      })}
                      <td className={td}>{banCount(it.id)}件</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「禁止と明記」は、禁止・厳禁・してはならない・義務などの表現で定めている件数です。「成婚とみなす」は、禁止の文言はないものの成婚料の対象とする定め、「定めあり（禁止以外）」は、条件や控えるよう求める案内があるものを示します。
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={thName}>連盟・相談所</th>
                    <th className={th}>種別</th>
                    <th className={th}>確認した文書</th>
                    <th className={th}>改定日など</th>
                  </tr>
                </thead>
                <tbody>
                  {sources.map((s) => (
                    <tr key={s.id} className="border-t border-[#E5DCCF] align-top">
                      <td className={tdName}>{s.name}</td>
                      <td className={td}>{s.kind}</td>
                      <td className={td}><DocLinks docs={s.docs} /></td>
                      <td className={cell}>{s.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={note}>
              出典：表内の各公式文書（いずれも{CHECKED}確認）。naco-doの利用規約はブラウザで表示した内容を確認しました。エン婚活エージェントの公式サイトは{CHECKED}時点でメンテナンス中のため、Internet Archiveの2026年11月17日の保存版で確認しています。スマリッジは、公式サイトで不正アクセスによるサービスの一時停止が告知されていますが、利用規約は閲覧できました。件数は当サイトが数えたものです。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>項目別の定め（原文と条番号）</h2>
          <div className={body}>
            <p>
              早見表で「記載なし」以外の定めがあった箇所について、原文の短い引用（かぎ括弧内）と、該当する条番号・見出しを項目別に掲載します。かぎ括弧の外は当サイトによる要約です。
            </p>
            {items.map((it) => (
              <div key={it.id} className="space-y-3">
                <h3 className={h3}>{it.label}（{S}件中、定めあり{definedCount(it.id)}件）</h3>
                <div className="w-full overflow-x-auto">
                  <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                    <thead>
                      <tr className="bg-[#FAF7F2] text-left">
                        <th className={thName}>連盟・相談所</th>
                        <th className={th}>扱い</th>
                        <th className={th}>定めの内容</th>
                        <th className={th}>箇所</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sources
                        .filter((s) => cells[it.id][s.id].m !== "none" || cells[it.id][s.id].t !== "")
                        .map((s) => {
                          const c = cells[it.id][s.id];
                          return (
                            <tr key={s.id} className="border-t border-[#E5DCCF] align-top">
                              <td className={tdName}>{s.name}</td>
                              <td className={`px-4 py-3 whitespace-normal ${markCls[c.m]}`}>{markLabel[c.m]}</td>
                              <td className={cell}>{c.t}</td>
                              <td className={cell}>{c.at}</td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
                {it.more && (
                  <p>
                    詳しくは<Link href={it.more.href} className={linkCls}>{it.more.text}</Link>のページでご説明しています。
                  </p>
                )}
              </div>
            ))}
            <p className={note}>
              出典：<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>・<a href={IBJ_FAQ_URL} {...ext}>同「よくある質問」</a>・<a href={IBJ_SHINKEN_URL} {...ext}>同「結婚相談所の真剣交際とは？」</a>、<a href={NNR_URL} {...ext}>NNR「お見合い・交際～ご成婚までの手引き」男性用</a>、<a href={NAKOUDO_FAQ_URL} {...ext}>日本仲人協会「よくあるご質問」</a>、<a href={NACODO_TOS_URL} {...ext}>naco-do 利用規約</a>、<a href={RINGBELL_TERMS_URL} {...ext}>リングベル 利用規約</a>、<a href={SMARRIAGE_TERMS_URL} {...ext}>スマリッジ 利用規約</a>、エン婚活エージェント <a href={EN_RULE_ARCHIVE} {...ext}>会員規約</a>・<a href={EN_FAQ_ARCHIVE} {...ext}>よくあるご質問</a>（保存版）（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>他のページで詳しく扱っている禁止事項</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>婚前交渉・宿泊</strong>：成婚とみなす相談所と、禁止と定める相談所の違い、成婚料の扱いは<Link href="/knowledge/konzen-kosho/" className={linkCls}>婚前交渉・宿泊のルール</Link>で比較しています。</li>
              <li><strong>手をつなぐ・キス</strong>：IBJは初デートで無理やり手をつなぐこと、ボディタッチを不可としています。交際の段階ごとの扱いは<Link href="/knowledge/shinken-skinship/" className={linkCls}>真剣交際で手をつなぐ・キスのルール</Link>でご説明しています。</li>
              <li><strong>複数の相談所への入会（掛け持ち）</strong>：同時交際とは別の論点です。可否と、真剣交際に入ったときの他社の扱いは<Link href="/knowledge/kakemochi/" className={linkCls}>結婚相談所の掛け持ち</Link>で確認できます。</li>
              <li><strong>会員の個人情報</strong>：会員情報が連盟内でいつ・どこまで共有されるかは<Link href="/knowledge/kojinjouhou/" className={linkCls}>結婚相談所の個人情報の扱い</Link>でご説明しています。</li>
              <li><strong>お見合いのキャンセル</strong>：キャンセル料・違約金の金額は<Link href="/knowledge/omiai-cancel/" className={linkCls}>お見合いのキャンセル料</Link>で比較しています。</li>
            </ul>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>違反した場合の扱いと違約金</h2>
          <div className={body}>
            <p>
              違反時の扱いを公開文書で確認できたのは、{S}件のうち{penaltyRows.length}件です。日本仲人協会のよくあるご質問には、違反時の扱いの記載はありませんでした。
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={thName}>連盟・相談所</th>
                    <th className={th}>違反時の扱い・違約金</th>
                    <th className={th}>箇所</th>
                  </tr>
                </thead>
                <tbody>
                  {penaltyRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={tdName}>{r.name}</td>
                      <td className={cell}>{r.text}</td>
                      <td className={cell}><a href={r.url} {...ext}>{r.at}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJ加盟の東京フォリパートナーも、よくある質問で、成婚を隠ぺいして退会した場合の違約金を「成婚料相当」としています。規約上の措置は「当社が判断した場合」などの条件付きで定められており、違反があれば必ず退会処分になるとは限りません。実際の運用は所属の相談所にご確認ください。
            </p>
            <p className={note}>
              出典：表内の各公式文書、<a href={FOLLI_FAQ_URL} {...ext}>東京フォリパートナー「よくある質問」</a>〈気を付けるべき規定などありますか？〉（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>大手相談所・連盟の公開ページで確認できたこと</h2>
          <div className={body}>
            <p>
              オーネット・パートナーエージェント・サンマリエ・IBJメンバーズ、TMS（全国結婚相談事業者連盟）・良縁ネットについても公開ページを確認しましたが、会員の禁止事項を項目として定めた文書は見つかりませんでした。会員規約が契約時の書面で示される場合もあるため、入会前の面談で写しを確認することをおすすめします。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>オーネットは、会員全員に独身証明書を提出してもらっていると案内しています。</li>
              <li>IBJメンバーズは、独身証明書の提出を求め、連絡先は双方のカウンセラー間で受け渡した後に交換すると案内しています。</li>
              <li>TMSのよくある質問は、成婚を「プロポーズをして結婚を約束したタイミング」と説明していますが、交際中の禁止事項の記載はありませんでした。</li>
            </ul>
            <p className={note}>
              出典：<a href={ONET_QA_URL} {...ext}>オーネット「よくある質問」</a>、<a href={MEMBERS_FAQ_URL} {...ext}>IBJメンバーズ「よくあるご質問」</a>、<a href={PA_RULE_URL} {...ext}>パートナーエージェント「特定商取引法に基づく表記」</a>、<a href={SUNMARIE_QA_URL} {...ext}>サンマリエ「よくある質問」</a>、<a href={TMS_FAQ_URL} {...ext}>TMS「よくある質問」</a>、<a href={YOIEN_FAQ_URL} {...ext}>良縁ネット「よくある質問」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li>オーネット・パートナーエージェント・サンマリエ・ツヴァイの会員規約の本文（ツヴァイの公式サイトは{CHECKED}時点で当サイトから閲覧できませんでした）</li>
              <li>BIU（日本ブライダル連盟）・TMS・良縁ネット・コネクトシップの、会員向けの禁止事項</li>
              <li>禁止事項への違反で退会処分や違約金の対象となった件数（公表された統計は確認できませんでした）</li>
            </ul>
            <p>
              所属する連盟によって、同じ行為でも扱いが異なる場合があります。各連盟の違いは<Link href="/knowledge/renmei/" className={linkCls}>結婚相談所の連盟</Link>のページでご説明しています。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/konzen-kosho/" className={pill}>婚前交渉・宿泊のルール</Link>
            <Link href="/knowledge/shinken-skinship/" className={pill}>真剣交際で手をつなぐ・キスのルール</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className={pill}>仮交際で確認すること</Link>
            <Link href="/knowledge/kakemochi/" className={pill}>結婚相談所の掛け持ち</Link>
            <Link href="/knowledge/kojinjouhou/" className={pill}>結婚相談所の個人情報の扱い</Link>
            <Link href="/knowledge/kekkon-sagi/" className={pill}>結婚相談所と結婚詐欺</Link>
            <Link href="/knowledge/omiai-cancel/" className={pill}>お見合いのキャンセル料</Link>
            <Link href="/knowledge/kari-kousai-shuryo/" className={pill}>仮交際の終了</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className={pill}>退会後の結婚と成婚料</Link>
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

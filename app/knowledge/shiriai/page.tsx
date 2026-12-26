import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「結婚相談所で知り合いに見つかる可能性」について、2026-12-27 に当サイトが各公式ページ・規約の原文を直接取得して確認したもの（推測で埋めていない）。
// 書き分け：規約・法律・退会後の保存は /knowledge/kojinjouhou/、IBJのプロフィール項目は /knowledge/ibj-profile/、活動中の禁止事項は /knowledge/kinshi-jikou/。
// ・IBJ「自分にピッタリな結婚相談所の…」https://www.ibjapan.com/area/guide/ 〈身内、職場にばれずに活動ができますか？〉…閲覧のブロック
// ・IBJ 公式ブログ https://www.ibjapan.com/marriage/p_5904/ （2019/04/02）／ルール＆マナー https://www.ibjapan.com/success/manners/
// ・IBJ 個人情報の取扱い https://www.ibjapan.jp/individual_renmei_lounge 〈個人情報の提供利用〉／公式トップ（会員 111,442名・加盟 4,910社、先月末時点）
// ・加盟相談所ブログ https://www.ibjapan.com/area/nagasaki/08850/blog/62902/ （2021/09/14・写真の「申込み時のみ公開」）
// ・IBJメンバーズ・リングベル・ベルロード・マーズカフェ・ウェルスマ・P!っと縁結び・フィオーレ・エクセレンス青山・オーネット・サンマリエの公式ページ、naco-do 利用規約 第24条3項、日本仲人協会 FAQ
// ・東京・秋田・茨城・埼玉・京都・三重の公的センターの FAQ・利用規約（三重は 2026-12-08 から停止中）
// ・Bridalチューリップ お友達ご紹介制度 https://bridal-tulip.info/friend.htm
// ・件数は rows の nameKind・photoHide・personBlock から計算する。行を変えたら title・description の数も直す。
// ・取得できず：ZWEI（403）、エン婚活エージェント・スマリッジ（サービス停止の告知ページのみ）。

const CHECKED = "2026年12月27日";
const IBJ_GUIDE_URL = "https://www.ibjapan.com/area/guide/";
const IBJ_BLOG_URL = "https://www.ibjapan.com/marriage/p_5904/";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners/";
const IBJ_PRIVACY_URL = "https://www.ibjapan.jp/individual_renmei_lounge";
const IBJ_SYSTEM_URL = "https://www.ibjapan.com/reason/method/system/";
const IBJ_TOP_URL = "https://www.ibjapan.com/";
const CUPID_URL = "https://www.ibjapan.com/area/nagasaki/08850/blog/62902/";
const TERRACE_URL = "https://www.ibjapan.com/area/tokyo/93181/blog/76064/";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const NACODO_TOS_URL = "https://naco-do.com/tos";
const ONET_QA_URL = "https://onet.co.jp/service/qa/";
const ONET_SUPPORT_URL = "https://onet.co.jp/service/support/";
const SUNMARIE_QA_URL = "https://www.sunmarie.co.jp/qa/";
const TOKYO_QA_URL = "https://www.futari-story.metro.tokyo.lg.jp/ai-matching/questions_and_answers.php";
const TOKYO_TERMS_URL = "https://www.futari-story.metro.tokyo.lg.jp/ai-matching/terms.html";
const IBARAKI_FAQ_URL = "https://www.ibccnet.com/faq/";
const SAITAMA_FAQ_URL = "https://www.koitama.jp/faq/";
const AKITA_FAQ_URL = "https://www.sukoyaka-akita.com/contact/";
const MIE_FAQ_URL = "https://deai-mie.jp/miemusubi_faq/";
const MIE_TERMS_URL = "https://www.pref.mie.lg.jp/common/content/001223749.pdf";
const MIE_STOP_URL =
  "https://deai-mie.jp/information/%e3%81%bf%e3%81%88%e3%82%80%e3%81%99%e3%81%b3%e3%82%b5%e3%83%bc%e3%83%93%e3%82%b9%e3%81%ae%e4%b8%80%e6%99%82%e5%81%9c%e6%ad%a2%e3%81%ab%e3%81%a4%e3%81%84%e3%81%a6/";
const TULIP_FRIEND_URL = "https://bridal-tulip.info/friend.htm";
const PIP_FAQ_URL = "https://pi-enmusubi.pipjapan.co.jp/faq";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type Row = {
  group: "民間・連盟" | "公的センター";
  name: string;
  /** hidden=お見合いの成立前は氏名を見せないと記載 / given=名だけふりがなで公開 / none=氏名の扱いの明記なし */
  nameKind: "hidden" | "given" | "none";
  nameText: string;
  /** 検索・紹介の段階で写真を見せない選択ができると記載 */
  photoHide: boolean;
  photoText: string;
  /** 特定の会員から見えないようにできると記載 */
  personBlock: boolean;
  personText: string;
  method: string;
  sources: { label: string; url: string }[];
};

const NO = "記載を確認できず";

const rows: Row[] = [
  {
    group: "民間・連盟",
    name: "IBJ（連盟）",
    nameKind: "hidden",
    nameText: "お見合いの成立前の提供項目に氏名はない。成立後にフルネーム",
    photoHide: true,
    photoText: "加盟相談所の説明では「公開」「非公開」「申込み時のみ公開」から選択",
    personBlock: true,
    personText: "身内や職場の方が活動している場合、相手から閲覧できないようにブロックできる",
    method: "会員がシステムで検索して申し込む",
    sources: [
      { label: "結婚相談所の紹介ページのQ&A", url: IBJ_GUIDE_URL },
      { label: "個人情報の取扱い", url: IBJ_PRIVACY_URL },
      { label: "会員検索システム", url: IBJ_SYSTEM_URL },
      { label: "キューピッド長崎のブログ（2021年）", url: CUPID_URL },
    ],
  },
  {
    group: "民間・連盟",
    name: "IBJメンバーズ",
    nameKind: "hidden",
    nameText: "フルネームは交際が成立するまで公開しない",
    photoHide: false,
    photoText: "お見合いの成立前にプロフィール写真を公開。非公開の可否は記載を確認できず",
    personBlock: false,
    personText: NO,
    method: "IBJの会員システム",
    sources: [{ label: "よくあるご質問", url: "https://www.loungemembers.com/faq" }],
  },
  {
    group: "民間・連盟",
    name: "リングベル",
    nameKind: "hidden",
    nameText: "お見合いの成立時に苗字、交際の成立時にフルネーム",
    photoHide: true,
    photoText: "非公開に設定できる。自分から申し込んだ相手にだけ表示",
    personBlock: false,
    personText: "「知人にバレずに活動することは可能」と回答。方法として写真の非公開を案内",
    method: "IBJの会員システム",
    sources: [{ label: "よくある質問", url: RINGBELL_FAQ_URL }],
  },
  {
    group: "民間・連盟",
    name: "ベルロード縁結びサポート",
    nameKind: "hidden",
    nameText: "検索では非公開。お見合いの決定時に苗字のみ交換",
    photoHide: false,
    photoText: "掲載は「必ずしも必要なものではありません」。会員の96％以上が掲載",
    personBlock: false,
    personText: NO,
    method: "IBJの会員システム",
    sources: [{ label: "よくある質問", url: "https://online.bell-road.com/sitsu/" }],
  },
  {
    group: "民間・連盟",
    name: "マーズカフェ",
    nameKind: "none",
    nameText: NO,
    photoHide: true,
    photoText: "「非公開」「申込時のみ公開」も選べる",
    personBlock: false,
    personText: NO,
    method: "IBJ・TMSの会員システム",
    sources: [{ label: "よくあるご質問", url: "https://marzcafe.com/qa/" }],
  },
  {
    group: "民間・連盟",
    name: "ウェルスマ",
    nameKind: "none",
    nameText: NO,
    photoHide: true,
    photoText: "「完全非公開」と「申し込み時のみ公開」を選べる。後者を推奨",
    personBlock: false,
    personText: NO,
    method: "IBJの会員システム",
    sources: [{ label: "よくある質問", url: "https://www.wealsma.com/faq/" }],
  },
  {
    group: "民間・連盟",
    name: "P!っと縁結び",
    nameKind: "none",
    nameText: "開示される項目の一覧に氏名の記載はない",
    photoHide: false,
    photoText: "開示される項目に写真を含む。非公開の可否は記載を確認できず",
    personBlock: false,
    personText: NO,
    method: "加盟する連盟の会員システム",
    sources: [{ label: "よくあるご質問", url: PIP_FAQ_URL }],
  },
  {
    group: "民間・連盟",
    name: "フィオーレ",
    nameKind: "none",
    nameText: NO,
    photoHide: true,
    photoText: "会員検索の写真は非公開の設定もできる",
    personBlock: false,
    personText: NO,
    method: "会員検索とAI・担当者による紹介",
    sources: [{ label: "出会いのシステム", url: "https://www.total-marriage.com/service/system/" }],
  },
  {
    group: "民間・連盟",
    name: "エクセレンス青山",
    nameKind: "hidden",
    nameText: "会員誌やネット上の情報に、個人を特定する内容は含めない",
    photoHide: true,
    photoText: "写真を掲載しないこともできる",
    personBlock: false,
    personText: "ネット検索への掲載は、本人の了承を得た方のみ",
    method: "会員リストから自分で選ぶ",
    sources: [{ label: "よくあるご質問", url: "https://www.excellence-aoyama.jp/question.html" }],
  },
  {
    group: "民間・連盟",
    name: "オーネット",
    nameKind: "none",
    nameText: NO,
    photoHide: false,
    photoText: "紹介書の相手とは掲示板でやりとりし、写真や情報の開示は自分のペースで行える。会員検索は写真付き",
    personBlock: false,
    personText: "「ご家族や知人に知られずに活動いただけます」と回答。公開範囲の具体的な設定は記載を確認できず",
    method: "毎月届く紹介書と会員検索",
    sources: [
      { label: "よくあるご質問", url: ONET_QA_URL },
      { label: "出会いのサポート", url: ONET_SUPPORT_URL },
    ],
  },
  {
    group: "民間・連盟",
    name: "サンマリエ",
    nameKind: "none",
    nameText: NO,
    photoHide: false,
    photoText: NO,
    personBlock: false,
    personText: "連絡は指定の方法で行い「ご家族や周囲の方に知られずに」活動できると回答。会員どうしの扱いは記載を確認できず",
    method: "カウンセラーの紹介、データマッチング、条件検索",
    sources: [
      { label: "よくあるご質問", url: SUNMARIE_QA_URL },
      { label: "8つの出会い方", url: "https://www.sunmarie.co.jp/matching/" },
    ],
  },
  {
    group: "民間・連盟",
    name: "naco-do",
    nameKind: "none",
    nameText: NO,
    photoHide: false,
    photoText: NO,
    personBlock: false,
    personText: "利用規約で、現実の友人・知人に利用を知られる可能性があることに、あらかじめ同意するものと規定",
    method: "JBA・コネクトシップ・SCRUMの会員システム",
    sources: [{ label: "利用規約 第24条3項", url: NACODO_TOS_URL }],
  },
  {
    group: "民間・連盟",
    name: "日本仲人協会",
    nameKind: "hidden",
    nameText: "名前・連絡先は、交際が成立した相手にのみ知らせる",
    photoHide: false,
    photoText: NO,
    personBlock: false,
    personText: NO,
    method: NO,
    sources: [{ label: "よくあるご質問", url: "https://omiaink.com/member/faq/" }],
  },
  {
    group: "公的センター",
    name: "東京都（TOKYOふたりSTORY AIマッチングシステム）",
    nameKind: "hidden",
    nameText: "お見合いまではニックネームのみ。交際の成立後にフルネーム",
    photoHide: true,
    photoText: "「表示」「非表示」を選択。非表示でも、自分がお見合いを希望した相手には公開",
    personBlock: false,
    personText: NO,
    method: "AI紹介（月最大4名）と検索",
    sources: [
      { label: "よくある質問", url: TOKYO_QA_URL },
      { label: "利用規約 8", url: TOKYO_TERMS_URL },
    ],
  },
  {
    group: "公的センター",
    name: "秋田県（あきまっち）",
    nameKind: "given",
    nameText: "名だけをふりがなで公開。姓は非公開",
    photoHide: true,
    photoText: "「紹介時から」か「お見合い成立時」かを選択。公開が原則",
    personBlock: false,
    personText: NO,
    method: "AI紹介（月最大4人）と検索",
    sources: [{ label: "よくある質問", url: AKITA_FAQ_URL }],
  },
  {
    group: "公的センター",
    name: "茨城県（いばらき出会いサポートセンター）",
    nameKind: "given",
    nameText: "名だけをふりがなで公開。姓は非公開",
    photoHide: true,
    photoText: "「紹介時から」か「お見合い成立時」かを選択。公開が原則",
    personBlock: false,
    personText: "検索への掲載を全体で取り下げることは可能。その間は申込みをすることも受けることもできない",
    method: "AI紹介と検索（月3名まで申込み）",
    sources: [{ label: "よくあるご質問", url: IBARAKI_FAQ_URL }],
  },
  {
    group: "公的センター",
    name: "埼玉県（恋たま）",
    nameKind: "given",
    nameText: "名だけをふりがなで公開。姓は非公開",
    photoHide: true,
    photoText: "「紹介時から」か「お見合い成立時」かを選択",
    personBlock: false,
    personText: "登録している異性の情報を全て閲覧できるシステムではないと説明",
    method: "システムによる紹介と検索",
    sources: [{ label: "よくあるご質問", url: SAITAMA_FAQ_URL }],
  },
  {
    group: "公的センター",
    name: "京都府（きょう婚ナビ）",
    nameKind: "none",
    nameText: NO,
    photoHide: true,
    photoText: "公開・非公開を設定。公開の場合は「紹介時から」か「お見合い成立時から」かを選択",
    personBlock: false,
    personText: NO,
    method: "AI紹介（月最大4人）と検索（月4名まで申込み）",
    sources: [{ label: "よくあるご質問", url: "https://pref-kyoto-konkatsu.jp/faq/" }],
  },
  {
    group: "公的センター",
    name: "三重県（みえむすび）※停止中",
    nameKind: "hidden",
    nameText: "ニックネームを公開。氏名と電話番号は真剣交際の相手に公開",
    photoHide: true,
    photoText: "検索での非公開を選択可。申し込んだ相手と、申込みを承諾した相手には公開",
    personBlock: false,
    personText: NO,
    method: "会員が検索して申し込む。AI紹介もあり",
    sources: [
      { label: "利用規約（PDF）", url: MIE_TERMS_URL },
      { label: "よくある質問", url: MIE_FAQ_URL },
      { label: "停止のお知らせ", url: MIE_STOP_URL },
    ],
  },
];

const N = rows.length;
const privateN = rows.filter((r) => r.group === "民間・連盟").length;
const publicN = N - privateN;
const hiddenN = rows.filter((r) => r.nameKind === "hidden").length;
const givenN = rows.filter((r) => r.nameKind === "given").length;
const noneN = rows.filter((r) => r.nameKind === "none").length;
const photoN = rows.filter((r) => r.photoHide).length;
const blockN = rows.filter((r) => r.personBlock).length;

type Viewer = { who: string; sees: string; note: string };

const viewers: Viewer[] = [
  { who: "会員ではない知り合い", sees: "見られない", note: "IBJは、会員限定のシステムのため会員以外に活動を知られることはないと説明" },
  { who: "異性の会員", sees: "見られる", note: "提供先は「活動中の全ての異性会員」。写真、年齢、職業、学歴、勤務地などが対象で、氏名は含まれない" },
  { who: "同性の会員", sees: "提供先に記載がない", note: "お見合いの成立前の提供先は、異性会員と結婚相談所。同性の同僚などへの提供は定められていない" },
  { who: "ほかの加盟相談所", sees: "見られる", note: "提供先は「登録をする全ての結婚相談所」。会員へのカウンセリングなどに利用" },
];

const TITLE = "結婚相談所で知り合いに見つかる？氏名・写真の公開範囲と閲覧ブロックを19件の公式情報で確認";
const DESC =
  "結婚相談所で知り合いに見つかる可能性を、相談所・連盟・公的センター19件の公式情報で確認しました。IBJは身内や職場の方からの閲覧をブロックできると案内しています。氏名が伝わる時期、写真を非公開にできる12件、申し込まれたときの対応もご説明します。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/knowledge/shiriai/" },
};

const faqs = [
  {
    q: "結婚相談所に登録すると、知り合いに見つかりますか？",
    a: "見つかる可能性はあります。IBJでは、お見合いの成立前でも、写真や年齢、職業などが活動中の全ての異性会員に提供されます。氏名は表示されませんが、写真と経歴から気付かれることは考えられます。一方、会員以外の方はシステムを閲覧できません。遭遇する確率を示した公的なデータは、当サイトでは確認できませんでした。",
  },
  {
    q: "特定の知り合いにだけ、プロフィールを見せないことはできますか？",
    a: "IBJは公式サイトのQ&Aで、身内や職場の方が活動している場合は、お相手から閲覧できないようにブロックできると回答しています。手続きの方法や、ブロックに必要な情報は記載がないため、担当のカウンセラーにご確認ください。当サイトが確認した19件のうち、特定の会員からの閲覧を止められると明記していたのはIBJのみでした。",
  },
  {
    q: "写真を非公開にして活動できますか？",
    a: "確認した19件のうち12件で、検索や紹介の段階では写真を見せない方法が案内されています。ただし、自分から申し込んだ相手には写真が表示される仕組みが多く、非公開にするとお見合いが成立しにくくなるとする説明もあります。リングベルやウェルスマは、申し込んだ相手にだけ写真を見せる設定を案内しています。",
  },
  {
    q: "名前はいつ相手に伝わりますか？",
    a: "IBJの個人情報の取扱いでは、名前（フルネーム）はお見合いの成立後に双方へ提供されます。リングベルとベルロード縁結びサポートは、お見合いが決まった時点では苗字のみとしています。東京都のAIマッチングシステムは、お見合いまではニックネームのみです。秋田県・茨城県・埼玉県のセンターでは、紹介の段階から名だけがふりがなで公開されます。",
  },
  {
    q: "知り合いから申し込まれた場合は、断れますか？",
    a: "断れます。申込みを受けても、承諾しなければお見合いは成立しません。IBJは、返事に困ったときは担当の婚活カウンセラーに相談するよう案内しています。成立後のお見合いは原則として取り消せず、キャンセル料がかかるため、承諾する前に担当者へ事情を伝えてください。",
  },
  {
    q: "知り合いが会員だと分かったとき、ほかの人に話してもよいですか？",
    a: "控えてください。IBJは、会員のプロフィール情報を第三者に閲覧させることを禁止し、活動中の事柄などをSNSやブログに書き込むことも厳禁としています。東京都のAIマッチングシステムも、紹介状や会員の検索画面の撮影・記録を禁止しています。",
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
  description: DESC,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shiriai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚相談所で知り合いに見つかる可能性", item: "https://mu-su-bi-ba.com/knowledge/shiriai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const linkCls = "text-[#A08447] underline";
const h2Cls = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const srcCls = "text-xs text-[#2C2C2C]/55";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeShiriai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚相談所で知り合いに見つかる可能性" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所で知り合いに見つかる可能性はあるか｜氏名・写真の公開範囲と閲覧ブロックを{N}件の公式情報で確認
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（同日に民間の相談所・連盟{privateN}件と公的センター{publicN}件の公式ページ・規約で確認。件数の集計は当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />同じ仕組みで活動する異性の知り合いには、写真や経歴から気付かれる可能性があります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>見られる相手</strong>：プロフィールを閲覧できるのは会員と相談所です。IBJでは、写真を含むプロフィールが<strong>活動中の全ての異性会員</strong>に提供されます。会員ではない知り合いは閲覧できません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>氏名</strong>：確認した{N}件のうち{hiddenN}件が、お見合いの成立前には氏名を見せないと説明しています。秋田・茨城・埼玉の公的センター{givenN}件では、<strong>名だけがふりがなで公開</strong>されます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>写真</strong>：{N}件のうち{photoN}件で、検索や紹介の段階では写真を見せない方法が案内されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>特定の知り合いへの非表示</strong>：IBJは、身内や職場の方が活動している場合、相手から<strong>閲覧できないようにブロックできる</strong>と案内しています。同じ内容を明記していたのは、{N}件のうち{blockN}件です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2Cls}>プロフィールを見られる相手と、見られない相手</h2>
          <div className={bodyCls}>
            <p>
              知り合いに見つかるかどうかは、相手が会員かどうか、また異性の会員かどうかで変わります。IBJの公開文書をもとに、お見合いが成立する前の状態を整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[130px]`}>相手</th><th className={`${th} min-w-[130px]`}>プロフィールの閲覧</th><th className={th}>根拠となる記載</th></tr></thead>
                <tbody>
                  {viewers.map((v) => (
                    <tr key={v.who} className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>{v.who}</strong></td><td className={td}>{v.sees}</td><td className={td}>{v.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJの公式サイトでは、加盟する相談所は4,910社、会員は111,442名と案内されています（2026年11月末時点）。所属する相談所が違っても、同じ連盟の会員であれば検索の対象になります。友人が別の相談所に入会していても、連盟が同じ場合は互いに見える可能性があるということです。加盟連盟は<Link href="/knowledge/renmei/" className={linkCls}>結婚相談所の連盟</Link>のページで確認できます。
            </p>
            <p>
              会員数が多いことと、知り合いに見つかる可能性の高さは、単純には結び付きません。住んでいる地域や年齢、相手が検索する条件によって変わるためです。当サイトでは、遭遇する確率の推計は行っていません。
            </p>
            <p className={srcCls}>
              出典：<a href={IBJ_PRIVACY_URL} {...ext}>株式会社IBJ「相談所連盟およびラウンジ事業に関する個人情報の取扱い」</a>〈個人情報の提供利用〉、<a href={IBJ_GUIDE_URL} {...ext}>IBJの相談所紹介ページ</a>〈身内、職場にばれずに活動ができますか？〉、<a href={IBJ_TOP_URL} {...ext}>IBJ公式サイト</a>（会員数は「先月末時点」と表示。いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>氏名・写真の公開範囲と、知り合いへの非表示の比較（{N}件）</h2>
          <div className={bodyCls}>
            <p>
              民間の相談所・連盟{privateN}件と公的センター{publicN}件について、公式ページと規約の記載を同じ項目で並べました。当サイトの<Link href="/compare/" className={linkCls}>料金比較</Link>に掲載している24社のうち公式サイトを閲覧できた21社と、日本仲人協会、IBJ、システムの利用案内を閲覧できた公的センターを調べ、氏名・写真の公開範囲、または知人に知られることに関する記載が見つかったものを載せています。「記載を確認できず」は、その扱いがないという意味ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1080px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={`${th} min-w-[140px]`}>相談所・センター</th>
                    <th className={`${th} min-w-[180px]`}>氏名の表示</th>
                    <th className={`${th} min-w-[200px]`}>顔写真の公開範囲</th>
                    <th className={`${th} min-w-[210px]`}>特定の人への非表示・知人への対応</th>
                    <th className={`${th} min-w-[150px]`}>お相手の探し方</th>
                    <th className={`${th} min-w-[140px]`}>確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><strong>{r.name}</strong></td>
                      <td className={td}>{r.nameText}</td>
                      <td className={td}>{r.photoText}</td>
                      <td className={td}>{r.personText}</td>
                      <td className={td}>{r.method}</td>
                      <td className={td}>
                        {r.sources.map((s) => (
                          <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" className="underline block">{s.label}</a>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              氏名については、{hiddenN}件がお見合いの成立前には見せないと説明し、{givenN}件が名だけをふりがなで公開、残る{noneN}件は当サイトが確認したページに扱いの明記がありませんでした。珍しい名前の方が名だけを公開するセンターに登録する場合は、写真を隠しても気付かれることが考えられます。
            </p>
            <p>
              「知られずに活動できる」という案内でも、その内容は同じではありません。オーネットは自宅への郵送物がないこと、サンマリエは連絡方法を指定できることを理由に挙げています。これは主に家族や周囲の方への配慮で、会員どうしで見つかる場合への回答とは分けて読む必要があります。反対にnaco-doは、利用規約で、現実の友人や知人に利用を知られる可能性があることに会員が同意するものと定めています。
            </p>
            <p className={srcCls}>
              出典：表内の各公式ページ（いずれも{CHECKED}確認）。IBJの写真の公開設定は、加盟相談所キューピッド長崎が2021年9月14日に公開した説明によるもので、IBJの公式ページでは同じ記載を確認できませんでした。件数は当サイトが数えた値です。三重県の「みえむすび」は2026年12月8日から停止しており、表の内容は規約とよくある質問の記載です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>閲覧ブロックと写真の非公開は、効果の及ぶ範囲が異なります</h2>
          <div className={bodyCls}>
            <p>
              IBJが案内する閲覧ブロックは、相手が会員だと分かっている場合の方法です。誰が登録しているか分からない段階では、対象を指定できません。入会前に心当たりのある方がいれば、その旨を担当者に伝えておくと、登録の前に対応を相談できます。
            </p>
            <p>
              写真の非公開は、まだ気付いていない知り合いも含めて、写真から見つかることを防ぐ方法です。ただし、次の点に注意が必要です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>申し込んだ相手には写真が見えます</strong>：リングベル、東京都のAIマッチングシステム、三重県のみえむすびは、非公開でも、自分から申し込んだ相手には写真を表示するとしています。みえむすびでは、相手からの申込みを承諾した場合も公開されます。</li>
              <li><strong>写真以外の項目は残ります</strong>：みえむすびは、写真を非公開にしてもプロフィールは公開されると説明しています。職業や居住地、自己PRの内容から推測されることも考えられます。</li>
              <li><strong>お見合いが成立しにくくなります</strong>：ウェルスマは、完全非公開ではマッチングが少なくなるとして、申し込み時のみの公開を勧めています。秋田県と埼玉県のセンターも、お見合い成立時からの公開を選ぶと、承諾される確率が低くなることがあるとしています。</li>
            </ul>
            <p>
              写真を非公開にする理由として、同じ職場の人や知人が登録していることを挙げる加盟相談所もあります。キューピッド長崎は、女性の非公開では、職場の人や知人を見つけた方や、登録していたらと心配する方が多いと説明しています。ブライダルサロン・テラスも、非公開の理由の一つに身元が知られることへの心配を挙げています。いずれも、それぞれの相談所の説明です。
            </p>
            <p>
              プロフィールへの掲載を一時的にやめる方法もあります。いばらき出会いサポートセンターは、検索への掲載を取り下げることはできるものの、その間は申込みをすることも受けることもできないとしています。プロフィールに載る項目と証明書は、<Link href="/knowledge/ibj-profile/" className={linkCls}>IBJのプロフィールに載る項目</Link>でご説明しています。
            </p>
            <p className={srcCls}>
              出典：<a href={IBJ_GUIDE_URL} {...ext}>IBJの相談所紹介ページ</a>、<a href={RINGBELL_FAQ_URL} {...ext}>リングベル「よくある質問」</a>、<a href={TOKYO_TERMS_URL} {...ext}>TOKYOふたりSTORY AIマッチングシステム 利用規約</a>、<a href={MIE_FAQ_URL} {...ext}>みえむすび「よくある質問」</a>、<a href="https://www.wealsma.com/faq/" {...ext}>ウェルスマ「よくある質問」</a>、<a href={AKITA_FAQ_URL} {...ext}>あきた結婚支援センター</a>、<a href={SAITAMA_FAQ_URL} {...ext}>恋たま</a>、<a href={IBARAKI_FAQ_URL} {...ext}>いばらき出会いサポートセンター</a>、<a href={CUPID_URL} {...ext}>キューピッド長崎のブログ</a>（2021年9月14日）、<a href={TERRACE_URL} {...ext}>ブライダルサロン・テラスのブログ</a>（2022年5月6日。いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>知り合いを見つけたとき・申し込まれたときの対応</h2>
          <div className={bodyCls}>
            <p>
              当サイトが確認した範囲では、「知り合いを見つけた場合」の手順を定めた公式の規定は見つかりませんでした。申込みと情報の取扱いに関する一般のルールをもとに、場面ごとに整理します。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[140px]`}>場面</th><th className={th}>関係する公式のルール</th><th className={th}>当サイトがおすすめする対応</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>検索や紹介で見つけた</strong></td><td className={td}>IBJは、会員のプロフィール情報を第三者に閲覧させることを禁止し、活動中の事柄をSNSなどに書き込むことを厳禁としている</td><td className={td}>本人や共通の知人に話さず、必要に応じて担当者に閲覧ブロックを相談する</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>申し込まれた</strong></td><td className={td}>IBJでは、承諾の返事をするとお見合いが成立し、原則として取り消せない。東京都は7日以内、みえむすびは申込日を含めて3日以内に回答がなければ不成立</td><td className={td}>承諾する前に担当者へ関係を伝える。会う意思がなければ断る</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>自分が申し込みたい</strong></td><td className={td}>IBJでは、申込みを自分の都合で取り消せず、相手が承諾したら必ずお見合いをする</td><td className={td}>申し込むと自分の登録も相手に伝わるため、担当者に相談してから決める</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>断った相手から再び申し込まれた</strong></td><td className={td}>みえむすびは「今後もお断り」を選べる</td><td className={td}>ほかの相談所では、再度の申込みを止められるか担当者に確認する</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              お見合いの成立後に知り合いだと気付いた場合も、連絡せずに欠席することは避けてください。IBJでは、成立後の取消しにキャンセル料がかかります。金額と例外は<Link href="/knowledge/omiai-cancel/" className={linkCls}>お見合いのキャンセル料</Link>、申込みの仕組みは<Link href="/knowledge/omiai-moshikomi/" className={linkCls}>お見合いの申し込み</Link>、会員情報の口外に関する規約は<Link href="/knowledge/kinshi-jikou/" className={linkCls}>結婚相談所の禁止事項</Link>のページをご覧ください。
            </p>
            <p>
              知り合いに会う場面は、システムの中だけではありません。IBJの公式ブログは、お見合いの様子を偶然見られる可能性に触れ、近隣のホテルやカフェではなく、少し離れた場所を選ぶことを案内しています。自分から同僚や友人に話した内容が広まる例も挙げています。
            </p>
            <p>
              過去に交際した方やつきまといの不安がある相手については、知り合いへの対応とは分けて考える必要があります。相談先は<Link href="/knowledge/stalker/" className={linkCls}>婚活で知り合った相手のストーカー被害</Link>のページで紹介しています。
            </p>
            <p className={srcCls}>
              出典：<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈情報の取り扱い〉〈お見合いの申込み〉〈お見合い成立後の流れ〉、<a href={IBJ_BLOG_URL} {...ext}>IBJ公式ブログ「周りに内緒で結婚相談所に入りたい！婚活がばれる心配は？」</a>（2019年4月2日）、<a href={TOKYO_TERMS_URL} {...ext}>TOKYOふたりSTORY AIマッチングシステム 利用規約</a> 13、<a href={MIE_FAQ_URL} {...ext}>みえむすび「よくある質問」</a>（いずれも{CHECKED}確認）。「おすすめする対応」は当サイトの考え方で、公式の規定ではありません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>入会前に確認しておきたい項目</h2>
          <div className={bodyCls}>
            <p>知り合いに見つかることが心配な方は、無料相談の際に次の点をご確認ください。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>特定の会員からの閲覧を止められるか。止めるために必要な情報と、反映までの日数</li>
              <li>複数の連盟に加盟している場合、すべての連盟で同じ設定ができるか。連盟を選んで登録できるか</li>
              <li>写真の公開範囲の選択肢と、途中で変更できるか</li>
              <li>氏名が伝わる時期と、その範囲（苗字のみか、フルネームか、名のふりがなか）</li>
              <li>勤務先名や学校名を載せずに登録できるか。秋田県・茨城県・埼玉県のセンターは、勤務先と学校名を非公開にする選択肢があると案内しています</li>
              <li>郵送物の有無と、電話連絡の時間帯</li>
            </ul>
            <p>
              プロフィールが連盟内のどこまで共有されるか、退会後に情報がいつ削除されるかは、<Link href="/knowledge/kojinjouhou/" className={linkCls}>結婚相談所の個人情報の扱い</Link>で8社の規約を比較しています。
            </p>
            <p className={srcCls}>
              出典：<a href={AKITA_FAQ_URL} {...ext}>あきた結婚支援センター</a>、<a href={IBARAKI_FAQ_URL} {...ext}>いばらき出会いサポートセンター</a>、<a href={SAITAMA_FAQ_URL} {...ext}>恋たま</a>の「よくある質問」（いずれも{CHECKED}確認）。確認項目は当サイトがまとめたものです。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>知り合いの紹介で入会する場合の特典</h2>
          <div className={bodyCls}>
            <p>
              知り合いが利用した相談所に、紹介を受けて入会する方法もあります。Bridalチューリップの「お友達ご紹介制度」では、紹介された方の入会時の総費用から3万円が割り引かれ、入会に至った場合は紹介者に謝礼3万円が渡されます。特典の併用はできません。
            </p>
            <p>
              紹介で入会すると、紹介者には活動していることが伝わります。同じ連盟の異性会員であれば、プロフィールを見られる可能性もあります。活動中に知り合いの紹介などで結婚が決まった場合の扱いは相談所により、P!っと縁結びは中途退会の手続きになると案内しています。
            </p>
            <p className={srcCls}>
              出典：<a href={TULIP_FRIEND_URL} {...ext}>Bridalチューリップ「お友達ご紹介制度」</a>、<a href={PIP_FAQ_URL} {...ext}>P!っと縁結び「よくあるご質問」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>確認できなかった情報</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>IBJの閲覧ブロックの申請方法、相手に伝わるかどうか、自分からも相手が見えなくなるかどうか</li>
              <li>結婚相談所で知り合いに見つかった方の割合を示す統計</li>
              <li>ツヴァイ、エン婚活エージェント、スマリッジの案内。ツヴァイは当サイトの環境から公式ページを取得できず、ほかの2社はサービス停止のお知らせが表示され、よくある質問を閲覧できませんでした</li>
              <li>TMSやコネクトシップなど、IBJ以外の連盟で特定の会員からの閲覧を止められるかどうか</li>
            </ul>
            <p className={srcCls}>{CHECKED}時点の状況です。※掲載情報は変わることがあるため、最新の内容は各社・各センターの公式サイトでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kojinjouhou/" className={pill}>結婚相談所の個人情報の扱い</Link>
            <Link href="/knowledge/ibj-profile/" className={pill}>IBJのプロフィールに載る項目</Link>
            <Link href="/knowledge/kinshi-jikou/" className={pill}>結婚相談所の禁止事項</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟</Link>
            <Link href="/knowledge/omiai-moshikomi/" className={pill}>お見合いの申し込み</Link>
            <Link href="/knowledge/omiai-cancel/" className={pill}>お見合いのキャンセル料</Link>
            <Link href="/knowledge/stalker/" className={pill}>婚活相手のストーカー被害と相談先</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>タイプ別の選び方</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// お見合いで聞くこと・控える話題について、連盟・結婚相談所の公式ページ（ルール＆マナー・会員向け手引き・よくある質問・規約・自社コラム）を
// 2026-12-14 に当サイトが直接取得して確認したもの（推測で埋めていない）。引用は原文どおり、要旨は原文に沿って要約。
// ・IBJ（日本結婚相談所連盟）https://www.ibjapan.com/success/manners 〈会話のポイント〉〈お見合い時の禁止事項〉〈連絡先交換とファーストコール〉
//   https://www.ibjapan.com/success/omiai 〈お見合いに向けた準備と注意点〉〈会話におけるマナー〉
// ・NNR（日本仲人連盟）会員向け手引き「NNR お見合い・交際～ご成婚までの手引き」
//   男性用 https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf 〈会話は連想ゲーム〉〈発言・行動に注意しましょう〉〈交際を続けるためには最初が肝心！〉（PDF作成日 2026-10-06）
//   女性用 https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf 〈発言・行動に注意しましょう〉（「唐突に年収を尋ねる」は女性用のみに記載）
// ・日本仲人協会 https://omiaink.com/member/flow/ STEP5〈お見合い〉STEP6〈ご交際〉（会話の話題の記載はなし）
// ・P!っと縁結び コラム https://pi-enmusubi.pipjapan.co.jp/column/803 〈お見合いで成功しやすい・盛り上げやすい話題〉〈お見合いで避けるべきNGな話題〉（構造化データの dateModified 2025-08-14）
//   よくあるご質問 https://pi-enmusubi.pipjapan.co.jp/faq 〈プロフィールはどこまで開示されますか?〉
// ・オーネット コラム https://onet.co.jp/marriage_column/3498/ 〈お見合い時に避けたい話題〉ほか（公開 2022-07-11・更新 2026-10-09）
//   https://onet.co.jp/marriage_column/3499/ （「当人同士による連絡先の交換は基本的にNG」の記載。更新 2025-10-01）
// ・エン婚活エージェント よくあるご質問 https://en-konkatsu.com/faq/ Q9〈お相手とのコミュニケーションはどのように取るのでしょうか？〉、
//   会員規約 https://en-konkatsu.com/rule/ 第17条(3)
// ・リングベル よくある質問 https://ringbell-marriage.com/faq 〈プロフィールにはどのような項目がありますか？〉（お見合いの話題の記載はなし。プロフィール項目のみ使用）
// ・記載を確認できなかったこと：IBJ・日本仲人協会・エン婚活エージェント・リングベルの公開ページで「年収を聞くこと」の扱い、
//   日本仲人協会・エン婚活エージェント・リングベルの公開ページでお見合いの会話の話題についての記載。リングベルのコラム138本・P!っと縁結びのコラム172本は sitemap から title を取得して確認。
// ・件数（「4件」「3件」など）は ngRows・okRows の sources 配列の要素数（＝7件のうち記載のあった件数）を当サイトが数えた値。行を変えたら冒頭まとめ・本文の数も直す。
//
// ・結婚相手の条件：国立社会保障・人口問題研究所「第17回出生動向基本調査（結婚と出産に関する全国調査）」（2025年6月実施、2026年9月11日「結果の概要」公表）
//   概要ページ https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html
//   結果の概要 PDF https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf 図表3-3「調査別にみた、結婚相手の条件として重視・考慮する割合」（p.47）
//   グラフデータ CSV https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure3-3.csv（cp932。列：調査回・性別・重視する項目・重視する程度・度数・割合・総数）
//   取得した行：調査回「第17回(2025)」の男女×8項目×「重視する」「考慮する」。総数は男性1,259・女性1,388（「いずれ結婚するつもり」の18〜34歳未婚者）。
//   「重視＋考慮」＝（重視するの度数＋考慮するの度数）÷総数×100、小数第2位を四捨五入（当サイトによる計算）。男性・経済力55.6%は報告書本文の値と一致。
//   「重視」のみの割合は CSV の割合列の値。前回比較の男性・経済力48.2%は同CSVの「第16回(2021)」（78＋720）÷1,654 で当サイトが計算。
//   男女差は表に掲載した値（小数第1位）どうしの差（当サイトによる計算）。
//   第17回の単純集計表（JNFS17S_FreqTable.xlsx）は概要ページにリンクがあるが 2026-12-14 時点で404のため使用していない。e-Stat のクロス集計表は使用していない。
// ・厚生労働省「公正な採用選考」など、婚活と無関係の資料は使用していない。

const CHECKED = "2026年12月14日";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const IBJ_OMIAI_URL = "https://www.ibjapan.com/success/omiai";
const NNR_MALE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";
const NNR_FEMALE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";
const NAKOUDO_FLOW_URL = "https://omiaink.com/member/flow/";
const PIP_COLUMN_URL = "https://pi-enmusubi.pipjapan.co.jp/column/803";
const PIP_FAQ_URL = "https://pi-enmusubi.pipjapan.co.jp/faq";
const ONET_TOPIC_URL = "https://onet.co.jp/marriage_column/3498/";
const ONET_FLOW_URL = "https://onet.co.jp/marriage_column/3499/";
const EN_FAQ_URL = "https://en-konkatsu.com/faq/";
const EN_RULE_URL = "https://en-konkatsu.com/rule/";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const IPSS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const IPSS_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const IPSS_CSV_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure3-3.csv";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type SourceRow = { name: string; kind: string; doc: string; url: string };

// 確認した7件（連盟・協会3件、結婚相談所4件）
const sourceRows: SourceRow[] = [
  { name: "IBJ（日本結婚相談所連盟）", kind: "連盟・ルール＆マナー", doc: "お見合いと交際のルール＆マナー、お見合いの仕組みと流れ", url: IBJ_MANNERS_URL },
  { name: "NNR（日本仲人連盟）", kind: "連盟・会員向け手引き", doc: "NNR お見合い・交際～ご成婚までの手引き（男性用・女性用PDF）", url: NNR_MALE_URL },
  { name: "日本仲人協会", kind: "協会・活動の流れ", doc: "成婚までの流れ（STEP5 お見合い・STEP6 ご交際）", url: NAKOUDO_FLOW_URL },
  { name: "P!っと縁結び", kind: "相談所・自社コラム／よくある質問", doc: "お見合いで成功しやすい話題＆NG話題、よくあるご質問", url: PIP_COLUMN_URL },
  { name: "オーネット", kind: "相談所・自社コラム", doc: "成功するお見合いの秘訣は会話にあり！（2026年10月9日更新）ほか", url: ONET_TOPIC_URL },
  { name: "エン婚活エージェント", kind: "相談所・よくある質問／会員規約", doc: "よくあるご質問 Q9、会員規約 第17条(3)", url: EN_FAQ_URL },
  { name: "リングベル", kind: "相談所・よくある質問", doc: "よくある質問〈プロフィールにはどのような項目がありますか？〉", url: RINGBELL_FAQ_URL },
];

type TopicRow = { topic: string; sources: string[]; note: string };

// お見合いで控える・注意するとされている話題（7件のうち記載のあったもの）
const ngRows: TopicRow[] = [
  {
    topic: "過去の恋愛・交際歴",
    sources: ["IBJ", "NNR", "P!っと縁結び", "オーネット"],
    note: "IBJは「過去の恋愛や所属相談所についての話、ほかのお相手とのお見合いの話は触れないのがマナー」と記載。NNRは「過去の恋愛について尋ねる」をNGに挙げています",
  },
  {
    topic: "ほかのお見合い・婚活の状況",
    sources: ["IBJ", "NNR", "P!っと縁結び", "オーネット"],
    note: "IBJは「ほかのお相手とのお見合いの話」、NNRは「お見合いの回数」、P!っと縁結びは「現在の婚活状況」、オーネットは「婚活歴」を挙げています",
  },
  {
    topic: "年収",
    sources: ["NNR", "P!っと縁結び", "オーネット"],
    note: "NNRの女性用手引きは「唐突に年収を尋ねる」をNGに挙げています。P!っと縁結びは「勤務先（会社名、場所）や年収」、オーネットは「年収、勤務先」を避けたい話題としています",
  },
  {
    topic: "容姿",
    sources: ["NNR", "P!っと縁結び", "オーネット"],
    note: "P!っと縁結び・オーネットは容姿を避けたい話題に挙げています。NNRの男性用手引きは「写真と違うと指摘する」をNGとしています",
  },
  {
    topic: "貯蓄・資産・お金のこと",
    sources: ["NNR", "P!っと縁結び"],
    note: "NNRは貯蓄額・財産（女性用は「貯蓄額や資産状況」）を尋ねることをNGとしています。P!っと縁結びは、金銭感覚や経済状況は仮交際を重ねた後や真剣交際期間に話す話題としています",
  },
  {
    topic: "勤務先（会社名）・大学名",
    sources: ["P!っと縁結び", "オーネット"],
    note: "P!っと縁結びは「会社員であること」「大卒であること」などプロフィールに書かれた情報は話題にしてよいが、会社名や大学名を聞くのはNGとしています",
  },
  {
    topic: "相手の相談所について",
    sources: ["IBJ", "NNR"],
    note: "IBJは所属相談所についての話、NNRは相手の相談室のサービス内容やお世話の仕方についての質問を控えるよう記載しています",
  },
  {
    topic: "詳しい個人情報（フルネーム・最寄り駅など）",
    sources: ["P!っと縁結び", "オーネット"],
    note: "オーネットは、相手の情報は相手が出してくるまでは聞かない配慮が必要としています",
  },
  {
    topic: "結婚していない理由・離婚理由",
    sources: ["NNR"],
    note: "NNRは「結婚していない理由、離婚理由、お見合いの回数、過去の恋愛について尋ねる」をNGに挙げています",
  },
  {
    topic: "家族の詳細",
    sources: ["NNR"],
    note: "NNRは「家族の詳細について過度に質問する」をNGとしています。オーネットは家族の話題に触れてもよいとしつつ、気乗りしない様子なら深追いしないよう案内しています",
  },
  {
    topic: "宗教観",
    sources: ["P!っと縁結び"],
    note: "P!っと縁結びが避けるべき話題に挙げています",
  },
];

// お見合いで勧められている話題
const okRows: TopicRow[] = [
  {
    topic: "趣味・休日の過ごし方",
    sources: ["NNR", "P!っと縁結び", "オーネット"],
    note: "NNRはプロフィールで趣味・休日の過ごし方を事前に確認するよう案内。IBJは、お相手との共通点をもとに質問を3つほど用意しておくと会話が弾むと記載しています",
  },
  {
    topic: "食べ物・お店",
    sources: ["NNR", "P!っと縁結び", "オーネット"],
    note: "出身地の美味しいもの（NNR）、最近食べに行ったお店（P!っと縁結び）、好きな食べ物・飲み物（オーネット）",
  },
  {
    topic: "仕事の内容",
    sources: ["P!っと縁結び", "オーネット"],
    note: "オーネットは仕事の内容からやりがいにつなげる話し方を例示。P!っと縁結びは反応が良くなければ別の話題に切り替えるよう案内しています。NNRの男性用手引きは「専門的な仕事の話をする」をNGとしています",
  },
  {
    topic: "出身地",
    sources: ["NNR", "P!っと縁結び"],
    note: "NNRは出身地から観光地・お土産・ご当地のテレビ番組などへ話題を広げる「連想ゲーム」を案内しています",
  },
  {
    topic: "旅行",
    sources: ["NNR", "P!っと縁結び"],
    note: "ご自身の旅の思い出（NNR）、最近行った旅行先（P!っと縁結び）",
  },
  {
    topic: "映画・音楽・本など",
    sources: ["P!っと縁結び", "オーネット"],
    note: "映画・音楽・ドラマ・アニメ・漫画（P!っと縁結び）、好きな音楽や本（オーネット）",
  },
  {
    topic: "家族・兄弟姉妹",
    sources: ["P!っと縁結び", "オーネット"],
    note: "いずれも、関係が良好でない場合や話したくない様子が見られた場合は話題を切り替えるよう案内しています",
  },
  {
    topic: "結婚観",
    sources: ["P!っと縁結び"],
    note: "話が盛り上がった場合に終盤で話してもよいとし、お見合いの段階では話したくない人もいると記載しています",
  },
];

type ContactRow = { name: string; rule: string; doc: string; url: string };

const contactRows: ContactRow[] = [
  { name: "IBJ", rule: "お見合い時に、名刺交換を含む当人同士での連絡先交換は禁止。交際成立まで食事やデートに誘うことも禁止。仮交際成立後に婚活カウンセラーを通じて連絡先を交換", doc: "ルール＆マナー〈お見合い時の禁止事項〉", url: IBJ_MANNERS_URL },
  { name: "NNR（日本仲人連盟）", rule: "「名刺を渡す」をNGに記載。双方が交際を希望する場合は、相談室を通じて連絡先を交換", doc: "会員向け手引き（男性用）", url: NNR_MALE_URL },
  { name: "日本仲人協会", rule: "双方が交際を希望する場合、婚活アドバイザーがお互いの連絡先を伝えて交際成立。お見合いの最初の15分ほどは婚活アドバイザーが会話をサポート", doc: "成婚までの流れ STEP5・STEP6", url: NAKOUDO_FLOW_URL },
  { name: "エン婚活エージェント", rule: "ファーストコンタクト（初回お見合い）までは直接連絡を取り合わない。交際成立後にマイページで連絡先が開示される", doc: "よくあるご質問 Q9、会員規約 第17条(3)", url: EN_FAQ_URL },
  { name: "オーネット", rule: "当人同士による連絡先の交換は基本的にNG。交際の申し込みもしてはいけないと案内（自社コラム）", doc: "コラム「お見合い当日はどう進める？」", url: ONET_FLOW_URL },
];

type JokenRow = { item: string; f: string; fj: string; m: string; mj: string };

// 第17回出生動向基本調査 図表3-3（2025年、「いずれ結婚するつもり」の18〜34歳未婚者。女性1,388人・男性1,259人）
// 重視＋考慮 ＝（重視＋考慮の度数）÷総数（当サイト計算）、重視は CSV の割合列
const jokenRows: JokenRow[] = [
  { item: "人がら", f: "96.7%", fj: "87.3%", m: "94.8%", mj: "78.7%" },
  { item: "家事・育児の能力や姿勢", f: "95.0%", fj: "68.4%", m: "88.6%", mj: "35.3%" },
  { item: "自分の仕事に対する理解と協力", f: "91.4%", fj: "53.9%", m: "86.5%", mj: "40.0%" },
  { item: "収入などの経済力", f: "90.3%", fj: "39.0%", m: "55.6%", mj: "6.9%" },
  { item: "容姿", f: "82.4%", fj: "24.6%", m: "84.4%", mj: "24.5%" },
  { item: "職業", f: "79.8%", fj: "25.9%", m: "48.5%", mj: "5.8%" },
  { item: "共通の趣味の有無", f: "70.0%", fj: "24.1%", m: "75.5%", mj: "27.4%" },
  { item: "学歴", f: "52.4%", fj: "11.7%", m: "28.2%", mj: "3.3%" },
];

type MapRow = { item: string; rate: string; profile: string; official: string; how: string };

// 当サイトの整理：結婚相手の条件の各項目と、プロフィール・公式マナーの対応
const mapRows: MapRow[] = [
  {
    item: "人がら",
    rate: "女性96.7%・男性94.8%",
    profile: "該当する項目なし（自己PR・担当者からのPRで一部が分かる）",
    official: "IBJは、明るくハキハキと受け答えし、お相手のいい面をみつけるよう案内。不機嫌な態度はマナー違反と記載",
    how: "質問して聞く項目ではなく、会話の受け答えや態度から確かめる項目",
  },
  {
    item: "家事・育児の能力や姿勢",
    rate: "女性95.0%・男性88.6%",
    profile: "リングベルのプロフィールには家事分担・育児分担・結婚後の子供の欄がある（必須ではない）",
    official: "P!っと縁結びは、結婚観は話が盛り上がった場合に終盤で話してもよいと案内",
    how: "事前にプロフィールの欄を確認し、お見合いでは料理や休日の過ごし方など話しやすい範囲にとどめる。具体的な分担は仮交際以降に話す",
  },
  {
    item: "自分の仕事に対する理解と協力",
    rate: "女性91.4%・男性86.5%",
    profile: "職業・勤務地の欄はあるが、働き方の欄は確認できず",
    official: "仕事の内容は勧められる話題（P!っと縁結び・オーネット）。会社名は聞かない（P!っと縁結び）",
    how: "仕事の内容・やりがい・休日の取り方を聞き、自分の仕事についても話す",
  },
  {
    item: "収入などの経済力",
    rate: "女性90.3%・男性55.6%",
    profile: "年収（リングベル・エン婚活エージェントは男性の収入証明書の提出が必須。P!っと縁結びは男性の年収が必須の開示項目）",
    official: "年収を尋ねることは控える（NNR・P!っと縁結び・オーネット）。貯蓄・資産も同様（NNR）",
    how: "お見合いでは聞かず、プロフィールの年収で確認する。金銭感覚は仮交際以降に話す",
  },
  {
    item: "容姿",
    rate: "女性82.4%・男性84.4%",
    profile: "写真",
    official: "容姿の話題は避ける（P!っと縁結び・オーネット）。写真と違うと指摘しない（NNR）",
    how: "写真で事前に確認し、当日は話題にしない",
  },
  {
    item: "職業",
    rate: "女性79.8%・男性48.5%",
    profile: "職業（P!っと縁結び・リングベル）",
    official: "勤務先（会社名）は聞かない（P!っと縁結び・オーネット）",
    how: "職種や仕事の内容は話題にしてよいが、会社名は聞かない",
  },
  {
    item: "共通の趣味の有無",
    rate: "女性70.0%・男性75.5%",
    profile: "趣味（P!っと縁結び・リングベル）",
    official: "勧められる話題（NNR・P!っと縁結び・オーネット）。IBJは共通点をもとに質問を3つほど用意するよう案内",
    how: "お見合いで最も聞きやすい項目。プロフィールの趣味欄から質問を用意する",
  },
  {
    item: "学歴",
    rate: "女性52.4%・男性28.2%",
    profile: "最終学歴（P!っと縁結び・リングベル）",
    official: "大学名を聞くのはNG（P!っと縁結び）",
    how: "プロフィールに書かれた範囲で話題にし、学校名は聞かない",
  },
];

export const metadata: Metadata = {
  title: "お見合いで聞くこと・控える話題｜連盟・結婚相談所7件の公式マナーと独身者が結婚相手に求める条件を比較",
  description:
    "お見合いで聞くことと控える話題を、IBJ・日本仲人連盟・日本仲人協会と結婚相談所4社の公式ページで比較しました。過去の恋愛・年収・勤務先は控える話題、趣味・休日・仕事の内容は勧められる話題です。第17回出生動向基本調査の結婚相手の条件とも対応させています。",
  alternates: { canonical: "/knowledge/omiai-shitsumon/" },
};

const faqs = [
  {
    q: "お見合いで相手の年収を聞いてもよいですか？",
    a: "当サイトが2026年12月14日に確認したところ、日本仲人連盟（NNR）の女性向け手引きは「唐突に年収を尋ねる」をお見合いでのNGに挙げており、P!っと縁結びとオーネットのコラムも年収を避けたい話題としています。リングベルとエン婚活エージェントは男性の収入証明書の提出を必須とし、P!っと縁結びは男性の年収をプロフィールの必須の開示項目としているため、年収はプロフィールで事前に確認できます。金銭感覚などお金の話は、仮交際以降に話すのが目安です。",
  },
  {
    q: "過去の恋愛や離婚理由は聞いてもよいですか？",
    a: "IBJは公式のルール＆マナーで「過去の恋愛や所属相談所についての話、ほかのお相手とのお見合いの話は触れないのがマナー」と記載しています。NNRの手引きも「結婚していない理由、離婚理由、お見合いの回数、過去の恋愛について尋ねる」をNGに挙げています。リングベルのプロフィールには婚姻歴・子供の有無の欄があるなど、プロフィールで分かる項目もあるため、お見合いの場では質問しないのが基本です。",
  },
  {
    q: "お見合いで連絡先を交換してもよいですか？",
    a: "IBJは、お見合い時に名刺交換を含む当人同士での連絡先交換を禁止しています。NNR・日本仲人協会・エン婚活エージェントも、交際が成立した後に相談所（またはマイページ）を通じて連絡先を伝える仕組みです。お見合いの場で連絡先を聞くことは控えてください。",
  },
  {
    q: "お見合いでは何を聞けばよいですか？質問はいくつ用意すればよいですか？",
    a: "IBJは、お相手との共通点をもとに質問を3つほど用意しておくと会話がスムーズになると案内しています。確認した連盟・相談所では、趣味・休日の過ごし方、食べ物やお店、仕事の内容、出身地、旅行などが話しやすい話題として挙げられています。いずれもプロフィールを事前に読んでおくことが前提で、IBJは当日プロフィールを見ながらお見合いすることをマナー違反としています。",
  },
  {
    q: "結婚観や子どもの希望はお見合いで話してもよいですか？",
    a: "P!っと縁結びのコラムは、話が盛り上がった場合は終盤で結婚観や理想の家庭について話してもよいとする一方、お見合いの段階ではそこまで話したくない人もいると記載しています。リングベルのプロフィールには結婚後の子供・家事分担・育児分担などの欄があるため、まずプロフィールで確認し、詳しい話は仮交際以降に進めるのが目安です。",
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
  headline: "お見合いで聞くこと・控える話題｜連盟・結婚相談所7件の公式マナーと独身者が結婚相手に求める条件を比較",
  description:
    "お見合いで聞くことと控える話題について、IBJ・日本仲人連盟（NNR）・日本仲人協会と結婚相談所4社の公式ページの記載を比較し、第17回出生動向基本調査の結婚相手の条件と対応させて整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-shitsumon/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "お見合いで聞くこと・控える話題", item: "https://mu-su-bi-ba.com/knowledge/omiai-shitsumon/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeOmiaiShitsumon() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "お見合いで聞くこと・控える話題" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          お見合いで聞くこと・控える話題｜連盟・結婚相談所7件の公式マナーと独身者が結婚相手に求める条件を比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（記載は同日に各連盟・相談所の公式サイトのルール＆マナー・会員向け手引き・よくある質問・規約・コラムと、国立社会保障・人口問題研究所「第17回出生動向基本調査」の公表データで確認。件数・割合の集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />お見合いでは、プロフィールで分かることは聞かず、趣味や仕事の内容などの会話から人柄を確かめるのが公式マナーの基本です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが確認した連盟・相談所7件のうち、<strong>過去の恋愛</strong>と<strong>ほかのお見合い・婚活の状況</strong>はそれぞれ4件が、<strong>年収</strong>と<strong>容姿</strong>はそれぞれ3件が、お見合いで控える話題として挙げていました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>勧められている話題は、<strong>趣味・休日の過ごし方</strong>、<strong>食べ物・お店</strong>（各3件）、<strong>仕事の内容・出身地・旅行</strong>（各2件）などです。IBJは、お相手との共通点をもとに<strong>質問を3つほど用意する</strong>よう案内しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJは、お見合い時の<strong>当人同士での連絡先交換を禁止</strong>しています。NNR・日本仲人協会・エン婚活エージェントも、連絡先は交際成立後に相談所（エン婚活エージェントはマイページ）を通じて伝える仕組みです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>第17回出生動向基本調査（2025年）で結婚相手の条件として重視・考慮する割合が最も高いのは、男女とも<strong>人がら</strong>（女性96.7%・男性94.8%）でした。女性が男性より重視・考慮する割合が高い<strong>経済力・職業・学歴</strong>は、いずれも結婚相談所のプロフィールで事前に確認できる項目です。年収や会社名・大学名をお見合いで直接聞くことは、公式マナーで控える話題に挙げられています（当サイトの整理）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お見合いで控える話題（連盟・結婚相談所の公式の記載）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              連盟・結婚相談所の公開ページで、お見合いで聞かない・控えるべきとされている話題を確認し、話題ごとに整理しました。件数は、次の章に掲載した7件のうち記載のあった件数を当サイトが数えたものです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>話題</th><th className={th}>件数</th><th className={th}>記載のあった連盟・相談所</th><th className={th}>記載の要旨</th></tr></thead>
                <tbody>
                  {ngRows.map((r) => (
                    <tr key={r.topic} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.topic}</td><td className={td}>{r.sources.length}件</td><td className={td}>{r.sources.join("・")}</td><td className={td}>{r.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              控える理由について、IBJは「お相手のプライバシーに配慮し失礼のないよう」と説明しています。オーネットは、初対面で踏み込んだ話題を出すと、お断りされたり逆に断りづらくなったりすることがあると記載し、P!っと縁結びはお相手に不快感やストレスを与える可能性を理由に挙げています。NNRの手引きは、上記のような発言について「たとえ、イメージしていたお相手ではなかったとしても上記のような発言・行動は厳禁です」としています。
            </p>
            <p>
              なお、年収を控える話題として明記していたのはNNR（女性用の手引き）・P!っと縁結び・オーネットの3件で、IBJの公式ページでは年収の話題についての記載を確認できませんでした。日本仲人協会・エン婚活エージェント・リングベルの公開ページでは、お見合いの会話の話題についての記載を確認できませんでした。記載がないことは「聞いてよい」という意味ではありません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈会話のポイント〉、<a href={IBJ_OMIAI_URL} {...ext}>IBJ「お見合いの仕組みと流れ」</a>〈会話におけるマナー〉、<a href={NNR_MALE_URL} {...ext}>NNR 手引き（男性用）</a>・<a href={NNR_FEMALE_URL} {...ext}>同（女性用）</a>〈発言・行動に注意しましょう〉、<a href={PIP_COLUMN_URL} {...ext}>P!っと縁結び コラム</a>〈お見合いで避けるべきNGな話題〉、<a href={ONET_TOPIC_URL} {...ext}>オーネット コラム</a>〈お見合い時に避けたい話題〉（いずれも{CHECKED}確認）。P!っと縁結び・オーネットは自社コラムでの案内です。件数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お見合いで勧められている話題</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>同じ7件のうち、お見合いで話しやすい話題として挙げられているものは次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>話題</th><th className={th}>件数</th><th className={th}>記載のあった連盟・相談所</th><th className={th}>記載の要旨</th></tr></thead>
                <tbody>
                  {okRows.map((r) => (
                    <tr key={r.topic} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.topic}</td><td className={td}>{r.sources.length}件</td><td className={td}>{r.sources.join("・")}</td><td className={td}>{r.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJ・NNR・P!っと縁結び・オーネットは、いずれもプロフィールを事前に読んでおくことを前提にしています。IBJは、当日プロフィールを見ながらお見合いすることはマナー違反とし、お相手が楽しく話せる話題や、自分も会話に参加しやすい話題を選ぶよう案内しています。仕事や家族の話題は勧められる一方で、会社名や家族の詳細に踏み込むことは前章のとおり控える話題に挙げられているため、同じ話題でも聞き方に注意が必要です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_OMIAI_URL} {...ext}>IBJ「お見合いの仕組みと流れ」</a>〈お見合いに向けた準備と注意点〉、<a href={NNR_MALE_URL} {...ext}>NNR 手引き（男性用）</a>〈会話は連想ゲーム〉、<a href={PIP_COLUMN_URL} {...ext}>P!っと縁結び コラム</a>〈お見合いで成功しやすい・盛り上げやすい話題〉、<a href={ONET_TOPIC_URL} {...ext}>オーネット コラム</a>（いずれも{CHECKED}確認）。件数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">連絡先の交換と、確認した連盟・相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>話題とは別に、お見合いの場で連絡先を聞くことは、ルールとして禁止している連盟があります。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>連絡先についての記載</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {contactRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.rule}</td><td className={td}><a href={r.url} {...ext}>{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>このページで確認した7件の文書は次のとおりです。連盟の文書と、相談所の自社コラムでは位置づけが異なるため、区分を併記しています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>区分</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {sourceRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.kind}</td><td className={td}><a href={r.url} {...ext}>{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ、<a href={EN_RULE_URL} {...ext}>エン婚活エージェント 会員規約</a>、<a href={PIP_FAQ_URL} {...ext}>P!っと縁結び よくあるご質問</a>（いずれも{CHECKED}確認）。NNRの手引きは会員向けに公開されているPDF（2026年10月6日作成）です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">独身者が結婚相手の条件として重視・考慮する項目（第17回出生動向基本調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国立社会保障・人口問題研究所の第17回出生動向基本調査（2025年6月実施、2026年9月11日結果公表）では、「いずれ結婚するつもり」と答えた18〜34歳の未婚者に、結婚相手を決めるときに8つの項目をどの程度重視するかをたずねています（選択肢は「重視する」「考慮する」「あまり関係ない」）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>女性：重視＋考慮</th><th className={th}>うち重視</th><th className={th}>男性：重視＋考慮</th><th className={th}>うち重視</th></tr></thead>
                <tbody>
                  {jokenRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.f}</td><td className={td}>{r.fj}</td><td className={td}>{r.m}</td><td className={td}>{r.mj}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男女とも「人がら」が最も高く、「重視する」に限っても女性87.3%・男性78.7%でした。同研究所の報告書は、重視するものは男女とも「人がら」に次いで「家事・育児の能力や姿勢」「仕事への理解と協力」であったと説明しています。
            </p>
            <p>
              男女で差が大きいのは経済力・職業・学歴で、表の値どうしの差は経済力が34.7ポイント、職業が約31ポイント、学歴が約24ポイントと、いずれも女性のほうが高い割合です（当サイトによる計算）。また、男性で経済力を重視・考慮する割合は、前回の第16回調査（2021年）の48.2%から55.6%に上がっています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IPSS_URL} {...ext}>国立社会保障・人口問題研究所「第17回出生動向基本調査（結婚と出産に関する全国調査）」</a>、<a href={IPSS_PDF_URL} {...ext}>同「結果の概要」</a> 図表3-3（p.47）、<a href={IPSS_CSV_URL} {...ext}>同 図表3-3 グラフデータ（CSV）</a>（いずれも{CHECKED}確認）。対象は女性1,388人・男性1,259人です。「重視＋考慮」は度数から当サイトが計算した値で、男性の経済力55.6%は報告書本文の値と一致します。第16回の48.2%も同じCSVから当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相手の条件とお見合いで確かめたい話題の対応（当サイトの整理）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              出生動向基本調査の8項目について、結婚相談所のプロフィールで事前に分かるか、公式マナーでお見合いの話題としてどう扱われているかを、当サイトが対応させました。プロフィールの項目は、P!っと縁結びとリングベル（IBJ加盟）のよくある質問に記載された項目で確認しています。「聞き方の目安」は公式の記載をもとにした当サイトの整理で、連盟・相談所が定めたものではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>重視＋考慮</th><th className={th}>プロフィールでの事前確認</th><th className={th}>公式マナーでの扱い</th><th className={th}>聞き方の目安（当サイトの整理）</th></tr></thead>
                <tbody>
                  {mapRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.item}</td><td className={td}>{r.rate}</td><td className={td}>{r.profile}</td><td className={td}>{r.official}</td><td className={td}>{r.how}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              経済力・職業・学歴・容姿・趣味は、確認したプロフィールの項目に含まれていました。このうち、年収（経済力）、会社名（職業）、大学名（学歴）、容姿は、お見合いで直接話題にすることを控えるよう公式マナーやコラムで案内されています。一方、重視・考慮する割合が上位の「人がら」と「仕事への理解と協力」は、プロフィールの項目だけでは分かりにくく、お見合いの会話で確かめることになる項目です。当サイトでは、条件面はプロフィールで確認し、お見合いの1時間程度は趣味や仕事の内容などの会話を通じて人柄や価値観を確かめる時間と整理しています。
            </p>
            <p>
              ただし、プロフィールに記載する項目や必須項目は相談所によって異なり、リングベルのプロフィールは「すべてが必須入力ではありません」と案内されています。お相手のプロフィールに記載がない項目をどう確認するかは、担当者にご相談ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PIP_FAQ_URL} {...ext}>P!っと縁結び よくあるご質問</a>〈プロフィールはどこまで開示されますか?〉、<a href={RINGBELL_FAQ_URL} {...ext}>リングベル よくある質問</a>〈プロフィールにはどのような項目がありますか？〉、<a href={EN_FAQ_URL} {...ext}>エン婚活エージェント よくあるご質問</a>（必要書類）、ほか前章までの各公式ページ（いずれも{CHECKED}確認）。対応表は当サイトが作成したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所でお見合いをするときの確認点</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトでは、お見合いの前に次の点を確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>お相手のプロフィール（趣味・仕事・出身地など）を読み、共通点をもとに質問を3つほど用意する（IBJの案内）</li>
              <li>年収・職業・学歴・婚姻歴など、プロフィールで分かる項目は当日に質問しない</li>
              <li>所属する連盟・相談所の、お見合い時の禁止事項（連絡先交換・食事やデートへの誘いなど）</li>
              <li>担当者が同席するか、最初の会話をサポートしてくれるか（日本仲人協会は最初の15分ほどを婚活アドバイザーがサポート）</li>
              <li>会話が不安な場合に、事前練習や想定質問の対策を受けられるか（P!っと縁結びはよくあるご質問で対応を案内）</li>
            </ul>
            <p>
              お見合い当日のお茶代は<Link href="/knowledge/omiai-warikan/" className="text-[#A08447] underline">お見合いのお茶代は割り勘か</Link>、お見合い後の返事の期限は<Link href="/knowledge/omiai-kekka/" className="text-[#A08447] underline">お見合いの結果はいつ分かるか</Link>、お見合いから仮交際・真剣交際に進む割合は<Link href="/knowledge/kari-kousai-kakuritsu/" className="text-[#A08447] underline">仮交際から真剣交際に進む確率</Link>のページで整理しています。結婚相手の学歴に関する統計は<Link href="/knowledge/gakureki/" className="text-[#A08447] underline">婚活で高卒は不利か</Link>（第16回調査の値を掲載）、連盟ごとの違いは<Link href="/knowledge/renmei/" className="text-[#A08447] underline">結婚相談所の連盟</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、ルールの詳細は各連盟・相談所の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/shumi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婚活で趣味はどれくらい重視されるか</Link>
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのお茶代と割り勘</Link>
            <Link href="/knowledge/omiai-kekka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの結果と返事の期限</Link>
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/miai-renai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/knowledge/gakureki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">学歴と婚活</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/omiai-temiyage/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの手土産</Link>
            <Link href="/knowledge/omiai-shashin-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">男性のお見合い写真</Link>
            <Link href="/knowledge/kari-kousai-shuryo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際の終了の伝え方と復縁</Link>
            <Link href="/knowledge/30sai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30歳の未婚率と初婚</Link>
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

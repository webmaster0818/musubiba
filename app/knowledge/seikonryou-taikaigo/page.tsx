import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { feeOf, yen } from "@/data/fees";

// 結婚相談所を退会した後の結婚と成婚料について、当サイトのレビュー対象24社の公式文書（利用規約・特定商取引法に基づく表示・料金ページ・よくある質問）を
// 2026-12-11 に当サイトが直接取得して確認したもの（推測で埋めていない）。会員規約・契約書面そのものを公開していない社が多く、確認できた文書の種類を行ごとに記載する。
// ・成婚料の金額は data/fees.ts（FEES の initialText）から表示する（金額を直書きしない）。ツヴァイの行のみ initialText の構成上、同じ金額を文言で記載（fees.ts と一致）。
// ・リングベルの違約金220,000円は成婚料ではなく利用規約第18条の違約金の額（https://ringbell-marriage.com/terms ・2026-12-11 確認）。
// ・流山おおたかの森の「通常の成婚料の半額（110,000円）」は公式料金ページの記載。FEES.success の半額と一致することをビルド時に計算して表示。
// ・確認した文書と条番号：
//   ヒーローマリッジ https://heromarriage.jp/help-tradelaw/ 〈支払方法・時期〉成婚料、https://heromarriage.jp/faq/ 〈成婚退会費は、どんなときに支払いますか？〉
//   P!っと縁結び https://pi-enmusubi.pipjapan.co.jp/terms 〈お支払い時期について〉【成婚料】、https://pi-enmusubi.pipjapan.co.jp/faq 〈成婚とは、どういう意味ですか?〉
//   東京フォリパートナー https://folli.jp/faq/ 〈成婚はどのような定義ですか？〉〈気を付けるべき規定などありますか？〉
//   リングベル https://ringbell-marriage.com/terms 第4条1項⑥・第18条（違約金等）
//   エン婚活エージェント https://en-konkatsu.com/rule/ 第15条・第16条(6)・第17条(5)（2026年7月1日改定）
//   naco-do https://naco-do.com/tos 第2条(5)・第8条(12)（2026年10月22日改定。JavaScript描画のため headless で取得）
//   流山おおたかの森の相談所 https://n-otakanomori.com/price/ 〈成婚料とは〉〈破談になってしまった場合〉
//   ウェルスマ https://www.wealsma.com/faq/ 〈成婚の定義はなんですか。〉
//   Bridalチューリップ https://bridal-tulip.info/BasicPlan.htm 〈成婚料〉
//   マーズカフェ https://marzcafe.com/qa/ 〈相談所外で良い出会いがあり、退会するときは成婚料は発生しますか？〉
//   マリッジプロ https://prop-p.com/price/ 〈成婚料について〉
//   ツヴァイ https://www.zwei.com/price/ 〈成婚料は必ずかかりますか？〉
//   オーネット https://onet.co.jp/service/qa/ 〈成婚料はかかりますか？〉
//   成婚の定義のみ：サンマリエ https://www.sunmarie.co.jp/qa/ 、IBJメンバーズ https://www.loungemembers.com/faq 、ムスベル https://www.musbell.co.jp/faq/ 、
//   nikoブライダル https://www.niko-bridal.jp/faq 、ベルロード https://online.bell-road.com/sitsu/ 、パートナーエージェント https://www.p-a.jp/visitor/questions/ 、
//   フィオーレ https://www.total-marriage.com/faq/ 、セブン https://seven-007.net/price/ 、スマリッジ https://s-marriage.jp/userpolicy/ 第19条（2026年10月13日改定）
//   確認できず：Code For Marriage（https://cf-m.jp/terms ・ /faq ・ /price に成婚の定義・退会後の扱いの記載なし）、エクセレンス青山（https://www.excellence-aoyama.jp/question.html ・ /price.html に記載なし）
// ・IBJ（日本結婚相談所連盟）https://www.ibjapan.com/faq/ 〈成婚料は、どのタイミングでかかりますか？〉
// ・法令：e-Gov法令検索 API v2 で取得。特定商取引法第49条（351AC0000000057_20260812_508AC0000000064）、消費者契約法第9条・第10条（412AC0000000061_20260624_508AC0000000046）、
//   民法第420条（129AC0000000089_20260624_508AC0000000045）
// ・集計（退会後の結婚を明記3社・期間の記載0社など）は下の rows 配列から計算している。行を変えたら本文の社名も直す。

const CHECKED = "2026年12月11日";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const TOKUSHO_URL = "https://laws.e-gov.go.jp/law/351AC0000000057";
const SHOKEI_URL = "https://laws.e-gov.go.jp/law/412AC0000000061";
const MINPO_URL = "https://laws.e-gov.go.jp/law/129AC0000000089";

/** fees.ts の initialText から成婚料の部分を取り出す（金額を直書きしない） */
function seikonText(slug: string) {
  const f = feeOf(slug);
  const t = f.initialText;
  const i = t.indexOf("／成婚料");
  if (i < 0) return f.success === null ? "非公表" : yen(f.success);
  return t.slice(i + "／成婚料".length).replace(/^は/, "");
}

const nagareyamaHalf = yen((feeOf("nagareyama-otakanomori").success ?? 0) / 2);

type Row = {
  slug: string;
  name: string;
  /** 確認した文書と条番号・設問 */
  doc: string;
  url: string;
  /** 成婚（成婚料）の発生条件の要約 */
  cond: string;
  /** 退会後の結婚の扱い */
  after: string;
  /** 成婚を隠した退会の違約金・報告義務 */
  duty: string;
  /** 画面に出す成婚料（fees.ts 由来） */
  fee: string;
  /** 退会後の結婚を成婚（成婚料の対象）に含むと明記 */
  afterExplicit?: boolean;
  /** 退会後の期間（○ヶ月以内など）を明記 */
  periodStated?: boolean;
  /** 成婚を隠して退会した場合の違約金を明記 */
  concealPenalty?: boolean;
  /** 婚約・結婚の報告義務を明記 */
  reportDuty?: boolean;
  /** 口約束・宿泊・婚前交渉・同棲などを成婚とみなす記載 */
  deemed?: boolean;
  /** 相談所外・自社のサポート外での成婚は成婚料がかからないと明記 */
  outsideFree?: boolean;
};

const NONE = "公開文書では確認できず";

// 13行。成婚料の発生条件（みなし・退会後・違約金・報告義務・かからない場合）のいずれかを公式文書で確認できた社。
const rows: Row[] = [
  {
    slug: "hero-marriage",
    name: "ヒーローマリッジ",
    doc: "特定商取引法の表示〈支払方法・時期〉成婚料／よくある質問〈成婚退会費は、どんなときに支払いますか？〉",
    url: "https://heromarriage.jp/help-tradelaw/",
    cond: "成婚が決まったときは退会日前日までに支払うと記載。成婚には婚前交渉・同居・同棲などの事実を含む。よくある質問では、プロポーズ成功に至った場合の成果報酬で、同社のサポート以外で成婚した場合は支払い不要と記載",
    after: "成婚に「退会後に過去に当相談所からの紹介でお見合いした人と結婚した時」を含むと明記。期間の記載はなし",
    duty: NONE,
    fee: seikonText("hero-marriage"),
    afterExplicit: true,
    deemed: true,
    outsideFree: true,
  },
  {
    slug: "pitto",
    name: "P!っと縁結び",
    doc: "特定商取引法に基づく表示〈お支払い時期について〉【成婚料】／よくあるご質問〈成婚とは、どういう意味ですか?〉",
    url: "https://pi-enmusubi.pipjapan.co.jp/terms",
    cond: "成婚料の支払時期は「ご婚約が決まった時点」。よくあるご質問では、結婚の口約束・宿泊・宿泊を伴う旅行・婚前交渉・同棲・交際期間を延長し通算6ヶ月を経過した場合等も成婚とみなすと記載",
    after: "ご婚約に「退会後、過去に本会からの紹介でお見合いした人と結婚した時」などの事実を含むと明記。期間の記載はなし",
    duty: NONE,
    fee: seikonText("pitto"),
    afterExplicit: true,
    deemed: true,
  },
  {
    slug: "folli-partner",
    name: "東京フォリパートナー",
    doc: "よくある質問〈成婚はどのような定義ですか？〉〈気を付けるべき規定などありますか？〉",
    url: "https://folli.jp/faq/",
    cond: "婚前交渉、ご結婚の口約束・同居、同棲や宿泊旅行、交際期間が六か月間を過ぎた時点のいずれかで成婚とみなすと記載",
    after: "「退会後に過去に結婚相談所を通じてお見合いをした方と結婚した場合」も成婚とみなすと明記。期間の記載はなし",
    duty: "成婚を隠ぺいして退会した場合の違約金は「成婚料相当」と記載",
    fee: seikonText("folli-partner"),
    afterExplicit: true,
    concealPenalty: true,
    deemed: true,
  },
  {
    slug: "ringbell",
    name: "リングベル",
    doc: "利用規約 第4条1項⑥（成婚料）・第18条（違約金等）",
    url: "https://ringbell-marriage.com/terms",
    cond: "結婚、婚約又はそれらと同等の成果（結婚の口約束・宿泊・宿泊を伴う旅行・婚前交渉・同棲・交際期間を延長し通算6ヶ月を経過した場合など）を成婚とみなし、相手は当社会員に限らず当社紹介にかかる他社会員等を含むと規定",
    after: "退会後の結婚についての定めは確認できず",
    duty: "第18条で「成婚を隠ぺいして退会した場合」の違約金を220,000円と規定",
    fee: seikonText("ringbell"),
    concealPenalty: true,
    deemed: true,
  },
  {
    slug: "en-konkatsu",
    name: "エン婚活エージェント",
    doc: "利用規約 第15条（成婚・卒業）・第16条（会員の義務）・第17条（同意事項）。2026年7月1日改定",
    url: "https://en-konkatsu.com/rule/",
    cond: "本サービスを通じて知り合った会員同士が結婚を視野に入れて交際を継続していく意向を、当社が双方の会員から確認した場合に成婚となると規定（第15条）",
    after: "期間満了または中途退会の後は、交際中の相手がいても交際中止となると規定（第17条(5)）。退会後の結婚に関する費用の定めは確認できず",
    duty: "本サービス提供中に婚約や結婚に至った場合は、直ちに当社に報告する義務を規定（第16条(6)）",
    fee: seikonText("en-konkatsu"),
    reportDuty: true,
  },
  {
    slug: "naco-do",
    name: "naco-do（ナコード）",
    doc: "利用規約 第2条(5)（定義）・第8条(12)（禁止行為）。2026年10月22日改定",
    url: "https://naco-do.com/tos",
    cond: "成婚とは、本サービスを通じて知り合った相手方と婚約したことを当社所定の方法で確認したことと規定（第2条(5)）。成婚とみなされる行為（宿泊、同棲、婚前交渉）を交際期間中に行うことを禁止行為とし、違反時は利用停止・強制退会等の措置の対象（第8条）",
    after: "退会後の結婚についての定めは確認できず",
    duty: NONE,
    fee: seikonText("naco-do"),
  },
  {
    slug: "nagareyama-otakanomori",
    name: "流山おおたかの森の相談所",
    doc: "料金・サービス内容〈成婚料とは〉〈破談になってしまった場合〉",
    url: "https://n-otakanomori.com/price/",
    cond: "結婚、婚約またはそれらと同等の成果（結婚の口約束・宿泊、宿泊を伴う旅行・婚前交渉・同棲・交際期間を延長し通算6ヶ月を経過した場合）を成婚とみなし、成婚退会の手続きをすると記載",
    after: `退会後の結婚についての定めは確認できず。成婚退会後1年以内に破談になった場合は月会費のみで再入会でき、その後の成婚料は通常の半額（${nagareyamaHalf}）と記載`,
    duty: NONE,
    fee: seikonText("nagareyama-otakanomori"),
    deemed: true,
  },
  {
    slug: "wellsma",
    name: "ウェルスマ",
    doc: "よくある質問〈成婚の定義はなんですか。〉",
    url: "https://www.wealsma.com/faq/",
    cond: "成婚の定義はIBJ共通とし、結婚、婚約又はそれらと同等の成果（結婚の口約束・宿泊・宿泊を伴う旅行・婚前交渉・同棲・交際期間を延長し通算6ヶ月を経過した場合など）を成婚とみなすと記載",
    after: "退会後の結婚についての記載は確認できず",
    duty: NONE,
    fee: seikonText("wellsma"),
    deemed: true,
  },
  {
    slug: "bridal-tulip",
    name: "Bridalチューリップ",
    doc: "料金プラン〈成婚料〉",
    url: "https://bridal-tulip.info/BasicPlan.htm",
    cond: "結婚がきまった際に発生する費用で、「結婚の口約束」「宿泊を伴う旅行」「婚前交渉」「同棲」「交際期間が６ヶ月を経過した場合」を含むと記載",
    after: "退会後の結婚についての記載は確認できず",
    duty: NONE,
    fee: seikonText("bridal-tulip"),
    deemed: true,
  },
  {
    slug: "mars-cafe",
    name: "マーズカフェ",
    doc: "よくあるご質問〈相談所外で良い出会いがあり、退会するときは成婚料は発生しますか？〉",
    url: "https://marzcafe.com/qa/",
    cond: "成婚料は相談所内の出会いのみ発生し、活動中に相談所外で出会いがあって退会する場合は発生しないと記載",
    after: "退会後の結婚についての記載は確認できず",
    duty: NONE,
    fee: seikonText("mars-cafe"),
    outsideFree: true,
  },
  {
    slug: "marriage-pro",
    name: "マリッジプロ",
    doc: "料金・サポート内容〈成婚料について〉",
    url: "https://prop-p.com/price/",
    cond: "成婚時に成果報酬として成婚料がかかり、結婚相談所以外の方との成婚時には発生しないと記載",
    after: "退会後の結婚についての記載は確認できず",
    duty: NONE,
    fee: seikonText("marriage-pro"),
    outsideFree: true,
  },
  {
    slug: "zwei",
    name: "ツヴァイ",
    doc: "料金プラン よくある質問〈成婚料は必ずかかりますか？〉",
    url: "https://www.zwei.com/price/",
    cond: "ZWEIの会員同士の成婚は成婚料がかからず、IBJプランはIBJSを通じて成婚した場合のみ成婚料がかかると記載",
    after: "退会後の結婚についての記載は確認できず",
    duty: NONE,
    // fees.ts の initialText（ご紹介プラン・成婚料0円／IBJプラン・IBJ会員との成婚時のみ成婚料220,000円）と同じ金額
    fee: "ご紹介プランは0円、IBJプランはIBJ会員との成婚時のみ220,000円",
  },
  {
    slug: "onet",
    name: "オーネット",
    doc: "よくある質問〈成婚料はかかりますか？〉",
    url: "https://onet.co.jp/service/qa/",
    cond: "アクティブプラン・スタンダードプランでオーネット会員同士が成婚した場合は成婚料0円。IBJ加盟相談所の会員との成婚時と、プレステージプランの「超親切お見合い」での成婚時は成婚料がかかると記載",
    after: "退会後の結婚についての記載は確認できず",
    duty: NONE,
    fee: seikonText("onet"),
  },
];

// 成婚の定義だけを確認できた社（9社）。退会後の扱い・みなし規定・違約金の記載は見つからなかった
const defOnly: { slug: string; name: string; def: string; url: string }[] = [
  { slug: "sunmarie", name: "サンマリエ", def: "よくある質問〈成婚の意味を教えてください。〉：「交際成立=ご成婚」ではなく、プロポーズをしてお互いに結婚の意思が固まっている、もしくはそれに近しい状態を成婚と位置づけ", url: "https://www.sunmarie.co.jp/qa/" },
  { slug: "ibj-members", name: "IBJメンバーズ", def: "よくある質問〈「成婚」とは何ですか？〉：きちんとプロポーズをして結婚を約束したお二人を成婚と位置づけ", url: "https://www.loungemembers.com/faq" },
  { slug: "musbell", name: "ムスベル", def: "よくあるご質問：プロポーズをして結婚を約束したお二人を成婚と位置づけ。成婚料はご成婚が決まった時点で支払う費用", url: "https://www.musbell.co.jp/faq/" },
  { slug: "niko-bridal", name: "nikoブライダル", def: "よくあるご質問〈成婚とはどういうことですか？〉：正式なプロポーズをした時（受けた時）、または親御様へご挨拶をした時点のどちらかで成婚", url: "https://www.niko-bridal.jp/faq" },
  { slug: "bellroad", name: "ベルロード縁結びサポート", def: "よくあるご質問：互いに結婚する意思を持つこと。基本的には男性がプロポーズを行い、女性がそれを受け入れれば成婚", url: "https://online.bell-road.com/sitsu/" },
  { slug: "partner-agent", name: "パートナーエージェント", def: "よくある質問：真剣交際中のお二人が婚約されたことを成婚とする", url: "https://www.p-a.jp/visitor/questions/" },
  { slug: "fiore", name: "FIORE（フィオーレ）", def: "よくある質問〈「成婚」ってなんですか？〉：プロポーズをして結婚を約束したタイミングを成婚とする", url: "https://www.total-marriage.com/faq/" },
  { slug: "seven", name: "セブン結婚相談所", def: "料金ページ〈成婚について〉：結婚の口約束・プロポーズが成立したら成婚", url: "https://seven-007.net/price/" },
  { slug: "smartread", name: "スマリッジ", def: "利用規約 第19条（退会）（2026年10月13日改定）：成婚退会の場合、当月末までに相手会員及び相手方相談所へ成婚退会の意思を確認すると規定", url: "https://s-marriage.jp/userpolicy/" },
];

// 確認できなかった社（2社）
const notFound = [
  { slug: "code-for-marriage", name: "Code For Marriage" },
  { slug: "excellence-aoyama", name: "エクセレンス青山" },
];

const total = rows.length + defOnly.length + notFound.length;
const afterNames = rows.filter((r) => r.afterExplicit).map((r) => r.name);
const afterCount = afterNames.length;
const periodCount = rows.filter((r) => r.periodStated).length;
const concealNames = rows.filter((r) => r.concealPenalty).map((r) => r.name);
const reportNames = rows.filter((r) => r.reportDuty).map((r) => r.name);
const deemedCount = rows.filter((r) => r.deemed).length;
const outsideNames = rows.filter((r) => r.outsideFree).map((r) => r.name);
const confirmedCount = rows.length + defOnly.length;

const summary = [
  { label: "退会後の結婚を成婚（成婚料の対象）に含むと明記", n: afterCount, names: afterNames.join("・") },
  { label: "退会後の期間（○ヶ月以内など）を明記", n: periodCount, names: "なし" },
  { label: "成婚を隠して退会した場合の違約金を明記", n: concealNames.length, names: concealNames.join("・") },
  { label: "婚約・結婚の報告義務を明記", n: reportNames.length, names: reportNames.join("・") },
  { label: "口約束・宿泊・婚前交渉・同棲などを成婚とみなす記載", n: deemedCount, names: rows.filter((r) => r.deemed).map((r) => r.name).join("・") },
  { label: "相談所外・自社のサポート外での成婚は成婚料がかからないと明記", n: outsideNames.length, names: outsideNames.join("・") },
];

export const metadata: Metadata = {
  title: `結婚相談所を退会後に結婚したら成婚料は？${total}社の規約等を確認、退会後の結婚を明記は${afterCount}社・期間の記載は${periodCount}社【2026年12月】`,
  description: `結婚相談所を退会した後に、相談所で知り合った相手と結婚した場合の成婚料を、${total}社の利用規約・特定商取引法の表示・FAQで2026年12月11日に確認しました。退会後の結婚を成婚に含むと明記していたのは${afterCount}社で、期間を定めた記載は見当たりませんでした。`,
  alternates: { canonical: "/knowledge/seikonryou-taikaigo/" },
};

const faqs = [
  {
    q: "結婚相談所を退会した後に、相談所で知り合った人と結婚した場合も成婚料はかかりますか？",
    a: `相談所の契約内容によって異なります。当サイトが${CHECKED}に${total}社の公式文書を確認したところ、退会後の結婚を成婚（成婚料の対象）に含むと明記していたのは${afterNames.join("・")}の${afterCount}社でした。いずれも「退会後に、過去にその相談所（または結婚相談所）を通じてお見合いした相手と結婚した場合」を対象としています。IBJ（日本結婚相談所連盟）の公式サイトのよくある質問でも、成婚料が発生する場合の1つとして「退会後、過去に結婚相談所を通じてお見合いした方と結婚した場合」を挙げています。公開文書に記載がない社でも、契約書面に定めがある可能性があるため、ご自身の契約書面をご確認ください。`,
  },
  {
    q: "退会してから何ヶ月（何年）経てば成婚料はかからなくなりますか？",
    a: `当サイトが確認した範囲では、退会後の期間（「退会後○ヶ月以内」など）を公開文書に明記している社はありませんでした（${CHECKED}時点・${confirmedCount}社で確認）。退会後の結婚を成婚に含むと明記している${afterCount}社も、期間の定めは記載していません。期間の扱いは、契約書面に記載があるか、入会前・退会前に相談所へ書面で確認することをおすすめします。当サイトでは個別の契約の解釈はできません。`,
  },
  {
    q: "退会後に結婚したことは、相談所に伝わるのですか？",
    a: `相談所が退会後の結婚をどのように把握するかは、当サイトが確認した公開文書には記載がなく、当サイトでは確認できませんでした。一方で、規約上の定めとしては、${concealNames.join("・")}が「成婚を隠ぺいして退会した場合」の違約金を定めており（リングベルは利用規約第18条で220,000円、東京フォリパートナーはよくある質問で成婚料相当）、エン婚活エージェントは婚約・結婚に至った場合の報告義務を利用規約第16条で定めています。また、スマリッジの利用規約第19条のように、成婚退会の際に相手会員と相手方の相談所へ意思を確認すると定めている例もあります。契約で定められた報告を怠った場合は契約違反として扱われる可能性があるため、契約書面に沿って対応することをおすすめします。`,
  },
  {
    q: "相談所の外で知り合った人と結婚して退会する場合も成婚料はかかりますか？",
    a: `${outsideNames.join("・")}の${outsideNames.length}社は、相談所外の出会い（自社のサポート以外・結婚相談所以外の方）での成婚には成婚料がかからないと公式サイトに記載しています（${CHECKED}確認）。また、ツヴァイとオーネットは、自社の会員同士の成婚では成婚料がかからず、IBJ加盟相談所の会員と成婚した場合などに限って成婚料がかかると案内しています。成婚料の対象となる相手の範囲は社によって異なるため、契約前にご確認ください。`,
  },
  {
    q: "規約の違約金や成婚料の請求に納得できない場合はどうすればよいですか？",
    a: "消費者契約法第9条は、契約の解除に伴う損害賠償の予定・違約金の条項のうち、同種の契約の解除に伴い事業者に生ずべき平均的な損害の額を超える部分を無効と定めています。また、特定商取引法第49条は、結婚相手紹介サービスなどの特定継続的役務提供契約を中途解約した場合に、事業者が請求できる金額に上限を設けています。ただし、個別の請求がこれらにあたるかどうかは契約内容によって異なり、当サイトでは判断できません。納得できない請求を受けた場合は、消費者ホットライン188（いやや）または最寄りの消費生活センターにご相談ください。",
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
  headline: `結婚相談所を退会後に結婚した場合の成婚料｜${total}社の規約・公式文書で確認した発生条件`,
  description: `結婚相談所を退会した後に相談所で知り合った相手と結婚した場合の成婚料について、当サイトのレビュー対象${total}社の利用規約・特定商取引法の表示・FAQを確認し、成婚の定義・退会後の扱い・違約金・報告義務を一覧にしています。`,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/seikonryou-taikaigo/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "退会後の結婚と成婚料", item: "https://mu-su-bi-ba.com/knowledge/seikonryou-taikaigo/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75 text-xs leading-relaxed";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

export default function KnowledgeSeikonryouTaikaigo() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "退会後の結婚と成婚料" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所を退会後に結婚した場合の成婚料｜{total}社の規約・公式文書で確認した発生条件
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（各社の利用規約・特定商取引法の表示・よくある質問は同日に公式サイトで確認。集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />退会後の結婚に成婚料がかかるかは、契約の定めによって異なります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトのレビュー対象{total}社の公式文書を{CHECKED}に確認したところ、<strong>退会後に、過去に相談所を通じてお見合いした相手と結婚した場合を成婚（成婚料の対象）に含むと明記していたのは{afterCount}社</strong>（{afterNames.join("・")}）でした。IBJ（日本結婚相談所連盟）の公式サイトのよくある質問にも同じ趣旨の記載があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>「退会後○ヶ月以内」のような期間を明記した社は、確認できた{confirmedCount}社の中にありませんでした</strong>。期間の扱いは公開文書からは分からないため、契約書面での確認が必要です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>成婚を隠して退会した場合の違約金</strong>を定めていたのは{concealNames.length}社（リングベル：利用規約第18条で220,000円、東京フォリパートナー：成婚料相当）、<strong>婚約・結婚の報告義務</strong>を規約に定めていたのは{reportNames.length}社（{reportNames.join("・")}：利用規約第16条）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>一方で、<strong>相談所外の出会いでの成婚には成婚料がかからない</strong>と明記している社が{outsideNames.length}社（{outsideNames.join("・")}）あります。成婚料の対象となる相手の範囲は社によって異なります。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 mt-4 leading-relaxed">※会員規約・契約書面そのものを公開している社は少なく、本ページは各社が公開している利用規約・特定商取引法の表示・料金ページ・よくある質問の記載を整理したものです。実際の契約内容は、各自の契約書面が優先します。個別の契約についての法的な判断はできません。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">成婚料の発生条件を確認できた{rows.length}社の一覧（{CHECKED}確認）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトがレビューしている{total}社のうち、成婚料の発生条件（成婚とみなす行為、退会後の結婚の扱い、違約金、報告義務、成婚料がかからない場合）のいずれかを公式文書で確認できた{rows.length}社を一覧にしました。
              「確認した文書」の列に、規約の条番号またはよくある質問の設問名を記載しています。要約は当サイトによるもので、<strong>記載が見つからなかった項目は「公開文書では確認できず」と表示</strong>しています。これは定めがないという意味ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1080px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>相談所</th>
                    <th className={th}>確認した文書（条番号・設問）</th>
                    <th className={th}>成婚（成婚料）の発生条件の要約</th>
                    <th className={th}>退会後の結婚の扱い</th>
                    <th className={th}>違約金・報告義務</th>
                    <th className={th}>成婚料（税込）</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.slug} className="border-t border-[#E5DCCF] align-top">
                      <td className="px-4 py-3 font-medium whitespace-nowrap"><Link href={`/review/${r.slug}/`} className="text-[#A08447] underline">{r.name}</Link></td>
                      <td className={td}><a href={r.url} {...ext}>{r.doc}</a></td>
                      <td className={td}>{r.cond}</td>
                      <td className={td}>{r.after}</td>
                      <td className={td}>{r.duty}</td>
                      <td className={td}>{r.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：各社の公式サイト（表の「確認した文書」、いずれも{CHECKED}確認）。成婚料の金額は当サイトの料金データ（<Link href="/compare/" className="underline">料金比較</Link>と同じ値）から表示しています。リングベルの220,000円は成婚料ではなく、利用規約第18条に定められた違約金の額です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">集計：退会後の結婚を明記は{afterCount}社、期間の記載は{periodCount}社</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>上の一覧{rows.length}社の記載を、当サイトで項目ごとに数えた結果です（1社が複数の項目にあてはまる場合があります）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>公式文書の記載</th><th className={th}>社数</th><th className={th}>該当する社</th></tr></thead>
                <tbody>
                  {summary.map((s) => (
                    <tr key={s.label} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{s.label}</td>
                      <td className={td}>{s.n}社</td>
                      <td className={td}>{s.n > 0 ? s.names : "なし"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              退会後の結婚を成婚に含むと明記している{afterCount}社は、いずれも対象を「過去にその相談所（または結婚相談所）を通じてお見合いした相手」と結婚した場合としています。相談所を通じて知り合っていない相手との結婚は、この記載の対象には含まれていません。
              また、多くの社が交際中の婚前交渉・同棲・宿泊を伴う旅行や、交際期間が通算6ヶ月を経過した場合を成婚とみなすと定めています。交際期間の一般的な長さは<Link href="/knowledge/kousai-kikan/" className="text-[#A08447] underline">結婚までの交際期間の平均</Link>で、相談所での交際から成婚までの進み方は<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>で整理しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">成婚の定義のみ確認できた{defOnly.length}社・確認できなかった{notFound.length}社</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>次の{defOnly.length}社は、公式サイトで成婚の定義は確認できましたが、退会後の結婚の扱い・成婚とみなす行為・違約金の記載は見つかりませんでした（{CHECKED}時点）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>公式サイトの記載（要約）</th><th className={th}>成婚料（税込）</th></tr></thead>
                <tbody>
                  {defOnly.map((d) => (
                    <tr key={d.slug} className="border-t border-[#E5DCCF] align-top">
                      <td className="px-4 py-3 font-medium whitespace-nowrap"><Link href={`/review/${d.slug}/`} className="text-[#A08447] underline">{d.name}</Link></td>
                      <td className={td}><a href={d.url} {...ext}>{d.def}</a></td>
                      <td className={td}>{seikonText(d.slug)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              {notFound.map((n, i) => (
                <span key={n.slug}>{i > 0 ? "・" : ""}<Link href={`/review/${n.slug}/`} className="text-[#A08447] underline">{n.name}</Link></span>
              ))}
              の{notFound.length}社は、利用規約・特定商取引法に基づく表記・料金ページ・よくある質問に、成婚の定義や退会後の結婚の扱いの記載を確認できませんでした。入会を検討する際は、無料相談の場で確認し、書面で回答を受け取ることをおすすめします。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">IBJ（日本結婚相談所連盟）の公開ページにある成婚料の発生条件</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJの公式サイトの「よくある質問」では、〈成婚料は、どのタイミングでかかりますか？〉という設問に対し、次の4つのいずれかに該当した場合に成婚料が発生すると案内しています。
            </p>
            <ol className="space-y-1.5 pl-1">
              <li>① 婚前交渉</li>
              <li>② 結婚の口約束、同居、同棲した場合（短期間や宿泊・宿泊を伴う旅行も含む）</li>
              <li>③ 交際期間が6ヶ月を経過した場合（基準日は、お見合いをした日からとします）</li>
              <li>④ 退会後、過去に結婚相談所を通じてお見合いした方と結婚した場合</li>
            </ol>
            <p>
              ただし、実際に成婚料を請求するのは各加盟相談所で、金額や条件は各社の契約によります。上の一覧でも、IBJ加盟店であっても④の記載がない社や、成婚の定義を「プロポーズ」としている社があり、表現は統一されていません。ウェルスマは成婚の定義を「IBJ共通」と説明していますが、同社のよくある質問に掲載されている定義には④にあたる記載はありませんでした。連盟の仕組みは<Link href="/knowledge/renmei/" className="text-[#A08447] underline">結婚相談所の「連盟」とは</Link>で解説しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">違約金・成婚料の請求に関係する法律</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              退会後の成婚料や、成婚を隠して退会した場合の違約金の扱いは、まず各社の契約書面の定めによります。そのうえで、消費者と事業者の契約には次の法律の規定が適用されます。個別の請求がこれらの規定にあたるかどうかは契約内容によって異なり、当サイトでは判断できません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>法律・条文</th><th className={th}>定めている内容（要約）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={td}><a href={TOKUSHO_URL} {...ext}>特定商取引法 第49条</a>（特定継続的役務提供等契約の解除等）</td>
                    <td className={td}>特定継続的役務提供契約（結婚相手紹介サービスを含む）は、契約書面の受領日から8日を経過した後も、将来に向かって解除（中途解約）できる。解除された場合、事業者は、損害賠償額の予定や違約金の定めがあっても、提供開始後は「提供済みの役務の対価」と「政令で定める額」の合計、提供開始前は「政令で定める額」に法定利率による遅延損害金を加えた額を超えて請求できない（第1項・第2項）</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={td}><a href={SHOKEI_URL} {...ext}>消費者契約法 第9条</a>（消費者が支払う損害賠償の額を予定する条項等の無効等）</td>
                    <td className={td}>契約の解除に伴う損害賠償の額の予定・違約金の条項は、同種の契約の解除に伴い事業者に生ずべき平均的な損害の額を超える部分が無効（第1項第1号）。事業者は、消費者から求められたときは、その算定根拠の概要を説明するよう努めなければならない（第2項）</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={td}><a href={SHOKEI_URL} {...ext}>消費者契約法 第10条</a>（消費者の利益を一方的に害する条項の無効）</td>
                    <td className={td}>法令の規定に比べて消費者の権利を制限し、または義務を加重する条項で、信義則（民法第1条第2項）に反して消費者の利益を一方的に害するものは無効</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={td}><a href={MINPO_URL} {...ext}>民法 第420条</a>（賠償額の予定）</td>
                    <td className={td}>当事者は債務不履行について損害賠償の額を予定でき、違約金は賠償額の予定と推定される</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              中途解約時に事業者が請求できる具体的な上限額（提供開始前3万円、開始後は2万円か契約残額の20%の低いほう）と各社の解約条件は<Link href="/knowledge/kaiyaku/" className="text-[#A08447] underline">結婚相談所の解約・返金のルール</Link>で整理しています。成婚料を含めた費用の総額は<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の料金</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：e-Gov法令検索（<a href={TOKUSHO_URL} {...ext}>特定商取引に関する法律</a>、<a href={SHOKEI_URL} {...ext}>消費者契約法</a>、<a href={MINPO_URL} {...ext}>民法</a>。いずれも{CHECKED}に現行の条文を確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">入会前・退会前に契約書面で確認する4項目</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>成婚の定義とみなし規定</strong>：プロポーズや婚約を成婚とする社のほか、交際中の宿泊・婚前交渉・同棲や、交際期間が通算6ヶ月を経過した場合を成婚とみなす社があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>退会後の結婚の扱いと期間</strong>：退会後に相談所で知り合った相手と結婚した場合に成婚料の対象となるか、対象となる期間の定めがあるかを確認します。当サイトが確認した公開文書には、期間の記載はありませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>報告義務と違約金</strong>：婚約・結婚の報告義務や、成婚を隠して退会した場合の違約金を定めている社があります。金額と発生条件を確認します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">4.</span><span><strong>成婚料の対象となる相手の範囲</strong>：自社会員との成婚のみか、連盟の他社会員を含むか、相談所外の出会いを除くかは社によって異なります。</span></li>
          </ol>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mt-4">
            各社の成婚料の金額は<Link href="/compare/" className="text-[#A08447] underline">料金比較</Link>で、確認日つきで一覧にしています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/dousei-kekkon-chigai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">同棲と結婚の違い</Link>
            <Link href="/knowledge/seikon-hadan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">成婚退会後に破談した場合の成婚料</Link>
            <Link href="/knowledge/propose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所のプロポーズの時期</Link>
            <Link href="/knowledge/souryo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">僧侶（お坊さん）との結婚</Link>
            <Link href="/knowledge/jieigyou/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自営業の結婚と婚活</Link>
            <Link href="/knowledge/koumuin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">公務員との婚活・お見合い</Link>
            <Link href="/knowledge/income-male-300/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収300万円の男性の婚活</Link>
            <Link href="/knowledge/kaiyaku/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">解約・返金のルール（24社）</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/kousai-kikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚までの交際期間の平均</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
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

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">出典</h2>
          <ul className="space-y-2 text-xs text-[#2C2C2C]/65 leading-relaxed">
            <li>・各社の成婚の定義・成婚料の発生条件・違約金・報告義務：各社公式サイト（利用規約・特定商取引法に基づく表示・料金ページ・よくある質問）。確認した文書と条番号は表に記載（{CHECKED}確認）</li>
            <li>・IBJの成婚料の発生条件：<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>（{CHECKED}確認）</li>
            <li>・特定商取引法第49条、消費者契約法第9条・第10条、民法第420条：e-Gov法令検索（{CHECKED}確認）</li>
            <li>・成婚料の金額：当サイトの料金データ（各社公式の料金ページで照合した値。確認日は各レビューページと料金比較に記載）</li>
            <li>・消費者ホットライン 188（いやや）：消費者庁</li>
          </ul>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

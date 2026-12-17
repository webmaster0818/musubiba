import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「趣味 婚活」。趣味が結婚相手の条件としてどれくらい重視されるか、趣味から相手を探す方法、結婚相談所での趣味の使い方。
// すべて 2026-12-16 に当サイトが直接取得して確認。原本は /tmp/kw1216n4-mu/shumi/。
//
// ■ 第17回出生動向基本調査（国立社会保障・人口問題研究所）CSV（https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/）
// ・図表3-3 JNFS17gaiyoFigure3-3.csv（f3-3.csv）列：調査回・性別・重視する項目・重視する程度・度数・割合・総数。
//   対象は「いずれ結婚するつもり」と回答した18～34歳の未婚者（第17回 男性1,259・女性1,388）。
//   「重視＋考慮」＝（「重視する」の度数＋「考慮する」の度数）÷総数（当サイトによる計算）。共通の趣味 第17回 男性(345+605)/1259=75.5・女性(335+637)/1388=70.0。
//   第17回の男女の値は、結果の概要PDF p.47 の図中の値（75.5・70.0）とも一致。第13回（2005年）はCSVに収録なし。
//   「重視する」の割合はCSVの割合列。順位は8項目を「重視＋考慮」の大きい順に並べた当サイトの集計。
// ・図表2-4 JNFS17gaiyoFigure2-4.csv（f2-4.csv）恋人・婚約者がいる18～34歳未婚者の知り合ったきっかけ。割合列。第17回の度数合計 男性329・女性496。
// ・図表5-3 JNFS17gaiyoFigure5-3.csv（f5-3.csv）過去5年間に結婚した初婚どうしの夫婦の知り合ったきっかけ。割合列。第17回の度数合計 570。
// ・図表4-1 JNFS17gaiyoFigure4-1.csv（f4-1.csv）「生きがいとなるような趣味やライフワークを持っている」男性66.6・女性68.5（第11回 58.4・44.9）。
// ・図表4-2 JNFS17gaiyoFigure4-2.csv（f4-2.csv）上に該当する人の「いずれ結婚するつもり」男性79.7・女性77.6。比較は図表1-1（未婚者全体 男性75.1・女性77.8）。
//
// ■ 総務省 令和3年社会生活基本調査 調査票A 生活行動 第95-4表（男女,ライフステージ,趣味・娯楽の種類別行動者率）
//   statInfId=000032223433・fileKind=0（s000032223433.xlsx）。全国・「21_35歳未満」「22_35～44歳」（独身期）の行。
//   取得列：08音楽鑑賞・05映画館以外での映画鑑賞・32ゲーム・28マンガ・04映画館・27読書・20料理菓子作り・33遊園地等。男女差は行動者率どうしの差（当サイトによる計算）。
//   独身期の定義は kaisetsua.pdf「子供、配偶者のいない者」（在学中は別区分）。離別・死別を含み得る。
//   令和8年調査は2026-10-20現在で実施済み・結果は順次公表予定（https://www.stat.go.jp/data/shakai/2026/gaiyou.html）。
//
// ■ リクルートブライダル総研「婚活実態調査2024」報告書 p.7（https://souken.zexy.net/data/konkatsu/konkatsu2024_document.pdf、rec24-07.png）
//   「趣味や習い事の場で相手を探す」2023年11.9・2022年16.7・2021年19.5 ほか。母集団は各年の婚姻者のうち各婚活を実施（利用）した人。
// ■ IBJ結婚みらい研究所 2026-09-24（https://www.ibjapan.jp/mirai-lab/survey-report/1156/、lab1156.html）ブライダルネット会員379名（男性270・女性109）2026-08-17～23。
//
// ■ IBJ Matching「趣味コン・体験コン」一覧（https://www.partyparty.jp/party_type_search/hobby/search 1～4ページ、hob1～4.html、集計は parse.py）
//   2026-12-16 5:48頃に取得した関東の全92件（12/18～1/31）。早割がある企画は「通常価格」、ない企画は表示価格を使用。
//   男性 最小4,500・中央値6,300・最大7,700、女性 最小1,700・中央値3,300・最大5,400。92件すべてで男性＞女性。
//   タグの件数：ものづくり体験22・ボードゲーム交流16・人気スポット巡り14・謎解き体験7（重複あり）・連絡先交換自由89。一覧は随時変わるため再取得では一致しない。
//
// ■ 結婚相談所の表（agencyRows の7件。行を変えたら本文・title の件数も直す）
//   「趣味を検索条件として明記」3件＝IBJ・IBJメンバーズ・オーネット。残り4件はプロフィールの項目・閲覧のみ確認。
//   ツヴァイ（zwei.com）は 403 で取得できず、掲載していない。

const CHECKED = "2026年12月16日";
const IPSS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const IPSS_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const IPSS_CSV_BASE = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/";
const SHAKAI_URL = "https://www.e-stat.go.jp/stat-search/files?layout=datalist&toukei=00200533&tstat=000001158160";
const SHAKAI_XLSX_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032223433&fileKind=0";
const SHAKAI_2026_URL = "https://www.stat.go.jp/data/shakai/2026/gaiyou.html";
const RECRUIT_URL = "https://souken.zexy.net/data/konkatsu/konkatsu2024_document.pdf";
const MIRAI_URL = "https://www.ibjapan.jp/mirai-lab/survey-report/1156/";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const IBJ_PROFILE_URL = "https://www.ibjapan.com/success/profile/";
const IBJ_HOBBY_URL = "https://www.ibjapan.com/marriage/p_42291/";
const IBJM_FAQ_URL = "https://www.loungemembers.com/faq";
const ONET_URL = "https://onet.co.jp/service/support/";
const PA_URL = "https://www.p-a.jp/";
const RINGBELL_URL = "https://ringbell-marriage.com/faq";
const PIP_URL = "https://pi-enmusubi.pipjapan.co.jp/faq";
const EN_URL = "https://en-konkatsu.com/faq/";
const PP_LIST_URL = "https://www.partyparty.jp/party_type_search/hobby/search";
const PP_TYPES_URL = "https://www.partyparty.jp/party_types";
const PP_QA_URL = "https://www.partyparty.jp/qa";
const PP_GUIDE_URL = "https://www.partyparty.jp/guideline";
const OTO_PRICE_URL = "https://www.otocon.jp/about/price";
const OTO_SELECT_URL = "https://www.otocon.jp/guide/select";
const OTO_FAQ_URL = "https://www.otocon.jp/guide/faq";
const TMS_HOBBY_URL = "https://www.exeo-japan.co.jp/keyword/hobby";
const TMS_FAQ_URL = "https://www.exeo-japan.co.jp/faq";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 図表3-3「共通の趣味」。both＝重視する＋考慮する（当サイトによる計算）、strong＝重視する
const trendRows = [
  { year: "1997年（第11回）", m: "70.4%", ms: "22.0%", f: "78.9%", fs: "30.4%" },
  { year: "2002年（第12回）", m: "75.2%", ms: "22.7%", f: "81.4%", fs: "28.2%" },
  { year: "2010年（第14回）", m: "75.4%", ms: "21.2%", f: "78.6%", fs: "24.6%" },
  { year: "2015年（第15回）", m: "73.2%", ms: "20.8%", f: "74.9%", fs: "23.9%" },
  { year: "2021年（第16回）", m: "73.2%", ms: "24.4%", f: "72.2%", fs: "23.9%" },
  { year: "2025年（第17回）", m: "75.5%", ms: "27.4%", f: "70.0%", fs: "24.1%" },
];

// 図表3-3 第17回の8項目（重視＋考慮）
const condRows = [
  { item: "人がら", m: "94.8%", f: "96.7%" },
  { item: "家事・育児の能力や姿勢", m: "88.6%", f: "95.0%" },
  { item: "仕事への理解と協力", m: "86.5%", f: "91.4%" },
  { item: "容姿", m: "84.4%", f: "82.4%" },
  { item: "共通の趣味", m: "75.5%", f: "70.0%" },
  { item: "経済力", m: "55.6%", f: "90.3%" },
  { item: "職業", m: "48.5%", f: "79.8%" },
  { item: "学歴", m: "28.2%", f: "52.4%" },
];

// 社会生活基本調査 第95-4表 独身期（在学中を除く）の行動者率（%）
const hobbyRows = [
  { item: "音楽鑑賞（CD・スマートフォンなど）", m1: 73.0, f1: 82.1, m2: 63.3, f2: 74.4 },
  { item: "映画館以外での映画鑑賞", m1: 61.0, f1: 73.0, m2: 54.0, f2: 65.1 },
  { item: "ゲーム（スマートフォン・家庭用ゲーム機など）", m1: 73.6, f1: 64.0, m2: 62.7, f2: 54.9 },
  { item: "マンガを読む", m1: 62.6, f1: 60.5, m2: 56.7, f2: 58.3 },
  { item: "映画館での映画鑑賞", m1: 46.1, f1: 59.4, m2: 27.6, f2: 38.2 },
  { item: "趣味としての読書（マンガを除く）", m1: 29.3, f1: 37.2, m2: 30.5, f2: 42.0 },
  { item: "遊園地、動植物園、水族館などの見物", m1: 19.2, f1: 33.8, m2: 9.9, f2: 23.8 },
  { item: "趣味としての料理・菓子作り", m1: 13.6, f1: 38.3, m2: 9.1, f2: 36.4 },
];
const pct = (n: number) => `${n.toFixed(1)}%`;

const methodRows = [
  {
    name: "サークル・習いごと・地域の活動",
    stat: "恋人・婚約者がいる未婚者の男性5.2%・女性5.2%、直近5年に結婚した夫婦の4.6%（サークル・クラブ・習いごとで）",
    good: "会う回数を重ねながら人柄を知ることができる",
    care: "参加者の目的は趣味であり、独身かどうか、結婚の意思があるかは自分で確かめる必要がある",
  },
  {
    name: "趣味コン・体験型の婚活パーティー",
    stat: "出生動向基本調査に独立した項目はない。婚活実態調査2024では、「婚活パーティ・イベントに参加」した人のうち、その活動を通じて結婚した人は16.1%",
    good: "共通の体験があり、会話のきっかけを作りやすい",
    care: "企画ごとに年齢・参加費が異なる。結婚の時期の希望までそろうとは限らない",
  },
  {
    name: "マッチングアプリ・婚活サイト",
    stat: "ネットで知り合った割合は、恋人・婚約者がいる未婚者の男性19.8%・女性23.0%、直近5年に結婚した夫婦の20.2%",
    good: "プロフィールやメッセージで趣味を事前に確かめられる",
    care: "独身証明書の提出が必須かどうかは、サービスごとに異なる",
  },
  {
    name: "結婚相談所",
    stat: "恋人・婚約者がいる未婚者の男性1.8%・女性1.4%、直近5年に結婚した夫婦の7.7%（オンラインを含む）",
    good: "結婚の意思を前提に、趣味と結婚後の希望をあわせて確認できる",
    care: "趣味を検索条件にできるかは相談所により異なる。入会金・月会費などの費用がかかる",
  },
];

const eventRows = [
  {
    name: "IBJ Matching（旧PARTY☆PARTY）",
    plan: "「趣味コン・体験コン」の分類がある。ものづくり、ボードゲーム、ゴルフ、ハイキングなど",
    fee: "関東の92件の中央値は男性6,300円・女性3,300円（当サイトの集計）",
    cond: "18歳以上の独身で、企画ごとの参加資格を満たす方。受付時などに顔写真付き公的身分証明書の原本を提示",
    cancel: "参加費分（無料の申し込みは一律1,000円）",
    url: PP_LIST_URL,
    doc: "趣味コン一覧",
    url2: PP_QA_URL,
    doc2: "よくあるご質問",
  },
  {
    name: "オトコン（タメニー株式会社）",
    plan: "「体験・イベント型パーティー」としてグルメ・スポーツ・季節のイベントなどを案内",
    fee: "関東・名古屋は男性3,500円〜5,500円、女性500円〜1,500円が中心（趣味型に限らない全体の目安）",
    cond: "受付時に本人確認書類を提示。独身の条件は、確認したページに記載を確認できず",
    cancel: "開催3日前から参加費の定価",
    url: OTO_SELECT_URL,
    doc: "パーティーの選び方",
    url2: OTO_FAQ_URL,
    doc2: "よくある質問",
  },
  {
    name: "TMSイベントポータル",
    plan: "「趣味と価値観が同じ」の特集ページがある。年代や休日で募集する企画も含まれる",
    fee: "企画ごとに表示",
    cond: "当日に身分証明書で氏名と年齢を確認。独身の条件は、確認したQ&Aに記載を確認できず",
    cancel: "開催日の3日前から参加費の全額（2,000円以下の場合は一律2,000円）",
    url: TMS_HOBBY_URL,
    doc: "特集ページ",
    url2: TMS_FAQ_URL,
    doc2: "Q&A",
  },
];

const agencyRows = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    search: "可能",
    detail: "「年齢や趣味、価値観など様々な検索条件でお相手を探せる」と案内。趣味やライフスタイルをキーワードとしてプロフィールに登録し、そのキーワードで検索できる",
    profile: "趣味、趣味などへのお金の使い方、自己PR、担当カウンセラーからのPR",
    doc: "婚活の流れ",
    url: IBJ_FLOW_URL,
  },
  {
    name: "IBJメンバーズ",
    search: "可能",
    detail: "会員サイトで「年齢・居住地・仕事・趣味・結婚観などの条件」から検索できる。カウンセラーによる紹介もある",
    profile: "確認したページに一覧なし",
    doc: "よくある質問",
    url: IBJM_FAQ_URL,
  },
  {
    name: "オーネット",
    search: "可能",
    detail: "オーネット会員検索で「年齢や年収、趣味などで絞り込み検索も可能」。申し込みは毎月5人まで",
    profile: "毎月届く紹介書（データマッチング）でも、趣味や価値観を確認できる",
    doc: "出会い・マッチング",
    url: ONET_URL,
  },
  {
    name: "パートナーエージェント",
    search: "記載を確認できず",
    detail: "検索条件の例は年齢・年収・婚姻歴・喫煙の習慣など",
    profile: "写真付きプロフィールで、雰囲気や仕事内容、飲酒習慣、趣味、結婚観などを確認できる",
    doc: "公式サイト",
    url: PA_URL,
  },
  {
    name: "リングベル",
    search: "記載を確認できず",
    detail: "確認したのはプロフィールの項目のみ",
    profile: "趣味、趣味などへのお金の使い方、自己PR、担当カウンセラーからのPR",
    doc: "よくある質問",
    url: RINGBELL_URL,
  },
  {
    name: "P!っと縁結び",
    search: "記載を確認できず",
    detail: "確認したのはプロフィールの項目のみ",
    profile: "写真・職業・最終学歴などとともに趣味を開示",
    doc: "よくあるご質問",
    url: PIP_URL,
  },
  {
    name: "エン婚活エージェント",
    search: "記載を確認できず",
    detail: "確認したのは自己紹介の書き方のみ",
    profile: "自己紹介に「趣味のこだわり、休日の過ごし方」などを盛り込むよう案内",
    doc: "よくあるご質問 Q33",
    url: EN_URL,
  },
];

const TITLE = "婚活で趣味はどれくらい重視される？男性75.5%・女性70.0%が重視・考慮、趣味から相手を探す4つの方法";
const DESCRIPTION =
  "婚活で「共通の趣味」を重視・考慮する未婚者は男性75.5%・女性70.0%です（第17回出生動向基本調査）。趣味から相手を探す4つの方法、趣味コンの参加費、結婚相談所7件で趣味を検索に使えるかを、公的統計と各社公式で比較しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/shumi/" },
};

const faqs = [
  {
    q: "婚活では、趣味が合うことはどれくらい重視されますか？",
    a: "第17回出生動向基本調査（2025年）では、結婚の意思がある18～34歳の未婚者のうち、結婚相手の条件として「共通の趣味」を重視する人は男性27.4%・女性24.1%、考慮する人を合わせると男性75.5%・女性70.0%でした（合計は当サイトによる計算）。8項目の中では男性で5番目、女性で7番目です。人がらや、家事・育児の能力や姿勢のほうが高い割合でした。",
  },
  {
    q: "趣味が違う相手とは、結婚は難しいですか？",
    a: "趣味の一致と結婚後の関係を示す公的統計は、当サイトでは確認できませんでした。IBJ結婚みらい研究所が2026年8月にブライダルネット会員379名に行った調査では、自分と全く違う趣味を持つ相手でも魅力的だと思うかという質問に、67.8%が「相手の趣味によってはそう思う」、29.8%が「どのような趣味でもそう思う」と回答しています。同じ趣味であることに加えて、趣味に使うお金と時間の考え方を確かめることをおすすめしています。",
  },
  {
    q: "趣味コンの参加費はいくらですか？",
    a: "当サイトが2026年12月16日にIBJ Matchingの「趣味コン・体験コン」（関東、12月18日〜1月31日の92件）を集計したところ、早割を除く参加費の中央値は男性6,300円・女性3,300円でした。範囲は男性4,500円〜7,700円、女性1,700円〜5,400円です。企画や地域によって異なるため、申し込みの前に公式サイトでご確認ください。",
  },
  {
    q: "結婚相談所では、趣味で相手を検索できますか？",
    a: "相談所によって異なります。当サイトが確認した7件のうち、趣味を検索条件として公式サイトに明記しているのは、IBJ・IBJメンバーズ・オーネットの3件でした。ほかの4件も、プロフィールの趣味欄や自己紹介に趣味を載せることを案内しています。入会前の面談で、趣味を条件に検索できるかと、担当者に趣味の希望を伝えて紹介を受けられるかをご確認ください。",
  },
  {
    q: "お金のかかる趣味は、プロフィールに書かないほうがよいですか？",
    a: "IBJは、趣味を隠すか書くかで迷ったら書くことを勧めています。一方、IBJ結婚みらい研究所の調査では、結婚相手の趣味で許容しにくい要素として「金銭的負担が大きい」を選んだ人が77.0%でした。当サイトでは、趣味の名称に加えて、頻度や予算の目安、結婚後に調整できる範囲を説明できるようにしておくことをおすすめしています。",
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
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shumi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "趣味と婚活", item: "https://mu-su-bi-ba.com/knowledge/shumi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeShumi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "趣味と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活で趣味はどれくらい重視される？趣味から相手を探す4つの方法と結婚相談所7件の検索機能
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（統計は国立社会保障・人口問題研究所と総務省の公表データ、民間の調査と各社のサービス内容は公式サイトで同日に確認。合計・順位・中央値・件数は当サイトの集計）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />共通の趣味は7割以上が重視・考慮しますが、人がらや家事・育児の姿勢より優先度は下がります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>重視される度合い</strong>：結婚の意思がある18～34歳の未婚者のうち、「共通の趣味」を重視・考慮する人は<strong>男性75.5%・女性70.0%</strong>です。「重視する」に限ると男性27.4%・女性24.1%です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>探す方法</strong>：サークル・習いごと、趣味コン、マッチングアプリ、結婚相談所の4つがあります。直近5年に結婚した夫婦で、サークル・クラブ・習いごとで知り合った割合は<strong>4.6%</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>趣味コンの参加費</strong>：IBJ Matchingの関東92件の中央値は<strong>男性6,300円・女性3,300円</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>結婚相談所</strong>：確認した7件のうち、趣味を検索条件として明記しているのは<strong>IBJ・IBJメンバーズ・オーネットの3件</strong>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>「共通の趣味」を重視・考慮する未婚者の割合</h2>
          <div className={bodyCls}>
            <p>
              国立社会保障・人口問題研究所の「第17回出生動向基本調査」（2025年）では、「いずれ結婚するつもり」と回答した18～34歳の未婚者（男性1,259人・女性1,388人）に、結婚相手の条件として8項目をどの程度重視するかをたずねています。「重視する」と「考慮する」を合わせた割合は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>結婚相手の条件</th>
                    <th className={th}>男性（重視＋考慮）</th>
                    <th className={th}>女性（重視＋考慮）</th>
                  </tr>
                </thead>
                <tbody>
                  {condRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.item === "共通の趣味" ? <strong>{r.item}</strong> : r.item}</td>
                      <td className={td}>{r.m}</td>
                      <td className={td}>{r.f}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「共通の趣味」は、8項目のうち男性で5番目、女性で7番目です。男性では経済力・職業・学歴を上回り、女性では経済力・容姿・職業を下回ります。過去の調査からの推移は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>調査年</th>
                    <th className={th}>男性（重視＋考慮）</th>
                    <th className={th}>うち重視する</th>
                    <th className={th}>女性（重視＋考慮）</th>
                    <th className={th}>うち重視する</th>
                  </tr>
                </thead>
                <tbody>
                  {trendRows.map((r) => (
                    <tr key={r.year} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.year}</td>
                      <td className={td}>{r.m}</td>
                      <td className={td}>{r.ms}</td>
                      <td className={td}>{r.f}</td>
                      <td className={td}>{r.fs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              女性は2002年の81.4%から2025年の70.0%へ低下し、男性は7割台で推移しています。2015年までは女性のほうが高く、2021年以降は男性のほうが高くなっています。「重視する」と答えた男性は2015年の20.8%から27.4%に増えました。
            </p>
            <p>
              同じ調査で「生きがいとなるような趣味やライフワークを持っている」と答えた18～34歳の未婚者は、男性66.6%・女性68.5%でした。このうち「いずれ結婚するつもり」の人は男性79.7%・女性77.6%で、未婚者全体（男性75.1%・女性77.8%）と比べて、男性は高く、女性は同程度です。趣味を持つ人の結婚の意思が低いという傾向は、この調査ではみられません。
            </p>
            <p className={src}>
              出典：国立社会保障・人口問題研究所「<a href={IPSS_URL} {...ext}>第17回出生動向基本調査（結婚と出産に関する全国調査）</a>」<a href={IPSS_PDF_URL} {...ext}>結果の概要</a> 図表1-1・<a href={`${IPSS_CSV_BASE}JNFS17gaiyoFigure3-3.csv`} {...ext}>3-3</a>・<a href={`${IPSS_CSV_BASE}JNFS17gaiyoFigure4-1.csv`} {...ext}>4-1</a>・<a href={`${IPSS_CSV_BASE}JNFS17gaiyoFigure4-2.csv`} {...ext}>4-2</a>（{CHECKED}確認）。「重視＋考慮」は公表されている度数と総数から当サイトが計算した値です。2005年（第13回）は公表データに収録されていません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>同じ趣味でなくてもよいと考える人と、許容しにくい趣味の要素</h2>
          <div className={bodyCls}>
            <p>
              IBJ結婚みらい研究所が2026年8月に婚活サービス「ブライダルネット」の会員379名（男性270人・女性109人）に行った調査では、「自分と全く違う趣味を持つ相手でも、魅力的だと思いますか？」という質問に、「相手の趣味によってはそう思う」が67.8%、「どのような趣味でもそう思う」が29.8%、「そう思わない」が2.4%でした。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>共通だと嬉しい趣味</strong>：旅行56.5%、料理47.2%、グルメ38.3%が上位です。映画鑑賞は23.7%、スポーツ観戦は20.3%、アニメ・マンガは18.2%、ゲームは11.3%でした。</li>
              <li><strong>許容しにくい要素</strong>：「ギャンブル性がある」が79.9%（男性74.8%・女性92.7%）、「金銭的負担が大きい」が77.0%でした。</li>
              <li><strong>結婚後に趣味に使ってよい1か月の上限</strong>：「1万円〜3万円未満」が48.5%で最も多く、3万円未満までの合計は81.2%でした。</li>
            </ul>
            <p>
              回答者は1つの婚活サービスの会員で、男性が約7割を占めます。婚活をしている人全体の割合とは異なる可能性がありますが、趣味の種類だけでなく、使う金額が判断に関わることがうかがえます。
            </p>
            <p className={src}>
              出典：<a href={MIRAI_URL} {...ext}>IBJ結婚みらい研究所「97.6%が“自分と違う趣味”を持つ相手に好印象！大切なのは「歩み寄るスタンス」」</a>（2026年9月24日公開・{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>独身の方が実際に行っている趣味と、男女の違い</h2>
          <div className={bodyCls}>
            <p>
              趣味から相手を探す場合、同じ趣味を持つ異性がどれくらいいるかが目安になります。総務省「令和3年社会生活基本調査」から、配偶者も子どももいない方（在学中の方を除く）が過去1年間に行った趣味・娯楽の割合を、男女で割合の高い種類を中心に抜き出しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>趣味・娯楽の種類</th>
                    <th className={th}>35歳未満・男性</th>
                    <th className={th}>35歳未満・女性</th>
                    <th className={th}>35～44歳・男性</th>
                    <th className={th}>35～44歳・女性</th>
                  </tr>
                </thead>
                <tbody>
                  {hobbyRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.item}</td>
                      <td className={td}>{pct(r.m1)}</td>
                      <td className={td}>{pct(r.f1)}</td>
                      <td className={td}>{pct(r.m2)}</td>
                      <td className={td}>{pct(r.f2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              音楽・映画・ゲーム・マンガは、表のどの年代・性別でも5割を超えており（映画は映画館以外での鑑賞）、共通の話題にしやすい種類です。料理・菓子作りは35歳未満で男性13.6%・女性38.3%と24.7ポイントの差があります。
            </p>
            <p>
              調査の対象期間は2020年10月20日～2021年10月19日で、新型コロナウイルス感染症の影響を受けた時期です。旅行とスポーツは別の区分で集計されているため、この表には含めていません。令和8年調査は2026年10月20日現在で実施されており、結果は集計が終わったものから順次公表される予定です。
            </p>
            <p className={src}>
              出典：総務省「<a href={SHAKAI_URL} {...ext}>令和3年社会生活基本調査</a>」調査票A 生活行動 <a href={SHAKAI_XLSX_URL} {...ext}>第95-4表（男女，ライフステージ，趣味・娯楽の種類別行動者率）</a>の全国・独身期、総務省統計局「<a href={SHAKAI_2026_URL} {...ext}>令和8年社会生活基本調査の概要</a>」（{CHECKED}確認）。ポイント差は当サイトによる計算です。離別・死別の方を含む場合があります。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>趣味を通じて相手を探す4つの方法</h2>
          <div className={bodyCls}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>方法</th>
                    <th className={th}>知り合ったきっかけなどの統計</th>
                    <th className={th}>趣味を使ううえでの利点</th>
                    <th className={th}>確認しておきたい点</th>
                  </tr>
                </thead>
                <tbody>
                  {methodRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><strong>{r.name}</strong></td>
                      <td className={cell}>{r.stat}</td>
                      <td className={cell}>{r.good}</td>
                      <td className={cell}>{r.care}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              サークル・クラブ・習いごとで知り合った夫婦の割合は、1982年の5.8%から2025年の4.6%まで、4～5%台で推移しています。一方、ネットで知り合った夫婦は2021年の11.0%から2025年の20.2%に増えました。
            </p>
            <p>
              リクルートブライダル総研の「婚活実態調査2024」では、2023年に結婚した方のうち「趣味や習い事の場で相手を探す」活動をした人で、その活動を通じて結婚した割合は11.9%でした（2022年は16.7%、2021年は19.5%）。同じ年の婚活サイト・アプリは45.2%、結婚相談所は29.8%です。結婚した方だけを母集団とした割合であり、婚活をした人全体の成功率ではありません。
            </p>
            <p>
              IBJも、オフ会やイベントなど、趣味の場の目的はあくまで趣味の共有であり、恋愛を持ち込みすぎるとほかの参加者の居心地が悪くなることもあると案内しています。当サイトでは、趣味の場は続けながら、結婚の時期を意識する方は、結婚の意思を確かめやすい方法を併用することをおすすめしています。
            </p>
            <p>
              特定の趣味に対象を絞ったサービスもあります。アニメ・マンガ・ゲームが好きな方に限定した<Link href="/review/otakon/" className={linkCls}>ヲタ婚</Link>、スポーツをきっかけに出会う<Link href="/review/ensports/" className={linkCls}>エンスポーツ</Link>は、それぞれのページで料金と入会条件をご説明しています。
            </p>
            <p className={src}>
              出典：<a href={IPSS_URL} {...ext}>第17回出生動向基本調査</a> 図表<a href={`${IPSS_CSV_BASE}JNFS17gaiyoFigure2-4.csv`} {...ext}>2-4</a>（恋人または婚約者がいる18～34歳の未婚者）・<a href={`${IPSS_CSV_BASE}JNFS17gaiyoFigure5-3.csv`} {...ext}>5-3</a>（過去5年間に結婚した初婚どうしの夫婦）、<a href={RECRUIT_URL} {...ext}>婚活実態調査2024（リクルートブライダル総研調べ）</a>7ページ、<a href={IBJ_HOBBY_URL} {...ext}>IBJ「オタクの婚活はどう進める？趣味を理解してくれる相手と出会う方法」</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>趣味コン・体験型パーティーの参加費と条件</h2>
          <div className={bodyCls}>
            <p>婚活パーティーの運営会社3件の公式サイトで、趣味に関する企画・参加費・参加条件・キャンセル料を確認しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>サービス</th>
                    <th className={th}>趣味に関する企画</th>
                    <th className={th}>参加費</th>
                    <th className={th}>参加条件・本人確認</th>
                    <th className={th}>キャンセル料</th>
                    <th className={th}>確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {eventRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.name}</td>
                      <td className={cell}>{r.plan}</td>
                      <td className={cell}>{r.fee}</td>
                      <td className={cell}>{r.cond}</td>
                      <td className={cell}>{r.cancel}</td>
                      <td className={cell}><a href={r.url} {...ext}>{r.doc}</a>、<a href={r.url2} {...ext}>{r.doc2}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJ Matchingの「趣味コン・体験コン」は、{CHECKED}の時点で関東に92件（2026年12月18日～2027年1月31日）掲載されていました。早割を除く参加費は、男性が4,500円～7,700円、女性が1,700円～5,400円で、92件すべてで男性のほうが高く設定されています。表示されていた特徴では「ものづくり体験」が22件、「ボードゲーム交流」が16件、「人気スポット巡り」が14件、「謎解き体験」が7件でした（重複あり）。
            </p>
            <p>
              92件には、飲み歩きや占いなど、特定の趣味を前提としない企画も含まれます。「趣味コン」の分類だけで判断せず、企画の内容、年齢の条件、連絡先の交換方法を確認したうえでお申し込みください。
            </p>
            <p className={src}>
              出典：<a href={PP_LIST_URL} {...ext}>IBJ Matching「関東の趣味コン」</a>（参加費は当サイトが全92件を集計）、<a href={PP_TYPES_URL} {...ext}>同「パーティータイプ紹介」</a>、<a href={PP_GUIDE_URL} {...ext}>同「ガイドライン」</a>、<a href={OTO_PRICE_URL} {...ext}>オトコンの料金ページ</a>、および表内の各ページ（{CHECKED}確認）。掲載内容は随時変わります。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所で趣味を条件に検索できるか（7件の比較）</h2>
          <div className={bodyCls}>
            <p>連盟・結婚相談所の公式サイトで、趣味を検索条件に使えるかと、プロフィールでの扱いを確認しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>連盟・相談所</th>
                    <th className={th}>趣味での検索</th>
                    <th className={th}>検索に関する公式の案内</th>
                    <th className={th}>プロフィールなどでの趣味の扱い</th>
                    <th className={th}>確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {agencyRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.name}</td>
                      <td className={cell}>{r.search}</td>
                      <td className={cell}>{r.detail}</td>
                      <td className={cell}>{r.profile}</td>
                      <td className={cell}><a href={r.url} {...ext}>{r.doc}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「記載を確認できず」は、確認したページに説明がなかったことを示し、検索できないという意味ではありません。IBJのプロフィールには「趣味などへのお金の使い方」の項目があり、「今よりも控えたい」「今まで通りにしたい」「お相手と相談したい」のどれを選んでいるかを確認できます。上の調査で許容しにくい要素とされた金銭的負担について、お見合いの前に考え方を確かめられる項目です。プロフィール全体の項目は<Link href="/knowledge/ibj-profile/" className={linkCls}>IBJのプロフィールのページ</Link>でご説明しています。
            </p>
            <p className={src}>
              出典：表内の各公式ページ、<a href={IBJ_PROFILE_URL} {...ext}>IBJ「プロフィール・写真撮影のコツ」</a>、<a href={IBJ_HOBBY_URL} {...ext}>IBJ「オタクの婚活はどう進める？趣味を理解してくれる相手と出会う方法」</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所で趣味を活かすための確認点</h2>
          <div className={bodyCls}>
            <p>上の統計と公式の案内をもとに、当サイトが整理した確認点は次のとおりです。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>入会前の面談で検索条件を確認する</strong>：趣味で検索できるか、担当者に趣味の希望を伝えて紹介を受けられるかをたずねます。</li>
              <li><strong>趣味は「必須」ではなく「希望」として伝える</strong>：「重視する」と答えた人は男女とも3割未満です。同じ趣味に限定せず、趣味に理解がある方まで広げると候補が増えます。</li>
              <li><strong>楽しみ方まで書く</strong>：IBJは、ジャンル名を並べるだけでなく、出かける頻度や、一人で楽しむか仲間と楽しむかなどを書くと、相性を想像しやすくなると案内しています。</li>
              <li><strong>相手と一緒に楽しめる場面を添える</strong>：共通だと嬉しい趣味は、旅行・料理・グルメなど二人で過ごせるものが上位でした。</li>
              <li><strong>お金と時間は交際中に話し合う</strong>：IBJは、毎月の上限や遠征の回数など、続けたいことと暮らしに合わせて変えられることを、金額や回数で話すことを勧めています。</li>
            </ul>
            <p>
              お見合いでの趣味の話し方は<Link href="/knowledge/omiai-shitsumon/" className={linkCls}>お見合いで聞くこと・控える話題</Link>、趣味以外に話しておきたい項目は<Link href="/knowledge/kari-kousai-kakunin/" className={linkCls}>仮交際で確認すること</Link>でご説明しています。
            </p>
            <p className={src}>
              出典：<a href={IBJ_HOBBY_URL} {...ext}>IBJ「オタクの婚活はどう進める？趣味を理解してくれる相手と出会う方法」</a>〈プロフィールに書くときのポイント〉〈趣味にかけるお金と時間をすり合わせる〉、<a href={MIRAI_URL} {...ext}>IBJ結婚みらい研究所の調査</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>趣味が一致する夫婦と一致しない夫婦の、成婚率や結婚後の関係を比べた公的統計</li>
              <li>趣味コンの参加者のうち、交際・結婚に進んだ割合</li>
              <li>パートナーエージェント・リングベル・P!っと縁結び・エン婚活エージェントで、趣味を検索条件に指定できるか</li>
              <li>ツヴァイの趣味に関する検索機能（公式サイトを取得できなかったため、比較表に含めていません）</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/community/" className={pill}>婚活コミュニティの種類と独身確認</Link>
            <Link href="/knowledge/ibj-profile/" className={pill}>IBJのプロフィール</Link>
            <Link href="/knowledge/kekkonsoudanjo-toha/" className={pill}>結婚相談所とは</Link>
            <Link href="/knowledge/omiai-shitsumon/" className={pill}>お見合いで聞くこと・控える話題</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className={pill}>仮交際で確認すること</Link>
            <Link href="/knowledge/shinken-kousai/" className={pill}>真剣交際とは</Link>
            <Link href="/knowledge/miai-renai/" className={pill}>お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/review/ibj-matching/" className={pill}>IBJ Matchingの口コミ・参加費</Link>
            <Link href="/review/otakon/" className={pill}>ヲタ婚</Link>
            <Link href="/review/ensports/" className={pill}>エンスポーツ</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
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

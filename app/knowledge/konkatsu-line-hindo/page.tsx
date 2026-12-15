import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 婚活（結婚相談所の仮交際・交際中）の LINE 等の連絡頻度・方法・時間帯と、連絡が来ないときの扱いについて、
// 連盟・結婚相談所の公式ページ（ルール＆マナー・手引き・FAQ・規約・公式コラム）と公表調査を 2026-12-15 に当サイトが直接取得して確認したもの。
// e-Stat の表は使っていない（statInfId なし）。取得した原本は /tmp/kw1215e-mu/konkatsu-line-hindo/。
//
// ■ 比較表（rows の12件。行を変えたら本文・title の件数も直す）
// ・IBJ ルール＆マナー https://www.ibjapan.com/success/manners 〈連絡先交換とファーストコール〉
//   コラム https://www.ibjapan.com/marriage/p_3939/ （投稿 2018-10-26・dateModified 2025-04-30）
//   プロポーズのPOINT https://www.ibjapan.com/success/propose/ 〈成婚した先輩が交際を見極めていたポイント〉
// ・NNR 手引き 女性用 https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf ／男性用 guidance_male.pdf 〈交際を続けるためには最初が肝心〉〈真剣交際〉
// ・日本仲人協会 https://omiaink.com/member/flow/ 、https://omiaink.com/member/faq/
// ・エン婚活エージェント FAQ https://en-konkatsu.com/faq/ Q9・Q41・Q47、コラム https://en-konkatsu.com/column/976/ （2026-07-06）
// ・ムスベル FAQ https://www.musbell.co.jp/faq/ 、コラム（2024-05-31）MUSBELL_COLUMN_URL
// ・リングベル FAQ https://ringbell-marriage.com/faq 、コラム https://ringbell-marriage.com/column/konkatsu_column/51 （2026-02-05）
// ・P!っと縁結び FAQ https://pi-enmusubi.pipjapan.co.jp/faq 、コラム https://pi-enmusubi.pipjapan.co.jp/column/909 （2025-01-08）
// ・ベルロード縁結びサポート https://online.bell-road.com/sitsu/ 、「仮交際と真剣交際について」BELL_KARI_URL
// ・naco-do コラム https://naco-do.com/blog/marriage_agency/trial-dating-line/ （公開 2025-09-21・最終更新 2026-02-17）
// ・東京フォリパートナー コラム https://folli.jp/konkatsu-dictionary/22776/ （2026-05-29）、FAQ https://folli.jp/faq/
// ・オーネット FAQ https://onet.co.jp/service/qa/ 、コラム（遠距離恋愛）https://onet.co.jp/marriage_column/3174/
// ・パートナーエージェント コラム https://www.p-a.jp/word/2023/01-06/ 、https://www.p-a.jp/word/2019/01-19/
// ・ツヴァイ（zwei.com）は 2026-12-15 に 403 で取得できず、掲載していない。
// ・件数の内訳（当サイトが数えた値）：回数の目安を示す5件＝エン・リングベル・naco-do・フォリ・パートナーエージェント／
//   回数を示さず相手に合わせる・確認する3件＝IBJ・ムスベル・P!っと／目安を確認できず4件＝NNR・日本仲人協会・ベルロード・オーネット。
//
// ■ タメニー（パートナーエージェント）の自社調査。数値はリリース内のグラフ画像から読み取り
// ・2023年 https://prtimes.jp/main/html/rd/p/000000709.000006313.html 活動中の会員310人、集計 2023-06-22〜26、インターネット調査
//   理想的な連絡頻度：毎日（時間があれば何回でも）18.7・毎日（1回程度）26.8・2〜4日に1回30.6・週1回7.1・用件があれば13.2・その他3.5
//   「毎日」＝18.7＋26.8＝45.5（当サイトによる計算）。男女×年代も同じく「毎日」の2区分を合計（ageRows）。
//   主な連絡手段：LINE56.8・メール32.6・サービスのイントラネット上6.8・電話1.3・その他2.6。LINE は20代63.6・30代65.2・40代54.4・50代以上42.6
//   希望頻度を教えてくれた方がうまく進む（うまく進む＋どちらかと言えば）：30代男性 54.4+33.3=87.7、20代女性 50.0+41.7=91.7、50代以上女性 21.4+35.7=57.1（全区分で最小）
// ・2022年 https://prtimes.jp/main/html/rd/p/000000637.000006313.html 活動中の会員345人、集計 2022-06-24〜07-03
//   時間があれば何回でも9.0・毎日（数回以上）13.3・毎日（1回程度）32.8・2〜4日に1回28.4・週1回5.8・用件があれば9.0・その他1.7。前3区分の合計55.1（当サイトによる計算）
//
// ■ 総務省情報通信政策研究所「令和7年度 情報通信メディアの利用時間と情報行動に関する調査報告書」（2026年6月公表）
//   https://www.soumu.go.jp/main_content/001079141.pdf 表5-1-1（p.80）「LINE」の行。13〜79歳1,800人、訪問留置調査、2025-12-01〜07

const CHECKED = "2026年12月15日";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const IBJ_COLUMN_URL = "https://www.ibjapan.com/marriage/p_3939/";
const IBJ_PROPOSE_URL = "https://www.ibjapan.com/success/propose/";
const NNR_FEMALE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";
const NNR_MALE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";
const NAKOUDO_FLOW_URL = "https://omiaink.com/member/flow/";
const EN_FAQ_URL = "https://en-konkatsu.com/faq/";
const EN_COLUMN_URL = "https://en-konkatsu.com/column/976/";
const MUSBELL_FAQ_URL = "https://www.musbell.co.jp/faq/";
const MUSBELL_COLUMN_URL =
  "https://www.musbell.co.jp/blog/%E7%94%B7%E6%80%A7%E3%81%A8%E9%9F%B3%E4%BF%A1%E4%B8%8D%E9%80%9A%E3%81%AB%E3%81%AA%E3%82%89%E3%81%AA%E3%81%84%E6%99%AE%E6%AE%B5%E3%83%A1%E3%83%BC%E3%83%AB/";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const RINGBELL_COLUMN_URL = "https://ringbell-marriage.com/column/konkatsu_column/51";
const PIP_FAQ_URL = "https://pi-enmusubi.pipjapan.co.jp/faq";
const PIP_COLUMN_URL = "https://pi-enmusubi.pipjapan.co.jp/column/909";
const BELL_SITSU_URL = "https://online.bell-road.com/sitsu/";
const BELL_KARI_URL =
  "https://online.bell-road.com/%e4%bb%ae%e4%ba%a4%e9%9a%9b%e3%81%a8%e7%9c%9f%e5%89%a3%e4%ba%a4%e9%9a%9b%e3%81%ab%e3%81%a4%e3%81%84%e3%81%a6/";
const NACODO_COLUMN_URL = "https://naco-do.com/blog/marriage_agency/trial-dating-line/";
const FOLLI_COLUMN_URL = "https://folli.jp/konkatsu-dictionary/22776/";
const FOLLI_FAQ_URL = "https://folli.jp/faq/";
const ONET_QA_URL = "https://onet.co.jp/service/qa/";
const ONET_COLUMN_URL = "https://onet.co.jp/marriage_column/3174/";
const PA_2023_URL = "https://www.p-a.jp/word/2023/01-06/";
const PA_2019_URL = "https://www.p-a.jp/word/2019/01-19/";
const TAMENY_2023_URL = "https://prtimes.jp/main/html/rd/p/000000709.000006313.html";
const TAMENY_2022_URL = "https://prtimes.jp/main/html/rd/p/000000637.000006313.html";
const SOUMU_URL = "https://www.soumu.go.jp/main_content/001079141.pdf";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type Row = {
  name: string;
  /** 連絡先交換・最初の連絡 */
  first: string;
  /** 連絡頻度・返信の目安 */
  freq: string;
  /** 連絡が来ないときの案内 */
  silent: string;
  docs: { label: string; url: string }[];
};

const NONE = "記載を確認できなかった";

const rows: Row[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    first: "仮交際の成立後、婚活カウンセラーを通じて交換。当日に男性から、原則電話で連絡",
    freq: "回数の定めはなく、相手の生活リズムや仕事によって異なり一概には言えないと説明",
    silent: "催促せず2～3日程度は様子を見る。3日以上連絡がない場合は、相手を気遣う内容で自分から連絡するか、仲人・カウンセラーに相談",
    docs: [{ label: "ルール＆マナー", url: IBJ_MANNERS_URL }, { label: "コラム", url: IBJ_COLUMN_URL }],
  },
  {
    name: "NNR（日本仲人連盟）",
    first: "相談室を通じて交換。最初の連絡は男性から、LINE・メールではなく電話で。交際になった翌日以降の21時前後が目安",
    freq: `連絡の回数は${NONE}（会う間隔は、近距離なら週1～2回程度が目安）`,
    silent: "ほとんど連絡を取っていない場合は、交際延長も選択肢としつつ、気持ちがないまま続けず交際の中止も視野に入れるよう案内",
    docs: [{ label: "手引き（女性用）", url: NNR_FEMALE_URL }, { label: "同（男性用）", url: NNR_MALE_URL }],
  },
  {
    name: "日本仲人協会",
    first: "双方が交際を希望した場合、婚活アドバイザーがお互いの連絡先を伝える",
    freq: NONE,
    silent: NONE,
    docs: [{ label: "成婚までの流れ", url: NAKOUDO_FLOW_URL }],
  },
  {
    name: "エン婚活エージェント",
    first: "お見合い時の交換は控える。交際成立後、マイページに氏名と電話番号が表示される",
    freq: "1日1往復～数往復、もしくは2～3日に1回。交際初期は少なくとも1日1回のやり取りを推奨",
    silent: "数日～1週間空くような極端な頻度は、相手に負担や不安を与えやすいと説明",
    docs: [{ label: "よくあるご質問", url: EN_FAQ_URL }, { label: "コラム", url: EN_COLUMN_URL }],
  },
  {
    name: "ムスベル",
    first: "お見合い翌日13時までの報告後、双方の専任仲人が相手の連絡先を伝える",
    freq: "回数の目安は示さず、相手が返信するペースに合わせるよう案内",
    silent: "1日1回程度のやり取りをしていた場合、2～3日は返信を待つ。その後、返信がないことには触れず、気遣いのメッセージを一度だけ送る",
    docs: [{ label: "よくあるご質問", url: MUSBELL_FAQ_URL }, { label: "コラム", url: MUSBELL_COLUMN_URL }],
  },
  {
    name: "リングベル",
    first: `交換の手順は${NONE}`,
    freq: "1日1回は挨拶程度のLINEを交わすのが基本",
    silent: "返信を急かす「追いLINE」は避ける。交際中のお相手の気持ちの確認は、担当エージェントがサポート",
    docs: [{ label: "よくある質問", url: RINGBELL_FAQ_URL }, { label: "コラム", url: RINGBELL_COLUMN_URL }],
  },
  {
    name: "P!っと縁結び",
    first: "お見合い後、双方が交際を希望した場合のみ、お互いの電話番号を交換できる",
    freq: "回数の目安は示さず、「無理のない範囲で」と添えて可能な頻度を相手に直接聞くことを推奨。返信は早めを基本としつつ、相手のペースに合わせる",
    silent: "返事が来ないうちに続けて送ることは控える",
    docs: [{ label: "よくあるご質問", url: PIP_FAQ_URL }, { label: "コラム", url: PIP_COLUMN_URL }],
  },
  {
    name: "ベルロード縁結びサポート",
    first: "お見合い終了後、交際に進む段階でシステム上で交換",
    freq: `回数の目安は${NONE}（積極的に連絡を取り合うよう案内）`,
    silent: `連絡がない場合の案内は${NONE}（交際時の悩みは専用チャットで相談可）`,
    docs: [{ label: "よくある質問", url: BELL_SITSU_URL }, { label: "仮交際と真剣交際について", url: BELL_KARI_URL }],
  },
  {
    name: "naco-do（ナコード）",
    first: "双方が仮交際を希望した後が適切とし、お見合いの場での提案は控えるよう案内",
    freq: "急ぎの話題がない場合は1日1往復が理想。返信は数時間後～1日以内。2～3日に1回で十分という人もいると説明",
    silent: "最低でも2～3日は待ち、それでも返事がない場合は一度だけ確認のメッセージを送る",
    docs: [{ label: "コラム", url: NACODO_COLUMN_URL }],
  },
  {
    name: "東京フォリパートナー",
    first: `交換の手順は${NONE}`,
    freq: "1日1～3回、または2～3日に1回。仮交際の初期は2～3日に1回・1日1～2回程度",
    silent: "24時間以内であれば待つ。3日以上の空白が続く場合はカウンセラーに相談",
    docs: [{ label: "コラム", url: FOLLI_COLUMN_URL }, { label: "よくある質問", url: FOLLI_FAQ_URL }],
  },
  {
    name: "オーネット",
    first: NONE,
    freq: `仮交際中の目安は${NONE}（遠距離恋愛のコラムでは、週2～3回をお互いの負担になりにくいペースと紹介）`,
    silent: "遠距離恋愛のコラムで、返信を催促しないよう案内。IBJ加盟相談所の会員との交際では、お相手に直接言いづらい要望や確認を担当者が代わりに対応",
    docs: [{ label: "よくある質問", url: ONET_QA_URL }, { label: "コラム", url: ONET_COLUMN_URL }],
  },
  {
    name: "パートナーエージェント",
    first: "仮交際中は相談所のシステムを通してメールのやり取りを続けると説明（2019年のコラム）",
    freq: "2019年のコラムは毎日のメールを推奨（1日10通まで、1週間に1回未満は避ける）。2023年のコラムは、適切な頻度は人によって異なるため相手の返信ペースに合わせると説明",
    silent: "返信の催促や、返信前に何度も送ることは避け、焦らず待つ",
    docs: [{ label: "コラム（2023年）", url: PA_2023_URL }, { label: "同（2019年）", url: PA_2019_URL }],
  },
];

// タメニー 2023年調査（310人）と2022年調査（345人）の理想的な連絡頻度。選択肢の区分が異なるため別の列で掲載
const idealRows = [
  { item: "毎日（時間があれば何回でも）", y23: "18.7%", y22: "9.0%（時間があれば何回でも）" },
  { item: "毎日（数回以上）", y23: "選択肢なし", y22: "13.3%" },
  { item: "毎日（1回程度）", y23: "26.8%", y22: "32.8%" },
  { item: "2～4日に1回程度", y23: "30.6%", y22: "28.4%" },
  { item: "1週間に1回程度", y23: "7.1%", y22: "5.8%" },
  { item: "用件があれば", y23: "13.2%", y22: "9.0%" },
  { item: "その他", y23: "3.5%", y22: "1.7%" },
];

// 2023年調査の男女×年代。「毎日」は「時間があれば何回でも」と「1回程度」の合計（当サイトによる計算）。LINE は総務省 令和7年度調査 表5-1-1
const ageRows = [
  { age: "20代", m: "60.0%", m24: "10.0%", f: "70.0%", f24: "30.0%" },
  { age: "30代", m: "56.2%", m24: "22.8%", f: "44.0%", f24: "28.0%" },
  { age: "40代", m: "42.3%", m24: "38.0%", f: "50.0%", f24: "40.6%" },
  { age: "50代以上", m: "30.8%", m24: "41.0%", f: "35.7%", f24: "7.1%" },
];

const lineRows = [
  { age: "20代", use: "97.7%", main: "63.6%" },
  { age: "30代", use: "97.9%", main: "65.2%" },
  { age: "40代", use: "96.6%", main: "54.4%" },
  { age: "50代", use: "95.6%", main: "42.6%（50代以上）" },
  { age: "60代", use: "92.0%", main: "—" },
];

const TITLE = "婚活のLINE頻度の目安｜「毎日」が理想は45.5%、結婚相談所など12件の公式案内と連絡なしのときの対応";
const DESCRIPTION =
  "婚活中のLINEの頻度は、結婚相談所の公式コラムでは1日1回前後か2～3日に1回が目安です。IBJ・日本仲人連盟など12件の案内を比較し、会員310人の調査結果と、仮交際で連絡がないときの対応をまとめました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/konkatsu-line-hindo/" },
};

const faqs = [
  {
    q: "婚活中のLINEは毎日したほうがよいですか？",
    a: "毎日でなければならないという規約は、当サイトが確認した12件の公式文書にはありませんでした。リングベルは1日1回の挨拶程度のLINEを基本とし、エン婚活エージェントは1日1往復から数往復、もしくは2～3日に1回を目安としています。タメニーが2023年にパートナーエージェントの会員310人に行った調査では、理想の頻度は「毎日」が合計45.5%、「2～4日に1回程度」が30.6%でした。希望が分かれるため、早めにお相手に確認することをおすすめします。",
  },
  {
    q: "仮交際で連絡がないときは、何日待てばよいですか？",
    a: "IBJ・ムスベル・naco-doの公式コラムは、いずれも2～3日程度は待つよう案内しています。IBJは、3日以上連絡がない場合は、責めずに相手を気遣う内容で自分から連絡する方法や、仲人・カウンセラーに相談する方法を挙げています。東京フォリパートナーも、3日以上の空白が続く場合はカウンセラーへの相談をすすめています。",
  },
  {
    q: "ファーストコールはいつ、どのようにしますか？",
    a: "IBJは、連絡先を交換した当日に男性から、原則電話で連絡するのがマナーとしています。日本仲人連盟（NNR）の手引きも男性から電話で連絡するとしていますが、時期は交際になった翌日以降、時間は21時前後を目安としています。連盟によって当日か翌日以降かが異なるため、所属する相談所にご確認ください。",
  },
  {
    q: "LINEを送る時間帯に決まりはありますか？",
    a: "規約上の決まりは確認できませんでした。公式コラムでは、naco-doが朝7時～夜11時頃、エン婚活エージェントが仕事終わりから夜の時間帯をすすめています。IBJとムスベルも、早朝・深夜や遅い時間帯の連絡は避けるよう案内しています。",
  },
  {
    q: "返信が遅いのは脈なしということですか？",
    a: "返信の速さだけでは判断できません。IBJのコラムは、連絡が来ない理由として、残業や仕事上の付き合い、連絡をあまり重視しない性格、交際を続けるか迷っている場合などを挙げています。naco-doも、LINEやメールだけで相手の気持ちを判断しないよう案内しています。結婚相談所では、担当者を通じてお相手の気持ちを確認できる場合があります。",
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
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/konkatsu-line-hindo/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "婚活のLINE頻度", item: "https://mu-su-bi-ba.com/knowledge/konkatsu-line-hindo/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const note = "text-xs text-[#2C2C2C]/55";

export default function KnowledgeKonkatsuLineHindo() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "婚活のLINE頻度" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活のLINE頻度の目安｜結婚相談所など12件の公式案内と、仮交際で連絡がないときの対応
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（連盟・相談所の公式ページと公表調査を同日に確認。件数の集計と割合の合計は当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />1日1回前後か2～3日に1回が目安で、お相手の希望に合わせます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>頻度の目安</strong>：回数を示している相談所の多くは、<strong>1日1回（1往復）前後</strong>、または<strong>2～3日に1回</strong>を挙げています。これはコラム等での助言で、回数を義務づける規約は確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>会員の希望</strong>：パートナーエージェントの会員310人への調査（2023年）では、理想の頻度は「毎日」が<strong>45.5%</strong>（当サイトによる計算）、「2～4日に1回程度」が<strong>30.6%</strong>で、希望は分かれています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>最初の連絡</strong>：IBJ・日本仲人連盟（NNR）は、LINEではなく<strong>男性からの電話</strong>としています。時期はIBJが連絡先交換の当日、NNRが翌日以降です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>連絡がないとき</strong>：IBJ・ムスベル・naco-doは、催促せず<strong>2～3日</strong>待つよう案内しています。3日以上続く場合は、担当者への相談が選択肢になります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>理想の連絡頻度は「毎日」と「2～4日に1回」に分かれます</h2>
          <div className={body}>
            <p>
              結婚相談所パートナーエージェントを運営するタメニー株式会社は、活動中の会員に理想的な連絡頻度をたずねた結果を、2022年と2023年に公表しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>理想的な連絡頻度</th>
                    <th className={th}>2023年調査（310人）</th>
                    <th className={th}>2022年調査（345人）</th>
                  </tr>
                </thead>
                <tbody>
                  {idealRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.item}</td>
                      <td className={td}>{r.y23}</td>
                      <td className={td}>{r.y22}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              1日1回以上にあたる回答の合計は、2023年が45.5%、2022年が55.1%です（当サイトによる計算）。2回の調査は選択肢の区分が異なるため、この差を希望の変化とみなすことはできません。どちらの調査でも、1日1回以上を望む人と、2～4日に1回程度を望む人がそれぞれ一定の割合を占めています。
            </p>
            <p>2023年調査の男女・年代別の結果は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>年代</th>
                    <th className={th}>男性「毎日」の合計</th>
                    <th className={th}>男性「2～4日に1回」</th>
                    <th className={th}>女性「毎日」の合計</th>
                    <th className={th}>女性「2～4日に1回」</th>
                  </tr>
                </thead>
                <tbody>
                  {ageRows.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.age}</td>
                      <td className={td}>{r.m}</td>
                      <td className={td}>{r.m24}</td>
                      <td className={td}>{r.f}</td>
                      <td className={td}>{r.f24}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性は年代が上がるほど「毎日」の割合が下がり、20代の60.0%に対して50代以上は30.8%でした。年代別の回答者数は公表資料で確認できず、人数の少ない区分が含まれる可能性があるため、細かな差は参考としてご覧ください。
            </p>
            <p>
              同じ調査では、希望の連絡頻度を教えてもらったほうが婚活はうまく進むと考える人が、30代男性で87.7%、20代女性で91.7%でした。最も低い50代以上の女性でも57.1%です（「うまく進むと思う」「どちらかと言えばうまく進むと思う」の合計、当サイトによる計算）。頻度を確認することは、失礼にあたるというより、歓迎される場合が多いと考えられます。
            </p>
            <p className={note}>
              出典：タメニー株式会社「<a href={TAMENY_2023_URL} {...ext}>婚活中の連絡手段・頻度</a>」に関する調査（パートナーエージェントで活動中の会員310人、インターネット調査、集計期間2023年6月22日～26日）、同「<a href={TAMENY_2022_URL} {...ext}>交際中の連絡</a>」に関する調査（同345人、2022年6月24日～7月3日）（いずれも{CHECKED}確認）。1社の会員を対象とした自社調査で、婚活中の人全体の割合を示すものではありません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>連絡頻度・最初の連絡・返信がないときの公式案内（12件の比較）</h2>
          <div className={body}>
            <p>連盟・協会と結婚相談所の公式ページを確認した結果です。「コラム」は各社が公式サイトで公開している助言で、会員の義務を定めた規約とは性質が異なります。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>連盟・相談所</th>
                    <th className={th}>連絡先の交換・最初の連絡</th>
                    <th className={th}>連絡頻度・返信の目安</th>
                    <th className={th}>連絡がないときの案内</th>
                    <th className={th}>確認した文書</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.name}</td>
                      <td className={cell}>{r.first}</td>
                      <td className={cell}>{r.freq}</td>
                      <td className={cell}>{r.silent}</td>
                      <td className={cell}>
                        {r.docs.map((d) => (
                          <a key={d.url} href={d.url} {...ext} className="underline block">{d.label}</a>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              12件のうち、連絡の回数の目安を示していたのは5件（エン婚活エージェント・リングベル・naco-do・東京フォリパートナー・パートナーエージェント）です。IBJ・ムスベル・P!っと縁結びの3件は、回数を示さず、お相手のペースに合わせることや希望を確認することをすすめています。NNR・日本仲人協会・ベルロード縁結びサポート・オーネットの4件は、仮交際中の連絡回数の目安を確認できませんでした。
            </p>
            <p>
              短い挨拶のメッセージについては、案内が分かれています。リングベルは1日1回の挨拶程度のLINEを基本とし、ムスベルも短い挨拶を負担にならない程度に交わすと交際が続きやすいとしています。一方、IBJのコラムは、挨拶だけの連絡は会話が広がりにくく返信もしづらいため、避けたほうがよいとしています。お相手の反応をみて、質問や共通の話題を添える方法が考えられます。
            </p>
            <p>
              IBJは、成婚した人が交際中にできていたこととして「自然に、電話やメッセージ交換がほぼ毎日できていた」ことも挙げています。ただし、対象者数や集計方法の記載はなく、毎日連絡すれば成婚につながることを示すものではありません。
            </p>
            <p className={note}>
              出典：表内の各公式文書、<a href={IBJ_PROPOSE_URL} {...ext}>IBJ「プロポーズのPOINT」</a>（いずれも{CHECKED}確認）。件数は当サイトが数えた値です。ツヴァイの公式サイトは同日にアクセスが拒否されたため、掲載していません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>仮交際で連絡がないときの対応</h2>
          <div className={body}>
            <p>
              仮交際中に連絡が途絶えた場合について、確認した12件の公式文書には「何日連絡がなければ交際終了とする」という定めは見当たりませんでした。各社の案内を基に、当サイトで対応の順序を整理すると次のとおりです。
            </p>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>2～3日は待つ</strong>：IBJは、仕事や体調などの事情も考えられるため、すぐに催促せず2～3日程度は様子をみるよう案内しています。ムスベル・naco-doも同じ日数を挙げています。</li>
              <li><strong>気遣いの連絡を一度送る</strong>：返信がないことを責めず、体調や仕事を気遣う内容にします。ムスベルとnaco-doは、送る回数を一度としています。</li>
              <li><strong>3日以上続く場合は担当者に相談する</strong>：IBJと東京フォリパートナーは、仲人・カウンセラーへの相談をすすめています。リングベルのように、担当者がお相手の気持ちの確認を支援する相談所もあります。</li>
              <li><strong>交際を続けるかを判断する</strong>：NNRの手引きは、ほとんど連絡を取っていない場合、むやみに交際期間を延ばさず、交際の中止も視野に入れるよう案内しています。</li>
            </ol>
            <p>
              連絡がないまま交際をやめる場合も、お相手に直接伝えず、担当者を通じて終了するのが一般的なルールです。一度も会わずに終了すると費用がかかることがあり、NNRはLINEなどのやり取りの結果として会わずに取りやめた場合も違約金が発生するとしています。東京フォリパートナーは1件につき2万円（税込）と定めています。終了の手続きは<Link href="/knowledge/kari-kousai-shuryo/" className={linkCls}>仮交際の終了</Link>のページで比較しています。
            </p>
            <p>
              お見合いの後、交際が成立する前の段階で返事を待っている場合は、相談所が定める回答期限が関係します。期限は<Link href="/knowledge/omiai-kekka/" className={linkCls}>お見合いの結果・返事の期限</Link>のページをご覧ください。
            </p>
            <p className={note}>
              出典：<a href={IBJ_COLUMN_URL} {...ext}>IBJ「仮交際中にお見合い相手から連絡がこない理由と対応の仕方」</a>、<a href={MUSBELL_COLUMN_URL} {...ext}>ムスベル コラム</a>〈返事がない時の対処法〉、<a href={NACODO_COLUMN_URL} {...ext}>naco-do コラム</a>、<a href={FOLLI_COLUMN_URL} {...ext}>東京フォリパートナー コラム</a>、<a href={FOLLI_FAQ_URL} {...ext}>同「よくある質問」</a>、<a href={RINGBELL_FAQ_URL} {...ext}>リングベル「よくある質問」</a>、<a href={NNR_FEMALE_URL} {...ext}>NNR 手引き</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>連絡する時間帯と方法</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>最初の電話</strong>：NNRは21時前後を目安としています。IBJは、お見合いのお礼、今後の連絡の取り方、初回デートの約束を簡潔に話すよう案内しています。</li>
              <li><strong>LINEの時間帯</strong>：naco-doは朝7時～夜11時頃、エン婚活エージェントは仕事終わりから夜の時間帯をすすめています。</li>
              <li><strong>避けたい時間帯</strong>：IBJ・naco-do・東京フォリパートナーは早朝と深夜、ムスベルは遅い時間帯を挙げています。エン婚活エージェントは、業務時間中に続けて送ることも配慮に欠ける印象になるとしています。</li>
            </ul>
            <p>
              LINEの利用状況は年代によって異なります。総務省情報通信政策研究所の調査（2025年12月）では、LINEの利用率は20代～50代で95%を超えています。一方、パートナーエージェントの会員調査で、お相手との主な連絡手段をLINEとした割合は50代以上で42.6%にとどまり、メールの53.2%を下回りました。利用している人が多い年代でも、婚活の連絡手段がLINEとは限りません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>年代</th>
                    <th className={th}>LINEの利用率（総務省、2025年）</th>
                    <th className={th}>お相手との主な連絡手段がLINE（タメニー、2023年）</th>
                  </tr>
                </thead>
                <tbody>
                  {lineRows.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.age}</td>
                      <td className={td}>{r.use}</td>
                      <td className={td}>{r.main}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={note}>
              出典：総務省情報通信政策研究所「<a href={SOUMU_URL} {...ext}>令和7年度 情報通信メディアの利用時間と情報行動に関する調査報告書</a>」表5-1-1（13～79歳の1,800人、訪問留置調査、2025年12月1日～7日。20代218人・30代235人・40代298人・50代338人・60代274人）、<a href={TAMENY_2023_URL} {...ext}>タメニー株式会社の2023年調査</a>、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「ルール＆マナー」</a>と表内の各コラム（いずれも{CHECKED}確認）。2つの調査は対象者と質問が異なります。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所を利用するときの確認点</h2>
          <div className={body}>
            <p>連絡の取り方は、交際が始まる時点で決めておくと行き違いを減らせます。当サイトでは、次の点の確認をおすすめしています。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>お相手に</strong>：連絡してよい時間帯、希望する頻度、LINE・電話・メールのどれが使いやすいか。最初の電話か初回のデートで確認します。</li>
              <li><strong>担当者に</strong>：最初の連絡を誰が、いつ、どの方法でするか。IBJとNNRでは時期の案内が異なります。</li>
              <li><strong>担当者に</strong>：連絡が途絶えた場合に、お相手の相談所へ状況を確認してもらえるか。担当者への連絡方法と対応時間もあわせて確認します。</li>
              <li><strong>担当者に</strong>：一度も会わずに交際を終える場合の費用。</li>
            </ul>
            <p>
              交際期間や同時交際など、連絡以外のルールは<Link href="/knowledge/kari-kousai-kakunin/" className={linkCls}>仮交際で確認すること</Link>のページで整理しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={body}>
            <ul className="list-disc pl-6 space-y-2">
              <li>LINEの頻度と、真剣交際・成婚に進む割合との関係を示す公表データ</li>
              <li>NNR・日本仲人協会・ベルロード縁結びサポート・オーネットの、仮交際中の連絡回数の目安</li>
              <li>タメニーの調査の年代別の回答者数</li>
            </ul>
            <p>会員向けの資料や担当者からの案内で示されている可能性があります。ご利用の際は、所属する相談所にご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kari-kousai-kakunin/" className={pill}>仮交際で確認すること</Link>
            <Link href="/knowledge/kari-kousai-shuryo/" className={pill}>仮交際の終了</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className={pill}>仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/omiai-kekka/" className={pill}>お見合いの結果・返事の期限</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間</Link>
            <Link href="/knowledge/kojinjouhou/" className={pill}>結婚相談所の個人情報の扱い</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

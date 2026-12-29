import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 結婚相談所のお見合いに親が同席できるか、親が相談に来られるか、親が本人に代わって申し込めるかについて、
// 連盟4団体と当サイトのレビュー対象24社（data/fees.ts の FEES）の公式ページ（よくある質問・親御様向けページ・利用規約・自社コラム）を
// 2026-12-28 に当サイトが直接取得して確認したもの。推測で埋めていない。引用は原文どおり。統計表は使用していない（statInfId なし）。
// 集計は /tmp/kw1228e-mu/omiai-oya/rows.csv と scripts/count.py（相談所24社のうち確認できた22社、記載あり11社・いずれも記載なし11社、
//   お見合いへの親の同席に触れていたのは3社、親の相談に触れていたのは9社、申し込み・入会手続きに触れていたのは6社。連盟は4団体中0団体がお見合いへの親の同席に言及）。
// ・ムスベル コラム https://www.musbell.co.jp/blog/omiai-parent/ （datePublished 2024-01-31・WebPage dateModified 2026-01-30）
//   「相手に何の連絡もなく、お見合いに親を連れていくのはルール違反です。必ず仲人（カウンセラー）や紹介者経由で相手に問題ないか、確認してください。」
//   よくある質問 https://www.musbell.co.jp/faq/ （専任仲人は基本的に同席せず／ご家族でお話を聞きたい場合は専任仲人が訪問）、
//   親御様向けページ https://www.musbell.co.jp/parent/ （初期費用33,000円・入会金148,500円／330,000円／451,000円・月会費15,500円〜16,000円、本人の活動同意の翌月から16,500円〜17,000円。いずれも税込）
// ・サンマリエ コラム https://www.sunmarie.co.jp/blog/konkatsu-blog-210521-2/ （2021/5/21公開・2026/10/8更新）〈結婚相談所のお見合いと一般的なお見合いの違い〉
//   同席者「原則として当人同士の1対1 ※開始時のみカウンセラーが立ち会う場合もある」、一般的なお見合いは「仲人や親などが同席することがある」
//   お見合い当日 https://www.sunmarie.co.jp/manner3/ （世話人を介するお見合いの付添人の服装・席次・呼び方）
// ・リングベル コラム https://ringbell-marriage.com/column/konkatsu_column/32 （2025/12/3）同席者「仲人や家族は同席せず、当人同士のみ」
//   よくある質問 https://ringbell-marriage.com/faq 「ご家族だけでお申し込みいただくことはできません。」
// ・パートナーエージェント 親御さまへ https://www.p-a.jp/visitor/parents/ 「はい。親御さまだけでもご参加いただけます。」「ご入会の手続きにはご本人さまのご来店が必要」
// ・ヒーローマリッジ 親御さま向け https://heromarriage.jp/parents/ （datePublished 2026-11-23・dateModified 2026-11-24）
//   「親御さまだけのご相談 できます」「息子さまの無料相談への同席 ご本人の同意があれば」「入会のお手続き ご本人と行います」「お支払いは親御さまでも大丈夫です。」
// ・東京フォリパートナー 親御様へ https://folli.jp/parents/ 「ご本人様のみ又はご本人様と親御様のご同席は可能です。」以前は親御様のみの相談も受けていたが現在は本人の同席が必須
// ・P!っと縁結び よくある質問 https://pi-enmusubi.pipjapan.co.jp/faq （dateModified 2026-04-18）「親が説明を聞いても大丈夫ですか?」→「はい。大丈夫です。」、個別相談に「ご友人や親御さまとお越しください。」
// ・エクセレンス青山 ブログ https://www.excellence-aoyama.jp/blog/withmothar-cousultation.html （2024-08-07）「親御様同席のご相談は大歓迎です。」
// ・FIORE 親御様へ https://www.total-marriage.com/parents/ 「無料相談にはお子様と一緒に親御様もお越しいただけます。」（total-marriage.com が FIORE、prop-p.com がマリッジプロ）
// ・ベルロード縁結びサポート 親御様へ https://online.bell-road.com/yao/ （dateModified 2026-12-22）「本人に代わって入会させることはできますか？」→ 親からの事前相談は可、入会・活動は本人の意思確認が必要
// ・Bridalチューリップ お問い合わせ https://bridal-tulip.info/Contact.htm 「原則としてご予約者様ご本人のみでのご来店」「ご家族等の同席をご希望の場合は、必ず事前にご相談ください。」
// ・IBJ 親御様へ https://www.ibjapan.com/parents/ 、ルール＆マナー https://www.ibjapan.com/success/manners 〈婚活カウンセラーの同席〉、IBJメンバーズ よくあるご質問 https://www.loungemembers.com/faq
// ・TMS 親御様へ https://www.nakoudonet.com/parents/ 、NNR 会員向け手引き（PDF）、日本仲人協会 https://omiaink.com/member/faq/ ・ https://omiaink.com/member/flow/
// ・記載を確認できなかった11社：naco-do（トップ・利用規約）、セブン（Q&A）、流山おおたかの森（よくある質問）、マーズカフェ（Q&A）、Code For Marriage（よくある質問・利用規約）、
//   ウェルスマ（よくある質問）、nikoブライダル（よくある質問）、エン婚活エージェント（よくある質問・会員規約）、オーネット（よくある質問・入会について）、IBJメンバーズ（よくあるご質問）、マリッジプロ（トップのみ。FAQページは404）
// ・確認できなかった2社：ツヴァイ（公式サイトが当サイトからの取得を受け付けず403）、スマリッジ（2026年11月19日の不正アクセスによりサービス停止中で、FAQが表示されない）
// ・良縁ネットは公式サイトを特定できず、確認していない。
// ・本文の件数は rows.csv の行から数えた値。行を変えたら本文の数も直す。

const CHECKED = "2026年12月28日";
const MUS_BLOG = "https://www.musbell.co.jp/blog/omiai-parent/";
const MUS_FAQ = "https://www.musbell.co.jp/faq/";
const MUS_PARENT = "https://www.musbell.co.jp/parent/";
const SUN_BLOG = "https://www.sunmarie.co.jp/blog/konkatsu-blog-210521-2/";
const SUN_MANNER = "https://www.sunmarie.co.jp/manner3/";
const RING_COL = "https://ringbell-marriage.com/column/konkatsu_column/32";
const RING_FAQ = "https://ringbell-marriage.com/faq";
const PA_PARENT = "https://www.p-a.jp/visitor/parents/";
const HERO_PARENT = "https://heromarriage.jp/parents/";
const FOLLI_PARENT = "https://folli.jp/parents/";
const IBJ_MANNERS = "https://www.ibjapan.com/success/manners";
const IBJ_PARENT = "https://www.ibjapan.com/parents/";

type Src = { label: string; url: string };
type ParentRow = {
  name: string;
  kind: string;
  /** お見合いへの親の同席 */
  omiai: string;
  /** 親の相談・無料相談への同伴 */
  consult: string;
  /** 親による申し込み・入会手続き */
  apply: string;
  src: Src[];
};

const rows: ParentRow[] = [
  {
    name: "ムスベル",
    kind: "相談所",
    omiai: "コラムで、相手に連絡せずに親を連れていくことは「ルール違反」とし、仲人（カウンセラー）経由で相手に確認するよう案内。相手が問題ないとすれば同席するケースもあると記載",
    consult: "家族で話を聞きたい場合や自宅で契約したい場合は、専任仲人が訪問すると案内",
    apply: "独身の子を持つ親向けのコース（3種類）を設けている。月会費は本人の活動同意の翌月から改定",
    src: [
      { label: "コラム", url: MUS_BLOG },
      { label: "よくある質問", url: MUS_FAQ },
      { label: "親御様へ", url: MUS_PARENT },
    ],
  },
  {
    name: "サンマリエ",
    kind: "相談所",
    omiai: "コラムで、結婚相談所のお見合いの同席者は「原則として当人同士の1対1」（開始時のみカウンセラーが立ち会う場合もある）と説明。一般的なお見合いでは「仲人や親などが同席することがある」と区別",
    consult: "記載なし",
    apply: "記載なし",
    src: [{ label: "コラム", url: SUN_BLOG }],
  },
  {
    name: "リングベル",
    kind: "相談所",
    omiai: "コラムで、結婚相談所のお見合いは「仲人や家族は同席せず、当人同士のみ」と説明",
    consult: "記載なし（入会前に家族へ相談したい場合は、資料請求の資料を一緒に見るよう案内）",
    apply: "「ご家族だけでお申し込みいただくことはできません。」",
    src: [
      { label: "コラム", url: RING_COL },
      { label: "よくある質問", url: RING_FAQ },
    ],
  },
  {
    name: "パートナーエージェント",
    kind: "相談所",
    omiai: "記載なし",
    consult: "親だけで説明会に参加できる（「はい。親御さまだけでもご参加いただけます。」）",
    apply: "入会手続きには本人の来店が必要",
    src: [{ label: "親御さまへ", url: PA_PARENT }],
  },
  {
    name: "ヒーローマリッジ",
    kind: "相談所",
    omiai: "記載なし",
    consult: "親だけの相談ができる（電話・オンライン・対面、無料）。本人の同意があれば、本人の無料相談に親も同席できる",
    apply: "入会手続き（契約書の読み合わせ・ルールの説明）は本人と行う。入会金・月会費は親が支払うこともできる",
    src: [{ label: "親御さま向け", url: HERO_PARENT }],
  },
  {
    name: "東京フォリパートナー",
    kind: "相談所",
    omiai: "記載なし",
    consult: "説明（相談）は本人の参加が必須。「ご本人様のみ又はご本人様と親御様のご同席は可能です。」親のみの相談は以前は受けていたが、現在は受けていない",
    apply: "結婚相談所は特定商取引法の対象であるため、本人の合意が必要と説明",
    src: [{ label: "親御様へ", url: FOLLI_PARENT }],
  },
  {
    name: "P!っと縁結び",
    kind: "相談所",
    omiai: "記載なし（カウンセラーは基本的に同席しないと案内）",
    consult: "親が説明を聞くことができる（「はい。大丈夫です。」）。個別相談に「ご友人や親御さまとお越しください。」",
    apply: "記載なし",
    src: [{ label: "よくある質問", url: "https://pi-enmusubi.pipjapan.co.jp/faq" }],
  },
  {
    name: "エクセレンス青山",
    kind: "相談所",
    omiai: "記載なし",
    consult: "「親御様同席のご相談は大歓迎です。」予約の際に同席する家族がいることを伝えるよう案内",
    apply: "記載なし",
    src: [{ label: "ブログ（2024年8月）", url: "https://www.excellence-aoyama.jp/blog/withmothar-cousultation.html" }],
  },
  {
    name: "FIORE（フィオーレ）",
    kind: "相談所",
    omiai: "記載なし",
    consult: "「無料相談にはお子様と一緒に親御様もお越しいただけます。」親からの来店相談も案内",
    apply: "記載なし",
    src: [{ label: "親御様だからできる婚活", url: "https://www.total-marriage.com/parents/" }],
  },
  {
    name: "ベルロード縁結びサポート",
    kind: "相談所",
    omiai: "記載なし",
    consult: "親から事前に相談できる",
    apply: "本人に代わって入会させることについて、入会や活動は本人の意思の確認が必要と回答",
    src: [{ label: "親御様へ", url: "https://online.bell-road.com/yao/" }],
  },
  {
    name: "Bridalチューリップ",
    kind: "相談所",
    omiai: "記載なし",
    consult: "カウンセリングは原則として予約者本人のみで来店。家族等の同席を希望する場合は事前に相談するよう案内",
    apply: "記載なし",
    src: [{ label: "お問い合わせ", url: "https://bridal-tulip.info/Contact.htm" }],
  },
];

type RenmeiRow = { name: string; text: string; src: Src };

const renmeiRows: RenmeiRow[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    text: "お見合いのルール＆マナーに、親の同席についての記載はありません。婚活カウンセラーについては「相談所によって、お見合い時に、お引き合わせや同席でのご紹介がある場合もあります」と記載しています。親御様向けのページでは、子の結婚に関する悩みの相談や、加盟相談所の紹介を受け付けています。",
    src: { label: "ルール＆マナー・親御様へ", url: IBJ_PARENT },
  },
  {
    name: "TMS（全国結婚相談事業者連盟）",
    text: "親御様向けのページで、加盟相談所が「まずは親御様の想いをヒアリングし、お子様にアプローチさせていただきます」と案内しています。お見合いへの親の同席についての記載は確認できませんでした。",
    src: { label: "親御様へ", url: "https://www.nakoudonet.com/parents/" },
  },
  {
    name: "NNR（日本仲人連盟）",
    text: "会員向けの手引き（男性用・女性用PDF）には、お見合いに付き添う相談室のスタッフについての記載はありますが、親の同席や親の相談についての記載は確認できませんでした。",
    src: { label: "会員向け手引き（男性用PDF）", url: "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf" },
  },
  {
    name: "日本仲人協会",
    text: "会員向けのよくあるご質問と活動の流れのページに、親の同席や親の相談についての記載は確認できませんでした。",
    src: { label: "よくあるご質問", url: "https://omiaink.com/member/faq/" },
  },
];

const noMention = [
  "naco-do（ナコード）",
  "セブン結婚相談所",
  "流山おおたかの森の相談所",
  "マーズカフェ",
  "Code For Marriage",
  "ウェルスマ",
  "nikoブライダル",
  "エン婚活エージェント",
  "オーネット",
  "IBJメンバーズ",
  "マリッジプロ",
];

const TITLE = "お見合いに親は同席できる？結婚相談所22社と4連盟の公式案内で見る、親の同席・相談・申し込みの扱い";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "結婚相談所のお見合いに親が同席できるかを、当サイトのレビュー対象のうち22社と4連盟の公式ページで確認しました。お見合いへの親の同席に触れていたのは3社で、原則は当人同士です。親の相談・同伴を受け付ける9社、本人の手続きを求める6社の案内も一覧にしています。",
  alternates: { canonical: "/knowledge/omiai-oya/" },
};

const faqs = [
  {
    q: "結婚相談所のお見合いに親は同席できますか？",
    a: "当サイトが2026年12月28日に確認した22社のうち、お見合いへの親の同席に触れていたのは3社でした。サンマリエは「原則として当人同士の1対1」、リングベルは「仲人や家族は同席せず、当人同士のみ」と説明しています。ムスベルは、相手に連絡せずに親を連れていくことは「ルール違反」とし、仲人（カウンセラー）を通じて相手に確認するよう案内しています。親の同席を希望する場合は、まず担当のカウンセラーにご相談ください。",
  },
  {
    q: "親だけで結婚相談所に相談に行けますか？",
    a: "相談所によって異なります。パートナーエージェントとヒーローマリッジは、親だけの説明会参加・相談を受け付けていると公式ページに記載しています。一方、東京フォリパートナーは本人の参加を必須としており、親のみの相談は現在受けていないと案内しています。Bridalチューリップは、カウンセリングは原則として本人のみで来店するよう求めています。",
  },
  {
    q: "子どもの無料相談に親も一緒に行けますか？",
    a: "東京フォリパートナー（本人と親の同席は可能）、FIORE、P!っと縁結び、エクセレンス青山は、親が一緒に来店できると公式ページで案内しています。ヒーローマリッジは本人の同意があれば同席できるとしています。Bridalチューリップは、家族の同席を希望する場合は事前に相談するよう求めています。予約の際に、親が同席することを伝えておくと確実です。",
  },
  {
    q: "親が子どもの代わりに結婚相談所へ申し込むことはできますか？",
    a: "当サイトが確認した範囲では、親だけで入会手続きができると案内している相談所はありませんでした。リングベルは「ご家族だけでお申し込みいただくことはできません」と記載し、パートナーエージェントは入会手続きに本人の来店が必要、ヒーローマリッジは入会手続きを本人と行う（費用の支払いは親でもよい）と案内しています。なお、ムスベルは独身の子を持つ親向けのコースを設けています。",
  },
  {
    q: "親同士でお見合いをする方法はありますか？",
    a: "親同士が子どもの身上書を交換する「代理お見合い会」などがあります。参加費や参加条件は、当サイトの代理婚活のページで、実施団体の公式情報をもとに比較しています。いずれの形式でも、実際にお相手と会うかどうかは子ども本人が判断します。",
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
    "結婚相談所のお見合いへの親の同席、親の相談・無料相談への同伴、親による申し込みについて、連盟4団体と結婚相談所22社の公式ページの記載を当サイトが確認し、社ごとに整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-oya/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "お見合いへの親の同席", item: "https://mu-su-bi-ba.com/knowledge/omiai-oya/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const a = "text-[#A08447] underline";

export default function KnowledgeOmiaiOya() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "お見合いへの親の同席" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（記載は同日に各連盟・相談所の公式サイトのよくある質問・親御様向けページ・利用規約・コラムで確認。件数の集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結婚相談所のお見合いは当人同士で行うのが原則です。親が関われるのは、主に入会前の相談の段階です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトのレビュー対象24社のうち、公式ページを確認できた<strong>22社</strong>で、お見合いへの親の同席に触れていたのは<strong>3社</strong>でした。サンマリエは<strong>「原則として当人同士の1対1」</strong>、リングベルは<strong>「仲人や家族は同席せず、当人同士のみ」</strong>と説明しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>ムスベルは、相手に連絡せずに親を連れていくことを<strong>「ルール違反」</strong>とし、仲人（カウンセラー）を通じて相手に確認するよう案内しています。親の同席を一律に禁止する規約や、無条件で認める記載は確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>親の相談や無料相談への同伴については<strong>9社</strong>が案内しています。親だけの相談を受け付ける社（パートナーエージェント・ヒーローマリッジなど）と、本人の参加を必須とする社（東京フォリパートナー）があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>申し込み・入会手続きに触れていた<strong>6社</strong>はいずれも本人の意思や手続きを前提としており、親だけで入会手続きができると案内している社はありませんでした。残る<strong>11社</strong>は、親の同席・相談・申し込みのいずれも記載がありませんでした。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所ごとの親の同席・相談・申し込みの扱い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトのレビュー対象24社のうち、公式ページを確認できた22社について、よくある質問・親御様向けページ・利用規約・自社コラムの記載を「お見合いへの親の同席」「親の相談・同伴」「申し込み・入会手続き」の3項目に分けて整理しました。下の表は、3項目のいずれかに記載があった11社です。記載は原文の趣旨のまま要約し、かぎ括弧内は原文の引用です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[140px]`}>相談所</th><th className={th}>お見合いへの親の同席</th><th className={th}>親の相談・同伴</th><th className={th}>申し込み・入会手続き</th><th className={`${th} min-w-[120px]`}>確認した文書</th></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.name}</td>
                      <td className={td}>{r.omiai}</td>
                      <td className={td}>{r.consult}</td>
                      <td className={td}>{r.apply}</td>
                      <td className={td}>
                        {r.src.map((s, i) => (
                          <span key={s.url}>{i > 0 && "、"}<a href={s.url} target="_blank" rel="noopener noreferrer" className="underline">{s.label}</a></span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              集計は次のとおりです（分母は確認できた22社）。お見合いへの親の同席に触れていたのは3社、親の相談・同伴に触れていたのは9社、申し込み・入会手続きに触れていたのは6社で、3項目のいずれかに記載があったのは11社でした。お見合いへの親の同席についての記載は、3社ともよくある質問や規約ではなく自社コラムでの説明です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ（いずれも{CHECKED}確認）。コラム・ページの公開日・更新日は、ムスベルのコラムが2024年1月公開・2026年1月更新、サンマリエのコラムが2021年5月公開・2026年10月更新、リングベルのコラムが2025年12月、エクセレンス青山のブログが2024年8月、ヒーローマリッジの親御さま向けページが2026年11月です。件数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お見合いに親の同席を希望する場合の手順</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              リングベルのコラムは、結婚相談所のお見合いについて、所要時間は1時間程度で、ホテルのラウンジや落ち着いたカフェなどで行われることが多いと説明しています。サンマリエのコラムは、仲人や親が同席する従来のお見合いと比べ、結婚相談所のお見合いでは日程調整や返事、連絡先の交換を相談所が担う仕組みになっていると説明しています。
            </p>
            <p>
              同席を希望する場合について具体的に記載していたのは、ムスベルのコラムのみでした。同コラムは「相手に何の連絡もなく、お見合いに親を連れていくのはルール違反です」とし、「必ず仲人（カウンセラー）や紹介者経由で相手に問題ないか、確認してください」と案内しています。あわせて、同席を希望する理由も伝えると了承を得やすいとしています。
            </p>
            <p>
              当サイトでは、親の同席を考える場合、お見合いの申し込みの前に担当のカウンセラーへ相談し、相手側の相談所を通じて了承を得ることをおすすめします。相手が別の連盟・別の相談所の会員である場合は、相手側の相談所の方針も関わるためです。なお、カウンセラーがお見合いに立ち会うかどうかも相談所によって異なり、IBJメンバーズ・ムスベル・P!っと縁結びは、カウンセラーは基本的に同席しないと案内しています。カウンセラーの立ち会いについては<Link href="/knowledge/ibj-counselor/" className={a}>IBJのカウンセラー</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MUS_BLOG} target="_blank" rel="noopener noreferrer" className="underline">ムスベル「お見合いに親を同席させるのはアリ？」</a>、<a href={SUN_BLOG} target="_blank" rel="noopener noreferrer" className="underline">サンマリエ「結婚相談所のお見合いとは？」</a>、<a href={RING_COL} target="_blank" rel="noopener noreferrer" className="underline">リングベル「結婚相談所のお見合い完全ガイド」</a>、<a href="https://www.loungemembers.com/faq" target="_blank" rel="noopener noreferrer" className="underline">IBJメンバーズ よくあるご質問</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">連盟の案内</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>加盟相談所のルールの土台となる連盟4団体の公開ページも確認しました。お見合いへの親の同席について定めた記載は、4団体とも確認できませんでした。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[150px]`}>連盟</th><th className={th}>親の同席・相談についての記載</th><th className={`${th} min-w-[120px]`}>確認した文書</th></tr></thead>
                <tbody>
                  {renmeiRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.text}</td><td className={td}><a href={r.src.url} target="_blank" rel="noopener noreferrer" className="underline">{r.src.label}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJのルール＆マナーは、同席する婚活カウンセラーのお茶代について、事前に担当のカウンセラーに確認するよう案内しています（<a href={IBJ_MANNERS} target="_blank" rel="noopener noreferrer" className="underline">お見合いと交際のルール＆マナー</a>）。親が同席する場合の費用負担について定めた記載は、確認した範囲ではありませんでした。お茶代の負担の決まりは<Link href="/knowledge/omiai-warikan/" className={a}>お見合いのお茶代と割り勘</Link>、各連盟の違いは<Link href="/knowledge/renmei/" className={a}>結婚相談所の連盟</Link>のページをご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">親が相談に行く場合と、本人の手続きが必要な場面</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>親が結婚相談所に関われる場面は、公式ページの記載から次の3つに分けられます。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>親だけの相談</strong>：パートナーエージェントは「親御さまだけでもご参加いただけます」、ヒーローマリッジは「親御さまだけのご相談 できます」と記載しています。ベルロード縁結びサポートも、親から事前に相談できると案内しています。一方、東京フォリパートナーは、本人が相談所について聞いていなかった、本人に結婚の意思がなかったといった例が多かったことから、現在は本人の同席を必須としています。</li>
              <li><strong>本人の無料相談への同伴</strong>：東京フォリパートナー・FIORE・P!っと縁結び・エクセレンス青山は、親が一緒に来店できると案内しています。ヒーローマリッジは本人の同意を条件としています。Bridalチューリップは、プライバシーに関わる内容を含むため原則として本人のみで来店するよう求め、家族の同席は事前に相談するよう案内しています。</li>
              <li><strong>申し込み・入会手続き</strong>：リングベルは家族だけの申し込みを受け付けておらず、パートナーエージェントは本人の来店、ヒーローマリッジは本人との手続きが必要としています。ヒーローマリッジは、入会金や月会費は親が支払うこともできると記載しています。</li>
            </ul>
            <p>
              ムスベルは、独身の子を持つ親向けのコースを3種類設けています。初期費用はいずれも33,000円、入会金は148,500円・330,000円・451,000円で、月会費は15,500円〜16,000円、本人の活動同意の翌月から16,500円〜17,000円に変わります（いずれも税込）。成婚料は330,000円（税込）です。同社のページは「結婚されるのはご本人です。お相手を選ばれるのもご本人です。」と記載しています。
            </p>
            <p>
              親同士が身上書を交換する代理お見合い会や、自治体の親向けセミナーについては<Link href="/knowledge/dairi-konkatsu/" className={a}>代理婚活</Link>のページで、参加費と参加条件を比較しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PA_PARENT} target="_blank" rel="noopener noreferrer" className="underline">パートナーエージェント 親御さまへ</a>、<a href={HERO_PARENT} target="_blank" rel="noopener noreferrer" className="underline">ヒーローマリッジ 親御さま向け</a>、<a href={FOLLI_PARENT} target="_blank" rel="noopener noreferrer" className="underline">東京フォリパートナー 親御様へ</a>、<a href={MUS_PARENT} target="_blank" rel="noopener noreferrer" className="underline">ムスベル 親御様へ</a>、<a href={RING_FAQ} target="_blank" rel="noopener noreferrer" className="underline">リングベル よくある質問</a>ほか表内の各公式ページ（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">従来のお見合いで親が付き添う場合の作法</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              サンマリエの「お見合い当日」のページは、世話人を介する従来のお見合いで両親などが付き添う場合の作法を説明しています。付添人は「あくまでも引き立て役」として控えめな服装を選ぶこと、当事者の2人が向かい合って座り付添人も向かい合う形にすること、相手の両親を「お父様」「お母様」となれなれしく呼ばないことなどを挙げています。結婚相談所のお見合いで相手の了承を得て親が同席する場合にも、参考になる内容です。
            </p>
            <p>
              お見合いでの会話の進め方は<Link href="/knowledge/omiai-shitsumon/" className={a}>お見合いで聞くこと・控える話題</Link>、手土産の扱いは<Link href="/knowledge/omiai-temiyage/" className={a}>お見合いの手土産</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SUN_MANNER} target="_blank" rel="noopener noreferrer" className="underline">サンマリエ「お見合い当日」</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">確認できなかった情報</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              次の11社は、よくある質問などの公式ページに、親の同席・相談・申し込みのいずれについても記載を確認できませんでした：{noMention.join("、")}。マリッジプロはトップページのみの確認です（よくある質問のページは見つかりませんでした）。記載がないことは対応していないという意味ではないため、無料相談の際にご確認ください。
            </p>
            <p>
              ツヴァイは公式サイトが当サイトからの取得を受け付けなかったため、確認できませんでした。スマリッジは集計時点（2026年12月28日）でよくある質問を表示できなかったため、22社の集計に含めていません。同社は12月28日に公式サイトで再開を告知しており、12月29日によくある質問・入会案内・利用規約を確認したところ、親の同席・相談・申し込みについての記載は見当たりませんでした。良縁ネットは公式サイトを特定できず、確認していません。
            </p>
            <p>
              また、お見合いの当日に親が同席した場合の費用負担（お茶代）や、相手側の相談所が同席を断った場合の扱いを定めた記載は、確認した範囲ではありませんでした。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/dairi-konkatsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">代理婚活（親同士のお見合い）</Link>
            <Link href="/knowledge/ibj-counselor/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">IBJのカウンセラー</Link>
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのお茶代と割り勘</Link>
            <Link href="/knowledge/omiai-shitsumon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いで聞くこと・控える話題</Link>
            <Link href="/knowledge/omiai-temiyage/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの手土産</Link>
            <Link href="/knowledge/omiai-moshikomi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの申し込み</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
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

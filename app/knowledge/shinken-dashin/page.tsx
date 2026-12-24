import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 結婚相談所で仮交際から真剣交際へ進むときの「打診」（申し込み・切り出し方）の手順を、
// 連盟・結婚相談所8件と自治体の結婚支援センター3件の公式ページで 2026-12-18 に当サイトが直接取得して確認したもの（推測で埋めていない）。
// e-Stat 等の統計表は使っていない（statInfId なし）。原本は /tmp/kw1218e-mu/shinken-dashin/raw/、集計に使った行は rows.json。
// 回数の目安・真剣交際に入った後のルール一覧は /knowledge/shinken-kousai/ にあるため、このページでは繰り返さない。
//
// ■ 比較表（rows の11件。行を変えたら title・description・本文の件数も直す）
// ・IBJ プロポーズのPOINT https://www.ibjapan.com/success/propose/ 〈真剣交際に進みたいと思ったら〉
//   コラム https://www.ibjapan.com/marriage/p_7720/ 〈仮交際から真剣交際への進み方とタイミング〉（投稿日 2019/08/28）
//   コラム https://www.ibjapan.com/marriage/p_1376/ 〈告白する時は想いをストレートに伝える〉（投稿日 2018/08/06。「男性から告白をするのがマナーと言われることが多い」）
//   よくある質問 https://www.ibjapan.com/faq/ （仮交際に人数制限なし）、ルール＆マナー https://www.ibjapan.com/success/manners/ 〈交際期間〉
// ・サンマリエ https://www.sunmarie.co.jp/blog/konkatsu-blog-190428-1/ 〈伝え方のポイント〉（最終更新 2025/11/12）
// ・パートナーエージェント https://www.p-a.jp/word/2022-11-02.html 〈1-1〉〈1-2〉（modified 2026-10-02）
// ・ムスベル https://www.musbell.co.jp/blog/serious-relationship_process/ 〈真剣交際は女性から申し込んでもいい理由〉（更新 2026-01-30）、
//   よくあるご質問 https://www.musbell.co.jp/faq/ 〈同じ時期に複数の方と交際することは可能ですか？〉
// ・東京フォリパートナー https://folli.jp/matchmaking/24932/ （2026年11月29日。FAQ「真剣交際はどちらから言うべきですか？」「女性から真剣交際を希望してもいいですか？」）
//   https://folli.jp/matchmaking/25087/ （datePublished 2026-11-22。〈真剣交際を打診する〉）
// ・ヒーローマリッジ https://heromarriage.jp/method/shinkenkosai-kokuhaku/ （dateModified 2026-11-30。男性会員向け。〈断られたとき〉〈理由2〉〈理由4〉）
// ・リングベル よくある質問 https://ringbell-marriage.com/faq 〈「交際（仮交際）」と「真剣交際」の違いは何ですか？〉
// ・P!っと縁結び https://pi-enmusubi.pipjapan.co.jp/column/825 〈真剣交際が始まるタイミング〉
// ・さっぽろ結婚支援センター よくある質問 https://www.kekkon-center.city.sapporo.jp/faq （真剣交際希望ボタン・回答3択・7日以内）
//   停止のお知らせ https://www.kekkon-center.city.sapporo.jp/news/1563 （第2報 2026.12.18。第1報 2026.12.8。再開時期の目処なし）
// ・あいたか（長崎県）よくある質問 https://konkatu-nagasaki.net/faq （JavaScript描画のため chrome-headless-shell --dump-dom で取得）
//   トップ https://konkatu-nagasaki.net/ （お見合いシステムを令和8年12月8日16時30分頃から当面の間停止）
// ・OITAえんむす部 利用規約 https://oita-enmusubu.com/terms/ 〈真剣交際〉（トップに停止の告知がないことを同日確認）
//
// ■ 当サイトによる集計（rows.json を数えた値）
// ・打診の前に担当者への相談・担当者によるお相手の気持ちの確認を案内：5件（IBJ・サンマリエ・東京フォリパートナー・ヒーローマリッジ・リングベル）。民間8件中5件
// ・女性からの打診を「可」と明記：2件（ムスベル・東京フォリパートナー）。性別を限定しない申し込み方法：1件（長崎）。男性からの慣習を紹介：1件（IBJ）。記載なし：7件。禁止する記載：0件
// ・断られた後の扱いを明記：2件（札幌・ヒーローマリッジ）。記載なし：9件
//
// ■ 確認できなかったこと
// ・NNR 手引き（女性用）https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf 〈真剣交際〉に申し出の手順の記載なし
// ・日本仲人協会・TMS（nakoudonet.com）の公開ページで打診の手順を確認できず。エン婚活エージェントのよくあるご質問は同日 503 で取得できず
// ・打診が断られた割合、打診から回答までの日数の統計

const CHECKED = "2026年12月18日";
const IBJ_PROPOSE_URL = "https://www.ibjapan.com/success/propose/";
const IBJ_SHINKEN_URL = "https://www.ibjapan.com/marriage/p_7720/";
const IBJ_KOKUHAKU_URL = "https://www.ibjapan.com/marriage/p_1376/";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners/";
const SUN_URL = "https://www.sunmarie.co.jp/blog/konkatsu-blog-190428-1/";
const PA_URL = "https://www.p-a.jp/word/2022-11-02.html";
const MUSBELL_URL = "https://www.musbell.co.jp/blog/serious-relationship_process/";
const MUSBELL_FAQ_URL = "https://www.musbell.co.jp/faq/";
const FOLLI_24932_URL = "https://folli.jp/matchmaking/24932/";
const FOLLI_25087_URL = "https://folli.jp/matchmaking/25087/";
const HERO_URL = "https://heromarriage.jp/method/shinkenkosai-kokuhaku/";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const PI_URL = "https://pi-enmusubi.pipjapan.co.jp/column/825";
const SAPPORO_FAQ_URL = "https://www.kekkon-center.city.sapporo.jp/faq";
const SAPPORO_STOP_URL = "https://www.kekkon-center.city.sapporo.jp/news/1563";
const NAGASAKI_FAQ_URL = "https://konkatu-nagasaki.net/faq";
const NAGASAKI_TOP_URL = "https://konkatu-nagasaki.net/";
const OITA_TERMS_URL = "https://oita-enmusubu.com/terms/";
const NNR_F_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type Doc = { label: string; url: string };

type Row = {
  name: string;
  /** 打診の伝え方（仲人経由か本人からか） */
  how: string;
  /** 女性からの打診 */
  female: string;
  /** 断られた後の扱い */
  after: string;
  /** 打診の前に担当へ連絡する必要 */
  pre: string;
  docs: Doc[];
};

const rows: Row[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    how: "カウンセラーへ気持ちを共有し、カウンセラーを通じてお相手と温度感をすり合わせたうえで、本人が想いをストレートに伝える",
    female: "禁止の記載なし。コラムでは「男性から告白をするのがマナーと言われることが多い」と紹介",
    after: "記載なし（お断りされる理由は、お相手がまだ1対1で交際したいと思っていないときと説明）",
    pre: "あり（まずカウンセラーへ気持ちを共有する）",
    docs: [
      { label: "プロポーズのPOINT", url: IBJ_PROPOSE_URL },
      { label: "真剣交際のコラム", url: IBJ_SHINKEN_URL },
      { label: "告白のコラム", url: IBJ_KOKUHAKU_URL },
    ],
  },
  {
    name: "サンマリエ",
    how: "カウンセラーに報告したうえで、本人がお相手に思いを伝え、お相手の意思を確認する",
    female: "記載なし",
    after: "記載なし（どちらかがまだ早いと考えている場合は、デートの回数を増やし連絡を密にするよう案内）",
    pre: "あり（まずカウンセラーに報告する）",
    docs: [{ label: "真剣交際のコラム", url: SUN_URL }],
  },
  {
    name: "パートナーエージェント",
    how: "真剣交際したい旨を結婚相談所に伝え、お相手が了承すると移行する",
    female: "記載なし",
    after: "お相手の了承がなければ移行できない（その後の交際の扱いは記載なし）",
    pre: "打診そのものを結婚相談所に伝える方式",
    docs: [{ label: "真剣交際のコラム", url: PA_URL }],
  },
  {
    name: "ムスベル",
    how: "記載なし（どちらか一方から申し込む必要があると説明）",
    female: "「女性から真剣交際を申し込むのは全く問題ありません」と明記",
    after: "記載なし",
    pre: "記載なし",
    docs: [{ label: "真剣交際の進め方のコラム", url: MUSBELL_URL }],
  },
  {
    name: "東京フォリパートナー",
    how: "担当者がお相手の相談所を通じて温度感を確かめ、そのうえで本人が自分の言葉で伝える。カウンセラーを通して伝える方法もあると説明",
    female: "可と明記（男性から言うべきという決まりはないと説明）",
    after: "記載なし（お相手がまだ迷っている様子なら、もう少しデートを重ねるよう助言すると説明）",
    pre: "あり（伝える前に担当カウンセラーへ相談）",
    docs: [
      { label: "仮交際から真剣交際へのコラム", url: FOLLI_24932_URL },
      { label: "トーク例のコラム", url: FOLLI_25087_URL },
    ],
  },
  {
    name: "ヒーローマリッジ（男性向け）",
    how: "担当アドバイザーがお相手の相談所と連絡を取り温度感を確かめてから、本人がデートの終盤に伝える",
    female: "記載なし（男性会員向けの記事）",
    after: "断られた理由は担当アドバイザーがお相手の相談所に確かめ、次の交際に活かす。早すぎる告白では交際そのものが終了になることがあると説明",
    pre: "あり（相談所間連携で温度感を確認）",
    docs: [{ label: "真剣交際の告白のコラム", url: HERO_URL }],
  },
  {
    name: "リングベル",
    how: "記載なし（お互いに「この人が良い」と思えたら進むと説明）",
    female: "記載なし",
    after: "記載なし",
    pre: "交際中は担当エージェントがお相手の気持ちの確認を行うと説明",
    docs: [{ label: "よくある質問", url: RINGBELL_FAQ_URL }],
  },
  {
    name: "P!っと縁結び",
    how: "記載なし（双方が希望して初めて成立すると説明）",
    female: "記載なし",
    after: "記載なし",
    pre: "記載なし",
    docs: [{ label: "真剣交際の進め方のコラム", url: PI_URL }],
  },
  {
    name: "さっぽろ結婚支援センター（札幌市）",
    how: "本人がマイページの「真剣交際希望」ボタンで申し込む",
    female: "記載なし",
    after: "お相手は7日以内に「真剣交際する」「お友だち交際を継続」「お断り」のいずれかを回答",
    pre: "記載なし",
    docs: [{ label: "よくある質問", url: SAPPORO_FAQ_URL }],
  },
  {
    name: "あいたか（長崎県）",
    how: "お友だち交際の期間中に、どちらかの会員がシステムで申し込み、もう一方が承諾すると成立",
    female: "「どちらかの会員」が申し込むとしており、性別の限定なし",
    after: "記載なし（回答期限は4日間。30日間のお友だち交際の期限が先に来ると交際が解消）",
    pre: "記載なし（事前にお互いの気持ちを確認したうえで申し込むよう案内）",
    docs: [{ label: "よくある質問", url: NAGASAKI_FAQ_URL }],
  },
  {
    name: "OITAえんむす部 出会いサポートセンター（大分県）",
    how: "交際している会員双方が希望する場合に移行でき、センターに連絡する",
    female: "記載なし",
    after: "記載なし",
    pre: "移行する際にセンターへ連絡",
    docs: [{ label: "利用規約", url: OITA_TERMS_URL }],
  },
];

// 打診の流れ（上の比較表の公式記載を、当サイトが手順の順に並べたもの）
const steps = [
  {
    step: "1. 担当者に気持ちを伝える",
    who: "本人 → 自分の担当者",
    detail: "真剣交際に進みたいお相手がいることを担当者に伝えます。IBJ・サンマリエ・東京フォリパートナーは、お相手に伝える前の共有・報告・相談を案内しています。",
  },
  {
    step: "2. お相手の温度感を確かめる",
    who: "自分の担当者 → お相手の相談所",
    detail: "担当者がお相手の相談所と連絡を取り、お相手の気持ちを確かめます（IBJ・東京フォリパートナー・ヒーローマリッジ）。リングベルは、交際中は担当エージェントがお相手の気持ちを確認すると説明しています。",
  },
  {
    step: "3. お相手に打診する",
    who: "本人 → お相手（または相談所経由）",
    detail: "本人がデートで伝える方式（IBJ・サンマリエ・東京フォリパートナー・ヒーローマリッジ）と、相談所に申し出てお相手が了承する方式（パートナーエージェント）があります。自治体のセンターでは、システムで申し込む方式（札幌市・長崎県）があります。",
  },
  {
    step: "4. お相手が回答する",
    who: "お相手 → 本人・相談所",
    detail: "双方の合意で成立します。回答期限を公式ページで確認できたのは、札幌市の7日以内と長崎県の4日間でした。",
  },
  {
    step: "5. 成立後の手続き",
    who: "双方の相談所",
    detail: "ほかのお相手との交際を終了し、紹介や検索が停止するのが一般的です。詳しくは真剣交際のページでご説明しています。",
  },
];

const TITLE = "真剣交際の打診は誰から・どう伝える？切り出し方と断られた後の扱いを結婚相談所など11件の公式情報で比較";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "結婚相談所で真剣交際を打診する手順を、相談所・連盟8件と自治体のセンター3件の公式情報で比較しました。担当者を通じてお相手の気持ちを確かめてから本人が伝える方式が中心です。女性からの打診、断られた後の扱い、切り出し方の例文も整理しています。",
  alternates: { canonical: "/knowledge/shinken-dashin/" },
};

const faqs = [
  {
    q: "真剣交際の打診は、仲人（カウンセラー）経由と本人から、どちらで伝えますか？",
    a: "当サイトが確認した公式情報では、担当者を通じてお相手の気持ちを確かめたうえで、本人が伝える方式が中心でした。IBJは、カウンセラーへ気持ちを共有し、カウンセラーを通じてお相手と温度感をすり合わせてから、想いをストレートに伝えるよう案内しています。一方、パートナーエージェントは真剣交際したい旨を結婚相談所に伝え、お相手が了承すると移行すると説明しており、相談所経由の方式もあります。",
  },
  {
    q: "女性から真剣交際を打診してもよいですか？",
    a: "問題ありません。当サイトが確認した11件に、女性からの打診を禁止する記載はありませんでした。ムスベルは「女性から真剣交際を申し込むのは全く問題ありません」とし、東京フォリパートナーは男性から言うべきという決まりはないと説明しています。IBJのコラムは「男性から告白をするのがマナーと言われることが多い」と紹介していますが、規則として定めたものではありません。",
  },
  {
    q: "真剣交際の打診を断られたら、仮交際は終わりますか？",
    a: "所属する相談所・センターと、お相手の判断によって異なります。さっぽろ結婚支援センターは、申し込みへの回答を「真剣交際する」「お友だち交際を継続」「お断り」の3つとしており、交際を続ける選択肢があります。ヒーローマリッジは、お相手の気持ちが整う前に告白すると、交際そのものが終了になることがあると説明しています。断られた後の扱いを公式ページで確認できたのは11件中2件でしたので、担当者にご確認ください。",
  },
  {
    q: "お相手が他の方とも仮交際中の場合、打診はどうすればよいですか？",
    a: "仮交際は複数の方と並行できる段階です。IBJは仮交際の人数に制限はないとしており、ムスベルは複数の方と交際する場合も専任仲人が把握し、ほどよいタイミングで結論を促すと説明しています。東京フォリパートナーは、お相手にほかの仮交際相手について聞くことは控え、気になる場合は担当カウンセラーに相談するよう案内しています。お相手の状況は担当者を通じて確かめるのが確実です。",
  },
  {
    q: "打診の前に担当者へ連絡する必要はありますか？",
    a: "民間の相談所・連盟8件のうち5件（IBJ・サンマリエ・東京フォリパートナー・ヒーローマリッジ・リングベル）が、打診の前の担当者への相談や、担当者によるお相手の気持ちの確認を案内していました。パートナーエージェントは打診そのものを相談所に伝える方式です。規則として義務づけた記載は確認できませんでしたが、担当者を通すことでお相手の温度感を事前に把握できます。",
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
    "結婚相談所で仮交際から真剣交際へ進むときの打診の手順、女性からの打診、断られた後の扱い、打診前の担当者への連絡を、結婚相談所・連盟と自治体の結婚支援センターの公式情報で比較しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shinken-dashin/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "真剣交際の打診と切り出し方", item: "https://mu-su-bi-ba.com/knowledge/shinken-dashin/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const sec = "mb-12 w-full min-w-0";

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

export default function KnowledgeShinkenDashin() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "真剣交際の打診と切り出し方" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          真剣交際の打診は誰から・どう伝える？切り出し方と、断られた後の扱い
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（打診の手順は、同日に結婚相談所・連盟と自治体の結婚支援センターの公式サイトで確認。件数の集計は当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />打診は、担当者を通じてお相手の気持ちを確かめてから伝えるのが基本です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>誰が・どうやって</strong>：担当者に気持ちを伝え、担当者がお相手の相談所を通じて温度感を確かめたうえで、<strong>本人が伝える</strong>方式が中心です。民間の相談所・連盟8件のうち<strong>5件</strong>が、打診の前の担当者への相談や確認を案内していました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>女性から</strong>：打診を禁止する記載は11件とも見当たりませんでした。ムスベルと東京フォリパートナーは、女性からでも問題ないと明記しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>断られた場合</strong>：仮交際を続けるか終了するかを公式ページで確認できたのは<strong>11件中2件</strong>です。札幌市のセンターは「お友だち交際を継続」を回答の選択肢に含めています。所属先の扱いは担当者にご確認ください。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>真剣交際に進む回数・期間の目安と、成立後のルールは<Link href="/knowledge/shinken-kousai/" className={linkCls}>真剣交際とは</Link>のページでご説明しています。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>真剣交際の打診の公式ルール（11件の比較）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相談所・連盟8件と自治体の結婚支援センター3件の公式ページで、打診の伝え方、女性からの打診、断られた後の扱い、打診の前の担当者への連絡を確認しました。公式ページに記載が見当たらなかった項目は「記載なし」としています。ルールがないという意味ではありません。
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[1040px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>連盟・相談所・センター</th>
                    <th className={th}>打診の伝え方（仲人経由・本人から）</th>
                    <th className={th}>女性からの打診</th>
                    <th className={th}>断られた後の扱い</th>
                    <th className={th}>打診の前に担当へ連絡</th>
                    <th className={th}>確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.name}</td>
                      <td className={cell}>{r.how}</td>
                      <td className={cell}>{r.female}</td>
                      <td className={cell}>{r.after}</td>
                      <td className={cell}>{r.pre}</td>
                      <td className={td}><DocLinks docs={r.docs} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              <strong>伝え方</strong>：担当者を通じてお相手の温度感を確かめてから本人が伝える方式は4件（IBJ・サンマリエ・東京フォリパートナー・ヒーローマリッジ）でした。パートナーエージェントは相談所に申し出てお相手が了承する方式、札幌市と長崎県はシステムで申し込む方式、大分県は双方が希望した後にセンターへ連絡する方式です。ムスベル・リングベル・P!っと縁結びは、確認したページに伝え方の記載がありませんでした。
            </p>
            <p>
              <strong>打診の前の連絡</strong>：民間の8件のうち5件が、担当者への事前の相談・報告や、担当者によるお相手の気持ちの確認を案内していました。義務として定めた記載は確認できませんでしたが、この5件はいずれも、お相手の気持ちを担当者を通じて把握してから打診することを勧めています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：表内の各公式ページ（いずれも{CHECKED}確認）。件数は当サイトが数えた値です。東京フォリパートナー・ヒーローマリッジ・ムスベル・サンマリエ・パートナーエージェント・P!っと縁結びの記載は各社の公式コラムで、利用規約ではありません。長崎県のページはJavaScriptで表示されるため、ブラウザで表示した内容を確認しました。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>打診の流れ：担当者への相談から回答まで</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>上の比較表の公式の記載を、手順の順に整理しました。運用は相談所によって異なるため、所属先の手順は担当者にご確認ください。</p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>手順</th>
                    <th className={th}>誰から誰へ</th>
                    <th className={th}>内容と根拠</th>
                  </tr>
                </thead>
                <tbody>
                  {steps.map((s) => (
                    <tr key={s.step} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{s.step}</td>
                      <td className={td}>{s.who}</td>
                      <td className={cell}>{s.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJは、告白のタイミングとして3回目のデートが目安とされることが多いとしつつ、お互いの気持ちが高まっていなければお断りされる場合もあると説明しています。お相手の気持ちを確かめにくい場合は、相談所を通じてうかがう方法を案内しています。東京フォリパートナーも、お相手がまだ迷っている様子であれば、もう少しデートを重ねてから打診するよう助言すると説明しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={IBJ_PROPOSE_URL} {...ext}>IBJ「プロポーズのPOINT」</a>〈真剣交際に進みたいと思ったら〉、<a href={IBJ_SHINKEN_URL} {...ext}>IBJ「結婚相談所の真剣交際とは？」</a>、<a href={FOLLI_25087_URL} {...ext}>東京フォリパートナーのコラム</a>、表内の各公式ページ（いずれも{CHECKED}確認）。手順の並べ方は当サイトによる整理です。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>真剣交際の切り出し方：伝える内容と例文</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式コラムで共通して勧められている点は、次の3つです。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>結婚を前提とした交際であることを、はっきり伝える</strong>：IBJは「結婚を前提にお付き合いをしてください」などと、前向きな気持ちをはっきり伝えるよう案内しています。サンマリエも、言葉を濁したあいまいな伝え方では気持ちが伝わらないとしています。</li>
              <li><strong>お相手に惹かれた理由を添える</strong>：東京フォリパートナーとヒーローマリッジは、お相手のどこに惹かれたかを具体的に伝えるよう勧めています。</li>
              <li><strong>回数や期間を理由にしない</strong>：ヒーローマリッジは、「3回目のデートだから」など期間やルールを理由にすると、お相手が自分の気持ちより予定を優先されていると感じるおそれがあると説明しています。</li>
            </ul>
            <p>以上を踏まえ、当サイトで例文を作成しました。<strong>実際の会話を記録したものではなく、説明のための例文</strong>です。</p>
            <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-xl p-5 space-y-3">
              <p><strong>例文1（本人から伝える場合）</strong>：「先日、休日の過ごし方についてお話ししたときに、〇〇さんとなら無理なく一緒に暮らしていけそうだと感じました。結婚を前提に、真剣交際をお願いできないでしょうか。」</p>
              <p><strong>例文2（担当者に伝える場合）</strong>：「〇〇さんとの交際について、真剣交際をお願いしたいと考えています。お相手のお気持ちを事前に確認していただくことはできますか。」</p>
              <p><strong>例文3（返事を急がせない場合）</strong>：「大切なことですので、お返事はゆっくりお考えください。」</p>
            </div>
            <p>
              ヒーローマリッジは、「少し考えさせてください」と言われた場合は脈がないとは限らず、催促せずに待ち、担当アドバイザーに報告するよう案内しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={IBJ_KOKUHAKU_URL} {...ext}>IBJ「お見合い相手に告白！告白の仕方とタイミングの見極め方」</a>、<a href={SUN_URL} {...ext}>サンマリエ「結婚相談所の真剣交際とは？」</a>、<a href={FOLLI_25087_URL} {...ext}>東京フォリパートナーのコラム</a>、<a href={HERO_URL} {...ext}>ヒーローマリッジ「真剣交際への告白はいつ・どう伝える？」</a>（いずれも{CHECKED}確認）。例文は当サイトが作成したもので、各社の例文の転載ではありません。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>女性から真剣交際を打診する場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトが確認した11件のうち、女性からの打診を「可」と明記していたのは2件（ムスベル・東京フォリパートナー）、性別を限定しない申し込み方法を定めていたのは1件（長崎県）でした。禁止する記載は1件もありませんでした。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>ムスベル</strong>：真剣交際に進むにはどちらか一方から申し込む必要があるとし、女性から申し込むことは「全く問題ありません」と説明しています。</li>
              <li><strong>東京フォリパートナー</strong>：男性から言うべきという決まりはなく、気持ちが固まった方から伝えればよいとしています。カウンセラーを通して伝える方法もあると案内しています。</li>
              <li><strong>IBJ</strong>：告白のコラムで「男性から告白をするのがマナーと言われることが多い」と紹介しています。同じIBJのプロポーズのページは、カウンセラーへの共有とお相手との温度感のすり合わせを、性別を分けずに手順として示しています。</li>
            </ul>
            <p>
              女性から打診する場合も、担当者を通じてお相手の温度感を確かめておくと、お相手の状況に合わせた時期を選びやすくなります。仮交際の終了についても男女で手続きの違いは確認できなかったことを、<Link href="/knowledge/kari-kousai-shuryo/" className={linkCls}>仮交際の終了</Link>のページでご説明しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={MUSBELL_URL} {...ext}>ムスベル「結婚相談所の「真剣交際」の進め方！」</a>、<a href={FOLLI_24932_URL} {...ext}>東京フォリパートナー「仮交際から真剣交際へ！」</a>〈よくある質問〉、<a href={IBJ_KOKUHAKU_URL} {...ext}>IBJ「お見合い相手に告白！」</a>、<a href={IBJ_PROPOSE_URL} {...ext}>IBJ「プロポーズのPOINT」</a>、<a href={NAGASAKI_FAQ_URL} {...ext}>あいたか（長崎県）「よくある質問」</a>（いずれも{CHECKED}確認）。件数は当サイトが数えた値です。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>お相手が他の方とも仮交際中の場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              仮交際は、複数の方と並行して交際できる段階です。IBJは仮交際の人数に制限はないとしており、ムスベルも同じ時期に複数の方と交際できるとしたうえで、専任仲人が状況を把握し、ほどよいタイミングで結論を促すと説明しています。
            </p>
            <p>
              東京フォリパートナーは、お相手にほかの仮交際相手について聞くことは、相手を困らせ、比べられている不安を生むため控えるよう勧め、気になる場合は担当カウンセラーに相談するよう案内しています。ヒーローマリッジは、決断を先に延ばしている間に、お相手が並行して会っている別の方が先に申し込む場合があると説明しています。
            </p>
            <p>
              お相手の交際状況は本人に尋ねず、担当者を通じて確かめるのが確実です。なお、IBJの交際期間はお見合い日から3ヵ月間がルールで、真剣交際を打診する時期もこの期間の中で考える必要があります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>〈仮交際は何人まで同時に交際できますか？〉、<a href={MUSBELL_FAQ_URL} {...ext}>ムスベル「よくあるご質問」</a>、<a href={FOLLI_24932_URL} {...ext}>東京フォリパートナーのコラム</a>、<a href={HERO_URL} {...ext}>ヒーローマリッジのコラム</a>、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈交際期間〉（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>打診を断られた場合：仮交際の継続と終了</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              断られた後に仮交際を続けられるかを公式ページで確認できたのは、11件中2件でした。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>さっぽろ結婚支援センター</strong>：真剣交際の申し込みを受けた方は、7日以内に「真剣交際する」「お友だち交際を継続」「お断り」のいずれかを回答します。真剣交際は見送り、交際は続けるという回答が仕組みとして用意されています。</li>
              <li><strong>ヒーローマリッジ</strong>：お相手の気持ちの準備が整う前に告白すると、「まだ決めきれない」という理由で交際そのものが終了になることがあると説明しています。断られた場合は、担当アドバイザーがお相手の相談所に理由を確かめ、次の交際に活かすとしています。</li>
            </ul>
            <p>
              パートナーエージェントは、自分が真剣交際を希望してもお相手の了承がなければ移行できないとしていますが、その後の仮交際の扱いは記載がありませんでした。長崎県の「あいたか」では、申し込みへの回答期限（4日間）より先に30日間のお友だち交際の期限が来ると、交際が解消されます。
            </p>
            <p>
              当サイトでは、断られた場合は本人どうしで結論を出さず、担当者を通じてお相手の意向（交際を続けたいのか、終了したいのか）を確かめることをおすすめします。交際を終了する場合の伝え方は<Link href="/knowledge/kari-kousai-shuryo/" className={linkCls}>仮交際の終了</Link>、仮交際から真剣交際に進む割合は<Link href="/knowledge/kari-kousai-kakuritsu/" className={linkCls}>仮交際から真剣交際に進む確率</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={SAPPORO_FAQ_URL} {...ext}>さっぽろ結婚支援センター「よくある質問」</a>、<a href={HERO_URL} {...ext}>ヒーローマリッジのコラム</a>、<a href={PA_URL} {...ext}>パートナーエージェント「結婚相談所の「真剣交際」でやるべきこと・やってはいけないこと」</a>、<a href={NAGASAKI_FAQ_URL} {...ext}>あいたか（長崎県）「よくある質問」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>札幌市・長崎県のシステムは停止しています（{CHECKED}時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              比較表に掲載した自治体のセンターのうち、さっぽろ結婚支援センターと長崎県の「あいたか」は、外部事業者が運用する別の自治体のシステムで不正アクセスが確認されたことを受け、予防措置としてシステムを一時停止しています。長崎県は令和8年12月8日16時30分頃から当面の間停止しており、再開の時期は示されていません。札幌市も2026年12月18日の第2報で、再開の時期の目処を示せず、停止期間は長期化する見通しとしています。
            </p>
            <p>
              札幌市は、システム停止中に各種期限が経過しても交際の手続きに影響が出ないよう、期限の延長を検討していると案内しています。停止中は、真剣交際の申し込みや回答をシステムで行うことはできません。大分県のセンターの公式トップには、同日時点で停止の告知はありませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={SAPPORO_STOP_URL} {...ext}>さっぽろ結婚支援センター「マッチングシステムの一時停止について（第2報）」</a>（2026年12月18日）、<a href={NAGASAKI_TOP_URL} {...ext}>長崎県婚活サポートセンター「あいたか」トップページ</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>NNR（日本仲人連盟）の打診の手順（会員向けの手引きは、真剣交際に進む段階の説明のみで、申し出の方法の記載なし）</li>
              <li>日本仲人協会・TMS（全国結婚相談事業者連盟）の公開ページでの打診の手順</li>
              <li>エン婚活エージェントのよくあるご質問（同日に取得できず）</li>
              <li>打診が断られた割合や、打診から回答までの日数の統計</li>
              <li>比較表で「記載なし」とした項目の、各社の実際の運用</li>
            </ul>
            <p>会員向けの資料や担当者の案内で定められている可能性があります。ご利用前に、所属する相談所・センターの担当者にご確認ください。</p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={NNR_F_URL} {...ext}>NNR「お見合い・交際～ご成婚までの手引き」女性用</a>〈真剣交際〉（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/shinken-kousai/" className={pill}>真剣交際とは・何回目のデートで進むか</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className={pill}>仮交際で確認すること</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className={pill}>仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/kari-kousai-shuryo/" className={pill}>仮交際の終了</Link>
            <Link href="/knowledge/propose/" className={pill}>結婚相談所のプロポーズ</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間</Link>
            <Link href="/knowledge/shinken-horyu/" className={pill}>真剣交際の返事を保留するときのルール</Link>
            <Link href="/knowledge/omiai-kekka/" className={pill}>お見合いの結果と返事の期限</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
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

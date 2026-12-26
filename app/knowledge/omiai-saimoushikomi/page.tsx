import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// お見合いが不成立になった相手（申し込みを断られた・自分が断った・お見合い後に断った／断られた）に、
// もう一度お見合いを申し込めるかを、自治体の結婚支援センターのよくある質問と、結婚相談所各社の公式FAQ・公式コラムで
// 2026-12-24 に当サイトが直接取得して確認したもの（推測で埋めていない）。文言は原文に沿って要約。統計表（e-Stat 等）は使っていない。
// ・さっぽろ結婚支援センター https://www.kekkon-center.city.sapporo.jp/faq 〈以前、申し込みをお断りした人/お見合いをした人/お友だち交際を解消した人から、またお申し込みがきました。〉
//   〈お見合いの申し込みに制限はありますか？〉〈お見合いの申し込みに対する回答期限〉。操作マニュアル PDF（作成日 2026-09-13）
//   https://sapporowp-prod-img.s3.ap-northeast-1.amazonaws.com/wp-content/uploads/2026/09/e1f660e6d029ad2351a614c9f60f8684.pdf「期限を過ぎると自動見送り」「今後もお断り」
// ・いしかわ結婚支援センター https://kekkon.i-oyacomi.net/faq/ 〈いしかわ縁結びマッチング〉回答期間の項（①今後もお断わりする／②今回はお断わりする）
// ・こうち出会いサポートセンター https://www.koishiyo.pref.kochi.lg.jp/matching/faq.php は 2026-12-24 に 403（システムメンテナンス表示）。
//   Wayback 20260810101928 の保存版で〈お引合せを断られた方に、もう一度申込みをしてもよいでしょうか？〉を確認。robots.txt（保存版 20261011）は /pdf/ のみ拒否。
// ・やまぐち結婚応縁センター https://www.yamaguchi-msc.jp/contents/faq/activity は 2026-12-24 にメンテナンス表示（curl 403・headless でお知らせのみ）。
//   Wayback 20251214064115 の保存版で確認。停止は山口県 https://www.pref.yamaguchi.lg.jp/soshiki/51/372962.html（2026年12月18日更新）。
// ・相談所の公式コラム・FAQ は rows の url 列。ゼルムはお見合い後のお断りについて https://www.zelm.co.jp/27369（2026.06.18）と https://www.zelm.co.jp/7661（2019.02.22）も使用。
// ・いしかわ結婚支援センター「あいきゅんシステム停止のお知らせ」https://kekkon.i-oyacomi.net/notice/263/（2026-12-21 12:03 更新）。縁結びマッチングが対象かは告知に記載なし。
// ・高知県 https://www.pref.kochi.lg.jp/doc/2026120900295/（2026-12-17 更新）12/8 17時から全サービス一時停止。
// ・連盟本部・規約で記載がなかったものは noneRows。エン婚活エージェント（en-konkatsu.com）は不正アクセス対応のサービス一時停止の告知のみ表示され、取得できず。
// ・件数はすべて当サイトが rows / noneRows を数えた値（sources.csv・scripts/count.py）：
//   rows 14件（自治体4・相談所10）、再申し込みを「可能」と書いた例12件・「不可」0件、待機期間を必須とする規定0件、目安を書いた例3件、
//   回数の上限を定めた規定0件、目安2件、相手側の表示・断る側の選択肢を書いた例8件（「今後もお断り」3件）、交際終了後にも触れた例5件、noneRows 5件。
//   行を変えたら本文の数も直す。

const CHECKED = "2026年12月24日";
const SAPPORO_FAQ_URL = "https://www.kekkon-center.city.sapporo.jp/faq";
const SAPPORO_MANUAL_URL = "https://sapporowp-prod-img.s3.ap-northeast-1.amazonaws.com/wp-content/uploads/2026/09/e1f660e6d029ad2351a614c9f60f8684.pdf";
const ISHIKAWA_FAQ_URL = "https://kekkon.i-oyacomi.net/faq/";
const KOCHI_FAQ_WB_URL = "https://web.archive.org/web/20260810101928/https://www.koishiyo.pref.kochi.lg.jp/matching/faq.php";
const YAMAGUCHI_FAQ_WB_URL = "https://web.archive.org/web/20251214064115/https://www.yamaguchi-msc.jp/contents/faq/activity";
const YAMAGUCHI_STOP_URL = "https://www.pref.yamaguchi.lg.jp/soshiki/51/372962.html";
const KOCHI_STOP_URL = "https://www.pref.kochi.lg.jp/doc/2026120900295/";
const ISHIKAWA_STOP_URL = "https://kekkon.i-oyacomi.net/notice/263/";
const RV_URL =
  "https://rv-konkatsu.com/column_news/%E7%B5%90%E5%A9%9A%E7%9B%B8%E8%AB%87%E6%89%80%E3%81%A7%E3%80%81%E3%81%8A%E6%96%AD%E3%82%8A%E3%81%97%E3%81%9F%E5%A5%B3%E6%80%A7%E3%81%AB%E3%80%81%E3%81%8A%E8%A6%8B%E5%90%88%E3%81%84%E3%82%84%E5%BE%A9/";
const MORITO_URL = "https://morito-yuko.com/omiai-propose-again-1/";
const EFTIXA_URL = "https://eftixa.com/column/omiaireverse/";
const ZELM_URL = "https://www.zelm.co.jp/24698";
const ZELM_AFTER_URL = "https://www.zelm.co.jp/27369";
const ZELM_2019_URL = "https://www.zelm.co.jp/7661";
const BELLS_URL = "https://konkatsu-bells.jp/blog/20230402-1808/";

type Row = {
  name: string;
  kind: "自治体" | "相談所";
  /** 再申し込みの可否 */
  reapply: string;
  /** 待機期間（規定と目安） */
  wait: string;
  /** 回数制限 */
  count: string;
  /** 相手側の表示・断る側の選択肢 */
  display: string;
  /** 交際終了後（復縁）との違い */
  after: string;
  doc: string;
  url: string;
};

const rows: Row[] = [
  {
    name: "さっぽろ結婚支援センター（札幌市）",
    kind: "自治体",
    reapply: "可能（システム上、申し込みができる仕様）",
    wait: "記載なし",
    count: "再申し込みの回数は記載なし（申し込み自体は1日1回・1人まで）",
    display: "断る側は「今後もお断り」を選ぶと、今後の申し込みを希望しない意思を示せる",
    after: "お友だち交際を解消した相手からの申し込みも、同じ項目で「可能な仕様」と案内",
    doc: "よくある質問",
    url: SAPPORO_FAQ_URL,
  },
  {
    name: "いしかわ縁結びマッチング（いしかわ結婚支援センター）",
    kind: "自治体",
    reapply: "「今回はお断わり」の場合は次回も申し込み可能",
    wait: "記載なし",
    count: "記載なし",
    display: "「今後もお断わり」を選ばれると、お相手から検索されなくなる",
    after: "記載なし",
    doc: "よくいただく質問",
    url: ISHIKAWA_FAQ_URL,
  },
  {
    name: "こうち出会いサポートセンター（高知県）",
    kind: "自治体",
    reapply: "可能（再度断られる可能性が高いと注記）",
    wait: "記載なし",
    count: "記載なし",
    display: "お断りされた場合はお相手一覧の下位に並ぶ。ほかの申し込みを優先した理由のお断りなら下位には並ばない",
    after: "記載なし",
    doc: "よくあるご質問（2026年8月10日の保存版）",
    url: KOCHI_FAQ_WB_URL,
  },
  {
    name: "やまぐち結婚応縁センター",
    kind: "自治体",
    reapply: "可能（システム上、申し込みができる仕様）",
    wait: "記載なし",
    count: "記載なし",
    display: "断る側は「今後もお断り」を選べる。自分が「お断りする」と回答した後は変更できないが、次回閲覧時に自分から申し込める（お相手が交際中・休会中などの場合は表示されない）",
    after: "お友だち期間を解消した相手からの申し込みも、同じ項目で「可能な仕様」と案内",
    doc: "よくあるご質問〈ご活動について〉（2025年12月14日の保存版）",
    url: YAMAGUCHI_FAQ_WB_URL,
  },
  {
    name: "ロックビレッジ婚活サロン（IBJ加盟）",
    kind: "相談所",
    reapply: "可能（相談所経由で申し込む）",
    wait: "IBJは経過期間の制約なし。ほかの連盟などでは約30日の経過が必要な場合があると記載",
    count: "記載なし",
    display: "お相手は申し受け履歴から、一度お断りした（された）相手だとわかる",
    after: "復縁の申し出も相談所を通す。終了した相手への直接連絡は不可",
    doc: "公式コラム（掲載日の記載なし）",
    url: RV_URL,
  },
  {
    name: "柏の葉マリッジ（IBJ加盟）",
    kind: "相談所",
    reapply: "可能（手続きは通常の申し込みと同じ）",
    wait: "記載なし",
    count: "記載なし",
    display: "IBJのシステムでは、相談所の画面に「再申し込み者」と表示される",
    after: "記載なし",
    doc: "公式コラム（2026年11月14日更新）",
    url: MORITO_URL,
  },
  {
    name: "自由が丘結婚相談所エフティヒア",
    kind: "相談所",
    reapply: "可能（システム上は何度でも申し込める）",
    wait: "記載なし",
    count: "規定はなし。目安として最大でも3回程度",
    display: "システムで過去に申し込んだかどうかがわかる",
    after: "交際終了後に事前連絡なく申し込まれた場合、同社は本人に取り次がずに断る（処理は相談所により異なると記載）",
    doc: "公式コラム（2022年6月29日）",
    url: EFTIXA_URL,
  },
  {
    name: "Bridalチューリップ",
    kind: "相談所",
    reapply: "可能（システム上は何度でも申し込める）",
    wait: "規定はなし。目安として断られた日から最低1か月",
    count: "記載なし",
    display: "記載なし",
    after: "記載なし",
    doc: "公式コラム（2021年3月15日）",
    url: "https://bridal-tulip.info/wp/?p=10113",
  },
  {
    name: "ブライダルゼルム（IBJ・NNR・TMS加盟）",
    kind: "相談所",
    reapply: "可能",
    wait: "規定はなし。目安として3か月以上",
    count: "記載なし",
    display: "記載なし",
    after: "お見合い後に自分が断った相手への再チャレンジは、お相手が交際希望だった場合に限ると記載",
    doc: "公式コラム（2024年8月16日・2026年6月18日）",
    url: ZELM_URL,
  },
  {
    name: "アスマリ（IBJ加盟）",
    kind: "相談所",
    reapply: "可能（自分が断った相手への申し込みを勧めている）",
    wait: "記載なし",
    count: "記載なし",
    display: "記載なし",
    after: "記載なし",
    doc: "よくあるご質問",
    url: "https://asmari.jp/signup-faq/making-a-fresh-application/",
  },
  {
    name: "イノセント（IBJ加盟）",
    kind: "相談所",
    reapply: "可能（システム上問題のない行動と記載）",
    wait: "記載なし",
    count: "記載なし",
    display: "記載なし",
    after: "記載なし",
    doc: "公式コラム（2024年12月18日）",
    url: "https://innocent-bridal.com/archives/20288",
  },
  {
    name: "Chida結婚指南処",
    kind: "相談所",
    reapply: "可能",
    wait: "規定はなし。目安として1〜2か月",
    count: "規定はなし。目安として2回まで、多くても3回まで",
    display: "記載なし",
    after: "記載なし",
    doc: "公式コラム（2022年3月21日）",
    url: "https://www.c-ksd.com/konkatsu/shitsukoimoushikomi/",
  },
  {
    name: "婚活サロンベルズ（TMS加盟）",
    kind: "相談所",
    reapply: "真剣交際中の相手には申し込めない",
    wait: "記載なし",
    count: "記載なし",
    display: "TMSでは真剣交際に進むと、他の異性からプロフィールを閲覧できなくなる",
    after: "記載なし",
    doc: "公式コラム（2023年4月2日）",
    url: BELLS_URL,
  },
  {
    name: "デュオブライダル",
    kind: "相談所",
    reapply: "相談所や連盟のルールによって異なる",
    wait: "記載なし",
    count: "記載なし",
    display: "記載なし",
    after: "記載なし",
    doc: "公式コラム内のよくある質問（2026年12月14日更新）",
    url: "https://duo-bridal.com/point/omiai-kotowari/",
  },
];

const noneRows: { name: string; label: string; url: string; note: string }[] = [
  { name: "IBJ（日本結婚相談所連盟）", label: "お見合いと交際のルール＆マナー・よくある質問・お見合いの仕組みと流れ", url: "https://www.ibjapan.com/success/manners", note: "3ページとも、不成立の相手への再申し込みについての記載なし" },
  { name: "NNR（日本仲人連盟）", label: "お見合い・交際～ご成婚までの手引き（女性用・男性用）", url: "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf", note: "記載なし（「別日での再設定」はお見合い日程の再設定についての記載）" },
  { name: "日本仲人協会", label: "活動の流れ", url: "https://omiaink.com/member/flow/", note: "記載なし" },
  { name: "TMS（全国結婚相談事業者連盟）", label: "よくある質問", url: "https://www.nakoudonet.com/faq/", note: "記載なし" },
  { name: "naco-do（ナコード）", label: "利用規約（2026年10月22日改定）", url: "https://naco-do.com/tos", note: "記載なし" },
];

const TITLE = "お見合い不成立の相手にもう一度申し込める？自治体・結婚相談所の公式14件を比較";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "お見合いが不成立になった相手に再び申し込めるかを、自治体の結婚支援センター4件と結婚相談所10件の公式FAQ・コラムで確認しました。12件が可能と記載し、不可とした例はありません。待機期間や回数の上限を定めた規定は確認できませんでした。",
  alternates: { canonical: "/knowledge/omiai-saimoushikomi/" },
};

const faqs = [
  {
    q: "お見合いを断られた相手に、もう一度申し込むことはできますか？",
    a: "当サイトが2026年12月24日に確認した公式のよくある質問・コラム14件のうち12件が、再申し込みは可能と記載していました。不可とした例はありませんでした。さっぽろ結婚支援センターとやまぐち結婚応縁センターは「システム上、申し込みができる仕様」と案内し、こうち出会いサポートセンターは可能としたうえで、再度断られる可能性が高いと注記しています。ただし、お相手が「今後もお断り」を選んでいる場合や、真剣交際中の場合は申し込めないことがあります。",
  },
  {
    q: "再申し込みまでに何日あける必要がありますか？",
    a: "待機期間を必須の規定として定めた公式の記載は、当サイトが確認した範囲では見当たりませんでした。IBJ加盟のロックビレッジ婚活サロンは、IBJには経過期間の制約がないとしたうえで、ほかの連盟などでは約30日の経過が必要な場合があると記載しています。目安としては、Bridalチューリップが断られた日から最低1か月、Chida結婚指南処が1〜2か月、ブライダルゼルムが3か月以上をあげています。所属する相談所のルールは担当者にご確認ください。",
  },
  {
    q: "同じ相手に何回まで申し込めますか？",
    a: "回数の上限を定めた規定は、当サイトが確認した範囲では見当たりませんでした。エフティヒアは最大でも3回程度、Chida結婚指南処は2回まで（多くても3回まで）を目安としてあげています。いずれも相談所の考え方であり、システム上の制限ではありません。",
  },
  {
    q: "再申し込みをすると、お相手に以前の申し込みがわかりますか？",
    a: "わかると記載している例があります。柏の葉マリッジは、IBJのシステムでは相談所の画面に「再申し込み者」と表示されると説明しています。ロックビレッジ婚活サロンとエフティヒアも、申し受け履歴やシステムで過去の申し込みがわかると記載しています。こうち出会いサポートセンターでは、お断りされた相手はお相手一覧の下位に並ぶ仕組みです。",
  },
  {
    q: "お見合いの後に自分から断った相手に、もう一度会いたい場合はどうすればよいですか？",
    a: "担当者に相談したうえで、相談所を通して申し出る方法が案内されています。ブライダルゼルムは、お見合い後に自分が断った相手への再チャレンジは、お相手が交際希望だった場合に限ると記載しています。エフティヒアも、お相手から断られている場合に再度の打診を求めることは控えるよう求めています。仮交際を終了した後の復縁については、仮交際の終了の伝え方と復縁のページで各社の記載を整理しています。",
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
  description: "お見合いが不成立になった相手への再申し込みの可否・待機期間・回数・相手側の表示を、自治体の結婚支援センターと結婚相談所各社の公式FAQ・コラムで確認して比較しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-saimoushikomi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "お見合い不成立後の再申し込み", item: "https://mu-su-bi-ba.com/knowledge/omiai-saimoushikomi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const nameCell = "px-4 py-3 text-[#2C2C2C]/75 min-w-[150px]";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const inLink = "text-[#A08447] underline";

export default function KnowledgeOmiaiSaimoushikomi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "お見合い不成立後の再申し込み" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（各公式サイトのよくある質問・コラムを同日に確認。停止中の2センターは保存版で確認。件数の集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />お見合いが不成立になった相手にも、多くの場合は再び申し込めます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが確認した公式の記載<strong>14件</strong>（自治体の結婚支援センター4件・結婚相談所10件）のうち、<strong>12件</strong>が再申し込みは可能と記載していました。不可とした例は<strong>0件</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>待機期間や回数の上限を<strong>必須の規定</strong>として定めた記載は確認できませんでした。目安としては「最低1か月」「1〜2か月」「3か月以上」、回数は「2〜3回まで」をあげる相談所があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>再申し込みは相手側にわかる仕組みです。IBJのシステムでは相談所の画面に<strong>「再申し込み者」</strong>と表示されるとの記載があります。札幌・石川・山口の結婚支援センターでは、断る側が<strong>「今後もお断り」</strong>を選ぶと、以後の申し込みを受けない意思を示せます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ・NNR・日本仲人協会・TMSの公開ページには、再申し込みについての記載はありませんでした。所属する相談所のルールは担当者にご確認ください。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">「お見合い不成立」の3つのパターン</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>このページでは、次の3つをまとめて「お見合い不成立」として扱います。公式の記載が、どのパターンについてのものかが異なるためです。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>申し込みを断られた（または回答期限切れ）</strong>：自分の申し込みに、お相手が「お断り」と回答した場合や、期限内に回答がなく自動で見送りになった場合です。さっぽろ結婚支援センターは回答期限を申し込みがあった日から7日以内とし、期限を過ぎると自動見送りになると案内しています。</li>
              <li><strong>申し込みを自分が断った</strong>：お相手からの申し込みを自分が断った後で、自分から申し込みたくなった場合です。</li>
              <li><strong>お見合い後に断った・断られた</strong>：お見合いをした後に、どちらかが交際に進まないと回答した場合です。</li>
            </ul>
            <p>
              仮交際に進んだ後に交際を終了した相手との復縁は、<Link href="/knowledge/kari-kousai-shuryo/" className={inLink}>仮交際の終了の伝え方と復縁</Link>のページで扱っています。お見合い後の返事の期限は<Link href="/knowledge/omiai-kekka/" className={inLink}>お見合いの結果と返事の期限</Link>、申し込み件数の上限は<Link href="/knowledge/omiai-moshikomi/" className={inLink}>お見合いの申し込み</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SAPPORO_FAQ_URL} {...ext}>さっぽろ結婚支援センター「よくある質問」</a>、<a href={SAPPORO_MANUAL_URL} {...ext}>同「活動開始までの手順と活動の進め方」（PDF）</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">再申し込みのルール比較（公式の記載14件）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>自治体の結婚支援センターのよくある質問と、結婚相談所の公式FAQ・公式コラムで、再申し込みについて記載があったものを原文の内容に沿って整理しました。公式に記載がない項目は「記載なし」としています。相談所のコラムに書かれた期間や回数は、各相談所の考え方（目安）であり、連盟の規定ではありません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1100px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>運営・相談所</th>
                    <th className={th}>再申し込みの可否</th>
                    <th className={th}>待機期間</th>
                    <th className={th}>回数制限</th>
                    <th className={th}>相手側の表示・断る側の選択肢</th>
                    <th className={th}>交際終了後（復縁）との違い</th>
                    <th className={th}>確認した文書</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={nameCell}>{r.name}<span className="block text-xs text-[#8B8580] mt-1">{r.kind}</span></td>
                      <td className={cell}><strong>{r.reapply}</strong></td>
                      <td className={cell}>{r.wait}</td>
                      <td className={cell}>{r.count}</td>
                      <td className={cell}>{r.display}</td>
                      <td className={cell}>{r.after}</td>
                      <td className={td}><a href={r.url} {...ext}>{r.doc}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              14件のうち12件が再申し込みを可能と記載し、デュオブライダルは「相談所や連盟のルールによって異なる」、婚活サロンベルズは真剣交際中の相手には申し込めない仕組みを説明していました。待機期間について、ロックビレッジ婚活サロンは「IBJの場合は経過期限の制約はない」としたうえで、ほかの連盟などでは約30日の経過が必要な場合があると記載していますが、どの連盟かは書かれていません。当サイトでも、約30日を定めた連盟の公式文書は確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ（いずれも{CHECKED}確認）。こうち出会いサポートセンターとやまぐち結婚応縁センターは、同日時点でサイトがメンテナンス中のため、インターネットアーカイブの保存版（高知 2026年8月10日・山口 2025年12月14日）で確認しました。件数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">自治体の結婚支援センターの仕組み</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>自治体の結婚支援センターは、再申し込みを受ける側の扱いを、よくある質問で具体的に案内しています。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>さっぽろ結婚支援センター</strong>：以前申し込みを断った相手、お見合いをした相手、お友だち交際を解消した相手から再び申し込みがあった場合について、システム上は申し込みができる仕様とし、今後の申し込みを希望しない場合は「今後もお断り」ボタンを選ぶよう案内しています。</li>
              <li><strong>いしかわ縁結びマッチング</strong>：お断りの方法を2通りとし、「今回はお断わりする」場合は次回も申し込みが可能、「今後もお断わりする」場合はお相手から検索されなくなると説明しています。回答期間は申し込み日を含む4日間です。</li>
              <li><strong>こうち出会いサポートセンター</strong>：お引合せを断られた方にもう一度申し込むことは可能としつつ、再度断られる可能性が高いと注記しています。お断りされた場合はお相手一覧の下位に並びますが、同時に申し込みを受けてほかの方を優先したことによるお断りであれば下位には並ばないため、再度の申し込みも有効としています。</li>
              <li><strong>やまぐち結婚応縁センター</strong>：札幌と同じく、システム上は申し込みができる仕様で「今後もお断り」ボタンがあると案内しています。また、自分が「お断りする」と回答した後に「お受けする」へ変更することはできませんが、次回閲覧時に自分から申し込むことはできるとしています。</li>
            </ul>
            <p>
              4センターとも、再申し込みまでの待機期間や回数の上限は記載していませんでした。なお、2026年12月24日時点で、こうち出会いサポートセンター（2026年12月8日から全サービスを一時停止）とやまぐち結婚応縁センターは、システムを停止しています。いしかわ結婚支援センターも「あいきゅん」システムを緊急メンテナンスで停止していますが、縁結びマッチングがこの停止の対象かどうかは告知からは確認できませんでした。利用できる時期は各センターの告知でご確認ください。自治体の結婚支援サービスの概要は、<Link href="/knowledge/ai-konkatsu-jichitai/" className={inLink}>自治体のAI婚活</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SAPPORO_FAQ_URL} {...ext}>さっぽろ結婚支援センター「よくある質問」</a>、<a href={ISHIKAWA_FAQ_URL} {...ext}>いしかわ結婚支援センター「よくいただく質問」</a>、<a href={KOCHI_FAQ_WB_URL} {...ext}>こうち出会いサポートセンター「よくあるご質問」（保存版）</a>、<a href={YAMAGUCHI_FAQ_WB_URL} {...ext}>やまぐち結婚応縁センター「よくあるご質問」（保存版）</a>、<a href={KOCHI_STOP_URL} {...ext}>高知県「『こうちで恋しよ!!応援サイト』の一時停止について」</a>（2026年12月17日更新）、<a href={YAMAGUCHI_STOP_URL} {...ext}>山口県「やまぐち結婚応援センター　システム停止のお知らせ」</a>（2026年12月18日更新）、<a href={ISHIKAWA_STOP_URL} {...ext}>いしかわ結婚支援センター「【重要】あいきゅんシステム（「いしかわ縁結びイベント」・「いしかわ縁結びマッチング」・「縁結びistによるお見合い」）の停止について」（2026年12月25日更新）</a>（いずれも{CHECKED}確認。石川の告知は2026年12月26日に確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">再申し込みは相手側にどう表示されるか</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>14件のうち8件が、相手側の表示や、断る側が選べる対応について記載していました。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>以前の申し込みがわかる</strong>：柏の葉マリッジは、IBJのシステムで再申し込みをすると、相談所の画面に「再申し込み者」と表示され、双方の相談所が一度断った履歴を認識したうえで対応すると説明しています。ロックビレッジ婚活サロンは申し受け履歴から、エフティヒアはシステムで、過去の申し込みがわかると記載しています。</li>
              <li><strong>一覧の並び順に反映される</strong>：こうち出会いサポートセンターでは、お断りされた相手はお相手一覧の下位に並びます。</li>
              <li><strong>今後の申し込みを止められる</strong>：札幌・石川・山口の3センターには「今後もお断り」の選択肢があります。石川では、これを選ばれるとお相手から検索されなくなります。</li>
              <li><strong>真剣交際中は申し込めない</strong>：婚活サロンベルズは、TMSでは真剣交際に進むと他の異性からプロフィールを閲覧できなくなり、申し込めない状態になると説明しています。</li>
            </ul>
            <p>
              このため、再申し込みはお相手と双方の相談所に、以前の経緯を踏まえて受け止められます。柏の葉マリッジとロックビレッジ婚活サロンは、担当者を通して、前回の経緯と現在の気持ちを伝えたうえで申し込むよう案内しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MORITO_URL} {...ext}>柏の葉マリッジ「【お見合い再申し込み】『一度断った相手』にもう一度申し込みしたい時に知っておきたいこと」</a>、<a href={RV_URL} {...ext}>ロックビレッジ婚活サロン「結婚相談所で一度お断りした方に、再度復縁を申し出ることはできるのか？」</a>、<a href={EFTIXA_URL} {...ext}>エフティヒア「お見合い、一度振られても再チャレンジはアリ？」</a>、<a href={BELLS_URL} {...ext}>婚活サロンベルズ「【お見合いの申し込み】断られた相手に再度申し込むことはあり？」</a>、ほか表内の各公式ページ（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お見合い後のお断りと交際終了後では扱いが異なります</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              申し込みの段階で不成立になった場合と比べて、お見合いをした後や交際を終了した後の再申し込みについては、条件を付けている例があります。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>ブライダルゼルム</strong>：お見合い後に自分が断った相手への再チャレンジは可能としつつ、「お相手がお見合い後に交際希望だった場合に限ります」と記載しています。同社の2019年のコラムでも、当時のお見合いの返事ですでにお相手からお断りされている場合は、再会は難しいとしています。</li>
              <li><strong>エフティヒア</strong>：お見合い後に自分が断り、相手は交際希望だった場合は、お相手の相談所に打診できるとしています。一方、交際終了後に事前連絡なく申し込まれた場合は、本人に取り次がずに断ると記載し、処理は相談所によって異なると注記しています。</li>
              <li><strong>さっぽろ結婚支援センター・やまぐち結婚応縁センター</strong>：お見合いをした相手や、お友だち交際（期間）を解消した相手からの申し込みも、申し込みを断った相手と同じ項目で「システム上可能な仕様」と案内しています。</li>
            </ul>
            <p>
              仮交際を終了した相手との復縁については、規約で可否を定めた例は確認できず、各社のコラムでの説明にとどまります。詳しくは<Link href="/knowledge/kari-kousai-shuryo/" className={inLink}>仮交際の終了の伝え方と復縁</Link>のページをご覧ください。ロックビレッジ婚活サロンは、一度破局したお相手に直接連絡することは結婚相談所のルールで禁じられていると説明しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ZELM_AFTER_URL} {...ext}>ブライダルゼルム「『お断りしたけれど、やっぱり……』お見合いのお返事を覆したい場合に大切な3つのポイント」</a>（2026年6月18日）、<a href={ZELM_2019_URL} {...ext}>同「お見合いで一度お断りしたお相手と再度お見合いをする場合のポイント・注意点」</a>（2019年2月22日）、<a href={EFTIXA_URL} {...ext}>エフティヒア「お見合い、一度振られても再チャレンジはアリ？」</a>、<a href={RV_URL} {...ext}>ロックビレッジ婚活サロンのコラム</a>、<a href={SAPPORO_FAQ_URL} {...ext}>さっぽろ結婚支援センター「よくある質問」</a>、<a href={YAMAGUCHI_FAQ_WB_URL} {...ext}>やまぐち結婚応縁センター「よくあるご質問」（保存版）</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">確認できなかった情報</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              次の連盟・サービスは、公開ページや規約を確認しましたが、不成立になった相手への再申し込みについての記載を確認できませんでした。会員向けのシステムや資料で定められている可能性があるため、「制限がない」という意味ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・サービス</th><th className={th}>確認した文書</th><th className={th}>結果</th></tr></thead>
                <tbody>
                  {noneRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={nameCell}>{r.name}</td><td className={td}><a href={r.url} {...ext}>{r.label}</a></td><td className={cell}>{r.note}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li>IBJの会員システムで、再申し込みに待機期間や回数の制限があるかどうか（IBJの公開ページに記載なし。上記の表は加盟相談所の記載によるもの）</li>
              <li>ロックビレッジ婚活サロンが記載する「約30日の経過が必要な場合がある」連盟の名称と、その規定の原文</li>
              <li>相談所に届いた再申し込みを、お相手本人に取り次ぐかどうかの基準（エフティヒアは自社の処理を記載していますが、相談所によって異なるとしています）</li>
              <li>エン婚活エージェントの規約・コラム（同日時点で、公式サイトに不正アクセスへの対応によるサービス一時停止の告知のみが表示され、確認できませんでした）</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ（いずれも{CHECKED}確認）。naco-doの利用規約はJavaScriptで表示されるページのため、ブラウザで表示した内容を確認しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">再申し込みの前に担当者へ確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトでは、再申し込みの前に担当者へ次の点を確認することをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>所属する相談所・連盟のシステムで、同じ相手への再申し込みに期間や回数の制限があるか</li>
              <li>前回の不成立が、お相手の「お断り」によるものか、回答期限切れ（自動見送り）によるものか</li>
              <li>お見合い後のお断りだった場合、お相手の当時の返事が交際希望だったかどうか</li>
              <li>再申し込みの際に、担当者から先方の相談所へ事情を伝えてもらえるか</li>
            </ul>
            <p>
              申し込みの段階での返事の期限は<Link href="/knowledge/omiai-kekka/" className={inLink}>お見合いの結果と返事の期限</Link>、成立したお見合いを取り消す場合の費用は<Link href="/knowledge/omiai-cancel/" className={inLink}>お見合いのキャンセル料</Link>、連盟ごとの仕組みの違いは<Link href="/knowledge/renmei/" className={inLink}>結婚相談所の連盟</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、ルールは各社の公式サイトと担当者の案内でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/omiai-kekka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの結果と返事の期限</Link>
            <Link href="/knowledge/omiai-moshikomi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの申し込み</Link>
            <Link href="/knowledge/kari-kousai-shuryo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際の終了の伝え方と復縁</Link>
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自治体のAI婚活</Link>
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

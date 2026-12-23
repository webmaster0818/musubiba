import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { feeOf, yen } from "@/data/fees";

// 結婚相談所の掛け持ち（複数の相談所への同時入会）の可否と、真剣交際に入ったときの他社の扱いについて、
// 当サイトのレビュー対象24社と連盟の公式サイト（規約・よくある質問・料金ページ・公式コラム）を 2026-12-24 に当サイトが直接取得して確認したもの（推測で埋めていない）。
//
// ■ 24社の内訳（8＋2＋3＋11＝24。okRows・condRows・guideRows・noneRows の件数。行を変えたら title・本文の数も直す）
// ・可能と案内（okRows 8社）：よくある質問で明記＝東京フォリパートナー https://folli.jp/faq/ 、ウェルスマ https://www.wealsma.com/faq/
//   公式コラムで案内＝ムスベル https://www.musbell.co.jp/blog/carrying/ （2023.10.31）、リングベル https://ringbell-marriage.com/column/konkatsu_column/48 （2026/2/4）、
//   パートナーエージェント https://www.p-a.jp/word/2023/01-03/ 、サンマリエ https://www.sunmarie.co.jp/blog/konkatsu-blog-190712-4/ （最終更新 2026/4/14）、
//   naco-do https://naco-do.com/blog/marriage_agency/hanging-out-with-a-marriage-counselor/ （最終更新 2026年2月4日）、Bridalチューリップ https://bridal-tulip.info/wp/?p=12578 （2022-04-16）
// ・入会の条件に関する記載（condRows 2社）：ベルロード https://online.bell-road.com/sitsu/ 、セブン https://seven-007.net/price/ 〈入会資格〉
// ・注意点の案内のみ（guideRows 3社）：P!っと縁結び https://pi-enmusubi.pipjapan.co.jp/column/421 、FIORE https://www.total-marriage.com/column/10602/ （2025年2月3日）、
//   エン婚活エージェント https://en-konkatsu.com/column/35574/ （公式は 503 メンテナンス中。Internet Archive 2026-06-10 保存版で確認）
// ・確認できず（noneRows 11社）
// ・naco-do 利用規約 https://naco-do.com/tos 第2条(3)・第13条・第22条4項（2026年10月22日改定。JavaScript描画のため headless で取得）
// ・エン婚活エージェント 会員規約 https://en-konkatsu.com/rule/ 第25条（2026年7月1日改定。2026-11-17 保存版で確認）
// ■ 連盟
// ・IBJ コラム https://www.ibjapan.com/marriage/p_6093/ （投稿日 2019/04/24）、https://www.ibjapan.com/marriage/p_7720/ 、ルール＆マナー https://www.ibjapan.com/success/manners
// ・日本仲人協会 https://omiaink.com/member/faq/ 、NNR 手引き https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf
// ・TMS https://www.nakoudonet.com/faq/ 、BIU https://www.biu.jp/ 、NNR https://www.nakodo.co.jp/nakodo/faq は掛け持ちの記載なし
// ■ 費用（scripts/cost.py・combo.csv）：入会時の費用＋月会費×12＋成婚料。金額は data/fees.ts から表示し、2026-12-24 に公式と一致を確認
//   ウェルスマ https://www.wealsma.com/plan-2/ 、naco-do https://naco-do.com/price （料金画像の代替テキスト）、ヒーローマリッジ https://heromarriage.jp/newplan/
// ■ 他社での成婚と成婚料：ヒーローマリッジ https://heromarriage.jp/faq/ 、マーズカフェ https://marzcafe.com/qa/ 、マリッジプロ https://prop-p.com/price/
// ■ 確認できなかったもの：ツヴァイは公式サイトが 403。IBJメンバーズの掛け持ちのコラム（/blog/p_4216.html）は 404。スマリッジはサービス停止中（規約は閲覧可）。

const CHECKED = "2026年12月24日";
const FOLLI_FAQ_URL = "https://folli.jp/faq/";
const WEALSMA_FAQ_URL = "https://www.wealsma.com/faq/";
const WEALSMA_GUIDE_URL = "https://www.wealsma.com/basic/15532/";
const WEALSMA_PLAN_URL = "https://www.wealsma.com/plan-2/";
const MUSBELL_URL = "https://www.musbell.co.jp/blog/carrying/";
const RINGBELL_URL = "https://ringbell-marriage.com/column/konkatsu_column/48";
const RINGBELL_TERMS_URL = "https://ringbell-marriage.com/terms";
const PA_URL = "https://www.p-a.jp/word/2023/01-03/";
const SUN_URL = "https://www.sunmarie.co.jp/blog/konkatsu-blog-190712-4/";
const NACO_URL = "https://naco-do.com/blog/marriage_agency/hanging-out-with-a-marriage-counselor/";
const NACO_TOS_URL = "https://naco-do.com/tos";
const NACO_PRICE_URL = "https://naco-do.com/price";
const TULIP_URL = "https://bridal-tulip.info/wp/?p=12578";
const BELL_URL = "https://online.bell-road.com/sitsu/";
const SEVEN_URL = "https://seven-007.net/price/";
const PITTO_URL = "https://pi-enmusubi.pipjapan.co.jp/column/421";
const FIORE_URL = "https://www.total-marriage.com/column/10602/";
const EN_COLUMN_ARCHIVE = "https://web.archive.org/web/20260610223142/https://en-konkatsu.com/column/35574/";
const EN_RULE_ARCHIVE = "https://web.archive.org/web/20261117171223/https://en-konkatsu.com/rule/";
const IBJ_HEIYOU_URL = "https://www.ibjapan.com/marriage/p_6093/";
const IBJ_SHINKEN_URL = "https://www.ibjapan.com/marriage/p_7720/";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const NAKOUDO_FAQ_URL = "https://omiaink.com/member/faq/";
const NNR_PDF_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";
const HERO_FAQ_URL = "https://heromarriage.jp/faq/";
const HERO_PLAN_URL = "https://heromarriage.jp/newplan/";
const HERO_GUIDE_URL = "https://heromarriage.jp/usage-guide8/";
const MARZ_QA_URL = "https://marzcafe.com/qa/";
const PROPP_URL = "https://prop-p.com/price/";
const NIKO_FAQ_URL = "https://www.niko-bridal.jp/faq";
const OTAKA_URL = "https://n-otakanomori.com/price/";

type Row = { name: string; quote: string; doc: string; url: string };

const okRows: Row[] = [
  { name: "東京フォリパートナー", quote: "「可能です。」（他の結婚相談所・アプリとの並行利用について）。希望する場合は事前に相談するよう案内", doc: "よくある質問", url: FOLLI_FAQ_URL },
  { name: "ウェルスマ", quote: "「掛け持ちは可能です。実際IBJ連盟以外の相談所と並行して活動されている方もいらっしゃいます。」", doc: "よくあるご質問", url: WEALSMA_FAQ_URL },
  { name: "ムスベル", quote: "「結婚相談所の掛け持ちは可能です。」", doc: "公式コラム（2023年10月31日）", url: MUSBELL_URL },
  { name: "リングベル", quote: "「ルール上全く問題ありません」。制限している相談所もあるため、規約の確認は必須と説明", doc: "公式コラム（2026年2月4日）", url: RINGBELL_URL },
  { name: "パートナーエージェント", quote: "「ルール上特に問題ありません」", doc: "公式コラム", url: PA_URL },
  { name: "サンマリエ", quote: "「多くの相談所で掛け持ちは禁止されていません」", doc: "公式コラム（2026年4月14日更新）", url: SUN_URL },
  { name: "naco-do（ナコード）", quote: "「結論としては掛け持ちは可能です。」各相談所の規約の確認が重要と説明", doc: "公式コラム（2026年2月4日更新）", url: NACO_URL },
  { name: "Bridalチューリップ", quote: "「複数の結婚相談所に入会して併用することは可能です。」", doc: "公式コラム（2022年4月16日）", url: TULIP_URL },
];

const condRows: Row[] = [
  { name: "ベルロード縁結びサポート", quote: "乗り換えについて、入会中の相談所がIBJ加盟の場合は「二重にアカウントが作成されるため、退会後の入会となります」", doc: "よくある質問", url: BELL_URL },
  { name: "セブン結婚相談所", quote: "IBJ・SCRUM所属の会員と交際をしていて（過去も含む）、「その交際をすぐに再開させるつもりの方は入会できません」", doc: "料金・入会資格", url: SEVEN_URL },
];

const guideRows: Row[] = [
  { name: "P!っと縁結び", quote: "「両方の結婚相談所に掛け持ちすることを伝えましょう」", doc: "公式コラム（2024年9月）", url: PITTO_URL },
  { name: "FIORE（フィオーレ）", quote: "契約書や利用規約に「“掛け持ち禁止”の文言がないかを確認しましょう」", doc: "公式コラム（2025年2月3日）", url: FIORE_URL },
  { name: "エン婚活エージェント", quote: "加盟連盟が重ならないようにすることと、両方の相談所へ事前に伝えることを案内", doc: "公式コラム（2026年6月10日の保存版）", url: EN_COLUMN_ARCHIVE },
];

const noneNames = [
  "ツヴァイ（公式サイトを閲覧できず）",
  "オーネット",
  "IBJメンバーズ",
  "スマリッジ",
  "エクセレンス青山",
  "Code For Marriage",
  "nikoブライダル",
  "ヒーローマリッジ",
  "流山おおたかの森の相談所",
  "マーズカフェ",
  "マリッジプロ",
];

const stopRows: Row[] = [
  { name: "ウェルスマ", quote: "お見合いの申込中・成立済みの扱いは記載なし。休会は3か月×2回まで、月2,200円", doc: "プラン内容", url: WEALSMA_PLAN_URL },
  { name: "リングベル", quote: "交際中は休会不可。お見合い成立・返事待ちがある状態での休会は1件10,000円。休会中は月2,200円", doc: "利用規約 第5条6項", url: RINGBELL_TERMS_URL },
  { name: "東京フォリパートナー", quote: "お見合い成立中・申込中・返答待ちの間は休会不可。その状態での休会は1件10,000円。休会中は月2,200円", doc: "よくある質問", url: FOLLI_FAQ_URL },
  { name: "nikoブライダル", quote: "申込中・お見合い予定あり・交際進行中は原則休会不可。休会中は月2,200円", doc: "よくあるご質問", url: NIKO_FAQ_URL },
  { name: "流山おおたかの森の相談所", quote: "お見合いの予定がある場合・交際中・申込中の案件が未確定の場合は休会不可。休会は1か月で1,100円", doc: "料金", url: OTAKA_URL },
  { name: "エン婚活エージェント", quote: "交際中・真剣交際中の場合は交際中止または終了、進行中のお見合いは全てキャンセル扱い。休会中は月7,150円", doc: "会員規約 第25条（2026年11月17日の保存版）", url: EN_RULE_ARCHIVE },
  { name: "naco-do", quote: "コネクトシップ経由で申し込み、相手の回答を待っている案件は、休会・退会時に1件2,000円", doc: "利用規約 第13条", url: NACO_TOS_URL },
  { name: "セブン結婚相談所", quote: "休会制度なし。進行中の案件がなくなれば退会可。退会・成婚退会の手数料1,800円", doc: "料金", url: SEVEN_URL },
];

const TOTAL = okRows.length + condRows.length + guideRows.length + noneNames.length;

const w = feeOf("wellsma");
const n = feeOf("naco-do");
const h = feeOf("hero-marriage");
/** 入会時の費用＋月会費×12（成婚料を除く） */
const base = (f: typeof w) => (f.initial ?? 0) + (f.monthly ?? 0) * 12;
const wFee = w.success ?? 0;
const nFee = n.success ?? 0;
const hFee = h.success ?? 0;
const wnBoth = base(w) + wFee + base(n) + nFee;
const wnOne = base(w) + base(n);
const hnBoth = base(h) + hFee + base(n) + nFee;
const hnOne = base(h) + base(n);
const REST = 2200;
const wnRest = (w.initial ?? 0) + (w.monthly ?? 0) * 9 + REST * 3 + base(n);

const costRows = [
  { name: "ウェルスマ（マイペースプラン）", f: w, url: WEALSMA_PLAN_URL },
  { name: "naco-do（シンプルプラン）", f: n, url: NACO_PRICE_URL },
  { name: "ヒーローマリッジ（男性専門・ライトプラン）", f: h, url: HERO_PLAN_URL },
];

const TITLE = "結婚相談所の掛け持ちは可能？24社中8社が「可能」と案内、真剣交際に入ったときの他社の扱いと費用";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "結婚相談所の掛け持ちの可否を、24社とIBJなどの公式サイトで確認しました。8社が可能と案内する一方、同じ連盟では先に退会を求める例があります。真剣交際に入ったときの他社の休会・退会のルールと、2社に入会した場合の1年総額も紹介します。",
  alternates: { canonical: "/knowledge/kakemochi/" },
};

const faqs = [
  {
    q: "結婚相談所を2社掛け持ちしてもよいですか？",
    a: `当サイトが${CHECKED}に24社の公式サイトを確認したところ、8社が掛け持ちは可能と案内していました。このうち、よくある質問で自社の扱いとして答えているのは東京フォリパートナーとウェルスマの2社で、6社は公式コラムでの説明です。掛け持ちを制限する相談所もあると説明する公式コラムもあるため、両方の契約書・会員規約をご確認ください。`,
  },
  {
    q: "片方の相談所で真剣交際に入ったら、もう片方はどうすればよいですか？",
    a: "リングベルは、他社を含めたお見合いや新規申し込みをすべて停止するのが一般的なマナーでありルールだと説明しています。ウェルスマは、真剣交際に進む前にもう一方の相談所で新しい申し込みを止め、成立済みのお見合いや仮交際の終え方を担当者と決めるよう案内しています。そのうえで、もう一方は休会または退会の手続きをします。",
  },
  {
    q: "同じIBJ加盟の相談所を掛け持ちできますか？",
    a: "扱いは相談所によって異なります。ベルロード縁結びサポートは、入会中の相談所がIBJに加盟している場合は二重にアカウントが作成されるため、退会後の入会になると案内しています。東京フォリパートナーは並行利用を可能としたうえで、同じ連盟では交際中の相手に別の相談所のプロフィールを見つけられる場合があるとして、事前の相談を勧めています。IBJの公開ページでは、重複登録を禁止する規定は確認できませんでした。",
  },
  {
    q: "掛け持ちしていて成婚したら、成婚料は両方に支払いますか？",
    a: "契約によって異なります。ヒーローマリッジは、自社のサポート以外で成婚した場合は成婚退会費の支払いは不要と明記しています。マーズカフェも、成婚料は相談所内の出会いにのみ発生すると案内しています。一方、フィオーレの公式コラムは、成婚料が重複して発生する場合があるとして、契約時に発生条件を確認するよう勧めています。",
  },
  {
    q: "掛け持ちしていることは相談所に伝えるべきですか？",
    a: "P!っと縁結び、ムスベル、エン婚活エージェントの公式コラムは、相談所へ伝えることを勧めています。サンマリエの公式コラムは、伝えなくても規約違反にはならないとしながら、日程の重複を防ぐためにも共有を勧めています。申告の義務があるかどうかは、契約書・会員規約でご確認ください。",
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
  description: "結婚相談所の掛け持ちの可否、真剣交際に入ったときの他社の扱い、2社に入会した場合の1年総額を、24社と連盟の公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kakemochi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚相談所の掛け持ち", item: "https://mu-su-bi-ba.com/knowledge/kakemochi/" },
  ],
};

const H2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const H3 = "text-base font-medium text-[#2C2C2C] pt-2";
const BODY = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const NOTE = "text-xs text-[#2C2C2C]/55";
const LINK = "text-[#A08447] underline";
const PILL = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const nameTd = "px-4 py-3 text-[#2C2C2C]/75 min-w-[150px]";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

function RuleTable({ rows, head }: { rows: Row[]; head: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[700px] text-sm border border-[#E5DCCF]">
        <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>{head}</th><th className={th}>確認した文書</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={nameTd}>{r.name}</td><td className={td}>{r.quote}</td><td className="px-4 py-3 text-[#2C2C2C]/75 min-w-[160px]"><a href={r.url} {...ext}>{r.doc}</a></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function KnowledgeKakemochi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚相談所の掛け持ち" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所の掛け持ちは可能？真剣交際に入ったときの他社の扱いと費用
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（掛け持ちの可否・休会の条件・料金は、同日に各社と連盟の公式サイトで確認。社数の集計と総額の計算は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />掛け持ちを可能とする相談所はありますが、真剣交際に入ったら1社に絞ります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが確認した{TOTAL}社のうち、<strong>{okRows.length}社が掛け持ちは可能と案内</strong>していました。よくある質問で自社の扱いとして答えているのは、東京フォリパートナーとウェルスマの2社です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>同じ連盟の相談所どうし</strong>では扱いが分かれます。ベルロード縁結びサポートは、IBJ加盟の相談所に入会中の場合、退会後の入会になると案内しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>真剣交際に入ったら、<strong>もう一方の相談所のお見合い・仮交際・新規の申し込みも終了</strong>し、休会または退会の手続きをします。リングベルとウェルスマが、他社の活動の止め方を公式コラムで説明しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>ウェルスマとnaco-doに1年間入会した場合の費用は、両社の成婚料を含めて<strong>{yen(wnBoth)}</strong>です（税込・当サイトによる計算）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={H2}>掛け持ちの可否：24社の公式記載</h2>
          <div className={BODY}>
            <p>
              レビュー対象の{TOTAL}社について、公式サイトの規約・よくある質問・料金ページ・公式コラムに、ほかの結婚相談所との同時入会に関する記載があるかを確認しました。内訳は、可能と案内{okRows.length}社、入会の条件に関する記載{condRows.length}社、注意点の案内のみ{guideRows.length}社、記載を確認できなかった社{noneNames.length}社です。
            </p>
            <h3 className={H3}>掛け持ちは可能と案内している{okRows.length}社</h3>
            <RuleTable rows={okRows} head="公式の記載" />
            <p>
              公式コラムの6社は、結婚相談所全般についての説明を含みます。自社の会員規約の条文として示されたものではないため、入会前に担当者へご確認ください。
            </p>
            <h3 className={H3}>入会の条件に関する記載がある{condRows.length}社</h3>
            <RuleTable rows={condRows} head="公式の記載" />
            <h3 className={H3}>注意点のみ案内している{guideRows.length}社</h3>
            <RuleTable rows={guideRows} head="公式の記載" />
            <h3 className={H3}>記載を確認できなかった{noneNames.length}社</h3>
            <p>
              {noneNames.join("、")}の{noneNames.length}社は、掛け持ちの可否に関する記載を確認できませんでした。「禁止していない」という意味ではないため、契約書・会員規約でご確認ください。
            </p>
            <h3 className={H3}>規約に「重複登録」の条文がある例</h3>
            <p>
              naco-doの利用規約 第22条4項は、「会員が外部サービスにアカウントを作成していた場合、重複での登録はできないものとします」と定めています。第2条では「外部サービス等」を「当社以外が提供するSNS等のサービス」と定義しており、ほかの結婚相談所の会員登録が含まれるかどうかは条文からは判断できません。公式コラムでは掛け持ちを可能と説明しているため、ほかの相談所に入会中の場合は、申し込み前に確認することをおすすめします。
            </p>
            <p className={NOTE}>出典：表内の各公式ページ、<a href={NACO_TOS_URL} {...ext}>naco-do 利用規約</a>（2026年10月22日改定）。いずれも{CHECKED}確認。エン婚活エージェントは公式サイトがメンテナンス中のため、Internet Archiveの保存版で確認しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>同じ連盟の相談所どうしと、別の連盟の相談所の違い</h2>
          <div className={BODY}>
            <p>
              結婚相談所の多くは連盟に加盟し、会員情報を共有しています。連盟が同じかどうかで、出会える相手の範囲と登録の扱いが変わります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>同じ連盟（例：IBJ加盟の2社）</th><th className={th}>別の連盟（例：IBJ加盟とTMS加盟）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className="px-4 py-3 text-[#2C2C2C]/75 min-w-[110px]">出会える相手</td><td className={td}>IBJは、加盟相談所の会員は今のままでも別の加盟相談所の会員とお見合いができると説明。ウェルスマも、ほかのIBJ加盟相談所と出会える相手は変わらないと説明</td><td className={td}>IBJは、出会いを増やすには「今とは違う連盟の結婚相談所に入る必要があります」と説明</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録の扱い</td><td className={td}>ベルロードは、二重にアカウントが作成されるため退会後の入会と案内。東京フォリパートナーは可能としたうえで、交際中の相手に別の相談所のプロフィールを見つけられ、不信感を持たれる例があると説明</td><td className={td}>ウェルスマは、IBJ以外の連盟の相談所と並行して活動する会員がいると説明</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              IBJの公式コラム（2019年4月24日投稿）は「結婚相談所を併用することは可能です」としながら、なるべく一つの相談所で活動することを勧めています。IBJの公開ページでは、同じ連盟内の重複登録を認めるか禁止するかの規定は確認できませんでした。
            </p>
            <p>
              一つの相談所が複数の連盟に加盟している場合もあります。2社目を選ぶ際は、連盟が重ならないかを確認してください。各社の加盟状況は<Link href="/knowledge/renmei/" className={LINK}>結婚相談所の連盟</Link>のページで紹介しています。
            </p>
            <p className={NOTE}>出典：<a href={IBJ_HEIYOU_URL} {...ext}>IBJ「結婚相談所は併用できる？」</a>、<a href="https://www.wealsma.com/basic/5125/" {...ext}>ウェルスマ「結婚相談所の掛け持ち・複数入会はあり？」</a>、<a href={WEALSMA_FAQ_URL} {...ext}>ウェルスマ「よくあるご質問」</a>、<a href={BELL_URL} {...ext}>ベルロード「よくある質問」</a>、<a href={FOLLI_FAQ_URL} {...ext}>東京フォリパートナー「よくある質問」</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>片方で真剣交際に入ったら、もう片方はどうするか</h2>
          <div className={BODY}>
            <p>
              真剣交際は、お相手を一人に絞り、結婚を前提に交際する段階です（期間やデート回数の目安は<Link href="/knowledge/shinken-kousai/" className={LINK}>真剣交際とは</Link>のページをご覧ください）。掛け持ちしている場合の扱いは、次の3社の公式コラムで確認できました。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>リングベル</strong>：「他社を含めた全ての活動（お見合いや新規申し込み）を停止するのが一般的なマナーであり、ルールです」と説明しています。片方で成婚が決まった場合、もう一方は中途退会になるとも案内しています。</li>
              <li><strong>ウェルスマ</strong>：先にもう一方の相談所で新しい申し込みを止め、成立済みのお見合いや仮交際があれば、いつ、どのようにお断りするかを担当者と決めるよう案内しています。</li>
              <li><strong>ムスベル</strong>：真剣交際をしている相手がいる場合には「掛け持ちをしてはいけません」と説明しています。</li>
            </ul>
            <h3 className={H3}>連盟・相談所の中でのルール</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>IBJ</strong>：真剣交際に移行すると、ほかの会員との交際、紹介、お相手検索はすべて停止となり、決まっているお見合いもキャンセルになります。他社での活動については、このページに記載がありません。</li>
              <li><strong>ヒーローマリッジ</strong>：「他の交際やお見合いはすべて終了し」、結婚に向けた具体的な話を始めると案内しています。</li>
              <li><strong>東京フォリパートナー</strong>：真剣交際中は、ほかの方とのお見合いや重複交際ができなくなります。</li>
              <li><strong>日本仲人協会</strong>：「仮交際」の仕組みがなく、「同時に2名以上の方と交際することは禁止しております」と定めています。交際中に別の方とお見合いをすることは可能です。</li>
            </ul>
            <p>
              ムスベルは、自社の会員が別の結婚相談所で活動していることを確認するのは困難だと説明しています。もう一方の相談所の交際は自動的には終了しないものと考え、ご自身で担当者に連絡してください。
            </p>
            <h3 className={H3}>マッチングアプリも同じ時期に止める</h3>
            <p>
              アプリとの併用は、東京フォリパートナーが可能とし、エクセレンス青山も公式コラムで「アリ」としています。一方、ウェルスマは、相談所で真剣交際に進む前に、ほかの活動をいつ終えるか決めておくよう勧めています。アプリのお断りは相談所が代行しないため、交際の終了を自分で伝えたうえで、退会の手続きをします。
            </p>
            <p className={NOTE}>出典：<a href={RINGBELL_URL} {...ext}>リングベル</a>・<a href={WEALSMA_GUIDE_URL} {...ext}>ウェルスマ</a>・<a href={MUSBELL_URL} {...ext}>ムスベル</a>の掛け持ちに関する公式コラム、<a href={IBJ_SHINKEN_URL} {...ext}>IBJの真剣交際のコラム</a>、<a href={HERO_GUIDE_URL} {...ext}>ヒーローマリッジ「仮交際・真剣交際について」</a>、<a href={FOLLI_FAQ_URL} {...ext}>東京フォリパートナー「よくある質問」</a>、<a href={NAKOUDO_FAQ_URL} {...ext}>日本仲人協会「よくある質問」</a>、<a href="https://www.excellence-aoyama.jp/column/marriage_matchappboth" {...ext}>エクセレンス青山のアプリ併用のコラム</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>もう一方の相談所を休会・退会するときの条件</h2>
          <div className={BODY}>
            <p>
              真剣交際に入った後でもう一方を止めようとしても、お見合いの申し込みや仮交際が残っていると、すぐには休会できない相談所があります。違約金が定められている場合もあるため、真剣交際の申し出をする前に確認しておくと安心です。
            </p>
            <RuleTable rows={stopRows} head="休会・退会の条件（税込）" />
            <p>
              休会の申し出には期限があります。リングベル・東京フォリパートナー・nikoブライダルは開始日の10日前まで、流山おおたかの森とエン婚活エージェントは毎月25日までに申し出ると翌月から休会できます。中途解約の精算方法を含む各社の条件は、<Link href="/knowledge/kaiyaku/" className={LINK}>結婚相談所の解約・休会</Link>のページに掲載しています。
            </p>
            <p className={NOTE}>出典：表内の各公式ページ（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>掛け持ちした場合の費用：2社の1年総額</h2>
          <div className={BODY}>
            <p>
              掛け持ちをすると、入会時の費用と月会費が2社分かかります。連盟が異なる組み合わせとして、IBJ加盟のウェルスマまたはヒーローマリッジと、JBA・コネクトシップ・SCRUMに加盟するnaco-doの例を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所（プラン）</th><th className={th}>入会時の費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {costRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className="px-4 py-3 text-[#2C2C2C]/75 min-w-[180px]"><a href={r.url} {...ext}>{r.name}</a></td><td className={td}>{yen(r.f.initial ?? 0)}</td><td className={td}>{yen(r.f.monthly ?? 0)}</td><td className={td}>{yen(r.f.success ?? 0)}</td><td className={td}><strong>{yen(base(r.f) + (r.f.success ?? 0))}</strong></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className={H3}>例1：ウェルスマとnaco-do</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>両社の成婚料を含む場合：（{yen(w.initial ?? 0)}＋{yen(w.monthly ?? 0)}×12＋{yen(wFee)}）＋（{yen(n.initial ?? 0)}＋{yen(n.monthly ?? 0)}×12＋{yen(nFee)}）＝<strong>{yen(wnBoth)}</strong></li>
              <li>ウェルスマの成婚料がかからない場合：{yen(base(w))}＋{yen(base(n))}＝<strong>{yen(wnOne)}</strong></li>
              <li>さらに、ウェルスマを10か月目から3か月休会した場合：{yen(w.initial ?? 0)}＋{yen(w.monthly ?? 0)}×9＋{yen(REST)}×3＋{yen(base(n))}＝<strong>{yen(wnRest)}</strong></li>
            </ul>
            <p>
              3か月の休会で下がる金額は{yen(wnOne - wnRest)}です。naco-doの紹介で成婚した場合に、ウェルスマの成婚料がかかるかどうかは、公式サイトでは確認できませんでした。2つ目と3つ目は、かからないと仮定した計算です。
            </p>
            <h3 className={H3}>例2：ヒーローマリッジとnaco-do（男性の場合）</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>ヒーローマリッジのサポートで成婚した場合：{yen(base(h))}＋{yen(hFee)}＋{yen(base(n))}＝<strong>{yen(hnBoth)}</strong></li>
              <li>naco-doで成婚した場合：{yen(base(h))}＋{yen(base(n))}＝<strong>{yen(hnOne)}</strong>（ヒーローマリッジは自社のサポート以外での成婚に成婚退会費はかからないと明記）</li>
            </ul>
            <p>
              当サイトが確認した1社の1年総額は、3項目を公表している22社で125,400〜807,400円、中央値は399,200円です。内訳は<Link href="/knowledge/cost/" className={LINK}>結婚相談所の料金相場</Link>をご覧ください。
            </p>
            <p className={NOTE}>※1年総額＝入会時の費用＋月会費×12＋成婚料（税込）。割引・お見合いのキャンセル料・オプション・交際費は含みません。naco-doの成婚お祝い金も差し引いていません。出典：<a href={WEALSMA_PLAN_URL} {...ext}>ウェルスマ</a>、<a href={NACO_PRICE_URL} {...ext}>naco-do</a>、<a href={HERO_PLAN_URL} {...ext}>ヒーローマリッジ</a>の公式料金ページ（{CHECKED}確認）。計算は当サイトによるものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>成婚料は両方で発生するか：契約書で確認する点</h2>
          <div className={BODY}>
            <p>他社で出会った相手と成婚した場合の成婚料について、公式サイトの記載は次のとおりです。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>ヒーローマリッジ</strong>：「弊社のサポート以外でご成婚された場合も、お支払いの必要はありません。」</li>
              <li><strong>マーズカフェ</strong>：「成婚料は相談所内の出会いのみ発生いたします」。相談所外での出会いによる退会では発生しないと回答しています。</li>
              <li><strong>マリッジプロ</strong>：「結婚相談所以外の方との成婚時には発生しません。」ほかの相談所で出会った相手がこれに当たるかは、記載がありません。</li>
              <li><strong>リングベル</strong>：利用規約 第4条で、成婚の相手を「当社会員に限らず当社紹介にかかる他社会員等を含む」と定めています。リングベルの紹介によらない相手の扱いは、条文に明記がありません。</li>
              <li><strong>フィオーレ</strong>：公式コラムで、掛け持ちでは「成婚料が重複して発生する」場合があるとし、片方で成婚が決まったら、もう一方は速やかに退会手続きを行うよう勧めています。</li>
            </ul>
            <p>
              成婚を報告せずに退会した場合の違約金を定めている相談所もあります。リングベルは利用規約 第18条で220,000円、東京フォリパートナーはよくある質問で成婚料相当としています。もう一方の相談所を退会するときは、他社での成婚であることを伝え、費用の有無を書面で確認することをおすすめします。退会した後の結婚については、<Link href="/knowledge/seikonryou-taikaigo/" className={LINK}>退会後の成婚料</Link>のページで解説しています。
            </p>
            <h3 className={H3}>入会前に両方の相談所へ確認する項目</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>ほかの相談所との同時入会を制限する条文と、申告の義務の有無</li>
              <li>同じ連盟に、すでに登録がある場合の扱い</li>
              <li>同じ相手が両方の相談所で紹介された場合に、どちらから申し込むか</li>
              <li>他社で真剣交際に入ったときの報告の期限と、休会・退会の締め日</li>
              <li>残っているお見合いや仮交際を終了するときの違約金</li>
              <li>他社で出会った相手と成婚した場合の成婚料と、退会時の費用</li>
            </ul>
            <p className={NOTE}>出典：<a href={HERO_FAQ_URL} {...ext}>ヒーローマリッジ「よくある質問」</a>、<a href={MARZ_QA_URL} {...ext}>マーズカフェ「Q&A」</a>、<a href={PROPP_URL} {...ext}>マリッジプロ「料金・サポート内容」</a>、<a href={RINGBELL_TERMS_URL} {...ext}>リングベル 利用規約</a>、<a href={FIORE_URL} {...ext}>フィオーレの公式コラム</a>、<a href={FOLLI_FAQ_URL} {...ext}>東京フォリパートナー「よくある質問」</a>（いずれも{CHECKED}確認）。確認する項目は、各社の記載をもとに当サイトが整理したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>確認できなかった情報</h2>
          <div className={BODY}>
            <ul className="list-disc pl-6 space-y-2">
              <li>IBJ・TMS・BIU・NNRの、会員の重複登録に関する規約。TMSとNNRのよくある質問、BIUの公式トップページ、<a href={NNR_PDF_URL} {...ext}>NNRの会員向け手引き</a>、<a href={IBJ_MANNERS_URL} {...ext}>IBJのルール＆マナー</a>には、記載を確認できませんでした。</li>
              <li>日本仲人協会の会員が、ほかの相談所に同時に入会できるかどうか。</li>
              <li>ツヴァイの記載。公式サイトを閲覧できませんでした。</li>
              <li>エン婚活エージェントの現在の公式ページ。メンテナンス中のため、保存版で確認しています。</li>
              <li>掛け持ちをしている会員の割合と、掛け持ちによって成婚しやすくなるかを示す公的な統計。</li>
            </ul>
            <p>
              会員規約を公式サイトで公開していない相談所もあります。このページの記載は{CHECKED}時点のものです。ご契約の前に、契約書面と担当者の説明で最新の内容をご確認ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/shinken-kousai/" className={PILL}>真剣交際とは</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className={PILL}>仮交際中に確認すること</Link>
            <Link href="/knowledge/norikae/" className={PILL}>結婚相談所の乗り換え</Link>
            <Link href="/knowledge/renmei/" className={PILL}>結婚相談所の連盟</Link>
            <Link href="/knowledge/kaiyaku/" className={PILL}>解約・休会の条件</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className={PILL}>退会後の成婚料</Link>
            <Link href="/knowledge/stalker/" className={PILL}>交際終了後のトラブルと相談先</Link>
            <Link href="/compare/" className={PILL}>24社の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>よくある質問</h2>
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

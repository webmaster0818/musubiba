import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// お見合いを女性から申し込めるか・申し込み件数の上限・申し込みから成立までの仕組みを、
// IBJ・NNR（日本仲人連盟）と結婚相談所各社の公式文書（料金ページ・よくある質問・利用規約・会員向け手引き）を
// 2026-12-15 に当サイトが直接取得して確認したもの（推測で埋めていない）。e-Stat の統計表は使用していない。
// ・IBJ結婚みらい研究所「結婚相談所における『真の超モテ層』を解剖」（成婚白書・2026.10.01公開）
//   https://www.ibjapan.jp/mirai-lab/seikon-hakusho/1178/
//   本文：女性の超モテ層の自分からのお見合い申込数 月11.3回・女性全体 月4.7回（約2.4倍）、在籍日数 111日／228日。
//   図「真の超モテ層は、行動量でも積極的」：男性 月間申込数 超モテ層9.0回・全体7.5回、在籍日数140日／273日。
//     注記「月間申込数：活動日数ベース30日換算・中央値」「在籍日数：実際期間を含む中央値」。
//   図「自らのお見合い申込数と成婚率の相関」（1か月あたりの申込数）：
//     女性 5回未満28.8%・5回以上48.0%・10回以上52.2%・15回以上56.5%／男性 35.9%・46.2%・45.7%・45.3%。
//     成婚率＝成婚者÷（成婚者＋通常退会者）。調査対象は IBJ 会員（成婚退会者19,112名）。区分の上限（5回以上が10回未満か）は図に記載なし。
// ・IBJ「データで見るIBJ」https://www.ibjapan.com/ibj/data/ 会員の男女比 女性44.1%・男性55.9%（2026年9月時点）
// ・IBJ「入会から成婚までの流れ」https://www.ibjapan.com/flow/ 〈お見合い申し込み〉「1ヶ月のお見合い申し込み可能数は各結婚相談所のプランにより異なります」、
//   申し込み→お相手の返事を待つ→お見合い成立→日程調整 の4段階
// ・IBJ「お見合いの仕組みと流れ」https://www.ibjapan.com/success/omiai 〈お見合い成立・日程調整までの流れ〉〈当日のお会計〉
// ・IBJ「お見合いと交際のルール＆マナー」https://www.ibjapan.com/success/manners 〈お見合いの申込み〉〈お見合いの申込みへの返事〉〈お見合い成立後の流れ〉
// ・NNR「お見合い・交際～ご成婚までの手引き」女性用 https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf
//   （PDF作成日 2026-10-06）〈お見合い申込み〉〈お見合い場所〉〈終わりに〉。男性用 guidance_male.pdf も同じ回答期限・場所の規定を確認。
// ・申し込み上限：limitRows の url 列（各社の料金ページ・FAQ）。ムスベルの連盟別上限は料金ページの注記※2。
//   naco-do は利用規約 https://naco-do.com/tos 第13条2項・第14条2項（2026-12-15 headless で取得。料金ページはJavaScript描画で件数を取得できず）。
// ・「8社」は limitRows のうち件数を確認できた行の数、「5社」は unknownRows の行数（当サイトが数えた値）。行を変えたら本文の数も直す。
// ・当サイトによる計算：10 ÷ 4.7 ≒ 2.1（確認できた最も少ない上限 月10名 と、IBJ成婚女性の申込数中央値 月4.7回の比）。
//   56.5 ÷ 28.8 ≒ 1.96（IBJ本文の「月5回未満の約2倍」と一致することの確認）。
// ・ゼクシィ縁結びエージェントは zexy-enmusubi.net に 2026-12-15 接続できず、未確認として掲載。

const CHECKED = "2026年12月15日";
const HAKUSHO_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/1178/";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const IBJ_FLOW_URL = "https://www.ibjapan.com/flow/";
const IBJ_OMIAI_URL = "https://www.ibjapan.com/success/omiai";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const NNR_FEMALE_PDF = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";
const NACODO_TOS_URL = "https://naco-do.com/tos";

type LimitRow = {
  name: string;
  /** 1か月に申し込める人数（公式の記載） */
  limit: string;
  note: string;
  doc: string;
  url: string;
};

const limitRows: LimitRow[] = [
  {
    name: "ムスベル",
    limit: "全コース無制限",
    note: "連盟ごとの上限あり（IBJ・TMSは月50名、BIUは月45名、JBUは1回10名まで・回数無制限。地域により例外あり）",
    doc: "料金・コース（注記※2）",
    url: "https://www.musbell.co.jp/price/",
  },
  {
    name: "リングベル",
    limit: "月100件",
    note: "全プラン共通。お見合い料はかからないと記載",
    doc: "よくある質問〈お見合いの回数に制限はありますか？〉・料金",
    url: "https://ringbell-marriage.com/faq",
  },
  {
    name: "ウェルスマ",
    limit: "月30名／60名／100名",
    note: "マイペース30名・サポート60名・プレミアム100名（活動状況に応じて増加も可能と記載）。申し受け人数は無制限",
    doc: "料金プラン",
    url: "https://www.wealsma.com/plan-2/",
  },
  {
    name: "エン婚活エージェント",
    limit: "コネクトシップ月10名＋IBJ online月40名",
    note: "月会費（税込16,500円）に含まれると記載。別に毎月6名以上の紹介あり",
    doc: "よくある質問（Q5・Q61）",
    url: "https://en-konkatsu.com/faq/",
  },
  {
    name: "オーネット",
    limit: "プランにより異なる",
    note: "スタンダードプランは両想いマッチング・会員検索・お手軽お見合い・IBJ会員検索などをあわせて毎月40名以上にアプローチできると記載",
    doc: "よくある質問〈毎月何人のお相手に出会えますか？〉",
    url: "https://onet.co.jp/service/qa/",
  },
  {
    name: "P!っと縁結び",
    limit: "月40名／月20名",
    note: "ベーシックプラン40名・エントリープラン20名",
    doc: "料金プラン",
    url: "https://pi-enmusubi.pipjapan.co.jp/plan",
  },
  {
    name: "パートナーエージェント",
    limit: "検索申込 月24名／月14名",
    note: "コミットメント・コンシェルジュは24名、オンラインは14名。IBJ検索申込はコミットメントが月30名、他の2コースはオプション",
    doc: "コースと料金",
    url: "https://www.p-a.jp/guide/course/",
  },
  {
    name: "サンマリエ",
    limit: "IBJS検索 月10名／20名／30名",
    note: "ベーシック10名・安心セット20名・プレミアムセット30名（料金表の並び順から当サイトが対応づけ）",
    doc: "料金表・コース内容",
    url: "https://www.sunmarie.co.jp/price/",
  },
];

const unknownRows: { name: string; note: string; url: string; label: string }[] = [
  { name: "IBJメンバーズ", note: "料金ページ・よくあるご質問に件数の記載を確認できず", url: "https://www.loungemembers.com/price", label: "料金" },
  { name: "naco-do（ナコード）", note: "料金ページはJavaScript表示のため件数を取得できず。利用規約に「90日以内にJBA、コネクトシップ、SCRUMにて合計60件以上のお見合い申し込み」を全額返金の条件の1つとする記載あり", url: NACODO_TOS_URL, label: "利用規約 第14条" },
  { name: "ツヴァイ", note: "料金ページにIBJ検索で「アプリで検索・お申込」と記載。件数の記載は確認できず", url: "https://www.zwei.com/price/", label: "料金" },
  { name: "日本仲人協会", note: "婚活アドバイザーを通して申し込むと記載。件数の記載は確認できず", url: "https://omiaink.com/member/flow/", label: "活動の流れ" },
  { name: "ゼクシィ縁結びエージェント", note: "公式サイトに接続できず確認できませんでした", url: "", label: "—" },
];

export const metadata: Metadata = {
  title: "お見合いは女性から申し込める？申し込み件数の上限と成立までの流れを公式ルールで確認",
  description:
    "結婚相談所のお見合いは女性からも申し込めます。IBJの成婚白書では、成婚した女性の自分からの申込数は月4.7回（中央値）でした。各社の申し込み上限、申し込み後の取り消し・回答期限・お見合い場所のルールを公式文書で確認しています。",
  alternates: { canonical: "/knowledge/omiai-moshikomi/" },
};

const faqs = [
  {
    q: "結婚相談所のお見合いは、女性から申し込んでもよいですか？",
    a: "申し込めます。IBJ結婚みらい研究所は、成婚した女性会員の自分からのお見合い申込数を月4.7回（中央値）と公表しています。また、NNR（日本仲人連盟）の女性会員向けの手引きにも、お見合いを申し込む際の決まりが記載されています。当サイトが確認した各社の公式ページでは、申し込みの可否や件数の上限を男女で分ける記載はありませんでした。",
  },
  {
    q: "女性からの申し込みは、成婚に影響しますか？",
    a: "IBJ結婚みらい研究所の集計では、女性は自分からの月間申込数が多いほど成婚率が高く、月5回未満で28.8%、月15回以上で56.5%でした。男性は月5回以上で45〜46%台とほぼ横ばいです。ただし、これは申込数と成婚率の関係を示した集計であり、申し込みを増やせば成婚率が上がることを示したものではありません。",
  },
  {
    q: "お見合いの申し込みは月に何件までできますか？",
    a: "IBJは、1か月の申し込み可能数は各結婚相談所のプランによって異なると案内しています。当サイトが2026年12月15日に公式ページで確認した範囲では、月10名（エン婚活エージェントのコネクトシップ検索、サンマリエのベーシック）から月100件（リングベル、ウェルスマのプレミアムプラン）まで幅があり、ムスベルは無制限（連盟ごとの上限あり）としています。",
  },
  {
    q: "申し込んだ後に取り消すことはできますか？",
    a: "IBJは、お見合いの申し込みは自分の都合で取り消すことはできないとしています。NNRの手引きも、申し込みが完了した後はいかなる場合でも取り消しはできないと定めています。naco-doの利用規約では、相手の回答待ちの状態で会員都合により取り消す場合、naco-do内・JBA経由・SCRUM経由では1件につき2,000円の違約金がかかり、コネクトシップ経由は原則不可としています。",
  },
  {
    q: "女性から申し込んだ場合、お見合いの場所やお茶代はどうなりますか？",
    a: "NNRの手引きでは、お見合い場所は原則として申し込みを受けた側の希望に合わせるとしています（双方の承諾があればこの限りではない）。そのため、遠方の方へ申し込む場合は、お相手の地域でお見合いが行われることを想定するよう求めています。お茶代は、IBJ・NNRともに男性が支払うルールとしており、申し込んだ側によって変わるという記載は確認できませんでした。",
  },
  {
    q: "申し込みへの返事はいつ届きますか？",
    a: "NNRの手引きでは、申し込みを受けた側の回答期限を申し込み日時から10日以内とし、可能であれば当日、遅くとも2〜3日以内の回答を勧めています。IBJは「速やかに」返事をするのがマナーとしていますが、日数は公開ページに記載がありませんでした。返事の期限については、お見合いの結果と返事の期限のページでも各社の規定を整理しています。",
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
  headline: "お見合いは女性から申し込める？申し込み件数の上限と成立までの流れを公式ルールで確認",
  description:
    "結婚相談所のお見合いを女性から申し込めるか、1か月の申し込み件数の上限、申し込みから成立・日程調整までの流れを、IBJ・NNRと結婚相談所各社の公式文書で確認して整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-moshikomi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "お見合いの申し込み（女性から）", item: "https://mu-su-bi-ba.com/knowledge/omiai-moshikomi/" },
  ],
};

const rateRows = [
  { band: "5回未満", female: "28.8%", male: "35.9%" },
  { band: "5回以上", female: "48.0%", male: "46.2%" },
  { band: "10回以上", female: "52.2%", male: "45.7%" },
  { band: "15回以上", female: "56.5%", male: "45.3%" },
];

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";

export default function KnowledgeOmiaiMoshikomi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "お見合いの申し込み（女性から）" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          お見合いは女性から申し込める？申し込み件数の上限と成立までの流れを公式ルールで確認
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（同日に IBJ・NNR の公式資料と各社公式サイトの料金ページ・よくある質問・利用規約で確認。社数の集計と比の計算は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結婚相談所のお見合いは、女性からも申し込めます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ結婚みらい研究所によると、IBJで成婚した女性の自分からのお見合い申込数は<strong>月4.7回（中央値）</strong>です。女性からの申し込みは、結婚相談所の活動として一般的に行われています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>同じ集計で、女性の成婚率は月の申込数が5回未満で<strong>28.8%</strong>、15回以上で<strong>56.5%</strong>でした。男性は5回以上で45〜46%台とほぼ横ばいです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>1か月に申し込める人数は相談所とプランで決まり、当サイトが件数を確認できた8社では<strong>月10名〜100件</strong>（ムスベルは無制限）でした。男女で上限を分ける記載は確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>申し込みは<strong>原則として取り消せず</strong>、お相手が承諾すればお見合いが成立します。NNRでは、お見合い場所は原則として<strong>申し込みを受けた側の希望</strong>に合わせると定めています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">女性の申込数と成婚率（IBJ成婚白書）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJ結婚みらい研究所は、2026年10月1日公開の成婚白書で、IBJの成婚退会者19,112名のデータをもとに、自分から送ったお見合い申込数を公表しています。月間申込数は、活動日数を30日に換算した中央値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>自分からの月間申込数（中央値）</th><th className={th}>在籍日数（中央値）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>女性・成婚者全体</td><td className={td}><strong>4.7回</strong></td><td className={td}>228日</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>女性・申し込みを多く受けた層</td><td className={td}>11.3回</td><td className={td}>111日</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>男性・成婚者全体</td><td className={td}>7.5回</td><td className={td}>273日</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>男性・申し込みを多く受けた層</td><td className={td}>9.0回</td><td className={td}>140日</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              「申し込みを多く受けた層」は、IBJが「真の超モテ層」と呼ぶ会員で、活動中に受けた申し込みが女性は月100件以上、男性は月40件以上の成婚者と定義されています。申し込みを多く受ける女性も、自分から月11.3回申し込んでおり、IBJは女性全体の約2.4倍としています。
            </p>
            <p>次の表は、自分からの1か月あたりの申込数と成婚率の関係です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>1か月あたりの申込数</th><th className={th}>女性の成婚率</th><th className={th}>男性の成婚率</th></tr></thead>
                <tbody>
                  {rateRows.map((r) => (
                    <tr key={r.band} className="border-t border-[#E5DCCF]"><td className={td}>{r.band}</td><td className={td}><strong>{r.female}</strong></td><td className={td}>{r.male}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              成婚率は「成婚者 ÷（成婚者＋退会者）」で算出されています（他の連盟を通じた成婚などは除外）。女性は申込数が多い区分ほど成婚率が高く、15回以上（56.5%）は5回未満（28.8%）の約2倍です。一方、男性は5回以上でほぼ横ばいでした。この集計は申込数と成婚率の関係を示したもので、申し込みを増やせば成婚率が上がるという因果関係を示したものではない点にご注意ください。また、区分の上限（「5回以上」が10回未満を指すかなど）は図に記載がありませんでした。
            </p>
            <p>
              なお、IBJ会員の男女比は女性44.1%・男性55.9%（2026年9月時点）と公表されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HAKUSHO_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ結婚みらい研究所「結婚相談所における『真の超モテ層』を解剖」</a>（本文・図「真の超モテ層は、行動量でも積極的」「自らのお見合い申込数と成婚率の相関」）、<a href={IBJ_DATA_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「データで見るIBJ」</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">申し込みから成立・日程調整までの流れ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>IBJは、お見合いは「プロフィールを見てお申し込みをし、お相手から承諾のお返事をいただくことで成立」すると説明しています。流れは次の4段階です。</p>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>申し込み</strong>：会員専用アプリで、気になるお相手のプロフィール画面から申し込みます。仲人型の相談所では、担当者を通して申し込む場合もあります。</li>
              <li><strong>お相手の返事を待つ</strong>：お相手が承諾するか、お断りするかを判断します。</li>
              <li><strong>お見合い成立</strong>：お相手から承諾の返事が届くと成立します。</li>
              <li><strong>日程調整</strong>：双方の相談所の担当者が都合を調整し、日時と場所を決めます。</li>
            </ol>
            <p>申し込みと成立後について、IBJとNNRは次のように定めています。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>取り消し</strong>：IBJは、申し込みは自分の都合で取り消すことはできないとしています。NNRも、申し込み完了後はいかなる場合でも取り消しはできないと定めています。</li>
              <li><strong>承諾されたら必ず会う</strong>：IBJ・NNRともに、お相手から承諾の返事が届いたら必ずお見合いをするルールとしています。</li>
              <li><strong>回答期限</strong>：NNRは、申し込みを受けた側の回答期限を申し込み日時から10日以内とし、可能であれば当日、遅くとも2〜3日以内の回答を勧めています。IBJは「速やかに」返事をするのがマナーとしています。</li>
              <li><strong>成立後の日程</strong>：IBJは成立後1週間以内にお見合い希望日を担当者へ伝えるよう案内しています（実際のお見合い日は原則1か月以内）。NNRも、承諾後1週間以内に日程を確定させ、実施日は成立日から1か月以内を目安としています。</li>
              <li><strong>スケジュール</strong>：IBJは、1か月以内にお見合いできる予定が空いていない場合は、申し込みも承諾も控えるよう求めています。</li>
            </ul>
            <p>
              お見合い後の結果報告と、申し込みへの返事の期限は<Link href="/knowledge/omiai-kekka/" className={linkCls}>お見合いの結果と返事の期限</Link>、成立後に取り消す場合の費用は<Link href="/knowledge/omiai-cancel/" className={linkCls}>お見合いのキャンセル料</Link>のページで、各社の規定を比較しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_FLOW_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「入会から成婚までの流れ」</a>、<a href={IBJ_OMIAI_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いの仕組みと流れ」</a>、<a href={IBJ_MANNERS_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いと交際のルール＆マナー」</a>〈お見合いの申込み〉〈お見合いの申込みへの返事〉〈お見合い成立後の流れ〉、<a href={NNR_FEMALE_PDF} target="_blank" rel="noopener noreferrer" className="underline">NNR「お見合い・交際～ご成婚までの手引き」（女性用・PDF）</a>〈お見合い申込み〉（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">1か月に申し込める人数（公式で件数を確認できた8社）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>IBJは「1ヶ月のお見合い申し込み可能数は各結婚相談所のプランにより異なります」と案内しています。各社の公式ページに記載された上限は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>1か月の申し込み上限</th><th className={th}>補足</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {limitRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}><strong>{r.limit}</strong></td><td className={cell}>{r.note}</td><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              いずれの社も、申し込み件数の上限を男女で分ける記載はありませんでした。確認できた上限のうち最も少ない月10名でも、IBJで成婚した女性の申込数の中央値（月4.7回）の約2.1倍です（当サイトによる計算）。一方、IBJの集計で女性の成婚率が最も高かった「月15回以上」の申し込みは、サンマリエのベーシック（月10名）やパートナーエージェントのオンラインコース（検索申込 月14名・IBJ検索申込はオプション）では、基本の枠だけでは届きません。申し込みを多く行いたい場合は、上限の多いプランか、複数の連盟・検索システムを使える相談所を選ぶことが一つの方法です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ（いずれも{CHECKED}確認）。サンマリエは料金表の「IBJS検索 申込可能数」の並び順から、各セットとの対応を当サイトが判断しました。料金・上限は変更されることがあるため、契約前に各社でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">申し込み件数を確認できなかった5社</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>次の5社は、公式サイトで1か月の申し込み件数を確認できませんでした（未確認）。上限がないという意味ではありません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>確認できた記載</th><th className={th}>確認したページ</th></tr></thead>
                <tbody>
                  {unknownRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={cell}>{r.note}</td><td className={td}>{r.url ? <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.label}</a> : r.label}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              naco-doの利用規約では、相手の回答待ちの状態で会員都合により申し込みを取り消す場合、naco-do内・JBA経由・SCRUM経由では1件につき2,000円の違約金がかかり、コネクトシップ経由は原則不可（休会・退会時は1件につき2,000円）と定めています。また、自分への申し込みに期限内に返答しないと、お見合いを希望しない操作が自動的に行われる「自動見送り」の仕組みがあると記載しています。連盟ごとの違いは<Link href="/knowledge/renmei/" className={linkCls}>結婚相談所の連盟</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ、<a href={NACODO_TOS_URL} target="_blank" rel="noopener noreferrer" className="underline">naco-do 利用規約</a> 第13条2項・第14条2項（いずれも{CHECKED}確認。naco-doの利用規約はJavaScriptで表示されるページのため、ブラウザで表示した内容を確認しました）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">女性から申し込むときの確認点</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式文書の規定をもとに、当サイトでは次の点を入会前・申し込み前に確認することをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>お見合いの場所</strong>：NNRの手引きでは、場所は原則として申し込みを受けた側の希望に合わせるとしています（双方の承諾があればこの限りではない）。遠方の方へ申し込む場合は、お相手の地域でお見合いが行われることを想定するよう求めています。IBJも、遠方のお相手に申し込む場合は事前に担当者へ相談するよう案内しています。</li>
              <li><strong>お見合いの方法</strong>：NNRでは、対面・オンラインのどちらで行うかを申し込み時に選ぶことができます。お相手が方法を指定して申し込んできた場合は、その方法で行う前提で受けるよう求めています。</li>
              <li><strong>お茶代</strong>：IBJは女性のお茶代は男性側が負担するルール、NNRもお茶代は男性が支払うのがルール＆マナーとしています。申し込んだ側によって変わるという記載は確認できませんでした。</li>
              <li><strong>プランの申し込み上限</strong>：上の表のとおり、プランによって月10名から100件まで差があります。お見合い料が1回ごとにかかるプランもあるため、料金とあわせてご確認ください。</li>
              <li><strong>取り消しと違約金</strong>：申し込みは原則として取り消せません。プロフィールに変更がある場合は、修正が終わってから申し込むよう、NNRは案内しています。</li>
            </ul>
            <p>
              お見合い当日の会話は<Link href="/knowledge/omiai-shitsumon/" className={linkCls}>お見合いで聞くこと・控える話題</Link>、お茶代の扱いは<Link href="/knowledge/omiai-warikan/" className={linkCls}>お見合いの割り勘</Link>、入会から成婚までの全体の流れは<Link href="/knowledge/flow/" className={linkCls}>入会から成婚までの流れ</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={NNR_FEMALE_PDF} target="_blank" rel="noopener noreferrer" className="underline">NNR「お見合い・交際～ご成婚までの手引き」（女性用・PDF）</a>〈お見合い申込み〉〈お見合い場所〉〈終わりに〉、<a href={IBJ_MANNERS_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いと交際のルール＆マナー」</a>、<a href={IBJ_OMIAI_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いの仕組みと流れ」</a>〈当日のお会計〉（いずれも{CHECKED}確認）。※掲載情報は変わることがあるため、ルールは所属する相談所と担当者の案内でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/konkatsu-umakuikanai-josei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婚活がうまくいかない女性へ</Link>
            <Link href="/knowledge/youshi-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所で男性の容姿はどれくらい見られるか</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際で確認すること</Link>
            <Link href="/knowledge/omiai-kekka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの結果と返事の期限</Link>
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/omiai-enkyori/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">遠距離のお見合いと交通費</Link>
            <Link href="/knowledge/omiai-shitsumon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いで聞くこと・控える話題</Link>
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの割り勘</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際から真剣交際に進む確率</Link>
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

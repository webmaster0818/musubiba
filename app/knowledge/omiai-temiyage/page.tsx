import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// お見合いの手土産（お見合い相手への贈り物）と、交際中の贈り物・金品の扱いについて、連盟・結婚相談所の公式ページ
// （ルール＆マナー・会員向け手引き・利用規約・よくある質問・自社コラム）を 2026-12-14 に当サイトが直接取得して確認したもの。
// 推測で埋めていない。引用は原文どおり。統計表は使用していない（statInfId なし）。
// 菓子の価格（小売物価統計・家計調査）は、手土産の価格と直接対応する品目がないため掲載を見送った。
// ・IBJ（日本結婚相談所連盟）https://www.ibjapan.com/success/manners 〈時間とお会計〉〈お見合い時の禁止事項〉〈デート費用〉〈交際期間中の禁止事項〉
//   https://www.ibjapan.com/success/omiai も確認（手土産の記載なし）
// ・NNR（日本仲人連盟）会員向け手引き 男性用 https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf （PDF作成日 2026-10-06）
//   女性用 https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf （PDF作成日 2026-10-06）
//   〈発言・行動に注意しましょう〉NG例に「物品を販売する・紹介する」、仮交際の項「交際中に ●高額なプレゼントの授受や要求●金品の貸し借り ●性的関係の要求 ●営業・勧誘などのセールス行為 これらはすべて禁止されています。」
// ・パートナーエージェント 自社コラム https://www.p-a.jp/word/2020/02-02/ （datePublished 2020-01-31・dateModified 2026-10-02）
//   「お見合い相手への手土産が必要というルールはない」「500円～1000円程度の手土産がベストといわれています」「手土産を渡すタイミングは「帰り際」がベスト」「手土産は絶対に必要なものではありません」
// ・ムスベル 自社ブログ https://www.musbell.co.jp/blog/omiai-manner/ （datePublished 2024-02-29・WebPage dateModified 2026-01-30）〈手土産は必要？〉
// ・サンマリエ「お見合い」の手順 https://www.sunmarie.co.jp/process1/ 、お見合いの返事をする https://www.sunmarie.co.jp/process4/ 、お見合い後 https://www.sunmarie.co.jp/manner4/
//   （世話人を介する縁談の解説。世話人への手土産、交際中の自宅訪問の手みやげ「果物や菓子など跡に残らないもの」）
// ・エン婚活エージェント 会員規約 https://en-konkatsu.com/rule/ 第17条(6)(7)（2026年7月1日改定）、コラム https://en-konkatsu.com/column/6376/ （手土産の記載なし）
// ・スマリッジ 利用規約 https://s-marriage.jp/userpolicy/ 第13条（同意事項）（2026年10月13日改定）
// ・記載を確認できなかったページ：リングベル https://ringbell-marriage.com/faq ・https://ringbell-marriage.com/column/konkatsu_column/32 、
//   P!っと縁結び https://pi-enmusubi.pipjapan.co.jp/faq ・https://pi-enmusubi.pipjapan.co.jp/column/222 、
//   オーネット https://onet.co.jp/marriage_column/3499/ 、ノッツェ https://www.nozze.com/matchmaker/502/ 、TMS https://www.nakoudonet.com/faq/
// ・確認できなかったもの：ツヴァイ（公式サイトが当サイトからの取得を受け付けず）、日本仲人協会（2026-12-27 に omiaink.com の FAQ・規約を確認し記載なし。12件には含めない）、naco-do（今回未確認）。
// ・本文の「12件」は temiyageRows の件数（連盟3・相談所9）、「2件」はお見合い相手への手土産に直接触れていた件数（パートナーエージェント・ムスベル）。当サイトが数えた値。行を変えたら本文の数も直す。

const CHECKED = "2026年12月14日";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const NNR_MALE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";
const NNR_FEMALE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";
const PA_URL = "https://www.p-a.jp/word/2020/02-02/";
const MUSBELL_URL = "https://www.musbell.co.jp/blog/omiai-manner/";

type TemiyageRow = {
  name: string;
  kind: string;
  /** お見合い相手への手土産についての記載 */
  rule: string;
  /** 区分：不要（ルールなし）／禁止／記載なし */
  status: string;
  doc: string;
  url: string;
};

const temiyageRows: TemiyageRow[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    kind: "連盟",
    rule: "お見合いのルール＆マナーにお茶代（男性が支払うのがルール）や連絡先交換の禁止は記載されているが、手土産についての記載は確認できず",
    status: "記載なし",
    doc: "お見合いと交際のルール＆マナー、お見合いの仕組みと流れ",
    url: IBJ_MANNERS_URL,
  },
  {
    name: "NNR（日本仲人連盟）",
    kind: "連盟",
    rule: "お見合いでのNG行動に「物品を販売する・紹介する」を挙げているが、贈り物としての手土産についての記載は確認できず",
    status: "記載なし（物品の販売・紹介はNG）",
    doc: "NNR お見合い・交際～ご成婚までの手引き（男性用・女性用PDF）",
    url: NNR_MALE_URL,
  },
  {
    name: "パートナーエージェント",
    kind: "相談所",
    rule: "「お見合い相手への手土産が必要というルールはない」と説明。持参する場合は500円～1,000円程度・消えもの・帰り際に渡すことを案内",
    status: "不要（必要というルールはない）",
    doc: "コラム「お見合いに手土産は必要？」（2020年1月公開・2026年10月更新）",
    url: PA_URL,
  },
  {
    name: "ムスベル",
    kind: "相談所",
    rule: "「結論はどちらでも大丈夫です」と説明。相談所によっては手土産の持参がマナーとなっていることもあるとし、ルールがなければ自由と案内",
    status: "不要（どちらでもよい）",
    doc: "ブログ「結婚相談所のお見合い当日の流れは？」〈手土産は必要？〉",
    url: MUSBELL_URL,
  },
  {
    name: "サンマリエ",
    kind: "相談所",
    rule: "世話人を介する縁談の解説で、世話人へ依頼・報告に行く際に手土産を持参するよう案内。お見合い相手への手土産の記載は確認できず",
    status: "記載なし（世話人への手土産のみ記載）",
    doc: "「お見合い」の手順、お見合いの返事をする",
    url: "https://www.sunmarie.co.jp/process1/",
  },
  {
    name: "エン婚活エージェント",
    kind: "相談所",
    rule: "会員規約とお見合いのコラムに手土産の記載は確認できず",
    status: "記載なし",
    doc: "会員規約（2026年7月1日改定）、コラム「結婚相談所のお見合い成功術」",
    url: "https://en-konkatsu.com/rule/",
  },
  {
    name: "スマリッジ",
    kind: "相談所",
    rule: "利用規約に手土産の記載は確認できず",
    status: "記載なし",
    doc: "利用規約（2026年10月13日改定）",
    url: "https://s-marriage.jp/userpolicy/",
  },
  {
    name: "リングベル",
    kind: "相談所",
    rule: "よくある質問（お茶代の記載あり）とお見合いのコラムに手土産の記載は確認できず",
    status: "記載なし",
    doc: "よくある質問、コラム「結婚相談所のお見合い完全ガイド」",
    url: "https://ringbell-marriage.com/faq",
  },
  {
    name: "P!っと縁結び",
    kind: "相談所",
    rule: "よくある質問（お茶代の記載あり）とお見合いのコラムに手土産の記載は確認できず",
    status: "記載なし",
    doc: "よくある質問、コラム「結婚相談所のお見合いまでの流れ」",
    url: "https://pi-enmusubi.pipjapan.co.jp/faq",
  },
  {
    name: "オーネット",
    kind: "相談所",
    rule: "お見合い当日の流れを説明したコラムに手土産の記載は確認できず",
    status: "記載なし",
    doc: "コラム「お見合い当日はどう進める？」",
    url: "https://onet.co.jp/marriage_column/3499/",
  },
  {
    name: "ノッツェ",
    kind: "相談所",
    rule: "お見合いのマナーを説明したコラムに手土産の記載は確認できず",
    status: "記載なし",
    doc: "コラム「お見合い成功のために！結婚カウンセラーが伝えるべき大切なマナー」",
    url: "https://www.nozze.com/matchmaker/502/",
  },
  {
    name: "TMS（全国結婚相談事業者連盟）",
    kind: "連盟",
    rule: "よくあるご質問に手土産の記載は確認できず",
    status: "記載なし",
    doc: "よくあるご質問",
    url: "https://www.nakoudonet.com/faq/",
  },
];

type GiftRuleRow = { name: string; rule: string; doc: string; url: string };

const giftRuleRows: GiftRuleRow[] = [
  {
    name: "IBJ",
    rule: "「交際期間中の旅行や婚前交渉、金銭の授受・貸借は禁止です」。デート費用は「高額にならないように、お互いに気をつけましょう」",
    doc: "お見合いと交際のルール＆マナー〈交際期間中の禁止事項〉〈デート費用〉",
    url: IBJ_MANNERS_URL,
  },
  {
    name: "NNR（日本仲人連盟）",
    rule: "仮交際中の「高額なプレゼントの授受や要求」「金品の貸し借り」「性的関係の要求」「営業・勧誘などのセールス行為」は「すべて禁止されています」。受けた場合は相談所に相談するよう案内",
    doc: "会員向け手引き（男性用・女性用PDF）〈仮交際〉",
    url: NNR_FEMALE_URL,
  },
  {
    name: "エン婚活エージェント",
    rule: "交際中または交際中止後、当社を通じて相手に金品の返却をすること・返却を要求することはできない。交際期間中の交通費や飲食代などの費用は全額自己負担",
    doc: "会員規約 第17条(6)(7)",
    url: "https://en-konkatsu.com/rule/",
  },
  {
    name: "スマリッジ",
    rule: "交際成立後、当社に対して、紹介相手に金品を返却すること又は返却を要求することをしないことに会員が同意する",
    doc: "利用規約 第13条（同意事項）",
    url: "https://s-marriage.jp/userpolicy/",
  },
  {
    name: "サンマリエ",
    rule: "世話人を介するお見合いの後の交際について、なるべく早くお互いの自宅を訪問するよう案内し、その際の手みやげは「果物や菓子など跡に残らないもの」を選ぶと記載",
    doc: "お見合い後〈お見合い後に交際を望む際の進め方〉",
    url: "https://www.sunmarie.co.jp/manner4/",
  },
];

export const metadata: Metadata = {
  title: "お見合いに手土産は必要？IBJ・日本仲人連盟ほか結婚相談所12件の公式ルールと、交際中の高額なプレゼントの禁止事項",
  description:
    "お見合いの手土産が必要かを、IBJ・日本仲人連盟と結婚相談所各社の公式ページ12件で確認しました。持参を義務づける記載も禁止する記載もなく、触れていた2社は必要というルールはないと案内しています。交際中の高額なプレゼントや金銭の授受の禁止規定も整理しています。",
  alternates: { canonical: "/knowledge/omiai-temiyage/" },
};

const faqs = [
  {
    q: "結婚相談所のお見合いに手土産は必要ですか？",
    a: "当サイトが2026年12月14日に連盟・結婚相談所の公式ページ12件を確認したところ、お見合い相手への手土産を必須とする記載も、禁止する記載もありませんでした。手土産に触れていたパートナーエージェントは「お見合い相手への手土産が必要というルールはない」、ムスベルは「結論はどちらでも大丈夫です」と案内しています。ただし、ムスベルは相談所によっては持参がマナーとなっていることもあると記載しているため、所属する相談所の担当者にご確認ください。",
  },
  {
    q: "手土産を持っていく場合、金額はいくらくらいが目安ですか？",
    a: "パートナーエージェントのコラムは「500円～1000円程度の手土産がベストといわれています」と記載し、初対面で高価な品を渡すと相手に気を使わせるため逆効果になると説明しています。これは同社コラムの説明であり、連盟や相談所のルールとして金額を定めた記載は、当サイトが確認した範囲ではありませんでした。",
  },
  {
    q: "手土産はいつ渡せばよいですか？",
    a: "パートナーエージェントのコラムは、最初に渡すと相手が用意していない場合に気を使わせることや荷物になることから、「帰り際」がベストと案内しています。また、紙袋から出して渡すことを勧めています。",
  },
  {
    q: "仮交際中にプレゼントを贈ってもよいですか？",
    a: "日本仲人連盟（NNR）の会員向け手引きは、仮交際中の「高額なプレゼントの授受や要求」と「金品の貸し借り」を禁止しています。IBJも、交際期間中の「金銭の授受・貸借は禁止です」と案内しています。高額でない贈り物を禁止する記載は確認できませんでしたが、金額の線引きを示した公式の記載もないため、迷う場合は担当者にご相談ください。",
  },
  {
    q: "交際が終わった後、渡したプレゼントを相談所を通じて返してもらえますか？",
    a: "エン婚活エージェントの会員規約（第17条(6)）は、交際中または交際中止後に、当社を通じて相手に金品の返却をすることや返却を要求することはできないと定めています。スマリッジの利用規約（第13条）にも同様の定めがあります。相談所が金品のやり取りの仲介をしない前提であるため、高価な品の受け渡しは控えるのが無難です。",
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
  headline: "お見合いに手土産は必要？IBJ・日本仲人連盟ほか結婚相談所12件の公式ルールと、交際中の高額なプレゼントの禁止事項",
  description: "結婚相談所のお見合いで手土産を持参すべきかについて、IBJ・日本仲人連盟（NNR）と結婚相談所各社の公式ページの記載を「不要」「禁止」「記載なし」に分けて比較し、交際中の贈り物・金品に関する規約もあわせて整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-temiyage/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "お見合いの手土産", item: "https://mu-su-bi-ba.com/knowledge/omiai-temiyage/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeOmiaiTemiyage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "お見合いの手土産" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          お見合いに手土産は必要？IBJ・日本仲人連盟ほか結婚相談所12件の公式ルールと、交際中の高額なプレゼントの禁止事項
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（記載は同日に各連盟・相談所の公式サイトのルール＆マナー・会員向け手引き・利用規約・よくある質問・コラムで確認。件数の集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />お見合いの手土産を必須とする公式のルールは確認できませんでした。持参するかどうかは所属先の案内に沿って判断してください
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが連盟・結婚相談所の公式ページ<strong>12件</strong>を確認したところ、お見合い相手への手土産を<strong>必須とする記載も、禁止する記載もありませんでした</strong>。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>手土産に直接触れていたのは<strong>2件</strong>で、パートナーエージェントは<strong>「お見合い相手への手土産が必要というルールはない」</strong>、ムスベルは<strong>「結論はどちらでも大丈夫です」</strong>と案内しています。残る10件は記載がありませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>仮交際以降については、日本仲人連盟（NNR）が<strong>「高額なプレゼントの授受や要求」</strong>と<strong>「金品の貸し借り」</strong>を、IBJが交際期間中の<strong>「金銭の授受・貸借」</strong>を禁止しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>持参する場合の金額について、パートナーエージェントのコラムは500円～1,000円程度と案内していますが、ルールとして金額を定めた連盟・相談所は確認できませんでした。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">連盟・結婚相談所ごとのお見合いの手土産の扱い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>連盟・結婚相談所の公開ページで、お見合い相手への手土産についての記載を確認し、原文の内容のまま整理しました。「区分」は、当サイトが「不要（必要というルールはない）」「禁止」「記載なし」に分けたものです。今回確認した範囲では「禁止」に当たる記載はありませんでした。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>種別</th><th className={th}>お見合いの手土産についての記載</th><th className={th}>区分</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {temiyageRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.kind}</td><td className={td}>{r.rule}</td><td className={td}>{r.status}</td><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJとNNRは、お見合いのお茶代や禁止事項を具体的に定めていますが、手土産については触れていません。NNRの手引きがお見合いでのNG行動に挙げている「物品を販売する・紹介する」は、営業目的の行為を指すもので、贈り物としての手土産を禁止する記載ではありません。
            </p>
            <p>
              ムスベルは「結婚相談所によっては手土産持参がマナーとなっていることもあるようですが」と記載していますが、どの相談所かは示されておらず、当サイトが確認した12件にも持参をマナーやルールとして定めているところはありませんでした。記載がないことは「持参してはいけない」という意味ではないため、所属先の担当者の案内をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ（いずれも{CHECKED}確認）。NNRの手引きは会員向けに公開されているPDF（<a href={NNR_MALE_URL} target="_blank" rel="noopener noreferrer" className="underline">男性用</a>・<a href={NNR_FEMALE_URL} target="_blank" rel="noopener noreferrer" className="underline">女性用</a>）です。件数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">記載を確認できなかった連盟・相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              ツヴァイは、公式サイトが当サイトからの取得を受け付けなかったため確認できませんでした。日本仲人協会は、<a href="https://omiaink.com/member/faq/" target="_blank" rel="noopener noreferrer" className="underline">よくあるご質問</a>と<a href="https://omiaink.com/commerce/" target="_blank" rel="noopener noreferrer" className="underline">利用規約</a>に、お見合いの手土産についての記載を確認できませんでした（2026年12月27日確認。上の12件には含めていません）。naco-doなどその他の相談所は今回確認していません。これらの相談所に入会する場合は、無料相談の際にご確認ください。各連盟の違いは<Link href="/knowledge/renmei/" className="text-[#A08447] underline">結婚相談所の連盟</Link>のページで整理しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">持参する場合の金額・品物・渡し方（相談所のコラムの案内）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>手土産を持参する場合の目安を具体的に示していたのは、パートナーエージェントのコラムのみでした。同コラムの記載は次のとおりです。いずれも同社コラムでの説明であり、連盟や相談所のルールではありません。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>金額：「500円～1000円程度の手土産がベストといわれています」。初対面で高価な品を渡すと相手に気を使わせるため、逆効果になると説明しています。</li>
              <li>品物：形に残らない「消えもの」を勧め、なかでもお菓子が無難としています。持ち帰る際の負担を考え、重くかさばるものは控えるよう案内しています。</li>
              <li>渡し方：最初に渡すと、相手が手土産を用意していない場合に気を使わせることや荷物になることから、「帰り際」がベストとしています。紙袋から出して渡すことも勧めています。</li>
              <li>受け取る側の受け止め方：初対面の相手から物をもらうことに引け目を感じる、交際するか分からない段階でもらうと断りにくくなる、といった「いらない」という意見もあると紹介しています。</li>
            </ul>
            <p>
              なお、同コラムは女性が男性に手土産を渡す場合について、お茶代へのお礼の気持ちも含まれると説明しています。お見合いのお茶代を誰が支払うかは連盟・相談所のルールで定められていることがあり、<Link href="/knowledge/omiai-warikan/" className="text-[#A08447] underline">お見合いのお茶代は割り勘か</Link>のページで各社の記載を比較しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PA_URL} target="_blank" rel="noopener noreferrer" className="underline">パートナーエージェント「お見合いに手土産は必要？手土産の必要性から渡し方まで紹介」</a>（2020年1月公開・2026年10月更新。{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">世話人・仲人への手土産は別の扱いです</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              サンマリエの「お見合い」の手順のページは、世話人（紹介者）に縁談を依頼する際に「菓子折りなどの手土産」を持参するよう案内しており、断られた場合や結婚が決まった場合にも手土産を持って世話人を訪ねるよう記載しています。パートナーエージェントのコラムも、お見合い相手への手土産とは事情が異なり、仲人には手土産が必要と説明しています。
            </p>
            <p>
              これらは、知人などが世話人として縁談を取り持つ従来型のお見合いについての解説です。結婚相談所のカウンセラーへの手土産やお礼について定めた連盟・相談所の記載は、当サイトが確認した範囲ではありませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href="https://www.sunmarie.co.jp/process1/" target="_blank" rel="noopener noreferrer" className="underline">サンマリエ「お見合い」の手順</a>、<a href="https://www.sunmarie.co.jp/process4/" target="_blank" rel="noopener noreferrer" className="underline">お見合いの返事をする</a>、<a href={PA_URL} target="_blank" rel="noopener noreferrer" className="underline">パートナーエージェント コラム</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">仮交際・真剣交際中の贈り物と金品についての規定</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>お見合いの後、交際に進んでからの贈り物や金品のやり取りについては、禁止事項や規約の条項を設けている連盟・相談所があります。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>交際中の贈り物・金品についての記載</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {giftRuleRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.rule}</td><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              NNRは「高額なプレゼント」の授受や要求を禁止していますが、いくらから高額とするかの基準は示していません。IBJが禁止しているのは「金銭の授受・貸借」で、贈り物そのものを禁止する記載は確認できませんでした。エン婚活エージェントとスマリッジの規約は、交際が終わった後に相談所を通じて金品を返してもらうことはできないという趣旨の定めです。
            </p>
            <p>
              交際期間の決まりは<Link href="/knowledge/kousai-kikan/" className="text-[#A08447] underline">結婚までの交際期間</Link>、お見合いの返事の期限は<Link href="/knowledge/omiai-kekka/" className="text-[#A08447] underline">お見合いの結果はいつ届くか</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ（いずれも{CHECKED}確認）。エン婚活エージェントの会員規約は2026年7月1日改定、スマリッジの利用規約は2026年10月13日改定のものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">入会前とお見合いの前に相談所で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトでは、入会前の無料相談や初めてのお見合いの前に、次の点を確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>所属する相談所で、お見合いの手土産を持参する慣例やルールがあるか</li>
              <li>お相手が別の連盟・別の相談所の会員の場合に、手土産についての考え方が異なるか</li>
              <li>仮交際・真剣交際中に禁止されている贈り物や金品のやり取りの範囲</li>
              <li>カウンセラーが同席する場合、カウンセラーへのお礼や手土産が必要か</li>
            </ul>
            <p>
              お見合い当日の遅刻・キャンセルの扱いは<Link href="/knowledge/omiai-cancel/" className="text-[#A08447] underline">お見合いのキャンセル料</Link>、お見合いから成婚までの流れは<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>、料金全体は<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の料金</Link>のページをご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、ルール・マナーは各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのお茶代と割り勘</Link>
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/omiai-kekka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの結果と返事の期限</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/kousai-kikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚までの交際期間</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/omiai-shitsumon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いで聞くこと・控える話題</Link>
            <Link href="/knowledge/kari-kousai-shuryo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際の終了の伝え方と復縁</Link>
            <Link href="/knowledge/omiai-shashin-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">男性のお見合い写真</Link>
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

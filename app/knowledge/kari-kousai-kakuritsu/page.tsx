import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・定義はすべて公式サイト・公式資料から転記（2026-12-12 確認）。
// ・お見合い成立数 年間969,782件（昨年実績＝2025年）・交際成立組数 年間160,435組（2025年実績）・1日あたり約440組：
//   IBJ「数字でIBJチェック！」https://www.ibjapan.com/ibj/data/ （件数はページが読み込む https://www.ibjapan.com/assign_ibjs_api/ の omiai_year・lastyear="2025年" で確認）
// ・代表的な成婚者像（中央値・初婚限定）お見合い数11回・交際数 男性5人／女性4人：IBJ結婚みらい研究所 記事286（2026-04-08）本文とグラフ「代表的な成婚者像（中央値）」
// ・「約2回に1回はお見合いから交際に発展」：IBJ「数字でIBJチェック！」成婚者の交際成立数の説明文
// ・年代別 お見合いからの交際率（中央値）20代44.6%・30代44.3%・40代46.0%（2025年成婚者）：同研究所 記事495 のグラフ（本文「どの年代でも40%を超える」）
// ・男性の交際移行率 全体40.0%・真の超モテ層34.3%（成婚退会者19,112名）、成婚率＝成婚者÷（成婚者＋退会者）の定義、真剣交際の目安60日：同研究所 記事1178
// ・交際移行率（交際数÷お見合い数）成婚男性45%・成婚女性40%・退会男性33%・退会女性25%（2023年成婚者13,516名）：IBJ「2023年度版成婚白書」PDF p.28
// ・成婚した人／しなかった人のお見合い数 11回／4回：同研究所 記事286 のグラフ「「成婚した人」と「成婚しなかった人」の決定的な差」
// ・「交際」＝仮交際（プレ交際）と真剣交際を合わせた期間：同研究所 記事511
// ・仮交際・真剣交際の定義と期間の目安：IBJ「婚活の流れ」https://www.ibjapan.com/ibj/flow/
// ・パートナーエージェント 入会から1年以内の交際率93.5%（男性90.8%・女性95.4%、2022年10月〜12月の入会者実績）：https://www.p-a.jp/introduce/data/
// ・お見合い成立数に対する交際成立組数の割合16.5%は、上記IBJの2つの公表値から当サイトが計算。
// ・確認できなかったこと：仮交際→真剣交際、真剣交際→成婚に進む割合の公表値（IBJ・パートナーエージェント・オーネット・ツヴァイ・サンマリエの公式サイトで確認できず）

const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const HAKUSHO_2023_PDF = "https://www.ibjapan.jp/information/wp-content/uploads/2024/04/2023IBJseikon_hakusyo.pdf";
const LAB_286 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/286/";
const LAB_495 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/495/";
const LAB_511 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/511/";
const LAB_1178 = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/1178/";
const PA_DATA_URL = "https://www.p-a.jp/introduce/data/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// IBJ 交際移行率（交際数÷お見合い数）
const ikou2023 = [
  { who: "成婚した男性", rate: "45%" },
  { who: "成婚した女性", rate: "40%" },
  { who: "成婚せずに退会した男性", rate: "33%" },
  { who: "成婚せずに退会した女性", rate: "25%" },
];

const byAge2025 = [
  { age: "20代", rate: "44.6%" },
  { age: "30代", rate: "44.3%" },
  { age: "40代", rate: "46.0%" },
];

export const metadata: Metadata = {
  title: "仮交際から真剣交際の確率｜お見合い→交際は成婚者で約4割・真剣交際の公表値は確認できず",
  description:
    "結婚相談所で仮交際から真剣交際に進む割合の公表値は、当サイトが確認した範囲ではありませんでした。IBJの公表データでは、お見合いから交際に進む割合は2025年の成婚者で40%台、2023年の退会者は25〜33%です。段階ごとの数値と定義を整理しています。",
  alternates: { canonical: "/knowledge/kari-kousai-kakuritsu/" },
};

const faqs = [
  {
    q: "仮交際から真剣交際に進む確率はどのくらいですか？",
    a: "当サイトが2026年12月12日にIBJ・パートナーエージェント・オーネット・ツヴァイ・サンマリエの公式サイトとIBJの成婚白書を確認した範囲では、仮交際から真剣交際に進む割合の公表値は見つかりませんでした。IBJの公表データの「交際」は仮交際（プレ交際）と真剣交際を合わせたものとして扱われており、真剣交際だけの件数や割合は公表されていません。根拠のある数値がないため、当サイトでは確率を推計して掲載していません。",
  },
  {
    q: "お見合いから仮交際に進む確率はどのくらいですか？",
    a: "IBJは、お見合いから交際に進んだ割合（交際移行率＝交際数÷お見合い数）を公表しています。2025年に成婚した方では、年代別の中央値が20代44.6%・30代44.3%・40代46.0%、男性全体の交際移行率が40.0%です。2023年度版成婚白書では、成婚した男性45%・女性40%に対し、成婚せずに退会した男性は33%・女性は25%でした。いずれもIBJ加盟相談所の会員のデータで、成婚した方の値は活動がうまくいった方に限った数値である点にご留意ください。",
  },
  {
    q: "お見合いの何件に1件が交際になっていますか？",
    a: "IBJが公表する2025年の実績では、年間のお見合い成立数は969,782件、交際成立組数は160,435組です。当サイトがこの2つを割り算すると約16.5%（約6件に1件）となります。ただし、お見合い成立数はお見合いの日程が決まった件数で、実施されなかったお見合いを含むかどうかや、前年のお見合いから当年に交際が成立した組の扱いは公表されていないため、あくまで全体の規模感を示す目安です。",
  },
  {
    q: "仮交際と真剣交際の違いは何ですか？",
    a: "IBJの「婚活の流れ」では、仮交際（プレ交際）はお相手との相性を確かめるためのお試し交際の期間で、複数の方と同時に交際でき、人数制限はありません。期間は1ヶ月〜1ヶ月半が目安で、その間に真剣交際へ進むお相手を一人に絞ります。真剣交際はお相手を一人に絞った結婚前提のお付き合いで、他のお相手との仮交際はすべて終了します。期間は仮交際終了から1ヶ月半〜2ヶ月が目安とされています。呼び方やルールは連盟・相談所によって異なります。",
  },
  {
    q: "各社の交際率を比べて相談所を選んでもよいですか？",
    a: "単純な比較はおすすめしません。たとえばパートナーエージェントの「入会から1年以内の交際率93.5%」は入会者のうち1年以内に交際した方の割合で、IBJの交際移行率（交際数÷お見合い数）とは分母も分子も異なります。数値を見る際は、分母・分子・対象期間・対象者（成婚者だけか、全会員か）を確認してください。",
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
  headline: "仮交際から真剣交際に進む確率：結婚相談所の段階別の公表値と定義",
  description:
    "結婚相談所のお見合い・仮交際・真剣交際・成婚の各段階に進む割合について、IBJとパートナーエージェントの公式サイト・成婚白書で公表されている数値と定義を整理し、公表されていない段階を明記しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-12",
  dateModified: "2026-12-12",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kari-kousai-kakuritsu/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "仮交際から真剣交際に進む確率", item: "https://mu-su-bi-ba.com/knowledge/kari-kousai-kakuritsu/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeKariKousaiKakuritsu() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "仮交際から真剣交際に進む確率" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          仮交際から真剣交際に進む確率：結婚相談所の段階別の公表値と定義
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月12日（数値・定義は同日にIBJ・IBJ結婚みらい研究所・パートナーエージェントの公式サイトと「2023年度版成婚白書」で確認。割合の一部は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結論：仮交際から真剣交際に進む割合の公表値は確認できませんでした。公表されているのは主に「お見合いから交際」の割合です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>仮交際→真剣交際、真剣交際→成婚に進む割合</strong>は、当サイトが確認したIBJ・パートナーエージェント・オーネット・ツヴァイ・サンマリエの公式サイトでは公表されていませんでした。IBJの「交際」の数値は、仮交際と真剣交際を合わせたものです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>お見合い→交際</strong>：IBJの2025年の成婚者では、交際移行率（交際数÷お見合い数）が<strong>年代別の中央値で44〜46%</strong>、男性全体で40.0%です。IBJは「約2回に1回はお見合いから交際に発展」と説明しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>成婚しなかった方の値は低くなります。2023年度版成婚白書では、<strong>成婚せずに退会した男性33%・女性25%</strong>でした（成婚した男性45%・女性40%）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ全体の2025年実績は、お見合い成立数969,782件に対し交際成立組数160,435組で、当サイトが計算すると<strong>約16.5%</strong>です。定義の違いがあるため、各社・各指標の数値は単純に比較できません。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          交際期間（日数）の分布は<Link href="/knowledge/kousai-kikan/" className="text-[#A08447] underline">結婚までの交際期間</Link>、各社の成婚率の公式表記は<Link href="/knowledge/seikon-ritsu/" className="text-[#A08447] underline">結婚相談所の成婚率</Link>、活動の流れ全体は<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>で整理しています。本ページでは、<strong>各段階に進む割合</strong>に絞って公表値を整理します。
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">各段階の定義（IBJの公式説明）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>割合を読む前提として、IBJが公式サイトで説明している各段階の定義と期間の目安を示します。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>段階</th><th className={th}>IBJの説明</th><th className={th}>期間の目安</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お見合い成立</td><td className={td}>申し込みに対し、お相手からOKの返事が届いた状態</td><td className={td}>―</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>仮交際（プレ交際）</td><td className={td}>お相手との相性を確かめるためのお試し交際。お見合い後にお互いが「もう一度会いたい」となれば進む。複数の方と同時に交際でき、人数制限はない</td><td className={td}>1ヶ月〜1ヶ月半</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>真剣交際</td><td className={td}>お相手を一人に絞った結婚前提のお付き合い。他のお相手との仮交際はすべて終了する</td><td className={td}>仮交際終了から1ヶ月半〜2ヶ月</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>成婚</td><td className={td}>結婚に向けて二人の意思が固まり婚約したこと</td><td className={td}>―</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              IBJ結婚みらい研究所は、同研究所のデータでいう「交際」を、仮交際（プレ交際）と真剣交際の両方を合わせた期間と説明しています。このため、IBJの「交際数」「交際移行率」は仮交際に入った段階で数えられた値と考えられ、真剣交際に進んだかどうかは区別されていません。また、真剣交際に進んだ後のお断りについて、IBJは「安易にお断りをしないようご注意ください」としつつ、合わないと感じた場合は婚活カウンセラーに相談するよう案内しています。呼び方やルールは連盟・相談所によって異なります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a>（お見合い成立・仮交際・真剣交際・成婚の説明とよくある質問）、<a href={LAB_511} {...ext}>IBJ結婚みらい研究所「データが示す「決断のタイムリミット」…」</a>（「交際」の定義）（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お見合いから交際に進む割合（IBJの公表値）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJは「交際移行率（交際数÷お見合い数）」を公表しています。最新の2025年データは成婚した方（成婚退会者19,112名）を対象としたものです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">年代別 お見合いからの交際率（中央値・2025年に成婚した方）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年代</th><th className={th}>交際率</th></tr></thead>
                <tbody>
                  {byAge2025.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={`${td} font-medium`}>{r.rate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              IBJ結婚みらい研究所は、成婚に至った方の交際率は「全年代でそれほど大きな差はありません。どの年代でも40%を超える確率で交際に進んでいます」と説明しています。男性については、成婚者全体の交際移行率が40.0%、月あたりのお見合い申受け数が多い「真の超モテ層」（同研究所の定義）が34.3%と公表されています。
            </p>
            <p>
              また、2025年の成婚者の代表的な像（中央値・初婚に限定）は、お見合い数が男女とも11回、交際数が男性5人・女性4人で、IBJは「約2回に1回はお見合いから交際に発展しています」としています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-sm font-medium text-[#2C2C2C] mb-2">交際移行率（交際数÷お見合い数）：成婚した方と退会した方（2023年度版成婚白書）</caption>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>交際移行率</th></tr></thead>
                <tbody>
                  {ikou2023.map((r) => (
                    <tr key={r.who} className="border-t border-[#E5DCCF]"><td className={td}>{r.who}</td><td className={`${td} font-medium`}>{r.rate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2023年度版成婚白書は、2023年にIBJの結婚相談所で成婚退会した13,516名のデータをもとにしており、「退会者」は成婚せずに退会した方を指します。成婚せずに退会した方の交際移行率は男性33%・女性25%で、成婚した方より低く、白書では「お見合いから交際へ進みにくい傾向」があると説明しています。2025年の記事でも、成婚した方のお見合い数は11回、成婚しなかった方は4回と示されています。
            </p>
            <p>
              成婚した方の値は、結果として成婚まで進んだ方だけを集計したものです。これから活動を始める方が同じ割合で交際に進めることを示すものではない点にご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={LAB_495} {...ext}>IBJ結婚みらい研究所「若者はなぜ「すぐ」に結婚を決められるのか？…」</a>（グラフ「年代別 お見合いからの交際率（中央値）」）、<a href={LAB_1178} {...ext}>同「結婚相談所における「真の超モテ層」を解剖。…」</a>（グラフ「男性の交際移行率」）、<a href={LAB_286} {...ext}>同「データが導く「結婚できる人」の平均像と、加速する20代婚活のリアル」</a>（グラフ「代表的な成婚者像（中央値）」「「成婚した人」と「成婚しなかった人」の決定的な差」）、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（成婚者の交際成立数）、<a href={HAKUSHO_2023_PDF} {...ext}>IBJ「2023年度版成婚白書」</a>「成婚者と退会者の特徴」（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">IBJ全体の件数から見た目安（当サイトが計算）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目（2025年実績）</th><th className={th}>値</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>年間 お見合い成立数</td><td className={td}>969,782件</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>年間 交際成立組数</td><td className={td}>160,435組（1日あたり約440組）</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>交際成立組数 ÷ お見合い成立数</td><td className={`${td} font-medium`}>約16.5%（当サイトが計算）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              成婚した方に限らない全体の規模感として、IBJが公表する年間の件数を割り算すると約16.5%（約6件に1件）になります。成婚者の交際移行率（40%台）より大きく低いのは、成婚に至らなかった方や活動中の方を含むためと考えられます。
            </p>
            <p>
              ただし、お見合い成立数は申し込みが承諾された件数で、実際にお見合いが行われなかった件の扱いは公表されていません。また、前年末のお見合いから当年に交際が成立した組なども区別されていないため、この値は「お見合いから交際に進む確率」の正確な値ではなく、目安としてお読みください。お見合い成立数はIBJのページで「昨年実績」と表記されており、2026年12月12日時点の表示を2025年の値として扱っています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（年間 お見合い成立数〈昨年実績〉・交際成立組数〈2025年実績〉、2026年12月12日確認）。割合は当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">仮交際から真剣交際、真剣交際から成婚に進む割合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでは、IBJの公式サイト・IBJ結婚みらい研究所の成婚白書関連記事（2025年データ）・2023年度版成婚白書、パートナーエージェント・オーネット・ツヴァイ・サンマリエの公式サイトを確認しましたが、<strong>仮交際から真剣交際に進んだ割合、真剣交際から成婚に至った割合の公表値は見つかりませんでした</strong>（2026年12月12日時点）。
            </p>
            <p>
              IBJの公表データでは「交際」が仮交際と真剣交際を合わせたものとして集計されており、真剣交際の成立数は公表されていません。成婚者数（2025年は19,112名）は人数で数えられており、お相手がIBJの会員かどうかによって組数への換算が変わるため、交際成立組数から成婚に至った割合を当サイトで計算することもできません。このため、本ページでは仮交際から真剣交際に進む確率を推計していません。
            </p>
            <p>
              参考として、IBJ結婚みらい研究所は分析の中で「真剣交際の目安となる60日」という期間を用いています。また、IBJの成婚率は「成婚者÷（成婚者＋退会者）」で算出すると説明されています。成婚率の数値と各社の定義の違いは<Link href="/knowledge/seikon-ritsu/" className="text-[#A08447] underline">結婚相談所の成婚率</Link>、成婚相手との交際日数は<Link href="/knowledge/kousai-kikan/" className="text-[#A08447] underline">結婚までの交際期間</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={LAB_1178} {...ext}>IBJ結婚みらい研究所「結婚相談所における「真の超モテ層」を解剖。…」</a>（本レポートのデータ概要と前提条件）、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">他社の公表値と、比較するときの注意</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>指標（公表元）</th><th className={th}>値</th><th className={th}>分母・分子・対象</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>交際移行率（IBJ）</td><td className={td}>成婚者の年代別中央値44.6〜46.0%</td><td className={td}>交際数 ÷ お見合い数。2025年に成婚した方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会から1年以内の交際率（パートナーエージェント）</td><td className={td}>93.5%（男性90.8%・女性95.4%）</td><td className={td}>2022年10月〜12月の入会者実績。入会から1年以内に交際した方の割合（分母の詳しい定義は記載なし）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              パートナーエージェントの交際率は「入会した方のうち、1年以内に交際に進んだ方」の割合で、お見合い1回あたりの割合を示すIBJの交際移行率とは分母も分子も異なります。同社は同じページで「複数交際ができる」と説明しており、交際の段階の呼び方もIBJとは同じではありません。数値の大きさだけで相談所を比べることはできない点にご注意ください。
            </p>
            <p>
              オーネット・ツヴァイ・サンマリエについては、公式サイトのトップページ等で段階ごとの割合の掲載を確認できませんでした（ツヴァイは公式トップページで「お見合い承諾率も高くなります」と説明していますが、数値は記載されていません）。無料相談では、次の点を確認されることをおすすめします。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>交際率・成婚率などの数値の分母と分子、対象期間、対象者（成婚者だけか、全会員か）</li>
              <li>仮交際・真剣交際の呼び方とルール（並行できる人数、期間の目安、真剣交際の申し出方）</li>
              <li>仮交際や真剣交際が終了した場合に、担当者がどのように振り返りを行うか</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PA_DATA_URL} {...ext}>パートナーエージェント「会員プロフィールと活動実績」</a>、<a href={LAB_495} {...ext}>IBJ結婚みらい研究所 記事（年代別 お見合いからの交際率）</a>（いずれも2026年12月12日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイトで確認できなかったこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="space-y-2.5">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>仮交際から真剣交際に進む割合</strong>：IBJ・パートナーエージェント・オーネット・ツヴァイ・サンマリエのいずれも、公式サイトでの公表を確認できませんでした。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>真剣交際から成婚（婚約）に至る割合</strong>：同様に公表値を確認できませんでした。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>全会員を対象としたお見合い→交際の割合</strong>：IBJの最新の公表値は成婚者が対象で、全会員の値はありません。本ページの16.5%は当サイトが件数から計算した目安です。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>2024年度版以降の成婚白書のPDF</strong>：IBJの「数字でIBJチェック！」からは2023年度版のPDFのみ案内されており、2025年データは研究所の記事で確認しました。</span></li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/shinken-kousai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">真剣交際とは・何回目のデートで進むか</Link>
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/tomobataraki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">共働きを希望する方の婚活</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間</Link>
            <Link href="/knowledge/seikon-ritsu/" className={pill}>結婚相談所の成婚率</Link>
            <Link href="/knowledge/miai-renai/" className={pill}>お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

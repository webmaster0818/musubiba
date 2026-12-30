import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import FlowGuide from "@/components/FlowGuide";
import { feeOf, feeCheckedOn, oneYearTotal, yen } from "@/data/fees";
import { IBJ_MEMBERS_LABEL } from "@/data/ibj";

// 2026-12-03 新設：みらいゆ結婚相談所（兵庫県姫路市・IBJ加盟・リースライフ合同会社運営）の口コミ・評判（受け皿）。
// 料金は公式 /plan/ と IBJ 相談所ページ（加盟番号94426）で 2026-12-03 に確認。公式は税込/税抜の表記なし、IBJ ページは「料金（税込）」。
// 入会金は公式の表で定価（スマート40,000円・プロ100,000円）とキャンペーン価格（20,000円・80,000円＝体験談・アンケート協力者向けの特別モニター価格）が併記。
// 口コミは IBJ クチコミ1件・成婚者エピソード0件（IBJ ページ）、Googleマップ1件（Places API・2026-12-03取得）。点数は転記しない。
// 2026-12-17（12:00成長）: 公式 /plan/・/support/・/qa/・/flow/・トップと IBJ 相談所ページで再照合（料金・件数とも一致）。活動期間別の総額、向いていない方、
// 入会を決めた方の声2件の属性、乗り換え相談、カウンセラーの自己紹介欄を追加。
// FEES（24社の比較データ）には追加していない（/compare/ 等の「24社」表記に影響するため）。

const CHECKED = "2026年12月17日"; // 公式とIBJの相談所ページの両方を確認した日（IBJ は 12/17 以降取得していない）
const OFFICIAL_CHECKED = "2026年12月31日"; // 公式 / ・/plan/ ・/support/ ・/qa/ ・/flow/ を再照合した日（料金・条件の変更なし）
const GMAP_CHECKED = "2026年12月3日"; // Googleマップの件数の取得日（12/17 は再取得していない）
const OFFICIAL = "https://miraiyu8.com";
const IBJ_PAGE = "https://www.ibjapan.com/area/hyogo/94426/";

export const metadata: Metadata = {
  title: "みらいゆ結婚相談所の口コミ・評判と料金｜月会費5,000円の内容と1年総額【2026年12月確認】",
  description:
    "みらいゆ結婚相談所（兵庫県姫路市・IBJ加盟）の口コミ・評判と料金を公式サイトとIBJの相談所ページで確認しました。月会費5,000円のスマートプランと月1回面談のプロプランの違い、定価とモニター価格での1年総額を整理しています。",
  alternates: { canonical: "/review/mirayu/" },
};

const plans = [
  { name: "スマートプラン", listInitial: 40000, monitorInitial: 20000, monthly: 5000, success: 50000, support: "LINE相談（2営業日以内に返信）・30分オンライン面談チケット1枚（追加は3,000円/30分）" },
  { name: "プロプラン", listInitial: 100000, monitorInitial: 80000, monthly: 15000, success: 200000, support: "LINE相談（2営業日以内に返信）・月1回のオンライン面談" },
];
const termTotal = (initial: number, monthly: number, success: number, months: number) => initial + monthly * months + success;
// セブン結婚相談所の総額を下回る最初の月（スマート：月会費5,000円・成婚料50,000円）
const breakEven = (initial: number) => {
  const s = feeOf("seven");
  let m = 1;
  while (termTotal(initial, 5000, 50000, m) >= termTotal(s.initial!, s.monthly!, s.success!, m)) m++;
  return m;
};
const total = (initial: number, monthly: number, success: number) => initial + monthly * 12 + success;

// 低価格帯で比較する当サイト掲載社（料金は data/fees.ts・各社公式で確認済み）
const peers = ["seven", "bellroad", "wellsma"] as const;

const faqs = [
  {
    q: "みらいゆ結婚相談所の口コミ・評判はどうですか？",
    a: "IBJ公式サイトのみらいゆ結婚相談所のページにはクチコミ1件・成婚者エピソード0件（2026年12月17日確認）、Googleマップには口コミ1件（2026年12月3日取得）が掲載されています。IBJのクチコミは無料のオンライン面談を受けた方の投稿で、月会費の安さと料金・活動の進め方の説明の分かりやすさに触れています。件数が少ないため、口コミだけで判断せず、無料相談で料金の適用条件とサポート範囲をご確認ください。",
  },
  {
    q: "本当に月会費5,000円で活動できますか？",
    a: "スマートプランの月会費は5,000円です。このほかに入会金（定価40,000円、特別モニター価格20,000円）と成婚料50,000円がかかります。お見合い料は0円、お見合い申込は月100名までです。定期面談はなく、30分のオンライン面談チケット1枚が付き、追加の面談は30分3,000円です（公式サイト・IBJの相談所ページ、2026年12月17日確認）。",
  },
  {
    q: "入会金20,000円は誰でも適用されますか？",
    a: "公式サイトでは、スマートプランの入会金20,000円とプロプランの80,000円は「キャンペーン価格」「特別モニター価格」と記載され、体験談・アンケートに協力できる方が対象とされています。表示価格（定価）はスマート40,000円・プロ100,000円です。適用条件は無料相談または公式LINEで案内するとされています（2026年12月17日確認）。",
  },
  {
    q: "みらいゆ結婚相談所の料金は税込ですか？",
    a: "公式サイトの料金表には税込・税抜の表記がありません。IBJ公式サイトの相談所ページでは、同じ金額が「料金（税込）」として掲載されています（2026年12月17日確認）。契約前に、見積書で税込金額をご確認ください。",
  },
  {
    q: "休会や途中退会はできますか？",
    a: "公式サイトの料金FAQでは、休会は月1,000円でできると記載されています。プラン変更は上位プランへの変更のみ可能です。中途解約の精算方法やクーリング・オフについては公式サイトに記載がありません（2026年12月17日確認）。結婚相談所の契約は一般に特定商取引法の特定継続的役務提供にあたるため、契約書面で解約の条件をご確認ください。",
  },
  {
    q: "ほかの結婚相談所から乗り換えできますか？",
    a: "公式サイトの料金ページでは、他社の結婚相談所からの乗り換えを検討している方は、現在の活動状況にあわせて個別に相談できると案内されています。乗り換え専用の割引額は記載されていません（2026年12月17日確認）。今の相談所の退会の申し出期限と精算方法を確認したうえでご相談ください。",
  },
  {
    q: "成婚料はいつ支払いますか？料金表以外の費用はかかりますか？",
    a: "公式サイトの料金FAQでは、成婚料は成婚が決まって成婚退会するときに支払い、活動中には発生しないと案内されています。プラン料金以外にかかるのはオプション・単体メニューを利用した場合のみで、お見合い料は0円です（2026年12月31日確認）。お見合い時の飲食代や交通費の扱いは記載がないため、無料相談でご確認ください。",
  },
  {
    q: "お見合いの場所は自分で手配しますか？",
    a: "公式サイトの「活動の流れ」では、お見合いの場所のセッティングはカウンセラーが行うと案内されています。お見合い前の事前シミュレーションにも対応するとされています（2026年12月31日確認）。スマートプランとプロプランで対応に差があるかは記載がありません。",
  },
  {
    q: "入会から成婚まではどのような流れですか？",
    a: "公式サイトでは、①問い合わせ、②カウンセリング、③必要書類の提出・プロフィール写真の撮影・自己PR文の作成とシステム登録、④お見合い、⑤プレ交際（複数の方との並行が可能）、⑥真剣交際・プロポーズ、⑦成婚退会の7段階で案内されています（2026年12月31日確認）。必要書類の一覧はサイトに掲載されていないため、公式LINEまたは無料相談での確認が必要です。",
  },
  {
    q: "姫路市以外からでも入会できますか？",
    a: "IBJの相談所ページでは、サービス対応地域は日本全国、オンライン面談・出張面談が可能と記載されています。入会手続きから活動中の相談までオンラインで対応していると案内されています（2026年12月17日確認）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "みらいゆ結婚相談所の口コミ・評判", item: "https://mu-su-bi-ba.com/review/mirayu/" },
  ],
};

const H2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const P = "text-sm text-[#2C2C2C]/80 leading-relaxed mb-4";
const NOTE = "text-xs text-[#2C2C2C]/55 leading-relaxed";
const TD = "p-3 border-b border-[#E5DCCF] align-top leading-relaxed";

export default function MirayuReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "みらいゆ結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          みらいゆ結婚相談所の口コミ・評判と料金｜月会費5,000円のスマートプランの内容
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {OFFICIAL_CHECKED}（料金・サポート内容・活動の流れは同日に<a href={`${OFFICIAL}/plan/`} target="_blank" rel="noopener noreferrer" className="underline">公式サイト</a>で確認。<a href={IBJ_PAGE} target="_blank" rel="noopener noreferrer" className="underline">IBJの相談所ページ</a>は{CHECKED}時点）／当ページは提携広告（PR）を含みます</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />みらいゆ結婚相談所の特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんな相談所か</strong>：兵庫県姫路市のIBJ加盟の結婚相談所（加盟番号94426）で、運営はリースライフ合同会社です。LINEとオンライン面談が中心で、対応地域は全国です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：スマートプランは<strong>月会費5,000円・成婚料50,000円・お見合い料0円</strong>。入会金は定価40,000円、モニター価格20,000円です。1年で成婚した場合の総額は<strong>約13万〜15万円</strong>（当サイト計算）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>口コミ・評判</strong>：IBJのクチコミ1件・成婚者エピソード0件、Googleマップの口コミ1件です。成婚数は公表されていません（<a href="#reviews" className="underline text-[#A08447]">詳細</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：お相手探しや申し込みを自分で進められ、費用を抑えてIBJの会員から探したい方に適しています。定期的な面談で伴走してほしい方は、月1回面談のプロプランか仲人型の相談所との比較をおすすめします。</span></li>
          </ul>
          <p className={`${NOTE} mt-4`}>※料金は公式サイトとIBJの相談所ページの表記にもとづきます（{CHECKED}確認）。ご利用前に、公式サイトおよび無料相談にて最新の料金・契約条件をご確認ください。</p>
        </div>

        <section className="mb-12">
          <h2 className={H2}>みらいゆ結婚相談所の基本情報</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["運営", "リースライフ合同会社（同社サイトに「リースライフ合同会社が運営するIBJ正規加盟の結婚相談所」と記載）"],
                  ["所在地", "兵庫県姫路市山吹1丁目12-5（公式サイト記載）"],
                  ["加盟連盟", "IBJ（日本結婚相談所連盟）・IBJ公認加盟番号94426"],
                  ["会員数", `自社の会員数の公表なし。お相手探しはIBJの会員が対象（IBJ全体 ${IBJ_MEMBERS_LABEL}）`],
                  ["営業時間", "8:00〜23:30・年中無休（IBJの相談所ページ記載）"],
                  ["対応地域・面談", "日本全国・オンライン面談可・出張面談可"],
                  ["支払い方法", "公式サイトの記載はクレジットカード・銀行振込。IBJの相談所ページにはクレジットカード（VISA・Mastercard・JCB・AMEX・Diners）、振込、口座振替と記載"],
                  ["代表カウンセラー", "新屋敷祥平氏（IBJの相談所ページ記載。Webマーケティング会社を経営）。得意なサポートの欄には「レスポンスが早い」「LINEでいつでも相談OK」「男性のサポートが得意」などを挙げています（相談所の自己申告）"],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th className={`${TD} text-left bg-[#FAF7F2] font-medium w-[28%]`}>{k}</th>
                    <td className={TD}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            出典：<a href={`${OFFICIAL}/`} target="_blank" rel="noopener noreferrer" className="underline">みらいゆ結婚相談所 公式トップ</a>／<a href={IBJ_PAGE} target="_blank" rel="noopener noreferrer" className="underline">IBJ「みらいゆ結婚相談所」</a>／<a href="https://leaselife8.com/services/miraiyu" target="_blank" rel="noopener noreferrer" className="underline">リースライフ合同会社「結婚相談所『みらいゆ』」</a>（{CHECKED}確認）。運営会社の所在地は同社サイトに記載がありません。公式トップの「会員数No.1・成婚数No.1」は、IBJ（連盟全体）についての調査結果の表記です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>みらいゆ結婚相談所の料金プランと1年総額</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="text-left p-3 border-b border-[#E5DCCF]">項目</th>
                  {plans.map((p) => <th key={p.name} className="text-left p-3 border-b border-[#E5DCCF]">{p.name}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr><th className={`${TD} text-left bg-[#FAF7F2] font-medium`}>入会金</th>{plans.map((p) => <td key={p.name} className={TD}>定価{yen(p.listInitial)}／モニター価格{yen(p.monitorInitial)}</td>)}</tr>
                <tr><th className={`${TD} text-left bg-[#FAF7F2] font-medium`}>月会費</th>{plans.map((p) => <td key={p.name} className={TD}>{yen(p.monthly)}</td>)}</tr>
                <tr><th className={`${TD} text-left bg-[#FAF7F2] font-medium`}>成婚料</th>{plans.map((p) => <td key={p.name} className={TD}>{yen(p.success)}</td>)}</tr>
                <tr><th className={`${TD} text-left bg-[#FAF7F2] font-medium`}>お見合い料・申込数</th>{plans.map((p) => <td key={p.name} className={TD}>0円・月100名まで（申受けは無制限）</td>)}</tr>
                <tr><th className={`${TD} text-left bg-[#FAF7F2] font-medium`}>相談・面談</th>{plans.map((p) => <td key={p.name} className={TD}>{p.support}</td>)}</tr>
                <tr><th className={`${TD} text-left bg-[#FAF7F2] font-medium`}>1年で成婚した場合の総額（当サイト計算）</th>{plans.map((p) => <td key={p.name} className={`${TD} font-medium`}>モニター価格 {yen(total(p.monitorInitial, p.monthly, p.success))}／定価 {yen(total(p.listInitial, p.monthly, p.success))}</td>)}</tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-1 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・オプション：オンライン面談追加3,000円/30分、各種セミナー10,000円/回（不定期）、カウンセラー特別紹介1,000円/1名（お見合い成立時＋10,000円）、プロフィール文フル作成10,000円、申込戦略レポート5,000円。</li>
            <li>・休会は月1,000円。プラン変更は上位プランへのみ可能（入会金などの差額を支払い）。</li>
          </ul>
          <p className={NOTE}>
            ※出典：<a href={`${OFFICIAL}/plan/`} target="_blank" rel="noopener noreferrer" className="underline">公式「料金プラン」</a>・<a href={IBJ_PAGE} target="_blank" rel="noopener noreferrer" className="underline">IBJの相談所ページ</a>（{CHECKED}確認）。公式の料金表には税込・税抜の表記がなく、IBJの相談所ページでは同額が「料金（税込）」と記載されています。総額は「入会金＋月会費×12＋成婚料」で、オプションは含みません。モニター価格は体験談・アンケートに協力できる方が対象で、適用条件は無料相談で案内するとされています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>活動期間別の総額（3か月・6か月・12か月・18か月）</h2>
          <p className={P}>
            スマートプランは月会費が低いため、活動が長くなるほど他社との差が広がります。同じIBJ加盟で低価格帯の{feeOf("seven").name}（入会金{yen(feeOf("seven").initial!)}・月会費{yen(feeOf("seven").monthly!)}・成婚料{yen(feeOf("seven").success!)}）と、成婚退会した場合の総額を比べました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  {["活動期間", "スマート（モニター価格）", "スマート（定価）", "プロ（モニター価格）", feeOf("seven").name].map((h) => <th key={h} className="text-left p-3 border-b border-[#E5DCCF]">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[3, 6, 12, 18].map((m) => (
                  <tr key={m}>
                    <th className={`${TD} text-left bg-[#FAF7F2] font-medium`}>{m}か月</th>
                    <td className={TD}>{yen(termTotal(20000, 5000, 50000, m))}</td>
                    <td className={TD}>{yen(termTotal(40000, 5000, 50000, m))}</td>
                    <td className={TD}>{yen(termTotal(80000, 15000, 200000, m))}</td>
                    <td className={TD}>{yen(termTotal(feeOf("seven").initial!, feeOf("seven").monthly!, feeOf("seven").success!, m))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            計算上、スマートプランの総額が{feeOf("seven").name}を下回るのは、モニター価格では{breakEven(20000)}か月目から、定価では{breakEven(40000)}か月目からです。短期間での成婚を見込む場合は、入会金にモニター価格が適用されるかどうかで有利な相談所が変わります。
          </p>
          <p className={NOTE}>※「入会金＋月会費×月数＋成婚料」による当サイトの計算です。オプション、休会費、お見合い時の飲食代は含みません。{feeOf("seven").name}の料金は{feeCheckedOn("seven")}確認です。サポートの内容は各社で異なります。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>みらいゆ結婚相談所が向いていない方</h2>
          <p className={P}>公式サイトとIBJの相談所ページに記載されたサービス内容をもとに、ほかの相談所との比較をおすすめする条件を整理しました。</p>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4 list-disc pl-5">
            <li><strong>定期的な面談を低価格で受けたい方</strong>：スマートプランに定期面談はなく、オンライン面談は30分1回分です。月1回の面談が付くプロプランは月会費15,000円・成婚料200,000円です。</li>
            <li><strong>その日のうちに返信がほしい方</strong>：公式サイトに記載されたLINE相談の返信の目安は2営業日以内です。</li>
            <li><strong>成婚実績を確認してから選びたい方</strong>：自社の会員数・成婚数は公表されておらず、IBJの成婚者エピソードも0件です。</li>
            <li><strong>途中で費用を下げる可能性がある方</strong>：プランの変更は上位プランへのみ可能で、プロプランからスマートプランへは変更できません。</li>
          </ul>
          <p className={NOTE}>出典：<a href={`${OFFICIAL}/plan/`} target="_blank" rel="noopener noreferrer" className="underline">公式「料金プラン」</a>・<a href={`${OFFICIAL}/support/`} target="_blank" rel="noopener noreferrer" className="underline">「サポート範囲」</a>・<a href={IBJ_PAGE} target="_blank" rel="noopener noreferrer" className="underline">IBJの相談所ページ</a>（{CHECKED}確認）。向き・不向きの整理は当サイトによるものです。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>低価格帯の結婚相談所との1年総額の比較</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="text-left p-3 border-b border-[#E5DCCF]">相談所</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">月会費</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">1年で成婚した場合の総額（下限）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={TD}>みらいゆ（スマート）</td><td className={TD}>5,000円</td><td className={TD}>{yen(total(20000, 5000, 50000))}（モニター価格）〜{yen(total(40000, 5000, 50000))}（定価）</td></tr>
                {peers.map((s) => (
                  <tr key={s}>
                    <td className={TD}><Link href={`/review/${s}/`} className="text-[#A08447] underline">{feeOf(s).name}</Link></td>
                    <td className={TD}>{feeOf(s).monthlyText}</td>
                    <td className={TD}>{yen(oneYearTotal(s)!)}（{feeCheckedOn(s)}確認）</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            ※各社とも「初期費用＋月会費×12＋成婚料」の下限で計算した当サイトの目安です（お見合い料・オプションは含みません）。サポートの範囲（定期面談の有無など）は各社で異なるため、金額だけでなく内容もあわせてご確認ください。ほかの低価格帯の相談所は<Link href="/compare/cheap/" className="underline">安い結婚相談所の1年総額比較</Link>で掲載しています。
          </p>
        </section>

        <section className="mb-12" id="reviews">
          <h2 className={H2}>みらいゆ結婚相談所の口コミ・評判（掲載状況）</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="text-left p-3 border-b border-[#E5DCCF]">媒体</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">掲載件数</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">内容</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={TD}><a href={IBJ_PAGE} target="_blank" rel="noopener noreferrer" className="underline">IBJ公式サイト</a></td><td className={TD}>クチコミ1件・成婚者エピソード0件</td><td className={TD}>無料のオンライン面談を受けた方の投稿。月会費の安さ、担当者が話を丁寧に聞いたこと、料金と活動の進め方の説明に触れています</td></tr>
                <tr><td className={TD}>Googleマップ</td><td className={TD}>1件</td><td className={TD}>件数のみ確認（当サイトがPlaces APIで取得）</td></tr>
                <tr><td className={TD}><a href={`${OFFICIAL}/`} target="_blank" rel="noopener noreferrer" className="underline">公式サイト</a></td><td className={TD}>「入会を決めた方の声」2件</td><td className={TD}>兵庫県姫路市の30代女性は料金と仕組みの分かりやすさ・必要な時だけ相談できる点、兵庫県神戸市の40代男性は結婚を前提に活動する方と出会える安心感に触れています（相談所が掲載した声）</td></tr>
              </tbody>
            </table>
          </div>
          <p className={P}>
            公式サイトの料金ページには「サービス開始記念キャンペーン」と記載されており、開始から間もない相談所と考えられます。公式サイトのページタイトルには「成婚実績多数」とありますが、成婚数の公表はなく、IBJの成婚者エピソードも0件です（{CHECKED}時点）。口コミの件数が少ないため、無料相談で担当者の対応と契約条件を確認してから判断することをおすすめします。
          </p>
          <p className={NOTE}>※件数はIBJ公式サイト・公式サイトが{CHECKED}時点、Googleマップが{GMAP_CHECKED}時点です。当サイトでは各媒体の評価点は転記していません。</p>
        </section>

        <FlowGuide name="みらいゆ結婚相談所" initialFee="入会金20,000〜100,000円（プラン・モニター価格の適用で異なる）" monthlyFee="5,000〜15,000円" matchingFee="50,000〜200,000円" />

        <A8Banner ad="mirayu" />

        <section className="mb-12">
          <h2 className={H2}>よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="group bg-[#FAFAF8] rounded-xl border border-gray-100">
                <summary className="cursor-pointer px-6 py-4 font-normal text-[#2C2C2C] flex items-center justify-between tracking-wider">
                  <span className="pr-4">{f.q}</span>
                  <span className="text-[#A08447] text-xl group-open:rotate-45 transition-transform shrink-0">+</span>
                </summary>
                <div className="px-6 pb-4 text-sm text-[#2C2C2C]/60 leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/compare/cheap/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">安い結婚相談所の1年総額</Link>
            <Link href="/compare/online/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">オンライン結婚相談所の比較</Link>
            <Link href="/area/kobe/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">神戸・兵庫の結婚相談所</Link>
            <Link href="/knowledge/kaiyaku/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">解約・返金のルール</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>出典</h2>
          <ul className="space-y-2 text-xs text-[#2C2C2C]/65 leading-relaxed">
            <li>・みらいゆ結婚相談所 公式サイト「トップ」「料金プラン」「サポート範囲」「よくある質問」「活動の流れ」（miraiyu8.com・{OFFICIAL_CHECKED}確認）</li>
            <li>・IBJ公式サイト「みらいゆ結婚相談所」（加盟番号94426・{CHECKED}確認）</li>
            <li>・リースライフ合同会社「結婚相談所『みらいゆ』」（leaselife8.com・{CHECKED}確認）</li>
            <li>・Googleマップの口コミ件数：当サイトが Google Places API で取得（{GMAP_CHECKED}）</li>
          </ul>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

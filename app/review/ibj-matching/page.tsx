import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 2026-12-05 新設（12:00 成長ルーチン③・受け皿）：IBJ Matching（旧 PARTY☆PARTY・株式会社IBJ の婚活パーティー）の口コミ・評判。
// A8 提携（FOG・12/4 05e6bed で会場ページ8件に設置）の受け皿が無かったため作成。A8 の個別規約はこの機体から読めないため、
// 既存方針（料金は公式掲載額＋確認日・口コミは出典つき傾向のみ・自作の星なし）に従う。
// 事実は公式（partyparty.jp の /qa・/promise/・/party_types・/company/rule.html・初参加向け検索）と IBJ の決算説明資料・会社概要で 2026-12-05 に確認。
// 会場の Googleマップ口コミ件数は当サイトの店舗データ（2026年8月調査）の値。評価点は転記しない。
// 2026-12-17（12:00成長）: 12/9 施行の改定後の利用規約（/terms）・ガイドライン（/guideline）で確認し直し、中止時の返金・振替の失効・詐称の違約金・アプリ必須を反映。
// パーティーランク（/party_rank）・お誘い機能（/info/osasoi.html）を追加。参加費は初参加向け一覧（関東・全50ページ 1,349件）とオンライン一覧（66件）の
// 通常価格（早割・初参加価格の適用前）を当サイトで全件集計（12/17 取得・開催日 12/17〜1/31）。
// 決算説明資料（11/…pdf）の参加者数・開催本数も 12/17 に再照合（一致）。みん評の件数は 12/17 も 353件。

const CHECKED = "2026年12月17日";
const OFFICIAL = "https://www.partyparty.jp";
const IR_PDF = "https://www.ibjapan.jp/information/wp-content/uploads/2026/11/0e920da591df742a327bed4efaeeaf58.pdf";

export const metadata: Metadata = {
  title: "IBJ Matching（旧PARTY☆PARTY）の口コミ・評判｜料金・参加者数・本人確認【2026年12月確認】",
  description:
    "IBJ Matching（旧PARTY☆PARTY）の口コミ・評判を出典つきで整理しました。参加条件・本人確認・料金とキャンセル料、IBJ決算資料のパーティー参加者数（2026年1〜9月 262,251人）、会場8か所の口コミ件数を2026年12月17日確認の公式情報で掲載しています。",
  alternates: { canonical: "/review/ibj-matching/" },
};

// IBJ 2026年12月期 第3四半期 決算説明資料「マッチング事業」KPI（2025年は四半期と通期、2026年は1〜3Q）
const KPI = {
  y2025: { participants: [68980, 74818, 91179, 78791], parties: [5695, 6038, 6792, 6045], total: 313768, partiesTotal: 24570 },
  y2026: { participants: [79959, 85704, 96588], parties: [6139, 7082, 8006] },
};
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
const p25q3 = sum(KPI.y2025.participants.slice(0, 3));
const p26q3 = sum(KPI.y2026.participants);
const n25q3 = sum(KPI.y2025.parties.slice(0, 3));
const n26q3 = sum(KPI.y2026.parties);
const pct = (a: number, b: number) => (((a - b) / b) * 100).toFixed(1);
const fmt = (n: number) => n.toLocaleString("ja-JP");

// 当サイトの店舗データ（公式サイトが partyparty.jp の会場・2026年8月調査）
const VENUES: [string, string, number][] = [
  ["神戸", "IBJMatching-神戸-PARTY☆PARTY-b008", 127],
  ["梅田", "IBJMatching-梅田-6e8c", 113],
  ["大宮", "IBJMatching-大宮-PARTY☆PARTY-4880", 86],
  ["天神", "IBJMatching-天神-PARTY☆PARTY-73d9", 68],
  ["千葉", "IBJMatching-千葉-PARTY☆PARTY-1ef5", 41],
  ["栄", "IBJMatching-栄-PARTY☆PARTY-d724", 41],
  ["みなとみらい", "IBJMatching-みなとみらい-2377", 15],
  ["博多", "IBJMatching-博多-PARTY☆PARTY-7cbe", 12],
];

const faqs = [
  {
    q: "IBJ Matching と PARTY☆PARTY は同じサービスですか？",
    a: "同じサービスです。公式サイトには「PARTY☆PARTYからサービス名を変更いたしました」と記載されており、運営会社の株式会社IBJの2024年12月期決算説明資料でも、サービス名を「IBJ Matching」に変更したと説明されています。名称変更の正確な日付は、公式サイト・IR資料では確認できませんでした（2026年12月5日時点）。",
  },
  {
    q: "IBJ Matching の参加費はいくらですか？",
    a: "参加費はパーティーごとに異なります。当サイトが2026年12月17日に、公式サイトの初めての方向けパーティー（関東・1,349件）の通常価格を集計したところ、中央値は男性5,400円・女性2,000円でした。初めて参加する方は、対象のパーティーで男性3,000円・女性0円になります。会員登録は無料で、月会費はかかりません。",
  },
  {
    q: "キャンセル料はかかりますか？",
    a: "公式FAQでは、お客様都合のキャンセルは参加費分のキャンセル料がかかり、無料で申し込んだ場合は一律1,000円と案内されています。誤って申し込んだ場合は、申し込みから2時間以内（開始2時間前まで）にキャンセル手続きをすると、参加費を別のパーティーに振り替えられます。支払いはクレジットカードまたはコンビニ払いで、当日会場での支払いはできません（2026年12月17日確認）。",
  },
  {
    q: "独身であることの確認はありますか？",
    a: "参加資格は「男女共に18歳以上の独身の方」で、参加には顔写真付きの公的身分証による本人確認が必要です。公式FAQでは、身分証以外の提出物は原則不要とされています（企画や参加条件によって提出を依頼される場合があります）。2026年12月9日施行のガイドラインでは、年齢・年収・婚姻歴などに確認が必要と運営会社が判断した場合に証明書類の提出を求めること、意図的な詐称には違約金15万円を請求することが定められています。独身であることは原則として自己申告にもとづく点にご留意ください（2026年12月17日確認）。",
  },
  {
    q: "一人で参加する人は多いですか？年齢層は？",
    a: "公式FAQでは、一人で参加する方は大人数パーティーで約8割、プチお見合いパーティーで約9割と案内されています。公式の「お約束」ページでは、参加者は男性30代〜40代前半、女性20代後半〜30代が多いとしています。服装のドレスコードはありませんが、ガイドラインでは、極端にラフな服装の場合は参加を断ることがあるとされています（2026年12月17日確認）。",
  },
  {
    q: "連絡先はいつ交換しますか？マッチングしなかった相手とも連絡できますか？",
    a: "公式FAQでは、マッチングが成立した場合は終了後の顔合わせで直接交換し、成立しなかった場合も、パーティー中の連絡先送信機能で自分の連絡先を相手に渡せると案内されています。一方、パーティー中や終了後に相手へ直接連絡先の交換を依頼する行為は禁止されています。終了後に事務局を通して連絡先を取り次ぐ対応は行っていません（2026年12月17日確認）。",
  },
  {
    q: "アプリを使わずに参加できますか？",
    a: "参加できません。受付はアプリのQRコードで行います。公式のガイドラインでは、アプリが端末に非対応の場合や、スマートフォンの不携帯・通信不良・バッテリー切れなどでアプリまたはシステムを利用できない場合は参加できず、規定どおりのキャンセル料がかかるとされています（2026年12月28日確認）。",
  },
  {
    q: "プラチナパーティーやプレミアムパーティーには誰でも参加できますか？",
    a: "参加には会員ラベルの条件があります。1回の参加で「いいね」を2個以上もらうとプレミアム、3個以上もらうとプラチナのラベルに切り替わり、対応するパーティーに申し込めます。登録直後はレギュラーで、レギュラーパーティーのみ参加できます。なお、一部を除き、条件を満たす方の同行者はラベルに関係なく参加できます（公式「パーティーランクとは」、2026年12月17日確認）。",
  },
  {
    q: "結婚相談所とどちらがよいですか？",
    a: "IBJ Matching はパーティー単位で参加費を支払う形で、月会費や成婚料はかかりません。一方、独身証明書の提出は原則不要で、収入などの条件も自己申告です。結婚相談所（IBJ加盟店など）は入会時に独身証明書などの書類提出を求めるのが一般的で、費用は高くなります。まずは出会いの機会を増やしたい方はパーティー、書類で確認された相手と結婚前提で活動したい方は結婚相談所が向いています。",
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
    { "@type": "ListItem", position: 2, name: "IBJ Matching（旧PARTY☆PARTY）の口コミ・評判", item: "https://mu-su-bi-ba.com/review/ibj-matching/" },
  ],
};

const H2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const P = "text-sm text-[#2C2C2C]/80 leading-relaxed mb-4";
const NOTE = "text-xs text-[#2C2C2C]/55 leading-relaxed";
const TD = "p-3 border-b border-[#E5DCCF] align-top leading-relaxed";
const A = "underline";

export default function IbjMatchingReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "IBJ Matching（旧PARTY☆PARTY）" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          IBJ Matching（旧PARTY☆PARTY）の口コミ・評判｜料金・参加条件・本人確認
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: 2026年12月28日（中止の連絡方法・アプリ必須の出典・累計動員数の掲載場所を同日に公式で確認して改めました。参加条件・料金・本人確認は{CHECKED}と2026年12月28日に<a href={`${OFFICIAL}/qa`} target="_blank" rel="noopener noreferrer" className={A}>公式サイト</a>で確認）／当ページは提携広告（PR）を含みます
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結論：IBJ Matching の特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんなサービスか</strong>：東証プライム上場の株式会社IBJが運営する婚活パーティーです。「PARTY☆PARTY」から名称を変更しました。半個室スタイルの会場で全員と1対1で話す形式が中心で、オンラインのマッチングもあります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>規模</strong>：IBJの決算説明資料によると、パーティー参加者数は2025年が{fmt(KPI.y2025.total)}人、2026年1〜9月が{fmt(p26q3)}人で、前年同期比{pct(p26q3, p25q3)}%増でした（<a href="#scale" className="underline text-[#A08447]">詳細</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：会員登録・月会費は無料で、参加費はパーティーごとに異なり、関東の1,349件の中央値は<strong>男性5,400円・女性2,000円</strong>です（当サイト集計・<a href="#price" className="underline text-[#A08447]">詳細</a>）。初参加の方は、対象のパーティーで男性3,000円・女性0円です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>口コミ・評判</strong>：第三者の口コミサイトでは「真剣な参加者が多い」という声と、「直前に参加条件が緩和された」「男女の人数が告知と違った」という声の両方が見られます（<a href="#reviews" className="underline text-[#A08447]">詳細</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：月会費をかけずに、まず出会いの数を増やしたい方に適しています。独身証明書の提出は原則不要で条件は自己申告のため、書類で確認された相手を求める方は結婚相談所との併用をおすすめします。</span></li>
          </ul>
          <p className={`${NOTE} mt-4`}>※本ページの料金・条件は公式サイトの公表情報にもとづきます（{CHECKED}確認）。利用規約とガイドラインは、2026年12月9日施行の改定後の内容で確認しました。お申し込み前に、各パーティーのページで最新の条件をご確認ください。</p>
        </div>

        <section className="mb-12">
          <h2 className={H2}>IBJ Matching の基本情報</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["運営会社", "株式会社IBJ（東京都新宿区西新宿1-23-7 新宿ファーストウエスト12F・東京証券取引所プライム市場 証券コード6071）"],
                  ["サービス名", "IBJ Matching（公式サイトに「PARTY☆PARTYからサービス名を変更いたしました」と記載。会社の沿革では、婚活パーティー事業を2006年に承継）"],
                  ["届出", "インターネット異性紹介事業 届出受理番号 30090228000"],
                  ["パーティーの形式", "全員と1対1で約8分ずつ話す8対8、約5分ずつ話す12対12など。プロフィールの確認やカップリングは参加者自身のスマートフォンで行います"],
                  ["所要時間・人数", "約1時間30分〜2時間。8対8で募集した場合の最少開催人数は4対4"],
                  ["会場", "公式サイトのフッターの表記は「全国56店舗の直営店舗」（当サイトの店舗データでは、公式サイトが partyparty.jp の会場8か所を掲載）"],
                  ["オンライン・アプリ", "オンラインマッチングあり。受付や進行に公式アプリ（iOS・Android）を使うため、アプリのダウンロードが必要です"],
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
            出典：<a href={`${OFFICIAL}/qa`} target="_blank" rel="noopener noreferrer" className={A}>公式「よくある質問」</a>／<a href={`${OFFICIAL}/party_types`} target="_blank" rel="noopener noreferrer" className={A}>パーティーの種類</a>／<a href={`${OFFICIAL}/company/rule.html`} target="_blank" rel="noopener noreferrer" className={A}>特定商取引法に基づく表記</a>／<a href="https://www.ibjapan.jp/corporate/overview.html" target="_blank" rel="noopener noreferrer" className={A}>株式会社IBJ 会社概要</a>（{CHECKED}確認）。会場数について、IBJの会社概要では「IBJ婚活パーティーラウンジ：24店（2026年8月）」と記載されています。会場数は、公式サイト内の会場一覧・IBJの会社概要で異なる数が記載されているため、表にはフッターの表記を掲載しています。
          </p>
        </section>

        <section className="mb-12" id="scale">
          <h2 className={H2}>パーティー参加者数・開催本数（IBJ 決算説明資料）</h2>
          <p className={P}>
            株式会社IBJの決算説明資料（2026年12月期 第3四半期）に掲載されている「マッチング事業」の指標を、当サイトで年・期間ごとに集計しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="text-left p-3 border-b border-[#E5DCCF]">期間</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">パーティー参加者数</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">パーティー開催本数</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">1本あたりの参加者（当サイト計算）</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={TD}>2025年 通期</td><td className={TD}>{fmt(KPI.y2025.total)}人</td><td className={TD}>{fmt(KPI.y2025.partiesTotal)}本</td><td className={TD}>約{(KPI.y2025.total / KPI.y2025.partiesTotal).toFixed(1)}人</td></tr>
                <tr><td className={TD}>2025年 1〜9月</td><td className={TD}>{fmt(p25q3)}人</td><td className={TD}>{fmt(n25q3)}本</td><td className={TD}>約{(p25q3 / n25q3).toFixed(1)}人</td></tr>
                <tr><td className={TD}>2026年 1〜9月</td><td className={TD}>{fmt(p26q3)}人（前年同期比 {pct(p26q3, p25q3)}%増）</td><td className={TD}>{fmt(n26q3)}本（同 {pct(n26q3, n25q3)}%増）</td><td className={TD}>約{(p26q3 / n26q3).toFixed(1)}人</td></tr>
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            出典：<a href={IR_PDF} target="_blank" rel="noopener noreferrer" className={A}>株式会社IBJ 2026年12月期 第3四半期 決算説明資料</a>（{CHECKED}確認）。1〜9月の値は四半期の値を当サイトで合計したものです。参加者数は延べ人数で、同じ方が複数回参加した場合はそれぞれ数えられていると考えられます。公式サイトのページ説明文（検索結果などに表示される説明）には「累計動員数510万人を突破」とあります。画面の本文では確認できなかったため、当サイトでは参考値として扱っています（2026年12月28日確認）。
          </p>
        </section>

        <section className="mb-12" id="price">
          <h2 className={H2}>参加費の相場（関東1,349件を当サイトで集計）</h2>
          <p className={P}>
            公式サイトの「初めての方向けパーティー」に掲載されていた関東の全1,349件（開催日は2026年12月17日〜2027年1月31日）について、通常価格を当サイトで集計しました。男性の参加費は3,900円〜8,500円で、5,000円台が約6割を占めます。女性は0円〜4,400円で、1,349件すべてで男性のほうが高く設定されています。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2]"><th className="text-left p-3 border-b border-[#E5DCCF]">対象</th><th className="text-left p-3 border-b border-[#E5DCCF]">件数</th><th className="text-left p-3 border-b border-[#E5DCCF]">男性（中央値）</th><th className="text-left p-3 border-b border-[#E5DCCF]">女性（中央値）</th><th className="text-left p-3 border-b border-[#E5DCCF]">範囲</th></tr></thead>
              <tbody>
                {[
                  ["初めての方向けパーティー（関東・通常価格）", "1,349件", "5,400円", "2,000円", "男性3,900〜8,500円／女性0〜4,400円"],
                  ["初めての方の適用価格", "対象パーティーのみ", "3,000円", "0円", "初参加の方に限定"],
                  ["オンラインマッチング（関東・30分が中心）", "66件", "2,400円", "500円", "66件すべて同額"],
                ].map((r) => (
                  <tr key={r[0]}>{r.map((c) => <td key={c} className={TD}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[320px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2]"><th className="text-left p-3 border-b border-[#E5DCCF]">男性の参加費</th><th className="text-left p-3 border-b border-[#E5DCCF]">件数（割合）</th></tr></thead>
              <tbody>
                {[
                  ["4,500円未満", "130件（9.6%）"],
                  ["4,500〜4,999円", "376件（27.9%）"],
                  ["5,000〜5,499円", "599件（44.4%）"],
                  ["5,500〜5,999円", "188件（13.9%）"],
                  ["6,000円以上", "56件（4.2%）"],
                ].map((r) => (
                  <tr key={r[0]}>{r.map((c) => <td key={c} className={TD}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            出典：公式サイト<a href={`${OFFICIAL}/party_hope_search/ppbeginner/search`} target="_blank" rel="noopener noreferrer" className={A}>「お試し婚活パーティー・街コン」（関東）</a>・<a href={`${OFFICIAL}/party_type_search/online-kon/search`} target="_blank" rel="noopener noreferrer" className={A}>「オンラインマッチング」（関東）</a>の一覧（{CHECKED}取得・当サイト集計）。早割・初参加価格・クーポンを適用する前の金額です。関東以外の地域や、一覧に含まれない企画は集計の対象外で、掲載内容は随時変わります。趣味コンの参加費は<Link href="/knowledge/shumi/" className={A}>婚活と趣味</Link>のページで集計しています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>料金・支払い・キャンセル料</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["会員登録・月会費", "無料（公式「会員登録は無料で月会費はかかりません」）"],
                  ["参加費", "パーティーごとに設定し、各パーティーのページに表示（特定商取引法に基づく表記）"],
                  ["初参加の料金", "対象パーティーで「女性無料・男性3,000円」（初めて参加する方限定）"],
                  ["支払い方法", "クレジットカード（VISA・MasterCard・JCB・AMEX）・コンビニ払い。当日会場での支払いはできません"],
                  ["キャンセル料", "お客様都合のキャンセルは参加費分。無料で申し込んだ場合は一律1,000円（税込）。誤って申し込んだ場合は、申し込みから2時間以内（開始2時間前まで）の手続きで別のパーティーに振り替えられます"],
                  ["遅刻", "開始から30分以上遅れた場合は参加できず、返金・振替もありません。30分未満の遅刻でも、進んだトーク時間の補填はありません（公式FAQ）"],
                  ["途中退席", "原則として控えるよう案内されています。利用者都合の途中退席では返金・減額はありません（利用規約第3条）"],
                  ["主催者都合の中止", "別のパーティーへの振替、または返金（利用規約第3条）。災害・悪天候などによる中止は振替で対応します。中止の連絡は開始時刻の90分前までにSMS・メールで届き、電話での連絡は原則ありません（公式「よくある質問」・2026年12月28日確認）"],
                  ["振替金の使い方", "1円単位で使えます。差額をコンビニ払いにすると手数料210円がかかります。今後参加の予定がない場合は返金に変更でき、振込手数料は運営会社の負担です。退会した場合、または取得から5年が経過した場合は失効します"],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th className={`${TD} text-left bg-[#FAF7F2] font-medium w-[30%]`}>{k}</th>
                    <td className={TD}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            出典：<a href={`${OFFICIAL}/qa`} target="_blank" rel="noopener noreferrer" className={A}>公式「よくある質問」</a>・<a href={`${OFFICIAL}/promise/`} target="_blank" rel="noopener noreferrer" className={A}>お約束</a>・<a href={`${OFFICIAL}/party_hope_search/ppbeginner/search`} target="_blank" rel="noopener noreferrer" className={A}>初めての方向けパーティー</a>・<a href={`${OFFICIAL}/terms`} target="_blank" rel="noopener noreferrer" className={A}>利用規約（2026年12月9日施行）</a>（{CHECKED}確認）。特定商取引法に基づく表記には支払い方法として「現金」の記載もありますが、FAQでは当日会場での支払いはできないと案内されています。結婚相談所の費用との比較は<Link href="/knowledge/cost/" className={A}>結婚相談所の料金相場</Link>をご覧ください。
          </p>
        </section>

        <section className="mb-12" id="rank">
          <h2 className={H2}>パーティーランクと会員ラベル・お誘い機能</h2>
          <p className={P}>
            IBJ Matching のパーティーには3つのランクがあり、1回の参加でもらった「いいね」の数で切り替わる会員ラベルによって、申し込める範囲が決まります。初めての方はレギュラーから始まります。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2]"><th className="text-left p-3 border-b border-[#E5DCCF]">会員ラベル</th><th className="text-left p-3 border-b border-[#E5DCCF]">切り替わる条件</th><th className="text-left p-3 border-b border-[#E5DCCF]">参加できるパーティー</th></tr></thead>
              <tbody>
                {[
                  ["レギュラー", "登録直後", "レギュラーパーティー"],
                  ["プレミアム", "1回の参加で「いいね」を2個以上もらう", "レギュラー・プレミアム"],
                  ["プラチナ", "1回の参加で「いいね」を3個以上もらう", "プラチナを含むすべてのパーティー"],
                ].map((r) => (
                  <tr key={r[0]}>{r.map((c) => <td key={c} className={TD}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            会員検索で見つけた相手を、自分が参加する予定のイベントに誘える「お誘い機能」もあります。1つのイベントにつき5人まで誘うことができ、誘われた方は参加費が1,000円引きになります（初参加価格が適用される方は対象外）。会員検索は初期設定でオンになっており、年齢・お住まい・職業・年収・婚姻歴・メイン写真などがほかの会員に表示されます。表示を希望しない方は、設定をオフに変更してください。
          </p>
          <p className={NOTE}>
            出典：<a href={`${OFFICIAL}/party_rank`} target="_blank" rel="noopener noreferrer" className={A}>公式「パーティーランクとは」</a>・<a href={`${OFFICIAL}/info/osasoi.html`} target="_blank" rel="noopener noreferrer" className={A}>「お誘い機能とは」</a>・<a href={`${OFFICIAL}/guideline`} target="_blank" rel="noopener noreferrer" className={A}>ガイドライン</a>（{CHECKED}確認）。プレミアム・プラチナのパーティーには、一部を除き、条件を満たす方の同行者も参加できます。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>参加条件と本人確認</h2>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4 list-disc pl-5">
            <li>参加資格は「男女共に18歳以上の独身の方」。既婚の方（内縁関係・同棲中を含む）は参加できません。</li>
            <li>年齢の条件に「位」と付いているパーティーは、その範囲の＋3歳まで参加できます。</li>
            <li>顔写真付きの公的身分証による本人確認が必要です。会場で提示する場合は原本に限られ、コピーやスマートフォンの画像は使えません。事前にオンラインで確認が完了した場合、以降の提示は原則不要です。</li>
            <li>身分証以外の提出物は原則不要で、年収や婚姻歴は自己申告です。ただし、運営会社が確認が必要と判断した場合は証明書類の提出を求められ、正当な理由なく拒否すると利用を断られることがあります。</li>
            <li>意図的なプロフィールの詐称や悪質な規約違反には、違約金15万円の請求が定められています（2026年12月9日施行のガイドライン）。虚偽の登録が判明した場合は、以後の参加を断られます。</li>
            <li>参加者の年齢層は、男性30代〜40代前半、女性20代後半〜30代が多いと公式が案内しています。</li>
            <li>一人での参加は、大人数パーティーで約8割、プチお見合いパーティーで約9割です。</li>
            <li>ドレスコードはありませんが、極端にラフな服装などで不快感を与えると判断された場合は、参加を断られることがあります。</li>
          </ul>
          <p className={NOTE}>
            出典：<a href={`${OFFICIAL}/qa`} target="_blank" rel="noopener noreferrer" className={A}>公式「よくある質問」</a>・<a href={`${OFFICIAL}/promise/`} target="_blank" rel="noopener noreferrer" className={A}>お約束</a>・<a href={`${OFFICIAL}/guideline`} target="_blank" rel="noopener noreferrer" className={A}>ガイドライン</a>（{CHECKED}確認）。カップリング率・成婚率は、サービス全体の数値としては公表されていません（公式サイトにはパーティーごとの成立組数の報告が掲載されています）。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>婚活パーティー・街コン・オンラインの違い</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2]"><th className="text-left p-3 border-b border-[#E5DCCF]">形式</th><th className="text-left p-3 border-b border-[#E5DCCF]">内容</th><th className="text-left p-3 border-b border-[#E5DCCF]">マッチング・連絡先</th></tr></thead>
              <tbody>
                {[
                  ["婚活パーティー（個室8対8・12対12）", "半個室の会場で、参加者全員と1対1で約5〜8分ずつ話します", "最終投票で結果を発表。成立しなくても連絡先送信機能を使えます"],
                  ["街コン・趣味コン・食事付き", "男女6対6〜20対20などのグループで、食事や体験を楽しみます", "マッチングはなく、連絡先は自由に交換できます"],
                  ["オンラインマッチング", "自宅などから参加。掲載中の枠は30分が中心です", "企画ごとに異なるため、各ページでご確認ください"],
                ].map((r) => (
                  <tr key={r[0]}>{r.map((c) => <td key={c} className={TD}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={`${OFFICIAL}/party_types`} target="_blank" rel="noopener noreferrer" className={A}>公式「パーティータイプ紹介」</a>（{CHECKED}確認）。開催人数や進行方法は会場・企画によって異なります。</p>
        </section>

        <section className="mb-12" id="reviews">
          <h2 className={H2}>IBJ Matching の口コミ・評判（傾向）</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div className="border border-[#E5DCCF] rounded-xl p-5">
              <p className="text-sm font-medium text-[#A08447] mb-2">良い口コミの傾向</p>
              <ul className="space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed list-disc pl-5">
                <li>結婚を真剣に考えている参加者が多いという声</li>
                <li>パーティーをきっかけに交際・結婚したという声</li>
                <li>条件の合うパーティーを選べば出会いにつながるという声</li>
              </ul>
            </div>
            <div className="border border-[#E5DCCF] rounded-xl p-5">
              <p className="text-sm font-medium text-[#A08447] mb-2">気になる口コミの傾向</p>
              <ul className="space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed list-disc pl-5">
                <li>開催直前に参加条件（年齢・年収など）が緩和されたという声</li>
                <li>男女の参加人数が告知と違ったという声</li>
                <li>年収などが自己申告で、確認されていない点を不安視する声</li>
              </ul>
            </div>
          </div>
          <p className={P}>
            男女の人数差について、公式FAQでは「男女比は±2~3名様までになるよう徹底管理」としつつ、募集締め切り後のキャンセルによっては例外があるとしています。改定後のガイドラインでも、表示された人数や男女比は当日の参加人数を保証するものではなく、直前のキャンセルにより最少開催人数を下回って開催する場合があると明記されています。申し込み人数の事前開示も行っていないため、人数を重視する方は、この点を踏まえてお申し込みください。
          </p>
          <h3 className="text-base font-medium mb-3 text-[#2C2C2C]">会場ごとのGoogleマップ口コミ件数（当サイトの店舗ページ）</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="text-left p-3 border-b border-[#E5DCCF]">会場</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">口コミ件数</th>
                </tr>
              </thead>
              <tbody>
                {VENUES.map(([name, slug, count]) => (
                  <tr key={slug}>
                    <td className={TD}><Link href={`/agency/${encodeURIComponent(slug)}/`} className="text-[#A08447] underline">IBJ Matching {name}</Link></td>
                    <td className={TD}>{count}件</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            口コミの出典（本文は転載せず、傾向のみを要約しています）：<a href="https://minhyo.jp/partyparty" target="_blank" rel="noopener noreferrer nofollow" className={A}>みん評「PARTY☆PARTY」</a>（{CHECKED}確認時点で353件の投稿。同サイトは厳しい意見が集まりやすい旨を明記しています）。会場の口コミ件数は当サイトの店舗データ（2026年8月調査）の値で、8会場の合計は{fmt(VENUES.reduce((s, v) => s + v[2], 0))}件です。当サイトでは各媒体の評価点は転記していません。
          </p>
        </section>

        <A8Banner ad="ibjmatching" />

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
            <Link href="/knowledge/yurakucho/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">有楽町の婚活パーティー</Link>
            <Link href="/review/ibj-members/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">IBJメンバーズ（IBJ直営の結婚相談所）</Link>
            <Link href="/knowledge/kekkonsoudanjo-toha/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所とは（婚活パーティーとの違い）</Link>
            <Link href="/knowledge/shumi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">趣味コンの参加費</Link>
            <Link href="/compare/online/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">オンライン結婚相談所の比較</Link>
            <Link href="/compare/cheap/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">費用が安い結婚相談所</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金相場</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>出典</h2>
          <ul className="space-y-2 text-xs text-[#2C2C2C]/65 leading-relaxed">
            <li>・IBJ Matching 公式サイト「よくある質問」「お約束」「パーティーの種類」「パーティーランクとは」「お誘い機能とは」「利用規約」「ガイドライン」「特定商取引法に基づく表記」「初めての方向けパーティー」（partyparty.jp・{CHECKED}確認）</li>
            <li>・株式会社IBJ「会社概要」・2026年12月期 第3四半期 決算説明資料（{CHECKED}確認）・「沿革」・2024年12月期 決算説明資料（2026年12月5日確認）</li>
            <li>・みん評「PARTY☆PARTY」（{CHECKED}確認）</li>
            <li>・会場のGoogleマップ口コミ件数：当サイトの店舗データ（2026年8月調査）</li>
          </ul>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, feeCheckedOn, feeOf, oneYearTotal, yen } from "@/data/fees";

// 2026-12-28 新設：リトマリ（合同会社アクチュアライゼーション・東京都渋谷区・IBJ online を使うオンライン婚活サービス）の料金と仕組み。
// 値はすべて公式サイトほかを curl で取得して確認（2026-12-28）。取得HTML・計算は /tmp/kw1228e-mu/review-ritomari/ に保存。
// ■ 料金・キャンセル料・支払方法・利用条件・退会・返金：https://ritomari.com/tokushoho/（特定商取引法に基づく表記）
// ■ 料金・審査の目安（3営業日）・男性の利用条件・キャンセル料の条件・日程変更の期限・最低利用期間・損害賠償：https://ritomari.com/terms/（利用規約 第4・5・7・8・11・18条）
// ■ 返金保証の条件（13項目）・申請期間：https://ritomari.com/refund/（月会費返金保証規定）
// ■ 本人確認書類・休会・交際期間6か月・住所の公開範囲・クーリング・オフ・支払方法：https://ritomari.com/faq/
// ■ 運営会社・代表者・所在地・資本金：https://ritomari.com/company/
// ■ 申込み月50件・トライアルデート回数無制限・平均約2日（2026年1月実績）・ウェルスマへの移行：https://ritomari.com/（トップページ）
// ■ IBJ online の運営者・加盟店数23社・登録会員数41,307名・加盟ブランド一覧：https://www.ibjonline.jp/ ・ https://www.ibjonline.jp/brands/ ・ https://www.ibjonline.jp/member/static/specified_commercial_transactions_act/
// ■ ウェルスマが同じ運営会社であること：https://www.wealsma.com/company/（会社名 合同会社アクチュアライゼーション）・https://www.ibjapan.com/area/tokyo/00290/（IBJ公認加盟番号00290・同じ所在地）
// ■ 計算式：期間の総額＝月会費8,800円×月数（登録料・成婚料0円）。他社は data/fees.ts の oneYearTotal()（3項目がそろう22社・中央値399,200円。/knowledge/cost/ と同じ母数）。
//   リトマリは FEES に追加していない。計算の再現：/tmp/kw1228e-mu/review-ritomari/scripts/calc.py → ritomari-fees.csv・fees-ts-1y.csv
// ■ 確認できなかったこと：IBJ online の有料オプション（IBJ online+）の料金、会員の男女比・年齢構成、成婚者数・成婚率、第三者サイトの評点と件数、契約概要書面の内容。

const CHECKED = "2026年12月28日";
const URL_TOP = "https://ritomari.com/";
const URL_TOKUSHO = "https://ritomari.com/tokushoho/";
const URL_TERMS = "https://ritomari.com/terms/";
const URL_REFUND = "https://ritomari.com/refund/";
const URL_FAQ = "https://ritomari.com/faq/";
const URL_COMPANY = "https://ritomari.com/company/";
const URL_IBJO = "https://www.ibjonline.jp/";
const URL_IBJO_BRANDS = "https://www.ibjonline.jp/brands/";
const URL_IBJO_TOKUSHO = "https://www.ibjonline.jp/member/static/specified_commercial_transactions_act/";
const URL_WS_COMPANY = "https://www.wealsma.com/company/";
const URL_IBJ_WS = "https://www.ibjapan.com/area/tokyo/00290/";

const MONTHLY = 8800;
const CANCEL = 5000;
const total = (months: number, cancels = 0) => MONTHLY * months + CANCEL * cancels;
const periods = [1, 3, 6, 12, 24];

// 他社比較（data/fees.ts で3項目がそろう社。/knowledge/cost/ と同じ母数）
const others = FEES.map((f) => ({ slug: f.slug, total: oneYearTotal(f.slug) }))
  .filter((r): r is { slug: string; total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);
const mid = Math.floor(others.length / 2);
const medianTotal = others.length % 2 ? others[mid].total : (others[mid - 1].total + others[mid].total) / 2;
const lowerThanRitomari = others.filter((r) => r.total < total(12)).length;
// IBJ online の加盟ブランド一覧に載っている社と、同じ運営会社のウェルスマ
const peerSlugs = ["seven", "en-konkatsu", "wellsma", "ringbell", "zwei"];
const compareRows = [
  ...peerSlugs.map((slug) => ({ name: feeOf(slug).name, href: `/review/${slug}/`, monthly: feeOf(slug).monthlyText, total: oneYearTotal(slug), note: `${feeCheckedOn(slug)}確認` })),
  { name: "リトマリ", href: "", monthly: `月会費${yen(MONTHLY)}`, total: total(12), note: `${CHECKED}確認` },
]
  .filter((r): r is typeof r & { total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);

export const metadata: Metadata = {
  title: "リトマリの料金と仕組み｜月会費8,800円・成婚料0円のIBJ online婚活を公式で確認",
  description:
    "リトマリ（合同会社アクチュアライゼーション運営）の料金を公式サイトで確認しました。月会費8,800円、登録料・成婚料0円で、1年の総額は105,600円です。キャンセル料5,000円、90日間の返金保証の条件、IBJ onlineとIBJ加盟店の違いを整理しています。",
  alternates: { canonical: "/review/ritomari/" },
};

const faqs = [
  {
    q: "リトマリの料金はいくらですか？",
    a: "公式の特定商取引法に基づく表記では、月会費8,800円（税込）、登録料・成婚料0円です。最低利用期間はなく、支払いはクレジットカードのみです。日程確定後のトライアルデートをキャンセルした場合などは1件5,000円（税込）のキャンセル料がかかり、IBJ online上の有料オプションやアプリ内課金は月会費に含まれません（2026年12月28日確認）。",
  },
  {
    q: "1年間利用した場合の総額はいくらですか？",
    a: `月会費8,800円×12か月で${yen(total(12))}です（当サイト計算）。入会金・成婚料はかかりません。キャンセル料が1回発生した場合は${yen(total(12, 1))}になります。トライアルデートの飲食代・交通費は含みません。`,
  },
  {
    q: "リトマリは結婚相談所ですか？",
    a: "公式サイトのよくある質問では、マッチングアプリの気軽さと結婚相談所の安心感を組み合わせた「オンライン結婚相談所」と説明しています。相手探しには株式会社IBJが提供する「IBJ online」を使い、リトマリはIBJ onlineの加盟ブランド一覧に掲載されています。担当者がお見合いを調整する仲人型ではなく、会員が自分で検索・申込みを行う形式です。",
  },
  {
    q: "IBJ加盟の結婚相談所と同じ会員に申し込めますか？",
    a: "同じではありません。リトマリの解説記事では、IBJ onlineはIBJ加盟の結婚相談所が使う「IBJS」とは別の会員ネットワークと説明しています。IBJ onlineの公式サイトでは、登録会員数を41,307名、加盟店数を23社と掲載しています（2026年12月28日確認）。",
  },
  {
    q: "返金保証はどのような条件ですか？",
    a: "初回決済日から90日以内に一度もマッチングが成立しなかった場合、その期間に支払った月会費を返金する制度です。ただし、90日間で90件以上の申込みをすること、受けた申込みが10件以下であること、7日以内にプロフィールを公開することなど13項目の条件をすべて満たす必要があります。申請は90日が経過した日から10日以内です。",
  },
  {
    q: "退会や休会はできますか？",
    a: "退会はいつでも申請できます。次回決済日の10日前までに申請が完了すれば、次回の月会費は決済されません。期限を過ぎた場合は次回の月会費が決済され、更新後の契約期間の満了日に退会となります。休会制度はありません。",
  },
  {
    q: "リトマリの口コミ・評判はどこで確認できますか？",
    a: "リトマリの公式トップページには「利用者の声」が3件掲載されていますが、運営会社が掲載したもので、写真はイメージと注記されています。当サイトでは、件数と評点を確認できる第三者の口コミ掲載先を確認できなかったため、評判の集計は掲載していません。",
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
  headline: "リトマリの料金と仕組み｜月会費8,800円・成婚料0円のIBJ online婚活",
  description: "リトマリの月会費・キャンセル料・返金保証の条件・退会の期限を公式サイトで確認し、1年総額、他の結婚相談所との比較、IBJ onlineとIBJ加盟店の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/review/ritomari/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の比較", item: "https://mu-su-bi-ba.com/compare/" },
    { "@type": "ListItem", position: 3, name: "リトマリの料金と仕組み", item: "https://mu-su-bi-ba.com/review/ritomari/" },
  ],
};

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const H2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const H3 = "text-base font-medium text-[#2C2C2C] mb-3 mt-8";
const P = "text-sm text-[#2C2C2C]/80 leading-relaxed mb-4";
const NOTE = "text-xs text-[#2C2C2C]/55 leading-relaxed";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75 align-top";
const lnk = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const refundConditions = [
  "リトマリを初めて有料で利用すること",
  "初回決済日から7日以内に、必要書類の提出・プロフィール登録・写真設定を終えてプロフィールを公開していること",
  "本人の顔が写っている写真を1枚以上設定していること",
  "プロフィールの必須項目と、入力できる任意項目をすべて入力していること",
  "自己PRを200文字以上入力していること",
  "初回決済日から90日間で90件以上の申込みをしていること",
  "同じ90日間に受けた申込みが10件以下であること",
  "受けた申込みに期限内に回答していること",
  "90日未満で退会していないこと",
  "支払いの遅延・決済失敗・チャージバック、規約違反・虚偽申告がないこと",
];

export default function RitomariFee() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の比較", href: "/compare/" }, { name: "リトマリの料金と仕組み" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          リトマリの料金と仕組み｜月会費8,800円・成婚料0円のIBJ online婚活を公式で確認
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金は同日に<a href={URL_TOKUSHO} {...ext}>公式の特定商取引法に基づく表記</a>と<a href={URL_TERMS} {...ext}>利用規約</a>で確認。金額はすべて税込）／当ページは提携広告（PR）を含みます</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />リトマリの料金と特徴
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：月会費<strong>8,800円</strong>のみで、登録料・成婚料は<strong>0円</strong>です。最低利用期間はありません。日程確定後のトライアルデートのキャンセルなどには1件<strong>5,000円</strong>のキャンセル料がかかります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>1年間の総額</strong>は{yen(total(12))}です（当サイト計算）。当サイトが料金を確認している結婚相談所のうち、3項目の金額を公表している{others.length}社の1年総額（中央値{yen(medianTotal)}）より低い金額です。ただし、担当者がお見合いを調整する仲人型のサポートは含まれません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>仕組み</strong>：株式会社IBJが提供する「IBJ online」のアプリで、会員が自分で相手を検索して申し込みます（月50件まで）。会員同士のメッセージ機能はなく、マッチング後はトライアルデート（初めて会う機会）の日程調整に進みます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>運営</strong>：合同会社アクチュアライゼーション（東京都渋谷区）です。同社はIBJ加盟のオンライン仲人型結婚相談所「ウェルスマ」も運営しています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={H2}>料金の内訳と追加でかかる費用</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[160px]`}>項目</th><th className={th}>金額・条件</th></tr>
              </thead>
              <tbody>
                {[
                  ["登録料（入会金）", "0円"],
                  ["月会費", "8,800円（入会日を基準に1か月ごとの自動決済。日割り計算なし）"],
                  ["お見合い料（トライアルデート）", "リトマリへの追加料金なし・回数の制限なし（飲食代・交通費は自己負担）"],
                  ["成婚料", "0円"],
                  ["キャンセル料", "1件5,000円（日程確定後のキャンセル、不参加、15分以上の遅刻で相手が実施できないと判断した場合、日程確定済みのまま退会した場合）"],
                  ["月会費に含まれない費用", "IBJ online上の有料オプション・追加機能・アプリ内課金"],
                  ["支払い方法", "クレジットカードのみ（Squareの決済システム）。振込・口座振替は不可"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{k}</td><td className={td}>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            <a href={URL_TERMS} {...ext}>利用規約の第11条</a>では、トライアルデートの日程変更は前日の14時59分まで可能で、前日の15時以降はキャンセルのみになると定めています。初回の月会費は入会申込フォームの送信時に決済され、本人確認やアカウント開設を経てIBJ onlineで活動を始める日が後になっても、月会費の起算日は変わりません（<a href={URL_FAQ} {...ext}>よくある質問</a>）。入会審査は原則3営業日以内が目安とされています。キャンペーンが適用される場合は、申込画面に表示された金額が適用されます。
          </p>
          <p className={NOTE}>出典：<a href={URL_TOKUSHO} {...ext}>リトマリ「特定商取引法に基づく表記」</a>、<a href={URL_TERMS} {...ext}>「利用規約」第5・7・8・11条</a>、<a href={URL_FAQ} {...ext}>「よくある質問」</a>（{CHECKED}確認）。IBJ onlineの有料オプション「IBJ online+」について、IBJ onlineの<a href={URL_IBJO_TOKUSHO} {...ext}>特定商取引法に基づく表記</a>では、料金と機能は購入時にアプリ内で確認するよう記載されており、金額は確認できませんでした。お見合いのキャンセル料の他社との比較は<Link href="/knowledge/omiai-cancel/" className={lnk}>お見合いのキャンセル料</Link>に掲載しています。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>利用期間ごとの総額</h2>
          <p className={P}>
            リトマリは入会金・成婚料がかからないため、総額は活動した月数で決まります。キャンセル料が0回の場合と1回発生した場合を計算しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[120px]`}>活動期間</th><th className={th}>月会費の合計</th><th className={th}>キャンセル料1回を含む場合</th></tr>
              </thead>
              <tbody>
                {periods.map((m) => (
                  <tr key={m} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{m}か月</td><td className={td}>{yen(total(m))}</td><td className={td}>{yen(total(m, 1))}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>※総額＝月会費8,800円×月数＋キャンセル料5,000円×回数（当サイト計算）。IBJ onlineの有料オプション、トライアルデートの飲食代・交通費は含みません。返金保証が適用された場合は、初回決済日から90日以内に支払った月会費が返金されます。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>他の結婚相談所との1年総額の比較</h2>
          <p className={P}>
            他社と条件をそろえるため、「入会金（初期費用）＋月会費×12か月＋成婚料」で比較しています。当サイトが料金を確認している相談所のうち、3項目の金額を公表している{others.length}社の総額は{yen(others[0].total)}〜{yen(others[others.length - 1].total)}、中央値は{yen(medianTotal)}です。リトマリの{yen(total(12))}より低い社は{others.length}社中{lowerThanRitomari}社でした。下の表は、IBJ onlineの加盟ブランド一覧に掲載されている4社と、リトマリと同じ運営会社のウェルスマを、金額の低い順に並べたものです。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[200px]`}>相談所・サービス</th><th className={th}>月会費</th><th className={th}>1年で成婚した場合の総額</th><th className={th}>料金の確認日</th></tr></thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.name} className={`border-t border-[#E5DCCF]${r.href ? "" : " bg-[#FAF7F2]"}`}>
                    <td className={`${td} font-medium`}>{r.href ? <Link href={r.href} className={lnk}>{r.name}</Link> : r.name}</td><td className={td}>{r.monthly}</td><td className={td}>{yen(r.total)}</td><td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            金額の差は、サポートの範囲と相手探しの範囲の違いによるものです。他社の多くは、担当者がお見合いの日程を調整し、交際の進め方を助言する仲人型のサポートを料金に含んでいます。リトマリは、会員が自分で検索・申込みを行い、困ったときにカウンセラーチームへチャットで相談する形式です。<a href={URL_FAQ} {...ext}>公式のよくある質問</a>では、低価格の理由を、オンライン完結を前提に店舗運営や人的サポートの費用を抑えているためと説明しています。
          </p>
          <p className={NOTE}>※当サイトの計算値です。他社は公表されている料金の下限で計算しており、プランやIBJ onlineを使うコースによって総額が変わる場合があります。お見合い料・オプション・割引は含みません。IBJ onlineの加盟ブランドの一覧は<a href={URL_IBJO_BRANDS} {...ext}>IBJ online「加盟ブランドを見る」</a>（{CHECKED}確認）によります。各社の内訳は<Link href="/knowledge/cost/" className="underline">結婚相談所の料金比較</Link>に掲載しています。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>IBJ onlineとIBJ加盟の結婚相談所の違い</h2>
          <p className={P}>
            <a href={URL_IBJO} {...ext}>IBJ onlineの公式サイト</a>では、IBJ onlineを「マッチングアプリの手軽さ」と「結婚相談所の真剣さ」を兼ね備えたサービスと説明し、加盟店数を23社、登録会員数を41,307名と掲載しています（見出しは「2026年11月データ」、会員数の注記は「2026年5月時点」）。会員は加盟ブランドのIBJ onlineコースに入会し、共通のアプリで活動します。<a href={URL_IBJO_BRANDS} {...ext}>加盟ブランドの一覧</a>には、IBJ直営のブライダルネット・youbrideのほか、リトマリを含む19ブランドが掲載されています。
          </p>
          <p className={P}>
            リトマリの解説記事「<a href="https://ritomari.com/ibj-online/" {...ext}>IBJ Onlineとは</a>」では、IBJ onlineはIBJ加盟の結婚相談所の会員が使う「IBJS」とは別の会員ネットワークであり、両者の会員数を足して考えないよう説明しています。IBJ加盟の相談所の会員に申し込みたい場合は、IBJ加盟の相談所への入会が必要です。リトマリでは、同じ運営会社のウェルスマ（IBJ公認加盟番号00290）へ、プロフィールなどを引き継いで移行できると<a href={URL_TOP} {...ext}>公式トップページ</a>に記載されています。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[140px]`}>項目</th><th className={th}>リトマリ（IBJ online）</th><th className={th}>参考：同じ運営会社のウェルスマ（IBJ加盟）</th></tr></thead>
              <tbody>
                {[
                  ["相手探し", "会員が自分で検索して申込み（月50件まで）", "IBJの会員を検索し、オンラインでカウンセラーに相談（リトマリの記事の説明）"],
                  ["独身の確認", "本人確認書類の提出と独身誓約", "IBJ加盟店の手続き（リトマリの記事では独身証明書の提出と説明）"],
                  ["初めて会うまで", "双方が承諾後、アプリで日程と場所を調整", "お見合い成立後、担当者が日程や場所を調整する相談所がある（リトマリの記事の説明）"],
                  ["料金", `月会費${yen(MONTHLY)}・登録料と成婚料0円`, feeOf("wellsma").initialText],
                ].map(([k, a, b]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{k}</td><td className={td}>{a}</td><td className={td}>{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={URL_IBJO} {...ext}>IBJ online公式</a>、<a href={URL_IBJO_BRANDS} {...ext}>IBJ online「加盟ブランドを見る」</a>、<a href="https://ritomari.com/ibj-online/" {...ext}>リトマリ「IBJ Onlineとは」</a>、<a href="https://ritomari.com/ibj-agency-cost/" {...ext}>リトマリ「IBJの結婚相談所はいくら？」</a>、<a href={URL_IBJ_WS} {...ext}>IBJのウェルスマのページ</a>（{CHECKED}確認）。ウェルスマの料金は{feeCheckedOn("wellsma")}に当サイトが確認した値です。詳しくは<Link href="/review/wellsma/" className={lnk}>ウェルスマの口コミ・評判</Link>をご覧ください。連盟ごとの違いは<Link href="/knowledge/renmei/" className={lnk}>結婚相談所の連盟の違い</Link>で解説しています。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>活動の流れと利用条件</h2>
          <h3 className={H3}>入会から真剣交際まで</h3>
          <p className={P}>
            <a href={URL_TOP} {...ext}>公式トップページ</a>によると、Webで会員登録したあと、本人確認書類の提出と独身誓約の審査を経てプロフィールを作成し、登録から2日程度で活動を始められるとされています。相手の検索ではAIによる支援機能が使え、申込みは月50件まで、トライアルデートの回数に制限はありません。マッチングからトライアルデートの日程確定までは平均約2日（2026年1月実績）と記載されています。
          </p>
          <p className={P}>
            <a href={URL_FAQ} {...ext}>よくある質問</a>では、トライアルデートのあとに双方が「また会いたい」と回答した場合に連絡先が交換され、「やりとり期間（仮交際）」に進むと説明しています。複数の相手と並行できるのはやりとり期間までで、真剣交際は1人との交際です。真剣交際は成立から6か月が経過すると自動的に終了します。プロフィールで公開される住所は都道府県までです。
          </p>
          <h3 className={H3}>利用できる方</h3>
          <ul className="space-y-1 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・20歳以上60歳未満の独身で、結婚または真剣な交際を希望していること</li>
            <li>・本人確認書類を提出し、IBJ online所定の独身誓約に応じられること</li>
            <li>・外国籍の方は、日本国内に住み、日本語でやり取りができること（海外在住の方は、日本で会うことが前提とされています）</li>
            <li>・男性は、IBJ onlineの利用条件として、定職と一定の安定した収入が求められる場合があります（利用規約 第4条）</li>
            <li>・再婚希望の方、子どもがいる方も利用できます</li>
          </ul>
          <p className={NOTE}>出典：<a href={URL_TOKUSHO} {...ext}>特定商取引法に基づく表記</a>の「利用条件」、<a href={URL_TERMS} {...ext}>利用規約</a>、<a href={URL_FAQ} {...ext}>よくある質問</a>（{CHECKED}確認）。IBJ onlineで連絡先交換時に提供される情報の範囲は<Link href="/knowledge/kojinjouhou/" className={lnk}>結婚相談所の個人情報の扱い</Link>に、申込み件数の上限の他社比較は<Link href="/knowledge/omiai-moshikomi/" className={lnk}>お見合いの申し込み件数</Link>に掲載しています。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>契約前に確認したい点（返金保証・退会・休会）</h2>

          <h3 className={H3}>90日間の月会費返金保証の条件</h3>
          <p className={P}>
            <a href={URL_REFUND} {...ext}>月会費返金保証規定</a>では、初回決済日から90日以内に一度もマッチングが成立しなかった場合に、その期間に支払った月会費を返金すると定めています。マッチングの成立は、双方がやりとりまたはトライアルデートに進む意思を示した時点で判定され、実際に会ったかどうかは問われません。主な条件は次のとおりで、すべてを満たす必要があります。
          </p>
          <ul className="space-y-1 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            {refundConditions.map((c) => (<li key={c}>・{c}</li>))}
          </ul>
          <p className={P}>
            申請は、初回決済日から90日が経過した日から10日以内に、公式サイトのお問い合わせフォームで行います。キャンセル料・オプション費用・証明書の取得費用は返金の対象外です。「90日間で90件以上の申込み」は、申込み上限の月50件の範囲内で、平均して1日1件の申込みを続ける水準です（当サイト計算）。
          </p>

          <h3 className={H3}>退会と休会</h3>
          <p className={P}>
            契約は入会日から1か月ごとの自動更新で、最低利用期間はありません。IBJ onlineのアカウント開設後はアプリのマイページの退会フォームから、開設前は公式サイトのお問い合わせフォームから申請します。次回決済日の10日前までに申請が完了すれば次回の月会費は決済されず、期限を過ぎると次回の月会費が決済されて、更新後の契約期間の満了日に退会となります。日程確定済みのトライアルデートを残して退会した場合は、キャンセル料1件5,000円がかかります。休会制度はありません。
          </p>
          <p className={P}>
            <a href={URL_FAQ} {...ext}>よくある質問</a>では、契約・概要書面を受け取った日から8日以内であればクーリング・オフができると説明しています。退会・入会審査の不承認・誤決済などに該当しない場合、支払済みの月会費は日割り・月割りを含めて原則として返金されません。結婚相談所の解約ルールは<Link href="/knowledge/kaiyaku/" className={lnk}>結婚相談所の解約・返金</Link>をご覧ください。
          </p>
          <p className={NOTE}>出典：<a href={URL_REFUND} {...ext}>月会費返金保証規定</a>、<a href={URL_TERMS} {...ext}>利用規約 第7・8・9・11条</a>、<a href={URL_TOKUSHO} {...ext}>特定商取引法に基づく表記</a>、<a href={URL_FAQ} {...ext}>よくある質問</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>リトマリの基本情報</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["サービス名", "リトマリ（オンライン婚活サービス。公式サイトでは「オンライン結婚相談所」と説明）"],
                  ["運営会社", "合同会社アクチュアライゼーション（代表者 細川佑太朗氏・資本金20万円）"],
                  ["所在地", "〒150-0002 東京都渋谷区渋谷3-2-4 帝都青山第2ビル4F-4"],
                  ["利用する仕組み", "IBJ online（販売事業者は株式会社IBJ）。リトマリはIBJ onlineの加盟ブランド一覧に掲載"],
                  ["同じ運営会社のサービス", "オンライン仲人型結婚相談所ウェルスマ（IBJ公認加盟番号00290）"],
                  ["連絡先", "メール info@ritomari.com・お問い合わせフォーム・LINE（電話番号は請求があれば開示と記載）"],
                  ["対象地域", "全国（来店不要。会う場所と日程は双方で調整）"],
                  ["本人確認書類", "運転免許証・パスポート・マイナンバーカード・在留カード（特定商取引法に基づく表記）"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]"><th className={`${th} text-left bg-[#FAF7F2] w-[28%] min-w-[120px] align-top`}>{k}</th><td className={td}>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={URL_COMPANY} {...ext}>リトマリ「会社概要」</a>、<a href={URL_TOKUSHO} {...ext}>「特定商取引法に基づく表記」</a>、<a href={URL_WS_COMPANY} {...ext}>ウェルスマ「会社概要」</a>、<a href={URL_IBJ_WS} {...ext}>IBJのウェルスマのページ</a>、<a href={URL_IBJO_TOKUSHO} {...ext}>IBJ online「特定商取引法に基づく表記」</a>（{CHECKED}確認）。リトマリとウェルスマは、公式サイトとIBJのページで同じ所在地が記載されています。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>公式サイト内で記載が異なる点</h2>
          <p className={P}>公式サイトの各ページとIBJ onlineの公式サイトを照合したところ、次の点で記載が異なりました（{CHECKED}確認）。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[140px]`}>項目</th><th className={th}>記載A</th><th className={th}>記載B</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>本人確認書類</td><td className={td}>特定商取引法に基づく表記：運転免許証・パスポート・個人番号カード・在留カード</td><td className={td}>よくある質問：マイナンバーカード・運転免許証・日本発行のパスポート（在留カードの記載なし）</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>相談の窓口の呼び方</td><td className={td}>トップページ：カウンセラーチームにチャットで相談</td><td className={td}>よくある質問：サポーターにチャットで相談</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>IBJ onlineの会員数の時点</td><td className={td}>IBJ online公式の見出し：2026年11月データ（41,307名）</td><td className={td}>同じページの注記：会員数は2026年5月時点</td></tr>
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={URL_TOKUSHO} {...ext}>特定商取引法に基づく表記</a>、<a href={URL_FAQ} {...ext}>よくある質問</a>、<a href={URL_TOP} {...ext}>公式トップページ</a>、<a href={URL_IBJO} {...ext}>IBJ online公式</a>。料金（月会費8,800円・登録料と成婚料0円・キャンセル料5,000円）は、確認したすべてのページで同じ金額でした。外国籍の方の本人確認書類は、入会前にリトマリへご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>確認できなかった情報</h2>
          <ul className="space-y-1 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・IBJ onlineの有料オプション「IBJ online+」の料金と機能（アプリ内での表示のみ）</li>
            <li>・リトマリ経由でIBJ onlineに登録している会員の人数、男女比、年齢構成</li>
            <li>・成婚者数・成婚率（公式サイトに記載なし。トップページの「婚活サポート実績1,500名以上」は、ウェルスマを運営する運営会社の実績として記載されています）</li>
            <li>・契約概要書面・契約書面の内容（申込み時に交付されるもので、公開されていません）</li>
            <li>・利用者の口コミ：公式トップページの「利用者の声」3件は運営会社が掲載したもので、写真はイメージと注記されています。件数と評点を確認できる第三者の掲載先は当サイトでは確認できませんでした。そのため、当サイトでは評判の集計を掲載していません。</li>
          </ul>
          <p className={NOTE}>上記は{CHECKED}時点で、リトマリの公式サイトとIBJ onlineの公式サイトで確認できなかった事項です。入会前にLINEまたはお問い合わせフォームで直接ご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>入会前に確認したい3つの質問</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>現在のキャンペーンの金額と、終了後の月会費を教えてください</strong>：利用規約では、キャンペーンの適用中と適用終了後の料金を申込画面などに表示するとしています。通常の1年総額は{yen(total(12))}です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>自分の住む地域と年齢で、申し込める会員はどのくらいいますか</strong>：IBJ onlineの登録会員数41,307名は全国の合計で、IBJ加盟の相談所の会員は含まれません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>IBJ online+などの有料オプションは、使わなくても活動に支障はありませんか</strong>：月会費に含まれない費用のため、使う場合の金額をあらかじめ確認すると総額を見積もりやすくなります。</span></li>
          </ol>
        </section>

        <A8Banner ad="hajimete" />

        <section className="mb-12">
          <h2 className={H2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/review/wellsma/" className={pill}>ウェルスマの口コミ・評判</Link>
            <Link href="/compare/cheap/" className={pill}>安い結婚相談所の1年総額</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金比較</Link>
            <Link href="/knowledge/omiai-cancel/" className={pill}>お見合いのキャンセル料</Link>
            <Link href="/knowledge/omiai-moshikomi/" className={pill}>お見合いの申し込み件数</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟の違い</Link>
            <Link href="/knowledge/kaiyaku/" className={pill}>解約・返金のルール</Link>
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

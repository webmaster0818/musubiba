import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, feeCheckedOn, feeOf, oneYearTotal, yen } from "@/data/fees";

// 2026-12-26 新設：ブライダルサロン自由が丘（株式会社結婚しましょ！・東京都世田谷区奥沢）の料金と基本情報。
// 値はすべて公式サイト（http://www.e-kekkon.org/）を curl で取得して確認（2026-12-26）。取得HTML・画像は /private/tmp/kw1226n2-mu/bridal-salon-jiyugaoka/raw/ に保存。
// ■ 料金（入会金・登録料・月会費・お見合い料・成婚料、税抜・税込の併記）：http://www.e-kekkon.org/price.html の画像 images/banners/price_9.png
//   （画像の alt は「結婚相談所入会金月会費のご案内　ブライダルサロン自由が丘ライフデザインコース」。料金ページの Last-Modified は 2023-08-25）
// ■ クーリング・オフ・休会：http://www.e-kekkon.org/price.html
// ■ 所在地：http://www.e-kekkon.org/map.html 。運営会社名・電話・営業時間：http://www.e-kekkon.org/
// ■ 入会資格・必要書類：http://www.e-kekkon.org/howto.html 、http://www.e-kekkon.org/faq.html 。成婚と退会：http://www.e-kekkon.org/step.html
// ■ マル適マーク・NNR統計の記載・成婚件数の記載：http://www.e-kekkon.org/welcome.html 。JLCA の取得事業所一覧：https://www.counselors.jp/cms/list/ （名称・住所・電話で該当なし）
// ■ 計算式：1年総額＝入会金＋登録料＋月会費×12＋成婚料。お見合い料を含む場合は件数×5,500円を加算。
//   他社は data/fees.ts から動的に算出（3項目がそろう社。/knowledge/cost/ と同じ母数）。ブライダルサロン自由が丘は FEES に追加していない。
// ■ 確認できなかったこと：加盟連盟の名称、会員数、成婚料が発生する条件の詳細、会員期間・更新、中途解約時の精算方法、特定商取引法に基づく表記、
//   トップページの「ご入会金」の割引の金額と期間、料金表以外のコースの有無。

const CHECKED = "2026年12月26日";
const URL_TOP = "http://www.e-kekkon.org/";
const URL_PRICE = "http://www.e-kekkon.org/price.html";
const URL_MAP = "http://www.e-kekkon.org/map.html";
const URL_HOWTO = "http://www.e-kekkon.org/howto.html";
const URL_FAQ = "http://www.e-kekkon.org/faq.html";
const URL_STEP = "http://www.e-kekkon.org/step.html";
const URL_WELCOME = "http://www.e-kekkon.org/welcome.html";
const URL_JLCA = "https://www.counselors.jp/cms/list/";

// 公式の料金表（税込）
const fee = { admission: 55000, registration: 33000, monthly: 11000, omiai: 5500, success: 330000 };
const initial = fee.admission + fee.registration;
const total = (months: number, omiai: number) => initial + fee.monthly * months + fee.omiai * omiai + fee.success;
const total12 = total(12, 0);

// 他社比較（data/fees.ts で3項目がそろう社。/knowledge/cost/ と同じ母数）
const others = FEES.map((f) => ({ slug: f.slug, total: oneYearTotal(f.slug) }))
  .filter((r): r is { slug: string; total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);
const mid = Math.floor(others.length / 2);
const medianTotal = others.length % 2 ? others[mid].total : (others[mid - 1].total + others[mid].total) / 2;
const lowerThanThis = others.filter((r) => r.total < total12).length;
const peerSlugs = ["bridal-tulip", "mars-cafe", "hero-marriage", "folli-partner", "sunmarie"];
const compareRows = [
  ...peerSlugs.map((slug) => ({ name: feeOf(slug).name, href: `/review/${slug}/`, monthly: feeOf(slug).monthlyText, total: oneYearTotal(slug), note: `${feeCheckedOn(slug)}確認` })),
  { name: "ブライダルサロン自由が丘", href: "", monthly: `月会費${yen(fee.monthly)}`, total: total12, note: `${CHECKED}確認` },
]
  .filter((r): r is typeof r & { total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);

export const metadata: Metadata = {
  title: "ブライダルサロン自由が丘の料金｜自由が丘の結婚相談所の入会金・登録料・月会費・成婚料と1年総額",
  description:
    "自由が丘駅南口の結婚相談所ブライダルサロン自由が丘（株式会社結婚しましょ！）の料金を公式サイトで確認しました。入会金55,000円、登録料33,000円、月会費11,000円、お見合い料5,500円、成婚料330,000円（いずれも税込）です。1年総額、他社との比較、クーリング・オフを整理しています。",
  alternates: { canonical: "/review/bridal-salon-jiyugaoka/" },
};

const faqs = [
  {
    q: "ブライダルサロン自由が丘の入会時の費用はいくらですか？",
    a: `公式サイトの料金表では、入会金55,000円（税抜50,000円）と登録料33,000円（税抜30,000円）で、入会時の合計は${yen(initial)}（税込）です。トップページには入会金を引き下げているとの案内がありますが、割引後の金額と期間は記載されていません（${CHECKED}確認）。`,
  },
  {
    q: "1年活動して成婚した場合の総額はいくらですか？",
    a: `入会金・登録料・月会費12か月分・成婚料の合計で${yen(total12)}です（当サイト計算）。お見合い料は1件5,500円のため、1年間にお見合いを10件した場合は${yen(total(12, 10))}、20件の場合は${yen(total(12, 20))}になります。`,
  },
  {
    q: "どの結婚相談所連盟に加盟していますか？",
    a: "公式サイトでは、加盟している連盟の名称を確認できませんでした。「全国にネットワークがございます」との記載と、成婚件数の順位の出典として「NNR日本仲人連盟統計」の記載があります。お見合いの相手を探す範囲に関わるため、利用する連盟は無料相談でご確認ください。",
  },
  {
    q: "クーリング・オフはできますか？",
    a: "公式の入会案内ページでは、入会手続きの日を含めた8日間は理由を問わず解約でき、支払った金額は全額返金すると記載されています。申し出は書面（配達証明）で行うよう案内されています。8日間を過ぎた後の中途解約の精算方法は、公式サイトでは確認できませんでした。",
  },
  {
    q: "東京都外に住んでいても入会できますか？",
    a: "公式のよくあるご質問では、北海道や九州に住む会員もいると説明されています。入会前の面談と入会後のお見合いはZOOMでも対応していると記載されています。",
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
  headline: "ブライダルサロン自由が丘の料金｜入会金・登録料・月会費・成婚料と1年総額",
  description: "ブライダルサロン自由が丘の入会金・登録料・月会費・お見合い料・成婚料を公式サイトで確認し、1年総額、他社との比較、クーリング・オフ、確認できなかった点を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
  mainEntityOfPage: "https://mu-su-bi-ba.com/review/bridal-salon-jiyugaoka/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の比較", item: "https://mu-su-bi-ba.com/compare/" },
    { "@type": "ListItem", position: 3, name: "ブライダルサロン自由が丘の料金", item: "https://mu-su-bi-ba.com/review/bridal-salon-jiyugaoka/" },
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

export default function BridalSalonJiyugaokaFee() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の比較", href: "/compare/" }, { name: "ブライダルサロン自由が丘の料金" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          ブライダルサロン自由が丘の料金｜自由が丘の結婚相談所の入会金・登録料・月会費・成婚料と1年総額
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金は同日に<a href={URL_PRICE} {...ext}>公式の「入会案内」</a>の料金表で確認。金額は税込で表示）／当ページは提携広告（PR）を含みます</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />ブライダルサロン自由が丘の料金と特徴
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：入会金<strong>55,000円</strong>、登録料<strong>33,000円</strong>、月会費<strong>11,000円</strong>、お見合い料<strong>1件5,500円</strong>、成婚料<strong>330,000円</strong>です（いずれも税込）。公式の料金表に掲載されているコースは1つです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>1年で成婚した場合の総額</strong>（お見合い料を除く・当サイト計算）は{yen(total12)}です。当サイトが料金を確認している{others.length}社の中央値{yen(medianTotal)}を上回り、総額のうち成婚料が6割を占めます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>運営</strong>：株式会社結婚しましょ！が運営し、東急東横線・大井町線の自由が丘駅南口から徒歩1分の魚菜ビル7階（世田谷区奥沢）にサロンがあります。公式サイトには平成30年（2018年）時点で創業23年と記載されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>加盟連盟は記載なし</strong>：公式サイトでは加盟している連盟の名称を確認できませんでした。入会前の面談とお見合いはZOOMでも対応しています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={H2}>料金表（入会金・登録料・月会費・お見合い料・成婚料）</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left">
                  <th className={`${th} min-w-[110px]`}>項目</th><th className={th}>税抜</th><th className={th}>税込</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["入会金", "50,000円", yen(fee.admission)],
                  ["登録料", "30,000円", yen(fee.registration)],
                  ["月会費", "10,000円", yen(fee.monthly)],
                  ["お見合い料（1件）", "5,000円", yen(fee.omiai)],
                  ["成婚料", "300,000円", yen(fee.success)],
                ].map(([k, ex, inc]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{k}</td><td className={td}>{ex}</td><td className={td}>{inc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            入会時に支払う費用は、入会金と登録料の合計{yen(initial)}（税込）です。料金表の画像の代替テキストには「ライフデザインコース」と記載されていますが、ほかのコースの案内は公式サイトでは確認できませんでした。
          </p>
          <p className={P}>
            なお、<a href={URL_TOP} {...ext}>公式トップページ</a>には、新型コロナウイルス感染症への対応として入会金を引き下げているとの案内があります。ただし、割引後の金額と適用期間は記載されていないため、上の表は料金表に記載された金額のまま掲載しています。実際の入会金は無料相談でご確認ください。
          </p>
          <p className={NOTE}>出典：<a href={URL_PRICE} {...ext}>ブライダルサロン自由が丘「入会案内（入会金について）」</a>の料金表画像（税抜・税込を併記。{CHECKED}確認）。料金表に更新日の記載はありません。サーバーが返す料金ページの最終更新日時は2023年8月25日でした。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>1年で成婚した場合の総額</h2>
          <p className={P}>
            活動期間を12か月とし、お見合いの件数を0件・10件・20件とした場合の総額を計算しました。お見合い料は1件ごとにかかるため、件数に応じて総額が増えます。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[110px]`}>お見合いの件数</th><th className={th}>0件</th><th className={th}>10件</th><th className={th}>20件</th></tr>
              </thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF]">
                  <td className={`${td} font-medium`}>1年で成婚した場合</td><td className={td}>{yen(total(12, 0))}</td><td className={td}>{yen(total(12, 10))}</td><td className={td}>{yen(total(12, 20))}</td>
                </tr>
                <tr className="border-t border-[#E5DCCF]">
                  <td className={`${td} font-medium`}>6か月で成婚した場合</td><td className={td}>{yen(total(6, 0))}</td><td className={td}>{yen(total(6, 10))}</td><td className={td}>{yen(total(6, 20))}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className={P}>
            お見合い料を除いた1年総額{yen(total12)}の内訳は、入会時の費用{yen(initial)}、月会費12か月分{yen(fee.monthly * 12)}、成婚料{yen(fee.success)}です。成婚料が総額の{Math.round((fee.success / total12) * 100)}％を占めるため、成婚に至らずに退会した場合の負担は、成婚した場合より大きく下がる料金体系です。
          </p>
          <p className={NOTE}>※総額＝入会金＋登録料＋月会費×活動月数＋お見合い料×件数＋成婚料（当サイト計算）。入会金の割引、婚活・結婚塾の参加費などは含みません。活動期間は個人により異なります。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>他の結婚相談所との1年総額の比較</h2>
          <p className={P}>
            他社と条件をそろえるため、お見合い料を除いた「入会時の費用＋月会費×12か月＋成婚料」で比較しています。当サイトが料金を確認している相談所のうち、3項目の金額を公表している{others.length}社の総額は{yen(others[0].total)}〜{yen(others[others.length - 1].total)}、中央値は{yen(medianTotal)}です。ブライダルサロン自由が丘（{yen(total12)}）より低い社は、{others.length}社中{lowerThanThis}社でした。下の表は、そのうち仲人型の{peerSlugs.length}社とブライダルサロン自由が丘を、金額の低い順に並べたものです。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[180px]`}>相談所</th><th className={th}>月会費</th><th className={th}>1年で成婚した場合の総額</th><th className={th}>料金の確認日</th></tr></thead>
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
            月会費11,000円は他社と大きな差はありませんが、成婚料330,000円は上の表で比較した{peerSlugs.length}社の成婚料（{yen(Math.min(...peerSlugs.map((s) => feeOf(s).success ?? 0)))}〜{yen(Math.max(...peerSlugs.map((s) => feeOf(s).success ?? 0)))}）より高い水準です。成婚料の金額と発生する条件をあわせて確認されることをおすすめします。
          </p>
          <p className={NOTE}>※当サイトの計算値です。他社は公表されている料金の下限で計算しており、プランにより総額が上がる場合があります。お見合い料・オプション・割引は含みません。サポートの範囲は各社で異なるため、金額だけでなく内容もあわせてご確認ください。各社の内訳は<Link href="/knowledge/cost/" className="underline">結婚相談所の料金比較</Link>に掲載しています。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>入会の流れと活動の方法</h2>
          <p className={P}>
            <a href={URL_HOWTO} {...ext}>公式の「お申込み方法」</a>では、入会前に個別面談（相談）を受ける流れとしています。面談は予約制・個室で、ニックネームでの申し込みも可能とされています。入会資格は、結婚を真剣に考えている方、法的に独身の方、20歳以上の方と記載されています。
          </p>
          <p className={P}>
            <a href={URL_PRICE} {...ext}>入会案内</a>の流れの図では、ZOOM面談、入会書類の送付と返送、登録、ID・パスワードの送付、お見合いの申し込み、ZOOMまたは対面でのお見合い、入会1か月後のZOOM面談、交際、成婚の順に示されています。<a href={URL_FAQ} {...ext}>よくあるご質問</a>では、全国のネットワークを通じて、東京都外の会員ともお見合いができると説明しています。
          </p>
          <p className={P}>
            <a href="http://www.e-kekkon.org/briefing.html" {...ext}>公式の「婚活・結婚塾」</a>のページには、毎月第1土曜日16時から18時にサロンで開催し、参加費は500円と記載されています。ただし、同じページには平成30年（2018年）時点の記述が含まれているため、現在の開催状況は問い合わせが必要です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>契約前に確認したい点（成婚の定義・必要書類・解約）</h2>

          <h3 className={H3}>成婚の定義</h3>
          <p className={P}>
            <a href={URL_STEP} {...ext}>公式の「成婚までのステップ」</a>では、交際を重ねてお互いの気持ちが一致した時点で成婚とし、成婚後は退会となると説明しています。婚約や交際期間など、成婚料が発生する具体的な条件は公式サイトでは確認できませんでした。成婚料330,000円が総額の大部分を占めるため、契約書で発生条件をご確認ください。退会後に結婚した場合の扱いは<Link href="/knowledge/seikonryou-taikaigo/" className={lnk}>退会後の結婚と成婚料</Link>で整理しています。
          </p>

          <h3 className={H3}>入会時の必要書類</h3>
          <p className={P}>
            <a href={URL_HOWTO} {...ext}>公式の「お申込み方法」</a>には、入会申込書（所定のもの）、独身証明書と住民票（いずれも3か月以内のもの）、収入証明書（男性のみ）、資格証明書（資格を有する方）、卒業証明書（短大卒業以上の方）、写真（全身とバストアップ各1枚）が挙げられています。<a href={URL_PRICE} {...ext}>入会案内</a>の画像では、独身証明書の代わりに戸籍謄本または戸籍抄本でもよいと記載されています。
          </p>

          <h3 className={H3}>クーリング・オフ・休会・解約</h3>
          <p className={P}>
            <a href={URL_PRICE} {...ext}>入会案内</a>には、入会手続きの日を含めた8日間は理由を問わず解約でき、支払った金額を全額返金すると記載されています。申し出は書面（配達証明）で行うよう案内されています。また、入会後の休会制度があり、相談が可能とされていますが、休会中の月会費の扱いと期間の上限は記載されていません。
          </p>
          <p className={P}>
            8日間を過ぎた後の中途解約の精算方法と、会員期間・更新の有無は公式サイトでは確認できませんでした。期間が2か月を超え、金額が5万円を超える結婚相手紹介サービスの契約は特定商取引法の対象となり、中途解約のルールが定められています。内容は<Link href="/knowledge/kaiyaku/" className={lnk}>結婚相談所の解約・返金</Link>をご覧ください。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>ブライダルサロン自由が丘の基本情報</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["名称・運営会社", "ブライダルサロン自由が丘・株式会社結婚しましょ！"],
                  ["所在地", "〒158-0083 東京都世田谷区奥沢5-27-5 魚菜ビル701号室（自由が丘駅南口から徒歩1分）"],
                  ["電話・営業時間", "0120-85-4122・11:00〜22:00（公式サイトの記載）"],
                  ["創業", "公式サイトに平成30年（2018年）時点で創業23年、令和2年（2020年）で25年目と記載"],
                  ["加盟連盟", "公式サイトに記載なし（成婚件数の出典として「NNR日本仲人連盟統計」の記載あり）"],
                  ["面談・お見合い", "サロンでの個室面談のほか、ZOOMでの面談・お見合いに対応"],
                  ["認証など", "公式サイトに「マル適マーク」第1期認定（平成20年12月）と記載。JLCAが公開する現在の取得事業所一覧では、名称・住所・電話番号で該当を確認できませんでした"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]"><th className={`${th} text-left bg-[#FAF7F2] w-[28%] min-w-[120px] align-top`}>{k}</th><td className={td}>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={URL_TOP} {...ext}>公式トップページ</a>、<a href={URL_MAP} {...ext}>公式「アクセスマップ」</a>、<a href={URL_WELCOME} {...ext}>公式「初めての方へ」</a>、<a href="http://www.e-kekkon.org/madame.html" {...ext}>公式「仲人マダムご挨拶」</a>、<a href={URL_JLCA} {...ext}>JLCA「店舗型 取得事業所」</a>（{CHECKED}確認）。公式サイトには成婚件数600組以上との記載がありますが、集計期間の記載はありません。会員数と成婚率は確認できませんでした。</p>
          <p className={P}>
            サロンの所在地は世田谷区奥沢で、自由が丘駅の南口側にあります。自由が丘周辺の公的な婚活支援や人口・未婚率は<Link href="/knowledge/jiyugaoka/" className={lnk}>自由が丘の結婚相談所・婚活支援</Link>、世田谷区の支援制度は<Link href="/knowledge/setagaya/" className={lnk}>世田谷区の結婚相談所・婚活支援</Link>で解説しています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>確認できなかった情報</h2>
          <ul className="space-y-1 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・加盟している連盟の名称と、お見合いを申し込める相手の範囲</li>
            <li>・トップページで案内されている入会金の割引の金額と適用期間</li>
            <li>・料金表のコース以外のプランの有無</li>
            <li>・成婚料が発生する具体的な条件（婚約・交際期間など）</li>
            <li>・会員期間と更新の有無、中途解約時の精算方法、特定商取引法に基づく表記</li>
            <li>・休会中の月会費の扱いと休会期間の上限</li>
            <li>・会員数、成婚率、成婚件数の集計期間</li>
            <li>・利用者の口コミ：当サイトでは出典を確認できない口コミは掲載していません。</li>
          </ul>
          <p className={NOTE}>上記は{CHECKED}時点で公式サイトで確認できなかった事項です。公式ブログの最新の記事は2020年9月で、料金ページの最終更新日時は2023年8月25日でした。最新の料金と営業状況は、無料相談の際に直接ご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>無料相談で確認したい3つの質問</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>現在の入会金はいくらで、割引はいつまでですか</strong>：トップページに入会金の引き下げの案内があるものの金額が記載されていないため、入会時の実際の支払額を確認すると比較しやすくなります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>どの連盟の会員とお見合いできますか</strong>：加盟連盟によってお見合いを申し込める相手の数と地域が変わるため、利用するネットワークを確認されることをおすすめします。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>成婚料330,000円はどの時点で発生し、途中で退会した場合はどう精算されますか</strong>：公式サイトでは条件と精算方法を確認できないため、契約書の該当箇所を示してもらうと確実です。</span></li>
          </ol>
        </section>

        <A8Banner ad="hajimete" />

        <section className="mb-12">
          <h2 className={H2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/jiyugaoka/" className={pill}>自由が丘の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/setagaya/" className={pill}>世田谷区の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金比較</Link>
            <Link href="/compare/cheap/" className={pill}>安い結婚相談所の1年総額</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟の違い</Link>
            <Link href="/area/tokyo/" className={pill}>東京都の結婚相談所</Link>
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

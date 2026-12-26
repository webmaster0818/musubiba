import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, feeCheckedOn, feeOf, oneYearTotal, yen } from "@/data/fees";

// 2026-12-25 新設：ブライダルオアシス（東京都渋谷区代々木・個人相談室・IBJ公認加盟番号86334）の料金と基本情報。
// 値はすべて公式サイトほかを curl で取得して確認（2026-12-25）。取得HTML・計算は /tmp/kw1225e-mu/kosha/ に保存。
// ■ 料金（A〜Dコース）・会員期間・休会・成婚の定義：https://bridaloasis.jp/course-price.html（「上記記載の金額は、全て税込価格」）
// ■ 加盟連盟・活動方法・会員の年齢層：https://bridaloasis.jp/system.html
// ■ 相談室概要（代表・所在地・設立・事業形態・営業時間・定休日）：https://bridaloasis.jp/about.html 、https://www.bridaloasis.net/kaisya/ 、https://www.bridaloasis.biz/
// ■ 必要書類：https://bridaloasis.jp/apply.html 。申込件数・休会：https://bridaloasis.jp/faq.html
// ■ IBJの相談所ページ（加盟番号・料金・定休日・AWARD・クチコミ件数）：https://www.ibjapan.com/area/tokyo/86334/
// ■ TMSの相談所ページ（料金・電話・口コミ件数）：https://www.nakoudonet.com/nakoudo/tokyo/shibuya/111735/
// ■ 計算式：1年総額＝入会金＋月会費×12＋成婚料（data/fees.ts の oneYearTotal() と同じ式）。お見合い料を含む場合は件数×3,300円を加算。
//   他社は data/fees.ts から動的に算出（3項目がそろう22社・中央値399,200円。/knowledge/cost/ と同じ母数）。ブライダルオアシスは FEES に追加していない。
// ■ 確認できなかったこと：特定商取引法に基づく表記・解約時の精算方法、支払方法の詳細（IBJには振込・現金）、
//   世田谷オフィスの所在地、会員数、成婚数・成婚率、パーティーの開催年（告知に年の記載なし）、料金ページの更新日。

const CHECKED = "2026年12月25日";
const URL_PRICE = "https://bridaloasis.jp/course-price.html";
const URL_SYSTEM = "https://bridaloasis.jp/system.html";
const URL_ABOUT = "https://bridaloasis.jp/about.html";
const URL_APPLY = "https://bridaloasis.jp/apply.html";
const URL_FAQ = "https://bridaloasis.jp/faq.html";
const URL_NET = "https://www.bridaloasis.net/kaisya/";
const URL_BIZ = "https://www.bridaloasis.biz/";
const URL_IBJ = "https://www.ibjapan.com/area/tokyo/86334/";
const URL_TMS = "https://www.nakoudonet.com/nakoudo/tokyo/shibuya/111735/";

type Course = { name: string; initial: number; monthly: number; omiai: number; success: number; renmei: number };

const courses: Course[] = [
  { name: "Aコース", initial: 55000, monthly: 6600, omiai: 3300, success: 220000, renmei: 2 },
  { name: "Bコース", initial: 55000, monthly: 12100, omiai: 0, success: 220000, renmei: 2 },
  { name: "Cコース", initial: 77000, monthly: 8800, omiai: 3300, success: 220000, renmei: 3 },
  { name: "Dコース", initial: 77000, monthly: 14300, omiai: 0, success: 220000, renmei: 3 },
];
const [A, B, C, D] = courses;

const total = (c: Course, months: number, omiai: number) => c.initial + c.monthly * months + c.omiai * omiai + c.success;
const omiaiText = (c: Course) => (c.omiai === 0 ? "無料" : `${yen(c.omiai)}/件`);
// お見合い料ありのコースとなしのコースが同額になる年間のお見合い件数（A/B、C/D とも月会費の差は5,500円）
const breakEven = ((B.monthly - A.monthly) * 12) / A.omiai;

// 他社比較（data/fees.ts で3項目がそろう社。/knowledge/cost/ と同じ母数）
const others = FEES.map((f) => ({ slug: f.slug, total: oneYearTotal(f.slug) }))
  .filter((r): r is { slug: string; total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);
const mid = Math.floor(others.length / 2);
const medianTotal = others.length % 2 ? others[mid].total : (others[mid - 1].total + others[mid].total) / 2;
const lowerThanA = others.filter((r) => r.total < total(A, 12, 0)).length;
const peerSlugs = ["mars-cafe", "bridal-tulip", "excellence-aoyama", "code-for-marriage", "sunmarie"];
const compareRows = [
  ...peerSlugs.map((slug) => ({ name: feeOf(slug).name, href: `/review/${slug}/`, monthly: feeOf(slug).monthlyText, total: oneYearTotal(slug), note: `${feeCheckedOn(slug)}確認` })),
  ...courses.map((c) => ({ name: `ブライダルオアシス ${c.name}`, href: "", monthly: `月会費${yen(c.monthly)}`, total: total(c, 12, 0), note: `${CHECKED}確認` })),
]
  .filter((r): r is typeof r & { total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);

export const metadata: Metadata = {
  title: "ブライダルオアシスの料金｜新宿の結婚相談所の入会金・月会費・成婚料と1年総額",
  description:
    "新宿駅南口近くの結婚相談所ブライダルオアシスの料金を公式サイトで確認しました。4コースの入会金は55,000円または77,000円、月会費6,600〜14,300円、成婚料220,000円です。1年総額、加盟連盟、成婚の定義、IBJ掲載情報との違いを整理しています。",
  alternates: { canonical: "/review/bridal-oasis/" },
};

const faqs = [
  {
    q: "ブライダルオアシスの入会金はいくらですか？",
    a: "公式サイトの料金表では、AコースとBコースが55,000円、CコースとDコースが77,000円です（税込）。入会金には登録料と初期指導料が含まれると記載されています。会員期間は1年ごとの更新ですが、更新時に新たな入会金や更新料はかからないとされています（2026年12月25日確認）。",
  },
  {
    q: "1年活動して成婚した場合の総額はいくらですか？",
    a: `入会金・月会費12か月分・成婚料の合計で、Aコース${yen(total(A, 12, 0))}、Bコース${yen(total(B, 12, 0))}、Cコース${yen(total(C, 12, 0))}、Dコース${yen(total(D, 12, 0))}です（当サイト計算）。AコースとCコースはお見合い1件ごとに3,300円がかかるため、1年間にお見合いを10件した場合はAコース${yen(total(A, 12, 10))}、Cコース${yen(total(C, 12, 10))}になります。パーティーの参加費などは含みません。`,
  },
  {
    q: "お見合い料ありのコースと無料のコースは、どちらが安くなりますか？",
    a: `AコースとBコース、CコースとDコースは、いずれも月会費の差が5,500円です。お見合い料は1件3,300円のため、1年間のお見合いが${breakEven}件で総額が同じになります。年${breakEven}件を超える見込みであれば、お見合い料が無料のBコース・Dコースのほうが低くなる計算です。`,
  },
  {
    q: "どの結婚相談所連盟に加盟していますか？",
    a: "公式サイトでは、日本ブライダル連盟、日本仲人連盟、IBJ、TMSに加盟していると記載されています。A・Bコースは本人に合う2連盟、C・Dコースは3連盟を利用する仕組みです。IBJの公認加盟番号は86334です。",
  },
  {
    q: "成婚料はどの時点で発生しますか？",
    a: "公式の料金表では、結婚・婚約のほか、結婚の口約束、宿泊を伴う旅行、婚前交渉、同棲、交際期間が6か月を経過した場合も成婚とみなすと記載されています。相手が他の相談所の会員であっても対象になります。婚約前でも成婚料がかかる場合があるため、契約書で定義をご確認ください。",
  },
  {
    q: "休会はできますか？",
    a: "公式のよくあるご質問では休会はいつでも可能とされ、料金表には仕事の多忙などで休会した場合は月会費が無料と記載されています。休会できる期間の上限や手続きの方法は、公式サイトでは確認できませんでした。",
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
  headline: "ブライダルオアシスの料金｜入会金・月会費・成婚料と1年総額",
  description: "ブライダルオアシスの4コースの入会金・月会費・お見合い料・成婚料を公式サイトで確認し、1年総額、加盟連盟、成婚の定義、IBJ・TMS掲載情報との違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  mainEntityOfPage: "https://mu-su-bi-ba.com/review/bridal-oasis/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の比較", item: "https://mu-su-bi-ba.com/compare/" },
    { "@type": "ListItem", position: 3, name: "ブライダルオアシスの料金", item: "https://mu-su-bi-ba.com/review/bridal-oasis/" },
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

export default function BridalOasisFee() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の比較", href: "/compare/" }, { name: "ブライダルオアシスの料金" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          ブライダルオアシスの料金｜新宿の結婚相談所の入会金・月会費・成婚料と1年総額
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金は同日に<a href={URL_PRICE} {...ext}>公式の「コースとご料金」</a>で確認。金額はすべて税込）／当ページは提携広告（PR）を含みます</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />ブライダルオアシスの料金と特徴
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>4コースの料金</strong>：入会金は<strong>55,000円（A・B）または77,000円（C・D）</strong>、月会費は<strong>6,600〜14,300円</strong>、成婚料は全コース<strong>220,000円</strong>です。A・Cコースはお見合い1件ごとに3,300円がかかり、B・Dコースは無料です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>1年で成婚した場合の総額</strong>（お見合い料を除く・当サイト計算）は、Aコース{yen(total(A, 12, 0))}〜Dコース{yen(total(D, 12, 0))}です。Aコースは、当サイトが料金を確認している{others.length}社の中央値{yen(medianTotal)}を下回ります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>4連盟に加盟</strong>：日本ブライダル連盟・日本仲人連盟・IBJ・TMSに加盟し、A・Bコースは2連盟、C・Dコースは3連盟を利用します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>運営</strong>：平成4年（1992年）3月設立の個人相談室で、代表は井口真由美氏です。新宿駅南口から徒歩5分ほどの渋谷区代々木にオフィスがあります。会員の年齢層は20代から80代で、60歳以上を対象とした未入籍婚のプランもあります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={H2}>コース別の料金（4コース）</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left">
                  <th className={`${th} min-w-[96px]`}>コース</th><th className={th}>入会金</th><th className={th}>月会費</th><th className={th}>お見合い料</th><th className={th}>成婚料</th><th className={th}>利用する連盟</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.name} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{c.name}</td><td className={td}>{yen(c.initial)}</td><td className={td}>{yen(c.monthly)}</td><td className={td}>{omiaiText(c)}</td><td className={td}>{yen(c.success)}</td><td className={td}>{c.renmei}連盟</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="space-y-1 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・入会金には、登録料と初期指導料がすべて含まれています。</li>
            <li>・月会費には、会員検索に使うパスワードの費用が含まれています。</li>
            <li>・会員期間は1年間で、1年ごとに更新します。更新時に新たな入会金や更新料はかかりません。</li>
            <li>・仕事の多忙などで休会した場合、月会費は無料です。</li>
          </ul>
          <p className={NOTE}>出典：<a href={URL_PRICE} {...ext}>ブライダルオアシス「コースとご料金」</a>（「上記記載の金額は、全て税込価格」と記載。{CHECKED}確認）。料金ページに更新日の記載はありません。海外在住の方向けのプランと、60歳以上の方を対象とした未入籍婚プランの料金は、問い合わせが必要とされています。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>1年で成婚した場合の総額とコースの選び方</h2>
          <p className={P}>
            活動期間を12か月とし、お見合いの件数を0件・10件・20件とした場合の総額を計算しました。お見合い料が必要なAコース・Cコースは、件数に応じて総額が増えます。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[96px]`}>コース</th><th className={th}>お見合い0件</th><th className={th}>お見合い10件</th><th className={th}>お見合い20件</th></tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.name} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{c.name}</td><td className={td}>{yen(total(c, 12, 0))}</td><td className={td}>{yen(total(c, 12, 10))}</td><td className={td}>{yen(total(c, 12, 20))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            AコースとBコース、CコースとDコースは、いずれも月会費の差が5,500円（1年で66,000円）です。お見合い料は1件3,300円のため、<strong>1年間のお見合いが{breakEven}件で総額が同じ</strong>になります。月に2件程度より多くお見合いをする見込みの方は、お見合い料が無料のBコース・Dコースのほうが総額は低くなります。
          </p>
          <p className={P}>
            2連盟と3連盟の違いは、お見合いを申し込める相手の範囲です。<a href={URL_FAQ} {...ext}>公式のよくあるご質問</a>では、申し込みは1組織につき1か月約50名まで、相手からの申し込みは無制限と説明しています。どの連盟を利用するかは、入会時の相談で決まります。
          </p>
          <p className={NOTE}>※総額＝入会金＋月会費×12＋お見合い料×件数＋成婚料（当サイト計算）。パーティー・イベントの参加費、写真撮影などの費用は含みません。活動期間は個人により異なります。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>他の結婚相談所との1年総額の比較</h2>
          <p className={P}>
            他社と条件をそろえるため、お見合い料を除いた「入会金（初期費用）＋月会費×12か月＋成婚料」で比較しています。当サイトが料金を確認している相談所のうち、3項目の金額を公表している{others.length}社の総額は{yen(others[0].total)}〜{yen(others[others.length - 1].total)}、中央値は{yen(medianTotal)}です。ブライダルオアシスのAコース（{yen(total(A, 12, 0))}）より低い社は、{others.length}社中{lowerThanA}社でした。下の表は、そのうち仲人型や複数連盟に加盟する{peerSlugs.length}社とブライダルオアシスの4コースを、金額の低い順に並べたものです。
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
          <p className={NOTE}>※当サイトの計算値です。他社は公表されている料金の下限で計算しており、プランにより総額が上がる場合があります。お見合い料・オプション・割引は含みません。サポートの範囲は各社で異なるため、金額だけでなく内容もあわせてご確認ください。各社の内訳は<Link href="/knowledge/cost/" className="underline">結婚相談所の料金比較</Link>に掲載しています。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>活動の方法とサポート</h2>
          <p className={P}>
            <a href={URL_SYSTEM} {...ext}>公式の「システム」</a>では、インターネットと会員情報誌で相手を探しながら、会員とアドバイザーが1対1で相談する形を基本としています。忙しい方向けに、アドバイザーが相手を選んで申し込みを進める「アドバイザーにおまかせコース」の案内もあります。写真を載せずに活動することも可能とされています。
          </p>
          <p className={P}>
            会員の年齢層は20代から80代までで、中心は20代後半から40代前半と記載されています。60歳以上の方を対象に、入籍をせずに将来への責任を伴う関係を結ぶ「未入籍婚プラン」も設けています。年代別の婚活の進め方は<Link href="/knowledge/senior/" className={lnk}>シニアの婚活</Link>と<Link href="/knowledge/50s/" className={lnk}>50代の婚活</Link>で解説しています。
          </p>
          <p className={P}>
            オフィスでの交流会やオンラインのパーティーも告知されています。<a href="https://bridaloasis.jp/news.html" {...ext}>公式の新着情報</a>には、60〜70代の方を対象とした「婚活話そう会」（参加費5,000円）などの告知があり、非会員の参加も受け付けると記載されています。ただし、告知には開催年の記載がないため、現在の開催予定は問い合わせが必要です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>契約前に確認したい点（成婚の定義・必要書類・解約）</h2>

          <h3 className={H3}>成婚料が発生する条件</h3>
          <p className={P}>
            <a href={URL_PRICE} {...ext}>公式の料金表</a>では、結婚・婚約またはそれらと同等の成果を成婚とし、例として「結婚の口約束」「宿泊を伴う旅行」「婚前交渉」「同棲」「交際期間が6ヶ月を経過した場合」を挙げています。相手は当社の会員に限らず、紹介を受けた他社の会員も含むとされています。交際が6か月を超えると婚約前でも成婚料の対象となるため、交際期間の数え方を契約時にご確認ください。退会後に結婚した場合の扱いは<Link href="/knowledge/seikonryou-taikaigo/" className={lnk}>退会後の結婚と成婚料</Link>で整理しています。
          </p>

          <h3 className={H3}>入会時の必要書類</h3>
          <p className={P}>
            <a href={URL_APPLY} {...ext}>公式の「必要書類」</a>には、当社所定の入会申込書、独身証明書と住民票、写真（希望があれば無料で撮影）が挙げられています。一方、<a href={URL_FAQ} {...ext}>よくあるご質問</a>では、短大卒以上の方は卒業証明書、男性は年収証明書の提出も義務付けていると説明しています。ページによって記載が異なるため、入会前に必要な書類を確認されることをおすすめします。
          </p>

          <h3 className={H3}>解約と返金</h3>
          <p className={P}>
            公式サイトでは、特定商取引法に基づく表記や中途解約時の精算方法を確認できませんでした。期間が2か月を超え、金額が5万円を超える結婚相手紹介サービスの契約は特定商取引法の対象となり、クーリング・オフや中途解約のルールが定められています。ルールの内容と他社の記載は<Link href="/knowledge/kaiyaku/" className={lnk}>結婚相談所の解約・返金</Link>をご覧ください。具体的な精算方法は、契約前に交付される書面でご確認ください。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>ブライダルオアシスの基本情報</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["名称・事業形態", "ブライダルオアシス（個人相談室）・代表 井口真由美氏"],
                  ["設立", "平成4年（1992年）3月"],
                  ["所在地", "〒151-0053 東京都渋谷区代々木2-11-5 アクティブ新宿1101号室（新宿駅南口から徒歩5分）"],
                  ["加盟連盟", "日本ブライダル連盟・日本仲人連盟・IBJ（公認加盟番号86334）・TMS"],
                  ["営業時間・定休日", "10:00〜20:00・水曜日、第1・第3火曜日（公式サイトの記載）"],
                  ["業務内容", "結婚相談、結婚情報サービス、離婚相談、各種イベントの企画・運営、式場紹介"],
                  ["認証など", "マル適マークCMS（IBJの相談所ページの記載）、IBJ AWARD PREMIUM（2021年下期、2022年上期・下期、2023年上期）"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]"><th className={`${th} text-left bg-[#FAF7F2] w-[28%] min-w-[120px] align-top`}>{k}</th><td className={td}>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={URL_ABOUT} {...ext}>公式「相談室概要」</a>、<a href={URL_NET} {...ext}>相談室概要（bridaloasis.net）</a>、<a href={URL_BIZ} {...ext}>bridaloasis.biz の会社概要</a>、<a href={URL_SYSTEM} {...ext}>公式「システム」</a>、<a href={URL_IBJ} {...ext}>IBJの相談所ページ</a>（{CHECKED}確認）。公式サイトの見出しには「世田谷オフィス」の表記もありますが、所在地は記載されていません。会員数・成婚数・成婚率は公式サイトでは確認できませんでした。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>公式サイトと連盟の掲載情報の違い</h2>
          <p className={P}>ブライダルオアシスは複数のドメインで情報を掲載しており、連盟の相談所ページとあわせて照合したところ、次の点で記載が異なりました（{CHECKED}確認）。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[110px]`}>項目</th><th className={th}>公式サイト（bridaloasis.jp）</th><th className={th}>他の掲載先</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>コース</td><td className={td}>A〜Dの4コース</td><td className={td}>IBJはA〜Cの3コース、TMSは2コース（お見合い料ありの55,000円・77,000円のコース）を掲載</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>定休日</td><td className={td}>水曜日、第1・第3火曜日</td><td className={td}>IBJは水曜日のみ</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>電話番号</td><td className={td}>03-3417-4015</td><td className={td}>bridaloasis.net・bridaloasis.biz と新着情報の一部は03-6276-8558、TMSは03-3417-4015</td></tr>
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={URL_PRICE} {...ext}>公式「コースとご料金」</a>、<a href={URL_ABOUT} {...ext}>公式「相談室概要」</a>、<a href={URL_IBJ} {...ext}>IBJの相談所ページ</a>、<a href={URL_TMS} {...ext}>TMSの相談所ページ</a>、<a href={URL_NET} {...ext}>bridaloasis.net</a>、<a href={URL_BIZ} {...ext}>bridaloasis.biz</a>。IBJ・TMSのページには「掲載している料金は最新ではない可能性があります」と注記されています。金額そのものは、掲載されているコースについてはいずれも公式と一致しました。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>確認できなかった情報</h2>
          <ul className="space-y-1 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・特定商取引法に基づく表記、中途解約時の精算方法、支払方法の詳細（IBJの相談所ページには「振込、現金」と記載）</li>
            <li>・休会できる期間の上限と手続き</li>
            <li>・会員数、成婚数、成婚率</li>
            <li>・世田谷オフィスの所在地</li>
            <li>・海外在住の方向けプランと未入籍婚プランの料金</li>
            <li>・利用者の口コミ：IBJとTMSの相談所ページの口コミはいずれも0件でした（{CHECKED}確認）。当サイトでは出典を確認できない口コミは掲載していません。</li>
          </ul>
          <p className={NOTE}>上記は{CHECKED}時点で公式サイトおよび連盟の相談所ページで確認できなかった事項です。無料相談の際に直接ご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>無料相談で確認したい3つの質問</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>私の場合、どの連盟を利用し、1か月に何件申し込めますか</strong>：2連盟と3連盟で入会金と月会費が異なるため、利用する連盟の組み合わせを確認すると比較しやすくなります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>交際期間6か月の数え方はどの時点からですか</strong>：成婚とみなされる条件に含まれるため、お見合いの日からか、交際開始の日からかを確認されることをおすすめします。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>途中で退会した場合、入会金と月会費はどのように精算されますか</strong>：公式サイトでは精算方法を確認できないため、契約書の該当箇所を示してもらうと確実です。</span></li>
          </ol>
        </section>

        <A8Banner ad="hajimete" />

        <section className="mb-12">
          <h2 className={H2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金比較</Link>
            <Link href="/compare/cheap/" className={pill}>安い結婚相談所の1年総額</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟の違い</Link>
            <Link href="/area/tokyo/" className={pill}>東京都の結婚相談所</Link>
            <Link href="/review/bridal-bridge/" className={pill}>新宿・高円寺のブライダルブリッジの料金</Link>
            <Link href="/knowledge/senior/" className={pill}>シニアの婚活</Link>
            <Link href="/knowledge/saikon/" className={pill}>再婚の婚活</Link>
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

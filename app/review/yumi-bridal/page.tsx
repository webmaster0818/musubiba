import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, feeCheckedOn, feeOf, oneYearTotal, yen } from "@/data/fees";

// 2026-12-28 新設：ユミブライダル（東京都大田区西蒲田・個人仲人型・IBJ公認加盟番号65363）の料金と基本情報。
// 値はすべて公式サイトほかを curl で取得して確認（2026-12-28）。取得HTML・計算は /tmp/kw1228n2-mu/review-yumi-bridal/ に保存。
// ■ 料金（3コース）・休会・キャンセルのペナルティ・中途解約・成婚料の扱い：https://yumibridal.com/course/（「※消費税込み」「※2026年9月に改訂しました。」）
// ■ 旧料金の掲載（2026年3月改訂の表）・パーティー等の参加費：https://yumibridal.com/mens/
// ■ 運営責任者・所在地・営業時間・加盟団体・開業年・定員・成婚率の定義：https://yumibridal.com/about/
// ■ お見合い件数の目安・交際期間・会員の年齢・休会・掛け持ち：https://yumibridal.com/qa/
// ■ IBJの相談所ページ（加盟番号・料金・申込件数・支払い方法・営業時間・AWARD・クチコミ件数）：https://www.ibjapan.com/area/tokyo/65363/
// ■ 計算式：1年総額＝入会金＋月会費×12＋お見合い料×件数＋成婚料。他社は data/fees.ts の oneYearTotal()（3項目がそろう22社・中央値399,200円。/knowledge/cost/ と同じ母数）。
//   ユミブライダルは FEES に追加していない。計算の再現：/tmp/kw1228n2-mu/review-yumi-bridal/scripts/calc.py → yumi-fees.csv
// ■ 確認できなかったこと：入会金103,000円等の内訳（入会金・登録料・活動サポート費の各額）、特定商取引法に基づく表記、
//   中途解約の返金額の計算例、休会の期間の上限、会員数、成婚率の分母の実数。

const CHECKED = "2026年12月28日";
const URL_COURSE = "https://yumibridal.com/course/";
const URL_MENS = "https://yumibridal.com/mens/";
const URL_ABOUT = "https://yumibridal.com/about/";
const URL_QA = "https://yumibridal.com/qa/";
const URL_IBJ = "https://www.ibjapan.com/area/tokyo/65363/";

type Course = { name: string; target: string; initial: number; monthly: number; omiai: number; success: number; ibjInitial: number };

const courses: Course[] = [
  { name: "20代応援コース", target: "20代の方", initial: 88000, monthly: 13200, omiai: 0, success: 242000, ibjInitial: 77000 },
  { name: "アクティブコース", target: "30歳以上の方", initial: 103000, monthly: 16500, omiai: 0, success: 275000, ibjInitial: 98000 },
  { name: "マイペースコース", target: "30歳以上の方", initial: 110000, monthly: 8800, omiai: 5500, success: 275000, ibjInitial: 110000 },
];
const [U20, ACT, MYP] = courses;

const total = (c: Course, months: number, omiai: number) => c.initial + c.monthly * months + c.omiai * omiai + c.success;
const omiaiText = (c: Course) => (c.omiai === 0 ? "無料" : `${yen(c.omiai)}/回`);
// マイペースとアクティブの1年総額が同じになるお見合い件数（85,400円 ÷ 5,500円 ≒ 15.5件）
const breakEvenRaw = (total(ACT, 12, 0) - total(MYP, 12, 0)) / MYP.omiai;
const breakEvenOver = Math.ceil(breakEvenRaw);

// 他社比較（data/fees.ts で3項目がそろう社。/knowledge/cost/ と同じ母数）
const others = FEES.map((f) => ({ slug: f.slug, total: oneYearTotal(f.slug) }))
  .filter((r): r is { slug: string; total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);
const mid = Math.floor(others.length / 2);
const medianTotal = others.length % 2 ? others[mid].total : (others[mid - 1].total + others[mid].total) / 2;
const lowerThan = (c: Course) => others.filter((r) => r.total < total(c, 12, 0)).length;
const peerSlugs = ["bridal-tulip", "mars-cafe", "pitto", "niko-bridal", "ibj-members"];
const compareRows = [
  ...peerSlugs.map((slug) => ({ name: feeOf(slug).name, href: `/review/${slug}/`, monthly: feeOf(slug).monthlyText, total: oneYearTotal(slug), note: `${feeCheckedOn(slug)}確認` })),
  ...courses.map((c) => ({ name: `ユミブライダル ${c.name}`, href: "", monthly: `月会費${yen(c.monthly)}`, total: total(c, 12, 0), note: `${CHECKED}確認` })),
]
  .filter((r): r is typeof r & { total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);

export const metadata: Metadata = {
  title: "ユミブライダルの料金｜蒲田の結婚相談所の入会金・月会費・成婚料と1年総額",
  description:
    "大田区蒲田の結婚相談所ユミブライダルの料金を公式サイトで確認しました。2026年9月改訂の3コースは入会金88,000〜110,000円、月会費8,800〜16,500円、成婚料242,000円または275,000円です。1年総額、IBJ掲載料金との違いを整理しています。",
  alternates: { canonical: "/review/yumi-bridal/" },
};

const faqs = [
  {
    q: "ユミブライダルの入会金はいくらですか？",
    a: "公式の「コース・料金・サービス」では、20代応援コースが88,000円、アクティブコースが103,000円、マイペースコースが110,000円です（税込・2026年9月改訂）。入会時には、入会金・登録料・活動サポート費に加えて月会費3か月分を支払うと記載されています（2026年12月28日確認）。",
  },
  {
    q: "1年活動して成婚した場合の総額はいくらですか？",
    a: `入会金・月会費12か月分・成婚料の合計で、20代応援コース${yen(total(U20, 12, 0))}、アクティブコース${yen(total(ACT, 12, 0))}、マイペースコース${yen(total(MYP, 12, 0))}です（当サイト計算）。マイペースコースはお見合い1回ごとに5,500円がかかるため、1年間にお見合いを10回した場合は${yen(total(MYP, 12, 10))}になります。休会費、キャンセルのペナルティ、パーティーの参加費は含みません。`,
  },
  {
    q: "アクティブコースとマイペースコースは、どちらが安くなりますか？",
    a: `1年で成婚した場合の総額は、お見合いが年${breakEvenOver - 1}回まではマイペースコース、年${breakEvenOver}回以上ではアクティブコースのほうが低くなります（当サイト計算）。公式のQ&Aではお見合いの平均を月3〜5人程度としており、この件数で1年活動するとアクティブコースのほうが低くなります。公式サイトでは、アクティブコースを現会員のほとんどが選んでいると説明しています。`,
  },
  {
    q: "どの結婚相談所連盟に加盟していますか？",
    a: "公式サイトの会社概要では、加盟団体としてIBJと一般社団法人結婚相談業サポート協会（MCSA）が記載されています。IBJの公認加盟番号は65363です。",
  },
  {
    q: "成婚料はどの時点で発生しますか？",
    a: "公式サイトでは、仲人の世話を通して会員の婚約が整った際に成婚料を受け取ると説明しています。IBJ以外の相談所やアプリ、プライベートで知り合った相手であっても、仲人と相談しながら成婚に至った場合は成婚料の対象になると記載されています。成婚後に破談となった場合も成婚料は返還されず、入会金と活動サポート費なしで再入会できるとされています。",
  },
  {
    q: "休会や途中解約はできますか？",
    a: "休会は可能で、休会中は月5,500円（税込）がかかります。料金ページにはクーリング・オフと中途解約の制度があると記載され、初年度に中途解約した場合は活動サポート費を月割で返金するとされています。返金額の具体的な計算方法は、公式サイトでは確認できませんでした。",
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
  headline: "ユミブライダルの料金｜入会金・月会費・成婚料と1年総額",
  description: "ユミブライダルの3コースの入会金・月会費・お見合い料・成婚料を公式サイトで確認し、1年総額、加盟連盟、成婚料の扱い、IBJ掲載料金との違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/review/yumi-bridal/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の比較", item: "https://mu-su-bi-ba.com/compare/" },
    { "@type": "ListItem", position: 3, name: "ユミブライダルの料金", item: "https://mu-su-bi-ba.com/review/yumi-bridal/" },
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

export default function YumiBridalFee() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の比較", href: "/compare/" }, { name: "ユミブライダルの料金" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          ユミブライダルの料金｜蒲田の結婚相談所の入会金・月会費・成婚料と1年総額
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金は同日に<a href={URL_COURSE} {...ext}>公式の「コース・料金・サービス」</a>で確認。金額はすべて税込）／当ページは提携広告（PR）を含みます</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />ユミブライダルの料金と特徴
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>3コースの料金（2026年9月改訂）</strong>：入会金は<strong>88,000〜110,000円</strong>、月会費は<strong>8,800〜16,500円</strong>、成婚料は20代応援コースが<strong>242,000円</strong>、ほかの2コースが<strong>275,000円</strong>です。お見合い料はマイペースコースのみ1回5,500円で、ほかは無料です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>1年で成婚した場合の総額</strong>（お見合い料を除く・当サイト計算）は、20代応援コース{yen(total(U20, 12, 0))}、アクティブコース{yen(total(ACT, 12, 0))}、マイペースコース{yen(total(MYP, 12, 0))}です。いずれも、当サイトが料金を確認している{others.length}社の中央値{yen(medianTotal)}を上回ります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>IBJの掲載料金は改訂前の値</strong>：IBJの相談所ページでは、20代応援コースの入会時初期費用が77,000円、アクティブコースが98,000円と掲載されており、公式の現行料金より低い金額です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>運営</strong>：2010年に開業した個人仲人型の相談所で、運営責任者は粟井友美氏です。会員数40名までの少人数定員制をとり、JR・東急の蒲田駅から徒歩4分の大田区西蒲田にオフィスがあります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={H2}>コース別の料金（3コース）</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left">
                  <th className={`${th} min-w-[140px]`}>コース</th><th className={th}>対象</th><th className={th}>入会金</th><th className={th}>月会費</th><th className={th}>お見合い料</th><th className={th}>成婚料</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.name} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{c.name}</td><td className={td}>{c.target}</td><td className={td}>{yen(c.initial)}</td><td className={td}>{yen(c.monthly)}</td><td className={td}>{omiaiText(c)}</td><td className={td}>{yen(c.success)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="space-y-1 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・入会時には、入会金・登録料・活動サポート費に加えて、月会費3か月分を支払います。</li>
            <li>・活動途中のコース変更は1回のみ可能です。</li>
            <li>・休会中は月5,500円がかかります。</li>
            <li>・アクティブコースは、真剣交際に入ると月会費が半額になります。</li>
            <li>・お見合いのキャンセル（大幅な遅刻を含む）と、交際成立後に一度もデートせずに交際を終了した場合は、1回11,000円のペナルティがかかります。</li>
          </ul>
          <p className={NOTE}>出典：<a href={URL_COURSE} {...ext}>ユミブライダル「コース・料金・サービス」</a>（「※消費税込み」「※2026年9月に改訂しました。」と記載。{CHECKED}確認）。料金表の「入会金」の欄は、各種事務手続き、お見合いシステムへの登録、活動の準備・開始のサポートを含む料金と説明されています。入会金・登録料・活動サポート費それぞれの金額は記載されていません。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>1年で成婚した場合の総額とコースの選び方</h2>
          <p className={P}>
            活動期間を12か月とし、お見合いの回数を0回・10回・20回・36回とした場合の総額を計算しました。36回は、<a href={URL_QA} {...ext}>公式のQ&amp;A</a>にある「平均すると3〜5人／月くらい」の下限（月3回）で1年間活動した場合です。お見合い料がかかるのはマイペースコースのみです。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[140px]`}>コース</th><th className={th}>お見合い0回</th><th className={th}>10回</th><th className={th}>20回</th><th className={th}>36回</th></tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.name} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{c.name}</td><td className={td}>{yen(total(c, 12, 0))}</td><td className={td}>{yen(total(c, 12, 10))}</td><td className={td}>{yen(total(c, 12, 20))}</td><td className={td}>{yen(total(c, 12, 36))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            30歳以上の方が選ぶアクティブコースとマイペースコースでは、マイペースコースのほうが入会金は7,000円高く、月会費は7,700円低い設定です。1年で成婚した場合の総額の差は{yen(total(ACT, 12, 0) - total(MYP, 12, 0))}で、お見合い料5,500円で割ると約{breakEvenRaw.toFixed(1)}回になります。<strong>1年間のお見合いが{breakEvenOver}回以上になる見込みであれば、アクティブコースのほうが総額は低くなります</strong>。公式サイトでは、マイペースコースを婿養子を希望するなどの事情でお見合いの数自体が少なくなる方に勧めています。
          </p>
          <p className={P}>
            アクティブコースは真剣交際に入ると月会費が半額になるため、交際期間がある場合の総額は上の表より低くなります。20代の方向けの20代応援コースは、入会金・月会費・成婚料のいずれもアクティブコースより低い設定です。20代の婚活の状況は<Link href="/knowledge/20s/" className={lnk}>20代女性の婚活</Link>で解説しています。
          </p>
          <p className={NOTE}>※総額＝入会金＋月会費×12＋お見合い料×回数＋成婚料（当サイト計算）。真剣交際中の月会費の減額、休会費、キャンセルのペナルティ、パーティー・勉強会の参加費（<a href={URL_MENS} {...ext}>男性向けページ</a>では1回2,200〜11,000円程度）は含みません。活動期間は個人により異なります。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>他の結婚相談所との1年総額の比較</h2>
          <p className={P}>
            他社と条件をそろえるため、お見合い料を除いた「入会金（初期費用）＋月会費×12か月＋成婚料」で比較しています。当サイトが料金を確認している相談所のうち、3項目の金額を公表している{others.length}社の総額は{yen(others[0].total)}〜{yen(others[others.length - 1].total)}、中央値は{yen(medianTotal)}です。ユミブライダルの総額より低い社は、20代応援コースで{others.length}社中{lowerThan(U20)}社、マイペースコースで{lowerThan(MYP)}社、アクティブコースで{lowerThan(ACT)}社でした。下の表は、そのうちIBJに加盟する{peerSlugs.length}社とユミブライダルの3コースを、金額の低い順に並べたものです。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[200px]`}>相談所</th><th className={th}>月会費</th><th className={th}>1年で成婚した場合の総額</th><th className={th}>料金の確認日</th></tr></thead>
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
            <a href={URL_ABOUT} {...ext}>公式の「ユミブライダルについて」</a>では、入会時のカウンセリングから成婚まで、仲人の粟井友美氏が一人で担当する個人仲人型と説明しています。会員数は40名までの少人数定員制で、定員に達している場合は新規の入会募集を制限するとされています。相手探しにはIBJのシステムを使い、公式サイトではIBJの会員数を107,122名（2026年2月現在）と記載しています。
          </p>
          <p className={P}>
            料金ページによると、お見合いの申し込み枠は基本20件からで、状況に応じて増やすことができます。写真撮影のスタジオの紹介と同行、プロフィール文の作成、お見合いやデートの服装の助言のほか、メール・LINE・電話・オンラインでの相談に対応しています。<a href={URL_QA} {...ext}>公式のQ&amp;A</a>では、IBJのシステム以外に仲人から個別に相手を紹介することも可能としていますが、必ず紹介できるとは限らないと記載されています。
          </p>
          <p className={P}>
            同じQ&amp;Aでは、活動中の会員の年齢を26歳から44歳、中心は28〜34歳と説明しています。他の相談所や結婚情報サービス、マッチングアプリとの掛け持ちも可能ですが、同じIBJに加盟する相談所との掛け持ちは勧めないとしています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>契約前に確認したい点（成婚の定義・成婚率・解約）</h2>

          <h3 className={H3}>成婚料が発生する条件</h3>
          <p className={P}>
            <a href={URL_ABOUT} {...ext}>公式サイト</a>では、仲人の世話を通して会員の婚約が整った際に成婚料を受け取ると説明しています。<a href={URL_COURSE} {...ext}>料金ページ</a>には、相談所以外のプライベートな出会いについても相談でき、仲人と相談しながら成婚に至った場合は成婚料がかかると記載されています。成婚退会は契約完了の扱いで、成婚後に破談となっても成婚料は返還されません（入会金・活動サポート費なしで再入会できるとされています）。交際期間について、Q&amp;Aでは相談所の交際期間を「お見合いから3か月」としたうえで、成婚した方のほとんどが交際3か月以内にプロポーズを受けていると説明しています。退会後に結婚した場合の扱いは<Link href="/knowledge/seikonryou-taikaigo/" className={lnk}>退会後の結婚と成婚料</Link>で整理しています。
          </p>

          <h3 className={H3}>成婚率の表記</h3>
          <p className={P}>
            公式サイトでは、開業以来毎年70〜80％の成婚率を維持していると記載し、計算方法を「成婚退会者÷総退会者」と明記しています。IBJの相談所ページの紹介文には、2010年の開業以来の成婚数が240組以上と記載されています。いずれも分母となる退会者数や年ごとの内訳は公表されていません。成婚率は相談所ごとに計算方法が異なり、他社の数値とそのまま比べることはできません。各社の表記の違いは<Link href="/knowledge/seikon-ritsu/" className={lnk}>結婚相談所の成婚率</Link>をご覧ください。
          </p>

          <h3 className={H3}>解約と返金</h3>
          <p className={P}>
            料金ページには「クーリングオフ・中途解約制度あり」と記載され、初年度に中途解約した場合は活動サポート費を月割で返金するとされています。ただし、活動サポート費の金額と、入会金・登録料の返金の有無は確認できませんでした。期間が2か月を超え、金額が5万円を超える結婚相手紹介サービスの契約は特定商取引法の対象となり、中途解約時に事業者が請求できる額に上限があります。ルールの内容は<Link href="/knowledge/kaiyaku/" className={lnk}>結婚相談所の解約・返金</Link>をご覧ください。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>ユミブライダルの基本情報</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["名称・運営責任者", "結婚相談所ユミブライダル・運営責任者 粟井友美氏"],
                  ["開業", "2010年（東京都大田区蒲田）"],
                  ["所在地", "〒144-0051 東京都大田区西蒲田8-24-1 三松ビル4階（JR・東急蒲田駅から徒歩4分）。面談は蒲田のほか東京・品川・渋谷・新宿・横浜などのラウンジやカフェでも行うとされています"],
                  ["加盟団体", "IBJ（公認加盟番号65363）・一般社団法人結婚相談業サポート協会（MCSA）"],
                  ["営業時間", "10:00〜20:00（公式サイト）。既存会員は電話・オンラインの相談が24時まで可能"],
                  ["対象地域", "東京23区および関東近郊（初回面談は東京近郊で会える方に限るとされています）"],
                  ["支払い方法", "振込、口座振替、現金（IBJの相談所ページの記載）"],
                  ["認証・受賞", "マル適マークCMS（IBJの相談所ページの記載）、IBJ AWARD（公式サイトでは2026年上期、2025年上期・下期などの受賞を記載）"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]"><th className={`${th} text-left bg-[#FAF7F2] w-[28%] min-w-[120px] align-top`}>{k}</th><td className={td}>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={URL_ABOUT} {...ext}>公式「ユミブライダルについて」</a>、<a href={URL_COURSE} {...ext}>公式「コース・料金・サービス」</a>、<a href={URL_IBJ} {...ext}>IBJの相談所ページ</a>（{CHECKED}確認）。大田区の婚活支援の状況は<Link href="/knowledge/ota/" className="underline">大田区の結婚相談所・婚活支援</Link>に掲載しています。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>公式サイトとIBJの掲載情報の違い</h2>
          <p className={P}>公式サイトの料金ページ、公式サイトの男性向けページ、IBJの相談所ページを照合したところ、次の点で記載が異なりました（{CHECKED}確認）。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[150px]`}>項目</th><th className={th}>公式「コース・料金・サービス」（2026年9月改訂）</th><th className={th}>他の掲載先</th></tr></thead>
              <tbody>
                {courses.filter((c) => c.ibjInitial !== c.initial).map((c) => (
                  <tr key={c.name} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{c.name}の入会金</td><td className={td}>{yen(c.initial)}</td><td className={td}>IBJの相談所ページ・公式の男性向けページ（2026年3月改訂と記載）とも{yen(c.ibjInitial)}</td></tr>
                ))}
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>キャンセルのペナルティ</td><td className={td}>1回11,000円</td><td className={td}>公式の男性向けページは1回1万円</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>お見合いの申し込み</td><td className={td}>基本20件から（状況に応じて増やすことが可能）</td><td className={td}>IBJの相談所ページは各コースとも「申込み200件/月」</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>営業時間</td><td className={td}>10:00〜20:00（会社概要）</td><td className={td}>IBJの相談所ページは10:00〜22:00・不定休</td></tr>
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={URL_COURSE} {...ext}>公式「コース・料金・サービス」</a>、<a href={URL_MENS} {...ext}>公式「男性用ページ」</a>、<a href={URL_ABOUT} {...ext}>公式「ユミブライダルについて」</a>、<a href={URL_IBJ} {...ext}>IBJの相談所ページ</a>。IBJのページには「掲載している料金情報は最新ではない可能性があります」と注記されています。月会費・お見合い料・成婚料と、マイペースコースの入会金は、いずれの掲載先でも同じ金額でした。当サイトでは、改訂日が新しい公式の料金ページの金額を掲載しています。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>確認できなかった情報</h2>
          <ul className="space-y-1 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・入会金欄の金額（88,000〜110,000円）のうち、入会金・登録料・活動サポート費それぞれの金額</li>
            <li>・中途解約時の返金額の計算方法と、特定商取引法に基づく表記</li>
            <li>・休会できる期間の上限と手続き</li>
            <li>・現在の会員数、成婚率の分母となる退会者数</li>
            <li>・利用者の口コミ：IBJの相談所ページにはクチコミが39件掲載されていますが（{CHECKED}確認）、当サイトでは個々の口コミの内容は転載していません。公式サイトの成婚者の体験談も同様です。</li>
          </ul>
          <p className={NOTE}>上記は{CHECKED}時点で公式サイトおよびIBJの相談所ページで確認できなかった事項です。無料相談の際に直接ご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>無料相談で確認したい3つの質問</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>入会時に支払う総額と、その内訳を教えてください</strong>：入会金欄の金額に月会費3か月分が加わるため、入会時の支払額はアクティブコースで{yen(ACT.initial + ACT.monthly * 3)}になる計算です（当サイト計算）。内訳は中途解約時の返金額にも関わります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>お見合いの申し込みは1か月に何件までできますか</strong>：公式の料金ページとIBJの相談所ページで記載が異なるため、選ぶコースでの件数を確認されることをおすすめします。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>真剣交際中の月会費の半額はどの時点から適用されますか</strong>：アクティブコースの総額に影響するため、適用の開始と終了の条件を確認すると比較しやすくなります。</span></li>
          </ol>
        </section>

        <A8Banner ad="hajimete" />

        <section className="mb-12">
          <h2 className={H2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金比較</Link>
            <Link href="/compare/cheap/" className={pill}>安い結婚相談所の1年総額</Link>
            <Link href="/knowledge/ota/" className={pill}>大田区の結婚相談所・婚活支援</Link>
            <Link href="/area/tokyo/" className={pill}>東京都の結婚相談所</Link>
            <Link href="/knowledge/ibj-kameiten/" className={pill}>IBJ加盟店の選び方</Link>
            <Link href="/knowledge/omiai-cancel/" className={pill}>お見合いのキャンセル料</Link>
            <Link href="/knowledge/seikon-ritsu/" className={pill}>結婚相談所の成婚率</Link>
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

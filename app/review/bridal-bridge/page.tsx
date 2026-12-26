import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, feeCheckedOn, feeOf, oneYearTotal, yen } from "@/data/fees";

// 2026-12-26 新設：ブライダルブリッジ（東京都新宿区西新宿・杉並区高円寺／IBJ公認加盟番号23430）の料金と基本情報。
// 値はすべて公式サイトほかを curl で取得して確認（2026-12-26）。取得HTMLは /private/tmp/kw1226n2-mu/bridal-bridge/raw/ に保存。
// ■ 料金（1連盟・2連盟 × A・Bコース）・税込・在籍期間・更新・トライアル：https://www.bridalbridge.jp/fee/（「※料金は全て税込みです。」）
// ■ 加盟連盟：料金ページのIBJ・TMSのロゴ、プライバシーポリシー「加盟する連盟（IBJ、TMS）」 https://www.bridalbridge.jp/profile/
// ■ 所在地・営業時間・クーリングオフ：https://www.bridalbridge.jp/profile/ 、開業年・特徴：https://www.bridalbridge.jp/
// ■ 成婚の定義・活動の流れ：https://www.bridalbridge.jp/process/ 。入会資格・必要書類：https://www.bridalbridge.jp/nyuukai/
// ■ IBJの相談所ページ（加盟番号・料金・申込件数・支払い方法・AWARD・クチコミ件数）：https://www.ibjapan.com/area/tokyo/23430/
// ■ 計算式：1年総額＝入会金＋登録料＋月会費×12＋成婚料（data/fees.ts の oneYearTotal() と同じ式。初期費用＝入会金＋登録料）。
//   Aコースのお見合い料を含む場合は件数×5,000円を加算。他社は data/fees.ts から動的に算出。ブライダルブリッジは FEES に追加していない。
// ■ /wp-admin/ 配下のページ（連盟の説明・シングルマザー応援プラン等）は robots.txt で Disallow のため取得していない。
// ■ 確認できなかったこと：法人名、中途解約時の精算方法、休会制度、会員数・成婚数、シングルマザー応援プラン・LGBTコースの料金、
//   TMS側の相談所ページ、料金ページの更新日。

const CHECKED = "2026年12月26日";
const URL_TOP = "https://www.bridalbridge.jp/";
const URL_FEE = "https://www.bridalbridge.jp/fee/";
const URL_PROFILE = "https://www.bridalbridge.jp/profile/";
const URL_PROCESS = "https://www.bridalbridge.jp/process/";
const URL_NYUUKAI = "https://www.bridalbridge.jp/nyuukai/";
const URL_IBJ = "https://www.ibjapan.com/area/tokyo/23430/";

type Course = { name: string; renmei: number; enroll: number; reg: number; monthly: number; omiai: number; success: number };

const courses: Course[] = [
  { name: "Aコース（1連盟）", renmei: 1, enroll: 33000, reg: 5500, monthly: 7700, omiai: 5000, success: 220000 },
  { name: "Aコース（2連盟）", renmei: 2, enroll: 33000, reg: 11000, monthly: 8800, omiai: 5000, success: 220000 },
  { name: "Bコース（1連盟）", renmei: 1, enroll: 55000, reg: 5500, monthly: 11000, omiai: 0, success: 264000 },
  { name: "Bコース（2連盟）", renmei: 2, enroll: 55000, reg: 11000, monthly: 13200, omiai: 0, success: 264000 },
];
const [A1, A2, B1, B2] = courses;

const initialOf = (c: Course) => c.enroll + c.reg;
// 公式の「入会時合計」は 入会金＋登録料＋月会費1か月分 と一致する（当サイトで照合）
const atJoin = (c: Course) => c.enroll + c.reg + c.monthly;
const total = (c: Course, months: number, omiai: number) => initialOf(c) + c.monthly * months + c.omiai * omiai + c.success;
const omiaiText = (c: Course) => (c.omiai === 0 ? "なし" : `${yen(c.omiai)}/件`);
// Aコースのお見合い料を含めた総額がBコースと同じになる年間のお見合い件数（同じ連盟数どうし）
const breakEven = (a: Course, b: Course) => (total(b, 12, 0) - total(a, 12, 0)) / a.omiai;
const be1 = breakEven(A1, B1);
const be2 = breakEven(A2, B2);
const fmt = (n: number) => n.toLocaleString("ja-JP", { maximumFractionDigits: 1 });

// 他社比較（data/fees.ts で3項目がそろう社。/knowledge/cost/ と同じ母数）
const others = FEES.map((f) => ({ slug: f.slug, total: oneYearTotal(f.slug) }))
  .filter((r): r is { slug: string; total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);
const mid = Math.floor(others.length / 2);
const medianTotal = others.length % 2 ? others[mid].total : (others[mid - 1].total + others[mid].total) / 2;
const lowerThanA1 = others.filter((r) => r.total < total(A1, 12, 0)).length;
const peerSlugs = ["mars-cafe", "excellence-aoyama", "code-for-marriage", "bridal-tulip", "seven"];
const compareRows = [
  ...peerSlugs.map((slug) => ({ name: feeOf(slug).name, href: `/review/${slug}/`, monthly: feeOf(slug).monthlyText, total: oneYearTotal(slug), note: `${feeCheckedOn(slug)}確認` })),
  ...courses.map((c) => ({ name: `ブライダルブリッジ ${c.name}`, href: "", monthly: `月会費${yen(c.monthly)}`, total: total(c, 12, 0), note: `${CHECKED}確認` })),
]
  .filter((r): r is typeof r & { total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);

export const metadata: Metadata = {
  title: "ブライダルブリッジの料金｜新宿・高円寺の結婚相談所の入会金・月会費・成婚料と1年総額",
  description:
    "新宿区西新宿と杉並区高円寺の結婚相談所ブライダルブリッジの料金を公式サイトで確認しました。入会金33,000円または55,000円、登録料5,500円または11,000円、月会費7,700〜13,200円、成婚料220,000円または264,000円です（税込）。1年総額、加盟連盟、成婚の定義も整理しています。",
  alternates: { canonical: "/review/bridal-bridge/" },
};

const faqs = [
  {
    q: "ブライダルブリッジの入会時にかかる費用はいくらですか？",
    a: "公式の料金表に記載された「入会時合計」は、Aコースが1連盟46,200円・2連盟52,800円、Bコースが1連盟71,500円・2連盟79,200円です（税込）。当サイトで照合したところ、いずれも入会金・登録料・月会費1か月分の合計と一致しました（2026年12月26日確認）。",
  },
  {
    q: "1年活動して成婚した場合の総額はいくらですか？",
    a: `入会金・登録料・月会費12か月分・成婚料の合計で、Aコースは1連盟${yen(total(A1, 12, 0))}・2連盟${yen(total(A2, 12, 0))}、Bコースは1連盟${yen(total(B1, 12, 0))}・2連盟${yen(total(B2, 12, 0))}です（当サイト計算）。Aコースはお見合い1件ごとに5,000円がかかるため、1年間にお見合いを10件した場合は1連盟で${yen(total(A1, 12, 10))}になります。パーティーの参加費などは含みません。`,
  },
  {
    q: "AコースとBコースは、どちらが安くなりますか？",
    a: `Bコースは月会費・入会金・成婚料がAコースより高い代わりに、お見合い料がかかりません。当サイトの計算では、1年で成婚した場合の総額が同じになるのは、1連盟で年${fmt(be1)}件、2連盟で年${fmt(be2)}件のお見合いをしたときです。これを下回る見込みであればAコースのほうが総額は低くなります。公式サイトでは、真剣交際に入るまでの期間はA・Bのコース変更を月単位で手数料無料で何回でも行えると説明しています。`,
  },
  {
    q: "どの結婚相談所連盟に加盟していますか？",
    a: "公式の料金ページにはIBJとTMSのロゴが掲載され、プライバシーポリシーにも「加盟する連盟（IBJ、TMS）」と記載されています。1連盟または2連盟を選んで利用する仕組みです。IBJの公認加盟番号は23430です。なお、公式サイトのページ説明文（meta description）には「3連盟利用可能」との表記が残っています。",
  },
  {
    q: "成婚とはどの時点を指しますか？",
    a: "公式の「結婚までのプロセス」では、成婚とは入籍や挙式のタイミングではなく、双方が結婚への意思を固めることと説明しています。成婚料の請求時期や、交際期間による成婚のみなし規定の有無は公式サイトでは確認できなかったため、契約書面でご確認ください。",
  },
  {
    q: "お試しで活動することはできますか？",
    a: "公式サイトにはトライアルコースがあり、料金は1か月11,000円、2か月22,000円（税込・最大2か月）です。トライアル期間中に利用できる連盟は1連盟で、お見合いが成立した時点で正会員に移行します。正会員に移行する際は、支払ったトライアル料金が入会金から差し引かれると記載されています。",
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
  headline: "ブライダルブリッジの料金｜入会金・月会費・成婚料と1年総額",
  description: "ブライダルブリッジの1連盟・2連盟のA・Bコースの入会金・登録料・月会費・お見合い料・成婚料を公式サイトで確認し、1年総額、加盟連盟、成婚の定義、IBJ掲載情報との違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
  mainEntityOfPage: "https://mu-su-bi-ba.com/review/bridal-bridge/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の比較", item: "https://mu-su-bi-ba.com/compare/" },
    { "@type": "ListItem", position: 3, name: "ブライダルブリッジの料金", item: "https://mu-su-bi-ba.com/review/bridal-bridge/" },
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

export default function BridalBridgeFee() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の比較", href: "/compare/" }, { name: "ブライダルブリッジの料金" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          ブライダルブリッジの料金｜新宿・高円寺の結婚相談所の入会金・月会費・成婚料と1年総額
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金は同日に<a href={URL_FEE} {...ext}>公式の「料金とコース」</a>で確認。金額はすべて税込）／当ページは提携広告（PR）を含みます</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />ブライダルブリッジの料金と特徴
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>A・Bの2コース×1連盟・2連盟</strong>：入会金は<strong>33,000円（A）または55,000円（B）</strong>、登録料は<strong>5,500円（1連盟）または11,000円（2連盟）</strong>、月会費は<strong>7,700〜13,200円</strong>、成婚料は<strong>220,000円（A）または264,000円（B）</strong>です。Aコースはお見合い1件ごとに5,000円がかかり、Bコースはかかりません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>1年で成婚した場合の総額</strong>（お見合い料を除く・当サイト計算）は、Aコース1連盟{yen(total(A1, 12, 0))}〜Bコース2連盟{yen(total(B2, 12, 0))}です。Aコース1連盟は、当サイトが料金を確認している{others.length}社の中央値{yen(medianTotal)}を下回ります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>IBJ・TMSに加盟</strong>：1連盟または2連盟を選んで活動します。IBJの公認加盟番号は23430です。1か月11,000円で試せるトライアルコースがあり、支払った料金は正会員への移行時に入会金から差し引かれます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>運営</strong>：2009年開業の相談室で、面談は新宿区西新宿と杉並区高円寺を中心に行っています。営業時間は10:00〜22:00で、年中無休と記載されています。公式サイトでは、アラフォー世代を中心とした婚活の支援を掲げています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={H2}>コース別の料金（1連盟・2連盟）</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left">
                  <th className={`${th} min-w-[140px]`}>コース</th><th className={th}>入会金</th><th className={th}>登録料</th><th className={th}>月会費</th><th className={th}>お見合い料</th><th className={th}>成婚料</th><th className={th}>入会時合計</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.name} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{c.name}</td><td className={td}>{yen(c.enroll)}</td><td className={td}>{yen(c.reg)}</td><td className={td}>{yen(c.monthly)}</td><td className={td}>{omiaiText(c)}</td><td className={td}>{yen(c.success)}</td><td className={td}>{yen(atJoin(c))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="space-y-1 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・Aコースは初期費用と月々の金額を抑えたい方向け、Bコースはお見合い料を気にせず多くの方とお見合いをしたい方向けと説明されています。</li>
            <li>・「入会時合計」は公式の料金表の金額です。当サイトで照合したところ、入会金＋登録料＋月会費1か月分の合計と一致しました。</li>
            <li>・在籍期間は1年で、更新は無料です。双方の合意があり、特に届け出がない場合は自動的に更新されます。</li>
            <li>・各コースともパーティーに参加でき、参加料金は別途必要です。</li>
            <li>・利用する連盟を増やす場合は登録料がかかり、減らす場合は手数料無料と記載されています。</li>
          </ul>
          <p className={NOTE}>出典：<a href={URL_FEE} {...ext}>ブライダルブリッジ「料金とコース」</a>（「※料金は全て税込みです。」「上記料金は予告なく変更になることがあります。」と記載）、<a href={URL_TOP} {...ext}>公式トップページ</a>（連盟の増減について）。{CHECKED}確認。料金ページに更新日の記載はありません。</p>

          <h3 className={H3}>トライアルコース</h3>
          <p className={P}>
            結婚相談所での活動に不安がある方を対象に、トライアルコースが設けられています。料金は1か月11,000円、延長した場合は2か月22,000円（いずれも税込、最大2か月）です。期間中も正会員と同様にお見合いを申し込むことができ、お見合いが成立した時点で正会員に移行します。正会員に移行する際は、支払ったトライアル料金を入会金から差し引くとされています。トライアル期間中に利用できる連盟は1連盟で、会員資格と必要書類は正会員と同じです。
          </p>
          <p className={NOTE}>出典：<a href={URL_FEE} {...ext}>公式「料金とコース」</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>1年で成婚した場合の総額とコースの選び方</h2>
          <p className={P}>
            活動期間を12か月とし、お見合いの件数を0件・10件・20件・30件とした場合の総額を計算しました。お見合い料が必要なAコースは、件数に応じて総額が増えます。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[140px]`}>コース</th><th className={th}>お見合い0件</th><th className={th}>お見合い10件</th><th className={th}>お見合い20件</th><th className={th}>お見合い30件</th></tr>
              </thead>
              <tbody>
                {courses.map((c) => (
                  <tr key={c.name} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{c.name}</td><td className={td}>{yen(total(c, 12, 0))}</td><td className={td}>{yen(total(c, 12, 10))}</td><td className={td}>{yen(total(c, 12, 20))}</td><td className={td}>{yen(total(c, 12, 30))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            Bコースは、Aコースより入会金が22,000円、成婚料が44,000円高く、月会費も1連盟で3,300円、2連盟で4,400円高い設定です。その差をお見合い料1件5,000円で割ると、<strong>1年で成婚した場合の総額が同じになるのは、1連盟で年{fmt(be1)}件、2連盟で年{fmt(be2)}件</strong>です。1年間のお見合いが20件（月1〜2件程度）までであれば、当サイトの計算では連盟数にかかわらずAコースのほうが総額は低くなります。
          </p>
          <p className={P}>
            <a href={URL_TOP} {...ext}>公式トップページ</a>では、真剣な交際に入るまでの期間中、AコースとBコースの変更は手数料無料で月単位で何回でも可能と説明しています。お見合いの件数が想定と異なった場合にコースを切り替えられる点は、料金を比較するうえで確認しておきたい条件です。
          </p>
          <p className={NOTE}>※総額＝入会金＋登録料＋月会費×12＋お見合い料×件数＋成婚料（当サイト計算）。コースの途中変更、パーティーの参加費、写真撮影などの費用は含みません。活動期間は個人により異なります。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>他の結婚相談所との1年総額の比較</h2>
          <p className={P}>
            他社と条件をそろえるため、お見合い料を除いた「初期費用（入会金＋登録料）＋月会費×12か月＋成婚料」で比較しています。当サイトが料金を確認している相談所のうち、3項目の金額を公表している{others.length}社の総額は{yen(others[0].total)}〜{yen(others[others.length - 1].total)}、中央値は{yen(medianTotal)}です。ブライダルブリッジのAコース1連盟（{yen(total(A1, 12, 0))}）より低い社は、{others.length}社中{lowerThanA1}社でした。下の表は、そのうちIBJ加盟や仲人型の{peerSlugs.length}社とブライダルブリッジの4つの組み合わせを、金額の低い順に並べたものです。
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
            <a href={URL_PROCESS} {...ext}>公式の「結婚までのプロセス」</a>では、無料カウンセリングの後、必要書類を提出して登録し、各連盟のサイトで相手を検索してお見合いを申し込む流れが説明されています。出会いの方法として、お見合いの申し込み、申し受け、連盟や相談所が主催するパーティー、相談所からの推薦の4つが挙げられています。お見合いの結果は翌日13時までに担当アドバイザーへ連絡する決まりです。
          </p>
          <p className={P}>
            お見合いの申し込み件数について、<a href={URL_IBJ} {...ext}>IBJの相談所ページ</a>では各コースとも申し込みが1か月100件、申し受けは無制限と掲載されています。対面の面談は新宿・杉並が中心で、都内のその他の場所への出張相談にも応じると<a href={URL_TOP} {...ext}>公式トップページ</a>に記載されています。IBJの相談所ページでは、オンライン面談も可能とされています。
          </p>
          <p className={P}>
            公式トップページには、トライアルコースのほか、シングルマザー応援プラン、LGBTコースの案内があります。各プランの詳細ページは当サイトの取得対象外のため、料金と条件は確認していません。ひとり親の方の婚活については<Link href="/knowledge/single-mother/" className={lnk}>シングルマザーの婚活</Link>、年代別の進め方は<Link href="/knowledge/40s/" className={lnk}>40代の婚活</Link>と<Link href="/knowledge/50s/" className={lnk}>50代の婚活</Link>で解説しています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>契約前に確認したい点（成婚の定義・必要書類・解約）</h2>

          <h3 className={H3}>成婚の定義</h3>
          <p className={P}>
            <a href={URL_PROCESS} {...ext}>公式の「結婚までのプロセス」</a>では、成婚とは入籍や挙式のタイミングではなく、双方が結婚に向けて進む意思を固めることと説明しています。お見合いから成婚までの交際期間は3か月が目安とされています。成婚料を請求する時期や、交際期間などによるみなし規定の有無は公式サイトでは確認できませんでした。退会後に結婚した場合の扱いは<Link href="/knowledge/seikonryou-taikaigo/" className={lnk}>退会後の結婚と成婚料</Link>で整理しています。
          </p>

          <h3 className={H3}>入会資格と必要書類</h3>
          <p className={P}>
            <a href={URL_NYUUKAI} {...ext}>公式の「ご入会について」</a>では、20歳以上で内縁関係のない独身の方、結婚を真剣に考えている方、インターネット環境がある方が対象とされ、初婚・再婚は問わないと記載されています。必要書類は、写真、独身証明書と住民票の写し（いずれも発行から3か月以内の原本）、卒業証明書または卒業証書のコピー（短大卒以上の方）、収入証明書（男性は必須、女性は年収を開示する場合のみ）、資格証明書のコピー、写真付き身分証明書のコピー、勤務先の証明です。
          </p>

          <h3 className={H3}>クーリング・オフと解約</h3>
          <p className={P}>
            <a href={URL_PROFILE} {...ext}>公式の「相談所概要」</a>の特定商取引法に基づく表記では、入会契約を交わした日を含めて8日間は理由を問わず無条件で解約でき、入会時に受領した金額を全額返還すると記載されています。中途解約時の精算方法は公式サイトに記載がなく、契約書類で確認する旨が案内されています。期間が2か月を超え、金額が5万円を超える結婚相手紹介サービスの契約は特定商取引法の対象となり、中途解約のルールが定められています。内容は<Link href="/knowledge/kaiyaku/" className={lnk}>結婚相談所の解約・返金</Link>をご覧ください。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>ブライダルブリッジの基本情報</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["名称", "ブライダル ブリッジ（法人名の記載なし）"],
                  ["開業", "2009年（公式トップページの記載）"],
                  ["所在地", "【新宿】〒160-0023 東京都新宿区西新宿7-5-5-406（IBJの相談所ページでは新宿駅から徒歩9分）／【杉並】〒166-0003 東京都杉並区高円寺南4-3（公式サイトのフッターの記載。IBJの相談所ページでは高円寺駅から徒歩5分）"],
                  ["加盟連盟", "IBJ（公認加盟番号23430）・TMS"],
                  ["営業時間・定休日", "10:00〜22:00・年中無休"],
                  ["支払い方法", "振込、口座振替（IBJの相談所ページの記載）"],
                  ["その他", "結婚相談業サポート協会 会員（No.1112001）、IBJ AWARD PREMIUM（2021年上期・下期、2022年上期・下期、2023年下期）"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]"><th className={`${th} text-left bg-[#FAF7F2] w-[28%] min-w-[120px] align-top`}>{k}</th><td className={td}>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={URL_PROFILE} {...ext}>公式「相談所概要」</a>、<a href={URL_TOP} {...ext}>公式トップページ</a>、<a href={URL_FEE} {...ext}>公式「料金とコース」</a>、<a href={URL_IBJ} {...ext}>IBJの相談所ページ</a>（{CHECKED}確認）。会員数、成婚数・成婚率は公式サイトでは確認できませんでした。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>公式サイトとIBJの掲載情報の違い</h2>
          <p className={P}>公式サイトとIBJの相談所ページを照合したところ、次の点で記載が異なりました（{CHECKED}確認）。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[110px]`}>項目</th><th className={th}>公式サイト</th><th className={th}>IBJの相談所ページ</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>コース</td><td className={td}>1連盟・2連盟それぞれにA・Bコース（4通り）</td><td className={td}>1連盟B、1連盟A、W（お見合い料なし）の3コースを掲載。2連盟のAコースは掲載なし</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>入会時の費用</td><td className={td}>「入会時合計」として入会金・登録料・月会費1か月分の合計を掲載</td><td className={td}>「入会時初期費用」として同じ金額を掲載し、登録料を別の行にも表示</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>加盟連盟の数</td><td className={td}>料金ページとプライバシーポリシーはIBJ・TMSの2連盟。ページ説明文には「3連盟利用可能」の表記</td><td className={td}>記載なし</td></tr>
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={URL_FEE} {...ext}>公式「料金とコース」</a>、<a href={URL_PROFILE} {...ext}>公式「相談所概要」</a>、<a href={URL_IBJ} {...ext}>IBJの相談所ページ</a>。IBJのページには「掲載している料金情報は最新ではない可能性があります」と注記されています。掲載されているコースの金額は、いずれも公式と一致しました。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>確認できなかった情報</h2>
          <ul className="space-y-1 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・運営者の法人名（公式サイトは屋号「ブライダル ブリッジ」のみ記載）</li>
            <li>・中途解約時の精算方法、休会制度の有無</li>
            <li>・成婚料の請求時期と、交際期間などによるみなし規定の有無</li>
            <li>・シングルマザー応援プラン、LGBTコースの料金と条件</li>
            <li>・会員数、成婚数、成婚率</li>
            <li>・TMSの相談所ページの掲載内容</li>
            <li>・利用者の口コミ：IBJの相談所ページのクチコミは0件でした（{CHECKED}確認）。公式サイトには成婚者の体験談が掲載されていますが、当サイトでは第三者が確認できない体験談の内容は掲載していません。</li>
          </ul>
          <p className={NOTE}>上記は{CHECKED}時点で公式サイトおよびIBJの相談所ページで確認できなかった事項です。無料カウンセリングの際に直接ご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>無料カウンセリングで確認したい3つの質問</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>1連盟の場合、IBJとTMSのどちらを利用しますか</strong>：連盟によって登録している会員が異なるため、希望する相手が多い連盟を確認されることをおすすめします。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>成婚料はどの時点で請求されますか</strong>：公式サイトの成婚の定義は「双方が結婚への意思を固めること」のため、具体的な判断の基準と請求時期を契約書面で確認すると確実です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>途中で退会した場合、入会金と月会費はどのように精算されますか</strong>：公式サイトでは精算方法を確認できないため、契約書の該当箇所を示してもらうことをおすすめします。</span></li>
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
            <Link href="/knowledge/suginami/" className={pill}>杉並区の婚活</Link>
            <Link href="/review/bridal-oasis/" className={pill}>新宿のブライダルオアシスの料金</Link>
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

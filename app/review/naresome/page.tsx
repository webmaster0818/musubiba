import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, feeCheckedOn, feeOf, oneYearTotal, yen } from "@/data/fees";

// 2026-12-16 新設：ナレソメ予備校（株式会社ナレソメ・IBJ加盟番号17054）の料金。値はすべて公式サイトを curl で取得し、画像内の表は目視で確認（2026-12-16）。
// ■ 現行プラン（7プラン）
// ・初期費用・月会費・お見合い料・成婚料・申込可能件数・オプション料金・サポート内容：https://naresome.co.jp/yobiko/plan の「料金一覧表」ほか（「費用は全て税込」）。
//   各プランページ /yobiko/plan/{shikkari,basic,basic-u29,rabbit,cherry,dobu,katsukura} の値とも一致。
// ・初期費用の内訳：https://naresome.co.jp/yobiko/plan/initial-cost（全プラン 入会金5.5万円・登録料5.5万円、残りが初期活動サポート料）。
//   初期活動サポート料：しっかり13.2万・Basic 11.55万・Basic U29 6.05万・子うさぎ7.7万・チェリー7.7万・ドブネズミ16.5万・勝倉22万。入会金＋登録料＋同サポート料＝初期費用になることを検算済み。
// ■ 新プラン（2027年1月1日以降の問い合わせ分・5コース）
// ・料金・対象・適用条件：https://naresome.co.jp/2026/12/11/1360/（本文の表。税込）。
// ・申込可能件数・現行との差額・総額比較：https://naresome.co.jp/note/naresome-plan-revision-202701/ の画像4点（Standard／Basic／勝倉専属の料金表、総額比較シミュレーション）。
// ・年齢の判定が「入会時点」であること、1月中の意思表明の例：同記事の本文。
// ・12/13（離婚再婚チャンネル開設）・12/15（ナレソメ恋初め2027）のお知らせには料金の記載なし。
// ■ 計算式
// ・7か月の総額＝初期費用＋月会費×7＋お見合い料×10件＋成婚料（公式の条件と同じ。公式の表の全行と一致することを検算済み。ドブネズミは公式の比較表にないため当サイト計算のみ）。
// ・1年総額＝初期費用＋月会費×12＋成婚料（お見合い料を含まない。他社との比較に使う data/fees.ts の oneYearTotal() と同じ式）と、お見合い10件を加えた額。いずれも当サイト計算。
// ・他社は data/fees.ts から動的に算出。サービスを停止しているスマリッジ（slug: smartread）は除外。ナレソメ予備校は FEES（24社）には追加していない。
// ■ 解約・返金・支払方法：https://naresome.co.jp/commerce/ 。法律上の扱い：https://www.no-trouble.caa.go.jp/what/continuousservices/
// ■ 成婚：https://naresome.co.jp/yobiko/service/flow 、IBJのルール：https://naresome.co.jp/note/marriage-agency-guide-for-beginners/
// ■ 入会条件：/yobiko/qa（年齢制限・入塾の見送り）、/yobiko/service/flow（必要書類）。会社情報：/company/ 。加盟番号・営業時間・定休日：https://www.ibjapan.com/area/tokyo/17054/
// ■ 確認できなかったこと：新プランの初期費用の内訳、既存会員への新料金の適用、プラン変更時の差額、休会制度の内容、会員規約の全文、分割払いの可否。

// 2027-01-01：改定日を迎えたため、新プランを主に書き換え。公式の料金ページ（/yobiko/plan/standard・basic・katsukura）・初期費用詳細・お知らせ・ナレソメノート・
// 活動の流れ・よくあるご質問・特商法表記・会社情報・ファッションコンサル（/studio/fc/）を同日に再取得。新プランの初期費用の内訳が公開されたため追記し、お見合い練習を 11,000→16,500円に是正。
// 旧プランは公式の料金ページから外れたため、12/16 に確認した値のまま残す（12/31 までに問い合わせた方が 1/31 まで選べるため）。2027-02-01 以降に旧プランの表を整理する。IBJの相談所ページは 12/16 の確認のまま。
const CHECKED = "2027年1月1日";
const OLD_CHECKED = "2026年12月16日";
const URL_NEWS = "https://naresome.co.jp/2026/12/11/1360/";
const URL_NOTE = "https://naresome.co.jp/note/naresome-plan-revision-202701/";
const URL_PLAN = "https://naresome.co.jp/yobiko/plan/standard";
const URL_PLAN_BASIC = "https://naresome.co.jp/yobiko/plan/basic";
const URL_PLAN_KATSUKURA = "https://naresome.co.jp/yobiko/plan/katsukura";
const URL_FASHION = "https://naresome.co.jp/studio/fc/";
const URL_INITIAL = "https://naresome.co.jp/yobiko/plan/initial-cost";
const URL_FLOW = "https://naresome.co.jp/yobiko/service/flow";
const URL_QA = "https://naresome.co.jp/yobiko/qa";
const URL_COMMERCE = "https://naresome.co.jp/commerce/";
const URL_COMPANY = "https://naresome.co.jp/company/";
const URL_RULE = "https://naresome.co.jp/note/marriage-agency-guide-for-beginners/";
const URL_IBJ = "https://www.ibjapan.com/area/tokyo/17054/";
const URL_CAA = "https://www.no-trouble.caa.go.jp/what/continuousservices/";

type Plan = { name: string; target: string; staff: string; initial: number; monthly: number; omiai: number; success: number; apply: number };

const current = {
  shikkari: { name: "しっかり婚活プラン", target: "対象の限定なし", staff: "専任プランナー", initial: 242000, monthly: 17600, omiai: 2200, success: 242000, apply: 120 },
  basic: { name: "Basicプラン", target: "対象の限定なし", staff: "専任なし（合同相談会）", initial: 225500, monthly: 14300, omiai: 2200, success: 187000, apply: 100 },
  basicU29: { name: "Basic U29プラン", target: "29歳以下", staff: "専任なし（合同相談会）", initial: 170500, monthly: 14300, omiai: 1650, success: 198000, apply: 100 },
  rabbit: { name: "子うさぎプラン", target: "29歳以下の女性", staff: "専任プランナー", initial: 187000, monthly: 16500, omiai: 0, success: 275000, apply: 120 },
  cherry: { name: "チェリープラン", target: "交際経験がない男性", staff: "専任プランナー", initial: 187000, monthly: 22000, omiai: 0, success: 275000, apply: 130 },
  dobu: { name: "ドブネズミプラン", target: "恋愛経験が豊富な方向け", staff: "専任プランナー", initial: 275000, monthly: 17600, omiai: 2200, success: 275000, apply: 120 },
  katsukura: { name: "モテコンサル勝倉プラン", target: "人数限定", staff: "勝倉千尋氏が担当", initial: 330000, monthly: 22000, omiai: 0, success: 330000, apply: 200 },
} satisfies Record<string, Plan>;

const next = {
  standard: { name: "Standard", target: "30歳以上の男女", staff: "専任の仲人（個別伴走型）", initial: 264000, monthly: 18700, omiai: 2200, success: 264000, apply: 120 },
  u29Standard: { name: "U29 Standard", target: "29歳以下の男女", staff: "専任の仲人（個別伴走型）", initial: 220000, monthly: 16500, omiai: 1650, success: 264000, apply: 120 },
  basic: { name: "Basic", target: "30歳以上の男女", staff: "ナビゲーター（合同相談会型）", initial: 231000, monthly: 17600, omiai: 2200, success: 198000, apply: 100 },
  u29Basic: { name: "U29 Basic", target: "29歳以下の男女", staff: "ナビゲーター（合同相談会型）", initial: 187000, monthly: 16500, omiai: 1650, success: 198000, apply: 100 },
  katsukura: { name: "勝倉専属", target: "全年齢の男女（人数限定）", staff: "勝倉千尋氏が専属で担当", initial: 440000, monthly: 33000, omiai: 0, success: 440000, apply: 200 },
} satisfies Record<string, Plan>;

const currentPlans: Plan[] = Object.values(current);
const nextPlans: Plan[] = Object.values(next);

const total = (p: Plan, months: number, omiai: number) => p.initial + p.monthly * months + p.omiai * omiai + p.success;
const diffText = (n: number) => (n === 0 ? "±0円" : `${n > 0 ? "+" : "−"}${yen(Math.abs(n))}`);
const omiaiText = (p: Plan) => (p.omiai === 0 ? "無料" : `${yen(p.omiai)}/件`);

// 公式の総額比較シミュレーションと同じ組み合わせ（男女で重複する行は1行にまとめた）
const pairs: { who: string; from: Plan; to: Plan }[] = [
  { who: "30歳以上の男女", from: current.shikkari, to: next.standard },
  { who: "30歳以上の男女", from: current.basic, to: next.basic },
  { who: "30歳以上の男性（交際経験なし）", from: current.cherry, to: next.standard },
  { who: "29歳以下の女性", from: current.rabbit, to: next.u29Standard },
  { who: "29歳以下の男性", from: current.shikkari, to: next.u29Standard },
  { who: "29歳以下の男性（交際経験なし）", from: current.cherry, to: next.u29Standard },
  { who: "29歳以下の男女", from: current.basicU29, to: next.u29Basic },
  { who: "全員（人数限定）", from: current.katsukura, to: next.katsukura },
];

// 初期費用の内訳（新プラン。公式「初期費用詳細」）。入会金55,000円・登録料55,000円は全プラン共通
const ADMISSION = 55000;
const REGISTER = 55000;

// 他社比較（サービス停止中のスマリッジは除外）
const others = FEES.filter((f) => f.slug !== "smartread")
  .map((f) => ({ slug: f.slug, total: oneYearTotal(f.slug) }))
  .filter((r): r is { slug: string; total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);
const mid = Math.floor(others.length / 2);
const medianTotal = others.length % 2 ? others[mid].total : (others[mid - 1].total + others[mid].total) / 2;
const peerSlugs = ["zwei", "partner-agent", "folli-partner", "sunmarie", "musbell", "ibj-members"];
const compareRows = [
  ...peerSlugs.map((slug) => ({ name: feeOf(slug).name, href: `/review/${slug}/`, monthly: feeOf(slug).monthlyText, total: oneYearTotal(slug), note: `${feeCheckedOn(slug)}確認` })),
  ...[next.u29Basic, next.basic, next.u29Standard, next.standard].map((p) => ({ name: `ナレソメ予備校 ${p.name}`, href: "", monthly: `月会費${yen(p.monthly)}`, total: total(p, 12, 0), note: `${CHECKED}確認` })),
]
  .filter((r): r is typeof r & { total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);

export const metadata: Metadata = {
  title: "ナレソメ予備校の料金｜入会金・月会費・成婚料と1年総額【2027年1月からの新5プラン】",
  description:
    "ナレソメ予備校の2027年1月1日からの料金を公式サイトで確認しました。新5プランは初期費用187,000〜440,000円（うち入会金55,000円）、月会費16,500〜33,000円、成婚料198,000〜440,000円です。1年総額、旧プランとの差、解約時の返金の記載も整理しています。",
  alternates: { canonical: "/review/naresome/" },
};

const faqs = [
  {
    q: "ナレソメ予備校の入会金はいくらですか？",
    a: "入会金は全プラン55,000円です。このほかに登録料55,000円と初期活動サポート費がかかり、これらを合わせた初期費用は、U29 Basicの187,000円から勝倉専属の440,000円までです（税込・2027年1月1日確認）。",
  },
  {
    q: "2027年1月以降に入会する場合、旧料金は適用されますか？",
    a: "2027年1月1日0時以降に問い合わせた方は、新プランのみとなります。2026年12月31日23時59分までに無料面談フォームから問い合わせた方は、2027年1月31日までに入会の意思を表明すれば、旧プランでも申し込めると案内されています。基準は入会日ではなく問い合わせの日時です。無料面談が1月以降になっても差し支えなく、意思の表明はメールでも可能とされています。",
  },
  {
    q: "1年活動して成婚した場合の総額はいくらですか？",
    a: `当サイトの計算では、IBJの他の相談所の会員とのお見合いを10件とした場合、30歳以上の方が対象のStandardは${yen(total(next.standard, 12, 10))}、Basicは${yen(total(next.basic, 12, 10))}、29歳以下の方が対象のU29 Standardは${yen(total(next.u29Standard, 12, 10))}、U29 Basicは${yen(total(next.u29Basic, 12, 10))}です。初期費用・月会費12か月分・お見合い料・成婚料の合計で、写真撮影や追加オプションの費用は含みません。`,
  },
  {
    q: "お見合い料は毎回かかりますか？",
    a: "ナレソメ予備校の会員同士のお見合いは、全プランで無料です。IBJの他の相談所の会員とのお見合いは、StandardとBasicが1件2,200円、U29 StandardとU29 Basicが1件1,650円です。勝倉専属はお見合い料が無料です。",
  },
  {
    q: "BasicプランとStandardプランの違いは何ですか？",
    a: "主な違いは専任の担当者の有無です。Basicには専属プランナーがつかず、週2回の合同相談会で相談します。Standardには専任のプランナーがつき、LINEでの相談と月1回のフィードバック面談が含まれます。1か月に申し込める件数は、Basicが100件、Standardが120件です。U29 BasicとU29 Standardの違いも同じです。",
  },
  {
    q: "途中で解約した場合、返金はありますか？",
    a: "公式サイトの特定商取引法に基づく表記には、解約は問い合わせフォームまたは電話で受け付け、有効期限が残っていても日割り等での返金は行わないと記載されています。一方、結婚相手紹介サービスの契約は、期間が2か月を超え金額が5万円を超えるなどの条件を満たすと特定商取引法の対象となり、中途解約時に事業者が請求できる額に上限があります。具体的な精算方法は、契約前に交付される書面でご確認ください。",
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
  headline: "ナレソメ予備校の料金｜2027年1月からの新5プランと旧プランとの比較",
  description: "ナレソメ予備校の初期費用・月会費・お見合い料・成婚料を公式サイトで確認し、2027年1月改定後の料金、旧プランとの差、適用条件、1年総額を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-16",
  dateModified: "2027-01-01",
  mainEntityOfPage: "https://mu-su-bi-ba.com/review/naresome/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の比較", item: "https://mu-su-bi-ba.com/compare/" },
    { "@type": "ListItem", position: 3, name: "ナレソメ予備校の料金", item: "https://mu-su-bi-ba.com/review/naresome/" },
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

function PlanTable({ plans }: { plans: Plan[] }) {
  return (
    <div className="overflow-x-auto mb-4">
      <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
        <thead>
          <tr className="bg-[#FAF7F2] text-left">
            <th className={th}>プラン</th><th className={th}>対象</th><th className={th}>担当</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>お見合い料</th><th className={th}>成婚料</th><th className={th}>申込可能数</th>
          </tr>
        </thead>
        <tbody>
          {plans.map((p) => (
            <tr key={p.name} className="border-t border-[#E5DCCF]">
              <td className={`${td} font-medium`}>{p.name}</td><td className={td}>{p.target}</td><td className={td}>{p.staff}</td><td className={td}>{yen(p.initial)}</td><td className={td}>{yen(p.monthly)}</td><td className={td}>{omiaiText(p)}</td><td className={td}>{yen(p.success)}</td><td className={td}>{p.apply}件/月</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function NaresomeFee() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の比較", href: "/compare/" }, { name: "ナレソメ予備校の料金" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          ナレソメ予備校の料金｜入会金・月会費・成婚料と1年総額（2027年1月からの新5プラン）
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（2027年1月1日の料金改定を反映。新プランの料金は同日に<a href={URL_PLAN} {...ext}>公式の料金プラン</a>と<a href={URL_NEWS} {...ext}>料金改定のお知らせ</a>で確認、旧プランの料金は{OLD_CHECKED}に確認。金額はすべて税込）／当ページは提携広告（PR）を含みます</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />2027年1月1日以降の問い合わせは、新しい5プランの料金が適用されます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>30歳以上の方の料金</strong>：専任の担当者がつくStandardは<strong>初期費用264,000円（うち入会金55,000円）・月会費18,700円・成婚料264,000円</strong>、担当者がつかず合同相談会で相談するBasicは初期費用231,000円・月会費17,600円・成婚料198,000円です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>29歳以下の方の料金</strong>：U29 Standardは初期費用220,000円・月会費16,500円・成婚料264,000円、U29 Basicは初期費用187,000円・月会費16,500円・成婚料198,000円です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>1年で成婚した場合の総額</strong>（お見合い10件・当サイト計算）は、Standard {yen(total(next.standard, 12, 10))}、Basic {yen(total(next.basic, 12, 10))}、U29 Standard {yen(total(next.u29Standard, 12, 10))}、U29 Basic {yen(total(next.u29Basic, 12, 10))}です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>2026年12月31日までに問い合わせた方</strong>は、2027年1月31日までに入会の意思を表明すれば、旧プランも選べます。基準は入会日ではなく、無料面談フォームからの問い合わせの日時です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={H2}>新プランと旧プランのどちらが適用されるか</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>無料面談フォームからの問い合わせ日時</th><th className={th}>申し込めるプラン</th><th className={th}>条件</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>2027年1月1日（金）0時00分以降</td><td className={td}>新プランのみ</td><td className={td}>—</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>2026年12月31日（木）23時59分まで</td><td className={td}>旧プランまたは新プラン</td><td className={td}>旧プランを選ぶ場合は、2027年1月31日（日）までに入会の意思を表明する（メールでも可）</td></tr>
              </tbody>
            </table>
          </div>
          <p className={P}>
            2026年中に問い合わせを済ませた方は、無料面談が2027年1月以降になっても旧プランで申し込めます。重要事項の説明が1月中に完了しているかどうかは問われません。ただし、公式の例では、12月31日までに問い合わせ、1月15日に無料相談、2月1日に意思を表明した場合は、期限を過ぎているため旧プランでは入会できないとされています。
          </p>
          <p className={P}>
            すでに入会している会員の月会費や成婚料が新料金に変わるかどうかは、公式サイトでは確認できませんでした。活動中の方は、担当者または問い合わせ窓口にご確認ください。
          </p>
          <p className={NOTE}>出典：<a href={URL_NEWS} {...ext}>株式会社ナレソメ「2027年1月1日より料金・プランを改定いたします」</a>（2026年12月11日）、<a href={URL_NOTE} {...ext}>ナレソメノート「ナレソメ予備校、料金＆プラン改定へ」</a>（2026年12月2日）。{CHECKED}確認。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>新プランの料金（2027年1月から・{nextPlans.length}プラン）</h2>
          <p className={P}>新プランは「29歳以下か30歳以上か」と「専任の仲人がつくか、合同相談会で相談するか」の2つの軸で整理されています。年齢は入会時点で判定されます。勝倉専属は人数限定の特別プランです。</p>
          <PlanTable plans={nextPlans} />
          <p className={NOTE}>※税込。申受け（相手からの申し込みを受けること）は全プラン無制限です。ナレソメ予備校の会員同士のお見合いは全プラン無料です。出典：公式の料金プラン（<a href={URL_PLAN} {...ext}>Standard・U29 Standard</a>、<a href={URL_PLAN_BASIC} {...ext}>Basic・U29 Basic</a>、<a href={URL_PLAN_KATSUKURA} {...ext}>勝倉専属</a>）、<a href={URL_NEWS} {...ext}>料金改定のお知らせ</a>（{CHECKED}確認）。</p>

          <h3 className={H3}>初期費用の内訳（入会金・登録料・初期活動サポート費）</h3>
          <p className={P}>公式サイトの「初期費用」には、入会金のほかに登録料と初期活動サポート費が含まれます。入会金と登録料は全プラン共通で各55,000円、プランによる差は初期活動サポート費によるものです。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>プラン</th><th className={th}>入会金</th><th className={th}>登録料</th><th className={th}>初期活動サポート費</th><th className={th}>初期費用の合計</th></tr></thead>
              <tbody>
                {nextPlans.map((p) => (
                  <tr key={p.name} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{p.name}</td><td className={td}>{yen(ADMISSION)}</td><td className={td}>{yen(REGISTER)}</td><td className={td}>{yen(p.initial - ADMISSION - REGISTER)}</td><td className={td}>{yen(p.initial)}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>※初期活動サポート費には、婚活プロフィールの作成代行（22,000円。勝倉専属は115,500円）、会員限定コンテンツの発行手数料（22,000円）、ラブスタイル診断の掲載（22,000円）、追加コンテンツの発行手数料などが含まれます。専任の担当者がつくプランには、活動開始前のスタンバイ面談（33,000円。勝倉専属は115,500円）も含まれます。出典：<a href={URL_INITIAL} {...ext}>公式「初期費用詳細」</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>旧プランの料金（2026年12月31日までに問い合わせた方向け・{currentPlans.length}プラン）</h2>
          <p className={P}>2026年12月31日までに問い合わせ、2027年1月31日までに入会の意思を表明する方が選べるプランです。公式サイトの料金プランのページは新プランに切り替わっているため、{OLD_CHECKED}に確認した金額を載せています。申し込みの前に、担当者に金額をご確認ください。</p>
          <PlanTable plans={currentPlans} />
          <p className={NOTE}>※税込。申受けは全プラン無制限です。お見合い料がかかるプランも、ナレソメ予備校の会員同士のお見合いは無料です。初期費用のうち入会金と登録料は、旧プランも各55,000円でした。ドブネズミプランに対応する新プランは、公式の比較表に示されていません。出典：改定前の公式「料金プラン」の料金一覧表（{OLD_CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>旧プランと新プランの総額の比較（7か月・1年）</h2>
          <p className={P}>
            公式サイトは、7か月活動し、ナレソメ予備校以外のIBJ会員とのお見合い10件で成婚した場合の総額を示しています。当サイトでは、同じ組み合わせで活動期間を12か月とした場合も計算しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[860px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>対象</th><th className={th}>旧プラン → 新プラン</th><th className={th}>7か月：旧 → 新</th><th className={th}>差額</th><th className={th}>12か月：旧 → 新（当サイト計算）</th><th className={th}>差額</th></tr>
              </thead>
              <tbody>
                {pairs.map((r) => (
                  <tr key={`${r.who}-${r.from.name}`} className="border-t border-[#E5DCCF]">
                    <td className={td}>{r.who}</td>
                    <td className={`${td} font-medium`}>{r.from.name} → {r.to.name}</td>
                    <td className={td}>{yen(total(r.from, 7, 10))} → {yen(total(r.to, 7, 10))}</td>
                    <td className={td}>{diffText(total(r.to, 7, 10) - total(r.from, 7, 10))}</td>
                    <td className={td}>{yen(total(r.from, 12, 10))} → {yen(total(r.to, 12, 10))}</td>
                    <td className={`${td} font-medium`}>{diffText(total(r.to, 12, 10) - total(r.from, 12, 10))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>30歳以上の方は、比較したいずれの組み合わせでも旧プランのほうが総額は低くなります。月会費の差があるため、しっかり婚活プランとBasicプランでは活動期間が長くなるほど差が広がります。</p>
            <p>29歳以下の男性は、新プランのほうが低くなる場合があります。しっかり婚活プランとU29 Standardの比較では、7か月で13,200円、12か月で{yen(total(current.shikkari, 12, 10) - total(next.u29Standard, 12, 10))}、新プランが低い計算です。チェリープランとU29 Standardは7か月では同額ですが、月会費が5,500円異なるため、12か月では新プランが{yen(total(current.cherry, 12, 10) - total(next.u29Standard, 12, 10))}低くなります。2026年12月31日までに問い合わせた方は新プランも選べるため、両方の見積もりを確認することをおすすめします。</p>
          </div>
          <p className={NOTE}>※総額＝初期費用＋月会費×活動月数＋お見合い料×10件＋成婚料。お見合い料が無料のプランは0円で計算しています。7か月の金額は<a href={URL_NOTE} {...ext}>公式の総額比較シミュレーション</a>と一致することを確認しました（{OLD_CHECKED}確認）。活動期間は個人により異なります。公式サイトでは、成婚した会員の活動期間の中央値を6.1か月（2025年7月〜2026年6月の実績）としています。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>StandardとBasicの違い</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>Standard・U29 Standard</th><th className={th}>Basic・U29 Basic</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>専任プランナー</td><td className={td}>あり</td><td className={td}>なし</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>活動中の相談</td><td className={td}>LINE相談（定休日の火曜日とプランナーの公休日を除く）、月1回のフィードバック面談</td><td className={td}>週2回の合同相談会</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>活動開始前</td><td className={td}>担当者とのZoomカウンセリング、婚活計画の策定、プロフィールの作成</td><td className={td}>スタンバイセミナー（動画）、プロフィールの素案作成</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>お見合いの日程調整・席の予約代行</td><td className={td}>あり</td><td className={td}>あり</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>動画講座・セミナー・交流会</td><td className={td}>利用可</td><td className={td}>利用可</td></tr>
              </tbody>
            </table>
          </div>
          <p className={P}>Basic・U29 Basicから、担当プランナーがつくプランへの途中変更は可能とされています。変更時の差額は公式サイトでは確認できませんでした。</p>
          <h3 className={H3}>追加でかかる主なオプション料金</h3>
          <ul className="space-y-1 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・ファッションコンサル：対面33,000円／オンライン22,000円／LINE対応5,500円</li>
            <li>・お見合い・デート練習（オンライン1時間・フィードバック付）：16,500円</li>
            <li>・プランナーとのスポット面談：6,600円（Basic・U29 Basicの方はプランの変更が必要）</li>
            <li>・学年主任（ゼミ）の追加：1ゼミ 1か月4,400円</li>
          </ul>
          <p className={NOTE}>出典：<a href={URL_PLAN} {...ext}>公式の料金プラン（Standard）</a>、<a href={URL_PLAN_BASIC} {...ext}>同（Basic）</a>、<a href={URL_FASHION} {...ext}>ファッションコンサル</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>他の結婚相談所との1年総額の比較</h2>
          <p className={P}>
            他社と条件をそろえるため、ここではお見合い料を除き、「初期費用＋月会費×12か月＋成婚料」で計算しています。当サイトが料金を確認している相談所のうち、3項目の金額がそろう{others.length}社の総額は{yen(others[0].total)}〜{yen(others[others.length - 1].total)}、中央値は{yen(medianTotal)}です。下の表は、そのうち{peerSlugs.length}社とナレソメ予備校の4プラン（勝倉専属を除く）を、金額の低い順に並べたものです。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>月会費</th><th className={th}>1年で成婚した場合の総額</th><th className={th}>料金の確認日</th></tr></thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.name} className={`border-t border-[#E5DCCF]${r.href ? "" : " bg-[#FAF7F2]"}`}>
                    <td className={`${td} font-medium`}>{r.href ? <Link href={r.href} className={lnk}>{r.name}</Link> : r.name}</td><td className={td}>{r.monthly}</td><td className={td}>{yen(r.total)}</td><td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>※当サイトの計算値です。他社は公表されている料金の下限で計算しており、プランにより総額が上がる場合があります。お見合い料・オプション・割引は含みません。スマリッジは、集計時点でサービスを停止していたため集計から除外しています（12月28日に公式サイトで再開を告知）。サポートの範囲は各社で異なるため、金額だけでなく内容もあわせてご確認ください。各社の内訳は<Link href="/knowledge/cost/" className="underline">結婚相談所の料金比較</Link>に掲載しています。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>契約前に確認したい点（解約・成婚の定義・入会条件）</h2>

          <h3 className={H3}>解約と返金</h3>
          <p className={P}>
            <a href={URL_COMMERCE} {...ext}>公式の特定商取引法に基づく表記</a>には、クーリング・オフを除き、入会後の都合によるキャンセルはできないと記載されています。解約は問い合わせフォームまたは電話で受け付け、「有効期限が残っていたとしても、日割り等での返金は一切行わない」としています。この表記はイベントの申し込みも対象に含むため、初期費用や月会費がどのように精算されるかは、この記載だけでは判断できません。
          </p>
          <p className={P}>
            期間が2か月を超え、金額が5万円を超える結婚相手紹介サービスの契約は、特定商取引法の「特定継続的役務提供」にあたります。<a href={URL_CAA} {...ext}>消費者庁の特定商取引法ガイド</a>によると、クーリング・オフ期間の経過後も中途解約ができ、事業者が請求できる額には上限があります。サービス開始前は3万円、開始後は提供済みのサービスの対価に「2万円か契約残額の20%のいずれか低い額」を加えた額です。契約前に、初期費用のどこまでが提供済みの対価として扱われるかを書面でご確認ください。休会制度の内容と費用は、公式サイトでは確認できませんでした。他社の記載は<Link href="/knowledge/kaiyaku/" className={lnk}>結婚相談所の解約・返金</Link>で比較しています。
          </p>

          <h3 className={H3}>成婚料が発生する条件</h3>
          <p className={P}>
            <a href={URL_FLOW} {...ext}>公式の「活動の流れ」</a>では、プロポーズが成功し、2人の気持ちが結婚に向けて固まった段階を成婚とし、成婚料の支払い後に成婚退会になると説明しています。また、同社が運営する<a href={URL_RULE} {...ext}>ナレソメノートの解説</a>では、IBJのルール上、結婚の口約束、宿泊や宿泊を伴う旅行、婚前交渉、同棲、交際期間を延長してお見合いの日から通算6か月を経過した場合も成婚に該当すると紹介しています。婚約前でも成婚料の対象になる場合があるため、契約書の定義をご確認ください。退会後に結婚した場合の扱いは<Link href="/knowledge/seikonryou-taikaigo/" className={lnk}>退会後の結婚と成婚料</Link>で整理しています。
          </p>

          <h3 className={H3}>入会条件と必要書類</h3>
          <p className={P}>
            <a href={URL_QA} {...ext}>公式の「よくあるご質問」</a>では、年齢制限は設けていないとしています。一方で、定員と独自の基準があり、入会を希望しても見送りとなる場合があると説明しています。見送りの理由や基準の詳細は公開されていません。必要書類は、住民票の写し、独身証明書、学歴証明書、年収を証明する書類、写真付きの本人確認書類、勤務先を確認できる書類です。住民票の写しと独身証明書は3か月以内の原本が求められます。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>ナレソメ予備校の運営会社と基本情報</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["運営会社", "株式会社ナレソメ（2023年3月設立・代表取締役 宇波豊氏）"],
                  ["所在地", "東京都港区北青山3丁目2-5 NH青山ビル5階"],
                  ["加盟連盟", "IBJ（日本結婚相談所連盟）・IBJ公認加盟番号17054"],
                  ["対応地域・面談", "日本全国・オンライン面談可"],
                  ["営業時間・定休日", "9:00〜22:00・火曜日定休（IBJの相談所ページの記載・2026年12月16日確認）"],
                  ["支払方法・期限", "クレジットカード決済・コンビニ決済・銀行振込・口座振替／契約より10日以内（イベントは別途表示）"],
                  ["成婚率", "82.4%（2025年7月〜2026年6月・公式）。退会者のうち成婚退会者の割合で、活動中の会員は母数に含まれません"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]"><th className={`${th} text-left bg-[#FAF7F2] w-[28%] align-top`}>{k}</th><td className={td}>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={URL_COMPANY} {...ext}>株式会社ナレソメ「会社情報」</a>、<a href={URL_COMMERCE} {...ext}>特定商取引法に基づく表記</a>、<a href={URL_IBJ} {...ext}>IBJの相談所ページ</a>（{OLD_CHECKED}確認）、<a href="https://naresome.co.jp/yobiko" {...ext}>ナレソメ予備校 公式サイト</a>（{CHECKED}確認）。成婚率は相談所により計算方法が異なります。見方は<Link href="/knowledge/seikon-ritsu/" className="underline">成婚率の見方</Link>をご覧ください。分割払いの可否は公式サイトでは確認できませんでした。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>無料面談で確認したい3つの質問</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>私の場合、総額はいくらになりますか</strong>：想定する活動期間とお見合いの件数を伝えて、見積もりを依頼することをおすすめします。2026年12月31日までに問い合わせた方は、旧プランと新プランのどちらの総額が低くなるかもあわせてご確認ください。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>数か月で退会した場合、初期費用と月会費はどのように精算されますか</strong>：公式サイトでは精算方法の詳細を確認できないため、契約書の該当箇所を示してもらうと確実です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>Basicから専任の担当者がつくプランに変更する場合、差額はいくらですか</strong>：費用を抑えて始め、必要に応じて変更する予定の方は、成婚料の変更も含めてご確認ください。</span></li>
          </ol>
        </section>

        <A8Banner ad="hajimete" />

        <section className="mb-12">
          <h2 className={H2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金比較</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/compare/cheap/" className={pill}>安い結婚相談所の1年総額</Link>
            <Link href="/review/ibj-members/" className={pill}>IBJメンバーズ</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟の違い</Link>
            <Link href="/knowledge/kaiyaku/" className={pill}>解約・返金のルール</Link>
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, feeCheckedOn, feeOf, oneYearTotal, yen } from "@/data/fees";

// 2026-12-24 新設：結婚相談所プレシア（結婚相談所Presia・株式会社Presia）の料金。値はすべて公式サイトを curl で取得して確認（2026-12-24）。
// ■ 料金（税込）
// ・通常コース「Presia成婚プログラム」：https://presia.jp/agent/plan/ （入会金198,000円・登録料49,500円・月会費19,800円・成婚料363,000円・成婚特典 最大10万円・お見合い申し込み 月200名まで・AIマッチング紹介 月5名まで）。公式トップ https://presia.jp/agent/ の料金欄とも一致。
// ・「Smart成婚プログラム」：https://presia.jp/agent/smart/ （入会金99,000円・登録料24,750円・月会費9,900円・成婚料181,500円・お見合い申し込み 月50名。比較表のチェック印で、AIマッチング・目標設定/目標達成カウンセリング・プチ作戦会議・ワンポイント電話相談・LINE相談は通常コースのみ、プロフィール添削・成婚マニュアル・外部講師セミナー・成婚者とのオンライン交流会は両コース）。
//   Smart の成婚料の表記は「（181,500円）」で「税込」の文字がないが、165,000円×1.1＝181,500円で他の項目と同じ税込表記と判断。
// ・公式FAQ https://presia.jp/agent/faq/ 「6ヶ月でご成婚された場合、費用は66.3万円（税抜）」＝180,000+45,000+18,000×6+330,000 で一致。Smart の「331,500円（税抜）」も一致（scripts/calc.py）。
// ・割引：のりかえ割・季節のキャンペーン割（いずれも登録料から割引・金額は無料カウンセリングで提示・併用不可）＝/agent/plan/。
// ・写真撮影（任意）：Presiaフォト https://presia.jp/photo/ （12,000円・14,500円・18,500円、税込）。
// ■ 計算：1年総額＝入会金＋登録料＋月会費×12＋成婚料（data/fees.ts の oneYearTotal() と同じ式）。他社は FEES の22社（中央値399,200円）。Presia は FEES に追加していない。
//   成婚特典（成婚インタビューに協力した方に最大10万円相当のギフト券＝/agent/faq/）は総額から差し引かない。
// ■ 入会条件・必要書類・退会・支払方法：/agent/faq/ 。Smart の審査：/agent/smart/ のQ&A。
// ■ 解約・返金：特定商取引法に基づく表記 https://presia.jp/agent/policy/ 。法律上の扱い：https://www.no-trouble.caa.go.jp/what/continuousservices/
// ■ 会社情報：https://presia.jp/agent/company/ 。成婚率・成婚者数・在籍会員数：/agent/voice/ ・/agent/ 。会員の地域・年代：/agent/data/（2026年6月時点）→ members_area_202606.csv。
// ■ カウンセラー数：/agent/counselor/ に担当カウンセラー18名を掲載（2026-12-24 数え上げ）。
// ■ IBJ の公開相談所検索 https://www.ibjapan.com/area/hiroshima/ （3ページ・61件）に Presia の名称なし（2026-12-24）。
// ■ 確認できなかったこと：休会制度、中途解約時の月会費の精算方法、成婚の定義（成婚料の発生条件）の詳細、割引額、独身証明書取得サポートの料金、分割払いの条件、Smart の在籍会員数・成婚実績、現在の会員の地域分布。

const CHECKED = "2026年12月24日";
const URL_TOP = "https://presia.jp/agent/";
const URL_PLAN = "https://presia.jp/agent/plan/";
const URL_SMART = "https://presia.jp/agent/smart/";
const URL_FAQ = "https://presia.jp/agent/faq/";
const URL_POLICY = "https://presia.jp/agent/policy/";
const URL_COMPANY = "https://presia.jp/agent/company/";
const URL_VOICE = "https://presia.jp/agent/voice/";
const URL_DATA = "https://presia.jp/agent/data/";
const URL_COUNSELOR = "https://presia.jp/agent/counselor/";
const URL_PHOTO = "https://presia.jp/photo/";
const URL_IBJ_HIROSHIMA = "https://www.ibjapan.com/area/hiroshima/";
const URL_CAA = "https://www.no-trouble.caa.go.jp/what/continuousservices/";

type Plan = { name: string; short: string; admission: number; register: number; monthly: number; success: number; apply: string };

const plans = {
  standard: { name: "Presia成婚プログラム（通常コース）", short: "通常コース", admission: 198000, register: 49500, monthly: 19800, success: 363000, apply: "月200名まで（活動状況に応じて）" },
  smart: { name: "Smart成婚プログラム", short: "Smart成婚プログラム", admission: 99000, register: 24750, monthly: 9900, success: 181500, apply: "月50名" },
} satisfies Record<string, Plan>;
const planList: Plan[] = Object.values(plans);

const initial = (p: Plan) => p.admission + p.register;
const total = (p: Plan, months: number) => initial(p) + p.monthly * months + p.success;

// サポート内容（/agent/smart/ の比較表のチェック印）
const supports: [string, boolean, boolean][] = [
  ["AIマッチング紹介（月5名まで）", true, false],
  ["目標設定カウンセリング（活動前）", true, false],
  ["目標達成カウンセリング（60分×月1回）", true, false],
  ["プチ作戦会議（Zoom・30分×月1回）", true, false],
  ["ワンポイント電話相談（15分×月4回）", true, false],
  ["LINE相談（回数無制限・2営業日以内に返信）", true, false],
  ["プロフィール添削", true, true],
  ["成婚マニュアル", true, true],
  ["外部講師セミナー（不定期）", true, true],
  ["成婚者とのオンライン交流会（不定期）", true, true],
];

// 会員の活動エリア（/agent/data/・2026年6月時点）
const areas: [string, number][] = [
  ["関東", 281],
  ["中部", 86],
  ["関西", 70],
  ["中国", 29],
  ["九州・沖縄", 21],
  ["東北", 18],
  ["北海道", 13],
  ["四国", 8],
];
const areaTotal = areas.reduce((s, [, n]) => s + n, 0); // 526
const pct = (n: number, d: number) => `${((n / d) * 100).toFixed(1)}%`;
const MEN_202606 = 456;
const WOMEN_202606 = 73;
const MEMBERS_NOW = 461;
const COUNSELORS = 18;

// 他社比較（data/fees.ts の22社）
const others = FEES.map((f) => ({ slug: f.slug, total: oneYearTotal(f.slug) }))
  .filter((r): r is { slug: string; total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);
const mid = Math.floor(others.length / 2);
const medianTotal = others.length % 2 ? others[mid].total : (others[mid - 1].total + others[mid].total) / 2;
const lowerThan = (v: number) => others.filter((o) => o.total < v).length;
const peerSlugs = ["ibj-members", "musbell", "sunmarie", "folli-partner", "ringbell", "wellsma"];
const compareRows = [
  ...peerSlugs.map((slug) => ({ name: feeOf(slug).name, href: `/review/${slug}/`, monthly: feeOf(slug).monthlyText, total: oneYearTotal(slug), note: `${feeCheckedOn(slug)}確認` })),
  ...planList.map((p) => ({ name: `プレシア ${p.short}`, href: "", monthly: `月会費${yen(p.monthly)}`, total: total(p, 12), note: `${CHECKED}確認` })),
]
  .filter((r): r is typeof r & { total: number } => r.total !== null)
  .sort((a, b) => a.total - b.total);

export const metadata: Metadata = {
  title: "プレシア（結婚相談所Presia）の料金｜2コースの入会金・月会費・成婚料と1年総額",
  description:
    "結婚相談所プレシア（Presia）の料金を公式サイトで確認しました。通常コースは入会金198,000円・月会費19,800円・成婚料363,000円、Smart成婚プログラムは各項目がその半額です。1年総額、入会条件、解約時の返金、運営会社、会員の活動地域を整理しています。",
  alternates: { canonical: "/review/presia/" },
};

const faqs = [
  {
    q: "プレシアの入会時にかかる費用はいくらですか？",
    a: `通常コース（Presia成婚プログラム）は入会金198,000円と登録料49,500円の合計${yen(initial(plans.standard))}、Smart成婚プログラムは入会金99,000円と登録料24,750円の合計${yen(initial(plans.smart))}です（税込）。公式サイトでは、のりかえ割と季節のキャンペーン割があり、いずれも登録料から割り引くと説明していますが、割引額は無料カウンセリングで提示するとしており、公開されていません（${CHECKED}時点）。`,
  },
  {
    q: "1年活動して成婚した場合の総額はいくらですか？",
    a: `当サイトの計算では、入会金・登録料・月会費12か月分・成婚料の合計で、通常コースは${yen(total(plans.standard, 12))}、Smart成婚プログラムは${yen(total(plans.smart, 12))}です（税込）。料金表にお見合い料の項目はありません。成婚インタビューに協力した方には最大10万円相当のギフト券が贈られる成婚特典がありますが、上の総額には含めていません。`,
  },
  {
    q: "通常コースとSmart成婚プログラムの違いは何ですか？",
    a: "Smart成婚プログラムは、入会金・登録料・月会費・成婚料がいずれも通常コースの半額です。一方で、お見合いの申し込みは月50名まで（通常コースは月200名まで）で、AIマッチング紹介、目標設定・目標達成カウンセリング、プチ作戦会議、ワンポイント電話相談、LINE相談は含まれません。プロフィール添削、成婚マニュアル、外部講師セミナー、成婚者とのオンライン交流会は両コースで利用できます。Smart成婚プログラムは無料相談を実施しておらず、公式LINEで入会説明動画を配布しています。",
  },
  {
    q: "プレシアの入会条件を教えてください。",
    a: "公式サイトのよくある質問では、男女とも20歳以上、法律上の独身で事実上の婚姻関係がないこと、被保佐人・被後見人でないこと、反社会的勢力の関係者でないこと、男性は安定した収入があることを挙げ、このほかに簡単な審査を行うとしています。Smart成婚プログラムについては、通常コースの審査に通らなかった方も入会できる可能性があると説明しています。",
  },
  {
    q: "プレシアは広島の結婚相談所ですか？来店はできますか？",
    a: "運営会社の株式会社Presiaの所在地は広島市中区本通です。ただし、公式サイトでは来店不要のオンライン型の結婚相談所と説明しており、無料カウンセリングと入会後の定期面談はZoom、日々の相談はLINEで行います。2026年6月時点の会員の活動エリア（公式の会員データ）では、関東が281名と全体の半数を超え、広島県は18名でした。",
  },
  {
    q: "途中で退会した場合、返金はありますか？",
    a: "公式サイトの特定商取引法に基づく表記では、入会契約日から8日以内であれば無条件で契約を解除できる（クーリング・オフ）とし、それ以降も中途解約は可能だが初期費用の返金はできないとしています。一方、結婚相手紹介サービスの契約は、期間が2か月を超え金額が5万円を超えるなどの条件を満たすと特定商取引法の対象となり、中途解約時に事業者が請求できる額に上限があります。具体的な精算方法は、契約書でご確認ください。",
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
  headline: "プレシア（結婚相談所Presia）の料金｜2コースの入会金・月会費・成婚料と1年総額",
  description: "結婚相談所プレシア（Presia）の入会金・登録料・月会費・成婚料を公式サイトで確認し、2コースの違い、1年総額、入会条件、解約時の返金、会員の活動地域を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  mainEntityOfPage: "https://mu-su-bi-ba.com/review/presia/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の比較", item: "https://mu-su-bi-ba.com/compare/" },
    { "@type": "ListItem", position: 3, name: "プレシアの料金", item: "https://mu-su-bi-ba.com/review/presia/" },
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

export default function PresiaFee() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の比較", href: "/compare/" }, { name: "プレシアの料金" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          プレシア（結婚相談所Presia）の料金｜通常コースとSmart成婚プログラムの入会金・月会費・成婚料と1年総額
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金は同日に<a href={URL_PLAN} {...ext}>公式の料金プラン</a>と<a href={URL_SMART} {...ext}>Smart成婚プログラムのページ</a>で確認。金額はすべて税込）／当ページは提携広告（PR）を含みます</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />プレシアの料金は2コースで、Smart成婚プログラムは各項目が通常コースの半額です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>通常コース（Presia成婚プログラム）</strong>：<strong>入会金198,000円・登録料49,500円・月会費19,800円・成婚料363,000円</strong>です。専任カウンセラーとの月1回の面談、LINE相談（回数無制限）などが含まれます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>Smart成婚プログラム</strong>：入会金99,000円・登録料24,750円・月会費9,900円・成婚料181,500円です。お見合いの申し込みは月50名までで、面談やLINE相談などの個別サポートは含まれません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>1年で成婚した場合の総額</strong>（当サイト計算）は、通常コース{yen(total(plans.standard, 12))}、Smart成婚プログラム{yen(total(plans.smart, 12))}です。当サイトが料金を確認している{others.length}社の中央値は{yen(medianTotal)}で、通常コースはいずれの社よりも高い金額です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>運営は株式会社Presia（広島市中区）・IBJ加盟</strong>です。面談はZoomとLINEで行うオンライン型で、2026年6月時点の会員の{pct(areas[0][1], areaTotal)}が関東で活動しています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={H2}>プレシアの料金（2コース）</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[140px]`}>項目</th><th className={th}>通常コース（Presia成婚プログラム）</th><th className={th}>Smart成婚プログラム</th></tr>
              </thead>
              <tbody>
                {[
                  ["入会金", yen(plans.standard.admission), yen(plans.smart.admission)],
                  ["登録料", yen(plans.standard.register), yen(plans.smart.register)],
                  ["初期費用の合計", yen(initial(plans.standard)), yen(initial(plans.smart))],
                  ["月会費", yen(plans.standard.monthly), yen(plans.smart.monthly)],
                  ["成婚料", yen(plans.standard.success), yen(plans.smart.success)],
                  ["お見合い料", "料金表に項目なし", "かからない（公式Q&A）"],
                  ["お見合いの申し込み", plans.standard.apply, plans.smart.apply],
                  ["成婚特典", "最大10万円", "最大10万円"],
                  ["無料相談", "あり（Zoom・約90分）", "なし（公式LINEで入会説明動画を配布）"],
                ].map(([k, a, b]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{k}</td><td className={td}>{a}</td><td className={td}>{b}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            公式サイトは、入会金を「入会し活動する権利を有するための費用」、登録料を「Presiaに登録する手数料」、月会費を「会員の在籍管理及び、在籍中にサービスを受けるための費用」、成婚料を「ご成婚退会時に発生する成功報酬費用」と説明しています。通常コースのよくある質問では、お見合いの調整やカウンセリングなど活動に必要な主なサポートは基本プランに含まれ、追加料金はかからないとしています。プロフィール写真など外部サービスに関係するものは、実費がかかる場合があります。
          </p>
          <p className={NOTE}>※税込。出典：<a href={URL_PLAN} {...ext}>公式「料金プラン」</a>、<a href={URL_SMART} {...ext}>公式「Smart成婚プログラム」</a>、<a href={URL_FAQ} {...ext}>公式「よくある質問」</a>、<a href={URL_TOP} {...ext}>公式トップ（ご成婚までの流れ）</a>（{CHECKED}確認）。Smart成婚プログラムの成婚料は公式の表に「（181,500円）」と記載されており、税抜165,000円の税込額です。</p>

          <h3 className={H3}>割引制度と成婚特典</h3>
          <p className={P}>
            公式サイトには「のりかえ割」（過去1年以内に他社の結婚相談所で活動していた方が対象）と「季節のキャンペーン割」（すべての方が対象）があり、いずれも登録料から割り引き、他のキャンペーンとは併用できないと記載されています。割引額は無料カウンセリングで提示するとしており、公開されていません。成婚特典は、成婚後に成婚インタビューに協力した方へ最大10万円相当のギフト券を贈るものです。公式サイトは、特典を利用すると通常コースの成婚料は実質23万円（税抜）になると説明しています。
          </p>
          <p className={NOTE}>出典：<a href={URL_PLAN} {...ext}>公式「料金プラン」</a>、<a href={URL_FAQ} {...ext}>公式「よくある質問」</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>成婚までの総額（6か月・7か月・1年）</h2>
          <p className={P}>
            公式サイトは、成婚退会者の入会から成婚までの平均期間を約7か月（2025年10月〜2026年9月に成婚退会した166名）としています。当サイトでは、6か月・7か月・12か月で成婚した場合の総額を計算しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[150px]`}>コース</th><th className={th}>6か月で成婚</th><th className={th}>7か月で成婚</th><th className={th}>12か月で成婚</th><th className={th}>12か月の成婚前の支払い</th></tr>
              </thead>
              <tbody>
                {planList.map((p) => (
                  <tr key={p.name} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{p.short}</td><td className={td}>{yen(total(p, 6))}</td><td className={td}>{yen(total(p, 7))}</td><td className={`${td} font-medium`}>{yen(total(p, 12))}</td><td className={td}>{yen(initial(p) + p.monthly * 12)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            6か月の金額は、公式サイトのよくある質問に記載された総額（通常コース66.3万円、Smart成婚プログラム331,500円。いずれも税抜）を税込に換算した額と一致します。成婚に至らずに1年で退会した場合は、成婚料を除いた「成婚前の支払い」の列の金額がかかります。
          </p>
          <p className={NOTE}>※総額＝入会金＋登録料＋月会費×活動月数＋成婚料（当サイト計算・税込）。割引・成婚特典・写真撮影費は含みません。活動期間は個人により異なります。出典：<a href={URL_VOICE} {...ext}>公式「成婚実績」</a>、<a href={URL_FAQ} {...ext}>公式「よくある質問」</a>、<a href={URL_SMART} {...ext}>公式「Smart成婚プログラム」</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>通常コースとSmart成婚プログラムのサポートの違い</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[220px]`}>サポート</th><th className={th}>通常コース</th><th className={th}>Smart成婚プログラム</th></tr></thead>
              <tbody>
                {supports.map(([k, a, b]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{k}</td><td className={td}>{a ? "含まれる" : "—"}</td><td className={td}>{b ? "含まれる" : "—"}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            公式サイトは、通常コースを専任カウンセラーが細かく助言する「フルサポート型」、Smart成婚プログラムを会員専用システムを使って自分で主体的に活動する「効率重視型」と説明しています。Smart成婚プログラムでも、お相手探し、お見合いのセッティング、交際管理は提供され、利用する検索システムとお相手のデータベースは通常コースと同じです。
          </p>
          <p className={P}>
            通常コースのカウンセラーは全員女性で、公式サイトのカウンセラー紹介には担当カウンセラー{COUNSELORS}名が掲載されています。よくある質問では、1人のカウンセラーが担当する会員数を約25名に抑えているとしています。参考として、公式トップの在籍会員数{MEMBERS_NOW}名を掲載カウンセラー数で割ると約{(MEMBERS_NOW / COUNSELORS).toFixed(1)}名です（当サイト計算。在籍会員数にSmart成婚プログラムの会員が含まれるかは記載がありません）。代表の来島美幸氏が会員を直接担当することはないと記載されています。
          </p>
          <p className={NOTE}>出典：<a href={URL_SMART} {...ext}>公式「Smart成婚プログラム」</a>の比較表とQ&A、<a href={URL_PLAN} {...ext}>公式「料金プラン」</a>、<a href={URL_COUNSELOR} {...ext}>公式「カウンセラー紹介」</a>、<a href={URL_FAQ} {...ext}>公式「よくある質問」</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>他の結婚相談所との1年総額の比較</h2>
          <p className={P}>
            「入会時の費用＋月会費×12か月＋成婚料」で比較しました。当サイトが料金を確認している{others.length}社の1年総額は{yen(others[0].total)}〜{yen(others[others.length - 1].total)}、中央値は{yen(medianTotal)}です。プレシアの通常コース（{yen(total(plans.standard, 12))}）は{others.length}社のいずれよりも高く、Smart成婚プログラム（{yen(total(plans.smart, 12))}）は{others.length}社のうち{lowerThan(total(plans.smart, 12))}社より高く、中央値を{yen(total(plans.smart, 12) - medianTotal)}上回ります。下の表は、そのうち{peerSlugs.length}社とプレシアの2コースを金額の低い順に並べたものです。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[170px]`}>相談所</th><th className={th}>月会費</th><th className={th}>1年で成婚した場合の総額</th><th className={th}>料金の確認日</th></tr></thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.name} className={`border-t border-[#E5DCCF]${r.href ? "" : " bg-[#FAF7F2]"}`}>
                    <td className={`${td} font-medium`}>{r.href ? <Link href={r.href} className={lnk}>{r.name}</Link> : r.name}</td><td className={td}>{r.monthly}</td><td className={td}>{yen(r.total)}</td><td className={td}>{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>※当サイトの計算値です。他社は公表されている料金の下限で計算しており、プランにより総額が上がる場合があります。お見合い料・オプション・割引・成婚特典は含みません。サポートの範囲は各社で異なるため、金額だけでなく内容もあわせてご確認ください。各社の内訳は<Link href="/knowledge/cost/" className="underline">結婚相談所の料金比較</Link>に掲載しています。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>入会条件と必要書類</h2>
          <p className={P}>
            <a href={URL_FAQ} {...ext}>公式の「よくある質問」</a>に記載された入会資格は、男女とも20歳以上、法律上の独身で同棲を含む事実上の婚姻関係がないこと、被保佐人・被後見人でないこと、暴力団等の反社会的勢力の関係者でないこと、男性は安定した収入があることです。このほかに簡単な審査を行うとしています。入会審査に通過した方に契約書が送られ、署名をもって正式な契約となります。
          </p>
          <p className={P}>
            <a href={URL_SMART} {...ext}>Smart成婚プログラムのQ&A</a>では、通常コースの審査に通らなかった方や、年収300万円未満の方、日常生活に支障のない持病のある方も入会できる可能性があると説明しています。年齢制限は設けていない一方、独身証明書による独身の確認と結婚の意思の確認は全員に行うとしています。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[170px]`}>必要書類</th><th className={th}>条件</th></tr></thead>
              <tbody>
                {[
                  ["独身証明書", "3か月以内の原本（取得のサポートは有償）"],
                  ["住民票", "3か月以内の原本（本籍地の記載は不要）"],
                  ["写真付き身分証明書", "運転免許証・マイナンバーカード等（コピー可）"],
                  ["最終学歴証明書", "短大卒以上の方（コピー可）"],
                  ["収入証明書", "給与明細・源泉徴収票・確定申告書（コピー可）"],
                  ["資格の証明書類", "医師・弁護士などの国家資格またはそれに準ずる資格をお持ちの方（コピー可）"],
                  ["写真", "3か月以内に撮影したもの2枚以上"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{k}</td><td className={td}>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={URL_FAQ} {...ext}>公式「よくある質問」</a>（{CHECKED}確認）。写真撮影は、同社が運営する<a href={URL_PHOTO} {...ext}>Presiaフォト</a>（12,000円・14,500円・18,500円の3プラン、税込。撮影は東京都・神奈川県・愛知県・大阪府・兵庫県・福岡県などの主要都市）を案内していますが、利用は任意です。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>解約と返金</h2>
          <p className={P}>
            <a href={URL_POLICY} {...ext}>公式の特定商取引法に基づく表記</a>には、入会契約日から8日以内であれば無条件で契約を解除できる（クーリング・オフ）と記載されています。クーリング・オフの期間を過ぎた後も中途解約は可能ですが、初期費用の返金はできないとしています。同じ表記には「契約締結後およびサービス提供開始後のキャンセル・返金には対応しておりません（契約書に定める場合を除く）」との記載もあります。よくある質問では、退会は事務担当者に連絡すると2営業日以内に手続きが案内されるとしています。
          </p>
          <p className={P}>
            期間が2か月を超え、金額が5万円を超える結婚相手紹介サービスの契約は、特定商取引法の「特定継続的役務提供」にあたります。<a href={URL_CAA} {...ext}>消費者庁の特定商取引法ガイド</a>によると、クーリング・オフ期間の経過後も中途解約ができ、事業者が請求できる額には上限があります。サービス開始前は3万円、開始後は提供済みのサービスの対価に「2万円か契約残額の20%のいずれか低い額」を加えた額です。入会金・登録料のどこまでが提供済みの対価として扱われるかは、契約書でご確認ください。他社の記載は<Link href="/knowledge/kaiyaku/" className={lnk}>結婚相談所の解約・返金</Link>で比較しています。
          </p>
          <p className={NOTE}>支払方法は、特定商取引法に基づく表記では銀行振込・クレジット決済、よくある質問ではクレジットカード決済・銀行振込・初期費用の分割払いなどと記載されています（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>店舗と会員の活動地域（公式の会員データの集計）</h2>
          <p className={P}>
            プレシアは来店不要のオンライン型の結婚相談所で、無料カウンセリングと入会後の定期面談はZoom、日々の相談はLINEで行います。お見合いはホテルのラウンジまたはオンラインで行います。運営会社の所在地は広島市中区本通ですが、公式サイトでは対面で相談できる店舗の案内は確認できませんでした。
          </p>
          <p className={P}>
            公式サイトの会員データ（2026年6月時点）に掲載された都道府県別の会員数を当サイトで地域別に集計しました。合計{areaTotal}名のうち関東が{pct(281, areaTotal)}を占め、東京都・神奈川県・埼玉県・千葉県の1都3県だけで{pct(258, areaTotal)}（258名）です。運営会社のある広島県は18名（{pct(18, areaTotal)}）でした。会員の所在地は39都道府県に及びます。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[120px]`}>地域</th><th className={th}>会員数</th><th className={th}>割合（当サイト計算）</th></tr></thead>
              <tbody>
                {areas.map(([k, n]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{k}</td><td className={td}>{n}名</td><td className={td}>{pct(n, areaTotal)}</td></tr>
                ))}
                <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]"><td className={`${td} font-medium`}>合計</td><td className={td}>{areaTotal}名</td><td className={td}>100%</td></tr>
              </tbody>
            </table>
          </div>
          <p className={P}>
            同じ時点の男女別の会員数は男性{MEN_202606}名・女性{WOMEN_202606}名（合計{MEN_202606 + WOMEN_202606}名）で、男性が{pct(MEN_202606, MEN_202606 + WOMEN_202606)}です。年代は、男性は50代以上（22.4%）、女性は30代後半（28.8%）が最も多くなっています。地域別の合計（{areaTotal}名）と男女別の合計（{MEN_202606 + WOMEN_202606}名）には3名の差がありますが、理由は記載されていません。お見合いの相手はIBJに登録している会員全体から探すため、プレシアの会員の構成がそのまま出会える相手の構成になるわけではありません。
          </p>
          <p className={NOTE}>出典：<a href={URL_DATA} {...ext}>公式「会員データ」</a>（2026年6月時点の値。公式サイトでは「現在の会員数・構成とは異なります」と注記）、<a href={URL_TOP} {...ext}>公式トップ</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>プレシアの運営会社と基本情報</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["運営会社", "株式会社Presia（代表取締役 橋本美幸氏〈旧姓：来島美幸〉）"],
                  ["所在地", "〒730-0035 広島県広島市中区本通7-29 アイビービル7F"],
                  ["創業・資本金", "2013年10月創業・資本金300万円"],
                  ["加盟連盟", "IBJ（運営会社ページの「所属連盟」の記載）"],
                  ["面談の方法", "オンライン（Zoom・LINE）。来店不要"],
                  ["カウンセラー", `担当カウンセラー${COUNSELORS}名を掲載（全員女性）`],
                  ["在籍会員数", `${MEMBERS_NOW}名（公式トップの記載・集計日の記載なし）`],
                  ["成婚率", "50.5%（成婚退会者156名÷総退会者309名・2026年1月1日〜11月26日）"],
                  ["成婚者数", "年間166名（2025年10月〜2026年9月）・累計641名（2013年10月〜2026年11月26日）"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-t border-[#E5DCCF]"><th className={`${th} text-left bg-[#FAF7F2] w-[28%] min-w-[110px] align-top`}>{k}</th><td className={td}>{v}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            公式サイトの成婚率・成婚者数・在籍会員数は、Smart成婚プログラムの実績を含まないと注記されています。成婚率は退会者に占める成婚退会者の割合で、活動中の会員は母数に含まれません。同社は2026年11月26日付のお知らせで、IBJサミット2026の年間総合実績部門で上位6社に選ばれたと発表しています。なお、<a href={URL_IBJ_HIROSHIMA} {...ext}>IBJの公開の相談所検索（広島県）</a>に掲載された61件の中には、プレシアの名称を確認できませんでした（{CHECKED}確認）。加盟連盟の記載は運営会社のページによるものです。
          </p>
          <p className={NOTE}>出典：<a href={URL_COMPANY} {...ext}>公式「運営会社」</a>、<a href={URL_POLICY} {...ext}>特定商取引法に基づく表記</a>、<a href={URL_VOICE} {...ext}>公式「成婚実績」</a>、<a href={URL_TOP} {...ext}>公式トップ</a>、<a href={URL_COUNSELOR} {...ext}>公式「カウンセラー紹介」</a>（{CHECKED}確認）。成婚率は相談所により計算方法が異なります。見方は<Link href="/knowledge/seikon-ritsu/" className="underline">成婚率の見方</Link>をご覧ください。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>確認できなかった情報</h2>
          <p className={P}>以下の項目は、{CHECKED}時点で公式サイトに記載がなく、当ページには掲載しておりません。無料カウンセリングまたは契約書でご確認ください。</p>
          <ul className="space-y-1 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・のりかえ割・季節のキャンペーン割の割引額</li>
            <li>・成婚料が発生する条件（成婚の定義）の詳細</li>
            <li>・休会制度の有無と費用</li>
            <li>・中途解約時の月会費の精算方法</li>
            <li>・独身証明書の取得サポートの料金、初期費用の分割払いの条件</li>
            <li>・Smart成婚プログラムの会員数と成婚実績、コース変更の可否と差額</li>
            <li>・2026年6月以降の会員の地域分布</li>
          </ul>
        </section>

        <A8Banner ad="hajimete" />

        <section className="mb-12">
          <h2 className={H2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金比較</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/area/hiroshima/" className={pill}>広島の結婚相談所</Link>
            <Link href="/knowledge/norikae/" className={pill}>結婚相談所の乗り換え</Link>
            <Link href="/knowledge/kaiyaku/" className={pill}>解約・返金のルール</Link>
            <Link href="/knowledge/seikon-ritsu/" className={pill}>成婚率の見方</Link>
            <Link href="/review/ibj-members/" className={pill}>IBJメンバーズ</Link>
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

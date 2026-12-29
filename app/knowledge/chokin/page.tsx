import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, oneYearTotal } from "@/data/fees";

// 事実はすべて一次情報から転記（2026-12-22 確認）。
// ■ 同年代の貯蓄
// ・金融経済教育推進機構（J-FLEC）「家計の金融行動に関する世論調査 2025年」単身世帯調査 https://www.j-flec.go.jp/data/kakekin_2025/
//   （2026年版のページは 2026-12-22 時点で404。2025年が最新）。各種分類別データ（令和7年）per12501.xlsx
//   表2（金融資産の有無・非保有世帯の預貯金残高）、表3（保有世帯の保有額）、表4（非保有世帯を含む保有額）、表4の年間収入別。
//   調査要綱・金融資産の定義・標本構成は yoront25r.pdf 1〜3頁。2026-01-21・2026-10-30 の訂正は二人以上世帯・総世帯・2022年計数が対象で、2025年単身世帯の値は対象外。
//   「100万円未満（非保有を含む）」＝表4の「金融資産非保有」＋「100万円未満」（当サイト算出）
// ・総務省統計局「令和6年全国家計構造調査 所得に関する結果、家計資産・負債に関する結果…結果の概要」（2026-08-28公表）図Ⅲ－７（男女、年齢階級別金融資産残高・単身世帯）27頁
//   https://www.stat.go.jp/data/zenkokukakei/2024/pdf/gaiyou0828.pdf （千円単位の値を万円に換算）
// ■ 独身の理由・結婚の障害・相手の条件・親との同居
// ・国立社会保障・人口問題研究所「第17回出生動向基本調査」結果の概要 PDF（親と同居する割合 118頁、相手の経済力の重視）、グラフデータ CSV 図表1-9・1-10
// ■ プロフィールと貯金額
// ・IBJ公式ブログ「結婚に必要な貯金額と、結婚相談所における貯金額の影響」https://www.ibjapan.com/marriage/p_5801/
// ・ブライダルサロン・テラス（IBJ加盟）ブログ 2021-12-10、ロックビレッジ婚活サロン（IBJ加盟）ブログ 2023-05-24
// ・リングベル「よくある質問」（プロフィールの項目に「本人資産」）、IBJメンバーズ「よくあるご質問」（資産3000万円以上の例外）
// ■ 聞く時期：NNR 手引き（女性用・男性用）、P!っと縁結びコラム803、IBJ「プロポーズのPOINT」
// ■ 必要書類：IBJ・IBJメンバーズ・リングベル・P!っと縁結び・オーネット・ムスベル・ツヴァイ・東京フォリパートナー・ベルロードの公式ページ
//   （エン婚活エージェントは 2026-12-22 に全ページがメンテナンス表示で確認できず、表に入れていない）
// ■ 費用：data/fees.ts（各社の公式料金の実査値）。初期費用・月会費・成婚料の3項目を公表している社だけを oneYearTotal() で集計。
//   2026-12-22 時点：22社、入会時 6,600〜308,000円・中央値93,500円、月会費12か月 90,600〜224,400円・中央値145,200円、
//   成婚料 0〜330,000円・中央値220,000円、1年総額 125,400〜807,400円・中央値399,200円（本ページでは動的に算出）
//   スマリッジは 2026-11-19 からサービスを一時停止しているが、当サイトの22社の集計に合わせて含め、本文に明記。

const JFLEC_URL = "https://www.j-flec.go.jp/data/kakekin_2025/";
const JFLEC_XLSX = "https://j-flec.go.jp/wpimages/uploads/per12501.xlsx";
const JFLEC_PDF = "https://j-flec.go.jp/wpimages/uploads/yoront25r.pdf";
const KAKEI_PDF = "https://www.stat.go.jp/data/zenkokukakei/2024/pdf/gaiyou0828.pdf";
const JNFS_PDF = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const JNFS_19 = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure1-9.csv";
const JNFS_110 = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure1-10.csv";
const IBJ_SAVING = "https://www.ibjapan.com/marriage/p_5801/";
const IBJ_FLOW = "https://www.ibjapan.com/ibj/flow/";
const IBJ_PROPOSE = "https://www.ibjapan.com/success/propose/";
const TERRACE = "https://www.ibjapan.com/area/tokyo/93181/blog/67755/";
const ROCK = "https://www.ibjapan.com/area/tokyo/81877/blog/97426/";
const MEMBERS_FAQ = "https://www.loungemembers.com/faq";
const RINGBELL_FAQ = "https://ringbell-marriage.com/faq";
const PIP_FAQ = "https://pi-enmusubi.pipjapan.co.jp/faq";
const PIP_COLUMN = "https://pi-enmusubi.pipjapan.co.jp/column/803";
const ONET_QA = "https://onet.co.jp/service/qa/";
const MUSBELL_FAQ = "https://www.musbell.co.jp/faq/";
const ZWEI_QA = "https://www.zwei.com/qa/";
const FOLLI_FAQ = "https://folli.jp/faq/";
const BELL_DOCS = "https://online.bell-road.com/%e5%85%a5%e4%bc%9a%e6%99%82%e3%81%ab%e5%bf%85%e8%a6%81%e3%81%aa%e6%9b%b8%e9%a1%9e/";
const NNR_F = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";
const NNR_M = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";

const CHECKED = "2026年12月22日";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const lnk = "text-[#A08447] underline";

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const median = (a: number[]) => {
  const s = [...a].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

// 初期費用・月会費・成婚料をすべて公表している社（金額は各社の下限）
const priced = FEES.filter((f) => oneYearTotal(f.slug) !== null).map((f) => ({
  slug: f.slug,
  initial: f.initial as number,
  monthly: f.monthly as number,
  year: (f.monthly as number) * 12,
  success: f.success as number,
  total: oneYearTotal(f.slug) as number,
}));
const stat = (a: number[]) => ({ min: Math.min(...a), med: median(a), max: Math.max(...a) });
const count = priced.length;
const sInitial = stat(priced.map((p) => p.initial));
const sMonthly = stat(priced.map((p) => p.monthly));
const sYear = stat(priced.map((p) => p.year));
const sSuccess = stat(priced.map((p) => p.success));
const sTotal = stat(priced.map((p) => p.total));
// サービスを一時停止しているスマリッジを除いた値（注記用）
const active = priced.filter((p) => p.slug !== "smartread");
const aInitial = stat(active.map((p) => p.initial));
const aTotal = stat(active.map((p) => p.total));
const within100k = priced.filter((p) => p.initial <= 100000).length;

const stages = [
  { when: "入会時", what: "入会金・登録料・初期活動費など", s: sInitial },
  { when: "活動中（1か月あたり）", what: "月会費", s: sMonthly },
  { when: "活動中（12か月分）", what: "月会費×12か月", s: sYear },
  { when: "成婚退会時", what: "成婚料（0円の相談所を含む）", s: sSuccess },
  { when: "1年間の総額", what: "入会時＋月会費×12か月＋成婚料", s: sTotal },
];

// J-FLEC 2025年 単身世帯。mean・med＝非保有を含む全体、hMed＝保有世帯の中央値（万円）、none＝非保有、lt100＝100万円未満（非保有を除く）
const savings = [
  { age: "20歳代", n: 548, mean: 255, med: 37, hMed: 146, none: 33.2, lt100: 24.6 },
  { age: "30歳代", n: 325, mean: 501, med: 100, hMed: 255, none: 32.3, lt100: 14.2 },
  { age: "40歳代", n: 324, mean: 859, med: 100, hMed: 400, none: 32.1, lt100: 15.1 },
  { age: "50歳代", n: 366, mean: 999, med: 120, hMed: 600, none: 35.2, lt100: 10.1 },
  { age: "60歳代", n: 418, mean: 1364, med: 300, hMed: 913, none: 30.4, lt100: 9.1 },
];

// J-FLEC 2025年 単身世帯・年間手取り収入別（非保有を含む）
const byIncome = [
  { inc: "300万円未満", n: 1270, mean: 677, med: 85, none: "33.7" },
  { inc: "300〜500万円未満", n: 652, mean: 1047, med: 270, none: "21.8" },
  { inc: "500〜750万円未満", n: 271, mean: 1398, med: 500, none: "14.0" },
];

// 令和6年全国家計構造調査 図Ⅲ－７（単身世帯の金融資産残高の平均・万円）
const bySex = [
  { age: "30歳未満", m: "312.6", f: "244.6" },
  { age: "30歳代", m: "691.0", f: "572.7" },
  { age: "40歳代", m: "1,137.2", f: "939.7" },
  { age: "50歳代", m: "1,378.8", f: "1,811.5" },
  { age: "60歳代", m: "2,321.3", f: "2,114.0" },
];

// 公式ページに掲載されている入会時の書類（収入の証明と、預貯金・資産の証明の記載の有無）
const docs = [
  { name: "IBJ（日本結婚相談所連盟）", url: IBJ_FLOW, income: "収入証明書" },
  { name: "IBJメンバーズ", url: MEMBERS_FAQ, income: "収入証明書（昨年度の年収が確認できるもの）" },
  { name: "リングベル", url: RINGBELL_FAQ, income: "収入証明書（男性は必須、女性は任意）" },
  { name: "ベルロード縁結びサポート", url: BELL_DOCS, income: "収入証明書（男性のみ必須）" },
  { name: "P!っと縁結び", url: PIP_FAQ, income: "収入証明書（源泉徴収票・確定申告書のコピー）" },
  { name: "オーネット", url: ONET_QA, income: "収入証明書（確定申告書や源泉徴収票等）" },
  { name: "ツヴァイ", url: ZWEI_QA, income: "収入証明書（所得証明や源泉徴収票）" },
  { name: "ムスベル", url: MUSBELL_FAQ, income: "収入証明書（所得証明や源泉徴収票）" },
  { name: "東京フォリパートナー", url: FOLLI_FAQ, income: "収入証明書（源泉徴収票・確定申告書・所得証明書等）" },
];

const title = `結婚相談所に貯金はいくら必要？入会時の費用は${count}社の中央値で${yen(sInitial.med)}・貯金額の扱いも解説`;
const description = `結婚相談所${count}社の入会時の費用は中央値${yen(sInitial.med)}、1年総額は${yen(sTotal.med)}です。IBJのプロフィールに貯金額を記載する項目はなく、載るのは資産の種類です。単身世帯の年代別の貯蓄額や、お相手に貯金を聞く時期もまとめています。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/knowledge/chokin/" },
};

const faqs = [
  {
    q: "結婚相談所に入会するには、貯金がいくら必要ですか？",
    a: `当サイトが公式料金を確認している${count}社では、入会時の費用は${yen(sInitial.min)}〜${yen(sInitial.max)}、中央値は${yen(sInitial.med)}でした。月会費を12か月支払い、成婚料まで含めた1年間の総額は中央値${yen(sTotal.med)}です（税込、各社の下限の金額で集計）。入会時の書類を確認した9つの公式ページに、一定額の貯金を必須とする記載は見当たりませんでした（IBJメンバーズは、年収の基準に満たない場合でも資産3,000万円以上の方を対象としています）。`,
  },
  {
    q: "貯金額は結婚相談所のプロフィールに載りますか？",
    a: "IBJは公式ブログで、具体的な貯金額を記載する項目はなく、公開しているのは預貯金・不動産・積立NISA・投資信託などの資産項目の種類のみと説明しています。記載は必須ではなく、個人の自由とされています。金額を記載する項目は年収です。ほかの連盟や相談所の扱いは異なる場合があるため、入会前の無料相談でご確認ください。",
  },
  {
    q: "入会時に通帳や残高証明書の提出を求められますか？",
    a: `${CHECKED}にIBJ・IBJメンバーズ・リングベル・ベルロード縁結びサポート・P!っと縁結び・オーネット・ツヴァイ・ムスベル・東京フォリパートナーの公式ページを確認したところ、入会時の書類として通帳や残高証明書を挙げている所はありませんでした。収入証明書はいずれのページにも記載されています。個別に確認を求められる可能性までは否定できないため、入会前に担当者へご確認ください。`,
  },
  {
    q: "貯金がないと結婚相談所では不利ですか？",
    a: "IBJは、プロフィールに載るのは資産の種類のみのため、お見合いの申し込みには貯金や資産の額は影響しないとしています。一方で、資産の項目が空欄だと不安に思われる場合があること、交際が進んで資産額を伝える段階では成婚のしやすさに影響する要素の一つになることも説明しています。貯金が少ない場合は、毎月の積立額や返済中の借入れを含め、今後の計画を説明できるように準備しておくことをおすすめします。",
  },
  {
    q: "30代の独身の人は、どのくらい貯金がありますか？",
    a: "金融経済教育推進機構の2025年調査では、30歳代の単身世帯の金融資産保有額は平均501万円、中央値100万円でした（金融資産を保有していない世帯を含む）。金融資産を保有していない世帯は32.3%です。この調査の金融資産は、運用のため、または将来に備えて蓄えている部分を指し、日常的な出し入れに備えた預貯金は含みません。",
  },
  {
    q: "お見合いで相手に貯金額を聞いてもよいですか？",
    a: "お見合いの席では控えることをおすすめします。日本仲人連盟（NNR）の手引きは、貯蓄額や財産について尋ねることを控えるべき言動に挙げています。P!っと縁結びは、金銭感覚や経済状況は、仮交際を重ねた後や真剣交際期間など、関係を深めてから話すべき話題としています。",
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
  headline: "結婚相談所に必要な貯金額｜入会時の費用・プロフィールでの扱い・同年代の貯蓄額",
  description,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/chokin/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚相談所と貯金", item: "https://mu-su-bi-ba.com/knowledge/chokin/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const note = "text-xs text-[#2C2C2C]/55 leading-relaxed";
const body = "space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const man = (n: number) => `${n.toLocaleString("ja-JP")}万円`;
const share = (med: number) => `${Math.round((sTotal.med / (med * 10000)) * 100)}%`;

export default function KnowledgeChokin() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚相談所と貯金" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所に貯金はいくら必要？入会時の費用とプロフィールでの貯金額の扱い
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（統計と各社の公式ページは同日に確認。費用は当サイトの料金データで集計し、各社の確認日は料金比較のページに記載しています）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />入会時に必要な費用は中央値{yen(sInitial.med)}です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>必要な金額</strong>：{count}社の入会時の費用は{yen(sInitial.min)}〜{yen(sInitial.max)}、中央値{yen(sInitial.med)}です。月会費12か月分と成婚料を含む1年間の総額は、中央値{yen(sTotal.med)}でした（当サイト集計）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>プロフィールでの扱い</strong>：IBJには具体的な貯金額を記載する項目がなく、公開されるのは預貯金・投資信託などの<strong>資産の種類</strong>です。記載は任意とされています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>入会時の書類</strong>：9つの公式ページでは、収入証明書の記載はありましたが、通帳や残高証明書の記載はありませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>同年代の貯蓄額</strong>：単身世帯の金融資産保有額の中央値は、20歳代37万円、30歳代100万円、40歳代100万円です（2025年、金融資産を保有していない世帯を含む）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所の費用を支払う時期別に整理</h2>
          <div className={body}>
            <p>結婚相談所の費用は、入会時・活動中・成婚退会時の3回に分かれて発生します。1年分の総額を入会の時点で支払うとは限らないため、手元の貯金で用意する金額と、毎月の収入から支払う金額を分けて見積もると、必要額を把握しやすくなります。</p>
          </div>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>支払う時期</th><th className={th}>内訳</th><th className={th}>最も低い額</th><th className={th}>中央値</th><th className={th}>最も高い額</th></tr>
              </thead>
              <tbody>
                {stages.map((r) => (
                  <tr key={r.when} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.when}</td>
                    <td className={td}>{r.what}</td>
                    <td className={td}>{yen(r.s.min)}</td>
                    <td className={`${td} bg-[#FAF7F2]`}><strong>{yen(r.s.med)}</strong></td>
                    <td className={td}>{yen(r.s.max)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={body}>
            <p>入会時の費用が10万円以下の相談所は、{count}社のうち{within100k}社です。入会時の費用に加えて、初月の月会費やプロフィール写真の撮影費、独身証明書などの発行手数料がかかる場合があります。成婚料は成婚退会の際に発生するため、入会後の活動期間中に準備することも可能です。</p>
            <p>成婚後には、結婚式や新生活の費用も必要になります。IBJは公式ブログで、「ゼクシィ結婚トレンド調査2024」（首都圏）の結婚費用からご祝儀や親族の援助を差し引き、新生活の準備費用を加えた目安として、<strong>1人あたり約100万円</strong>の貯金を示しています。挙式の有無や住居によって大きく変わる金額です。相談所の費用と、結婚後の費用は、別に見積もることをおすすめします。</p>
          </div>
          <p className={note}>
            出典：当サイトの料金データ（各社公式サイトの税込価格）。初期費用・月会費・成婚料をすべて公表している{count}社を集計しました。複数のプランがある場合は下限の金額を用いており、選ぶプランやお見合い料の有無によって実際の額は高くなることがあります。中央値は項目ごとに算出しているため、合計は1年間の総額の中央値と一致しません。集計には、スマリッジ（入会時の費用と1年総額の最低額）を含みます。同社は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。同社を除く{active.length}社では、入会時の費用の中央値は{yen(aInitial.med)}（最低{yen(aInitial.min)}）、1年総額の中央値は{yen(aTotal.med)}（最低{yen(aTotal.min)}）です。各社の金額は<Link href="/knowledge/cost/" className="underline">結婚相談所の費用</Link>のページに掲載しています。結婚後の費用は<a href={IBJ_SAVING} {...ext}>IBJ公式ブログ「結婚に必要な貯金額と、結婚相談所における貯金額の影響」</a>（{CHECKED}確認）。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>同年代の貯蓄額：単身世帯の平均と中央値</h2>
          <div className={body}>
            <p>金融経済教育推進機構（J-FLEC）の「家計の金融行動に関する世論調査」2025年の単身世帯調査から、年代別の金融資産保有額を抜粋しました。平均は一部の高額保有世帯によって引き上げられるため、中央値もあわせてご覧ください。</p>
          </div>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年代（回答数）</th><th className={th}>平均</th><th className={th}>中央値</th><th className={th}>保有世帯のみの中央値</th><th className={th}>金融資産を保有していない</th><th className={th}>100万円未満（非保有を含む）</th><th className={th}>相談所の1年総額の中央値が占める割合</th></tr>
              </thead>
              <tbody>
                {savings.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium whitespace-nowrap`}>{r.age}（{r.n}）</td>
                    <td className={td}>{man(r.mean)}</td>
                    <td className={`${td} bg-[#FAF7F2]`}><strong>{man(r.med)}</strong></td>
                    <td className={td}>{man(r.hMed)}</td>
                    <td className={td}>{r.none.toFixed(1)}%</td>
                    <td className={td}>{(r.none + r.lt100).toFixed(1)}%</td>
                    <td className={td}>{share(r.med)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={body}>
            <p>30歳代・40歳代の中央値はいずれも100万円で、相談所の1年総額の中央値（{yen(sTotal.med)}）はその{share(100)}にあたります。20歳代の中央値は37万円で、1年総額の中央値はその{share(37)}です。中央値で比べると、20歳代では1年分の費用の全額を貯蓄だけで用意することは難しい世帯が多いと考えられます。入会時の費用を貯蓄から、月会費を毎月の収入から支払う計画が現実的です（割合は当サイト算出）。</p>
            <p>この調査の「金融資産」は、運用のため、または将来に備えて蓄えている部分を指し、日常的な出し入れや引き落としに備えた預貯金は含みません。そのため「保有していない」は「預貯金が0円」という意味ではありません。30歳代で金融資産を保有していない世帯のうち、52.4%は口座に残高があると回答しています。</p>
          </div>
          <p className={note}>
            出典：金融経済教育推進機構<a href={JFLEC_URL} {...ext}>「家計の金融行動に関する世論調査 2025年」</a>単身世帯調査の<a href={JFLEC_XLSX} {...ext}>各種分類別データ（令和7年）</a>表2・表3・表4、<a href={JFLEC_PDF} {...ext}>調査結果</a>1〜3頁（{CHECKED}確認）。調査は2025年6月20日〜7月2日、20歳以上80歳未満の単身世帯2,500世帯を対象としたインターネットモニター調査です。平均・中央値は、表記がない限り金融資産を保有していない世帯を含みます。「100万円未満」は表の2区分を当サイトが合算しました。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>収入別・男女別にみた単身世帯の貯蓄額</h2>
          <div className={body}>
            <p>同じ調査を年間の手取り収入別にみると、300万円未満の中央値は85万円、300〜500万円未満は270万円、500〜750万円未満は500万円でした。年代だけでなく、収入による差も大きいことがわかります。</p>
          </div>
          <div className="overflow-x-auto mb-6">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年間の手取り収入（回答数）</th><th className={th}>平均</th><th className={th}>中央値</th><th className={th}>金融資産を保有していない</th></tr>
              </thead>
              <tbody>
                {byIncome.map((r) => (
                  <tr key={r.inc} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.inc}（{r.n.toLocaleString("ja-JP")}）</td>
                    <td className={td}>{man(r.mean)}</td>
                    <td className={`${td} bg-[#FAF7F2]`}><strong>{man(r.med)}</strong></td>
                    <td className={td}>{r.none}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={body}>
            <p>男女別の金額は、総務省の「令和6年全国家計構造調査」で公表されています。単身世帯の金融資産残高の平均は、30歳代で男性691.0万円・女性572.7万円、50歳代では男性1,378.8万円・女性1,811.5万円でした。</p>
          </div>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[440px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性（平均）</th><th className={th}>女性（平均）</th></tr>
              </thead>
              <tbody>
                {bySex.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.age}</td>
                    <td className={td}>{r.m}万円</td>
                    <td className={td}>{r.f}万円</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={body}>
            <p>2つの調査は、対象と金融資産の範囲が異なります。全国家計構造調査は普通預金や生命保険の払込総額も含むため、J-FLECの金額と直接比べることはできません。また、いずれも一人暮らしの世帯の集計で、死別・離別の方を含みます。第17回出生動向基本調査（2025年）では、18〜34歳の未婚者のうち男性の66.6%、女性の68.3%が親と同居しており、実家で暮らす未婚者の貯蓄額はこれらの表に含まれていません。</p>
          </div>
          <p className={note}>
            出典：J-FLEC<a href={JFLEC_XLSX} {...ext}>各種分類別データ（令和7年）</a>表4の年間収入別（単身世帯、金融資産を保有していない世帯を含む）、総務省統計局<a href={KAKEI_PDF} {...ext}>「令和6年全国家計構造調査 結果の概要」</a>27頁 図Ⅲ－７（2024年10月末日現在の残高、千円単位の値を万円に換算）・48頁、国立社会保障・人口問題研究所<a href={JNFS_PDF} {...ext}>「第17回出生動向基本調査 結果の概要」</a>118頁（いずれも{CHECKED}確認）。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>貯金額はプロフィールに載るのか</h2>
          <div className={body}>
            <p><strong>IBJのプロフィールには、具体的な貯金額を記載する項目がありません。</strong>IBJは公式ブログで、公開しているのは「預貯金・不動産・積立NISA・iDeCo・投資信託・株式の保持・個人年金といった資産項目の種類」のみと説明しています。貯金額の公開は必須ではなく、個人の自由とされています。金額を記載する項目は年収です。</p>
            <p>IBJ加盟店のリングベルも、プロフィールの「学歴・仕事」の項目に「本人資産」を挙げています。IBJ加盟店のブライダルサロン・テラスは、プロフィールの「資産」の欄は掲載が必須ではなく、「預貯金」「株式」「土地」といった表記が多いと紹介しています。同店の2021年の記事には、貯金額などを具体的に公開している会員もいるとの記載があり、IBJ公式ブログの説明とは異なります。金額を書けるかどうかは、担当のカウンセラーにご確認ください。</p>
            <p>貯金額を公開しない場合でも、資産の種類は記載する方法があります。IBJは、資産の項目が空欄だと不安に思われ、お見合いが成立しにくくなる場合も考えられるとして、記載をすすめています。プロフィールの全項目と証明書類の関係は、<Link href="/knowledge/ibj-profile/" className={lnk}>IBJのプロフィール項目</Link>のページで整理しています。</p>
          </div>
          <p className={note}>
            出典：<a href={IBJ_SAVING} {...ext}>IBJ公式ブログ「結婚に必要な貯金額と、結婚相談所における貯金額の影響」</a>、<a href={RINGBELL_FAQ} {...ext}>リングベル「よくある質問」</a>、<a href={TERRACE} {...ext}>ブライダルサロン・テラス「【結婚相談所の婚活】貯金額は公開するべきか」</a>（2021年12月10日投稿）（いずれも{CHECKED}確認）。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>入会時に貯金の証明は必要か：9つの公式ページの書類一覧</h2>
          <div className={body}>
            <p>入会時に必要な書類を公式ページで公開している9か所を確認しました。収入の証明はすべてのページに記載がありましたが、通帳の写しや残高証明書など、預貯金の額を証明する書類の記載はありませんでした。</p>
          </div>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所（公式ページ）</th><th className={th}>収入の証明</th><th className={th}>預貯金の証明</th></tr>
              </thead>
              <tbody>
                {docs.map((r) => (
                  <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                    <td className={`${td} font-medium`}><a href={r.url} {...ext}>{r.name}</a></td>
                    <td className={td}>{r.income}</td>
                    <td className={td}>記載なし</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={body}>
            <p>例外として、<strong>IBJメンバーズには資産額による入会資格</strong>があります。同社は年齢とエリア別に年収の基準を定めていますが、基準に満たない場合でも、資産が3,000万円以上の方は対象になるとしています。資産をどの書類で確認するかは、公式ページに記載がありませんでした。</p>
            <p>9つの公式ページの書類をみる限り、入会時に確認されるのは貯金ではなく、独身であること、収入、学歴などです。年収の条件は<Link href="/knowledge/income-male-300/" className={lnk}>年収300万円の男性の婚活</Link>のページで紹介しています。</p>
          </div>
          <p className={note}>
            出典：表の各公式ページ（IBJは「婚活の流れ」、ベルロード縁結びサポートは「入会時に必要な書類」、そのほかは「よくある質問」。いずれも{CHECKED}確認）。「記載なし」は公式ページに記載がないという意味で、個別に提出を求められないことを保証するものではありません。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>貯金が少ないと不利になるのか</h2>
          <div className={body}>
            <p><strong>お見合いの段階</strong>では、影響は限られると考えられます。IBJは、プロフィールには資産の種類のみを記載するため、お相手からの申し込みに貯金や資産の額は影響せず、どちらかというと年収のほうが影響すると説明しています。</p>
            <p><strong>交際が進んだ段階</strong>では、影響する場合があります。IBJは、交際から成婚までの間に具体的な資産額を打ち明ける時期が訪れるとし、資産額を「成婚のしやすさに影響を及ぼす要素の一つ」としています。IBJ加盟店のロックビレッジ婚活サロンは2023年の記事で、男性会員の貯金額がお相手の想定より少なく、関係が続かなかった例があると紹介しています。</p>
            <p>国の調査でも、経済面への関心は確認できます。第17回出生動向基本調査で、「いずれ結婚するつもり」と回答した18〜34歳の未婚者のうち、結婚相手の条件として経済力を重視・考慮する方は、女性で90.3%、男性で55.6%でした。25〜34歳の未婚者が独身でいる理由に「結婚資金が足りないから」を選んだ割合は、男性22.4%、女性12.4%です。また、18〜34歳の未婚者のうち、1年以内に結婚する場合の障害として「結婚資金」を挙げた方は、男性34.5%、女性31.4%でした。結婚資金への不安は、男女ともに珍しいものではありません。</p>
            <p>貯金が少ない場合は、次の3点を整理しておくと、交際が進んだ際に状況を説明しやすくなります。</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>毎月の収入と支出、積み立てている金額</li>
              <li>借入れの残高と返済が終わる時期（奨学金を含む）</li>
              <li>結婚式・住居・家具家電について、希望する内容と用意できる時期</li>
            </ul>
            <p>奨学金の返済がある方は、<Link href="/knowledge/shougakukin/" className={lnk}>奨学金と結婚</Link>のページもあわせてご覧ください。</p>
          </div>
          <p className={note}>
            出典：<a href={IBJ_SAVING} {...ext}>IBJ公式ブログ</a>、<a href={ROCK} {...ext}>ロックビレッジ婚活サロン「婚活で貯金額を聞いてもいい？」</a>（2023年5月24日投稿）、国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={JNFS_PDF} {...ext}>結果の概要</a>・<a href={JNFS_19} {...ext}>図表1-9</a>・<a href={JNFS_110} {...ext}>図表1-10</a>（いずれも{CHECKED}確認）。図表1-9・1-10の割合は、一生結婚するつもりはないと回答した方などを含む未婚者全体に対する割合です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>お相手に貯金について聞く時期</h2>
          <div className={body}>
            <p><strong>お見合い</strong>：日本仲人連盟（NNR）の手引きは、控えるべき言動として、女性用で「貯蓄額や資産状況」、男性用で「貯蓄額、財産」についての質問を挙げています。お見合いで避けたい話題は<Link href="/knowledge/omiai-shitsumon/" className={lnk}>お見合いの質問</Link>のページにまとめています。</p>
            <p><strong>仮交際から真剣交際</strong>：P!っと縁結びは、金銭感覚や経済状況といった踏み込んだ話題は、仮交際を重ねた後や真剣交際期間など、関係を深めてから話すべきとしています。ロックビレッジ婚活サロンは、真剣交際まで進んだ段階であれば貯金額を聞いてもよいとの見解です。</p>
            <p><strong>プロポーズの前</strong>：IBJは、ふたりの将来について話し合う項目の一つに「家計管理（金銭感覚・お財布事情）」を挙げています。金額だけを尋ねるのではなく、自分の状況も伝えたうえで、結婚後の生活費や貯蓄の分担を話し合う方法が適しています。確認する項目は<Link href="/knowledge/kari-kousai-kakunin/" className={lnk}>仮交際で確認すること</Link>のページでも紹介しています。</p>
          </div>
          <p className={note}>
            出典：NNR「お見合い・交際～ご成婚までの手引き」<a href={NNR_F} {...ext}>女性用</a>・<a href={NNR_M} {...ext}>男性用</a>、<a href={PIP_COLUMN} {...ext}>P!っと縁結びのコラム</a>、<a href={ROCK} {...ext}>ロックビレッジ婚活サロン</a>、<a href={IBJ_PROPOSE} {...ext}>IBJ「プロポーズのPOINT」</a>（いずれも{CHECKED}確認）。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>貯金が少ない場合の相談所の選び方</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-1.5">
              <li><strong>入会時の費用と1年総額の両方を比べる</strong>：入会時の費用が低くても、成婚料やお見合い料によって総額が高くなる場合があります。</li>
              <li><strong>成婚料の有無と支払う時期を確認する</strong>：成婚料がある相談所では、成婚退会の時期と、結婚式や引っ越しの準備の時期が重なる可能性があります。</li>
              <li><strong>支払い方法を確認する</strong>：分割払いの可否や手数料は相談所によって異なります。たとえばツヴァイは、<a href={ZWEI_QA} {...ext}>公式の「よくある質問」</a>で、入会初期費用の支払い方法に銀行振込やクレジットカードの分割払いなどを挙げています（{CHECKED}確認）。分割払いを利用する場合は、手数料を含む総額をご確認ください。</li>
              <li><strong>中途解約の条件を確認する</strong>：途中で活動をやめる場合の返金額は、契約前に書面で確認することをおすすめします。詳しくは<Link href="/knowledge/kaiyaku/" className={lnk}>結婚相談所の解約・返金</Link>のページをご覧ください。</li>
            </ul>
            <p>費用を抑えたい方は<Link href="/compare/cheap/" className={lnk}>安い結婚相談所の比較</Link>、各社の金額を一覧で見たい方は<Link href="/compare/" className={lnk}>24社の料金比較</Link>をご利用ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>本ページで確認できなかった情報</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li>結婚相談所の会員や成婚者の貯金額の分布（IBJの「成婚白書」2024年度版と「数字でIBJチェック！」には、貯蓄・資産の集計の掲載を確認できませんでした）</li>
            <li>貯金額と成婚率の関係を示すデータ</li>
            <li>親と同居する未婚者に限った貯蓄額</li>
            <li>IBJ以外の連盟のプロフィールに、貯蓄額を記載する欄があるかどうか</li>
            <li>エン婚活エージェントの入会書類（{CHECKED}時点で公式サイトがメンテナンス中のため、確認できませんでした）</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の費用</Link>
            <Link href="/compare/cheap/" className={pill}>安い結婚相談所の比較</Link>
            <Link href="/knowledge/ibj-profile/" className={pill}>IBJのプロフィール項目</Link>
            <Link href="/knowledge/omiai-shitsumon/" className={pill}>お見合いの質問</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className={pill}>仮交際で確認すること</Link>
            <Link href="/knowledge/shougakukin/" className={pill}>奨学金と結婚</Link>
            <Link href="/knowledge/income-male-300/" className={pill}>年収300万円の男性の婚活</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className={pill}>退会後の結婚と成婚料</Link>
            <Link href="/knowledge/kaiyaku/" className={pill}>結婚相談所の解約・返金</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>よくある質問</h2>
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

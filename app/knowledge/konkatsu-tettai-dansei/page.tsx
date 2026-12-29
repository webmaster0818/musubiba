import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES } from "@/data/fees";

// 数値・規約はすべて一次資料から転記・計算（2026-12-15 確認）。
// ■ 同じ世代の未婚率の5年間の変化（男性・国籍総数）
// ・2020年：国立社会保障・人口問題研究所「人口統計資料集（2026年版）」表6-24「性，年齢（5歳階級），配偶関係別割合」(1)未婚・男・2020年列（不詳補完値。原資料は総務省『国勢調査報告』）
//   https://www.ipss.go.jp/syoushika/tohkei/Data/Popular2026/T06-24.files/sheet001.htm （cp932）
//   25〜29歳76.4、30〜34歳51.8、35〜39歳38.5、40〜44歳32.2、45〜49歳29.9
// ・2025年：令和7年国勢調査 人口等基本集計【不詳補完値】第4-1表 e-Stat statInfId=000040506664（xlsx）。行＝全国・国籍総数・男の「総数」「未婚」「配偶関係不詳」、列＝各歳。
//   5歳階級に合算し、未婚÷（総数−不詳）で計算（「-」は0）。
//   30〜34歳 1,761,319/(3,273,933−11)、35〜39歳 1,430,329/(3,426,488−7)、40〜44歳 1,302,630/(3,790,372−13)、45〜49歳 1,307,782/(4,268,249−4)、50〜54歳 1,437,013/(4,936,032−3)
// ・低下の割合＝（2020年の未婚率−2025年の未婚率）÷2020年の未婚率。いずれも小数点以下第1位に丸めた値どうしで計算。
// ・2025年の夫の初婚件数：人口動態統計（確定数）婚姻 第1表 e-Stat statInfId=000040503822（fileKind=1・cp932）。列＝夫−初婚、各歳を5歳階級に合算。
//   30〜34歳102,119、35〜39歳42,729、40〜44歳18,090、45〜49歳7,951、50〜54歳4,157（1,123+1,002+826+655+551）
// ・未婚者に対する初婚率：同「人口統計資料集（2026年版）」表6-9（夫・‰）https://www.ipss.go.jp/syoushika/tohkei/Data/Popular2026/T06-09.files/sheet001.htm
//   2020年（不詳補完値） 30〜34歳43.95、35〜39歳27.19、40〜44歳13.29、45〜49歳5.68
// ■ 婚活サービスの結果
// ・リクルートブライダル総研「婚活実態調査2024」報告書 https://souken.zexy.net/data/konkatsu/konkatsu2024_document.pdf
//   p.4〜6（15.3%、32.3%、47.4%、52.6%、84.7%）、p.12（新規利用開始者の17.7%）。同総研の掲載ページ上の最新は2024年調査（2026-12-15時点）
// ・IBJ「成婚白書 2024年度版」https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf
//   p.14（用語・データの注記）、p.16 図2_3（成婚者・退会者の中央値）、p.17 図2_4・2_5（年代別）、p.19 図2_7（年齢層ごとの成婚率）。数値は図の画像から読み取り
// ・IBJ「数字でIBJチェック！」https://www.ibjapan.com/ibj/data/ （2025年の成婚者19,112名。男性の在籍日数276日）
// ■ 休会ルール：各社公式ページ（suspendRows の url）。ツヴァイは curl では403のため、同日にブラウザで表示したHTML（h_zwei_price.html）で確認。
//   通常の月会費は data/fees.ts の monthlyText から表示（確認日は各社の FEE_CHECKED）。
//   スマリッジは2026-11-19からサービス停止中（https://s-marriage.jp/maintenance/）のため対象外。
// ■ 法令：特定商取引法 第41条・第48条・第49条（351AC0000000057）、同施行令 第24条・第30条・第31条・別表第四の七（351CO0000000295）を e-Gov 法令API v2 で確認。
//   消費者庁「特定商取引法ガイド」https://www.no-trouble.caa.go.jp/what/continuousservices/
// ■ 確認できなかったこと
// ・婚活をやめた男性がその後に結婚した割合を追跡した公的統計。
// ・2025年の成婚者データに対応する、成婚せずに退会した人の在籍日数。

const CHECKED = "2026年12月15日";
const IPSS_624_URL = "https://www.ipss.go.jp/syoushika/tohkei/Popular/P_Detail2026.asp?fname=T06-24.htm";
const IPSS_609_URL = "https://www.ipss.go.jp/syoushika/tohkei/Popular/P_Detail2026.asp?fname=T06-09.htm";
const ESTAT_R7_41_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506664";
const ESTAT_2025_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040503822";
const SOUKEN_URL = "https://souken.zexy.net/data/konkatsu/konkatsu2024_document.pdf";
const IBJ_HAKUSHO_URL = "https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const CAA_URL = "https://www.no-trouble.caa.go.jp/what/continuousservices/";
const LAW_URL = "https://laws.e-gov.go.jp/law/351AC0000000057";
const ORDER_URL = "https://laws.e-gov.go.jp/law/351CO0000000295";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const lnk = "text-[#A08447] underline";

// 2020年の年齢階級 → 5年後（2025年）の年齢階級
type CohortRow = { from: string; to: string; r2020: number; total: number; unknown: number; single: number; first: number };
const cohortRows: CohortRow[] = [
  { from: "25〜29歳", to: "30〜34歳", r2020: 76.4, total: 3273933, unknown: 11, single: 1761319, first: 102119 },
  { from: "30〜34歳", to: "35〜39歳", r2020: 51.8, total: 3426488, unknown: 7, single: 1430329, first: 42729 },
  { from: "35〜39歳", to: "40〜44歳", r2020: 38.5, total: 3790372, unknown: 13, single: 1302630, first: 18090 },
  { from: "40〜44歳", to: "45〜49歳", r2020: 32.2, total: 4268249, unknown: 4, single: 1307782, first: 7951 },
  { from: "45〜49歳", to: "50〜54歳", r2020: 29.9, total: 4936032, unknown: 3, single: 1437013, first: 4157 },
];
const r2025 = (r: CohortRow) => Math.round((r.single / (r.total - r.unknown)) * 1000) / 10;
const drop = (r: CohortRow) => (((r.r2020 - r2025(r)) / r.r2020) * 100).toFixed(1);

// IBJ 成婚白書 2024年度版 図2_3（男性・中央値）
const ibjCompare = [
  { item: "年齢", success: "37歳", leave: "41歳" },
  { item: "在籍日数", success: "305日", leave: "465日" },
  { item: "お見合いを申し込んだ数", success: "51件", leave: "30件" },
  { item: "お見合いを申し込まれた数", success: "36件", leave: "6件" },
  { item: "お見合い数", success: "12件", leave: "3件" },
  { item: "交際数（プレ交際に進んだ人数）", success: "5人", leave: "1人" },
];

// 同 図2_7（男性）。成婚率＝成婚者÷（成婚者＋退会者）
const ibjRate = [
  { age: "29歳以下", rate: "42.5%" },
  { age: "30〜34歳", rate: "49.0%" },
  { age: "35〜39歳", rate: "46.2%" },
  { age: "40〜44歳", rate: "39.0%" },
  { age: "45歳以上", rate: "23.6%" },
];

type SuspendRow = {
  slug: string;
  name: string;
  fee: string;
  period: string;
  rule: string;
  doc: string;
  url: string;
};

const suspendRows: SuspendRow[] = [
  { slug: "ibj-members", name: "IBJメンバーズ", fee: "月会費は不要", period: "1ヶ月単位で最長3ヶ月", rule: "申請期限は記載を確認できず", doc: "よくあるご質問", url: "https://www.loungemembers.com/faq" },
  { slug: "code-for-marriage", name: "Code For Marriage", fee: "月会費は不要", period: "1回に限り、連続最長3か月", rule: "開始希望日の10日前までに連絡。月途中の休会でも日割り精算なし", doc: "よくある質問", url: "https://cf-m.jp/faq" },
  { slug: "mars-cafe", name: "マーズカフェ", fee: "月300円（料金ページではIBJのみ）", period: "原則3か月", rule: "申請期限は記載を確認できず", doc: "よくある質問", url: "https://marzcafe.com/qa/" },
  { slug: "pitto", name: "P!っと縁結び", fee: "月1,100円", period: "最大3か月（状況により要相談）", rule: "開始希望日の10日前までに連絡", doc: "よくあるご質問", url: "https://pi-enmusubi.pipjapan.co.jp/faq" },
  { slug: "nagareyama-otakanomori", name: "流山おおたかの森の相談所", fee: "データ維持費1,100円（月会費は不要）", period: "1年間の活動期間のうち1ヶ月", rule: "当月25日までに申し出て翌月から。お見合い予定・交際中・申込中の案件がある場合は不可", doc: "料金", url: "https://n-otakanomori.com/price/" },
  { slug: "zwei", name: "ツヴァイ", fee: "月1,650円", period: "1回最大1ヶ月・年間最大6ヶ月", rule: "前月の1日〜20日に申請。休止した月数分、会員期間を延長", doc: "料金プラン", url: "https://www.zwei.com/price/" },
  { slug: "folli-partner", name: "東京フォリパートナー", fee: "月2,200円", period: "何回でも可（連続最長1年間）", rule: "開始の10日前までに申し出。お見合い成立中・申込中・返答待ちは不可（その状態で休会する場合は1件1万円の違約金）", doc: "よくある質問", url: "https://folli.jp/faq/" },
  { slug: "partner-agent", name: "パートナーエージェント", fee: "月2,200円", period: "1ヵ月単位（上限は記載を確認できず）", rule: "休会期間も会員期間に含まれる", doc: "コースと料金", url: "https://www.p-a.jp/guide/course/" },
  { slug: "ringbell", name: "リングベル", fee: "月2,200円", period: "何度でも可（最大累計12ヶ月）", rule: "休会開始希望日の10日前までに連絡。交際中は不可、お見合いの予定・申込中の案件はキャンセルが必要（1件1万円の違約金の定めあり）", doc: "利用規約 第5条6項", url: "https://ringbell-marriage.com/terms" },
  { slug: "wellsma", name: "ウェルスマ", fee: "月2,200円（システム利用料）", period: "3ヶ月×2回まで（それ以上は要相談）", rule: "申請期限は記載を確認できず", doc: "よくあるご質問", url: "https://www.wealsma.com/faq/" },
  { slug: "niko-bridal", name: "nikoブライダル", fee: "月2,200円", period: "契約期間に1回限り、最長3ヶ月", rule: "開始日の10日前までに連絡。申込中・お見合い決定後・交際進行中は原則不可", doc: "よくあるご質問", url: "https://www.niko-bridal.jp/faq" },
  { slug: "en-konkatsu", name: "エン婚活エージェント", fee: "月7,150円", period: "1ヶ月単位（上限は記載を確認できず）", rule: "毎月25日までに申し出て翌月1日から。交際中の場合は交際中止または終了。休会期間も会員期間に含まれる", doc: "会員規約 第25条", url: "https://en-konkatsu.com/rule/" },
  { slug: "bellroad", name: "ベルロード縁結びサポート", fee: "プラン費用の減額なし", period: "記載を確認できず", rule: "休会はプロフィールの非公開化。期間の延長はなし", doc: "よくある質問", url: "https://online.bell-road.com/sitsu/" },
  { slug: "musbell", name: "ムスベル", fee: "金額は記載を確認できず", period: "契約期間内", rule: "仕事の都合などで一時的に活動できない場合に可", doc: "よくあるご質問", url: "https://www.musbell.co.jp/faq/" },
];
const N = suspendRows.length;
const monthly = (slug: string) => FEES.find((f) => f.slug === slug)?.monthlyText.replace("月会費", "") ?? "—";

const TITLE = `婚活からの撤退を考える男性へ｜5年間の未婚率の変化とIBJ退会者のデータ、結婚相談所${N}社の休会ルール`;

export const metadata: Metadata = {
  title: TITLE,
  description: `婚活を続けるか、休むか、やめるかを判断する材料を整理しました。男性の未婚率が5年間でどう変わったか、IBJの成婚者と退会者の在籍日数の違い、結婚相談所${N}社の休会費・期間・申請期限を、公的統計と公式情報で確認しています。`,
  alternates: { canonical: "/knowledge/konkatsu-tettai-dansei/" },
};

const faqs = [
  {
    q: "男性は何歳で婚活をやめるべきですか？",
    a: "年齢だけで決められる基準はありません。参考として、同じ世代の男性の未婚率を2020年と2025年で比べると、30代前半から30代後半にかけては51.8%から41.7%に、40代前半から40代後半にかけては32.2%から30.6%に下がっています。年齢が上がるほど変化は小さくなりますが、集団の統計であり、個人の結果を示すものではありません。結婚の意思、費用と時間の負担、活動の状況をあわせて判断することをおすすめします。",
  },
  {
    q: "婚活サービスをやめると、結婚は難しくなりますか？",
    a: "婚活をやめた男性がその後に結婚した割合を追跡した公的統計は、当サイトでは確認できませんでした。リクルートブライダル総研「婚活実態調査2024」では、2023年に結婚した人のうち婚活サービスを通じて結婚した人は15.3%で、84.7%はそれ以外でした。結婚した人を対象とした割合のため、やめた場合の結婚のしやすさを示すものではありませんが、結婚に至る経路は婚活サービスに限られません。",
  },
  {
    q: "結婚相談所での活動期間はどのくらいが目安ですか？",
    a: "IBJの「成婚白書 2024年度版」では、男性の在籍日数の中央値は、成婚した人が305日、成婚せずに退会した人が465日でした。IBJの2025年のデータでは、成婚した男性の中央値は276日です。いずれもIBJの結婚相談所の会員のデータで、婚活をしている人全体の傾向を示すものではありません。",
  },
  {
    q: "結婚相談所を休会すると費用はいくらかかりますか？",
    a: `相談所によって異なります。当サイトが${CHECKED}に公式情報で休会できることを確認した${N}社のうち、IBJメンバーズとCode For Marriageは休会中の月会費が不要で、金額を公表している10社は月300円〜7,150円でした。ベルロード縁結びサポートは休会してもプラン費用の減額がなく、ムスベルは金額の記載を確認できませんでした。`,
  },
  {
    q: "結婚相談所を途中でやめると違約金はかかりますか？",
    a: "契約期間が2か月を超え、金額が5万円を超える契約は特定商取引法の対象となり、クーリング・オフ期間の経過後も中途解約ができます。事業者が請求できる額の上限は、サービスの提供開始前は3万円、提供開始後は提供済みサービスの対価に「2万円または契約残額の20%のいずれか低い額」を加えた額です。お見合いの予定や交際中のお相手がいる場合の扱いは、各社の規約でご確認ください。",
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
  headline: TITLE,
  description: `男性が婚活を続ける・休む・やめるを判断する材料として、国勢調査・人口動態統計、婚活サービスの公表データ、結婚相談所${N}社の休会ルールと中途解約の法定上限を整理しています。`,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/konkatsu-tettai-dansei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "男性の婚活の撤退・休会", item: "https://mu-su-bi-ba.com/knowledge/konkatsu-tettai-dansei/" },
  ],
};

const H2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const btn = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const src = "text-xs text-[#2C2C2C]/55";

export default function KnowledgeKonkatsuTettaiDansei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "男性の婚活の撤退・休会" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（統計・各社の休会ルール・法令は同日に確認。未婚率の変化の計算と社数の集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />撤退の時期に一律の基準はなく、「休む」という選択肢もあります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>年齢による変化</strong>：同じ世代の男性の未婚率は、30代前半からの5年間で51.8%から41.7%に、40代前半からの5年間では32.2%から30.6%に下がりました（2020年と2025年の国勢調査の比較）。年齢が上がるほど、5年間の変化は小さくなっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>活動期間の目安</strong>：IBJの2024年のデータでは、男性の在籍日数の中央値は、成婚した人が<strong>305日</strong>、成婚せずに退会した人が<strong>465日</strong>でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>休会の費用</strong>：公式情報で休会できることを確認した{N}社のうち、2社は休会中の月会費が不要で、金額を公表している10社は月300円〜7,150円でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>やめる場合の費用</strong>：特定商取引法の対象となる契約では、中途解約で請求される額に上限があります。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 mt-4 leading-relaxed">※本ページの統計は集団の傾向を示すもので、個人が結婚できるかどうかを判断するものではありません。当サイトは、婚活の継続・中止のいずれかを推奨する立場ではありません。</p>
        </div>

        <section className="mb-12">
          <h2 className={H2}>続ける・休む・やめるを判断する際の確認点</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>3つの選択肢について、当サイトが考える確認点を整理しました。次の節以降のデータとあわせてご覧ください。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>選択肢</th><th className={th}>検討しやすい状況</th><th className={th}>決める前に確認すること</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>続ける</strong></td><td className={td}>結婚の意思があり、費用と時間の負担を許容できる</td><td className={td}>申込数・お見合い数・交際数の実績と、次に見直す時期。活動方法を変える余地があるか</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>休む</strong></td><td className={td}>結婚の意思はあるが、仕事・体調・気持ちの面で活動が難しい</td><td className={td}>休会費、休会できる期間、申請期限、会員期間が延長されるか、交際中でも休会できるか</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>やめる</strong></td><td className={td}>結婚の意思や優先順位が変わった、または現在の方法の負担が大きい</td><td className={td}>中途解約の精算額、退会の申請期限、契約の更新日、交際中のお相手への対応</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              「現在のサービスをやめること」と「結婚をあきらめること」は同じではありません。結婚の意思そのものに迷いがある場合は、未婚男性の意識をまとめた<Link href="/knowledge/kekkon-fuan-dansei/" className={lnk}>結婚できる気がしない男性へ</Link>のページ、相談所が合わないと感じている場合は<Link href="/knowledge/norikae/" className={lnk}>結婚相談所の乗り換えガイド</Link>をご参照ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>同じ世代の男性の未婚率は、5年間でどう変わったか</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>2020年の国勢調査の未婚率と、その世代が5歳年齢を重ねた2025年の未婚率を比べました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>2020年の年齢 → 2025年の年齢</th><th className={th}>2020年の未婚率</th><th className={th}>2025年の未婚率</th><th className={th}>未婚率の低下の割合</th><th className={th}>（参考）2025年の年齢での初婚件数</th></tr></thead>
                <tbody>
                  {cohortRows.map((r) => (
                    <tr key={r.from} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.from} → {r.to}</td><td className={td}>{r.r2020.toFixed(1)}%</td><td className={td}>{r2025(r).toFixed(1)}%</td><td className={td}><strong>{drop(r)}%</strong></td><td className={td}>{r.first.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年に30代前半だった世代では、5年間で未婚率が{drop(cohortRows[1])}%低下しました。未婚だった男性のおよそ5人に1人が、5年のうちに結婚した計算です。30代後半だった世代では{drop(cohortRows[2])}%（およそ10人に1人）、40代前半だった世代では{drop(cohortRows[3])}%（およそ20人に1人）でした。
            </p>
            <p>
              1年ごとの割合でも同じ傾向が見られます。未婚男性1,000人あたりの年間の初婚件数（2020年）は、30〜34歳が43.95件、35〜39歳が27.19件、40〜44歳が13.29件、45〜49歳が5.68件でした。これらの割合は、婚活をしていない人や結婚を望んでいない人も含む未婚男性全体の値です。婚活をしている人に限った割合ではない点にご留意ください。
            </p>
            <p>
              40代・50代の配偶関係や再婚を含む状況は、<Link href="/knowledge/40s/" className={lnk}>40代の婚活の現状</Link>と<Link href="/knowledge/50s/" className={lnk}>50代の婚活の現状</Link>で詳しく紹介しています。
            </p>
            <p className={src}>出典：2020年の未婚率は<a href={IPSS_624_URL} {...ext}>国立社会保障・人口問題研究所「人口統計資料集（2026年版）」表6-24</a>、2025年の未婚率は<a href={ESTAT_R7_41_URL} {...ext}>総務省「令和7年国勢調査」人口等基本集計 第4-1表（不詳補完値）</a>、初婚件数は<a href={ESTAT_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 婚姻 第1表</a>、未婚者に対する初婚率は<a href={IPSS_609_URL} {...ext}>「人口統計資料集（2026年版）」表6-9</a>（いずれも{CHECKED}確認）。2025年の未婚率と低下の割合は当サイトによる計算です。5年間の死亡や海外との移動の影響は考慮していないため、目安としてご覧ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>成婚した男性と、成婚せずに退会した男性の違い（IBJ）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>IBJは「成婚白書 2024年度版」で、2024年に成婚した会員と、成婚せずに退会した会員の活動状況を比較しています。男性の中央値は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目（男性・中央値）</th><th className={th}>成婚した人</th><th className={th}>成婚せずに退会した人</th></tr></thead>
                <tbody>
                  {ibjCompare.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.item}</td><td className={td}>{r.success}</td><td className={td}>{r.leave}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              退会した男性は在籍日数が160日長い一方、お見合い数は成婚した男性の4分の1でした。長く在籍していても、お見合いの機会が少ないまま退会した人が多かったことがうかがえます。在籍日数だけでなく、お見合いや交際に進めた件数もあわせて振り返ると、活動の状況を把握しやすくなります。
            </p>
            <p>
              ただし、この比較は申込数を増やせば成婚できることを示すものではありません。年齢や年収など、活動量以外の条件にも違いがあります。なお、2025年の成婚者のデータでは、男性の在籍日数の中央値は276日でした。同じ年の退会者の在籍日数は、当サイトでは確認できませんでした。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>男性の年齢層</th><th className={th}>成婚率（2024年・IBJ）</th></tr></thead>
                <tbody>
                  {ibjRate.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.age}</td><td className={td}>{r.rate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              ここでの成婚率は「成婚者÷（成婚者＋退会者）」で計算されており、活動を続けている会員は分母に含まれません。入会した人のうち何%が成婚するかを示す値ではないため、ほかの相談所が公表する成婚率とは比較できません。定義の違いは<Link href="/knowledge/seikon-ritsu/" className={lnk}>結婚相談所の成婚率</Link>のページで整理しています。
            </p>
            <p className={src}>出典：<a href={IBJ_HAKUSHO_URL} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a> p.14・p.16 図2_3・p.19 図2_7、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（いずれも{CHECKED}確認）。同白書は、一般の婚活者や結婚カップルの傾向を示すものではないと注記しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>結婚した人のうち、婚活サービスを通じた人は15.3%</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>リクルートブライダル総研「婚活実態調査2024」（全国の20〜49歳の男女が対象）では、2023年に結婚した人の婚活サービスの利用状況を次のように公表しています。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>婚活サービスを利用していた人は32.3%で、婚活サービスを通じて結婚した人は全体の15.3%でした。残る84.7%は、婚活サービス以外を通じて結婚しています。</li>
              <li>婚活サービスを利用していた人に限ると、サービスを通じて結婚した人が47.4%、それ以外が52.6%でした。利用経験のある人でも、約半数は別の経路で結婚しています。</li>
              <li>結婚していない人を対象とした集計では、2023年に婚活サービスを新しく使い始めた人のうち、恋人ができたと回答した人は17.7%でした。</li>
            </ul>
            <p>
              47.4%は「2023年に結婚した人」の中での割合です。婚活サービスの利用者の約半数が結婚できるという意味ではありません。また、いずれも男女を合わせた値で、男性だけの値は同じ報告書の該当箇所では確認できませんでした。婚活をやめた男性がその後に結婚した割合を追跡した公的統計も確認できていません。
            </p>
            <p className={src}>出典：<a href={SOUKEN_URL} {...ext}>リクルートブライダル総研「婚活実態調査2024」報告書（PDF）</a> p.4〜6・p.12（{CHECKED}確認）。婚活サービスは、結婚相談所、恋活・婚活サイトやアプリ、婚活パーティー・イベントの3つを指し、結婚した人には再婚者を含みます。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>結婚相談所{N}社の休会ルール</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>すぐに退会を決められない場合は、活動を一時的に止める休会制度を利用できる相談所があります。公式情報で休会できることを確認した{N}社の条件は次のとおりです。金額は税込です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>休会中の費用</th><th className={th}>（参考）通常の月会費</th><th className={th}>休会できる期間</th><th className={th}>申請期限・条件</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {suspendRows.map((r) => (
                    <tr key={r.slug} className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href={`/review/${r.slug}/`} className={lnk}>{r.name}</Link></td><td className={td}><strong>{r.fee}</strong></td><td className={td}>{monthly(r.slug)}</td><td className={td}>{r.period}</td><td className={td}>{r.rule}</td><td className={td}><a href={r.url} {...ext}>{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>休会を申請する前に、次の3点を確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>会員期間の扱い</strong>：ツヴァイは休止した月数分の会員期間を延長します。一方、パートナーエージェントとエン婚活エージェントは休会期間も会員期間に含めます。</li>
              <li><strong>交際中・申込中の扱い</strong>：お見合いの予定や交際中のお相手がいると、休会できない相談所や、キャンセルの違約金がかかる相談所があります。</li>
              <li><strong>申請期限</strong>：開始希望日の10日前や前月20日など、期限は各社で異なります。</li>
            </ul>
            <p>
              休会に近い別の制度を設けている相談所もあります。フィオーレは、活動開始日から6ヶ月を経過した後に月額1,100円で活動を一部制限できます（リミテッドコースを除く）。制限した月数分の会員期間は延長されます。オーネットの「会員間交際休止」は、オーネット会員同士で交際に進んだ場合の制度です。結婚相談所セブンは、休会制度がないと明記しています。
            </p>
            <p className={src}>出典：表内の各公式ページ、<a href="https://www.total-marriage.com/pricing/" {...ext}>フィオーレ「料金・コース」</a>、<a href="https://onet.co.jp/service/qa/" {...ext}>オーネット「よくある質問」</a>、<a href="https://seven-007.net/qa/" {...ext}>結婚相談所セブン「よくあるご質問」</a>（いずれも{CHECKED}確認）。通常の月会費は当サイトの料金調査の値で、確認日は<Link href="/compare/" className="underline">料金比較</Link>に記載しています。スマリッジは、確認時点でサービスを停止していたため、対象に含めていません（12月28日に公式サイトで再開を告知）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>やめる場合に確認すること</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相手紹介サービスのうち、契約期間が2か月を超え、金額が5万円を超える契約は、特定商取引法の「特定継続的役務提供」にあたります。契約書面を受け取った日から8日以内はクーリング・オフができ、その後も中途解約ができます。中途解約で事業者が請求できる額の上限は次のとおりです。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>サービスの提供開始前</strong>：3万円</li>
              <li><strong>サービスの提供開始後</strong>：提供済みサービスの対価に、「2万円」または「契約残額の20%」のいずれか低い額を加えた額</li>
            </ul>
            <p>
              たとえば契約残額が5万円の場合、20%にあたる1万円が2万円より低いため、提供済みサービスの対価に加えて請求できる額は1万円までとなります（当サイトによる計算例）。各社の返金条件やクーリング・オフの詳細は、<Link href="/knowledge/kaiyaku/" className={lnk}>結婚相談所の解約・返金のルール</Link>のページで比較しています。
            </p>
            <p>退会を申し出る前に、次の点もご確認ください。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>交際中のお相手がいる場合</strong>：退会後に結婚した場合でも、成婚料の対象となることがあります。条件は<Link href="/knowledge/seikonryou-taikaigo/" className={lnk}>退会後に結婚した場合の成婚料</Link>で整理しています。</li>
              <li><strong>再開する可能性がある場合</strong>：年齢の上限を設けている相談所があります。将来の再入会を考えている方は、<Link href="/knowledge/nyukai-nenrei/" className={lnk}>結婚相談所の入会年齢</Link>もあわせてご確認ください。</li>
              <li><strong>プロフィールや提出書類の扱い</strong>：退会後の情報の削除については<Link href="/knowledge/kojinjouhou/" className={lnk}>結婚相談所の個人情報の扱い</Link>で紹介しています。</li>
            </ul>
            <p className={src}>出典：<a href={LAW_URL} {...ext}>特定商取引に関する法律</a> 第41条・第48条・第49条、<a href={ORDER_URL} {...ext}>同法施行令</a> 第24条・第30条・第31条・別表第四、<a href={CAA_URL} {...ext}>消費者庁「特定商取引法ガイド」特定継続的役務提供</a>（いずれも{CHECKED}確認）。個別の契約については、消費者ホットライン188または最寄りの消費生活センターにご相談ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kekkon-fuan-dansei/" className={btn}>結婚できる気がしない男性へ</Link>
            <Link href="/knowledge/kaiyaku/" className={btn}>解約・返金のルール</Link>
            <Link href="/knowledge/norikae/" className={btn}>乗り換えガイド</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className={btn}>退会後の成婚料</Link>
            <Link href="/knowledge/40s/" className={btn}>40代の婚活</Link>
            <Link href="/knowledge/50s/" className={btn}>50代の婚活</Link>
            <Link href="/knowledge/konkatsu-umakuikanai-josei/" className={btn}>婚活がうまくいかない女性へ</Link>
            <Link href="/knowledge/cost/" className={btn}>結婚相談所の料金</Link>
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

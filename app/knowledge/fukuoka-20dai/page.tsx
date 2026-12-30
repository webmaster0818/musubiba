import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記・集計（2026-12-27 に直接取得して確認）。作業ファイルは /tmp/musubi-kwexp-1227/fk20/。
// ■ 未婚率：総務省「令和7年国勢調査 人口等基本集計（不詳補完値）」第4-3表（e-Stat statInfId=000040506666, fileKind=0）。
//   国籍総数・未婚÷（総数−配偶関係「不詳」）（census20.csv）。全国・福岡県・福岡市・北九州市・福岡市7区の 20〜24歳・25〜29歳。
// ■ 婚姻：厚生労働省「令和7年 人口動態統計（確定数）」中巻 婚姻 第6表（当該年に結婚生活に入り届け出たもの、結婚生活に入ったときの年齢）
//   (1)初婚・夫 000040503723／(2)初婚・妻 000040503724（fileKind=1）。未婚者1,000人あたり＝初婚件数÷国勢調査の未婚者×1,000（目安）。
//   福岡市 夫初婚 4,550（20〜24歳 497・25〜29歳 1,866）、妻初婚 4,747（669・2,056）。全国 夫 249,424（30,542・103,197）、妻 254,771（40,304・114,169）。
// ■ IBJ：https://www.ibjapan.com/area/fukuoka/fukuoka/ と区別7ページ、各相談所ページ /area/fukuoka/<id>/ の料金プラン（73件・151プラン）を
//   2026-12-27 に2.1秒間隔で全件取得（全件200）。若年向けプラン（プラン名・説明に 20代・U29・29歳以下・U35・35歳以下・31歳以下・27歳以下・20代割 等）を
//   掲載する相談所は25件。比較の基準は同じ相談所の年齢条件のないプランのうち1年総額（初期費用＋月会費×12＋成婚料）が最も低いもの
//   （お試し・平日・乗り換え・期間限定・ひとり親などの条件付きは除外）。12/25 取得分（/knowledge/fukuoka-40dai/）と25件の金額はすべて一致。
//   若年向けの1年総額：中央値338,800円・最小244,000円・最大528,000円。基準プランとの差の中央値91,000円（−26,400〜165,000円）。
// ■ JUNOALL：https://junoall.org/ （活動会員3,786人・成婚者累計1,856人・2026年12月現在）、/reserve の FAQ（20歳以上・年齢の上限なし・入会金不要・
//   一部センターを除き原則無料・お見合い料や成婚報酬なし）、/news（最新 2026.12.12 年末年始休所）。
// ■ 2026-12-30 IBJ を再取得（kw-expansion/mu-su-bi-ba/raw/ibj-fukuoka-20261230*、-agecalc.py で 12/27 と同じ判定を再計算）。73件・151プランの料金は12/27と全項目一致、
//   若年向け25件・中央値338,800円・差の中央値91,000円などはすべて同じ。特徴欄「20代におすすめ」は3→4件（STORYSマリッジ博多が追加）。
//   IBJ の確認日だけ IBJ_CHECKED（12/30）。JUNOALL・e-Stat は12/27のまま（CHECKED）。
// ■ 書き分け：福岡市の相談所の料金全体は fukuoka-yasui（73件・中央値451,000円、12/30）、40代は fukuoka-40dai、全国の20代は 20s・20s-dansei。

const CHECKED = "2026年12月27日";
const IBJ_CHECKED = "2026年12月30日";
const ESTAT = "https://www.e-stat.go.jp/stat-search/file-download?";
const CENSUS_URL = `${ESTAT}statInfId=000040506666&fileKind=0`;
const VITAL_M_URL = `${ESTAT}statInfId=000040503723&fileKind=1`;
const VITAL_F_URL = `${ESTAT}statInfId=000040503724&fileKind=1`;
const IBJ_CITY_URL = "https://www.ibjapan.com/area/fukuoka/fukuoka/";
const IBJ_SHOP = "https://www.ibjapan.com/area/fukuoka";
const JUNOALL_TOP_URL = "https://junoall.org/";
const JUNOALL_RESERVE_URL = "https://junoall.org/reserve";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const lnk = "text-[#A08447] underline";

// 令和7年国勢調査（不詳補完値）未婚率（%）
const mikon = [
  { area: "福岡市", m2024: 97.0, f2024: 95.9, m2529: 78.0, f2529: 74.7 },
  { area: "北九州市", m2024: 95.4, f2024: 92.7, m2529: 73.5, f2529: 64.4 },
  { area: "福岡県", m2024: 95.9, f2024: 94.2, m2529: 74.4, f2529: 68.4 },
  { area: "全国", m2024: 96.7, f2024: 94.9, m2529: 77.1, f2529: 68.9 },
];

// 福岡市の区別 25〜29歳の未婚率（%）・未婚者数（人）
const wards = [
  { ward: "中央区", m: 85.2, f: 83.5, mn: 7858, fn: 9124 },
  { ward: "博多区", m: 80.8, f: 78.9, mn: 11741, fn: 12709 },
  { ward: "城南区", m: 77.6, f: 74.5, mn: 2522, fn: 2662 },
  { ward: "南区", m: 74.7, f: 72.3, mn: 5842, fn: 6746 },
  { ward: "西区", m: 76.1, f: 69.6, mn: 4200, fn: 3957 },
  { ward: "東区", m: 74.1, f: 68.5, mn: 8293, fn: 7962 },
  { ward: "早良区", m: 72.3, f: 68.0, mn: 3651, fn: 3834 },
];

// 令和7年人口動態統計 第6表：初婚のうち20代の割合と、未婚者1,000人あたりの初婚（25〜29歳・目安）
const marriage = [
  { area: "福岡市", mAvg: "31.1", fAvg: "30.1", m20s: "51.9", f20s: "57.4", mr: "42.3", fr: "43.8" },
  { area: "北九州市", mAvg: "30.4", fAvg: "29.3", m20s: "57.3", f20s: "62.5", mr: "45.4", fr: "61.8" },
  { area: "福岡県", mAvg: "30.6", fAvg: "29.6", m20s: "55.4", f20s: "59.9", mr: "43.9", fr: "50.0" },
  { area: "全国", mAvg: "31.0", fAvg: "29.7", m20s: "53.6", f20s: "60.6", mr: "40.2", fr: "52.2" },
];

// IBJ掲載の福岡市の加盟相談所のうち、若年向けプランがある25件（1年総額＝初期費用＋月会費×12＋成婚料）
const youth = [
  { id: "06729", ward: "中央区", name: "結婚相談所 ラナスマイル（Lana smile）", plan: "20代限定 婚活応援コース", y: 323400, base: "アクティブコース", b: 393800 },
  { id: "38536", ward: "中央区", name: "Malianca婚活事務所", plan: "20代応援プラン", y: 440000, base: "マリアンサコース", b: 501600 },
  { id: "13683", ward: "中央区", name: "サチアル", plan: "アンダー35婚活プラン", y: 528000, base: "スタンダード婚活プラン", b: 583000 },
  { id: "30437", ward: "中央区", name: "プラスKOU", plan: "【U-29(29歳以下）】", y: 332400, base: "エリアページプラン", b: 394000 },
  { id: "79427", ward: "中央区", name: "天神マリッジラボ", plan: "U29", y: 338800, base: "スタンダード", b: 429800 },
  { id: "87118", ward: "中央区", name: "縁橋〜ENBASHI〜", plan: "アンダー29プラン", y: 280000, base: "通常プラン", b: 390000 },
  { id: "61174", ward: "中央区", name: "ブライダル knot（結び目）", plan: "U-29・シンママ応援コース", y: 371000, base: "スタンダードコース", b: 429000 },
  { id: "72958", ward: "中央区", name: "結婚相談所 ETERNAL WINGS 福岡", plan: "20代プラン", y: 328350, base: "サポートプラン", b: 390500 },
  { id: "80763", ward: "中央区", name: "結婚相談所 運命の赤い糸", plan: "アンダー29プラン", y: 341000, base: "エンゲージプラン", b: 473000 },
  { id: "31702", ward: "中央区", name: "結婚相談所MASHIRO", plan: "20代プラン", y: 358000, base: "スタンダードプラン", b: 486000 },
  { id: "82611", ward: "中央区", name: "Find Happiness結婚相談所", plan: "ヤングハピネスプラン(U29)", y: 363000, base: "Happinessプラン", b: 528000 },
  { id: "48823", ward: "中央区", name: "エバーリンク福岡結婚相談所", plan: "20代応援プラン", y: 324400, base: "ベーシックプラン", b: 462000 },
  { id: "32943", ward: "中央区", name: "オーネット福岡店", plan: "スタンダードプラン（20代割）", y: 497200, base: "スタンダードプラン", b: 599280 },
  { id: "31602", ward: "博多区", name: "ONE THEORY(ワン セオリー)", plan: "20代にエール！コース", y: 429000, base: "ONE THEORYコース", b: 462000 },
  { id: "91763", ward: "博多区", name: "結婚相談所福岡 ベストパートナー", plan: "U29コース", y: 320100, base: "スタンダードコース", b: 313500 },
  { id: "82087", ward: "博多区", name: "結婚相談所 Be Happy", plan: "20代婚活応援コース", y: 345400, base: "通常コース", b: 442200 },
  { id: "02670", ward: "博多区", name: "結婚相談所 U＆C", plan: "U-29プラン", y: 407000, base: "Bプラン", b: 380600 },
  { id: "52973", ward: "博多区", name: "結婚相談所オポ・福岡", plan: "U-29コース", y: 323400, base: "ハートコース", b: 415800 },
  { id: "84439", ward: "博多区", name: "結婚相談所福岡 ナビレラ", plan: "U-29スタートプラン", y: 334400, base: "スタンダード成婚プラン", b: 396000 },
  { id: "22194", ward: "博多区", name: "Couleur mariage", plan: "U-35応援プラン", y: 380600, base: "couleur(彩り）プラン", b: 404800 },
  { id: "26836", ward: "南区", name: "縁つむぎ", plan: "20代コース", y: 244000, base: "24ヶ月コース", b: 370000 },
  { id: "15327", ward: "南区", name: "たつのおとしご結婚相談所", plan: "３１歳以下限定", y: 426800, base: "1年間で駆け抜け、来年は既婚者になる！", b: 437800 },
  { id: "37574", ward: "西区", name: "結婚相談所エムルミア福岡", plan: "U29婚活応援プラン", y: 316000, base: "スタンダードプラン", b: 420000 },
  { id: "20865", ward: "早良区", name: "ベルマリープランニング", plan: "27歳以下 応援プラン", y: 306200, base: "スタンダード プラン", b: 402200 },
  { id: "73351", ward: "早良区", name: "LINO One結婚相談所", plan: "20代応援プラン", y: 325600, base: "スタンダードプラン", b: 462000 },
];

const num = (n: number) => n.toLocaleString("ja-JP");
const med = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  return s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
};
const yTotals = youth.map((r) => r.y);
const diffs = youth.map((r) => r.b - r.y);
const sorted = [...youth].sort((a, b) => a.y - b.y);

export const metadata: Metadata = {
  title: "福岡の結婚相談所と20代の婚活｜福岡市の20代向けプラン25件の1年総額は中央値338,800円",
  description:
    "IBJに掲載されている福岡市の結婚相談所73件のうち、20代・29歳以下などの若年向けプランがあるのは25件で、1年総額の中央値は338,800円でした（2026年12月30日確認）。福岡市の20代後半の未婚率（女性74.7%）、区別の値、2025年に初婚した20代の人数、無料のJUNOALLも整理しています。",
  alternates: { canonical: "/knowledge/fukuoka-20dai/" },
};

const faqs = [
  {
    q: "福岡市に20代向けの料金プランがある結婚相談所はありますか？",
    a: "IBJの公式サイトに掲載されている福岡市内の加盟相談所73件（151プラン）を2026年12月30日に確認したところ、20代・29歳以下・35歳以下などの若年向けプランを掲載していたのは25件でした。若年向けプランで1年で成婚退会した場合の総額（初期費用＋月会費×12か月＋成婚料）は244,000円〜528,000円、中央値は338,800円です（当サイト集計）。",
  },
  {
    q: "20代向けプランは、通常のプランよりどのくらい安いですか？",
    a: "同じ相談所の年齢条件のないプランのうち最も1年総額が低いものと比べると、25件のうち23件で若年向けプランのほうが低く、差の中央値は91,000円でした。10万円以上低い相談所は9件あります。一方、2件では若年向けプランの1年総額のほうが高く、プランの内容（成婚料や月会費の配分）が異なるため、総額で比べることをおすすめします。",
  },
  {
    q: "福岡市の20代の未婚率はどのくらいですか？",
    a: "令和7年（2025年）国勢調査の不詳補完値で当サイトが計算すると、福岡市の25〜29歳の未婚率は男性78.0%・女性74.7%でした。全国（男性77.1%・女性68.9%）と比べると、女性は5.8ポイント高くなっています。区別では中央区（男性85.2%・女性83.5%）と博多区（男性80.8%・女性78.9%）が高い値です。",
  },
  {
    q: "福岡市の20代の未婚者は、男性と女性のどちらが多いですか？",
    a: "同じ国勢調査で、福岡市の20代の未婚者は男性99,860人・女性105,993人で、女性のほうが約6,100人多くなっています。女性100人あたりの男性は94.2人です。全国の20代では女性100人あたりの男性は111.0人のため、福岡市は未婚の女性の割合が高い地域です（当サイト算出）。",
  },
  {
    q: "20代でも利用できる福岡の公的な婚活支援はありますか？",
    a: "ふくおか出会いサポートセンターなどを運営するJUNOALLは、20歳以上の独身の方であれば入会でき、すべてのセンターで入会金は不要、一部のセンターを除き原則無料で、お見合い料や成婚報酬はかからないと案内しています（2026年12月27日確認）。年末年始は休所の案内が出ています。",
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
  headline: "福岡の結婚相談所と20代の婚活｜20代向けプラン25件の料金と福岡市の20代の未婚率",
  description: "IBJ掲載の福岡市の加盟相談所73件の料金プラン、令和7年国勢調査の未婚率、人口動態統計の初婚件数をもとに、福岡で20代が結婚相談所を選ぶ際の目安を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-27",
  dateModified: "2026-12-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/fukuoka-20dai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "福岡の結婚相談所と20代の婚活", item: "https://mu-su-bi-ba.com/knowledge/fukuoka-20dai/" },
  ],
};

const th = "px-3 py-3 font-medium text-[#2C2C2C]";
const td = "px-3 py-3 text-[#2C2C2C]/75";

export default function KnowledgeFukuoka20dai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "福岡の結婚相談所と20代の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          福岡の結婚相談所と20代の婚活｜20代向けプラン25件の料金と福岡市の20代の未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {IBJ_CHECKED}（IBJの相談所ページ73件を同日に再確認。JUNOALLの公式サイト・e-Statの統計表は{CHECKED}に確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />福岡市では3件に1件の相談所が20代向けのプランを掲載しています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJに掲載されている福岡市の加盟相談所73件のうち、<strong>20代・29歳以下などの若年向けプランがあるのは{youth.length}件</strong>でした。1年で成婚退会した場合の総額は{num(Math.min(...yTotals))}円〜{num(Math.max(...yTotals))}円、<strong>中央値は{num(med(yTotals))}円</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>同じ相談所の通常プランと比べた差の中央値は<strong>{num(med(diffs))}円</strong>で、10万円以上低い相談所が9件ありました。30歳前後で対象外になるため、年齢を判定する日は事前の確認が必要です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>福岡市の25〜29歳の未婚率は<strong>男性78.0%・女性74.7%</strong>で、女性は全国（68.9%）より5.8ポイント高い値です（令和7年国勢調査から当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>20代の未婚者は<strong>女性105,993人・男性99,860人</strong>で、福岡市は全国と異なり未婚の女性のほうが多い地域です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">福岡市の若年向けプラン25件の1年総額（IBJ掲載）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            IBJの公式サイトの福岡市のページに掲載されている加盟相談所73件の料金プラン151件を、{IBJ_CHECKED}にすべて確認しました。プラン名や説明に20代・29歳以下・35歳以下などの年齢条件がある若年向けプランを掲載していた25件を、1年総額の低い順に並べています。「通常プラン」は、同じ相談所の年齢条件のないプランのうち1年総額が最も低いものです（お試し・平日・乗り換え・期間限定・ひとり親などの条件付きのプランは除きました）。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所（区）</th><th className={th}>若年向けプラン</th><th className={th}>1年総額</th><th className={th}>通常プランの1年総額</th><th className={th}>差</th></tr></thead>
              <tbody>
                {sorted.map((r) => (
                  <tr key={r.id} className="border-t border-[#E5DCCF] align-top">
                    <td className={td}><a href={`${IBJ_SHOP}/${r.id}/`} {...ext}>{r.name}</a>（{r.ward}）</td>
                    <td className={td}>{r.plan}</td>
                    <td className={`${td} font-medium`}>{num(r.y)}円</td>
                    <td className={td}>{num(r.b)}円（{r.base}）</td>
                    <td className={td}>{r.b - r.y >= 0 ? `${num(r.b - r.y)}円低い` : `${num(r.y - r.b)}円高い`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>年齢の条件は、20代または29歳以下が21件、35歳以下が2件、31歳以下と27歳以下が各1件でした。25件のうち23件は若年向けプランの1年総額のほうが低く、2件（ベストパートナー・U＆C）は通常プランより高くなっています。若年向けプランは月会費や成婚料の配分が通常プランと異なる場合があるため、活動期間の見込みに合わせて総額で比べることをおすすめします。</p>
            <p>福岡市の相談所全体の料金の分布（73件・1年総額の中央値451,000円）は<Link href="/knowledge/fukuoka-yasui/" className={lnk}>福岡の安い結婚相談所</Link>のページで整理しています。なお、IBJの相談所ページで「20代におすすめ」と表示している相談所は4件で、上の表の若年向けプランの有無とは一致しません。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「福岡市の結婚相談所」</a>と区別7ページ、各相談所の紹介ページの料金プラン（{IBJ_CHECKED}確認・税込）。1年総額は「入会時初期費用＋月会費×12か月＋成婚料」で当サイトが計算し、お見合い料は含みません。最新の料金・年齢の判定方法は各相談所でご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">福岡の20代の未婚率（国勢調査）</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>男性 20〜24歳</th><th className={th}>女性 20〜24歳</th><th className={th}>男性 25〜29歳</th><th className={th}>女性 25〜29歳</th></tr></thead>
              <tbody>
                {mikon.map((r) => (
                  <tr key={r.area} className={`border-t border-[#E5DCCF]${r.area === "福岡市" ? " bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td}${r.area === "福岡市" ? " font-medium" : ""}`}>{r.area}</td>
                    <td className={td}>{r.m2024}%</td><td className={td}>{r.f2024}%</td>
                    <td className={td}>{r.m2529}%</td><td className={`${td}${r.area === "福岡市" ? " font-medium" : ""}`}>{r.f2529}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3 className="text-base font-medium text-[#2C2C2C] mb-3 mt-6">福岡市の区別（25〜29歳）</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区</th><th className={th}>男性の未婚率</th><th className={th}>女性の未婚率</th><th className={th}>未婚の男性</th><th className={th}>未婚の女性</th></tr></thead>
              <tbody>
                {wards.map((r) => (
                  <tr key={r.ward} className="border-t border-[#E5DCCF]">
                    <td className={td}>{r.ward}</td><td className={td}>{r.m}%</td><td className={td}>{r.f}%</td><td className={td}>{num(r.mn)}人</td><td className={td}>{num(r.fn)}人</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>福岡市の25〜29歳の女性の未婚率（74.7%）は、北九州市（64.4%）より10.3ポイント、全国（68.9%）より5.8ポイント高い値です。男性は78.0%で、全国（77.1%）とほぼ同じ水準でした。区別では、天神のある中央区と博多駅のある博多区で男女とも高く、未婚者の人数は博多区が最も多くなっています。</p>
            <p>福岡市の20代の未婚者は女性105,993人・男性99,860人で、女性100人あたりの男性は94.2人でした。全国の20代は111.0人で、福岡市は未婚の女性の割合が高い点に特徴があります（いずれも当サイト算出）。40代の状況は<Link href="/knowledge/fukuoka-40dai/" className={lnk}>福岡の結婚相談所と40代の婚活</Link>で整理しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：総務省統計局「令和7年国勢調査 人口等基本集計（不詳補完値）」<a href={CENSUS_URL} {...ext}>第4-3表</a>（国籍総数。{CHECKED}にe-Statから取得）。未婚率は「未婚÷（総数−配偶関係不詳）」で当サイトが計算しました。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">2025年に20代で初婚した人の割合（人口動態統計）</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>平均初婚年齢 夫／妻</th><th className={th}>初婚のうち20代 夫</th><th className={th}>初婚のうち20代 妻</th><th className={th}>25〜29歳の未婚者1,000人あたりの初婚 男／女</th></tr></thead>
              <tbody>
                {marriage.map((r) => (
                  <tr key={r.area} className={`border-t border-[#E5DCCF]${r.area === "福岡市" ? " bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td}${r.area === "福岡市" ? " font-medium" : ""}`}>{r.area}</td>
                    <td className={td}>{r.mAvg}歳／{r.fAvg}歳</td><td className={td}>{r.m20s}%</td><td className={td}>{r.f20s}%</td><td className={td}>{r.mr}人／{r.fr}人</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>2025年に結婚生活に入り届け出た福岡市の初婚の妻4,747人のうち、20代は2,725人（57.4%）で、全国（60.6%）より低い割合でした。平均初婚年齢も妻30.1歳で、全国（29.7歳）より0.4歳高くなっています。</p>
            <p>25〜29歳の未婚の女性1,000人あたりの初婚は、福岡市が43.8人、全国が52.2人でした（初婚件数を国勢調査の未婚者数で割った当サイトの目安）。福岡市は20代後半の未婚の女性が多い一方、その年代で初婚する人の割合は全国より低い状況です。男性は福岡市42.3人・全国40.2人で大きな差はありません。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：厚生労働省「令和7年 人口動態統計（確定数）」中巻 婚姻 第6表（<a href={VITAL_M_URL} {...ext}>初婚・夫</a>・<a href={VITAL_F_URL} {...ext}>初婚・妻</a>。{CHECKED}にe-Statから取得）。年齢は結婚生活に入ったときの年齢で、対象は2025年に結婚生活に入り届け出たものです。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">20代が利用できる福岡の無料の婚活支援</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>JUNOALL（ジュノール）は、行政や公的機関と連携した非営利の婚活支援組織で、福岡県内では博多駅前のふくおか出会いサポートセンターなどを運営しています。よくあるご質問では、20歳以上の独身の方であれば入会でき、すべてのセンターで入会金は不要、一部のセンターを除き原則無料で、お見合い料や成婚報酬はかからないと案内しています。入会には独身証明書と写真の提出が必要で、面談は完全予約制です。</p>
            <p>公式サイトのトップでは、活動会員数3,786人、成婚者数（累計）1,856人（2026年12月現在）と公表しています。ニュースには年末年始の休所の案内（2026年12月12日）が掲載されています。民間の相談所と比べる場合は、会員数の規模と、カウンセラーのサポートの範囲の違いを確認するとよいでしょう。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JUNOALL_TOP_URL} {...ext}>JUNOALL 公式サイト</a>、<a href={JUNOALL_RESERVE_URL} {...ext}>入会申込・来所予約（よくあるご質問）</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">福岡で20代が相談所を選ぶときの確認点</h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>年齢を判定する日</strong>：若年向けプランの年齢を入会時と活動中のどちらで判定するかは、IBJの相談所ページの料金欄からは読み取れない場合があります。誕生日が近い場合は、判定日と、年齢を超えた後の料金の扱いを無料相談で確認してください。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>総額での比較</strong>：上の表のとおり、若年向けプランが通常プランより高くなる相談所もあります。初期費用・月会費・成婚料の合計で比べると判断しやすくなります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>希望する年齢層の会員数</strong>：福岡市は20代の未婚の女性が男性より多い地域です。無料相談では、希望する年齢幅で絞り込んだ会員数を確認すると活動の見通しを立てやすくなります。</span></li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/fukuoka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">福岡の結婚相談所一覧</Link>
            <Link href="/knowledge/fukuoka-yasui/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">福岡の安い結婚相談所</Link>
            <Link href="/knowledge/fukuoka-40dai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">福岡の40代の婚活</Link>
            <Link href="/knowledge/20s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">20代女性の婚活</Link>
            <Link href="/knowledge/20s-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">20代男性の婚活</Link>
            <Link href="/knowledge/wakamono-kekkon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">若者の結婚の現状</Link>
            <Link href="/knowledge/kitakyushu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">北九州市の婚活</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">よくある質問</h2>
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

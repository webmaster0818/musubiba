import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-03 確認）。統計はいずれも厚生労働省「人口動態統計（確定数）」で、e-Stat から CSV を取得して転記した。
// ・2025年の婚姻件数 489,158組・離婚件数 179,073組：厚生労働省「令和７（2025）年人口動態統計（確定数）の概況」結果の概要（令和8年9月30日公表・11月27日更新）
// ・再婚の平均婚姻年齢（夫・妻）：中巻 婚姻 第6表-3【再婚・夫】・第6表-4【再婚・妻】の「全国」行（2025年 45.6歳・42.5歳、2024年 45.6歳・42.3歳、2020年 43.9歳・40.9歳、2015年 42.9歳・39.8歳、2010年 42.0歳・38.6歳）。
//   2005年（41.3歳・37.8歳）は中巻 第5表-3・5表-4、1995年（40.3歳・36.9歳）は中巻 第5表（3）再婚の夫・（4）再婚の妻。いずれも「当該年に結婚生活に入り届け出たもの」
// ・初婚の平均婚姻年齢・全婚姻の平均婚姻年齢：上巻 婚姻 第9.11表「全婚姻－初婚別にみた年次別夫妻の平均婚姻年齢及び夫妻の年齢差」（各年に同居し届け出たもの）。再婚と初婚の差は当サイト算出
// ・夫妻の初婚－再婚の組合せ別婚姻件数・百分率（1995・2005・2015・2024・2025年）：上巻 婚姻 第9.5表
// ・夫・妻の再婚件数と再婚の占める割合（2025年 夫85,552件・17.5%、妻75,378件・15.4%）：上巻 婚姻 第9.4表
// ・組合せ別の夫・妻の年齢（平均・中央値）、妻が年上の割合、夫が10歳以上年上の割合：中巻 婚姻 第5表（組合せ×妻の各歳×夫の各歳）から当サイト算出。
//   平均は各歳の件数による加重平均に0.5歳を加えた目安値で、同じ方法で算出した全婚姻（夫33.8歳・妻31.9歳）・再婚の夫（45.7歳）・再婚の妻（42.5歳）が公表値（33.8・31.9・45.6・42.5）とほぼ一致することを確認
// ・年齢階級別の初婚・再婚件数（2025年、1995年）：上巻 婚姻 第9.7表-1【初婚】・第9.7表-2【再婚】。年齢階級別の再婚の割合・40歳以上／50歳以上の割合は当サイト算出
// ・再婚の年齢分布（百分率）：上巻 婚姻 第9.10表
// ・前婚解消後から再婚までの期間別の再婚件数百分率（1995〜2025年）：上巻 婚姻 第9.6表（前婚解消年不詳を除く総数に対する百分率）。3年未満の合計は当サイト算出
// ・再婚の死別・離別の内訳（2025年）：中巻 婚姻 第4表「婚姻件数，都道府県・夫妻の初婚－再婚（死別－離別）の組合せ別」全国行。合計・割合は当サイト算出
// ・IBJの結婚歴（婚姻歴）の割合（初婚89.6%・再婚9.6%・再々婚以上0.8%、2026年9月時点）：IBJ「数字でIBJチェック！」の会員データ欄
// ・再婚禁止期間の廃止（2024年4月1日）：当サイト /knowledge/saikon/（法務省ページで確認済みの内容）へのリンクで案内し、本ページでは繰り返さない
// ・確認できなかったこと：夫妻の組合せ別の平均婚姻年齢の公表値（公表表にないため当サイト算出の目安を掲載）、再婚までの期間と年齢の関係、
//   結婚相談所の成婚者に占める再婚の割合（IBJの公表は会員データの結婚歴のみ）、2024年の妻の「1年未満」の上昇の理由（統計からは判断できない）

const MHLW_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/kakutei25/index.html";
const ES = "https://www.e-stat.go.jp/stat-search/files?stat_infid=";
const T_9_4 = `${ES}000040503696`;
const T_9_5 = `${ES}000040503697`;
const T_9_6 = `${ES}000040503698`;
const T_9_7_1 = `${ES}000040503699`;
const T_9_7_2 = `${ES}000040503700`;
const T_9_10 = `${ES}000040503703`;
const T_9_11 = `${ES}000040503704`;
const T_C4 = `${ES}000040503721`;
const T_C5 = `${ES}000040503722`;
const T_C6_3 = `${ES}000040503725`;
const T_C6_4 = `${ES}000040503726`;
const T_C6_2024_3 = `${ES}000040320467`;
const T_C6_2024_4 = `${ES}000040320468`;
const T_C6_2020_3 = `${ES}000032118618`;
const T_C6_2020_4 = `${ES}000032118619`;
const T_C6_2015_3 = `${ES}000032018446`;
const T_C6_2015_4 = `${ES}000032018447`;
const T_C6_2010_3 = `${ES}000011816859`;
const T_C6_2010_4 = `${ES}000011816860`;
const T_C5_2005_3 = `${ES}000002615917`;
const T_C5_2005_4 = `${ES}000002615918`;
const T_C5_1995_3 = `${ES}000018895353`;
const T_C5_1995_4 = `${ES}000018895256`;
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 平均婚姻年齢の推移。再婚＝中巻 第6表-3・6-4（2005年・1995年は中巻 第5表）、初婚＝上巻 第9.11表
const ageTrend = [
  { year: "1995年", rh: 40.3, rw: 36.9, fh: 28.5, fw: 26.3 },
  { year: "2005年", rh: 41.3, rw: 37.8, fh: 29.8, fw: 28.0 },
  { year: "2010年", rh: 42.0, rw: 38.6, fh: 30.5, fw: 28.8 },
  { year: "2015年", rh: 42.9, rw: 39.8, fh: 31.1, fw: 29.4 },
  { year: "2020年", rh: 43.9, rw: 40.9, fh: 31.0, fw: 29.4 },
  { year: "2024年", rh: 45.6, rw: 42.3, fh: 31.1, fw: 29.8 },
  { year: "2025年", rh: 45.6, rw: 42.5, fh: 31.0, fw: 29.7 },
];

// 組合せ別。件数・百分率＝上巻 第9.5表（2025年の全婚姻）。年齢＝中巻 第5表（2025年に結婚生活に入り届け出たもの）から当サイト算出
const combos = [
  { label: "夫妻とも初婚", n: 372768, pct: "76.2", hAvg: "30.5", wAvg: "29.2", hMed: 29, wMed: 28, wOlder: "26.1", h10: "3.7" },
  { label: "夫初婚・妻再婚", n: 30838, pct: "6.3", hAvg: "37.2", wAvg: "37.4", hMed: 34, wMed: 35, wOlder: "44.3", h10: "6.5" },
  { label: "夫再婚・妻初婚", n: 41012, pct: "8.4", hAvg: "41.1", wAvg: "34.7", hMed: 39, wMed: 33, wOlder: "14.2", h10: "27.9" },
  { label: "夫妻とも再婚", n: 44540, pct: "9.1", hAvg: "49.5", wAvg: "46.0", hMed: 48, wMed: 45, wOlder: "24.4", h10: "16.5" },
];

// 組合せ別の百分率の推移（上巻 第9.5表）
const comboTrend = [
  { year: "1995年", both: "6.5", hOnly: "6.8", wOnly: "5.1", any: "18.4" },
  { year: "2005年", both: "9.0", hOnly: "9.3", wOnly: "7.1", any: "25.3" },
  { year: "2015年", both: "9.7", hOnly: "10.0", wOnly: "7.1", any: "26.8" },
  { year: "2024年", both: "9.3", hOnly: "8.6", wOnly: "6.4", any: "24.2" },
  { year: "2025年", both: "9.1", hOnly: "8.4", wOnly: "6.3", any: "23.8" },
];

// 2025年 年齢階級別。件数＝上巻 第9.7表-1・9.7表-2、分布＝上巻 第9.10表、再婚の割合＝再婚÷（初婚＋再婚）で当サイト算出
const byAge = [
  { age: "20〜24歳", hF: 30542, hR: 636, hDist: "1.1", hShare: "2.0", wF: 40304, wR: 1223, wDist: "2.3", wShare: "2.9" },
  { age: "25〜29歳", hF: 103197, hR: 4174, hDist: "7.2", hShare: "3.9", wF: 114169, wR: 5970, wDist: "11.3", wShare: "5.0" },
  { age: "30〜34歳", hF: 61285, hR: 8262, hDist: "14.2", hShare: "11.9", wF: 58212, wR: 9952, wDist: "18.9", wShare: "14.6" },
  { age: "35〜39歳", hF: 28764, hR: 9413, hDist: "16.2", hShare: "24.7", wF: 24033, wR: 8936, wDist: "16.9", wShare: "27.1" },
  { age: "40〜44歳", hF: 12763, hR: 8655, hDist: "14.9", hShare: "40.4", wF: 8697, wR: 6792, wDist: "12.9", wShare: "43.9" },
  { age: "45〜49歳", hF: 5765, hR: 7314, hDist: "12.6", hShare: "55.9", wF: 3271, wR: 5818, wDist: "11.0", wShare: "64.0" },
  { age: "50〜54歳", hF: 2910, hR: 6627, hDist: "11.4", hShare: "69.5", wF: 1750, wR: 5802, wDist: "11.0", wShare: "76.8" },
  { age: "55〜59歳", hF: 1245, hR: 4811, hDist: "8.3", hShare: "79.4", wF: 736, wR: 3661, wDist: "6.9", wShare: "83.3" },
  { age: "60〜64歳", hF: 656, hR: 3438, hDist: "5.9", hShare: "84.0", wF: 312, wR: 1959, wDist: "3.7", wShare: "86.3" },
  { age: "65歳以上", hF: 586, hR: 4767, hDist: "8.2", hShare: "89.1", wF: 218, wR: 2613, wDist: "5.0", wShare: "92.3" },
];

// 前婚解消後から再婚までの期間別の再婚件数百分率（上巻 第9.6表）。3年未満は「1年未満」「1〜2年」「2〜3年」の合計で当サイト算出
const interval = [
  { year: "1995年", h1: "24.9", h3: "54.9", h10: "10.0", w1: "21.0", w3: "51.9", w10: "12.5" },
  { year: "2005年", h1: "20.4", h3: "48.3", h10: "10.7", w1: "16.8", w3: "45.8", w10: "11.7" },
  { year: "2015年", h1: "15.7", h3: "39.7", h10: "18.4", w1: "12.9", w3: "36.3", w10: "21.1" },
  { year: "2023年", h1: "14.4", h3: "36.7", h10: "22.9", w1: "12.8", w3: "32.8", w10: "26.7" },
  { year: "2024年", h1: "15.1", h3: "37.3", h10: "23.0", w1: "13.9", w3: "34.0", w10: "26.8" },
  { year: "2025年", h1: "15.1", h3: "38.3", h10: "22.8", w1: "14.0", w3: "35.3", w10: "26.8" },
];

export const metadata: Metadata = {
  title: "再婚の平均年齢は夫45.6歳・妻42.5歳｜初婚との差・年齢別の再婚割合【2025年人口動態統計】",
  description:
    "厚生労働省の人口動態統計（2025年確定数）では、再婚の平均婚姻年齢は夫45.6歳・妻42.5歳で、初婚より夫は14.6歳、妻は12.8歳高くなっています。1995年からの推移、年齢別の再婚割合、組合せ別の年齢、離婚から再婚までの期間を整理しています。",
  alternates: { canonical: "/knowledge/saikon-age/" },
};

const faqs = [
  {
    q: "再婚する人の平均年齢は何歳ですか？",
    a: "厚生労働省の人口動態統計（2025年・確定数）では、2025年に結婚生活に入り届け出た再婚の方の平均婚姻年齢は、夫が45.6歳、妻が42.5歳でした。同じ年の初婚の平均婚姻年齢（夫31.0歳・妻29.7歳）と比べると、夫は14.6歳、妻は12.8歳高くなっています（差は当サイト算出）。年齢は、結婚式を挙げたときと同居を始めたときのうち早いほうの年齢です。",
  },
  {
    q: "再婚の平均年齢は上がっていますか？",
    a: "上がっています。再婚の平均婚姻年齢は、1995年の夫40.3歳・妻36.9歳から、2025年には夫45.6歳・妻42.5歳となり、30年間で夫は5.3歳、妻は5.6歳上昇しました（差は当サイト算出）。同じ期間の初婚の平均婚姻年齢の上昇（夫2.5歳・妻3.4歳）より大きな上昇です。",
  },
  {
    q: "40代・50代で結婚する人は、再婚の方が多いのですか？",
    a: "2025年の統計では、40〜44歳で結婚した夫の40.4%、妻の43.9%が再婚でした。45〜49歳では夫の55.9%、妻の64.0%、50〜54歳では夫の69.5%、妻の76.8%が再婚で、40代後半からは結婚する方の半数以上が再婚です（上巻 第9.7表の件数から当サイト算出）。",
  },
  {
    q: "離婚してから再婚するまでの期間はどのくらいですか？",
    a: "2025年に再婚した方のうち、前婚の解消（離別・死別）から1年未満で再婚した方は夫15.1%・妻14.0%、3年未満は夫38.3%・妻35.3%でした（3年未満は当サイト算出）。一方で10年以上たってからの再婚は夫22.8%・妻26.8%で、1995年（夫10.0%・妻12.5%）から大きく増えています。前婚解消年が不詳の方を除いた割合です。",
  },
  {
    q: "結婚相談所には再婚を希望する方がどのくらいいますか？",
    a: "IBJは「数字でIBJチェック！」の会員データ欄で、結婚歴（婚姻歴）の割合を初婚89.6%・再婚9.6%・再々婚以上0.8%と公表しています（2026年9月時点）。相談所ごとの再婚の方の受け入れ状況は、当サイトの「離婚後の再婚」のページで整理しています。",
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
  headline: "再婚の平均年齢｜夫45.6歳・妻42.5歳の推移と、年齢別の再婚割合・再婚までの期間",
  description: "厚生労働省の人口動態統計（2025年確定数）にもとづき、再婚の平均婚姻年齢の推移、初婚との差、初婚・再婚の組合せ別の年齢、年齢階級別の再婚割合、前婚解消から再婚までの期間を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/saikon-age/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "再婚の平均年齢", item: "https://mu-su-bi-ba.com/knowledge/saikon-age/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const fmt = (n: number) => n.toLocaleString("ja-JP");
const gap = (a: number, b: number) => (a - b).toFixed(1);

export default function KnowledgeSaikonAge() {
  const latest = ageTrend[ageTrend.length - 1];
  const first = ageTrend[0];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "再婚の平均年齢" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          再婚の平均年齢｜夫45.6歳・妻42.5歳の推移と、年齢別の再婚割合・再婚までの期間
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月3日（統計値は同日に厚生労働省の公表ページと e-Stat の人口動態統計（確定数）の統計表で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />2025年の再婚の平均婚姻年齢は、夫45.6歳・妻42.5歳です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>厚生労働省の人口動態統計（2025年・確定数）では、<strong>再婚の平均婚姻年齢は夫45.6歳・妻42.5歳</strong>でした。初婚（夫31.0歳・妻29.7歳）より、<strong>夫は14.6歳、妻は12.8歳高く</strong>なっています（差は当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>1995年（夫40.3歳・妻36.9歳）からの30年間で、再婚の平均婚姻年齢は<strong>夫が5.3歳、妻が5.6歳上昇</strong>しました。初婚の上昇幅（夫2.5歳・妻3.4歳）を上回っています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚した年齢別にみると、<strong>40〜44歳で結婚した夫の40.4%・妻の43.9%が再婚</strong>で、45〜49歳では夫の55.9%・妻の64.0%と半数を超えます（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>前婚の解消から<strong>10年以上たってからの再婚は夫22.8%・妻26.8%</strong>で、1995年の約2倍に増えています。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          再婚禁止期間の廃止（2024年4月）などの法律上のルールや、再婚の扱いを公表している結婚相談所については、<Link href="/knowledge/saikon/" className="text-[#A08447] underline">離婚後の再婚</Link>のページで整理しています。本ページでは、再婚する方の<strong>年齢</strong>に絞って統計をご紹介します。
        </p>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">再婚と初婚の平均婚姻年齢の推移</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            各年に結婚生活に入り、その年のうちに婚姻届を提出した方の平均婚姻年齢です。年齢は、結婚式を挙げたときと同居を始めたときのうち早いほうの年齢で集計されています。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>再婚の夫</th><th className={th}>再婚の妻</th><th className={th}>初婚の夫</th><th className={th}>初婚の妻</th><th className={th}>再婚と初婚の差（夫／妻）</th></tr>
              </thead>
              <tbody>
                {ageTrend.map((r) => (
                  <tr key={r.year} className={`border-t border-[#E5DCCF]${r === latest ? " bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td}${r === latest ? " font-medium" : ""}`}>{r.year}</td>
                    <td className={td}>{r.rh.toFixed(1)}歳</td><td className={td}>{r.rw.toFixed(1)}歳</td><td className={td}>{r.fh.toFixed(1)}歳</td><td className={td}>{r.fw.toFixed(1)}歳</td>
                    <td className={td}>{gap(r.rh, r.fh)}歳／{gap(r.rw, r.fw)}歳</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>再婚の平均婚姻年齢は、1995年から2025年までに夫が{gap(latest.rh, first.rh)}歳、妻が{gap(latest.rw, first.rw)}歳上昇しました。初婚の上昇幅は夫{gap(latest.fh, first.fh)}歳・妻{gap(latest.fw, first.fw)}歳で、再婚と初婚の年齢差は、1995年の夫{gap(first.rh, first.fh)}歳・妻{gap(first.rw, first.fw)}歳から、2025年には夫{gap(latest.rh, latest.fh)}歳・妻{gap(latest.rw, latest.fw)}歳に広がっています（差はいずれも当サイト算出）。</p>
            <p>初婚の平均婚姻年齢は2015年以降ほぼ横ばいですが、再婚の平均婚姻年齢は上昇が続いています。2025年の再婚の夫は前年と同じ45.6歳、再婚の妻は前年より0.2歳高い42.5歳でした。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：厚生労働省「人口動態統計（確定数）」再婚＝中巻 婚姻 第6表-3【再婚・夫】・第6表-4【再婚・妻】の全国値（<a href={T_C6_3} {...ext}>2025年夫</a>・<a href={T_C6_4} {...ext}>妻</a>、<a href={T_C6_2024_3} {...ext}>2024年夫</a>・<a href={T_C6_2024_4} {...ext}>妻</a>、<a href={T_C6_2020_3} {...ext}>2020年夫</a>・<a href={T_C6_2020_4} {...ext}>妻</a>、<a href={T_C6_2015_3} {...ext}>2015年夫</a>・<a href={T_C6_2015_4} {...ext}>妻</a>、<a href={T_C6_2010_3} {...ext}>2010年夫</a>・<a href={T_C6_2010_4} {...ext}>妻</a>）、2005年は中巻 第5表-3・5表-4（<a href={T_C5_2005_3} {...ext}>夫</a>・<a href={T_C5_2005_4} {...ext}>妻</a>）、1995年は中巻 第5表（<a href={T_C5_1995_3} {...ext}>再婚の夫</a>・<a href={T_C5_1995_4} {...ext}>再婚の妻</a>）。初婚＝<a href={T_9_11} {...ext}>上巻 婚姻 第9.11表「全婚姻－初婚別にみた年次別夫妻の平均婚姻年齢及び夫妻の年齢差」</a>（2025年版）。いずれも e-Stat、2026年12月3日確認。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">初婚・再婚の組合せ別にみた夫妻の年齢</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            2025年の婚姻48万9,158組を、夫妻の初婚・再婚の組合せで分けると次のとおりです。組合せ別の平均婚姻年齢は公表表に掲載されていないため、当サイトが各歳別の件数から算出した目安値を併記しています。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>組合せ</th><th className={th}>2025年の婚姻件数</th><th className={th}>割合</th><th className={th}>夫の年齢（平均／中央値）</th><th className={th}>妻の年齢（平均／中央値）</th><th className={th}>妻が年上</th><th className={th}>夫が10歳以上年上</th></tr>
              </thead>
              <tbody>
                {combos.map((c) => (
                  <tr key={c.label} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{c.label}</td><td className={td}>{fmt(c.n)}組</td><td className={td}>{c.pct}%</td>
                    <td className={td}>{c.hAvg}歳／{c.hMed}歳</td><td className={td}>{c.wAvg}歳／{c.wMed}歳</td><td className={td}>{c.wOlder}%</td><td className={td}>{c.h10}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p><strong>夫妻とも再婚</strong>の組合せは、夫の平均が49.5歳・妻の平均が46.0歳で、4つの組合せのなかでもっとも年齢が高くなっています。<strong>夫再婚・妻初婚</strong>では夫婦の年齢差が大きく、夫が10歳以上年上の夫婦が27.9%を占めます。<strong>夫初婚・妻再婚</strong>では妻が年上の夫婦が44.3%で、他の組合せより高い割合です（いずれも当サイト算出）。</p>
            <p>夫妻の一方または両方が再婚である婚姻の割合は、1995年の18.4%から2015年には26.8%まで上がり、2025年は23.8%でした。</p>
          </div>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>夫妻とも再婚</th><th className={th}>夫再婚・妻初婚</th><th className={th}>夫初婚・妻再婚</th><th className={th}>いずれかが再婚（計）</th></tr></thead>
              <tbody>
                {comboTrend.map((r) => (
                  <tr key={r.year} className="border-t border-[#E5DCCF]"><td className={td}>{r.year}</td><td className={td}>{r.both}%</td><td className={td}>{r.hOnly}%</td><td className={td}>{r.wOnly}%</td><td className={td}>{r.any}%</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：厚生労働省「人口動態統計（確定数）」<a href={T_9_5} {...ext}>上巻 婚姻 第9.5表「夫妻の初婚－再婚の組合せ別にみた年次別婚姻件数及び百分率」</a>（件数・割合・推移）、<a href={T_C5} {...ext}>中巻 婚姻 第5表「婚姻件数（当該年に結婚生活に入り届け出たもの），夫妻の初婚－再婚の組合せ・妻の結婚生活に入ったときの年齢（各歳）・夫の結婚生活に入ったときの年齢（各歳）別」</a>（年齢）。いずれも2025年版、e-Stat、2026年12月3日確認。
            年齢の列は2025年に結婚生活に入り届け出た30万7,524組（年齢不詳1組を除く）を対象に当サイトが算出した目安値です。平均は各歳の件数による加重平均に0.5歳を加えたもので、同じ方法で算出した再婚の夫45.7歳・再婚の妻42.5歳は、公表値（45.6歳・42.5歳）とほぼ一致します。80歳以上は80歳として計算しています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚した年齢別にみた再婚の割合</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            2025年に結婚生活に入り届け出た方を、結婚生活に入ったときの年齢（5歳階級）で分けた件数です。「再婚の割合」は、その年齢で結婚した方のうち再婚の方が占める割合、「再婚の年齢分布」は、再婚の方全体のうちその年齢の方が占める割合です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚したときの年齢</th><th className={th}>夫：初婚／再婚</th><th className={th}>夫：再婚の割合</th><th className={th}>夫：再婚の年齢分布</th><th className={th}>妻：初婚／再婚</th><th className={th}>妻：再婚の割合</th><th className={th}>妻：再婚の年齢分布</th></tr>
              </thead>
              <tbody>
                {byAge.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={td}>{r.age}</td>
                    <td className={td}>{fmt(r.hF)}／{fmt(r.hR)}</td><td className={`${td} font-medium`}>{r.hShare}%</td><td className={td}>{r.hDist}%</td>
                    <td className={td}>{fmt(r.wF)}／{fmt(r.wR)}</td><td className={`${td} font-medium`}>{r.wShare}%</td><td className={td}>{r.wDist}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>再婚の方がもっとも多い年齢層は、<strong>夫が35〜39歳（16.2%）、妻が30〜34歳（18.9%）</strong>です。ただし、40歳以上で再婚した方は夫の61.3%・妻の50.5%、50歳以上は夫の33.8%・妻の26.6%を占め、年齢の幅が広いことが再婚の特徴です。1995年には40歳以上の割合は夫44.9%・妻33.4%でした（割合はいずれも上巻 第9.7表-2の件数から当サイト算出）。</p>
            <p>結婚した年齢別の再婚の割合は、30代前半までは夫・妻とも15%未満ですが、40〜44歳では4割を超え、50〜54歳では夫の69.5%・妻の76.8%が再婚です。40代・50代で結婚相手を探す場合、同年代のお相手に婚歴がある場合は少なくないことが統計から読み取れます。年代ごとの婚活の状況は<Link href="/knowledge/40s/" className="text-[#A08447] underline">40代の婚活</Link>・<Link href="/knowledge/50s/" className="text-[#A08447] underline">50代の婚活</Link>のページもご覧ください。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：厚生労働省「人口動態統計（確定数）」<a href={T_9_7_1} {...ext}>上巻 婚姻 第9.7表-1【初婚】</a>・<a href={T_9_7_2} {...ext}>第9.7表-2【再婚】「結婚生活に入ったときの年齢（5歳階級）別にみた初婚－再婚・夫－妻・年次別婚姻件数」</a>、<a href={T_9_10} {...ext}>上巻 婚姻 第9.10表（年齢分布の百分率）</a>。いずれも2025年版、e-Stat、2026年12月3日確認。「65歳以上」は65〜69歳から80歳以上までの合計で、件数・再婚の割合・年齢分布は当サイトが合算・算出しています。19歳以下の行は省略しています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">前婚の解消から再婚までの期間</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            再婚した方が、前の婚姻の解消（離別・死別）から何年後に再婚したかを示す割合です。前婚解消年が不詳の方を除いた総数に対する割合です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>夫：1年未満</th><th className={th}>夫：3年未満</th><th className={th}>夫：10年以上</th><th className={th}>妻：1年未満</th><th className={th}>妻：3年未満</th><th className={th}>妻：10年以上</th></tr>
              </thead>
              <tbody>
                {interval.map((r) => (
                  <tr key={r.year} className="border-t border-[#E5DCCF]">
                    <td className={td}>{r.year}</td><td className={td}>{r.h1}%</td><td className={td}>{r.h3}%</td><td className={td}>{r.h10}%</td><td className={td}>{r.w1}%</td><td className={td}>{r.w3}%</td><td className={td}>{r.w10}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>1995年には、夫の24.9%・妻の21.0%が前婚の解消から1年未満で再婚していましたが、2025年は夫15.1%・妻14.0%に下がりました。反対に、<strong>10年以上たってからの再婚</strong>は夫10.0%→22.8%、妻12.5%→26.8%と約2倍になっています。再婚の平均婚姻年齢の上昇は、前婚の解消から再婚までの期間が長い方が増えていることとあわせて生じています。</p>
            <p>なお、妻の「1年未満」は2023年の12.8%から2024年に13.9%へ上がりました。2024年4月1日に女性の再婚禁止期間が廃止されていますが、統計からは両者の関係を判断できません。制度の内容は<Link href="/knowledge/saikon/" className="text-[#A08447] underline">離婚後の再婚</Link>のページをご覧ください。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：厚生労働省「人口動態統計（確定数）」<a href={T_9_6} {...ext}>上巻 婚姻 第9.6表「前婚解消後から再婚までの期間別にみた夫－妻・年次別再婚件数百分率（各届出年に結婚生活に入り届け出たもの）」</a>（2025年版、e-Stat、2026年12月3日確認）。「3年未満」は表の「1年未満」「1～2年」「2～3年」の合計で、当サイト算出です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">再婚件数と、離別・死別の内訳</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>2025年の婚姻48万9,158組のうち、夫が再婚の婚姻は8万5,552組（17.5%）、妻が再婚の婚姻は7万5,378組（15.4%）でした。再婚の割合の長期的な推移は<Link href="/knowledge/saikon/" className="text-[#A08447] underline">離婚後の再婚</Link>のページに掲載しています。</p>
            <p>前婚の解消理由をみると、再婚の夫のうち離別後の再婚は8万2,618人（96.6%）、死別後の再婚は2,934人（3.4%）でした。再婚の妻では、離別後が7万3,484人（97.5%）、死別後が1,894人（2.5%）です（合計・割合は当サイト算出）。再婚の大部分は離婚後の再婚です。死別後の再婚については<Link href="/knowledge/shibetsu-saikon/" className="text-[#A08447] underline">死別後の再婚</Link>のページで整理しています。</p>
            <p>本ページの平均婚姻年齢と年齢別の件数は「その年に結婚生活に入り、その年のうちに届け出た婚姻」（再婚の夫5万8,101人・再婚の妻5万2,754人）が対象で、上記の再婚件数（その年に届け出られたすべての婚姻）とは対象が異なります。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：厚生労働省「人口動態統計（確定数）」<a href={T_9_4} {...ext}>上巻 婚姻 第9.4表「年次・夫－妻別にみた初婚－再婚別婚姻件数及び再婚の占める割合」</a>、<a href={T_C4} {...ext}>中巻 婚姻 第4表「婚姻件数，都道府県（特別区－指定都市再掲）・夫妻の初婚－再婚（死別－離別）の組合せ別」</a>（いずれも2025年版、e-Stat）、<a href={MHLW_URL} {...ext}>厚生労働省「令和７（2025）年人口動態統計（確定数）の概況」</a>。2026年12月3日確認。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所で再婚のお相手を探す場合</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>IBJは「数字でIBJチェック！」の会員データ欄で、結婚歴（婚姻歴）の割合を<strong>初婚89.6%・再婚9.6%・再々婚以上0.8%</strong>と公表しています（2026年9月時点）。人口動態統計の再婚の割合（2025年の婚姻で夫17.5%・妻15.4%）は婚姻した方の割合であり、相談所の在籍会員の割合とは対象が異なるため、単純には比較できません。</p>
            <p>統計からは、再婚の方が結婚する年齢は40代以降に広く分布していることが分かります。お子さまがいる方の再婚については<Link href="/knowledge/single-mother/" className="text-[#A08447] underline">シングルマザーの婚活</Link>・<Link href="/knowledge/single-father/" className="text-[#A08447] underline">シングルファザーの再婚</Link>、相談所の費用は<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の費用</Link>のページで整理しています。再婚の方の入会可否や再婚向けのコースは相談所によって異なりますので、無料相談の際にご確認ください。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">
            出典：<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（2026年12月3日確認）。IBJの会員データであり、他の連盟・相談所の会員構成を示すものではありません。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/saikon/" className={pill}>離婚後の再婚</Link>
            <Link href="/knowledge/shibetsu-saikon/" className={pill}>死別後の再婚</Link>
            <Link href="/knowledge/saikon-30dai/" className={pill}>39歳の再婚（1歳ごとの件数と割合）</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活</Link>
            <Link href="/knowledge/50s/" className={pill}>50代の婚活</Link>
            <Link href="/knowledge/single-mother/" className={pill}>シングルマザーの婚活</Link>
            <Link href="/knowledge/single-father/" className={pill}>シングルファザーの再婚</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の費用</Link>
            <Link href="/knowledge/kichijoji/" className={pill}>吉祥寺（武蔵野市）の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/suginami/" className={pill}>杉並区の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/chiba-station/" className={pill}>千葉駅周辺の結婚相談所</Link>
            <Link href="/knowledge/numazu/" className={pill}>沼津市の結婚相談所・婚活支援</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

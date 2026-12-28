import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次統計・公式公表値から転記（2026-12-01 確認。2025年の未婚割合は 2026-12-28 に追加）。
// ・20〜24歳・25〜29歳・30〜34歳女性の未婚割合と推移（1980〜2020年）：国立社会保障・人口問題研究所「人口統計資料集（2026年版）」表6-24（総務省統計局『国勢調査報告』。2015年・2020年は不詳補完値）
// ・2025年の20〜24歳・25〜29歳・30〜34歳女性の未婚割合：総務省統計局「令和7年国勢調査 人口等基本集計結果 結果の概要」（2026年9月29日公表）表Ⅲ－２（不詳補完値。2026-12-28 確認）
// ・未婚女性に対する初婚率（20〜24歳・25〜29歳・30〜34歳、1990〜2020年）：同 表6-9（2020年は不詳補完値にもとづく）
// ・初婚の妻の平均年齢の推移（1990年25.9歳→2024年29.8歳、同居または挙式時の年齢）：同 表6-12
// ・各歳別の妻の初婚・再婚件数、届出時の妻の平均初婚年齢29.6歳：厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 第1表「婚姻件数，届出時の年齢（各歳）・夫－妻・初婚－再婚別」
//   令和7年（2025年）＝e-Stat stat_infid=000040503822、令和6年（2024年）＝stat_infid=000040320546（CSVを当サイトが集計。20代の合計・構成比・再婚の割合は当サイト算出）
// ・未婚女性の結婚意思（20〜24歳86.2%・25〜29歳84.0%ほか）、25〜29歳女性の交際経験71.2%、25〜34歳女性の独身理由「適当な相手にまだめぐり会わない」48.1%：国立社会保障・人口問題研究所「第16回出生動向基本調査（2021年）結果の概要」（2022年9月9日公表）・報告書（2023年8月31日）図表1-1-2・1-3-2・2-2-1
// ・IBJの会員の年代構成・男女比（2026年9月時点）：IBJ「数字でIBJチェック！」。20代女性と20代男性の人数比は当サイト算出
// ・IBJの成婚者の年齢の最頻値（女性30歳）、20代の総入会者数が5年で2.2倍（女性約1.9倍）：IBJ結婚みらい研究所「データが導く『結婚できる人』の平均像と、加速する20代婚活のリアル」（2026年4月9日）
// ・年代別の在籍日数の中央値（20代187日）とお見合いからの交際率（20代44.6%）：IBJ結婚みらい研究所「若者はなぜ『すぐ』に結婚を決められるのか？データが暴く、20代の“タイパ婚活”」（2026年4月16日）
// ・相談所の20代向け割引・入会資格・20代のデータ：パートナーエージェント「U29プラン」、ツヴァイ「20代割」、リングベル「20代割について」「よくある質問」、フィオーレ「20代応援プラン」の各公式ページ（いずれも2026-12-01確認）
// ・公的な結婚支援の20代向け無料化・補助：とやまマリッジサポートセンター「マッチングシステム」、いしかわ結婚支援センター「『いしかわ縁結びマッチング登録キャンペーン！』実施中！」（公開日2026年10月1日）、婚活やまなし「【20代応援】婚活スタート！最大10万円サポート」（更新日2026年11月12日）。詳細は当サイト /knowledge/toyama/・/knowledge/ishikawa/・/knowledge/yamanashi/
// ・民間の費用：当サイト /knowledge/cost/ の24社実査値
// ・確認できなかったこと：第16回出生動向基本調査の報告書・概要に、未婚者の「希望する結婚年齢」の集計は見当たらなかった（本文に記載）

const CENSUS2025_URL = "https://www.stat.go.jp/data/kokusei/2025/kekka/pdf/outline_01.pdf";
const IPSS_URL = "https://www.ipss.go.jp/syoushika/tohkei/Popular/Popular2026.asp?chap=6";
const ESTAT_2025_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040503822";
const ESTAT_2024_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040320546";
const JNFS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou16/doukou16_gaiyo.asp";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const IBJ_LAB_286_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/286/";
const IBJ_LAB_495_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/495/";
const PA_U29_URL = "https://www.p-a.jp/uvalue/";
const ZWEI_20S_URL = "https://www.zwei.com/price/20s/";
const RINGBELL_20S_URL = "https://ringbell-marriage.com/price/20s";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const FIORE_20S_URL = "https://www.total-marriage.com/pricing/twenties/";
const TOYAMA_URL = "https://www.msc-toyama.jp/omiai/index.php";
const ISHIKAWA_URL = "https://kekkon.i-oyacomi.net/news/2026/02/17/219/";
const YAMANASHI_URL = "https://www.pref.yamanashi.jp/kekkon-portal/jigyo/oshirase/oshirase097.html";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 表6-24 女性の未婚割合（%）。2025年は総務省統計局 令和7年国勢調査 人口等基本集計 結果の概要 表Ⅲ－２
const mikonTrend = [
  { year: "1980年", a: "77.8", b: "24.0", c: "9.1" },
  { year: "1990年", a: "86.0", b: "40.4", c: "13.9" },
  { year: "2000年", a: "88.0", b: "54.0", c: "26.6" },
  { year: "2010年", a: "89.6", b: "60.3", c: "34.5" },
  { year: "2015年", a: "91.8", b: "63.2", c: "36.6" },
  { year: "2020年", a: "93.0", b: "65.8", c: "38.5" },
  { year: "2025年", a: "94.9", b: "68.9", c: "41.9" },
];

// 表6-9 未婚女性に対する初婚率（‰）
const firstRate = [
  { year: "1990年", a: "62.47", b: "167.36", c: "90.50" },
  { year: "2000年", a: "48.39", b: "118.36", c: "80.45" },
  { year: "2010年", a: "34.37", b: "96.66", c: "80.19" },
  { year: "2020年", a: "20.67", b: "69.34", c: "56.78" },
];

// 婚姻 第1表（届出時の妻の年齢）2025年の初婚・再婚、2024年の初婚
const byAge = [
  { age: 20, f25: 3815, r25: 70, f24: 3979 },
  { age: 21, f25: 5749, r25: 129, f24: 6141 },
  { age: 22, f25: 9150, r25: 249, f24: 9790 },
  { age: 23, f25: 15274, r25: 409, f24: 15872 },
  { age: 24, f25: 25897, r25: 635, f24: 25892 },
  { age: 25, f25: 36920, r25: 972, f24: 35966 },
  { age: 26, f25: 43214, r25: 1246, f24: 42317 },
  { age: 27, f25: 44471, r25: 1656, f24: 42829 },
  { age: 28, f25: 40839, r25: 2035, f24: 38691 },
  { age: 29, f25: 35076, r25: 2347, f24: 34615 },
];
const WIFE_FIRST_TOTAL_2025 = 413780;
const WIFE_FIRST_TOTAL_2024 = 409361;
const sum = (k: "f25" | "r25" | "f24", from = 20, to = 29) =>
  byAge.filter((r) => r.age >= from && r.age <= to).reduce((s, r) => s + r[k], 0);
const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);

export const metadata: Metadata = {
  title: "20代女性の婚活｜25〜29歳の未婚は68.9%、2025年に20代で初婚した女性は26万405人",
  description:
    "2025年国勢調査では25〜29歳女性の68.9%が未婚でした。2025年の人口動態統計では、初婚の妻の62.9%が20代です。出生動向基本調査の結婚意思、結婚相談所の20代女性のデータ、20代向けの割引と県の登録料無料化を公式情報で整理しています。",
  alternates: { canonical: "/knowledge/20s/" },
};

const faqs = [
  {
    q: "20代後半の女性で独身の人はどのくらいいますか？",
    a: "総務省統計局の令和7年（2025年）国勢調査では、25〜29歳女性の未婚割合は68.9%、20〜24歳女性は94.9%でした（不詳補完値）。1990年の25〜29歳女性は40.4%（国立社会保障・人口問題研究所「人口統計資料集」）で、35年間で28.5ポイント上昇しています（差は当サイト算出）。5歳幅の値のため、各歳の目安としてご覧ください。",
  },
  {
    q: "20代で初婚する女性は1年に何人いますか？",
    a: "厚生労働省の人口動態統計（2025年・確定数）では、婚姻届を出したときに20〜29歳だった初婚の妻は260,405人で、初婚の妻全体（413,780人）の62.9%でした（当サイト算出）。各歳では27歳が44,471人でもっとも多く、2024年も27歳が最多でした。年齢は婚姻届を出したときの年齢です。",
  },
  {
    q: "20代女性で結婚相談所を利用するのは早いですか？",
    a: "早すぎるとはいえません。IBJの2026年9月時点の会員データでは、女性会員の16.5%が20代でした。IBJ結婚みらい研究所は、20代の総入会者数が過去5年間で2.2倍（女性は約1.9倍）になったと公表しています。一方、20代女性は会員全体では少数派のため、入会前に希望する年齢層の会員数を確認することをおすすめします。",
  },
  {
    q: "20代向けの割引がある結婚相談所はありますか？",
    a: "当サイトが2026年12月1日に公式サイトで確認した範囲では、パートナーエージェント（U29プラン）、ツヴァイ（20代割）、リングベル（20代割）、フィオーレ（20代応援プラン）が20代向けの割引を設けていました。割引の対象は初期費用が中心で、成婚料は割引されない相談所があります。適用条件は契約日時点の年齢で判定されるため、各社の公式サイトでご確認ください。",
  },
  {
    q: "20代なら公的な結婚支援を無料で使えますか？",
    a: "一部の県で無料化や補助があります。とやまマリッジサポートセンター（富山県）は20代までの方の入会登録料を無料としており、いしかわ結婚支援センター（石川県）は2027年3月31日までのキャンペーンで新規登録の20歳代を無料としています。山梨県は、県に登録された民間の結婚相談所に20代が入会する場合、初期費用を最大10万円支援しています（2027年2月28日までの入会が対象）。お住まいの都道府県の制度は各公式サイトでご確認ください。",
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
  headline: "20代女性の婚活｜未婚割合・各歳別の初婚件数・結婚意思と、結婚相談所の20代向け制度",
  description: "国勢調査にもとづく20代女性の未婚割合、人口動態統計の各歳別の初婚件数、出生動向基本調査の結婚意思、結婚相談所が公表している20代のデータと割引、県の20代向け支援を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-01",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/20s/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "20代女性の婚活", item: "https://mu-su-bi-ba.com/knowledge/20s/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function Knowledge20s() {
  const first20s = sum("f25");
  const first20s24 = sum("f24");
  const re20s = sum("r25");
  const first2024 = sum("f25", 20, 24);
  const first2529 = sum("f25", 25, 29);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "20代女性の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          20代女性の婚活｜未婚割合・各歳別の初婚件数・結婚意思と、結婚相談所の20代向け制度
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月28日（2025年国勢調査の未婚割合は同日に総務省統計局の公表資料で確認。その他の統計値・相談所の公表値・自治体の制度は、いずれも2026年12月1日に国立社会保障・人口問題研究所、e-Stat、各社・各センターの公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結論：初婚する女性の6割強は20代で、20代後半は未婚の人がもっとも結婚する年齢層です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年国勢調査では、<strong>25〜29歳女性の68.9%、20〜24歳女性の94.9%が未婚</strong>でした。25〜29歳は1990年（40.4%）から28.5ポイント上昇しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年に<strong>20代で初婚の婚姻届を出した女性は{fmt(first20s)}人</strong>で、初婚の妻全体の{pct(first20s, WIFE_FIRST_TOTAL_2025)}%でした。各歳では27歳（{fmt(44471)}人）が最多です（人口動態統計・確定数。構成比は当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>未婚女性1,000人あたりの1年間の初婚数は、<strong>25〜29歳が69.34人</strong>で、年齢層別ではもっとも高い値でした（2020年）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの会員では、20代は<strong>女性会員の16.5%・男性会員の8.3%</strong>です（2026年9月時点）。4社の相談所が20代向けの割引を、富山県・石川県・山梨県が20代向けの無料化や補助を設けています（2026年12月1日確認）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">20代女性の未婚割合の推移（国勢調査）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            各年齢層の女性人口に占める未婚の人の割合です。比較のため30〜34歳も掲載しています。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>20〜24歳</th><th className={th}>25〜29歳</th><th className={th}>30〜34歳（参考）</th></tr></thead>
              <tbody>
                {mikonTrend.map((r) => (
                  <tr key={r.year} className="border-t border-[#E5DCCF]"><td className={td}>{r.year}</td><td className={td}>{r.a}%</td><td className={`${td} font-medium`}>{r.b}%</td><td className={td}>{r.c}%</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            25〜29歳女性の未婚割合は、1980年の24.0%から2025年の68.9%へと約2.9倍になりました（当サイト算出）。1980年には25〜29歳女性で未婚の人は約4人に1人でしたが、2025年には3人に2人を超えています。20〜24歳は1990年以降、8割台後半から9割台で推移しています。
          </p>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IPSS_URL} {...ext}>国立社会保障・人口問題研究所「人口統計資料集（2026年版）」</a> 表6-24（総務省統計局『国勢調査報告』。2015年・2020年は不詳補完値。2026年12月1日確認）、2025年は<a href={CENSUS2025_URL} {...ext}>総務省統計局「令和7年国勢調査 人口等基本集計結果 結果の概要」</a> 表Ⅲ－２（不詳補完値。2026年9月29日公表・2026年12月28日確認）。倍率は当サイト算出。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">未婚女性が1年間に初婚する割合</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            その年齢層の未婚女性1,000人のうち、1年間に初婚した人の数です。2020年は25〜29歳が69.34人で、30〜34歳（56.78人）や20〜24歳（20.67人）を上回り、すべての年齢層の中でもっとも高い値でした。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>20〜24歳（‰）</th><th className={th}>25〜29歳（‰）</th><th className={th}>30〜34歳（‰）</th></tr></thead>
              <tbody>
                {firstRate.map((r) => (
                  <tr key={r.year} className="border-t border-[#E5DCCF]"><td className={td}>{r.year}</td><td className={td}>{r.a}</td><td className={`${td} font-medium`}>{r.b}</td><td className={td}>{r.c}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            25〜29歳の率は1990年の167.36から2020年の69.34へと半分以下になっています。率は年齢層の未婚女性全体の平均で、婚活をしている人に限った値ではありません。2020年は新型コロナウイルス感染症の影響で婚姻が少なかった年であることにもご留意ください。
          </p>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IPSS_URL} {...ext}>国立社会保障・人口問題研究所「人口統計資料集（2026年版）」</a> 表6-9（2020年は不詳補完値にもとづく。2026年12月1日確認）。‰は1,000人あたりの人数です。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">20〜29歳で婚姻届を出した女性の数（各歳別）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            厚生労働省の人口動態統計（確定数）の保管統計表から、婚姻届を出したときの妻の年齢が20〜29歳の件数を抜き出しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>届出時の妻の年齢</th><th className={th}>2025年 初婚</th><th className={th}>2025年 再婚</th><th className={th}>2024年 初婚</th></tr>
              </thead>
              <tbody>
                {byAge.map((r) => (
                  <tr key={r.age} className={`border-t border-[#E5DCCF]${r.age === 27 ? " bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td}${r.age === 27 ? " font-medium" : ""}`}>{r.age}歳</td>
                    <td className={td}>{fmt(r.f25)}人</td><td className={td}>{fmt(r.r25)}人</td><td className={td}>{fmt(r.f24)}人</td>
                  </tr>
                ))}
                <tr className="border-t border-[#E5DCCF] font-medium"><td className={td}>20〜29歳 計</td><td className={td}>{fmt(first20s)}人</td><td className={td}>{fmt(re20s)}人</td><td className={td}>{fmt(first20s24)}人</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>2025年の初婚の妻は全体で{fmt(WIFE_FIRST_TOTAL_2025)}人で、そのうち20〜24歳が{fmt(first2024)}人（{pct(first2024, WIFE_FIRST_TOTAL_2025)}%）、25〜29歳が{fmt(first2529)}人（{pct(first2529, WIFE_FIRST_TOTAL_2025)}%）でした。20代の合計は{pct(first20s, WIFE_FIRST_TOTAL_2025)}%で、2024年（{pct(first20s24, WIFE_FIRST_TOTAL_2024)}%）とほぼ同じです（いずれも当サイト算出）。</p>
            <p>20代の妻の婚姻のうち再婚は{pct(re20s, first20s + re20s)}%にとどまり（当サイト算出）、20代の結婚はほとんどが初婚です。同じ表によると、届出時の妻の平均初婚年齢は2025年で29.6歳でした。初婚年齢の長期的な推移は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と平均初婚年齢</Link>をご覧ください。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 第1表「婚姻件数，届出時の年齢（各歳）・夫－妻・初婚－再婚別」（<a href={ESTAT_2025_URL} {...ext}>令和7年（2025年）</a>・<a href={ESTAT_2024_URL} {...ext}>令和6年（2024年）</a>、e-Stat。2026年12月1日確認）。合計・構成比・再婚の割合は当サイト算出です。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">20代の未婚女性の結婚意思と交際の状況（2021年調査）</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目（未婚女性）</th><th className={th}>20〜24歳</th><th className={th}>25〜29歳</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF]"><td className={td}>「いずれ結婚するつもり」（2021年）</td><td className={td}>86.2%</td><td className={td}>84.0%</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={td}>同（前回2015年）</td><td className={td}>91.4%</td><td className={td}>88.6%</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={td}>「一生結婚するつもりはない」（2021年）</td><td className={td}>13.1%</td><td className={td}>14.8%</td></tr>
                <tr className="border-t border-[#E5DCCF]"><td className={td}>異性の恋人との交際経験がある（2021年）</td><td className={td}>―</td><td className={td}>71.2%</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>国立社会保障・人口問題研究所は、20〜24歳女性の「いずれ結婚するつもり」が前回の91.4%から86.2%へ減ったことを、とくに減少が大きかった層の一つとして挙げています。それでも20代の未婚女性の8割以上が結婚の意思を持っています。</p>
            <p>独身でいる理由（3つまで選択）は、18〜24歳では「結婚するにはまだ若すぎる」「結婚する必要性をまだ感じない」「今は仕事（または学業）にうちこみたい」が上位です。25〜34歳の女性では「適当な相手にまだめぐり会わない」が48.1%でもっとも多く選ばれていました。20代後半から、相手との出会いが課題になることがうかがえます。</p>
            <p>なお、同調査の報告書と概要では、未婚者が希望する結婚年齢の集計を確認できませんでした（2026年12月1日時点）。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JNFS_URL} {...ext}>国立社会保障・人口問題研究所「第16回出生動向基本調査（結婚と出産に関する全国調査）」</a>結果の概要（2022年9月9日公表）・報告書（2023年8月31日）の図表1-1-2・1-3-2（概要版図表1-7）・2-2-1（概要版図表2-3）。2026年12月1日確認。25〜29歳の結婚意思の値は図表の数値ラベルから転記しています。値は2021年の調査で、主な集計対象は18〜34歳の未婚者です。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所の会員・成婚者に占める20代</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>IBJが公表している2026年9月時点の会員データでは、<strong>20代は女性会員の16.5%、男性会員の8.3%</strong>でした。会員の男女比（女性44.1%・男性55.9%）とあわせて計算すると、20代の女性会員は20代の男性会員の約1.6倍です（当サイト算出：44.1×16.5÷（55.9×8.3））。女性会員でもっとも多いのは30代前半（27.9%）で、20代の女性が同世代の男性を希望する場合、相手の候補は限られることになります。</p>
            <p>IBJ結婚みらい研究所の2025年の成婚データ（成婚者19,112名）では、成婚した女性の年齢の最頻値は30歳で、女性の成婚者数は25歳から29歳にかけて大きく増えています。20代の総入会者数は過去5年間で2.2倍（女性は約1.9倍）になりました。</p>
            <p>同研究所によると、成婚までの在籍日数の中央値は<strong>20代が187日（約6.2か月）</strong>で、30代の244日、40代の329日より短い一方、お見合いから交際に進む割合（中央値）は20代44.6%・30代44.3%・40代46.0%で、年代による差はほとんどありませんでした。20代の活動期間の短さは、交際率の高さよりもお見合いを組むペースによるものと同研究所は分析しています。いずれも男女を合わせた値です。</p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（2026年9月時点の会員データ）、IBJ結婚みらい研究所「<a href={IBJ_LAB_286_URL} {...ext}>データが導く『結婚できる人』の平均像と、加速する20代婚活のリアル</a>」（2026年4月9日）・「<a href={IBJ_LAB_495_URL} {...ext}>若者はなぜ『すぐ』に結婚を決められるのか？データが暴く、20代の“タイパ婚活”</a>」（2026年4月16日）。いずれも2026年12月1日確認。IBJ加盟相談所の会員のデータで、相談所全体の値ではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">20代向けの割引がある結婚相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトがレビューしている相談所のうち、公式サイトで20代向けの割引を確認できたものは次のとおりです。金額はいずれも税込で、2026年12月1日時点の公式表示です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>割引の内容</th><th className={th}>対象・注意点</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/review/partner-agent/" className="text-[#A08447] underline">パートナーエージェント</Link>（<a href={PA_U29_URL} {...ext}>U29プラン</a>）</td><td className={td}>オンラインコース：初期費用66,000円→44,000円、月会費14,300円→12,100円。コンシェルジュコース：初期費用132,000円→110,000円、月会費18,700円→16,500円。登録料33,000円は共通</td><td className={td}>入会資格は男女とも20〜29歳。成婚料220,000円は別途</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/review/zwei/" className="text-[#A08447] underline">ツヴァイ</Link>（<a href={ZWEI_20S_URL} {...ext}>20代割</a>）</td><td className={td}>ご紹介プラン：入会料金118,800円→60,500円、月会費15,950円→12,100円。成婚料0円</td><td className={td}>契約日時点で20代の方。入会時の提出書類で年齢を確認</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/review/ringbell/" className="text-[#A08447] underline">リングベル</Link>（<a href={RINGBELL_20S_URL} {...ext}>20代割</a>）</td><td className={td}>入会金から20,000円割引（ベーシックプラン55,000円→35,000円、ハイブリッドプラン119,800円→99,800円）。月会費・成婚料は通常どおり</td><td className={td}>入会日（契約日）時点で29歳以下。女性の入会資格は満20〜39歳</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/review/fiore/" className="text-[#A08447] underline">フィオーレ</Link>（<a href={FIORE_20S_URL} {...ext}>20代応援プラン</a>）</td><td className={td}>フィオーレコースの入会時初期費用が15%割引（ショートプラン320,100円→272,052円ほか）。月会費5,830円は変わらず、成婚料0円</td><td className={td}>契約日時点で20〜29歳。他の割引と併用不可</td></tr>
                </tbody>
              </table>
            </div>
            <p>相談所が公表している20代のデータには次のものがあります。リングベルは、2025年4月〜2026年3月の新規入会者のうち女性の35.4%が20代で、20代で成婚退会した方の活動期間は5か月がもっとも多いと公表しています。フィオーレは、2025年に退会した20代の本会員293名のうち176名が成婚し（成婚率60.1%）、20代の会員の7割が20代の相手と成婚したと掲載しています。いずれも各社の自社集計で、当サイトが独自に検証した値ではありません。</p>
            <p className="text-xs text-[#2C2C2C]/55">出典：各社公式ページ（<a href={PA_U29_URL} {...ext}>パートナーエージェント「U29プラン」</a>・<a href={ZWEI_20S_URL} {...ext}>ツヴァイ「20代割」</a>・<a href={RINGBELL_20S_URL} {...ext}>リングベル「20代割について」</a>・<a href={RINGBELL_FAQ_URL} {...ext}>リングベル「よくある質問」</a>・<a href={FIORE_20S_URL} {...ext}>フィオーレ「20代応援プラン」</a>）。いずれも2026年12月1日確認。ここに掲載していない相談所に20代向けの割引がないことを示すものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">20代は登録料が無料・補助になる公的な結婚支援</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>都道府県の結婚支援センターや補助制度には、20代を対象に費用を軽くしているものがあります。当サイトの各ページで詳しく紹介しています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県・制度</th><th className={th}>20代の扱い</th><th className={th}>期間・条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/toyama/" className="text-[#A08447] underline">富山県</Link>「とやまマリッジサポートセンター（adoor）」</td><td className={td}>入会登録料（通常10,000円・2年間有効）が20代までの方は無料。お引き合わせ時は1回2,000円</td><td className={td}>18歳以上の独身の方。県外在住でも登録可</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/ishikawa/" className="text-[#A08447] underline">石川県</Link>「いしかわ縁結びマッチング」登録キャンペーン</td><td className={td}>利用登録料（通常10,000円・2年間）が20歳代は無料、30歳代は5,000円</td><td className={td}>2026年10月1日〜2027年3月31日。新規登録のみ（更新は対象外）。年齢は申込み時点</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/yamanashi/" className="text-[#A08447] underline">山梨県</Link>「【20代応援】婚活スタート！最大10万円サポート」</td><td className={td}>県に登録された民間の結婚相談所の初期費用（入会料・登録料）を最大10万円減額</td><td className={td}>県内在住・在勤で、入会時点で20〜29歳の未婚の方。2026年7月1日〜2027年2月28日の新規入会</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TOYAMA_URL} {...ext}>とやまマリッジサポートセンター「マッチングシステム」</a>、<a href={ISHIKAWA_URL} {...ext}>いしかわ結婚支援センター「『いしかわ縁結びマッチング登録キャンペーン！』実施中！」</a>（公開日2026年10月1日）、<a href={YAMANASHI_URL} {...ext}>婚活やまなし「【20代応援】婚活スタート！最大10万円サポート」</a>（更新日2026年11月12日）。いずれも2026年12月1日確認。期間のある制度は終了日以降に内容が変わる可能性があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">民間の結婚相談所の費用の目安</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed">
            当サイトが24社の公式サイトを実査した結果、3項目（初期費用・月会費・成婚料）をすべて公表している22社で、1年で成婚退会した場合の総額は125,400円〜807,400円（中央値399,200円）でした。この値は年齢による割引を含まない通常料金にもとづきます。20代向けの割引は初期費用が中心のため、月会費と成婚料を含めた総額で比べることをおすすめします。詳しくは<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の料金比較</Link>をご覧ください。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">無料相談で確認したい3つの質問</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>20代向けの割引は何に適用され、いつの年齢で判定されますか</strong>：割引の対象が初期費用だけか、月会費や成婚料にも及ぶかは相談所によって異なります。契約日時点の年齢で判定する相談所が多いため、30歳の誕生日が近い方は手続きの時期も確認すると安心です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>私が希望する年齢層の男性会員は何人いますか</strong>：20代の男性会員は女性会員より少ないため、希望する年齢幅で絞り込んだ人数を確認すると、活動の見通しを立てやすくなります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>20代の女性会員の成婚までの期間と、月のお見合い件数の目安はどのくらいですか</strong>：在籍期間の長さは活動のペースで変わるため、具体的な件数と期間を聞くと、費用の総額も見積もりやすくなります。</span></li>
          </ol>
        </section>

        <A8Banner ad="purekon" />

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と平均初婚年齢</Link>
            <Link href="/review/purekon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">ピュア婚（恋愛経験が少ない男女専門）の評判・料金</Link>
            <Link href="/compare/30s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30代向けの相談所比較</Link>
            <Link href="/knowledge/40s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">40代の婚活の現状</Link>
            <Link href="/knowledge/toyama/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">富山県の結婚支援（20代は登録料無料）</Link>
            <Link href="/knowledge/ishikawa/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">いしかわ結婚支援センター</Link>
            <Link href="/knowledge/yamanashi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">山梨県の20代の初期費用支援</Link>
            <Link href="/knowledge/seikon-ritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">成婚率の見方</Link>
            <Link href="/knowledge/kofu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">甲府市の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/tahara/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">田原市の婚活支援</Link>
            <Link href="/knowledge/yokkaichi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">四日市市の婚活支援</Link>
            <Link href="/knowledge/marugame/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">丸亀市の婚活支援</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">24社の料金比較</Link>
            <Link href="/knowledge/20s-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">20代男性の婚活</Link>
            <Link href="/knowledge/20s-deai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">20代で出会いがない人の割合ときっかけ</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金比較（一覧）</Link>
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

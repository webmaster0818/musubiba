import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値は公式の公表値から転記・計算（2026-12-25 に当サイトが直接取得して確認）。計算は scripts/calc.py と各 CSV。
// ■ IBJ「成婚白書 2024年度版」https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf（ページは紙面の番号。PDFの枚数は＋1）
//   p.14 言葉の補足：成婚率＝成婚者÷（成婚者＋退会者）。成婚者＝IBJネットワーク内で成婚退会、退会者＝成婚せずに退会。成婚者15,374名
//   p.19 図2_7 年齢層ごとの成婚率（棒グラフの数値ラベルを転記）。女性36.4・35.8・30.3・22.5・15.7／男性42.5・49.0・46.2・39.0・23.6
//   p.17 図2_4・2_5 お見合い数（40代以上の女性：成婚者11・退会者3、男性14・2）、p.20 図2_9 女性の成婚相手（中央値）
//   p.23 図2_13 女性 年齢層×年収（年収公開者のみ）、p.24 図2_15 年収公開46.1%・非公開24.0%、p.26 都市・地方の定義、p.29 図3_7・3_8
// ■ IBJ「成婚白書 2023年度版」https://www.ibjapan.jp/information/wp-content/uploads/2024/04/2023IBJseikon_hakusyo.pdf
//   p.34 成婚しやすさ（女性40〜44歳78.3・45〜49歳60.7）、p.35 年齢分布、p.36・37 年齢別の成婚者像（中央値）。年齢層別の「成婚率」は掲載なし（全50枚を目視）
// ■ IBJ結婚みらい研究所（2025年のデータ）
//   /760/ 女性の成婚者9,543名・退会者24,382名（9,543÷33,925=28.1%）、1か月あたり申受数 20代48.5・30代35.7・40代24.8
//   /1364/ 女性の成婚者 20代1,938名・30代5,662名、/871/ 50代以上の女性520名 → 40代は差引 1,423名（14.9%）
//   /495/ 在籍日数の中央値 20代187日・30代244日・40代329日（男女計・図のラベル）
//   全記事一覧（WP の投稿一覧44本）を確認し、2025年の女性の年齢層別成婚率は掲載なし
// ■ 公的統計：令和7年国勢調査 不詳補完値 第4-3表（statInfId=000040506666）、令和7年人口動態統計 婚姻 第1表（statInfId=000040503822）
// ■ 24社の公式サイト：crawl24.py（1社最大10ページ・21社で計193ページ）＋コラム記事。ツヴァイは403、エン婚活エージェントは503、スマリッジはメンテナンス表示のため対象外
// ■ 書き分け：24社の全体の成婚率と定義は seikon-ritsu、40〜44歳の各歳別の婚姻件数は 40s、成婚・退会女性の全体比較は konkatsu-umakuikanai-josei。本ページは40代女性の成婚率と成婚者の活動量に限定

const CHECKED = "2026年12月25日";
const H24 = "https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf";
const H23 = "https://www.ibjapan.jp/information/wp-content/uploads/2024/04/2023IBJseikon_hakusyo.pdf";
const LAB = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/";
const CENSUS = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506666";
const VITAL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040503822";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const lnk = "text-[#A08447] underline";

// 2024年度版 図2_7・図3_7・図3_8（%）
const rates = [
  { age: "29歳以下", f: 36.4, m: 42.5, fc: "37.1", fr: "34.3" },
  { age: "30〜34歳", f: 35.8, m: 49.0, fc: "35.3", fr: "37.4" },
  { age: "35〜39歳", f: 30.3, m: 46.2, fc: "29.5", fr: "33.0" },
  { age: "40〜44歳", f: 22.5, m: 39.0, fc: "21.7", fr: "24.9" },
  { age: "45歳以上", f: 15.7, m: 23.6, fc: "15.8", fr: "15.8" },
];

// 2023年度版 p.34・35・37（女性・中央値）。ease＝成婚しやすさ、won／act＝成婚者・活動会員に占める割合
const women23 = [
  { age: "30〜34歳", days: 252, sent: 25, got: "87", omiai: 11, kosai: 4, ease: "131.8", won: "33.2", act: "25.1" },
  { age: "35〜39歳", days: 273, sent: 29, got: "115", omiai: 11, kosai: 4, ease: "93.4", won: "26.1", act: "28.0" },
  { age: "40〜44歳", days: 311, sent: 34, got: "120", omiai: 12, kosai: 5, ease: "78.3", won: "12.3", act: "15.7" },
  { age: "45〜49歳", days: 312.5, sent: 25, got: "93.5", omiai: 10, kosai: 4, ease: "60.7", won: "5.2", act: "8.6" },
];
const perMonth = (n: number, days: number) => ((n / days) * 30).toFixed(1);

// 2024年度版 図2_9（女性の成婚相手・中央値）
const partner = [
  { age: "30〜34歳", pAge: "34歳", gap: "2歳上", inc: "650万円" },
  { age: "35〜39歳", pAge: "39歳", gap: "3歳上", inc: "650万円" },
  { age: "40〜44歳", pAge: "45歳", gap: "3歳上", inc: "650万円" },
  { age: "45歳以上", pAge: "53歳", gap: "2歳上", inc: "750万円" },
];

// 人口動態統計 2025年 妻の届出時年齢／国勢調査 2025年 女性
const national = [
  { age: "35〜39歳", first: 34115, re: 12123, mikon: "29.7", ribetsu: "6.1" },
  { age: "40〜44歳", first: 11870, re: 9129, mikon: "23.1", ribetsu: "8.1" },
  { age: "45〜49歳", first: 4682, re: 8202, mikon: "20.4", ribetsu: "9.9" },
];
const fmt = (n: number) => n.toLocaleString("ja-JP");

const TITLE = "結婚相談所の40代女性の成婚率｜40〜44歳22.5%・45歳以上15.7%【IBJ成婚白書】";
const DESCRIPTION =
  "結婚相談所の40代女性の成婚率は、IBJの成婚白書（2024年）で40〜44歳22.5%、45歳以上15.7%です。分母の定義、他の年代や男性との差、成婚した40代女性のお見合い数・在籍日数・相手の年齢、24社の公表状況を整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/seikonritsu-40dai-josei/" },
};

const faqs = [
  {
    q: "結婚相談所の40代女性の成婚率はどのくらいですか？",
    a: "IBJの「成婚白書 2024年度版」では、2024年の女性の成婚率は40〜44歳が22.5%、45歳以上が15.7%でした。成婚率は、成婚退会した人を、成婚退会した人と成婚せずに退会した人の合計で割った値です。45歳以上には50代以上も含まれます。",
  },
  {
    q: "45〜49歳の女性だけの成婚率は公表されていますか？",
    a: "IBJの「成婚白書 2024年度版」は45歳以上を一つの区分としており、45〜49歳の女性だけの成婚率は確認できませんでした。近い資料として、2023年度版に会員全体の平均を100%とした「成婚しやすさ」があり、女性は40〜44歳が78.3%、45〜49歳が60.7%です。成婚率とは異なる指標です。",
  },
  {
    q: "成婚した40代女性は何回お見合いをしていますか？",
    a: "IBJの2023年の成婚者では、お見合い数の中央値は40〜44歳の女性が12回、45〜49歳の女性が10回でした。入会から成婚退会までの日数は、それぞれ311日と312.5日です。成婚した人だけの値で、成婚せずに退会した人は含まれていません。",
  },
  {
    q: "40代女性の成婚相手は何歳くらいですか？",
    a: "IBJの2024年の成婚者では、40〜44歳の女性の成婚相手は45歳、45歳以上の女性の成婚相手は53歳でした（中央値）。年齢差の中央値は、40〜44歳の女性で相手が3歳上、45歳以上の女性で2歳上です。",
  },
  {
    q: "40代女性の成婚率を公表している結婚相談所はありますか？",
    a: "当サイトがレビューしている24社のうち、公式サイトを閲覧できた21社で確認したところ、自社の年代別成婚率を数値で示していたのはフィオーレ1社でした（40〜44歳50.6%、45〜49歳47.7%。男女別の値ではありません）。自社の40代女性だけの成婚率を、算出の根拠とあわせて公表している社は確認できませんでした（2026年12月25日時点）。",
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
  description: DESCRIPTION,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/seikonritsu-40dai-josei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "40代女性の成婚率", item: "https://mu-su-bi-ba.com/knowledge/seikonritsu-40dai-josei/" },
  ],
};

const h2Cls = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 min-w-[7rem]";
const tr = "border-t border-[#E5DCCF] align-top";
const src = "text-xs text-[#2C2C2C]/55";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeSeikonritsu40daiJosei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "40代女性の成婚率" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（数値は同日にIBJの公表資料、各社公式サイト、e-Stat で確認。倍率や構成比の一部は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />40代前半の女性の成婚率は22.5%、45歳以上は15.7%です（IBJ・2024年）
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>成婚率</strong>：IBJの「成婚白書 2024年度版」では、女性の<strong>40〜44歳が22.5%、45歳以上が15.7%</strong>でした。男女別・年齢層別の成婚率を確認できた最新の資料です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>定義</strong>：分子は成婚退会した人、分母は成婚退会した人と成婚せずに退会した人の合計です。活動中の会員は含まれません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>他の年代との差</strong>：30〜34歳の女性は35.8%で、40〜44歳はその約0.63倍です。同じ40〜44歳の男性は39.0%でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>成婚した人の活動量</strong>：2023年に成婚した40〜44歳の女性は、お見合い12回、自分からの申し込み34件、在籍311日でした（中央値）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>各社の公表状況</strong>：公式サイトを閲覧できた21社のうち、自社の年代別成婚率を数値で示していたのは1社で、男女別の値ではありませんでした。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/60 mt-4 leading-relaxed">IBJに加盟する結婚相談所の会員のデータで、結婚相談所全体や、婚活をしている40代女性全体の値ではありません。「成婚」は入籍ではなく、婚約して退会することを指します。</p>
        </div>

        <section className="mb-12">
          <h2 className={h2Cls}>女性の年齢層別の成婚率と男性との比較</h2>
          <div className={bodyCls}>
            <p>IBJが2024年の会員データから算出した成婚率は、次のとおりです。「30〜34歳の女性との差」は当サイトが計算しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢層</th><th className={th}>女性の成婚率</th><th className={th}>30〜34歳の女性との差</th><th className={th}>男性の成婚率</th></tr></thead>
                <tbody>
                  {rates.map((r) => (
                    <tr key={r.age} className={tr}>
                      <td className={tdName}>{r.age}</td>
                      <td className={`${td} font-medium`}>{r.f.toFixed(1)}%</td>
                      <td className={td}>{r.age === "30〜34歳" ? "—" : `${r.f > 35.8 ? "＋" : "−"}${Math.abs(r.f - 35.8).toFixed(1)}ポイント`}</td>
                      <td className={td}>{r.m.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              女性は30代前半までの差が小さく、35〜39歳で5.5ポイント、40〜44歳で13.3ポイント低くなります。退会した人の数に置き換えると、成婚退会は40〜44歳の女性で約4.4人に1人、45歳以上で約6.4人に1人です。
            </p>
            <p>
              男女の差は40〜44歳で最も大きく、男性39.0%に対して女性22.5%と16.5ポイント離れています。45歳以上では男性も23.6%に下がり、差は7.9ポイントに縮まります。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">この数値を見る際の注意点</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>1年以内の成婚率ではありません</strong>。2024年に退会した人のうち、成婚退会した人の割合です。</li>
              <li><strong>個人の結婚の確率を示す値ではありません</strong>。年齢以外の条件や活動量の違いは調整されていません。</li>
              <li><strong>45歳以上には50代・60代が含まれます</strong>。45〜49歳だけの成婚率は掲載されていません。</li>
            </ul>
            <p className={src}>出典：<a href={H24} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a> p.14「言葉の補足」、p.19 図2_7（棒グラフに記載された数値を転記）。2024年の成婚者15,374名のデータ。{CHECKED}確認。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>40代前半と後半の違い、2025年のデータの公表状況</h2>
          <div className={bodyCls}>
            <p>
              2023年度版の白書には、女性の年齢層別の「成婚率」は掲載されていません。代わりに、40代前半と後半を分けた「成婚しやすさ」が公表されています。成婚者に占める年齢層の割合を、活動会員に占める割合で割った指標で、100%が会員全体の平均です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>女性の年齢層（2023年）</th><th className={th}>成婚しやすさ</th><th className={th}>成婚者に占める割合</th><th className={th}>活動会員に占める割合</th></tr></thead>
                <tbody>
                  {women23.map((r) => (
                    <tr key={r.age} className={tr}><td className={tdName}>{r.age}</td><td className={`${td} font-medium`}>{r.ease}%</td><td className={td}>{r.won}%</td><td className={td}>{r.act}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              45〜49歳は60.7%で、40〜44歳の78.3%を17.6ポイント下回ります。40代後半の方が2024年度版の「45歳以上15.7%」を参照する場合は、50代以上を含む値である点とあわせて、この差を目安にできます。
            </p>
            <p>
              2025年のデータは、IBJ結婚みらい研究所がテーマ別の記事で公表しています。女性全体では成婚者9,543名、退会者24,382名で、同じ式で計算すると成婚率は28.1%です。年齢層別の女性の成婚率は、{CHECKED}時点で同研究所の記事に見当たりませんでした。
            </p>
            <p>
              成婚した女性9,543名の内訳は、20代1,938名、30代5,662名、50代以上520名と別々の記事で公表されています。差し引くと<strong>40代は約1,423名で、成婚した女性の14.9%</strong>にあたります（当サイト計算。年代が不明の方がいる場合は、この人数に含まれます）。
            </p>
            <p className={src}>出典：<a href={H23} {...ext}>IBJ「成婚白書 2023年度版」（PDF）</a> p.34・35、IBJ結婚みらい研究所の記事（<a href={`${LAB}760/`} {...ext}>2026年6月18日</a>・<a href={`${LAB}871/`} {...ext}>同7月9日</a>・<a href={`${LAB}1364/`} {...ext}>同12月11日</a>）。{CHECKED}確認。2025年の人数には、相談所以外で知り合った方との成婚退会が含まれます（6月18日・7月9日の記事の注記）。2024年度版の成婚率とは対象が異なるため、そのまま比較できません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>成婚した40代女性のお見合い数・申込数・在籍日数</h2>
          <div className={bodyCls}>
            <p>40代を前半と後半に分けた活動データは、2023年度版で確認できます。いずれも成婚した女性の中央値です。「30日あたりの申し込み」は、申し込んだ件数を在籍日数で割って当サイトが計算しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>成婚した女性</th><th className={th}>在籍日数</th><th className={th}>自分からの申し込み</th><th className={th}>相手からの申し込み</th><th className={th}>お見合い</th><th className={th}>交際</th><th className={th}>30日あたりの申し込み</th></tr></thead>
                <tbody>
                  {women23.map((r) => (
                    <tr key={r.age} className={tr}><td className={tdName}>{r.age}</td><td className={td}>{r.days}日</td><td className={td}>{r.sent}件</td><td className={td}>{r.got}件</td><td className={`${td} font-medium`}>{r.omiai}回</td><td className={td}>{r.kosai}人</td><td className={td}>約{perMonth(r.sent, r.days)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              40〜44歳の女性は、4つの年齢層のなかで自分からの申し込みが34件と最も多く、30日あたりでも約3.3件でした。在籍日数は30〜34歳より59日長くなっています。45〜49歳は在籍日数がほぼ同じですが、申し込み・お見合いとも40〜44歳より少ない件数でした。
            </p>
            <p>
              成婚しなかった方との差は、お見合いの回数に表れています。2024年の40代以上の女性では、成婚した人のお見合い数が11回、成婚せずに退会した人は3回でした（中央値）。回数を増やせば成婚できるという因果関係を示すものではありませんが、入会する相談所を選ぶ際は、1か月に申し込める件数と、お見合いが組めない時期の対応を確認しておくことをおすすめします。
            </p>
            <p>
              2025年に成婚した女性が1か月に受けた申し込みは、30代35.7件に対し40代は24.8件です。在籍日数の中央値は男女合計で40代329日、30代244日でした。1年前後の活動を想定して費用を見積もると、実際の期間に近くなります。年代を分けない女性全体の比較は<Link href="/knowledge/konkatsu-umakuikanai-josei/" className={lnk}>婚活がうまくいかない女性へ</Link>、各社の申し込み件数の上限は<Link href="/knowledge/omiai-moshikomi/" className={lnk}>お見合いの女性からの申し込み</Link>で紹介しています。
            </p>
            <p className={src}>出典：<a href={H23} {...ext}>IBJ「成婚白書 2023年度版」（PDF）</a> p.37（2023年の成婚者のデータ）、<a href={H24} {...ext}>同 2024年度版（PDF）</a> p.17 図2_4・2_5、IBJ結婚みらい研究所の記事（<a href={`${LAB}760/`} {...ext}>月あたりの申受数</a>・<a href={`${LAB}495/`} {...ext}>年代別の在籍日数</a>。図に記載された数値を転記）。{CHECKED}確認。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>40代女性の成婚相手の年齢と年収</h2>
          <div className={bodyCls}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>女性の年齢層（2024年）</th><th className={th}>成婚相手の年齢</th><th className={th}>年齢差</th><th className={th}>成婚相手の年収</th></tr></thead>
                <tbody>
                  {partner.map((r) => (
                    <tr key={r.age} className={tr}><td className={tdName}>{r.age}</td><td className={`${td} font-medium`}>{r.pAge}</td><td className={td}>{r.gap}</td><td className={td}>{r.inc}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              表の値はいずれも中央値です。40代女性の成婚相手は2〜3歳上が中心で、30代の女性と大きく変わりません。一方、男性の側から見ると、40〜44歳の男性の成婚相手は38歳（4歳下）、45歳以上の男性では44歳（6歳下）でした。40代の男性は年下の女性と成婚している例が多いため、40代女性が同い年前後の男性だけに絞ると、候補が限られる可能性があります。
            </p>
            <p>
              夫婦の年齢差は縮まる傾向にあります。IBJの成婚カップルの平均年齢差は、40代では2017年の5.78歳から2025年は2.96歳になりました。全国の夫婦の年齢差は<Link href="/knowledge/toshinosa/" className={lnk}>年の差婚の統計</Link>で紹介しています。
            </p>
            <p className={src}>出典：<a href={H24} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a> p.19 図2_8・p.20 図2_9、<a href={`${LAB}664/`} {...ext}>IBJ結婚みらい研究所「縮まる夫婦の年齢差。」</a>（2026年5月21日。図の数値を転記。年代の区分が夫・妻のどちらの年齢によるかは記載がありません）。{CHECKED}確認。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>地域と年収の公開による成婚率の違い</h2>
          <div className={bodyCls}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[440px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>女性の年齢層（2024年）</th><th className={th}>都市の成婚率</th><th className={th}>地方の成婚率</th></tr></thead>
                <tbody>
                  {rates.map((r) => (
                    <tr key={r.age} className={tr}><td className={tdName}>{r.age}</td><td className={td}>{r.fc}%</td><td className={td}>{r.fr}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              40〜44歳の女性は地方が3.2ポイント高く、45歳以上は同じ値でした。ここでの都市は、北海道・宮城・埼玉・東京・神奈川・愛知・大阪・京都・兵庫・広島・福岡の11都道府県で、それ以外が地方です。
            </p>
            <p>
              年収を公開している女性に限った集計では、40〜44歳の成婚率は年収の区分により27〜40%、45歳以上は18〜47%でした。どの年収区分でも、年齢層全体の値（22.5%・15.7%）を上回っています。全年齢の女性でも、年収を公開している人は46.1%、非公開の人は24.0%です。公開している人は申し込みの件数も多く、公開だけの効果とはいえませんが、プロフィールに年収を載せるかどうかは担当者と相談する価値のある項目です。
            </p>
            <p className={src}>出典：<a href={H24} {...ext}>IBJ「成婚白書 2024年度版」（PDF）</a> p.23 図2_13、p.24 図2_15・2_16、p.26（都市・地方の定義）、p.29 図3_7・3_8（図の数値を転記）。{CHECKED}確認。年収区分ごとの人数は掲載されていません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>結婚相談所24社の年代別成婚率の公表状況</h2>
          <div className={bodyCls}>
            <p>
              当サイトがレビューしている24社について、{CHECKED}に公式サイトのトップページ、成婚実績、料金、よくある質問などを1社あたり最大10ページ確認しました。閲覧できなかったツヴァイ・エン婚活エージェント・スマリッジの3社を除く21社のうち、自社の年代別成婚率を数値で示していたのは<strong>フィオーレ1社</strong>です。40代の成婚率に関する記載は、次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>40代の成婚率に関する記載</th><th className={th}>数値の根拠</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={tdName}><Link href="/review/fiore/" className={lnk}>フィオーレ</Link></td><td className={td}>40〜44歳50.6%、45〜49歳47.7%（<a href="https://www.total-marriage.com/pricing/twenties/" {...ext}>20代応援プラン</a>のページ）</td><td className={td}>自社会員の値。注記は「2025年退会の20代本会員293名中176名」で、40代の人数と男女別の値は記載なし</td></tr>
                  <tr className={tr}><td className={tdName}><Link href="/review/folli-partner/" className={lnk}>東京フォリパートナー</Link></td><td className={td}>コラムに40代女性「約20〜30％」（<a href="https://folli.jp/matchmaking/16354/" {...ext}>記事1</a>）、「約40〜50％（IBJ成婚白書2023より）」（<a href="https://folli.jp/matchmaking/14936/" {...ext}>記事2</a>）</td><td className={td}>記事により数値が異なり、算出式の記載なし。当サイトが確認したIBJの2023年度版には、女性の年齢層別の成婚率は掲載されていません</td></tr>
                  <tr className={tr}><td className={tdName}><Link href="/review/wellsma/" className={lnk}>ウェルスマ</Link></td><td className={td}>コラムに40代前半の女性「15〜20％程度」、後半「10〜15％程度」（<a href="https://www.wealsma.com/basic/5311/" {...ext}>記事</a>）</td><td className={td}>「これまでの経験」などによる見方として記載。集計値ではない</td></tr>
                  <tr className={tr}><td className={tdName}><Link href="/review/ringbell/" className={lnk}>リングベル</Link></td><td className={td}>コラムに女性40〜44歳22.5％、45歳以上15.7％（<a href="https://ringbell-marriage.com/column/konkatsu_column/19" {...ext}>記事</a>）</td><td className={td}>IBJ「成婚白書 2024年度版」の引用。自社の値ではない</td></tr>
                  <tr className={tr}><td className={tdName}><Link href="/review/naco-do/" className={lnk}>naco-do</Link></td><td className={td}>コラムに40〜44歳の女性22.5％（<a href="https://naco-do.com/blog/marriage_agency/40real/" {...ext}>記事</a>）</td><td className={td}>同じくIBJの引用</td></tr>
                  <tr className={tr}><td className={tdName}><Link href="/review/bellroad/" className={lnk}>ベルロード縁結びサポート</Link></td><td className={td}>数値の記載はなく、年代によって成婚率が2倍以上異なることはないと説明（<a href="https://online.bell-road.com/" {...ext}>公式トップの相談内容</a>）</td><td className={td}>「過去の成婚データ」とのみ記載</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              フィオーレの50.6%とIBJの22.5%は、同じ条件の比較ではありません。フィオーレの値は男女を分けておらず、1社の会員だけを対象にしています。IBJの値は多数の加盟相談所の会員を合わせた女性だけの値です。広告やコラムで40代の成婚率を見る場合は、男女別か、自社の実績か引用か、分母が退会者か在籍会員かを確かめる必要があります。各社の全体の成婚率と定義は<Link href="/knowledge/seikon-ritsu/" className={lnk}>成婚率の見方</Link>に一覧で掲載しています。
            </p>
            <p className={src}>出典：表内の各社公式ページ。{CHECKED}確認。確認したページの範囲での結果で、画像だけで掲載されている情報や、店舗・無料相談で案内される数値は含みません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>全国で結婚した40代女性の人数と再婚の割合</h2>
          <div className={bodyCls}>
            <p>相談所に限らない全国の値として、2025年に婚姻届を出した女性の人数を、国勢調査の未婚・離別の割合とあわせて示します。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>女性の年齢</th><th className={th}>初婚</th><th className={th}>再婚</th><th className={th}>再婚の割合</th><th className={th}>未婚の割合</th><th className={th}>離別の割合</th></tr></thead>
                <tbody>
                  {national.map((r) => (
                    <tr key={r.age} className={tr}><td className={tdName}>{r.age}</td><td className={td}>{fmt(r.first)}人</td><td className={td}>{fmt(r.re)}人</td><td className={`${td} font-medium`}>{((r.re / (r.first + r.re)) * 100).toFixed(1)}%</td><td className={td}>{r.mikon}%</td><td className={td}>{r.ribetsu}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              40代で結婚した女性は33,883人で、45〜49歳では再婚が63.7%を占めます。婚姻件数を未婚女性の人数で割った値は、結婚を希望していない方も分母に含むため、結婚相談所の成婚率とは比べられません。1歳ごとの人数は<Link href="/knowledge/40s/" className={lnk}>40代の婚活の現状</Link>、雇用形態別の統計は<Link href="/knowledge/hiseiki-40dai-josei/" className={lnk}>非正規で働く40代女性の婚活</Link>で紹介しています。
            </p>
            <p className={src}>出典：厚生労働省「令和7年人口動態統計（確定数）」<a href={VITAL} {...ext}>保管統計表 婚姻 第1表</a>（妻の届出時の年齢）、総務省統計局「令和7年国勢調査 人口等基本集計【不詳補完値】」<a href={CENSUS} {...ext}>第4-3表</a>（全国・国籍総数・女）。{CHECKED}確認。5歳ごとの人数と割合は当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>無料相談で40代女性が確認しておきたい項目</h2>
          <div className={bodyCls}>
            <p>40代女性だけの成婚率は、多くの相談所が公式サイトに掲載していません。無料相談では、次の項目を数値で尋ねると比較しやすくなります。</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>直近1年に退会した40代の女性会員の人数と、そのうち成婚退会した人数</li>
              <li>成婚した40代女性の在籍期間とお見合い数（IBJの2023年の中央値は40〜44歳で311日・12回）</li>
              <li>40代女性に申し込みをしている男性の年齢層と、紹介できる人数の目安</li>
              <li>1か月に申し込める件数と、お見合いが成立しない月の対応</li>
              <li>1年を超えて活動した場合の費用と、途中で退会した場合の返金の条件</li>
            </ul>
            <p>
              相談所によっては、女性の入会を39歳までとしています。40代の方は、資料請求の前に<Link href="/knowledge/nyukai-nenrei/" className={lnk}>結婚相談所に入会できる年齢</Link>で各社の条件をご確認ください。費用は<Link href="/knowledge/cost/" className={lnk}>結婚相談所の料金比較</Link>にまとめています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>確認できなかった情報</h2>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed list-disc pl-5">
            <li>2025年の女性の年齢層別の成婚率（IBJ結婚みらい研究所の記事に掲載が見当たらず、「成婚白書 2025年度版」のPDFも確認できませんでした）</li>
            <li>45〜49歳の女性だけの成婚率と、図2_7の年齢層ごとの人数</li>
            <li>40代女性の初婚・再婚別の成婚率（全年齢の女性の値は<Link href="/knowledge/batsuichi/" className={lnk}>バツイチの婚活</Link>に掲載しています）</li>
            <li>フィオーレの40代の成婚率の対象人数と男女別の値</li>
            <li>ツヴァイ、エン婚活エージェント、スマリッジの公式サイトの記載（自動アクセスの制限、またはサービスの一時停止のため、{CHECKED}は閲覧できませんでした）</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/seikon-ritsu/" className={pill}>成婚率の見方</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/knowledge/hiseiki-40dai-josei/" className={pill}>非正規で働く40代女性の婚活</Link>
            <Link href="/knowledge/konkatsu-umakuikanai-josei/" className={pill}>婚活がうまくいかない女性へ</Link>
            <Link href="/knowledge/kekkon-aseri-josei/" className={pill}>結婚に焦りを感じる女性へ</Link>
            <Link href="/knowledge/omiai-50dai/" className={pill}>50代のお見合い</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>結婚相談所に入会できる年齢</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>よくある質問</h2>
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

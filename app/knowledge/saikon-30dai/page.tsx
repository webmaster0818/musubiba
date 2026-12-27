import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「39歳 再婚」。39歳（前後の36〜42歳）を1歳ごとの公的統計で示すページ。すべて 2026-12-27 に当サイトが直接取得して確認（TMSの対象年齢だけ 2026-12-17）。
// 重複を避けるページ：平均年齢・5歳階級・期間の推移＝/knowledge/saikon-age/、離婚後の再婚割合（5歳階級）・成婚率（婚姻歴別）＝/knowledge/batsuichi/、
// 探し方・費用・書類＝/knowledge/saikon-sagashikata/、制度＝/knowledge/saikon/、入会年齢の一覧＝/knowledge/nyukai-nenrei/、手当・養子縁組＝/knowledge/single-mother/・/knowledge/single-father/
//
// ■ ages：人口動態統計（確定数）2025年 保管統計表 婚姻 第1表（届出時の年齢・各歳）e-Stat 000040503822、
//   離別・死別＝令和7年国勢調査 不詳補完値 第4-1表（全国・国籍総数）000040506664。割合・1,000人あたりは当サイト算出
//   検算：35〜39歳の再婚の合計 夫13,911・妻12,123、30歳の未婚 男403,064・女310,796 が /knowledge/batsuichi/ の値と一致
//   39歳以下の再婚の割合：夫38.8%・妻47.5%（18〜39歳の再婚÷85,552・75,378）
// ■ partnerAges・partnerKind：同 中巻 婚姻 第5表（組合せ×妻の各歳×夫の各歳。結婚生活に入ったときの年齢、2025年に結婚生活に入り届け出たもの）000040503722
// ■ cohort：同 中巻 婚姻 第7表「離別」・前婚解消の年＝2018年の列を2018〜2025年版で合計（夫／妻）
//   2018年 000031881397／398、2019年 000031981597／598、2020年 000032118620／621、2021年 000032235861／862、
//   2022年 000040101614／615、2023年 000040207207／208、2024年 000040320469／470、2025年 000040503727／728
//   分母：2018年 保管統計表 離婚 第1表（届出時の年齢・各歳）000031881493／494。検算：35〜39歳 12,108÷32,466・8,136÷33,296 が /knowledge/batsuichi/ と一致
// ■ births：同 中巻 出生 第7表（出生順位・母の年齢・各歳）000040503682
// ■ 不妊治療の保険適用：こども家庭庁「保険適用について｜不妊のこと DICTIONARY」（先進医療の記載は令和8年4月1日時点）
// ■ IBJ「2024年度版 成婚白書」図2_2・2_7・2_8・2_9（図のラベルを目視で転記）。成婚率＝成婚者÷（成婚者＋退会者）
// ■ 入会年齢：IBJメンバーズ・リングベルの公式「よくある質問」

const CHECKED = "2026年12月27日";
const ES = "https://www.e-stat.go.jp/stat-search/files?stat_infid=";
const KONIN_URL = `${ES}000040503822`;
const CENSUS_URL = `${ES}000040506664`;
const T5_URL = `${ES}000040503722`;
const T7_M_URL = `${ES}000040503727`;
const T7_W_URL = `${ES}000040503728`;
const T7_18_M_URL = `${ES}000031881397`;
const T7_18_W_URL = `${ES}000031881398`;
const DIV18_M_URL = `${ES}000031881493`;
const DIV18_W_URL = `${ES}000031881494`;
const BIRTH_URL = `${ES}000040503682`;
const FUNIN_URL = "https://funin-fuiku.cfa.go.jp/dictionary/theme08/";
const MINPO_URL = "https://laws.e-gov.go.jp/law/129AC0000000089";
const TMS_URL = "https://www.exeo-japan.co.jp/keyword/remarriage";
const HAKUSHO_URL = "https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf";
const MEMBERS_URL = "https://www.loungemembers.com/faq";
const RINGBELL_URL = "https://ringbell-marriage.com/faq";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 初婚・再婚の件数（届出時の年齢）と、離別・死別の人数・年齢別人口（2025年10月1日）
const ages = [
  { age: 36, hF: 9799, hR: 2789, wF: 7962, wR: 2624, mPop: 668416, mDiv: 19310, mWid: 602, fPop: 640101, fDiv: 35631, fWid: 1391 },
  { age: 37, hF: 8135, hR: 2838, wF: 6515, wR: 2358, mPop: 687315, mDiv: 21660, mWid: 631, fPop: 657130, fDiv: 39455, fWid: 1717 },
  { age: 38, hF: 6961, hR: 2719, wF: 5363, wR: 2225, mPop: 702430, mDiv: 23712, mWid: 782, fPop: 674195, fDiv: 43830, fWid: 1976 },
  { age: 39, hF: 6270, hR: 2798, wF: 4621, wR: 2195, mPop: 711848, mDiv: 25995, mWid: 936, fPop: 683399, fDiv: 47425, fWid: 2349 },
  { age: 40, hF: 5049, hR: 2689, wF: 3548, wR: 2045, mPop: 734196, mDiv: 28191, mWid: 1095, fPop: 711264, fDiv: 52083, fWid: 2780 },
  { age: 41, hF: 4252, hR: 2510, wF: 2855, wR: 1902, mPop: 756618, mDiv: 31791, mWid: 1293, fPop: 733816, fDiv: 57032, fWid: 3243 },
  { age: 42, hF: 3366, hR: 2496, wF: 2241, wR: 1839, mPop: 765129, mDiv: 34062, mWid: 1402, fPop: 745256, fDiv: 60626, fWid: 3753 },
];

// 39歳で再婚した人の相手の年齢（人）。m＝夫が39歳で再婚（1,957人）、w＝妻が39歳で再婚（1,617人）
const partnerAges = [
  { label: "29歳以下", m: 349, w: 97 },
  { label: "30〜34歳", m: 481, w: 183 },
  { label: "35〜39歳", m: 731, w: 485 },
  { label: "40〜44歳", m: 304, w: 450 },
  { label: "45〜49歳", m: 67, w: 228 },
  { label: "50歳以上", m: 25, w: 174 },
];
const M_N = 1957;
const W_N = 1617;

// 相手が初婚か再婚か（39歳で再婚した人）
const partnerKind = [
  { label: "39歳で再婚した男性・相手が初婚", n: 1106, total: M_N, med: 34 },
  { label: "39歳で再婚した男性・相手も再婚", n: 851, total: M_N, med: 37 },
  { label: "39歳で再婚した女性・相手が初婚", n: 722, total: W_N, med: 39 },
  { label: "39歳で再婚した女性・相手も再婚", n: 895, total: W_N, med: 41 },
];

// 2018年に39歳で離婚した人（男性6,501人・女性6,405人）の、年ごとの再婚者数
const M_DIV = 6501;
const W_DIV = 6405;
const cohort = [
  { year: "2018年（離婚した年）", m: 267, w: 157 },
  { year: "2019年", m: 478, w: 366 },
  { year: "2020年", m: 412, w: 201 },
  { year: "2021年", m: 310, w: 164 },
  { year: "2022年", m: 225, w: 136 },
  { year: "2023年", m: 186, w: 97 },
  { year: "2024年", m: 152, w: 67 },
  { year: "2025年", m: 118, w: 73 },
];

const births = [
  { age: 38, all: 25346, first: 7802 },
  { age: 39, all: 20654, first: 6377 },
  { age: 40, all: 16532, first: 5415 },
  { age: 41, all: 11439, first: 3835 },
  { age: 42, all: 7280, first: 2439 },
];

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct = (a: number, b: number) => `${((a / b) * 100).toFixed(1)}%`;
const per1000 = (a: number, b: number) => ((a / b) * 1000).toFixed(1);
const cum = (k: "m" | "w", i: number) => cohort.slice(0, i + 1).reduce((s, r) => s + r[k], 0);

const TITLE = "39歳の再婚は年間で夫2,798人・妻2,195人｜1歳ごとの割合、相手の年齢、離婚からの期間【2025年】";
const DESCRIPTION =
  "2025年に39歳で再婚した人は夫2,798人・妻2,195人で、39歳で結婚した人の約3割でした。36〜42歳の1歳ごとの比較、39歳で再婚した人の相手の年齢、39歳で離婚した人の再婚割合を、人口動態統計と国勢調査から集計しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/saikon-30dai/" },
};

const faqs = [
  {
    q: "39歳で再婚する人はどのくらいいますか？",
    a: "2025年に39歳で婚姻届を出した人のうち、再婚は夫2,798人・妻2,195人でした。39歳で結婚した夫の30.9%、妻の32.2%にあたります。39歳の離別・死別の人数で割ると、男性は1,000人あたり103.9人、女性は44.1人が1年間に再婚した計算です（当サイト算出の目安）。再婚を希望していない方も分母に含まれるため、婚活をした場合に再婚できる確率ではありません。",
  },
  {
    q: "39歳で再婚した人の相手は何歳くらいですか？",
    a: "2025年に39歳で結婚生活に入り届け出た再婚の方では、相手の年齢の中央値は、男性の場合が36歳、女性の場合が40歳でした。相手が年下だった割合は男性70.8%・女性36.5%、相手が年上だった割合は男性20.2%・女性52.7%です。人口動態統計から当サイトが算出しています。",
  },
  {
    q: "39歳で離婚した場合、その後に再婚する人はどのくらいいますか？",
    a: "2018年に39歳で離婚した人のうち、2025年末までに再婚した割合は、男性33.0%・女性19.7%でした。離婚の翌年末までに再婚した人は男性11.5%・女性8.2%で、2年目以降に再婚した人のほうが多くなっています。再婚を希望していない方も含む、当サイト算出の目安です。",
  },
  {
    q: "39歳の女性は、結婚相談所に入会できますか？",
    a: "入会できる相談所は多くありますが、年齢の上限を確認する必要があります。IBJメンバーズは女性の入会年齢を20〜39歳、リングベルは満20歳以上39歳以下としており、どちらも40歳になると条件から外れます（2026年12月27日公式確認）。上限を設けていない相談所もあります。",
  },
  {
    q: "39歳で再婚した後に、子どもを持つ人はどのくらいいますか？",
    a: "再婚した方に限った年齢別の出生数は、当サイトでは確認できませんでした。初婚の方なども含む全体では、2025年に39歳の母から生まれた子どもは20,654人で、このうち第1子は6,377人（30.9%）です。出生数は妊娠のしやすさを示すものではないため、妊娠を希望する場合は医療機関へご相談ください。",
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
  headline: "39歳の再婚｜1歳ごとの再婚件数と割合、相手の年齢、離婚から再婚までの期間",
  description: DESCRIPTION,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/saikon-30dai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "39歳の再婚", item: "https://mu-su-bi-ba.com/knowledge/saikon-30dai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 whitespace-nowrap";
const sec = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const rowCls = (on: boolean) => `border-t border-[#E5DCCF]${on ? " bg-[#FAF7F2] font-medium" : ""}`;

export default function KnowledgeSaikon30dai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "39歳の再婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          39歳の再婚｜1歳ごとの再婚件数と割合、相手の年齢、離婚から再婚までの期間
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（統計・公式情報は、別の日付を記載したものを除き同日に確認。割合は公的統計の件数から当サイトが計算した目安）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />39歳で結婚した人の約3割は再婚です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年に39歳で再婚した人は<strong>夫2,798人・妻2,195人</strong>で、39歳で結婚した夫の30.9%、妻の32.2%でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>39歳で再婚した人の相手の年齢の中央値は、<strong>男性の場合が36歳、女性の場合が40歳</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2018年に39歳で離婚した人のうち、<strong>2025年末までに再婚した割合は男性33.0%・女性19.7%</strong>でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所は39歳でも利用できます。ただし、<strong>女性の入会を39歳までとする相談所</strong>があります。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          本ページでは、39歳とその前後の再婚を1歳ごとの統計で整理しています。全年齢の平均や5歳ごとの割合は<Link href="/knowledge/saikon-age/" className={linkCls}>再婚の平均年齢</Link>、離婚歴が婚活に与える影響は<Link href="/knowledge/batsuichi/" className={linkCls}>バツイチの婚活</Link>のページをご覧ください。
        </p>

        <section className={sec}>
          <h2 className={h2}>39歳で再婚した人の数（36〜42歳との比較）</h2>
          <div className={bodyCls}>
            <p>2025年に婚姻届を出した人を、届出時の年齢で1歳ごとに分けた件数です。「再婚の割合」は、その年齢で結婚した人のうち再婚の人が占める割合を示します。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>夫：初婚</th><th className={th}>夫：再婚</th><th className={th}>夫：再婚の割合</th><th className={th}>妻：初婚</th><th className={th}>妻：再婚</th><th className={th}>妻：再婚の割合</th></tr>
                </thead>
                <tbody>
                  {ages.map((r) => (
                    <tr key={r.age} className={rowCls(r.age === 39)}>
                      <td className={tdName}>{r.age}歳</td>
                      <td className={td}>{fmt(r.hF)}</td><td className={td}>{fmt(r.hR)}</td><td className={td}><strong>{pct(r.hR, r.hF + r.hR)}</strong></td>
                      <td className={td}>{fmt(r.wF)}</td><td className={td}>{fmt(r.wR)}</td><td className={td}><strong>{pct(r.wR, r.wF + r.wR)}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>割合の変化</strong>：再婚の割合は、36歳の夫22.2%・妻24.8%から、42歳には夫42.6%・妻45.1%へ上がります。初婚の件数が年齢とともに大きく減るためです。</li>
              <li><strong>夫の件数</strong>：夫の再婚は37歳の2,838人が各歳のなかで最も多く、39歳の2,798人がそれに次ぎます。</li>
              <li><strong>妻の件数</strong>：妻の再婚が最も多い年齢は33歳（2,897人）です。39歳は2,195人で、33歳の約4分の3にあたります。</li>
              <li><strong>全体のなかの位置</strong>：再婚した人のうち39歳以下だった人は、夫38.8%・妻47.5%でした。夫では6割以上、妻でも半数以上が40歳以降の再婚です。</li>
            </ul>
            <p className={src}>
              出典：厚生労働省「人口動態統計（確定数）」2025年 <a href={KONIN_URL} {...ext}>保管統計表 婚姻 第1表「婚姻件数，届出時の年齢（各歳）・夫－妻・初婚－再婚別」</a>（e-Stat、{CHECKED}確認）。割合は当サイト算出。再婚には死別後の再婚と、2回目以降の再婚を含みます。<Link href="/knowledge/saikon-age/" className="underline">再婚の平均年齢</Link>のページの年齢別の件数は「結婚生活に入ったときの年齢」で集計した別の表のため、本表とは一致しません。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>39歳で離別している人の数と、1年間に再婚した割合</h2>
          <div className={bodyCls}>
            <p>
              2025年10月1日時点の国勢調査では、39歳で離別の状態にある人は男性2万5,995人・女性4万7,425人でした。39歳の人口に対する割合は、男性3.7%・女性6.9%です。離別と死別の人数で2025年の再婚件数を割ると、次のようになります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>離別の男性（人口比）</th><th className={th}>男性1,000人あたりの再婚</th><th className={th}>離別の女性（人口比）</th><th className={th}>女性1,000人あたりの再婚</th></tr>
                </thead>
                <tbody>
                  {ages.map((r) => (
                    <tr key={r.age} className={rowCls(r.age === 39)}>
                      <td className={tdName}>{r.age}歳</td>
                      <td className={td}>{fmt(r.mDiv)}人（{pct(r.mDiv, r.mPop)}）</td><td className={td}><strong>{per1000(r.hR, r.mDiv + r.mWid)}人</strong></td>
                      <td className={td}>{fmt(r.fDiv)}人（{pct(r.fDiv, r.fPop)}）</td><td className={td}><strong>{per1000(r.wR, r.fDiv + r.fWid)}人</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              39歳では、男性の約10人に1人、女性の約23人に1人が1年間に再婚した計算です。この割合は36歳から42歳まで1歳ごとに低くなっています。40歳だけを境に急に下がるのではなく、年齢とともに少しずつ下がる動きが続いています。
            </p>
            <p>
              男女の差は、離別している人数の差によるところが大きくなっています。39歳の再婚件数は男性が女性の約1.3倍ですが、離別している人は女性が男性の約1.8倍です。再婚を希望していない方も含まれるため、婚活をした方が再婚できる確率を示すものではありません。
            </p>
            <p className={src}>
              出典：総務省統計局「令和7年国勢調査 人口等基本集計」不詳補完値 <a href={CENSUS_URL} {...ext}>第4-1表</a>（全国・国籍総数、2025年10月1日現在）、厚生労働省「人口動態統計（確定数）」2025年 <a href={KONIN_URL} {...ext}>保管統計表 婚姻 第1表</a>（いずれも e-Stat、{CHECKED}確認）。1,000人あたりの人数は、再婚件数÷（離別＋死別の人数）で当サイトが算出した目安です。人口動態統計は日本における日本人、国勢調査は外国人を含む人口を対象としています。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>39歳で再婚した人の相手の年齢</h2>
          <div className={bodyCls}>
            <p>2025年に39歳で結婚生活に入り、その年のうちに届け出た再婚の方（男性1,957人・女性1,617人）について、相手の年齢を集計しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left"><th className={th}>相手の年齢</th><th className={th}>39歳で再婚した男性の相手</th><th className={th}>39歳で再婚した女性の相手</th></tr>
                </thead>
                <tbody>
                  {partnerAges.map((r) => (
                    <tr key={r.label} className={rowCls(false)}>
                      <td className={tdName}>{r.label}</td>
                      <td className={td}><strong>{pct(r.m, M_N)}</strong>（{fmt(r.m)}人）</td>
                      <td className={td}><strong>{pct(r.w, W_N)}</strong>（{fmt(r.w)}人）</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>男性の相手</strong>：年下が70.8%、同い年が9.0%、年上が20.2%でした。10歳以上年下の相手は17.8%です。</li>
              <li><strong>女性の相手</strong>：年上が52.7%、同い年が10.8%、年下が36.5%でした。10歳以上年上の相手は13.1%です。</li>
              <li><strong>年齢の近さ</strong>：相手との差が3歳以内だった人は、男性43.4%・女性45.2%です。5歳以内に広げると、男性58.1%・女性60.2%になります。</li>
            </ul>
            <p>相手が初婚か再婚かによって、相手の年齢は次のように異なります。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left"><th className={th}>組合せ</th><th className={th}>人数</th><th className={th}>割合</th><th className={th}>相手の年齢の中央値</th></tr>
                </thead>
                <tbody>
                  {partnerKind.map((r) => (
                    <tr key={r.label} className={rowCls(false)}>
                      <td className={tdName}>{r.label}</td><td className={td}>{fmt(r.n)}人</td><td className={td}><strong>{pct(r.n, r.total)}</strong></td><td className={td}>{r.med}歳</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              39歳で再婚した男性の56.5%、女性の44.7%は、相手が初婚でした。女性の場合、この割合は36歳の51.9%から42歳の37.6%へ下がります。39歳前後の女性は、相手の条件に婚姻歴のある方を含めるかどうかによって、候補となる方の範囲が変わります。
            </p>
            <p className={src}>
              出典：厚生労働省「人口動態統計（確定数）」2025年 <a href={T5_URL} {...ext}>中巻 婚姻 第5表</a>（夫妻の初婚－再婚の組合せ・妻の年齢（各歳）・夫の年齢（各歳）別。e-Stat、{CHECKED}確認）を当サイトが集計。年齢は、結婚式を挙げたときと同居を始めたときのうち早いほうの年齢です。前年以前に結婚生活に入った方は対象に含まれないため、届出時の年齢で数えた2,798人・2,195人より少なくなっています。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>39歳で離婚した人が再婚するまでの期間</h2>
          <div className={bodyCls}>
            <p>2018年に39歳で離婚した人（男性6,501人・女性6,405人）が、その後どの年に再婚したかを、8年分の統計表から集計しました。「累計」は、離婚した人数に対する割合です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left"><th className={th}>再婚した年</th><th className={th}>男性</th><th className={th}>男性の累計</th><th className={th}>女性</th><th className={th}>女性の累計</th></tr>
                </thead>
                <tbody>
                  {cohort.map((r, i) => (
                    <tr key={r.year} className={rowCls(i === cohort.length - 1)}>
                      <td className={tdName}>{r.year}</td>
                      <td className={td}>{fmt(r.m)}人</td><td className={td}><strong>{pct(cum("m", i), M_DIV)}</strong></td>
                      <td className={td}>{fmt(r.w)}人</td><td className={td}><strong>{pct(cum("w", i), W_DIV)}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>再婚が多い時期</strong>：男女とも、離婚の翌年に再婚した人が最も多くなっています。</li>
              <li><strong>翌々年以降の再婚</strong>：2025年末までに再婚した人のうち、男性の65.3%、女性の58.5%は離婚の翌々年以降の再婚でした。7年後の2025年にも、男性118人・女性73人が再婚しています。</li>
              <li><strong>離婚した年齢による差</strong>：同じ方法で計算すると、36歳で離婚した人は男性39.6%・女性26.2%、42歳で離婚した人は男性28.0%・女性16.0%です。</li>
            </ul>
            <p>
              全年齢でみた離婚から再婚までの期間と、その推移は<Link href="/knowledge/saikon-age/" className={linkCls}>再婚の平均年齢</Link>のページに掲載しています。女性の再婚禁止期間は廃止されています。詳しくは<Link href="/knowledge/saikon/" className={linkCls}>離婚後の再婚</Link>のページをご覧ください。
            </p>
            <p className={src}>
              出典：厚生労働省「人口動態統計（確定数）」中巻 婚姻 第7表「再婚者数，夫－妻・死別－離別・前婚解消時の年齢（各歳）・前婚解消の年別」の「離別」、2018〜2025年の各年版（2018年<a href={T7_18_M_URL} {...ext}>夫</a>・<a href={T7_18_W_URL} {...ext}>妻</a>、2025年<a href={T7_M_URL} {...ext}>夫</a>・<a href={T7_W_URL} {...ext}>妻</a>）、2018年 保管統計表 離婚 第1表（<a href={DIV18_M_URL} {...ext}>夫</a>・<a href={DIV18_W_URL} {...ext}>妻</a>）。いずれも e-Stat、{CHECKED}確認。離婚後に亡くなった方などを分母から除いていないため、割合は低めの目安です。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>子どもの希望と、連れ子がいる場合の確認点</h2>
          <div className={bodyCls}>
            <h3 className="font-medium text-[#2C2C2C]">39歳前後の出生数</h3>
            <p>再婚した方に限った年齢別の出生数は確認できなかったため、初婚の方なども含む全体の数を掲載します。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left"><th className={th}>母の年齢</th><th className={th}>2025年の出生数</th><th className={th}>うち第1子</th><th className={th}>第1子の割合</th></tr>
                </thead>
                <tbody>
                  {births.map((r) => (
                    <tr key={r.age} className={rowCls(r.age === 39)}>
                      <td className={tdName}>{r.age}歳</td><td className={td}>{fmt(r.all)}人</td><td className={td}>{fmt(r.first)}人</td><td className={td}>{pct(r.first, r.all)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              出生数は妊娠を希望した人の数で割った値ではないため、妊娠のしやすさは判断できません。子どもを希望する場合は、早めに医療機関へ相談することも選択肢になります。
            </p>
            <h3 className="font-medium text-[#2C2C2C]">不妊治療の保険適用は、40歳で回数の上限が変わります</h3>
            <p>
              体外受精・顕微授精などの保険適用は、治療の開始日に女性が43歳未満であることが条件です。胚移植の回数は、初めての治療計画を作成した日の年齢によって、<strong>40歳未満なら1子ごとに6回まで、40歳以上43歳未満なら3回まで</strong>と定められています。39歳の方が治療を検討する場合は、治療計画を作成する時期を医療機関へご確認ください。
            </p>
            <h3 className="font-medium text-[#2C2C2C]">前の結婚で生まれた子どもがいる場合</h3>
            <p>
              再婚相手と子どもが法律上の親子になるには、婚姻届とは別に養子縁組の手続きが必要です。民法第809条は、養子が縁組の日から養親の嫡出子の身分を取得すると定めています。養子縁組、養育費、児童扶養手当の扱いは、<Link href="/knowledge/single-mother/" className={linkCls}>シングルマザーの婚活・再婚</Link>と<Link href="/knowledge/single-father/" className={linkCls}>シングルファザーの再婚</Link>のページで整理しています。
            </p>
            <p className={src}>
              出典：厚生労働省「人口動態統計（確定数）」2025年 <a href={BIRTH_URL} {...ext}>中巻 出生 第7表</a>（出生順位・母の年齢（各歳）別、e-Stat）、こども家庭庁<a href={FUNIN_URL} {...ext}>「保険適用について｜不妊のこと DICTIONARY」</a>、<a href={MINPO_URL} {...ext}>民法第809条</a>（e-Gov法令検索）。いずれも{CHECKED}確認。第1子の割合は当サイト算出。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>39歳の再婚希望者が結婚相談所を選ぶときの確認点</h2>
          <div className={bodyCls}>
            <h3 className="font-medium text-[#2C2C2C]">入会できる年齢の上限</h3>
            <p>
              当サイトのレビュー対象24社の公式サイトを2026年12月10日に確認した調査では、次の2社が女性の入会年齢の上限を39歳としていました。2社の条件は、12月27日に改めて確認しています。離婚歴がある39歳の女性が検討する場合は、誕生日までに手続きを終えられるかをご確認ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>女性の入会年齢</th><th className={th}>男性の入会年齢</th><th className={th}>公式の記載</th></tr>
                </thead>
                <tbody>
                  <tr className={rowCls(false)}><td className={tdName}>IBJメンバーズ</td><td className={td}>20〜39歳</td><td className={td}>25〜44歳（年齢などに応じた年収の条件あり）</td><td className={td}><a href={MEMBERS_URL} {...ext}>よくある質問</a></td></tr>
                  <tr className={rowCls(false)}><td className={tdName}>リングベル</td><td className={td}>満20歳以上39歳以下</td><td className={td}>満20歳以上49歳以下（年収などの条件あり）</td><td className={td}><a href={RINGBELL_URL} {...ext}>よくある質問</a></td></tr>
                </tbody>
              </table>
            </div>
            <p>
              年齢の上限を設けていない相談所もあります。24社の条件は<Link href="/knowledge/nyukai-nenrei/" className={linkCls}>結婚相談所に入会できる年齢</Link>のページで比較しています。
            </p>
            <h3 className="font-medium text-[#2C2C2C]">年代別の成婚率と、成婚相手の年齢</h3>
            <p>
              IBJの「2024年度版 成婚白書」では、成婚率（成婚者÷（成婚者＋退会者））が35〜39歳と40〜44歳で次のように異なります。初婚と再婚を合わせた値で、39歳だけの値や、35〜39歳の再婚者だけの値は掲載されていません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left"><th className={th}>会員の年齢</th><th className={th}>男性の成婚率</th><th className={th}>男性の成婚相手（中央値）</th><th className={th}>女性の成婚率</th><th className={th}>女性の成婚相手（中央値）</th></tr>
                </thead>
                <tbody>
                  <tr className={rowCls(false)}><td className={tdName}>35〜39歳</td><td className={td}><strong>46.2%</strong></td><td className={td}>34歳</td><td className={td}><strong>30.3%</strong></td><td className={td}>39歳</td></tr>
                  <tr className={rowCls(false)}><td className={tdName}>40〜44歳</td><td className={td}><strong>39.0%</strong></td><td className={td}>38歳</td><td className={td}><strong>22.5%</strong></td><td className={td}>45歳</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              同じ資料では、再婚以上の成婚者の年齢の中央値は男性46歳・女性42歳でした。IBJの再婚の成婚者のなかでは、39歳は中央値より若い年齢にあたります。婚姻歴や子どもの有無による成婚率の違いは<Link href="/knowledge/batsuichi/" className={linkCls}>バツイチの婚活</Link>のページをご覧ください。
            </p>
            <h3 className="font-medium text-[#2C2C2C]">再婚者向けパーティーの対象年齢</h3>
            <p>
              再婚者・理解者向けの婚活パーティーでは、対象年齢を40歳以上とする企画が多い運営会社もあります。当サイトが2026年12月17日に確認した<a href={TMS_URL} {...ext}>TMSイベントポータル</a>の56件では、50件が男女とも40歳以上を対象としていました。39歳の方は、申し込みの前に対象年齢をご確認ください。参加費の集計と、離婚の成立や独身証明書などの準備は<Link href="/knowledge/saikon-sagashikata/" className={linkCls}>再婚相手の探し方</Link>のページに掲載しています。
            </p>
            <p className={src}>
              出典：<a href={MEMBERS_URL} {...ext}>IBJメンバーズ「よくある質問」</a>、<a href={RINGBELL_URL} {...ext}>リングベル「よくある質問」</a>、<a href={HAKUSHO_URL} {...ext}>IBJ「2024年度版 成婚白書」（PDF）</a>図2_2・図2_7・図2_8・図2_9（2024年の加盟相談所の実績。図の数値を当サイトが転記）。日付を記載したものを除き、いずれも{CHECKED}確認。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>子どもの有無別にみた、39歳または30代後半の再婚件数・再婚率</li>
              <li>39歳で再婚した方の、離婚から再婚までの期間（本ページの期間は、39歳で離婚した方を対象とした集計です）</li>
              <li>離別した方だけの、39歳での再婚件数（死別後の再婚と合わせた件数のみ確認）</li>
              <li>再婚した方に限った、母の年齢別の出生数</li>
              <li>結婚相談所における39歳の再婚希望者の会員数と成婚率</li>
            </ul>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/saikon-age/" className={pill}>再婚の平均年齢</Link>
            <Link href="/knowledge/batsuichi/" className={pill}>バツイチの婚活</Link>
            <Link href="/knowledge/saikon-sagashikata/" className={pill}>再婚相手の探し方</Link>
            <Link href="/knowledge/saikon/" className={pill}>離婚後の再婚</Link>
            <Link href="/knowledge/saikon-50dai/" className={pill}>50代の再婚</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>入会できる年齢</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活</Link>
            <Link href="/knowledge/single-mother/" className={pill}>シングルマザーの婚活・再婚</Link>
            <Link href="/knowledge/single-father/" className={pill}>シングルファザーの再婚</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
            <Link href="/knowledge/35sai-dansei/" className={pill}>35歳の男性の結婚の状況</Link>
          </div>
        </section>

        <section className={sec}>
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

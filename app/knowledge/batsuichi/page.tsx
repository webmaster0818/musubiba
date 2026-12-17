import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「バツイチ 婚活 厳しい」。離婚歴が婚活に不利かを、男女・年齢・子どもの有無別の数字で答える。すべて 2026-12-17 に当サイトが直接取得して確認。
// 重複を避けるページ：制度・推移＝/knowledge/saikon/、平均年齢・年齢別の再婚の割合・組合せ全体＝/knowledge/saikon-age/、50代の相続・年金＝/knowledge/saikon-50dai/、
// 探す手段・費用・IBJの在籍日数など＝/knowledge/saikon-sagashikata/、手当・養育費＝/knowledge/single-mother/・/knowledge/single-father/
//
// ■ 離婚した人のうち再婚した割合（cohortRows。当サイト算出）
// ・分子：厚生労働省「人口動態統計（確定数）」中巻 婚姻 第7表「再婚者数，夫－妻・死別－離別・前婚解消時の年齢（各歳）・前婚解消の年別」の「離別」の区分。
//   前婚解消年が2018年（2020年）の列を、2018年（2020年）版〜2025年版まで合計。
//   statInfId（夫／妻）2025年 000040503727／728、2024年 000040320469／470、2023年 000040207207／208、2022年 000040101614／615、
//   2021年 000032235861／862、2020年 000032118620／621、2019年 000031981597／598、2018年 000031881397／398
// ・分母：同 保管統計表 離婚 第1表「離婚件数，夫－妻・都道府県・届出時の年齢（各歳）別」全国。2018年 000031881493／494、2020年 000032118709／710
// ・例：2018年 夫 8,805+14,076+11,642+9,418+7,835+5,997+5,100+4,152=67,025 ÷ 208,333 = 32.2%
//
// ■ 1年間に結婚した割合（rateRows。当サイト算出）
// ・分子：人口動態統計（確定数）2025年 保管統計表 婚姻 第1表（届出時の年齢・初婚－再婚別）000040503822。再婚には死別後の再婚を含む（離別だけを再婚時の年齢別に集計した表は、確認した範囲になし）
// ・分母：令和7年国勢調査 人口等基本集計 不詳補完値 第4-1表（全国・国籍総数）000040506664。未婚、離別＋死別。計算方法は /knowledge/saikon-50dai/ と同じ
// ・検算：30歳の未婚 男性403,064・女性310,796、50〜54歳 25.0・13.0、55〜59歳 17.1・8.2 が既存ページと一致
// ・2025年の再婚に占める離別後の再婚：中巻 婚姻 第4表（000040503721）夫 (40,020+42,598)÷85,552=96.6%、妻 (30,204+43,280)÷75,378=97.5%
//
// ■ 再婚した人の相手（partnerRows）：2025年 上巻 婚姻 第9.9表-1・2（000040503701・702）。結婚生活に入ったときの年齢
// ■ IBJ「2024年度版 成婚白書」図3_11・図3_12・図4_6・図4_7（グラフを目視で転記）、IBJ結婚みらい研究所（2026-07-02・2025年の成婚退会者）
// ■ マリッシュ「婚活のリアルに関するアンケート」（2026-11-05 公表）未婚・子なし733名の回答
// ■ 第17回出生動向基本調査 結果の概要 第Ⅳ部 図表13-2・13-3・13-5・13-6

const CHECKED = "2026年12月17日";
const ES = "https://www.e-stat.go.jp/stat-search/files?stat_infid=";
const CENSUS_URL = `${ES}000040506664`;
const KONIN_URL = `${ES}000040503822`;
const T7_M_URL = `${ES}000040503727`;
const T7_W_URL = `${ES}000040503728`;
const DIV18_M_URL = `${ES}000031881493`;
const DIV18_W_URL = `${ES}000031881494`;
const DIV20_M_URL = `${ES}000032118709`;
const DIV20_W_URL = `${ES}000032118710`;
const C4_URL = `${ES}000040503721`;
const T99_M_URL = `${ES}000040503701`;
const T99_W_URL = `${ES}000040503702`;
const IPSS_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const HAKUSHO_URL = "https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf";
const LAB_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/795/";
const MARRISH_URL = "https://prtimes.jp/main/html/rd/p/000000022.000079469.html";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// [再婚件数（離別）, 離婚件数]。m18＝2018年に離婚した男性
type Pair = [number, number];
const cohortRows: { age: string; m18: Pair; w18: Pair; m20: Pair; w20: Pair }[] = [
  { age: "20〜24歳", m18: [4519, 8813], w18: [6798, 13155], m20: [3120, 7710], w20: [4671, 11321] },
  { age: "25〜29歳", m18: [11007, 20687], w18: [13191, 27604], m20: [8206, 19312], w20: [9916, 25548] },
  { age: "30〜34歳", m18: [14531, 30658], w18: [12789, 34664], m20: [10463, 26819], w20: [9135, 30729] },
  { age: "35〜39歳", m18: [12108, 32466], w18: [8136, 33296], m20: [8817, 29265], w20: [5846, 30084] },
  { age: "40〜44歳", m18: [8916, 32015], w18: [5120, 31703], m20: [6375, 28458], w20: [3543, 27842] },
  { age: "45〜49歳", m18: [6057, 28124], w18: [3713, 26685], m20: [4742, 27415], w20: [2835, 26203] },
  { age: "50〜54歳", m18: [3919, 19689], w18: [2293, 16809], m20: [3132, 19752], w20: [1794, 17517] },
  { age: "55〜59歳", m18: [2432, 13342], w18: [1054, 9585], m20: [1891, 13142], w20: [897, 9882] },
  { age: "全年齢", m18: [67025, 208333], w18: [54963, 208333], m20: [49445, 193253], w20: [39976, 193253] },
];

// 未婚者数・初婚件数・離別＋死別の人数・再婚件数（2025年）
const rateRows = [
  { age: "25〜29歳", mU: 2566911, mF: 178875, mD: 30334, mR: 6002, wU: 2186896, wF: 200520, wD: 58843, wR: 8256 },
  { age: "30〜34歳", mU: 1761319, mF: 102119, mD: 67962, mR: 12433, wU: 1303738, wF: 94179, wD: 127340, wR: 13943 },
  { age: "35〜39歳", mU: 1430329, mF: 42729, mD: 111575, mR: 13911, wU: 976283, wF: 34115, wD: 207300, wR: 12123 },
  { age: "40〜44歳", mU: 1302630, mF: 18090, mD: 175305, mR: 12371, wU: 852612, wF: 11870, wD: 318401, wR: 9129 },
  { age: "45〜49歳", mU: 1307782, mF: 7951, mD: 258558, mR: 10409, wU: 850677, wF: 4682, wD: 451865, wR: 8202 },
  { age: "50〜54歳", mU: 1437013, mF: 4157, mD: 379860, mR: 9513, wU: 908663, wF: 2659, wD: 662577, wR: 8645 },
  { age: "55〜59歳", mU: 1135560, mF: 1877, mD: 409163, mR: 6996, wU: 697891, wF: 1238, wD: 704492, wR: 5783 },
];

// 2025年に再婚した人の相手が初婚だった割合（%）
const partnerRows = [
  { age: "30〜34歳", m: "63.6", w: "57.9" },
  { age: "35〜39歳", m: "59.4", w: "49.1" },
  { age: "40〜44歳", m: "53.3", w: "37.6" },
  { age: "45〜49歳", m: "43.5", w: "27.1" },
  { age: "50〜54歳", m: "32.6", w: "20.5" },
  { age: "55〜59歳", m: "25.2", w: "16.9" },
];

const conditionRows = [
  { item: "年齢", mc: "79.3%", mr: "74.0%", wc: "82.4%", wr: "82.5%" },
  { item: "性格", mc: "75.4%", mr: "73.1%", wc: "79.2%", wr: "82.5%" },
  { item: "年収", mc: "15.6%", mr: "12.7%", wc: "82.6%", wr: "74.1%" },
  { item: "婚姻歴", mc: "18.6%", mr: "16.2%", wc: "32.1%", wr: "30.7%" },
];

const childRows = [
  { item: "子どもなし", m: "39.7%", w: "30.2%" },
  { item: "子どもあり（同居）", m: "28.8%", w: "21.8%" },
  { item: "子どもあり（別居）", m: "28.1%", w: "15.7%" },
];

const fmt = (n: number) => n.toLocaleString("ja-JP");
const pct = ([a, b]: Pair) => `${((a / b) * 100).toFixed(1)}%`;
const per1000 = (a: number, b: number) => ((a / b) * 1000).toFixed(1);

const TITLE = "バツイチの婚活は厳しい？離婚から約7年の再婚割合は男性32.2%・女性26.4%｜年代・子どもの有無別";
const DESCRIPTION =
  "2018年に離婚した人のうち、2025年末までに再婚した割合は男性32.2%・女性26.4%でした。男女・年代別の再婚割合、未婚の方との比較、子どもの有無による成婚率の差、相手が離婚歴を重視する割合を、公的統計と公表資料から整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/batsuichi/" },
};

const faqs = [
  {
    q: "バツイチの男性は婚活で不利ですか？",
    a: "見る数字によって異なります。2025年の統計では、40〜44歳の離別・死別の男性が1年間に再婚した割合は1,000人あたり70.6人で、同年代の未婚の男性が初婚をした割合（13.9人）を上回りました。一方、IBJの加盟相談所の2024年の成婚率は、再婚の男性が35.1%で、初婚の男性の39.8%より低くなっています。前者には、交際相手がいる方や結婚を希望しない方も含まれます。",
  },
  {
    q: "バツイチの女性の再婚率はどのくらいですか？",
    a: "2018年に離婚した女性のうち、2025年末までに再婚した割合は26.4%でした。離婚したときの年齢別では、25〜29歳が47.8%、30〜34歳が36.9%、35〜39歳が24.4%、40〜44歳が16.1%です。人口動態統計から当サイトが算出した目安で、再婚を希望していない方も含みます。",
  },
  {
    q: "バツイチ・子なしの場合は、婚活で有利になりますか？",
    a: "離婚歴があり子どもがいない方だけの再婚率や成婚率は、当サイトでは確認できませんでした。参考として、IBJの2024年の成婚率は、子どものいない会員が男性39.7%・女性30.2%、子どもと同居している会員が男性28.8%・女性21.8%です。ただし、子どものいない会員には初婚の方も含まれ、年齢をそろえた比較ではありません。",
  },
  {
    q: "40代でバツイチの男性の再婚相手は、再婚の女性が多いのですか？",
    a: "2025年に結婚生活に入り届け出た再婚の男性のうち、40〜44歳では53.3%、45〜49歳では43.5%が初婚の女性と結婚しました。40代前半は初婚の女性、40代後半は再婚の女性との結婚がやや多くなっています。",
  },
  {
    q: "離婚歴は、相手にいつ伝えればよいですか？",
    a: "当サイトでは、会う前にプロフィールで伝えることをおすすめしています。結婚相談所には、ウェルスマのように婚姻歴や離婚理由、子どもの有無を会員検索の項目としているところがあります。離婚理由の伝え方や時期は、担当者に相談できる相談所もあります。",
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
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/batsuichi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "バツイチの婚活", item: "https://mu-su-bi-ba.com/knowledge/batsuichi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const sec = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeBatsuichi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "バツイチの婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          バツイチの婚活は厳しいのか｜男女・年代・子どもの有無別にみた再婚の割合
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（統計・公表資料は同日に確認。「当サイト算出」とした割合は、公的統計の件数から計算した目安）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />離婚歴だけで結婚が難しくなるとはいえず、年齢・性別・子どもの有無による差が大きくなっています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2018年に離婚した人のうち、<strong>2025年末までに再婚した割合は男性32.2%・女性26.4%</strong>でした。30代前半で離婚した方は男性47.4%・女性36.9%、40代前半では男性27.8%・女性16.1%です（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の1年間に結婚した割合は、20代後半から50代のどの年代でも、<strong>離別・死別の方が未婚の方を上回りました</strong>。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所の会員に限ると、IBJの2024年の成婚率は<strong>再婚の方が初婚の方より約5ポイント低く</strong>なっています。子どもと同居している方は、子どものいない方より男性で10.9ポイント、女性で8.4ポイント低い値です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>相手の条件として「婚姻歴」を挙げたIBJの会員は、<strong>男性16〜19%・女性31〜32%</strong>で、「年齢」を挙げた割合（74〜83%）より低くなっています。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          本ページでは、離婚歴のある方を、検索で多く使われる「バツイチ」という言葉でも表記しています。統計の「離別」には、離婚を2回以上経験した方も含まれます。相手を探す手段と費用は<Link href="/knowledge/saikon-sagashikata/" className={linkCls}>再婚相手の探し方</Link>、法律上のルールは<Link href="/knowledge/saikon/" className={linkCls}>離婚後の再婚</Link>のページで整理しています。
        </p>

        <section className={sec}>
          <h2 className={h2}>離婚した人のうち、再婚した人の割合</h2>
          <div className={bodyCls}>
            <p>
              人口動態統計では、再婚した方の「前の結婚を解消した年」と「そのときの年齢」が集計されています。当サイトでは、2018年に離婚した方の再婚件数を2018年から2025年まで8年分合計し、2018年の離婚件数で割りました。2020年に離婚した方も、同じ方法で2025年まで計算しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>離婚したときの年齢</th>
                    <th className={th}>男性（2018年に離婚）</th>
                    <th className={th}>女性（2018年に離婚）</th>
                    <th className={th}>男性（2020年に離婚）</th>
                    <th className={th}>女性（2020年に離婚）</th>
                  </tr>
                </thead>
                <tbody>
                  {cohortRows.map((r) => {
                    const total = r.age === "全年齢";
                    return (
                      <tr key={r.age} className={`border-t border-[#E5DCCF]${total ? " bg-[#FAF7F2] font-medium" : ""}`}>
                        <td className={td}>{r.age}</td>
                        <td className={td}><strong>{pct(r.m18)}</strong></td>
                        <td className={td}><strong>{pct(r.w18)}</strong></td>
                        <td className={td}>{pct(r.m20)}</td>
                        <td className={td}>{pct(r.w20)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>男女の差</strong>：20代前半で離婚した方では男女がほぼ同じですが、30代以降は男性の割合が高くなります。2018年に離婚した方では、30代後半で12.9ポイント、40代前半で11.7ポイントの差があります。</li>
              <li><strong>年齢の差</strong>：男性は30代前半の47.4%から40代後半の21.5%へ、女性は36.9%から13.9%へ下がります。</li>
              <li><strong>時期</strong>：2018年に離婚して再婚した方のうち、離婚の翌年までに再婚した方は男性34.1%・女性32.7%です。残りの約3分の2は翌々年以降で、2025年にも男性4,152人・女性3,531人が再婚しました。</li>
            </ul>
            <p>
              この割合には、再婚を希望していない方も含まれます。婚活をした方が再婚できる確率ではありません。離婚した後に亡くなった方などを分母から除いていないため、その分だけ割合は低めになります。
            </p>
            <p className={src}>
              出典：厚生労働省「人口動態統計（確定数）」中巻 婚姻 第7表「再婚者数，夫－妻・死別－離別・前婚解消時の年齢（各歳）・前婚解消の年別」の「離別」（2018〜2025年の各年版。2025年は<a href={T7_M_URL} {...ext}>夫</a>・<a href={T7_W_URL} {...ext}>妻</a>）、保管統計表 離婚 第1表「離婚件数，夫－妻・都道府県・届出時の年齢（各歳）別」（2018年<a href={DIV18_M_URL} {...ext}>夫</a>・<a href={DIV18_W_URL} {...ext}>妻</a>、2020年<a href={DIV20_M_URL} {...ext}>夫</a>・<a href={DIV20_W_URL} {...ext}>妻</a>）。いずれも e-Stat、{CHECKED}確認。割合は当サイト算出。例：2018年に離婚した男性は{fmt(67025)}人÷{fmt(208333)}人。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>未婚の方と比べた、1年間に結婚した割合</h2>
          <div className={bodyCls}>
            <p>
              2025年の国勢調査の人数と、同じ年の婚姻件数から、1年間に結婚した人を1,000人あたりで計算しました。「未婚」は未婚者のうち初婚をした人、「離別・死別」は離別・死別の人のうち再婚をした人です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>年齢</th>
                    <th className={th}>男性・未婚</th>
                    <th className={th}>男性・離別と死別</th>
                    <th className={th}>女性・未婚</th>
                    <th className={th}>女性・離別と死別</th>
                  </tr>
                </thead>
                <tbody>
                  {rateRows.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]">
                      <td className={td}>{r.age}</td>
                      <td className={td}>{per1000(r.mF, r.mU)}人</td>
                      <td className={td}><strong>{per1000(r.mR, r.mD)}人</strong></td>
                      <td className={td}>{per1000(r.wF, r.wU)}人</td>
                      <td className={td}><strong>{per1000(r.wR, r.wD)}人</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              40〜44歳では、離別・死別の男性は約14人に1人、女性は約35人に1人が1年間に再婚した計算です。未婚の方は、男女とも約72人に1人でした。
            </p>
            <p>ただし、この差は「離婚歴があるほうが結婚しやすい」ことを示すものではありません。次の違いが影響していると考えられます。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>交際相手の有無</strong>：35〜49歳で恋人または婚約者がいる割合は、離別・死別の男性29.8%・女性20.3%に対し、未婚の男性は7.1%・女性は13.1%です。</li>
              <li><strong>結婚の意思</strong>：同じ年代で「いずれ結婚するつもり」と答えた割合は、男性では離別・死別57.7%・未婚49.6%、女性では離別・死別39.5%・未婚45.3%です。離別・死別の回答者は男性168人・女性286人と少なく、誤差を含みます。</li>
              <li><strong>離婚からの期間</strong>：離婚から間もない時期は再婚する方が多く、その方々も離別・死別の人数に含まれています。</li>
            </ul>
            <p className={src}>
              出典：総務省統計局「令和7年国勢調査 人口等基本集計」不詳補完値 <a href={CENSUS_URL} {...ext}>第4-1表</a>（全国・国籍総数、2025年10月1日現在）、厚生労働省「人口動態統計（確定数）」2025年 保管統計表 婚姻 <a href={KONIN_URL} {...ext}>第1表</a>（届出時の年齢）、<a href={C4_URL} {...ext}>中巻 婚姻 第4表</a>、国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_PDF_URL} {...ext}>結果の概要（PDF）</a>第Ⅳ部（2025年調査）。いずれも{CHECKED}確認、1,000人あたりの人数は当サイト算出。
              再婚の件数には死別後の再婚が含まれます（当サイトが確認した統計表に、離別だけを再婚時の年齢別に集計したものがなかったため）。2025年に再婚した夫の96.6%、妻の97.5%は離別後の再婚です。届出の前年以前に同居を始めた方も含みます。人口動態統計は日本における日本人の婚姻、国勢調査は外国人を含む人口で、対象が一部異なります。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>再婚した人の相手は、初婚と再婚のどちらが多いか</h2>
          <div className={bodyCls}>
            <p>2025年に結婚生活に入り届け出た再婚の方について、相手が初婚だった割合を年齢別にまとめました。残りは、相手も再婚だった割合です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>再婚したときの年齢</th>
                    <th className={th}>再婚の男性：相手が初婚</th>
                    <th className={th}>再婚の女性：相手が初婚</th>
                  </tr>
                </thead>
                <tbody>
                  {partnerRows.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]">
                      <td className={td}>{r.age}</td>
                      <td className={td}>{r.m}%</td>
                      <td className={td}>{r.w}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              30代の再婚では、相手が初婚の方である割合が男女とも約5割から6割です。40代後半になると、相手も再婚の割合が男性で56.5%、女性で72.9%になります。初婚・再婚のどちらかに絞らずに探すほうが、候補を広く保てます。夫婦の年齢差は<Link href="/knowledge/saikon-age/" className={linkCls}>再婚の平均年齢</Link>のページをご覧ください。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」2025年 上巻 婚姻 第9.9表（<a href={T99_M_URL} {...ext}>夫</a>・<a href={T99_W_URL} {...ext}>妻</a>。{CHECKED}確認）。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>結婚相談所の成婚率：離婚歴と子どもの有無による差</h2>
          <div className={bodyCls}>
            <p>
              IBJの「2024年度版 成婚白書」によると、加盟相談所の2024年の成婚率は、男性が初婚39.8%・再婚35.1%、女性が初婚30.2%・再婚25.3%でした。再々婚以上は男性24.7%・女性22.5%です。子どもの有無別では、次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[440px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>子どもの有無</th>
                    <th className={th}>男性の成婚率</th>
                    <th className={th}>女性の成婚率</th>
                  </tr>
                </thead>
                <tbody>
                  {childRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]">
                      <td className={td}>{r.item}</td>
                      <td className={td}>{r.m}</td>
                      <td className={td}>{r.w}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「子どもなし」には初婚の会員も含まれるため、「離婚歴があり、子どもがいない方」の成婚率ではありません。また、年齢をそろえた比較でもありません。IBJは、再婚の方は初婚の方より年齢が高いことが成婚率に影響していると考えられるとし、別居の子どもがいる女性の値にも年齢の上昇が影響している可能性を挙げています。
            </p>
            <p>
              2025年のデータでは、初婚の男性と成婚した再婚の女性494人のうち、25.5%（126人）に子どもがいました。内訳は同居17.4%・別居8.1%です。子どもがいることで、初婚の方との結婚の可能性がなくなるわけではありません。
            </p>
            <p className={src}>
              出典：<a href={HAKUSHO_URL} {...ext}>IBJ「2024年度版 成婚白書」（PDF）</a>図4_6・図4_7、<a href={LAB_URL} {...ext}>IBJ結婚みらい研究所「データで見る、令和の『再婚力』」</a>（{CHECKED}確認）。成婚率は「成婚者÷（成婚者＋退会者）」です。2025年の値には、結婚相談所以外で知り合った方との成婚退会も含まれます。在籍日数やお見合い数の比較は<Link href="/knowledge/saikon-sagashikata/" className="underline">再婚相手の探し方</Link>に掲載しています。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>相手は離婚歴をどのくらい重視しているか</h2>
          <div className={bodyCls}>
            <p>IBJが会員に「結婚相手に求める条件」を複数回答で聞いた結果から、「婚姻歴」とほかの主な条件を抜き出しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>求める条件</th>
                    <th className={th}>男性・都市（585人）</th>
                    <th className={th}>男性・地方（308人）</th>
                    <th className={th}>女性・都市（505人）</th>
                    <th className={th}>女性・地方（166人）</th>
                  </tr>
                </thead>
                <tbody>
                  {conditionRows.map((r) => (
                    <tr key={r.item} className={`border-t border-[#E5DCCF]${r.item === "婚姻歴" ? " bg-[#FAF7F2] font-medium" : ""}`}>
                      <td className={td}>{r.item}</td>
                      <td className={td}>{r.mc}</td>
                      <td className={td}>{r.mr}</td>
                      <td className={td}>{r.wc}</td>
                      <td className={td}>{r.wr}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              婚姻歴を条件に挙げた割合は、男性で2割未満、女性で約3割です。挙げていない方が多い一方で、女性は男性より婚姻歴を重視する傾向があります。離婚歴のある男性は、お相手が気にする場合があることを踏まえ、経緯を簡潔に説明できるようにしておくと安心です。
            </p>
            <h3 className="font-medium text-[#2C2C2C]">未婚の方が、離婚歴のある相手に確認したいこと</h3>
            <p>
              マッチングアプリ「マリッシュ」が2026年9月に行った調査では、未婚で子どものいない会員733名のうち、離婚歴のある相手について「特に気にしない」が48.3%、「離婚理由や子どもの有無などによっては気にならない」が21.0%、「未婚の方が良い」が10.1%でした。交際・結婚を考える際に知りたいことは、次の3つが半数を超えています。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>離婚に至った理由：59.8%</li>
              <li>前妻・前夫との現在の関係性や連絡の有無：58.5%</li>
              <li>養育費や金銭的な負担・状況：53.9%</li>
            </ul>
            <p>
              マリッシュは再婚を希望する方への支援を掲げるアプリで、離婚歴のある相手の印象を尋ねた設問は、回答者の60.2%が45〜59歳です。未婚の方全体の考えを示すものではありません。
            </p>
            <p className={src}>
              出典：<a href={HAKUSHO_URL} {...ext}>IBJ「2024年度版 成婚白書」（PDF）</a>図3_11・図3_12、<a href={MARRISH_URL} {...ext}>株式会社マリッシュ「婚活のリアルに関するアンケート」</a>（2026年11月5日公表。会員2,721名が回答）（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>結婚相談所での離婚歴の扱い</h2>
          <div className={bodyCls}>
            <p>
              <a href="https://www.p-a.jp/visitor/questions/" {...ext}>パートナーエージェント</a>・<a href="https://onet.co.jp/service/qa/" {...ext}>オーネット</a>・<a href="https://naco-do.com/question/" {...ext}>naco-do</a>は、いずれも再婚の方が入会できることを公式サイトに明記しています。そのほか、離婚歴に関する次の案内を確認しました。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>離婚の成立</strong>：<a href="https://www.musbell.co.jp/faq/" {...ext}>ムスベル</a>は、正式に離婚していない場合は入会できないと回答しています。<a href="https://www.ibjapan.com/faq/" {...ext}>IBJ</a>も、独身証明書が必要なため、離婚届の提出後の入会になると案内しています。</li>
              <li><strong>離婚歴の公開</strong>：<a href="https://www.wealsma.com/faq/" {...ext}>ウェルスマ</a>の会員検索の項目には、婚姻歴・離婚理由・子供の有無・再婚者との結婚が含まれています。離婚理由をどこまで記載するかは、登録の前に担当者へご確認ください。</li>
              <li><strong>離婚理由の伝え方</strong>：<a href="https://folli.jp/faq/" {...ext}>東京フォリパートナー</a>は、伝え方や時期を担当カウンセラーが助言すると案内しています。</li>
            </ul>
            <p>
              各社の入会条件の比較は<Link href="/knowledge/saikon-50dai/" className={linkCls}>50代の再婚</Link>、再婚向けプランの総額は<Link href="/knowledge/saikon-sagashikata/" className={linkCls}>再婚相手の探し方</Link>に掲載しています。
            </p>
            <p className={src}>出典：本文中の各社公式ページ（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>状況別にみた活動の進め方</h2>
          <div className={bodyCls}>
            <p>ここまでの数字をもとに、当サイトが整理した目安です。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>30代の方</strong>：2018年に30代前半で離婚した方の再婚割合は男性47.4%・女性36.9%、30代後半では37.3%・24.4%です。再婚を希望する場合は、希望する時期を決めて早めに活動を始めることをおすすめします。</li>
              <li><strong>40代の男性</strong>：再婚の相手は、40代前半では初婚の女性が53.3%、40代後半では再婚の女性が56.5%です。相手の婚姻歴を限定しないことが、出会いの数の確保につながります。40代の婚活全般は<Link href="/knowledge/40s/" className={linkCls}>40代の婚活の現状</Link>で整理しています。</li>
              <li><strong>40代の女性</strong>：再婚の割合は男性より低く、相手も再婚の方が6割から7割を占めます。再婚の男性や、婚姻歴に理解のある方に会える方法を組み合わせる進め方があります。</li>
              <li><strong>子どもがいない方</strong>：養育費や面会交流の負担がないことを、プロフィールや初期の会話で伝えられます。</li>
              <li><strong>子どもがいる方</strong>：同居か別居か、養育費や面会の状況を整理しておくと、相手の確認したい点に答えやすくなります。手当や養育費の扱いは<Link href="/knowledge/single-mother/" className={linkCls}>シングルマザーの婚活・再婚</Link>・<Link href="/knowledge/single-father/" className={linkCls}>シングルファザーの再婚</Link>をご覧ください。</li>
            </ul>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>子どもの有無別にみた離婚後の再婚率の公的統計（本ページで使用した人口動態統計の再婚の表には、子どもの有無の区分がありません）</li>
              <li>離婚歴があり、子どもがいない方だけの成婚率</li>
              <li>年齢をそろえて比べた、初婚と再婚の成婚率</li>
              <li>再婚を希望して婚活をした方のうち、実際に再婚した方の割合</li>
              <li>離別した方だけの、再婚時の年齢別の件数（死別後の再婚と合わせた件数のみ確認）</li>
            </ul>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/saikon-sagashikata/" className={pill}>再婚相手の探し方</Link>
            <Link href="/knowledge/saikon/" className={pill}>離婚後の再婚</Link>
            <Link href="/knowledge/saikon-age/" className={pill}>再婚の平均年齢</Link>
            <Link href="/knowledge/saikon-50dai/" className={pill}>50代の再婚</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/knowledge/single-mother/" className={pill}>シングルマザーの婚活・再婚</Link>
            <Link href="/knowledge/single-father/" className={pill}>シングルファザーの再婚</Link>
            <Link href="/review/folli-partner/" className={pill}>東京フォリパートナー</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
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

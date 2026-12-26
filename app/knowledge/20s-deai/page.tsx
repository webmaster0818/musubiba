import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「20代 出会いがない」。20代の未婚者で交際相手がいない人の割合（男女・20〜24歳／25〜29歳別）、20代前半と後半の知り合ったきっかけの違い、
// 出会いの機会がなかった理由、20代の割引・無料を使った場合の費用。すべて 2026-12-21 に当サイトが一次情報を直接取得して確認。
// 書き分け：20代女性の未婚割合・初婚件数は /knowledge/20s/、20代男性の未婚率・年収・相談所の条件は /knowledge/20s-dansei/、
// 30代の出会いの場は /knowledge/30s-deai/、結婚相手と出会った年齢の分布は /knowledge/deai-nenrei/、見合い・恋愛・ネットの割合の推移は /knowledge/miai-renai/。
//
// ■ 第17回出生動向基本調査（国立社会保障・人口問題研究所、2025年6月実施・2026年9月公表）グラフデータ CSV（cp932）
// ・図表2-2 JNFS17gaiyoFigure2-2.csv：交際相手なし（望む／望まない／希望不詳）の度数と総数。3区分を当サイトが合算。
//   第17回 男性20〜24歳 165+207+34=406/575、25〜29歳 163+153+24=340/485、計746/1,060=70.4%。
//          女性20〜24歳 160+219+33=412/648、25〜29歳 128+172+26=326/534、計738/1,182=62.4%。
//   第16回（2021年）男性計 877/1,279=68.6%、女性計 826/1,348=61.3%。
// ・図表2-1 JNFS17gaiyoFigure2-1.csv：恋人または婚約者がいる（再掲）134・116・199・175。
// ・図表1-10 JNFS17gaiyoFigure1-10.csv：独身でいる理由（18〜24歳／25〜34歳の区分。分母は「一生結婚するつもりはない」人を含む未婚者全体）。
// ・図表2-4 JNFS17gaiyoFigure2-4.csv：恋人・婚約者がいる18〜34歳の未婚者（男性329・女性496）。うち20代は(134+116)/329=76.0%、(199+175)/496=75.4%。
// ■ 第16回（2021年6月）独身者調査 表2-2-1 e-Stat statInfId=000040094913（fileKind=1・cp932）：年齢別の知り合ったきっかけ。
//   対象は友人／恋人として交際している異性がいる、または婚約者がいる未婚者。分母には不詳を含む。計算は calc_route2021.csv。
// ■ こども家庭庁 令和6年度「若者のライフデザインや出会いに関する意識調査」最終報告サマリ（2024年7月、Web調査）
//   Q43（資料15頁）・Q45（17頁）・SQ6（20頁）・Q28(2)（28頁）の「20代社会人（未婚）」の行。
// ■ こども家庭庁「若者10万人の総合調査」途中経過（2026年8月公表、有効回答67,905人・モニター調査）図表18（資料9頁）。
// ■ 費用（公式サイト）：TOKYO縁結び、恋たま（20代無料は2027-01-31まで・定員700人予定、12月17日「募集定員間近」）、山梨県の補助、
//   オーネット20代割、パートナーエージェントU29プラン（料金は画像 uvalue-price_ph-20261028.png）、フィオーレ20代応援プラン、リングベル20代割、Pairs。計算は calc_cost.csv。
// ■ 確認できなかったこと：第17回の年齢別のきっかけ、ツヴァイ（公式が403）、とやまマリッジサポートセンター（公式が403）。

const CHECKED = "2026年12月21日";
const JN17_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const JN17_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const CSV = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure";
const ES_SINGLE_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040094913";
const CFA_URL =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/3e9fd515-d6c1-416c-86d9-6df71d5213b1/eb02aed7/20241118_councils_lifedesign-wg_3e9fd515_05.pdf";
const CFA10_URL = "https://www.cfa.go.jp/policies/kodomo-research/wakamono-jyumannin";
const TOKYO_URL = "https://www.futari-story.metro.tokyo.lg.jp/ai-matching/";
const KOITAMA_URL = "https://www.koitama.jp/term/";
const KOITAMA_20_URL =
  "https://koitama.jp/topics/20%e4%bb%a3%e9%99%90%e5%ae%9a-%e5%88%a9%e7%94%a8%e7%99%bb%e9%8c%b2%e6%96%99%e7%84%a1%e6%96%99%e3%82%ad%e3%83%a3%e3%83%b3%e3%83%9a%e3%83%bc%e3%83%b3/";
const KOITAMA_NEWS_URL =
  "https://koitama.jp/topics/%e3%80%90%e5%8b%9f%e9%9b%86%e5%ae%9a%e5%93%a1%e9%96%93%e8%bf%91%e3%80%9120%e4%bb%a3%e9%99%90%e5%ae%9a%ef%bc%81%e5%88%a9%e7%94%a8%e7%99%bb%e9%8c%b2%e6%96%99%e7%84%a1%e6%96%99%e3%82%ad%e3%83%a3%e3%83%b3/";
const YAMANASHI_URL = "https://www.pref.yamanashi.jp/kekkon-portal/jigyo/oshirase/oshirase097.html";
const ISHIKAWA_URL = "https://kekkon.i-oyacomi.net/news/2026/02/17/219/";
const ISHIKAWA_STOP_URL = "https://kekkon.i-oyacomi.net/notice/263/";
const PAIRS_URL = "https://www.pairs.lv/price";
const ONET_URL = "https://onet.co.jp/service/entry/";
const ONET_QA_URL = "https://onet.co.jp/service/qa/";
const PA_U29_URL = "https://www.p-a.jp/uvalue/";
const FIORE_20S_URL = "https://www.total-marriage.com/pricing/twenties/";
const RB_20S_URL = "https://ringbell-marriage.com/price/20s";
const RB_PRICE_URL = "https://ringbell-marriage.com/price";
const RB_FAQ_URL = "https://ringbell-marriage.com/faq";

const rate = (n: number, d: number) => `${((n / d) * 100).toFixed(1)}%`;
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

// 第17回 図表2-1・2-2 の度数
const partnerRows = [
  { group: "男性 20〜24歳", n: 575, lover: 134, want: 165, notWant: 207, unknown: 34 },
  { group: "男性 25〜29歳", n: 485, lover: 116, want: 163, notWant: 153, unknown: 24 },
  { group: "女性 20〜24歳", n: 648, lover: 199, want: 160, notWant: 219, unknown: 33 },
  { group: "女性 25〜29歳", n: 534, lover: 175, want: 128, notWant: 172, unknown: 26 },
];

// 第16回 表2-2-1 の度数（男20-24・男25-29・女20-24・女25-29）
const ROUTE_N = { m1: 198, m2: 184, f1: 296, f2: 208 };
const routeRows = [
  { item: "学校で", m1: 79, m2: 37, f1: 105, f2: 29 },
  { item: "ネット（インターネット）で", m1: 10, m2: 35, f1: 44, f2: 52 },
  { item: "職場や仕事の関係で", m1: 18, m2: 35, f1: 31, f2: 41 },
  { item: "友人や兄弟姉妹を通じて", m1: 30, m2: 31, f1: 31, f2: 41 },
  { item: "アルバイトで", m1: 21, m2: 8, f1: 28, f2: 7 },
  { item: "学校以外のサークル・クラブ・習いごとで", m1: 12, m2: 11, f1: 24, f2: 7 },
];

// 第17回 図表1-10（18〜24歳／25〜34歳）
const reasonRows = [
  { item: "適当な相手にまだめぐり会わない", m1: "28.1%", m2: "39.2%", f1: "30.1%", f2: "39.9%" },
  { item: "結婚するにはまだ若すぎる", m1: "43.4%", m2: "4.3%", f1: "43.7%", f2: "3.1%" },
  { item: "今は、仕事（または学業）にうちこみたい", m1: "36.6%", m2: "11.7%", f1: "40.3%", f2: "12.7%" },
  { item: "結婚する必要性をまだ感じない", m1: "32.6%", m2: "22.9%", f1: "32.2%", f2: "23.3%" },
];

// 20代の割引料金（公式・税込）。通常料金との差は、1年間在籍した場合の 初期費用＋月会費×12 の差
const agencies = [
  { name: "オーネット", href: "/review/onet/", plan: "アクティブプラン（20代割）", url: ONET_URL, init: 59950, mon: 11000, init0: 99000, mon0: 13200, end: 220000, note: "成婚料はIBJ会員と成婚した場合。オーネット会員どうしの場合は成婚料0円で、本交際に進んだ際に交際サポート料27,500円（休止中の月会費は2,200円）" },
  { name: "パートナーエージェント", href: "/review/partner-agent/", plan: "U29プラン オンラインコース", url: PA_U29_URL, init: 77000, mon: 12100, init0: 99000, mon0: 14300, end: 220000, note: "初期費用は登録料33,000円を含む。20〜29歳が対象で、男性は安定した収入のある方" },
  { name: "リングベル", href: "/review/ringbell/", plan: "ベーシックプラン（20代割）", url: RB_20S_URL, init: 35000, mon: 17600, init0: 55000, mon0: 17600, end: 109800, note: "男性は年収500万円以上かつ安定した職業の方。割引は入会金のみ" },
  { name: "フィオーレ", href: "/review/fiore/", plan: "ショートプラン（20代応援プラン）", url: FIORE_20S_URL, init: 272052, mon: 5830, init0: 320100, mon0: 5830, end: 0, note: "活動できる期間は12か月。割引は入会時初期費用のみ" },
];

const TITLE = "20代で出会いがない人へ｜交際相手がいない未婚者は男性70.4%・女性62.4%、出会い方と費用を比較";
const DESCRIPTION =
  "20代の未婚者で交際相手がいない人は男性70.4%・女性62.4%です（2025年の出生動向基本調査を当サイトが集計）。20代前半と後半で変わる知り合ったきっかけ、機会がない理由、20代の無料・割引を使った費用を公的統計と公式情報で整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/20s-deai/" },
};

const faqs = [
  {
    q: "20代で出会いがないのは自分だけですか？",
    a: "少数の人に限ったことではありません。第17回出生動向基本調査（2025年）を当サイトが集計したところ、20代の未婚者のうち、異性の友人・恋人・婚約者のいずれとも交際していない人は男性70.4%（1,060人中746人）、女性62.4%（1,182人中738人）でした。こども家庭庁の2024年の調査でも、未婚の20代社会人の29.0%が結婚へのハードルとして「そもそも出会いの場所・機会がないこと」を挙げています。",
  },
  {
    q: "20代の社会人は、どこで交際相手と出会っていますか？",
    a: "こども家庭庁の2024年7月の調査では、交際相手がいる未婚の20代社会人2,117人が知り合った場所は、マッチングアプリが24.7%で最も多く、職場や仕事の関係・アルバイト先が19.8%、学校が17.8%でした。Web調査の結果のため、インターネットの利用に慣れた人の回答が多く含まれている可能性があります。",
  },
  {
    q: "社会人になると出会いは減りますか？",
    a: "出会いの数そのものを比べた公的統計は確認できませんでした。ただし、知り合うきっかけは変わります。第16回出生動向基本調査（2021年）を当サイトが集計したところ、交際相手と「学校で」知り合った人は20〜24歳の37.2%から25〜29歳では16.8%に下がり、「ネットで」は10.9%から22.2%、「職場や仕事の関係で」は9.9%から19.4%に上がっていました。",
  },
  {
    q: "20代が無料で使える公的な結婚支援はありますか？",
    a: "埼玉県の「恋たま」は、登録時点で20〜29歳の方の利用登録料（通常2年間で11,000円または16,000円）を無料とするキャンペーンを2027年1月31日まで実施しています。ただし、2026年12月17日に「募集定員間近」と案内しており、期限前に終了する場合があります。東京都の「TOKYO縁結び」は18歳以上の独身の方が対象で、登録料は2年間で11,000円です。",
  },
  {
    q: "20代で結婚相談所に入ると、1年でいくらかかりますか？",
    a: "20代向けの料金を公式サイトで確認した4プランでは、入会時の費用と12か月分の月会費の合計が191,950円〜342,012円でした。成婚料を含めた総額は342,012円〜442,200円です（オーネットはIBJ会員と成婚した場合。当サイトの計算、税込、2026年12月21日確認）。通常料金との差は、1年で20,000円〜65,450円でした。",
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
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/20s-deai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "20代で出会いがない人へ", item: "https://mu-su-bi-ba.com/knowledge/20s-deai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const sec = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const h3 = "text-base font-medium text-[#2C2C2C] pt-2";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function Knowledge20sDeai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "20代で出会いがない人へ" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          20代で出会いがない人へ｜交際相手がいない人の割合と、知り合ったきっかけ・費用の比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（統計は国立社会保障・人口問題研究所とこども家庭庁の公表資料、料金と条件は各サービスの公式サイトを同日に確認。20代の合算・割合・1年の費用は当サイトの計算）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />20代の未婚者は、交際相手がいない人のほうが多数です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>20代の未婚者のうち、<strong>交際相手がいない人は男性70.4%・女性62.4%</strong>です（2025年調査。異性の友人との交際もない人の割合）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>交際相手がいる未婚の20代社会人が知り合った場所は、<strong>マッチングアプリ24.7%・職場やアルバイト先19.8%・学校17.8%</strong>の順です（2024年調査）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>20代前半は「学校で」が37.2%で最も多く、20代後半では<strong>ネット22.2%・職場19.4%・友人の紹介18.4%</strong>が学校の16.8%を上回ります（2021年調査、男女計）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>公的な結婚支援には、<strong>2年間11,000円の東京都</strong>や、20代の登録料が無料の埼玉県（募集定員間近）があります。結婚相談所の20代向け料金は、1年間の活動費が191,950円からです。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>20代で交際相手がいない人の割合（男女・年齢別）</h2>
          <div className={bodyCls}>
            <p>
              国立社会保障・人口問題研究所は、2025年6月に実施した第17回出生動向基本調査の結果を2026年9月に公表しました。この調査では、異性の友人・恋人・婚約者のいずれとも交際していない人を「交際相手なし」としています。20代の未婚者について、公表されている人数から当サイトが割合を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-xs text-[#2C2C2C]/60 pb-2">20代の未婚者の交際状況（第17回・2025年）</caption>
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>未婚者</th>
                    <th className={th}>交際相手なし</th>
                    <th className={th}>うち交際を望む</th>
                    <th className={th}>うち交際を望まない</th>
                    <th className={th}>（参考）恋人・婚約者がいる</th>
                  </tr>
                </thead>
                <tbody>
                  {partnerRows.map((r) => (
                    <tr key={r.group} className="border-t border-[#E5DCCF]">
                      <td className={cell}>{r.group}（{r.n}人）</td>
                      <td className={td}><strong>{rate(r.want + r.notWant + r.unknown, r.n)}</strong></td>
                      <td className={td}>{rate(r.want, r.n)}</td>
                      <td className={td}>{rate(r.notWant, r.n)}</td>
                      <td className={td}>{rate(r.lover, r.n)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20〜24歳と25〜29歳を合わせると、交際相手がいない人は男性1,060人中746人（70.4%）、女性1,182人中738人（62.4%）です。前回の2021年調査を同じ方法で計算した男性68.6%・女性61.3%と比べると、それぞれ1.8ポイント・1.1ポイント高くなりました。
            </p>
            <p>
              一方、交際相手がいない人のすべてが相手を探しているわけではありません。20代の男性では、交際相手がいない人のうち44.0%、女性では39.0%が交際を望んでいます。周囲と比べて焦る必要があるかどうかは、ご自身が交際や結婚を望んでいるかによって異なります。
            </p>
            <p className={src}>
              出典：国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={JN17_DATA_URL} {...ext}>グラフデータ</a> <a href={`${CSV}2-1.csv`} {...ext}>図表2-1</a>・<a href={`${CSV}2-2.csv`} {...ext}>図表2-2</a>、<a href={JN17_PDF_URL} {...ext}>結果の概要</a>（{CHECKED}確認）。表の割合の分母は各年齢の未婚者全体です。「交際相手なし」には、交際の希望が不詳の人を含みます。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>20代前半と後半で変わる、知り合ったきっかけ</h2>
          <div className={bodyCls}>
            <p>
              年齢別のきっかけは、2021年の第16回調査の集計表で確認できます。交際相手がいる20代の未婚者886人について、20〜24歳と25〜29歳に分けて割合を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-xs text-[#2C2C2C]/60 pb-2">交際相手（異性の友人・恋人・婚約者）と知り合ったきっかけ（第16回・2021年）</caption>
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>きっかけ</th>
                    <th className={th}>男性 20〜24歳</th>
                    <th className={th}>男性 25〜29歳</th>
                    <th className={th}>女性 20〜24歳</th>
                    <th className={th}>女性 25〜29歳</th>
                  </tr>
                </thead>
                <tbody>
                  {routeRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]">
                      <td className={cell}>{r.item}</td>
                      <td className={td}>{rate(r.m1, ROUTE_N.m1)}</td>
                      <td className={td}>{rate(r.m2, ROUTE_N.m2)}</td>
                      <td className={td}>{rate(r.f1, ROUTE_N.f1)}</td>
                      <td className={td}>{rate(r.f2, ROUTE_N.f2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男女を合わせると、「学校で」は20〜24歳の37.2%から25〜29歳では16.8%に下がります。「アルバイトで」も9.9%から3.8%に減ります。代わりに「ネットで」が10.9%から22.2%へ、「職場や仕事の関係で」が9.9%から19.4%へ上がり、「友人や兄弟姉妹を通じて」も12.3%から18.4%に増えます。25〜29歳の女性では、ネットが25.0%で最も多いきっかけです。25〜29歳の男性では「学校で」が20.1%で最も多く、ネットと職場がそれぞれ19.0%で続きます。
            </p>
            <p>
              学校やアルバイト先で自然に知り合う機会は、20代の後半に向けて小さくなります。同じ生活を続けていて出会いが減ったと感じる場合は、きっかけの中心が移る時期に当たっている可能性があります。
            </p>
            <h3 className={h3}>2024年・2025年の調査では、アプリなどネットの割合が上がっています</h3>
            <p>
              こども家庭庁が2024年7月に実施した調査では、交際相手がいる未婚の20代社会人2,117人が知り合った場所は、マッチングアプリ24.7%、職場や仕事の関係・アルバイト先19.8%、学校17.8%、SNS7.0%、友人や兄弟姉妹の紹介5.1%の順でした（1つを選択）。
            </p>
            <p>
              2025年の第17回出生動向基本調査でも、恋人または婚約者がいる18〜34歳の未婚者がネットで知り合った割合は、男性19.8%・女性23.0%です。2021年の男性11.9%・女性17.9%から上がりました。最も多いのは男女とも「学校で」（男性29.5%・女性24.6%）です。20代だけの内訳は公表されていませんが、集計対象の男性の76.0%、女性の75.4%が20代です。
            </p>
            <p className={src}>
              出典：<a href={ES_SINGLE_URL} {...ext}>e-Stat 第16回出生動向基本調査 独身者調査 表2-2-1</a>（男性382人・女性504人。分母には不詳を含み、件数の少ない項目は省略）、<a href={CFA_URL} {...ext}>こども家庭庁「若者のライフデザインや出会いに関する意識調査」最終報告サマリ</a> 28頁、<a href={`${CSV}2-4.csv`} {...ext}>第17回出生動向基本調査 図表2-4</a>（男性329人・女性496人）（{CHECKED}確認）。調査ごとに対象者と選択肢が異なるため、割合の差を単純に増減とみなすことはできません。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>20代で出会いがないと感じる理由</h2>
          <div className={bodyCls}>
            <p>
              こども家庭庁の2024年の調査では、未婚の20代社会人6,307人のうち29.0%が、結婚へのハードルとして「そもそも出会いの場所・機会がないこと」を挙げました。そのように答えた1,853人に理由をたずねた結果のうち、主なものは次のとおりです（複数回答）。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>気持ちや得意・不得意に関する理由</strong>：自分に自信がないから57.6%、自分から積極的にアプローチすることが得意ではないから48.4%、人が集まる場が苦手だから41.4%、積極的に人と会いたいと思わないから40.1%</li>
              <li><strong>周囲の環境に関する理由</strong>：交際相手を紹介してもらえる友人・知人がいないから31.0%、身近に同世代の異性がいないから29.7%、社会人になると学生時代のような部活やサークルなどの出会いの場所がないから27.8%、職場に結婚したいと思える相手がいないから24.0%</li>
              <li><strong>時間に関する理由</strong>：仕事や勉強に忙しく、疲れていて、人と出会う気力がないから20.5%、仕事や勉強に忙しく、出会いの場に行く時間がないから20.0%</li>
            </ul>
            <p>
              「学生時代のような出会いの場所がない」を挙げた人は、大学生では9.2%、20代社会人では27.8%、30代社会人では22.4%でした。就職によって生活の場が変わる20代の社会人に、特に多い理由です。
            </p>
            <p>
              また、結婚したいと考えていて交際相手がいない20代社会人2,873人のうち、結婚も視野に入れた相手を見つけるための行動を「全く行動していない」人は49.2%、「あまり行動していない」人は31.9%です。「とても行動している」「まあまあ行動している」は合わせて18.9%でした。
            </p>
            <h3 className={h3}>「適当な相手にめぐり会わない」は、25歳以上で最も多い理由になります</h3>
            <p>
              第17回出生動向基本調査では、独身でいる理由を18〜24歳と25〜34歳に分けて公表しています（複数の理由を選択可）。20代は2つの区分にまたがるため、両方を掲載します。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <caption className="text-left text-xs text-[#2C2C2C]/60 pb-2">独身でいる理由（未婚者・第17回・2025年）</caption>
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>理由</th>
                    <th className={th}>男性 18〜24歳</th>
                    <th className={th}>男性 25〜34歳</th>
                    <th className={th}>女性 18〜24歳</th>
                    <th className={th}>女性 25〜34歳</th>
                  </tr>
                </thead>
                <tbody>
                  {reasonRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]">
                      <td className={cell}>{r.item}</td>
                      <td className={td}>{r.m1}</td>
                      <td className={td}>{r.m2}</td>
                      <td className={td}>{r.f1}</td>
                      <td className={td}>{r.f2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              18〜24歳では年齢の若さや仕事・学業を理由とする人が多く、相手にめぐり会わないことは4番目です。25〜34歳では、男女とも約4割が選び、最も多い理由になります。2021年の調査では、25〜34歳の男性43.3%・女性48.1%でした。
            </p>
            <p>
              こども家庭庁が2026年に実施した「若者10万人の総合調査」の途中経過では、結婚のハードルとして「結婚したいと思える人がいない」を選んだ未婚者は、20〜24歳で男性26.7%・女性32.6%、25〜29歳で男性26.8%・女性33.6%でした（複数回答）。同じ25〜29歳では「安定した結婚生活を送れる収入への不安」が男性37.6%・女性42.1%で、相手の有無より収入の不安を挙げる人が多くなっています。
            </p>
            <p className={src}>
              出典：<a href={CFA_URL} {...ext}>こども家庭庁「若者のライフデザインや出会いに関する意識調査」最終報告サマリ</a> 15・17・20頁、<a href={`${CSV}1-10.csv`} {...ext}>第17回出生動向基本調査 図表1-10</a>（分母は「一生結婚するつもりはない」と答えた人を含む未婚者全体）、<a href={CFA10_URL} {...ext}>こども家庭庁「若者10万人の総合調査（ウェブアンケート・途中経過）」</a> 図表18（{CHECKED}確認）。途中経過は調査会社の登録モニターによる暫定値で、最終報告書で変わる可能性があります。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>20代の無料・割引を使った場合の費用</h2>
          <div className={bodyCls}>
            <p>
              20代には、公的な結婚支援の無料化や、結婚相談所の割引があります。公式サイトで確認した料金をもとに整理しました。金額は税込です。
            </p>
            <h3 className={h3}>公的な結婚支援とマッチングアプリ</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>サービス</th>
                    <th className={th}>20代の費用</th>
                    <th className={th}>対象</th>
                    <th className={th}>確認した注意点</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={cell}><a href={TOKYO_URL} {...ext}>TOKYO縁結び（東京都）</a></td>
                    <td className={cell}><strong>11,000円</strong>（2年間）</td>
                    <td className={cell}>18歳以上の独身で、都内に在住・在勤・在学の方</td>
                    <td className={cell}>独身証明書・年収を確認できる書類が必要。20代の割引の記載なし。累計入会申込数は約43,000人（2026年12月15日時点）</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={cell}><a href={KOITAMA_URL} {...ext}>恋たま（埼玉県）</a></td>
                    <td className={cell}><strong>0円</strong>（<a href={KOITAMA_20_URL} {...ext}>20代限定キャンペーン</a>。通常は2年間で16,000円、市町村や勤務先が会員の場合は11,000円）</td>
                    <td className={cell}>登録時点で20〜29歳の独身で、県内に在住・在勤、または移住をお考えの方</td>
                    <td className={cell}>2027年1月31日まで、募集は700人（予定）。12月17日に<a href={KOITAMA_NEWS_URL} {...ext}>「募集定員間近」</a>と案内</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={cell}><a href={YAMANASHI_URL} {...ext}>縁結び応援事業費補助金（山梨県）</a></td>
                    <td className={cell}>結婚相談所の初期費用を<strong>最大10万円割引</strong></td>
                    <td className={cell}>入会時点で20〜29歳の未婚で、県内に在住・在勤の方</td>
                    <td className={cell}>県に登録された結婚相談所への新規入会が対象。2027年2月28日まで</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={cell}><a href={PAIRS_URL} {...ext}>Pairs（マッチングアプリ）</a></td>
                    <td className={cell}>男性3か月<strong>9,100円</strong>・12か月<strong>20,100円</strong>、女性は基本機能が無料</td>
                    <td className={cell}>年齢による料金の違いの記載なし</td>
                    <td className={cell}>Web購入の場合。アプリ内購入は3か月10,200円・12か月22,400円。自動更新時はアプリ内購入の金額</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              石川県の「いしかわ縁結びマッチング」も、2027年3月31日までの期間で20代の登録料（通常2年間1万円）を無料としています。ただし、登録に使う「あいきゅん」のシステムは、他の自治体の結婚支援システムへの不正アクセスを受けた予防措置として2026年12月8日から停止しており、センターの12月25日の更新では早期の再開は難しい見込みとされています。ほかの県のシステムにも停止があるため、<Link href="/knowledge/ai-konkatsu-jichitai/" className={linkCls}>自治体のAI婚活</Link>のページとあわせてご確認ください。
            </p>
            <h3 className={h3}>結婚相談所の20代向け料金と、通常料金との差</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>相談所・プラン</th>
                    <th className={th}>入会時</th>
                    <th className={th}>月会費</th>
                    <th className={th}>1年の活動費</th>
                    <th className={th}>通常料金との差</th>
                    <th className={th}>成婚料</th>
                    <th className={th}>条件・注意点</th>
                  </tr>
                </thead>
                <tbody>
                  {agencies.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><Link href={r.href} className={linkCls}>{r.name}</Link><span className="block">{r.plan}</span><span className="block text-xs"><a href={r.url} {...ext}>公式の料金</a></span></td>
                      <td className={td}>{yen(r.init)}</td>
                      <td className={td}>{yen(r.mon)}</td>
                      <td className={td}><strong>{yen(r.init + r.mon * 12)}</strong></td>
                      <td className={td}>{yen(r.init0 + r.mon0 * 12 - (r.init + r.mon * 12))}安い</td>
                      <td className={td}>{yen(r.end)}</td>
                      <td className={cell}>{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              1年の活動費は、入会時の費用と12か月分の月会費の合計です。活動費だけを比べるとオーネットが191,950円で最も低くなりますが、IBJ会員と成婚した場合は成婚料を加えて411,950円になります。成婚料を含めた総額は、フィオーレ342,012円、リングベル356,000円、オーネット411,950円（IBJ会員と成婚した場合）、パートナーエージェント442,200円です。
            </p>
            <p>
              20代の割引の対象は、相談所により異なります。オーネットとパートナーエージェントは入会時の費用と月会費の両方、リングベルとフィオーレは入会時の費用のみです。全国の相談所の費用は<Link href="/knowledge/cost/" className={linkCls}>結婚相談所の費用</Link>のページで比較しています。
            </p>
            <p className={src}>
              出典：表内の各公式ページ、<a href={ONET_QA_URL} {...ext}>オーネット「Q&amp;A」</a>、<a href={RB_PRICE_URL} {...ext}>リングベル「料金プラン」</a>・<a href={RB_FAQ_URL} {...ext}>「よくある質問」</a>、いしかわ結婚支援センター<a href={ISHIKAWA_URL} {...ext}>「登録キャンペーン」</a>・<a href={ISHIKAWA_STOP_URL} {...ext}>「【重要】あいきゅんシステム（「いしかわ縁結びイベント」・「いしかわ縁結びマッチング」・「縁結びistによるお見合い」）の停止について」（2026年12月25日更新）</a>（2026年12月26日確認）。1年の活動費・差額・総額は当サイトの計算で、お見合い料やオプションの費用は含みません。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>状況別に見る、20代の出会いの増やし方</h2>
          <div className={bodyCls}>
            <p>ここまでの統計と費用をもとに、当サイトが状況別の候補を整理しました。</p>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                <strong>学生、または就職して間もない方</strong>：20〜24歳では、学校・アルバイト・友人の紹介で知り合った人が男女とも5割を超えています。サークルやアルバイト、学生時代の友人とのつながりを続けることが、費用のかからない方法です。
              </li>
              <li>
                <strong>職場に同世代の異性がいない方</strong>：20代後半で多いのは、ネット・職場・友人の紹介です。職場での出会いが見込めない場合は、友人に紹介を頼むか、マッチングアプリを期間を決めて利用する方法があります。
              </li>
              <li>
                <strong>大人数の場や、自分から声をかけることが苦手な方</strong>：東京都の「TOKYO縁結び」は、相性の良い相手をAIが紹介し、連絡先を交換せずにお見合いの日時と場所を調整できます。担当者に相談しながら進めたい場合は、結婚相談所も候補です。
              </li>
              <li>
                <strong>数年以内の結婚を考えている方</strong>：独身証明書の提出が必要な自治体のサービスや結婚相談所では、相手が独身であることを確かめたうえで活動できます。20代の割引は入会時や契約時の年齢で判定されるため、29歳の方は手続きの時期をご確認ください。
              </li>
              <li>
                <strong>まだ結婚を考えていない方</strong>：20代の未婚者の約3人に1人は、交際相手がおらず、交際を望んでいないと答えています。費用のかかるサービスを急いで始める必要はありません。
              </li>
            </ul>
            <p>
              結婚相手と知り合った年齢の平均は、第17回調査で妻24.8歳・夫26.2歳ですが、30歳を過ぎて知り合い、結婚した夫婦もいます。年齢別の分布は<Link href="/knowledge/deai-nenrei/" className={linkCls}>結婚相手と出会う年齢</Link>、30代の出会い方は<Link href="/knowledge/30s-deai/" className={linkCls}>30代の出会いの場</Link>のページでご紹介しています。
            </p>
            <p className={src}>
              出典：<a href={ES_SINGLE_URL} {...ext}>第16回出生動向基本調査 表2-2-1</a>、第17回 <a href={`${CSV}2-2.csv`} {...ext}>図表2-2</a>・<a href={`${CSV}5-1.csv`} {...ext}>図表5-1</a>、<a href={TOKYO_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>（{CHECKED}確認）。状況別の候補は当サイトの整理で、統計が効果を示しているものではありません。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>2025年の第17回出生動向基本調査における、20代に限った知り合ったきっかけ（公表されているのは18〜34歳の合計のみ）</li>
              <li>こども家庭庁の調査における、20代社会人の知り合った場所と出会いがない理由の男女別の値（性別の集計は15〜24歳・25〜34歳の区分）</li>
              <li>出会いの方法ごとに、20代が交際や結婚に至る割合を同じ基準で比べた公的統計</li>
              <li>ツヴァイの20代割と、とやまマリッジサポートセンターの20代の登録料（{CHECKED}に公式サイトを閲覧できなかったため、表に含めていません）</li>
            </ul>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/20s-dansei/" className={pill}>20代男性の婚活</Link>
            <Link href="/knowledge/30s-deai/" className={pill}>30代の出会いの場</Link>
            <Link href="/knowledge/deai-nenrei/" className={pill}>結婚相手と出会う年齢</Link>
            <Link href="/knowledge/miai-renai/" className={pill}>お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/knowledge/community/" className={pill}>婚活コミュニティの種類</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/knowledge/kekkonsoudanjo-toha/" className={pill}>結婚相談所とは</Link>
            <Link href="/compare/cheap/" className={pill}>安い結婚相談所を1年総額で比較</Link>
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

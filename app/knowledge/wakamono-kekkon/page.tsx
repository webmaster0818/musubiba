import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「結婚できない 若者」。18〜34歳の未婚者全体（男女）の結婚意思・交際状況の長期推移、独身でいる理由の年齢・男女別の構造、
// 年齢別未婚率と婚姻件数の推移、年収別の結婚経験の割合（男女）を一次統計で示す。数値はすべて 2026-12-25 に当サイトが一次資料から取得・計算して確認。
// 原本・計算は /tmp/kw1225e-mu/wakamono-kekkon/（raw/・scripts/calc.py・*.csv）。
// 兄弟ページとの分担：/knowledge/kekkon-fuan-dansei/（男性の結婚意思・独身の理由・年齢別初婚）、/knowledge/renai-shitakunai-dansei/（交際を望まない男性35.7%）、
//   /knowledge/20s-dansei/（20代男性の未婚率・年収別結婚経験）。本ページは男女とも・若者全体・長期の時系列と「理由の構造」に限定し、男性の詳細は各ページへリンクする。
//
// ■ 国立社会保障・人口問題研究所「第17回出生動向基本調査」結果の概要（2025年6月実施・2026年9月11日公表。独身者調査 有効票数6,756票・有効回収率42.7%）
//   概要ページ https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html 、PDF https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf
//   グラフデータ https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html の CSV（cp932・UA 付き curl）
//   ・図表1-1 18〜34歳未婚者の生涯の結婚意思（第8回1982〜第17回2025、男女）。第17回 男性 いずれ75.1%（1,259/1,676）・一生24.0%（403）、女性 いずれ77.8%（1,388/1,783）・一生21.5%（383）
//   ・図表1-10 独身でいる理由（18〜24歳・25〜34歳、男女、未婚者全体に対する選択割合。第17回 総数 男18〜24歳786・25〜34歳890、女906・877）
//   ・図表1-11 「一生結婚するつもりはない」人の変化の可能性 第17回 男性 9.9+29.8=39.7%、女性 11.2+35.8=47.0%（当サイトが2区分を合計。概要本文は「4割程度」「5割弱」）
//   ・図表2-1 恋人または婚約者がいる（再掲）18〜34歳 男女 1982〜2025
//   ・図表2-2 交際相手なし－交際を望まない 18〜34歳 男女 2010〜2025。交際相手なし計 男性74.0%・女性65.4%（PDF p.37 本文）
//   ・図表2-3 異性との交際経験なし 18〜34歳 第16回 男37.7%・女32.7%、第17回 男42.3%・女36.7%
// ■ 国勢調査（年齢別未婚率）
//   ・2025年：令和7年国勢調査 人口等基本集計【不詳補完値】第4-3表（年齢5歳階級）e-Stat statInfId=000040506666（fileKind=0 の xlsx）全国・国籍総数。
//     未婚率＝未婚÷（総数−配偶関係「不詳」）×100（当サイト計算）。男 25〜29歳 2,566,911÷(3,330,331−20)=77.1%、30〜34歳 1,761,319÷(3,273,933−11)=53.8%、
//     女 25〜29歳 2,186,896÷(3,172,677−6)=68.9%、30〜34歳 1,303,738÷(3,110,265−9)=41.9%。男性の値は /knowledge/kekkon-fuan-dansei/・/knowledge/20s-dansei/ と一致。
//   ・1980〜2020年：国立社会保障・人口問題研究所「人口統計資料集（2026年版）」表6-24（総務省統計局『国勢調査報告』。配偶関係不詳を除く割合、2015・2020年は不詳補完値）
//     https://www.ipss.go.jp/syoushika/tohkei/Popular/P_Detail2026.asp?fname=T06-24.htm 。女性の値は /knowledge/20s/ と一致。
// ■ 人口動態統計：厚生労働省「人口動態統計（確定数）」令和7年 上巻 婚姻 第9.1表「都道府県別にみた年次別婚姻件数」e-Stat statInfId=000040503694（fileKind=1 の CSV）
//   全国 1970年1,029,405・2000年798,138・2015年635,225・2019年599,007・2024年485,092・2025年489,158。増減率は当サイト計算。
//   （2025年489,158組はトップページ・/knowledge/kanto/ と一致。/knowledge/single-mother/ の489,119組は概数）
// ■ 総務省「令和4年就業構造基本調査」全国編 第40表（配偶関係×年齢×従業上の地位×所得、有業者）e-Stat statInfId=000040077301（シート a040）
//   従業上の地位「0_総数」・教育「0_総数」。配偶関係は「総数」「うち未婚」の2区分のみ。結婚経験がある割合＝（総数−うち未婚）÷総数（有配偶・死別・離別を含む。有配偶率ではない）。
//   所得16区分を6区分に合算（当サイト計算）。男性の値は /knowledge/20s-dansei/・/knowledge/income-male-300/ と一致。計算：shugyo_t40_calc.csv
// ■ 確認できなかったこと：「結婚できない」と感じている若者の割合そのもの、所得階級別の有配偶率（第40表は配偶関係2区分。第25表 000040077283 は職業別で所得の区分なし）、
//   独身でいる理由の35歳以上の値、出生動向基本調査の男女計の値（概要・グラフデータは男女別のみ）。

const CHECKED = "2026年12月25日";
const TITLE = "結婚できない若者は増えたのか｜18〜34歳未婚者の「一生結婚するつもりはない」は男性24.0%・女性21.5%【出生動向基本調査】";
const DESCRIPTION =
  "第17回出生動向基本調査（2025年）では、18〜34歳の未婚者のうち「一生結婚するつもりはない」は男性24.0%・女性21.5%で、1982年以降で最も高くなりました。結婚意思と交際状況の推移、独身でいる理由、未婚率と婚姻件数の推移を公的統計で整理しています。";

const JNFS17_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const JNFS17_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const JNFS17_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const POP_624_URL = "https://www.ipss.go.jp/syoushika/tohkei/Popular/P_Detail2026.asp?fname=T06-24.htm";
const ESTAT_R7_43_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506666";
const ESTAT_MARRIAGE_URL = "https://www.e-stat.go.jp/stat-search/files?layout=dataset&stat_infid=000040503694";
const ESTAT_SHUGYO_40_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077301";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const lnk = "text-[#A08447] underline";

// 出生動向基本調査 図表1-1（18〜34歳の未婚者・%）
const intentTrend = [
  { y: "1982年（第8回）", mYes: "95.9", mNo: "2.3", fYes: "94.2", fNo: "4.1" },
  { y: "1992年（第10回）", mYes: "90.0", mNo: "4.9", fYes: "90.2", fNo: "5.2" },
  { y: "2002年（第12回）", mYes: "87.0", mNo: "5.4", fYes: "88.3", fNo: "5.0" },
  { y: "2010年（第14回）", mYes: "86.3", mNo: "9.4", fYes: "89.4", fNo: "6.8" },
  { y: "2015年（第15回）", mYes: "85.7", mNo: "12.0", fYes: "89.3", fNo: "8.0" },
  { y: "2021年（第16回）", mYes: "81.4", mNo: "17.3", fYes: "84.3", fNo: "14.6" },
  { y: "2025年（第17回）", mYes: "75.1", mNo: "24.0", fYes: "77.8", fNo: "21.5" },
];

// 出生動向基本調査 図表2-1・2-2（18〜34歳の未婚者・%）。交際を望まないは2010年から掲載
const datingTrend = [
  { y: "1982年", mLover: "21.9", fLover: "23.9", mNot: "—", fNot: "—" },
  { y: "1992年", mLover: "26.3", fLover: "35.4", mNot: "—", fNot: "—" },
  { y: "2002年", mLover: "25.1", fLover: "37.1", mNot: "—", fNot: "—" },
  { y: "2010年", mLover: "24.5", fLover: "34.0", mNot: "27.6", fNot: "22.6" },
  { y: "2015年", mLover: "21.3", fLover: "30.2", mNot: "30.2", fNot: "25.9" },
  { y: "2021年", mLover: "21.1", fLover: "27.8", mNot: "33.5", fNot: "34.1" },
  { y: "2025年", mLover: "19.6", fLover: "27.8", mNot: "35.7", fNot: "35.3" },
];

// 出生動向基本調査 図表1-10（第17回・2025年。未婚者全体に対する選択割合・%）。group は当サイトの分類
const reasons2025 = [
  { r: "結婚するにはまだ若すぎるから", g: "時期・動機", m1824: "43.4", f1824: "43.7", m2534: "4.3", f2534: "3.1" },
  { r: "今は、仕事（または学業）にうちこみたいから", g: "時期・動機", m1824: "36.6", f1824: "40.3", m2534: "11.7", f2534: "12.7" },
  { r: "結婚する必要性をまだ感じないから", g: "時期・動機", m1824: "32.6", f1824: "32.2", m2534: "22.9", f2534: "23.3" },
  { r: "今は、趣味や娯楽を楽しみたいから", g: "時期・動機", m1824: "22.1", f1824: "23.5", m2534: "21.3", f2534: "24.4" },
  { r: "独身の自由さや気楽さを失いたくないから", g: "時期・動機", m1824: "13.4", f1824: "14.2", m2534: "24.7", f2534: "27.9" },
  { r: "適当な相手にまだめぐり会わないから", g: "相手・交際・経済", m1824: "28.1", f1824: "30.1", m2534: "39.2", f2534: "39.9" },
  { r: "異性とうまくつき合えないから", g: "相手・交際・経済", m1824: "10.3", f1824: "7.7", m2534: "18.2", f2534: "13.5" },
  { r: "結婚資金が足りないから", g: "相手・交際・経済", m1824: "21.9", f1824: "16.9", m2534: "22.4", f2534: "12.4" },
  { r: "結婚生活のための住居のめどがたたないから", g: "相手・交際・経済", m1824: "5.2", f1824: "5.0", m2534: "7.0", f2534: "5.6" },
  { r: "親や周囲が結婚に同意しない（だろう）から", g: "相手・交際・経済", m1824: "2.7", f1824: "5.1", m2534: "1.3", f2534: "2.3" },
  { r: "（参考）一生結婚するつもりはない・意思不詳", g: "—", m1824: "20.1", f1824: "18.7", m2534: "29.1", f2534: "25.8" },
];

// 出生動向基本調査 図表1-10（25〜34歳・%）の推移
const reasonTrend = [
  { y: "1992年", mMeet: "53.5", fMeet: "55.3", mNo: "9.6", fNo: "11.7" },
  { y: "2002年", mMeet: "43.7", fMeet: "48.6", mNo: "14.6", fNo: "13.1" },
  { y: "2010年", mMeet: "46.2", fMeet: "51.3", mNo: "14.5", fNo: "12.5" },
  { y: "2015年", mMeet: "45.3", fMeet: "51.2", mNo: "16.7", fNo: "13.0" },
  { y: "2021年", mMeet: "43.3", fMeet: "48.1", mNo: "22.3", fNo: "18.7" },
  { y: "2025年", mMeet: "39.2", fMeet: "39.9", mNo: "29.1", fNo: "25.8" },
];

// 国勢調査の未婚率（%）。1980〜2020年は人口統計資料集 表6-24、2025年は第4-3表から当サイト計算
const mikonTrend = [
  { y: "1980年", m2529: "55.2", m3034: "21.5", f2529: "24.0", f3034: "9.1" },
  { y: "1990年", m2529: "65.1", m3034: "32.8", f2529: "40.4", f3034: "13.9" },
  { y: "2000年", m2529: "69.4", m3034: "42.9", f2529: "54.0", f3034: "26.6" },
  { y: "2010年", m2529: "71.8", m3034: "47.3", f2529: "60.3", f3034: "34.5" },
  { y: "2015年", m2529: "74.6", m3034: "49.8", f2529: "63.2", f3034: "36.6" },
  { y: "2020年", m2529: "76.4", m3034: "51.8", f2529: "65.8", f3034: "38.5" },
  { y: "2025年", m2529: "77.1", m3034: "53.8", f2529: "68.9", f3034: "41.9" },
];

// 人口動態統計（確定数）上巻 婚姻 第9.1表（全国・組）
const marriages = [
  { y: 1970, n: 1029405 },
  { y: 1980, n: 774702 },
  { y: 1990, n: 722138 },
  { y: 2000, n: 798138 },
  { y: 2010, n: 700222 },
  { y: 2015, n: 635225 },
  { y: 2019, n: 599007 },
  { y: 2020, n: 525507 },
  { y: 2021, n: 501138 },
  { y: 2022, n: 504930 },
  { y: 2023, n: 474741 },
  { y: 2024, n: 485092 },
  { y: 2025, n: 489158 },
];
const mOf = (y: number) => marriages.find((r) => r.y === y)!.n;

// 就業構造基本調査 第40表（2022年10月・有業者）。結婚経験がある割合＝（総数−うち未婚）÷総数（当サイト計算・%）
const byIncome = [
  { inc: "200万円未満", m2529: "9.3", m3034: "20.0", f2529: "43.2", f3034: "70.1" },
  { inc: "200〜299万円", m2529: "15.4", m3034: "28.7", f2529: "23.4", f3034: "49.9" },
  { inc: "300〜399万円", m2529: "24.0", m3034: "44.7", f2529: "25.1", f3034: "50.6" },
  { inc: "400〜499万円", m2529: "33.2", m3034: "58.3", f2529: "31.3", f3034: "56.8" },
  { inc: "500〜599万円", m2529: "42.0", m3034: "68.1", f2529: "33.5", f3034: "58.8" },
  { inc: "600万円以上", m2529: "38.9", m3034: "73.8", f2529: "32.2", f3034: "56.6" },
  { inc: "全体（所得不詳を含む）", m2529: "24.9", m3034: "51.9", f2529: "29.9", f3034: "58.1" },
];

const fmt = (n: number) => n.toLocaleString("ja-JP");
const chg = (a: number, b: number) => (((b - a) / a) * 100).toFixed(1);
const absChg = (a: number, b: number) => Math.abs(((b - a) / a) * 100).toFixed(1);
const signed = (a: number, b: number) => { const v = ((b - a) / a) * 100; return `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(1)}`; };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/wakamono-kekkon/" },
};

const faqs = [
  {
    q: "結婚できない若者は増えていますか？",
    a: "「結婚できない」と感じている若者の割合を直接調べた公的統計は、当サイトでは確認できませんでした。関連する値として、第17回出生動向基本調査（2025年）では、18〜34歳の未婚者のうち「いずれ結婚するつもり」は男性75.1%・女性77.8%で、1982年の男性95.9%・女性94.2%から低下しています。「一生結婚するつもりはない」は男性24.0%・女性21.5%で、1982年以降の調査で最も高い値です。",
  },
  {
    q: "若者が独身でいる理由で最も多いものは何ですか？",
    a: "第17回出生動向基本調査では、18〜24歳では「結婚するにはまだ若すぎるから」（男性43.4%・女性43.7%）が最も多く、25〜34歳では「適当な相手にまだめぐり会わないから」（男性39.2%・女性39.9%）が最も多く選ばれています。年齢によって、結婚の時期や動機に関する理由から、相手との出会いに関する理由へと上位が変わります。",
  },
  {
    q: "若者の結婚意欲が下がった理由は分かっていますか？",
    a: "調査を実施した国立社会保障・人口問題研究所は、結果の概要の中で、経済的な問題や仕事上の問題、異性との交際の困難を抱える一部の未婚者が、「結婚したいが結婚できない」という捉え方から「一生結婚するつもりはない」との考えを持つに至ったと考えられる状況も見られる、と説明しています。理由を一つに特定したものではなく、複数の可能性として示されています。",
  },
  {
    q: "年収が低いと結婚できないのですか？",
    a: "令和4年就業構造基本調査から当サイトが計算したところ、働いている30〜34歳の男性で結婚経験がある割合は、年収200万円未満で20.0%、400〜499万円で58.3%、600万円以上で73.8%でした。ただし、同じ時点の分布であり、年収が低いことが結婚しない原因であるとは言えません。女性は年収200万円未満の層で割合が高く、結婚後に働き方を変えた人が含まれていると考えられます。",
  },
  {
    q: "「一生結婚するつもりはない」と答えた人の考えは変わらないのですか？",
    a: "第17回出生動向基本調査で「一生結婚するつもりはない」と回答した18〜34歳の未婚者に、今後「いずれ結婚するつもり」に変わる可能性をたずねたところ、「あると思う」「あるかもしれない」の合計は男性39.7%、女性47.0%でした（当サイトが2区分を合計）。考えが変わる理由としては、「結婚したいと思う相手が現れる」「収入や貯蓄が増える」が多く選ばれています。",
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
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/wakamono-kekkon/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "若者の結婚意思と未婚の現状", item: "https://mu-su-bi-ba.com/knowledge/wakamono-kekkon/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const thName = `${th} min-w-[150px]`;

export default function KnowledgeWakamonoKekkon() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "若者の結婚意思と未婚の現状" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（数値は同日に国立社会保障・人口問題研究所、e-Stat（総務省統計局・厚生労働省）の公表資料で確認。割合・増減率の一部は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />若い未婚者の多くは結婚の意思を持っていますが、その割合は男女とも過去最低になっています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>18〜34歳の未婚者で「いずれ結婚するつもり」は<strong>男性75.1%・女性77.8%</strong>（2025年）です。1982年は男性95.9%・女性94.2%でした。「一生結婚するつもりはない」は男性24.0%・女性21.5%で、初めて男女とも2割を超えました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>独身でいる理由は、18〜24歳では「まだ若すぎる」（男女とも約43%）が、25〜34歳では<strong>「適当な相手にまだめぐり会わない」（男性39.2%・女性39.9%）</strong>が最多です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>交際相手がおらず交際も望まない18〜34歳の未婚者は、2010年の男性27.6%・女性22.6%から、2025年は<strong>男性35.7%・女性35.3%</strong>に増えました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>25〜29歳の未婚率は2025年に男性77.1%・女性68.9%（1980年は55.2%・24.0%）です。婚姻件数は2025年に{fmt(mOf(2025))}組で、前年より{chg(mOf(2024), mOf(2025))}%増えましたが、2015年より{absChg(mOf(2015), mOf(2025))}%少ない水準です（当サイト計算）。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/60 mt-4 leading-relaxed">「結婚できない」と感じている若者の割合を直接調べた公的統計は、当サイトでは確認できませんでした。本ページでは、結婚の意思・交際の状況・独身でいる理由・未婚率と婚姻件数から、若者の結婚をめぐる状況を示しています。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">18〜34歳の未婚者の結婚意思の推移（1982〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国立社会保障・人口問題研究所の出生動向基本調査は、おおむね5年ごとに独身者の結婚意思をたずねています。第17回調査は2025年6月に実施され、2026年9月11日に結果の概要が公表されました。18〜34歳の未婚者の回答を、男女別に1982年から並べると次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={thName}>調査年</th><th className={th}>男性 いずれ結婚するつもり</th><th className={th}>男性 一生結婚するつもりはない</th><th className={th}>女性 いずれ結婚するつもり</th><th className={th}>女性 一生結婚するつもりはない</th></tr></thead>
                <tbody>
                  {intentTrend.map((r) => (
                    <tr key={r.y} className="border-t border-[#E5DCCF]"><td className={td}>{r.y}</td><td className={td}>{r.mYes}%</td><td className={`${td} font-medium`}>{r.mNo}%</td><td className={td}>{r.fYes}%</td><td className={`${td} font-medium`}>{r.fNo}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「一生結婚するつもりはない」の割合は、男性では2010年の9.4%から2025年の24.0%へ、女性では6.8%から21.5%へと、15年で2倍以上になりました。特に直近2回の調査（2021年と2025年）の間の変化が大きく、男性は6.7ポイント、女性は6.9ポイント上がっています。同じ期間の男女差は小さく、結婚意思の低下は男性だけの傾向ではありません。年齢別の男性の値は<Link href="/knowledge/kekkon-fuan-dansei/" className={lnk}>結婚できる気がしない男性へ</Link>のページに掲載しています。
            </p>
            <p>
              一方で、「一生結婚するつもりはない」と回答した人に今後の変化をたずねると、「いずれ結婚するつもり」に変わる可能性が「あると思う」「あるかもしれない」の合計は、男性39.7%、女性47.0%でした（当サイトが2区分を合計）。調査時点の回答が、その後も変わらないとは限りません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JNFS17_URL} {...ext}>国立社会保障・人口問題研究所「第17回出生動向基本調査（結婚と出産に関する全国調査）結果の概要」</a>（2026年9月11日公表）、<a href={JNFS17_DATA_URL} {...ext}>掲載グラフのデータ</a>（図表1-1・1-11）。{CHECKED}確認。表は1982〜2025年の10回のうち7回を抜粋しています。独身者調査の有効回収率は42.7%（有効票数6,756票）です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">交際の状況の推移</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={thName}>調査年（18〜34歳の未婚者）</th><th className={th}>男性 恋人・婚約者がいる</th><th className={th}>女性 恋人・婚約者がいる</th><th className={th}>男性 交際相手なし・交際を望まない</th><th className={th}>女性 交際相手なし・交際を望まない</th></tr></thead>
                <tbody>
                  {datingTrend.map((r) => (
                    <tr key={r.y} className="border-t border-[#E5DCCF]"><td className={td}>{r.y}</td><td className={td}>{r.mLover}%</td><td className={td}>{r.fLover}%</td><td className={`${td} font-medium`}>{r.mNot === "—" ? "—" : `${r.mNot}%`}</td><td className={`${td} font-medium`}>{r.fNot === "—" ? "—" : `${r.fNot}%`}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              恋人または婚約者がいる割合は、女性では2002年の37.1%をピークに2025年は27.8%、男性では2005年の27.1%（表には未掲載）から2025年は19.6%に下がりました。交際相手（異性の友人・恋人・婚約者）がいない人は、2025年に男性74.0%・女性65.4%です。そのうち交際を望まない人の割合は、2021年以降、男女とも3人に1人を超えています。
            </p>
            <p>
              恋人として異性と交際した経験がない人は、男性42.3%（2021年37.7%）、女性36.7%（同32.7%）でした。交際を望まない男性の結婚意思との重なりは<Link href="/knowledge/renai-shitakunai-dansei/" className={lnk}>恋愛はしたくないが結婚したい男性の統計</Link>で、見合い結婚と恋愛結婚の割合の推移は<Link href="/knowledge/miai-renai/" className={lnk}>お見合い結婚と恋愛結婚</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JNFS17_DATA_URL} {...ext}>第17回出生動向基本調査 結果の概要 掲載グラフのデータ</a>（図表2-1・2-2・2-3）、<a href={JNFS17_PDF_URL} {...ext}>結果の概要（PDF）</a> p.37。{CHECKED}確認。「交際を望まない」の区分は2010年調査から掲載されているため、それ以前は「—」としています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">独身でいる理由の構造（年齢・男女別）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              同調査では、「いずれ結婚するつもり」と回答した未婚者に独身でいる理由をたずね（3つまで選択）、「一生結婚するつもりはない」と回答した人も含めた未婚者全体に対する割合を公表しています。当サイトでは選択肢を、結婚の時期や動機に関する理由（「時期・動機」）と、相手との出会い・交際・資金など結婚の条件に関する理由（「相手・交際・経済」）の2つに分けて並べました。この分類は当サイトによるもので、調査の公式の区分ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[220px]`}>独身でいる理由（2025年）</th><th className={th}>分類</th><th className={th}>18〜24歳 男性</th><th className={th}>18〜24歳 女性</th><th className={th}>25〜34歳 男性</th><th className={th}>25〜34歳 女性</th></tr></thead>
                <tbody>
                  {reasons2025.map((r) => (
                    <tr key={r.r} className="border-t border-[#E5DCCF]"><td className={td}>{r.r}</td><td className={td}>{r.g}</td><td className={td}>{r.m1824}%</td><td className={td}>{r.f1824}%</td><td className={td}>{r.m2534}%</td><td className={td}>{r.f2534}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              18〜24歳では、「まだ若すぎる」「仕事（または学業）にうちこみたい」「必要性をまだ感じない」など、時期・動機に関する理由が上位を占めます。25〜34歳になると「まだ若すぎる」は男性4.3%・女性3.1%に下がり、「適当な相手にまだめぐり会わない」が男女とも約4割で最多になります。「独身の自由さや気楽さを失いたくない」は、25〜34歳で男性24.7%・女性27.9%と、年齢が上がると高くなる理由です。
            </p>
            <p>
              男女で差が大きいのは「結婚資金が足りない」で、25〜34歳では男性22.4%に対し女性12.4%でした。「異性とうまくつき合えない」も男性18.2%、女性13.5%と男性が高くなっています。男性の理由の2021年との比較は<Link href="/knowledge/kekkon-fuan-dansei/" className={lnk}>結婚できる気がしない男性へ</Link>に掲載しています。
            </p>
            <p>25〜34歳で最も多い「適当な相手にまだめぐり会わない」と、（参考）「一生結婚するつもりはない・意思不詳」の割合の推移は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={thName}>調査年（25〜34歳）</th><th className={th}>男性 適当な相手にめぐり会わない</th><th className={th}>女性 適当な相手にめぐり会わない</th><th className={th}>男性 一生結婚するつもりはない・意思不詳</th><th className={th}>女性 一生結婚するつもりはない・意思不詳</th></tr></thead>
                <tbody>
                  {reasonTrend.map((r) => (
                    <tr key={r.y} className="border-t border-[#E5DCCF]"><td className={td}>{r.y}</td><td className={td}>{r.mMeet}%</td><td className={td}>{r.fMeet}%</td><td className={`${td} font-medium`}>{r.mNo}%</td><td className={`${td} font-medium`}>{r.fNo}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              女性の「適当な相手にまだめぐり会わない」は2021年の48.1%から2025年の39.9%へ下がり、同じ期間に「一生結婚するつもりはない・意思不詳」は18.7%から25.8%に上がりました。同研究所は結果の概要の中で、交際に関わる困難を抱えた未婚者の一部が「一生結婚するつもりはない」と考えるようになった可能性も考えられる、と説明しています。「相手にめぐり会わない」と答える人が減ったことは、出会いが増えたことを必ずしも意味しない点に注意が必要です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JNFS17_DATA_URL} {...ext}>第17回出生動向基本調査 結果の概要 掲載グラフのデータ</a>（図表1-10）、<a href={JNFS17_PDF_URL} {...ext}>結果の概要（PDF）</a> p.7・p.34。{CHECKED}確認。複数回答のため合計は100%を超えます。年齢は18〜24歳と25〜34歳の2区分のみ公表されています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">20代後半・30代前半の未婚率の推移（1980〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={thName}>国勢調査の年</th><th className={th}>男性 25〜29歳</th><th className={th}>男性 30〜34歳</th><th className={th}>女性 25〜29歳</th><th className={th}>女性 30〜34歳</th></tr></thead>
                <tbody>
                  {mikonTrend.map((r) => (
                    <tr key={r.y} className="border-t border-[#E5DCCF]"><td className={td}>{r.y}</td><td className={td}>{r.m2529}%</td><td className={td}>{r.m3034}%</td><td className={td}>{r.f2529}%</td><td className={td}>{r.f3034}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の国勢調査では、25〜29歳の未婚率は男性77.1%・女性68.9%、30〜34歳は男性53.8%・女性41.9%でした。1980年と比べると、30〜34歳の未婚率は男性で約2.5倍、女性で約4.6倍です（当サイト計算）。2020年から2025年の5年間でも、4つの区分すべてで上がっています。
            </p>
            <p>
              未婚率の上昇は、結婚する年齢が遅くなったことと、結婚しない人が増えたことの両方を含みます。平均初婚年齢の推移は<Link href="/knowledge/tekireiki/" className={lnk}>結婚適齢期と平均初婚年齢</Link>、20代女性の値は<Link href="/knowledge/20s/" className={lnk}>20代女性の婚活</Link>、20代男性の各歳の値は<Link href="/knowledge/20s-dansei/" className={lnk}>20代男性の婚活</Link>、未婚者の男女比は<Link href="/knowledge/mikon-danjohi/" className={lnk}>未婚者の男女比</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：1980〜2020年は<a href={POP_624_URL} {...ext}>国立社会保障・人口問題研究所「人口統計資料集（2026年版）」表6-24</a>（総務省統計局『国勢調査報告』。配偶関係不詳を除く割合。2015年・2020年は不詳補完値）。2025年は総務省統計局「令和7年国勢調査 人口等基本集計【不詳補完値】」<a href={ESTAT_R7_43_URL} {...ext}>第4-3表</a>（全国・国籍総数）から、未婚÷（総数−配偶関係「不詳」）で当サイトが計算。{CHECKED}確認。2010年以前は原数値のため、2015年以降の値とは算出方法が異なります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">婚姻件数の推移</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={thName}>年</th><th className={th}>婚姻件数（全国）</th><th className={th}>2025年の増減率（その年との比較）</th></tr></thead>
                <tbody>
                  {marriages.map((r) => (
                    <tr key={r.y} className="border-t border-[#E5DCCF]"><td className={td}>{r.y}年</td><td className={td}>{fmt(r.n)}組</td><td className={td}>{r.y === 2025 ? "—" : `${signed(r.n, mOf(2025))}%`}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の婚姻件数は{fmt(mOf(2025))}組で、2023年の{fmt(mOf(2023))}組から2年続けて増えました。ただし、2019年（{fmt(mOf(2019))}組）と比べると{absChg(mOf(2019), mOf(2025))}%少なく、1970年（{fmt(mOf(1970))}組）の半分以下です（増減率は当サイト計算）。婚姻件数は再婚を含み、年齢を区別していないため、若者の結婚の動きだけを示す値ではありません。年齢別の初婚件数は<Link href="/knowledge/kekkon-fuan-dansei/" className={lnk}>結婚できる気がしない男性へ</Link>（男性）と<Link href="/knowledge/20s/" className={lnk}>20代女性の婚活</Link>（女性）に掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：厚生労働省「人口動態統計（確定数）」令和7年 上巻 婚姻 <a href={ESTAT_MARRIAGE_URL} {...ext}>第9.1表「都道府県別にみた年次別婚姻件数」</a>（全国）。{CHECKED}確認。表は同表に掲載された年のうち一部を抜粋しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年収別にみた結婚経験の割合（20代後半・30代前半）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              独身でいる理由や結婚の障害では、資金に関する項目が男性で多く選ばれています。総務省の令和4年就業構造基本調査（2022年10月時点）から、働いている人の主な仕事からの年間収入別に、結婚経験がある人（有配偶・死別・離別）の割合を当サイトで計算しました。同表の配偶関係は「総数」と「うち未婚」の2区分のみのため、有配偶率ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={thName}>年収（主な仕事）</th><th className={th}>男性 25〜29歳</th><th className={th}>男性 30〜34歳</th><th className={th}>女性 25〜29歳</th><th className={th}>女性 30〜34歳</th></tr></thead>
                <tbody>
                  {byIncome.map((r) => (
                    <tr key={r.inc} className="border-t border-[#E5DCCF]"><td className={td}>{r.inc}</td><td className={td}>{r.m2529}%</td><td className={`${td} font-medium`}>{r.m3034}%</td><td className={td}>{r.f2529}%</td><td className={td}>{r.f3034}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性では、年収が高い区分ほど結婚経験がある割合が高く、30〜34歳では年収200万円未満の20.0%に対し、600万円以上では73.8%でした。女性では反対に、年収200万円未満の区分で割合が最も高くなっています（30〜34歳で70.1%）。女性の場合、結婚や出産を機に働き方を変えた人が低い年収の区分に含まれていると考えられ、男女で同じように読むことはできません。
            </p>
            <p>
              この表は同じ時点の分布で、年収が結婚の原因であることを示すものではありません。結婚した後に収入が上がった人も含まれます。年収別の詳しい内訳は<Link href="/knowledge/income-male-300/" className={lnk}>年収300万円の男性の婚活</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：総務省「令和4年就業構造基本調査」全国編 <a href={ESTAT_SHUGYO_40_URL} {...ext}>第40表</a>（有業者・従業上の地位総数・教育総数）。所得の16区分を6区分に合算し、（総数−うち未婚）÷総数で当サイトが計算。{CHECKED}確認。「全体」は所得不詳を含む総数から計算しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚を考える場合の確認点</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              統計上、25〜34歳の未婚者が独身でいる理由で最も多いのは、男女とも相手との出会いに関するものです。出会いの方法を検討する際は、費用・入会条件・活動の流れを事前に確認することをおすすめします。結婚相談所の料金は<Link href="/knowledge/cost/" className={lnk}>結婚相談所の料金比較</Link>、入会できる年齢は<Link href="/knowledge/nyukai-nenrei/" className={lnk}>結婚相談所に入会できる年齢</Link>、入会から成婚までの流れは<Link href="/knowledge/flow/" className={lnk}>入会から成婚までの流れ</Link>で整理しています。成婚率は相談所ごとに定義と分母が異なるため、<Link href="/knowledge/seikon-ritsu/" className={lnk}>成婚率の見方</Link>もあわせてご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※料金や条件は変わることがあるため、ご利用前に各社の公式サイトにて最新情報をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">確認できなかった情報</h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>「結婚できない」と感じている若者の割合そのものを調べた公的統計は、当サイトでは確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>出生動向基本調査の結果の概要・グラフデータは男女別の値のみで、男女計の値は掲載されていません。本ページでは男女を並べて示しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>年収別の有配偶率（離別・死別を除いた値）は、就業構造基本調査の公表表では確認できませんでした（第40表の配偶関係は「総数」「うち未婚」の2区分です）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>独身でいる理由の35歳以上の値は、第17回調査の結果の概要・グラフデータでは公表されていません。</span></li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kekkon-fuan-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚できる気がしない男性へ</Link>
            <Link href="/knowledge/renai-shitakunai-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">恋愛はしたくないが結婚したい男性の統計</Link>
            <Link href="/knowledge/20s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">20代女性の婚活</Link>
            <Link href="/knowledge/20s-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">20代男性の婚活</Link>
            <Link href="/knowledge/30sai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30歳で結婚できないと感じたら</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/mikon-danjohi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">未婚者の男女比</Link>
            <Link href="/knowledge/miai-renai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合い結婚と恋愛結婚</Link>
            <Link href="/knowledge/income-male-300/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収300万円の男性の婚活</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金比較</Link>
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

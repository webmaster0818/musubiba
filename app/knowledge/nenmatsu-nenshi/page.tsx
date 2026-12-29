import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// ※休業の記載は2027-01-06以降に見直す（2026〜2027年の年末年始の休業期間・再開日・入会制限・キャンペーンの記載はすべて期限つき。
//   見直し時は「公表している9社」の表・まとめボックス・FAQ・description を外すか、翌年分に差し替える）。
//
// 年末年始の休業について、当サイトのレビュー対象24社（data/fees.ts の FEES）の公式サイト（トップページ・お知らせ／ニュース欄）を
// 2026-12-28 に当サイトが直接取得して確認したもの（推測で埋めていない）。取得物・判定は /tmp/kw1228e-mu/nenmatsu-nenshi/agencies-yearend.csv。
// ・全社の休業期間を公表していた9社：
//   Bridalチューリップ https://bridal-tulip.info/ 〈新着情報 2026.12.05 年末年始休業のお知らせ〉
//   エクセレンス青山 https://www.excellence-aoyama.jp/ 〈年末年始の営業に関するお知らせ〉（HTMLコメント外の表示部分であることを確認）
//   nikoブライダル https://www.niko-bridal.jp/16691741936954 〈年末年始休業および新規入会制限のお知らせ〉
//   流山おおたかの森の相談所 https://n-otakanomori.com/news/2026-12-19-30_interview/ 〈2026.12.14〉
//   マリッジプロ https://prop-p.com/20261211-2/ 〈2026年12月11日〉
//   フィオーレ https://www.total-marriage.com/news/news-1538/ 〈2026/12/01〉
//   ウェルスマ https://www.wealsma.com/news/year-end-holiday-2026/ 〈2026年12月5日〉
//   セブン結婚相談所 https://seven-007.net/news/8442/ 〈2026/11/30〉
//   エン婚活エージェント https://en-konkatsu.com/catalog_request/ 〈資料請求ページの注記〉
// ・一部店舗のみ：サンマリエ（公式トップ https://www.sunmarie.co.jp/ に掲載のお知らせ内、福岡（天神）サロンの店舗概要）
// ・確認できなかった14社は notFound の url 列。
// ・休業日数・中央値・開始日・最終日の社数は scripts/days.py（休業初日と最終日を含めて数えた日数）。
// ・婚姻件数：厚生労働省「令和7年 人口動態統計（確定数）」上巻 婚姻 第9.3表 届出月別にみた年次別婚姻件数及び百分率
//   https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040503695&fileKind=1 （2026-09-30 公開）。
//   12月 44,965件・9.2%、1月 32,564件・6.7%、総数 489,158件。順位・月平均（40,763件）・12月と1月の合計（77,529件・15.8%）は scripts/calc.py。
// ・ツヴァイ：ニュースリリース https://prtimes.jp/main/html/rd/p/000000246.000066446.html （2026年12月22日）、
//   調査 https://www.zwei.com/news/20260122/ （2026年1月5日～7日、20～40歳代 367名、インターネット調査、ツヴァイ婚活研究所）。
// ・リングベル https://ringbell-marriage.com/news/18 （2026/12/25 新規入会枠の受付終了）。

const CHECKED = "2026年12月28日";
const ESTAT_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040503695&fileKind=1";
const ZWEI_RELEASE_URL = "https://prtimes.jp/main/html/rd/p/000000246.000066446.html";
const ZWEI_SURVEY_URL = "https://www.zwei.com/news/20260122/";
const RINGBELL_URL = "https://ringbell-marriage.com/news/18";

type Row = {
  name: string;
  review: string;
  period: string;
  days: number;
  resume: string;
  during: string;
  doc: string;
  url: string;
};

const rows: Row[] = [
  {
    name: "Bridalチューリップ",
    review: "/review/bridal-tulip/",
    period: "2026年12月30日(水)～2027年1月6日(水)",
    days: 8,
    resume: "1月7日(木)13時から営業、1月8日(金)から平常営業",
    during: "会員システムは終日稼働し、検索やお見合いの申し込みは可能。お取次ぎ・お見合い調整・連絡BOXの対応は休業明け",
    doc: "公式トップ「新着情報」2026.12.05",
    url: "https://bridal-tulip.info/",
  },
  {
    name: "エクセレンス青山",
    review: "/review/excellence-aoyama/",
    period: "2026年12月29日(火)～2027年1月3日(日)",
    days: 6,
    resume: "会員登録・カウンセリング・セッティング業務等は1月4日(月)から",
    during: "WEBからの資料請求・見学予約・お問合せは24時間受付",
    doc: "公式トップ「年末年始の営業に関するお知らせ」",
    url: "https://www.excellence-aoyama.jp/",
  },
  {
    name: "nikoブライダル",
    review: "/review/niko-bridal/",
    period: "2026年12月29日(火)～2027年1月3日(日)",
    days: 6,
    resume: "休業中の問い合わせは1月4日(月)9時から順次対応",
    during: "2026年12月1日(火)～2027年1月11日(月・祝)は新規入会の受付を一時的に制限する予定。無料相談の希望は1月12日(火)以降",
    doc: "年末年始休業および新規入会制限のお知らせ",
    url: "https://www.niko-bridal.jp/16691741936954",
  },
  {
    name: "流山おおたかの森の相談所",
    review: "/review/nagareyama-otakanomori/",
    period: "2026年12月31日～2027年1月3日",
    days: 4,
    resume: "1月4日から営業",
    during: "12月29日・30日も入会前の無料カウンセリングを実施（対面・オンラインどちらも可）",
    doc: "お知らせ 2026.12.14",
    url: "https://n-otakanomori.com/news/2026-12-19-30_interview/",
  },
  {
    name: "マリッジプロ",
    review: "/review/marriage-pro/",
    period: "2026年12月30日(水)～2027年1月4日(月)",
    days: 6,
    resume: "1月5日(火)から通常営業",
    during: "休業中の問い合わせ・無料相談の申し込みは1月5日(火)から順次対応",
    doc: "年末年始休業のお知らせ 2026年12月11日",
    url: "https://prop-p.com/20261211-2/",
  },
  {
    name: "FIORE（フィオーレ）",
    review: "/review/fiore/",
    period: "2026年12月29日(火)～2027年1月4日(月)",
    days: 7,
    resume: "1月5日(火)13:00から",
    during: "年内の営業は12月28日(月)まで。休業中の問い合わせは1月5日以降に順次対応",
    doc: "年末年始営業のお知らせ 2026/12/01",
    url: "https://www.total-marriage.com/news/news-1538/",
  },
  {
    name: "ウェルスマ",
    review: "/review/wellsma/",
    period: "2026年12月29日(火)～2027年1月4日(月)",
    days: 7,
    resume: "問い合わせへの返信は1月5日(火)以降",
    during: "入会の申し込みは休業中も受付。契約書説明面談の案内は営業再開後",
    doc: "年末年始休業のお知らせ 2026年12月5日",
    url: "https://www.wealsma.com/news/year-end-holiday-2026/",
  },
  {
    name: "セブン結婚相談所",
    review: "/review/seven/",
    period: "2026年12月29日～2027年1月6日",
    days: 9,
    resume: "記載なし",
    during: "記載なし",
    doc: "年末年始休業のお知らせ 2026/11/30",
    url: "https://seven-007.net/news/8442/",
  },
  {
    name: "エン婚活エージェント",
    review: "/review/en-konkatsu/",
    period: "2026年12月30日(水)～2027年1月4日(月)",
    days: 6,
    resume: "取得アシストサービスの対応は1月5日(火)以降",
    during: "資料請求ページの注記。お知らせ欄には年末年始の掲載なし",
    doc: "資料請求ページ",
    url: "https://en-konkatsu.com/catalog_request/",
  },
];

const notFound: { name: string; note: string; url: string; label: string }[] = [
  { name: "naco-do（ナコード）", note: "お知らせ欄を確認できず、トップページにも記載なし", url: "https://naco-do.com/", label: "公式トップ" },
  { name: "スマリッジ", note: "トップページの「重要なお知らせ」（2026年12月28日のサービス再開の告知まで）に記載なし（12月29日確認）", url: "https://s-marriage.jp/", label: "公式トップ" },
  { name: "ベルロード縁結びサポート", note: "お知らせ欄の最新の掲載は2026年1月21日", url: "https://online.bell-road.com/news/", label: "お知らせ" },
  { name: "マーズカフェ", note: "トップページの新着情報（2026年12月25日まで）に記載なし", url: "https://marzcafe.com/", label: "公式トップ" },
  { name: "Code For Marriage", note: "ニュース欄の最新の掲載は2025年12月17日", url: "https://cf-m.jp/news", label: "ニュース" },
  { name: "P!っと縁結び", note: "お知らせ欄（2026年12月22日まで）に記載なし", url: "https://pi-enmusubi.pipjapan.co.jp/news", label: "お知らせ" },
  { name: "ヒーローマリッジ", note: "お知らせ欄（2026年12月15日まで）に記載なし", url: "https://heromarriage.jp/category/news/", label: "お知らせ" },
  { name: "ムスベル", note: "ニュース欄（2026年12月25日まで）に記載なし", url: "https://www.musbell.co.jp/category/news/", label: "ニュース" },
  { name: "ツヴァイ", note: "休業の告知は確認できず。2027年1月3日(日)～1月31日(日)に入会キャンペーンを実施すると発表", url: "https://www.zwei.com/news/", label: "ニュースリリース" },
  { name: "オーネット", note: "入会前の問い合わせ窓口を「年末年始を除き無休」と常時表記。2026年の具体的な日付は確認できず", url: "https://onet.co.jp/announce/2026/", label: "お知らせ（2026年）" },
  { name: "東京フォリパートナー", note: "お知らせ欄・重要なお知らせに2026年分の掲載なし（前年分は掲載あり）", url: "https://folli.jp/category/information/", label: "お知らせ" },
  { name: "IBJメンバーズ", note: "お知らせ（2026年12月16日まで）に記載なし", url: "https://www.loungemembers.com/newstopics", label: "お知らせ" },
  { name: "パートナーエージェント", note: "NEWS & TOPICS（2026年12月15日まで）に記載なし", url: "https://www.p-a.jp/company/news/", label: "NEWS & TOPICS" },
  { name: "リングベル", note: "休業の告知は確認できず。2026年12月の新規入会枠は上限に達し、受付を終了", url: RINGBELL_URL, label: "お知らせ 2026/12/25" },
];

const monthly: { m: string; n: string; p: string }[] = [
  { m: "1月", n: "32,564", p: "6.7" },
  { m: "2月", n: "40,198", p: "8.2" },
  { m: "3月", n: "54,532", p: "11.1" },
  { m: "4月", n: "30,274", p: "6.2" },
  { m: "5月", n: "41,983", p: "8.6" },
  { m: "6月", n: "31,024", p: "6.3" },
  { m: "7月", n: "57,559", p: "11.8" },
  { m: "8月", n: "41,565", p: "8.5" },
  { m: "9月", n: "26,031", p: "5.3" },
  { m: "10月", n: "40,305", p: "8.2" },
  { m: "11月", n: "48,158", p: "9.8" },
  { m: "12月", n: "44,965", p: "9.2" },
];

const TITLE = "年末年始の婚活｜結婚相談所の休業期間（24社中9社が公表）と12月・1月の婚姻件数";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "2026〜2027年の年末年始の休業を、結婚相談所24社の公式サイトで確認しました。休業期間を公表していたのは9社で、日数の中央値は6日です。休業中にできる手続きと、人口動態統計による12月・1月の婚姻件数もまとめています。",
  alternates: { canonical: "/knowledge/nenmatsu-nenshi/" },
};

const faqs = [
  {
    q: "年末年始も結婚相談所は営業していますか？",
    a: "当サイトが2026年12月28日にレビュー対象24社の公式サイトを確認したところ、全社の年末年始の休業期間を公表していたのは9社でした。休業の開始は12月29日が5社、12月30日が3社、12月31日が1社で、休業の最終日は1月3日が3社、1月4日が4社、1月6日が2社です。残る15社は、一部の店舗のみの記載（1社）または公表を確認できなかった社（14社）です。所属先の休業期間は、担当カウンセラーや公式サイトでご確認ください。",
  },
  {
    q: "休業中にお見合いの申し込みはできますか？",
    a: "Bridalチューリップは、休業期間中も会員システムは終日稼働しており、検索やお見合いの申し込みは可能と案内しています。ただし、お取次ぎ・お見合い調整・連絡BOXの対応は休業明けとなるため、申し込みはできるだけ休業明けに近い時期に行うとお取次ぎまでの時間差が少なくなるとしています。他の8社の告知には、休業中のお見合いの扱いについての記載はありませんでした。",
  },
  {
    q: "年末年始に入会の手続きや無料相談はできますか？",
    a: "社によって異なります。ウェルスマは休業中も入会の申し込みを受け付け、契約書説明面談の案内は営業再開後としています。エクセレンス青山はWEBからの資料請求・見学予約・お問合せを24時間受け付けています。流山おおたかの森の相談所は、休業前の12月29日・30日にも無料カウンセリングの日程を設けています。一方、nikoブライダルは2027年1月11日まで新規入会の受付を一時的に制限する予定で、リングベルは2026年12月の新規入会枠の受付を終了しています。",
  },
  {
    q: "12月や1月は結婚する人が多いのですか？",
    a: "厚生労働省の令和7年（2025年）人口動態統計（確定数）では、届出月別の婚姻件数は12月が44,965件（9.2%）で12か月中4番目、1月が32,564件（6.7%）で9番目でした。最も多いのは7月（57,559件・11.8%）、次いで3月（54,532件・11.1%）です。これは婚姻届を出した月の集計であり、交際や婚活を始めた時期を示すものではありません。",
  },
  {
    q: "年末年始のあとに結婚相談所へ入会する人は増えますか？",
    a: "全社の統計は公表されていません。ツヴァイは、2026年12月22日のニュースリリースで、年末年始は帰省をきっかけに結婚への意識が高まりやすく、1月は入会者数が増加する傾向にあると説明しています。同社が2026年1月に20〜40歳代の367名に行ったインターネット調査では、帰省中に親や親戚から結婚について何らかの話題が出た人は71.7%でした。いずれも1社の発表であり、業界全体の傾向を示すものではありません。",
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
  description: "2026〜2027年の年末年始について、当サイトのレビュー対象24社の公式サイトで休業期間・再開日・休業中に受け付ける手続きを確認し、厚生労働省の人口動態統計による月別の婚姻件数とあわせて整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/nenmatsu-nenshi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "年末年始の婚活", item: "https://mu-su-bi-ba.com/knowledge/nenmatsu-nenshi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

export default function KnowledgeNenmatsuNenshi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "年末年始の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（休業期間は同日時点で各社公式サイトに公表されていた内容です。婚姻件数は厚生労働省「人口動態統計」、社数・日数の集計は当サイトによるものです）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />休業期間を公表している相談所では、12月29日〜1月4日前後の約1週間が休業の目安です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトのレビュー対象24社のうち、2026〜2027年の年末年始の休業期間を公式サイトで公表していたのは<strong>9社</strong>でした（{CHECKED}時点）。休業日数は4〜9日で、<strong>中央値は6日</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>休業の開始は<strong>12月29日が5社</strong>、最終日は<strong>1月4日が4社</strong>で最も多く、Bridalチューリップとセブン結婚相談所は1月6日まで休業します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>休業中も、システム上の検索・お見合いの申し込み（Bridalチューリップ）、入会の申し込み（ウェルスマ）、WEBでの資料請求・見学予約（エクセレンス青山）を受け付ける社があります。お見合いの調整やカウンセリングは休業明けとなります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の婚姻件数（届出月別）は、<strong>12月が44,965件（9.2%）</strong>で12か月中4番目、<strong>1月が32,564件（6.7%）</strong>で9番目でした。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年末年始の休業期間を公表している9社の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトのレビュー対象24社について、{CHECKED}に公式サイトのトップページとお知らせ・ニュース欄を確認し、2026〜2027年の年末年始の休業期間を公表していた9社の記載を整理しました。日数は、休業の初日と最終日を含めて当サイトが数えた値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[920px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[140px]`}>相談所</th><th className={th}>休業期間</th><th className={th}>日数</th><th className={th}>再開・対応の開始</th><th className={th}>休業中の扱いなど</th><th className={th}>確認したページ</th></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href={r.review} className="text-[#A08447] underline">{r.name}</Link></td><td className={td}>{r.period}</td><td className={td}>{r.days}日</td><td className={td}>{r.resume}</td><td className={td}>{r.during}</td><td className={td}><a href={r.url} {...ext}>{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              9社の休業の開始日は、12月29日が5社（エクセレンス青山・nikoブライダル・フィオーレ・ウェルスマ・セブン結婚相談所）、12月30日が3社（Bridalチューリップ・マリッジプロ・エン婚活エージェント）、12月31日が1社（流山おおたかの森の相談所）でした。休業の最終日は、1月3日が3社、1月4日が4社、1月6日が2社です。2027年は1月4日が月曜日にあたるため、9社のうち7社は1月4日または5日から対応を再開します。
            </p>
            <p>
              休業中のお見合いについて記載していたのは、Bridalチューリップの1社でした。同社は、会員システムが終日稼働しているため検索やお見合いの申し込みはできる一方、お取次ぎ・お見合い調整・連絡BOXの対応は休業明けになると案内しています。休業期間中にオンライン面談を行うと明記した社はありませんでした。
            </p>
            <p>
              このほか、サンマリエは、公式トップページに掲載したお知らせの中で、福岡（天神）サロンの年末年始休業を2026年12月30日(水)～2027年1月3日(日)と記載しています。ただし、全社の休業期間と、同サロンの店舗ページでの記載は確認できなかったため、上の9社には含めていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各社公式ページ、<a href="https://www.sunmarie.co.jp/" {...ext}>サンマリエ公式サイト</a>（いずれも{CHECKED}確認）。社数・日数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">休業期間の公表を確認できなかった14社</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              次の14社は、公式サイトのトップページとお知らせ・ニュース欄を確認しましたが、2026〜2027年の年末年始の休業期間の記載を確認できませんでした。会員向けのページや店舗ごとの案内、SNSで告知している可能性があるため、「休業しない」という意味ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[140px]`}>相談所</th><th className={th}>確認した内容</th><th className={th}>確認したページ</th></tr></thead>
                <tbody>
                  {notFound.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.note}</td><td className={td}><a href={r.url} {...ext}>{r.label}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年末年始の前後には、休業とは別に入会の受付を調整している社もあります。リングベルは、2026年12月の新規入会枠が上限に達したため受付を終了し、これから入会を希望する方には2027年1月以降の日程で無料相談の予約を案内しています。nikoブライダルも、2026年12月1日から2027年1月11日まで新規入会の受付を一時的に制限する予定としています。年末年始に入会を検討している場合は、休業期間とあわせて入会の受付状況もご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各社公式ページ、<a href={RINGBELL_URL} {...ext}>リングベル「12月の新規ご入会枠の受付終了と、1月以降のご入会について」</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">12月・1月の婚姻件数（人口動態統計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の令和7年（2025年）人口動態統計（確定数）によると、2025年の婚姻件数は489,158件でした。届出月別にみると、12月は44,965件（9.2%）で12か月中4番目に多く、月平均（約40,763件）を約1割上回ります。1月は32,564件（6.7%）で9番目でした。12月と1月を合わせると77,529件で、年間の15.8%にあたります（月平均と合計の割合は当サイトによる計算）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[360px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>届出月</th><th className={th}>婚姻件数</th><th className={th}>百分率</th></tr></thead>
                <tbody>
                  {monthly.map((r) => (
                    <tr key={r.m} className="border-t border-[#E5DCCF]"><td className={td}>{r.m}</td><td className={td}>{r.n}件</td><td className={td}>{r.p}%</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] font-medium"><td className={td}>総数</td><td className={td}>489,158件</td><td className={td}>100.0%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              同じ表で2016年から2025年までの10年間をみると、12月の割合は7.7%〜9.2%、1月の割合は6.7%〜9.6%の範囲でした。この統計は婚姻届を出した月の集計であり、交際を始めた時期や結婚相談所での活動時期を示すものではありません。年末年始と婚活の関係について、全国の結婚相談所の入会者数を月別に示した公的な統計は、当サイトでは確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ESTAT_URL} {...ext}>厚生労働省「令和7年 人口動態統計（確定数）」上巻 婚姻 第9.3表 届出月別にみた年次別婚姻件数及び百分率（e-Stat）</a>（2026年9月30日公開、{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年末年始の帰省と入会時期についての相談所の発表</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              ツヴァイは、2026年12月22日のニュースリリースで、年末年始は帰省をきっかけに結婚への意識が高まりやすく、1月は入会者数が増加する傾向にあると説明し、2027年1月3日(日)から1月31日(日)まで新規入会者を対象としたキャンペーンを実施すると発表しています。
            </p>
            <p>
              同社が2026年1月5日〜7日に20〜40歳代の男女367名に行ったインターネット調査（ツヴァイ婚活研究所）では、帰省中に親や親戚から結婚について何らかの話題が出た人は71.7%でした。そのうち「結婚はいつするの」などと直接的に聞かれた人が42.9%で最も多く、「遠回しのプレッシャーを受けた」人が30.1%でした。
            </p>
            <p>
              これらは1社の発表と調査であり、他の相談所や業界全体で1月に入会者が増えるかどうかは、当サイトでは確認できていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ZWEI_RELEASE_URL} {...ext}>株式会社ZWEI「1月は入会者数が増加！年末年始の帰省を機に、婚活へ踏み出す一歩を後押し」（PR TIMES、2026年12月22日）</a>、<a href={ZWEI_SURVEY_URL} {...ext}>ツヴァイ「婚活はじめ意識調査」</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年末年始に活動する際に確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>各社の告知の内容から、当サイトでは次の点を事前に確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>所属先の休業期間と、年内の最終営業日・年始の再開日（時刻を含む）</li>
              <li>休業中にお見合いの申し込みができるか、お見合いの調整やお相手への取次ぎはいつ再開されるか</li>
              <li>休業前後に予定しているお見合いのキャンセル・日程変更の連絡先と締め切り</li>
              <li>入会を検討している場合は、無料相談の日程と、新規入会の受付を制限していないか</li>
            </ul>
            <p>
              IBJは、お見合いの前日に双方の相談所の営業時間が終わった後のキャンセルを「当日キャンセル」として扱うと案内しています。休業期間に近い日程のお見合いは、連絡の締め切りを早めに確認しておくことが大切です。キャンセル料と当日扱いになる条件は<Link href="/knowledge/omiai-cancel/" className="text-[#A08447] underline">お見合いのキャンセル料</Link>、休日の違う相手との活動は<Link href="/knowledge/heijitsu-yasumi/" className="text-[#A08447] underline">平日休みの婚活</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※休業期間は{CHECKED}時点の公表内容です。変更される場合があるため、各社の公式サイトでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">確認できなかった情報</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>IBJ（日本結婚相談所連盟）など連盟のシステムの年末年始の運用（お見合いの申し込み・調整の受付）についての案内は、IBJ公式サイトの公開ページでは確認できませんでした。休業中もシステムを利用できるという記載は、加盟相談所であるBridalチューリップの案内によるものです。</li>
              <li>上記14社の休業期間、およびサンマリエの全社・他サロンの休業期間</li>
              <li>9社の告知のうち、休業期間中のオンライン面談の可否を明記したもの</li>
              <li>全国の結婚相談所の月別の入会者数を示す公的な統計</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/heijitsu-yasumi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">平日休みの婚活</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/kousai-kikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚までの交際期間</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">24社の料金比較</Link>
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

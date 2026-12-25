import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-11-29 確認）。
// ・令和8年度 下関市結婚新生活支援補助金（抽選制・エントリー締切 令和8年12月22日・当選者は令和9年2月28日までに申請・上限 夫婦とも39歳以下30万円／29歳以下60万円・所得500万円未満（貸与型奨学金の返済額を控除）・講座受講等の要件・対象経費・問合せ LiveHUB しものせき 0120-540-201・2026年10月26日更新）：下関市「令和8年度 下関市結婚新生活支援補助金のご案内」
// ・同補助金の事前エントリー期間（令和8年10月26日〜12月22日）・1世帯1回：下関市「下関市結婚新生活支援補助金 事前エントリー（抽選）」
// ・補助金の額（実支出額・1,000円未満切捨て）、定住1年以上、講座受講要件、対象経費の定義、令和8年10月20日施行：下関市「下関市結婚新生活支援補助金交付要綱」（PDF）
// ・令和6年度の同事業（エントリー締切 令和7年1月20日・5年以上継続居住の意思・賃借費用は敷金・礼金・共益費・仲介手数料のみ）：下関市「【応募締切りました】新婚世帯を応援！「結婚新生活支援事業」のご案内」（2024年12月6日更新）
// ・結婚新生活支援事業の予算 6,000千円（令和8年度）：下関市「令和8年度当初予算案の概要」（PDF）。婚活イベント開催事業加算（20万円×6地区）は令和7年度当初予算案の概要に記載、令和8年度の概要には記載なし
// ・婚姻・離婚件数（昭和55年〜令和6年、資料 人口動態総覧・保健統計年報）：下関市「統計しものせき（全市の数値（1） 人口・世帯、自然環境）」A91-01-0（xls・令和8年11月更新）
// ・市の「出会い」分類に掲載されている結婚支援は、やまぐち結婚応縁センターの案内1件（下関サポートセンターの所在地・受付日、問合せ 共創イノベーション課）：下関市「出会い・結婚」「出会い」「真剣に結婚をお考えの方の入会をお待ちしています！」
// ・下関サポートセンターの所在地・受付日・受付時間・事前予約制：やまぐち結婚応縁センター「当センターアクセス」（下関の電話番号はコメントアウト内にのみ記載のため不掲載）
// ・成婚数292組（令和8年10月31日時点）：同 公式トップページ
// ・やまぐちマッチングイベント 下関会場（7月26日・海峡メッセ下関・25〜39歳・男女各30名・参加費2,000円）：山口県 記者配布資料（PDF）
// ・下関市オリジナル婚姻届（ふく・ホタル・関門橋・海峡ゆめタワー等・3枚1組・配布場所）：下関市「下関市オリジナル婚姻届」（2025年2月1日更新）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY_DEAI_URL = "https://www.city.shimonoseki.lg.jp/life/1/2/";
const CITY_MSC_URL = "https://www.city.shimonoseki.lg.jp/site/citypromotion/96230.html";
const CITY_SHINSEIKATSU_URL = "https://www.city.shimonoseki.lg.jp/site/citypromotion/131804.html";
const CITY_SHINSEIKATSU_R6_URL = "https://www.city.shimonoseki.lg.jp/site/citypromotion/123230.html";
const CITY_YOUKOU_PDF = "https://www.city.shimonoseki.lg.jp/uploaded/attachment/101160.pdf";
const CITY_ENTRY_URL = "https://kekkonhojokin.shimonoseki-life.jp/";
const CITY_BUDGET_R8_PDF = "https://www.city.shimonoseki.lg.jp/uploaded/attachment/93777.pdf";
const CITY_BUDGET_R7_PDF = "https://www.city.shimonoseki.lg.jp/uploaded/attachment/83352.pdf";
const CITY_STAT_URL = "https://www.city.shimonoseki.lg.jp/soshiki/134/1208.html";
const CITY_STAT_XLS = "https://www.city.shimonoseki.lg.jp/uploaded/attachment/101241.xls";
const CITY_TODOKE_URL = "https://www.city.shimonoseki.lg.jp/soshiki/20/3492.html";
const MSC_TOP_URL = "https://www.yamaguchi-msc.jp/";
const MSC_ACCESS_URL = "https://www.yamaguchi-msc.jp/access/";
const PREF_PRESS_EVENT_PDF = "https://www.pref.yamaguchi.lg.jp/uploaded/attachment/243163.pdf";

// 統計しものせき A91-01-0「婚姻・離婚件数」（資料 人口動態総覧・保健統計年報）から転記
const marriages = [
  { year: "令和2年（2020年）", marriage: 888, divorce: 404 },
  { year: "令和3年（2021年）", marriage: 871, divorce: 386 },
  { year: "令和4年（2022年）", marriage: 795, divorce: 336 },
  { year: "令和5年（2023年）", marriage: 704, divorce: 325 },
  { year: "令和6年（2024年）", marriage: 702, divorce: 362 },
];

// 同表の長期推移（10年ごとの代表年）
const longTerm = [
  { year: "昭和55年（1980年）", marriage: 2079 },
  { year: "平成2年（1990年）", marriage: 1451 },
  { year: "平成12年（2000年）", marriage: 1654 },
  { year: "平成22年（2010年）", marriage: 1369 },
  { year: "令和元年（2019年）", marriage: 1057 },
  { year: "令和6年（2024年）", marriage: 702 },
];

export const metadata: Metadata = {
  title: "下関市で結婚相談所を探す方へ｜結婚新生活支援補助金（最大60万円・抽選）と海峡メッセ下関のサポートセンター",
  description:
    "下関市の結婚支援を公式情報で整理しています。海峡メッセ下関3階にある県の下関サポートセンターの受付日、市の結婚新生活支援補助金（最大60万円・令和8年度のエントリー受付は終了）、婚姻件数の推移、民間の結婚相談所との費用の違いを掲載しています。",
  alternates: { canonical: "/knowledge/shimonoseki/" },
};

const faqs = [
  {
    q: "下関市に市営の結婚相談所はありますか？",
    a: "2026年11月29日時点で、下関市の公式サイトの「出会い・結婚」の分類ページを確認しましたが、市が運営する結婚相談所や結婚相談員の窓口は確認できませんでした。「出会い」の分類に掲載されているのは、山口県が運営する「やまぐち結婚応縁センター」の案内で、市内の窓口として海峡メッセ下関3階の「下関サポートセンター」が紹介されています。",
  },
  {
    q: "下関サポートセンターはいつ開いていますか？",
    a: "やまぐち結婚応縁センターの公式サイトでは、下関サポートセンター（下関市豊前田町三丁目3-1 海峡メッセ下関3階）の受付日は、第1・3・5週の金曜日・日曜日と、第2・4週の月曜日・土曜日です。受付時間は月曜日・金曜日が12時〜17時、土曜日・日曜日・祝日が11時〜16時で、火曜日〜木曜日と年末年始は休みです。来所には事前予約が必要です。なお、2026年12月25日時点ではセンターのシステムが停止しており、新規の会員登録はできません。来所の前に、センター（083-976-8300）へご確認ください。",
  },
  {
    q: "下関市の結婚新生活支援補助金はいくらですか？",
    a: "令和8年度は、夫婦ともに婚姻日時点で39歳以下の世帯は1夫婦につき最大30万円、夫婦ともに29歳以下の世帯は最大60万円です。住宅取得費用（建物購入費のみ）、リフォーム費用、賃借費用（家賃・敷金・礼金等）、引越費用（業者利用分のみ）のうち、令和8年4月1日から令和9年3月31日に支払った分が対象です。補助は抽選制で、令和8年度の事前エントリーは2026年12月22日に締め切られ、受付は終了しています（2026年12月25日確認）。",
  },
  {
    q: "結婚新生活支援補助金の抽選に応募できるのはどのような夫婦ですか？",
    a: "令和8年4月1日から令和9年3月31日の間に婚姻届を提出し受理された夫婦（提出予定を含む）で、夫婦ともに婚姻日時点で39歳以下、夫婦の前年の合計所得金額から返済した貸与型奨学金の額を引いた額が500万円未満、夫婦ともに下関市に居住（予定を含む）していることなどが要件です。令和8年度からは、夫婦双方がライフデザイン・プレコンセプションケア・共家事共育てに関する講座の受講、または医療機関等への妊娠・出産に関する相談のいずれかを行っていることも要件に加わっています。",
  },
  {
    q: "下関市の婚姻件数はどのくらいですか？",
    a: "下関市の「統計しものせき」によると、令和6年の婚姻件数は702組です。令和2年の888組から5年間で186組（当サイトの計算で20.9%）減っています。統計の残る昭和55年は2,079組で、令和6年はその約3分の1の水準です。",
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
  headline: "下関市で結婚相談所を探す方へ：結婚新生活支援補助金、海峡メッセ下関の下関サポートセンター、市の婚姻件数と民間の結婚相談所との比較",
  description:
    "令和8年度の下関市結婚新生活支援補助金（最大60万円・抽選制）、やまぐち結婚応縁センターの下関サポートセンターの受付日、下関市の婚姻件数の推移、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-11-29",
  dateModified: "2026-12-25",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shimonoseki/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "下関市の結婚相談所と婚活支援", item: "https://mu-su-bi-ba.com/knowledge/shimonoseki/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeShimonoseki() {
  const first = marriages[0];
  const last = marriages[marriages.length - 1];
  const diff = first.marriage - last.marriage;
  const diffPct = ((diff / first.marriage) * 100).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "下関市の結婚相談所と婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          下関市で結婚相談所を探す方へ：結婚新生活支援補助金、海峡メッセ下関の下関サポートセンター、市の婚姻件数と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月25日（県センターのシステム停止と、結婚新生活支援補助金のエントリー受付終了を山口県・下関市の公式ページで確認。下関市の結婚新生活支援補助金・予算・統計・婚姻届、やまぐち結婚応縁センターの下関サポートセンターの受付日、山口県のイベント資料は、2026年11月29日に下関市・山口県・同センターの公式サイトで確認）</p>

        <CenterStopNotice center="yamaguchi" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />下関市の公的な結婚支援は、県センターの下関窓口と、市の結婚新生活支援補助金が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>出会いの支援は、山口県の「やまぐち結婚応縁センター」の<strong>下関サポートセンター（海峡メッセ下関3階）</strong>が市内の窓口です。受付は<strong>第1・3・5週の金・日曜日、第2・4週の月・土曜日</strong>で、事前予約制です。<strong>システムの停止中は新規の会員登録ができません</strong>（2026年12月25日確認）。市が運営する結婚相談所は、2026年11月29日時点で確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後の支援として、下関市は<strong>結婚新生活支援補助金</strong>（夫婦とも39歳以下は最大30万円、29歳以下は<strong>最大60万円</strong>）を設けています。令和8年度は抽選制で、<strong>事前エントリーは2026年12月22日に締め切られ、受付は終了しています</strong>。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>下関市の婚姻件数は令和2年の{first.marriage}組から令和6年の{last.marriage}組へ、{diff}組（{diffPct}%）減っています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>担当者からお相手の紹介や交際の助言を受けたい場合は、民間の結婚相談所が選択肢になります。<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">下関サポートセンター（海峡メッセ下関）の場所と受付日</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              下関市の公式サイトの「出会い」の分類には、山口県が運営するやまぐち結婚応縁センターの会員募集の案内が掲載されており、市内の窓口として下関サポートセンターが紹介されています。センターの公式サイトに掲載されている内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所在地</td><td className={td}>下関市豊前田町三丁目3-1 海峡メッセ下関3階</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>受付日</td><td className={td}>第1・3・5週の金曜日・日曜日、第2・4週の月曜日・土曜日（火曜日〜木曜日と年末年始は休み）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>受付時間</td><td className={td}>月曜日・金曜日 12:00〜17:00、土曜日・日曜日・祝日 11:00〜16:00</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>来所</td><td className={td}>事前予約が必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問合せ</td><td className={td}>やまぐち結婚応縁センター 083-976-8300（市の案内ページに関する問合せは下関市共創イノベーション課 083-231-5838）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              受付は週2日程度で、曜日は週によって入れ替わります。たとえば第1週は金曜日と日曜日、第2週は月曜日と土曜日です。通常は、センターの入会手続きをオンラインでも行えますが、システムの停止中は、オンライン・来所のいずれも新規の会員登録はできません（2026年12月25日確認）。センターの料金（入会金・更新料は無料）、登録条件、活動のルールは、当サイトの<Link href="/knowledge/yamaguchi/" className="text-[#A08447] underline">山口県の結婚支援（やまぐち結婚応縁センター）</Link>で整理しています。センター全体の成婚数は292組（令和8年10月31日時点）と表示されています。下関サポートセンターの利用者数や、下関市在住の会員数は、2026年11月29日時点で公式サイトで確認できませんでした。
            </p>
            <p>
              山口県が2026年夏に開催した「やまぐちマッチングイベント」では、下関市の会場も海峡メッセ下関でした（7月26日開催・対象25〜39歳・男女各30名・参加費2,000円）。このイベントはすでに終了しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_DEAI_URL} {...ext}>下関市「出会い・結婚」</a>・<a href={CITY_MSC_URL} {...ext}>下関市「真剣に結婚をお考えの方の入会をお待ちしています！［やまぐち結婚応縁センター］」</a>・<a href={MSC_ACCESS_URL} {...ext}>やまぐち結婚応縁センター「当センターアクセス」</a>・<a href={MSC_TOP_URL} {...ext}>同 公式トップページ</a>・<a href={PREF_PRESS_EVENT_PDF} {...ext}>山口県 記者配布資料「やまぐちマッチングイベント（夏期実施分）参加者募集」（PDF）</a>（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">令和8年度 下関市結婚新生活支援補助金</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              下関市は、婚姻に伴う新生活の経済的な負担を軽くするため、抽選に当選した新婚世帯に、住居取得費用・住居賃借費用・引越費用・リフォーム費用の一部を補助しています。令和8年度の内容は次のとおりです（2026年10月26日更新の市公式ページと交付要綱より）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助の上限</td><td className={td}>夫婦ともに婚姻日時点で39歳以下：1夫婦につき最大30万円。夫婦ともに29歳以下：最大60万円（補助額は対象経費の実支出額で、1,000円未満は切り捨て）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚姻の時期</td><td className={td}>令和8年4月1日から令和9年3月31日の間に婚姻届を提出し、受理された夫婦（提出予定を含む）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所得の要件</td><td className={td}>夫婦の前年の所得（合計所得金額）の合計から、返済した貸与型奨学金の額を引いて500万円未満</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>そのほかの主な要件</td><td className={td}>夫婦ともに下関市に居住（予定を含む）、交付日から1年以上申請した住宅に定住する意思がある、過去に結婚新生活支援補助金（他の自治体の同種の制度を含む）を受けていない、他の公的制度の住宅補助・家賃補助を受けていない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座の受講等の要件</td><td className={td}>夫婦双方が、令和8年4月1日〜令和9年3月31日の間に、ライフデザインの支援に関する講座、プレコンセプションケアに関する講座、共家事・共育てに関する講座のいずれかの受講、または医療機関等への妊娠・出産に関する相談を行っていること（夫婦で別の取組でも可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>令和8年4月1日〜令和9年3月31日に支払った、住宅取得費用（建物購入費のみ）、リフォーム費用（外構・家電を除く）、賃借費用（家賃・敷金・礼金・共益費・仲介手数料。住宅手当分は控除）、引越費用（業者利用分のみ）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込みの流れ</td><td className={td}>事前エントリー（抽選申込み・1世帯1回）→ 抽選結果をメールで通知 → 当選者のみ令和9年2月28日までに申請書を市に提出 → 交付</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>エントリー期間</td><td className={td}>令和8年（2026年）10月26日〜12月22日（受付は終了・2026年12月25日確認）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問合せ先</td><td className={td}>移住定住トータルサポートセンター「LiveHUB しものせき」0120-540-201（火曜〜土曜 10時〜17時、祝日・年末年始を除く）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              下関市の令和8年度当初予算案の概要では、この結婚新生活支援事業の予算は6,000千円（600万円）です。全員が上限の30万円を受けた場合でおよそ20世帯分にあたりますが、これは当サイトの単純計算で、当選数は公式サイトで確認できませんでした（2026年11月29日時点）。補助を受けられるのは抽選に当選した世帯のみのため、エントリーを済ませた方も、当選するまで交付は決まらない点にご注意ください。
            </p>
            <p>
              令和6年度の案内（エントリー締切 令和7年1月20日）と比べると、令和8年度は定住の意思の要件が「5年以上継続して本市に居住」から「交付日から1年以上」に短くなり、賃借費用の対象に家賃が含まれるようになっています。一方で、講座の受講等の要件が新たに加わっています。交付要綱は令和8年10月20日に改正・施行されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SHINSEIKATSU_URL} {...ext}>下関市「令和8年度 下関市結婚新生活支援補助金のご案内」（2026年10月26日更新）</a>・<a href={CITY_ENTRY_URL} {...ext}>下関市「下関市結婚新生活支援補助金 事前エントリー（抽選）」</a>・<a href={CITY_YOUKOU_PDF} {...ext}>「下関市結婚新生活支援補助金交付要綱」（PDF）</a>・<a href={CITY_SHINSEIKATSU_R6_URL} {...ext}>下関市「【応募締切りました】新婚世帯を応援！「結婚新生活支援事業」のご案内」（2024年12月6日更新）</a>・<a href={CITY_BUDGET_R8_PDF} {...ext}>下関市「令和8年度当初予算案の概要」（PDF）</a>（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">下関市の婚姻件数の推移</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              下関市の「統計しものせき」に掲載されている婚姻・離婚件数（直近5年）は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.year} className="border-t border-[#E5DCCF]"><td className={td}>{m.year}</td><td className={td}>{m.marriage}組</td><td className={td}>{m.divorce}組</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              婚姻件数は、令和2年の{first.marriage}組から令和6年の{last.marriage}組へ{diff}組減りました（当サイトの計算で{diffPct}%減）。令和元年は1,057組で、令和2年に1,000組を下回っています。令和5年（704組）から令和6年（702組）はほぼ横ばいです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年（長期の推移）</th><th className={th}>婚姻件数</th></tr></thead>
                <tbody>
                  {longTerm.map((m) => (
                    <tr key={m.year} className="border-t border-[#E5DCCF]"><td className={td}>{m.year}</td><td className={td}>{m.marriage.toLocaleString()}組</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              統計の残る昭和55年の2,079組と比べると、令和6年の702組は約3分の1（当サイトの計算で33.8%）の水準です。婚姻件数は人口や年齢構成の変化の影響も受けるため、件数の減少だけで結婚のしやすさを判断することはできません。目安としてご覧ください。
            </p>
            <p>
              なお、下関市は婚姻届を提出する方に向けて、「ふく」や「ホタル」、関門橋、海峡ゆめタワー、クジラ・ペンギンのイラストを入れた3枚1組の「下関市オリジナル婚姻届」を、本庁市民サービス課・各総合支所市民生活課・本庁の各支所で配布しています。全国どこの市区町村役場にも提出できます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_STAT_XLS} {...ext}>下関市「婚姻・離婚件数」（Excel・A91-01-0）</a>（資料 厚生労働省「人口動態総覧」・山口県健康福祉部「保健統計年報」）・<a href={CITY_STAT_URL} {...ext}>「統計しものせき（全市の数値（1） 人口・世帯、自然環境）」</a>・<a href={CITY_TODOKE_URL} {...ext}>下関市「下関市オリジナル婚姻届」</a>（いずれも2026年11月29日確認）。表の値は統計表から当サイトで転記したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">地域の婚活イベントへの市の支援</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              下関市の令和7年度当初予算案の概要には、地域のまちづくり協議会への「まちづくり交付金」の一部として「婚活イベント開催事業加算（20万円×6地区）」が記載されていました。これは個人向けの補助ではなく、地区のまちづくり協議会が開く婚活イベントを支援するものです。令和8年度当初予算案の概要の同じ事業の欄には、この加算の記載はありませんでした。
            </p>
            <p>
              2026年11月29日時点で、下関市の公式サイトの「出会い・結婚」の分類では、市が主催する婚活イベントの案内や、民間の結婚相談所の入会費用を補助する制度は確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_BUDGET_R7_PDF} {...ext}>下関市「令和7年度当初予算案の概要」（PDF）</a>・<a href={CITY_BUDGET_R8_PDF} {...ext}>「令和8年度当初予算案の概要」（PDF）</a>・<a href={CITY_DEAI_URL} {...ext}>下関市「出会い・結婚」</a>（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>やまぐち結婚応縁センター（下関サポートセンター）</td><td className={td}>入会金・更新料 無料（お見合い等の飲食代は実費）</td><td className={td}>会員がシステムで検索して申し込む（センターからの紹介はなし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による（担当者による紹介・助言を行う会社が多い）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>（結婚後）下関市結婚新生活支援補助金</td><td className={td}>新居の費用等に最大30万円・29歳以下の夫婦は最大60万円（抽選）</td><td className={td}>出会いの支援ではなく、結婚後の住居費等の補助</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用だけを比べると、県のセンターは民間の結婚相談所よりも大幅に低く抑えられます。一方で、下関サポートセンターの受付は週2日程度で、お相手探しは会員ご自身がシステムで行う仕組みです。担当者からお相手の提案を継続して受けたい方や、交際中の相談をしたい方は、民間の結婚相談所も比べて検討するのが目安です。下関市から利用する場合は、自宅から活動できるオンライン型の結婚相談所や、関門海峡をはさんだ北九州市・福岡県の結婚相談所も選択肢になります。結婚が決まった後は、民間・公的のどちらで出会った場合でも、要件を満たせば市の結婚新生活支援補助金の抽選に応募できます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の内容は、下関市とやまぐち結婚応縁センターの公式サイトで2026年11月29日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/yamaguchi/" className={pill}>山口県の結婚支援（やまぐち結婚応縁センター）</Link>
            <Link href="/knowledge/kitakyushu/" className={pill}>北九州市の婚活支援</Link>
            <Link href="/knowledge/sasebo/" className={pill}>佐世保市の婚活支援</Link>
            <Link href="/knowledge/mito/" className={pill}>水戸市の婚活支援</Link>
            <Link href="/knowledge/kariya/" className={pill}>刈谷市の婚活支援</Link>
            <Link href="/knowledge/ueno/" className={pill}>上野・台東区の結婚相談所</Link>
            <Link href="/area/fukuoka/" className={pill}>福岡の結婚相談所</Link>
            <Link href="/area/hiroshima/" className={pill}>広島の結婚相談所</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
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

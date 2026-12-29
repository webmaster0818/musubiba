import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-11-29 確認）。
// ・させぼ婚活サポートプラザ（させぼ市民活動交流プラザ内・〒857-0864 佐世保市戸尾町5-1・電話0956-22-1165・開所日 火〜土曜・10時〜17時（水曜・土曜は18時まで）・休業日 日曜・月曜・祝日・年末年始・月曜が祝日の場合は翌日・令和8年度の開所日カレンダーPDF・所管 子ども未来部子ども政策課）：佐世保市「させぼ婚活サポートプラザ開所スケジュール」（2026年3月25日更新）
// ・同プラザの休業日の別表記（月曜が祝日の場合は直近の平日が休み）：佐世保市「さぁ、婚活をはじめよう」（2024年7月4日更新）
// ・長崎県お見合いシステムの登録・閲覧が同プラザでもできること、登録は窓口またはオンライン、登録料2年間10,000円、県・市町主催の婚活イベント等への参加・応募を申告すると半額5,000円になる「半額プラン2026」、20代・30代限定の登録料半額キャンペーン（2026年12月1日〜2027年3月15日）、縁結び隊、ながさきめぐりあい事業：佐世保市「長崎県婚活事業」（2026年11月26日更新）
// ・半額プラン2026の内容（応募したことを登録・更新時に申告すると5,000円）：長崎県婚活サポートセンター あいたか お知らせ「出会い・交流イベント，セミナー等 応募者限定のシステム登録料 半額プラン2026！」
// ・陸上自衛隊水陸機動団主催の婚活・恋活パーティー（7回目・2026年12月12日（土）10時30分〜15時・相浦駐屯地・20〜40歳の独身女性・定員20名・参加費3,500円・申込締切12月3日・抽選結果は12月4日までに連絡・申込はあいたか経由）：佐世保市「＜令和8年12月12日イベント＞婚活・恋活パーティー」（2026年11月12日更新）
// ・婚姻件数・婚姻率（令和元年〜令和5年、資料 長崎県「衛生統計年報（人口動態編）」、令和5年の率は未確定）：佐世保市「令和7年版佐世保市統計書（第36回）」16 衛生 A 医療 4 人口動態（婚姻、離婚等）（PDF・令和8年4月発行）
// ・婚姻件数が2020年時点で1,071件、2010年から10年間で337件減少：佐世保市 次期「させぼっ子未来プラン」策定に向けた現状と課題の整理表（資料6・PDF）
// ・年齢5歳階級別・男女別の未婚者数（佐世保市・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
// ・結婚新生活支援事業（平成30年度に実施・申請者なしで令和元年度から見合わせ・令和3年度は実施見送り）：佐世保市「【市長への手紙】結婚新生活支援事業について」（2021年11月2日更新）
// ・市営住宅の「戸数枠設定方式」（若者夫婦世帯＝夫婦（婚姻の予約者を含む）のみの世帯で、いずれかが40歳未満）：佐世保市「子育て世帯等のみが申込みできる「戸数枠設定方式」を始めました」（2025年5月8日更新）
// ・オリジナル婚姻届（複写式・令和7年4月にデザイン変更・配布場所）：佐世保市「本市オリジナルの「婚姻届・出生届」」（2025年7月7日更新）
// ・オリジナル婚姻届受理証明書（1通1,400円・約10日・通常タイプ350円・佐世保市で婚姻届を提出した方）：佐世保市「佐世保市オリジナル婚姻届受理証明書」（2025年11月4日更新）
// ・独身証明書（佐世保市に本籍がある方・1通300円・本人のみ請求可・オンライン/郵送も可）：佐世保市「身分証明書・独身証明書」（2026年2月27日更新）
// ・お見合いシステムの必要書類（3か月以内に取得した本籍地の市町村長発行の独身証明書・戸籍抄本も可）：長崎県婚活サポートセンター あいたか「よくあるご質問」（headless で表示して確認）
// ・あいたかの制度の詳細（必要書類・申込みのルール・実績）は当サイト /knowledge/nagasaki/ で説明済みのため本ページでは繰り返さない
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.sasebo.lg.jp";
const PLAZA_URL = `${CITY}/siminseikatu/comkyo/2018konkatsunittei.html`;
const PLAZA_CAL_PDF = `${CITY}/documents/23270/kaisyo8.pdf`;
const PLAZA_START_URL = `${CITY}/siminseikatu/comkyo/2020konkatsu.html`;
const KONKATSU_INDEX_URL = `${CITY}/kurashi/konkatsu/index.html`;
const PREF_JIGYO_URL = `${CITY}/siminseikatu/comkyo/r512konkatsu.html`;
const EVENT_URL = `${CITY}/siminseikatu/comkyo/20261212rikujyoujieitai.html`;
const TOUKEISHO_URL = `${CITY}/kikaku/seisak/toukeisyo.html`;
const TOUKEISHO_PDF = `${CITY}/documents/41873/r7saseboshitoukeisho.pdf`;
const KODOMO_PLAN_PDF = `${CITY}/documents/38580/06_shiryou6.pdf`;
const TEGAMI_SHINSEIKATSU_URL = `${CITY}/soumu/kouhou/tegami/iken_10016.html`;
const SHIEI_URL = `${CITY}/tosiseibi/jyutak/2024kosodate.html`;
const TODOKE_URL = `${CITY}/siminseikatu/koseki/orijianrutodoke.html`;
const JURI_URL = `${CITY}/siminseikatu/koseki/jurishomeisho.html`;
const DOKUSHIN_URL = `${CITY}/siminseikatu/koseki/mibun.html`;
const HALF_PLAN_URL = "https://konkatu-nagasaki.net/news/Pr3vqdSb";
const AITAKA_FAQ_URL = "https://konkatu-nagasaki.net/faq";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 令和7年版佐世保市統計書 16 衛生 A 医療 4「人口動態（婚姻、離婚等）」（資料 長崎県「衛生統計年報（人口動態編）」）から転記
const marriages = [
  { year: "令和元年（2019年）", marriage: 1184, rate: "4.8", divorce: 471 },
  { year: "令和2年（2020年）", marriage: 1071, rate: "4.4", divorce: 429 },
  { year: "令和3年（2021年）", marriage: 974, rate: "4.1", divorce: 404 },
  { year: "令和4年（2022年）", marriage: 992, rate: "4.2", divorce: 350 },
  { year: "令和5年（2023年）", marriage: 894, rate: "未確定", divorce: 390 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。un=未婚、base=総数−配偶関係不詳
const census = [
  { age: "25〜29歳", sm: { un: 3238, base: 4990 }, sf: { un: 2512, base: 4640 }, jm: { un: 2009359, base: 2757206 }, jf: { un: 1720868, base: 2756563 } },
  { age: "30〜34歳", sm: { un: 2358, base: 5826 }, sf: { un: 1809, base: 5556 }, jm: { un: 1440358, base: 3041719 }, jf: { un: 1070318, base: 3036367 } },
  { age: "35〜39歳", sm: { un: 2049, base: 6734 }, sf: { un: 1522, base: 6628 }, jm: { un: 1197991, base: 3468049 }, jf: { un: 822942, base: 3481229 } },
  { age: "40〜44歳", sm: { un: 1871, base: 7107 }, sf: { un: 1583, base: 7412 }, jm: { un: 1154540, base: 3971525 }, jf: { un: 769440, base: 3967712 } },
  { age: "45〜49歳", sm: { un: 1974, base: 7728 }, sf: { un: 1536, base: 8136 }, jm: { un: 1254286, base: 4619747 }, jf: { un: 813608, base: 4630911 } },
];
const pct = (x: { un: number; base: number }) => ((x.un / x.base) * 100).toFixed(1);

export const metadata: Metadata = {
  title: "佐世保市で結婚相談所を探す方へ｜させぼ婚活サポートプラザの開所日・市の婚姻件数と民間との費用比較",
  description:
    "佐世保市では、戸尾町の「させぼ婚活サポートプラザ」で県のお見合いシステムの登録・閲覧ができます。開所日と時間、市内の婚活イベント、婚姻件数と未婚率、結婚新生活支援の状況、民間の結婚相談所との費用の違いを公式情報で整理しています。",
  alternates: { canonical: "/knowledge/sasebo/" },
};

const faqs = [
  {
    q: "佐世保市に市営の結婚相談所はありますか？",
    a: "佐世保市には、させぼ市民活動交流プラザ（戸尾町5-1）内に「させぼ婚活サポートプラザ」があり、長崎県が運営するお見合いシステムの登録・閲覧ができます。所管は市の子ども未来部子ども政策課です。お相手の検索と申込みは県のシステムで行う仕組みで、市が独自に会員を募ってお相手を紹介する結婚相談所の案内は、2026年11月29日時点で佐世保市の公式サイトで確認できませんでした。",
  },
  {
    q: "させぼ婚活サポートプラザの開所日と時間を教えてください。",
    a: "開所日は火曜日から土曜日までで、時間は10時から17時（水曜日と土曜日は18時まで）です。日曜日・月曜日・祝日・年末年始は休業です。令和8年度の開所日は、市の公式サイトに開所日カレンダー（PDF）が掲載されています。開所日は都合により変更になる場合があるため、来所の前に電話（0956-22-1165）でご確認ください。",
  },
  {
    q: "お見合いシステムの登録料を安くする方法はありますか？",
    a: "登録料は通常2年間で10,000円です。佐世保市の案内では、長崎県または県内市町が主催する婚活イベント（ながさきめぐりあいイベントを含む）・セミナー等に参加または応募したことを登録・更新時に申告すると5,000円になる「半額プラン2026」と、2026年12月1日から2027年3月15日までの20代・30代限定の半額キャンペーンが紹介されています。両方を併用できるかは公式サイトで確認できなかったため、登録の前にプラザまたは県のセンターへご確認ください。",
  },
  {
    q: "佐世保市で結婚新生活支援（新居の家賃や引越費用の補助）は受けられますか？",
    a: "佐世保市が公開している「市長への手紙」の回答では、国の結婚新生活支援事業は平成30年度に実施したものの申請がなく、令和元年度から見合わせ、令和3年度も実施を見送ったとされています。2026年11月29日時点で、令和8年度に佐世保市がこの事業を実施している案内は、市の公式サイトで確認できませんでした。市営住宅では、夫婦のいずれかが40歳未満の若者夫婦世帯（婚姻の予約者を含む）が申し込める優先枠が設けられています。",
  },
  {
    q: "お見合いシステムの登録に使う独身証明書は佐世保市でどこで取れますか？",
    a: "佐世保市に本籍がある方は、市役所1階の戸籍住民窓口課・各支所・宇久行政センターで独身証明書を請求できます。手数料は1通300円で、本人のみ請求できます。オンライン申請や郵送での請求も可能です。本籍が佐世保市以外の方は、本籍地の市区町村で請求してください。",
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
  headline: "佐世保市で結婚相談所を探す方へ：させぼ婚活サポートプラザ、市内の婚活イベント、市の婚姻件数・未婚率と民間の結婚相談所との比較",
  description:
    "させぼ婚活サポートプラザ（戸尾町）の開所日と時間、市内で予定されている婚活イベント、佐世保市の婚姻件数の推移と国勢調査の未婚率、結婚新生活支援の状況、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-11-29",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/sasebo/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "佐世保市の結婚相談所と婚活支援", item: "https://mu-su-bi-ba.com/knowledge/sasebo/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeSasebo() {
  const first = marriages[0];
  const last = marriages[marriages.length - 1];
  const diff = first.marriage - last.marriage;
  const diffPct = ((diff / first.marriage) * 100).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "佐世保市の結婚相談所と婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          佐世保市で結婚相談所を探す方へ：させぼ婚活サポートプラザ、市内の婚活イベント、市の婚姻件数・未婚率と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月29日（12月12日のイベントの終了を反映。佐世保市公式サイトの婚活サポートのページを同日に確認）。前回更新: 2026年11月29日（させぼ婚活サポートプラザの開所日・婚活イベント・統計書・結婚新生活支援・戸籍の手続きは同日に佐世保市の公式サイトで、未婚率は同日に総務省統計局の国勢調査の表で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />佐世保市の公的な婚活の窓口は、戸尾町の「させぼ婚活サポートプラザ」です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>させぼ市民活動交流プラザ（戸尾町5-1）内の<strong>させぼ婚活サポートプラザ</strong>で、長崎県のお見合いシステムの<strong>登録・閲覧</strong>ができます。開所は<strong>火曜日〜土曜日の10時〜17時</strong>（水曜日・土曜日は18時まで）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>お見合いシステムの登録料は2年間10,000円です。県・市町主催の婚活イベント等に参加・応募したことを申告すると<strong>5,000円</strong>になる「半額プラン2026」があり、2026年12月1日からは20代・30代限定の半額キャンペーンも始まります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>佐世保市の婚姻件数は令和元年の{first.marriage.toLocaleString()}件から令和5年の{last.marriage}件へ、{diff}件（{diffPct}%）減っています。<strong>結婚新生活支援</strong>は、令和3年度に実施を見送ったと市が回答しており、令和8年度の実施の案内は確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>担当者からお相手の紹介や交際の助言を受けたい場合は、民間の結婚相談所が選択肢になります。<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">させぼ婚活サポートプラザの場所・開所日・できること</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              させぼ婚活サポートプラザは、佐世保市子ども未来部子ども政策課が所管する婚活の窓口です。長崎県が運営する会員制のお見合いシステム（長崎県婚活サポートセンター「あいたか」）について、プラザで登録・お相手情報の閲覧ができます。市の公式サイトに掲載されている内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所在地</td><td className={td}>〒857-0864 佐世保市戸尾町5-1 させぼ市民活動交流プラザ内</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>電話</td><td className={td}>0956-22-1165</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>開所日</td><td className={td}>火曜日・水曜日・木曜日・金曜日・土曜日（令和8年度の開所日はカレンダーPDFで公開。都合により変更になる場合あり）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>開所時間</td><td className={td}>10時から17時（水曜日と土曜日は18時まで）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>休業日</td><td className={td}>日曜日・月曜日・祝日・年末年始。月曜日が祝日の場合は翌日も休業</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>できること</td><td className={td}>長崎県お見合いシステムの登録・閲覧（登録は窓口またはオンライン）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              月曜日が祝日の場合の休業日は、開所スケジュールのページでは「翌日」、市の別のページ（「さぁ、婚活をはじめよう」、2024年7月4日更新）では「直近の平日がお休み」と表記が分かれています。祝日の前後に来所する場合は、開所日カレンダーか電話でご確認ください。
            </p>
            <p>
              お見合いシステムは、登録後にプラザの窓口や自宅のパソコン・スマートフォンでお相手を探して申し込み、県が認定した「お見合いシステムサポーター」が引き合わせを手伝う仕組みです。必要書類、申込みの上限、お友だち交際のルール、県全体の成婚数などは、当サイトの<Link href="/knowledge/nagasaki/" className="text-[#A08447] underline">長崎県の結婚支援（あいたか）</Link>で整理しています。佐世保市在住の会員数や、プラザで登録した方の成婚数は、2026年11月29日時点で公式サイトで確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PLAZA_URL} {...ext}>佐世保市「させぼ婚活サポートプラザ開所スケジュール」（2026年3月25日更新）</a>・<a href={PLAZA_CAL_PDF} {...ext}>「させぼ婚活サポートプラザ開所日カレンダー」（PDF）</a>・<a href={PLAZA_START_URL} {...ext}>「さぁ、婚活をはじめよう」</a>・<a href={PREF_JIGYO_URL} {...ext}>「長崎県婚活事業」（2026年11月26日更新）</a>（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">登録料の割引と、佐世保市内で予定されている婚活イベント</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              佐世保市の「長崎県婚活事業」のページでは、お見合いシステムの登録料（通常2年間10,000円）について、次の2つの割引が紹介されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>割引</th><th className={th}>条件</th><th className={th}>登録料</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>半額プラン2026</td><td className={td}>長崎県または県内市町が主催する婚活イベント（ながさきめぐりあいイベントを含む）・セミナー等に参加または応募したことを、対象期間内の登録・更新時に申告する</td><td className={td}>5,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>20代・30代限定 半額キャンペーン</td><td className={td}>20歳代・30歳代の独身の方。2026年12月1日（火）〜2027年3月15日（月）。新規・更新とも利用可</td><td className={td}>5,000円</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              半額プラン2026の対象期間の終わりと、2つの割引を併用できるかどうかは、2026年11月29日時点で公式サイトで確認できませんでした。登録の前に、プラザまたは県のセンターへご確認ください。
            </p>
            <p>
              市の公式サイトでは、佐世保市内での次の婚活イベントが案内されていました。この回は終了しており、2026年12月29日時点で、市の「婚活サポート」のページに次のイベントの案内は掲載されていません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>名称・主催</td><td className={td}>婚活・恋活パーティー（陸上自衛隊水陸機動団主催・今回で7回目）。参加する男性は全員、水陸機動団の男性自衛官</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2026年12月12日（土）10時30分〜15時（10時受付開始）・終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>場所</td><td className={td}>陸上自衛隊相浦駐屯地（佐世保市大潟町678番地）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象・定員・参加費</td><td className={td}>20歳から40歳までの独身女性・定員20名・3,500円（税込・飲食代含む）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み</td><td className={td}>長崎県婚活サポートセンター「あいたか」のホームページから。2026年12月3日（木）に締切（終了）</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_JIGYO_URL} {...ext}>佐世保市「長崎県婚活事業」（2026年11月26日更新）</a>・<a href={HALF_PLAN_URL} {...ext}>長崎県婚活サポートセンター あいたか お知らせ「応募者限定のシステム登録料 半額プラン2026！」</a>・<a href={EVENT_URL} {...ext}>佐世保市「＜令和8年12月12日イベント＞婚活・恋活パーティー」（2026年11月12日更新）</a>・<a href={KONKATSU_INDEX_URL} {...ext}>佐世保市「婚活サポート」</a>（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">佐世保市の婚姻件数と年代別の未婚率</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和7年版佐世保市統計書（令和8年4月発行）に掲載されている婚姻・離婚件数は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>婚姻件数</th><th className={th}>婚姻率（人口千人あたり）</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.year} className="border-t border-[#E5DCCF]"><td className={td}>{m.year}</td><td className={td}>{m.marriage.toLocaleString()}件</td><td className={td}>{m.rate}</td><td className={td}>{m.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              婚姻件数は、令和元年の{first.marriage.toLocaleString()}件から令和5年の{last.marriage}件へ{diff}件減りました（当サイトの計算で{diffPct}%減）。令和4年は992件と前年をやや上回りましたが、5年間を通しては減少傾向です。市の子ども・子育て計画の資料でも、2020年の婚姻件数1,071件は2010年から10年間で337件減ったと整理されています。統計書では、令和5年の率は長崎県が未公表のため未確定とされています。
            </p>
            <p>
              令和2年国勢調査から、佐世保市と全国の年代別の未婚率を当サイトで算出すると次のとおりです（配偶関係「不詳」を除いて算出）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>佐世保市 男性</th><th className={th}>全国 男性</th><th className={th}>佐世保市 女性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{pct(c.sm)}%（{c.sm.un.toLocaleString()}人）</td><td className={td}>{pct(c.jm)}%</td><td className={td}>{pct(c.sf)}%（{c.sf.un.toLocaleString()}人）</td><td className={td}>{pct(c.jf)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              佐世保市の未婚率は、男性はどの年代でも全国より低く、女性は20代後半から30代では全国より低い一方、40代では全国をやや上回っています。2020年時点の値のため、現在の状況とは異なる可能性があります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TOUKEISHO_PDF} {...ext}>佐世保市「令和7年版佐世保市統計書（第36回）」16 衛生「人口動態（婚姻、離婚等）」（PDF）</a>（資料 長崎県「衛生統計年報（人口動態編）」）・<a href={TOUKEISHO_URL} {...ext}>「佐世保市統計書」</a>・<a href={KODOMO_PLAN_PDF} {...ext}>佐世保市 次期「させぼっ子未来プラン」策定に向けた現状と課題の整理表（PDF）</a>・<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（いずれも2026年11月29日確認）。表の値は各資料から当サイトで転記・算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚後の新生活の支援と、婚姻届・独身証明書の手続き</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国の結婚新生活支援事業（新婚世帯の家賃・敷金・引越費用などを市町村が補助し、国が一部を負担する制度）について、佐世保市は「市長への手紙」の回答で、平成30年度に実施したものの助成の条件が限定的だったことなどから申請がなく、令和元年度から実施を見合わせていたと説明しています。その後の対応状況には、令和3年度の実施は見送ったと記載されています。2026年11月29日時点で、令和8年度に佐世保市がこの事業を実施している案内は、市の公式サイトで確認できませんでした。
            </p>
            <p>
              住まいの面では、市営住宅の定期募集で、通園・通学に便利な住戸の一部を子育て世帯と若者夫婦世帯だけが申し込める「戸数枠設定方式」を令和6年度第3期定期募集から実施しています。若者夫婦世帯は「夫婦（婚姻の予約者を含む。）のみの世帯であり、夫婦のいずれかが40歳未満の世帯」と定義されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>手続き</th><th className={th}>佐世保市の内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>独身証明書</td><td className={td}>佐世保市に本籍がある方が対象。市役所1階戸籍住民窓口課・各支所・宇久行政センターで請求。1通300円・本人のみ請求可。オンライン申請・郵送請求も可</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>オリジナル婚姻届</td><td className={td}>複写式で届出内容の一部を手元に残せる。令和7年4月にデザインを変更。戸籍住民窓口課・各支所・宇久行政センター・佐世保観光情報センター（JR佐世保駅構内）で配布</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>オリジナル婚姻届受理証明書</td><td className={td}>佐世保市で婚姻届を提出した方が対象。港の景色などを描いた3種類のデザイン。1通1,400円・交付まで約10日（通常タイプは1通350円）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              長崎県婚活サポートセンターの「よくあるご質問」では、お見合いシステムの会員登録に、3か月以内に取得した本籍地の市町村長が発行する「独身証明書」（戸籍抄本も可）が必要とされています。佐世保市に本籍がある方は、上記の窓口またはオンラインで取得できます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TEGAMI_SHINSEIKATSU_URL} {...ext}>佐世保市「【市長への手紙】結婚新生活支援事業について」（2021年11月2日更新）</a>・<a href={SHIEI_URL} {...ext}>「子育て世帯等のみが申込みできる「戸数枠設定方式」を始めました」</a>・<a href={DOKUSHIN_URL} {...ext}>「身分証明書・独身証明書」</a>・<a href={TODOKE_URL} {...ext}>「本市オリジナルの「婚姻届・出生届」」</a>・<a href={JURI_URL} {...ext}>「佐世保市オリジナル婚姻届受理証明書」</a>・<a href={AITAKA_FAQ_URL} {...ext}>長崎県婚活サポートセンター あいたか「よくあるご質問」</a>（いずれも2026年11月29日確認）。結婚新生活支援の記載は令和3年度時点の対応状況で、その後に方針が変わっている可能性があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>長崎県お見合いシステム（させぼ婚活サポートプラザで登録）</td><td className={td}>2年間10,000円（半額プラン2026・20代30代キャンペーンの対象なら5,000円）＋独身証明書の手数料（佐世保市本籍なら300円）</td><td className={td}>会員がシステムで検索・申込みし、サポーターが引き合わせ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による（担当者による紹介・助言を行う会社が多い）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用だけを比べると、お見合いシステムは民間の結婚相談所よりも大幅に低く抑えられます。一方で、お相手探しと申込みは会員ご自身がシステムで行う仕組みです。担当者からお相手の提案を継続して受けたい方や、交際中の相談をしたい方は、民間の結婚相談所も比べて検討するのが目安です。佐世保市から利用する場合は、自宅から活動できるオンライン型の結婚相談所や、福岡市など近隣の都市の結婚相談所も選択肢になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、佐世保市と長崎県婚活サポートセンターの公式サイトで2026年11月29日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/nagasaki/" className={pill}>長崎県の結婚支援（あいたか）</Link>
            <Link href="/knowledge/saga/" className={pill}>さが出会いサポートセンター（佐賀県）</Link>
            <Link href="/area/fukuoka/" className={pill}>福岡の結婚相談所</Link>
            <Link href="/knowledge/kariya/" className={pill}>刈谷市の婚活支援</Link>
            <Link href="/knowledge/mito/" className={pill}>水戸市の婚活支援</Link>
            <Link href="/knowledge/shimonoseki/" className={pill}>下関市の婚活支援</Link>
            <Link href="/knowledge/ueno/" className={pill}>上野・台東区の結婚相談所</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-01 確認）。
// ・四日市マリッジサポート事業の開始（令和5年9月・市として初めてのセミナー・出会いイベント）：四日市市「令和05年08月08日 記者会見資料 出会い・結婚応援！四日市マリッジサポート事業が始まります」（2023年8月8日更新）
// ・令和7年度の出会いイベント6回の予定・第1回の対象26〜35歳・参加費1,500円・LINE相談の対象：四日市市「令和07年04月04日 記者発表資料 令和７年度四日市マリッジサポート事業『出会いイベント』を実施します」（2025年4月4日更新）
// ・事業は市が株式会社デルタスタジオへ委託・事務局の所在地と電話・安心安全の3つの取組（宣誓・身分証確認・事前ガイダンス）・新着情報：四日市マリッジサポート公式サイト トップページ
// ・令和8年度のイベント一覧（2026年5月31日・6月27日・10月4日・11月29日・2027年1月24日）と各回の締切・会場：同サイト「イベント情報」
// ・2027年1月24日「20対10 Special Meeting Match」（対象27〜34歳・定員男性20名女性10名・参加費1,000円・申込期間〜2027年1月18日9時・抽選・会場）：同サイト イベント詳細（2026年11月19日更新）・新着情報「令和８年度★第５弾★」（2026年11月16日）
// ・2026年11月29日「Day＆Night Café Party」（対象25〜34歳・各部男女10名・参加費1,000円・申込締切11月20日）：同サイト イベント詳細
// ・2026年12月19日「婚活男子のための印象アップセミナー」（20〜39歳の独身男性・各部10名・無料・申込期間〜12月14日9時・三浜文化会館）、2026年11月1日の女性限定セミナー：同サイト「セミナー情報」・セミナー詳細（2026年10月15日更新）
// ・LINE公式アカウント「よっかいちマリサポ」のマリサポコンシェルジュサービス（対象・相談時間・5往復まで・通話不可・返信最大2稼働日）：同サイト「LINE公式アカウントよっかいちマリサポ」（2026年8月14日更新）
// ・結婚祝金（10万円・夫婦ともに39歳以下・申請期限6か月・定住意思2年以上・提出書類）：四日市市「四日市市結婚祝金給付制度のご案内」（2026年4月2日更新）
// ・結婚祝金交付要綱（令和5年4月1日施行・令和5年4月1日以降の婚姻届が対象・予算の範囲内・有効期限を令和11年3月31日まで延長）：四日市市結婚祝金交付要綱（PDF・令和8年3月31日施行の一部改正を含む）
// ・結婚祝金の申請者が令和6年6月に1,000組・給付額1億円を突破、月90件程の申請：四日市市「令和06年09月19日 記者発表資料 結婚祝金給付１,０００組突破記念」（2024年9月19日更新）
// ・結婚祝金の件数（令和5年度783件・令和6年度1,029件）、令和7年の出生数1,956人、住み替え支援補助金の利用件数（令和4年度4件・令和6年度22件）：四日市市「令和08年03月10日 記者会見資料 四日市市の出生数 ４年ぶりに増加！」（2026年3月10日更新）
// ・子育て・若年夫婦世帯の住み替え支援（上限20万円）・近居支援（上限40万円）・三世代同居等支援（上限50万円・令和8年度は受付終了）：四日市市「四日市市の住み替え支援事業のご案内」（2026年11月19日更新）
// ・県内13市町の結婚新生活支援事業（四日市市は含まれない）、四日市市の令和8年度の交付金対象事業は「父親の子育てマイスター事業」：三重県「地域少子化対策重点推進交付金採択事業」（2026年6月19日）・四日市市「地域少子化対策重点推進交付金」（2026年6月8日更新）
// ・2024年（令和6年）の婚姻件数・婚姻率（三重県・29市町）：三重県「令和8年刊 三重県統計書 ２ 人口・世帯」表12（2026年3月24日掲載・資料出所 厚生労働省「人口動態調査」）。順位と構成比は当サイトが表から算出
// ・年齢別未婚者数・配偶関係不詳（四日市市・三重県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・みえ出逢いサポートセンターの所在地（四日市市安島1-3-31 トナリエ四日市4階）・電話：みえ出逢いサポートセンター「市町の取り組み 四日市市」のページ
// ・当サイトDBに三重県の相談所データ（data-agencies-mie.json）はなく、四日市市の /agency/ ページはない（2026-12-01 当サイトで確認）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.yokkaichi.lg.jp/www/contents";
const CITY_START_URL = `${CITY}/1690776789787/index.html`;
const CITY_R7_URL = `${CITY}/1742518939046/index.html`;
const CITY_IWAI_URL = `${CITY}/1679449220057/index.html`;
const CITY_IWAI_YOUKOU_PDF = `${CITY}/1679449220057/simple/youkou.pdf`;
const CITY_IWAI_1000_URL = `${CITY}/1725847600616/index.html`;
const CITY_JINKO_URL = `${CITY}/1773711583663/index.html`;
const CITY_SUMIKAE_URL = `${CITY}/1001000001794/index.html`;
const CITY_KOUFUKIN_URL = `${CITY}/1618210767484/index.html`;
const MS = "https://yokkaichi-marriagesupport.jp";
const MS_TOP_URL = `${MS}/`;
const MS_EVENT_URL = `${MS}/eventinfo/`;
const MS_EVENT_0124_URL = `${MS}/eventinfo/eventinfo-3147/`;
const MS_EVENT_1129_URL = `${MS}/eventinfo/eventinfo-2941/`;
const MS_SEMINAR_URL = `${MS}/seminarinfo/`;
const MS_SEMINAR_1219_URL = `${MS}/seminarinfo/seminarinfo-3078/`;
const MS_SEMINAR_0221_URL = `${MS}/seminarinfo/seminarinfo-3224/`;
const MS_LINE_URL = `${MS}/line/`;
const PREF_KOUFUKIN_URL = "https://www.pref.mie.lg.jp/SHOSHIKA/HP/m0329700394.htm";
const PREF_TOUKEI_URL = "https://www.pref.mie.lg.jp/DATABOX/000223620_00009.htm";
const PREF_TOUKEI_XLSX = "https://www.pref.mie.lg.jp/common/content/001232611.xlsx";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";
const DEAI_YOKKAICHI_URL = "https://deai-mie.jp/cityiniti/yokkaichi/";

// 三重県統計書 表12（令和6年）から転記。率は人口千人当たり（市町は総人口、県は日本人人口が分母）
const vital = [
  { area: "川越町", marriage: 106, rate: "6.80" },
  { area: "四日市市", marriage: 1368, rate: "4.55" },
  { area: "鈴鹿市", marriage: 755, rate: "3.95" },
  { area: "桑名市", marriage: 507, rate: "3.75" },
  { area: "津市", marriage: 977, rate: "3.66" },
  { area: "三重県", marriage: 6095, rate: "3.70" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", yM: "73.2%", yF: "57.6%", mM: "73.2%", mF: "59.5%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", yM: "46.2%", yF: "29.5%", mM: "47.1%", mF: "31.1%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", yM: "33.0%", yF: "19.6%", mM: "33.9%", mF: "20.8%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", yM: "27.0%", yF: "15.6%", mM: "27.9%", mF: "16.7%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", yM: "25.5%", yF: "13.9%", mM: "25.0%", mF: "14.3%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 四日市市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [5969, 3605, 2831];
const unmarriedFemale = [4074, 2183, 1552];

export const metadata: Metadata = {
  title: "四日市市で結婚相談所を探す方へ｜市の出会いイベント・LINE相談と結婚祝金10万円、民間との費用比較",
  description:
    "四日市市は「四日市マリッジサポート事業」で出会いイベント・セミナー・LINE相談を行い、夫婦ともに39歳以下の世帯に結婚祝金10万円を交付しています。2024年の婚姻件数、国勢調査の未婚率、民間の結婚相談所との費用の違いを公式情報で整理しています。",
  alternates: { canonical: "/knowledge/yokkaichi/" },
};

const faqs = [
  {
    q: "四日市市に市営の結婚相談所はありますか？",
    a: "2026年12月1日時点で、四日市市がお相手の紹介やお見合いの仲介を行う結婚相談所を運営している案内は確認できませんでした。市の結婚支援は「四日市マリッジサポート事業」（市が株式会社デルタスタジオに委託）で、出会いイベント、婚活セミナー、LINE公式アカウント「よっかいちマリサポ」での婚活相談を行っています。会員登録してお相手を探す公的な仕組みとしては、三重県のマッチングシステム「みえむすび」があります。",
  },
  {
    q: "四日市市の出会いイベントには誰が参加できますか？",
    a: "四日市市内に在住または在勤の独身の方が対象で、年齢は回ごとに決められています。2027年1月24日（日）の「20対10 Special Meeting Match」は27〜34歳が対象で、定員は男性20名・女性10名、参加費は1,000円です。申込期間は2027年1月18日（月）9時までで、応募多数の場合は抽選です。2月21日（日）の無料ワークショップは、20〜39歳の独身男女が対象です。参加にあたっては宣誓事項への同意、当日の身分証明書の確認、事前ガイダンスの受講が求められます。",
  },
  {
    q: "四日市市の結婚祝金はいくらで、いつまでに申請しますか？",
    a: "1夫婦あたり10万円です。婚姻届の提出日時点で夫婦ともに39歳以下であること、申請時に夫婦が市内に居住し住民登録があること、交付決定日から2年以上市内に定住する意思があること、夫婦ともに税金を完納していることなどが条件です。申請期限は婚姻届出日から6か月以内で、申請先はこども未来課です。交付要綱の有効期限は令和11年3月31日までとされており、交付は予算の範囲内とされています。",
  },
  {
    q: "四日市市に結婚新生活支援事業（新婚世帯の家賃・引越費用の補助）はありますか？",
    a: "三重県が公表している令和8年度の地域少子化対策重点推進交付金の採択事業では、結婚新生活支援事業を実施している県内13市町に四日市市は含まれていません。四日市市公式サイトでも、2026年12月1日時点で同事業の掲載は確認できませんでした。市独自の制度として結婚祝金（10万円）があるほか、夫婦のいずれかが40歳未満の若年夫婦世帯が市内の中古住宅（空き家）を取得する場合の住み替え支援補助金（上限20万円）などがあります。",
  },
  {
    q: "四日市市の婚姻件数はどのくらいですか？",
    a: "三重県統計書（厚生労働省「人口動態調査」）によると、2024年の四日市市の婚姻件数は1,368件、婚姻率は人口千人当たり4.55です。当サイトが県内29市町の婚姻率を並べたところ、川越町（6.80）に次いで2番目に高い値でした。件数は三重県全体（6,095件）の約22%にあたります（当サイト算出）。",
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
  headline: "四日市市で結婚相談所を探す方へ：四日市マリッジサポート事業の出会いイベント・LINE相談、結婚祝金10万円、婚姻件数と未婚率、民間の結婚相談所との比較",
  description:
    "四日市市の結婚支援（四日市マリッジサポート事業の出会いイベント・セミナー・LINE相談、結婚祝金、住み替え支援）、三重県統計書による婚姻件数・婚姻率、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-01",
  dateModified: "2026-12-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/yokkaichi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "四日市市の結婚相談所と婚活支援", item: "https://mu-su-bi-ba.com/knowledge/yokkaichi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeYokkaichi() {
  const yokkaichi = vital[1];
  const mie = vital[vital.length - 1];
  const perMonth = (yokkaichi.marriage / 12).toFixed(0);
  const share = ((yokkaichi.marriage / mie.marriage) * 100).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "四日市市の結婚相談所と婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          四日市市で結婚相談所を探す方へ｜市の出会いイベント・LINE相談と結婚祝金10万円、婚姻件数・未婚率と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月30日（2027年2月21日のセミナーの募集内容を四日市マリッジサポート公式サイトで確認して追加）。前回更新: 2026年12月29日（終了したセミナーの表記を更新）。前回更新: 2026年12月1日（四日市マリッジサポート事業のイベント・セミナー・LINE相談、四日市市の結婚祝金・住み替え支援、三重県の統計書と交付金採択事業は、同日に各公式サイトで確認。未婚率は令和2年国勢調査から算出）</p>

        <CenterStopNotice center="mie" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />四日市市は出会いイベントとLINE相談、結婚後の祝金10万円で結婚を支援しています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>四日市市は2023年9月から<strong>「四日市マリッジサポート事業」</strong>を行っています。市内在住・在勤の独身の方を対象に、出会いイベント（2026年度は参加費1,000円の回あり）、婚活セミナー、LINEでの婚活相談を提供しています。お相手を紹介する市営の結婚相談所は確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>婚姻届を出した夫婦（夫婦ともに39歳以下など）には、市独自の<strong>結婚祝金10万円</strong>が交付されます。件数は令和5年度783件、令和6年度1,029件と公表されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2024年の四日市市の婚姻件数は<strong>{yokkaichi.marriage.toLocaleString("ja-JP")}件</strong>、婚姻率は人口千人当たり<strong>{yokkaichi.rate}</strong>で、当サイトが県の統計表で並べたところ<strong>三重県29市町で2番目</strong>に高い値でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>担当者からの紹介や交際中の助言を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">四日市市から利用できる公的な結婚支援の一覧（2026年12月1日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>支援</th><th className={th}>運営</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>四日市マリッジサポート事業</td><td className={td}>四日市市（株式会社デルタスタジオに委託）</td><td className={td}>出会いイベント、婚活セミナー、LINE公式アカウント「よっかいちマリサポ」での相談。対象は市内在住・在勤の独身の方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚祝金</td><td className={td}>四日市市（こども未来課）</td><td className={td}>婚姻届を出した夫婦に1夫婦10万円（夫婦ともに39歳以下などの条件あり）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>みえむすび・みえ出逢いサポートセンター</td><td className={td}>三重県</td><td className={td}>登録料・成婚料無料のマッチングシステムと相談窓口。センターは四日市市安島1-3-31 トナリエ四日市4階（電話 059-355-1322）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              みえ出逢いサポートセンターは近鉄四日市駅近くのトナリエ四日市4階にあり、四日市マリッジサポート事務局も同じフロア（株式会社デルタスタジオ内）にあります。県の「みえむすび」の料金・登録要件・利用ルールは、当サイトの<Link href="/knowledge/mie/" className="text-[#A08447] underline">三重県の結婚支援（みえむすび）</Link>で整理していますので、このページでは四日市市の事業を中心にまとめます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MS_TOP_URL} {...ext}>四日市マリッジサポート公式サイト</a>・<a href={CITY_IWAI_URL} {...ext}>四日市市「四日市市結婚祝金給付制度のご案内」（2026年4月2日更新）</a>・<a href={DEAI_YOKKAICHI_URL} {...ext}>みえ出逢いサポートセンター「市町の取り組み 四日市市」</a>（いずれも2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">四日市マリッジサポート事業の出会いイベントとセミナー</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              四日市市は、2023年度に「出会い・結婚応援！四日市で幸せになろう予算」を掲げ、同年9月から結婚を希望する独身の方を対象としたセミナーと出会いイベントを、市として初めて実施しました。令和7年度は6回の出会いイベントを予定し、第1回（2025年5月25日）は26〜35歳を対象に参加費1,500円で開かれています。
            </p>
            <p>
              専用サイトのイベント情報に掲載されている令和8年度（2026年度）の出会いイベントは次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>イベント名</th><th className={th}>会場</th><th className={th}>状況</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年5月31日（日）</td><td className={td}>match event＊春のゆったり縁むすび日和</td><td className={td}>料亭旅館 大正館</td><td className={td}>開催済み</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年6月27日（土）</td><td className={td}>match event＊ブルーベリーでVery Match</td><td className={td}>さくらベリーズガーデン</td><td className={td}>開催済み</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年10月4日（日）</td><td className={td}>あつあつ恋活 BBQ Party</td><td className={td}>四日市スポーツランド</td><td className={td}>開催済み</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年11月29日（日）</td><td className={td}>Day＆Night Café Party（Day 30〜34歳・Night 25〜29歳、各部男女10名、参加費1,000円）</td><td className={td}>_.blank（四日市市羽津）</td><td className={td}>開催済み（申込は11月20日で終了）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2027年1月24日（日）14時15分〜16時30分</td><td className={td}>20対10 Special Meeting Match（令和8年度第5弾）</td><td className={td}>Le Lien.RODAN（四日市市新正）</td><td className={td}>受付中（2027年1月18日（月）9時まで）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2027年1月24日の回は、対象が27〜34歳の四日市市内在住・在勤の独身の方で、定員は男性20名・女性10名、参加費は1,000円です。専用サイトでは、男性の応募が多いため男性の参加枠を増やしたと案内されています。応募多数の場合は抽選です。
            </p>
            <p>
              セミナーは、2026年11月1日に女性限定の「パーソナルカラー×印象アップセミナー」が開かれました。2026年12月19日（土）には「婚活男子のための印象アップセミナー」（三浜文化会館）が予定されていました（開催日を過ぎています）。対象は市内在住・在勤で当日20〜39歳の独身男性で、第1部が20〜29歳、第2部が30〜39歳、定員は各部10名、参加費は無料でした。
            </p>
            <p>
              次回のセミナーは、2027年2月21日（日）14時〜16時の<strong>「16Type×出会いワークショップ 自分を知れば出会いが変わる！」</strong>（四日市市文化会館 第3会議室）です。「16タイプ診断」を題材に、男女一緒のグループで行うワークショップで、対象は市内在住・在勤で当日20〜39歳の独身男女、定員は男性10名・女性10名、参加費は無料です。申込みは2027年2月15日（月）9時までで、応募多数の場合は抽選です（2026年12月30日確認）。
            </p>
            <p>
              事業の安心・安全への取組として、イベントの応募時の宣誓事項への同意、受付での身分証明書の確認、参加者への事前ガイダンスの3点が示されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_START_URL} {...ext}>四日市市「出会い・結婚応援！四日市マリッジサポート事業が始まります」（2023年8月8日更新）</a>・<a href={CITY_R7_URL} {...ext}>「令和７年度四日市マリッジサポート事業『出会いイベント』を実施します」（2025年4月4日更新）</a>・<a href={MS_EVENT_URL} {...ext}>四日市マリッジサポート「イベント情報」</a>・<a href={MS_EVENT_0124_URL} {...ext}>「20対10 Special Meeting Match」</a>・<a href={MS_EVENT_1129_URL} {...ext}>「Day＆Night Café Party」</a>・<a href={MS_SEMINAR_URL} {...ext}>「セミナー情報」</a>・<a href={MS_SEMINAR_1219_URL} {...ext}>「婚活男子のための印象アップセミナー」</a>（いずれも2026年12月1日確認）・<a href={MS_SEMINAR_0221_URL} {...ext}>「16Type×出会いワークショップ」</a>（2026年12月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">LINE公式アカウント「よっかいちマリサポ」の婚活相談</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>四日市市内に在住または通勤する20〜39歳の独身の方（市外在住・在勤の方、20歳未満・40歳以上の方は利用不可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相談時間</td><td className={td}>平日10時〜17時（祝日・年末年始は休み）。送信は24時間可能で、返信は相談時間内。返信に最大2稼働日かかる場合あり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>送る情報</td><td className={td}>年齢、性別、電話番号かメールアドレス、婚活歴、相談内容</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>利用上の決まり</td><td className={td}>LINEでの相談は5往復まで（以降は事務局への来所または電話）。相談員の指名・通話は不可</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              LINEの相談は、専門の相談員が出会い・婚活に関する相談に文章で回答する仕組みで、お相手の紹介は行いません。お相手探しまで公的な仕組みで進めたい場合は、県の<Link href="/knowledge/mie/" className="text-[#A08447] underline">みえむすび</Link>を併用する形になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MS_LINE_URL} {...ext}>四日市マリッジサポート「LINE公式アカウントよっかいちマリサポ」（2026年8月14日更新）</a>（2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">四日市市の結婚祝金（10万円）と住まいの支援</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>交付額</td><td className={td}>1夫婦あたり10万円（予算の範囲内で交付）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な条件</td><td className={td}>婚姻届の提出日時点で夫婦ともに39歳以下で、いずれも過去に結婚祝金を受けていないこと／申請時に夫婦が市内に居住し住民登録があること／交付決定日から2年以上市内に定住する意思があること／夫婦ともに税金を完納していること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期限</td><td className={td}>婚姻届出日から6か月以内</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>提出書類</td><td className={td}>交付申請書、夫婦の戸籍謄本、住民票、それぞれの完納証明書（市役所2階の市民税課で取得）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>件数</td><td className={td}>令和5年度（開始）783件、令和6年度1,029件。令和7年度は令和6年度を上回る見込み</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              交付要綱は令和5年4月1日に施行され、令和5年4月1日以降の婚姻届が対象です。2026年3月の改正で、要綱の有効期限は令和11年3月31日まで延長されました。市の発表資料によると、申請者は2024年6月に1,000組に達し、給付額は1億円を超えています。
            </p>
            <p>
              一方、国の交付金を使って新婚世帯の家賃や引越費用を補助する「結婚新生活支援事業」は、三重県が公表している令和8年度の実施市町（13市町）に四日市市は含まれていません。四日市市公式サイトでも、2026年12月1日時点で同事業の掲載は確認できませんでした。
            </p>
            <p>
              住まいの補助としては、市外からの転入者や市内の賃貸住宅からの転居者で、夫婦のいずれかが40歳未満の若年夫婦世帯（または18歳未満の子がいる世帯）が市内の一戸建て中古住宅（空き家）を取得する場合に、固定資産税等相当額2年分（上限20万円）を補助する「子育て・若年夫婦世帯の住み替え支援事業」があります。親世帯と2キロ以内に近居する場合は4年分（上限40万円）です。三世代同居等支援事業（リフォーム補助・上限50万円）は、令和8年度の予算上限に達して新規受付を終了しています。各事業とも先着順で、取得後最初の固定資産税等が課税される前の認定申請が必要です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_IWAI_URL} {...ext}>四日市市「四日市市結婚祝金給付制度のご案内」（2026年4月2日更新）</a>・<a href={CITY_IWAI_YOUKOU_PDF} {...ext}>「四日市市結婚祝金交付要綱」（PDF）</a>・<a href={CITY_IWAI_1000_URL} {...ext}>「結婚祝金給付１,０００組突破記念」（2024年9月19日更新）</a>・<a href={CITY_JINKO_URL} {...ext}>「四日市市の出生数 ４年ぶりに増加！」（2026年3月10日更新）</a>・<a href={CITY_SUMIKAE_URL} {...ext}>「四日市市の住み替え支援事業のご案内」（2026年11月19日更新）</a>・<a href={CITY_KOUFUKIN_URL} {...ext}>四日市市「地域少子化対策重点推進交付金」（2026年6月8日更新）</a>・<a href={PREF_KOUFUKIN_URL} {...ext}>三重県「地域少子化対策重点推進交付金採択事業」（2026年6月19日）</a>（いずれも2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">四日市市と県内の市町の婚姻件数・婚姻率（2024年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              三重県統計書の市町別の表から、婚姻率の上位の市町、件数の多い市、三重県全体の値を転記しました。率は人口千人当たりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>婚姻件数</th><th className={th}>婚姻率</th></tr></thead>
                <tbody>
                  {vital.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{v.rate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              四日市市の婚姻件数{yokkaichi.marriage.toLocaleString("ja-JP")}件は、1か月あたり約{perMonth}件、三重県全体の約{share}%に相当します（当サイト算出）。県内29市町の婚姻率を当サイトが高い順に並べると、1位が川越町（6.80）、2位が四日市市（4.55）、3位が鈴鹿市（3.95）でした。年齢構成なども婚姻率に影響している可能性があり、この統計からは理由を断定できません。なお、この表の率は、市町は総人口、県全体は日本人人口を分母としているため、県の値との比較は目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_TOUKEI_XLSX} {...ext}>三重県「令和8年刊 三重県統計書」表12 出生、死亡、死産、婚姻及び離婚－市町－（令和6年・Excel）</a>・<a href={PREF_TOUKEI_URL} {...ext}>「統計書 ２ 人口・世帯」（2026年3月24日掲載）</a>（資料出所 厚生労働省「人口動態調査」、2026年12月1日確認）。順位と割合は当サイトが表から算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">四日市市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>四日市市 男性</th><th className={th}>四日市市 女性</th><th className={th}>三重県 男性</th><th className={th}>三重県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.yM}</td><td className={td}>{c.yF}</td><td className={td}>{c.mM}</td><td className={td}>{c.mF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。四日市市の女性の未婚率はどの年代も三重県・全国より低く、30〜34歳では29.5%（三重県31.1%・全国35.2%）です。男性は三重県・全国とほぼ同じ水準です。四日市市は配偶関係「不詳」の割合が比較的高く（25〜29歳男性では9,574人中1,417人）、未婚率は不詳を除いた目安の値です。
            </p>
            <p>
              未婚者の人数で見ると、四日市市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です。市の出会いイベントでも、2027年1月の回は男性の応募が多いことを理由に男性20名・女性10名の定員としています。男性の方は、市のイベントに加えて、市外の方とも出会える県のみえむすびや、オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月1日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>四日市マリッジサポート事業（2026年度）</td><td className={td}>出会いイベント1回1,000円、セミナー・LINE相談は無料</td><td className={td}>イベントでの交流（お相手の紹介はなし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/mie/" className="text-[#A08447] underline">三重県「みえむすび」</Link></td><td className={td}>登録料・成婚料なし</td><td className={td}>会員自身による検索とAIのおすすめ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、市のイベントと県のみえむすびの組み合わせが選択肢になります。ただし、市のイベントは年齢・定員が回ごとに決められて抽選となる場合があり、みえむすびは申込みなどに上限がある仕組みです。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。当サイトの相談所データベースには、2026年12月1日時点で三重県内の相談所の掲載がありません。名古屋の相談所や、自宅から活動できるオンライン型も含めて比べる場合は、<Link href="/area/nagoya/" className="underline">名古屋・愛知の結婚相談所</Link>・<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、各公式サイトで2026年12月1日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/mie/" className={pill}>三重県の結婚支援（みえむすび）</Link>
            <Link href="/knowledge/suzuka/" className={pill}>鈴鹿市の婚活イベントと相談所の料金</Link>
            <Link href="/area/nagoya/" className={pill}>名古屋・愛知の結婚相談所</Link>
            <Link href="/knowledge/kariya/" className={pill}>刈谷市の婚活支援</Link>
            <Link href="/knowledge/ichinomiya/" className={pill}>一宮市の婚活支援（いち婚・あいマリ）</Link>
            <Link href="/knowledge/ogaki/" className={pill}>大垣市の婚活支援</Link>
            <Link href="/knowledge/gifu/" className={pill}>おみサポ・ぎふ（岐阜県）</Link>
            <Link href="/knowledge/shiga/" className={pill}>滋賀県の結婚支援（しが結）</Link>
            <Link href="/knowledge/tahara/" className={pill}>田原市の婚活支援</Link>
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/kofu/" className={pill}>甲府市の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/marugame/" className={pill}>丸亀市の婚活支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

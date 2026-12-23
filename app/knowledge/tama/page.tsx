import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-23 確認）。検証表は verify.md、計算は scripts/shopsummary.py・scripts/stats.py。
// ・市内の相談所5件・全13プラン：IBJ「東京都多摩市のおすすめ結婚相談所一覧」（相談所数 5件）と各相談所ページ → ibj_plans.csv・ibj_shop_summary.csv
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（税込・当サイト算出。お見合い料・オプションは含まない）
//   代表プラン：年齢・属性などの条件がなく、1年の活動費（初期費用＋月会費12か月分）が最も低いプラン。公式サイトに記載がないプランは代表にしない
//   公式との照合：Blue Flower maoaoihanahime.wixsite.com/my-site/料金と（headless で描画）・K&K happy-wedding.co.jp/course（成婚料の記載なし）・
//   あいむすびの丘 tama-konkatsu.jp/#price（料金は画像）・Pleasant 公式は2026-12-23に404、Wayback 2026-08-15 の /plan と照合。らしくラボは IBJ に公式サイトの記載なし
// ・東京都×多摩市共催 ライフデザインセミナー（2025年12月5日・オンライン・18〜39歳・無料・問い合わせ 多摩市企画政策部企画課）：TOKYOふたりSTORY「イベントカレンダー」/calendar/20251205/ とチラシ annai01-234.pdf
// ・「結婚」チェックリスト（2026年10月発行・ハローキティのウェルカムボードのフォトスポット）：多摩市「窓口手続きチェックリスト」（2026年10月1日更新）
// ・独身証明書 1通300円・受付窓口：多摩市「戸籍に関する証明書の取得について」（2026年5月28日更新）
// ・令和8年度 地域少子化対策重点推進交付金の多摩市実施事業は「きずなメール事業」（結婚新生活支援事業の掲載は立川市のみ）：東京都福祉局「令和8年度 区市町村実施事業」（2026年12月15日更新）
// ・TOKYO縁結び（約43,000人・令和8年12月15日時点、入会条件、登録料11,000円・2年間）：TOKYOふたりSTORY「AIマッチングシステム」。月会費等なし・実店舗なし・専任担当なし・紹介月4名/申込月6名：同「よくあるご質問」。
//   お試し結婚相談（令和8年6月8日〜令和9年3月31日・無料・全888人・毎月111名先着）：同 otameshi/introduction.html。停止の告知なし：同トップのお知らせ
// ・婚姻件数・出生数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（13東京都）
//   e-Stat statInfId 2019=000031981469 / 2020=000032118492 / 2021=000032235733 / 2022=000040101486 / 2023=000040207079 / 2024=000040320341 / 2025=000040503605（fileKind=1）
//   減少率・26市中の順位は当サイト算出（vital_rows.csv）
// ・未婚率：総務省統計局「令和7年国勢調査に関する不詳補完値」第4-3表（statInfId=000040506666・2026-09-29公開・国籍総数）。未婚÷総数で当サイト算出（census.csv・census_ratio.csv）

const CITY = "https://www.city.tama.lg.jp";
const TAMA_KONIN_URL = `${CITY}/kurashi/jumin/koseki/1001764.html`;
const TAMA_CHECK_URL = `${CITY}/kurashi/jumin/todokede/1001737.html`;
const TAMA_CHECK_PDF_URL = `${CITY}/_res/projects/default_project/_page_/001/001/737/2026104kekkon.pdf`;
const TAMA_KOSEKI_URL = `${CITY}/kurashi/jumin/koseki/1001762.html`;
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const FS_TOP_URL = `${FS}/`;
const FS_CAL_URL = `${FS}/calendar/`;
const SEMINAR_URL = `${FS}/calendar/20251205/`;
const SEMINAR_PDF_URL = `${FS}/wp-content/uploads/2026/03/annai01-234.pdf`;
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const IBJ_TAMA_URL = "https://www.ibjapan.com/area/tokyo/tama/";
const ibj = (id: string) => `https://www.ibjapan.com/area/tokyo/${id}/`;
const PLEASANT_WB_URL = "https://web.archive.org/web/20260815162929/https://www.pleasant-konkatsu.jp/plan";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503605";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981469";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506666";

// IBJの多摩市のページに掲載された5件（2026-12-23）。税込。ibj_shop_summary.csv
const agencies = [
  { name: "結婚相談所 Blue Flower", id: "57814", access: "馬引沢近辺（駅からの距離の記載なし）", plan: "ライトコース（申込み月10件）", init: 55000, month: 11000, fee: 198000, check: "公式と一致（お見合い料は公式3,300円・IBJ5,500円）", official: "https://maoaoihanahime.wixsite.com/my-site/%E6%96%99%E9%87%91%E3%81%A8" },
  { name: "らしくラボ", id: "21089", access: "関戸近辺（オンライン完結の相談所）", plan: "じぶんで進むプラン（申込み月20件）", init: 62000, month: 14300, fee: 220000, check: "IBJに公式サイトの記載なし", official: "" },
  { name: "ハッピーウェディングＫ＆Ｋ", id: "43850", access: "多摩センター駅 徒歩7分（京王・小田急）", plan: "プレミアム（お見合い料5,500円）", init: 110000, month: 11000, fee: 330000, check: "初期費用・月会費は公式と一致。成婚料は公式に記載なし", official: "https://www.happy-wedding.co.jp/course" },
  { name: "あいむすびの丘", id: "37240", access: "聖蹟桜ケ丘駅・小田急永山駅 徒歩15分以上", plan: "しっかりサポートプラン（申込み月200件）", init: 33000, month: 20000, fee: 300000, check: "公式と一致（公式の料金はこの1種類）", official: "https://tama-konkatsu.jp/" },
  { name: "Pleasant結婚相談所", id: "42505", access: "和田近辺（駅からの距離の記載なし）", plan: "成幸（通常）プラン", init: 165000, month: 16500, fee: 275000, check: "公式サイトは閲覧不可。2026年8月の保存版と一致", official: "" },
];

// 同ページの条件つきプランと、公式サイトに記載のないプラン
const otherPlans = [
  { name: "あいむすびの丘", plan: "お手軽プラン（公式サイトに記載なし）", init: 33000, month: 10000, fee: 250000 },
  { name: "Pleasant結婚相談所", plan: "成幸リトライプラン（子どもがいる方向け）", init: 100000, month: 7700, fee: 220000 },
  { name: "Pleasant結婚相談所", plan: "成幸紹介プラン（紹介を受けて入会する方向け）", init: 100000, month: 10000, fee: 220000 },
  { name: "あいむすびの丘", plan: "20代応援プラン（公式サイトに記載なし）", init: 33000, month: 15000, fee: 250000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（13東京都）。vital_rows.csv
const trend = [
  { year: 2019, city: 517, birth: 869, shibu: 18463, tokyo: 86059 },
  { year: 2020, city: 420, birth: 774, shibu: 15903, tokyo: 73931 },
  { year: 2021, city: 387, birth: 713, shibu: 15218, tokyo: 69813 },
  { year: 2022, city: 415, birth: 674, shibu: 15735, tokyo: 75179 },
  { year: 2023, city: 431, birth: 633, shibu: 14640, tokyo: 71774 },
  { year: 2024, city: 412, birth: 627, shibu: 15012, tokyo: 76441 },
  { year: 2025, city: 435, birth: 683, shibu: 15383, tokyo: 79510 },
];

// 同表 多摩市と隣接・近隣の4市（2019年と2025年）
const nearby = [
  { area: "多摩市", y2019: 517, y2024: 412, y2025: 435 },
  { area: "稲城市", y2019: 388, y2024: 323, y2025: 367 },
  { area: "日野市", y2019: 899, y2024: 758, y2025: 792 },
  { area: "府中市", y2019: 1275, y2024: 1023, y2025: 1068 },
  { area: "八王子市", y2019: 2078, y2024: 1662, y2025: 1662 },
];

// 令和7年国勢調査 不詳補完値 第4-3表から算出（uM・uF は多摩市の未婚者数）。census.csv
const census = [
  { age: "25〜29歳", uM: 2711, uF: 2473, cM: "84.1%", cF: "77.7%", tM: "83.3%", tF: "77.5%", jM: "77.1%", jF: "68.9%" },
  { age: "30〜34歳", uM: 1979, uF: 1386, cM: "59.3%", cF: "43.5%", tM: "60.3%", tF: "51.3%", jM: "53.8%", jF: "41.9%" },
  { age: "35〜39歳", uM: 1646, uF: 1137, cM: "45.1%", cF: "32.3%", tM: "46.6%", tF: "37.6%", jM: "41.7%", jF: "29.7%" },
  { age: "40〜44歳", uM: 1636, uF: 1045, cM: "37.3%", cF: "24.5%", tM: "37.9%", tF: "29.0%", jM: "34.4%", jF: "23.1%" },
  { age: "45〜49歳", uM: 1720, uF: 1061, cM: "33.1%", cF: "20.9%", tM: "33.6%", tF: "25.6%", jM: "30.6%", jF: "20.4%" },
];

export const metadata: Metadata = {
  title: "多摩市の結婚相談所｜IBJ加盟5件の1年総額385,000〜638,000円と市・東京都の結婚支援",
  description:
    "多摩市内でIBJに加盟する結婚相談所5件の料金を公式サイトと照合し、成婚料込みの1年総額（中央値572,000円）を算出しました。東京都と市の共催セミナー、TOKYO縁結び、独身証明書、婚姻件数と未婚率も整理しています。",
  alternates: { canonical: "/knowledge/tama/" },
};

const faqs = [
  {
    q: "多摩市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの多摩市のページに掲載されている5件について、入会時の初期費用・月会費12か月分・成婚料を合計すると385,000円〜638,000円、中央値は572,000円です（当サイト算出・税込）。最も低いのは結婚相談所 Blue Flowerのライトコースです。あいむすびの丘のIBJのページには総額403,000円のお手軽プランも掲載されていますが、2026年12月23日時点で同社の公式サイトに記載がないため、集計には含めていません。お見合い料やオプションは含まない目安のため、入会前に各相談所で最新の料金をご確認ください。",
  },
  {
    q: "多摩市が行っている婚活支援はありますか？",
    a: "2025年12月5日に、東京都と多摩市の共催で、18〜39歳の方を対象とする無料のオンラインセミナー「ライフデザインセミナー」が開かれました（問い合わせ先は市の企画政策部企画課）。この催しは結婚相手との出会いの場ではなく、仕事・結婚・子育てなどのライフイベントを考える内容です。2026年12月23日時点で、市が主催する婚活イベントや市の結婚相談窓口は確認できませんでした。",
  },
  {
    q: "多摩市に結婚新生活支援補助金はありますか？",
    a: "2026年12月23日時点で、多摩市の結婚新生活支援補助金は確認できませんでした。東京都福祉局が2026年12月15日に更新した令和8年度の区市町村実施事業でも、多摩市の掲載は子育て期向けの「きずなメール事業」で、結婚新生活支援事業は立川市だけが掲載されています。",
  },
  {
    q: "多摩市で独身証明書を取るにはどうすればよいですか？",
    a: "独身証明書は本籍地の区市町村で発行されます。本籍が多摩市の方は、市役所1階の市民課などで1通300円で請求できます。多摩市の案内では、土曜日・日曜日に扱う証明書は戸籍謄本・抄本、戸籍の附票、身分証明書に限られており、独身証明書は含まれていません。TOKYO縁結びに提出する独身証明書は、発行日から3か月以内のものに限られます。",
  },
  {
    q: "多摩市は未婚の男性と女性のどちらが多いですか？",
    a: "令和7年国勢調査の不詳補完値では、多摩市の25〜39歳の未婚者は男性6,336人、女性4,996人で、男性が女性の約1.27倍です（当サイト算出）。東京都全体の1.15倍より男性の割合が高くなっています。女性の未婚率は30〜34歳で43.5%と、東京都の51.3%を7.8ポイント下回っています。",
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
  headline: "多摩市の結婚相談所：IBJ加盟5件の料金と公式サイトとの照合、市と東京都の結婚支援、婚姻件数と未婚率",
  description:
    "IBJに掲載された多摩市内の結婚相談所5件の料金と所在地、公式サイトとの照合結果、東京都×多摩市共催のライフデザインセミナー、TOKYO縁結びとお試し結婚相談、独身証明書の取得方法、人口動態統計の婚姻件数、令和7年国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/tama/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "多摩市の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/tama/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tr = "border-t border-[#E5DCCF] align-top";
const note = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const num = (n: number) => n.toLocaleString("ja-JP");
const total = (p: { init: number; month: number; fee: number }) => p.init + p.month * 12 + p.fee;
const drop = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeTama() {
  const totals = agencies.map(total).sort((a, b) => a - b);
  const min = totals[0];
  const max = totals[totals.length - 1];
  const median = totals[(totals.length - 1) / 2];
  const first = trend[0];
  const last = trend[trend.length - 1];
  const prev = trend[trend.length - 2];
  const men = census.slice(0, 3).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(0, 3).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "多摩市の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          多摩市の結婚相談所：IBJ加盟5件の料金と公式サイトとの照合、市と東京都の結婚支援
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月23日（相談所の料金、多摩市と東京都の事業は同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和7年国勢調査の不詳補完値から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />多摩市内のIBJ加盟の相談所は5件で、1年総額の中央値は{yen(median)}です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJに掲載された<strong>多摩市内の結婚相談所は5件</strong>です。各社の代表プランで1年で成婚した場合の総額は<strong>{yen(min)}〜{yen(max)}（中央値{yen(median)}）</strong>で、当サイトが調べた全国22社の中央値399,200円を下回るのは1件です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>5件とも<strong>オンライン面談に対応</strong>しています。駅から徒歩10分以内と記載があるのは多摩センター駅の1件で、3件は町名までの記載です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>多摩市が関わる催しは、<strong>2025年12月5日の東京都×多摩市共催「ライフデザインセミナー」</strong>（オンライン・無料）で、婚活イベントではありません。市独自の結婚新生活支援補助金は確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>費用を抑える場合は、東京都の<strong>TOKYO縁結び（登録料11,000円で2年間）</strong>が使えます。2026年12月23日時点で停止の告知はありません。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>多摩市在住の方が使える婚活の場と費用</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[150px]`}>場</th><th className={th}>費用</th><th className={th}>出会い方</th><th className={th}>2026年12月23日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>市内の結婚相談所<br />（IBJ掲載の5件）</td><td className={td}>1年総額 {yen(min)}〜{yen(max)}</td><td className={td}>担当者の支援を受けながら、IBJの会員とお見合いを重ねる</td><td className={td}>5件とも掲載中</td></tr>
                  <tr className={tr}><td className={td}>TOKYO縁結び<br />（東京都）</td><td className={td}>登録料11,000円（2年間）。月会費・お見合い料・成婚料なし</td><td className={td}>AIによる紹介は月最大4名、検索による申込みは月6名まで</td><td className={td}>会員登録を受付中。公式サイトのお知らせに停止の告知なし</td></tr>
                  <tr className={tr}><td className={td}>お試し結婚相談<br />（東京都・JMIC）</td><td className={td}>無料</td><td className={td}>JMICに加盟する相談所で無料お見合いを1回体験できる</td><td className={td}>2027年3月31日まで。毎月111名・先着順</td></tr>
                  <tr className={tr}><td className={td}>ライフデザインセミナー<br />（東京都×多摩市）</td><td className={td}>無料</td><td className={td}>人生設計を考えるオンラインセミナー（出会いの場ではない）</td><td className={td}>2025年12月5日に開催済み。次回の掲載なし</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={IBJ_TAMA_URL} {...ext}>IBJ「東京都多摩市のおすすめ結婚相談所一覧」</a>・<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>「お試し結婚相談」</a>・<a href={SEMINAR_URL} {...ext}>「東京都×多摩市共催ライフデザインセミナー」</a>（いずれも2026年12月23日確認）。1年総額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>多摩市内の結婚相談所5件の料金と所在地</h2>
          <div className={body}>
            <p>
              IBJの公式サイトの多摩市のページには、加盟する相談所が5件掲載されています。各相談所のページに載っている全13プランの料金を取得し、年齢や属性などの条件がないプランのうち「初期費用＋月会費12か月分」が最も低いものを代表プランとして、成婚料を加えた1年総額を当サイトで計算しました。各社の公式サイトとも照合し、公式サイトに記載のないプランは代表プランにしていません。順番は料金だけによるもので、サービスの評価ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[170px]`}>相談所・プラン</th><th className={`${th} min-w-[150px]`}>所在地・最寄り駅</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th><th className={`${th} min-w-[150px]`}>公式サイトとの照合</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.id} className={tr}><td className={td}><a href={ibj(a.id)} {...ext}>{a.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{a.plan}</span></td><td className={td}>{a.access}</td><td className={td}>{yen(a.init)}</td><td className={td}>{yen(a.month)}</td><td className={td}>{yen(a.fee)}</td><td className={`${td} font-medium`}>{yen(total(a))}</td><td className={td}><span className="text-xs">{a.check}</span></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              5件の差は最大{yen(max - min)}です。月会費は11,000円〜20,000円、成婚料は198,000円〜330,000円で、成婚料の差が総額の差に大きく影響しています。最も低いBlue Flowerは成婚料が198,000円と5件の中で最も低く、ハッピーウェディングＫ＆Ｋは月会費11,000円である一方、成婚料は330,000円です。当サイトが公式料金を確認した<Link href="/knowledge/cost/" className="underline">全国の22社の1年総額は中央値399,200円（125,400円〜807,400円）</Link>で、市内5件のうち4件はこれを上回ります。
            </p>
            <p>
              IBJのページで最寄り駅の記載があるのは2件で、ハッピーウェディングＫ＆Ｋは京王・小田急の多摩センター駅から徒歩7分、あいむすびの丘は聖蹟桜ケ丘駅と小田急永山駅から徒歩15分以上（聖蹟桜ヶ丘駅からバス）です。残りの3件は町名までの記載です。らしくラボはオンライン完結の相談所で、IBJのページでは新規入会を月1名までとしています。5件ともオンライン面談に対応し、らしくラボを除く4件は出張面談も可能と記載されています。
            </p>
            <p>条件つきのプランと、IBJには掲載されているものの公式サイトに記載がないプランは次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[150px]`}>相談所</th><th className={`${th} min-w-[180px]`}>プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {otherPlans.map((p) => (
                    <tr key={p.name + p.plan} className={tr}><td className={td}>{p.name}</td><td className={td}>{p.plan}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(total(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              あいむすびの丘の公式サイトの料金表（画像）は、登録費用33,000円・月会費20,000円・成婚料300,000円の1種類で、IBJのお手軽プラン（総額403,000円）を代表プランにした場合、5件の中央値は453,600円になります。公式サイトには、同サイトまたはInstagramから登録した方は初期費用を無料にできる旨の記載もあります。Blue Flowerは、IBJのページでシングルマザー・シングルファザーの方は全コース20％引きと案内しています。子どもがいる方の婚活は<Link href="/knowledge/single-mother/" className="underline">シングルマザーの婚活</Link>でも整理しています。
            </p>
            <p>
              公式サイトとの照合では、Blue Flowerの3コースの初期費用・月会費・成婚料はIBJと一致しましたが、ライトコースのお見合い料は公式が1回3,300円、IBJが5,500円で異なります。ハッピーウェディングＫ＆Ｋの公式サイトのコース表では、プレミアムコースの初期費用110,000円（入会金33,000円＋活動サポート費77,000円）と月会費11,000円が一致しましたが、成婚料の記載はありません。公式サイトにはベーシックコース（初期費用66,000円・月会費6,600円）も掲載されていますが、成婚料の記載がないため1年総額は計算していません。同社はIBJのほか、日本仲人連盟（NNR）・日本ブライダル連盟（BIU）にも加盟していると公式サイトで説明しています。Pleasant結婚相談所の公式サイトは2026年12月23日時点で表示できず、2026年8月15日の保存版（Internet Archive）の料金表（入会金・登録料・活動サポート費 各55,000円、月会費16,500円、成婚料275,000円）とIBJの掲載額が一致することを確認しました。
            </p>
            <p className={note}>出典：<a href={IBJ_TAMA_URL} {...ext}>IBJ「東京都多摩市のおすすめ結婚相談所一覧」</a>と各相談所ページ、{agencies.filter((a) => a.official).map((a, i) => (<span key={a.id}>{i > 0 ? "・" : ""}<a href={a.official} {...ext}>{a.name}</a></span>))}の公式サイト、<a href={PLEASANT_WB_URL} {...ext}>Pleasant結婚相談所「プラン・料金のご案内」の保存版（2026年8月15日）</a>（いずれも2026年12月23日確認・税込）。5件はIBJの加盟店に限った集計で、他の連盟だけに加盟する相談所は含みません。IBJの相談所ページには「掲載している料金情報は最新ではない可能性があります」との注記があります。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>多摩市の結婚支援：共催セミナーと婚姻届の窓口</h2>
          <div className={body}>
            <p>
              多摩市が関わる結婚関連の催しとして確認できたのは、2025年12月5日（金）19時〜20時30分に開かれた、東京都と多摩市の共催による「ライフデザインセミナー」です。都内在住・在学・在勤の18〜39歳の方を対象とする無料のオンラインセミナーで、仕事・結婚・子育てなどのライフイベントを踏まえた人生設計を考える内容でした。講師はリクルートブライダル総研の研究員で、問い合わせ先は多摩市役所企画政策部企画課です。参加者同士の出会いを目的とした催しではありません。東京都のイベントカレンダーには、2026年12月23日時点で多摩市が関わる次の回は掲載されていません。
            </p>
            <p>
              婚姻届は、市役所1階の市民課のほか、聖蹟桜ヶ丘駅出張所（ヴィータ・コミューネ7階）と多摩センター駅出張所（多摩センターSC2階）でも提出できます。市が2026年10月に発行した「結婚」の窓口手続きチェックリストでは、本庁舎地下1階と多摩センター駅出張所に、ハローキティの「ウェルカムボード」を置いたフォトスポットを設けていると案内しています。
            </p>
            <p>
              2026年12月23日時点で、多摩市独自の結婚新生活支援補助金、市が主催する婚活イベント、市の結婚相談窓口は確認できませんでした。東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業でも、多摩市の掲載は妊娠中・0〜2歳の子育て期向けの「きずなメール事業」で、結婚新生活支援事業は立川市だけが掲載されています。
            </p>
            <p className={note}>出典：<a href={SEMINAR_URL} {...ext}>TOKYOふたりSTORY「東京都×多摩市共催ライフデザインセミナー」</a>・<a href={SEMINAR_PDF_URL} {...ext}>同チラシ（PDF）</a>・<a href={FS_CAL_URL} {...ext}>「イベントカレンダー」</a>・<a href={TAMA_KONIN_URL} {...ext}>多摩市「婚姻届を出される方へ」（2026年5月28日更新）</a>・<a href={TAMA_CHECK_URL} {...ext}>「窓口手続きチェックリスト」（2026年10月1日更新）</a>・<a href={TAMA_CHECK_PDF_URL} {...ext}>「結婚」チェックリスト（PDF）</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年12月15日更新）</a>（いずれも2026年12月23日確認）。セミナーの開催形式と申込期限は、ページ（Zoom・12月5日17時まで）とチラシ（Teams・11月28日まで）で記載が異なります。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>東京都のTOKYO縁結びと独身証明書の取得</h2>
          <div className={body}>
            <p>
              東京都のAIマッチングシステム「TOKYO縁結び」は、都内在住・在勤・在学の18歳以上の独身の方が利用できます。登録料は11,000円（税込）で、活動開始の翌月1日から2年間有効です。月会費・お見合い料・成婚料はかかりません。累計入会申込数は約43,000人（2026年12月15日時点）と公表されています。完全オンラインのサービスのため実店舗はなく、専任の担当者もつきません。2026年12月23日時点で、TOKYOふたりSTORYのトップページのお知らせに、システム停止の告知はありません。
            </p>
            <p>
              市内の相談所の代表プランは申込みが月10〜200件（記載のある3件）であるのに対し、TOKYO縁結びは検索による申込みが月6名までです。費用を抑えて自分のペースで進めたい方はTOKYO縁結び、担当者の支援を受けて多くの方に申し込みたい方は相談所という選び方が考えられます。TOKYO縁結びの会員は、2027年3月31日まで、JMICに加盟する相談所の無料お見合いを1回体験できる「お試し結婚相談」も利用できます。
            </p>
            <p>
              結婚相談所への入会やTOKYO縁結びの登録では、独身証明書の提出を求められます。独身証明書は本籍地の区市町村で発行されます。多摩市の案内では、身分証明書などの戸籍諸証明は戸籍の広域交付の対象外で、本籍地へ請求するよう説明しています。本籍が多摩市の方の取得方法は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[120px]`}>項目</th><th className={th}>多摩市の案内</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>手数料</td><td className={td}>1通300円</td></tr>
                  <tr className={tr}><td className={td}>請求できる方</td><td className={td}>本人、または本人の委任状を持参した方</td></tr>
                  <tr className={tr}><td className={td}>窓口</td><td className={td}>市役所1階 市民課（平日8時30分〜17時）、聖蹟桜ヶ丘駅出張所、多摩センター駅出張所</td></tr>
                  <tr className={tr}><td className={td}>土曜日・日曜日</td><td className={td}>扱う証明書は戸籍謄本・抄本、戸籍の附票、身分証明書に限られ、独身証明書は含まれていない</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              TOKYO縁結びに提出する独身証明書は、発行日から3か月以内のものに限られます。本籍が多摩市以外の方は、本籍のある区市町村に郵送などで請求します。TOKYO縁結びの入会の流れは<Link href="/knowledge/tachikawa/" className="underline">立川市の婚活支援</Link>のページでも説明しています。
            </p>
            <p className={note}>出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>「お試し結婚相談」</a>・<a href={FS_TOP_URL} {...ext}>トップページ</a>・<a href={TAMA_KOSEKI_URL} {...ext}>多摩市「戸籍に関する証明書の取得について」（2026年5月28日更新）</a>（いずれも2026年12月23日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>多摩市の婚姻件数：2019年から15.9%減、2025年は前年より増加</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>多摩市 婚姻件数</th><th className={th}>多摩市 出生数</th><th className={th}>東京都 市部 婚姻件数</th><th className={th}>東京都 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.birth)}人</td><td className={td}>{num(t.shibu)}件</td><td className={td}>{num(t.tokyo)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              多摩市の婚姻件数は、2019年の{num(first.city)}件から2025年は{num(last.city)}件となり、{drop(first.city, last.city)}%減りました。都の市部（{drop(first.shibu, last.shibu)}%減）とほぼ同じ減り方で、東京都全体（{drop(first.tokyo, last.tokyo)}%減）より大きく減っています。2021年の{num(trend[2].city)}件を底に増減を繰り返し、2025年は前年より{num(last.city - prev.city)}件増えました。件数は2019年・2025年とも都内26市で15番目です（当サイト算出）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市</th><th className={th}>2019年</th><th className={th}>2024年</th><th className={th}>2025年</th><th className={th}>2019年からの減少率</th></tr></thead>
                <tbody>
                  {nearby.map((m) => (
                    <tr key={m.area} className={tr}><td className={td}>{m.area}</td><td className={td}>{num(m.y2019)}件</td><td className={td}>{num(m.y2024)}件</td><td className={td}>{num(m.y2025)}件</td><td className={td}>{drop(m.y2019, m.y2025)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              隣接・近隣の4市と比べると、多摩市の減少率は府中市（16.2%）や八王子市（20.0%）に近く、稲城市（5.4%）や日野市（11.9%）より大きくなっています。5市とも2025年は2024年と同じか上回りました。出生数は2019年の869人から2024年は627人まで減り、2025年は683人でした。婚姻件数は人口や年齢構成の影響を受けるため、件数や減少率だけで市内の出会いやすさを判断することはできません。八王子市の詳しい状況は<Link href="/knowledge/hachioji/" className="underline">八王子市の婚活</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（13東京都）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月23日確認）。減少率・順位は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>多摩市の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>多摩市の未婚者（男性／女性）</th><th className={th}>多摩市の未婚率（男性／女性）</th><th className={th}>東京都（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.cM}／{c.cF}</td><td className={td}>{c.tM}／{c.tF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の国勢調査では、多摩市の女性の未婚率は30〜49歳のすべての年代で東京都の値を下回り、差が最も大きいのは30〜34歳の7.8ポイントでした。男性は25〜29歳で東京都をわずかに上回り、30歳以上では東京都をやや下回っています。25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、男性は女性の約{(men / women).toFixed(2)}倍です。東京都全体の1.15倍より男性の割合が高く、全国の1.29倍に近い水準です（当サイト算出）。
            </p>
            <p>
              国勢調査は住んでいる場所で数えるため、市外へ通勤・通学している方の出会いの範囲とは一致しません。市内に限らずお相手を探したい場合は、都内全体の会員がいるTOKYO縁結びや、全国の会員とお見合いができる連盟に加盟した相談所を併用する方法があります。男女の人数差の全国の傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和7年国勢調査に関する不詳補完値」第4-3表（e-Stat・2026年9月29日公開）</a>（2026年12月23日確認）。未婚率は、国籍総数の未婚者数を同じ年齢・性別の人口で割って当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>多摩市独自の結婚新生活支援補助金、市が主催する婚活イベント、市の結婚相談窓口は、市の公式サイトとWeb検索では確認できませんでした。市のサイト内検索はブラウザ上で動く検索窓のため、当サイトでは検索結果の件数を記録できていません。</li>
              <li>ライフデザインセミナーの参加人数は公表されていません。2026年度以降に東京都と多摩市が同様の催しを開くかどうかも、12月23日時点で案内はありません。</li>
              <li>らしくラボはIBJのページに公式サイトの記載がなく、料金はIBJの掲載額のみで計算しています。ハッピーウェディングＫ＆Ｋの成婚料はIBJの掲載額で、公式サイトでは確認できませんでした。Pleasant結婚相談所は現在の公式サイトを表示できず、保存版との照合です。</li>
              <li>IBJ以外の連盟だけに加盟する市内の相談所の総数と、TOKYO縁結びの会員のうち多摩市在住の方の人数は、公式情報では確認できませんでした。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/hachioji/" className={pill}>八王子市の婚活</Link>
            <Link href="/knowledge/machida/" className={pill}>町田市の婚活支援</Link>
            <Link href="/knowledge/tachikawa/" className={pill}>立川市の婚活支援</Link>
            <Link href="/knowledge/itabashi/" className={pill}>板橋区の結婚相談所</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/single-mother/" className={pill}>シングルマザーの婚活</Link>
            <Link href="/knowledge/saikon/" className={pill}>再婚の婚活</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
          </div>
        </section>

        <section className={section}>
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

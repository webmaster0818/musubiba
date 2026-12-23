import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-21 確認）。
// ・土浦市の婚活イベント（レンコンプロジェクト 全5回・参加費500円・抽選・対象・定員・申込期間）：土浦市 page023422（2026年12月3日更新）、特設サイト tsuchiura.event.tameny.jp/renkon_2026/、
//   いばらき出会いサポートセンター イベント一覧（第4・5回の会場住所）
// ・結婚祝金10万円（条件・申請期限・返還）：土浦市 page023556（2026年11月6日更新）
// ・結婚相談会（C-LOVE／県南土浦支部）の日程・持ち物：土浦市 page010116（2026年10月28日更新）
// ・結婚新生活支援事業補助金（対象費用・要件・期限）：土浦市 page012116
// ・実施計画書（結婚支援事業 総事業費6,700,000円・参加者目標90人／結婚新生活支援事業 総事業費2,942,000円・平均支給額147,100円・見込20世帯・令和7年度4〜12月実績12世帯）：土浦市 page021775 の添付PDF
// ・であイバ：公式トップ（会員数3,644人・359組）、年代別・男女別会員数PDF（2026年12月1日現在）、トピックス id=282（女性無料 2027年1月31日まで）・288（冬期休業 12月28日〜1月4日）・274（6月20日 土浦市の出張登録会）・289、
//   入会登録料助成制度 設置市町村一覧（R8.4.1現在・23市町村に土浦市なし）、各センターのご案内（県南センター 月・水休業）
//   県南センターの営業日20日 = 2027年1月5日〜31日の27日 −（月曜11・18・25日と水曜6・13・20・27日の7日）
// ・IBJ加盟相談所：www.ibjapan.com/area/ibaraki/{tsuchiura,tsukuba,ushiku,kasumigaura,ishioka}/ の1+12+1+1+2=17件・40プラン。阿見町は茨城県ページに市町村別ページなし
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料。代表値は年齢などの条件がないプランのうち最も低いもの（お試しは除外）。ラピスは全プランが年齢別のため30〜50代のプラン。
//   中央値は17件の9番目 = 481,800円。元の行：ibj_plans.csv・ibj_shop_summary.csv（scripts/ibjplans.py・shopsummary.py）
// ・公式サイトとの照合：m-s-kotobuki.com、angewedding.jp/price・/aboutus、seikon-eien.jp/plan、kon-katsu.co.jp/plan、minoras.jp/plan/、farmainc.info 料金コース、gokigenmyself.com/marriage
// ・婚姻・離婚件数：人口動態統計（確定数）中巻 総覧 第2表（08茨城県）statInfId 2019=000031981464 / 2020=000032118487 / 2021=000032235728 / 2022=000040101481 / 2023=000040207074 / 2024=000040320336 / 2025=000040503600
// ・未婚率：令和2年国勢調査 人口等基本集計 第4-3表（statInfId=000032142476）。未婚 ÷（総数 − 不詳）。scripts/stats.py → census.csv・vital.csv

const CITY = "https://www.city.tsuchiura.lg.jp";
const EVENT_URL = `${CITY}/kosodate-kyoiku/deai-kekkonshien/page023422.html`;
const EVENT_SITE_URL = "https://tsuchiura.event.tameny.jp/renkon_2026/";
const IWAIKIN_URL = `${CITY}/kosodate-kyoiku/deai-kekkonshien/page023556.html`;
const SOUDAN_URL = `${CITY}/kosodate-kyoiku/deai-kekkonshien/page010116.html`;
const CAMPAIGN_CITY_URL = `${CITY}/kosodate-kyoiku/deai-kekkonshien/page023258.html`;
const SHINSEIKATSU_URL = `${CITY}/kurashi-tetsuzuki/news/page012116.html`;
const KOUFUKIN_URL = `${CITY}/shisei/shinokeikaku/kosodate-kyoiku/page021775.html`;
const PLAN_KEKKON_PDF = `${CITY}/data/doc/1781068094_doc_159_0.pdf`;
const PLAN_SHINSEIKATSU_PDF = `${CITY}/data/doc/1781068086_doc_159_0.pdf`;
const DEAIBA_TOP_URL = "https://www.ibccnet.com/";
const DEAIBA_MEMBER_PDF = "https://www.ibccnet.com/common/img/index/married/2026-12.pdf";
const DEAIBA_SUBSIDY_URL = "https://www.ibccnet.com/city/subsidy.html";
const DEAIBA_ACCESS_URL = "https://www.ibccnet.com/about/access.html";
const DEAIBA_EVENT_URL = "https://www.ibccnet.com/cgi-bin/event/event.cgi";
const deaibaTopic = (id: number) => `https://www.ibccnet.com/cgi-bin/topics/topics.cgi?id=${id}`;
const PREF_CONCIERGE_URL = "https://www.pref.ibaraki.jp/hokenfukushi/shotaisaku/kekonsien/concierge.html";
const IBJ = "https://www.ibjapan.com/area/ibaraki";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503600";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981464";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 土浦市「レンコンプロジェクト」全5回（参加費は各回500円）
const events = [
  { no: "第1回（友活）", name: "ライフデザイン＆交流会", date: "2026年10月11日（日）", place: "L’AUBE kasumigaura", who: "18〜29歳・男女各12名", status: "終了" },
  { no: "第2回（恋活）", name: "好かれるコトバde恋結び", date: "2026年11月14日（土）", place: "Spanish Bar Bonito 土浦店", who: "18〜35歳・男女各20名", status: "終了" },
  { no: "第3回（恋活）", name: "わたし色de恋結び", date: "2026年12月12日（土）", place: "土浦市亀城プラザ", who: "20〜39歳・男女各20名", status: "終了" },
  { no: "第4回（婚活）", name: "なぞ解きde縁結び", date: "2027年1月16日（土）14時〜17時", place: "AsoVIVA JOKer（川口1丁目 モール505）", who: "30代・男女各12名", status: "申込受付中（2027年1月7日まで）" },
  { no: "第5回（婚活）", name: "アクティビティde縁結びwithつくばFC", date: "2027年2月20日（土）12時〜16時", place: "土浦市亀城プラザ", who: "20〜39歳・男女各24名", status: "受付前（2027年1月15日〜2月11日）" },
];

// IBJ掲載の土浦市・周辺4市の17件。代表プラン（上記の規則）
const shops = [
  { id: "46499", city: "土浦市", name: "サンマリエ茨城（マリッジサポートことぶき）", plan: "ベーシック", ini: 165000, mo: 18700, se: 220000 },
  { id: "18257", city: "つくば市", name: "婚活マイスターコナン", plan: "スタンダードプラン", ini: 55000, mo: 8800, se: 132000 },
  { id: "10028", city: "つくば市", name: "結婚相談所アルモニー", plan: "スタンダードコース", ini: 55000, mo: 8800, se: 217800 },
  { id: "54954", city: "つくば市", name: "成婚サポート えい縁", plan: "えい縁プラン", ini: 55000, mo: 9900, se: 220000 },
  { id: "92157", city: "つくば市", name: "縁dear", plan: "スタンダードプラン", ini: 80000, mo: 10000, se: 200000 },
  { id: "34648", city: "つくば市", name: "rePeace-幸-", plan: "スタンダードコース", ini: 66000, mo: 11000, se: 220000 },
  { id: "04370", city: "つくば市", name: "結婚相談所 ふぅふ", plan: "スタートアップ コース", ini: 110000, mo: 11000, se: 220000 },
  { id: "68047", city: "つくば市", name: "CocoLabo", plan: "スタンダードプラン", ini: 110000, mo: 11000, se: 220000 },
  { id: "49320", city: "つくば市", name: "ぽっちゃりっぺの婚活相談室", plan: "すたんだーどプラン", ini: 132000, mo: 15400, se: 165000 },
  { id: "07393", city: "つくば市", name: "marriageBLOOM", plan: "スタンダードプラン", ini: 130000, mo: 11000, se: 220000 },
  { id: "80496", city: "つくば市", name: "MinoRas", plan: "スタンダードプラン", ini: 110000, mo: 13200, se: 220000 },
  { id: "67409", city: "つくば市", name: "アンジュウエディング", plan: "スタンダードプラン", ini: 55000, mo: 11000, se: 330000 },
  { id: "28423", city: "つくば市", name: "Cherish Everything", plan: "占い放題寄り添いプラン", ini: 110000, mo: 22000, se: 220000 },
  { id: "25838", city: "牛久市", name: "Link Hearts", plan: "ハートフル・スタンダードプラン", ini: 110000, mo: 11000, se: 220000 },
  { id: "89939", city: "かすみがうら市", name: "Bridal Leaf", plan: "スタンダードプラン", ini: 110000, mo: 16500, se: 220000 },
  { id: "12365", city: "石岡市", name: "BLISS PARTNER", plan: "決して諦めない成婚実現コース（初期費用は公式サイトの額）", ini: 77000, mo: 16500, se: 247500 },
  { id: "71786", city: "石岡市", name: "マリッジ・ラボ ラピス", plan: "ベーシックコース（30〜50代）", ini: 165000, mo: 22000, se: 220000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（08茨城県）
const trend = [
  { year: 2019, city: 669, divorce: 258, tsukuba: 1361, ushiku: 331, mito: 1425, pref: 12270 },
  { year: 2020, city: 609, divorce: 260, tsukuba: 1248, ushiku: 292, mito: 1203, pref: 10622 },
  { year: 2021, city: 566, divorce: 231, tsukuba: 1204, ushiku: 270, mito: 1213, pref: 10021 },
  { year: 2022, city: 605, divorce: 241, tsukuba: 1290, ushiku: 258, mito: 1215, pref: 10163 },
  { year: 2023, city: 623, divorce: 233, tsukuba: 1197, ushiku: 256, mito: 1112, pref: 9338 },
  { year: 2024, city: 587, divorce: 242, tsukuba: 1185, ushiku: 264, mito: 1127, pref: 9414 },
  { year: 2025, city: 570, divorce: 223, tsukuba: 1275, ushiku: 266, mito: 1191, pref: 9235 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は土浦市の未婚者数、率は配偶関係不詳を除いて算出（市／県／全国）
const census = [
  { age: "25〜29歳", cM: 2502, cF: 1803, rM: "74.2%", rF: "60.2%", kM: "74.7%", kF: "59.8%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 1851, cF: 1095, rM: "52.8%", rF: "34.3%", kM: "51.0%", kF: "34.2%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 1542, cF: 821, rM: "39.6%", rF: "23.1%", kM: "38.0%", kF: "22.3%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 1536, cF: 874, rM: "33.6%", rF: "20.1%", kM: "31.8%", kF: "17.8%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 1720, cF: 851, rM: "31.3%", rF: "16.9%", kM: "29.1%", kF: "15.5%", jM: "27.2%", jF: "17.6%" },
];

export const metadata: Metadata = {
  title: "土浦の婚活｜市の婚活イベントは1回500円・結婚祝金10万円、市と周辺4市の相談所17件は1年総額の中央値481,800円",
  description:
    "土浦市主催の婚活イベント（1回500円）の日程と参加条件、参加がきっかけの結婚で支給される祝金10万円、無料の結婚相談会、であイバの費用、市と周辺4市の結婚相談所17件の料金、婚姻件数と未婚率を公式情報で掲載しています。",
  alternates: { canonical: "/knowledge/tsuchiura/" },
};

const faqs = [
  {
    q: "土浦市が主催する婚活イベントはありますか？",
    a: "あります。土浦市は令和8年度に、セミナーと交流会を組み合わせた「レン（恋愛）コン（婚活）プロジェクト」を全5回開いています。参加費は各回500円で、申込多数の場合は抽選です。2026年12月21日時点で申し込めるのは、30代の男女各12名が対象の第4回（2027年1月16日・申込は1月7日まで）です。第5回（2月20日・20〜39歳の男女各24名）は2027年1月15日から受付が始まります。",
  },
  {
    q: "土浦市外に住んでいても、市の婚活イベントに参加できますか？",
    a: "男性は土浦市内に在住または在勤の独身の方に限られます。女性は市外の方も申し込めますが、市内在住・在勤の方が優先されます。特設サイトには、男女とも「土浦市に興味・関心のある方のみ」参加できると記載されています（2026年12月21日確認）。",
  },
  {
    q: "土浦市の結婚祝金10万円は、市内で結婚すれば受け取れますか？",
    a: "結婚しただけでは対象になりません。土浦市が催した結婚支援事業への参加をきっかけに婚姻した夫婦が対象で、夫婦の両方が市の事業に参加していること、申請時に市内に住所があること、婚姻日から5年以上市内に住むと誓約することなどが条件です。5年以内に市外へ転出した場合は全額の返還が必要です。",
  },
  {
    q: "土浦市民が「であイバ」に入会する費用はいくらですか？",
    a: "入会登録料は11,000円（3年間有効）で、月会費や成婚料はかかりません。土浦市は入会登録料を助成する23市町村に入っていないため、市の助成による減額はありません。女性は、2027年1月31日までに本人確認面談を終えると入会登録料が無料になります（2026年12月21日確認）。",
  },
  {
    q: "40代以上の方が土浦市内で利用できる婚活の支援はありますか？",
    a: "市の婚活イベントは、2026年度の5回とも対象が39歳以下です。40代以上の方は、マリッジサポーターの無料の結婚相談会（市の案内に年齢の上限の記載はありません）、であイバ（2026年12月1日現在の会員3,644人のうち40歳以上は1,700人）、民間の結婚相談所が選択肢になります。",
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
  headline: "土浦市の婚活の場と費用：市の婚活イベントと結婚祝金10万円、無料の結婚相談会、市と周辺4市の結婚相談所17件の料金",
  description:
    "土浦市の婚活イベント・結婚祝金・結婚相談会・結婚新生活支援、いばらき出会いサポートセンターの費用、市と周辺4市のIBJ加盟相談所17件の料金の集計、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/tsuchiura/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "土浦市の婚活", item: "https://mu-su-bi-ba.com/knowledge/tsuchiura/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const h3 = "text-base font-medium text-[#2C2C2C] pt-2";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const table = "w-full min-w-[560px] text-sm border border-[#E5DCCF]";
const wideTable = "w-full min-w-[760px] text-sm border border-[#E5DCCF]";
const headRow = "bg-[#FAF7F2] text-left";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const inner = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const num = (n: number) => n.toLocaleString("ja-JP");
const total = (s: { ini: number; mo: number; se: number }) => s.ini + s.mo * 12 + s.se;
const drop = (a: number, b: number) => (((a - b) / a) * 100).toFixed(1);

export default function KnowledgeTsuchiura() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const median = totals[(totals.length - 1) / 2];
  const below = totals.filter((t) => t < 399200).length;
  const first = trend[0];
  const last = trend[trend.length - 1];
  const young = census.slice(0, 3);
  const sumM = young.reduce((s, c) => s + c.cM, 0);
  const sumF = young.reduce((s, c) => s + c.cF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "土浦市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          土浦市の婚活の場と費用：市の婚活イベントと結婚祝金10万円、無料の結婚相談会、市と周辺4市の結婚相談所17件の料金
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月21日（日程・制度・料金は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />39歳以下の方は市の婚活イベント（1回500円）、40代以上の方は無料の結婚相談会と「であイバ」が費用を抑えやすい選択肢です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>土浦市は令和8年度に<strong>参加費500円の婚活イベント</strong>を全5回開いています。現在は30代対象の第4回（2027年1月16日）を<strong>1月7日まで</strong>受け付けています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市の結婚支援事業に参加したことをきっかけに結婚した夫婦には、<strong>結婚祝金10万円</strong>が支給されます。夫婦の両方の参加と、婚姻日から5年以上の市内居住が条件です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の「であイバ」は入会登録料11,000円（3年間）で、土浦市に助成はありません。<strong>女性は2027年1月31日まで無料</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ加盟の相談所は市内1件、つくば市・牛久市・かすみがうら市・石岡市を含めて17件で、成婚料込みの<strong>1年総額の中央値は481,800円</strong>（292,600円〜649,000円）です。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>土浦市にお住まいの方が利用できる婚活の場</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>婚活の場</th><th className={th}>費用</th><th className={th}>対象</th><th className={th}>次に利用できる時期（2026年12月21日時点）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={EVENT_URL} {...ext}>土浦市の婚活イベント</a><br />（レンコンプロジェクト）</td><td className={td}>各回500円</td><td className={td}>男性は市内在住・在勤、女性は市外も可（市内優先）。年齢は回ごとに異なり39歳以下</td><td className={td}>第4回 2027年1月16日（申込は1月7日まで）</td></tr>
                  <tr className={tr}><td className={td}><a href={SOUDAN_URL} {...ext}>マリッジサポーターの結婚相談会</a></td><td className={td}>無料</td><td className={td}>結婚を前向きに考えている方と、そのご親族</td><td className={td}>2027年1月17日・2月28日・3月21日（予約不要）</td></tr>
                  <tr className={tr}><td className={td}><a href={DEAIBA_TOP_URL} {...ext}>いばらき出会いサポートセンター「であイバ」</a></td><td className={td}>入会登録料11,000円（3年間）。女性は2027年1月31日まで無料</td><td className={td}>結婚を希望する独身の方</td><td className={td}>受付中。12月28日〜1月4日は冬期休業</td></tr>
                  <tr className={tr}><td className={td}><a href={PREF_CONCIERGE_URL} {...ext}>県の結婚支援コンシェルジュのイベント</a></td><td className={td}>男性3,000円・女性1,000円</td><td className={td}>25〜39歳程度の独身男女36名</td><td className={td}>2027年1月24日（会場は行方市）</td></tr>
                  <tr className={tr}><td className={td}>土浦市と周辺4市のIBJ加盟相談所（17件）</td><td className={td}>1年総額の中央値481,800円</td><td className={td}>各相談所の入会条件による</td><td className={td}>随時（下の表のとおり）</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページと、下記の各節に記載した出典（いずれも2026年12月21日確認）。相談所の総額は当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>土浦市の婚活イベント「レンコンプロジェクト」全5回の日程</h2>
          <div className={body}>
            <p>
              「レン（恋愛）コン（婚活）プロジェクト」は、土浦市が主催し、明治安田生命保険相互会社・株式会社つくばFCとの三者協力で開いている結婚支援事業です。コミュニケーションなどを学ぶセミナーと交流会を組み合わせ、運営はタメニー株式会社が受託しています。
            </p>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>回</th><th className={th}>内容</th><th className={th}>開催日</th><th className={th}>会場</th><th className={th}>年齢・定員</th><th className={th}>受付状況</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.no} className={tr}><td className={td}>{e.no}</td><td className={td}>{e.name}</td><td className={td}>{e.date}</td><td className={td}>{e.place}</td><td className={td}>{e.who}</td><td className={td}>{e.status}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              申し込みは特設サイトから行い、多数の場合は抽選です。友人と一緒に応募した場合は、グループ単位で抽選されます。当日は顔写真のついた身分証明書の提示が必要です。年度内に残る2回のうち、20代の方が申し込めるのは第5回のみで、30代の方は第4回・第5回の両方が対象です。
            </p>
            <p>
              市の実施計画書によると、この事業は令和8年度に始まった新規事業で、総事業費は6,700,000円、年間の参加者数の目標は90人です。5回の定員を合計すると男女176名になります（当サイト計算）。
            </p>
            <p className={src}>出典：<a href={EVENT_URL} {...ext}>土浦市「結婚支援イベント（土浦でつながる『レン（恋愛）コン（婚活）』プロジェクト）を開催します！」（2026年12月3日更新）</a>、<a href={EVENT_SITE_URL} {...ext}>レンコンプロジェクト特設サイト</a>、<a href={DEAIBA_EVENT_URL} {...ext}>いばらき出会いサポートセンター「イベント開催情報」</a>（第4回の会場住所）、<a href={PLAN_KEKKON_PDF} {...ext}>土浦市「地域少子化対策重点推進交付金実施計画書（結婚支援事業）」（PDF）</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>結婚祝金10万円の条件と申請期限</h2>
          <div className={body}>
            <p>
              土浦市の結婚祝金は、市が催した結婚支援事業への参加をきっかけに婚姻した夫婦に、1組につき10万円を支給する制度です。婚姻届を出したすべての夫婦が対象になる制度ではありません。次の条件を、夫婦のどちらもがすべて満たす必要があります。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>事業への参加</td><td className={td}>土浦市が催した結婚支援事業に参加していること（令和8年度のレンコンプロジェクトも対象）</td></tr>
                  <tr className={tr}><td className={td}>住所</td><td className={td}>申請時に市内に住所があり、婚姻日から5年以上、市内に住所を置くことを誓約すること</td></tr>
                  <tr className={tr}><td className={td}>納税・受給歴</td><td className={td}>市税と国民健康保険税の滞納がなく、この祝金を受けたことがないこと</td></tr>
                  <tr className={tr}><td className={td}>申請期限</td><td className={td}>参加した事業の開催日から3年を経過した日が属する年度の末日（2026年10月11日の回に参加した場合は2030年3月31日）</td></tr>
                  <tr className={tr}><td className={td}>返還</td><td className={td}>婚姻日から5年以内に市外へ住所を移した場合などは、全額を返還</td></tr>
                  <tr className={tr}><td className={td}>申請先</td><td className={td}>土浦市役所 こども政策課 こども企画係（郵送も可）。申請から振込まで通常1〜2か月程度</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              であイバや民間の結婚相談所で出会った場合、それだけでは祝金の対象になりません。また、女性は市外からもイベントに参加できますが、祝金の申請時には夫婦ともに土浦市内に住所が必要です。
            </p>
            <p className={src}>出典：<a href={IWAIKIN_URL} {...ext}>土浦市「土浦市結婚祝金制度」（2026年11月6日更新）</a>（2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>無料の結婚相談会：2027年3月までに3回</h2>
          <div className={body}>
            <p>
              土浦市内では、茨城県知事から委嘱されたボランティア「いばらきマリッジサポーター」の2つのグループが、結婚相談会を開いています。相談は無料で予約は不要です。ご親族だけの相談も受け付けています。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>主催グループ</th><th className={th}>今後の日程</th><th className={th}>会場</th><th className={th}>持ち物</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>エンゼルプラン土浦C-LOVE</td><td className={td}>2027年1月17日（日）・3月21日（日）<br />13時30分〜15時30分</td><td className={td}>土浦市男女共同参画センター 研修室3（市役所本庁舎2階・駐車は有料）</td><td className={td}>写真2枚（上半身と全身）</td></tr>
                  <tr className={tr}><td className={td}>県南土浦支部</td><td className={td}>2027年2月28日（日）<br />10時〜14時</td><td className={td}>二中地区公民館</td><td className={td}>全身の写真1枚（L判・正装）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              隣のつくば市が開く結婚相談会は予約制ですが、土浦市内の相談会は当日に直接会場へ行く形です。つくば市の相談会については、<Link href="/knowledge/tsukuba/" className={inner}>つくば市の結婚相談会と公的な結婚支援</Link>で紹介しています。
            </p>
            <p className={src}>出典：<a href={SOUDAN_URL} {...ext}>土浦市「結婚相談会」（2026年10月28日更新）</a>（2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>土浦市民が「であイバ」を利用する場合の費用と手続き</h2>
          <div className={body}>
            <p>
              2026年12月21日時点で、いばらき出会いサポートセンター（であイバ）の公式サイトに入会受付の停止の告知はありません。公式トップページの会員数は3,644人、2021年4月からの新システムでの成婚は359組です。料金の詳細や活動の流れは、<Link href="/knowledge/deaiba/" className={inner}>であイバの料金と入会条件</Link>をご覧ください。ここでは、土浦市の方に関わる点をまとめます。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>市の助成はありません。</strong>センターの「入会登録料助成制度 設置市町村一覧」（R8.4.1現在・23市町村）に土浦市は入っていません。近隣では石岡市と阿見町が11,000円、かすみがうら市が登録料の2分の1を助成していますが、いずれもその市町に住む方が対象です。</li>
              <li><strong>女性の無料期間は2027年1月31日までです。</strong>期間内に本人確認面談まで終える必要があります。最寄りの県南センター（牛久市）は月曜・水曜が休業日で、冬期休業が12月28日〜1月4日のため、2027年1月の営業日は5日〜31日のうち20日です（当サイト計算）。来所には予約が必要です。</li>
              <li><strong>市内での出張登録会は、直近では2026年6月20日に二中地区公民館で開かれました。</strong>2027年1月の開催地は古河市と高萩市で、土浦市での次回の日程は公表されていません。</li>
              <li><strong>25〜39歳の会員は、男性1,058人・女性866人です。</strong>40歳以上は男性1,150人・女性550人で、男性の割合が高くなります（県全体の会員数、2026年12月1日現在）。</li>
            </ul>
            <p>
              なお、土浦市の公式ページでは無料キャンペーンの対象期間が「令和8年10月31日まで」と案内されていますが、センターが2026年10月1日に1月31日までの延長を発表しています。
            </p>
            <p className={src}>出典：<a href={DEAIBA_TOP_URL} {...ext}>いばらき出会いサポートセンター 公式トップページ</a>、<a href={DEAIBA_MEMBER_PDF} {...ext}>「年代別・男女別会員数（2026年12月1日現在）」（PDF）</a>、<a href={DEAIBA_SUBSIDY_URL} {...ext}>「入会登録料助成制度 設置市町村一覧」</a>、<a href={DEAIBA_ACCESS_URL} {...ext}>「アクセス」</a>、トピックス<a href={deaibaTopic(282)} {...ext}>「無料キャンペーンの『期間延長』」</a>・<a href={deaibaTopic(288)} {...ext}>「冬期休業」</a>・<a href={deaibaTopic(274)} {...ext}>「6月の出張相談会・登録会」</a>・<a href={deaibaTopic(289)} {...ext}>「1月の出張相談会・登録会」</a>、<a href={CAMPAIGN_CITY_URL} {...ext}>土浦市「入会登録料無料キャンペーンのご案内」（2026年7月6日更新）</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>土浦市と周辺4市の結婚相談所17件の料金</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトに掲載されている土浦市の加盟相談所は、2026年12月21日時点で1件です。比較のため、つくば市（12件）・牛久市（1件）・かすみがうら市（1件）・石岡市（2件）を加えた{shops.length}件・40プランの料金を集計しました。1年総額は「入会時初期費用＋月会費×12か月＋成婚料」で、年齢などの条件がないプランのうち最も低いものを代表値としています。公式サイトと金額が異なる場合は、公式サイトの額を採用しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className={headRow}><th className={th}>市</th><th className={th}>相談所</th><th className={th}>プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={td}>{s.city}</td><td className={td}><a href={`${IBJ}/${s.id}/`} {...ext}>{s.name}</a></td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{num(total(s))}円</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>※お見合い料は総額に含みません（1回あたりコナン・アルモニー3,300円、MinoRas 1,100円、ラピス11,000円。無料または掲載のない相談所もあります）。ラピスは全プランが年齢別のため、30〜50代のプランを代表値としました。rePeace-幸-の「お試しコース」は除外しています。Link Heartsは、20〜30代向けと案内されている標準プランを使用しました（40代以降向けのプランは459,800円）。Bridal Leafは、初期費用とは別の欄に登録料11,000円の記載があります。</p>
            <p>
              17件の中央値は{num(median)}円で、当サイトが料金を確認した全国22社の中央値399,200円（範囲125,400円〜807,400円、<Link href="/knowledge/cost/" className={inner}>結婚相談所の料金</Link>）より約8.3万円高く、399,200円を下回るのは{below}件です。市内のサンマリエ茨城は609,400円で、17件中2番目に高い総額でした。
            </p>
            <h3 className={h3}>市内に面談拠点がある相談所は2か所</h3>
            <p>
              サンマリエ茨城（マリッジサポートことぶき）は土浦市千束町にあり、IBJの掲載では土浦駅から徒歩14分です。IBJではつくば市に登録されているアンジュウエディングも、公式サイトで土浦サロン（土浦市桜町1-5-4 来田ビル2階）を案内しています。2件を比べると、アンジュウエディングは初期費用が110,000円、月会費が7,700円低く、成婚料が110,000円高い料金です。成婚に至らず1年で退会した場合の支払いは、サンマリエ茨城が389,400円、アンジュウエディングが187,000円になります（当サイト計算）。
            </p>
            <h3 className={h3}>県内在住や年代の条件で、低い料金になるプラン</h3>
            <p>
              ぽっちゃりっぺの婚活相談室の「茨城応援プラン＆フォロワープラン」（1年総額341,000円）は、茨城県の方などを対象としています。年代別では、Cherish Everythingの39歳以下のプランが407,000円、アンジュウエディングの29歳以下のプランが385,000円、marriageBLOOMの20代限定プランが286,000円です。30代の土浦市民が利用できる最も低いプランで17件をそろえ直すと、中央値は462,000円になります。
            </p>
            <h3 className={h3}>各相談所の公式サイトとの照合</h3>
            <p>
              サンマリエ茨城・アンジュウエディング・えい縁・コナン・MinoRas・ラピスの6件は、公式サイトの料金もIBJの掲載と同じ金額でした。BLISS PARTNERは、公式サイトの入会金44,000円と登録料33,000円の合計が77,000円で、IBJの初期費用93,500円とは16,500円の差があります。上の表では公式サイトの金額を採用し、1年総額を522,500円としました（IBJの掲載額では539,000円）。また、MinoRasの公式サイトには、IBJに掲載のないベーシックプラン（初期費用66,000円・月会費8,800円・お見合い料1回3,300円）も載っています。
            </p>
            <p className={src}>出典：IBJ公式サイトの<a href={`${IBJ}/tsuchiura/`} {...ext}>土浦市</a>・<a href={`${IBJ}/tsukuba/`} {...ext}>つくば市</a>・<a href={`${IBJ}/ushiku/`} {...ext}>牛久市</a>・<a href={`${IBJ}/kasumigaura/`} {...ext}>かすみがうら市</a>・<a href={`${IBJ}/ishioka/`} {...ext}>石岡市</a>の一覧と各相談所ページ、公式サイト（<a href="https://www.m-s-kotobuki.com/#price" {...ext}>サンマリエ茨城</a>・<a href="https://angewedding.jp/price" {...ext}>アンジュウエディング</a>・<a href="https://seikon-eien.jp/plan" {...ext}>えい縁</a>・<a href="https://www.kon-katsu.co.jp/plan" {...ext}>コナン</a>・<a href="https://minoras.jp/plan/" {...ext}>MinoRas</a>・<a href="https://gokigenmyself.com/marriage" {...ext}>ラピス</a>・<a href="https://www.farmainc.info/%e6%96%99%e9%87%91%e3%82%b3%e3%83%bc%e3%82%b9/" {...ext}>BLISS PARTNER</a>）（いずれも2026年12月21日確認）。金額は税込です。IBJの掲載ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>結婚後の支援：土浦市の結婚新生活支援事業補助金</h2>
          <div className={body}>
            <p>
              土浦市は、新婚世帯の新居の初期費用と引越費用を補助しています。上限は夫婦ともに29歳以下の世帯が60万円、それ以外で夫婦ともに39歳以下の世帯が30万円です。対象は敷金・礼金・仲介手数料と引越業者への費用に限られ、家賃・共益費は対象外です。市の実施計画書では、住宅の取得費用とリフォーム費用も対象に選ばれていません。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>項目</th><th className={th}>令和8年度の内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>婚姻の時期</td><td className={td}>2026年1月1日〜2027年3月31日に婚姻届を受理された世帯</td></tr>
                  <tr className={tr}><td className={td}>所得</td><td className={td}>令和7年の夫婦の合計所得が500万円未満（貸与型奨学金の返済額を差し引いて計算）</td></tr>
                  <tr className={tr}><td className={td}>対象費用の支払時期</td><td className={td}>2026年4月1日〜2027年3月31日</td></tr>
                  <tr className={tr}><td className={td}>講座の受講</td><td className={td}>ライフデザイン支援講座、プレコンセプションケアの講座、共家事・共育て講座、医療機関への相談のうち1つ以上を夫婦の双方が受講・相談</td></tr>
                  <tr className={tr}><td className={td}>申請</td><td className={td}>2027年3月31日まで。オンラインまたは市役所こども政策課の窓口（支所・出張所は不可）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の実施計画書に記載された令和7年度の平均支給額は<strong>147,100円</strong>で、上限額の60万円・30万円を大きく下回ります。対象が敷金・礼金などの初期費用と引越費用に限られるため、上限額ではなく、実際に支払う対象費用をもとに見積もることをおすすめします。令和7年度の申請は4月から12月までで12世帯、令和8年度の見込みは20世帯（うち夫婦ともに29歳以下10世帯）です。
            </p>
            <p className={src}>出典：<a href={SHINSEIKATSU_URL} {...ext}>土浦市「令和8年度 土浦市結婚新生活支援事業補助金のご案内」</a>、<a href={KOUFUKIN_URL} {...ext}>土浦市「地域少子化対策重点推進交付金の活用について」（2026年6月10日更新）</a>と<a href={PLAN_SHINSEIKATSU_PDF} {...ext}>実施計画書（結婚新生活支援事業・PDF）</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>土浦市の婚姻件数の推移</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>年</th><th className={th}>土浦市の婚姻</th><th className={th}>土浦市の離婚</th><th className={th}>つくば市の婚姻</th><th className={th}>牛久市の婚姻</th><th className={th}>水戸市の婚姻</th><th className={th}>茨城県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.tsukuba)}件</td><td className={td}>{num(t.ushiku)}件</td><td className={td}>{num(t.mito)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              土浦市の婚姻件数は、2019年の{num(first.city)}件から2025年の{num(last.city)}件へ約{drop(first.city, last.city)}%減りました。茨城県全体の減少率（約{drop(first.pref, last.pref)}%）より小さく、県内の市での順位は2019年の5番目から2025年は3番目（つくば市・水戸市に次ぐ）に上がっています。一方、直近では2023年の623件から2年続けて減っており、2025年に前年から増えたつくば市・牛久市・水戸市とは動きが異なります。
            </p>
            <p>
              婚姻件数は届出の件数で、人口や転出入の影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（08茨城県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月21日確認）。減少率・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>土浦市の年代別の未婚率と未婚者の人数</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>年齢</th><th className={th}>市の未婚男性</th><th className={th}>市の未婚女性</th><th className={th}>女性1人に対する男性</th><th className={th}>男性の未婚率<br />市／県／全国</th><th className={th}>女性の未婚率<br />市／県／全国</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.cM)}人</td><td className={td}>{num(c.cF)}人</td><td className={td}>約{(c.cM / c.cF).toFixed(1)}人</td><td className={td}>{c.rM}／{c.kM}／{c.jM}</td><td className={td}>{c.rF}／{c.kF}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              土浦市の男性の未婚率は、30〜49歳のすべての年代で県と全国を上回り、35〜39歳では全国より5.1ポイント高い39.6%です。女性は25〜39歳で全国をやや下回り、40〜44歳では全国を0.7ポイント上回る20.1%でした。
            </p>
            <p>
              25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です。同じ計算で茨城県は約1.59人、つくば市は約1.42人、全国は約1.29人です。市内だけで見ると未婚男性の人数が多いため、男性の方は、市のイベントに加えて、県全体の会員から探すであイバや、全国の会員を紹介する相談所も候補に入れると、出会いの範囲が広がります。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月21日確認）。2020年10月1日時点の集計です。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。結婚を希望しているかどうかは含まれないため、実際に婚活をしている方の人数とは異なります。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>婚活イベント第1〜3回の参加者数・応募倍率・カップル成立数</strong>：市の公式ページと特設サイトに掲載がありません。</li>
              <li><strong>令和9年度の婚活イベントと結婚新生活支援の実施</strong>：2026年12月21日時点で市の案内は確認できませんでした。</li>
              <li><strong>結婚祝金と結婚新生活支援事業補助金の併用</strong>：両方を受けられるかどうかの記載は、それぞれの案内ページにありません。申請前に、こども政策課（電話029-826-1111）へご確認ください。</li>
              <li><strong>令和6年の婚姻件数</strong>：市の実施計画書には「564件」と「594件」の2つの記載があり、人口動態統計（確定数）の587件とも一致しません。本ページでは人口動態統計の値を使用しています。</li>
              <li><strong>残る10件の相談所の公式サイトの料金</strong>：公式サイトの掲載がない、または料金表を確認できなかったため、IBJの掲載料金で集計しています。</li>
              <li><strong>阿見町の相談所と、IBJ以外の連盟に加盟する相談所・独立系の相談所</strong>：件数と料金は集計していません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/tsukuba/" className={pill}>つくば市の婚活と結婚相談会</Link>
            <Link href="/knowledge/deaiba/" className={pill}>であイバの料金と入会条件</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/30s-deai/" className={pill}>30代の出会い</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

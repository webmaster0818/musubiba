import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記・集計（2026-12-19 確認）。
// ・2026-12-30 再集計（施主承認・IBJ は作業3だけ例外）：https://www.ibjapan.com/robots.txt を同日この Mac から取得し、/area/fukuoka/ 以下は Disallow に当たらないことを確認。
//   福岡市の一覧（?page=1〜4・相談所数73件）と区別の7ページ（中央区33〈2ページ〉・博多区20・東区3・城南区1・南区7・西区4・早良区5＝73件）、各相談所ページ73件を
//   Python urllib 既定UAで1件ずつ5.5秒あけて取得（403・429・確認画面なし）。料金プラン151（重複1を除き150）。定義・加算は下記12/19と同じ。
//   12/27 の取得データで12/19の定義を再現し（Vamos を加えると中央値447,700円・活動費232,500円・中央区456,500円が一致）、同じ判定で12/30分を集計。
//   元データ：~/.openclaw/workspace/kw-expansion/mu-su-bi-ba/raw/ibj-fukuoka-20261230.csv（相談所ごとの代表プラン・金額・取得日時）・-plans.csv（全プラン）
// ・IBJ 加盟相談所：IBJ「福岡県福岡市のおすすめ結婚相談所一覧」（相談所数74件）と区別の7ページ
//   （中央区34〈2ページ〉・博多区20・東区3・城南区1・南区7・西区4・早良区5。各区ページの「近くにある結婚相談所」欄は除外）、
//   各相談所ページ https://www.ibjapan.com/area/fukuoka/<id>/ の料金プラン欄（74件・154プラン、同一プランの重複掲載1件を除き153プラン）
//   活動費（1年）＝ 入会時初期費用（IBJ の表示は入会金＋登録料などの合計）＋ 月会費×12。年会費制（45425）は年会費100,000円を加算、
//     別記の登録費（13471：22,000円）・初回カウンセリング費（41500：55,000円）は初期費用に加算。
//   1年総額 ＝ 活動費（1年）＋ 成婚料（/knowledge/cost/ の「1年で成婚退会した場合の総額」と同じ定義）。お見合い料・オプション・更新料は含まない。
//   各相談所の代表値 ＝ 年齢・経歴（乗り換え・再挑戦）・申込経路などの条件がなく、お試し・モニター（期限つき）・平日来店・期間固定（6か月分）でもないプランのうち、
//     1年総額が最も低いもの。条件付きプランは別に集計。
//   元の行：ibj_ward_rows.csv（相談所の特定）・ibj_plans.csv（全プラン）・ibj_plans_calc.csv（加算後）・ibj_shop_summary.csv（代表値）。scripts/agg.py で再計算可。
//   公式料金表との照合：marrysure.com/course/（一致）・cano-tomorrow.com/price/（一致）・kk-bestpartner.jp/plan（IBJ の初期費用が月会費1か月分多い）
// ・全国22社の1年総額：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）
// ・福岡県出会い・結婚応援事業（ふく♥こい）：トップ（成婚組数722組〈2005年〜2026年11月30日〉、2026-12-10 事務局の年末年始休み12/29〜1/3）、
//   「どんなサポートをしてくれるの？」、「個別相談」（無料・事務局は福岡市中央区天神・委託先 株式会社アソウ・ヒューマニーセンター）、
//   「イベントQ&A」（メールマガジン・公式LINEの登録は無料、イベントは別に参加費）、「あかい糸めーる登録」（九州・山口地域、配信県を選択、熊本県は5月7日から新規受付停止）、
//   「市町村等における結婚支援の取組」（令和8年度の結婚新生活支援事業 実施市町村一覧に福岡市なし、1対1のセンター一覧に ふくおか出会いサポートセンターJUNOALL）
//   出会いイベント一覧（2026-12-19 表示の20件）の詳細ページ：pref_events.csv（福岡市内開催12件、参加費3,500〜5,300円）
// ・福岡県「福岡ふらっとカフェ」毎月開催！（2026年9月30日更新）：福岡会場 12月25日（金）19〜21時 JTBトラベルゲート天神、主に20〜30代程度、定員20名程度、参加費1,000円程度
// ・JUNOALL：センター一覧（ふくおか出会いサポートセンター：平成28年1月創立・博多区博多駅前2-5-8 ベルコモンズ博多10F・10〜18時・月火定休・NPO・費用 無料）、
//   入会申込・来所予約（20歳以上の独身・年齢上限なし、入会金不要、お見合い料・成婚報酬なし、必要書類、お見合い申込は月最大5名）、
//   トップ（利用料は全国どのセンターでも無料、活動会員3,786人・成婚者1,856人〈2026年12月現在〉。2026-12-26 再確認で3,744→3,786）、お知らせ（2026-12-12 年末年始の休所、マイページは通常どおり利用可）

const IBJ_CITY_URL = "https://www.ibjapan.com/area/fukuoka/fukuoka/";
const IBJ_SHOP = "https://www.ibjapan.com/area/fukuoka";
const MARRYSURE_URL = "https://marrysure.com/course/";
const CANO_URL = "https://cano-tomorrow.com/price/";
const BESTPARTNER_URL = "https://www.kk-bestpartner.jp/plan";
const OUEN = "https://kekkon-ouen.pref.fukuoka.lg.jp/fukuoka";
const PREF_TOP_URL = `${OUEN}/`;
const PREF_SUPPORT_URL = `${OUEN}/support/`;
const PREF_SODAN_URL = `${OUEN}/contents/sodan.php`;
const PREF_FAQ_URL = `${OUEN}/support/faq.php`;
const PREF_AREA_URL = `${OUEN}/contents/area.php`;
const PREF_EVENT_URL = `${OUEN}/event/`;
const AKAIITO_URL = "https://kekkon-ouen.pref.fukuoka.lg.jp/user/";
const FLATCAFE_URL = "https://www.pref.fukuoka.lg.jp/contents/flatcafe.html";
const JUNOALL_TOP_URL = "https://junoall.org/";
const JUNOALL_FACILITY_URL = "https://junoall.org/facility/";
const JUNOALL_RESERVE_URL = "https://junoall.org/reserve";

// 1年総額（成婚料込み）の分布：IBJ加盟 福岡市内73件の代表プラン（当サイト集計・2026-12-30）
const bands = [
  { label: "30万円未満", n: 2 },
  { label: "30万円以上35万円未満", n: 5 },
  { label: "35万円以上399,200円未満", n: 11 },
  { label: "399,200円以上45万円未満", n: 18 },
  { label: "45万円以上50万円未満", n: 20 },
  { label: "50万円以上", n: 17 },
];

// 区別（IBJの区ページ）。中央値・範囲は各相談所の代表プランの1年総額、活動費は初期費用＋月会費×12
const wards = [
  { ward: "中央区", n: 33, median: 462000, min: 313500, max: 609400, katsudo: 242000, under: 7 },
  { ward: "博多区", n: 20, median: 467500, min: 288200, max: 807400, katsudo: 242880, under: 4 },
  { ward: "東区", n: 3, median: 418000, min: 314600, max: 444400, katsudo: 168000, under: 1 },
  { ward: "南区", n: 7, median: 380600, min: 292400, max: 488400, katsudo: 190000, under: 4 },
  { ward: "城南区", n: 1, median: 488400, min: 488400, max: 488400, katsudo: 268400, under: 0 },
  { ward: "早良区", n: 5, median: 462000, min: 402200, max: 473000, katsudo: 242000, under: 0 },
  { ward: "西区", n: 4, median: 388200, min: 344000, max: 440000, katsudo: 207000, under: 2 },
];

// 1年総額が全国22社の中央値399,200円を下回る18件（区ごとにIBJの掲載順。料金の安い順ではありません）
// 2026-12-26：Vamos(01501) は IBJ 掲載終了（福岡県一覧へ転送）。2026-12-30 の再集計（73件）で表から外した。残る18件の金額は12/30の掲載と一致
// omiai: 数値＝1回あたりの円、0＝0円の掲載、null＝料金欄にお見合い料の行がない
const under = [
  { id: "06729", ward: "中央区", name: "結婚相談所 ラナスマイル（Lana smile）", plan: "アクティブコース", ini: 77000, mo: 9900, omiai: null, seikon: 198000 },
  { id: "40411", ward: "中央区", name: "カーノトゥモロー", plan: "カーノコース", ini: 82500, mo: 5500, omiai: 7700, seikon: 165000 },
  { id: "72958", ward: "中央区", name: "結婚相談所 ETERNAL WINGS 福岡", plan: "サポートプラン", ini: 71500, mo: 11000, omiai: 0, seikon: 187000 },
  { id: "99398", ward: "中央区", name: "SUI", plan: "SUIプラン", ini: 77000, mo: 7700, omiai: 0, seikon: 180000 },
  { id: "47223", ward: "中央区", name: "オフィス・アンQ", plan: "スタンダード", ini: 66000, mo: 5500, omiai: 5500, seikon: 220000 },
  { id: "87118", ward: "中央区", name: "縁橋〜ENBASHI〜", plan: "通常プラン", ini: 110000, mo: 5000, omiai: null, seikon: 220000 },
  { id: "93372", ward: "中央区", name: "Go！縁ガール(CoralComposition)", plan: "ライト", ini: 66000, mo: 5500, omiai: 11000, seikon: 220000 },
  { id: "91763", ward: "博多区", name: "結婚相談所福岡 ベストパートナー", plan: "スタンダードコース", ini: 82500, mo: 5500, omiai: 5500, seikon: 165000 },
  { id: "84439", ward: "博多区", name: "結婚相談所福岡 ナビレラ", plan: "スタンダード成婚プラン", ini: 77000, mo: 11000, omiai: 0, seikon: 187000 },
  { id: "91263", ward: "博多区", name: "マリーシュアブライダル", plan: "おまかせコース", ini: 44000, mo: 6600, omiai: 5500, seikon: 165000 },
  { id: "45425", ward: "博多区", name: "MA-REER SUPPORT", plan: "アクティブプラン（年会費100,000円）", ini: 199000, mo: 0, omiai: null, seikon: 200000 },
  { id: "03705", ward: "東区", name: "ドゥ・クール福岡", plan: "ライトプラン（お気軽セルフプラン）", ini: 55000, mo: 8800, omiai: 3300, seikon: 154000 },
  { id: "19349", ward: "南区", name: "あくあまりあーじゅ", plan: "セルフプラン", ini: 55000, mo: 8800, omiai: 0, seikon: 220000 },
  { id: "38011", ward: "南区", name: "CONFIDO", plan: "スタンダードプラン", ini: 55000, mo: 7700, omiai: 0, seikon: 145000 },
  { id: "15870", ward: "南区", name: "福岡の結婚相談所engage（エンゲージ）", plan: "スタンダードコース", ini: 88000, mo: 5500, omiai: 5500, seikon: 220000 },
  { id: "26836", ward: "南区", name: "縁つむぎ", plan: "24ヶ月コース", ini: 70000, mo: 10000, omiai: 0, seikon: 180000 },
  { id: "96162", ward: "西区", name: "DORIMADO（ドリマド）", plan: "スタンダードコース", ini: 77000, mo: 7700, omiai: 5500, seikon: 187000 },
  { id: "53177", ward: "西区", name: "福岡スピカ結婚相談所", plan: "基本プラン", ini: 50000, mo: 12000, omiai: null, seikon: 150000 },
];

export const metadata: Metadata = {
  title: "福岡の結婚相談所は安い所でいくら？福岡市73件の1年総額は288,200円から・中央値451,000円",
  description:
    "福岡市内のIBJ加盟相談所73件の公表料金を集計し、1年総額の中央値451,000円、全国22社の中央値399,200円を下回る18件、お見合い料の扱いを掲載。無料のJUNOALL、県の出会いイベントの参加費も公式情報で整理しています。",
  alternates: { canonical: "/knowledge/fukuoka-yasui/" },
};

const faqs = [
  {
    q: "福岡市の結婚相談所の料金は、1年でどのくらいかかりますか？",
    a: "IBJ公式サイトに掲載されている福岡市内の加盟相談所73件について、条件のないプランのうち最も安いものを当サイトで集計すると、入会時の初期費用と月会費12か月分の合計（活動費）の中央値は233,200円、成婚料の中央値は220,000円、両方を合わせた1年総額の中央値は451,000円でした（2026年12月30日確認）。1年総額の範囲は288,200円〜807,400円です。お見合い料やオプション費用は含んでいません。",
  },
  {
    q: "福岡で無料で利用できる結婚相談の窓口はありますか？",
    a: "博多駅前のNPO法人「ふくおか出会いサポートセンター」（JUNOALL）は、センター一覧で費用を「無料」と掲載しており、入会金・お見合い料・成婚報酬はかかりません。20歳以上の独身の方が対象で、入会時にセンターでの面談と、収入確認書類・独身証明書・写真付きの本人確認書類が必要です。また、福岡県出会い・結婚応援事業の事務局（福岡市中央区天神）では、出会いや交際、結婚に関する個別相談を無料で受け付けています。",
  },
  {
    q: "月会費が安い相談所を選べば、総額も安くなりますか？",
    a: "必ずしもそうとは限りません。当サイトの集計では、1年総額が399,200円を下回る18件のうち8件が、お見合い1回ごとに3,300円〜11,000円のお見合い料を掲載していました。例えばお見合い料5,500円の相談所で月2回お見合いをした場合、1年で132,000円が加わります。お見合いの回数の見込みと、お見合い料の有無を合わせて比較することをおすすめします。",
  },
  {
    q: "福岡県の婚活イベントの参加費はいくらですか？",
    a: "福岡県出会い・結婚応援事業のイベント一覧に2026年12月19日時点で表示されていた20件のうち、福岡市内で開かれる12件の参加費は3,500円〜5,300円でした。参加費は主催する企業・団体に支払います。県が主催する「福岡ふらっとカフェ」（福岡会場は天神で月1回程度開催）の参加費は1,000円程度です。イベント情報を受け取るメールマガジン「あかい糸めーる」と公式LINEの登録は無料です。",
  },
  {
    q: "福岡市に結婚新生活支援事業（結婚時の住居費などの補助）はありますか？",
    a: "福岡県の「市町村等における結婚支援の取組」のページに掲載されている、令和8年度に結婚新生活支援事業を実施している市町村の一覧（24市町村）には、福岡市は含まれていません（2026年12月19日確認）。対象となる市町村や要件は変わることがあるため、最新の状況は福岡市にご確認ください。",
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
  headline: "福岡で安い結婚相談所を探す前に：福岡市内73件の料金の集計と、無料・低額の公的な窓口",
  description:
    "福岡市内のIBJ加盟相談所73件の公表料金（初期費用・月会費・お見合い料・成婚料）の集計、JUNOALL・福岡県出会い・結婚応援事業の費用と現状を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-19",
  dateModified: "2026-12-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/fukuoka-yasui/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "福岡の結婚相談所の費用", item: "https://mu-su-bi-ba.com/knowledge/fukuoka-yasui/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const table = "w-full min-w-[560px] text-sm border border-[#E5DCCF]";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const num = (n: number) => n.toLocaleString("ja-JP");
const omiaiText = (v: number | null) => (v === null ? "記載なし" : v === 0 ? "0円" : `${num(v)}円/回`);

export default function KnowledgeFukuokaYasui() {
  const total = wards.reduce((s, w) => s + w.n, 0);
  const underCount = under.length;
  const paidOmiai = under.filter((u) => u.omiai !== null && u.omiai > 0).length;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "福岡の結婚相談所の費用" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          福岡で安い結婚相談所を探す前に：福岡市内73件の料金の集計と、無料・低額の公的な窓口
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月30日（IBJの福岡市の一覧と各相談所ページを同日に取得し直し、件数・中央値・分布・区別の値を再集計）。2026年12月19日（料金・制度・イベントは、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />福岡市内の民間の相談所は1年総額の中央値が451,000円で、無料の公的な窓口もあります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ公式サイトに掲載された福岡市内の加盟相談所<strong>{total}件</strong>の料金を集計すると、初期費用＋月会費12か月分の<strong>活動費は中央値233,200円</strong>、成婚料を加えた<strong>1年総額は中央値451,000円</strong>（288,200円〜807,400円）でした（2026年12月30日確認）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが料金を確認した全国22社の中央値399,200円を下回るのは<strong>{total}件中{underCount}件</strong>です。ただし、このうち{paidOmiai}件はお見合い1回ごとに料金がかかります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>博多駅前の<strong>ふくおか出会いサポートセンター（JUNOALL）は費用無料</strong>で、お見合い料・成婚報酬もかかりません。福岡県の出会いイベントの参加費は、福岡市内の開催分で<strong>3,500円〜5,300円</strong>でした。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>福岡市で利用できる婚活の場と費用の一覧</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場</th><th className={th}>費用</th><th className={th}>対象・条件</th><th className={th}>2026年12月19日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={JUNOALL_FACILITY_URL} {...ext}>ふくおか出会いサポートセンター</a><br />（JUNOALL・NPO法人、博多区）</td><td className={td}>無料（入会金・お見合い料・成婚報酬なし）</td><td className={td}>20歳以上の独身の方。来所面談と書類の提出が必要</td><td className={td}>受付中。年末年始は休所（マイページは利用可）</td></tr>
                  <tr className={tr}><td className={td}><a href={PREF_SODAN_URL} {...ext}>福岡県出会い・結婚応援事業の個別相談</a><br />（県の委託事業、中央区天神）</td><td className={td}>無料</td><td className={td}>出会い・交際・結婚について相談したい方</td><td className={td}>受付中。事務局は2026年12月29日〜2027年1月3日休み</td></tr>
                  <tr className={tr}><td className={td}><a href={PREF_EVENT_URL} {...ext}>県に登録した団体の出会いイベント</a></td><td className={td}>福岡市内開催の12件で3,500円〜5,300円</td><td className={td}>イベントごとの年齢条件あり</td><td className={td}>12月19日〜31日開催分を一覧に掲載</td></tr>
                  <tr className={tr}><td className={td}><a href={FLATCAFE_URL} {...ext}>福岡ふらっとカフェ</a>（福岡県）</td><td className={td}>1,000円程度</td><td className={td}>主に20〜30代程度の独身の方・各会場20名程度</td><td className={td}>福岡会場（天神）は12月25日の回が終了。次回の日程は県のページで確認</td></tr>
                  <tr className={tr}><td className={td}><a href={IBJ_CITY_URL} {...ext}>市内のIBJ加盟相談所</a>（民間・{total}件）</td><td className={td}>1年総額の中央値451,000円（288,200円〜807,400円・2026年12月30日確認）</td><td className={td}>各相談所の入会条件による</td><td className={td}>内訳は下の集計のとおり</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所<br />（当サイト実査22社）</td><td className={td}>1年総額の中央値399,200円（125,400円〜807,400円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも2026年12月19日確認）。民間の1年総額は、初期費用＋月会費12か月分＋成婚料で計算した当サイトの値で、お見合い料は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>福岡市内の結婚相談所73件の料金を集計しました</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで福岡市の加盟相談所を調べたところ、2026年12月30日時点で{total}件が掲載されていました。各相談所のページの料金プラン（計150プラン）から、次の2つの金額を当サイトで計算しました。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>活動費（1年）</strong>：入会時の初期費用（入会金・登録料など）＋月会費×12か月。年会費制のプランは年会費を、別に記載された登録費・初回カウンセリング費は初期費用に加えています。</li>
              <li><strong>1年総額</strong>：活動費（1年）＋成婚料。<Link href="/knowledge/cost/" className="text-[#A08447] underline">全国24社の集計</Link>と同じ「1年で成婚退会した場合」の金額です。</li>
            </ul>
            <p>
              お見合い料は回数によって変わるため、合計には含めず別に集計しました。相談所ごとの代表値には、年齢や他社からの乗り換えなどの条件がないプランのうち、1年総額が最も低いものを使っています。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目（73件の代表プラン）</th><th className={th}>中央値</th><th className={th}>最低〜最高</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>入会時の初期費用</td><td className={td}>88,000円</td><td className={td}>44,000円〜308,000円</td></tr>
                  <tr className={tr}><td className={td}>月会費</td><td className={td}>11,000円</td><td className={td}>0円（年会費制）〜20,790円</td></tr>
                  <tr className={tr}><td className={td}><strong>活動費（初期費用＋月会費×12）</strong></td><td className={td}><strong>233,200円</strong></td><td className={td}>123,200円〜532,400円</td></tr>
                  <tr className={tr}><td className={td}>成婚料（別欄）</td><td className={td}>220,000円</td><td className={td}>145,000円〜330,000円</td></tr>
                  <tr className={tr}><td className={td}><strong>1年総額（活動費＋成婚料）</strong></td><td className={td}><strong>451,000円</strong></td><td className={td}>288,200円〜807,400円</td></tr>
                  <tr className={tr}><td className={td}>お見合い料</td><td className={td} colSpan={2}>0円の掲載28件、有料14件（1回3,300円〜11,000円）、料金欄に記載なし31件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              成婚料は73件中43件が220,000円で、全体の6割近くを占めます。活動費が20万円未満の相談所は24件ありましたが、成婚料を加えると1年総額はおおむね30万円前後以上になります。安さを比べる際は、活動費と成婚料を分けて見ると、成婚しなかった場合と成婚した場合の両方の負担を把握しやすくなります。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">1年総額の分布と全国22社との比較</h3>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>1年総額（成婚料込み）</th><th className={th}>相談所の件数</th><th className={th}>割合</th></tr></thead>
                <tbody>
                  {bands.map((b) => (
                    <tr key={b.label} className={tr}><td className={td}>{b.label}</td><td className={td}>{b.n}件</td><td className={td}>{((b.n / total) * 100).toFixed(0)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              福岡市内{total}件の中央値451,000円は、全国22社の中央値399,200円より51,800円高く、399,200円を下回る相談所は{underCount}件（約{((underCount / total) * 100).toFixed(0)}%）でした。大手の店舗では、オーネット福岡店のスタンダードプランが599,280円、ツヴァイ福岡店のIBJプランが574,200円、サンマリエ福岡天神サロンのベーシックが609,400円（いずれもIBJの掲載料金からの計算値）です。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「福岡県福岡市のおすすめ結婚相談所一覧」</a>と区別の各ページ・各相談所ページ（2026年12月30日確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。全国24社は当サイトの<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>の実査値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>区別の件数と料金</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区</th><th className={th}>IBJ加盟の相談所</th><th className={th}>活動費の中央値</th><th className={th}>1年総額の中央値</th><th className={th}>1年総額の範囲</th><th className={th}>399,200円未満</th></tr></thead>
                <tbody>
                  {wards.map((w) => (
                    <tr key={w.ward} className={tr}><td className={td}>{w.ward}</td><td className={td}>{w.n}件</td><td className={td}>{num(w.katsudo)}円</td><td className={td}>{num(w.median)}円</td><td className={td}>{w.n === 1 ? "—" : `${num(w.min)}円〜${num(w.max)}円`}</td><td className={td}>{w.under}件</td></tr>
                  ))}
                  <tr className={tr}><td className={td}><strong>福岡市計</strong></td><td className={td}><strong>{total}件</strong></td><td className={td}>233,200円</td><td className={td}><strong>451,000円</strong></td><td className={td}>288,200円〜807,400円</td><td className={td}>{underCount}件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              天神のある中央区（33件）と博多駅のある博多区（20件）に全体の7割強が集まっています。1年総額の中央値は南区（380,600円）と西区（388,200円）が399,200円を下回りましたが、件数が4〜7件と少ないため、1件の料金で中央値が大きく動く点にご留意ください。城南区は1件のみです。
            </p>
            <p className={src}>出典：IBJの区別ページ（<a href={`${IBJ_CITY_URL}chuo/`} {...ext}>中央区</a>・<a href={`${IBJ_CITY_URL}hakata/`} {...ext}>博多区</a>ほか、2026年12月30日確認）。区は各区ページの掲載にもとづきます。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>1年総額が399,200円を下回る18件の料金</h2>
          <div className={body}>
            <p>
              全国22社の中央値を下回った{underCount}件の料金を、区ごとにIBJの掲載順で示します。料金の安い順の並びではなく、当サイトが特定の相談所をおすすめするものでもありません。サポート内容やお見合いの申込み上限はプランごとに異なるため、各相談所のページでご確認ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区</th><th className={th}>相談所・プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>お見合い料</th><th className={th}>活動費（1年）</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {under.map((u) => (
                    <tr key={u.id} className={tr}>
                      <td className={td}>{u.ward}</td>
                      <td className={td}>{"ended" in u && u.ended ? <>{u.name}（2026年12月26日時点でIBJの掲載は終了）</> : <a href={`${IBJ_SHOP}/${u.id}/`} {...ext}>{u.name}</a>}<br />{u.plan}</td>
                      <td className={td}>{num(u.ini)}円</td>
                      <td className={td}>{num(u.mo)}円</td>
                      <td className={td}>{omiaiText(u.omiai)}</td>
                      <td className={td}>{num(u.ini + u.mo * 12)}円</td>
                      <td className={td}>{num(u.seikon)}円</td>
                      <td className={td}>{num(u.ini + u.mo * 12 + u.seikon)}円</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              18件のうち、お見合い料が有料の相談所は{paidOmiai}件（1回3,300円〜11,000円）、0円の掲載は6件、料金欄にお見合い料の記載がないものは4件でした。お見合い料5,500円の相談所で月2回お見合いをした場合（当サイトの仮定）、1年で132,000円が加わり、活動費の差が逆転することもあります。月会費だけでなく、お見合いの回数の見込みを含めて比較することをおすすめします。
            </p>
            <p>
              2026年12月19日の集計では74件でしたが、12月26日に「結婚相談所Vamos(ヴァーモス)」のIBJの掲載が終了しました。本ページの件数・中央値などは、2026年12月30日に取得し直した73件で集計しています。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">条件付きのプラン</h3>
            <p>
              73件のうち34件は、20代向け・29歳以下向け・他社からの乗り換え向け・お試し期間などの条件付きプランも掲載していました。条件付きプランを含めると、1年総額が最も低いのは南区の縁つむぎの20代コース（244,000円：初期費用60,000円＋月会費7,000円×12＋成婚料100,000円）です。年齢や活動歴が条件に当てはまる方は、条件付きプランの有無も確認すると費用を抑えられる場合があります。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">公式サイトの料金表との照合</h3>
            <p>
              IBJの掲載ページには「料金情報は最新ではない可能性があります」と注記されています。そこで、料金表を公開している3件の公式サイトと照合しました。マリーシュアブライダル（入会金11,000円＋登録料33,000円、月会費6,600円、お見合い料5,500円、成婚料165,000円）とカーノトゥモロー（入会金41,250円＋登録料41,250円、月会費5,500円、お見合い料7,700円、成婚料165,000円）は、IBJの掲載と一致しました。結婚相談所福岡 ベストパートナーは、公式サイトの入会金33,000円＋登録料44,000円（計77,000円）に対し、IBJの初期費用は82,500円で、差額は各コースの月会費1か月分と一致しました。このように初期費用に初月の月会費を含めて掲載している相談所では、当サイトの計算が実際より月会費1か月分高くなります。
            </p>
            <p className={src}>出典：各相談所のIBJ掲載ページ（表内のリンク・2026年12月30日確認）、<a href={MARRYSURE_URL} {...ext}>マリーシュアブライダル「コース・料金」</a>・<a href={CANO_URL} {...ext}>カーノトゥモロー「料金プラン」</a>・<a href={BESTPARTNER_URL} {...ext}>結婚相談所福岡 ベストパートナー「コース・料金のご案内」</a>（いずれも2026年12月19日確認）。金額は税込です。MA-REER SUPPORTは年会費制のため、年会費100,000円を初期費用欄に含めて表示しています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>無料・低額で使える公的な窓口とイベント</h2>
          <div className={body}>
            <h3 className="text-base font-medium text-[#2C2C2C]">ふくおか出会いサポートセンター（JUNOALL）</h3>
            <p>
              福岡県の「市町村等における結婚支援の取組」のページでは、1対1のお見合いをセッティングするセンターの1つとして「ふくおか出会いサポートセンターJUNOALL（福岡市）」が掲載されています。JUNOALLのセンター一覧によると、同センターは平成28年1月の創立で、所在地は博多区博多駅前2-5-8 ベルコモンズ博多10F、開所時間は10時〜18時（月曜・火曜定休）、運営は特定非営利活動法人で、費用は「無料」です。
            </p>
            <p>
              入会の条件は20歳以上の独身の方で、年齢の上限はありません。入会時にはセンターで面談を受け、収入確認書類（源泉徴収票など）、独身証明書または個人事項証明書、写真付きの本人確認書類を提出します。JUNOALLのよくある質問では、すべてのセンターで入会金は不要、お見合い料や成婚報酬は全センターでかからないと案内されています（婚活パーティーやツアーは参加費がかかる場合があります）。マッチングシステムでのお見合いの申込みは1か月あたり最大5名で、お見合いは女性の所属センターで約45分、対面で行います。JUNOALL全体の活動会員数は3,786人、成婚者数（累計）は1,856人です（2026年12月現在。2026年12月26日確認）。
            </p>
            <p>
              2026年12月19日時点で、JUNOALLのお知らせに掲載されているのは年末年始の休所の案内（2026年12月12日付）で、休所中も検索やお見合いの調整などのマイページは通常どおり利用できるとされています。システムの停止に関するお知らせは掲載されていません。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">福岡県出会い・結婚応援事業（ふく♥こい）</h3>
            <p>
              福岡県は、県に登録した「出会い応援団体」（企業・団体）が開く出会いイベントの情報を、メールマガジン「九州・山口地域あかい糸めーる」と「ふく♥こい公式LINE」で配信しています。メールマガジンと公式LINEの登録は無料で（通信費は自己負担）、イベントに参加する場合は別に参加費がかかります。あかい糸めーるは、九州各県・山口県・沖縄県のうち配信を希望する県を選べます（熊本県は5月7日から新規受付を停止）。事務局（福岡市中央区天神2-8-41 福岡朝日会館）では、出会い探しや交際、結婚に関する個別相談を無料で受け付けており、電話・メールのほか面談にも対応しています。事業は株式会社アソウ・ヒューマニーセンターが県から委託を受けて実施しており、公式サイトでは当事業での成婚組数を722組（2005年〜2026年11月30日）と公表しています。
            </p>
            <p>
              2026年12月19日時点のお知らせは、事務局の年末年始の休み（2026年12月29日〜2027年1月3日）で、事業の停止に関するお知らせは掲載されていません。福岡県の事業は会員登録制のマッチングシステムではなく、イベント情報の配信と個別相談が中心です。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">福岡市内で開かれる出会いイベントの参加費</h3>
            <p>
              同事業のイベント一覧に2026年12月19日時点で表示されていた20件（12月19日〜31日開催）の詳細ページを確認したところ、福岡市内で開かれるのは12件で、参加費は3,500円〜5,300円（中央値4,500円）でした。参加費には食事や飲み物の代金が含まれる回が多く、年齢の条件は回ごとに異なります（22〜35歳、30〜49歳など）。県が主催する「福岡ふらっとカフェ」は県内4地域で月1回程度開かれており、福岡会場の12月の回は25日（金）19時〜21時にJTBトラベルゲート天神で開催されます。対象は主に20〜30代程度の独身の方、定員は各会場20名程度、参加費は1,000円程度です。
            </p>
            <p>
              なお、県のページに掲載されている令和8年度に結婚新生活支援事業（新居の住居費や引越費用の補助）を実施している24市町村の一覧に、福岡市は含まれていません。
            </p>
            <p className={src}>出典：JUNOALL<a href={JUNOALL_TOP_URL} {...ext}>トップ</a>・<a href={JUNOALL_FACILITY_URL} {...ext}>「センター一覧」</a>・<a href={JUNOALL_RESERVE_URL} {...ext}>「入会申込・来所予約」</a>、福岡県出会い・結婚応援事業<a href={PREF_TOP_URL} {...ext}>トップ</a>・<a href={PREF_SUPPORT_URL} {...ext}>「どんなサポートをしてくれるの？」</a>・<a href={PREF_SODAN_URL} {...ext}>「個別相談」</a>・<a href={PREF_FAQ_URL} {...ext}>「イベントQ&A」</a>・<a href={AKAIITO_URL} {...ext}>「あかい糸めーる登録」</a>・<a href={PREF_AREA_URL} {...ext}>「市町村等における結婚支援の取組」</a>・<a href={PREF_EVENT_URL} {...ext}>「出会いイベント情報」</a>と各イベントの詳細ページ、<a href={FLATCAFE_URL} {...ext}>福岡県「「福岡ふらっとカフェ」毎月開催！」（2026年9月30日更新）</a>（いずれも2026年12月19日確認）。参加費の範囲と中央値は当サイト集計です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>福岡市が独自に行う結婚支援</strong>：福岡県のページで結婚新生活支援事業の実施市町村に福岡市が含まれていないことは確認しましたが、市が独自に行う婚活イベントなどの有無は、市の公式サイトで網羅的に確認できていません。</li>
              <li><strong>県のイベント一覧の全件</strong>：一覧に表示されていた20件（12月19日〜31日開催）のみを確認しています。2027年1月以降の開催分は集計に含めていません。</li>
              <li><strong>73件すべての公式料金表</strong>：公式サイトと照合したのは3件（2026年12月19日）で、残りはIBJの掲載料金によります。お見合い料の記載がない31件の実際のお見合い料も確認できていません。入会前の無料相談で最新の料金をご確認ください。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。福岡県内の相談所の一覧は<Link href="/area/fukuoka/" className="text-[#A08447] underline">福岡の結婚相談所一覧</Link>に掲載しています。</li>
              <li><strong>JUNOALLの年末年始の休所日程</strong>：お知らせの本文に各センターの日付の記載が見当たらなかったため、日程はセンターにご確認ください。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/fukuoka/" className={pill}>福岡の結婚相談所一覧</Link>
            <Link href="/knowledge/kitakyushu/" className={pill}>北九州市の婚活支援</Link>
            <Link href="/knowledge/kurume/" className={pill}>久留米市の婚活</Link>
            <Link href="/knowledge/chikugo/" className={pill}>筑後市の婚活</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/cheap/" className={pill}>1年総額で比べる結婚相談所</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className={pill}>成婚料と退会後のこと</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体の婚活支援</Link>
            <Link href="/knowledge/fukuoka-40dai/" className={pill}>福岡の40代の婚活と相談所</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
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

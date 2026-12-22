import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-22 確認）。
// ・IBJ 加盟相談所：IBJ「千葉県市川市のおすすめ結婚相談所一覧」https://www.ibjapan.com/area/chiba/ichikawa/（9件・ページ送りなし）と
//   各相談所ページ https://www.ibjapan.com/area/chiba/<加盟番号>/ の料金プラン（9件・21プラン）・相談所情報（最寄り駅・オンライン面談・出張面談）。
//   1年総額 = 入会時の費用 + 月会費×12 + 成婚料。代表値は年齢などの条件がなく、短期を対象としないプランのうち最も低いもの。
//   公式と IBJ が違う所は公式の額：おせっかいsingle club（公式 341,000円／IBJ 300,000円）・ハートボイス（公式 432,000円／IBJ 444,000円。IBJの80,000円は初月会費込み）。
//   ゆい・ま・ラボの実践プラン（6か月）は短期のため除外し、探求プランを採用。
//   mariage reve は IBJ（100,000円・10,000円・200,000円）と IBJ記載の案内ページ（入会金30,000円・登録料100,000円・月会費10,000円、成婚料と税の記載なし）が一致せず、税込総額を確定できないため集計外。
//   中央値は8件の4番目と5番目の平均（418,000 + 432,000）÷ 2 = 425,000円。ibj_plans.csv・ibj_shop_summary.csv（scripts/ibjplans.py・shopsummary.py）
// ・公式の料金：akatsuki-konkatsu.jp・osekkai-single-club.com/plan・hasemado.com/konkatsu/・lesoleil-kekkon.com/plan・heartvoicekonkatu.jp/plan・yui-ma-labo.com/service-price・ichikawa-chiba.mypl.net/shop/00000373033/
// ・市川市「（R8年度）市川市新婚生活住まい応援補助金」（ページID 0004966・2026年6月8日更新）
// ・市川市「戸籍証明書・戸籍謄本」（0006405・2026年5月26日更新）／「オンライン申請について」（0003840・2026年12月17日更新）／郵送請求（0007781・2026年6月30日更新）
// ・広報いちかわ 令和8年度 4月4日号〜12月19日号の HTML 版（19号）を「婚活」「縁結び」「出会い」で検索：5月2日号 連載・9月19日号 インフォメーション・10月17日号
// ・市川市議会だより 平成29年5月13日号（0002157）／広報いちかわ 2016年6月4日号（あいステップ）
// ・千葉県「ちば縁むすび」（ページ番号890555・12月16日発表・12月18日更新）／「令和8年度 市町村の実施事業」（8月27日更新）
// ・東京都「TOKYO縁結び」（累計 約43,000人・令和8年12月15日時点）
// ・婚姻件数・離婚件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表。千葉県 2019=000031981468 / 2020=000032118491 / 2021=000032235732 / 2022=000040101485 / 2023=000040207078 / 2024=000040320340 / 2025=000040503604、
//   東京都（江戸川区）2019=000031981469 … 2025=000040503605。vital.csv（scripts/stats.py）
// ・未婚率：令和2年国勢調査 第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）。census.csv（scripts/stats.py）

const IBJ_CITY_URL = "https://www.ibjapan.com/area/chiba/ichikawa/";
const ibjShopUrl = (id: string) => `https://www.ibjapan.com/area/chiba/${id}/`;
const CITY = "https://www.city.ichikawa.lg.jp";
const NEWLIFE_URL = `${CITY}/page/4966.html`;
const KOSEKI_URL = `${CITY}/page/6405.html`;
const ONLINE_URL = `${CITY}/page/3840.html`;
const MAIL_URL = `${CITY}/page/7781.html`;
const KOHO_0502_URL = `${CITY}/site/kohoichikawa/61600.html`;
const KOHO_0919_URL = `${CITY}/site/kohoichikawa/73386.html`;
const KOHO_1017_URL = `${CITY}/site/kohoichikawa/80985.html`;
const KOHO_LIST_URL = `${CITY}/site/kohoichikawa/list125.html`;
const GIKAI_URL = `${CITY}/site/gikai/2157.html`;
const KOHO_2016_URL = `${CITY}/uploaded/attachment/21624.pdf`;
const PREF_ENMUSUBI_URL = "https://www.pref.chiba.lg.jp/kodowaka/press/2026/r8konnkatubosyu.html";
const PREF_R8_LIST_URL = "https://www.pref.chiba.lg.jp/kosodate/shoshikataisaku/r8sicyousonzigyou.html";
const TOKYO_AI_URL = "https://www.futari-story.metro.tokyo.lg.jp/ai-matching/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503604";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981468";
const VITAL_TOKYO_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503605";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 集計した8件の代表プラン。check は公式サイトとの照合結果
const shops = [
  { id: "13317", name: "マリッジサポート あかつき", plan: "シンプル婚活プラン", ini: 50000, mo: 7900, se: 100000, check: "公式と一致" },
  { id: "75774", name: "おせっかいsingle club", plan: "マーガレットプラン", ini: 55000, mo: 5500, se: 220000, check: "公式の額を採用" },
  { id: "54848", name: "ハセガワブライダルサロン", plan: "お手頃プラン", ini: 77000, mo: 11000, se: 187000, check: "公式と一致" },
  { id: "57272", name: "ル・ソレイユ", plan: "スタンダードプラン", ini: 66000, mo: 11000, se: 220000, check: "公式と一致" },
  { id: "99045", name: "ハートボイス", plan: "ベーシックプラン", ini: 68000, mo: 12000, se: 220000, check: "公式の額を採用" },
  { id: "31076", name: "縁日結び", plan: "縁結び", ini: 66000, mo: 12500, se: 220000, check: "IBJの掲載のみ" },
  { id: "30588", name: "Pfeil der Liebe", plan: "氣多プラン", ini: 99000, mo: 11000, se: 220000, check: "IBJの掲載のみ" },
  { id: "46324", name: "ゆい・ま・ラボ", plan: "探求プラン", ini: 120000, mo: 15000, se: 220000, check: "公式と一致" },
];

// IBJの各相談所ページの所在地・最寄り駅・面談方法
const places = [
  { area: "本八幡・八幡", id: "99045", name: "ハートボイス", access: "都営新宿線 本八幡駅 徒歩2分／JR総武線 本八幡駅 徒歩3分／京成八幡駅 徒歩5分", online: "可", visit: "可", closed: "不定休" },
  { area: "妙典・富浜", id: "75774", name: "おせっかいsingle club", access: "東京メトロ東西線 妙典駅 徒歩1分", online: "掲載なし", visit: "掲載なし", closed: "不定休" },
  { area: "妙典・富浜", id: "57272", name: "ル・ソレイユ", access: "東京メトロ東西線 妙典駅 徒歩7分", online: "可", visit: "可", closed: "月曜日" },
  { area: "南行徳", id: "54848", name: "ハセガワブライダルサロン", access: "東京メトロ東西線 南行徳駅 徒歩12分", online: "可", visit: "可", closed: "不定休" },
  { area: "大野町", id: "45531", name: "mariage reve", access: "JR武蔵野線 市川大野駅 徒歩10分", online: "掲載なし", visit: "掲載なし", closed: "不定休" },
  { area: "菅野", id: "31076", name: "縁日結び", access: "駅の掲載なし（菅野近辺）", online: "可", visit: "可", closed: "不定休" },
  { area: "菅野", id: "30588", name: "Pfeil der Liebe", access: "駅の掲載なし（菅野近辺）", online: "可", visit: "可", closed: "月〜金曜日" },
  { area: "鬼高", id: "13317", name: "マリッジサポート あかつき", access: "駅の掲載なし（鬼高近辺）", online: "可", visit: "掲載なし", closed: "不定休" },
  { area: "二俣", id: "46324", name: "ゆい・ま・ラボ", access: "駅の掲載なし（二俣近辺）", online: "可", visit: "可", closed: "火曜日" },
];

// 人口動態統計（確定数）中巻 総覧 第2表。婚姻件数（市川市は離婚件数も）
const trend = [
  { year: 2019, city: 3230, divorce: 774, funabashi: 3334, matsudo: 2393, urayasu: 927, edogawa: 3763, pref: 28649 },
  { year: 2020, city: 2739, divorce: 688, funabashi: 2888, matsudo: 2082, urayasu: 810, edogawa: 3167, pref: 24996 },
  { year: 2021, city: 2776, divorce: 676, funabashi: 2863, matsudo: 2058, urayasu: 760, edogawa: 3097, pref: 24234 },
  { year: 2022, city: 2943, divorce: 676, funabashi: 3046, matsudo: 2031, urayasu: 797, edogawa: 3230, pref: 24824 },
  { year: 2023, city: 2648, divorce: 774, funabashi: 2830, matsudo: 2038, urayasu: 817, edogawa: 3197, pref: 23251 },
  { year: 2024, city: 2906, divorce: 724, funabashi: 2932, matsudo: 2155, urayasu: 875, edogawa: 3318, pref: 24093 },
  { year: 2025, city: 3026, divorce: 683, funabashi: 3025, matsudo: 2096, urayasu: 904, edogawa: 3538, pref: 24539 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。市川市の未婚者数と未婚率（市／県／全国）
const census = [
  { age: "25〜29歳", cM: 11039, cF: 9641, rM: "74.1%", rF: "63.8%", kM: "74.1%", kF: "63.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 7308, cF: 5361, rM: "46.9%", rF: "35.5%", kM: "48.2%", kF: "35.2%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 5875, cF: 3808, rM: "35.7%", rF: "24.8%", kM: "35.9%", kF: "23.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 5354, cF: 3381, rM: "30.7%", rF: "20.5%", kM: "30.7%", kF: "19.1%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 5992, cF: 3448, rM: "29.5%", rF: "17.8%", kM: "28.9%", kF: "17.1%", jM: "27.2%", jF: "17.6%" },
];

// 25〜39歳の未婚者数（同じ表）と30〜34歳の未婚率
const neighbors = [
  { name: "市川市", m: 24222, f: 18810, rM: "46.9%", rF: "35.5%" },
  { name: "船橋市", m: 25077, f: 20223, rM: "44.8%", rF: "34.6%" },
  { name: "松戸市", m: 19525, f: 16070, rM: "46.9%", rF: "35.6%" },
  { name: "浦安市", m: 7318, f: 8407, rM: "47.5%", rF: "45.7%" },
  { name: "江戸川区", m: 28389, f: 22848, rM: "45.5%", rF: "34.1%" },
  { name: "千葉県", m: 245093, f: 185310, rM: "48.2%", rF: "35.2%" },
  { name: "全国", m: 4647708, f: 3614128, rM: "47.4%", rF: "35.2%" },
];

export const metadata: Metadata = {
  title: "市川市の婚活・結婚相談所｜市内9件の所在地と料金（1年総額の中央値425,000円）、新婚の家賃補助は月2万円",
  description:
    "市川市内のIBJ加盟相談所9件を本八幡・妙典・南行徳などの所在地別に整理し、成婚料込みの1年総額を集計しました（8件の中央値425,000円）。市の新婚補助、独身証明書の取り方、ちば縁むすびの参加条件、婚姻件数も公式情報で掲載しています。",
  alternates: { canonical: "/knowledge/ichikawa/" },
};

const faqs = [
  {
    q: "市川市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJ公式サイトに掲載されている市川市内の加盟相談所9件のうち、料金を確定できた8件について、入会時の費用＋月会費12か月分＋成婚料の1年総額を計算したところ、中央値は425,000円、範囲は244,800円〜520,000円でした。年齢などの条件がなく、短期を対象としないプランのうち最も低いものを各相談所の代表値としています。オプション費用は含みません（2026年12月22日確認）。",
  },
  {
    q: "市川駅や行徳駅の近くに結婚相談所はありますか？",
    a: "IBJ公式サイトでは、市川駅または行徳駅を最寄り駅として掲載している市内の加盟相談所は確認できませんでした。最寄り駅の掲載があるのは、本八幡駅1件、妙典駅2件、南行徳駅1件、市川大野駅1件です。残る4件は菅野・鬼高・二俣の町名までの掲載のため、面談場所は予約時にご確認ください（2026年12月22日確認）。",
  },
  {
    q: "市川市が主催する婚活イベントはありますか？",
    a: "2026年12月22日時点で、市が主催する現在募集中の婚活イベントは確認できませんでした。市は2016年に婚活支援事業「あいステップ」を始めましたが、現在の実施状況を示す案内は見つかりませんでした。令和8年度の広報いちかわには、「市川縁結びおばさん」が主催する婚活の催し（6月7日・11月1日）と、市川市社会福祉協議会のおおむね60歳以上向けの交流会（11月6日）が掲載されており、いずれも終了しています。",
  },
  {
    q: "市川市の新婚世帯向けの補助はいくらですか？",
    a: "市川市新婚生活住まい応援補助金は、敷金・礼金・仲介手数料に50,000円まで、賃料・共益費に月額20,000円まで（12か月）を補助します。令和8年1月1日〜令和9年3月31日に婚姻届またはパートナーシップ届出書が受理された、ともに39歳以下、所得の合算が600万円未満などの要件があります。申請期間は令和9年3月31日までで、予算額に達すると受付が終わります。住宅の購入費は対象に含まれていません。",
  },
  {
    q: "結婚相談所に提出する独身証明書は、市川市ではどのように取得しますか？",
    a: "市川市に本籍がある方本人が、窓口・郵送・オンラインのいずれかで請求できます。手数料は1通300円です。コンビニ交付と行政サービス端末は利用できません。オンライン申請には署名用電子証明書が搭載されたマイナンバーカードとスマートフォンなどが必要で、郵送料が別にかかります。本籍が市川市以外にある方は、本籍地の市区町村へ請求してください。",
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
  headline: "市川市の婚活と結婚相談所：市内9件の所在地と料金、新婚世帯の家賃補助、独身証明書の取り方、婚姻件数と未婚率",
  description:
    "市川市内のIBJ加盟相談所9件の所在地と料金の集計、市川市新婚生活住まい応援補助金、独身証明書の請求方法、千葉県「ちば縁むすび」の参加条件、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/ichikawa/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "市川市の婚活・結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/ichikawa/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const h3 = "text-base font-medium text-[#2C2C2C] pt-2";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const table = "w-full min-w-[560px] text-sm border border-[#E5DCCF]";
const wide = "w-full min-w-[760px] text-sm border border-[#E5DCCF]";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const dot = "text-[#A08447] shrink-0";

const num = (n: number) => n.toLocaleString("ja-JP");
const total = (s: { ini: number; mo: number; se: number }) => s.ini + s.mo * 12 + s.se;
const drop = (a: number, b: number) => (((a - b) / a) * 100).toFixed(1);

export default function KnowledgeIchikawa() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const median = (totals[3] + totals[4]) / 2;
  const below = totals.filter((t) => t < 399200).length;
  const first = trend[0];
  const prev = trend[trend.length - 2];
  const last = trend[trend.length - 1];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "市川市の婚活・結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          市川市の婚活と結婚相談所：市内9件の所在地と料金、新婚世帯の家賃補助、独身証明書の取り方、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月22日（料金・イベント・制度の内容は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />市川市の結婚相談所は東西線沿線・本八幡などに9件あり、1年総額の中央値は425,000円です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className={dot}>●</span><span>IBJ公式サイトに掲載されている市川市内の加盟相談所は<strong>9件</strong>です。最寄り駅の掲載があるのは、妙典駅2件、本八幡駅・南行徳駅・市川大野駅が各1件です。</span></li>
            <li className="flex gap-2"><span className={dot}>●</span><span>料金を確定できた8件の成婚料込みの1年総額は、<strong>中央値425,000円</strong>（244,800円〜520,000円）でした。</span></li>
            <li className="flex gap-2"><span className={dot}>●</span><span>市が主催する現在募集中の婚活イベントは確認できませんでした。結婚後の支援として、市は新婚世帯の<strong>家賃を月2万円まで（12か月）</strong>、初期費用を5万円まで補助しています。</span></li>
            <li className="flex gap-2"><span className={dot}>●</span><span>千葉県の「ちば縁むすび」の参画17市町に市川市は含まれていませんが、船橋市などに勤める方や、一部の回の女性は対象になります。都内に通勤・通学する方は<strong>TOKYO縁結び</strong>の入会条件を満たします。</span></li>
            <li className="flex gap-2"><span className={dot}>●</span><span>2025年の婚姻件数は3,026件で、県内では千葉市に次ぐ2番目です。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>市川市内の結婚相談所9件の所在地と面談方法</h2>
          <div className={body}>
            <p>IBJ（日本結婚相談所連盟を運営）の公式サイトに掲載されている市川市の加盟相談所を、所在地別に整理しました。</p>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>相談所</th><th className={th}>最寄り駅（IBJの掲載）</th><th className={th}>オンライン面談</th><th className={th}>出張面談</th><th className={th}>定休日</th></tr></thead>
                <tbody>
                  {places.map((p) => (
                    <tr key={p.id} className={tr}><td className={td}>{p.area}</td><td className={td}><a href={ibjShopUrl(p.id)} {...ext}>{p.name}</a></td><td className={td}>{p.access}</td><td className={td}>{p.online}</td><td className={td}>{p.visit}</td><td className={td}>{p.closed}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              東西線の沿線には妙典・南行徳の計3件があり、都営新宿線・JR総武線・京成本線の3路線が使えるのは本八幡のハートボイスです。市川駅または行徳駅を最寄り駅として掲載している相談所は確認できませんでした。菅野・鬼高・二俣の4件は町名までの掲載のため、面談場所は予約時にご確認ください。
            </p>
            <p>
              オンライン面談は9件中7件、出張面談は6件が対応しています。Pfeil der Liebeは月〜金曜日が定休日とされており、面談を希望する場合は土日の日程になります。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「千葉県市川市のおすすめ結婚相談所一覧」</a>と各相談所ページ（表内のリンク、2026年12月22日確認）。件数はIBJの加盟相談所のみです。他の連盟や独立系を含む県内の相談所は<Link href="/area/chiba/" className="underline">千葉県の結婚相談所一覧</Link>に掲載しています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市内の結婚相談所の料金：1年総額の中央値は425,000円</h2>
          <div className={body}>
            <p>
              1年間活動して成婚した場合の総額を「入会時の費用＋月会費×12か月＋成婚料」で計算しました。代表値は、年齢などの条件がなく、短期の活動を対象としないプランのうち、総額が最も低いものです。
            </p>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>プラン</th><th className={th}>入会時の費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th><th className={th}>公式との照合</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={td}><a href={ibjShopUrl(s.id)} {...ext}>{s.name}</a></td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{num(total(s))}円</td><td className={td}>{s.check}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              8件の中央値は{num(median)}円で、当サイトが料金を確認した24社のうち3項目をすべて公表している22社の中央値399,200円（<Link href="/knowledge/cost/" className="underline">料金の内訳</Link>）を25,800円上回ります。399,200円を下回るのは8件中{below}件です。成婚料は6件が220,000円で共通しており、総額の差は主に入会時の費用（50,000円〜120,000円）と月会費（5,500円〜15,000円）から生じています。
            </p>
            <h3 className={h3}>代表値から除いたプランと相談所</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>ゆい・ま・ラボの実践プラン</strong>：入会時55,000円・月13,000円・成婚料220,000円ですが、活動期間が6か月（延長は相談）のため除きました。</li>
              <li><strong>ル・ソレイユの20代応援プラン</strong>：20〜29歳が対象で、IBJの掲載額による1年総額は301,400円です。公式サイトには60〜70代向けで月会費6,600円の「シニア割プラン」も掲載されています。</li>
              <li><strong>mariage reve</strong>：IBJの掲載は初期費用100,000円・月会費10,000円・成婚料200,000円（1年総額420,000円）です。一方、IBJに記載された案内ページでは入会金30,000円・登録料100,000円・月会費10,000円とされ、成婚料と消費税の扱いの記載がありません。税込の総額を確定できないため集計から外しました。IBJの掲載額で含めた場合、9件の中央値は420,000円です。</li>
            </ul>
            <h3 className={h3}>公式サイトとIBJの掲載額が異なる相談所</h3>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>公式サイト</th><th className={th}>IBJの掲載</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href="https://www.osekkai-single-club.com/plan" {...ext}>おせっかいsingle club</a><br />マーガレットプラン</td><td className={td}>入会金33,000円＋登録料22,000円、月5,500円、成婚料220,000円（税込）</td><td className={td}>初期費用40,000円、月5,000円、成婚料200,000円</td></tr>
                  <tr className={tr}><td className={td}><a href="https://www.heartvoicekonkatu.jp/plan" {...ext}>ハートボイス</a><br />ベーシックプラン</td><td className={td}>入会費38,000円＋登録費30,000円、月12,000円、成婚料220,000円（税込）</td><td className={td}>初期費用80,000円（公式の説明では初月の月会費を含む入会時の支払額）、月12,000円、成婚料220,000円</td></tr>
                  <tr className={tr}><td className={td}><a href="https://hasemado.com/konkatsu/" {...ext}>ハセガワブライダルサロン</a><br />ラグジュアリープラン</td><td className={td}>入会金44,000円＋登録料55,000円、月27,500円、成婚料220,000円</td><td className={td}>初期費用99,000円、月55,000円、成婚料275,000円</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              IBJの各相談所ページには、消費税の扱いの記載がなく、「掲載している料金情報は最新ではない可能性があります」と注記されています。入会前に、税込の総額とオプション費用を書面でご確認ください。
            </p>
            <p className={src}>出典：IBJの各相談所ページ（表内のリンク）、公式サイトの料金ページ（<a href="https://akatsuki-konkatsu.jp/" {...ext}>あかつき</a>・<a href="https://www.osekkai-single-club.com/plan" {...ext}>おせっかいsingle club</a>・<a href="https://hasemado.com/konkatsu/" {...ext}>ハセガワブライダルサロン</a>・<a href="https://lesoleil-kekkon.com/plan" {...ext}>ル・ソレイユ</a>・<a href="https://www.heartvoicekonkatu.jp/plan" {...ext}>ハートボイス</a>・<a href="https://yui-ma-labo.com/service-price" {...ext}>ゆい・ま・ラボ</a>・<a href="https://ichikawa-chiba.mypl.net/shop/00000373033/" {...ext}>mariage reveの案内ページ</a>）。いずれも2026年12月22日確認。1年総額と中央値は当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市川市の婚活イベントと公的な出会いの場</h2>
          <div className={body}>
            <h3 className={h3}>市内の催し：令和8年度の広報に掲載された3件は終了しています</h3>
            <p>
              市川市は2016年に婚活支援事業「あいステップ」を始めました。当時の対象は25歳以上45歳以下の独身の方で、市内在住・在勤を問わず登録は無料でした。市議会だよりによると、平成28年度は登録者が約340名、イベントが計5回で、参加者の4割超でペアが成立しています。現在この事業を実施していることを示す案内は、市の公式サイトで確認できませんでした。
            </p>
            <p>
              令和8年度の「広報いちかわ」（4月4日号〜12月19日号のHTML版）を当サイトで調べたところ、独身の方の出会いを目的とした催しは次の3件でした。いずれも市の主催ではなく、すでに終了しています。
            </p>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日・会場</th><th className={th}>催し・主催</th><th className={th}>対象</th><th className={th}>費用</th><th className={th}>状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>2026年6月7日（日）<br />男女共同参画センター</td><td className={td}><a href={KOHO_0502_URL} {...ext}>楽しく婚活 市川で</a><br />市川縁結びおばさん（「市民の広場」欄に掲載）</td><td className={td}>49歳まで</td><td className={td}>1,000円</td><td className={td}>終了</td></tr>
                  <tr className={tr}><td className={td}>2026年11月1日（日）<br />男女共同参画センター</td><td className={td}><a href={KOHO_1017_URL} {...ext}>楽しく婚活</a><br />市川縁結びおばさん（「市民の広場」欄に掲載）</td><td className={td}>50歳までの男女</td><td className={td}>500円</td><td className={td}>終了</td></tr>
                  <tr className={tr}><td className={td}>2026年11月6日（金）<br />市川グランドホテル</td><td className={td}><a href={KOHO_0919_URL} {...ext}>リ・シングルパーティー</a><br />市川市社会福祉協議会</td><td className={td}>市内在住で独身の、おおむね60歳以上の方（抽選で男女各20人）</td><td className={td}>7,000円</td><td className={td}>終了（申込は10月16日まで）</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：<a href={KOHO_LIST_URL} {...ext}>広報いちかわ 令和8年度 HTML版</a>（5月2日号・9月19日号・10月17日号）、<a href={GIKAI_URL} {...ext}>いちかわ市議会だより 平成29年5月13日号</a>、<a href={KOHO_2016_URL} {...ext}>広報いちかわ 2016年6月4日号（PDF）</a>（いずれも2026年12月22日確認）。</p>

            <h3 className={h3}>千葉県「ちば縁むすび」：市川市は参画市町に含まれていません</h3>
            <p>
              千葉県は2026年12月16日、17市町と連携した婚活イベント「ちば縁むすび」の参加者募集を始めました。2027年2月に4回開かれ、参加費は男女とも各回3,000円です。市川市は参画していないため、市川市に住んでいることを理由に参加できる回は限られます。
            </p>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>エリア・開催日</th><th className={th}>会場</th><th className={th}>市川市民の参加</th><th className={th}>募集定員</th><th className={th}>募集締切</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>九十九里<br />2027年2月14日（日）14時〜17時</td><td className={td}>千葉市中央区（千葉みなと駅 徒歩7分）</td><td className={td}>女性は対象。男性は山武市・大網白里市・九十九里町・横芝光町に在勤の方</td><td className={td}>64名</td><td className={td}>2027年1月22日</td></tr>
                  <tr className={tr}><td className={td}>葛南・東葛飾<br />2027年2月19日（金）19時〜21時30分</td><td className={td}>鎌ケ谷市（新鎌ヶ谷駅 徒歩1分）</td><td className={td}>男女とも船橋市・習志野市・柏市・我孫子市・鎌ケ谷市・白井市に在勤の方</td><td className={td}>60名</td><td className={td}>2027年1月25日</td></tr>
                  <tr className={tr}><td className={td}>木更津・いすみ<br />2027年2月21日（日）14時〜17時</td><td className={td}>東京都中央区銀座（有楽町駅 徒歩4分）</td><td className={td}>県内の暮らしや地域との関わりに関心のある女性は対象。男性は木更津市・いすみ市に在勤の方</td><td className={td}>60名</td><td className={td}>2027年1月28日</td></tr>
                  <tr className={tr}><td className={td}>北総<br />2027年2月28日（日）14時〜17時</td><td className={td}>成田市（成田駅 徒歩2分）</td><td className={td}>男女とも銚子市・成田市・匝瑳市・多古町・東庄町に在勤の方</td><td className={td}>60名</td><td className={td}>2027年2月1日</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              対象年齢は25歳以上39歳以下の独身の方です（九十九里の女性は「男性と相応の年齢」と案内されています）。応募が多い場合は、在住・在勤地や年齢などをもとに参加者が決まります。2026年12月22日時点の公式ページに、募集の中止や停止の告知はありません。応募状況は公表されていません。
            </p>
            <p className={src}>出典：<a href={PREF_ENMUSUBI_URL} {...ext}>千葉県「千葉県広域連携婚活支援モデル事業『ちば縁むすび』の開催について」（2026年12月16日発表・12月18日更新）</a>（2026年12月22日確認）。</p>

            <h3 className={h3}>都内に通勤・通学する方は「TOKYO縁結び」の対象です</h3>
            <p>
              東京都のAIマッチングシステム「TOKYO縁結び」は、都内に在住・在勤・在学で、結婚を希望する18歳以上の独身の方が入会できます。登録料は11,000円（税込）で、活動開始日の翌月1日から2年間利用できます。累計入会申込数は約43,000人です（令和8年12月15日時点）。入会時には、次の節で説明する独身証明書のほか、年収を確認できる書類などが必要です。
            </p>
            <p className={src}>出典：<a href={TOKYO_AI_URL} {...ext}>東京都「TOKYO縁結び」</a>（2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市川市での独身証明書の取り方</h2>
          <div className={body}>
            <p>独身証明書は、結婚相談所や公的なマッチングシステムの入会時に提出を求められる書類です。市川市で請求できるのは、市川市に本籍がある方本人に限られます。</p>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>請求方法</th><th className={th}>手数料（1通）</th><th className={th}>必要なもの・注意点</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>窓口</td><td className={td}>300円</td><td className={td}>市の証明書発行窓口で請求。戸籍謄本・抄本の取り扱いは平日8時45分〜17時15分</td></tr>
                  <tr className={tr}><td className={td}><a href={MAIL_URL} {...ext}>郵送</a></td><td className={td}>300円（定額小為替）</td><td className={td}>申請書、本人確認書類のコピー、切手を貼った返信用封筒を、市川市役所市民課 郵送担当（〒272-8501 市川市八幡1-1-1）へ送付</td></tr>
                  <tr className={tr}><td className={td}><a href={ONLINE_URL} {...ext}>オンライン</a></td><td className={td}>300円＋郵送料</td><td className={td}>署名用電子証明書が搭載されたマイナンバーカード、対応スマートフォン、クレジットカードまたはPayPay。審査後の支払案内メールの送信日を含む7日以内に決済</td></tr>
                  <tr className={tr}><td className={td}>コンビニ・行政サービス端末</td><td className={td}>—</td><td className={td}>利用できません</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              オンライン申請では、開庁日の10時までに受け付けた申請が当日に審査され、開庁日の12時までに支払いが完了したものはその日の夕方に発送されます。土日祝日と年末年始は処理が行われません。発送先は原則として住民登録地です。
            </p>
            <p>
              提出先によって証明書の有効期間が定められている場合があります。市内のハートボイスは、3か月以内に発行された独身証明書を求めています。早く取りすぎず、入会の日程が決まってから請求すると取り直しを避けられます。入会までの手順は<Link href="/knowledge/flow/" className="underline">結婚相談所の流れ</Link>で説明しています。
            </p>
            <p className={src}>出典：<a href={KOSEKI_URL} {...ext}>市川市「戸籍証明書・戸籍謄本」（2026年5月26日更新）</a>、<a href={ONLINE_URL} {...ext}>「住民票・戸籍謄抄本等のオンライン申請について」（2026年12月17日更新）</a>、<a href={MAIL_URL} {...ext}>郵送請求の案内（2026年6月30日更新）</a>、<a href="https://www.heartvoicekonkatu.jp/plan1" {...ext}>ハートボイス「ベーシックプラン」</a>（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市川市新婚生活住まい応援補助金：家賃は月2万円まで、初期費用は5万円まで</h2>
          <div className={body}>
            <p>市川市は、国の地域少子化対策重点推進交付金を活用した県内市町村事業の一つとして、賃貸住宅に住む新婚世帯の住居費を補助しています。</p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>令和8年度の内容（2026年12月22日確認）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>補助額</td><td className={td}>敷金・礼金・仲介手数料：50,000円まで（新規賃借のみ）<br />賃料・共益費：月額20,000円まで、12か月</td></tr>
                  <tr className={tr}><td className={td}>対象世帯</td><td className={td}>令和8年1月1日〜令和9年3月31日に、婚姻届またはパートナーシップ届出書が受理された夫婦・カップル。届出日にともに39歳以下</td></tr>
                  <tr className={tr}><td className={td}>所得</td><td className={td}>最新の課税証明書による合算額が600万円未満（返済中の奨学金は年間返済額を控除）</td></tr>
                  <tr className={tr}><td className={td}>住宅</td><td className={td}>結婚を機に新たに借りる住宅（令和8年4月1日以降に契約）、または継続して住んでいる市内の賃貸住宅。二人の入居と住民登録が必要</td></tr>
                  <tr className={tr}><td className={td}>講座</td><td className={td}>ライフデザイン支援講座かプレコンセプションケアに関する講座を、二人とも受講（市が指定する動画の視聴でも可）</td></tr>
                  <tr className={tr}><td className={td}>申請期間</td><td className={td}>令和8年6月12日〜令和9年3月31日（必着、オンラインは同日23時59分まで）。予算額に達し次第終了</td></tr>
                  <tr className={tr}><td className={td}>問い合わせ先</td><td className={td}>こども家庭施策課 047-711-0677</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              新規賃借で両方の上限まで受けた場合、合計は50,000円＋20,000円×12か月＝290,000円です。ただし、勤務先の住居手当は支出額から差し引いて計算されます。また、現在申請できるのは令和8年度中に支払った費用に限られ、令和9年度以降については「当該年度の予算の議決後にお知らせいたします」と案内されています。
            </p>
            <p>
              初期費用と家賃は別々に申し込みます。市は、審査から支払いまで2か月以上かかる場合があると案内しています。補助の対象は賃貸住宅の住居費で、住宅の購入費と引越し費用は対象の住居費に挙げられていません。隣接する松戸市の補助は住宅購入費や引越し費用も対象としており、内容が異なります（<Link href="/knowledge/matsudo/" className="underline">松戸市の婚活と新婚補助</Link>）。
            </p>
            <p className={src}>出典：<a href={NEWLIFE_URL} {...ext}>市川市「（R8年度）市川市新婚生活住まい応援補助金」（2026年6月8日更新）</a>、<a href={PREF_R8_LIST_URL} {...ext}>千葉県「令和8年度 地域少子化対策重点推進交付金」市町村の実施事業（2026年8月27日更新）</a>（いずれも2026年12月22日確認）。合計額は当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市川市の婚姻件数の推移と近隣との比較</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>市川市の婚姻</th><th className={th}>市川市の離婚</th><th className={th}>船橋市の婚姻</th><th className={th}>松戸市の婚姻</th><th className={th}>浦安市の婚姻</th><th className={th}>江戸川区の婚姻</th><th className={th}>千葉県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.funabashi)}件</td><td className={td}>{num(t.matsudo)}件</td><td className={td}>{num(t.urayasu)}件</td><td className={td}>{num(t.edogawa)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              市川市の2025年の婚姻件数は{num(last.city)}件で、前年の{num(prev.city)}件から約4.1%増え、2020年以降で最も多くなりました。2019年から2024年までは毎年、船橋市が市川市を上回っていましたが、2025年は市川市が1件差で上回り、県内の市では千葉市（4,025件）に次ぐ2番目です。
            </p>
            <p>
              2019年と比べると約{drop(first.city, last.city)}%の減少で、千葉県全体（約{drop(first.pref, last.pref)}%減）、松戸市（約{drop(first.matsudo, last.matsudo)}%減）、船橋市（約{drop(first.funabashi, last.funabashi)}%減）より減り方は小さくなっています。浦安市は約{drop(first.urayasu, last.urayasu)}%減、江戸川区は約{drop(first.edogawa, last.edogawa)}%減でした。婚姻件数は届出の件数で、人口規模や転出入の影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（千葉県 <a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年、東京都 <a href={VITAL_TOKYO_URL} {...ext}>2025年</a>ほか各年。e-Stat、2026年12月22日確認）。増減率・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市川市の未婚率と未婚者の男女比</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>市の未婚男性</th><th className={th}>市の未婚女性</th><th className={th}>女性1人に対する男性</th><th className={th}>男性の未婚率<br />市／県／全国</th><th className={th}>女性の未婚率<br />市／県／全国</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.cM)}人</td><td className={td}>{num(c.cF)}人</td><td className={td}>約{(c.cM / c.cF).toFixed(2)}人</td><td className={td}>{c.rM}／{c.kM}／{c.jM}</td><td className={td}>{c.rF}／{c.kF}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              市川市の女性の未婚率は、25〜49歳のすべての年代で千葉県と全国の値を上回っています。未婚者の人数はどの年代でも男性が多く、女性1人に対する男性の人数は25〜29歳の約1.15人から45〜49歳の約1.74人へ、年代が上がるほど増えます。
            </p>
            <h3 className={h3}>25〜39歳の未婚者を近隣と比べると、浦安市だけ女性の方が多くなっています</h3>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>未婚男性（25〜39歳）</th><th className={th}>未婚女性（25〜39歳）</th><th className={th}>女性1人に対する男性</th><th className={th}>30〜34歳の未婚率<br />男性／女性</th></tr></thead>
                <tbody>
                  {neighbors.map((n) => (
                    <tr key={n.name} className={tr}><td className={td}>{n.name}</td><td className={td}>{num(n.m)}人</td><td className={td}>{num(n.f)}人</td><td className={td}>約{(n.m / n.f).toFixed(2)}人</td><td className={td}>{n.rM}／{n.rF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              市川市の25〜39歳は女性1人に対して男性が約1.29人で、全国とほぼ同じ比率です。船橋市・松戸市・江戸川区はこれよりやや低く、浦安市は約0.87人と、女性の未婚者が男性を上回ります。市川市の男性は、隣接する浦安市などの市外もお相手探しの範囲に含めると、同年代の未婚女性の対象が広がります。
            </p>
            <p>
              市川市では、配偶関係が「不詳」の人の割合が25〜29歳の男性で約17.1%（全国は約10.3%）と高く、不詳を除いて計算した未婚率は実際の値と差がある可能性があります。また、2020年10月時点の集計で、結婚の希望の有無は含まれないため、婚活をしている方の男女比とは異なります。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月22日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>市が主催する現在の婚活イベントと「あいステップ」の実施状況</strong>：市の公式サイト、令和8年度の広報、Web検索で確認しましたが、現在の実施や終了を示す案内は見つかりませんでした。</li>
              <li><strong>市川縁結びおばさん・社会福祉協議会の催しの次回日程</strong>：広報いちかわの12月19日号までに掲載はありませんでした。</li>
              <li><strong>新婚生活住まい応援補助金の予算の執行状況と令和9年度の内容</strong>：市の公式ページに受付済みの割合の記載はありません。申請前に、受付が続いているかをこども家庭施策課にご確認ください。</li>
              <li><strong>縁日結び・Pfeil der Liebeの公式サイトの料金表</strong>：縁日結びはIBJに記載されたURLが表示されず、Pfeil der LiebeはIBJにURLの掲載がないため、IBJの掲載額で集計しています。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：料金の集計には含めていません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/chiba/" className={pill}>千葉の結婚相談所</Link>
            <Link href="/knowledge/urayasu/" className={pill}>浦安市の結婚相談所</Link>
            <Link href="/knowledge/matsudo/" className={pill}>松戸市の婚活</Link>
            <Link href="/knowledge/katsushika/" className={pill}>葛飾区の婚活</Link>
            <Link href="/knowledge/chiba-station/" className={pill}>千葉駅周辺の結婚相談所</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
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

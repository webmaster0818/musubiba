import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-20 確認）。
// ・IBJ 加盟相談所：IBJ「神奈川県海老名市のおすすめ結婚相談所一覧」https://www.ibjapan.com/area/kanagawa/ebina/（相談所数7件、1ページ）と
//   各相談所ページ https://www.ibjapan.com/area/kanagawa/<加盟番号>/ の料金プラン（7件・14プラン）。
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（成婚料込み。お見合い料・オプション・更新料は含まない。兄弟ページ fujisawa・kawasaki・nerima と同じ定義）。
//   各相談所の代表値は「プラン名に年代・家族構成・性別の条件が書かれていないプラン」のうち1年総額が最も低いもの
//   （条件語：U29・20代・30代・40代・20歳・29歳・Z世代・シングル・男性コース・女性コース・限定。全プランが条件つきの相談所は掲載1番目のプラン）。
//   元の行：ibj_plans.csv（全14プラン）・ibj_shop_summary.csv（代表値）。scripts/ibjplans.py・agg.py
// ・近隣市の比較：IBJ 厚木市・座間市・大和市の市ページの「相談所数」（綾瀬市は市ページが404）。neighbor_compare.csv（scripts/neighbors.py）
// ・婚姻件数・離婚件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（14神奈川県）e-Stat 各年CSV（fileKind=1）
//   2019=000031981470 / 2020=000032118493 / 2021=000032235734 / 2022=000040101487 / 2023=000040207080 / 2024=000040320342 / 2025=000040503606
//   元の行：vital_rows.csv（scripts/vital.py）。増減率・順位は当サイト算出。
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出（census_rows.csv・census_calc.csv）
// ・海老名市：サイト内検索（ebina.ficsc.jp）「婚活」13件（2012〜2017年の広報・会議録）・「結婚新生活」0件・「結婚支援」0件、
//   「平成29年度第6回海老名市総合計画審議会 会議結果」（平成30年3月20日）https://www.city.ebina.kanagawa.jp/_res/projects/default_project/_page_/001/004/432/h29-6-kaigi-kekka.pdf
// ・神奈川県「恋カナ！プロジェクト」トップ（2026年12月17日のお知らせ）・婚活イベント情報・令和8年度第9回（海老名、2026年11月15日）・第13〜15回・
//   結婚祝い金・市町村の結婚支援情報（出会いのイベント＝相模原市・三浦市・秦野市・厚木市／新婚世帯等への経済的補助事業＝13市町村、海老名市なし）・
//   厚木市「ATSUGI 婚活ツアー」2件（県サイトの掲載ページ）
// ・大手の店舗：オーネット公式「店舗一覧」（神奈川県は横浜店）、パートナーエージェント公式トップの店舗一覧（神奈川県は横浜店）
// ・民間22社の1年総額：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const IBJ_CITY_URL = "https://www.ibjapan.com/area/kanagawa/ebina/";
const ibjShopUrl = (id: string) => `https://www.ibjapan.com/area/kanagawa/${id}/`;
const IBJ_ATSUGI_URL = "https://www.ibjapan.com/area/kanagawa/atsugi/";
const IBJ_ZAMA_URL = "https://www.ibjapan.com/area/kanagawa/zama/";
const IBJ_YAMATO_URL = "https://www.ibjapan.com/area/kanagawa/yamato/";
const CITY_SEARCH_URL = "https://ebina.ficsc.jp/ebina/search.htm?syn=on&_ps=20&key=%E5%A9%9A%E6%B4%BB&sort=new";
const SHINGIKAI_URL = "https://www.city.ebina.kanagawa.jp/_res/projects/default_project/_page_/001/004/432/h29-6-kaigi-kekka.pdf";
const KOIKANA = "https://www.pref.kanagawa.jp/osirase/0214/koikana";
const KOIKANA_URL = `${KOIKANA}/index.html`;
const KOIKANA_EVENT_URL = `${KOIKANA}/event/`;
const EV09_URL = `${KOIKANA}/event/detail_2026_09.html`;
const EV13_URL = `${KOIKANA}/event/detail_2026_13.html`;
const EV14_URL = `${KOIKANA}/event/detail_2026_14.html`;
const EV15_URL = `${KOIKANA}/event/detail_2026_15.html`;
const OIWAI_URL = `${KOIKANA}/oiwaikin/`;
const SUPPORT_URL = `${KOIKANA}/support/index.html`;
const SUBSIDY_LIST_URL = `${KOIKANA}/support/list02.html`;
const ATSUGI_TOUR_URL = `${KOIKANA}/support/atsugi_event_2026_02.html`;
const ONET_BRANCH_URL = "https://onet.co.jp/branch/";
const PA_URL = "https://www.p-a.jp/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503606";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981470";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJ掲載の海老名市内7件。各相談所の代表プラン（上記の規則）。omiai は IBJ 掲載のお見合い料（"" は掲載なし）
const shops = [
  { id: "25353", name: "結婚相談所 sakura愛", area: "河原口付近", plan: "スタンダードプラン", ini: 55000, mo: 11000, se: 180000, omiai: "" },
  { id: "98553", name: "結婚相談所 はなこい", area: "海老名駅 徒歩6分", plan: "スタンダードプラン", ini: 60500, mo: 11000, se: 220000, omiai: "" },
  { id: "68620", name: "LOVE CHARM", area: "大谷北付近", plan: "スタンダードプラン", ini: 66000, mo: 13500, se: 220000, omiai: "" },
  { id: "14114", name: "粋人館 Destino", area: "中央付近", plan: "スタンダードプラン", ini: 110000, mo: 11000, se: 220000, omiai: "" },
  { id: "92198", name: "婚活サロンエターナルブリッジ結婚相談所", area: "海老名駅 徒歩5分", plan: "30代婚活プラン ※", ini: 70000, mo: 15000, se: 220000, omiai: "0円" },
  { id: "24323", name: "結婚相談所 明日への扉", area: "望地付近", plan: "スタンダードプラン", ini: 110000, mo: 12000, se: 240000, omiai: "" },
  { id: "20222", name: "スワンズブライダル", area: "海老名駅 徒歩8分", plan: "スワンズ", ini: 154000, mo: 11000, se: 330000, omiai: "11,000円" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（14神奈川県）
const trend = [
  { year: 2019, city: 706, divorce: 210, atsugi: 996, zama: 634, yamato: 1345, pref: 45922 },
  { year: 2020, city: 635, divorce: 178, atsugi: 836, zama: 511, yamato: 1233, pref: 39641 },
  { year: 2021, city: 642, divorce: 176, atsugi: 813, zama: 498, yamato: 1199, pref: 38664 },
  { year: 2022, city: 614, divorce: 187, atsugi: 836, zama: 535, yamato: 1305, pref: 40191 },
  { year: 2023, city: 612, divorce: 195, atsugi: 806, zama: 448, yamato: 1121, pref: 38176 },
  { year: 2024, city: 615, divorce: 190, atsugi: 801, zama: 496, yamato: 1226, pref: 39586 },
  { year: 2025, city: 604, divorce: 172, atsugi: 770, zama: 508, yamato: 1226, pref: 40263 },
];

// 近隣4市の比較（neighbor_compare.csv）。ibj＝IBJ市ページの相談所数（2026-12-20）、m/f＝令和2年国勢調査の25〜39歳の未婚者数、f3034＝30〜34歳女性の未婚率
const neighbors = [
  { city: "海老名市", ibj: 7, url: IBJ_CITY_URL, mar19: 706, mar25: 604, m: 5577, f: 3768, f3034: "27.8%", m3034: "45.1%" },
  { city: "厚木市", ibj: 6, url: IBJ_ATSUGI_URL, mar19: 996, mar25: 770, m: 10089, f: 5911, f3034: "34.6%", m3034: "55.5%" },
  { city: "大和市", ibj: 5, url: IBJ_YAMATO_URL, mar19: 1345, mar25: 1226, m: 8711, f: 6923, f3034: "32.6%", m3034: "43.9%" },
  { city: "座間市", ibj: 4, url: IBJ_ZAMA_URL, mar19: 634, mar25: 508, m: 4970, f: 3717, f3034: "35.3%", m3034: "48.1%" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は海老名市の未婚者数、率は配偶関係不詳を除いて算出
const census = [
  { age: "25〜29歳", cM: 2422, cF: 1911, rM: "72.0%", rF: "59.6%", kM: "75.8%", kF: "65.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 1730, cF: 1001, rM: "45.1%", rF: "27.8%", kM: "48.6%", kF: "35.7%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 1425, cF: 856, rM: "33.1%", rF: "20.7%", kM: "34.9%", kF: "23.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 1430, cF: 772, rM: "29.1%", rF: "16.6%", kM: "29.1%", kF: "18.6%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 1645, cF: 877, rM: "28.4%", rF: "15.7%", kM: "28.1%", kF: "17.0%", jM: "27.2%", jF: "17.6%" },
];

export const metadata: Metadata = {
  title: "海老名の婚活｜市内の結婚相談所7件の1年総額は中央値462,000円、県の婚活イベントと市の支援の現状",
  description:
    "海老名市内のIBJ加盟相談所7件の公表料金から成婚料込みの1年総額を計算し、中央値462,000円を算出しました。近隣3市との比較、市の結婚支援の有無、県の恋カナ！イベント、婚姻件数と未婚率も公式情報で掲載しています。",
  alternates: { canonical: "/knowledge/ebina/" },
};

const faqs = [
  {
    q: "海老名市が運営する結婚相談所や婚活イベントはありますか？",
    a: "2026年12月20日に海老名市の公式サイトを検索した範囲では、市が運営する結婚相談所や、現在募集中の市主催の婚活イベントは見当たりませんでした。サイト内検索で「婚活」に該当した13件は、いずれも2012〜2017年の広報紙と会議録です。市の総合計画審議会の会議結果（平成30年3月）には、平成28年度に海老名市・座間市・綾瀬市の3市合同で婚活セミナーを全3回開いたことが記録されています。",
  },
  {
    q: "海老名市に新婚世帯向けの補助金（結婚新生活支援事業）はありますか？",
    a: "神奈川県の恋カナ！サイトが掲載する「新婚世帯等への経済的補助事業」の実施13市町村（相模原市・横須賀市・三浦市・秦野市など）に、海老名市は含まれていません。海老名市の公式サイトでも「結婚新生活」「結婚支援」の検索結果は0件で、該当する事業は確認できませんでした（2026年12月20日確認）。制度は年度ごとに変わるため、新居の契約前に市の窓口でもご確認ください。",
  },
  {
    q: "海老名市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJ公式サイトに掲載されている海老名市内の加盟相談所7件について、条件のないプランのうち最も安いものの1年総額（入会時初期費用＋月会費12か月分＋成婚料）を当サイトで計算したところ、中央値は462,000円、範囲は367,000円〜616,000円でした。当サイトが料金を確認した全国22社の中央値399,200円を下回ったのは7件中1件です。お見合い料やオプション費用は含んでいません。",
  },
  {
    q: "海老名市で県の婚活イベントは開かれていますか？",
    a: "神奈川県の恋カナ！プロジェクトは、令和8年度第9回を2026年11月15日に海老名駅から徒歩1分のロマンスカーミュージアムで開きました（男女各50名、参加費2,200円、23〜39歳）。この回は終了しています。2026年12月20日時点では逗子市・二宮町・川崎市の3回を募集しており、開催地にかかわらず神奈川県在住の方が申し込めます。",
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
  headline: "海老名市の婚活の場と費用：市内の結婚相談所7件の料金、近隣市との比較、市と県の結婚支援、婚姻件数と未婚率",
  description:
    "海老名市内のIBJ加盟相談所7件の料金の集計、厚木市・大和市・座間市との比較、市の結婚支援の現状、恋カナ！プロジェクトの海老名での開催、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/ebina/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "海老名市の婚活", item: "https://mu-su-bi-ba.com/knowledge/ebina/" },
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
const total = (s: { ini: number; mo: number; se: number }) => s.ini + s.mo * 12 + s.se;
const rate = (a: number, b: number) => (((b - a) / a) * 100).toFixed(1);

export default function KnowledgeEbina() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const median = totals[Math.floor(totals.length / 2)];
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
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "海老名市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          海老名市の婚活の場と費用：市内の結婚相談所7件の料金、近隣市との比較、市と県の結婚支援、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月20日（料金・イベント・制度の有無は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />海老名市の婚活は、駅周辺の民間の結婚相談所と神奈川県の婚活イベントが中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ公式サイトに掲載されている海老名市内の加盟相談所は<strong>7件</strong>で、成婚料込みの1年総額は<strong>中央値462,000円</strong>（367,000円〜616,000円）でした。厚木市（6件）・大和市（5件）・座間市（4件）より多く、25〜39歳の未婚者1万人あたりでは近隣3市の約1.6〜2.3倍です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市が運営する結婚相談所・婚活イベントと、<strong>新婚世帯向けの補助（結婚新生活支援事業）は、当サイトが確認した範囲では海老名市にありません</strong>。市の婚活事業の記録は、平成28年度に座間市・綾瀬市と合同で開いた婚活セミナー（全3回）が最後です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の恋カナ！プロジェクトは<strong>2026年11月15日にロマンスカーミュージアムで婚活イベント（男女各50名）</strong>を開きました。この回は終了しており、現在は逗子・二宮・川崎の回を募集しています。隣の厚木市の婚活ツアーは、女性であれば市外在住でも申し込めますが、2027年1月24日の回の募集は2026年12月22日に終了しました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>海老名市の婚姻件数は2025年に604件で、2019年から約14.4%減りました。30〜34歳女性の未婚率は27.8%で、県（35.7%）を大きく下回ります。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>海老名市にお住まいの方が利用できる婚活の場</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場</th><th className={th}>費用</th><th className={th}>対象</th><th className={th}>2026年12月20日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={IBJ_CITY_URL} {...ext}>市内のIBJ加盟相談所</a><br />（民間・7件）</td><td className={td}>1年総額の中央値 462,000円（367,000円〜616,000円）</td><td className={td}>各相談所の入会条件による</td><td className={td}>相談所ごとの料金は下の表のとおり</td></tr>
                  <tr className={tr}><td className={td}><a href={KOIKANA_EVENT_URL} {...ext}>恋カナ！婚活イベント</a><br />（神奈川県主催）</td><td className={td}>1回 3,000円〜3,800円（募集中の3回）</td><td className={td}>神奈川県在住の独身の方（年齢条件は回ごとに異なる）</td><td className={td}>海老名市内の回（2026年11月15日）は終了。逗子・二宮・川崎の回を募集中</td></tr>
                  <tr className={tr}><td className={td}><a href={ATSUGI_TOUR_URL} {...ext}>ATSUGI 婚活ツアー</a><br />（厚木市）</td><td className={td}>男性2,500円・女性2,000円</td><td className={td}>男性は厚木市在住・在勤の25〜39歳、女性は25〜39歳（居住地の条件なし）。学生は対象外</td><td className={td}>2027年1月24日開催分の募集は2026年12月22日で終了</td></tr>
                  <tr className={tr}><td className={td}><a href={OIWAI_URL} {...ext}>恋カナ！結婚祝い金</a><br />（神奈川県）</td><td className={td}>受け取る側：1組3万円（顔写真の掲載にも協力すると8万円）</td><td className={td}>令和5年度以降の恋カナ！婚活イベントを通じて成婚した夫婦</td><td className={td}>婚姻届の提出日から6か月以内に申請</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所<br />（当サイト実査22社）</td><td className={td}>1年総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                  <tr className={tr}><td className={td}>市の結婚相談所・婚活イベント</td><td className={td}>—</td><td className={td}>—</td><td className={td}>市の公式サイトで確認できませんでした</td></tr>
                  <tr className={tr}><td className={td}>市の新婚世帯向け補助（結婚新生活支援事業）</td><td className={td}>—</td><td className={td}>—</td><td className={td}>県の実施市町村一覧（13市町村）に掲載なし。市の公式サイトでも確認できませんでした</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも2026年12月20日確認）。市内7件と22社の総額は、1年で成婚退会した場合の当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市内の結婚相談所7件の料金を集計しました</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで海老名市の加盟相談所を検索すると、2026年12月20日時点で{shops.length}件が掲載されていました。当サイトでは、各相談所のページに掲載された料金プラン（計14プラン）について、1年間活動して成婚した場合の総額を「入会時初期費用＋月会費×12か月＋成婚料」で計算しています。相談所ごとの代表値は、プラン名に年代・家族構成などの条件がないプランのうち、総額が最も低いものです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>所在地の目安</th><th className={th}>プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={td}><a href={ibjShopUrl(s.id)} {...ext}>{s.name}</a></td><td className={td}>{s.area}</td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{s.omiai || "掲載なし"}</td><td className={td}>{num(total(s))}円</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>※エターナルブリッジは掲載3プランがすべて年代別（20代・30代・40代）のため、掲載1番目の30代婚活プランを代表値としています。20代婚活プランは418,400円、40代婚活プランは480,000円です。「付近」はIBJの掲載が町名までの相談所です。</p>
            <p>
              7件の1年総額の中央値は{num(median)}円で、当サイトが料金を確認した全国22社の中央値399,200円を約6.3万円上回ります。399,200円を下回ったのは{below}件（sakura愛の367,000円）のみでした。項目別の中央値は初期費用70,000円、月会費11,000円、成婚料220,000円で、月会費は7件中4件が11,000円、成婚料は4件が220,000円と、金額がそろっています。総額の差を生んでいるのは主に初期費用（55,000円〜154,000円）と成婚料（180,000円〜330,000円）です。
            </p>
            <p>
              最も総額が高いスワンズブライダルの「スワンズ」プランは、お見合い1回ごとに11,000円のお見合い料がかかると掲載されています。同じ相談所の上位プラン（スター658,900円・ドリーム687,500円）はお見合い料0円のため、お見合いの回数が多くなる場合は総額の順位が入れ替わることがあります。そのほかの5件はIBJのページにお見合い料の記載がありません。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">所在地と条件付きプラン</h3>
            <p>
              海老名駅からの徒歩分数が掲載されているのは3件（徒歩5〜8分）で、スワンズブライダルはレンブラントホテル海老名の1階にあります。残りの4件は河原口・中央・望地・大谷北の町名までの掲載のため、面談場所は各相談所にご確認ください。
            </p>
            <p>
              年代別や再婚向けの条件付きプランを掲載している相談所は3件でした。条件付きプランを含めて最も低い1年総額は、sakura愛の「20代婚活プラン」（315,000円）です。LOVE CHARMの「20代&シングルママ・パパ再婚応援プラン」（418,000円）は、同じ相談所のスタンダードプランより月会費が2,500円低く設定されています。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">大手の結婚相談所の店舗</h3>
            <p>
              オーネットの公式サイトの店舗一覧と、パートナーエージェントの公式サイトの店舗一覧に掲載されている神奈川県内の店舗は、いずれも横浜店のみでした。海老名市内に両社の店舗は掲載されていません。横浜市内の相談所も比べる場合は、<Link href="/area/yokohama/" className="text-[#A08447] underline">横浜・神奈川の結婚相談所一覧</Link>をご覧ください。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「神奈川県海老名市のおすすめ結婚相談所一覧」</a>と各相談所ページ（表内のリンク）、<a href={ONET_BRANCH_URL} {...ext}>オーネット「店舗一覧」</a>・<a href={PA_URL} {...ext}>パートナーエージェント公式サイト</a>（いずれも2026年12月20日確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。IBJの各相談所ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。1年総額にはお見合い料・オプション費用・更新料を含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>厚木市・大和市・座間市との比較</h2>
          <div className={body}>
            <p>
              海老名市と隣接する3市について、IBJの市ページに掲載された加盟相談所の数、婚姻件数、25〜39歳の未婚者数を並べました。相談所の数を未婚者数で割った値は、当サイトが独自に算出したものです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市</th><th className={th}>IBJ加盟相談所</th><th className={th}>婚姻件数<br />2019年→2025年</th><th className={th}>25〜39歳の未婚者<br />男性／女性</th><th className={th}>未婚者1万人あたりの相談所</th><th className={th}>30〜34歳の未婚率<br />女性／男性</th></tr></thead>
                <tbody>
                  {neighbors.map((n) => (
                    <tr key={n.city} className={tr}><td className={td}>{n.city}</td><td className={td}><a href={n.url} {...ext}>{n.ibj}件</a></td><td className={td}>{num(n.mar19)}件→{num(n.mar25)}件（{rate(n.mar19, n.mar25)}%）</td><td className={td}>{num(n.m)}人／{num(n.f)}人</td><td className={td}>{((n.ibj / (n.m + n.f)) * 10000).toFixed(1)}件</td><td className={td}>{n.f3034}／{n.m3034}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              海老名市は4市の中で未婚者数が2番目に少ない一方、IBJ加盟相談所の数は最も多く、未婚者1万人あたりでは7.5件と、厚木市（3.8件）・座間市（4.6件）・大和市（3.2件）を大きく上回ります。婚姻件数の減少率（約14.4%減）は、厚木市（約22.7%減）や座間市（約19.9%減）より小さく、大和市（約8.8%減）より大きい水準です。30〜34歳の女性の未婚率は4市で最も低く、25〜39歳の未婚者の男女比（女性1人に対する男性の人数）は約1.48人で、厚木市（約1.71人）に次いで大きくなっています。
            </p>
            <p className={src}>出典：IBJ<a href={IBJ_CITY_URL} {...ext}>海老名市</a>・<a href={IBJ_ATSUGI_URL} {...ext}>厚木市</a>・<a href={IBJ_YAMATO_URL} {...ext}>大和市</a>・<a href={IBJ_ZAMA_URL} {...ext}>座間市</a>の各市ページの「相談所数」（2026年12月20日確認。綾瀬市は市ページが見つからなかったため除外）、厚生労働省「人口動態統計（確定数）」中巻 第2表、総務省統計局「令和2年国勢調査」第4-3表。相談所の数は面談の拠点の数で、市外在住の方も利用できます。1万人あたりの件数・増減率は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>海老名市の結婚支援の現状</h2>
          <div className={body}>
            <p>
              2026年12月20日に海老名市の公式サイト内検索で「婚活」を検索したところ、該当は13件で、いずれも2012〜2017年の広報えびなと会議録でした。現在募集中の市主催の婚活イベントや、市が運営する結婚相談所の案内は見当たりませんでした。「結婚新生活」「結婚支援」の検索結果は0件です。神奈川県の恋カナ！サイトの「市町村の結婚支援情報」でも、出会いのイベントの掲載は相模原市・三浦市・秦野市・厚木市、新婚世帯への経済的補助の掲載は13市町村で、いずれも海老名市は含まれていません。
            </p>
            <p>
              市の過去の取り組みは、市の総合計画審議会の会議結果（平成30年3月20日開催）に記録されています。事務局は、平成28年度に海老名市・座間市・綾瀬市の3市合同で講師を招いた婚活セミナーを広域事業として全3回開き、アンケートで結婚につながった方がいることを把握していると説明しました。同時に、行政が結婚にどこまで関わるかは検討が必要な課題とし、平成30年度は結婚に関する取り組みを予定していないと回答しています。広報えびな平成28年6月15日号にも「3市連携婚活支援セミナー」の記事が掲載されています。
            </p>
            <p className={src}>出典：<a href={CITY_SEARCH_URL} {...ext}>海老名市サイト内検索「婚活」</a>、<a href={SHINGIKAI_URL} {...ext}>海老名市「平成29年度第6回海老名市総合計画審議会 会議結果」</a>、神奈川県 恋カナ！<a href={SUPPORT_URL} {...ext}>「市町村の結婚支援情報（出会いのイベント・セミナー）」</a>・<a href={SUBSIDY_LIST_URL} {...ext}>「新婚世帯等への経済的補助事業」</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>ロマンスカーミュージアムで開かれた県の婚活イベント</h2>
          <div className={body}>
            <p>
              神奈川県の恋カナ！プロジェクトは、令和8年度の第9回を海老名市で開きました。県は「令和8年度の大規模交流イベント第1弾」と位置づけ、ロマンスカーミュージアムの展示車両を使ってトークやグループ交流を行う内容でした。募集内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>令和8年度 第9回「恋の出発進行。ロマンスが止まらない恋活＠海老名」</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>開催日時</td><td className={td}>2026年11月15日（日）14時〜17時</td></tr>
                  <tr className={tr}><td className={td}>集合場所</td><td className={td}>ロマンスカーミュージアム（小田急海老名駅から徒歩1分）</td></tr>
                  <tr className={tr}><td className={td}>定員・参加費</td><td className={td}>男性50名・女性50名（申込多数の場合は抽選）、2,200円（税込）</td></tr>
                  <tr className={tr}><td className={td}>参加条件</td><td className={td}>23歳以上39歳以下、独身、神奈川県在住、婚活目的、イベント後のアンケートに協力できる方</td></tr>
                  <tr className={tr}><td className={td}>内容</td><td className={td}>事前セミナー、自己紹介、ロマンスカーギャラリー内のクイズラリー、フリータイム（軽食）、希望者は後日オンラインで個別相談</td></tr>
                  <tr className={tr}><td className={td}>申込期間</td><td className={td}>2026年9月4日14時〜11月4日14時（募集は終了）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              海老名市の回は定員が男女各50名と、募集中の3回（男女各18〜25名）の2倍以上で、参加費（2,200円）も募集中の3回（3,000円〜3,800円）より低く設定されていました。恋カナ！の婚活イベント情報によると、令和7年度は大和市（第5回、2025年9月21日）、令和8年度は厚木市（第3回、2026年9月5日）と、近隣の市でも開かれています。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">2026年12月20日時点で申し込める婚活イベント</h3>
            <p>恋カナ！のイベントは、開催地にかかわらず神奈川県在住の方が申し込めます（いずれも申込多数の場合は抽選）。厚木市の婚活ツアーは、女性に居住地の条件がありません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>主催・開催地</th><th className={th}>開催日</th><th className={th}>年齢</th><th className={th}>定員・参加費</th><th className={th}>申込締切</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={ATSUGI_TOUR_URL} {...ext}>厚木市 ATSUGI 婚活ツアー</a>（レンブラントホテル厚木）</td><td className={td}>2027年1月24日（日）</td><td className={td}>25〜39歳</td><td className={td}>男女各20人・男性2,500円／女性2,000円</td><td className={td}>2026年12月22日</td></tr>
                  <tr className={tr}><td className={td}><a href={EV13_URL} {...ext}>県 第13回 逗子市</a>（リビエラ逗子マリーナ）</td><td className={td}>2027年1月16日（土）</td><td className={td}>22〜35歳</td><td className={td}>男女各20名・3,000円</td><td className={td}>2027年1月6日 14時</td></tr>
                  <tr className={tr}><td className={td}><a href={EV14_URL} {...ext}>県 第14回 二宮町</a>（AT TERRACE ninomiya）</td><td className={td}>2027年1月24日（日）</td><td className={td}>30〜45歳</td><td className={td}>男女各25名・3,800円</td><td className={td}>2027年1月8日 14時</td></tr>
                  <tr className={tr}><td className={td}><a href={EV15_URL} {...ext}>県 第15回 川崎市</a>（セレサモス宮前店）</td><td className={td}>2027年2月20日（土）</td><td className={td}>28〜39歳</td><td className={td}>男女各18名・3,000円</td><td className={td}>2027年2月5日 14時</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              厚木市の婚活ツアーは、男性は厚木市に在住または在勤の方に限られるため、海老名市在住の男性は厚木市に勤務している場合のみ対象になります。恋カナ！のトップページでは2026年12月17日に第13〜15回の募集開始が告知されており、2026年12月20日時点で事業の停止に関するお知らせは掲載されていません。
            </p>
            <p className={src}>出典：神奈川県<a href={KOIKANA_URL} {...ext}>「恋カナ！プロジェクト」トップ</a>・<a href={KOIKANA_EVENT_URL} {...ext}>「婚活イベント情報」</a>・<a href={EV09_URL} {...ext}>令和8年度第9回</a>・第13〜15回の各詳細ページ・<a href={ATSUGI_TOUR_URL} {...ext}>「ATSUGI 婚活ツアー いちご狩り＆ミニセミナー」</a>・<a href={OIWAI_URL} {...ext}>「結婚祝い金について」</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>海老名市の婚姻件数の推移</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>海老名市の婚姻</th><th className={th}>海老名市の離婚</th><th className={th}>厚木市の婚姻</th><th className={th}>座間市の婚姻</th><th className={th}>大和市の婚姻</th><th className={th}>神奈川県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.atsugi)}件</td><td className={td}>{num(t.zama)}件</td><td className={td}>{num(t.yamato)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              海老名市の婚姻件数は2019年の{num(first.city)}件から2020年に{num(trend[1].city)}件へ減り、その後は600件台で推移しています。2025年の{num(last.city)}件は7年間で最も少なく、2019年比で約{Math.abs(Number(rate(first.city, last.city)))}%の減少です。神奈川県全体は2023年を底に増加に転じ、2019年比の減少は約{Math.abs(Number(rate(first.pref, last.pref)))}%にとどまっています。離婚件数も2025年は{num(last.divorce)}件で、7年間で最も少なくなりました。2025年の婚姻件数は、政令指定都市3市を除く県内16市のうち7番目です。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（14神奈川県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月20日確認）。増減率・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>海老名市の年代別の未婚率と未婚者の人数</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>市の未婚男性</th><th className={th}>市の未婚女性</th><th className={th}>女性1人に対する男性</th><th className={th}>男性の未婚率<br />市／県／全国</th><th className={th}>女性の未婚率<br />市／県／全国</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.cM)}人</td><td className={td}>{num(c.cF)}人</td><td className={td}>約{(c.cM / c.cF).toFixed(1)}人</td><td className={td}>{c.rM}／{c.kM}／{c.jM}</td><td className={td}>{c.rF}／{c.kF}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              海老名市の女性の未婚率は、25〜49歳のすべての年代で県と全国を下回っています。差が最も大きいのは30〜34歳で、市の27.8%に対し県は35.7%と、7.9ポイント低くなっています。男性の未婚率も25〜39歳では県を下回りますが、40歳以上は県とほぼ同じ水準です。25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です。同じ計算で神奈川県は約1.31人、全国は約1.29人で、海老名市は未婚の男性が多い構成です。
            </p>
            <p>
              令和2年（2020年）10月時点の常住者の集計で、結婚を希望しているかどうかは含まれないため、実際に婚活をしている方の人数や男女比とは異なる点にご留意ください。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月20日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>海老名市で開かれた恋カナ！イベントの参加者数とカップル成立数</strong>：令和8年度第9回のイベントレポートは、2026年12月20日時点で恋カナ！サイトに掲載されていません。</li>
              <li><strong>平成28年度の3市合同婚活セミナーの参加者数と成果の数値</strong>：会議結果には「結婚に繋がった方がいる」との記載のみで、人数は確認できませんでした。</li>
              <li><strong>コミュニティセンターなど地域単位で開かれる出会いのイベント</strong>：市の公式サイトの検索で確認できる範囲に限っており、自治会や各施設の独自の広報は網羅的に確認できていません。</li>
              <li><strong>7件の公式サイトの料金表</strong>：IBJの掲載料金のみで集計しており、各相談所の公式サイトとの照合は行っていません。お見合い料の記載がない5件は、実際の有無を無料相談でご確認ください。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。綾瀬市はIBJの市ページが見つからなかったため、近隣市の比較から除いています。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/yokohama/" className={pill}>横浜・神奈川の結婚相談所</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/sagamihara/" className={pill}>相模原市の婚活</Link>
            <Link href="/knowledge/machida/" className={pill}>町田市の婚活</Link>
            <Link href="/knowledge/fujisawa/" className={pill}>藤沢市の婚活</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/yamato/" className={pill}>大和市の結婚相談所と料金</Link>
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

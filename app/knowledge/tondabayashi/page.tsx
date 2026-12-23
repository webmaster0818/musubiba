import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-23 確認）。
// ・IBJ 加盟相談所：IBJ「大阪府富田林市のおすすめ結婚相談所一覧」https://www.ibjapan.com/area/osaka/tondabayashi/（相談所数2件）。
//   市内が3件未満のため、IBJ に市区町村ページがある近隣の羽曳野市（/area/osaka/habikino/・1件）と河内長野市（/area/osaka/kawachinagano/・2件）を加えた5件。
//   大阪狭山市・太子町・河南町・千早赤阪村は IBJ の市区町村ページが404（/area/osaka/ の一覧にも掲載なし）。
//   各相談所ページ https://www.ibjapan.com/area/osaka/<加盟番号>/ の料金プラン（5件・11プラン、いずれも「（税込）」表記）。
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（成婚料込み。お見合い料・オプション・更新料は含まない。兄弟ページ higashiosaka と同じ定義）。
//   代表プラン = 年齢・性別・地域の条件がなく、お試し・短期でないプランのうち1年総額が最も低いもの。
//   除外：nico plus「地元応援プラン(富田林市 河内長野市)」（地域限定）、ミューナ「チャレンジコース（6カ月コース）」（短期）・「男性婚活応援コース」（男性・40代まで）。
//   公式と IBJ が違う2件のうち nico plus（nicoplus-osaka.com/service）は公式の額を採用。良縁三日市（ryoenmikkaichi3951.wixsite.com/wedding-planner）は公式に税の表記が無く IBJ の税込額を採用。
//   中央値は5件の3番目 = 426,800円（IBJ の額だけで計算しても同じ）。元の行：ibj_plans.csv・ibj_shop_summary.csv・official_check.csv（scripts/ibjplans.py・shopsummary.py）
// ・公式サイト照合：Leiup mariage.leiup-nail.com・ミューナ bridal-myuna.jp/fee/・nico plus（headless）・良縁三日市。mariage LUCY は IBJ 掲載の公式ドメイン mariagelucy.jp が名前解決できず未照合。
// ・富田林市：「広報とんだばやし」平成27年8月号（site/koho/1775.html）・平成29年12月号（site/koho/13799.html）、
//   「補助金等一覧（令和６年度実績）」uploaded/attachment/112633.pdf（2026年3月30日更新の「富田林市の補助金」ページ掲載）、
//   「地域少子化対策重点推進交付金 実施計画書（令和５年度補正）」uploaded/attachment/101974.pdf。市公式サイト内検索（「婚活」「結婚新生活」「なにわ縁結び」）と Web 検索で現行事業を確認。
// ・なにわ縁結び（大阪府×JBA）トップ・料金プラン（osaka-marriage.jp）
// ・婚姻件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（27大阪府）e-Stat CSV（fileKind=1）
//   2019=000031981483 / 2020=000032118506 / 2021=000032235747 / 2022=000040101500 / 2023=000040207093 / 2024=000040320355 / 2025=000040503619。
//   元の行：vital_rows.csv・vital_calc.csv・vital_33cities.csv（scripts/vital.py・stats.py）。増減率・順位は当サイト算出。
// ・未婚率：総務省統計局「令和7年国勢調査」不詳補完値 第4-3表（statInfId=000040506666・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出（census_rows.csv・scripts/census.py）
// ・民間22社の1年総額：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const IBJ_CITY_URL = "https://www.ibjapan.com/area/osaka/tondabayashi/";
const IBJ_HABIKINO_URL = "https://www.ibjapan.com/area/osaka/habikino/";
const IBJ_KAWACHINAGANO_URL = "https://www.ibjapan.com/area/osaka/kawachinagano/";
const ibjShopUrl = (id: string) => `https://www.ibjapan.com/area/osaka/${id}/`;
const KOHO_H27_URL = "https://www.city.tondabayashi.lg.jp/site/koho/1775.html";
const KOHO_H29_URL = "https://www.city.tondabayashi.lg.jp/site/koho/13799.html";
const HOJO_PAGE_URL = "https://www.city.tondabayashi.lg.jp/soshiki/9/3098.html";
const HOJO_PDF = "https://www.city.tondabayashi.lg.jp/uploaded/attachment/112633.pdf";
const KOFUKIN_PDF = "https://www.city.tondabayashi.lg.jp/uploaded/attachment/101974.pdf";
const NANIWA_URL = "https://osaka-marriage.jp/";
const NANIWA_PLAN_URL = "https://osaka-marriage.jp/membership/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503619";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981483";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040506666&fileKind=0";

// 富田林市・羽曳野市・河内長野市の IBJ 加盟5件。代表プラン（上記の規則）。金額は nico plus のみ公式の額（良縁三日市は IBJ の税込額）。
// omiai はお見合い料（"" は IBJ に掲載なし）。check は公式サイトとの照合結果
const shops = [
  { id: "18572", name: "婚活サロン Leiup Mariage", city: "富田林市", area: "金剛駅 徒歩1分", plan: "セルフ婚活プラン", ini: 55000, mo: 9800, se: 110000, omiai: "無料（公式）", check: "一致" },
  { id: "81046", name: "良縁三日市", city: "河内長野市", area: "三日市町駅 徒歩10分", plan: "スタンダード", ini: 33000, mo: 3000, se: 250000, omiai: "1回10,000円", check: "公式の入会金は35,000円（税の表記なし）。集計はIBJの税込の掲載額" },
  { id: "00272", name: "mariage LUCY", city: "河内長野市", area: "河内長野駅 徒歩1分", plan: "マイペースプラン", ini: 88000, mo: 9900, se: 220000, omiai: "1回5,500円", check: "未照合" },
  { id: "55733", name: "町のブライダル ミューナ", city: "羽曳野市", area: "恵我ノ荘駅 徒歩9分", plan: "個別フルサポートコース", ini: 110000, mo: 12100, se: 198000, omiai: "0円", check: "一致" },
  { id: "24611", name: "nico plus", city: "富田林市", area: "青葉丘付近", plan: "スタンダードプラン", ini: 121000, mo: 12000, se: 198000, omiai: "0円", check: "初期費用が相違（IBJ 110,000円）" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（27大阪府）の婚姻件数 2019〜2025年
const vital = [
  { name: "富田林市", v: [431, 383, 327, 322, 298, 278, 263] },
  { name: "羽曳野市", v: [481, 414, 361, 365, 347, 324, 338] },
  { name: "河内長野市", v: [356, 300, 281, 267, 252, 210, 226] },
  { name: "大阪狭山市", v: [241, 195, 168, 164, 182, 157, 177] },
  { name: "太子町", v: [50, 34, 37, 31, 32, 28, 25] },
  { name: "河南町", v: [48, 47, 29, 40, 35, 23, 38] },
  { name: "千早赤阪村", v: [12, 11, 10, 14, 6, 7, 7] },
  { name: "大阪府", v: [46395, 40989, 39005, 40362, 38513, 39387, 40655] },
];
const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025];

// 令和7年国勢調査 不詳補完値 第4-3表（国籍総数）。cM/cF は富田林市の未婚者数、率は市／府／全国
const census = [
  { age: "25〜29歳", cM: 1713, cF: 1635, rM: "75.9%", rF: "70.3%", kM: "76.4%", kF: "70.9%", jM: "77.1%", jF: "68.9%" },
  { age: "30〜34歳", cM: 1191, cF: 933, rM: "53.6%", rF: "41.6%", kM: "52.1%", kF: "44.6%", jM: "53.8%", jF: "41.9%" },
  { age: "35〜39歳", cM: 929, cF: 710, rM: "40.6%", rF: "30.2%", kM: "40.7%", kF: "32.7%", jM: "41.7%", jF: "29.7%" },
  { age: "40〜44歳", cM: 817, cF: 649, rM: "33.7%", rF: "24.6%", kM: "34.1%", kF: "26.2%", jM: "34.4%", jF: "23.1%" },
];

export const metadata: Metadata = {
  title: "富田林の婚活｜近隣5件の結婚相談所の1年総額は中央値426,800円、婚姻件数は6年で39%減",
  description:
    "富田林市と羽曳野市・河内長野市のIBJ加盟相談所5件の料金を公式サイトと照合し、成婚料込みの1年総額の中央値426,800円を算出しました。市の結婚支援事業の状況、なにわ縁結びの料金、婚姻件数と未婚率も掲載しています。",
  alternates: { canonical: "/knowledge/tondabayashi/" },
};

const faqs = [
  {
    q: "富田林市内に結婚相談所はいくつありますか？",
    a: "IBJ公式サイトに掲載されている富田林市内の加盟相談所は、2026年12月23日時点で2件（婚活サロン Leiup Mariage、nico plus）です。当サイトでは、IBJに市区町村別のページがある近隣の羽曳野市（1件）と河内長野市（2件）を加えた5件の料金を集計しました。大阪狭山市・太子町・河南町・千早赤阪村は、IBJに市区町村別のページがありませんでした。IBJ以外の連盟や独立系の相談所は件数に含んでいません。",
  },
  {
    q: "富田林市と近隣の結婚相談所の料金はどのくらいですか？",
    a: "5件について、年齢・性別・地域の条件がないプランのうち最も安いものの1年総額（入会時初期費用＋月会費12か月分＋成婚料）を計算したところ、中央値は426,800円、範囲は282,600円〜463,000円でした。当サイトが料金を確認した全国22社の中央値399,200円を下回ったのは5件中2件です。公式サイトの金額がIBJの掲載と異なるnico plusは公式の金額で、公式サイトに税の表記が無い良縁三日市はIBJの税込の掲載額で計算しています。IBJの掲載額だけで計算しても中央値は同じです。お見合い料やオプション費用は含んでいません（2026年12月23日確認）。",
  },
  {
    q: "富田林市が主催する婚活イベントや新婚世帯向けの補助金はありますか？",
    a: "富田林市は平成27年度から平成29年度にかけて市主催の婚活パーティーを開いていたことが「広報とんだばやし」で確認できます。2026年12月23日時点では、市の公式サイトで現在募集中の婚活イベントや、結婚新生活支援事業（住居費や引越費用の補助）の案内を確認できませんでした。市の「補助金等一覧（令和６年度実績）」にも、結婚に関する補助金の記載はありません。",
  },
  {
    q: "大阪府の公的な婚活支援はありますか？",
    a: "大阪府と一般社団法人日本結婚相談協会（JBA）が連携する「なにわ縁結び」があります。府内に在住・在勤・在学または移住の意思がある20歳以上の独身の方が対象で、登録料は2年間で38,500円（29歳以下は27,500円）、月会費は0円、お見合い料は1回6,600円、成婚料は66,000円です。2026年12月23日時点で、公式サイトに受付停止のお知らせはありません。",
  },
  {
    q: "富田林市の婚姻件数は減っていますか？",
    a: "人口動態統計によると、富田林市の婚姻件数は2019年の431件から2025年の263件へ39.0%減り、2019年から毎年前年を下回っています。同じ期間の大阪府全体の減少率は12.4%で、富田林市の減少率は府内33市の中で最も大きい値でした。",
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
  headline: "富田林市の婚活の場と費用：市内と近隣の結婚相談所5件の料金、市の結婚支援の状況、なにわ縁結び、婚姻件数と未婚率",
  description:
    "富田林市と羽曳野市・河内長野市のIBJ加盟相談所5件の料金の集計と公式サイトとの照合、富田林市の結婚支援事業の状況、大阪府の「なにわ縁結び」、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/tondabayashi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "富田林市の婚活", item: "https://mu-su-bi-ba.com/knowledge/tondabayashi/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const table = "w-full min-w-[560px] text-sm border border-[#E5DCCF]";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 min-w-[9rem]";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const num = (n: number) => n.toLocaleString("ja-JP");
const total = (s: { ini: number; mo: number; se: number }) => s.ini + s.mo * 12 + s.se;
const rate = (a: number, b: number) => (((b - a) / a) * 100).toFixed(1);

export default function KnowledgeTondabayashi() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const mid = totals.length / 2;
  const median = totals.length % 2 === 0 ? (totals[mid - 1] + totals[mid]) / 2 : totals[Math.floor(mid)];
  const below = totals.filter((t) => t < 399200).length;
  const city = vital[0];
  const pref = vital[vital.length - 1];
  const sumM = census.slice(0, 3).reduce((s, c) => s + c.cM, 0);
  const sumF = census.slice(0, 3).reduce((s, c) => s + c.cF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "富田林市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          富田林市の婚活の場と費用：市内と近隣の結婚相談所5件の料金、市の結婚支援の状況、なにわ縁結び、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月23日（料金・事業の状況は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />富田林市にお住まいの方は、市内と近隣の民間相談所、府の「なにわ縁結び」を利用できます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ公式サイトに掲載されている富田林市内の加盟相談所は<strong>2件</strong>です。近隣の羽曳野市・河内長野市を加えた<strong>5件</strong>の1年総額（成婚料込み）は<strong>中央値426,800円</strong>（282,600円〜463,000円）で、全国22社の中央値399,200円を下回るのは2件でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>公式サイトと照合できた4件のうち、<strong>2件はIBJの掲載と金額が異なりました</strong>。本ページでは公式の金額で計算しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>富田林市は平成27〜29年度に市主催の婚活パーティーを開いていましたが、2026年12月23日時点で<strong>現在募集中の市の婚活事業や結婚新生活支援事業は確認できませんでした</strong>。府の<strong>「なにわ縁結び」</strong>は登録料38,500円（2年間・29歳以下は27,500円）、月会費0円で、受付停止のお知らせはありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>富田林市の婚姻件数は<strong>2019年の431件から2025年の263件へ39.0%減り</strong>、府内33市で最も大きな減少率でした（府全体は12.4%減）。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>富田林市にお住まいの方が利用できる婚活の場と支援</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場・支援</th><th className={th}>費用・金額</th><th className={th}>対象</th><th className={th}>2026年12月23日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={tdName}><a href={IBJ_CITY_URL} {...ext}>富田林市と近隣のIBJ加盟相談所</a><br />（民間・5件）</td><td className={td}>1年総額の中央値 426,800円（282,600円〜463,000円）</td><td className={td}>各相談所の入会条件による</td><td className={td}>相談所ごとの料金は下の表のとおり</td></tr>
                  <tr className={tr}><td className={tdName}><a href={NANIWA_URL} {...ext}>なにわ縁結び</a><br />（大阪府・JBA）</td><td className={td}>登録料 38,500円（29歳以下 27,500円）・2年間。月会費0円。お見合い料1回6,600円、成婚料66,000円</td><td className={td}>20歳以上の独身で、府内に在住・在勤・在学または移住の意思がある方</td><td className={td}>受付中（停止のお知らせなし）</td></tr>
                  <tr className={tr}><td className={tdName}>民間の結婚相談所<br />（当サイト実査22社）</td><td className={td}>1年総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                  <tr className={tr}><td className={tdName}>富田林市の婚活イベント</td><td className={td}>—</td><td className={td}>—</td><td className={td}>平成27〜29年度に実施。現在募集中のイベントは市の公式サイトで確認できませんでした</td></tr>
                  <tr className={tr}><td className={tdName}>富田林市の結婚新生活支援事業</td><td className={td}>—</td><td className={td}>—</td><td className={td}>市の公式サイトで確認できませんでした</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも2026年12月23日確認）。5件と22社の総額は、1年で成婚退会した場合の当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>富田林市と近隣の結婚相談所5件の料金を集計し、公式サイトと照合しました</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで富田林市の加盟相談所を検索したところ、2026年12月23日時点の掲載は2件でした。件数が少ないため、IBJに市区町村別のページがある近隣の<a href={IBJ_HABIKINO_URL} {...ext}>羽曳野市（1件）</a>と<a href={IBJ_KAWACHINAGANO_URL} {...ext}>河内長野市（2件）</a>を加え、計{shops.length}件を集計しました。大阪狭山市・太子町・河南町・千早赤阪村は、IBJの大阪府のページに市区町村別の一覧がなく、件数を確認できませんでした。
            </p>
            <p>
              各相談所のページにある料金プラン（計11プラン、いずれも税込表記）を使い、1年間活動して成婚した場合の総額を「入会時初期費用＋月会費×12か月＋成婚料」で計算しています。年齢・性別・地域の条件があるプランと短期のプランは除き、残ったプランのうち総額が最も低いものを各相談所の代表値としました。IBJに公式サイトのURLが掲載されている4件と、検索で公式サイトを確認できた1件の計5件について、公式サイトの料金ページとの照合を試みています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>市・所在地の目安</th><th className={th}>プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料</th><th className={th}>1年総額</th><th className={th}>公式サイトとの照合</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={tdName}><a href={ibjShopUrl(s.id)} {...ext}>{s.name}</a></td><td className={td}>{s.city}<br />{s.area}</td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{s.omiai || "掲載なし"}</td><td className={td}>{num(total(s))}円</td><td className={td}>{s.check}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>※1年総額の低い順に並べています。nico plusは公式サイトの金額、そのほかはIBJの掲載額です（良縁三日市は公式サイトに税の表記が無いため、IBJの税込の掲載額を使っています）。「付近」はIBJの掲載が町名までの相談所です。nico plusの「地元応援プラン（富田林市 河内長野市）」、町のブライダル ミューナの「チャレンジコース（6カ月コース）」と「男性婚活応援コース」（男性・40代まで）は代表値から除いています。</p>
            <p>
              5件の1年総額の中央値は{num(median)}円で、当サイトが料金を確認した全国22社の中央値399,200円より27,600円高い水準です。399,200円を下回る相談所は5件中{below}件でした。項目別の中央値は初期費用88,000円、月会費9,900円、成婚料198,000円です。最も低い婚活サロン Leiup Mariage（282,600円）と最も高いnico plus（463,000円）はいずれも富田林市内の相談所で、市内の2件の間に180,400円の差があります。良縁三日市（月会費3,000円・お見合い料1回10,000円）とmariage LUCY（お見合い料1回5,500円）は、お見合いのたびに費用がかかるプランで、この費用は1年総額に含まれていません。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">公式サイトとの照合で分かったこと</h3>
            <p>
              婚活サロン Leiup Mariageの公式サイトでは、セルフ婚活プランが月会費9,800円・通常初期費用55,000円・成婚料110,000円・お見合い料無料で、IBJの掲載と同じ金額でした。公式サイトには「スタンダードプラン限定・モニター会員3名様募集中」として、入会金0円（初期費用は登録料30,000円と月会費1か月分）の案内も掲載されています。町のブライダル ミューナの個別フルサポートコースは、登録料33,000円と活動サポート費77,000円（初年度のみ）の合計がIBJの初期費用110,000円と一致しました。同社の公式サイトには、IBJに掲載されていないマイペースコース（登録料33,000円・活動サポート費66,000円・月会費9,900円・お見合い料1回5,500円・成婚料198,000円、1年総額415,800円）もあります。
            </p>
            <p>
              一方、2件は公式サイトの金額がIBJの掲載と異なりました。nico plusは、公式サイトのスタンダードプランが会員登録費66,000円と入会費55,000円で初期費用121,000円となり、IBJの掲載（110,000円）より11,000円高い金額です。IBJで「地元応援プラン」として掲載されている富田林市・河内長野市限定のプランも、公式サイトでは初期費用99,000円（会員登録費66,000円＋入会費33,000円、IBJの掲載は88,000円）、月会費11,000円、成婚料165,000円で、1年総額は396,000円です。同社は入会を月に1人に限っていると公式サイトに記載しています。良縁三日市は、公式サイトの入会金が35,000円（IBJの掲載は33,000円）で、税込・税抜の表記はありません。そのため、1年総額にはIBJの税込の掲載額（入会金33,000円）を使っています。公式サイトには、成婚相手の職業が医師・弁護士・会社経営者の場合は成婚料が300,000円になることも記載されています。
            </p>
            <p>
              IBJの掲載額だけで計算した場合も中央値は426,800円で、範囲は282,600円〜453,200円です。mariage LUCYは、IBJに掲載されている公式サイトのドメインに2026年12月23日時点で接続できず、IBJの掲載額のみで集計しています。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「大阪府富田林市のおすすめ結婚相談所一覧」</a>・<a href={IBJ_HABIKINO_URL} {...ext}>羽曳野市</a>・<a href={IBJ_KAWACHINAGANO_URL} {...ext}>河内長野市</a>の一覧と各相談所ページ（表内のリンク）、<a href="https://mariage.leiup-nail.com/" {...ext}>婚活サロン Leiup Mariage</a>・<a href="https://www.bridal-myuna.jp/fee/" {...ext}>町のブライダル ミューナ「料金プラン」</a>・<a href="https://nicoplus-osaka.com/service" {...ext}>nico plus「サービス・料金」</a>・<a href="https://ryoenmikkaichi3951.wixsite.com/wedding-planner" {...ext}>良縁三日市</a>の各公式サイト（いずれも2026年12月23日確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。IBJの掲載ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。1年総額にはお見合い料・オプション費用・更新料を含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>富田林市の結婚支援事業の状況</h2>
          <div className={body}>
            <p>
              富田林市は、平成27年度に市主催の婚活パーティーを開いており、「広報とんだばやし」平成27年8月号に「婚活パーティーを開催します」、平成29年12月号に「第4回婚活パーティーを開催します 恋するクッキングde婚活★～温かい家庭料理編～in 富田林」の記事が掲載されています。市の「地域少子化対策重点推進交付金 実施計画書（令和５年度補正）」にも、まち・ひと・しごと創生総合戦略の第1期期間に「若者の出会いの場創出イベント」を実施したと書かれています。
            </p>
            <p>
              2026年12月23日に市の公式サイト内検索（「婚活」「結婚新生活」「なにわ縁結び」）とWeb検索で確認したところ、現在募集中の市の婚活イベント、結婚新生活支援事業（住居費や引越費用の補助）の案内は見つかりませんでした。市が公表している「補助金等一覧（令和６年度実績）」にも、結婚に関する補助金の記載はありません。上記の令和５年度補正の交付金で市が計画した事業は、子育て支援アプリの導入（対象経費264,000円）です。同計画書には、市の合計特殊出生率の現状値1.16、目標値1.54が記載されています。
            </p>
            <p>
              市の婚活事業がない状況では、公的な支援としては府の「なにわ縁結び」が選択肢になります。市の事業は年度ごとに変わる可能性があるため、最新の状況は市の担当窓口にご確認ください。
            </p>
            <p className={src}>出典：<a href={KOHO_H27_URL} {...ext}>富田林市「広報とんだばやし」平成27年8月号</a>・<a href={KOHO_H29_URL} {...ext}>平成29年12月号</a>、<a href={HOJO_PAGE_URL} {...ext}>「富田林市の補助金」（2026年3月30日更新）</a>掲載の<a href={HOJO_PDF} {...ext}>「補助金等一覧（令和６年度実績）」（PDF）</a>、<a href={KOFUKIN_PDF} {...ext}>「地域少子化対策重点推進交付金 実施計画書（令和５年度補正）」（PDF）</a>（いずれも2026年12月23日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>大阪府の「なにわ縁結び」</h2>
          <div className={body}>
            <p>
              大阪府は、一般社団法人日本結婚相談協会（JBA）と事業連携し、JBAのマッチングシステムを使う婚活事業「なにわ縁結び」を行っています。府内に在住・在勤・在学または今後移住する意思のある20歳以上の独身の方が利用でき、公式サイトでは結婚カウンセラー約50名がサポートすると案内しています。
            </p>
            <p>
              料金は、入会時の登録料が30歳以上38,500円・29歳以下27,500円（いずれも有効期間2年、更新料11,000円）で、月会費はかかりません。活動に応じて、お見合い料（1回6,600円）、立ち合い（希望する場合1回1,100円）、相談（30分以上1回3,300円）、成婚料（66,000円）を支払います。成婚料は、近隣5件の相談所の成婚料（110,000円〜250,000円）より低い金額です。2026年12月23日時点の公式サイトのお知らせは、同日掲載の「【門真市主催】カド婚～恋も、その先も～」が最新で、受付停止の案内はありません。富田林市の公式サイト内検索では、なにわ縁結びの案内ページは見つかりませんでした。
            </p>
            <p className={src}>出典：<a href={NANIWA_URL} {...ext}>なにわ縁結び トップページ</a>・<a href={NANIWA_PLAN_URL} {...ext}>「料金プラン」</a>（いずれも2026年12月23日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>富田林市と南河内の婚姻件数（2019〜2025年）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th>{years.map((y) => (<th key={y} className={th}>{y}年</th>))}<th className={th}>2019→2025年</th></tr></thead>
                <tbody>
                  {vital.map((v) => (
                    <tr key={v.name} className={tr}><td className={tdName}>{v.name}</td>{v.v.map((n, i) => (<td key={i} className={td}>{num(n)}</td>))}<td className={td}>{rate(v.v[0], v.v[6])}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              富田林市の婚姻件数は、2019年の{num(city.v[0])}件から2025年の{num(city.v[6])}件へ{Math.abs(Number(rate(city.v[0], city.v[6])))}%減り、2020年以降は毎年前年を下回っています。大阪府全体の減少率は{Math.abs(Number(rate(pref.v[0], pref.v[6])))}%で、府内33市の2019年から2025年の減少率を比べると、富田林市が最も大きく、河内長野市（36.5%減）、羽曳野市（29.7%減）が続きます。府全体の件数は2023年を底に増えていますが、富田林市は2024年、2025年も減少が続いています。
            </p>
            <p>
              婚姻件数は夫の住所地で集計した届出の件数で、人口規模や年齢構成、転出入の影響も受けます。この統計だけで増減の理由を判断することはできません。太子町・河南町・千早赤阪村は件数が少なく、年ごとの増減が大きくなる点にもご留意ください。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（27大阪府）<a href={VITAL_2019_URL} {...ext}>2019年</a>〜<a href={VITAL_2025_URL} {...ext}>2025年</a>（e-Stat、2026年12月23日確認）。増減率・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>富田林市の年代別の未婚率と未婚者の人数</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>市の未婚男性</th><th className={th}>市の未婚女性</th><th className={th}>女性1人に対する男性</th><th className={th}>男性の未婚率<br />市／府／全国</th><th className={th}>女性の未婚率<br />市／府／全国</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.cM)}人</td><td className={td}>{num(c.cF)}人</td><td className={td}>約{(c.cM / c.cF).toFixed(1)}人</td><td className={td}>{c.rM}／{c.kM}／{c.jM}</td><td className={td}>{c.rF}／{c.kF}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              令和7年国勢調査によると、富田林市の男性の未婚率は25〜44歳の各年代で大阪府との差が1.5ポイント以内で、府とほぼ同じ水準です。女性の未婚率は30歳以上の各年代で府より1.6〜3.0ポイント低く、30〜34歳は41.6%（府44.6%）です。25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です。同じ計算で大阪府は約1.10人、全国は約1.29人です。
            </p>
            <p>
              令和7年（2025年）10月時点の常住者の集計で、結婚を希望しているかどうかは含まれません。実際に婚活をしている方の人数や男女比とは異なる点にご留意ください。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和7年国勢調査」不詳補完値 第4-3表（e-Stat）</a>（2026年12月23日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>富田林市の現在の婚活事業と結婚新生活支援事業</strong>：市の公式サイトで案内を確認できませんでした。最新の状況は市の担当窓口にご確認ください。</li>
              <li><strong>大阪狭山市・太子町・河南町・千早赤阪村のIBJ加盟相談所</strong>：IBJに市区町村別のページがなく、件数と料金を集計していません。</li>
              <li><strong>mariage LUCYの公式サイトの料金表</strong>：IBJに掲載されている公式サイトに接続できなかったため、IBJの掲載料金のみで集計しています。</li>
              <li><strong>良縁三日市の料金の税の扱い</strong>：公式サイトに税込・税抜の表記がありません（IBJの掲載は税込表記）。</li>
              <li><strong>富田林市が過去に開いた婚活パーティーの参加者数とカップル成立数</strong>：市の公式サイトで確認できませんでした。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/osaka/" className={pill}>大阪の結婚相談所</Link>
            <Link href="/knowledge/higashiosaka/" className={pill}>東大阪市の婚活</Link>
            <Link href="/knowledge/kansai/" className={pill}>関西の公的な結婚支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/deaiba/" className={pill}>出会いの場の比較</Link>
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

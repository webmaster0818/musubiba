import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-20 確認）。
// ・IBJ 加盟相談所：IBJ「大阪府枚方市のおすすめ結婚相談所一覧」https://www.ibjapan.com/area/osaka/hirakata/（相談所数8件）と
//   各相談所ページ https://www.ibjapan.com/area/osaka/<加盟番号>/ の料金プラン（8件・10プラン）。
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（成婚料込み。お見合い料・オプション・更新料は含まない。兄弟ページ koshigaya・fujisawa・nerima と同じ定義）。
//   各相談所の代表値は「プラン名に職業・家族構成・年代などの条件が書かれていないプラン」のうち1年総額が最も低いもの
//   （条件語：20代・30代・U29・29歳・39歳・シングル・限定・保育士・看護師。がじゅまる木の「保育士・看護師さん応援コース」「シングルマザー応援コース」を除外）。
//   中央値は8件の4番目と5番目の平均（499,400 + 517,000）÷ 2 = 508,200円。
//   元の行：ibj_plans.csv（全10プラン）・ibj_shop_summary.csv（代表値）。scripts/ibjplans.py・agg.py
// ・公式サイトとの照合（official_check.csv）：和縁 waen.site/price/・5star縁結び 5star-hirakata.jp/pay-system・Hyper Bridal Gate hyperbridalgate.com/service-price（headless）・
//   がじゅまる木 gajyumaruki.net/menu/・Tea for Two teafortwo-osaka.com/service（headless）・Blessing bridalsalon.m-blessing.co.jp/price・ハピラブ happy-time.biz/price/。
//   ブライダル南はIBJに公式URLの掲載なしで未照合。公式の金額を優先した場合も中央値は508,200円（382,800〜655,600円）で変わらない。
// ・枚方市「枚方市結婚等新生活支援事業」（ページ番号11510、2026年9月3日更新）と「令和8年度 地域少子化対策重点推進交付金 実施計画書」（R8keikakuigai.pdf）
// ・枚方市 報道提供資料「第43回菊と緑の会 独身女性の参加者を募集」（2026年5月29日、260529-2.pdf）
// ・なにわ縁結び（大阪府×JBA）トップ・料金プラン（osaka-marriage.jp）、大阪府「おおさか結婚応援ネットワークについて」（2026年9月24日更新）、
//   「おおさか結婚応援カード事業『おおさか結婚 縁ジョイパス』について」（2026年7月9日更新）
// ・婚姻件数・離婚件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（27大阪府）e-Stat CSV（fileKind=1）
//   2019=000031981483 / 2025=000040503619。元の行：vital_rows.csv（scripts/vital.py）。増減率・割合・順位は当サイト算出（府内33市中の順位）。
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出（census_rows.csv・census_calc.csv）
// ・民間22社の1年総額：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const IBJ_CITY_URL = "https://www.ibjapan.com/area/osaka/hirakata/";
const ibjShopUrl = (id: string) => `https://www.ibjapan.com/area/osaka/${id}/`;
const SHINSEIKATSU_URL = "https://www.city.hirakata.osaka.jp/0000011510.html";
const SHINSEIKATSU_PDF = "https://www.city.hirakata.osaka.jp/cmsfiles/contents/0000011/11510/R8gaiyo.pdf";
const KEIKAKU_PDF = "https://www.city.hirakata.osaka.jp/cmsfiles/contents/0000011/11510/R8keikakuigai.pdf";
const KIKU_PDF = "https://www.city.hirakata.osaka.jp/cmsfiles/contents/0000053/53559/260529-2.pdf";
const NANIWA_URL = "https://osaka-marriage.jp/";
const NANIWA_PLAN_URL = "https://osaka-marriage.jp/membership/";
const PREF_NETWORK_URL = "https://www.pref.osaka.lg.jp/o090135/kosodateshien/network/index.html";
const PREF_ENJOY_URL = "https://www.pref.osaka.lg.jp/o090135/kosodateshien/enzyoi/index.html";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503619";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981483";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJ掲載の枚方市内8件。各相談所の代表プラン（上記の規則）。omiai は IBJ 掲載のお見合い料（"" は掲載なし）。check は公式サイトとの照合結果
const shops = [
  { id: "47266", name: "婚活サポート Tea For Two", area: "岡南町付近", plan: "スタンダードプラン", ini: 99000, mo: 4400, se: 198000, omiai: "", check: "月会費が相違（公式 8,800円）" },
  { id: "05367", name: "ハピラブ結婚相談所", area: "堤町付近", plan: "マイペースプラン", ini: 110000, mo: 9900, se: 220000, omiai: "0円", check: "初期費用が相違（公式 44,000円）" },
  { id: "02684", name: "和縁", area: "枚方市駅 徒歩5分", plan: "スタンダードプラン", ini: 88000, mo: 14000, se: 200000, omiai: "", check: "一致" },
  { id: "71880", name: "がじゅまる木", area: "牧野駅 徒歩3分", plan: "スマートコース", ini: 176000, mo: 13200, se: 165000, omiai: "0円", check: "一致" },
  { id: "14567", name: "5star縁結び", area: "枚方市駅 徒歩1分", plan: "スタンダードコース", ini: 99000, mo: 16500, se: 220000, omiai: "", check: "一致" },
  { id: "89118", name: "ブライダルサロン Blessing", area: "くずは駅 徒歩13分", plan: "コース", ini: 165000, mo: 16500, se: 165000, omiai: "", check: "初期費用・成婚料が相違" },
  { id: "95104", name: "ブライダル南", area: "JR長尾駅 徒歩15分以上", plan: "Aコース", ini: 55000, mo: 16500, se: 330000, omiai: "", check: "未照合" },
  { id: "90056", name: "Hyper Bridal Gate", area: "楠葉花園町付近", plan: "成婚メソッド", ini: 198000, mo: 19800, se: 220000, omiai: "0円", check: "一致" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（27大阪府）の婚姻件数
const vital = [
  { name: "枚方市", y2019: 1579, y2025: 1234 },
  { name: "高槻市", y2019: 1614, y2025: 1237 },
  { name: "寝屋川市", y2019: 970, y2025: 875 },
  { name: "交野市", y2019: 284, y2025: 216 },
  { name: "大阪府", y2019: 46395, y2025: 40655 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は枚方市の未婚者数、率は配偶関係不詳を除いて算出（市／府／全国）
const census = [
  { age: "25〜29歳", cM: 5092, cF: 4979, rM: "73.7%", rF: "66.2%", kM: "71.2%", kF: "64.0%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 3487, cF: 3020, rM: "44.8%", rF: "36.9%", kM: "44.7%", kF: "37.1%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 3051, cF: 2490, rM: "33.2%", rF: "25.1%", kM: "32.6%", kF: "25.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 3140, cF: 2516, rM: "27.5%", rF: "20.4%", kM: "27.8%", kF: "21.7%", jM: "29.1%", jF: "19.4%" },
];

export const metadata: Metadata = {
  title: "枚方の婚活｜市内の結婚相談所8件の1年総額は中央値508,200円、新婚補助30万円と婚姻件数",
  description:
    "枚方市内のIBJ加盟相談所8件の公表料金から成婚料込みの1年総額を計算し、中央値508,200円を算出しました。市の結婚等新生活支援事業（上限30万円）、なにわ縁結びの料金、婚姻件数と未婚率も公式情報で掲載しています。",
  alternates: { canonical: "/knowledge/hirakata/" },
};

const faqs = [
  {
    q: "枚方市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJ公式サイトに掲載されている枚方市内の加盟相談所8件について、職業や年代などの条件がないプランのうち最も安いものの1年総額（入会時初期費用＋月会費12か月分＋成婚料）を当サイトで計算したところ、中央値は508,200円、範囲は349,800円〜655,600円でした。当サイトが料金を確認した全国22社の中央値399,200円を下回ったのは8件中1件です。各相談所の公式サイトの金額を優先して計算し直しても、中央値は508,200円で変わりませんでした。お見合い料やオプション費用は含んでいません（2026年12月20日確認）。",
  },
  {
    q: "枚方市に新婚世帯向けの補助金はありますか？",
    a: "枚方市は「枚方市結婚等新生活支援事業」を行っています。令和8年4月1日〜令和9年3月31日に婚姻届が受理され、婚姻日に夫婦ともに39歳以下、令和7年中の夫婦の所得の合計が500万円未満などの条件を満たす世帯に、住宅の取得・賃借費用、所有する住宅のリフォーム費用、引越費用を1世帯30万円まで補助します。申込みは令和8年6月1日から原則として令和9年2月28日までで、事前に子ども青少年政策課への相談が必要です（2026年12月20日確認）。",
  },
  {
    q: "大阪府の公的な婚活支援はありますか？",
    a: "大阪府と一般社団法人日本結婚相談協会（JBA）が連携する「なにわ縁結び」があります。大阪府内に在住・在勤・在学または移住の意思がある20歳以上の独身の方が対象で、登録料は2年間で38,500円（29歳以下は27,500円）、月会費は0円です。お見合い料は1回6,600円、成婚料は66,000円がかかります。2026年12月20日時点で、公式サイトに受付停止のお知らせはありません。",
  },
  {
    q: "枚方市が主催する婚活イベントはありますか？",
    a: "2026年12月20日時点で、枚方市の公式サイトでは市が主催する婚活イベントの案内を確認できませんでした。枚方市の友好都市である北海道別海町が主催する交流会「菊と緑の会」は、枚方市観光交流課が募集の窓口となっており、2026年は10月9日〜12日の開催で募集は8月7日に締め切られています。",
  },
  {
    q: "枚方市の婚姻件数は減っていますか？",
    a: "人口動態統計によると、枚方市の婚姻件数は2019年の1,579件から2025年の1,234件へ約21.8%減りました。同じ期間の大阪府全体の減少率（約12.4%）より大きく、2025年の件数は府内33市のうち8番目です。",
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
  headline: "枚方市の婚活の場と費用：市内の結婚相談所8件の料金、結婚等新生活支援事業、なにわ縁結び、婚姻件数と未婚率",
  description:
    "枚方市内のIBJ加盟相談所8件の料金の集計と公式サイトとの照合、枚方市結婚等新生活支援事業（上限30万円）、大阪府の「なにわ縁結び」、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/hirakata/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "枚方市の婚活", item: "https://mu-su-bi-ba.com/knowledge/hirakata/" },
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

export default function KnowledgeHirakata() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const mid = totals.length / 2;
  const median = totals.length % 2 === 0 ? (totals[mid - 1] + totals[mid]) / 2 : totals[Math.floor(mid)];
  const below = totals.filter((t) => t < 399200).length;
  const city = vital[0];
  const pref = vital[vital.length - 1];
  const young = census.slice(0, 3);
  const sumM = young.reduce((s, c) => s + c.cM, 0);
  const sumF = young.reduce((s, c) => s + c.cF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "枚方市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          枚方市の婚活の場と費用：市内の結婚相談所8件の料金、結婚等新生活支援事業、なにわ縁結び、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月20日（料金・制度・事業の状況は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />枚方市の婚活は、市内の民間相談所と府の「なにわ縁結び」が主な選択肢です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ公式サイトに掲載されている枚方市内の加盟相談所は<strong>8件</strong>です。公表料金から成婚料込みの1年総額を計算すると<strong>中央値は508,200円</strong>（349,800円〜655,600円）で、全国22社の中央値399,200円より約10.9万円高く、下回るのは1件でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>府の公的な婚活支援<strong>「なにわ縁結び」</strong>は<strong>登録料38,500円（2年間・29歳以下は27,500円）、月会費0円</strong>で利用できます。2026年12月20日時点で受付停止のお知らせはありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後の住まいには、市の<strong>結婚等新生活支援事業（1世帯30万円まで）</strong>があります。令和8年度に婚姻届が受理された夫婦（ともに39歳以下・所得合計500万円未満など）が対象です。市主催の婚活イベントは公式サイトで確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>枚方市の婚姻件数は2025年に1,234件で、2019年から約21.8%減りました。府全体（約12.4%減）より減り方が大きくなっています。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>枚方市にお住まいの方が利用できる婚活の場と支援</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場・支援</th><th className={th}>費用・金額</th><th className={th}>対象</th><th className={th}>2026年12月20日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={IBJ_CITY_URL} {...ext}>市内のIBJ加盟相談所</a><br />（民間・8件）</td><td className={td}>1年総額の中央値 508,200円（349,800円〜655,600円）</td><td className={td}>各相談所の入会条件による</td><td className={td}>相談所ごとの料金は下の表のとおり</td></tr>
                  <tr className={tr}><td className={td}><a href={NANIWA_URL} {...ext}>なにわ縁結び</a><br />（大阪府・JBA）</td><td className={td}>登録料 38,500円（29歳以下 27,500円）・2年間。月会費0円。お見合い料1回6,600円、成婚料66,000円</td><td className={td}>20歳以上の独身で、府内に在住・在勤・在学または移住の意思がある方</td><td className={td}>受付中（停止のお知らせなし）</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所<br />（当サイト実査22社）</td><td className={td}>1年総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                  <tr className={tr}><td className={td}><a href={SHINSEIKATSU_URL} {...ext}>枚方市結婚等新生活支援事業</a></td><td className={td}>1世帯30万円まで（住居費・リフォーム費用・引越費用）</td><td className={td}>令和8年度に婚姻届が受理され、夫婦ともに39歳以下、所得合計500万円未満など</td><td className={td}>令和8年6月1日〜原則令和9年2月28日に受付中</td></tr>
                  <tr className={tr}><td className={td}><a href={PREF_ENJOY_URL} {...ext}>おおさか結婚縁ジョイパス</a><br />（大阪府）</td><td className={td}>協賛店で割引などの特典</td><td className={td}>府内在住の結婚後1年以内の世帯、1年以内に結婚を予定しているカップル</td><td className={td}>専用サイトで申込み</td></tr>
                  <tr className={tr}><td className={td}>市主催の婚活イベント</td><td className={td}>—</td><td className={td}>—</td><td className={td}>市の公式サイトで確認できませんでした</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも2026年12月20日確認）。市内8件と22社の総額は、1年で成婚退会した場合の当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市内の結婚相談所8件の料金を集計し、公式サイトと照合しました</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで枚方市の加盟相談所を調べたところ、2026年12月20日時点で{shops.length}件が掲載されていました。各相談所のページに掲載された料金プラン（計10プラン）から、1年間活動して成婚した場合の総額を「入会時初期費用＋月会費×12か月＋成婚料」で計算しています。相談所ごとに、プラン名に職業・家族構成・年代などの条件が書かれていないプランのうち、総額が最も低いものを代表値としました。さらに、IBJに公式サイトの掲載がある7件について、公式サイトの料金表を開いて金額を照合しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>所在地の目安</th><th className={th}>プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料</th><th className={th}>1年総額</th><th className={th}>公式サイトとの照合</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={td}><a href={ibjShopUrl(s.id)} {...ext}>{s.name}</a></td><td className={td}>{s.area}</td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{s.omiai || "掲載なし"}</td><td className={td}>{num(total(s))}円</td><td className={td}>{s.check}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>※金額はIBJの掲載値です。「付近」はIBJの掲載が町名までの相談所です。がじゅまる木は、IBJに「保育士・看護師さん応援コース」（1年総額378,400円）と「シングルマザー応援コース」（同341,000円）も掲載していますが、職業・家族構成の条件があるため代表値から除いています。</p>
            <p>
              8件の1年総額の中央値は{num(median)}円で、当サイトが料金を確認した全国22社の中央値399,200円より約10.9万円高い水準です。399,200円を下回る相談所は8件中{below}件でした。項目別の中央値は初期費用104,500円、月会費15,250円、成婚料210,000円です。成婚料は165,000円（2件）から330,000円（1件）まで幅があり、220,000円が3件で最も多くなっています。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">公式サイトとの照合で分かったこと</h3>
            <p>
              和縁（入会金66,000円＋22,000円、月会費14,000円、成婚料200,000円）、5star縁結び、Hyper Bridal Gate（入会金148,500円＋登録料49,500円、月会費19,800円、成婚料220,000円）、がじゅまる木（公式での名称はスタンダードコース。入会金・システム登録料・活動サポート費の計176,000円）は、IBJの掲載と同じ金額でした。
            </p>
            <p>
              一方、3件は公式サイトの金額がIBJの掲載と異なりました。婚活サポート Tea For Twoは公式の月会費が8,800円で、トップページには「2026年3月末まで」のモニターキャンペーンとして「月々4,400円」の表示が残っています。ハピラブ結婚相談所は公式の「新マイペースプラン」の初期費用が44,000円（IBJの掲載は110,000円）、ブライダルサロン Blessingは公式の入会金220,000円＋登録料33,000円・成婚料110,000円（IBJの掲載は初期費用165,000円・成婚料165,000円）です。公式サイトの金額を優先して1年総額を計算し直すと、範囲は382,800円〜655,600円となりますが、中央値は508,200円で変わらず、399,200円を下回るのは1件（ハピラブ）です。
            </p>
            <p>
              5star縁結びの公式サイトには、IBJに掲載のない「5star縁結びプラン」（初年度440,000円を原則一括払い、成婚料0円）も掲載されており、12か月で成婚した場合はスタンダードプラン（517,000円）より77,000円少なくなると説明されています。所在地は、枚方市駅周辺2件、くずは駅・楠葉付近2件、牧野駅・長尾駅・岡南町付近・堤町付近が各1件です（IBJの掲載による当サイト集計）。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「大阪府枚方市のおすすめ結婚相談所一覧」</a>と各相談所ページ（表内のリンク）、各相談所の公式サイトの料金ページ（いずれも2026年12月20日確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。IBJの掲載ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。1年総額にはお見合い料・オプション費用・更新料を含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>枚方市結婚等新生活支援事業（令和8年度）</h2>
          <div className={body}>
            <p>
              枚方市は、結婚に伴って新しく生活を始める夫婦を対象に、住まいにかかる費用を補助しています。枚方市パートナーシップ宣誓制度を利用する世帯も対象です。担当は子ども未来部 子ども青少年政策課です。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（2026年12月20日時点）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>補助上限額</td><td className={td}>1新婚夫婦あたり30万円</td></tr>
                  <tr className={tr}><td className={td}>婚姻の時期・年齢</td><td className={td}>令和8年4月1日〜令和9年3月31日に婚姻届が受理され、婚姻日に夫婦ともに39歳以下</td></tr>
                  <tr className={tr}><td className={td}>所得</td><td className={td}>令和7年中の夫婦の所得の合計が500万円未満（市は給与年収の目安を約670万円未満と案内。申込み時に無職の方は所得0円として計算、貸与型奨学金の返済額は控除）</td></tr>
                  <tr className={tr}><td className={td}>対象の経費</td><td className={td}>住宅の取得費用（建物部分）、賃借費用（賃料・共益費・敷金・礼金・仲介手数料）、所有する住宅のリフォーム費用、引越費用。令和8年度中に支払ったもの</td></tr>
                  <tr className={tr}><td className={td}>そのほかの主な条件</td><td className={td}>市内の新居に夫婦の住民票があること、夫婦2人ともライフデザイン支援講座の受講など指定の取組みを行っていること、市税の滞納がないこと、過去に同種の補助を受けていないこと</td></tr>
                  <tr className={tr}><td className={td}>申込み</td><td className={td}>事前に子ども青少年政策課に相談のうえ、令和8年6月1日から原則令和9年2月28日まで（令和9年3月の婚姻などは3月31日まで）に持参または郵送。電話 072-841-1375</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の令和8年度の交付金実施計画書では、支給実績が支給見込み世帯数に占める割合が62.7%（令和6年度）、事業の認知度が62.2%（同）と記載されており、令和8年度はそれぞれ80%・73%を目標としています。予算の残りは公式サイトに掲載されていないため、新居の契約前に担当課へ受付状況をご確認ください。
            </p>
            <p className={src}>出典：<a href={SHINSEIKATSU_URL} {...ext}>枚方市「枚方市結婚等新生活支援事業」（2026年9月3日更新）</a>・<a href={SHINSEIKATSU_PDF} {...ext}>「R8 申込概要」（PDF）</a>・<a href={KEIKAKU_PDF} {...ext}>「地域少子化対策重点推進交付金 実施計画書」（PDF）</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>大阪府の結婚支援と、枚方市が窓口となる交流会</h2>
          <div className={body}>
            <p>
              大阪府の婚活支援として、府と一般社団法人日本結婚相談協会（JBA）が事業連携する「なにわ縁結び」があります。JBAのマッチングシステムによる条件検索・AIマッチングと、結婚カウンセラーによるオンラインのサポートを受けられます。登録料は2年間で38,500円（29歳以下は27,500円、更新料11,000円）、月会費は0円で、お見合い料（1回6,600円）、立ち合い（希望時1回1,100円）、相談（30分以上1回3,300円）、成婚料（66,000円）がその都度かかります。2026年12月20日時点の公式サイトのお知らせは婚活イベントの告知（直近は2026年12月14日）で、受付停止の案内はありません。
            </p>
            <p>
              枚方市は、府が2019年7月に立ち上げた「おおさか結婚応援ネットワーク」のキックオフ会議に参加した府内17市町の1つです。結婚後の世帯向けには、府の「おおさか結婚縁ジョイパス」（協賛店で特典を受けられるカード。結婚後1年に達した最初の3月31日まで有効）もあります。
            </p>
            <p>
              このほか、枚方市の友好都市である北海道別海町が、酪農青年と独身女性の交流会「菊と緑の会 in べつかい」を1984年から毎年開いており、枚方市観光交流課が資料請求と応募の窓口になっています。市の報道提供資料によると、これまでの42回で664人の女性が参加し、97組が結婚しています。2026年の第43回は10月9日〜12日（3泊4日、参加費3万円、募集6人）で、応募は8月7日消印で締め切られました。
            </p>
            <p className={src}>出典：<a href={NANIWA_URL} {...ext}>なにわ縁結び トップページ</a>・<a href={NANIWA_PLAN_URL} {...ext}>「料金プラン」</a>、<a href={PREF_NETWORK_URL} {...ext}>大阪府「おおさか結婚応援ネットワークについて」（2026年9月24日更新）</a>・<a href={PREF_ENJOY_URL} {...ext}>「おおさか結婚縁ジョイパスについて」（2026年7月9日更新）</a>、<a href={KIKU_PDF} {...ext}>枚方市 報道提供資料「第43回菊と緑の会 独身女性の参加者を募集」（2026年5月29日）</a>（いずれも2026年12月20日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>枚方市の婚姻件数（2019年と2025年、近隣市との比較）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>2019年の婚姻</th><th className={th}>2025年の婚姻</th><th className={th}>増減率</th></tr></thead>
                <tbody>
                  {vital.map((v) => (
                    <tr key={v.name} className={tr}><td className={td}>{v.name}</td><td className={td}>{num(v.y2019)}件</td><td className={td}>{num(v.y2025)}件</td><td className={td}>{rate(v.y2019, v.y2025)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              枚方市の婚姻件数は、2019年の{num(city.y2019)}件から2025年の{num(city.y2025)}件へ約{Math.abs(Number(rate(city.y2019, city.y2025)))}%減りました。大阪府全体の減少率は約{Math.abs(Number(rate(pref.y2019, pref.y2025)))}%で、府の婚姻件数に占める枚方市の割合は{((city.y2019 / pref.y2019) * 100).toFixed(2)}%から{((city.y2025 / pref.y2025) * 100).toFixed(2)}%に下がっています。近隣では高槻市（約23.4%減）・交野市（約23.9%減）も同程度に減った一方、寝屋川市は約9.8%減にとどまりました。2025年の件数は、大阪市・堺市・東大阪市・吹田市・豊中市・茨木市・高槻市に次いで府内33市のうち8番目です。
            </p>
            <p>
              婚姻件数は住所地で集計した届出の件数で、人口規模や年齢構成、転出入の影響も受けるため、この統計だけで減少の理由を断定することはできません。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（27大阪府）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>（e-Stat、2026年12月20日確認）。増減率・割合・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>枚方市の年代別の未婚率と未婚者の人数</h2>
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
              枚方市の未婚率は、30〜44歳では男女とも大阪府の値との差が1ポイント前後に収まっています。25〜29歳は男性73.7%・女性66.2%で、府（71.2%・64.0%）と全国（72.9%・62.4%）をいずれも上回ります。25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です。同じ計算で大阪府は約1.09人、全国は約1.29人で、枚方市は府と同じく、未婚の男女の人数の差が全国より小さい構成です。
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
              <li><strong>枚方市が主催する婚活イベント</strong>：市の公式サイトでは案内を確認できませんでした。市内の相談所の公式サイトには「枚方婚活実行委員会主催」の恋活パーティーに関するお知らせ（2026年2月）がありますが、主催団体の公式情報を確認できていないため、本文には掲載していません。</li>
              <li><strong>結婚等新生活支援事業の予算の残り</strong>：公式サイトに掲載がありません。子ども青少年政策課（072-841-1375）にご確認ください。</li>
              <li><strong>ブライダル南の公式サイトの料金表</strong>：IBJにURLの掲載がないため、IBJの掲載料金のみで集計しています。</li>
              <li><strong>2020〜2024年の各年の婚姻件数</strong>：本ページでは2019年と2025年の確定数のみを比較しています。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/osaka/" className={pill}>大阪の結婚相談所</Link>
            <Link href="/knowledge/izumisano/" className={pill}>泉佐野市の婚活</Link>
            <Link href="/knowledge/kansai/" className={pill}>関西の公的な結婚支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/higashiosaka/" className={pill}>東大阪の婚活と相談所の料金</Link>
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

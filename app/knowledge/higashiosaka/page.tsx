import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-21 確認）。
// ・IBJ 加盟相談所：IBJ「大阪府東大阪市のおすすめ結婚相談所一覧」https://www.ibjapan.com/area/osaka/higashiosaka/（相談所数7件）と
//   各相談所ページ https://www.ibjapan.com/area/osaka/<加盟番号>/ の料金プラン（7件・15プラン）。
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（成婚料込み。お見合い料・オプション・更新料は含まない。兄弟ページ hirakata・koshigaya・nerima と同じ定義）。
//   各相談所の代表値は「プラン名・説明に年代などの条件が書かれていないプラン」のうち1年総額が最も低いもの
//   （条件語：20代・30代・U29・U35・29歳・39歳・若者・初心者・シングル・限定・保育士・看護師。
//    除外：アイカタ「20代応援プラン」、婚活パートナー Syuri「U35応援プラン」「初心者応援プラン（最大2カ月）」、小阪マリアージュ「若者応援プラン（34才まで）」）。
//   Groovin は IBJ 掲載が「若者応援プラン（20・30代の方限定）」1件のみのため、そのプランを代表値とした。
//   中央値は7件の4番目 = 369,600円。元の行：ibj_plans.csv（全15プラン）・ibj_shop_summary.csv（代表値）。scripts/ibjplans.py・agg.py
// ・公式サイトとの照合（official_check.csv・scripts/official_recalc.py）：mimiブライダル mimibridal-osaka.com/course-and-price・良縁 春の会 harunokai.com・
//   アイカタ aikata-marriage.com/service・Scena scena-marriage.com/service-price（headless）・Groovin enishi-groovin.jp。
//   婚活パートナー Syuri・小阪マリアージュは IBJ に公式URLの掲載なしで未照合。公式の金額を優先した場合の中央値は418,000円（303,600〜488,000円）。
// ・東大阪市「【恋トライ2026】第1弾・婚活イベントを開催します」（ID:45317、2026年12月9日更新・終了表示）、
//   「【恋トライ2026】第2弾・婚活イベント＆フォトウエディングを開催します」（ID:40702、2026年11月24日更新）、
//   「令和8年度東大阪市結婚支援事業業務に係る公募型プロポーザルの選定結果」（ID:45086）、「市の結婚支援事業で出会ったカップルが入籍」（ID:24572）、
//   「【大阪府公民連携事業】婚活事業『なにわ縁結び』」（ID:44668）、「地域少子化対策重点推進交付金（令和7年度実施事業）実施計画総括表」（507keikaku.pdf）
// ・なにわ縁結び（大阪府×JBA）トップ・料金プラン（osaka-marriage.jp）
// ・婚姻件数・離婚件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（27大阪府）e-Stat CSV（fileKind=1）
//   2019=000031981483 / 2025=000040503619。元の行：vital_rows.csv（scripts/vital.py）。増減率・割合・順位は当サイト算出（府内33市中の順位）。
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出（census_rows.csv・census_calc.csv）
// ・民間22社の1年総額：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const IBJ_CITY_URL = "https://www.ibjapan.com/area/osaka/higashiosaka/";
const ibjShopUrl = (id: string) => `https://www.ibjapan.com/area/osaka/${id}/`;
const KOI1_URL = "https://www.city.higashiosaka.lg.jp/0000045317.html";
const KOI2_URL = "https://www.city.higashiosaka.lg.jp/0000040702.html";
const PROPOSAL_URL = "https://www.city.higashiosaka.lg.jp/0000045086.html";
const COUPLE_URL = "https://www.city.higashiosaka.lg.jp/0000024572.html";
const CITY_NANIWA_URL = "https://www.city.higashiosaka.lg.jp/0000044668.html";
const KEIKAKU_PDF = "https://www.city.higashiosaka.lg.jp/cmsfiles/contents/0000021/21027/507keikaku.pdf";
const NANIWA_URL = "https://osaka-marriage.jp/";
const NANIWA_PLAN_URL = "https://osaka-marriage.jp/membership/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503619";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981483";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJ掲載の東大阪市内7件。各相談所の代表プラン（上記の規則）。omiai は IBJ 掲載のお見合い料（"" は掲載なし）。check は公式サイトとの照合結果
const shops = [
  { id: "92828", name: "Groovin（グルーヴィン）", area: "高井田元町付近", plan: "若者応援プラン※", ini: 55000, mo: 8800, se: 165000, omiai: "0円", check: "初期費用が相違（公式 33,000円）" },
  { id: "82392", name: "mimiブライダル", area: "長瀬駅 徒歩6分", plan: "マイペースプラン", ini: 55000, mo: 6600, se: 220000, omiai: "1回3,850円", check: "一致" },
  { id: "24864", name: "良縁 春の会", area: "新石切駅 徒歩11分", plan: "オススメプラン", ini: 60000, mo: 8000, se: 200000, omiai: "", check: "相違（公式の基本プランは1年総額418,000円）" },
  { id: "47161", name: "小阪マリアージュ", area: "小阪本町付近", plan: "スタンダードプラン", ini: 88000, mo: 8800, se: 176000, omiai: "1回2,750円", check: "未照合" },
  { id: "41526", name: "アイカタ", area: "長堂付近", plan: "アイカタプラン", ini: 55000, mo: 16500, se: 165000, omiai: "", check: "一致" },
  { id: "32237", name: "結婚相談所Scena", area: "下小阪付近", plan: "The Scena", ini: 88000, mo: 11000, se: 220000, omiai: "0円", check: "一致" },
  { id: "21465", name: "婚活パートナー Syuri", area: "大蓮北付近", plan: "スタンダードプラン", ini: 110000, mo: 15000, se: 198000, omiai: "0円", check: "未照合" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（27大阪府）の婚姻件数
const vital = [
  { name: "東大阪市", y2019: 2474, y2025: 2172 },
  { name: "八尾市", y2019: 1239, y2025: 938 },
  { name: "大東市", y2019: 610, y2025: 446 },
  { name: "大阪市", y2019: 18463, y2025: 17403 },
  { name: "大阪府", y2019: 46395, y2025: 40655 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は東大阪市の未婚者数、率は配偶関係不詳を除いて算出（市／府／全国）
const census = [
  { age: "25〜29歳", cM: 7370, cF: 6859, rM: "71.2%", rF: "63.1%", kM: "71.2%", kF: "64.0%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 5173, cF: 4061, rM: "48.7%", rF: "38.5%", kM: "44.7%", kF: "37.1%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 4125, cF: 3036, rM: "36.5%", rF: "26.3%", kM: "32.6%", kF: "25.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 4178, cF: 3083, rM: "31.4%", rF: "22.5%", kM: "27.8%", kF: "21.7%", jM: "29.1%", jF: "19.4%" },
];

export const metadata: Metadata = {
  title: "東大阪の婚活｜市内の結婚相談所7件の1年総額は中央値369,600円、市の婚活イベントは参加費1,500円",
  description:
    "東大阪市内のIBJ加盟相談所7件の公表料金から成婚料込みの1年総額を計算し、中央値369,600円を算出しました。市の婚活イベント「恋トライ2026」、なにわ縁結びの料金、婚姻件数と未婚率も公式情報で掲載しています。",
  alternates: { canonical: "/knowledge/higashiosaka/" },
};

const faqs = [
  {
    q: "東大阪市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJ公式サイトに掲載されている東大阪市内の加盟相談所7件について、年代などの条件がないプランのうち最も安いものの1年総額（入会時初期費用＋月会費12か月分＋成婚料）を当サイトで計算したところ、中央値は369,600円、範囲は325,600円〜488,000円でした。当サイトが料金を確認した全国22社の中央値399,200円を下回ったのは7件中4件です。ただし、照合できた5件のうち2件は公式サイトの金額がIBJの掲載と異なり、公式の金額を優先すると中央値は418,000円になります。お見合い料やオプション費用は含んでいません（2026年12月21日確認）。",
  },
  {
    q: "東大阪市が主催する婚活イベントはありますか？",
    a: "東大阪市は平成28年度から結婚支援事業を行っており、令和8年度は「恋トライ2026」として婚活イベントを開いています。第1弾の枚岡神社での婚活イベント（令和8年11月28日、28〜39歳、参加費1,500円）は終了しました。第2弾の「冬の運動会婚活 in東大阪アリーナ」は令和9年1月31日開催で、市内在住または市内への居住を検討している25〜36歳の独身の方が対象、定員は男女各30名、参加費は1,500円です。申込みは令和8年12月24日12時から受け付けます（2026年12月21日確認）。",
  },
  {
    q: "東大阪市に新婚世帯向けの補助金はありますか？",
    a: "2026年12月21日時点で、東大阪市の公式サイトでは結婚新生活支援事業（住居費や引越費用の補助）の案内を確認できませんでした。市の「地域少子化対策重点推進交付金（令和7年度実施事業）実施計画総括表」に記載されている事業も、婚活イベントとフォトウェディングの2つです。結婚した夫婦向けには、令和5年度以降に市へ婚姻届を提出した夫婦を対象とする無料のフォトウエディング（令和9年2月28日、15組）があります。",
  },
  {
    q: "大阪府の公的な婚活支援はありますか？",
    a: "大阪府と一般社団法人日本結婚相談協会（JBA）が連携する「なにわ縁結び」があり、東大阪市の公式サイトでも案内されています。府内に在住・在勤・在学または移住の意思がある20歳以上の独身の方が対象で、登録料は2年間で38,500円（29歳以下は27,500円）、月会費は0円、お見合い料は1回6,600円、成婚料は66,000円です。2026年12月21日時点で、公式サイトに受付停止のお知らせはありません。",
  },
  {
    q: "東大阪市の婚姻件数は減っていますか？",
    a: "人口動態統計によると、東大阪市の婚姻件数は2019年の2,474件から2025年の2,172件へ約12.2%減りました。大阪府全体の減少率（約12.4%）とほぼ同じで、2025年の件数は大阪市・堺市に次いで府内33市のうち3番目です。",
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
  headline: "東大阪市の婚活の場と費用：市内の結婚相談所7件の料金、市の婚活イベント「恋トライ2026」、なにわ縁結び、婚姻件数と未婚率",
  description:
    "東大阪市内のIBJ加盟相談所7件の料金の集計と公式サイトとの照合、東大阪市の婚活イベント「恋トライ2026」、大阪府の「なにわ縁結び」、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/higashiosaka/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "東大阪市の婚活", item: "https://mu-su-bi-ba.com/knowledge/higashiosaka/" },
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

export default function KnowledgeHigashiosaka() {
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
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "東大阪市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          東大阪市の婚活の場と費用：市内の結婚相談所7件の料金、市の婚活イベント「恋トライ2026」、なにわ縁結び、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月21日（料金・イベント・事業の状況は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />東大阪市では、市内の民間相談所に加えて、市の婚活イベントと府の「なにわ縁結び」を利用できます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ公式サイトに掲載されている東大阪市内の加盟相談所は<strong>7件</strong>です。公表料金から成婚料込みの1年総額を計算すると<strong>中央値は369,600円</strong>（325,600円〜488,000円）で、全国22社の中央値399,200円を下回る相談所が4件ありました。公式サイトの金額を優先すると中央値は418,000円です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東大阪市は<strong>市主催の婚活イベント「恋トライ2026」</strong>を開いています。次回は<strong>令和9年1月31日の運動会婚活（25〜36歳・参加費1,500円）</strong>で、申込みは令和8年12月24日12時から始まります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>府の<strong>「なにわ縁結び」</strong>は<strong>登録料38,500円（2年間・29歳以下は27,500円）、月会費0円</strong>です。2026年12月21日時点で受付停止のお知らせはありません。市の結婚新生活支援事業（住居費の補助）は公式サイトで確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東大阪市の婚姻件数は2025年に2,172件で府内33市のうち3番目に多く、2019年からの減少率（約12.2%）は府全体（約12.4%）とほぼ同じです。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>東大阪市にお住まいの方が利用できる婚活の場と支援</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場・支援</th><th className={th}>費用・金額</th><th className={th}>対象</th><th className={th}>2026年12月21日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={IBJ_CITY_URL} {...ext}>市内のIBJ加盟相談所</a><br />（民間・7件）</td><td className={td}>1年総額の中央値 369,600円（325,600円〜488,000円）。公式サイトの金額を優先すると418,000円</td><td className={td}>各相談所の入会条件による</td><td className={td}>相談所ごとの料金は下の表のとおり</td></tr>
                  <tr className={tr}><td className={td}><a href={KOI2_URL} {...ext}>恋トライ2026 第2弾 運動会婚活</a><br />（東大阪市）</td><td className={td}>参加費 1,500円</td><td className={td}>市内在住または市内への居住を検討している25〜36歳の独身の方（男女各30名・先着順）</td><td className={td}>令和9年1月31日開催。令和8年12月24日12時から申込み受付</td></tr>
                  <tr className={tr}><td className={td}><a href={NANIWA_URL} {...ext}>なにわ縁結び</a><br />（大阪府・JBA）</td><td className={td}>登録料 38,500円（29歳以下 27,500円）・2年間。月会費0円。お見合い料1回6,600円、成婚料66,000円</td><td className={td}>20歳以上の独身で、府内に在住・在勤・在学または移住の意思がある方</td><td className={td}>受付中（停止のお知らせなし）</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所<br />（当サイト実査22社）</td><td className={td}>1年総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                  <tr className={tr}><td className={td}><a href={KOI2_URL} {...ext}>恋トライ2026 フォトウエディング</a><br />（東大阪市）</td><td className={td}>無料</td><td className={td}>令和5年度以降に市へ婚姻届を提出した夫婦（令和8年度中の婚姻予定を含む）・15組</td><td className={td}>令和9年2月28日開催。令和8年12月24日〜令和9年1月24日に申込み（多数の場合は抽選）</td></tr>
                  <tr className={tr}><td className={td}>市の結婚新生活支援事業</td><td className={td}>—</td><td className={td}>—</td><td className={td}>市の公式サイトで確認できませんでした</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも2026年12月21日確認）。市内7件と22社の総額は、1年で成婚退会した場合の当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市内の結婚相談所7件の料金を集計し、公式サイトと照合しました</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで東大阪市の加盟相談所を検索したところ、2026年12月21日時点で{shops.length}件が掲載されていました。各相談所のページにある料金プラン（計15プラン）を使い、1年間活動して成婚した場合の総額を「入会時初期費用＋月会費×12か月＋成婚料」で計算しています。プラン名や説明に年代などの条件があるプランは除き、残ったプランのうち総額が最も低いものを各相談所の代表値としました。IBJに公式サイトのURLが掲載されている5件は、公式サイトの料金ページとも金額を照合しています。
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
            <p className={src}>※金額はIBJの掲載値で、1年総額の低い順に並べています。「付近」はIBJの掲載が町名までの相談所です。Groovinは、IBJに掲載されているプランが「若者応援プラン」（IBJの注記は「20・30代の方限定」）の1件のみのため、このプランで集計しています。小阪マリアージュの「若者応援プラン」（34才まで・1年総額297,000円）、婚活パートナー Syuriの「U35応援プラン」（同386,000円）と「初心者応援プラン」（最大2カ月）、アイカタの「20代応援プラン」は代表値から除いています。</p>
            <p>
              7件の1年総額の中央値は{num(median)}円で、当サイトが料金を確認した全国22社の中央値399,200円より29,600円低い水準です。399,200円を下回る相談所は7件中{below}件でした。項目別の中央値は初期費用60,000円、月会費8,800円、成婚料198,000円です。初期費用は55,000円が3件で最も多く、月会費は6,600円から16,500円まで約2.5倍の開きがあります。月会費が1万円を下回る4件のうち、mimiブライダルと小阪マリアージュはお見合いのたびにお見合い料がかかるプランで、この費用は1年総額に含まれていません。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">公式サイトとの照合で分かったこと</h3>
            <p>
              mimiブライダル（入会金22,000円＋登録料33,000円、月会費6,600円、お見合費1回3,850円、成婚料220,000円）、アイカタ、結婚相談所Scena（1プラン制で入会金88,000円・月会費11,000円・成婚料220,000円）は、IBJの掲載と同じ金額でした。mimiブライダルの公式サイトでは、お見合い料が無料のベーシックプラン（月会費13,200円）について、月に2回以上お見合いをする場合はマイペースプランより安くなると説明しています。アイカタの公式サイトには、入会金・登録料55,000円のほかにサポート費11,000円と更新料5,500円も記載されています（サポート費の支払時期は記載を確認できませんでした）。
            </p>
            <p>
              一方、2件は公式サイトの金額がIBJの掲載と異なりました。良縁 春の会の公式サイトで「おすすめ・基本プラン」とされている春爛漫プランは、入会初期費用66,000円・月会費11,000円・成婚料220,000円（1年総額418,000円）です。IBJの掲載と同じ成婚料200,000円は、公式では29歳以下限定の「U29割プラン」（入会初期費用66,000円・月会費8,800円）の金額です。Groovinは公式サイトの入会金が33,000円（IBJの掲載は初期費用55,000円）で、公式サイトに年齢条件の記載はありません。公式サイトの金額を優先して計算し直すと、中央値は418,000円（303,600円〜488,000円）となり、399,200円を下回るのは3件です。
            </p>
            <p>
              IBJに掲載された所在地の町名は、小阪本町・下小阪・高井田元町・長堂・大蓮北・源氏ケ丘（長瀬駅 徒歩6分）・東石切町（新石切駅 徒歩11分）で、7件とも町名が異なります。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「大阪府東大阪市のおすすめ結婚相談所一覧」</a>と各相談所ページ（表内のリンク）、各相談所の公式サイトの料金ページ（いずれも2026年12月21日確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。IBJの掲載ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。1年総額にはお見合い料・オプション費用・更新料を含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>東大阪市の結婚支援事業「恋トライ2026」</h2>
          <div className={body}>
            <p>
              東大阪市は、結婚を希望する方に出会いの場を提供する「東大阪市結婚支援事業」を平成28年度から行っています。平成30年12月の市の婚活イベントで知り合った市内在住のカップルが入籍し、市長に報告したことも市の公式サイトで紹介されています。令和8年度は「恋トライ2026」と題して、婚活イベント2回とフォトウエディング1回を予定しています。運営は公募型プロポーザルで選ばれた株式会社トータルマリアージュサポートに委託されており、担当は都市魅力産業スポーツ部 国際観光室です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>イベント</th><th className={th}>日時・場所</th><th className={th}>対象・定員</th><th className={th}>参加費</th><th className={th}>状況（2026年12月21日時点）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>第1弾 秋の恋めぐり婚活in枚岡神社</td><td className={td}>令和8年11月28日（土）13時〜16時15分・枚岡神社</td><td className={td}>市内在住または居住を検討している28〜39歳の独身男女・各18名</td><td className={td}>1,500円</td><td className={td}>終了</td></tr>
                  <tr className={tr}><td className={td}>第2弾 冬の運動会婚活 in東大阪アリーナ</td><td className={td}>令和9年1月31日（日）12時15分〜16時45分・東大阪アリーナ（近鉄奈良線 八戸ノ里駅から約850m）</td><td className={td}>市内在住または居住を検討している25〜36歳の独身男女・各30名（先着順）</td><td className={td}>1,500円</td><td className={td}>令和8年12月24日12時から令和9年1月31日まで申込み受付</td></tr>
                  <tr className={tr}><td className={td}>日本庭園 フォトウエディング in鴻池新田会所</td><td className={td}>令和9年2月28日（日）9時45分〜16時30分・鴻池新田会所</td><td className={td}>令和5年度以降に市へ婚姻届を提出した夫婦（令和8年度中の婚姻予定を含む）・15組</td><td className={td}>無料</td><td className={td}>令和8年12月24日12時〜令和9年1月24日23時59分に申込み（多数の場合は抽選）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              運動会婚活はボッチャなどの種目にチームで取り組む形式で、市は「運動が得意でない方も気軽に参加できます」と案内しています。申込みは特設ウェブサイトのほか、運営委託先への電話でも受け付けています。対象年齢は回によって異なり、第1弾は28〜39歳、第2弾は25〜36歳です。37歳以上の方は第2弾の対象外となるため、府の「なにわ縁結び」や民間の相談所と併せてご検討ください。
            </p>
            <p>
              市の「地域少子化対策重点推進交付金（令和7年度実施事業）実施計画総括表」には、婚活イベント（1回あたりの定員30人・参加費1,500円）とフォトウェディングの2事業が記載されています。同計画には委託事業者の選定について「近年参加事業者が１社のみとなっており、競争が成立していない状況」との課題が書かれていましたが、令和8年度のプロポーザルには4事業者が参加しています。なお、同総括表に結婚新生活支援事業の記載はなく、市の公式サイトでも住居費や引越費用の補助の案内は確認できませんでした。
            </p>
            <p className={src}>出典：<a href={KOI1_URL} {...ext}>東大阪市「【恋トライ2026】第1弾・婚活イベントを開催します」（2026年12月9日更新）</a>・<a href={KOI2_URL} {...ext}>「【恋トライ2026】第2弾・婚活イベント＆フォトウエディングを開催します」（2026年11月24日更新）</a>・<a href={PROPOSAL_URL} {...ext}>「令和8年度東大阪市結婚支援事業業務に係る公募型プロポーザルの選定結果」</a>・<a href={COUPLE_URL} {...ext}>「市の結婚支援事業で出会ったカップルが入籍」</a>・<a href={KEIKAKU_PDF} {...ext}>「地域少子化対策重点推進交付金（令和7年度実施事業）実施計画総括表」（PDF）</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>大阪府の「なにわ縁結び」</h2>
          <div className={body}>
            <p>
              大阪府は、一般社団法人日本結婚相談協会（JBA）と事業連携し、結婚相談所を利用しやすい料金で提供する「なにわ縁結び」を行っています。東大阪市も公式サイトで府の公民連携事業として紹介しており、市の婚活イベントのページにも案内が載っています。
            </p>
            <p>
              料金は、入会時の登録料が30歳以上38,500円・29歳以下27,500円（いずれも有効期間2年、更新料11,000円）で、月会費はかかりません。活動に応じて、お見合い料（1回6,600円）、立ち合い（希望する場合1回1,100円）、相談（30分以上1回3,300円）、成婚料（66,000円）を支払います。市内の相談所7件の成婚料（165,000円〜220,000円）と比べると、成婚料は3割から4割の水準です。2026年12月21日時点の公式サイトのお知らせは、12月14日掲載の「[大阪府×JBA]婚活イベント が大阪美術倶楽部で開催されました。」が最新で、受付停止の案内はありません。
            </p>
            <p className={src}>出典：<a href={NANIWA_URL} {...ext}>なにわ縁結び トップページ</a>・<a href={NANIWA_PLAN_URL} {...ext}>「料金プラン」</a>、<a href={CITY_NANIWA_URL} {...ext}>東大阪市「【大阪府公民連携事業】婚活事業『なにわ縁結び』」</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>東大阪市の婚姻件数（2019年と2025年、近隣市との比較）</h2>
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
              東大阪市の婚姻件数は、2019年の{num(city.y2019)}件から2025年の{num(city.y2025)}件へ約{Math.abs(Number(rate(city.y2019, city.y2025)))}%減りました。大阪府全体の減少率は約{Math.abs(Number(rate(pref.y2019, pref.y2025)))}%で、府の婚姻件数に占める東大阪市の割合は{((city.y2019 / pref.y2019) * 100).toFixed(2)}%から{((city.y2025 / pref.y2025) * 100).toFixed(2)}%とほぼ横ばいです。隣接する八尾市（約24.3%減）と大東市（約26.9%減）は2割以上減っており、大阪市（約5.7%減）は府全体より減り方が小さくなっています。2025年の件数は、大阪市・堺市に次いで府内33市のうち3番目です。
            </p>
            <p>
              婚姻件数は住所地で集計した届出の件数で、人口規模や年齢構成、転出入の影響も受けます。この統計だけで増減の理由を判断することはできません。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（27大阪府）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>（e-Stat、2026年12月21日確認）。増減率・割合・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>東大阪市の年代別の未婚率と未婚者の人数</h2>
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
              東大阪市の男性の未婚率は、30〜34歳で48.7%、35〜39歳で36.5%、40〜44歳で31.4%で、30歳以上のいずれの年代でも大阪府（44.7%・32.6%・27.8%）より3.6〜4.0ポイント高く、全国の値も上回ります。女性の30歳以上の未婚率も府を上回りますが、府との差は0.6〜1.4ポイントです。25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です。同じ計算で大阪府は約1.09人、全国は約1.29人で、東大阪市は府より男性の割合がやや高い構成です。
            </p>
            <p>
              令和2年（2020年）10月時点の常住者の集計で、結婚を希望しているかどうかは含まれません。実際に婚活をしている方の人数や男女比とは異なる点にご留意ください。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月21日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>東大阪市の結婚新生活支援事業</strong>：市の公式サイトで案内を確認できませんでした。新居の費用補助については、市の担当窓口にご確認ください。</li>
              <li><strong>恋トライ2026の参加者数とカップル成立数</strong>：市の公式サイトに掲載がありません。</li>
              <li><strong>婚活パートナー Syuriと小阪マリアージュの公式サイトの料金表</strong>：IBJにURLの掲載がないため、IBJの掲載料金のみで集計しています。</li>
              <li><strong>アイカタのサポート費11,000円の支払時期</strong>：公式サイトでは確認できなかったため、1年総額には含めていません。</li>
              <li><strong>2020〜2024年の各年の婚姻件数</strong>：本ページでは2019年と2025年の確定数のみを比較しています。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/osaka/" className={pill}>大阪の結婚相談所</Link>
            <Link href="/knowledge/hirakata/" className={pill}>枚方市の婚活</Link>
            <Link href="/knowledge/kansai/" className={pill}>関西の公的な結婚支援</Link>
            <Link href="/knowledge/tondabayashi/" className={pill}>富田林市の婚活</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-21 確認）。
// ・IBJ 加盟相談所：IBJ「千葉県松戸市のおすすめ結婚相談所一覧」https://www.ibjapan.com/area/chiba/matsudo/（相談所数12件・ページ送りなし）と
//   各相談所ページ https://www.ibjapan.com/area/chiba/<加盟番号>/ の料金プラン（12件・27プラン）。オンライン面談・出張面談の可否も各ページの「相談所情報」から集計（オンライン11件・出張9件）。
//   1年総額 = 入会時初期費用 + 月会費×12 + 成婚料（成婚料込み。お見合い料・オプション・更新料は含まない。兄弟ページ koshigaya・katsushika・nerima と同じ定義）。
//   各相談所の代表値は「プラン名に年代の条件（20代）が書かれていないプラン」のうち1年総額が最も低いもの。
//   中央値は12件の6番目と7番目の平均（396,000 + 451,000）÷ 2 = 423,500円。
//   元の行：ibj_plans.csv（全27プラン）・ibj_shop_summary.csv（代表値）・ibj_shop_attrs.csv。scripts/ibjplans.py・agg.py
// ・公式サイトとの照合：フラット結婚相談所（flat-marriage.jp/plan）・誓いの縁（chikainoen.com/service-price）・わんにゃふるマリッジ（wannyaful-marriage.com/service、headless）。
//   婚活処おむすび堂・マリー・エリーは証明書エラー、ブリスリィは接続不可で未照合。
// ・松戸市「結婚新生活住宅支援」（2026年12月1日更新）：最大60万円・申請受付 令和8年6月1日〜令和9年3月31日・予算額の約18%受付済み（令和8年11月30日現在）・要件・対象経費・講座・郵送
// ・松戸市「地域少子化対策重点推進事業（結婚新生活住宅支援事業）について」（2026年4月1日更新）と添付の実施計画書（planR8.pdf）：
//   事業開始 令和3年度・総事業費60,900,000円・新規190世帯見込（うち夫婦ともに29歳以下130世帯）・令和7年度 申請見込107世帯（12月まで実績37世帯）・婚姻件数2,155（R6年）
// ・松戸市「まつどライフデザインの取り組み」（2026年6月5日更新）：まつどDE子育て一日体験（18〜39歳・募集 令和8年6月2日〜令和9年1月31日・NPO法人manma 運営）
// ・千葉県「令和8年度地域少子化対策重点推進交付金」（2026年8月27日更新）：松戸市の事業は 結婚新生活住宅支援事業・高校生と乳幼児のふれあい体験事業・まつどライフデザイン事業
// ・千葉県「地域少子化対策重点推進交付金の活用について」（ページ番号2604・2026年12月16日更新）：令和8年度の県事業7項目
// ・千葉県「千葉県広域連携婚活支援モデル事業『ちば縁むすび』の開催について」（ページ番号890555・発表 2026年12月16日・更新 12月18日）：17市町・4エリア・参加費3,000円・対象・募集期間
// ・東京都「TOKYO縁結び」https://www.futari-story.metro.tokyo.lg.jp/ai-matching/ ：入会条件（都内在住・在勤・在学）・登録料11,000円（2年間）・累計入会申込数 約43,000人（令和8年12月15日時点）。トップのお知らせに停止の告知なし
// ・婚姻件数・離婚件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（12千葉県）e-Stat 各年CSV（fileKind=1）
//   2019=000031981468 / 2020=000032118491 / 2021=000032235732 / 2022=000040101485 / 2023=000040207078 / 2024=000040320340 / 2025=000040503604
//   元の行：vital_rows.csv（scripts/vital.py）。増減率・順位は当サイト算出。
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出（census_rows.csv・census_calc.csv）
// ・民間24社の1年総額：当サイト /knowledge/cost/ の実査値（中央値399,200円・125,400〜807,400円）

const IBJ_CITY_URL = "https://www.ibjapan.com/area/chiba/matsudo/";
const ibjShopUrl = (id: string) => `https://www.ibjapan.com/area/chiba/${id}/`;
const CITY = "https://www.city.matsudo.chiba.jp";
const NEWLIFE_URL = `${CITY}/kurashi/sumai/tatemono_jyosei/marriage_new_life.html`;
const NEWLIFE_PLAN_PAGE_URL = `${CITY}/kurashi/sumai/tatemono_jyosei/marriage.html`;
const NEWLIFE_PLAN_PDF = `${CITY}/kurashi/sumai/tatemono_jyosei/marriage.files/planR8.pdf`;
const LIFEDESIGN_URL = `${CITY}/shisei/keikaku-kousou/matsudo-lifedesign.html`;
const PREF_R8_LIST_URL = "https://www.pref.chiba.lg.jp/kosodate/shoshikataisaku/r8sicyousonzigyou.html";
const PREF_KOUFUKIN_URL = "https://www.pref.chiba.lg.jp/kosodate/syousikakouhukin.html";
const PREF_ENMUSUBI_URL = "https://www.pref.chiba.lg.jp/kodowaka/press/2026/r8konnkatubosyu.html";
const TOKYO_AI_URL = "https://www.futari-story.metro.tokyo.lg.jp/ai-matching/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503604";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981468";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJ掲載の松戸市内12件。各相談所の代表プラン（上記の規則）。omiai は IBJ 掲載のお見合い料（"" は掲載なし）
const shops = [
  { id: "30649", name: "わんにゃふるマリッジ", area: "松戸付近", plan: "ライトプラン", ini: 57200, mo: 5500, se: 100000, omiai: "" },
  { id: "08513", name: "なるみ屋結婚相談所", area: "栗山付近", plan: "シンプルプラン", ini: 50000, mo: 10000, se: 130000, omiai: "" },
  { id: "56910", name: "結婚相談所 マリー・エリー", area: "本町付近", plan: "シルバープラン", ini: 71500, mo: 5500, se: 198000, omiai: "2,200円" },
  { id: "53833", name: "ブリスリィ 松戸", area: "馬橋駅 徒歩15分以上", plan: "スタンダード コース", ini: 50000, mo: 11000, se: 200000, omiai: "" },
  { id: "56433", name: "ステラノット", area: "松戸付近", plan: "ライトプラン", ini: 66000, mo: 11000, se: 198000, omiai: "" },
  { id: "72194", name: "婚活サロンMarich", area: "小金付近", plan: "ライトプラン", ini: 70400, mo: 8800, se: 220000, omiai: "0円" },
  { id: "80195", name: "婚活処おむすび堂", area: "松戸駅 徒歩5分", plan: "とことんサポート", ini: 66000, mo: 11000, se: 253000, omiai: "" },
  { id: "04881", name: "ブライダルオフィス SAKURA", area: "北小金駅 徒歩10分", plan: "ベーシックコース", ini: 77000, mo: 11000, se: 275000, omiai: "5,500円" },
  { id: "58196", name: "フラット結婚相談所", area: "本町付近", plan: "スタンダードプラン", ini: 110000, mo: 16500, se: 220000, omiai: "" },
  { id: "69278", name: "Pair Up", area: "新作付近", plan: "スタンダード", ini: 110000, mo: 16500, se: 220000, omiai: "" },
  { id: "47548", name: "誓いの縁 結婚相談所", area: "東平賀付近", plan: "ライト伴走プラン", ini: 121000, mo: 16500, se: 220000, omiai: "0円" },
  { id: "69785", name: "コネクション", area: "六高台付近", plan: "スタンダード料金", ini: 110000, mo: 19800, se: 275000, omiai: "0円" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（12千葉県）。婚姻件数（松戸市は離婚件数も）
const trend = [
  { year: 2019, city: 2393, divorce: 813, kashiwa: 1881, ichikawa: 3230, funabashi: 3334, pref: 28649 },
  { year: 2020, city: 2082, divorce: 728, kashiwa: 1757, ichikawa: 2739, funabashi: 2888, pref: 24996 },
  { year: 2021, city: 2058, divorce: 768, kashiwa: 1647, ichikawa: 2776, funabashi: 2863, pref: 24234 },
  { year: 2022, city: 2031, divorce: 684, kashiwa: 1669, ichikawa: 2943, funabashi: 3046, pref: 24824 },
  { year: 2023, city: 2038, divorce: 753, kashiwa: 1531, ichikawa: 2648, funabashi: 2830, pref: 23251 },
  { year: 2024, city: 2155, divorce: 718, kashiwa: 1638, ichikawa: 2906, funabashi: 2932, pref: 24093 },
  { year: 2025, city: 2096, divorce: 744, kashiwa: 1707, ichikawa: 3026, funabashi: 3025, pref: 24539 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は松戸市の未婚者数、率は配偶関係不詳を除いて算出（市／県／全国）
const census = [
  { age: "25〜29歳", cM: 8568, cF: 8016, rM: "73.6%", rF: "64.7%", kM: "74.1%", kF: "63.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 5919, cF: 4555, rM: "46.9%", rF: "35.6%", kM: "48.2%", kF: "35.2%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 5038, cF: 3499, rM: "35.8%", rF: "25.1%", kM: "35.9%", kF: "23.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 4869, cF: 3069, rM: "30.5%", rF: "20.0%", kM: "30.7%", kF: "19.1%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 5788, cF: 3436, rM: "29.8%", rF: "17.9%", kM: "28.9%", kF: "17.1%", jM: "27.2%", jF: "17.6%" },
];

export const metadata: Metadata = {
  title: "松戸の婚活｜市内の結婚相談所12件の1年総額は中央値423,500円、新婚補助最大60万円と県の婚活イベント",
  description:
    "松戸市内のIBJ加盟相談所12件の公表料金から成婚料込みの1年総額を計算し、中央値423,500円を算出しました。市の結婚新生活住宅支援（最大60万円）、県の「ちば縁むすび」の参加条件、婚姻件数と未婚率も公式情報で掲載しています。",
  alternates: { canonical: "/knowledge/matsudo/" },
};

const faqs = [
  {
    q: "松戸市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJ公式サイトに掲載されている松戸市内の加盟相談所12件について、年代の条件がないプランのうち最も安いものの1年総額（入会時初期費用＋月会費12か月分＋成婚料）を当サイトで計算したところ、中央値は423,500円、範囲は223,200円〜622,600円でした。当サイトが料金を確認した全国24社の中央値399,200円を下回ったのは12件中6件です。お見合い料・オプション費用・更新料は含んでいません（2026年12月21日確認）。",
  },
  {
    q: "松戸市が主催する婚活イベントや結婚相談はありますか？",
    a: "2026年12月21日時点で、松戸市の公式サイトでは、市が主催する婚活イベントや、独身の方にお相手を紹介する市の結婚相談の案内は確認できませんでした。市が国の地域少子化対策重点推進交付金を使って行っている事業（千葉県の一覧による）は、結婚新生活住宅支援事業・高校生と乳幼児のふれあい体験事業・まつどライフデザイン事業の3つです。",
  },
  {
    q: "松戸市に住んでいると、千葉県の婚活イベント「ちば縁むすび」に参加できますか？",
    a: "ちば縁むすび（2027年2月開催・参加費3,000円）の参画市町は17市町で、松戸市は含まれていません。ただし、葛南・東葛飾エリアの回は船橋市・習志野市・柏市・我孫子市・鎌ケ谷市・白井市に「在住または在勤」の25〜39歳が対象のため、これらの市に勤めている方は対象になります。九十九里エリアと木更津・いすみエリアの回は女性の参加者を県内在住・在勤に限っていないため、条件に合う年齢の松戸市の女性も申し込めます（2026年12月21日確認）。",
  },
  {
    q: "松戸市の新婚世帯向けの補助金はいくらですか？",
    a: "松戸市の結婚新生活住宅支援は、夫婦ともに婚姻日に29歳以下の世帯に60万円、それ以外で夫婦ともに39歳以下の世帯に30万円を上限に、新居の購入費・家賃（最大2か月分）・敷金・礼金・仲介手数料・引越し費用・リフォーム費用を補助します。令和8年1月1日〜令和9年3月31日の婚姻、令和7年の夫婦の合計所得500万円未満、指定講座の夫婦での受講などが要件です。令和8年11月30日現在で予算額の約18％の受付が終わっています。",
  },
  {
    q: "都内に勤めている松戸市民は、東京都のTOKYO縁結びを使えますか？",
    a: "TOKYO縁結び（東京都のAIマッチングシステム）の入会条件は「東京都内に在住・在勤・在学の方」のため、都内に勤めている、または通学している松戸市民は条件を満たします。登録料は2年間で11,000円です。2026年12月21日時点で、公式サイトのお知らせに受付停止の告知はありません。",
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
  headline: "松戸市の婚活の場と費用：市内の結婚相談所12件の料金、新婚世帯への最大60万円の補助、県の婚活イベントの参加条件、婚姻件数と未婚率",
  description:
    "松戸市内のIBJ加盟相談所12件の料金の集計、松戸市の結婚新生活住宅支援、千葉県「ちば縁むすび」とTOKYO縁結びの参加条件、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/matsudo/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "松戸市の婚活", item: "https://mu-su-bi-ba.com/knowledge/matsudo/" },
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

export default function KnowledgeMatsudo() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const mid = totals.length / 2;
  const median = totals.length % 2 === 0 ? (totals[mid - 1] + totals[mid]) / 2 : totals[Math.floor(mid)];
  const below = totals.filter((t) => t < 399200).length;
  const first = trend[0];
  const prev = trend[trend.length - 2];
  const last = trend[trend.length - 1];
  const young = census.slice(0, 3);
  const sumM = young.reduce((s, c) => s + c.cM, 0);
  const sumF = young.reduce((s, c) => s + c.cF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "松戸市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          松戸市の婚活の場と費用：市内の結婚相談所12件の料金、新婚世帯への最大60万円の補助、県の婚活イベントの参加条件、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月21日（料金・イベント・制度の有無は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />松戸市の婚活は、市内の民間相談所が中心で、市の支援は結婚後の住まいの補助です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ公式サイトに掲載されている松戸市内の加盟相談所は<strong>12件</strong>です。各相談所の公表料金から成婚料込みの1年総額を計算すると、<strong>中央値は423,500円</strong>（223,200円〜622,600円）で、全国24社の中央値399,200円を下回るのは12件中6件でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市主催の婚活イベントやお相手紹介は公式サイトで確認できませんでしたが、市は新婚世帯に<strong>最大60万円</strong>の結婚新生活住宅支援を行っています（令和8年11月30日現在で予算の約18％を受付済み）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>千葉県の婚活イベント<strong>「ちば縁むすび」</strong>の参画市町に松戸市は含まれていませんが、柏市・船橋市などに勤める方や、一部の回の女性参加者は対象になります。都内に通勤・通学する方は<strong>TOKYO縁結び</strong>も利用できます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>松戸市の婚姻件数は2025年に2,096件で、2019年から約12.4%減りました。2024年から2025年にかけては、県全体や柏市・市川市・船橋市が増えるなかで減少しています。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>松戸市にお住まいの方が利用できる婚活の場と支援</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場・支援</th><th className={th}>費用</th><th className={th}>松戸市民の対象</th><th className={th}>2026年12月21日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={IBJ_CITY_URL} {...ext}>市内のIBJ加盟相談所</a><br />（民間・12件）</td><td className={td}>1年総額の中央値 423,500円（223,200円〜622,600円）</td><td className={td}>各相談所の入会条件による</td><td className={td}>相談所ごとの料金は下の表のとおり</td></tr>
                  <tr className={tr}><td className={td}><a href={PREF_ENMUSUBI_URL} {...ext}>千葉県「ちば縁むすび」</a><br />（県と17市町の婚活イベント）</td><td className={td}>各回3,000円</td><td className={td}>松戸市は参画市町に含まれない。参画市町に在勤の方、一部の回の女性は対象</td><td className={td}>2027年2月の4回を募集中（締切は回ごと）</td></tr>
                  <tr className={tr}><td className={td}><a href={TOKYO_AI_URL} {...ext}>TOKYO縁結び</a><br />（東京都のAIマッチング）</td><td className={td}>登録料 11,000円（2年間）</td><td className={td}>東京都内に在勤・在学の方</td><td className={td}>受付中（お知らせに停止の告知なし）</td></tr>
                  <tr className={tr}><td className={td}><a href={NEWLIFE_URL} {...ext}>松戸市 結婚新生活住宅支援</a></td><td className={td}>補助 最大60万円（夫婦ともに39歳以下は最大30万円）</td><td className={td}>婚姻を機に市内に住む新婚世帯（所得などの要件あり）</td><td className={td}>受付中（令和9年3月31日必着・予算の約18％を受付済み）</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所<br />（当サイト実査24社）</td><td className={td}>1年総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                  <tr className={tr}><td className={td}>松戸市主催の婚活イベント・結婚相談</td><td className={td}>—</td><td className={td}>—</td><td className={td}>市の公式サイトで確認できませんでした</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも2026年12月21日確認）。市内12件と24社の総額は、1年で成婚退会した場合の当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市内の結婚相談所12件の料金を集計しました</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで松戸市の加盟相談所を調べたところ、2026年12月21日時点で{shops.length}件が掲載されていました。各相談所のページに掲載された料金プラン（計27プラン）から、1年間活動して成婚した場合の総額を「入会時初期費用＋月会費×12か月＋成婚料」で計算しています。相談所ごとに、プラン名に年代の条件が書かれていないプランのうち、総額が最も低いものを代表値としました。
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
            <p className={src}>※「付近」はIBJの掲載が町名までの相談所です。ブライダルオフィス SAKURAの「20代応援コース」（1年総額385,000円）とフラット結婚相談所の「20代応援プラン」（同440,000円）は、年代の条件があるため代表値から除いています。</p>
            <p>
              12件の1年総額の中央値は{num(median)}円で、当サイトが料金を確認した全国24社の中央値399,200円より約2.4万円高い水準です。ただし、399,200円を下回る相談所も12件中{below}件あり、市内の相談所の料金は低い層と高い層に分かれています。項目別の中央値は初期費用70,950円、月会費11,000円、成婚料220,000円です。成婚料は100,000円（わんにゃふるマリッジ）から275,000円（SAKURA・コネクション）まで幅があり、220,000円の相談所は12件中4件でした。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">お見合い料がかかるプランは、回数によって順位が変わります</h3>
            <p>
              代表値のうち、SAKURAのベーシックコースはお見合い1回5,500円、マリー・エリーのシルバープランは1回2,200円のお見合い料がかかります。SAKURAの場合、お見合い料0円のスタンダードコース（1年総額550,000円）との差は66,000円のため、1年間のお見合いが12回を超えると、スタンダードコースの方が総額が低くなる計算です。マリー・エリーのシルバープランとゴールドプラン（同473,000円）の差は137,500円で、お見合いが62回を超えるまではシルバープランの方が低い総額にとどまります。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">公式サイトとの照合と、面談の方法</h3>
            <p>
              公式サイトの料金表を開いて照合したところ、フラット結婚相談所（入会金110,000円・登録料0円、月会費16,500円、成婚料220,000円）、誓いの縁（ライト伴走プランの入会金55,000円＋登録料33,000円＋活動サポート費33,000円、月会費16,500円、成婚料220,000円）、わんにゃふるマリッジ（ライトプランの入会金55,000円＋登録料2,200円、月会費5,500円、お見合い料0円、成婚料100,000円）は、IBJの掲載と同じ金額でした。わんにゃふるマリッジの公式サイトには、IBJに掲載のない更新料5,500円も記載されています。
            </p>
            <p>
              IBJの各相談所ページの「相談所情報」では、12件中11件がオンライン面談、9件が出張面談に対応しています。最寄り駅が掲載されているのは松戸駅（おむすび堂・徒歩5分）、北小金駅（SAKURA・徒歩10分）、馬橋駅（ブリスリィ・徒歩15分以上）の3件で、ほかの9件は町名までの掲載です。面談場所は無料相談の予約時にご確認ください。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「千葉県松戸市のおすすめ結婚相談所一覧」</a>と各相談所ページ（表内のリンク）、各相談所の公式サイトの料金ページ（いずれも2026年12月21日確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。IBJの掲載ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。1年総額にはお見合い料・オプション費用・更新料を含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>松戸市の結婚新生活住宅支援（最大60万円）</h2>
          <div className={body}>
            <p>
              松戸市は、国の地域少子化対策重点推進交付金を使い、令和3年度から新婚世帯の住まいと引越しの費用を補助しています。担当は街づくり部の住宅政策課です。令和8年度の内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>令和8年度の内容（2026年12月21日確認）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>補助額の上限</td><td className={td}>夫婦ともに婚姻日に29歳以下の世帯 60万円／それ以外で夫婦ともに39歳以下の世帯 30万円</td></tr>
                  <tr className={tr}><td className={td}>主な要件</td><td className={td}>令和8年1月1日〜令和9年3月31日に婚姻／令和7年の夫婦の合計所得500万円未満（貸与型奨学金の返済額を控除）／申請時に夫婦の住所が対象住宅／2年以上松戸市に定住する意思／指定講座等のいずれか1つを夫婦ともに受講</td></tr>
                  <tr className={tr}><td className={td}>対象経費</td><td className={td}>令和8年4月1日〜令和9年3月31日に支払った住宅購入費（土地を除く）・家賃と共益費（各最大2か月分）・敷金・礼金・仲介手数料・引越し業者への費用・リフォーム費用</td></tr>
                  <tr className={tr}><td className={td}>指定講座等</td><td className={td}>まつどDE子育て一日体験への参加、プレコンセプションケアの動画視聴、医療機関への妊娠・出産の相談、厚生労働省の両親学級の動画視聴のいずれか</td></tr>
                  <tr className={tr}><td className={td}>申請</td><td className={td}>令和8年6月1日〜令和9年3月31日必着。オンライン申請の後、申請書を郵送。予算額に達し次第終了</td></tr>
                  <tr className={tr}><td className={td}>受付状況</td><td className={td}>予算額の約18％の受付が終了（令和8年11月30日現在）。来年度以降の実施は「現在未定」</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市が公表している令和8年度の実施計画書では、総事業費を60,900,000円とし、新規の申請を190世帯（うち夫婦ともに29歳以下130世帯）と見込んでいます。令和7年度は申請見込107世帯に対し、12月までの実績が37世帯でした。市の公式ページは「令和8年度事業は要件変更に伴い、申請件数の増加が見込まれます」「年度末は特に申請が集中する」と案内しているため、婚姻と転居の時期が決まった段階で早めに要件を確認することをおすすめします。
            </p>
            <p className={src}>出典：<a href={NEWLIFE_URL} {...ext}>松戸市「結婚新生活住宅支援」（2026年12月1日更新）</a>、<a href={NEWLIFE_PLAN_PAGE_URL} {...ext}>松戸市「地域少子化対策重点推進事業（結婚新生活住宅支援事業）について」（2026年4月1日更新）</a>と<a href={NEWLIFE_PLAN_PDF} {...ext}>実施計画書（PDF）</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>千葉県の婚活イベント「ちば縁むすび」と松戸市民の参加条件</h2>
          <div className={body}>
            <p>
              千葉県は2026年12月16日、県内の市町村と連携した婚活イベント「ちば縁むすび ～まちを越えて、『好き』でつながる～」の参加者募集を始めました。17市町を4つのエリアに分けて開くもので、参加費は男女とも各回3,000円、申し込みはちば電子申請サービスからです。松戸市は参画市町に含まれていないため、松戸市に住んでいるだけでは対象にならない回があります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>エリア（開催日・会場）</th><th className={th}>参画市町</th><th className={th}>対象（25〜39歳の独身の方）</th><th className={th}>松戸市民の参加</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>葛南・東葛飾（2027年2月19日〈金〉19時〜・鎌ケ谷市 新鎌ヶ谷駅徒歩1分）</td><td className={td}>船橋市・習志野市・柏市・我孫子市・鎌ケ谷市・白井市</td><td className={td}>男女とも参画市に在住または在勤</td><td className={td}>参画市に勤めている方は対象。締切 2027年1月25日</td></tr>
                  <tr className={tr}><td className={td}>九十九里（2027年2月14日〈日〉・千葉市中央区）</td><td className={td}>山武市・大網白里市・九十九里町・横芝光町</td><td className={td}>男性は参画市町に在住・在勤。女性は男性と相応の年齢</td><td className={td}>女性は対象。締切 2027年1月22日</td></tr>
                  <tr className={tr}><td className={td}>木更津・いすみ（2027年2月21日〈日〉・東京都中央区銀座）</td><td className={td}>木更津市・いすみ市</td><td className={td}>男性は参画市に在住・在勤。女性は千葉県内の暮らしや地域との関わりに関心のある方</td><td className={td}>女性は対象。締切 2027年1月28日</td></tr>
                  <tr className={tr}><td className={td}>北総（2027年2月28日〈日〉・成田市）</td><td className={td}>銚子市・成田市・匝瑳市・多古町・東庄町</td><td className={td}>男女とも参画市町に在住または在勤</td><td className={td}>参画市町に勤めている方は対象。締切 2027年2月1日</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              県の発表では、九十九里と木更津・いすみの回は「アンテナ型」と位置づけられ、参加女性は県内在住・在勤に限らないと明記されています。各回とも応募が多い場合は、在住・在勤地や年齢などをもとに参加者が決まります。また、イベントの前にオンラインの事前セミナーが開かれます。
            </p>
            <p>
              千葉県の令和8年度の県事業は、ライフデザインセミナー、広域連携婚活支援（ちば縁むすび）、結婚支援コンシェルジュ（市町村の支援）、若者の仲間づくり支援（ちば部）などで、県の一覧に会員登録制のお相手紹介（結婚支援センター）は含まれていません。東京都内に通勤・通学している松戸市民は、東京都のTOKYO縁結び（入会条件は都内に在住・在勤・在学、登録料2年間11,000円、累計入会申込数 約43,000人・令和8年12月15日時点）の対象になります。
            </p>
            <p className={src}>出典：<a href={PREF_ENMUSUBI_URL} {...ext}>千葉県「千葉県広域連携婚活支援モデル事業『ちば縁むすび』の開催について」（2026年12月16日発表・12月18日更新）</a>、<a href={PREF_KOUFUKIN_URL} {...ext}>千葉県「地域少子化対策重点推進交付金の活用について」（2026年12月16日更新）</a>、<a href={TOKYO_AI_URL} {...ext}>東京都「TOKYO縁結び」</a>（いずれも2026年12月21日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>松戸市の婚姻件数の推移（東葛・葛南の市との比較）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>松戸市の婚姻</th><th className={th}>松戸市の離婚</th><th className={th}>柏市の婚姻</th><th className={th}>市川市の婚姻</th><th className={th}>船橋市の婚姻</th><th className={th}>千葉県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.kashiwa)}件</td><td className={td}>{num(t.ichikawa)}件</td><td className={td}>{num(t.funabashi)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              松戸市の婚姻件数は、2019年の{num(first.city)}件から2025年の{num(last.city)}件へ約{Math.abs(Number(rate(first.city, last.city)))}%減りました。同じ期間の減少率は千葉県全体が約{Math.abs(Number(rate(first.pref, last.pref)))}%で、松戸市の減り方は県全体よりやや小さい一方、柏市（約{Math.abs(Number(rate(first.kashiwa, last.kashiwa)))}%）・市川市（約{Math.abs(Number(rate(first.ichikawa, last.ichikawa)))}%）・船橋市（約{Math.abs(Number(rate(first.funabashi, last.funabashi)))}%）よりは大きくなっています。
            </p>
            <p>
              2024年から2025年にかけては、県全体（{num(prev.pref)}件→{num(last.pref)}件）や柏市・市川市・船橋市が増えたのに対し、松戸市は{num(prev.city)}件から{num(last.city)}件へ約{Math.abs(Number(rate(prev.city, last.city)))}%減りました。2025年の件数は、千葉市（4,025件）・市川市・船橋市に次いで県内の市で4番目です。なお、市の実施計画書に記載された令和6年の婚姻件数2,155件は、この統計の2024年の値と一致します。婚姻件数は届出の件数で、人口規模や転出入の影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（12千葉県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月21日確認）。増減率・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>松戸市の年代別の未婚率と未婚者の人数</h2>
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
              松戸市の女性の未婚率は、25〜49歳のすべての年代で千葉県の値を上回り、35〜39歳では県より1.4ポイント高い25.1%です。男性は25〜44歳で県とほぼ同じかやや低く、45〜49歳では県より0.9ポイント高い29.8%でした。25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(2)}人です。同じ計算で千葉県は約1.32人、全国は約1.29人で、松戸市は未婚の男女の人数の差が県・全国より小さい構成です。
            </p>
            <p>
              松戸市は配偶関係が「不詳」の人の割合が高く、たとえば25〜29歳の男性では14,150人のうち2,516人（約17.8%）が不詳でした（全国は約10.3%）。未婚率は不詳を除いて計算しているため、実際の値と差がある可能性があります。また、令和2年（2020年）10月時点の常住者の集計で、結婚を希望しているかどうかは含まれないため、実際に婚活をしている方の人数や男女比とは異なる点にご留意ください。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月21日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>松戸市主催の婚活イベント・市の結婚相談</strong>：市の公式サイトと検索（site:city.matsudo.chiba.jp 婚活）で確認できませんでした。松戸市社会福祉協議会の結婚相談の有無も確認できていません。市の交付金活用事業（<a href={PREF_R8_LIST_URL} {...ext}>千葉県の一覧</a>）は、結婚新生活住宅支援事業・高校生と乳幼児のふれあい体験事業・<a href={LIFEDESIGN_URL} {...ext}>まつどライフデザイン事業</a>の3つです。</li>
              <li><strong>結婚新生活住宅支援の令和9年度以降</strong>：市の公式ページでは「現在未定」とされています。</li>
              <li><strong>ちば縁むすびの次年度以降の開催と、松戸市の参画</strong>：県の発表は「モデル事業」としており、今後の開催エリアは公表されていません。</li>
              <li><strong>婚活処おむすび堂・マリー・エリー・ブリスリィ・ステラノット・婚活サロンMarich・SAKURA・コネクション・Pair Up・なるみ屋の公式サイトの料金表</strong>：接続できない、料金が掲載されていない、またはIBJにURLの掲載がないため、IBJの掲載料金のみで集計しています。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/chiba/" className={pill}>千葉の結婚相談所</Link>
            <Link href="/knowledge/ichikawa/" className={pill}>市川市の婚活・結婚相談所</Link>
            <Link href="/knowledge/katsushika/" className={pill}>葛飾区の婚活</Link>
            <Link href="/knowledge/chiba-station/" className={pill}>千葉駅周辺の婚活</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記・集計（2026-12-28 取得。国勢調査のみ 2026-12-25 取得）。
// ・範囲：九段下駅の所在地（千代田区九段北1丁目・九段南1丁目）と、その町に接する千代田区の町名（九段北・九段南・富士見・飯田橋・西神田・神田神保町・一ツ橋）。当サイトの定義
// ・IBJ加盟相談所：IBJ公式の相談所検索 /area/tokyo/chiyoda/（全3ページ。ページ上の「相談所数」は44件）を12/28に2回全件取得し、和集合44件（chiyoda-list-union.csv）から一覧の所在地が上の町名のものを抽出（10件）。
//   一覧の並びが取得ごとに変わるため、1回の取得では各43件しか拾えなかった（1回目は84746、2回目は08688が欠落し、代わりに同じ相談所が2つのページに重複して表示された）
//   一覧に最初に表示される最寄り駅：飯田橋駅5件・神保町駅2件・九段下駅2件・市ヶ谷駅1件。九段北・西神田・一ツ橋は0件。所在地を町名までしか出していない「近辺」表記の相談所は、範囲内に0件
//   各相談所の IBJ公式ページ /area/tokyo/<加盟番号>/ の「最寄り駅」欄に九段下駅を挙げるのは4件（ウェディングファン 徒歩1分、坂の上マリッジ・リリー・マリッジ・エージェント・ありおりマリー 各徒歩8分）
// ・料金：各相談所の IBJ公式ページの料金プラン欄（税込）。坂の上マリッジは自社公式 sakanoue-marriage.com/price/ を優先（入会金110,000＋登録費55,000＝165,000。IBJ掲載は156,000）
//   掲載プラン＝年齢などの条件がないプランのうち初期費用が最も低いもの。年齢別のコースだけの社は35歳が対象に含まれるコース（九段南マリッジオフィス＝35歳～44歳プラン、ウェディングファン＝YONG COUSE FREE〔自社公式では YOUNG COURSE FREE・39歳まで〕）
//   ウェディングファンの料金は自社公式 weddingfan.jp の料金画像（page4.png）で照合し一致（100,000／13,000／230,000・お見合い料0円）
//   1年総額＝初期費用＋月会費×12＋成婚料（お見合い料・オプションは含まない）。当サイト算出（コード内で計算）。集計は fees.csv・scripts/fees.py
// ・リポの相談所データベース data-agencies-tokyo.json（Googleマップの公開情報、2026-08-18 取得）で範囲内の相談所は坂の上マリッジ1件（九段南2丁目4-15）。IBJ公式・自社公式の所在地と一致
// ・未婚率：総務省統計局「令和7年国勢調査 人口等基本集計（不詳補完値）」第4-3表（statInfId=000040506666・国籍総数）。未婚 ÷（総数 − 配偶関係「不詳」）で当サイト算出（census.csv・scripts/census.py）
// ・公的支援：TOKYOふたりSTORY（AIマッチングシステム・よくあるご質問・お試し結婚相談）、千代田区「TOKYO縁結び登録費用助成」（2026年11月16日更新）。千代田区役所の所在地（九段南1-2-1）は同ページのフッター

const CHECKED = "2026年12月28日";
const CENSUS_CHECKED = "2026年12月25日";
const IBJ = "https://www.ibjapan.com/area/tokyo";
const IBJ_LIST_URL = `${IBJ}/chiyoda/`;
const SAKANOUE_PRICE_URL = "https://sakanoue-marriage.com/price/";
const WF_URL = "https://weddingfan.jp/#price";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040506666&fileKind=0";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const CHIYODA_URL = "https://www.city.chiyoda.lg.jp/koho/kurashi/volunteer/tokyoemmusubi-josei.html";

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

type Soudanjo = {
  id: string;
  name: string;
  href?: string;
  town: string;
  station: string;
  plan: string;
  initial: number;
  initialNote?: string;
  monthly: number;
  success: number;
  feeUrl: string;
  feeSrc: string;
};

// 範囲内のIBJ加盟相談所10件（1年総額の低い順。同額は初期費用の低い順）
const soudanjo: Soudanjo[] = [
  { id: "73821", name: "リリー・マリッジ・エージェント", town: "富士見1丁目", station: "飯田橋駅 徒歩4分、九段下駅 徒歩8分", plan: "スタンダードプラン（お見合い料0円）", initial: 16500, monthly: 11000, success: 220000, feeUrl: `${IBJ}/73821/`, feeSrc: "IBJ公式" },
  { id: "84746", name: "ウェディングファン", town: "九段南1丁目", station: "九段下駅 徒歩1分（東京メトロ東西線）", plan: "YONG COUSE FREE（39歳まで・お見合い料0円）", initial: 100000, monthly: 13000, success: 230000, feeUrl: `${IBJ}/84746/`, feeSrc: "IBJ公式・自社公式と一致" },
  { id: "75789", name: "ハルメクパートナー", town: "神田神保町2丁目", station: "神保町駅 徒歩1分", plan: "スタンダードプラン", initial: 110000, monthly: 13200, success: 220000, feeUrl: `${IBJ}/75789/`, feeSrc: "IBJ公式" },
  { id: "42071", name: "九段南マリッジオフィス", town: "九段南4丁目", station: "市ヶ谷駅 徒歩2分（都営新宿線）", plan: "35歳～44歳プラン", initial: 70000, monthly: 10000, success: 300000, feeUrl: `${IBJ}/42071/`, feeSrc: "IBJ公式" },
  { id: "64124", name: "ファシオ・コンサルティング ブライダルメンバーズ", town: "飯田橋3丁目", station: "飯田橋駅 徒歩2分（東京メトロ東西線）", plan: "ブライダルメンバーズ", initial: 60000, monthly: 14300, success: 330000, feeUrl: `${IBJ}/64124/`, feeSrc: "IBJ公式" },
  { id: "46348", name: "BOOK婚", town: "神田神保町2丁目", station: "神保町駅 徒歩1分", plan: "BOOK婚（掲載はこの1プラン）", initial: 125000, monthly: 20000, success: 200000, feeUrl: `${IBJ}/46348/`, feeSrc: "IBJ公式" },
  { id: "74347", name: "婚活IMA（イマ）", town: "富士見1丁目", station: "飯田橋駅 徒歩4分", plan: "IMAハンドメイドコース", initial: 110000, monthly: 17600, success: 253000, feeUrl: `${IBJ}/74347/`, feeSrc: "IBJ公式" },
  { id: "59201", name: "坂の上マリッジ", href: "/agency/千代田区九段の結婚相談所-坂の上マリッジ-ff78/", town: "九段南2丁目", station: "九段下駅 徒歩8分", plan: "スタンダードプラン（お見合い料無料）", initial: 165000, initialNote: "入会金110,000円＋登録費55,000円", monthly: 22000, success: 275000, feeUrl: SAKANOUE_PRICE_URL, feeSrc: "自社公式" },
  { id: "89556", name: "ありおりマリー", town: "富士見1丁目", station: "飯田橋駅 徒歩5分、九段下駅 徒歩8分", plan: "スタンダードプラン", initial: 110000, monthly: 22000, success: 330000, feeUrl: `${IBJ}/89556/`, feeSrc: "IBJ公式" },
  { id: "81877", name: "ロックビレッジ 婚活サロン", town: "飯田橋4丁目", station: "飯田橋駅 徒歩1分（東京メトロ東西線）", plan: "ラグジュアリーコース（掲載はこの1プラン）", initial: 110000, monthly: 27500, success: 330000, feeUrl: `${IBJ}/81877/`, feeSrc: "IBJ公式" },
];
const total = (s: Soudanjo) => s.initial + s.monthly * 12 + s.success;
const totals = soudanjo.map(total).sort((a, b) => a - b);
const median = (a: number[]) => {
  const s = [...a].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const totalMin = yen(totals[0]);
const totalMax = yen(totals[totals.length - 1]);
const totalMedian = yen(median(totals));
const initialMedian = yen(median(soudanjo.map((s) => s.initial)));
const monthlyMedian = yen(median(soudanjo.map((s) => s.monthly)));
const successMedian = yen(median(soudanjo.map((s) => s.success)));

// 町名別の件数（IBJ公式 /area/tokyo/chiyoda/ 44件から抽出。最寄り駅は一覧に最初に表示される駅）
const towns = [
  { town: "九段南", n: 3, st: "九段下駅2件、市ヶ谷駅1件" },
  { town: "九段北", n: 0, st: "—" },
  { town: "富士見", n: 3, st: "飯田橋駅3件" },
  { town: "飯田橋", n: 2, st: "飯田橋駅2件" },
  { town: "神田神保町", n: 2, st: "神保町駅2件" },
  { town: "西神田", n: 0, st: "—" },
  { town: "一ツ橋", n: 0, st: "—" },
];
const townTotal = towns.reduce((s, t) => s + t.n, 0);
const IBJ_CHIYODA_TOTAL = 44;

// 令和7年国勢調査 第4-3表（国籍総数）。未婚率＝未婚 ÷（総数 − 配偶関係「不詳」）、当サイト算出
const census = [
  { age: "25〜29歳", cm: 86.1, km: 83.7, jm: 77.1, cf: 75.3, kf: 78.1, jf: 68.9 },
  { age: "30〜34歳", cm: 63.4, km: 61.2, jm: 53.8, cf: 49.3, kf: 53.2, jf: 41.9 },
  { age: "35〜39歳", cm: 49.0, km: 47.8, jm: 41.7, cf: 33.7, kf: 39.8, jf: 29.7 },
  { age: "40〜44歳", cm: 36.1, km: 38.9, jm: 34.4, cf: 25.0, kf: 31.1, jf: 23.1 },
  { age: "45〜49歳", cm: 31.1, km: 34.3, jm: 30.6, cf: 24.7, kf: 27.8, jf: 20.4 },
];

export const metadata: Metadata = {
  title: "九段下の結婚相談所10件の料金と所在地｜IBJ公式の掲載から集計",
  description:
    "九段下駅の周辺（九段南・富士見・飯田橋・神田神保町など）にあるIBJ加盟の結婚相談所10件の料金を集計しました。1年総額は368,500〜770,000円、中央値563,300円です。千代田区の未婚率とTOKYO縁結びの登録料助成も整理しています。",
  alternates: { canonical: "/knowledge/kudanshita/" },
};

const faqs = [
  {
    q: "九段下駅の近くに結婚相談所はありますか？",
    a: `IBJ公式サイトの相談所検索で、九段下駅のある九段北・九段南と、それに接する富士見・飯田橋・西神田・神田神保町・一ツ橋を所在地とする相談所は${townTotal}件でした（${CHECKED}確認）。このうち、各相談所の最寄り駅の欄に九段下駅を挙げているのは4件です。ウェディングファンが徒歩1分、坂の上マリッジ、リリー・マリッジ・エージェント、ありおりマリーが徒歩8分です。ほかの6件は、飯田橋駅・神保町駅・市ヶ谷駅が最寄りです。`,
  },
  {
    q: "九段下周辺の結婚相談所の料金はいくらですか？",
    a: `${townTotal}件の掲載プランで1年以内に成婚した場合の総額（初期費用＋月会費12か月分＋成婚料）は${totalMin}〜${totalMax}、中央値は${totalMedian}でした（当サイト算出）。初期費用の中央値は${initialMedian}、月会費は${monthlyMedian}、成婚料は${successMedian}です。お見合い料やオプションの費用は含みません。`,
  },
  {
    q: "20代や年齢によって料金が変わる相談所はありますか？",
    a: "あります。九段南マリッジオフィスは年齢別の料金で、成婚料は20歳～34歳が200,000円、35歳～44歳が300,000円、45歳以上が400,000円です。ウェディングファンは29歳まで・39歳まで・40歳からの3つのコースに分かれ、成婚料は210,000円・230,000円・260,000円です。坂の上マリッジには、IBJ公式サイトに20代限定プラン（初期費用110,000円・月会費16,500円・成婚料275,000円）が掲載されています（2026年12月28日確認）。",
  },
  {
    q: "千代田区の未婚率は東京23区と比べて高いですか？",
    a: "令和7年国勢調査をもとに当サイトが算出すると、千代田区の男性の未婚率は25〜39歳で特別区部を上回り、40〜49歳では下回っています（30〜34歳は千代田区63.4%、特別区部61.2%）。女性は25〜49歳のすべての年代で特別区部を下回り、30〜34歳は千代田区49.3%、特別区部53.2%です。",
  },
  {
    q: "千代田区に住んでいると、婚活の費用の助成はありますか？",
    a: "千代田区は、東京都のAIマッチングシステム「TOKYO縁結び」の登録料11,000円を、1人1回限りで助成しています。対象は、千代田区にお住まいの独身の方で、申請日が属する年度の4月1日時点で20歳以上49歳未満の方です。令和8年度は、2026年10月1日から2027年3月31日までに登録料または更新料を支払った方が対象です（2026年12月28日確認）。",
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
  headline: "九段下の結婚相談所：駅周辺のIBJ加盟相談所10件の所在地と料金、千代田区の未婚率と結婚支援",
  description:
    "九段下駅の周辺の町名にあるIBJ加盟の結婚相談所の件数・最寄り駅・料金の集計、令和7年国勢調査による千代田区の未婚率、TOKYO縁結びと千代田区の登録料助成を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-28",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kudanshita/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "九段下の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/kudanshita/" },
  ],
};

const sec = "mb-12 w-full min-w-0";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 min-w-[10rem]";
const tr = "border-t border-[#E5DCCF] align-top";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const note = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeKudanshita() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "九段下の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          九段下の結婚相談所：駅周辺のIBJ加盟相談所{soudanjo.length}件の所在地と料金、千代田区の未婚率と結婚支援
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（相談所の所在地と料金はIBJ公式サイトと各社の公式サイト、公的支援は東京都・千代田区の公式サイトで同日に確認。国勢調査は{CENSUS_CHECKED}取得。件数・中央値・総額・未婚率は当サイトの集計）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />九段下駅の周辺には、IBJ加盟の結婚相談所が{townTotal}件あります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>件数</strong>：九段下駅のある九段北・九段南と、それに接する5つの町名を所在地とするIBJ加盟の相談所は{townTotal}件です（千代田区全体では{IBJ_CHIYODA_TOTAL}件）。最寄り駅の欄に九段下駅を挙げているのは4件で、ウェディングファン（九段南1丁目）は徒歩1分です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：1年以内に成婚した場合の総額は<strong>{totalMin}〜{totalMax}</strong>、中央値は<strong>{totalMedian}</strong>です（当サイト算出）。差が大きいのは初期費用（16,500〜165,000円）と月会費（10,000〜27,500円）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>未婚率</strong>：千代田区の30〜34歳の未婚率は男性63.4%・女性49.3%です。男性は25〜39歳で特別区部より高く、女性は25〜49歳のすべての年代で特別区部より低くなっています（令和7年国勢調査から当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>公的支援</strong>：千代田区にお住まいの20歳以上49歳未満の独身の方は、東京都の「TOKYO縁結び」の登録料11,000円の助成を申請できます。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>九段下駅の周辺の範囲と、町名別の相談所の件数</h2>
          <div className={body}>
            <p>
              九段下駅の所在地は千代田区九段北1丁目・九段南1丁目です。当サイトでは、この2つの町と、それに接する千代田区の富士見・飯田橋・西神田・神田神保町・一ツ橋の計7つの町名を「九段下駅の周辺」としました。IBJ（日本結婚相談所連盟）の公式サイトで千代田区の相談所{IBJ_CHIYODA_TOTAL}件を全件確認し、所在地がこの7つの町名にある相談所を数えました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>町名（千代田区）</th><th className={th}>件数</th><th className={th}>一覧に最初に表示される最寄り駅</th></tr></thead>
                <tbody>
                  {towns.map((t) => (
                    <tr key={t.town} className={tr}><td className={tdName}>{t.town}</td><td className={td}>{t.n}件</td><td className={td}>{t.st}</td></tr>
                  ))}
                  <tr className={tr}><td className={tdName}>合計</td><td className={td}>{townTotal}件</td><td className={td}>飯田橋駅5件、神保町駅2件、九段下駅2件、市ヶ谷駅1件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              一覧で最初に九段下駅が表示されるのは、ウェディングファン（九段南1丁目・徒歩1分）と坂の上マリッジ（九段南2丁目・徒歩8分）の2件です。各相談所のページの「最寄り駅」欄では、富士見1丁目のリリー・マリッジ・エージェントとありおりマリーも、九段下駅から徒歩8分と案内しています。富士見・飯田橋の5件は飯田橋駅、神田神保町の2件は神保町駅が最寄りで、九段下駅からは1駅となりの駅の周辺にあたります。
            </p>
            <p>
              範囲の外では、神田三崎町に東京アイマリ倶楽部（水道橋駅 徒歩1分）、神田猿楽町にPromise・Ring（神保町駅 徒歩4分）とミャクアリ（神保町駅 徒歩6分）があり、いずれも神保町駅から10分以内と案内されています。飯田橋駅の北側にあたる文京区後楽の相談所は<Link href="/knowledge/bunkyo/" className="underline">文京区の結婚相談所のページ</Link>で整理しています。
            </p>
            <p className={note}>出典：IBJ公式サイト <a href={IBJ_LIST_URL} {...ext}>千代田区の相談所一覧</a>（全3ページ・相談所数44件）と各相談所のページ（{CHECKED}確認・当サイト集計）。一覧の並び順は取得のたびに変わり、1回の取得ではページ送りで重複・欠落が生じたため、同日に2回取得した結果を合わせて44件を確認しました。IBJに加盟していない相談所は含みません。所在地を町名までしか公開していない「近辺」表記の相談所は、7つの町名には0件でした。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>九段下駅周辺の結婚相談所{soudanjo.length}件の料金（1年総額の低い順）</h2>
          <div className={body}>
            <p>
              年齢などの条件がないプランのうち、初期費用が最も低いものを掲載しました。年齢別のコースだけの相談所は、35歳が対象に含まれるコースを掲載しています（九段南マリッジオフィスは35歳～44歳プラン、ウェディングファンは39歳までのコース）。並びは1年総額の低い順で、推奨順ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>所在地・最寄り駅</th><th className={th}>プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {soudanjo.map((s) => (
                    <tr key={s.id} className={tr}>
                      <td className={tdName}>{s.href ? <Link href={s.href} className="text-[#A08447] underline">{s.name}</Link> : s.name}</td>
                      <td className={td}>{s.town}<br />{s.station}<br /><a href={`${IBJ}/${s.id}/`} {...ext}>所在地の出典</a></td>
                      <td className={td}>{s.plan}<br /><a href={s.feeUrl} {...ext}>料金の出典（{s.feeSrc}）</a></td>
                      <td className={td}>{yen(s.initial)}{s.initialNote ? <><br />（{s.initialNote}）</> : null}</td>
                      <td className={td}>{yen(s.monthly)}</td>
                      <td className={td}>{yen(s.success)}</td>
                      <td className={td}><strong>{yen(total(s))}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              {soudanjo.length}件の中央値は、初期費用{initialMedian}、月会費{monthlyMedian}、成婚料{successMedian}、1年総額{totalMedian}です。最も低いリリー・マリッジ・エージェントは初期費用が16,500円で、ほかの9件（60,000〜165,000円）と比べて入会時の負担が小さくなっています。成婚料は200,000〜330,000円で、富士見・飯田橋の5件のうち3件が330,000円です。
            </p>
            <p>
              リリー・マリッジ・エージェントと婚活IMA（イマ）は、同じ富士見1丁目3-11の建物の4階を所在地としています。面談の予約時に、相談所名と階を確認してください。
            </p>
            <p className={note}>※いずれも{CHECKED}確認・税込。1年総額は「初期費用＋月会費×12か月＋成婚料」で当サイトが算出し、お見合い料やオプションの費用は含みません。坂の上マリッジは自社公式サイトの料金を掲載しました。IBJ公式サイトでは、同じスタンダードプランの初期費用が156,000円と掲載されており、自社公式の165,000円（入会金110,000円＋登録費55,000円）と異なります。ウェディングファンは、IBJ公式サイトの金額が自社公式サイトの料金表（画像）と一致することを確認しました。自社公式サイトには、お見合い料を1回2,000円（月8回目から0円）とする代わりに月会費8,000円とするコースもあります。ほかの8件はIBJ公式サイトの掲載値で、IBJ公式サイトには「掲載している料金情報は最新ではない可能性があります」と注記されています。最寄り駅は、各相談所のIBJ公式ページの「最寄り駅」欄のうち徒歩分が最も短い駅と、九段下駅の記載がある場合はその所要時間です。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>年齢やプランによって変わる料金</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={tdName}>九段南マリッジオフィス 20歳～34歳プラン</td><td className={td}>50,000円</td><td className={td}>10,000円</td><td className={td}>200,000円</td><td className={td}>{yen(50000 + 10000 * 12 + 200000)}</td></tr>
                  <tr className={tr}><td className={tdName}>九段南マリッジオフィス 45歳～プラン</td><td className={td}>90,000円</td><td className={td}>10,000円</td><td className={td}>400,000円</td><td className={td}>{yen(90000 + 10000 * 12 + 400000)}</td></tr>
                  <tr className={tr}><td className={tdName}>ウェディングファン TWENTIES COUSE FREE（29歳まで）</td><td className={td}>90,000円</td><td className={td}>13,000円</td><td className={td}>210,000円</td><td className={td}>{yen(90000 + 13000 * 12 + 210000)}</td></tr>
                  <tr className={tr}><td className={tdName}>ウェディングファン STANDARDCOURSEFREE（40歳から）</td><td className={td}>110,000円</td><td className={td}>15,000円</td><td className={td}>260,000円</td><td className={td}>{yen(110000 + 15000 * 12 + 260000)}</td></tr>
                  <tr className={tr}><td className={tdName}>坂の上マリッジ 20代限定プラン</td><td className={td}>110,000円</td><td className={td}>16,500円</td><td className={td}>275,000円</td><td className={td}>{yen(110000 + 16500 * 12 + 275000)}</td></tr>
                  <tr className={tr}><td className={tdName}>坂の上マリッジ プレミアムプラン</td><td className={td}>220,000円</td><td className={td}>33,000円</td><td className={td}>275,000円</td><td className={td}>{yen(220000 + 33000 * 12 + 275000)}</td></tr>
                  <tr className={tr}><td className={tdName}>ありおりマリー プラチナプラン</td><td className={td}>220,000円</td><td className={td}>33,000円</td><td className={td}>330,000円</td><td className={td}>{yen(220000 + 33000 * 12 + 330000)}</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              九段南マリッジオフィスは、月会費は年齢にかかわらず10,000円で、成婚料が年齢によって200,000〜400,000円と変わります。45歳以上のプランの1年総額は610,000円で、20歳～34歳のプラン（370,000円）より240,000円高くなります。ウェディングファンは年代が上がるにつれて3項目とも高くなり、40歳からのコースの1年総額は550,000円で、29歳までのコース（456,000円）より94,000円高くなります。坂の上マリッジは、20代限定プランとプレミアムプランで成婚料が同じ275,000円で、月会費と初期費用が異なります。
            </p>
            <p className={note}>出典：IBJ公式サイト <a href={`${IBJ}/42071/`} {...ext}>九段南マリッジオフィス</a>・<a href={`${IBJ}/59201/`} {...ext}>坂の上マリッジ</a>・<a href={`${IBJ}/89556/`} {...ext}>ありおりマリー</a>・<a href={`${IBJ}/84746/`} {...ext}>ウェディングファン</a>、<a href={WF_URL} {...ext}>ウェディングファン公式サイト「PRICE」</a>、<a href={SAKANOUE_PRICE_URL} {...ext}>坂の上マリッジ「料金のご案内」</a>（いずれも{CHECKED}確認・税込）。坂の上マリッジの20代限定プランは、自社公式の料金ページではプラン名の表示を確認できませんでしたが、入会金55,000円・登録費55,000円・月会費16,500円・成婚料275,000円のプランが掲載されており、金額はIBJ公式の20代限定プランと一致します。1年総額は当サイト算出です。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>千代田区の年齢別の未婚率（令和7年国勢調査）</h2>
          <div className={body}>
            <p>
              令和7年国勢調査の配偶関係別人口から、千代田区・特別区部（東京23区）・全国の未婚率を算出しました。千代田区は、男性の未婚率が25〜39歳で特別区部を上回る一方、女性はすべての年代で特別区部を下回っています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性 千代田区</th><th className={th}>男性 特別区部</th><th className={th}>男性 全国</th><th className={th}>女性 千代田区</th><th className={th}>女性 特別区部</th><th className={th}>女性 全国</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={tdName}>{c.age}</td><td className={td}><strong>{c.cm.toFixed(1)}%</strong></td><td className={td}>{c.km.toFixed(1)}%</td><td className={td}>{c.jm.toFixed(1)}%</td><td className={td}><strong>{c.cf.toFixed(1)}%</strong></td><td className={td}>{c.kf.toFixed(1)}%</td><td className={td}>{c.jf.toFixed(1)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              千代田区の25〜39歳の未婚者は、男性5,664人、女性3,882人です（同表から当サイト集計）。35〜39歳の女性の未婚率は33.7%で、特別区部（39.8%）より6.1ポイント低くなっています。区の人口は少ないため、統計上の差は年ごとに変わりやすい点にご留意ください。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和7年国勢調査 人口等基本集計（不詳補完値）」第4-3表</a>（e-Stat、{CENSUS_CHECKED}取得）。国籍総数。未婚率は「未婚 ÷（総数 − 配偶関係不詳）」で当サイトが算出しました。千代田区の該当年齢では配偶関係「不詳」は0人です。同じ表による千代田区の未婚者数と男女差は<Link href="/knowledge/akihabara/" className="underline">秋葉原（千代田区）のページ</Link>に掲載しています。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>九段下で働く方・千代田区にお住まいの方が使える公的支援</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>取組</th><th className={th}>料金</th><th className={th}>対象・期間</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={tdName}>TOKYO縁結び（東京都のAIマッチングシステム）</td><td className={td}>登録料11,000円（活動開始の翌月1日から2年間）</td><td className={td}>結婚を希望する18歳以上の独身の方で、都内に在住・在勤・在学の方。完全オンラインのサービスで実店舗はありません</td></tr>
                  <tr className={tr}><td className={tdName}>千代田区のTOKYO縁結び登録費用助成</td><td className={td}>1人11,000円（1回限り）</td><td className={td}>千代田区在住の独身の方で、申請日が属する年度の4月1日時点で20歳以上49歳未満の方。令和8年度は2026年10月1日〜2027年3月31日に支払った方。区民ポータルサイトから申請</td></tr>
                  <tr className={tr}><td className={tdName}>お試し結婚相談（東京都）</td><td className={td}>無料</td><td className={td}>TOKYO縁結びの会員。2027年3月31日まで、期間中に1人1回限り・全888人、毎月111名の先着順</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              九段下駅の周辺に勤務している方は、都外にお住まいでも在勤の条件を満たすため、TOKYO縁結びに入会できます。千代田区の助成は区内にお住まいの方が対象で、在勤の方は対象外です。千代田区役所は九段南1-2-1にありますが、助成の申請は区民ポータルサイトから行います。申請に必要な書類は<Link href="/knowledge/akihabara/" className="underline">秋葉原（千代田区）のページ</Link>でご案内しています。
            </p>
            <p>
              TOKYO縁結びの累計入会申込数は約43,000人（2026年12月15日時点）と公表されています。担当者による交際中の支援を希望する方は、上の表の結婚相談所の無料相談で、面談の方法と1年間の総額を確認してください。
            </p>
            <p className={note}>出典：TOKYOふたりSTORY <a href={ENMUSUBI_URL} {...ext}>「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>「お試し結婚相談」</a>、<a href={CHIYODA_URL} {...ext}>千代田区「TOKYO縁結び登録費用助成」（2026年11月16日更新）</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>確認できなかった情報</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li>IBJに加盟していない相談所（他の連盟に加盟する相談所や独立系の相談所）が九段下駅の周辺にあるかは、当サイトでは確認できませんでした。</li>
            <li>坂の上マリッジとウェディングファン以外の8件は、自社の公式サイトの料金表との照合を行っていません。IBJ公式サイトの掲載値と異なる場合があります。</li>
            <li>各相談所の会員数・成婚数・面談場所の詳細（店舗での面談の可否）は、比較できる形で公表されていませんでした。</li>
          </ul>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/akihabara/" className={pill}>秋葉原（千代田区）の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/yurakucho/" className={pill}>有楽町の婚活パーティー・結婚相談所</Link>
            <Link href="/knowledge/bunkyo/" className={pill}>文京区の結婚相談所</Link>
            <Link href="/knowledge/ibj-kameiten/" className={pill}>IBJ加盟店の選び方</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
          </div>
        </section>

        <section className={sec}>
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

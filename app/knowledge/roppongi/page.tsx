import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { yen } from "@/data/fees";

// 事実はすべて一次情報から転記・集計（2026-12-22 確認）。
// ・港区の加盟相談所97件：IBJ（日本結婚相談所連盟）公式の港区一覧 /area/tokyo/minato/（全5ページ。表示順が変わるため6巡して97件のIDを確定）と、各相談所ページ /area/tokyo/<加盟番号>/ の「住所」「最寄り駅」を全件取得し、当サイトで町名別に集計
//   番地を出していない「近辺」表記は33件で、いずれも最寄り駅の表示なし。南青山39・北青山7は /knowledge/omotesando/（2026-12-16 集計）と同数
// ・六本木の9件の採用規則：①所在地が六本木（8件）、または ②最寄り駅が六本木駅・六本木一丁目駅（Felice Lab。所在地は麻布台、自社公式 felice-lab.jp/access に「六本木一丁目駅から徒歩5分」）
// ・麻布十番・西麻布の8件：最寄り駅（最初の表示）が麻布十番駅の5件と、番地非公開で所在地が麻布十番（1件）・西麻布（2件）の3件
// ・料金：自社公式の料金表を優先し、自社公式で確認できないものはIBJ公式の掲載値。
//   Marions marions.jp/plan/ ／ Grace Mariage grace-mariage.com/plan/ ／ 結婚ブランディングスタジオM kekkon-brandingstudio-m.com/service-price ／ 縁吉 enkichi.jp/plan
//   CELENTE celente.jp/membership.html ／ Felice Lab felice-lab.jp/plan2 ／ ゆかり縁 luckhills.com/yucari/price.php ／ ラシック lachic.jp.net/course-price/ ／ 婚活KOKO k-kokotokyo.com/price/ ／ ナウマリ nowmari.com/plan
//   初期費用の内訳：縁吉 入会金55,000＋登録料30,000 ／ CELENTE 154,000＋33,000 ／ Felice Lab 22,000＋33,000＋年間サポート費33,000 ／ ゆかり縁 55,000＋33,000＋活動サポート費165,000 ／ ラシック 55,000＋33,000 ／ ナウマリ 99,000＋33,000
//   公式とIBJの相違：縁吉（IBJは入会時118,000円＝85,000＋初月33,000と一致。U35の月会費は公式16,500円・IBJ15,000円）、CELENTE（IBJにプリミアコースの掲載なし）
// ・代表コース＝年齢・職業などの条件がないコースのうち、1年の活動費（初期費用＋月会費×12）が最も低いもの。お試しコース（縁吉・ナウマリ）は除外
// ・1年総額＝初期費用＋月会費×12＋成婚料（お見合い料は含まない）。コード内で計算
// ・大手7社の店舗：各社公式の店舗一覧
// ・港区：結婚支援、結婚＆恋愛フェスタ2027、子ども・家庭支援 令和8年度版 事業概要（PDF・冊子89ページの次）、令和6年度予算要求事業概要書（PDF）、子育て世帯等住宅取得支援事業補助金
// ・東京都：TOKYOふたりSTORY（TOKYO縁結び・よくあるご質問・お試し結婚相談・八結びカレンダー）、福祉局「令和8年度 区市町村実施事業」

const CHECKED = "2026年12月22日";
const IBJ = "https://www.ibjapan.com/area/tokyo";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const CALENDAR_URL = `${FS}/hachimusubicalendar/`;
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const MINATO = "https://www.city.minato.tokyo.jp";
const MINATO_KEKKON_URL = `${MINATO}/kosodatesien/kodomo/kate/index-shien.html`;
const MINATO_FESTA27_URL = `${MINATO}/kodomowakamonoshien/kaigakonnkuru2026.html`;
const MINATO_R8_URL = `${MINATO}/documents/181857/05kodomokatei8.pdf`;
const MINATO_R6_URL = `${MINATO}/documents/145161/r6jyuutenn3ver2.pdf`;
const MINATO_HOUSE_URL = `${MINATO}/jutakushien/zyutakuhozyo.html`;

type Soudanjo = {
  id: string;
  name: string;
  place: string;
  walk: string;
  placeUrl?: string;
  plan: string;
  initial: number;
  monthly: number;
  success: number;
  omiai: string;
  feeUrl?: string;
  slug?: string;
};

// 六本木駅・六本木一丁目駅の周辺（1年総額の低い順）
const roppongi: Soudanjo[] = [
  { id: "71550", name: "結婚相談所 MyOwn-en", place: "六本木（番地は非公開）", walk: "駅の表示なし", plan: "ライトプラン", initial: 77000, monthly: 9800, success: 220000, omiai: "3,300円" },
  { id: "45597", name: "結婚ブランディングスタジオM", place: "六本木7丁目", walk: "六本木駅 2番出口・徒歩4分／乃木坂駅 5番出口・徒歩5分", plan: "スタンダードプラン", initial: 100000, monthly: 10000, success: 220000, omiai: "無料", feeUrl: "https://kekkon-brandingstudio-m.com/service-price" },
  { id: "76321", name: "M.Angelien", place: "六本木1丁目（アークタワーズサウス）", walk: "六本木一丁目駅・徒歩5分", plan: "スタンダードプラン", initial: 165000, monthly: 5500, success: 220000, omiai: "5,500円" },
  { id: "62672", name: "Felice Lab", place: "麻布台3丁目", walk: "六本木一丁目駅・徒歩5分", placeUrl: "http://www.felice-lab.jp/access", plan: "スタンダードコース（31〜54歳）", initial: 88000, monthly: 15400, success: 242000, omiai: "無料", feeUrl: "http://www.felice-lab.jp/plan2" },
  { id: "99599", name: "EnMatch", place: "六本木（番地は非公開）", walk: "駅の表示なし", plan: "スタンダードプラン", initial: 120000, monthly: 20000, success: 240000, omiai: "記載なし" },
  { id: "10395", name: "Marions（マリヨン）", place: "六本木4丁目（運営会社の所在地）", walk: "駅の表示なし。オンラインでの活動が中心", placeUrl: "https://marions.jp/about/", plan: "Marionsプラン", initial: 165000, monthly: 16500, success: 250000, omiai: "0円", feeUrl: "https://marions.jp/plan/" },
  { id: "45349", name: "グレースマリアージュ東京（Grace Mariage）", place: "六本木3丁目（鶯ビル地下1階）", walk: "六本木駅 3番出口・徒歩4分", plan: "ライト", initial: 143000, monthly: 15000, success: 330000, omiai: "0円", feeUrl: "https://www.grace-mariage.com/plan/", slug: "結婚相談所-グレースマリアージュ東京-Grace-Mariage-Tokyo-a083" },
  { id: "92298", name: "CELENTE（セレンテ）六本木サロン", place: "六本木1丁目（会員専用相談室）", walk: "六本木一丁目駅・徒歩1分", placeUrl: "https://www.celente.jp/access.html", plan: "プリミアコース", initial: 187000, monthly: 13200, success: 330000, omiai: "9,900円/回", feeUrl: "https://www.celente.jp/membership.html" },
  { id: "85544", name: "婚活サロン 縁吉", place: "六本木7丁目（R7ビルディング）", walk: "六本木駅 7番出口・徒歩1分", placeUrl: "https://www.enkichi.jp/access", plan: "サポートプラン", initial: 85000, monthly: 33000, success: 330000, omiai: "0円", feeUrl: "https://www.enkichi.jp/plan" },
];

// 麻布十番・西麻布（1年総額の低い順）
const azabu: Soudanjo[] = [
  { id: "47868", name: "麻布TFサロン", place: "三田1丁目", walk: "麻布十番駅・徒歩4分", plan: "麻布TFサロンプラン", initial: 110000, monthly: 11000, success: 220000, omiai: "0円" },
  { id: "40843", name: "結婚相談所ラシック", place: "麻布十番1丁目", walk: "麻布十番駅 5a出口・徒歩2分", plan: "スタンダードコース", initial: 88000, monthly: 16500, success: 220000, omiai: "無料", feeUrl: "https://www.lachic.jp.net/course-price/", slug: "結婚相談所ラシック-e814" },
  { id: "65715", name: "デュマン", place: "麻布十番2丁目", walk: "麻布十番駅・徒歩2分", plan: "正会員コース", initial: 110000, monthly: 13400, success: 275000, omiai: "記載なし" },
  { id: "00490", name: "結婚相談所 Ark Royal", place: "西麻布（番地は非公開）", walk: "駅の表示なし", plan: "スタンダードプラン（30代から50代向け）", initial: 100000, monthly: 20000, success: 250000, omiai: "記載なし" },
  { id: "79457", name: "ナウマリ", place: "西麻布（番地は非公開）", walk: "駅の表示なし", plan: "基本プラン", initial: 132000, monthly: 16500, success: 275000, omiai: "0円", feeUrl: "http://www.nowmari.com/plan" },
  { id: "69535", name: "婚活KOKO", place: "麻布十番3丁目", walk: "麻布十番駅 1番出口・徒歩2分", plan: "通常コース", initial: 165000, monthly: 16500, success: 330000, omiai: "0円", feeUrl: "https://k-kokotokyo.com/price/" },
  { id: "67561", name: "結婚相談所Agum", place: "麻布十番（番地は非公開）", walk: "駅の表示なし", plan: "Gumコース", initial: 132000, monthly: 22000, success: 330000, omiai: "記載なし" },
  { id: "05812", name: "ゆかり縁", place: "南麻布1丁目", walk: "麻布十番駅・徒歩5分（南北線）", plan: "基本料金プラン", initial: 253000, monthly: 16500, success: 319000, omiai: "0円", feeUrl: "https://luckhills.com/yucari/price.php" },
];

const total12 = (s: { initial: number; monthly: number; success: number }) => s.initial + s.monthly * 12 + s.success;
const median = (xs: number[]) => {
  const a = [...xs].sort((x, y) => x - y);
  const m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
};
const rTotals = roppongi.map(total12);
const aTotals = azabu.map(total12);
const allTotals = [...rTotals, ...aTotals];
const rMin = yen(Math.min(...rTotals));
const rMax = yen(Math.max(...rTotals));
const rMed = yen(median(rTotals));
const officialN = [...roppongi, ...azabu].filter((s) => s.feeUrl).length;
const ibjOnlyN = roppongi.length + azabu.length - officialN;
const COST_MEDIAN = 399200; // /knowledge/cost/ の掲載値

// IBJ公式の港区97件を所在地の町名で集計（hidden＝番地を出していない「近辺」表記）
const towns = [
  { town: "南青山", n: 39, hidden: 11 },
  { town: "六本木", n: 8, hidden: 3 },
  { town: "北青山", n: 7, hidden: 0 },
  { town: "赤坂", n: 5, hidden: 3 },
  { town: "浜松町", n: 5, hidden: 2 },
  { town: "港南", n: 5, hidden: 5 },
  { town: "麻布十番", n: 4, hidden: 1 },
  { town: "高輪", n: 4, hidden: 2 },
  { town: "新橋", n: 3, hidden: 0 },
  { town: "芝", n: 3, hidden: 2 },
  { town: "西麻布", n: 2, hidden: 2 },
  { town: "南麻布・虎ノ門・白金台・東新橋（各2件）", n: 8, hidden: 0 },
  { town: "麻布台・白金（各1件）", n: 2, hidden: 2 },
  { town: "三田・西新橋（各1件）", n: 2, hidden: 0 },
];
const townTotal = towns.reduce((s, t) => s + t.n, 0);
const hiddenTotal = towns.reduce((s, t) => s + t.hidden, 0);

// 大手7社の都内店舗（各社公式の店舗一覧）
const majors = [
  { name: "ツヴァイ", review: "/review/zwei/", stores: "東京銀座店（日比谷線などの銀座駅 A5出口から徒歩2分）・渋谷・新宿・池袋・立川・町田", url: "https://www.zwei.com/branch/kantou/tokyo/" },
  { name: "オーネット", review: "/review/onet/", stores: "銀座・渋谷・新宿・町田、池袋と北千住のブランチ", url: "https://onet.co.jp/branch/kanto/tokyo/" },
  { name: "サンマリエ", review: "/review/sunmarie/", stores: "恵比寿サロン（恵比寿駅から徒歩2分）・新宿サロン", url: "https://www.sunmarie.co.jp/store/kanto/" },
  { name: "IBJメンバーズ", review: "/review/ibj-members/", stores: "東京・銀座・有楽町・新宿西口", url: "https://www.loungemembers.com/lounge" },
  { name: "パートナーエージェント", review: "/review/partner-agent/", stores: "銀座・新宿・立川・町田", url: "https://www.p-a.jp/branch/" },
  { name: "ムスベル", review: "/review/musbell/", stores: "新宿本店・銀座・八王子・サテライト池袋", url: "https://www.musbell.co.jp/shop/" },
  { name: "フィオーレ", review: "/review/fiore/", stores: "東京店（八重洲1丁目）・新宿店", url: "https://www.total-marriage.com/salon/tokyo/" },
];

export const metadata: Metadata = {
  title: "六本木の結婚相談所9件の料金と場所｜1年総額の中央値60万円、港区97件の町名別集計",
  description:
    "六本木駅・六本木一丁目駅周辺の結婚相談所9件の初期費用・月会費・成婚料と1年総額、出口・徒歩分を各社公式サイトとIBJの掲載で確認しました。麻布十番・西麻布の8件、港区の加盟相談所97件の町名別集計、大手の最寄り店舗、港区と東京都の結婚支援も整理しています。",
  alternates: { canonical: "/knowledge/roppongi/" },
};

const faqs = [
  {
    q: "六本木に結婚相談所は何件ありますか？",
    a: `IBJ（日本結婚相談所連盟）の公式サイトを${CHECKED}に当サイトで集計したところ、港区の加盟相談所97件のうち、所在地が六本木のものは8件でした。所在地は麻布台で、六本木一丁目駅から徒歩5分と案内している1件を加えると9件です。IBJに加盟していない相談所は、この件数に含まれていません。`,
  },
  {
    q: "六本木の結婚相談所の費用はいくらですか？",
    a: `六本木駅・六本木一丁目駅周辺の${roppongi.length}件について、1年で成婚した場合の総額（初期費用＋月会費12か月分＋成婚料）は${rMin}〜${rMax}、中央値は${rMed}でした（当サイト算出・お見合い料は含みません）。コースによって金額が変わるため、契約前に見積もりと概要書面でご確認ください。`,
  },
  {
    q: "六本木駅から最も近い結婚相談所はどこですか？",
    a: "所在地と徒歩分を公表している相談所では、都営大江戸線 六本木駅の7番出口から徒歩1分の「婚活サロン 縁吉」が最も短い表示です。六本木一丁目駅では、「CELENTE」の六本木サロンが自社公式サイトで徒歩1分と案内しています。いずれも面談は予約の際に場所をご確認ください。",
  },
  {
    q: "大手の結婚相談所は六本木に店舗がありますか？",
    a: `ツヴァイ、オーネット、サンマリエ、IBJメンバーズ、パートナーエージェント、ムスベル、フィオーレの7社の公式の店舗案内（${CHECKED}確認）には、六本木・麻布・赤坂の店舗はありませんでした。都内では銀座・渋谷・恵比寿・新宿などに店舗があります。`,
  },
  {
    q: "港区にお住まいの方や六本木に勤めている方は、TOKYO縁結びを利用できますか？",
    a: "利用できます。東京都の「TOKYO縁結び」は、都内に在住・在勤・在学のいずれかを満たす18歳以上の独身の方が対象です。都外にお住まいで六本木に勤めている方も、在勤の条件を満たします。登録料は11,000円（税込）で、月会費・お見合い料・成婚料はかかりません。港区による登録料の助成は確認できませんでした。",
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
  headline: "六本木の結婚相談所：駅周辺9件の料金と場所、港区97件の町名別集計と公的支援",
  description:
    "六本木駅・六本木一丁目駅周辺の結婚相談所9件と麻布十番・西麻布の8件の所在地・料金・1年総額、港区の加盟相談所97件の町名別集計、大手の店舗、港区と東京都の結婚支援を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/roppongi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "六本木の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/roppongi/" },
  ],
};

const sec = "mb-12";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tr = "border-t border-[#E5DCCF] align-top";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const note = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

function FeeTable({ rows }: { rows: Soudanjo[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
        <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>所在地・最寄り駅</th><th className={th}>コース</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料</th><th className={th}>1年総額</th></tr></thead>
        <tbody>
          {rows.map((s) => (
            <tr key={s.id} className={tr}>
              <td className={td}>{s.slug ? <Link href={`/agency/${s.slug}/`} className="text-[#A08447] underline">{s.name}</Link> : s.name}</td>
              <td className={td}>{s.place}<br />{s.walk}<br /><a href={s.placeUrl ?? `${IBJ}/${s.id}/`} {...ext}>所在地の出典</a></td>
              <td className={td}>{s.plan}<br /><a href={s.feeUrl ?? `${IBJ}/${s.id}/`} {...ext}>料金の出典（{s.feeUrl ? "自社公式" : "IBJ公式"}）</a></td>
              <td className={td}>{yen(s.initial)}</td>
              <td className={td}>{yen(s.monthly)}</td>
              <td className={td}>{yen(s.success)}</td>
              <td className={td}>{s.omiai}</td>
              <td className={td}><strong>{yen(total12(s))}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function KnowledgeRoppongi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "六本木の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          六本木の結婚相談所：駅周辺{roppongi.length}件の料金と場所、港区{townTotal}件の町名別集計と公的支援
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（所在地・料金は各相談所の公式サイトとIBJ公式サイト、公的支援は港区・東京都の公式サイトで同日に確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />六本木駅周辺の相談所は{roppongi.length}件。1年総額の中央値は{rMed}です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ（日本結婚相談所連盟）の公式サイトに掲載されている港区の相談所は{townTotal}件で、<strong>所在地が六本木のものは8件</strong>です。六本木一丁目駅から徒歩5分の麻布台の1件を加えた{roppongi.length}件を、このページの対象としました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>{roppongi.length}件で1年以内に成婚した場合の総額は<strong>{rMin}〜{rMax}</strong>です（当サイト算出・お見合い料を除く）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>最寄り駅からの徒歩分を公表しているのは{roppongi.length}件のうち6件で、いずれも徒歩5分以内です。残る3件は番地または最寄り駅を案内していません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>大手7社の店舗案内に、六本木の店舗はありませんでした。公的な仕組みでは、<strong>東京都の「TOKYO縁結び」（登録料11,000円・2年間）</strong>を利用できます。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>六本木駅・六本木一丁目駅周辺の結婚相談所{roppongi.length}件の料金</h2>
          <div className={body}>
            <p>
              掲載の対象は、IBJ公式サイトの港区の相談所{townTotal}件のうち、所在地が六本木の8件と、最寄り駅が六本木駅または六本木一丁目駅の1件（Felice Lab・麻布台3丁目）です。料金は、年齢や職業などの条件がないコースのうち、1年間の活動費（初期費用＋月会費12か月分）が最も低いものを載せています。Felice Labは年齢別のコースのみのため、31〜54歳を対象とするスタンダードコースを載せました。
            </p>
            <FeeTable rows={roppongi} />
            <p>
              1年総額は「初期費用＋月会費×12か月＋成婚料」で当サイトが計算した値です。お見合い料は含みません。CELENTEのプリミアコースは1回9,900円のお見合い料がかかるため、年12回の場合は118,800円を加えた{yen(675400 + 118800)}が目安になります（当サイト算出）。
            </p>
            <p>
              総額が最も高い縁吉は、初期費用が85,000円と{roppongi.length}件の中央値（{yen(median(roppongi.map((s) => s.initial)))}）を下回る一方、月会費が33,000円です。活動期間が長くなるほど他の相談所との差が広がるため、入会時の金額だけでなく、想定する活動期間で計算して比較することをおすすめします。縁吉には、U35応援 サポートプラン（入会金22,000円・登録料30,000円・月会費16,500円・成婚料176,000円）もあり、1年総額は{yen(52000 + 16500 * 12 + 176000)}です。
            </p>
            <p className={note}>※掲載順は1年総額の低い順で、推奨順ではありません。金額は税込で、いずれも{CHECKED}確認。M.AngelienはIBJ公式サイトに「登録料11,000円」「カウンセリング料5,500円」「お見合料5,500円」の表示もありますが、登録料が初期費用に含まれるかを判別できなかったため、表の総額には加えていません。加えた場合の1年総額は462,000円で、{roppongi.length}件の中央値は変わりません。Felice Labの初期費用には、年間サポート費33,000円を含みます。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>六本木の相談所の特徴と、契約前に確認したい点</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-3">
              <li><strong>CELENTE</strong>：本部は元赤坂にあり、六本木1丁目のサロンは会員専用の相談室です。無料カウンセリングは六本木サロンで行い、詳しい場所は予約の際に案内するとしています。入会資格には大学（大学院）卒業以上またはそれに準ずる方などの条件があり、入会審査があります。</li>
              <li><strong>グレースマリアージュ東京</strong>：2026年4月に開業した相談所です。同じ会社がパーソナルジムとエステサロンを同じ拠点で運営しており、利用は任意です。プロフィール写真の撮影料（目安15,000〜30,000円）は料金に含まれません。</li>
              <li><strong>Marions</strong>：オンラインでの活動が中心で、公式サイトで「お住まいの地域は問いません」と案内しています。入会金には、オンラインで行う3回のパーソナルレッスンが含まれます。男性向けには専用サービス「Marions MEN」を2026年9月30日に開始しています。専用サービスの案内ページには料金の表示がないため、男性の方は表の金額が適用されるかをご確認ください。</li>
              <li><strong>結婚ブランディングスタジオM</strong>：交際期間を延長して通算6か月を経過した場合や、宿泊を伴う旅行をした場合なども成婚とみなすと案内しています。成婚料が発生する条件は、契約前に書面で確認してください。</li>
              <li><strong>縁吉</strong>：条件のあるコースのほかに、1ヶ月お試しプラン（登録料10,000円・月会費22,000円）があります。本入会のコースとは内容が異なるため、上の表からは除きました。</li>
              <li><strong>EnMatch</strong>：月額20,000円の「サポート費」を表示しているフルコミットプランや、月会費12,000円の20代女性向けプランもあります。表には、条件のないスタンダードプランを載せました。</li>
            </ul>
            <p>
              成婚の定義は相談所によって異なります。成婚料の考え方は<Link href="/knowledge/seikonryou-taikaigo/" className="underline">退会後の成婚料</Link>、中途解約の際の返金は<Link href="/knowledge/kaiyaku/" className="underline">結婚相談所の解約・返金</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href="https://www.celente.jp/company.html" {...ext}>CELENTE 会社概要</a>・<a href="https://www.celente.jp/access.html" {...ext}>アクセスマップ</a>・<a href="https://www.celente.jp/membership.html" {...ext}>ご入会案内</a>、<a href="https://www.grace-mariage.com/" {...ext}>グレースマリアージュ東京</a>・<a href="https://www.grace-mariage.com/plan/" {...ext}>料金</a>、<a href="https://marions.jp/plan/" {...ext}>Marions 料金</a>・<a href="https://men.marions.jp/lp/" {...ext}>Marions MEN</a>、<a href="https://kekkon-brandingstudio-m.com/service-price" {...ext}>結婚ブランディングスタジオM サービス・料金</a>、<a href="https://www.enkichi.jp/plan" {...ext}>縁吉 プラン・料金</a>、<a href={`${IBJ}/99599/`} {...ext}>EnMatch（IBJ公式）</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>麻布十番・西麻布の相談所{azabu.length}件の料金</h2>
          <div className={body}>
            <p>
              六本木に隣接する地域も候補に入れる方のために、IBJ公式サイトで最寄り駅の最初に麻布十番駅が表示される5件と、番地を公開せず所在地を麻布十番・西麻布と案内している3件を、同じ方法で整理しました。1年総額は{yen(Math.min(...aTotals))}〜{yen(Math.max(...aTotals))}、中央値は{yen(median(aTotals))}で、六本木の{roppongi.length}件とほぼ同じ水準です。
            </p>
            <FeeTable rows={azabu} />
            <p className={note}>※掲載順は1年総額の低い順です。金額は税込で、いずれも{CHECKED}確認。ゆかり縁の初期費用は、入会金55,000円・登録料33,000円・プレミアム活動サポート費165,000円の合計です。Ark Royalは30代から50代向けのプランのみの掲載です。ナウマリの1ヵ月お試しプラン（5,500円）は表から除きました。婚活KOKOの麻布十番のサロンは、公式サイトに3丁目5-7の住所も掲載されています。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>港区の加盟相談所{townTotal}件の町名別の件数（当サイト集計）</h2>
          <div className={body}>
            <p>
              IBJ公式サイトの港区の相談所{townTotal}件について、各相談所ページの住所を町名ごとに数えました。六本木は8件で、南青山の39件に次いで多い地域です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>町名</th><th className={th}>件数</th><th className={th}>うち番地を公開していない件数</th></tr></thead>
                <tbody>
                  {towns.map((t) => (
                    <tr key={t.town} className={tr}><td className={td}>{t.town}</td><td className={td}>{t.n}件</td><td className={td}>{t.hidden}件</td></tr>
                  ))}
                  <tr className={tr}><td className={td}><strong>合計</strong></td><td className={td}><strong>{townTotal}件</strong></td><td className={td}><strong>{hiddenTotal}件</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>
              {townTotal}件のうち{hiddenTotal}件は「六本木 近辺」のように町名までの表示で、最寄り駅も案内していません。面談の場所がサロンか、カフェやオンラインかは相談所によって異なるため、予約の際に確認してください。青山側の相談所の最寄り駅や料金は<Link href="/knowledge/omotesando/" className="underline">表参道の結婚相談所</Link>のページで整理しています。
            </p>
            <p className={note}>出典：IBJ公式サイト <a href={`${IBJ}/minato/`} {...ext}>港区の相談所一覧</a>・<a href={`${IBJ}/minato/roppongi/`} {...ext}>六本木の相談所一覧</a>（{CHECKED}確認・当サイト集計）。IBJに加盟していない相談所は含みません。連盟の違いは<Link href="/knowledge/renmei/" className="underline">結婚相談所の連盟</Link>で整理しています。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>六本木から通える大手7社の店舗</h2>
          <div className={body}>
            <p>
              大手7社の公式の店舗案内を確認したところ、六本木・麻布・赤坂の店舗はありませんでした。店舗での面談を希望する場合は、銀座や恵比寿などの店舗が候補になります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>都内の店舗</th><th className={th}>出典</th></tr></thead>
                <tbody>
                  {majors.map((m) => (
                    <tr key={m.name} className={tr}>
                      <td className={td}><Link href={m.review} className="text-[#A08447] underline">{m.name}</Link></td>
                      <td className={td}>{m.stores}</td>
                      <td className={td}><a href={m.url} {...ext}>公式の店舗案内</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={note}>※いずれも{CHECKED}確認。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>港区と東京都の結婚支援（{CHECKED}時点）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>実施主体</th><th className={th}>取組</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>東京都</td><td className={td}>TOKYO縁結び（AIマッチングシステム）</td><td className={td}>登録料11,000円（税込・2年間）。月会費・お見合い料・成婚料なし。累計入会申込数は43,000人（2026年12月15日時点）</td></tr>
                  <tr className={tr}><td className={td}>東京都</td><td className={td}>お試し結婚相談</td><td className={td}>TOKYO縁結びの会員が結婚相談所のサービスを無料で体験できる。毎月111名・先着順（全888人）、1人1回限り</td></tr>
                  <tr className={tr}><td className={td}>港区</td><td className={td}>結婚＆恋愛フェスタ2027</td><td className={td}>2027年2月23日（火・祝）に東京タワーで開催予定。結婚への関心を高める催しで、2026年2月11日の前回は延べ611人が参加（入場無料）</td></tr>
                  <tr className={tr}><td className={td}>港区</td><td className={td}>子育て世帯等住宅取得支援事業補助金</td><td className={td}>夫婦のいずれかが40歳未満の世帯などを対象に、住宅購入の手続きに要する費用の一部を補助。床面積50平方メートル以上などの要件あり</td></tr>
                  <tr className={tr}><td className={td}>港区</td><td className={td}>お相手の紹介、TOKYO縁結びの登録料の助成、新婚世帯の家賃・引越費用の補助</td><td className={td}>実施を確認できませんでした</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              港区の令和8年度版の事業概要で「結婚支援」として挙げられているのは、セミナーやイベント、ワークショップの開催です。区が独身の方どうしを引き合わせる事業は掲載されていません。令和6年度の予算要求資料には、新生活を始める若年世帯に住居費と引越費用を補助する「新生活スタートアップ支援金」が記載されていましたが、令和8年度版の事業概要には掲載がなく、実施を確認できませんでした。東京都福祉局が公表している令和8年度の区市町村実施事業（地域少子化対策重点推進交付金）にも、港区の掲載はありません。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">六本木周辺で2026年に開かれた催し（すべて終了）</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li>8月8日「TOKYO結婚おうえんフェスタ 〜はちみつ結びの日〜」：東京都の主催で、麻布台ヒルズで開催</li>
              <li>9月19日「赤坂de縁結び」：東京都と日本結婚相手紹介サービス協議会の主催。18歳以上の独身の方と50歳以上の方の2部制で、参加費は1,000円。会場は赤坂の日枝あかさか（千代田区）</li>
              <li>11月21日・22日「TOKYO∞八の字さんぽ」：麻布台ヒルズ、六本木の出雲大社東京分祠・毛利庭園、麻布十番商店街など港区内の7か所をめぐるスタンプラリー</li>
            </ul>
            <p>
              東京都の八結びカレンダーに掲載されている催しは、{CHECKED}の時点で12月20日の開催分までで、六本木周辺での今後の開催予定は確認できませんでした。TOKYO縁結びは、同日時点の公式サイトに利用停止の告知はありませんでした。東京都の交流イベントは、会員登録と書類の確認を終えてから申し込む仕組みです。参加を希望する場合は、先に登録を済ませておくと申込期限に間に合わせやすくなります。
            </p>
            <p className={note}>出典：TOKYOふたりSTORY <a href={ENMUSUBI_URL} {...ext}>「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>「お試し結婚相談」</a>・<a href={CALENDAR_URL} {...ext}>「八結びカレンダー」</a>、<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」</a>（2026年12月15日更新）、港区 <a href={MINATO_KEKKON_URL} {...ext}>「結婚支援」</a>・<a href={MINATO_FESTA27_URL} {...ext}>「結婚＆恋愛フェスタ2027」絵画コンクール</a>・<a href={MINATO_R8_URL} {...ext}>「令和8年度版 事業概要」（PDF）</a>・<a href={MINATO_R6_URL} {...ext}>「令和6年度予算要求事業概要書」（PDF）</a>・<a href={MINATO_HOUSE_URL} {...ext}>「子育て世帯等住宅取得支援事業補助金」</a>（いずれも{CHECKED}確認）。「確認できませんでした」は、当サイトが同日に港区の公式サイトとWeb検索で調べた範囲での判断です。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>費用の比較：六本木・麻布の相談所と全国の相談所</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>対象</th><th className={th}>1年で成婚した場合の総額</th><th className={th}>中央値</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>六本木駅周辺の{roppongi.length}件</td><td className={td}>{rMin}〜{rMax}</td><td className={td}>{rMed}</td></tr>
                  <tr className={tr}><td className={td}>麻布十番・西麻布の{azabu.length}件</td><td className={td}>{yen(Math.min(...aTotals))}〜{yen(Math.max(...aTotals))}</td><td className={td}>{yen(median(aTotals))}</td></tr>
                  <tr className={tr}><td className={td}>当サイトが料金を確認した全国の相談所（オンライン型を含む）</td><td className={td}><Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>に掲載</td><td className={td}>{yen(COST_MEDIAN)}</td></tr>
                  <tr className={tr}><td className={td}>TOKYO縁結び（東京都）</td><td className={td}>11,000円（2年間の登録料）</td><td className={td}>—</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              六本木駅周辺の中央値は、当サイトが料金を確認した22社の中央値を{yen(median(rTotals) - COST_MEDIAN)}上回ります。六本木・麻布の{allTotals.length}件は、すべて22社の中央値を超えていました。全国の集計にはオンライン型の相談所も含まれるため、対面での面談や個別のサポートの有無もあわせて比較する必要があります。来店の必要がない場合は、<Link href="/compare/online/" className="underline">オンライン型の相談所</Link>も候補になります。
            </p>
            <p className={note}>※いずれも税込で、お見合い料は含みません。各社の金額は<Link href="/compare/" className="underline">料金比較</Link>で確認できます。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>確認できなかった情報</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li>17件のうち{ibjOnlyN}件は、自社の公式サイトで料金を確認できなかったため、IBJ公式サイトの掲載値を載せています。IBJ公式サイトは「掲載している料金情報は最新ではない可能性があります」と案内しています。</li>
            <li>縁吉は、IBJ公式サイトでは入会時の費用が118,000円、35歳以下向けプランの月会費が15,000円と表示されています。このページでは、自社公式サイトの金額（入会金と登録料の合計85,000円、U35プランの月会費16,500円）を採用しました。</li>
            <li>CELENTEのプリミアコースは、自社公式サイトにのみ掲載されています。営業時間も、自社公式サイトは19時まで、IBJ公式サイトは20時までと異なります。</li>
            <li>IBJ以外の連盟に加盟する相談所や、連盟に加盟していない相談所が六本木に何件あるかは、公式の一覧で確認できませんでした。</li>
            <li>各相談所の会員数や、六本木で活動する会員の成婚率は、同じ基準で比較できる公表値がありませんでした。</li>
          </ul>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/omotesando/" className={pill}>表参道（青山・神宮前）の結婚相談所</Link>
            <Link href="/knowledge/yurakucho/" className={pill}>有楽町の婚活パーティー・結婚相談所</Link>
            <Link href="/knowledge/akihabara/" className={pill}>秋葉原（千代田区）の結婚相談所・婚活支援</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/keieisha/" className={pill}>経営者の婚活</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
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

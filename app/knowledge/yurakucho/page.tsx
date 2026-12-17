import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報（各社・自治体の公式ページ）から転記・集計（2026-12-17 取得）。
// ・婚活パーティー：公式一覧を全ページ取得し、早割・初参加価格の適用前の表示価格で当サイトが集計。集計元は下書き時の parties.csv（743行）
//   IBJ Matching 有楽町 /pref_tokyo/area_yurakucho（290件。0円の「結婚相談所の無料トライアル」2件と「個別相談会」2件を除き286件。うち4件は丸の内3-5-1 の飲食店）
//   IBJ Matching 銀座 /pref_tokyo/area_ginza（303件。0円の1件を除き302件。うち1件は京橋の飲食店）
//   オトコン 銀座 /search?city_code=102（86件。全件の会場がパートナーエージェント銀座店＝有楽町2-5-1 有楽町センタービル14階。参加費は各パーティーの詳細ページ）
//   TMSイベントポータル 有楽町 /pref/pref_tokyo/327（4ページ69件。全件が東京交通会館9F 905。開催が近い回は割引後の価格だけが表示されている場合がある）
//   有楽町エリア計 286＋86＋69＝441件。東京交通会館の会場は 186＋90＋69＝345件
//   年齢別の件数は、表示された対象年齢の下限〜上限に該当する件数（「30・40代」は30〜49歳、「〜33歳」のように下限がないものは18歳からとして計算。位・±2歳の緩和は含めない）
// ・街コンジャパン /areas/tokyo/ag1302/yurakucho/（40ページ940件。エリア表示はオンライン910件・有楽町30件、主催者は画像の説明文で判定）
// ・IBJ加盟相談所の件数：IBJ公式の相談所検索 /area/tokyo/chuo/ginza/（59件）・/chiyoda/yurakucho/（4件）・/chiyoda/marunouchi/（2件）。最寄り駅は一覧に最初に表示される駅
// ・有楽町駅からの徒歩分：上の65件のうち番地を公開している相談所の IBJ公式ページ「最寄り駅」欄を確認。オーネット銀座店は自社公式（JR有楽町駅中央口 徒歩5分）
// ・7件の料金：自社公式（医の和は inoen.jp/course、オーネットは onet.co.jp/service/entry/）。
//   1年総額＝初期費用＋月会費×12＋成婚時の費用。銀座ブライダルサロンは入会時104,500円に月会費3か月分を含むため月会費は9か月分で計算（104,500＋16,500×9＋330,000）
// ・公的支援：TOKYOふたりSTORY、東京都の報道発表、千代田区「TOKYO縁結び登録費用助成」、栃木県「結婚支援」「マッチングサービス等の一時停止について」

const CHECKED = "2026年12月17日";
const PP = "https://www.partyparty.jp";
const PP_Y_URL = `${PP}/pref_tokyo/area_yurakucho`;
const PP_G_URL = `${PP}/pref_tokyo/area_ginza`;
const PP_QA_URL = `${PP}/qa`;
const OTO_LIST_URL = "https://www.otocon.jp/search?city_code=102";
const OTO_ACCESS_URL = "https://www.otocon.jp/area/ginza_access";
const OTO_FAQ_URL = "https://www.otocon.jp/guide/faq";
const TMS_LIST_URL = "https://www.exeo-japan.co.jp/pref/pref_tokyo/327";
const TMS_PLACE_URL = "https://www.exeo-japan.co.jp/location/1055";
const TMS_FAQ_URL = "https://www.exeo-japan.co.jp/faq/";
const MACHICON_URL = "https://machicon.jp/areas/tokyo/ag1302/yurakucho/";
const IBJ = "https://www.ibjapan.com/area/tokyo";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const SOUDAN_URL = `${FS}/soudan/`;
const CALENDAR_URL = `${FS}/hachimusubicalendar/`;
const KOURYU_URL = "https://www.metro.tokyo.lg.jp/information/press/2026/12/2026121014";
const FESTA_URL = "https://www.metro.tokyo.lg.jp/information/press/2025/10/2025102338";
const CHIYODA_URL = "https://www.city.chiyoda.lg.jp/koho/kurashi/volunteer/tokyoemmusubi-josei.html";
const TOCHIGI_URL = "https://www.pref.tochigi.lg.jp/a03/kekkonshien-top.html";
const TOCHIGI_STOP_URL = "https://www.pref.tochigi.lg.jp/a03/marriage/info.html";

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

// 婚活パーティーの集計（2026-12-17 取得）
const parties = [
  { name: "IBJ Matching（有楽町）", n: 286, place: "東京交通会館6階が276件、飲食店が10件", period: "12月18日〜1月31日", m: "5,400円", mr: "4,400〜8,400円", f: "2,400円", fr: "1,500〜4,900円", time: "90分が中心" },
  { name: "オトコン（銀座会場）", n: 86, place: "有楽町2丁目5-1 有楽町センタービル14階", period: "12月18日〜1月11日", m: "4,300円", mr: "3,800〜5,800円", f: "0円", fr: "0〜1,000円", time: "70分" },
  { name: "TMSイベントポータル（有楽町）", n: 69, place: "東京交通会館9階（905）", period: "12月19日〜2月28日", m: "5,500円", mr: "4,000〜5,500円", f: "1,500円", fr: "0〜2,500円", time: "一覧に記載なし" },
];
const partyTotal = parties.reduce((s, p) => s + p.n, 0);

// 曜日・時間帯（月〜金は祝日を含む）
const slots = [
  { name: "IBJ Matching（有楽町）", wdDay: 23, wdNight: 48, weAm: 39, wePm: 105, weNight: 71 },
  { name: "オトコン（銀座会場）", wdDay: 15, wdNight: 14, weAm: 6, wePm: 30, weNight: 21 },
  { name: "TMSイベントポータル（有楽町）", wdDay: 9, wdNight: 0, weAm: 0, wePm: 60, weNight: 0 },
];
const slotSum = (k: "wdDay" | "wdNight" | "weAm" | "wePm" | "weNight") => slots.reduce((s, r) => s + r[k], 0);

// 対象年齢に該当する件数（441件中）
const ages = [
  { age: 25, m: 52, f: 91 },
  { age: 30, m: 182, f: 216 },
  { age: 35, m: 165, f: 177 },
  { age: 40, m: 141, f: 129 },
  { age: 45, m: 121, f: 108 },
  { age: 50, m: 97, f: 77 },
  { age: 55, m: 68, f: 60 },
  { age: 60, m: 41, f: 39 },
  { age: 65, m: 40, f: 33 },
];
const pct = (n: number) => `${((n / partyTotal) * 100).toFixed(1)}%`;

type Soudanjo = {
  name: string;
  href?: string;
  place: string;
  walk: string;
  walkUrl: string;
  plan: string;
  initial: number;
  initialNote?: string;
  monthly: number;
  months: number;
  success: number;
  successNote?: string;
  feeUrl: string;
};

// 有楽町駅から徒歩5分以内と公式に記載されている7件（徒歩分の短い順）
const soudanjo: Soudanjo[] = [
  { name: "IBJメンバーズ 有楽町店", href: "/agency/結婚相談所IBJメンバーズ-有楽町店-0800/", place: "千代田区有楽町2-10-1 東京交通会館6階", walk: "徒歩1分（JR中央口・京橋口）", walkUrl: `${IBJ}/24723/`, plan: "1コース", initial: 308000, monthly: 18700, months: 12, success: 275000, feeUrl: "https://www.loungemembers.com/price" },
  { name: "ボンデクリック", href: "/agency/結婚相談所ボンデクリック-有楽町サロン-6aad/", place: "千代田区有楽町1-6-3 日比谷頴川ビル7階", walk: "徒歩2分（JR日比谷口）", walkUrl: `${IBJ}/17942/`, plan: "スタンダードコース（30歳以上）", initial: 86000, monthly: 15000, months: 12, success: 250000, feeUrl: "https://www.bon-declic.com/3320plan/" },
  { name: "パートナーエージェント 銀座店", href: "/agency/結婚相談所パートナーエージェント銀座店-c4d5/", place: "千代田区有楽町2-5-1 有楽町センタービル14階", walk: "徒歩3分（JR中央口）", walkUrl: "https://www.p-a.jp/branch/tokyo/ginza.html", plan: "コンシェルジュコース", initial: 165000, monthly: 18700, months: 12, success: 220000, feeUrl: "https://www.p-a.jp/guide/course/" },
  { name: "ハートマリアージュ銀座", place: "中央区銀座1-4-7 ハート147ビル", walk: "徒歩3分", walkUrl: "https://heartmariageginza2023.jp/", plan: "フルサポートプラン", initial: 88000, monthly: 10000, months: 12, success: 220000, feeUrl: "https://heartmariageginza2023.jp/" },
  { name: "オーネット 銀座店", href: "/review/onet/", place: "中央区銀座2-5-14 銀座マロニエビル8階", walk: "徒歩5分（JR中央口）", walkUrl: "https://onet.co.jp/branch/kanto/tokyo/ginza/", plan: "アクティブプラン", initial: 99000, monthly: 13200, months: 12, success: 27500, successNote: "交際サポート料（成婚料は0円）", feeUrl: "https://onet.co.jp/service/entry/" },
  { name: "医の和（えん）", place: "千代田区丸の内3-2-2 丸の内二重橋ビル3階", walk: "徒歩5分（日比谷駅 徒歩2分）", walkUrl: `${IBJ}/28557/`, plan: "一般会員（30歳以上）", initial: 100000, monthly: 15000, months: 12, success: 300000, feeUrl: "https://inoen.jp/course" },
  { name: "銀座ブライダルサロン", place: "中央区銀座6-4-8 曽根ビル4階", walk: "徒歩5分（銀座駅 徒歩3分）", walkUrl: `${IBJ}/88271/`, plan: "1コース", initial: 104500, initialNote: "月会費3か月分を含む", monthly: 16500, months: 9, success: 330000, feeUrl: "https://ginza-bridalsalon.net/price/" },
];
const total = (s: Soudanjo) => s.initial + s.monthly * s.months + s.success;
const sorted = soudanjo.map(total).sort((a, b) => a - b);
const totalMin = yen(sorted[0]);
const totalMax = yen(sorted[sorted.length - 1]);
const totalMedian = yen(sorted[(sorted.length - 1) / 2]);

// IBJ公式の相談所検索の町名別件数（最寄り駅は一覧に最初に表示される駅）
const towns = [
  { town: "有楽町（千代田区）", n: 4, st: "有楽町駅2件、日比谷駅1件、駅の表示なし1件" },
  { town: "丸の内（千代田区）", n: 2, st: "東京駅1件、日比谷駅1件" },
  { town: "銀座（中央区）", n: 59, st: "銀座駅14件、東銀座駅12件、銀座一丁目駅4件、有楽町駅・新富町駅・新橋駅が各2件、京橋駅1件、駅の表示なし22件" },
];
const townTotal = towns.reduce((s, t) => s + t.n, 0);

export const metadata: Metadata = {
  title: "有楽町の婚活パーティー441件の参加費と会場｜駅近の結婚相談所7件と東京都の支援",
  description:
    "有楽町の婚活パーティー441件の参加費（中央値は男性5,400円・女性1,900円）、対象年齢、曜日を3社の公式一覧から集計しました。有楽町駅から徒歩5分以内の結婚相談所7件の料金と、TOKYO縁結び・千代田区の助成も整理しています。",
  alternates: { canonical: "/knowledge/yurakucho/" },
};

const faqs = [
  {
    q: "有楽町の婚活パーティーの参加費はいくらですか？",
    a: `当サイトが${CHECKED}に、IBJ Matching・オトコン・TMSイベントポータルの公式一覧に掲載されていた有楽町エリアの${partyTotal}件を集計したところ、中央値は男性5,400円・女性1,900円でした。範囲は男性3,800〜8,400円、女性0〜4,900円です。早割や初参加価格の適用前の金額で、掲載内容は随時変わります。`,
  },
  {
    q: "会場はどこですか？",
    a: "IBJ Matchingの専用会場は東京交通会館の6階、TMSイベントポータルの会場は同じ建物の9階（905）です。オトコンの「銀座」会場は、住所が千代田区有楽町2丁目の有楽町センタービル14階で、有楽町駅から徒歩3分と案内されています。会場名に「銀座」とあっても、有楽町駅から近い場合があります。",
  },
  {
    q: "平日の仕事帰りに参加できますか？",
    a: "参加できる回があります。月曜日〜金曜日の17時以降に始まる回は、IBJ Matching（有楽町）が48件、オトコン（銀座会場）が14件でした。TMSイベントポータルの有楽町の回には、17時以降に始まるものはありませんでした。全体では約75%が土曜日・日曜日の開催です（祝日を含む集計、2026年12月17日時点）。",
  },
  {
    q: "40代・50代でも参加できるパーティーはありますか？",
    a: `あります。${partyTotal}件のうち、対象年齢に45歳が含まれる回は男性121件・女性108件、55歳が含まれる回は男性68件・女性60件でした。TMSイベントポータルは40代・50代を対象とする回が多く、69件のうち45歳が対象に含まれる回は男女とも39件です。`,
  },
  {
    q: "東京都の「TOKYO縁結び」の窓口は有楽町にありますか？",
    a: "窓口はありません。公式のよくあるご質問では、完全オンラインのサービスのため実店舗はないと案内されています。入会面談や活動相談はオンラインで行います。登録料は11,000円（2年間）で、千代田区にお住まいの20歳以上49歳未満の独身の方は、区の助成を申請できます（2026年12月17日確認）。",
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
  headline: "有楽町の婚活：婚活パーティー441件の参加費と会場、駅から徒歩5分以内の結婚相談所7件、東京都の支援",
  description:
    "有楽町エリアの婚活パーティーの参加費・対象年齢・開催曜日の集計、有楽町駅から徒歩5分以内の結婚相談所の所在地と料金、IBJ加盟相談所の町名別件数、東京都と千代田区の結婚支援を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/yurakucho/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "有楽町の婚活パーティー・結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/yurakucho/" },
  ],
};

const sec = "mb-12 w-full min-w-0";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tr = "border-t border-[#E5DCCF] align-top";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const note = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeYurakucho() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "有楽町の婚活パーティー・結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          有楽町の婚活：婚活パーティー{partyTotal}件の参加費と会場、駅から徒歩5分以内の結婚相談所{soudanjo.length}件、東京都の支援
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（パーティーの参加費・対象年齢と相談所の料金は各社の公式サイト、公的支援は東京都・千代田区・栃木県の公式サイトで同日に確認。件数・中央値・総額は当サイトの集計）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />有楽町の婚活パーティーは、参加費の中央値が男性5,400円・女性1,900円です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>会場</strong>：3社の公式一覧に掲載されていた{partyTotal}件のうち、<strong>345件が駅前の東京交通会館</strong>で開かれます。オトコンの「銀座」会場も、住所は千代田区有楽町2丁目です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>参加費</strong>：男性は3,800〜8,400円、女性は0〜4,900円です。男性の参加費が最も低い水準なのはオトコン（中央値4,300円）で、女性は86件のうち75件が0円でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>結婚相談所</strong>：有楽町駅から徒歩5分以内と公式に案内している相談所を{soudanjo.length}件確認しました。1年で成婚した場合の総額は<strong>{totalMin}〜{totalMax}</strong>です（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>公的支援</strong>：東京都の「TOKYO縁結び」は登録料11,000円（2年間）で、有楽町を含めて窓口はなく、すべてオンラインで利用します。千代田区にお住まいの方は登録料の助成を申請できます。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>有楽町の婚活パーティー{partyTotal}件の参加費と会場（当サイト集計）</h2>
          <div className={body}>
            <p>
              IBJ Matching（旧PARTY☆PARTY）、オトコン、TMSイベントポータルの公式サイトで、有楽町エリアの開催一覧を全件取得し、参加費を集計しました。{partyTotal}件すべてで、男性の参加費が女性より高く設定されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>主催・掲載サイト</th><th className={th}>件数</th><th className={th}>会場</th><th className={th}>開催日</th><th className={th}>男性 中央値（範囲）</th><th className={th}>女性 中央値（範囲）</th><th className={th}>所要時間</th></tr></thead>
                <tbody>
                  {parties.map((p) => (
                    <tr key={p.name} className={tr}>
                      <td className={td}>{p.name}</td><td className={td}>{p.n}件</td><td className={td}>{p.place}</td><td className={td}>{p.period}</td>
                      <td className={td}><strong>{p.m}</strong><br />（{p.mr}）</td><td className={td}><strong>{p.f}</strong><br />（{p.fr}）</td><td className={td}>{p.time}</td>
                    </tr>
                  ))}
                  <tr className={tr}><td className={td}>有楽町エリアの合計</td><td className={td}>{partyTotal}件</td><td className={td}>東京交通会館が345件</td><td className={td}>12月18日〜2月28日</td><td className={td}><strong>5,400円</strong><br />（3,800〜8,400円）</td><td className={td}><strong>1,900円</strong><br />（0〜4,900円）</td><td className={td}>—</td></tr>
                  <tr className={tr}><td className={td}>参考：IBJ Matching（銀座）</td><td className={td}>302件</td><td className={td}>銀座6丁目7-15 第2岩月ビルが292件、飲食店が10件</td><td className={td}>12月18日〜1月31日</td><td className={td}>5,400円<br />（4,400〜8,500円）</td><td className={td}>2,400円<br />（1,500〜4,700円）</td><td className={td}>90分が中心</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              IBJ Matchingでは、有楽町と銀座で参加費の中央値に差がありませんでした。会場は通いやすさで選べます。有楽町の286件のうち175件（61.2%）は、パーティーの題名に男性の年収条件などの「年収」という語が入っており、条件のある企画が多い会場です。飲食店で食事をしながら話す10件は男性6,200〜8,400円で、専用会場の回（4,400〜5,900円）より高くなります。
            </p>
            <p>
              支払いとキャンセルの条件も異なります。オトコンは開催日の3日前から、参加費の定価と同額のキャンセル料がかかります。TMSイベントポータルも3日前からで、参加費の全額、または参加費が2,000円以下の場合は一律2,000円です。IBJ Matchingは、お客様都合のキャンセルに参加費分のキャンセル料がかかります。女性の参加費が0円の回でも、キャンセル料は発生する場合があります。
            </p>
            <p className={note}>出典：IBJ Matching <a href={PP_Y_URL} {...ext}>有楽町の一覧</a>・<a href={PP_G_URL} {...ext}>銀座の一覧</a>・<a href={PP_QA_URL} {...ext}>よくある質問</a>、オトコン <a href={OTO_LIST_URL} {...ext}>銀座の一覧</a>・<a href={OTO_ACCESS_URL} {...ext}>銀座会場へのアクセス</a>・<a href={OTO_FAQ_URL} {...ext}>FAQ</a>、TMSイベントポータル <a href={TMS_LIST_URL} {...ext}>有楽町の一覧</a>・<a href={TMS_PLACE_URL} {...ext}>会場案内</a>・<a href={TMS_FAQ_URL} {...ext}>よくあるご質問</a>（いずれも{CHECKED}取得・当サイト集計）。早割・初参加価格の適用前の表示価格です。TMSイベントポータルの開催が近い回は、割引後とみられる価格だけが表示されている場合があります。IBJ Matchingの一覧にある0円の無料トライアル・個別相談会（有楽町4件・銀座1件）は除きました。有楽町の一覧には、丸の内3丁目の飲食店の回が4件含まれます。一覧の内容は随時変わります。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>年齢別に参加できる件数（有楽町エリア{partyTotal}件中）</h2>
          <div className={body}>
            <p>
              各パーティーに表示されている対象年齢をもとに、その年齢の方が対象に含まれる件数を数えました。表の年齢では男女とも30歳が最も多く、その後は年齢が上がるにつれて少なくなります。40歳以上では、男性が対象に含まれる回のほうが女性より多くなっています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性が対象の回</th><th className={th}>女性が対象の回</th></tr></thead>
                <tbody>
                  {ages.map((a) => (
                    <tr key={a.age} className={tr}><td className={td}>{a.age}歳</td><td className={td}>{a.m}件（{pct(a.m)}）</td><td className={td}>{a.f}件（{pct(a.f)}）</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              40代後半以降の方は、TMSイベントポータルも確認することをおすすめします。掲載69件のうち、55歳が対象に含まれる回は男性30件・女性27件でした。IBJ Matchingは286件のうち男性21件・女性20件、オトコンは86件のうち男性17件・女性13件です。
            </p>
            <p className={note}>※前掲の3社の一覧（{CHECKED}取得）から当サイトが集計しました。年齢以外に、年収・職業などの条件がある回も含みます。対象年齢の表示に「位」が付く回は、IBJ Matchingでは＋3歳まで、オトコンでは±2歳まで参加できると案内されていますが、集計には反映していません。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>開催の曜日と時間帯：土曜日・日曜日が約75%</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>主催・掲載サイト</th><th className={th}>月〜金 17時前</th><th className={th}>月〜金 17時以降</th><th className={th}>土日 午前</th><th className={th}>土日 12〜17時前</th><th className={th}>土日 17時以降</th></tr></thead>
                <tbody>
                  {slots.map((s) => (
                    <tr key={s.name} className={tr}><td className={td}>{s.name}</td><td className={td}>{s.wdDay}件</td><td className={td}>{s.wdNight}件</td><td className={td}>{s.weAm}件</td><td className={td}>{s.wePm}件</td><td className={td}>{s.weNight}件</td></tr>
                  ))}
                  <tr className={tr}><td className={td}>合計</td><td className={td}>{slotSum("wdDay")}件</td><td className={td}>{slotSum("wdNight")}件</td><td className={td}>{slotSum("weAm")}件</td><td className={td}>{slotSum("wePm")}件</td><td className={td}>{slotSum("weNight")}件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              仕事帰りに参加したい方は、IBJ Matchingとオトコンの平日17時以降の回が候補になります。オトコンは全件が70分で、有楽町駅から徒歩3分の会場のため、平日の短い時間でも予定を組みやすい形式です。
            </p>
            <p className={note}>※開始時刻で分類しました。月〜金には、2027年1月11日（成人の日）などの祝日と年末年始を含みます。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>街コンジャパンの「有楽町」一覧は、940件のうち910件がオンライン</h2>
          <div className={body}>
            <p>
              複数の主催者の催しを掲載する「街コンジャパン」で有楽町を選ぶと、940件と表示されます。全40ページを確認したところ、開催地が有楽町の催しは30件で、残る910件は開催地が「オンライン」の催しでした。会場に足を運びたい方は、開催地の表示を確認してください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>主催者</th><th className={th}>有楽町での件数</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>TMSイベント</td><td className={td}>18件</td><td className={td}>東京交通会館9階での個室婚活パーティー（TMSイベントポータルと同じ会場）</td></tr>
                  <tr className={tr}><td className={td}>サマンサパーティー</td><td className={td}>11件</td><td className={td}>有楽町2丁目の飲食店での食事会や、ダーツの会。男性3,600〜6,500円・女性1,600〜3,500円</td></tr>
                  <tr className={tr}><td className={td}>OFFICE FUKATSUKI</td><td className={td}>1件</td><td className={td}>27〜39歳の飲み歩き企画。男性5,000円・女性1,500円</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              飲食店での会には、友人づくりを含む交流を目的とするものもあります。結婚を前提に相手を探す方は、題名や参加条件に「婚活」と書かれた回を選ぶと目的が合いやすくなります。
            </p>
            <p className={note}>出典：<a href={MACHICON_URL} {...ext}>街コンジャパン「有楽町の街コン・婚活パーティー」</a>（{CHECKED}取得・当サイト集計）。サマンサパーティーの参加費は、金額の表示がない1件を除いた10件の範囲です。TMSイベントの18件は、前掲の{partyTotal}件と重複します。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>有楽町駅から徒歩5分以内の結婚相談所{soudanjo.length}件の料金</h2>
          <div className={body}>
            <p>
              有楽町駅からの所要時間を5分以内と公式に案内している相談所のうち、番地と料金を確認できた{soudanjo.length}件です。店舗で担当者と面談できるコースのうち、初期費用が最も低いものを掲載しました。1年総額の中央値は{totalMedian}です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[940px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>所在地・有楽町駅から</th><th className={th}>コース</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚時の費用</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {soudanjo.map((s) => (
                    <tr key={s.name} className={tr}>
                      <td className={td}>{s.href ? <Link href={s.href} className="text-[#A08447] underline">{s.name}</Link> : s.name}</td>
                      <td className={td}>{s.place}<br />{s.walk}<br /><a href={s.walkUrl} {...ext}>所在地の出典</a></td>
                      <td className={td}>{s.plan}<br /><a href={s.feeUrl} {...ext}>料金の出典</a></td>
                      <td className={td}>{yen(s.initial)}{s.initialNote ? <><br />（{s.initialNote}）</> : null}</td>
                      <td className={td}>{yen(s.monthly)}</td>
                      <td className={td}>{yen(s.success)}{s.successNote ? <><br />{s.successNote}</> : null}</td>
                      <td className={td}><strong>{yen(total(s))}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              オーネットのアクティブプランは、オーネットの会員どうしで相手を探すプランで、交際サポート料27,500円は本交際に進んだ場合にかかります。IBJの会員とも出会えるスタンダードプランは初期費用129,800円・月会費20,790円で、IBJの会員と成婚した場合は成婚料220,000円がかかります。パートナーエージェントには、店舗での面談がないオンラインコース（初期費用99,000円・月会費14,300円・成婚料220,000円）もあります。
            </p>
            <p>
              20代の方は料金が下がる相談所があります。ボンデクリックの20代応援コースは月会費10,000円・成婚料200,000円、医の和の29歳以下の会員は入会金70,000円・月会費12,000円・成婚料200,000円です。
            </p>
            <p className={note}>※いずれも{CHECKED}確認・税込。1年総額は「初期費用＋月会費×12か月＋成婚時の費用」で当サイトが算出し、お見合いごとの費用やオプションの費用は含みません。銀座ブライダルサロンは、入会時の費用に月会費3か月分が含まれるため、月会費を9か月分で計算しています。掲載順は駅からの徒歩分が短い順で、推奨順ではありません。パートナーエージェントは、IBJ公式サイトに別のコース名と金額が掲載されていますが、自社の公式サイトの料金を載せました。IBJ公式サイトでは、このほか「瑚夏結」が有楽町近辺と案内していますが、番地の記載がないため表には含めていません。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>有楽町・丸の内・銀座のIBJ加盟相談所は{townTotal}件</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟）の公式サイトで、有楽町駅の周辺にあたる3つの町名を調べました。住所が有楽町の相談所は4件ですが、隣の銀座には59件あります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>所在地</th><th className={th}>件数</th><th className={th}>最初に表示される最寄り駅</th></tr></thead>
                <tbody>
                  {towns.map((t) => (
                    <tr key={t.town} className={tr}><td className={td}>{t.town}</td><td className={td}>{t.n}件</td><td className={td}>{t.st}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              銀座の59件のうち、最寄り駅として有楽町駅が最初に表示されるのは2件で、銀座駅と東銀座駅が合わせて26件です。銀座1丁目や7丁目の東側は、有楽町駅から10分以上かかる場所もあります。有楽町駅から7〜10分と案内しているのは、ブライダルゼルム（7分）、アトラクティヴ・ガーデンとmy婚（各8分）、ツヴァイ東京銀座店、Embrace、よすが結婚相談所、結婚相談所リエゾン（各10分）の7件でした。
            </p>
            <p className={note}>出典：IBJ公式サイト <a href={`${IBJ}/chiyoda/yurakucho/`} {...ext}>有楽町</a>・<a href={`${IBJ}/chiyoda/marunouchi/`} {...ext}>丸の内</a>・<a href={`${IBJ}/chuo/ginza/`} {...ext}>銀座</a>の相談所一覧と各相談所のページ（{CHECKED}確認・当サイト集計）。IBJに加盟していない相談所は含みません。千代田区内のほかの地域の相談所は<Link href="/knowledge/akihabara/" className="underline">秋葉原（千代田区）のページ</Link>、都内のほかの地域は<Link href="/area/tokyo/" className="underline">東京の結婚相談所一覧</Link>で整理しています。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>有楽町で働く方・千代田区にお住まいの方が使える公的支援</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>取組</th><th className={th}>場所</th><th className={th}>料金</th><th className={th}>対象・期間</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>TOKYO縁結び（東京都のAIマッチングシステム）</td><td className={td}>オンライン（実店舗なし）</td><td className={td}>登録料11,000円（2年間）。月会費・お見合い料・成婚料なし</td><td className={td}>都内に在住・在勤・在学の18歳以上の独身の方</td></tr>
                  <tr className={tr}><td className={td}>千代田区の登録料助成</td><td className={td}>区民ポータルサイトから申請</td><td className={td}>1人11,000円を助成（1回限り）</td><td className={td}>千代田区在住の20歳以上49歳未満（年度の4月1日時点）の独身の方。令和8年度は2027年3月31日までの支払いが対象</td></tr>
                  <tr className={tr}><td className={td}>お試し結婚相談（東京都・JMIC）</td><td className={td}>選んだ結婚相談所</td><td className={td}>無料</td><td className={td}>TOKYO縁結びの会員。2027年3月31日まで、毎月111名・先着順</td></tr>
                  <tr className={tr}><td className={td}>WEB相談（TOKYOふたりSTORY）</td><td className={td}>オンライン（Zoom・1回40分以内）</td><td className={td}>無料（通信費は自己負担）</td><td className={td}>結婚や婚活に関する相談。予約制</td></tr>
                  <tr className={tr}><td className={td}>東京都×JMIC 交流イベント</td><td className={td}>テレコムセンタービル（江東区青海）</td><td className={td}>1,000円</td><td className={td}>2027年1月17日開催。都内在住・在勤・在学の独身の方。申込期限は1月6日</td></tr>
                  <tr className={tr}><td className={td}>とちぎ結婚支援センターの出張登録会</td><td className={td}>東京交通会館（原則第4日曜日）</td><td className={td}>センターへ要確認</td><td className={td}>サービスを一時停止中（2026年12月11日の県の発表。再開時期は未定）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              有楽町の勤務先に通っている方は、都外にお住まいでも在勤の条件を満たすためTOKYO縁結びに入会できます。ただし、千代田区の助成は区内にお住まいの方が対象です。助成の申請方法と必要書類は<Link href="/knowledge/akihabara/" className="underline">秋葉原（千代田区）のページ</Link>でご案内しています。
            </p>
            <p>
              東京都は2025年11月22日に、有楽町駅前広場と東京交通会館で「TOKYO 結婚おうえんフェスタ」を開催しました。{CHECKED}に確認した範囲では、今後の有楽町での開催予定は見つかりませんでした。栃木県への移住に関心がある方は、出張登録会の再開について<Link href="/knowledge/tochigi/" className="underline">栃木県の婚活支援</Link>とあわせて県の発表をご確認ください。
            </p>
            <p className={note}>出典：TOKYOふたりSTORY <a href={ENMUSUBI_URL} {...ext}>「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>「お試し結婚相談」</a>・<a href={SOUDAN_URL} {...ext}>「WEB相談」</a>・<a href={CALENDAR_URL} {...ext}>「イベントカレンダー」</a>、東京都 報道発表 <a href={KOURYU_URL} {...ext}>「交流イベント」（2026年12月10日）</a>・<a href={FESTA_URL} {...ext}>「TOKYO 結婚おうえんフェスタ」（2025年10月23日）</a>、<a href={CHIYODA_URL} {...ext}>千代田区「TOKYO縁結び登録費用助成」（2026年11月16日更新）</a>、栃木県 <a href={TOCHIGI_URL} {...ext}>「結婚支援」</a>・<a href={TOCHIGI_STOP_URL} {...ext}>「マッチングサービス等の一時停止について」（2026年12月11日更新）</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>有楽町での婚活方法の選び方</h2>
          <ol className="list-decimal pl-5 space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li><strong>まず会って話してみたい方</strong>：1回ごとに参加費を払う婚活パーティーが合います。男性が中央値の5,400円の回に月2回参加した場合、1年の参加費は129,600円です（当サイト算出）。IBJ Matchingの参加条件や口コミは<Link href="/review/ibj-matching/" className="underline">IBJ Matchingのページ</Link>で整理しています。</li>
            <li><strong>独身であることが書類で確認された相手を探したい方</strong>：独身証明書の提出が必要なTOKYO縁結びや、結婚相談所が候補になります。婚活パーティーの受付での確認は、年齢などの本人確認書類が中心です。</li>
            <li><strong>担当者の支援を受けたい方</strong>：TOKYO縁結びには専任の担当者が付きません。お見合いの調整や交際中の相談を担当者に任せたい方は、結婚相談所の無料相談で、面談の方法と1年間の総額を確認してください。</li>
            <li><strong>会場で迷わないために</strong>：東京交通会館には、6階にIBJ Matchingの会場とIBJメンバーズ有楽町店、9階にTMSイベントポータルの会場があります。申し込んだ会の主催者名と階を控えておくと安心です。</li>
          </ol>
        </section>

        <section className={sec}>
          <h2 className={h2}>確認できなかった情報</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li>有楽町の会場ごとのカップル成立率や、参加後に結婚した方の割合は、確認した3社の一覧・会場案内に掲載されていませんでした。</li>
            <li>一覧に表示される件数は募集中の回の数です。最少催行人数に届かず中止になる回の数は分かりません。</li>
            <li>3社以外の主催者が自社サイトだけで募集している回は、集計に含まれていません。</li>
            <li>とちぎ結婚支援センターの出張登録会が、次にいつ東京交通会館で開かれるかは公表されていません。</li>
          </ul>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/review/ibj-matching/" className={pill}>IBJ Matching（旧PARTY☆PARTY）の口コミ・参加費</Link>
            <Link href="/review/ibj-members/" className={pill}>IBJメンバーズの料金・口コミ</Link>
            <Link href="/review/partner-agent/" className={pill}>パートナーエージェントの料金・口コミ</Link>
            <Link href="/knowledge/akihabara/" className={pill}>秋葉原（千代田区）の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/omotesando/" className={pill}>表参道の結婚相談所</Link>
            <Link href="/knowledge/ueno/" className={pill}>上野（台東区）の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/shumi/" className={pill}>趣味コンの参加費と趣味での相手探し</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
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

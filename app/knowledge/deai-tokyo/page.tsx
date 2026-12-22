import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「東京 出会いがない」。東京都に固有のデータだけを扱う。すべて 2026-12-22 に当サイトが一次情報を直接取得して確認。
// 書き分け：年代別の全国の話は /knowledge/20s-deai/・/knowledge/30s-deai/、全国の未婚男女比（2020年）は /knowledge/mikon-danjohi/、
// 相談所の一覧は /area/tokyo/、TOKYO縁結びの入会手順と多摩地域の支援は /knowledge/machida/、都県の比較は /knowledge/kanto/。
//
// ■ 令和7年国勢調査 人口等基本集計【不詳補完値】第4-3表（e-Stat statInfId=000040506666・2026-09-29公開・国籍総数）
//   男女・年齢5歳階級・配偶関係別人口。未婚男性÷未婚女性×100、25〜39歳の合算、未婚率（未婚÷総数）、都道府県・区市の順位は当サイト算出。
//   都 25〜39歳：未婚男性960,969人・未婚女性833,548人＝115.3。全国：5,758,559・4,466,917＝128.9。計算は census_age.csv／census_area.csv／census_pref.csv。
//   2020年は 令和2年国勢調査の不詳補完値（遡及集計・CANCEIS）第4-3表（000040317857）を同じ方法で計算（都 915,008÷758,874＝120.6）。計算は c2020can/census_age.csv。
//   ※旧公表の「不詳補完結果」（000032144440・あん分）は補完方法が違うため、2025年との比較に使わない（000040507831 の解説）。/knowledge/mikon-danjohi/ の2020年の値は旧公表の値。
//   原数値（000040506438）：都 25〜39歳 620,846÷589,174＝105.4、配偶関係「不詳」男性19.5%・女性13.7%。c2025orig/・census_orig_check.csv。
// ■ 東京都子供政策連携室「令和7年度 若年層及び子育て世代を対象とした意識調査 アンケート調査報告書 本編」（2025年11月、2025-04-25〜05-06、18〜49歳の都内在住者10,000人、Web調査・ウェイトバック集計）
//   Q31（54頁）・Q32（55・56頁）・Q33（57頁）・Q34（60頁）・Q33×Q34（61頁）・Q35（62頁）・Q36（64頁）・Q61（129・130頁）。3区分の合計は当サイト算出（survey_calc.csv）。
// ■ 東京都「都民の結婚等に関する実態及び意識についてのインターネット調査」令和3年度報告書（2021-11-13〜26、18〜49歳の未婚の都民3,267人）問14（28・29頁）・問17（34・35頁）。
// ■ 人口動態統計（令和7年確定数）上巻 第9.1表（000040503694）、第9.12表-1（000040503705・夫）、第9.12表-2（000040503706・妻）。
// ■ TOKYOふたりSTORY：AIマッチングシステム、会員データPDF（2026-12-15時点）、交流イベント（一覧はスクリプト表示のため headless で確認）、
//   東京都×JMIC交流イベント、同チラシPDF（2027-01-17・2026-12-20・2026-12-05）、お試し結婚相談、WEB相談、イベントカレンダー。
// ■ 公式どうしの違い：お試し結婚相談の期間は、報道発表（2026-05-25）が2027-01-31まで、事業ページが2027-03-31まで。

const CHECKED = "2026年12月22日";
const CENSUS25_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506666";
const CENSUS25_ORIG_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506438";
const HOSEI_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040507831";
const CENSUS20_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040317857";
const R7_URL = "https://www.kodomoseisaku.metro.tokyo.lg.jp/documents/d/kodomoseisaku/r7_isikityosa_honpen_pdf";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const R3_URL = `${FS}/support_policy/pdf/r3_result.pdf`;
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const ENMUSUBI_DATA_URL = `${FS}/ai-matching/file/enmusubi_data.pdf`;
const KOURYU_URL = `${FS}/kouryu-event/`;
const JMIC_URL = `${FS}/kouryu-event/jmic.php`;
const EV0117_URL = `${FS}/kouryu-event/file/20270117jmic_event.pdf`;
const EV1220_URL = `${FS}/hachimusubicalendar/assets/pdf/pamphlet_20261220.pdf`;
const EV1205_URL = `${FS}/hachimusubicalendar/assets/pdf/pamphlet_20261205.pdf`;
const CALENDAR_URL = `${FS}/calendar/`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const PRESS_OTAMESHI_URL = "https://www.metro.tokyo.lg.jp/information/press/2026/05/2026052504";
const SOUDAN_URL = `${FS}/soudan/`;
const VITAL_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503694";
const AGE_H_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503705";
const AGE_W_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503706";

const num = (n: number) => n.toLocaleString("ja-JP");
const per100 = (m: number, f: number) => ((m / f) * 100).toFixed(1);

// 東京都の年齢別未婚者数（2025年）と、女性100人あたりの未婚男性（全国2025年・東京都2020年）
const ageRows = [
  { age: "20〜24歳", m: 431846, f: 426140, jp: "106.2", t20: "100.6" },
  { age: "25〜29歳", m: 445002, f: 411681, jp: "117.4", t20: "110.9" },
  { age: "30〜34歳", m: 298185, f: 249985, jp: "135.1", t20: "124.7" },
  { age: "35〜39歳", m: 217782, f: 171882, jp: "146.5", t20: "136.0" },
  { age: "40〜44歳", m: 188091, f: 139100, jp: "152.8", t20: "138.3" },
  { age: "45〜49歳", m: 177536, f: 131631, jp: "153.7", t20: "138.4" },
  { age: "25〜39歳の計", m: 960969, f: 833548, jp: "128.9", t20: "120.6" },
];

// 区市別の25〜39歳の未婚者数（2025年）。女性100人あたりの男性が少ない順
const wards = [
  { name: "世田谷区", m: 61096, f: 62929 },
  { name: "練馬区", m: 45859, f: 46984 },
  { name: "港区", m: 18041, f: 17526 },
  { name: "目黒区", m: 21667, f: 21034 },
  { name: "板橋区", m: 43499, f: 41997 },
  { name: "杉並区", m: 46162, f: 43605 },
  { name: "江東区", m: 36511, f: 33932 },
  { name: "墨田区", m: 23879, f: 22178 },
  { name: "文京区", m: 18236, f: 16922 },
  { name: "中央区", m: 11150, f: 10322 },
  { name: "渋谷区", m: 21774, f: 19530 },
  { name: "品川区", m: 35168, f: 30479 },
  { name: "豊島区", m: 30535, f: 26035 },
  { name: "荒川区", m: 16827, f: 14292 },
  { name: "大田区", m: 60414, f: 51186 },
  { name: "中野区", m: 36413, f: 29938 },
  { name: "新宿区", m: 38143, f: 31168 },
  { name: "北区", m: 28524, f: 23190 },
  { name: "葛飾区", m: 29613, f: 23917 },
  { name: "台東区", m: 21286, f: 17096 },
  { name: "足立区", m: 48361, f: 37579 },
  { name: "江戸川区", m: 45406, f: 35059 },
  { name: "千代田区", m: 5664, f: 3882 },
];

const cities = [
  { name: "狛江市", m: 4465, f: 4472 },
  { name: "清瀬市", m: 3142, f: 2954 },
  { name: "小金井市", m: 7096, f: 6611 },
  { name: "調布市", m: 13903, f: 12888 },
  { name: "国立市", m: 4260, f: 3745 },
  { name: "三鷹市", m: 10882, f: 9554 },
  { name: "西東京市", m: 10310, f: 8945 },
  { name: "武蔵野市", m: 9381, f: 8120 },
  { name: "東久留米市", m: 4344, f: 3695 },
  { name: "東村山市", m: 6961, f: 5742 },
  { name: "国分寺市", m: 7022, f: 5771 },
  { name: "小平市", m: 9548, f: 7799 },
  { name: "町田市", m: 18099, f: 14680 },
  { name: "東大和市", m: 3268, f: 2627 },
  { name: "多摩市", m: 6336, f: 4996 },
  { name: "稲城市", m: 4202, f: 3293 },
  { name: "立川市", m: 11508, f: 8962 },
  { name: "府中市", m: 14561, f: 11228 },
  { name: "日野市", m: 10053, f: 7487 },
  { name: "八王子市", m: 29259, f: 20836 },
  { name: "あきる野市", m: 3064, f: 2141 },
  { name: "昭島市", m: 6157, f: 4297 },
  { name: "武蔵村山市", m: 2975, f: 2049 },
  { name: "福生市", m: 3644, f: 2450 },
  { name: "青梅市", m: 6242, f: 3971 },
  { name: "羽村市", m: 2970, f: 1648 },
];

// 令和7年度の都の調査 Q33×Q34（61頁）。a=かなりある b=ある c=たまにある（%）
const activityRows = [
  { item: "お見合い（結婚相談所を除く）", n: 58, a: 15.7, b: 21.0, c: 32.8 },
  { item: "行政主催などの公的な結婚支援事業", n: 52, a: 14.7, b: 23.2, c: 29.9 },
  { item: "結婚相談所", n: 117, a: 9.2, b: 22.4, c: 30.1 },
  { item: "合コン・パーティ（婚活パーティを除く）", n: 170, a: 11.4, b: 18.0, c: 31.1 },
  { item: "街コン、婚活パーティ", n: 115, a: 14.6, b: 16.5, c: 26.0 },
  { item: "対面の趣味の集まり（習い事、サークルなど）", n: 110, a: 12.9, b: 19.4, c: 24.1 },
  { item: "オンラインの趣味の集まり（SNS、オンラインゲームなど）", n: 82, a: 18.1, b: 14.8, c: 20.7 },
  { item: "マッチングアプリ／サイト", n: 288, a: 10.7, b: 18.4, c: 23.4 },
  { item: "職場の同僚・先輩の紹介", n: 127, a: 11.9, b: 15.6, c: 22.3 },
  { item: "友人の紹介", n: 223, a: 10.8, b: 15.4, c: 19.8 },
  { item: "活動をしている人の全体", n: 720, a: 11.3, b: 16.1, c: 23.3 },
];

const TITLE = "東京で出会いがない人へ｜25〜39歳の未婚者は女性100人に男性115人、区市別の男女比と都民調査の出会いの場";
const DESCRIPTION =
  "東京都の25〜39歳の未婚者は、女性100人に対して男性115.3人です（2025年国勢調査から当サイトが集計）。23区と26市の男女比、都民調査に見る出会いがない理由と知り合ったきっかけ、東京都のAIマッチングや交流イベントの費用と条件を整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/deai-tokyo/" },
};

const faqs = [
  {
    q: "東京で出会いがないのは自分だけですか？",
    a: "少数の人に限ったことではありません。東京都の2021年の調査では、恋人が欲しいと答えた18〜49歳の未婚の都民1,217人のうち、47.7%が交際するうえでの不安として「そもそも出会いの場所がない」を挙げ、選択肢の中で最も多い回答でした。2025年の都の調査でも、東京都は婚活がしやすい環境だと感じる未婚者は31.4%で、感じない人の38.6%を下回っています。",
  },
  {
    q: "東京は未婚の女性のほうが多いのですか？",
    a: "都全体では未婚の男性のほうが多くなっています。2025年の国勢調査（不詳補完値）を当サイトが集計したところ、25〜39歳の未婚者は男性960,969人、女性833,548人で、女性100人に対して男性は115.3人でした。区市別では、世田谷区（97.1人）、練馬区（97.6人）、狛江市（99.8人）で未婚の女性のほうが多くなっています。",
  },
  {
    q: "東京の夫婦は、どこで知り合っていますか？",
    a: "東京都の2025年の調査では、既婚の都民5,156人が配偶者・パートナーと知り合ったきっかけは、職場や仕事・アルバイトの関係が21.9%で最も多く、友人の紹介15.7%、学校10.7%、職場の同僚・先輩の紹介10.4%、マッチングアプリ／サイト9.0%の順でした。18〜29歳の既婚者では、学校18.2%、職場や仕事・アルバイトの関係15.4%、マッチングアプリ／サイト13.5%の順です。",
  },
  {
    q: "東京都が行っている婚活支援には、どのようなものがありますか？",
    a: "AIマッチングシステム「TOKYO縁結び」（登録料11,000円、2年間）、交流イベント（2027年1月17日の回は参加費1,000円）、無料のWEB相談などがあります。TOKYO縁結びと交流イベントは、18歳以上の独身の方で、都内に在住・在勤・在学の方が対象です。いずれも独身証明書などの提出が必要です（2026年12月22日確認）。",
  },
  {
    q: "東京都外に住んでいても、TOKYO縁結びを利用できますか？",
    a: "都内に在勤または在学の独身の方は、都外にお住まいでも対象に含まれます。入会には、写真付きの本人確認書類、独身証明書、年収を確認できる書類、プロフィール用の写真、誓約書と、登録料11,000円が必要です（2026年12月22日、公式サイトで確認）。",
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
  headline: TITLE,
  description: DESCRIPTION,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/deai-tokyo/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "東京で出会いがない人へ", item: "https://mu-su-bi-ba.com/knowledge/deai-tokyo/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const sec = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const h3 = "text-base font-medium text-[#2C2C2C] pt-2";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const headRow = "bg-[#FAF7F2] text-left";
const tr = "border-t border-[#E5DCCF] align-top";
const cap = "text-left text-xs text-[#2C2C2C]/60 pb-2";

function AreaTable({ caption, label, rows }: { caption: string; label: string; rows: { name: string; m: number; f: number }[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
        <caption className={cap}>{caption}</caption>
        <thead>
          <tr className={headRow}>
            <th className={th}>{label}</th>
            <th className={th}>未婚男性</th>
            <th className={th}>未婚女性</th>
            <th className={th}>女性100人あたりの男性</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className={tr}>
              <td className={td}>{r.name}</td>
              <td className={td}>{num(r.m)}人</td>
              <td className={td}>{num(r.f)}人</td>
              <td className={td}><strong>{per100(r.m, r.f)}人</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function KnowledgeDeaiTokyo() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "東京で出会いがない人へ" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          東京で出会いがない人へ｜未婚の男女比（都・区市別）と、都民調査に見る理由・出会いの場
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（国勢調査・人口動態統計・東京都の調査報告書と、東京都の公式サイトを同日に確認。男女比と合計の値は当サイトの計算）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />東京で「出会いの場所がない」と感じる未婚者は少なくありません
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>恋人が欲しい未婚の都民のうち、<strong>47.7%</strong>が「そもそも出会いの場所がない」ことを不安に挙げています（東京都・2021年調査）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>未婚者の人数が少ないわけではありません。25〜39歳の未婚者は男性約96万人・女性約83万人で、男女比は<strong>女性100人に男性115.3人</strong>と、全国の128.9人より均衡に近い水準です（2025年国勢調査の不詳補完値を当サイトが集計。補完前の原数値では105.4人）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>交際を望む未婚の都民の<strong>47.8%</strong>は、「出会いを意識した生活はしていない」と答えています（東京都・2025年調査）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>都内の既婚者が知り合ったきっかけは、<strong>職場や仕事21.9%・友人の紹介15.7%・学校10.7%</strong>の順です。東京都も、2年間11,000円のAIマッチングや参加費1,000円の交流イベントを行っています。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>東京都の未婚者の男女比（年齢別・全国との比較）</h2>
          <div className={bodyCls}>
            <p>
              2026年9月29日に公表された令和7年（2025年）国勢調査の年齢別・配偶関係別の人口から、未婚女性100人に対する未婚男性の人数を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <caption className={cap}>東京都の未婚者数と、女性100人あたりの未婚男性の人数</caption>
                <thead>
                  <tr className={headRow}>
                    <th className={th}>年齢</th>
                    <th className={th}>未婚男性（都）</th>
                    <th className={th}>未婚女性（都）</th>
                    <th className={th}>東京都 2025年</th>
                    <th className={th}>全国 2025年</th>
                    <th className={th}>東京都 2020年</th>
                  </tr>
                </thead>
                <tbody>
                  {ageRows.map((r) => (
                    <tr key={r.age} className={tr}>
                      <td className={td}>{r.age}</td>
                      <td className={td}>{num(r.m)}人</td>
                      <td className={td}>{num(r.f)}人</td>
                      <td className={td}><strong>{per100(r.m, r.f)}人</strong></td>
                      <td className={td}>{r.jp}人</td>
                      <td className={td}>{r.t20}人</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              東京都は、どの年齢でも未婚の男性のほうが多いものの、差は全国より小さくなっています。25〜39歳の115.3人は、47都道府県のうち、大阪府（110.3人）・福岡県・鹿児島県・奈良県・京都府に次いで6番目に低い値です。同じ補完方法で遡及集計された2020年の120.6人と比べると、男女の差は縮まりました。
            </p>
            <p>
              また、25〜39歳の人口に占める未婚者の割合は、男性64.2%・女性56.5%で、男女とも47都道府県で最も高くなっています（全国は男性57.4%・女性46.7%）。同年代の男女とも半数以上が未婚であり、東京で未婚であること自体は珍しいことではありません。
            </p>
            <h3 className={h3}>男女比は、回答のない人の扱いによって変わります</h3>
            <p>
              上の表は、配偶関係などが不明な人を総務省統計局が統計的に補った「不詳補完値」によるものです。東京都の25〜39歳では、配偶関係が不詳の人が男性の19.5%・女性の13.7%を占めます。補う前の原数値で計算すると、東京都は女性100人に対して男性105.4人、全国は124.1人です。どちらの値でも、東京都の男女差は全国より小さくなります。
            </p>
            <p>
              2025年に結婚生活に入り届け出た夫婦の平均初婚年齢も、東京都は夫32.0歳・妻30.6歳で、男女とも全国で最も高くなっています（全国は夫31.0歳・妻29.7歳）。都内の2025年の婚姻件数は79,510件で、2024年の76,441件から4.0%増えました。
            </p>
            <p className={src}>
              出典：総務省統計局<a href={CENSUS25_URL} {...ext}>「令和7年国勢調査 人口等基本集計（不詳補完値）」第4-3表</a>・<a href={CENSUS25_ORIG_URL} {...ext}>同（原数値）</a>・<a href={HOSEI_URL} {...ext}>不詳補完値の解説</a>、<a href={CENSUS20_URL} {...ext}>「令和2年国勢調査に関する不詳補完値（遡及集計）」第4-3表</a>、厚生労働省「令和7年 人口動態統計（確定数）」<a href={VITAL_URL} {...ext}>第9.1表</a>・<a href={AGE_H_URL} {...ext}>第9.12表-1</a>・<a href={AGE_W_URL} {...ext}>第9.12表-2</a>（{CHECKED}確認）。国勢調査は外国籍の方を含みます。未婚者には、交際相手がいる方や結婚を望まない方も含まれるため、相手を探している人の男女比とは異なります。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>23区と26市の未婚男女比（25〜39歳）</h2>
          <div className={bodyCls}>
            <p>
              同じ統計を区市別に集計すると、都内でも地域による差があります。23区と26市のうち、未婚の女性のほうが多いのは<strong>世田谷区・練馬区・狛江市</strong>の3区市です。港区・目黒区・板橋区も、男女の人数がほぼ同じです。補完前の原数値で計算した場合は、この6区市に渋谷区・中央区・墨田区・文京区・杉並区・調布市を加えた12区市で、未婚の女性のほうが多くなります。
            </p>
            <AreaTable caption="23区の25〜39歳の未婚者（2025年、男性の割合が低い順）" label="区" rows={wards} />
            <p>
              23区全体では、女性100人に対して男性は112.6人です。千代田区は145.9人と高くなっていますが、25〜39歳の未婚者は男女合わせて9,546人で、23区の中で最も少ない人数です。
            </p>
            <AreaTable caption="26市の25〜39歳の未婚者（2025年、男性の割合が低い順）" label="市" rows={cities} />
            <p>
              多摩地域では、羽村市・青梅市・福生市など西部の市で未婚の男性の割合が高く、狛江市・清瀬市・小金井市・調布市では差が小さくなっています。八王子市は140.4人です。
            </p>
            <p>
              男性の場合、住んでいる市の中だけで相手を探すと人数の面で不利になる地域があり、23区など近隣の地域まで範囲を広げる方法が考えられます。女性の場合、世田谷区や練馬区では同年代の未婚男性のほうが少ないため、同様に隣接する区を含めて探すと、対象となる人数が増えます。
            </p>
            <p className={src}>
              出典：<a href={CENSUS25_URL} {...ext}>「令和7年国勢調査 人口等基本集計（不詳補完値）」第4-3表</a>・<a href={CENSUS25_ORIG_URL} {...ext}>同（原数値）</a>（{CHECKED}確認）をもとに当サイトが集計。町村部と島しょ部は人数が少ない自治体が多いため、表に含めていません。居住地による集計で、都外から通勤・通学する方は含みません。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>東京で出会いがないと感じる理由（都民調査）</h2>
          <div className={bodyCls}>
            <p>
              東京都が2021年11月に実施した調査では、恋人が欲しいと答えた18〜49歳の未婚の都民1,217人に、交際するうえでの不安をたずねています。「そもそも出会いの場所がない」が47.7%で最も多く、「自分は魅力がないのではないかと思う」41.4%、「気になる人がいても、どのように声をかけてよいかわからない」31.0%が続きました（複数回答）。
            </p>
            <p>
              「そもそも出会いの場所がない」と答えた割合は、女性51.5%・男性45.5%です。年齢別では、女性の25〜29歳が62.2%（82人）、30〜34歳が60.0%（55人）、男性の40〜44歳が61.5%（78人）と、6割を超える層がありました。対象の人数が少ないため、年齢別の値は目安です。
            </p>
            <h3 className={h3}>交際を望んでいても、約半数は出会いを意識した生活をしていません</h3>
            <p>
              東京都が2025年4〜5月に実施した調査では、未婚の都民4,844人のうち、恋人との交際を望んでいる人は41.6%、望んでいない人は26.2%、現在交際中の人は19.1%でした。交際を望んでいる2,015人に活動の状況をたずねると、「出会いを意識した生活はしていない」が47.8%で最も多く、実際の活動ではマッチングアプリ／サイト14.3%、友人の紹介11.0%が上位です（複数回答）。
            </p>
            <p>交際や結婚に向けた活動をしていない1,209人が挙げた主な理由は、次のとおりです（複数回答）。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>自然に出会いたい：40.2%（女性44.6%・男性37.3%）</li>
              <li>自信がなくて活動できない：28.0%</li>
              <li>億劫だと感じる：27.2%</li>
              <li>活動方法がわからない：22.9%</li>
              <li>仕事やプライベートを優先したい：22.3%</li>
              <li>気軽に参加できる機会がない：21.5%</li>
              <li>婚活にかかる費用が高額：19.8%（30〜49歳では27.8%）</li>
            </ul>
            <p>
              同じ調査で、東京都は婚活がしやすい環境が整っていると「感じる」「やや感じる」と答えた未婚者は合わせて31.4%、「あまり感じない」「全く感じない」は合わせて38.6%でした。未婚者の人数は多くても、活動しやすいと感じている人は約3割にとどまります。
            </p>
            <p className={src}>
              出典：<a href={R3_URL} {...ext}>東京都「都民の結婚等に関する実態及び意識についてのインターネット調査」令和3年度報告書</a> 28・29頁、<a href={R7_URL} {...ext}>東京都子供政策連携室「令和7年度 若年層及び子育て世代を対象とした意識調査」報告書（本編）</a> 54・57・59・62〜64頁（{CHECKED}確認）。いずれもWeb調査です。令和7年度の調査の人数は、人口構成に合わせて補正した値です。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>東京の人が実際に知り合ったきっかけと、活動別の出会いの頻度</h2>
          <div className={bodyCls}>
            <p>
              2025年の都の調査では、18〜49歳の既婚の都民5,156人が、配偶者・パートナーと知り合ったきっかけを1つ選んでいます。職場や仕事・アルバイトの関係が21.9%で最も多く、友人の紹介15.7%、学校10.7%、職場の同僚・先輩の紹介10.4%、マッチングアプリ／サイト9.0%の順でした。結婚相談所は2.7%、行政主催などの公的な結婚支援事業は0.8%です。
            </p>
            <p>
              18〜29歳の既婚者509人に限ると、マッチングアプリ／サイトは13.5%に上がり、友人の紹介は9.3%に下がります。2021年の調査では、交際中の未婚の都民のうち25〜34歳で、「マッチングアプリで」が男女とも最も多いか同率で最多のきっかけでした（25〜29歳は男性24.5%・女性26.5%、30〜34歳は男性22.6%・女性25.0%）。
            </p>
            <h3 className={h3}>活動をしている人のうち、2〜3か月に1人以上と出会えている割合</h3>
            <p>
              交際や結婚に向けた活動をしている未婚の都民720人に、交際相手となりうる人との出会いの頻度をたずねた結果です。「2〜3か月に1人以上」は、「かなりある（月に数人）」「ある（月に1〜2人）」「たまにある（2〜3か月に1人）」を当サイトが合計しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <caption className={cap}>行っている活動別の、出会いの頻度（2025年）</caption>
                <thead>
                  <tr className={headRow}>
                    <th className={th}>行っている活動</th>
                    <th className={th}>人数</th>
                    <th className={th}>月に1人以上</th>
                    <th className={th}>2〜3か月に1人以上</th>
                  </tr>
                </thead>
                <tbody>
                  {activityRows.map((r) => (
                    <tr key={r.item} className={tr}>
                      <td className={cell}>{r.item}</td>
                      <td className={td}>{r.n}人</td>
                      <td className={td}>{(r.a + r.b).toFixed(1)}%</td>
                      <td className={td}><strong>{(r.a + r.b + r.c).toFixed(1)}%</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              利用者が最も多いマッチングアプリ／サイトは52.5%、結婚相談所は61.7%、公的な結婚支援事業は67.8%でした。ただし、公的な結婚支援事業は52人、お見合いは58人の回答で、複数の活動をしている人はそれぞれの行に含まれます。活動の種類による効果の差を示すものではなく、目安としてご覧ください。
            </p>
            <p>
              活動をしていても、「そこまで無い（半年に1人程度）」が26.9%、「全く無い」が19.4%あります。活動を始めてもすぐに出会えないことは、都内では珍しくありません。
            </p>
            <p className={src}>
              出典：<a href={R7_URL} {...ext}>令和7年度 意識調査報告書（本編）</a> 55・56・60・61頁、<a href={R3_URL} {...ext}>令和3年度 都民の結婚等に関する調査報告書</a> 34・35頁（{CHECKED}確認）。表は、回答者が4人の「その他」を省略しています。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>東京都が提供する出会いの場と、本日時点の募集状況</h2>
          <div className={bodyCls}>
            <p>
              2025年の都の調査では、「TOKYO縁結び」や交流イベントなど都の出会い・結婚の取組を「知らない」と答えた未婚者が56.8%いました。{CHECKED}に公式サイトで確認した内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <caption className={cap}>東京都の結婚支援の費用・対象・募集状況（税込）</caption>
                <thead>
                  <tr className={headRow}>
                    <th className={th}>支援</th>
                    <th className={th}>費用</th>
                    <th className={th}>対象</th>
                    <th className={th}>募集状況</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className={tr}>
                    <td className={cell}><a href={ENMUSUBI_URL} {...ext}>TOKYO縁結び（AIマッチング）</a></td>
                    <td className={cell}><strong>11,000円</strong>（活動開始日の翌月1日から2年間。更新時も11,000円）</td>
                    <td className={cell}>結婚を希望する18歳以上の独身で、都内に在住・在勤・在学の方</td>
                    <td className={cell}>入会を受付中。累計入会申込数は約43,000人（2026年12月15日時点）</td>
                  </tr>
                  <tr className={tr}>
                    <td className={cell}><a href={EV0117_URL} {...ext}>新春のベイエリアde縁結び</a>（東京都×JMIC、江東区共催）</td>
                    <td className={cell}><strong>1,000円</strong></td>
                    <td className={cell}>交流イベントまたはTOKYO縁結びの会員。一部は30歳以上、二部は18〜39歳。各回100名程度（男女各50名）</td>
                    <td className={cell}><strong>申込締切は2027年1月6日</strong>。2027年1月17日（日）開催。会場は江東区青海のテレコムセンタービル</td>
                  </tr>
                  <tr className={tr}>
                    <td className={cell}><a href={EV1220_URL} {...ext}>大井競馬場de縁結び</a>、<a href={EV1205_URL} {...ext}>八王子de縁結び</a></td>
                    <td className={cell}>各1,000円</td>
                    <td className={cell}>18歳以上の独身で、都内に在住・在勤・在学の方</td>
                    <td className={cell}>終了（2026年12月20日・12月5日に開催）</td>
                  </tr>
                  <tr className={tr}>
                    <td className={cell}><a href={OTAMESHI_URL} {...ext}>お試し結婚相談</a></td>
                    <td className={cell}><strong>無料</strong>（1人1回）</td>
                    <td className={cell}>TOKYO縁結びの会員</td>
                    <td className={cell}>毎月111名・先着順（全888人）。期間は事業ページで2027年3月31日まで、<a href={PRESS_OTAMESHI_URL} {...ext}>報道発表</a>で2027年1月31日まで</td>
                  </tr>
                  <tr className={tr}>
                    <td className={cell}><a href={SOUDAN_URL} {...ext}>WEB相談</a></td>
                    <td className={cell}><strong>無料</strong>（1回40分以内）</td>
                    <td className={cell}>婚活や結婚に悩みや不安をお持ちの方、そのご家族など</td>
                    <td className={cell}>予約を受付中。お相手の紹介は行っていない</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              1月17日のイベントは、締切日の1月6日までに本人確認書類と独身証明書を提出し、事務局から会員登録の承認を受ける必要があります。独身証明書は本籍のある区市町村で取得するため、郵送で請求する場合は日数に余裕を持ってご準備ください。事務局は年末年始が休みです。申込みが多い場合は抽選となります。
            </p>
            <p>
              都の<a href={CALENDAR_URL} {...ext}>イベントカレンダー</a>では、2026年12月から2027年2月までの各月について「ご案内できるイベントはありません」と表示されていました。上の1月17日の回は、<a href={JMIC_URL} {...ext}>東京都×JMIC 交流イベント</a>のページに掲載されています。最新の予定は、両方のページをご確認ください。
            </p>
            <h3 className={h3}>TOKYO縁結びの会員は男性61%・女性39%です</h3>
            <p>
              公表されている会員データ（2026年12月15日時点）の男女比から計算すると、女性100人に対して男性は約156人です。都内の25〜39歳の未婚者（115.3人）より男性の割合が高く、男性は、同性の会員のほうが多い中で活動することになります。年代別の構成では、男女とも30代が最も多くなっています。AIからの紹介は月に最大4名、自分で検索しての申込みは月に6名までです。
            </p>
            <p className={src}>
              出典：TOKYOふたりSTORY<a href={ENMUSUBI_URL} {...ext}>「AIマッチングシステム」</a>・<a href={ENMUSUBI_DATA_URL} {...ext}>会員データ</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={KOURYU_URL} {...ext}>「交流イベント」</a>と表内の各公式ページ、<a href={R7_URL} {...ext}>令和7年度 意識調査報告書（本編）</a> 129・130頁（{CHECKED}確認）。会員数そのものは公表されておらず、累計入会申込数には退会した方も含まれる可能性があります。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>状況別に見る、東京での出会いの増やし方</h2>
          <div className={bodyCls}>
            <p>ここまでの統計と公式情報をもとに、当サイトが状況別の候補を整理しました。</p>
            <ul className="list-disc pl-6 space-y-3">
              <li>
                <strong>自然な出会いを希望する方</strong>：都内の既婚者のきっかけは、職場や仕事、友人・同僚の紹介、学校を合わせると58.7%です。会費をかけずに始める場合は、友人や同僚に紹介を頼む、習い事や趣味の集まりに継続して参加するといった方法があります。
              </li>
              <li>
                <strong>何から始めればよいかわからない方</strong>：都のWEB相談は無料で、入会前の相談にも利用できます。
              </li>
              <li>
                <strong>費用を抑えて、独身であることを確かめられる相手と会いたい方</strong>：TOKYO縁結びと都の交流イベントは、独身証明書などによる確認があります。交流イベントは、1回1,000円の回から参加できます。
              </li>
              <li>
                <strong>同じ市内に未婚の異性が少ない方</strong>：区市別の表を参考に、居住地だけでなく、勤務先や乗り換え駅の周辺など、会いやすい範囲で条件を広げる方法があります。
              </li>
              <li>
                <strong>数か月活動しても出会いがない方</strong>：活動中の都民の46.3%が、出会いは半年に1人程度、または全くないと答えています。同じ方法を続けるだけでなく、別の方法と組み合わせることも候補です。担当者の支援を受けたい場合は、結婚相談所があります。
              </li>
            </ul>
            <p>
              当サイトが調べた民間の結婚相談所22社の1年総額（入会時の費用・月会費12か月分・成婚料の合計）は125,400〜807,400円、中央値は399,200円です。内訳は<Link href="/knowledge/cost/" className={linkCls}>結婚相談所の費用</Link>、都内の相談所は<Link href="/area/tokyo/" className={linkCls}>東京の結婚相談所一覧</Link>をご覧ください。年代ごとの出会い方は<Link href="/knowledge/20s-deai/" className={linkCls}>20代</Link>・<Link href="/knowledge/30s-deai/" className={linkCls}>30代</Link>のページで整理しています。
            </p>
            <p className={src}>
              出典：<a href={R7_URL} {...ext}>令和7年度 意識調査報告書（本編）</a> 55・60頁、TOKYOふたりSTORYの各ページ（{CHECKED}確認）。状況別の候補は当サイトの整理で、統計が効果を示しているものではありません。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>結婚や交際の相手を探している都民に限った男女比（国勢調査の未婚者には、交際中の方や結婚を望まない方を含みます）</li>
              <li>TOKYO縁結びの現在の会員数と、年代別の構成比の数値（構成比はグラフのみの公表です）</li>
              <li>1月17日の交流イベントの申込状況と抽選倍率、お試し結婚相談の今月の残りの枠</li>
              <li>お試し結婚相談の期間が報道発表と事業ページで異なる理由（ご利用前に事務局へご確認ください）</li>
              <li>「出会いの場所がない」と答えた都民の割合の、2022年以降の値（令和7年度の調査は設問が異なります）</li>
            </ul>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/20s-deai/" className={pill}>20代で出会いがない人へ</Link>
            <Link href="/knowledge/30s-deai/" className={pill}>30代の出会いの場</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>全国の未婚男女比（2020年）</Link>
            <Link href="/knowledge/setagaya/" className={pill}>世田谷区の婚活支援</Link>
            <Link href="/knowledge/koto/" className={pill}>江東区の結婚相談所</Link>
            <Link href="/knowledge/hachioji/" className={pill}>八王子市の婚活</Link>
            <Link href="/knowledge/machida/" className={pill}>町田市の婚活</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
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

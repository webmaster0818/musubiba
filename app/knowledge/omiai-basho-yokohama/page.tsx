import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 横浜（みなとみらい・元町）でお見合いに使える場所（会場案内）。2027-01-01 に当サイトが各施設の公式サイトを直接取得して確認したもの（robots.txt を確認・既定のUA）。推測で埋めていない。
// 施主確認前のため noindex・sitemap 未掲載・既存ページからのリンクなし（2027-01-01 時点）。tomomi-2 の確認後に公開（1587703415171977318）。
// IBJ のサイトは開いていない。お見合いの場所についての IBJ の案内は大宮のページ（/knowledge/omiai-basho-omiya/）にリンクで済ませる。
// ■ 掲載した会場
// ・ヨコハマ グランド インターコンチネンタル ホテル ラウンジ＆バー「マリンブルー」
//   https://www.icyokohama-grand.com/restaurant/marine_blue/ 〈予約可否 予約可〉〈所在地 神奈川県横浜市西区みなとみらい1-1-1 ヨコハマ グランド インターコンチネンタル ホテル2階〉
//     〈月～木曜 11:00～21:30（ラストオーダー）〉〈金・土曜・祝前日 10:00～22:30（ラストオーダー）〉〈日曜・祝日 10:00～21:30（ラストオーダー）〉〈座席数 132席〉〈個室 無し〉〈貸切 不可〉〈サービスチャージ 15%〉
//     〈ブレンドコーヒー、カフェラテ、カプチーノなど 1,350円〉〈紅茶・ハーブティー各種 1,350円〉〈※記載の料金にはサービス料・税金が含まれております。〉
//     〈キャンセルポリシー …ご利用日の1日前18:00以降……ご予約料金の100％・No Show……ご予約料金の100％〉〈電話でのご予約・お問い合わせ 045-223-2267(10:00~19:00)〉
//   https://www.icyokohama-grand.com/access/ 〈パシフィコ横浜（横浜国際平和会議場）の敷地内にあり、みなとみらい駅から徒歩約5分〉
// ・横浜ベイホテル東急 ラウンジ「ソマーハウス」
//   https://www.tokyuhotels.co.jp/yokohamabay-h/eat/somerhouse/index.html 〈座席 83席〉〈個室 なし〉〈フロア 2F〉〈営業時間 11:30～18:30（L.O.18:00）〉〈土·日曜日、祝日のご利用は、2時間制〉
//     〈平日のフードメニュー(デザートを除く)は、16:00 L.O.（土･日曜日、祝日は18:00L.O.)〉〈【アフタヌーンティー（3日前までに要予約）】〉〈2027/1/13(水)はディナータイム貸切営業のため、15:30L.O.（16:00 CLOSE）〉
//     〈ケーキセット ￥2,300～〉〈全席禁煙〉〈045-682-2172（レストラン予約 ／受付時間 10:00～19:00）〉〈予約する〉（喫茶のみの席の予約可否の記載なし）
//     〈ホテル2階化粧室は、2027年1月12日(火)～3月26日(金)まで、改修工事に伴いご利用になれません〉
//   https://www.tokyuhotels.co.jp/yokohamabay-h/access/index.html 〈みなとみらい線「みなとみらい駅」直結 徒歩約1分 JR線、横浜市営地下鉄「桜木町駅」から徒歩約10分〉
//     〈みなとみらい駅「クイーンズスクエア横浜連絡口」は、24:00〜7:00の間閉鎖〉〈〒220-8543 神奈川県横浜市西区みなとみらい2-3-7〉
// ・ホテルニューグランド コーヒーハウス ザ・カフェ
//   https://www.hotel-newgrand.co.jp/the-cafe/ 〈本館1階〉〈【営業時間】10:00～21:30（L.O. 21:00）〉〈※11:00～14:00は、お飲物のみでのご利用はご案内いたしかねます。〉
//     〈お食事でご利用いただくお客様に限り、若干数のご予約席〉〈多くのお席はご予約無しでご来店順に〉〈デザートやドリンクなど喫茶利用のお客様はご来店順にご案内〉
//     〈ご利用時間は下記3枠の2時間制〉（お食事利用の予約枠 12:30～14:30／15:00～17:00／17:30～19:30）〈※お席は2時間制〉〈【席数】100席（全席禁煙）〉
//     〈※2026年12月24日(木)～2027年1月12日(火)は、通常のご提供メニューとは一部内容を変更〉
//     メニュー（https://www.hotel-newgrand.co.jp/the-cafe/usual.pdf）は画像主体で、品名と料金の対応を機械で読み取れなかったため、料金は掲載しない
//   https://www.hotel-newgrand.co.jp/access/ 〈元町・中華街駅 1番出口（階段）より徒歩1分。2番出口（エレベーター）より徒歩2分〉〈〒231-8520 神奈川県横浜市中区山下町10番地〉
// ■ 掲載を見送ったもの（2027-01-01 にこの Mac から robots.txt を確認）
// ・横浜ベイシェラトン ホテル＆タワーズ（www.yokohamabay-sheraton.co.jp）：robots.txt 403
// ・横浜ロイヤルパークホテル（www.yrph.com）：robots.txt が別ページ（/404/）へ転送
// ・ホテルニューオータニ系（www.newotani.co.jp）：robots.txt が HTML で読めない
// ・ハイアット（www.hyatt.com）：robots.txt 403
// ・ホテル横浜キャメロットジャパン（www.hotel-camelot.co.jp）・横浜ベイホテル（www.yokohama-bay-hotel.com）：robots.txt につながらない
// ・口コミ・★・雰囲気の評価、期間限定のアフタヌーンティー・キャンペーンは掲載しない
// ■ 本文の「2,700円」は マリンブルーのブレンドコーヒー1,350円（サービス料・税込）×2杯 を当サイトが計算した目安。

const CHECKED = "2027年1月1日";
const MB_URL = "https://www.icyokohama-grand.com/restaurant/marine_blue/";
const IC_ACCESS_URL = "https://www.icyokohama-grand.com/access/";
const SH_URL = "https://www.tokyuhotels.co.jp/yokohamabay-h/eat/somerhouse/index.html";
const TK_ACCESS_URL = "https://www.tokyuhotels.co.jp/yokohamabay-h/access/index.html";
const NG_CAFE_URL = "https://www.hotel-newgrand.co.jp/the-cafe/";
const NG_ACCESS_URL = "https://www.hotel-newgrand.co.jp/access/";

type VenueRow = { item: string; value: string; url: string; doc: string };

const mbRows: VenueRow[] = [
  { item: "所在地", value: "神奈川県横浜市西区みなとみらい1-1-1 ヨコハマ グランド インターコンチネンタル ホテル 2階", url: MB_URL, doc: "マリンブルー 基本情報" },
  { item: "最寄り駅", value: "みなとみらい駅から徒歩約5分（パシフィコ横浜の敷地内）", url: IC_ACCESS_URL, doc: "アクセス" },
  { item: "営業時間", value: "月～木曜 11:00～21:30、金・土曜・祝前日 10:00～22:30、日曜・祝日 10:00～21:30（いずれもラストオーダーの時刻）", url: MB_URL, doc: "マリンブルー 基本情報" },
  { item: "席数", value: "132席（テーブル席・カウンター席・スタンディングシート）。個室はなし", url: MB_URL, doc: "マリンブルー 基本情報・席のご案内" },
  { item: "予約", value: "予約可（電話 045-223-2267〈10:00～19:00〉とオンライン）。利用日の前日18時以降の取り消しと無連絡の不来店は、予約料金の100％", url: MB_URL, doc: "マリンブルー 基本情報" },
  { item: "飲み物の料金", value: "ブレンドコーヒー・カフェラテ・カプチーノなど 1,350円、紅茶・ハーブティー各種 1,350円（記載の料金はサービス料・税金込み）", url: MB_URL, doc: "マリンブルー メニュー" },
];

const shRows: VenueRow[] = [
  { item: "所在地", value: "神奈川県横浜市西区みなとみらい2-3-7 横浜ベイホテル東急 2階（クイーンズスクエア横浜内）", url: TK_ACCESS_URL, doc: "アクセス・ソマーハウス" },
  { item: "最寄り駅", value: "みなとみらい線 みなとみらい駅 直結・徒歩約1分、JR線・横浜市営地下鉄 桜木町駅から徒歩約10分", url: TK_ACCESS_URL, doc: "アクセス" },
  { item: "営業時間", value: "11:30～18:30（ラストオーダー 18:00）。2027年1月13日（水）は貸切営業のため 15:30 ラストオーダー・16:00 閉店", url: SH_URL, doc: "ソマーハウス" },
  { item: "席数", value: "83席（ソファー席）。個室はなし", url: SH_URL, doc: "ソマーハウス" },
  { item: "利用時間", value: "土・日曜日、祝日は2時間制", url: SH_URL, doc: "ソマーハウス" },
  { item: "予約", value: "レストラン予約の電話（045-682-2172・10:00～19:00）とオンラインの予約窓口あり。アフタヌーンティーは3日前までに要予約。喫茶のみの席を予約できるかの記載はなし", url: SH_URL, doc: "ソマーハウス" },
  { item: "料金", value: "ケーキセット 2,300円～（飲み物だけの料金の記載はページになし）", url: SH_URL, doc: "ソマーハウス" },
  { item: "その他", value: "全席禁煙。ホテル2階の化粧室は2027年1月12日～3月26日に改修工事のため利用できない", url: SH_URL, doc: "ソマーハウス" },
];

const ngRows: VenueRow[] = [
  { item: "所在地", value: "神奈川県横浜市中区山下町10番地 ホテルニューグランド 本館1階", url: NG_ACCESS_URL, doc: "アクセス・ザ・カフェ" },
  { item: "最寄り駅・出口", value: "元町・中華街駅 1番出口（階段）から徒歩1分、2番出口（エレベーター）から徒歩2分", url: NG_ACCESS_URL, doc: "アクセス" },
  { item: "営業時間", value: "10:00～21:30（ラストオーダー 21:00）。11:00～14:00は飲み物だけでの利用は不可", url: NG_CAFE_URL, doc: "ザ・カフェ" },
  { item: "席数", value: "100席（全席禁煙）", url: NG_CAFE_URL, doc: "ザ・カフェ" },
  { item: "予約", value: "食事で利用する場合に限り、若干数の予約席あり（12:30・15:00・17:30 からの2時間の3枠、1～6名）。飲み物やデザートだけの利用は来店順の案内", url: NG_CAFE_URL, doc: "ザ・カフェ" },
  { item: "利用時間", value: "席は2時間制", url: NG_CAFE_URL, doc: "ザ・カフェ" },
  { item: "メニュー", value: "2026年12月24日～2027年1月12日は通常と一部異なるメニュー。料金は公式のメニュー（PDF）でご確認ください", url: NG_CAFE_URL, doc: "ザ・カフェ" },
];

const TITLE = "横浜でお見合いをする場所｜みなとみらい・元町のホテルのラウンジの予約の可否・営業時間・席数を比べる";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "横浜（みなとみらい・元町）でお見合いに使えるホテルのラウンジ3か所を、公式サイトで確認した駅からの距離・予約の可否・営業時間・席数・料金で比べています。インターコンチネンタルのマリンブルーは予約可・夜まで営業、ベイホテル東急のソマーハウスは駅直結、ニューグランドのザ・カフェは昼の時間帯に注意が必要です。",
  alternates: { canonical: "/knowledge/omiai-basho-yokohama/" },
  robots: { index: false, follow: true },
};

const faqs = [
  {
    q: "横浜でお見合いの席を予約できるホテルのラウンジはありますか？",
    a: "当サイトが公式サイトで確認した範囲では、ヨコハマ グランド インターコンチネンタル ホテルのラウンジ＆バー「マリンブルー」が「予約可」と記載しています（電話とオンライン）。ただし、利用日の前日18時以降の取り消しと無連絡の不来店には、予約料金の100％のキャンセル料がかかります（2027年1月1日確認）。",
  },
  {
    q: "ホテルニューグランドのザ・カフェはお茶だけで使えますか？",
    a: "使えますが、時間帯に注意が必要です。公式サイトは「11:00～14:00は、お飲物のみでのご利用はご案内いたしかねます」と記載しています。また、予約席は食事で利用する場合に限られ、飲み物やデザートだけの利用は来店順の案内です。席は2時間制です（2027年1月1日確認）。",
  },
  {
    q: "駅から一番近いのはどこですか？",
    a: "本ページで比べた3か所では、横浜ベイホテル東急（ラウンジ ソマーハウス）が、みなとみらい線 みなとみらい駅に直結・徒歩約1分です。ホテルニューグランドは元町・中華街駅1番出口から徒歩1分、ヨコハマ グランド インターコンチネンタル ホテルはみなとみらい駅から徒歩約5分です（各ホテルの公式のアクセスのページ・2027年1月1日確認）。",
  },
  {
    q: "18時以降に横浜でお見合いをする場合はどこが使えますか？",
    a: "横浜ベイホテル東急のソマーハウスは18時30分（ラストオーダー18時）までの営業です。18時以降も営業しているのは、マリンブルー（月～木曜・日曜・祝日は21時30分、金・土曜・祝前日は22時30分がラストオーダー）と、ホテルニューグランドのザ・カフェ（21時がラストオーダー）です。マリンブルーは夜はバーとしての営業になるため、会場にしてよいかは担当のカウンセラーにご確認ください。",
  },
  {
    q: "2人分のお茶代はいくらですか？",
    a: "マリンブルーは、ブレンドコーヒーなどが1,350円で、記載の料金にサービス料・税金が含まれています。2杯で2,700円が目安です（当サイトによる計算）。ソマーハウスはページにケーキセット2,300円～の記載があり、飲み物だけの料金は記載がありませんでした。ザ・カフェの料金は、公式のメニュー（PDF）でご確認ください。",
  },
  {
    q: "土日に横浜でお見合いをする場合の注意点はありますか？",
    a: "ソマーハウスは土・日曜日、祝日の利用が2時間制です。ザ・カフェは毎日2時間制です。IBJが目安とする1時間程度のお見合いであれば時間内に収まりますが（大宮のお見合いの場所のページで紹介しています）、混み合う時間帯は席が空くまで待つことがあります。予約できる会場を選ぶか、満席の場合に移る会場を担当のカウンセラーと決めておくと安心です。",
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
  description: "横浜（みなとみらい・元町）でお見合いに使えるホテルのラウンジ3か所について、公式サイトで確認した最寄り駅・出口・徒歩分数・営業時間・席数・予約の可否・料金を比べています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-basho-yokohama/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "横浜のお見合いの場所", item: "https://mu-su-bi-ba.com/knowledge/omiai-basho-yokohama/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

function VenueTable({ rows }: { rows: VenueRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
        <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>公式サイトの記載</th><th className={th}>出典</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.item} className="border-t border-[#E5DCCF] align-top"><td className={`${td} whitespace-nowrap`}>{r.item}</td><td className={td}>{r.value}</td><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.doc}</a></td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function KnowledgeOmiaiBashoYokohama() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "横浜のお見合いの場所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（所在地・最寄り駅・営業時間・席数・予約の可否・料金は、同日に各ホテルの公式サイトで確認。お茶代の合計額は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />横浜のホテルのラウンジは「予約できるか」「何時まで使えるか」「飲み物だけで座れる時間帯か」で選び方が変わります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>予約して確実に席を取りたい</strong>場合は、ヨコハマ グランド インターコンチネンタル ホテルの<strong>マリンブルー</strong>（みなとみらい駅から徒歩約5分・132席・予約可）。飲み物は1,350円で、サービス料・税金込みです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>駅から迷わずに着きたい</strong>場合は、横浜ベイホテル東急の<strong>ソマーハウス</strong>（みなとみらい駅直結・徒歩約1分・83席）。営業は18時30分まで（ラストオーダー18時）で、土日祝は2時間制です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>元町・中華街側</strong>で会う場合は、ホテルニューグランドの<strong>ザ・カフェ</strong>（元町・中華街駅1番出口から徒歩1分・100席）。ただし<strong>11時～14時は飲み物だけでは利用できず</strong>、予約席は食事の利用に限られます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>18時以降</strong>も営業しているのは、マリンブルー（21時30分または22時30分がラストオーダー）とザ・カフェ（21時がラストオーダー）です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">3か所を、駅からの近さ・予約・営業時間で比べる</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              横浜駅の周辺ではなく、みなとみらい駅と元町・中華街駅の近くにある3つのホテルのラウンジを比べました。どの会場も、横浜駅からはみなとみらい線に乗り換えて向かうことになります。待ち合わせの際は、<strong>降りる駅と出口、会場の階</strong>をお相手と担当のカウンセラーに伝えておくと、当日の行き違いを避けられます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>会場</th><th className={th}>駅・出口からの近さ</th><th className={th}>予約</th><th className={th}>営業時間</th><th className={th}>席数</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={MB_URL} target="_blank" rel="noopener noreferrer" className="underline">インターコンチネンタル マリンブルー</a>（2階）</td><td className={td}>みなとみらい駅から徒歩約5分</td><td className={td}>予約可</td><td className={td}>11:00（金土日祝は10:00）～21:30／金土・祝前日は22:30（ラストオーダー）</td><td className={td}>132席</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SH_URL} target="_blank" rel="noopener noreferrer" className="underline">横浜ベイホテル東急 ソマーハウス</a>（2階）</td><td className={td}>みなとみらい駅 直結・徒歩約1分</td><td className={td}>予約窓口あり（喫茶のみの予約可否は記載なし）</td><td className={td}>11:30～18:30（ラストオーダー 18:00）・土日祝は2時間制</td><td className={td}>83席</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={NG_CAFE_URL} target="_blank" rel="noopener noreferrer" className="underline">ホテルニューグランド ザ・カフェ</a>（本館1階）</td><td className={td}>元町・中華街駅 1番出口から徒歩1分</td><td className={td}>食事の利用だけ予約可（喫茶は来店順）</td><td className={td}>10:00～21:30（ラストオーダー 21:00）・11～14時は飲み物だけ不可・2時間制</td><td className={td}>100席</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：各ホテルの公式サイト（{CHECKED}確認）。マリンブルーの営業時間は、月～木曜が11:00～21:30、金・土曜・祝前日が10:00～22:30、日曜・祝日が10:00～21:30（いずれもラストオーダー）です。年末年始や貸切などで営業時間が変わることがあります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ヨコハマ グランド インターコンチネンタル ホテル ラウンジ＆バー「マリンブルー」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <VenueTable rows={mbRows} />
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">比べるときのポイント</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>予約ができる</strong>のは、本ページの3か所のうちマリンブルーだけです（喫茶の利用について予約可と明記）。休日の昼など混み合う時間にお見合いをする場合に、席を確保できます。</li>
              <li><strong>料金にサービス料と税金が含まれています。</strong>ブレンドコーヒーを2杯注文した場合、1,350円×2杯で2,700円が目安です（当サイトによる計算）。</li>
              <li>営業時間が長く、平日でも21時30分（ラストオーダー）まで使えます。夜はバーとしての営業になるため、夜の時間帯を会場にしてよいかは担当のカウンセラーにご確認ください。</li>
              <li>予約した場合、利用日の前日18時以降の取り消しと、連絡のない不来店には、予約料金の100％のキャンセル料がかかります。お見合いの日時が変わったときは、早めに取り消しの連絡を入れてください。</li>
              <li>席は、テーブル席・カウンター席・エントランス近くのスタンディングシートに分かれています。お見合いで使う場合は、予約の際にテーブル席を希望してください。個室はありません。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">横浜ベイホテル東急 ラウンジ「ソマーハウス」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <VenueTable rows={shRows} />
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">比べるときのポイント</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>みなとみらい駅に直結</strong>していて、雨の日も傘をささずに着けます。初めて会うお相手にも場所を伝えやすい会場です。なお、みなとみらい駅の「クイーンズスクエア横浜連絡口」は24時～7時に閉鎖されます（ラウンジの営業時間には影響しません）。</li>
              <li><strong>営業は18時30分まで</strong>（ラストオーダー18時）です。1時間程度のお見合いであれば、17時頃までに始めると営業時間内に収まります。</li>
              <li><strong>土・日曜日、祝日は2時間制</strong>です。平日のフードのラストオーダーは16時（土日祝は18時）です。</li>
              <li>2027年1月13日（水）は貸切営業のため、15時30分がラストオーダー、16時閉店です。また、ホテル2階の化粧室は2027年1月12日～3月26日に改修工事のため利用できません。</li>
              <li>ページには予約の窓口がありますが、喫茶だけの席を予約できるかは書かれていません。予約を希望する場合は、レストラン予約（045-682-2172・10時～19時）にお問い合わせください。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ホテルニューグランド コーヒーハウス「ザ・カフェ」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <VenueTable rows={ngRows} />
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">比べるときのポイント</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>11時～14時は、飲み物だけでは利用できません。</strong>お茶だけのお見合いは、10時台か14時以降に設定する必要があります。</li>
              <li><strong>予約席は食事で利用する場合に限られます。</strong>飲み物やデザートだけの利用は来店順の案内のため、満席の場合に移る会場を、あらかじめ担当のカウンセラーと決めておくことをおすすめします。</li>
              <li>元町・中華街駅の1番出口（階段）から徒歩1分、2番出口（エレベーター）から徒歩2分です。みなとみらい側の2か所とは駅が異なるため、待ち合わせの駅を取り違えないようにご注意ください。</li>
              <li>席は2時間制で、全席禁煙です。21時がラストオーダーのため、仕事帰りの時間帯にも使えます。</li>
              <li>2026年12月24日～2027年1月12日は、通常と一部異なるメニューで営業しています。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">掲載範囲について</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>本ページには、公式サイトで営業中であることと、所在地・営業時間・席数などを確認できた会場のみを掲載しています。横浜駅の周辺や、みなとみらいのほかのホテルのラウンジは、公式サイトの情報を当サイトで確認できなかったため、{CHECKED}時点では掲載していません。</p>
            <p>口コミや評価点、店内の雰囲気についての評価は掲載していません。期間限定のアフタヌーンティーやプランも掲載の対象外としています。</p>
            <p>
              お見合いの場所についての結婚相談所の一般的な案内（ホテルのラウンジが基本であることや、コーヒーチェーン店を避けることなど）は、<Link href="/knowledge/omiai-basho-omiya/" className="text-[#A08447] underline">大宮でお見合いをする場所</Link>のページで紹介しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">横浜でお見合いをする前に担当者と確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>会場名と、降りる駅（みなとみらい駅・元町・中華街駅）と出口</li>
              <li>予約をするか、しない場合に満席だったときに移る会場</li>
              <li>開始時刻が会場の営業時間と、飲み物だけで座れる時間帯に収まっているか</li>
              <li>お茶代の負担と、予約した場合の取り消しの期限</li>
            </ul>
            <p>
              お茶代の扱いは<Link href="/knowledge/omiai-warikan/" className="text-[#A08447] underline">お見合いのお茶代と割り勘</Link>、当日の遅刻・キャンセルの扱いは<Link href="/knowledge/omiai-cancel/" className="text-[#A08447] underline">お見合いのキャンセル料</Link>のページで紹介しています。横浜の結婚相談所は<Link href="/area/yokohama/" className="text-[#A08447] underline">横浜の結婚相談所一覧</Link>に掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※営業時間・料金・席数は変わることがあります。ご利用前に、各ホテルの公式サイトにて最新情報をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/omiai-basho-omiya/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">大宮でお見合いをする場所</Link>
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのお茶代と割り勘</Link>
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/omiai-shitsumon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いで聞くこと・控える話題</Link>
            <Link href="/area/yokohama/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">横浜の結婚相談所一覧</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">よくある質問</h2>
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

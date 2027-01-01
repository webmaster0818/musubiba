import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 銀座駅周辺でお見合いに使える場所（会場案内）。2027-01-01 に当サイトが各施設の公式サイトを直接取得して確認したもの。推測で埋めていない。
// 2027-01-01 tomomi-2 の確認（1588369031281250384）のあと公開：noindex を外し、sitemap と /knowledge/・エリアページからリンク。IBJ のサイトは開いていない。
// 2027-01-01 tomomi-2 指摘：エボルタの店舗公式にも〈WEB予約〉リンク（res-reserve.com）と〈10名様以上のご予約は直接お問い合わせください。〉があるため、「予約できるのはオウパセズだけ」と読める所をなくした。
//   予約サイトは開いていない（喫茶だけで予約できるかは「記載なし」）。大宮のページ（未公開）へのリンクと言及は外した。
// 取得：kw-expansion/safe_fetch（robots.txt を先に確認・既定のUA・1件ずつ間隔をあけて）。HTMLコメントを除いてから本文を抜き出した。
// ■ 掲載した会場（公式で営業中と確認できたもの）
// ・ザ ロイヤルパークキャンバス 銀座8 オールデイダイニング「オウパセズ（Opuses）」
//   https://www.canvas-ginza8.jp/restaurant/ 〈東京都中央区銀座8丁目9番4号 ザ ロイヤルパークキャンバス 銀座８ 14階〉〈80席〉
//     〈MORNING 7:00 - 10:30 (L.O. 10:00)〉〈LUNCH 11:30 - 14:30〉〈TEA 14:30 - 17:30〉〈DINNER 17:30 - 22:00 (L.O. コース20:00/ アラカルト 21:00/ ドリンク 21:30)〉〈*日・祝月のみ 21:00閉店〉
//     〈お電話でのご予約 03-6263-8432〉〈WEB予約〉〈会食などにもご利用いただける個室も用意しております。(最大8名様）〉〈アフタヌーンティー…（前日迄の予約制）〉。飲み物の料金はページに記載なし
//   https://www.canvas-ginza8.jp/access/ 〈東京メトロ銀座線・日比谷線・丸ノ内線「銀座駅」A3出口 徒歩５分〉〈JR山手線「新橋駅」 銀座口 徒歩７分〉〈都営地下鉄 浅草線「新橋駅」A3出口 徒歩７分〉
// ・三井ガーデンホテル銀座プレミア 16階 RISTORANTE E'VOLTA -il cielo-
//   https://www.gardenhotels.co.jp/ginza-premier/restaurant/ 〈16F〉〈カフェ 14：00～16：00（最終入店 15：30）〉〈ディナー 17：30～22：00〉〈123席〉〈全席禁煙〉〈※営業内容を変更いたしております。詳細につきまして「重要なお知らせ」をご確認ください。〉
//     同ページ 16F バー・ラウンジ Cocktail KARIN〈ラウンジ 10：00～17：00〉〈バー 17：00～26：00〉〈全席喫煙可〉〈20歳未満のお客様の入店をお断り〉→ 会場として掲載しない
//   https://www.gardenhotels.co.jp/ginza-premier/ お知らせ 2026.10.06〈RISTORANTE E’VOLTA…貸し切り営業について〉〈以下の日程はディナー貸切でございます。一般営業はございません。〉（2026年12月〜2027年2月の日程）
//   https://www.gardenhotels.co.jp/ginza-premier/access/ 〈東京メトロ銀座線「銀座駅」A3番出口より徒歩10分〉〈東京メトロ日比谷線「東銀座駅」A1出口より徒歩5分〉〈東京メトロ銀座線「新橋駅」1番出口より徒歩4分〉〈JR「新橋駅」銀座口より徒歩5分〉
//   https://www.evolta.tokyo/location-ginza_premier.html （店舗の公式。robots.txt は 404＝制限なし）
//     〈cafe 14:00～16:00 (L.O.15:30)〉〈DRINK LIST 12:00～22:00 (21:30 L.O.) 660円 (税込) 〜〉〈17:30以降は別途10%のサービス料が加算されます。〉
//     〈RESERVATION〉（WEB予約・res-reserve.com へのリンク）〈10名様以上のご予約は直接お問い合わせください。〉
//     〈AFTERNOON TEA 14:00～16:00 (15:30 L.O.) SET 4,950円 (税込) 完全予約制〉〈お客様はテーブルを指定できません。〉〈アラカルトをご利用の場合、550円のカバーチャージがかかります。〉
//     〈香水をつけたお客様の御入店をお断りさせていただく場合がございます。〉〈短パンやスポーツウェア、男性のサンダル…などの軽装はご遠慮いただいております。〉
//     〈東京メトロ銀座線：銀座駅A3出口より徒歩7分・新橋駅１番出口より徒歩4分〉（ホテルのアクセスのページは銀座駅A3から徒歩10分。両方を書いた）
//     〈2026-2027 年末年始の営業時間に関するお知らせ〉→ https://www.ry-corporation.com/post-10251/ のPDFは画像のため文字を読み取れず、内容は未確認
// ・資生堂パーラー 銀座本店サロン・ド・カフェ（ホテル以外の喫茶店として掲載）
//   https://parlour.shiseido.co.jp/shoplist/salondecafeginza/ 〈東京都中央区銀座8-8-3 東京銀座資生堂ビル3F〉〈03-5537-6231【ご予約不可店舗】〉
//     〈火～土曜日 11:00～21:00 (軽食L.O.20:00 喫茶L.O.20:30)〉〈日曜日・祝日 11:00～20:00 (軽食L.O.19:00 喫茶L.O.19:30)〉〈定休日 月曜日（祝日は営業）、年末年始〉
//     〈メトロ銀座線・日比谷線・丸ノ内線 銀座駅から徒歩約7分〉〈JR山手線・京浜東北線・東京メトロ銀座線・都営浅草線 新橋駅から徒歩約5分〉
//     〈資生堂パーラー オリジナル ブレンド コーヒー ￥1,300〉〈＊表示価格は税込みです。〉〈＊混雑の状況により、ラストオーダー前にお越しいただいても入店できない場合があります。〉。席数はページに記載なし
//   利用規約 https://parlour.shiseido.co.jp/term_of_use.html は掲載内容の無断使用・複製を禁止（自動取得の禁止の記載はなし）。本ページでは文章・画像を転載せず、営業時間などの事実と短い表記の引用だけにした
// ■ 掲載を見送ったもの（公式サイトを当サイトの確認方法で開けなかったため。営業時間などを確認できていない）
//   帝国ホテル 東京（imperialhotel.co.jp robots.txt 403）、ザ・ペニンシュラ東京（peninsula.com robots.txt 403）、コートヤード・マリオット銀座東武ホテル（courtyardginza.com robots.txt 403）、
//   ザ・ゲートホテル東京 by HULIC（gate-hotel.jp robots.txt 403）、ハイアット セントリック 銀座 東京（hyatt.com robots.txt 403）、第一ホテル東京（robots.txt に接続できず）
//   ・口コミ・★・Google の評価・雰囲気の評価は掲載しない。期間限定のメニュー・キャンペーンも掲載しない。
// ■ 本文の「2,600円」は 資生堂パーラーのオリジナル ブレンド コーヒー1,300円（税込）×2杯 を当サイトが計算した目安（サービス料の記載はページになく、加算の有無は未確認）。

const CHECKED = "2027年1月1日";
const OPUSES_URL = "https://www.canvas-ginza8.jp/restaurant/";
const CANVAS_ACCESS_URL = "https://www.canvas-ginza8.jp/access/";
const MGH_RESTAURANT_URL = "https://www.gardenhotels.co.jp/ginza-premier/restaurant/";
const MGH_TOP_URL = "https://www.gardenhotels.co.jp/ginza-premier/";
const MGH_ACCESS_URL = "https://www.gardenhotels.co.jp/ginza-premier/access/";
const EVOLTA_URL = "https://www.evolta.tokyo/location-ginza_premier.html";
const SHISEIDO_URL = "https://parlour.shiseido.co.jp/shoplist/salondecafeginza/";

type VenueRow = { item: string; value: string; url: string; doc: string };

const opusesRows: VenueRow[] = [
  { item: "所在地", value: "東京都中央区銀座8丁目9番4号 ザ ロイヤルパークキャンバス 銀座8 14階", url: OPUSES_URL, doc: "レストラン・カフェ" },
  { item: "最寄り駅・出口", value: "銀座駅 A3出口から徒歩5分、JR新橋駅 銀座口から徒歩7分、都営浅草線 新橋駅 A3出口から徒歩7分", url: CANVAS_ACCESS_URL, doc: "アクセス" },
  { item: "営業時間", value: "TEA 14:30～17:30、DINNER 17:30～22:00（日曜・祝日の月曜は21:00閉店）。ほかに朝食・ランチの時間帯あり", url: OPUSES_URL, doc: "レストラン・カフェ" },
  { item: "席数", value: "80席。最大8名の個室あり", url: OPUSES_URL, doc: "レストラン・カフェ" },
  { item: "予約", value: "電話（03-6263-8432）とWEBで受け付けている。アフタヌーンティーは前日までの予約制", url: OPUSES_URL, doc: "レストラン・カフェ" },
  { item: "飲み物の料金", value: "ページに記載なし", url: OPUSES_URL, doc: "レストラン・カフェ" },
];

const evoltaRows: VenueRow[] = [
  { item: "所在地", value: "東京都中央区銀座8-13-1 三井ガーデンホテル銀座プレミア 16階", url: MGH_RESTAURANT_URL, doc: "レストラン（ホテル公式）" },
  { item: "最寄り駅・出口", value: "新橋駅（銀座線）1番出口から徒歩4分、JR新橋駅 銀座口から徒歩5分、東銀座駅 A1出口から徒歩5分、銀座駅 A3出口から徒歩10分（店舗の公式では徒歩7分）", url: MGH_ACCESS_URL, doc: "アクセス（ホテル公式）・店舗公式" },
  { item: "営業時間", value: "カフェ 14:00～16:00（最終入店15:30）、ディナー 17:30～22:00。ディナーは貸し切りで一般営業のない日あり", url: MGH_RESTAURANT_URL, doc: "レストラン・お知らせ（ホテル公式）" },
  { item: "席数", value: "123席・全席禁煙", url: MGH_RESTAURANT_URL, doc: "レストラン（ホテル公式）" },
  { item: "予約", value: "店舗の公式ページにWEB予約の窓口がある（10名以上は直接問い合わせ）。テーブルは指定できない。喫茶（カフェの時間帯）だけで予約できるかは記載なし。アフタヌーンティー（4,950円）は前日までの完全予約制", url: EVOLTA_URL, doc: "店舗公式" },
  { item: "飲み物の料金", value: "ドリンク 660円～（税込）。17:30以降は別途サービス料10%。アラカルトの利用は550円のカバーチャージ", url: EVOLTA_URL, doc: "店舗公式" },
  { item: "その他", value: "香水をつけた客の入店を断る場合がある。短パン・スポーツウェア・男性のサンダル・ノースリーブなどの軽装は不可", url: EVOLTA_URL, doc: "店舗公式" },
];

const shiseidoRows: VenueRow[] = [
  { item: "所在地", value: "東京都中央区銀座8-8-3 東京銀座資生堂ビル 3階", url: SHISEIDO_URL, doc: "銀座本店サロン・ド・カフェ" },
  { item: "最寄り駅", value: "銀座駅から徒歩約7分、新橋駅から徒歩約5分（出口の記載なし）", url: SHISEIDO_URL, doc: "銀座本店サロン・ド・カフェ" },
  { item: "営業時間", value: "火～土曜 11:00～21:00（喫茶L.O.20:30）、日曜・祝日 11:00～20:00（喫茶L.O.19:30）", url: SHISEIDO_URL, doc: "銀座本店サロン・ド・カフェ" },
  { item: "定休日", value: "月曜日（祝日は営業）、年末年始", url: SHISEIDO_URL, doc: "銀座本店サロン・ド・カフェ" },
  { item: "予約", value: "受け付けていない（「ご予約不可店舗」と記載）。混雑時はラストオーダー前でも入店できない場合がある", url: SHISEIDO_URL, doc: "銀座本店サロン・ド・カフェ" },
  { item: "飲み物の料金", value: "オリジナル ブレンド コーヒー 1,300円、カフェ オレ 1,400円（税込）", url: SHISEIDO_URL, doc: "銀座本店サロン・ド・カフェ" },
  { item: "席数", value: "ページに記載なし", url: SHISEIDO_URL, doc: "銀座本店サロン・ド・カフェ" },
];

const TITLE = "銀座でお見合いをする場所｜ホテルの2会場と21時まで使える喫茶店の予約・時間帯・駅からの距離を比べる";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "銀座駅周辺でお見合いに使える場所を、公式サイトで確認した営業時間・席数・予約の窓口・料金で比べています。電話とWEBで予約を受け付けるホテルのダイニング、WEB予約の窓口があり15時台に入る必要があるホテルのカフェ、予約不可で21時まで使える喫茶店の違いと、駅・出口からの距離を整理しました。",
  alternates: { canonical: "/knowledge/omiai-basho-ginza/" },
};

const faqs = [
  {
    q: "銀座でお見合いの会場を予約することはできますか？",
    a: "当サイトが公式サイトで確認した会場のうち、ザ ロイヤルパークキャンバス 銀座8のオウパセズ（14階・80席）は、電話とWEBで予約を受け付けています。三井ガーデンホテル銀座プレミアのエボルタ（16階・123席）も、店舗の公式ページにWEB予約の窓口がありますが、テーブルは指定できず、カフェの時間帯に喫茶だけで予約できるかは記載がありません。資生堂パーラー 銀座本店サロン・ド・カフェは「ご予約不可店舗」と記載しています（いずれも2027年1月1日確認）。",
  },
  {
    q: "18時以降に銀座でお見合いをする場合はどこが使えますか？",
    a: "資生堂パーラー 銀座本店サロン・ド・カフェは火曜～土曜が21時まで（喫茶のラストオーダー20時30分）、日曜・祝日が20時まで営業しています。月曜日（祝日は営業）と年末年始は定休日です。ホテルのダイニングは夕方以降はディナーの時間帯になり、エボルタでは17時30分以降、飲み物にも別途サービス料10％がかかります。",
  },
  {
    q: "銀座駅から近いのはどの会場ですか？",
    a: "公式サイトの記載では、ザ ロイヤルパークキャンバス 銀座8が銀座駅A3出口から徒歩5分、資生堂パーラー 銀座本店が銀座駅から徒歩約7分です。三井ガーデンホテル銀座プレミアはホテルのアクセスのページで銀座駅A3出口から徒歩10分とし、新橋駅（銀座線）1番出口からは徒歩4分です。3会場とも銀座8丁目にあり、新橋駅からも歩ける位置です。",
  },
  {
    q: "資生堂パーラーのサロン・ド・カフェでのお茶代はいくらですか？",
    a: "公式ページでは、資生堂パーラー オリジナル ブレンド コーヒーが1,300円、カフェ オレが1,400円です（いずれも税込）。コーヒーを2杯注文した場合は2,600円が目安です（当サイトによる計算）。サービス料の記載はページになく、加算の有無は当サイトでは確認できていません。",
  },
  {
    q: "三井ガーデンホテル銀座プレミアの16階のラウンジはお見合いに使えますか？",
    a: "同じ16階のバー・ラウンジ「Cocktail KARIN」は、公式サイトで全席喫煙可・20歳未満の入店不可と案内されているため、本ページでは会場として掲載していません。同じ階のエボルタ（全席禁煙・123席）のカフェの時間帯は14時～16時（最終入店15時30分）です。",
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
  description: "銀座駅周辺でお見合いに使える場所について、公式サイトで確認した所在地・出口・徒歩分数・営業時間・席数・予約の可否・料金を、予約・時間帯・駅からの距離の観点で比べています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2027-01-01",
  dateModified: "2027-01-01",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-basho-ginza/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "銀座のお見合いの場所", item: "https://mu-su-bi-ba.com/knowledge/omiai-basho-ginza/" },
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

export default function KnowledgeOmiaiBashoGinza() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "銀座のお見合いの場所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（所在地・最寄り駅・営業時間・席数・予約の可否・料金は、同日に各施設の公式サイトで確認。お茶代の合計額は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />銀座の会場は、予約の可否と使える時間帯で選び方が変わります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>予約して席を確保したい場合</strong>は、ザ ロイヤルパークキャンバス 銀座8の14階「オウパセズ」（80席）が、電話とWEBで予約を受け付けています。お茶の時間帯（TEA）は14時30分～17時30分です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>三井ガーデンホテル銀座プレミア</strong>16階の「エボルタ」は123席・全席禁煙で、店舗の公式ページにWEB予約の窓口があります。ただし、カフェの時間帯は14時～16時（最終入店15時30分）と短く、テーブルは指定できません。喫茶だけで予約できるかは記載がありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>18時以降</strong>は、資生堂パーラー 銀座本店サロン・ド・カフェが火～土曜は21時まで（喫茶のラストオーダー20時30分）営業しています。予約はできず、月曜日（祝日は営業）と年末年始は休みです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>3会場とも銀座8丁目にあり、<strong>銀座駅からは徒歩5～10分、新橋駅からは徒歩4～7分</strong>です。どちらの駅のどの出口で待ち合わせるかを、先に決めておくと迷いません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">銀座の会場を比べるときの3つの観点</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              銀座駅の周辺には飲食店が多い一方、ホテルのラウンジで喫茶だけを利用できる場所は限られます。当サイトが公式サイトで営業時間などを確認できた会場は、いずれも銀座駅と新橋駅の間の銀座8丁目にありました。お見合いの会場を選ぶ際は、次の3点で比べると違いが分かりやすくなります。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>予約の可否</strong>：予約できる会場なら、土日の混雑する時間帯でも席を確保できます。予約できない会場では、満席のときに移る先をあらかじめ決めておく必要があります。</li>
              <li><strong>使える時間帯</strong>：ホテルのダイニングは、朝食・ランチ・お茶・ディナーで時間帯が分かれており、お茶だけで使える時間は限られます。夕方以降は料金の体系が変わる会場もあります。</li>
              <li><strong>駅・出口からの距離</strong>：銀座駅（銀座線・日比谷線・丸ノ内線）と新橋駅のどちらからも歩けますが、近い駅は会場によって異なります。</li>
            </ul>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>会場</th><th className={th}>駅・出口・徒歩</th><th className={th}>お茶に使える時間</th><th className={th}>席数</th><th className={th}>予約</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={OPUSES_URL} target="_blank" rel="noopener noreferrer" className="underline">ザ ロイヤルパークキャンバス 銀座8 オウパセズ（14階）</a></td><td className={td}>銀座駅 A3出口 徒歩5分／JR新橋駅 銀座口 徒歩7分</td><td className={td}>TEA 14:30～17:30</td><td className={td}>80席（最大8名の個室あり）</td><td className={td}>電話・WEBで受付</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={MGH_RESTAURANT_URL} target="_blank" rel="noopener noreferrer" className="underline">三井ガーデンホテル銀座プレミア エボルタ（16階）</a></td><td className={td}>新橋駅（銀座線）1番出口 徒歩4分／東銀座駅 A1出口 徒歩5分／銀座駅 A3出口 徒歩10分</td><td className={td}>カフェ 14:00～16:00（最終入店15:30）</td><td className={td}>123席・全席禁煙</td><td className={td}>WEB予約の窓口あり（テーブルの指定は不可・喫茶だけの予約の可否は記載なし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHISEIDO_URL} target="_blank" rel="noopener noreferrer" className="underline">資生堂パーラー 銀座本店サロン・ド・カフェ（3階）</a></td><td className={td}>銀座駅 徒歩約7分／新橋駅 徒歩約5分</td><td className={td}>火～土 11:00～21:00、日・祝 11:00～20:00（月曜定休・祝日は営業）</td><td className={td}>記載なし</td><td className={td}>受け付けていない</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：各施設の公式サイト（{CHECKED}確認）。エボルタの銀座駅からの徒歩分数は、ホテルのアクセスのページでは10分、店舗の公式ページでは7分と記載されています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お茶の時間が長く電話でも予約できる会場：ザ ロイヤルパークキャンバス 銀座8「オウパセズ」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <VenueTable rows={opusesRows} />
            <ul className="list-disc pl-6 space-y-2">
              <li>公式サイトで、電話とWEBの両方で予約を受け付けると案内しています。お茶の時間帯が17時30分まであるため、土日の午後など、混雑が予想される時間に会う場合の候補になります。</li>
              <li>お茶の時間帯（TEA）は14時30分～17時30分です。1時間程度のお見合いであれば、16時30分頃までに始めると、この時間帯に収まります。17時30分からはディナーの時間帯になります。</li>
              <li>公式ページには、お茶の時間帯の飲み物の料金が掲載されていません。予約の際に、飲み物だけで利用できるかと料金を確かめてください。</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">出典：ザ ロイヤルパークキャンバス 銀座8 <a href={OPUSES_URL} target="_blank" rel="noopener noreferrer" className="underline">レストラン・カフェ</a>・<a href={CANVAS_ACCESS_URL} target="_blank" rel="noopener noreferrer" className="underline">アクセス</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">カフェの時間が短い会場：三井ガーデンホテル銀座プレミア「エボルタ」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <VenueTable rows={evoltaRows} />
            <ul className="list-disc pl-6 space-y-2">
              <li>カフェの時間帯は14時～16時で、最終入店は15時30分です。お見合いに使う場合は、開始時刻を15時頃までにする必要があります。</li>
              <li>店舗の公式ページにWEB予約の窓口があり、10名以上の予約は直接問い合わせるよう案内しています。テーブルは指定できません。カフェの時間帯に喫茶だけで予約できるかは記載がないため、予約する場合は店舗にご確認ください。</li>
              <li>ドリンクは660円～（税込）で、17時30分以降は別途サービス料10％が加わります。アラカルトを利用する場合は550円のカバーチャージがかかります。</li>
              <li>香水をつけた客の入店を断る場合があると案内しています。お見合いの身だしなみとして香水を使う方は、この点にご注意ください。</li>
              <li>ホテルは、エボルタのディナーを貸し切りにする日（一般営業のない日）をお知らせで案内しています（<a href={MGH_TOP_URL} target="_blank" rel="noopener noreferrer" className="underline">ホテルのお知らせ</a>）。また、店舗の公式ページには年末年始の営業時間を変更するお知らせがあります。利用する日の営業は、事前に店舗へお問い合わせください。</li>
              <li>同じ16階のバー・ラウンジ「Cocktail KARIN」は、全席喫煙可で20歳未満は入店できないと案内されているため、本ページでは会場として掲載していません。</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">出典：三井ガーデンホテル銀座プレミア <a href={MGH_RESTAURANT_URL} target="_blank" rel="noopener noreferrer" className="underline">レストラン</a>・<a href={MGH_ACCESS_URL} target="_blank" rel="noopener noreferrer" className="underline">アクセス</a>、<a href={EVOLTA_URL} target="_blank" rel="noopener noreferrer" className="underline">RISTORANTE E&apos;VOLTA -il cielo-</a>（{CHECKED}確認）。料金は税込で、変わることがあります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">18時以降の選択肢：資生堂パーラー 銀座本店サロン・ド・カフェ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <VenueTable rows={shiseidoRows} />
            <ul className="list-disc pl-6 space-y-2">
              <li>火曜～土曜は21時まで（喫茶のラストオーダー20時30分）、日曜・祝日は20時まで（同19時30分）営業しています。仕事帰りの時間に会う場合に、営業時間の面で使いやすい会場です。</li>
              <li><strong>予約はできません。</strong>公式ページは、混雑の状況によりラストオーダー前でも入店できない場合があるとしています。満席の場合に移る会場を、担当のカウンセラーと決めておくことをおすすめします。</li>
              <li>オリジナル ブレンド コーヒーは1,300円（税込）で、2杯注文した場合は2,600円が目安です（当サイトによる計算）。サービス料の記載はページになく、加算の有無は確認できていません。</li>
              <li>月曜日（祝日は営業）と年末年始は定休日です。月曜日のお見合いには使えません。</li>
              <li>ホテルのラウンジではなく、ビルの3階にある喫茶店です。相談所によっては、ホテルのラウンジ以外の会場を使うかどうかの方針が異なるため、利用できるかは担当のカウンセラーにご確認ください。</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">出典：資生堂パーラー <a href={SHISEIDO_URL} target="_blank" rel="noopener noreferrer" className="underline">銀座本店サロン・ド・カフェ</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">掲載範囲について</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>本ページには、公式サイトで営業中であることと、所在地・営業時間・席数などを確認できた会場のみを掲載しています。銀座・有楽町・日比谷周辺のホテルのうち、帝国ホテル 東京、ザ・ペニンシュラ東京、コートヤード・マリオット銀座東武ホテル、ザ・ゲートホテル東京 by HULIC、ハイアット セントリック 銀座 東京、第一ホテル東京は、当サイトの確認方法で公式サイトの情報を取得できなかったため、営業時間などを確認できておらず、掲載していません。</p>
            <p>口コミや評価点、店内の雰囲気についての評価は掲載していません。期間限定のメニューやプランも掲載の対象外としています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">銀座でお見合いをする前に担当者と確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>会場名と、待ち合わせる駅（銀座駅・新橋駅・東銀座駅）と出口</li>
              <li>予約のできない会場で満席だった場合に移る会場</li>
              <li>開始時刻が会場のお茶の時間帯（エボルタは最終入店15時30分、オウパセズは17時30分まで）に収まっているか</li>
              <li>会う日が会場の定休日（資生堂パーラー 銀座本店サロン・ド・カフェは月曜日）や貸し切りの日に当たっていないか</li>
              <li>お茶代の負担と、カウンセラーが同席する場合のお茶代</li>
            </ul>
            <p>
              お茶代の扱いは<Link href="/knowledge/omiai-warikan/" className="text-[#A08447] underline">お見合いのお茶代と割り勘</Link>、当日の遅刻・キャンセルの扱いは<Link href="/knowledge/omiai-cancel/" className="text-[#A08447] underline">お見合いのキャンセル料</Link>のページで紹介しています。東京都内の結婚相談所は<Link href="/area/tokyo/" className="text-[#A08447] underline">東京の結婚相談所一覧</Link>に掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※営業時間・料金・席数は変わることがあります。ご利用前に、各施設の公式サイトにて最新情報をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのお茶代と割り勘</Link>
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/omiai-temiyage/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの手土産</Link>
            <Link href="/knowledge/omiai-shitsumon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いで聞くこと・控える話題</Link>
            <Link href="/area/tokyo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">東京の結婚相談所一覧</Link>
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

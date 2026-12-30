import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 大宮駅周辺でお見合いに使える場所（会場案内）。2026-12-28 に当サイトが各施設の公式サイトを直接取得して確認したもの。推測で埋めていない。
// 施主確認前のため noindex・sitemap 未掲載・既存ページからのリンクなし（2026-12-28 時点）。横浜・銀座は施主が本ページを確認してから。
// ■ 掲載した会場（公式で営業中と確認できたもの）
// ・パレスホテル大宮 ラウンジ サロン ドゥ カフェ
//   https://www.palace-omiya.co.jp/restaurant/cafe_01.html 〈営業時間 10：00〜18：00〉〈テーブル席：18テーブル 55席〉〈ご予約を承っておりません〉〈車イスでの入店可能〉〈別途サービス料〉
//   https://www.palace-omiya.co.jp/restaurant/list.html 〈ラウンジ サロン ドゥ カフェ（1F）〉。同ページで バー ロイヤル オーク・パレスベーカリーは「2026年11月30日をもちまして現店舗での営業を終了」
//   https://www.palace-omiya.co.jp/img/restaurant/menu/cafe_menu.pdf 〈ブレンドコーヒー ¥1,100〉〈表示料金は税込価格となっており、別途サービス料 10％を頂戴いたします〉
//   https://www.palace-omiya.co.jp/access/ 〈JR大宮駅西口より歩行者デッキを経由し、徒歩3分。大宮ソニックシティ内〉〈〒330-0854 埼玉県さいたま市大宮区桜木町1-7-5〉
//   https://www.palace-omiya.co.jp/restaurant/ 〈個室をご希望の場合は、各店舗へお電話にてお問合せください〉
//   個室の条件：https://www.palace-omiya.co.jp/restaurant/keyaki_01.html （和室1室5〜10席、洋室5〜30席、大人5名様以上）、
//   https://www.palace-omiya.co.jp/restaurant/zuirin_01.html （個室5〜30席）、https://www.palace-omiya.co.jp/restaurant/parterre_01.html （半個室11〜20席）
//   営業時間変更の告知：https://www.palace-omiya.co.jp/2027-2-1-2/ （2027年2月1日・2日 全館停電作業）
// ・珈琲館 大宮東口店（ホテル以外の喫茶店として掲載。「お見合い向き」とは書いていない）
//   https://c-united.co.jp/store/detail/066083/ 〈埼玉県さいたま市大宮区大門町1-26 アイ大宮東ビル 2F〉〈大宮駅 東口徒歩1分〉〈8:00～22:00〉〈全席禁煙〉
//   席数は開店時のプレスリリース https://c-united.co.jp/upload/news/0906_1.pdf （2023-09-06）〈73席（全席禁煙）〉。現在の席数は店舗ページに記載なし
// ■ お見合いの場所についての基準：IBJ https://www.ibjapan.com/success/manners/ 〈お見合いの場所〉、https://www.ibjapan.com/success/omiai/ 〈時間は1時間程度が目安〉
// ■ 掲載を見送ったもの
// ・ホテルメトロポリタン さいたま新都心：アクセス https://saitama-shintoshin.metropolitan.jp/access/ 〈さいたま新都心駅より徒歩1分〉は確認。
//   館内カフェのページ /cafe/list/crossyard/ は 2026-12-28 に 404 を返し、営業時間・席数を公式で確認できなかった
// ・ホテルブリランテ武蔵野：https://www.hotel-brillante.com/restaurant に掲載の飲食店は朝食・ランチ・ディナーの2店のみで、喫茶のみで利用できるラウンジの掲載なし
// ・カフェ・ベローチェ 大宮店（西口徒歩6分）・大宮大門町店（東口徒歩3分）：公式店舗ページ https://c-united.co.jp/store/detail/000371/ ・/000422/ で営業を確認したが、IBJの「コーヒーチェーン店は避け」を踏まえ掲載せず
// ・口コミ・★・Google の評価・雰囲気の評価は掲載しない。期間限定のプラン・キャンペーンも掲載しない。
// ■ 2026-12-30 再確認（公開前の見直し）
//   cafe_01.html〈営業時間 10：00〜18：00〉〈テーブル席：18テーブル 55席〉〈ご予約を承っておりません〉は変更なし。
//   https://www.palace-omiya.co.jp/p1789624709/ （2026.09.18）とPDF「1階フロアリニューアル工事実施のお知らせ」〈工事期間（予定）2027年1月18日（月）～2027年6月上旬〉
//   〈フランス料理 クラウンレストラン/カフェレストラン パルテール/ラウンジ サロン ドゥ カフェ（1階）：2027年1月11日（月・祝）営業終了〉〈工事期間中も…宿泊・宴会・和食堂 欅・中国料理 瑞麟は通常通り営業〉
//   2027-2-1-2 のPDF〈全館停電日 2027年2月1日（月）11:00～2月2日（火）11:00〉〈和食堂 欅・中国料理 瑞麟 2月1日 臨時休業・2月2日 通常営業〉（サロン ドゥ カフェの記載なし）
//   年末年始の休業・営業時間の変更：パレスホテル大宮（cafe_01・レストラン・新着情報）、C-United（店舗詳細・ニュース）とも掲載なし
//   珈琲館 大宮東口店 店舗詳細〈大門町1-26 アイ大宮東ビル 2F〉〈東口徒歩1分〉〈8:00～22:00〉〈全席禁煙〉は変更なし
// ■ 本文の「2,420円」は ブレンドコーヒー1,100円×2杯＋サービス料10％ を当サイトが計算した目安。

const CHECKED = "2026年12月28日";
// 営業時間・席数・予約・お知らせ・珈琲館の店舗詳細を見直した日
const RECHECKED = "2026年12月30日";
const PALACE_CAFE_URL = "https://www.palace-omiya.co.jp/restaurant/cafe_01.html";
const PALACE_LIST_URL = "https://www.palace-omiya.co.jp/restaurant/list.html";
const PALACE_MENU_URL = "https://www.palace-omiya.co.jp/img/restaurant/menu/cafe_menu.pdf";
const PALACE_ACCESS_URL = "https://www.palace-omiya.co.jp/access/";
const PALACE_RESTAURANT_URL = "https://www.palace-omiya.co.jp/restaurant/";
const PALACE_KEYAKI_URL = "https://www.palace-omiya.co.jp/restaurant/keyaki_01.html";
const PALACE_ZUIRIN_URL = "https://www.palace-omiya.co.jp/restaurant/zuirin_01.html";
const PALACE_PARTERRE_URL = "https://www.palace-omiya.co.jp/restaurant/parterre_01.html";
const PALACE_NOTICE_URL = "https://www.palace-omiya.co.jp/2027-2-1-2/";
const PALACE_RENEWAL_URL = "https://www.palace-omiya.co.jp/p1789624709/";
const KHK_URL = "https://c-united.co.jp/store/detail/066083/";
const KHK_PR_URL = "https://c-united.co.jp/upload/news/0906_1.pdf";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners/";
const IBJ_OMIAI_URL = "https://www.ibjapan.com/success/omiai/";
const METRO_ACCESS_URL = "https://saitama-shintoshin.metropolitan.jp/access/";
const BRILLANTE_URL = "https://www.hotel-brillante.com/restaurant";

type VenueRow = { item: string; value: string; url: string; doc: string };

const palaceRows: VenueRow[] = [
  { item: "所在地", value: "埼玉県さいたま市大宮区桜木町1-7-5（大宮ソニックシティ内）。ラウンジは1階", url: PALACE_ACCESS_URL, doc: "アクセスのご案内・レストラン一覧" },
  { item: "最寄り駅・出口", value: "JR大宮駅 西口から歩行者デッキを経由して徒歩3分", url: PALACE_ACCESS_URL, doc: "アクセスのご案内" },
  { item: "営業時間", value: "10:00～18:00。1階の改装工事に伴い、2027年1月11日（月・祝）で現店舗での営業を終了（工事は2027年1月18日～6月上旬の予定）", url: PALACE_RENEWAL_URL, doc: "サロン ドゥ カフェ 基本情報・1階フロアリニューアル工事実施のお知らせ" },
  { item: "席数", value: "テーブル席 18テーブル・55席", url: PALACE_CAFE_URL, doc: "サロン ドゥ カフェ 基本情報" },
  { item: "予約", value: "受け付けていない（「ご予約を承っておりません」と記載）", url: PALACE_CAFE_URL, doc: "サロン ドゥ カフェ 基本情報" },
  { item: "飲み物の料金", value: "ブレンドコーヒー・アメリカンコーヒー・ブレンドティー 各1,100円、カフェオレ・カフェラテ 各1,210円、アールグレイ 1,320円（税込。別途サービス料10％）", url: PALACE_MENU_URL, doc: "サロン ドゥ カフェ メニュー（PDF）" },
  { item: "その他", value: "車いすでの入店が可能", url: PALACE_CAFE_URL, doc: "サロン ドゥ カフェ 基本情報" },
];

const khkRows: VenueRow[] = [
  { item: "所在地", value: "埼玉県さいたま市大宮区大門町1-26 アイ大宮東ビル 2階", url: KHK_URL, doc: "店舗詳細" },
  { item: "最寄り駅・出口", value: "大宮駅 東口から徒歩1分", url: KHK_URL, doc: "店舗詳細" },
  { item: "営業時間", value: "8:00～22:00", url: KHK_URL, doc: "店舗詳細" },
  { item: "席数", value: "73席（2023年9月の開店時の発表。現在の席数は店舗詳細に記載なし）", url: KHK_PR_URL, doc: "開店時のプレスリリース（PDF）" },
  { item: "喫煙", value: "全席禁煙", url: KHK_URL, doc: "店舗詳細" },
  { item: "予約・料金", value: "店舗詳細に予約の可否と料金の記載なし", url: KHK_URL, doc: "店舗詳細" },
];

type RoomRow = { name: string; room: string; condition: string; url: string };

const roomRows: RoomRow[] = [
  { name: "和食堂 欅（2階）", room: "和室1室（5～10名）、洋個室（5～30名）。個室料は無料", condition: "平日の夜と土日祝の終日は大人5名以上・11,000円（サービス料別）のコース料理から。平日の昼は大人5名以上・5,500円（サービス料別）の料理から", url: PALACE_KEYAKI_URL },
  { name: "中国料理 瑞麟（2階）", room: "個室（5～30名）。個室料は無料", condition: "土日祝は8,800円（税抜8,000円）のコース料理から", url: PALACE_ZUIRIN_URL },
  { name: "カフェレストラン パルテール（1階）", room: "半個室（11～20名）", condition: "11名から利用できる半個室", url: PALACE_PARTERRE_URL },
];

const TITLE = "大宮駅でお見合いをする場所｜パレスホテル大宮のラウンジの営業時間・席数・予約の可否と、18時以降の選択肢";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "大宮駅周辺でお見合いに使える場所を、各施設の公式サイトで確認した営業時間・席数・予約の可否・料金とともに掲載しています。パレスホテル大宮のラウンジは西口から徒歩3分・10時～18時・予約不可で、2人分のお茶代はサービス料を含め2,420円が目安です。",
  alternates: { canonical: "/knowledge/omiai-basho-omiya/" },
  robots: { index: false, follow: true },
};

const faqs = [
  {
    q: "大宮でのお見合いの場所は自分で決めるのですか？",
    a: "IBJは「お見合い場所は婚活カウンセラーと相談のうえで決定しますが、基本的にはシティホテルのラウンジで待ち合わせをしてお茶をするという運びになります」と案内しています。大宮駅周辺で会う場合も、まずは担当のカウンセラーに候補の会場を確認してください。本ページの会場は、相談の際の参考情報としてご利用ください。",
  },
  {
    q: "パレスホテル大宮のラウンジは予約できますか？",
    a: "できません。パレスホテル大宮の公式サイトは、ラウンジ サロン ドゥ カフェについて「ご予約を承っておりません」と記載しています（2026年12月30日確認）。席数はテーブル席18テーブル・55席です。満席の場合の代わりの会場を、事前にカウンセラーと決めておくことをおすすめします。",
  },
  {
    q: "パレスホテル大宮のラウンジはいつまで使えますか？",
    a: "パレスホテル大宮は、1階の改装工事（2027年1月18日～6月上旬の予定）に伴い、ラウンジ サロン ドゥ カフェの現店舗での営業を2027年1月11日（月・祝）で終了すると告知しています（2026年12月30日確認）。改装後の営業については、同日時点で案内がありません。1月12日以降に大宮でお見合いをする場合は、担当のカウンセラーにほかの会場をご確認ください。",
  },
  {
    q: "パレスホテル大宮のラウンジでのお茶代はいくらですか？",
    a: "公式メニュー（PDF）では、ブレンドコーヒー・アメリカンコーヒー・ブレンドティーが各1,100円（税込）で、別途サービス料10％がかかります。ブレンドコーヒーを2杯注文した場合、サービス料を含めて2,420円が目安です（当サイトによる計算）。IBJは、女性のお茶代は男性が支払うのがルールと案内しています。",
  },
  {
    q: "18時以降に大宮でお見合いをする場合はどこが使えますか？",
    a: "パレスホテル大宮のラウンジは18時までの営業です。当サイトが公式で営業を確認したホテル以外の喫茶店では、珈琲館 大宮東口店（東口徒歩1分・8時～22時・全席禁煙）があります。ただし、IBJは待ち合わせ場所から移動してお茶をする場合について「コーヒーチェーン店は避け」るよう案内しているため、利用できるかは担当のカウンセラーにご確認ください。",
  },
  {
    q: "2人だけのお見合いでホテルの個室は使えますか？",
    a: "パレスホテル大宮の公式サイトで確認した範囲では、館内レストランの個室は和食堂 欅が5名から、中国料理 瑞麟が5名から、カフェレストラン パルテールの半個室が11名からとなっており、2名での利用を前提とした個室の案内はありませんでした。個室を希望する場合は、各店舗へ電話で問い合わせるよう案内されています。",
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
  description: "大宮駅周辺でお見合いに使える場所について、パレスホテル大宮のラウンジを中心に、公式サイトで確認した所在地・出口・徒歩分数・営業時間・席数・予約の可否・料金を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-28",
  dateModified: "2026-12-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-basho-omiya/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "大宮のお見合いの場所", item: "https://mu-su-bi-ba.com/knowledge/omiai-basho-omiya/" },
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

export default function KnowledgeOmiaiBashoOmiya() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "大宮のお見合いの場所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {RECHECKED}（パレスホテル大宮の1階改装工事に伴うサロン ドゥ カフェの営業終了〈2027年1月11日〉と、2027年2月1日・2日の全館停電の内容を公式のお知らせで確認して追記。営業時間・席数・予約の可否と珈琲館の店舗詳細は同日に再確認し変更なし）。{CHECKED}（所在地・最寄り駅・営業時間・席数・予約の可否・料金は、同日に各施設の公式サイトで確認。お茶代の合計額は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />大宮駅周辺のホテルのラウンジとして、パレスホテル大宮のサロン ドゥ カフェを確認しました。予約ができないため、代わりの会場もあわせてご検討ください
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>パレスホテル大宮のラウンジ「サロン ドゥ カフェ」は、<strong>JR大宮駅西口から歩行者デッキを経由して徒歩3分</strong>、大宮ソニックシティ内のホテル1階にあります。営業時間は<strong>10時～18時</strong>、席数は<strong>テーブル席18テーブル・55席</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>同ホテルは1階の改装工事（2027年1月18日～6月上旬の予定）に伴い、<strong>サロン ドゥ カフェの現店舗での営業を2027年1月11日（月・祝）で終了</strong>すると告知しています。1月12日以降のお見合いには使えません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>同ラウンジは<strong>予約を受け付けていません</strong>。お茶代はブレンドコーヒー1杯1,100円（税込）に別途サービス料10％がかかり、2人分で<strong>2,420円</strong>が目安です（当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>同ホテルのレストランの個室は<strong>5名以上</strong>（パルテールの半個室は11名以上）からの案内で、2名で使える個室の案内はありませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>18時以降は、東口側の<strong>珈琲館 大宮東口店</strong>（東口徒歩1分・8時～22時・全席禁煙）の営業を確認しました。ただし、IBJはお見合いでコーヒーチェーン店を避けるよう案内しているため、利用の可否は担当のカウンセラーにご確認ください。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">大宮駅の西口と東口で会場の場所が分かれます</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトが公式サイトで確認した会場は、大宮駅の西口側と東口側に分かれています。パレスホテル大宮は西口の歩行者デッキでつながる大宮ソニックシティ内（大宮区桜木町）にあり、珈琲館 大宮東口店は東口側の大宮区大門町にあります。待ち合わせの際は、駅名だけでなく<strong>出口（西口・東口）と会場名</strong>をお相手と担当のカウンセラーに確認しておくと、当日の行き違いを避けられます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>会場</th><th className={th}>出口・徒歩</th><th className={th}>営業時間</th><th className={th}>席数</th><th className={th}>予約</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PALACE_CAFE_URL} target="_blank" rel="noopener noreferrer" className="underline">パレスホテル大宮 サロン ドゥ カフェ</a></td><td className={td}>西口・歩行者デッキ経由で徒歩3分</td><td className={td}>10:00～18:00（2027年1月11日で現店舗での営業を終了）</td><td className={td}>18テーブル・55席</td><td className={td}>受け付けていない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KHK_URL} target="_blank" rel="noopener noreferrer" className="underline">珈琲館 大宮東口店</a></td><td className={td}>東口・徒歩1分</td><td className={td}>8:00～22:00</td><td className={td}>73席（2023年9月開店時）</td><td className={td}>店舗詳細に記載なし</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：各施設の公式サイト（{CHECKED}確認。営業時間・席数・予約の可否・パレスホテル大宮のお知らせは{RECHECKED}に再確認）。年末年始の休業や営業時間の変更は、{RECHECKED}時点で両施設の公式サイトに掲載がありません。珈琲館の席数は<a href={KHK_PR_URL} target="_blank" rel="noopener noreferrer" className="underline">開店時のプレスリリース</a>（2023年9月6日）の値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">パレスホテル大宮 ラウンジ サロン ドゥ カフェ（西口）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <VenueTable rows={palaceRows} />
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">お見合いの会場として挙げる理由</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>IBJはお見合いの場所について「基本的にはシティホテルのラウンジで待ち合わせをしてお茶をする」と案内しています。サロン ドゥ カフェは、ホテルの公式サイトでラウンジとして案内されている喫茶の店舗です。</li>
              <li>JR大宮駅西口から歩行者デッキを経由して徒歩3分と、駅からの経路と所要時間が公式に示されています。お相手と別々に向かう場合も、この経路を事前に共有できます。</li>
              <li>席はテーブル席（18テーブル・55席）です。公式サイトはこの店舗を「お待ち合わせにも最適です」と案内しています。</li>
              <li>営業時間が10時～18時のため、IBJが目安とする1時間程度のお見合いであれば、17時頃までに始めると営業時間内に収まります。</li>
            </ul>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">利用前にご確認いただきたい点</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>予約ができません。</strong>公式サイトは「ご予約を承っておりません」と記載しています。満席の場合に移る会場を、あらかじめ担当のカウンセラーと決めておくことをおすすめします。</li>
              <li><strong>席の間隔と個室の有無は公式サイトに記載がありません。</strong>IBJは「隣の席とある程度離れていると、周りの目を気にすることなくお見合いに集中できます」としていますが、当ラウンジの席の配置は公式の情報では確認できませんでした。</li>
              <li><strong>料金にはサービス料10％が加わります。</strong>ブレンドコーヒーを2杯注文した場合、1,100円×2杯＋サービス料10％で2,420円が目安です（当サイトによる計算）。IBJは、女性のお茶代は男性が支払うのがルールと案内しています。</li>
              <li><strong>2027年1月11日（月・祝）で現店舗での営業を終了します。</strong>同ホテルは1階のフロント・ロビー・レストランエリアの改装工事（2027年1月18日～6月上旬の予定）に伴い、1階のクラウンレストラン・パルテール・サロン ドゥ カフェの営業を1月11日で終了すると告知しています。工事期間中も営業を続けるのは、宿泊・宴会・和食堂 欅・中国料理 瑞麟です（<a href={PALACE_RENEWAL_URL} target="_blank" rel="noopener noreferrer" className="underline">1階フロアリニューアル工事実施のお知らせ</a>・{RECHECKED}確認）。改装後の営業については、{RECHECKED}時点で案内がありません。</li>
              <li>同ホテルは、受変電設備の更新作業に伴う全館停電のため、<strong>2027年2月1日（月）11時～2月2日（火）11時</strong>に館内施設の営業時間を変更すると告知しています。お知らせのレストランの欄では、和食堂 欅と中国料理 瑞麟が2月1日は臨時休業、2月2日は通常営業です（<a href={PALACE_NOTICE_URL} target="_blank" rel="noopener noreferrer" className="underline">公式のお知らせ</a>・{RECHECKED}確認）。サロン ドゥ カフェは、この時点で営業を終了しています。</li>
              <li>同ホテルのレストラン一覧では、2階のバー ロイヤル オークとパレスベーカリーが2026年11月30日に現店舗での営業を終了したと案内されています（<a href={PALACE_LIST_URL} target="_blank" rel="noopener noreferrer" className="underline">レストラン一覧</a>）。サロン ドゥ カフェは同ページで1階のラウンジとして案内されていますが、上記のとおり2027年1月11日で現店舗での営業を終了します。</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">出典：パレスホテル大宮 <a href={PALACE_CAFE_URL} target="_blank" rel="noopener noreferrer" className="underline">サロン ドゥ カフェ</a>、<a href={PALACE_MENU_URL} target="_blank" rel="noopener noreferrer" className="underline">メニュー（PDF）</a>、<a href={PALACE_ACCESS_URL} target="_blank" rel="noopener noreferrer" className="underline">アクセスのご案内</a>、IBJ <a href={IBJ_MANNERS_URL} target="_blank" rel="noopener noreferrer" className="underline">お見合いと交際のルール＆マナー</a>・<a href={IBJ_OMIAI_URL} target="_blank" rel="noopener noreferrer" className="underline">お見合いの仕組みと流れ</a>（いずれも{CHECKED}確認）。料金は税込で、変わることがあります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">パレスホテル大宮の個室は5名以上からの案内です</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>個室でのお見合いを希望する方のために、同ホテルのレストランの個室の条件を公式サイトで確認しました。いずれも5名以上（パルテールの半個室は11名以上）からの案内で、2名での利用を前提とした個室の案内はありませんでした。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>店舗</th><th className={th}>個室</th><th className={th}>利用の条件</th></tr></thead>
                <tbody>
                  {roomRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.name}</a></td><td className={td}>{r.room}</td><td className={td}>{r.condition}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>同ホテルは「ご希望日時に空席がない場合や個室をご希望の場合は、各店舗へお電話にてお問合せください」と案内しています（<a href={PALACE_RESTAURANT_URL} target="_blank" rel="noopener noreferrer" className="underline">レストラン</a>）。また、IBJが案内するお見合いはお茶をしながら1時間程度話す形式であり、食事を伴う会場を使えるかは所属する相談所の方針によります。</p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各店舗の公式ページ（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">18時以降の選択肢：珈琲館 大宮東口店（東口）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>パレスホテル大宮のラウンジは18時に閉店します。仕事帰りの時間帯に大宮で会う場合に備えて、22時まで営業している東口側の喫茶店を公式の店舗ページで確認しました。</p>
            <VenueTable rows={khkRows} />
            <ul className="list-disc pl-6 space-y-2">
              <li>店舗詳細には「全席禁煙」と記載されています。</li>
              <li>東口から徒歩1分で、西口側のパレスホテル大宮とは駅をはさんで反対側にあります。ラウンジが満席の場合の移動先にする場合は、出口が異なる点にご注意ください。</li>
              <li><strong>IBJは、待ち合わせ場所から移動してお茶をする場合について「コーヒーチェーン店は避け、落ち着いた雰囲気のカフェなどがおすすめです」と案内しています。</strong>珈琲館は複数の都府県に店舗を展開するチェーンの喫茶店のため、当サイトではお見合いの会場として推奨はせず、営業時間の選択肢として掲載しています。利用できるかは担当のカウンセラーにご確認ください。</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">出典：C-United <a href={KHK_URL} target="_blank" rel="noopener noreferrer" className="underline">珈琲館 大宮東口店 店舗詳細</a>（{CHECKED}確認）、<a href={KHK_PR_URL} target="_blank" rel="noopener noreferrer" className="underline">開店時のプレスリリース</a>（2023年9月6日）、IBJ <a href={IBJ_MANNERS_URL} target="_blank" rel="noopener noreferrer" className="underline">お見合いと交際のルール＆マナー</a>。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">掲載範囲について</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>本ページには、公式サイトで営業中であることと、所在地・営業時間・席数などを確認できた会場のみを掲載しています。確認の結果、次の施設は掲載を見送りました。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>ホテルメトロポリタン さいたま新都心：公式サイトでさいたま新都心駅から徒歩1分であることは確認しましたが（<a href={METRO_ACCESS_URL} target="_blank" rel="noopener noreferrer" className="underline">アクセス</a>）、館内カフェのページを{CHECKED}に取得できず、営業時間と席数を公式の情報で確認できませんでした。</li>
              <li>ホテルブリランテ武蔵野（さいたま新都心）：公式サイトのレストラン案内に掲載されている飲食店は、朝食・ランチ・ディナーを提供する2店舗で、喫茶のみで利用できるラウンジの掲載はありませんでした（<a href={BRILLANTE_URL} target="_blank" rel="noopener noreferrer" className="underline">レストラン</a>）。</li>
              <li>カフェ・ベローチェ 大宮店（西口徒歩6分）・大宮大門町店（東口徒歩3分）：公式の店舗ページで営業を確認しましたが、コーヒーチェーン店を避けるよう求めるIBJの案内を踏まえ、掲載していません。</li>
            </ul>
            <p>口コミや評価点、店内の雰囲気についての評価は掲載していません。期間限定のプランも掲載の対象外としています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">大宮でお見合いをする前に担当者と確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>会場名と、待ち合わせる出口（西口・東口）と場所</li>
              <li>予約のできない会場で満席だった場合に移る会場</li>
              <li>開始時刻が会場の営業時間（パレスホテル大宮のラウンジは18時まで）に収まっているか</li>
              <li>お茶代の負担（IBJは女性のお茶代は男性が支払うルールと案内）と、カウンセラーが同席する場合のお茶代</li>
            </ul>
            <p>
              お茶代の扱いは<Link href="/knowledge/omiai-warikan/" className="text-[#A08447] underline">お見合いのお茶代と割り勘</Link>、当日の遅刻・キャンセルの扱いは<Link href="/knowledge/omiai-cancel/" className="text-[#A08447] underline">お見合いのキャンセル料</Link>のページで紹介しています。埼玉県内の結婚相談所は<Link href="/area/saitama/" className="text-[#A08447] underline">埼玉の結婚相談所一覧</Link>に掲載しています。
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
            <Link href="/knowledge/omiai-kekka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの結果と返事の期限</Link>
            <Link href="/area/saitama/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">埼玉の結婚相談所一覧</Link>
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

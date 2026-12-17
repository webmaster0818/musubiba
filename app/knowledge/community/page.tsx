import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「婚活 コミュニティ」。婚活に使えるコミュニティの種類と、参加条件・費用・独身確認の違い。
// すべて 2026-12-17 に当サイトが直接取得して確認。
// 書き分け：趣味コンの参加費・趣味の重視度は /knowledge/shumi/、自治体のAIマッチングは /knowledge/ai-konkatsu-jichitai/、
//   茨城県のセンターは /knowledge/deaiba/。このページは「会員どうしが集まる場・機能」だけを扱う。
//
// ■ 比較した10件（serviceRows。行を変えたら title・本文の件数と checkRows も直す）
// ・ブライダルネット：/community-function/（機能）、/price/（料金）、/policy/ 第3条(2)・証明書類(3)・第(6)号（独身者・任意提出・疑義時の提出要求）
// ・Pairs：support.pairs.lv 115007089607（マイタグ）、58300464948761・58814201794969（ペアーズイベント）、115007254088（本人確認）、pairs.lv/static/safety_guide（独身のみ）、www.pairs.lv/price/
// ・タップル：support.tapple.me 360000302621（趣味タグ）、39165998929945（独身証明）、900005129183（本人確認）、tapple.me/about/pricing、利用規約
// ・with：support.with.is 5386819763481（好みカード）、5384997479193（本人確認）、with.is/welcome（独身のみ）。男性の金額は取得できず記載なし。
// ・Omiai：support.omiai-jp.com 4407782161817（キーワード）、App Store の説明文（独身限定・年齢確認・料金）
// ・オーネット：/service/event/（フレンドパーク）、/service/entry/（料金）、onet_brochure.pdf（独身証明書の提出）
// ・つなげーと：利用規約 禁止行為1項3・7、コンテンツ・クオリティ・ガイドライン、03a19f53（安心・安全）、/welcome（料金）
// ・オハナメンバーズクラブ：faq.html Q2・Q4
// ・福岡ふらっとカフェ：fukuoka-flatcafe.jp（2025年11月開始の発表は pref.fukuoka.lg.jp/press-release/ffcafe251114.html）
// ・東京都：報道発表資料 20260918_15_07a（2026年10月18日の交流イベント）
//
// ■ 3か月の費用の目安（costRows・当サイトの計算）
// ・アプリは「3か月プラン」の総額（Web決済。Omiaiのみ App Store の表示額）。ブライダルネット 9,900／Pairs 9,100／タップル 10,000〜／Omiai 11,800。
// ・オーネット アクティブプラン：入会時99,000＋月会費13,200×3＝138,600（交際サポート料27,500・成婚料・有償イベントは含まない）。
// ・福岡ふらっとカフェ：無料または1,000円×月1回×3＝0〜3,000。東京都は1回1,000円。
//
// ■ 第17回出生動向基本調査（2025年）図表5-3・2-4 の CSV（https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/）割合列。
// ・図表5-3 サークル・クラブ・習いごとで：5.8,5.3,5.5,4.8,5.1,5.2,5.5,4.8,5.0,4.6（第8〜17回）。ネットで：第16回11.0・第17回20.2（第15回以前はこの区分なし）。
// ・第17回 度数 サークル26・ネット115・結婚相談所44（総数570）。

const CHECKED = "2026年12月17日";
const BN = "https://www.bridalnet.co.jp";
const BN_COMM = `${BN}/community-function/`;
const BN_PRICE = `${BN}/price/`;
const BN_POLICY = `${BN}/policy/`;
const PR_TAG = "https://support.pairs.lv/hc/ja/articles/115007089607";
const PR_EVENT = "https://support.pairs.lv/hc/ja/articles/58300464948761";
const PR_EVENT2 = "https://support.pairs.lv/hc/ja/articles/58814201794969";
const PR_ID = "https://support.pairs.lv/hc/ja/articles/115007254088";
const PR_SAFE = "https://pairs.lv/static/safety_guide";
const PR_PRICE = "https://www.pairs.lv/price/";
const TP_TAG = "https://support.tapple.me/hc/ja/articles/360000302621";
const TP_SINGLE = "https://support.tapple.me/hc/ja/articles/39165998929945";
const TP_PRICE = "https://tapple.me/about/pricing";
const WI_CARD = "https://support.with.is/hc/ja/articles/5386819763481";
const WI_SAFE = "https://support.with.is/hc/ja/articles/5387184486169";
const WI_ID = "https://support.with.is/hc/ja/articles/5384997479193";
const WI_APP = "https://apps.apple.com/jp/app/id1080235090";
const OM_KW = "https://support.omiai-jp.com/hc/ja/articles/4407782161817";
const OM_APP = "https://apps.apple.com/jp/app/id582566462";
const ON_EVENT = "https://onet.co.jp/service/event/";
const ON_PRICE = "https://onet.co.jp/service/entry/";
const ON_PDF = "https://onet.co.jp/wp-content/uploads/onet_brochure.pdf";
const TG_RULES = "https://tunagate.com/article/rules";
const TG_GUIDE = "https://tunagate.com/article/contents-quality-guideline";
const TG_SAFE = "https://tunagate.com/articles/rules/rules-and-guidelines/03a19f53";
const TG_WELCOME = "https://tunagate.com/welcome";
const OHANA = "https://www.ne.jp/asahi/tsuruko/tama/ohana/faq.html";
const FUK = "https://fukuoka-flatcafe.jp/";
const FUK_PR = "https://www.pref.fukuoka.lg.jp/press-release/ffcafe251114.html";
const TOKYO = "https://www.metro.tokyo.lg.jp/documents/d/tosei/20260918_15_07a";
const IPSS_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const NPA = "https://www.npa.go.jp/laws/notification/R8_deaikeikaishaku.pdf";
const CAA = "https://www.caa.go.jp/notice/entry/046534/";
const KOKUSEN_LIST = "https://www.kokusen.go.jp/news/data/n-20221221_1.html";
const KOKUSEN_MLM = "https://www.kokusen.go.jp/news/data/n-20190725_1.html";
const TOKUSHO = "https://www.no-trouble.caa.go.jp/what/multilevelmarketing/";
const YOKOHAMA = "https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/todokede/koseki-juminhyo/shoumei/dokushin/yuusou.html";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

const typeRows = [
  {
    name: "婚活・マッチングアプリの中の機能",
    what: "趣味や価値観のグループに登録し、同じグループの会員を探す。会員どうしが集まって話す場ではなく、相手を探す入口",
    purpose: "交際・結婚",
    fit: "自宅から、共通点のある相手を広く探したい方",
  },
  {
    name: "結婚相談所の会員限定イベント",
    what: "入会した会員だけが参加する集まり。趣味別の座談会、体験型の催し、パーティーなど",
    purpose: "結婚",
    fit: "独身証明書を提出して入会した相手と会いたい方（提出の要否は相談所ごとに要確認）",
  },
  {
    name: "自治体の交流の場",
    what: "都道府県などが開く、独身の方向けのカフェや交流イベント",
    purpose: "出会い・交流",
    fit: "費用を抑え、少人数や地元の集まりから始めたい方",
  },
  {
    name: "社会人サークル・趣味の募集サイト",
    what: "スポーツや趣味の活動に継続して参加し、仲間をつくる",
    purpose: "趣味・仲間づくり（婚活目的の利用を禁止する例がある）",
    fit: "婚活とは切り離して、人間関係や活動の幅を広げたい方",
  },
];

type Doc = { t: string; u: string };
const serviceRows: { type: string; name: string; what: string; cond: string; fee: string; single: string; docs: Doc[] }[] = [
  {
    type: "アプリ内の機能",
    name: "ブライダルネット",
    what: "「コミュニティ」。カテゴリやキーワードから探して参加し、「ヒトコト」を登録する。参加者へコメント付きで申し込める",
    cond: "20歳以上の独身者。男性は定職に就いていること",
    fee: "男女同額。月会員3,980円、3か月9,900円（Web決済）。無料プランもある",
    single: "独身証明書は任意提出。独身であることに疑いが生じた場合は、運営会社が提出を求めることができる",
    docs: [{ t: "機能", u: BN_COMM }, { t: "料金", u: BN_PRICE }, { t: "規約", u: BN_POLICY }],
  },
  {
    type: "アプリ内の機能",
    name: "Pairs（ペアーズ）",
    what: "「マイタグ」。同じ趣味や価値観の相手を探す機能で、自分でタグを作ることもできる",
    cond: "18歳以上の独身の方",
    fee: "男性は1か月4,100円、3か月9,100円（Web購入）。女性の基本機能は無料",
    single: "18歳以上であることなどを本人確認で確かめる。独身証明の機能は、確認したページに記載を確認できず",
    docs: [{ t: "マイタグ", u: PR_TAG }, { t: "料金", u: PR_PRICE }, { t: "本人確認", u: PR_ID }, { t: "安全ガイド", u: PR_SAFE }],
  },
  {
    type: "アプリ内の機能",
    name: "タップル",
    what: "「趣味タグ」。プロフィールに付けたタグから相手を探せる。会員が作ったタグは運営事務局が確認する",
    cond: "18歳以上の独身の方（高校生を除く）",
    fee: "1か月4,400円〜、3か月10,000円〜（ブラウザ版）。シンプルプランに含まれる機能は、女性は無料",
    single: "マイナンバーカードによる「独身証明」があり、済んだ会員どうしで探せる。有効期限は最終確認日から1年間",
    docs: [{ t: "趣味タグ", u: TP_TAG }, { t: "独身証明", u: TP_SINGLE }, { t: "料金", u: TP_PRICE }],
  },
  {
    type: "アプリ内の機能",
    name: "with（ウィズ）",
    what: "「好みカード」。趣味や好みを表すカードを登録し、同じカードの相手を探せる",
    cond: "18歳以上の独身の方。恋人がいる方、友達募集が目的の方は利用できない",
    fee: "女性は無料。男性はメッセージ機能から有料（金額は当サイトで未確認）",
    single: "公的証明書で18歳以上であることを確認。独身証明の機能は、確認したページに記載を確認できず",
    docs: [{ t: "好みカード", u: WI_CARD }, { t: "利用制限", u: WI_SAFE }, { t: "本人確認", u: WI_ID }, { t: "App Store", u: WI_APP }],
  },
  {
    type: "アプリ内の機能",
    name: "Omiai",
    what: "「キーワード」。プロフィールに追加した趣味などのキーワードから相手を探せる",
    cond: "独身限定。恋人がいる方は利用できない",
    fee: "有料会員は1か月4,900円、3か月11,800円（App Storeの表示）。登録は男女とも無料",
    single: "メッセージの前に、身分証明書による年齢確認が必須。独身証明の機能は、確認したページに記載を確認できず",
    docs: [{ t: "キーワード", u: OM_KW }, { t: "App Store", u: OM_APP }],
  },
  {
    type: "結婚相談所",
    name: "オーネット",
    what: "会員の提案で開かれる「フレンドパーク」。過去のテーマは婚活座談会、旅行・温泉・サウナ、アニメ・漫画・ゲームなど",
    cond: "オーネットの会員（一般の参加は不可）",
    fee: "アクティブプランで入会時99,000円、月会費13,200円。イベントは一部有償",
    single: "入会時に独身証明書を提出",
    docs: [{ t: "イベント", u: ON_EVENT }, { t: "料金", u: ON_PRICE }, { t: "会社案内", u: ON_PDF }],
  },
  {
    type: "自治体",
    name: "福岡ふらっとカフェ（福岡県）",
    what: "旅行、映画、食べ歩きなどのテーマで集まる「コミュニティカフェ」。県内4地域で開催。定員は各回20名程度",
    cond: "20代から30代程度の独身の方。事前予約制",
    fee: "無料または1,000円（開催内容・会場により異なる）",
    single: "当日に顔写真付きの本人確認書類を提示。独身証明書の提出は、確認したページに記載を確認できず",
    docs: [{ t: "公式サイト", u: FUK }, { t: "県の発表", u: FUK_PR }],
  },
  {
    type: "自治体",
    name: "TOKYOふたりSTORY 交流イベント（東京都）",
    what: "グループトークやフリートークなど。2026年10月18日の回は定員400名程度",
    cond: "18歳以上の独身の方（都内在住・在勤・在学）。会員登録が必要。対象年齢は回により異なる",
    fee: "1,000円（2026年10月18日の回）",
    single: "本人確認書類と独身証明書の提出が必要",
    docs: [{ t: "2026年10月の案内", u: TOKYO }],
  },
  {
    type: "社会人サークル",
    name: "つなげーと",
    what: "趣味のサークルやイベントの募集サイト。出会い・恋愛・婚活を目的とする募集は禁止",
    cond: "未成年は親権者等の同意が必要。対象の年代・性別を決めているイベントもある",
    fee: "登録は無料。参加費はイベントごとで、約1,000円以下が多い（公式の説明）",
    single: "独身の条件はない（既婚の方も利用できる）。主催者は身分証と顔認証による本人確認が必須",
    docs: [{ t: "規約", u: TG_RULES }, { t: "ガイドライン", u: TG_GUIDE }, { t: "安全対策", u: TG_SAFE }, { t: "初心者ガイド", u: TG_WELCOME }],
  },
  {
    type: "社会人サークル",
    name: "オハナメンバーズクラブ（横浜・東京など）",
    what: "会員制の社会人サークル。テニス、ゴルフ、スキー、文化活動など",
    cond: "年齢制限・参加資格は特に設けていない。説明会で身分証明書を提出",
    fee: "入会金、プラン料金、年会費（公式の表記は「1,650円／月」）、イベント参加費",
    single: "独身の条件の記載はない",
    docs: [{ t: "Q&A", u: OHANA }],
  },
];

const checkRows = [
  { level: "独身証明書の提出が必要", n: 2, names: "オーネット、東京都の交流イベント" },
  { level: "独身が条件で、独身証明は任意", n: 2, names: "ブライダルネット（独身証明書）、タップル（マイナンバーカード）" },
  { level: "独身が条件で、証明の提出は記載を確認できず", n: 4, names: "Pairs、with、Omiai、福岡ふらっとカフェ" },
  { level: "独身の条件がない、または記載がない", n: 2, names: "つなげーと、オハナメンバーズクラブ" },
];

const costRows = [
  { name: "アプリ内の機能（4件の3か月プラン）", cost: "9,100円〜11,800円", note: "Pairs 9,100円、ブライダルネット9,900円、タップル10,000円〜、Omiai 11,800円。ブライダルネットは男女同額、Pairsとタップルは主に男性の負担。withは金額未確認のため除く" },
  { name: "結婚相談所（オーネット アクティブプラン）", cost: "138,600円", note: "入会時99,000円＋月会費13,200円×3か月。交際サポート料、成婚料、有償イベントの費用は含まない" },
  { name: "自治体（福岡ふらっとカフェに月1回）", cost: "0円〜3,000円", note: "1回あたり無料または1,000円×3回" },
  { name: "自治体（東京都の交流イベント）", cost: "1回1,000円", note: "定員があり、毎月参加できるものではないため1回分" },
  { name: "社会人サークル", cost: "計算できず", note: "つなげーとはイベントごと、オハナは入会金・プラン料金の金額が確認したページにない" },
];

const statRows = [
  { way: "サークル・クラブ・習いごとで", couple: "4.6%", m: "5.2%", f: "5.2%" },
  { way: "ネット（インターネット）で", couple: "20.2%", m: "19.8%", f: "23.0%" },
  { way: "結婚相談所で（オンラインを含む）", couple: "7.7%", m: "1.8%", f: "1.4%" },
];

const TITLE = "婚活コミュニティ4種類の違い｜公式10件で参加条件・費用・独身確認を比較、独身証明書が必要なのは2件";
const DESCRIPTION =
  "婚活に使えるコミュニティには、アプリ内の機能、結婚相談所の会員限定イベント、自治体の交流の場、社会人サークルの4種類があります。公式10件の参加条件・費用・独身確認を比較し、婚活目的の利用を禁じるサービスや勧誘への注意点も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/community/" },
};

const faqs = [
  {
    q: "婚活に使えるコミュニティにはどのような種類がありますか？",
    a: "大きく分けて、マッチングアプリ・婚活サイトの中の機能、結婚相談所の会員限定イベント、自治体の交流の場、社会人サークル・趣味の募集サイトの4種類があります。前の3つは独身の方を対象としていますが、社会人サークルは趣味や仲間づくりが目的で、独身の条件がないものや、婚活目的の利用を禁止しているものがあります。",
  },
  {
    q: "Pairs（ペアーズ）のコミュニティ機能は、現在もありますか？",
    a: "2026年12月17日に確認した公式ヘルプでは、同じ趣味や価値観の相手を探す機能は「マイタグ」という名称で案内されています。マイタグの登録・解除・作成ができるほか、相手のマイタグに「いいね！」を送る機能もあります。名称としての「コミュニティ」を使っているのは、確認した5つのアプリ・サイトの中ではブライダルネットでした。",
  },
  {
    q: "社会人サークルに、婚活を目的に参加してもよいですか？",
    a: "サービスの規約によって異なります。たとえば「つなげーと」は、利用規約で出会い・交際・恋愛を目的とする利用を禁止し、男女間の出会いを目的とする場合は他のサービスの利用を勧めています。婚活が目的であれば、独身の方を対象とした自治体の交流の場や、婚活サービスをご利用ください。",
  },
  {
    q: "独身であることを確認しているコミュニティはどれですか？",
    a: "当サイトが公式情報で確認した10件のうち、独身証明書の提出が必要なのは、オーネットと東京都の交流イベントの2件でした。ブライダルネットとタップルは、独身証明が任意です。残りの6件は、独身証明書の提出に関する記載を確認できないか、独身の条件そのものがありません。",
  },
  {
    q: "コミュニティで知り合った人から投資や副業に誘われたら、どうすればよいですか？",
    a: "国民生活センターは、投資を勧められたら相手にかかわらずきっぱりと断るよう呼びかけています。不安に思った場合やトラブルになった場合は、消費者ホットライン「188」に電話すると、最寄りの消費生活センター等の案内を受けられます。",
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
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/community/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "婚活コミュニティ", item: "https://mu-su-bi-ba.com/knowledge/community/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeCommunity() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "婚活コミュニティ" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活に使えるコミュニティ4種類の違い｜公式10件の参加条件・費用・独身確認の比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（各サービスの機能・料金・規約と公的機関の資料は、公式サイトで同日に確認。件数の分類と3か月の費用は当サイトの集計・計算。金額は各公式サイトの表示額）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />婚活が目的なら「独身の方が対象か」と「独身をどう確認しているか」で選びます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>種類</strong>：アプリ内の機能、結婚相談所の会員限定イベント、自治体の交流の場、社会人サークルの<strong>4種類</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>独身確認</strong>：公式情報を確認した10件のうち、独身証明書の提出が必要なのは<strong>オーネットと東京都の交流イベントの2件</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>費用</strong>：自治体の場は1回<strong>無料〜1,000円</strong>、アプリの3か月プランは<strong>9,100円〜11,800円</strong>、結婚相談所は3か月で<strong>138,600円</strong>（オーネットの例）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>注意点</strong>：社会人サークルの募集サイト「つなげーと」は、<strong>婚活目的の募集や恋愛目的の利用を禁止</strong>しています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>婚活に使えるコミュニティの4種類</h2>
          <div className={bodyCls}>
            <p>
              「婚活コミュニティ」に決まった定義はなく、アプリの機能を指す場合と、実際に人が集まる場を指す場合があります。当サイトでは、会員や参加者が共通の話題でつながる場や機能を、運営者と目的によって次の4種類に分けました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>種類</th>
                    <th className={th}>内容</th>
                    <th className={th}>主な目的</th>
                    <th className={th}>向いている方</th>
                  </tr>
                </thead>
                <tbody>
                  {typeRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><strong>{r.name}</strong></td>
                      <td className={cell}>{r.what}</td>
                      <td className={cell}>{r.purpose}</td>
                      <td className={cell}>{r.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              1回ごとに申し込む趣味コンや婚活パーティーは、継続的な集まりではないため、この分類には含めていません。参加費や参加条件は<Link href="/knowledge/shumi/" className={linkCls}>婚活と趣味</Link>のページでご説明しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>公式10件の参加条件・費用・独身確認の比較</h2>
          <div className={bodyCls}>
            <p>各サービスの公式サイト、ヘルプ、規約などから、同じ項目を抜き出して比較しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1080px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>サービス</th>
                    <th className={th}>コミュニティの内容</th>
                    <th className={th}>参加条件</th>
                    <th className={th}>費用</th>
                    <th className={th}>独身・本人の確認</th>
                    <th className={th}>確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {serviceRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><strong>{r.name}</strong><br /><span className="text-xs">{r.type}</span></td>
                      <td className={cell}>{r.what}</td>
                      <td className={cell}>{r.cond}</td>
                      <td className={cell}>{r.fee}</td>
                      <td className={cell}>{r.single}</td>
                      <td className={cell}>
                        {r.docs.map((d, i) => (
                          <span key={d.u}>{i > 0 && "、"}<a href={d.u} {...ext}>{d.t}</a></span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「記載を確認できず」は、確認したページに説明がなかったことを示し、独身確認を行っていないという意味ではありません。10件は4種類の例として選んだもので、優劣の順位ではありません。
            </p>
            <p className={src}>出典：表内の各公式ページ（{CHECKED}確認）。料金や機能は変更されることがあります。ご利用前に公式サイトでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>独身確認の方法による10件の分類</h2>
          <div className={bodyCls}>
            <p>上の10件を、独身であることの確認方法によって分けると、次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>独身確認の方法</th>
                    <th className={th}>件数</th>
                    <th className={th}>該当するサービス</th>
                  </tr>
                </thead>
                <tbody>
                  {checkRows.map((r) => (
                    <tr key={r.level} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.level}</td>
                      <td className={td}>{r.n}件</td>
                      <td className={cell}>{r.names}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              本人確認と独身証明は別のものです。たとえばタップルでは、本人確認の「ステップ1」で18歳以上であることを、「ステップ2」で実在の人物であることを確認します。独身であるかどうかは、これとは別の「独身証明」の機能で確認します。プロフィールに本人確認済みと表示されていても、独身が証明されているとは限りません。
            </p>
            <p>
              独身証明書は市区町村が発行する書類です。横浜市は、民法第732条の「重婚の禁止」の規定に抵触しないことを証明し、国内の結婚情報サービスや結婚相談業者に提出するための証明書と案内しています。タップルの独身証明は手続きをした時点の状態を示すもので、その後の変化は反映されません。証明がある場合も、交際前に本人へ直接ご確認ください。
            </p>
            <p className={src}>
              出典：<a href="https://support.tapple.me/hc/ja/articles/900005129183" {...ext}>タップル「本人確認について」</a>、<a href={TP_SINGLE} {...ext}>同「独身証明機能について」</a>、<a href={YOKOHAMA} {...ext}>横浜市「独身証明書を郵送請求する」</a>（{CHECKED}確認）。分類と件数は当サイトによる集計です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>3か月利用した場合の費用の目安</h2>
          <div className={bodyCls}>
            <p>支払い方が月額・都度払い・入会金と異なるため、3か月利用した場合にそろえて計算しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>種類</th>
                    <th className={th}>3か月の目安</th>
                    <th className={th}>計算の内容</th>
                  </tr>
                </thead>
                <tbody>
                  {costRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.name}</td>
                      <td className={td}><strong>{r.cost}</strong></td>
                      <td className={cell}>{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              結婚相談所の費用には、相手の紹介や担当者の支援も含まれており、イベントの参加費だけを比べたものではありません。アプリの金額は、Omiaiのみ App Store の表示額、ほかの3件はWebで支払う場合の金額です。同じアプリでも、アプリ内で支払うと高くなることがあります。結婚相談所の総額は<Link href="/knowledge/cost/" className={linkCls}>結婚相談所の料金</Link>でご説明しています。
            </p>
            <p className={src}>
              出典：<a href={PR_PRICE} {...ext}>Pairs</a>・<a href={BN_PRICE} {...ext}>ブライダルネット</a>・<a href={TP_PRICE} {...ext}>タップル</a>・<a href={ON_PRICE} {...ext}>オーネット</a>の料金ページ、<a href={OM_APP} {...ext}>OmiaiのApp Store掲載情報</a>、<a href={FUK} {...ext}>福岡ふらっとカフェ</a>、<a href={TOKYO} {...ext}>東京都の報道発表資料</a>（{CHECKED}確認）。3か月の金額は当サイトによる計算です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>アプリ内のコミュニティ機能の名称と使い方</h2>
          <div className={bodyCls}>
            <p>
              趣味や価値観のグループから相手を探す機能は、アプリごとに名称が異なります。2026年12月時点の公式の案内では、ブライダルネットが「コミュニティ」、Pairsが「マイタグ」、タップルが「趣味タグ」、withが「好みカード」、Omiaiが「キーワード」です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>複数に登録する</strong>：タップルは、共通のタグが多いほど気の合う確率が高い可能性があると案内しています。ブライダルネットは、コミュニティに10件参加するとマッチング率が3倍になるとしていますが、算出の方法や時期は確認したページに記載されていません。</li>
              <li><strong>会話のきっかけにする</strong>：ブライダルネットでは、参加時に書く「ヒトコト」を見て、コメントを添えて申し込めます。Pairsでは、相手のマイタグに「いいね！」を送り、どの話題に関心を持ったかを伝えられます。</li>
              <li><strong>ない場合は作る</strong>：Pairs・タップル・withは、会員が新しいタグやカードを作成できます。Pairsでは作成後に本人が削除・変更することはできません。</li>
            </ul>
            <p>
              これらは相手を探すための機能で、会員どうしが集まる場ではありません。実際に会う場としては、Pairsに、ペアーズが協賛する「ペアーズイベント」があります。無料会員も参加でき、参加費と対象年齢はイベントごとに異なります。本人の都合によるキャンセルは、開催6日前までが全額返金、5日前以降は返金がありません。
            </p>
            <p className={src}>
              出典：<a href={BN_COMM} {...ext}>ブライダルネット「コミュニティとは？」</a>、Pairsヘルプ<a href={PR_TAG} {...ext}>「マイタグとは何ですか？」</a>・<a href={PR_EVENT} {...ext}>「ペアーズイベントとは何ですか？」</a>・<a href={PR_EVENT2} {...ext}>「参加条件について」</a>、<a href={TP_TAG} {...ext}>タップル「趣味タグとは？」</a>、<a href={WI_CARD} {...ext}>with「好みカードについて教えて」</a>、<a href={OM_KW} {...ext}>Omiai「「キーワード」について教えてください」</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>社会人サークルを婚活に使うときの規約の確認</h2>
          <div className={bodyCls}>
            <p>
              社会人サークルは、独身の方だけが集まる場とは限りません。「つなげーと」は、利用規約で出会い・交際・恋愛を目的とする利用を禁止し、ガイドラインでは恋活・婚活・合コン・街コンを目的とする募集も認めていません。同社はその理由として、既婚の方や女性の方にも安心して利用してもらえることを挙げています。
            </p>
            <p>
              警察庁の解釈基準では、「同じ趣味の仲間募集」などを掲げるサイトでも、異性交際を求める書き込みを知りながら放置している場合は、届出などの規制がある「インターネット異性紹介事業」に該当することがあるとされています。趣味の募集サイトが恋愛目的の利用を制限している背景には、こうした制度もあると考えられます（当サイトの見方です）。
            </p>
            <p>
              当サイトでは、サークルは趣味や仲間づくりの場として参加し、婚活は独身の方を対象とする場で進めることをおすすめしています。参加前に、規約に恋愛・婚活目的の利用を禁じる定めがないか、入会金・会費・参加費の総額、退会の方法をご確認ください。
            </p>
            <p className={src}>
              出典：つなげーと<a href={TG_RULES} {...ext}>「利用規約」</a>・<a href={TG_GUIDE} {...ext}>「コンテンツ・クオリティ・ガイドライン」</a>・<a href={TG_SAFE} {...ext}>「安心・安全への取り組み」</a>、<a href={NPA} {...ext}>警察庁「インターネット異性紹介事業」の解釈基準（PDF）</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>サークルやネットで知り合って結婚した夫婦の割合</h2>
          <div className={bodyCls}>
            <p>
              国の「第17回出生動向基本調査」（2025年）から、コミュニティに近い知り合い方を抜き出しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>知り合ったきっかけ</th>
                    <th className={th}>過去5年間に結婚した夫婦</th>
                    <th className={th}>恋人・婚約者がいる未婚男性</th>
                    <th className={th}>恋人・婚約者がいる未婚女性</th>
                  </tr>
                </thead>
                <tbody>
                  {statRows.map((r) => (
                    <tr key={r.way} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.way}</td>
                      <td className={td}>{r.couple}</td>
                      <td className={td}>{r.m}</td>
                      <td className={td}>{r.f}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              サークル・クラブ・習いごとで知り合った夫婦は、1982年の調査から一貫して4.6%〜5.8%の範囲にあり、2025年は4.6%でした。ネットで知り合った夫婦は、2021年の11.0%から20.2%に増えています。サークルでの出会いは一定の割合で続いていますが、ネットの4分の1弱です。
            </p>
            <p>
              これは結婚した夫婦などの内訳で、参加した人が結婚できる確率ではありません。また、「ネット」にはアプリのコミュニティ機能以外の出会いも含まれます。
            </p>
            <p className={src}>
              出典：国立社会保障・人口問題研究所<a href={IPSS_URL} {...ext}>「第17回出生動向基本調査」結果の概要 図表2-4・5-3の基礎データ</a>（{CHECKED}確認）。夫婦は初婚どうし、未婚者は18～34歳です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>投資や副業などの勧誘への注意</h2>
          <div className={bodyCls}>
            <p>
              共通の話題で親しくなった相手から、投資や副業に誘われることがあります。消費者庁は2026年6月12日、マッチングアプリで出会った人から「営業の仕事を紹介できる」などと説明され、紹介された者との面談でコンサルティング契約と高額な借入れを勧められたという相談が数多く寄せられているとして、事業者名を公表して注意を呼びかけました。
            </p>
            <p>国民生活センターが相談事例から作成したチェックリストには、次の項目が含まれます。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>早々に、アプリからLINEなどのSNSへの変更を提案される</li>
              <li>暗号資産やFXでもうけている、副業で投資をしていると話す</li>
              <li>「結婚の資金を貯めるために投資しよう」など、結婚と投資を結びつけて誘う</li>
            </ul>
            <p>
              チェックリストに当てはまるだけで詐欺と決まるわけではなく、当てはまらなければ安全というわけでもありません。同センターは、投資を勧められたら相手にかかわらず断るよう案内しています。
            </p>
            <p>
              サークルやイベントでは、人を紹介すると報酬が得られるという、いわゆるマルチ商法の勧誘にもご注意ください。つなげーとは、ネットワークビジネスの会員による利用そのものを禁止しています。連鎖販売取引に当たる契約では、法律で決められた書面を受け取った日から数えて20日以内であれば、クーリング・オフができます（商品の引渡しのほうが後の場合は、その日から数えます）。相談先は消費者ホットライン「188」です。
            </p>
            <p className={src}>
              出典：<a href={CAA} {...ext}>消費者庁の注意喚起（2026年6月12日）</a>、国民生活センター<a href={KOKUSEN_LIST} {...ext}>「マッチングアプリ等で知り合った人に騙されないためのチェックリスト」</a>・<a href={KOKUSEN_MLM} {...ext}>「モノなしマルチ商法」に関する注意喚起</a>、<a href={TOKUSHO} {...ext}>消費者庁 特定商取引法ガイド「連鎖販売取引」</a>、<a href={TG_RULES} {...ext}>つなげーと「利用規約」</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>参加する前の5つの確認点</h2>
          <div className={bodyCls}>
            <p>ここまでの公式情報をもとに、当サイトが整理した確認点です。</p>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>目的</strong>：婚活・出会いの場か、趣味や仲間づくりの場か。規約で恋愛目的の利用を禁じていないか。</li>
              <li><strong>対象</strong>：独身の方に限られるか。年齢、居住地、勤務地の条件に当てはまるか。</li>
              <li><strong>確認方法</strong>：本人確認だけか、独身証明まであるか。必須か任意か。</li>
              <li><strong>総額</strong>：入会金、会費、参加費のほか、キャンセル料や自動更新の有無。</li>
              <li><strong>連絡先の交換</strong>：交換は任意か。福岡ふらっとカフェは任意と案内し、つなげーとは連絡先交換の強制や条件化を禁止しています。</li>
            </ol>
            <p>
              交流の場が自分に合うか分からない場合は、参加費の低い自治体の集まりから始める方法があります。結婚の時期を決めて活動したい方は、オーネットのように、入会時に独身証明書の提出を求める<Link href="/knowledge/kekkonsoudanjo-toha/" className={linkCls}>結婚相談所</Link>もあわせてご検討ください。自治体のマッチングシステムの登録料は<Link href="/knowledge/ai-konkatsu-jichitai/" className={linkCls}>自治体のAI婚活</Link>でご説明しています。
            </p>
            <p className={src}>
              出典：<a href={FUK} {...ext}>福岡ふらっとカフェ</a>、<a href={TG_RULES} {...ext}>つなげーと「利用規約」</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>コミュニティの種類ごとに、参加者のうち交際・結婚に進んだ割合を比べた公的統計</li>
              <li>withの男性向け有料プランの金額</li>
              <li>Pairsの機能がいつから「マイタグ」の名称になったか</li>
              <li>オーネットの「フレンドパーク」の参加費と開催の頻度</li>
              <li>オハナメンバーズクラブの入会金・プラン料金の金額と、公式の「年会費（1,650円／月）」という表記が年額・月額のどちらを指すか</li>
              <li>東京都の交流イベントの、2027年1月以降の日程と条件</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/shumi/" className={pill}>婚活と趣味</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/knowledge/kekkonsoudanjo-toha/" className={pill}>結婚相談所とは</Link>
            <Link href="/knowledge/miai-renai/" className={pill}>お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/knowledge/kojinjouhou/" className={pill}>結婚相談所の個人情報の扱い</Link>
            <Link href="/knowledge/stalker/" className={pill}>婚活で知り合った相手のストーカー被害</Link>
            <Link href="/review/onet/" className={pill}>オーネット</Link>
            <Link href="/review/ibj-matching/" className={pill}>IBJ Matching（婚活パーティー）の口コミ</Link>
            <Link href="/review/ensports/" className={pill}>エンスポーツ</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-08 確認）。
// ・立川市「結婚支援」カテゴリの掲載が「東京都結婚支援事業の紹介」と「立川市結婚支援事業」（結婚新生活支援事業の1ページ）の2区分であること：立川市「結婚支援」「立川市結婚支援事業」「東京都結婚支援事業の紹介」（各カテゴリページ、2026-12-08 確認）
// ・TOKYOふたりSTORY（婚活イベント情報・ライフデザインツール・無料のWEB相談窓口）、TOKYO縁結び（令和6年9月20日開始・独身証明と本人確認書類の提出とオンライン入会面談・対象 18歳以上の独身の男女で都内在住/在勤/在学・登録料11,000円（2年間有効））、交流イベント（申込時に独身証明書などで本人確認）：立川市「東京都結婚支援事業の紹介」（2026年8月25日更新）
// ・立川市結婚新生活支援事業（婚姻届受理時/婚姻日に夫婦ともに39歳以下・1世帯あたり最大30万円・申請期間 令和8年4月1日〜令和9年3月31日（閉庁日除く）・予算額上限で終了・令和8年度予算額13,500,000円・予算残額8,867,000円（令和8年12月1日現在）・申請窓口 企画政策課（市役所2階45番窓口・042-523-2111 内線2688・受付9時〜16時）・婚姻届 令和8年1月1日〜令和9年3月31日・令和7年の所得の合計金額500万円未満（貸与型奨学金の年間返還額を控除可。申請日が4月1日〜6月30日の場合は令和6年）・夫婦ともに立川市に住民登録・3年以上住む意思・講座4種のいずれか（1回目の申請時のみ）・市税滞納なし・新居以外に住宅を所有していない・過去に同種の補助を受けていない・公的な家賃補助を受けていない・対象経費 令和8年4月1日〜令和9年3月31日に支払った住宅購入費（土地除く）/家賃・敷金・礼金・共益費・仲介手数料/引越業者等への支払い/リフォーム費・申請の流れ・地域少子化対策重点推進交付金（令和7年度補正）を活用）：立川市「結婚新生活支援事業（最大30万円を補助します！）」（2026年12月3日更新）
// ・地域少子化対策重点推進交付金を活用した令和8年度の区市町村実施事業に立川市（パパママ学級・立川市結婚新生活支援事業）が掲載されていること：東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）
// ・立川市プレミアム婚姻届（税込1,000円・現金のみ・令和8年度末で販売終了・本庁舎1階の記念写真撮影コーナー（平日9時〜16時に市職員が撮影）・「たちかわの輝く個店」の特典は令和9年3月31日まで）：立川市「立川市プレミアム婚姻届」（2026年11月11日更新）
// ・TOKYO縁結びの累計入会申込数 約42,000人（令和8年11月15日時点）・入会条件・必要書類・登録料11,000円（本登録が完了し活動開始をした日の翌月1日から2年間）・入会の流れ・問い合わせ先：TOKYOふたりSTORY「AIマッチングシステム」。男女比（男性61%・女性39%、令和8年11月15日時点）：同「会員データ」（PDF）
// ・登録料以外の費用なし（月会費・お見合い料・成婚料なし）・完全オンラインで実店舗なし・AI紹介 月最大4名/検索での申込み 月6名まで・専任担当なし・更新時も登録料11,000円・都内在住/在勤/在学でなくなると退会：同「よくあるご質問」
// ・交流イベントの掲載（2026年11月7日（会場 国分寺市泉町）・2026年12月5日「八王子de縁結び」）と東京都×JMIC交流イベント（2026年12月20日「大井競馬場de縁結び」16時〜18時・大井競馬場L-WING4階（品川区）・18歳以上の独身の方（都内在住/在学/在勤）・定員200名程度・参加費1,000円・申込締切12月9日・別途会員登録が必要）：TOKYOふたりSTORY「交流イベント」「東京都×JMIC交流イベント」のイベント予定と各イベントのチラシ（PDF）。12月5日の会場はチラシが画像のため確認できず
// ・お試し結婚相談（令和8年6月8日〜令和9年3月31日・無料・TOKYO縁結び会員・期間中1人1回・全888人・毎月111名先着順・A/Bコース・Aコースは各相談所の入会資格が必要・交際サポートは対象外）：TOKYOふたりSTORY「お試し結婚相談所」
// ・2019〜2025年の婚姻件数・離婚件数・出生数（立川市・東京都・市部）、2025年の婚姻件数・離婚件数（立川市・八王子市・府中市・日野市・小平市・国分寺市・昭島市・国立市・福生市・東大和市・武蔵村山市・東京都市部・東京都）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（13東京都）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年CSV）。減少率・割合・市部26市中の順位は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（立川市・東京都・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat、国籍総数）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・立川市内の相談所（名称・所在地）：当サイトの相談所データベース data-agencies-tokyo.json（Googleマップの公開情報、2026年8月18日取得）。所在地が立川市の相談所は13件で、うち口コミ3件以上で個別ページがある（indexableAgencies の条件）5件のみリンク（評点・口コミ数は掲載しない）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・立川市主催の婚活イベント、市独自の結婚相談窓口、民間結婚相談所の利用助成は、市の「結婚支援」カテゴリでは確認できず（本文に記載）

const CITY = "https://www.city.tachikawa.lg.jp";
const KEKKON_URL = `${CITY}/kurashi/1023799/index.html`;
const CITY_JIGYO_URL = `${CITY}/kurashi/1023799/1023802/index.html`;
const TOKYO_INTRO_URL = `${CITY}/kurashi/1023799/1023801/1023821.html`;
const SHINSEIKATSU_URL = `${CITY}/kurashi/1023799/1023802/1024624.html`;
const PREMIUM_URL = `${CITY}/kurashi/koseki/1006689/1006692.html`;
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_DATA_URL = `${FS}/ai-matching/file/enmusubi_data.pdf`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const KOURYU_URL = `${FS}/kouryu-event/`;
const JMIC_EVENT_URL = `${FS}/kouryu-event/jmic.php`;
const OI_PDF_URL = `${FS}/hachimusubicalendar/assets/pdf/pamphlet_20261220.pdf`;
const KOKUBUNJI_PDF_URL = `${FS}/hachimusubicalendar/assets/pdf/pamphlet_20261108.pdf`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503605";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981469";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（13東京都）から転記（各年・件数）。shibu は東京都の市部（26市）の婚姻件数
const trend = [
  { year: 2019, tachikawa: 997, divorce: 304, birth: 1366, shibu: 18463, tokyo: 86059 },
  { year: 2020, tachikawa: 787, divorce: 300, birth: 1205, shibu: 15903, tokyo: 73931 },
  { year: 2021, tachikawa: 777, divorce: 281, birth: 1181, shibu: 15218, tokyo: 69813 },
  { year: 2022, tachikawa: 800, divorce: 244, birth: 1134, shibu: 15735, tokyo: 75179 },
  { year: 2023, tachikawa: 831, divorce: 261, birth: 1102, shibu: 14640, tokyo: 71774 },
  { year: 2024, tachikawa: 778, divorce: 251, birth: 1087, shibu: 15012, tokyo: 76441 },
  { year: 2025, tachikawa: 820, divorce: 232, birth: 1069, shibu: 15383, tokyo: 79510 },
];

// 同 2025年（立川市と近隣の市・東京都市部・東京都）
const area2025 = [
  { area: "立川市", marriage: 820, divorce: 232 },
  { area: "八王子市", marriage: 1662, divorce: 775 },
  { area: "府中市", marriage: 1068, divorce: 373 },
  { area: "日野市", marriage: 792, divorce: 237 },
  { area: "小平市", marriage: 630, divorce: 215 },
  { area: "国分寺市", marriage: 596, divorce: 134 },
  { area: "昭島市", marriage: 500, divorce: 154 },
  { area: "国立市", marriage: 309, divorce: 88 },
  { area: "福生市", marriage: 277, divorce: 69 },
  { area: "東大和市", marriage: 259, divorce: 132 },
  { area: "武蔵村山市", marriage: 196, divorce: 118 },
  { area: "東京都 市部（26市）", marriage: 15383, divorce: 5503 },
  { area: "東京都", marriage: 79510, divorce: 19817 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", cM: "76.8%", cF: "67.4%", tM: "77.3%", tF: "69.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: "49.3%", cF: "35.6%", tM: "48.9%", tF: "40.1%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: "35.2%", cF: "23.3%", tM: "34.2%", tF: "26.6%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: "30.7%", cF: "18.8%", tM: "28.5%", tF: "22.0%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: "29.2%", cF: "18.2%", tM: "27.7%", tF: "21.0%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 立川市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [3442, 2321, 1869];
const unmarriedFemale = [3063, 1675, 1196];

// 立川市結婚新生活支援事業の予算（市公式ページに掲載された令和8年度予算額と、令和8年12月1日現在の予算残額）
const BUDGET = 13500000;
const BUDGET_LEFT = 8867000;

// 当サイトの相談所データベース（Googleマップの公開情報、2026年8月18日取得）のうち、所在地が立川市で個別ページがあるもの
const DB_TOTAL = 13;
const dbAgencies = [
  { name: "【地域密着型】入倉結婚相談所", town: "富士見町", href: "/agency/地域密着型-入倉結婚相談所-e877/" },
  { name: "婚活サポートＥｃｃｏ(エッコ)", town: "錦町", href: "/agency/婚活サポート-エッコ-65c7/" },
  { name: "結婚相談所ツヴァイ立川店", town: "曙町", href: "/agency/結婚相談所ツヴァイ立川店-469c/" },
  { name: "結婚相談所アリヨンス", town: "西砂町", href: "/agency/結婚相談所アリヨンス-4699/" },
  { name: "結婚相談所パートナーエージェント立川店", town: "柴崎町", href: "/agency/結婚相談所パートナーエージェント立川店-7dce/" },
];

export const metadata: Metadata = {
  title: "立川市の婚活｜新婚補助は夫婦39歳以下で最大30万円、都のTOKYO縁結びは登録料11,000円（2年間）",
  description:
    "立川市の婚活支援を公式情報で整理しています。市の結婚新生活支援事業は夫婦ともに39歳以下で最大30万円、予算残額は8,867,000円（2026年12月1日時点）です。都のTOKYO縁結び（登録料11,000円）と婚姻件数の推移（2019年997件→2025年820件）もまとめています。",
  alternates: { canonical: "/knowledge/tachikawa/" },
};

const faqs = [
  {
    q: "立川市に公的な結婚相談所はありますか？",
    a: "立川市の公式サイトの「結婚支援」カテゴリでは、東京都の結婚支援ポータルサイト「TOKYOふたりSTORY」と、東京都のAIマッチングシステム「TOKYO縁結び」、東京都の交流イベントが紹介されています。TOKYO縁結びは完全オンラインのサービスで、実店舗はありません。入会面談もオンラインで行い、入会後の相談はZoomやメール、電話で受け付けています。立川市が独自に運営する結婚相談窓口は、市の「結婚支援」カテゴリでは確認できませんでした（2026年12月8日時点）。",
  },
  {
    q: "TOKYO縁結びの費用はいくらですか？",
    a: "登録料は11,000円（税込）で、本登録が完了し活動を開始した日の翌月1日から2年間有効です。TOKYOふたりSTORYの「よくあるご質問」では、登録料以外に月会費・お見合い料・成婚料はかからないと案内されています（プロフィール写真の撮影費、提出書類の取得費用、お見合いや交際にかかる費用は自己負担です）。会員期間を更新する場合は、改めて登録料11,000円が必要です。対象は結婚を希望する18歳以上の独身の方で、東京都内に在住・在勤・在学の方です。",
  },
  {
    q: "立川市主催の婚活イベントはありますか？",
    a: "2026年12月8日に当サイトが立川市の公式サイトの「結婚支援」カテゴリを確認したところ、掲載されていたのは東京都の結婚支援事業の紹介と、立川市結婚新生活支援事業の2つで、市が主催する婚活イベントの案内は確認できませんでした。東京都の交流イベントは、2026年11月7日に国分寺市の会場で、12月5日に「八王子de縁結び」が開かれています。東京都×JMICの交流イベントとしては、12月20日（日）に大井競馬場（品川区）で開かれる回が案内されていましたが、12月9日に申込みが締め切られています。",
  },
  {
    q: "立川市の結婚新生活支援補助金はいくらもらえますか？",
    a: "1世帯あたり最大30万円です。2026年1月1日から2027年3月31日までに婚姻届を提出・受理され、婚姻日の年齢が夫婦ともに39歳以下であること、令和7年の所得の合計金額が500万円未満であること（貸与型奨学金の年間返還額は控除可）、夫婦ともに立川市に住民登録をし3年以上住む意思があること、指定の講座や相談を夫婦ともに受けていることなどが条件です。申請期間は2026年4月1日から2027年3月31日までで、予算額の上限に達した時点で終了します。令和8年度の予算額は13,500,000円で、2026年12月1日現在の予算残額は8,867,000円と公表されています。",
  },
  {
    q: "立川市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、立川市の婚姻件数は2019年の997件から2025年は820件となり、6年間で約17.8%減少しました（当サイト算出）。同じ期間の東京都全体の減少率は約7.6%、東京都の市部（26市）の減少率は約16.7%です。2025年の820件は、東京都の26市の中で6番目の件数です（当サイト算出）。",
  },
  {
    q: "立川市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査によると、立川市の25〜39歳の未婚者は男性7,632人、女性5,934人で、男性が女性の約1.3倍です（当サイト算出）。配偶関係「不詳」を除いて算出した男性の未婚率は、30〜49歳の各年代で東京都・全国を上回っており、たとえば40〜44歳は30.7%（東京都28.5%・全国29.1%）でした。女性の未婚率は25〜49歳のすべての年代で東京都を下回り、全国とおおむね同じ水準です。",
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
  headline: "立川市で婚活をする方へ：結婚新生活支援補助金（最大30万円）の予算残額、東京都のTOKYO縁結びと交流イベント、婚姻件数と未婚率",
  description:
    "立川市結婚新生活支援事業の条件と予算残額、立川市が紹介している東京都のTOKYO縁結び・交流イベント・お試し結婚相談、立川市プレミアム婚姻届、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/tachikawa/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "立川市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/tachikawa/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);
const yen = (v: number) => v.toLocaleString("ja-JP");

export default function KnowledgeTachikawa() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const tachikawaDrop = pct(first.tachikawa, last.tachikawa);
  const tokyoDrop = pct(first.tokyo, last.tokyo);
  const shibuDrop = pct(first.shibu, last.shibu);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  const budgetUsed = BUDGET - BUDGET_LEFT;
  const budgetUsedPct = ((budgetUsed / BUDGET) * 100).toFixed(1);
  const maxHouseholds = Math.floor(BUDGET_LEFT / 300000);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "立川市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          立川市で婚活をする方へ：結婚新生活支援補助金（最大30万円）の予算残額、東京都のTOKYO縁結びと交流イベント、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月8日（立川市の「結婚支援」カテゴリの各ページ・プレミアム婚姻届のページ、TOKYOふたりSTORYのAIマッチングシステム・よくあるご質問・会員データ・交流イベント・お試し結婚相談のページは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />立川市の結婚支援は、新婚世帯への最大30万円の補助と、東京都の「TOKYO縁結び」の紹介が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>立川市は<strong>結婚新生活支援事業（夫婦ともに39歳以下・1世帯あたり最大30万円）</strong>を実施しています。申請期間は2027年3月31日までで、<strong>令和8年度予算13,500,000円のうち残額は8,867,000円（2026年12月1日現在）</strong>と市のページで公表されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>お相手探しについては、市の公式サイトで東京都のAIマッチングシステム<strong>「TOKYO縁結び」（登録料11,000円・2年間有効、月会費・成婚料なし）</strong>が紹介されています。完全オンラインのサービスで、立川市内に窓口はありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>立川市が主催する婚活イベントや市独自の結婚相談窓口は、市の「結婚支援」カテゴリでは確認できませんでした（2026年12月8日時点）。東京都の交流イベントは、2026年11月7日に国分寺市の会場で、12月5日に「八王子de縁結び」が開かれています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>立川市の婚姻件数は2019年の<strong>{first.tachikawa}件から2025年は{last.tachikawa}件</strong>（約{tachikawaDrop}%減）で、東京都全体（約{tokyoDrop}%減）より減り方が大きくなっています。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">立川市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              立川市では、政策財務部 企画政策課が結婚新生活支援事業を担当しています。市の公式サイトの「結婚支援」カテゴリと、東京都の結婚支援ポータルサイト「TOKYOふたりSTORY」を当サイトで2026年12月8日に確認し、立川市在住の方が利用できる主な支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用・補助額</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHINSEIKATSU_URL} {...ext}>立川市結婚新生活支援事業</a><br />立川市</td><td className={td}>新婚世帯の住宅購入費・家賃等・引越費用・リフォーム費を補助</td><td className={td}>1世帯あたり最大30万円</td><td className={td}>婚姻日に夫婦ともに39歳以下、令和7年の所得の合計金額500万円未満、3年以上住む意思、講座等の受講など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={ENMUSUBI_URL} {...ext}>TOKYO縁結び（AIマッチングシステム）</a><br />東京都</td><td className={td}>価値観診断テストをもとにAIがお相手を紹介。希望条件での検索も可能</td><td className={td}>登録料11,000円（2年間有効）。月会費・お見合い料・成婚料なし</td><td className={td}>結婚を希望する18歳以上の独身の方で、都内に在住・在勤・在学の方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KOURYU_URL} {...ext}>交流イベント</a><br />東京都（JMICとの共催の回あり）</td><td className={td}>アクティビティや趣味などを通じた交流イベント</td><td className={td}>回により異なる（12月20日の回は1,000円）</td><td className={td}>18歳以上の独身の方で都内在住・在学・在勤。会員登録と本人確認書類・独身証明書の提出が必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={OTAMESHI_URL} {...ext}>お試し結婚相談</a><br />東京都・JMIC加盟の結婚相談所</td><td className={td}>民間の結婚相談所で婚活相談・プロフィール作成・無料お見合い（1回）を体験</td><td className={td}>無料</td><td className={td}>TOKYO縁結びの会員。期間中1人1回・全888人（毎月111名・先着順）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={`${FS}/soudan/`} {...ext}>TOKYOふたりSTORY WEB相談</a><br />東京都</td><td className={td}>婚活や結婚に関する悩みの相談（お相手の紹介は行わない）</td><td className={td}>無料</td><td className={td}>WEB・電話で受付</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2026年12月8日時点で、立川市の公式サイトの「結婚支援」カテゴリは「東京都結婚支援事業の紹介」と「立川市結婚支援事業」の2つに分かれており、市の事業として掲載されているのは結婚新生活支援事業の1ページです。市が主催する婚活イベント、市独自の結婚相談窓口、民間の結婚相談所の入会費用を助成する制度は、このカテゴリでは確認できませんでした（2026年12月8日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KEKKON_URL} {...ext}>立川市「結婚支援」</a>・<a href={CITY_JIGYO_URL} {...ext}>「立川市結婚支援事業」</a>・<a href={TOKYO_INTRO_URL} {...ext}>「東京都結婚支援事業の紹介」（2026年8月25日更新）</a>・<a href={SHINSEIKATSU_URL} {...ext}>「結婚新生活支援事業（最大30万円を補助します！）」（2026年12月3日更新）</a>・<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={KOURYU_URL} {...ext}>「交流イベント」</a>・<a href={OTAMESHI_URL} {...ext}>「お試し結婚相談所」</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">立川市結婚新生活支援事業（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（令和8年度）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象世帯（主な要件）</td><td className={td}>2026年1月1日〜2027年3月31日に婚姻届を提出し受理された夫婦／婚姻日の年齢が夫婦ともに39歳以下／令和7年（1月1日〜12月31日）の所得の合計金額が500万円未満（貸与型奨学金を返還している場合は年間返還額を控除可）／新生活の拠点となる立川市の住所に夫婦ともに住民登録／3年以上立川市に住む意思がある／夫婦のいずれも市税の滞納がない／夫婦とも新居以外に住宅を所有していない／過去に結婚新生活支援事業や同種の補助を受けていない／生活保護の住宅扶助など公的制度による家賃補助を受けていない、など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座・相談（夫婦ともに、1回目の申請時のみ）</td><td className={td}>ライフデザイン支援講座、プレコンセプションケアに関する講座、医療機関への妊娠及び出産に関する相談、共家事・共育てに関する講座のいずれか</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>2026年4月1日〜2027年3月31日に支払った、住宅の購入費（土地の購入費は除く）、賃貸住宅の家賃・敷金・礼金・共益費・仲介手数料、引越業者等への支払い、住宅のリフォーム費</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助の上限</td><td className={td}>1世帯あたり最大30万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間・申請先</td><td className={td}>2026年4月1日〜2027年3月31日（閉庁日を除く）。予算額の上限に達した時点で終了。企画政策課（市役所2階45番窓口、042-523-2111 内線2688、受付9時〜16時）へ直接または郵送で提出</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>予算</td><td className={td}>令和8年度予算額 {yen(BUDGET)}円、予算残額 {yen(BUDGET_LEFT)}円（2026年12月1日現在）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              立川市のページでは予算残額が公表されており、2026年12月1日現在で予算額の約{budgetUsedPct}%にあたる{yen(budgetUsed)}円が使われ、{yen(BUDGET_LEFT)}円が残っています（当サイト算出）。残額を上限の30万円で割ると約{maxHouseholds}世帯分です（当サイト算出。実際の交付額は世帯ごとに異なるため目安です）。市は申請が予算額の上限に達した時点で受付を終了するとしており、事前の相談を呼びかけています。
            </p>
            <p>
              所得の基準は、申請日が4月1日〜6月30日の場合は令和6年の所得で判定されます。立川市の事業は、国の地域少子化対策重点推進交付金（令和7年度補正）を受けて実施されており、東京都福祉局が公表している令和8年度の区市町村実施事業にも「立川市結婚新生活支援事業」が掲載されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>立川市「結婚新生活支援事業（最大30万円を補助します！）」（2026年12月3日更新）</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）</a>（いずれも2026年12月8日確認）。予算の執行率と世帯数の目安は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東京都のAIマッチングシステム「TOKYO縁結び」の費用と入会の流れ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              TOKYO縁結びは、東京都が令和6年（2024年）9月20日に開始したAIマッチングシステムです。TOKYOふたりSTORYのページでは、累計入会申込数を約42,000人（令和8年11月15日時点）と公表しています。同時点の会員データでは、男女比は男性61%・女性39%です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録料（税込）</td><td className={td}>11,000円。本登録が完了し活動を開始した日の翌月1日から2年間。更新時も11,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>その他の費用</td><td className={td}>月会費・お見合い料・成婚料はかからない。プロフィール写真の撮影費、提出書類の取得費用、お見合いや交際にかかる費用は自己負担</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会条件</td><td className={td}>結婚を希望する18歳以上の独身の方で、東京都内に在住・在勤・在学の方。インターネットに接続できるスマートフォンやパソコンを持ち、自分で操作できること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>必要書類</td><td className={td}>写真付き本人確認書類、独身証明書（本籍のある区市町村で取得）、年収を確認できる書類（源泉徴収票など）、プロフィール掲載用写真、誓約書</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会の流れ</td><td className={td}>登録フォームから申込み → マイページ開設（約24時間以内）→ マイページから予約してオンラインで入会面談 → プロフィール入力・書類のアップロード・登録料の支払いで活動開始</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お相手探し</td><td className={td}>AIからの紹介が月最大4名、検索サービスでの申込みが月6名まで。専任の担当者はつかず、相談は事務局がオンライン・メール・電話で対応</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              TOKYO縁結びには実店舗がなく、立川市内で対面の手続きを行う場所はありません。入会前の不安や家族からの相談は、TOKYOふたりSTORYのWEB相談（無料・WEBまたは電話）で受け付けています。都内に在勤・在学している方も登録できるため、立川市から都心へ通勤している方や、近隣の市から立川市へ通勤している方も対象になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={ENMUSUBI_DATA_URL} {...ext}>「会員データ」（PDF、令和8年11月15日時点）</a>・<a href={TOKYO_INTRO_URL} {...ext}>立川市「東京都結婚支援事業の紹介」（2026年8月25日更新）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東京都の交流イベントとお試し結婚相談（2026年12月時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              2026年12月8日時点でTOKYOふたりSTORYの交流イベントのページに掲載されていたのは、2026年11月7日（土）に国分寺市泉町の会場で開かれた回と、12月5日（土）の「八王子de縁結び」の2件で、いずれも開催済みです。立川市内で開かれる回は、同日時点の掲載にはありませんでした。東京都と一般社団法人日本結婚相手紹介サービス協議会（JMIC）が共催する次の回も案内されていましたが、12月9日に申込みが締め切られ、開催日を過ぎています。今後の回の参考としてご覧ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>大井競馬場de縁結び</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2026年12月20日（日）16時〜18時（受付開始15時30分）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>大井競馬場 L-WING（エルウイング）4階（品川区勝島2丁目1-2、東京モノレール「大井競馬場前駅」から徒歩約2分）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象・定員</td><td className={td}>18歳以上の独身の方（都内在住・在学・在勤）、200名程度（男女各100名程度）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費</td><td className={td}>1,000円（QR決済可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み</td><td className={td}>締切は2026年12月9日（水）。締切日までに本人確認書類の提出と事務局による会員登録の承認が必要</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              また、東京都は「お試し結婚相談」として、JMICに加盟する結婚相談所での婚活相談・プロフィール作成・無料お見合い（1回）を無料で体験できる事業を、2026年6月8日から2027年3月31日まで実施しています。対象はTOKYO縁結びの会員で、期間中1人1回、全888人（毎月111名・先着順）です。無料お見合いまで体験できるAコースは各結婚相談所の入会資格を満たす必要があり、お見合い後の交際のサポートは対象外です。民間の結婚相談所の利用を検討している方は、入会前の比較に利用できます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOURYU_URL} {...ext}>TOKYOふたりSTORY「交流イベント」</a>・<a href={JMIC_EVENT_URL} {...ext}>「東京都×JMIC交流イベント」</a>・<a href={OI_PDF_URL} {...ext}>「大井競馬場de縁結び」チラシ（PDF）</a>・<a href={KOKUBUNJI_PDF_URL} {...ext}>2026年11月7日開催回のチラシ（PDF）</a>・<a href={OTAMESHI_URL} {...ext}>「お試し結婚相談所」</a>（いずれも2026年12月8日確認）。12月5日の「八王子de縁結び」の会場は、チラシが画像のため当サイトでは確認できませんでした。今後の開催予定は、TOKYOふたりSTORYで最新の情報をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">立川市プレミアム婚姻届（令和8年度末で販売終了）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              立川市は、プラチナ箔のデザインで複写式の「立川市プレミアム婚姻届」を税込1,000円（現金のみ）で販売しています。販売店はホテル日航立川 東京、アニヴェルセル立川、セブンイレブン立川市役所店などです。市役所本庁舎1階には記念写真撮影コーナーがあり、希望すれば平日9時〜16時に市職員が撮影します（スマートフォン等のカメラを持参）。プレミアム婚姻届を提出して記念写真を撮影した方は、「たちかわの輝く個店」の特典を利用できます。
            </p>
            <p>
              市のページでは、プレミアム婚姻届は令和8年度末（2027年3月末）で販売を終了し、記念写真撮影コーナーと市職員による撮影も終了すると案内されています。特典の利用も2027年3月31日までです。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREMIUM_URL} {...ext}>立川市「立川市プレミアム婚姻届」（2026年11月11日更新）</a>（2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">立川市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、立川市の婚姻件数・離婚件数・出生数と、東京都の市部（26市）・東京都全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>立川市 婚姻件数</th><th className={th}>立川市 離婚件数</th><th className={th}>立川市 出生数</th><th className={th}>東京都 市部 婚姻件数</th><th className={th}>東京都 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.tachikawa}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.shibu.toLocaleString("ja-JP")}件</td><td className={td}>{t.tokyo.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              立川市の婚姻件数は6年間で{first.tachikawa - last.tachikawa}件、約{tachikawaDrop}%減少しました。東京都全体の減少率（約{tokyoDrop}%）を大きく上回り、東京都の市部（約{shibuDrop}%）とほぼ同じ水準です（当サイト算出）。2020年に787件へ減った後は、2023年の831件、2024年の778件、2025年の820件と、おおむね800件前後で推移しています。2025年の{last.tachikawa}件は、1か月あたり約{(last.tachikawa / 12).toFixed(0)}件に相当します。出生数は2019年の1,366人から2025年は1,069人に減少しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {area2025.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF]"><td className={td}>{a.area}</td><td className={td}>{a.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{a.divorce.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の立川市の婚姻件数は東京都の市部の約{((last.tachikawa / last.shibu) * 100).toFixed(1)}%で、26市の中では八王子市・町田市・調布市・府中市・三鷹市に次いで6番目の件数です（当サイト算出）。近隣の日野市（792件）・小平市（630件）・国分寺市（596件）・昭島市（500件）と比べると、立川市の件数が最も多くなっています。婚姻件数は年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（13東京都）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月8日確認）。減少率・割合・26市中の順位・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">立川市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>立川市 男性</th><th className={th}>立川市 女性</th><th className={th}>東京都 男性</th><th className={th}>東京都 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.cM}</td><td className={td}>{c.cF}</td><td className={td}>{c.tM}</td><td className={td}>{c.tF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。立川市の男性の未婚率は、30〜49歳の各年代で東京都・全国を上回っており、40〜44歳では30.7%（東京都28.5%・全国29.1%）でした。一方、女性の未婚率は25〜49歳のすべての年代で東京都を下回り、30〜34歳は35.6%（東京都40.1%・全国35.2%）と、全国とおおむね同じ水準です。
            </p>
            <p>
              未婚者の人数で見ると、立川市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。国勢調査は常住地による集計のため、通勤・通学先を含めた出会いの範囲とは一致しません。TOKYO縁結びは都内に在住・在勤・在学の方が登録できる都単位の仕組みのため、市内だけでなく都内全体の会員からお相手を探せる点が特徴です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月8日確認）。未婚率と人数の合計・倍率は当サイトが算出したものです。未婚者の男女差は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>でも整理しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>TOKYO縁結び（東京都）</td><td className={td}>登録料11,000円（2年間）。月会費・お見合い料・成婚料なし</td><td className={td}>AIによる紹介（月最大4名）・検索での申込み（月6名まで）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お試し結婚相談（東京都）</td><td className={td}>無料（TOKYO縁結びの会員が対象・期間中1回）</td><td className={td}>JMIC加盟の結婚相談所での無料お見合い（1回、Aコース）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、登録料のみで利用できるTOKYO縁結びが選択肢になります。登録料11,000円を1年あたりに換算すると5,500円です（当サイト算出）。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所が選択肢です。2026年12月8日時点で、立川市には民間の結婚相談所の入会費用を助成する制度は確認できなかったため、民間を利用する場合の費用は全額自己負担となる前提で比較するのが目安です。
            </p>
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月18日に取得）では、所在地が立川市の相談所を{DB_TOTAL}件収録しています。このうち個別ページを設けている{dbAgencies.length}件を以下に掲載します。残りの{DB_TOTAL - dbAgencies.length}件はGoogleマップの掲載情報が少ないため、個別ページを設けていません。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {dbAgencies.map((a) => (
                <li key={a.href}><Link href={a.href} className="underline">{a.name}</Link><span className="text-[#2C2C2C]/55">（立川市{a.town}）</span></li>
              ))}
            </ul>
            <p>
              掲載順は推奨順ではありません。料金・面談場所・営業状況は変わる可能性があるため、各社の公式サイトで最新の情報をご確認ください。都内のほかの結婚相談所は<Link href="/area/tokyo/" className="underline">東京の結婚相談所一覧</Link>で探すことができます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。TOKYO縁結びの費用は、<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>「よくあるご質問」</a>で2026年12月8日に確認した内容です。相談所名と所在地は当サイトの相談所データベース（Googleマップの公開情報、2026年8月18日取得）によります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/hachioji/" className={pill}>八王子市の婚活</Link>
            <Link href="/knowledge/kichijoji/" className={pill}>吉祥寺（武蔵野市）の結婚相談・婚活支援</Link>
            <Link href="/knowledge/nakano/" className={pill}>中野区の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/setagaya/" className={pill}>世田谷区の結婚相談・婚活支援</Link>
            <Link href="/knowledge/suginami/" className={pill}>杉並区の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援（TOKYO縁結び・恋たまなど）</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/kumagaya/" className={pill}>熊谷市の婚活支援</Link>
            <Link href="/knowledge/odawara/" className={pill}>小田原市の婚活支援</Link>
            <Link href="/knowledge/narita/" className={pill}>成田市の婚活支援</Link>
            <Link href="/knowledge/kawagoe/" className={pill}>川越市の婚活支援</Link>
            <Link href="/knowledge/machida/" className={pill}>町田市の婚活支援</Link>
            <Link href="/knowledge/okazaki/" className={pill}>岡崎市の婚活支援</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の流れ</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

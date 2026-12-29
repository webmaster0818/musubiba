import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-04 確認）。
// ・TOKYO縁結び（東京都のAIマッチングシステム）の入会条件（結婚を希望する18歳以上の独身の方・都内在住/在勤/在学）・登録料11,000円（活動開始日の翌月1日から2年間）・累計入会申込数約42,000人（令和8年11月15日時点）：TOKYOふたりSTORY「AIマッチングシステム」。更新時も登録料11,000円・都内在住/在勤/在学でなくなると退会：同「よくあるご質問」
// ・恋たま（SAITAMA出会いサポートセンター）は「埼玉県の公的な結婚支援サービス」・利用登録料（2年間・税込）一般16,000円、住所地の市町村や勤務先企業等が会員の場合11,000円・20歳以上の独身男女・県内在住/在勤または近い将来埼玉県への移住を考えている方・2018年10月開設から成婚退会771組・20代限定の利用登録料無料キャンペーン：恋たま公式トップ・「入会金・条件」
// ・いばらき出会いサポートセンター（であイバ）の入会条件（県内在住/在勤、親が県内在住、移住に関心がある方、それ以外の方は登録料22,000円）・入会登録料11,000円または22,000円・3年間有効・会員数3,644人・新システム（2021年4月1日〜）の成婚者数359組：同センター公式「新システムの特徴」・トップページ。平成18年6月に茨城県と（社）茨城県労働者福祉協議会が共同開設、本部は水戸市（県三の丸庁舎）、地区センターは牛久市：同「茨城県の結婚支援体制」。利用規約・入会条件に年齢の定めの記載は確認できなかった：同「マッチングシステム利用規約」（PDF）
// ・とちぎ結婚支援センター（とちぎ未来クラブ〈会長 栃木県知事〉が設置）のマッチング会員の条件（20歳以上の独身男女・県内在住/在勤、または結婚後に本県へ居住できる方）・入会登録料10,000円・登録期間2年間・宇都宮/小山/那須塩原などの拠点：栃木県「とちぎ結婚支援センター登録会員募集中！」（2024年3月31日更新）。「栃木県運営」の表記・女性20〜30代の登録料無料キャンペーン（更新も含む）・成婚報告400組記念式典のお知らせ（2026年11月11日）：とちぎ結婚支援センター公式サイト
// ・群馬県の「出会い・結婚」ページに掲載されている県事業は、ぐんま赤い糸プロジェクト（あいぷろ・出会いイベント）、ぐんま結婚応援パスポート（コンパス）など。会員登録制のマッチング事業の案内は確認できなかった：ぐんまスマイルライフ「出会い・結婚」。東京都との結婚支援の広報連携：同「東京都との結婚支援に係る相互連携について」（2026年10月23日）
// ・神奈川県「恋カナ！プロジェクト」の内容（県の婚活イベント、市町村の結婚支援情報、マッチングアプリ事業、結婚祝い金、コンシェルジュ事業）。会員登録制のマッチング事業の案内は確認できなかった：恋カナ！サイト。マッチングアプリ事業は認証を受けた6アプリの安全対策の紹介：同「マッチングアプリ事業」。結婚祝い金（成婚レポートのみ3万円、成婚レポート＋顔写真8万円、令和5年度以降のイベントを通じた成婚が対象）：同「結婚祝い金について」。第6回イベントの参加対象（県内在住の27歳以上38歳以下）・参加費1,500円：神奈川県 記者発表資料（2026年9月4日）
// ・千葉県の令和8年度の県実施事業（ライフデザインセミナー、千葉県広域連携婚活支援事業〈モデル的な官製婚活〉、結婚支援コンシェルジュ、「ちば部」など）、県内30市町村の新婚世帯向け補助、会員登録制のマッチング事業の記載がないこと：千葉県「地域少子化対策重点推進交付金の活用について」（2026年9月24日更新）。メタバース婚活「ちばメタ婚」（令和8年1月18日開催・県内在住/在勤の20代30代・参加費1,000円）：千葉県 報道発表
// ・都県別の婚姻件数（2019年・2024年・2025年、届出時の夫の住所による）：厚生労働省「令和7年 人口動態統計（確定数）」上巻 婚姻 第9.1表 都道府県別にみた年次別婚姻件数（e-Stat、2026年9月30日公開、CSV）。関東計・全国に占める割合・増減・増減率は当サイト算出
// ・当サイトの相談所データベースの掲載件数：data-agencies-tokyo.json 304件（2026年8月18日取得）、kanagawa 143件（同8月20日）、saitama 93件（同9月2日）、chiba 105件（同9月2日）。市区町村別の件数は所在地から当サイトが集計。茨城・栃木・群馬はデータベースの対象外
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ※ASPの計測リンクは使用・確認していない。

const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const TOKYO_URL = `${FS}/ai-matching/`;
const TOKYO_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const KOITAMA_URL = "https://koitama.jp/";
const KOITAMA_TERM_URL = "https://koitama.jp/term/";
const IB = "https://www.ibccnet.com";
const IB_TOP_URL = `${IB}/`;
const IB_SYSTEM_URL = `${IB}/new-system/`;
const IB_SERVICE_URL = `${IB}/about/service.html`;
const IB_TERMS_URL = `${IB}/new-system/img/share/terms.pdf`;
const TOCHIGI_PREF_URL = "https://www.pref.tochigi.lg.jp/a03/kekkonsien-center.html";
const TOCHIGI_MSC_URL = "https://www.msc-tochigi.jp/";
const GUNMA_URL = "https://smilelife.pref.gunma.jp/encounter/";
const GUNMA_TOKYO_URL = "https://smilelife.pref.gunma.jp/news/27733/";
const KANA = "https://www.pref.kanagawa.jp/osirase/0214/koikana";
const KANA_URL = `${KANA}/index.html`;
const KANA_APP_URL = `${KANA}/match-apps/`;
const KANA_OIWAI_URL = `${KANA}/oiwaikin/index.html`;
const KANA_PRESS_URL = "https://www.pref.kanagawa.jp/docs/t7e/prs/r9953220.html";
const CHIBA_KOUFU_URL = "https://www.pref.chiba.lg.jp/kosodate/syousikakouhukin.html";
const CHIBA_META_URL = "https://www.pref.chiba.lg.jp/kosodate/press/2025/03metakon2025.html";
const ESTAT_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040503694&fileKind=1";

// 公的な結婚支援（2026年12月4日に各都県・各センターの公式サイトで確認）
const publicSupport = [
  {
    pref: "東京都",
    name: "TOKYO縁結び（AIマッチングシステム）",
    type: "会員登録制のマッチング",
    fee: "11,000円",
    term: "2年間（更新時も11,000円）",
    age: "18歳以上",
    who: "都内在住・在勤・在学",
    url: TOKYO_URL,
  },
  {
    pref: "埼玉県",
    name: "恋たま（SAITAMA出会いサポートセンター）",
    type: "会員登録制のマッチング",
    fee: "16,000円（住所地の市町村や勤務先企業等が会員の場合11,000円）",
    term: "2年間",
    age: "20歳以上",
    who: "県内在住・在勤、または近い将来埼玉県への移住を考えている方",
    url: KOITAMA_URL,
  },
  {
    pref: "茨城県",
    name: "いばらき出会いサポートセンター（であイバ）",
    type: "会員登録制のマッチング",
    fee: "11,000円（県内在住・在勤等の条件に当てはまらない方は22,000円）",
    term: "3年間",
    age: "記載は確認できませんでした",
    who: "県内在住・在勤、親が県内在住、茨城県への移住に関心がある方など",
    url: IB_SYSTEM_URL,
  },
  {
    pref: "栃木県",
    name: "とちぎ結婚支援センター",
    type: "会員登録制のマッチング",
    fee: "10,000円（女性20〜30代は無料キャンペーン実施中）",
    term: "2年間",
    age: "20歳以上",
    who: "県内在住・在勤、または結婚後に栃木県へ居住できる方",
    url: TOCHIGI_PREF_URL,
  },
  {
    pref: "群馬県",
    name: "ぐんま赤い糸プロジェクト（あいぷろ）",
    type: "出会いイベントの情報発信（県のマッチング事業は確認できませんでした）",
    fee: "イベントごとの参加費（個人負担）",
    term: "—",
    age: "イベントごとに異なる",
    who: "イベントごとに異なる",
    url: GUNMA_URL,
  },
  {
    pref: "神奈川県",
    name: "恋カナ！プロジェクト",
    type: "県主催の婚活イベントなど（県のマッチング事業は確認できませんでした）",
    fee: "イベントごとの参加費（例：第6回 1,500円）",
    term: "—",
    age: "イベントごとに異なる（例：第6回 27〜38歳）",
    who: "イベントごとに異なる（例：第6回 県内在住）",
    url: KANA_URL,
  },
  {
    pref: "千葉県",
    name: "千葉県広域連携婚活支援事業・「ちば部」など",
    type: "モデル的な婚活イベント・若者の仲間づくり（県のマッチング事業は確認できませんでした）",
    fee: "事業ごとに異なる（例：令和8年1月の「ちばメタ婚」1,000円）",
    term: "—",
    age: "事業ごとに異なる",
    who: "事業ごとに異なる",
    url: CHIBA_KOUFU_URL,
  },
];

// 厚生労働省「令和7年 人口動態統計（確定数）」上巻 第9.1表。届出時の夫の住所による。増減は当サイト算出
const marriages = [
  { pref: "東京都", y2025: "79,510", y2024: "76,441", chg: "+3,069（+4.0%）", y2019: "86,059", chg19: "−6,549（−7.6%）", share: "40.9%" },
  { pref: "神奈川県", y2025: "40,263", y2024: "39,586", chg: "+677（+1.7%）", y2019: "45,922", chg19: "−5,659（−12.3%）", share: "20.7%" },
  { pref: "埼玉県", y2025: "28,316", y2024: "28,250", chg: "+66（+0.2%）", y2019: "33,671", chg19: "−5,355（−15.9%）", share: "14.6%" },
  { pref: "千葉県", y2025: "24,539", y2024: "24,093", chg: "+446（+1.9%）", y2019: "28,649", chg19: "−4,110（−14.3%）", share: "12.6%" },
  { pref: "茨城県", y2025: "9,235", y2024: "9,414", chg: "−179（−1.9%）", y2019: "12,270", chg19: "−3,035（−24.7%）", share: "4.7%" },
  { pref: "栃木県", y2025: "6,463", y2024: "6,537", chg: "−74（−1.1%）", y2019: "8,572", chg19: "−2,109（−24.6%）", share: "3.3%" },
  { pref: "群馬県", y2025: "6,185", y2024: "6,246", chg: "−61（−1.0%）", y2019: "8,238", chg19: "−2,053（−24.9%）", share: "3.2%" },
];

// 当サイトの相談所データベース（Googleマップの公開情報）。市区町村別は所在地から当サイト集計
const db = [
  { pref: "東京都", count: "304件", date: "2026年8月18日", top: "中央区48件・渋谷区45件・新宿区43件・豊島区30件・港区26件・品川区26件", href: "/area/tokyo/", label: "東京の結婚相談所一覧" },
  { pref: "神奈川県", count: "143件", date: "2026年8月20日", top: "横浜市56件・藤沢市26件・川崎市19件・相模原市14件・海老名市7件・小田原市7件", href: "/area/yokohama/", label: "横浜・神奈川の結婚相談所一覧" },
  { pref: "千葉県", count: "105件", date: "2026年9月2日", top: "船橋市29件・千葉市21件・柏市20件・松戸市8件・市川市8件", href: "/area/chiba/", label: "千葉県の結婚相談所一覧" },
  { pref: "埼玉県", count: "93件", date: "2026年9月2日", top: "さいたま市45件・川口市17件・川越市12件", href: "/area/saitama/", label: "埼玉の結婚相談所一覧" },
  { pref: "茨城県", count: "掲載なし", date: "—", top: "データベースの対象外", href: "", label: "" },
  { pref: "栃木県", count: "掲載なし", date: "—", top: "データベースの対象外", href: "", label: "" },
  { pref: "群馬県", count: "掲載なし", date: "—", top: "データベースの対象外", href: "", label: "" },
];

// 関東内の既存ページ（ハブ）
const hub = [
  {
    pref: "東京都",
    links: [
      { href: "/area/tokyo/", name: "東京の結婚相談所一覧（304件）" },
      { href: "/knowledge/setagaya/", name: "世田谷区" },
      { href: "/knowledge/ota/", name: "大田区" },
      { href: "/knowledge/suginami/", name: "杉並区" },
      { href: "/knowledge/nakano/", name: "中野区" },
      { href: "/knowledge/jiyugaoka/", name: "自由が丘（目黒区）" },
      { href: "/knowledge/ueno/", name: "上野（台東区）" },
      { href: "/knowledge/akihabara/", name: "秋葉原（千代田区）" },
      { href: "/knowledge/kitasenju/", name: "北千住（足立区）" },
      { href: "/knowledge/kichijoji/", name: "吉祥寺（武蔵野市）" },
    ],
  },
  { pref: "神奈川県", links: [{ href: "/area/yokohama/", name: "横浜・神奈川の結婚相談所一覧（143件）" }] },
  { pref: "埼玉県", links: [{ href: "/area/saitama/", name: "埼玉の結婚相談所一覧（93件）" }] },
  {
    pref: "千葉県",
    links: [
      { href: "/area/chiba/", name: "千葉県の結婚相談所一覧（105件）" },
      { href: "/knowledge/chiba-station/", name: "千葉駅（千葉市中央区）" },
      { href: "/knowledge/sakura/", name: "佐倉市" },
      { href: "/knowledge/asahi/", name: "旭市" },
    ],
  },
  {
    pref: "茨城県",
    links: [
      { href: "/knowledge/deaiba/", name: "であイバ（いばらき出会いサポートセンター）" },
      { href: "/knowledge/mito/", name: "水戸市" },
      { href: "/knowledge/tsukuba/", name: "つくば市" },
    ],
  },
  { pref: "栃木県", links: [{ href: "/knowledge/tochigi/", name: "栃木県（とちぎ結婚支援センター）" }] },
  {
    pref: "群馬県",
    links: [
      { href: "/knowledge/gunma/", name: "群馬県（あいぷろ・市町村の結婚相談）" },
      { href: "/knowledge/maebashi/", name: "前橋市" },
      { href: "/knowledge/takasaki/", name: "高崎市" },
    ],
  },
];

export const metadata: Metadata = {
  title: "関東の結婚相談所の探し方｜1都6県の公的な結婚支援センター比較、都県別の婚姻件数と当サイト掲載645件の内訳",
  description:
    "関東1都6県で結婚相談所を探す方向けに、TOKYO縁結び・恋たま・であイバ・とちぎ結婚支援センターの登録料と対象年齢、神奈川・千葉・群馬の県事業の状況、2025年の都県別婚姻件数、当サイト掲載645件の都県別内訳を公式情報で整理しています。",
  alternates: { canonical: "/knowledge/kanto/" },
};

const faqs = [
  {
    q: "関東で、県や都が運営する結婚相談所（マッチング）はどこにありますか？",
    a: "2026年12月4日に当サイトが各都県・各センターの公式サイトを確認した範囲では、会員登録制のマッチング事業があるのは東京都（TOKYO縁結び）、埼玉県（恋たま）、茨城県（いばらき出会いサポートセンター）、栃木県（とちぎ結婚支援センター）の4都県です。神奈川県・千葉県・群馬県では、県の婚活イベントや情報発信の事業は案内されていますが、県が運営する会員登録制のマッチング事業は確認できませんでした。",
  },
  {
    q: "関東の公的な結婚支援センターの登録料はいくらですか？",
    a: "TOKYO縁結びは11,000円（2年間）、恋たまは16,000円（2年間・住所地の市町村や勤務先企業等が会員の場合は11,000円）、いばらき出会いサポートセンターは11,000円（3年間・県内在住や在勤などの条件に当てはまらない方は22,000円）、とちぎ結婚支援センターは10,000円（2年間）です。1年あたりに換算すると約3,667円〜8,000円です（当サイト算出）。恋たまは20代限定、とちぎ結婚支援センターは女性20〜30代を対象に登録料無料のキャンペーンを案内しています。条件と期間は各公式サイトでご確認ください。",
  },
  {
    q: "東京都に住んでいて、埼玉県や茨城県のセンターにも登録できますか？",
    a: "各センターの入会条件では、恋たまは埼玉県内に在住・在勤または近い将来埼玉県への移住を考えている方、とちぎ結婚支援センターは栃木県内に在住・在勤または結婚後に栃木県へ居住できる方を対象としています。いばらき出会いサポートセンターは、県内在住・在勤や移住に関心がある方などの条件に当てはまらない方も、登録料22,000円で入会を受け付けています。勤務地や移住の予定によって登録できるセンターが変わるため、各センターに確認することをおすすめします。",
  },
  {
    q: "関東では年間何組が結婚していますか？",
    a: "厚生労働省の人口動態統計（2025年確定数）によると、関東1都6県の婚姻件数の合計は194,511件で、全国（489,158件）の約39.8%にあたります。2024年の190,567件より3,944件（約2.1%）増えましたが、2019年の223,381件と比べると28,870件（約12.9%）少ない水準です（合計・割合・増減は当サイト算出）。2019年からの減少率は、茨城県・栃木県・群馬県がそれぞれ約25%で、東京都の約7.6%より大きくなっています。",
  },
  {
    q: "当サイトでは関東の結婚相談所を何件掲載していますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月〜9月に取得）には、東京都304件、神奈川県143件、千葉県105件、埼玉県93件の計645件を掲載しています。茨城県・栃木県・群馬県はデータベースの対象外のため掲載していません。データベースに載っていない相談所やオンライン型の相談所もあるため、料金や面談場所は各社の公式サイトでご確認ください。",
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
  headline: "関東で結婚相談所を探す方へ：1都6県の公的な結婚支援センターの比較、都県別の婚姻件数、当サイトに掲載している相談所の件数",
  description:
    "東京都・神奈川県・埼玉県・千葉県・茨城県・栃木県・群馬県の公的な結婚支援（登録料・有効期間・対象年齢・対象者）、人口動態統計による都県別の婚姻件数、当サイトの相談所データベースの都県別・市区町村別の掲載件数、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-04",
  dateModified: "2026-12-04",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kanto/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "関東の結婚相談所・公的な結婚支援", item: "https://mu-su-bi-ba.com/knowledge/kanto/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeKanto() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "関東の結婚相談所・公的な結婚支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          関東で結婚相談所を探す方へ：1都6県の公的な結婚支援センターの比較、都県別の婚姻件数、当サイトに掲載している相談所の件数
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月4日（公的な結婚支援は同日に各都県・各センターの公式サイト、婚姻件数は厚生労働省の人口動態統計〈2025年確定数〉、掲載件数は当サイトの相談所データベースで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />関東で公的なマッチングを使えるのは東京・埼玉・茨城・栃木の4都県です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>会員登録制の公的なマッチングは、<strong>TOKYO縁結び（11,000円/2年）・恋たま（16,000円/2年）・であイバ（11,000円/3年）・とちぎ結婚支援センター（10,000円/2年）</strong>です。いずれも原則としてその都県に住んでいるか勤めている方が対象です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>神奈川県・千葉県・群馬県では、県の会員登録制のマッチング事業は確認できませんでした</strong>（2026年12月4日時点）。県の婚活イベントや出会いイベントの情報発信が中心です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の関東1都6県の婚姻件数は<strong>194,511件で、全国の約39.8%</strong>です。うち東京都が79,510件で、関東の約40.9%を占めます（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトのデータベースには関東の相談所を<strong>計645件</strong>（東京304件・神奈川143件・千葉105件・埼玉93件）掲載しています。担当者による支援を求める場合、当サイトが料金を確認した民間22社の1年総額は125,400円〜807,400円です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">1都6県の公的な結婚支援の比較（2026年12月4日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでは、関東1都6県それぞれの公的な結婚支援を、各都県・各センターの公式サイトで2026年12月4日に確認し、1つの表にまとめています。会員登録制のマッチング（登録した会員の中からお相手を探してお見合いをする仕組み）があるかどうかで、利用できる支援が大きく異なります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>都県</th><th className={th}>名称</th><th className={th}>種類</th><th className={th}>登録料</th><th className={th}>有効期間</th><th className={th}>対象年齢</th><th className={th}>対象者</th></tr></thead>
                <tbody>
                  {publicSupport.map((p) => (
                    <tr key={p.pref} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{p.pref}</td>
                      <td className={td}><a href={p.url} {...ext}>{p.name}</a></td>
                      <td className={td}>{p.type}</td>
                      <td className={td}>{p.fee}</td>
                      <td className={td}>{p.term}</td>
                      <td className={td}>{p.age}</td>
                      <td className={td}>{p.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              会員登録制のマッチングの登録料を1年あたりに換算すると、いばらき出会いサポートセンターが約3,667円（11,000円÷3年）、とちぎ結婚支援センターが5,000円、TOKYO縁結びが5,500円、恋たまが8,000円（市町村や勤務先企業等が会員の場合は5,500円）です（当サイト算出）。いずれも月会費やお見合い料を前提とした民間の結婚相談所と比べて、費用を抑えて始められる仕組みです。
            </p>
            <p>
              各センターが公式サイトで公表している実績は、TOKYO縁結びが累計入会申込数約42,000人（2026年11月15日時点）、恋たまが2018年10月の開設からの成婚退会771組、いばらき出会いサポートセンターが会員数3,644人・2021年4月からの新システムの成婚者数359組です。とちぎ結婚支援センターは、2026年11月11日に成婚報告400組の記念式典が開催されたことをお知らせしています。指標や集計期間がそれぞれ異なるため、単純な比較はできません。
            </p>
            <p>
              神奈川県の「恋カナ！プロジェクト」では、県主催の婚活イベント（例：2026年10月の第6回は県内在住の27〜38歳が対象、参加費1,500円）、市町村の結婚支援情報の発信、認証を受けたマッチングアプリ6社の安全対策の紹介などを行っています。県のイベントを通じて成婚した夫婦には、成婚レポートへの協力を条件に結婚祝い金（成婚レポートのみ3万円、顔写真付きで8万円）が支給されます。千葉県は、令和8年度の県事業として市町村と連携したモデル的な婚活支援（千葉県広域連携婚活支援事業）や、若者の仲間づくりの場「ちば部」を実施しています。群馬県は、市町村や協賛団体が主催する出会いイベントの情報を「ぐんま赤い糸プロジェクト（あいぷろ）」として発信しており、2026年10月には東京都との結婚支援の広報連携も公表しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TOKYO_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={TOKYO_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={KOITAMA_URL} {...ext}>恋たま（SAITAMA出会いサポートセンター）公式サイト</a>・<a href={KOITAMA_TERM_URL} {...ext}>同「入会金・条件」</a>・<a href={IB_SYSTEM_URL} {...ext}>いばらき出会いサポートセンター「新システムの特徴」</a>・<a href={IB_TOP_URL} {...ext}>同トップページ</a>・<a href={IB_SERVICE_URL} {...ext}>同「茨城県の結婚支援体制」</a>・<a href={IB_TERMS_URL} {...ext}>同「マッチングシステム利用規約」（PDF）</a>・<a href={TOCHIGI_PREF_URL} {...ext}>栃木県「とちぎ結婚支援センター登録会員募集中！」（2024年3月31日更新）</a>・<a href={TOCHIGI_MSC_URL} {...ext}>とちぎ結婚支援センター公式サイト</a>・<a href={GUNMA_URL} {...ext}>ぐんまスマイルライフ「出会い・結婚」</a>・<a href={GUNMA_TOKYO_URL} {...ext}>同「東京都との結婚支援に係る相互連携について」（2026年10月23日）</a>・<a href={KANA_URL} {...ext}>神奈川県「恋カナ！プロジェクト」</a>・<a href={KANA_APP_URL} {...ext}>同「マッチングアプリ事業」</a>・<a href={KANA_OIWAI_URL} {...ext}>同「結婚祝い金について」</a>・<a href={KANA_PRESS_URL} {...ext}>神奈川県 記者発表資料（2026年9月4日）</a>・<a href={CHIBA_KOUFU_URL} {...ext}>千葉県「地域少子化対策重点推進交付金の活用について」（2026年9月24日更新）</a>・<a href={CHIBA_META_URL} {...ext}>千葉県「ちばメタ婚」報道発表</a>（いずれも2026年12月4日確認）。「確認できませんでした」とした項目は、当サイトが同日に各公式サイトを確認した範囲での判断です。キャンペーンや事業の内容は年度によって変わる可能性があるため、利用前に各公式サイトでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">都県別の婚姻件数（人口動態統計・2025年確定数）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（2025年確定数）から、関東1都6県の婚姻件数を転記しました。届出時の夫の住所により分類された値です。前年差・2019年比・関東に占める割合は当サイトが算出しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>都県</th><th className={th}>2025年</th><th className={th}>2024年</th><th className={th}>前年差</th><th className={th}>2019年</th><th className={th}>2019年比</th><th className={th}>関東に占める割合</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.pref} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{m.pref}</td>
                      <td className={td}>{m.y2025}件</td>
                      <td className={td}>{m.y2024}件</td>
                      <td className={td}>{m.chg}</td>
                      <td className={td}>{m.y2019}件</td>
                      <td className={td}>{m.chg19}</td>
                      <td className={td}>{m.share}</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>関東計</td><td className={td}>194,511件</td><td className={td}>190,567件</td><td className={td}>+3,944（+2.1%）</td><td className={td}>223,381件</td><td className={td}>−28,870（−12.9%）</td><td className={td}>全国の39.8%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2025年の関東の婚姻件数は前年より約2.1%増え、東京都（+4.0%）・千葉県（+1.9%）・神奈川県（+1.7%）・埼玉県（+0.2%）で増加しました。一方、茨城県・栃木県・群馬県はいずれも前年より1〜2%程度減っています。2019年と比べると、東京都の減少率は約7.6%にとどまるのに対し、北関東の3県はいずれも約25%減少しており、地域によって状況が異なります。都県内の結婚支援だけでお相手を探すと候補が限られる場合には、勤務地の都県のセンターや、複数の都県の会員がいる民間の結婚相談所を併用する方法も目安になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ESTAT_URL} {...ext}>厚生労働省「令和7年 人口動態統計（確定数）」上巻 婚姻 第9.1表 都道府県別にみた年次別婚姻件数（e-Stat、2026年9月30日公開、CSV）</a>（2026年12月4日確認）。関東計・全国に占める割合・増減・増減率は同表の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイトのデータベースに掲載している関東の相談所の件数</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでは、Googleマップの公開情報をもとに結婚相談所のデータベースを作成しています。関東で対象としているのは東京都・神奈川県・千葉県・埼玉県の4都県で、掲載件数と市区町村別の上位を所在地から集計しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>都県</th><th className={th}>掲載件数</th><th className={th}>取得日</th><th className={th}>件数の多い市区町村</th><th className={th}>一覧ページ</th></tr></thead>
                <tbody>
                  {db.map((d) => (
                    <tr key={d.pref} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{d.pref}</td>
                      <td className={td}>{d.count}</td>
                      <td className={td}>{d.date}</td>
                      <td className={td}>{d.top}</td>
                      <td className={td}>{d.href ? <Link href={d.href} className="underline">{d.label}</Link> : "—"}</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>計</td><td className={td}>645件</td><td className={td}>—</td><td className={td}>—</td><td className={td}>—</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              東京都では中央区・渋谷区・新宿区の3区で136件と、都内掲載304件の約45%を占めています（当サイト算出）。神奈川県は横浜市が56件で県内掲載の約39%、埼玉県はさいたま市が45件で県内掲載の約48%、千葉県は船橋市・千葉市・柏市の3市で70件と、相談所は主要駅のある都市に集まる傾向があります。茨城県・栃木県・群馬県は当サイトのデータベースの対象外のため、県の結婚支援センターの情報や各市のページをご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※当サイトの相談所データベース（Googleマップの公開情報、東京都は2026年8月18日、神奈川県は同8月20日、千葉県・埼玉県は同9月2日取得）の掲載状況です。データベースに載っていない相談所や、オンラインで面談を行う相談所もあります。営業状況や料金は変わる可能性があるため、各社の公式サイトでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>料金の目安</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>公的なマッチング（東京・埼玉・茨城・栃木）</td><td className={td}>登録料10,000円〜16,000円（有効期間2〜3年、1年あたり約3,667円〜8,000円・当サイト算出）</td><td className={td}>会員自身による検索・システムによる紹介。センターによっては相談員による交際の相談あり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>県の婚活イベント（神奈川・千葉・群馬など）</td><td className={td}>イベントごとの参加費（例：神奈川県第6回1,500円、千葉県「ちばメタ婚」1,000円）</td><td className={td}>イベント当日の会話・マッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>担当者によるお相手の提案や交際中の相談を行うところが多い</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              <Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。費用を抑えて始める場合は、住所地または勤務地の都県の公的なマッチングに登録し、担当者の支援が必要と感じた段階で民間の結婚相談所を検討する順序が目安になります。神奈川県・千葉県・群馬県にお住まいの方は県の会員登録制のマッチングがないため、勤務地が東京都や埼玉県であればそれぞれのセンターの対象になるかを確認するか、民間の結婚相談所や市町村の結婚相談を利用する方法があります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。最も低い額の相談所は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。各社の料金は<Link href="/compare/" className="underline">料金比較</Link>で整理しています。公的な支援の料金は、本ページの各出典（2026年12月4日確認）によります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">都県別・市区町村別のページ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでは、関東の都県・市区町村ごとに、自治体の結婚支援や婚姻件数、相談所の掲載状況を個別のページで整理しています。お住まいや勤務地に近いページをご覧ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>都県</th><th className={th}>当サイトのページ</th></tr></thead>
                <tbody>
                  {hub.map((h) => (
                    <tr key={h.pref} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{h.pref}</td>
                      <td className={td}>
                        {h.links.map((l, i) => (
                          <span key={l.href}>
                            {i > 0 && "・"}
                            <Link href={l.href} className="underline">{l.name}</Link>
                          </span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/area/yokohama/" className={pill}>横浜・神奈川の結婚相談所一覧</Link>
            <Link href="/area/saitama/" className={pill}>埼玉の結婚相談所一覧</Link>
            <Link href="/area/chiba/" className={pill}>千葉県の結婚相談所一覧</Link>
            <Link href="/knowledge/deaiba/" className={pill}>であイバの料金・入会条件</Link>
            <Link href="/knowledge/tochigi/" className={pill}>栃木県の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/gunma/" className={pill}>群馬県の結婚相談所・婚活支援</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>料金比較</Link>
            <Link href="/knowledge/mishima/" className={pill}>三島市の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/asahi-toyama/" className={pill}>富山県朝日町の婚活支援</Link>
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

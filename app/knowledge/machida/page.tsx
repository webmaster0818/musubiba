import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-08 確認）。
// ・町田市「結婚・離婚」（ライフイベント）の掲載が、婚姻時の手続きのチェックリスト・婚姻届・入籍届・転籍届・住民票/国民年金/国民健康保険の手続きのみであること（担当 政策経営部 広報課）：町田市「結婚・離婚」（2025年12月23日更新）
// ・町田市オリジナル婚姻届（玉川大学・和光大学の学生とのコラボ・2016年12月から配布・2019年4月から新デザイン・婚姻届2種類・2枚複写式（提出用＋記念用）・市民課（市庁舎1階104窓口）/各市民センター/各連絡所で配布・印刷枚数がなくなり次第終了・町田市以外の市区町村にも提出可・記念スタンプ・記念撮影スポット・担当 市民部 市民課 042-724-2865）：町田市「町田市オリジナル婚姻届・出生届について」（2023年4月1日更新）
// ・町田市主催の婚活イベント、市独自の結婚相談窓口、結婚新生活支援補助金、民間結婚相談所の利用助成：町田市公式サイト（上記2ページ、まちだイベントなび一覧、サイト内の検索）で確認できず（本文に記載）
// ・令和8年度 地域少子化対策重点推進交付金の区市町村実施事業（15区市町：品川区・大田区・世田谷区・北区・板橋区・練馬区・江戸川区・八王子市・立川市・青梅市・日野市・東大和市・多摩市・西東京市・瑞穂町。町田市の掲載なし。結婚新生活支援事業は立川市のみ掲載）：東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）
// ・「結婚しやすい環境の整備に資する区市町村の関連施策等」に町田市の掲載なし：TOKYOふたりSTORY「行政による支援」
// ・立川市結婚新生活支援事業（夫婦ともに39歳以下・最大30万円・申請期間 令和8年4月1日〜令和9年3月31日・令和8年度予算額13,500,000円・予算残額8,867,000円（令和8年12月1日現在））：立川市「結婚新生活支援事業（最大30万円を補助します！）」（2026年12月3日更新）
// ・TOKYO縁結びの入会条件・必要書類・登録料11,000円（2年間）・流れ・累計入会申込数 約42,000人（令和8年11月15日時点）・問い合わせ先：TOKYOふたりSTORY「AIマッチングシステム」
// ・男女比（男性61%・女性39%、令和8年11月15日時点）：同「会員データ」（PDF）
// ・登録料以外の費用なし・月会費/お見合い料/成婚料なし・実店舗なし・専任担当なし・申込み上限（AI紹介 月最大4名、検索 月6名）・更新時11,000円：同「よくあるご質問」
// ・交流イベント（入会資格 18歳以上の独身・都内在住/在学/在勤、本人確認書類・独身証明書の提出、申込み多数は抽選、東京都×JMIC共催のイベントあり）：同「交流イベント」
// ・お試し結婚相談（報道発表：期間 令和8年6月8日〜令和9年1月31日・定員888人（毎月111人・先着順）・A/Bコース。事業ページ：実施期間 令和8年6月8日〜令和9年3月31日・参加費無料・一人1回限り）：東京都 報道発表（2026年5月25日）・TOKYOふたりSTORY「お試し結婚相談」
// ・2019〜2025年の婚姻件数・離婚件数・出生数（町田市・東京都・市部）、2025年の婚姻件数・離婚件数（町田市・八王子市・調布市・府中市・立川市・日野市・多摩市・稲城市・市部・東京都）、2019年の同市の婚姻件数：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（13東京都）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年CSV）。減少率・割合・順位は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（町田市・東京都・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの町田市の店舗：/agency/ の11ページ（評点・口コミ数は掲載しない）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.machida.tokyo.jp";
const KEKKON_URL = `${CITY}/lifecycle/kekkon.html`;
const ORIGINAL_URL = `${CITY}/kurashi/touroku/todokede/original-konin-syussyo-todoke.html`;
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const TACHIKAWA_URL = "https://www.city.tachikawa.lg.jp/kurashi/1023799/1023802/1024624.html";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_DATA_URL = `${FS}/ai-matching/file/enmusubi_data.pdf`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const KOURYU_URL = `${FS}/kouryu-event/`;
const SUPPORT_URL = `${FS}/support_policy/`;
const PRESS_OTAMESHI_URL = "https://www.metro.tokyo.lg.jp/information/press/2026/05/2026052504";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503605";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981469";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（13東京都）から転記（各年・件数）
const trend = [
  { year: 2019, machida: 1511, divorce: 668, birth: 2498, shibu: 18463, tokyo: 86059 },
  { year: 2020, machida: 1339, divorce: 603, birth: 2407, shibu: 15903, tokyo: 73931 },
  { year: 2021, machida: 1321, divorce: 578, birth: 2286, shibu: 15218, tokyo: 69813 },
  { year: 2022, machida: 1310, divorce: 528, birth: 2244, shibu: 15735, tokyo: 75179 },
  { year: 2023, machida: 1273, divorce: 622, birth: 2221, shibu: 14640, tokyo: 71774 },
  { year: 2024, machida: 1258, divorce: 577, birth: 2056, shibu: 15012, tokyo: 76441 },
  { year: 2025, machida: 1293, divorce: 560, birth: 2153, shibu: 15383, tokyo: 79510 },
];

// 同 2025年と2019年（町田市と多摩地域の近隣の市・市部・東京都）
const area2025 = [
  { area: "町田市", m2019: 1511, marriage: 1293, divorce: 560 },
  { area: "八王子市", m2019: 2078, marriage: 1662, divorce: 775 },
  { area: "調布市", m2019: 1347, marriage: 1126, divorce: 334 },
  { area: "府中市", m2019: 1275, marriage: 1068, divorce: 373 },
  { area: "立川市", m2019: 997, marriage: 820, divorce: 232 },
  { area: "日野市", m2019: 899, marriage: 792, divorce: 237 },
  { area: "多摩市", m2019: 517, marriage: 435, divorce: 184 },
  { area: "稲城市", m2019: 388, marriage: 367, divorce: 109 },
  { area: "市部（26市の計）", m2019: 18463, marriage: 15383, divorce: 5503 },
  { area: "東京都", m2019: 86059, marriage: 79510, divorce: 19817 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", mM: "78.9%", mF: "69.2%", tM: "77.3%", tF: "69.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", mM: "50.2%", mF: "37.8%", tM: "48.9%", tF: "40.1%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", mM: "34.6%", mF: "22.8%", tM: "34.2%", tF: "26.6%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", mM: "27.3%", mF: "17.8%", tM: "28.5%", tF: "22.0%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", mM: "26.6%", mF: "16.3%", tM: "27.7%", tF: "21.0%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 町田市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [6087, 4252, 3723];
const unmarriedFemale = [5572, 3306, 2524];

// 当サイトDBに収録している、所在地が町田市の結婚相談所・婚活サービス（2026-12-08 時点）
const dbAgencies = [
  { name: "結婚相談所オーネット 町田店", town: "森野", href: "/agency/結婚相談所オーネット-町田店-e1e1/" },
  { name: "A-smile結婚相談所", town: "旭町", href: "/agency/A-smile結婚相談所-bc61/" },
  { name: "ツヴァイ 町田店", town: "森野", href: "/agency/ツヴァイ-町田店-adc8/" },
  { name: "Dr. Lilyの恋愛・婚活クリニック", town: "原町田", href: "/agency/Dr-Lilyの恋愛-婚活クリニック-bb74/" },
  { name: "ハートルームちと", town: "野津田町", href: "/agency/ハートルームちと-4f5a/" },
  { name: "Licher結婚相談所", town: "中町", href: "/agency/Licher結婚相談所-913d/" },
  { name: "良縁コンシェルジュ町田", town: "森野", href: "/agency/良縁コンシェルジュ町田-5abb/" },
  { name: "パルティール町田", town: "原町田", href: "/agency/パルティール町田-af22/" },
  { name: "タエ コーポレーション 結婚相談室Propose", town: "玉川学園", href: "/agency/タエ-コーポレーション-結婚相談室Propose-98e2/" },
  { name: "結婚相談所パートナーエージェント町田店", town: "中町", href: "/agency/結婚相談所パートナーエージェント町田店-1c9a/" },
  { name: "マリーヌ 町田 結婚相談所", town: "原町田", href: "/agency/マリーヌ-町田-結婚相談所-a860/" },
];

export const metadata: Metadata = {
  title: "町田市の婚活｜都のTOKYO縁結びは2年11,000円・お試し結婚相談は無料、婚姻件数は都内26市で2位の1,293件",
  description:
    "町田市の婚活支援を公式情報で整理しています。市独自の婚活事業と結婚新生活支援補助金は確認できず、東京都のTOKYO縁結び（2年11,000円）とお試し結婚相談が中心です。婚姻件数（2019年1,511件→2025年1,293件）と未婚率もまとめています。",
  alternates: { canonical: "/knowledge/machida/" },
};

const faqs = [
  {
    q: "町田市に公的な結婚相談所や婚活イベントはありますか？",
    a: "2026年12月8日に当サイトが町田市の公式サイトを確認したところ、ライフイベント「結婚・離婚」のページに掲載されていたのは婚姻届などの手続きの案内で、市が運営する結婚相談窓口や、市が主催する婚活イベントの案内は確認できませんでした。東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業（15区市町）にも、町田市の事業は掲載されていません。町田市在住・在勤・在学の方が利用できる公的な結婚支援としては、東京都のAIマッチングシステム「TOKYO縁結び」と、TOKYOふたりSTORYの交流イベントがあります。",
  },
  {
    q: "TOKYO縁結びは町田市民も使えますか？費用はいくらですか？",
    a: "TOKYO縁結びの入会条件は、結婚を希望する18歳以上の独身の方で、東京都内に在住・在勤・在学の方です。町田市に住んでいる方は対象になります。登録料は11,000円（税込）で、本登録が完了し活動を開始した日の翌月1日から2年間有効です。公式のよくあるご質問では、登録料以外に必要な費用はなく、月会費・お見合い料・成婚料もかからないと案内されています（写真撮影や書類の取得、お見合い・交際にかかる費用は自己負担）。完全オンラインのサービスで実店舗はなく、専任の担当者もつきません。",
  },
  {
    q: "町田市に結婚新生活支援補助金はありますか？",
    a: "2026年12月8日時点で、町田市の公式サイトでは結婚新生活支援補助金（新婚世帯の住居費・引っ越し費用の補助）の案内は確認できませんでした。東京都福祉局の令和8年度の区市町村実施事業の一覧でも、結婚新生活支援事業が掲載されているのは立川市のみで、町田市の掲載はありません。多摩地域では、立川市が夫婦ともに39歳以下の新婚世帯に最大30万円を補助しています（立川市に住む世帯が対象）。町田市で同様の制度を実施する予定があるかは確認できなかったため、婚姻を予定している方は町田市へ直接お問い合わせください。",
  },
  {
    q: "結婚相談所を無料で試せる東京都の制度はありますか？",
    a: "東京都は、TOKYO縁結びの会員を対象に、結婚相談所のサービスを無料で体験できる「お試し結婚相談」を実施しています。定員は888人（毎月111人・先着順）で、1人1回までです。婚活相談・プロフィール作成・無料お見合い1回のAコース（各結婚相談所の入会資格を満たす方が対象、お見合い後の交際サポートは対象外）と、婚活相談・プロフィール作成のBコースがあります。実施期間は、2026年5月25日の都の報道発表では2027年1月31日まで、2026年12月8日に確認したTOKYOふたりSTORYの事業ページでは2027年3月31日までと案内されています。最新の期間と空き状況は事業ページでご確認ください。",
  },
  {
    q: "町田市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、町田市の婚姻件数は2019年の1,511件から2025年は1,293件となり、6年間で約14.4%減少しました（当サイト算出）。同じ期間の東京都の市部（26市の計）の減少率は約16.7%、東京都全体は約7.6%です。2025年の1,293件は、八王子市（1,662件）に次いで都内26市の中で2番目に多い件数です（当サイト算出）。2024年の1,258件からは35件増えました。",
  },
  {
    q: "町田市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査によると、町田市の25〜39歳の未婚者は男性14,062人、女性11,402人で、男性が女性の約1.2倍です（当サイト算出）。配偶関係「不詳」を除いて算出した未婚率は、男性の25〜34歳で東京都・全国を上回り、たとえば30〜34歳は50.2%（東京都48.9%・全国47.4%）でした。女性の未婚率は25〜49歳のすべての年代で東京都を下回り、35〜39歳は22.8%（東京都26.6%・全国23.6%）です。",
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
  headline: "町田市で婚活をする方へ：東京都のTOKYO縁結び・交流イベント・お試し結婚相談、町田市の結婚支援の状況、婚姻件数と未婚率",
  description:
    "町田市在住の方が利用できる東京都のAIマッチングシステム「TOKYO縁結び」・交流イベント・お試し結婚相談、町田市の公式サイトで確認できた結婚関連の取り組み（オリジナル婚姻届）と確認できなかった支援、人口動態統計による婚姻件数の推移と多摩地域の市との比較、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-08",
  dateModified: "2026-12-08",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/machida/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "町田市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/machida/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeMachida() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const machidaDrop = pct(first.machida, last.machida);
  const shibuDrop = pct(first.shibu, last.shibu);
  const tokyoDrop = pct(first.tokyo, last.tokyo);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "町田市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          町田市で婚活をする方へ：東京都のTOKYO縁結び・交流イベント・お試し結婚相談、町田市の結婚支援の状況、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月8日（町田市の「結婚・離婚」「オリジナル婚姻届」のページ、東京都福祉局の区市町村実施事業、TOKYOふたりSTORYのTOKYO縁結び・交流イベント・お試し結婚相談・行政による支援の各ページは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />町田市の方が使える公的な結婚支援は、東京都の「TOKYO縁結び」と関連事業が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>町田市の公式サイトでは、<strong>市が主催する婚活イベントや市独自の結婚相談窓口は確認できませんでした</strong>（2026年12月8日時点）。市の結婚関連の取り組みとして確認できたのは、学生とつくった<strong>町田市オリジナル婚姻届</strong>の配布です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>都内在住・在勤・在学の方が対象の東京都のAIマッチングシステム<strong>「TOKYO縁結び」は登録料11,000円（2年間）</strong>で、月会費・お見合い料・成婚料はかかりません。会員は結婚相談所を無料で体験できる<strong>「お試し結婚相談」</strong>（定員888人・先着順）も利用できます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>新婚世帯の住居費などを補助する<strong>結婚新生活支援補助金は、町田市では確認できませんでした</strong>。東京都福祉局の令和8年度の一覧で同事業が掲載されているのは、多摩地域では立川市（最大30万円）のみです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>町田市の婚姻件数は2019年の<strong>{first.machida.toLocaleString("ja-JP")}件から2025年は{last.machida.toLocaleString("ja-JP")}件</strong>（約{machidaDrop}%減）で、2025年は都内26市で八王子市に次ぐ2番目の件数です。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">町田市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              町田市の公式サイトと、東京都の結婚支援ポータル「TOKYOふたりSTORY」を当サイトで2026年12月8日に確認し、町田市在住の方が利用できる主な支援を次のとおり整理しました。東京都の事業は、いずれも都内在住・在勤・在学の方が対象です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={ENMUSUBI_URL} {...ext}>TOKYO縁結び（AIマッチングシステム）</a><br />東京都</td><td className={td}>価値観診断にもとづくAIの紹介と、希望条件での検索・お見合い申込み。完全オンライン</td><td className={td}>登録料11,000円（税込）・2年間。月会費・お見合い料・成婚料なし</td><td className={td}>結婚を希望する18歳以上の独身の方で、都内在住・在勤・在学。スマートフォンやパソコンを自力で操作できること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KOURYU_URL} {...ext}>交流イベント</a><br />東京都（TOKYOふたりSTORY）</td><td className={td}>アクティビティや趣味を通じた交流イベント。結婚相談所の相談員がサポートする東京都×JMIC共催の回もある</td><td className={td}>「交流イベント」のページに記載なし（イベントごとに案内）</td><td className={td}>18歳以上の独身で、都内在住・在学・在勤。本人確認書類・独身証明書の提出が必要。申込み多数の場合は抽選</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={OTAMESHI_URL} {...ext}>お試し結婚相談</a><br />東京都・日本結婚相手紹介サービス協議会（JMIC）</td><td className={td}>JMIC加盟の結婚相談所で、婚活相談・プロフィール作成・無料お見合い1回を体験</td><td className={td}>無料</td><td className={td}>TOKYO縁結びの会員。全888人（毎月111人・先着順）・1人1回まで</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={ORIGINAL_URL} {...ext}>町田市オリジナル婚姻届</a><br />町田市</td><td className={td}>玉川大学・和光大学の学生がデザインした、提出用と記念用の2枚複写式の婚姻届（2種類）</td><td className={td}>記載なし（窓口で配布）</td><td className={td}>市民課（市庁舎1階104窓口）・各市民センター・各連絡所で配布。印刷枚数がなくなり次第終了</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2026年12月8日時点で、町田市の公式サイトのライフイベント「結婚・離婚」のページに掲載されているのは、婚姻時の手続きのチェックリストや婚姻届・住民票・国民年金・国民健康保険の手続きの案内です。市が主催する婚活イベント、市独自の結婚相談窓口、民間の結婚相談所の入会費用を助成する制度は、公式サイトでは確認できませんでした（2026年12月8日時点）。また、東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業（15区市町）と、TOKYOふたりSTORYの「行政による支援」に掲載されている区市町村の関連施策にも、町田市の事業は掲載されていません。
            </p>
            <p>
              町田市は神奈川県と接していますが、神奈川県の結婚支援「恋カナ！」の内容や対象については<Link href="/knowledge/odawara/" className="underline">小田原市の婚活支援</Link>のページで整理しています。都内の区の事例としては、区が婚活イベントを開いている<Link href="/knowledge/setagaya/" className="underline">世田谷区の婚活支援</Link>もあわせてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KEKKON_URL} {...ext}>町田市「結婚・離婚」（2025年12月23日更新）</a>・<a href={ORIGINAL_URL} {...ext}>「町田市オリジナル婚姻届・出生届について」（2023年4月1日更新）</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）</a>・<a href={SUPPORT_URL} {...ext}>TOKYOふたりSTORY「行政による支援」</a>・<a href={ENMUSUBI_URL} {...ext}>「AIマッチングシステム」</a>・<a href={KOURYU_URL} {...ext}>「交流イベント」</a>・<a href={OTAMESHI_URL} {...ext}>「お試し結婚相談」</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東京都のAIマッチングシステム「TOKYO縁結び」の費用と入会の流れ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              TOKYO縁結びは、東京都が提供するAIマッチングシステムです。公式サイトでは、累計入会申込数を約42,000人（2026年11月15日時点）と公表しています。これは申し込みの累計で、現在活動中の会員数ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録料（税込）</td><td className={td}>11,000円。有効期間は本登録が完了し活動を開始した日の翌月1日から2年間。更新する場合は再度11,000円の支払いと必要書類の再提出</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>その他の費用</td><td className={td}>月会費・お見合い料・成婚料はかからない。プロフィール写真の撮影費、書類の取得費用、お見合いや交際にかかる費用は自己負担</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会条件</td><td className={td}>結婚を希望する18歳以上の独身の方／東京都内に在住・在勤・在学の方／インターネットに接続できるスマートフォンやパソコンを所有し、自力で操作できる方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>必要書類</td><td className={td}>写真付き本人確認書類、独身証明書（本籍地の区市町村が発行・発行から3か月以内）、年収を確認できる書類（源泉徴収票など）、プロフィール用写真、誓約書</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会の流れ</td><td className={td}>登録フォームから申込み → マイページ開設（約24時間以内）→ オンラインで入会面談 → プロフィール入力・書類のアップロード・登録料の支払い → AIによる紹介・検索で活動開始</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お相手探し</td><td className={td}>AIからの紹介が月最大4名、検索からの申込みが月6名まで。お見合いの日時・場所はシステム上で調整でき、オンラインお見合いも可能</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会員の男女比</td><td className={td}>男性61%・女性39%（2026年11月15日時点）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>TOKYOふたりSTORY AIマッチングシステム事務局 03-6682-7531（平日12時〜20時、土日10時〜18時、年末年始休み）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              TOKYO縁結びは完全オンラインのサービスで、実店舗はなく、専任の担当者もつきません。町田市内に窓口はありませんが、入会面談もオンラインで行われるため、市内から手続きを完結できます。活動中に東京都内の在住・在勤・在学のいずれにも当てはまらなくなった場合は退会となる点にご注意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム（TOKYO縁結び）」</a>・<a href={ENMUSUBI_DATA_URL} {...ext}>同「会員データ」（PDF、2026年11月15日時点）</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>同「よくあるご質問」</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東京都の交流イベントと「お試し結婚相談」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              TOKYOふたりSTORYでは、TOKYO縁結びとは別に、独身証明書などで本人確認を行う交流イベントを開いています。参加には交流イベント用の会員登録が必要で、申込みは会員マイページのイベントタブから行い、申込みが多い場合は抽選となります。2026年12月8日に当サイトが確認した時点では、町田市内で開かれる回や町田市が主催する回の掲載は確認できませんでした。開催予定は会員マイページとTOKYOふたりSTORYのイベントカレンダーでご確認ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>お試し結婚相談</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>TOKYO縁結びの会員（実施期間中に1人1回限り）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>定員</td><td className={td}>全888人（毎月111人・先着順）。募集人数は結婚相談所ごと・月ごとに異なる</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費</td><td className={td}>無料</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>Aコース</td><td className={td}>婚活相談・プロフィール作成・無料お見合い1回。各結婚相談所の入会資格（年齢・学歴・職業など）を満たす方が対象で、各社への無料会員登録と書類の提出が必要。お見合い後の交際サポートは対象外</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>Bコース</td><td className={td}>婚活相談・プロフィール作成</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>実施期間</td><td className={td}>2026年6月8日から。終了日は、2026年5月25日の都の報道発表では2027年1月31日、2026年12月8日に確認した事業ページでは2027年3月31日と記載</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              お試し結婚相談は、日本結婚相手紹介サービス協議会（JMIC）に加盟する結婚相談所・結婚相談所連盟の協力により実施されています。民間の結婚相談所への入会を検討している方は、入会前にこの制度で相談員の支援内容を確認する方法があります。終了日の記載が報道発表と事業ページで異なるため、申し込む前に事業ページで最新の期間と受付状況をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOURYU_URL} {...ext}>TOKYOふたりSTORY「交流イベント」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={PRESS_OTAMESHI_URL} {...ext}>東京都 報道発表「結婚相談所のお見合いを無料で体験！『お試し結婚相談』を開始します」（2026年5月25日）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚後の支援：町田市の新婚補助の状況とオリジナル婚姻届</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国の制度を活用して新婚世帯の住居費や引っ越し費用を補助する「結婚新生活支援補助金」は、2026年12月8日時点で町田市の公式サイトでは確認できませんでした。東京都福祉局が公表している令和8年度の区市町村実施事業でも、結婚新生活支援事業が掲載されているのは立川市のみです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>町田市</th><th className={th}>（参考）立川市</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚新生活支援補助金</td><td className={td}>確認できませんでした（2026年12月8日時点）</td><td className={td}>夫婦ともに39歳以下の新婚世帯に、住宅取得費・賃借費・引っ越し費用・リフォーム費用の一部を1世帯あたり最大30万円補助</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間・予算</td><td className={td}>―</td><td className={td}>2026年4月1日〜2027年3月31日。令和8年度予算額13,500,000円、予算残額8,867,000円（2026年12月1日現在）。予算の上限に達した時点で終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市の婚活イベント</td><td className={td}>確認できませんでした（2026年12月8日時点）</td><td className={td}>―</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              立川市の補助は、立川市内に住む世帯が対象の制度で、町田市在住の方は利用できません。比較の参考として掲載しています。
            </p>
            <p>
              町田市が結婚を迎える方に向けて行っている取り組みとして確認できたのは、2016年12月から配布している町田市オリジナル婚姻届です。2019年4月からは新しいデザインになり、町田ダリア園のダリアをモチーフにしたものと、夫婦の約束事を書き込める欄を設けたものの2種類があります。いずれも提出用とデザイン入りの記念用からなる2枚複写式で、町田市以外の市区町村にも提出できます。市庁舎1階の市民課（104窓口）には記念撮影スポットと、市のロゴマークをもとにした記念スタンプが用意されています。なお、このページの更新日は2023年4月1日で、配布は印刷枚数がなくなり次第終了と案内されているため、在庫は市民課（042-724-2865）でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）</a>・<a href={TACHIKAWA_URL} {...ext}>立川市「結婚新生活支援事業（最大30万円を補助します！）」（2026年12月3日更新）</a>・<a href={ORIGINAL_URL} {...ext}>町田市「町田市オリジナル婚姻届・出生届について」（2023年4月1日更新）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">町田市の婚姻件数の推移（2019〜2025年）と多摩地域の市との比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、町田市の婚姻件数・離婚件数・出生数と、東京都の市部（26市の計）・東京都全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>町田市 婚姻件数</th><th className={th}>町田市 離婚件数</th><th className={th}>町田市 出生数</th><th className={th}>市部 婚姻件数</th><th className={th}>東京都 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.machida.toLocaleString("ja-JP")}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.shibu.toLocaleString("ja-JP")}件</td><td className={td}>{t.tokyo.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              町田市の婚姻件数は6年間で{first.machida - last.machida}件、約{machidaDrop}%減少しました。同じ期間の減少率は、東京都の市部が約{shibuDrop}%、東京都全体が約{tokyoDrop}%です（当サイト算出）。町田市は2024年の1,258件を底に、2025年は1,293件と増えました。2025年の{last.machida.toLocaleString("ja-JP")}件は、1か月あたり約{(last.machida / 12).toFixed(0)}件に相当します。出生数は2019年の2,498人から2025年は2,153人に減少しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>2019年 婚姻件数</th><th className={th}>2025年 婚姻件数</th><th className={th}>減少率（当サイト算出）</th><th className={th}>2025年 離婚件数</th></tr></thead>
                <tbody>
                  {area2025.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF]"><td className={td}>{a.area}</td><td className={td}>{a.m2019.toLocaleString("ja-JP")}件</td><td className={td}>{a.marriage.toLocaleString("ja-JP")}件</td><td className={td}>約{pct(a.m2019, a.marriage)}%</td><td className={td}>{a.divorce.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の町田市の婚姻件数は東京都の市部の約{((last.machida / last.shibu) * 100).toFixed(1)}%で、都内26市の中では八王子市（1,662件）に次いで2番目の件数です（当サイト算出）。2019年からの減少率は、近隣の八王子市（約20.0%）・立川市（約17.8%）・多摩市（約15.9%）より小さく、稲城市（約5.4%）・日野市（約11.9%）より大きくなっています。婚姻件数は年齢構成や転入・転出などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（13東京都）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月8日確認）。減少率・割合・都内26市での順位・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">町田市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>町田市 男性</th><th className={th}>町田市 女性</th><th className={th}>東京都 男性</th><th className={th}>東京都 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.mM}</td><td className={td}>{c.mF}</td><td className={td}>{c.tM}</td><td className={td}>{c.tF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。町田市の男性の未婚率は、25〜29歳（78.9%）と30〜34歳（50.2%）で東京都・全国を上回り、35〜39歳は34.6%で東京都（34.2%）・全国（34.5%）とほぼ同じ水準、40歳以上では東京都・全国を下回っています。女性の未婚率は25〜49歳のすべての年代で東京都を下回り、35〜39歳は22.8%（東京都26.6%・全国23.6%）でした。
            </p>
            <p>
              未婚者の人数で見ると、町田市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。年代別・男女別の未婚者数の考え方は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>でも解説しています。国勢調査は常住地による集計のため、通勤・通学先を含めた出会いの範囲とは一致しません。TOKYO縁結びは都内在住・在勤・在学の方が登録できる都単位の仕組みのため、市内だけでなく都内全体の会員からお相手を探せます。
            </p>
            <p>
              なお、町田市の25〜29歳の男性では配偶関係「不詳」が15.0%（東京都23.2%・全国10.3%）を占めます（当サイト算出）。未婚率は不詳を除いて計算しているため、実際の値とずれる可能性があります。2020年10月時点の値であり、現在の状況とは異なる可能性がある点もご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口（e-Stat）</a>（2026年12月8日確認）。未婚率・不詳の割合と人数の合計・倍率は、同表の国籍総数の値から当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>TOKYO縁結び（東京都）</td><td className={td}>登録料11,000円（2年間・1年あたり5,500円は当サイト算出）。月会費・お見合い料・成婚料なし</td><td className={td}>AIによる紹介・会員自身の検索。専任担当なし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お試し結婚相談（東京都・JMIC）</td><td className={td}>無料（TOKYO縁結びの会員・1人1回）</td><td className={td}>結婚相談所での婚活相談・プロフィール作成・無料お見合い1回（Aコース）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>担当者によるお相手の提案や交際中の相談を行うところが多い</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えて始める場合は、TOKYO縁結びで継続的にお相手を探す方法が目安になります。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、お試し結婚相談で結婚相談所の支援を体験したうえで、民間の結婚相談所への入会を検討する順序が考えられます。2026年12月8日時点で、町田市には民間の結婚相談所の入会費用を助成する制度は確認できなかったため、民間を利用する場合の費用は全額自己負担となる前提で比較するのが目安です。
            </p>
            <p>
              当サイトのデータベースに掲載している、所在地が町田市の結婚相談所・婚活サービスは次の{dbAgencies.length}か所です。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {dbAgencies.map((a) => (
                <li key={a.href}><Link href={a.href} className="underline">{a.name}</Link><span className="text-[#2C2C2C]/55">（町田市{a.town}）</span></li>
              ))}
            </ul>
            <p>
              都内のほかの地域の結婚相談所は<Link href="/area/tokyo/" className="underline">東京の結婚相談所一覧</Link>で探すことができます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。TOKYO縁結びとお試し結婚相談の費用は、<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>「お試し結婚相談」</a>で2026年12月8日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kawasaki/" className={pill}>川崎市の婚活</Link>
            <Link href="/knowledge/setagaya/" className={pill}>世田谷区の婚活支援（せた婚）</Link>
            <Link href="/knowledge/ota/" className={pill}>大田区の結婚相談・婚活支援</Link>
            <Link href="/knowledge/suginami/" className={pill}>杉並区の結婚相談所</Link>
            <Link href="/knowledge/kichijoji/" className={pill}>吉祥寺（武蔵野市）の結婚相談所</Link>
            <Link href="/knowledge/odawara/" className={pill}>小田原市の婚活支援（恋カナ！）</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援（TOKYO縁結び・恋カナ！など）</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/narita/" className={pill}>成田市の婚活支援</Link>
            <Link href="/knowledge/tachikawa/" className={pill}>立川市の婚活支援</Link>
            <Link href="/knowledge/kawagoe/" className={pill}>川越市の婚活支援</Link>
            <Link href="/knowledge/okazaki/" className={pill}>岡崎市の婚活支援</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/sagamihara/" className={pill}>相模原市の婚活イベントと相談所の料金</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の流れ</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

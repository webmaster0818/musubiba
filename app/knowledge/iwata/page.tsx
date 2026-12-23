import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-09 確認）。
// ・「婚活・結婚支援」の掲載ページ3件（磐田市恋活イベント・結婚新生活支援事業助成金・静岡県地域少子化対策重点推進交付金事業）：磐田市「婚活・結婚支援」（ページ番号1010694）
// ・磐田市恋活イベント（目的・令和8年度は自分磨きセミナーと恋活イベントをセット（別日開催）・令和8年度4回の開催日時/会場/応募者/参加者/マッチング・令和7年度5回の同実績・令和7年度のイベントからの成婚が令和5年度に続き2組目・しずおかマリッジの紹介（県と市町が運営・20歳以上の独身の会員募集））：磐田市「磐田市恋活イベント」（ページ番号1013389、2026年12月4日更新）。参加者数・マッチング数の合計は当サイト集計
// ・令和8年度実施計画（磐田市縁結びサポート事業：総事業費584,000円・スキルアップ企画と恋活イベントを年各3回＋規模の大きいイベント1回・対象20歳代〜30歳代の独身者・課題「イベント参加者（特に男性）の出会いの機会への意識が薄い」・KPI 参加者人数151人（R7）→180人（R8目標）／磐田市結婚新生活支援事業：総事業費18,500,000円・新規38世帯（うち夫婦ともに29歳以下12世帯）・継続18世帯・令和7年度申請見込70世帯（12月まで実績28世帯）／参考指標 婚姻件数545件（R4静岡県人口動態統計））：磐田市「静岡県地域少子化対策重点推進交付金事業」（ページ番号1015381、2026年6月16日更新）掲載の実施計画書PDF
//   ※R7参加者151人は、恋活イベントページの令和7年度5回の参加者合計（男性76人・女性75人）と一致することを当サイトで確認
// ・結婚新生活支援事業助成金（要件・上限30万円/60万円・対象経費・申請期間 令和8年6月15日〜令和9年2月末日・先着順・事前電話予約・窓口 iプラザ3階 こども未来課 0538-37-2808・郵送不可・継続申請・令和9年度の継続申請がなくなる場合がある旨）：磐田市「新婚生活をスタートする世帯を応援します（結婚新生活支援事業助成金）」（ページ番号1010696、2026年8月26日更新）
// ・県内28市町で結婚新生活支援を実施（磐田市・浜松市・袋井市・掛川市・森町を含む）・講座受講が令和8年度から必須：静岡県「結婚・妊娠・共育ての相談機会提供・支援プログラム（結婚新生活支援事業）」（2026年6月30日更新）
// ・しずおかマリッジは県と市町が運営する結婚支援拠点・20歳以上の独身の方の会員を募集：静岡県「しずおか出会い応援事業」（2026年6月24日更新）
// ・磐田市社会福祉協議会の磐田市結婚相談所は令和6年度をもって結婚相談事業を廃止、令和7年2月28日閉所（お見合い対応は令和7年3月31日まで）：同協議会「磐田市結婚相談所の閉所について（お知らせ）」（令和6年3月6日掲載）。同協議会サイトを「結婚」「婚活」「縁結び」でサイト内検索（WordPress検索API）し、該当は同記事1件のみ
// ・磐田市オリジナル婚姻届（しっぺいモチーフ・市民課と各支所市民生活課で配布）・磐田オリジナル記念証：磐田市「婚姻届」（2026年7月17日更新）
// ・婚姻件数・離婚件数（磐田市・浜松市・袋井市・掛川市・森町・静岡県、2019〜2025年）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（22静岡県）各年（e-Stat CSV）。浜松市は「浜松市」計の行。減少率・割合・県内順位・月平均は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（磐田市・静岡県・全国、国籍総数）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出（静岡県・全国の値は /knowledge/mishima/ の掲載値と一致）
// ・住所が磐田市の相談所1件（あんしん縁結び・富士見町・口コミ17件のため /agency/ 詳細ページあり）、浜松市41件：当サイトDB data-agencies-shizuoka.json（surveyedAt 2026-09-08、県内98件）を住所で数えた結果
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// 確認できなかったこと：令和8年度の恋活イベントの参加費・居住要件、2027年1月以降の市主催イベントの予定、しずおかマリッジの料金と磐田市の登録優待の有無（2026-12-09 しずおかマリッジ公式サイトはシステムメンテナンス中で閲覧不可。磐田市の公式サイトの婚活・結婚支援ページに登録優待の記載なし）、民間結婚相談所の利用助成

const CITY = "https://www.city.iwata.shizuoka.jp";
const KONKATSU_TOP_URL = `${CITY}/kurashi_tetsuzuki/1010694/index.html`;
const KOIKATSU_URL = `${CITY}/kurashi_tetsuzuki/1010694/1013389.html`;
const SHINSEIKATSU_URL = `${CITY}/kurashi_tetsuzuki/1010694/1010696.html`;
const KEIKAKU_URL = `${CITY}/kurashi_tetsuzuki/1010694/1015381.html`;
const KEIKAKU_PDF = `${CITY}/_res/projects/default_project/_page_/001/015/381/R8keikakusyo.pdf`;
const KONIN_URL = `${CITY}/kurashi_tetsuzuki/koseki_juuminhyou_inkan/todokede/1001321.html`;
const SHAKYO_CLOSE_URL = "https://www.iwatashakyo.or.jp/2024/03/post-5703/";
const PREF_DEAI_URL = "https://www.pref.shizuoka.jp/kodomokyoiku/kodomokosodate/shoshika/1022150.html";
const PREF_SHINSEI_URL = "https://www.pref.shizuoka.jp/kodomokyoiku/kodomokosodate/shoshika/1022149.html";
const MSC_TOP_URL = "https://www.shizuoka-msc.jp/";
const ESTAT = "https://www.e-stat.go.jp/stat-search/file-download?fileKind=1&statInfId=";
const ESTAT_2025_URL = `${ESTAT}000040503614`;
const ESTAT_2019_URL = `${ESTAT}000031981478`;
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（22静岡県）各年から転記
// statInfId: 2019=000031981478 / 2020=000032118501 / 2021=000032235742 / 2022=000040101495 /
//            2023=000040207088 / 2024=000040320350 / 2025=000040503614
const trend = [
  { year: 2019, iwata: 731, divorce: 234, pref: 15848 },
  { year: 2020, iwata: 634, divorce: 200, pref: 13846 },
  { year: 2021, iwata: 565, divorce: 192, pref: 13341 },
  { year: 2022, iwata: 545, divorce: 187, pref: 13127 },
  { year: 2023, iwata: 542, divorce: 213, pref: 12387 },
  { year: 2024, iwata: 566, divorce: 194, pref: 12316 },
  { year: 2025, iwata: 540, divorce: 214, pref: 12440 },
];

// 同 2019年・2025年（磐田市と隣接する市町・静岡県）
const area = [
  { area: "磐田市", m2019: 731, m2025: 540, divorce: 214 },
  { area: "浜松市", m2019: 3660, m2025: 3019, divorce: 981 },
  { area: "袋井市", m2019: 442, m2025: 327, divorce: 95 },
  { area: "掛川市", m2019: 488, m2025: 432, divorce: 156 },
  { area: "森町", m2019: 59, m2025: 31, divorce: 25 },
  { area: "静岡県", m2019: 15848, m2025: 12440, divorce: 4759 },
];

// 令和8年度（2026年度）の磐田市恋活イベント。市の実施報告から転記
const events = [
  { date: "2026年6月20日（土）", name: "気軽に楽しむアフタヌーンティー♪", venue: "浜松シーサイドゴルフクラブ（磐田市鮫島）", apply: "女性23名（男性は5月のセミナー参加者を優先したため募集なし）", m: 18, f: 19, match: 3 },
  { date: "2026年8月23日（日）", name: "初心者でも楽しめるインドアゴルフ", venue: "インドアゴルフ磐田（磐田市今之浦）", apply: "女性10名（男性は7月のセミナー参加者を優先したため募集なし）", m: 9, f: 9, match: 3 },
  { date: "2026年10月17日（土）", name: "話題沸騰中！ピックルボール", venue: "アミューズ豊田メインアリーナ（磐田市上新屋）", apply: "男性55名・女性16名", m: 16, f: 13, match: 3 },
  { date: "2026年11月29日（日）", name: "ホテルで優雅な休日を", venue: "GREENITY IWATA（磐田市岩井）", apply: "男性79名・女性20名", m: 18, f: 19, match: 7 },
];

// 令和7年度（2025年度）の実施報告（参加者・マッチング）。第2部まであった回は合算
const eventsR7 = [
  { date: "2025年6月22日", m: 20, f: 17, match: 11 },
  { date: "2025年8月3日", m: 6, f: 6, match: 6 },
  { date: "2025年9月28日（第1部・第2部）", m: 23, f: 23, match: 13 },
  { date: "2025年11月15日", m: 4, f: 5, match: 2 },
  { date: "2025年12月21日", m: 23, f: 24, match: 5 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", mRate: "75.1%", fRate: "57.4%", pM: "74.0%", pF: "59.3%", jM: "72.9%", jF: "62.4%", mNum: 3272, fNum: 1956 },
  { age: "30〜34歳", mRate: "49.1%", fRate: "30.1%", pM: "49.0%", pF: "32.3%", jM: "47.4%", jF: "35.2%", mNum: 2162, fNum: 1200 },
  { age: "35〜39歳", mRate: "33.8%", fRate: "18.8%", pM: "35.4%", pF: "20.8%", jM: "34.5%", jF: "23.6%", mNum: 1711, fNum: 889 },
  { age: "40〜44歳", mRate: "29.6%", fRate: "15.4%", pM: "30.0%", pF: "16.9%", jM: "29.1%", jF: "19.4%", mNum: 1694, fNum: 823 },
  { age: "45〜49歳", mRate: "27.1%", fRate: "13.7%", pM: "28.3%", pF: "15.6%", jM: "27.2%", jF: "17.6%", mNum: 1750, fNum: 817 },
];

// 当サイトDBに収録している、所在地が磐田市の結婚相談所（2026-09-08 調査時点）
const dbAgencies = [{ name: "あんしん縁結び", town: "富士見町", href: "/agency/あんしん縁結び-de71/" }];

export const metadata: Metadata = {
  title: "磐田市の婚活｜市の恋活イベントは2026年度4回でマッチング16組、新婚補助は上限60万円",
  description:
    "磐田市の婚活支援を公式情報で整理しています。市の恋活イベント（2026年度は4回・参加121人・マッチング16組）、結婚新生活支援事業助成金（上限60万円・令和9年2月末まで）、社会福祉協議会の結婚相談所の閉所、婚姻件数と未婚率をまとめています。",
  alternates: { canonical: "/knowledge/iwata/" },
};

const faqs = [
  {
    q: "磐田市に公的な結婚相談所はありますか？",
    a: "磐田市社会福祉協議会が運営していた「磐田市結婚相談所」は、令和6年度をもって結婚相談事業を廃止し、2025年2月28日に閉所しました（お見合いへの対応は2025年3月31日まで）。2026年12月9日時点で、磐田市が運営する結婚相談窓口は市の公式サイトでは確認できませんでした。相談員による結婚相談を希望する場合は、静岡県と市町が運営する「しずおかマリッジ」が選択肢になります。",
  },
  {
    q: "磐田市の恋活イベントはどのような内容ですか？",
    a: "磐田市はこども未来課が恋活イベントを開催しています。2026年度（令和8年度）は自分磨きセミナーと恋活イベントを別日のセットで開き、6月・8月・10月・11月の4回の恋活イベントに男性61人・女性60人が参加し、マッチングは計16組でした（当サイト集計）。市の実施計画では、対象は20歳代〜30歳代の独身者とされています。参加費や居住要件は、各回の募集案内でご確認ください。",
  },
  {
    q: "磐田市の結婚新生活支援事業助成金はいくらで、いつまで申請できますか？",
    a: "2026年1月1日以降に婚姻届を提出した、婚姻日に夫婦ともに39歳以下の世帯が対象で、上限は1世帯30万円、夫婦の年齢の高い方が29歳以下の場合は60万円です。夫婦の合計所得500万円未満や、ライフデザイン支援講座などの受講も要件です。申請期間は2026年6月15日から2027年2月末日までの先着順で、応募が多い場合は年度途中で終了することがあります。申請は事前に電話予約のうえ、iプラザ3階のこども未来課窓口で行います（郵送不可）。",
  },
  {
    q: "磐田市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計によると、磐田市の婚姻件数は2019年の731件から2025年は540件となり、約26.1%減少しました（当サイト算出）。静岡県全体の減少率（約21.5%）より大きい減り方です。2022年以降は545件、542件、566件、540件と、540〜570件程度で推移しています。2025年の件数は浜松市・静岡市・富士市・沼津市に次いで県内の市で5番目です（当サイト算出）。",
  },
  {
    q: "磐田市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査によると、磐田市の25〜49歳の未婚者は男性10,589人、女性5,685人で、未婚女性100人に対して未婚男性は約186人です（当サイト算出）。女性の未婚率は25〜49歳のすべての年代で静岡県・全国を下回っています。市の恋活イベントでも、2026年11月の回は男性の応募79名に対して女性の応募は20名でした。",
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
  headline: "磐田市で婚活をする方へ：市の恋活イベントの開催実績、結婚新生活支援事業助成金、社会福祉協議会の結婚相談所の閉所、婚姻件数と未婚率",
  description:
    "磐田市の恋活イベント（2026年度・2025年度の参加者数とマッチング数）、結婚新生活支援事業助成金の要件と申請期間、磐田市社会福祉協議会の結婚相談所の閉所としずおかマリッジ、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/iwata/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "磐田市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/iwata/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeIwata() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const iwataDrop = pct(first.iwata, last.iwata);
  const prefDrop = pct(first.pref, last.pref);
  const share = ((last.iwata / last.pref) * 100).toFixed(1);
  const perMonth = (last.iwata / 12).toFixed(0);
  const evM = events.reduce((s, e) => s + e.m, 0);
  const evF = events.reduce((s, e) => s + e.f, 0);
  const evMatch = events.reduce((s, e) => s + e.match, 0);
  const r7M = eventsR7.reduce((s, e) => s + e.m, 0);
  const r7F = eventsR7.reduce((s, e) => s + e.f, 0);
  const r7Match = eventsR7.reduce((s, e) => s + e.match, 0);
  const sumM = census.reduce((s, c) => s + c.mNum, 0);
  const sumF = census.reduce((s, c) => s + c.fNum, 0);
  const per100 = ((sumM / sumF) * 100).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "磐田市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          磐田市で婚活をする方へ：市の恋活イベントの開催実績、結婚新生活支援事業助成金、社会福祉協議会の結婚相談所の閉所、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月9日（磐田市の「婚活・結婚支援」の各ページと交付金事業の実施計画書、磐田市社会福祉協議会のお知らせ、静岡県の結婚支援のページは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <CenterStopNotice center="shizuoka" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />磐田市の婚活支援は、市の恋活イベントと結婚新生活支援事業助成金が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>磐田市は自分磨きセミナーとセットの<strong>恋活イベント</strong>を開いています。2026年度は<strong>4回で参加者は延べ{evM + evF}人（男性{evM}人・女性{evF}人）、マッチングは計{evMatch}組</strong>でした（当サイト集計）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、<strong>結婚新生活支援事業助成金（上限30万円、夫婦の年齢の高い方が29歳以下は60万円）</strong>を2027年2月末日まで先着順で申請できます（2026年12月9日時点）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>磐田市社会福祉協議会の<strong>「磐田市結婚相談所」は2025年2月28日に閉所</strong>しました。相談員による結婚相談は、県と市町が運営する<strong>しずおかマリッジ</strong>が受け皿です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の磐田市の婚姻件数は<strong>{last.iwata}件</strong>で、2019年から約{iwataDrop}%減りました（県全体は約{prefDrop}%減）。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">磐田市から利用できる公的な結婚支援の一覧（2026年12月9日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              磐田市の公式サイトの「婚活・結婚支援」のページ、磐田市社会福祉協議会の公式サイト、静岡県の結婚支援のページを当サイトで2026年12月9日に確認し、磐田市にお住まいの方が利用できる主な支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>支援</th><th className={th}>運営</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KOIKATSU_URL} {...ext}>磐田市恋活イベント</a></td><td className={td}>磐田市（こども未来課）</td><td className={td}>自分磨きセミナーと恋活イベントを別日のセットで開催。2026年度は4回開催済み</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHINSEIKATSU_URL} {...ext}>結婚新生活支援事業助成金</a></td><td className={td}>磐田市（こども未来課）</td><td className={td}>新婚世帯の新居の取得・賃貸費用、引越し費用、リフォーム費用を上限30万円（夫婦の年齢の高い方が29歳以下は60万円）まで補助</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_DEAI_URL} {...ext}>しずおかマリッジ</a></td><td className={td}>静岡県と市町</td><td className={td}>マッチングシステムによるお相手探し、相談員による結婚相談、婚活イベント、ライフデザイン相談。20歳以上の独身の方が対象</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHAKYO_CLOSE_URL} {...ext}>磐田市結婚相談所</a></td><td className={td}>磐田市社会福祉協議会</td><td className={td}>令和6年度をもって事業を廃止し、2025年2月28日に閉所（お見合いへの対応は2025年3月31日まで）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の結婚支援の窓口は、こども部 こども未来課 こども政策グループ（磐田市国府台57-7 iプラザ（総合健康福祉会館）3階、電話0538-37-2808）です。磐田市社会福祉協議会は閉所のお知らせの中で、相談の受け皿としてしずおかマリッジを紹介しています。なお、磐田市は婚姻届を提出する方に向けて、イメージキャラクター「しっぺい」をモチーフにした磐田市オリジナル婚姻届を市民課（本庁舎1階）と各支所の市民生活課で配布しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KONKATSU_TOP_URL} {...ext}>磐田市「婚活・結婚支援」</a>・<a href={KOIKATSU_URL} {...ext}>「磐田市恋活イベント」（2026年12月4日更新）</a>・<a href={SHINSEIKATSU_URL} {...ext}>「新婚生活をスタートする世帯を応援します（結婚新生活支援事業助成金）」（2026年8月26日更新）</a>・<a href={KONIN_URL} {...ext}>「婚姻届」（2026年7月17日更新）</a>・<a href={SHAKYO_CLOSE_URL} {...ext}>磐田市社会福祉協議会「磐田市結婚相談所の閉所について（お知らせ）」（令和6年3月6日掲載）</a>・<a href={PREF_DEAI_URL} {...ext}>静岡県「しずおか出会い応援事業」（2026年6月24日更新）</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">磐田市恋活イベントの開催実績（2026年度・2025年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              磐田市は「結婚に関心のある独身の方に安心で信頼できる出会いの場を提供すること」を目的に恋活イベントを開いています。2026年度（令和8年度）は、自分磨きセミナーで準備をしたうえで、別日に恋活イベントに参加する形で実施されました。市の実施報告に掲載された4回は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>イベント（会場）</th><th className={th}>応募者</th><th className={th}>参加者</th><th className={th}>マッチング</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}</td>
                      <td className={td}>{e.name}<br />（{e.venue}）</td>
                      <td className={td}>{e.apply}</td>
                      <td className={td}>男性{e.m}人・女性{e.f}人</td>
                      <td className={td}>{e.match}組</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>4回の合計</td><td className={td}>—</td><td className={td}>—</td><td className={td}>男性{evM}人・女性{evF}人</td><td className={td}>{evMatch}組</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              男性の募集があった10月と11月の回では、男性の応募者が女性の3倍以上でした。11月29日の回は男性79名の応募に対して参加者は18名です。市の令和8年度の交付金実施計画では、過年度の課題として「イベント参加者（特に男性）の出会いの機会への意識が薄い」ことを挙げ、スキルアップ企画と恋活イベントを年各3回、これとは別に規模の大きいイベントを1回開催する計画としています。対象は20歳代〜30歳代の独身者です。
            </p>
            <p>
              2025年度（令和7年度）は5回開催され、参加者は男性{r7M}人・女性{r7F}人の計{r7M + r7F}人、マッチングは計{r7Match}組でした（当サイト集計）。この参加者数は、実施計画に記載された参加者人数の現状値（151人・令和7年度）と一致しています。同計画の令和8年度の目標は180人です。市は、2025年6月22日のイベントでマッチングしたカップルの結婚を、令和5年度のイベントをきっかけとした成婚に続く2組目として公表しています。
            </p>
            <p>
              2026年12月9日時点で、市のページに2027年1月以降のイベントの予定は掲載されていませんでした。参加費と居住要件も実施報告には記載がないため、各回の募集案内でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOIKATSU_URL} {...ext}>磐田市「磐田市恋活イベント」（2026年12月4日更新）</a>・<a href={KEIKAKU_URL} {...ext}>「静岡県地域少子化対策重点推進交付金事業」（2026年6月16日更新）</a>（<a href={KEIKAKU_PDF} {...ext}>令和8年度実施計画書 PDF</a>）（いずれも2026年12月9日確認）。参加者数・マッチング数の合計は、各回の実施報告から当サイトが集計しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">磐田市社会福祉協議会の結婚相談所の閉所としずおかマリッジ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              磐田市社会福祉協議会は、社会福祉を取り巻く状況の変化や結婚に対する価値観の多様化などを理由に、令和6年度をもって結婚相談事業を廃止しました。2024年9月22日に新規・再登録の受付を終え、2025年2月23日を最終開催日として、2025年2月28日に磐田市結婚相談所を閉所しています。当サイトが2026年12月9日に同協議会の公式サイトを「結婚」「婚活」「縁結び」で検索した結果、該当したのはこの閉所のお知らせ1件のみでした。
            </p>
            <p>
              現在、相談員による結婚相談を受けられる公的な窓口は、静岡県と市町が運営する結婚支援拠点「しずおかマリッジ」です。マッチングシステムによるお相手探し、プロフィールの作成から交際中の助言までの結婚相談、県内各地での婚活イベント、結婚後の生活設計に関するライフデザイン相談を提供しており、結婚を希望する20歳以上の独身の方の会員を募集しています。磐田市社会福祉協議会のお知らせでは、登録料が必要であること、センターは静岡駅の近くにあるもののオンラインでの相談もできることが案内されています。
            </p>
            <p>
              しずおかマリッジの公式サイトは2026年12月9日の確認時点でシステムメンテナンス中のため、料金と、磐田市民を対象とした登録料の優待の有無は確認できませんでした。磐田市の公式サイトの「婚活・結婚支援」のページにも、登録料の優待の案内はありませんでした。入会の流れや本登録に必要な書類は、<Link href="/knowledge/numazu/" className="underline">沼津市のページ</Link>でも整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHAKYO_CLOSE_URL} {...ext}>磐田市社会福祉協議会「磐田市結婚相談所の閉所について（お知らせ）」（令和6年3月6日掲載）</a>・<a href={PREF_DEAI_URL} {...ext}>静岡県「しずおか出会い応援事業」（2026年6月24日更新）</a>・<a href={KOIKATSU_URL} {...ext}>磐田市「磐田市恋活イベント」</a>・<a href={MSC_TOP_URL} {...ext}>しずおかマリッジ</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">磐田市の結婚新生活支援事業助成金（2026年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助上限額</td><td className={td}>婚姻日に夫婦の年齢の高い方が29歳以下の場合は60万円、30歳以上39歳以下の場合は30万円。勤務先から住宅手当等の支給を受けている場合は、その額を控除</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>2026年1月1日以降に婚姻届を提出・受理／夫婦の前年（または前々年）の所得の合計が500万円未満（奨学金の返済額は控除可）／婚姻日に夫婦ともに39歳以下／申請時に夫婦の住民票が申請に係る住宅にあること／市税等の滞納がないこと など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座の受講</td><td className={td}>ライフデザイン支援講座、プレコンセプションケアの講座、共家事・共育て講座の受講、または医療機関への妊娠・出産に関する相談のいずれかを、夫婦ともに実施</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>2026年4月1日から申請日までに支払った、住宅取得費用、住宅賃貸費用（賃料・敷金・礼金・共益費・仲介手数料）、引越費用、リフォーム費用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間</td><td className={td}>2026年6月15日から2027年2月末日まで（先着順）。応募が多い場合は年度途中で終了することあり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請方法</td><td className={td}>事前に電話予約（こども未来課 0538-37-2808）のうえ、iプラザ（総合健康福祉会館）3階のこども未来課窓口に書類を提出（郵送不可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>継続申請</td><td className={td}>2025年度に利用して上限額に達しなかった世帯は、差額の範囲で同じ住宅の賃料・共益費を申請可能。国の予算の状況により、2027年度の継続申請がなくなる場合あり</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の令和8年度実施計画では、この事業の総事業費を1,850万円とし、新規38世帯（うち夫婦ともに29歳以下12世帯）と継続補助18世帯を見込んでいます。令和7年度の申請は70世帯の見込み（12月までの実績28世帯）と記載されています。先着順で予算に達した時点で終了する可能性があるため、対象となる方は早めにこども未来課へ電話で相談するのが目安です。静岡県によると、2026年度にこの事業を実施しているのは県内28市町で、隣接する浜松市・袋井市・掛川市・森町も含まれています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>磐田市「新婚生活をスタートする世帯を応援します（結婚新生活支援事業助成金）」（2026年8月26日更新）</a>・<a href={KEIKAKU_PDF} {...ext}>磐田市「令和8年度静岡県地域少子化対策重点推進交付金事業 実施計画書」（PDF）</a>・<a href={PREF_SHINSEI_URL} {...ext}>静岡県「結婚・妊娠・共育ての相談機会提供・支援プログラム（結婚新生活支援事業）」（2026年6月30日更新）</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">磐田市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、磐田市の婚姻件数・離婚件数と、静岡県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>磐田市 婚姻件数</th><th className={th}>磐田市 離婚件数</th><th className={th}>静岡県 婚姻件数</th><th className={th}>県内に占める磐田市の割合</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.iwata}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.pref.toLocaleString("ja-JP")}件</td><td className={td}>{((t.iwata / t.pref) * 100).toFixed(1)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              磐田市の婚姻件数は6年間で{first.iwata - last.iwata}件、約{iwataDrop}%減少し、静岡県全体の減少率（約{prefDrop}%）を上回りました（当サイト算出）。減少の大部分は2019年から2022年にかけてで、2022年以降は545件、542件、566件、540件と、540〜570件程度で推移しています。2025年の{last.iwata}件は1か月あたり約{perMonth}件、県全体の約{share}%にあたり、浜松市・静岡市・富士市・沼津市に次いで県内の市で5番目の件数です（当サイト算出）。市の実施計画に参考指標として記載された「婚姻件数545（R4静岡県人口動態統計）」は、上の表の2022年の値と一致しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>2019年 婚姻件数</th><th className={th}>2025年 婚姻件数</th><th className={th}>減少率</th><th className={th}>2025年 離婚件数</th></tr></thead>
                <tbody>
                  {area.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF]"><td className={td}>{a.area}</td><td className={td}>{a.m2019.toLocaleString("ja-JP")}件</td><td className={td}>{a.m2025.toLocaleString("ja-JP")}件</td><td className={td}>約{pct(a.m2019, a.m2025)}%</td><td className={td}>{a.divorce.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2019年からの減少率は、隣接する市町のうち浜松市（約17.5%）・掛川市（約11.5%）より大きく、袋井市（約26.0%）と同程度でした。婚姻件数は年齢構成や転入・転出などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ESTAT_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（22静岡県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat・CSV）</a>・<a href={ESTAT_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月9日確認）。浜松市は区の合計である「浜松市」の行の値です。割合・減少率・県内の順位・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">磐田市の年代別未婚率と未婚者の男女差（令和2年国勢調査・当サイト算出）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>磐田市 男性</th><th className={th}>磐田市 女性</th><th className={th}>静岡県 男性</th><th className={th}>静岡県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.mRate}</td><td className={td}>{c.fRate}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は「未婚者数 ÷（総数 − 配偶関係不詳）」で計算しました。磐田市の女性の未婚率は、25〜49歳のすべての年代で静岡県・全国を下回っており、30〜34歳は30.1%（静岡県32.3%・全国35.2%）、35〜39歳は18.8%（静岡県20.8%・全国23.6%）でした。男性は25〜34歳で県全体とほぼ同じかわずかに上回り、35〜49歳では県全体を下回っています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>未婚男性</th><th className={th}>未婚女性</th><th className={th}>未婚女性100人あたりの未婚男性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.mNum.toLocaleString("ja-JP")}人</td><td className={td}>{c.fNum.toLocaleString("ja-JP")}人</td><td className={td}>{((c.mNum / c.fNum) * 100).toFixed(1)}人</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>25〜49歳 計</td><td className={td}>{sumM.toLocaleString("ja-JP")}人</td><td className={td}>{sumF.toLocaleString("ja-JP")}人</td><td className={td}>{per100}人</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              磐田市の25〜49歳の未婚者は男性が女性より{(sumM - sumF).toLocaleString("ja-JP")}人多く、未婚女性100人に対して未婚男性は約{Math.round(Number(per100))}人です（当サイト算出）。差は年齢とともに広がり、40〜49歳ではいずれの年齢階級も約2倍です。市の恋活イベントで男性の応募が女性を大きく上回っている状況とも整合します。男性の方は、市のイベントに加えて、県内全域の会員と出会えるしずおかマリッジや、市外の会員も紹介される民間の結婚相談所を併用すると、お相手の候補を広げやすくなります。国勢調査は2020年10月時点の常住地による集計のため、通勤先などを含めた出会いの範囲とは一致しない点にご留意ください。未婚者の男女比の全国的な傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口（e-Stat、Excel）</a>（2026年12月9日確認）。未婚率・合計・比率は同表の国籍総数の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>磐田市恋活イベント</td><td className={td}>市の実施報告には記載なし（各回の募集案内で確認）</td><td className={td}>自分磨きセミナーの後、別日の体験型イベントで交流しマッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>しずおかマリッジ（静岡県と市町）</td><td className={td}>登録料が必要（金額は2026年12月9日時点で公式サイトがメンテナンス中のため未確認）</td><td className={td}>マッチングシステムでの検索と相談員による結婚相談、婚活イベント</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、市の恋活イベントとしずおかマリッジの併用が選択肢になります。ただし、市のイベントは2026年度で4回、対象は20歳代〜30歳代とされており、男性は応募者が定員を大きく上回る回もあります。40歳以上の方や、担当者による継続的なお相手の提案・交際中の助言を重視する方は、民間の結婚相談所と比較して検討するのが目安です。2026年12月9日時点で、磐田市には民間の結婚相談所の入会費用を助成する制度は確認できなかったため、民間を利用する場合の費用は全額自己負担となる前提で比較してください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。各社の料金は<Link href="/compare/" className="underline">料金比較</Link>で整理しています。公的な支援の内容は、<a href={KOIKATSU_URL} {...ext}>磐田市「磐田市恋活イベント」</a>・<a href={SHAKYO_CLOSE_URL} {...ext}>磐田市社会福祉協議会のお知らせ</a>・<a href={PREF_DEAI_URL} {...ext}>静岡県「しずおか出会い応援事業」</a>で、2026年12月9日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">磐田市内の結婚相談所（当サイトのデータベースより）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに2026年9月8日に調査、静岡県内98件）で、住所が磐田市の結婚相談所は次の{dbAgencies.length}件です。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {dbAgencies.map((a) => (
                <li key={a.href}><Link href={a.href} className="underline">{a.name}</Link><span className="text-[#2C2C2C]/55">（磐田市{a.town}）</span></li>
              ))}
            </ul>
            <p>
              隣接する浜松市には同じデータベースで41件が掲載されており、市外のサロンやオンライン面談を行う相談所も含めると選択肢が広がります。静岡県内の一覧は<Link href="/area/shizuoka/" className="text-[#A08447] underline">静岡の結婚相談所一覧</Link>に、オンライン型の相談所は<Link href="/compare/online/" className="text-[#A08447] underline">オンライン結婚相談所の比較</Link>に掲載しています。料金やサービス内容は、各相談所の公式情報でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※当サイトのデータベースは、Googleマップに掲載された情報をもとに当サイトが調査したもので、2026年9月8日時点の内容です。データベースに載っていない相談所もあり、営業状況は変わる場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kisarazu/" className={pill}>木更津市の婚活支援</Link>
            <Link href="/knowledge/hirosaki/" className={pill}>弘前市の婚活支援</Link>
            <Link href="/knowledge/tajimi/" className={pill}>多治見市の婚活支援</Link>
            <Link href="/knowledge/higashihiroshima/" className={pill}>東広島市の婚活支援</Link>
            <Link href="/knowledge/mishima/" className={pill}>三島市の結婚相談所と婚活支援</Link>
            <Link href="/knowledge/numazu/" className={pill}>沼津市の結婚相談所と婚活支援</Link>
            <Link href="/knowledge/fujinomiya/" className={pill}>富士宮市の結婚相談所と婚活支援</Link>
            <Link href="/area/shizuoka/" className={pill}>静岡の結婚相談所一覧</Link>
            <Link href="/knowledge/okazaki/" className={pill}>岡崎市の婚活支援</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の流れ</Link>
            <Link href="/compare/" className={pill}>料金比較</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-13 確認）。
// ・令和8年度恋活プロジェクト（年間を通して恋活イベントを開催・各イベントの約2か月前から募集開始・4回の日時/会場/対象/定員/内容/参加費・6/13・9/26・11/8は「実施済み」表示・1/30（土）恋活×利き茶体験 in ふじえだ）、担当 企画創生部 広域連携課（藤枝市岡出山1-11-1 市役所東館3階・054-643-3229）：藤枝市「令和8年度恋活プロジェクト始動！」（更新日表示 2026年4月1日）
// ・婚活事業の令和8年度実施計画（事業開始 令和5年度・総事業費2,000,000円（寄付金その他の収入予定額667,000円）・恋活スキルアップ＆マッチング 定員20人（男女各10人）参加費無料・恋活イベント 年3回程度 男女各15人・対象25〜35歳の独身者（予定）・イベント前後のセミナーと個別相談窓口・過年度の課題3点・KPI イベント参加者数119人（R6）→110人（R8目標）／引き合わせ成立者数27組（R6）→18組（R8目標）／満足度73.9%（R6）→75%（R8目標）・婚姻年間届出件数401件（R6）→475件（R8目標）・参考指標 婚姻件数488件（R4静岡県人口動態統計））：藤枝市「令和8年度地域少子化重点推進交付金事業実施計画書」（PDF 20260612.pdf）
// ・藤枝市新婚生活サポート補助金（要件・補助上限の表（29歳以下/39歳以下×市内転居/一方転入/両者転入、所得500万円未満/600万円未満）・対象経費・申請期間 令和8年4月1日〜令和9年2月26日（金）・予算額到達で終了・申請窓口 広域連携課・必要書類・講座動画の視聴とアンケートで受講証明書）：藤枝市「藤枝市新婚生活サポート補助金」（2026年4月1日更新）
// ・同 交付要綱（新婚夫婦の定義 令和8年1月1日〜令和9年3月31日に婚姻届受理（静岡県パートナーシップ宣誓制度の受領証交付者を含む）・対象期間 令和8年4月1日〜令和9年3月31日・別表第1/第2・いずれかが30〜39歳なら30〜39歳の上限を適用・第7条の申請期限 令和9年3月15日）：藤枝市「令和8年度 新婚生活サポート補助金要綱」（PDF 20260520.pdf）
// ・同 実施計画（事業開始 平成28年度・総事業費18,000,000円・新規37世帯見込（ともに29歳以下18・その他19）・継続4世帯見込・国基準上限60万円/30万円に対し80万円/50万円は市単費・令和7年度申請見込26世帯（12月まで実績4世帯）・KPI 支給世帯実績/見込142.5%（R5）・認知度70.7%（R6））：藤枝市「令和8年度地域少子化重点推進交付金事業実施計画書」（PDF 20260611.pdf）
// ・ふじのくに出会いサポートセンター「しずおかマリッジ」の案内と入会条件（20歳以上の独身・県内在住/在勤または移住検討・スマートフォンまたはパソコン）：藤枝市「ふじのくに出会いサポートセンターからのお知らせ」（2023年10月5日更新）
// ・しずおかマリッジは県と市町が運営する結婚支援拠点・4つのサービス・20歳以上の独身の方の会員募集：静岡県「しずおか出会い応援事業」（2026年6月24日更新）
// ・しずおかマリッジの登録料（1年10,000円・2年16,000円）と登録に必要なもの：富士宮市「しずおかマリッジ」（2026年11月27日更新）。しずおかマリッジ公式サイトは停止中のため市町のページで確認
// ・システム停止（2026年12月8日16時に緊急停止・不正アクセス被害は現時点で確認されていない・復旧まで1〜2か月程度の見込み）：しずおかマリッジ「【重要】しずおかマリッジホームページと結婚支援システム停止に関する報告とお詫び」（2026年12月9日・PDF）
// ・各サービスの状況（入会申込・マッチングシステム 一時停止中（復旧未定）、入会前相談会・出張登録相談会・予約済みの登録面談 通常どおり、会員向けイベント 1/9掛川・1/20静岡・2/13静岡、電話054-252-3080・受付時間）：しずおかマリッジ【臨時サイト】（株式会社東海道シグマ）
// ・登録優待制度の導入12市町（浜松・沼津・三島・伊東・島田・富士・裾野・伊豆・菊川・牧之原・吉田・川根本町）に藤枝市は含まれない、島田市 1年5,000円/2年5,000円（39歳以下）、川根本町 5,000円/8,000円：しずおかマリッジ「登録優待制度のご案内」（公式サイト停止中のため、ウェブアーカイブの2026年8月14日時点の保存版で確認）
// ・結婚新生活支援の令和8年度実施市町28市町に藤枝市・焼津市・島田市・静岡市・川根本町を含む：静岡県「結婚・妊娠・共育ての相談機会提供・支援プログラム（結婚新生活支援事業）」（2026年6月30日更新）
// ・藤枝市社会福祉協議会の公式サイト（fujieda-shakyo.or.jp）の固定ページ22件（wp-sitemap-posts-page）を取得し、「結婚」「婚活」「縁結」の語を含むページは0件（2026-12-13）。本文では「確認できませんでした」と表記
// ・婚姻件数・離婚件数・出生数（藤枝市・静岡県）、婚姻件数・離婚件数（静岡市・焼津市・島田市・川根本町、2019年・2025年）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（22静岡県）各年（e-Stat CSV）。減少率・割合・県内順位・月平均は当サイト算出。2022年488件は市実施計画書の参考指標と一致、2024年出生数689は同計画書の現状値（R6）と一致
// ・年齢別未婚者数・配偶関係不詳（藤枝市・静岡県・全国、国籍総数）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat、Excel）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出（静岡県・全国の値は /knowledge/iwata/ の掲載値と一致）
// ・住所が藤枝市の相談所2件（婚活結婚相談所ユコル・与左衛門・口コミ9件のため /agency/ 詳細ページあり／藤枝結婚相談所 シバタ事務所・音羽町・口コミ1件のため詳細ページなし）：当サイトDB data-agencies-shizuoka.json（surveyedAt 2026-09-08、県内98件）を住所で数えた結果
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// 確認できなかったこと：令和8年度の恋活イベント各回の参加者数・マッチング数、1月30日の回の募集状況、6月13日の回の参加費の市ページでの記載（実施計画書では無料）、しずおかマリッジの再開時期、現在の登録優待制度の導入市町（公式サイト停止中）、藤枝市社会福祉協議会による結婚相談、民間結婚相談所の利用助成、新婚補助の予算残額

const CITY = "https://www.city.fujieda.shizuoka.jp";
const RENKEI = `${CITY}/soshiki/kikakuzaisei/renkeikoryu/oshirase`;
const KOIKATSU_URL = `${RENKEI}/27196.html`;
const SHINSEIKATSU_URL = `${RENKEI}/16920.html`;
const CITY_MSC_URL = `${RENKEI}/18452.html`;
const FILES = `${CITY}/material/files/group/145`;
const KOIKATSU_PLAN_PDF = `${FILES}/20260612.pdf`;
const SHINSEIKATSU_PLAN_PDF = `${FILES}/20260611.pdf`;
const YOKO_PDF = `${FILES}/20260520.pdf`;
const PREF_DEAI_URL = "https://www.pref.shizuoka.jp/kodomokyoiku/kodomokosodate/shoshika/1022150.html";
const PREF_SHINSEI_URL = "https://www.pref.shizuoka.jp/kodomokyoiku/kodomokosodate/shoshika/1022149.html";
const FUJINOMIYA_MSC_URL = "https://www.city.fujinomiya.lg.jp/1023150000/p000949.html";
const MSC_TOP_URL = "https://www.shizuoka-msc.jp/";
const MSC_TEMP_URL = "https://sigma-jp.co.jp/education/public/shizumari_temporary/";
const MSC_NOTICE_PDF =
  "https://sigma-jp.co.jp/education/wp/wp-content/uploads/2026/12/%E3%80%90%E9%87%8D%E8%A6%81%E3%80%91%E3%81%97%E3%81%9A%E3%81%8A%E3%81%8B%E3%83%9E%E3%83%AA%E3%83%83%E3%82%B8%E3%81%8B%E3%82%89%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B.pdf";
const MSC_YUTAI_ARCHIVE_URL = "https://web.archive.org/web/20260814010229/https://www.shizuoka-msc.jp/news/tourokuyutai/";
const SHAKYO_URL = "https://fujieda-shakyo.or.jp/";
const ESTAT = "https://www.e-stat.go.jp/stat-search/file-download?fileKind=1&statInfId=";
const ESTAT_2025_URL = `${ESTAT}000040503614`;
const ESTAT_2019_URL = `${ESTAT}000031981478`;
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（22静岡県）各年から転記
// statInfId: 2019=000031981478 / 2020=000032118501 / 2021=000032235742 / 2022=000040101495 /
//            2023=000040207088 / 2024=000040320350 / 2025=000040503614
const trend = [
  { year: 2019, fujieda: 580, divorce: 190, birth: 911, pref: 15848 },
  { year: 2020, fujieda: 474, divorce: 206, birth: 836, pref: 13846 },
  { year: 2021, fujieda: 497, divorce: 201, birth: 864, pref: 13341 },
  { year: 2022, fujieda: 488, divorce: 183, birth: 728, pref: 13127 },
  { year: 2023, fujieda: 406, divorce: 179, birth: 720, pref: 12387 },
  { year: 2024, fujieda: 402, divorce: 176, birth: 689, pref: 12316 },
  { year: 2025, fujieda: 432, divorce: 173, birth: 620, pref: 12440 },
];

// 同 2019年・2025年（藤枝市と隣接する市町・静岡県）
const area = [
  { area: "藤枝市", m2019: 580, m2025: 432, divorce: 173 },
  { area: "静岡市", m2019: 3025, m2025: 2556, divorce: 902 },
  { area: "焼津市", m2019: 602, m2025: 513, divorce: 187 },
  { area: "島田市", m2019: 376, m2025: 281, divorce: 125 },
  { area: "川根本町", m2019: 10, m2025: 8, divorce: 5 },
  { area: "静岡県", m2019: 15848, m2025: 12440, divorce: 4759 },
];

// 令和8年度（2026年度）藤枝市 恋活プロジェクト。市のページから転記（2026-12-13 時点）
const events = [
  { date: "2026年6月13日（土）", name: "恋活スキルアップ＆マッチング", venue: "カフェ・バロック（藤枝市前島）", target: "25歳以上35歳以下の独身男女 各10名（抽選）", fee: "市のページに記載なし（実施計画書では無料）", status: "実施済み" },
  { date: "2026年9月26日（土）", name: "恋活×BBQ in ふじえだ", venue: "集合 フジキチはなれ（藤枝駅前3丁目）", target: "25歳以上35歳以下の独身男女 各15名（抽選）", fee: "1,000円", status: "実施済み" },
  { date: "2026年11月8日（日）", name: "恋活×謎解き in ふじえだ", venue: "集合 フジキチはなれ（藤枝駅前3丁目）", target: "30代の独身男女 各15名（抽選）", fee: "500円", status: "実施済み" },
  { date: "2027年1月30日（土）", name: "恋活×利き茶体験 in ふじえだ", venue: "集合 フジキチはなれ（藤枝駅前3丁目）", target: "25歳以上35歳以下の独身男女 各15名（抽選）", fee: "1,000円", status: "予定" },
];

// 藤枝市新婚生活サポート補助金の補助上限（令和8年度）。市のページの表と交付要綱 別表第1・第2から転記
const subsidy = [
  { move: "夫婦が市内で転居", y29: "60万円", y29High: "対象外", y39: "30万円" },
  { move: "夫婦の一方が市外から転入", y29: "70万円", y29High: "15万円", y39: "40万円" },
  { move: "夫婦がともに市外から転入", y29: "80万円", y29High: "30万円", y39: "50万円" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", mRate: "74.7%", fRate: "61.2%", pM: "74.0%", pF: "59.3%", jM: "72.9%", jF: "62.4%", mNum: 2065, fNum: 1620 },
  { age: "30〜34歳", mRate: "47.7%", fRate: "32.6%", pM: "49.0%", pF: "32.3%", jM: "47.4%", jF: "35.2%", mNum: 1536, fNum: 1072 },
  { age: "35〜39歳", mRate: "31.1%", fRate: "19.7%", pM: "35.4%", pF: "20.8%", jM: "34.5%", jF: "23.6%", mNum: 1273, fNum: 812 },
  { age: "40〜44歳", mRate: "28.1%", fRate: "17.1%", pM: "30.0%", pF: "16.9%", jM: "29.1%", jF: "19.4%", mNum: 1374, fNum: 811 },
  { age: "45〜49歳", mRate: "26.8%", fRate: "15.6%", pM: "28.3%", pF: "15.6%", jM: "27.2%", jF: "17.6%", mNum: 1454, fNum: 834 },
];

// 当サイトDBに収録している、所在地が藤枝市の結婚相談所（2026-09-08 調査時点）。詳細ページは口コミ3件以上のみ
const dbAgencies = [
  { name: "婚活結婚相談所ユコル", town: "与左衛門", href: "/agency/婚活結婚相談所ユコル-e9c4/" as string | null },
  { name: "藤枝結婚相談所 シバタ事務所", town: "音羽町", href: null as string | null },
];

export const metadata: Metadata = {
  title: "藤枝市の婚活｜市の恋活イベントは2027年1月30日に今年度4回目、新婚補助は転入世帯で最大80万円",
  description:
    "藤枝市の婚活支援を公式情報で整理しています。市の恋活イベント（25〜35歳、次回は2027年1月30日予定）、新婚生活サポート補助金（最大80万円）、しずおかマリッジのシステム停止の状況、婚姻件数（2019年580件→2025年432件）と未婚率をまとめています。",
  alternates: { canonical: "/knowledge/fujieda/" },
};

const faqs = [
  {
    q: "藤枝市に公的な結婚相談所はありますか？",
    a: "藤枝市の公式サイトでは、静岡県と県内市町が運営する「ふじのくに出会いサポートセンター（しずおかマリッジ）」を案内しています。センターは静岡市葵区にあり、藤枝市内に常設の窓口はありません。2026年12月13日に藤枝市社会福祉協議会の公式サイトを確認したところ、結婚相談の案内は確認できませんでした。なお、しずおかマリッジは2026年12月8日からシステムを停止しており、新規の入会申込は一時停止中（復旧未定）です。入会前相談会と出張登録相談会は通常どおり実施されています。",
  },
  {
    q: "藤枝市の恋活イベントには誰が参加できますか？",
    a: "藤枝市の「令和8年度恋活プロジェクト」では、4回のうち3回が25歳以上35歳以下、11月8日の回が30代の独身男女を対象としています。定員は各回男女各10〜15名で、応募者多数の場合は抽選です。2027年1月30日（土）の「恋活×利き茶体験 in ふじえだ」が今年度4回目の予定で、参加費は1,000円です。各イベントの募集は約2か月前に始まると案内されています。市のページには居住地の要件の記載はありませんでした。",
  },
  {
    q: "藤枝市の新婚生活サポート補助金はいくらもらえますか？",
    a: "上限は夫婦の年齢と、婚姻を機に市外から転入したかどうかで変わります。夫婦の合計所得が500万円未満の場合、夫婦ともに29歳以下は60万円（市内転居）〜80万円（夫婦で転入）、いずれかが30〜39歳の場合は30万円〜50万円です。夫婦ともに29歳以下で一方または双方が転入した世帯は、所得500万円以上600万円未満でも15万円または30万円が上限となります。申請期間は市のページでは2027年2月26日（金）までで、予算額に達した時点で受付を終了します。",
  },
  {
    q: "藤枝市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計によると、藤枝市の婚姻件数は2019年の580件から2025年は432件となり、約25.5%減少しました（当サイト算出）。静岡県全体の減少率（約21.5%）より大きい減り方です。一方、2024年の402件から2025年は432件に増えました。2025年の件数は県内23市のうち掛川市と並んで7番目です（当サイト算出）。",
  },
  {
    q: "藤枝市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査によると、藤枝市の25〜49歳の未婚者は男性7,702人、女性5,149人で、未婚女性100人に対して未婚男性は約150人です（当サイト算出）。一方、配偶関係「不詳」を除いて算出した男性の未婚率は、30〜49歳のすべての年代で静岡県全体を下回っています。女性の未婚率は25〜49歳のすべての年代で全国を下回っています。",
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
  headline: "藤枝市で婚活をする方へ：市の恋活プロジェクト、新婚生活サポート補助金、しずおかマリッジの利用状況、婚姻件数と未婚率",
  description:
    "藤枝市の令和8年度恋活プロジェクト（4回の日程・対象・参加費と実施計画）、新婚生活サポート補助金（転入世帯で最大80万円）、しずおかマリッジの料金とシステム停止の状況、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/fujieda/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "藤枝市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/fujieda/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeFujieda() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const prev = trend[trend.length - 2];
  const fujiedaDrop = pct(first.fujieda, last.fujieda);
  const prefDrop = pct(first.pref, last.pref);
  const share = ((last.fujieda / last.pref) * 100).toFixed(1);
  const perMonth = (last.fujieda / 12).toFixed(0);
  const sumM = census.reduce((s, c) => s + c.mNum, 0);
  const sumF = census.reduce((s, c) => s + c.fNum, 0);
  const per100 = ((sumM / sumF) * 100).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "藤枝市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          藤枝市で婚活をする方へ：市の恋活プロジェクト、新婚生活サポート補助金、しずおかマリッジの利用状況、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月13日（藤枝市の恋活プロジェクト・新婚生活サポート補助金・ふじのくに出会いサポートセンターの各ページと交付金事業の実施計画書、静岡県の結婚支援のページ、しずおかマリッジの臨時サイトは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />藤枝市の婚活支援は、市の恋活プロジェクトと、転入世帯を手厚くした新婚生活サポート補助金が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>藤枝市は<strong>25〜35歳の独身の方を主な対象とする恋活イベント</strong>を年間を通して開いています。2026年度は4回の予定で、3回が実施済み、<strong>4回目は2027年1月30日（土）の「恋活×利き茶体験 in ふじえだ」</strong>（男女各15名・抽選・参加費1,000円）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は<strong>新婚生活サポート補助金</strong>を利用できます。国の基準（上限60万円・30万円）に市が独自に上乗せしており、婚姻を機に<strong>夫婦で市外から転入した29歳以下の世帯は最大80万円</strong>です。申請期間は市のページでは2027年2月26日までです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市が案内する県の結婚支援センター<strong>「しずおかマリッジ」は、2026年12月8日からシステムを停止</strong>しており、新規の入会申込は一時停止中です（復旧まで1〜2か月程度の見込み）。藤枝市はしずおかマリッジの登録料の優待制度を導入していません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の藤枝市の婚姻件数は<strong>{last.fujieda}件</strong>で、2019年から約{fujiedaDrop}%減りました（県全体は約{prefDrop}%減）。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜709,500円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">藤枝市から利用できる公的な結婚支援の一覧（2026年12月13日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              藤枝市の公式サイト、藤枝市社会福祉協議会の公式サイト、静岡県の結婚支援のページ、しずおかマリッジの臨時サイトを当サイトで2026年12月13日に確認し、藤枝市にお住まいの方が利用できる主な支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>支援</th><th className={th}>運営</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KOIKATSU_URL} {...ext}>令和8年度恋活プロジェクト</a></td><td className={td}>藤枝市（広域連携課）</td><td className={td}>恋活イベントを年4回開催（2026年度）。主な対象は25〜35歳の独身男女で、抽選制</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHINSEIKATSU_URL} {...ext}>藤枝市新婚生活サポート補助金</a></td><td className={td}>藤枝市（広域連携課）</td><td className={td}>新婚世帯の住居費・引っ越し費用・リフォーム費用を補助。上限は30万円〜80万円（年齢・転入の有無・所得で異なる）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CITY_MSC_URL} {...ext}>ふじのくに出会いサポートセンター（しずおかマリッジ）</a></td><td className={td}>静岡県と県内市町</td><td className={td}>マッチングシステムによるお相手探し、相談員による結婚相談、婚活イベント。2026年12月8日からシステム停止中で、新規の入会申込は一時停止</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の結婚支援の窓口は、企画創生部 広域連携課（藤枝市岡出山1-11-1 藤枝市役所東館3階、電話054-643-3229）です。恋活プロジェクト、新婚生活サポート補助金、しずおかマリッジの案内を同じ課が担当しています。
            </p>
            <p>
              <a href={SHAKYO_URL} {...ext}>藤枝市社会福祉協議会の公式サイト</a>の固定ページ22件を当サイトで確認したところ、結婚相談の案内は確認できませんでした（2026年12月13日時点）。市独自の結婚相談窓口と、民間の結婚相談所の入会費用を助成する制度も、市の公式サイトでは確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOIKATSU_URL} {...ext}>藤枝市「令和8年度恋活プロジェクト始動！」</a>・<a href={SHINSEIKATSU_URL} {...ext}>「藤枝市新婚生活サポート補助金」（2026年4月1日更新）</a>・<a href={CITY_MSC_URL} {...ext}>「ふじのくに出会いサポートセンターからのお知らせ」（2023年10月5日更新）</a>・<a href={PREF_DEAI_URL} {...ext}>静岡県「しずおか出会い応援事業」（2026年6月24日更新）</a>・<a href={MSC_TEMP_URL} {...ext}>しずおかマリッジ【臨時サイト】</a>（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">藤枝市の恋活プロジェクト（2026年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              藤枝市は、結婚を希望する方に出会いの機会を提供するため、年間を通して恋活イベントを開いています。市のページに掲載されている2026年度（令和8年度）の年間スケジュールは次のとおりです。各イベントの募集は、開催の約2か月前に始まると案内されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>イベント（会場）</th><th className={th}>対象・定員</th><th className={th}>参加費</th><th className={th}>状況</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}</td>
                      <td className={td}>{e.name}<br />（{e.venue}）</td>
                      <td className={td}>{e.target}</td>
                      <td className={td}>{e.fee}</td>
                      <td className={td}>{e.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              6月の「恋活スキルアップ＆マッチング」は、男性のみを対象としたスキルアップセミナーとマッチングを組み合わせた回です。9月以降の3回は、BBQ・謎解き・利き茶体験といった体験型の企画に、個別トークとマッチングを組み合わせています。
            </p>
            <p>
              市の令和8年度の交付金実施計画書では、この婚活事業（令和5年度開始）の総事業費を200万円とし、対象を25歳から35歳の独身者（予定）としています。過年度の課題として、男性の参加希望者は多い一方で女性の参加者が集まりにくいこと、婚活していることを周囲に知られたくないという理由で婚活色の強いイベントが敬遠されやすいこと、参加者へのフォローアップの方法を挙げており、婚活以外も楽しめる企画とすることや、イベント前後のセミナーと希望者向けの個別相談窓口を設けることを計画しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>実施計画書の指標</th><th className={th}>現状値（令和6年度）</th><th className={th}>目標値（令和8年度）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>イベント参加者数</td><td className={td}>119人</td><td className={td}>110人</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>引き合わせ成立者数</td><td className={td}>27組</td><td className={td}>18組</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>事業に対する満足度</td><td className={td}>73.9%</td><td className={td}>75%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>婚姻年間届出件数（市全体）</td><td className={td}>401件</td><td className={td}>475件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2026年度の各回の参加者数とマッチング数は、2026年12月13日時点で市のページに掲載されておらず、確認できませんでした。2027年1月30日の回の募集状況と、参加者の居住地の要件も市のページには記載がないため、申込みの前に広域連携課（054-643-3229）でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOIKATSU_URL} {...ext}>藤枝市「令和8年度恋活プロジェクト始動！」（更新日の表示は2026年4月1日）</a>・<a href={KOIKATSU_PLAN_PDF} {...ext}>「令和8年度地域少子化重点推進交付金事業実施計画書」（婚活事業・PDF）</a>（いずれも2026年12月13日確認）。6月13日の回の参加費は市のページに記載がなく、実施計画書に「参加費：無料」と記載されています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">しずおかマリッジ（ふじのくに出会いサポートセンター）の料金と停止の状況</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              藤枝市は、静岡県と県内市町が運営する「ふじのくに出会いサポートセンター」の婚活マッチングサービス「しずおかマリッジ」を市民向けに案内しています。入会条件は、結婚を希望する20歳以上の独身の方で、静岡県内に在住・在勤または将来的に静岡県への移住を考えている方、スマートフォンまたはパソコンを持っている方です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録料</td><td className={td}>1年間 10,000円、2年間 16,000円（途中退会の場合も返金なし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録に必要なもの</td><td className={td}>写真付きの身分証明書、本籍地の市町村が発行する独身証明書、直近の所得を確認できる書類（所得証明書・確定申告書の控え・源泉徴収票など）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>藤枝市の登録優待</td><td className={td}>導入市町の一覧に藤枝市は含まれていない（隣接する島田市・川根本町は導入）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年12月13日時点の状況</td><td className={td}>入会申込・マッチングシステム・日時未確定のお見合いは一時停止中（復旧未定）。入会前相談会・出張登録相談会・予約済みの登録面談・日時と場所が確定済みのお見合いは通常どおり実施。しずおかマリッジ主催のイベント・セミナーの申込みは受付中</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>しずおかマリッジ（電話054-252-3080、受付 月〜水 12時〜20時・土日祝 10時〜18時）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              しずおかマリッジの発表によると、システム管理の委託先で、同じシステムを利用する他の自治体の結婚支援システムに不正アクセスがあったことを受け、2026年12月8日（火）16時にシステムを緊急停止しました。しずおかマリッジでは現時点で不正アクセスの被害は確認されていないとしたうえで、復旧までに1〜2か月程度を要する見込みと公表しています。臨時サイトには、2027年1月9日（掛川市）、1月20日（静岡市）、2月13日（静岡市）の会員限定イベントが掲載されています。
            </p>
            <p>
              しずおかマリッジの登録料の一部を市町が補助する「登録優待制度」は、公式サイトに掲載されていた導入市町の一覧（ウェブアーカイブに保存された2026年8月14日時点の版）で12市町が導入しており、藤枝市は含まれていません。隣接する市町では、島田市が39歳以下の方を対象に1年会員・2年会員とも5,000円、川根本町が1年会員5,000円・2年会員8,000円を補助しています（いずれも各市町の住民が対象）。公式サイトが停止中のため、2026年12月13日時点の一覧は確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_MSC_URL} {...ext}>藤枝市「ふじのくに出会いサポートセンターからのお知らせ」（2023年10月5日更新）</a>・<a href={FUJINOMIYA_MSC_URL} {...ext}>富士宮市「しずおかマリッジ」（2026年11月27日更新、登録料と必要書類）</a>・<a href={MSC_TEMP_URL} {...ext}>しずおかマリッジ【臨時サイト】</a>・<a href={MSC_NOTICE_PDF} {...ext}>「【重要】しずおかマリッジホームページと結婚支援システム停止に関する報告とお詫び」（2026年12月9日・PDF）</a>・<a href={MSC_YUTAI_ARCHIVE_URL} {...ext}>しずおかマリッジ「登録優待制度のご案内」（ウェブアーカイブ 2026年8月14日保存）</a>（いずれも2026年12月13日確認）。<a href={MSC_TOP_URL} {...ext}>しずおかマリッジ公式サイト</a>は同日時点でシステムメンテナンス中のため閲覧できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">藤枝市新婚生活サポート補助金（2026年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              藤枝市の新婚生活サポート補助金は、補助の上限が夫婦の年齢・夫婦の合計所得・婚姻を機に市外から転入したかどうかの組み合わせで決まります。市のページの表と交付要綱の別表から転記した上限額は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>転居・転入の区分</th><th className={th}>夫婦ともに29歳以下<br />所得500万円未満</th><th className={th}>夫婦ともに29歳以下<br />所得500万円以上600万円未満</th><th className={th}>いずれかが30〜39歳<br />所得500万円未満</th></tr></thead>
                <tbody>
                  {subsidy.map((s) => (
                    <tr key={s.move} className="border-t border-[#E5DCCF]"><td className={td}>{s.move}</td><td className={td}>{s.y29}</td><td className={td}>{s.y29High}</td><td className={td}>{s.y39}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（令和8年度に新規で申請する場合）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>2026年1月1日〜2027年3月31日に婚姻届が受理された夫婦（静岡県パートナーシップ宣誓制度の受領証の交付を受けた方を含む）／藤枝市内に同居／婚姻日に夫婦ともに39歳以下／住宅に1年以上生活する意思がある／夫婦所得500万円未満（夫婦ともに29歳以下で、一方または双方が婚姻を機に市外から転入した場合は600万円未満。貸与型奨学金の返済額は所得から控除）／市税の滞納がない／過去に国の結婚新生活支援事業による補助を受けていない など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座の受講</td><td className={td}>静岡県のページに掲載された結婚・妊娠・共育ての講座動画のうち1つを視聴し、アンケートに回答して受講証明書を印刷・提出</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>夫婦が同居を始めた後に支払った住宅取得費用、住宅賃貸費用（賃料・敷金・礼金・共益費・仲介手数料。住宅手当分は差し引き）、引っ越し業者・運送業者への引っ越し費用、リフォーム費用（倉庫・車庫・外構工事・電化製品の設置を除く）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間・窓口</td><td className={td}>市のページでは2026年4月1日〜2027年2月26日（金）。交付申請額が予算額に達した時点で受付終了。申請窓口は広域連携課</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>継続申請</td><td className={td}>令和7年度に交付決定を受け、上限額に満たなかった夫婦で、引き続き藤枝市に住んでいる場合は、上限額から昨年度の交付確定額を差し引いた額まで申請可能</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              静岡県のページによると、結婚新生活支援事業の国の基準の上限は、夫婦の年齢の高い方が29歳以下の世帯で60万円、39歳以下の世帯で30万円です。藤枝市の実施計画書では、29歳以下で80万円、39歳以下で50万円とする上乗せ分と所得要件の緩和分を市の単独費用で実施するとしています。上の表のとおり、上乗せの対象は婚姻を機に市外から転入した世帯で、夫婦がともに市内で転居する場合の上限は国の基準と同じ60万円・30万円です。2026年度にこの事業を実施している県内28市町には、隣接する静岡市・焼津市・島田市・川根本町も含まれています。
            </p>
            <p>
              市の令和8年度実施計画書では、この事業（平成28年度開始）の総事業費を1,800万円とし、新規37世帯（うち夫婦ともに29歳以下18世帯）と継続4世帯を見込んでいます。令和7年度の申請は26世帯の見込み（12月までの実績4世帯）と記載されています。
            </p>
            <p>
              なお、交付要綱（第7条）には申請の期限が2027年3月15日と記載されており、市のページの申請期限（2027年2月26日）と異なります。市のページでは、期限に間に合わない場合は事前に相談するよう案内されています。予算の残額も公式サイトでは確認できなかったため、申請を予定している方は早めに広域連携課（054-643-3229）へご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>藤枝市「藤枝市新婚生活サポート補助金」（2026年4月1日更新）</a>・<a href={YOKO_PDF} {...ext}>「令和8年度 新婚生活サポート補助金要綱」（PDF）</a>・<a href={SHINSEIKATSU_PLAN_PDF} {...ext}>「令和8年度地域少子化重点推進交付金事業実施計画書」（ふじえだ新婚生活サポート事業・PDF）</a>・<a href={PREF_SHINSEI_URL} {...ext}>静岡県「結婚・妊娠・共育ての相談機会提供・支援プログラム（結婚新生活支援事業）」（2026年6月30日更新）</a>（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">藤枝市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、藤枝市の婚姻件数・離婚件数・出生数と、静岡県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>藤枝市 婚姻件数</th><th className={th}>藤枝市 離婚件数</th><th className={th}>藤枝市 出生数</th><th className={th}>静岡県 婚姻件数</th><th className={th}>県内に占める藤枝市の割合</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.fujieda}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth}人</td><td className={td}>{t.pref.toLocaleString("ja-JP")}件</td><td className={td}>{((t.fujieda / t.pref) * 100).toFixed(1)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              藤枝市の婚姻件数は6年間で{first.fujieda - last.fujieda}件、約{fujiedaDrop}%減少し、静岡県全体の減少率（約{prefDrop}%）を上回りました（当サイト算出）。2023年は406件、2024年は402件と400件前後まで減りましたが、2025年は前年より{last.fujieda - prev.fujieda}件多い{last.fujieda}件でした。2025年の件数は1か月あたり約{perMonth}件、県全体の約{share}%にあたり、県内23市のうち掛川市と並んで7番目です（当サイト算出）。出生数は2019年の911人から2025年は620人に減少しました。
            </p>
            <p>
              市の実施計画書に参考指標として記載された「婚姻件数488（R4静岡県人口動態統計）」は、上の表の2022年の値と一致しています。同計画書の「婚姻年間届出件数」の現状値（令和6年度401件）は市への届出件数で、人口動態統計の2024年の値（402件）とは集計の対象・期間が異なります。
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
              2019年からの減少率は、隣接する静岡市（約15.5%）・焼津市（約14.8%）より大きく、島田市（約25.3%）と同程度でした。川根本町は件数が少ないため、減少率の比較には適していません。婚姻件数は年齢構成や転入・転出などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ESTAT_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（22静岡県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat・CSV）</a>・<a href={ESTAT_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月13日確認）。割合・減少率・県内の順位・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">藤枝市の年代別未婚率と未婚者の男女差（令和2年国勢調査・当サイト算出）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>藤枝市 男性</th><th className={th}>藤枝市 女性</th><th className={th}>静岡県 男性</th><th className={th}>静岡県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.mRate}</td><td className={td}>{c.fRate}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は「未婚者数 ÷（総数 − 配偶関係不詳）」で計算しました。藤枝市の男性の未婚率は、25〜29歳では74.7%と静岡県（74.0%）・全国（72.9%）をやや上回りますが、30〜49歳のすべての年代で静岡県を下回り、35〜39歳は31.1%（静岡県35.4%・全国34.5%）でした。女性の未婚率は静岡県とおおむね同じ水準で、25〜49歳のすべての年代で全国を下回っています。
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
              藤枝市の25〜49歳の未婚者は男性が女性より{(sumM - sumF).toLocaleString("ja-JP")}人多く、未婚女性100人に対して未婚男性は約{Math.round(Number(per100))}人です（当サイト算出）。差は年齢とともに広がり、25〜29歳の約128人に対して、45〜49歳では約174人です。市の実施計画書が課題として挙げている「男性の参加希望者は多いが、女性の参加者は集まりにくい」という状況とも整合します。男性の方は、市のイベントに加えて、県内全域の会員と出会えるしずおかマリッジ（再開後）や、市外の会員も紹介される民間の結婚相談所を併用すると、お相手の候補を広げやすくなります。国勢調査は2020年10月時点の常住地による集計のため、通勤先などを含めた出会いの範囲とは一致しない点にご留意ください。未婚者の男女比の全国的な傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口（e-Stat、Excel）</a>（2026年12月13日確認）。未婚率・合計・比率は同表の国籍総数の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>藤枝市の恋活イベント</td><td className={td}>1回500円〜1,000円（2026年度の市の案内による）</td><td className={td}>体験型イベントでの個別トーク・フリータイムの後、マッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>しずおかマリッジ（静岡県と市町）</td><td className={td}>登録料 1年10,000円・2年16,000円（藤枝市の優待なし）。2026年12月13日時点で新規入会申込は一時停止中</td><td className={td}>マッチングシステムでの検索と相談員による結婚相談、婚活イベント</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜709,500円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、市の恋活イベントとしずおかマリッジの併用が選択肢になります。ただし、市のイベントは2026年度で4回、主な対象は25〜35歳で、しずおかマリッジは再開時期が未定です。36歳以上の方や、担当者による継続的なお相手の提案・交際中の助言を重視する方は、民間の結婚相談所と比較して検討するのが目安です。2026年12月13日時点で、藤枝市には民間の結婚相談所の入会費用を助成する制度は確認できなかったため、民間を利用する場合の費用は全額自己負担となる前提で比較してください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。各社の料金は<Link href="/compare/" className="underline">料金比較</Link>で整理しています。公的な支援の内容は、<a href={KOIKATSU_URL} {...ext}>藤枝市「令和8年度恋活プロジェクト始動！」</a>・<a href={FUJINOMIYA_MSC_URL} {...ext}>富士宮市「しずおかマリッジ」</a>・<a href={MSC_TEMP_URL} {...ext}>しずおかマリッジ【臨時サイト】</a>で、2026年12月13日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">藤枝市内の結婚相談所（当サイトのデータベースより）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに2026年9月8日に調査、静岡県内98件）で、住所が藤枝市の結婚相談所は次の{dbAgencies.length}件です。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {dbAgencies.map((a) => (
                <li key={a.name}>
                  {a.href ? <Link href={a.href} className="underline">{a.name}</Link> : <span>{a.name}</span>}
                  <span className="text-[#2C2C2C]/55">（藤枝市{a.town}）</span>
                </li>
              ))}
            </ul>
            <p>
              藤枝結婚相談所 シバタ事務所は、掲載されている情報が少ないため、当サイトでは詳細ページを設けていません。市外のサロンやオンライン面談を行う相談所も含めると選択肢が広がります。静岡県内の一覧は<Link href="/area/shizuoka/" className="text-[#A08447] underline">静岡の結婚相談所一覧</Link>に、オンライン型の相談所は<Link href="/compare/online/" className="text-[#A08447] underline">オンライン結婚相談所の比較</Link>に掲載しています。料金やサービス内容は、各相談所の公式情報でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※当サイトのデータベースは、Googleマップに掲載された情報をもとに当サイトが調査したもので、2026年9月8日時点の内容です。データベースに載っていない相談所もあり、営業状況は変わる場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/nobeoka/" className={pill}>延岡市の婚活支援</Link>
            <Link href="/knowledge/izumisano/" className={pill}>泉佐野市の婚活支援</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活（AIマッチング）</Link>
            <Link href="/area/shizuoka/" className={pill}>静岡の結婚相談所一覧</Link>
            <Link href="/knowledge/iwata/" className={pill}>磐田市の婚活支援</Link>
            <Link href="/knowledge/numazu/" className={pill}>沼津市の結婚相談所と婚活支援</Link>
            <Link href="/knowledge/mishima/" className={pill}>三島市の結婚相談所と婚活支援</Link>
            <Link href="/knowledge/fujinomiya/" className={pill}>富士宮市の結婚相談所と婚活支援</Link>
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

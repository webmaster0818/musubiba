import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-03 確認）。
// ・JR千葉駅の所在地（千葉市中央区新千葉一丁目）：公益財団法人交通エコロジー・モビリティ財団「らくらくおでかけネット」千葉駅
// ・千葉市が独身の方にお相手を紹介する結婚相談・市主催の婚活イベントが確認できないこと：2026-12-03 に当サイトが千葉市公式サイト（住宅政策課・保健統計・こども未来局の各ページ）、千葉県の交付金事業一覧、Web検索（site:city.chiba.jp 婚活 等）で確認した範囲（本文では「確認できませんでした（2026年12月3日時点）」と表記）
// ・令和8年度 地域少子化対策重点推進交付金の県内実施38市町村・結婚新生活支援30市町村・千葉市の掲載事業（千葉市団地住替え支援事業（新婚世帯）・千葉市育児支援事業）：千葉県「令和8年度地域少子化対策重点推進交付金」（ページ番号859528・2026年8月27日更新）
// ・千葉県の令和8年度の県事業（ライフデザインセミナー・千葉県広域連携婚活支援事業（対象エリアを限定）・結婚支援コンシェルジュ・若者の仲間づくり支援事業（ちば部）等）：千葉県「地域少子化対策重点推進交付金の活用について」（ページ番号2604・2026年9月24日更新）
// ・ちばメタ婚（令和8年1月18日・メタバース・県内在住在勤の20代30代・男女各12名・参加費1,000円）：千葉県「メタバースを活用した婚活支援モデル事業の実施について（令和8年1月18日開催）」（2026年1月7日更新）
// ・千葉市結婚新生活支援事業は転居先を市内の高経年住宅団地に限定：千葉市「千葉市結婚新生活支援事業」（2025年5月20日更新）
// ・団地住替え支援事業（新婚世帯）の補助額（最大30万円／夫婦とも29歳以下は最大60万円）・申請期間（令和8年6月1日〜令和9年2月28日消印有効、持参は2月26日まで）・申請状況（令和8年10月1日現在：所得500万以上等 80%未満／所得500万未満 10%未満）・要件・対象費用・郵送可・住宅政策課 043-245-5809：千葉市「団地住替え支援事業（新婚世帯）」（2026年10月2日更新）
// ・中央区の対象団地は東千葉地区（東千葉1〜3丁目の一部）のみ：同ページ掲載「高経年住宅団地一覧」（PDF）
// ・総事業費6,300,000円・事業開始平成30年度・申請見込18世帯（29歳以下3世帯）・令和7年度12月までの実績6世帯・支給実績の割合64%（R6）・婚姻件数3,917件（R6）：同ページ掲載「実施計画書（地域少子化対策重点推進交付金）」（PDF）
// ・千葉市・各区の婚姻件数・婚姻率（令和6年）、区別人口（令和6年10月1日推計）、初婚夫妻の割合・平均初婚年齢、千葉市（平成12年〜令和6年）・中央区（平成26年〜令和6年）の婚姻件数の推移：千葉市「千葉市保健統計（令和6年統計）」（2026年3月31日更新）表1-1・表1-2（Excel）・第7節 婚姻統計（PDF）。増減・1か月あたり件数・中央区の割合は当サイト算出
// ・令和7年の千葉市の婚姻件数4,024件（速報）・婚姻率4.0：千葉市「令和7年合計特殊出生率等（速報数）の統計データ」（2026年6月4日更新）
// ・千葉市中央区・千葉市・千葉県・全国の年齢別未婚者数・配偶関係不詳：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat、国籍総数）。未婚率（配偶関係不詳を除いて算出）・人数の合計・差・比率は当サイト算出
// ・千葉市中央区内の相談所（名称・所在地）：当サイトの相談所データベース data-agencies-chiba.json（Googleマップの公開情報、2026年9月2日取得）で所在地が千葉市中央区の14件。うち個別ページあり（indexableAgencies の条件 count>=3）の11件を掲載し、残り3件は件数のみ。料金・評点は掲載しない
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.chiba.jp";
const DANCHI_URL = `${CITY}/toshi/kenchiku/jutakuseisaku/danchisumikaekekkon.html`;
const DANCHI_LIST_PDF = `${CITY}/toshi/kenchiku/jutakuseisaku/documents/danchiichiran.pdf`;
const DANCHI_PLAN_PDF = `${CITY}/toshi/kenchiku/jutakuseisaku/documents/r8_jisshikeikakusho.pdf`;
const SHINSEIKATSU_URL = `${CITY}/toshi/kenchiku/jutakuseisaku/kekkonshinseikatsu.html`;
const HOKEN_URL = `${CITY}/hokenfukushi/somu/documents/hokentokei2025.html`;
const HOKEN_XLSX_URL = `${CITY}/hokenfukushi/somu/documents/documents/6hyou1-11-2.xlsx`;
const HOKEN_KONIN_PDF = `${CITY}/hokenfukushi/somu/documents/documents/chibashihokentokei24p7.pdf`;
const SOKUHOU7_URL = `${CITY}/hokenfukushi/somu/7jinkoudoutaisokuhou.html`;
const PREF_R8_LIST_URL = "https://www.pref.chiba.lg.jp/kosodate/shoshikataisaku/r8sicyousonzigyou.html";
const PREF_KOUFUKIN_URL = "https://www.pref.chiba.lg.jp/kosodate/syousikakouhukin.html";
const PREF_METAKON_URL = "https://www.pref.chiba.lg.jp/kosodate/press/2025/03metakon2025.html";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";
const STATION_URL = "https://www.ecomo-rakuraku.jp/ja/station/%E5%8D%83%E8%91%89/";

// 千葉市保健統計（令和6年統計）表1-2 中央区（実数・率）。婚姻率は人口千対で、小数第2位を四捨五入
const chuoTrend = [
  { year: "平成26年", kon: 1297, rate: "6.4" },
  { year: "平成27年", kon: 1303, rate: "6.4" },
  { year: "平成28年", kon: 1344, rate: "6.5" },
  { year: "平成29年", kon: 1287, rate: "6.2" },
  { year: "平成30年", kon: 1274, rate: "6.1" },
  { year: "令和元年", kon: 1316, rate: "6.2" },
  { year: "令和2年", kon: 1250, rate: "5.9" },
  { year: "令和3年", kon: 1273, rate: "6.0" },
  { year: "令和4年", kon: 1290, rate: "6.0" },
  { year: "令和5年", kon: 1238, rate: "5.8" },
  { year: "令和6年", kon: 1326, rate: "6.1" },
];

// 同 表1-2 千葉市（実数）。令和7年は千葉市「令和7年合計特殊出生率等（速報数）」の速報値
const cityTrend = [
  { year: "平成26年", kon: "4,699" },
  { year: "平成30年", kon: "4,317" },
  { year: "令和元年", kon: "4,434" },
  { year: "令和2年", kon: "3,959" },
  { year: "令和3年", kon: "3,875" },
  { year: "令和4年", kon: "3,872" },
  { year: "令和5年", kon: "3,772" },
  { year: "令和6年", kon: "3,917" },
  { year: "令和7年（速報）", kon: "4,024" },
];

// 同 表1-1・第7節（令和6年）。人口は令和6年10月1日現在推計人口（千葉市・区別は政策企画課統計室、千葉県・全国は総務省統計局の日本人人口）
const wards = [
  { area: "中央区", pop: "218,269", kon: "1,326", rate: "6.1", first: "81.1%", ageM: "31.4", ageF: "29.8" },
  { area: "花見川区", pop: "177,232", kon: "735", rate: "4.1", first: "77.6%", ageM: "31.2", ageF: "29.5" },
  { area: "稲毛区", pop: "160,436", kon: "571", rate: "3.6", first: "76.0%", ageM: "32.0", ageF: "30.1" },
  { area: "若葉区", pop: "144,616", kon: "501", rate: "3.5", first: "68.9%", ageM: "31.6", ageF: "29.7" },
  { area: "緑区", pop: "128,938", kon: "443", rate: "3.4", first: "72.0%", ageM: "31.5", ageF: "30.7" },
  { area: "美浜区", pop: "155,107", kon: "341", rate: "2.2", first: "70.1%", ageM: "33.3", ageF: "31.6" },
  { area: "千葉市", pop: "984,598", kon: "3,917", rate: "4.0", first: "76.1%", ageM: "31.7", ageF: "30.0" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", cM: "76.2%", cF: "66.2%", sM: "74.9%", sF: "64.3%", pM: "74.1%", pF: "63.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: "48.6%", cF: "38.4%", sM: "47.8%", sF: "35.6%", pM: "48.2%", pF: "35.2%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: "37.0%", cF: "27.4%", sM: "35.5%", sF: "23.8%", pM: "35.9%", pF: "23.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: "31.2%", cF: "20.5%", sM: "30.2%", sF: "19.2%", pM: "30.7%", pF: "19.1%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: "28.9%", cF: "18.3%", sM: "28.1%", sF: "17.1%", pM: "28.9%", pF: "17.1%", jM: "27.2%", jF: "17.6%" },
];

// 同表の千葉市中央区の未婚者数（国籍総数・人）。差は当サイト算出
const singles = [
  { age: "25〜29歳", m: "3,956", f: "3,569", diff: "387" },
  { age: "30〜34歳", m: "2,622", f: "2,060", diff: "562" },
  { age: "35〜39歳", m: "2,155", f: "1,561", diff: "594" },
  { age: "40〜44歳", m: "1,937", f: "1,289", diff: "648" },
  { age: "45〜49歳", m: "2,265", f: "1,383", diff: "882" },
];

// 当サイトの相談所データベース（data-agencies-chiba.json、Googleマップの公開情報 2026年9月2日取得）のうち、所在地が千葉市中央区で個別ページがあるもの（町名順）
const dbAgencies = [
  { slug: "結婚相談所オーネット-千葉店-d545", name: "結婚相談所オーネット 千葉店", town: "新町", address: "千葉県千葉市中央区新町１−１７ ＪＰＲ千葉ビル 10階" },
  { slug: "サンマリエ千葉サロン-797a", name: "サンマリエ千葉サロン", town: "新町", address: "千葉県千葉市中央区新町３−１３ 日本生命千葉駅前ビル 4階" },
  { slug: "ツヴァイ-千葉店-db1d", name: "ツヴァイ 千葉店", town: "新町", address: "千葉県千葉市中央区新町3丁目３−１３ 日本生命千葉駅前ビル 5F" },
  { slug: "IBJMatching-千葉-PARTY☆PARTY-1ef5", name: "IBJMatching 千葉(PARTY☆PARTY)", town: "新町", address: "千葉県千葉市中央区新町3−１３ 日本生命千葉駅前ビル 4階" },
  { slug: "ゼクシィ縁結びエージェント千葉店-67a2", name: "ゼクシィ縁結びエージェント千葉店", town: "新町", address: "千葉県千葉市中央区新町１０００ センシティタワ ６階" },
  { slug: "葵良縁センター千葉-219b", name: "葵良縁センター千葉", town: "新千葉", address: "千葉県千葉市中央区新千葉１丁目７−２ ペリエ+Plusビル" },
  { slug: "結婚相談所-PATEO-to-PATECO-3141", name: "結婚相談所 PATEO to PATECO", town: "新千葉", address: "千葉県千葉市中央区新千葉１丁目７−２" },
  { slug: "結婚相談所フィオーレ-千葉店-598d", name: "結婚相談所フィオーレ 千葉店", town: "富士見", address: "千葉県千葉市中央区富士見２丁目３−１ 4F" },
  { slug: "Marriage-joy-2ab6", name: "Marriage joy", town: "弁天", address: "千葉県千葉市中央区弁天１丁目１５−３" },
  { slug: "結婚相談所ムスベル-千葉店-ddaa", name: "結婚相談所ムスベル 千葉店", town: "中央", address: "千葉県千葉市中央区中央１丁目１０−７ 日進中央ビル 3階" },
  { slug: "Red-string-f5d7", name: "Red string", town: "今井", address: "千葉県千葉市中央区今井１丁目５−２" },
];

// 同データベースで所在地が千葉市中央区の相談所の町名別件数（個別ページのない3件を含む）
const towns = [
  { town: "新町", total: 5, listed: 5 },
  { town: "新千葉", total: 3, listed: 2 },
  { town: "富士見", total: 2, listed: 1 },
  { town: "中央", total: 2, listed: 1 },
  { town: "弁天", total: 1, listed: 1 },
  { town: "今井", total: 1, listed: 1 },
];

export const metadata: Metadata = {
  title: "千葉駅（千葉市中央区）の結婚相談所｜区内14件の所在地・千葉市の新婚世帯補助・中央区の婚姻件数と未婚率",
  description:
    "千葉駅のある千葉市中央区で結婚相談所を探す方向けに、当サイトのデータベースに収録した区内14件の所在地、千葉市の団地住替え支援（新婚世帯・最大60万円）、千葉市保健統計による中央区の婚姻件数（令和6年1,326件）と国勢調査の未婚率を整理しています。",
  alternates: { canonical: "/knowledge/chiba-station/" },
};

const faqs = [
  {
    q: "千葉駅の周辺に結婚相談所はどのくらいありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに2026年9月2日に取得）では、JR千葉駅のある千葉市中央区に所在地がある相談所を14件収録しています。町名別では新町5件、新千葉3件、富士見2件、中央2件、弁天1件、今井1件です。このうち11件は当サイトに個別ページがあります。データベースに載っていない相談所や、オンラインで面談を行う相談所もあるため、面談場所や料金は各社の公式サイトでご確認ください。",
  },
  {
    q: "千葉市に、市が運営する結婚相談や婚活イベントはありますか？",
    a: "2026年12月3日に当サイトが千葉市公式サイトと千葉県の交付金事業の一覧を確認した範囲では、千葉市が独身の方にお相手を紹介する結婚相談や、市が主催する婚活イベントの案内は確認できませんでした。千葉県が公表している令和8年度の地域少子化対策重点推進交付金の一覧でも、千葉市の事業として掲載されているのは「千葉市団地住替え支援事業（新婚世帯）」と「千葉市育児支援事業」です。実施の有無は年度によって変わる可能性があるため、最新の状況は市役所でご確認ください。",
  },
  {
    q: "千葉市の新婚世帯向けの補助はいくらですか？千葉駅周辺の住まいも対象ですか？",
    a: "千葉市の「団地住替え支援事業（新婚世帯）」は、補助額が最大30万円（婚姻時に夫婦とも29歳以下の場合は最大60万円）です。ただし、対象は婚姻を機に市内の高経年住宅団地以外から高経年住宅団地へ転居した世帯に限られます。市の高経年住宅団地一覧では、中央区で対象となるのは東千葉地区（東千葉1〜3丁目の一部）のみです。申請期間は令和8年6月1日〜令和9年2月28日（消印有効）で、予算額に達した時点で受付を終了します（2026年12月3日確認）。",
  },
  {
    q: "千葉市中央区では年間何組が結婚していますか？",
    a: "千葉市保健統計（令和6年統計）によると、令和6年の千葉市中央区の婚姻件数は1,326件、婚姻率は人口千人当たり6.1で、千葉市全体（4.0）を上回り、6区の中で最も高い値です。千葉市全体の婚姻件数は令和6年が3,917件で、令和7年は速報値で4,024件でした。保健統計の値は、千葉市に住所がある日本人の婚姻を区別に集計したものです。",
  },
  {
    q: "千葉市中央区の未婚率は高いですか？",
    a: "令和2年国勢調査から当サイトが算出した千葉市中央区の未婚率は、25〜49歳の5つの年齢階級すべてで、男女とも千葉市全体と全国を上回っています。たとえば35〜39歳では男性37.0%（千葉市35.5%・全国34.5%）、女性27.4%（千葉市23.8%・全国23.6%）です。未婚率は配偶関係が「不詳」の方を除いて計算しているため、目安としてご覧ください。",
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
  headline: "千葉駅（千葉市中央区）で結婚相談所を探す方へ：区内の相談所の所在地、千葉市・千葉県の結婚支援、中央区の婚姻件数と未婚率、民間の結婚相談所の費用",
  description:
    "JR千葉駅のある千葉市中央区について、当サイトのデータベースに収録した相談所14件の町名別の所在地、千葉市の団地住替え支援事業（新婚世帯）と千葉県の結婚支援、千葉市保健統計による中央区の婚姻件数の推移、国勢調査から算出した中央区の年代別未婚率、民間の結婚相談所の費用を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/chiba-station/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "千葉駅（千葉市中央区）の結婚相談所・婚活支援", item: "https://mu-su-bi-ba.com/knowledge/chiba-station/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeChibaStation() {
  const chuo = chuoTrend[chuoTrend.length - 1];
  const chuoPrev = chuoTrend[chuoTrend.length - 2];
  const diff = chuo.kon - chuoPrev.kon;
  const perMonth = Math.round(chuo.kon / 12);
  const totalAgencies = towns.reduce((s, t) => s + t.total, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "千葉駅（千葉市中央区）の結婚相談所・婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          千葉駅（千葉市中央区）で結婚相談所を探す方へ：区内の相談所の所在地、千葉市・千葉県の結婚支援、中央区の婚姻件数と未婚率、民間の結婚相談所の費用
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月3日（千葉市の結婚支援は同日に千葉市公式サイトと千葉県の交付金事業の一覧、婚姻件数は千葉市保健統計、未婚率は令和2年国勢調査、相談所の所在地は当サイトの相談所データベース（2026年9月2日取得）で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />千葉駅のある千葉市中央区には、当サイトのデータベースで{totalAgencies}件の相談所があります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトのデータベース（2026年9月2日取得）では、千葉市中央区に所在地がある相談所は<strong>{totalAgencies}件</strong>で、うち<strong>新町5件・新千葉3件</strong>です。個別ページがある11件は、下の一覧から詳細をご覧いただけます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>千葉市が運営する結婚相談・婚活イベントは確認できませんでした（2026年12月3日時点）</strong>。市の結婚関連の補助は、高経年住宅団地へ転居する新婚世帯を対象とした<strong>団地住替え支援事業（最大30万円、夫婦とも29歳以下は60万円）</strong>で、中央区の対象は東千葉地区のみです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>千葉市保健統計によると、令和6年の中央区の婚姻件数は<strong>{chuo.kon.toLocaleString("ja-JP")}件</strong>、婚姻率は人口千人当たり<strong>{chuo.rate}</strong>で、市内6区で最も高い値です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査から当サイトが算出した中央区の未婚率は、25〜49歳のすべての年齢階級で男女とも千葉市全体・全国を上回ります。<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した民間22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイトのデータベースに掲載している千葉市中央区の相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              JR千葉駅の所在地は千葉市中央区新千葉一丁目です。本ページでは、千葉駅周辺で相談所を探す方向けに、当サイトの相談所データベース（Googleマップの公開情報をもとに2026年9月2日に取得）から所在地が千葉市中央区の相談所を抽出しました。該当は{totalAgencies}件で、町名別の件数は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>町名</th><th className={th}>収録件数</th><th className={th}>うち個別ページあり</th></tr></thead>
                <tbody>
                  {towns.map((t) => (
                    <tr key={t.town} className="border-t border-[#E5DCCF]"><td className={td}>{t.town}</td><td className={td}>{t.total}件</td><td className={td}>{t.listed}件</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>合計</td><td className={td}>{totalAgencies}件</td><td className={td}>{dbAgencies.length}件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              個別ページを設けている11件の所在地は次のとおりです。残りの3件（新千葉・富士見・中央に各1件）は、当サイトの掲載基準を満たす情報量がないため個別ページを設けておらず、件数のみを掲載しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>町名</th><th className={th}>所在地（データベース掲載値）</th></tr></thead>
                <tbody>
                  {dbAgencies.map((a) => (
                    <tr key={a.slug} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><Link href={`/agency/${a.slug}/`} className="text-[#A08447] underline">{a.name}</Link></td>
                      <td className={td}>{a.town}</td>
                      <td className={td}>{a.address}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              データベースの値は2026年9月2日時点のもので、その後の移転や閉店は反映していません。中央区以外の千葉市内や千葉県内の相談所は<Link href="/area/chiba/" className="underline">千葉の結婚相談所一覧</Link>に掲載しています。料金・面談場所・営業状況は変わる可能性があるため、各社の公式サイトで最新の情報をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※相談所名と所在地は当サイトの相談所データベース（Googleマップの公開情報、2026年9月2日取得）によります。掲載順は町名順で、推奨順ではありません。データベースに載っていない相談所もあります。千葉駅の所在地は<a href={STATION_URL} {...ext}>公益財団法人交通エコロジー・モビリティ財団「らくらくおでかけネット」千葉駅</a>（2026年12月3日確認）によります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">千葉市の結婚に関する取組（2026年12月3日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              2026年12月3日に当サイトが千葉市公式サイトを確認した範囲では、市が独身の方にお相手を紹介する結婚相談や、市が主催する婚活イベントの案内は確認できませんでした。千葉県が公表している令和8年度の地域少子化対策重点推進交付金の一覧でも、千葉市の事業として掲載されているのは「千葉市団地住替え支援事業（新婚世帯）」と「千葉市育児支援事業」の2事業です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>千葉市の状況（2026年12月3日時点）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市の結婚相談（お相手の紹介）</td><td className={td}>確認できませんでした</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市主催の婚活イベント</td><td className={td}>確認できませんでした（千葉県の令和8年度の一覧にも千葉市の婚活事業の掲載なし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>新婚世帯向けの補助</td><td className={td}>団地住替え支援事業（新婚世帯）。転居先が市内の高経年住宅団地の場合に限る</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_R8_LIST_URL} {...ext}>千葉県「令和8年度地域少子化対策重点推進交付金」（2026年8月27日更新）</a>・<a href={SHINSEIKATSU_URL} {...ext}>千葉市「千葉市結婚新生活支援事業」（2025年5月20日更新）</a>（いずれも2026年12月3日確認）。「確認できませんでした」とした項目は、当サイトが同日に千葉市公式サイトと千葉県の公表資料を確認した範囲での判断です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">千葉市の団地住替え支援事業（新婚世帯・令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              千葉市は、国の結婚新生活支援の枠組みを使った補助を、転居先を市内の高経年住宅団地に限定して実施しています（担当は都市局建築部住宅政策課）。令和8年度の新婚世帯向けの内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助額</td><td className={td}>最大30万円（婚姻時に夫婦双方が29歳以下の場合は最大60万円）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象となる婚姻</td><td className={td}>令和8年1月1日から令和9年2月28日までに婚姻届が受理された夫婦（夫婦の合計所得が500万円未満の場合は令和9年3月31日まで）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>婚姻時に夫婦とも39歳以下／夫婦の双方またはいずれかが、婚姻を機に（婚姻前1年以内を含む）高経年住宅団地以外から高経年住宅団地へ転居／申請日から2年以上居住する意思／夫婦の双方が令和8年4月1日以降にライフデザイン支援講座・プレコンセプションケアに関する講座・医療機関への妊娠出産に関する相談・共家事共育て講座のいずれかを受講または相談／市税の滞納がない／過去に同種の補助を受けていない など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象費用</td><td className={td}>中古住宅の購入費用、賃貸住宅の賃料・敷金・礼金・共益費・仲介手数料、引越業者等への引越費用、工事業者へのリフォーム費用（駐車場代、レンタカーでの引越し、家電の購入・設置費などは対象外。勤務先の住宅手当相当分も対象外）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>中央区の対象団地</td><td className={td}>東千葉地区（東千葉1丁目・2丁目・3丁目の一部）のみ。「一部」の町丁目への転入を考えている場合は、事前に住宅政策課へ問い合わせるよう案内されています</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間</td><td className={td}>令和8年6月1日〜令和9年2月28日（消印有効、持参は令和9年2月26日まで）。予算額に達した時点で受付終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請状況</td><td className={td}>令和8年10月1日現在、夫婦の合計所得が500万円以上の新婚世帯等の区分は予算の80%未満、500万円未満の新婚世帯の区分は10%未満</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請・問合せ</td><td className={td}>住宅政策課（千葉市役所低層棟4階）へ提出。郵送も可。電話 043-245-5809</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の実施計画書によると、この事業は平成30年度に始まり、令和8年度の総事業費は6,300,000円、申請見込みは18世帯（うち夫婦とも29歳以下3世帯）です。令和7年度は12月までの実績が6世帯で、令和6年度の支給実績は見込み世帯数の64%でした。千葉駅周辺の新町・新千葉・富士見などは市の団地一覧に含まれていないため、千葉駅周辺で新居を構える場合は、この補助の対象にならない点にご留意ください。2026年12月3日時点の最新の予算残りは確認できませんでした。申請を予定している方は、住宅政策課に最新の状況をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={DANCHI_URL} {...ext}>千葉市「団地住替え支援事業（新婚世帯）」（2026年10月2日更新）</a>・<a href={DANCHI_LIST_PDF} {...ext}>同「高経年住宅団地一覧」（PDF）</a>・<a href={DANCHI_PLAN_PDF} {...ext}>同「実施計画書（地域少子化対策重点交付金）」（PDF）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">千葉市中央区の婚姻件数の推移（千葉市保健統計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              千葉市保健統計は、厚生労働省の人口動態調査の調査票情報をもとに、千葉市に住所がある日本人の婚姻などを区別に集計した統計です。令和6年統計に掲載されている中央区の婚姻件数と婚姻率は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>中央区の婚姻件数</th><th className={th}>婚姻率（人口千対）</th></tr></thead>
                <tbody>
                  {chuoTrend.map((r) => (
                    <tr key={r.year} className="border-t border-[#E5DCCF]"><td className={td}>{r.year}</td><td className={td}>{r.kon.toLocaleString("ja-JP")}件</td><td className={td}>{r.rate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              中央区の婚姻件数は、平成26年以降、1,238件（令和5年）〜1,344件（平成28年）の範囲で推移しています。令和6年は{chuo.kon.toLocaleString("ja-JP")}件で、令和5年（{chuoPrev.kon.toLocaleString("ja-JP")}件）より{diff}件多く、1か月あたりでは約{perMonth}件に相当します（当サイト算出）。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">千葉市の6区の比較（令和6年）</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区</th><th className={th}>人口</th><th className={th}>婚姻件数</th><th className={th}>婚姻率</th><th className={th}>夫妻とも初婚の割合</th><th className={th}>平均初婚年齢（夫・妻）</th></tr></thead>
                <tbody>
                  {wards.map((w) => (
                    <tr key={w.area} className="border-t border-[#E5DCCF]"><td className={td}>{w.area}</td><td className={td}>{w.pop}人</td><td className={td}>{w.kon}件</td><td className={td}>{w.rate}</td><td className={td}>{w.first}</td><td className={td}>{w.ageM}歳・{w.ageF}歳</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              中央区の婚姻率6.1は、千葉市全体（4.0）や、同じ統計に掲載されている千葉県・全国（いずれも4.0）を上回り、6区の中で最も高い値です。中央区の人口は市全体の約22.2%ですが、婚姻件数は市全体の約33.9%を占めています（いずれも当サイト算出）。婚姻のうち夫妻とも初婚の割合も81.1%と6区で最も高くなっています。この統計からは、中央区の婚姻率が高い理由は断定できません。婚姻率は人口の年齢構成の影響も受けるため、目安としてご覧ください。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">千葉市全体の婚姻件数</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[360px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>千葉市の婚姻件数</th></tr></thead>
                <tbody>
                  {cityTrend.map((r) => (
                    <tr key={r.year} className="border-t border-[#E5DCCF]"><td className={td}>{r.year}</td><td className={td}>{r.kon}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              千葉市全体の婚姻件数は、平成26年の4,699件から令和5年の3,772件まで減少傾向でしたが、令和6年は3,917件、令和7年は速報値で4,024件と2年続けて増えています。令和7年の婚姻率（人口千対）は4.0で、前年と同じ値です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HOKEN_URL} {...ext}>千葉市「千葉市保健統計（令和6年統計）」（2026年3月31日更新）</a>（<a href={HOKEN_XLSX_URL} {...ext}>表1-1 令和6年行政区別人口動態総覧・表1-2 年次別人口動態総覧（Excel）</a>・<a href={HOKEN_KONIN_PDF} {...ext}>第7節 婚姻統計（PDF）</a>）・<a href={SOKUHOU7_URL} {...ext}>同「令和7年合計特殊出生率等（速報数）の統計データ」（2026年6月4日更新）</a>（いずれも2026年12月3日確認）。人口は令和6年10月1日現在の推計人口、婚姻率は小数第2位を四捨五入しました。増減・1か月あたりの件数・割合は当サイトが算出したものです。令和7年の値は速報値で、確定値とは異なる場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">千葉市中央区の年代別未婚率と未婚者数（令和2年国勢調査・当サイト算出）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の配偶関係別人口から、千葉市中央区・千葉市・千葉県・全国の未婚率を当サイトで算出しました。未婚率は「未婚者数 ÷（総数 − 配偶関係不詳）」で計算しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>中央区 男性</th><th className={th}>中央区 女性</th><th className={th}>千葉市 男性</th><th className={th}>千葉市 女性</th><th className={th}>千葉県 男性</th><th className={th}>千葉県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.cM}</td><td className={td}>{c.cF}</td><td className={td}>{c.sM}</td><td className={td}>{c.sF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              中央区の未婚率は、25〜49歳の5つの年齢階級すべてで男女とも千葉市全体と全国を上回っています。千葉市全体との差は、男性が0.8〜1.5ポイント、女性が1.2〜3.6ポイントで、差が最も大きいのは35〜39歳の女性（中央区27.4%、千葉市23.8%）です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>中央区 未婚男性</th><th className={th}>中央区 未婚女性</th><th className={th}>男性が多い人数</th></tr></thead>
                <tbody>
                  {singles.map((s) => (
                    <tr key={s.age} className="border-t border-[#E5DCCF]"><td className={td}>{s.age}</td><td className={td}>{s.m}人</td><td className={td}>{s.f}人</td><td className={td}>{s.diff}人</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>25〜49歳 計</td><td className={td}>12,935人</td><td className={td}>9,862人</td><td className={td}>3,073人</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              中央区では25〜49歳のすべての年齢階級で未婚男性が未婚女性より多く、25〜49歳の合計では未婚女性100人に対して未婚男性は131.2人です（当サイト算出）。年齢が上がるほど男女の差は大きくなり、45〜49歳では882人の差があります。配偶関係が「不詳」の方の割合は25〜29歳の男性で12.7%と高く、未婚率は不詳を除いて計算しているため実際の値とずれる可能性があります。国勢調査は常住地による集計で、2020年10月時点の値である点にもご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口（e-Stat、Excel）</a>（2026年12月3日確認）。未婚率・合計・差・比率・不詳の割合は同表の国籍総数の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">千葉県の結婚支援</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              千葉県が公表している令和8年度の実施計画では、県の事業として、働く若い世代を対象とした「ライフデザインセミナー」、対象エリアを限定して地元企業・団体と連携したモデル的な官製婚活を行う「千葉県広域連携婚活支援事業」、市町村の結婚支援を技術面・情報面から支援する「千葉県結婚支援コンシェルジュ事業」、若者の仲間づくりを支援する「ミラチバ プロジェクト（ちば部）」などが挙げられています。ちば部は趣味などでつながるコミュニティで、婚活を目的とした事業ではありません。
            </p>
            <p>
              令和7年度には、メタバース（インターネット上の仮想空間）を使った婚活イベント「ちばメタ婚」が令和8年1月18日に開かれました。対象は千葉県内在住または在勤で結婚を希望する20代・30代の独身の方、定員は男女各12名、参加費は1,000円でした。令和8年度の広域連携婚活支援事業が千葉市を含むエリアで開かれるかどうか、また令和8年度にメタバース婚活が開かれるかどうかは、2026年12月3日時点で確認できませんでした。他県のような会員登録制の県の結婚支援センターは、県の実施計画には掲載されていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_KOUFUKIN_URL} {...ext}>千葉県「地域少子化対策重点推進交付金の活用について」（2026年9月24日更新）</a>・<a href={PREF_METAKON_URL} {...ext}>同「メタバースを活用した婚活支援モデル事業の実施について（令和8年1月18日開催）」（2026年1月7日更新）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>主な内容・条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>千葉市の結婚相談・婚活イベント</td><td className={td}>―</td><td className={td}>確認できませんでした（2026年12月3日時点）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>千葉市 団地住替え支援事業（新婚世帯）</td><td className={td}>補助 最大30万円（夫婦とも29歳以下は60万円）</td><td className={td}>結婚後に市内の高経年住宅団地へ転居する39歳以下の夫婦。中央区は東千葉地区のみ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の入会条件による。担当者によるお相手の提案や交際中の相談を行うところが多い</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              千葉市では、市がお相手を紹介する公的な仕組みが確認できないため、千葉駅周辺で担当者の支援を受けながら活動する場合は、民間の結婚相談所が主な選択肢になります。料金体系は各社で大きく異なります。入会前に初期費用・月会費・お見合い料・成婚料を合わせた1年間の総額を確認し、複数社を比較することをおすすめします。店舗に通わずに活動したい場合は<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>もご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。最も低い額の相談所は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。各社の料金は<Link href="/compare/" className="underline">料金比較</Link>で整理しています。千葉市の補助の内容は、本ページの各出典（2026年12月3日確認）によります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/chiba/" className={pill}>千葉の結婚相談所一覧</Link>
            <Link href="/knowledge/sakura/" className={pill}>佐倉市の婚活支援と結婚相談</Link>
            <Link href="/knowledge/kichijoji/" className={pill}>吉祥寺（武蔵野市）の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/suginami/" className={pill}>杉並区の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/numazu/" className={pill}>沼津市の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/saikon-age/" className={pill}>再婚の平均年齢</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
            <Link href="/knowledge/matsudo/" className={pill}>松戸の婚活と相談所の料金</Link>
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

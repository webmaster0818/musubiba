import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-04 確認）。
// ・結婚支援センター「しまんとマリッジ」（市が委託）の所在地（四万十市具同2204-1 第1グリーンハイツ西村102号室）・電話0880-34-8915・開所時間（火・水・木12〜20時、土・日12〜18時、月・金休み）：四万十市「四万十市制20周年記念事業 友好都市交流・交際マッチングイベント『四万十 de おもてなし恋旅』」（2025年11月13日更新）と、しまんとマリッジ公式サイト（市の「出会いサポート事業のお知らせ」からリンク。2024年7月21日開所・相談の対象の記載も同サイト）
// ・「夏の恋活inしまんと」の告知文中「市が委託する結婚支援センター『しまんとマリッジ』」：四万十市「四万十市出会いイベント『夏の恋活inしまんと』」（2026年8月18日更新。開催日8月29日・概ね20〜40歳・男女各20名程度・2,000円・締切8月23日も同ページ）
// ・出会いサポート事業（原則として市内在住・在勤・転居見込みの独身男女、婚活サポーターが面談のうえ登録、少人数お引き合わせ・メールでの情報提供、期間2年）：四万十市「出会いサポート事業のお知らせ」（2025年4月23日更新）
// ・婚活サポーター（平成23年度から出会いのきっかけ応援事業に取り組む、ボランティア、活動内容、登録期間2年、職業として結婚相談・紹介を行っていない方）：四万十市「四万十市婚活サポーターを募集します」（2025年5月28日更新）
// ・令和8年度の計画（結婚支援センター事業：事業開始令和5年度・民間事業者に委託・市役所外に設置・週35時間以上開所・令和8年度からオンライン相談の予約枠・総事業費6,557,130円・窓口相談件数38件（R7）→目標50件・出会いサポート事業登録者数65人（R7）→目標70人／出会いのきっかけ応援事業：自主イベント年10回（男女各10名程度）・事前セミナー4回と交流イベント・幡多地域5市町村と四万十町との連携・結婚ポジティブキャンペーン・総事業費1,614,000円・カップル成立数8組（R7）→目標20組・セミナー参加14人（R7）→目標40人）、人口30,737人（2025年12月末）、婚姻件数100（R6年）：四万十市掲載「令和8年度地域少子化対策重点推進事業実施計画書」個票1・個票2（PDF・「地域少子化対策重点推進事業について」のページに掲載）
// ・令和3〜6年度のイベントの開催結果（令和5年度の8回・令和6年度の恋するゆかたday）：四万十市「四万十市出会いのきっかけ応援事業について」（2024年8月22日更新）。令和5年度の参加者数・カップル数の合計は当サイトが数えた値
// ・友好都市交流・交際マッチングイベント「恋旅」（男性：概ね20〜39歳・市内在住在勤・20名・32,000円／女性：概ね20〜39歳・伊丹空港・高知駅・市役所に集合可能なら住所不問・30,000円）：四万十市の男性向けページ（2025年11月13日更新）・女性向けページ（2026年1月27日更新）
// ・「ねこ友活」（2026年12月6日・概ね30〜45歳・男女各10名程度・1,000円・締切11月26日）、「クリスマスカフェ交流会」（12月12日・概ね25〜45歳の独身女性10名程度・2,000円・シンク食堂・締切12月5日）：しまんとマリッジ公式サイト（2026年12月4日表示）
// ・結婚祝い品（しまんと農法米・対象要件）：四万十市「四万十市結婚祝い品について」（2022年8月10日更新）
// ・ウェディング支援給付金（令和4年4月1日〜令和5年2月28日の結婚式等が対象・上限50万円）：四万十市「四万十市ウェディング支援給付金について」（2022年10月11日更新）。終了済みの制度として扱う
// ・こうち出会いサポートセンターの登録料助成の一覧（2026年5月21日掲載）に四万十市・宿毛市・四万十町・大月町は掲載なし、土佐清水市・黒潮町・三原村は掲載あり：同センターのお知らせ「マッチングサイト入会登録料の助成について」
// ・同センターの料金（2年コース10,000円・半年コース3,000円（20代30代限定）・対面お引き合わせ2,000円/人）と実績（成婚149組・令和8年10月末累計）：同「高知で恋しよ!!マッチング」
// ・同センター公式トップのHTMLでは「四万十センター」の記載がコメントアウトされており、画面には表示されない。会場案内にも掲載なし（2026-12-04 確認）。本文では拠点として扱わない
// ・2019〜2025年の婚姻件数・出生数（四万十市・高知県）、2025年の幡多地域の市町の婚姻・離婚件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（39高知県）（e-Stat・各年）。減少率は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（四万十市・高知県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・当サイトの相談所データベースに高知県のデータはなく、四万十市内の相談所の収録は0件（2026-12-04 確認）
// ※確認できなかった事項：四万十市の結婚新生活支援事業（市の「結婚」「婚活支援」カテゴリに掲載なし）、出会いサポート事業・しまんとマリッジの登録料、結婚祝い品の受付が現在も続いているか、令和7年度以降の各イベントのカップル成立数

const CITY = "https://www.city.shimanto.lg.jp";
const SUPPORT_URL = `${CITY}/site/kosodate/1502.html`;
const SUPPORTER_URL = `${CITY}/site/kosodate/1391.html`;
const KIKKAKE_URL = `${CITY}/site/kosodate/1875.html`;
const JUTEN_URL = `${CITY}/site/kosodate/1585.html`;
const PLAN1_URL = `${CITY}/uploaded/attachment/15084.pdf`;
const PLAN2_URL = `${CITY}/uploaded/attachment/15085.pdf`;
const KOITABI_M_URL = `${CITY}/site/kosodate/22882.html`;
const KOITABI_F_URL = `${CITY}/site/kosodate/23519.html`;
const NATSU_URL = `${CITY}/site/kosodate/27396.html`;
const IWAI_URL = `${CITY}/site/kosodate/7542.html`;
const WEDDING_URL = `${CITY}/site/kosodate/6620.html`;
const MARRIAGE_URL = "https://shimantomarriage.my.canva.site/dagaeoe3y5g";
const KC_EVENT_URL = "https://www.pref.kochi.lg.jp/doc/2026121600088/";
const KOISHIYO_TOP_URL = "https://www.koishiyo.pref.kochi.lg.jp/";
const KOISHIYO_MATCHING_URL = "https://www.koishiyo.pref.kochi.lg.jp/matching/index.php";
const KOISHIYO_ACCESS_URL = "https://www.koishiyo.pref.kochi.lg.jp/matching/access.php";
const KOISHIYO_JOSEI_URL = "https://www.koishiyo.pref.kochi.lg.jp/archive/%E5%85%A5%E4%BC%9A%E7%99%BB%E9%8C%B2%E6%96%99%E3%81%AE%E5%8A%A9%E6%88%90%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503631";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981495";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（39高知県）から転記（各年・件数）
const trend = [
  { year: 2019, shimanto: 150, shimantoBirth: 216, kochi: 2630 },
  { year: 2020, shimanto: 129, shimantoBirth: 219, kochi: 2440 },
  { year: 2021, shimanto: 92, shimantoBirth: 172, kochi: 2332 },
  { year: 2022, shimanto: 110, shimantoBirth: 175, kochi: 2189 },
  { year: 2023, shimanto: 100, shimantoBirth: 164, kochi: 1985 },
  { year: 2024, shimanto: 105, shimantoBirth: 155, kochi: 2071 },
  { year: 2025, shimanto: 98, shimantoBirth: 139, kochi: 1951 },
];

// 同 2025年 幡多地域の市町（件数）
const neighbors = [
  { area: "四万十市", marriage: 98, divorce: 50 },
  { area: "宿毛市", marriage: 52, divorce: 24 },
  { area: "四万十町", marriage: 23, divorce: 22 },
  { area: "土佐清水市", marriage: 17, divorce: 20 },
  { area: "黒潮町", marriage: 15, divorce: 13 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", sM: "70.3%", sF: "58.9%", kM: "70.8%", kF: "61.2%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", sM: "45.7%", sF: "31.3%", kM: "50.7%", kF: "38.7%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", sM: "35.5%", sF: "23.3%", kM: "39.0%", kF: "27.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", sM: "32.2%", sF: "21.9%", kM: "32.5%", kF: "23.5%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", sM: "27.7%", sF: "18.9%", kM: "29.5%", kF: "21.2%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 四万十市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [357, 294, 299];
const unmarriedFemale = [297, 211, 194];

// 四万十市・しまんとマリッジが告知した婚活イベント（2025〜2026年度）
const events = [
  {
    date: "2026年2月27日（金）〜3月1日（日）",
    name: "市制20周年記念 友好都市交流・交際マッチングイベント「四万十 de おもてなし恋旅」「四万十満喫！恋旅」",
    detail: "男性：概ね20〜39歳の独身で、市内に住民票があるか市内に勤務する方。定員20名。参加費32,000円（研修用の食料費は別途）。事前セミナー3回（2025年11月9日・16日、2026年1月18日）あり。女性：概ね20〜39歳の独身で、伊丹空港・高知駅・四万十市役所のいずれかに集合できれば住所不問。参加費30,000円（集合場所からの交通費・宿泊費・食事代・アクティビティ代を含む。1日目の宿泊が不要な場合は23,000円）",
    src: "四万十市 男性・女性参加者募集ページ",
  },
  {
    date: "2026年8月29日（土）17:00〜",
    name: "四万十市出会いイベント「夏の恋活inしまんと」",
    detail: "しまんと納涼花火大会に合わせて開催。概ね20〜40歳の未婚男女各20名程度。参加費2,000円（飲食・駐車場・送迎バス込み、アルコール類は別料金）。会場は四万十市内",
    src: "四万十市「夏の恋活inしまんと」",
  },
  {
    date: "2026年12月6日（日）13:30〜16:00",
    name: "ねこ友活",
    detail: "地域猫・保護猫活動などを学び、猫と触れ合う交流会。1対1のトークタイムあり。概ね30〜45歳の独身男女各10名程度。参加費1,000円。申込締切11月26日。会場は四万十市内",
    src: "しまんとマリッジ公式サイト",
  },
  {
    date: "2026年12月12日（土）14:00〜16:00",
    name: "女性限定 クリスマスカフェ交流会（リース作り）",
    detail: "まず同性の友人づくりから始めることを目的とした女性限定の交流会。概ね25〜45歳の独身女性10名程度。参加費2,000円。会場はシンク食堂。申込締切12月5日（土）",
    src: "しまんとマリッジ公式サイト",
  },
];

// 「四万十市出会いのきっかけ応援事業について」に掲載された令和5年度のイベント（参加者数・カップル成立数）
const r5 = [
  { name: "REMARRY（結婚経験者婚活）", fee: "4,000円", m: 9, f: 7, couple: 1 },
  { name: "RIVER de ENJOY（体験型イベント婚活）", fee: "4,000円", m: 6, f: 6, couple: 2 },
  { name: "恋するゆかたday（七夕イベント婚活）", fee: "3,000円", m: 12, f: 12, couple: 5 },
  { name: "BBQ Party（BBQ婚活）", fee: "3,500円", m: 11, f: 8, couple: 3 },
  { name: "恋のアタックNo.1（スポーツ婚活）", fee: "3,980円", m: 10, f: 8, couple: 5 },
  { name: "似合うを見つけてHAPPY交流会（セミナー付き交流会）", fee: "2,000円", m: 8, f: 6, couple: 3 },
  { name: "幸せのハンドメイド（体験型イベント婚活）", fee: "1,500円", m: 8, f: 9, couple: 2 },
  { name: "フォト婚（趣味婚活）", fee: "無料", m: 6, f: 3, couple: 1 },
];

export const metadata: Metadata = {
  title: "四万十市の婚活｜市の結婚支援センター「しまんとマリッジ」・婚活イベント・婚姻件数と未婚率",
  description:
    "四万十市は、市が委託する結婚支援センター「しまんとマリッジ」で相談や少人数のお引き合わせを行い、婚活イベントを開いています。開所時間、イベントの参加費、2025年の婚姻件数98件、年代別の未婚率、県の出会いサポートセンターとの違いを公式情報と統計で整理しています。",
  alternates: { canonical: "/knowledge/shimanto/" },
};

const faqs = [
  {
    q: "四万十市に公的な結婚相談の窓口はありますか？",
    a: "あります。市が委託する結婚支援センター「しまんとマリッジ」（四万十市具同2204-1 第1グリーンハイツ西村102号室、電話0880-34-8915）が、結婚に関する相談と、市の出会いサポート事業の登録受付、婚活サポーターによる少人数のお引き合わせ、イベント情報の提供を行っています。開所時間は火・水・木曜日が12時〜20時、土・日曜日が12時〜18時で、月・金曜日は休みです（2026年12月4日確認）。",
  },
  {
    q: "しまんとマリッジ（出会いサポート事業）の利用料金はいくらですか？",
    a: "当サイトでは、2026年12月4日時点で、市の「出会いサポート事業のお知らせ」としまんとマリッジ公式サイトのいずれにも、登録料の記載を確認できませんでした。登録できるのは、原則として四万十市に住んでいるか勤めている方、または四万十市への転居を見込む独身の方で、サポート期間は2年間です。費用はしまんとマリッジに直接ご確認ください。",
  },
  {
    q: "四万十市は婚活イベントを開いていますか？",
    a: "開いています。2026年は、8月29日の「夏の恋活inしまんと」（概ね20〜40歳・男女各20名程度・参加費2,000円）、12月6日の「ねこ友活」（概ね30〜45歳・男女各10名程度・参加費1,000円）などが告知されました。市の令和8年度の実施計画書では、結婚支援センターが企画する小規模な婚活イベントを年10回行う計画です。",
  },
  {
    q: "四万十市では、こうち出会いサポートセンターの登録料の補助を受けられますか？",
    a: "こうち出会いサポートセンターの「マッチングサイト入会登録料の助成について」（2026年5月21日掲載）に掲載されている21市町村に、四万十市は含まれていません（2026年12月4日確認）。幡多地域では、土佐清水市・黒潮町・三原村が一覧に掲載されています。センターの登録料は2年コース10,000円、20代・30代限定の半年コース3,000円です。",
  },
  {
    q: "四万十市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、四万十市の婚姻件数は2025年が98件で、2019年の150件から約34.7%減っています（当サイト算出）。同じ期間の高知県全体の減少率は約25.8%です。2022年と2024年は前年より増えており、年ごとの増減があるため、傾向は目安としてご覧ください。",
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
  headline: "四万十市の婚活：市の結婚支援センター「しまんとマリッジ」、出会いサポート事業と婚活イベント、婚姻件数と未婚率、県のセンター・民間の結婚相談所との比較",
  description:
    "四万十市が委託する結婚支援センター「しまんとマリッジ」の所在地と開所時間、出会いサポート事業と婚活サポーター、市の婚活イベントの内容と参加費、令和8年度の実施計画、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、こうち出会いサポートセンターや民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-04",
  dateModified: "2026-12-31",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shimanto/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "四万十市の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/shimanto/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeShimanto() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const shimantoDrop = (((first.shimanto - last.shimanto) / first.shimanto) * 100).toFixed(1);
  const kochiDrop = (((first.kochi - last.kochi) / first.kochi) * 100).toFixed(1);
  const perMonth = (last.shimanto / 12).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(2);
  const r5M = r5.reduce((s, e) => s + e.m, 0);
  const r5F = r5.reduce((s, e) => s + e.f, 0);
  const r5Couple = r5.reduce((s, e) => s + e.couple, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "四万十市の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          四万十市の婚活：市の結婚支援センター「しまんとマリッジ」、出会いサポート事業と婚活イベント、婚姻件数と未婚率、県のセンター・民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月31日（次回の催し「占いつき♡ほろよい縁会」を追記）。前回更新: 2026年12月29日（終了した催しの表記を更新）・ 2026年12月4日（四万十市の各ページ・実施計画書、しまんとマリッジ公式サイト、こうち出会いサポートセンター公式サイトは同日に確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から転記・算出）</p>

        <CenterStopNotice center="kochi" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />四万十市には、市が委託する結婚支援センター「しまんとマリッジ」があります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>四万十市は、結婚支援センター<strong>「しまんとマリッジ」</strong>（具同・2024年7月21日開所）を民間事業者に委託して運営しています。開所は<strong>火・水・木 12〜20時、土・日 12〜18時</strong>で、結婚の相談、出会いサポート事業の登録受付、婚活サポーターによる少人数のお引き合わせを行っています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市の婚活イベントは、2026年に<strong>参加費1,000〜2,000円</strong>の回（夏の恋活inしまんと・ねこ友活など）が告知されています。令和8年度の実施計画書では、センター企画の小規模イベントを<strong>年10回</strong>行う計画です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の「こうち出会いサポートセンター」（2年コース10,000円）の登録料を助成する21市町村に、<strong>四万十市は含まれていません</strong>。同センターの公式サイトでは、四万十市内の拠点は表示されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>四万十市の婚姻件数は2025年が<strong>{last.shimanto}件</strong>で、2019年の{first.shimanto}件から<strong>約{shimantoDrop}%減少</strong>しました（高知県全体は約{kochiDrop}%減・当サイト算出）。年代別の未婚率は、男女ともすべての年代で高知県より低い水準です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトの相談所データベースには、四万十市内の結婚相談所の収録はありません。担当者による紹介と継続的な助言を求める場合は民間の結婚相談所も選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">四万十市の結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              四万十市は、平成23年度から「出会いのきっかけ応援事業」に取り組んでおり、現在は子育て支援課が結婚支援を担当しています。市の公式サイトに掲載されている事業を、当サイトが2026年12月4日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>事業</th><th className={th}>内容</th><th className={th}>窓口</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚支援センター（しまんとマリッジ）</td><td className={td}>結婚に関する相談、出会いサポート事業の登録受付、婚活サポーターとの引き合わせ、イベント情報の提供（市が民間事業者に委託）</td><td className={td}>しまんとマリッジ（電話 0880-34-8915）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>出会いサポート事業</td><td className={td}>婚活サポーターが面談のうえ登録し、少人数のお引き合わせと、近隣市町村の出会いイベント情報のメール配信を行う。サポート期間は2年間</td><td className={td}>しまんとマリッジ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>出会いのきっかけ応援事業（婚活イベント）</td><td className={td}>お見合い形式に限らず、趣味・体験・スポーツなどのイベントと、事前準備のための講座を開催</td><td className={td}>子育て支援課 こども家庭センター（こども企画係・電話 0880-34-9007）、しまんとマリッジ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚活サポーター</td><td className={td}>20歳以上のボランティアが、結婚に関する相談への助言、出会いの機会の仲介、イベントの手伝いとアフターフォローを行う（登録期間2年・更新あり）</td><td className={td}>子育て支援課</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚祝い品</td><td className={td}>市のイベントや婚活サポーターを通じて知り合い結婚した夫婦に、地域産品「しまんと農法米」を贈呈（婚姻日から1年以内に申請）</td><td className={td}>子育て支援課</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              結婚後の住宅費用などを補助する「結婚新生活支援事業」は、2026年12月4日時点で、市の公式サイトの「結婚」「婚活支援」のカテゴリに掲載がなく、当サイトでは四万十市での実施を確認できませんでした。また、市内で結婚式を挙げたカップルに費用の3分の1（上限50万円）を給付した「ウェディング支援給付金」は、令和4年4月1日から令和5年2月28日までの結婚式などが対象の事業で、現在は対象期間を過ぎています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SUPPORT_URL} {...ext}>四万十市「出会いサポート事業のお知らせ」（2025年4月23日更新）</a>・<a href={SUPPORTER_URL} {...ext}>「四万十市婚活サポーターを募集します」（2025年5月28日更新）</a>・<a href={KIKKAKE_URL} {...ext}>「四万十市出会いのきっかけ応援事業について」（2024年8月22日更新）</a>・<a href={IWAI_URL} {...ext}>「四万十市結婚祝い品について」（2022年8月10日更新）</a>・<a href={WEDDING_URL} {...ext}>「四万十市ウェディング支援給付金について」（2022年10月11日更新）</a>・<a href={PLAN1_URL} {...ext}>令和8年度地域少子化対策重点推進事業実施計画書 個票1（PDF）</a>（いずれも2026年12月4日確認）。結婚祝い品の受付が現在も続いているかは、市のページの更新日が2022年のため、子育て支援課にご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚支援センター「しまんとマリッジ」と出会いサポート事業</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>名称・運営</td><td className={td}>四万十市結婚支援センター「しまんとマリッジ」。市が民間事業者に委託し、市役所外に設置（センター事業は令和5年度開始。公式サイトの記載では2024年7月21日開所）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所在地・連絡先</td><td className={td}>四万十市具同2204-1 第1グリーンハイツ西村102号室／電話 0880-34-8915（公式サイトには090-5096-4355の記載もあり）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>開所時間</td><td className={td}>火・水・木 12:00〜20:00、土・日 12:00〜18:00（月・金は休み）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相談の対象</td><td className={td}>結婚を真剣に考えている方、再婚を考えている方（シングルファザー・マザーを含む）、子どもの結婚を考えている親御さん、第二の人生を考えているシニアの方（公式サイトの記載）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>出会いサポート事業の対象</td><td className={td}>原則として四万十市在住または在勤、四万十市への転居を見込む独身男女</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>サポートの内容・期間</td><td className={td}>婚活サポーターが面談のうえ登録し、少人数のお引き合わせを行う。近隣市町村の出会いイベント情報をメールで配信。期間は2年間</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録料</td><td className={td}>市のページ・公式サイトでは記載を確認できませんでした</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の令和8年度の実施計画書（四万十市結婚支援センター事業）では、センターの開所時間を週35時間以上とし、昼間に仕事をしている方が利用しやすいよう土日・平日夜間にも開所するとしています。令和8年度からはオンライン相談の体制を強化し、事前に予約できるオンライン相談の枠を設けるほか、イベントに合わせた出張相談所の開設や、担当サポーターを付けずに情報提供だけを受けられるサポートの選択も計画されています。総事業費は6,557,130円です。
            </p>
            <p>
              同計画書の指標では、センターの窓口相談件数は令和7年度が38件（令和8年度の目標50件）、出会いサポート事業の登録者数は令和7年度が65人（同70人）です。登録者数は数十人規模のため、市の事業だけでお相手を探すと、紹介できる人数には限りがある点を踏まえて利用するのが目安です。センターは、高知県やこうち出会いサポートセンターと連携し、近隣市町村のイベント情報の提供も行うとしています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MARRIAGE_URL} {...ext}>しまんとマリッジ公式サイト</a>・<a href={KOITABI_M_URL} {...ext}>四万十市「四万十 de おもてなし恋旅」（2025年11月13日更新・センターの所在地と開所時間を掲載）</a>・<a href={SUPPORT_URL} {...ext}>「出会いサポート事業のお知らせ」（2025年4月23日更新）</a>・<a href={PLAN1_URL} {...ext}>令和8年度地域少子化対策重点推進事業実施計画書 個票1（PDF）</a>（いずれも2026年12月4日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">市の婚活イベント（2025〜2026年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              四万十市としまんとマリッジが告知した、2025年度・2026年度の主な婚活イベントは次のとおりです。いずれも開催日を過ぎています。次回の催しは表の下に記載しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>名称</th><th className={th}>対象・定員・参加費</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top"><td className={td}>{e.date}</td><td className={td}>{e.name}</td><td className={td}>{e.detail}（{e.src}）</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              次回の催しとして、しまんとマリッジが主催する「占いつき♡ほろよい縁会」（2027年1月16日（土）17:30〜20:30、概ね40歳〜59歳の男女各10名程度、参加費は男性7,000円・女性5,000円）が、高知県のホームページのイベント掲載ページで募集中となっています（<a href={KC_EVENT_URL} {...ext}>高知県「『こうちで恋しよ!!応援サイト』システムメンテナンス中の婚活イベントについて」（2026年12月28日更新・12月31日確認）</a>）。
            </p>
            <p>
              市制20周年記念の「恋旅」は、男性は市内在住・在勤の方に限られる一方、女性は集合場所に来られれば住所を問わない募集でした。市の令和8年度の実施計画書（出会いのきっかけ応援事業）では、結婚支援センターが企画する男女各10名程度の小規模イベントを年10回行うほか、専門の講師による事前セミナー（男女別に各2回）と交流イベント、新婚夫婦や交際中のカップルの話を聞くシンポジウム（結婚ポジティブキャンペーン）を予定しています。総事業費は1,614,000円です。
            </p>
            <p>
              同計画書では、宿毛市・土佐清水市・黒潮町・大月町・三原村の幡多地域5市町村と四万十町に協力を求め、各市町村の広報誌などでイベントを周知するとしています。令和7年度に近隣7市町村の結婚支援担当課長会で広域イベントへの協力を合意したと記載されており、令和8年度は参加者を広域で募集するイベントも設定する計画です。指標では、イベントでのカップル成立数は令和7年度が8組（令和8年度の目標20組）です。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">参考：令和5年度のイベントの参加者数とカップル成立数</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>イベント</th><th className={th}>参加費（1人）</th><th className={th}>参加人数</th><th className={th}>カップル成立</th></tr></thead>
                <tbody>
                  {r5.map((e) => (
                    <tr key={e.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{e.name}</td><td className={td}>{e.fee}</td><td className={td}>男性{e.m}名・女性{e.f}名</td><td className={td}>{e.couple}組</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              市のページに掲載された令和5年度の8回の合計は、男性{r5M}名・女性{r5F}名の参加で、カップル成立は{r5Couple}組です（当サイトが数えた値）。令和6年度は、2024年7月5日の「恋するゆかたday」（新ロイヤルホテル四万十・参加費4,000円）に男女各11名が参加し、3組のカップルが成立したと掲載されています。カップル成立は交際の開始を示すもので、成婚数ではありません。このページは2024年8月22日以降更新されておらず、令和6年度後半以降のイベントの結果は当サイトでは確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOITABI_M_URL} {...ext}>四万十市「四万十 de おもてなし恋旅」（男性・2025年11月13日更新）</a>・<a href={KOITABI_F_URL} {...ext}>「四万十満喫！恋旅」（女性・2026年1月27日更新）</a>・<a href={NATSU_URL} {...ext}>「夏の恋活inしまんと」（2026年8月18日更新）</a>・<a href={MARRIAGE_URL} {...ext}>しまんとマリッジ公式サイト</a>・<a href={KIKKAKE_URL} {...ext}>「四万十市出会いのきっかけ応援事業について」（2024年8月22日更新）</a>・<a href={PLAN2_URL} {...ext}>令和8年度地域少子化対策重点推進事業実施計画書 個票2（PDF）</a>（いずれも2026年12月4日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">こうち出会いサポートセンターと幡多地域の登録料補助</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              高知県の「こうち出会いサポートセンター」は、1対1のお引き合わせを行うマッチングサイト「高知で恋しよ!!マッチング」を運営しています。入会登録料は2年コース10,000円、20代・30代限定の半年コース3,000円で、対面のお引き合わせは1人2,000円です。四万十市の方も、県内在住であれば登録できます。料金・入会条件・お引き合わせの流れは<Link href="/knowledge/kochi/" className="text-[#A08447] underline">高知県の結婚支援（こうち出会いサポートセンター）</Link>で詳しく整理しています。
            </p>
            <p>
              センターの「マッチングサイト入会登録料の助成について」（2026年5月21日掲載）に掲載されている21市町村に、四万十市は含まれていません。幡多地域では、土佐清水市・黒潮町・三原村が掲載されており、宿毛市・四万十町・大月町は掲載されていません。また、2026年12月4日時点のセンター公式サイトでは、画面に表示されている拠点は高知センターと安芸センターで、四万十市内の拠点は表示されていません（会場案内にも掲載なし）。来所での登録や閲覧を希望する場合は、センターの出張登録閲覧会の日程もあわせてご確認ください。
            </p>
            <p>
              市の結婚支援センターは、イベントの参加者に対して、市の出会いサポート事業とあわせてこうち出会いサポートセンターへの登録を勧めるとしています（令和8年度の実施計画書）。市の事業は少人数のお引き合わせとイベント、県のセンターは県内全域の会員からの検索という役割の違いがあるため、両方を併用する方法もあります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOISHIYO_MATCHING_URL} {...ext}>こうち出会いサポートセンター「高知で恋しよ!!マッチング」</a>・<a href={KOISHIYO_JOSEI_URL} {...ext}>お知らせ「マッチングサイト入会登録料の助成について」</a>・<a href={KOISHIYO_TOP_URL} {...ext}>公式トップ</a>・<a href={KOISHIYO_ACCESS_URL} {...ext}>「会場案内」</a>・<a href={PLAN2_URL} {...ext}>四万十市 実施計画書 個票2（PDF）</a>（いずれも2026年12月4日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">四万十市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）の市区町村別の表から、四万十市と高知県の婚姻件数、四万十市の出生数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>四万十市 婚姻件数</th><th className={th}>四万十市 出生数</th><th className={th}>高知県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.shimanto}件</td><td className={td}>{t.shimantoBirth}人</td><td className={td}>{t.kochi.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              四万十市の婚姻件数は2019年の{first.shimanto}件から2025年の{last.shimanto}件へ、約{shimantoDrop}%減りました。同じ期間の高知県全体の減少率は約{kochiDrop}%です（いずれも当サイト算出）。2025年の{last.shimanto}件は、1か月あたり約{perMonth}件に相当します。2021年に92件まで減った後は100件前後で推移しており、件数が少ないため年ごとの増減があります。出生数は2019年の216人から2025年の139人へ減っています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>幡多地域の市町（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {neighbors.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage}件</td><td className={td}>{v.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              四万十市の婚姻件数は、市の実施計画書が連携先に挙げる近隣の市町の中で最も多く、宿毛市の約1.9倍です（当サイト算出）。なお、四万十町は四万十市とは別の自治体（高岡郡）です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（39高知県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月4日確認）。減少率・1か月あたりの件数・倍率は当サイトが算出したものです。市の実施計画書に記載された婚姻件数「100（R6年）」は、この統計の2023年の値（100件）と一致し、2024年の値（105件）とは異なります。差の理由は当サイトでは確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">四万十市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>四万十市 男性</th><th className={th}>四万十市 女性</th><th className={th}>高知県 男性</th><th className={th}>高知県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.sM}</td><td className={td}>{c.sF}</td><td className={td}>{c.kM}</td><td className={td}>{c.kF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。四万十市の未婚率は、25〜49歳のすべての年代で、男女ともに高知県を下回ります。特に30〜34歳は男性45.7%（高知県50.7%）、女性31.3%（同38.7%）と、県との差が5ポイント以上あります。全国と比べると、男性の35〜39歳以上はやや高く、女性はおおむね同程度です。
            </p>
            <p>
              四万十市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。市内の同年代の未婚者は合計で1,600人余りのため、市の事業に加えて、幡多地域の広域イベントや県のセンター、オンラインで活動できる結婚相談所も含めて検討するのが目安です。なお、市の実施計画書では、20代男性の未婚率72.3%・30代男性32.8%（いずれも令和6年度）などを指標に掲げていますが、算出方法が異なるため上の表の値とは一致しません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口（15歳以上）（e-Stat）</a>・<a href={PLAN1_URL} {...ext}>四万十市 実施計画書 個票1（PDF）</a>（いずれも2026年12月4日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>四万十市の婚活イベント</td><td className={td}>1回1,000〜2,000円（2026年8月・12月の回）。令和5年度の回は無料〜4,000円</td><td className={td}>イベントでの交流とマッチング（男女各10〜20名程度）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市制20周年記念「恋旅」（2026年2〜3月）</td><td className={td}>男性32,000円（研修用の食料費別）／女性30,000円（交通費・宿泊費・食事代込み）</td><td className={td}>3日間の交流イベント（男性は事前セミナー3回）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>出会いサポート事業（しまんとマリッジ）</td><td className={td}>市のページ・公式サイトでは記載を確認できませんでした</td><td className={td}>婚活サポーターによる少人数のお引き合わせ（期間2年）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>こうち出会いサポートセンター</td><td className={td}>2年コース10,000円／半年コース3,000円（20代・30代）＋対面お引き合わせ1回2,000円。四万十市の登録料助成はなし</td><td className={td}>マッチングサイトで県内の会員を検索し、お引き合わせを申し込む</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい方は、まず市の婚活イベントと出会いサポート事業、県のセンターが選択肢になります。一方、市の出会いサポート事業の登録者は令和7年度で65人と少なく、イベントも各回の定員が男女各10名程度です。お相手の選択肢を広げたい方や、交際中の助言を継続して受けたい方は、オンラインで活動できる民間の結婚相談所と比較して検討するのが目安です。なお、当サイトの相談所データベースには高知県の相談所データがなく、2026年12月4日時点で四万十市内の結婚相談所の収録はありません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、上記の各出典で2026年12月4日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kochi/" className={pill}>高知県の結婚支援（こうち出会いサポートセンター）</Link>
            <Link href="/knowledge/oogata/" className={pill}>大潟村の婚活支援</Link>
            <Link href="/knowledge/ube/" className={pill}>宇部市の婚活支援</Link>
            <Link href="/knowledge/akihabara/" className={pill}>秋葉原の婚活</Link>
            <Link href="/knowledge/kitasenju/" className={pill}>北千住の婚活</Link>
            <Link href="/knowledge/20s/" className={pill}>20代の婚活</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
            <Link href="/compare/online/" className={pill}>オンライン型の結婚相談所</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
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

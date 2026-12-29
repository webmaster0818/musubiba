import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-01 確認）。
// ・田原市の結婚支援ページの掲載内容（田原市結婚支援センター・婚活イベント・結婚新生活支援事業補助金・恋サポメール・地域少子化対策重点推進交付金を活用した事業・ハピクル・あいこんナビ・結婚支援に関する様式）：田原市「結婚支援」（ページ番号1000015）
// ・田原市結婚支援センター（市が開設・RunLand株式会社に運営を委託・恋サポメールから恋サポLINEへの移行・親御様向け結婚支援相談会）、担当課（福祉部地域福祉課 地域援護係・0531-23-3512）：田原市「田原市結婚支援センター」（2026年7月9日更新）
// ・婚活イベントの最新情報はセンターのサイトに掲載：田原市「婚活イベント」（2025年7月7日更新）
// ・結婚新生活支援事業補助金（上限30万円／60万円・婚姻期間 令和8年1月1日〜令和9年3月12日・39歳以下・所得500万円未満・4つの取組のいずれか1つ・対象経費・申請期間 令和8年6月1日〜令和9年3月12日・予算額に達した時点で終了・地域福祉課窓口へ直接提出）：田原市「田原市結婚新生活支援事業補助金」（2026年6月1日更新）
// ・国の地域少子化対策重点推進交付金で行う4事業（結婚支援センター運営・婚活支援事業・ライフデザイン支援事業・結婚新生活支援事業）：田原市「地域少子化対策重点推進交付金を活用した事業について」（2026年6月20日更新）。添付の実施計画書（PDF）は取得できず、事業費は未掲載
// ・登録資格（18歳以上の未婚の方・婚姻後に田原市内に居住する意思・男性は市内在住または在勤・女性は居住地を問わない）、登録無料（イベントは実費）、年齢制限なし・20代〜40代が中心で30歳前後が最多、全国約60,000人から検索できるお見合いシステム（24時間365日）、写真と独身証明書が必要、相談の開所日・時間・会場（e-space 会議室・田原町西大浜13-1）、親からの相談：田原市結婚支援センター公式サイト トップページ
// ・12月の対面開所日（12月12日・12月20日）と年末年始休業（12月25日まで・2027年1月4日から）：同センター「【重要：12月】センター開所日および年末年始休業のお知らせ」（2026年11月10日掲載）
// ・2026年度の婚活イベント（共感マッチング 3月22日／ドッヂビー スポーツコン 6月13日／スイーツ日和♡恋時間 9月26日／恋がはじまるX'mas 12月12日：日時・会場・対象年齢・参加条件・定員・参加費・応募期間・抽選の方法）：同センターの各イベントサイト（d6〜d9.taharashi.com）
// ・恋がはじまるX'mas の抽選結果送付と女性参加者のキャンセル待ち募集（2026年12月1日のお知らせ）：同イベントサイト
// ・親御様向け結婚支援相談会（8月と11月の開催、11月は2026年11月21日・田原市在住または在勤の子をもつ親）：同センター お知らせ（2026年5月27日・9月8日掲載）・トップページ
// ・ハピクル（東三河五市の連携・ハピクル宣言・田原市結婚支援センターの紹介文「登録者66,000人」・12月5日の婚活サポート相談会の豊橋会場（豊橋市役所東館2階 相談室）・豊川市の婚活サポート窓口）：豊橋市「結婚支援東三河五市連携プロジェクト『ハピクル』」（ページ番号34585・更新日の表示なし）
// ・蒲郡市の婚活応援事業（年2回程度の婚活イベント・令和7年7月6日の七夕婚活イベント）：蒲郡市「男女共同参画 婚活応援事業」（2025年6月16日更新）
// ・県のリーフレット第2弾・第3弾に掲載された県内自治体主催の婚活イベント（田原市・東三河の市の掲載なし）：愛知県「令和8年度愛知県結婚支援事業及び県内自治体が開催する婚活イベント等について」（2026年11月19日更新）
// ・2019〜2024年の婚姻件数・出生数（田原市・愛知県）、2024年の婚姻件数・離婚件数（豊橋市・豊川市・蒲郡市・新城市）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（23愛知県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年）。増減率は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（田原市・愛知県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・あいマリの料金（入会料・登録更新料・成婚料なし）・会員数4,890名等（2026年11月30日時点）・対象・相談員の対応時間・電話：あいち結婚サポートセンター トップページ・「初めての方へ」・「よくあるご質問」（2026-12-24 再確認で更新）
// ・婚活サポート相談会（非会員対象・2026年度の開催地と日程・時間帯・無料）：同センター「【初開催】婚活サポート相談会を開催します」
// ・あいマリWINTERマッチングキャンペーン（2026年12月1日〜2027年3月31日・条件検索のお見合い申込みを月4名から6名に拡大）：同センター お知らせ（2026年11月24日）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・当サイトDB（data-agencies-aichi.json）に田原市内の相談所の収録なし

const CITY = "https://www.city.tahara.aichi.jp";
const CITY_KEKKON_URL = `${CITY}/kurashi/kekkonshien/index.html`;
const CITY_CENTER_URL = `${CITY}/kurashi/kekkonshien/1009867.html`;
const CITY_EVENT_URL = `${CITY}/kurashi/kekkonshien/1012025.html`;
const CITY_SHINSEIKATSU_URL = `${CITY}/kurashi/kekkonshien/1008209.html`;
const CITY_KOFUKIN_URL = `${CITY}/kurashi/kekkonshien/1011034.html`;
const CENTER_URL = "https://taharashi.com/";
const CENTER_DEC_URL = "https://taharashi.com/2027-01/";
const CENTER_OYA_URL = "https://taharashi.com/post-349/";
const EV_D6_URL = "https://d6.taharashi.com/";
const EV_D7_URL = "https://d7.taharashi.com/";
const EV_D8_URL = "https://d8.taharashi.com/";
const EV_D9_URL = "https://d9.taharashi.com/";
const HAPIKURU_URL = "https://www.city.toyohashi.lg.jp/34585.htm";
const GAMAGORI_URL = "https://www.city.gamagori.lg.jp/unit/kyodo/konkatsu.html";
const PREF_KEKKON_URL = "https://www.pref.aichi.jp/soshiki/kosodate/kekkonshien.html";
const VITAL_2024_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040320351";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981479";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";
const AIMARI_TOP_URL = "https://ai-mari.pref.aichi.jp/";
const AIMARI_BEGINNER_URL = "https://ai-mari.pref.aichi.jp/beginner";
const AIMARI_FAQ_URL = "https://ai-mari.pref.aichi.jp/faq";
const AIMARI_SOUDAN_URL =
  "https://ai-mari.pref.aichi.jp/event/%e3%80%90%e5%88%9d%e9%96%8b%e5%82%ac%e3%80%91%e5%a9%9a%e6%b4%bb%e3%82%b5%e3%83%9d%e3%83%bc%e3%83%88%e7%9b%b8%e8%ab%87%e4%bc%9a%e3%82%92%e9%96%8b%e5%82%ac%e3%81%97%e3%81%be%e3%81%99/";
const AIMARI_WINTER_URL =
  "https://ai-mari.pref.aichi.jp/%e3%81%82%e3%81%84%e3%81%a1%e7%b5%90%e5%a9%9a%e3%82%b5%e3%83%9d%e3%83%bc%e3%83%88%e3%82%bb%e3%83%b3%e3%82%bf%e3%83%bc%e3%80%8c%e3%81%82%e3%81%84%e3%83%9e%e3%83%aa%ef%bd%97%ef%bd%89%ef%bd%8e%ef%bd%94/";

// 人口動態統計（確定数）中巻 総覧 第2表（23愛知県）から転記（各年・件数）
const trend = [
  { year: 2019, tahara: 241, taharaBirth: 361, aichi: 39933 },
  { year: 2020, tahara: 184, taharaBirth: 356, aichi: 35390 },
  { year: 2021, tahara: 173, taharaBirth: 318, aichi: 33509 },
  { year: 2022, tahara: 163, taharaBirth: 334, aichi: 33434 },
  { year: 2023, tahara: 156, taharaBirth: 283, aichi: 31759 },
  { year: 2024, tahara: 140, taharaBirth: 220, aichi: 32250 },
];

// 同 2024年 東三河の市（件数）
const higashiMikawa = [
  { area: "豊橋市", marriage: 1338, divorce: 563 },
  { area: "豊川市", marriage: 752, divorce: 265 },
  { area: "蒲郡市", marriage: 278, divorce: 96 },
  { area: "田原市", marriage: 140, divorce: 80 },
  { area: "新城市", marriage: 99, divorce: 43 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", tM: "76.7%", tF: "59.4%", aM: "72.2%", aF: "58.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", tM: "53.4%", tF: "30.5%", aM: "45.4%", aF: "29.9%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", tM: "41.9%", tF: "19.6%", aM: "33.0%", aF: "19.4%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", tM: "33.5%", tF: "14.8%", aM: "28.1%", aF: "16.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", tM: "30.7%", tF: "12.5%", aM: "26.4%", aF: "14.5%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 田原市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [1065, 884, 753];
const unmarriedFemale = [655, 459, 321];

export const metadata: Metadata = {
  title: "田原市で婚活する方へ｜市の結婚支援センター（登録無料）・新婚補助最大60万円・婚姻件数の推移",
  description:
    "田原市が開設する田原市結婚支援センターは登録無料で、男性は市内在住・在勤の方が対象です。2026年度の婚活イベント、最大60万円の結婚新生活支援補助、2019〜2024年の婚姻件数、未婚率、県のあいマリと民間の結婚相談所の費用を公式情報で整理しています。",
  alternates: { canonical: "/knowledge/tahara/" },
};

const faqs = [
  {
    q: "田原市結婚支援センターは誰が登録できますか？",
    a: "センターの公式サイトによると、登録資格は「婚姻後、田原市内に居住する意思のある18歳以上の未婚の方」で、男性は田原市在住または在勤の方、女性は居住地を問いません。年齢の上限は設けられておらず、20代〜40代が中心で30歳前後の方が最も多いと案内されています。再婚の方、お子さんがいる方も利用できます。登録には写真と独身証明書が必要です（2026年12月1日確認）。",
  },
  {
    q: "田原市結婚支援センターの費用はかかりますか？",
    a: "登録は無料で、イベントに参加する場合は実費がかかります。入会後は、全国約60,000人の登録者からお見合い相手を探せるシステムを24時間365日無料で利用できると案内されています（豊橋市のハピクルのページでは「登録者66,000人」と記載されており、数値は掲載先によって異なります）。",
  },
  {
    q: "田原市の婚活イベントには市外の人も参加できますか？",
    a: "2026年度に田原市結婚支援センターが開いたイベントの参加条件は、男性が「東三河在住の独身の方」、女性は居住地を問わない独身の方でした。応募が定員を超えた場合は抽選となり、参加者の半数を田原市内在住の方とするように抽選すると案内されています。次回以降の条件は、各イベントの募集ページでご確認ください。",
  },
  {
    q: "田原市の結婚新生活支援事業補助金はいくらですか？",
    a: "夫婦ともに婚姻日の年齢が29歳以下の場合は最大60万円、それ以外で夫婦ともに39歳以下の場合は最大30万円です。令和8年1月1日から令和9年3月12日までに婚姻し、田原市内に新居を構えて夫婦ともに市内に住んでいること、夫婦の令和7年の所得合計が500万円未満であること、ライフデザイン支援講座の受講など4つの取組のいずれか1つを行うことなどが条件です。申請期間は令和8年6月1日から令和9年3月12日までで、予算額に達した時点で受付が終了します。",
  },
  {
    q: "田原市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、田原市の婚姻件数は2024年が140件で、2019年の241件から約41.9%減っています（当サイト算出）。同じ期間の愛知県全体の減少率は約19.2%で、田原市の減り方は県全体より大きくなっています。理由は統計からは断定できません。",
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
  headline: "田原市で婚活する方へ：田原市結婚支援センターと婚活イベント、結婚新生活支援補助、婚姻件数と未婚率、あいマリ・民間の結婚相談所との比較",
  description:
    "田原市結婚支援センターの登録資格と相談体制、2026年度の婚活イベント、結婚新生活支援事業補助金、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、あいち結婚サポートセンター（あいマリ）、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-01",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/tahara/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "田原市の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/tahara/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeTahara() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const taharaDrop = (((first.tahara - last.tahara) / first.tahara) * 100).toFixed(1);
  const aichiDrop = (((first.aichi - last.aichi) / first.aichi) * 100).toFixed(1);
  const perMonth = (last.tahara / 12).toFixed(0);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "田原市の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          田原市で婚活する方へ：田原市結婚支援センターと婚活イベント、結婚新生活支援補助、婚姻件数と未婚率、あいマリ・民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月29日（対面相談日と年末年始の休業を田原市結婚支援センターのお知らせで確認。終了した催しの表記を更新）。前回更新: 2026年12月1日（田原市の結婚支援ページ、田原市結婚支援センターと各イベントサイト、豊橋市のハピクル、愛知県の結婚支援事業、あいち結婚サポートセンターは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から転記・算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />田原市には市が開設した無料の結婚支援センターがあり、イベントと新婚世帯の補助も行われています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>田原市は<strong>「田原市結婚支援センター」</strong>を開設しています（運営はRunLand株式会社に委託）。<strong>登録は無料</strong>で、男性は市内在住・在勤の方、女性は居住地を問いません。対面相談は月2回、オンライン・電話の相談は週5日です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年度は同センターが<strong>婚活イベントを4回</strong>（参加費500円〜2,800円）と親向けの相談会を開いています。12月12日の「恋がはじまるX&apos;mas」は応募期間が11月29日で終了しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、新居の購入費・家賃・引越費用などに<strong>最大60万円</strong>（夫婦ともに29歳以下。39歳以下は最大30万円）の結婚新生活支援事業補助金があります（申請は令和9年3月12日まで）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>田原市の婚姻件数は2024年が<strong>{last.tahara}件</strong>で、2019年の{first.tahara}件から<strong>約{taharaDrop}%減少</strong>しました（愛知県全体は約{aichiDrop}%減・当サイト算出）。30〜34歳男性の未婚率は53.4%で、県（45.4%）より高い水準です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の<strong>あいち結婚サポートセンター（あいマリ・無料）</strong>も利用できます。担当者による紹介や交際中の助言を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">田原市の結婚支援の全体像</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              田原市公式サイトの「結婚支援」のページには、田原市結婚支援センター、婚活イベント、田原市結婚新生活支援事業補助金、結婚支援メールサービス（恋サポメール）、地域少子化対策重点推進交付金を活用した事業、東三河五市の連携プロジェクト「ハピクル」が掲載されています。担当は福祉部地域福祉課（地域援護係、電話 0531-23-3512）です。当サイトでは2026年12月1日に各ページを確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>事業</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>田原市結婚支援センター運営事業</td><td className={td}>結婚希望者やその家族からの相談対応と、出会いから結婚までの継続的な支援</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚活支援事業</td><td className={td}>独身男女の出会いの機会をつくる交流会・セミナーの開催</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ライフデザイン支援事業</td><td className={td}>結婚・出産・子育てなどのライフステージを考えるライフデザイン講座の開催</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚新生活支援事業</td><td className={td}>新婚世帯の住居費・引越費用などの補助（最大60万円）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>恋サポLINE</td><td className={td}>メール配信の「恋サポメール」から移行。センターや他市町村、民間団体のイベント情報をLINEで配信</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              上の4事業は、国（内閣府）の地域少子化対策重点推進交付金を活用して実施すると案内されています。各事業の実施計画書（PDF）が市のページに添付されていますが、当サイトでは2026年12月1日時点で内容を取得できなかったため、事業費は掲載していません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_KEKKON_URL} {...ext}>田原市「結婚支援」</a>・<a href={CITY_KOFUKIN_URL} {...ext}>「地域少子化対策重点推進交付金を活用した事業について」（2026年6月20日更新）</a>・<a href={CITY_CENTER_URL} {...ext}>「田原市結婚支援センター」（2026年7月9日更新）</a>（いずれも2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">田原市結婚支援センターの登録資格と相談の受け方</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              田原市結婚支援センターは、結婚を希望する方を支援するために田原市が開設したセンターで、運営は市の委託を受けたRunLand株式会社が行っています。センターの公式サイトに掲載されている内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録資格</td><td className={td}>婚姻後、田原市内に居住する意思のある18歳以上の未婚の方。男性は田原市在住または在勤の方、女性は居住地を問わない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>費用</td><td className={td}>登録無料（イベントに参加する場合は実費）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>年齢</td><td className={td}>年齢制限なし。20代〜40代が中心で、30歳前後の方が最も多い</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お相手の探し方</td><td className={td}>入会後、全国約60,000人の登録者からお見合い相手を探せるシステムを24時間365日利用可能</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会の流れ</td><td className={td}>申込みフォームから申込み→本人確認書類・独身証明書等を持参して来所し、カウンセラーとの初回面談とプロフィール作成→入会手続き完了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>オンライン・電話相談</td><td className={td}>月・木・土・日曜日 10時〜17時、金曜日 18時〜21時（第1土曜日・第3日曜日は対面相談のため除く。火・水曜日、祝日、年末年始は休み）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対面相談</td><td className={td}>月2回（通常は第1土曜日・第3日曜日の10時〜17時）。会場はコワーキングスペース e-space 会議室（LaLaGran 敷地内、田原市田原町西大浜13-1）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2027年1月の対面相談日は、1月9日（土、第2土曜日）と1月17日（日）と告知されています。12月26日（土）〜1月3日（日）は休業で、年始は1月4日（月）から開所します。子どもの結婚について親が相談することもでき、子ども本人の意思を確認してシステムに登録した後に、専属のカウンセラーがシステムから紹介すると案内されています。
            </p>
            <p>
              なお、お見合いシステムの登録者数は、センターの公式サイトでは「全国約60,000人」、豊橋市のハピクルのページでは「登録者66,000人」と記載されており、掲載先によって数値が異なります。当サイトでは、どのシステムの数値かを2026年12月1日時点で確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENTER_URL} {...ext}>田原市結婚支援センター 公式サイト</a>・<a href={CENTER_DEC_URL} {...ext}>「【重要】1月の開所日および年末年始休業のお知らせ」（2026年12月10日掲載・12月29日確認）</a>・<a href={CITY_CENTER_URL} {...ext}>田原市「田原市結婚支援センター」（2026年7月9日更新）</a>・<a href={HAPIKURU_URL} {...ext}>豊橋市「結婚支援東三河五市連携プロジェクト『ハピクル』」</a>（いずれも2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">2026年度の田原市主催の婚活イベント</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              田原市の「婚活イベント」のページは、最新情報を田原市結婚支援センターのサイトで案内しています。2026年度に同センターが募集したイベントは次の4回です（各イベントサイトより）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>イベント・日時</th><th className={th}>会場</th><th className={th}>対象年齢</th><th className={th}>定員</th><th className={th}>参加費</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={EV_D6_URL} {...ext}>共感マッチング</a> 3月22日（日）13時30分〜16時（開催済み）</td><td className={td}>田原福祉センター</td><td className={td}>25〜39歳</td><td className={td}>男女各8名</td><td className={td}>男性1,500円／女性500円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={EV_D7_URL} {...ext}>ドッヂビー スポーツコン</a> 6月13日（土）13時30分〜16時30分（開催済み）</td><td className={td}>田原市総合体育館</td><td className={td}>20〜35歳</td><td className={td}>男女各12名</td><td className={td}>500円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={EV_D8_URL} {...ext}>スイーツ日和♡恋時間</a> 9月26日（土）17時30分〜20時（開催済み）</td><td className={td}>CAFE ななつやま</td><td className={td}>25〜39歳</td><td className={td}>男女各8名</td><td className={td}>男性2,800円／女性1,500円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={EV_D9_URL} {...ext}>恋がはじまるX&apos;mas</a> 12月12日（土）17時30分〜20時（終了）</td><td className={td}>WASHAGANCHI</td><td className={td}>30〜45歳</td><td className={td}>男女各8名</td><td className={td}>男性2,500円／女性1,500円</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              参加条件は4回とも、男性は「東三河在住の独身の方」、女性は居住地を問わない独身の方で、当日は写真付きの身分証明書の提示が必要です。応募が多い場合は抽選となり、参加者の半数を田原市内在住の方とするように抽選すると案内されています。4回はいずれも開催日を過ぎています。
            </p>
            <p>
              このほか、同センターは田原市在住または在勤の子どもをもつ親を対象に「親御様向け結婚支援相談会」を2026年8月と11月（11月21日）に開いています。次回以降のイベントは、センターのサイトと恋サポLINEで告知されます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_EVENT_URL} {...ext}>田原市「婚活イベント」（2025年7月7日更新）</a>・田原市結婚支援センターの各イベントサイト・<a href={CENTER_OYA_URL} {...ext}>「親御様向け婚活支援相談会の募集を開始しました！」（2026年9月8日掲載）</a>（いずれも2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">田原市結婚新生活支援事業補助金（最大60万円）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（令和8年度）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助上限</td><td className={td}>夫婦ともに29歳以下：最大60万円／それ以外で夫婦ともに39歳以下：最大30万円（1,000円未満切り捨て）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚姻の時期</td><td className={td}>令和8年1月1日〜令和9年3月12日に婚姻届が受理されたこと（夫婦ともに婚姻日の年齢が39歳以下）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>婚姻を機に田原市内の住居を購入または賃借して居住し、申請時に夫婦ともに市内に住んでいること。夫婦の令和7年の所得合計が500万円未満（貸与型奨学金の年間返済額は控除可）。市税の滞納がないこと</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>あわせて必要な取組</td><td className={td}>ライフデザイン支援講座、プレコンセプションケアに関する講座、医療機関等への妊娠・出産に関する相談、共家事・共育て講座のいずれか1つ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>令和8年4月1日〜令和9年3月12日に支払った、市内の新居の取得費（土地代を除く）、家賃・敷金・礼金・共益費・仲介手数料、リフォーム費用、引越業者への支払い</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間・方法</td><td className={td}>令和8年6月1日〜令和9年3月12日。支払い後に市役所地域福祉課の窓口へ直接提出。予算額に達した時点で受付終了</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              令和7年度に交付を受けて補助上限額に達しなかった世帯も対象とされています。家具・家電の購入費や外構工事の費用は対象外です。受付状況は、申請前に地域福祉課（0531-23-3512）へ確認するのが確実です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SHINSEIKATSU_URL} {...ext}>田原市「田原市結婚新生活支援事業補助金」（2026年6月1日更新）</a>（2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">田原市の婚姻件数の推移（2019〜2024年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）の市区町村別の表から、田原市と愛知県の婚姻件数、田原市の出生数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>田原市 婚姻件数</th><th className={th}>田原市 出生数</th><th className={th}>愛知県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.tahara}件</td><td className={td}>{t.taharaBirth}人</td><td className={td}>{t.aichi.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              田原市の婚姻件数は2019年の{first.tahara}件から2024年の{last.tahara}件へ、約{taharaDrop}%減りました。同じ期間の愛知県全体の減少率は約{aichiDrop}%です（いずれも当サイト算出）。2024年の{last.tahara}件は、1か月あたり約{perMonth}件に相当します。減少の理由は、この統計からは断定できません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>東三河の市（2024年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {higashiMikawa.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{v.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              人口千人当たりの婚姻率は、愛知県の「人口動態統計（確定数）の概況」に掲載されていますが、当サイトでは2026年12月1日時点で同資料（PDF）を取得できなかったため、件数のみを掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2024_URL} {...ext}>厚生労働省「人口動態統計（確定数）2024年 中巻 総覧 第2表（23愛知県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2023年の同表（いずれも2026年12月1日確認）。減少率と1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">田原市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>田原市 男性</th><th className={th}>田原市 女性</th><th className={th}>愛知県 男性</th><th className={th}>愛知県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.tM}</td><td className={td}>{c.tF}</td><td className={td}>{c.aM}</td><td className={td}>{c.aF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。田原市の男性の未婚率はどの年代も愛知県・全国より高く、30〜34歳では53.4%（愛知県45.4%・全国47.4%）、35〜39歳では41.9%（愛知県33.0%・全国34.5%）です。女性は25〜39歳で愛知県とほぼ同じ水準、40歳以上では県・全国より低くなっています。
            </p>
            <p>
              田原市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。同じ年代の人口そのものも男性が多くなっています（25〜29歳で男性1,403人・女性1,113人）。市のセンターとイベントは女性の居住地を問わない条件のため、市外在住の女性とも出会う機会があります。男性の方は、市のセンターに加えて、県のあいマリやオンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月1日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">田原市から利用できるあいち結婚サポートセンター（あいマリ）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              愛知県のあいち結婚サポートセンター（愛称：あいマリ）は、AIマッチングシステムによる出会いの提供と、成婚までの伴走型のサポートを行うオンライン型のセンターです。入会料・登録更新料・成婚料はかかりません（通信料や、お見合い・デートの飲食代などは実費）。入会条件や手続きの詳細は、当サイトの<Link href="/knowledge/ichinomiya/" className="text-[#A08447] underline">一宮市の婚活支援（いち婚・あいマリ）</Link>で整理しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>結婚を希望し、自ら努力する意思のある18歳から概ね49歳までの独身の方で、県内在住・在勤・在学または今後愛知県に移住する意思のある方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会員数など</td><td className={td}>会員数4,890名、マッチング数（累計）6,542組、成婚数（累計）65組（2026年11月30日時点）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚活サポート相談会（非会員向け・無料）</td><td className={td}>相談員と1対1の個別相談。2026年度は8月2日碧南市・8月8日大府市・9月12日知立市・10月4日豊田市・12月5日豊橋市・冬頃名古屋市。豊橋会場は豊橋市役所東館2階 相談室で、女性10時・11時・12時、男性14時・15時からの枠</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>WINTERマッチングキャンペーン</td><td className={td}>2026年12月1日〜2027年3月31日。条件検索でお見合いを申し込める人数を、通常の1か月最大4名から最大6名に拡大（既存会員と、2027年1月31日までに入会申込みをした方が対象）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相談員の対応時間</td><td className={td}>月・木・金曜日 12時〜20時、土・日曜日・祝日 10時〜18時（火・水曜日と年末年始は休所）。電話 052-898-4224</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              田原市結婚支援センターとあいマリは運営主体が異なります。市のセンターは男性の登録が市内在住・在勤の方に限られる一方、あいマリは県内在住・在勤・在学の方などが対象で、田原市外に勤める方も登録できます。東三河で開かれるあいマリの相談会は、2026年度は12月5日の豊橋会場が案内されていました（終了）。あいマリの出張登録会は、2027年1月9日に豊川市プリオ生涯学習センターで予定されています（2026年12月29日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={AIMARI_TOP_URL} {...ext}>あいち結婚サポートセンター トップページ</a>・<a href={AIMARI_BEGINNER_URL} {...ext}>「初めての方へ」</a>・<a href={AIMARI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={AIMARI_SOUDAN_URL} {...ext}>「【初開催】婚活サポート相談会を開催します」</a>・<a href={AIMARI_WINTER_URL} {...ext}>「あいマリＷＩＮＴＥＲマッチングキャンペーン」のお知らせ（2026年11月24日）</a>・<a href={HAPIKURU_URL} {...ext}>豊橋市「ハピクル」</a>（いずれも2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東三河の近隣市の結婚支援</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              田原市・豊橋市・豊川市・蒲郡市・新城市の東三河五市は、結婚支援の連携プロジェクト「ハピクル」に取り組んでおり、イベントの参加要件を可能な限り「市内在住または在勤」から東三河地域に広げることなどを掲げています。田原市のイベントで男性の参加条件が「東三河在住」となっているのも、この方針に沿ったものです。
            </p>
            <p>
              ハピクルのページでは、豊川市の「婚活サポート窓口」（豊川市内在住・在勤の20〜49歳の独身の方・登録料無料・令和8年4月〜令和9年3月の第2土曜日）も紹介されています。蒲郡市は、男女共同参画事業の一環として年2回程度の婚活イベントを企画していると案内しており、直近の掲載は令和7年7月6日の「100人集まれ！がまごおり七夕婚活イベント」です（ページの更新日は2025年6月16日）。
            </p>
            <p>
              愛知県が公表している県内自治体主催の婚活イベントの一覧（2026年度第2弾・第3弾のリーフレット）には、田原市を含む東三河の市のイベントは掲載されていませんでした（2026年12月1日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HAPIKURU_URL} {...ext}>豊橋市「結婚支援東三河五市連携プロジェクト『ハピクル』」</a>・<a href={GAMAGORI_URL} {...ext}>蒲郡市「男女共同参画 婚活応援事業」（2025年6月16日更新）</a>・<a href={PREF_KEKKON_URL} {...ext}>愛知県「令和8年度愛知県結婚支援事業及び県内自治体が開催する婚活イベント等について」（2026年11月19日更新）</a>（いずれも2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>田原市結婚支援センター</td><td className={td}>登録無料（イベントは実費。2026年度は1回500円〜2,800円）</td><td className={td}>お見合いシステムでの検索、カウンセラーによる相談・紹介、市主催のイベント</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>あいち結婚サポートセンター（あいマリ）</td><td className={td}>入会料・登録更新料・成婚料なし（飲食代などは実費）</td><td className={td}>AIによる紹介と会員自身の検索、相談員によるオンラインの相談</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              田原市にお住まいの方、または市内に勤務する男性は、まず無料の田原市結婚支援センターと県のあいマリが選択肢になります。市のセンターの対面相談は月2回のため、担当者との継続的な面談や交際中の細かな助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。なお、当サイトの相談所データベースには、2026年12月1日時点で田原市内の結婚相談所の収録はありません。豊橋・名古屋方面の相談所や、自宅から活動できるオンライン型も含めて比べる場合は、<Link href="/area/nagoya/" className="underline">名古屋・愛知の結婚相談所</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、各公式サイトで2026年12月1日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kariya/" className={pill}>刈谷市の結婚相談所と婚活支援</Link>
            <Link href="/knowledge/ichinomiya/" className={pill}>一宮市の婚活支援（いち婚・あいマリ）</Link>
            <Link href="/area/nagoya/" className={pill}>名古屋・愛知の結婚相談所</Link>
            <Link href="/knowledge/gifu/" className={pill}>おみサポ・ぎふ（岐阜県）</Link>
            <Link href="/knowledge/mie/" className={pill}>三重県の結婚支援</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/kofu/" className={pill}>甲府市の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/yokkaichi/" className={pill}>四日市市の婚活支援</Link>
            <Link href="/knowledge/toyokawa/" className={pill}>豊川市の婚活支援と相談所の料金</Link>
            <Link href="/knowledge/marugame/" className={pill}>丸亀市の婚活支援</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-04 確認）。対象は富山県下新川郡朝日町（他県の朝日町ではない）。
// ・朝日町公式サイト「結婚・婚活支援」（住民・子ども課）の掲載ページは3件のみ（マリピタ掲載のお知らせ（2023年3月14日更新）・adoor入会登録料の補助・adoorの案内）：朝日町「結婚・婚活支援」一覧（2026-12-04 確認）
// ・とやまマリッジサポートセンター入会登録料の補助（令和5年4月1日以降に入会・町内に住所があり現に婚姻していない・税の滞納なし・他の同様の補助なし・男女あわせて10名まで先着・補助対象経費は入会登録料10,000円・補助額は2分の1で上限5,000円・入会手続き前に申請書兼誓約書を住民・子ども課へ提出・1人1回（交付日から2年経過後に成婚に至らなかった場合は再申請可）・入会後に実績報告書と領収書等の写し・額の確定通知後に請求書・問い合わせ 生活環境・定住係 内線154）：朝日町「とやまマリッジサポートセンター入会登録料を補助いたします！」（2023年5月9日更新）。令和8年度の受付状況・残り枠は確認できなかった
// ・町の adoor 案内ページ（事前の来所予約が必要・県民会館／ウイング・ウイング高岡／新川文化ホールの受付）：朝日町「とやまマリッジサポートセンター（愛称：adoor）」（2023年8月15日更新）
// ・結婚新生活支援事業（令和8年1月1日〜令和9年3月31日に婚姻・夫婦ともに婚姻時39歳以下・令和7年中の夫婦の所得合計500万円未満（奨学金返還・婚姻に伴う離職等は別途算出）・夫婦の住所が町内・町税等の滞納なし・他制度の引越費用補助を受けていない・助成額30万円・対象経費は令和8年4月1日〜令和9年3月31日に支払った引越事業者等への引越費用・申請書類）：朝日町「結婚新生活を応援します！」（2026年6月12日更新）
// ・令和8年度実施計画書（地域少子化対策重点推進交付金・住民・子ども課・実施期間 令和8年4月1日〜令和9年3月31日・事業開始 令和6年度・総事業費300,000円・対象費用は引越費用のみ・新規世帯見込1世帯・令和7年度申請世帯数 12月までの実績0世帯・広報に adoor を活用・平成27年度から民間事業者の婚活イベントへの補助と婚活サポーターの設置に取り組んでいる旨の記載）：朝日町「地域少子化対策重点推進交付金の活用について」（2026年6月12日更新）添付PDF（サーバー上の更新 2026年6月12日）
// ・朝日町賃貸住宅家賃補助金（新婚世帯＝婚姻の届出日と入居日の期間が1年以内・3年以上居住する意思・単身世帯でない等・家賃の2分の1、上限 民間賃貸10,000円／空家バンク登録住宅20,000円・最大36か月・入居月の翌月末日までに申請）：朝日町 建設課「定住サポート事業」（2026年9月28日更新）掲載のPRチラシ（PDF）
// ・朝日町住宅取得促進補助金の新婚加算50万円（婚姻届出日から請負・売買契約日まで5年以内の夫婦・加算は合計100万円が上限・住宅取得費200万円未満は加算対象外・入居後1年以内に申請・5年以上居住）：同「定住サポート事業」掲載の「朝日町住宅取得促進補助金（拡充）PRチラシ」（PDF、サーバー上の更新 2026年8月20日）
// ・婚姻届の届出地・必要なもの：朝日町「婚姻届」（2024年6月4日更新）
// ・朝日町役場の所在地・電話：朝日町公式サイト フッター
// ・adoor の入会登録料10,000円（2年間有効・20代までは無料）・お引き合わせ1回2,000円・会員数694人・マッチング数4,277組・成婚数186組：同センター「マッチングシステム」・トップページ（2026-12-04 確認）
// ・adoor 新川サテライト会場（新川文化ホール・魚津市）の12月の開設日（12月6日 10:00〜12:00・12月20日 13:00〜15:00）：同センター「2026年12月サテライト会場のご案内」（2026年11月12日）
// ・adoor「市町村イベント」一覧（2022年6月〜2026年10月の掲載）で朝日町が関係する告知は2022年の2件（2022年7月15日「【朝日町】秋の婚活イベント『ヒスイテラスで待ち合わせ♡』」、2022年10月9日「魚津・黒部・入善・朝日コラボ企画（写真お見合い会）」）のみ：同センター 市町村イベント一覧（1〜4ページ）
// ・2019〜2025年の婚姻件数・出生数（朝日町・富山県）、2025年の婚姻件数・離婚件数（朝日町・入善町・黒部市）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（16富山県）（e-Stat・各年のCSV）。減少率・1か月あたりは当サイト算出
// ・年齢別未婚者数・配偶関係不詳（朝日町・富山県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat、xlsx）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・当サイトDBに富山県の相談所データはなく、/agency/ へのリンクは掲載しない
// 確認できなかったこと：町主催の婚活イベント・お見合い事業の令和8年度の実施内容と日程（町サイト・adoor の市町村イベント一覧のいずれにも掲載なし）、婚活サポーターの人数・連絡先、町独自の結婚祝金（町サイト内の「婚活」「新婚」「結婚祝」を含むページを当サイトが巡回した範囲で見当たらず）、adoor入会登録料補助の令和8年度の受付状況

const TOWN = "https://www.town.asahi.toyama.jp";
const AITOKI_URL = `${TOWN}/soshiki/jumin_kodomo/aitoki/index.html`;
const ADOOR_HOJO_URL = `${TOWN}/soshiki/jumin_kodomo/aitoki/1913.html`;
const ADOOR_TOWN_URL = `${TOWN}/soshiki/jumin_kodomo/aitoki/1664333942515.html`;
const SHINSEIKATSU_URL = `${TOWN}/soshiki/jumin_kodomo/ijuteiju/2769.html`;
const KOFUKIN_URL = `${TOWN}/soshiki/jumin_kodomo/ijuteiju/2772.html`;
const PLAN_URL = `${TOWN}/material/files/group/1/chiikisyoushikataisaku_kekkonn.pdf`;
const TEIJU_URL = `${TOWN}/soshiki/kensetsu/1449206958224.html`;
const YACHIN_URL = `${TOWN}/material/files/group/13/yachin.pdf`;
const JUTAKU_URL = `${TOWN}/material/files/group/13/asahimatizyuutakusyutoku.pdf`;
const KONIN_URL = `${TOWN}/soshiki/jumin_kodomo/koseki/1449207562505.html`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503608";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981472";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";
const MSC_TOP_URL = "https://www.msc-toyama.jp/";
const MSC_OMIAI_URL = "https://www.msc-toyama.jp/omiai/index.php";
const MSC_CITIES_URL = "https://www.msc-toyama.jp/archive/category/news/info/cities/";
const MSC_SAT_URL =
  "https://www.msc-toyama.jp/archive/news/center/2026%e5%b9%b412%e6%9c%88%e3%82%b5%e3%83%86%e3%83%a9%e3%82%a4%e3%83%88%e4%bc%9a%e5%a0%b4%e3%81%ae%e3%81%94%e6%a1%88%e5%86%85/";

// 人口動態統計（確定数）中巻 総覧 第2表（16富山県）から転記（各年・件数）
const trend = [
  { year: 2019, asahi: 28, asahiBirth: 38, toyama: 4226 },
  { year: 2020, asahi: 21, asahiBirth: 37, toyama: 3720 },
  { year: 2021, asahi: 16, asahiBirth: 33, toyama: 3548 },
  { year: 2022, asahi: 18, asahiBirth: 24, toyama: 3496 },
  { year: 2023, asahi: 19, asahiBirth: 39, toyama: 3276 },
  { year: 2024, asahi: 12, asahiBirth: 18, toyama: 3324 },
  { year: 2025, asahi: 18, asahiBirth: 20, toyama: 3336 },
];

// 同 2025年 新川地域の近隣市町（件数）
const neighbors = [
  { area: "朝日町", marriage: 18, divorce: 8 },
  { area: "入善町", marriage: 43, divorce: 21 },
  { area: "黒部市", marriage: 100, divorce: 31 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", aM: "75.1%", aF: "60.8%", tM: "74.2%", tF: "60.7%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", aM: "62.6%", aF: "42.0%", tM: "49.8%", tF: "33.3%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", aM: "50.0%", aF: "20.2%", tM: "36.8%", tF: "21.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", aM: "43.8%", aF: "22.4%", tM: "31.2%", tF: "18.0%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", aM: "40.6%", aF: "22.3%", tM: "27.5%", tF: "15.2%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 朝日町の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [130, 117, 115];
const unmarriedFemale = [93, 68, 38];

const ADOOR_FEE = 10000;
const TOWN_SUBSIDY = 5000;

export const metadata: Metadata = {
  title: "富山県朝日町で婚活する方へ｜adoor登録料の町補助（上限5,000円）・結婚新生活支援30万円・婚姻件数と未婚率",
  description:
    "富山県下新川郡朝日町は、県のとやまマリッジサポートセンター（adoor）の入会登録料を半額（上限5,000円）補助し、新婚世帯の引越費用に30万円を助成しています。家賃補助や住宅取得の新婚加算、2019〜2025年の婚姻件数、未婚率を公式情報と統計で整理しています。",
  alternates: { canonical: "/knowledge/asahi-toyama/" },
};

const faqs = [
  {
    q: "富山県朝日町には町が運営するお見合い事業や婚活イベントはありますか？",
    a: "2026年12月4日時点で、朝日町公式サイトの「結婚・婚活支援」のページに掲載されているのは、県のとやまマリッジサポートセンター（adoor）の案内と入会登録料の補助、外部サイトへの記事掲載のお知らせの3件で、町が主催するお見合い事業や令和8年度の婚活イベントの案内は確認できませんでした。町の実施計画書には、平成27年度から民間事業者が実施する婚活イベントへの補助や婚活サポーターの設置に取り組んでいると記載されています。最新の取組は住民・子ども課（0765-83-1100）でご確認ください。",
  },
  {
    q: "朝日町のadoor入会登録料の補助はいくらですか？",
    a: "入会登録料10,000円の2分の1で、上限は5,000円です。朝日町に住所があり現に婚姻していない方などが対象で、男女あわせて10名まで（先着）と案内されています。入会手続きの前に申請書兼誓約書を住民・子ども課に提出する必要があります。なお、adoorは20代までの方の入会登録料が無料のため、補助が意味を持つのは主に30歳以上の方です。町のページは2023年5月9日更新のため、令和8年度の受付状況は事前に町へご確認ください。",
  },
  {
    q: "朝日町の結婚新生活支援事業の補助額と条件を教えてください。",
    a: "令和8年1月1日から令和9年3月31日までに婚姻し、婚姻時の夫婦の年齢がともに39歳以下、令和7年中の夫婦の所得の合計が500万円未満、夫婦の住所が朝日町内にあることなどの要件をすべて満たす世帯に、30万円が助成されます。対象は令和8年4月1日から令和9年3月31日までに支払った引越事業者等への引越費用で、家賃や住宅購入費は対象として記載されていません（2026年12月4日確認）。",
  },
  {
    q: "結婚後に朝日町で賃貸住宅や住宅を取得する場合の支援はありますか？",
    a: "町の建設課の「定住サポート事業」として、婚姻の届出日と入居日の間が1年以内の新婚世帯などに家賃の2分の1（上限は民間賃貸住宅10,000円、空家バンク登録住宅20,000円）を最大36か月補助する賃貸住宅家賃補助金があります。住宅を取得する場合は、住宅取得促進補助金に婚姻届出日から契約日まで5年以内の夫婦を対象とする新婚加算50万円があります。いずれも要件や予算の上限があるため、申請前に建設課へご確認ください。",
  },
  {
    q: "朝日町の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、朝日町の婚姻件数は2025年が18件で、2019年の28件から約35.7%減っています（当サイト算出）。2024年は12件でした。同じ期間の富山県全体の減少率は約21.1%です。件数が少ないため年ごとの増減が大きく、傾向は目安としてご覧ください。",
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
  headline: "富山県朝日町で婚活する方へ：adoor入会登録料の町補助と結婚新生活支援、新婚世帯の家賃・住宅取得補助、婚姻件数と未婚率、民間の結婚相談所との比較",
  description:
    "富山県下新川郡朝日町のとやまマリッジサポートセンター（adoor）入会登録料補助、結婚新生活支援事業（30万円）、賃貸住宅家賃補助金と住宅取得促進補助金の新婚加算、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-04",
  dateModified: "2026-12-04",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/asahi-toyama/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "富山県朝日町の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/asahi-toyama/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeAsahiToyama() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const asahiDrop = (((first.asahi - last.asahi) / first.asahi) * 100).toFixed(1);
  const toyamaDrop = (((first.toyama - last.toyama) / first.toyama) * 100).toFixed(1);
  const perMonth = (last.asahi / 12).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  const netFee = ADOOR_FEE - TOWN_SUBSIDY;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "富山県朝日町の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          富山県朝日町で婚活する方へ：adoor入会登録料の町補助と結婚新生活支援、新婚世帯の家賃・住宅取得補助、婚姻件数と未婚率、民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月4日（朝日町公式サイトの各ページ・令和8年度実施計画書、とやまマリッジサポートセンターは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から転記・算出）。このページは富山県下新川郡朝日町を対象としています。</p>

        <CenterStopNotice center="toyama" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />富山県朝日町の婚活支援は、県のadoorへの入会補助が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>朝日町は、県の<strong>とやまマリッジサポートセンター（adoor）の入会登録料10,000円の2分の1（上限5,000円）</strong>を補助しています（町内在住の独身の方・男女あわせて10名まで先着）。30歳以上の方の実質負担は{netFee.toLocaleString("ja-JP")}円が目安です（当サイト算出。20代までは登録料自体が無料）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>町が主催するお見合い事業や令和8年度の婚活イベントの案内は、町公式サイトとadoorの市町村イベント一覧のいずれでも<strong>確認できませんでした</strong>（2026年12月4日時点）。隣の入善町は町独自のお見合いサポートを行っており、制度の内容が異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、夫婦ともに39歳以下・所得合計500万円未満などの要件で引越費用に<strong>30万円</strong>の結婚新生活支援事業があります。このほか<strong>新婚世帯の家賃補助（月最大10,000円〜20,000円・最大36か月）</strong>と、<strong>住宅取得促進補助金の新婚加算50万円</strong>があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>朝日町の婚姻件数は2025年が<strong>{last.asahi}件</strong>で、2019年の{first.asahi}件から<strong>約{asahiDrop}%減少</strong>しました（富山県全体は約{toyamaDrop}%減・当サイト算出）。30〜34歳男性の未婚率は62.6%で、富山県（49.8%）より高い水準です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>担当者による紹介や交際中の助言を重視する場合は民間の結婚相談所も選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。当サイトの相談所データベースは富山県を収録していません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">朝日町の結婚支援の全体像</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              朝日町の結婚・婚活支援は住民・子ども課（電話 0765-83-1100）が担当しています。当サイトが2026年12月4日に町公式サイトを確認し、結婚前と結婚後の支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>時期</th><th className={th}>制度</th><th className={th}>金額・内容</th><th className={th}>担当</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚前</td><td className={td}>adoor入会登録料の補助</td><td className={td}>入会登録料10,000円の2分の1（上限5,000円）・男女あわせて10名まで先着</td><td className={td}>住民・子ども課</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚前</td><td className={td}>町主催のお見合い・婚活イベント</td><td className={td}>2026年12月4日時点で町公式サイトに案内なし（確認できませんでした）</td><td className={td}>—</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚後</td><td className={td}>結婚新生活支援事業</td><td className={td}>引越費用に30万円（夫婦ともに39歳以下・所得合計500万円未満など）</td><td className={td}>住民・子ども課</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚後</td><td className={td}>賃貸住宅家賃補助金</td><td className={td}>家賃の2分の1（月上限 民間賃貸10,000円／空家バンク登録住宅20,000円）・最大36か月</td><td className={td}>建設課</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚後</td><td className={td}>住宅取得促進補助金の新婚加算</td><td className={td}>本体の補助金に50万円を加算（加算は合計100万円が上限）</td><td className={td}>建設課</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              町の令和8年度の実施計画書には、平成27年度から民間事業者が実施する婚活イベントへの補助や婚活サポーターの設置など、出会いの場の提供に取り組んでいると記載されています。ただし、令和8年度にこれらの事業が行われているか、婚活サポーターに相談できる窓口があるかは、町公式サイトでは確認できませんでした。県のadoorの「市町村イベント」の一覧（2022年6月〜2026年10月の掲載分）でも、朝日町が関係する告知は2022年の2件（秋の婚活イベント「ヒスイテラスで待ち合わせ♡」、魚津・黒部・入善・朝日のコラボ企画の写真お見合い会）のみでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={AITOKI_URL} {...ext}>朝日町「結婚・婚活支援」</a>・<a href={KOFUKIN_URL} {...ext}>「地域少子化対策重点推進交付金の活用について」（2026年6月12日更新）</a>添付の<a href={PLAN_URL} {...ext}>令和8年度実施計画書（結婚新生活）</a>・<a href={MSC_CITIES_URL} {...ext}>とやまマリッジサポートセンター「市町村イベント」一覧</a>（いずれも2026年12月4日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">adoor入会登録料の補助（上限5,000円）の要件と手続き</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象者</td><td className={td}>次のすべてを満たす方：令和5年4月1日以降にadoorに入会する／朝日町に住所があり、現に婚姻していない／国税・都道府県税・市町村民税の滞納がない／ほかの補助事業等で同様の補助を受けていない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>定員</td><td className={td}>男女あわせて10名まで（先着）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助額</td><td className={td}>入会登録料（10,000円・税込）の2分の1、上限5,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>回数</td><td className={td}>1人1回。交付の日から2年経過後に成婚に至らなかった場合は再申請できる</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>流れ</td><td className={td}>入会手続きの前に申請書兼誓約書を住民・子ども課の窓口へ提出→交付決定通知書→adoorに入会→実績報告書に領収書または会員登録証の写しを添えて提出→額の確定通知書→請求書を提出→指定口座へ振込</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>朝日町役場 住民・子ども課 生活環境・定住係（0765-83-1100・内線154）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              adoorの入会登録料は10,000円（2年間有効）で、20代までの方は無料です。このため町の補助が実際に役立つのは主に30歳以上の方で、補助を受けると入会登録料の自己負担は{netFee.toLocaleString("ja-JP")}円になります（当サイト算出）。2年間の有効期間で割ると、1年あたり{(netFee / 2).toLocaleString("ja-JP")}円が目安です。お引き合わせ（お見合い）のたびに1回2,000円がかかる点は、補助の有無にかかわらず同じです。
            </p>
            <p>
              申請は入会手続きの前に行う必要があり、入会後の申請は対象として案内されていません。町のページは2023年5月9日の更新で、令和8年度の受付状況や10名の枠の残りは掲載されていないため、申請前に住民・子ども課へ確認するのが確実です。
            </p>
            <p>
              adoorの利用には事前の来所予約が必要です。朝日町から近い会場は魚津市の新川文化ホール（新川サテライト会場）で、2026年12月の開設日は6日（10時〜12時）と20日（13時〜15時）の2回です。会員数は694人、成婚数は186組と表示されています（2026年12月4日時点のトップページ）。会場の一覧や入会手続きの詳細は、当サイトの<Link href="/knowledge/toyama/" className="text-[#A08447] underline">富山県の結婚相談所と県の結婚支援（adoor）</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ADOOR_HOJO_URL} {...ext}>朝日町「とやまマリッジサポートセンター入会登録料を補助いたします！」（2023年5月9日更新）</a>・<a href={ADOOR_TOWN_URL} {...ext}>「とやまマリッジサポートセンター（愛称：adoor）」（2023年8月15日更新）</a>・<a href={MSC_OMIAI_URL} {...ext}>とやまマリッジサポートセンター「マッチングシステム」</a>・<a href={MSC_TOP_URL} {...ext}>同 トップページ</a>・<a href={MSC_SAT_URL} {...ext}>同「2026年12月サテライト会場のご案内」（2026年11月12日）</a>（いずれも2026年12月4日確認）。自己負担額と1年あたりの額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚新生活支援事業（30万円）と新婚世帯の住まいの補助</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚新生活支援事業（令和8年度）</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚姻日</td><td className={td}>令和8年1月1日〜令和9年3月31日</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>年齢</td><td className={td}>婚姻時の夫婦の年齢がともに39歳以下</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所得</td><td className={td}>令和7年中の夫婦の所得の合計が500万円未満（奨学金を返還している場合や婚姻に伴う離職等があった場合は別途算出）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>その他の要件</td><td className={td}>夫婦の住所が朝日町内にある／町税等の滞納がない／国・地方公共団体などから他の制度で引越費用の補助を受けていない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>助成額</td><td className={td}>30万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>令和8年4月1日〜令和9年3月31日に支払った、引越事業者等への引越費用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な申請書類</td><td className={td}>交付申請書（様式第1号）、婚姻届受理証明書または婚姻後の戸籍謄本、夫婦の所得証明書・納税証明書、引越費用の請求書・領収書の写し、請求書（様式第2号）など</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              町の実施計画書では、この事業の対象費用は引越費用のみで、令和8年度の総事業費は30万円、新規の支給世帯の見込みは1世帯とされています。令和7年度の申請世帯数は12月までの実績で0世帯と記載されています。家賃や住宅購入費を対象とする自治体もありますが、朝日町のこの事業では対象として記載されていません。入善町の新婚世帯住居費等支援事業補助金は家賃・住宅購入費・引越費用を対象に最大60万円で、制度の内容が異なります（<Link href="/knowledge/nyuzen/" className="text-[#A08447] underline">入善町の婚活支援と新婚補助</Link>）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>建設課の定住サポート事業</th><th className={th}>新婚世帯に関係する内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>賃貸住宅家賃補助金</td><td className={td}>婚姻の届出日と入居日の間が1年以内の新婚世帯（または転入世帯）で、3年以上朝日町に住む意思があるなどの要件を満たす世帯に、家賃の2分の1（月上限 民間賃貸住宅10,000円／空家バンク登録住宅20,000円）を最大36か月補助。入居した月の翌月末日までに申請</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>住宅取得促進補助金（新婚加算）</td><td className={td}>婚姻の届出日から請負契約日（売買契約日）までが5年以内の夫婦に50万円を加算（若年者加算・子育て加算と合わせて加算は100万円が上限。住宅取得費が200万円未満の場合は加算の対象外）。入居後1年以内に申請し、5年以上継続して居住することが要件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              家賃補助を上限まで受けた場合の総額は、民間賃貸住宅で10,000円×36か月＝36万円、空家バンク登録住宅で20,000円×36か月＝72万円が目安です（当サイト算出。実際の額は家賃の2分の1と居住期間で変わります）。住宅取得促進補助金は町の予算の上限に達した時点で受付終了となるため、建設課へ事前に確認するよう案内されています。婚姻届は夫または妻の住所地・本籍地・所在地の市区町村役場に提出でき、令和6年3月1日から戸籍謄本の添付は原則不要です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>朝日町「結婚新生活を応援します！」（2026年6月12日更新）</a>・<a href={PLAN_URL} {...ext}>令和8年度実施計画書（結婚新生活）</a>・<a href={TEIJU_URL} {...ext}>朝日町 建設課「定住サポート事業」（2026年9月28日更新）</a>掲載の<a href={YACHIN_URL} {...ext}>賃貸住宅家賃補助金PRチラシ</a>・<a href={JUTAKU_URL} {...ext}>住宅取得促進補助金（拡充）PRチラシ</a>・<a href={KONIN_URL} {...ext}>「婚姻届」（2024年6月4日更新）</a>（いずれも2026年12月4日確認）。家賃補助の上限総額は当サイトが算出したものです。町独自の結婚祝金は、町公式サイトで確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">朝日町の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）の市区町村別の表から、朝日町と富山県の婚姻件数、朝日町の出生数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>朝日町 婚姻件数</th><th className={th}>朝日町 出生数</th><th className={th}>富山県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.asahi}件</td><td className={td}>{t.asahiBirth}人</td><td className={td}>{t.toyama.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              朝日町の婚姻件数は2019年の{first.asahi}件から2025年の{last.asahi}件へ、約{asahiDrop}%減りました。同じ期間の富山県全体の減少率は約{toyamaDrop}%です（いずれも当サイト算出）。2025年の{last.asahi}件は、1か月あたり約{perMonth}件に相当します。2024年は12件まで減り、2025年は18件に戻っています。件数が少ないため年ごとの増減が大きく、減少の理由もこの統計からは断定できません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>近隣の市町（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {neighbors.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage}件</td><td className={td}>{v.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（16富山県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月4日確認）。減少率と1か月あたりの件数は当サイトが算出したものです。人口千人当たりの婚姻率は掲載していません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">朝日町の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>朝日町 男性</th><th className={th}>朝日町 女性</th><th className={th}>富山県 男性</th><th className={th}>富山県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.aM}</td><td className={td}>{c.aF}</td><td className={td}>{c.tM}</td><td className={td}>{c.tF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。朝日町の男性は30〜34歳で62.6%（富山県49.8%・全国47.4%）、35〜39歳で50.0%（同36.8%・34.5%）と、県・全国より10ポイント以上高くなっています。女性は30〜34歳が42.0%で県（33.3%）より高い一方、35〜39歳は20.2%で県（21.7%）をやや下回ります。
            </p>
            <p>
              朝日町の25〜39歳の未婚者は男性{sumM}人に対して女性{sumF}人で、男性が女性の約{ratio}倍です（当サイト算出）。各年代の人口は200人前後と少ないため、未婚率は数人の違いで大きく動く点に注意が必要です。町内だけでお相手を探すと選択肢が限られやすいため、県全体の会員から探せるadoorや、オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月4日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用（朝日町在住の場合）</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>とやまマリッジサポートセンター（adoor）・20代</td><td className={td}>入会登録料無料、お引き合わせ1回2,000円</td><td className={td}>会員制のマッチングシステムで検索し、サポーター同席でお引き合わせ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>同・30歳以上（町の補助を利用）</td><td className={td}>入会登録料10,000円−町の補助5,000円＝自己負担5,000円（2年間有効・当サイト算出）、お引き合わせ1回2,000円</td><td className={td}>同上</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              朝日町にお住まいの方は、まず町の補助を使ってadoorに入会するのが費用面で最も負担の少ない方法です。町独自のお見合い事業の案内は確認できなかったため、町の窓口による紹介を希望する場合は住民・子ども課に現在の取組を問い合わせるとよいでしょう。担当者との継続的な面談や交際中の細かな助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。最低額の相談所は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。各社の最新の状況は公式サイトでご確認ください。なお、当サイトの相談所データベースは富山県を収録していません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、<a href={ADOOR_HOJO_URL} {...ext}>朝日町「とやまマリッジサポートセンター入会登録料を補助いたします！」</a>・<a href={MSC_OMIAI_URL} {...ext}>とやまマリッジサポートセンター「マッチングシステム」</a>で2026年12月4日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/nyuzen/" className={pill}>入善町の婚活支援と新婚補助</Link>
            <Link href="/knowledge/toyama/" className={pill}>富山県の結婚支援（adoor）</Link>
            <Link href="/knowledge/ishikawa/" className={pill}>石川県の結婚支援</Link>
            <Link href="/knowledge/niigata/" className={pill}>新潟県の結婚支援</Link>
            <Link href="/knowledge/joetsu/" className={pill}>上越市の婚活支援</Link>
            <Link href="/knowledge/saikon/" className={pill}>再婚の婚活</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/compare/online/" className={pill}>オンライン型の結婚相談所</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の結婚相談所・公的な結婚支援</Link>
            <Link href="/knowledge/mishima/" className={pill}>三島市の結婚相談所・婚活支援</Link>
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

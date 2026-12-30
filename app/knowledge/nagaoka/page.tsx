import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-08 確認）。
// ・長岡市「出会い・婚活支援」の掲載が、ハートマッチにいがた登録料補助金・補助金を活用した婚活イベント・新潟県の婚活支援へのリンク・婚活ビギナーズガイドブック・結婚新生活支援補助金・地域少子化対策重点推進交付金実施計画書であること、担当 政策企画課 定住促進室 0258-39-6300：長岡市「出会い・婚活支援」
// ・新潟県婚活マッチングシステム登録料補助金（長岡市に住民登録がある20歳以上の独身者・過去に交付を受けていない・2年間の初回または更新の登録料の2分の1（100円未満切り捨て）・支払期間 令和8年4月1日〜令和9年3月31日・登録料の支払い後に申請・メール/郵送/窓口・申請期間 令和9年3月31日まで・予算上限で終了）：長岡市「新潟県婚活マッチングシステム登録料補助金」（2026年4月6日更新）
// ・若者の多彩な出会い推進事業補助金活用イベント（ながおか大クリスマスパーティー 令和8年12月19日・ミライエ長岡 東館 ミライエフォーラムA・25〜39歳・男女各50名先着・2,000円・申込締切12月13日、Xmas直前婚活 12月13日・新潟県立歴史博物館・男女各10名・2,000円・申込締切11月27日、土曜夜の婚活 9月19日・新緑の婚活 6月28日）：長岡市「若者の多彩な出会い推進事業補助金活用イベント」（2026年12月4日更新）
// ・長岡市若者の多彩な出会い推進事業補助金（団体向け・1回12万円まで（営利団体6万円まで）・令和9年3月10日までのイベント）：長岡市「長岡市若者の多彩な出会い推進事業補助金」（2026年4月1日更新）。令和8年度から市の補助金となったこと：ながおか・若者・しごと機構 トップページ
// ・婚活ビギナーズガイドブック（男女別・設置場所・郵送希望の方法）：ながおか・若者・しごと機構「これからはじめる"婚活"ビギナーズガイドブック」
// ・長岡市結婚新生活支援補助金（令和8年度分の予算額に達したため新規申請の受付を停止・申請期間 令和8年7月1日〜令和9年3月1日・婚姻届 令和8年1月1日〜令和9年2月28日・夫婦とも39歳以下・合計所得500万円未満・2年以上居住の意思・講座等の受講・対象経費（賃料と共益費は最大3か月分）・29歳以下60万円/39歳以下30万円・窓口予約制・郵送不可）：長岡市「長岡市結婚新生活支援補助金」（2026年11月25日更新）
// ・地域少子化対策重点推進交付金 実施計画書（令和7年度予算分・実施期間 令和8年4月1日〜令和9年3月31日）：結婚新生活支援事業は令和8年度新規・総事業費13,000,000円・新規世帯見込70世帯・令和7年度は未実施、新たな出会い創出支援事業（令和5年度開始・おおむね40代〜50代対象の婚活イベント年2回・男女各15人・参加費2,000円・令和7年度の申込158人/参加126人/マッチング16組）、少子化対策全体のKPI（婚姻組数785組（R5）・婚活イベントなどの参加者数及び登録者数140人（R6））：長岡市「地域少子化対策重点推進交付金実施計画書」（PDF）
// ・県の令和8年度結婚新生活支援の実施市町村に長岡市が掲載：新潟県「令和8年度結婚新生活支援連携推進補助金について」（2026年6月10日更新）
// ・ハートマッチにいがたの登録手数料（20〜39歳無料・40歳以上11,000円・令和8年4月時点）、新潟市の登録料補助5,000円（比較用）：新潟市「新潟市「新潟県婚活マッチングシステム」登録料補助金」（2026年5月1日更新）
// ・県のセンター設置（平成28年10月）とオンライン登録（令和5年10月11日開始）：新潟県「「ハートマッチにいがた」のオンライン登録が可能となります！」（2023年10月4日更新）
// ・長岡サポートセンターの所在地・開設日時：にいがた出会いサポートセンター「アクセス」（同センター公式サイトが2026年12月7日〜9日にシステムメンテナンス中のため、2026年5月15日時点のアーカイブで確認）
// ・お引合せ費用2,100円：同センター「利用規約」（2026年7月16日時点のアーカイブで確認）。登録できる方：同「ハートマッチにいがた」（2026年10月3日時点のアーカイブで確認）
// ・2019〜2025年の婚姻件数・離婚件数・出生数（長岡市・新潟県）、2025年の婚姻件数・離婚件数（長岡市・見附市・小千谷市・三条市・柏崎市・燕市・十日町市・魚沼市・出雲崎町・新潟市・上越市・新潟県）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（15新潟県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年）。減少率・割合は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（長岡市・新潟県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの長岡市の店舗：所在地が長岡市の結婚相談所は未掲載（2026-12-08 時点）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・市主催の結婚相談窓口、令和8年度のおおむね40代〜50代向け婚活イベントの開催案内、ハートマッチにいがたの成婚数（最新）、長岡市在住の会員数は確認できず（本文に記載）

const CITY = "https://www.city.nagaoka.niigata.jp/kurashi/life02";
const ENCOUNTER_URL = `${CITY}/encounter/index.html`;
const MATCHING_URL = `${CITY}/encounter/matching.html`;
const EVENT_URL = `${CITY}/encounter/event.html`;
const SHINSEIKATSU_URL = `${CITY}/encounter/sinnseikatu.html`;
const PLAN_PDF = `${CITY}/encounter/file/implementation-01.pdf`;
const DEAI_SUPPORT_URL = `${CITY}/deai-support.html`;
const WAKAMONO_TOP_URL = "https://n-wakamonokikou.net/";
const GUIDE_URL = "https://n-wakamonokikou.net/03/03-konkatsuguide.html";
const PREF_SHINSEIKATSU_URL = "https://www.pref.niigata.lg.jp/sec/kodomokatei/shinseikatu26.html";
const PREF_ONLINE_URL = "https://www.pref.niigata.lg.jp/sec/kodomokatei/heart-match-online.html";
const NIIGATA_CITY_HOJO_URL = "https://www.city.niigata.lg.jp/kosodate/deai-kekkon/deai/hearthojyo.html";
const MSC_ACCESS_ARCHIVE_URL = "https://web.archive.org/web/20260515193518/https://www.msc-niigata.jp/matching/access/";
const MSC_TERMS_ARCHIVE_URL = "https://web.archive.org/web/20260716070620/https://www.msc-niigata.jp/matching/terms/";
const MSC_MATCHING_ARCHIVE_URL = "https://web.archive.org/web/20261003173727/https://www.msc-niigata.jp/matching/";
const MSC_TOP_URL = "https://www.msc-niigata.jp/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503607";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981471";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 長岡市「若者の多彩な出会い推進事業補助金活用イベント」に掲載されたイベント（2026-12-08 時点）
const cityEvents = [
  {
    date: "2026年6月28日（日）",
    name: "新緑の婚活",
    place: "新潟県立歴史博物館（長岡市関原町）",
    target: "おおむね25歳〜30代・男女各10名（抽選）",
    fee: "2,000円",
    status: "終了",
  },
  {
    date: "2026年9月19日（土）",
    name: "土曜夜の婚活",
    place: "千秋が原ふるさとの森 アトリウム（長岡市千秋）",
    target: "おおむね25歳〜30代・男女各10名（抽選）",
    fee: "2,000円",
    status: "終了",
  },
  {
    date: "2026年12月13日（日）",
    name: "Xmas直前婚活",
    place: "新潟県立歴史博物館（長岡市関原町）",
    target: "おおむね25歳〜30代・男女各10名（抽選）",
    fee: "2,000円",
    status: "終了",
  },
  {
    date: "2026年12月19日（土）",
    name: "ながおか大クリスマスパーティー",
    place: "米百俵プレイス ミライエ長岡 東館 ミライエフォーラムA（長岡市大手通）",
    target: "25歳〜39歳・男女各50名（先着）",
    fee: "2,000円（ドリンク・軽食付き）",
    status: "終了",
  },
];

// 人口動態統計（確定数）中巻 総覧 第2表（15新潟県）から転記（各年・件数）
const trend = [
  { year: 2019, city: 1105, divorce: 316, birth: 1721, pref: 8742 },
  { year: 2020, city: 927, divorce: 311, birth: 1618, pref: 7570 },
  { year: 2021, city: 937, divorce: 292, birth: 1580, pref: 7088 },
  { year: 2022, city: 881, divorce: 306, birth: 1555, pref: 6823 },
  { year: 2023, city: 785, divorce: 277, birth: 1432, pref: 6262 },
  { year: 2024, city: 816, divorce: 274, birth: 1275, pref: 6352 },
  { year: 2025, city: 770, divorce: 285, birth: 1252, pref: 6170 },
];

// 同 2025年（長岡市と周辺の市町・県内の主な市・新潟県）
const area2025 = [
  { area: "長岡市", marriage: 770, divorce: 285 },
  { area: "見附市", marriage: 111, divorce: 39 },
  { area: "小千谷市", marriage: 74, divorce: 40 },
  { area: "三条市", marriage: 219, divorce: 103 },
  { area: "柏崎市", marriage: 176, divorce: 99 },
  { area: "燕市", marriage: 265, divorce: 77 },
  { area: "十日町市", marriage: 81, divorce: 48 },
  { area: "魚沼市", marriage: 74, divorce: 29 },
  { area: "出雲崎町", marriage: 3, divorce: 4 },
  { area: "新潟市", marriage: 2653, divorce: 921 },
  { area: "上越市", marriage: 586, divorce: 197 },
  { area: "新潟県", marriage: 6170, divorce: 2387 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", cM: "72.8%", cF: "58.2%", pM: "73.2%", pF: "61.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: "48.1%", cF: "32.5%", pM: "50.4%", pF: "35.5%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: "35.5%", cF: "21.0%", pM: "37.1%", pF: "23.6%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: "29.7%", cF: "17.8%", pM: "30.7%", pF: "19.1%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: "28.0%", cF: "14.5%", pM: "28.7%", pF: "16.6%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 長岡市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [4082, 3035, 2686];
const unmarriedFemale = [2979, 1931, 1492];

export const metadata: Metadata = {
  title: "長岡市の婚活｜市補助の婚活イベントは2026年度の4件とも終了・ハートマッチにいがたは不正アクセスで一時停止中、新婚補助は受付停止中",
  description:
    "長岡市の婚活支援を公式情報で整理しています。市の補助金を活用した婚活イベント（2026年度は4件・いずれも終了）、ハートマッチにいがた登録料の半額補助（ハートマッチにいがたは不正アクセスのため一時停止中）、受付を停止した結婚新生活支援補助金、婚姻件数（2019年1,105件→2025年770件）をまとめています。",
  alternates: { canonical: "/knowledge/nagaoka/" },
};

const faqs = [
  {
    q: "長岡市で参加できる婚活イベントはありますか？",
    a: "長岡市は、若者向けの出会いイベントを開く団体に補助金を交付しており、補助金を活用したイベントを市の公式サイトで案内しています。2026年度に案内された4件はいずれも終了しており、2026年12月29日時点で受付中の回は掲載されていません。直近は2026年12月19日（土）の「ながおか大クリスマスパーティー」（米百俵プレイス ミライエ長岡 東館）で、対象は25歳〜39歳の独身男女、募集は男女各50名（先着）、参加費は2,000円（当日現金払い・ドリンクと軽食付き）でした。主催はNAGAOKAミライ結びプロジェクト実行委員会で、市が主催するイベントではありません。",
  },
  {
    q: "長岡市のハートマッチにいがた登録料の補助はいくらですか？",
    a: "長岡市に住民登録がある20歳以上の独身の方を対象に、2026年4月1日から2027年3月31日までに支払ったハートマッチにいがたの2年間の登録料（初回または更新）の2分の1（100円未満切り捨て）を補助します。過去にこの補助金を受けた方は対象外です。登録料を支払って領収書を受け取った後に、メール・郵送・アオーレ長岡東棟1階の総合窓口のいずれかで申請します。新潟市の案内では登録手数料は20〜39歳が無料、40歳以上が11,000円（令和8年4月時点）のため、補助を受けられるのは主に40歳以上の方で、自己負担は5,500円になります。",
  },
  {
    q: "長岡市の結婚新生活支援補助金はまだ申請できますか？",
    a: "長岡市の公式サイト（2026年11月25日更新）では、令和8年度分の予算額に達したため新規申請の受付を停止したと案内されています。申請の取り下げなどで受付を再開する場合があるため、申請を希望する方は政策企画課 定住促進室（0258-39-6300）に問い合わせるよう案内されています。制度の上限は、夫婦ともに29歳以下の世帯が60万円、39歳以下の世帯が30万円です。長岡市の実施計画書によると、この補助は令和8年度に始まった事業で、事業費は1,300万円、新規の申請は70世帯を見込んでいました。",
  },
  {
    q: "長岡市内にハートマッチにいがたの窓口はありますか？",
    a: "にいがた出会いサポートセンターの「長岡サポートセンター」が、長岡市台町1丁目8番18号 カンコービル2階にあります。開設日時は月曜・第2/4/5木曜・日曜の10時〜18時です（同センターの「アクセス」ページの2026年5月15日時点の保存版で確認）。同センターのシステムは不正アクセスを受けて一時停止しており（2026年12月17日確認）、当サイトでは最新の開設日を確認できていません。来所の前に新潟県こども家庭課（025-280-5214）へご確認ください。",
  },
  {
    q: "40代・50代向けの婚活イベントはありますか？",
    a: "長岡市の地域少子化対策重点推進交付金の実施計画書には、「新たな出会い創出支援事業」として、おおむね40代〜50代の独身者を対象とする婚活イベントを年2回（男女各15人・参加費2,000円）開く計画が掲載されています。令和7年度の実績は、申込158人、イベント・セミナー参加126人、マッチング16組と記載されています。ただし、令和8年度のイベントの日程や申込方法は、2026年12月8日時点で長岡市の公式サイトでは確認できませんでした。",
  },
  {
    q: "長岡市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、長岡市の婚姻件数は2019年の1,105件から2025年は770件となり、6年間で約30.3%減少しました（当サイト算出）。同じ期間の新潟県全体の減少率は約29.4%で、長岡市の減り方は県全体とほぼ同じです。2025年の長岡市の件数は、県内では新潟市（2,653件）に次ぐ規模です。",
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
  headline: "長岡市で婚活をする方へ：市の補助金を活用した婚活イベント、ハートマッチにいがたの登録料補助、長岡サポートセンター、結婚新生活支援補助金、婚姻件数と未婚率",
  description:
    "長岡市の若者の多彩な出会い推進事業補助金を活用した婚活イベント、ハートマッチにいがたの登録料の2分の1補助、長岡サポートセンター、受付を停止した結婚新生活支援補助金、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-08",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/nagaoka/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "長岡市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/nagaoka/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeNagaoka() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const cityDrop = pct(first.city, last.city);
  const prefDrop = pct(first.pref, last.pref);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "長岡市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          長岡市で婚活をする方へ：市の補助金を活用した婚活イベント、ハートマッチにいがたの登録料補助、長岡サポートセンター、結婚新生活支援補助金、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月29日（12月19日のイベントの終了を反映。長岡市公式サイトの案内を同日に確認）。前回更新: 2026年12月8日（長岡市の出会い・婚活支援、婚活イベント、登録料補助金、結婚新生活支援補助金、実施計画書、新潟県・新潟市の関連ページは、同日に各公式サイトで確認。にいがた出会いサポートセンターの公式サイトは同日システムメンテナンス中のため、保存版で確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <CenterStopNotice center="niigata" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />長岡市の結婚支援は、市の補助金を活用した婚活イベント、県のハートマッチにいがたの登録料補助、新婚世帯への補助が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>長岡市は、出会いイベントを開く団体に補助金を交付しています。補助金を活用した<strong>「ながおか大クリスマスパーティー」（2026年12月19日・ミライエ長岡）は終了</strong>しました（<strong>25〜39歳・男女各50名（先着）・参加費2,000円</strong>）。2026年12月29日時点で、次の募集は掲載されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>新潟県の1対1の婚活マッチングシステム「ハートマッチにいがた」は、市内の台町に<strong>長岡サポートセンター</strong>があります。長岡市は登録料の<strong>2分の1を補助</strong>しており、登録料11,000円の40歳以上の方は自己負担が5,500円になります（20〜39歳は登録料無料）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和8年度に始まった<strong>長岡市結婚新生活支援補助金（夫婦ともに29歳以下は上限60万円、39歳以下は上限30万円）</strong>は、<strong>予算額に達したため新規申請の受付を停止</strong>しています（2026年11月25日更新）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>長岡市の婚姻件数は2019年の<strong>{first.city.toLocaleString("ja-JP")}件から2025年は{last.city.toLocaleString("ja-JP")}件</strong>（約{cityDrop}%減）で、県全体（約{prefDrop}%減）とほぼ同じ割合で減っています。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">長岡市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              長岡市では、政策企画課 定住促進室が出会い・婚活支援と結婚新生活支援補助金を担当しています。市・新潟県・新潟市の公式サイトを当サイトで2026年12月8日に確認し、長岡市在住の方が利用できる主な支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用・補助額</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={EVENT_URL} {...ext}>若者の多彩な出会い推進事業補助金活用イベント</a><br />各主催団体（長岡市が補助）</td><td className={td}>市の補助金を活用して団体が長岡市内で開く出会いイベント</td><td className={td}>令和8年度の掲載分は各2,000円</td><td className={td}>イベントごとに異なる（25〜39歳、おおむね25歳〜30代など）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={MATCHING_URL} {...ext}>新潟県婚活マッチングシステム登録料補助金</a><br />長岡市</td><td className={td}>ハートマッチにいがたの2年間の登録料（初回または更新）を補助</td><td className={td}>登録料の2分の1（100円未満切り捨て）</td><td className={td}>長岡市に住民登録がある20歳以上の独身者。過去にこの補助金を受けていないこと</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ハートマッチにいがた（長岡サポートセンター）<br />新潟県（にいがた出会いサポートセンター）</td><td className={td}>会員がシステムで相手を検索し、サポーターの立会いでお引合せ</td><td className={td}>登録手数料 20〜39歳無料・40歳以上11,000円（令和8年4月時点）、お引合せ1回2,100円</td><td className={td}>20歳以上の独身の方で、新潟県在住・県内勤務・新潟県への移住希望のいずれか</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHINSEIKATSU_URL} {...ext}>長岡市結婚新生活支援補助金</a><br />長岡市</td><td className={td}>新婚世帯の住宅取得・賃借・リフォーム・引越の費用を補助</td><td className={td}>上限30万円（夫婦ともに29歳以下は上限60万円）</td><td className={td}>令和8年度分は予算額に達し、新規申請の受付を停止中（2026年11月25日更新）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              このほか長岡市は、婚活の種類や出会いイベントでの心がけなどをマンガやイラストで紹介する「婚活ビギナーズガイドブック」（男性版・女性版）を制作しています。ガイドブックはアオーレ長岡などの市の施設に置かれ、ながおか・若者・しごと機構のサイトからダウンロードもできます。一方、市の職員や相談員が個別に結婚の相談に応じる窓口や、民間の結婚相談所の入会費用を助成する制度は、市の公式サイトでは確認できませんでした（2026年12月8日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENCOUNTER_URL} {...ext}>長岡市「出会い・婚活支援」</a>・<a href={MATCHING_URL} {...ext}>「新潟県婚活マッチングシステム登録料補助金」（2026年4月6日更新）</a>・<a href={GUIDE_URL} {...ext}>ながおか・若者・しごと機構「これからはじめる"婚活"ビギナーズガイドブック」</a>・<a href={NIIGATA_CITY_HOJO_URL} {...ext}>新潟市「新潟県婚活マッチングシステム」登録料補助金（2026年5月1日更新）</a>（いずれも2026年12月8日確認）・<a href={MSC_TERMS_ARCHIVE_URL} {...ext}>にいがた出会いサポートセンター「利用規約」（2026年7月16日時点の保存版）</a>・<a href={MSC_MATCHING_ARCHIVE_URL} {...ext}>「ハートマッチにいがた」（2026年10月3日時点の保存版）</a>。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">市の補助金を活用した婚活イベント（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              長岡市は「長岡市若者の多彩な出会い推進事業補助金」で、長岡市内で若者向けの出会いイベントを開く団体に、1回のイベントにつき12万円まで（営利団体は6万円まで）を補助しています。この補助金は、令和8年度から長岡市の補助金になりました。補助金を活用したイベントとして、市の公式サイト（2026年12月4日更新）には次の4件が掲載されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>名称</th><th className={th}>会場</th><th className={th}>対象・募集人数</th><th className={th}>参加費</th><th className={th}>状況</th></tr></thead>
                <tbody>
                  {cityEvents.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}</td>
                      <td className={td}>{e.name}</td>
                      <td className={td}>{e.place}</td>
                      <td className={td}>{e.target}</td>
                      <td className={td}>{e.fee}</td>
                      <td className={td}>{e.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              4件はいずれも終了しており、2026年12月29日時点で受付中の回は掲載されていません。12月19日の「ながおか大クリスマスパーティー」の主催はNAGAOKAミライ結びプロジェクト実行委員会でした。ほかの3件は、男性の申込者に事前セミナー（会場はさいわいプラザ）への参加を求めており、参加しない場合は抽選の対象外となる形式でした。参加者数やカップルの成立数は、2026年12月8日時点で市の公式サイトには掲載されていませんでした。
            </p>
            <p>
              市が委託して開く婚活イベントについては、市の実施計画書に「新たな出会い創出支援事業」として、おおむね40代〜50代の独身者を対象とする婚活イベントを年2回（男女各15人・参加費2,000円）開く計画が掲載されています。令和7年度の実績は、申込158人、イベント・セミナー参加126人、マッチング16組と記載されています。参加費は令和7年度まで男性3,000円・女性2,000円でしたが、男女同額の2,000円に見直すとされています。令和8年度の開催日程は、2026年12月8日時点で市の公式サイトでは確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={EVENT_URL} {...ext}>長岡市「若者の多彩な出会い推進事業補助金活用イベント」（2026年12月4日更新）</a>・<a href={DEAI_SUPPORT_URL} {...ext}>「長岡市若者の多彩な出会い推進事業補助金」（2026年4月1日更新）</a>・<a href={WAKAMONO_TOP_URL} {...ext}>ながおか・若者・しごと機構 トップページ</a>・<a href={PLAN_PDF} {...ext}>長岡市「地域少子化対策重点推進交付金 実施計画書」（PDF）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ハートマッチにいがたの登録料補助と長岡サポートセンター</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              新潟県は平成28年10月に「にいがた出会いサポートセンター」を設置し、会員制の個別マッチングシステム「ハートマッチにいがた」を運営しています。令和5年10月11日からは、オンライン面談での登録もできるようになりました。長岡市の登録料補助の内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象者</td><td className={td}>長岡市に住民登録がある20歳以上の独身者で、過去にこの補助金の交付を受けていない方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助額</td><td className={td}>2026年4月1日〜2027年3月31日に支払った2年間の登録料（初回または更新）の2分の1（100円未満切り捨て）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請の時期</td><td className={td}>ハートマッチにいがたに登録料を支払い、領収書を受け取った後。交付決定後に申請者本人の口座へ振込</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請方法</td><td className={td}>メール・郵送・アオーレ長岡東棟1階の総合窓口のいずれか。交付申請書兼実績報告書兼請求書、本人確認書類の写し、領収書の写し、振込口座が分かる書類の写しを提出</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間</td><td className={td}>2026年4月1日（水）〜2027年3月31日（水）。申請額が予算上限に達し次第終了予定</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>長岡サポートセンター</td><td className={td}>長岡市台町1丁目8番18号 カンコービル2階。開設日時は月・第2/4/5木・日の10時〜18時（2026年5月15日時点の保存版）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              新潟市の案内では、ハートマッチにいがたの登録手数料は20〜39歳が無料、40歳以上が11,000円です（令和8年4月時点）。このため、長岡市の補助で負担が軽くなるのは主に40歳以上の方で、2年間の登録（11,000円）の自己負担は5,500円になります。登録料を先に全額支払い、後から補助金が振り込まれる仕組みです。お引合せのたびにかかる1人2,100円（茶菓代1,100円・サポーター交通通信費1,000円）は、補助の対象に含まれていません。
            </p>
            <p>
              県内のほかの市と比べると、新潟市は5,000円の定額補助、<Link href="/knowledge/joetsu/" className="text-[#A08447] underline">上越市</Link>は2分の1の補助で登録前の申請が必要、<Link href="/knowledge/tsubame/" className="text-[#A08447] underline">燕市</Link>は全額補助です。長岡市は「2分の1」を「支払い後の申請」で補助する点が特徴です。登録条件や活動のルールは、当サイトの<Link href="/knowledge/niigata/" className="text-[#A08447] underline">新潟市の婚活（ハートマッチにいがた）</Link>で整理しています。
            </p>
            <p>
              なお、にいがた出会いサポートセンターの公式サイトは、不正アクセスを受けたシステムの一時停止により、2026年12月17日時点でも通常のページを閲覧できません。このため、長岡サポートセンターの開設日時は同センターの保存版で確認しています。最新の会員同士の成婚数や長岡市在住の会員数も、当サイトでは確認できていません。来所の前に<a href={MSC_TOP_URL} {...ext}>同センターの公式サイト</a>のお知らせ、または新潟県こども家庭課（025-280-5214）でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MATCHING_URL} {...ext}>長岡市「新潟県婚活マッチングシステム登録料補助金」（2026年4月6日更新）</a>・<a href={NIIGATA_CITY_HOJO_URL} {...ext}>新潟市「新潟県婚活マッチングシステム」登録料補助金（2026年5月1日更新）</a>・<a href={PREF_ONLINE_URL} {...ext}>新潟県「「ハートマッチにいがた」のオンライン登録が可能となります！」（2023年10月4日更新）</a>（いずれも2026年12月8日確認）・<a href={MSC_ACCESS_ARCHIVE_URL} {...ext}>にいがた出会いサポートセンター「アクセス」（2026年5月15日時点の保存版）</a>・<a href={MSC_TERMS_ARCHIVE_URL} {...ext}>「利用規約」（2026年7月16日時点の保存版）</a>。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">長岡市結婚新生活支援補助金（令和8年度・新規申請は受付停止中）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              長岡市の公式サイト（2026年11月25日更新）では、「令和8年度分の予算額に達したため、新規申請の受け付けを停止しました」と案内されています。申請の取り下げなどで受付を再開する場合があるため、申請を希望する方は政策企画課 定住促進室（0258-39-6300）に問い合わせるよう案内されています。制度の内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象世帯（主な要件）</td><td className={td}>2026年1月1日〜2027年2月28日に婚姻届が受理／夫婦ともに長岡市に住民登録し、申請する住宅で同居／夫婦ともに婚姻日の年齢が39歳以下／夫婦の令和7年分の合計所得金額が500万円未満／交付後2年以上長岡市に居住する意思／市税の滞納がない、など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座の受講等（夫婦ともに）</td><td className={td}>にいがたライフデザイン、プレコンセプションケア啓発動画、医療機関への妊娠・出産に関する相談、はじめての共家事・共育児講座のいずれか</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>2026年4月1日〜2027年2月28日に支出した住宅の取得費用、賃借費用（賃料・共益費は最大3か月分、敷金・礼金・仲介手数料）、リフォーム費用、引越業者・運送業者への引越費用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助の上限</td><td className={td}>夫婦ともに29歳以下は60万円、39歳以下は30万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間・方法</td><td className={td}>2026年7月1日〜2027年3月1日（予算額に達した時点で終了）。アオーレ長岡東棟1階の総合窓口で受付。事前に電話で来庁時間を予約。郵送不可</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              長岡市の実施計画書によると、この補助は令和8年度に始まった新しい事業で（令和7年度は未実施）、事業費は1,300万円でした。計画書では「本市の年間婚姻組数が約700件」とし、その約1割にあたる70世帯（29歳以下35世帯・その他35世帯）の申請を見込んでいます。申請者数が予算を超える可能性がある場合は、補正予算を組むなどして対応する予定とも記載されています。新潟県が公表している令和8年度の実施市町村の一覧にも、長岡市が掲載されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>長岡市「長岡市結婚新生活支援補助金」（2026年11月25日更新）</a>・<a href={PLAN_PDF} {...ext}>長岡市「地域少子化対策重点推進交付金 実施計画書」（PDF）</a>・<a href={PREF_SHINSEIKATSU_URL} {...ext}>新潟県「令和8年度結婚新生活支援連携推進補助金について」（2026年6月10日更新）</a>（いずれも2026年12月8日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">長岡市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、長岡市の婚姻件数・離婚件数・出生数と、新潟県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>長岡市 婚姻件数</th><th className={th}>長岡市 離婚件数</th><th className={th}>長岡市 出生数</th><th className={th}>新潟県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.city.toLocaleString("ja-JP")}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.pref.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              長岡市の婚姻件数は6年間で{(first.city - last.city).toLocaleString("ja-JP")}件、約{cityDrop}%減少しました。新潟県全体の減少率（約{prefDrop}%）とほぼ同じです（当サイト算出）。2023年の785件から2024年は816件に増えましたが、2025年は770件でした。2025年の{last.city}件は、1か月あたり約{(last.city / 12).toFixed(0)}件に相当します。出生数は2019年の1,721人から2025年は1,252人に減少しました。長岡市の実施計画書では、婚姻組数785組（令和5年）を令和17年も維持することを目標に掲げています。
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
              2025年の長岡市の婚姻件数は新潟県全体の約{((last.city / last.pref) * 100).toFixed(1)}%で、県内では新潟市（2,653件）に次ぐ規模です（当サイト算出）。上越市（586件）を上回り、隣接する見附市・小千谷市はいずれも120件未満です。婚姻件数は年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（15新潟県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表・<a href={PLAN_PDF} {...ext}>長岡市「地域少子化対策重点推進交付金 実施計画書」（PDF）</a>（いずれも2026年12月8日確認）。減少率・割合・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">長岡市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>長岡市 男性</th><th className={th}>長岡市 女性</th><th className={th}>新潟県 男性</th><th className={th}>新潟県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.cM}</td><td className={td}>{c.cF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。長岡市の未婚率は、男女とも25〜49歳のすべての年代で新潟県を下回っています。特に女性は低く、30〜34歳は32.5%（新潟県35.5%・全国35.2%）、35〜39歳は21.0%（新潟県23.6%・全国23.6%）でした。男性は全国とおおむね同じ水準です。
            </p>
            <p>
              未婚者の人数で見ると、長岡市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。同じ年代の男女の未婚者数に差があるため、市内のイベントに加えて、ハートマッチにいがたや民間の結婚相談所など、県内全域や全国の会員から探せる方法もあわせて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月8日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市の補助金を活用した婚活イベント（令和8年度の掲載4件）</td><td className={td}>1回あたり2,000円</td><td className={td}>イベントでの交流・マッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ハートマッチにいがた（20〜39歳）</td><td className={td}>登録料無料＋お引合せ1回2,100円</td><td className={td}>会員がシステムで検索し、サポーター立会いでお引合せ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ハートマッチにいがた（40歳以上・長岡市の補助を利用）</td><td className={td}>2年登録11,000円のうち自己負担5,500円＋お引合せ1回2,100円</td><td className={td}>同上</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による（担当者による紹介・助言を行う会社が多い）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、市の補助金を活用した婚活イベントと、長岡市の補助を利用したハートマッチにいがたが選択肢になります。担当者から継続してお相手の提案を受けたい方や、交際中の相談をしたい方は、民間の結婚相談所も比べて検討するのが目安です。2026年12月8日時点で、長岡市には民間の結婚相談所の入会費用を助成する制度は確認できませんでした。民間を利用する場合は、費用の全額を自己負担する前提で比較してください。
            </p>
            <p>
              当サイトのデータベースには、2026年12月8日時点で所在地が長岡市の結婚相談所は掲載していません。長岡市から利用する場合は、自宅から活動できる<Link href="/compare/online/" className="underline">オンライン型の結婚相談所</Link>も選択肢になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用とイベントの参加費は、長岡市・新潟市の公式サイトで2026年12月8日に確認した内容と、にいがた出会いサポートセンターの利用規約の保存版（2026年7月16日時点）によります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kumagaya/" className={pill}>熊谷市の婚活支援</Link>
            <Link href="/knowledge/odawara/" className={pill}>小田原市の婚活支援</Link>
            <Link href="/knowledge/kushiro/" className={pill}>釧路市の婚活支援</Link>
            <Link href="/knowledge/niigata/" className={pill}>新潟市の婚活（ハートマッチにいがた）</Link>
            <Link href="/knowledge/joetsu/" className={pill}>上越市の結婚相談所と婚活支援</Link>
            <Link href="/knowledge/tsubame/" className={pill}>燕市の婚活支援</Link>
            <Link href="/knowledge/nagano/" className={pill}>長野県の結婚支援（NAGANO ai MATCH）</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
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

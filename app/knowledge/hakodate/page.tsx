import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-07 確認）。
// ・函館市の人口減少対策本部（令和5年度設置・本部長 市長・重点方針3つ・事務局 企画部移住・人口減担当）と人口減少対策事業等一覧：
//   函館市「函館市人口減少対策本部」（2026年8月7日公開）、同 令和6年度・令和7年度・令和8年度 人口減少対策事業等一覧（PDF）
//   R6：「結婚を希望する方を応援し，婚姻率の向上につなげる」の項目に新規拡充事業・継続事業なし
//   R7：「出会いや結婚に関する意識調査」（新規・企画部）、「結婚支援に係る自治体間協議」（新規・渡島・檜山管内自治体と連携）。事業費の欄は「-」
//   R8：「出会いの場のサポートに係る検討」（R7に実施した意識調査の結果を踏まえ取り組みを検討・企画部）。事業費の欄は「-」
// ・令和7年度市政執行方針（「若者の出会いや結婚の意識についての実態調査を実施するなど，結婚を望む方への支援策を検討」）：函館市「令和7年度市政執行方針」（2025年2月26日公開）
// ・令和8年度市政執行方針に結婚支援の記載がないこと（当サイトで本文を確認）：函館市「令和8年度市政執行方針」（2026年2月25日公開）
// ・市民の声への市の回答（令和7年3月18日・企画部移住・人口減担当 0138-21-3688）：函館市 市民の声「人口減少対策」
// ・平成30年度に「若者の出会いの場創出事業」を実施：函館市 令和8年度 基本構想審議会 参考資料2-1「現函館市総合計画における施策の主な取組状況」（PDF）
// ・婚姻率（令和5年 函館市3.1・全道3.4・全国3.9、資料：市立函館保健所）、令和6年度地方創生に関するアンケート調査の「結婚をしていない理由」（n=491・複数回答・「結婚したいと思える相手がいない」42.8%ほか）：
//   函館市「函館市こども計画」（2025年4月16日公開・2026年4月3日更新）本編PDF 第2章
// ・道内市町村の結婚支援事業の取組状況（令和7年開催計画・渡島管内の掲載は函館市・北斗市・知内町。函館市は「道南200人de合コン」20〜40代の独身男女各100人・実施日と参加者負担額は調整中・委託先等 婚活サロンangeM）：
//   北海道「道内市町村の結婚支援に係る取組みについて」（2025年6月12日更新）と渡島管内のPDF
// ・結婚新生活支援の令和8年度実施市町村で渡島管内は「該当市町村なし」：北海道「結婚･妊娠･共育ての相談機会提供･支援プログラム（旧結婚新生活支援事業）について」（2026年9月3日更新）
// ・道主催オンライン婚活イベント（令和8年度 全8回・残り3回の日程と対象年齢・各回男性8名程度・女性8名程度・参加費無料・Zoom）：北海道「オンライン婚活イベントの開催について」（2026年12月3日更新）
// ・北海道コンカツ情報コンシェル（平成27年9月1日設置・令和5年度に完全オンライン化し札幌市内の窓口を廃止・紹介とマッチングは行わない・個別オンライン相談会は無料で約40分・開所時間 木〜月 11時〜18時・道の委託でタメニー株式会社が運営）：
//   同センター「わたしたちについて」「個別オンライン相談会」
// ・道南で開かれる婚活イベント2件（12月19日 北斗市・男女各10名、2027年1月24日 函館市若松町のホテル・男女各50名。いずれも20〜40代の独身男女・居住地不問・参加費5,000円・主催 北斗市・出会いのまち♡ほくと実行委員会）：
//   北海道コンカツ情報コンシェル「道南のイベント情報」と各イベントのページ
// ・渡島総合振興局のサイト（トップページから各部署のページを確認）で婚活・結婚支援の案内を確認できなかったこと
// ・2019〜2025年の婚姻件数・離婚件数・出生数（函館市・北海道）、2025年の婚姻件数（函館市・北斗市・七飯町・旭川市・札幌市・北海道）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（01北海道）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年）。減少率・割合は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（函館市・北海道・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの函館市内の店舗：/agency/ の1ページ（評点・口コミ数は掲載しない）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.hakodate.hokkaido.jp";
const TAISAKU_URL = `${CITY}/docs/2023062600061/`;
const TAISAKU_R6_PDF = `${TAISAKU_URL}file_contents/05.pdf`;
const TAISAKU_R7_PDF = `${TAISAKU_URL}file_contents/file_20251225411286_1.pdf`;
const TAISAKU_R8_PDF = `${TAISAKU_URL}file_contents/file_202687512134_1.pdf`;
const SHISEI_R7_URL = `${CITY}/docs/2025021800062/`;
const SHISEI_R8_URL = `${CITY}/docs/2026021700031/`;
const VOICE_URL = `${CITY}/citizensvoice/docs/2025031700086/`;
const TORIKUMI_PDF = `${CITY}/docs/2026042300043/file_contents/2-1_torikumi.pdf`;
const KODOMO_PLAN_URL = `${CITY}/docs/2025031300033/`;
const KODOMO_PLAN_PDF = `${KODOMO_PLAN_URL}file_contents/file_2025414117117_1.pdf`;
const PREF_MUNI_URL = "https://www.pref.hokkaido.lg.jp/hf/kms/dounai-konkatsu.html";
const PREF_OSHIMA_PDF = "https://www.pref.hokkaido.lg.jp/fs/1/1/7/3/2/1/8/5/_/06%E6%B8%A1%E5%B3%B6.pdf";
const PREF_SHINSEIKATSU_URL = "https://www.pref.hokkaido.lg.jp/hf/kms/kekkon-sinseikatusien.html";
const PREF_ONLINE_URL = "https://www.pref.hokkaido.lg.jp/hf/kms/online-event.html";
const OSHIMA_BUREAU_URL = "https://www.oshima.pref.hokkaido.lg.jp/";
const KIC_ABOUT_URL = "https://hokkaido-kic.com/about/";
const KIC_ONLINE_URL = "https://hokkaido-kic.com/online/";
const KIC_DOUNAN_URL = "https://hokkaido-kic.com/event_list/dounan/";
const KIC_EVENT_LOGHOUSE_URL =
  "https://hokkaido-kic.com/event/%e3%83%89%e3%82%ad%e3%83%89%e3%82%ad%e2%99%a1%e8%b2%b8%e5%88%87%e3%83%ad%e3%82%b0%e3%83%8f%e3%82%a6%e3%82%b9de%e5%ae%b4%e4%bc%9a";
const KIC_EVENT_CABIN_URL =
  "https://hokkaido-kic.com/event/%e7%94%b7%e5%a5%b3%e3%81%ae%e7%b8%81%e3%82%92%e5%89%b5%e3%82%8b%e5%a4%a7%e5%ae%b4%e4%bc%9ain%e3%83%97%e3%83%ac%e3%83%9f%e3%82%a2%e3%83%9b%e3%83%86%e3%83%abcabin";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503593";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981457";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032142476";

// 人口動態統計（確定数）中巻 総覧 第2表（01北海道）から転記（各年・件数）
const trend = [
  { year: 2019, hakodate: 1098, divorce: 495, birth: 1305, hokkaido: 23417 },
  { year: 2020, hakodate: 929, divorce: 431, birth: 1231, hokkaido: 20904 },
  { year: 2021, hakodate: 907, divorce: 408, birth: 1174, hokkaido: 19326 },
  { year: 2022, hakodate: 823, divorce: 378, birth: 1080, hokkaido: 18665 },
  { year: 2023, hakodate: 734, divorce: 376, birth: 947, hokkaido: 17281 },
  { year: 2024, hakodate: 707, divorce: 440, birth: 901, hokkaido: 17618 },
  { year: 2025, hakodate: 762, divorce: 398, birth: 856, hokkaido: 17706 },
];

// 同 2025年（函館市・近隣の市町・道内の主な市・北海道）
const area2025 = [
  { area: "函館市", marriage: 762, divorce: 398 },
  { area: "北斗市", marriage: 134, divorce: 94 },
  { area: "七飯町", marriage: 73, divorce: 57 },
  { area: "旭川市", marriage: 1072, divorce: 539 },
  { area: "札幌市", marriage: 8313, divorce: 3531 },
  { area: "北海道", marriage: 17706, divorce: 8421 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", hM: "69.8%", hF: "60.5%", pM: "70.8%", pF: "60.8%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", hM: "48.3%", hF: "38.3%", pM: "47.2%", pF: "36.8%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", hM: "37.6%", hF: "28.4%", pM: "35.2%", pF: "26.0%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", hM: "31.5%", hF: "25.3%", pM: "29.7%", pF: "21.5%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", hM: "29.6%", hF: "23.9%", pM: "27.1%", pF: "20.2%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 函館市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [3037, 2293, 2174];
const unmarriedFemale = [2703, 1914, 1757];

// 函館市こども計画 第2章（令和6年度地方創生に関するアンケート調査・20歳以上市民調査）「結婚をしていない理由」（n=491・複数回答）の上位5項目
const reasons = [
  { item: "結婚したいと思える相手がいない", rate: "42.8%" },
  { item: "精神的に自由でいられる", rate: "34.8%" },
  { item: "経済的に自由でいられる", rate: "25.7%" },
  { item: "家族を養うほどの収入がない", rate: "25.3%" },
  { item: "結婚するつもりはない", rate: "22.4%" },
];

// 北海道コンカツ情報コンシェル「道南のイベント情報」に掲載された開催前のイベント（2026-12-07 時点）
const events = [
  {
    date: "2026年12月19日（土）14時〜20時",
    name: "ドキドキ♡貸切ログハウスde宴会",
    place: "トラピスト修道院・貸切ログハウス（北斗市）。往復送迎の貸切バスで移動（自家用車での来場不可）",
    detail: "20代〜40代の独身男女（居住地不問）・男女各10名・参加費5,000円",
    href: KIC_EVENT_LOGHOUSE_URL,
  },
  {
    date: "2027年1月24日（日）14時〜17時",
    name: "男女の縁を創る大宴会inプレミアホテルCABIN",
    place: "プレミアホテル-CABIN PRESIDENT-函館（函館市若松町）。行きの送迎バスは北斗市民限定",
    detail: "20代〜40代の独身男女（居住地不問）・男女各50名・参加費5,000円",
    href: KIC_EVENT_CABIN_URL,
  },
];

export const metadata: Metadata = {
  title: "函館市の婚活｜市主催の出会い事業は検討段階・婚姻件数は6年で約31%減、利用できる公的支援【2026年】",
  description:
    "函館市の婚活支援を公式資料で整理しています。市は出会いの場のサポートを検討中で、道の無料オンライン婚活、函館市内で開かれる北斗市主催の婚活イベント（男女各50名）、婚姻件数（2019年1,098件→2025年762件）と未婚率をまとめています。",
  alternates: { canonical: "/knowledge/hakodate/" },
};

const faqs = [
  {
    q: "函館市に市営の結婚相談所や、市主催の婚活イベントはありますか？",
    a: "2026年12月7日時点で、函館市の公式サイトでは、市が運営する結婚相談所や、市が主催する婚活イベントの案内は確認できませんでした。市の人口減少対策事業等一覧では、令和7年度に「出会いや結婚に関する意識調査」を実施し、令和8年度は「出会いの場のサポートに係る検討」として、調査結果を踏まえて取り組みを検討するとされています。担当は企画部移住・人口減担当（0138-21-3688）です。",
  },
  {
    q: "函館市在住で参加できる公的な婚活イベントはありますか？",
    a: "北海道が主催するオンライン婚活イベントは、北海道在住の方などが対象で、参加費は無料です（通信料は自己負担）。令和8年度の残りの回は2026年12月11日（30〜45歳）、2027年1月29日（25〜39歳）、2月26日（35〜49歳）です。このほか、北斗市・出会いのまち♡ほくと実行委員会が主催する居住地不問のイベントが、2027年1月24日に函館市若松町のホテルで開かれます（20代〜40代・男女各50名・参加費5,000円）。",
  },
  {
    q: "北海道の結婚サポートセンターは函館から利用できますか？",
    a: "利用できます。道の結婚サポートセンター「北海道コンカツ情報コンシェル」は、令和5年度から完全オンライン化しており、電話・メール・オンラインで相談を受け付けています。個別オンライン相談会は無料で約40分です。ただし、同センターは「婚活におけるお相手様のご紹介・マッチングは行っておりません」としており、1対1のお相手の紹介は受けられません。札幌市の「さっぽろ結婚支援センター」は札幌市と近隣11市町村に関わる方が対象のため、函館市在住で移住の予定がない方は対象外です。",
  },
  {
    q: "函館市で結婚新生活支援（新居の家賃や引越費用の補助）は受けられますか？",
    a: "北海道が公表している令和8年度の結婚新生活支援の実施市町村の一覧（2026年9月3日更新）では、渡島管内は「該当市町村なし」とされており、函館市は掲載されていません。函館市の公式サイトでも、2026年12月7日時点で結婚新生活支援の補助制度の案内は確認できませんでした。制度の新設などの可能性もあるため、詳しくは市の担当窓口でご確認ください。",
  },
  {
    q: "函館市の婚姻件数はどのくらい減っていますか？",
    a: "厚生労働省の人口動態統計（確定数）によると、函館市の婚姻件数は2019年の1,098件から2025年は762件となり、6年間で約30.6%減少しました（当サイト算出）。同じ期間の北海道全体の減少率は約24.4%で、函館市の減り方は道全体より大きくなっています。なお、2024年の707件から2025年は762件に増えています。",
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
  headline: "函館市で婚活をする方へ：市の結婚支援の検討状況、道のオンライン婚活、函館周辺の婚活イベント、婚姻件数と未婚率",
  description:
    "函館市の人口減少対策における結婚支援の位置付け（意識調査と出会いの場のサポートの検討）、北海道の結婚サポートセンターとオンライン婚活イベント、函館市内・北斗市で開かれる婚活イベント、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/hakodate/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "函館市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/hakodate/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeHakodate() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const hakodateDrop = pct(first.hakodate, last.hakodate);
  const hokkaidoDrop = pct(first.hokkaido, last.hokkaido);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "函館市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          函館市で婚活をする方へ：市の結婚支援の検討状況、道のオンライン婚活、函館周辺の婚活イベント、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月7日（函館市の人口減少対策事業等一覧・市政執行方針・函館市こども計画、北海道の結婚支援のページ、北海道コンカツ情報コンシェルのイベント情報は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />函館市の出会いの支援は検討段階で、現在は道のオンライン支援と近隣の市町のイベントが中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年12月7日時点で、<strong>函館市が運営する結婚相談所や市主催の婚活イベントの案内は確認できませんでした</strong>。市は令和7年度に若者の出会いや結婚に関する意識調査を行い、<strong>令和8年度は「出会いの場のサポートに係る検討」</strong>を進めるとしています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>函館市から利用できる公的な支援は、北海道の結婚サポートセンター「北海道コンカツ情報コンシェル」の<strong>無料のオンライン相談</strong>と、<strong>道主催の無料オンライン婚活イベント</strong>（残り3回）です。道のセンターはお相手の紹介を行っていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>北斗市・出会いのまち♡ほくと実行委員会が、<strong>2027年1月24日に函館市若松町のホテルで居住地不問の婚活イベント（男女各50名・5,000円）</strong>を開きます。結婚新生活支援は、道の一覧で渡島管内が「該当市町村なし」です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>函館市の婚姻件数は2019年の<strong>{first.hakodate.toLocaleString("ja-JP")}件から2025年は{last.hakodate.toLocaleString("ja-JP")}件</strong>（約{hakodateDrop}%減）で、北海道全体（約{hokkaidoDrop}%減）より減り方が大きくなっています。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">函館市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              函館市の公式サイトと、北海道および道の結婚サポートセンターの情報を、当サイトで2026年12月7日に確認し、函館市にお住まいの方が利用できるものを次のとおり整理しました。北海道全体の制度と札幌市の結婚支援センターについては、<Link href="/knowledge/hokkaido/" className="text-[#A08447] underline">北海道の婚活支援</Link>のページで詳しくご説明しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用</th><th className={th}>函館市での利用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KIC_ONLINE_URL} {...ext}>北海道コンカツ情報コンシェル</a><br />北海道（タメニー株式会社に委託）</td><td className={td}>婚活の相談（個別オンライン相談会は約40分）と婚活イベントの情報発信。お相手の紹介・マッチングは行わない</td><td className={td}>無料</td><td className={td}>完全オンラインのため、函館市からも利用可能</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_ONLINE_URL} {...ext}>オンライン婚活イベント</a><br />北海道</td><td className={td}>Zoomを使った婚活イベント。令和8年度は全8回で、残りは12月11日・1月29日・2月26日</td><td className={td}>無料（通信料は自己負担）</td><td className={td}>北海道在住の方などが対象。回ごとに対象年齢あり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KIC_DOUNAN_URL} {...ext}>道南の婚活イベント</a><br />北斗市・出会いのまち♡ほくと実行委員会</td><td className={td}>2026年12月19日（北斗市）と2027年1月24日（函館市若松町）に開催</td><td className={td}>各5,000円</td><td className={td}>20代〜40代の独身男女で、居住地は問わない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={TAISAKU_URL} {...ext}>出会いの場のサポートに係る検討</a><br />函館市（企画部）</td><td className={td}>令和7年度の意識調査の結果を踏まえ、令和8年度に取り組みを検討</td><td className={td}>—</td><td className={td}>2026年12月7日時点で、具体的な事業の案内は確認できず</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_SHINSEIKATSU_URL} {...ext}>結婚新生活支援</a><br />（国の交付金を活用する市町村事業）</td><td className={td}>新婚世帯の住居費・引越費用などの補助</td><td className={td}>—</td><td className={td}>令和8年度の道の一覧で、渡島管内は「該当市町村なし」</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KIC_ABOUT_URL} {...ext}>北海道コンカツ情報コンシェル「わたしたちについて」</a>・<a href={KIC_ONLINE_URL} {...ext}>「個別オンライン相談会」</a>・<a href={KIC_DOUNAN_URL} {...ext}>「道南のイベント情報」</a>・<a href={PREF_ONLINE_URL} {...ext}>北海道「オンライン婚活イベントの開催について」（2026年12月3日更新）</a>・<a href={PREF_SHINSEIKATSU_URL} {...ext}>「結婚･妊娠･共育ての相談機会提供･支援プログラム（旧結婚新生活支援事業）について」（2026年9月3日更新）</a>・<a href={TAISAKU_URL} {...ext}>函館市「函館市人口減少対策本部」（2026年8月7日公開）</a>（いずれも2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">函館市の結婚支援の取り組み状況（人口減少対策事業等一覧より）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              函館市は令和5年度に、市長を本部長とする人口減少対策本部を設置し、「移住・定住の促進」「子ども・教育への支援」「しごとの創出」の3つを重点方針としています。本部が公表している人口減少対策事業等一覧のうち、結婚支援に関する項目を年度ごとに当サイトで確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年度</th><th className={th}>結婚支援の項目（事業名）</th><th className={th}>概要（一覧の記載）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={TAISAKU_R6_PDF} {...ext}>令和6年度</a></td><td className={td}>「結婚を希望する方を応援し，婚姻率の向上につなげる」</td><td className={td}>新規拡充事業・継続事業ともに「なし」</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={TAISAKU_R7_PDF} {...ext}>令和7年度</a></td><td className={td}>出会いや結婚に関する意識調査（新規）<br />結婚支援に係る自治体間協議（新規）</td><td className={td}>市の若者に出会い・結婚の意識についての実態調査を実施。渡島・檜山管内の自治体と連携し、道南地域が一体となって結婚を望む方への支援策を協議</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={TAISAKU_R8_PDF} {...ext}>令和8年度</a></td><td className={td}>出会いの場のサポートに係る検討</td><td className={td}>令和7年度に実施した意識調査の結果を踏まえ、取り組みを検討</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              令和7年度・令和8年度の結婚支援の項目は、いずれも事業費の欄が「-」と記載されています。令和7年度の市政執行方針では「若者の出会いや結婚の意識についての実態調査を実施するなど，結婚を望む方への支援策を検討する」と述べられていますが、令和8年度の市政執行方針の本文には、結婚支援に関する記載は見当たりませんでした。意識調査の結果は、2026年12月7日時点で市の公式サイトでは確認できませんでした。
            </p>
            <p>
              過去の取り組みとしては、市の基本構想審議会の資料に、平成30年度に「若者の出会いの場創出事業」を実施したことが記載されています。また、北海道が公表している道内市町村の結婚支援事業の一覧（令和7年開催計画）には、函館市の欄に「道南200人de合コン」（20〜40代の独身男女各100人・パーティー形式等・実施日と参加者負担額は調整中・委託先等は婚活サロンangeM）が掲載されています。ただし、函館市の公式サイトでは、この事業の案内は確認できませんでした。開催の有無や日程は、道の一覧に記載された問い合わせ先でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TAISAKU_URL} {...ext}>函館市「函館市人口減少対策本部」（2026年8月7日公開）</a>と<a href={TAISAKU_R6_PDF} {...ext}>令和6年度</a>・<a href={TAISAKU_R7_PDF} {...ext}>令和7年度</a>・<a href={TAISAKU_R8_PDF} {...ext}>令和8年度</a>の人口減少対策事業等一覧（PDF）・<a href={SHISEI_R7_URL} {...ext}>「令和7年度市政執行方針」（2025年2月26日公開）</a>・<a href={SHISEI_R8_URL} {...ext}>「令和8年度市政執行方針」（2026年2月25日公開）</a>・<a href={VOICE_URL} {...ext}>市民の声「人口減少対策」（市の回答 2025年3月18日）</a>・<a href={TORIKUMI_PDF} {...ext}>令和8年度 函館市基本構想審議会 参考資料2-1（PDF）</a>・<a href={PREF_MUNI_URL} {...ext}>北海道「道内市町村の結婚支援に係る取組みについて」（2025年6月12日更新）</a>・<a href={PREF_OSHIMA_PDF} {...ext}>同 渡島管内（PDF）</a>（いずれも2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">函館市民が結婚していない理由（市のアンケート調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              函館市こども計画では、市が実施した「令和6年度地方創生に関するアンケート調査」（20歳以上の市民が対象）の結果として、結婚をしていない理由（複数回答・491人）が掲載されています。上位5項目は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚をしていない理由（上位5項目）</th><th className={th}>回答割合</th></tr></thead>
                <tbody>
                  {reasons.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.rate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              最も多い回答は「結婚したいと思える相手がいない」（42.8%）でした。同じ計画には、函館市の令和5年の婚姻率（人口千人当たり）が3.1で、全道（3.4）・全国（3.9）を下回っていることも記載されています（資料：市立函館保健所）。出会いの機会を増やしたい方は、道のオンライン婚活や近隣の市町のイベントに加えて、担当者からお相手の紹介を受けられる民間の結婚相談所も選択肢になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KODOMO_PLAN_URL} {...ext}>函館市「函館市こども計画」（2025年4月16日公開・2026年4月3日更新）</a>・<a href={KODOMO_PLAN_PDF} {...ext}>本編（PDF）第2章</a>（2026年12月7日確認）。回答割合は計画に掲載された値（回答者491人・複数回答）を転記したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">函館市から参加できる婚活イベント（2026年12月7日時点で開催前のもの）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              北海道コンカツ情報コンシェルの「道南のイベント情報」に掲載されている開催前のイベントは、次の2件です。いずれも北斗市・出会いのまち♡ほくと実行委員会の主催で、居住地を問わず参加できます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日時</th><th className={th}>名称</th><th className={th}>会場</th><th className={th}>対象・定員・参加費</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}</td>
                      <td className={td}><a href={e.href} {...ext}>{e.name}</a></td>
                      <td className={td}>{e.place}</td>
                      <td className={td}>{e.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              両イベントとも、開催日の5日前以降のキャンセルは返金できない場合があり、定員に達し次第受付終了とされています。問い合わせ先は北斗市（0138-73-3111 内線238）です。
            </p>
            <p>
              道主催のオンライン婚活イベントは、2026年12月11日（金）「イヤーエンド・ダイアリーde縁結び」（30〜45歳）、2027年1月29日（金）「新年の出会いde縁結び」（25〜39歳）、2月26日（金）「冬レジャー＆スポーツde縁結び」（35〜49歳）の3回が残っています。各回の定員は男性8名程度・女性8名程度で、北海道在住の方と、道外在住で北海道への移住に関心のある方の組み合わせで開かれます（募集状況により道内同士となる場合があります）。2026年12月7日時点で、1月29日の回は「申込準備中」と掲載されています。
            </p>
            <p>
              なお、渡島総合振興局のサイトについて、トップページから各部署のページを当サイトで確認した範囲では、婚活イベントや結婚支援の案内は見当たりませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KIC_DOUNAN_URL} {...ext}>北海道コンカツ情報コンシェル「道南のイベント情報」</a>と上表の各イベントのページ・<a href={PREF_ONLINE_URL} {...ext}>北海道「オンライン婚活イベントの開催について」（2026年12月3日更新）</a>・<a href={OSHIMA_BUREAU_URL} {...ext}>渡島総合振興局</a>（いずれも2026年12月7日確認）。イベントは申込状況により受付が終了している場合があります。お申込み前に各ページでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">函館市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、函館市の婚姻件数・離婚件数・出生数と、北海道全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>函館市 婚姻件数</th><th className={th}>函館市 離婚件数</th><th className={th}>函館市 出生数</th><th className={th}>北海道 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.hakodate.toLocaleString("ja-JP")}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.hokkaido.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              函館市の婚姻件数は6年間で{(first.hakodate - last.hakodate).toLocaleString("ja-JP")}件、約{hakodateDrop}%減少し、北海道全体の減少率（約{hokkaidoDrop}%）を上回っています（当サイト算出）。2024年の707件から2025年は762件に増えましたが、2019年の水準には戻っていません。2025年の{last.hakodate.toLocaleString("ja-JP")}件は、1か月あたり約{(last.hakodate / 12).toFixed(0)}件に相当します。出生数も2019年の1,305人から2025年は856人に減っています。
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
              2025年の函館市の婚姻件数は北海道全体の約{((last.hakodate / last.hokkaido) * 100).toFixed(1)}%で、道内の市では札幌市・旭川市に次ぐ規模です（当サイト算出）。婚姻件数は夫の住所地で集計され、年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（01北海道）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月7日確認）。減少率・割合・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">函館市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>函館市 男性</th><th className={th}>函館市 女性</th><th className={th}>北海道 男性</th><th className={th}>北海道 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.hM}</td><td className={td}>{c.hF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。函館市は30歳以上の各年代で、男女とも北海道・全国を上回っています。たとえば35〜39歳は男性37.6%（北海道35.2%・全国34.5%）、女性28.4%（北海道26.0%・全国23.6%）です。25〜29歳では男女とも北海道・全国をやや下回っています。
            </p>
            <p>
              未婚者の人数で見ると、函館市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。市内の未婚者だけでは男性の比率がやや高いため、居住地不問のイベントや道のオンライン婚活、オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口及び平均年齢（15歳以上）－全国，都道府県，市区町村（e-Stat）</a>（2026年12月7日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>北海道コンカツ情報コンシェル（個別オンライン相談会）</td><td className={td}>無料</td><td className={td}>紹介・マッチングは行わない（相談のみ）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>道主催のオンライン婚活イベント</td><td className={td}>無料（通信料は自己負担）</td><td className={td}>イベントでのマッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>北斗市・出会いのまち♡ほくと実行委員会のイベント（函館市・北斗市で開催）</td><td className={td}>1回5,000円</td><td className={td}>イベントでのマッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、道のオンライン婚活と近隣の市町のイベントが選択肢になります。函館市には、2026年12月7日時点で、民間の結婚相談所の入会費用を助成する市の制度は確認できませんでした。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所が選択肢です。複数の相談所の説明を聞き、料金と活動方法を比べてから入会するのが目安です。
            </p>
            <p>
              当サイトのデータベースに個別ページがある函館市内の店舗は、<Link href="/agency/結婚相談所アンドコンシェルジュ函館店-dc4c/" className="underline">結婚相談所アンドコンシェルジュ函館店</Link>（函館市大手町）の1店舗です。北海道内の結婚相談所は<Link href="/area/sapporo/" className="underline">札幌・北海道の結婚相談所</Link>で探すことができます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用とイベントの参加費は、各公式サイトで2026年12月7日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/morioka/" className={pill}>盛岡市の婚活支援</Link>
            <Link href="/knowledge/kurume/" className={pill}>久留米市の婚活支援</Link>
            <Link href="/knowledge/yonago/" className={pill}>米子市の婚活支援</Link>
            <Link href="/knowledge/dairi-konkatsu/" className={pill}>代理婚活（親の代理お見合い）</Link>
            <Link href="/knowledge/hokkaido/" className={pill}>北海道の婚活支援（道のセンター・さっぽろ結婚支援センター）</Link>
            <Link href="/area/sapporo/" className={pill}>札幌・北海道の結婚相談所</Link>
            <Link href="/knowledge/obihiro/" className={pill}>帯広市・十勝の婚活支援</Link>
            <Link href="/knowledge/kitami/" className={pill}>北見市の婚活支援</Link>
            <Link href="/knowledge/tomakomai/" className={pill}>苫小牧市の婚活支援</Link>
            <Link href="/knowledge/aomori/" className={pill}>青森県の婚活支援</Link>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-06 確認）。
// ・センターの設置（平成20年11月11日開設）・県から一般社団法人愛媛県法人会連合会への委託・de愛イベント（10人〜20人程度）・愛結び（平成23年度開始）：愛媛県「えひめ結婚支援センターについて」（2023年1月24日更新）
// ・センター会員登録者数6,619人・愛結び会員数1,412人・イベント回数3,281回・イベントでの成婚672組・お見合い成立13,710組・お見合いでの成婚987組（R7年12月末時点）、マイナンバーカードによる独身証明（令和8年2月16日運用開始・全国2例目）：愛媛県「『マイナンバーカードを活用した独身証明』の開始について」（2026年2月16日更新）
// ・運営体制、事業内容、カップル数21,471組・ご結婚報告数1,713組（センターに申し出があった数のみ）・お引合せ成立回数14,248組（平成23年10月〜累計・2026年10月31日現在）、AIを活用した「ビッグデータのおすすめ」、本部所在地・電話：えひめ結婚支援センター「当センターについて」。トップページの「成婚数1717組（令和8年10月31日時点）」の表示も確認
// ・センター会員の対象（20歳以上の独身・県外在住も可）・有効期間5年・オンライン本人確認：同「センター会員」ご利用のルール
// ・愛結びの登録料10,000円（2年間有効）・返金なし・必要書類・登録方法（来所／オンライン）・閲覧方法・申込み1回3名まで・お引合せ費用2,000円（オンラインは1,000円不要）・交際フォロー：同「愛結び」ご利用の流れ／「愛結び」ご利用のルール
// ・愛結びコーナーの所在地・電話：同「愛結びコーナー案内」、同 お知らせ「12月 南予愛結びコーナー開設のお知らせ」（2026年12月3日）・「宇和島市個別登録説明会を開催します」（2026年12月2日）
// ・イベント参加費に含まれるセンター支援金500円・応募の流れ・オンライン/オフラインの2タイプ：同「de愛イベント ご利用の流れ」「イベントについて」。2026年12月6日時点の受付中イベント：同「de愛イベント」トップ
// ・センター会員登録は無料・大洲市婚活応援事業補助金（20〜49歳・限度額3万円ほか）：大洲市「婚活のための費用を支援します（大洲市婚活応援事業補助金）」（2024年7月16日更新）
// ・県事業10事業174,580千円、市町事業11市6町38事業307,380千円、各市町の事業名と事業費：愛媛県「令和８年度愛媛県地域少子化対策重点推進事業の概要について」（2026年6月19日更新）。結婚新生活支援事業を掲載した15市町は当サイトが数えた値
// ・県の実施計画書の婚姻件数4,104組・婚姻率3.3（R6年）、愛結び新規会員数655人（R6年度）、「登録料2万円（2年間有効）」の記載：同ページ添付「実施計画書（愛媛県）」（PDF）
// ・松山市結婚新生活支援事業（婚姻届受理 令和8年1月1日〜令和9年2月28日・上限60万円・要件・申請期間・郵送のみ）：松山市「【県市連携事業】松山市結婚新生活支援事業について」（2026年9月15日更新）
// ・まつやま巡り愛プロジェクト事業・3市3町出会い・交流支援事業と過去のイベント：松山市「『まつやま巡り愛プロジェクト事業』『3市3町出会い・交流支援事業』を実施しています」（2026年10月27日更新）。団体・企業向けイベント補助：同「【県市連携事業】松山市出会い・交流イベント開催支援事業について」（2026年10月26日更新）
// ・新居浜市縁結びサポート事業（センターへ委託・はま恋相談会 月2回・成婚者数58組（平成29年度〜令和8年8月31日））：新居浜市「新居浜の婚活」（2026年9月28日更新）
// ・うわじまMIセンター（市運営・50歳までの独身男女・入会金年会費無料・宇和島圏域に住む希望）：宇和島市「うわじまＭIセンター」（2026年11月21日更新）
// ・2019年・2024年の婚姻件数・離婚件数（愛媛県・県内市町）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（38愛媛県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat）。増減率・構成比は当サイト算出
// ・高知県・徳島県・香川県のセンターの料金：当サイト /knowledge/kochi/・/knowledge/tokushima/・/knowledge/takamatsu/ の確認内容
// ・当サイトDBに愛媛県の相談所データはなく、/agency/ へのリンクは掲載しない
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const MSC = "https://www.msc-ehime.jp";
const MSC_TOP_URL = `${MSC}/`;
const MSC_ABOUT_URL = `${MSC}/about/`;
const MSC_TERMS_URL = `${MSC}/terms/`;
const MSC_AIMUSUBI_URL = `${MSC}/aimusubi/`;
const MSC_FLOW_URL = `${MSC}/aimusubi/flow.php`;
const MSC_AI_TERMS_URL = `${MSC}/aimusubi/terms.php`;
const MSC_ACCESS_URL = `${MSC}/aimusubi/access/`;
const MSC_NANYO_URL = `${MSC}/news/2306/`;
const MSC_UWAJIMA_NEWS_URL = `${MSC}/news/2301/`;
const MSC_EVENT_URL = `${MSC}/event/`;
const MSC_EVENT_FLOW_URL = `${MSC}/event/flow.php`;
const MSC_EVENT_ABOUT_URL = `${MSC}/event/about.php`;
const PREF_CENTER_URL = "https://www.pref.ehime.jp/page/7035.html";
const PREF_MYNUMBER_URL = "https://www.pref.ehime.jp/page/134602.html";
const PREF_R8_URL = "https://www.pref.ehime.jp/page/150229.html";
const PREF_R8_PLAN_PDF = "https://www.pref.ehime.jp/uploaded/attachment/182973.pdf";
const OZU_URL = "https://www.city.ozu.ehime.jp/soshiki/chiikishinkou/55260.html";
const MATSUYAMA_SHINSEIKATSU_URL = "https://www.city.matsuyama.ehime.jp/kurashi/kurashi/hojokin/kekkonnshinnseikatsu.html";
const MATSUYAMA_MEGURIAI_URL = "https://www.city.matsuyama.ehime.jp/kurashi/kurashi/seikatsu/sonota/meguriai.html";
const MATSUYAMA_EVENT_HOJO_URL = "https://www.city.matsuyama.ehime.jp/kurashi/kurashi/hojokin/deai-event-hojyo.html";
const NIIHAMA_URL = "https://www.city.niihama.lg.jp/soshiki/danjo/niihama-konkatu.html";
const UWAJIMA_MI_URL = "https://www.city.uwajima.ehime.jp/info/uwajimami1.html";
const VITAL_2024_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040320366";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981494";

const fee = 10000;
const hikiawase = 2000;

// 愛媛県「マイナンバーカードを活用した独身証明」の開始について（R7年12月末時点）
const prefStats = [
  { item: "センター会員登録者数", value: "6,619人" },
  { item: "お見合い（愛結び）会員数", value: "1,412人" },
  { item: "結婚支援イベントの開催回数", value: "3,281回" },
  { item: "結婚支援イベントでの成婚数", value: "672組" },
  { item: "お見合い（愛結び）の成立数", value: "13,710組" },
  { item: "お見合い（愛結び）での成婚数", value: "987組" },
];

// 愛結びコーナー案内・南予のお知らせ（2026年12月6日確認）。開設日時は月ごとに変わるため掲載しない
const corners = [
  { area: "中予", name: "中予地区「愛結びコーナー」（センター本部）", addr: "松山市大手町2丁目5-7 愛媛県法人会連合会館2F", tel: "089-998-6770" },
  { area: "中予", name: "ジョイントテラスひめりん", addr: "松山市湊町5丁目1-1 まつちかタウン", tel: "090-5716-7088" },
  { area: "東予", name: "西条「愛結びコーナー」（東予事務所）", addr: "西条市大町1590 西条市立西条図書館2F", tel: "0897-47-4853" },
  { area: "南予", name: "大洲「愛結びコーナー」（南予事務所）", addr: "大洲市中村長畑210番地39 尾張屋ビル2F", tel: "0893-57-6705" },
  { area: "南予", name: "宇和島「愛結びコーナー」", addr: "宇和島市錦町9-2 宇和島駅前テナント棟（パフィオうわじま前）", tel: "080-2855-3675" },
  { area: "南予", name: "八幡浜「愛結びコーナー」", addr: "八幡浜市保内町宮内1番耕地118番地 八幡浜市文化会館ゆめみかん1階", tel: "0893-57-6705" },
];

// 令和８年度愛媛県地域少子化対策重点推進事業の概要（市町事業分）に「結婚新生活支援事業」が掲載された市町
const shinseikatsuTowns = [
  "松山市", "今治市", "宇和島市", "八幡浜市", "大洲市", "伊予市", "四国中央市", "西予市",
  "東温市", "上島町", "久万高原町", "砥部町", "内子町", "伊方町", "愛南町",
];

// 人口動態統計（確定数）中巻 総覧 第2表（38愛媛県）から転記
const marriage = [
  { area: "愛媛県", y2019: 5360, y2024: 4104, div2024: 1884 },
  { area: "松山市", y2019: 2396, y2024: 1903, div2024: 775 },
  { area: "新居浜市", y2019: 513, y2024: 421, div2024: 184 },
  { area: "今治市", y2019: 551, y2024: 388, div2024: 223 },
  { area: "西条市", y2019: 426, y2024: 349, div2024: 118 },
  { area: "四国中央市", y2019: 333, y2024: 245, div2024: 111 },
  { area: "宇和島市", y2019: 239, y2024: 161, div2024: 94 },
  { area: "東温市", y2019: 118, y2024: 93, div2024: 50 },
  { area: "大洲市", y2019: 139, y2024: 87, div2024: 60 },
];

export const metadata: Metadata = {
  title: "愛媛の婚活支援｜えひめ結婚支援センター「愛結び」は2年1万円・お引合せ1回2,000円【2026年】",
  description:
    "愛媛県の公的な婚活支援「えひめ結婚支援センター」の愛結びは登録料10,000円・2年間有効で、お引合せは1回2,000円です。会員数・成婚数、県内の愛結びコーナー、大洲市の登録料補助、15市町の結婚新生活支援、婚姻件数の推移を公式情報で整理しています。",
  alternates: { canonical: "/knowledge/ehime/" },
};

const faqs = [
  {
    q: "えひめ結婚支援センターの料金はいくらですか？",
    a: "イベントに参加するための「センター会員」の登録は無料と大洲市の案内に記載されています（センター会員の有効期間は5年間）。1対1のお見合い事業「愛結び」を利用するには、別に愛結び会員の登録が必要で、入会登録料は10,000円（2年間有効）です。活動の有無にかかわらず退会時の返金はありません。お引合せ（お見合い）のたびに1人2,000円（お茶・会場代1,000円、サポーター交通費1,000円）がかかり、オンラインのお引合せではお茶・会場代1,000円が不要です。イベントの参加費は主催者ごとに異なり、1回につき500円のセンター支援金が含まれています。",
  },
  {
    q: "愛媛県外に住んでいても登録できますか？",
    a: "できます。センター会員・愛結び会員ともに、20歳以上の独身の方であれば、愛媛県内に限らず県外にお住まいの方も登録できると規約に記載されています。愛結びのお引合せは、申し込んだ方がお相手のエリアに出向いて行うルールです。双方が希望すればオンラインでのお引合せも可能です。",
  },
  {
    q: "愛結びの登録料を補助している市町はありますか？",
    a: "当サイトが確認した範囲では、大洲市が「婚活応援事業補助金」として、愛結び会員登録料などを限度額3万円まで補助しています（大洲市在住の20歳以上49歳以下の独身の方などが対象。案内ページは2024年7月16日更新）。県内全市町の補助の有無を一覧にした公式資料は確認できませんでした。お住まいの市町の結婚支援担当課でご確認ください。",
  },
  {
    q: "松山市には市の結婚相談所や婚活支援がありますか？",
    a: "2026年12月6日時点で、松山市が運営する結婚相談所の案内は確認できませんでした。松山市は「まつやま巡り愛プロジェクト事業」と、松山圏域3市3町（松山市・伊予市・東温市・久万高原町・松前町・砥部町）による「3市3町出会い・交流支援事業」で出会いイベントを開催しており、申込みはえひめ結婚支援センターのサイトで受け付けています。結婚後の住まいについては、令和8年度の松山市結婚新生活支援事業で1世帯あたり上限60万円の補助があります。",
  },
  {
    q: "愛媛県の婚姻件数はどのくらい減っていますか？",
    a: "厚生労働省の人口動態統計（確定数）によると、愛媛県の婚姻件数は2019年の5,360件から2024年は4,104件となり、5年間で約23.4%減少しました（当サイト算出）。2024年は松山市が1,903件で、県全体の約46.4%を占めています。",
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
  headline: "愛媛県で婚活をする方へ：えひめ結婚支援センター（愛結び・de愛イベント）の料金と仕組み、市町の支援、婚姻件数の推移、民間の結婚相談所との比較",
  description:
    "愛媛県のえひめ結婚支援センターの料金・登録条件・実績・愛結びコーナー、大洲市の登録料補助、松山市など15市町の結婚新生活支援、宇和島市・新居浜市の婚活支援、人口動態統計による婚姻件数、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/ehime/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "愛媛県の婚活支援（えひめ結婚支援センター）", item: "https://mu-su-bi-ba.com/knowledge/ehime/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeEhime() {
  const pref = marriage[0];
  const matsuyama = marriage[1];
  const prefDrop = pct(pref.y2019, pref.y2024);
  const matsuyamaShare = ((matsuyama.y2024 / pref.y2024) * 100).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "愛媛県の婚活支援（えひめ結婚支援センター）" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          愛媛県で婚活をする方へ：えひめ結婚支援センター（愛結び・de愛イベント）の料金と仕組み、市町の支援、婚姻件数の推移と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月6日（料金・登録条件・実績・愛結びコーナーは同日にえひめ結婚支援センター公式サイトと愛媛県公式サイトで、市町の支援は大洲市・松山市・新居浜市・宇和島市の公式サイトで確認。婚姻件数は人口動態統計から転記）</p>

        <CenterStopNotice center="ehime" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />愛媛県の公的な婚活支援は「えひめ結婚支援センター」で、1対1のお見合い「愛結び」は2年間10,000円です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>えひめ結婚支援センター（愛称「ひめring」）は、愛媛県が<strong>一般社団法人愛媛県法人会連合会に委託して運営</strong>する公的センターです。婚活イベント「de愛イベント」と、1対1のお見合い事業「愛結び」の2本立てで活動できます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>愛結びの入会登録料は<strong>{fee.toLocaleString("ja-JP")}円（2年間有効）</strong>で、お引合せ（お見合い）のたびに<strong>1人{hikiawase.toLocaleString("ja-JP")}円</strong>がかかります（オンラインは1,000円）。イベントのみ参加するセンター会員の登録は無料と大洲市の案内に記載されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の公表では、令和7年12月末時点で<strong>センター会員6,619人・愛結び会員1,412人</strong>、成婚数はイベント経由672組・愛結び経由987組です。20歳以上の独身の方なら<strong>県外在住でも登録できます</strong>。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>愛媛県の婚姻件数は2019年の{pref.y2019.toLocaleString("ja-JP")}件から2024年は{pref.y2024.toLocaleString("ja-JP")}件（約{prefDrop}%減・当サイト算出）です。担当者による紹介を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜709,500円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">えひめ結婚支援センターの概要と実績</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>開設・運営</td><td className={td}>平成20年11月11日に愛媛県が開設。県の委託を受けた一般社団法人愛媛県法人会連合会が運営</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>本部</td><td className={td}>松山市大手町2丁目5番地7 愛媛県法人会連合会館2F（電話089-998-6770）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な事業</td><td className={td}>婚活イベント「de愛イベント」（応援企業・団体が主催し、センターが情報を集約）、1対1のお見合い事業「愛結び」（平成23年度開始）、ボランティア推進員・愛結びサポーターによる交際フォロー、結婚支援連携推進員（結婚支援コンシェルジュ）による市町・企業への働きかけ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>マッチングの機能</td><td className={td}>AIを活用した「ビッグデータのおすすめ」機能、趣味や感性の相性を表示する「天の川銀河」など。センターの説明では、ビッグデータの活用で総務省「地域情報化大賞2015」特別賞を受賞</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>独身証明</td><td className={td}>独身証明書（戸籍抄本でも可）に加え、令和8年2月16日からマイナンバーカードを使った独身証明も可能（県によると自治体では全国2例目）</td></tr>
                </tbody>
              </table>
            </div>
            <p>愛媛県が公表している実績（令和7年12月末時点）は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>公表値</th></tr></thead>
                <tbody>
                  {prefStats.map((s) => (
                    <tr key={s.item} className="border-t border-[#E5DCCF]"><td className={td}>{s.item}</td><td className={td}>{s.value}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              センター公式サイトの「当センターについて」では、2026年10月31日現在の累計（平成23年10月〜）として、カップル数21,471組、ご結婚報告数1,713組、お引合せ成立回数14,248組が掲載されています。ご結婚報告数は「センターにお申し出があった数のみ」と注記されており、実際の成婚数はこれより多い可能性があります。なお、同サイトのトップページには「成婚数1717組（令和8年10月31日時点）」とも表示されており、同じ時点で4組の差がありますが、理由は確認できませんでした。会員数の男女別の内訳は公表されていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_CENTER_URL} {...ext}>愛媛県「えひめ結婚支援センターについて」</a>・<a href={PREF_MYNUMBER_URL} {...ext}>愛媛県「『マイナンバーカードを活用した独身証明』の開始について」（2026年2月16日更新）</a>・<a href={MSC_ABOUT_URL} {...ext}>えひめ結婚支援センター「当センターについて」</a>・<a href={MSC_TOP_URL} {...ext}>同 トップページ</a>（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">料金と登録条件（センター会員・愛結び会員）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              センターの会員には、イベントに参加できる「センター会員」と、1対1のお見合いを利用できる「愛結び会員」の2種類があります。愛結び会員になるには、センター会員の登録が必要です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>センター会員（イベント）</th><th className={th}>愛結び会員（1対1のお見合い）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録できる方</td><td className={td}>20歳以上の独身の方。県外在住も可</td><td className={td}>結婚を誠実に希望する20歳以上の独身の方。県外在住も可</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録料</td><td className={td}>無料（大洲市の案内による）</td><td className={td}>10,000円（2年間有効）。活動の有無にかかわらず退会時の返金なし。オンライン登録は振込（手数料自己負担）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>有効期間</td><td className={td}>5年間（更新しない場合は自動退会）</td><td className={td}>登録日から2年間。休会しても期間は延長されない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>活動ごとの費用</td><td className={td}>イベントの参加費（主催者ごとに異なり、1回につき500円のセンター支援金を含む）</td><td className={td}>お引合せ1回につき1人2,000円（お茶・会場代1,000円、サポーター交通費1,000円）。オンラインは1,000円が不要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>必要なもの</td><td className={td}>写真付き身分証（運転免許証・マイナンバーカード）によるオンライン本人確認</td><td className={td}>独身証明書または戸籍抄本（3か月以内発行の原本。マイナンバーカードで証明する場合は不要）、写真付き身分証の原本、プロフィール写真1枚（3か月以内撮影。来所登録時は職員の撮影も可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録方法</td><td className={td}>サイトでメールアドレスを登録し、届いたURLからプロフィール入力・本人確認</td><td className={td}>愛結びコーナーに来所して登録、またはオンラインで書類をアップロードして登録（オンラインは完了まで数日）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              センター会員の登録料について、センター公式サイトのページでは金額の記載を確認できませんでした。上の表の「無料」は、大洲市の公式ページ（2024年7月16日更新）の「センター会員登録は無料ですが、愛結びを利用するには改めて愛結び会員登録及び登録料（１万円）が必要です」という記載によるものです。
            </p>
            <p>
              また、県が国の交付金の申請に用いた令和8年度の実施計画書には、愛結びの説明として「登録料2万円（2年間有効）」と記載されています。センター公式サイトの「ご利用の流れ」と2026年12月2日公開のお知らせでは10,000円（2年間有効）と案内されており、当サイトではセンター公式サイトの金額を掲載しています。登録の前に、センター（089-998-6770）で最新の金額をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MSC_TERMS_URL} {...ext}>えひめ結婚支援センター「センター会員」ご利用のルール</a>・<a href={MSC_FLOW_URL} {...ext}>同「愛結び」ご利用の流れ</a>・<a href={MSC_AI_TERMS_URL} {...ext}>同「愛結び」ご利用のルール</a>・<a href={MSC_EVENT_FLOW_URL} {...ext}>同「de愛イベント」ご利用の流れ</a>・<a href={MSC_UWAJIMA_NEWS_URL} {...ext}>同 お知らせ「宇和島市個別登録説明会を開催します」（2026年12月2日）</a>・<a href={OZU_URL} {...ext}>大洲市「婚活のための費用を支援します」（2024年7月16日更新）</a>・<a href={PREF_R8_PLAN_PDF} {...ext}>愛媛県 令和8年度 実施計画書（PDF）</a>（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">愛結び（1対1のお見合い）の流れ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ol className="list-decimal pl-5 space-y-2">
              <li>センター会員と愛結び会員に登録する（来所またはオンライン）。愛結び会員証が発行されて登録完了</li>
              <li>愛結びコーナーに予約して備え付けのiPadで閲覧するか、自宅のスマートフォン等で閲覧する「おうちde愛結び」（希望制）でお相手を探す。閲覧は1回45分（自宅閲覧は1日1回・最長45分）</li>
              <li>1回につき希望順位を付けて3名までお引合せを申し込む。申込みを受けた方は4日以内に返事をする（返事がないまま4日を過ぎると無効）。意思確認の間はプロフィールを閲覧できない</li>
              <li>相手が受諾すると、1週間程度でセンターが愛結びサポーター（無償ボランティア）とお引合せ場所（応援企業の店舗）を決める。日時決定後、3日前からチャットでやり取りできる</li>
              <li>サポーター同席でお引合せ（2時間程度が目安・オンラインは約1時間）。この段階では名前・電話番号は伝えない</li>
              <li>お引合せの翌日から3日以内に意思を伝え、お二人とも「また会いたい」の場合にサポーターが氏名と電話番号を双方に伝える。交際中は約2週間後・2か月後などにサポーターがフォロー</li>
              <li>結婚が決まったらサポーターに連絡し、退会手続きを行う（記念品あり）</li>
            </ol>
            <p>
              お引合せは、申し込んだ方がお相手のエリアに出向いて行うルールで、日程の調整により1か月以上先になる場合もあると規約に記載されています。お引合せ決定後のキャンセルはできず、当日に来られなかった場合は次回のお引合せ時にサポーター交通費1,000円が別途かかります。センターは、希望条件の方とのお引合せの実現を必ず約束するものではないと明記しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MSC_AIMUSUBI_URL} {...ext}>えひめ結婚支援センター「愛結び」</a>・<a href={MSC_FLOW_URL} {...ext}>同「ご利用の流れ」</a>・<a href={MSC_AI_TERMS_URL} {...ext}>同「愛結び」ご利用のルール</a>（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">愛結びコーナー（主な常設・定期会場）とde愛イベント</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>名称</th><th className={th}>所在地</th><th className={th}>電話</th></tr></thead>
                <tbody>
                  {corners.map((c) => (
                    <tr key={c.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{c.area}</td><td className={td}>{c.name}</td><td className={td}>{c.addr}</td><td className={td}>{c.tel}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              このほか、今治市・四国中央市・上島町・東温市・伊予市・久万高原町・愛南町・鬼北町・伊方町などに、月1回〜年数回の特設会場が設けられています。開設日時は月ごとに変わり、いずれも予約が必要（または予約優先）のため、来所前にセンター公式サイトの「愛結びコーナー案内」とお知らせでご確認ください。宇和島市の会場では、市が運営する「うわじまMIセンター」と愛結びコーナーを1か所で利用できます。
            </p>
            <p>
              de愛イベントは、応援企業・団体が企画・実施するイベントの情報をセンターが集約する仕組みで、センター会員がマイページから応募します。会場で会うオフラインイベントと、Zoomを使うオンラインイベントがあります。2026年12月6日時点のイベント一覧では、八幡浜市・上島町・大洲市・伊予市などのイベントが受付中で、対象年齢や居住地の優先条件はイベントごとに異なります。参加費は当日払いと事前振込があり、キャンセル料が発生するイベントもあります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MSC_ACCESS_URL} {...ext}>えひめ結婚支援センター「愛結びコーナー案内」</a>・<a href={MSC_NANYO_URL} {...ext}>同 お知らせ「12月 南予愛結びコーナー開設のお知らせ」（2026年12月3日）</a>・<a href={MSC_EVENT_URL} {...ext}>同「de愛イベント」</a>・<a href={MSC_EVENT_ABOUT_URL} {...ext}>同「イベントについて」</a>・<a href={MSC_EVENT_FLOW_URL} {...ext}>同「ご利用の流れ」</a>・<a href={UWAJIMA_MI_URL} {...ext}>宇和島市「うわじまＭIセンター」</a>（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">市町の婚活支援（大洲市・松山市・新居浜市・宇和島市）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市</th><th className={th}>主な支援</th><th className={th}>出典</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>大洲市</td><td className={td}>婚活応援事業補助金：愛結び会員登録料、または県内の結婚支援事業所の会員登録料・入会金を限度額3万円まで補助。市内在住の独身で、登録日（更新日）に20歳以上49歳以下、令和5年4月1日以降に新規登録・更新し申請時に退会していない、市税の滞納がない、婚姻後も市内に住む意思があることなどが要件。先着順で予算に達した時点で終了</td><td className={td}><a href={OZU_URL} {...ext}>大洲市公式</a>（2024年7月16日更新）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>松山市</td><td className={td}>「まつやま巡り愛プロジェクト事業」と、松山圏域3市3町（松山市・伊予市・東温市・久万高原町・松前町・砥部町）の「3市3町出会い・交流支援事業」で出会いイベントを開催（申込みはセンターのサイト）。団体・企業が開く出会いイベントの費用の一部も補助</td><td className={td}><a href={MATSUYAMA_MEGURIAI_URL} {...ext}>松山市公式</a>（2026年10月27日更新）・<a href={MATSUYAMA_EVENT_HOJO_URL} {...ext}>同</a>（2026年10月26日更新）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>新居浜市</td><td className={td}>「新居浜市縁結びサポート事業」をセンターに委託。ウイメンズプラザで婚活相談・愛結びの登録・閲覧ができる「はま恋相談会」を月2回（無料・予約制）開催。成婚者数58組（平成29年度〜令和8年8月31日）。市内の愛結びコーナーは令和7年度から当面利用中止</td><td className={td}><a href={NIIHAMA_URL} {...ext}>新居浜市公式</a>（2026年9月28日更新）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>宇和島市</td><td className={td}>市運営の結婚相談機関「うわじまMIセンター」（宇和島駅前テナント棟）。50歳までの独身男女が対象で、入会金・年会費は無料。市外在住でも、結婚後に宇和島圏域に住む希望があれば利用可能。同じ場所で愛結びコーナーも利用できる</td><td className={td}><a href={UWAJIMA_MI_URL} {...ext}>宇和島市公式</a>（2026年11月21日更新）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              大洲市の補助は、案内ページの更新日が2024年7月16日で、令和8年度の受付状況はページ上で確認できませんでした。申請の前に大洲市地域振興課でご確認ください。愛結びの登録料を補助する市町を県内全域で一覧にした公式資料は、2026年12月6日時点で確認できませんでした。
            </p>
            <p>
              愛媛県の「令和８年度愛媛県地域少子化対策重点推進事業の概要」では、国の交付金を活用する市町事業として、今治市・宇和島市・新居浜市・伊予市・久万高原町の「愛結び」関連事業や、八幡浜市のメタバース婚活事業、上島町・四国中央市の婚活推進事業などが掲載されています。事業名だけでは登録料の補助を含むかどうかは判断できないため、当サイトでは補助として扱っていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：上表の各市公式ページ・<a href={PREF_R8_URL} {...ext}>愛媛県「令和８年度愛媛県地域少子化対策重点推進事業の概要について」（2026年6月19日更新）</a>（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚新生活支援事業（{shinseikatsuTowns.length}市町）と松山市の例</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              県の「令和８年度愛媛県地域少子化対策重点推進事業の概要」で、国の交付金を活用する「結婚新生活支援事業」が掲載されている市町は次の{shinseikatsuTowns.length}市町です（当サイトが数えた値）。新婚世帯の住居費や引越費用などを補助する制度で、年齢・所得などの要件と上限額は市町ごとに異なります。この一覧は交付金を活用する事業のみのため、掲載のない市町が独自の財源で同様の制度を設けている可能性もあります。
            </p>
            <p className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-xl p-4">{shinseikatsuTowns.join("・")}</p>
            <p>例として、松山市の令和8年度の制度は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象となる婚姻</td><td className={td}>令和8年1月1日から令和9年2月28日までに婚姻届を受理された夫婦</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>年齢・所得の要件（いずれか）</td><td className={td}>夫婦ともに婚姻日に29歳以下で、令和7年中の夫婦の所得合計額が500万円未満（貸与型奨学金の返還額を控除できる）／夫婦ともに婚姻日に39歳以下で、令和8年度の住民税均等割が非課税</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>そのほかの主な要件</td><td className={td}>夫婦の両方または一方が松山市に住所があり住民票が申請住宅にある／市税の滞納がない／過去に結婚新生活支援の補助を受けていない／交付決定から1年以上市内に定住する意思／令和8年度から、夫婦ともに市が指定する講座の受講または医療機関への相談</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助額・対象経費</td><td className={td}>1世帯あたり限度額60万円。令和8年4月1日〜令和9年2月28日に支払った住宅取得費・リフォーム費・賃借費用・引越費用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請</td><td className={td}>令和8年6月10日〜令和9年3月5日（事務局必着）。郵送のみ。問合せは松山市結婚新生活支援事務局（089-954-4866）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              他の市町の補助額や要件は、当サイトでは各市町の公式ページで確認していません。結婚を予定している方は、婚姻届の受理日と支払時期が対象期間に入るかを、お住まいの市町の担当課で早めに確認するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_R8_URL} {...ext}>愛媛県「令和８年度愛媛県地域少子化対策重点推進事業の概要について」（2026年6月19日更新）</a>・<a href={MATSUYAMA_SHINSEIKATSU_URL} {...ext}>松山市「【県市連携事業】松山市結婚新生活支援事業について」（2026年9月15日更新）</a>（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">愛媛県の婚姻件数（2019年と2024年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、愛媛県と県内の主な市の婚姻件数を転記しました（2024年の婚姻件数の多い順。東温市・大洲市を含む）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>2019年 婚姻件数</th><th className={th}>2024年 婚姻件数</th><th className={th}>増減率（当サイト算出）</th><th className={th}>2024年 離婚件数</th></tr></thead>
                <tbody>
                  {marriage.map((m) => (
                    <tr key={m.area} className="border-t border-[#E5DCCF]"><td className={td}>{m.area}</td><td className={td}>{m.y2019.toLocaleString("ja-JP")}件</td><td className={td}>{m.y2024.toLocaleString("ja-JP")}件</td><td className={td}>約{pct(m.y2019, m.y2024)}%減</td><td className={td}>{m.div2024.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              愛媛県の婚姻件数は5年間で{(pref.y2019 - pref.y2024).toLocaleString("ja-JP")}件、約{prefDrop}%減少しました。2024年は松山市の{matsuyama.y2024.toLocaleString("ja-JP")}件が県全体の約{matsuyamaShare}%を占めています（いずれも当サイト算出）。減少率は市によって差があり、上の表では宇和島市・大洲市・今治市の減り方が大きくなっています。県の実施計画書でも、令和6年の婚姻件数4,104組・婚姻率3.3が参考指標として記載されています。年齢構成や人口の増減も件数に影響するため、この統計だけで減少の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2024_URL} {...ext}>厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（38愛媛県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（2024年）</a>・<a href={VITAL_2019_URL} {...ext}>同（2019年）</a>（e-Stat）・<a href={PREF_R8_PLAN_PDF} {...ext}>愛媛県 令和8年度 実施計画書（PDF）</a>（いずれも2026年12月6日確認）。増減率・構成比は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">四国の他県のセンター・民間の結婚相談所との費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>登録料</th><th className={th}>お引合せ（お見合い）の費用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>えひめ結婚支援センター「愛結び」</td><td className={td}>10,000円（2年間）</td><td className={td}>1人2,000円（オンラインは1,000円）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/kochi/" className="text-[#A08447] underline">こうち出会いサポートセンター（高知県）</Link></td><td className={td}>10,000円（2年コース）。20代・30代限定の半年コース3,000円</td><td className={td}>対面1人2,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/tokushima/" className="text-[#A08447] underline">マリッサとくしま（徳島県）</Link></td><td className={td}>10,000円（2年間）</td><td className={td}>2,000円（オンラインは無料）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/takamatsu/" className="text-[#A08447] underline">EN-MUSUかがわ（香川県）</Link></td><td className={td}>10,000円（2年間）。令和9年3月31日までの新規登録は5,000円</td><td className={td}>1人2,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td} colSpan={2}>1年で成婚退会した場合の総額 125,400円〜709,500円（中央値399,200円）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              四国4県の公的センターは、いずれも2年間10,000円を基本とする料金で、お引合せのたびに2,000円程度がかかる点も共通しています。費用だけを比べると、公的センターは民間の結婚相談所より大幅に低く抑えられます。一方で、えひめ結婚支援センターの愛結びはお相手を自分で探して申し込む仕組みで、お引合せや交際のフォローは無償ボランティアのサポーターが担います。
            </p>
            <p>
              民間の結婚相談所は費用がかかる代わりに、担当者がお相手を提案したり、交際中の相談に継続的に応じたりするところが多くあります。当サイトのデータベースには愛媛県内の結婚相談所の店舗情報を収録していないため、県内の相談所の一覧は掲載していません。自宅から活動できる相談所は<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>を、相談所の選び方は<Link href="/knowledge/how-to-choose/" className="underline">結婚相談所の選び方</Link>をご覧ください。公的センターと民間の結婚相談所を併用する方法もあります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。高知県・徳島県・香川県のセンターの料金は、当サイトの各ページで各センターの公式サイトを確認した内容です（2026年11月19日・11月22日確認）。料金は変更される場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/iwate/" className={pill}>岩手県の婚活支援（i-サポ）</Link>
            <Link href="/knowledge/sendai/" className={pill}>仙台の婚活支援（みやマリ！・仙台市）</Link>
            <Link href="/knowledge/kanazawa/" className={pill}>金沢市の婚活支援</Link>
            <Link href="/knowledge/himeji/" className={pill}>姫路市の婚活支援</Link>
            <Link href="/knowledge/kochi/" className={pill}>こうち出会いサポートセンター（高知県）</Link>
            <Link href="/knowledge/tokushima/" className={pill}>マリッサとくしま（徳島県）</Link>
            <Link href="/knowledge/takamatsu/" className={pill}>EN-MUSUかがわ（香川県・高松市）</Link>
            <Link href="/knowledge/marugame/" className={pill}>丸亀市の結婚相談所と婚活支援</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の入会から成婚までの流れ</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

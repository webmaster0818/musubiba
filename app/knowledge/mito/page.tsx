import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-11-29 確認）。
// ・市の結婚支援の全体像（県央地域9市町村の連携婚活支援事業・いばらき出会いサポートセンターの会員期間が令和6年5月1日から3年間・マリッジサポーターの紹介依頼・結婚新生活支援・iPASSの対象と交付窓口・担当 こども政策課 029-232-9176）：水戸市「結婚支援について」（2026年3月4日更新）
// ・令和8年度水戸市結婚新生活支援補助金（対象要件・講座等の受講要件・対象費用・上限60万円/30万円・申請期限 令和9年2月28日（窓口は2月26日）・申請は年度内1回・期限が前年度より1か月前倒し・継続申請・オンライン申請と入金までの目安）：水戸市「令和8年度水戸市結婚新生活支援補助金」（2026年7月21日更新）
// ・県央9市町村の婚活イベント「さとやま謎恋旅」（令和8年度第2回・2026年12月6日・対象25〜40歳・定員男女各20名・参加費 男性2,000円 女性1,000円・応募締切11月15日・委託先）：水戸市「婚活イベント『さとやま謎恋旅』」（2026年10月19日更新）
// ・iPASSの交付対象・交付方法・結婚予定カップルの窓口（県少子化対策課 029-301-3261）・北関東3県連携：水戸市「いばらき結婚応援パスポートiPASS」（2026年8月21日更新）
// ・婚姻届記念撮影コーナー（市役所1階・みとちゃんの撮影ボード）：水戸市「婚姻届提出の記念に写真をとりませんか」（2022年6月13日更新）
// ・独身証明書（本籍地の市町村で請求・手数料350円・請求場所・水曜は市民課のみ19時まで）：水戸市「独身証明書」（2025年8月5日更新）
// ・婚姻・離婚件数（令和2〜6年・窓口受付のみの件数・資料 市民課）：水戸市「令和6年版統計年報」人口（Excel）シート「7婚姻・離婚・死産」（2026年1月14日更新）
// ・水戸センターの所在地・電話・営業時間・休業日、2022年4月の拠点統合：いばらき出会いサポートセンター「各センターのご案内」
// ・入会登録料助成制度設置市町村一覧（R8.4.1現在・23市町村、水戸市は掲載なし、笠間市11,000円・小美玉市11,000円・那珂市5,000円）：同「入会登録料助成制度設置市町村一覧」
// ・水戸市での出張相談会・登録会（2026年9月26日・下入野健康増進センター）：同 トピックス（2026年7月21日）
// ・県央エリアの結婚相談会（マリッジサポーター県央地域活動協議会・2026年度の日程・会場・要予約）、パーティーの予定：同「マリッジサポーター」ページ・「2026年度 行事予定表」（PDF）
// ・結婚新生活支援の令和8年度実施市町村一覧に水戸市が掲載：茨城県「結婚・妊娠・共育ての相談機会提供・支援プログラム」（2026年8月31日更新）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY_SHIEN_URL = "https://www.city.mito.lg.jp/page/72951.html";
const CITY_SHINSEIKATSU_URL = "https://www.city.mito.lg.jp/page/102528.html";
const CITY_EVENT_URL = "https://www.city.mito.lg.jp/page/136262.html";
const CITY_IPASS_URL = "https://www.city.mito.lg.jp/page/1704.html";
const CITY_PHOTO_URL = "https://www.city.mito.lg.jp/site/shinsei/3072.html";
const CITY_DOKUSHIN_URL = "https://www.city.mito.lg.jp/page/5094.html";
const CITY_NENPO_URL = "https://www.city.mito.lg.jp/site/open-data/114681.html";
const CITY_NENPO_JINKO_XLSX = "https://www.city.mito.lg.jp/uploaded/attachment/61495.xlsx";
const PREF_SHINSEIKATSU_URL = "https://www.pref.ibaraki.jp/hokenfukushi/shotaisaku/kekonsien/kekkonshinseikatsu.html";
const IDSC_ACCESS_URL = "https://www.ibccnet.com/about/access.html";
const IDSC_SUBSIDY_URL = "https://www.ibccnet.com/city/subsidy.html";
const IDSC_SEP_TOUR_URL = "https://www.ibccnet.com/cgi-bin/topics/topics.cgi?id=280";
const IDSC_MARRIAGE_URL = "https://www.ibccnet.com/marriage/";
const IDSC_KENOU_PDF = "https://www.ibccnet.com/marriage/img/kenou_2026.pdf";

// 水戸市「令和6年版統計年報」人口「7 婚姻・離婚・死産」から転記（注：窓口受付のみの件数、資料：市民課）
const marriages = [
  { year: "令和2年（2020年）", marriage: 1330, divorce: 415 },
  { year: "令和3年（2021年）", marriage: 1317, divorce: 407 },
  { year: "令和4年（2022年）", marriage: 1194, divorce: 418 },
  { year: "令和5年（2023年）", marriage: 1157, divorce: 439 },
  { year: "令和6年（2024年）", marriage: 1199, divorce: 446 },
];

// マリッジサポーター県央地域活動協議会「2026年度 行事予定表」の結婚相談会のうち、2026年11月29日以降の回
const kenouSoudan = [
  { date: "2026年12月13日（日）", place: "茨城県総合福祉会館 4階 小研修室（A）" },
  { date: "2027年1月17日（日）", place: "茨城県総合福祉会館 4階 小研修室（A）" },
  { date: "2027年2月7日（日）", place: "茨城町文化センター" },
  { date: "2027年3月7日（日）", place: "茨城県総合福祉会館 4階 小研修室（A）" },
];

export const metadata: Metadata = {
  title: "水戸市で結婚相談所を探す方へ｜市の結婚新生活支援は最大60万円・であイバ水戸センターと県央の結婚相談会の日程",
  description:
    "水戸市の結婚支援は、新婚世帯に最大60万円を補助する結婚新生活支援補助金、県央9市町村合同の婚活イベント、県のであイバ水戸センターが中心です。市の婚姻届受付件数の推移、マリッジサポーターの結婚相談会の日程、民間との費用の違いを公式情報で整理しています。",
  alternates: { canonical: "/knowledge/mito/" },
};

const faqs = [
  {
    q: "水戸市に市営の結婚相談所はありますか？",
    a: "2026年11月29日時点で、水戸市の公式サイトの「結婚支援」の分類ページを確認しましたが、市が運営する結婚相談所は確認できませんでした。市の「結婚支援について」のページでは、県央地域9市町村が連携して行う婚活イベント、茨城県のいばらき出会いサポートセンター（であイバ）、県から委嘱されたマリッジサポーターによる相談とお相手紹介、結婚新生活支援補助金、いばらき結婚応援パスポート（iPASS）が案内されています。担当は水戸市こども政策課（029-232-9176）です。",
  },
  {
    q: "水戸市は、であイバの入会登録料を助成していますか？",
    a: "いばらき出会いサポートセンターが公表している「入会登録料助成制度設置市町村一覧」（R8.4.1現在・23市町村）に、水戸市は掲載されていません。2026年11月29日時点で、水戸市の公式サイトでも登録料の助成は確認できませんでした。県央地域では、笠間市（11,000円）・小美玉市（11,000円）・那珂市（5,000円）が助成を設けています。",
  },
  {
    q: "水戸市の結婚新生活支援補助金はいくらですか？",
    a: "令和8年度は、令和8年1月1日から令和9年2月28日までに婚姻またはいばらきパートナーシップ宣誓をした、夫婦ともに39歳以下で令和7年中の所得の合計が500万円未満の世帯などが対象です。上限は夫婦ともに29歳以下の世帯で60万円、それ以外の世帯で30万円です。対象費用は住宅取得費・リフォーム費・家賃等・引越費で、ライフデザインやプレコンセプションケアなどの講座等の受講が要件に含まれます。申請期限は令和9年2月28日（窓口は2月26日）で、今年度から申請は期間内に1回のみです。",
  },
  {
    q: "水戸市の近くで結婚の相談を受けられる場所はありますか？",
    a: "茨城県から委嘱されたボランティアのマリッジサポーターによる県央エリアの結婚相談会が、茨城県総合福祉会館と茨城町文化センターで開かれています。2026年度の予定表では、次回は2026年12月13日（日）13時〜16時（茨城県総合福祉会館4階 小研修室（A））で、要予約です。対象市町村は水戸市・笠間市・小美玉市・茨城町・大洗町・城里町とされています。日程は変更になる場合があるため、事前にご確認ください。",
  },
  {
    q: "であイバの入会に必要な独身証明書は、水戸市のどこで取れますか？",
    a: "独身証明書は本籍のある市町村に請求します。本籍が水戸市の方は、市民課・赤塚出張所・常澄出張所・内原出張所・パスポートセンター・各市民センター（三の丸・稲荷第一・内原を除く）で請求でき、手数料は1件350円です。取扱時間は平日の8時30分〜17時15分で、水曜日は市民課のみ19時まで取り扱っています。本人以外が請求する場合は委任状が必要です。",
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
  headline: "水戸市で結婚相談所を探す方へ：市の結婚新生活支援補助金、県央9市町村の婚活イベント、であイバ水戸センター、市の婚姻件数と民間の結婚相談所との比較",
  description:
    "水戸市の結婚新生活支援補助金（上限60万円・30万円）、県央地域9市町村の婚活イベント、いばらき出会いサポートセンター水戸センター、マリッジサポーターの結婚相談会の日程、水戸市の婚姻届受付件数の推移、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-11-29",
  dateModified: "2026-11-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/mito/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "水戸市の結婚相談所と婚活支援", item: "https://mu-su-bi-ba.com/knowledge/mito/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeMito() {
  const first = marriages[0];
  const last = marriages[marriages.length - 1];
  const diff = first.marriage - last.marriage;
  const diffPct = ((diff / first.marriage) * 100).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "水戸市の結婚相談所と婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          水戸市で結婚相談所を探す方へ：市の結婚新生活支援補助金、県央9市町村の婚活イベント、であイバ水戸センター、市の婚姻件数と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年11月29日（水戸市の結婚支援・補助金・統計年報、茨城県の結婚新生活支援、いばらき出会いサポートセンターの拠点・助成一覧・結婚相談会の日程は、同日に水戸市・茨城県・同センターの公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />水戸市の公的な結婚支援は、県央9市町村の婚活イベントと新婚世帯への補助、県のセンターの3本柱です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>水戸市は、結婚を機に市内で新生活を始めた世帯に、住宅取得費・家賃・引越費などを<strong>最大60万円</strong>（夫婦ともに29歳以下。それ以外は30万円）補助しています。令和8年度の申請期限は<strong>令和9年2月28日</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>出会いの場は、水戸市を含む<strong>県央地域9市町村の合同婚活イベント</strong>です。令和8年度第2回「さとやま謎恋旅」（12月6日）の応募は11月15日で締め切られています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>茨城県の「いばらき出会いサポートセンター（であイバ）」の<strong>水戸センター</strong>は水戸市三の丸の県三の丸庁舎3階にあります。水戸市は<strong>入会登録料助成の設置市町村に入っていません</strong>（R8.4.1現在）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>水戸市の窓口で受け付けた婚姻届は、令和2年の{first.marriage.toLocaleString()}件から令和6年の{last.marriage.toLocaleString()}件へ{diff}件（{diffPct}%）減っています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>担当者からお相手の紹介や交際の助言を継続して受けたい場合は、民間の結婚相談所が選択肢になります。<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">水戸市から利用できる公的な結婚支援の一覧（2026年11月29日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>水戸市の「結婚支援について」のページ（2026年3月4日更新）に掲載されている事業を中心に、当サイトが水戸市在住の方の視点で整理しました。市の担当はこども政策課 こども政策係（029-232-9176）です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>支援</th><th className={th}>実施主体</th><th className={th}>水戸市の方の利用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚活イベント</td><td className={td}>いばらき県央地域連携中枢都市圏9市町村（水戸市・笠間市・ひたちなか市・那珂市・小美玉市・茨城町・大洗町・城里町・東海村）</td><td className={td}>9市町村にゆかりのある方が対象。令和8年度第2回は2026年12月6日（応募締切済み）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会員制のお相手探し（であイバ）</td><td className={td}>いばらき出会いサポートセンター</td><td className={td}>利用可。水戸センターが市内にある。水戸市の入会登録料助成はなし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>マリッジサポーターによる相談・お相手紹介</td><td className={td}>茨城県（県が委嘱したボランティア）</td><td className={td}>県のお問い合わせフォーム、または紹介依頼書を県少子化対策課へ郵送・Fax。県央エリアの結婚相談会もあり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚新生活支援補助金</td><td className={td}>水戸市</td><td className={td}>上限60万円または30万円。令和9年2月28日まで申請可（予算到達で終了の場合あり）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>いばらき結婚応援パスポート（iPASS）</td><td className={td}>茨城県</td><td className={td}>婚姻届の提出時に市民課・各出張所で交付。結婚予定のカップルは県少子化対策課（029-301-3261）が窓口</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市のページでは、であイバの会員期間が令和6年5月1日から2年間から3年間に変更されたことも案内されています。であイバの料金・入会条件・会員の男女構成は、当サイトの<Link href="/knowledge/deaiba/" className="text-[#A08447] underline">であイバ（いばらき出会いサポートセンター）の料金と入会条件</Link>と<Link href="/knowledge/tsukuba/" className="text-[#A08447] underline">つくば市の婚活</Link>のページで整理しているため、このページでは水戸市独自の制度と、水戸市内で利用できる窓口を中心に説明します。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SHIEN_URL} {...ext}>水戸市「結婚支援について」（2026年3月4日更新）</a>・<a href={CITY_IPASS_URL} {...ext}>水戸市「いばらき結婚応援パスポートiPASS」（2026年8月21日更新）</a>・<a href={IDSC_SUBSIDY_URL} {...ext}>いばらき出会いサポートセンター「入会登録料助成制度設置市町村一覧」（R8.4.1現在）</a>（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">令和8年度水戸市結婚新生活支援補助金（上限60万円・30万円）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              水戸市は、市内で新生活を始める新婚世帯、または新たにいばらきパートナーシップの宣誓を行った方を対象に、新生活に伴う住宅取得費・住宅リフォーム費・住宅賃借費・引越費を補助しています。茨城県の令和8年度実施市町村一覧にも水戸市が掲載されています。制度の内容は次のとおりです（2026年7月21日更新の市公式ページより）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚姻等の時期</td><td className={td}>令和8年1月1日から令和9年2月28日までに婚姻またはパートナーシップの宣誓をしていること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>年齢・所得</td><td className={td}>婚姻日等の時点で夫婦等ともに39歳以下、令和7年中の夫婦等の所得の合計が500万円未満（貸与型奨学金を返済中の方は返済額を所得から控除）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座等の受講</td><td className={td}>申請年度内に、ライフデザイン支援講座・プレコンセプションケアに関する講座・医療機関への妊娠出産に関する相談・共家事共育て講座のいずれかの受講等をしていること（指定の冊子の閲覧や動画の視聴も可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>その他の主な要件</td><td className={td}>申請時に夫婦等のいずれかが申請住所に住民登録、いずれかが契約の名義人、市税の滞納がないこと。他市町村の同様の補助・水戸市移住支援金との併用は不可</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象費用</td><td className={td}>原則、令和8年4月1日から令和9年2月28日までに支払った住宅取得費・リフォーム費・住宅賃借費（賃料・共益費・敷金・礼金・仲介手数料。勤務先の住宅手当分を除く）・引越業者等への引越費</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助上限額</td><td className={td}>夫婦等ともに29歳以下の世帯 60万円、それ以外の世帯 30万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間</td><td className={td}>令和9年2月28日（日曜日）まで（窓口は令和9年2月26日（金曜日）まで）。予算が上限に達した時点で終了する場合あり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請方法</td><td className={td}>こども政策課の窓口、またはオンライン申請（申請後、原則1週間以内に必要書類を持参または郵送）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市のページでは、令和8年度から申請期間内の申請は1回のみになったこと、審査の関係で申請期限が前年度より1か月前倒しになったことが「必ず御確認ください」として示されています。オンライン申請の場合、交付決定通知は書類がそろってから約1か月後、入金は請求から約40日後が目安とされています。結婚後に住宅の契約や引越しを予定している方は、期限と書類の準備に余裕を持って、早めにこども政策課へ事前相談されることをおすすめします。
            </p>
            <p>
              令和7年度にこの補助を受け、上限額に達しなかった世帯は、令和8年度も同じ住宅に住んでいれば継続申請ができます（上限は30万円または60万円から令和7年度の交付額を差し引いた額）。対象世帯には令和8年8月頃に市から案内が送付されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SHINSEIKATSU_URL} {...ext}>水戸市「令和8年度水戸市結婚新生活支援補助金」（2026年7月21日更新）</a>・<a href={PREF_SHINSEIKATSU_URL} {...ext}>茨城県「結婚・妊娠・共育ての相談機会提供・支援プログラム」（2026年8月31日更新）</a>（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">県央地域9市町村の婚活イベント（令和8年度第2回「さとやま謎恋旅」）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              水戸市は、いばらき県央地域連携中枢都市圏の9市町村と連携して婚活支援事業を行っています。令和8年度第2回の婚活イベントの内容は次のとおりです。運営は株式会社アイリスツーリストへの委託で、申込みは同社の参加申込みフォームで受け付けていました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2026年12月6日（日曜日）。水戸駅集合は9時45分から、城里町（アツマーレ）集合は10時30分から</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象・定員</td><td className={td}>県央地域9市町村にゆかりのある25歳から40歳までの独身の男女。男女各20名</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>内容</td><td className={td}>1対1トークタイムとランチ、謎解きミッション（グループ行動）、道の駅かつらでの交流、アプリによるマッチング（カップル発表はなし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費</td><td className={td}>男性2,000円、女性1,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み</td><td className={td}>応募は2026年11月15日（日曜日）で締め切られました（応募多数の場合は抽選、結果発表は11月16日以降順次）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市のページの見出しは「参加者募集中」のままですが、本文の応募締切は11月15日で、2026年11月29日時点では申込期間を過ぎています。第1回の内容と、令和8年度中の第3回以降の予定は、2026年11月29日時点で水戸市の公式サイトで確認できませんでした。次回の案内は、市の「結婚支援」の分類ページに掲載されるのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_EVENT_URL} {...ext}>水戸市「婚活イベント『さとやま謎恋旅』」（2026年10月19日更新）</a>・<a href={CITY_SHIEN_URL} {...ext}>水戸市「結婚支援について」</a>（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">水戸市内の相談窓口：であイバ水戸センターとマリッジサポーターの結婚相談会</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              いばらき出会いサポートセンターは、2022年4月1日に県北・県西・鹿行の3センターを閉鎖し、水戸センターと県南センター（牛久市）の2か所に統合しています。水戸市の方は、市内の水戸センターで入会の本人確認面談を受けられます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>水戸センター</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所在地</td><td className={td}>〒310-0011 水戸市三の丸1-5-38（茨城県三の丸庁舎3階）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>電話</td><td className={td}>029-224-8888</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>営業時間</td><td className={td}>9:30〜18:00</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>休業日</td><td className={td}>月曜日、年末年始（12月29日〜1月3日）、夏期休業（8月13日〜16日）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              センターは市町村での出張相談会・登録会も開いており、水戸市では2026年9月26日（土）に下入野健康増進センター（水戸市下入野町1944-1）で開催されました。2026年12月と2027年1月の出張開催地に水戸市は含まれていません。入会に必要な独身証明書は本籍地の市町村で請求するもので、本籍が水戸市の方は市民課・各出張所・パスポートセンター・各市民センター（三の丸・稲荷第一・内原を除く）で取得できます（手数料1件350円、水曜日は市民課のみ19時まで）。
            </p>
            <p>
              県から委嘱されたボランティアのマリッジサポーターで構成する「マリッジサポーター県央地域活動協議会」は、県央エリアの結婚相談会を開いています（後援：いばらき出会いサポートセンター）。主な対象市町村は水戸市・笠間市・小美玉市・茨城町・大洗町・城里町で、時間はいずれも13時〜16時、要予約です。2026年11月29日以降の予定は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>日程</th><th className={th}>会場</th></tr></thead>
                <tbody>
                  {kenouSoudan.map((s) => (
                    <tr key={s.date} className="border-t border-[#E5DCCF] align-top"><td className={td}>{s.date}</td><td className={td}>{s.place}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              同協議会の2026年度行事予定表では、2026年5月から11月までに結婚相談会が7回開かれたほか、婚活パーティーが2026年8月2日（ホテルレイクビュー水戸）と11月15日（ライディングクラブウインズ）に予定され、2027年2月14日（日）にもホテルレイクビュー水戸で予定されています。予約の方法と問合せ先は、センターの「マリッジサポーター」ページと行事予定表に掲載されています。日程は変更になる場合があるため、事前にご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IDSC_ACCESS_URL} {...ext}>いばらき出会いサポートセンター「各センターのご案内」</a>・<a href={IDSC_SEP_TOUR_URL} {...ext}>トピックス「9月は3市町村で出張相談会・登録会を開催します」（2026年7月21日）</a>・<a href={IDSC_MARRIAGE_URL} {...ext}>「マリッジサポーター」</a>・<a href={IDSC_KENOU_PDF} {...ext}>マリッジサポーター県央地域活動協議会「2026年度 行事予定表」（PDF）</a>・<a href={CITY_DOKUSHIN_URL} {...ext}>水戸市「独身証明書」（2025年8月5日更新）</a>（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">水戸市の婚姻届・離婚届の受付件数の推移</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              水戸市の統計年報（令和6年版）に掲載されている婚姻・離婚の件数は次のとおりです。統計年報の注記では「窓口受付のみの件数」とされており、水戸市の窓口で受け付けた届出の件数です（水戸市民の婚姻件数とは一致しない場合があります）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>婚姻</th><th className={th}>離婚</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.year} className="border-t border-[#E5DCCF]"><td className={td}>{m.year}</td><td className={td}>{m.marriage.toLocaleString()}件</td><td className={td}>{m.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              婚姻の受付件数は、令和2年の{first.marriage.toLocaleString()}件から令和6年の{last.marriage.toLocaleString()}件へ{diff}件減りました（当サイトの計算で{diffPct}%減）。令和5年の1,157件から令和6年は1,199件にやや増えていますが、5年間を通しては減少傾向です。離婚の受付件数は415件から446件に増えています。
            </p>
            <p>
              なお、水戸市役所1階の市民課のフロアには、婚姻届を提出する方のための記念撮影コーナー（ウエディングドレス姿の市のマスコットキャラクター「みとちゃん」の撮影ボード）が設けられています。カメラやスマートフォンは各自で用意し、自撮り棒と三脚は貸し出しを受けられます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_NENPO_JINKO_XLSX} {...ext}>水戸市「令和6年版統計年報」人口（Excel）「7 婚姻・離婚・死産」</a>（資料：市民課）・<a href={CITY_NENPO_URL} {...ext}>「令和6年版統計年報」</a>（2026年1月14日更新）・<a href={CITY_PHOTO_URL} {...ext}>水戸市「婚姻届提出の記念に写真をとりませんか」</a>（いずれも2026年11月29日確認）。表の値は統計年報から当サイトで転記したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>県央9市町村の婚活イベント（令和8年度第2回）</td><td className={td}>参加費 男性2,000円・女性1,000円</td><td className={td}>1日のイベントで男女各20名と交流し、アプリでマッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>マリッジサポーターの結婚相談会（県央エリア）</td><td className={td}>行事予定表・センターのページに料金の記載なし（2026年11月29日確認）</td><td className={td}>ボランティアのサポーターが相談に応じ、お相手の紹介・お見合いまでを支援</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/deaiba/" className="text-[#A08447] underline">であイバ</Link>（水戸市在住の方）</td><td className={td}>入会登録料11,000円で3年間（水戸市の助成なし）</td><td className={td}>会員がスマートフォン等でAI紹介・検索を利用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による（担当者による紹介・助言を行う会社が多い）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用だけを比べると、水戸市の方が使える公的な支援は、民間の結婚相談所よりも大幅に低く抑えられます。一方で、県央の婚活イベントは開催回数と定員が限られ、であイバはお相手探しを会員ご自身が進める仕組みです。担当者からお相手の提案を継続して受けたい方や、交際中の相談をしたい方は、民間の結婚相談所も比べて検討するのが目安です。また、成婚後に水戸市で新生活を始める場合は、どの方法で出会ったかにかかわらず、結婚新生活支援補助金（上限60万円または30万円）の対象になるかを確認しておくと、結婚後の費用の見通しを立てやすくなります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、水戸市といばらき出会いサポートセンターの公式サイトで2026年11月29日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/tsukuba/" className={pill}>つくば市の婚活（いばらき出会いサポートセンター）</Link>
            <Link href="/knowledge/deaiba/" className={pill}>であイバの料金と入会条件</Link>
            <Link href="/knowledge/tochigi/" className={pill}>栃木県の婚活（とちぎ結婚支援センター）</Link>
            <Link href="/knowledge/kariya/" className={pill}>刈谷市の婚活支援</Link>
            <Link href="/knowledge/sasebo/" className={pill}>佐世保市の婚活支援</Link>
            <Link href="/knowledge/shimonoseki/" className={pill}>下関市の婚活支援</Link>
            <Link href="/knowledge/ueno/" className={pill}>上野・台東区の結婚相談所</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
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

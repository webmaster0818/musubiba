import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-01 確認）。
// ・丸亀市「結婚・離婚」の掲載内容（おしらせ2件：かがわ結婚応援パスポートcomete・かがわ縁結び支援センター丸亀市の出張窓口の会場変更）：丸亀市「結婚・離婚」（ページID C000005）
// ・EN-MUSUかがわの丸亀市の出張相談窓口が生涯学習センターの閉館に伴い令和7年6月7日から丸亀市市民交流活動センター マルタス（大手町二丁目4-11）に変更・開設日は毎週土曜日：丸亀市「【かがわ縁結び支援センター】丸亀市の出張窓口の会場変更」（2025年4月30日更新）
// ・婚姻届を提出したカップルに comete のチラシを渡していること：丸亀市「香川県の結婚応援に関する取り組み【comete コメテ】」（2025年10月1日更新）
// ・マルタスの特設会場の日程（2026年11月28日、12月5日・12日・19日・26日、2027年1月9日・16日・23日・30日、いずれも土曜 予約可能時間10:00〜16:00）：かがわ縁結び支援センター「特設会場のお知らせ」
// ・マッチング情報の登録・閲覧は来所予約のうえ：同「アクセス」
// ・縁結びイベント一覧（2026年12月1日時点の掲載9件）に丸亀市内を会場とするイベントがないこと：同「縁結びイベント」一覧と各イベント詳細ページを当サイトが確認
// ・入会登録料10,000円（2年）・新規登録の半額キャンペーン：/knowledge/takamatsu/ で整理済み（同センター利用規約・お知らせ 2026年10月6日）。会員814名・成婚報告248組（令和8年10月末現在）：同 お知らせ（2026年11月7日）
// ・市町の登録料補助の掲載市町（観音寺市・東かがわ市・土庄町・綾川町・琴平町・まんのう町、丸亀市の掲載なし）・新婚世帯のための補助制度に丸亀市結婚新生活支援補助金が掲載：香川県「市町の結婚支援の取組（令和8年度）」（公開日2026年5月21日）
// ・丸亀市結婚新生活支援事業補助金（令和2年度から実施・上限 29歳以下60万円／30〜39歳30万円・令和8年4月1日以降の婚姻は対象外・新規対象は令和8年1月1日〜3月31日の婚姻・講座受講等の要件ア〜エ・問合せ 政策課 0877-24-8839）：丸亀市「丸亀市結婚新生活支援事業補助金」（2026年7月1日更新）
// ・対象世帯の要件（所得500万円未満・奨学金返済額の控除・39歳以下・市内に住宅等）・対象経費（令和8年4月1日〜令和9年3月31日に支払った住宅費・引越費用）・予算額に達し次第受付終了・入金まで2週間程度：同「結婚新生活支援事業補助金チラシ」（PDF）
// ・年齢区分は夫婦ともに29歳以下で60万円・継続補助対象世帯（前年度に新規交付を受け上限に達しなかった世帯）：同「丸亀市結婚新生活支援事業補助金交付要綱」（PDF・令和8年3月27日告示第9号で改正）
// ・令和5年の婚姻件数・婚姻率・離婚件数・離婚率（丸亀市・中讃保健所管内の市町・高松市・香川県）、月別の婚姻件数、婚姻率の高率の市町：香川県「令和5年度 保健統計年報」第3表・第24表・表30（保健統計年報のページ公開日2026年3月24日）
// ・令和4年の丸亀市の婚姻件数468件・婚姻率4.3：香川県「令和4年度 保健統計年報」第24表・表30
// ・香川県の令和7年の婚姻数3,230組（概数）：香川県「香川県の令和7年の出生数は5,103人」（PDF）
// ・年齢別未婚者数・配偶関係不詳（丸亀市・香川県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBに香川県の相談所データ（data-agencies-kagawa.json）はなく、/agency/ へのリンクは掲載しない
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.marugame.lg.jp";
const CITY_KEKKON_URL = `${CITY}/life/1/1/5/`;
const CITY_VENUE_URL = `${CITY}/site/life-stage/34549.html`;
const CITY_COMETE_URL = `${CITY}/site/life-stage/38095.html`;
const CITY_SHINSEIKATSU_URL = `${CITY}/site/iju/1619.html`;
const CITY_SHINSEIKATSU_PDF = `${CITY}/uploaded/attachment/26138.pdf`;
const CITY_YOKO_PDF = `${CITY}/uploaded/attachment/26137.pdf`;
const EMS_VENUE_URL = "https://www.ems-kagawa.jp/matching/tokubetsu.php";
const EMS_ACCESS_URL = "https://www.ems-kagawa.jp/matching/info.php";
const EMS_EVENT_URL = "https://www.ems-kagawa.jp/event/";
const EMS_MEMBERS_URL = "https://www.ems-kagawa.jp/archive/?p=3525";
const PREF_SHIMACHI_URL = "https://www.pref.kagawa.lg.jp/kosodate-kyoiku/shoshika-kekkon/1022078/1004500.html";
const PREF_NENPOU_URL = "https://www.pref.kagawa.lg.jp/kenko/fukushi/1002490/1002491/1002493.html";
const PREF_NENPOU_R5_PDF = "https://www.pref.kagawa.lg.jp/_res/projects/default_project/_page_/001/002/493/r5hokentoukeinenpou.pdf";
const PREF_R7_PDF = "https://www.pref.kagawa.lg.jp/_res/projects/default_project/_page_/001/023/783/080603.pdf";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 香川県「令和5年度 保健統計年報」第3表 人口動態総覧（保健所・市町別）から転記。率は人口千対
const vital = [
  { area: "丸亀市", marriage: 452, rate: "4.2", divorce: 187, divorceRate: "1.73" },
  { area: "善通寺市", marriage: 155, rate: "5.1", divorce: 56, divorceRate: "1.84" },
  { area: "宇多津町", marriage: 90, rate: "4.8", divorce: 37, divorceRate: "1.97" },
  { area: "多度津町", marriage: 64, rate: "3.0", divorce: 33, divorceRate: "1.54" },
  { area: "坂出市", marriage: 132, rate: "2.7", divorce: 72, divorceRate: "1.48" },
  { area: "高松市", marriage: 1696, rate: "4.1", divorce: 662, divorceRate: "1.61" },
  { area: "香川県", marriage: 3296, rate: "3.6", divorce: 1424, divorceRate: "1.54" },
];

// 同 第24表 丸亀市の月別婚姻件数（令和5年・1月〜12月）
const monthly = [22, 35, 60, 31, 41, 36, 34, 59, 20, 31, 48, 35];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", mM: "65.3%", mF: "52.7%", kM: "69.2%", kF: "57.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", mM: "42.8%", mF: "30.7%", kM: "45.3%", kF: "33.2%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", mM: "31.0%", mF: "19.6%", kM: "33.4%", kF: "21.9%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", mM: "25.2%", mF: "17.3%", kM: "28.1%", kF: "18.2%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", mM: "24.0%", mF: "14.1%", kM: "24.9%", kF: "16.1%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 丸亀市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [1604, 1181, 974];
const unmarriedFemale = [1224, 800, 617];

// かがわ縁結び支援センター「特設会場のお知らせ」のマルタス会場の日程（2026年12月1日確認）
const venueDates = ["2026年12月5日（土）", "12月12日（土）", "12月19日（土）", "12月26日（土）", "2027年1月9日（土）", "1月16日（土）", "1月23日（土）", "1月30日（土）"];

export const metadata: Metadata = {
  title: "丸亀市で結婚相談所を探す方へ｜県センターのマルタス特設会場・婚姻率4.2・民間の費用比較",
  description:
    "丸亀市では、県のかがわ縁結び支援センターが市民交流活動センター マルタスで毎週土曜日に特設会場を開いています。会場の日程、市の結婚新生活支援補助金の対象、婚姻件数452件と未婚率、民間の結婚相談所との費用の違いを公式統計で整理しています。",
  alternates: { canonical: "/knowledge/marugame/" },
};

const faqs = [
  {
    q: "丸亀市に市営の結婚相談所や市主催の婚活イベントはありますか？",
    a: "2026年12月1日時点で、丸亀市公式サイトの「結婚・離婚」のページに掲載されているのは、香川県のかがわ結婚応援パスポート「comete」と、かがわ縁結び支援センター（EN-MUSUかがわ）の丸亀市の出張窓口（特設会場）の案内の2件で、市が運営する結婚相談所や市主催の婚活イベントの案内は確認できませんでした。市内で結婚相談を受けられる公的な窓口は、県のセンターがマルタスで開いている特設会場です。",
  },
  {
    q: "丸亀市のマルタスの特設会場では何ができますか？",
    a: "かがわ縁結び支援センターの縁結びマッチングは、情報の登録や閲覧を来所予約のうえで行う仕組みで、特設会場はセンター（高松市番町）以外の来所先として設けられています。丸亀市の会場は丸亀市市民交流活動センター マルタス（丸亀市大手町二丁目4-11）で、開設日は毎週土曜日、予約可能時間は10時〜16時です。2026年12月1日時点の掲載は、12月5日・12日・19日・26日、2027年1月9日・16日・23日・30日です。日程は変更されることがあるため、予約の前に公式サイトの「特設会場のお知らせ」をご確認ください。",
  },
  {
    q: "丸亀市にEN-MUSUかがわの登録料の補助はありますか？",
    a: "香川県の「市町の結婚支援の取組（令和8年度）」で縁結びマッチングの入会登録料（1万円）の2分の1を負担する市町として掲載されているのは、観音寺市・東かがわ市・土庄町・綾川町・琴平町・まんのう町で、丸亀市は掲載されていません（2026年12月1日確認）。なお、センターは令和8年10月1日〜令和9年3月31日に登録期間が始まる新規会員の登録料を半額の5,000円としています。",
  },
  {
    q: "これから結婚する場合、丸亀市の結婚新生活支援補助金は使えますか？",
    a: "丸亀市のページとチラシでは、令和8年4月1日以降に婚姻届を提出した世帯は対象外とされています。令和8年度に新規の対象となるのは、令和8年1月1日から3月31日までに婚姻届を提出し、夫婦ともに婚姻時39歳以下、夫婦の所得の合計が500万円未満などの条件を満たす世帯です。令和9年度以降に制度が設けられるかどうかは、2026年12月1日時点で確認できませんでした。最新の状況は丸亀市政策課（0877-24-8839）でご確認ください。",
  },
  {
    q: "丸亀市の婚姻件数はどのくらいですか？",
    a: "香川県の令和5年度保健統計年報によると、令和5年の丸亀市の婚姻件数は452件、婚姻率は人口千人当たり4.2で、香川県全体（3.6）を上回っています。県内17市町では直島町（5.7）・善通寺市（5.1）・宇多津町（4.8）に次ぐ4番目、8市の中では善通寺市に次ぐ2番目の高さです（当サイトが表から並べ替え）。令和4年は468件・4.3でした。",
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
  headline: "丸亀市で結婚相談所を探す方へ：県のセンターのマルタス特設会場、結婚新生活支援補助金、婚姻率と未婚率、民間の結婚相談所との比較",
  description:
    "丸亀市の結婚支援の状況、かがわ縁結び支援センターの丸亀市の特設会場（マルタス）の日程、丸亀市結婚新生活支援事業補助金、香川県の保健統計年報による婚姻件数・婚姻率、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/marugame/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "丸亀市の結婚相談所と婚活支援", item: "https://mu-su-bi-ba.com/knowledge/marugame/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeMarugame() {
  const marugame = vital[0];
  const kagawa = vital[vital.length - 1];
  const perMonth = (marugame.marriage / 12).toFixed(0);
  const maxMonth = monthly.indexOf(Math.max(...monthly)) + 1;
  const minMonth = monthly.indexOf(Math.min(...monthly)) + 1;
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "丸亀市の結婚相談所と婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          丸亀市で結婚相談所を探す方へ：県のセンターのマルタス特設会場、結婚新生活支援補助金、婚姻率と未婚率、民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月1日（丸亀市の結婚関連ページと結婚新生活支援事業補助金、かがわ縁結び支援センターの特設会場とイベント一覧、香川県の市町の結婚支援の取組と保健統計年報は、同日に各公式サイトで確認。未婚率は令和2年国勢調査から算出）</p>

        <CenterStopNotice center="kagawa" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />丸亀市内の公的な結婚相談の窓口は、県のセンターがマルタスで毎週土曜日に開く特設会場です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年12月1日時点で、<strong>丸亀市が運営する結婚相談所や市主催の婚活イベントの案内は確認できませんでした</strong>。市の「結婚・離婚」のページが案内しているのは、県の結婚支援センターの丸亀市の出張窓口と、県の新婚カップル向け優待「comete」です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>香川県のかがわ縁結び支援センター（EN-MUSUかがわ）は、<strong>丸亀市市民交流活動センター マルタス</strong>（大手町二丁目）で、2025年6月から<strong>毎週土曜日</strong>に特設会場を開いています（予約可能時間10時〜16時）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和5年の丸亀市の婚姻件数は<strong>{marugame.marriage}件</strong>、婚姻率は人口千人当たり<strong>{marugame.rate}</strong>で、香川県全体（{kagawa.rate}）を上回り、<strong>県内17市町で4番目</strong>の高さです（当サイトが県の統計表で並べ替え）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市の結婚新生活支援事業補助金（上限60万円）は、<strong>令和8年4月1日以降に婚姻届を提出した世帯は対象外</strong>です。担当者からの紹介や交際中の助言を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">丸亀市の結婚支援の現状</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでは、丸亀市公式サイトの結婚関連ページ、香川県が公表している市町の結婚支援の一覧、かがわ縁結び支援センターのイベント一覧を2026年12月1日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>確認した資料</th><th className={th}>確認できた内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>丸亀市「結婚・離婚」のページ</td><td className={td}>おしらせは「香川県の結婚応援に関する取り組み【comete コメテ】」と「【かがわ縁結び支援センター】丸亀市の出張窓口の会場変更」の2件。市が運営する結婚相談・婚活イベントの案内はなし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>香川県「市町の結婚支援の取組（令和8年度）」</td><td className={td}>丸亀市は「新婚世帯のための補助制度」に丸亀市結婚新生活支援補助金が掲載。縁結びマッチングの登録料補助や婚活イベントへの補助の掲載はなし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>かがわ縁結び支援センター「縁結びイベント」一覧</td><td className={td}>2026年12月1日時点の掲載9件（受付中・受付終了・終了を含む）に、丸亀市内を会場とするイベントはなし（会場は高松市・東かがわ市・多度津町など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              丸亀市は、婚姻届を提出したカップルに、香川県の「かがわ結婚応援パスポート comete（コメテ）」のチラシを渡しています。cometeは、結婚から3年以内の新婚カップルが協賛店で優待を受けられる県の取組です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_KEKKON_URL} {...ext}>丸亀市「結婚・離婚」</a>・<a href={CITY_COMETE_URL} {...ext}>「香川県の結婚応援に関する取り組み【comete コメテ】」（2025年10月1日更新）</a>・<a href={PREF_SHIMACHI_URL} {...ext}>香川県「市町の結婚支援の取組（令和8年度）」（2026年5月21日公開）</a>・<a href={EMS_EVENT_URL} {...ext}>かがわ縁結び支援センター「縁結びイベント」</a>（いずれも2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">丸亀市内の県センターの特設会場（マルタス）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              かがわ縁結び支援センター（EN-MUSUかがわ）は、香川県が運営する結婚支援センターで、1対1のお引合せを行う「縁結びマッチング」の入会登録料は2年間10,000円です（令和8年10月1日〜令和9年3月31日に登録期間が始まる新規会員は5,000円）。登録条件・活動のルール・会員数は、当サイトの<Link href="/knowledge/takamatsu/" className="text-[#A08447] underline">高松市の婚活（EN-MUSUかがわ）</Link>で整理していますので、ここでは丸亀市から利用する際に関係する点をまとめます。
            </p>
            <p>
              縁結びマッチングの情報の登録や閲覧は、来所予約をしたうえで行います。丸亀市の出張窓口は、生涯学習センターの閉館に伴い、令和7年（2025年）6月7日から丸亀市市民交流活動センター マルタスに移り、開設日は毎週土曜日です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>丸亀市市民交流活動センター マルタス（丸亀市大手町二丁目4-11）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>開設日・予約可能時間</td><td className={td}>毎週土曜日（丸亀市の案内）・10:00〜16:00</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年12月1日時点で掲載されている日程</td><td className={td}>{venueDates.join("・")}（2026年11月28日の回は終了）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>近隣の特設会場</td><td className={td}>中讃県民センター（善通寺市生野本町・木曜日）。12月は10日・24日、1月は14日・28日に掲載</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>センター本体</td><td className={td}>高松市番町一丁目10番35号 香川県社会福祉総合センター1階／087-862-1711</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              センターの公式サイトのお知らせでは、縁結びマッチングの会員は814名（男性514名・女性300名）、マッチングによる成婚報告は248組です（令和8年10月末現在・県全体）。市町別の会員数は公表されていないため、丸亀市在住の会員数は確認できませんでした（2026年12月1日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_VENUE_URL} {...ext}>丸亀市「【かがわ縁結び支援センター】丸亀市の出張窓口の会場変更」（2025年4月30日更新）</a>・<a href={EMS_VENUE_URL} {...ext}>かがわ縁結び支援センター「特設会場のお知らせ」</a>・<a href={EMS_ACCESS_URL} {...ext}>「アクセス」</a>・<a href={EMS_MEMBERS_URL} {...ext}>お知らせ「EN-MUSUかがわのマッチング会員数等について（10月末）」（2026年11月7日）</a>（いずれも2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">丸亀市と周辺市町の婚姻件数・婚姻率（令和5年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              香川県の「令和5年度 保健統計年報」から、丸亀市と同じ中讃保健所管内の主な市町、高松市、香川県全体の値を転記しました。率はいずれも人口千人当たりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>婚姻件数</th><th className={th}>婚姻率</th><th className={th}>離婚件数</th><th className={th}>離婚率</th></tr></thead>
                <tbody>
                  {vital.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{v.rate}</td><td className={td}>{v.divorce.toLocaleString("ja-JP")}件</td><td className={td}>{v.divorceRate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              丸亀市の婚姻件数{marugame.marriage}件は、1か月あたり約{perMonth}件に相当します（当サイト算出）。月別では{maxMonth}月の{Math.max(...monthly)}件が最も多く、{minMonth}月の{Math.min(...monthly)}件が最も少なくなっています。同じ表で県内17市町の婚姻率を当サイトが高い順に並べると、直島町（5.7）、善通寺市（5.1）、宇多津町（4.8）に次いで丸亀市（4.2）が4番目、高松市（4.1）が5番目でした。前年の令和4年は、丸亀市の婚姻件数が468件、婚姻率が4.3です。
            </p>
            <p>
              香川県全体の婚姻数は、令和5年の3,296組から令和6年は3,327組、令和7年は3,230組（概数）と推移しています。丸亀市の令和6年以降の値は、2026年12月1日時点で県の公表資料から確認できませんでした。年齢構成なども婚姻率に影響している可能性があり、この統計からは丸亀市の婚姻率が高い理由を断定できません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_NENPOU_R5_PDF} {...ext}>香川県「令和5年度 保健統計年報」第3表 人口動態総覧（保健所・市町別）・第24表 婚姻件数（届出月・保健所・市町別）・表30（PDF）</a>・<a href={PREF_NENPOU_URL} {...ext}>香川県「保健統計年報」（2026年3月24日公開）</a>・<a href={PREF_R7_PDF} {...ext}>香川県「香川県の令和7年の出生数は5,103人」（PDF）</a>（いずれも2026年12月1日確認）。順位と1か月あたりの件数は当サイトが表から算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">丸亀市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>丸亀市 男性</th><th className={th}>丸亀市 女性</th><th className={th}>香川県 男性</th><th className={th}>香川県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.mM}</td><td className={td}>{c.mF}</td><td className={td}>{c.kM}</td><td className={td}>{c.kF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。丸亀市の未婚率は、男女ともどの年代でも香川県・全国より低く、たとえば30〜34歳の女性は30.7%（香川県33.2%・全国35.2%）、25〜29歳の男性は65.3%（香川県69.2%・全国72.9%）です。
            </p>
            <p>
              未婚者の人数で見ると、丸亀市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。市内の未婚者だけで見ると男性の比率が高いため、男性の方は、県内全域の会員から相手を探せる県のセンターや、近隣市・オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月1日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">丸亀市結婚新生活支援事業補助金（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              丸亀市は、結婚に伴う新生活の住宅費や引越費用の一部を補助する「丸亀市結婚新生活支援事業」を令和2年度から実施しています。ただし、令和8年度は対象となる婚姻の時期が限られており、<strong>令和8年4月1日以降に婚姻届を提出した世帯は対象外</strong>とされています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>新規の対象となる婚姻</td><td className={td}>令和8年1月1日から令和8年3月31日までに婚姻届を提出し、受理された夫婦</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>夫婦ともに婚姻届の受理時点で39歳以下／夫婦の所得の合計が500万円未満（貸与型奨学金を返済中の場合は年間返済額を控除）／住宅が丸亀市内にあり、夫婦の双方または一方が丸亀市に住民登録して居住／夫婦ともに市が指定する講座の受講等をしていること など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助の上限（1世帯）</td><td className={td}>夫婦ともに婚姻日に29歳以下の世帯は60万円、それ以外の世帯は30万円（1,000円未満切捨て）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>令和8年4月1日〜令和9年3月31日に、婚姻を機に支払った住宅費（賃料・礼金・共益費・仲介手数料）と引越費用。勤務先からの住宅手当等は差し引き、3親等以内の親族が所有する賃貸住宅の費用は対象外</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座の受講等（夫婦ともに）</td><td className={td}>かがわ子育てステーションのライフデザイン支援講座、プレコンセプションケアの動画視聴、共家事・共育ての動画視聴、医療機関での妊娠・出産等に関する相談のいずれか</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>受付・問合せ</td><td className={td}>予算額に達し次第受付終了。交付決定から入金まで2週間程度。丸亀市市長公室政策課（市役所4階）0877-24-8839</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              交付要綱では、前年度に新規で補助を受けて上限額に達しなかった世帯は、差額を上限として翌年度も申請できるとされています。2026年12月1日時点で、令和8年度の受付状況（予算の残り）と、令和9年度以降に婚姻する世帯向けの制度が設けられるかどうかは確認できませんでした。これから結婚を予定している方は、丸亀市政策課に最新の状況をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SHINSEIKATSU_URL} {...ext}>丸亀市「丸亀市結婚新生活支援事業補助金」（2026年7月1日更新）</a>・<a href={CITY_SHINSEIKATSU_PDF} {...ext}>「結婚新生活支援事業補助金チラシ」（PDF）</a>・<a href={CITY_YOKO_PDF} {...ext}>「丸亀市結婚新生活支援事業補助金交付要綱」（PDF）</a>（いずれも2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>丸亀市からの利用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/takamatsu/" className="text-[#A08447] underline">かがわ縁結び支援センター 縁結びマッチング</Link></td><td className={td}>入会登録料10,000円／2年（令和9年3月31日までに登録期間が始まる新規会員は5,000円）＋お引合せ1回2,000円</td><td className={td}>マルタスの特設会場（毎週土曜日）で来所予約</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>市内・近隣の店舗、またはオンライン型</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、まず県のセンターが選択肢になります。丸亀市はセンターの登録料補助の対象市町には掲載されていませんが、令和9年3月31日までは新規登録料が半額です。一方で、センターではお相手探しを会員ご自身がシステムで行い、申込みは1回3人までといった上限があります。担当者による継続的なお相手の提案や、交際中の助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。なお、当サイトのデータベースには香川県内の結婚相談所の店舗情報を収録していないため、丸亀市内の相談所の一覧は掲載していません。自宅から活動できる相談所は<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。県のセンターの費用は、公式サイトの利用規約とお知らせで確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/takamatsu/" className={pill}>高松市の婚活（EN-MUSUかがわ）</Link>
            <Link href="/knowledge/tokushima/" className={pill}>マリッサとくしま（徳島県）</Link>
            <Link href="/knowledge/okayama/" className={pill}>おかやま縁むすびネット（岡山県）</Link>
            <Link href="/knowledge/kurashiki/" className={pill}>倉敷市の婚活イベント（くら婚）</Link>
            <Link href="/knowledge/kochi/" className={pill}>こうち出会いサポートセンター（高知県）</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/tahara/" className={pill}>田原市の婚活支援</Link>
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/kofu/" className={pill}>甲府市の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/yokkaichi/" className={pill}>四日市市の婚活支援</Link>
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

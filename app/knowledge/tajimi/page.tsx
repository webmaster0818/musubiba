import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-09 確認）。
// ・マリッジサポートたじみ（多治見市結婚相談所）の相談日時（毎月第2・4日曜日10時〜12時・13時〜15時／毎月第3水曜日18時〜21時）、会場（日曜：産業文化センター（新町1-23）、水曜：多治見市役所駅北庁舎（音羽町1-233））、事前予約制（相談日2日前の正午までにフォーム、電話 0572-22-1376 も可、締切後は17時15分まで電話のみ）、1人1日1枠（30分）・新規登録は連続2枠、2か月前から予約開始、会員登録フォーム、来所1回は必須、令和8年3月から新規登録・更新時に独身証明書（または戸籍抄本）が必要、担当（企画部 企画政策課 人口対策戦略室）：
//   多治見市「マリッジサポートたじみ（結婚相談所）」（ページ番号1010292・令和8年4月2日更新）https://www.city.tajimi.lg.jp/shisei/shisaku_keikaku/1007314/1010292.html
// ・独身証明書は居住地・本籍地を問わず多治見市役所（本庁舎・駅北庁舎）または各地区事務所で取得可（手数料300円・本籍地により変動あり・本人のみ）、戸籍抄本は東濃5市に本籍がある方は市役所で取得可（450円）、発行日3か月以内、おみサポ・ぎふの利用に伴う令和8年度からの確認：同ページの PDF「独身証明の確認について」（画像PDF・目視で確認）https://www.city.tajimi.lg.jp/_res/projects/default_project/_page_/001/010/292/dokushinshomei.pdf
// ・募集中の婚活イベントなし：多治見市「募集中の婚活イベント」（ページ番号1010530・令和8年10月14日更新）https://www.city.tajimi.lg.jp/shisei/shisaku_keikaku/1007314/1010530.html
// ・結婚支援の一覧ページに「ボウリング婚活参加者募集！」の見出しが残っている：多治見市「結婚支援」https://www.city.tajimi.lg.jp/shisei/shisaku_keikaku/1007314/index.html
// ・市主催「モーニング婚活」（令和8年5月16日（土）10時〜12時・GOOD DAYS COFFEE（太平町4-50）・男性20〜30代/女性年齢不問・参加料1,000円・男女各7名・抽選）、岐阜県主催「マリサポ・カフェ」（9月5日（土）10時30分〜16時・ヤマカまなびパーク 多治見市学習館5F・参加費無料・県内在住/在勤の独身男女）：
//   多治見市「募集を終了した婚活イベント」（ページ番号1007316・令和8年10月14日更新）https://www.city.tajimi.lg.jp/shisei/shisaku_keikaku/1007314/1007316.html
// ・多治見市結婚新生活支援金（2026年1月1日〜2027年3月31日の入籍・夫婦ともに39歳以下・合計所得500万円未満・市に住民票・指定講座の受講・3年以上の居住・自治会等への加入、対象経費、上限 29歳以下60万円/39歳以下30万円、2か年度の継続申請可、申請期限 令和9年2月26日、事前に企画政策課 0572-22-1376 へ連絡）：
//   多治見市「結婚新生活支援金」（ページ番号1007315・令和8年7月28日更新）https://www.city.tajimi.lg.jp/shisei/shisaku_keikaku/1007314/1007315.html
// ・県の結婚新生活支援（令和8年度の実施は県内26市町村、県の基準、一覧に多治見市・瑞浪市・土岐市あり、可児市なし）：岐阜県「結婚・妊娠・共育ての相談機会提供・支援プログラム」（2026年6月19日更新）https://www.pref.gifu.lg.jp/page/221752.html
// ・2019〜2025年の婚姻件数・離婚件数・出生数（多治見市・岐阜県）、2019年・2025年の婚姻件数と2025年の離婚件数（土岐市・可児市・瑞浪市）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（21岐阜県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年CSV）
//   2019=000031981477 / 2020=000032118500 / 2021=000032235741 / 2022=000040101494 / 2023=000040207087 / 2024=000040320349 / 2025=000040503613。減少率・割合・県内順位は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（多治見市・岐阜県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat statInfId=000032142476）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBに岐阜県の店舗は未収録（data-agencies-*.json に多治見市の所在地なし）のため、DB掲載の相談所一覧は掲載していない
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・マリッジサポートたじみの登録料・年齢などの登録条件は市のページに記載がなく、ぎふマリッジサポートセンター（konsapo.pref.gifu.lg.jp）は2026-12-09 にシステムメンテナンス中で閲覧できなかったため確認できず（本文に記載）

const CITY = "https://www.city.tajimi.lg.jp";
const KEKKON_INDEX_URL = `${CITY}/shisei/shisaku_keikaku/1007314/index.html`;
const SOUDAN_URL = `${CITY}/shisei/shisaku_keikaku/1007314/1010292.html`;
const DOKUSHIN_PDF_URL = `${CITY}/_res/projects/default_project/_page_/001/010/292/dokushinshomei.pdf`;
const EVENT_NOW_URL = `${CITY}/shisei/shisaku_keikaku/1007314/1010530.html`;
const EVENT_END_URL = `${CITY}/shisei/shisaku_keikaku/1007314/1007316.html`;
const SHINSEIKATSU_URL = `${CITY}/shisei/shisaku_keikaku/1007314/1007315.html`;
const PREF_SHINSEIKATSU_URL = "https://www.pref.gifu.lg.jp/page/221752.html";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503613";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981477";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（21岐阜県）から転記（各年・件数）
const trend = [
  { year: 2019, tajimi: 424, divorce: 150, birth: 593, gifu: 8227 },
  { year: 2020, tajimi: 369, divorce: 163, birth: 638, gifu: 7003 },
  { year: 2021, tajimi: 356, divorce: 137, birth: 621, gifu: 6589 },
  { year: 2022, tajimi: 315, divorce: 131, birth: 546, gifu: 6525 },
  { year: 2023, tajimi: 291, divorce: 140, birth: 484, gifu: 6076 },
  { year: 2024, tajimi: 322, divorce: 152, birth: 471, gifu: 6263 },
  { year: 2025, tajimi: 292, divorce: 158, birth: 431, gifu: 6051 },
];

// 同 2019年・2025年（多治見市と東濃・可茂の隣接市、岐阜県）
const area = [
  { area: "多治見市", m2019: 424, m2025: 292, divorce: 158 },
  { area: "土岐市", m2019: 186, m2025: 128, divorce: 69 },
  { area: "可児市", m2019: 419, m2025: 305, divorce: 135 },
  { area: "瑞浪市", m2019: 159, m2025: 110, divorce: 48 },
  { area: "岐阜県", m2019: 8227, m2025: 6051, divorce: 2544 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", tM: "74.7%", tF: "62.8%", gM: "73.1%", gF: "60.2%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", tM: "49.2%", tF: "35.3%", gM: "47.6%", gF: "31.5%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", tM: "36.9%", tF: "21.0%", gM: "33.7%", gF: "19.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", tM: "32.4%", tF: "18.9%", gM: "28.2%", gF: "16.0%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", tM: "26.8%", tF: "14.3%", gM: "25.5%", gF: "13.8%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 多治見市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [1652, 1188, 1015];
const unmarriedFemale = [1349, 826, 572];

export const metadata: Metadata = {
  title: "多治見市の婚活｜市の結婚相談所は月3回開設、結婚新生活支援金は最大60万円",
  description:
    "多治見市の婚活支援を公式情報で整理しています。市の結婚相談所「マリッジサポートたじみ」の開設日と予約方法、最大60万円の結婚新生活支援金の条件、市主催の婚活イベント、婚姻件数の推移と未婚率をまとめています。",
  alternates: { canonical: "/knowledge/tajimi/" },
};

const faqs = [
  {
    q: "多治見市に公的な結婚相談所はありますか？",
    a: "多治見市は「マリッジサポートたじみ（多治見市結婚相談所）」を開設しています。相談日は毎月第2・4日曜日（10時〜12時、13時〜15時、会場は産業文化センター）と毎月第3水曜日（18時〜21時、会場は多治見市役所駅北庁舎）で、事前予約制です。予約は相談日の2日前の正午までに予約フォームから行い、フォームで予約できない場合は電話（0572-22-1376）でも受け付けています（2026年12月9日確認）。",
  },
  {
    q: "マリッジサポートたじみの登録に費用はかかりますか？登録条件はありますか？",
    a: "2026年12月9日時点で、多治見市の公式ページには登録料や年齢・居住地などの登録条件の記載がなく、当サイトでは確認できませんでした。また、同日はぎふマリッジサポートセンターの公式サイトがシステムメンテナンス中で閲覧できませんでした。市のページで確認できるのは、令和8年3月から新規登録と会員登録の更新の際に独身証明書（または戸籍抄本）の提出が必要になったこと、登録には少なくとも1回の来所が必要なことです。詳しくは企画政策課（0572-22-1376）へお問い合わせください。",
  },
  {
    q: "多治見市の結婚新生活支援金はいくらですか？",
    a: "夫婦ともに29歳以下の場合は上限60万円、夫婦ともに39歳以下の場合は上限30万円です。対象は2026年1月1日から2027年3月31日までに入籍し、夫婦の合計所得金額が500万円未満で、申請年度内に市が指定する講座等のいずれかを夫婦ともに受講し、申請日から3年以上市内に住み、自治会・町内会などに加入している世帯です。申請期限は令和9年2月26日（金）で、申請前に企画政策課への連絡が必要です（2026年12月9日時点）。",
  },
  {
    q: "多治見市主催の婚活イベントは今募集していますか？",
    a: "多治見市の「募集中の婚活イベント」のページ（令和8年10月14日更新）には、2026年12月9日時点で「現在募集中のイベントはありません」と掲載されています。2026年度は、市主催の「モーニング婚活」（5月16日、参加料1,000円、男女各7名）と、岐阜県主催の「マリサポ・カフェ」（9月5日、多治見市学習館、参加費無料）が多治見市内で開かれ、いずれも終了しています。",
  },
  {
    q: "多治見市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、多治見市の婚姻件数は2019年の424件から2025年は292件となり、6年間で約31.1%減少しました（当サイト算出）。岐阜県全体の減少率（約26.4%）より大きい減り方です。2023年に291件まで減った後、2024年は322件に増え、2025年は再び292件でした。",
  },
  {
    q: "多治見市の未婚率は県や全国と比べて高いですか？",
    a: "令和2年国勢調査から配偶関係「不詳」を除いて算出すると、多治見市の未婚率は25〜49歳のすべての年代で男女とも岐阜県を上回っています。男性は35〜39歳で36.9%（岐阜県33.7%・全国34.5%）、40〜44歳で32.4%（岐阜県28.2%・全国29.1%）で、全国も上回りました。女性は25〜34歳で全国とほぼ同じ水準で、35歳以上は全国を下回っています（当サイト算出）。",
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
  headline: "多治見市で婚活をする方へ：市の結婚相談所「マリッジサポートたじみ」、結婚新生活支援金、市の婚活イベント、婚姻件数と未婚率",
  description:
    "多治見市の結婚相談所「マリッジサポートたじみ」の開設日・予約方法・独身証明書の取得方法、多治見市結婚新生活支援金の条件と補助額、市主催の婚活イベント、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-09",
  dateModified: "2026-12-23",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/tajimi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "多治見市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/tajimi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeTajimi() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const tajimiDrop = pct(first.tajimi, last.tajimi);
  const gifuDrop = pct(first.gifu, last.gifu);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "多治見市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          多治見市で婚活をする方へ：市の結婚相談所「マリッジサポートたじみ」、結婚新生活支援金、市の婚活イベント、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月23日に県のシステム停止のお知らせを追加しました。ページの内容を確認した日は2026年12月9日（多治見市の結婚相談所・婚活イベント・結婚新生活支援金のページ、岐阜県の結婚新生活支援の実施市町村一覧は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <CenterStopNotice center="gifu" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />多治見市の婚活支援は、市の結婚相談所と、新婚世帯への結婚新生活支援金が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>多治見市の結婚相談所<strong>「マリッジサポートたじみ」は、毎月第2・4日曜日（産業文化センター）と第3水曜日の夜（駅北庁舎）の月3回</strong>開設しています。事前予約制で、相談日の2日前の正午までに予約します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年1月1日から2027年3月31日までに入籍した世帯を対象に、<strong>多治見市結婚新生活支援金（夫婦ともに29歳以下は上限60万円、39歳以下は上限30万円）</strong>を受け付けています。指定講座の受講と自治会等への加入が条件に含まれる点が特徴です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市主催の婚活イベントは、<strong>2026年12月9日時点で募集中のものはありません</strong>。2026年度は5月に「モーニング婚活」（参加料1,000円）が開かれました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>多治見市の婚姻件数は2019年の<strong>{first.tajimi}件から2025年は{last.tajimi}件</strong>（約{tajimiDrop}%減）で、県全体（約{gifuDrop}%減）より減り方が大きくなっています。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">多治見市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              多治見市の公式サイトの「結婚支援」のページと、岐阜県の結婚新生活支援のページを当サイトで2026年12月9日に確認し、多治見市にお住まいの方が利用できる主な支援を次のとおり整理しました。担当はいずれも多治見市 企画部 企画政策課 人口対策戦略室（0572-22-1376）です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用・補助額</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SOUDAN_URL} {...ext}>マリッジサポートたじみ</a><br />多治見市</td><td className={td}>結婚相談員による相談と会員登録。岐阜県の「おみサポ・ぎふ」の仕組みを利用</td><td className={td}>市のページに登録料の記載なし（2026年12月9日時点で確認できず）</td><td className={td}>事前予約制。新規登録・更新時に独身証明書（または戸籍抄本）が必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHINSEIKATSU_URL} {...ext}>多治見市結婚新生活支援金</a><br />多治見市</td><td className={td}>新居の取得費・リフォーム費・家賃等・引越費用を補助</td><td className={td}>夫婦ともに29歳以下は上限60万円、39歳以下は上限30万円</td><td className={td}>2026年1月1日〜2027年3月31日の入籍、合計所得500万円未満、指定講座の受講、3年以上の居住、自治会等への加入など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={EVENT_NOW_URL} {...ext}>市主催の婚活イベント</a><br />多治見市</td><td className={td}>市内の店舗などで開く少人数の交流イベント</td><td className={td}>2026年5月の「モーニング婚活」は参加料1,000円</td><td className={td}>2026年12月9日時点で募集中のイベントなし</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              多治見市の公式サイトの「結婚・離婚」のページに掲載されているのは、婚姻届などの届出と、国民健康保険・印鑑登録などの手続きです。民間の結婚相談所の入会費用を助成する制度は、公式サイトでは確認できませんでした（2026年12月9日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KEKKON_INDEX_URL} {...ext}>多治見市「結婚支援」</a>・<a href={SOUDAN_URL} {...ext}>「マリッジサポートたじみ（結婚相談所）」（令和8年4月2日更新）</a>・<a href={SHINSEIKATSU_URL} {...ext}>「結婚新生活支援金」（令和8年7月28日更新）</a>・<a href={EVENT_NOW_URL} {...ext}>「募集中の婚活イベント」（令和8年10月14日更新）</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">マリッジサポートたじみ（多治見市結婚相談所）の開設日と予約方法</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              マリッジサポートたじみは、結婚相談員が結婚を希望する方の相談に応じる、多治見市の結婚相談所です。市の公式ページに記載されている利用方法は次のとおりです（2026年12月9日時点）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相談日時</td><td className={td}>毎月第2・4日曜日 10時〜12時、13時〜15時／毎月第3水曜日 18時〜21時</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>日曜日：産業文化センター（新町1-23。車の場合は市役所本庁舎前駐車場）／水曜日：多治見市役所駅北庁舎（音羽町1-233。車の場合は駅北庁舎地下駐車場または多治見駅立体駐車場）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>予約方法</td><td className={td}>相談日の2日前の正午までに予約フォームから予約。フォームで予約できない場合は電話（0572-22-1376）も可。フォームの締切後は、締切日の17時15分まで電話でのみ予約可能</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>予約の決まり</td><td className={td}>事前予約制で、予約なしの当日相談は不可（水曜日は予約がない場合休み）。原則1人1日1枠（30分）、新規登録の方は連続する2枠を予約。会員も相談所の利用には予約が必要。予約は2か月前から受付</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会員登録</td><td className={td}>事前に会員登録フォームから登録すると手続きがスムーズ（相談員と相談しながらの登録も可）。少なくとも1回は相談所への来所が必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>独身の確認</td><td className={td}>令和8年3月から、新規登録と会員登録の更新の際に独身証明書（または戸籍抄本）の提出が必要</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市が配布している「独身証明の確認について」によると、独身証明の確認は「おみサポ・ぎふ」をより安心して利用できるようにするためのもので、提出できない場合は新規登録や更新ができません。独身証明書は、居住地や本籍地を問わず多治見市役所（本庁舎または駅北庁舎）と各地区事務所で取得でき、手数料は300円（本籍地により変動あり）、手続きできるのは本人のみです。戸籍抄本で確認する場合は、東濃5市に本籍がある方であれば多治見市役所で取得できます（手数料450円）。相談所では、顔写真付きの身分証明書と一緒に、発行から3か月以内の独身証明書等を相談員に提示します。
            </p>
            <p>
              一方で、登録料の有無や、年齢・居住地などの登録条件は市のページに記載がなく、2026年12月9日時点で当サイトでは確認できませんでした。同日はぎふマリッジサポートセンターの公式サイトもシステムメンテナンス中で閲覧できなかったため、登録を検討している方は企画政策課（0572-22-1376）へお問い合わせください。おみサポ・ぎふの仕組みとお見合いのルールは、<Link href="/knowledge/gifu/" className="text-[#A08447] underline">岐阜県の結婚相談所（おみサポ・ぎふ）</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SOUDAN_URL} {...ext}>多治見市「マリッジサポートたじみ（結婚相談所）」（令和8年4月2日更新）</a>・<a href={DOKUSHIN_PDF_URL} {...ext}>同「独身証明の確認について」（PDF）</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">多治見市で開かれた婚活イベント（2026年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              多治見市の「募集中の婚活イベント」のページ（令和8年10月14日更新）には、2026年12月9日時点で「現在募集中のイベントはありません」と掲載されています。なお、市の「結婚支援」の一覧ページには「ボウリング婚活参加者募集！」の見出しが表示されていますが、募集中のページには該当する案内がないため、当サイトでは日程・条件を確認できませんでした。2026年度に募集を終了したイベントは次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>イベント・主催</th><th className={th}>開催日・会場</th><th className={th}>対象</th><th className={th}>参加費・定員</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>モーニング婚活<br />多治見市</td><td className={td}>2026年5月16日（土）10時〜12時<br />GOOD DAYS COFFEE（太平町4-50）</td><td className={td}>独身男性（20〜30代）、独身女性（年齢不問）</td><td className={td}>1,000円（ドリンク・デザート代）、男女各7名（応募多数の場合は抽選）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>マリサポ・カフェ<br />岐阜県</td><td className={td}>2026年9月5日（土）10時30分〜16時<br />ヤマカまなびパーク（多治見市学習館5F 学習室501）</td><td className={td}>県内在住・在勤の独身男女</td><td className={td}>無料、事前予約の各ブース20名</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              モーニング婚活は、申込フォームによる申込制で、当日は顔写真付きの身分証明書が必要でした。マリサポ・カフェでは、結婚支援コンシェルジュによる相談、プロフィール写真の撮影、プロフィールの書き方のレッスン、ライフデザインセミナーなどのほか、結婚相談所による相談コーナーと「おみサポ・ぎふ」のデモ体験が設けられていました。次回以降の開催は、市の「募集中の婚活イベント」のページで案内されます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={EVENT_NOW_URL} {...ext}>多治見市「募集中の婚活イベント」（令和8年10月14日更新）</a>・<a href={EVENT_END_URL} {...ext}>同「募集を終了した婚活イベント」（令和8年10月14日更新）</a>・<a href={KEKKON_INDEX_URL} {...ext}>同「結婚支援」</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">多治見市結婚新生活支援金の条件と補助額</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              多治見市は、これから結婚して新生活を始める世帯を対象に、新生活にかかる費用の一部を補助しています。市の公式ページに記載されている内容は次のとおりです（2026年12月9日時点）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助額</td><td className={td}>夫婦ともに29歳以下：上限60万円／夫婦ともに39歳以下：上限30万円。上限額に達するまで2か年度継続して申請可能</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象世帯</td><td className={td}>2026年1月1日〜2027年3月31日に入籍、夫婦ともに婚姻日の年齢が39歳以下、夫婦の合計所得金額が500万円未満（貸与型奨学金の返済額は控除）、夫婦の両方または一方が申請日に市に住民票がある、申請日から3年以上市内に居住する、自治会・町内会などに加入している、夫婦ともに申請年度内に指定の講座等を受講している</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>指定の講座等</td><td className={td}>乳幼児親子とのふれあい体験、ママパパスクールへの体験参加、プレコンセプションケアの動画視聴、助産師によるマタニティ相談、共育プロジェクトセミナーの動画視聴、共家事・共育チェックシートによる診断のいずれか1つ（医療機関の受診を除き無料）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>新居の取得費・リフォーム費（婚姻日から1年以内の支払い）、新居の家賃・共益費・敷金・礼金・仲介手数料（同居開始月以降）、引越業者等に支払った引越費用。申請年度の4月1日から2月26日までの支払いが対象</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期限</td><td className={td}>令和9年2月26日（金）まで。申請前に企画政策課（0572-22-1376）へ連絡が必要</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              岐阜県の一覧（2026年6月19日更新）では、令和8年度に結婚新生活支援を実施している県内の市町村は26市町村で、県の基準は世帯所得500万円未満・夫婦ともに婚姻日の年齢が39歳以下の世帯、補助上限額は夫婦ともに29歳以下の世帯が60万円、それ以外が30万円です。多治見市の補助額は県の基準と同じですが、指定講座の受講、3年以上の居住、自治会等への加入といった市独自の条件があります。近隣では瑞浪市・土岐市が一覧に掲載されており、可児市は掲載されていません（2026年12月9日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>多治見市「結婚新生活支援金」（令和8年7月28日更新）</a>・<a href={PREF_SHINSEIKATSU_URL} {...ext}>岐阜県「結婚・妊娠・共育ての相談機会提供・支援プログラム」（2026年6月19日更新）</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">多治見市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、多治見市の婚姻件数・離婚件数・出生数と、岐阜県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>多治見市 婚姻件数</th><th className={th}>多治見市 離婚件数</th><th className={th}>多治見市 出生数</th><th className={th}>岐阜県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.tajimi}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth}人</td><td className={td}>{t.gifu.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              多治見市の婚姻件数は6年間で{first.tajimi - last.tajimi}件、約{tajimiDrop}%減少し、岐阜県全体の減少率（約{gifuDrop}%）を上回りました（当サイト算出）。2023年に291件まで減った後、2024年は322件に増えましたが、2025年は再び{last.tajimi}件となっています。2025年の{last.tajimi}件は、1か月あたり約{(last.tajimi / 12).toFixed(0)}件に相当します。出生数は2019年の593人から2025年は431人に減少しました。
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
              2025年の多治見市の婚姻件数は岐阜県全体の約{((last.tajimi / last.gifu) * 100).toFixed(1)}%で、岐阜市・大垣市・各務原市・可児市・瑞穂市に次いで県内の市で6番目です（2019年は4番目。当サイト算出）。2019年からの減少率は、隣接する土岐市（約31.2%）・瑞浪市（約30.8%）と同程度で、可児市（約27.2%）より大きくなっています。婚姻件数は年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（21岐阜県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月9日確認）。減少率・割合・県内の順位・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">多治見市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>多治見市 男性</th><th className={th}>多治見市 女性</th><th className={th}>岐阜県 男性</th><th className={th}>岐阜県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.tM}</td><td className={td}>{c.tF}</td><td className={td}>{c.gM}</td><td className={td}>{c.gF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。多治見市の未婚率は、25〜49歳のすべての年代で男女とも岐阜県を上回っています。差が大きいのは男性で、35〜39歳は36.9%（岐阜県33.7%・全国34.5%）、40〜44歳は32.4%（岐阜県28.2%・全国29.1%）と、全国も上回っています。女性は25〜34歳で全国とほぼ同じ水準、35歳以上では全国を下回っています。
            </p>
            <p>
              未婚者の人数で見ると、多治見市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。国勢調査は常住地による集計のため、通勤・通学先を含めた出会いの範囲とは一致しません。また、結婚の希望の有無は国勢調査では把握されていないため、未婚者数がそのまま婚活をしている方の人数を示すものではありません。未婚者の男女比の全国的な傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口（e-Stat）</a>（2026年12月9日確認）。未婚率と人数の合計・倍率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>マリッジサポートたじみ（多治見市）</td><td className={td}>市のページに登録料の記載なし（2026年12月9日時点で確認できず）。独身証明書の手数料300円（本籍地により変動あり）</td><td className={td}>結婚相談員への相談と、おみサポ・ぎふの仕組みを利用したお相手探し（相談日は月3回・予約制）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市主催の婚活イベント（多治見市）</td><td className={td}>2026年5月の「モーニング婚活」は1,000円</td><td className={td}>少人数の交流イベント（1日限り・抽選あり）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、まず市の結婚相談所と市のイベントが選択肢になります。ただし、相談所の開設は月3回で予約が必要なこと、市のイベントは開催回数が限られ抽選があることが制約になります。平日の都合のよい時間に活動したい場合や、担当者による継続的なお相手の提案と交際中の助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。2026年12月9日時点で、多治見市には民間の結婚相談所の入会費用を助成する制度は確認できなかったため、民間を利用する場合の費用は全額自己負担となる前提で比較してください。
            </p>
            <p>
              当サイトのデータベースには、2026年12月9日時点で岐阜県内の店舗を収録していないため、多治見市内の結婚相談所の一覧は掲載していません。多治見駅からJR中央線で通える名古屋市内の相談所や、自宅から活動できるオンライン型も含めて比べる場合は、<Link href="/area/nagoya/" className="underline">名古屋・愛知の結婚相談所</Link>と<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、<a href={SOUDAN_URL} {...ext}>多治見市「マリッジサポートたじみ（結婚相談所）」</a>・<a href={DOKUSHIN_PDF_URL} {...ext}>「独身証明の確認について」</a>・<a href={EVENT_END_URL} {...ext}>「募集を終了した婚活イベント」</a>で、2026年12月9日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kisarazu/" className={pill}>木更津市の婚活支援</Link>
            <Link href="/knowledge/iwata/" className={pill}>磐田市の婚活支援</Link>
            <Link href="/knowledge/hirosaki/" className={pill}>弘前市の婚活支援</Link>
            <Link href="/knowledge/higashihiroshima/" className={pill}>東広島市の婚活支援</Link>
            <Link href="/knowledge/gifu/" className={pill}>岐阜県の結婚相談所（おみサポ・ぎふ）</Link>
            <Link href="/knowledge/ogaki/" className={pill}>大垣市の婚活支援</Link>
            <Link href="/knowledge/ichinomiya/" className={pill}>一宮市の婚活支援</Link>
            <Link href="/knowledge/okazaki/" className={pill}>岡崎市の婚活支援</Link>
            <Link href="/area/nagoya/" className={pill}>名古屋・愛知の結婚相談所</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の流れ</Link>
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

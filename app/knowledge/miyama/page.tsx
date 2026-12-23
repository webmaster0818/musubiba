import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-03 確認）。
// ・婚活イベントの目的（晩婚化・未婚の増加、農漁業や商工業の後継者不足への取組み）と過去の開催例（2025年3月2日 季節のフルーツdeクッキング婚活／2024年12月1日 みやまカフェSPONでCafe婚活／2024年8月4日 自然に囲まれてのバーベキュー婚活）、担当 企画部 企画振興課 企画・地方創生係 0944-64-1504：みやま市「みやま市の婚活イベントが専門サイト『マリピタ』に掲載されました！」（2025年7月7日更新）。リンク先の外部記事は参照していない
// ・「第3回縁活みやマッチング2025」ひなまつりランチ婚活（2026年3月1日（日）10:00〜14:30・みやまカフェSPON・30〜39歳・男女各10人・3,000円・締切2月12日・事務局℡85-8039）：『広報みやま』2026年2月号 情報ステーション（全ページPDF）
// ・「第1回縁活みやマッチング2026」ピザ＆アサイーボウルづくりクッキング婚活（2026年8月2日（日）10:00〜14:30・みやまカフェSPON集合・25〜34歳・学生不可・男女各10人・3,500円・締切7月15日）：『広報みやま』2026年7月号 情報ステーション（全ページPDF）
// ・5市町連携「もぎたてキノコdeピザ作り恋活」（大牟田市・柳川市・みやま市・大川市・大木町／2026年11月14日（土）11:30〜・大木町WAKKA・25〜42歳・男女各10人・2,000円・締切11月4日・問 県出会い・結婚応援事務局 092-733-8202）：『広報みやま』2026年10月号 情報ステーション（全ページPDF）。終了時刻15:30は大牟田市「近隣市町での出会い・結婚応援の取組」（2026年11月2日更新）
// ・有明圏域定住自立圏（大牟田市・柳川市・荒尾市・南関町・長洲町）での出会い・結婚応援の連携：みやま市「近隣市町での出会い・結婚応援の取組」（2025年11月19日更新）・大牟田市 同名ページ（2026年11月2日更新。KOIBANA の入会無料・対象も同ページ）
// ・令和8年度のみやま市婚活イベント実施業務の計画（市主催 年3回・20代〜30代・定員20人（男女各10人）・地域の飲食店やNPOへの補助 上限100千円×3件・総事業費800,000円（委託料500,000円・補助金300,000円）・事業開始 令和1年度・申込み人数109人（R6年度）→目標120人（R8年度）・満足度71%（R6年度）→目標80%）、市の婚姻件数73件・婚姻率2.10（R5年）、出生数155人・合計特殊出生率1.30（R5年）、20〜34歳の転出超過：みやま市掲載「地域少子化対策重点推進交付金 実施計画書（ライフデザイン・結婚支援重点推進事業）」（PDF・出会い・結婚サポート事業補助金のページに掲載）
// ・出会い・結婚サポート事業補助金（市内に拠点を持つ団体・参加者20歳以上の独身男女8人以上で3分の1以上が市内在住・在勤・市内実施・上限15万円・飲食費は2分の1で1人2千円上限・随時受付・予算上限で終了）：みやま市「出会い・結婚サポート事業補助金」（2026年4月1日更新）・『広報みやま』2026年6月号
// ・結婚新生活支援事業（最大60万円・婚姻届 令和8年1月1日〜令和9年3月31日・夫婦とも39歳以下・合計所得500万円未満・奨学金返済額の控除・講座の受講等・29歳以下60万円/39歳以下30万円・対象費用と支払期間・申請期限 令和9年2月26日・他制度との重複不可・担当 総合政策課 政策推進係 0944-64-1550）：みやま市「新婚世帯への支援（結婚新生活支援事業）」（2026年5月26日更新）
// ・同事業の令和8年度申請見込（新規20世帯（うち夫婦とも29歳以下15世帯）・継続13世帯）・総事業費13,000,000円・令和7年度12月までの実績11世帯・R6年度の支給率105%・認知度81%：同ページ掲載「実施計画書」（PDF）
// ・新婚世帯・子育て世帯家賃補助（婚姻届から1年以内・実質家賃負担額の1/2・月2万円上限・最長12か月・最高24万円・3年以上定住の意思・算出例・支払いは年2回）：みやま市「新婚世帯・子育て世帯家賃補助制度」（2026年4月7日更新）
// ・婚姻届を提出した家庭へ線香花火を贈呈する取り組み（令和7年4月開始）：『広報みやま』2026年1月号「みやまの令和7年を振り返る」
// ・福岡県の「令和8年度に結婚新生活支援事業を実施している市町村」にみやま市が掲載：ふく♥こい「市町村等における結婚支援の取組」
// ・八女・筑後結婚サポートセンターの入会資格（男性は八女市・筑後市・広川町に在住・在勤か移住の意思、女性は住所不問）・登録料3,000円/登録管理料10,000円：同センター「入会のご案内」
// ・2019〜2025年の婚姻件数・出生数（みやま市・福岡県）、2025年の婚姻・離婚件数（みやま市・大牟田市・柳川市・筑後市）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（40福岡県）（e-Stat・各年）。減少率は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（みやま市・福岡県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・当サイトDB（data-agencies-fukuoka.json）にみやま市内の相談所の収録はない（2026-12-03 確認）
// ・「第2回縁活みやマッチング2026」の市の告知ページ（s006/kurashi/240/20260910083000.html）は2026-12-03時点で404。内容は本文に掲載しない

const CITY = "https://www.city.miyama.lg.jp";
const MARIPITA_URL = `${CITY}/s006/kurashi/240/20250704112815.html`;
const KINRIN_URL = `${CITY}/s006/kurashi/240/20251119092136.html`;
const HOJO_URL = `${CITY}/s006/kurashi/230/20210506151716.html`;
const PLAN_EVENT_URL = `${CITY}/s006/kurashi/230/juutennsuisinnjigyou.pdf`;
const SHINSEI_URL = `${CITY}/s067/kurashi/090/030/kekkonnsinseikatu.html`;
const PLAN_SHINSEI_URL = `${CITY}/s067/kurashi/090/030/jissikeikakusyo8.pdf`;
const YACHIN_URL = `${CITY}/s067/kurashi/090/030/030/20200108131000.html`;
const KOUHOU = `${CITY}/s002/shisei/090/060/010/100`;
const KOUHOU_2601_URL = `${KOUHOU}/010/2026.1_zenpege.pdf`;
const KOUHOU_2602_URL = `${KOUHOU}/020/2026.2_zenpage.pdf`;
const KOUHOU_2606_URL = `${KOUHOU}/060/2026.6_zenpage.pdf`;
const KOUHOU_2607_URL = `${KOUHOU}/070/2026.7_zenpage.pdf`;
const KOUHOU_2610_URL = `${KOUHOU}/100/2026.10_zenpage.pdf`;
const OMUTA_KINRIN_URL = "https://www.city.omuta.lg.jp/kiji00320985/index.html";
const PREF_AREA_URL = "https://kekkon-ouen.pref.fukuoka.lg.jp/fukuoka/contents/area.php";
const KSC_NYUKAI_URL = "https://www.yamechikugo-ksc.com/nyukai/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503632";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981496";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（40福岡県）から転記（各年・件数）
const trend = [
  { year: 2019, miyama: 118, miyamaBirth: 197, fukuoka: 25777 },
  { year: 2020, miyama: 106, miyamaBirth: 197, fukuoka: 22745 },
  { year: 2021, miyama: 83, miyamaBirth: 181, fukuoka: 22009 },
  { year: 2022, miyama: 81, miyamaBirth: 162, fukuoka: 21840 },
  { year: 2023, miyama: 73, miyamaBirth: 149, fukuoka: 20549 },
  { year: 2024, miyama: 83, miyamaBirth: 142, fukuoka: 21033 },
  { year: 2025, miyama: 78, miyamaBirth: 142, fukuoka: 21221 },
];

// 同 2025年 近隣の市（件数）
const neighbors = [
  { area: "大牟田市", marriage: 287, divorce: 166 },
  { area: "柳川市", marriage: 172, divorce: 79 },
  { area: "筑後市", marriage: 172, divorce: 84 },
  { area: "みやま市", marriage: 78, divorce: 38 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", mM: "68.0%", mF: "62.1%", fM: "69.0%", fF: "62.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", mM: "53.5%", mF: "39.5%", fM: "44.2%", fF: "36.6%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", mM: "40.8%", mF: "28.8%", fM: "32.1%", fF: "25.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", mM: "33.8%", mF: "22.2%", fM: "26.9%", fF: "21.1%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", mM: "29.2%", mF: "20.9%", fM: "25.1%", fF: "19.1%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 みやま市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [374, 373, 344];
const unmarriedFemale = [378, 269, 245];

// 『広報みやま』に掲載された、みやま市が関わる婚活イベント（2025年度・2026年度）
const events = [
  {
    date: "2026年3月1日（日）10:00〜14:30",
    name: "第3回縁活みやマッチング2025「ひなまつりランチ婚活」",
    detail: "みやまカフェSPON。30〜39歳の独身で、市内在住・在勤の男性（移住を検討中の方も可）と本市に興味を持っている女性。男女各10人（多数の場合は抽選）。参加費3,000円。申込締切2月12日",
    src: "『広報みやま』2026年2月号",
  },
  {
    date: "2026年8月2日（日）10:00〜14:30",
    name: "第1回縁活みやマッチング2026「ピザ＆アサイーボウルづくりクッキング婚活」",
    detail: "みやまカフェSPON集合。25〜34歳の独身で、市内在住・在勤の男性（移住を検討中の方も可）と本市に興味を持っている女性。学生不可。男女各10人（多数の場合は抽選）。参加費3,500円。申込締切7月15日",
    src: "『広報みやま』2026年7月号",
  },
  {
    date: "2026年11月14日（土）11:30〜15:30",
    name: "5市町連携「もぎたてキノコdeピザ作り恋活」",
    detail: "大木町地域創業・交流支援センターWAKKA（大木町）。大牟田市・柳川市・みやま市・大川市・大木町の連携イベント。25〜42歳の独身者、男女各10人。参加費2,000円。申込期限11月4日。問い合わせは福岡県出会い・結婚応援事務局",
    src: "『広報みやま』2026年10月号・大牟田市「近隣市町での出会い・結婚応援の取組」",
  },
];

export const metadata: Metadata = {
  title: "みやま市の婚活｜市の婚活イベント「縁活みやマッチング」・新婚補助最大60万円・家賃補助最高24万円",
  description:
    "みやま市は婚活イベント「縁活みやマッチング」（男女各10人・参加費3,000〜3,500円）を開いています。最大60万円の結婚新生活支援、月2万円上限の新婚家賃補助、2025年の婚姻件数78件、未婚率を市の公式情報と統計で整理しています。",
  alternates: { canonical: "/knowledge/miyama/" },
};

const faqs = [
  {
    q: "みやま市は婚活イベントを開いていますか？",
    a: "開いています。市は「縁活みやマッチング」の名称で婚活イベントを行っており、『広報みやま』によると、2026年3月1日の「ひなまつりランチ婚活」（30〜39歳・参加費3,000円）、2026年8月2日の「ピザ＆アサイーボウルづくりクッキング婚活」（25〜34歳・参加費3,500円）は、いずれも男女各10人の定員で、みやまカフェSPONで開かれました。市の令和8年度の実施計画書では、20代〜30代を対象に年3回の開催を予定しています。次回の募集は、市のサイトと『広報みやま』でご確認ください（2026年12月3日確認）。",
  },
  {
    q: "みやま市に住んでいない女性も縁活みやマッチングに参加できますか？",
    a: "『広報みやま』に掲載された2回の募集では、男性は市内在住・在勤の方（移住を検討中の方も可）、女性は「本市に興味を持っている」方が対象とされており、女性の住所は条件になっていませんでした。条件は回ごとに異なる可能性があるため、各回の募集内容をご確認ください。",
  },
  {
    q: "みやま市に公的な結婚相談所（お見合いの仲介）はありますか？",
    a: "当サイトでは、2026年12月3日時点で、みやま市が運営する会員制の結婚相談・お見合い仲介の窓口を市の公式サイトで確認できませんでした。近隣では、筑後市・八女市・広川町の「八女・筑後結婚サポートセンター」が女性は住所を問わず登録できます。男性は2市1町に在住・在勤の方か、結婚後に移住する意思のある方が対象です。",
  },
  {
    q: "みやま市の結婚新生活支援はいくらもらえますか？",
    a: "婚姻日に夫婦ともに29歳以下の場合は最大60万円、夫婦ともに39歳以下の場合は最大30万円です。婚姻届を令和8年1月1日から令和9年3月31日までに提出し、みやま市に住民登録があること、直近1年間の夫婦の合計所得が500万円未満であること、夫婦ともにライフデザイン講座の受講などのいずれか1つを実施することなどが条件です。申請は令和9年2月26日までです。",
  },
  {
    q: "みやま市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、みやま市の婚姻件数は2025年が78件で、2019年の118件から約33.9%減っています（当サイト算出）。同じ期間の福岡県全体の減少率は約17.7%です。2024年は83件と前年の73件より増えており、年ごとの増減もあるため、傾向は目安としてご覧ください。",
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
  headline: "みやま市の婚活：市の婚活イベント「縁活みやマッチング」、近隣市町との連携イベント、結婚新生活支援と新婚家賃補助、婚姻件数と未婚率、民間の結婚相談所との比較",
  description:
    "みやま市の婚活イベント「縁活みやマッチング」の開催内容と参加条件、有明圏域・5市町の連携イベント、出会い・結婚サポート事業補助金、結婚新生活支援事業と新婚世帯家賃補助、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/miyama/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "みやま市の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/miyama/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeMiyama() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const miyamaDrop = (((first.miyama - last.miyama) / first.miyama) * 100).toFixed(1);
  const fukuokaDrop = (((first.fukuoka - last.fukuoka) / first.fukuoka) * 100).toFixed(1);
  const perMonth = (last.miyama / 12).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(2);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "みやま市の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          みやま市の婚活：市の婚活イベント「縁活みやマッチング」、近隣市町との連携イベント、結婚新生活支援と新婚家賃補助、婚姻件数と未婚率、民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月3日（みやま市の各ページ・実施計画書・『広報みやま』2026年1〜12月号は、同日にみやま市公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から転記・算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />みやま市は婚活イベント「縁活みやマッチング」を開き、結婚後の住まいの費用を補助しています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市の婚活イベント<strong>「縁活みやマッチング」</strong>は、『広報みやま』に掲載された直近2回とも<strong>男女各10人・参加費3,000〜3,500円</strong>で、みやまカフェSPONで開かれました。男性は市内在住・在勤の方（移住検討中も可）、女性は本市に興味を持っている方が対象でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市の令和8年度の実施計画書では、<strong>20代〜30代を対象に年3回</strong>の開催を予定しています。令和6年度の申込み人数は109人でした。大牟田市・柳川市・大川市・大木町との連携イベントもあります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、<strong>結婚新生活支援事業（最大60万円）</strong>と、要件に当てはまらない新婚世帯向けの<strong>新婚世帯家賃補助（最高24万円）</strong>があります。結婚新生活支援の申請期限は2027年（令和9年）2月26日です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>みやま市の婚姻件数は2025年が<strong>{last.miyama}件</strong>で、2019年の{first.miyama}件から<strong>約{miyamaDrop}%減少</strong>しました（福岡県全体は約{fukuokaDrop}%減・当サイト算出）。30〜34歳男性の未婚率は53.5%で、県（44.2%）より高い水準です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市が運営する会員制のお見合い仲介は、当サイトでは確認できませんでした。1対1の紹介を希望する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">みやま市の結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              みやま市は、晩婚化や未婚の増加への取組みと、農漁業や商工業の後継者不足への取組みとして、結婚を希望する男女の出会いを創出する婚活イベントを行っていると案内しています。市の公式サイトと『広報みやま』に掲載されている事業を、当サイトが2026年12月3日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>事業</th><th className={th}>内容</th><th className={th}>担当</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚活イベント（縁活みやマッチング）</td><td className={td}>1対1のトークタイムと料理体験などを組み合わせた市主催のイベント（令和8年度は年3回の計画）</td><td className={td}>企画振興課 企画・地方創生係（電話 0944-64-1504）。申込みは縁活みやマッチング事務局</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>近隣市町との連携</td><td className={td}>有明圏域定住自立圏（大牟田市・柳川市・荒尾市・南関町・長洲町）で出会い・結婚応援の取組を連携。5市町連携イベントにも参加</td><td className={td}>企画振興課 企画・地方創生係</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>出会い・結婚サポート事業補助金</td><td className={td}>市内の団体が開く出会いの場づくりなどのイベントに、事業費の一部を補助（上限15万円）</td><td className={td}>企画振興課 企画・地方創生係</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚新生活支援事業</td><td className={td}>新婚世帯の住宅購入・リフォーム・賃貸・引越しの費用を最大60万円補助</td><td className={td}>総合政策課 政策推進係（電話 0944-64-1550）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>新婚世帯・子育て世帯家賃補助</td><td className={td}>市内の民間賃貸住宅に住む新婚世帯などに、家賃の実質負担額の2分の1（月2万円上限・最長12か月）を補助</td><td className={td}>総合政策課 政策推進係</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚の記念品</td><td className={td}>婚姻届を提出した家庭へ線香花火を贈呈（令和7年4月開始と『広報みやま』2026年1月号に掲載）</td><td className={td}>―</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MARIPITA_URL} {...ext}>みやま市「みやま市の婚活イベントが専門サイト『マリピタ』に掲載されました！」（2025年7月7日更新）</a>・<a href={KINRIN_URL} {...ext}>「近隣市町での出会い・結婚応援の取組」（2025年11月19日更新）</a>・<a href={HOJO_URL} {...ext}>「出会い・結婚サポート事業補助金」（2026年4月1日更新）</a>・<a href={SHINSEI_URL} {...ext}>「新婚世帯への支援（結婚新生活支援事業）」（2026年5月26日更新）</a>・<a href={YACHIN_URL} {...ext}>「新婚世帯・子育て世帯家賃補助制度」（2026年4月7日更新）</a>・<a href={KOUHOU_2601_URL} {...ext}>『広報みやま』2026年1月号（PDF）</a>（いずれも2026年12月3日確認）。線香花火の贈呈が現在も続いているかは、市の個別ページでは確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">市の婚活イベント「縁活みやマッチング」と連携イベント（2025〜2026年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              『広報みやま』2026年1〜12月号に掲載された、みやま市が主催または参加する婚活イベントは次のとおりです。いずれも申込みの受付は終了しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>名称</th><th className={th}>会場・対象・定員・参加費</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top"><td className={td}>{e.date}</td><td className={td}>{e.name}</td><td className={td}>{e.detail}（{e.src}）</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              縁活みやマッチングの2回はいずれも、1対1のトークタイムと料理体験を組み合わせた内容です。対象年齢は2026年3月の回が30〜39歳、2026年8月の回が25〜34歳と、回によって異なります。市のページでは、これまでの開催例として、2024年8月4日のバーベキュー婚活、2024年12月1日のみやまカフェSPONでのCafe婚活、2025年3月2日の季節のフルーツdeクッキング婚活が紹介されています。
            </p>
            <p>
              市の令和8年度の実施計画書（みやま市婚活イベント実施業務）では、市主催のテーマ別交流会を年3回、20代〜30代を対象に定員20人（男女各10人）で行う計画です。このほか、地域の飲食店やNPOなどが企画する婚活イベントに上限10万円を3件補助する計画も記載されており、総事業費は800,000円です。計画書の指標では、婚活イベントの申込み人数は令和6年度が109人（令和8年度の目標120人）、参加者の満足度は令和6年度が71%（同80%）です。
            </p>
            <p>
              なお、市のサイトで告知されていた令和8年度2回目の縁活みやマッチングについては、2026年12月3日時点で告知ページが閲覧できず、当サイトでは開催内容を確認できませんでした。令和8年度は年3回の計画のため、2027年3月までにもう1回の開催が見込まれますが、日程は確認できませんでした。募集は市のサイトと『広報みやま』でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOUHOU_2602_URL} {...ext}>『広報みやま』2026年2月号（PDF）</a>・<a href={KOUHOU_2607_URL} {...ext}>同 2026年7月号（PDF）</a>・<a href={KOUHOU_2610_URL} {...ext}>同 2026年10月号（PDF）</a>の各「情報ステーション」・<a href={OMUTA_KINRIN_URL} {...ext}>大牟田市「近隣市町での出会い・結婚応援の取組」（2026年11月2日更新）</a>・<a href={MARIPITA_URL} {...ext}>みやま市「みやま市の婚活イベントが専門サイト『マリピタ』に掲載されました！」（2025年7月7日更新）</a>・<a href={PLAN_EVENT_URL} {...ext}>みやま市掲載「地域少子化対策重点推進交付金 実施計画書（ライフデザイン・結婚支援重点推進事業）」（PDF）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">近隣市町の公的な結婚支援と福岡県の事業</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              みやま市は、大牟田市・柳川市・荒尾市・南関町・長洲町と有明圏域定住自立圏を形成し、出会い・結婚応援の取組を連携して進めています。市のページは、近隣市の取組について大牟田市のページを案内しています。大牟田市のページでは、熊本県の荒尾・玉名地域結婚サポートセンター「KOIBANA」が紹介されていますが、対象は荒尾・玉名郡市に住んでいるか勤めている方、または将来移住を希望する方です（入会無料・イベント参加費などは実費）。
            </p>
            <p>
              1対1のお見合いを仲介する公的な窓口として、筑後市・八女市・広川町の「八女・筑後結婚サポートセンター」（筑後市）もあります。女性は住所を問わず登録できますが、男性は2市1町に住んでいるか勤めている方、または結婚後に2市1町へ移住する意思のある方（登録管理料10,000円が別途必要）が対象です。センターの料金や実績は、<Link href="/knowledge/chikugo/" className="text-[#A08447] underline">筑後市の婚活（八女・筑後結婚サポートセンター）</Link>で整理しています。福岡県の出会い・結婚応援事業（ふく♥こい・あかい糸めーる・個別相談）も同じページで説明しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KINRIN_URL} {...ext}>みやま市「近隣市町での出会い・結婚応援の取組」（2025年11月19日更新）</a>・<a href={OMUTA_KINRIN_URL} {...ext}>大牟田市「近隣市町での出会い・結婚応援の取組」（2026年11月2日更新）</a>・<a href={KSC_NYUKAI_URL} {...ext}>八女・筑後結婚サポートセンター「入会のご案内」</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">出会い・結婚サポート事業補助金（団体向け・上限15万円）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              みやま市は、市内に活動拠点や事務所、店舗などを持つ団体が開く婚活イベントなどに、事業費の一部を補助しています。市内の飲食店や地域の団体が開く婚活イベントには、この補助を受けたものが含まれる場合があります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象事業</td><td className={td}>異性とのコミュニケーション能力の向上、男女の出会いの場の創出、結婚へのきっかけづくりを支援する事業</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>条件</td><td className={td}>参加者が20歳以上の独身男女で総数8人以上、うち3分の1以上が市内在住または市内在勤／参加料は適正な額／市内で実施／申請年度の3月31日までに完了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助額</td><td className={td}>補助対象経費から参加料などを差し引いた額と15万円のいずれか少ない額（千円未満切捨て）。参加者の飲食費は2分の1（1人あたり上限2千円）を対象経費とする</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象外の団体</td><td className={td}>営利を目的とした結婚支援事業を営むもの、政治・宗教活動を主な目的とするものなど</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請</td><td className={td}>随時受付（予算の上限に達し次第終了）。企画振興課へ申請書類を提出</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              補助の上限額は、市の補助金のページと『広報みやま』2026年6月号では15万円ですが、令和8年度の実施計画書では、飲食店やNPOへの補助を上限10万円・3件として予算を見込んでいます。実際の補助額は企画振興課にご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HOJO_URL} {...ext}>みやま市「出会い・結婚サポート事業補助金」（2026年4月1日更新）</a>・<a href={KOUHOU_2606_URL} {...ext}>『広報みやま』2026年6月号（PDF）</a>・<a href={PLAN_EVENT_URL} {...ext}>実施計画書（ライフデザイン・結婚支援重点推進事業）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚新生活支援事業（最大60万円）と新婚世帯家賃補助（最高24万円）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>結婚新生活支援事業（令和8年度）</th><th className={th}>新婚世帯家賃補助</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助額</td><td className={td}>夫婦ともに婚姻日の年齢が29歳以下：最大60万円／39歳以下：最大30万円</td><td className={td}>実質家賃負担額（家賃から住宅手当・駐車場利用料・共益費などを除いた額）の2分の1、月2万円上限、最長12か月・最高24万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>婚姻届を令和8年1月1日〜令和9年3月31日に提出／みやま市に住民登録／直近1年間の夫婦の合計所得500万円未満（貸与型奨学金の年間返済額は控除可）／夫婦ともに講座の受講などのいずれか1つを実施</td><td className={td}>申請日に婚姻の届出から1年以内／市内の民間賃貸住宅に住み同一世帯として住民登録／3年以上定住する意思／家賃・市税の滞納がないなど</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>令和8年4月1日〜令和9年3月31日に支払った住宅の購入費、リフォーム工事費、賃貸住宅の賃料・敷金・礼金・共益費・仲介手数料（駐車場代・住宅手当分は除く）、引越費用</td><td className={td}>市内の民間賃貸住宅の家賃（市営住宅などの公的賃貸住宅、親族所有の住宅、短期賃貸住宅は対象外）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期限</td><td className={td}>令和9年（2027年）2月26日まで</td><td className={td}>補助要件の期限内（支払いは年2回・10月と4月）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              結婚新生活支援事業の「講座の受講等」は、ライフデザイン支援講座（国や自治体のライフプランニング動画の視聴、FPや金融機関の家計管理セミナーへの参加など）、プレコンセプションケアに関する講座（福岡県プレコンセプションケアセンターの動画の視聴など）、医療機関での妊娠・出産に関する相談（ブライダルチェックなど）、共家事・共育て講座のいずれか1つで、夫婦ともに実施する必要があります。市のページは、要件を満たさない方には新婚世帯家賃補助のページを案内しています。国や市のほかの補助制度と対象費用が重複する場合は併用できません。
            </p>
            <p>
              家賃補助の算出例として、市は家賃月額50,000円・住宅手当月額15,000円の場合、実質負担額35,000円の2分の1で補助月額17,000円（1,000円未満切捨て）、12か月分で204,000円と示しています。
            </p>
            <p>
              市の結婚新生活支援事業の実施計画書では、令和8年度の申請見込みを新規20世帯（うち夫婦ともに29歳以下15世帯）・継続13世帯、総事業費を13,000,000円としています。令和7年度は12月までの実績が11世帯で、年度全体の見込みは33世帯でした。令和6年度は、支給見込世帯数に対する支給実績の割合が105%です。みやま市は、福岡県の「ふく♥こい」が掲載している、令和8年度に結婚新生活支援事業を実施する市町村の一覧にも含まれています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEI_URL} {...ext}>みやま市「新婚世帯への支援（結婚新生活支援事業）」（2026年5月26日更新）</a>・<a href={PLAN_SHINSEI_URL} {...ext}>同ページ掲載「実施計画書」（PDF）</a>・<a href={YACHIN_URL} {...ext}>「新婚世帯・子育て世帯家賃補助制度」（2026年4月7日更新）</a>・<a href={PREF_AREA_URL} {...ext}>ふく♥こい「市町村等における結婚支援の取組」</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">みやま市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）の市区町村別の表から、みやま市と福岡県の婚姻件数、みやま市の出生数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>みやま市 婚姻件数</th><th className={th}>みやま市 出生数</th><th className={th}>福岡県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.miyama}件</td><td className={td}>{t.miyamaBirth}人</td><td className={td}>{t.fukuoka.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              みやま市の婚姻件数は2019年の{first.miyama}件から2025年の{last.miyama}件へ、約{miyamaDrop}%減りました。同じ期間の福岡県全体の減少率は約{fukuokaDrop}%です（いずれも当サイト算出）。2025年の{last.miyama}件は、1か月あたり約{perMonth}件に相当します。2024年は83件と前年より増えており、件数が少ないため年ごとの増減があります。減少の理由はこの統計からは断定できませんが、市の実施計画書は、20〜34歳の年代で転出超過となり、結婚・出産などを機に若い世代が市外へ流出していることを少子化の一因として挙げています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>近隣の市（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {neighbors.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage}件</td><td className={td}>{v.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（40福岡県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月3日確認）。減少率と1か月あたりの件数は当サイトが算出したものです。2023年の73件は、市の実施計画書に記載された婚姻件数（R5＝73）と一致します。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">みやま市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>みやま市 男性</th><th className={th}>みやま市 女性</th><th className={th}>福岡県 男性</th><th className={th}>福岡県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.mM}</td><td className={td}>{c.mF}</td><td className={td}>{c.fM}</td><td className={td}>{c.fF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。みやま市の25〜29歳は男女ともに福岡県とほぼ同じ水準ですが、30歳以上では男女ともに県を上回ります。特に男性は30〜34歳で53.5%（福岡県44.2%・全国47.4%）、35〜39歳で40.8%（同32.1%・34.5%）と、県との差が8ポイント以上あります。
            </p>
            <p>
              みやま市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。市内だけでお相手を探すと選択肢が限られやすいため、市のイベントに加えて、近隣市町との連携イベントや、オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月3日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>みやま市の婚活イベント（縁活みやマッチング）</td><td className={td}>1回3,000〜3,500円（2026年2月号・7月号掲載の2回）</td><td className={td}>イベントでのトークタイムとマッチング（男女各10人）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>5市町連携イベント</td><td className={td}>1回2,000円（2026年11月14日の回）</td><td className={td}>イベントでのマッチング（男女各10人）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>八女・筑後結婚サポートセンター（筑後市）</td><td className={td}>登録料3,000円/2年。結婚後に2市1町へ移住する意思がある男性は別途登録管理料10,000円</td><td className={td}>センターに来所し、スタッフと相談しながら探す（男性は在住・在勤または移住の意思が条件）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              みやま市の公的な婚活支援は、イベントでの出会いの場づくりが中心です。費用を抑えたい方は、まず市のイベントと近隣市町の連携イベントが選択肢になります。一方、市のイベントは年3回程度・各回男女各10人の定員で、対象年齢も回ごとに区切られています。対象年齢から外れる方や、1対1の紹介と交際中の助言を継続して受けたい方は、民間の結婚相談所と比較して検討するのが目安です。なお、当サイトの相談所データベースには、2026年12月3日時点でみやま市内の結婚相談所の収録はありません。福岡県内の相談所は<Link href="/area/fukuoka/" className="text-[#A08447] underline">福岡の結婚相談所</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、上記の各出典で2026年12月3日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/bungotakada/" className={pill}>豊後高田市の婚活支援</Link>
            <Link href="/knowledge/fujinomiya/" className={pill}>富士宮市の婚活支援</Link>
            <Link href="/knowledge/hokkaido/" className={pill}>北海道の婚活支援</Link>
            <Link href="/knowledge/obama/" className={pill}>小浜市の婚活支援</Link>
            <Link href="/knowledge/chikugo/" className={pill}>筑後市の婚活（八女・筑後結婚サポートセンター）</Link>
            <Link href="/area/fukuoka/" className={pill}>福岡の結婚相談所</Link>
            <Link href="/knowledge/kitakyushu/" className={pill}>北九州市の婚活支援</Link>
            <Link href="/knowledge/saga/" className={pill}>佐賀県の結婚支援</Link>
            <Link href="/knowledge/kumamoto/" className={pill}>熊本県の結婚支援（Kumarry）</Link>
            <Link href="/knowledge/nakatsu/" className={pill}>中津市の婚活支援（大分県）</Link>
            <Link href="/knowledge/imari/" className={pill}>伊万里市の婚活支援</Link>
            <Link href="/knowledge/nyuzen/" className={pill}>入善町の婚活支援</Link>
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

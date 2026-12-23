import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-03 確認）。
// ・婚活イベントは市が「OBAMAで愛実行委員会」と協力して提供、新たなイベントは同委員会のホームページ等で告知、問合せ先 子ども未来課 0770-64-6013（※2023年時点の記載）：
//   小浜市「婚活イベントについて」（2023年10月1日更新）
// ・OBAMAで愛実行委員会（有志市民により結成・小浜市から委託を受けて活動・年度内に2〜3回、20人規模のパーティーやバスツアー等・
//   神戸クルーズランチバスツアー（2026年2月開催）男性12名・女性11名 計23名・4組マッチング・事務局 小浜市移住定住交流課 0770-64-6009）：
//   同委員会「OBAMAで愛実行委員会について」。トップページのカップル数96組・成婚数13組（集計期間の記載なし）・事務局の表示：同委員会トップページ
// ・立食コン（2026年10月3日・キッチン ラグー・参加費 男性5,000円／女性3,000円（立食のみ4,000円／2,000円）・25歳以上・計30名まで・
//   市内在住在勤優先・締切9月17日→9月25日に延長）：同委員会「立食コン」（2026年8月21日掲載・終了）
// ・神戸クルーズランチバスツアー（2026年2月11日・男性8,000円／女性5,000円・定員20名）：同委員会「神戸クルーズランチバスツアー」（2026年1月13日掲載・終了）
// ・出逢える！パークフェス（2026年11月7日・敦賀駅西広場公園・福滋県境交流促進協議会主催・小浜市を含む9市町在住の20代30代・男女各50名・
//   男性3,000円／女性2,000円）：同委員会「【福滋県境交流促進協議会】出逢える！パークフェス」（2026年8月31日掲載・終了）
// ・ふく恋マッチングシステム出張登録会（2026年11月1日・小浜市咲楽館・定員3名）：同委員会「ふく恋マッチングシステム出張登録会を開催します！」（2026年10月8日掲載・終了）
// ・ふく恋の嶺南女性無料キャンペーン（2026年12月1日〜2027年3月31日・嶺南市町在住の女性で新規登録・期間中に本人確認の面談を受けた方）：
//   小浜市「嶺南市町在住の女性を対象に『ふく恋マッチングシステム登録料無料キャンペーン』を実施しています」（2026年12月1日更新）、
//   同委員会「【ふく恋】嶺南女性無料キャンペーン実施中！」（2026年12月1日掲載、通常10,000円（2年間）の記載）
// ・結婚新生活支援事業補助金（婚姻届受理 令和8年1月1日〜令和9年3月31日・夫婦とも39歳以下・所得合計500万円未満（奨学金返済額控除あり）・講座等の受講・
//   上限 夫婦とも29歳以下60万円／いずれかが30歳以上30万円・対象経費・申請期間 令和8年4月1日〜令和9年3月31日・継続補助）：
//   小浜市「結婚新生活を応援します！（結婚新生活支援事業補助金）」（2026年4月1日更新）
// ・早婚夫婦支援事業支援金（夫婦とも39歳以下かつ一方以上が29歳以下・所得合計500万円未満・いずれかが25歳以下40万円／26〜29歳30万円）：
//   小浜市「結婚新生活を応援します！（早婚夫婦支援事業支援金）」（2026年4月1日更新）・同「小浜市早婚夫婦支援事業支援金交付要綱」（PDF）
// ・両制度の組み合わせ（早婚支援金と新生活補助を併せて受けられる区分の図）：小浜市「R8対象世帯フローチャート」（PDF）
// ・令和8年度の実施計画（総事業費7,500,000円・新規12世帯（うち夫婦とも29歳以下10世帯）・継続3世帯見込・令和7年度の申請 12月までの実績1世帯・
//   認知度38%（R6年度）・地域に応援されていると感じた世帯88%（R6年度）・事業開始 令和6年度・担当 経営企画部移住定住交流課）：
//   小浜市「R8結婚新生活支援事業実施計画書」（PDF）
// ・福井県結婚相談所の相談会場（嶺南エリア6か所、小浜市内の会場は掲載なし）：ふく恋「福井県結婚相談所の一覧」嶺南エリア
// ・2019〜2025年の婚姻件数・出生数（小浜市・福井県）、2025年の婚姻件数・離婚件数（嶺南の市町）：厚生労働省「人口動態統計（確定数）」
//   中巻 総覧 第2表（18福井県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年）。減少率は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（小浜市・福井県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。
//   未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・ふく恋の料金・拠点・県の制度の詳細：当サイト /knowledge/fukui/（2026-11-22 確認）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・当サイトDBに福井県の相談所データはなく、/agency/ へのリンクは掲載しない
// ・小浜市公式サイトの「結婚・離婚」「婚活」の一覧とサイトマップに、市独自の結婚祝い金・結婚相談窓口・お見合い事業のページは見当たらなかった（2026-12-03）

const CITY = "https://www1.city.obama.fukui.jp";
const CITY_KONKATSU_URL = `${CITY}/kurashi/konkatsu/3566.html`;
const CITY_CAMPAIGN_URL = `${CITY}/purpose/kekkon/p007301.html`;
const SHINSEIKATSU_URL = `${CITY}/kurashi/p006843.html`;
const SOUKON_URL = `${CITY}/kurashi/p006844.html`;
const SOUKON_YOUKOU_URL = `${CITY}/kurashi/p006844_d/fil/R8-soukon.pdf`;
const FLOW_URL = `${CITY}/kurashi/p006843_d/fil/R8-flowchart.pdf`;
const PLAN_URL = `${CITY}/kurashi/p006843_d/fil/R8-zissikeikaku.pdf`;
const DEAI = "https://obama-deai.com";
const DEAI_TOP_URL = `${DEAI}/`;
const DEAI_ABOUT_URL = `${DEAI}/about_club`;
const DEAI_RISSHOKU_URL = `${DEAI}/798`;
const DEAI_KOBE_URL = `${DEAI}/773`;
const DEAI_PARK_URL = `${DEAI}/805`;
const DEAI_SHUTCHO_URL = `${DEAI}/819`;
const DEAI_CAMPAIGN_URL = `${DEAI}/852`;
const SOUDAN_REINAN_URL =
  "https://www.fukui-konkatsucafe.jp/projects/matrimonial_center/matrimonial_centerlist/archives/category/reinan";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503610";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981474";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（18福井県）から転記（各年・件数）
const trend = [
  { year: 2019, obama: 108, obamaBirth: 209, fukui: 3320 },
  { year: 2020, obama: 102, obamaBirth: 224, fukui: 3029 },
  { year: 2021, obama: 113, obamaBirth: 195, fukui: 2821 },
  { year: 2022, obama: 96, obamaBirth: 215, fukui: 2815 },
  { year: 2023, obama: 100, obamaBirth: 152, fukui: 2620 },
  { year: 2024, obama: 92, obamaBirth: 167, fukui: 2584 },
  { year: 2025, obama: 81, obamaBirth: 151, fukui: 2412 },
];

// 同 2025年 嶺南の市町（件数）
const neighbors = [
  { area: "敦賀市", marriage: 221, divorce: 87 },
  { area: "小浜市", marriage: 81, divorce: 31 },
  { area: "高浜町", marriage: 36, divorce: 12 },
  { area: "若狭町", marriage: 27, divorce: 15 },
  { area: "美浜町", marriage: 26, divorce: 10 },
  { area: "おおい町", marriage: 26, divorce: 9 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", oM: "69.2%", oF: "51.6%", kM: "72.0%", kF: "58.8%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", oM: "47.2%", oF: "29.6%", kM: "47.9%", kF: "32.2%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", oM: "36.6%", oF: "18.9%", kM: "33.8%", kF: "20.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", oM: "31.8%", oF: "16.8%", kM: "27.2%", kF: "15.8%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", oM: "27.2%", oF: "13.9%", kM: "24.2%", kF: "13.4%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 小浜市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [484, 308, 277];
const unmarriedFemale = [279, 174, 133];

// 小浜市「R8対象世帯フローチャート」から整理（婚姻日 令和8年1月1日〜令和9年3月31日・夫婦の所得合計500万円未満が前提）
const combos = [
  { age: "夫婦とも29歳以下で、いずれかが25歳以下", soukon: "40万円", shinsei: "上限60万円", total: "最大100万円" },
  { age: "夫婦とも29歳以下で、2人とも26〜29歳", soukon: "30万円", shinsei: "上限60万円", total: "最大90万円" },
  { age: "夫婦とも39歳以下で、一方が25歳以下・もう一方が30歳以上", soukon: "40万円", shinsei: "上限30万円", total: "最大70万円" },
  { age: "夫婦とも39歳以下で、一方が26〜29歳・もう一方が30歳以上", soukon: "30万円", shinsei: "上限30万円", total: "最大60万円" },
  { age: "夫婦とも30〜39歳", soukon: "対象外", shinsei: "上限30万円", total: "最大30万円" },
];

export const metadata: Metadata = {
  title: "小浜市の婚活｜市委託の婚活イベント・早婚支援金と新生活補助で最大100万円・ふく恋の嶺南女性無料キャンペーン",
  description:
    "小浜市の婚活支援を公式情報で整理しています。市が委託するOBAMAで愛実行委員会の婚活イベント、早婚夫婦支援金と結婚新生活支援補助金（併せて最大100万円）、嶺南在住女性のふく恋登録料無料キャンペーン、婚姻件数と未婚率を掲載しています。",
  alternates: { canonical: "/knowledge/obama/" },
};

const faqs = [
  {
    q: "小浜市の婚活イベントはどこが開催していますか？",
    a: "小浜市から委託を受けた「OBAMAで愛実行委員会」（有志市民により結成。事務局は小浜市移住定住交流課）が、年度内に2〜3回、20人規模のパーティーやバスツアーなどを企画しています。2026年は2月11日に神戸クルーズランチバスツアー、10月3日に立食コンが開催されました。新しいイベントは同委員会のホームページで告知されます（2026年12月3日確認）。",
  },
  {
    q: "小浜市に住んでいる女性は、ふく恋の登録料が無料になりますか？",
    a: "2026年12月1日から2027年3月31日まで、嶺南市町に住んでいる女性で新規に登録する方は、ふく恋マッチングシステムの利用登録料（通常10,000円・2年間）が無料になるキャンペーンが実施されています。期間中に本人確認の面談（要予約）を受けることが条件です。キャンペーンの問い合わせ先は、ふくい婚活サポートセンターと案内されています。",
  },
  {
    q: "小浜市の結婚新生活支援事業補助金と早婚夫婦支援事業支援金は併せて受けられますか？",
    a: "小浜市の「R8対象世帯フローチャート」では、条件を満たす世帯は早婚夫婦支援事業支援金（30万円または40万円）と結婚新生活支援事業補助金（上限30万円または60万円）を併せて受けられる区分が示されています。夫婦とも29歳以下でいずれかが25歳以下の場合は、40万円と上限60万円で最大100万円です（当サイトが合算）。いずれも令和8年1月1日から令和9年3月31日までに婚姻届が受理され、夫婦の所得合計が500万円未満であることなどが条件で、結婚新生活支援事業補助金には講座等の受講も必要です。",
  },
  {
    q: "小浜市内に福井県結婚相談所の相談会場はありますか？",
    a: "2026年12月3日に確認したふく恋の「福井県結婚相談所の一覧」（嶺南エリア）には、敦賀市・美浜町・若狭町・おおい町（2か所）・高浜町の6会場が掲載されており、小浜市内の会場は掲載されていませんでした。近い会場は若狭町のパレア若狭、おおい町のあみーシャン大飯などで、開催月が限られる会場があります。",
  },
  {
    q: "小浜市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、小浜市の婚姻件数は2025年が81件で、2019年の108件から25.0%減っています（当サイト算出）。同じ期間の福井県全体の減少率は約27.3%で、小浜市の減り方は県全体とほぼ同程度です。件数が少ないため年ごとの増減があり、傾向は目安としてご覧ください。",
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
  headline: "小浜市で婚活する方へ：OBAMAで愛実行委員会の婚活イベント、早婚夫婦支援金と結婚新生活支援補助金、ふく恋の嶺南女性無料キャンペーン、婚姻件数と未婚率",
  description:
    "小浜市が委託するOBAMAで愛実行委員会の婚活イベント、早婚夫婦支援事業支援金と結婚新生活支援事業補助金の条件と組み合わせ、ふく恋の嶺南女性無料キャンペーン、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/obama/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "小浜市の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/obama/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeObama() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const obamaDrop = (((first.obama - last.obama) / first.obama) * 100).toFixed(1);
  const fukuiDrop = (((first.fukui - last.fukui) / first.fukui) * 100).toFixed(1);
  const perMonth = (last.obama / 12).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "小浜市の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          小浜市で婚活する方へ：OBAMAで愛実行委員会の婚活イベント、早婚夫婦支援金と結婚新生活支援補助金、ふく恋の嶺南女性無料キャンペーン、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月3日（小浜市公式サイトの各ページと実施計画書、OBAMAで愛実行委員会のホームページ、ふく恋の福井県結婚相談所一覧は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から転記・算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />小浜市は、婚活イベントを委託団体を通じて行い、結婚後の費用を2つの制度で支援しています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>婚活イベントは、市から委託を受けた<strong>「OBAMAで愛実行委員会」</strong>が年度内に2〜3回企画しています。2026年は神戸クルーズランチバスツアー（2月11日・参加23名で4組マッチング）と立食コン（10月3日）が開催されました。2026年12月3日時点で、受付中のイベントは掲載されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の「ふく恋」は、<strong>2026年12月1日〜2027年3月31日、嶺南在住の女性の新規登録料が無料</strong>です（通常10,000円・2年間）。市内には福井県結婚相談所の相談会場がなく、最寄りは若狭町・おおい町などの会場です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、<strong>早婚夫婦支援事業支援金（30万円・40万円）</strong>と<strong>結婚新生活支援事業補助金（上限30万円・60万円）</strong>があり、市のフローチャートでは併せて受けられる区分が示されています。夫婦とも29歳以下でいずれかが25歳以下なら<strong>最大100万円</strong>です（当サイト合算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>小浜市の婚姻件数は2025年が<strong>{last.obama}件</strong>で、2019年の{first.obama}件から<strong>{obamaDrop}%減少</strong>しました（福井県全体は約{fukuiDrop}%減・当サイト算出）。35〜39歳男性の未婚率は36.6%で、県（33.8%）より高い水準です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>担当者による紹介や交際中の助言を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">小浜市の結婚支援の全体像</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              小浜市公式サイトの「婚活」「結婚・離婚」の各一覧に掲載されている事業と、市が協力する団体の取組を、当サイトが2026年12月3日に確認して次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>内容</th><th className={th}>窓口</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚活イベント</td><td className={td}>市から委託を受けたOBAMAで愛実行委員会が、パーティーやバスツアーなどを年度内に2〜3回企画</td><td className={td}>同委員会事務局（小浜市移住定住交流課内）0770-64-6009</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ふく恋（県の結婚支援センター）</td><td className={td}>県と県内全市町でつくる協議会のマッチングシステム。嶺南在住女性の登録料無料キャンペーン（2027年3月31日まで）を市が案内。2026年11月1日には市内（咲楽館）で出張登録会を開催</td><td className={td}>ふくい婚活サポートセンター 0776-89-1086</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>早婚夫婦支援事業支援金</td><td className={td}>夫婦の一方以上が29歳以下の新婚世帯に30万円または40万円</td><td className={td}>コミュニティ支援グループ 0770-64-6009</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚新生活支援事業補助金</td><td className={td}>新居の取得・リフォーム・賃借・引越しの費用に上限30万円または60万円</td><td className={td}>コミュニティ支援グループ 0770-64-6009</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              当サイトが確認した範囲では、小浜市公式サイトに、市が独自に行うお見合い事業・結婚相談窓口・結婚祝い金のページは見当たりませんでした。なお、市の「婚活イベントについて」のページ（2023年10月1日更新）には問い合わせ先として子ども未来課（0770-64-6013）が記載されていますが、OBAMAで愛実行委員会のホームページでは事務局を移住定住交流課（0770-64-6009）としています。お問い合わせの際は、委員会のホームページの連絡先をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_KONKATSU_URL} {...ext}>小浜市「婚活イベントについて」（2023年10月1日更新）</a>・<a href={DEAI_TOP_URL} {...ext}>OBAMAで愛実行委員会 トップページ</a>・<a href={DEAI_ABOUT_URL} {...ext}>「OBAMAで愛実行委員会について」</a>・<a href={DEAI_SHUTCHO_URL} {...ext}>「ふく恋マッチングシステム出張登録会を開催します！」（2026年10月8日掲載）</a>・<a href={CITY_CAMPAIGN_URL} {...ext}>小浜市「嶺南市町在住の女性を対象に『ふく恋マッチングシステム登録料無料キャンペーン』を実施しています」（2026年12月1日更新）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">OBAMAで愛実行委員会の婚活イベント</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              OBAMAで愛実行委員会は、結婚を希望する男女に出会いの場を提供することを目的に有志市民により結成された組織で、小浜市から委託を受けて活動しています。委員会のホームページには、カップル数96組・成婚数13組と表示されています（集計の対象期間は記載されていません）。2026年に同委員会のホームページで告知されたイベントは次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>日程・会場</th><th className={th}>イベント</th><th className={th}>参加費・対象</th><th className={th}>結果・状況</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年2月11日（水・祝）／神戸ハーバーランド</td><td className={td}>神戸クルーズランチバスツアー（主催：同委員会）</td><td className={td}>男性8,000円・女性5,000円／独身の方・定員20名</td><td className={td}>男性12名・女性11名の計23名が参加し、4組がマッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年10月3日（土）／キッチン ラグー（小浜市竜前）</td><td className={td}>立食コン（希望者には事前の眉スタイリング）（主催：同委員会）</td><td className={td}>男性5,000円（立食のみ4,000円）・女性3,000円（同2,000円）／25歳以上・計30名まで、小浜市在住・在勤の方を優先</td><td className={td}>終了。結果は掲載されていません</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年11月7日（土）／敦賀駅西広場公園</td><td className={td}>出逢える！パークフェス（主催：福滋県境交流促進協議会）</td><td className={td}>男性3,000円・女性2,000円／敦賀市・長浜市・米原市・高島市・小浜市・美浜町・高浜町・おおい町・若狭町在住の20代・30代の独身男女、男女各50名</td><td className={td}>終了。結果は掲載されていません</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              委員会のホームページのお知らせ一覧では、2026年12月3日時点で、上記の3件はいずれも「終了しました」と表示されており、受付中のイベントは掲載されていません。次回のイベントは同委員会のホームページで告知される予定です。委員会は、イベントをきっかけに交際・結婚した方に、事業の効果検証のため事務局へ連絡するよう呼びかけています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={DEAI_ABOUT_URL} {...ext}>OBAMAで愛実行委員会「OBAMAで愛実行委員会について」</a>・<a href={DEAI_TOP_URL} {...ext}>同 トップページ</a>・<a href={DEAI_KOBE_URL} {...ext}>「神戸クルーズランチバスツアー」（2026年1月13日掲載）</a>・<a href={DEAI_RISSHOKU_URL} {...ext}>「立食コン」（2026年8月21日掲載）</a>・<a href={DEAI_PARK_URL} {...ext}>「【福滋県境交流促進協議会】出逢える！パークフェス」（2026年8月31日掲載）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ふく恋の嶺南女性無料キャンペーンと県の相談窓口</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>期間</td><td className={td}>2026年12月1日（火）〜2027年3月31日（水）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>嶺南市町に在住の女性で、新規登録の方（期間中に本人確認の面談（要予約）を受けた方）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>内容</td><td className={td}>ふく恋マッチングシステムの新規利用登録料（通常10,000円・2年間）が無料</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ先</td><td className={td}>ふくい婚活サポートセンター（市のページでは、キャンペーンの問い合わせはセンターへと案内）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              男性や、すでに登録している方はこのキャンペーンの対象ではありません。ふく恋の通常の料金・入会条件・必要書類、嶺南サテライト（若狭町）の開所日、県内の市町の登録料助成は、当サイトの<Link href="/knowledge/fukui/" className="text-[#A08447] underline">福井県の結婚支援（ふく恋・福井県結婚相談所）</Link>で整理しています。当サイトが確認した範囲では、小浜市が独自にふく恋の登録料を助成する制度のページは見当たりませんでした。
            </p>
            <p>
              福井県婦人福祉協議会が運営する福井県結婚相談所（登録料1,000円・成婚時4,000円）の嶺南エリアの相談会場は、敦賀市福祉総合センターあいあいプラザ、美浜町保健福祉センターはあとぴあ、若狭町パレア若狭、おおい町のあみーシャン大飯とあっとほ～むいきいき館、高浜町老人憩いの家 瑞祥苑の6か所で、小浜市内の会場は掲載されていません（2026年12月3日確認）。若狭町・おおい町・高浜町・美浜町の会場は奇数月または偶数月の第2土曜日のみの開催です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_CAMPAIGN_URL} {...ext}>小浜市「嶺南市町在住の女性を対象に『ふく恋マッチングシステム登録料無料キャンペーン』を実施しています」（2026年12月1日更新）</a>・<a href={DEAI_CAMPAIGN_URL} {...ext}>OBAMAで愛実行委員会「【ふく恋】嶺南女性無料キャンペーン実施中！」（2026年12月1日掲載）</a>・<a href={SOUDAN_REINAN_URL} {...ext}>ふく恋「福井県結婚相談所の一覧」嶺南エリア</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">早婚夫婦支援事業支援金と結婚新生活支援事業補助金（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>早婚夫婦支援事業支援金</th><th className={th}>結婚新生活支援事業補助金</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>金額</td><td className={td}>婚姻日に夫婦の両方またはいずれかが25歳以下：40万円／26〜29歳：30万円</td><td className={td}>夫婦とも婚姻日の年齢が29歳以下：上限60万円／いずれかが30歳以上：上限30万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚姻届の受理日</td><td className={td} colSpan={2}>令和8年1月1日〜令和9年3月31日</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>年齢</td><td className={td}>夫婦とも39歳以下で、両方またはいずれかが29歳以下</td><td className={td}>夫婦とも39歳以下</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所得</td><td className={td} colSpan={2}>夫婦の所得の合計が500万円未満（貸与型奨学金を返済中の場合は年間返済額を控除）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座等の受講</td><td className={td}>要件に記載なし</td><td className={td}>申請時に夫婦とも、ライフデザイン支援講座・プレコンセプションケアに関する講座・医療機関への妊娠出産の相談・共家事共育て講座のいずれかを受講・実施</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>経費の定めなし（定額の支援金）</td><td className={td}>住宅の購入費（土地代・ローン手数料等を除く）、リフォーム費用、賃料・敷金・礼金・共益費・仲介手数料、引越業者への支払い（令和8年4月1日〜令和9年3月31日に支払ったもの）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間</td><td className={td} colSpan={2}>令和8年4月1日〜令和9年3月31日</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              両制度とも、申請時に夫婦の双方または一方の住民票の住所が申請に係る住宅の住所であること、夫婦とも市税を滞納していないこと、過去に同じ趣旨の支援を受けていないこと（他の自治体での交付を含む）などが要件です。結婚新生活支援事業補助金は、婚姻を機として婚姻日から1年以内に取得・リフォームした住宅に限られ、前年度に交付決定を受けて上限額に達しなかった世帯は継続補助の対象になります。
            </p>
            <p>
              市の「R8対象世帯フローチャート」では、年齢の区分ごとに受けられる支援が次のように示されています（金額の合計は当サイトが算出）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚姻日の年齢</th><th className={th}>早婚支援金</th><th className={th}>新生活補助</th><th className={th}>合計</th></tr></thead>
                <tbody>
                  {combos.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF] align-top"><td className={td}>{c.age}</td><td className={td}>{c.soukon}</td><td className={td}>{c.shinsei}</td><td className={td}>{c.total}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              新生活補助の金額は上限額で、実際の補助額は対象経費の額によります。また新生活補助は講座等の受講が必要なため、受講していない場合は早婚支援金のみとなります。市の令和8年度の実施計画書では、結婚新生活支援事業の総事業費を7,500,000円とし、新規12世帯（うち夫婦とも29歳以下10世帯）・継続3世帯の申請を見込んでいます。同計画書によると、令和6年度のアンケートで本事業の認知度は38%で、市は令和12年度に80%とする目標を掲げています。詳しい手続きは、各制度の交付要綱をご覧になるか、市の担当窓口にお問い合わせください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>小浜市「結婚新生活を応援します！（結婚新生活支援事業補助金）」（2026年4月1日更新）</a>・<a href={SOUKON_URL} {...ext}>「結婚新生活を応援します！（早婚夫婦支援事業支援金）」（2026年4月1日更新）</a>・<a href={SOUKON_YOUKOU_URL} {...ext}>「小浜市早婚夫婦支援事業支援金交付要綱」（PDF）</a>・<a href={FLOW_URL} {...ext}>「R8対象世帯フローチャート」（PDF）</a>・<a href={PLAN_URL} {...ext}>「R8結婚新生活支援事業実施計画書」（PDF）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">小浜市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）の市区町村別の表から、小浜市と福井県の婚姻件数、小浜市の出生数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>小浜市 婚姻件数</th><th className={th}>小浜市 出生数</th><th className={th}>福井県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.obama}件</td><td className={td}>{t.obamaBirth}人</td><td className={td}>{t.fukui.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              小浜市の婚姻件数は2019年の{first.obama}件から2025年の{last.obama}件へ、{obamaDrop}%減りました。同じ期間の福井県全体の減少率は約{fukuiDrop}%です（いずれも当サイト算出）。2025年の{last.obama}件は、1か月あたり約{perMonth}件に相当します。2021年は113件と前年より増えるなど年ごとの増減があり、減少の理由もこの統計からは断定できません。出生数は2022年の215人から2023年に152人へ減り、2025年は151人でした。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>嶺南の市町（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {neighbors.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage}件</td><td className={td}>{v.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（18福井県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月3日確認）。減少率と1か月あたりの件数は当サイトが算出したものです。人口千人当たりの婚姻率は掲載していません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">小浜市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>小浜市 男性</th><th className={th}>小浜市 女性</th><th className={th}>福井県 男性</th><th className={th}>福井県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.oM}</td><td className={td}>{c.oF}</td><td className={td}>{c.kM}</td><td className={td}>{c.kF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。小浜市の20代後半から30代前半の未婚率は、男女とも福井県・全国を下回っています（25〜29歳女性で51.6%、県58.8%・全国62.4%）。一方で男性は35〜39歳で36.6%、40〜44歳で31.8%と、福井県（33.8%・27.2%）・全国（34.5%・29.1%）を上回っています。
            </p>
            <p>
              小浜市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。同じ年代の人口そのものも男性が多くなっています（25〜29歳で男性746人・女性560人）。市内だけでお相手を探すと選択肢が限られやすいため、市の委託イベントに加えて、嶺南の市町を対象とした広域のイベントやふく恋、オンラインで活動できる結婚相談所も含めて検討するのが目安です。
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
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>OBAMAで愛実行委員会のイベント</td><td className={td}>1回あたり男性4,000〜8,000円・女性2,000〜5,000円（2026年の実績）</td><td className={td}>パーティー・バスツアーなどで直接会って交流</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ふく恋（県の結婚支援センター）</td><td className={td}>利用登録料10,000円（2年間）。2027年3月31日までは嶺南在住女性の新規登録が無料</td><td className={td}>マッチングシステムでの検索とAIの紹介</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>福井県結婚相談所</td><td className={td}>登録料1,000円、結婚成立時に1組4,000円</td><td className={td}>相談会場で登録票を見て相手を選ぶ（小浜市内に会場なし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              小浜市にお住まいの方は、費用を抑えるならまず市の委託イベントとふく恋が選択肢になります。特に嶺南在住の女性は、2027年3月31日までに本人確認の面談を受ければふく恋に無料で登録できます。担当者との継続的な面談や交際中の細かな助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。小浜市から通いやすい京都府の結婚相談所は<Link href="/area/kyoto/" className="text-[#A08447] underline">京都の結婚相談所</Link>で、オンラインで活動できる結婚相談所は<Link href="/compare/online/" className="text-[#A08447] underline">オンライン型の結婚相談所</Link>で整理しています。なお、当サイトの相談所データベースには、2026年12月3日時点で福井県内の結婚相談所の収録はありません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。ふく恋と福井県結婚相談所の料金は、当サイトの<Link href="/knowledge/fukui/" className="underline">福井県の結婚支援</Link>（2026年11月22日確認）とキャンペーンの告知（2026年12月3日確認）によります。イベントの参加費は上記のOBAMAで愛実行委員会の各告知ページによります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/bungotakada/" className={pill}>豊後高田市の婚活支援</Link>
            <Link href="/knowledge/fujinomiya/" className={pill}>富士宮市の婚活支援</Link>
            <Link href="/knowledge/hokkaido/" className={pill}>北海道の婚活支援</Link>
            <Link href="/knowledge/miyama/" className={pill}>みやま市の婚活支援</Link>
            <Link href="/knowledge/fukui/" className={pill}>福井県の結婚支援（ふく恋）</Link>
            <Link href="/knowledge/shiga/" className={pill}>しが結（滋賀県）</Link>
            <Link href="/knowledge/ishikawa/" className={pill}>石川県の結婚支援</Link>
            <Link href="/knowledge/toyama/" className={pill}>富山県の結婚支援（adoor）</Link>
            <Link href="/knowledge/nyuzen/" className={pill}>入善町の婚活支援</Link>
            <Link href="/knowledge/kaga/" className={pill}>加賀市の婚活支援</Link>
            <Link href="/knowledge/fukuchiyama/" className={pill}>福知山市の婚活支援</Link>
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/tekireiki/" className={pill}>結婚適齢期と未婚率</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
            <Link href="/compare/online/" className={pill}>オンライン型の結婚相談所</Link>
            <Link href="/area/kyoto/" className={pill}>京都の結婚相談所</Link>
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

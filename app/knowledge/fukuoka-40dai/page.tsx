import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記・集計（2026-12-25 確認）。計算は /tmp/kw1225e-mu/fukuoka-40dai/ の scripts と CSV。
// ■ 未婚率：総務省「令和7年国勢調査 人口等基本集計（不詳補完値）」第4-3表（e-Stat statInfId=000040506666, fileKind=0）。
//   国籍総数・未婚÷総数（census_fukuoka.csv）。全国・福岡県・福岡市（7区）・北九州市。
// ■ 婚姻：厚生労働省「令和7年 人口動態統計（確定数）」中巻 婚姻 第6表（当該年に結婚生活に入り届け出たもの、結婚生活に入ったときの年齢）
//   (1)初婚・夫 000040503723／(2)初婚・妻 000040503724／(3)再婚・夫 000040503725／(4)再婚・妻 000040503726（fileKind=1）
//   （vital_fukuoka.csv・vital_per_mikon.csv・vital_40s_share.csv）。未婚者1,000人あたりは国勢調査の未婚者で割った目安。
// ■ IBJ：https://www.ibjapan.com/area/fukuoka/fukuoka/（相談所数73）と区別7ページで73件を特定（ibj_ids_ward.csv）、
//   各相談所ページ /area/fukuoka/<id>/ の特徴欄と料金プラン151件（ibj_shops.csv・ibj_plans.csv・ibj_youth_plans.csv）。
//   「40代におすすめ」は料金プラン見出し直前の特徴欄のみで判定。若年向けプランとの差は、同じ相談所の年齢条件のないプランのうち
//   1年総額が最も低いもの（お試し・平日・乗り換え・期間・ひとり親などの条件付きは除外）との比較。
//   「40代におすすめ」12件の公式サイト（トップ・料金ページ）を確認（HTML コメント内は除外）。
// ■ JUNOALL：トップ（活動会員3,786人・成婚者1,856人〈2026年12月現在〉）、入会申込・来所予約（20歳以上・年齢の上限なし・入会金不要）、
//   センター一覧（ふくおか出会いサポートセンター）、ニュース（最新 2026.12.12 年末年始休所）
// ■ 福岡県出会い・結婚応援事業：トップ（成婚組数722組、2026-12-10 年末年始休み）、出会いイベント情報（検索結果54件＝/ajax/eventdata.php の応答、pref_events.csv）、
//   市町村等における結婚支援の取組（結婚新生活支援事業の要件「ご夫婦ともに婚姻日における年齢が39歳以下」、実施24市町村、センター一覧）
// ■ 2026-12-30 IBJ を再取得（kw-expansion/mu-su-bi-ba/raw/ibj-fukuoka-20261230*、-agecalc.py で 12/25・12/27 と同じ判定を再計算）。73件・151プランの料金と、
//   40代向けプラン0件・若年向け25件・割引記載2件・60歳以上2件・差の中央値91,000円は同じ。特徴欄「40代におすすめ」は12→14件
//   （Malianca婚活事務所・結びやが追加。2件の公式サイトは未確認）、「30代」24件は同じ。IBJ の確認日は IBJ_CHECKED（12/30）、
//   統計・JUNOALL・県・12件の公式サイトは12/25のまま（CHECKED）。
// ■ 書き分け：料金の集計は fukuoka-yasui（73件・中央値451,000円、12/30）、2020年の40代の未婚割合と各歳の婚姻件数は 40s、40代女性の成婚率は seikonritsu-40dai-josei。

const CHECKED = "2026年12月25日";
const IBJ_CHECKED = "2026年12月30日";
const ESTAT = "https://www.e-stat.go.jp/stat-search/file-download?";
const CENSUS_URL = `${ESTAT}statInfId=000040506666&fileKind=0`;
const VITAL_M_URL = `${ESTAT}statInfId=000040503723&fileKind=1`;
const VITAL_F_URL = `${ESTAT}statInfId=000040503724&fileKind=1`;
const VITAL_RM_URL = `${ESTAT}statInfId=000040503725&fileKind=1`;
const VITAL_RF_URL = `${ESTAT}statInfId=000040503726&fileKind=1`;
const IBJ_CITY_URL = "https://www.ibjapan.com/area/fukuoka/fukuoka/";
const IBJ_SHOP = "https://www.ibjapan.com/area/fukuoka";
const OUEN = "https://kekkon-ouen.pref.fukuoka.lg.jp/fukuoka";
const PREF_TOP_URL = `${OUEN}/`;
const PREF_EVENT_URL = `${OUEN}/event/`;
const PREF_AREA_URL = `${OUEN}/contents/area.php`;
const JUNOALL_TOP_URL = "https://junoall.org/";
const JUNOALL_FACILITY_URL = "https://junoall.org/facility/";
const JUNOALL_RESERVE_URL = "https://junoall.org/reserve";
const JUNOALL_NEWS_URL = "https://junoall.org/news";
const JUBRE_URL = "https://jubre.jp/";
const PLUSKOU_URL = "https://www.pluskou.jp/plan";
const BEHAPPY_URL = "https://be-happy-fukuoka.com/page-21/";
const SACHIR_URL = "https://sachir.hp.peraichi.com/home/";
const LIFEPARTNER_URL = "https://lifepartner-2007.com/service/";

// 令和7年国勢調査（不詳補完値）未婚率（%）
const mikon = [
  { area: "福岡市", m4044: 34.4, f4044: 30.3, m4549: 29.3, f4549: 26.9, ratio: 104.4 },
  { area: "北九州市", m4044: 33.5, f4044: 23.8, m4549: 29.5, f4549: 21.6, ratio: 137.6 },
  { area: "福岡県", m4044: 32.6, f4044: 24.6, m4549: 28.7, f4549: 22.3, ratio: 127.1 },
  { area: "全国", m4044: 34.4, f4044: 23.1, m4549: 30.6, f4549: 20.4, ratio: 153.3 },
];

// 福岡市の区別 40〜44歳の未婚率（%）・未婚者数（人）
const wards = [
  { ward: "中央区", m: 41.1, f: 44.6, mn: 3205, fn: 4006 },
  { ward: "博多区", m: 45.7, f: 44.5, mn: 4076, fn: 4061 },
  { ward: "南区", m: 30.5, f: 26.6, mn: 2731, fn: 2584 },
  { ward: "城南区", m: 32.7, f: 26.5, mn: 1284, fn: 1127 },
  { ward: "東区", m: 32.1, f: 23.2, mn: 3662, fn: 2685 },
  { ward: "西区", m: 28.1, f: 22.4, mn: 1835, fn: 1599 },
  { ward: "早良区", m: 28.6, f: 22.1, mn: 2136, fn: 1775 },
];

// 令和7年人口動態統計 第6表：初婚件数と、国勢調査の未婚者1,000人あたりの値（目安）
const firstMarriage = [
  { area: "福岡市", m4044: 254, f4044: 194, mr4044: 13.4, fr4044: 10.9, mr4549: 5.8, fr4549: 3.5 },
  { area: "北九州市", m4044: 92, f4044: 54, mr4044: 10.6, fr4044: 8.7, mr4549: 3.9, fr4549: 4.5 },
  { area: "福岡県", m4044: 589, f4044: 427, mr4044: 11.4, fr4044: 10.7, mr4549: 4.9, fr4549: 3.5 },
  { area: "全国", m4044: 12763, f4044: 8697, mr4044: 9.8, fr4044: 10.2, mr4549: 4.4, fr4549: 3.8 },
];

// 40代で結婚した人のうち再婚の割合（初婚＋再婚、40〜49歳）
const remarriage = [
  { area: "福岡市", m40: 631, mRe: 44.1, f40: 410, fRe: 38.3 },
  { area: "北九州市", m40: 277, mRe: 54.5, f40: 200, fRe: 58.5 },
  { area: "福岡県", m40: 1635, mRe: 49.3, f40: 1124, fRe: 49.6 },
  { area: "全国", m40: 34497, mRe: 46.3, f40: 24578, fRe: 51.3 },
];

const num = (n: number) => n.toLocaleString("ja-JP");

export const metadata: Metadata = {
  title: "福岡の結婚相談所と40代の婚活｜福岡市の40代前半の未婚率は男性34.4%・女性30.3%",
  description:
    "令和7年国勢調査で福岡市の40〜44歳の未婚率は男性34.4%・女性30.3%でした。区別・北九州市の値、2025年に結婚した40代の人数、IBJ加盟73件の年齢条件、年齢上限のないJUNOALLと県のイベントを公式情報で整理しています。",
  alternates: { canonical: "/knowledge/fukuoka-40dai/" },
};

const faqs = [
  {
    q: "福岡市の40代の未婚率はどのくらいですか？",
    a: "令和7年（2025年）国勢調査の不詳補完値で当サイトが計算すると、福岡市の40〜44歳の未婚率は男性34.4%・女性30.3%、45〜49歳は男性29.3%・女性26.9%でした。全国（40〜44歳で男性34.4%・女性23.1%）と比べると、男性は同じ水準で、女性は7.2ポイント高くなっています。",
  },
  {
    q: "福岡市では40代の未婚の男性と女性、どちらが多いですか？",
    a: "同じ国勢調査で、福岡市の40代の未婚者は男性36,065人・女性34,540人で、女性100人あたりの男性は104.4人でした。全国では153.3人、北九州市では137.6人で、福岡市は未婚の男女の人数がほぼ同じという特徴があります。中央区の40〜44歳では、未婚の女性（4,006人）が男性（3,205人）を上回っています。",
  },
  {
    q: "福岡市の結婚相談所に、40代向けの料金プランはありますか？",
    a: "IBJの公式サイトに掲載されている福岡市内の加盟相談所73件（151プラン）を2026年12月30日に確認したところ、40代を対象にしたプランや40代の料金差を掲載している相談所はありませんでした。一方で、29歳以下・35歳以下などの若年向けプランは25件が掲載しており、40代は年齢条件のないプランを利用することになります。料金の水準は、福岡市の相談所の料金を集計したページで紹介しています。",
  },
  {
    q: "40代でも利用できる福岡の公的な婚活支援はありますか？",
    a: "博多駅前のふくおか出会いサポートセンター（JUNOALL）は、20歳以上の独身の方であれば入会でき、年齢の上限はないと案内しています。費用は無料です。また、福岡県出会い・結婚応援事業のイベント検索に2026年12月25日時点で掲載されていた54件のうち、参加資格に40歳を含むものは38件、45歳を含むものは27件でした。",
  },
  {
    q: "福岡県の婚活支援は、12月に他県で起きたシステム停止の影響を受けていますか？",
    a: "2026年12月25日時点で、福岡県出会い・結婚応援事業のお知らせと、JUNOALLのニュースには、システムの停止に関する告知は掲載されていませんでした。最新のお知らせは、いずれも年末年始の休み（県の事務局は12月29日〜1月3日）の案内です。福岡県の事業は会員登録制のマッチングシステムではなく、イベント情報の配信と個別相談が中心です。",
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
  headline: "福岡の結婚相談所と40代の婚活：福岡市・北九州市の40代の未婚率、相談所の年齢条件、40代が使える公的な窓口",
  description:
    "令和7年国勢調査と人口動態統計から福岡県・福岡市・北九州市の40代の未婚率と婚姻を集計し、福岡市のIBJ加盟相談所73件の年齢条件、JUNOALLと福岡県の出会いイベントの対象年齢を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-25",
  dateModified: "2026-12-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/fukuoka-40dai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "福岡の40代の婚活", item: "https://mu-su-bi-ba.com/knowledge/fukuoka-40dai/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const h3 = "text-base font-medium text-[#2C2C2C] pt-2";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 min-w-[7rem] whitespace-nowrap";
const src = "text-xs text-[#2C2C2C]/55";
const lnk = "text-[#A08447] underline";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeFukuoka40dai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "福岡の40代の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          福岡の結婚相談所と40代の婚活：福岡市・北九州市の40代の未婚率、相談所の年齢条件、40代が使える公的な窓口
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {IBJ_CHECKED}（IBJの相談所ページ73件を同日に再確認。統計・制度・イベントと相談所の公式サイトは{CHECKED}に確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />福岡市の40代は未婚の男女の人数がほぼ同じで、相談所に40代向けの料金はありません
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和7年国勢調査で、福岡市の<strong>40〜44歳の未婚率は男性34.4%・女性30.3%</strong>でした。女性は全国（23.1%）より7.2ポイント高く、40代の未婚者は<strong>女性100人あたり男性104.4人</strong>（全国153.3人）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年に福岡市で結婚生活に入り届け出た夫婦5,500組のうち、<strong>夫が40代は631人（11.5%）、妻が40代は410人（7.5%）</strong>でした。40代の妻の61.7%は初婚で、全国（48.7%）より高い割合です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJに掲載された福岡市内の加盟相談所<strong>73件のうち、40代向けのプランを掲載している所は0件</strong>、29歳以下などの若年向けプランは25件でした。年齢の上限がない<strong>JUNOALL（無料）</strong>と、参加資格に40代を含む県の出会いイベントも利用できます。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>福岡市・北九州市・福岡県の40代の未婚率（令和7年国勢調査）</h2>
          <div className={body}>
            <p>
              2026年9月に公表された令和7年国勢調査の不詳補完値（配偶関係が不詳の人を按分した値）から、40代の未婚率を当サイトで計算しました。「未婚者の男女比」は、40〜49歳の未婚の男性の人数を未婚の女性100人あたりに換算した値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>40〜44歳 男性</th><th className={th}>40〜44歳 女性</th><th className={th}>45〜49歳 男性</th><th className={th}>45〜49歳 女性</th><th className={th}>40代の未婚者の男女比</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.area} className={tr}><td className={tdName}>{r.area}</td><td className={td}>{r.m4044}%</td><td className={td}>{r.f4044}%</td><td className={td}>{r.m4549}%</td><td className={td}>{r.f4549}%</td><td className={td}>女性100人に男性{r.ratio}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              福岡市の男性の未婚率は全国とほぼ同じですが、女性は40〜44歳・45〜49歳ともに全国を6ポイント以上上回っています。その結果、福岡市の40代の未婚者は男性36,065人・女性34,540人と、人数がほぼ同じです。北九州市の女性の未婚率は全国に近く、未婚者の男女比も女性100人あたり男性137.6人と、福岡市とは傾向が異なります。
            </p>
            <p>
              未婚・死別・離別を合わせた配偶者のいない女性の割合は、福岡市の40〜44歳で38.2%（全国31.8%）でした。このうち離別は7.5%で、全国（8.1%）を下回っており、福岡市の女性の配偶者のいない人の多さは主に未婚によるものです。なお、全国の40代の未婚割合の推移（2020年までの国勢調査）は<Link href="/knowledge/40s/" className={lnk}>40代の婚活の現状</Link>で紹介しています。
            </p>
            <h3 className={h3}>福岡市の区別にみた40〜44歳の未婚率</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区</th><th className={th}>男性の未婚率</th><th className={th}>女性の未婚率</th><th className={th}>未婚者数（男性／女性）</th></tr></thead>
                <tbody>
                  {wards.map((w) => (
                    <tr key={w.ward} className={tr}><td className={tdName}>{w.ward}</td><td className={td}>{w.m}%</td><td className={td}>{w.f}%</td><td className={td}>{num(w.mn)}人／{num(w.fn)}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              天神のある中央区と博多駅のある博多区では、40〜44歳の女性の未婚率がいずれも44%台で、西区・早良区（22%台）の約2倍です。中央区は未婚の女性が男性より約800人多い一方、東区は未婚の男性が女性より約1,000人多くなっています。国勢調査は住んでいる場所で集計しているため、勤務地や活動の場所とは一致しない点にご留意ください。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省「令和7年国勢調査 人口等基本集計（不詳補完値）」第4-3表</a>（e-Stat、{CHECKED}確認）。国籍総数の未婚者数を総数で割った当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>2025年に福岡市で結婚した40代の人数</h2>
          <div className={body}>
            <p>
              厚生労働省の令和7年人口動態統計（確定数）には、都道府県と政令指定都市ごとに、結婚生活に入ったとき（挙式または同居開始の早いほう）の年齢別の婚姻件数が掲載されています。2025年に結婚生活に入り、同じ年に届け出た夫婦が対象です。この初婚の件数を、国勢調査の未婚者1,000人あたりに換算しました。調査の時点と年齢の定義が異なるため、地域間の比較の目安としてご覧ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>40〜44歳の初婚（夫／妻）</th><th className={th}>未婚者1,000人あたり 40〜44歳（男性／女性）</th><th className={th}>未婚者1,000人あたり 45〜49歳（男性／女性）</th></tr></thead>
                <tbody>
                  {firstMarriage.map((r) => (
                    <tr key={r.area} className={tr}><td className={tdName}>{r.area}</td><td className={td}>{num(r.m4044)}人／{num(r.f4044)}人</td><td className={td}>{r.mr4044}人／{r.fr4044}人</td><td className={td}>{r.mr4549}人／{r.fr4549}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              福岡市の40〜44歳の未婚の男性では、1,000人あたり13.4人が2025年に初婚で結婚生活に入っており、全国（9.8人）を上回りました。女性は10.9人で、全国（10.2人）とほぼ同じです。45〜49歳になると、男女とも1,000人あたり6人未満に下がります。
            </p>
            <h3 className={h3}>40代で結婚した人に占める再婚の割合</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>40代の夫</th><th className={th}>うち再婚</th><th className={th}>40代の妻</th><th className={th}>うち再婚</th></tr></thead>
                <tbody>
                  {remarriage.map((r) => (
                    <tr key={r.area} className={tr}><td className={tdName}>{r.area}</td><td className={td}>{num(r.m40)}人</td><td className={td}>{r.mRe}%</td><td className={td}>{num(r.f40)}人</td><td className={td}>{r.fRe}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              全国では40代で結婚した女性の約半数（51.3%）が再婚ですが、福岡市は38.3%で、初婚の割合が高くなっています。北九州市は男女とも再婚が半数を超えており、同じ県内でも40代の結婚の内訳は大きく異なります。離別を経験した方の婚活については<Link href="/knowledge/saikon/" className={lnk}>離婚後の再婚</Link>をご覧ください。
            </p>
            <p className={src}>出典：厚生労働省「令和7年 人口動態統計（確定数）」中巻 婚姻 第6表（<a href={VITAL_M_URL} {...ext}>初婚・夫</a>・<a href={VITAL_F_URL} {...ext}>初婚・妻</a>・<a href={VITAL_RM_URL} {...ext}>再婚・夫</a>・<a href={VITAL_RF_URL} {...ext}>再婚・妻</a>、e-Stat、{CHECKED}確認）。同じ年に結婚生活に入り届け出た夫婦のみの件数で、婚姻届の総数より少なくなります。1,000人あたりと割合は当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>福岡市の結婚相談所73件の年齢条件</h2>
          <div className={body}>
            <p>
              IBJの公式サイトで福岡市の加盟相談所を調べたところ、{IBJ_CHECKED}時点で73件が掲載されていました（区別のページで所在区を確認）。12月19日の74件から1件減っています。各相談所のページの特徴欄と料金プラン（計151プラン）から、年齢に関する記載を抽出しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢に関する記載（73件中）</th><th className={th}>件数</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>40代を対象にしたプラン・40代の料金差</td><td className={td}>0件</td><td className={td}>プラン名・説明に記載なし</td></tr>
                  <tr className={tr}><td className={td}>年齢の上限がある若年向けプラン</td><td className={td}>25件</td><td className={td}>上限は27〜35歳。29歳以下・20代が中心</td></tr>
                  <tr className={tr}><td className={td}>プラン説明に若年向けの割引を記載</td><td className={td}>2件</td><td className={td}>「20代・30代割」「U39割」</td></tr>
                  <tr className={tr}><td className={td}>60歳以上・65歳以上のプラン</td><td className={td}>2件</td><td className={td}>シニア向けの料金</td></tr>
                  <tr className={tr}><td className={td}>特徴欄に「40代におすすめ」の表示</td><td className={td}>14件</td><td className={td}>「30代におすすめ」は24件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              若年向けプランのある25件について、同じ相談所の年齢条件のないプラン（お試し・平日限定・乗り換えなどの条件付きを除く）のうち1年総額が最も低いものとの差を計算すると、中央値は91,000円でした（−26,400円〜165,000円）。40代の方はこの差額分の割引を受けられないため、20代向けの料金が目立つ相談所では、年齢条件のないプランの料金で比較する必要があります。若年向けプランのほうが高い2件は、サポート内容やお見合い料が異なるプランとの比較です。なお、ブライダル knot のU-29プランはシングルマザーの方も対象としています。
            </p>
            <p>
              福岡市内の相談所の1年総額（初期費用＋月会費12か月分＋成婚料）は、12月30日の集計で73件の中央値が451,000円、全国22社の中央値399,200円を下回るのは18件でした。区別の料金や相談所ごとの金額は<Link href="/knowledge/fukuoka-yasui/" className={lnk}>福岡の結婚相談所の費用</Link>にまとめています。
            </p>
            <h3 className={h3}>「40代におすすめ」と表示している相談所の公式サイト</h3>
            <p>
              特徴欄に「40代におすすめ」と表示している相談所は、{IBJ_CHECKED}時点で14件です。このうち{CHECKED}時点で表示していた12件について、同日に公式サイトのトップページと料金ページを確認しました（12月30日に表示が加わったMalianca婚活事務所・結びやの2件は、公式サイトを確認していません）。40代専用のプランや40代の料金差、入会年齢の上限を数値で示した記載は、12件とも確認できませんでした。年齢に関する主な記載は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>公式サイトの年齢に関する記載</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={tdName}><a href={JUBRE_URL} {...ext}>ジュブレ</a>（中央区）</td><td className={td}>よくある質問で「40代以上の方もご入会いただけます」と回答。入会資格は、男性は定職と安定した収入がある方、女性は20歳以上の方</td></tr>
                  <tr className={tr}><td className={tdName}><a href={SACHIR_URL} {...ext}>サチアル</a>（中央区）</td><td className={td}>ページ名に「30代・40代の婚活を徹底サポート」。料金は「アンダー35婚活プラン（35歳以下）」とスタンダードの2種類</td></tr>
                  <tr className={tr}><td className={tdName}><a href={PLUSKOU_URL} {...ext}>プラスKOU</a>（中央区）</td><td className={td}>「U-29コース（29歳以下の方限定）」初期費用55,000円・月会費7,700円・成婚料185,000円。IBJの掲載と一致</td></tr>
                  <tr className={tr}><td className={tdName}><a href={BEHAPPY_URL} {...ext}>結婚相談所 Be Happy</a>（博多区）</td><td className={td}>「20代婚活応援コース（29歳以下限定）」を掲載</td></tr>
                  <tr className={tr}><td className={tdName}><a href={LIFEPARTNER_URL} {...ext}>ライフパートナー</a>（中央区）</td><td className={td}>紹介者専用の入会お試しキャンペーンに「※年齢制限あり」と記載（対象年齢の表示なし）</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「福岡県福岡市のおすすめ結婚相談所一覧」</a>と区別の各ページ、各相談所のIBJ掲載ページ（<a href={`${IBJ_SHOP}/22746/`} {...ext}>例：ジュブレ</a>、{IBJ_CHECKED}確認）、表内の各公式サイト（{CHECKED}確認）。件数と差額は当サイトの集計で、IBJ以外の連盟に加盟する相談所は含みません。IBJの掲載ページには、料金情報が最新ではない可能性がある旨の注記があります。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>40代が対象になる福岡の公的な窓口とイベント</h2>
          <div className={body}>
            <h3 className={h3}>JUNOALL（ふくおか・北九州の出会いサポートセンター）</h3>
            <p>
              福岡県の「市町村等における結婚支援の取組」には、1対1のお見合いをセッティングするセンターとして、福岡市の「ふくおか出会いサポートセンターJUNOALL」と北九州市の「北九州出会いサポートセンターJUNOALL」が掲載されています。JUNOALLの入会案内では、20歳以上の独身の方であれば入会でき、「年齢の上限はございません」と明記されています。ふくおか出会いサポートセンターは博多区博多駅前2-5-8 ベルコモンズ博多10Fにあり、開所時間は10時〜18時（月曜・火曜定休）、費用は無料です。JUNOALL全体の活動会員数は3,786人（2026年12月現在）です。
            </p>
            <h3 className={h3}>福岡県出会い・結婚応援事業のイベント</h3>
            <p>
              県の出会いイベント検索に{CHECKED}時点で掲載されていた54件（2026年12月26日〜2027年2月28日開催）の参加資格を集計しました。年齢の条件は、一覧の参加資格欄の記載によります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>参加資格の年齢</th><th className={th}>県内全体（54件中）</th><th className={th}>うち福岡市内の会場（34件中）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>40歳を含む</td><td className={td}>38件</td><td className={td}>21件</td></tr>
                  <tr className={tr}><td className={td}>45歳を含む</td><td className={td}>27件</td><td className={td}>15件</td></tr>
                  <tr className={tr}><td className={td}>49歳を含む</td><td className={td}>10件</td><td className={td}>6件</td></tr>
                  <tr className={tr}><td className={td}>下限が40歳以上（40代限定）</td><td className={td}>3件</td><td className={td}>3件</td></tr>
                  <tr className={tr}><td className={td}>上限が39歳以下</td><td className={td}>16件</td><td className={td}>—</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              40代前半であれば約7割のイベントに参加できますが、45歳では半数、49歳では2割弱に減ります。40歳〜49歳に限定したイベントは、2027年1月に福岡市内で3件予定されていました。参加費やイベントの内容は、<Link href="/knowledge/fukuoka-yasui/" className={lnk}>福岡の結婚相談所の費用</Link>の公的な窓口の節でも紹介しています。
            </p>
            <h3 className={h3}>結婚新生活支援事業は39歳以下が要件です</h3>
            <p>
              県のページに掲載されている結婚新生活支援事業（新居の住居費や引越費用の補助）の概要では、対象の要件として「ご夫婦ともに婚姻日における年齢が39歳以下の世帯」が挙げられています（市町村により異なる場合があります）。令和8年度の実施市町村として掲載された24市町村に、福岡市と北九州市は含まれていません。
            </p>
            <h3 className={h3}>システム停止の告知の有無</h3>
            <p>
              2026年12月以降、他県の結婚支援センターでマッチングシステムの停止が相次いでいます。{CHECKED}時点で、福岡県出会い・結婚応援事業のお知らせ（最新は12月17日の結婚報告、12月10日の年末年始休みの案内）と、JUNOALLのニュース（最新は12月12日の年末年始休所の案内）に、システム停止の告知は掲載されていませんでした。県の事務局は2026年12月29日〜2027年1月3日が休みです。
            </p>
            <p className={src}>出典：JUNOALL<a href={JUNOALL_TOP_URL} {...ext}>トップ</a>・<a href={JUNOALL_RESERVE_URL} {...ext}>「入会申込・来所予約」</a>・<a href={JUNOALL_FACILITY_URL} {...ext}>「センター一覧」</a>・<a href={JUNOALL_NEWS_URL} {...ext}>「ニュース」</a>、福岡県出会い・結婚応援事業<a href={PREF_TOP_URL} {...ext}>トップ</a>・<a href={PREF_EVENT_URL} {...ext}>「出会いイベント情報」</a>・<a href={PREF_AREA_URL} {...ext}>「市町村等における結婚支援の取組」</a>（いずれも{CHECKED}確認）。イベントの件数は当サイトの集計です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>福岡市の相談所の40代会員の割合・成婚率</strong>：福岡市内の相談所について、40代の会員数や成婚率を公表している例は確認できませんでした。IBJ全体の40代の会員構成は<Link href="/knowledge/40s/" className={lnk}>40代の婚活の現状</Link>、40代女性の成婚率は<Link href="/knowledge/seikonritsu-40dai-josei/" className={lnk}>40代女性の成婚率</Link>に掲載しています。</li>
              <li><strong>73件すべての公式サイト</strong>：公式サイトを確認したのは、{CHECKED}時点で「40代におすすめ」と表示していた12件のみで、残りの61件はIBJの掲載内容によります。入会年齢の上限は、各相談所の無料相談でご確認ください。</li>
              <li><strong>イベントの男女別の年齢条件</strong>：一覧の参加資格欄で集計しており、各イベントの詳細ページで男女別の条件が設けられている場合は反映していません。</li>
              <li><strong>福岡市・北九州市が独自に行う40代向けの結婚支援</strong>：両市の公式サイトを網羅的には確認できていません。</li>
              <li><strong>IBJ以外の連盟と独立系の相談所</strong>：年齢条件を集計していません。県内の相談所は<Link href="/area/fukuoka/" className={lnk}>福岡の結婚相談所一覧</Link>に掲載しています。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/fukuoka-yasui/" className={pill}>福岡の結婚相談所の費用</Link>
            <Link href="/area/fukuoka/" className={pill}>福岡の結婚相談所一覧</Link>
            <Link href="/knowledge/kitakyushu/" className={pill}>北九州市の婚活支援</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/knowledge/seikonritsu-40dai-josei/" className={pill}>40代女性の成婚率</Link>
            <Link href="/knowledge/hiseiki-40dai-josei/" className={pill}>40代・非正規の女性の婚活</Link>
            <Link href="/knowledge/saikon/" className={pill}>離婚後の再婚</Link>
            <Link href="/knowledge/50s/" className={pill}>50代の婚活の現状</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>よくある質問</h2>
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

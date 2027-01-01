import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-13 確認）。
// ・泉佐野市「婚活支援について」の掲載が、さの恋・地域少子化対策重点推進交付金実施計画書・結婚新生活支援事業・ライフプランセミナーの4項目であること：泉佐野市「婚活支援について」（おもてなし課）
// ・さの恋の概要（令和6年8月1日開設・今年度（令和9年3月31日まで）無料・会員登録の条件1〜3・事前受付フォーム・面談は平日指定日17:30/18:00/18:30の3枠・本人確認書類（顔写真付き身分証、独身証明書または戸籍抄本（発行から1か月以内）、所得証明書または源泉徴収票等）・写真撮影無料・AIが異性ユーザーを推薦・お見合いは市職員が調整し女性が選んだ市内カフェ（さのぽ加盟店3店）で実施・成婚特典さのぽ10万ポイント（条件あり）・サイト運営 株式会社リーディ・婚活イベント第一弾終了/第二弾は今年度中に予定・大阪府「なにわ縁結び」の案内）、担当 おもてなし課 072-447-8126：泉佐野市「泉佐野市公式の婚活マッチングサイト『さの恋』について」（2026年11月30日更新）
// ・さの恋の推薦は1週間につき最大4名・職員はお見合いに立ち会わない・プロフィールシート・写真3枚：さの恋「入会の流れ」。さの恋「イベント」ページは掲載なし（2026-12-13 確認）
// ・泉佐野市結婚新生活支援事業（令和8年度・上限60万円（夫婦ともに29歳以下）/30万円（30〜39歳）・婚姻届 令和8年1月1日〜令和9年3月31日・夫婦ともに39歳以下・令和7年中の夫婦の所得合計500万円未満（貸与型奨学金の返済額は控除可）・市内の住居を新たに購入/賃借し転入（転居）・過去に補助を受けていない・市税滞納なし・講座閲覧・対象経費・対象期間 令和8年4月1日〜令和9年3月31日の支払い・申請期間 令和8年6月1日〜令和9年3月31日・予算額1,500万円に達した時点で終了・オンライン申請のみ・一時所得）：泉佐野市「新婚生活のスタートを応援します！（結婚新生活支援事業）」（2026年6月1日更新）
// ・ライフプランセミナー（令和9年1月28日（木）14〜16時・ザ・ジョージアンテラス・貝塚市と共同・18〜39歳の市内在住/在勤/在学・定員40名（抽選・1月7日）・申込12月1日〜12月31日・無料）：泉佐野市「ライフプランセミナーの開催について」（2026年12月1日更新）
// ・さの恋の登録者数165人・お見合い延べ82件（令和8年2月18日時点）、R7実績 婚活バスツアー2回（バーベキュー、いちご狩り）、出会いの機会創出事業参加者数53人（R7）、結婚新生活支援事業補助金支給世帯件数45件（R6）・R8見込28世帯、参考指標 婚姻件数964（R4）：泉佐野市「令和8年度地域少子化対策重点推進交付金実施計画書」（PDF・2026年6月16日掲載）
// ・大阪府内の結婚新生活支援事業（一般コース）実施8市町と泉佐野市の事業費（婚活ポータルサイト858万円・結婚に向けた活動支援220万円・結婚新生活支援1,500万円）：こども家庭庁「地域少子化対策重点推進交付金 活用状況【大阪府】」（令和8年6月25日現在）
// ・なにわ縁結び（大阪府とJBAの事業連携・対象・登録料 29歳以下27,500円/30歳以上38,500円（2年・税込）・更新料11,000円・月会費0円・お見合い料6,600円・立ち会い1,100円・相談3,300円・成婚料66,000円・オンライン面談・必要書類）：なにわ縁結び トップ・「料金プラン」・「入会について」
// ・おおさか結婚応援ネットワーク（参加33団体・府内16市町・令和元年キックオフ会議に泉佐野市・泉佐野商工会議所が出席）、おおさか結婚縁ジョイパス（対象・有効期限）：大阪府公式サイト
// ・2019〜2025年の婚姻件数・離婚件数・出生数（泉佐野市・大阪府）、2025年の婚姻件数・離婚件数（泉佐野市・岸和田市・貝塚市・泉南市・阪南市・熊取町・田尻町・岬町・大阪府）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（27大阪府）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年CSV）。減少率・割合・府内順位は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（泉佐野市・大阪府・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの泉佐野市と近隣市町の店舗：0件。泉州地域では和泉市の1件（評点・口コミ数は掲載しない）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・さの恋の令和9年度以降の料金、成婚数、婚活イベント第二弾の日程、成婚特典の条件、新婚補助の予算残額は確認できず（本文に記載）

const CITY = "https://www.city.izumisano.lg.jp";
const KONKATSU = `${CITY}/kakuka/seicyou/omotenasi/menu/kekkonn`;
const KONKATSU_URL = `${KONKATSU}/index.html`;
const SANOKOI_CITY_URL = `${KONKATSU}/sanokoiapp.html`;
const SHINSEIKATSU_URL = `${KONKATSU}/18221.html`;
const SEMINAR_URL = `${KONKATSU}/19537.html`;
const KEIKAKU_URL = `${KONKATSU}/keikaku/18394.html`;
const KEIKAKU_PDF = `${CITY}/material/files/group/69/R8_jisshikeikakusyo.pdf`;
const SANOKOI_URL = "https://sanokoi.city.izumisano.lg.jp/";
const SANOKOI_FLOW_URL = "https://sanokoi.city.izumisano.lg.jp/flow";
const NANIWA_URL = "https://osaka-marriage.jp/";
const NANIWA_PLAN_URL = "https://osaka-marriage.jp/membership/";
const NANIWA_JOIN_URL = "https://osaka-marriage.jp/join_now/";
const PREF_NETWORK_URL = "https://www.pref.osaka.lg.jp/o090135/kosodateshien/network/index.html";
const PREF_ENJOY_URL = "https://www.pref.osaka.lg.jp/o090135/kosodateshien/enzyoi/index.html";
const CFA_OSAKA_PDF =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/d11c92d8/20260908_policies_shoushika_koufukin_r8_57.pdf";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503619";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981483";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（27大阪府）から転記（各年・件数）
const trend = [
  { year: 2019, izumisano: 456, divorce: 205, birth: 668, osaka: 46395 },
  { year: 2020, izumisano: 424, divorce: 183, birth: 623, osaka: 40989 },
  { year: 2021, izumisano: 426, divorce: 169, birth: 610, osaka: 39005 },
  { year: 2022, izumisano: 405, divorce: 192, birth: 591, osaka: 40362 },
  { year: 2023, izumisano: 404, divorce: 170, birth: 619, osaka: 38513 },
  { year: 2024, izumisano: 363, divorce: 188, birth: 595, osaka: 39387 },
  { year: 2025, izumisano: 403, divorce: 172, birth: 558, osaka: 40655 },
];

// 同 2025年（泉佐野市と泉州南部の市町・大阪府）
const area2025 = [
  { area: "泉佐野市", marriage: 403, divorce: 172 },
  { area: "岸和田市", marriage: 626, divorce: 322 },
  { area: "貝塚市", marriage: 242, divorce: 140 },
  { area: "泉南市", marriage: 184, divorce: 87 },
  { area: "阪南市", marriage: 137, divorce: 73 },
  { area: "熊取町", marriage: 107, divorce: 53 },
  { area: "岬町", marriage: 39, divorce: 18 },
  { area: "田尻町", marriage: 21, divorce: 15 },
  { area: "大阪府", marriage: 40655, divorce: 14264 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", iM: "74.7%", iF: "68.9%", pM: "71.2%", pF: "64.0%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", iM: "49.3%", iF: "39.9%", pM: "44.7%", pF: "37.1%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", iM: "34.8%", iF: "25.5%", pM: "32.6%", pF: "25.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", iM: "28.8%", iF: "19.9%", pM: "27.8%", pF: "21.7%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", iM: "25.6%", iF: "16.5%", pM: "26.6%", pF: "19.7%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 泉佐野市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [1772, 1134, 843];
const unmarriedFemale = [1771, 948, 660];

// 当サイトDBに収録している泉州地域の結婚相談所（2026-12-13 時点。泉佐野市と近隣7市町は0件）
const dbAgencies = [{ name: "婚活パーセント", town: "和泉市府中町", href: "/agency/婚活パーセント-a5fa/" }];

export const metadata: Metadata = {
  title: "泉佐野市の婚活｜市公式「さの恋」は今年度無料・お見合いは市職員が調整、新婚補助は最大60万円",
  description:
    "泉佐野市の婚活支援を公式情報で整理しています。市公式の婚活マッチングサイト「さの恋」は2027年3月31日まで無料で、お見合いは市職員が調整します。新婚世帯への補助（最大60万円）、大阪府の「なにわ縁結び」の料金、婚姻件数の推移（2019年456件→2025年403件）もまとめています。",
  alternates: { canonical: "/knowledge/izumisano/" },
};

const faqs = [
  {
    q: "泉佐野市に公的な婚活支援はありますか？",
    a: "泉佐野市は、市公式の婚活マッチングサイト「さの恋」を2024年8月1日から運営しています（担当はおもてなし課、サイト運営は株式会社リーディ）。登録時に市役所で面談と写真撮影を行い、マッチング後のお見合いの日程と場所は市の職員が調整します。このほか、市主催の婚活イベント（令和7年度は婚活バスツアーを2回開催）と、結婚新生活支援事業（新婚世帯への補助）があります。大阪府の事業としては、府と一般社団法人日本結婚相談協会（JBA）が連携する「なにわ縁結び」（有料）が、泉佐野市の公式サイトでも案内されています。",
  },
  {
    q: "さの恋の利用料金はいくらですか？",
    a: "泉佐野市の公式サイトでは、今年度（2027年3月31日まで）は無料で利用できると案内されています。面談時の写真撮影も無料です。さの恋の利用者同士で結婚した方には、成婚祝いとして泉佐野市の地域ポイント「さのぽ」が10万ポイント贈られます（条件があるため、詳細はおもてなし課への問い合わせが必要です）。2027年4月以降の料金は、2026年12月13日時点で公式サイトでは確認できませんでした。なお、独身証明書や所得証明書の発行手数料、お見合い時の飲食代の扱いは公式サイトに記載がないため、利用前にご確認ください。",
  },
  {
    q: "泉佐野市外に住んでいても、さの恋に登録できますか？",
    a: "泉佐野市のページでは、会員登録の条件の1つとして「泉佐野市にお住まいかお勤めの方で、今後も泉佐野市に定住する予定である方、または県外や市外にお住まいでも将来泉佐野市に移住などを予定している方」と定めています。さの恋のサイトでは、泉佐野市民のほか大阪府民・府外の方も登録できると説明されていますが、いずれの場合も泉佐野市への定住や移住を予定していることが前提です。このほか、20歳以上の独身で結婚を誠実に希望する方であること、マッチングシステムを利用できるスマートフォンまたはパソコンを持っていることが条件です。",
  },
  {
    q: "泉佐野市の結婚新生活支援補助金はいくらもらえますか？",
    a: "夫婦ともに29歳以下の世帯は60万円、それ以外（夫婦の一方または双方が30〜39歳）の世帯は30万円が上限です。2026年1月1日から2027年3月31日までに婚姻届が受理され、婚姻日に夫婦ともに39歳以下であること、令和7年中の夫婦の所得の合計が500万円未満であること（貸与型奨学金の返済額は差し引けます）、結婚を機に泉佐野市内の住居を新たに購入または賃借して転入（転居）していること、夫婦ともに指定の講座動画を閲覧していることなどが条件です。申請は2026年6月1日から2027年3月31日までオンラインのみで受け付けており、予算額（1,500万円）に達した時点で終了します。",
  },
  {
    q: "泉佐野市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、泉佐野市の婚姻件数は2019年の456件から2025年は403件となり、6年間で約11.6%減少しました（当サイト算出）。同じ期間の大阪府全体の減少率は約12.4%です。2024年は363件まで減りましたが、2025年は403件に戻っています。2025年の403件は、大阪市・堺市を含む府内33市の中で18番目の件数です（当サイト算出）。",
  },
  {
    q: "泉佐野市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査によると、泉佐野市の25〜39歳の未婚者は男性3,749人、女性3,379人で、男性が女性の約1.1倍です（当サイト算出）。配偶関係「不詳」を除いて算出した未婚率は、25〜34歳では男女ともに大阪府・全国を上回っており、たとえば30〜34歳の男性は49.3%（大阪府44.7%・全国47.4%）、女性は39.9%（大阪府37.1%・全国35.2%）でした。一方、45〜49歳では男女ともに大阪府・全国を下回っています。",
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
  headline: "泉佐野市で婚活をする方へ：市公式の婚活マッチングサイト「さの恋」、結婚新生活支援補助金、大阪府の「なにわ縁結び」、婚姻件数と未婚率",
  description:
    "泉佐野市が運営する婚活マッチングサイト「さの恋」の利用条件と登録の流れ、市主催の婚活イベント、泉佐野市結婚新生活支援事業、大阪府の「なにわ縁結び」の料金、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-13",
  dateModified: "2027-01-01",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/izumisano/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "泉佐野市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/izumisano/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeIzumisano() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const izumisanoDrop = pct(first.izumisano, last.izumisano);
  const osakaDrop = pct(first.osaka, last.osaka);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "泉佐野市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          泉佐野市で婚活をする方へ：市公式の婚活マッチングサイト「さの恋」、結婚新生活支援補助金、大阪府の「なにわ縁結び」、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2027年1月1日（ライフプランセミナーの申込み終了を反映）。前回更新: 2026年12月13日（泉佐野市の「婚活支援について」の各ページと令和8年度実施計画書、さの恋の公式サイト、なにわ縁結びの料金プラン・入会について、大阪府の結婚支援のページは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />泉佐野市の結婚支援は、市が運営する婚活マッチングサイト「さの恋」と、新婚世帯への最大60万円の補助が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>泉佐野市は、市公式の婚活マッチングサイト<strong>「さの恋」</strong>を2024年8月1日から運営しています。<strong>今年度（2027年3月31日まで）は無料</strong>で、登録時に市役所で面談と写真撮影を行い、<strong>マッチング後のお見合いの日程と場所は市の職員が調整</strong>します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>新婚世帯には<strong>泉佐野市結婚新生活支援補助金（夫婦ともに29歳以下は上限60万円、30〜39歳は上限30万円）</strong>があります。申請は2027年3月31日までオンラインのみで受け付け、予算額（1,500万円）に達した時点で終了します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市主催の婚活イベントは令和7年度に婚活バスツアーを2回開催しており、令和8年度は第一弾が終了し、第二弾が今年度中に予定されています（日程は2026年12月13日時点で未公表）。大阪府の<strong>「なにわ縁結び」</strong>は登録料38,500円（29歳以下27,500円）・月会費0円の有料サービスです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>泉佐野市の婚姻件数は2019年の<strong>{first.izumisano}件から2025年は{last.izumisano}件</strong>（約{izumisanoDrop}%減）で、府全体（約{osakaDrop}%減）とほぼ同じ減り方です。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">泉佐野市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              泉佐野市では、成長戦略室 おもてなし課が婚活支援と結婚新生活支援事業を担当しています。市の公式サイトの「婚活支援について」と、さの恋・なにわ縁結び・大阪府の公式サイトを当サイトで2026年12月13日に確認し、泉佐野市在住の方が利用できる主な支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用・補助額</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SANOKOI_CITY_URL} {...ext}>婚活マッチングサイト「さの恋」</a><br />泉佐野市（サイト運営：株式会社リーディ）</td><td className={td}>AIによるお相手の推薦と、サイト上でのお見合い申込み。お見合いの日程・場所は市の職員が調整</td><td className={td}>今年度（2027年3月31日まで）無料。成婚特典としてさのぽ10万ポイント（条件あり）</td><td className={td}>20歳以上の独身で、泉佐野市に在住・在勤し定住予定の方、または将来泉佐野市への移住を予定している方。スマートフォンまたはパソコンが必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SANOKOI_CITY_URL} {...ext}>市主催の婚活イベント</a><br />泉佐野市</td><td className={td}>独身男女を対象とした出会いの場。令和7年度は婚活バスツアーを2回開催</td><td className={td}>記載なし（イベントごとに異なる）</td><td className={td}>令和8年度は第一弾が終了し、第二弾を今年度中に予定（詳細は未公表）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHINSEIKATSU_URL} {...ext}>泉佐野市結婚新生活支援事業</a><br />泉佐野市</td><td className={td}>新婚世帯の住居費（購入費・家賃・敷金・礼金など）と引越し費用を補助</td><td className={td}>上限60万円（夫婦ともに29歳以下）、上限30万円（30〜39歳）</td><td className={td}>夫婦ともに39歳以下、令和7年中の夫婦の所得合計500万円未満、市内の住居への転入（転居）、講座動画の閲覧など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SEMINAR_URL} {...ext}>ライフプランセミナー</a><br />泉佐野市・貝塚市（共同開催）</td><td className={td}>ライフプランナーによるグループワーク形式のセミナー</td><td className={td}>無料</td><td className={td}>18〜39歳の市内在住・在勤・在学の方。定員40名（抽選）。申込みは2026年12月31日で締め切られ、2027年1月7日に抽選が行われます</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={NANIWA_URL} {...ext}>なにわ縁結び</a><br />大阪府・一般社団法人日本結婚相談協会（JBA）</td><td className={td}>JBAマリッジシステムによる条件検索・AIマッチングと、結婚カウンセラーによるオンラインでのサポート</td><td className={td}>登録料38,500円（29歳以下27,500円）・2年間。月会費0円。お見合い料・成婚料は別途</td><td className={td}>20歳以上の独身で、大阪府内に在住・在勤・在学または今後移住する意思のある方</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2026年12月13日時点で、泉佐野市の公式サイトの「婚活支援について」に掲載されているのは、さの恋の案内、結婚新生活支援事業、ライフプランセミナーと、国の交付金の実施計画書です。民間の結婚相談所の入会費用を助成する制度と、市独自の対面の結婚相談窓口は、公式サイトでは確認できませんでした（2026年12月13日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KONKATSU_URL} {...ext}>泉佐野市「婚活支援について」</a>・<a href={SANOKOI_CITY_URL} {...ext}>「泉佐野市公式の婚活マッチングサイト『さの恋』について」（2026年11月30日更新）</a>・<a href={SHINSEIKATSU_URL} {...ext}>「新婚生活のスタートを応援します！（結婚新生活支援事業）」（2026年6月1日更新）</a>・<a href={SEMINAR_URL} {...ext}>「ライフプランセミナーの開催について」（2026年12月1日更新）</a>・<a href={KEIKAKU_URL} {...ext}>「令和8年度地域少子化対策重点推進交付金実施計画書」</a>・<a href={NANIWA_PLAN_URL} {...ext}>なにわ縁結び「料金プラン」</a>（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">泉佐野市公式の婚活マッチングサイト「さの恋」の条件と登録の流れ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              さの恋は、泉佐野市と株式会社リーディが運営する泉佐野市の公式婚活支援事業で、2024年8月1日に正式にサービスを開始しました。市の令和8年度実施計画書によると、2026年2月18日時点の登録者数は165人、お見合い件数は延べ82件です。計画書では、お見合い件数がやや減少傾向にあることから、登録者の増加と広報の強化に取り組むとしています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>費用</td><td className={td}>今年度（2027年3月31日まで）は無料。面談時の写真撮影も無料</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会員登録の条件</td><td className={td}>1. 結婚を誠実に希望し、自ら努力される20歳以上の独身の方／2. インターネット環境やメールが利用できるスマートフォンまたはパソコンを持っている方（マッチング当日にお相手と連絡を取る場合はスマートフォンが必要）／3. 泉佐野市に在住・在勤し今後も定住する予定の方、または市外・県外に在住で将来泉佐野市への移住などを予定している方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録の流れ</td><td className={td}>事前受付フォームで登録と面談日時を予約 → 市役所で面談（本人確認）と写真撮影 → 職員がサイトに登録 → 利用開始の案内メールが届いた後、スマートフォン・パソコンで利用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>面談の日時</td><td className={td}>平日の指定日の17時30分・18時・18時30分の3枠（都合が合わない場合は後日調整）。代理人による登録はできません</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>必要書類</td><td className={td}>顔写真付きの身分証（マイナンバーカード・運転免許証・パスポートなど）、本籍地の市町村が発行する独身証明書または戸籍抄本（発行から1か月以内）、所得証明書・源泉徴収票など所得を確認できる書類（直近のもの）のいずれか1つ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お相手探し</td><td className={td}>システムからの推薦（1週間につき最大4名）。お会いしたい相手に申し込み、相手が承諾するか、相手からの申込みを承諾するとマッチング成立</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お見合い</td><td className={td}>日程の調整は市の職員が担当し、女性が選んだ市内のカフェ（地域ポイント「さのぽ」の加盟店3店）で実施。職員はお見合いに立ち会いません</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>成婚特典</td><td className={td}>さの恋の利用者同士で結婚した方に、さのぽ10万ポイント（条件あり）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>おもてなし課（072-447-8126）・さの恋専用メールアドレス（sanokoi@city.izumisano.lg.jp）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              さの恋の特徴は、市の職員が登録時の本人確認とお見合いの調整を担当する点です。一方で、利用できるのは原則として泉佐野市に在住・在勤し定住を予定している方や、泉佐野市への移住を予定している方に限られます。泉佐野市以外への転居を考えている方や、府内の広い範囲でお相手を探したい方は、府の「なにわ縁結び」や民間の結婚相談所もあわせて比較するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SANOKOI_CITY_URL} {...ext}>泉佐野市「泉佐野市公式の婚活マッチングサイト『さの恋』について」（2026年11月30日更新）</a>・<a href={SANOKOI_URL} {...ext}>さの恋 トップページ</a>・<a href={SANOKOI_FLOW_URL} {...ext}>「入会の流れ」</a>・<a href={KEIKAKU_PDF} {...ext}>泉佐野市「令和8年度地域少子化対策重点推進交付金実施計画書」（PDF）</a>（いずれも2026年12月13日確認）。さの恋の成婚数と、2027年4月以降の料金は、同日時点で公式サイトでは確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">泉佐野市主催の婚活イベントとライフプランセミナー</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              泉佐野市の令和8年度実施計画書によると、令和7年度の市主催の婚活イベントは婚活バスツアー2回（バーベキュー、いちご狩り）で、参加者数は53人でした。計画書では、毎回キャンセル待ちが出ていることを報告したうえで、令和8年度は婚活アドバイザーによる事前セミナーの受講を参加者に必須とするなど、サポートを強化する方針としています。
            </p>
            <p>
              令和8年度の婚活イベントについて、市のさの恋のページでは「第一弾は終了しました」「今年度中に第二弾を予定しております」と案内されています。第二弾の日程・会場・参加条件は、2026年12月13日時点で公式サイトでは確認できませんでした。さの恋のサイトの「イベント」ページにも、同日時点で掲載はありませんでした。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>ライフプランセミナー</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2027年1月28日（木）14時〜16時</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>ザ・ジョージアンテラス パーティ会場（泉佐野市りんくう往来北1-16）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>内容</td><td className={td}>貝塚市との共同開催。ソニー生命保険株式会社のライフプランナーを講師に、仮想の家族の進学・住宅購入・生活費などを整理するグループワーク</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象・定員</td><td className={td}>18〜39歳（1987年4月2日〜2009年4月1日生まれ）の市内在住・在勤・在学の方。40名（定員を超える場合は2027年1月7日に抽選）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み・費用</td><td className={td}>2026年12月1日〜12月31日に申請フォームで受付（受付終了）。無料。抽選の結果は、応募者全員にメールで通知されます</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              ライフプランセミナーは婚活イベントではありませんが、市の「婚活支援について」に掲載されている事業で、独身の方も参加できます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KEIKAKU_PDF} {...ext}>泉佐野市「令和8年度地域少子化対策重点推進交付金実施計画書」（PDF）</a>・<a href={SANOKOI_CITY_URL} {...ext}>「泉佐野市公式の婚活マッチングサイト『さの恋』について」（2026年11月30日更新）</a>・<a href={SEMINAR_URL} {...ext}>「ライフプランセミナーの開催について」（2026年12月1日更新）</a>（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">泉佐野市結婚新生活支援事業（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（令和8年度）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象世帯（主な要件）</td><td className={td}>2026年1月1日〜2027年3月31日に婚姻届が受理された夫婦／婚姻日に夫婦ともに39歳以下／結婚を機に泉佐野市内の住居を新たに購入・賃借し、その住所への転入（転居）届が受理されている／令和7年中の夫婦の所得合計が500万円未満（令和7年中の貸与型奨学金の返済額を差し引ける）／過去にこの制度の補助を受けていない／市税の滞納がない、など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座の閲覧（夫婦ともに）</td><td className={td}>ライフデザイン支援講座、プレコンセプションケアに関する講座のいずれか1つ（いずれも10分程度の動画）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>住居の購入費、敷金、礼金、仲介手数料、家賃、共益費（契約書に記載があれば鍵交換・清掃・賃貸保証料・火災保険料・更新料も対象）と、引越し業者・運送業者に支払った引越し費用。市内での転居も対象</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助の上限</td><td className={td}>夫婦ともに29歳以下は60万円、それ以外（30〜39歳）は30万円（千円未満は切り捨て）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象期間</td><td className={td}>2026年4月1日〜2027年3月31日に支払った経費（夫婦の状況により変動）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間・方法</td><td className={td}>2026年6月1日〜2027年3月31日。市のホームページの申請フォームからのオンライン申請のみ（窓口申請は不可）。予算額（1,500万円）に達した時点で終了し、書類がすべてそろった時点で受付完了</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              泉佐野市の補助上限は、夫婦ともに29歳以下の世帯が60万円、それ以外の世帯が30万円と、年齢によって2段階に分かれています。補助金は所得税法上の一時所得にあたり、ほかの一時所得との合計額によっては確定申告が必要になる場合があると市のページで案内されています。
            </p>
            <p>
              市の令和8年度実施計画書では、令和8年度の申請を28世帯（うち夫婦ともに29歳以下22世帯）と見込んでおり、令和6年度の支給世帯件数は45件と記載されています。こども家庭庁の交付金の活用状況（令和8年6月25日現在）では、大阪府内で結婚新生活支援事業を実施する市町として、泉佐野市・貝塚市・枚方市・松原市・和泉市・豊能町・岬町・太子町の8市町が掲載されています。令和8年度の予算の残りは、2026年12月13日時点で公式サイトでは確認できませんでした。申請を予定している方は、事前におもてなし課（072-447-8126）へ受付状況をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>泉佐野市「新婚生活のスタートを応援します！（結婚新生活支援事業）」（2026年6月1日更新）</a>・<a href={KEIKAKU_PDF} {...ext}>「令和8年度地域少子化対策重点推進交付金実施計画書」（PDF）</a>・<a href={CFA_OSAKA_PDF} {...ext}>こども家庭庁「地域少子化対策重点推進交付金 活用状況【大阪府】」（PDF・令和8年6月25日現在）</a>（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">大阪府の結婚支援（なにわ縁結び・おおさか結婚縁ジョイパス）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              「なにわ縁結び」は、大阪府と一般社団法人日本結婚相談協会（JBA）が事業連携し、JBAマリッジシステムを活用して実施している婚活事業です。泉佐野市の公式サイトでも「大阪府からのお知らせ」として案内されています。大阪府内に在住・在勤・在学または今後移住する意思のある、20歳以上の独身の方が利用できます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>なにわ縁結びの料金（税込）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録料（2年間）</td><td className={td}>29歳以下 27,500円、30歳以上 38,500円。更新時は更新料11,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>月会費</td><td className={td}>0円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お見合い料</td><td className={td}>1回 6,600円（立ち会いを希望する場合は1回 1,100円）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相談</td><td className={td}>1回（30分以上）3,300円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>成婚料</td><td className={td}>66,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会の流れ</td><td className={td}>WEBで入会申込み → 登録料の振込み → オンライン面談（本人確認） → マイページで書類（身分証明書・独身証明書・所得証明・学歴証明）と写真を登録して本登録</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              なにわ縁結びで1年以内に成婚退会した場合の費用は、30歳以上の方で登録料38,500円と成婚料66,000円の合計104,500円に、お見合い1回ごとに6,600円が加わります（29歳以下の方は93,500円にお見合い料が加わります。当サイト算出）。
            </p>
            <p>
              このほか大阪府は、大阪府在住の新婚世帯（結婚後1年以内）とこれから1年以内に結婚を予定しているカップルを対象に、協賛店で特典を受けられる「おおさか結婚縁ジョイパス」を交付しています。また、府は結婚支援に取り組む市町村や団体と「おおさか結婚応援ネットワーク」（参加33団体、うち府内自治体16市町）を形成しており、2019年7月のキックオフ会議には泉佐野市と泉佐野商工会議所が出席しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={NANIWA_URL} {...ext}>なにわ縁結び トップページ</a>・<a href={NANIWA_PLAN_URL} {...ext}>「料金プラン」</a>・<a href={NANIWA_JOIN_URL} {...ext}>「入会について」</a>・<a href={SANOKOI_CITY_URL} {...ext}>泉佐野市「泉佐野市公式の婚活マッチングサイト『さの恋』について」</a>・<a href={PREF_ENJOY_URL} {...ext}>大阪府「おおさか結婚応援カード事業『おおさか結婚縁ジョイパス』について」</a>・<a href={PREF_NETWORK_URL} {...ext}>「おおさか結婚応援ネットワークについて」</a>（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">泉佐野市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、泉佐野市の婚姻件数・離婚件数・出生数と、大阪府全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>泉佐野市 婚姻件数</th><th className={th}>泉佐野市 離婚件数</th><th className={th}>泉佐野市 出生数</th><th className={th}>大阪府 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.izumisano}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.osaka.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              泉佐野市の婚姻件数は6年間で{first.izumisano - last.izumisano}件、約{izumisanoDrop}%減少しました。大阪府全体の減少率（約{osakaDrop}%）とほぼ同じ水準です（当サイト算出）。2024年は363件とこの期間で最も少なくなりましたが、2025年は403件に戻っています。2025年の{last.izumisano}件は、1か月あたり約{(last.izumisano / 12).toFixed(0)}件に相当します。出生数は2019年の668人から2025年は558人に減少しました。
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
              2025年の泉佐野市の婚姻件数は大阪府全体の約{((last.izumisano / last.osaka) * 100).toFixed(1)}%で、大阪市・堺市を含む府内33市の中では18番目の件数です（当サイト算出）。泉州南部では岸和田市（626件）に次ぐ件数で、隣接する貝塚市（242件）・泉南市（184件）・熊取町（107件）・田尻町（21件）を上回っています。婚姻件数は人口や年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p>
              なお、泉佐野市の令和8年度実施計画書には、参考指標として「婚姻件数 964件（令和4年）」と記載されています。人口動態統計の2022年の泉佐野市の婚姻件数（405件）とは数値が異なり、集計の方法が異なるものとみられますが、差の理由は公式資料では確認できませんでした。当ページでは、府内の市町村と同じ基準で比較できる人口動態統計の値を掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（27大阪府）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月13日確認）。減少率・割合・府内の順位・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">泉佐野市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>泉佐野市 男性</th><th className={th}>泉佐野市 女性</th><th className={th}>大阪府 男性</th><th className={th}>大阪府 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.iM}</td><td className={td}>{c.iF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。泉佐野市の25〜34歳の未婚率は男女ともに大阪府・全国を上回っており、30〜34歳では男性49.3%（大阪府44.7%・全国47.4%）、女性39.9%（大阪府37.1%・全国35.2%）でした。一方、45〜49歳では男性25.6%（大阪府26.6%・全国27.2%）、女性16.5%（大阪府19.7%・全国17.6%）と、男女ともに大阪府・全国を下回っています。
            </p>
            <p>
              未婚者の人数で見ると、泉佐野市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。国勢調査は常住地による集計のため、通勤・通学先を含めた出会いの範囲とは一致しません。さの恋は泉佐野市への定住・移住を前提とした仕組みで、なにわ縁結びは大阪府内に在住・在勤・在学の方などが対象のため、お相手を探す範囲がそれぞれ異なります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口及び平均年齢（15歳以上）（e-Stat）</a>（2026年12月13日確認）。未婚率と人数の合計・倍率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>さの恋（泉佐野市）</td><td className={td}>今年度（2027年3月31日まで）無料</td><td className={td}>AIによる推薦（1週間につき最大4名）・サイト上での申込み。お見合いの調整は市の職員</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>なにわ縁結び（大阪府・JBA）</td><td className={td}>1年で成婚退会した場合 104,500円（29歳以下は93,500円）＋お見合い料6,600円×回数（当サイト算出）</td><td className={td}>条件検索・AIマッチング、結婚カウンセラーによるオンラインでのサポート</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、今年度は無料で利用できるさの恋が選択肢になります。府内の広い範囲でお相手を探したい場合や、結婚カウンセラーの相談を受けたい場合は、なにわ縁結びが選択肢です。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所が選択肢になります。2026年12月13日時点で、泉佐野市には民間の結婚相談所の入会費用を助成する制度は確認できなかったため、民間を利用する場合の費用は全額自己負担となる前提で比較するのが目安です。
            </p>
            <p>
              当サイトのデータベースには、泉佐野市と近隣の貝塚市・泉南市・熊取町・田尻町・岸和田市・阪南市・岬町に所在地がある結婚相談所は掲載していません（2026年12月13日時点）。泉州地域で掲載しているのは次の{dbAgencies.length}か所です。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {dbAgencies.map((a) => (
                <li key={a.href}><Link href={a.href} className="underline">{a.name}</Link><span className="text-[#2C2C2C]/55">（{a.town}）</span></li>
              ))}
            </ul>
            <p>
              大阪府内のほかの結婚相談所は<Link href="/area/osaka/" className="underline">大阪の結婚相談所</Link>で探すことができます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。さの恋の費用は<a href={SANOKOI_CITY_URL} {...ext}>泉佐野市の公式サイト</a>、なにわ縁結びの費用は<a href={NANIWA_PLAN_URL} {...ext}>なにわ縁結び「料金プラン」</a>で2026年12月13日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/nobeoka/" className={pill}>延岡市の婚活支援</Link>
            <Link href="/knowledge/fujieda/" className={pill}>藤枝市の婚活支援</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活（AIマッチング）</Link>
            <Link href="/area/osaka/" className={pill}>大阪の結婚相談所</Link>
            <Link href="/knowledge/wakayama/" className={pill}>和歌山県の結婚支援</Link>
            <Link href="/knowledge/hyogo-deai/" className={pill}>ひょうご出会いサポートセンター（兵庫県）</Link>
            <Link href="/knowledge/himeji/" className={pill}>姫路市の婚活支援</Link>
            <Link href="/knowledge/kakogawa/" className={pill}>加古川市の婚活（婚活支援補助金）</Link>
            <Link href="/knowledge/shiga/" className={pill}>滋賀県の結婚支援（しが結）</Link>
            <Link href="/knowledge/kumagaya/" className={pill}>熊谷市の婚活支援</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/hirakata/" className={pill}>枚方の婚活と相談所の料金</Link>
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

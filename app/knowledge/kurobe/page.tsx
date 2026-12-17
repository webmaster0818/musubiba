import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-05 確認）。
// ・結婚支援希望者の登録（登録条件 おおむね25歳から50歳・婚姻後に黒部市に居住する意思・登録票と関係書類を提出・提出先 結婚支援相談窓口／くろべ結婚応援サポーター「こいさぽ」／あおーよ2階 移住・人つなぎ支援センター）、担当 企画政策室 地域協働課 0765-54-1272：黒部市「黒部市結婚支援事業」（2026年5月1日更新）と登録様式（写真・身分証明書の写し・誓約書）
// ・結婚支援相談窓口（毎月3回・原則 第2・4土曜9:30〜12:00、第3水曜14:00〜16:30・30分／件・市役所市民交流サロンまたはコラーレ会議室・予約制）、「くろこん」の呼称：黒部市「結婚相談」（2021年7月15日更新）。開設日表は令和3年度のもののみ
// ・結婚新生活支援補助金（最大30万円・R8.1.1〜R9.3.31に婚姻届受理・夫婦ともに39歳以下・合計所得500万円未満（貸与型奨学金の返済額を控除）・1年以上居住する意思・講座①〜④のいずれか（①か④は必須）・対象経費と支払期間 R8.4.1〜R9.3.31・外構工事や家電購入費等は対象外・問合せ 移住・人つなぎ支援センター 0765-54-1272）：黒部市「黒部市結婚新生活支援補助金」（2026年5月1日更新）とチラシPDF
// ・令和8年度の事業計画（市主催婚活イベント1回・募集30名、民間団体へ委託する出会いイベント3回、市の結婚支援登録者へのadoor初回登録料10,000円の負担 25名分、魚津市・滑川市との三市連携の婚活イベント年3回とスキルアップセミナー3回・参加費の予定額、R7年度見込の参加者121人・引き合わせ成立者数23人、女性の参加者が少ないという課題、結婚新生活の見込み6世帯・R7年度は申請見込み2世帯、参考指標の婚姻件数117件(R6年度)・合計特殊出生率1.21(R6年度)、2020年国勢調査による15歳以上未婚率 男性31.1%・女性17.9%）：黒部市「地域少子化対策重点推進交付金」（2026年11月20日更新）添付の令和8年度実施計画書（婚活・結婚新生活）
// ・11月23日の交流会（主催 黒部市・あおーよ・概ね25〜35歳・男性は富山県在住者のみ・男性1,500円／女性1,000円・定員を男女各16名に増枠）：黒部市お知らせ「恋する香りをつくろう♡オリジナルアロマスプレー＆スイーツ交流会」（2026年10月15日更新）
// ・「黒部市婚活イベント情報」は「開催日程が決まり次第、掲載」と掲載：黒部市お知らせ（2026年9月24日更新）
// ・adoor出張登録会（2026年9月5日・あおーよ・先着5名・入会登録料10,000円 2年間有効・20代までは無料、通常受付会場）：黒部市お知らせ（2026年7月31日更新）、とやまマリッジサポートセンター お知らせ（2026年8月14日）
// ・adoorの対象・料金（18歳以上・県外在住も可・入会時10,000円 2年間有効・20代までは無料・お引き合わせ時2,000円／回）・会員数694人・成婚数186組：同センター「マッチングシステム」・トップページ（2026年12月5日表示）
// ・オリジナル婚姻届・記念写真台紙・記念撮影用パネル：黒部市「黒部市オリジナル婚姻届」（2021年2月2日更新）
// ・2019〜2025年の婚姻件数・出生数（黒部市・富山県）、2025年の婚姻件数・離婚件数（黒部市・魚津市・滑川市・入善町・朝日町）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（16富山県）（e-Stat・各年のCSV）。減少率は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（黒部市・富山県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・当サイトDBに富山県の相談所データはなく、/agency/ へのリンクは掲載しない。市内の民間事業者の個別紹介・評価は行わない

const CITY = "https://www.city.kurobe.toyama.jp";
const SHIEN_URL = `${CITY}/category/page.aspx?servno=20229`;
const TOROKU_PDF_URL = `${CITY}/attach/EDIT/029/029167.pdf`;
const SODAN_URL = `${CITY}/category/page.aspx?servno=20234`;
const SHINSEIKATSU_URL = `${CITY}/category/page.aspx?servno=46365`;
const SHINSEIKATSU_PDF_URL = `${CITY}/attach/EDIT/050/050766.pdf`;
const KOFUKIN_URL = `${CITY}/category/page.aspx?servno=43440`;
const PLAN_KONKATSU_URL = `${CITY}/attach/EDIT/051/051234.pdf`;
const PLAN_SHINSEIKATSU_URL = `${CITY}/attach/EDIT/053/053076.pdf`;
const EVENT_1123_URL = `${CITY}/news/detail.aspx?servno=48024`;
const EVENT_INFO_URL = `${CITY}/news/detail.aspx?servno=47854`;
const ADOOR_KUROBE_URL = `${CITY}/news/detail.aspx?servno=47328`;
const KONINTODOKE_URL = `${CITY}/category/page.aspx?servno=23441`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503608";
const VITAL_2024_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040320344";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981472";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";
const MSC_TOP_URL = "https://www.msc-toyama.jp/";
const MSC_OMIAI_URL = "https://www.msc-toyama.jp/omiai/index.php";
const MSC_KUROBE_URL =
  "https://www.msc-toyama.jp/archive/news/center/%e3%80%8c%e3%81%a8%e3%82%84%e3%81%be%e3%83%9e%e3%83%aa%e3%83%83%e3%82%b8%e3%82%b5%e3%83%9d%e3%83%bc%e3%83%88%e3%82%bb%e3%83%b3%e3%82%bf%e3%83%bc%e3%80%8d%e5%87%ba%e5%bc%b5%e7%99%bb%e9%8c%b2%e4%bc%9a-7/";

// 人口動態統計（確定数）中巻 総覧 第2表（16富山県）から転記（各年・件数）
const trend = [
  { year: 2019, kurobe: 162, kurobeBirth: 269, toyama: 4226 },
  { year: 2020, kurobe: 139, kurobeBirth: 246, toyama: 3720 },
  { year: 2021, kurobe: 140, kurobeBirth: 237, toyama: 3548 },
  { year: 2022, kurobe: 130, kurobeBirth: 226, toyama: 3496 },
  { year: 2023, kurobe: 126, kurobeBirth: 229, toyama: 3276 },
  { year: 2024, kurobe: 117, kurobeBirth: 192, toyama: 3324 },
  { year: 2025, kurobe: 100, kurobeBirth: 225, toyama: 3336 },
];

// 同 2025年 新川地域の市町（件数）
const neighbors = [
  { area: "魚津市", marriage: 137, divorce: 40 },
  { area: "滑川市", marriage: 118, divorce: 43 },
  { area: "黒部市", marriage: 100, divorce: 31 },
  { area: "入善町", marriage: 43, divorce: 21 },
  { area: "朝日町", marriage: 18, divorce: 8 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", kM: "77.4%", kF: "58.5%", tM: "74.2%", tF: "60.7%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", kM: "48.9%", kF: "32.6%", tM: "49.8%", tF: "33.3%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", kM: "37.7%", kF: "21.4%", tM: "36.8%", tF: "21.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", kM: "33.9%", kF: "16.8%", tM: "31.2%", tF: "18.0%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", kM: "28.2%", kF: "14.3%", tM: "27.5%", tF: "15.2%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 黒部市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [788, 487, 406];
const unmarriedFemale = [440, 281, 205];

export const metadata: Metadata = {
  title: "黒部市で婚活する方へ｜市の結婚支援登録・婚活イベント・新婚補助最大30万円・婚姻件数の推移",
  description:
    "黒部市の結婚支援希望者登録（くろこん）、市主催の婚活イベント、adoorの出張登録会、最大30万円の結婚新生活支援補助金、2019〜2025年の婚姻件数（162件→100件）と未婚率を、市の公式資料と統計で整理しています。",
  alternates: { canonical: "/knowledge/kurobe/" },
};

const faqs = [
  {
    q: "黒部市の「結婚支援希望者」（くろこん）には誰が登録できますか？",
    a: "黒部市の案内によると、結婚を希望する独身者で、婚姻後に黒部市に住む意思がある、おおむね25歳から50歳までの男女が対象です。登録票に必要事項を記入し、関係書類（写真、顔写真付きの身分証明書の写し、誓約書）とともに、結婚支援相談窓口、くろべ結婚応援サポーター「こいさぽ」、またはくろべ市民交流センター「あおーよ」2階の移住・人つなぎ支援センターへ提出します。登録料の有無は市のページに記載がなく、当サイトでは確認できませんでした（2026年12月5日確認）。",
  },
  {
    q: "黒部市では婚活イベントを開催していますか？",
    a: "2026年11月23日に、黒部市主催の「恋する香りをつくろう♡オリジナルアロマスプレー＆スイーツ交流会」がくろべ市民交流センターあおーよで開催されました（概ね25〜35歳の独身男女、参加費は男性1,500円・女性1,000円）。市の令和8年度の計画書では、このほか民間団体に委託する出会いのイベント3回と、魚津市・滑川市との三市連携による婚活イベント年3回が予定されています。今後の日程は、市のお知らせ「黒部市婚活イベント情報」に決まり次第掲載すると案内されています。",
  },
  {
    q: "黒部市の結婚新生活支援補助金はいくらですか？",
    a: "上限は30万円です。令和8年1月1日から令和9年3月31日までに婚姻届が受理された夫婦で、夫婦ともに婚姻日の年齢が39歳以下、夫婦の合計所得が500万円未満（貸与型奨学金を返済している場合は年間返済額を控除）などの要件があります。令和8年度からは、ライフデザイン支援または共家事・共育て講座の受講が必須になりました。対象経費は、令和8年4月1日から令和9年3月31日までに支払った住宅取得費、家賃・敷金・礼金などの住居費、リフォーム費用、引越費用です。",
  },
  {
    q: "黒部市はとやまマリッジサポートセンター（adoor）の登録料を補助していますか？",
    a: "市の令和8年度の実施計画書には、市の結婚支援登録者リストに載っている方を対象に、adoorの初回登録料10,000円を市が負担する事業（25名分）が記載されています。ただし、申請方法や対象の詳細を案内する市のページは、2026年12月5日時点で確認できませんでした。利用を考えている方は、地域協働課（移住・人つなぎ支援センター、0765-54-1272）に確認するのが確実です。なお、adoorは20代までの方は入会登録料が無料です。",
  },
  {
    q: "黒部市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、黒部市の婚姻件数は2025年が100件で、2019年の162件から約38.3%減っています（当サイト算出）。同じ期間の富山県全体の減少率は約21.1%です。年ごとの増減もあるため、傾向は目安としてご覧ください。",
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
  headline: "黒部市で婚活する方へ：市の結婚支援希望者登録と婚活イベント、結婚新生活支援補助金、婚姻件数と未婚率、民間の結婚相談所との比較",
  description:
    "黒部市の結婚支援希望者登録（くろこん）・結婚支援相談窓口・婚活イベント・三市連携事業、adoorの出張登録会、結婚新生活支援補助金、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-05",
  dateModified: "2026-12-05",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kurobe/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "黒部市の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/kurobe/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeKurobe() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const kurobeDrop = (((first.kurobe - last.kurobe) / first.kurobe) * 100).toFixed(1);
  const toyamaDrop = (((first.toyama - last.toyama) / first.toyama) * 100).toFixed(1);
  const perMonth = (last.kurobe / 12).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "黒部市の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          黒部市で婚活する方へ：市の結婚支援希望者登録と婚活イベント、結婚新生活支援補助金、婚姻件数と未婚率、民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月5日（黒部市の結婚支援事業の各ページ・令和8年度実施計画書、とやまマリッジサポートセンターは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から転記・算出）</p>

        <CenterStopNotice center="toyama" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />黒部市は、結婚支援希望者の登録・婚活イベント・新婚世帯の補助を、地域協働課（移住・人つなぎ支援センター）が窓口となって行っています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市は、おおむね25歳から50歳までで婚姻後に黒部市に住む意思がある独身の方を対象に、<strong>「結婚支援希望者」（くろこん）の登録</strong>を受け付けています。登録票は、結婚支援相談窓口、結婚応援サポーター「こいさぽ」、あおーよ2階の移住・人つなぎ支援センターに提出します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年度は、<strong>11月23日に市主催の交流会</strong>（概ね25〜35歳、男性1,500円・女性1,000円）が開催されました。市の計画書では、<strong>魚津市・滑川市との三市連携による婚活イベント年3回</strong>なども予定されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、新居や引越しの費用に<strong>最大30万円の結婚新生活支援補助金</strong>があります（夫婦ともに39歳以下・合計所得500万円未満など）。隣の入善町のような60万円の区分は、黒部市にはありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>黒部市の婚姻件数は2025年が<strong>{last.kurobe}件</strong>で、2019年の{first.kurobe}件から<strong>約{kurobeDrop}%減少</strong>しました（富山県全体は約{toyamaDrop}%減・当サイト算出）。25〜39歳の未婚者は男性が女性の約{ratio}倍です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の<strong>とやまマリッジサポートセンター（adoor）</strong>は、市内のあおーよで出張登録会が開かれたことがあります。民間の結婚相談所の費用は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額で125,400円〜709,500円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">黒部市の結婚支援の全体像</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              黒部市の結婚支援は、企画政策室 地域協働課が担当しています（電話 0765-54-1272。窓口はくろべ市民交流センター「あおーよ」2階の移住・人つなぎ支援センター）。市のページと令和8年度の実施計画書に掲載されている事業を、当サイトが2026年12月5日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>事業</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚支援希望者の登録（くろこん）</td><td className={td}>結婚支援を望む独身者が登録票を提出して登録（対象はおおむね25歳から50歳・婚姻後に黒部市に住む意思がある方）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚支援相談窓口</td><td className={td}>結婚相談員が独身の方やその家族の相談に応じる窓口（予約制）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市主催の婚活イベント</td><td className={td}>令和8年度は1回の計画。2026年11月23日に交流会を開催</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>出会いの場の創出事業</td><td className={td}>地域で実績のある民間団体3団体に委託し、体験型の出会いイベントを3回開催する計画</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>三市連携婚活支援事業</td><td className={td}>魚津市・滑川市と連携した婚活イベント（年3回）とスキルアップセミナー（3回）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>adoorへの登録支援</td><td className={td}>市の結婚支援登録者にadoorの初回登録料10,000円を市が負担する計画（25名分）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚後の支援</td><td className={td}>結婚新生活支援補助金（最大30万円）、オリジナル婚姻届と記念写真台紙</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の計画書では、過去の事業で見えた課題として「男性に比べて女性の参加希望者が少ない」ことを挙げ、女性が参加しやすいテーマ（カフェ、料理、スイーツなど）を設定する方針が示されています。また、市の結婚支援の全体像として、2020年国勢調査による15歳以上の未婚率は男性31.1%・女性17.9%で、2015年より男女とも上昇していると記載されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHIEN_URL} {...ext}>黒部市「黒部市結婚支援事業」（2026年5月1日更新）</a>・<a href={KOFUKIN_URL} {...ext}>「地域少子化対策重点推進交付金」（2026年11月20日更新）</a>添付の<a href={PLAN_KONKATSU_URL} {...ext}>令和8年度地域少子化対策重点推進事業（婚活）</a>（いずれも2026年12月5日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚支援希望者（くろこん）の登録と結婚支援相談窓口</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録できる人</td><td className={td}>結婚を希望する独身者で、婚姻後に黒部市に住む意思がある、おおむね25歳から50歳までの男女</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>提出するもの</td><td className={td}>登録票（基本情報・お相手への希望）、誓約書、顔写真付きの身分証明書の写し、写真（L判・3か月以内に撮影）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>提出先</td><td className={td}>結婚支援相談窓口、くろべ結婚応援サポーター「こいさぽ」、またはくろべ市民交流センター「あおーよ」2階 移住・人つなぎ支援センター（登録用紙もここで入手可能）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>費用</td><td className={td}>市のページに登録料の記載はなく、当サイトでは確認できませんでした</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の「結婚相談」のページ（2021年7月15日更新）では、結婚相談員が独身の方やその家族の相談に応じる結婚支援相談窓口を、毎月3回（原則として第2・第4土曜の9時30分〜12時、第3水曜の14時〜16時30分、1件30分）、市役所の市民交流サロンまたはコラーレの会議室で開設すると案内されています。予約先もこのページに掲載されています。ただし、掲載されている開設日の一覧は令和3年度のもので、現在の開設日程は確認できませんでした。令和8年度の計画書には結婚支援相談員による相談体制が引き続き記載されているため、利用を考えている方は事前に地域協働課へ確認するのが確実です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHIEN_URL} {...ext}>黒部市「黒部市結婚支援事業」（2026年5月1日更新）</a>・<a href={TOROKU_PDF_URL} {...ext}>同 登録様式一式（PDF）</a>・<a href={SODAN_URL} {...ext}>「結婚相談」（2021年7月15日更新）</a>（いずれも2026年12月5日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">2026年度の黒部市の婚活イベントと三市連携事業</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              2026年11月23日（月・祝）に、黒部市主催の「恋する香りをつくろう♡オリジナルアロマスプレー＆スイーツ交流会」がくろべ市民交流センターあおーよで開催されました。内容と条件は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（市のお知らせから転記）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>内容</td><td className={td}>男女別室のコミュニケーション講座のあと、男女ペアでアロマスプレーを作り、スイーツとコーヒーでグループトーク。後半にフリータイムと連絡先交換の時間</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加資格</td><td className={td}>概ね25歳〜35歳の独身男女（男性は富山県在住者のみ）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>費用</td><td className={td}>男性1,500円、女性1,000円（税込）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>定員</td><td className={td}>当初は男女各10名程度。女性の応募が多かったため、男女とも16名に増枠（10月15日追記）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の令和8年度の計画書では、このほかに次の事業が予定されています。三市連携の婚活イベントは、TOYAMATCHなどを通じて参加を促し、参加者には県のとやまマリッジサポートセンターへの登録を案内するとされています。令和7年度の三市連携イベントの参加者は121人（見込み）、イベントでの引き合わせ成立者数は23人（見込み）と記載されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>事業（令和8年度計画）</th><th className={th}>回数・定員</th><th className={th}>参加費の予定額</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>三市連携の婚活イベント（BBQ・パーティーなど）</td><td className={td}>年3回・各回男女各15人</td><td className={td}>男性4,000円、女性1,000円または2,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>三市連携のスキルアップセミナー（コミュニケーション・魅力アップ）</td><td className={td}>3回・定員30人（男女各10人）</td><td className={td}>計画書に記載なし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間団体に委託する出会いイベント（軽スポーツ・クッキングなど）</td><td className={td}>3回・各回30名（男女各15名）</td><td className={td}>計画書に記載なし</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2026年12月5日時点で、市のお知らせ「黒部市婚活イベント情報」（2026年9月24日更新）には「開催日程が決まり次第、掲載いたします」とだけ掲載されており、今後の個別の日程は確認できませんでした。実際の条件と参加費は、各回の募集ページでご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={EVENT_1123_URL} {...ext}>黒部市「恋する香りをつくろう♡オリジナルアロマスプレー＆スイーツ交流会」（2026年10月15日更新）</a>・<a href={EVENT_INFO_URL} {...ext}>「黒部市婚活イベント情報」（2026年9月24日更新）</a>・<a href={PLAN_KONKATSU_URL} {...ext}>令和8年度地域少子化対策重点推進事業（婚活）</a>（いずれも2026年12月5日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚新生活支援補助金（最大30万円）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目（令和8年度）</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助上限</td><td className={td}>30万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚姻届の受理日</td><td className={td}>令和8年1月1日〜令和9年3月31日</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>年齢・所得</td><td className={td}>夫婦ともに婚姻日の年齢が39歳以下／夫婦の合計所得が500万円未満（貸与型奨学金を返済している場合は年間返済額を控除して計算）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>令和8年4月1日〜令和9年3月31日に支払った住宅取得費、家賃・共益費・敷金・礼金・仲介手数料、リフォーム費用（外構工事・家電購入費等は対象外）、引越業者・運送業者への支払い</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座の受講</td><td className={td}>①ライフデザイン支援、②プレコンセプションケアに関する講座、③医療機関への妊娠・出産に係る相談、④共家事・共育て講座のいずれか（①または④の受講は必須）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>その他の要件</td><td className={td}>申請時に夫婦の住所が市内／交付を受けた日から1年以上市内に住む意思がある／夫婦とも市税等の滞納がない／過去に同類の補助金（市の若年世帯向けの住宅取得・移住者向け賃貸住宅の補助金を含む）を受けていない</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              黒部市の補助は上限30万円の1区分で、夫婦ともに29歳以下の世帯を対象とした60万円の区分は設けられていません（市の計画書では29歳以下の上限額を使う世帯を0世帯として積算）。隣接する<Link href="/knowledge/nyuzen/" className="text-[#A08447] underline">入善町</Link>は最大60万円で、居住する市町によって補助額が異なります。市の計画書では、令和8年度の支給見込みを6世帯としており、当初の3件から令和8年9月時点の申請・相談件数を踏まえて増やしたと記載されています（令和7年度の申請見込みは2世帯）。
            </p>
            <p>
              申請には、交付申請書兼実績報告書、婚姻届受理証明書または婚姻後の戸籍謄本、住民票、夫婦の所得証明書、市税等に滞納がないことの証明書などが必要です。問い合わせ先は、くろべ市民交流センター内の移住・人つなぎ支援センター（電話 0765-54-1272）です。このほか、黒部市に婚姻届を提出したすべての方に、オリジナル婚姻届と同じデザインの記念写真台紙が贈られます。市役所1階には記念撮影用のパネルも設置されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>黒部市「黒部市結婚新生活支援補助金」（2026年5月1日更新）</a>・<a href={SHINSEIKATSU_PDF_URL} {...ext}>同 チラシ（PDF）</a>・<a href={PLAN_SHINSEIKATSU_URL} {...ext}>令和8年度地域少子化対策重点推進事業（結婚新生活）</a>・<a href={KONINTODOKE_URL} {...ext}>「黒部市オリジナル婚姻届」（2021年2月2日更新）</a>（いずれも2026年12月5日確認）。結婚祝い金の制度は、市のページでは確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">黒部市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）の市区町村別の表から、黒部市と富山県の婚姻件数、黒部市の出生数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>黒部市 婚姻件数</th><th className={th}>黒部市 出生数</th><th className={th}>富山県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.kurobe}件</td><td className={td}>{t.kurobeBirth}人</td><td className={td}>{t.toyama.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              黒部市の婚姻件数は2019年の{first.kurobe}件から2025年の{last.kurobe}件へ、約{kurobeDrop}%減りました。同じ期間の富山県全体の減少率は約{toyamaDrop}%です（いずれも当サイト算出）。富山県全体は2023年を底に横ばいですが、黒部市は2021年を除いて毎年減少しています。2025年の{last.kurobe}件は、1か月あたり約{perMonth}件に相当します。減少の理由はこの統計からは断定できません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>新川地域の市町（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {neighbors.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage}件</td><td className={td}>{v.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              三市連携の相手である魚津市・滑川市を合わせると、3市の2025年の婚姻件数は合計355件です（当サイト算出）。市単独より広い範囲で出会いの場を設ける三市連携の考え方は、こうした規模の差からも理解できます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（16富山県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2024_URL} {...ext}>同 2024年</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2023年の同表（いずれも2026年12月5日確認）。減少率・合計・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">黒部市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>黒部市 男性</th><th className={th}>黒部市 女性</th><th className={th}>富山県 男性</th><th className={th}>富山県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.kM}</td><td className={td}>{c.kF}</td><td className={td}>{c.tM}</td><td className={td}>{c.tF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。黒部市の男性は25〜29歳で77.4%（富山県74.2%・全国72.9%）と県を上回る一方、30〜34歳では48.9%と県（49.8%）をやや下回ります。女性は25〜49歳のどの年代も県・全国より低い水準です。
            </p>
            <p>
              黒部市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。同じ年代の人口そのものも男性が多くなっています（25〜29歳で男性1,020人・女性755人）。市の計画書でも女性の参加者が少ないことが課題に挙げられており、男性は市内に限らず、県のセンターやオンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月5日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>黒部市 結婚支援希望者の登録・相談窓口</td><td className={td}>市のページに費用の記載なし（当サイトでは確認できず）</td><td className={td}>登録・結婚相談員への相談、市の婚活イベントへの参加</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>とやまマリッジサポートセンター（adoor）</td><td className={td}>入会時10,000円（2年間有効。20代までは無料）、お引き合わせ時2,000円／回</td><td className={td}>会員制のマッチングシステムで検索し、サポーター同席でお引き合わせ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜709,500円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              adoorは結婚を誠実に希望する18歳以上の独身の方が対象で、2026年12月5日時点のトップページには会員数694人、成婚数186組と表示されています。入会手続きは通常、富山県民会館などへの来所が必要ですが、2026年9月5日には黒部市のあおーよで出張登録会（先着5名）が開かれました。料金・会場・入会手続きの詳細は、当サイトの<Link href="/knowledge/toyama/" className="text-[#A08447] underline">富山県の結婚相談所と県の結婚支援（adoor）</Link>で整理しています。担当者との継続的な面談や交際中の細かな助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。なお、当サイトの相談所データベースには、2026年12月5日時点で富山県内の結婚相談所の収録はありません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>・<Link href="/compare/" className="underline">料金比較</Link>）。公的な支援の内容は、<a href={ADOOR_KUROBE_URL} {...ext}>黒部市「adoor（とやまマリッジサポートセンター）会員募集＆あおーよで『出張登録会』を開催！」（2026年7月31日更新）</a>・<a href={MSC_KUROBE_URL} {...ext}>とやまマリッジサポートセンター「出張登録会in黒部市」（2026年8月14日）</a>・<a href={MSC_OMIAI_URL} {...ext}>同「マッチングシステム」</a>・<a href={MSC_TOP_URL} {...ext}>同 トップページ</a>で2026年12月5日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/toyama/" className={pill}>富山県の結婚支援（adoor）</Link>
            <Link href="/knowledge/nyuzen/" className={pill}>入善町の婚活支援</Link>
            <Link href="/knowledge/asahi-toyama/" className={pill}>朝日町（富山県）の婚活支援</Link>
            <Link href="/knowledge/ishikawa/" className={pill}>石川県の結婚支援</Link>
            <Link href="/knowledge/niigata/" className={pill}>新潟県の結婚支援</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
            <Link href="/compare/online/" className={pill}>オンライン型の結婚相談所</Link>
            <Link href="/knowledge/inabe/" className={pill}>いなべ市の婚活支援</Link>
            <Link href="/knowledge/shiso/" className={pill}>宍粟市の婚活支援</Link>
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

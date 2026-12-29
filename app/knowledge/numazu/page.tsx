import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-03 確認）。
// ・「沼津の出逢い応援課」の位置づけ・担当課（政策推進部ぬまづプロモーション課プロモーション戦略室・電話）・新着情報：沼津市「沼津の出逢い応援課」（2026年10月28日更新）・「沼津の出逢い応援課とは」（2025年4月1日更新）
// ・縁結び隊（市の出会いイベントで助言・運営支援を行うボランティア）・掲載隊員6名・令和6年5月30日に主な活動をマッチング支援からイベント企画・運営補助に変更・令和5年度の出会いイベント実績（応募者 男性80人・女性38人、マッチング19組）：沼津市「縁結び隊のご紹介」（2026年4月1日更新）
// ・縁結び隊の結婚相談者の成婚は令和4年7月の「成婚第15号」まで掲載：沼津市「縁結び隊 これまでの活動状況」（2024年6月5日更新）
// ・2026年12月6日「焚き火カフェ×出会い交流イベント」（会場・対象・男女各10名程度・参加料1,000円・申込期限11月20日17時・抽選・連絡先交換は2人まで）：沼津市 イベントページ（2026年10月28日更新）
// ・2026年8月1日「スポーツ×出会い交流イベント」（沼津市総合体育館・参加料無料・申込終了）：沼津市 イベントページ（2026年8月3日更新）
// ・2026年9月13日「ぬまづ恋旅×出会い交流イベント」（20〜39歳・参加料2,000円・新宿発着バス・企業版ふるさと納税が財源）：沼津市 イベントページ（2026年9月14日更新）
// ・令和8年度実施計画書（沼津市人生のパートナー探し応援事業：総事業費3,711,030円・イベント／セミナー年4回予定・イベント等参加者数55人（R6年度）→目標60人・引き合わせ成立19組（R6年度）→目標20組・登録料優待の見込 1年会員11件・2年会員10件。結婚新生活支援事業：総事業費8,400,000円・新規20世帯見込・令和7年度申請26世帯見込（12月まで実績23世帯）・支給世帯実績／見込世帯数162.5%（R7年度見込））：沼津市「令和8年度地域少子化対策重点推進交付金事業実施計画書」（PDF）
// ・沼津市結婚新生活支援補助金（対象要件1〜9・上限30万円／60万円・対象経費・受付期限 令和9年3月31日・先着順）：沼津市「沼津市結婚新生活支援補助金」（2026年6月17日更新）
// ・県内28市町で結婚新生活支援を実施（沼津市を含む）・補助上限の年齢区分：静岡県「結婚・妊娠・共育ての相談機会提供・支援プログラム（結婚新生活支援事業）」（2026年6月30日更新）
// ・しずおかマリッジの会員募集・料金（1年10,000円・2年16,000円）・沼津市の登録優待制度（令和8年4月1日開始・39歳以下・半額・令和8年度分は予算額に達したため終了）・所在地・開所時間・電話：沼津市「結婚支援拠点『しずおかマリッジ』の会員を募集しています」（2026年12月14日更新・2026-12-24 確認）
// ・しずおかマリッジの入会条件・本登録に必要な書類・会員数1,221名等（令和8年10月31日時点）・静岡県と35市町が提供・受託企業：しずおかマリッジ「ご登録までの流れ」・トップページ・「しずおかマリッジについて」
// ・登録優待制度の導入市町12市町・沼津市の申請期間（R8.4.1〜R9.2.28）と要件：しずおかマリッジ「登録優待制度のご案内」（2026年12月1日掲載）
// ・しずおかマリッジの婚活イベント一覧（2026年12月13日 市町連携出会いイベントVol.9 等）：しずおかマリッジ「イベント・セミナー一覧」
// ・県と市町が運営する結婚支援拠点であること：静岡県「しずおか出会い応援事業」（2026年6月24日更新）
// ・沼津市社会福祉協議会の結婚相談（相談日・時間・会場・申込書類・無料・紹介の流れ・有効期限3年）：沼津市社会福祉協議会「結婚相談」「相談」のページ・「結婚相談のご案内」（PDF）
// ・2026年10月25日の結婚相談特別登録会（20〜40代・定員男女8名ずつ・参加費無料）：同協議会「結婚相談特別登録会のご案内」（PDF）
// ・婚姻件数（沼津市・静岡県、2016〜2025年）：厚生労働省「人口動態統計 中巻 総覧 第２表（静岡県）」各年（e-Stat）。増減率・県内に占める割合・月平均は当サイト算出
// ・戸籍取扱件数（婚姻、令和6年度1,705件）：沼津市統計書 令和7年版「5 戸籍取扱件数」（資料 市民課）
// ・年齢階級別配偶関係別人口（沼津市、令和2年国勢調査）：沼津市統計書 令和7年版「12 年齢階級別配偶関係別人口」（PDF）。未婚率（配偶関係不詳を除いて算出）・人数の合計・倍率は当サイト算出
// ・住所が沼津市の結婚相談所7件：当サイトDB data-agencies-shizuoka.json（Googleマップの公開情報をもとに2026年9月8日調査）。7件とも口コミ3件以上のため /agency/ の詳細ページあり
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.numazu.shizuoka.jp";
const DEAI_TOP_URL = `${CITY}/deai/index.htm`;
const DEAI_TOWA_URL = `${CITY}/deai/towa/index.htm`;
const ENMUSUBI_URL = `${CITY}/deai/enmusubi/index.htm`;
const ENMUSUBI_JISSEKI_URL = `${CITY}/deai/enmusubi/jisseki.htm`;
const EVENT_INDEX_URL = `${CITY}/deai/event/index.htm`;
const EVENT_1206_URL = `${CITY}/deai/event/r08/event1206/index.htm`;
const EVENT_0801_URL = `${CITY}/deai/event/r08/event0801/index.htm`;
const EVENT_0913_URL = `${CITY}/deai/event/r08/event0913/index.htm`;
const SHIEN_URL = `${CITY}/deai/shien/index.htm`;
const KEIKAKU_PDF = `${CITY}/deai/shien/doc/r8keikakusyo.pdf`;
const CITY_MSC_URL = `${CITY}/deai/topics/supportcenter.htm`;
const TOUKEISHO_URL = `${CITY}/shisei/profile/tokei/r07data/item2.htm`;
const TOUKEISHO_PDF = `${CITY}/shisei/profile/tokei/r07data/i2/it2-all.pdf`;
const SHAKYO_MARRIAGE_URL = "https://www.numazu-shakyo.jp/marriage.html";
const SHAKYO_SOUDAN_URL = "https://www.numazu-shakyo.jp/soudan.html";
const SHAKYO_PDF = "https://www.numazu-shakyo.jp/pdf/marriage.pdf";
const SHAKYO_TOUROKU_PDF = "https://www.numazu-shakyo.jp/pdf/marriage_touroku_R8.pdf";
const MSC_TOP_URL = "https://www.shizuoka-msc.jp/";
const MSC_ABOUT_URL = "https://www.shizuoka-msc.jp/about/";
const MSC_FLOW_URL = "https://www.shizuoka-msc.jp/flow/";
const MSC_YUTAI_URL = "https://www.shizuoka-msc.jp/news/tourokuyutai/";
const MSC_EVENT_URL = "https://www.shizuoka-msc.jp/event/eventlist.php";
const PREF_DEAI_URL = "https://www.pref.shizuoka.jp/kodomokyoiku/kodomokosodate/shoshika/1022150.html";
const PREF_SHINSEI_URL = "https://www.pref.shizuoka.jp/kodomokyoiku/kodomokosodate/shoshika/1022149.html";
const ESTAT = "https://www.e-stat.go.jp/stat-search/file-download?fileKind=1&statInfId=";
const ESTAT_2025_URL = `${ESTAT}000040503614`;
const ESTAT_2024_URL = `${ESTAT}000040320350`;
const ESTAT_2016_URL = `${ESTAT}000032027027`;

// 人口動態統計 中巻 総覧 第２表（静岡県）各年から転記
const vital = [
  { year: 2016, numazu: 964, pref: 17083 },
  { year: 2017, numazu: 904, pref: 16573 },
  { year: 2018, numazu: 832, pref: 15768 },
  { year: 2019, numazu: 851, pref: 15848 },
  { year: 2020, numazu: 728, pref: 13846 },
  { year: 2021, numazu: 738, pref: 13341 },
  { year: 2022, numazu: 683, pref: 13127 },
  { year: 2023, numazu: 678, pref: 12387 },
  { year: 2024, numazu: 637, pref: 12316 },
  { year: 2025, numazu: 632, pref: 12440 },
];

// 沼津市統計書 令和7年版 表12（令和2年国勢調査）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", mRate: "75.7%", mNum: 3030, fRate: "60.1%", fNum: 2070 },
  { age: "30〜34歳", mRate: "54.2%", mNum: 2339, fRate: "35.0%", fNum: 1358 },
  { age: "35〜39歳", mRate: "41.2%", mNum: 1897, fRate: "24.7%", fNum: 1071 },
  { age: "40〜44歳", mRate: "32.9%", mNum: 1843, fRate: "19.2%", fNum: 1045 },
];

// 当サイトDB（data-agencies-shizuoka.json、2026年9月8日調査）で住所が沼津市の相談所（7件とも口コミ3件以上）
const agencies = [
  { slug: "BAP結婚情報サービス-64db", name: "BAP結婚情報サービス", town: "沼津市大手町" },
  { slug: "サンマリエ静岡沼津-縁結び屋Lashiku-4825", name: "サンマリエ静岡沼津（縁結び屋Lashiku）", town: "沼津市新宿町" },
  { slug: "結婚相談所-婚活エージェント-インディー-5285", name: "結婚相談所 婚活エージェント インディー", town: "沼津市上土町" },
  { slug: "結婚相談所-ハジマリ-Haji-mari-沼津駅前店-0b56", name: "結婚相談所 ハジマリ Haji-mari 沼津駅前店", town: "沼津市大手町" },
  { slug: "ラポールアンカー婚活サロン-沼津の結婚相談所-8e8b", name: "ラポールアンカー婚活サロン", town: "沼津市大手町" },
  { slug: "静岡の結婚相談所Romance-ebbf", name: "静岡の結婚相談所Romance", town: "沼津市白銀町" },
  { slug: "婚活サポートMerry-Marry-メリーマリー-静岡県の結婚相談所-88e0", name: "婚活サポートMerry Marry（メリーマリー）", town: "沼津市下香貫" },
];

export const metadata: Metadata = {
  title: "沼津市で結婚相談所を探す方へ｜社協の無料結婚相談・市の出会いイベント・新婚補助（上限60万円）と民間の費用比較",
  description:
    "沼津市では社会福祉協議会が登録・相談無料の結婚相談を行い、市は出会い交流イベントと結婚新生活支援補助金（上限60万円）を実施しています。しずおかマリッジの市民半額優待（令和8年度分は予算到達で終了）、2016〜2025年の婚姻件数、市内の結婚相談所7件、民間との費用の違いを公式情報で整理しています。",
  alternates: { canonical: "/knowledge/numazu/" },
};

const faqs = [
  {
    q: "沼津市に公的な結婚相談の窓口はありますか？",
    a: "沼津市社会福祉協議会が、サンウェルぬまづ（沼津市日の出町1-15）2階の中会議室で結婚相談を行っています。相談日は毎月第1・第4水曜日と第2日曜日の10時〜15時（12時〜13時を除く。祝日・サンウェルぬまづの休館日は休み）で、登録料・相談料は無料です。お相手の紹介やお見合いを希望する場合は、住民票謄本・写真2枚・認印を持参して登録します。沼津市の「縁結び隊」は、令和6年5月に主な活動をマッチング支援から市の出会いイベントの企画・運営補助に変更しています。",
  },
  {
    q: "沼津市の出会い交流イベントには誰が参加できますか？",
    a: "2026年12月6日（日）の「焚き火カフェ×出会い交流イベント」（泊まれる公園 inn the park 沼津）の場合、男性は沼津市に在住・在勤・在学している20歳以上40歳以下の独身の方、女性は20歳以上40歳以下の独身の方が対象で、定員は男女各10名程度、参加料は1,000円でした（この回は開催済みです）。対象条件は回ごとに異なるため、市の「婚活イベント紹介」のページで各回の案内をご確認ください。",
  },
  {
    q: "沼津市の結婚新生活支援補助金はいくらですか？",
    a: "婚姻日に夫婦ともに39歳以下の場合は上限30万円、夫婦ともに29歳以下の場合は上限60万円です。令和8年1月1日〜令和9年3月31日に婚姻届が受理されたこと、令和7年中の夫婦の所得の合計が500万円未満であること、指定の講座の受講などが要件です。対象経費は令和8年4月1日以降に支払った住居費（取得・リフォーム・賃借）と引越費用で、申請は令和9年3月31日まで（書類必着）の先着順、予算額に達した時点で受付を終了します。",
  },
  {
    q: "しずおかマリッジは沼津市民だといくらで利用できますか？",
    a: "通常の利用料金は1年間10,000円、2年間16,000円です。沼津市の登録優待制度（会員登録・更新時に39歳以下などの条件を満たす市民は1年間5,000円・2年間8,000円）は、令和8年度分が予算額に達したため終了したと市のページで案内されています（2026年12月14日更新、2026年12月24日確認）。現在は通常料金での登録になります。",
  },
  {
    q: "沼津市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計によると、2025年の沼津市の婚姻件数は632件で、2016年（964件）から約34%減少しています（当サイト算出）。同じ期間の静岡県全体の減少率は約27%で、沼津市の減少幅は県全体より大きくなっています。",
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
  headline: "沼津市で結婚相談所を探す方へ：社会福祉協議会の無料結婚相談、市の出会い交流イベントと結婚新生活支援補助金、しずおかマリッジ、婚姻件数の推移と民間の結婚相談所との比較",
  description:
    "沼津市社会福祉協議会の結婚相談、沼津市の出会い交流イベント・縁結び隊・結婚新生活支援補助金、しずおかマリッジの料金と沼津市の登録優待制度、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、市内の結婚相談所と民間の費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-03",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/numazu/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "沼津市の結婚相談所と婚活支援", item: "https://mu-su-bi-ba.com/knowledge/numazu/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeNumazu() {
  const first = vital[0];
  const last = vital[vital.length - 1];
  const numazuChange = ((1 - last.numazu / first.numazu) * 100).toFixed(1);
  const prefChange = ((1 - last.pref / first.pref) * 100).toFixed(1);
  const share = ((last.numazu / last.pref) * 100).toFixed(1);
  const perMonth = (last.numazu / 12).toFixed(0);
  const sumM = census.slice(0, 3).reduce((s, c) => s + c.mNum, 0);
  const sumF = census.slice(0, 3).reduce((s, c) => s + c.fNum, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "沼津市の結婚相談所と婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          沼津市で結婚相談所を探す方へ｜社会福祉協議会の無料結婚相談、市の出会いイベントと新婚補助、婚姻件数の推移と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月29日（12月6日のイベントの終了を沼津市公式サイトで確認）。前回更新: 2026年12月3日（沼津市の「沼津の出逢い応援課」・結婚新生活支援補助金・交付金実施計画書、沼津市社会福祉協議会の結婚相談、しずおかマリッジ、静岡県の結婚支援事業、人口動態統計は、同日に各公式サイトで確認。未婚率は沼津市統計書に掲載の令和2年国勢調査から算出）</p>

        <CenterStopNotice center="shizuoka" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />沼津市には無料の結婚相談窓口があり、市は出会いイベントと新婚世帯への補助で結婚を支援しています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>沼津市社会福祉協議会</strong>が、サンウェルぬまづで登録料・相談料無料の結婚相談を行っています（毎月第1・第4水曜日、第2日曜日）。登録するとお相手の申込カードを閲覧でき、相談員を通じて紹介を受けられます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>沼津市は「沼津の出逢い応援課」のサイトで<strong>出会い交流イベント</strong>を案内しています。2026年度は8月（スポーツ・無料）、9月（バスツアー・2,000円）、12月（焚き火カフェ・1,000円）の開催が掲載されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、夫婦ともに39歳以下などの条件で<strong>結婚新生活支援補助金（上限30万円、夫婦ともに29歳以下は上限60万円）</strong>を申請できます。県の「しずおかマリッジ」の39歳以下の沼津市民向け半額優待（1年5,000円）は、<strong>令和8年度分が予算額に達したため終了</strong>しています（2026年12月24日確認）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の沼津市の婚姻件数は<strong>{last.numazu}件</strong>で、2016年から約{Math.round(Number(numazuChange))}%減少しています。担当者からの紹介や交際中の助言を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">沼津市から利用できる公的な結婚支援の一覧（2026年12月3日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>支援</th><th className={th}>運営</th><th className={th}>内容と費用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚相談</td><td className={td}>沼津市社会福祉協議会</td><td className={td}>相談員による相談と、登録者同士の紹介・お見合いの仲介。登録料・相談料は無料</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>出会い交流イベント</td><td className={td}>沼津市（ぬまづプロモーション課）</td><td className={td}>2026年度は無料〜2,000円。縁結び隊（市公認の婚活サポーター）が参加し、会話の補助などを行う</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>しずおかマリッジ</td><td className={td}>静岡県と県内市町（運営受託 株式会社東海道シグマ）</td><td className={td}>マッチングシステムと相談員による結婚相談・婚活イベント。1年10,000円（沼津市民向けの半額優待は令和8年度分が終了）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚新生活支援補助金</td><td className={td}>沼津市</td><td className={td}>新婚世帯の住居費・引越費用を上限30万円（夫婦ともに29歳以下は60万円）まで補助</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の結婚支援の窓口は、政策推進部ぬまづプロモーション課プロモーション戦略室（電話 055-934-4839）です。市は婚活関連の情報を「沼津の出逢い応援課」のサイトに集約しており、社会福祉協議会や民間団体が主催するイベントもあわせて掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={DEAI_TOP_URL} {...ext}>沼津市「沼津の出逢い応援課」（2026年10月28日更新）</a>・<a href={DEAI_TOWA_URL} {...ext}>「沼津の出逢い応援課とは」（2025年4月1日更新）</a>・<a href={SHAKYO_MARRIAGE_URL} {...ext}>沼津市社会福祉協議会「結婚相談」</a>・<a href={MSC_TOP_URL} {...ext}>しずおかマリッジ トップページ</a>・<a href={SHIEN_URL} {...ext}>沼津市「沼津市結婚新生活支援補助金」（2026年6月17日更新）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">沼津市社会福祉協議会の結婚相談（無料）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相談日・時間</td><td className={td}>毎月第1・第4水曜日、第2日曜日の10時〜15時（12時〜13時を除く）。祝日・サンウェルぬまづの休館日・年末年始は休み。大雨・暴風等の警報発令時は中止</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>サンウェルぬまづ（沼津市日の出町1-15）2階 中会議室</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>費用</td><td className={td}>相談申込料・相談料は無料（お見合いの際の飲物代等は双方で負担）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録に必要なもの</td><td className={td}>住民票謄本1通（家族全員の記載があり3か月以内、マイナンバーの記載なし）、写真2枚（パスポートサイズ1枚・L判のスナップ写真1枚）、認印</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>紹介の流れ</td><td className={td}>登録後、相手側の申込者カードを閲覧し、希望するお相手を相談員に申し出る。お相手が応じた場合に日時を調整して紹介。交際中は月1回程度、交際の状況を相談員に連絡</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>有効期限</td><td className={td}>受付日から3年間（更新可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>結婚相談所直通 080-8493-7220／協議会 055-922-1500</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2026年度は、10月25日（日）に20〜40代の方を対象とした「結婚相談特別登録会」（定員男女8名ずつ、参加費無料）も開かれました。紹介を受けるには来所での登録が必要で、相談員を通じてお相手と引き合わせる形式です。年齢や居住地の登録条件は、公式サイトと案内資料では確認できませんでした（2026年12月3日時点）。利用を検討する場合は、事前に協議会へお問い合わせください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHAKYO_MARRIAGE_URL} {...ext}>沼津市社会福祉協議会「結婚相談」</a>・<a href={SHAKYO_SOUDAN_URL} {...ext}>「相談」</a>・<a href={SHAKYO_PDF} {...ext}>「結婚相談のご案内」（PDF）</a>・<a href={SHAKYO_TOUROKU_PDF} {...ext}>「結婚相談特別登録会のご案内」（PDF）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">沼津市の出会い交流イベントと縁結び隊</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              「沼津の出逢い応援課」に掲載されている2026年度（令和8年度）の市主催イベントは次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>イベント・会場</th><th className={th}>対象・参加料</th><th className={th}>状況</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年8月1日（土）</td><td className={td}>スポーツ×出会い交流イベント（沼津市総合体育館 武道場）</td><td className={td}>男女各10名程度。男性は市内在住・在勤・在学の20〜40歳、女性は20〜40歳の独身の方。無料</td><td className={td}>開催済み</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年9月13日（日）</td><td className={td}>ぬまづ恋旅×出会い交流イベント（沼津リバーサイドホテル、沼津港、伊豆・三津シーパラダイスほか）</td><td className={td}>20〜39歳の独身男女。1人2,000円。新宿発着のバスあり</td><td className={td}>終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年12月6日（日）14時〜16時45分</td><td className={td}>焚き火カフェ×出会い交流イベント（泊まれる公園 inn the park 沼津）</td><td className={td}>男女各10名程度。男性は市内在住・在勤・在学の20〜40歳、女性は20〜40歳の独身の方。1,000円（飲み物・軽食代）</td><td className={td}>開催済み</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市のイベントでは、最後に「連絡先交換カード」に連絡先を交換したい相手を記入する方式がとられており、連絡先は2人まで渡すことができます。9月のバスツアーは、明治安田生命保険相互会社からの企業版ふるさと納税を財源として実施されました。
            </p>
            <p>
              市の令和8年度の交付金実施計画書では、出会いに関するイベント・セミナーを年4回（1回あたり男女計10名程度）開く予定とされています。同計画書に記載された実績は、令和6年度のイベント等の参加者数55人、引き合わせ成立19組で、令和8年度の目標はそれぞれ60人・20組です。
            </p>
            <p>
              「縁結び隊」は、市の出会いイベントで助言や運営支援を行うボランティアの“地域の仲人さん”で、2026年12月3日時点で市のページには6名が掲載されています。縁結び隊は令和6年5月に主な活動をマッチング支援からイベントの企画・運営補助に変更しており、それ以前の結婚相談では、令和4年7月の入籍が「成婚第15号」として報告されています。令和5年度の市の出会いイベントは、応募者が男性80人・女性38人、マッチングが19組でした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={EVENT_INDEX_URL} {...ext}>沼津市「婚活イベント紹介」（2026年10月28日更新）</a>・<a href={EVENT_0801_URL} {...ext}>「スポーツ×出会い交流イベント」（2026年8月3日更新）</a>・<a href={EVENT_0913_URL} {...ext}>「ぬまづ恋旅×出会い交流イベント」（2026年9月14日更新）</a>・<a href={EVENT_1206_URL} {...ext}>「焚き火カフェ×出会い交流イベント」（2026年10月28日更新）</a>・<a href={KEIKAKU_PDF} {...ext}>「令和8年度地域少子化対策重点推進交付金事業実施計画書」（PDF）</a>・<a href={ENMUSUBI_URL} {...ext}>「縁結び隊のご紹介」（2026年4月1日更新）</a>・<a href={ENMUSUBI_JISSEKI_URL} {...ext}>「縁結び隊 これまでの活動状況」（2024年6月5日更新）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">しずおかマリッジと沼津市の登録優待制度</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              「しずおかマリッジ」は、静岡県と35市町が提供する結婚支援サービスで、県のページでは県と市町が運営する結婚支援拠点と説明されています。会員はスマートフォンやパソコンでお相手を検索してお見合いを申し込み、相談員にプロフィール作成や交際中の悩みを相談できます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会条件</td><td className={td}>結婚を希望し自ら婚活をする意思のある20歳以上の独身の方で、静岡県内在住・在勤または将来的に静岡県への移住を考えている方。スマートフォンまたはパソコンを操作できること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>利用料金</td><td className={td}>1年会員10,000円、2年会員16,000円（途中退会や未利用の場合も返金なし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>沼津市の登録優待</td><td className={td}>会員登録（更新）時に39歳以下で市税等の滞納がなく、過去に優待を受けていない沼津市民は半額（1年5,000円・2年8,000円）。令和8年4月1日開始。<strong>令和8年度分は予算額に達したため終了</strong>（沼津市 2026年12月14日更新、2026年12月24日確認）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>本登録に必要なもの</td><td className={td}>写真付きの身分証明書、独身証明書（発行から3か月以内。戸籍抄本で代用可）、直近の所得を確認できる書類、本人の写真1〜2枚。面談はオンラインも可</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会員数など</td><td className={td}>会員数1,221名（累計4,908名）、お見合い成立9,973件、交際成立574件、成婚数130件（令和8年10月31日時点）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>センター</td><td className={td}>静岡市葵区御幸町8-1 JADEビル4階。月〜水曜日12時〜20時、土・日曜日・祝日10時〜18時。電話 0120-005-342</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              センターは静岡市にありますが、面談はオンラインでも受けられるため、沼津市から来所せずに登録手続きを進めることもできます。しずおかマリッジのイベント一覧には、2026年12月13日（日）に長岡中央公民館（あやめ会館）の会員限定「市町連携出会いイベントVol.9」（30〜40歳前後）などが掲載されていました（2026年12月3日時点。この回は開催日を過ぎています）。登録優待制度は県内12市町が導入しており、近隣では三島市・富士市・裾野市も実施しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_MSC_URL} {...ext}>沼津市「結婚支援拠点『しずおかマリッジ』の会員を募集しています」（2026年12月14日更新・2026年12月24日確認）</a>・<a href={MSC_FLOW_URL} {...ext}>しずおかマリッジ「ご登録までの流れ」</a>・<a href={MSC_ABOUT_URL} {...ext}>「しずおかマリッジについて」</a>・<a href={MSC_YUTAI_URL} {...ext}>「登録優待制度のご案内」（2026年12月1日掲載）</a>・<a href={MSC_EVENT_URL} {...ext}>「イベント・セミナー一覧」</a>・<a href={PREF_DEAI_URL} {...ext}>静岡県「しずおか出会い応援事業」（2026年6月24日更新）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">沼津市結婚新生活支援補助金（2026年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助上限額</td><td className={td}>婚姻日に夫婦ともに39歳以下：30万円／夫婦ともに29歳以下：60万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>令和8年1月1日〜令和9年3月31日に婚姻届が受理されたこと／令和7年中の夫婦の所得の合計が500万円未満（貸与型奨学金の返済額は控除）／申請時の夫婦の住所が申請に係る住宅であること／交付決定から1年以上定住する意思があること／市税等の滞納がないこと</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座等の受講</td><td className={td}>夫婦のいずれもが、ライフデザイン支援講座・プレコンセプションケアに関する講座・医療機関への妊娠出産に関する相談・共家事共育て講座のいずれかを受講または実施すること（静岡県の講座動画も利用可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>令和8年4月1日〜令和9年3月31日に支払った、婚姻を機とした同居のための市内の住宅の取得・リフォーム・賃借の費用（賃料・敷金・礼金・共益費・仲介手数料）と引越費用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請</td><td className={td}>令和9年3月31日まで（書類必着）。書類がそろった方から先着順で受け付け、予算額に達した時点で終了。マイナポータルでの電子申請も可</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の令和8年度実施計画書では、この事業の総事業費を840万円、新規の申請を20世帯（うち夫婦ともに29歳以下8世帯）と見込んでいます。令和7年度の申請は26世帯の見込み（12月までの実績23世帯）で、支給世帯の実績は見込み世帯数の162.5%に達する見込みと記載されています。先着順で予算額に達した時点で受付が終了するため、対象となる方は早めの申請が目安です。静岡県によると、2026年度は沼津市を含む県内28市町が同様の結婚新生活支援を実施しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHIEN_URL} {...ext}>沼津市「沼津市結婚新生活支援補助金」（2026年6月17日更新）</a>・<a href={KEIKAKU_PDF} {...ext}>「令和8年度地域少子化対策重点推進交付金事業実施計画書」（PDF）</a>・<a href={PREF_SHINSEI_URL} {...ext}>静岡県「結婚・妊娠・共育ての相談機会提供・支援プログラム（結婚新生活支援事業）」（2026年6月30日更新）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">沼津市の婚姻件数の推移（2016〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、沼津市と静岡県全体の婚姻件数を10年分転記しました。人口動態統計は、届け出られた婚姻を住所地で集計した統計です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>沼津市</th><th className={th}>静岡県</th><th className={th}>県内に占める沼津市の割合</th></tr></thead>
                <tbody>
                  {vital.map((v) => (
                    <tr key={v.year} className="border-t border-[#E5DCCF]"><td className={td}>{v.year}年</td><td className={td}>{v.numazu.toLocaleString("ja-JP")}件</td><td className={td}>{v.pref.toLocaleString("ja-JP")}件</td><td className={td}>{((v.numazu / v.pref) * 100).toFixed(1)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の沼津市の婚姻件数{last.numazu}件は、1か月あたり約{perMonth}件、静岡県全体の約{share}%にあたります。2016年からの減少率は沼津市が約{numazuChange}%、静岡県全体が約{prefChange}%で（いずれも当サイト算出）、沼津市の減少幅は県全体より大きくなっています。市の交付金実施計画書でも「婚姻数や出生数をはじめとした指標は減少し続けて」いることが課題として挙げられています。人口構成の変化なども件数に影響しているため、この統計だけで減少の理由は断定できません。
            </p>
            <p>
              なお、沼津市統計書の「戸籍取扱件数」では、令和6年度の婚姻は1,705件と掲載されています。これは市民課が取り扱った戸籍の届出等の件数で、住所地で集計する人口動態統計とは対象が異なるため、このページでは人口動態統計の値を使用しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ESTAT_2025_URL} {...ext}>厚生労働省「人口動態統計 中巻 総覧 第２表（22静岡県）」2025年（e-Stat・CSV、2026年9月30日公開）</a>・<a href={ESTAT_2024_URL} {...ext}>同 2024年</a>・<a href={ESTAT_2016_URL} {...ext}>同 2016年</a>ほか各年・<a href={TOUKEISHO_URL} {...ext}>沼津市統計書 令和7年版「人口」（2026年4月10日更新）</a>（いずれも2026年12月3日確認）。割合・減少率・月平均は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">沼津市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性 未婚率</th><th className={th}>男性 未婚者数</th><th className={th}>女性 未婚率</th><th className={th}>女性 未婚者数</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.mRate}</td><td className={td}>{c.mNum.toLocaleString("ja-JP")}人</td><td className={td}>{c.fRate}</td><td className={td}>{c.fNum.toLocaleString("ja-JP")}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。沼津市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です。2026年8月と12月の市のイベントは、男性のみ市内在住・在勤・在学を条件とし、女性は居住地を問わない募集でした。男性の方は、市のイベントに加えて、県内の方と出会えるしずおかマリッジや、民間の結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TOUKEISHO_PDF} {...ext}>沼津市統計書 令和7年版「12 年齢階級別配偶関係別人口」（PDF・資料 国勢調査、令和2年10月1日現在）</a>（2026年12月3日確認）。未婚率と人数の合計・倍率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">沼津市内の結婚相談所（当サイトのデータベースより）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに2026年9月8日に調査）で、住所が沼津市の結婚相談所は次の7件です。掲載順は順位を示すものではありません。料金やサービス内容は、各相談所の公式情報でご確認ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>所在地（町名）</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.slug} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><Link href={`/agency/${a.slug}/`} className="text-[#A08447] underline">{a.name}</Link></td>
                      <td className={td}>{a.town}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              7件のうち3件は大手町、1件は上土町の住所です。静岡県内の98件の一覧は、<Link href="/area/shizuoka/" className="text-[#A08447] underline">静岡の結婚相談所一覧</Link>に掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※当サイトのデータベースは、Googleマップに掲載された情報をもとに当サイトが調査したもので、2026年9月8日時点の内容です。営業状況は変わる場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>沼津市社会福祉協議会の結婚相談</td><td className={td}>登録料・相談料なし</td><td className={td}>登録者の申込カードを閲覧し、相談員を通じて紹介</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>沼津市の出会い交流イベント（2026年度）</td><td className={td}>1回 無料〜2,000円</td><td className={td}>イベントでの交流と連絡先交換カード</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>しずおかマリッジ</td><td className={td}>1年10,000円・2年16,000円（39歳以下の沼津市民向けの半額優待は令和8年度分が終了）</td><td className={td}>会員自身の検索とビッグデータ分析による紹介、相談員への相談</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、社会福祉協議会の結婚相談と、しずおかマリッジ（市民向けの半額優待は令和8年度分が終了）の併用が選択肢になります。ただし、社会福祉協議会の相談日は月3回で、しずおかマリッジはお相手の検索やお見合いの申込みを会員ご自身で進める部分が大きい仕組みです。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、各公式サイトで2026年12月3日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/shizuoka/" className={pill}>静岡の結婚相談所一覧</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/kichijoji/" className={pill}>吉祥寺（武蔵野市）の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/suginami/" className={pill}>杉並区の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/saikon-age/" className={pill}>再婚の平均年齢</Link>
            <Link href="/knowledge/chiba-station/" className={pill}>千葉駅周辺の結婚相談所</Link>
            <Link href="/knowledge/yamanashi/" className={pill}>山梨県の結婚支援</Link>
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

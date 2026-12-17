import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-07 確認）。
// ・米子市の「婚活サポート・つながりづくり」カテゴリの掲載内容（米子でつながる応援プロジェクト・つながりづくり応援ギフト・Company×Company交流会・島根スサノオマジック応援マッチングイベント・えんトリー登録者募集・出会いサポーター募集）、担当 総合政策課（総合戦略室 0859-23-5319）：米子市「婚活サポート・つながりづくり」
// ・米子でつながる応援プロジェクト（つながりサポーター・サポート企業、小規模（計20名程度）のつながりづくりイベント・20代〜30代の独身男女・本年度6回予定、ふるさと納税活用事業、掲載日 2026年7月22日）：米子市「米子でつながる応援プロジェクト」
// ・つながりづくり応援ギフト（参加者1人あたり500円分のQUOカードPay、おおむね20〜39歳の未婚者・対象地域、男女各1人以上を含む4人以上、開催5日前までに事前申請、終了後3日以内に実績報告、予算上限に達し次第終了、掲載日 2026年7月22日）：米子市「つながりづくり応援ギフト」
// ・特設サイトのイベント Vol.01〜Vol.05（日時・会場・参加費1,000円・定員20名（先着順）・主催 米子市総合政策課・運営 中海テレビ放送）：米子でつながる応援プロジェクト特設サイト（トップ・event/vol01・event/vol05。curl は403のため headless ブラウザで取得）。Vol.04 は開催日（2026年11月14日）経過後も「募集中」の表示
// ・令和8年度 地域少子化対策重点推進交付金の実施計画書（米子でつながる応援事業 4,930,000円・サポーター5名程度・男女各5人×6回、婚活連携事業（鳥取県西部地域）1,101,000円・西部9市町村・男女各10人×3回、出会いの場づくり事業（中海・宍道湖・大山圏域）1,300,000円・12市町村・男女各15人×2回・事業開始 令和2年度、KPI 婚活・繋がりづくり支援事業参加数 R8目標156人・R7見込み78人、婚姻件数612件・婚姻率4.21（R5年））：米子市「令和8年度地域少子化対策重点推進事業に係る計画の公表」（掲載日 2026年6月15日）と個票PDF
// ・島根スサノオマジック応援マッチングイベント（2026年10月31日・11月1日、25〜39歳・各回男女15名、会費6,000円、主催 出会いの場づくり事業実行委員会（米子市・境港市・松江市・出雲市・安来市・鳥取県西部町村会）、対象地域12市町村）：米子市「【応募締切延長】島根スサノオマジック応援★マッチングイベント」（掲載日 2026年9月30日）・同イベント特設サイト
// ・えんトリーが米子市内で開いた交流会（2026年1月23日・10月31日・11月7日・12月13日の内容）：えんトリー公式 イベント情報の各ページ。10月31日の交流会は米子市「Company×Company交流会のご案内」（掲載日 2026年9月7日）でも案内
// ・えんトリー米子センターの所在地・電話・開所時間・休業日：えんトリー公式「センターについて」。会員975名（男631・女344）・成婚数399組（2026年11月末時点）：同「成婚数・会員状況」
// ・結婚新生活支援：鳥取県「結婚・妊娠・共育ての相談機会提供・支援プログラム（旧：結婚新生活支援事業）」の実施市町村一覧（倉吉市・岩美町・若桜町・八頭町・北栄町・伯耆町）に米子市の掲載なし。米子市公式サイト上でも同事業の案内は確認できず（本文に記載）
// ・2019〜2025年の婚姻件数・離婚件数・出生数（米子市・鳥取県）、2025年の婚姻件数・離婚件数（鳥取市・米子市・倉吉市・境港市・鳥取県）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（31鳥取県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年）。減少率・割合は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（米子市・鳥取市・鳥取県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの米子の店舗：out/agency/ に米子市内の店舗ページなし（2026-12-07 時点）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.yonago.lg.jp";
const KONKATSU_CAT_URL = `${CITY}/13687.htm`;
const CONNECT_URL = `${CITY}/48770.htm`;
const GIFT_URL = `${CITY}/48742.htm`;
const COMPANY_NOTICE_URL = `${CITY}/49110.htm`;
const SUSANOO_URL = `${CITY}/47395.htm`;
const PLAN_PAGE_URL = `${CITY}/46183.htm`;
const PLAN_CONNECT_PDF = `${CITY}/secure/61932/kohyo1_r.pdf`;
const PLAN_SEIBU_PDF = `${CITY}/secure/61932/kohyo2_r.pdf`;
const PLAN_KENIKI_PDF = `${CITY}/secure/61932/kohyo3.pdf`;
const CONNECT_SITE_URL = "https://www.yonago-youth-connect.com/";
const CONNECT_VOL05_URL = "https://www.yonago-youth-connect.com/event/vol05";
const SUSANOO_SITE_URL = "https://shimane-deainoba.com/";
const ENTRY_ABOUT_URL = "https://entry-tottori.jp/about/";
const ENTRY_STATUS_URL = "https://entry-tottori.jp/membership-status/";
const ENTRY_EV = "https://entry-tottori.jp/event-seminar/event/";
const PREF_SHINSEIKATSU_URL = "https://www.pref.tottori.lg.jp/262195.htm";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503623";
const VITAL_2024_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040320359";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981487";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 米子でつながる応援プロジェクト特設サイトに掲載されたイベント（2026-12-07 時点）
const connectEvents = [
  { vol: "Vol.01", date: "2026年7月26日（日）", name: "みんなで作る『つながる ごちそう』", place: "手ごねパン教室Moga（パン・巻き寿司づくり、地魚のさばき方）", status: "満員御礼（終了）" },
  { vol: "Vol.02", date: "2026年10月3日（土）", name: "『守る、つながる』皆生海岸クリーンアップ＆BBQ", place: "皆生プレイパーク", status: "満員御礼（終了）" },
  { vol: "Vol.03", date: "2026年10月31日（土）", name: "『伝える、つながる』SNS発信のコツ＆ドローン体験＆懇親会", place: "湊山公園駐車場（米子城址周辺）", status: "開催終了" },
  { vol: "Vol.04", date: "2026年11月14日（土）", name: "『小さな冒険 仲間とつながる』米子の低山 水道山", place: "どらドラパーク市民球場近くバスロータリー集合", status: "開催日経過（サイト上は「募集中」の表示）" },
  { vol: "Vol.05", date: "2027年1月23日（土）14:30〜19:00", name: "『色イロ つながる』自分色再発見の夜", place: "まちなかレンタルスペース LE・LABO＋Wine Cafe & Guest House L'ATELIER", status: "募集中（参加費1,000円・定員20名・先着順）" },
];

// えんトリー公式 イベント情報に掲載された、米子市内を会場とする交流会（2026年）
const entryEvents = [
  { date: "2026年1月23日（金）", name: "居酒屋DE相席 カジュアル交流会", detail: "エンヤキッチン（米子市弥生町）。独身者20代〜40代・40名（先着順）・男性5,500円／女性3,500円", href: `${ENTRY_EV}8864/` },
  { date: "2026年10月31日（土）", name: "Company×Company交流会〜ご縁をつなぐ交流party〜", detail: "ANAクラウンプラザホテル米子。30〜45歳・50名程度・男性5,500円／女性3,000円", href: `${ENTRY_EV}9783/` },
  { date: "2026年11月7日（土）", name: "異業種紙ひこうき交流会〜スイーツバイキング〜", detail: "王子倶楽部（米子市車尾）。王子製紙の男性従業員との交流で、募集は20代・30代の独身女性10名・1,000円", href: `${ENTRY_EV}10101/` },
  { date: "2026年12月13日（日）", name: "MOCOカフェ交流会", detail: "moco lifestyle store 米子店（米子市東福原）。35歳〜40代・男女各10名・男性2,000円／女性1,000円（申込は11月24日で締切）", href: `${ENTRY_EV}10178/` },
];

// 人口動態統計（確定数）中巻 総覧 第2表（31鳥取県）から転記（各年・件数）
const trend = [
  { year: 2019, yonago: 784, divorce: 248, birth: 1253, tottori: 2389 },
  { year: 2020, yonago: 666, divorce: 263, birth: 1150, tottori: 2098 },
  { year: 2021, yonago: 659, divorce: 245, birth: 1176, tottori: 1977 },
  { year: 2022, yonago: 688, divorce: 246, birth: 1178, tottori: 1981 },
  { year: 2023, yonago: 612, divorce: 238, birth: 1060, tottori: 1810 },
  { year: 2024, yonago: 600, divorce: 236, birth: 1021, tottori: 1738 },
  { year: 2025, yonago: 646, divorce: 279, birth: 965, tottori: 1735 },
];

// 同 2025年（鳥取県内の4市と鳥取県）
const area2025 = [
  { area: "米子市", marriage: 646, divorce: 279 },
  { area: "鳥取市", marriage: 588, divorce: 231 },
  { area: "境港市", marriage: 114, divorce: 52 },
  { area: "倉吉市", marriage: 113, divorce: 58 },
  { area: "鳥取県", marriage: 1735, divorce: 774 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", yM: "67.9%", yF: "56.5%", pM: "70.7%", pF: "59.1%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", yM: "44.2%", yF: "33.8%", pM: "48.0%", pF: "34.4%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", yM: "34.8%", yF: "23.1%", pM: "37.5%", pF: "23.3%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", yM: "29.3%", yF: "19.1%", pM: "30.6%", pF: "19.5%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", yM: "27.6%", yF: "16.7%", pM: "27.8%", pF: "16.5%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 米子市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [2153, 1598, 1452];
const unmarriedFemale = [1936, 1224, 992];

export const metadata: Metadata = {
  title: "米子市の婚活｜市の交流イベントは参加費1,000円、えんトリー米子センターは登録無料【2026年】",
  description:
    "米子市の婚活支援を公式資料で整理しています。市の「米子でつながる応援プロジェクト」のイベント（参加費1,000円・定員20名）と応援ギフト、えんトリー米子センターの開所時間、婚姻件数の推移（2019年784件→2025年646件）と未婚率をまとめています。",
  alternates: { canonical: "/knowledge/yonago/" },
};

const faqs = [
  {
    q: "米子市に市営の結婚相談所はありますか？",
    a: "2026年12月7日時点で、米子市の公式サイトの「婚活サポート・つながりづくり」に、市が運営する結婚相談所の案内は確認できませんでした。市は、20代〜30代の独身者を対象とした「米子でつながる応援プロジェクト」（小規模な交流イベント・つながりサポーター・応援ギフト）と、近隣の市町村と合同の出会いイベントを実施しています。1対1のお引合せを希望する場合は、鳥取県が設置する「えんトリー」の米子センター（米子市加茂町）を利用できます。担当は総合政策課（総合戦略室 0859-23-5319）です。",
  },
  {
    q: "「米子でつながる応援プロジェクト」のイベントには誰が参加できますか？",
    a: "米子市の案内では、共通の趣味やテーマを設定した計20名程度の小規模なイベントで、20代〜30代の独身男女を対象としています（2026年度は6回予定）。特設サイトに掲載されているイベントの参加費はいずれも1,000円（税込・受付時に支払い）、定員は20名（先着順）です。2026年12月7日時点では、2027年1月23日（土）の「色イロ つながる 自分色再発見の夜」が募集中と表示されています。申込みは特設サイトのフォームから行います。",
  },
  {
    q: "つながりづくり応援ギフトとは何ですか？",
    a: "米子市内の飲食店などで、若者が自主的に交流会を企画・開催した場合に、幹事に参加者1人あたり500円分のQUOカードPayを支給する制度です。対象は、おおむね20〜39歳の未婚者で、米子市・境港市・西伯郡・日野郡・松江市・出雲市・安来市に住んでいるか勤めている方です。男女各1人以上を含む4人以上の会であることなどが条件で、開催の5日前までに電子申請で事前申請し、終了後3日以内に領収書の画像を添えて実績報告をします。予算の上限に達し次第、受付が終了します。",
  },
  {
    q: "えんトリー米子センターの場所と開所時間を教えてください。",
    a: "えんトリー米子センターは、米子市加茂町2丁目180 国際ファミリープラザ4階にあり、電話は0859-30-3443です。開所時間は火曜〜木曜が10時〜19時、土曜・日曜・祝日が10時〜18時で、月曜・金曜と年末年始（12月29日〜1月3日）は休業です。来所は予約制です。入会登録料は2025年4月から無料で、お見合いは1回1人1,000円です。料金と入会条件の詳細は、当サイトの鳥取県のえんトリーの解説をご覧ください。",
  },
  {
    q: "米子市に結婚新生活支援事業（新婚世帯への補助）はありますか？",
    a: "2026年12月7日時点で、鳥取県の「結婚・妊娠・共育ての相談機会提供・支援プログラム（旧：結婚新生活支援事業）」のページに掲載されている実施市町村は、倉吉市・岩美町・若桜町・八頭町・北栄町・伯耆町で、米子市は含まれていません。米子市の公式サイトでも同事業の案内は確認できませんでした。住宅や引越しの補助を検討している場合は、米子市の担当課に最新の状況をお問い合わせください。",
  },
  {
    q: "米子市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、米子市の婚姻件数は2019年の784件から2025年は646件となり、6年間で約17.6%減少しました（当サイト算出）。同じ期間の鳥取県全体の減少率は約27.4%で、米子市の減り方は県全体より小さくなっています。2024年の600件から2025年は646件に増え、2025年は鳥取市（588件）を上回り、県内の市町村で最も多くなりました。",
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
  headline: "米子市で婚活をする方へ：市の「米子でつながる応援プロジェクト」、合同の出会いイベント、えんトリー米子センター、婚姻件数と未婚率",
  description:
    "米子市の婚活・つながりづくり支援（米子でつながる応援プロジェクトのイベントと応援ギフト、近隣市町村との合同イベント）、えんトリー米子センターと市内の交流会、結婚新生活支援の実施状況、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/yonago/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "米子市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/yonago/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeYonago() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const prev = trend[trend.length - 2];
  const yonagoDrop = pct(first.yonago, last.yonago);
  const tottoriDrop = pct(first.tottori, last.tottori);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "米子市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          米子市で婚活をする方へ：市の「米子でつながる応援プロジェクト」、合同の出会いイベント、えんトリー米子センター、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月7日（米子市の婚活サポート・つながりづくり、地域少子化対策重点推進事業の計画、米子でつながる応援プロジェクト特設サイト、えんトリー公式サイト、鳥取県の結婚新生活支援のページは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <CenterStopNotice center="tottori" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />米子市の婚活支援は、市の小規模な交流イベントと近隣市町村との合同イベント、県のえんトリー米子センターが中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年12月7日時点で、<strong>米子市が運営する結婚相談所の案内は確認できませんでした</strong>。市は2026年度から「<strong>米子でつながる応援プロジェクト</strong>」として、20代〜30代の独身男女向けに<strong>計20名程度・参加費1,000円</strong>の趣味やテーマ型の交流イベントを開いています（年6回予定。次回は2027年1月23日）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>若者が自主的に市内で交流会を開く場合は、<strong>参加者1人あたり500円分のQUOカードPay</strong>を幹事に支給する「つながりづくり応援ギフト」があります（事前申請制・予算上限あり）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>1対1のお引合せは、鳥取県の<strong>えんトリー米子センター</strong>（米子市加茂町・登録無料）で受けられます。米子市内では、えんトリーの交流会が2026年に4回（12月13日の予定分を含む）開かれています。<strong>結婚新生活支援事業</strong>は、県の実施市町村一覧に米子市の掲載がなく、市の公式サイトでも案内を確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>米子市の婚姻件数は2019年の<strong>{first.yonago}件から2025年は{last.yonago}件</strong>（約{yonagoDrop}%減）で、県全体（約{tottoriDrop}%減）より減り方は小さく、2025年は<strong>県内の市町村で最多</strong>でした。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜709,500円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">米子市から利用できる公的な婚活支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              米子市では、総合政策部総合政策課が婚活サポート・つながりづくりを担当しています。市の公式サイトの「婚活サポート・つながりづくり」に掲載されている事業と、市が案内している県・圏域の取組を、当サイトで2026年12月7日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・実施主体</th><th className={th}>内容</th><th className={th}>費用・支援額</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CONNECT_URL} {...ext}>米子でつながる応援プロジェクト（つながりづくりイベント）</a><br />米子市</td><td className={td}>共通の趣味やテーマを設定した小規模（計20名程度）の交流イベント。2026年度は6回予定</td><td className={td}>特設サイト掲載分は1回1,000円（税込）</td><td className={td}>20代〜30代の独身男女。定員20名（先着順）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={GIFT_URL} {...ext}>つながりづくり応援ギフト</a><br />米子市</td><td className={td}>若者が自主的に市内の飲食店などで開く交流会の幹事に、デジタルギフトを支給</td><td className={td}>参加者1人あたり500円分のQUOカードPay</td><td className={td}>おおむね20〜39歳の未婚者。男女各1人以上を含む4人以上。開催5日前までに事前申請</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CONNECT_URL} {...ext}>つながりサポーター・サポート企業</a><br />米子市</td><td className={td}>地域の世話焼き人材や協力企業・団体を登録し、若者への情報提供・相談・後押しを担う</td><td className={td}>利用者の費用負担の記載なし</td><td className={td}>サポーターの活動内容・一覧は特設サイトに掲載</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SUSANOO_URL} {...ext}>出会いの場づくり事業（合同イベント）</a><br />出会いの場づくり事業実行委員会（米子市・境港市・松江市・出雲市・安来市・鳥取県西部町村会）</td><td className={td}>2026年度は島根スサノオマジックの試合観戦を通じたマッチングイベント（10月31日・11月1日、松江市）を開催</td><td className={td}>会費 男女各6,000円（税込）</td><td className={td}>25〜39歳の独身男女で、対象12市町村に在住・通勤している方など。各回男女15名</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/tottori/" className="text-[#A08447] underline">えんトリー（とっとり出会いサポートセンター）米子センター</Link><br />鳥取県（運営：鳥取県法人会連合会）</td><td className={td}>会員同士の1対1のお引合せ（マッチングシステム・ナコード）と、交流会の開催</td><td className={td}>入会登録料・更新料は無料。お見合い1回1人1,000円</td><td className={td}>20歳以上の独身で、鳥取県内に在住・在勤、または移住を希望する方</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              米子市が2026年6月15日に公表した令和8年度の地域少子化対策重点推進事業の計画では、結婚支援に関する事業として「米子でつながる」応援事業（総事業費4,930,000円）、鳥取県西部9市町村による婚活連携事業（同1,101,000円）、中海・宍道湖・大山圏域の12市町村による出会いの場づくり事業（同1,300,000円）の3事業が挙げられています。婚活・繋がりづくり支援事業の参加者数（市単独と圏域の合計）は、令和7年度見込みの78人に対し、令和8年度は156人を目標としています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KONKATSU_CAT_URL} {...ext}>米子市「婚活サポート・つながりづくり」</a>・<a href={CONNECT_URL} {...ext}>「米子でつながる応援プロジェクト」（2026年7月22日掲載）</a>・<a href={GIFT_URL} {...ext}>「つながりづくり応援ギフト」（2026年7月22日掲載）</a>・<a href={SUSANOO_URL} {...ext}>「【応募締切延長】島根スサノオマジック応援★マッチングイベント」（2026年9月30日掲載）</a>・<a href={PLAN_PAGE_URL} {...ext}>「令和8年度地域少子化対策重点推進事業に係る計画の公表」（2026年6月15日掲載）</a>・<a href={ENTRY_ABOUT_URL} {...ext}>えんトリー公式「センターについて」</a>（いずれも2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">米子でつながる応援プロジェクトのイベント（2026年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              米子でつながる応援プロジェクトは、米子市のふるさと納税（がいなよなご応援基金）を活用した事業で、特設サイト「Yonago Youth Connect」でイベントの募集と申込みを受け付けています。主催は米子市総合政策課、運営は株式会社中海テレビ放送です。市の案内では「婚活」を前面に出さず、趣味や体験を通じて同世代や地域の大人と知り合う場として位置付けられています。特設サイトに掲載されているイベントは次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>回</th><th className={th}>開催日</th><th className={th}>テーマ</th><th className={th}>会場・集合場所</th><th className={th}>状況（12月7日時点）</th></tr></thead>
                <tbody>
                  {connectEvents.map((e) => (
                    <tr key={e.vol} className="border-t border-[#E5DCCF] align-top"><td className={td}>{e.vol}</td><td className={td}>{e.date}</td><td className={td}>{e.name}</td><td className={td}>{e.place}</td><td className={td}>{e.status}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Vol.01とVol.05の開催概要では、参加費は1,000円（税込・受付時に支払い）、定員は20名（先着順）です。イベントには「イベントナビゲーター」や「つながりサポーター」が同行し、一人での参加も受け付けています。市の計画では、6回で計60人（男女各5人×6回）の参加を見込んでいます。特設サイトの予告では6回目は2027年1月下旬の実施予定とされていますが、2026年12月7日時点でVol.06の詳細は掲載されていません。Vol.04は開催日を過ぎても「募集中」と表示されているため、申込みの前に最新の状況を特設サイトでご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CONNECT_SITE_URL} {...ext}>米子でつながる応援プロジェクト特設サイト</a>・<a href={CONNECT_VOL05_URL} {...ext}>同「Vol.05 色イロ つながる」</a>・<a href={CONNECT_URL} {...ext}>米子市「米子でつながる応援プロジェクト」</a>・<a href={PLAN_CONNECT_PDF} {...ext}>実施計画書「米子市『米子でつながる』応援事業」（PDF）</a>（いずれも2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">つながりづくり応援ギフトの条件と申請の流れ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>支給額</td><td className={td}>参加者1人あたり500円分のQUOカードPay（幹事に一括で送付し、幹事が参加者全員に分配）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象者</td><td className={td}>おおむね20歳から39歳までの未婚者で、米子市・境港市・西伯郡・日野郡・松江市・出雲市・安来市に居住または勤務している方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象となる交流会</td><td className={td}>米子市内の飲食店などで開かれ、若者が主導して企画する会合。男女各1人以上を含む4人以上で、参加者の大半が若者であり、既存のグループによる定例的なものでないこと</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請の流れ</td><td className={td}>開催の5日前までに電子申請で事前申請（幹事の本人確認書類の画像が必要）→ 交流会を開催し、店舗名・利用日・支払額が分かる領収書を保管 → 終了後3日以内に参加人数と領収書の画像で実績報告 → 審査後にギフトのURLが届く</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>受付</td><td className={td}>事前申請制。予算の上限に達し次第終了</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              このギフトは交流会の費用の一部を補う仕組みで、結婚相談所の入会金や月会費などを補助する制度ではありません。当サイトでは、2026年12月7日時点で、米子市が結婚相談所の利用料を補助しているという公式の案内は確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={GIFT_URL} {...ext}>米子市「つながりづくり応援ギフト」（2026年7月22日掲載）</a>（2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">えんトリー米子センターと米子市内で開かれた交流会</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              えんトリー（とっとり出会いサポートセンター）は、鳥取県が設置し、県の委託により一般社団法人鳥取県法人会連合会が運営する結婚支援センターです。鳥取県西部では米子センターが窓口で、所在地は米子市加茂町2丁目180 国際ファミリープラザ4階、電話は0859-30-3443です。開所時間は火曜〜木曜が10時〜19時、土曜・日曜・祝日が10時〜18時で、月曜・金曜と年末年始（12月29日〜1月3日）は休業です。来所は予約制です。
            </p>
            <p>
              えんトリー公式サイトの表示では、2026年11月末時点の会員は975名（男性631名・女性344名）、成婚数は399組です。料金・入会条件・必要書類、マッチングシステムとナコードの違い、島根県「しまコ」との山陰連携については、当サイトの<Link href="/knowledge/tottori/" className="text-[#A08447] underline">鳥取県のえんトリーの解説</Link>と<Link href="/knowledge/shimane/" className="text-[#A08447] underline">島根県のしまコの解説</Link>で整理しています。
            </p>
            <p>
              えんトリーは、事業所の従業員と独身者の交流会「Company×Company交流会」なども開いています。公式サイトのイベント情報に掲載されたもののうち、2026年に米子市内を会場として開かれた（または開かれる予定の）交流会は次の4回です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>名称</th><th className={th}>会場・対象・定員・参加費</th></tr></thead>
                <tbody>
                  {entryEvents.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}</td>
                      <td className={td}><a href={e.href} {...ext}>{e.name}</a></td>
                      <td className={td}>{e.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              10月31日の交流会はANAクラウンプラザホテル米子との初めての共催で、米子市の公式サイトでも案内されました。12月13日の交流会は申込みの受付を終了しています。2026年12月7日時点で、えんトリーのイベント情報に、2027年に米子市内で開かれる交流会は掲載されていません。今後の日程は、えんトリーのイベント情報か米子センターでご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENTRY_ABOUT_URL} {...ext}>えんトリー公式「センターについて」</a>・<a href={ENTRY_STATUS_URL} {...ext}>同「成婚数・会員状況」（2026年11月末時点の表示）</a>・上表の各イベントページ・<a href={COMPANY_NOTICE_URL} {...ext}>米子市「Company×Company交流会〜ご縁をつなぐ交流party〜のご案内」（2026年9月7日掲載）</a>（いずれも2026年12月7日確認）。回数は当サイトが掲載ページから数えたもので、えんトリーに掲載されていない催しは含まれません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">近隣市町村との合同の出会いイベント</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              米子市は、生活圏を共有する広い範囲で参加者を集めるため、近隣の市町村と合同で出会いイベントを実施しています。2026年度は、米子市・境港市・松江市・出雲市・安来市・鳥取県西部町村会で構成する出会いの場づくり事業実行委員会が、島根スサノオマジックの試合観戦を通じたマッチングイベント「GO！MAGIC！スサマジ観戦×交流DAY 2nd」を2026年10月31日と11月1日に開きました。対象は25〜39歳の独身男女（各回男女15名）で、米子市・境港市・出雲市・安来市・松江市・日吉津村・大山町・南部町・伯耆町・日南町・日野町・江府町に住んでいる方、通勤している方などです。会費は男女各6,000円で、集合場所は松江市のTSKさんいん中央テレビ本社でした。
            </p>
            <p>
              市の計画書では、この中海・宍道湖・大山圏域の事業は令和2年度に始まり、令和8年度は男女各15人×2回の開催を見込んでいます。これまでの課題として女性参加者の獲得に苦慮することが多かったと記載されています。また、鳥取県西部9市町村で構成する鳥取県西部地域振興協議会（事務局：米子市）も、おおむね20〜30代の独身者を対象に、男女各10人×3回の婚活・繋がりづくりイベントやセミナーを計画しています。当サイトでは、2026年12月7日時点で、同協議会の令和8年度のイベントの日程を公式サイト上で確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SUSANOO_URL} {...ext}>米子市「【応募締切延長】島根スサノオマジック応援★マッチングイベント」</a>・<a href={SUSANOO_SITE_URL} {...ext}>同イベント特設サイト</a>・<a href={PLAN_KENIKI_PDF} {...ext}>実施計画書「米子市出会いの場づくり事業（中海・宍道湖・大山圏域市長会）」（PDF）</a>・<a href={PLAN_SEIBU_PDF} {...ext}>実施計画書「米子市婚活連携事業（鳥取県西部地域）」（PDF）</a>（いずれも2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚新生活支援事業の実施状況</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              鳥取県の「結婚・妊娠・共育ての相談機会提供・支援プログラム（旧：結婚新生活支援事業）」のページでは、新婚世帯の住宅取得費用・住宅賃借費用・リフォーム費用・引越費用を支援する市町村として、倉吉市・岩美町・若桜町・八頭町・北栄町・伯耆町の6市町が掲載されています。県の案内では、世帯所得500万円未満で夫婦ともに婚姻日の年齢が39歳以下の世帯が対象で、上限は夫婦ともに29歳以下なら60万円、それ以外は30万円です（対象・上限額は市町村によって異なります）。
            </p>
            <p>
              2026年12月7日時点で、この一覧に米子市は含まれておらず、米子市の公式サイトでも結婚新生活支援事業の案内は確認できませんでした。米子市に住む予定の方で住宅や引越しの補助を検討している場合は、米子市の担当課に最新の状況をお問い合わせください。米子市に隣接する伯耆町は実施市町村に含まれていますが、対象は伯耆町に住む世帯です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_SHINSEIKATSU_URL} {...ext}>鳥取県「結婚・妊娠・共育ての相談機会提供・支援プログラム（旧：結婚新生活支援事業）」</a>（2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">米子市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、米子市の婚姻件数・離婚件数・出生数と、鳥取県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>米子市 婚姻件数</th><th className={th}>米子市 離婚件数</th><th className={th}>米子市 出生数</th><th className={th}>鳥取県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.yonago}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.tottori.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              米子市の婚姻件数は6年間で{first.yonago - last.yonago}件、約{yonagoDrop}%減少しましたが、鳥取県全体の減少率（約{tottoriDrop}%）よりは小さくなっています（当サイト算出）。2024年の{prev.yonago}件から2025年は{last.yonago}件に増えました。一方、出生数は2019年の{first.birth.toLocaleString("ja-JP")}人から2025年は{last.birth}人に減っています。市の実施計画書に記載された婚姻件数612件（令和5年）は、人口動態統計の2023年の値と一致しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {area2025.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF]"><td className={td}>{a.area}</td><td className={td}>{a.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{a.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の米子市の婚姻件数は鳥取県全体の約{((last.yonago / last.tottori) * 100).toFixed(1)}%を占め、鳥取市（588件）を上回って県内の市町村で最も多くなりました（2024年は鳥取市612件・米子市600件）。婚姻件数は年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（31鳥取県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2024_URL} {...ext}>同 2024年</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2023年の同表・<a href={PLAN_CONNECT_PDF} {...ext}>米子市 実施計画書（PDF）</a>（いずれも2026年12月7日確認）。減少率・割合は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">米子市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>米子市 男性</th><th className={th}>米子市 女性</th><th className={th}>鳥取県 男性</th><th className={th}>鳥取県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.yM}</td><td className={td}>{c.yF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。米子市の男性の未婚率は25〜49歳のすべての年代で鳥取県を下回り、たとえば30〜34歳は44.2%（鳥取県48.0%・全国47.4%）です。女性も25〜44歳で鳥取県をやや下回り、30〜34歳は33.8%（鳥取県34.4%・全国35.2%）でした。
            </p>
            <p>
              未婚者の人数で見ると、米子市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。米子市の交流イベントや応援ギフトは境港市・西伯郡・日野郡や島根県東部の市も対象に含めているため、市内だけでなく圏域の催しも含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月7日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>米子でつながる応援プロジェクトのイベント（20代〜30代）</td><td className={td}>1回1,000円（特設サイト掲載分）</td><td className={td}>趣味・体験型のグループ交流</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>えんトリーの交流会（米子市内・2026年の掲載分）</td><td className={td}>1回1,000円〜5,500円（男女で異なる）</td><td className={td}>交流会での連絡先交換</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>圏域の合同イベント（2026年度）</td><td className={td}>男女各6,000円</td><td className={td}>イベントでのマッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/tottori/" className="text-[#A08447] underline">えんトリー（鳥取県）</Link></td><td className={td}>登録・更新は無料。お見合い1回1人1,000円＋飲食代</td><td className={td}>会員自身の検索・ボランティアの仲人による紹介</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜709,500円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、えんトリーと市・圏域のイベントが選択肢になります。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所が選択肢です。米子市には、2026年12月7日時点で結婚相談所の利用料を補助する制度は確認できなかったため、民間の結婚相談所の費用は全額自己負担となる前提で比較するのが目安です。
            </p>
            <p>
              当サイトのデータベースには、2026年12月7日時点で米子市内の結婚相談所の店舗ページはありません。米子市から通える範囲の店舗がない場合は、<Link href="/compare/online/" className="underline">オンライン型の結婚相談所</Link>も比較の対象になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用とイベントの参加費は、各公式サイトで2026年12月7日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/morioka/" className={pill}>盛岡市の婚活支援</Link>
            <Link href="/knowledge/kurume/" className={pill}>久留米市の婚活支援</Link>
            <Link href="/knowledge/hakodate/" className={pill}>函館市の婚活支援</Link>
            <Link href="/knowledge/dairi-konkatsu/" className={pill}>代理婚活（親の代理お見合い）</Link>
            <Link href="/knowledge/tottori/" className={pill}>鳥取県の婚活支援（えんトリー）</Link>
            <Link href="/knowledge/shimane/" className={pill}>島根県の婚活支援（しまコ・はぴこ）</Link>
            <Link href="/knowledge/okayama/" className={pill}>おかやま縁むすびネット（岡山県）</Link>
            <Link href="/knowledge/himeji/" className={pill}>姫路市の婚活支援</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

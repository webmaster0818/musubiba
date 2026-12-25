import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-11-30 確認）。
// ・センターの設置（平成27年11月27日）・一般社団法人の設立（平成28年4月1日、社員に島根県・市長会・町村会など）、松江・浜田センターの所在地・電話・開所時間・休所日：しまね縁結びサポートセンター公式「しまね縁結びサポートセンターとは」
// ・成婚637組（センター設置後累計値、R8.3.31現在）、センターからのお知らせ一覧：同公式トップページ
// ・はぴこ・センターへの相談・申込みは無料（お見合い時の飲食・会場費・イベント参加費は自己負担）、利用できる方（20歳以上の独身で県内在住・在勤・移住予定）、相談に必要なもの、紹介を約束しない旨：同公式「よくあるご質問」・島根県「縁結び」ページ（子ども・子育て支援課）
// ・はぴこ交流サロン（県内11会場で月1回程度）：同公式「島根はっぴぃこーでぃねーたー『はぴこ』」
// ・しまコの入会登録料10,000円（2年間有効）、入会できる方、必要なもの、自宅閲覧・来所閲覧、4つのお引合せ方法と費用、市町村閲覧会場（14市町）：同公式「しまコご利用の流れ」
// ・しまコの登録料減額キャンペーン（男性5,000円・女性0円、2026年4月1日〜2027年3月31日）：同公式 お知らせ「しまコ会員登録キャンペーン（令和８年４月から新たな特典あり！）」（2026年3月13日）と掲載チラシ画像
// ・しまコの会員登録要件・登録方法（来所面談・オンライン面談）・入会登録料（キャンペーン等で減額する場合あり、返金なし）・登録期間2年・更新期間、喫茶店等でのお引合せの費用（サポーター交通費1,000円・飲物代）、キャンセル料1,000円：同公式「しまコ利用規約（R8.7.24～）」（PDF）
// ・インターネット異性紹介事業の届出（令和7年3-1号）、えんトリー会員とのマッチング、お引き合わせ2,406組・カップリング936組・成婚報告77組（累計、R8年10月31日現在）：同公式「しまねコンピューターマッチング『しまコ』」
// ・えんトリー会員とのマッチングに追加料金はかからない旨、しまコは年齢の上限なし：同公式「しまコQ&A」
// ・しまコ会員660名（男469・女191）の年齢区分別・市町村別内訳、山陰連携会員数（しまコ490名・えんトリー726名）（R8.9月末時点）：同公式「しまコ稼働状況R8.9.30」（PDF）。しまコ運用開始日（2018年10月19日）：同「しまコ登録者数等累計（2026.9.30時点）」（PDF）
// ・はぴこ相談者の市町村別登録数925名（男601・女324、令和8年10月末現在）・年齢区分別登録数：同公式「10月末_市町村別相談者登録数」「10月末_年齢区分別相談者登録数」（PDF）
// ・はぴこ・しまコの年度別実績（相談者数・お見合い設定数・交際数・しまコ登録者数・成婚数、H28〜R7、R8.9月末）：同公式「縁結びボランティア『はっぴぃこーでぃねーたー』活動実績（R8年9月末）」（PDF）。H28〜R7の成婚組数の合計がトップページの637組と一致することを当サイトで確認
// ・しまコの新機能（2026年12月18日13時から。お引き合わせ申込み最大3名・回答期限3日間、写真の選択公開、ゆずれない項目、プロフィール開示申込制度の廃止、既会員の回答期限12月17日12:59）：同公式 お知らせ（2026年11月26日）
// ・カウンセラーによる相談窓口（臨床心理士・無料・予約制、浜田センター 令和9年1月24日、締切は開催日の1週間前）：同公式 お知らせ（2026年10月24日）
// ・浜田市のしまコ登録料・更新料補助（令和7年度分、20〜39歳）：同公式 お知らせ（2025年4月23日）。令和8年度分は浜田市公式サイトで確認できず（旧ページは404）
// ・結婚新生活支援事業（令和8年度は2市6町、令和8年1月1日〜令和9年3月31日に婚姻、夫婦とも39歳以下、世帯所得500万円未満、上限30万円・夫婦とも29歳以下は60万円）：島根県「結婚・妊娠・共育ての相談機会提供・支援プログラム」
// ・県の婚姻件数・婚姻率（令和元年〜令和6年、各年の人口動態月報年計（概数）の概況－島根県版－「婚姻・離婚」）、平均初婚年齢（令和6年 夫30.5歳・妻29.3歳）：島根県 人口動態統計。減少数・減少率は当サイト算出
// ・島根県・松江市・出雲市・浜田市・全国の年齢別未婚者数・配偶関係不詳：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）・男女差は当サイト算出
// ・鳥取県・岡山県・山口県のセンターの料金：当サイト /knowledge/tottori/・/knowledge/okayama/・/knowledge/yamaguchi/ の確認内容
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・当サイトの相談所データベース（lib/agencies.ts の DB_PREFS）は島根県を未収録

const ENM = "https://www.shimane-enmusubi.com";
const ENM_TOP_URL = `${ENM}/`;
const ENM_ABOUT_URL = `${ENM}/about`;
const ENM_QA_URL = `${ENM}/qa`;
const ENM_HAPICO_URL = `${ENM}/hapico`;
const ENM_SHIMACO_URL = `${ENM}/shima-co`;
const ENM_FLOW_URL = `${ENM}/shima-co/flow`;
const ENM_SHIMACO_FAQ_URL = `${ENM}/shima-co/faq`;
const ENM_RULE_PDF_URL = `${ENM}/wp/wp-content/uploads/2026/07/しまコ利用規約（R8.7.24～）.pdf`;
const ENM_CAMPAIGN_URL = `${ENM}/archives/960`;
const ENM_NEWFUNC_URL = `${ENM}/archives/4462`;
const ENM_COUNSEL_URL = `${ENM}/archives/2290`;
const ENM_HAMADA_R7_URL = `${ENM}/archives/3659`;
const ENM_STATUS_PDF_URL = `${ENM}/wp/wp-content/uploads/2026/10/しまコ稼働状況R8.9.30.pdf`;
const ENM_CUMULATIVE_PDF_URL = `${ENM}/wp/wp-content/uploads/2026/10/2609report（確定）.pdf`;
const ENM_HAPICO_CITY_PDF_URL = `${ENM}/wp/wp-content/uploads/2026/11/10月末_市町村別相談者登録数.pdf`;
const ENM_HAPICO_AGE_PDF_URL = `${ENM}/wp/wp-content/uploads/2026/11/10月末_年齢区分別相談者登録数.pdf`;
const ENM_RESULTS_PDF_URL = `${ENM}/wp/wp-content/uploads/2026/11/R8年9月末）縁結びボランティア「はっぴぃこーでぃねーたー」活動実績.pdf`;
const PREF_ENMUSUBI_URL = "https://www.pref.shimane.lg.jp/kodomo_kosodate/enmusubi/";
const PREF_SHINSEIKATSU_URL = "https://www.pref.shimane.lg.jp/education/syoushika/syoushika/genjo/koufukin/kekkonshinseikatsu.html";
const PREF_JINKO_URL = "https://www.pref.shimane.lg.jp/admin/pref/toukei/kosei/jinkoudoutai/";
const PREF_KONIN_R6_URL = "https://www.pref.shimane.lg.jp/admin/pref/toukei/kosei/jinkoudoutai/jinkoudoutai_gaisu_r6.data/01_4_r6konin_rikon.pdf";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

const regFee = 10000;
const regFeeMale = 5000;
const totalMarriages = 637;
const shimaco = { members: 660, m: 469, f: 191, meet: 2406, couple: 936, wed: 77 };
const hapico = { members: 925, m: 601, f: 324 };
const sanin = { shimaco: 490, entry: 726 };

// しまコ会員の年齢区分別人数（R8.9月末時点）
const shimacoAges = [
  { band: "20〜24歳", m: 2, f: 5 },
  { band: "25〜29歳", m: 35, f: 31 },
  { band: "30〜34歳", m: 81, f: 42 },
  { band: "35〜39歳", m: 102, f: 49 },
  { band: "40〜44歳", m: 78, f: 31 },
  { band: "45〜49歳", m: 73, f: 16 },
  { band: "50〜54歳", m: 50, f: 9 },
  { band: "55〜59歳", m: 26, f: 7 },
  { band: "60歳以上", m: 22, f: 1 },
];

// はぴこ・しまコの年度別実績（同センター「活動実績（R8年9月末）」）。成婚は「計」の組数
const yearly = [
  { y: "令和元年度", soudan: "1,448", omiai: "2,079", kosai: "563", shimaco: "425", wed: 80 },
  { y: "令和2年度", soudan: "1,373", omiai: "1,532", kosai: "403", shimaco: "527", wed: 75 },
  { y: "令和3年度", soudan: "1,257", omiai: "1,316", kosai: "374", shimaco: "603", wed: 82 },
  { y: "令和4年度", soudan: "1,263", omiai: "1,435", kosai: "429", shimaco: "732", wed: 69 },
  { y: "令和5年度", soudan: "1,244", omiai: "1,590", kosai: "402", shimaco: "749", wed: 54 },
  { y: "令和6年度", soudan: "1,127", omiai: "1,522", kosai: "381", shimaco: "687", wed: 55 },
  { y: "令和7年度", soudan: "1,103", omiai: "1,283", kosai: "358", shimaco: "679", wed: 32 },
];

// 島根県の婚姻件数（各年の人口動態月報年計（概数）の概況－島根県版－）
const konin = [
  { y: "令和元年", n: 2625, rate: "3.9" },
  { y: "令和2年", n: 2398, rate: "3.6" },
  { y: "令和3年", n: 2336, rate: "3.6" },
  { y: "令和4年", n: 2167, rate: "3.3" },
  { y: "令和5年", n: 2095, rate: "3.3" },
  { y: "令和6年", n: 1982, rate: "3.1" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", sM: "68.4%", sF: "56.1%", jpM: "72.9%", jpF: "62.4%", nM: "9,057", nF: "7,051", diff: "2,006" },
  { age: "30〜34歳", sM: "45.4%", sF: "31.4%", jpM: "47.4%", jpF: "35.2%", nM: "6,849", nF: "4,555", diff: "2,294" },
  { age: "35〜39歳", sM: "33.3%", sF: "21.1%", jpM: "34.5%", jpF: "23.6%", nM: "5,835", nF: "3,573", diff: "2,262" },
  { age: "40〜44歳", sM: "29.5%", sF: "17.2%", jpM: "29.1%", jpF: "19.4%", nM: "6,046", nF: "3,319", diff: "2,727" },
  { age: "45〜49歳", sM: "27.1%", sF: "15.1%", jpM: "27.2%", jpF: "17.6%", nM: "6,065", nF: "3,239", diff: "2,826" },
];

// 同表の市別未婚率（当サイト算出）
const cities = [
  { name: "松江市", m30: "44.0%", f30: "33.1%", m35: "31.3%", f35: "21.7%" },
  { name: "出雲市", m30: "42.1%", f30: "29.6%", m35: "31.5%", f35: "20.3%" },
  { name: "浜田市", m30: "46.4%", f30: "31.5%", m35: "35.3%", f35: "20.5%" },
];

const shinseikatsuTowns = ["浜田市", "江津市", "奥出雲町", "川本町", "美郷町", "邑南町", "津和野町", "吉賀町"];

export const metadata: Metadata = {
  title: "島根県で結婚相談所を探す方へ｜県の「しまコ」は2027年3月まで登録料が女性無料・男性5,000円、はぴこは相談無料、成婚637組と民間との費用比較",
  description:
    "島根県の「しまね縁結びサポートセンター」は、はぴこへの相談が無料で、しまコの入会登録料10,000円（2年間有効）は2027年3月31日まで女性無料・男性5,000円です。会員構成、成婚数、県の婚姻件数と未婚率、民間との費用差を公式情報で整理しています。",
  alternates: { canonical: "/knowledge/shimane/" },
};

const faqs = [
  {
    q: "しまね縁結びサポートセンターの「しまコ」の料金はいくらですか？",
    a: "しまコの入会登録料は10,000円で、登録から2年間有効です。2026年4月1日から2027年3月31日までは登録料減額キャンペーンが行われており、男性は5,000円、女性は無料です。登録後は理由を問わず返金されません。お引合せをセンターで行う場合はサポーターの交通費や飲物代は不要ですが、喫茶店等で行う場合は、サポーターの交通費1,000円と、ご自身とサポーターの飲物代（サポーターの分はお相手と折半）を負担します。",
  },
  {
    q: "「はぴこ」と「しまコ」は何が違いますか？",
    a: "「はぴこ」は、しまね縁結びサポートセンターに登録された縁結びボランティアで、相談に応じながらお相手探しやお引合せを手伝います。センターや、はぴこへの相談・申込みは無料で、お見合い時の飲食代や会場費は自己負担です。「しまコ」は、会員が自分でプロフィールを閲覧してお相手に申し込むマッチングシステムで、入会登録料がかかります。お引合せには研修を受けたしまコサポーターが立ち会います（チャットによるお引合せを除く）。",
  },
  {
    q: "鳥取県の方とも出会えますか？",
    a: "しまコの会員は、希望すれば鳥取県の「えんトリー（とっとり出会いサポートセンター）」の会員ともマッチングできます（山陰連携）。対象になるのは、相手側の会員とのマッチングを希望している方に限られ、しまコのQ&Aでは追加料金はかからないと案内されています。2026年9月末時点で、山陰連携を希望しているのは、しまコ会員490名、えんトリー会員726名です。",
  },
  {
    q: "島根県内の市町村で、結婚に関する補助はありますか？",
    a: "島根県の案内では、令和8年度は浜田市・江津市・奥出雲町・川本町・美郷町・邑南町・津和野町・吉賀町の2市6町が、新婚世帯の住宅取得・賃借・リフォーム費用や引越費用を補助する事業を実施しています。県の要件は、令和8年1月1日から令和9年3月31日までに婚姻し、夫婦ともに婚姻日の年齢が39歳以下、世帯所得500万円未満で、上限は30万円（夫婦ともに29歳以下は60万円）です。結婚相談所の登録料の補助については、浜田市が令和7年度にしまコの登録料・更新料を補助していましたが、令和8年度の実施状況は2026年11月30日時点で確認できませんでした。お住まいの市町村の窓口にご確認ください。",
  },
  {
    q: "島根県内の民間の結婚相談所は、このページで比較できますか？",
    a: "当サイトの結婚相談所データベースは、現在島根県を収録していないため、このページでは県内の民間相談所の一覧や比較は掲載しておりません。民間の結婚相談所については、当サイトが公式サイトで料金を確認した22社の1年総額（125,400円〜807,400円）を目安として掲載しています。オンラインで活動できる結婚相談所や、近隣の広島県の結婚相談所も選択肢になります。",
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
  headline: "島根県の公的な結婚支援「しまね縁結びサポートセンター（はぴこ・しまコ）」の料金・入会条件と実績、県の婚姻件数・未婚率、民間の結婚相談所との比較",
  description: "島根県の「しまね縁結びサポートセンター」の縁結びボランティア「はぴこ」とマッチングシステム「しまコ」の料金・入会条件・会員構成・成婚数、県の婚姻件数と国勢調査の未婚率、市町村の結婚新生活支援、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-11-30",
  dateModified: "2026-11-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shimane/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "島根県の結婚支援（はぴこ・しまコ）", item: "https://mu-su-bi-ba.com/knowledge/shimane/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);

export default function KnowledgeShimane() {
  const shimacoMaleRatio = pct(shimaco.m, shimaco.members);
  const shimacoMf = (shimaco.m / shimaco.f).toFixed(1);
  const hapicoMaleRatio = pct(hapico.m, hapico.members);
  const hapicoMf = (hapico.m / hapico.f).toFixed(1);
  const coupleRate = pct(shimaco.couple, shimaco.meet);
  const wedRate = pct(shimaco.wed, shimaco.couple);
  const age30to44 = shimacoAges.slice(2, 5).reduce((s, a) => s + a.m + a.f, 0);
  const koninDrop = konin[0].n - konin[konin.length - 1].n;
  const koninDropRate = pct(koninDrop, konin[0].n);
  const r6Share = pct(55, 1982);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "島根県の結婚支援（はぴこ・しまコ）" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          島根県の結婚相談所選び：県の「しまね縁結びサポートセンター（はぴこ・しまコ）」の料金・入会条件と実績、県の婚姻件数・未婚率と、民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年11月30日（料金・入会条件・会員数・実績・市町村の支援・統計は、同日にしまね縁結びサポートセンター公式サイト、島根県公式サイト、e-Statで確認）</p>

        <CenterStopNotice center="shimane" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />島根県の公的な結婚支援は、ボランティアへの相談が無料で、マッチングシステムは2027年3月まで登録料が減額されています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>「しまね縁結びサポートセンター」は、島根県の結婚支援の拠点として平成27年11月に設置されたセンターです。縁結びボランティア<strong>「はぴこ」</strong>による結婚相談と、会員が自分でお相手を探すマッチングシステム<strong>「しまコ」</strong>の2つの方法があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>はぴこへの<strong>相談・申込みは無料</strong>です（お見合い時の飲食代などは自己負担）。しまコの入会登録料は<strong>{regFee.toLocaleString()}円（2年間有効）</strong>ですが、<strong>2027年3月31日までは男性{regFeeMale.toLocaleString()}円・女性無料</strong>に減額されています。利用できるのは、<strong>20歳以上の独身で、島根県内に在住・在勤、または島根県への移住を予定している方</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>成婚数はセンター設置後の累計で<strong>{totalMarriages}組</strong>（2026年3月31日現在）です。しまコ会員は<strong>{shimaco.members}名</strong>（2026年9月末時点）で、男性が{shimacoMaleRatio}％を占め、女性の約{shimacoMf}倍です（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の婚姻件数は令和6年に<strong>1,982組</strong>で、令和元年から{koninDropRate}％減っています（当サイト算出）。令和2年国勢調査では、県内の25〜49歳の未婚者は男性が女性より約1万2千人多くなっています（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>民間の結婚相談所は、当サイトが料金を確認した22社の1年総額が125,400円〜807,400円です。当サイトの相談所データベースは島根県を収録していないため、県内の民間相談所の一覧は掲載しておりません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">はぴことしまコの料金と利用条件</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>はぴこ（縁結びボランティア）</th><th className={th}>しまコ（マッチングシステム）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お相手の探し方</td><td className={td}>はぴこが相談に応じ、お引合せや出会いのきっかけづくりを手伝う</td><td className={td}>会員が自宅のスマートフォン等、またはセンター等の専用端末でプロフィールを閲覧し、自分で申し込む</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録の費用</td><td className={td}>相談・申込みは無料</td><td className={td}>入会登録料10,000円（2年間有効）。2026年4月1日〜2027年3月31日は男性5,000円・女性0円。登録後の返金なし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お見合い・お引合せの費用</td><td className={td}>お見合い時の飲食代・会場費は自己負担。イベントは参加費が必要</td><td className={td}>センターでのお引合せはサポーターの交通費・飲物代が不要。喫茶店等では、サポーターの交通費1,000円と飲物代（ご自身の分と、サポーターの分をお相手と折半）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>利用できる方</td><td colSpan={2} className={td}>真剣に結婚を望む20歳以上の独身の方で、島根県内に住んでいる方、島根県内に勤めている方、または将来島根県内に移住する意思や予定がある方。しまコは年齢の上限がなく、インターネットとメールを使え、センターからの連絡に対応できることも条件</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>必要なもの</td><td className={td}>運転免許証・健康保険証など本人と住所を確認できるもの、申込書（相談時に記入）、写真（上半身1枚・全身1枚。センターで撮影も可）</td><td className={td}>独身証明書（発行から3か月以内。本籍地を隠した戸籍抄本のコピーで代用可）、写真付きの本人・住所確認書類、プロフィール用写真1〜2枚（3か月以内に撮影した本人のみの上半身）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録の方法</td><td className={td}>松江・浜田のセンター、または県内11会場の「はぴこ交流サロン」で相談</td><td className={td}>ウェブで仮登録後、センター等での来所面談、またはZoomによるオンライン面談で登録（オンラインの場合は面談後14日以内に登録料を振込み）。メールアドレス登録から60日以内に登録が完了しないと入力内容は消去</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              しまコの登録期間は、センターで入金を確認した日から2年間です。期間満了日の2か月前から満了日の6か月後までが更新手続きの期間で、この期間内に更新すると、残りの更新可能期間（最大6か月）が次の登録期間に上乗せされます。キャンペーン期間中は、登録料の減額のほかに、センターでのプロフィール写真撮影などの特典が用意されています（一部は数量限定）。しまコは、インターネット異性紹介事業として島根県公安委員会に届け出られています（受付番号：令和7年3-1号）。
            </p>
            <p>
              センターや、はぴこは結婚を応援するものですが、希望する方とのお見合いや出会いの実現を約束するものではないと、よくあるご質問で明記されています。複数のはぴこに同時に相談することは控えるよう案内されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENM_FLOW_URL} {...ext}>しまね縁結びサポートセンター公式「しまコご利用の流れ」</a>・<a href={ENM_RULE_PDF_URL} {...ext}>同「しまコ利用規約（R8.7.24～）」（PDF）</a>・<a href={ENM_CAMPAIGN_URL} {...ext}>同 お知らせ「しまコ会員登録キャンペーン（令和８年４月から新たな特典あり！）」（2026年3月13日）</a>・<a href={ENM_SHIMACO_URL} {...ext}>同「しまねコンピューターマッチング『しまコ』」</a>・<a href={ENM_SHIMACO_FAQ_URL} {...ext}>同「しまコQ&amp;A」</a>・<a href={ENM_QA_URL} {...ext}>同「よくあるご質問」</a>・<a href={ENM_HAPICO_URL} {...ext}>同「島根はっぴぃこーでぃねーたー『はぴこ』」</a>・<a href={PREF_ENMUSUBI_URL} {...ext}>島根県「縁結び」</a>（いずれも2026年11月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">しまコのお引合せの方法と、2026年12月18日からの変更点</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>お引合せの方法</th><th className={th}>内容</th><th className={th}>費用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>センターでのお引合せ</td><td className={td}>松江センターまたは浜田センターの個室で、開所日の9:00〜17:00のうち45分以内</td><td className={td}>サポーターの交通費・飲物代は不要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>喫茶店等でのお引合せ</td><td className={td}>島根県内で、原則として申込みを受けた方の地域の喫茶店等からサポーターが提案・決定（山陰連携は対象外）</td><td className={td}>サポーターの交通費1,000円＋飲物代</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>リモート（Zoom）でのお引合せ</td><td className={td}>自宅またはセンターをZoomで接続し、45分以内。自宅の場合は前日までに通信テスト</td><td className={td}>公式サイトに費用の記載なし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>チャットによるお引合せ</td><td className={td}>システム上で7日間メッセージをやり取りする。サポーターの立会いはなし</td><td className={td}>公式サイトに費用の記載なし</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              お引合せの方法は、申込みを受けた側が選びます。お引合せのあと、双方に交際の意思があれば氏名と連絡先が知らされます。喫茶店等でのお引合せに、やむを得ない事情で当日行けなくなった場合は、日程変更となり、キャンセル料1,000円をサポーターに支払います。結婚が決まった場合は退会の手続きを行い、希望者には成婚記念品が贈られます。
            </p>
            <p>
              2026年11月26日のお知らせでは、<strong>2026年12月18日（金）13時から</strong>、自宅閲覧でのお引合せの申込みが1度に3名（第3希望）まで可能になり（回答期限は1人3日間）、プロフィール写真の自宅閲覧での公開が選択制になると案内されています。あわせて、希望条件に合わない会員にプロフィールを公開しない「ゆずれない項目」（2つまで）が新設され、従来のプロフィール開示申込制度は廃止されます（12月11日以降は新たな開示申込みを送信できません）。既に会員の方は、<strong>12月17日（木）12時59分まで</strong>に、自宅閲覧で写真を公開するかどうかをマイページで回答する必要があります。
            </p>
            <p>
              また、はぴこの相談者としまコ会員を対象に、臨床心理士（女性）による無料・完全予約制のカウンセリング（1人60分）が設けられています。次回は<strong>浜田センター会場で2027年1月24日（日）</strong>に予定されており、申込みは開催日の1週間前までにメールで行います。応募者が多い場合は抽選となることがあります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENM_FLOW_URL} {...ext}>しまね縁結びサポートセンター公式「しまコご利用の流れ」</a>・<a href={ENM_RULE_PDF_URL} {...ext}>同「しまコ利用規約（R8.7.24～）」（PDF）</a>・<a href={ENM_NEWFUNC_URL} {...ext}>同 お知らせ「しまコの新機能について」（2026年11月26日）</a>・<a href={ENM_COUNSEL_URL} {...ext}>同 お知らせ「【はぴこ・しまコ利用者様向け】カウンセラーによる相談窓口を設置します！！」（2026年10月24日）</a>（いずれも2026年11月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公表されている会員数・男女比と年代構成</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>人数</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>男性の割合・男女比（当サイト算出）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>しまコ会員（2026年9月末時点）</td><td className={td}>{shimaco.members}名</td><td className={td}>{shimaco.m}名</td><td className={td}>{shimaco.f}名</td><td className={td}>{shimacoMaleRatio}％・男性は女性の約{shimacoMf}倍</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>はぴこ相談者（2026年10月末現在）</td><td className={td}>{hapico.members}名</td><td className={td}>{hapico.m}名</td><td className={td}>{hapico.f}名</td><td className={td}>{hapicoMaleRatio}％・男性は女性の約{hapicoMf}倍</td></tr>
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>しまコ会員の年齢</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>合計</th><th className={th}>全体に占める割合（当サイト算出）</th></tr></thead>
                <tbody>
                  {shimacoAges.map((a) => (
                    <tr key={a.band} className="border-t border-[#E5DCCF] align-top"><td className={td}>{a.band}</td><td className={td}>{a.m}名</td><td className={td}>{a.f}名</td><td className={td}>{a.m + a.f}名</td><td className={td}>{pct(a.m + a.f, shimaco.members)}％</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>合計</td><td className={td}>{shimaco.m}名</td><td className={td}>{shimaco.f}名</td><td className={td}>{shimaco.members}名</td><td className={td}>100％</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              しまコ会員は30〜44歳が{age30to44}名で、全体の{pct(age30to44, shimaco.members)}％を占めます。25〜29歳では男女がほぼ同数ですが、年代が上がるほど男性の比率が高くなり、45〜49歳では男性が女性の約{(73 / 16).toFixed(1)}倍です（いずれも当サイト算出）。市町村別では松江市（248名）と出雲市（169名）で会員の6割以上を占めます。はぴこ相談者は出雲市（300名）と松江市（197名）が多く、県東部が全体の72％です。
            </p>
            <p>
              山陰連携を希望している会員は、2026年9月末時点で、しまコが{sanin.shimaco}名（しまコ会員の{pct(sanin.shimaco, shimaco.members)}％、当サイト算出）、鳥取県のえんトリーが{sanin.entry}名で、合計1,216名です。山陰連携を希望した場合は、えんトリー米子センター（月曜・金曜は閉所）でも閲覧・申込みができます。えんトリーの会員とのお引合せは、えんトリーのルールに従い、対面の場合は原則として鳥取県内で行います。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENM_STATUS_PDF_URL} {...ext}>しまね縁結びサポートセンター公式「しまコ稼働状況（R8.9月末時点）」（PDF）</a>・<a href={ENM_HAPICO_CITY_PDF_URL} {...ext}>同「はぴこ市町村別相談者登録数（令和8年10月末現在）」（PDF）</a>・<a href={ENM_HAPICO_AGE_PDF_URL} {...ext}>同「年齢区分別相談者登録数」（PDF）</a>・<a href={ENM_SHIMACO_URL} {...ext}>同「しまねコンピューターマッチング『しまコ』」</a>・<a href={ENM_RULE_PDF_URL} {...ext}>同「しまコ利用規約（R8.7.24～）」（PDF）</a>（いずれも2026年11月30日確認）。割合・倍率は当サイトが公表値から算出したもので、センターが公表している数値ではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">はぴこ・しまコの年度別実績と成婚数</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年度</th><th className={th}>はぴこ相談者数（年度末）</th><th className={th}>はぴこのお見合い設定数</th><th className={th}>はぴこの交際数</th><th className={th}>しまコ登録者数（年度末）</th><th className={th}>成婚数（はぴこ・しまコ・イベントの計）</th></tr></thead>
                <tbody>
                  {yearly.map((r) => (
                    <tr key={r.y} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.y}</td><td className={td}>{r.soudan}人</td><td className={td}>{r.omiai}件</td><td className={td}>{r.kosai}件</td><td className={td}>{r.shimaco}人</td><td className={td}>{r.wed}組</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              センターが公表している活動実績では、成婚数は令和3年度の82組から令和7年度の32組に減っています。はぴこの相談者数も、令和元年度末の1,448人から令和7年度末の1,103人に減少しています。なお、平成28年度から令和7年度までの各年度の成婚組数を当サイトで合計すると637組となり、公式サイトのトップページに表示されている「センター設置後累計値 637組（R8.3.31現在）」と一致します。はぴこの成婚数には、はぴこに登録し、はぴこ以外で出会ったお相手との成婚も含まれます。
            </p>
            <p>
              しまコは2018年10月19日の運用開始から2026年10月31日までの累計で、お引き合わせ{shimaco.meet.toLocaleString()}組、カップリング（双方が連絡先を交換）{shimaco.couple}組、成婚報告{shimaco.wed}組です。当サイトが算出すると、お引き合わせのうちカップリングに至った割合は約{coupleRate}％、カップリングのうち成婚報告に至った割合は約{wedRate}％です。お引き合わせ件数には期日が到来していないものも含まれるため、目安としてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENM_RESULTS_PDF_URL} {...ext}>しまね縁結びサポートセンター公式「縁結びボランティア『はっぴぃこーでぃねーたー』活動実績（R8年9月末）」（PDF）</a>・<a href={ENM_TOP_URL} {...ext}>同 トップページ</a>・<a href={ENM_SHIMACO_URL} {...ext}>同「しまねコンピューターマッチング『しまコ』」</a>・<a href={ENM_CUMULATIVE_PDF_URL} {...ext}>同「しまコ登録者数等累計（2026.9.30時点）」（PDF）</a>（いずれも2026年11月30日確認）。割合は当サイト算出です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">島根県の婚姻件数と年代別の未婚率</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>婚姻件数</th><th className={th}>婚姻率（人口千対）</th></tr></thead>
                <tbody>
                  {konin.map((k) => (
                    <tr key={k.y} className="border-t border-[#E5DCCF] align-top"><td className={td}>{k.y}</td><td className={td}>{k.n.toLocaleString()}組</td><td className={td}>{k.rate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              島根県の婚姻件数は、令和元年の2,625組から令和6年の1,982組へ{koninDrop}組（{koninDropRate}％）減少しました（当サイト算出）。令和6年の婚姻率3.1は過去最低で、平均初婚年齢は夫30.5歳、妻29.3歳です。数値は各年の人口動態月報年計（概数）にもとづくもので、令和3年は翌年の資料で2,337組と示されています。参考として、センターの令和6年度の成婚数55組を令和6年の県の婚姻件数で割ると約{r6Share}％です（年度と暦年の違いがあるため、当サイトが算出した目安です）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>島根県 男性</th><th className={th}>島根県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th><th className={th}>島根県の未婚者数（男性／女性）</th><th className={th}>男性の超過数</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF] align-top"><td className={td}>{c.age}</td><td className={td}>{c.sM}</td><td className={td}>{c.sF}</td><td className={td}>{c.jpM}</td><td className={td}>{c.jpF}</td><td className={td}>{c.nM}人／{c.nF}人</td><td className={td}>{c.diff}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              令和2年国勢調査をもとに当サイトが算出した未婚率（配偶関係不詳を除く）では、島根県は男女とも多くの年代で全国を下回っており、特に女性は25〜49歳のすべての年代で全国より低くなっています。一方、未婚者数は25〜49歳のすべての年代で男性が女性を上回り、合計では男性33,852人、女性21,737人と、男性が約1.6倍です（当サイト算出）。しまコやはぴこで男性の登録が多い傾向は、県全体の未婚者の構成とも重なっています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市</th><th className={th}>30〜34歳 男性</th><th className={th}>30〜34歳 女性</th><th className={th}>35〜39歳 男性</th><th className={th}>35〜39歳 女性</th></tr></thead>
                <tbody>
                  {cities.map((c) => (
                    <tr key={c.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{c.name}</td><td className={td}>{c.m30}</td><td className={td}>{c.f30}</td><td className={td}>{c.m35}</td><td className={td}>{c.f35}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_KONIN_R6_URL} {...ext}>島根県「令和６年人口動態月報年計(概数)の概況－島根県版－ ４．婚姻・離婚」（PDF）</a>、および<a href={PREF_JINKO_URL} {...ext}>島根県「人口動態統計」</a>に掲載の令和元年〜令和5年の同資料・<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat、Excel）</a>（いずれも2026年11月30日確認）。未婚率は「未婚 ÷（総数 − 配偶関係不詳）」で当サイトが算出したもので、国籍総数の値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">センターの所在地と開所時間、市町村の閲覧会場・交流サロン</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>センター</th><th className={th}>所在地</th><th className={th}>電話</th><th className={th}>開所時間・休所日</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>松江センター</td><td className={td}>松江市殿町8-3 タウンプラザしまね2F</td><td className={td}>0852-61-1150</td><td className={td}>9:00〜17:00（火・水曜、祝日、年末年始は休所）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>浜田センター</td><td className={td}>浜田市野原町1826-1 いわみーる4F</td><td className={td}>0855-25-1150</td><td className={td}>9:00〜17:00（火・水曜、祝日、毎月第4土曜日、年末年始は休所）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              しまコのプロフィールは、センターのほか、県内14市町（松江市・浜田市・出雲市・益田市・大田市・安来市・江津市・雲南市・奥出雲町・飯南町・美郷町・海士町・西ノ島町・隠岐の島町）の閲覧会場でも、来所予約のうえで閲覧できます。はぴこの定例の結婚相談会「はぴこ交流サロン」は、安来・松江・雲南・奥出雲・飯南・出雲・大田・江津・浜田・益田・隠岐の11会場で月1回程度開かれており、会場によって事前予約の要否が異なります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENM_ABOUT_URL} {...ext}>しまね縁結びサポートセンター公式「しまね縁結びサポートセンターとは」</a>・<a href={ENM_FLOW_URL} {...ext}>同「しまコご利用の流れ」</a>・<a href={ENM_HAPICO_URL} {...ext}>同「島根はっぴぃこーでぃねーたー『はぴこ』」</a>（いずれも2026年11月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">市町村の支援：結婚新生活支援事業と登録料の補助</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（県の案内による）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>実施市町村（令和8年度）</td><td className={td}>{shinseikatsuTowns.join("・")}（2市6町）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象世帯</td><td className={td}>令和8年1月1日〜令和9年3月31日に婚姻し、夫婦ともに婚姻日の年齢が39歳以下、世帯所得500万円未満で、市町村の要件を満たす世帯</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>夫婦で受ける講座等</td><td className={td}>ライフデザイン支援講座、プレコンセプションケアに関する講座、医療機関への妊娠・出産に関する相談、共家事・共育て講座のいずれか</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>住宅取得費用、リフォーム費用、住宅賃借費用、引越費用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>上限額</td><td className={td}>1世帯30万円（夫婦ともに29歳以下の場合は60万円）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              対象世帯や上限額は市町村によって異なる場合があるため、各市町のホームページで最新の内容をご確認ください。松江市・出雲市は、2026年11月30日時点の県の一覧には含まれていません。
            </p>
            <p>
              結婚相談所の登録料については、浜田市が令和7年度（2025年4月1日〜2026年3月31日に支払った分）に、20〜39歳の市民を対象として、しまコの入会登録料・更新料の実費負担分を補助していました。令和8年度の実施状況は、2026年11月30日時点で浜田市公式サイト上の案内を確認できませんでした。そのほかの市町村による結婚相談所の登録料補助も、同日時点で公式の案内を確認できていません。利用を検討する場合は、お住まいの市町村の窓口にお問い合わせください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_SHINSEIKATSU_URL} {...ext}>島根県「結婚・妊娠・共育ての相談機会提供・支援プログラム」</a>・<a href={ENM_HAMADA_R7_URL} {...ext}>しまね縁結びサポートセンター公式 お知らせ「『しまコ』への登録料・更新料が補助されます！(浜田市在住の20～30代対象)」（2025年4月23日）</a>（いずれも2026年11月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">近隣県のセンター・民間の結婚相談所との費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス・条件</th><th className={th}>登録費用</th><th className={th}>お見合い等の費用・特徴</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>はぴこ（島根県）</td><td className={td}>相談・申込みは無料</td><td className={td}>お見合い時の飲食代・会場費は自己負担</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>しまコ（島根県）</td><td className={td}>10,000円/2年（2027年3月31日まで男性5,000円・女性0円）</td><td className={td}>センターでは交通費・飲物代不要。喫茶店等はサポーター交通費1,000円＋飲物代</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/tottori/" className="text-[#A08447] underline">鳥取県「えんトリー」</Link></td><td className={td}>0円（2年間有効・更新も無料）</td><td className={td}>お見合い1回につき1人1,000円＋飲食代</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/okayama/" className="text-[#A08447] underline">岡山県「おかやま縁むすびネット」</Link></td><td className={td}>10,000円/2年（2027年3月31日まで無料）</td><td className={td}>お引合せ1回2,000円（オンライン1,000円）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/yamaguchi/" className="text-[#A08447] underline">山口県「やまぐち結婚応縁センター」</Link></td><td className={td}>入会金・更新料は無料</td><td className={td}>登録期間1年・更新2回まで（2026年12月25日時点でシステム停止中・新規登録は不可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              上の表は、公式に公表されている料金から当サイトが整理した目安です。しまコは、キャンペーン期間中に登録すると、2年間の登録費用が男性5,000円、女性0円で済みます。センターでのお引合せはサポーターの交通費や飲物代が不要なため、例えば男性が2年間にセンターで5回お引合せをした場合でも、費用は登録料の5,000円です（当サイトの試算。交際中の飲食代などは含みません）。
            </p>
            <p>
              一方で、しまコ会員は男性が女性の約{shimacoMf}倍で、お相手探しは会員自身が行う仕組みです。はぴこの相談者数とセンター全体の成婚数は、近年減少しています。民間の結婚相談所は、費用がかかる代わりに、担当者がお相手を提案したり、交際中の相談に継続的に応じたりするところが多くあります。当サイトの相談所データベースは島根県を収録していないため、県内の民間相談所の個別情報は掲載しておりませんが、島根県内から利用できるオンライン型の結婚相談所や、広島方面の結婚相談所も選択肢になります。費用と支援の手厚さのどちらを重視するかを整理したうえで比較されることをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。鳥取県・岡山県・山口県の料金は、当サイトの各ページで各公式サイトの情報を確認した内容です。料金や補助の内容は変更される場合があります。ご利用前に、公式サイトにて最新情報をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/izumo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">出雲市の婚活</Link>
            <Link href="/knowledge/tottori/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">えんトリー（鳥取県）</Link>
            <Link href="/knowledge/okayama/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">おかやま縁むすびネット（岡山県）</Link>
            <Link href="/knowledge/yamaguchi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">やまぐち結婚応縁センター（山口県）</Link>
            <Link href="/area/hiroshima/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">広島の結婚相談所</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の選び方</Link>
            <Link href="/knowledge/40s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">40代の婚活の現状</Link>
            <Link href="/compare/online/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">オンライン結婚相談所の比較</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">24社の料金比較</Link>
            <Link href="/knowledge/aomori/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">青森県の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/nakano/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">中野区の結婚相談所</Link>
            <Link href="/knowledge/tsubame/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">燕市の婚活支援</Link>
            <Link href="/knowledge/ichinoseki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">一関市の婚活支援</Link>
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

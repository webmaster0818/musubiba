import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-11-30 確認）。
// ・市の結婚支援事業の一覧（縁結び支援事業・i-サポ等入会登録助成・おでかけiサポ一関・4市町合同婚活事業・新婚夫婦生活支援補助金・出会い創出支援事業費補助金・縁結び支援員の募集）、担当課（まちづくり推進部交流推進課・0191-21-8194）：一関市「結婚支援メニュー」（2025年6月11日更新）
// ・令和7年度地域少子化対策重点推進交付金活用計画（2025年6月11日現在。4市町合同婚活事業35万円、婚活イベントの開催100万円、i-サポ等入会助成17万円、結婚新生活支援事業費補助金1,590万円）：同ページ添付「事業計画（PDF）」
// ・縁結び支援事業（18歳以上の独身の方・会員登録料無料・登録期間は年度末まで・予約制・お見合いに縁結び支援員が同席）、縁結び支援員活動実績（令和2〜7年度）：一関市「縁結び支援事業」（2024年5月1日更新）
// ・会費無料・お見合いの飲食や会場費は自己負担・本人確認書類の写しの提出・年度末の自動退会：一関市「一関市縁結び支援会員登録規約」（PDF）
// ・縁結び支援員の要件（市内在住・20歳以上おおむね70歳以下・結婚相談や紹介を職業としていない方）・登録期間2年・活動報償費月額2,500円：一関市「縁結び支援員を募集します」（2023年2月21日更新）
// ・i-サポ・みやマリの入会登録料助成（i-サポ10,000円を市が10,000円負担・同意書をi-サポへ入会時提出／みやマリ11,000円に対し市が5,000円助成・入会登録の日から3か月以内に市へ申請）：一関市「『i‐サポ』および『みやマリ』の入会登録料を助成します」（2025年6月12日更新）と添付チラシ（PDF）
// ・おでかけi-サポ一関（完全予約制・入会金1万円（2年分）は令和7年度から市が負担・申込先 i-サポ奥州 0197-34-1188）：一関市「『おでかけiサポ一関』について」（2025年7月1日更新）
// ・i-サポの拠点（盛岡・宮古・奥州）、おでかけi-サポの一関会場（一関市民センター「なのはなプラザ」・月2回）、入会条件、150組以上の成婚：岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』」（令和6年12月3日更新）
// ・i-サポの登録料（通常1万円・会員有効期間2年間・登録後の追加費用なし）、県内30市町村の助成（令和7年10月1日現在）、AIを活用したマッチング：岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』登録料助成について」（令和7年10月24日更新）
// ・i-サポ公式サイト（www.ikiiki-iwate.com）：2026年11月30日 21時台に接続を試み、メンテナンス中の表示（HTTP 503）で内容を確認できず
// ・令和7年度の県主催縁結びイベント（県南エリア：2025年11月22日・奥州市・男性9名女性7名・4組成立）：岩手県「令和7年度 県主催～縁結びイベントのお知らせ～」（令和8年2月16日更新）
// ・令和8年度i-サポ会員向けスキルアップセミナー（会員限定）：岩手県「結婚支援イベント情報」（令和8年8月5日更新）
// ・4市町合同婚活事業の開始年度（平成27年度）・令和2年度の中止・平成29年度〜令和7年度の開催結果（会場・参加者数・カップル成立数）：一関市「4市町合同婚活事業 活動報告」（2025年2月7日更新）
// ・「お見合いトラベルin一関・平泉」（2026年12月12〜13日・25〜45歳の独身男女各25名・男性は4市町在住者・申込期限12月2日・株式会社Hyatt 070-8999-4468）：一関市「4市町合同婚活イベント『お見合いトラベルin一関・平泉』参加者募集！」（2026年10月2日更新）
// ・同イベントの参加費（男女とも11,000円・税込）・含まれないもの・抽選結果通知日12月4日：同ページ添付のチラシ（PDF）
// ・新婚夫婦生活支援補助金（令和8年度。対象の婚姻期間・要件・対象経費・上限60万円／30万円・県独自上乗せ10万円・申請期限・事前相談）：一関市「一関市新婚夫婦生活支援補助金について」（2026年4月1日更新）
// ・同補助金の最大70万円（県独自上乗せ補助含む）・最大30万円：同ページ添付のチラシ（PDF）
// ・県の結婚新生活支援事業（29歳以下の上限70万円の内訳、令和7年度の実施30市町村に一関市を含む）：岩手県「結婚新生活支援事業」（令和7年8月19日更新）
// ・出会い創出支援事業費補助金（参加者1人2,000円・1事業4万円限度・同一年度10万円限度など）、令和7年度実績（一関商工会議所青年部花泉支部・19名・38,000円）：一関市「出会い創出支援事業費補助金について」（2023年7月14日更新）と添付の実績（PDF）
// ・みやマリ！の入会登録料（11,000円・2年間有効・20歳代は5,500円・月会費と成婚手数料なし）：みやぎ結婚支援センター「初めての方へ」
// ・みやマリ！の対象（20〜49歳、宮城県内在住・在勤または近い将来宮城県に移住を考えている方）、イベント参加者の住所制限なし：同「よくあるご質問」
// ・登録料助成実施市町村一覧に岩手県一関市（半額・上限5,000円）が掲載：同「登録料助成実施市町村一覧」（2026-11-30 時点）
// ・年齢5歳階級別・男女別の未婚者数（一関市・岩手県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.ichinoseki.iwate.jp";
const MENU_URL = `${CITY}/archive/contents-124898`;
const PLAN_R7_PDF = `${CITY}/uploads/public/archive_0000002085_00/%E3%80%90R7%E5%9F%B7%E8%A1%8C%E3%80%9103%E5%B2%A9%E6%89%8B%E7%9C%8C%E3%83%BB%E4%B8%80%E9%96%A2%E5%B8%82.pdf`;
const ENMUSUBI_URL = `${CITY}/archive/contents-124894`;
const ENMUSUBI_KIYAKU_PDF = `${CITY}/uploads/public/archive_0000002086_00/%E3%80%90R7%E3%80%91%E4%B8%80%E9%96%A2%E5%B8%82%E7%B8%81%E7%B5%90%E3%81%B3%E6%94%AF%E6%8F%B4%E4%BC%9A%E5%93%A1%E7%99%BB%E9%8C%B2%E8%A6%8F%E7%B4%84.pdf`;
const SHIENIN_URL = `${CITY}/archive/contents-144247`;
const JOSEI_URL = `${CITY}/archive/contents-144387`;
const ODEKAKE_URL = `${CITY}/archive/contents-124736`;
const YONSHI_REPORT_URL = `${CITY}/archive/contents-124893`;
// 募集ページ（/archive/p20261005115642）は 2026-12-30 時点で 404（掲載終了）。リンクはチラシPDFに変更
const OMIAI_TRAVEL_PDF = `${CITY}/uploads/public/archive_0000006437_00/%E3%80%90%E5%AE%8C%E6%88%90%E7%89%88%E3%80%91%E3%81%8A%E8%A6%8B%E5%90%88%E3%81%84%E3%83%88%E3%83%A9%E3%83%99%E3%83%ABin%E4%B8%80%E9%96%A2%E3%83%BB%E5%B9%B3%E6%B3%89.pdf`;
const PIKA_URL = `${CITY}/archive/p20261214171734`;
const SODANKAI_URL = `${CITY}/archive/p20260611130625`;
const SHINKON_URL = `${CITY}/archive/contents-124733`;
const SHINKON_PDF = `${CITY}/uploads/public/archive_0000000851_00/%E3%83%81%E3%83%A9%E3%82%B7%E5%AE%8C%E6%88%90%E3%83%87%E3%83%BC%E3%82%BF.pdf`;
const DEAI_HOJO_URL = `${CITY}/archive/contents-144285`;
const PREF = "https://www.pref.iwate.jp/kurashikankyou/kosodate/shoushika/1003458";
const PREF_ISAPO_URL = `${PREF}/1003467.html`;
const PREF_ISAPO_JOSEI_URL = `${PREF}/1067589.html`;
const PREF_EVENT_R7_URL = `${PREF}/1089764.html`;
const PREF_EVENT_INFO_URL = `${PREF}/1003468.html`;
const PREF_SHINSEIKATSU_URL = `${PREF}/1043051.html`;
const MIYAMARI_GUIDE_URL = "https://miya-mari.net/guide/";
const MIYAMARI_FAQ_URL = "https://miya-mari.net/faq/";
const MIYAMARI_SUPPORT_URL = "https://miya-mari.net/support_town/";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 一関市「縁結び支援事業」の縁結び支援員活動実績（令和2年度〜令和7年度）
const enmusubi = [
  { fy: "令和7年度", soudan: 22, mendan: 8, hikiawase: 2, seikon: 2 },
  { fy: "令和6年度", soudan: 47, mendan: 11, hikiawase: 4, seikon: 0 },
  { fy: "令和5年度", soudan: 26, mendan: 36, hikiawase: 2, seikon: 0 },
  { fy: "令和4年度", soudan: 119, mendan: 43, hikiawase: 6, seikon: 0 },
  { fy: "令和3年度", soudan: 191, mendan: 52, hikiawase: 13, seikon: 3 },
  { fy: "令和2年度", soudan: 113, mendan: 36, hikiawase: 5, seikon: 1 },
];

// 一関市「4市町合同婚活事業 活動報告」（2025年2月7日更新）から転記。令和2年度は中止
const yonshi = [
  { fy: "令和7年度", date: "2026年1月17日", venue: "栗原市文化会館アポロプラザ（栗原市）", age: "25〜45歳", men: 24, women: 23, couples: 6 },
  { fy: "令和6年度", date: "2024年11月3日", venue: "みやぎの明治村ほか（登米市）", age: "25〜45歳", men: 24, women: 22, couples: 9 },
  { fy: "令和5年度（2）", date: "2023年10月29日", venue: "平泉町学習交流施設エピカ／毛越寺庭園（平泉町）", age: "25〜35歳", men: 12, women: 8, couples: 4 },
  { fy: "令和5年度（1）", date: "2023年6月25日", venue: "花と泉の公園（一関市）", age: "30〜45歳", men: 11, women: 6, couples: 5 },
  { fy: "令和4年度", date: "2023年1月29日", venue: "栗原市教育センター（栗原市）", age: "20代〜30代", men: 11, women: 10, couples: 4 },
  { fy: "令和3年度", date: "2022年1月23日", venue: "オンライン", age: "20代〜30代", men: 6, women: 4, couples: 2 },
  { fy: "令和元年度", date: "2020年2月2日", venue: "ホテルグランドプラザ浦島（栗原市）", age: "記載なし", men: 30, women: 29, couples: 9 },
  { fy: "平成30年度", date: "2019年3月10日", venue: "有限会社伊豆沼農産（登米市）", age: "記載なし", men: 30, women: 30, couples: 11 },
  { fy: "平成29年度", date: "記載なし", venue: "平泉町内（一関市・平泉町の連携により実施）", age: "記載なし", men: 30, women: 28, couples: 8 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。un=未婚、base=総数−配偶関係不詳
const census = {
  ages: ["25〜29歳", "30〜34歳", "35〜39歳", "40〜44歳", "45〜49歳"],
  ichinoseki: {
    m: { un: [1412, 1204, 1220, 1264, 1182], base: [1944, 2233, 2904, 3410, 3615] },
    f: { un: [994, 738, 658, 591, 551], base: [1737, 2094, 2685, 3206, 3389] },
  },
  iwate: {
    m: { un: [16711, 13613, 12322, 12253, 12439], base: [23544, 26910, 32238, 37723, 41603] },
    f: { un: [13104, 8973, 7654, 7141, 6881], base: [22252, 25823, 31391, 36261, 39566] },
  },
  japan: {
    m: { un: [2009359, 1440358, 1197991, 1154540, 1254286], base: [2757206, 3041719, 3468049, 3971525, 4619747] },
    f: { un: [1720868, 1070318, 822942, 769440, 813608], base: [2756563, 3036367, 3481229, 3967712, 4630911] },
  },
};

const pct = (un: number, base: number) => ((un / base) * 100).toFixed(1);
const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);

export const metadata: Metadata = {
  title: "一関市で婚活する方へ｜市の縁結び支援（無料のお見合い）・i-サポ登録料の全額助成・4市町合同婚活と新婚補助最大70万円",
  description:
    "一関市は、縁結び支援員が仲立ちする無料のお見合い事業、i-サポの登録料の全額助成、栗原市・登米市・平泉町との合同婚活イベント、最大70万円の新婚夫婦生活支援補助金を実施しています。国勢調査の未婚率も当サイトで算出しています。",
  alternates: { canonical: "/knowledge/ichinoseki/" },
};

const faqs = [
  {
    q: "一関市に市営の結婚相談所はありますか？",
    a: "一関市は「縁結び支援事業」として、市に登録した縁結び支援員（仲人）が会員のプロフィールや希望条件をもとにお相手を探し、お見合いを仲立ちする事業を行っています。対象は結婚を希望し、自ら結婚に向けた活動に取り組む18歳以上の独身の方で、会員登録料は無料です（お見合いの飲食費や会場費は自己負担）。登録期間は登録した年度の3月末までで、継続する場合は再度の申込みが必要です。会員登録申込書は結婚相談会または市交流推進課の窓口で渡しており、いずれも事前予約制です。お見合いの実現は約束されていない点にご注意ください。",
  },
  {
    q: "一関市民がi-サポに入会すると、登録料はいくらかかりますか？",
    a: "i-サポの登録料は通常1万円（会員有効期間2年間、登録後の追加費用なし）です。一関市の公式ページ（2025年6月12日更新）では、一関市内に住所がある方の登録料1万円を市が全額負担し、入会時にi-サポへ同意書を提出する手続きと案内されています。「おでかけiサポ一関」のページ（2025年7月1日更新）にも、令和7年度から市が負担していると記載されています。令和8年度の取扱いについては市のページの更新日が令和7年度のため、入会前に交流推進課（0191-21-8194）またはi-サポ奥州（0197-34-1188）にご確認ください。",
  },
  {
    q: "「お見合いトラベルin一関・平泉」には誰が参加できますか？",
    a: "栗原市・登米市・一関市・平泉町の4市町合同婚活イベントで、2026年12月12日（土）〜13日（日）の日程で募集されました（終了）。募集時の対象は25〜45歳の独身男女各25名で、男性は4市町に在住の方に限られ、女性の居住地は問いません。応募者が多い場合は抽選とされていました。参加費は男女とも11,000円（税込。食事・アクティビティ代・現地移動費込み、宿泊費や集合場所までの往復交通費などは含まない）でした。申込みは2026年12月2日（水）に締め切られています。",
  },
  {
    q: "一関市の新婚夫婦生活支援補助金はいくらもらえますか？",
    a: "令和8年度は、2026年1月1日から2027年3月31日までに婚姻届が受理された方（パートナーシップ宣誓の受領証の交付を受けた方を含む）が対象です。夫婦ともに29歳以下の場合は上限60万円に岩手県独自上乗せの10万円が加算され、市のチラシでは最大70万円と案内されています。一方または双方が30歳以上39歳以下の場合は上限30万円です。夫婦の所得の合計が500万円未満であること、夫婦の双方が県または市の指定するライフプランに関するセミナーを1回以上受講していることなども要件です。対象経費は2026年4月1日から2027年3月31日までに支払った新居の購入費・賃料等・リフォーム費用・引越費用で、申請期限は2027年3月31日です。利用する場合は事前に交流推進課へ相談するよう案内されています。",
  },
  {
    q: "一関市に住んでいても、宮城県のみやマリ！に登録できますか？",
    a: "みやマリ！の入会対象は、20〜49歳で宮城県内に在住・在勤、または近い将来宮城県への移住を考えている方です。一関市に住み一関市内で働いている方は、移住の予定がない限り対象外となります。宮城県内に勤めている方などが登録した場合、入会登録料11,000円に対して一関市から5,000円の助成があり、入会登録の日から3か月以内に市へ申請します（当サイトの計算では自己負担は6,000円）。なお、みやマリ！のイベントは参加者の居住地の制限がないとされています。",
  },
  {
    q: "46歳以上でも利用できる一関市の結婚支援はありますか？",
    a: "4市町合同婚活イベントは近年の対象が25〜45歳で、市が募集している「ピカいちコン」（2027年1月31日）も満25〜45歳が対象です。一方、市の縁結び支援事業は「18歳以上の独身の方」、i-サポは「20歳以上の独身の方」が対象で、いずれも公式ページに年齢の上限の記載はありません（2026年11月30日時点）。民間の結婚相談所を検討する場合は、入会できる年齢を各社の規定でご確認ください。",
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
  headline: "一関市で婚活する方へ：市の縁結び支援事業、i-サポ登録料の助成、4市町合同婚活イベント、新婚夫婦生活支援補助金と民間の結婚相談所の比較",
  description:
    "一関市の縁結び支援事業の実績、i-サポとみやマリ！の登録料助成、4市町合同婚活イベントの開催結果と募集中のイベント、新婚夫婦生活支援補助金（最大70万円）、国勢調査の未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-11-30",
  dateModified: "2026-12-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/ichinoseki/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "一関市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/ichinoseki/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

export default function KnowledgeIchinoseki() {
  const enTotal = {
    soudan: sum(enmusubi.map((r) => r.soudan)),
    mendan: sum(enmusubi.map((r) => r.mendan)),
    hikiawase: sum(enmusubi.map((r) => r.hikiawase)),
    seikon: sum(enmusubi.map((r) => r.seikon)),
  };
  const yTotal = {
    men: sum(yonshi.map((r) => r.men)),
    women: sum(yonshi.map((r) => r.women)),
    couples: sum(yonshi.map((r) => r.couples)),
  };
  const unMen = sum(census.ichinoseki.m.un);
  const unWomen = sum(census.ichinoseki.f.un);
  const censusRows = [
    { label: "一関市", d: census.ichinoseki },
    { label: "岩手県", d: census.iwate },
    { label: "全国", d: census.japan },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "一関市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          一関市で婚活する方へ：市の縁結び支援事業、i-サポ登録料の助成、4市町合同婚活イベント、新婚夫婦生活支援補助金と民間の結婚相談所の比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月30日（募集中の婚活イベント「ピカいちコン」と結婚相談会を一関市公式サイトで確認して追加）。前回更新: 2026年12月29日（終了した催しの表記を更新）。前回更新: 2026年11月30日（市の事業は同日に一関市公式サイト、県の事業とi-サポの情報は岩手県公式サイト、みやマリ！はみやぎ結婚支援センター公式サイト、未婚率は総務省統計局の国勢調査の表で確認）</p>

        <CenterStopNotice center="iwate" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />一関市の結婚支援は「市の縁結び支援事業」「県のi-サポの登録料助成」「4市町合同婚活イベント」「新婚夫婦生活支援補助金」が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>一関市は、市の<strong>縁結び支援員（仲人）がお相手を探してお見合いを仲立ちする「縁結び支援事業」</strong>を行っています。18歳以上の独身の方が対象で、<strong>会員登録料は無料</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>岩手県の結婚サポートセンター「i-サポ」の登録料（通常1万円・2年間有効）は、<strong>一関市が全額を負担</strong>すると市のページ（2025年6月12日更新）に記載されています。一関市民センター「なのはなプラザ」では出張窓口「おでかけi-サポ」が開かれています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>栗原市・登米市・平泉町と合同の<strong>「お見合いトラベルin一関・平泉」（2026年12月12〜13日、参加費11,000円、申込期限12月2日）</strong>は終了しました。次の催しとして、市は<strong>婚活イベント「ピカいちコン」（2027年1月31日・男性2,500円・女性500円・申込期限1月22日16時）</strong>の参加者を募集しています（2026年12月30日確認）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>新婚世帯には、新居の購入費・家賃・リフォーム費用・引越費用を<strong>最大70万円</strong>（夫婦ともに29歳以下、県独自上乗せ10万円を含む。それ以外の39歳以下の世帯は最大30万円）補助しています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">一関市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              一関市の結婚支援は、まちづくり推進部交流推進課が担当しています。市の「結婚支援メニュー」に掲載されている事業と、市が案内している県などのセンターを、当サイトで次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={ENMUSUBI_URL} {...ext}>縁結び支援事業</a><br />一関市</td><td className={td}>縁結び支援員（仲人）が会員のプロフィールと希望条件をもとにお相手を探し、お見合いに同席</td><td className={td}>会員登録料無料（お見合いの飲食費・会場費は自己負担）</td><td className={td}>結婚を希望し、自ら結婚に向けた活動に取り組む18歳以上の独身の方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_ISAPO_URL} {...ext}>“いきいき岩手”結婚サポートセンター「i-サポ」</a><br />岩手県</td><td className={td}>会員登録制の1対1のお見合いの機会の提供（AIを活用したマッチングシステム）</td><td className={td}>登録料1万円（2年間有効）を一関市が全額負担（市のページの記載）</td><td className={td}>岩手県に在住・在勤、または結婚後にお相手と岩手県に居住できる20歳以上の独身の方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={YONSHI_REPORT_URL} {...ext}>4市町合同婚活事業</a><br />栗原市・登米市・一関市・平泉町</td><td className={td}>4市町が合同で開く婚活イベント（平成27年度から実施）</td><td className={td}>お見合いトラベルは11,000円（宿泊費などは別）</td><td className={td}>25〜45歳の独身男女。男性は4市町在住者、女性は居住地を問わない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHINKON_URL} {...ext}>新婚夫婦生活支援補助金</a><br />一関市</td><td className={td}>新居の購入費・賃料等・リフォーム費用・引越費用の一部を補助</td><td className={td}>最大70万円（夫婦ともに29歳以下）・最大30万円（その他）を受け取れる</td><td className={td}>婚姻日に夫婦ともに39歳以下、所得の合計が500万円未満、指定セミナーの受講など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={MIYAMARI_GUIDE_URL} {...ext}>みやぎ結婚支援センター「みやマリ！」</a><br />宮城県</td><td className={td}>AIによる紹介・検索サービスを使った会員制のマッチング支援</td><td className={td}>入会登録料11,000円（2年間有効）。一関市が5,000円を助成</td><td className={td}>20〜49歳で宮城県内に在住・在勤、または近い将来宮城県への移住を考えている方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={DEAI_HOJO_URL} {...ext}>出会い創出支援事業費補助金</a><br />一関市</td><td className={td}>市内で独身男女の出会いの場となるイベントや講演会を開く企業・団体・個人への補助</td><td className={td}>参加者1人あたり2,000円、1事業4万円まで（主催者向け）</td><td className={td}>市内の企業・団体または市内在住の個人で、結婚相手紹介業を営んでいないもの</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className="font-medium text-[#2C2C2C]">募集中の催し（2026年12月30日時点）</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>婚活イベント「ピカいちコン」</th><th className={th}>結婚相談会</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2027年1月31日（日）13時〜16時（受付12時45分から）</td><td className={td}>2027年1月30日（土）10時〜12時（1人30分程度）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>SWS東日本シビックホール一関（一関文化センター）2階 多目的室</td><td className={td}>なのはなプラザ（大町4-29）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象・定員</td><td className={td}>満25〜45歳の独身男女各10名（多数の場合は抽選）。男性は市内に在住または勤務する方、女性は居住地の制限なし</td><td className={td}>結婚を希望する独身の方（本人に限る）。先着3人</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>費用</td><td className={td}>男性2,500円・女性500円（女性は友達との参加で半額）</td><td className={td}>無料</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込期限</td><td className={td}>1月22日（金）16時。市のページの二次元コードから申込み</td><td className={td}>1月20日（水）。交流推進課または市の結婚支援窓口（0191-21-8872）へ電話</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>一般社団法人おせっ会（0198-29-4192）</td><td className={td}>まちづくり推進部交流推進課（0191-21-8194）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              「ピカいちコン」は、1対1のフリートークとグループトークで交流する形式で、イベントネームで参加できます。当日のマッチング発表はなく、結果は翌日に知らされます。結婚相談会では、“いきいき岩手”結婚サポートセンターのアドバイザーが相談に応じます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PIKA_URL} {...ext}>一関市「婚活イベント『ピカいちコン』参加者募集！」（2026年12月18日更新）</a>・<a href={SODANKAI_URL} {...ext}>「結婚支援アドバイザーによる結婚相談会を開催します（予約制）」（2026年12月14日更新）</a>（いずれも2026年12月30日確認）。</p>
            <p>
              市の令和7年度の交付金活用計画（2025年6月11日現在）には、4市町合同婚活事業（総事業費35万円）とは別に「婚活イベントの開催」（総事業費100万円）が計上されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MENU_URL} {...ext}>一関市「結婚支援メニュー」（2025年6月11日更新）</a>・<a href={PLAN_R7_PDF} {...ext}>「令和7年度地域少子化対策重点推進交付金 活用計画（予定）」（PDF）</a>・<a href={ENMUSUBI_URL} {...ext}>「縁結び支援事業」（2024年5月1日更新）</a>・<a href={JOSEI_URL} {...ext}>「『i‐サポ』および『みやマリ』の入会登録料を助成します」（2025年6月12日更新）</a>・<a href={OMIAI_TRAVEL_PDF} {...ext}>「お見合いトラベルin一関・平泉」のチラシ（PDF）</a>・<a href={SHINKON_URL} {...ext}>「一関市新婚夫婦生活支援補助金について」（2026年4月1日更新）</a>・<a href={DEAI_HOJO_URL} {...ext}>「出会い創出支援事業費補助金について」（2023年7月14日更新）</a>・<a href={PREF_ISAPO_JOSEI_URL} {...ext}>岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』登録料助成について」（令和7年10月24日更新）</a>・<a href={MIYAMARI_FAQ_URL} {...ext}>みやぎ結婚支援センター「よくあるご質問」</a>（いずれも2026年11月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">市の縁結び支援事業（無料のお見合い事業）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              縁結び支援事業は、結婚を希望する独身男女にお相手を紹介するお見合い事業です。会員として登録すると、研修を受けた縁結び支援員がプロフィールと希望条件をもとにお見合い相手を探します。紹介の際は支援員から会員へ連絡し、男女ともに了承してからお見合いが行われ、お見合いには支援員が同席します。市のページには、お相手探しに努めるもののお見合いの実現を約束するものではないと記載されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>結婚を希望し、自ら結婚に向けた活動に取り組む18歳以上の独身の方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>費用</td><td className={td}>会員登録料は無料。お見合いの飲食費や会場費などは自己負担</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録期間</td><td className={td}>登録した日が属する年度の3月31日まで。継続する場合は再度の申込みが必要（手続きがない場合は退会）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込方法</td><td className={td}>会員本人が申し込み。「一関市縁結び支援会員登録規約」と「会員向けルール」に同意し、会員登録申込書（兼プロフィールカード）と身分を証明できる書類の写しを提出。申込書は結婚相談会または市交流推進課の窓口で渡しており、いずれも事前予約制</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>まちづくり推進部交流推進課（0191-21-8194）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市が公表している縁結び支援員の活動実績は次のとおりです。合計は当サイトで算出しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年度</th><th className={th}>相談・問い合わせ</th><th className={th}>面談した人数</th><th className={th}>引き合わせ件数</th><th className={th}>成婚件数</th></tr></thead>
                <tbody>
                  {enmusubi.map((r) => (
                    <tr key={r.fy} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.fy}</td><td className={td}>{r.soudan}件</td><td className={td}>{r.mendan}人</td><td className={td}>{r.hikiawase}件</td><td className={td}>{r.seikon}件</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top bg-[#FAF7F2]"><td className={td}>6年度の合計（当サイト算出）</td><td className={td}>{enTotal.soudan}件</td><td className={td}>{enTotal.mendan}人</td><td className={td}>{enTotal.hikiawase}件</td><td className={td}>{enTotal.seikon}件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              令和2年度から令和7年度までの6年度で、引き合わせは{enTotal.hikiawase}件、成婚は{enTotal.seikon}件です。相談・問い合わせの件数は令和3年度の191件から令和7年度は22件に減っています。1年あたりの引き合わせは数件の規模のため、市の縁結び支援事業は、i-サポや婚活イベント、民間の結婚相談所と併用して出会いの機会を増やす使い方が目安です。
            </p>
            <p>
              縁結び支援員は、市内に住所があり、20歳以上おおむね70歳以下で、結婚相談や紹介を職業としていない方が務めます。登録期間は2年間で、活動実績のあった月に月額2,500円の活動報償費が支払われます。市は支援員も募集しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENMUSUBI_URL} {...ext}>一関市「縁結び支援事業」（2024年5月1日更新）</a>・<a href={ENMUSUBI_KIYAKU_PDF} {...ext}>「一関市縁結び支援会員登録規約」（PDF）</a>・<a href={SHIENIN_URL} {...ext}>「縁結び支援員を募集します」（2023年2月21日更新）</a>（いずれも2026年11月30日確認）。合計は当サイト算出です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">県のi-サポと、一関市の登録料助成</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              “いきいき岩手”結婚サポートセンター「i-サポ」は、盛岡市・宮古市・奥州市に拠点を置く会員登録制の結婚サポートセンターです。県のページによると、AIを活用したマッチングシステムでお相手を探し、1対1のお見合いをセッティングしています。令和6年度のシステム改修により、性格診断・趣味検索・自宅閲覧・オンライン登録ができるようになりました（スタッフとの面談は必須で、来所またはオンラインを選べます）。県のページ（令和6年12月3日更新）には、150組以上の成婚カップルが誕生していると記載されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会条件</td><td className={td}>岩手県に在住・在勤、または県外に住んでいても結婚後にお相手と岩手県に居住できる方で、結婚を希望し、自ら努力する20歳以上の独身の方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録料</td><td className={td}>通常1万円。会員有効期間は2年間で、登録後の追加費用はなし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>一関市の助成</td><td className={td}>一関市内に住所がある会員の登録料1万円を市が全額負担。手続きは入会時にi-サポへ同意書を提出（市のページ・2025年6月12日更新）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>一関市内の窓口</td><td className={td}>おでかけi-サポ（一関市民センター「なのはなプラザ」）。県のページでは、釜石市・久慈市・二戸市・一関市で月2回開催と案内。完全予約制</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込先</td><td className={td}>“いきいき岩手”結婚サポートセンター i-サポ奥州（0197-34-1188）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              県のページでは、令和7年10月1日現在で県内30市町村がi-サポの会員登録料の全額または半額を助成していると案内されています。一関市は全額助成で、市の「おでかけiサポ一関」のページには「令和7年度から市が負担しています」と記載されています。市の助成のページの更新日は2025年6月12日のため、令和8年度の取扱いは入会前に交流推進課またはi-サポ奥州にご確認ください。
            </p>
            <p>
              <strong>i-サポの公式サイト（www.ikiiki-iwate.com）は、当サイトが2026年11月30日に接続を試みた時点でメンテナンス中の表示となっており、おでかけi-サポ一関会場の開催日時や入会手続きの詳細は確認できませんでした。</strong>本ページのi-サポの情報は、岩手県と一関市の公式ページの記載にもとづいています。
            </p>
            <p>
              i-サポに関連して、岩手県は地域ごとに縁結びイベントを開いています。令和7年度の県南エリアの回は2025年11月22日に奥州市健康プラザ悠悠館で開かれ、男性9名・女性7名が参加し4組のカップルが成立しました。令和8年度はi-サポ会員限定のスキルアップセミナーが案内されています。2026年11月30日時点で、令和8年度の県主催の縁結びイベントの案内は県の結婚支援のページの一覧で確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_ISAPO_URL} {...ext}>岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』」（令和6年12月3日更新）</a>・<a href={PREF_ISAPO_JOSEI_URL} {...ext}>「“いきいき岩手”結婚サポートセンター『i‐サポ』登録料助成について」（令和7年10月24日更新）</a>・<a href={PREF_EVENT_R7_URL} {...ext}>「令和7年度 県主催～縁結びイベントのお知らせ～」（令和8年2月16日更新）</a>・<a href={PREF_EVENT_INFO_URL} {...ext}>「結婚支援イベント情報」（令和8年8月5日更新）</a>・<a href={JOSEI_URL} {...ext}>一関市「『i‐サポ』および『みやマリ』の入会登録料を助成します」（2025年6月12日更新）</a>・<a href={ODEKAKE_URL} {...ext}>「『おでかけiサポ一関』について」（2025年7月1日更新）</a>（いずれも2026年11月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">4市町合同婚活イベント（栗原市・登米市・一関市・平泉町）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              一関市は平成27年度から、宮城県の栗原市・登米市と平泉町との4市町合同で婚活イベントを開いています。2026年11月30日時点で募集中のイベントは次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>お見合いトラベルin一関・平泉</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日程</td><td className={td}>2026年12月12日（土）〜13日（日）の1泊2日（終了）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>場所・内容</td><td className={td}>1日目は世嬉の一酒造、2日目は毛越寺ほか。自己紹介、餅つき体験、毛越寺散策など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象・定員</td><td className={td}>25〜45歳の独身男女各25名。男性は栗原市・登米市・一関市・平泉町に在住の方、女性は居住地を問わない。応募者多数の場合は抽選</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費</td><td className={td}>男女とも11,000円（税込）。食事・アクティビティ代・現地移動費込み。宿泊費、集合場所までの往復交通費、個人的な飲食、お土産代などは含まない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込期限・方法</td><td className={td}>2026年12月2日（水）まで。株式会社Hyattの公式LINE（OMIAIトラベル）に登録して申し込み。抽選結果の通知は12月4日（金）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>株式会社Hyatt（070-8999-4468）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市が公表している過去の開催結果は次のとおりです（令和2年度は新型コロナウイルス感染拡大防止のため中止）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年度</th><th className={th}>開催日</th><th className={th}>会場</th><th className={th}>対象年齢</th><th className={th}>参加者（男性・女性）</th><th className={th}>カップル成立</th></tr></thead>
                <tbody>
                  {yonshi.map((r) => (
                    <tr key={r.fy} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.fy}</td><td className={td}>{r.date}</td><td className={td}>{r.venue}</td><td className={td}>{r.age}</td><td className={td}>{r.men}名・{r.women}名</td><td className={td}>{r.couples}組</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top bg-[#FAF7F2]"><td className={td}>合計（当サイト算出）</td><td className={td}>9回</td><td className={td}>―</td><td className={td}>―</td><td className={td}>{yTotal.men}名・{yTotal.women}名</td><td className={td}>{yTotal.couples}組</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              掲載されている9回の合計では、男性{yTotal.men}名・女性{yTotal.women}名が参加し、{yTotal.couples}組のカップルが成立しています。令和6年度以降は対象年齢が25〜45歳で、男女とも20名を超える参加があります。カップル成立は交際の開始を示すもので、成婚の件数ではない点にご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={OMIAI_TRAVEL_PDF} {...ext}>一関市「お見合いトラベルin一関・平泉」のチラシ（PDF）</a>・<a href={YONSHI_REPORT_URL} {...ext}>「4市町合同婚活事業 活動報告」（2025年2月7日更新）</a>（いずれも2026年11月30日確認）。合計は当サイト算出です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">新婚夫婦生活支援補助金（最大70万円）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（令和8年度）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象となる婚姻</td><td className={td}>2026年1月1日から2027年3月31日までに婚姻届を提出し受理された方（パートナーシップ宣誓をし、受領証の交付を受けた方を含む）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助金額</td><td className={td}>夫婦ともに29歳以下：上限60万円＋岩手県独自上乗せ10万円（チラシでは最大70万円）／一方または双方が30歳以上39歳以下：上限30万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>婚姻を機とした新居の購入費用、新居の賃料・敷金・礼金・共益費・仲介手数料、住宅リフォーム費用、引越費用（引越業者または運送業者への支払額の実費）。2026年4月1日〜2027年3月31日に支払ったものに限る</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>申請時に夫婦の双方または一方が市内に住んでいる（住民票の住所が新居）／婚姻日に夫婦ともに39歳以下／夫婦の所得の合計が500万円未満（貸与型奨学金を返還中の場合は年間返還額を控除）／市税などの滞納がない／過去にこの補助金を受けていない／夫婦の双方が県または市の指定するライフプランに関するセミナーを1回以上受講</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期限</td><td className={td}>2027年3月31日まで。利用する場合は事前に相談するよう案内</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>まちづくり推進部交流推進課（0191-21-8194）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              岩手県のページでは、29歳以下の世帯の上限70万円の内訳を、新居の住宅費・引越費用で上限60万円と、その他新生活に必要な経費10万円と説明しています。市のチラシのよくある質問では、夫婦以外の名義で契約した住居費用・リフォーム工事・引越しは対象にならないこと、所得証明書は夫婦の双方の提出が必要であることが案内されています。市の令和7年度の交付金活用計画では、この補助金の総事業費として1,590万円が計上されていました。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINKON_URL} {...ext}>一関市「一関市新婚夫婦生活支援補助金について」（2026年4月1日更新）</a>・<a href={SHINKON_PDF} {...ext}>「令和8年度 一関市新婚夫婦生活支援補助金」チラシ（PDF）</a>・<a href={PLAN_R7_PDF} {...ext}>「令和7年度地域少子化対策重点推進交付金 活用計画（予定）」（PDF）</a>・<a href={PREF_SHINSEIKATSU_URL} {...ext}>岩手県「結婚新生活支援事業」（令和7年8月19日更新）</a>（いずれも2026年11月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">宮城県のみやマリ！を一関市から利用する場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              みやぎ結婚支援センター「みやマリ！」の入会登録料は11,000円（税込、2年間有効）で、入会の面談時点で20歳代の方は5,500円です。月会費と成婚手数料はかかりません。対象は登録時の年齢が20〜49歳で、宮城県内に在住・在勤、または近い将来宮城県への移住を考えている方です。そのため、一関市に住み岩手県内で働いている方は、宮城県への移住を予定していない限り入会の対象外です。
            </p>
            <p>
              宮城県内に勤めている一関市民などが入会する場合、一関市は入会登録料11,000円に対して5,000円を助成します（みやマリ！の「登録料助成実施市町村一覧」でも、岩手県一関市は「半額（上限5,000円）」と掲載）。申請は入会登録の日から3か月以内に、助成金交付申請書兼請求書・暴力団排除に関する誓約書・入会登録料の領収書の写しを市へ提出します。11,000円の場合の自己負担は6,000円です（当サイト算出）。20歳代の登録料5,500円に対する助成額は、市のページでは確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MIYAMARI_GUIDE_URL} {...ext}>みやぎ結婚支援センター「初めての方へ」</a>・<a href={MIYAMARI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={MIYAMARI_SUPPORT_URL} {...ext}>「登録料助成実施市町村一覧」</a>・<a href={JOSEI_URL} {...ext}>一関市「『i‐サポ』および『みやマリ』の入会登録料を助成します」（2025年6月12日更新）</a>（いずれも2026年11月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">国勢調査でみる一関市の年代別の未婚率</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査から、一関市・岩手県・全国の年代別の未婚率を当サイトで算出すると次のとおりです（配偶関係「不詳」を除いて算出）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域・性別</th>{census.ages.map((a) => (<th key={a} className={th}>{a}</th>))}</tr></thead>
                <tbody>
                  {censusRows.flatMap((row) => [
                    <tr key={`${row.label}-m`} className="border-t border-[#E5DCCF] align-top"><td className={td}>{row.label}・男性</td>{row.d.m.un.map((u, i) => (<td key={i} className={td}>{pct(u, row.d.m.base[i])}%</td>))}</tr>,
                    <tr key={`${row.label}-f`} className="border-t border-[#E5DCCF] align-top"><td className={td}>{row.label}・女性</td>{row.d.f.un.map((u, i) => (<td key={i} className={td}>{pct(u, row.d.f.base[i])}%</td>))}</tr>,
                  ])}
                </tbody>
              </table>
            </div>
            <p>
              一関市の男性の未婚率は、30〜34歳で{pct(census.ichinoseki.m.un[1], census.ichinoseki.m.base[1])}%（全国{pct(census.japan.m.un[1], census.japan.m.base[1])}%）、40〜44歳で{pct(census.ichinoseki.m.un[3], census.ichinoseki.m.base[3])}%（全国{pct(census.japan.m.un[3], census.japan.m.base[3])}%）で、30歳以上の各年代で岩手県・全国を上回っています。女性は25〜29歳で全国より低く、30歳以上は全国とおおむね同じ水準です。25〜49歳の未婚者数は、男性{unMen.toLocaleString()}人に対して女性{unWomen.toLocaleString()}人で、男性が女性の約{(unMen / unWomen).toFixed(1)}倍です（当サイト算出）。男性は、女性の居住地を問わない4市町合同婚活イベントや、県内全域の会員から探せるi-サポ、民間の結婚相談所を組み合わせると出会いの範囲を広げやすくなります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年11月30日確認）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出です。国勢調査は2020年10月1日時点の値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>一関市の縁結び支援事業</td><td className={td}>会員登録料無料（お見合いの飲食費・会場費は自己負担）</td><td className={td}>縁結び支援員による紹介・お見合いの仲立ち</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>i-サポ（一関市の全額助成を利用）</td><td className={td}>登録料1万円（2年間有効）を市が負担（市のページの記載。令和8年度の取扱いは要確認）</td><td className={td}>AIを活用したマッチング・1対1のお見合い</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>4市町合同婚活イベント</td><td className={td}>11,000円（お見合いトラベルの場合。宿泊費などは別）</td><td className={td}>イベントでの交流・カップリング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>みやマリ！（宮城県在勤などの場合）</td><td className={td}>11,000円（2年間有効）から市の助成5,000円を除き6,000円（当サイト算出）</td><td className={td}>AIによる紹介・検索サービス</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              一関市の公的な支援は、費用をほとんどかけずに1対1の紹介を受けられる点が特長です。一方で、縁結び支援事業の引き合わせは年に数件の規模で、合同婚活イベントは近年は年1〜2回の開催で、対象は45歳までです。担当者による継続的な紹介や交際中の助言を受けたい方、より多くのお相手から探したい方には、民間の結婚相談所が選択肢になります。一関市から通える仙台の結婚相談所や、自宅から活動できるオンライン型と比べて検討するのが目安です。結婚が決まった後は、条件に当てはまれば市の新婚夫婦生活支援補助金を新居や引越しの費用に充てられます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。仙台の結婚相談所は<Link href="/area/sendai/" className="underline">仙台の結婚相談所</Link>で整理しています。公的な支援の費用は、各公式サイトで2026年11月30日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/tome/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">登米市の婚活支援（とめ婚・結婚新生活支援）</Link>
            <Link href="/knowledge/akita/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">あきた結婚支援センター</Link>
            <Link href="/knowledge/hachinohe/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">八戸市の婚活支援</Link>
            <Link href="/knowledge/yamagata/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">山形県の結婚支援（Aiナビ）</Link>
            <Link href="/area/sendai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仙台・宮城の結婚相談所</Link>
            <Link href="/knowledge/40s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">42歳・40代の婚活の現状</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/compare/online/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の流れ</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">24社の料金比較</Link>
            <Link href="/knowledge/aomori/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">青森県の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/shimane/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">島根県の結婚支援（はぴこ・しまコ）</Link>
            <Link href="/knowledge/nakano/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">中野区の結婚相談所</Link>
            <Link href="/knowledge/tsubame/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">燕市の婚活支援</Link>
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

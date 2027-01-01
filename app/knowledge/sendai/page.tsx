import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-06 確認）。
// ・みやマリ！の開設（2021年9月）・所在地（仙台市青葉区中央二丁目11番19 仙南ビル5階）・電話・開所時間（木〜月 11時〜18時・火水休所）・来所は要予約・主な事業内容：みやぎ結婚支援センター「センターについて」
// ・2021年11月マッチング開始からの実績（成婚退会267組・お見合い10,143組・会員数1,273名、2026年11月30日現在（2026-12-24 確認））・対象は登録時20〜49歳：同 トップページ
// ・入会登録料11,000円（2年間有効・税込）、入会面談時点で20歳代は5,500円、月会費・成婚手数料なし、活動の流れ（仮登録→来所面談→振込→本登録→AI紹介・検索→お見合い→プレ交際→真剣交際→成婚退会）、必要書類：同「初めてご利用になる方へ」
// ・入会条件（県内在住・在勤または近い将来宮城県に移住予定）・スマートフォン必須・WEB申込みのみ・2年間は会員番号発行月から・月会費/紹介料/成婚料なし・独身証明書は本籍地の市町村で発行：同「よくあるご質問」
// ・お試し入会キャンペーン（2026年9月1日〜30日申込・1か月無料・終了済み）：同 イベント「開設5周年キャンペーン開催」
// ・登録料助成実施市町村一覧（20市町と岩手県一関市。仙台市の掲載なし）：同「登録料助成実施市町村一覧」と宮城県「みやぎ結婚・婚活支援情報」（2026年8月5日掲載）
// ・仙台市内で開催されるイベント（2026年12月12日・19日のリアル婚活パーティー、12月20日の宮城県主催イベント、12月20日のJOYふるパーティー）の日時・対象・定員・会場・参加費・締切：同「イベント・パーティー情報」と各イベント詳細
// ・県の結婚支援センター運営の総事業費42,605,508円・KPI（登録会員数 現状1,427人（R6年度）→目標1,770人（R8年度）・2,200人（R9年度）、成婚退会者数 現状200組（R6年度）→目標370組（R9年度））・「会員数の減少傾向が続いている」の記載・宮城県の婚姻件数8,157件（R6）：宮城県「地域少子化対策重点推進交付金」（2026年10月29日掲載）添付 個票③（PDF）
// ・県主催の婚活イベント（対面16人×11回・体験型40人×3回）・参加者数244人（R6年度）・定員充足率63%（R6年度）：同 個票④（PDF）
// ・県内19市町が結婚新生活支援（結婚・妊娠・共育ての相談機会提供・支援プログラム）を実施：同ページ
// ・みやぎ青年婚活サポートセンターは一般財団法人宮城県青年会館の独自事業（県委託は令和3年5月31日で終了）：宮城県「みやぎ結婚・婚活支援情報」。所在地・電話：みやマリ！掲載の「JOY ふるパーティー12月」
// ・令和8年度仙台市結婚新生活支援事業（対象婚姻 令和8年1月1日〜12月31日・要件・指定講座・対象費用・上限 60万円／30万円・申請受付 令和8年7月13日〜12月31日（12月婚姻は令和9年1月31日まで）・予算執行率24.1%（令和8年10月31日時点）・問合せ こども若者政策課）：仙台市「令和8年度仙台市結婚新生活支援事業」（2026年11月10日更新）
// ・結婚新生活支援の事業開始年度（令和6年度）・総事業費140,920,000円・新規世帯見込553世帯（ともに29歳以下363・その他190）・令和6年度実績（申請553件・支出140,920千円）・令和7年度申請世帯数見込359世帯（〜12月実績325世帯）：仙台市「地域少子化対策重点推進交付金の活用事業」（2026年9月28日更新）添付「仙台市結婚新生活支援事業」個票（PDF）
// ・結婚支援イベントの事業開始年度（令和7年度）・総事業費2,030,000円・100対100の大規模イベント1回・対象（市内在住または通勤・通学の20〜39歳）・KPI（参加者 112人（R7年度見込）→160人、満足度66%、後押しと感じた割合64%）・仙台市の婚姻件数4,878件・婚姻率4.5（R6年）：同 添付「結婚支援イベント」個票（PDF）
// ・受託候補者（東北電力フロンティア株式会社・347/400点・応募2事業者）・委託上限額：仙台市「令和8年度仙台市結婚支援イベント企画・運営業務委託」（2026年6月24日更新）
// ・「杜の都の縁結び ナイトミュージアム恋活」（2026年12月12日・HOKUSHU仙台市科学館・20〜39歳の独身で市内在住/通勤通学・定員200名・参加費2,000円・2026年10月26日に定員で受付終了）：仙台市 同イベントページ（2026年10月26日更新）
// ・令和7年度「杜の都の縁結び」全3回（2025年11月29日・2026年1月12日・2月1日）：仙台市「出会いのイベント『杜の都の縁結び』（イベントは終了しました）」（2026年2月10日更新）
// ・ふたりの未来デザインセミナー（動画とアンケートで講座要件を満たせる）：仙台市 同ページ（2026年11月10日更新）
// ・仙台市の婚姻件数（令和7年4,851件）・平均初婚年齢（令和6年 男性31.1歳・女性29.9歳）・出生数：仙台市「少子化について（仙台市の状況など）」（2026年9月8日更新）
// ・2019年・2024年の婚姻件数・離婚件数（宮城県・仙台市・仙台市の5区）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（04宮城県）（e-Stat・CSV）。増減率・県内比率は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（仙台市・宮城県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・民間の結婚相談所の一覧は /area/sendai/ に譲り、本ページには掲載しない。/agency/ へのリンクは掲載しない
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const MM = "https://miya-mari.net";
const MM_TOP_URL = `${MM}/`;
const MM_ABOUT_URL = `${MM}/about/`;
const MM_GUIDE_URL = `${MM}/guide/`;
const MM_FAQ_URL = `${MM}/faq/`;
const MM_SUPPORT_URL = `${MM}/support_town/`;
const MM_EVENT_URL = `${MM}/event_list/`;
const PREF_KONKATSU_URL = "https://www.pref.miyagi.jp/soshiki/kosodate/konkatu.html";
const PREF_KOFUKIN_URL = "https://www.pref.miyagi.jp/soshiki/kosodate/syoshikakohukin.html";
const PREF_CENTER_PDF = "https://www.pref.miyagi.jp/documents/16011/miyagi_kohyou3.pdf";
const PREF_EVENT_PDF = "https://www.pref.miyagi.jp/documents/16011/miyagi_kohyou4.pdf";
const CITY = "https://www.city.sendai.jp";
const CITY_SHINSEIKATSU_URL = `${CITY}/kodomo-wakamonokikaku/wakamono/kekkonsinseikatu.html`;
const CITY_SEMINAR_URL = `${CITY}/kodomo-wakamonokikaku/wakamono/kekkonsinseikatusienseminar.html`;
const CITY_KOFUKIN_URL = `${CITY}/kodomo-kikaku/syoushikakouhukin.html`;
const CITY_SHINSEIKATSU_PDF = `${CITY}/kodomo-kikaku/documents/r8kohyou_shien.pdf`;
const CITY_EVENT_PDF = `${CITY}/kodomo-kikaku/documents/r8kohyou2.pdf`;
const CITY_PROPOSAL_URL = `${CITY}/kodomo-wakamonokikaku/wakamono/kekkonsienibentoproposal.html`;
const CITY_NIGHTMUSEUM_URL = `${CITY}/kodomo-wakamonokikaku/wakamono/morinomiyakonoennmusubinightmuseumkoikatu.html`;
const CITY_ENMUSUBI_R7_URL = `${CITY}/kodomo-wakamonokikaku/wakamono/kekkonsienibento.html`;
const CITY_SHOSHIKA_URL = `${CITY}/kodomo-kikaku/syoushikamondai.html`;
const VITAL_2024_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040320332";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981460";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// みやマリ！トップページの実績（2026年11月30日現在）
const mm = { members: 1273, marriages: 267, omiai: 10143 };

// 宮城県 個票③（結婚支援センターの運営）
const mmPlan = { budget: 42605508, membersR6: 1427, membersTargetR8: 1770, membersTargetR9: 2200, marriagesR6: 200, marriagesTargetR9: 370 };

// 仙台市 個票（結婚新生活支援事業・結婚支援イベント）
const shinPlan = { budget: 140920000, households: 553, under29: 363, other: 190, appliedR7: 359, actualR7Dec: 325, rate: 50.2 };
const eventPlan = { budget: 2030000, participantsR7: 112, participantsTarget: 160, satisfactionR7: 66, pushR7: 64 };

// 人口動態統計（確定数）中巻 総覧 第2表（04宮城県）から転記
const wards = [
  { area: "青葉区", m2019: 1450, m2024: 1262, d2024: 401 },
  { area: "宮城野区", m2019: 1290, m2024: 1036, d2024: 310 },
  { area: "若林区", m2019: 853, m2024: 791, d2024: 215 },
  { area: "太白区", m2019: 1150, m2024: 1061, d2024: 350 },
  { area: "泉区", m2019: 933, m2024: 728, d2024: 283 },
];
const sendai = { m2019: 5676, m2024: 4878, d2024: 1559 };
const pref = { m2019: 10073, m2024: 8157, d2024: 3177 };

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", sM: "71.3%", sF: "64.3%", mM: "72.1%", mF: "62.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", sM: "44.7%", sF: "37.7%", mM: "48.0%", mF: "36.2%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", sM: "32.1%", sF: "26.4%", mM: "35.4%", mF: "24.9%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", sM: "26.9%", sF: "21.8%", mM: "29.4%", mF: "19.9%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", sM: "24.9%", sF: "19.0%", mM: "26.8%", mF: "17.4%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 仙台市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [17874, 12772, 10190];
const unmarriedFemale = [17590, 11555, 9042];

// みやマリ！「イベント・パーティー情報」に掲載された、仙台市内で開催されるイベント（2026年12月29日確認）
const events = [
  { name: "みやマリ！主催 リアル婚活パーティー（ウィンタースポーツ編）", date: "2027年1月16日（土）11時45分", org: "みやぎ結婚支援センター", place: "パートナーエージェント 仙台店（青葉区本町）", target: "32〜40歳位の独身男女（宮城県在住の方限定）・男女各8名", fee: "500円", deadline: "抽選締切 1月9日 15時" },
  { name: "スピードデートin仙台", date: "2027年1月24日（日）10時20分〜12時30分", org: "一般社団法人日本結婚支援協会", place: "AER（アエル）6階 仙台市中小企業活性化センター（青葉区中央）", target: "男性は満25〜39歳、女性は満25歳以上の独身の方・男女各10名", fee: "男性4,500円・女性1,000円", deadline: "申込締切 1月15日 17時" },
  { name: "大人のしゃべり場コンin仙台", date: "2027年1月24日（日）13時30分〜16時40分", org: "一般社団法人日本結婚支援協会", place: "AER（アエル）6階 仙台市中小企業活性化センター（青葉区中央）", target: "男性は満40歳以上、女性は満37歳以上の独身の方・男女各10名", fee: "男性4,500円・女性1,000円", deadline: "申込締切 1月15日 17時" },
  { name: "鍋婚", date: "2027年1月24日（日）12時〜14時", org: "婚活サロン Sweet Flower", place: "お食事処 かおる（太白区諏訪町）", target: "45歳〜50代の独身男女・男女各8名", fee: "5,000円（事前振込）", deadline: "締切日の記載なし" },
  { name: "みやマリ！主催 リアル婚活パーティー", date: "2027年1月30日（土）17時", org: "みやぎ結婚支援センター", place: "パートナーエージェント 仙台店（青葉区本町）", target: "30〜37歳位の独身男女（宮城県在住の方限定）・男女各8名", fee: "500円", deadline: "抽選締切 1月23日 15時" },
  { name: "JOYふるパーティー1月", date: "2027年1月31日（日）13時〜16時", org: "みやぎ青年婚活サポートセンター", place: "エスポールみやぎ（宮城県青年会館・宮城野区）", target: "30〜39歳の独身男女・男女各18名", fee: "男性4,000円・女性3,000円（事前決済）", deadline: "申込締切 1月24日 正午" },
  { name: "恋するナゾコンin MIYAGI～王国の謎解きクエスト～", date: "2027年2月11日（木・祝）14時〜18時", org: "みやマリ！の公式サイトで「センター主催」と表示", place: "仙台駅前アエル5階 多目的ホール（青葉区中央）", target: "宮城県在住・在勤の20〜39歳の独身男女・男女各100名", fee: "1,000円（当日支払い）", deadline: "応募期間 1月31日まで" },
];

export const metadata: Metadata = {
  title: "仙台の婚活支援｜県のみやマリ！は登録料11,000円で2年・会員1,273名、仙台市の新婚補助は最大60万円",
  description:
    "仙台で婚活する方向けに、公的な支援を公式資料で整理しています。県の結婚支援センター「みやマリ！」の登録料・条件・会員数・成婚数、仙台市の出会いイベントと結婚新生活支援（最大60万円）、婚姻件数の推移と未婚率をまとめています。",
  alternates: { canonical: "/knowledge/sendai/" },
};

const faqs = [
  {
    q: "仙台市に市営の結婚相談所はありますか？",
    a: "2026年12月6日時点で、仙台市の公式サイトで確認できた結婚支援は、出会いのイベント「杜の都の縁結び」、令和8年度仙台市結婚新生活支援事業、結婚新生活支援セミナー（ふたりの未来デザインセミナー）などで、市が運営する1対1のお見合い事業（市営の結婚相談所）の案内は確認できませんでした。仙台市は、1対1のマッチングを行う宮城県の「みやぎ結婚支援センター『みやマリ！』」を、仙台市民を含む宮城県民が対象の県の取り組みとして紹介しています。",
  },
  {
    q: "みやマリ！の登録料はいくらで、誰が登録できますか？",
    a: "入会登録料は11,000円（税込・2年間有効）で、入会面談の時点で20歳代の方は5,500円です。月会費・紹介料・成婚料はかかりません。対象は登録時の年齢が20歳〜49歳で、宮城県内に在住・在勤、または近い将来宮城県に移住を考えている独身の方です。通話できるスマートフォンを持っていることが条件で、申込みはWEBのみ、登録には仙台市青葉区のセンターでの本人確認面談（要予約）が必要です。",
  },
  {
    q: "仙台市民がみやマリ！に登録すると、市から登録料の助成はありますか？",
    a: "2026年12月6日時点で、みやマリ！の「登録料助成実施市町村一覧」と宮城県の「みやぎ結婚・婚活支援情報」に仙台市は掲載されておらず、仙台市の公式サイトでも登録料助成の案内は確認できませんでした。一覧には石巻市・名取市・気仙沼市など20市町と岩手県一関市が掲載されています。仙台市民の登録料は通常どおり11,000円（20歳代は5,500円）で、1年あたりに換算すると5,500円（20歳代は2,750円）です（当サイト算出）。",
  },
  {
    q: "仙台市の結婚新生活支援事業はいくら補助されますか？",
    a: "令和8年度は、夫婦ともに婚姻日の年齢が29歳以下の世帯は上限60万円、それ以外の世帯は上限30万円です。令和8年1月1日から12月31日までに婚姻届が受理され、夫婦ともに39歳以下、令和7年の夫婦の所得の合計が500万円未満、夫婦の双方または一方が仙台市に住民登録していること、夫婦の双方が市指定の講座の受講などを行っていることが主な要件です。令和8年11月30日までに婚姻した世帯の申請受付は令和8年12月31日で終了し、12月に婚姻した世帯は令和9年1月31日まで申請できます。予算の上限に達した場合は、期間中でも受付が終了します。令和8年12月25日時点の予算執行率は50.2%と公表されています。",
  },
  {
    q: "仙台市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、仙台市の婚姻件数は2019年の5,676件から2024年は4,878件となり、5年間で約14.1%減少しました（当サイト算出）。同じ期間の宮城県全体の減少率は約19.0%で、2024年の県内の婚姻件数のうち約59.8%を仙台市が占めています（当サイト算出）。仙台市の公式サイトでは、令和7年（2025年）の婚姻件数は4,851件、令和6年の平均初婚年齢は男性31.1歳・女性29.9歳と公表されています。",
  },
  {
    q: "仙台で民間の結婚相談所を探すにはどうすればよいですか？",
    a: "当サイトでは、仙台・宮城の民間の結婚相談所を別のページ（仙台・宮城の結婚相談所一覧）で整理しています。本ページは公的な支援を中心にまとめています。当サイトが公式サイトで料金を確認した22社の、1年で成婚退会した場合の総額は125,400円〜807,400円（中央値399,200円）で、みやマリ！の登録料（2年で11,000円）とは費用の水準が大きく異なります。担当者による継続的な紹介や交際中の助言を重視するかどうかで比較するのが目安です。",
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
  headline: "仙台で婚活をする方へ：県の結婚支援センター「みやマリ！」の料金と実績、仙台市の出会いイベントと結婚新生活支援、婚姻件数と未婚率",
  description:
    "みやぎ結婚支援センター「みやマリ！」の登録料・条件・会員数・成婚退会数、仙台市の出会いイベント「杜の都の縁結び」と令和8年度結婚新生活支援事業、人口動態統計による仙台市・宮城県の婚姻件数、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-06",
  dateModified: "2027-01-01",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/sendai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "仙台の婚活支援（みやマリ！・仙台市）", item: "https://mu-su-bi-ba.com/knowledge/sendai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeSendai() {
  const sendaiDrop = pct(sendai.m2019, sendai.m2024);
  const prefDrop = pct(pref.m2019, pref.m2024);
  const share = ((sendai.m2024 / pref.m2024) * 100).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(2);
  const perHousehold = Math.round(shinPlan.budget / shinPlan.households);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "仙台の婚活支援（みやマリ！・仙台市）" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          仙台で婚活をする方へ：県の結婚支援センター「みやマリ！」の料金と実績、仙台市の出会いイベントと結婚新生活支援、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2027年1月1日（仙台市の結婚新生活支援事業の受付状況と予算執行率を更新）。前回更新: 2026年12月29日（開催日を過ぎた4件を外し、2027年1〜2月の募集に差し替え。みやマリ！の実績、仙台市の補助の申請期限と予算執行率も同日に各公式サイトで再確認）。前回更新: 2026年12月6日（みやぎ結婚支援センター「みやマリ！」の公式サイト、宮城県の結婚・婚活支援情報と交付金の個票、仙台市の結婚新生活支援事業・出会いイベント・交付金の個票・少子化の状況のページは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />仙台の公的な婚活支援は、県の「みやマリ！」によるAIマッチングと、仙台市の出会いイベント・新婚世帯への補助が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>1対1のお見合いを公的な仕組みで探す場合は、仙台市青葉区にある宮城県の<strong>みやぎ結婚支援センター「みやマリ！」</strong>が窓口です。入会登録料は<strong>11,000円で2年間有効（20歳代は5,500円）</strong>、月会費・成婚料はかかりません。会員数は<strong>{mm.members.toLocaleString("ja-JP")}名</strong>、2021年11月のマッチング開始からの成婚退会は<strong>{mm.marriages}組</strong>と掲載されています（2026年11月30日現在）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年12月6日時点で、<strong>仙台市が運営する結婚相談所の案内や、みやマリ！の登録料に対する仙台市の助成は確認できませんでした</strong>。市の出会いイベント「杜の都の縁結び」は、2026年12月12日の回が終了しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>仙台市の<strong>令和8年度結婚新生活支援事業</strong>は、令和8年中に婚姻した39歳以下の夫婦に住居費・引越費用などを補助し、上限は<strong>夫婦ともに29歳以下なら60万円、それ以外は30万円</strong>です。令和8年11月30日までに婚姻した世帯の申請受付は、令和8年12月31日で終了しました。<strong>令和8年12月に婚姻した世帯は、令和9年1月31日まで申請できます</strong>。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>仙台市の婚姻件数は2019年の<strong>{sendai.m2019.toLocaleString("ja-JP")}件から2024年は{sendai.m2024.toLocaleString("ja-JP")}件</strong>（約{sendaiDrop}%減）です。民間の結婚相談所を探している方は<Link href="/area/sendai/" className="underline">仙台・宮城の結婚相談所一覧</Link>をご覧ください。<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">仙台市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでは、仙台市と宮城県の公式サイト、みやぎ結婚支援センターの公式サイトを2026年12月6日に確認し、仙台市民が利用できる公的な結婚支援を次のとおり整理しました。民間の結婚相談所は本ページの対象外とし、<Link href="/area/sendai/" className="text-[#A08447] underline">仙台・宮城の結婚相談所一覧</Link>で扱っています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={MM_TOP_URL} {...ext}>みやぎ結婚支援センター「みやマリ！」</a><br />宮城県</td><td className={td}>AIマッチングシステムによる会員制のお相手紹介・お見合い・交際サポート、婚活イベント・セミナー、県内の婚活イベント情報の発信</td><td className={td}>入会登録料11,000円（2年間有効）。20歳代は5,500円。月会費・紹介料・成婚料なし</td><td className={td}>登録時20〜49歳で、県内在住・在勤または近い将来宮城県に移住予定の独身の方。スマートフォン必須</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CITY_NIGHTMUSEUM_URL} {...ext}>出会いのイベント「杜の都の縁結び」</a><br />仙台市</td><td className={td}>市が民間事業者に委託して開く出会いのイベント。令和8年度は「ナイトミュージアム恋活」（2026年12月12日・終了）</td><td className={td}>2,000円（ナイトミュージアム恋活の場合）</td><td className={td}>20〜39歳の独身で、仙台市内在住または市内に通勤・通学している方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CITY_SHINSEIKATSU_URL} {...ext}>令和8年度仙台市結婚新生活支援事業</a><br />仙台市</td><td className={td}>新婚世帯の家賃・住宅購入・リフォーム・引越費用の一部を補助</td><td className={td}>上限60万円（夫婦ともに29歳以下）・30万円（その他）を受け取れる</td><td className={td}>令和8年中に婚姻、夫婦ともに39歳以下、夫婦の所得の合計が500万円未満、市指定の講座の受講など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={CITY_SEMINAR_URL} {...ext}>ふたりの未来デザインセミナー</a><br />仙台市</td><td className={td}>結婚やお金、プレコンセプションケア、共家事・共育てについての講座。動画視聴とアンケート回答で結婚新生活支援の講座要件を満たせる</td><td className={td}>費用の記載なし</td><td className={td}>主に市内在住・在勤または市内に転居予定の18〜39歳</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>みやぎ青年婚活サポートセンター<br />一般財団法人宮城県青年会館</td><td className={td}>県の委託は令和3年5月31日で終了し、同法人の独自事業として対面の結婚相談、会員制のパートナー紹介、婚活イベントを実施（県のページの記載）</td><td className={td}>会員制度の料金は当サイトでは確認していません</td><td className={td}>宮城野区幸町（宮城県青年会館）。電話 022-293-4638</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MM_ABOUT_URL} {...ext}>みやぎ結婚支援センター「センターについて」</a>・<a href={MM_GUIDE_URL} {...ext}>同「初めてご利用になる方へ」</a>・<a href={MM_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={CITY_NIGHTMUSEUM_URL} {...ext}>仙台市「新しい出会いのきっかけに『杜の都の縁結び ナイトミュージアム恋活』開催」（2026年10月26日更新）</a>・<a href={CITY_SHINSEIKATSU_URL} {...ext}>同「令和8年度仙台市結婚新生活支援事業」（2026年11月10日更新）</a>・<a href={CITY_SEMINAR_URL} {...ext}>同「ふたりの未来デザインセミナー」（2026年11月10日更新）</a>・<a href={PREF_KONKATSU_URL} {...ext}>宮城県「みやぎ結婚・婚活支援情報」（2026年8月5日掲載）</a>（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">みやぎ結婚支援センター「みやマリ！」の料金・条件と実績</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              みやマリ！は、宮城県がAIを利用したマッチングシステムの導入とともに2021年9月に開設した結婚支援センターです。センターは仙台市青葉区中央二丁目（仙南ビル5階）にあり、開所は木曜日〜月曜日の11時〜18時（火・水と年末年始は休所）、来所には事前予約が必要です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会登録料</td><td className={td}>11,000円（税込・2年間有効。会員番号を発行した月から2年間）。入会面談の時点で20歳代は5,500円。振込手数料は自己負担</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>その他の費用</td><td className={td}>月会費・紹介料・成婚料はなし。センター主催のイベント・セミナーは別途参加費。お見合いやデートの飲食代、必要書類の発行手数料は自己負担</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象者</td><td className={td}>登録時の年齢が20歳〜49歳で、宮城県内に在住・在勤、または近い将来宮城県に移住を考えている独身の方。通話できるスマートフォンが必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>必要なもの</td><td className={td}>本人確認書類（運転免許証・パスポート等）、独身証明書（3か月以内、本籍地の市町村で発行）、収入証明（直近の源泉徴収票など）、3か月以内に撮影したプロフィール写真</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>活動の流れ</td><td className={td}>WEBで仮登録・来所予約 → センターで面談と書類確認 → 登録料の振込 → マイページで本登録 → AI紹介・検索でお互い「YES」ならお見合い → プレ交際 → 真剣交際 → 成婚退会</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>仙台市の登録料助成</td><td className={td}>助成実施市町村一覧（20市町と岩手県一関市）に仙台市の掲載なし（2026年12月6日時点）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              みやマリ！の公式サイトには、2021年11月のマッチング開始からの実績として、<strong>成婚退会{mm.marriages}組、お見合い{mm.omiai.toLocaleString("ja-JP")}組、会員数{mm.members.toLocaleString("ja-JP")}名</strong>（2026年11月30日現在）が掲載されています。宮城県が国の交付金の申請に用いた個票では、登録会員数の現状値を{mmPlan.membersR6.toLocaleString("ja-JP")}人（令和6年度）とし、令和8年度に{mmPlan.membersTargetR8.toLocaleString("ja-JP")}人、令和9年度に{mmPlan.membersTargetR9.toLocaleString("ja-JP")}人を目標としています。同じ個票には「会員数の減少傾向が続いている」と記載され、広報に力を入れて会員数の純増を図る方針が示されています。成婚退会者数は現状値{mmPlan.marriagesR6}組（令和6年度）・目標{mmPlan.marriagesTargetR9}組（令和9年度）と記載されていますが、この値が単年度か累計かは個票から確認できませんでした。センター運営の令和8年度の総事業費は{mmPlan.budget.toLocaleString("ja-JP")}円です。
            </p>
            <p>
              仙台市民の場合は登録料の助成がないため、登録料は1年あたり5,500円（20歳代は2,750円）の負担になります（当サイト算出）。なお、2026年9月に実施された開設5周年のお試し入会キャンペーン（1か月無料）は、申込期間が終了しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MM_TOP_URL} {...ext}>みやぎ結婚支援センター トップページ（実績データ）</a>・<a href={MM_ABOUT_URL} {...ext}>同「センターについて」</a>・<a href={MM_GUIDE_URL} {...ext}>同「初めてご利用になる方へ」</a>・<a href={MM_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={MM_SUPPORT_URL} {...ext}>同「登録料助成実施市町村一覧」</a>・<a href={PREF_KOFUKIN_URL} {...ext}>宮城県「地域少子化対策重点推進交付金」（2026年10月29日掲載）</a>の<a href={PREF_CENTER_PDF} {...ext}>個票③「結婚支援事業（結婚支援センターの運営）」（PDF）</a>（いずれも2026年12月6日確認）。1年あたりの負担額は当サイト算出です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">仙台市内で開かれる公的な婚活イベント（2027年1月〜2月）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              みやマリ！の「イベント・パーティー情報」に掲載されたイベントのうち、仙台市内を会場とするものを転記しました（2026年12月29日確認）。2026年12月に開かれた4件は終了したため、表から外しています。今後の日程は同ページでご確認ください。みやマリ！主催のイベントは会員以外の方も参加できると案内されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日・イベント名</th><th className={th}>主催・会場</th><th className={th}>対象・定員</th><th className={th}>参加費・締切</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}<br />{e.name}</td>
                      <td className={td}>{e.org}<br />{e.place}</td>
                      <td className={td}>{e.target}</td>
                      <td className={td}>{e.fee}<br />{e.deadline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              宮城県の個票によると、県主催の婚活イベントは令和8年度に対面イベント（男女各8人）を11回、体験型イベント（男女各20人）を3回開く計画です。令和6年度の参加者は244人で、募集定員に対する参加者の割合は63%でした。いずれのイベントも応募多数の場合は抽選とされているため、日程が合うものに早めに申し込むのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MM_EVENT_URL} {...ext}>みやぎ結婚支援センター「イベント・パーティー情報」</a>と各イベントの詳細ページ・<a href={PREF_EVENT_PDF} {...ext}>宮城県 個票④「結婚支援事業（婚活イベント・スキルアップセミナーの開催）」（PDF）</a>（イベントは2026年12月29日、個票は12月6日確認）。会場が仙台市外のイベント（登米市主催の「とめ婚2027～winter～」など）は表から除いています。表には民間団体が主催し、みやマリ！の公式サイトに掲載されているものも含みます。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">仙台市の出会いイベント「杜の都の縁結び」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              仙台市は令和7年度から、結婚を希望する方に出会いの機会を提供する結婚支援イベントを開いています。令和7年度は「杜の都の縁結び」として、八木山動物公園フジサキの杜（2025年11月29日）など全3回を開催しました。令和8年度の回は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>杜の都の縁結び ナイトミュージアム恋活</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時・会場</td><td className={td}>2026年12月12日（土）18時30分〜21時30分・HOKUSHU仙台市科学館（青葉区台原森林公園）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>20歳から39歳までの独身の方で、仙台市内在住または市内に通勤・通学している方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>定員</td><td className={td}>200名（先着順。20代男性・30代男性・20代女性・30代女性 各50名）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費</td><td className={td}>2,000円（入場料・飲料代を含む。申込後のキャンセル・返金は不可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>受付状況</td><td className={td}>2026年10月26日に定員に達し、申込受付を終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問合せ</td><td className={td}>仙台市 こども若者局こども若者政策課（022-214-8442）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の個票では、令和8年度は身だしなみやコミュニケーションのセミナーと100対100の大規模な交流プログラムを1回開く計画で、事業費は{eventPlan.budget.toLocaleString("ja-JP")}円（委託料）です。企画・運営は公募で選ばれた東北電力フロンティア株式会社が受託候補者となっています。令和7年度の参加者は{eventPlan.participantsR7}人（見込）、利用者満足度は{eventPlan.satisfactionR7}%、「希望どおりの結婚に向けて後押ししてくれた」と感じた人の割合は{eventPlan.pushR7}%（いずれも見込）で、令和8年度の参加者の目標は{eventPlan.participantsTarget}人です。
            </p>
            <p>
              市のイベントは年1回程度で先着順のため、募集開始の時期を逃すと参加できない場合があります。2026年度の回は10月6日に受付を始め、20日後に定員に達しました。次回の開催予定は2026年12月6日時点で掲載されていないため、市のページを定期的に確認するか、県内全域のイベントを掲載しているみやマリ！のイベント情報を併せて確認するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_NIGHTMUSEUM_URL} {...ext}>仙台市「新しい出会いのきっかけに『杜の都の縁結び ナイトミュージアム恋活』開催」（2026年10月26日更新）</a>・<a href={CITY_ENMUSUBI_R7_URL} {...ext}>同「出会いのイベント『杜の都の縁結び』（イベントは終了しました）」（2026年2月10日更新）</a>・<a href={CITY_KOFUKIN_URL} {...ext}>同「地域少子化対策重点推進交付金の活用事業」（2026年9月28日更新）</a>の<a href={CITY_EVENT_PDF} {...ext}>個票「結婚支援イベント」（PDF）</a>・<a href={CITY_PROPOSAL_URL} {...ext}>同「令和8年度仙台市結婚支援イベント企画・運営業務委託」（2026年6月24日更新）</a>（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">仙台市結婚新生活支援事業（令和8年度・最大60万円）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（令和8年度）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象となる婚姻</td><td className={td}>令和8年1月1日から令和8年12月31日までに婚姻届を提出し受理された夫婦</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件（すべて満たす）</td><td className={td}>夫婦ともに婚姻日の年齢が39歳以下／令和7年の夫婦の所得の合計が500万円未満（貸与型奨学金の返済額は証明書があれば控除）／夫婦の双方または一方が仙台市に住民登録し、住民票の住所が申請する住宅／交付から1年以上その住宅に住む意思／過去にこの補助金（他自治体を含む）を受けていない／市税の滞納がない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座などの要件</td><td className={td}>夫婦の双方が、市指定のライフデザイン支援講座・プレコンセプションケアに関する講座・共家事・共育て講座の受講、または医療機関での妊娠・出産に関する相談のいずれかを申請年度内に行うこと。「ふたりの未来デザインセミナー」の動画視聴とアンケート回答（1人ずつ）で満たせる</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助上限額</td><td className={td}>夫婦ともに婚姻日の年齢が29歳以下の世帯：60万円／それ以外の世帯：30万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象費用</td><td className={td}>令和8年4月1日〜12月31日に支払った住宅の賃貸借費用（家賃・共益費は3か月分まで、敷金・礼金・仲介手数料など）、住宅の購入費用（建物代のみ）、リフォーム費用、引越業者等への引越費用。12月に婚姻した世帯は令和9年1月31日までの支払いが対象。住宅手当分は差し引く</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請</td><td className={td}>電子申請フォームから申請。令和8年11月30日までに婚姻した世帯の受付は終了（令和8年7月13日〜12月31日）。12月に婚姻した世帯は令和9年1月31日まで。予算の上限に達し次第終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問合せ</td><td className={td}>こども若者局こども若者政策課（022-214-8442）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              仙台市は令和8年12月25日時点の予算執行率を{shinPlan.rate}%と公表しています。市の個票によると、この事業は令和6年度に始まり、令和6年度の実績は申請{shinPlan.households}件・支出1億4,092万円でした。令和8年度は同じ実績をもとに総事業費{shinPlan.budget.toLocaleString("ja-JP")}円・新規{shinPlan.households}世帯（夫婦ともに29歳以下{shinPlan.under29}世帯・その他{shinPlan.other}世帯）を見込んでいます。令和7年度の申請は{shinPlan.appliedR7}世帯の見込み（12月までの実績{shinPlan.actualR7Dec}世帯）です。令和6年度の支出を申請件数で割ると、1世帯あたり約{perHousehold.toLocaleString("ja-JP")}円です（当サイト算出。実際の交付件数とは異なる可能性があります）。
            </p>
            <p>
              宮城県のページでは、県内19市町が同様の結婚新生活支援を実施していると案内されています。年度ごとに要件が見直されており、令和8年度から夫婦ともに講座の受講などが要件に加わりました。2026年12月に婚姻した方は、講座要件を満たしたうえで、申請期限の2027年1月31日までに書類をそろえる必要があります。2027年に婚姻する方向けの事業は、2027年1月1日時点で市の同じページに案内がありません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SHINSEIKATSU_URL} {...ext}>仙台市「令和8年度仙台市結婚新生活支援事業」（2027年1月1日更新・同日確認）</a>・<a href={CITY_SEMINAR_URL} {...ext}>同「ふたりの未来デザインセミナー」</a>・<a href={CITY_SHINSEIKATSU_PDF} {...ext}>同 個票「仙台市結婚新生活支援事業」（PDF）</a>・<a href={PREF_KOFUKIN_URL} {...ext}>宮城県「地域少子化対策重点推進交付金」</a>（そのほかは2026年12月6日確認）。令和8年度の予算の残額は確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">仙台市の婚姻件数（2019年・2024年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、仙台市の5区・仙台市全体・宮城県の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>2019年 婚姻件数</th><th className={th}>2024年 婚姻件数</th><th className={th}>増減率（当サイト算出）</th><th className={th}>2024年 離婚件数</th></tr></thead>
                <tbody>
                  {wards.map((w) => (
                    <tr key={w.area} className="border-t border-[#E5DCCF]"><td className={td}>{w.area}</td><td className={td}>{w.m2019.toLocaleString("ja-JP")}件</td><td className={td}>{w.m2024.toLocaleString("ja-JP")}件</td><td className={td}>−{pct(w.m2019, w.m2024)}%</td><td className={td}>{w.d2024.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] font-medium"><td className={td}>仙台市</td><td className={td}>{sendai.m2019.toLocaleString("ja-JP")}件</td><td className={td}>{sendai.m2024.toLocaleString("ja-JP")}件</td><td className={td}>−{sendaiDrop}%</td><td className={td}>{sendai.d2024.toLocaleString("ja-JP")}件</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>宮城県</td><td className={td}>{pref.m2019.toLocaleString("ja-JP")}件</td><td className={td}>{pref.m2024.toLocaleString("ja-JP")}件</td><td className={td}>−{prefDrop}%</td><td className={td}>{pref.d2024.toLocaleString("ja-JP")}件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              仙台市の婚姻件数は5年間で{(sendai.m2019 - sendai.m2024).toLocaleString("ja-JP")}件、約{sendaiDrop}%減少しましたが、宮城県全体の減少率（約{prefDrop}%）よりは小さく、2024年の県内の婚姻件数のうち約{share}%を仙台市が占めています（当サイト算出）。区別では、泉区（約{pct(933, 728)}%減）と宮城野区（約{pct(1290, 1036)}%減）の減り方が大きく、若林区・太白区は1割未満の減少でした。
            </p>
            <p>
              仙台市の公式サイトでは、令和7年（2025年）の婚姻件数は4,851件、令和6年の平均初婚年齢は男性31.1歳・女性29.9歳と公表されています。上の表は2019年と2024年の人口動態統計（確定数）で比較しており、令和7年の値は市の公表値として分けて記載しています。年齢構成や転入・転出の状況なども件数に影響するため、この統計だけで減少の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2024_URL} {...ext}>厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（04宮城県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（2024年）</a>・<a href={VITAL_2019_URL} {...ext}>同（2019年）</a>（e-Stat）・<a href={CITY_SHOSHIKA_URL} {...ext}>仙台市「少子化について（仙台市の状況など）」（2026年9月8日更新）</a>（いずれも2026年12月6日確認）。増減率と県内比率は当サイトが算出したものです。2020〜2023年の値は本ページでは取得していません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">仙台市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>仙台市 男性</th><th className={th}>仙台市 女性</th><th className={th}>宮城県 男性</th><th className={th}>宮城県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.sM}</td><td className={td}>{c.sF}</td><td className={td}>{c.mM}</td><td className={td}>{c.mF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。仙台市の男性の未婚率は25〜49歳のどの年代でも宮城県・全国を下回り、たとえば30〜34歳は44.7%（宮城県48.0%・全国47.4%）です。一方、仙台市の女性の未婚率はどの年代でも宮城県・全国を上回り、30〜34歳は37.7%（宮城県36.2%・全国35.2%）でした。
            </p>
            <p>
              未婚者の人数で見ると、仙台市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人、女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。男女の人数の差は小さく、市内だけでも同年代の未婚者が多い地域といえます。ただし、みやマリ！の会員数は{mm.members.toLocaleString("ja-JP")}名（県全体）で、市内の未婚者のごく一部です。出会いの機会を増やしたい場合は、公的な支援と民間のサービスを組み合わせて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口（e-Stat）</a>（2026年12月6日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>仙台市の出会いイベント（杜の都の縁結び）</td><td className={td}>1回2,000円（ナイトミュージアム恋活の場合）</td><td className={td}>年1回程度の大規模イベントでの交流・マッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>みやマリ！主催・県主催のイベント</td><td className={td}>1回500円（2026年12月の仙台会場の3件）</td><td className={td}>少人数のパーティー・体験型イベント</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>みやマリ！の会員登録（仙台市の助成なし）</td><td className={td}>11,000円（2年間有効。1年あたり5,500円・当サイト算出）。20歳代は5,500円</td><td className={td}>AI紹介・検索によるお見合いと交際サポート</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              仙台の公的な支援は、費用を抑えて出会いの機会を得られる点が特長です。一方で、みやマリ！は登録時49歳まで、仙台市のイベントは39歳までと年齢の上限があり、市のイベントは先着順ですぐに定員に達しています。担当者による継続的なお相手の提案や交際中の助言を重視する方、50歳以上の方は、民間の結婚相談所と比較して検討するのが目安です。仙台市内の民間の結婚相談所は<Link href="/area/sendai/" className="text-[#A08447] underline">仙台・宮城の結婚相談所一覧</Link>で、相談所の選び方は<Link href="/knowledge/how-to-choose/" className="underline">結婚相談所の選び方</Link>で整理しています。結婚が決まった後は、条件に当てはまれば仙台市の結婚新生活支援事業を住居費・引越費用に充てられます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の料金は、各公式サイトで2026年12月6日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ehime/" className={pill}>愛媛県の婚活支援（えひめ結婚支援センター）</Link>
            <Link href="/knowledge/kanazawa/" className={pill}>金沢市の婚活支援</Link>
            <Link href="/knowledge/himeji/" className={pill}>姫路市の婚活支援</Link>
            <Link href="/area/sendai/" className={pill}>仙台・宮城の結婚相談所一覧</Link>
            <Link href="/knowledge/iwate/" className={pill}>岩手県の婚活支援（i-サポ）</Link>
            <Link href="/knowledge/tome/" className={pill}>登米市の婚活支援（とめ婚・結婚新生活支援）</Link>
            <Link href="/knowledge/yamagata/" className={pill}>山形県の結婚支援（Aiナビやまがた）</Link>
            <Link href="/knowledge/iwaki/" className={pill}>いわき市の婚活支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の流れ</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
            <Link href="/knowledge/" className={pill}>結婚相談所の基礎知識</Link>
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

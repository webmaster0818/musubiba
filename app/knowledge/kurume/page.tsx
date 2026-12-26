import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-07 確認）。
// ・久留米市の結婚応援事業の掲載が、婚活イベント3件・結婚新生活支援補助金（新規・継続・よくある質問）・結婚応援リンク集・ふくおか未来応援フェス（令和6年度）・移住定住支援サイトであること、担当 子ども未来部 子ども政策課 0942-30-9227：久留米市「結婚応援事業」（2026年12月2日更新）
// ・令和8年度ほとめき♡ときめき婚活イベント（令和9年2月13日（土）10:30〜15:15予定・受付10:00・石橋文化会館 小ホール・男女各25名・抽選・2,000円（ランチ代含む）・18〜39歳の独身で久留米市民/市内で就労・就学/将来久留米市に住みたい方・魅力アップセミナーと出会いイベント・申込期間 令和8年12月24日〜令和9年1月22日）：久留米市 同イベントページ（2026年11月26日更新）
// ・令和7年度第1回（令和7年12月14日・久留米リサーチ・パーク2階研修室・男女各25名・2,000円・申込 11月30日まで）：久留米市 同イベントページ（2025年12月19日更新）
// ・令和7年度第2回 Winter Match Party（令和8年1月17日・石橋文化会館小ホール・男女各25名・1,500円・申込 1月4日まで）：久留米市 同イベントページ（2026年1月23日更新）
// ・結婚応援リンク集（福岡県にこにこ家族づくりポータルサイト・福岡県出会い・結婚応援事業・九州・山口地域 赤い糸メール）：久留米市「結婚応援リンク集」（2023年2月17日更新）
// ・「ふくおか未来応援フェス」が福岡県の令和4年度からのライフデザインのセミナー・個別相談のイベントであること：久留米市「『ふくおか未来応援フェスin門司港』が開催されます」（2024年10月4日更新）。
//   「ふくおか未来応援フェスin 久留米」（11/1）は県の出会い・結婚応援事業のトップページのお知らせ（2026-09-11）に題名があるのみで、告知PDFは画像のため内容は確認していない（本文に記載）
// ・結婚新生活支援補助金（新規：婚姻届 令和8年1月1日〜令和9年2月26日・夫婦とも39歳以下・夫婦とも市内に居住・住民登録・3年以上定住の意思・合計所得500万円未満（奨学金返済額は控除可）・市税滞納なし・講座の受講等4種から選択・対象費用（令和8年4月1日〜令和9年2月26日の支払い・家賃と共益費は最大5か月分）・29歳以下最大60万円/39歳以下最大30万円・締切 令和9年2月26日・予算到達で終了・窓口持参（総合支所・市民センター不可・木曜延長なし）・本庁舎15階）：久留米市「令和8年度久留米市結婚新生活支援補助金（今年度初めて申請する方）」（2026年12月2日更新）
// ・継続申請（令和7年度に初めて交付を受け上限に達していない夫婦・令和7年度の補助上限額から交付済額を差し引いた範囲）：久留米市「令和8年度久留米市結婚新生活支援補助金（令和7年度に初めて交付を受けた方）」（2026年12月2日更新）
// ・郵送は事情により相談可・代理申請可（署名は夫婦）・分割申請可・令和9年度の実施は未定：久留米市「令和8年度 結婚新生活支援補助金に関するよくある質問」（2026年7月8日更新）
// ・ちくご出会いサポートセンターJUNOALL（創立 平成31年3月・久留米市百年公園1番1号 久留米リサーチセンタービル7階・0942-65-8672・木金15:00〜18:00/土日11:00〜18:00・月〜水と祝日休み・NPO運営・費用 無料）：JUNOALL「センター一覧」
// ・JUNOALL の入会条件（20歳以上の独身・年齢上限なし）・必要書類・お見合い申込は月最大5名・AI紹介は月最大4名・お見合いは約45分で女性の所属センターで対面・完全予約制：JUNOALL「入会申込・来所予約」
// ・JUNOALL 全センター合計の活動会員数3,786人・成婚者数（累計）1,856人（2026年12月現在・12-26確認）・お見合い料/成婚報酬なし・「月・年会費はセンターによって異なります」：JUNOALL トップページ
// ・県内の1対1のお見合いセンター一覧に「ちくご出会いサポートセンターJUNOALL（久留米市）」・令和8年度に結婚新生活支援事業を実施している市町村に久留米市：ふく♥こい「市町村等における結婚支援の取組」
// ・福岡県出会い・結婚応援事業（あかい糸めーる・ふく♥こい公式LINE・個別相談無料（電話・メール・面談・オンライン/出張面談あり）・事務局の所在地/電話/受付時間・委託先）、成婚組数722組（2005年〜2026年11月30日）：ふく♥こい トップ・「どんなサポートをしてくれるの？」・「個別相談」
// ・福岡ふらっとカフェ（主に20〜30代の独身者・各会場20名程度・参加費1,000円程度・久留米会場 ホステルイルファーロ久留米カフェ（久留米市東町38-13）・2026年11月6日/19日・12月17日 19:00〜21:00・事務局 050-3515-5834）：福岡県「『福岡ふらっとカフェ』毎月開催！」（2026年9月30日更新）
// ・八女・筑後結婚サポートセンターの入会資格（男性は八女市・筑後市・広川町に在住・在勤か移住の意思、女性は住所不問）・登録料3,000円（2年間有効）：同センター「入会のご案内」
// ・2019〜2025年の婚姻件数・離婚件数・出生数（久留米市・福岡県）、2025年の婚姻件数・離婚件数（久留米市・筑後市・八女市・小郡市・うきは市・大刀洗町・広川町・福岡県・福岡市・北九州市）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（40福岡県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年）。減少率・割合は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（久留米市・福岡県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの久留米市の店舗：/agency/ の8ページ（評点・口コミ数は掲載しない）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・久留米市の地域少子化対策重点推進交付金の実施計画書、イベントの参加者数・カップル成立数、補助金の予算残額は確認できず（本文に記載）

const CITY = "https://www.city.kurume.fukuoka.jp";
const OUEN = `${CITY}/1060manabi/2010kosodate/3250ouenjigyou`;
const OUEN_URL = `${OUEN}/index.html`;
const EVENT_R8_URL = `${OUEN}/R8hotomekitokimekikonkatsu.html`;
const EVENT_R7_1_URL = `${OUEN}/2025-1110-1305-40.html`;
const EVENT_R7_2_URL = `${OUEN}/2025-1110-1347-40.html`;
const LINK_URL = `${OUEN}/kekkonouenlink.html`;
const FES_URL = `${OUEN}/2024-1002-1035-40.html`;
const SHINSEIKATSU_URL = `${OUEN}/2023kekkonsinseikatusienhojyokin.html`;
const SHINSEIKATSU_KEIZOKU_URL = `${OUEN}/2026-0625-0849-40.html`;
const SHINSEIKATSU_FAQ_URL = `${OUEN}/kekkonshinseikatsushienhojyokinfaq.html`;
const JUNOALL_FACILITY_URL = "https://junoall.org/facility/";
const JUNOALL_RESERVE_URL = "https://junoall.org/reserve";
const JUNOALL_TOP_URL = "https://junoall.org/";
const PREF_OUEN = "https://kekkon-ouen.pref.fukuoka.lg.jp/fukuoka";
const PREF_TOP_URL = `${PREF_OUEN}/`;
const PREF_SUPPORT_URL = `${PREF_OUEN}/support/`;
const PREF_SODAN_URL = `${PREF_OUEN}/contents/sodan.php`;
const PREF_AREA_URL = `${PREF_OUEN}/contents/area.php`;
const AKAIITO_URL = "https://kekkon-ouen.pref.fukuoka.lg.jp/user/";
const FLATCAFE_URL = "https://www.pref.fukuoka.lg.jp/contents/flatcafe.html";
const KSC_NYUKAI_URL = "https://www.yamechikugo-ksc.com/nyukai/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503632";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981496";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 久留米市「結婚応援事業」に掲載された市主催の婚活イベント（2026-12-07 時点）
const cityEvents = [
  {
    date: "2025年12月14日（日）",
    name: "令和7年度第1回ほとめき・ときめき婚活イベント（大人のクリスマスパーティー）",
    place: "久留米リサーチ・パーク2階研修室（久留米市百年公園）",
    fee: "2,000円（飲食代込み）",
    status: "終了",
    href: EVENT_R7_1_URL,
  },
  {
    date: "2026年1月17日（土）",
    name: "令和7年度第2回ほとめき・ときめき婚活イベント（Winter Match Party）",
    place: "石橋文化会館 小ホール（久留米市野中町）",
    fee: "1,500円（お弁当・デザート付き）",
    status: "終了",
    href: EVENT_R7_2_URL,
  },
  {
    date: "2027年2月13日（土）",
    name: "令和8年度ほとめき♡ときめき婚活イベント（恋する久留米！みんなで作る「最強のデート」）",
    place: "石橋文化会館 小ホール（久留米市野中町）",
    fee: "2,000円（ランチ代含む）",
    status: "申込受付は2026年12月24日から",
    href: EVENT_R8_URL,
  },
];

// 人口動態統計（確定数）中巻 総覧 第2表（40福岡県）から転記（各年・件数）
const trend = [
  { year: 2019, kurume: 1544, divorce: 588, birth: 2607, fukuoka: 25777 },
  { year: 2020, kurume: 1375, divorce: 547, birth: 2477, fukuoka: 22745 },
  { year: 2021, kurume: 1253, divorce: 528, birth: 2354, fukuoka: 22009 },
  { year: 2022, kurume: 1303, divorce: 526, birth: 2299, fukuoka: 21840 },
  { year: 2023, kurume: 1186, divorce: 471, birth: 2170, fukuoka: 20549 },
  { year: 2024, kurume: 1151, divorce: 578, birth: 2000, fukuoka: 21033 },
  { year: 2025, kurume: 1209, divorce: 526, birth: 1957, fukuoka: 21221 },
];

// 同 2025年（久留米市と近隣の市町・県内の政令市・福岡県）
const area2025 = [
  { area: "久留米市", marriage: 1209, divorce: 526 },
  { area: "筑後市", marriage: 172, divorce: 84 },
  { area: "八女市", marriage: 166, divorce: 67 },
  { area: "小郡市", marriage: 157, divorce: 69 },
  { area: "うきは市", marriage: 72, divorce: 26 },
  { area: "大刀洗町", marriage: 57, divorce: 24 },
  { area: "広川町", marriage: 55, divorce: 33 },
  { area: "福岡市", marriage: 9063, divorce: 2618 },
  { area: "北九州市", marriage: 3602, divorce: 1486 },
  { area: "福岡県", marriage: 21221, divorce: 8402 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", kM: "69.0%", kF: "62.6%", pM: "69.0%", pF: "62.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", kM: "44.0%", kF: "36.2%", pM: "44.2%", pF: "36.6%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", kM: "33.4%", kF: "24.8%", pM: "32.1%", pF: "25.2%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", kM: "28.2%", kF: "21.0%", pM: "26.9%", pF: "21.1%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", kM: "25.6%", kF: "18.5%", pM: "25.1%", pF: "19.1%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 久留米市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [4234, 2993, 2659];
const unmarriedFemale = [4111, 2564, 2082];

// 当サイトDBに収録している、所在地が久留米市の結婚相談所（2026-12-07 時点）
const dbAgencies = [
  { name: "結婚相談所ハピネス久留米本店", town: "篠山町", href: "/agency/結婚相談所ハピネス久留米本店-d99f/" },
  { name: "結婚相談所ムスベル 久留米店", town: "荘島町", href: "/agency/結婚相談所ムスベル-久留米店-ef1e/" },
  { name: "結婚相談所ラフターマリッジ", town: "東和町", href: "/agency/結婚相談所ラフターマリッジ-700e/" },
  { name: "結婚相談所 マリッジ ステージ", town: "日吉町", href: "/agency/結婚相談所-マリッジ-ステージ-e65b/" },
  { name: "結婚相談所lilas", town: "日吉町", href: "/agency/結婚相談所lilas-ec24/" },
  { name: "結婚相談所 蝶結び", town: "高良内町", href: "/agency/結婚相談所-蝶結び-936b/" },
  { name: "結婚相談所エスポワールマリッジ", town: "高良内町", href: "/agency/結婚相談所エスポワールマリッジ-9dc9/" },
  { name: "結婚相談所 CONNECTING•JAPAN", town: "三潴町", href: "/agency/結婚相談所-CONNECTING•JAPAN-f2c4/" },
];

export const metadata: Metadata = {
  title: "久留米市の婚活｜市の婚活イベントは2027年2月13日・参加費2,000円、新婚補助は最大60万円",
  description:
    "久留米市の婚活支援を公式情報で整理しています。市主催の婚活イベント（2027年2月13日・18〜39歳・男女各25名・2,000円）、「ちくご出会いサポートセンターJUNOALL」、新婚補助（最大60万円）、婚姻件数の推移（2019年1,544件→2025年1,209件）をまとめています。",
  alternates: { canonical: "/knowledge/kurume/" },
};

const faqs = [
  {
    q: "久留米市に公的な結婚相談所はありますか？",
    a: "久留米市百年公園の久留米リサーチセンタービル7階に「ちくご出会いサポートセンターJUNOALL」があります。福岡県の出会い・結婚応援事業のサイトでは、市町村等が設置している1対1のお見合いセンターの一つとして掲載されています。運営はNPO法人で、JUNOALLのセンター一覧では費用は「無料」と記載されています。開所は木曜・金曜が15時〜18時、土曜・日曜が11時〜18時で、月曜〜水曜と祝日は休みです（完全予約制）。なお、2026年12月7日時点で、久留米市の公式サイトの「結婚応援事業」のページにはこのセンターの案内は掲載されていませんでした。",
  },
  {
    q: "久留米市主催の婚活イベントはいつありますか？",
    a: "令和8年度の「ほとめき♡ときめき婚活イベント」は、2027年2月13日（土）10時30分〜15時15分（予定）に石橋文化会館 小ホールで開かれます。対象は18〜39歳の独身の方で、久留米市民、市内で就労・就学している方、将来久留米市に住みたい方です。定員は男女各25名（応募多数の場合は抽選）、参加料金は2,000円（ランチ代含む）です。申込期間は2026年12月24日から2027年1月22日までで、市の申込フォームから申し込みます。問い合わせ先は子ども未来部 子ども政策課（0942-30-9227）です。",
  },
  {
    q: "久留米市の結婚新生活支援補助金はいくらもらえますか？",
    a: "夫婦ともに婚姻日の年齢が29歳以下の場合は最大60万円、39歳以下の場合は最大30万円です。令和8年度に初めて申請する場合は、2026年1月1日から2027年2月26日までに婚姻届が受理され、夫婦ともに久留米市内に居住・住民登録し、夫婦の合計所得金額が500万円未満であることなどが条件で、夫婦それぞれが講座の受講等（ライフデザイン支援講座、プレコンセプションケアに関する講座、医療機関への妊娠・出産に関する相談、共家事・共育て講座のいずれか）を行う必要があります。締切は2027年2月26日ですが、予算の上限に達した時点で受付を終了します。",
  },
  {
    q: "久留米市民は八女・筑後結婚サポートセンターに登録できますか？",
    a: "女性は住所を問わず登録できます。男性は、八女市・筑後市・広川町に住んでいるか勤めている方、または結婚後にこの2市1町へ移住する意思がある方に限られます。このため、久留米市に住み、市外の2市1町に勤めていない男性は、移住の意思がない限り登録の対象外です。登録料は3,000円（2年間有効）で、お見合い料・成婚料はかかりません。詳しくは当サイトの筑後市の婚活支援のページで整理しています。",
  },
  {
    q: "久留米市から利用できる福岡県の結婚支援はありますか？",
    a: "福岡県出会い・結婚応援事業では、出会いイベントの情報をメールマガジン「あかい糸めーる」と「ふく♥こい公式LINE」で配信し、事務局で無料の個別相談（電話・メール・面談。必要に応じてオンラインや出張面談）を受け付けています。また、県の「福岡ふらっとカフェ」は久留米会場（ホステルイルファーロ久留米カフェ）でも月1回程度開かれており、2026年12月は17日（木）19時〜21時の開催です。対象は主に20〜30代程度の独身者、参加費は1,000円程度です。",
  },
  {
    q: "久留米市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、久留米市の婚姻件数は2019年の1,544件から2025年は1,209件となり、6年間で約21.7%減少しました（当サイト算出）。同じ期間の福岡県全体の減少率は約17.7%で、久留米市の減り方は県全体より大きくなっています。一方、2024年の1,151件から2025年は1,209件に増えました。2025年の件数は県内の市では福岡市・北九州市に次ぐ規模です。",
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
  headline: "久留米市で婚活をする方へ：市主催の婚活イベント、ちくご出会いサポートセンターJUNOALL、福岡県の結婚支援、結婚新生活支援補助金、婚姻件数と未婚率",
  description:
    "久留米市主催の「ほとめき♡ときめき婚活イベント」、市内にあるちくご出会いサポートセンターJUNOALL、福岡県の出会い・結婚応援事業と福岡ふらっとカフェ久留米会場、久留米市結婚新生活支援補助金、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kurume/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "久留米市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/kurume/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeKurume() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const kurumeDrop = pct(first.kurume, last.kurume);
  const fukuokaDrop = pct(first.fukuoka, last.fukuoka);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "久留米市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          久留米市で婚活をする方へ：市主催の婚活イベント、ちくご出会いサポートセンターJUNOALL、福岡県の結婚支援、結婚新生活支援補助金、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月7日（久留米市の結婚応援事業・婚活イベント・結婚新生活支援補助金、JUNOALLのセンター一覧、福岡県の出会い・結婚応援事業と福岡ふらっとカフェは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />久留米市の結婚支援は、市主催の婚活イベント、市内の無料のお見合いセンター、新婚世帯への最大60万円の補助が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>久留米市は<strong>「ほとめき♡ときめき婚活イベント」</strong>を開いています。令和8年度は<strong>2027年2月13日（土）に石橋文化会館</strong>で、18〜39歳の独身の方を対象に<strong>男女各25名・参加料金2,000円</strong>で開催予定です（申込期間は2026年12月24日〜2027年1月22日）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市内の久留米リサーチセンタービル7階に、1対1のお見合いを調整する<strong>「ちくご出会いサポートセンターJUNOALL」</strong>があります。JUNOALLのセンター一覧では<strong>費用は「無料」</strong>と記載されています（20歳以上の独身の方が対象・完全予約制）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>新婚世帯には<strong>久留米市結婚新生活支援補助金（夫婦ともに29歳以下は最大60万円、39歳以下は最大30万円）</strong>があります。令和8年度の締切は2027年2月26日で、予算の上限に達した時点で受付を終了します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>久留米市の婚姻件数は2019年の<strong>{first.kurume.toLocaleString("ja-JP")}件から2025年は{last.kurume.toLocaleString("ja-JP")}件</strong>（約{kurumeDrop}%減）で、県全体（約{fukuokaDrop}%減）より減り方が大きくなっています。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">久留米市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              久留米市では、子ども未来部 子ども政策課が結婚応援事業（婚活イベントと結婚新生活支援補助金）を担当しています。市の公式サイトと、福岡県・JUNOALLの公式サイトを当サイトで2026年12月7日に確認し、久留米市在住の方が利用できる主な支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用・補助額</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={EVENT_R8_URL} {...ext}>ほとめき♡ときめき婚活イベント</a><br />久留米市</td><td className={td}>魅力アップセミナーと、その実践の場としての出会いイベント</td><td className={td}>令和8年度は2,000円（ランチ代含む）</td><td className={td}>18〜39歳の独身で、久留米市民・市内で就労・就学している方・将来久留米市に住みたい方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={JUNOALL_FACILITY_URL} {...ext}>ちくご出会いサポートセンターJUNOALL</a><br />NPO法人（JUNOALL）</td><td className={td}>独身者の結婚に関する相談と、1対1のお見合いから成婚までのサポート</td><td className={td}>センター一覧の記載は「無料」</td><td className={td}>20歳以上の独身の方（年齢の上限なし）。来所面談と本人確認が必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_SUPPORT_URL} {...ext}>福岡県出会い・結婚応援事業（ふく♥こい）</a><br />福岡県（委託先：株式会社アソウ・ヒューマニーセンター）</td><td className={td}>出会いイベント情報の配信（あかい糸めーる・公式LINE）と個別相談</td><td className={td}>個別相談は無料。イベントは主催者ごとに異なる</td><td className={td}>イベントごとに年齢などの参加資格あり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={FLATCAFE_URL} {...ext}>福岡ふらっとカフェ（久留米会場）</a><br />福岡県</td><td className={td}>趣味など共通の話題で交流できる独身者向けのカフェ。県内4地域で月1回程度</td><td className={td}>1,000円程度</td><td className={td}>主に20〜30代程度の独身者。各会場20名程度</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHINSEIKATSU_URL} {...ext}>結婚新生活支援補助金</a><br />久留米市</td><td className={td}>新婚世帯の住宅貸借費用・住宅取得費用・リフォーム費用・引越費用を補助</td><td className={td}>最大30万円（夫婦ともに29歳以下は最大60万円）</td><td className={td}>夫婦ともに39歳以下、合計所得500万円未満、3年以上の定住の意思、講座の受講等</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2026年12月7日時点で、久留米市の公式サイトの「結婚応援事業」に掲載されているのは、市主催の婚活イベント、結婚新生活支援補助金（新規・継続・よくある質問）、結婚応援リンク集（福岡県にこにこ家族づくりポータルサイト・福岡県出会い・結婚応援事業・九州・山口地域 赤い糸メール）などです。市が民間の結婚相談所の入会費用や、ちくご出会いサポートセンターJUNOALLの利用を助成する制度は、公式サイトでは確認できませんでした（2026年12月7日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={OUEN_URL} {...ext}>久留米市「結婚応援事業」（2026年12月2日更新）</a>・<a href={LINK_URL} {...ext}>「結婚応援リンク集」（2023年2月17日更新）</a>・<a href={JUNOALL_FACILITY_URL} {...ext}>JUNOALL「センター一覧」</a>・<a href={PREF_SUPPORT_URL} {...ext}>ふく♥こい「どんなサポートをしてくれるの？」</a>・<a href={FLATCAFE_URL} {...ext}>福岡県「『福岡ふらっとカフェ』毎月開催！」（2026年9月30日更新）</a>（いずれも2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">久留米市主催の婚活イベント「ほとめき・ときめき婚活イベント」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              久留米市の婚活イベントは、当日に個人の魅力アップセミナーを行い、セミナーで学んだ内容を実践する場として出会いイベントを行う形式です。市の「結婚応援事業」に掲載されている令和7年度以降のイベントは次の3回です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>名称</th><th className={th}>会場</th><th className={th}>参加料金</th><th className={th}>状況</th></tr></thead>
                <tbody>
                  {cityEvents.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}</td>
                      <td className={td}><a href={e.href} {...ext}>{e.name}</a></td>
                      <td className={td}>{e.place}</td>
                      <td className={td}>{e.fee}</td>
                      <td className={td}>{e.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>令和8年度の内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2027年2月13日（土）10時30分〜15時15分（予定）。受付は10時から</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>石橋文化会館 小ホール（久留米市野中町1015）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>定員</td><td className={td}>男女各25名（合計50名）。応募多数の場合は抽選</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加料金</td><td className={td}>2,000円（ランチ代含む）。当日受付で支払い。参加決定後のキャンセルはキャンセル料が発生する場合あり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加条件</td><td className={td}>18歳から39歳までの独身の方で、久留米市民、久留米市で就労・就学している方、将来久留米市に住みたい方。受付時に本人確認あり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み</td><td className={td}>2026年12月24日（木）〜2027年1月22日（金）。期間中に市のページの申込フォームから申し込む</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>子ども未来部 子ども政策課 0942-30-9227</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              3回とも定員は男女各25名で、参加料金は1,500円〜2,000円です。参加条件に「将来久留米市に住みたい方」が含まれているため、市外にお住まいで久留米市への転居を考えている方も対象になります。参加者数やカップルの成立数は、2026年12月7日時点で公式サイトに掲載されていませんでした。
            </p>
            <p>
              このほか、福岡県の出会い・結婚応援事業のトップページには「ふくおか未来応援フェスin 久留米」（11月1日開催）のお知らせ（2026年9月11日付）が掲載されています。ふくおか未来応援フェスは、福岡県が令和4年度から開いている、若い世代向けのライフデザインのセミナーや個別相談のイベントです。久留米での開催内容は告知が画像のみのため、当サイトでは確認していません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={EVENT_R8_URL} {...ext}>久留米市「令和8年度ほとめき♡ときめき婚活イベント」（2026年11月26日更新）</a>・<a href={EVENT_R7_1_URL} {...ext}>「令和7年度第1回ほとめき・ときめき婚活イベント」（2025年12月19日更新）</a>・<a href={EVENT_R7_2_URL} {...ext}>「令和7年度第2回ほとめき・ときめき婚活イベント」（2026年1月23日更新）</a>・<a href={FES_URL} {...ext}>「『ふくおか未来応援フェスin門司港』が開催されます」（2024年10月4日更新）</a>・<a href={PREF_TOP_URL} {...ext}>福岡県出会い・結婚応援事業 トップページ</a>（いずれも2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ちくご出会いサポートセンターJUNOALL（久留米市百年公園）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所在地</td><td className={td}>久留米市百年公園1番1号 久留米リサーチセンタービル7階（創立 平成31年3月）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>電話</td><td className={td}>0942-65-8672</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>開所時間・定休日</td><td className={td}>木曜・金曜 15時〜18時、土曜・日曜 11時〜18時。月曜〜水曜・祝日は休み。完全予約制</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>運営形態・費用</td><td className={td}>特定非営利活動法人（NPO）。センター一覧の記載は「無料」</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会条件</td><td className={td}>20歳以上の独身の方（年齢の上限なし。再婚希望の方も可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会時の必要書類</td><td className={td}>収入確認書類（源泉徴収票・確定申告書類・課税証明書など）、独身証明書または個人事項証明書、写真付きの本人確認書類。センターで面談と本人確認</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お相手探し</td><td className={td}>マッチングシステムで1か月あたり最大5名までお見合いを申し込める。AIによる紹介は月最大4名</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お見合い</td><td className={td}>約45分。女性の所属センターで対面で行う</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              JUNOALLは、北九州・福岡・宗像・飯塚・糸島・朝倉・筑後（久留米市）などにセンターを持つ非営利の婚活支援組織で、トップページでは全センター合計の活動会員数を3,786人、成婚者数（累計）を1,856人（2026年12月現在。2026年12月26日確認）と公表しています。お見合い料や成婚報酬はかかりません。ただし、同じトップページには「月・年会費はセンターによって異なります」との記載もあるため、ご利用前に、センターにて最新の費用をご確認ください。北九州のセンターを含むJUNOALLの仕組みは、当サイトの<Link href="/knowledge/kitakyushu/" className="text-[#A08447] underline">北九州市の婚活支援</Link>でも整理しています。
            </p>
            <p>
              福岡県の出会い・結婚応援事業のサイトでは、このセンターを「市町村等」が設置する1対1のお見合いセンターの一つとして掲載しています。一方、2026年12月7日時点で、久留米市の公式サイトの「結婚応援事業」のページにはこのセンターの案内は掲載されておらず、市の関与の内容は公式サイトでは確認できませんでした。
            </p>
            <p>
              近隣には、筑後市・八女市・広川町が共同で運営する<Link href="/knowledge/chikugo/" className="text-[#A08447] underline">八女・筑後結婚サポートセンター</Link>（登録料3,000円・2年間有効）もあります。女性は住所を問わず登録できますが、男性は2市1町に在住・在勤しているか、結婚後に移住する意思がある方に限られます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JUNOALL_FACILITY_URL} {...ext}>JUNOALL「センター一覧」</a>・<a href={JUNOALL_RESERVE_URL} {...ext}>「入会申込・来所予約」</a>・<a href={JUNOALL_TOP_URL} {...ext}>JUNOALL トップページ</a>・<a href={PREF_AREA_URL} {...ext}>ふく♥こい「市町村等における結婚支援の取組」</a>・<a href={KSC_NYUKAI_URL} {...ext}>八女・筑後結婚サポートセンター「入会のご案内」</a>（いずれも2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">福岡県の出会い・結婚応援事業と福岡ふらっとカフェ（久留米会場）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              福岡県出会い・結婚応援事業（愛称「ふく♥こい」）は、「出会い応援団体」として登録した企業・団体が企画する出会いイベントの情報を、ホームページ、メールマガジン「<a href={AKAIITO_URL} {...ext}>あかい糸めーる</a>」、ふく♥こい公式LINEで発信している事業です。事務局では出会い探しやお付き合い、結婚に関する個別相談を無料で受け付けており、電話・メールのほか、面談（福岡市中央区の事務局。必要に応じてオンラインや出張）にも対応しています。事務局の電話は092-733-8202、受付時間は10時〜18時（火曜定休）です。トップページでは、当事業での成婚組数を722組（2005年〜2026年11月30日）と公表しています。
            </p>
            <p>
              県の「福岡ふらっとカフェ」は、独身の方が仕事帰りなどに立ち寄り、趣味など共通の話題で交流できる場として、福岡・北九州・筑後・筑豊の4地域で月1回程度開かれています。筑後地域の会場は久留米市内です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>久留米会場</td><td className={td}>ホステルイルファーロ久留米カフェ（久留米市東町38-13）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>直近の開催日</td><td className={td}>2026年11月6日（金）・19日（木）、12月17日（木）。いずれも19時〜21時</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象・定員</td><td className={td}>主に20代〜30代程度の独身者。各会場20名程度</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費</td><td className={td}>1,000円程度</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>福岡ふらっとカフェ事務局 050-3515-5834（平日10時〜17時）</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_TOP_URL} {...ext}>福岡県出会い・結婚応援事業 トップページ</a>・<a href={PREF_SUPPORT_URL} {...ext}>「どんなサポートをしてくれるの？」</a>・<a href={PREF_SODAN_URL} {...ext}>「個別相談」</a>・<a href={FLATCAFE_URL} {...ext}>福岡県「『福岡ふらっとカフェ』毎月開催！」（2026年9月30日更新）</a>（いずれも2026年12月7日確認）。2027年1月以降の久留米会場の日程は、同日時点で掲載されていませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">久留米市結婚新生活支援補助金（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（令和8年度に初めて申請する場合）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象世帯（主な要件）</td><td className={td}>2026年1月1日〜2027年2月26日に婚姻届が受理／夫婦ともに婚姻日の年齢が39歳以下／申請日に夫婦ともに久留米市内の住宅に居住し住民登録／3年以上久留米市に定住する意思／夫婦の合計所得金額が500万円未満（奨学金返済額は控除可）／市税などの滞納がない／過去に同種の補助金を受けていない、など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座の受講等（夫婦それぞれ）</td><td className={td}>ライフデザイン支援講座、プレコンセプションケアに関する講座、医療機関への妊娠・出産に関する相談、共家事・共育て講座のいずれか（動画の視聴なども可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象費用</td><td className={td}>2026年4月1日〜2027年2月26日に支払った住宅貸借費用（家賃・敷金・礼金・共益費・仲介手数料。家賃・共益費は最大5か月分）、住宅取得費用・リフォーム費用（建物部分）、引越業者・運送業者への引越費用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助の上限</td><td className={td}>夫婦ともに29歳以下は最大60万円、39歳以下は最大30万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>締切・申請方法</td><td className={td}>2027年2月26日（予算の上限に達した時点で終了）。子ども政策課（市役所本庁舎15階）に書類の原本を持参。総合支所・市民センターでは受付不可</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              令和7年度に初めて交付を受け、交付決定額が上限に達していない夫婦は、令和8年度も継続して申請できます（令和7年度の補助上限額から交付済額を差し引いた範囲内）。市のよくある質問では、分割での申請が可能であること、平日昼間の来庁が難しい場合は事情を聞いたうえで郵送に対応するケースがあること、令和9年度の実施は未定であることが案内されています。クレジットカードで支払った家賃は、利用日（決済日）と口座からの引き落とし日の両方が申請期間内である場合に限り対象となります。
            </p>
            <p>
              福岡県の出会い・結婚応援事業のサイトでも、久留米市は令和8年度に結婚新生活支援事業を実施している市町村として掲載されています。令和8年度の予算の残りは、2026年12月7日時点で公式サイトでは確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>久留米市「令和8年度久留米市結婚新生活支援補助金（今年度初めて申請する方）」（2026年12月2日更新）</a>・<a href={SHINSEIKATSU_KEIZOKU_URL} {...ext}>「同（令和7年度に初めて交付を受けた方）」（2026年12月2日更新）</a>・<a href={SHINSEIKATSU_FAQ_URL} {...ext}>「令和8年度 結婚新生活支援補助金に関するよくある質問」（2026年7月8日更新）</a>・<a href={PREF_AREA_URL} {...ext}>ふく♥こい「市町村等における結婚支援の取組」</a>（いずれも2026年12月7日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">久留米市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、久留米市の婚姻件数・離婚件数・出生数と、福岡県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>久留米市 婚姻件数</th><th className={th}>久留米市 離婚件数</th><th className={th}>久留米市 出生数</th><th className={th}>福岡県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.kurume.toLocaleString("ja-JP")}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.fukuoka.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              久留米市の婚姻件数は6年間で{(first.kurume - last.kurume).toLocaleString("ja-JP")}件、約{kurumeDrop}%減少し、福岡県全体の減少率（約{fukuokaDrop}%）を上回りました（当サイト算出）。2024年の1,151件から2025年は1,209件に増えています。2025年の{last.kurume.toLocaleString("ja-JP")}件は、1か月あたり約{(last.kurume / 12).toFixed(0)}件に相当します。出生数は2019年の2,607人から2025年は1,957人に減少しました。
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
              2025年の久留米市の婚姻件数は福岡県全体の約{((last.kurume / last.fukuoka) * 100).toFixed(1)}%で、県内の市では福岡市（9,063件）・北九州市（3,602件）に次ぐ規模です（当サイト算出）。近隣の筑後市・八女市・小郡市はいずれも200件未満で、筑後地域の中では久留米市の件数が突出しています。婚姻件数は年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（40福岡県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月7日確認）。減少率・割合・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">久留米市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>久留米市 男性</th><th className={th}>久留米市 女性</th><th className={th}>福岡県 男性</th><th className={th}>福岡県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.kM}</td><td className={td}>{c.kF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。久留米市の未婚率は、25〜34歳では男女とも福岡県とほぼ同じ水準です。35〜49歳の男性は県をやや上回り、たとえば35〜39歳は33.4%（福岡県32.1%・全国34.5%）でした。女性は25〜34歳で全国をやや上回り、30〜34歳は36.2%（福岡県36.6%・全国35.2%）です。
            </p>
            <p>
              未婚者の人数で見ると、久留米市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。男女の人数の差は大きくありませんが、市内の婚活イベントは定員が男女各25名のため、市のイベントに加えて、県のイベント情報や市内のお見合いセンター、民間の結婚相談所も含めて検討するのが目安です。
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
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ちくご出会いサポートセンターJUNOALL</td><td className={td}>センター一覧の記載は「無料」。お見合い料・成婚報酬なし</td><td className={td}>会員自身の検索（月最大5名）・AIによる紹介（月最大4名）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/chikugo/" className="text-[#A08447] underline">八女・筑後結婚サポートセンター</Link>（女性、または2市1町に在住・在勤・移住予定の男性）</td><td className={td}>登録料3,000円（2年間有効）。お見合い料・成婚料なし</td><td className={td}>センター内でのプロフィール閲覧</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>久留米市の婚活イベント（令和7年度以降の3回）</td><td className={td}>1回あたり1,500円〜2,000円</td><td className={td}>イベントでのマッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>福岡ふらっとカフェ（久留米会場）</td><td className={td}>1回あたり1,000円程度</td><td className={td}>交流の場（マッチングの仕組みの記載なし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、市内のちくご出会いサポートセンターJUNOALLと、市や県のイベントが選択肢になります。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所が選択肢です。2026年12月7日時点で、久留米市には民間の結婚相談所の入会費用を助成する制度は確認できなかったため、民間を利用する場合の費用は全額自己負担となる前提で比較するのが目安です。
            </p>
            <p>
              当サイトのデータベースに掲載している、所在地が久留米市の結婚相談所は次の{dbAgencies.length}か所です（掲載順は当サイトの整理によるもので、順位ではありません）。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {dbAgencies.map((a) => (
                <li key={a.href}><Link href={a.href} className="underline">{a.name}</Link><span className="text-[#2C2C2C]/55">（久留米市{a.town}）</span></li>
              ))}
            </ul>
            <p>
              福岡県内のほかの結婚相談所は<Link href="/area/fukuoka/" className="underline">福岡の結婚相談所</Link>で探すことができます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用とイベントの参加費は、各公式サイトで2026年12月7日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/morioka/" className={pill}>盛岡市の婚活支援</Link>
            <Link href="/knowledge/hakodate/" className={pill}>函館市の婚活支援</Link>
            <Link href="/knowledge/yonago/" className={pill}>米子市の婚活支援</Link>
            <Link href="/knowledge/dairi-konkatsu/" className={pill}>代理婚活（親の代理お見合い）</Link>
            <Link href="/area/fukuoka/" className={pill}>福岡の結婚相談所</Link>
            <Link href="/knowledge/chikugo/" className={pill}>筑後市の婚活（八女・筑後結婚サポートセンター）</Link>
            <Link href="/knowledge/miyama/" className={pill}>みやま市の婚活支援</Link>
            <Link href="/knowledge/kitakyushu/" className={pill}>北九州市の婚活支援（JUNOALL）</Link>
            <Link href="/knowledge/saga/" className={pill}>佐賀県の結婚支援（さが出会いサポートセンター）</Link>
            <Link href="/knowledge/kumamoto/" className={pill}>熊本県の結婚支援</Link>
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

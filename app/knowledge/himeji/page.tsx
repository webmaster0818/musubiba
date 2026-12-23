import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-06 確認）。
// ・市内結婚相談所の優待クーポン（適正事業者認証・市と契約した事業者・対象7相談所の名称/所在地/対象となる入会費用・最大30,000円割引・適用例・月会費は対象外・既入会者は不可・20〜39歳の独身・年度内1回限り・申請期間 令和8年6月1日〜令和9年2月18日・有効期限 令和9年2月28日・オンライン申請・問合せ こども総務課 079-221-1521）：
//   姫路市「優待クーポンによる費用助成 姫路市内の結婚相談所」（2026年11月17日更新）、同 記者発表「姫路市内の結婚相談所入会に係る費用助成について（令和8年度）」（2026年5月25日）
// ・マッチングアプリ「タップル」の優待クーポン（シンプルプラン3ヶ月プラン・会費10,500円から・自己負担なし・20〜39歳の独身男性・申請期間 令和8年5月1日〜令和9年2月18日）：姫路市「優待クーポンによる費用助成 マッチングアプリ『タップル』」（2026年11月17日更新）
// ・はばタン会員の登録料補助（ひめじポイント5,000ポイント・1ポイント1円・20〜39歳・マイナンバーカード所有・登録日から6か月以内に申請・giftee Box Select で交換）：姫路市「はばタン会員の登録料の補助」（2026年4月1日更新）
// ・恋活・婚活サポートの掲載が上記3件であること：姫路市「恋活・婚活サポート」カテゴリページ
// ・結婚新生活支援補助金（対象婚姻 令和8年1月1日〜令和9年3月31日・39歳以下・合計所得500万円未満・2年以上居住の意思・支援プログラムの受講・対象経費・上限30万円/29歳以下60万円・補助額の例・申請期間 令和8年6月1日〜令和9年3月31日・こども総務課へ持参（郵送不可）・みらいエコ住宅2026事業と併用不可）：姫路市「姫路市結婚新生活支援補助金」（2026年4月22日更新）
// ・令和8年度の5事業（若年層のライフプランニング推進・恋活・婚活サポート・若年層出会い支援・結婚新生活支援・妊産婦タクシー）と交付金対象4事業：姫路市「地域少子化対策重点推進交付金事業の計画案公表」（2026年8月10日更新）
// ・同 実施計画書（PDF）：恋活・婚活サポート事業（事業開始 令和7年度・申請数が伸び悩み・目標264人）、登録料補助（事業開始 令和4年度・R6年度実績17人・目標24人・申請件数が少ない）、若年層出会い支援事業（新規・男女各50名・1回・連絡先交換85%目標）、結婚新生活支援事業（事業開始 令和3年度・新規見込331世帯・令和7年度 12月実績94世帯/見込366世帯・R6年度 支給率94.9%・R6年度実績282件）、婚姻件数2,112（R5年）・婚姻率4.0（R5年）
// ・「ひめじ出会い支援大規模交流イベント」の委託（日本旅行姫路支店・4,400,000円・令和8年7月21日契約）：姫路市 公募型プロポーザルのページ（2026年7月22日更新）
// ・姫路市内で開かれた婚活イベント・出張登録会（2025年4月〜2026年11月）：ひょうご出会いサポートセンター イベント情報（中播磨）のフィード（2026-12-06 取得）と各イベントの掲載内容。
//   姫路市公式の「ひめ恋」「恋の馬車道」のイベントページは2026-12-06時点で削除されており（ページエラー）、センターの掲載で確認
// ・センターの登録手数料5,000円/年・会員3,351人（R7年度実績）・連絡先と営業時間：ひょうご出会いサポートセンター「はばタン会員TOP」、兵庫県「ひょうご出会いサポートセンター」。
//   姫路市内・中播磨地域の常設窓口の案内は確認できず（本文に記載）。「西播磨出会いサポートセンター」の名称は兵庫県西播磨県民局「“結婚っていいな！”西播磨縁結び事業」に配布先として記載があるのみ
// ・2019〜2025年の婚姻件数・離婚件数・出生数（姫路市・兵庫県）、2025年の婚姻件数・離婚件数（神戸市・尼崎市・姫路市・加古川市・高砂市・たつの市・相生市）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（28兵庫県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年）。減少率は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（姫路市・兵庫県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの姫路の店舗：/agency/ の3ページ（評点・口コミ数は掲載しない）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.himeji.lg.jp";
const COUPON_URL = `${CITY}/kurashi/0000031660.html`;
const COUPON_PRESS_URL = `${CITY}/shisei/0000033330.html`;
const TAPPLE_URL = `${CITY}/kurashi/0000030988.html`;
const HABATAN_HOJO_URL = `${CITY}/kurashi/0000025711.html`;
const KONKATSU_CAT_URL = `${CITY}/kurashi/category/2-4-9-2-0-0-0-0-0-0.html`;
const SHINSEIKATSU_URL = `${CITY}/kurashi/0000016350.html`;
const PLAN_URL = `${CITY}/kurashi/0000027873.html`;
const PLAN_PDF = `${CITY}/kurashi/cmsfiles/contents/0000027/27873/`;
const PLAN_SUPPORT_PDF = `${PLAN_PDF}marriage_support_planR8.pdf`;
const PLAN_HABATAN_PDF = `${PLAN_PDF}marriage_support_habatan_planR8.pdf`;
const PLAN_EVENT_PDF = `${PLAN_PDF}marriage_event_planR8.pdf`;
const PLAN_NEWLIFE_PDF = `${PLAN_PDF}marriage_newlife_planR8.pdf`;
const PROPOSAL_URL = `${CITY}/sangyo/0000033116.html`;
const HABATAN_TOP_URL = "https://habatan-hyogo.jp/pages/habatan_top";
const HABATAN_NAKAHARIMA_URL = "https://habatan-hyogo.jp/blogs/event/tagged/%E4%B8%AD%E6%92%AD%E7%A3%A8";
const PREF_DEAI_URL = "https://web.pref.hyogo.lg.jp/kk17/h27deai01.html";
const PREF_NISHIHARIMA_URL = "https://web.pref.hyogo.lg.jp/whk02/kekkon/index.html";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503620";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981484";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

const EV = "https://habatan-hyogo.jp/blogs/event/";
const ev = (slug: string) => `${EV}${encodeURIComponent(slug)}`;

// 姫路市の優待クーポンを使える結婚相談所（市の一覧・50音順。2026年12月6日確認）
const couponAgencies = [
  { name: "Ambitious姫路", place: "姫路市安田4丁目", item: "入会金、登録料" },
  { name: "オーネット 姫路店", place: "姫路市東延末1丁目（姫路NKビル10階）", item: "入会金、会員登録事務サービス提供等調整費" },
  { name: "結婚相談所ミライノ（サンマリエ姫路）", place: "姫路市豊沢町（あさひビル503）", item: "入会金、初期活動費用" },
  { name: "たかなしや", place: "姫路市飾磨区恵美酒", item: "入会金、登録料" },
  { name: "MarriageSalonプリムラ", place: "姫路市二階町", item: "入会金、登録料" },
  { name: "ムスベル 姫路店", place: "姫路市北条口2丁目（グラン姫路9階）", item: "入会金、初期費用" },
  { name: "ライフプランサポーターズ", place: "姫路市西今宿2丁目", item: "入会金" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（28兵庫県）から転記（各年・件数）
const trend = [
  { year: 2019, himeji: 2696, divorce: 980, birth: 4006, hyogo: 25109 },
  { year: 2020, himeji: 2361, divorce: 900, birth: 3881, hyogo: 21964 },
  { year: 2021, himeji: 2229, divorce: 940, birth: 3860, hyogo: 20938 },
  { year: 2022, himeji: 2268, divorce: 850, birth: 3564, hyogo: 20844 },
  { year: 2023, himeji: 2112, divorce: 846, birth: 3492, hyogo: 19629 },
  { year: 2024, himeji: 2264, divorce: 810, birth: 3264, hyogo: 19676 },
  { year: 2025, himeji: 2218, divorce: 844, birth: 3286, hyogo: 19734 },
];

// 同 2025年（播磨地域の主な市と神戸市・兵庫県）
const area2025 = [
  { area: "姫路市", marriage: 2218, divorce: 844 },
  { area: "加古川市", marriage: 986, divorce: 382 },
  { area: "高砂市", marriage: 314, divorce: 135 },
  { area: "たつの市", marriage: 170, divorce: 98 },
  { area: "相生市", marriage: 67, divorce: 28 },
  { area: "神戸市", marriage: 5562, divorce: 2149 },
  { area: "兵庫県", marriage: 19734, divorce: 7641 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", hM: "70.9%", hF: "58.1%", pM: "71.3%", pF: "62.7%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", hM: "46.3%", hF: "31.4%", pM: "44.5%", pF: "34.7%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", hM: "34.3%", hF: "21.8%", pM: "32.3%", pF: "23.8%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", hM: "28.8%", hF: "17.7%", pM: "27.2%", pF: "19.8%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", hM: "25.0%", hF: "16.1%", pM: "24.5%", pF: "17.5%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 姫路市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [9379, 6312, 5142];
const unmarriedFemale = [7067, 4121, 3260];

// ひょうご出会いサポートセンター イベント情報（中播磨）に掲載された、姫路市内で開かれた婚活イベント・出張登録会（2026-12-06 時点・いずれも終了）
const events = [
  {
    date: "2025年4月27日（日）・5月24日（土）",
    name: "ひょうご出会いサポートセンター 出張登録会",
    host: "ひょうご出会いサポートセンター",
    detail: "会場：姫路労働会館（姫路市北条一丁目）。はばタン会員の登録面談。参加無料",
    href: ev("姫路市-ひょうご出会いサポートセンター出張登録会-5-24-土"),
  },
  {
    date: "2025年9月21日（日）",
    name: "あつまれスイーツ好き♡アフタヌーンティ恋活",
    host: "佐用町企画防災課・夢こらぼ",
    detail: "会場：Café Rei（姫路市忍町）。24〜39歳くらい（佐用町・たつの市・宍粟市・上郡町の方を優先）・男女各12名・参加費3,300円",
    href: ev("市町イベント-佐用町9-21-日-のご案内"),
  },
  {
    date: "2025年10月18日（土）〜19日（日）",
    name: "恋するバス旅 Vol.1（1泊2日）",
    host: "姫路観光コンベンションビューロー",
    detail: "JR姫路駅南口集合。概ね20〜40歳・男女各15名・参加費8,000円（宿泊・食事代を含む）",
    href: ev("姫路市イベント-10-18-土-19-日-のご案内"),
  },
  {
    date: "2025年12月14日（日）",
    name: "恋するバス旅 Vol.2 歴史と美食の旅",
    host: "姫路観光コンベンションビューロー",
    detail: "書寫山圓教寺ほか。概ね20〜40歳・男女各15名・参加費5,000円",
    href: ev("恋するバス旅vol-2-12-14-日-姫路発-歴史と美食の旅のご案内"),
  },
  {
    date: "2026年2月8日（日）",
    name: "恋するバス旅 Vol.3 いちご狩り×神前式",
    host: "姫路観光コンベンションビューロー",
    detail: "播磨国総社 射楯兵主神社ほか。概ね20〜40歳・男女各15名・参加費5,000円",
    href: ev("ひめじ観光-出逢い支援イベント-恋するバス旅vol-３未来へのプロローグ-いちご狩り-神前式"),
  },
  {
    date: "2026年5月30日（土）",
    name: "ひょうご出会いサポートセンター 出張登録相談会",
    host: "ひょうご出会いサポートセンター",
    detail: "会場：姫路市地場産業センター（じばさんびる・JR姫路駅南口）。登録面談と婚活相談（1人最大40分）。参加無料",
    href: ev("姫路市-ひょうご出会いサポートセンター出張登録相談会-5-30-土"),
  },
  {
    date: "2026年7月25日（土）",
    name: "中播磨 恋の馬車道 in 望景亭",
    host: "姫路市・神河町・市川町",
    detail: "会場：姫路文学館 望景亭。おおむね25〜39歳（3市町に在住・在勤など）・男女各12名・参加無料",
    href: ev("姫路市イベント-7-25-土-のご案内"),
  },
  {
    date: "2026年9月5日（土）",
    name: "パフェde恋活",
    host: "佐用町企画防災課・夢こらぼ",
    detail: "会場：cafe Rei（姫路市忍町）。28〜43歳くらい（佐用町・たつの市・宍粟市・上郡町の方を優先）・男女各12名・参加費3,500円",
    href: ev("姫路市イベント-9-5-土-のご案内"),
  },
  {
    date: "2026年9月27日（日）",
    name: "ホテル de 婚活 2026 in 姫路",
    host: "兵庫県（ひょうご出会いサポートセンター）",
    detail: "会場：姫路キヤッスルグランヴィリオホテル。概ね20〜40歳・男女各50名程度・参加費1,500円",
    href: ev("兵庫県主催-ホテル-de-婚活-2026-in-姫路-9-27-日"),
  },
  {
    date: "2026年11月23日（月・祝）",
    name: "ひめ恋",
    host: "姫路市（こども総務課）",
    detail: "会場：ホテルモントレ姫路。市内在勤・在住の20〜39歳・男女各50名・参加費2,000円（企画・実施は日本旅行姫路支店とIBJ）",
    href: ev("姫路市イベント-11-23-月-祝-のご案内"),
  },
];

export const metadata: Metadata = {
  title: "姫路市の婚活支援｜市内の結婚相談所の入会費用を最大3万円助成、新婚補助は最大60万円【2026年度】",
  description:
    "姫路市の婚活支援を公式資料で整理しています。市内の結婚相談所の入会費用を最大3万円割り引く優待クーポン、はばタン会員登録料の補助、結婚新生活支援補助金（最大60万円）、市内の婚活イベント、婚姻件数の推移（2019年2,696件→2025年2,218件）と未婚率をまとめています。",
  alternates: { canonical: "/knowledge/himeji/" },
};

const faqs = [
  {
    q: "姫路市に市営の結婚相談所はありますか？",
    a: "2026年12月6日時点で、姫路市の公式サイトの「恋活・婚活サポート」に掲載されているのは、市内の結婚相談所の入会費用に使える優待クーポン、マッチングアプリ「タップル」の優待クーポン、ひょうご出会いサポートセンターの登録料補助の3件で、市が運営する結婚相談所の案内は確認できませんでした。姫路市は、民間の結婚相談所や県のセンターの利用費用を助成する形をとっており、このほか市主催の出会いイベント（2026年11月23日の「ひめ恋」など）を開いています。窓口はこども総務課（079-221-1521）です。",
  },
  {
    q: "姫路市の結婚相談所の優待クーポンはいくら割引されますか？",
    a: "市と契約した市内の結婚相談所の入会に係る費用に対し、最大30,000円の割引が適用されます。対象となる費用（入会金・登録料・初期費用など）は相談所ごとに異なり、月会費は対象外です。対象は姫路市に住民登録がある20歳以上39歳以下の独身の方で、申請は同一年度内に1回限りです。令和8年度の申請期間は2026年6月1日から2027年2月18日まで（予算の執行状況により短縮する場合あり）、クーポンの有効期限は2027年2月28日です。2026年12月6日時点の対象は7か所です。",
  },
  {
    q: "ひょうご出会いサポートセンターの登録料は姫路市が補助してくれますか？",
    a: "はい。はばタン会員の登録料・更新料（各5,000円）について、ひめじポイント5,000ポイント（1ポイント1円）が給付されます。対象は姫路市に住民登録がある20〜39歳の独身の方で、申請時点で本人のマイナンバーカードを持っていることが条件です。はばタン会員の登録日から6か月以内に、姫路市オンライン手続ポータルサイトから申請します。ポイントは現金ではなく、giftee Box Select の商品と交換する方式です。",
  },
  {
    q: "姫路市内に、ひょうご出会いサポートセンターの窓口はありますか？",
    a: "当サイトでは、2026年12月6日時点で、姫路市内や中播磨地域にセンターの常設の窓口があるという案内を確認できませんでした。センターの連絡先は電話（050-1790-2805）とメールで、入会後の登録面談はオンラインでも受けられます。姫路市内では出張登録会・相談会が開かれており、直近では2026年5月30日に姫路市地場産業センター（じばさんびる）で開催されました。今後の日程はセンターのイベント情報と公式LINEで案内されています。",
  },
  {
    q: "姫路市の結婚新生活支援補助金はいくらもらえますか？",
    a: "1世帯あたり最大30万円で、夫婦ともに婚姻日の年齢が29歳以下の場合は最大60万円です。令和8年度は、2026年1月1日から2027年3月31日までに婚姻届が受理され、夫婦ともに39歳以下、2025年の夫婦の合計所得が500万円未満であることなどが条件で、夫婦それぞれが支援プログラム（ライフデザイン支援講座など）を1つ受講する必要があります。申請期間は2026年6月1日から2027年3月31日までで、こども総務課への持参のみ受け付けています（郵送不可）。",
  },
  {
    q: "姫路市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、姫路市の婚姻件数は2019年の2,696件から2025年は2,218件となり、6年間で約17.7%減少しました（当サイト算出）。同じ期間の兵庫県全体の減少率は約21.4%で、姫路市の減り方は県全体より小さくなっています。2023年の2,112件を底に、2024年は2,264件、2025年は2,218件でした。",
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
  headline: "姫路市で婚活をする方へ：結婚相談所・マッチングアプリの優待クーポン、県センターの登録料補助、市内の婚活イベント、結婚新生活支援、婚姻件数と未婚率",
  description:
    "姫路市の恋活・婚活サポート（市内の結婚相談所の入会費用を最大3万円割り引く優待クーポン、タップルの優待クーポン、はばタン会員の登録料補助）、市内で開かれた婚活イベントと出張登録会、結婚新生活支援補助金、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/himeji/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "姫路市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/himeji/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeHimeji() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const himejiDrop = pct(first.himeji, last.himeji);
  const hyogoDrop = pct(first.hyogo, last.hyogo);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "姫路市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          姫路市で婚活をする方へ：結婚相談所・マッチングアプリの優待クーポン、県センターの登録料補助、市内の婚活イベント、結婚新生活支援、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月6日（姫路市の恋活・婚活サポート、結婚新生活支援補助金、地域少子化対策重点推進交付金事業の実施計画書、ひょうご出会いサポートセンターのイベント情報は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />姫路市の結婚支援の中心は、民間の結婚相談所・県のセンターの利用費用の助成と、新婚世帯への最大60万円の補助です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年12月6日時点で、<strong>姫路市が運営する結婚相談所の案内は確認できませんでした</strong>。代わりに市は、<strong>市内の結婚相談所7か所の入会費用を最大30,000円割り引く優待クーポン</strong>を、市内在住の<strong>20〜39歳</strong>の独身の方に交付しています（申請は2027年2月18日まで）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の<strong>ひょうご出会いサポートセンター</strong>のはばタン会員の登録料・更新料5,000円には、<strong>ひめじポイント5,000ポイント</strong>が給付されます。20〜39歳の独身男性には、マッチングアプリ「タップル」の3か月プランを自己負担なしで使える優待クーポンもあります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市内では、市主催の「ひめ恋」（2026年11月23日・男女各50名）や県主催の「ホテル de 婚活 2026 in 姫路」など、<strong>2025年4月以降に当サイトで確認できた婚活イベント・登録会は11回</strong>です。2026年12月6日時点で受付中の姫路市内のイベントは掲載されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>姫路市の婚姻件数は2019年の<strong>{first.himeji.toLocaleString("ja-JP")}件から2025年は{last.himeji.toLocaleString("ja-JP")}件</strong>（約{himejiDrop}%減）で、県全体（約{hyogoDrop}%減）より減り方は小さくなっています。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">姫路市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              姫路市では、こども未来局こども育成部こども総務課が恋活・婚活サポートと結婚新生活支援を担当しています。市の公式サイトと、市が案内している県のセンターの情報を、当サイトで2026年12月6日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用・助成額</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={COUPON_URL} {...ext}>市内の結婚相談所の優待クーポン</a><br />姫路市</td><td className={td}>市と契約した市内の結婚相談所の入会に係る費用に使える優待クーポンを交付</td><td className={td}>最大30,000円の割引（月会費は対象外）</td><td className={td}>市に住民登録がある20〜39歳の独身の方。年度内1回限り</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={TAPPLE_URL} {...ext}>マッチングアプリ「タップル」の優待クーポン</a><br />姫路市</td><td className={td}>シンプルプラン3ヶ月プラン（iOS/Android版）の会費に使える優待クーポンを交付</td><td className={td}>会費（10,500円から）の自己負担なし</td><td className={td}>市に住民登録がある20〜39歳の独身男性（女性は同プランの機能が無料のため対象外）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={HABATAN_HOJO_URL} {...ext}>はばタン会員の登録料の補助</a><br />姫路市</td><td className={td}><Link href="/knowledge/hyogo-deai/" className="text-[#A08447] underline">ひょうご出会いサポートセンター</Link>のはばタン会員の登録料・更新料を、ひめじポイントで給付</td><td className={td}>5,000ポイント（1ポイント1円）</td><td className={td}>市に住民登録がある20〜39歳の独身で、本人のマイナンバーカードを持っている方。登録日から6か月以内に申請</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市主催の出会いイベント<br />姫路市</td><td className={td}>2026年度は大規模交流イベント「ひめ恋」（11月23日）と、神河町・市川町との合同イベント（7月25日）を開催</td><td className={td}>ひめ恋は2,000円、合同イベントは無料</td><td className={td}>ひめ恋は市内在勤・在住の20〜39歳の独身の方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHINSEIKATSU_URL} {...ext}>結婚新生活支援補助金</a><br />姫路市</td><td className={td}>新婚世帯の住宅購入費・リフォーム費・家賃・転居費用等を補助</td><td className={td}>最大30万円（夫婦ともに29歳以下は最大60万円）</td><td className={td}>夫婦ともに39歳以下、合計所得500万円未満、支援プログラムの受講など</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市が2026年8月10日に公表した地域少子化対策重点推進交付金事業の計画案では、こども総務課の少子化対策担当が、若年層のライフプランニング推進事業、恋活・婚活サポート事業、若年層出会い支援事業、結婚新生活支援事業、妊産婦タクシー利用料金助成事業を行っていると記載されています。このうち妊産婦タクシーを除く4事業が国の交付金の対象となっています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KONKATSU_CAT_URL} {...ext}>姫路市「恋活・婚活サポート」</a>・<a href={COUPON_URL} {...ext}>「優待クーポンによる費用助成 姫路市内の結婚相談所」（2026年11月17日更新）</a>・<a href={TAPPLE_URL} {...ext}>「優待クーポンによる費用助成 マッチングアプリ『タップル』」（2026年11月17日更新）</a>・<a href={HABATAN_HOJO_URL} {...ext}>「はばタン会員の登録料の補助」（2026年4月1日更新）</a>・<a href={SHINSEIKATSU_URL} {...ext}>「姫路市結婚新生活支援補助金」（2026年4月22日更新）</a>・<a href={PLAN_URL} {...ext}>「地域少子化対策重点推進交付金事業の計画案公表」（2026年8月10日更新）</a>（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">市内の結婚相談所の優待クーポン（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              対象となる結婚相談所は、結婚相手紹介サービス業における適正事業者認証を付与された事業所を姫路市内に持つ事業者のうち、市と「姫路市結婚相談所利用料金助成事業」の契約を結んだ事業者が運営する市内の相談所です。市の一覧に掲載されている相談所と、クーポンの対象となる入会費用の項目は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚相談所（市の一覧・50音順）</th><th className={th}>所在地</th><th className={th}>クーポンの対象となる入会費用</th></tr></thead>
                <tbody>
                  {couponAgencies.map((a) => (
                    <tr key={a.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{a.name}</td><td className={td}>{a.place}</td><td className={td}>{a.item}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（令和8年度）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>割引額</td><td className={td}>入会に係る費用に対し最大30,000円。市の適用例では、入会金25,000円・初期費用50,000円なら30,000円、入会金10,000円・初期費用10,000円なら20,000円の割引</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象者（申請時点）</td><td className={td}>姫路市の住民基本台帳に登録されている／20歳以上39歳以下の独身／市税の滞納がない／暴力団員でない。既に入会している方は使用不可</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間・方法</td><td className={td}>2026年6月1日午前9時〜2027年2月18日（予定。予算の執行状況により短縮の場合あり）。姫路市オンライン手続ポータルサイトから申請し、本人確認書類が必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>受取・使用</td><td className={td}>審査結果は1週間程度でメールで届く。入会手続きの際に、相談所の窓口でクーポンのメールを提示。有効期限は2027年2月28日</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>こども総務課（市役所本庁舎2階）079-221-1521</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の実施計画書では、この事業（マッチングアプリと結婚相談所の優待クーポン）は令和7年度に始まり、令和8年度の利用者の目標は264人とされています。前年度の課題として「申請数が伸び悩んでいる」ことが挙げられ、対策として申請開始時期を早めたと記載されています。入会金・初期費用の高い相談所ほど割引額が上限の30,000円に近づくため、入会前に各相談所でクーポン適用後の金額を確認するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={COUPON_URL} {...ext}>姫路市「優待クーポンによる費用助成 姫路市内の結婚相談所」（2026年11月17日更新）</a>・<a href={COUPON_PRESS_URL} {...ext}>記者発表「姫路市内の結婚相談所入会に係る費用助成について（令和8年度）」（2026年5月25日）</a>・<a href={PLAN_SUPPORT_PDF} {...ext}>実施計画書「恋活・婚活サポート事業」（PDF）</a>（いずれも2026年12月6日確認）。所在地は市の一覧の住所を当サイトで町名まで表記したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ひょうご出会いサポートセンターの登録料補助と姫路市内での出張登録会</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              ひょうご出会いサポートセンターは、兵庫県が設置している結婚支援の窓口です。はばタン会員の登録手数料は年5,000円で、お見合い・成婚の際の費用はかかりません。センターの公表値では、令和7年度実績のはばタン会員登録者は3,351人（男性1,920人・女性1,431人）です。料金・入会条件・活動の流れは、当サイトの<Link href="/knowledge/hyogo-deai/" className="text-[#A08447] underline">ひょうご出会いサポートセンターの解説</Link>で整理しています。
            </p>
            <p>
              姫路市は、20〜39歳の市民がはばタン会員に登録・更新した場合、登録料と同額のひめじポイント5,000ポイントを給付しています。申請は姫路市オンライン手続ポータルサイトの「婚活サポート（はばタン：ひめじポイント申請）」から行い、マイナンバーカードと、はばタン会員の「会員証」画面の写しが必要です。審査後に届くURLから、giftee Box Select の商品（1ポイント＝1円分）に交換します。市の実施計画書では、この補助は令和4年度に始まり、令和6年度の利用実績は17人、令和8年度の目標は24人で、「補助申請件数が少ない」ことが課題とされています。
            </p>
            <p>
              当サイトでは、2026年12月6日時点で、姫路市内や中播磨地域にセンターの常設の窓口があるという案内を確認できませんでした（センターのイベント情報では、姫路市は「中播磨」の地域に分類されています）。兵庫県西播磨県民局のページには配布先として「西播磨出会いサポートセンター」の名称がありますが、所在地や利用方法の記載はありません。センターの連絡先は電話（050-1790-2805）とメールで、営業時間は月曜・木曜・金曜が12時30分〜19時30分、土曜・日曜が10時〜17時です（火曜・水曜・祝日・年末年始は休み）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>会場</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2025年4月27日（日・終了）</td><td className={td}>姫路労働会館 第3会議室（JR姫路駅から徒歩約10分）</td><td className={td}>出張登録会（無料）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2025年5月24日（土・終了）</td><td className={td}>姫路労働会館 第3会議室</td><td className={td}>出張登録会（無料）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年5月30日（土・終了）</td><td className={td}>姫路市地場産業センター（じばさんびる）404号室（JR姫路駅南口すぐ）</td><td className={td}>出張登録相談会（無料）。登録面談と、会員の活動の振り返りなどの相談（1人最大40分）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              出張登録会では、はばタン会員の登録に必須の登録面談を受けられます。2026年12月6日時点で、センターのイベント情報に今後の姫路市内の出張登録会は掲載されていません。今後の日程は、センターのイベント情報と公式LINEで案内されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HABATAN_HOJO_URL} {...ext}>姫路市「はばタン会員の登録料の補助」（2026年4月1日更新）</a>・<a href={PLAN_HABATAN_PDF} {...ext}>実施計画書「恋活・婚活サポート事業（ひょうご出会いサポートセンター登録料補助）」（PDF）</a>・<a href={HABATAN_TOP_URL} {...ext}>ひょうご出会いサポートセンター「はばタン会員TOP」</a>・<a href={HABATAN_NAKAHARIMA_URL} {...ext}>イベント情報（中播磨）</a>と各イベントのページ・<a href={PREF_DEAI_URL} {...ext}>兵庫県「ひょうご出会いサポートセンター」</a>・<a href={PREF_NISHIHARIMA_URL} {...ext}>兵庫県西播磨県民局「“結婚っていいな！”西播磨縁結び事業」</a>（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">姫路市内で開かれた婚活イベント・登録会（2025年4月〜2026年11月・当サイト集計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              ひょうご出会いサポートセンターのイベント情報（中播磨）に掲載されたもののうち、姫路市内を会場（集合場所）とする婚活イベントと出張登録会を、当サイトで1件ずつ確認して整理しました。2025年4月以降は11回（同じ会場の2回の出張登録会は1行にまとめています）で、いずれも終了しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>名称</th><th className={th}>主催</th><th className={th}>会場・対象・定員・参加費</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.date + e.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}</td>
                      <td className={td}><a href={e.href} {...ext}>{e.name}</a></td>
                      <td className={td}>{e.host}</td>
                      <td className={td}>{e.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              市が主催した「ひめ恋」は、市の若年層出会い支援事業（令和8年度の新規事業）として開かれた大規模交流イベントです。市の実施計画書では、職場などで出会いの機会が少ない市内在勤・在住の20〜39歳の独身者を対象に男女各50名・年1回の開催を予定し、連絡先を交換できた参加者の割合85%を目標としています。企画・運営は公募型プロポーザルで日本旅行姫路支店が受託し、契約額は4,400,000円（税込）です。参加者数やカップルの成立数は、2026年12月6日時点で公式サイトに掲載されていませんでした。
            </p>
            <p>
              このほか、姫路観光コンベンションビューローが「恋するバス旅」をJR姫路駅南口発着で3回、佐用町がJR姫路駅近くのカフェを会場とするイベントを2回開いています。佐用町のイベントは佐用町・たつの市・宍粟市・上郡町の方を優先する条件があるため、申込み前に対象地域を確認するのが目安です。なお、姫路市公式サイトの「ひめ恋」と「恋の馬車道」のイベントページは2026年12月6日時点で公開が終了しており、内容はセンターの掲載で確認しました。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HABATAN_NAKAHARIMA_URL} {...ext}>ひょうご出会いサポートセンター イベント情報（中播磨）</a>と上表の各ページ・<a href={PLAN_EVENT_PDF} {...ext}>姫路市 実施計画書「若年層出会い支援事業」（PDF）</a>・<a href={PROPOSAL_URL} {...ext}>「ひめじ出会い支援大規模交流イベント企画・運営業務委託に係る公募型プロポーザル」（2026年7月22日更新）</a>（いずれも2026年12月6日確認）。回数は当サイトが掲載ページから数えたもので、センターに掲載されていない催しは含まれません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">姫路市結婚新生活支援補助金（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（令和8年度）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象世帯（主な要件）</td><td className={td}>2026年1月1日〜2027年3月31日に婚姻届が受理／夫婦ともに婚姻日の年齢が39歳以下／2025年の夫婦の合計所得が500万円未満（貸与型奨学金の返済額は控除可）／夫婦の双方または一方が対象住居に住民登録／申請日から2年以上姫路市に住む意思／過去に結婚新生活支援補助金を受けていない、など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>支援プログラム（夫婦それぞれ1つ）</td><td className={td}>ライフデザイン支援講座（対面）、プレコンセプションケアに関する講座（動画または対面）、共家事・共育て講座（動画）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>2026年1月1日〜2027年3月31日に支払った住居費用（購入費・リフォーム費用・賃料等。家賃・共益費は3か月分が上限）と、運送業者に支払った転居費用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助の上限</td><td className={td}>1世帯あたり最大30万円。夫婦ともに29歳以下は最大60万円（費用の合計額が上限で、一律の支給ではない）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間・方法</td><td className={td}>2026年6月1日〜2027年3月31日（土日祝・年末年始を除く）。こども総務課（市役所本庁舎2階）へ持参（郵送不可）。来庁予約が可能</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>併用</td><td className={td}>対象経費に他の補助金等を受けていないこと。みらいエコ住宅2026事業とは併用不可</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の補助額の例では、夫24歳・妻22歳で住居費用125,900円・転居費用72,000円の場合は197,000円、夫31歳・妻29歳で合計337,700円の場合は上限の300,000円です。市は、申請期限が近づく2〜3月頃は窓口が大変込み合うとして、時間に余裕をもった申請と、提出前の書類の事前チェックを勧めています。
            </p>
            <p>
              市の実施計画書では、この事業は令和3年度に始まり、令和8年度の新規申請見込みを331世帯（うち夫婦ともに29歳以下257世帯）としています。令和6年度の実績は282件で、支給見込世帯数に対する支給実績の割合は94.9%でした。令和7年度は12月までの実績が94世帯、年度全体の見込みは366世帯で、申請は年度末に集中する傾向がうかがえます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>姫路市「姫路市結婚新生活支援補助金」（2026年4月22日更新）</a>・<a href={PLAN_NEWLIFE_PDF} {...ext}>実施計画書「姫路市結婚新生活支援事業」（PDF）</a>（いずれも2026年12月6日確認）。令和8年度の予算の残りは確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">姫路市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、姫路市の婚姻件数・離婚件数・出生数と、兵庫県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>姫路市 婚姻件数</th><th className={th}>姫路市 離婚件数</th><th className={th}>姫路市 出生数</th><th className={th}>兵庫県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.himeji.toLocaleString("ja-JP")}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.hyogo.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              姫路市の婚姻件数は6年間で{(first.himeji - last.himeji).toLocaleString("ja-JP")}件、約{himejiDrop}%減少しましたが、兵庫県全体の減少率（約{hyogoDrop}%）よりは小さくなっています（当サイト算出）。2023年の2,112件から2024年は2,264件に増え、2025年は2,218件でした。2025年の{last.himeji.toLocaleString("ja-JP")}件は、1か月あたり約{(last.himeji / 12).toFixed(0)}件に相当します。市の実施計画書に記載された婚姻件数2,112件（令和5年）は、人口動態統計の2023年の値と一致しています。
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
              2025年の姫路市の婚姻件数は兵庫県全体の約{((last.himeji / last.hyogo) * 100).toFixed(1)}%で、県内の市では神戸市（5,562件）・尼崎市（2,546件）に次ぐ規模です（当サイト算出）。婚姻件数は年齢構成などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（28兵庫県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表・<a href={PLAN_NEWLIFE_PDF} {...ext}>姫路市 実施計画書（PDF）</a>（いずれも2026年12月6日確認）。減少率・割合・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">姫路市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>姫路市 男性</th><th className={th}>姫路市 女性</th><th className={th}>兵庫県 男性</th><th className={th}>兵庫県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.hM}</td><td className={td}>{c.hF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。姫路市の女性の未婚率はどの年代でも兵庫県・全国を下回り、たとえば30〜34歳は31.4%（兵庫県34.7%・全国35.2%）です。男性は30〜49歳で兵庫県をやや上回り、30〜34歳は46.3%（兵庫県44.5%・全国47.4%）でした。
            </p>
            <p>
              未婚者の人数で見ると、姫路市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。市内の未婚者だけでは男性の比率が高いため、男性の方は、市内のイベントに加えて、県内全域の会員から相手を探せる県のセンターや、オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月6日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/hyogo-deai/" className="text-[#A08447] underline">ひょうご出会いサポートセンター（はばタン会員）</Link>・姫路市民で20〜39歳</td><td className={td}>5,000円/年。同額のひめじポイントが給付される</td><td className={td}>会員自身の検索・AIによる紹介</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>同・40歳以上の姫路市民</td><td className={td}>5,000円/年（自己負担）</td><td className={td}>同上</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市内の婚活イベント（2025年4月以降の掲載分）</td><td className={td}>1回あたり無料〜8,000円（宿泊付きのバス旅を含む）</td><td className={td}>イベントでのマッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市内の結婚相談所（優待クーポン対象の7か所）・20〜39歳</td><td className={td}>入会に係る費用から最大30,000円を割引。月会費・成婚料などは各相談所の規定による</td><td className={td}>各相談所の規定による</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、県のセンターと市内のイベントが選択肢になります。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所が選択肢で、20〜39歳の姫路市民は市内の対象相談所で入会費用の割引を受けられます。クーポンは年度内1回限りのため、複数の相談所の説明を聞いてから申請するのが目安です。
            </p>
            <p>
              当サイトのデータベースに掲載している姫路の店舗は、<Link href="/agency/結婚相談所オーネット-姫路店-598c/" className="underline">オーネット 姫路店</Link>・<Link href="/agency/結婚相談所ツヴァイ-姫路店-86a6/" className="underline">ツヴァイ 姫路店</Link>・<Link href="/agency/結婚相談所ムスベル-姫路店-5a2c/" className="underline">ムスベル 姫路店</Link>の3店舗です。このうちオーネット 姫路店とムスベル 姫路店は、2026年12月6日時点で市の優待クーポンの対象一覧に掲載されています（ツヴァイ 姫路店は掲載されていません）。神戸・兵庫の結婚相談所は<Link href="/area/kobe/" className="underline">神戸・兵庫の結婚相談所</Link>で探すことができます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用とイベントの参加費は、各公式サイトとセンターのイベント情報で2026年12月6日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/iwate/" className={pill}>岩手県の婚活支援（i-サポ）</Link>
            <Link href="/knowledge/sendai/" className={pill}>仙台の婚活支援（みやマリ！・仙台市）</Link>
            <Link href="/knowledge/ehime/" className={pill}>愛媛県の婚活支援（えひめ結婚支援センター）</Link>
            <Link href="/knowledge/kanazawa/" className={pill}>金沢市の婚活支援</Link>
            <Link href="/knowledge/hyogo-deai/" className={pill}>ひょうご出会いサポートセンター（兵庫県）</Link>
            <Link href="/review/mirayu/" className={pill}>みらいゆ結婚相談所（姫路市）の口コミ・料金</Link>
            <Link href="/area/kobe/" className={pill}>神戸・兵庫の結婚相談所</Link>
            <Link href="/knowledge/kakogawa/" className={pill}>加古川市の婚活（婚活支援補助金）</Link>
            <Link href="/knowledge/shiso/" className={pill}>宍粟市の婚活支援</Link>
            <Link href="/knowledge/miki/" className={pill}>三木市の婚活（みきで愛サポートセンター）</Link>
            <Link href="/knowledge/toyooka/" className={pill}>豊岡市の婚活（omiai事業・Hapimari）</Link>
            <Link href="/knowledge/ono/" className={pill}>小野市の結婚相談所と婚活支援</Link>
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

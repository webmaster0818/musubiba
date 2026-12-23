import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-24 確認。curl・headless で取得した公式ページ・PDF・CSV・xlsx）。
// ■ 稼働状況
// ・岩手：i-サポ「【重要】マッチングシステムの利用停止について」（2026年12月15日。12月9日付の告知＋12月15日追記）：システムの不具合で会員向けシステムが利用できない・停止は長期化する見込み・復旧時期は確認でき次第案内。公式サイトは www.ikiiki-iwate.jp（旧 .com から転送）
// ・山形：やまがたハッピーサポートセンター「『Aiナビやまがた』のシステム停止及び停止期間中の対応について」（2026年12月21日・PDF 2点）：予防的措置で停止・不正アクセスや情報漏えいは未確認・再開時期未定で長期化の見込み。停止開始日の記載なし
// ・青森・宮城・秋田・福島：公式サイトに停止の告知なし。会員ページ（mypage-*.parms-net.jp）のログイン画面の表示を確認
// ■ 登録料・条件
// ・青森：adsc.jp「AI（あい）であう」・トップ・「市町村による登録料の補助について」 ／ ・岩手：i-サポ「入会案内」「よくある質問」「入会登録料の補助実施市町村のお知らせ」
// ・宮城：みやマリ！「初めてご利用になる方へ」「よくあるご質問」「登録料助成実施市町村一覧」 ／ ・秋田：あきまっち「入会のご案内」「よくある質問」「市町村との連携」
// ・山形：「料金改定のお知らせ」（PDF・令和8年9月15日から）「よくあるご質問」「市町村結婚支援担当窓口」（登録料の補助の記載がある21市町村は当サイトが数えた値）
// ・福島：はぴ福なび「利用規約および誓約」「39歳以下の方 登録料無料」（2026年4月1日）「よくある質問」「利用方法」「登録料 助成制度実施市町村」
// ■ 県をまたぐ事業：登米市「4市町による取り組み」（2026年12月7日更新）、一関市「4市町合同婚活事業 活動報告」、一関市「i‐サポおよびみやマリの入会登録料を助成します」
// ■ 未婚率：総務省「令和7年国勢調査（不詳補完値）」第4-3表（statInfId=000040506666・2026-09-29公開）。国籍総数・未婚÷総数（census_tohoku.csv・ratio_tohoku.csv）
// ■ 婚姻件数：厚生労働省「令和7年 人口動態統計（確定数）」上巻 第9.1表（000040503694・fileKind=1）（vital_tohoku.csv）
// ■ IBJ加盟相談所：県別ページの相談所数（7・10・47・7・12・24件）と全107相談所ページの料金プラン（ibj_plans.csv 全260プラン → ibj_shop_summary.csv）。
//   代表プラン＝条件のないプランのうち1年総額が最も低いもの（type A）。年齢別しかない所は30代が入れるプラン（B）、男女別は男性の額（C）、対象別しかない所は掲載プランの最安（D）
//   公式サイトと照合した28件のうち21件一致。税込表記のある4件（69268・92508・99761・82616）は公式の額を採用、税の表記がない3件（11364・26995・12718）はIBJの額のまま相違を本文に記載
// ■ 民間の当サイト実査値：/knowledge/cost/（22社・125,400〜807,400円・中央値399,200円）
// ※ASPの計測リンクは使用・確認していない。

const CHECKED = "2026年12月24日";
const ESTAT = "https://www.e-stat.go.jp/stat-search/file-download?";
const CENSUS_URL = `${ESTAT}statInfId=000040506666&fileKind=0`;
const VITAL_URL = `${ESTAT}statInfId=000040503694&fileKind=1`;
const AO = "https://adsc.jp";
const IW = "https://www.ikiiki-iwate.jp";
const MI = "https://miya-mari.net";
const AK = "https://www.sukoyaka-akita.com";
const YA = "https://www.dsc-yamagata.jp";
const FU = "https://hapifukunavi.jp";
const IW_STOP_URL = `${IW}/7516`;
const YA_STOP_URL = `${YA}/2026/12/21/1221/`;
const YA_STOP_PDF = `${YA}/wp-content/uploads/2026/12/1221teisi.pdf`;
const YA_TAIOU_PDF = `${YA}/wp-content/uploads/2026/12/1221taiou.pdf`;
const YA_FEE_PDF = `${YA}/wp-content/uploads/2026/07/71fca8a24898b1ed2109637596dea5d0.pdf`;
const FU_FREE_URL = `${FU}/news/detail.html?no=340`;
const TOME_URL = "https://www.city.tome.miyagi.jp/shiminkyodo/shisejoho/machizukuri/sinotorikumi-top/konkatsujigyou/4shimachi.html";
const ICHI_REPORT_URL = "https://www.city.ichinoseki.iwate.jp/archive/contents-124893";
const ICHI_JOSEI_URL = "https://www.city.ichinoseki.iwate.jp/archive/contents-144387";
const IBJ = "https://www.ibjapan.com/area";

type PrefKey = "青森県" | "岩手県" | "宮城県" | "秋田県" | "山形県" | "福島県";
const PREFS: PrefKey[] = ["青森県", "岩手県", "宮城県", "秋田県", "山形県", "福島県"];
const SLUG: Record<PrefKey, string> = { 青森県: "aomori", 岩手県: "iwate", 宮城県: "miyagi", 秋田県: "akita", 山形県: "yamagata", 福島県: "fukushima" };

// 6県のセンターの稼働状況（2026年12月24日確認）
const centers = [
  { pref: "岩手県", center: "“いきいき岩手”結婚サポートセンター（i-サポ）", state: "会員向けシステムを停止中", detail: "2026年12月9日付の告知で、システムの不具合により会員向けシステムを利用できないと案内しています。12月15日の追記では、停止は長期化する見込みで、復旧時期は確認でき次第知らせるとしています。", tel: "019-601-9955（盛岡）", url: IW_STOP_URL },
  { pref: "山形県", center: "やまがたハッピーサポートセンター（Aiナビやまがた）", state: "システムを停止中", detail: "2026年12月21日の告知によると、保守管理事業者が受託する他自治体のシステムで情報漏えいが確認されたことを受けた予防的な措置です。Aiナビやまがたへの不正アクセスや情報漏えいは確認されておらず、再開時期は未定で、長期化が見込まれるとしています。", tel: "023-687-1972（山形）", url: YA_STOP_URL },
  { pref: "青森県", center: "あおもり出会いサポートセンター（AI（あい）であう）", state: "停止の告知なし", detail: "登録の受付と会員ページのログイン画面を表示しています。2026年10月23日からの緊急メンテナンスについては、10月28日に調査結果を公表しています。", tel: "017-721-1250", url: `${AO}/` },
  { pref: "宮城県", center: "みやぎ結婚支援センター（みやマリ！）", state: "停止の告知なし", detail: "入会の受付と会員ページのログイン画面を表示しています。2027年1月16日に角田市、1月24日に亘理町で出張登録会を予定しています。", tel: "022-797-3083", url: `${MI}/` },
  { pref: "秋田県", center: "あきた結婚支援センター（あきまっち）", state: "停止の告知なし", detail: "仮登録の受付と会員ページのログイン画面を表示しています。", tel: "0800-800-0413", url: `${AK}/` },
  { pref: "福島県", center: "ふくしま結婚・子育て応援センター（はぴ福なび）", state: "停止の告知なし", detail: "新規登録の受付と会員ページのログイン画面を表示しています。2026年10月22日からの緊急メンテナンスは10月23日に終了しています。", tel: "0243-24-9663", url: `${FU}/hapifuku/` },
];

const fees = [
  { pref: "青森県", fee: "10,000円（弘前市と県外にお住まいの方は12,000円）", term: "登録月の2年後の同月末まで", meet: "お見合い料・月額費用・成婚料なし", age: "18歳以上", url: `${AO}/aideau/` },
  { pref: "岩手県", fee: "10,000円", term: "登録日から2年間", meet: "登録料以外の費用なし", age: "20歳以上", url: `${IW}/information` },
  { pref: "宮城県", fee: "11,000円（入会面談の時点で20歳代は5,500円）", term: "2年間", meet: "月会費・紹介料・成婚料なし", age: "登録時20〜49歳", url: `${MI}/guide/` },
  { pref: "秋田県", fee: "10,000円（県内の全市町村が全額を助成）", term: "2年間", meet: "登録料以外の費用なし", age: "20歳以上", url: `${AK}/about/` },
  { pref: "山形県", fee: "1年会員5,000円（継続更新は3,000円）、2年会員7,000円", term: "1年間または2年間", meet: "料金の資料に登録料以外の記載なし", age: "18歳以上", url: YA_FEE_PDF },
  { pref: "福島県", fee: "10,000円（申込時39歳以下で県内在住の方は無料）", term: "申込月の2年後の同月末まで", meet: "お見合い料・月会費・成婚料なし", age: "20歳以上", url: `${FU}/hapifuku/kiyaku.html` },
];

const subsidies = [
  { pref: "青森県", n: "10市町村", body: "深浦町・三戸町・横浜町・平内町・新郷村は全額（上限10,000円）、八戸市・平川市・十和田市・七戸町・東北町は2分の1（上限5,000円）です。", url: `${AO}/aideau_hojo_2025/` },
  { pref: "岩手県", n: "30市町村", body: "一覧に掲載がないのは盛岡市・北上市・紫波町の3市町です（当サイトで照合）。助成額は市町村により異なります。", url: `${IW}/737` },
  { pref: "宮城県", n: "20市町", body: "気仙沼市・角田市・栗原市・丸森町・山元町・大郷町・色麻町・美里町は全額です。仙台市の掲載はありません。", url: `${MI}/support_town/` },
  { pref: "秋田県", n: "25市町村（全市町村）", body: "全額の助成で、手続きはセンターへの同意書の提出などで行えます。条件は市町村により異なります。", url: `${AK}/supporter/municipality/` },
  { pref: "山形県", n: "21市町村", body: "市町村の取組み概要に登録料の補助・助成の記載がある数です（当サイトで集計、令和8年4月1日現在の掲載内容）。", url: `${YA}/madoguchi/` },
  { pref: "福島県", n: "13市町村", body: "39歳以下は県全体で無料のため、須賀川市・石川町・南相馬市などは40歳以上を助成の対象としています。", url: `${FU}/hapifuku/seido.html` },
];

const members = [
  { pref: "青森県", n: "利用登録者800人（男性537人・女性263人）", m: "成婚退会165人", at: "2026年12月1日現在", url: `${AO}/` },
  { pref: "岩手県", n: "会員数5,104名（累計）", m: "会員同士の成婚205組", at: "2026年11月30日現在", url: `${IW}/` },
  { pref: "宮城県", n: "会員数1,273名", m: "成婚退会267組（2021年11月から）", at: "2026年11月30日現在", url: `${MI}/` },
  { pref: "秋田県", n: "会員数858人", m: "成婚報告者2,150人（平成23年からの累計）", at: "2026年11月末現在", url: `${AK}/` },
  { pref: "山形県", n: "会員登録者663人", m: "成婚477組（報告任意・累計）", at: "2026年11月末現在", url: `${YA}/` },
  { pref: "福島県", n: "会員数1,701人", m: "成婚数はトップページに記載なし（交際人数4,812人）", at: "2026年9月末現在", url: `${FU}/hapifuku/` },
];

const outside = [
  { pref: "青森県", cond: "結婚後に青森県内に住むことを考えている方", extra: "登録料は12,000円", url: `${AO}/aideau/` },
  { pref: "岩手県", cond: "県内に勤務している方、または結婚後にお相手と岩手県に居住できる方", extra: "面談はオンラインも選択可", url: `${IW}/information` },
  { pref: "宮城県", cond: "県内に勤務している方、または近い将来宮城県に移住を考えている方", extra: "センター主催イベントは居住地の制限なし", url: `${MI}/faq/` },
  { pref: "秋田県", cond: "県内に勤務している方、または将来秋田県に移住を考えている方", extra: "登録の手続きはオンライン可。助成は住民登録のある市町村が行う制度", url: `${AK}/about/` },
  { pref: "山形県", cond: "山形県での結婚を望み、将来的な移住などを考えている方", extra: "転勤の予定や移住相談の有無などの確認あり", url: `${YA}/faq/` },
  { pref: "福島県", cond: "近い将来福島県に移住を考えている方", extra: "39歳以下の無料は県内在住者が対象。県外在住の場合、お見合いは福島県内で実施", url: `${FU}/hapifuku/howto.html` },
];

// 令和7年国勢調査 不詳補完値 第4-3表（未婚÷総数、%）
const unmarried = [
  { pref: "青森県", m: [76.2, 57.6, 46.9, 59.2], f: [65.0, 41.6, 31.0, 44.2], mN: 43520, fN: 29795 },
  { pref: "岩手県", m: [75.6, 54.6, 44.9, 57.3], f: [64.7, 40.0, 28.5, 42.7], mN: 43668, fN: 29415 },
  { pref: "宮城県", m: [76.9, 54.6, 42.4, 57.4], f: [69.2, 42.9, 30.8, 46.9], mN: 100232, fN: 79182 },
  { pref: "秋田県", m: [76.6, 57.4, 46.5, 58.8], f: [66.5, 42.1, 30.6, 44.5], mN: 30826, fN: 21467 },
  { pref: "山形県", m: [74.7, 54.9, 41.8, 55.9], f: [64.6, 38.9, 26.6, 41.5], mN: 37427, fN: 25468 },
  { pref: "福島県", m: [75.9, 56.2, 44.2, 57.7], f: [64.0, 39.3, 27.6, 42.1], mN: 72628, fN: 47599 },
  { pref: "全国", m: [77.1, 53.8, 41.7, 57.4], f: [68.9, 41.9, 29.7, 46.7], mN: 5758559, fN: 4466917 },
];

// 人口動態統計 確定数 上巻 第9.1表
const marriages = [
  { pref: "青森県", y2019: 4601, y2024: 3313, y2025: 3135 },
  { pref: "岩手県", y2019: 4489, y2024: 3284, y2025: 3234 },
  { pref: "宮城県", y2019: 10073, y2024: 8157, y2025: 8116 },
  { pref: "秋田県", y2019: 3161, y2024: 2247, y2025: 2240 },
  { pref: "山形県", y2019: 4014, y2024: 2946, y2025: 2906 },
  { pref: "福島県", y2019: 7510, y2024: 5495, y2025: 5484 },
];
const NATIONAL = { y2019: 599007, y2024: 485092, y2025: 489158 };
const tohoku = {
  y2019: marriages.reduce((s, m) => s + m.y2019, 0),
  y2024: marriages.reduce((s, m) => s + m.y2024, 0),
  y2025: marriages.reduce((s, m) => s + m.y2025, 0),
};
const TOHOKU_M = unmarried.filter((u) => u.pref !== "全国").reduce((s, u) => s + u.mN, 0);
const TOHOKU_F = unmarried.filter((u) => u.pref !== "全国").reduce((s, u) => s + u.fN, 0);

// IBJ加盟相談所の代表プラン（2026年12月24日取得。税込）。type: A 条件なし／B 30代が入れるプラン／C 男性の額／D 対象別のみ
const shops: { pref: PrefKey; id: string; name: string; city: string; plan: string; init: number; month: number; fee: number; type: string }[] = [
  { pref: "青森県", id: "62856", name: "ササエール結婚相談所", city: "弘前市", plan: "プレミアムコース", init: 66000, month: 3300, fee: 220000, type: "A" },
  { pref: "青森県", id: "15371", name: "ハレの日工房", city: "青森市", plan: "スタンダードプラン", init: 99000, month: 8800, fee: 150000, type: "A" },
  { pref: "青森県", id: "09156", name: "Harvestマリアージュ青森", city: "青森市", plan: "マイペースプラン", init: 88000, month: 6600, fee: 198000, type: "A" },
  { pref: "青森県", id: "72682", name: "marry marry aomori branch", city: "青森市", plan: "ライトプラン", init: 66000, month: 7700, fee: 220000, type: "A" },
  { pref: "青森県", id: "17176", name: "マリッジサロンKOTOBUKI", city: "八戸市", plan: "サファイアプラン", init: 110000, month: 8800, fee: 220000, type: "C" },
  { pref: "青森県", id: "99129", name: "Fun Life", city: "八戸市", plan: "マリッジサポートプラン", init: 110000, month: 11000, fee: 220000, type: "A" },
  { pref: "青森県", id: "56697", name: "Prema Bliss（プレマブリス）", city: "八戸市", plan: "スマートブリスコース", init: 122000, month: 11000, fee: 253000, type: "A" },
  { pref: "岩手県", id: "27562", name: "縁談処 四葉", city: "北上市", plan: "男性プラン", init: 66000, month: 6600, fee: 132000, type: "C" },
  { pref: "岩手県", id: "12439", name: "イワラブ婚 Be Happy", city: "盛岡市", plan: "スタンダードプラン", init: 55000, month: 5500, fee: 220000, type: "A" },
  { pref: "岩手県", id: "77674", name: "結婚相談所 Nana iro葉", city: "盛岡市", plan: "マイペースプラン", init: 60000, month: 6000, fee: 220000, type: "A" },
  { pref: "岩手県", id: "24702", name: "縁活相談所en", city: "盛岡市", plan: "30代プラン", init: 99000, month: 9900, fee: 220000, type: "B" },
  { pref: "岩手県", id: "59402", name: "岩手の結婚相談所まごころ", city: "盛岡市", plan: "20代・30代応援プラン", init: 100000, month: 10000, fee: 220000, type: "B" },
  { pref: "岩手県", id: "78390", name: "べスポジ", city: "盛岡市", plan: "べスポジプラン", init: 88000, month: 13200, fee: 253000, type: "A" },
  { pref: "岩手県", id: "91739", name: "良縁紹介所", city: "八幡平市", plan: "通常", init: 165000, month: 11000, fee: 220000, type: "A" },
  { pref: "岩手県", id: "24523", name: "しあまりえ", city: "盛岡市", plan: "39歳までプラン", init: 154000, month: 15400, fee: 220000, type: "B" },
  { pref: "岩手県", id: "27986", name: "ツヴァイ盛岡店", city: "盛岡市", plan: "IBJプラン", init: 129800, month: 18700, fee: 220000, type: "A" },
  { pref: "岩手県", id: "80204", name: "オーネット盛岡店", city: "盛岡市", plan: "スタンダードプラン", init: 129800, month: 20790, fee: 220000, type: "A" },
  { pref: "宮城県", id: "92508", name: "マリッジコネクト", city: "仙台市", plan: "通常プラン（公式）", init: 55000, month: 11000, fee: 143000, type: "A" },
  { pref: "宮城県", id: "11364", name: "ヨル", city: "仙台市", plan: "シンプルプラン", init: 30000, month: 8900, fee: 220000, type: "A" },
  { pref: "宮城県", id: "84471", name: "鈴木恵美相談室", city: "仙台市", plan: "スタンダードコース", init: 77000, month: 5000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "34778", name: "Aster Marriage", city: "仙台市", plan: "カジュアルコース", init: 77000, month: 5500, fee: 220000, type: "A" },
  { pref: "宮城県", id: "88492", name: "Story Heart", city: "仙台市", plan: "お見合いコース", init: 66000, month: 7000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "48772", name: "Green Bell", city: "仙台市", plan: "マイペースコース", init: 77000, month: 7700, fee: 231000, type: "A" },
  { pref: "宮城県", id: "15819", name: "IDEAGE(イデアージュ)", city: "仙台市", plan: "STANDARDプラン", init: 55000, month: 11000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "98157", name: "mariage salon LILAC幸", city: "仙台市", plan: "Lightプラン", init: 73000, month: 10000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "98515", name: "結婚相談所 SIG", city: "仙台市", plan: "オンラインプラン（ライト）", init: 88000, month: 8800, fee: 220000, type: "A" },
  { pref: "宮城県", id: "98454", name: "むすびの仙台・宮城", city: "仙台市", plan: "そのつどコース", init: 88000, month: 8800, fee: 220000, type: "A" },
  { pref: "宮城県", id: "35919", name: "仙台縁結びサポート", city: "仙台市", plan: "本気で婚活プラン", init: 55000, month: 9900, fee: 242000, type: "A" },
  { pref: "宮城県", id: "05762", name: "Belle Eclat", city: "仙台市", plan: "ワンプライスシステム", init: 88000, month: 9800, fee: 220000, type: "A" },
  { pref: "宮城県", id: "34023", name: "セシボン マリアージュ", city: "仙台市", plan: "シルバー", init: 77000, month: 11000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "72693", name: "Marriage vow(マリッジバウ）", city: "宮城郡利府町", plan: "基本コース", init: 77000, month: 11000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "56564", name: "結婚相談所 縁むすび えん", city: "富谷市", plan: "スタンダードプラン", init: 88000, month: 11000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "59596", name: "ciel(シエル)", city: "仙台市", plan: "スタンダードプラン", init: 88000, month: 11000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "83094", name: "結び屋本舗ABETA", city: "伊具郡丸森町", plan: "スタンダードプラン", init: 99000, month: 11000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "84773", name: "The marriage", city: "仙台市", plan: "短期成婚スタンダードコース", init: 88000, month: 12100, fee: 220000, type: "A" },
  { pref: "宮城県", id: "05656", name: "婚活サロン Sweet Flower", city: "仙台市", plan: "スタンダードプラン(30〜40代）", init: 77000, month: 13200, fee: 220000, type: "B" },
  { pref: "宮城県", id: "69268", name: "仙台結婚センター", city: "仙台市", plan: "３０代・４０代コース", init: 143000, month: 7700, fee: 220000, type: "B" },
  { pref: "宮城県", id: "72146", name: "婚活サポートみやぎ M's Marriage", city: "塩竈市", plan: "Marriage Plan", init: 110000, month: 11000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "06968", name: "オバマの婚活", city: "仙台市", plan: "スタンダードコース", init: 110000, month: 11000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "05168", name: "マリッジ コンシェルジュ インターリンク", city: "仙台市", plan: "スタンダードプラン", init: 110000, month: 11000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "87913", name: "MarryRond", city: "大崎市", plan: "シンプルプラン", init: 110000, month: 11000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "85547", name: "縁結び アキュレート", city: "仙台市", plan: "恋愛上級者プラン", init: 115500, month: 11000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "71508", name: "仙台結婚相談所dowku(ドゥーク)", city: "仙台市", plan: "シンプルプラン", init: 132000, month: 8800, fee: 231000, type: "A" },
  { pref: "宮城県", id: "22320", name: "Sunny Lemuria", city: "仙台市", plan: "トータルサポートプラン", init: 110000, month: 11000, fee: 230000, type: "B" },
  { pref: "宮城県", id: "82222", name: "メリージュ結婚相談所", city: "仙台市", plan: "シンプルプラン", init: 121000, month: 11000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "92933", name: "婚活サロン 結Ring", city: "仙台市", plan: "結プラン", init: 100000, month: 12000, fee: 230000, type: "A" },
  { pref: "宮城県", id: "67663", name: "ちいさなふしぎ", city: "遠田郡涌谷町", plan: "金の延べ棒プラン（GOLD BAR）", init: 99000, month: 13200, fee: 220000, type: "A" },
  { pref: "宮城県", id: "73182", name: "merry nadge メリナッジ", city: "栗原市", plan: "メリナッジ婚活プラン", init: 110000, month: 13000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "53901", name: "マリアージュ・lily of the valley", city: "仙台市", plan: "ベーシックコース", init: 88000, month: 13200, fee: 242000, type: "A" },
  { pref: "宮城県", id: "12983", name: "ひまわり婚活ナビ", city: "仙台市", plan: "30代以上レギュラープラン", init: 110000, month: 13200, fee: 220000, type: "B" },
  { pref: "宮城県", id: "82905", name: "マリッジサロンPortNest", city: "仙台市", plan: "スタンダードプラン", init: 110000, month: 11000, fee: 250000, type: "B" },
  { pref: "宮城県", id: "03987", name: "マリッジメディア", city: "仙台市", plan: "30代限定！短期集中成婚プラン", init: 88000, month: 11000, fee: 275000, type: "B" },
  { pref: "宮城県", id: "45266", name: "暮らし舎つきひ", city: "仙台市", plan: "スタンダードプラン", init: 99000, month: 11000, fee: 264000, type: "A" },
  { pref: "宮城県", id: "00243", name: "Lily Mariage （リリィマリアージュ）", city: "仙台市", plan: "マイペースコース", init: 121000, month: 12100, fee: 231000, type: "A" },
  { pref: "宮城県", id: "35160", name: "ルミエールアンブレ", city: "仙台市", plan: "スタンダードコース", init: 121000, month: 13000, fee: 230000, type: "A" },
  { pref: "宮城県", id: "94230", name: "マリッジサンライズ", city: "仙台市", plan: "お見合いコース", init: 77000, month: 8800, fee: 330000, type: "A" },
  { pref: "宮城県", id: "39525", name: "グッデイ結婚相談所(東北)", city: "仙台市", plan: "サンマルプラン（30代 男女兼用コース）", init: 117150, month: 11000, fee: 286000, type: "B" },
  { pref: "宮城県", id: "52674", name: "＆Ever結婚相談所", city: "仙台市", plan: "カジュアルスタンダードコース", init: 132000, month: 15000, fee: 250000, type: "A" },
  { pref: "宮城県", id: "44524", name: "ツヴァイ仙台店", city: "仙台市", plan: "IBJプラン", init: 129800, month: 18700, fee: 220000, type: "A" },
  { pref: "宮城県", id: "37810", name: "７７結び～ななむすび～", city: "仙台市", plan: "ライトプラン", init: 165000, month: 16500, fee: 220000, type: "A" },
  { pref: "宮城県", id: "16929", name: "オーネット仙台店", city: "仙台市", plan: "スタンダードプラン", init: 129800, month: 20790, fee: 220000, type: "A" },
  { pref: "宮城県", id: "50251", name: "婚活サロン さくら", city: "仙台市", plan: "スタンダードプラン", init: 121000, month: 22000, fee: 220000, type: "A" },
  { pref: "宮城県", id: "95350", name: "サンマリエ仙台サロン", city: "仙台市", plan: "ベーシック", init: 165000, month: 18700, fee: 220000, type: "A" },
  { pref: "宮城県", id: "37565", name: "プラチナムサロン・マリッジ", city: "仙台市", plan: "プレミアムコース", init: 412500, month: 16500, fee: 242000, type: "A" },
  { pref: "秋田県", id: "59766", name: "再婚活相談所セレネス", city: "秋田市", plan: "RE:LIGHT", init: 33000, month: 5500, fee: 55000, type: "D" },
  { pref: "秋田県", id: "23064", name: "イヤタカ結婚相談所アンサンブル", city: "秋田市", plan: "メインプラン", init: 102300, month: 3300, fee: 220000, type: "A" },
  { pref: "秋田県", id: "63885", name: "アッキーライフカレッジ", city: "秋田市", plan: "基本プラン", init: 77000, month: 7700, fee: 198000, type: "D" },
  { pref: "秋田県", id: "29202", name: "結婚相談所ハピモリ秋田", city: "秋田市", plan: "完全密着サポートプラン", init: 100000, month: 10000, fee: 200000, type: "A" },
  { pref: "秋田県", id: "98822", name: "幸せ探しのお手伝い", city: "秋田市", plan: "幸せ探しのＭｅｒｒｙ Ｍａｒｒｙプラン", init: 99000, month: 11000, fee: 220000, type: "B" },
  { pref: "秋田県", id: "89006", name: "maricoco", city: "秋田市", plan: "フルサポートプラン", init: 110000, month: 11000, fee: 220000, type: "A" },
  { pref: "秋田県", id: "51759", name: "マリッジトレイン", city: "秋田市", plan: "マリトレRed", init: 121000, month: 11000, fee: 220000, type: "B" },
  { pref: "山形県", id: "12718", name: "charmer結婚相談所", city: "山形市", plan: "オンラインプラン", init: 33000, month: 9900, fee: 220000, type: "A" },
  { pref: "山形県", id: "99629", name: "ミライナマリッジ", city: "天童市", plan: "アップテンポプラン", init: 66000, month: 8800, fee: 220000, type: "A" },
  { pref: "山形県", id: "79732", name: "pure na brides（ピュアナブライズ）", city: "山形市", plan: "スタンダードコース（30代~40代の方）", init: 66000, month: 11000, fee: 220000, type: "B" },
  { pref: "山形県", id: "93204", name: "smilecreation-Glanz (グランツ)", city: "山形市", plan: "30代コース", init: 66000, month: 11000, fee: 220000, type: "B" },
  { pref: "山形県", id: "00904", name: "Bee8", city: "山形市", plan: "スタンダードプラン", init: 77000, month: 11000, fee: 220000, type: "B" },
  { pref: "山形県", id: "55362", name: "婚活Project Ribe（リーベ）", city: "酒田市", plan: "アクティブプラン（男性）", init: 55000, month: 13200, fee: 220000, type: "C" },
  { pref: "山形県", id: "14044", name: "婚活サロンLe lien（ルリアン）", city: "山形市", plan: "３０代コース", init: 89100, month: 11000, fee: 220000, type: "B" },
  { pref: "山形県", id: "59112", name: "グランディールマリアージュ", city: "山形市", plan: "U39コース", init: 66000, month: 11000, fee: 264000, type: "B" },
  { pref: "山形県", id: "16867", name: "ブライトライフコンサルタント", city: "鶴岡市", plan: "プレミアムプラン", init: 100000, month: 11000, fee: 250000, type: "A" },
  { pref: "山形県", id: "79138", name: "ハートフルコネクション", city: "山形市", plan: "スタンダードプラン", init: 88000, month: 13200, fee: 242000, type: "B" },
  { pref: "山形県", id: "70182", name: "サンマリエ山形（メリーウェディング）", city: "米沢市", plan: "ベーシックサポート", init: 110000, month: 16500, fee: 220000, type: "A" },
  { pref: "山形県", id: "89167", name: "ツヴァイ山形店", city: "山形市", plan: "IBJプラン", init: 129800, month: 18700, fee: 220000, type: "A" },
  { pref: "福島県", id: "36125", name: "サロン・ド・グムライ", city: "相馬市", plan: "男性応援プラン", init: 65000, month: 7000, fee: 200000, type: "C" },
  { pref: "福島県", id: "50869", name: "うつくしまJapan", city: "須賀川市", plan: "30代基本コース", init: 55000, month: 11000, fee: 170000, type: "B" },
  { pref: "福島県", id: "34168", name: "Bluegate", city: "福島市", plan: "ライトプラン", init: 55000, month: 8800, fee: 198000, type: "A" },
  { pref: "福島県", id: "46569", name: "婚活サポートクラブ福島", city: "二本松市", plan: "アクティブプラン", init: 66000, month: 11000, fee: 165000, type: "B" },
  { pref: "福島県", id: "26995", name: "結婚相談所LovingLife福島", city: "会津若松市", plan: "スタンダードプラン", init: 78000, month: 8000, fee: 200000, type: "B" },
  { pref: "福島県", id: "25553", name: "マリッジIIYO", city: "福島市", plan: "30代向けプラン", init: 77000, month: 7700, fee: 220000, type: "B" },
  { pref: "福島県", id: "73754", name: "結婚相談所 BEST EVER", city: "郡山市", plan: "バリュープラン", init: 66000, month: 8800, fee: 220000, type: "B" },
  { pref: "福島県", id: "99761", name: "ペアーマリッジ ミライ", city: "郡山市", plan: "スタンダードプラン", init: 85000, month: 7700, fee: 220000, type: "A" },
  { pref: "福島県", id: "34870", name: "結婚相談所「クジラのラジオ」", city: "双葉郡浪江町", plan: "スタンダード", init: 105600, month: 8800, fee: 187000, type: "A" },
  { pref: "福島県", id: "23455", name: "結婚相談所 Blue Avis", city: "田村市", plan: "エントリープラン", init: 55000, month: 11000, fee: 220000, type: "A" },
  { pref: "福島県", id: "55574", name: "婚活サロン りのいえ", city: "南会津郡下郷町", plan: "スタンダードプラン", init: 88000, month: 8800, fee: 220000, type: "A" },
  { pref: "福島県", id: "91741", name: "アエルふくしま", city: "福島市", plan: "30代本気で婚活コース", init: 100100, month: 11000, fee: 220000, type: "B" },
  { pref: "福島県", id: "14047", name: "ウェディングブリッジ", city: "須賀川市", plan: "スタンダードプラン", init: 110000, month: 11000, fee: 220000, type: "A" },
  { pref: "福島県", id: "36058", name: "たんぽぽ結婚相談所", city: "郡山市", plan: "スタンダードプラン", init: 110000, month: 11000, fee: 220000, type: "A" },
  { pref: "福島県", id: "51350", name: "婚活フィールド パブリックスターツ", city: "郡山市", plan: "スタンダードプラン", init: 110000, month: 11000, fee: 220000, type: "A" },
  { pref: "福島県", id: "69073", name: "アヴェニール 福島", city: "福島市", plan: "メディカルスタッフプラン", init: 110000, month: 11000, fee: 220000, type: "D" },
  { pref: "福島県", id: "22048", name: "おせっかい道場＆ウエディングハート", city: "いわき市", plan: "スタンダードプラン", init: 88000, month: 12100, fee: 231000, type: "A" },
  { pref: "福島県", id: "90744", name: "結婚相談所 結びの木", city: "伊達郡川俣町", plan: "結びの木 婚活プラン", init: 110000, month: 12000, fee: 220000, type: "A" },
  { pref: "福島県", id: "83991", name: "結婚相談所 Lauleas", city: "喜多方市", plan: "フルサポートプラン", init: 99000, month: 13200, fee: 220000, type: "A" },
  { pref: "福島県", id: "81426", name: "リリィマリアージュ", city: "郡山市", plan: "マイペースコース", init: 121000, month: 12100, fee: 231000, type: "A" },
  { pref: "福島県", id: "66930", name: "Brand-Mama-Wizard", city: "石川郡古殿町", plan: "スタンダードコース", init: 110000, month: 16500, fee: 220000, type: "B" },
  { pref: "福島県", id: "35503", name: "ツヴァイ郡山店", city: "郡山市", plan: "IBJプラン", init: 129800, month: 18700, fee: 220000, type: "A" },
  { pref: "福島県", id: "56211", name: "ミノーレ", city: "いわき市", plan: "プラチナコース", init: 98000, month: 15000, fee: 300000, type: "A" },
  { pref: "福島県", id: "82616", name: "ムスベル(郡山店)", city: "郡山市", plan: "カジュアルコース", init: 181500, month: 16500, fee: 330000, type: "A" },
];
const CITY_TOP: Record<PrefKey, string> = {
  青森県: "青森市・八戸市各3件、弘前市1件",
  岩手県: "盛岡市8件、北上市・八幡平市各1件",
  宮城県: "仙台市40件、塩竈市・富谷市・大崎市・栗原市・利府町・丸森町・涌谷町各1件",
  秋田県: "秋田市7件",
  山形県: "山形市8件、天童市・酒田市・鶴岡市・米沢市各1件",
  福島県: "郡山市7件、福島市4件、須賀川市・いわき市各2件、ほか9市町各1件",
};

const total = (s: { init: number; month: number; fee: number }) => s.init + s.month * 12 + s.fee;
const median = (xs: number[]) => {
  const a = [...xs].sort((x, y) => x - y);
  const m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : Math.round((a[m - 1] + a[m]) / 2);
};
const num = (n: number) => n.toLocaleString("ja-JP");
const yen = (n: number) => `${num(n)}円`;
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);
const rate = (now: number, base: number) => {
  const v = ((now - base) / base) * 100;
  return `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(1)}%`;
};
const sdiff = (now: number, base: number) => `${now >= base ? "+" : "−"}${num(Math.abs(now - base))}`;

const PRIVATE = { count: 22, min: 125400, max: 807400, median: 399200 };
const allTotals = shops.map(total);
const byPref = PREFS.map((p) => {
  const t = shops.filter((s) => s.pref === p).map(total);
  const u = unmarried.find((x) => x.pref === p)!;
  return { pref: p, n: t.length, min: Math.min(...t), max: Math.max(...t), med: median(t), below: t.filter((x) => x < PRIVATE.median).length, per: Math.round((u.mN + u.fN) / t.length) };
});
const tohokuMed = median(allTotals);
const belowAll = allTotals.filter((x) => x < PRIVATE.median).length;
const MIN = Math.min(...allTotals);
const MAX = Math.max(...allTotals);

// 東北の既存ページ
const hub = [
  { pref: "青森県", links: [{ href: "/knowledge/aomori/", name: "青森県" }, { href: "/knowledge/hachinohe/", name: "八戸市" }, { href: "/knowledge/hirosaki/", name: "弘前市（圏域の無料センター）" }] },
  { pref: "岩手県", links: [{ href: "/knowledge/iwate/", name: "岩手県" }, { href: "/knowledge/morioka/", name: "盛岡市" }, { href: "/knowledge/ichinoseki/", name: "一関市" }] },
  { pref: "宮城県", links: [{ href: "/knowledge/sendai/", name: "仙台市（みやマリ！の利用条件）" }, { href: "/knowledge/tome/", name: "登米市" }] },
  { pref: "秋田県", links: [{ href: "/knowledge/akita/", name: "秋田県（あきまっち）" }] },
  { pref: "山形県", links: [{ href: "/knowledge/yamagata/", name: "山形県（Aiナビやまがた）" }] },
  { pref: "福島県", links: [{ href: "/knowledge/iwaki/", name: "いわき市（はぴ福なび・世話やき人）" }] },
];

export const metadata: Metadata = {
  title: "東北の婚活｜6県の結婚支援センターの登録料と稼働状況、県別の未婚率と婚姻件数、IBJ加盟107件の1年総額",
  description:
    "東北6県の結婚支援センターの登録料・期間・県外在住者の条件と、2026年12月24日時点の稼働状況を公式情報で比較しています。岩手県と山形県はシステムを停止中です。県別の未婚率と婚姻件数、IBJ加盟相談所107件の1年総額も集計しています。",
  alternates: { canonical: "/knowledge/tohoku/" },
};

const faqs = [
  {
    q: "東北6県の結婚支援センターは、いま利用できますか？",
    a: "2026年12月24日に当サイトが確認したところ、岩手県の「i-サポ」と山形県の「Aiナビやまがた」は、マッチングシステムを停止しています。2県とも停止の長期化を見込んでおり、再開の時期は示されていません。青森県・宮城県・秋田県・福島県のセンターの公式サイトには停止の告知がなく、新規登録の受付と会員ページのログイン画面が表示されています。",
  },
  {
    q: "東北6県のセンターの登録料はいくらですか？",
    a: "青森県・岩手県・秋田県・福島県は10,000円、宮城県は11,000円で、いずれもおおむね2年間有効です。山形県は1年会員5,000円・2年会員7,000円です。福島県は申込時39歳以下で県内在住の方が無料、秋田県は県内の全市町村が全額を助成、宮城県は入会面談の時点で20歳代の方が5,500円です。青森県は弘前市と県外にお住まいの方が12,000円になります。",
  },
  {
    q: "県外に住んでいても、東北の県のセンターに登録できますか？",
    a: "6県とも、条件を満たせば県外在住の方も登録できます。条件は、結婚後や将来にその県へ移住・居住する意向があることが中心です。岩手県・宮城県・秋田県は、県内に勤務している方も対象としています。福島県の39歳以下の無料は県内在住の方に限られ、市町村の登録料助成も原則としてその市町村の住民が対象です。",
  },
  {
    q: "東北で未婚率が高いのはどの県ですか？",
    a: "令和7年国勢調査（不詳補完値）によると、25〜39歳の未婚率は、男性は青森県の59.2%、女性は宮城県の46.9%が最も高く、男女とも山形県が最も低い値です（男性55.9%・女性41.5%）。25〜39歳の未婚女性100人に対する未婚男性は、福島県が152.6人で最も多く、宮城県は126.6人で全国の128.9人を下回っています（当サイト算出）。",
  },
  {
    q: "東北でIBJに加盟している結婚相談所は何件ありますか？",
    a: `2026年12月24日時点のIBJの県別ページでは、青森県7件、岩手県10件、宮城県47件、秋田県7件、山形県12件、福島県24件の計107件です。代表的なプランで計算した1年総額（入会時の支払い＋月会費12か月分＋成婚料）の中央値は${yen(tohokuMed)}です（当サイト集計）。`,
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
  headline: "東北の婚活：6県の結婚支援センターの登録料と稼働状況、県別の未婚率・婚姻件数、IBJ加盟相談所の1年総額",
  description:
    "青森県・岩手県・宮城県・秋田県・山形県・福島県の結婚支援センターの登録料・登録期間・県外在住者の条件と2026年12月24日時点の稼働状況、令和7年国勢調査による未婚率、人口動態統計による婚姻件数、IBJ加盟相談所107件の1年総額の集計を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/tohoku/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "東北の婚活・6県の比較", item: "https://mu-su-bi-ba.com/knowledge/tohoku/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tr = "border-t border-[#E5DCCF] align-top";
const nw = `${td} whitespace-nowrap`;
const table = "w-full text-sm border border-[#E5DCCF]";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const h3 = "text-base font-medium text-[#2C2C2C] pt-2";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const note = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const dot = <span className="text-[#A08447] shrink-0">●</span>;

export default function KnowledgeTohoku() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "東北の婚活・6県の比較" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          東北の婚活：6県の結婚支援センターの登録料と稼働状況、県別の未婚率・婚姻件数とIBJ加盟相談所の1年総額
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（結婚支援センターは同日に各センターの公式サイト、未婚率は令和7年国勢調査〈不詳補完値〉、婚姻件数は人口動態統計〈2025年確定数〉、相談所はIBJの県別ページと各相談所ページで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />岩手県と山形県のマッチングシステムは停止中、ほかの4県は登録を受け付けています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2">{dot}<span><strong>岩手県の「i-サポ」と山形県の「Aiナビやまがた」は、{CHECKED}時点でシステムを停止しています</strong>。2県とも停止の長期化を見込んでおり、再開時期は示されていません。青森・宮城・秋田・福島の4県の公式サイトには停止の告知がありません。</span></li>
            <li className="flex gap-2">{dot}<span>登録料は<strong>6県とも12,000円以下</strong>です。福島県は39歳以下の県内在住者が無料、秋田県は全市町村が全額を助成しています。</span></li>
            <li className="flex gap-2">{dot}<span>県外在住の方も、将来の移住や結婚後の居住の意向があれば<strong>6県とも登録の対象</strong>です。青森県は県外の方の登録料が12,000円です。</span></li>
            <li className="flex gap-2">{dot}<span>25〜39歳の未婚女性100人に対する未婚男性は6県計で{pct(TOHOKU_M, TOHOKU_F)}人です。福島県の152.6人が最も多く、宮城県（126.6人）だけが全国の128.9人を下回ります。</span></li>
            <li className="flex gap-2">{dot}<span>2025年の婚姻件数は6県計{num(tohoku.y2025)}件（前年比{rate(tohoku.y2025, tohoku.y2024)}）で、<strong>6県とも前年を下回りました</strong>（全国は{rate(NATIONAL.y2025, NATIONAL.y2024)}）。</span></li>
            <li className="flex gap-2">{dot}<span>IBJ加盟の結婚相談所は<strong>6県で計{shops.length}件</strong>、1年総額の中央値は{yen(tohokuMed)}です。宮城県が47件で4割を超えます。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>6県の結婚支援センターの稼働状況（{CHECKED}確認）</h2>
          <div className={body}>
            <p>
              停止している2県を先に掲載しています。ほかの4県は、公式サイトに停止の告知がないことと、会員ページのログイン画面が表示されることを確認しました。ログイン後の機能が通常どおり動作しているかまでは確認していません。
            </p>
            <div className="overflow-x-auto">
              <table className={`${table} min-w-[860px]`}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={`${th} min-w-[190px]`}>センター</th><th className={`${th} min-w-[130px]`}>稼働状況</th><th className={`${th} min-w-[280px]`}>公式サイトの内容</th><th className={th}>電話</th></tr></thead>
                <tbody>
                  {centers.map((c) => (
                    <tr key={c.pref} className={tr}>
                      <td className={nw}>{c.pref}</td>
                      <td className={td}><a href={c.url} {...ext}>{c.center}</a></td>
                      <td className={td}>{c.state.includes("停止中") ? <strong>{c.state}</strong> : c.state}</td>
                      <td className={td}>{c.detail}</td>
                      <td className={td}>{c.tel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className={h3}>停止中の2県で案内されている対応</h3>
            <p>
              山形県では、新規登録を希望する方の事前相談を受け付けており、復旧後に活動を始められるよう対応するとしています。停止中に会員期間やプレ交際の期限を迎える方には、延長措置を予定しています。日程が決まっているお見合いは、センターや支所が電話などで連絡したうえで個別に実施されます。ボランティア仲人「やまがた縁結びたい」は、Aiナビやまがたとは別の仕組みで、約55の個人・団体がお相手の紹介を行っています。
            </p>
            <p>
              岩手県の告知には、会員期間の延長、日程が決まっているお見合い、新規入会の扱いについての記載がありません。i-サポの利用や入会を予定している方は、盛岡センター（019-601-9955）への確認が必要です。出張窓口の「おでかけi-サポ」については、12月23日に滝沢市での開催の案内が掲載されています。
            </p>
            <p>
              当サイトでは再開時期の見通しは記載していません。ほかの地域の停止状況は<Link href="/knowledge/ai-konkatsu-jichitai/" className="underline">自治体のAI婚活のページ</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={IW_STOP_URL} {...ext}>i-サポ「マッチングシステムの利用停止について」（2026年12月15日）</a>・<a href={YA_STOP_PDF} {...ext}>やまがたハッピーサポートセンター「『Aiナビやまがた』のシステム停止について」（2026年12月21日・PDF）</a>・<a href={YA_TAIOU_PDF} {...ext}>同「停止期間中の対応について」（同日・PDF）</a>・<a href={`${YA}/matching/`} {...ext}>同「やまがた縁結びたい」</a>・<a href={`${AO}/`} {...ext}>あおもり出会いサポートセンター</a>・<a href={`${MI}/`} {...ext}>みやマリ！</a>・<a href={`${AK}/`} {...ext}>あきまっち</a>・<a href={`${FU}/hapifuku/`} {...ext}>はぴ福なび</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>6県のセンターの登録料・登録期間・お見合いの費用</h2>
          <div className={body}>
            <p>
              登録料と利用条件を各センターの公式サイトから転記しました。岩手県と山形県は通常稼働時の金額です。宮城県・秋田県・福島県は、お見合いや交際の際の飲食代を本人の負担と案内しています。証明書の発行手数料も別途必要です。
            </p>
            <div className="overflow-x-auto">
              <table className={`${table} min-w-[820px]`}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={`${th} min-w-[220px]`}>登録料（税込）</th><th className={`${th} min-w-[140px]`}>登録期間</th><th className={`${th} min-w-[180px]`}>登録料以外の費用</th><th className={th}>年齢</th></tr></thead>
                <tbody>
                  {fees.map((f) => (
                    <tr key={f.pref} className={tr}>
                      <td className={nw}><a href={f.url} {...ext}>{f.pref}</a></td>
                      <td className={td}>{f.fee}</td>
                      <td className={td}>{f.term}</td>
                      <td className={td}>{f.meet}</td>
                      <td className={td}>{f.age}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年齢の上限の記載を確認できたのは宮城県（登録時49歳まで）だけです。福島県の39歳以下の無料は2026年4月1日に始まり、男女とも、新規・更新・再入会のいずれも対象です。山形県は2026年9月15日の料金改定で、それまで2年10,000円だった登録料を7,000円に下げ、1年会員を新設しました。青森県には、ひとり親世帯の減免制度もあります。
            </p>

            <h3 className={h3}>市町村による登録料の助成</h3>
            <div className="overflow-x-auto">
              <table className={`${table} min-w-[640px]`}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={`${th} min-w-[130px]`}>助成のある市町村</th><th className={`${th} min-w-[300px]`}>内容</th></tr></thead>
                <tbody>
                  {subsidies.map((s) => (
                    <tr key={s.pref} className={tr}>
                      <td className={nw}><a href={s.url} {...ext}>{s.pref}</a></td>
                      <td className={td}>{s.n}</td>
                      <td className={td}>{s.body}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              6県の県庁所在市のうち、登録料の助成が一覧に掲載されているのは秋田市だけです。青森市・盛岡市・仙台市・福島市は一覧に掲載がなく、山形市の取組み概要にも登録料の補助の記載はありません。青森県の弘前市は県のセンターの共同運営に加わっておらず、弘前市にお住まいの方は12,000円になりますが、登録無料の<Link href="/knowledge/hirosaki/" className="underline">ひろさき広域出愛サポートセンター</Link>があります。
            </p>

            <h3 className={h3}>会員数と成婚の実績（各センターの公表値）</h3>
            <div className="overflow-x-auto">
              <table className={`${table} min-w-[700px]`}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={`${th} min-w-[200px]`}>会員数</th><th className={`${th} min-w-[200px]`}>成婚</th><th className={`${th} min-w-[150px]`}>時点</th></tr></thead>
                <tbody>
                  {members.map((m) => (
                    <tr key={m.pref} className={tr}>
                      <td className={nw}><a href={m.url} {...ext}>{m.pref}</a></td>
                      <td className={td}>{m.n}</td>
                      <td className={td}>{m.m}</td>
                      <td className={td}>{m.at}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              岩手県の会員数は累計のため、現在の会員数を示すほかの県とは比較できません。成婚も、組数と人数、数え始めた年、報告の方法が県ごとに異なります。
            </p>
            <p className={note}>出典：<a href={`${AO}/aideau/`} {...ext}>「AI（あい）であう」</a>・<a href={`${IW}/information`} {...ext}>i-サポ「入会案内」</a>・<a href={`${MI}/guide/`} {...ext}>みやマリ！「初めてご利用になる方へ」</a>・<a href={`${AK}/about/`} {...ext}>あきまっち「入会のご案内」</a>・<a href={YA_FEE_PDF} {...ext}>やまがたハッピーサポートセンター「料金改定のお知らせ」（PDF）</a>・<a href={`${FU}/hapifuku/kiyaku.html`} {...ext}>はぴ福なび「利用規約および誓約」</a>・<a href={FU_FREE_URL} {...ext}>同「39歳以下の方 登録料無料」（2026年4月1日）</a>・<a href={`${FU}/hapifuku/qa.html`} {...ext}>同「よくある質問」</a>と、表中の各ページ（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>県外在住の方の登録条件と、県をまたぐ婚活事業</h2>
          <div className={body}>
            <p>
              Uターンや移住を考えている方、隣の県で働いている方に向けて、県外在住者の登録条件を整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className={`${table} min-w-[680px]`}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={`${th} min-w-[260px]`}>県外在住者の条件</th><th className={`${th} min-w-[260px]`}>補足</th></tr></thead>
                <tbody>
                  {outside.map((o) => (
                    <tr key={o.pref} className={tr}>
                      <td className={nw}><a href={o.url} {...ext}>{o.pref}</a></td>
                      <td className={td}>{o.cond}</td>
                      <td className={td}>{o.extra}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className={h3}>岩手県と宮城県の4市町による合同婚活事業</h3>
            <p>
              岩手県の一関市・平泉町と宮城県の栗原市・登米市は、2015年度（平成27年度）から4市町合同で婚活イベントを開いています。2026年1月17日に栗原市で開かれた回は男性24名・女性23名が参加し、6組のカップルが成立しました。2024年11月3日に登米市で開かれた回は男性24名・女性22名の参加で、9組が成立しています。
            </p>
            <p>
              2026年度の「お見合いトラベルin一関・平泉」（2026年12月12日〜13日）は、申込みが締め切られ、開催日を過ぎています。男性は4市町の在住者に限られていました。次回の日程は、{CHECKED}時点で確認できませんでした。
            </p>
            <h3 className={h3}>隣の県のセンターの登録料を助成する一関市</h3>
            <p>
              一関市は、岩手県の「i-サポ」に加えて、宮城県の「みやマリ！」の登録料も助成しています。一関市の案内では、入会料11,000円に対する助成額は5,000円で、入会登録の日から3か月以内に市へ申請します。対象は一関市内に住所のある会員です。みやマリ！に登録するには、宮城県内での勤務や近い将来の移住の意向など、センターの条件を満たす必要があります。
            </p>
            <p className={note}>出典：<a href={TOME_URL} {...ext}>登米市「4市町（栗原市・登米市・一関市・平泉町）による取り組み」（2026年12月7日更新）</a>・<a href={ICHI_REPORT_URL} {...ext}>一関市「4市町合同婚活事業 活動報告」</a>・<a href={ICHI_JOSEI_URL} {...ext}>一関市「『i‐サポ』および『みやマリ』の入会登録料を助成します」</a>・<a href={`${MI}/support_town/`} {...ext}>みやマリ！「登録料助成実施市町村一覧」</a>と、表中の各ページ（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>6県の未婚率（令和7年国勢調査）</h2>
          <div className={body}>
            <p>
              令和7年国勢調査の不詳補完値から、25〜39歳の未婚率を県別に転記しました。右端の列は、25〜39歳の未婚女性100人に対する未婚男性の人数です（当サイト算出）。
            </p>
            <div className="overflow-x-auto">
              <table className={`${table} min-w-[900px]`}>
                <thead>
                  <tr className="bg-[#FAF7F2] text-left"><th className={th} rowSpan={2}>県</th><th className={th} colSpan={4}>男性の未婚率</th><th className={th} colSpan={4}>女性の未婚率</th><th className={th} rowSpan={2}>未婚女性100人あたりの未婚男性（25〜39歳）</th></tr>
                  <tr className="bg-[#FAF7F2] text-left">
                    {["25〜29歳", "30〜34歳", "35〜39歳", "25〜39歳", "25〜29歳", "30〜34歳", "35〜39歳", "25〜39歳"].map((a, i) => (<th key={i} className={`${th} whitespace-nowrap`}>{a}</th>))}
                  </tr>
                </thead>
                <tbody>
                  {unmarried.map((u) => (
                    <tr key={u.pref} className={tr}>
                      <td className={nw}>{u.pref}</td>
                      {u.m.map((v, i) => (<td key={`m${i}`} className={td}>{v.toFixed(1)}%</td>))}
                      {u.f.map((v, i) => (<td key={`f${i}`} className={td}>{v.toFixed(1)}%</td>))}
                      <td className={td}>{pct(u.mN, u.fN)}人（{num(u.mN)}人／{num(u.fN)}人）</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性は青森県（59.2%）、秋田県（58.8%）、福島県（57.7%）が全国の57.4%を上回ります。女性で全国の46.7%を上回るのは宮城県（46.9%）だけで、最も低い山形県（41.5%）とは5ポイント以上の差があります。35〜39歳の男性は6県とも全国の41.7%を上回り、青森県は46.9%、秋田県は46.5%です。
            </p>
            <p>
              男女の人数の差は、宮城県とほかの5県で傾向が分かれます。宮城県は未婚女性100人に対して未婚男性126.6人と全国に近く、ほかの5県は143.6〜152.6人です。県内だけで同年代のお相手を探す場合、5県の男性は候補が限られやすいと考えられます。実際の出会いは年齢差のある方や県外の方との間にも生じるため、目安としてご覧ください。
            </p>
            <p className={note}>出典：総務省「令和7年国勢調査 人口等基本集計（不詳補完値）」<a href={CENSUS_URL} {...ext}>第4-3表 男女、年齢（5歳階級）、配偶関係、国籍総数か日本人別人口及び平均年齢（15歳以上）</a>（e-Stat、2026年9月29日公開、{CHECKED}確認）。国籍総数の値で、未婚率は未婚者数÷総数です。25〜39歳は3つの年齢階級を合計して当サイトが算出しています。令和2年国勢調査の値を掲載している当サイトの県・市のページとは、調査年と不詳の扱いが異なります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>6県の婚姻件数（2025年確定数）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={`${table} min-w-[760px]`}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={th}>2025年</th><th className={th}>2024年</th><th className={th}>前年差（増減率）</th><th className={th}>2019年</th><th className={th}>2019年比</th><th className={th}>東北に占める割合</th></tr></thead>
                <tbody>
                  {[...marriages, { pref: "東北計", ...tohoku }, { pref: "全国", ...NATIONAL }].map((m) => (
                    <tr key={m.pref} className={tr}>
                      <td className={nw}>{m.pref}</td>
                      <td className={td}>{num(m.y2025)}件</td>
                      <td className={td}>{num(m.y2024)}件</td>
                      <td className={td}>{sdiff(m.y2025, m.y2024)}（{rate(m.y2025, m.y2024)}）</td>
                      <td className={td}>{num(m.y2019)}件</td>
                      <td className={td}>{rate(m.y2025, m.y2019)}</td>
                      <td className={td}>{m.pref === "全国" ? "—" : m.pref === "東北計" ? `全国の${pct(m.y2025, NATIONAL.y2025)}%` : `${pct(m.y2025, tohoku.y2025)}%`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              全国の婚姻件数が前年より増えたなかで、東北は6県とも減少し、合計で{num(tohoku.y2024 - tohoku.y2025)}件減りました。減少率は青森県（−5.4%）が最も大きく、福島県（−0.2%）と秋田県（−0.3%）はほぼ横ばいです。2019年と比べると、青森県は31.9%、秋田県は29.1%減っています。宮城県は19.4%の減少で全国の18.3%に近く、東北の婚姻件数の約3分の1を占めています（当サイト算出）。
            </p>
            <p className={note}>出典：厚生労働省「令和7年 人口動態統計（確定数）」上巻 婚姻 <a href={VITAL_URL} {...ext}>第9.1表 都道府県別にみた年次別婚姻件数</a>（e-Stat、CSV、{CHECKED}確認）。県は届出時の夫の住所による分類です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>6県のIBJ加盟相談所の件数と1年総額（当サイト集計）</h2>
          <div className={body}>
            <p>
              日本結婚相談所連盟（IBJ）の県別ページに掲載されている加盟相談所を{CHECKED}に数え、全{shops.length}件の料金プランから1年総額を計算しました。1年総額は「入会時の支払い＋月会費×12＋成婚料」（税込）で、お見合い料は含めていません。右端の列は、25〜39歳の未婚者数を加盟相談所の件数で割った値です。
            </p>
            <div className="overflow-x-auto">
              <table className={`${table} min-w-[920px]`}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={th}>加盟相談所</th><th className={`${th} min-w-[210px]`}>所在地の内訳</th><th className={`${th} min-w-[170px]`}>1年総額の範囲</th><th className={th}>中央値</th><th className={th}>399,200円未満</th><th className={th}>1件あたりの未婚者</th></tr></thead>
                <tbody>
                  {byPref.map((b) => (
                    <tr key={b.pref} className={tr}>
                      <td className={nw}>{b.pref}</td>
                      <td className={td}><a href={`${IBJ}/${SLUG[b.pref]}/`} {...ext}>{b.n}件</a></td>
                      <td className={td}>{CITY_TOP[b.pref]}</td>
                      <td className={td}>{yen(b.min)}〜{yen(b.max)}</td>
                      <td className={nw}>{yen(b.med)}</td>
                      <td className={td}>{b.below}件</td>
                      <td className={nw}>{num(b.per)}人</td>
                    </tr>
                  ))}
                  <tr className={tr}>
                    <td className={nw}>東北計</td>
                    <td className={td}>{shops.length}件</td>
                    <td className={td}>—</td>
                    <td className={td}>{yen(MIN)}〜{yen(MAX)}</td>
                    <td className={nw}>{yen(tohokuMed)}</td>
                    <td className={td}>{belowAll}件</td>
                    <td className={nw}>{num(Math.round((TOHOKU_M + TOHOKU_F) / shops.length))}人</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              中央値は青森県の{yen(byPref[0].med)}が最も低く、当サイト実査の民間{PRIVATE.count}社の中央値（{yen(PRIVATE.median)}）を下回るのは6県で青森県だけです。{shops.length}件のうち70件は成婚料が220,000円で、総額の差は主に入会時の支払いと月会費から生じています。最も低い154,000円は、再婚の活動を対象に掲げる秋田市の相談所です。
            </p>
            <p>
              所在地は、宮城県の47件中40件が仙台市、秋田県の7件はすべて秋田市です。加盟相談所1件あたりの未婚者は、青森県が宮城県の約2.7倍で、県によって選択肢の数に差があります。近くに相談所がない地域の方は、<Link href="/compare/online/" className="underline">オンライン対応の結婚相談所</Link>も比較の対象になります。
            </p>

            <h3 className={h3}>相談所別の代表プランと1年総額</h3>
            <p>県名を選択すると、1年総額の低い順に一覧を表示します。</p>
            <div className="space-y-3">
              {PREFS.map((p) => (
                <details key={p} className="border border-[#E5DCCF] rounded-xl">
                  <summary className="cursor-pointer px-5 py-4 text-sm font-medium text-[#2C2C2C]">{p}のIBJ加盟相談所（{shops.filter((s) => s.pref === p).length}件）</summary>
                  <div className="overflow-x-auto px-3 pb-4">
                    <table className={`${table} min-w-[860px]`}>
                      <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[200px]`}>相談所</th><th className={th}>所在地</th><th className={`${th} min-w-[160px]`}>代表プラン</th><th className={th}>入会時</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                      <tbody>
                        {shops.filter((s) => s.pref === p).sort((a, b) => total(a) - total(b)).map((s) => (
                          <tr key={s.id} className={tr}>
                            <td className={td}><a href={`${IBJ}/${SLUG[s.pref]}/${s.id}/`} {...ext}>{s.name}</a></td>
                            <td className={nw}>{s.city}</td>
                            <td className={td}>{s.plan}{s.type === "B" ? "（年齢別）" : s.type === "C" ? "（男性の額）" : s.type === "D" ? "（対象者別）" : ""}</td>
                            <td className={nw}>{yen(s.init)}</td>
                            <td className={nw}>{yen(s.month)}</td>
                            <td className={nw}>{yen(s.fee)}</td>
                            <td className={nw}>{yen(total(s))}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
              ))}
            </div>
            <h3 className={h3}>代表プランの選び方と、公式サイトとの照合</h3>
            <ul className="space-y-2.5">
              <li className="flex gap-2">{dot}<span>代表プランは、年齢・性別などの条件がないプランのうち1年総額が最も低いものです（75件）。年齢別のプランしかない25件は30代の方が入会できるプラン、男女で金額が異なる4件は男性の額、対象者別のプランしかない3件は掲載額の最も低いプランを採用しました。6か月の短期コースとお試しプランは除外しています。</span></li>
              <li className="flex gap-2">{dot}<span>28件は公式サイトの料金と照合し、21件が一致しました。仙台結婚センター（IBJの掲載額では345,400円）、マリッジコネクト（同378,656円）、ペアーマリッジ ミライ（同405,100円）、ムスベル郡山店（同742,500円）は、公式サイトの税込の金額が異なるため、公式の額で計算しています。</span></li>
              <li className="flex gap-2">{dot}<span>ヨル、LovingLife福島、charmer結婚相談所も、公式サイトの入会時の金額がIBJと異なります（順に50,000円、60,000円、58,000円）。公式に税込・税抜の表記がないため、表はIBJの税込額のままとしました。公式の額で計算した場合も、東北全体の中央値は変わりません。</span></li>
            </ul>
            <p className={note}>出典：IBJの{PREFS.map((p, i) => (<span key={p}>{i > 0 && "・"}<a href={`${IBJ}/${SLUG[p]}/`} {...ext}>{p}</a></span>))}の加盟相談所一覧と各相談所のページ（{CHECKED}確認）、公式サイトは<a href="http://www.skc604.com/plan" {...ext}>仙台結婚センター</a>・<a href="https://marriage-connect.com/plan-2" {...ext}>マリッジコネクト</a>・<a href="https://www.pairmarriage-mirai.jp/plan" {...ext}>ペアーマリッジ ミライ</a>・<a href="https://www.musbell.co.jp/price/" {...ext}>ムスベル</a>・<a href="https://marriage-marriage.com/plan/" {...ext}>ヨル</a>・<a href="http://www.lovinglife-fk.jp/plan" {...ext}>LovingLife福島</a>・<a href="https://charmer-marriage.com/" {...ext}>charmer結婚相談所</a>（同日確認）。オーネットの2店はIBJの掲載額（スタンダードプラン）が公式と一致しましたが、公式にはより安いアクティブプラン（入会時99,000円・月会費13,200円）と、交際サポート料27,500円の記載もあります。お見合い料や写真撮影料などは別途かかる場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>センターと民間の結婚相談所の費用の比較</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={`${table} min-w-[640px]`}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[200px]`}>サービス</th><th className={`${th} min-w-[200px]`}>1年以内に成婚した場合の費用</th><th className={`${th} min-w-[200px]`}>内訳</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>東北6県の結婚支援センター</td><td className={td}>0〜12,000円</td><td className={td}>登録料のみ。0円は福島県の39歳以下と、全額助成を利用した場合</td></tr>
                  <tr className={tr}><td className={td}>東北のIBJ加盟相談所（{shops.length}件）</td><td className={td}>{yen(MIN)}〜{yen(MAX)}（中央値{yen(tohokuMed)}）</td><td className={td}>入会時の支払い＋月会費12か月分＋成婚料（代表プラン）</td></tr>
                  <tr className={tr}><td className={td}>当サイト実査の民間の結婚相談所（{PRIVATE.count}社）</td><td className={td}>{yen(PRIVATE.min)}〜{yen(PRIVATE.max)}（中央値{yen(PRIVATE.median)}）</td><td className={td}>入会時の支払い＋月会費12か月分＋成婚料</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              青森・宮城・秋田・福島の4県では、費用を抑えて県のセンターから始める方法を選べます。岩手県と山形県では、システムが再開するまでセンターでのお相手の検索ができません。その間に活動を進めたい方は、県や市町村の婚活イベント、山形県の「やまがた縁結びたい」、民間の結婚相談所の無料相談が選択肢になります。民間の相談所を検討する際は、担当者によるお相手の紹介や交際中の相談の内容と、月会費が活動期間に応じて増える点をあわせて比較してください。
            </p>
            <p className={note}>※センターの費用は前掲の各公式ページ、IBJ加盟相談所は前掲の当サイト集計、民間{PRIVATE.count}社は<Link href="/knowledge/cost/" className="underline">結婚相談所の料金のページ</Link>（24社のうち初期費用・月会費・成婚料の3項目を公表している{PRIVATE.count}社）によります。飲食代・交通費・証明書の発行手数料は含めていません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>県別・市別の詳しいページ</h2>
          <div className={body}>
            <p>
              入会の流れ、必要書類、市町村の事業などは次のページで整理しています。各ページの内容は作成時点のものです。岩手県と山形県のシステムの停止については、本ページの{CHECKED}の確認が新しい情報です。
            </p>
            <div className="overflow-x-auto">
              <table className={`${table} min-w-[480px]`}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={th}>当サイトのページ</th></tr></thead>
                <tbody>
                  {hub.map((h) => (
                    <tr key={h.pref} className={tr}>
                      <td className={nw}>{h.pref}</td>
                      <td className={td}>{h.links.map((l, i) => (<span key={l.href}>{i > 0 && "・"}<Link href={l.href} className="underline">{l.name}</Link></span>))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="space-y-2.5">
              <li className="flex gap-2">{dot}<span>岩手県のi-サポについて、会員向けシステムが停止した日、停止中の会員期間の延長、新規入会の受付の有無は、公式サイトの告知では確認できませんでした。</span></li>
              <li className="flex gap-2">{dot}<span>山形県のAiナビやまがたが停止した日は、告知に記載がありません。マッチングの専用ページも閲覧できないため、お見合い料の有無は料金改定の資料の範囲で記載しています。</span></li>
              <li className="flex gap-2">{dot}<span>6県のセンターが共同で行うマッチングや、異なる県のセンターの会員どうしを紹介する仕組みは、各センターの公式サイトでは確認できませんでした。</span></li>
              <li className="flex gap-2">{dot}<span>IBJ加盟相談所のうち79件は、公式サイトとの照合を行っていません。IBJに加盟していない相談所は、本ページの件数に含まれていません。</span></li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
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

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/aomori/" className={pill}>青森県の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/iwate/" className={pill}>岩手県の婚活支援</Link>
            <Link href="/knowledge/sendai/" className={pill}>仙台市の婚活支援</Link>
            <Link href="/knowledge/akita/" className={pill}>あきた結婚支援センター</Link>
            <Link href="/knowledge/yamagata/" className={pill}>山形県の結婚支援</Link>
            <Link href="/knowledge/iwaki/" className={pill}>いわき市の婚活</Link>
            <Link href="/area/sendai/" className={pill}>仙台の結婚相談所一覧</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の結婚相談所・公的な支援</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

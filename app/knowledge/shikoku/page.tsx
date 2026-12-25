import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-23 確認。curl で取得した公式ページ・PDF・CSV・xlsx）。
// ■ 4県の結婚支援センターの稼働状況（2026-12-23 に各センターの公式サイトと県のページを取得）
// ・徳島：msc-tokushima.jp は「システムメンテナンスのお知らせ」のみ表示（再開時期未定・会員期間延長・12月22日追記で令和9年1月以降のイベントを県HPで募集）。
//   徳島県「マリッサとくしまのマッチング（お引き合わせ）・イベント等について」（2026年12月15日）：令和8年12月8日18時から全サービス停止・不正アクセスは未確認・再開日時未定・会員期間延長。募集中イベント一覧（掲載中8件・近日掲載予定3件）
// ・香川：ems-kagawa.jp はメンテナンスのお知らせのみ表示。香川県「かがわ縁結び支援センター」ページ・同「システム及びホームページ停止に係る対応等について」（令和8年12月16日時点・PDF）：
//   12月8日17時から全サービス停止・不正アクセスは未確認・再開時期未定・会員期間延長・募集中のイベントは受付中止で開催可否を検討中
// ・愛媛：msc-ehime.jp はメンテナンスのお知らせのみ表示。愛媛県「えひめ結婚支援センターについて」（2026年12月10日更新）：緊急メンテナンスに伴いホームページ等を含むシステムを一時停止・再開は目途が立ち次第県HPで告知。停止開始日の記載なし
// ・高知：koishiyo.pref.kochi.lg.jp はメンテナンスのお知らせのみ表示。高知県「【重要】システムメンテナンスに伴う『こうちで恋しよ!!応援サイト』の一時停止について」（公開12月9日・更新12月17日）：
//   12月8日17時から全サービス停止・不正アクセスは未確認・再開日時未定・会員期間延長・お引き合わせ等はセンターがメール等で仲介。
//   同「システムメンテナンス中の婚活イベントについて」（公開12月17日・更新12月23日）：募集中イベント5件を県HPに掲載
// ■ 登録料・登録期間（通常稼働時）
// ・徳島：徳島県「令和8年度とくしまマリッジサポートセンター運営事業委託業務 仕様書」（PDF）の「登録期間は登録の日から起算して２年間とし、登録料は10,000円」。お引合せ料1人2,000円：マリッサとくしま「お引合せ料価格改定のお知らせ」（Wayback 2026-03-05 保存）
// ・香川：香川県「開設10周年記念キャンペーン」ページ（マッチング会員登録料（2年間1万円）が半額の5千円・令和8年10月1日〜令和9年3月31日・過去の会員は対象外。定員80名は同ページの写真無料撮影キャンペーンの定員）。
//   お引合せ費用1人2,000円：EN-MUSUかがわ「縁結びマッチング 利用規約」（Wayback 2026-07-15 保存）
// ・愛媛：愛媛県「えひめ結婚支援センターについて」の「愛結び会員〔登録料：10,000円（2年間有効）〕」。お引合せ費用は当サイト /knowledge/ehime/（2026-12-06 確認）
// ・高知：「高知で恋しよ!!マッチング」トップ（Wayback 2026-10-11 保存）：2年コース10,000円（20歳以上）・半年コース3,000円（20代30代限定）・対面のお引合せ2,000円/人
// ■ 未婚率：総務省「令和7年国勢調査 人口等基本集計（不詳補完値）」第4-3表（e-Stat statInfId=000040506666、xlsx、2026-09-29 公開）。国籍総数・未婚÷総数。
//   未婚女性100人あたりの未婚男性は25〜39歳の未婚者数から当サイト算出（census_shikoku.csv・ratio_shikoku.csv）
// ■ 婚姻件数（届出時の夫の住所）：厚生労働省「令和7年 人口動態統計（確定数）」上巻 婚姻 第9.1表（000040503694、fileKind=1）。四国計・増減率・割合は当サイト算出（vital_shikoku.csv）
// ■ IBJ加盟相談所：IBJ「徳島県／香川県／愛媛県／高知県のおすすめ結婚相談所一覧」の「相談所数」（9・15・12・6件）と各相談所ページの料金プラン（2026-12-23 取得、ibj_plans.csv 全110プラン）。
//   代表プラン＝年齢・性別などの条件がないプランのうち1年総額が最も低いもの（ibj_shop_summary.csv）。1年総額＝入会時初期費用＋月会費×12＋成婚料（税込・お見合い料は含めない）。
//   アスマリ高知店のプチプランは公式 asmari.jp で照合し一致。オーネット徳島店の掲載額（スタンダードプラン）は公式の店舗ページと一致
// ■ 民間の当サイト実査値：/knowledge/cost/（24社のうち3項目を公表している22社・125,400〜807,400円・中央値399,200円）
// ※ASPの計測リンクは使用・確認していない。

const CHECKED = "2026年12月23日";
const ESTAT = "https://www.e-stat.go.jp/stat-search/file-download?";
const CENSUS_URL = `${ESTAT}statInfId=000040506666&fileKind=0`;
const VITAL_URL = `${ESTAT}statInfId=000040503694&fileKind=1`;
const TK_PREF_URL = "https://www.pref.tokushima.lg.jp/ippannokata/kurashi/kekkonshien/7318653/";
const TK_SPEC_URL = "https://www.pref.tokushima.lg.jp/file/attachment/1037986.pdf";
const TK_TOP_URL = "https://www.msc-tokushima.jp/";
const TK_FEE_NEWS_URL = "https://web.archive.org/web/20260305104010/https://www.msc-tokushima.jp/matchings/308/";
const KG_PREF_URL = "https://www.pref.kagawa.lg.jp/kosodate-kyoiku/shoshika-kekkon/1022078/1027149/index.html";
const KG_PDF_URL = "https://www.pref.kagawa.lg.jp/_res/projects/default_project/_page_/001/027/149/081216.pdf";
const KG_CAMPAIGN_URL = "https://www.pref.kagawa.lg.jp/kosodate-kyoiku/shoshika-kekkon/1022078/1027149/1026151.html";
const KG_TOP_URL = "https://www.ems-kagawa.jp/";
const KG_TERMS_URL = "https://web.archive.org/web/20260715105104/https://www.ems-kagawa.jp/matching/kiyaku.php";
const EH_PREF_URL = "https://www.pref.ehime.jp/page/7035.html";
const EH_TOP_URL = "https://www.msc-ehime.jp/";
const KC_PREF_URL = "https://www.pref.kochi.lg.jp/doc/2026120900295/";
const KC_EVENT_URL = "https://www.pref.kochi.lg.jp/doc/2026121600088/";
const KC_TOP_URL = "https://www.koishiyo.pref.kochi.lg.jp/";
const KC_MATCHING_URL = "https://web.archive.org/web/20261011021648/https://www.koishiyo.pref.kochi.lg.jp/matching/index.php";
const IBJ = "https://www.ibjapan.com/area";

type PrefKey = "徳島県" | "香川県" | "愛媛県" | "高知県";
const PREFS: PrefKey[] = ["徳島県", "香川県", "愛媛県", "高知県"];
const SLUG: Record<PrefKey, string> = { 徳島県: "tokushima", 香川県: "kagawa", 愛媛県: "ehime", 高知県: "kochi" };

// 4県の結婚支援センターの稼働状況（2026年12月23日確認）
const stops = [
  {
    pref: "徳島県",
    center: "とくしまマリッジサポートセンター（マリッサとくしま）",
    since: "2026年12月8日18時から",
    detail: "他自治体の類似システムでの不正アクセスを受けた予防的な措置で、県のシステムでは不正アクセスは確認されていないとされています。再開日時は未定です。",
    keep: "会員期間は停止期間分を延長。2027年1月以降のイベントは県のページで募集しています。",
    tel: "088-656-1002",
    src: { label: "徳島県「マリッサとくしまのマッチング（お引き合わせ）・イベント等について」（2026年12月15日）", url: TK_PREF_URL },
  },
  {
    pref: "香川県",
    center: "かがわ縁結び支援センター（EN-MUSUかがわ）",
    since: "2026年12月8日17時から",
    detail: "他県の結婚支援システムへの不正アクセスを受けた予防的な措置で、センターでは不正アクセスは確認されていないとされています。再開の時期は未定です。",
    keep: "会員期間は停止期間分を延長。日程が決まっているお引合せは実施。募集中のイベントは受付を中止し、開催の可否を検討中です。",
    tel: "087-862-1711",
    src: { label: "香川県「システム及びホームページ停止に係る対応等について」（2026年12月16日時点・PDF）", url: KG_PDF_URL },
  },
  {
    pref: "愛媛県",
    center: "えひめ結婚支援センター（愛結び）",
    since: "県のページに開始日の記載はありません",
    detail: "緊急メンテナンスの実施に伴い、ホームページ等を含むシステムを一時停止しているとされています。再開は目途が立ち次第、県のページで知らせるとされています。",
    keep: "「愛結び」は、引き合わせが決まっているものは実施し、新たなお見合いの申込みなどは停止。会員期間は停止期間に応じて延長する方針です。出会いイベントはシステムを使わず可能な範囲で実施されています（県の12月24日更新のページ・12月25日確認）。",
    tel: "089-998-6770",
    src: { label: "愛媛県「えひめ結婚支援センターについて」（2026年12月10日更新）", url: EH_PREF_URL },
  },
  {
    pref: "高知県",
    center: "こうち出会いサポートセンター（高知で恋しよ!!マッチング）",
    since: "2026年12月8日17時から",
    detail: "新潟県の「ハートマッチにいがた」での不正アクセス事案を受けた緊急メンテナンスで、県のサイトへの不正アクセスや情報漏洩は確認されていないとされています。再開日時は未定です。",
    keep: "会員期間と回答期間は停止日数分を確保。お引き合わせや交際中の連絡はセンターがメールなどで仲介し、イベントは県のページに掲載しています。",
    tel: "088-821-8081",
    src: { label: "高知県「システムメンテナンスに伴う『こうちで恋しよ!!応援サイト』の一時停止について」（2026年12月17日更新）", url: KC_PREF_URL },
  },
];

// 登録料・登録期間（通常稼働時。各県の公式資料で確認）
const fees = [
  { pref: "徳島県", fee: "10,000円", term: "2年間", meet: "1人2,000円", note: "—", src: "徳島県の委託仕様書（令和8年度）", url: TK_SPEC_URL },
  { pref: "香川県", fee: "10,000円（2027年3月31日までに登録期間が始まる新規会員は5,000円）", term: "2年間", meet: "1人2,000円", note: "協力団体の従業員は無料。過去に会員だった方は対象外", src: "香川県「開設10周年記念キャンペーン」", url: KG_CAMPAIGN_URL },
  { pref: "愛媛県", fee: "10,000円", term: "2年間", meet: "1人2,000円（オンラインは不要）", note: "—", src: "愛媛県「えひめ結婚支援センターについて」", url: EH_PREF_URL },
  { pref: "高知県", fee: "10,000円（20代・30代は半年3,000円のコースも選択可）", term: "2年間（半年コースは6か月）", meet: "対面1人2,000円", note: "—", src: "「高知で恋しよ!!マッチング」（2026年10月11日の保存版）", url: KC_MATCHING_URL },
];

// 未婚率（令和7年国勢調査・不詳補完値 第4-3表。未婚÷総数、%）
const unmarried = [
  { pref: "徳島県", m: [73.8, 53.5, 43.7, 56.2], f: [64.6, 39.8, 30.0, 43.6], mN: 25159, fN: 18390 },
  { pref: "香川県", m: [71.7, 50.0, 39.0, 53.0], f: [62.2, 36.2, 26.5, 40.8], mN: 35601, fN: 25190 },
  { pref: "愛媛県", m: [72.1, 51.5, 40.3, 53.8], f: [63.5, 39.2, 28.6, 42.7], mN: 45982, fN: 34581 },
  { pref: "高知県", m: [74.1, 54.5, 45.0, 57.2], f: [64.2, 41.6, 31.9, 44.6], mN: 22954, fN: 16995 },
  { pref: "全国", m: [77.1, 53.8, 41.7, 57.4], f: [68.9, 41.9, 29.7, 46.7], mN: 5758559, fN: 4466917 },
];

// 婚姻件数（人口動態統計 確定数 上巻 第9.1表）
const marriages = [
  { pref: "徳島県", y2019: 2878, y2024: 2280, y2025: 2170 },
  { pref: "香川県", y2019: 4237, y2024: 3327, y2025: 3230 },
  { pref: "愛媛県", y2019: 5360, y2024: 4104, y2025: 4129 },
  { pref: "高知県", y2019: 2630, y2024: 2071, y2025: 1951 },
];
const NATIONAL = { y2019: 599007, y2024: 485092, y2025: 489158 };
const shikoku = {
  y2019: marriages.reduce((s, m) => s + m.y2019, 0),
  y2024: marriages.reduce((s, m) => s + m.y2024, 0),
  y2025: marriages.reduce((s, m) => s + m.y2025, 0),
};

// IBJ加盟相談所の代表プラン（各相談所のIBJページ、2026年12月23日取得。税込）
const shops: { pref: PrefKey; id: string; name: string; city: string; plan: string; init: number; month: number; fee: number }[] = [
  { pref: "徳島県", id: "78215", name: "i-first 結婚相談所", city: "板野郡藍住町", plan: "スタンダードコース", init: 55000, month: 5500, fee: 198000 },
  { pref: "徳島県", id: "64610", name: "婚活サロン C'est la vie(セラヴィ)", city: "徳島市", plan: "婚活応援シンプルプラン", init: 55000, month: 9800, fee: 156000 },
  { pref: "徳島県", id: "66635", name: "shiro ブライダルサポート", city: "名西郡石井町", plan: "一人で婚活", init: 66000, month: 5500, fee: 220000 },
  { pref: "徳島県", id: "99178", name: "I（愛）フォー・ユー", city: "徳島市", plan: "まったりコース", init: 66000, month: 5500, fee: 220000 },
  { pref: "徳島県", id: "89690", name: "MARRIAGE ASSIST-RINGO", city: "徳島市", plan: "ガンガン婚活コース", init: 33000, month: 11000, fee: 198000 },
  { pref: "徳島県", id: "43677", name: "オリベイト マリアージュ", city: "徳島市", plan: "オリベイトプラン", init: 66000, month: 8800, fee: 198000 },
  { pref: "徳島県", id: "02929", name: "Wellbeingハピマリ", city: "徳島市", plan: "ハピマリコース", init: 77000, month: 8800, fee: 198000 },
  { pref: "徳島県", id: "91420", name: "婚活サロン En’s Plus", city: "徳島市", plan: "アクティブ・ライト プラン", init: 77000, month: 9900, fee: 198000 },
  { pref: "徳島県", id: "63516", name: "オーネット徳島店", city: "徳島市", plan: "スタンダードプラン", init: 129800, month: 20790, fee: 220000 },
  { pref: "香川県", id: "94238", name: "ナコードコード naco-do cord", city: "坂出市", plan: "ライトプラン", init: 44000, month: 5500, fee: 220000 },
  { pref: "香川県", id: "14765", name: "結婚相談所 Ai フルーリ", city: "三豊市", plan: "ナチュラルプラン", init: 66000, month: 8000, fee: 170000 },
  { pref: "香川県", id: "49083", name: "婚活サロン ナゴミマリアージュ", city: "坂出市", plan: "スタンダードプラン", init: 66000, month: 5500, fee: 220000 },
  { pref: "香川県", id: "65832", name: "結婚相談所 piu Mee（ピウミー）", city: "高松市", plan: "エントリー", init: 40000, month: 8000, fee: 220000 },
  { pref: "香川県", id: "55653", name: "結婚相談所 フレンドリー", city: "丸亀市", plan: "カジュアルコース", init: 55000, month: 5500, fee: 250000 },
  { pref: "香川県", id: "29840", name: "Asmari（アスマリ）", city: "高松市", plan: "プチプラン", init: 77000, month: 6820, fee: 220000 },
  { pref: "香川県", id: "74217", name: "ブライダルオフィス シャローム", city: "観音寺市", plan: "マイペースコース", init: 71500, month: 8250, fee: 220000 },
  { pref: "香川県", id: "69841", name: "Harmony Life 粋", city: "高松市", plan: "オールマイティープラン", init: 80000, month: 11000, fee: 180000 },
  { pref: "香川県", id: "40793", name: "Mariage salon Yuiresta", city: "高松市", plan: "スタンダードプラン", init: 98000, month: 9800, fee: 198000 },
  { pref: "香川県", id: "24295", name: "寿ルミエール", city: "さぬき市", plan: "寿プラン", init: 55000, month: 12000, fee: 220000 },
  { pref: "香川県", id: "88106", name: "ウィンクブライダル", city: "高松市", plan: "1年コース", init: 55000, month: 7700, fee: 275000 },
  { pref: "香川県", id: "86084", name: "ハッピーブライダル高松店", city: "高松市", plan: "ライトコース", init: 99000, month: 9800, fee: 220000 },
  { pref: "香川県", id: "77019", name: "香川県の結婚相談所 Life support", city: "高松市", plan: "PRICE", init: 110000, month: 11000, fee: 220000 },
  { pref: "香川県", id: "69122", name: "ツヴァイ高松店", city: "高松市", plan: "IBJプラン", init: 129800, month: 18700, fee: 220000 },
  { pref: "香川県", id: "75895", name: "オーネット高松店", city: "高松市", plan: "スタンダードプラン", init: 129800, month: 20790, fee: 220000 },
  { pref: "愛媛県", id: "50557", name: "結婚相談所 vivie", city: "松山市", plan: "ライトプラン", init: 44000, month: 7700, fee: 165000 },
  { pref: "愛媛県", id: "01561", name: "サンマリエ愛媛（婚活サポート レガーレえひめ）", city: "松山市", plan: "ライトコース", init: 55000, month: 6600, fee: 220000 },
  { pref: "愛媛県", id: "71209", name: "アスマリ松山店", city: "松山市", plan: "プチプラン", init: 77000, month: 6820, fee: 220000 },
  { pref: "愛媛県", id: "46989", name: "ラブステップ（lovestep）", city: "四国中央市", plan: "シンプルサポートプラン", init: 77000, month: 7700, fee: 220000 },
  { pref: "愛媛県", id: "96410", name: "あすなる 愛媛の結婚相談所", city: "松山市", plan: "ナチュラル・サポートコース", init: 55000, month: 11000, fee: 220000 },
  { pref: "愛媛県", id: "49103", name: "アンジュベル", city: "今治市", plan: "スマイルコース", init: 66000, month: 11000, fee: 220000 },
  { pref: "愛媛県", id: "58851", name: "エスプリ・マリッジ", city: "松山市", plan: "スタンダードプラン", init: 78000, month: 11000, fee: 220000 },
  { pref: "愛媛県", id: "03792", name: "しあわせたまご", city: "西条市", plan: "スタンダードプラン", init: 55000, month: 8800, fee: 275000 },
  { pref: "愛媛県", id: "44157", name: "まんまるマリッジ", city: "新居浜市", plan: "ストレングスファインダープラン", init: 110000, month: 13200, fee: 220000 },
  { pref: "愛媛県", id: "23296", name: "えひめ結婚相談所カメリア", city: "松山市", plan: "スタンダードプラン", init: 71500, month: 16500, fee: 240000 },
  { pref: "愛媛県", id: "81174", name: "ツヴァイ松山店", city: "松山市", plan: "IBJプラン", init: 129800, month: 18700, fee: 220000 },
  { pref: "愛媛県", id: "23018", name: "オーネット松山店", city: "松山市", plan: "スタンダードプラン", init: 129800, month: 20790, fee: 220000 },
  { pref: "高知県", id: "08559", name: "アスマリ高知店", city: "高知市", plan: "プチプラン", init: 77000, month: 6820, fee: 220000 },
  { pref: "高知県", id: "63115", name: "ツーピース", city: "高知市", plan: "スタンダードプラン", init: 66000, month: 11000, fee: 220000 },
  { pref: "高知県", id: "69319", name: "結の郷", city: "高知市", plan: "ベーシック", init: 66000, month: 11000, fee: 220000 },
  { pref: "高知県", id: "43387", name: "十人十色の婚活サービス エミサキホコル", city: "高知市", plan: "スタンダードプラン", init: 77000, month: 11000, fee: 220000 },
  { pref: "高知県", id: "74836", name: "こうち結婚相談所ナナイロ", city: "高知市", plan: "アカイロコース", init: 94600, month: 8800, fee: 275000 },
  { pref: "高知県", id: "58280", name: "JTBの結婚相談所ふたり紬", city: "高知市", plan: "スタンダードプラン", init: 143000, month: 11000, fee: 220000 },
];
const IBJ_COUNT: Record<PrefKey, number> = { 徳島県: 9, 香川県: 15, 愛媛県: 12, 高知県: 6 };
const CITY_TOP: Record<PrefKey, string> = {
  徳島県: "徳島市7件・名西郡石井町1件・板野郡藍住町1件",
  香川県: "高松市9件・坂出市2件・さぬき市・三豊市・観音寺市・丸亀市各1件",
  愛媛県: "松山市8件・今治市・西条市・四国中央市・新居浜市各1件",
  高知県: "高知市6件",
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
  return { pref: p, n: t.length, min: Math.min(...t), max: Math.max(...t), med: median(t), below: t.filter((x) => x < PRIVATE.median).length };
});
const shikokuMed = median(allTotals);
const belowAll = allTotals.filter((x) => x < PRIVATE.median).length;
const sortedShops = PREFS.flatMap((p) => shops.filter((s) => s.pref === p).sort((a, b) => total(a) - total(b)));

// 四国の既存ページ（ハブ）
const hub = [
  { pref: "徳島県", links: [{ href: "/knowledge/tokushima/", name: "徳島県（マリッサとくしま・市町村の登録料補助）" }] },
  { pref: "香川県", links: [{ href: "/knowledge/takamatsu/", name: "高松市（EN-MUSUかがわ・新規半額キャンペーン）" }, { href: "/knowledge/marugame/", name: "丸亀市" }] },
  { pref: "愛媛県", links: [{ href: "/knowledge/ehime/", name: "愛媛県（えひめ結婚支援センター・市町の事業）" }] },
  { pref: "高知県", links: [{ href: "/knowledge/kochi/", name: "高知県（こうち出会いサポートセンター・登録料の助成）" }] },
];

export const metadata: Metadata = {
  title: "四国の婚活｜4県の結婚支援センターの登録料・停止状況、県別の未婚率と婚姻件数、IBJ加盟42件の1年総額",
  description:
    "四国4県の結婚支援センターの登録料と2026年12月23日時点の停止状況を、県と各センターの公式情報で比較しています。令和7年国勢調査の県別未婚率、2025年の婚姻件数、IBJ加盟相談所42件の1年総額も当サイトで集計しています。",
  alternates: { canonical: "/knowledge/shikoku/" },
};

const faqs = [
  {
    q: "四国4県の結婚支援センターは、いま利用できますか？",
    a: "2026年12月23日に当サイトが確認したところ、徳島県・香川県・愛媛県・高知県の4県とも、センターのホームページとマッチングシステムを一時停止しています。徳島県は12月8日18時から、香川県と高知県は同日17時から停止しており、愛媛県は県のページに開始日の記載がありません。いずれも再開の時期は未定とされています。徳島・香川・高知の3県は、他県での不正アクセス事案を受けた予防的な措置で、自県のシステムでは不正アクセスは確認されていないと説明しています。",
  },
  {
    q: "四国4県のセンターの登録料はいくらですか？",
    a: "通常稼働時の登録料は、4県とも2年間で10,000円です。香川県は2027年3月31日までに登録期間が始まる新規会員を5,000円とするキャンペーンを実施しており、高知県には20代・30代が選べる半年3,000円のコースがあります。お見合い（お引合せ）のたびに1人2,000円がかかる点も4県で共通しています。成婚料はかかりません。",
  },
  {
    q: "停止中に登録していた会員の期間はどうなりますか？",
    a: "徳島県・香川県・高知県は、停止期間分の会員期間を延長し、お引合せの回答期限なども停止日数分を確保すると案内しています。愛媛県は、停止期間に応じて会員期間を延長する方針としています（県の12月24日更新のページ・12月25日確認）。決まっているお引合せやイベントについては、各センターの電話窓口に問い合わせるよう案内されています。",
  },
  {
    q: "四国で未婚率が高いのはどの県ですか？",
    a: "令和7年国勢調査（不詳補完値）によると、25〜39歳の未婚率は、男性・女性とも高知県が最も高く（男性57.2%・女性44.6%）、香川県が最も低い値です（男性53.0%・女性40.8%）。4県とも、女性の未婚率は全国（46.7%）を下回っています。25〜39歳の未婚女性100人に対する未婚男性は、香川県が141.3人で4県の中で最も多く、全国は128.9人です（当サイト算出）。",
  },
  {
    q: "四国でIBJに加盟している結婚相談所は何件ありますか？",
    a: `2026年12月23日時点のIBJの県別ページでは、徳島県9件、香川県15件、愛媛県12件、高知県6件の計42件です。各相談所の代表的なプランで計算した1年総額（入会時の支払い＋月会費12か月分＋成婚料）の中央値は、四国全体で${yen(shikokuMed)}で、当サイトが実査した民間22社の中央値（399,200円）とほぼ同じ水準です（当サイト集計）。`,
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
  headline: "四国の婚活：4県の結婚支援センターの登録料と停止状況、県別の未婚率・婚姻件数、IBJ加盟相談所の1年総額",
  description:
    "徳島県・香川県・愛媛県・高知県の結婚支援センターの登録料・登録期間・お引合せ費用と2026年12月23日時点の停止状況、令和7年国勢調査による県別の未婚率、人口動態統計による婚姻件数、IBJ加盟相談所42件の1年総額の集計を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shikoku/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "四国の婚活・4県の比較", item: "https://mu-su-bi-ba.com/knowledge/shikoku/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tr = "border-t border-[#E5DCCF] align-top";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const note = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const dot = <span className="text-[#A08447] shrink-0">●</span>;

export default function KnowledgeShikoku() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "四国の婚活・4県の比較" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          四国の婚活：4県の結婚支援センターの登録料と停止状況、県別の未婚率・婚姻件数とIBJ加盟相談所の1年総額
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（結婚支援センターは同日に各センターと県の公式サイト、未婚率は令和7年国勢調査〈不詳補完値〉、婚姻件数は厚生労働省の人口動態統計〈2025年確定数〉、相談所はIBJの県別ページと各相談所ページで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />四国4県の結婚支援センターは、2026年12月23日時点で4県とも停止しています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2">{dot}<span><strong>徳島・香川・高知は2026年12月8日から、愛媛も県のページでシステムの一時停止を案内しています</strong>。再開の時期は4県とも未定です。4県とも、停止期間に応じて会員期間を延長する方針を示しています。</span></li>
            <li className="flex gap-2">{dot}<span>通常稼働時の登録料は<strong>4県とも2年間10,000円</strong>で、お引合せは1人2,000円、成婚料はかかりません。香川県は2027年3月31日まで新規会員を5,000円、高知県は20代・30代に半年3,000円のコースを設けています。</span></li>
            <li className="flex gap-2">{dot}<span>25〜39歳の未婚率は<strong>高知県が男女とも最も高く、香川県が最も低い</strong>値です。4県とも女性の未婚率は全国を下回り、未婚男性が未婚女性より多い傾向は全国より強く出ています。</span></li>
            <li className="flex gap-2">{dot}<span>2025年の婚姻件数は4県計{num(shikoku.y2025)}件で、前年比{rate(shikoku.y2025, shikoku.y2024)}（全国は{rate(NATIONAL.y2025, NATIONAL.y2024)}）、2019年比{rate(shikoku.y2025, shikoku.y2019)}（全国は{rate(NATIONAL.y2025, NATIONAL.y2019)}）です。前年より増えたのは愛媛県だけです。</span></li>
            <li className="flex gap-2">{dot}<span>IBJ加盟の結婚相談所は<strong>4県で計{shops.length}件</strong>、1年総額の中央値は{yen(shikokuMed)}です。県別の中央値は徳島県が最も低く、愛媛県と高知県は42万円台です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>4県の結婚支援センターの稼働状況（{CHECKED}確認）</h2>
          <div className={body}>
            <p>
              2026年12月7日に新潟県の婚活マッチングシステムで不正アクセスが見つかって以降、各地の結婚支援センターでシステムの停止が続いています。当サイトが{CHECKED}に四国4県のセンターの公式サイトを開いたところ、4県ともシステムメンテナンスのお知らせだけが表示され、通常のページは閲覧できませんでした。各県の発表は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={`${th} min-w-[180px]`}>センター</th><th className={th}>停止の開始</th><th className={th}>県・センターの説明</th><th className={th}>停止中の扱い</th><th className={th}>問い合わせ先</th></tr></thead>
                <tbody>
                  {stops.map((s) => (
                    <tr key={s.pref} className={tr}>
                      <td className={`${td} whitespace-nowrap`}>{s.pref}</td>
                      <td className={td}>{s.center}</td>
                      <td className={td}>{s.since}</td>
                      <td className={td}>{s.detail}</td>
                      <td className={td}>{s.keep}</td>
                      <td className={`${td} whitespace-nowrap`}>{s.tel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              停止中も、徳島県と高知県は出会いイベントの募集を県のホームページで続けています。{CHECKED}時点で、徳島県のページには2027年1〜2月のイベント・セミナーが掲載中8件・近日掲載予定3件、高知県のページには2027年1〜2月のイベント5件（参加費1,000円〜5,000円）が掲載されています。香川県は、募集中だったイベントの受付を中止し、開催の可否を検討中としています。愛媛県のイベントの扱いは、県のページでは確認できませんでした。
            </p>
            <p>
              当サイトでは、停止の事実と各県の説明だけを掲載し、再開時期の見通しは記載していません。登録や更新を予定している方は、各センターの電話窓口か県のページで最新の状況をご確認ください。ほかの地域の停止状況は<Link href="/knowledge/ai-konkatsu-jichitai/" className="underline">自治体のAI婚活のページ</Link>で整理しています。
            </p>
            <p className={note}>出典：{stops.map((s, i) => (<span key={s.pref}>{i > 0 && "・"}<a href={s.src.url} {...ext}>{s.src.label}</a></span>))}・<a href={KG_PREF_URL} {...ext}>香川県「かがわ縁結び支援センター(EN-MUSUかがわ)」</a>・<a href="https://www.pref.ehime.jp/page/167494.html" {...ext}>愛媛県「えひめ結婚支援センターにおける会員情報について」（2026年12月24日更新・12月25日確認）</a>・<a href={KC_EVENT_URL} {...ext}>高知県「『こうちで恋しよ!!応援サイト』システムメンテナンス中の婚活イベントについて」（2026年12月23日更新）</a>・各センターの公式サイト（<a href={TK_TOP_URL} {...ext}>徳島</a>・<a href={KG_TOP_URL} {...ext}>香川</a>・<a href={EH_TOP_URL} {...ext}>愛媛</a>・<a href={KC_TOP_URL} {...ext}>高知</a>）（いずれも{CHECKED}確認）。イベントの件数は同日の掲載数で、日々変わります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>4県のセンターの登録料・登録期間・お引合せ費用（通常稼働時）</h2>
          <div className={body}>
            <p>
              センターの公式サイトが停止中のため、登録料と登録期間は、県のホームページと県の委託仕様書などで{CHECKED}に確認しました。県の資料に記載のない項目は、停止前に保存された公式ページで確認しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={`${th} min-w-[200px]`}>登録料</th><th className={th}>登録期間</th><th className={th}>お引合せ費用</th><th className={th}>補足</th><th className={th}>登録料の出典</th></tr></thead>
                <tbody>
                  {fees.map((f) => (
                    <tr key={f.pref} className={tr}>
                      <td className={`${td} whitespace-nowrap`}>{f.pref}</td>
                      <td className={td}>{f.fee}</td>
                      <td className={td}>{f.term}</td>
                      <td className={td}>{f.meet}</td>
                      <td className={td}>{f.note}</td>
                      <td className={td}><a href={f.url} {...ext}>{f.src}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              4県とも、登録料は2年間で10,000円、お引合せのたびに1人2,000円という同じ形です。1年以内にお引合せを5回して成婚した場合の費用は、登録料10,000円と2,000円×5回で20,000円です（当サイト算出）。差が出るのは期間限定の割引で、香川県は新規会員の登録料を半額の5,000円とするキャンペーンを2027年3月31日まで実施しています。高知県の半年コース（3,000円）は、20代・30代の方に限られたコースです。
            </p>
            <p>
              市町村による登録料の補助は県ごとに異なります。徳島県・香川県・高知県の市町村の補助と、愛媛県の市町の結婚支援事業は、各県のページで整理しています（後掲の「県別の詳しいページ」をご覧ください）。
            </p>
            <p className={note}>出典：<a href={TK_SPEC_URL} {...ext}>徳島県「令和8年度とくしまマリッジサポートセンター運営事業委託業務 仕様書」（PDF）</a>・<a href={TK_FEE_NEWS_URL} {...ext}>マリッサとくしま「お引合せ料価格改定のお知らせ」（2026年3月5日の保存版）</a>・<a href={KG_CAMPAIGN_URL} {...ext}>香川県「開設10周年記念キャンペーン」</a>・<a href={KG_TERMS_URL} {...ext}>EN-MUSUかがわ「縁結びマッチング 利用規約」（2026年7月15日の保存版）</a>・<a href={EH_PREF_URL} {...ext}>愛媛県「えひめ結婚支援センターについて」</a>・<a href={KC_MATCHING_URL} {...ext}>「高知で恋しよ!!マッチング」（2026年10月11日の保存版）</a>（{CHECKED}確認）。愛媛県のお引合せ費用は、当サイトが<Link href="/knowledge/ehime/" className="underline">愛媛県のページ</Link>の作成時（2026年12月6日）にセンターの公式サイトで確認した額です。保存版はインターネットアーカイブ（Wayback Machine）に保存された公式ページで、停止後に金額が変わっている可能性があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>4県の未婚率（令和7年国勢調査）</h2>
          <div className={body}>
            <p>
              令和7年国勢調査の不詳補完値から、四国4県と全国の年齢別の未婚率を転記しました。右端の列は、25〜39歳の未婚女性100人に対する未婚男性の人数で、当サイトが未婚者数から算出しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left"><th className={th} rowSpan={2}>県</th><th className={th} colSpan={4}>男性の未婚率</th><th className={th} colSpan={4}>女性の未婚率</th><th className={th} rowSpan={2}>未婚女性100人あたりの未婚男性（25〜39歳）</th></tr>
                  <tr className="bg-[#FAF7F2] text-left">
                    {["25〜29歳", "30〜34歳", "35〜39歳", "25〜39歳", "25〜29歳", "30〜34歳", "35〜39歳", "25〜39歳"].map((a, i) => (<th key={i} className={`${th} whitespace-nowrap`}>{a}</th>))}
                  </tr>
                </thead>
                <tbody>
                  {unmarried.map((u) => (
                    <tr key={u.pref} className={tr}>
                      <td className={`${td} whitespace-nowrap`}>{u.pref}</td>
                      {u.m.map((v, i) => (<td key={`m${i}`} className={td}>{v.toFixed(1)}%</td>))}
                      {u.f.map((v, i) => (<td key={`f${i}`} className={td}>{v.toFixed(1)}%</td>))}
                      <td className={td}>{pct(u.mN, u.fN)}人（{num(u.mN)}人／{num(u.fN)}人）</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              25〜39歳の未婚率は、男女とも高知県が4県の中で最も高く（男性57.2%・女性44.6%）、香川県が最も低い値です（男性53.0%・女性40.8%）。女性は4県とも全国の46.7%を下回り、男性も4県とも全国の57.4%以下です。年齢別に見ると、35〜39歳の男性は高知県（45.0%）と徳島県（43.7%）が全国の41.7%を上回っています。
            </p>
            <p>
              未婚の男女の人数の差は、全国より大きく出ています。25〜39歳の未婚女性100人に対する未婚男性は、全国の128.9人に対して、香川県141.3人、徳島県136.8人、高知県135.1人、愛媛県133.0人です（当サイト算出）。県の中で同年代のお相手を探す場合、男性にとっては候補が限られやすく、女性にとっては候補が比較的多い状況といえます。ただし、実際の出会いは県外の方や年齢差のある方とのものも含むため、目安としてご覧ください。
            </p>
            <p className={note}>出典：総務省「令和7年国勢調査 人口等基本集計（不詳補完値）」<a href={CENSUS_URL} {...ext}>第4-3表 男女、年齢（5歳階級）、配偶関係、国籍総数か日本人別人口及び平均年齢（15歳以上）</a>（e-Stat、2026年9月29日公開、{CHECKED}確認）。国籍総数の値で、未婚率は未婚者数÷総数です。25〜39歳は3つの年齢階級を合計して当サイトが算出しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>4県の婚姻件数（2025年確定数）</h2>
          <div className={body}>
            <p>
              厚生労働省の人口動態統計（2025年確定数）から、四国4県の婚姻件数を転記しました。県は届出時の夫の住所により分類されています。前年差・増減率・四国に占める割合は当サイトが算出しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={th}>2025年</th><th className={th}>2024年</th><th className={th}>前年差（増減率）</th><th className={th}>2019年</th><th className={th}>2019年比</th><th className={th}>四国に占める割合</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.pref} className={tr}>
                      <td className={`${td} whitespace-nowrap`}>{m.pref}</td>
                      <td className={td}>{num(m.y2025)}件</td>
                      <td className={td}>{num(m.y2024)}件</td>
                      <td className={td}>{sdiff(m.y2025, m.y2024)}（{rate(m.y2025, m.y2024)}）</td>
                      <td className={td}>{num(m.y2019)}件</td>
                      <td className={td}>{rate(m.y2025, m.y2019)}</td>
                      <td className={td}>{pct(m.y2025, shikoku.y2025)}%</td>
                    </tr>
                  ))}
                  <tr className={tr}>
                    <td className={`${td} whitespace-nowrap`}>四国計</td>
                    <td className={td}>{num(shikoku.y2025)}件</td>
                    <td className={td}>{num(shikoku.y2024)}件</td>
                    <td className={td}>{sdiff(shikoku.y2025, shikoku.y2024)}（{rate(shikoku.y2025, shikoku.y2024)}）</td>
                    <td className={td}>{num(shikoku.y2019)}件</td>
                    <td className={td}>{rate(shikoku.y2025, shikoku.y2019)}</td>
                    <td className={td}>全国の{((shikoku.y2025 / NATIONAL.y2025) * 100).toFixed(2)}%</td>
                  </tr>
                  <tr className={tr}>
                    <td className={`${td} whitespace-nowrap`}>全国</td>
                    <td className={td}>{num(NATIONAL.y2025)}件</td>
                    <td className={td}>{num(NATIONAL.y2024)}件</td>
                    <td className={td}>{sdiff(NATIONAL.y2025, NATIONAL.y2024)}（{rate(NATIONAL.y2025, NATIONAL.y2024)}）</td>
                    <td className={td}>{num(NATIONAL.y2019)}件</td>
                    <td className={td}>{rate(NATIONAL.y2025, NATIONAL.y2019)}</td>
                    <td className={td}>—</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              2025年は全国の婚姻件数が前年より増えた一方で、四国4県の合計は{num(shikoku.y2024 - shikoku.y2025)}件減りました。前年より増えたのは愛媛県（+25件）だけで、高知県（−5.8%）と徳島県（−4.8%）の減少が目立ちます。2019年と比べると、4県とも23〜26%減っており、全国の減少率（18.3%）を上回っています（当サイト算出）。
            </p>
            <p className={note}>出典：厚生労働省「令和7年 人口動態統計（確定数）」上巻 婚姻 <a href={VITAL_URL} {...ext}>第9.1表 都道府県別にみた年次別婚姻件数</a>（e-Stat、CSV、{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>4県のIBJ加盟相談所の件数と1年総額（当サイト集計）</h2>
          <div className={body}>
            <p>
              県のセンターが停止している間に、担当者の支援を受けて活動できるのが民間の結婚相談所です。日本結婚相談所連盟（IBJ）の県別ページに掲載されている加盟相談所を{CHECKED}に数え、各相談所のページの料金プランから1年総額を計算しました。1年総額は「入会時の支払い＋月会費×12＋成婚料」（税込）で、お見合い料は含めていません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={th}>加盟相談所</th><th className={`${th} min-w-[220px]`}>所在地の内訳</th><th className={th}>1年総額の範囲</th><th className={th}>中央値</th><th className={th}>399,200円未満の件数</th></tr></thead>
                <tbody>
                  {byPref.map((b) => (
                    <tr key={b.pref} className={tr}>
                      <td className={`${td} whitespace-nowrap`}>{b.pref}</td>
                      <td className={td}><a href={`${IBJ}/${SLUG[b.pref]}/`} {...ext}>{IBJ_COUNT[b.pref]}件</a></td>
                      <td className={td}>{CITY_TOP[b.pref]}</td>
                      <td className={td}>{yen(b.min)}〜{yen(b.max)}</td>
                      <td className={td}>{yen(b.med)}</td>
                      <td className={td}>{b.below}件</td>
                    </tr>
                  ))}
                  <tr className={tr}>
                    <td className={`${td} whitespace-nowrap`}>四国計</td>
                    <td className={td}>{shops.length}件</td>
                    <td className={td}>—</td>
                    <td className={td}>{yen(Math.min(...allTotals))}〜{yen(Math.max(...allTotals))}</td>
                    <td className={td}>{yen(shikokuMed)}</td>
                    <td className={td}>{belowAll}件</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              1年総額の中央値は、徳島県が{yen(byPref[0].med)}で4県の中で最も低く、9件中{byPref[0].below}件が当サイト実査の民間{PRIVATE.count}社の中央値（{yen(PRIVATE.median)}）を下回ります。愛媛県（{yen(byPref[2].med)}）と高知県（{yen(byPref[3].med)}）は40万円を超えています。成婚料は42件中27件が220,000円で、各社の差は主に入会時の支払いと月会費から生じています（当サイト集計）。
            </p>
            <p>
              相談所の所在地は県庁所在市に集中しており、高知県の6件はすべて高知市、愛媛県は12件中8件が松山市です。郡部や県境の地域にお住まいの方は、<Link href="/compare/online/" className="underline">オンライン対応の結婚相談所</Link>も比較の対象になります。全国の主な相談所の料金は<Link href="/knowledge/cost/" className="underline">結婚相談所の料金のページ</Link>で、当サイトが実査した{PRIVATE.count}社の1年総額（{yen(PRIVATE.min)}〜{yen(PRIVATE.max)}）を掲載しています。
            </p>

            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">相談所別の代表プランと1年総額</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={`${th} min-w-[200px]`}>相談所</th><th className={th}>所在地</th><th className={`${th} min-w-[140px]`}>代表プラン</th><th className={th}>入会時</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {sortedShops.map((s) => (
                    <tr key={s.id} className={tr}>
                      <td className={`${td} whitespace-nowrap`}>{s.pref}</td>
                      <td className={td}><a href={`${IBJ}/${SLUG[s.pref]}/${s.id}/`} {...ext}>{s.name}</a></td>
                      <td className={`${td} whitespace-nowrap`}>{s.city}</td>
                      <td className={td}>{s.plan}</td>
                      <td className={`${td} whitespace-nowrap`}>{yen(s.init)}</td>
                      <td className={`${td} whitespace-nowrap`}>{yen(s.month)}</td>
                      <td className={`${td} whitespace-nowrap`}>{yen(s.fee)}</td>
                      <td className={`${td} whitespace-nowrap`}>{yen(total(s))}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={note}>出典：IBJ「<a href={`${IBJ}/tokushima/`} {...ext}>徳島県</a>・<a href={`${IBJ}/kagawa/`} {...ext}>香川県</a>・<a href={`${IBJ}/ehime/`} {...ext}>愛媛県</a>・<a href={`${IBJ}/kochi/`} {...ext}>高知県</a>のおすすめ結婚相談所一覧」と各相談所のページ（{CHECKED}確認、表示はすべて税込）。代表プランは、年齢・性別・属性などの条件がないプランのうち1年総額が最も低いものです。20代限定・50歳以上・女性向け・再婚向け・工学部卒業者向け・法人向けのプランと、6か月の短期コース（ウィンクブライダル）は除外しました。アスマリ高知店のプチプランは公式サイトの店舗ページの金額（入会金44,000円・登録料33,000円・月会費6,820円・成婚料200,000円〈税抜〉）と一致しました。オーネットの3店はIBJの掲載額（スタンダードプラン）が公式の店舗ページと一致しましたが、公式にはより安いアクティブプラン（入会時99,000円・月会費13,200円）もあり、同プランで計算した場合も四国全体の中央値は変わりません。その他の相談所の金額は、各社の公式サイトとの照合までは行っていません。お見合い料（0円〜11,000円）や写真撮影料などは別途かかる場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>センターと民間の結婚相談所の費用の比較</h2>
          <div className={body}>
            <p>
              1年以内に成婚して退会した場合の費用を、同じ条件で並べました。センターの金額は、お引合せを5回行った場合の当サイトの計算値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>1年以内に成婚した場合の費用</th><th className={th}>内訳</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>4県の結婚支援センター（通常稼働時）</td><td className={td}>20,000円（香川県の半額キャンペーン適用時は15,000円）</td><td className={td}>登録料10,000円＋お引合せ2,000円×5回。成婚料なし</td></tr>
                  <tr className={tr}><td className={td}>四国のIBJ加盟相談所（{shops.length}件）</td><td className={td}>{yen(Math.min(...allTotals))}〜{yen(Math.max(...allTotals))}（中央値{yen(shikokuMed)}）</td><td className={td}>入会時の支払い＋月会費12か月分＋成婚料（代表プラン）</td></tr>
                  <tr className={tr}><td className={td}>当サイト実査の民間の結婚相談所（{PRIVATE.count}社）</td><td className={td}>{yen(PRIVATE.min)}〜{yen(PRIVATE.max)}（中央値{yen(PRIVATE.median)}）</td><td className={td}>入会時の支払い＋月会費12か月分＋成婚料</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用だけを比べると、センターは民間の結婚相談所の約20分の1です。ただし、2026年12月23日時点では4県ともセンターのシステムが停止しており、新規登録やお相手の検索ができません。再開を待つ間に活動を始めたい方は、民間の結婚相談所の無料相談で、県内の会員数や活動の進め方を確認する方法があります。民間の相談所は担当者によるお相手の提案や交際中の相談を含む代わりに、月会費が活動期間に応じて積み上がる点を考慮して比較してください。
            </p>
            <p className={note}>※センターの費用は前掲の各県の資料、IBJ加盟相談所は前掲の当サイト集計、民間{PRIVATE.count}社は<Link href="/knowledge/cost/" className="underline">結婚相談所の料金のページ</Link>（24社のうち初期費用・月会費・成婚料の3項目を公表している{PRIVATE.count}社）によります。飲食代・交通費・独身証明書などの発行手数料は含めていません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>県別の詳しいページ</h2>
          <div className={body}>
            <p>
              各センターの入会条件・必要書類・利用の流れ、市町村の登録料補助などは、次の県別のページで整理しています。各ページの内容は作成時点の確認であり、停止状況は本ページの{CHECKED}の確認が新しい情報です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={th}>当サイトのページ</th></tr></thead>
                <tbody>
                  {hub.map((h) => (
                    <tr key={h.pref} className={tr}>
                      <td className={`${td} whitespace-nowrap`}>{h.pref}</td>
                      <td className={td}>
                        {h.links.map((l, i) => (
                          <span key={l.href}>
                            {i > 0 && "・"}
                            <Link href={l.href} className="underline">{l.name}</Link>
                          </span>
                        ))}
                      </td>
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
              <li className="flex gap-2">{dot}<span>4県のセンターの公式サイトが停止中のため、{CHECKED}時点の公式サイト上の料金表、会員数・成婚数の最新値は確認できませんでした。お引合せ費用は、停止前に保存された公式ページと当サイトの過去の確認内容によります。</span></li>
              <li className="flex gap-2">{dot}<span>愛媛県のセンターの停止開始日は、県のページでは確認できませんでした。</span></li>
              <li className="flex gap-2">{dot}<span>4県のセンターの再開時期は、いずれの県も未定としており、確認できませんでした。</span></li>
              <li className="flex gap-2">{dot}<span>IBJ加盟相談所の料金は、アスマリ高知店とオーネット徳島店を除き、各社の公式サイトとの照合を行っていません。IBJに加盟していない相談所は、本ページの件数に含まれていません。</span></li>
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
            <Link href="/knowledge/tokushima/" className={pill}>徳島県の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/takamatsu/" className={pill}>高松市の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/marugame/" className={pill}>丸亀市の婚活</Link>
            <Link href="/knowledge/ehime/" className={pill}>愛媛の婚活支援</Link>
            <Link href="/knowledge/kochi/" className={pill}>高知県の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/okayama/" className={pill}>岡山県の婚活支援</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/knowledge/kansai/" className={pill}>関西の婚活・公的な結婚支援</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

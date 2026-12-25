import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-24 確認。curl で取得した公式ページ・PDF・CSV・xlsx）。
// ■「東海」の範囲：本ページでは静岡県を含む4県とした（愛知・岐阜・三重・静岡）。
// ■ 4県の結婚支援センターの稼働状況
// ・愛知：ai-mari.pref.aichi.jp は通常表示。トップページに「ウェブサイト及びマッチングシステムについては原則24時間365日利用可能」、会員数4,890名・マッチング6,542組・成婚65組（2026年11月30日時点）、停止の告知なし。
//   料金・入会条件・登録期間は「初めての方へ」「よくあるご質問」。年末年始の休所（12/29〜1/3・面談再開1/7）は 2026-12-09 のお知らせ。冬のキャンペーンは 2026-11-24 のお知らせ。
//   愛知県庁の結婚支援ページ（pref.aichi.jp）は403で取得できず、センターの公式サイトだけで確認
// ・岐阜：岐阜県「結婚支援」（2026年12月22日更新）に全システム停止・復旧時期の見込みなし・電話とメールは対応。konsapo.pref.gifu.lg.jp はシステムメンテナンスのお知らせのみ（HTTP 403）。
//   料金・おためし会員の条件は Wayback（howto 2026-06-18／news/1315 2026-10-07／entry 2026-08-16）
// ・三重：みえ出逢いサポートセンター「みえむすびサービスの一時停止について」（2026-12-08）14時30分頃から停止・再開未定。料金と登録要件は同サイト（稼働中）
//   申込者数1,519名（令和8年11月末日時点）・センター利用の成婚43組（平成26年度からの累計）はトップページの data-target 値
// ・静岡：しずおかマリッジ 臨時サイト（東海道シグマ）と PDF（2026-12-09）。12月8日16時に停止・復旧まで1〜2か月程度の見込み・入会申込は停止中・相談会は実施。
//   利用料は富士宮市（2026-11-27更新）・沼津市（2026-12-14更新）のページ。入会条件は Wayback（flow 2026-05-14）
// ■ 未婚率：総務省「令和7年国勢調査 人口等基本集計（不詳補完値）」第4-3表（e-Stat 000040506666、2026-09-29公開）。国籍総数・未婚÷総数（census_tokai.csv・ratio_tokai.csv）
// ■ 婚姻件数：厚生労働省「令和7年 人口動態統計（確定数）」上巻 婚姻 第9.1表（000040503694、fileKind=1）（vital_tokai.csv）
// ■ IBJ：www.ibjapan.com/area/{aichi,gifu,mie,shizuoka}/ の相談所数 265・43・37・50件（全件の所在地を ibj_list.csv に記録）。
//   料金は全395件ではなく、各県とも相談所IDの小さい順に30件（計120件・全276プラン）を同じ規則で抽出（ibj_plans.csv・ibj_shop_summary.csv・ibj_stats.csv、scripts/shopsummary.py）
//   代表プラン：条件のないプランのうち「入会時＋月会費×12」が最も低いもの。1年総額＝入会時＋月会費×12＋成婚料

const CHECKED = "2026年12月24日";
const ESTAT = "https://www.e-stat.go.jp/stat-search/file-download?";
const CENSUS_URL = `${ESTAT}statInfId=000040506666&fileKind=0`;
const VITAL_URL = `${ESTAT}statInfId=000040503694&fileKind=1`;
const AM = "https://ai-mari.pref.aichi.jp";
const AM_NENMATSU_URL = `${AM}/%e5%b9%b4%e6%9c%ab%e5%b9%b4%e5%a7%8b%ef%bc%9a%e4%bc%91%e6%89%80%e6%97%a5%e3%83%bb%e9%96%8b%e6%89%80%e6%97%a5%e3%81%ae%e3%81%8a%e7%9f%a5%e3%82%89%e3%81%9b-2/`;
const AM_WINTER_URL = `${AM}/%e3%81%82%e3%81%84%e3%81%a1%e7%b5%90%e5%a9%9a%e3%82%b5%e3%83%9d%e3%83%bc%e3%83%88%e3%82%bb%e3%83%b3%e3%82%bf%e3%83%bc%e3%80%8c%e3%81%82%e3%81%84%e3%83%9e%e3%83%aa%ef%bd%97%ef%bd%89%ef%bd%8e%ef%bd%94/`;
const AM_TSUSHIMA_URL = `${AM}/event/%e3%80%90%e6%84%9b%e7%9f%a5%e7%9c%8c%ef%bc%8f%e5%b2%90%e9%98%9c%e7%9c%8c%ef%bc%8f%e4%b8%89%e9%87%8d%e7%9c%8c%e3%81%ab%e5%9c%a8%e4%bd%8f%e3%81%be%e3%81%9f%e3%81%af%e5%9c%a8%e5%8b%a4%e3%81%a7%e3%80%81-3/`;
const GF_PREF_URL = "https://www.pref.gifu.lg.jp/page/8309.html";
const GF_EVENT_PDF = "https://www.pref.gifu.lg.jp/uploaded/attachment/528985.pdf";
const GF_TOP_URL = "https://konsapo.pref.gifu.lg.jp/";
const GF_HOWTO_URL = "https://web.archive.org/web/20260618052135/https://konsapo.pref.gifu.lg.jp/omisapo/howto/";
const GF_ENTRY_URL = "https://web.archive.org/web/20260816012721/https://konsapo.pref.gifu.lg.jp/omisapo/howto/entry.php";
const GF_TRIAL_URL = "https://web.archive.org/web/20261007095645/https://konsapo.pref.gifu.lg.jp/news/1315/";
const MIE = "https://deai-mie.jp";
const MIE_STOP_URL = `${MIE}/information/%e3%81%bf%e3%81%88%e3%82%80%e3%81%99%e3%81%b3%e3%82%b5%e3%83%bc%e3%83%93%e3%82%b9%e3%81%ae%e4%b8%80%e6%99%82%e5%81%9c%e6%ad%a2%e3%81%ab%e3%81%a4%e3%81%84%e3%81%a6/`;
const SZ_TMP_URL = "https://sigma-jp.co.jp/education/public/shizumari_temporary/";
const SZ_PDF_URL = "https://sigma-jp.co.jp/education/wp/wp-content/uploads/2026/12/%E3%80%90%E9%87%8D%E8%A6%81%E3%80%91%E3%81%97%E3%81%9A%E3%81%8A%E3%81%8B%E3%83%9E%E3%83%AA%E3%83%83%E3%82%B8%E3%81%8B%E3%82%89%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B.pdf";
const SZ_FUJINOMIYA_URL = "https://www.city.fujinomiya.lg.jp/1023150000/p000949.html";
const SZ_NUMAZU_URL = "https://www.city.numazu.shizuoka.jp/deai/topics/supportcenter.htm";
const SZ_FLOW_URL = "https://web.archive.org/web/20260514132455/https://www.shizuoka-msc.jp/flow/";
const SZ_PREF_URL = "https://www.pref.shizuoka.jp/kodomokyoiku/kodomokosodate/shoshika/1022150.html";
const IBJ = "https://www.ibjapan.com/area";

type PrefKey = "愛知県" | "岐阜県" | "三重県" | "静岡県";
const PREFS: PrefKey[] = ["愛知県", "岐阜県", "三重県", "静岡県"];
const SLUG: Record<PrefKey, string> = { 愛知県: "aichi", 岐阜県: "gifu", 三重県: "mie", 静岡県: "shizuoka" };

// 稼働状況（2026年12月24日確認）
const status = [
  {
    pref: "愛知県",
    center: "あいち結婚サポートセンター（あいマリ）",
    state: "稼働中",
    detail: "公式サイトに停止の告知はなく、マッチングシステムは原則24時間利用できると案内されています。相談員の対応は2026年12月29日〜2027年1月3日が休みで、オンラインの入会面談は1月7日に再開します。",
    accept: "入会申込みを受付中",
    tel: "052-898-4224",
  },
  {
    pref: "岐阜県",
    center: "ぎふマリッジサポートセンター（おみサポ・ぎふ）",
    state: "停止中",
    detail: "ホームページとマッチングシステムなどすべてのシステムを、メンテナンスのため停止しています。県は、復旧時期の見込みが立っていないとしています。停止の開始日は県のページに記載がありません。",
    accept: "電話・メールの相談は受付中",
    tel: "058-201-0141",
  },
  {
    pref: "三重県",
    center: "みえ出逢いサポートセンター（みえむすび）",
    state: "停止中",
    detail: "2026年12月8日14時30分頃から停止しています。同じ事業者が運用する他の自治体のシステムで不正アクセスが確認されたための予防的な措置で、再開日時は未定です。みえむすびでの不正アクセスや情報漏えいは確認されていないとされています。",
    accept: "センターの公式サイトは閲覧でき、イベントは募集中",
    tel: "059-355-1322",
  },
  {
    pref: "静岡県",
    center: "ふじのくに出会いサポートセンター（しずおかマリッジ）",
    state: "停止中",
    detail: "2026年12月8日16時に停止しました。12月9日の発表では、復旧まで1〜2か月程度を要する見込みとされています。しずおかマリッジでは不正アクセスの被害は確認されていないとされています。",
    accept: "入会申込みは停止中。入会前相談会と出張登録相談会は実施",
    tel: "054-252-3080",
  },
];

// 費用と登録条件（通常稼働時）
const fees = [
  { pref: "愛知県", fee: "無料", term: "2年間（本人確認が完了した月から2年後の同月末まで）", meet: "かからない（紹介料・成婚料も無料）", age: "18歳〜概ね49歳" },
  { pref: "岐阜県", fee: "無料", term: "登録する市町村の相談所などによる", meet: "停止前の公式ページに費用の記載なし（登録・利用は無料と記載）", age: "相談所ごとに異なる" },
  { pref: "三重県", fee: "無料", term: "2年間（本登録の完了日から）", meet: "かからない（地域サポーターの同席を希望する場合は1回1,000円）", age: "18歳以上" },
  { pref: "静岡県", fee: "1年10,000円・2年16,000円", term: "1年間または2年間", meet: "確認できた公式資料に記載なし", age: "20歳以上" },
];

// 県外在住者の利用
const outside = [
  { pref: "愛知県", rule: "県内在住・在勤・在学の方、または今後愛知県に移住する意思のある方", ok: "愛知県内に通勤・通学する県外在住の方、愛知県への移住を考えている方", src: { label: "あいマリ「よくあるご質問」", url: `${AM}/faq` } },
  { pref: "岐阜県", rule: "市町村の結婚相談所ごとに異なる。相談所に登録しない「おためし会員」は区分ごとに条件を設定", ok: "岐阜県での結婚を望む独身女性、県に登録した企業・団体に勤務する方、1年以内に岐阜県へUターン・Iターンする予定の県外在住の方（男女）", src: { label: "おみサポ・ぎふのおためし会員の案内（2026年10月7日の保存版）", url: GF_TRIAL_URL } },
  { pref: "三重県", rule: "県内在住・在勤・在学、または三重県にゆかりのある方", ok: "三重県内に通勤・通学する県外在住の方、三重県にゆかりのある方（ゆかりの範囲は公式ページに具体的な記載なし）", src: { label: "みえ出逢いサポートセンター「AIマッチングシステム みえむすび」", url: `${MIE}/aimatching-miemusubi/` } },
  { pref: "静岡県", rule: "県内在住・在勤、または将来的に静岡県への移住を考えている方", ok: "静岡県内に通勤する県外在住の方、静岡県への移住を考えている方", src: { label: "しずおかマリッジ「ご登録までの流れ」（2026年5月14日の保存版）", url: SZ_FLOW_URL } },
];

// 停止中も申し込める公的なイベント（2026年12月24日時点の公式掲載）
const events = [
  { date: "2027年2月7日（日）13時〜16時", name: "バレンタイン婚活パーティー", host: "愛知県津島市", who: "愛知県・岐阜県・三重県に在住または在勤の25〜39歳", fee: "男性2,500円・女性500円", cap: "男女各20名", limit: "2027年1月24日", url: AM_TSUSHIMA_URL },
  { date: "2027年2月14日（日）13時45分〜17時40分", name: "みえむすび1周年記念 大規模交流FES（なばなの里）", host: "三重県・みえ出逢いサポートセンター", who: "三重県に在住・在勤の20〜39歳", fee: "2,000円", cap: "最大200名程度（応募多数の場合は抽選）", limit: "2027年1月17日", url: `${MIE}/100-100fes/` },
];

// 未婚率（令和7年国勢調査・不詳補完値 第4-3表。未婚÷総数、%）
const unmarried: { pref: string; m: number[]; f: number[]; mN: number; fN: number }[] = [
  { pref: "愛知県", m: [75.9, 51.3, 39.7, 55.8], f: [65.0, 36.3, 24.8, 42.3], mN: 381242, fN: 259371 },
  { pref: "岐阜県", m: [75.4, 51.8, 39.2, 55.1], f: [64.7, 36.5, 24.1, 41.3], mN: 76483, fN: 53010 },
  { pref: "三重県", m: [75.2, 53.1, 40.3, 55.8], f: [64.1, 36.8, 25.0, 41.5], mN: 74038, fN: 49034 },
  { pref: "静岡県", m: [76.0, 53.3, 41.3, 56.4], f: [64.1, 37.2, 25.6, 41.6], mN: 151032, fN: 99442 },
  { pref: "全国", m: [77.1, 53.8, 41.7, 57.4], f: [68.9, 41.9, 29.7, 46.7], mN: 5758559, fN: 4466917 },
];

// 婚姻件数（人口動態統計 確定数 上巻 第9.1表）
const marriages = [
  { pref: "愛知県", y2019: 39933, y2024: 32250, y2025: 32321 },
  { pref: "岐阜県", y2019: 8227, y2024: 6263, y2025: 6051 },
  { pref: "三重県", y2019: 7743, y2024: 6095, y2025: 5906 },
  { pref: "静岡県", y2019: 15848, y2024: 12316, y2025: 12440 },
];
const NATIONAL = { y2019: 599007, y2024: 485092, y2025: 489158 };
const sum = (k: "y2019" | "y2024" | "y2025") => marriages.reduce((s, m) => s + m[k], 0);
const tokai = { y2019: sum("y2019"), y2024: sum("y2024"), y2025: sum("y2025") };

// IBJ加盟相談所の全件数と所在地（各県ページと市別ページの全件から集計）
const ibjCount: Record<PrefKey, { n: number; top: string }> = {
  愛知県: { n: 265, top: "名古屋市143件、一宮市15件、豊田市・春日井市各10件、安城市8件、豊橋市・岡崎市各7件、西尾市・半田市各6件、東海市5件、ほか26市町48件" },
  岐阜県: { n: 43, top: "岐阜市19件、大垣市5件、瑞穂市・羽島市各3件、多治見市2件、ほか11市町11件" },
  三重県: { n: 37, top: "四日市市12件、津市10件、桑名市3件、鈴鹿市・松阪市・伊勢市各2件、ほか6市町6件" },
  静岡県: { n: 50, top: "浜松市・静岡市各16件、沼津市5件、掛川市3件、三島市2件、ほか8市町8件" },
};
const IBJ_TOTAL = PREFS.reduce((s, p) => s + ibjCount[p].n, 0);

// 料金の抽出対象：各県とも相談所IDの小さい順に30件。金額は税込（IBJの掲載額。src: "o" は公式サイトの額）
type Shop = { pref: PrefKey; id: string; name: string; city: string; plan: string; init: number; month: number; fee: number; o?: boolean };
const shops: Shop[] = [
  { pref: "愛知県", id: "09152", name: "アイズストーリー", city: "安城市", plan: "オンラインストーリープラン", init: 44000, month: 8800, fee: 88000 },
  { pref: "愛知県", id: "08841", name: "結婚相談所プリヴェール", city: "名古屋市", plan: "データマッチングαコース", init: 55000, month: 7700, fee: 110000 },
  { pref: "愛知県", id: "01838", name: "Wedding Lead", city: "名古屋市", plan: "お気軽プラン", init: 33000, month: 5500, fee: 165000 },
  { pref: "愛知県", id: "13251", name: "理系のための結婚相談所 リケ婚（りけこん）", city: "刈谷市", plan: "ミニマルプラン", init: 66000, month: 9900, fee: 110000 },
  { pref: "愛知県", id: "08172", name: "マリッジサポート サンフェリーチェ", city: "安城市", plan: "マイスタイルプラン", init: 55000, month: 11000, fee: 110000 },
  { pref: "愛知県", id: "12690", name: "結婚相談所Ｃｈｅｅｒｓ", city: "豊橋市", plan: "ネット会員コース", init: 33000, month: 8800, fee: 165000 },
  { pref: "愛知県", id: "05059", name: "婚活サークル Love Assist （ラブ アシスト）", city: "蟹江町", plan: "スタンダードプラン【通常人気プラン】", init: 55000, month: 8800, fee: 165000 },
  { pref: "愛知県", id: "12118", name: "結婚相談所 AI-Link(アイリンク)", city: "常滑市", plan: "マイペースコース", init: 61600, month: 6600, fee: 198000 },
  { pref: "愛知県", id: "03459", name: "アイシンマリアージュ", city: "一宮市", plan: "ライトプラン", init: 80000, month: 5500, fee: 200000 },
  { pref: "愛知県", id: "05502", name: "TAKUMI mariage", city: "名古屋市", plan: "ベーシックプラン", init: 66000, month: 8800, fee: 198000 },
  { pref: "愛知県", id: "07537", name: "結（YUI）House 結婚相談所", city: "津島市", plan: "スタンダードプラン", init: 55000, month: 11000, fee: 187000 },
  { pref: "愛知県", id: "03316", name: "結婚相談所 HAPPY", city: "名古屋市", plan: "エコノミーコース", init: 55000, month: 8800, fee: 220000 },
  { pref: "愛知県", id: "03813", name: "婚活エージェント ごえん", city: "あま市", plan: "ごえんコース", init: 55000, month: 8800, fee: 220000 },
  { pref: "愛知県", id: "12587", name: "良縁メルシー", city: "安城市", plan: "スタンダード", init: 99000, month: 7000, fee: 200000 },
  { pref: "愛知県", id: "07503", name: "marriage concierge Sweet Suite", city: "名古屋市", plan: "ライトコース", init: 55000, month: 9900, fee: 220000 },
  { pref: "愛知県", id: "00220", name: "婚活 アフター5", city: "名古屋市", plan: "スタンダードプラン", init: 66000, month: 11000, fee: 220000 },
  { pref: "愛知県", id: "00683", name: "S-netブライダル", city: "北名古屋市", plan: "活動し放題プラン", init: 66000, month: 11000, fee: 220000 },
  { pref: "愛知県", id: "01151", name: "ブライトハーモニー", city: "名古屋市", plan: "ブライトハーモニー プラン", init: 100000, month: 10000, fee: 200000 },
  { pref: "愛知県", id: "00406", name: "婚活サロン トータルライフサポート", city: "名古屋市", plan: "アクティブプラン", init: 66000, month: 13200, fee: 220000 },
  { pref: "愛知県", id: "03554", name: "Marriage KIZUNA（日本バンケット）", city: "名古屋市", plan: "スタンダード", init: 110000, month: 11000, fee: 220000 },
  { pref: "愛知県", id: "09265", name: "きりん結婚相談所", city: "一宮市", plan: "スタンダード", init: 66000, month: 15000, fee: 220000 },
  { pref: "愛知県", id: "03531", name: "やま婚", city: "一宮市", plan: "ビギナープラン", init: 132000, month: 11000, fee: 220000 },
  { pref: "愛知県", id: "03424", name: "ブライダルサロン結衣", city: "西尾市", plan: "ゴールドコース", init: 33000, month: 16500, fee: 330000 },
  { pref: "愛知県", id: "13296", name: "結婚相談所マリリング名古屋", city: "名古屋市", plan: "コンフォート プラン", init: 143000, month: 14300, fee: 253000, o: true },
  { pref: "愛知県", id: "05900", name: "ツヴァイ名古屋店", city: "名古屋市", plan: "IBJプラン", init: 129800, month: 18700, fee: 220000 },
  { pref: "愛知県", id: "06303", name: "MORE HAPPINESS", city: "名古屋市", plan: "スタンダードコース", init: 165000, month: 16500, fee: 220000 },
  { pref: "愛知県", id: "01502", name: "オーネット名古屋店", city: "名古屋市", plan: "スタンダードプラン", init: 129800, month: 20790, fee: 220000 },
  { pref: "愛知県", id: "05126", name: "サンマリエ名古屋栄サロン", city: "名古屋市", plan: "ベーシック", init: 165000, month: 18700, fee: 220000 },
  { pref: "愛知県", id: "09445", name: "Grandeur", city: "名古屋市", plan: "ライトプラン", init: 165000, month: 16500, fee: 275000 },
  { pref: "愛知県", id: "08202", name: "ムスベル(名古屋店)", city: "名古屋市", plan: "カジュアルコース", init: 214500, month: 16500, fee: 330000 },
  { pref: "岐阜県", id: "68136", name: "結婚サロンゆめかなえ", city: "岐阜市", plan: "お見合い重視プラン", init: 50000, month: 7000, fee: 124000 },
  { pref: "岐阜県", id: "00610", name: "IVY Link結婚相談所", city: "岐阜市", plan: "ライトプラン", init: 60000, month: 6600, fee: 165000 },
  { pref: "岐阜県", id: "25157", name: "婚活相談 ゆかりのおむすび", city: "大垣市", plan: "しおおむすび", init: 80000, month: 7000, fee: 165000 },
  { pref: "岐阜県", id: "20842", name: "マリッジランド", city: "岐阜市", plan: "30代(30～34歳)コース", init: 55000, month: 15400, fee: 110000 },
  { pref: "岐阜県", id: "29292", name: "あいのキューピッド屋", city: "岐阜市", plan: "ライトプラン", init: 50000, month: 10000, fee: 200000 },
  { pref: "岐阜県", id: "62067", name: "ANGEL", city: "各務原市", plan: "ゴールド", init: 110000, month: 13200, fee: 110000 },
  { pref: "岐阜県", id: "65088", name: "婚活サポート LIF BRIDAL", city: "岐阜市", plan: "ベーシックプラン", init: 77000, month: 7700, fee: 220000 },
  { pref: "岐阜県", id: "29329", name: "結婚相談所 しあわせ物語", city: "垂井町", plan: "はじめのいっぽ物語", init: 66000, month: 8800, fee: 220000 },
  { pref: "岐阜県", id: "10540", name: "岐阜結婚サポート Fortuna (フォルトゥーナ)", city: "岐阜市", plan: "スタンダードプラン", init: 55000, month: 11000, fee: 220000 },
  { pref: "岐阜県", id: "27708", name: "マリッジボヌール", city: "美濃加茂市", plan: "セルフプラン", init: 70000, month: 10000, fee: 220000 },
  { pref: "岐阜県", id: "74431", name: "ICHIGEI", city: "飛騨市", plan: "ライトコース", init: 99000, month: 7700, fee: 220000 },
  { pref: "岐阜県", id: "36516", name: "Coral Mariage", city: "多治見市", plan: "ライトプラン", init: 88000, month: 9900, fee: 220000 },
  { pref: "岐阜県", id: "73568", name: "世界に一つだけの縁結び", city: "岐阜市", plan: "結香コンシェルジュプラン", init: 88000, month: 10000, fee: 220000 },
  { pref: "岐阜県", id: "02961", name: "マリッジラボ", city: "岐阜市", plan: "スマートプラン", init: 88000, month: 12100, fee: 198000 },
  { pref: "岐阜県", id: "33393", name: "ブライダルサロンZERO岐阜店", city: "岐阜市", plan: "ベーシックプラン", init: 88000, month: 11000, fee: 220000 },
  { pref: "岐阜県", id: "51605", name: "結婚相談所こころ家", city: "大垣市", plan: "プラン①", init: 110000, month: 11000, fee: 198000, o: true },
  { pref: "岐阜県", id: "52468", name: "結婚相談所 アーネクト", city: "岐阜市", plan: "カジュアルコース", init: 121000, month: 8800, fee: 220000 },
  { pref: "岐阜県", id: "23524", name: "岐阜結婚相談所なかむら", city: "大垣市", plan: "スタンダードプラン", init: 99000, month: 11000, fee: 220000 },
  { pref: "岐阜県", id: "40023", name: "A.D.M.マリアージュ", city: "岐阜市", plan: "Eコース(1年コース）", init: 100000, month: 11000, fee: 220000 },
  { pref: "岐阜県", id: "16484", name: "ピアハピ", city: "羽島市", plan: "スタンダードプラン", init: 110000, month: 11000, fee: 220000 },
  { pref: "岐阜県", id: "26442", name: "ミューコネクト", city: "大垣市", plan: "IBJ スタンダード", init: 110000, month: 11000, fee: 220000 },
  { pref: "岐阜県", id: "36160", name: "婚活サロン愛結縁〜aiyuien〜", city: "瑞穂市", plan: "ベーシックプラン", init: 110000, month: 11000, fee: 220000 },
  { pref: "岐阜県", id: "53115", name: "Rinマリアージュ", city: "多治見市", plan: "スタンダードコース", init: 110000, month: 11000, fee: 220000 },
  { pref: "岐阜県", id: "68154", name: "縁結び案内どころ ミチシルベ", city: "笠松町", plan: "ミチシルベプラン", init: 110000, month: 13200, fee: 198000 },
  { pref: "岐阜県", id: "22487", name: "出雲の結い処 福むすび", city: "羽島市", plan: "吉プラン", init: 121000, month: 11000, fee: 220000 },
  { pref: "岐阜県", id: "47709", name: "Twin Heart", city: "関市", plan: "スタンダードコース", init: 165000, month: 11000, fee: 220000 },
  { pref: "岐阜県", id: "64068", name: "ジャパンウェディング", city: "岐阜市", plan: "ベーシック", init: 110000, month: 11000, fee: 330000 },
  { pref: "岐阜県", id: "19221", name: "ツヴァイ岐阜店", city: "岐阜市", plan: "IBJプラン", init: 129800, month: 18700, fee: 220000 },
  { pref: "岐阜県", id: "04557", name: "ウメショウ結婚相談所カノン", city: "瑞穂市", plan: "基本コース", init: 132000, month: 11000, fee: 330000 },
  { pref: "岐阜県", id: "14946", name: "結婚相談所 しあわせのランプ", city: "瑞穂市", plan: "エクセレントコース", init: 165000, month: 22000, fee: 265000 },
  { pref: "三重県", id: "13780", name: "恋活婚活のミカタ", city: "津市", plan: "婚活Bプラン", init: 44000, month: 5500, fee: 220000 },
  { pref: "三重県", id: "26360", name: "L'avenir～ラヴニール～", city: "亀山市", plan: "マイペースプラン", init: 55000, month: 5500, fee: 220000, o: true },
  { pref: "三重県", id: "33799", name: "Happy Wedding 花時計", city: "津市", plan: "花時計スマイルコース", init: 55000, month: 6600, fee: 220000 },
  { pref: "三重県", id: "69220", name: "Ｍarysta伊勢", city: "伊勢市", plan: "ライトプラン", init: 68000, month: 8000, fee: 198000 },
  { pref: "三重県", id: "29986", name: "ヒトトキラボ", city: "四日市市", plan: "トレジャープラン", init: 99000, month: 5500, fee: 200000 },
  { pref: "三重県", id: "29848", name: "三重結婚サポート 三重で結婚しよう", city: "桑名市", plan: "安心プラン", init: 48800, month: 10880, fee: 188000 },
  { pref: "三重県", id: "15825", name: "ブライダルサロン未来応援", city: "四日市市", plan: "シンプルプラン", init: 55000, month: 8800, fee: 220000 },
  { pref: "三重県", id: "77795", name: "婚活恋活プロデュース Color Labo", city: "津市", plan: "ベーシックプラン（女性におススメ）", init: 55000, month: 8800, fee: 220000 },
  { pref: "三重県", id: "34162", name: "アンジュ ブライダル", city: "津市", plan: "アンジュAプラン", init: 54450, month: 8800, fee: 231000 },
  { pref: "三重県", id: "03385", name: "アンコール", city: "紀北町", plan: "ライトコース", init: 66000, month: 8800, fee: 220000 },
  { pref: "三重県", id: "47485", name: "EBA 結婚相談所", city: "四日市市", plan: "スタンダードプラン", init: 110000, month: 5500, fee: 220000, o: true },
  { pref: "三重県", id: "78114", name: "結婚相談所 ザベストマリアージュ", city: "伊勢市", plan: "アクティブコース", init: 50600, month: 10450, fee: 220000 },
  { pref: "三重県", id: "87316", name: "結婚相談所 Coco Bridal（ココブライダル）", city: "津市", plan: "Coco婚活コース", init: 44000, month: 11000, fee: 220000 },
  { pref: "三重県", id: "88105", name: "みえ婚", city: "四日市市", plan: "プレミアムプラン", init: 77000, month: 13200, fee: 165000 },
  { pref: "三重県", id: "55020", name: "HAPPY CREATE mie-fu", city: "津市", plan: "みえふぅコース", init: 49500, month: 11000, fee: 220000 },
  { pref: "三重県", id: "22580", name: "DOGROW marriage", city: "四日市市", plan: "スタンダード", init: 55000, month: 11000, fee: 220000 },
  { pref: "三重県", id: "69751", name: "FLELT MARIAGE", city: "四日市市", plan: "FLELT MARIAGEプラン", init: 55000, month: 11000, fee: 220000, o: true },
  { pref: "三重県", id: "09784", name: "婚活サロン 鈴鹿", city: "鈴鹿市", plan: "スタンダードコース", init: 66000, month: 11000, fee: 220000 },
  { pref: "三重県", id: "36114", name: "婚活サロンH&B", city: "松阪市", plan: "スタンダードプラン", init: 66000, month: 11000, fee: 220000 },
  { pref: "三重県", id: "47573", name: "Dating Agency ～結～", city: "鈴鹿市", plan: "スタンダードプラン", init: 66000, month: 11000, fee: 220000 },
  { pref: "三重県", id: "48747", name: "nicoマリッジ", city: "津市", plan: "成果報酬型のシンプルな料金プラン", init: 66000, month: 11000, fee: 220000 },
  { pref: "三重県", id: "81286", name: "マリッジサポートBBI", city: "四日市市", plan: "イチオシ！プレミアムプラン", init: 66000, month: 11000, fee: 220000 },
  { pref: "三重県", id: "82367", name: "三重婚活 いいとも！", city: "菰野町", plan: "B（ベーシック）コース", init: 66000, month: 11000, fee: 220000 },
  { pref: "三重県", id: "63587", name: "結婚相談所 HALEKOKO", city: "四日市市", plan: "スタンダードプラン", init: 77000, month: 11000, fee: 220000 },
  { pref: "三重県", id: "37932", name: "三重いなべ 結婚相談所 あおぞらmarry", city: "いなべ市", plan: "マイペースサポートプラン", init: 88000, month: 11000, fee: 220000 },
  { pref: "三重県", id: "48838", name: "HAPPYGATE", city: "名張市", plan: "デラックスプラン", init: 22000, month: 16500, fee: 220000 },
  { pref: "三重県", id: "12033", name: "ラヴィエンス", city: "伊賀市", plan: "プレミアムコース", init: 49800, month: 10800, fee: 270000 },
  { pref: "三重県", id: "27654", name: "三十三マリッジプラザ", city: "松阪市", plan: "マリッジプラン", init: 110000, month: 11000, fee: 220000 },
  { pref: "三重県", id: "33674", name: "結婚相談所アニバーサリー", city: "桑名市", plan: "ライトプラン", init: 88000, month: 11000, fee: 275000 },
  { pref: "三重県", id: "47022", name: "マリッジ設計 幸せ図鑑", city: "津市", plan: "特典なしプラン", init: 71500, month: 16500, fee: 275000, o: true },
  { pref: "静岡県", id: "27548", name: "ラポールアンカー", city: "静岡市", plan: "シンプルプラン", init: 79800, month: 4800, fee: 112200 },
  { pref: "静岡県", id: "24196", name: "Angelic（エンジェリック）", city: "浜松市", plan: "ライトプラン", init: 55000, month: 5900, fee: 190000 },
  { pref: "静岡県", id: "14556", name: "静岡婚活コンシェルジュ", city: "静岡市", plan: "スタンダードコース", init: 66000, month: 8800, fee: 165000 },
  { pref: "静岡県", id: "22026", name: "ふるみ結婚相談所", city: "浜松市", plan: "セミサポートコース", init: 66000, month: 8800, fee: 165000 },
  { pref: "静岡県", id: "07987", name: "uno two", city: "静岡市", plan: "IBJサイト限定プランA", init: 70000, month: 8000, fee: 180000 },
  { pref: "静岡県", id: "11141", name: "結マリッジパートナーLink", city: "静岡市", plan: "セルフプラン（女性専用）", init: 110000, month: 11000, fee: 110000 },
  { pref: "静岡県", id: "36002", name: "Mabuchiウェディングサポート浜松店", city: "浜松市", plan: "スタンダードコース", init: 77000, month: 5500, fee: 220000 },
  { pref: "静岡県", id: "25763", name: "袋井結婚相談所YOSHI", city: "袋井市", plan: "ライトプラン", init: 77000, month: 7700, fee: 200000 },
  { pref: "静岡県", id: "45299", name: "marriage AOKI (マリッジ アオキ)", city: "静岡市", plan: "のんびりプラン", init: 66000, month: 8800, fee: 198000 },
  { pref: "静岡県", id: "49471", name: "エンゼルブーケ静岡", city: "静岡市", plan: "シンプルプラン", init: 66000, month: 7700, fee: 220000 },
  { pref: "静岡県", id: "19857", name: "理想の婚活", city: "浜松市", plan: "はじまりプラン", init: 55000, month: 8800, fee: 220000 },
  { pref: "静岡県", id: "20811", name: "婚活サロン フェリーチェ", city: "静岡市", plan: "スタンダードプラン", init: 66000, month: 11000, fee: 198000 },
  { pref: "静岡県", id: "16759", name: "結婚相談所 アイバコ", city: "掛川市", plan: "ベーシックプラン", init: 50000, month: 11000, fee: 220000 },
  { pref: "静岡県", id: "26305", name: "ゴールド・マリッジ", city: "掛川市", plan: "マリッジコースB", init: 77000, month: 8800, fee: 220000 },
  { pref: "静岡県", id: "11374", name: "婚活「あいうえお」", city: "静岡市", plan: "プロデュースプラン", init: 55000, month: 11000, fee: 220000 },
  { pref: "静岡県", id: "42392", name: "婚活サロン CHERIE", city: "伊豆の国市", plan: "CHERIEプラン", init: 55000, month: 11000, fee: 220000 },
  { pref: "静岡県", id: "27432", name: "MIEUXマリッジコンサルティング", city: "富士市", plan: "ライトコース", init: 88000, month: 8800, fee: 220000 },
  { pref: "静岡県", id: "46966", name: "静岡三島沼津 DIAS出会い・婚活相談所", city: "三島市", plan: "スタンダードコース", init: 100000, month: 10000, fee: 200000 },
  { pref: "静岡県", id: "38159", name: "ReyraLuka", city: "湖西市", plan: "ベーシックプラン", init: 77000, month: 11000, fee: 220000 },
  { pref: "静岡県", id: "05017", name: "ハッピーサポートプラス", city: "浜松市", plan: "スタンダードプラン", init: 121000, month: 12100, fee: 165000 },
  { pref: "静岡県", id: "11111", name: "婚活＆美容サロン エンアージュ", city: "沼津市", plan: "ベーシックプラン", init: 110000, month: 8800, fee: 220000 },
  { pref: "静岡県", id: "09145", name: "花咲マリッジ", city: "静岡市", plan: "仲人おせっかいプラン", init: 99000, month: 11000, fee: 220000 },
  { pref: "静岡県", id: "26543", name: "Matching BASE", city: "静岡市", plan: "プレミアムプラン", init: 110000, month: 5500, fee: 330000, o: true },
  { pref: "静岡県", id: "06912", name: "サンマリエ浜松（Sweet Partners スウィートパートナーズ）", city: "浜松市", plan: "ベーシック", init: 121000, month: 14300, fee: 220000 },
  { pref: "静岡県", id: "24821", name: "サンマリエ静岡沼津（縁結び屋Lashiku）", city: "沼津市", plan: "スタンダードコース", init: 143000, month: 15400, fee: 220000 },
  { pref: "静岡県", id: "20887", name: "ツヴァイ静岡店", city: "静岡市", plan: "IBJプラン", init: 129800, month: 18700, fee: 220000 },
  { pref: "静岡県", id: "35670", name: "ツヴァイ浜松店", city: "浜松市", plan: "IBJプラン", init: 129800, month: 18700, fee: 220000 },
  { pref: "静岡県", id: "13230", name: "ハジマリ Haji-mari 縁結び", city: "沼津市", plan: "スタンダードコース", init: 155000, month: 15500, fee: 242000 },
  { pref: "静岡県", id: "28926", name: "オーネット浜松店", city: "浜松市", plan: "スタンダードプラン", init: 129800, month: 20790, fee: 220000 },
  { pref: "静岡県", id: "32678", name: "縁結びコンシェルジュ福良", city: "浜松市", plan: "自分スタイルコース", init: 132000, month: 16500, fee: 275000 },
];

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
  const list = shops.filter((s) => s.pref === p);
  const t = list.map(total);
  return { pref: p, n: t.length, min: Math.min(...t), max: Math.max(...t), med: median(t), init: median(list.map((s) => s.init)), below: t.filter((x) => x < PRIVATE.median).length };
});
const tokaiMed = median(allTotals);

// 県別・市別の既存ページ
const hub: { pref: PrefKey; links: { href: string; name: string }[] }[] = [
  { pref: "愛知県", links: [
    { href: "/area/nagoya/", name: "名古屋・愛知の相談所一覧" }, { href: "/knowledge/ichinomiya/", name: "一宮市" }, { href: "/knowledge/okazaki/", name: "岡崎市" }, { href: "/knowledge/toyokawa/", name: "豊川市" }, { href: "/knowledge/kariya/", name: "刈谷市" }, { href: "/knowledge/anjo/", name: "安城市" }, { href: "/knowledge/handa/", name: "半田市" }, { href: "/knowledge/tahara/", name: "田原市" },
  ] },
  { pref: "岐阜県", links: [
    { href: "/knowledge/gifu/", name: "岐阜県（おみサポ・ぎふ）" }, { href: "/knowledge/ogaki/", name: "大垣市" }, { href: "/knowledge/kakamigahara/", name: "各務原市" }, { href: "/knowledge/tajimi/", name: "多治見市" },
  ] },
  { pref: "三重県", links: [
    { href: "/knowledge/mie/", name: "三重県（みえむすび）" }, { href: "/knowledge/yokkaichi/", name: "四日市市" }, { href: "/knowledge/kuwana/", name: "桑名市" }, { href: "/knowledge/suzuka/", name: "鈴鹿市" }, { href: "/knowledge/inabe/", name: "いなべ市" },
  ] },
  { pref: "静岡県", links: [
    { href: "/area/shizuoka/", name: "静岡の相談所一覧" }, { href: "/knowledge/numazu/", name: "沼津市" }, { href: "/knowledge/mishima/", name: "三島市" }, { href: "/knowledge/fujinomiya/", name: "富士宮市" }, { href: "/knowledge/fujieda/", name: "藤枝市" }, { href: "/knowledge/iwata/", name: "磐田市" },
  ] },
];

export const metadata: Metadata = {
  title: "東海の婚活｜愛知・岐阜・三重・静岡の結婚支援の登録料と稼働状況、県別の未婚率・婚姻件数、IBJ加盟395件の内訳",
  description:
    "東海4県（静岡県を含む）の公的な結婚支援を、登録料・登録期間・県外在住者の利用条件と2026年12月24日時点の稼働状況で比較しています。令和7年国勢調査の未婚率、2025年の婚姻件数、IBJ加盟相談所の県別件数と1年総額も集計しています。",
  alternates: { canonical: "/knowledge/tokai/" },
};

const faqs = [
  {
    q: "東海4県の公的な結婚支援のうち、いま利用できるのはどこですか？",
    a: "2026年12月24日に当サイトが公式サイトで確認したところ、マッチングシステムが稼働しているのは愛知県の「あいマリ」です。岐阜県の「おみサポ・ぎふ」、三重県の「みえむすび」、静岡県の「しずおかマリッジ」は停止しています。静岡県のセンターは12月9日の発表で復旧まで1〜2か月程度の見込みとし、岐阜県と三重県は再開の時期を示していません。",
  },
  {
    q: "岐阜県や三重県に住んでいても、愛知県の「あいマリ」に登録できますか？",
    a: "愛知県内に通勤または通学している方と、今後愛知県に移住する意思のある方は、県外にお住まいでも入会条件に該当します。対象は18歳から概ね49歳までの独身の方で、入会金・月会費・紹介料・成婚料はかかりません（あいマリ「よくあるご質問」）。県外に在住・在勤で移住の予定がない方は、入会条件に含まれていません。",
  },
  {
    q: "東海4県の公的な結婚支援の登録料はいくらですか？",
    a: "通常稼働時の登録料は、愛知県・岐阜県・三重県が無料、静岡県が1年間10,000円・2年間16,000円です。三重県では、顔合わせに地域サポーターの同席を希望する場合に1回1,000円がかかります。静岡県の登録料には、市町が独自に半額などの優待を設けている場合がありますが、沼津市の令和8年度の優待は予算額に達したため終了しています。",
  },
  {
    q: "東海で未婚率が高いのはどの県ですか？",
    a: "令和7年国勢調査（不詳補完値）の25〜39歳では、男性は静岡県の56.4%、女性は愛知県の42.3%が4県の中で最も高い値です。いずれも全国（男性57.4%・女性46.7%）を下回っています。未婚女性100人に対する未婚男性は静岡県151.9人、三重県151.0人、愛知県147.0人、岐阜県144.3人で、全国の128.9人より多くなっています（当サイト算出）。",
  },
  {
    q: "東海でIBJに加盟している結婚相談所は何件ありますか？",
    a: `2026年12月24日時点のIBJの県別ページでは、愛知県265件、静岡県50件、岐阜県43件、三重県37件の計395件です。愛知県の265件のうち143件は名古屋市にあります。各県から同じ規則で30件ずつ、計120件を抽出して計算した1年総額（入会時の支払い＋月会費12か月分＋成婚料）の中央値は${yen(tokaiMed)}です（当サイト集計）。`,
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
  headline: "東海の婚活：愛知・岐阜・三重・静岡の公的な結婚支援の比較と、県別の未婚率・婚姻件数・IBJ加盟相談所",
  description:
    "愛知県・岐阜県・三重県・静岡県の公的な結婚支援の稼働状況、登録料、登録期間、県外在住者の利用条件と、令和7年国勢調査の未婚率、人口動態統計の婚姻件数、IBJ加盟相談所の県別件数と1年総額の集計を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/tokai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "東海の婚活・4県の比較", item: "https://mu-su-bi-ba.com/knowledge/tokai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tr = "border-t border-[#E5DCCF] align-top";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const h3 = "text-base font-medium text-[#2C2C2C] pt-2";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const note = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const nowrap = "whitespace-nowrap";
const dot = <span className="text-[#A08447] shrink-0">●</span>;

export default function KnowledgeTokai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "東海の婚活・4県の比較" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          東海の婚活：愛知・岐阜・三重・静岡の公的な結婚支援の比較と、県別の未婚率・婚姻件数・IBJ加盟相談所
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（結婚支援は各センターと県・市の公式サイト、未婚率は令和7年国勢調査〈不詳補完値〉、婚姻件数は人口動態統計〈2025年確定数〉、相談所はIBJの公式サイトで同日に確認）。本ページの「東海」は、静岡県を含む愛知県・岐阜県・三重県・静岡県の4県を指します。</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />岐阜・三重・静岡の結婚支援システムは停止中、愛知の「あいマリ」は稼働しています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2">{dot}<span>{CHECKED}時点で、<strong>岐阜県・三重県・静岡県のマッチングシステムは停止</strong>しています。愛知県の「あいマリ」は入会申込みを受け付けています。</span></li>
            <li className="flex gap-2">{dot}<span>あいマリは、<strong>愛知県内に通勤・通学する方であれば、岐阜県・三重県・静岡県にお住まいでも入会条件に該当します</strong>。入会金・月会費・成婚料はかかりません。</span></li>
            <li className="flex gap-2">{dot}<span>通常稼働時の登録料は、<strong>愛知・岐阜・三重が無料、静岡が1年10,000円・2年16,000円</strong>です。</span></li>
            <li className="flex gap-2">{dot}<span>25〜39歳の未婚女性100人に対する未婚男性は、4県とも<strong>144〜152人</strong>で、全国の128.9人を上回ります。</span></li>
            <li className="flex gap-2">{dot}<span>2025年の婚姻件数は4県計{num(tokai.y2025)}件です。前年に比べて愛知県と静岡県は増え、岐阜県と三重県は減りました。</span></li>
            <li className="flex gap-2">{dot}<span>IBJ加盟の結婚相談所は4県で{IBJ_TOTAL}件あり、<strong>愛知県が{ibjCount.愛知県.n}件（{pct(ibjCount.愛知県.n, IBJ_TOTAL)}%）</strong>を占めます。各県30件ずつの抽出で計算した1年総額の中央値は{yen(tokaiMed)}です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>4県の結婚支援センターの稼働状況（{CHECKED}確認）</h2>
          <div className={body}>
            <p>
              東海では、愛知県を除く3県で結婚支援のシステムが停止しています。三重県と静岡県のセンターは、他の自治体のシステムで不正アクセスが確認されたことを受けた予防的な停止と説明しています。停止中に利用できる手続きは県によって異なります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={`${th} min-w-[170px]`}>センター（システム名）</th><th className={th}>状況</th><th className={`${th} min-w-[280px]`}>公式の説明</th><th className={`${th} min-w-[160px]`}>現在できること</th><th className={th}>電話</th></tr></thead>
                <tbody>
                  {status.map((s) => (
                    <tr key={s.pref} className={tr}>
                      <td className={`${td} ${nowrap}`}>{s.pref}</td>
                      <td className={td}>{s.center}</td>
                      <td className={`${td} ${nowrap}`}><strong>{s.state}</strong></td>
                      <td className={td}>{s.detail}</td>
                      <td className={td}>{s.accept}</td>
                      <td className={`${td} ${nowrap}`}>{s.tel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              静岡県では、日時と場所が決まっているお見合いと予約済みの登録面談は通常どおり行われ、期限のある手続きは停止期間を考慮して延長する予定と案内されています。岐阜県は、停止中の婚活イベントを県のページのPDFで案内しており、2026年12月22日時点の一覧には30件が掲載されています。
            </p>
            <p>
              当サイトでは、公式の発表にない再開時期の見通しは掲載していません。登録を予定している方は、各センターの電話か公式ページで最新の状況をご確認ください。全国の停止状況は<Link href="/knowledge/ai-konkatsu-jichitai/" className="underline">自治体のAI婚活のページ</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={`${AM}/`} {...ext}>あいち結婚サポートセンター</a>・<a href={AM_NENMATSU_URL} {...ext}>同「年末年始：休所日・開所日のお知らせ」（2026年12月9日）</a>・<a href={GF_PREF_URL} {...ext}>岐阜県「結婚支援」（2026年12月22日更新）</a>・<a href={GF_EVENT_PDF} {...ext}>同「婚活イベント情報（2026年12月22日時点）」（PDF）</a>・<a href={GF_TOP_URL} {...ext}>ぎふマリッジサポートセンター</a>・<a href={MIE_STOP_URL} {...ext}>みえ出逢いサポートセンター「みえむすびサービスの一時停止について」（2026年12月8日）</a>・<a href={SZ_TMP_URL} {...ext}>しずおかマリッジ 臨時サイト</a>・<a href={SZ_PDF_URL} {...ext}>同「システム停止に関する報告とお詫び」（2026年12月9日・PDF）</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>登録料・登録期間・お引き合わせ費用の比較（通常稼働時）</h2>
          <div className={body}>
            <p>
              停止中の3県の金額は、通常稼働時の内容です。岐阜県は停止前に保存された公式ページ、静岡県は会員募集を案内する市のページで確認しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={`${th} min-w-[150px]`}>登録料</th><th className={`${th} min-w-[180px]`}>登録期間</th><th className={`${th} min-w-[200px]`}>お引き合わせの費用</th><th className={th}>対象年齢</th></tr></thead>
                <tbody>
                  {fees.map((f) => (
                    <tr key={f.pref} className={tr}>
                      <td className={`${td} ${nowrap}`}>{f.pref}</td>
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
              無料の3県も、独身証明書の発行手数料、通信費、お見合いの際の交通費と飲食代は自己負担です。静岡県の登録料は、途中で退会した場合やお見合いをしなかった場合でも返金されません。
            </p>
            <p>
              規模の目安として、あいマリの会員は4,890名、マッチングは累計6,542組、成婚は累計65組です（2026年11月30日時点）。みえむすびの申込者数は1,519名（2026年11月末時点）、しずおかマリッジの会員は1,219名、成婚は累計122件です（2026年5月31日時点）。集計の時点と数え方が異なるため、県どうしの成果の比較には使えません。
            </p>
            <p>
              あいマリでは、2026年12月1日から2027年3月31日まで、条件検索で申し込める人数を月4名から月6名に広げています。新規の方は、2027年1月31日までに入会を申し込むと対象になります。
            </p>
            <p className={note}>出典：<a href={`${AM}/beginner`} {...ext}>あいマリ「初めての方へ」</a>・<a href={`${AM}/faq`} {...ext}>「よくあるご質問」</a>・<a href={AM_WINTER_URL} {...ext}>「あいマリWINTERマッチングキャンペーン」（2026年11月24日）</a>・<a href={GF_HOWTO_URL} {...ext}>おみサポ・ぎふ「どうやって登録するの？」（2026年6月18日の保存版）</a>・<a href={GF_ENTRY_URL} {...ext}>同「登録方法」（2026年8月16日の保存版）</a>・<a href={`${MIE}/miemusubi_faq/`} {...ext}>「みえむすびに関するよくある質問」</a>・<a href={`${MIE}/`} {...ext}>みえ出逢いサポートセンター</a>・<a href={SZ_FUJINOMIYA_URL} {...ext}>富士宮市「しずおかマリッジ」（2026年11月27日更新）</a>・<a href={SZ_NUMAZU_URL} {...ext}>沼津市「『しずおかマリッジ』の会員を募集しています」（2026年12月14日更新）</a>・<a href={SZ_PREF_URL} {...ext}>静岡県「しずおか出会い応援事業」</a>・<a href="https://web.archive.org/web/20260710192935/https://www.shizuoka-msc.jp/" {...ext}>しずおかマリッジ（2026年7月10日の保存版）</a>（{CHECKED}確認）。保存版はインターネットアーカイブに保存された公式ページで、その後に内容が変わっている可能性があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>県外に住んでいる方の利用条件</h2>
          <div className={body}>
            <p>
              4県とも、一定の条件を満たす県外在住の方の登録を認めています。公式の資料に記載されている条件は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={`${th} min-w-[220px]`}>公式の住所などの条件</th><th className={`${th} min-w-[260px]`}>登録の対象になる県外在住の方</th><th className={`${th} min-w-[160px]`}>出典</th></tr></thead>
                <tbody>
                  {outside.map((o) => (
                    <tr key={o.pref} className={tr}>
                      <td className={`${td} ${nowrap}`}>{o.pref}</td>
                      <td className={td}>{o.rule}</td>
                      <td className={td}>{o.ok}</td>
                      <td className={td}><a href={o.src.url} {...ext}>{o.src.label}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              岐阜県・三重県・静岡県のシステムが停止している間、愛知県内に勤務先や学校がある方は、あいマリへの入会が選択肢になります。入会面談はオンラインのほか、2027年1月9日に豊川市、1月16日に名古屋市で開かれる出張登録会でも受けられます。一方、勤務先も居住地も愛知県外で、移住の予定もない方は対象になりません。
            </p>
            <h3 className={h3}>県をまたいで参加できる公的な婚活イベントの例</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[140px]`}>日時</th><th className={`${th} min-w-[180px]`}>イベント（主催）</th><th className={`${th} min-w-[170px]`}>対象</th><th className={th}>参加費</th><th className={th}>定員</th><th className={th}>申込期限</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.url} className={tr}>
                      <td className={td}>{e.date}</td>
                      <td className={td}><a href={e.url} {...ext}>{e.name}</a>（{e.host}）</td>
                      <td className={td}>{e.who}</td>
                      <td className={td}>{e.fee}</td>
                      <td className={td}>{e.cap}</td>
                      <td className={td}>{e.limit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={note}>出典：表内の各ページと<a href={`${AM}/event`} {...ext}>あいマリ「イベント情報」</a>（{CHECKED}確認、いずれも同日時点で募集中）。残りの枠は公式ページに記載がありません。申込みの前に、主催者のページで受付状況をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>4県の未婚率と男女の人数の差（令和7年国勢調査）</h2>
          <div className={body}>
            <p>
              総務省の令和7年国勢調査（不詳補完値）から、25〜39歳を中心に県別の未婚率を転記しました。右端の列は、未婚女性100人に対する未婚男性の人数です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left"><th className={th} rowSpan={2}>県</th><th className={th} colSpan={4}>男性の未婚率</th><th className={th} colSpan={4}>女性の未婚率</th><th className={th} rowSpan={2}>未婚女性100人あたりの未婚男性（25〜39歳）</th></tr>
                  <tr className="bg-[#FAF7F2] text-left">
                    {["25〜29歳", "30〜34歳", "35〜39歳", "25〜39歳", "25〜29歳", "30〜34歳", "35〜39歳", "25〜39歳"].map((a, i) => (<th key={i} className={`${th} ${nowrap}`}>{a}</th>))}
                  </tr>
                </thead>
                <tbody>
                  {unmarried.map((u) => (
                    <tr key={u.pref} className={tr}>
                      <td className={`${td} ${nowrap}`}>{u.pref}</td>
                      {u.m.map((v, i) => (<td key={`m${i}`} className={td}>{v.toFixed(1)}%</td>))}
                      {u.f.map((v, i) => (<td key={`f${i}`} className={td}>{v.toFixed(1)}%</td>))}
                      <td className={td}>{pct(u.mN, u.fN)}人（{num(u.mN)}人／{num(u.fN)}人）</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              4県の未婚率は、男女とも、表のすべての年齢階級で全国を下回っています。全国との差は女性のほうが大きく、25〜39歳の女性は4県とも全国より4〜5ポイント低い値です。男性の差は1〜2ポイント台にとどまります。
            </p>
            <p>
              未婚の男女の人数の差は、全国より大きくなっています。25〜39歳の未婚男性は、4県の合計で未婚女性より{num(unmarried.slice(0, 4).reduce((s, u) => s + u.mN - u.fN, 0))}人多く、比率は静岡県と三重県で1.5倍を超えます。同年代のお相手を県内だけで探す場合、男性は候補が限られやすいといえます。隣の県や年齢の幅を含めて探す方法も検討の対象になります。この数字は居住者の人数の比較で、婚活サービスの会員の男女比とは異なります。
            </p>
            <p className={note}>出典：総務省「令和7年国勢調査 人口等基本集計（不詳補完値）」<a href={CENSUS_URL} {...ext}>第4-3表 男女、年齢（5歳階級）、配偶関係、国籍総数か日本人別人口及び平均年齢（15歳以上）</a>（e-Stat、2026年9月29日公開、{CHECKED}確認）。国籍総数の値で、未婚率は未婚者数÷総数です。25〜39歳の合計・比率・人数の差は当サイトの算出です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>4県の婚姻件数（2025年確定数）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={th}>2025年</th><th className={th}>2024年</th><th className={th}>前年差（増減率）</th><th className={th}>2019年</th><th className={th}>2019年比</th><th className={th}>4県に占める割合</th></tr></thead>
                <tbody>
                  {[...marriages, { pref: "4県計", ...tokai }, { pref: "全国", ...NATIONAL }].map((m) => (
                    <tr key={m.pref} className={tr}>
                      <td className={`${td} ${nowrap}`}>{m.pref}</td>
                      <td className={td}>{num(m.y2025)}件</td>
                      <td className={td}>{num(m.y2024)}件</td>
                      <td className={td}>{sdiff(m.y2025, m.y2024)}件（{rate(m.y2025, m.y2024)}）</td>
                      <td className={td}>{num(m.y2019)}件</td>
                      <td className={td}>{rate(m.y2025, m.y2019)}</td>
                      <td className={td}>{m.pref === "全国" ? "—" : `${pct(m.y2025, tokai.y2025)}%`}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年は愛知県と静岡県で前年を上回り、岐阜県と三重県は3%台の減少でした。4県の合計は前年より{num(tokai.y2024 - tokai.y2025)}件少なく、全国の{pct(tokai.y2025, NATIONAL.y2025)}%にあたります。2019年と比べると4県とも減っており、減少率は愛知県が19.1%と最も小さく、岐阜県が26.4%と最も大きくなっています。全国の減少率は18.3%です。
            </p>
            <p className={note}>出典：厚生労働省「令和7年 人口動態統計（確定数）」上巻 婚姻 <a href={VITAL_URL} {...ext}>第9.1表 都道府県別にみた年次別婚姻件数</a>（e-Stat、CSV、{CHECKED}確認）。県は届出時の夫の住所による分類です。前年差・増減率・割合は当サイトの算出です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>IBJ加盟相談所の県別件数（全{IBJ_TOTAL}件）</h2>
          <div className={body}>
            <p>
              日本結婚相談所連盟（IBJ）の県別ページに掲載されている加盟相談所を全件数え、所在地を市町村別に分けました。右端の列は、25〜39歳の未婚者数（男女計）を相談所の件数で割った値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={th}>加盟相談所</th><th className={`${th} min-w-[300px]`}>所在地の内訳</th><th className={th}>1件あたりの未婚者（25〜39歳）</th></tr></thead>
                <tbody>
                  {PREFS.map((p, i) => (
                    <tr key={p} className={tr}>
                      <td className={`${td} ${nowrap}`}>{p}</td>
                      <td className={td}><a href={`${IBJ}/${SLUG[p]}/`} {...ext}>{ibjCount[p].n}件</a></td>
                      <td className={td}>{ibjCount[p].top}</td>
                      <td className={td}>{num(Math.round((unmarried[i].mN + unmarried[i].fN) / ibjCount[p].n))}人</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              愛知県は名古屋市に{pct(143, 265)}%が集まっています。静岡県は浜松市と静岡市が16件ずつで、伊豆の南部には掲載がありません。三重県は四日市市と津市で22件を占め、東紀州の地域は北牟婁郡紀北町の1件だけです。静岡県は、相談所1件あたりの未婚者の人数が愛知県の約2倍にあたります。近くに相談所がない地域の方は、<Link href="/compare/online/" className="underline">オンライン対応の結婚相談所</Link>も比較の対象になります。
            </p>
            <p className={note}>出典：IBJ「<a href={`${IBJ}/aichi/`} {...ext}>愛知県</a>・<a href={`${IBJ}/gifu/`} {...ext}>岐阜県</a>・<a href={`${IBJ}/mie/`} {...ext}>三重県</a>・<a href={`${IBJ}/shizuoka/`} {...ext}>静岡県</a>の結婚相談所一覧」（{CHECKED}確認）。未婚者数は前掲の国勢調査の値で、1件あたりの人数は当サイトの算出です。IBJ以外の連盟だけに加盟する相談所や、連盟に加盟していない相談所は含まれません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>IBJ加盟相談所の1年総額（各県30件の抽出集計）</h2>
          <div className={body}>
            <p>
              4県の加盟相談所は合計{IBJ_TOTAL}件と多いため、料金は一部を抽出して集計しました。4県とも<strong>IBJの相談所ID（ページのURLにある5桁の番号）が小さい順に30件</strong>という同じ規則で選び、計{shops.length}件の料金プランを確認しています。1年総額は「入会時の支払い＋月会費×12＋成婚料」（税込）です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={th}>抽出件数／全件数</th><th className={`${th} min-w-[180px]`}>1年総額の範囲</th><th className={th}>1年総額の中央値</th><th className={th}>入会時の支払いの中央値</th><th className={th}>399,200円未満の件数</th></tr></thead>
                <tbody>
                  {byPref.map((b) => (
                    <tr key={b.pref} className={tr}>
                      <td className={`${td} ${nowrap}`}>{b.pref}</td>
                      <td className={td}>{b.n}件／{ibjCount[b.pref].n}件</td>
                      <td className={td}>{yen(b.min)}〜{yen(b.max)}</td>
                      <td className={td}>{yen(b.med)}</td>
                      <td className={td}>{yen(b.init)}</td>
                      <td className={td}>{b.below}件</td>
                    </tr>
                  ))}
                  <tr className={tr}>
                    <td className={`${td} ${nowrap}`}>4県計</td>
                    <td className={td}>{shops.length}件／{IBJ_TOTAL}件</td>
                    <td className={td}>{yen(Math.min(...allTotals))}〜{yen(Math.max(...allTotals))}</td>
                    <td className={td}>{yen(tokaiMed)}</td>
                    <td className={td}>{yen(median(shops.map((s) => s.init)))}</td>
                    <td className={td}>{allTotals.filter((x) => x < PRIVATE.median).length}件</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              399,200円は、当サイトが実査した民間{PRIVATE.count}社の1年総額の中央値です（範囲は{yen(PRIVATE.min)}〜{yen(PRIVATE.max)}、<Link href="/knowledge/cost/" className="underline">結婚相談所の料金のページ</Link>）。抽出した相談所の中央値は、愛知県・三重県・静岡県が40万円台の前半で並び、岐阜県は{yen(byPref[1].med)}とやや高くなりました。岐阜県は入会時の支払いの中央値が{yen(byPref[1].init)}で、愛知県と三重県の{yen(byPref[0].init)}を上回っています。
            </p>
            <p>
              県ごとの差よりも、同じ県の中での相談所ごとの差のほうが大きく、愛知県では最も低い相談所と高い相談所で約{Math.round((byPref[0].max - byPref[0].min) / 10000)}万円の開きがあります。総額が低いプランには、相談や活動の支援を省いたもの、申込みを受けるだけのもの、お見合い料が別にかかるものが含まれます。金額とあわせて、面談の回数、月に申し込める人数、お見合い料をご確認ください。
            </p>
            <h3 className={h3}>抽出した相談所の代表プランと1年総額</h3>
            <div className="space-y-3">
              {byPref.map((b) => (
                <details key={b.pref} className="border border-[#E5DCCF] rounded-xl">
                  <summary className="cursor-pointer px-5 py-4 text-sm font-medium text-[#2C2C2C]">{b.pref}の{b.n}件（{yen(b.min)}〜{yen(b.max)}）</summary>
                  <div className="overflow-x-auto px-3 pb-4">
                    <table className="w-full min-w-[860px] text-sm border border-[#E5DCCF]">
                      <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[200px]`}>相談所</th><th className={th}>所在地</th><th className={`${th} min-w-[160px]`}>代表プラン</th><th className={th}>入会時</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                      <tbody>
                        {shops.filter((s) => s.pref === b.pref).map((s) => (
                          <tr key={s.id} className={tr}>
                            <td className={td}><a href={`${IBJ}/${SLUG[s.pref]}/${s.id}/`} {...ext}>{s.name}</a>{s.o && "※"}</td>
                            <td className={`${td} ${nowrap}`}>{s.city}</td>
                            <td className={td}>{s.plan}</td>
                            <td className={`${td} ${nowrap}`}>{yen(s.init)}</td>
                            <td className={`${td} ${nowrap}`}>{yen(s.month)}</td>
                            <td className={`${td} ${nowrap}`}>{yen(s.fee)}</td>
                            <td className={`${td} ${nowrap}`}>{yen(total(s))}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </details>
              ))}
            </div>
            <p className={note}>代表プランは、年齢・性別・属性・先着人数・他社からの乗り換えなどの条件がないプランのうち、入会時の支払いと月会費12か月分の合計が最も低いものです。お試し・短期のプランは除外しました。条件のあるプランしかない相談所は、結（YUI）House（36歳以上と40代）、マリッジランド（30〜34歳）、結マリッジパートナーLink（女性専用）、Dating Agency 〜結〜（30歳以上）の表示のプランで集計しています。しあわせのランプは、男性専用（1年総額555,400円）・女性専用（451,000円）のコースを除いた金額です。Cheersは入会時初期費用とは別に「初期登録料」22,000円の記載があり、重複の有無を判別できないため加えていません。</p>
            <p className={note}>この規則のため、ラヴィエンスとMatching BASEは、1年総額では別のプラン（425,400円・402,600円）のほうが低くなります。1年総額が最も低いプランで計算し直した場合、中央値は静岡県が404,800円になり、三重県は変わりません。</p>
            <p className={note}>公式サイトとの照合：62件は、代表プランの入会時の支払い・月会費・成婚料が公式サイトの料金と一致しました。※を付けた7件は、公式サイトの額がIBJの掲載と異なるため、公式サイトの額を採用しています（<a href="https://www.marriring.jp/price" {...ext}>マリリング名古屋</a>・<a href="https://cocoroya-marriage.com/price/" {...ext}>こころ家</a>〈男性の額。女性は入会時99,000円〉・<a href="https://www.lavenir-mie.com/price" {...ext}>ラヴニール</a>・<a href="https://www.eba-marriage.jp/plan" {...ext}>EBA</a>・<a href="https://shiawase-zukan.com/service-price" {...ext}>マリッジ設計 幸せ図鑑</a>・<a href="https://www.fleltmariage.com/plan" {...ext}>FLELT MARIAGE</a>・<a href="https://matching-base.jp/plan" {...ext}>Matching BASE</a>）。Angelicは公式サイトの入会時の額が45,000円ですが、税の表記がないためIBJの税込額で集計しました。残りの相談所は、公式サイトで同じ料金を確認できなかったため、IBJの掲載額によります。</p>
            <p className={note}>出典：IBJの各相談所ページ（表内のリンク先）と各社の公式サイト（{CHECKED}確認）。金額は税込です。お見合い料や更新料、写真撮影料は含めていません。IBJの掲載ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>公的な結婚支援と民間の相談所の費用の比較</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[200px]`}>サービス</th><th className={th}>1年間活動して成婚した場合の費用</th><th className={`${th} min-w-[200px]`}>内訳と利用条件</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>愛知県・岐阜県・三重県の結婚支援</td><td className={td}>0円</td><td className={td}>登録料・成婚料なし。岐阜県・三重県は停止中</td></tr>
                  <tr className={tr}><td className={td}>静岡県の結婚支援</td><td className={td}>10,000円</td><td className={td}>1年間の登録料。停止中のため新規の入会申込みはできません</td></tr>
                  <tr className={tr}><td className={td}>IBJ加盟相談所（4県の抽出{shops.length}件）</td><td className={td}>中央値{yen(tokaiMed)}</td><td className={td}>入会時の支払い＋月会費12か月分＋成婚料</td></tr>
                  <tr className={tr}><td className={td}>当サイト実査の民間{PRIVATE.count}社</td><td className={td}>中央値{yen(PRIVATE.median)}</td><td className={td}>同上</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えて始めたい方で愛知県の入会条件に該当する場合は、稼働中のあいマリから検討できます。条件に該当しない方や、担当者による紹介と日程調整を希望する方は、民間の相談所の無料相談で費用の総額と支援の内容を確認する方法があります。岐阜県・三重県・静岡県の再開を待つ場合も、独身証明書や写真など、登録に必要な書類の準備は進められます。独身証明書は、愛知県・三重県・静岡県の案内で発行から3か月以内のものとされているため、取得の時期にご注意ください。
            </p>
            <p className={note}>※飲食代・交通費・通信費・証明書の発行手数料は含めていません。民間{PRIVATE.count}社は、24社のうち初期費用・月会費・成婚料の3項目を公表している会社です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>県別・市別の詳しいページ</h2>
          <div className={body}>
            <p>
              市町村の婚活イベント、結婚新生活の補助、市内の相談所の料金は、次のページで整理しています。各ページの内容は作成時点の確認です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>県</th><th className={th}>当サイトのページ</th></tr></thead>
                <tbody>
                  {hub.map((h) => (
                    <tr key={h.pref} className={tr}>
                      <td className={`${td} ${nowrap}`}>{h.pref}</td>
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
              <li className="flex gap-2">{dot}<span>岐阜県の停止の開始日と、停止中の登録期間の扱いは、県のページに記載がありませんでした。</span></li>
              <li className="flex gap-2">{dot}<span>三重県のみえむすびについて、停止期間分の登録期間を延長するかどうかは、公式サイトで確認できませんでした。</span></li>
              <li className="flex gap-2">{dot}<span>しずおかマリッジの公式サイトは停止中のため、お見合いの際にセンターへ支払う費用の有無と、最新の会員数は確認できませんでした。</span></li>
              <li className="flex gap-2">{dot}<span>愛知県庁の結婚支援のページは取得できなかったため、愛知県の内容はあいち結婚サポートセンターの公式サイトで確認しています。</span></li>
              <li className="flex gap-2">{dot}<span>IBJ加盟相談所のうち、抽出の対象としていない275件の料金は集計していません。抽出した相談所の中央値は、県内の全相談所の中央値とは異なる可能性があります。</span></li>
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
            <Link href="/area/nagoya/" className={pill}>名古屋・愛知の結婚相談所一覧</Link>
            <Link href="/area/shizuoka/" className={pill}>静岡の結婚相談所一覧</Link>
            <Link href="/knowledge/gifu/" className={pill}>岐阜県の結婚支援</Link>
            <Link href="/knowledge/mie/" className={pill}>三重県の結婚支援</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/knowledge/kansai/" className={pill}>関西の公的な結婚支援</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の結婚支援センター</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/nagoya-40dai/" className={pill}>名古屋の40代の婚活と相談所</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, checkedRange, oneYearTotal, yen } from "@/data/fees";

// 事実はすべて一次情報から転記（2026-12-16 確認。curl で取得した公式ページ・PDF・CSV）。
// ■ 大阪府
// ・「なにわ縁結び」の内容（府とJBAの事業連携・JBAマリッジシステムの「大阪府枠」・条件検索/AIマッチング/専属カウンセラー）、対象者（府内在住・在勤・在学の20歳以上の独身）、
//   登録料38,500円（29歳以下27,500円）・2年間有効、月会費0円、お見合料6,600円/回、成婚料66,000円、申込可能エリアと人数（関西2府4県で月10人まで）、府は契約に関与しないこと：大阪府（2026年9月29日更新）
// ・「一般的な結婚相談所の利用料より安く利用できる」の表現・2026年6月1日開始：同ページ・大阪府 報道発表（2026年4月30日）
// ・更新料11,000円・お見合い立ち会い1,100円（希望時）・相談3,300円（30分以上）：なにわ縁結び公式「料金プラン」。対象に「今後大阪府に移住する意思のある方」を含む記載：同「よくある質問」
// ・府×JBA婚活イベント（2026年12月5日・25〜40歳位・参加費4,000円）：大阪府 報道発表（2026年10月7日）。開催済み：なにわ縁結び公式トップのお知らせ（12月14日）
// ■ 兵庫県：はばタン会員の登録手数料5,000円（年間）・会員3,351人（R7年度実績）・累積成婚2,300組（イベント等による成婚含む）：ひょうご出会いサポートセンター「はばタン会員TOP」。
//   20歳以上・在住/在勤・県外は将来兵庫県に住む意思・AI紹介月4人/検索申込み月5名・あいサポ会員無料・月会費等なし：同「よくあるご質問」。平成18年6月設置：同「ひょうご出会いサポートセンターについて」
//   登録料を補助する自治体は公式のお知らせ（2026年8月24日）に掲載された9市町を数えた（姫路・加古川・西脇・多可・宍粟・養父・高砂・上郡・神河）
// ■ 京都府：在住/在勤または結婚後の移住検討・20歳以上（上限なし）・利用実費3,000円（1回限り）・月（年）会費/成婚料なし・会員期間2年・AI紹介月4人/検索月4名：きょうと婚活応援センター「よくある質問」。
//   検索申込みを月8名に拡大（2026年11月1日〜2027年1月31日）：同お知らせ（11月1日）。20代の利用料無料（2027年3月31日まで）：同お知らせ（8月27日）。
//   会員2,477人・カップル成立9,822組・成婚1,169組（令和8年7月末時点）：京都府 知事会見資料（2026年8月21日・PDF）。平成27年10月開設：同センター「センターについて」
// ■ 滋賀県：登録料15,000円（2年間）・月会費/成婚料なし・在住/在勤または滋賀県に興味や移住希望・概ね50歳まで（未成年者と22歳以下の学生を除く）・助成3市町：滋賀県（2026年11月13日更新）。
//   AI紹介は毎週水曜・検索申込み毎月3名：しが結「初めての方へ」。2022年10月開始：同「しが結とは」。会員990名・交際成立1,403組・成婚退会81組（令和8年7月31日時点）：滋賀県 報道発表（2026年8月28日）
// ■ 奈良県：なら結婚応援団の仕組み・お見合い事業を行っていないこと・おおむね20〜50歳・参加費はイベントごと・県外も可・事前の会員登録不要：なら結婚応援団「よくある質問」「はじめての方へ」
// ■ 和歌山県：「わかやま出会いのＷＡ～輪～」令和8年度は計5回を想定・2027年2月14日のイベント（締切2月2日・みなべ町）：和歌山県こども未来課。参加費2,500円・概ね25〜35歳：同ページからリンクされた申込ページ。
//   和歌山市「わかやまKoiむすび」の休止（令和8年2月18日）：同事業の公式サイト
// ■ 稼働状況：京都・兵庫・滋賀・大阪の各公式サイトのトップとお知らせ一覧を2026-12-16に閲覧し、停止のお知らせがないこと、入会申込みページと会員ログインページが表示されることを確認（ログイン後の動作は未確認）。
//   京都・兵庫・滋賀のログイン画面は parms-net.jp、大阪は jba-system.com。京都・滋賀の10月23〜24日のメンテナンスは、しが結のお知らせ（10月23日・24日）と、きょうと婚活応援センターのお知らせ（10月24日・終了の案内）。
//   他県の停止状況：当サイト /knowledge/ai-konkatsu-jichitai/（2026-12-13 確認）
// ■ 婚姻件数（届出時の夫の住所による）：厚生労働省「令和7年 人口動態統計（確定数）」上巻 婚姻 第9.1表（e-Stat statInfId=000040503694、fileKind=1、CSV・cp932）
// ■ 平均初婚年齢（各届出年に結婚生活に入り届け出たもの）：同 第9.12表－1【夫】（000040503705）・－2【妻】（000040503706）
//   関西計・増減・増減率・割合は本ページ内で計算（増減率＝（2025年−比較年）÷比較年、関西に占める割合＝各府県÷6府県計、全国比＝6府県計÷489,158）
// ■ 掲載件数：data-agencies-osaka.json 197件（2026年8月19日取得）・hyogo 125件（同9月1日）・kyoto 62件（同9月6日）。市町村別は address の府県名の直後の市町村で集計。滋賀・奈良・和歌山はデータベースの対象外
// ■ 民間の費用：data/fees.ts の FEES からサービス停止中のスマリッジ（smartread）を除き、oneYearTotal()（初期費用＋月会費×12＋成婚料の下限）で計算。停止の告知は公式サイト https://s-marriage.jp/ で2026-12-16 に確認
// ■ なにわ縁結びの総額の目安：登録料＋お見合料×回数＋成婚料（立ち会い・相談の費用は含めない）。本ページ内で計算
// ※ASPの計測リンクは使用・確認していない。

const OSAKA_URL = "https://www.pref.osaka.lg.jp/moyo/o090135/000017.html";
const OSAKA_PRESS_URL = "https://www.pref.osaka.lg.jp/hodo/fumin/o090135/prs_51084.html";
const OSAKA_EVENT_URL = "https://www.pref.osaka.lg.jp/hodo/fumin/o090135/prs_51087.html";
const NANIWA = "https://osaka-marriage.jp";
const NANIWA_FEE_URL = `${NANIWA}/membership/`;
const NANIWA_FAQ_URL = `${NANIWA}/faq/`;
const HABATAN = "https://habatan-hyogo.jp";
const HYOGO_URL = `${HABATAN}/pages/habatan_top`;
const HYOGO_FAQ_URL = `${HABATAN}/pages/faq`;
const HYOGO_ABOUT_URL = `${HABATAN}/pages/about`;
const HYOGO_NEWS_URL = `${HABATAN}/blogs/news-topics`;
const KYOTO = "https://pref-kyoto-konkatsu.jp";
const KYOTO_FAQ_URL = `${KYOTO}/faq/`;
const KYOTO_ABOUT_URL = `${KYOTO}/about/`;
const KYOTO_NEWS_URL = `${KYOTO}/news/`;
const KYOTO_PRESS_URL = "https://www.pref.kyoto.jp/koho/kaiken/documents/26082101.pdf";
const SHIGA_URL = "https://www.pref.shiga.lg.jp/ja00/11635.html";
const SHIGA_GUIDE_URL = "https://shiga-yui.jp/guide/";
const SHIGA_ABOUT_URL = "https://shiga-yui.jp/about/";
const SHIGA_NEWS_URL = "https://shiga-yui.jp/news/";
const SHIGA_STATS_URL = "https://www.pref.shiga.lg.jp/ja00/press-release/32742.html";
const NARA = "https://www.naradeai.pref.nara.jp";
const NARA_FAQ_URL = `${NARA}/faq/`;
const NARA_BEGINNER_URL = `${NARA}/beginner/`;
const WAKAYAMA_URL = "https://www.pref.wakayama.lg.jp/prefg/040200/d00222386.html";
const WAKAYAMA_EVENT_URL = "https://select-type.com/ev/?ev=CCYx2vzD7m0";
const WAKAKOI_URL = "https://wakakoi.telewaka.tv/";
const ESTAT = "https://www.e-stat.go.jp/stat-search/file-download?fileKind=1&statInfId=";
const ESTAT_MARRIAGE_URL = `${ESTAT}000040503694`;
const ESTAT_AGE_H_URL = `${ESTAT}000040503705`;
const ESTAT_AGE_W_URL = `${ESTAT}000040503706`;
const NIIGATA_URL = "https://www.pref.niigata.lg.jp/sec/kodomokatei/0873307.html";
const MIE_URL = "https://www.pref.mie.lg.jp/TOPICS/m0323600525.htm";
const SMARRIAGE_URL = "https://s-marriage.jp/";

// 府県の公的な結婚支援（2026年12月16日に各府県・各センターの公式サイトで確認）
const publicSupport = [
  {
    pref: "大阪府",
    name: "なにわ縁結び",
    operator: "日本結婚相談協会（JBA）。大阪府が事業連携",
    type: "会員登録制のマッチング",
    fee: "38,500円（29歳以下27,500円）。ほかにお見合料1回6,600円・成婚料66,000円",
    term: "2年間（更新料11,000円）",
    age: "20歳以上",
    who: "府内在住・在勤・在学（運営側の公式サイトでは、今後大阪府に移住する意思のある方も対象）",
    url: OSAKA_URL,
  },
  {
    pref: "兵庫県",
    name: "ひょうご出会いサポートセンター（はばタン会員）",
    operator: "兵庫県が設置",
    type: "会員登録制のマッチング",
    fee: "5,000円（月会費・紹介料・成婚料なし）",
    term: "1年間",
    age: "20歳以上",
    who: "県内在住・在勤（県外の方は将来兵庫県に住む意思があること）",
    url: HYOGO_URL,
  },
  {
    pref: "京都府",
    name: "きょうと婚活応援センター（きょう婚ナビ）",
    operator: "京都府が設置",
    type: "会員登録制のマッチング",
    fee: "利用実費3,000円（1回限り。月・年会費、成婚料なし）。20代は2027年3月31日まで無料",
    term: "2年間",
    age: "20歳以上（上限なし）",
    who: "府内在住・在勤、または結婚後に京都府への移住・在住を検討している方",
    url: KYOTO_FAQ_URL,
  },
  {
    pref: "滋賀県",
    name: "しが・めぐりあいサポートセンター「しが結」",
    operator: "滋賀県が開設（オンライン上のセンター）",
    type: "会員登録制のマッチング",
    fee: "15,000円（月会費・成婚料なし）",
    term: "2年間",
    age: "概ね50歳まで（未成年者と22歳以下の学生を除く）",
    who: "県内在住・在勤、または滋賀県に興味や移住希望がある方",
    url: SHIGA_URL,
  },
  {
    pref: "奈良県",
    name: "なら結婚応援団",
    operator: "県に登録した企業・店舗・NPOなどが主催し、県が情報発信",
    type: "出会いイベント・セミナー（お見合い事業は行っていない）",
    fee: "イベントごとの参加費（事前の会員登録は不要）",
    term: "—",
    age: "おおむね20〜50歳（イベントごとに設定）",
    who: "独身の方（県外在住も参加可）",
    url: NARA_BEGINNER_URL,
  },
  {
    pref: "和歌山県",
    name: "わかやま出会いのＷＡ～輪～",
    operator: "和歌山県が主催",
    type: "出会いイベント（令和8年度は計5回を想定）",
    fee: "イベントごとの参加費（例：2027年2月14日は2,500円）",
    term: "—",
    age: "イベントごとに設定（例：2027年2月14日は概ね25〜35歳）",
    who: "独身の方（居住地の条件の記載は、募集中のイベントの申込ページでは確認できませんでした）",
    url: WAKAYAMA_URL,
  },
];

// 会員登録制のマッチングがある4府県の仕組みと公表実績
const systems = [
  {
    pref: "大阪府",
    start: "2026年6月",
    ai: "あり",
    limit: "関西2府4県の会員に月10人まで",
    record: "会員数・成婚数の公表は確認できませんでした",
  },
  {
    pref: "兵庫県",
    start: "2006年6月（センター設置）",
    ai: "あり（AI紹介は月最大4人）",
    limit: "月5名まで",
    record: "会員3,351人（令和7年度実績）・累積成婚2,300組（イベント等による成婚を含む）",
  },
  {
    pref: "京都府",
    start: "2015年10月（センター開設）",
    ai: "あり（AI紹介は月最大4人）",
    limit: "月4名まで（2027年1月31日までは月8名まで）",
    record: "会員2,477人・カップル成立9,822組・成婚1,169組（2026年7月末時点）",
  },
  {
    pref: "滋賀県",
    start: "2022年10月（センター開始）",
    ai: "あり（AI紹介は毎週水曜日に配信）",
    limit: "月3名まで",
    record: "活動中の会員990名・延べ交際成立1,403組・成婚退会81組（2026年7月31日時点）",
  },
];

// 厚生労働省「令和7年 人口動態統計（確定数）」上巻 第9.1表・第9.12表。年齢は夫・妻の順
const marriages = [
  { pref: "大阪府", y2025: 40655, y2024: 39387, y2019: 46395, ageH: "30.7", ageW: "29.7" },
  { pref: "兵庫県", y2025: 19734, y2024: 19676, y2019: 25109, ageH: "30.7", ageW: "29.7" },
  { pref: "京都府", y2025: 8891, y2024: 9037, y2019: 11497, ageH: "31.1", ageW: "29.8" },
  { pref: "滋賀県", y2025: 5327, y2024: 5304, y2019: 6439, ageH: "30.2", ageW: "29.1" },
  { pref: "奈良県", y2025: 3910, y2024: 3856, y2019: 5249, ageH: "30.9", ageW: "30.0" },
  { pref: "和歌山県", y2025: 2812, y2024: 2966, y2019: 3860, ageH: "30.5", ageW: "29.2" },
];
const NATIONAL_2025 = 489158;
const kansai = {
  y2025: marriages.reduce((s, m) => s + m.y2025, 0),
  y2024: marriages.reduce((s, m) => s + m.y2024, 0),
  y2019: marriages.reduce((s, m) => s + m.y2019, 0),
};
const num = (n: number) => n.toLocaleString("ja-JP");
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);
const diff = (now: number, base: number) => {
  const sign = now >= base ? "+" : "−";
  return `${sign}${num(Math.abs(now - base))}（${sign}${pct(Math.abs(now - base), base)}%）`;
};

// 当サイトの相談所データベース（Googleマップの公開情報）。市町村別は所在地から当サイト集計
const db = [
  { pref: "大阪府", count: 197, date: "2026年8月19日", top: "大阪市118件（うち北区39件・中央区28件）・堺市18件・東大阪市18件・豊中市11件", href: "/area/osaka/", label: "大阪の結婚相談所一覧" },
  { pref: "兵庫県", count: 125, date: "2026年9月1日", top: "神戸市53件（うち中央区39件）・姫路市24件・西宮市17件・尼崎市11件", href: "/area/kobe/", label: "神戸・兵庫の結婚相談所一覧" },
  { pref: "京都府", count: 62, date: "2026年9月6日", top: "京都市48件（うち下京区23件・中京区12件）・宇治市7件・京田辺市3件", href: "/area/kyoto/", label: "京都の結婚相談所一覧" },
  { pref: "滋賀県", count: 0, date: "—", top: "データベースの対象外", href: "", label: "" },
  { pref: "奈良県", count: 0, date: "—", top: "データベースの対象外", href: "", label: "" },
  { pref: "和歌山県", count: 0, date: "—", top: "データベースの対象外", href: "", label: "" },
];
const dbTotal = db.reduce((s, d) => s + d.count, 0);

// 民間の結婚相談所の1年総額（サービス停止中のスマリッジを除く）
const feeRows = FEES.filter((f) => f.slug !== "smartread");
const totals = feeRows
  .map((f) => oneYearTotal(f.slug))
  .filter((n): n is number => n !== null)
  .sort((a, b) => a - b);
const mid = Math.floor(totals.length / 2);
const totalMedian = totals.length % 2 ? totals[mid] : Math.round((totals[mid - 1] + totals[mid]) / 2);
const totalMin = totals[0];
const totalMax = totals[totals.length - 1];
const feeRange = checkedRange(feeRows.map((f) => f.slug));

// なにわ縁結びの総額の目安（登録料＋お見合料×回数＋成婚料）
const naniwaTotal = (entry: number, times: number) => entry + 6600 * times + 66000;

// 関西の既存ページ（ハブ）
const hub = [
  {
    pref: "大阪府",
    links: [
      { href: "/area/osaka/", name: "大阪の結婚相談所一覧" },
      { href: "/knowledge/izumisano/", name: "泉佐野市" },
    ],
  },
  {
    pref: "兵庫県",
    links: [
      { href: "/knowledge/hyogo-deai/", name: "ひょうご出会いサポートセンター" },
      { href: "/area/kobe/", name: "神戸・兵庫の結婚相談所一覧" },
      { href: "/knowledge/himeji/", name: "姫路市" },
      { href: "/knowledge/kakogawa/", name: "加古川市" },
      { href: "/knowledge/ono/", name: "小野市" },
      { href: "/knowledge/shiso/", name: "宍粟市" },
      { href: "/knowledge/miki/", name: "三木市" },
      { href: "/knowledge/kasai/", name: "加西市" },
      { href: "/knowledge/toyooka/", name: "豊岡市" },
    ],
  },
  {
    pref: "京都府",
    links: [
      { href: "/area/kyoto/", name: "京都の結婚相談所一覧" },
      { href: "/knowledge/fukuchiyama/", name: "福知山市（きょうと婚活応援センターの詳細）" },
    ],
  },
  { pref: "滋賀県", links: [{ href: "/knowledge/shiga/", name: "滋賀県（しが結・市町の助成と結婚相談）" }] },
  { pref: "和歌山県", links: [{ href: "/knowledge/wakayama/", name: "和歌山県（県のイベント・新婚世帯の補助）" }] },
];

export const metadata: Metadata = {
  title: "関西の婚活｜2府4県の公的な結婚支援を比較、登録料3,000円〜38,500円の違いと府県別の婚姻件数・初婚年齢",
  description:
    "関西で婚活をする方向けに、大阪のなにわ縁結び、兵庫・京都・滋賀の結婚支援センターの登録料と条件、奈良・和歌山の出会いイベントを公式情報で比較しています。2025年の府県別の婚姻件数と平均初婚年齢、当サイト掲載384件の内訳、民間の相談所の費用も掲載しています。",
  alternates: { canonical: "/knowledge/kansai/" },
};

const faqs = [
  {
    q: "関西で、府県の公的なマッチングが使えるのはどこですか？",
    a: "2026年12月16日に当サイトが公式サイトを確認した範囲では、会員登録制のマッチングがあるのは、大阪府（なにわ縁結び）、兵庫県（ひょうご出会いサポートセンター）、京都府（きょうと婚活応援センター）、滋賀県（しが結）の4府県です。大阪府は府が直接運営するセンターではなく、府と事業連携した日本結婚相談協会（JBA）が運営し、契約もJBAと利用者の間で結びます。奈良県と和歌山県は出会いイベントが中心で、県の会員登録制のマッチングは確認できませんでした。",
  },
  {
    q: "関西の公的な婚活支援の登録料はいくらですか？",
    a: "京都府のきょう婚ナビは利用実費3,000円（1回限り・会員期間2年）、兵庫県のはばタン会員は年5,000円、滋賀県のしが結は15,000円（2年間）で、いずれも成婚料はかかりません。大阪府のなにわ縁結びは登録料38,500円（29歳以下27,500円・2年間）に加えて、お見合料が1回6,600円、成婚料が66,000円かかります。京都府は20代の利用料を2027年3月31日まで無料とするキャンペーンを実施しています。",
  },
  {
    q: "住んでいる府県と違う府県のセンターにも登録できますか？",
    a: "条件に当てはまれば登録できます。大阪府・兵庫県・京都府・滋賀県のいずれも、在住だけでなく在勤の方を対象としています。兵庫県は将来兵庫県に住む意思がある方、京都府は結婚後に京都府への移住・在住を検討している方、滋賀県は滋賀県に興味や移住希望がある方も対象です。奈良県のなら結婚応援団のイベントは、県外在住の方も参加できます。複数のセンターに同時に登録できるかどうかは、公式サイトでは確認できませんでしたので、各センターにお問い合わせください。",
  },
  {
    q: "関西の公的なマッチングで、システムが停止しているところはありますか？",
    a: "2026年12月16日に当サイトが大阪府・兵庫県・京都府・滋賀県の公式サイトを確認したところ、停止のお知らせは見当たらず、入会申込みと会員ログインのページも表示されました。ログイン後の動作までは確認していません。12月7日に新潟県の婚活マッチングシステムで不正アクセスが見つかって以降、三重県・岡山県・鳥取県などでは予防措置としてシステムが停止されています（12月13日時点）。登録前に各公式サイトのお知らせをご確認ください。",
  },
  {
    q: "関西では年間何組が結婚していますか？",
    a: `厚生労働省の人口動態統計（2025年確定数）によると、関西2府4県の婚姻件数の合計は${num(kansai.y2025)}件で、全国（${num(NATIONAL_2025)}件）の約${pct(kansai.y2025, NATIONAL_2025)}%にあたります。2024年の${num(kansai.y2024)}件より${num(kansai.y2025 - kansai.y2024)}件増えましたが、2019年の${num(kansai.y2019)}件と比べると約${pct(kansai.y2019 - kansai.y2025, kansai.y2019)}%少ない水準です（合計・割合・増減は当サイト算出）。平均初婚年齢は、夫が滋賀県の30.2歳から京都府の31.1歳、妻が滋賀県の29.1歳から奈良県の30.0歳です。`,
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
  headline: "関西の婚活：2府4県の公的な結婚支援の比較、府県別の婚姻件数と平均初婚年齢、民間の結婚相談所との費用の違い",
  description:
    "大阪府・京都府・兵庫県・滋賀県・奈良県・和歌山県の公的な結婚支援（運営・登録料・有効期間・対象者・AIマッチングの有無・公表実績）、人口動態統計による府県別の婚姻件数と平均初婚年齢、当サイトの相談所データベースの掲載件数、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kansai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "関西の婚活・公的な結婚支援", item: "https://mu-su-bi-ba.com/knowledge/kansai/" },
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

export default function KnowledgeKansai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "関西の婚活・公的な結婚支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          関西の婚活：2府4県の公的な結婚支援の比較と、府県別の婚姻件数・平均初婚年齢
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月16日（公的な結婚支援は同日に各府県・各センターの公式サイト、婚姻件数と平均初婚年齢は厚生労働省の人口動態統計〈2025年確定数〉、掲載件数は当サイトの相談所データベースで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />公的なマッチングは大阪・兵庫・京都・滋賀、奈良・和歌山はイベントが中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>登録時の費用は<strong>京都府3,000円（1回限り）・兵庫県5,000円（1年）・滋賀県15,000円（2年）</strong>で、いずれも成婚料はかかりません。在住だけでなく在勤の方も対象です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>大阪府の<strong>「なにわ縁結び」は2026年6月に始まった民間連携の事業</strong>で、登録料38,500円（29歳以下27,500円・2年）のほかに、お見合料1回6,600円と成婚料66,000円がかかります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>奈良県・和歌山県では、県の会員登録制のマッチングは確認できませんでした</strong>。県が関わる出会いイベントを利用するか、勤務先や移住の希望に応じて近隣府県のセンターを検討する形になります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年12月16日時点で、<strong>4府県の公式サイトにシステム停止のお知らせは見当たりませんでした</strong>（他県では12月上旬から停止が続いています）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>担当者による支援を受けられる民間の結婚相談所は、当サイトで料金を確認した{totals.length}社の1年総額が{yen(totalMin)}〜{yen(totalMax)}（中央値{yen(totalMedian)}）です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>2府4県の公的な結婚支援の比較（2026年12月16日時点）</h2>
          <div className={body}>
            <p>
              関西2府4県の公的な結婚支援を、各府県と各センターの公式サイトで確認し、1つの表にまとめました。会員として登録し、会員の中からお相手を探してお見合いをする「マッチング」があるかどうかで、利用できる支援が分かれます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1040px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>府県</th><th className={th}>名称</th><th className={th}>運営</th><th className={th}>種類</th><th className={th}>費用</th><th className={th}>有効期間</th><th className={th}>対象年齢</th><th className={th}>対象者</th></tr></thead>
                <tbody>
                  {publicSupport.map((p) => (
                    <tr key={p.pref} className={tr}>
                      <td className={`${td} whitespace-nowrap`}>{p.pref}</td>
                      <td className={td}><a href={p.url} {...ext}>{p.name}</a></td>
                      <td className={td}>{p.operator}</td>
                      <td className={td}>{p.type}</td>
                      <td className={td}>{p.fee}</td>
                      <td className={td}>{p.term}</td>
                      <td className={td}>{p.age}</td>
                      <td className={td}>{p.who}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              <strong>大阪府</strong>は、府が直接運営するセンターではなく、一般社団法人日本結婚相談協会（JBA）との連携事業です。JBAのシステムの一部を「大阪府枠」として使い、専属の結婚カウンセラーがオンラインで支援します。府は「一般的な結婚相談所の利用料より安く利用できる」と案内する一方で、契約はJBAと利用者の個人契約となり、府は一切関与しないとも明記しています。費用の仕組みは、ほかの3府県のセンターよりも民間の結婚相談所に近いものです。
            </p>
            <p>
              <strong>奈良県</strong>の「なら結婚応援団」は、県に登録した企業や店舗、NPOなどがイベントを主催し、県が情報を発信する仕組みです。公式サイトには「お見合い事業は行っておりません」と記載されており、申込みと参加費の支払いは主催者に直接行います。<strong>和歌山県</strong>は県主催の出会いイベントを開催しており、次回は2027年2月14日（みなべ町・申込締切2月2日）です。和歌山市の無料のお見合い事業「わかやまKoiむすび」は、2026年2月18日に休止しています。
            </p>
            <p>
              登録料は、市町の助成で下がる場合があります。兵庫県では9市町、滋賀県では草津市・甲賀市・日野町が登録料の助成を実施しています。対象者や金額は<Link href="/knowledge/hyogo-deai/" className="underline">ひょうご出会いサポートセンターのページ</Link>と<Link href="/knowledge/shiga/" className="underline">滋賀県のページ</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={OSAKA_URL} {...ext}>大阪府「なにわ縁結び」（2026年9月29日更新）</a>・<a href={OSAKA_PRESS_URL} {...ext}>大阪府 報道発表（2026年4月30日）</a>・<a href={NANIWA_FEE_URL} {...ext}>なにわ縁結び「料金プラン」</a>・<a href={NANIWA_FAQ_URL} {...ext}>同「よくある質問」</a>・<a href={HYOGO_URL} {...ext}>ひょうご出会いサポートセンター「はばタン会員TOP」</a>・<a href={HYOGO_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={HYOGO_NEWS_URL} {...ext}>同「お知らせ」（登録料の補助金・2026年8月24日）</a>・<a href={KYOTO_FAQ_URL} {...ext}>きょうと婚活応援センター「よくある質問」</a>・<a href={KYOTO_NEWS_URL} {...ext}>同「お知らせ」（20代限定入会無料キャンペーン・2026年8月27日）</a>・<a href={SHIGA_URL} {...ext}>滋賀県「しが結」（2026年11月13日更新）</a>・<a href={NARA_BEGINNER_URL} {...ext}>なら結婚応援団「はじめての方へ」</a>・<a href={NARA_FAQ_URL} {...ext}>同「よくある質問」</a>・<a href={WAKAYAMA_URL} {...ext}>和歌山県「わかやま出会いのＷＡ～輪～」</a>・<a href={WAKAYAMA_EVENT_URL} {...ext}>同 2027年2月14日のイベント申込ページ</a>・<a href={WAKAKOI_URL} {...ext}>わかやまKoiむすび公式サイト</a>（いずれも2026年12月16日確認）。「確認できませんでした」とした項目は、同日に各公式サイトを確認した範囲での判断です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>マッチングがある4府県の仕組みと公表実績</h2>
          <div className={body}>
            <p>
              4府県のマッチングは、いずれもAIによる紹介と、会員自身による条件検索の両方に対応しています。違いが出るのは、自分から申し込める人数の上限です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>府県</th><th className={th}>開始時期</th><th className={th}>AIマッチング</th><th className={th}>自分から申し込める人数</th><th className={th}>公表されている実績</th></tr></thead>
                <tbody>
                  {systems.map((s) => (
                    <tr key={s.pref} className={tr}>
                      <td className={`${td} whitespace-nowrap`}>{s.pref}</td>
                      <td className={td}>{s.start}</td>
                      <td className={td}>{s.ai}</td>
                      <td className={td}>{s.limit}</td>
                      <td className={td}>{s.record}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              会員数と成婚数は、府県によって集計の時点や範囲が異なります。兵庫県の累積成婚数にはイベントなどによる成婚が含まれ、滋賀県の会員数は活動中の方に限った人数です。京都府の資料には、会員数や成婚数の集計範囲の説明がありません。そのため、件数の多さだけで成婚のしやすさを比べることはできません。
            </p>
            <p>
              大阪府の「なにわ縁結び」は、お見合いを申し込めるエリアが関西2府4県とされており、府外の会員も候補になります。開始から約半年の事業であり、会員数や成婚数の公表は確認できませんでした。検討する際は、入会前に必要とされているオンライン説明会（または説明会動画）で、会員の状況を確認することをおすすめします。
            </p>
            <p className={note}>出典：<a href={OSAKA_URL} {...ext}>大阪府「なにわ縁結び」</a>・<a href={HYOGO_URL} {...ext}>ひょうご出会いサポートセンター「はばタン会員TOP」</a>・<a href={HYOGO_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={HYOGO_ABOUT_URL} {...ext}>同「ひょうご出会いサポートセンターについて」</a>・<a href={KYOTO_FAQ_URL} {...ext}>きょうと婚活応援センター「よくある質問」</a>・<a href={KYOTO_ABOUT_URL} {...ext}>同「センターについて」</a>・<a href={KYOTO_NEWS_URL} {...ext}>同「お知らせ」（検索申込可能数の効果検証・2026年11月1日）</a>・<a href={KYOTO_PRESS_URL} {...ext}>京都府 報道発表資料（2026年8月21日・PDF）</a>・<a href={SHIGA_GUIDE_URL} {...ext}>しが結「初めての方へ」</a>・<a href={SHIGA_ABOUT_URL} {...ext}>同「しが結とは」</a>・<a href={SHIGA_STATS_URL} {...ext}>滋賀県 報道発表（2026年8月28日）</a>（いずれも2026年12月16日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>システムの停止状況（2026年12月16日確認）</h2>
          <div className={body}>
            <p>
              2026年12月7日に新潟県の婚活マッチングシステムで不正アクセスが見つかり、三重県・岡山県・鳥取県・島根県などでは、予防措置としてシステムの停止が続いています（12月13日時点の当サイト確認）。当サイトでは12月16日に、大阪府・兵庫県・京都府・滋賀県の各公式サイトのお知らせと、入会申込み・会員ログインのページを確認しました。<strong>4府県とも停止のお知らせは見当たらず、各ページも表示されました</strong>。ただし、ログイン後の動作や、新潟県の事案の影響の有無についての説明は確認できていません。
            </p>
            <p>
              京都府と滋賀県では、10月にセキュリティ強化を目的としたシステムメンテナンスが行われ、両センターとも10月24日に終了を案内しています。停止中の県の一覧は<Link href="/knowledge/ai-konkatsu-jichitai/" className="underline">自治体のAI婚活のページ</Link>に掲載しています。状況は変わる可能性があるため、登録料を支払う前に、各公式サイトのお知らせをご確認ください。
            </p>
            <p className={note}>出典：<a href={`${NANIWA}/`} {...ext}>なにわ縁結び公式サイト</a>・<a href={HYOGO_NEWS_URL} {...ext}>ひょうご出会いサポートセンター「お知らせ」</a>・<a href={KYOTO_NEWS_URL} {...ext}>きょうと婚活応援センター「お知らせ」</a>・<a href={SHIGA_NEWS_URL} {...ext}>しが結「お知らせ一覧」</a>・<a href={NIIGATA_URL} {...ext}>新潟県「県が運営する婚活マッチングシステムへの不正アクセスによる個人情報の漏えいについて（第1報）」（2026年12月8日更新）</a>・<a href={MIE_URL} {...ext}>三重県「マッチングシステム『みえむすび』サービスの一時停止について（第1報）」</a>（いずれも2026年12月16日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>住まいと勤務先から選ぶ、使える支援の目安</h2>
          <div className={body}>
            <p>
              関西では府県をまたいで通勤する方も多く、勤務先の府県のセンターを使える場合があります。各センターの入会条件をもとに、当サイトが目安を整理しました。
            </p>
            <ul className="space-y-2.5">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>費用を抑えて始めたい方</strong>：京都府・兵庫県・滋賀県のいずれかに在住または在勤であれば、その府県のセンターが候補になります。3府県とも月会費と成婚料がかかりません。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>大阪府に在住・在勤・在学の方</strong>：「なにわ縁結び」のほか、勤務先が兵庫県や京都府であれば、そちらのセンターの条件にも当てはまります。1回ごとのお見合料と成婚料を含めた総額で比べることが大切です。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>奈良県・和歌山県に在住の方</strong>：県のイベントに加えて、大阪府などに勤務先があれば、その府県のマッチングの対象になります。結婚後の移住を考えている場合も、京都府・兵庫県・滋賀県の条件に当てはまる可能性があります。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>まず出会いの場に参加したい方</strong>：奈良県の「なら結婚応援団」のイベントは、事前の会員登録が不要で、県外在住の方も参加できます。兵庫県には、イベント参加が中心の無料の「あいサポ会員」があります。大阪府とJBAも、2026年12月5日に府内在住・在勤の方を対象とした婚活イベント（参加費4,000円）を開催しました。</span></li>
            </ul>
            <p className={note}>出典：前掲の各公式ページ・<a href={OSAKA_EVENT_URL} {...ext}>大阪府 報道発表「（大阪府×JBA）婚活イベントを開催します！」（2026年10月7日）</a>（2026年12月16日確認）。複数のセンターへの同時登録の可否は、公式サイトでは確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>府県別の婚姻件数と平均初婚年齢（2025年確定数）</h2>
          <div className={body}>
            <p>
              厚生労働省の人口動態統計（2025年確定数）から、関西2府4県の婚姻件数と平均初婚年齢を転記しました。府県は届出時の夫の住所により分類されています。前年差・2019年比・関西に占める割合は当サイトが算出しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>府県</th><th className={th}>2025年</th><th className={th}>2024年</th><th className={th}>前年差</th><th className={th}>2019年</th><th className={th}>2019年比</th><th className={th}>関西に占める割合</th><th className={th}>平均初婚年齢（夫／妻）</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.pref} className={tr}>
                      <td className={`${td} whitespace-nowrap`}>{m.pref}</td>
                      <td className={td}>{num(m.y2025)}件</td>
                      <td className={td}>{num(m.y2024)}件</td>
                      <td className={td}>{diff(m.y2025, m.y2024)}</td>
                      <td className={td}>{num(m.y2019)}件</td>
                      <td className={td}>{diff(m.y2025, m.y2019)}</td>
                      <td className={td}>{pct(m.y2025, kansai.y2025)}%</td>
                      <td className={td}>{m.ageH}歳／{m.ageW}歳</td>
                    </tr>
                  ))}
                  <tr className={tr}>
                    <td className={`${td} whitespace-nowrap`}>関西計</td>
                    <td className={td}>{num(kansai.y2025)}件</td>
                    <td className={td}>{num(kansai.y2024)}件</td>
                    <td className={td}>{diff(kansai.y2025, kansai.y2024)}</td>
                    <td className={td}>{num(kansai.y2019)}件</td>
                    <td className={td}>{diff(kansai.y2025, kansai.y2019)}</td>
                    <td className={td}>全国の{pct(kansai.y2025, NATIONAL_2025)}%</td>
                    <td className={td}>全国 31.0歳／29.7歳</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              2025年は大阪府が前年より3.2%増え、関西全体の件数を押し上げました。一方、京都府（−1.6%）と和歌山県（−5.2%）は減少しています。2019年と比べると、減少率は大阪府の12.4%に対し、奈良県は25.5%、和歌山県は27.2%で、府県の差が開いています。全国の減少率は18.3%です（当サイト算出）。
            </p>
            <p>
              平均初婚年齢は、滋賀県が夫30.2歳・妻29.1歳で、6府県の中で夫妻とも最も低い値です。夫が最も高いのは京都府の31.1歳、妻が最も高いのは奈良県の30.0歳です。いずれも結婚した方の平均であり、婚活を始める時期の目安を示すものではありません。
            </p>
            <p className={note}>出典：厚生労働省「令和7年 人口動態統計（確定数）」上巻 婚姻 <a href={ESTAT_MARRIAGE_URL} {...ext}>第9.1表 都道府県別にみた年次別婚姻件数</a>・<a href={ESTAT_AGE_H_URL} {...ext}>第9.12表－1 都道府県別にみた年次別夫妻の平均初婚年齢【夫】</a>・<a href={ESTAT_AGE_W_URL} {...ext}>同 第9.12表－2【妻】</a>（e-Stat、CSV、2026年12月16日確認）。平均初婚年齢は、各届出年に結婚生活に入り届け出たものについて、結婚式をあげたときまたは同居をはじめたときのうち早いほうの年齢です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>当サイトに掲載している関西の結婚相談所の件数</h2>
          <div className={body}>
            <p>
              当サイトでは、Googleマップの公開情報をもとに結婚相談所のデータベースを作成しています。関西で対象としているのは大阪府・兵庫県・京都府の3府県で、掲載件数は計{dbTotal}件です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>府県</th><th className={th}>掲載件数</th><th className={th}>取得日</th><th className={th}>件数の多い市</th><th className={th}>一覧ページ</th></tr></thead>
                <tbody>
                  {db.map((d) => (
                    <tr key={d.pref} className={tr}>
                      <td className={`${td} whitespace-nowrap`}>{d.pref}</td>
                      <td className={td}>{d.count ? `${d.count}件` : "掲載なし"}</td>
                      <td className={td}>{d.date}</td>
                      <td className={td}>{d.top}</td>
                      <td className={td}>{d.href ? <Link href={d.href} className="underline">{d.label}</Link> : "—"}</td>
                    </tr>
                  ))}
                  <tr className={tr}><td className={td}>計</td><td className={td}>{dbTotal}件</td><td className={td}>—</td><td className={td}>—</td><td className={td}>—</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              京都府は掲載62件のうち48件（約77%）が京都市、大阪府は197件のうち118件（約60%）が大阪市にあります。兵庫県は神戸市が125件のうち53件（約42%）で、姫路市や西宮市などにも分かれています（割合は当サイト算出）。対面での面談を希望する場合は、通いやすい市に相談所があるかどうかを先に確認すると、候補を絞りやすくなります。近くに相談所が少ない地域では、<Link href="/compare/online/" className="underline">オンライン対応の結婚相談所</Link>も選択肢になります。
            </p>
            <p className={note}>※当サイトの相談所データベース（Googleマップの公開情報、大阪府は2026年8月19日、兵庫県は同9月1日、京都府は同9月6日取得）の掲載状況です。滋賀県・奈良県・和歌山県に相談所がないという意味ではありません。営業状況や料金は変わる可能性があるため、各社の公式サイトでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className={body}>
            <p>
              1年以内に成婚して退会した場合の費用を、同じ条件で並べました。「なにわ縁結び」はお見合いの回数によって総額が変わるため、5回と10回の場合を当サイトで計算しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>1年以内に成婚した場合の費用</th><th className={th}>内訳</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>京都府（きょう婚ナビ）</td><td className={td}>3,000円（20代は2027年3月31日まで無料）</td><td className={td}>利用実費（1回限り）。月・年会費と成婚料なし</td></tr>
                  <tr className={tr}><td className={td}>兵庫県（はばタン会員）</td><td className={td}>5,000円</td><td className={td}>登録手数料（年間）。月会費・紹介料・成婚料なし</td></tr>
                  <tr className={tr}><td className={td}>滋賀県（しが結）</td><td className={td}>15,000円</td><td className={td}>利用登録料（2年間有効）。月会費・成婚料なし</td></tr>
                  <tr className={tr}><td className={td}>大阪府（なにわ縁結び・30歳以上）</td><td className={td}>お見合い5回で{yen(naniwaTotal(38500, 5))}、10回で{yen(naniwaTotal(38500, 10))}</td><td className={td}>登録料38,500円＋お見合料6,600円×回数＋成婚料66,000円</td></tr>
                  <tr className={tr}><td className={td}>大阪府（なにわ縁結び・29歳以下）</td><td className={td}>お見合い5回で{yen(naniwaTotal(27500, 5))}、10回で{yen(naniwaTotal(27500, 10))}</td><td className={td}>登録料27,500円＋お見合料6,600円×回数＋成婚料66,000円</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所（当サイト確認{totals.length}社）</td><td className={td}>{yen(totalMin)}〜{yen(totalMax)}（中央値{yen(totalMedian)}）</td><td className={td}>初期費用＋月会費12か月分＋成婚料（各社の下限の金額）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              京都府・兵庫県・滋賀県のセンターは、民間の結婚相談所と比べて費用が大きく抑えられます。「なにわ縁結び」は月会費がかからないため、活動が長引いても費用が増えにくい反面、お見合いの回数に応じて負担が増えます。民間の相談所は、担当者によるお相手の提案や交際中の相談を含む代わりに、月会費が活動期間に応じて積み上がります。費用を重視する方は府県のセンターから始め、支援が足りないと感じた段階で民間を検討する順序が目安になります。
            </p>
            <p className={note}>※民間の総額は、当サイトが{feeRange}に公式サイトで料金を確認した会社のうち、初期費用・月会費・成婚料をすべて公表している{totals.length}社の計算値です。お見合い料などは含めていません。<a href={SMARRIAGE_URL} {...ext}>スマリッジ</a>は、集計時点（2026年12月16日確認）で不正アクセスへの対応によりサービスを停止していたため、計算から除外しました（12月28日に公式サイトで再開を告知）。そのため、スマリッジを含む<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>のページとは社数や金額が異なります。「なにわ縁結び」の金額には、希望した場合のお見合いの立ち会い（1回1,100円）や30分以上の相談（1回3,300円）を含めていません。公的な支援の費用の出典は、前掲の各公式ページです。飲食代・交通費・証明書の発行手数料は別途かかります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>登録前に確認しておきたい点</h2>
          <div className={body}>
            <ul className="space-y-2.5">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>独身証明書の準備</strong>：4府県のマッチングでは、独身であることを示す書類が必要です（兵庫県は戸籍抄本・謄本でも可）。独身証明書は住所地ではなく本籍地の市区町村で発行されるため、早めの手配をおすすめします。「なにわ縁結び」では、所得と学歴の証明書類も求められます。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>有効期間の違い</strong>：兵庫県は1年ごと、大阪府・京都府・滋賀県は2年間です。1年あたりに換算すると、しが結は7,500円で、兵庫県の5,000円との差は年2,500円です（当サイト算出）。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>契約の相手方</strong>：「なにわ縁結び」の契約先は大阪府ではなくJBAです。申込み前に、公式サイトに掲載されている契約書・概要書面と退会・休会の規定を確認してください。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>キャンペーンの期限</strong>：京都府の20代無料は、2027年3月31日までに書類の提出などを終え、20代のうちに活動を開始した方が対象です。申込みだけでは対象になりません。</span></li>
            </ul>
            <p className={note}>出典：前掲の各公式ページ（2026年12月16日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>府県・市別の詳しいページ</h2>
          <div className={body}>
            <p>
              入会の手順や市町の助成、地域のイベントなどは、次の個別ページで整理しています。奈良県の個別ページは現在ありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>府県</th><th className={th}>当サイトのページ</th></tr></thead>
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
            <Link href="/area/osaka/" className={pill}>大阪の結婚相談所一覧</Link>
            <Link href="/area/kobe/" className={pill}>神戸・兵庫の結婚相談所一覧</Link>
            <Link href="/area/kyoto/" className={pill}>京都の結婚相談所一覧</Link>
            <Link href="/knowledge/hyogo-deai/" className={pill}>ひょうご出会いサポートセンター</Link>
            <Link href="/knowledge/shiga/" className={pill}>滋賀県の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/wakayama/" className={pill}>和歌山県の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の結婚相談所・公的な結婚支援</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/kashihara/" className={pill}>橿原の婚活と相談所の料金</Link>
            <Link href="/compare/" className={pill}>料金比較</Link>
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

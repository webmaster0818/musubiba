import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FEES, oneYearTotal, yen } from "@/data/fees";

// 事実はすべて一次情報から転記・集計（2026-12-25 確認。curl で取得した公式ページ・xlsx）。
// ■ 未婚率：総務省「令和7年国勢調査 人口等基本集計（不詳補完値）」第4-3表（e-Stat statInfId=000040506666、fileKind=0）。国籍総数・未婚÷総数。
//   全国・愛知県・名古屋市・16区の35〜39歳／40〜44歳／45〜49歳（census_nagoya.csv、scripts/census.py）。/knowledge/tokai/ の愛知県・全国の値と一致。
// ■ IBJ：www.ibjapan.com/area/aichi/nagoya/ の「相談所数 143」と区別16ページの件数（合計143）。一覧の並びが取得ごとに変わるため、
//   市の一覧8ページと区別ページ（中区3ページ・中村区2ページ。「近くにある結婚相談所」欄は除外）の和集合で143件を特定（ibj_list.csv）。
//   各相談所ページ www.ibjapan.com/area/aichi/<id>/ の料金プラン欄（143件・297プラン、すべて税込表示）を ibj_plans.csv に転記。
//   代表プラン（男女別）：40代のその性別の人が申し込めるプランのうち「入会時＋月会費×12」が最小のもの（同額なら1年総額が低い方。/knowledge/tokai/ と同じ規則）。
//   除外：20代・U39など40代が対象外の年齢限定、シングルマザー/ファザー、職業限定（医療従事者・現場主義）、移籍・乗り換え、再婚応援、お試し・半年・3ヶ月限定、従量制（お見合い料コース）。
//   1年総額＝入会時初期費用＋月会費×12＋成婚料（お見合い料・オプション・更新料は含まない）。ibj_shop_summary.csv・ibj_stats.csv（scripts/shopsummary.py）。
//   年齢に関する記載：ibj_age.csv（scripts/agecheck.py）、IBJ「この相談所の特徴」タグは ibj_features.csv。区別：ibj_ward.csv（scripts/ward.py）。
//   IBJ の各相談所ページには「掲載している料金情報は最新ではない可能性があります」との注記あり。
//   公式との照合：Compassion（compassion-aichi.jp/menu/）はエクセレントプランが IBJ と一致、公式にはライト・スタンダードもあり IBJ 未掲載。
//   コスモスプリマリエ（cosmosp.com/plan/）の公式料金表は JBA 等の別プランで、IBJ の SP プランは公式の料金ページに見当たらず。
// ■ 全国22社の1年総額：data/fees.ts の oneYearTotal()（2026-12-25 時点 22社・125,400〜807,400円・中央値399,200円）。本ページで動的に算出。
// ■ 公的な支援：あいち結婚サポートセンター（あいマリ）トップ・よくあるご質問・初めての方へ・イベント情報（3ページ・13件）・名古屋市内の出張登録会（1/16・2/21 橘コミュニティセンター）・
//   いち婚 第2弾の詳細（男女とも23〜35歳）。名古屋市「出会いや結婚を希望される方・新婚世帯等の方へのご案内」（2026年12月4日更新）、
//   「名古屋de大規模婚活2026」（2026年11月13日更新・20歳以上39歳以下）、「名古屋市結婚新生活支援事業」（2026年4月1日更新・夫婦等ともに39歳以下）、
//   緑区恋活BBQ のチラシ PDF（25〜44歳・2026年11月1日・費用2,500円）、未来に繋がる出会い応援イベント（20歳から39歳）、市の「一部のウェブサイト・システムの利用停止について」（結婚支援の掲載なし）。

const CHECKED = "2026年12月25日";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040506666&fileKind=0";
const IBJ_CITY_URL = "https://www.ibjapan.com/area/aichi/nagoya/";
const IBJ_SHOP = "https://www.ibjapan.com/area/aichi";
const AM = "https://ai-mari.pref.aichi.jp";
const AM_TOP_URL = `${AM}/`;
const AM_FAQ_URL = `${AM}/faq`;
const AM_BEGINNER_URL = `${AM}/beginner`;
const AM_EVENT_URL = `${AM}/event/`;
const AM_NAGOYA_URL = `${AM}/event/%e3%81%82%e3%81%84%e3%83%9e%e3%83%aa%e5%87%ba%e5%bc%b5%e7%99%bb%e9%8c%b2%e4%bc%9a%e3%80%80%e5%90%8d%e5%8f%a4%e5%b1%8b%e5%b8%82%e5%86%85%e9%96%8b%e5%82%ac%e6%83%85%e5%a0%b1-3/`;
const NC = "https://www.city.nagoya.jp";
const NC_ANNAI_URL = `${NC}/kodomo/kodomomirai/1049468.html`;
const NC_DAIKIBO_URL = `${NC}/kodomo/kodomomirai/1009365.html`;
const NC_SHINSEIKATSU_URL = `${NC}/kodomo/kodomomirai/1033682.html`;
const NC_BBQ_PDF = `${NC}/_res/projects/default_project/_page_/001/049/468/0925.pdf`;
const COMPASSION_URL = "https://compassion-aichi.jp/menu/";
const COSMOS_URL = "https://www.cosmosp.com/plan/";

// 令和7年国勢調査（不詳補完値）第4-3表。未婚率＝未婚÷総数（当サイト算出）
const census = [
  { age: "35〜39歳", nM: 41.9, nF: 30.8, aM: 39.7, aF: 24.8, jM: 41.7, jF: 29.7 },
  { age: "40〜44歳", nM: 34.5, nF: 23.9, aM: 32.6, aF: 18.9, jM: 34.4, jF: 23.1 },
  { age: "45〜49歳", nM: 31.4, nF: 21.8, aM: 29.5, aF: 17.0, jM: 30.6, jF: 20.4 },
];
// 名古屋市の40〜49歳の未婚者数（同表）
const unmarried40s = { m: 51845, f: 34060 };

// IBJ加盟 名古屋市143件の代表プラン（40代が申し込めるもの）の集計（ibj_stats.csv）
const ibj = {
  n: 143,
  male: { n: 143, min: 220000, median: 456000, max: 807400, under: 33 },
  female: { n: 142, min: 220000, median: 443300, max: 807400, under: 34 },
  medInit: 88000,
  medMonth: 11000,
  medFee: 220000,
  sexDiff: 8,
  fee220k: 87,
};

// 区別（IBJの区ページの件数・男性の代表プランの1年総額）と、令和7年国勢調査の40代の未婚者数・40〜44歳の未婚率
const wards = [
  { ward: "中区", n: 43, median: 462000, under: 10, mM: 3006, mF: 2741, rM: 47.2, rF: 44.9 },
  { ward: "中村区", n: 26, median: 462000, under: 6, mM: 4094, mF: 2531, rM: 43.7, rF: 32.4 },
  { ward: "東区", n: 11, median: 451000, under: 1, mM: 2053, mF: 2083, rM: 33.1, rF: 29.9 },
  { ward: "西区", n: 9, median: 462000, under: 3, mM: 3661, mF: 2468, rM: 37.3, rF: 26.0 },
  { ward: "千種区", n: 8, median: 399800, under: 4, mM: 3604, mF: 3035, rM: 34.7, rF: 28.7 },
  { ward: "中川区", n: 7, median: 418000, under: 3, mM: 5154, mF: 2925, rM: 38.3, rF: 24.4 },
  { ward: "昭和区", n: 7, median: 453200, under: 1, mM: 2036, mF: 1454, rM: 28.7, rF: 21.2 },
  { ward: "緑区", n: 6, median: 478100, under: 0, mM: 4268, mF: 2389, rM: 25.2, rF: 14.6 },
  { ward: "天白区", n: 5, median: 456000, under: 0, mM: 3369, mF: 1970, rM: 32.8, rF: 20.4 },
  { ward: "瑞穂区", n: 5, median: 462000, under: 0, mM: 2208, mF: 1500, rM: 30.5, rF: 19.8 },
  { ward: "港区", n: 4, median: 374550, under: 3, mM: 3294, mF: 1565, rM: 39.1, rF: 21.0 },
  { ward: "北区", n: 3, median: 400000, under: 1, mM: 3588, mF: 2373, rM: 38.3, rF: 27.2 },
  { ward: "守山区", n: 3, median: 462000, under: 1, mM: 3457, mF: 2147, rM: 29.3, rF: 18.8 },
  { ward: "名東区", n: 3, median: 470800, under: 0, mM: 2985, mF: 2057, rM: 26.5, rF: 18.7 },
  { ward: "熱田区", n: 2, median: 539000, under: 0, mM: 1686, mF: 1062, rM: 38.9, rF: 27.1 },
  { ward: "南区", n: 1, median: 638000, under: 0, mM: 3382, mF: 1760, rM: 40.3, rF: 24.9 },
];

// 男性の代表プランで1年総額が399,200円未満の33件（安い順。同額はIBJ加盟番号順）。f＝女性の代表プランの1年総額が異なる場合の値
const under = [
  { id: "80658", name: "ファーレン名古屋", ward: "中区", plan: "オンライン限定コース", ini: 50000, mo: 10000, fee: 50000 },
  { id: "84749", name: "MUSUBU Marriage", ward: "中区", plan: "はじめての婚活プラン", ini: 30000, mo: 8000, fee: 120000 },
  { id: "08841", name: "結婚相談所プリヴェール", ward: "中村区", plan: "データマッチングαコース", ini: 55000, mo: 7700, fee: 110000 },
  { id: "01838", name: "Wedding Lead", ward: "中区", plan: "お気軽プラン", ini: 33000, mo: 5500, fee: 165000 },
  { id: "28020", name: "婚活・結婚相談所 ラニバ ～Lanniva～", ward: "西区", plan: "手軽でじっくり『ライト＆特別α』プラン", ini: 33000, mo: 5500, fee: 165000 },
  { id: "61907", name: "良縁会オフィス", ward: "北区", plan: "シンプルコ-ス", ini: 33000, mo: 3000, fee: 220000 },
  { id: "30188", name: "55marriage", ward: "千種区", plan: "スタンダード", ini: 20000, mo: 10000, fee: 150000 },
  { id: "44143", name: "名古屋婚活・結婚相談所 Will・Partner (ウィルパートナー)", ward: "中村区", plan: "ベーシック料金", ini: 55000, mo: 7700, fee: 165000 },
  { id: "99565", name: "結婚相談所 ＥＬＩＸＩＲ～エリクシールブライダル～", ward: "西区", plan: "プラチナプラン", ini: 59400, mo: 7700, fee: 165000 },
  { id: "27558", name: "ViVi Plus（ビビ プラス）", ward: "中川区", plan: "ベーシックコース", ini: 55000, mo: 8800, fee: 165000 },
  { id: "88875", name: "jyujyu（ジュジュ）", ward: "中区", plan: "カジュアルプラン", ini: 66000, mo: 3300, fee: 220000 },
  { id: "95232", name: "RYUSO HAPPY MARRIAGE", ward: "港区", plan: "シンプルプラン", ini: 44000, mo: 5500, fee: 220000 },
  { id: "86249", name: "アベック", ward: "中区", plan: "ノーマルコース", ini: 55000, mo: 9900, fee: 165000 },
  { id: "47329", name: "結婚相談室 KOHARA in 名古屋", ward: "中村区", plan: "料金プラン", ini: 70000, mo: 6000, fee: 200000 },
  { id: "21409", name: "結婚相談所 ブライズデザイン", ward: "中村区", plan: "結婚相談所フル活用プラン", ini: 44000, mo: 11000, fee: 176000 },
  { id: "31669", name: "En ＆ En", ward: "中区", plan: "ライトプラン", ini: 60000, mo: 8000, fee: 200000 },
  { id: "83066", name: "Lien briller・ともに", ward: "昭和区", plan: "結婚相談所プラン", ini: 59600, mo: 11000, fee: 165000 },
  { id: "62394", name: "婚活支援サロン Capital", ward: "中区", plan: "スタンダード", ini: 71500, mo: 5500, fee: 220000 },
  { id: "23486", name: "Marriage YELL ブライダル名古屋", ward: "西区", plan: "ダイヤモンドプラン", ini: 33000, mo: 8800, fee: 220000 },
  { id: "31727", name: "はーと", ward: "中川区", plan: "かまわないでプラン", ini: 70000, mo: 10000, fee: 170000 },
  { id: "61001", name: "コスモスプリマリエ", ward: "中区", plan: "ティアラSPプラン", ini: 70000, mo: 12000, fee: 150000, f: 340000 },
  { id: "37684", name: "愛知婚活", ward: "港区", plan: "愛知婚活プラン", ini: 51700, mo: 7700, fee: 220000 },
  { id: "05502", name: "TAKUMI mariage", ward: "中区", plan: "ベーシックプラン", ini: 66000, mo: 8800, fee: 198000 },
  { id: "79693", name: "結婚相談所 Floria", ward: "守山区", plan: "ベーシックプラン", ini: 74800, mo: 11000, fee: 165000 },
  { id: "19737", name: "Oneday", ward: "中川区", plan: "わくわくプラン", ini: 66000, mo: 7700, fee: 220000 },
  { id: "03316", name: "結婚相談所 HAPPY", ward: "中区", plan: "エコノミーコース", ini: 55000, mo: 8800, fee: 220000 },
  { id: "69426", name: "良いご縁の会", ward: "千種区", plan: "サポートW", ini: 55000, mo: 8800, fee: 220000 },
  { id: "79092", name: "名古屋 結婚相談所 Get marry（ゲットマリー）", ward: "港区", plan: "スタンダードコース", ini: 33000, mo: 11000, fee: 220000 },
  { id: "73425", name: "willRing", ward: "千種区", plan: "ライトプラン", ini: 99000, mo: 7700, fee: 198000 },
  { id: "84138", name: "福aru婚 わらび", ward: "中村区", plan: "福aruプラン", ini: 77000, mo: 7700, fee: 220000 },
  { id: "87054", name: "JSDF Unite", ward: "千種区", plan: "Lite", ini: 77000, mo: 9800, fee: 198000 },
  { id: "07503", name: "marriage concierge Sweet Suite", ward: "中村区", plan: "ライトコース", ini: 55000, mo: 9900, fee: 220000 },
  { id: "94997", name: "良縁の神様", ward: "東区", plan: "シンプルコース", ini: 46200, mo: 11000, fee: 220000 },
];

// 20代・30代向けの割引・限定プランがある22件（ibj_age.csv）のうち、差額を比べられる21件。Sweet Suite（07503）は20代限定割がライトコース対象外のため除外（公式 /price/ 2026-12-27確認）。y＝若い年代のプランで最も低い1年総額、m40＝40代男性の代表プランの1年総額
const youth = [
  { id: "01502", name: "オーネット名古屋店", young: "スタンダードプラン（20代割）", y: 497200, m40: 599280 },
  { id: "03316", name: "結婚相談所 HAPPY", young: "20代コース", y: 374000, m40: 380600 },
  { id: "06303", name: "MORE HAPPINESS", young: "20代応援プラン", y: 521400, m40: 583000 },
  { id: "14252", name: "結婚相談所 HEART LINK plus", young: "20代限定プラン", y: 360800, m40: 462000 },
  { id: "15421", name: "ブライダルサロンZERO名古屋店", young: "20代限定プラン", y: 413600, m40: 440000 },
  { id: "20206", name: "婚活名古屋 ラパンブラン結婚相談所", young: "U39応援プラン（39歳以下の方限定）", y: 407000, m40: 550000 },
  { id: "22510", name: "結婚相談所 other half名古屋", young: "20代応援プラン", y: 400400, m40: 477400 },
  { id: "35636", name: "marryDAYS 美容・販売職の為の結婚相談所", young: "２０代応援コース", y: 331000, m40: 400000 },
  { id: "36294", name: "婚活サロンcoccole(コッコレ)", young: "20代婚活応援プラン", y: 330000, m40: 452000 },
  { id: "37692", name: "ソレイユ", young: "レギュラープラン（30代まで）", y: 442000, m40: 490000 },
  { id: "38761", name: "マリッジコンシェルジュ CUCURIN", young: "アンダー29プラン", y: 407000, m40: 550000 },
  { id: "43389", name: "みずたま 婚活salon", young: "20代限定コース", y: 451000, m40: 528000 },
  { id: "46267", name: "SunRise Wedding", young: "☆20代限定プラン☆", y: 336600, m40: 423600 },
  { id: "60331", name: "キャリアざかりの婚活応援団 Achiever's", young: "U-28プラン", y: 418000, m40: 594000 },
  { id: "61001", name: "コスモスプリマリエ", young: "20代SPプラン", y: 246000, m40: 364000 },
  { id: "62979", name: "つづく結び", young: "20代限定プラン", y: 382800, m40: 440000 },
  { id: "74074", name: "ブライダルサロンbouquet", young: "20代は成婚料55,000円引き（説明文）", y: 442200, m40: 497200 },
  { id: "82770", name: "名古屋寺婚 Mark(マーク)", young: "33歳以下限定プラン", y: 495000, m40: 528000 },
  { id: "87134", name: "婚活サポート アテンダー 名古屋店", young: "【20代限定コース】", y: 413600, m40: 440000 },
  { id: "96184", name: "NY.marriage", young: "メンズヤングプラン（20代男性向け）", y: 538000, m40: 638000 },
  { id: "98577", name: "センチュリーブライダル", young: "２０代の方応援プレミアムプラン", y: 377600, m40: 400000 },
];

const totals = FEES.map((f) => oneYearTotal(f.slug)).filter((n): n is number => n !== null).sort((a, b) => a - b);
const median = (xs: number[]) => (xs.length % 2 ? xs[(xs.length - 1) / 2] : (xs[xs.length / 2 - 1] + xs[xs.length / 2]) / 2);
const yenMan = (n: number) => `${(n / 10000).toFixed(1)}万円`;

const SWEET_URL = "https://mc-sweetsuite.com/price/";

const TITLE = "名古屋の結婚相談所と40代｜40代前半の未婚率は男性34.5%・女性23.9%、市内143件の1年総額は男性中央値45.6万円";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "名古屋市の40代前半の未婚率（令和7年国勢調査）と、IBJ加盟の名古屋市内143件で40代が申し込めるプランの1年総額（男性の中央値456,000円）を集計しました。年齢による料金差がある22件、市と県の結婚支援で40代が対象になる事業も整理しています。",
  alternates: { canonical: "/knowledge/nagoya-40dai/" },
};

const faqs = [
  {
    q: "名古屋市の40代の未婚率はどのくらいですか？",
    a: "令和7年国勢調査（不詳補完値）によると、名古屋市の40〜44歳の未婚率は男性34.5%・女性23.9%、45〜49歳は男性31.4%・女性21.8%です（未婚者数÷人口で当サイト算出）。愛知県全体（40〜44歳 男性32.6%・女性18.9%）より高く、女性の40〜44歳は全国（23.1%）も上回っています。名古屋市の40〜49歳の未婚者は男性51,845人・女性34,060人です。",
  },
  {
    q: "名古屋市の結婚相談所に40代で入会すると、1年でいくらかかりますか？",
    a: "IBJの相談所検索で名古屋市に所在する143件の料金プランを当サイトで集計したところ、40代が申し込めるプランのうち入会時の費用と月会費12か月分の合計が最も低いプランを各相談所の代表とした場合、1年で成婚退会したときの総額（入会時＋月会費×12＋成婚料）の中央値は男性456,000円、女性443,300円でした（2026年12月25日時点のIBJ掲載額）。お見合い料やオプション費用は含みません。",
  },
  {
    q: "40代だと結婚相談所の料金は高くなりますか？",
    a: "名古屋市のIBJ加盟143件のうち22件が、20代・30代向けの割引プランや年齢限定プランをIBJのページに掲載していました。このうち割引後の総額を比べられる21件では、若い年代が使えるプランの1年総額と、40代男性が申し込める代表プランの1年総額の差は中央値77,000円（6,600円〜176,000円）です。一方、40代以上を名指ししたプランや記載は3件で、そのうち1件（ソレイユ）は40代以降の月会費が30代までより4,000円高い設定でした。",
  },
  {
    q: "名古屋市の公的な婚活支援は40代も利用できますか？",
    a: "愛知県のあいち結婚サポートセンター（あいマリ）は「18歳から概ね49歳まで」の独身の方が対象で、入会金・月会費・成婚料はかかりません。一方、名古屋市が令和8年度に開催した婚活イベント3件のうち2件は39歳以下が対象で、40代前半（44歳まで）が参加できたのは2026年11月1日の緑区恋活BBQだけでした（終了）。名古屋市結婚新生活支援事業は、婚姻日に夫婦ともに39歳以下であることが条件のため、40代の方の結婚は対象になりません。",
  },
  {
    q: "当サイトの「名古屋・愛知の結婚相談所113件」とはどう違いますか？",
    a: "/area/nagoya/ の113件は、Googleマップのデータ（2026年8月23日取得）から愛知県全体の結婚相談所を集めた一覧です。本ページの143件は、IBJの相談所検索で所在地が名古屋市内の加盟相談所の件数（2026年12月25日時点）で、IBJに加盟していない相談所は含みません。集計の対象と時点が異なるため、件数は一致しません。",
  },
  {
    q: "40代女性の成婚率はどのくらいですか？",
    a: "IBJの「成婚白書 2024年度版」では、女性の成婚率は40〜44歳が22.5%、45歳以上が15.7%です。名古屋市だけの値は公表されていません。算出方法や男性との比較は、当サイトの「結婚相談所の40代女性の成婚率」で整理しています。",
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
  headline: "名古屋の結婚相談所と40代の婚活：名古屋市の40代の未婚率、IBJ加盟143件の1年総額と年齢による料金差、40代が対象になる公的支援",
  description:
    "令和7年国勢調査による名古屋市・16区の40代の未婚率、IBJ加盟の名古屋市内143件で40代が申し込めるプランの1年総額（男女別）、年齢で料金が変わる相談所の数、あいマリと名古屋市の結婚支援の年齢条件を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-25",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/nagoya-40dai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "名古屋の結婚相談所と40代", item: "https://mu-su-bi-ba.com/knowledge/nagoya-40dai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 min-w-[11rem]";
const tr = "border-t border-[#E5DCCF] align-top";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const lnk = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeNagoya40dai() {
  const natMed = median(totals);
  const diffs = youth.map((r) => r.m40 - r.y).sort((a, b) => a - b);
  const diffMed = median(diffs);
  const nakaNakamura = wards[0].n + wards[1].n;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "名古屋の結婚相談所と40代" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          名古屋の結婚相談所と40代の婚活：名古屋市の40代の未婚率、IBJ加盟143件の1年総額と年齢による料金差、40代が対象になる公的支援
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月29日（大規模婚活の第1回の終了を反映）。前回更新: 2026年12月27日（Sweet Suiteの割引の対象コースを同日に公式サイトで確認して修正。そのほかは{CHECKED}に確認。IBJの相談所検索の名古屋市・16区のページと143件の相談所ページ、あいち結婚サポートセンター、名古屋市の結婚支援のページを使用。未婚率は令和7年国勢調査から当サイトが算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />名古屋市の40代の婚活に関する数値（2026年12月25日時点）
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>未婚率</strong>：名古屋市の40〜44歳は<strong>男性34.5%・女性23.9%</strong>で、愛知県（男性32.6%・女性18.9%）より高く、女性は全国（23.1%）も上回ります。40〜49歳の未婚者は男性{unmarried40s.m.toLocaleString("ja-JP")}人・女性{unmarried40s.f.toLocaleString("ja-JP")}人です（令和7年国勢調査）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>相談所の数と費用</strong>：IBJの相談所検索で名古屋市に所在する加盟相談所は<strong>{ibj.n}件</strong>で、うち{nakaNakamura}件が中区と中村区にあります。40代が申し込める代表プランの1年総額の中央値は<strong>男性{yen(ibj.male.median)}・女性{yen(ibj.female.median)}</strong>で、当サイトが公式料金を確認している24社のうち初期費用・月会費・成婚料を公表している{totals.length}社の中央値{yen(natMed)}を上回ります（当サイト集計）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>年齢による料金差</strong>：143件のうち<strong>22件</strong>が20代・30代向けの割引や年齢限定プランを掲載しており、40代男性の代表プランとの差は、比較できる21件の中央値で{yen(diffMed)}です。40代以上を名指ししたプランは3件でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>公的な支援</strong>：県の<strong>あいマリ（18歳から概ね49歳まで・費用なし）</strong>は40代も利用できます。名古屋市の令和8年度の婚活イベント3件のうち40代前半が参加できたのは1件（終了）で、<strong>結婚新生活支援事業は夫婦ともに39歳以下が条件</strong>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">名古屋市の40代の未婚率（令和7年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和7年国勢調査の不詳補完値（配偶関係が不詳の方を統計的に補完した値）から、年齢別の未婚者数を人口で割って未婚率を算出しました。比較のため、40代の直前の35〜39歳も掲載しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>名古屋市 男性</th><th className={th}>名古屋市 女性</th><th className={th}>愛知県 男性</th><th className={th}>愛知県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={`${td} font-medium`}>{c.nM}%</td><td className={`${td} font-medium`}>{c.nF}%</td><td className={td}>{c.aM}%</td><td className={td}>{c.aF}%</td><td className={td}>{c.jM}%</td><td className={td}>{c.jF}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              名古屋市の未婚率は、どの年齢層でも愛知県全体を上回っています。差が大きいのは女性で、40〜44歳は名古屋市23.9%に対して愛知県18.9%と5.0ポイント、45〜49歳は21.8%に対して17.0%と4.8ポイントの差があります。男性の40〜44歳（34.5%）は全国（34.4%）とほぼ同じ水準です。
            </p>
            <p>
              名古屋市の40〜49歳の未婚者は、男性{unmarried40s.m.toLocaleString("ja-JP")}人、女性{unmarried40s.f.toLocaleString("ja-JP")}人で、男性が女性の約{(unmarried40s.m / unmarried40s.f).toFixed(2)}倍です（当サイト算出）。区ごとの値は、後述の「区別の相談所数と40代の未婚者数」に掲載しています。なお、当サイトの<Link href="/knowledge/40s/" className={lnk}>40代の婚活の現状</Link>に掲載している全国の40〜44歳の未婚割合（男性32.2%・女性21.3%）は2020年の国勢調査の値で、本ページの2025年の値とは調査年が異なります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和7年国勢調査 人口等基本集計（不詳補完値）」第4-3表 男女、年齢（5歳階級）、配偶関係、国籍総数か日本人別人口（e-Stat）</a>（{CHECKED}確認）。国籍総数の値を使用し、未婚率・倍率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">名古屋市のIBJ加盟143件で40代が申し込めるプランの1年総額</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJの相談所検索の名古屋市のページには、{CHECKED}時点で「相談所数 143」と表示されています。当サイトは、市の一覧ページと16区のページから143件すべてを特定し、各相談所のページに掲載された料金プラン（計297プラン、すべて税込表示）を転記しました。
            </p>
            <p>
              集計の方法は次のとおりです。各相談所について、40代の男性・女性がそれぞれ申し込めるプランのうち、入会時初期費用と月会費12か月分の合計が最も低いものを代表プランとしました。20代限定・39歳以下限定などの年齢限定、シングルマザー・ファザー向け、職業限定、他社からの移籍・乗り換え向け、お試し・半年・3か月限定、お見合いごとに料金がかかる従量制のプランは除いています。1年総額は「入会時初期費用＋月会費×12＋成婚料」で、お見合い料・オプション・更新料は含みません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>件数</th><th className={th}>1年総額の中央値</th><th className={th}>最小〜最大</th><th className={th}>{yen(natMed)}未満</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>40代男性が申し込める代表プラン</td><td className={td}>{ibj.male.n}件</td><td className={`${td} font-medium`}>{yen(ibj.male.median)}</td><td className={td}>{yen(ibj.male.min)}〜{yen(ibj.male.max)}</td><td className={td}>{ibj.male.under}件</td></tr>
                  <tr className={tr}><td className={td}>40代女性が申し込める代表プラン</td><td className={td}>{ibj.female.n}件</td><td className={`${td} font-medium`}>{yen(ibj.female.median)}</td><td className={td}>{yen(ibj.female.min)}〜{yen(ibj.female.max)}</td><td className={td}>{ibj.female.under}件</td></tr>
                  <tr className={tr}><td className={td}>（比較）当サイトが公式料金を確認している24社のうち、3項目を公表している社</td><td className={td}>{totals.length}社</td><td className={td}>{yen(natMed)}</td><td className={td}>{yen(totals[0])}〜{yen(totals[totals.length - 1])}</td><td className={td}>－</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              女性が142件なのは、男性専門の相談所が1件あるためです。男女で代表プランの1年総額が異なる相談所は{ibj.sexDiff}件で、いずれも女性の方が低い設定でした。代表プランの内訳の中央値は、入会時初期費用{yen(ibj.medInit)}、月会費{yen(ibj.medMonth)}、成婚料{yen(ibj.medFee)}（男性）です。成婚料は143件中{ibj.fee220k}件が220,000円で、最も多い金額でした。
            </p>
            <p>
              名古屋市内の中央値（男性{yenMan(ibj.male.median)}）は、当サイトが料金を確認している全国の相談所{totals.length}社の中央値（{yenMan(natMed)}）より約{yenMan(ibj.male.median - natMed)}高い水準です。ただし、全国の{totals.length}社は当サイトがレビューしている相談所から選んだもので、IBJに加盟していない相談所も含みます。名古屋市の143件とは対象の選び方が異なるため、比較は目安としてご覧ください。
            </p>
            <p>
              男性の代表プランで1年総額が{yen(natMed)}を下回るのは次の{under.length}件です。料金が安い順に掲載しており、サポート内容や会員数の比較ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所（IBJのページ）</th><th className={th}>区</th><th className={th}>プラン</th><th className={th}>入会時</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {under.map((r) => (
                    <tr key={r.id} className={tr}>
                      <td className={tdName}><a href={`${IBJ_SHOP}/${r.id}/`} {...ext}>{r.name}</a></td>
                      <td className={td}>{r.ward}</td>
                      <td className={td}>{r.plan}</td>
                      <td className={td}>{yen(r.ini)}</td>
                      <td className={td}>{yen(r.mo)}</td>
                      <td className={td}>{yen(r.fee)}</td>
                      <td className={`${td} font-medium`}>{yen(r.ini + r.mo * 12 + r.fee)}{r.f ? `（女性 ${yen(r.f)}）` : ""}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              最も低いファーレン名古屋の220,000円は、どの地域の方でも入会できる「オンライン限定コース」の金額で、同社の来店型のスタンダードコースは1年総額370,000円です。コスモスプリマリエは40〜60歳を対象とする「ティアラSPプラン」が代表プランで、月会費は男性12,000円・女性10,000円です。このほか、女性の代表プランだけが{yen(natMed)}を下回る相談所が1件（結婚相談所アメジスト 女性プラン378,400円）あります。
            </p>
            <p>
              IBJの各相談所のページには「掲載している料金情報は最新ではない可能性があります」と記載されています。当サイトが公式サイトと照合した2件のうち、Compassionはエクセレントプランの料金がIBJの掲載と一致しましたが、公式サイトにはIBJに掲載されていないライトプラン（1年総額371,800円）とスタンダードプランもありました。コスモスプリマリエの公式の料金ページには、IBJに掲載されているSPプランは見当たりませんでした。入会を検討する際は、各相談所の無料相談で最新の料金をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「愛知県名古屋市の結婚相談所一覧」</a>と区別16ページ、各相談所のページ（143件）、<a href={COMPASSION_URL} {...ext}>Compassion「サービス・料金」</a>、<a href={COSMOS_URL} {...ext}>コスモスプリマリエ「料金・プラン」</a>（いずれも{CHECKED}確認）。代表プランの選び方・1年総額・中央値は当サイトの集計です。全国{totals.length}社の値は<Link href="/knowledge/cost/" className={lnk}>結婚相談所の料金</Link>と同じ当サイトの料金データから算出しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年齢によって料金が変わる相談所（143件中22件）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              143件の料金プランのプラン名と説明文から、年齢に関する記載を抜き出しました。20代・30代向けの割引や、29歳以下・33歳以下・39歳以下などの年齢限定プランを掲載していたのは22件です。このうち21件について、若い年代が使えるプランの1年総額と、40代男性が申し込める代表プランの1年総額を並べると、差は中央値{yen(diffMed)}（{yen(diffs[0])}〜{yen(diffs[diffs.length - 1])}）でした。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>若い年代向けのプラン・割引</th><th className={th}>若い年代の1年総額</th><th className={th}>40代男性の1年総額</th><th className={th}>差額</th></tr></thead>
                <tbody>
                  {youth.map((r) => (
                    <tr key={r.id} className={tr}><td className={tdName}><a href={`${IBJ_SHOP}/${r.id}/`} {...ext}>{r.name}</a></td><td className={td}>{r.young}</td><td className={td}>{yen(r.y)}</td><td className={td}>{yen(r.m40)}</td><td className={`${td} font-medium`}>{yen(r.m40 - r.y)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              表に含めていない1件はmarriage concierge Sweet Suiteです。同社は20代の方の初期費用を20,000円割り引いていますが、<a href={SWEET_URL} {...ext}>公式の料金ページ</a>では、総額が最も低いライトコース（1年総額393,800円）は割引の対象外です。割引後のスタンダードコースは1年総額468,400円で、ライトコースを上回ります（2026年12月27日確認、当サイト計算）。
            </p>
            <p>
              40代以上を名指ししたプランや記載があったのは3件です。ソレイユは「レギュラープラン（30代まで）」の月会費11,000円に対し、「レギュラープラン（40代以降）」は15,000円で、40代の方が高い設定です。コスモスプリマリエは40〜60歳を対象とする「ティアラSPプラン」を掲載しています。Compassionが掲載している唯一のプランは「45歳以上、再婚希望の方に寄り添うプラン」と説明されています（公式サイトでは再婚専門の相談所と案内されています）。
            </p>
            <p>
              IBJが各相談所のページに表示している「この相談所の特徴」のタグでは、「40代におすすめ」を付けている相談所が143件中17件、「50代以上におすすめ」が8件、「30代におすすめ」が27件でした。これらのタグは各相談所が設定するもので、IBJや当サイトが実績を確認した表示ではありません。
            </p>
            <p>
              相談所全体の入会年齢の上限を記載したIBJのページは、143件の中では確認できませんでした。年齢の条件はプラン単位で記載されているのみです。入会年齢の上限は公式サイトや無料相談で示される場合があるため、事前にご確認ください。大手の相談所の入会年齢の条件は<Link href="/knowledge/nyukai-nenrei/" className={lnk}>結婚相談所は何歳から入会できるか</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：IBJの各相談所のページ（143件）の料金プラン欄と「この相談所の特徴」欄（{CHECKED}確認）。説明文に割引額が書かれているブライダルサロンbouquetは、その額を差し引いて若い年代の1年総額を計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">区別の相談所数と40代の未婚者数</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJの区別ページの件数と、令和7年国勢調査の区別の40代の未婚者数・40〜44歳の未婚率を並べました。相談所数の多い順です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区</th><th className={th}>IBJ加盟</th><th className={th}>1年総額の中央値（男性）</th><th className={th}>{yen(natMed)}未満</th><th className={th}>40〜49歳の未婚者 男性・女性</th><th className={th}>40〜44歳の未婚率 男性・女性</th></tr></thead>
                <tbody>
                  {wards.map((w) => (
                    <tr key={w.ward} className={tr}><td className={td}>{w.ward}</td><td className={td}>{w.n}件</td><td className={td}>{yen(w.median)}</td><td className={td}>{w.under}件</td><td className={td}>{w.mM.toLocaleString("ja-JP")}人・{w.mF.toLocaleString("ja-JP")}人</td><td className={td}>{w.rM}%・{w.rF}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              相談所は、名古屋駅のある中村区と栄・伏見のある中区に{nakaNakamura}件（{((nakaNakamura / ibj.n) * 100).toFixed(1)}%）が集まっています。40代の未婚率も中区（40〜44歳 男性47.2%・女性44.9%）と中村区（男性43.7%・女性32.4%）が市内で高い一方、未婚者の人数が多いのは中川区・緑区・中村区などで、住んでいる区と相談所の多い区は一致しません。件数が少ない区は、1年総額の中央値が1〜3件の値で決まるため、区どうしの比較の目安にはなりません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「愛知県名古屋市の結婚相談所一覧」</a>の区別ページ、<a href={CENSUS_URL} {...ext}>令和7年国勢調査（不詳補完値）第4-3表</a>（いずれも{CHECKED}確認）。中央値・割合は当サイトの集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">名古屋市・愛知県の公的な結婚支援で40代が対象になるもの</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              名古屋市の公式サイトと、あいち結婚サポートセンター（あいマリ）の公式サイトで、名古屋市にお住まいの方が利用できる結婚支援の年齢条件を確認しました。あいマリは{CHECKED}時点で通常どおり表示されており、停止の告知はありませんでした。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>年齢の条件</th><th className={th}>40代</th><th className={th}>費用・時期</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={tdName}><a href={AM_TOP_URL} {...ext}>あいち結婚サポートセンター（あいマリ）</a><br />愛知県</td><td className={td}>18歳から概ね49歳までの独身で、県内在住・在勤・在学または移住の意思がある方</td><td className={`${td} font-medium`}>対象</td><td className={td}>入会金・月会費・紹介料・成婚料なし。会員数4,890名（2026年11月30日時点）</td></tr>
                  <tr className={tr}><td className={tdName}><a href={AM_NAGOYA_URL} {...ext}>あいマリ出張登録会（名古屋市内）</a></td><td className={td}>あいマリの入会面談（本人確認）</td><td className={`${td} font-medium`}>対象</td><td className={td}>2027年1月16日（土）・2月21日（日）、名古屋市橘コミュニティセンター</td></tr>
                  <tr className={tr}><td className={tdName}><a href={NC_BBQ_PDF} {...ext}>緑区恋活BBQin大高緑地</a><br />名古屋市緑区役所</td><td className={td}>名古屋市在住・在学・在勤の25〜44歳の独身の方</td><td className={td}>44歳まで</td><td className={td}>2,500円。2026年11月1日開催（終了）</td></tr>
                  <tr className={tr}><td className={tdName}><a href={NC_DAIKIBO_URL} {...ext}>名古屋de大規模婚活2026</a><br />名古屋市</td><td className={td}>20歳以上39歳以下の独身で、市内在住・在勤・在学の方</td><td className={td}>対象外</td><td className={td}>500円。2026年12月5日（終了）・2027年1月11日（申込みは12月14日で締切）</td></tr>
                  <tr className={tr}><td className={tdName}><a href={NC_ANNAI_URL} {...ext}>未来に繋がる出会い応援イベント</a><br />名古屋市</td><td className={td}>市内在住・在勤・在学の20歳から39歳までの独身の方</td><td className={td}>対象外</td><td className={td}>無料。2026年11月8日開催（終了）</td></tr>
                  <tr className={tr}><td className={tdName}><a href={NC_SHINSEIKATSU_URL} {...ext}>名古屋市結婚新生活支援事業</a><br />名古屋市</td><td className={td}>婚姻日等における年齢が夫婦等ともに39歳以下、令和7年の夫婦の合計所得500万円未満など</td><td className={td}>対象外</td><td className={td}>上限60万円（夫婦ともに29歳以下）・30万円（それ以外）。申請は2027年3月31日まで</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              名古屋市が令和8年度に開催した婚活イベント3件のうち、40代前半が参加できたのは緑区の1件だけで、45歳以上が参加できる市主催のイベントはありませんでした。また、あいマリのイベント情報に{CHECKED}時点で掲載されていた13件のうち、2027年に開催される交流イベント5件（名古屋de大規模婚活2026、一宮市の「いち婚」2件、県主催のライフデザインセミナー＆交流会、バレンタイン婚活パーティー）は、年齢の上限がいずれも39歳以下でした。40代の方が公的な支援を利用する場合は、イベントよりもあいマリへの登録が中心になります。
            </p>
            <p>
              名古屋市結婚新生活支援事業は、婚姻日に夫婦ともに39歳以下であることが条件のため、夫婦のどちらかが40代で結婚する場合は対象になりません。あいマリの費用・入会の流れ・必要書類は<Link href="/knowledge/okazaki/" className={lnk}>岡崎市の婚活支援</Link>、愛知県・岐阜県・三重県・静岡県のセンターの稼働状況は<Link href="/knowledge/tokai/" className={lnk}>東海の婚活</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={AM_TOP_URL} {...ext}>あいち結婚サポートセンター トップページ</a>・<a href={AM_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={AM_BEGINNER_URL} {...ext}>「初めての方へ」</a>・<a href={AM_EVENT_URL} {...ext}>「イベント情報」</a>・<a href={AM_NAGOYA_URL} {...ext}>「あいマリ出張登録会 名古屋市内開催情報」</a>、名古屋市<a href={NC_ANNAI_URL} {...ext}>「出会いや結婚を希望される方・新婚世帯等の方へのご案内」（2026年12月4日更新）</a>・<a href={NC_DAIKIBO_URL} {...ext}>「名古屋de大規模婚活2026」（2026年11月13日更新）</a>・<a href={NC_SHINSEIKATSU_URL} {...ext}>「名古屋市結婚新生活支援事業」（2026年4月1日更新）</a>・<a href={NC_BBQ_PDF} {...ext}>「緑区恋活BBQin大高緑地」チラシ</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">40代の成婚率と、当サイトの名古屋・愛知の一覧について</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJの「成婚白書 2024年度版」では、女性の成婚率は40〜44歳が22.5%、45歳以上が15.7%です。地域別の値は公表されておらず、名古屋市の相談所の40代の成婚率は確認できませんでした。分母の定義や男性との比較は<Link href="/knowledge/seikonritsu-40dai-josei/" className={lnk}>結婚相談所の40代女性の成婚率</Link>で整理しています。
            </p>
            <p>
              当サイトの<Link href="/area/nagoya/" className={lnk}>名古屋・愛知の結婚相談所</Link>に掲載している113件は、Googleマップのデータ（2026年8月23日取得）から愛知県全体の結婚相談所を集めた一覧です。本ページの143件は、IBJの相談所検索で所在地が名古屋市内の加盟相談所の件数で、IBJに加盟していない相談所は含みません。集計の対象と時点が異なるため、両者の件数は一致しません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">確認できなかった情報</h2>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed list-disc pl-5">
            <li>143件の公式サイトの料金（公式サイトと照合したのは2件です。そのほかはIBJの掲載額で集計しています）</li>
            <li>各相談所の会員の年齢構成、40代の会員数、40代の成婚実績</li>
            <li>IBJに加盟していない名古屋市内の相談所（他の連盟のみの加盟や独自運営）の料金</li>
            <li>名古屋市の令和9年度の婚活イベントの予定と年齢条件（{CHECKED}時点で公表を確認できませんでした）</li>
            <li>あいマリの会員の年代別の人数（公式サイトでは公表されていませんでした）</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/nagoya/" className={pill}>名古屋・愛知の結婚相談所</Link>
            <Link href="/knowledge/nagoya-30dai/" className={pill}>名古屋の結婚相談所と30代</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/knowledge/seikonritsu-40dai-josei/" className={pill}>40代女性の成婚率</Link>
            <Link href="/knowledge/hiseiki-40dai-josei/" className={pill}>非正規で働く40代女性の婚活</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>結婚相談所の入会年齢</Link>
            <Link href="/knowledge/tokai/" className={pill}>東海の婚活</Link>
            <Link href="/knowledge/okazaki/" className={pill}>岡崎市の婚活支援</Link>
            <Link href="/knowledge/anjo/" className={pill}>安城市の婚活</Link>
            <Link href="/knowledge/ichinomiya/" className={pill}>一宮市の婚活支援</Link>
            <Link href="/knowledge/kariya/" className={pill}>刈谷市の婚活支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/ibj-kameiten/" className={pill}>IBJ加盟店とは</Link>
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

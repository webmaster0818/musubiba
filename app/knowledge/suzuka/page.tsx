import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-22 確認）。
// ・みえむすびの停止（令和8年12月8日14時30分頃から・再開日時未定）：みえ出逢いサポートセンターのお知らせ（2026-12-08）。12-22 時点でお知らせ一覧の最新も同告知
// ・鈴鹿市内のイベント8件（2027-01-02 時点で募集中かつ締切が01-02以降のもの。01-03 のカフェ合コンは締切01-01のため外した）・県の100名×100名の交流FES：同センター「イベント・セミナー」一覧と各イベントページ
// ・相談窓口の開所日時：同センター「出会いや結婚について相談したい」。鈴鹿市の担当課：同「市町の取り組み 鈴鹿市」
// ・結婚新生活支援：三重県「地域少子化対策重点推進交付金採択事業」（2026-06-19）の13市町（※印）に鈴鹿市なし。鈴鹿市「補助金等の一覧表（令和8年度）」に結婚・新婚を対象とする補助金の記載なし。
//   市議会 地域福祉委員会の提言（2024-01-15）・所管事務調査報告書（2023-12）
// ・市内で開かれた過去の婚活イベント：広報すずか 2023-09-05号（ものづくり婚活）・2024-10-20号（恋するキックオフ）
// ・IBJ加盟相談所：www.ibjapan.com/area/mie/{suzuka,kameyama,tsu,yokkaichi}/ の2+1+10+12=25件・58プラン。
//   1年総額 = 入会時の支払い + 月会費×12 + 成婚料。代表値は年齢・性別・先着などの条件がないプランのうち1年の活動費が最も低いもの。中央値は25件の13番目 = 407,000円。
//   元の行：ibj_plans.csv・ibj_shop_summary.csv（scripts/ibjplans.py・shopsummary.py）
// ・公式サイトの額を採用：婚活サロン鈴鹿・ラヴニール・幸せ図鑑・FLELT MARIAGE。IBJで登録料等が別欄のもの（MARRY CRAFT・EBA）は合算
// ・婚姻・離婚件数：人口動態統計（確定数）中巻 総覧 第2表（24三重県）statInfId 2019=000031981480 / 2020=000032118503 / 2021=000032235744 / 2022=000040101497 / 2023=000040207090 / 2024=000040320352 / 2025=000040503616
// ・未婚者数・未婚率・男女比：令和2年国勢調査 人口等基本集計 第4-3表（statInfId=000032142476）・国籍総数。未婚率 = 未婚 ÷（総数 − 不詳）、男女比 = 未婚男性 ÷ 未婚女性。scripts/census.py → census.csv・census_rank_mie.csv

const DEAI = "https://deai-mie.jp";
const STOP_URL = `${DEAI}/information/%e3%81%bf%e3%81%88%e3%82%80%e3%81%99%e3%81%b3%e3%82%b5%e3%83%bc%e3%83%93%e3%82%b9%e3%81%ae%e4%b8%80%e6%99%82%e5%81%9c%e6%ad%a2%e3%81%ab%e3%81%a4%e3%81%84%e3%81%a6/`;
const EVENT_LIST_URL = `${DEAI}/event/`;
const FES_URL = `${DEAI}/100-100fes/`;
const SOUDAN_URL = `${DEAI}/soudan/`;
const DEAI_SUZUKA_URL = `${DEAI}/cityiniti/suzuka/`;
const PREF_KOUFUKIN_URL = "https://www.pref.mie.lg.jp/SHOSHIKA/HP/m0329700394.htm";
const CITY = "https://www.city.suzuka.lg.jp";
const CITY_RES = `${CITY}/_res/projects/default_project/_page_/001`;
const CITY_HOJO_PDF = `${CITY_RES}/010/108/hojyoichiranr8.pdf`;
const CITY_TEIGEN_URL = `${CITY}/gikai/1011650/1011794/1011942.html`;
const CITY_TEIGEN_PDF = `${CITY_RES}/011/942/520_004.pdf`;
const CITY_SHIEN_URL = `${CITY}/iju/1009003.html`;
const KOHO_2023_PDF = `${CITY_RES}/010/480/20230905-10-19.pdf`;
const KOHO_2024_PDF = `${CITY_RES}/014/273/20241020-01.pdf`;
const IBJ = "https://www.ibjapan.com/area/mie";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503616";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981480";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// みえ出逢いサポートセンター「イベント・セミナー」掲載分のうち、開催地が鈴鹿市で「募集中」のもの（2027-01-02 時点・開催日順）
const events = [
  { date: "2027年1月10日（日）14時", name: "1対1重視のサロン婚活", place: "ファーレン三重サロン（三日市町）", age: "50歳以上", fee: "男性2,500円・女性1,500円", cap: "男女各4名", limit: "2027年1月3日（開催日の1週間前）", url: "https://deai-mie.jp/%e2%99%a11%e5%af%be1%e9%87%8d%e8%a6%96%e3%81%ae%e3%82%b5%e3%83%ad%e3%83%b3%e5%a9%9a%e6%b4%bb%e2%99%a1-%e3%83%95%e3%82%a1%e3%83%bc%e3%83%ac%e3%83%b3%e4%b8%89%e9%87%8d%e4%b8%bb%e5%82%ac-8/" },
  { date: "2027年1月10日（日）14時", name: "初春カフェ合コン", place: "カフェ ド ボンボン（鈴鹿ハンター2F）", age: "20〜38歳", fee: "男性3,500円・女性500円", cap: "男女各8名", limit: "2027年1月8日", url: "https://deai-mie.jp/20%e6%ad%b3%ef%bd%9e38%e6%ad%b3-%e5%88%9d%e6%98%a5%e3%82%ab%e3%83%95%e3%82%a7%e5%90%88%e3%82%b3%e3%83%b3%ef%bc%88%e3%83%89%e3%83%aa%e3%83%b3%e3%82%af%ef%bc%86%e3%81%8a%e8%8f%93%e5%ad%90/" },
  { date: "2027年1月10日（日）15時30分", name: "カフェ婚 鈴鹿 in M8", place: "M8（稲生町）", age: "40〜50歳", fee: "男性6,000円・女性1,000円", cap: "男女各6名", limit: "2027年1月7日", url: "https://deai-mie.jp/%e3%82%ab%e3%83%95%e3%82%a7%e5%a9%9a-%e9%88%b4%e9%b9%bf-in-m8%e3%83%a1%e3%82%a4%e3%83%88-8/" },
  { date: "2027年1月17日（日）12時", name: "中国料理を楽しむ婚活パーティー", place: "浜木綿 鈴鹿店（庄野羽山）", age: "男性43〜55歳・女性41〜53歳", fee: "男性6,000円・女性2,000円", cap: "男女各6名", limit: "2027年1月10日", url: "https://deai-mie.jp/%ef%bc%bc%e3%80%8e%e6%b5%9c%e6%9c%a8%e7%b6%bf-%e9%88%b4%e9%b9%bf%e5%ba%97%e3%80%8f%e3%81%ae%e4%b8%ad%e5%9b%bd%e6%96%99%e7%90%86%e3%82%92%e6%a5%bd%e3%81%97%e3%81%bf%e3%81%aa%e3%81%8c%e3%82%89%e7%b4%a0/" },
  { date: "2027年1月17日（日）14時", name: "春の兆しカフェ合コン", place: "カフェ ド ボンボン（鈴鹿ハンター2F）", age: "30〜48歳", fee: "男性3,500円・女性500円", cap: "男女各8名", limit: "2027年1月15日", url: "https://deai-mie.jp/30%e6%ad%b3%ef%bd%9e48%e6%ad%b3-%e6%98%a5%e3%81%ae%e5%85%86%e3%81%97%e3%82%ab%e3%83%95%e3%82%a7%e5%90%88%e3%82%b3%e3%83%b3%ef%bc%88%e3%83%89%e3%83%aa%e3%83%b3%e3%82%af%ef%bc%86%e3%81%8a%e8%8f%93/" },
  { date: "2027年1月24日（日）14時", name: "春の兆しカフェ合コン", place: "カフェ ド ボンボン（鈴鹿ハンター2F）", age: "40〜55歳", fee: "男性3,500円・女性500円", cap: "男女各8名", limit: "2027年1月22日", url: "https://deai-mie.jp/40%e6%ad%b3%ef%bd%9e55%e6%ad%b3-%e6%98%a5%e3%81%ae%e5%85%86%e3%81%97%e3%82%ab%e3%83%95%e3%82%a7%e5%90%88%e3%82%b3%e3%83%b3%ef%bc%88%e3%83%89%e3%83%aa%e3%83%b3%e3%82%af%ef%bc%86%e3%81%8a%e8%8f%93/" },
  { date: "2027年1月24日（日）14時", name: "大人女子＆大人男子の休日カフェ婚活パーティー", place: "鈴鹿カルチャーステーション（阿古曽町）", age: "30代・40代", fee: "男性3,500円・女性500円", cap: "男女各8名", limit: "2027年1月21日", url: "https://deai-mie.jp/30%e4%bb%a3%e3%83%bb40%e4%bb%a3-%e5%a4%a7%e4%ba%ba%e5%a5%b3%e5%ad%90%ef%bc%86%e5%a4%a7%e4%ba%ba%e7%94%b7%e5%ad%90%e3%81%ae%e4%bc%91%e6%97%a5%e3%82%ab%e3%83%95%e3%82%a7%e5%a9%9a%e6%b4%bb%e3%83%91-2/" },
  { date: "2027年1月24日（日）15時30分", name: "カフェ婚 鈴鹿 in M8", place: "M8（稲生町）", age: "30〜40歳", fee: "男性6,000円・女性1,000円", cap: "男女各6名", limit: "2027年1月21日", url: "https://deai-mie.jp/%e3%82%ab%e3%83%95%e3%82%a7%e5%a9%9a-%e9%88%b4%e9%b9%bf-in-m8%e3%83%a1%e3%82%a4%e3%83%88-9/" },
];

// IBJ掲載の鈴鹿市・亀山市・津市・四日市市の25件。代表プラン（上記の規則）
const shops = [
  { id: "09784", city: "鈴鹿市", name: "婚活サロン 鈴鹿", plan: "スタンダードコース", ini: 66000, mo: 11000, se: 220000 },
  { id: "47573", city: "鈴鹿市", name: "Dating Agency ～結～", plan: "スタンダードプラン（30歳以上）", ini: 66000, mo: 11000, se: 220000 },
  { id: "26360", city: "亀山市", name: "L’avenir（ラヴニール）", plan: "マイペースプラン", ini: 55000, mo: 5500, se: 220000 },
  { id: "13780", city: "津市", name: "恋活婚活のミカタ", plan: "婚活Bプラン", ini: 44000, mo: 5500, se: 220000 },
  { id: "33799", city: "津市", name: "Happy Wedding 花時計", plan: "花時計スマイルコース", ini: 55000, mo: 6600, se: 220000 },
  { id: "77795", city: "津市", name: "Color Labo", plan: "ベーシックプラン", ini: 55000, mo: 8800, se: 220000 },
  { id: "34162", city: "津市", name: "アンジュ ブライダル", plan: "アンジュAプラン", ini: 54450, mo: 8800, se: 231000 },
  { id: "87316", city: "津市", name: "Coco Bridal", plan: "Coco婚活コース", ini: 44000, mo: 11000, se: 220000 },
  { id: "55020", city: "津市", name: "HAPPY CREATE mie-fu", plan: "みえふぅコース", ini: 49500, mo: 11000, se: 220000 },
  { id: "48747", city: "津市", name: "nicoマリッジ", plan: "基本の1プラン", ini: 66000, mo: 11000, se: 220000 },
  { id: "88862", city: "津市", name: "ハピウェブ", plan: "ハピウェブプラン", ini: 66000, mo: 11000, se: 220000 },
  { id: "95038", city: "津市", name: "チカザワエン", plan: "スタンダードプラン", ini: 99000, mo: 12100, se: 220000 },
  { id: "47022", city: "津市", name: "マリッジ設計 幸せ図鑑", plan: "特典なしプラン", ini: 71500, mo: 16500, se: 275000 },
  { id: "29986", city: "四日市市", name: "ヒトトキラボ", plan: "トレジャープラン", ini: 99000, mo: 5500, se: 200000 },
  { id: "15825", city: "四日市市", name: "ブライダルサロン未来応援", plan: "シンプルプラン", ini: 55000, mo: 8800, se: 220000 },
  { id: "47485", city: "四日市市", name: "EBA 結婚相談所", plan: "スタンダードプラン", ini: 110000, mo: 5500, se: 220000 },
  { id: "88105", city: "四日市市", name: "みえ婚", plan: "プレミアムプラン", ini: 77000, mo: 13200, se: 165000 },
  { id: "22580", city: "四日市市", name: "DOGROW marriage", plan: "スタンダード", ini: 55000, mo: 11000, se: 220000 },
  { id: "69751", city: "四日市市", name: "FLELT MARIAGE", plan: "FLELT MARIAGEプラン", ini: 55000, mo: 11000, se: 220000 },
  { id: "81286", city: "四日市市", name: "マリッジサポートBBI", plan: "プレミアムプラン", ini: 66000, mo: 11000, se: 220000 },
  { id: "96100", city: "四日市市", name: "MARRY CRAFT", plan: "あなたと紡ぐプラン", ini: 71500, mo: 11000, se: 220000 },
  { id: "95117", city: "四日市市", name: "JMA四日市", plan: "セレクトプラン", ini: 76780, mo: 10780, se: 220000 },
  { id: "63587", city: "四日市市", name: "HALEKOKO", plan: "スタンダードプラン", ini: 77000, mo: 11000, se: 220000 },
  { id: "88513", city: "四日市市", name: "fil marriage", plan: "スタンダードプラン", ini: 88000, mo: 11000, se: 220000 },
  { id: "92970", city: "四日市市", name: "ツヴァイ四日市店", plan: "IBJプラン", ini: 129800, mo: 18700, se: 220000 },
];

// 鈴鹿市内に拠点がある3件の主なプラン（婚活サロン鈴鹿は公式サイトの額）
const localPlans = [
  { shop: "婚活サロン 鈴鹿", plan: "20代応援コース", ini: 55000, mo: 8800, se: 180000, omiai: "無料" },
  { shop: "婚活サロン 鈴鹿", plan: "スタンダードコース", ini: 66000, mo: 11000, se: 220000, omiai: "1回3,300円" },
  { shop: "婚活サロン 鈴鹿", plan: "プレミアムコース", ini: 66000, mo: 17600, se: 275000, omiai: "無料" },
  { shop: "Dating Agency ～結～", plan: "20代応援プラン", ini: 55000, mo: 9900, se: 165000, omiai: "無料" },
  { shop: "Dating Agency ～結～", plan: "スタンダードプラン（30歳以上）", ini: 66000, mo: 11000, se: 220000, omiai: "無料" },
  { shop: "Dating Agency ～結～", plan: "プレミアムプラン", ini: 88000, mo: 16500, se: 220000, omiai: "無料" },
  { shop: "アンジュブライダル（鈴鹿店）", plan: "アンジュAプラン", ini: 54450, mo: 8800, se: 231000, omiai: "無料" },
  { shop: "アンジュブライダル（鈴鹿店）", plan: "アンジュBプラン", ini: 54450, mo: 11000, se: 231000, omiai: "無料" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。sM/sF＝鈴鹿市の未婚者数、pM/pF＝三重県、jM/jF＝全国。率は不詳を除いて算出（市／県／全国）
const census = [
  { age: "20〜24歳", sM: 4194, sF: 3993, pM: 35732, pF: 33318, jM: 2669610, jF: 2537761, rM: "94.4%／94.7%／95.2%", rF: "90.4%／91.2%／92.3%" },
  { age: "25〜29歳", sM: 3180, sF: 2326, pM: 28708, pF: 21323, jM: 2009359, jF: 1720868, rM: "72.4%／73.2%／72.9%", rF: "58.8%／59.5%／62.4%" },
  { age: "30〜34歳", sM: 2121, sF: 1297, pM: 19979, pF: 12524, jM: 1440358, jF: 1070318, rM: "46.5%／47.1%／47.4%", rF: "29.8%／31.1%／35.2%" },
  { age: "35〜39歳", sM: 1753, sF: 947, pM: 16077, pF: 9512, jM: 1197991, jF: 822942, rM: "34.1%／33.9%／34.5%", rF: "19.8%／20.8%／23.6%" },
];

// 同 20〜39歳の未婚者の合計（近隣市との比較）
const ratioAreas = [
  { area: "鈴鹿市", m: 11248, f: 8563 },
  { area: "亀山市", m: 2744, f: 1852 },
  { area: "四日市市", m: 19050, f: 13933 },
  { area: "津市", m: 16819, f: 13399 },
  { area: "三重県", m: 100496, f: 76677 },
  { area: "全国", m: 7317318, f: 6151889 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（24三重県）
const trend = [
  { year: 2019, city: 1034, divorce: 331, yokkaichi: 1549, tsu: 1180, kameyama: 213, pref: 7743 },
  { year: 2020, city: 879, divorce: 350, yokkaichi: 1474, tsu: 989, kameyama: 189, pref: 6855 },
  { year: 2021, city: 783, divorce: 291, yokkaichi: 1386, tsu: 1080, kameyama: 136, pref: 6474 },
  { year: 2022, city: 829, divorce: 311, yokkaichi: 1394, tsu: 1034, kameyama: 191, pref: 6443 },
  { year: 2023, city: 794, divorce: 319, yokkaichi: 1350, tsu: 966, kameyama: 153, pref: 6039 },
  { year: 2024, city: 755, divorce: 321, yokkaichi: 1368, tsu: 977, kameyama: 148, pref: 6095 },
  { year: 2025, city: 783, divorce: 268, yokkaichi: 1400, tsu: 927, kameyama: 154, pref: 5906 },
];

export const metadata: Metadata = {
  title: "鈴鹿の婚活｜市内イベントの参加費500〜6,000円、市内相談所2件の1年総額418,000円、未婚者の男女比1.31倍",
  description:
    "鈴鹿市内の婚活イベントの日程・参加費、市と近隣3市の結婚相談所25件の料金（1年総額の中央値407,000円）、停止中の「みえむすび」、結婚後の補助の有無、婚姻件数、未婚者の男女比を公式情報で掲載しています。",
  alternates: { canonical: "/knowledge/suzuka/" },
};

const faqs = [
  {
    q: "鈴鹿市内で参加できる婚活イベントはありますか？",
    a: "あります。みえ出逢いサポートセンターの公式サイトには、2027年1月2日時点で、鈴鹿市内で開かれ、申込締切が1月2日以降のイベントが8件掲載されています（2027年1月10日〜1月24日開催）。参加費は男性2,500円〜6,000円、女性500円〜2,000円です。主催はいずれも民間の事業者で、鈴鹿市の主催ではありません。",
  },
  {
    q: "鈴鹿市に結婚祝金や結婚新生活支援の補助はありますか？",
    a: "2026年12月22日時点で、鈴鹿市の公式サイトと令和8年度の補助金等の一覧表に、結婚祝金や新婚世帯向けの補助の記載は確認できませんでした。三重県が公表している令和8年度の結婚新生活支援事業の実施市町（13市町）にも、鈴鹿市は含まれていません。",
  },
  {
    q: "三重県の「みえむすび」は現在利用できますか？",
    a: "利用できません。みえ出逢いサポートセンターの発表によると、2026年12月8日14時30分頃からサービスを一時停止しており、再開日時は未定です。2026年12月22日時点で、再開のお知らせは掲載されていません。イベントの募集は続いています。",
  },
  {
    q: "鈴鹿市の結婚相談所の費用はいくらですか？",
    a: "IBJに掲載されている市内の2件（婚活サロン 鈴鹿、Dating Agency ～結～）は、標準的なプランの1年総額がどちらも418,000円です。入会時66,000円、月会費11,000円の12か月分、成婚料220,000円の合計です。20代向けのプランでは340,600円と338,800円になります（いずれも税込、当サイト計算）。",
  },
  {
    q: "鈴鹿市は未婚の男性が多いのですか？",
    a: "令和2年国勢調査では、鈴鹿市の20〜39歳の未婚者は男性11,248人、女性8,563人で、男性が女性の約1.31倍です。全国の約1.19倍を上回りますが、三重県全体も約1.31倍で、県内では平均的な水準です。35〜39歳に限ると約1.85倍で、県の約1.69倍を上回ります。",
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
  headline: "鈴鹿市の婚活の場と費用：市内の婚活イベントの参加費、市と近隣3市の結婚相談所25件の料金、20〜39歳の未婚者の男女比",
  description:
    "鈴鹿市内で募集中の婚活イベントの日程と参加費、市と亀山市・津市・四日市市のIBJ加盟相談所25件の料金の集計、県のみえむすびの停止、結婚後の補助の有無、婚姻件数と未婚者の男女比を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-22",
  dateModified: "2027-01-02",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/suzuka/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "鈴鹿市の婚活", item: "https://mu-su-bi-ba.com/knowledge/suzuka/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const h3 = "text-base font-medium text-[#2C2C2C] pt-2";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const table = "w-full min-w-[560px] text-sm border border-[#E5DCCF]";
const wideTable = "w-full min-w-[760px] text-sm border border-[#E5DCCF]";
const headRow = "bg-[#FAF7F2] text-left";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const inner = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";


const num = (n: number) => n.toLocaleString("ja-JP");
const total = (s: { ini: number; mo: number; se: number }) => s.ini + s.mo * 12 + s.se;
const times = (m: number, f: number) => (m / f).toFixed(2);
const drop = (a: number, b: number) => (((a - b) / a) * 100).toFixed(1);

export default function KnowledgeSuzuka() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const median = totals[(totals.length - 1) / 2];
  const below = totals.filter((t) => t < 399200).length;
  const first = trend[0];
  const prev = trend[trend.length - 2];
  const last = trend[trend.length - 1];
  const sumM = census.reduce((s, c) => s + c.sM, 0);
  const sumF = census.reduce((s, c) => s + c.sF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "鈴鹿市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          鈴鹿市の婚活の場と費用：市内の婚活イベントの参加費、市と近隣3市の結婚相談所25件の料金、20〜39歳の未婚者の男女比
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2027年1月2日（イベントの募集状況は2027年1月2日、制度・料金は2026年12月22日に各公式サイトで確認）</p>

        <CenterStopNotice center="mie" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />県の「みえむすび」が停止中のため、現在は市内の婚活イベントと民間の結婚相談所が主な選択肢です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>鈴鹿市内で募集中の婚活イベントは<strong>{events.length}件</strong>（申込締切が1月2日以降のもの）あり、参加費は男性2,500円〜6,000円、女性500円〜2,000円です（2027年1月2日時点）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJに掲載されている市内の結婚相談所は2件で、標準的なプランの<strong>1年総額はどちらも418,000円</strong>です。亀山市・津市・四日市市を含めた{shops.length}件の中央値は{num(median)}円です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>鈴鹿市の結婚祝金と、新婚世帯の家賃・引越費用の補助は<strong>確認できませんでした</strong>。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>20〜39歳の未婚者は、男性が女性の<strong>約{times(sumM, sumF)}倍</strong>です。全国（約1.19倍）を上回り、三重県全体（約1.31倍）と同じ水準です。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>鈴鹿市内で募集中の婚活イベント{events.length}件（2027年1月2日時点）</h2>
          <div className={body}>
            <p>
              みえ出逢いサポートセンターの公式サイトには、県内の婚活イベントが掲載されています。2027年1月2日時点で、開催地が鈴鹿市で「募集中」と表示され、申込締切が1月2日以降のイベントは次の{events.length}件です。一覧で「募集中」と表示されている1月3日の初春カフェ合コン（30〜45歳対象）は、イベントページの募集締切日が1月1日のため除いています。
            </p>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>開催日</th><th className={th}>イベント</th><th className={th}>対象年齢</th><th className={th}>参加費</th><th className={th}>定員</th><th className={th}>申込締切</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.url} className={tr}><td className={td}>{e.date}</td><td className={td}><a href={e.url} {...ext}>{e.name}</a><br />{e.place}</td><td className={td}>{e.age}</td><td className={td}>{e.fee}</td><td className={td}>{e.cap}</td><td className={td}>{e.limit}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              申し込みは、各イベントのページに記載された主催者の連絡先へ行います。{events.length}件の主催は、office nana、三重結婚サポート、三重平安閣のファーレン三重の3者で、鈴鹿市が主催するイベントは含まれていません。カフェなどで開かれる6件は抽選、ファーレン三重の2件は先着順（会員優先）です。
            </p>
            <h3 className={h3}>参加前に確認する点</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>主催者によって参加費が異なります。</strong>男性の参加費は2,500円から6,000円まで、女性は500円から2,000円まで差があります。</li>
              <li><strong>少人数の開催です。</strong>定員は男女各4名〜8名です。三重結婚サポートの2件とファーレン三重の2件は、最少催行人数（男女各2名または3名）が定められています。</li>
              <li><strong>キャンセル料がかかる回があります。</strong>三重結婚サポートの回は前日から全額、ファーレン三重の回は前日が参加費の50%、当日が100%です。</li>
              <li><strong>ファーレン三重の回は、申込時の記入に注意が必要です。</strong>応募先のページには、カップル成立後に会うには入会手続きが必要である旨の記載があります。みえ出逢いサポートセンター経由の申し込みでは適用外とされており、申込フォームの「知ったきっかけ」に同センター名を記入するよう案内されています。</li>
            </ul>
            <p>
              2026年12月5日には、三十三マリッジプラザと鈴鹿商工会議所が合同で、20代・30代の独身の方を対象としたパーティーを市内で開きました（終了）。参加費は商工会議所の会員が1,000円、一般は男性3,000円・女性1,000円でした。
            </p>
            <p className={src}>出典：<a href={EVENT_LIST_URL} {...ext}>みえ出逢いサポートセンター「イベント・セミナー」</a>と表内の各イベントページ、<a href="https://deai-mie.jp/%e4%b8%89%e5%8d%81%e4%b8%89%e3%83%9e%e3%83%aa%e3%83%83%e3%82%b8%e3%83%97%e3%83%a9%e3%82%b6-%e9%88%b4%e9%b9%bf%e5%95%86%e5%b7%a5%e4%bc%9a%e8%ad%b0%e6%89%80-%e5%90%88%e5%90%8c%e4%bc%81%e7%94%bb-2/" {...ext}>「冬のカップリングパーティー in 鈴鹿」</a>（表内の{events.length}件の募集状況・開催日・対象年齢・参加費・定員・申込締切は2027年1月2日、冬のカップリングパーティーは2026年12月22日確認）。募集状況は随時変わるため、お申し込み前に各ページをご確認ください。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>20〜39歳の未婚者の男女比：鈴鹿市は約1.31倍で、県全体と同じ水準</h2>
          <div className={body}>
            <p>
              当サイトでは、令和2年国勢調査の市区町村別の表から、鈴鹿市の20〜39歳の未婚者を男女別に集計しました。未婚男性は{num(sumM)}人、未婚女性は{num(sumF)}人で、男性が{num(sumM - sumF)}人多く、女性1人に対して男性は約{times(sumM, sumF)}人です。
            </p>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>年齢</th><th className={th}>鈴鹿市の未婚男性</th><th className={th}>鈴鹿市の未婚女性</th><th className={th}>女性1人に対する男性<br />鈴鹿市／三重県／全国</th><th className={th}>男性の未婚率<br />鈴鹿市／三重県／全国</th><th className={th}>女性の未婚率<br />鈴鹿市／三重県／全国</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.sM)}人</td><td className={td}>{num(c.sF)}人</td><td className={td}>{times(c.sM, c.sF)}人／{times(c.pM, c.pF)}人／{times(c.jM, c.jF)}人</td><td className={td}>{c.rM}</td><td className={td}>{c.rF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男女比は年齢が上がるほど開きます。20〜24歳は1.05人でほぼ同数ですが、35〜39歳は1.85人です。35〜39歳は三重県の1.69人、全国の1.46人のどちらも上回っています。未婚率では、男性は県・全国との差が1ポイント以内です。女性は25〜39歳のすべての年代で県と全国を下回り、30〜34歳は全国より5.4ポイント低い29.8%です。
            </p>
            <h3 className={h3}>近隣の市との比較</h3>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>地域</th><th className={th}>20〜39歳の未婚男性</th><th className={th}>20〜39歳の未婚女性</th><th className={th}>女性1人に対する男性</th></tr></thead>
                <tbody>
                  {ratioAreas.map((a) => (
                    <tr key={a.area} className={tr}><td className={td}>{a.area}</td><td className={td}>{num(a.m)}人</td><td className={td}>{num(a.f)}人</td><td className={td}>約{times(a.m, a.f)}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              県内29市町を男性の割合が高い順に並べると、鈴鹿市は16番目です。最も高いのはいなべ市（約1.74倍）で、隣の亀山市（約1.48倍）と四日市市（約1.37倍）も鈴鹿市を上回ります。鈴鹿市だけが特に男性の多い地域とはいえません。
            </p>
            <p>
              上の表の婚活イベントは男女同数の定員で開かれます。未婚者の人数は30代で男性が女性の1.6倍〜1.9倍になるため、30代の男性は、市内のイベントに加えて、近隣の市のイベントや、全国の会員を検索できる結婚相談所も候補に入れると、出会いの範囲が広がります。全国の年代別の男女比は、<Link href="/knowledge/mikon-danjohi/" className={inner}>未婚者の男女比</Link>で解説しています。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月22日確認）。2020年10月1日時点の外国人を含む集計で、日本人だけで計算すると鈴鹿市は約1.30倍です。人数の合計・倍率・順位は当サイトが算出しました。未婚率は、総数から配偶関係「不詳」を除いた人数を分母としています。四日市市と全国は「不詳」の割合が鈴鹿市より高いため、比較は目安です。結婚を希望しているかどうかは、この統計からは分かりません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>鈴鹿市内に拠点がある結婚相談所の料金</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトに、鈴鹿市の相談所として掲載されているのは「婚活サロン 鈴鹿」（十宮）と「Dating Agency ～結～」（三畑町）の2件です。このほか、IBJでは津市に登録されているアンジュブライダルが、公式サイトで鈴鹿店（中江島町19-33 江島ニューオフィスビル2F）を案内しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className={headRow}><th className={th}>相談所</th><th className={th}>プラン</th><th className={th}>入会時の支払い</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {localPlans.map((p) => (
                    <tr key={p.shop + p.plan} className={tr}><td className={td}>{p.shop}</td><td className={td}>{p.plan}</td><td className={td}>{num(p.ini)}円</td><td className={td}>{num(p.mo)}円</td><td className={td}>{num(p.se)}円</td><td className={td}>{p.omiai}</td><td className={td}>{num(total(p))}円</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>※1年総額は「入会時の支払い＋月会費×12か月＋成婚料」で、お見合い料は含みません。金額は税込です。アンジュブライダルには、このほかに月会費15,400円のプランと、公式サイトだけに掲載されている月会費5,500円・お見合い料1回5,500円の「シンプルプラン」があります。</p>
            <p>
              市内の2件は、標準的なプランの入会時の支払い・月会費・成婚料がすべて同じ金額です。違いはお見合い料で、婚活サロン 鈴鹿のスタンダードコースは1回3,300円、Dating Agency ～結～は無料です。お見合いを10回行うと33,000円の差になります（当サイト計算）。成婚に至らず1年で退会した場合の支払いは、お見合い料を除いて、どちらも198,000円です。
            </p>
            <p>
              お見合いの申込みは、婚活サロン 鈴鹿のスタンダードコースが月30名、Dating Agency ～結～のスタンダードプランが月50件までです。Dating Agency ～結～は、初期費用無料・月会費11,000円の「1ヶ月お試しプラン」も案内しています。お見合いが成立した時点で正会員となり、入会プランとの差額を支払う仕組みです。
            </p>
            <p className={src}>出典：IBJ公式サイト<a href={`${IBJ}/09784/`} {...ext}>「婚活サロン 鈴鹿」</a>・<a href={`${IBJ}/47573/`} {...ext}>「Dating Agency ～結～」</a>・<a href={`${IBJ}/34162/`} {...ext}>「アンジュ ブライダル」</a>、公式サイトの料金ページ（<a href="https://konkatsu-suzuka.com/charge/index.html" {...ext}>婚活サロン 鈴鹿</a>・<a href="https://datingagency.jp/plan/" {...ext}>Dating Agency ～結～</a>・<a href="https://www.angebridal.com/price/" {...ext}>アンジュブライダル</a>）（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>鈴鹿市・亀山市・津市・四日市市の結婚相談所25件の1年総額</h2>
          <div className={body}>
            <p>
              鈴鹿市の掲載は2件のため、亀山市（1件）・津市（10件）・四日市市（12件）を加えた{shops.length}件・58プランの料金を集計しました。代表値は、年齢・性別・先着などの条件がないプランのうち、1年の活動費が最も低いものです。公式サイトと金額が異なる場合は、公式サイトの額を採用しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className={headRow}><th className={th}>市</th><th className={th}>相談所</th><th className={th}>プラン</th><th className={th}>入会時の支払い</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={td}>{s.city}</td><td className={td}><a href={`${IBJ}/${s.id}/`} {...ext}>{s.name}</a></td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{num(total(s))}円</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>※お見合い料は総額に含みません（1回あたり、花時計7,700円、婚活サロン 鈴鹿3,300円、幸せ図鑑は公式サイトで6回目から3,300円）。先着10名限定（DOGROW marriage）、女性限定（チカザワエン）、他社からの乗り換え（ラヴニール）、20代・ひとり親向けのプランは代表値から除きました。公式サイトだけに掲載されているプラン（みえ婚のバリュープランなど）は集計に含めていません。Dating Agency ～結～のスタンダードプランは30歳以上が対象ですが、20代にはより低い料金のプランがあるため代表値としています。</p>
            <p>
              {shops.length}件の中央値は{num(median)}円で、当サイトが料金を確認した24社のうち3項目をすべて公表している22社の中央値399,200円（範囲125,400円〜807,400円、<Link href="/knowledge/cost/" className={inner}>結婚相談所の料金</Link>）より7,800円高い水準です。399,200円を下回るのは{below}件で、最も低いのは津市の恋活婚活のミカタ（330,000円）、次が亀山市のラヴニール（341,000円）です。鈴鹿市内の2件は中央値を11,000円上回ります。
            </p>
            <h3 className={h3}>公式サイトとIBJの掲載で金額が異なる相談所</h3>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>相談所</th><th className={th}>IBJの掲載（入会時）</th><th className={th}>公式サイト（入会時）</th><th className={th}>採用した額</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href="https://konkatsu-suzuka.com/charge/index.html" {...ext}>婚活サロン 鈴鹿</a></td><td className={td}>77,000円</td><td className={td}>66,000円（入会金33,000円＋登録料33,000円）</td><td className={td}>66,000円</td></tr>
                  <tr className={tr}><td className={td}><a href="https://www.lavenir-mie.com/price" {...ext}>ラヴニール</a></td><td className={td}>45,000円</td><td className={td}>55,000円（入会金10,000円＋登録料45,000円）</td><td className={td}>55,000円</td></tr>
                  <tr className={tr}><td className={td}><a href="https://shiawase-zukan.com/service-price" {...ext}>マリッジ設計 幸せ図鑑</a></td><td className={td}>88,000円</td><td className={td}>71,500円（入会金38,500円＋登録費33,000円）</td><td className={td}>71,500円</td></tr>
                  <tr className={tr}><td className={td}><a href="https://www.fleltmariage.com/plan" {...ext}>FLELT MARIAGE</a></td><td className={td}>110,000円</td><td className={td}>55,000円（入会金33,000円＋登録料22,000円）</td><td className={td}>55,000円</td></tr>
                  <tr className={tr}><td className={td}><a href="https://colorlabo-kekkon.com/service" {...ext}>Color Labo</a></td><td className={td}>55,000円</td><td className={td}>料金表は入会費55,000円。プラン別の説明には、別に会員登録費50,000円の記載</td><td className={td}>55,000円</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Color Laboは、公式サイトの同じページ内で記載が分かれています。会員登録費50,000円を加えると1年総額は430,600円になり、25件の中央値は418,000円に変わります。MARRY CRAFTの登録料16,500円と、EBA 結婚相談所の登録料33,000円・婚活サポート費44,000円は、IBJでは初期費用と別の欄にあるため、入会時の支払いに合算しました。入会前に、入会時に支払う総額を各相談所へご確認ください。
            </p>
            <p className={src}>出典：IBJ公式サイトの<a href={`${IBJ}/suzuka/`} {...ext}>鈴鹿市</a>・<a href={`${IBJ}/kameyama/`} {...ext}>亀山市</a>・<a href={`${IBJ}/tsu/`} {...ext}>津市</a>・<a href={`${IBJ}/yokkaichi/`} {...ext}>四日市市</a>の一覧と各相談所ページ、表内の各公式サイト、<a href="https://marry-craft.jp/join" {...ext}>MARRY CRAFT</a>、<a href="https://www.eba-marriage.jp/plan" {...ext}>EBA 結婚相談所</a>（いずれも2026年12月22日確認）。上記のほか14件は、公式サイトの料金とIBJの掲載額が一致しました。金額は税込です。IBJの掲載ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>みえむすびの停止中に利用できる県の支援</h2>
          <div className={body}>
            <p>
              三重県のマッチングシステム「みえむすび」は、2026年12月8日14時30分頃から一時停止しています。2026年12月22日にみえ出逢いサポートセンターの公式サイトを確認した時点で、再開のお知らせはなく、再開日時は未定とされています。通常時の登録要件や利用の流れは、<Link href="/knowledge/mie/" className={inner}>三重県の結婚支援（みえむすび）</Link>をご覧ください。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>支援</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={SOUDAN_URL} {...ext}>結婚に関する相談</a></td><td className={td}>みえ出逢いサポートセンター（四日市市安島1-3-31 トナリエ四日市4階、059-355-1322）。不定休・10時〜18時。来所の際は事前の予約を案内。ご家族の相談も可</td></tr>
                  <tr className={tr}><td className={td}><a href={FES_URL} {...ext}>県主催の大規模交流FES</a></td><td className={td}>2027年2月14日（日）なばなの里（桑名市）。三重県在住・在勤の20〜39歳の独身の方が対象、最大200名程度、参加費2,000円。申込締切は2027年1月17日（日）、多数の場合は抽選</td></tr>
                  <tr className={tr}><td className={td}><a href={DEAI_SUZUKA_URL} {...ext}>鈴鹿市の担当窓口</a></td><td className={td}>こども政策部 こども政策課（059-382-7661）。センターの公式サイトで「出会い・結婚支援窓口」として案内</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：みえ出逢いサポートセンター<a href={STOP_URL} {...ext}>「みえむすびサービスの一時停止について」（2026年12月8日）</a>と表内の各ページ（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>鈴鹿市の結婚支援と、結婚後の補助の有無</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>項目</th><th className={th}>確認結果（2026年12月22日時点）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>市の婚活イベント</td><td className={td}>令和8年度の開催案内は確認できませんでした。過去には、県や近隣の市町と連携したイベントが市内で開かれています</td></tr>
                  <tr className={tr}><td className={td}>結婚祝金</td><td className={td}>市の公式サイトと令和8年度の補助金等の一覧表で確認できませんでした</td></tr>
                  <tr className={tr}><td className={td}>結婚新生活支援事業<br />（新婚世帯の家賃・引越費用など）</td><td className={td}>三重県が公表する令和8年度の実施市町（13市町）に含まれていません</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              鈴鹿市議会の地域福祉委員会が2023年にまとめた報告書では、市は県と希望市町による「みえ結婚支援プロジェクトチーム」に加わり、みえ出逢いサポートセンターと連携して結婚支援に取り組んでいると説明されています。広報すずかで確認できた市内の開催は、次の2件です。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>ものづくり婚活（2023年10月7日・終了）</strong>：伝統産業会館での染付け体験。30歳程度の方が対象で、定員16人程度、参加無料</li>
              <li><strong>恋するキックオフ（2024年12月8日・終了）</strong>：三重ホンダヒートと連携し、体を動かして交流するイベント。22歳から32歳程度の方が対象で、定員20人、会場はスズカト（県立鈴鹿青少年センター）</li>
            </ul>
            <p>
              結婚新生活支援事業については、同委員会が2024年1月15日に、国の補助金を活用した導入を検討するよう市長へ提言しています。その後に市が導入したという案内は確認できませんでした。隣接する津市・四日市市・亀山市も、令和8年度の実施市町には含まれていません。近隣では、四日市市が独自の結婚祝金10万円を設けています。夫婦がともに市内に居住することなどの条件があり、詳しくは<Link href="/knowledge/yokkaichi/" className={inner}>四日市市の婚活支援と結婚祝金</Link>をご覧ください。
            </p>
            <p className={src}>出典：<a href={PREF_KOUFUKIN_URL} {...ext}>三重県「地域少子化対策重点推進交付金採択事業」（2026年6月19日）</a>、<a href={CITY_HOJO_PDF} {...ext}>鈴鹿市「補助金等の一覧表（令和8年度）」（PDF）</a>、<a href={CITY_SHIEN_URL} {...ext}>鈴鹿市移住・定住ポータルサイト「各種支援制度」</a>、鈴鹿市議会<a href={CITY_TEIGEN_URL} {...ext}>「令和5年度市議会からの提言」（2024年2月28日更新）</a>・<a href={CITY_TEIGEN_PDF} {...ext}>「地域福祉委員会 所管事務調査報告書」（PDF）</a>、広報すずか<a href={KOHO_2023_PDF} {...ext}>2023年9月5日号</a>・<a href={KOHO_2024_PDF} {...ext}>2024年10月20日号</a>（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>鈴鹿市の婚姻件数の推移（2019〜2025年）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>年</th><th className={th}>鈴鹿市の婚姻</th><th className={th}>鈴鹿市の離婚</th><th className={th}>四日市市の婚姻</th><th className={th}>津市の婚姻</th><th className={th}>亀山市の婚姻</th><th className={th}>三重県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.yokkaichi)}件</td><td className={td}>{num(t.tsu)}件</td><td className={td}>{num(t.kameyama)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              鈴鹿市の婚姻件数は、2019年の{num(first.city)}件から2025年の{num(last.city)}件へ約{drop(first.city, last.city)}%減りました。三重県全体の減少率（約{drop(first.pref, last.pref)}%）とほぼ同じです。直近では、2022年の829件から2年続けて減った後、2025年は前年より{last.city - prev.city}件（約3.7%）増えました。同じ年に三重県全体は約{drop(prev.pref, last.pref)}%減っています。県内の市では、7年とも四日市市・津市に次ぐ3番目の件数です。
            </p>
            <p>
              婚姻件数は届出の件数で、人口や年齢構成の影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（24三重県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月22日確認）。増減率・順位は当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>鈴鹿市が令和8年度に行う婚活イベント</strong>：市の公式サイトと広報の検索では見つかりませんでした。今後の予定は、こども政策課（059-382-7661）へご確認ください。</li>
              <li><strong>結婚新生活支援事業の導入に関する市の回答</strong>：市議会の提言に対する市の方針を示した資料は確認できませんでした。</li>
              <li><strong>みえむすびの再開時期と、鈴鹿市内の会員数</strong>：再開日時は未定と発表されています。市町別の会員数の掲載は確認できませんでした。</li>
              <li><strong>4件の相談所の公式サイトの料金</strong>：チカザワエン、ハピウェブ、DOGROW marriage、HALEKOKOは、IBJのページに公式サイトの掲載がないため、IBJの掲載料金で集計しています。</li>
              <li><strong>婚活イベントの申込状況・カップル成立数</strong>：イベントのページに掲載がありません。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/mie/" className={pill}>三重県の結婚支援（みえむすび）</Link>
            <Link href="/knowledge/yokkaichi/" className={pill}>四日市市の婚活支援と結婚祝金</Link>
            <Link href="/knowledge/inabe/" className={pill}>いなべ市の婚活支援</Link>
            <Link href="/area/nagoya/" className={pill}>名古屋・愛知の結婚相談所</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/20s-deai/" className={pill}>20代の出会い</Link>
            <Link href="/knowledge/30s-deai/" className={pill}>30代の出会い</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
          </div>
        </section>

        <section className={section}>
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

        <AuthorBox />
      </article>
    </>
  );
}

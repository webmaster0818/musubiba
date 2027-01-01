import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-18 確認）。
// ・しまコ・メルマガ恋みくじの停止（2026年12月8日17時〜、12月10日続報で早期再開は困難・目処なし）：しまね縁結びサポートセンター お知らせ https://www.shimane-enmusubi.com/archives/4651
// ・12月17日現在も状況に変化なし・長期化の見込み、はぴこ交流サロンは通常どおり、停止中も来所・電話の相談を受付：同 お知らせ（2026年12月17日）https://www.shimane-enmusubi.com/archives/4717
//   島根県「縁結び」ページ（子ども・子育て支援課）には 2026-12-18 時点で停止の告知の掲載なし
// ・はぴこ交流サロン 出雲会場（毎月第2土曜・第4日曜 10:30〜12:30、10:30〜11:30 女性限定・11:30〜12:30 男性限定、出雲市男女共同参画センター（くすのきプラーザ）、出雲はぴこ会事務局 080-2887-3865 ショートメール専用・事前予約要）：同「はぴこ」https://www.shimane-enmusubi.com/hapico
//   くすのきプラーザの所在地（大津町2096-3）、相談料・申込料無料、持参品：広報いずも 2025年10月号（2025.9.19）p.8 https://www.city.izumo.shimane.jp/www/contents/1757057835693/files/kouhouizumo202510_page8-9.pdf
// ・はぴこ市町村別相談者登録数（令和8年11月末現在、出雲市 男181・女112・計293、県計914）：同PDF https://www.shimane-enmusubi.com/wp/wp-content/uploads/2026/12/11月末_市町村別相談者登録数.pdf
// ・しまコ市町村別会員数（R8.9月末時点、出雲市 男126・女43・計169、県計660）：同「しまコ稼働状況R8.9.30」PDF
// ・出雲市役所でのしまコ閲覧（5階 縁結び定住課、毎週火・木 9:00〜16:00、要予約）：出雲市（登録日 2019年6月20日）https://www.city.izumo.shimane.jp/www/contents/1560824934704/index.html
// ・ラピタで婚活（2027年1月23日、JAしまね出雲地区本部主催・センター後援）：同 https://www.shimane-enmusubi.com/archives/4670
// ・しまね恋結び～スイーツ Valentine Party～（2027年2月6日、島根県主催）：同 https://www.shimane-enmusubi.com/archives/4668
// ・同世代トーク（2027年2月6日、浜田市）：同 https://www.shimane-enmusubi.com/archives/4730
// ・おうちで恋活～出雲の國えんむすび Fes～（2026年10月4日・終了）：出雲市 市長記者会見資料（令和8年8月24日）https://www.city.izumo.shimane.jp/www/contents/1787286989621/index.html の資料2（PDF）、広報いずも 2026年9月号 p.2
// ・いずもで新生活応援助成金（2026年度・20世帯・新婚世帯 上限2万円/月×12か月）：出雲市（登録日 2026年4月1日）https://www.city.izumo.shimane.jp/www/contents/1742774950960/index.html
// ・結婚新生活支援事業 令和8年度 実施2市6町（出雲市なし）：島根県 https://www.pref.shimane.lg.jp/education/syoushika/syoushika/genjo/koufukin/kekkonshinseikatsu.html
// ・オリジナル婚姻届「出雲婚」1,500円（郵送2,000円）・ご縁結び処：出雲市 https://www.city.izumo.shimane.jp/www/contents/1675301757910/index.html ・ https://www.city.izumo.shimane.jp/www/contents/1415161131538/index.html
// ・市内の相談所3件：IBJ「島根県出雲市のおすすめ結婚相談所一覧」（3件）、IBJ「島根県」（5件）、各相談所の IBJ ページと公式料金ページ
//   aile https://www.izumo-aile.jp/plan ／ Bearie https://www.bearie.info/plan ／ こより https://izumokon-coyori.com/price/（税別表示を×1.1）
//   1年総額 = 入会金 + 登録料 + 月会費×12 + 成婚料（当サイト算出・税込。お見合い料・オプションは含まない）。元の行は agencies_izumo.csv
// ・婚姻件数・出生数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（32島根県）
//   e-Stat statInfId 2019=000031981488 / 2020=000032118511 / 2021=000032235752 / 2022=000040101505 / 2023=000040207098 / 2024=000040320360 / 2025=000040503624
//   減少率 =（2019年 − 2025年）÷ 2019年。県内8市の比較は当サイト算出。元の行は marriages_shimane_cities.csv
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係不詳）で当サイト算出。元の行は census_r2_4-3_rows.csv
// ・民間22社の中央値：当サイト /knowledge/cost/

const ENM = "https://www.shimane-enmusubi.com";
const ENM_STOP_URL = `${ENM}/archives/4651`;
const ENM_STOP_1217_URL = `${ENM}/archives/4717`;
const ENM_HAPICO_URL = `${ENM}/hapico`;
const ENM_HAPICO_CITY_PDF_URL = `${ENM}/wp/wp-content/uploads/2026/12/11月末_市町村別相談者登録数.pdf`;
const ENM_STATUS_PDF_URL = `${ENM}/wp/wp-content/uploads/2026/10/しまコ稼働状況R8.9.30.pdf`;
const ENM_RAPITA_URL = `${ENM}/archives/4670`;
const ENM_FLAT_URL = `${ENM}/archives/4764`;
const ENM_KOINOMI_URL = `${ENM}/archives/4676`;
const ENM_RENCONTRE_URL = `${ENM}/archives/4682`;
const ENM_VALENTINE_URL = `${ENM}/archives/4668`;
const ENM_DOSEDAI_URL = `${ENM}/archives/4730`;
const PREF_ENMUSUBI_URL = "https://www.pref.shimane.lg.jp/kodomo_kosodate/enmusubi/";
const PREF_SHINSEIKATSU_URL = "https://www.pref.shimane.lg.jp/education/syoushika/syoushika/genjo/koufukin/kekkonshinseikatsu.html";
const CITY = "https://www.city.izumo.shimane.jp/www/contents";
const CITY_SHIMACO_URL = `${CITY}/1560824934704/index.html`;
const CITY_SHINSEIKATSU_URL = `${CITY}/1742774950960/index.html`;
const CITY_IZUMOKON_URL = `${CITY}/1675301757910/index.html`;
const CITY_GOENDOKORO_URL = `${CITY}/1415161131538/index.html`;
const CITY_PRESS_URL = `${CITY}/1787286989621/index.html`;
const KOHO_202510_URL = `${CITY}/1757057835693/files/kouhouizumo202510_page8-9.pdf`;
const IBJ_IZUMO_URL = "https://www.ibjapan.com/area/shimane/izumo/";
const IBJ_SHIMANE_URL = "https://www.ibjapan.com/area/shimane/";
const ibj = (id: string) => `https://www.ibjapan.com/area/shimane/${id}/`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503624";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981488";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJ の出雲市のページに掲載された3件と、各相談所の公式料金ページの金額（税込）
const plans = [
  { name: "結婚相談所 aile（エール）", id: "45731", official: "https://www.izumo-aile.jp/plan", access: "出雲市天神町（JR出雲市駅から徒歩15分以上）", plan: "女性プラン", init: 66000, month: 5500, fee: 220000, omiai: "0円（同行時5,500円）" },
  { name: "Bearie（ベアリー）", id: "06495", official: "https://www.bearie.info/plan", access: "出雲市浜町（一畑電車 浜山公園北口駅から徒歩5分）", plan: "女性会員プラン", init: 66000, month: 5500, fee: 220000, omiai: "0円（同席時5,500円＋交通費）" },
  { name: "婚活サロン こより（Coyori）", id: "64556", official: "https://izumokon-coyori.com/price/", access: "出雲市上塩冶町（JR出雲駅から徒歩15分以上）", plan: "ベーシックコース（男女共通）", init: 66000, month: 7700, fee: 220000, omiai: "5,500円／回" },
  { name: "結婚相談所 aile（エール）", id: "45731", official: "https://www.izumo-aile.jp/plan", access: "同上", plan: "男性プラン", init: 66000, month: 8800, fee: 220000, omiai: "0円（同行時5,500円）" },
  { name: "Bearie（ベアリー）", id: "06495", official: "https://www.bearie.info/plan", access: "同上", plan: "男性会員プラン", init: 66000, month: 8800, fee: 220000, omiai: "0円（同席時5,500円＋交通費）" },
  { name: "婚活サロン こより（Coyori）", id: "64556", official: "https://izumokon-coyori.com/price/", access: "同上", plan: "アクティブコース（男女共通）", init: 66000, month: 16500, fee: 220000, omiai: "無料" },
];

// 出雲市内と県内の日程（2026-12-18 時点）
const schedule = [
  { date: "毎月第2土曜・第4日曜 10:30〜12:30", name: "はぴこ交流サロン 出雲会場（結婚相談会）", place: "出雲市男女共同参画センター（くすのきプラーザ）", cond: "相談・登録は無料。前半1時間は女性限定、後半1時間は男性限定。事前予約制", state: "12月17日時点で通常どおり開催", href: ENM_HAPICO_URL },
  { date: "2027年1月10日（日）17:00〜19:00", name: "恋飲みパーティー（縁結び43主催）", place: "出雲市渡橋町（個室de焼き鳥 こさと 出雲店）", cond: "35〜55歳・男女各10名。男性7,000円・女性3,500円", state: "申込締切 1月7日", href: ENM_KOINOMI_URL },
  { date: "2027年1月23日（土）16:00〜18:00", name: "ラピタで婚活（JAしまね出雲地区本部主催）", place: "出雲市今市町（ラピタ本店3階）", cond: "20〜39歳・男女各10名。女性1,000円・男性2,000円", state: "受付終了（申込締切 2026年12月29日）", href: ENM_RAPITA_URL },
  { date: "2027年1月24日（日）14:00〜15:30", name: "Café de Rencontre ～ステキな出会い～（縁結び43主催）", place: "出雲市今市町（Cafe LINQ Takasegawa）", cond: "25〜45歳・男女各5名。男性5,000円・女性1,500円", state: "申込締切 1月21日", href: ENM_RENCONTRE_URL },
  { date: "2027年1月24日（日）14:00〜16:00", name: "ふらっとカフェ（センター主催）", place: "松江市殿町（しまね縁結びサポートセンター松江センター）", cond: "20〜35歳・男女各6名程度。500円（友達同士での参加は300円）。抽選", state: "申込締切 1月16日17時", href: ENM_FLAT_URL },
  { date: "2027年2月6日（土）13:30〜17:30", name: "しまね恋結び～スイーツ Valentine Party～（島根県主催）", place: "安来市伯太町（別邸母里）", cond: "35〜44歳・男女各15名。1,000円。抽選", state: "申込締切 1月26日", href: ENM_VALENTINE_URL },
  { date: "2027年2月6日（土）", name: "同世代トーク～お友達からはじめよう～（センター主催）", place: "浜田市（いわみーる）", cond: "第1部40〜49歳・第2部50〜59歳、各部男女各5名。はぴこ・しまコ登録者は無料、未登録者500円", state: "申込締切 1月28日", href: ENM_DOSEDAI_URL },
];

// 人口動態統計（確定数）中巻 総覧 第2表（32島根県）の婚姻件数
const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
const marriages = [
  { area: "出雲市", v: [760, 714, 703, 652, 642, 585, 636] },
  { area: "松江市", v: [921, 832, 815, 777, 741, 691, 709] },
  { area: "大田市", v: [94, 86, 93, 85, 91, 74, 76] },
  { area: "雲南市", v: [110, 101, 78, 82, 72, 90, 68] },
  { area: "島根県", v: [2625, 2398, 2337, 2167, 2095, 1982, 1988] },
];

// 令和2年国勢調査 第4-3表から算出
const census = [
  { age: "25〜29歳", uM: 2556, uF: 2144, iM: "65.6%", iF: "54.6%", pM: "68.4%", pF: "56.1%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 1871, uF: 1288, iM: "42.1%", iF: "29.6%", pM: "45.4%", pF: "31.4%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 1515, uF: 955, iM: "31.5%", iF: "20.3%", pM: "33.3%", pF: "21.1%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 1614, uF: 848, iM: "28.0%", iF: "15.5%", pM: "29.5%", pF: "17.2%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 1532, uF: 705, iM: "25.2%", iF: "12.2%", pM: "27.1%", pF: "15.1%", jM: "27.2%", jF: "17.6%" },
];

// 出雲市在住の登録者（センター公表値）
const hapico = { m: 181, f: 112, all: 293, pref: 914 };
const shimaco = { m: 126, f: 43, all: 169, pref: 660 };

export const metadata: Metadata = {
  title: "出雲の婚活｜しまコ停止中もはぴこ出雲会場は月2回、市内のIBJ相談所3件は1年35.2万〜48.4万円",
  description:
    "出雲市で婚活をする方向けに、12月8日から停止が続くしまコの状況、通常どおり開かれているはぴこ出雲会場の日程、市内のIBJ加盟相談所3件の公式料金と1年総額、市の新婚家賃助成、婚姻件数と未婚率を公式情報で整理しています。",
  alternates: { canonical: "/knowledge/izumo/" },
};

const faqs = [
  {
    q: "しまコが止まっている間、出雲市で公的な婚活支援は受けられますか？",
    a: "受けられます。しまね縁結びサポートセンターの2026年12月17日のお知らせでは、しまコとメルマガ恋みくじの停止は長期化する見込みとされる一方、縁結びボランティア「はぴこ」の交流サロンは通常どおり開かれており、システム停止の影響はないと案内されています。出雲会場は毎月第2土曜日と第4日曜日の10時30分から12時30分まで、くすのきプラーザで開かれます。予約は出雲はぴこ会事務局（ショートメール専用）で受け付けています。",
  },
  {
    q: "出雲市役所でしまコの閲覧はできますか？",
    a: "出雲市役所5階の縁結び定住課には、しまコの閲覧場所（毎週火曜・木曜の9時〜16時、要予約）が設けられています。ただし、2026年12月8日17時からしまコのシステムが停止しており、センターの案内では停止中はお相手の閲覧や申込みができません。2026年12月18日時点で再開の時期は示されていないため、利用を予定している方はセンター（松江センター 0852-61-1150）で状況をご確認ください。",
  },
  {
    q: "出雲市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの出雲市のページに掲載されている3件について、各相談所の公式料金ページの金額で「入会金＋登録料＋月会費12か月分＋成婚料」を当サイトで計算すると、352,000円〜484,000円（税込）でした。3件とも入会金33,000円・登録料33,000円・成婚料220,000円で、差は月会費（5,500円〜16,500円）から生じています。お見合い料やオプションは含まない目安です。",
  },
  {
    q: "出雲市に結婚新生活支援補助金はありますか？",
    a: "島根県が公表している令和8年度の結婚新生活支援事業の実施市町村（2市6町）に、出雲市は含まれていません。出雲市には、県外から移住して市内の事業所に新たに雇用された新婚世帯（結婚5年未満）を対象に、民間賃貸住宅の家賃の2分の1を月2万円まで、12か月助成する「いずもで新生活応援助成金」があります（2026年度は先着20世帯、月1回以上の移住者ブログでの情報発信などが条件）。",
  },
  {
    q: "出雲市内で近く開かれる婚活イベントはありますか？",
    a: "2027年1月23日（土）に、JAしまね出雲地区本部が主催し、しまね縁結びサポートセンターが後援する「ラピタで婚活」が出雲市今市町のラピタ本店で開かれます。対象は20〜39歳の独身男女（男女各10名）で、参加費は女性1,000円・男性2,000円、申込みは2026年12月29日に締め切られました。申込みを受け付けている催しは、出雲市内では1月10日（日）の「恋飲みパーティー」（35〜55歳・申込締切1月7日）と1月24日（日）の「Café de Rencontre ～ステキな出会い～」（25〜45歳・申込締切1月21日）です。松江市では1月24日（日）に、しまね縁結びサポートセンター主催の「ふらっとカフェ」（20〜35歳・参加費500円・抽選）が開かれ、申込締切は1月16日17時です。",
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
  headline: "出雲市で婚活をする方へ：しまコの停止状況、はぴこ出雲会場の日程、市内の結婚相談所3件の料金と市の支援",
  description:
    "しまコの停止状況とはぴこ出雲会場の日程、出雲市内と県内の婚活イベント、IBJに掲載された市内の結婚相談所3件の公式料金と1年総額、市の新婚家賃助成、婚姻件数と未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-18",
  dateModified: "2026-12-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/izumo/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "出雲市の婚活", item: "https://mu-su-bi-ba.com/knowledge/izumo/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tr = "border-t border-[#E5DCCF] align-top";
const note = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const total = (p: { init: number; month: number; fee: number }) => p.init + p.month * 12 + p.fee;
const change = (v: number[]) => (((v[0] - v[v.length - 1]) / v[0]) * 100).toFixed(1);
const pct = (a: number, b: number) => ((a / b) * 100).toFixed(1);

export default function KnowledgeIzumo() {
  const totals = plans.map(total).sort((a, b) => a - b);
  const min = totals[0];
  const max = totals[totals.length - 1];
  const izumo = marriages[0].v;
  const men = census.slice(1, 4).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(1, 4).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "出雲市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          出雲市で婚活をする方へ：しまコの停止状況、はぴこ出雲会場の日程、市内の結婚相談所3件の料金と市の支援
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月30日（「ラピタで婚活」の申込み終了を反映し、出雲市内で募集中の2つの催しをしまね縁結びサポートセンター公式サイトで確認して追加）。前回更新: 2026年12月29日（催しの日程と締切、停止・再開の状況は同日、料金、市と県の制度は12月18日に各公式サイトで確認）</p>

        <CenterStopNotice center="shimane" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />出雲市の婚活は、しまコの再開までは、はぴこへの相談と市内の結婚相談所3件が主な選択肢です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県のマッチングシステム<strong>「しまコ」は2026年12月8日17時から停止</strong>しており、12月17日のお知らせでは長期化の見込みで、再開の目処は示されていません。出雲市役所での閲覧も、再開までは利用できません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>縁結びボランティア<strong>「はぴこ」の交流サロンは通常どおり</strong>開かれています。出雲会場は<strong>毎月第2土曜・第4日曜の10時30分〜12時30分</strong>（くすのきプラーザ・相談無料・予約制）で、出雲市在住の相談者は<strong>{hapico.all}人と県内の市町村で最多</strong>です（2026年11月末）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJに掲載された<strong>市内の結婚相談所は3件</strong>で、公式料金での1年総額は<strong>{yen(min)}〜{yen(max)}（35.2万〜48.4万円）</strong>です。3件とも成婚料は220,000円です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>出雲市は県の令和8年度の結婚新生活支援事業の実施市町村に入っていません。県外から移住して市内で就職した新婚世帯には、<strong>家賃を月2万円まで12か月</strong>助成する市の制度があります。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>出雲市で利用できる婚活の場と費用（2026年12月18日時点）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場</th><th className={th}>費用</th><th className={th}>現在の状況</th><th className={th}>向いている方の目安</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>はぴこ（縁結びボランティア）<br />出雲会場</td><td className={td}>相談・申込みは無料（お見合い時の飲食代などは自己負担）</td><td className={td}>交流サロンは通常どおり開催</td><td className={td}>費用をかけずに、相談しながら紹介を受けたい方</td></tr>
                  <tr className={tr}><td className={td}>しまコ（県のマッチングシステム）</td><td className={td}>入会登録料10,000円（2年間）。2027年3月31日まで男性5,000円・女性無料</td><td className={td}>12月8日から停止中。新規登録・閲覧・更新はできない</td><td className={td}>再開後に、自分でお相手を探して申し込みたい方</td></tr>
                  <tr className={tr}><td className={td}>婚活イベント</td><td className={td}>市内の次回は女性1,000円・男性2,000円</td><td className={td}>1月23日に出雲市で開催予定</td><td className={td}>まず複数の方と話してみたい方</td></tr>
                  <tr className={tr}><td className={td}>市内の結婚相談所<br />（IBJ掲載の3件）</td><td className={td}>1年総額 {yen(min)}〜{yen(max)}</td><td className={td}>IBJの会員システムで活動（県のしまコとは別の仕組み）</td><td className={td}>プロフィール作成や交際中の相談も任せたい方</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：しまね縁結びサポートセンター<a href={ENM_STOP_1217_URL} {...ext}>「システム停止中の各種サービスについて」（2026年12月17日）</a>・<a href={ENM_HAPICO_URL} {...ext}>「はぴこ」</a>・<a href={ENM_RAPITA_URL} {...ext}>「ラピタで婚活（2027.1.23）」</a>、<a href={KOHO_202510_URL} {...ext}>広報いずも 2025年10月号（PDF）</a>、<a href={IBJ_IZUMO_URL} {...ext}>IBJ「島根県出雲市の結婚相談所一覧」</a>（いずれも2026年12月18日確認）。しまコの登録料はセンターの公表内容によります。1年総額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>しまコの停止と、停止中も続いているサービス</h2>
          <div className={body}>
            <p>
              しまね縁結びサポートセンターは、新潟県の結婚支援システムへの不正アクセス事案を受けた予防措置として、2026年12月8日17時から「しまコ」と「メルマガ恋みくじ」を停止しています。第一報では、保守管理会社への確認で、しまコと恋みくじへの不正アクセスや情報漏洩は確認されていないと説明されています。
            </p>
            <p>
              12月17日のお知らせでは、安全確認と原因調査を続けており、同日現在も状況に変化はなく、停止は長期化する見込みとされています。停止中は、会員専用ページへのログインやお相手の閲覧・申込みができず、閲覧・初回登録・更新の予約にも再開まで対応できないと案内されています。出雲市役所5階の縁結び定住課にある閲覧場所（毎週火曜・木曜の9時〜16時、要予約）も、しまコの閲覧のための設備であるため、再開までは利用できない状態です。
            </p>
            <p>
              一方で、次のサービスは停止の対象外です。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>はぴこ交流サロン（結婚相談会）は通常どおり開かれており、はぴこへの登録もサロンで受け付けています。</li>
              <li>センターへの来所相談（電話予約制）と電話での相談は、これから婚活を始める方も利用できます。はぴことしまコの違いや登録方法の説明を受けられます。</li>
              <li>日程調整が済んでいるしまコのお引合せは、予定どおり実施されます（12月10日の続報）。</li>
            </ul>
            <p>
              島根県の「縁結び」のページには、2026年12月18日時点で停止に関する掲載はありません。最新の状況は、センターのお知らせでご確認ください。
            </p>
            <p className={note}>出典：しまね縁結びサポートセンター<a href={ENM_STOP_URL} {...ext}>「『しまコ』『メルマガ恋みくじ』一時停止について」（12月8日・12月10日続報）</a>・<a href={ENM_STOP_1217_URL} {...ext}>「システム停止中の各種サービスについて」（12月17日）</a>、<a href={CITY_SHIMACO_URL} {...ext}>出雲市「有料会員制結婚支援システム『しまコ』の閲覧が出雲市役所でも可能になりました！」</a>、<a href={PREF_ENMUSUBI_URL} {...ext}>島根県「縁結び」</a>（いずれも2026年12月18日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>はぴこ出雲会場と、出雲市在住の登録者数</h2>
          <div className={body}>
            <p>
              出雲会場の交流サロンは、出雲市男女共同参画センター（くすのきプラーザ、大津町）で毎月2回開かれます。いずれの日も10時30分から11時30分までは女性限定、11時30分から12時30分までは男性限定です。申込みは出雲はぴこ会事務局（080-2887-3865、ショートメール専用、10時〜18時）へ事前に予約します。広報いずもでは、上半身と全身の写真各1枚と、本人と住所を確認できる書類を持参するよう案内されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分（時点）</th><th className={th}>出雲市 男性</th><th className={th}>出雲市 女性</th><th className={th}>出雲市 計</th><th className={th}>県全体に占める割合</th><th className={th}>男性の割合</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>はぴこ相談者（2026年11月末）</td><td className={td}>{hapico.m}人</td><td className={td}>{hapico.f}人</td><td className={td}>{hapico.all}人</td><td className={td}>{pct(hapico.all, hapico.pref)}%（県計{hapico.pref}人）</td><td className={td}>{pct(hapico.m, hapico.all)}%</td></tr>
                  <tr className={tr}><td className={td}>しまコ会員（2026年9月末）</td><td className={td}>{shimaco.m}人</td><td className={td}>{shimaco.f}人</td><td className={td}>{shimaco.all}人</td><td className={td}>{pct(shimaco.all, shimaco.pref)}%（県計{shimaco.pref}人）</td><td className={td}>{pct(shimaco.m, shimaco.all)}%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              はぴこの相談者は、市町村別で出雲市が最も多く、2番目の松江市（193人）を100人上回っています。しまコの会員では松江市（248人）に次ぐ2番目です。出雲市在住のしまコ会員は女性43人に対して男性126人で、男性が女性の約{(shimaco.m / shimaco.f).toFixed(1)}倍ですが、はぴこの相談者では約{(hapico.m / hapico.f).toFixed(1)}倍です（いずれも当サイト算出）。女性の登録者が比較的多いのは、はぴこの側です。
            </p>
            <p className={note}>出典：しまね縁結びサポートセンター<a href={ENM_HAPICO_URL} {...ext}>「はぴこ」（交流サロン一覧）</a>・<a href={ENM_HAPICO_CITY_PDF_URL} {...ext}>「はぴこ市町村別相談者登録数（令和8年11月末現在）」（PDF）</a>・<a href={ENM_STATUS_PDF_URL} {...ext}>「しまコ稼働状況（R8.9月末時点）」（PDF）</a>、<a href={KOHO_202510_URL} {...ext}>広報いずも 2025年10月号 p.8（PDF）</a>（いずれも2026年12月18日確認）。割合・倍率は当サイトが公表値から算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>出雲市内と県内の婚活イベントの日程（2026年12月〜2027年2月）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>日時</th><th className={th}>催し</th><th className={th}>会場</th><th className={th}>対象・費用</th><th className={th}>受付（12月30日時点）</th></tr></thead>
                <tbody>
                  {schedule.map((s) => (
                    <tr key={s.name} className={tr}><td className={td}>{s.date}</td><td className={td}><a href={s.href} {...ext}>{s.name}</a></td><td className={td}>{s.place}</td><td className={td}>{s.cond}</td><td className={td}>{s.state}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              出雲市内で開催予定の「ラピタで婚活」（1月23日）は、2026年12月29日に申込みが締め切られました。出雲市内で申込みを受け付けている催しは、1月10日の「恋飲みパーティー」と1月24日の「Café de Rencontre」の2つです（2026年12月30日時点）。いずれも縁結び43が主催し、しまね縁結びサポートセンターが後援するもので、申込みは縁結び43がショートメールで受け付けています。県内では、このほか1月24日の「ふらっとカフェ」（松江市）と2月6日の2つの催し（安来市・浜田市）が申込みを受け付けています。県主催のバレンタインパーティーは先着ではなく抽選で、問い合わせ先は株式会社IBJ（IBJMatchingの公式LINE）と案内されています。
            </p>
            <p>
              出雲市は、雲南市・奥出雲町・飯南町と共催で、2026年10月4日に20〜30代の独身男女（各50人）を対象としたオンライン婚活イベント「おうちで恋活～出雲の國えんむすび Fes～」を開く計画を発表し、参加者を募集しました。音声通話アプリを使う形式で、参加者全員に圏域内の提携店舗で使える2,000円分のクーポン（有効期限は2026年12月31日で、期限を過ぎています）を配ると説明されていました。次回の開催は、12月18日時点で発表されていません。
            </p>
            <p className={note}>出典：しまね縁結びサポートセンター<a href={ENM_HAPICO_URL} {...ext}>「はぴこ」</a>・<a href={ENM_RAPITA_URL} {...ext}>「ラピタで婚活（2027.1.23）」</a>・<a href={ENM_KOINOMI_URL} {...ext}>「恋飲みパーティー（2027.1.10）」</a>・<a href={ENM_RENCONTRE_URL} {...ext}>「Café de Rencontre（2027.1.24）」</a>・<a href={ENM_FLAT_URL} {...ext}>「ふらっとカフェ（2027.1.24）」</a>・<a href={ENM_VALENTINE_URL} {...ext}>「しまね恋結び～スイーツ Valentine Party～（2027.2.6）」</a>・<a href={ENM_DOSEDAI_URL} {...ext}>「同世代トーク～お友達からはじめよう～」</a>、<a href={CITY_PRESS_URL} {...ext}>出雲市「市長記者会見資料（令和8年8月24日）」</a>（催しの日程・締切は2026年12月30日、そのほかは12月18日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>出雲市内の結婚相談所3件の公式料金と1年総額</h2>
          <div className={body}>
            <p>
              IBJの公式サイトにある出雲市のページには、加盟する相談所が3件掲載されています。島根県全体のページの掲載は5件で、残りは浜田市と松江市に1件ずつです。3件の公式サイトの料金ページで金額を確認し、「入会金＋登録料＋月会費12か月分＋成婚料」を当サイトで計算して、低い順に並べました。順番は料金だけによるもので、サービスの評価を示すものではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>所在地・最寄り駅（IBJの記載）</th><th className={th}>入会金＋登録料</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {plans.map((p) => (
                    <tr key={p.id + p.plan} className={tr}><td className={td}><a href={ibj(p.id)} {...ext}>{p.name}</a><br /><a href={p.official} {...ext}><span className="text-xs">{p.plan}</span></a></td><td className={td}>{p.access}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={td}>{p.omiai}</td><td className={`${td} font-medium`}>{yen(total(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              3件とも、入会時の費用は入会金33,000円と登録料33,000円の合計66,000円、成婚料は220,000円で同じです。総額の差は月会費だけから生じており、aileとBearieは女性の月会費（5,500円）を男性（8,800円）より低く設定しています。こよりは男女共通の料金で、お見合い料（1回5,500円）がかかるベーシックコースと、お見合い料が無料のアクティブコースから選びます。ベーシックコースでお見合いを月2回した場合、1年のお見合い料は132,000円となり、総額はアクティブコースを上回ります（当サイトの試算）。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>aileは花嫁センター草谷（出雲市天神町）の中にあり、婚礼衣装を草谷でレンタルする場合は成婚料から10万円を衣装代に充てると案内しています。</li>
              <li>Bearieは結婚式場（アンジェグレースガーデン）の建物内にあり、入会特典として、成婚料よりアンジェグレースガーデン内の施設で使える10万円チケットを贈ると案内しています。</li>
              <li>こよりの料金表は税別で、契約期間は1年、更新する場合は更新手数料15,000円（税別）がかかります。入会前に1か月だけ利用できるお試しプランもあります。</li>
            </ul>
            <p>
              IBJのページの料金は、公式料金表と一致しました（IBJでは入会金と登録料を合わせた「入会時初期費用」として表示されている場合があります）。3件の総額はいずれも、当サイトが公式料金を確認した<Link href="/knowledge/cost/" className="underline">全国の22社の中央値399,200円</Link>の前後に収まっています。
            </p>
            <p className={note}>出典：<a href={IBJ_IZUMO_URL} {...ext}>IBJ「島根県出雲市の結婚相談所一覧」</a>・<a href={IBJ_SHIMANE_URL} {...ext}>IBJ「島根県の結婚相談所一覧」</a>と各相談所ページ、<a href="https://www.izumo-aile.jp/plan" {...ext}>aile</a>・<a href="https://www.bearie.info/plan" {...ext}>Bearie</a>・<a href="https://izumokon-coyori.com/price/" {...ext}>こより</a>の公式料金ページ（いずれも2026年12月18日確認）。こよりの金額は税別表示に1.1を掛けた税込額です。IBJに加盟していない相談所は、この3件に含まれていません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>出雲市の結婚に関する制度</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>制度</th><th className={th}>内容</th><th className={th}>出雲市の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>結婚新生活支援事業（県の交付金を使う市町村事業）</td><td className={td}>婚姻に伴う住居費・引越費用を1世帯30万円（夫婦とも29歳以下は60万円）まで補助</td><td className={td}>令和8年度の実施2市6町に含まれていない</td></tr>
                  <tr className={tr}><td className={td}>いずもで新生活応援助成金（市）</td><td className={td}>県外から移住し市内の事業所に新たに雇用された新婚世帯（結婚5年未満）に、民間賃貸住宅の家賃の2分の1を月2万円まで12か月助成</td><td className={td}>2026年4月1日〜2027年3月31日に先着順で受付（20世帯）</td></tr>
                  <tr className={tr}><td className={td}>オリジナル婚姻届「出雲婚」（市）</td><td className={td}>提出用・記念用の婚姻届と保管ファイルのセット</td><td className={td}>1,500円（郵送2,000円）。市役所本庁舎の売店と各行政センターで販売</td></tr>
                  <tr className={tr}><td className={td}>ご縁結び処（市）</td><td className={td}>記念用婚姻届へのオリジナルスタンプの押印と記念撮影用パネル</td><td className={td}>市役所本庁舎1階西側入口に設置</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              いずもで新生活応援助成金は、県外に5年以上住み、転入から1年以内の方が対象で、公務員や転勤による異動は対象外です。助成期間中は、市のシティプロモーションサイトの移住者ブログで月1回以上情報を発信することも条件となっており、申請日から5年未満で市外に転出した場合は返還が必要です。県内から市内へ転居する場合や、出雲市で暮らしている方同士が結婚する場合は対象になりません。
            </p>
            <p>
              出会いの支援に当たる事業としては、前の節で触れた広域連携のオンライン婚活イベントと、市役所でのしまコの閲覧場所の提供が確認できました。結婚相談所やしまコの登録料を市が補助する制度は、2026年12月18日時点で市の公式サイトに案内がありません。
            </p>
            <p className={note}>出典：<a href={PREF_SHINSEIKATSU_URL} {...ext}>島根県「結婚・妊娠・共育ての相談機会提供・支援プログラム」</a>、出雲市<a href={CITY_SHINSEIKATSU_URL} {...ext}>「2026年度『いずもで新生活応援助成金』のご案内」</a>・<a href={CITY_IZUMOKON_URL} {...ext}>「出雲市オリジナル婚姻届『出雲婚』の販売について」</a>・<a href={CITY_GOENDOKORO_URL} {...ext}>「『ご縁結び処（どころ）』開設について」</a>（いずれも2026年12月18日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>出雲市の婚姻件数：2019年からの減少率は県内8市で最も小さい</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th>{years.map((y) => <th key={y} className={th}>{y}年</th>)}<th className={th}>2019年比</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.area} className={tr}><td className={td}>{m.area}</td>{m.v.map((n, i) => <td key={years[i]} className={td}>{n.toLocaleString("ja-JP")}</td>)}<td className={td}>−{change(m.v)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              出雲市の婚姻件数は、2024年に{izumo[5]}件まで減ったあと、2025年は{izumo[6]}件に増えました。2019年と比べた減少率は{change(izumo)}%で、島根県全体（{change(marriages[4].v)}%減）より小さく、県内8市の中で最も小さい値です。8市のうち減少率が2番目に小さいのは大田市（{change(marriages[2].v)}%減）で、安来市（46.9%減）が最も大きくなっています。2025年の県内の婚姻件数のうち、出雲市は{pct(izumo[6], marriages[4].v[6])}%を占めます。
            </p>
            <p>
              婚姻件数は人口の増減や年齢構成の影響を受けるため、この差だけで市内の出会いやすさを判断することはできません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（32島根県）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか各年の同表（e-Stat・2026年12月18日確認）。減少率と順位は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>出雲市の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>出雲市の未婚者（男性／女性）</th><th className={th}>出雲市の未婚率（男性／女性）</th><th className={th}>島根県（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{c.uM.toLocaleString("ja-JP")}人／{c.uF.toLocaleString("ja-JP")}人</td><td className={td}>{c.iM}／{c.iF}</td><td className={td}>{c.pM}／{c.pF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査では、出雲市の25〜49歳の未婚率は、男女ともすべての年代で島根県と全国を下回っています。女性で県との差が最も大きいのは45〜49歳で、県より2.9ポイント、全国より5.4ポイント低い値です。30〜44歳の未婚者は、男性{men.toLocaleString("ja-JP")}人、女性{women.toLocaleString("ja-JP")}人で、女性1人に対して男性は約{(men / women).toFixed(2)}人です（当サイト算出）。40代では男性の未婚者が女性の約1.9〜2.2倍となるため、40代の男性が市内だけでお相手を探す場合は対象が限られます。県全体や他県の会員とも出会える仕組み（再開後のしまコの山陰連携や、連盟に加盟する相談所）を併用する方法があります。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月18日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました（国籍総数）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>しまコの再開時期は、2026年12月18日時点で公表されていません。</li>
              <li>出雲市が2016年に開設した女性向けの結婚相談窓口「いずも縁結び女子navi」について、現在も運営されているかを示す市の公式ページは確認できませんでした。利用を希望する場合は、縁結び定住課（0853-21-6771）への確認が必要です。</li>
              <li>2026年10月4日のオンライン婚活イベントの参加者数とカップル成立数は、公式情報では確認できませんでした。</li>
              <li>IBJ以外の連盟に加盟する市内の結婚相談所の数は確認していません。</li>
              <li>出雲市の公式ページ「しまコの閲覧が出雲市役所でも可能になりました！」には登録料の減額キャンペーンの期限が「令和8年3月31日」と記載されていますが、センターのお知らせでは2026年4月1日〜2027年3月31日の新しいキャンペーンが案内されています。本ページはセンターの記載に従っています。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/shimane/" className={pill}>島根県の結婚支援（はぴこ・しまコ）</Link>
            <Link href="/knowledge/yonago/" className={pill}>米子市の婚活</Link>
            <Link href="/knowledge/tottori/" className={pill}>えんトリー（鳥取県）</Link>
            <Link href="/knowledge/okayama/" className={pill}>おかやま縁むすびネット（岡山県）</Link>
            <Link href="/area/hiroshima/" className={pill}>広島の結婚相談所</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/knowledge/ibj-profile/" className={pill}>IBJのプロフィール</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

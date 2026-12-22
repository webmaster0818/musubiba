import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-23 確認）。
// ・IBJ 加盟相談所：IBJ「千葉県浦安市のおすすめ結婚相談所一覧」https://www.ibjapan.com/area/chiba/urayasu/（4件・ページ送りなし）と
//   各相談所ページ https://www.ibjapan.com/area/chiba/<加盟番号>/ の料金プラン（4件・10プラン、「料金（税込）」表記）・相談所情報。
//   1年総額 = 入会時の費用 + 月会費×12 + 成婚料。代表値は条件のないプランのうち最も低いもの。
//   公式と IBJ が違う所は公式の額：ハーツマリッジ 東京ベイ（公式 初期費用99,000円／IBJ 110,000円）、
//   Everfull（公式の料金表画像 price202607.jpg に「活動サポート料一律5万円」→ 入会金33,000+50,000=83,000円／IBJ 33,000円）。
//   中央値（396,000 + 451,000）÷ 2 = 423,500円。IBJの掲載額だけで計算しても 423,500円。ibj_plans.csv・ibj_shop_summary.csv（scripts/ibjplans.py・shopsummary.py）
// ・公式の料金：everfull.jp/service/・heartsmarriage-tokyobay.com/service・lalawell-being.com/service。FUTURE LIFE は IBJ に公式URLの掲載なし
// ・隣接する市川市の東西線沿線3件：IBJ /area/chiba/75774/・57272/・54848/
// ・浦安市 平成26年度主要施策事業（うらやす婚活応援プロジェクト事業補助金【新規】2,000千円）／平成27年度補助金一覧（8,000千円）／平成29年度9月補正予算案のポイント（△6,500千円【刷新】）
// ・オリエンタルホテル 東京ベイ ニュースリリース 2017-10-18・2019-10-11
// ・広報うらやす 令和8年度 第1287号（4月1日号）〜第1304号（12月15日号）の18号と予算特集号（142ページ）を文字認識で検索（raw/koho_ocr.txt）
// ・千葉県「ちば縁むすび」（ページ番号890555・12月18日更新／koikikonkatu.html）、「地域少子化対策重点推進交付金の活用について」（12月16日更新）、「令和8年度 市町村の実施事業」（8月27日更新）
// ・東京都「TOKYO縁結び」（令和8年12月15日時点）
// ・浦安市 独身証明書：1022588（令和8年2月3日更新）・1043089（令和7年9月1日更新）・1000270（令和7年12月2日更新）
// ・婚姻件数・離婚件数：人口動態統計（確定数）中巻 総覧 第2表 千葉県 2019=000031981468 / 2020=000032118491 / 2021=000032235732 / 2022=000040101485 / 2023=000040207078 / 2024=000040320340 / 2025=000040503604。vital.csv
// ・未婚率：令和7年国勢調査 不詳補完値 第4-3表（statInfId=000040506666・国籍総数）。未婚 ÷ 総数。census.csv（scripts/stats.py）

const IBJ_CITY_URL = "https://www.ibjapan.com/area/chiba/urayasu/";
const ibjShopUrl = (id: string) => `https://www.ibjapan.com/area/chiba/${id}/`;
const LALA_URL = "https://lalawell-being.com/service";
const HEARTS_URL = "https://heartsmarriage-tokyobay.com/service";
const EVER_URL = "https://everfull.jp/service/";
const CITY = "https://www.city.urayasu.lg.jp";
const H26_URL = `${CITY}/_res/projects/default_project/_page_/001/005/873/07syuyou_ippan_2.pdf`;
const H27_URL = `${CITY}/_res/projects/default_project/_page_/001/002/282/27-010.pdf`;
const H29_URL = `${CITY}/_res/projects/default_project/_page_/001/016/425/29.9pointo.pdf`;
const KOHO_URL = `${CITY}/shisei/koho/magazine/1007265/1048232.html`;
const KOHO_1304_URL = `${CITY}/shisei/koho/magazine/1008274.html`;
const LIFE_URL = `${CITY}/life/1005832.html`;
const KOSEKI_URL = `${CITY}/todokede/testuduki/shomei/1022588.html`;
const ONLINE_URL = `${CITY}/todokede/testuduki/shomei/1043089.html`;
const MAIL_URL = `${CITY}/todokede/testuduki/shomei/1000270.html`;
const HOTEL_2017_URL = "https://www.oriental-hotel.co.jp/datas/company_news/pdf/020181203154611_4QVqc.pdf";
const HOTEL_2019_URL = "https://www.oriental-hotel.co.jp/datas/company_news/pdf/020191011165531_2muhC.pdf";
const PREF_ENMUSUBI_URL = "https://www.pref.chiba.lg.jp/kodowaka/press/2026/r8konnkatubosyu.html";
const PREF_KOIKI_URL = "https://www.pref.chiba.lg.jp/kosodate/shoshikataisaku/koikikonkatu.html";
const PREF_KOUFUKIN_URL = "https://www.pref.chiba.lg.jp/kosodate/syousikakouhukin.html";
const PREF_R8_LIST_URL = "https://www.pref.chiba.lg.jp/kosodate/shoshikataisaku/r8sicyousonzigyou.html";
const TOKYO_AI_URL = "https://www.futari-story.metro.tokyo.lg.jp/ai-matching/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503604";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981468";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040506666&fileKind=0";

// 市内4件の代表プラン。omiai はお見合い1回あたりの料金
const shops = [
  { id: "71310", name: "Lala Well-being（ララウェル）", place: "美浜（新浦安駅 徒歩6分）", plan: "ライトプラン", ini: 55000, mo: 5500, se: 220000, omiai: 3300, check: "公式と一致" },
  { id: "11673", name: "FUTURE LIFE", place: "舞浜近辺", plan: "カジュアルプラン", ini: 110000, mo: 5500, se: 220000, omiai: 5500, check: "IBJの掲載のみ" },
  { id: "52340", name: "ハーツマリッジ 東京ベイ", place: "富岡近辺", plan: "スタンダードプラン", ini: 99000, mo: 11000, se: 220000, omiai: 0, check: "公式の額を採用" },
  { id: "10573", name: "Everfull（エバフル）", place: "舞浜近辺", plan: "トレジャー", ini: 83000, mo: 16500, se: 220000, omiai: 2200, check: "公式の額を採用" },
];

// IBJの各相談所ページの相談所情報
const places = [
  { id: "71310", name: "Lala Well-being（ララウェル）", address: "美浜3-26-8 サンシャインガーデン新浦安 1階", access: "JR京葉線 新浦安駅 徒歩6分／東京メトロ東西線 浦安駅 徒歩15分以上", hours: "10:00〜19:00", closed: "水曜日", pay: "振込" },
  { id: "52340", name: "ハーツマリッジ 東京ベイ", address: "富岡近辺", access: "駅の掲載なし", hours: "9:00〜18:00", closed: "火曜日", pay: "振込、現金" },
  { id: "10573", name: "Everfull（エバフル）", address: "舞浜近辺", access: "駅の掲載なし", hours: "10:00〜19:00", closed: "不定休", pay: "クレジットカード、現金" },
  { id: "11673", name: "FUTURE LIFE", address: "舞浜近辺", access: "駅の掲載なし", hours: "10:00〜18:00", closed: "不定休", pay: "クレジットカード、PayPay、振込、現金" },
];

// 人口動態統計（確定数）中巻 総覧 第2表
const trend = [
  { year: 2019, city: 927, divorce: 276, ichikawa: 3230, funabashi: 3334, pref: 28649 },
  { year: 2020, city: 810, divorce: 221, ichikawa: 2739, funabashi: 2888, pref: 24996 },
  { year: 2021, city: 760, divorce: 220, ichikawa: 2776, funabashi: 2863, pref: 24234 },
  { year: 2022, city: 797, divorce: 225, ichikawa: 2943, funabashi: 3046, pref: 24824 },
  { year: 2023, city: 817, divorce: 216, ichikawa: 2648, funabashi: 2830, pref: 23251 },
  { year: 2024, city: 875, divorce: 250, ichikawa: 2906, funabashi: 2932, pref: 24093 },
  { year: 2025, city: 904, divorce: 235, ichikawa: 3026, funabashi: 3025, pref: 24539 },
];

// 令和7年国勢調査 不詳補完値 第4-3表（国籍総数）。浦安市の未婚者数と未婚率（市／県／全国）
const census = [
  { age: "25〜29歳", cM: 5676, cF: 6215, rM: "82.8%", rF: "80.4%", kM: "77.8%", kF: "69.3%", jM: "77.1%", jF: "68.9%" },
  { age: "30〜34歳", cM: 3192, cF: 3261, rM: "57.5%", rF: "54.2%", kM: "53.1%", kF: "40.5%", jM: "53.8%", jF: "41.9%" },
  { age: "35〜39歳", cM: 2171, cF: 2048, rM: "43.5%", rF: "37.8%", kM: "41.5%", kF: "28.6%", jM: "41.7%", jF: "29.7%" },
  { age: "40〜44歳", cM: 1888, cF: 1599, rM: "33.9%", rF: "28.0%", kM: "35.4%", kF: "22.6%", jM: "34.4%", jF: "23.1%" },
  { age: "45〜49歳", cM: 1751, cF: 1440, rM: "29.9%", rF: "23.2%", kM: "32.2%", kF: "19.7%", jM: "30.6%", jF: "20.4%" },
];

// 同じ表の25〜39歳の未婚者数
const neighbors = [
  { name: "浦安市", m: 11039, f: 11524 },
  { name: "市川市", m: 32635, f: 25750 },
  { name: "船橋市", m: 33278, f: 25980 },
  { name: "江戸川区", m: 45406, f: 35059 },
  { name: "千葉県", m: 307989, f: 231592 },
  { name: "全国", m: 5758559, f: 4466917 },
];

export const metadata: Metadata = {
  title: "浦安市の結婚相談所4件の料金比較｜1年総額は341,000〜501,000円、新浦安・舞浜・富岡の所在地",
  description:
    "浦安市内のIBJ加盟相談所4件について、成婚料込みの1年総額（中央値423,500円）、お見合い料を含めた試算、所在地を公式サイトと照合して掲載しています。市と千葉県の婚活・新婚支援の有無、独身証明書の取り方、婚姻件数と未婚率も確認できます。",
  alternates: { canonical: "/knowledge/urayasu/" },
};

const faqs = [
  {
    q: "浦安市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJ公式サイトに掲載されている浦安市内の加盟相談所4件について、入会時の費用＋月会費12か月分＋成婚料の1年総額を計算したところ、341,000円〜501,000円、中央値は423,500円でした。各相談所で総額が最も低いプランの税込額で、お見合い料とオプション費用は含みません（2026年12月23日確認）。",
  },
  {
    q: "新浦安駅・浦安駅・舞浜駅の近くに結婚相談所はありますか？",
    a: "最寄り駅をIBJ公式サイトに掲載しているのはLala Well-beingのみで、JR新浦安駅から徒歩6分、東京メトロ浦安駅からは徒歩15分以上です。EverfullとFUTURE LIFEは「舞浜近辺」、ハーツマリッジ 東京ベイは「富岡近辺」と町名までの掲載のため、面談場所は予約時にご確認ください（2026年12月23日確認）。",
  },
  {
    q: "浦安市が主催する婚活イベントはありますか？",
    a: "2026年12月23日時点で、市が主催する募集中の婚活イベントは確認できませんでした。令和8年度の広報うらやす（4月1日号〜12月15日号）にも、婚活の催しの掲載は見つかりませんでした。過去には、市が2016年11月に婚活イベントを開催し、その後は市内のホテルが主催を引き継ぎましたが、2020年以降の開催は確認できていません。",
  },
  {
    q: "浦安市に結婚新生活支援の補助金はありますか？",
    a: "確認できませんでした。千葉県が公表している、新婚世帯のスタートアップ費用を補助する令和8年度の実施市町村（30市町村）に浦安市は含まれていません。隣の市川市と、近隣の船橋市は含まれています（2026年12月23日確認）。",
  },
  {
    q: "独身証明書は浦安市でどのように取得しますか？",
    a: "浦安市に本籍がある方が、窓口・郵送・オンラインで請求できます。手数料は1通350円です。オンライン申請ができるのは本人のみで、署名用電子証明書が搭載されたマイナンバーカードが必要です。本籍が浦安市以外にある方は、本籍地の市区町村へ請求してください。",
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
  headline: "浦安市の結婚相談所4件の料金と所在地：1年総額の比較、市と県の婚活支援、婚姻件数と未婚率",
  description:
    "浦安市内のIBJ加盟相談所4件の1年総額と所在地、お見合い料を含めた試算、市と千葉県の結婚支援の有無、独身証明書の請求方法、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-23",
  dateModified: "2026-12-23",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/urayasu/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "浦安市の結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/urayasu/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const h3 = "text-base font-medium text-[#2C2C2C] pt-2";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const table = "w-full min-w-[560px] text-sm border border-[#E5DCCF]";
const wide = "w-full min-w-[820px] text-sm border border-[#E5DCCF]";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const nameTh = `${th} min-w-[150px]`;
const nameTd = `${td} min-w-[150px]`;
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const dot = "text-[#A08447] shrink-0";

const num = (n: number) => n.toLocaleString("ja-JP");
const total = (s: { ini: number; mo: number; se: number }) => s.ini + s.mo * 12 + s.se;
const drop = (a: number, b: number) => (((a - b) / a) * 100).toFixed(1);

export default function KnowledgeUrayasu() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const median = (totals[1] + totals[2]) / 2;
  const first = trend[0];
  const prev = trend[trend.length - 2];
  const last = trend[trend.length - 1];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "浦安市の結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          浦安市の結婚相談所4件の料金と所在地：1年総額の比較、市と県の婚活支援、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月23日（料金・イベント・制度の内容は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />浦安市内のIBJ加盟相談所は4件で、成婚料込みの1年総額は341,000円〜501,000円です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            {shops.map((s) => (
              <li key={s.id} className="flex gap-2"><span className={dot}>●</span><span><strong>{s.name}</strong>：{s.place}、1年総額 <strong>{num(total(s))}円</strong>（{s.plan}、お見合い料{s.omiai ? `は1回${num(s.omiai)}円` : "は無料"}）</span></li>
            ))}
            <li className="flex gap-2"><span className={dot}>●</span><span>4件の中央値は{num(median)}円です。最寄り駅から徒歩圏と確認できるのは、新浦安駅から徒歩6分のLala Well-beingです。</span></li>
            <li className="flex gap-2"><span className={dot}>●</span><span>市が主催する募集中の婚活イベントと、新婚世帯向けの補助金は確認できませんでした。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>浦安市内の結婚相談所4件の料金比較</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで浦安市に掲載されている4件について、1年間活動して成婚した場合の総額を「入会時の費用＋月会費×12か月＋成婚料」で計算しました。各相談所の代表値は、総額が最も低いプランです。金額はすべて税込です。
            </p>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={nameTh}>相談所</th><th className={th}>プラン</th><th className={th}>入会時の費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th><th className={th}>公式との照合</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={nameTd}><a href={ibjShopUrl(s.id)} {...ext}>{s.name}</a></td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{num(total(s))}円</td><td className={td}>{s.check}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              成婚料は4件とも220,000円で共通しており、総額の差は入会時の費用（55,000円〜110,000円）と月会費（5,500円〜16,500円）から生じています。中央値{num(median)}円は、当サイトが料金を確認した24社のうち3項目をすべて公表している22社の中央値399,200円（<Link href="/knowledge/cost/" className="underline">料金の内訳</Link>）を24,300円上回ります。399,200円を下回るのは、Lala Well-beingとFUTURE LIFEの2件です。
            </p>

            <h3 className={h3}>お見合い料を含めると、FUTURE LIFEとハーツマリッジ 東京ベイは10回で同額になります</h3>
            <p>
              月会費が低いプランには、お見合い1回ごとの料金が設定されています。1年間に10回お見合いをした場合の総額は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={nameTh}>相談所・プラン</th><th className={th}>お見合い料（1回）</th><th className={th}>お見合い10回を含む1年総額</th><th className={th}>1つ上のプランとの関係</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={nameTd}>Lala Well-being<br />ライトプラン</td><td className={td}>3,300円</td><td className={td}>374,000円</td><td className={td}>月11,000円のLalaプラン（お見合い料無料、1年総額407,000円）とは年20回で同額</td></tr>
                  <tr className={tr}><td className={nameTd}>FUTURE LIFE<br />カジュアルプラン</td><td className={td}>5,500円</td><td className={td}>451,000円</td><td className={td}>月11,000円のスタンダードプラン（お見合い料の掲載なし、1年総額462,000円）とは年12回で同額</td></tr>
                  <tr className={tr}><td className={nameTd}>ハーツマリッジ 東京ベイ<br />スタンダードプラン</td><td className={td}>無料</td><td className={td}>451,000円</td><td className={td}>—</td></tr>
                  <tr className={tr}><td className={nameTd}>Everfull<br />トレジャー</td><td className={td}>2,200円</td><td className={td}>523,000円</td><td className={td}>月22,000円のコンパス（お見合い料無料、1年総額567,000円）とは年30回で同額</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              お見合いの予定回数が多い方は、月会費だけでなく1回ごとの料金を含めて比べる必要があります。お見合い時の交通費や喫茶代は、別に実費がかかります（Lala Well-beingの特定商取引法に基づく表記による説明です）。
            </p>

            <h3 className={h3}>申し込める人数とサポート内容</h3>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Lala Well-being</strong>：ライトプランの申込みは月20件までで、定期面談と写真撮影の同行は含まれません。Lalaプランは月60件まで、3か月に1回の定期面談と撮影同行が付きます。</li>
              <li><strong>FUTURE LIFE</strong>：IBJの掲載では、申込みはカジュアルプランが月10件、スタンダードプランが月20件、プレミアムプランが月30件です。</li>
              <li><strong>ハーツマリッジ 東京ベイ</strong>：IBJの掲載では申込みは月30件です。公式サイトでは、カウンセリングは回数無制限で無料と案内されています。</li>
              <li><strong>Everfull</strong>：公式の料金表では、トレジャーのお申込み人数は50人、お相手の紹介は5人、オンライン相談は3か月に1回（1時間）です。人数の対象期間の記載はありません。</li>
            </ul>

            <h3 className={h3}>公式サイトとIBJの掲載が異なる点</h3>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={nameTh}>相談所</th><th className={th}>公式サイト</th><th className={th}>IBJの掲載</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={nameTd}><a href={EVER_URL} {...ext}>Everfull</a></td><td className={td}>入会金33,000円のほかに「活動サポート料一律5万円」と記載。トレジャーの1年総額は501,000円</td><td className={td}>入会時初期費用33,000円。1年総額は451,000円</td></tr>
                  <tr className={tr}><td className={nameTd}><a href={HEARTS_URL} {...ext}>ハーツマリッジ 東京ベイ</a></td><td className={td}>初期費用99,000円（登録料・入会金・活動サポート費 各33,000円）。1年総額は451,000円。別に更新料5,500円の記載あり</td><td className={td}>入会時初期費用110,000円。1年総額は462,000円</td></tr>
                  <tr className={tr}><td className={nameTd}><a href={LALA_URL} {...ext}>Lala Well-being</a></td><td className={td}>Well-beingプランの申込み数は月100件まで</td><td className={td}>Well-beingプランの申込みは月200件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              Everfullの活動サポート料は支払いの時期と回数の説明がないため、1回のみ支払うものとして入会時の費用に含めました。IBJの掲載額だけで計算した場合も、4件の中央値は423,500円で変わりません。IBJの各ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。入会前に、総額の内訳を書面でご確認ください。
            </p>
            <p>
              ハーツマリッジ 東京ベイの公式サイトには、初期費用77,000円・月会費5,500円の「ダブルプラン」も表示されています。プランの説明欄が見本の文章のままで、IBJにも掲載がないため、集計には含めていません。Lala Well-beingの公式サイトでは「20代応援プラン」も案内されていますが、料金の記載は確認できませんでした。
            </p>
            <p className={src}>出典：IBJの各相談所ページ（表内のリンク）、公式サイトの料金ページ（<a href={LALA_URL} {...ext}>Lala Well-being</a>・<a href={HEARTS_URL} {...ext}>ハーツマリッジ 東京ベイ</a>・<a href={EVER_URL} {...ext}>Everfull</a>）、<a href="https://lalawell-being.com/law" {...ext}>Lala Well-beingの特定商取引法に基づく表記</a>。いずれも2026年12月23日確認。1年総額・中央値・回数の試算は当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>浦安駅・新浦安・舞浜から見た所在地と面談方法</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={nameTh}>相談所</th><th className={th}>所在地</th><th className={th}>最寄り駅（IBJの掲載）</th><th className={th}>営業時間</th><th className={th}>定休日</th><th className={th}>支払い方法</th></tr></thead>
                <tbody>
                  {places.map((p) => (
                    <tr key={p.id} className={tr}><td className={nameTd}><a href={ibjShopUrl(p.id)} {...ext}>{p.name}</a></td><td className={td}>{p.address}</td><td className={td}>{p.access}</td><td className={td}>{p.hours}</td><td className={td}>{p.closed}</td><td className={td}>{p.pay}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              番地まで所在地を掲載しているのはLala Well-beingのみです。残る3件は町名までの掲載のため、面談を行う場所は予約時にご確認ください。オンライン面談と出張面談は、4件とも対応可能とされています。
            </p>
            <p>
              浦安駅を利用する方は、東西線の隣接エリアも候補になります。市川市内には、妙典駅から徒歩1分のおせっかいsingle clubと徒歩7分のル・ソレイユ、南行徳駅から徒歩12分のハセガワブライダルサロンが掲載されています。料金は<Link href="/knowledge/ichikawa/" className="underline">市川市の結婚相談所</Link>で比較しています。京葉線・東西線で都内へ通う方は、<Link href="/knowledge/koto/" className="underline">江東区の結婚相談所</Link>もご参照ください。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「千葉県浦安市のおすすめ結婚相談所一覧」</a>と各相談所ページ、市川市の<a href={ibjShopUrl("75774")} {...ext}>おせっかいsingle club</a>・<a href={ibjShopUrl("57272")} {...ext}>ル・ソレイユ</a>・<a href={ibjShopUrl("54848")} {...ext}>ハセガワブライダルサロン</a>（2026年12月23日確認）。件数はIBJの加盟相談所のみです。他の連盟や独立系を含む県内の相談所は<Link href="/area/chiba/" className="underline">千葉県の結婚相談所一覧</Link>に掲載しています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>浦安市の婚活支援：現在募集中の市主催イベントは確認できませんでした</h2>
          <div className={body}>
            <p>
              浦安市の公式サイトと令和8年度の「広報うらやす」（4月1日号〜12月15日号の18号と予算特集号）を当サイトで調べたところ、婚活の催しや結婚相談の案内は見つかりませんでした。市は過去に、次のように婚活事業を行っていました。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[110px]`}>時期</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>平成26年度</td><td className={td}>市が「うらやす婚活応援プロジェクト事業補助金」を新設（当初予算200万円）。市職員、婚活事業者、市民などで構成する実行委員会に交付</td></tr>
                  <tr className={tr}><td className={td}>平成27年度</td><td className={td}>同補助金の予算を800万円に増額</td></tr>
                  <tr className={tr}><td className={td}>2016年11月</td><td className={td}>市が婚活事業の一環として婚活イベントを開催</td></tr>
                  <tr className={tr}><td className={td}>平成29年9月</td><td className={td}>市が補正予算案で同補助金を650万円減額</td></tr>
                  <tr className={tr}><td className={td}>2017年12月</td><td className={td}>オリエンタルホテル 東京ベイが市の後援を受け、「婚活パーティー・浦安マッチング」を主催</td></tr>
                  <tr className={tr}><td className={td}>2019年12月</td><td className={td}>同ホテルが8回目を告知（28〜45歳の男女80名対象）。当サイトで確認できた最後の開催告知</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：浦安市<a href={H26_URL} {...ext}>「平成26年度主要施策事業」</a>・<a href={H27_URL} {...ext}>平成27年度の補助金一覧</a>・<a href={H29_URL} {...ext}>「平成29年度9月補正予算案のポイント」</a>・<a href={KOHO_URL} {...ext}>広報うらやす 令和8年度バックナンバー</a>・<a href={KOHO_1304_URL} {...ext}>12月15日号</a>、オリエンタルホテル 東京ベイの<a href={HOTEL_2017_URL} {...ext}>2017年10月18日</a>・<a href={HOTEL_2019_URL} {...ext}>2019年10月11日</a>のニュースリリース（いずれも2026年12月23日確認）。</p>

            <h3 className={h3}>新婚世帯向けの補助：浦安市は県の実施市町村に含まれていません</h3>
            <p>
              千葉県の公表によると、令和8年度に若年の新婚世帯へ住居費や引越費用を補助しているのは県内30市町村で、浦安市は含まれていません。市の「結婚・離婚」のページにも、掲載されているのは届出と証明書などの案内で、新婚世帯向けの補助金は確認できませんでした。隣の市川市と近隣の船橋市は、県の一覧に含まれています。
            </p>
            <p className={src}>出典：<a href={PREF_R8_LIST_URL} {...ext}>千葉県「令和8年度地域少子化対策重点推進交付金」市町村の実施事業（2026年8月27日更新）</a>、<a href={LIFE_URL} {...ext}>浦安市「結婚・離婚」</a>（2026年12月23日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>浦安市民が利用できる千葉県・東京都の婚活支援</h2>
          <div className={body}>
            <p>
              千葉県が公表している令和8年度の県の実施事業には、会員登録制の結婚支援センターやマッチングシステムは記載されていません。県が募集している婚活イベントは、17市町と連携した「ちば縁むすび」です。浦安市は参画していないため、浦安市に住んでいるだけでは参加できない回があります。
            </p>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={nameTh}>エリア・開催日時</th><th className={th}>会場</th><th className={th}>浦安市に住む女性</th><th className={th}>浦安市に住む男性</th><th className={th}>募集締切</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={nameTd}>九十九里<br />2027年2月14日（日）14時〜17時</td><td className={td}>千葉市中央区（千葉みなと駅 徒歩7分）</td><td className={td}>対象（在住・在勤地の制限なし。参加男性と相応の年代）</td><td className={td}>山武市・大網白里市・九十九里町・横芝光町に在勤の方のみ対象</td><td className={td}>2027年1月22日</td></tr>
                  <tr className={tr}><td className={nameTd}>葛南・東葛飾<br />2027年2月19日（金）19時〜21時30分</td><td className={td}>鎌ケ谷市（新鎌ヶ谷駅 徒歩1分）</td><td className={td} colSpan={2}>船橋市・習志野市・柏市・我孫子市・鎌ケ谷市・白井市に在勤の方のみ対象</td><td className={td}>2027年1月25日</td></tr>
                  <tr className={tr}><td className={nameTd}>木更津・いすみ<br />2027年2月21日（日）14時〜17時</td><td className={td}>東京都中央区銀座（有楽町駅 徒歩4分）</td><td className={td}>県内の暮らしや地域との関わりに関心のある方は対象（在住・在勤地の制限なし）</td><td className={td}>木更津市・いすみ市に在勤の方のみ対象</td><td className={td}>2027年1月28日</td></tr>
                  <tr className={tr}><td className={nameTd}>北総<br />2027年2月28日（日）14時〜17時</td><td className={td}>成田市（成田駅 徒歩2分）</td><td className={td} colSpan={2}>銚子市・成田市・匝瑳市・多古町・東庄町に在勤の方のみ対象</td><td className={td}>2027年2月1日</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              九十九里の女性を除き、対象は満25歳以上39歳以下の独身の方です。参加費は各回3,000円と振込手数料で、定員は九十九里が64名、ほかの3回が各60名です。開催前にオンラインの事前セミナーがあり、応募が多い場合は在住・在勤地や年齢などをもとに参加者が決まります。2026年12月23日時点の公式ページに、中止や停止の告知はありません。残りの枠は公表されていません。
            </p>
            <p>
              都内に通勤・通学している方は、東京都のAIマッチングシステム「TOKYO縁結び」の居住・勤務地の要件を満たします。対象は、結婚を希望する18歳以上の独身の方で、都内に在住・在勤・在学の方です。登録料は11,000円（税込）です。
            </p>
            <p className={src}>出典：<a href={PREF_KOUFUKIN_URL} {...ext}>千葉県「地域少子化対策重点推進交付金の活用について」（2026年12月16日更新）</a>、<a href={PREF_ENMUSUBI_URL} {...ext}>「ちば縁むすび」の開催について（2026年12月18日更新）</a>、<a href={PREF_KOIKI_URL} {...ext}>「ちば縁むすび」参加者募集ページ</a>、<a href={TOKYO_AI_URL} {...ext}>東京都「TOKYO縁結び」</a>（いずれも2026年12月23日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>入会前に準備する独身証明書：浦安市の手数料は350円</h2>
          <div className={body}>
            <p>独身証明書は、結婚相談所や「TOKYO縁結び」などの入会時に提出を求められる書類です。浦安市で請求できるのは、浦安市に本籍がある方です。</p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={`${th} min-w-[100px]`}>請求方法</th><th className={th}>費用（1通）</th><th className={th}>条件・日数</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={KOSEKI_URL} {...ext}>窓口</a></td><td className={td}>350円</td><td className={td}>本人、または本人の委任状を持参した代理人。同じ戸籍の家族でも委任状が必要</td></tr>
                  <tr className={tr}><td className={td}><a href={ONLINE_URL} {...ext}>オンライン</a></td><td className={td}>350円＋郵便料金（50グラムまで110円）</td><td className={td}>本人のみ。署名用電子証明書が搭載されたマイナンバーカードで申請し、クレジットカードかコード決済で支払い。住民登録地へ郵送</td></tr>
                  <tr className={tr}><td className={td}><a href={MAIL_URL} {...ext}>郵送</a></td><td className={td}>350円（定額小為替）</td><td className={td}>申請書、本人確認書類のコピー、返信用封筒を市民課 証明係へ送付。投かんから約10日前後</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              入会時にそろえる書類と手続きの順番は、<Link href="/knowledge/flow/" className="underline">結婚相談所の流れ</Link>で説明しています。
            </p>
            <p className={src}>出典：浦安市<a href={KOSEKI_URL} {...ext}>「戸籍関係の証明書」（令和8年2月3日更新）</a>・<a href={ONLINE_URL} {...ext}>「オンライン申請サービス」（令和7年9月1日更新）</a>・<a href={MAIL_URL} {...ext}>「郵便による各種証明書の請求」（令和7年12月2日更新）</a>（いずれも2026年12月23日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>浦安市の未婚率：25〜39歳の未婚者は県内で唯一、女性が男性を上回ります</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>市の未婚男性</th><th className={th}>市の未婚女性</th><th className={th}>女性1人に対する男性</th><th className={th}>男性の未婚率<br />市／県／全国</th><th className={th}>女性の未婚率<br />市／県／全国</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.cM)}人</td><td className={td}>{num(c.cF)}人</td><td className={td}>約{(c.cM / c.cF).toFixed(2)}人</td><td className={td}>{c.rM}／{c.kM}／{c.jM}</td><td className={td}>{c.rF}／{c.kF}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              浦安市の女性の未婚率は、25〜49歳のすべての年代で千葉県と全国を上回っています。30〜34歳の女性は54.2%で、県の40.5%より13.7ポイント高く、県内の市では最も高い値です。男性の未婚率は39歳までは県と全国を上回りますが、40代では下回ります。
            </p>
            <h3 className={h3}>25〜39歳の未婚者数を近隣と比べた結果</h3>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>未婚男性</th><th className={th}>未婚女性</th><th className={th}>女性1人に対する男性</th></tr></thead>
                <tbody>
                  {neighbors.map((n) => (
                    <tr key={n.name} className={tr}><td className={td}>{n.name}</td><td className={td}>{num(n.m)}人</td><td className={td}>{num(n.f)}人</td><td className={td}>約{(n.m / n.f).toFixed(2)}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              千葉県内の54市町村と千葉市の6区を合わせた60地域のうち、25〜39歳の未婚女性が未婚男性より多いのは浦安市だけでした。市川市・船橋市・江戸川区はいずれも男性の方が多く、女性1人に対して約1.27〜1.30人です。浦安市に住む女性は、お相手の居住地を隣接する市区まで広げると、同年代の未婚男性の対象が増えます。
            </p>
            <p>
              この統計は2025年10月1日時点の未婚者の数で、結婚を希望しているかどうかや、一人暮らしかどうかは示していません。婚活をしている方の男女比とは異なります。全国の男女比は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で説明しています。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和7年国勢調査」不詳補完値 第4-3表（e-Stat）</a>（2026年12月23日確認）。国籍総数の値です。未婚率・男女比・県内の比較は当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>浦安市の婚姻件数：2025年は904件で4年続けて増加</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>浦安市の婚姻</th><th className={th}>浦安市の離婚</th><th className={th}>市川市の婚姻</th><th className={th}>船橋市の婚姻</th><th className={th}>千葉県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.ichikawa)}件</td><td className={td}>{num(t.funabashi)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              浦安市の婚姻件数は2021年の760件を底に毎年増え、2025年は{num(last.city)}件と前年の{num(prev.city)}件から約3.3%増加しました。2019年と比べると約{drop(first.city, last.city)}%の減少にとどまり、千葉県全体（約{drop(first.pref, last.pref)}%減）、船橋市（約{drop(first.funabashi, last.funabashi)}%減）、市川市（約{drop(first.ichikawa, last.ichikawa)}%減）より減少幅が小さくなっています。件数は人口や転出入の影響も受けるため、この統計だけで理由を断定することはできません。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表 千葉県（<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年。e-Stat、2026年12月23日確認）。増減率は当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>FUTURE LIFEの公式サイト</strong>：IBJにURLの掲載がないため、料金はIBJの掲載額のみで集計しています。</li>
              <li><strong>Everfullの活動サポート料の支払時期と回数、ハーツマリッジ 東京ベイの更新料が発生する時期</strong>：公式の料金ページに説明がありません。更新料は1年総額に含めていません。</li>
              <li><strong>入会金無料キャンペーンの適用</strong>：Lala Well-beingの公式サイトに「6月1日〜7月31日」、ハーツマリッジ 東京ベイの公式サイトに「12/24〜1/1」の表示がありますが、いずれも年の記載がないため、料金に反映していません。</li>
              <li><strong>市の婚活事業の終了時期と「浦安マッチング」の2020年以降の開催</strong>：市とホテルの公式資料、Web検索で確認しましたが、案内は見つかりませんでした。市の公式サイト内の検索機能は、当サイトの環境では応答がなく利用できませんでした。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：料金の集計には含めていません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/chiba/" className={pill}>千葉の結婚相談所</Link>
            <Link href="/knowledge/ichikawa/" className={pill}>市川市の結婚相談所</Link>
            <Link href="/knowledge/koto/" className={pill}>江東区の結婚相談所</Link>
            <Link href="/knowledge/chiba-station/" className={pill}>千葉駅周辺の結婚相談所</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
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

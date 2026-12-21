import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-22 確認）。
// ・べっぷ恋活2027（2027年2月11日 11時〜15時予定・男女各20名・参加条件・参加費3,000円・申込期間2026年12月7日〜2027年1月12日・抽選・本人確認証）：
//   別府市 konkatsu_support1.html（2026年12月7日追加）とチラシPDF（会場は「地獄蒸し会場」、詳細は参加者のみに通知）
// ・婚活サポートの予算1,000千円・年間2回開催予定・目的：別府市「令和8年度当初予算案説明資料（一般会計・特別会計）」p.52
// ・婚活サポート事業負担金の決算額（H30・R1・R6・R7 = 1,000,000円／R4・R5 = 400,000円／R2・R3 は記載なし）：別府市「市の決算」負担金補助及び交付金決算額調（各年度xlsx）
// ・結婚新生活支援・結婚祝金：市公式の「結婚・離婚」「給付・助成」「移住支援」「婚活サポート事業」、令和8年度当初予算案説明資料、市サイトを対象にしたWeb検索で案内を確認できず（本文に記載）
// ・移住支援金（受付終了）・移住応援給付金：別府市 sienkin_driver.html（2026年7月7日更新）・kyufukin.html（2026年4月6日更新）
// ・OITAえんむす部：公式トップ（男性932名・女性758名・交際271組・成婚296組、2026年12月22日現在）、よくある質問、会員向け費用補助（6市町に別府市なし）、
//   センター紹介、利用規約（令和6年8月16日改訂）、結婚おうえん団割引、写真館キャンペーン（7店とも大分市内）、イベント・セミナー（10件掲載・うち大分市内8件・別府市内0件）。停止の告知なし。
//   大分県「OITAえんむす部」ページ（2026年12月18日更新）にも停止の告知なし
// ・IBJ加盟相談所：www.ibjapan.com/area/oita/{beppu,oita,usa}/ の2+16+1=19件・46プラン。1年総額 = 入会時の支払い + 月会費×12 + 成婚料（税込）。
//   代表値は年齢・婚姻歴などの条件がないプランのうち最も低いもの。19件の中央値（10番目）= 462,000円。元の行：ibj_plans.csv・ibj_shop_summary.csv（scripts/ibjplans.py・shopsummary.py）
//   オフィスイワネは公式の入会金110,000円＋登録料11,000円を採用。HAPPlusは公式（150,000円・税の表記なし）とIBJ（160,000円・税込）が異なるため税込のIBJを採用
// ・婚姻・離婚件数：人口動態統計（確定数）中巻 総覧 第2表（44大分県）statInfId 2019=000031981500 / 2020=000032118523 / 2021=000032235764 / 2022=000040101517 / 2023=000040207110 / 2024=000040320372 / 2025=000040503636
// ・未婚率・未婚者数：令和2年国勢調査 人口等基本集計 第4-3表（statInfId=000032142476、国籍総数）。未婚 ÷（総数 − 不詳）。scripts/stats.py・rank.py → census.csv・vital.csv

const CITY = "https://www.city.beppu.oita.jp";
const EVENT_URL = `${CITY}/sisei/danjyokyoudousankaku/konkatsu_support1.html`;
const EVENT_FLYER = `${CITY}/doc/sisei/danjyokyoudousankaku/konkatsu/20270211.pdf`;
const KONKATSU_URL = `${CITY}/sisei/danjyokyoudousankaku/konkatsu_support.html`;
const BUDGET_PDF = `${CITY}/doc/sisei/zaisei/yosan/toushoyosan/r08/gaiyou/kaikei1.pdf`;
const KESSAN_URL = `${CITY}/sisei/zaisei/detail15.html`;
const LIFE_URL = `${CITY}/life_event/kekkon_rikon/`;
const KYUFU_URL = `${CITY}/seikatu/kenkou_iryou/kyuufu_jyosei/`;
const IJU_URL = `${CITY}/sisei/ijyuu/detail1.html`;
const SHIENKIN_URL = `${CITY}/sisei/ijyuu/sienkin_driver.html`;
const KYUFUKIN_URL = `${CITY}/sisei/ijyuu/kyufukin.html`;
const EN = "https://oita-enmusubu.com";
const PREF_URL = "https://www.pref.oita.jp/site/deai-kekkon-ouen/";
const IBJ = "https://www.ibjapan.com/area/oita";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503636";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981500";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// OITAえんむす部「イベント・セミナー」に掲載された、大分市内で2027年1月以降に開かれる催し
const events = [
  { id: "new_136", date: "1月10日（日）17時", name: "GOOD MEET（少人数の恋活）", who: "20代後半〜30代前半・県内在住または在勤・男女各10名", fee: "1,000円", limit: "1月5日" },
  { id: "new_133", date: "1月16日（土）13時30分", name: "はじめてのフラワー体験", who: "35歳〜40代・男女各15名", fee: "4,000円", limit: "1月8日" },
  { id: "new_139", date: "1月16日（土）13時30分", name: "企業婚", who: "25〜40歳・男性は指定4社の勤務者、女性は県内在住・在勤・男女各12名", fee: "2,000円", limit: "1月8日" },
  { id: "new_134", date: "1月23日（土）11時", name: "ガラムマサラづくりとスパイスカレーを楽しむ会", who: "30代・男女各15名", fee: "2,000円", limit: "1月18日" },
  { id: "new_127", date: "1月31日（日）14時", name: "大分銀行×結婚相談所アルシェ コラボ婚活パーティー", who: "27〜42歳位・男女各50名", fee: "5,000円", limit: "1月29日（先着順）" },
  { id: "new_138", date: "2月6日（土）14時30分", name: "ファーム男子とカフェ時間", who: "20代後半〜40代半ばの女性のみ募集・女性11名", fee: "2,000円", limit: "2月1日" },
];

// IBJ掲載の別府市・大分市・宇佐市の19件。代表プラン（冒頭の規則）
const shops = [
  { id: "10852", city: "別府市", name: "結婚相談所 チア", plan: "スタンダードプラン", ini: 110000, mo: 7700, se: 220000 },
  { id: "84860", city: "別府市", name: "結婚相談所ランプ", plan: "ライトプラン", ini: 110000, mo: 8800, se: 220000 },
  { id: "35004", city: "大分市", name: "Brides", plan: "ライトプラン", ini: 55000, mo: 8800, se: 198000 },
  { id: "85387", city: "大分市", name: "パパ森結婚相談所", plan: "かめさんコース", ini: 80000, mo: 9000, se: 200000 },
  { id: "60647", city: "大分市", name: "トゥエルブル", plan: "ライトプラン", ini: 77000, mo: 7700, se: 220000 },
  { id: "18639", city: "大分市", name: "愛活サロン Amour", plan: "サポートプラン", ini: 94600, mo: 8800, se: 198000 },
  { id: "91816", city: "大分市", name: "エージェントライフ福岡 サテライト大分店", plan: "ライトプラン", ini: 88000, mo: 8800, se: 220000 },
  { id: "88936", city: "大分市", name: "大分結婚相談所ユイナス", plan: "幸せ応援プラン", ini: 88000, mo: 11000, se: 198000 },
  { id: "41508", city: "大分市", name: "ブライダルサロン ウィズ", plan: "スタンダードプラン", ini: 107800, mo: 11000, se: 220000 },
  { id: "14725", city: "大分市", name: "楽々婚活。", plan: "スタンダードコース", ini: 110000, mo: 11000, se: 220000 },
  { id: "46891", city: "大分市", name: "ピュアリ", plan: "BONDOベーシック", ini: 110000, mo: 11000, se: 220000 },
  { id: "65074", city: "大分市", name: "heart結婚相談所", plan: "新規ご入会プラン", ini: 110000, mo: 11000, se: 220000 },
  { id: "37599", city: "大分市", name: "CheerfulCheer", plan: "スタートアップコース", ini: 143000, mo: 9900, se: 220000 },
  { id: "13559", city: "大分市", name: "縁結び 晴日", plan: "スタンダードプラン", ini: 130000, mo: 11000, se: 220000 },
  { id: "71415", city: "大分市", name: "HOP STEP えんむすび", plan: "スタンダードプラン", ini: 115500, mo: 14300, se: 220000 },
  { id: "06688", city: "大分市", name: "結婚相談所HAPPlus", plan: "ライトプラン", ini: 160000, mo: 11000, se: 220000 },
  { id: "81536", city: "大分市", name: "エリマリ相談所", plan: "スタンダード", ini: 165000, mo: 11000, se: 220000 },
  { id: "01363", city: "大分市", name: "ツヴァイ大分店", plan: "IBJプラン", ini: 129800, mo: 18700, se: 220000 },
  { id: "90514", city: "宇佐市", name: "オフィスイワネ", plan: "婚活プラン（初期費用は公式サイトの額）", ini: 121000, mo: 11000, se: 220000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（44大分県）
const trend = [
  { year: 2019, city: 491, divorce: 200, oita: 2389, nakatsu: 410, pref: 4954 },
  { year: 2020, city: 479, divorce: 185, oita: 2138, nakatsu: 345, pref: 4406 },
  { year: 2021, city: 391, divorce: 180, oita: 2088, nakatsu: 352, pref: 4118 },
  { year: 2022, city: 393, divorce: 168, oita: 2050, nakatsu: 332, pref: 4037 },
  { year: 2023, city: 366, divorce: 192, oita: 1921, nakatsu: 294, pref: 3689 },
  { year: 2024, city: 345, divorce: 182, oita: 1883, nakatsu: 297, pref: 3608 },
  { year: 2025, city: 390, divorce: 168, oita: 1979, nakatsu: 310, pref: 3742 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は別府市の未婚者数、率は配偶関係不詳を除いて算出（市／県／全国）
const census = [
  { age: "25〜29歳", cM: 1360, cF: 1308, rM: "69.0%", rF: "62.5%", kM: "68.8%", kF: "57.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 1013, cF: 932, rM: "47.7%", rF: "39.5%", kM: "45.5%", kF: "33.2%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 942, cF: 762, rM: "37.3%", rF: "28.0%", kM: "34.9%", kF: "23.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 988, cF: 816, rM: "32.6%", rF: "24.6%", kM: "29.0%", kF: "20.5%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 960, cF: 901, rM: "28.0%", rF: "23.8%", kM: "25.9%", kF: "18.1%", jM: "27.2%", jF: "17.6%" },
];

// 同表の25〜39歳の未婚者数（国籍総数）
const ratios = [
  { area: "別府市", m: 3315, f: 3002 },
  { area: "大分市", m: 16184, f: 13172 },
  { area: "日出町", m: 870, f: 670 },
  { area: "由布市", m: 1099, f: 819 },
  { area: "宇佐市", m: 1723, f: 1177 },
  { area: "大分県", m: 36428, f: 27378 },
  { area: "全国", m: 4647708, f: 3614128 },
];

export const metadata: Metadata = {
  title: "別府の婚活｜市の婚活イベントは3,000円、県のえんむす部は1万円・2年有効、相談所19件の1年総額は中央値462,000円",
  description:
    "別府市主催の婚活イベント（2027年2月11日・参加費3,000円）の条件と申込期限、県のOITAえんむす部の費用、別府・大分・宇佐の相談所19件の料金、婚姻件数と未婚者の男女比を公式情報で掲載しています。",
  alternates: { canonical: "/knowledge/beppu/" },
};

const faqs = [
  {
    q: "別府市が主催する婚活イベントはありますか？",
    a: "あります。2026年12月22日時点で、2027年2月11日（木・祝）の「べっぷ恋活2027 地獄で蒸してバレンタインパーティー」の参加者を募集しています。対象は20代〜40代の独身の方、定員は男女各20名、参加費は3,000円です。申込期間は2027年1月12日（火）までで、応募者多数の場合は抽選になります。",
  },
  {
    q: "別府市外に住んでいても、市の婚活イベントに申し込めますか？",
    a: "市内に住所がない方でも、別府市内に勤務している方と、今後別府に居住する意思のある方は申し込めます。市内在住・市内勤務・居住の意思のうち、いずれか1つを満たすことが条件です（2026年12月22日確認）。",
  },
  {
    q: "OITAえんむす部に入会する場合、別府市から登録料の助成を受けられますか？",
    a: "センターの「会員向け費用補助のご案内」に掲載されている補助の対象は、中津市・豊後高田市・津久見市・由布市・玖珠町・九重町の6市町で、別府市は含まれていません。別府市にお住まいの方は、入会登録料10,000円（2年間有効）が自己負担になります。月会費・紹介料・成婚料はかかりません。",
  },
  {
    q: "別府市内で面談できる結婚相談所はありますか？",
    a: "IBJの公式サイトに掲載されている別府市の加盟相談所は、結婚相談所チア（トキハ別府店）と結婚相談所ランプ（駅前町近辺）の2件です。大分市の相談所では、HAPPlusが別府駅での面談に対応し、Bridesが別府市への出張費を無料としています（2026年12月22日確認）。",
  },
  {
    q: "別府市に新婚世帯への補助や結婚祝金はありますか？",
    a: "2026年12月22日時点で、別府市の公式サイトに、結婚新生活支援事業（新居の費用などの補助）や結婚祝金の案内は確認できませんでした。令和8年度の当初予算案説明資料にも、該当する事業の記載は見つかりませんでした。最新の状況は別府市役所（代表 0977-21-1111）へご確認ください。",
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
  headline: "別府市の婚活の場と費用：市の婚活イベント、県のOITAえんむす部、別府・大分・宇佐の結婚相談所19件の料金",
  description:
    "別府市主催の婚活イベント、OITAえんむす部の費用と稼働状況、別府市・大分市・宇佐市のIBJ加盟相談所19件の料金の集計、婚姻件数と未婚者の男女比を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/beppu/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "別府市の婚活", item: "https://mu-su-bi-ba.com/knowledge/beppu/" },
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
const drop = (a: number, b: number) => (((a - b) / a) * 100).toFixed(1);
const per100 = (m: number, f: number) => Math.round((m / f) * 100);

export default function KnowledgeBeppu() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const median = totals[(totals.length - 1) / 2];
  const below = totals.filter((t) => t < 399200).length;
  const first = trend[0];
  const prev = trend[trend.length - 2];
  const last = trend[trend.length - 1];
  const rise = (a: number, b: number) => (((b - a) / a) * 100).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "別府市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          別府市の婚活の場と費用：市の婚活イベント、県のOITAえんむす部、別府・大分・宇佐の結婚相談所19件の料金
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月22日（日程・制度・料金は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />費用を抑える場合は市の婚活イベント（3,000円）と県の「OITAえんむす部」（2年間10,000円）が選択肢です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>別府市は<strong>2027年2月11日（木・祝）</strong>に、地獄蒸しを体験する婚活イベントを開きます。20代〜40代の男女各20名、参加費3,000円で、申込期限は<strong>2027年1月12日（火）</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の「OITAえんむす部」は、2026年12月22日時点で停止の告知がなく、登録者は<strong>1,690名</strong>です。入会登録料は10,000円（2年間有効）で、<strong>別府市の助成は確認できませんでした</strong>。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ加盟の相談所は市内2件、隣接する大分市・宇佐市を含めて19件で、成婚料込みの<strong>1年総額の中央値は{num(median)}円</strong>（{num(totals[0])}円〜{num(totals[totals.length - 1])}円）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>別府市の25〜39歳の未婚者は、女性100人に対して男性が約{per100(3315, 3002)}人で、<strong>県内18市町村のなかで男女の偏りが最も小さい市</strong>です（2020年・当サイト算出）。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>別府市にお住まいの方が利用できる婚活の場</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>婚活の場</th><th className={th}>費用</th><th className={th}>対象</th><th className={th}>次に利用できる時期（2026年12月22日時点）</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={EVENT_URL} {...ext}>別府市の婚活イベント「べっぷ恋活2027」</a></td><td className={td}>3,000円</td><td className={td}>20代〜40代の独身の方（市内在住・市内勤務・別府に居住する意思のいずれか）</td><td className={td}>2027年2月11日（申込は1月12日まで）</td></tr>
                  <tr className={tr}><td className={td}><a href={`${EN}/`} {...ext}>OITAえんむす部 出会いサポートセンター</a>（大分県）</td><td className={td}>入会登録料10,000円（2年間有効）</td><td className={td}>20歳以上で概ね40代までの独身の方</td><td className={td}>随時（面談は予約制。センターは火・水曜定休）</td></tr>
                  <tr className={tr}><td className={td}><a href={`${EN}/event/`} {...ext}>県のサイトに掲載された大分市内の婚活イベント</a></td><td className={td}>1,000〜5,000円</td><td className={td}>催しごとに異なる</td><td className={td}>2027年1月10日から2月6日までに6件</td></tr>
                  <tr className={tr}><td className={td}>別府市・大分市・宇佐市のIBJ加盟相談所（19件）</td><td className={td}>1年総額の中央値{num(median)}円</td><td className={td}>各相談所の入会条件による</td><td className={td}>随時</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページと、下記の各節に記載した出典（いずれも2026年12月22日確認）。相談所の総額は当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>別府市の婚活イベント「べっぷ恋活2027」の参加条件と申込期限</h2>
          <div className={body}>
            <p>
              別府市は「婚活サポート事業」として、独身の方が出会うイベントを開いています。現在募集しているのは「べっぷ恋活2027 地獄で蒸してバレンタインパーティー」で、温泉の蒸気で食材を蒸す別府の「地獄蒸し」を参加者どうしで体験し、待ち時間や食事の間に会話をする内容です。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>開催日時</td><td className={td}>2027年2月11日（木・祝）11時〜15時（予定）</td></tr>
                  <tr className={tr}><td className={td}>会場</td><td className={td}>地獄蒸し会場（場所の詳細は参加者のみに案内）</td></tr>
                  <tr className={tr}><td className={td}>定員</td><td className={td}>男女各20名。応募者多数の場合は抽選</td></tr>
                  <tr className={tr}><td className={td}>参加条件</td><td className={td}>20代〜40代の独身の方で、「別府市内に住所を有する」「別府市内に勤務している」「今後別府に居住する意思がある」のいずれかを満たすこと</td></tr>
                  <tr className={tr}><td className={td}>参加費</td><td className={td}>3,000円（当日の受付で支払い）</td></tr>
                  <tr className={tr}><td className={td}>申込期間</td><td className={td}>2026年12月7日（月）〜2027年1月12日（火）。市の案内ページにある申込フォームから</td></tr>
                  <tr className={tr}><td className={td}>当日の持ち物</td><td className={td}>運転免許証・マイナンバーカードなどの本人確認証</td></tr>
                  <tr className={tr}><td className={td}>問い合わせ</td><td className={td}>別府市婚活サポート事業実行委員会事務局（別府市男女共同参画センター内）0977-21-8289。平日8時30分〜17時</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              参加条件に「今後別府に居住する意思のある方」が含まれるため、市外にお住まいで結婚後に別府での生活を考えている方も申し込めます。会場は事前に公表されていないので、交通手段は参加決定後の案内を確認してからご検討ください。
            </p>
            <h3 className={h3}>市の予算は年間100万円、開催予定は年2回</h3>
            <p>
              令和8年度の当初予算案説明資料では、婚活サポートの経費は100万円で、事業内容は「年間2回開催予定の婚活イベントの経費を負担」とされています。決算資料で市の負担金を確認すると、令和4年度と令和5年度は各40万円、令和6年度と令和7年度は各100万円でした。令和2年度と令和3年度の資料には、この負担金の記載がありません。
            </p>
            <p className={src}>出典：<a href={EVENT_URL} {...ext}>別府市「べっぷ恋活2027 地獄で蒸してバレンタインパーティー」（2026年12月7日追加）</a>、<a href={EVENT_FLYER} {...ext}>同チラシ（PDF）</a>、<a href={KONKATSU_URL} {...ext}>別府市「婚活サポート事業」（2026年12月7日更新）</a>、<a href={BUDGET_PDF} {...ext}>別府市「令和8年度当初予算案説明資料（一般会計・特別会計）」52ページ（PDF）</a>、<a href={KESSAN_URL} {...ext}>別府市「市の決算」の負担金補助及び交付金決算額調（令和2〜7年度）</a>（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>県の「OITAえんむす部」を別府市民が利用する場合</h2>
          <div className={body}>
            <p>
              2026年12月は、不正アクセスへの予防措置などで結婚支援システムを停止している県があり、九州では<Link href="/knowledge/kumamoto/" className={inner}>熊本</Link>・<Link href="/knowledge/miyazaki/" className={inner}>宮崎</Link>・<Link href="/knowledge/kagoshima/" className={inner}>鹿児島</Link>のセンターが停止を発表しています（当サイトで12月17〜20日に確認）。大分県のOITAえんむす部は、12月22日時点で公式サイトにも大分県のページ（12月18日更新）にも停止の告知がなく、入会申込のページも表示されました。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>入会登録料</td><td className={td}>10,000円（2年間有効）。更新料も10,000円。月会費・紹介料・成婚料はなし</td></tr>
                  <tr className={tr}><td className={td}>別府市民への助成</td><td className={td}>センターの補助一覧（6市町）に別府市の掲載なし</td></tr>
                  <tr className={tr}><td className={td}>割引</td><td className={td}>県の「結婚おうえん団」に登録した企業・団体の従業員は1,000円割引</td></tr>
                  <tr className={tr}><td className={td}>登録者数</td><td className={td}>男性932名・女性758名（計1,690名）。交際中271組、成婚は累計296組（2026年12月22日現在）</td></tr>
                  <tr className={tr}><td className={td}>お相手探し</td><td className={td}>自分からの申込みは月3人まで。AIによる紹介は月4人まで</td></tr>
                  <tr className={tr}><td className={td}>窓口</td><td className={td}>大分市高砂町2番50号 OASISひろば21（3階）。月・木・金・土曜は13時〜20時、日曜・祝日は11時〜18時、火・水曜は定休日</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className={h3}>隣の由布市は10,000円を補助、別府市は対象外</h3>
            <p>
              登録料の補助がある6市町は、中津市（7,000円）と、豊後高田市・津久見市・由布市・玖珠町・九重町（各10,000円）です。別府市に隣接する由布市にお住まいの方は補助の対象になりますが、別府市にお住まいの方の負担は10,000円で、1年あたり5,000円になります（当サイト計算）。
            </p>
            <h3 className={h3}>別府から利用する際の確認事項</h3>
            <p>
              センターの窓口は大分市の1か所です。Zoomを問題なく操作できるなどの条件を満たせば入会面談はオンラインで受けられ、お見合いもオンラインを選べます。入会面談後に受け取れる写真館の無料撮影クーポンは、協力店7店がいずれも大分市内のため、撮影時は大分市への移動が必要です。必要書類や交際のルールは、<Link href="/knowledge/oita/" className={inner}>大分県「OITAえんむす部」の料金と入会条件</Link>で説明しています。
            </p>
            <p className={src}>出典：OITAえんむす部 出会いサポートセンター<a href={`${EN}/`} {...ext}>公式トップページ</a>・<a href={`${EN}/question/`} {...ext}>「よくある質問」</a>・<a href={`${EN}/subsidy/`} {...ext}>「会員向け費用補助のご案内」</a>・<a href={`${EN}/beginner/discount/`} {...ext}>「結婚おうえん団割引制度」</a>・<a href={`${EN}/terms/`} {...ext}>「利用規約」</a>・<a href={`${EN}/center/`} {...ext}>「センター紹介」</a>・<a href={`${EN}/photo/`} {...ext}>「新規入会応援キャンペーン」</a>、<a href={PREF_URL} {...ext}>大分県「おおいた出会い応援プロジェクト『OITAえんむす部』のページ」（2026年12月18日更新）</a>（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>大分市内で開かれる婚活イベント（2027年1月〜2月）</h2>
          <div className={body}>
            <p>
              OITAえんむす部の「イベント・セミナー」には、2026年12月22日時点で企業・団体や市町が開く10件の催しが載っています。会場は大分市が8件、豊後大野市と豊後高田市が各1件で、別府市内の催しはありません。このうち、大分市内で2027年1月以降に開かれる6件は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>開催日</th><th className={th}>催し</th><th className={th}>対象・定員</th><th className={th}>参加費</th><th className={th}>申込期限</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.id} className={tr}><td className={td}>{e.date}</td><td className={td}><a href={`${EN}/event/detail?id=${e.id}`} {...ext}>{e.name}</a></td><td className={td}>{e.who}</td><td className={td}>{e.fee}</td><td className={td}>{e.limit}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              30代の方は1月23日の回、35歳以上の方は1月16日のフラワー体験が主な対象です。参加費は1,000円から5,000円まで差があり、当選後や期日後のキャンセルで参加費と同額のキャンセル料がかかる催しもあります。残席の数は公表されていないため、申込みの前に各案内をご確認ください。豊後高田市で1月24日に開かれる催しは、<Link href="/knowledge/bungotakada/" className={inner}>豊後高田市の婚活支援</Link>で紹介しています。
            </p>
            <p className={src}>出典：<a href={`${EN}/event/`} {...ext}>OITAえんむす部 出会いサポートセンター「イベント・セミナー」</a>と各催しの詳細ページ（2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>別府市・大分市・宇佐市の結婚相談所19件の料金</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトに掲載されている別府市の加盟相談所は、2026年12月22日時点で2件です。比較のため、隣接する大分市（16件）と宇佐市（1件）を加えた{shops.length}件・46プランの料金を集計しました。1年総額は「入会時の支払い＋月会費×12か月＋成婚料」で、年齢や婚姻歴などの条件がないプランのうち最も低いものを代表値としています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className={headRow}><th className={th}>市</th><th className={th}>相談所</th><th className={th}>プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={td}>{s.city}</td><td className={td}><a href={`${IBJ}/${s.id}/`} {...ext}>{s.name}</a></td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{num(total(s))}円</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>※お見合い料は総額に含みません（1回あたりトゥエルブル7,700円、heart結婚相談所3,300円、オフィスイワネ5,000円。ほかは無料または記載なし）。heart結婚相談所には、初期費用とは別の欄にシステム登録料22,000円と写真撮影費22,000円の記載があり、表には含めていません。</p>
            <p>
              19件の中央値は{num(median)}円で、当サイトが料金を確認した24社のうち3項目をすべて公表している22社の中央値399,200円（範囲125,400円〜807,400円、<Link href="/knowledge/cost/" className={inner}>結婚相談所の料金</Link>）より62,800円高く、399,200円を下回るのは{below}件です。別府市内の2件は422,400円と435,600円で、いずれも19件の中央値より低い額です。
            </p>
            <h3 className={h3}>別府市内の2件の比較</h3>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>項目</th><th className={th}>結婚相談所 チア</th><th className={th}>結婚相談所ランプ</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>場所</td><td className={td}>北浜2-9-1 トキハ別府店西館3階</td><td className={td}>駅前町近辺</td></tr>
                  <tr className={tr}><td className={td}>営業時間・定休日</td><td className={td}>10時〜19時・火曜と水曜</td><td className={td}>8時〜20時・年中無休</td></tr>
                  <tr className={tr}><td className={td}>最も低い月会費（条件なし）</td><td className={td}>7,700円（スタンダード）</td><td className={td}>8,800円（ライト）</td></tr>
                  <tr className={tr}><td className={td}>お見合いの申込み</td><td className={td}>月50件</td><td className={td}>ライトは月10回、スタンダードとプレミアムは月30回</td></tr>
                  <tr className={tr}><td className={td}>成婚に至らず1年で退会した場合の支払い</td><td className={td}>202,400円</td><td className={td}>215,600円</td></tr>
                  <tr className={tr}><td className={td}>条件つきのプラン</td><td className={td}>看護師・介護職、20代向けは初期費用55,000円（1年総額367,400円）</td><td className={td}>記載なし</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              チアには1か月のお試し入会コースもあり、公式サイトでは初期費用無料、月会費7,700円、お見合いを行う場合のみ5,500円と案内されています。お見合いが成立した時点で正式な入会となり、初期費用などが発生します。
            </p>
            <h3 className={h3}>大分市の相談所で別府での面談に対応するところ</h3>
            <p>
              HAPPlusは公式サイトで「大分駅、別府駅で面談可」と案内しています。Bridesは店舗を持たない出張型で、出張費は大分市と別府市が無料です。Bridesのライトプランは1年総額358,600円で、19件のうち最も低い額です。大分市の16件のうち14件は、IBJのページで出張面談とオンライン面談の両方に対応と記載されているため、別府での面談場所や出張費は申込み前にご確認ください。
            </p>
            <h3 className={h3}>各相談所の公式サイトとの照合</h3>
            <p>
              公式サイトで料金を確認できた18件のうち、代表プランの額がIBJの掲載と一致したのは16件です。違いがあった点は次のとおりです。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>オフィスイワネ</strong>：公式サイトは入会金110,000円と登録料11,000円の両方を挙げています。上の表では合計の121,000円を採用しました。</li>
              <li><strong>HAPPlus</strong>：ライトプランの初期費用は、公式サイトの内訳の合計が150,000円、IBJの掲載が160,000円です。公式サイトに税込・税別の表記がないため、税込と明記されたIBJの額を採用しました。</li>
              <li><strong>チア</strong>：プレミアムプランの月会費は公式サイトが14,300円、IBJが15,400円です。代表値のスタンダードプランは一致しています。</li>
              <li><strong>Amour・ツヴァイ・パパ森</strong>：公式サイトにはIBJに掲載のないプランもあります。Amourのライトプラン（契約に条件あり）は1年総額319,000円、ツヴァイの紹介プランは成婚料0円で310,200円です。パパ森の初期費用20,000円のプランは45日間の試用のため、集計に含めていません。</li>
            </ul>
            <p className={src}>出典：IBJ公式サイトの<a href={`${IBJ}/beppu/`} {...ext}>別府市</a>・<a href={`${IBJ}/oita/`} {...ext}>大分市</a>・<a href={`${IBJ}/usa/`} {...ext}>宇佐市</a>の一覧と各相談所ページ、公式サイト（<a href="https://cheer-bridal.com/plan/" {...ext}>チア</a>・<a href="https://lamp-story.jp/plan/" {...ext}>ランプ</a>・<a href="https://brides87.com/" {...ext}>Brides</a>・<a href="https://www.papamori.jp/plan" {...ext}>パパ森</a>・<a href="https://twelble.com/plan/" {...ext}>トゥエルブル</a>・<a href="http://www.amour-oita.jp/plan" {...ext}>Amour</a>・<a href="https://yuinasu.shiiimo.com/" {...ext}>ユイナス</a>・<a href="https://bridal-with.com/price" {...ext}>ウィズ</a>・<a href="https://rakuraku-konkatsu.com/service" {...ext}>楽々婚活。</a>・<a href="https://fastnadia.com/" {...ext}>CheerfulCheer</a>・<a href="https://enmusubi-haruhi.jp/plan" {...ext}>縁結び 晴日</a>・<a href="https://www.hop-step.jp/plan" {...ext}>HOP STEP</a>・<a href="https://www.happlus.jp/plan" {...ext}>HAPPlus</a>・<a href="https://erimari-konkatsu.com/service-price" {...ext}>エリマリ</a>・<a href="https://puribond-wedding.com/service-price" {...ext}>ピュアリ</a>・<a href="https://www.agent-life-fukuoka.jp/17860837339978" {...ext}>エージェントライフ福岡</a>・<a href="https://www.zwei.com/price/" {...ext}>ツヴァイ</a>・<a href="https://www.officeiwane.com/plan" {...ext}>オフィスイワネ</a>）（いずれも2026年12月22日確認）。金額は税込です。IBJの掲載ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>結婚後の支援：結婚新生活支援と祝金の案内は確認できませんでした</h2>
          <div className={body}>
            <p>
              新婚世帯の住居費や引越費用を補助する結婚新生活支援事業と、結婚祝金について、当サイトでは2026年12月22日時点で別府市の案内を確認できませんでした。市公式サイトの「結婚・離婚」「給付・助成」「移住支援」の各ページと、令和8年度の当初予算案説明資料を確認しています。
            </p>
            <p>
              結婚を機に県外から転入する方には、結婚を要件としない移住者向けの制度があります。ただし、移住支援金（単身40万円・2人以上の世帯60万円）は予算の上限に達し、令和8年度の受付を終了しています。移住応援給付金（1世帯10万円。12歳以下の子どもを養育している場合は30万円）は、転入から1年以内で、市内でバス・タクシー運転手や介護職員等として働く方、またはアーティスト・クリエイターとして活動する方が対象です。毎年2月1日から3月31日までは申請できません。
            </p>
            <p className={src}>出典：別府市<a href={LIFE_URL} {...ext}>「結婚・離婚」</a>・<a href={KYUFU_URL} {...ext}>「給付・助成」</a>・<a href={IJU_URL} {...ext}>「別府市移住支援」（2026年6月11日更新）</a>・<a href={SHIENKIN_URL} {...ext}>「別府市移住支援金交付制度」（2026年7月7日更新）</a>・<a href={KYUFUKIN_URL} {...ext}>「別府市移住応援給付金交付制度」（2026年4月6日更新）</a>・<a href={BUDGET_PDF} {...ext}>「令和8年度当初予算案説明資料」（PDF）</a>（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>別府市の婚姻件数の推移（2019〜2025年）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>年</th><th className={th}>別府市の婚姻</th><th className={th}>別府市の離婚</th><th className={th}>大分市の婚姻</th><th className={th}>中津市の婚姻</th><th className={th}>大分県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.oita)}件</td><td className={td}>{num(t.nakatsu)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              別府市の2025年の婚姻件数は{num(last.city)}件で、前年の{num(prev.city)}件から{last.city - prev.city}件（約{rise(prev.city, last.city)}%）増えました。大分県全体の約{rise(prev.pref, last.pref)}%増、大分市の約{rise(prev.oita, last.oita)}%増を上回る伸びです。一方、2019年の{num(first.city)}件と比べると約{drop(first.city, last.city)}%少なく、減少率は県全体（約{drop(first.pref, last.pref)}%）より小さく、大分市（約{drop(first.oita, last.oita)}%）より大きい水準です。件数は7年とも、大分市に次いで県内で2番目でした。
            </p>
            <p>
              婚姻件数は届出の件数で、人口や転出入の影響も受けます。2025年の増加が続くかどうかや、増加の理由は、この統計だけでは判断できません。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（44大分県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月22日確認）。増減率・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>別府市の未婚者の男女比と年代別の未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>地域（25〜39歳）</th><th className={th}>未婚の男性</th><th className={th}>未婚の女性</th><th className={th}>女性100人に対する男性</th></tr></thead>
                <tbody>
                  {ratios.map((r) => (
                    <tr key={r.area} className={tr}><td className={td}>{r.area}</td><td className={td}>{num(r.m)}人</td><td className={td}>{num(r.f)}人</td><td className={td}>約{per100(r.m, r.f)}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              別府市の25〜39歳の未婚者は男性3,315人、女性3,002人です。女性100人に対する男性の人数を県内18市町村で計算すると、別府市が最も少なく、大分市が続きます。未婚男性1人に対する同年代の未婚女性の割合は、県内で最も高い市ということになります。
            </p>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>年齢</th><th className={th}>市の未婚男性</th><th className={th}>市の未婚女性</th><th className={th}>女性100人に対する男性</th><th className={th}>男性の未婚率<br />市／県／全国</th><th className={th}>女性の未婚率<br />市／県／全国</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.cM)}人</td><td className={td}>{num(c.cF)}人</td><td className={td}>約{per100(c.cM, c.cF)}人</td><td className={td}>{c.rM}／{c.kM}／{c.jM}</td><td className={td}>{c.rF}／{c.kF}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              別府市の女性の未婚率は、25〜49歳のすべての年代で県と全国を上回ります。全国との差は年代が上がるほど広がり、35〜39歳は28.0%で4.4ポイント、45〜49歳は23.8%で6.2ポイント高い水準です。男性は30〜49歳で県と全国を上回っています。35〜44歳では女性100人に対して男性が約120人となり、男性の割合がほかの年代より高くなります。
            </p>
            <p>
              男女の偏りが小さい別府市では、市の婚活イベントのように市内で出会う方法も候補になります。年齢や条件に合うお相手を広く探したい場合は、県全体の会員から探すOITAえんむす部や、全国の会員を紹介する相談所を組み合わせる方法があります。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月22日確認）。2020年10月1日時点の集計で、外国籍の方を含みます（日本人のみの場合、25〜39歳は女性100人に対して男性約109人）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。結婚を希望しているかどうかは含まれないため、実際に婚活をしている方の人数とは異なります。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>市の婚活イベントの過去の応募者数・カップル成立数</strong>：市の案内ページと予算・決算の資料に掲載がありません。令和8年度に予定された2回のうち、「べっぷ恋活2027」以外の回の開催状況も確認できませんでした。</li>
              <li><strong>OITAえんむす部の別府市内の会員数と年代別の人数</strong>：公式サイトに掲載があるのは、県全体の男女別の登録者数のみです。</li>
              <li><strong>別府市で開かれるOITAえんむす部の出張登録会</strong>：2026年12月22日時点の公式サイトのお知らせとイベント一覧に、予定の掲載はありませんでした。</li>
              <li><strong>heart結婚相談所の公式サイトの料金</strong>：IBJに掲載された公式サイトに接続できなかったため、IBJの掲載料金で集計しています。初期費用110,000円にシステム登録料22,000円が含まれるかどうかも確認できませんでした。加算した場合も、19件の中央値は462,000円で変わりません。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所・独立系の相談所</strong>：件数と料金は集計していません。由布市と日出町は、IBJの大分県のページに市町村別のページがありません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/oita/" className={pill}>大分県の結婚支援（OITAえんむす部）</Link>
            <Link href="/knowledge/nakatsu/" className={pill}>中津市の婚活支援</Link>
            <Link href="/knowledge/bungotakada/" className={pill}>豊後高田市の婚活支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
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

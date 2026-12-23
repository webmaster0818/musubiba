import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-02 確認）。
// ・伊万里市「婚活♡恋活」の掲載内容（協議会の愛称・令和8年度の婚活イベント情報・オンライン登録・愛称募集・婚活♡恋活してみませんか？・さが出会いサポートセンターの会員登録料補助・結婚新生活支援）、担当課（暮らしづくり課・0955-23-2937）：伊万里市「婚活♡恋活」
// ・婚活登録の対象者（市内在住または市内の事業所に勤務する20歳以上の未婚の方。結婚後に市内に住む意思のある方を含む）、登録に必要なもの（申込書兼同意書・写真・顔写真付き本人確認書類・独身証明書または戸籍抄本）、登録しなくてもイベントに参加できること、令和7年度からの恋活イベント、受付時間と第1・第3土曜日の受付、電話0955-23-2950：伊万里市「婚活♡恋活してみませんか？」（2025年5月15日更新）
// ・オンライン登録（仮登録フォーム→メール→web面談と書類確認で正式登録・24時間受付・deai@city.imari.lg.jp）：同「婚活事業のオンライン登録がはじまりました！」（2026年4月30日更新）
// ・第1・3土曜日の婚活相談（事前予約制・前日17時まで・市役所1階 市民相談室・土曜のみの電話080-1774-4172）：同「第1・3土曜婚活相談は事前予約制です」（2024年6月20日更新）
// ・結婚支援相談員による無料のアドバイス（受付 月〜金 9時30分〜17時15分・1階暮らしづくり課 男女協働・婚活応援係）：同「婚活の《アドバイス》を受けてみませんか？（無料）」（2024年7月30日更新）
// ・登録者数（平成22年度からの総数1,641人・男性832人・女性774人）、成婚者数379人（登録者同士67組・134人）、実登録者数315人（男性202人・女性113人、令和8年3月31日現在）：同「登録・成婚の状況」（2026年4月1日更新）
// ・伊万里市婚活応援推進協議会の目的・事業、愛称募集（令和8年4月1日〜4月30日）：同「伊万里市婚活応援推進協議会の愛称を募集します！」（2026年3月31日更新）。愛称 i-marriage（イ♡マリッジ）の決定（応募総数1,015件・令和8年7月8日の総会で決定）：同「伊万里市婚活応援推進協議会の愛称は『i-marriage（イ♡マリッジ）』に決定！」（2026年7月23日更新）
// ・令和8年度の婚活イベント6件（日時・場所・参加対象・募集人数・参加費・申込締切）：同「令和8年度の婚活イベント情報」と各月のイベントページ（2026年6月2日〜12月1日更新）
// ・伊万里市結婚新生活支援事業補助金（対象の婚姻期間・要件1〜8・対象経費・上限60万円／30万円・申請期間・事前相談・問合せ）：同「伊万里ではじめる新婚生活、伊万里市が応援します」（2026年8月12日更新）
// ・さが出会いサポートセンターの会員登録料補助（令和7年度から・市の婚活推進事業の登録者・上限5,000円・令和8年4月1日〜令和9年3月31日の登録分・窓口）：同「さが出会いサポートセンターの会員登録料を補助します。」（2026年7月1日更新）。センターの詳細は /knowledge/saga/ で整理済み
// ・さが出会いサポートセンターのサテライト会場（鳥栖・唐津、伊万里市内の会場なし。唐津は2026年12月13日・2027年1月10日）：さが出会いサポートセンター「サテライト会場のご案内」
// ・2019〜2024年の婚姻件数・離婚件数（伊万里市・佐賀県）、2024年の婚姻件数（唐津市・武雄市・有田町・佐賀市）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（41佐賀県）（e-Stat・各年）。増減率・1か月あたりの件数は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（伊万里市・佐賀県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBに佐賀県の相談所データはなく、/agency/ へのリンクは掲載しない
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.imari.lg.jp";
const CITY_KONKATSU_URL = `${CITY}/2659.htm`;
const CITY_TOUROKU_URL = `${CITY}/5830.htm`;
const CITY_ONLINE_URL = `${CITY}/26577.htm`;
const CITY_SATURDAY_URL = `${CITY}/16128.htm`;
const CITY_ADVICE_URL = `${CITY}/5831.htm`;
const CITY_JOKYO_URL = `${CITY}/25266.htm`;
const CITY_KYOGIKAI_URL = `${CITY}/26267.htm`;
const CITY_AISHO_URL = `${CITY}/26902.htm`;
const CITY_EVENT_URL = `${CITY}/25103.htm`;
const CITY_SHINSEIKATSU_URL = `${CITY}/25159.htm`;
const CITY_SAGADEAI_URL = `${CITY}/25218.htm`;
const SAGADEAI_SATELLITE_URL = "https://sagadeai.com/main/597.html";
const VITAL_2024_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040320369";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981497";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 伊万里市「令和8年度の婚活イベント情報」と各月のイベントページから転記（2026年12月2日確認）
const events = [
  { date: "2026年7月5日（日）", name: "短冊に願いを★七夕カフェ婚活", place: "伊万里市内（参加者のみに連絡）", target: "市内在住・在勤、または結婚を機に市内に住む意思のある25〜35歳", cap: "男女6名ずつ", fee: "2,500円", url: `${CITY}/26079.htm` },
  { date: "2026年9月5日（土）", name: "狙え恋のストライク！秋のボウリング婚活", place: "伊万里市内（参加者のみに連絡）", target: "市内在住・在勤、または結婚を機に市内に住む意思のある35〜45歳", cap: "男女8名ずつ", fee: "2,000円", url: `${CITY}/26771.htm` },
  { date: "2026年10月10日（土）", name: "ちょっと早めの！ハロウィン恋活パーティ", place: "COZホール（伊万里町甲）", target: "20歳以上（居住地は問わない）", cap: "男女15名ずつ", fee: "3,000円（ビュッフェ・ドリンク）", url: `${CITY}/26916.htm` },
  { date: "2026年11月14日（土）", name: "電車でGO!恋のプチトリップ", place: "伊万里市内（参加者のみに連絡）", target: "市内在住・在勤、または結婚後に市内に住む意思のある20〜30歳代", cap: "男女6名ずつ", fee: "2,500円（食事代など）", url: `${CITY}/27000.htm` },
  { date: "2026年12月5日（土）", name: "牡蠣焼きを楽しむ 冬の大人婚活", place: "伊万里市内（参加者のみに連絡）", target: "市内在住・在勤、または結婚後に市内に住む意思のある40〜50歳代", cap: "男女6名ずつ", fee: "3,000円（食事代など）", url: `${CITY}/26994.htm` },
  { date: "2027年1月23日（土）", name: "ときめきアフタヌーンスイーツビュッフェ", place: "伊万里迎賓館", target: "20歳代・30歳代", cap: "男女25名ずつ", fee: "男性4,000円・女性2,000円", url: `${CITY}/27374.htm` },
];

// 人口動態統計（確定数）中巻 総覧 第2表（41佐賀県）から転記
const vitalTrend = [
  { year: 2019, imari: 215, saga: 3394 },
  { year: 2020, imari: 202, saga: 3031 },
  { year: 2021, imari: 188, saga: 2992 },
  { year: 2022, imari: 175, saga: 2951 },
  { year: 2023, imari: 201, saga: 2730 },
  { year: 2024, imari: 160, saga: 2609 },
];

// 同 2024年の伊万里市と近隣の市町（婚姻件数・離婚件数）
const vital2024 = [
  { area: "伊万里市", marriage: 160, divorce: 78 },
  { area: "唐津市", marriage: 323, divorce: 186 },
  { area: "武雄市", marriage: 152, divorce: 64 },
  { area: "有田町", marriage: 45, divorce: 21 },
  { area: "佐賀市", marriage: 724, divorce: 305 },
  { area: "佐賀県", marriage: 2609, divorce: 1159 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", iM: "69.2%", iF: "51.9%", sM: "68.2%", sF: "59.1%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", iM: "46.4%", iF: "28.4%", sM: "45.1%", sF: "33.6%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", iM: "34.1%", iF: "20.1%", sM: "32.8%", sF: "22.9%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", iM: "29.7%", iF: "17.5%", sM: "27.9%", sF: "19.1%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", iM: "26.6%", iF: "15.1%", sM: "25.4%", sF: "17.0%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 伊万里市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [779, 582, 536];
const unmarriedFemale = [473, 348, 304];

export const metadata: Metadata = {
  title: "伊万里市の婚活｜市の婚活登録と無料相談・婚活イベント・結婚新生活補助（最大60万円）・婚姻件数",
  description:
    "伊万里市は市役所で婚活登録と無料の婚活相談を受け付け、婚活イベントを開いています。令和8年度のイベント、結婚新生活支援補助金（最大60万円）、婚姻件数160件（2024年）と未婚率、民間の結婚相談所との費用の違いを公式情報で整理しています。",
  alternates: { canonical: "/knowledge/imari/" },
};

const faqs = [
  {
    q: "伊万里市に市の結婚相談の窓口はありますか？",
    a: "あります。伊万里市は市役所1階の暮らしづくり課 男女協働・婚活応援係で婚活登録を受け付けており、結婚支援相談員による無料のアドバイスも行っています。毎月第1・第3土曜日には市役所1階の市民相談室で登録の受付やプロフィールの閲覧などの婚活相談を行っており、相談日の前日17時までの事前予約制です。問合せは0955-23-2950です（2026年12月2日確認）。",
  },
  {
    q: "伊万里市の婚活登録はどのような人が対象ですか？",
    a: "伊万里市内に住んでいる方、または市内の事業所に勤務している20歳以上の未婚の方が対象です。日本国内に住所があり、結婚後に伊万里市内に住む意思のある方も含みます。登録には顔写真つきの本人確認書類と、独身証明書または戸籍抄本が必要です。2026年4月からは、仮登録フォームとweb面談によるオンライン登録も受け付けています。",
  },
  {
    q: "登録しなくても伊万里市の婚活イベントに参加できますか？",
    a: "伊万里市の案内では、登録しなくてもイベントに参加できるとされています。ただし、参加の対象はイベントごとに異なります。たとえば令和8年度は、年代を限ったイベントや、市内在住・在勤または結婚後に市内に住む意思のある方に限ったイベントがある一方、2026年10月のハロウィン恋活パーティは居住地を問わない募集でした。2026年12月2日時点で申込みを受け付けているのは、2027年1月23日のスイーツビュッフェ（20歳代・30歳代、締切2027年1月11日）です。",
  },
  {
    q: "伊万里市の結婚新生活支援事業補助金の対象になるのはどんな夫婦ですか？",
    a: "令和8年1月1日から令和9年2月28日までに婚姻届を提出し、婚姻届提出時の年齢が夫婦ともに39歳以下で、令和7年の夫婦の合計所得金額が500万円未満などの要件を満たす夫婦です。夫婦ともに市内に住所がある場合は、双方またはどちらかが市の婚活推進事業に登録していたことが要件とされています。夫婦の双方またはどちらかが市外から結婚を機に転入した場合は、この登録の要件はありません。上限は夫婦ともに29歳以下なら60万円、39歳以下なら30万円で、申請の前に必ず一度相談するよう案内されています。",
  },
  {
    q: "伊万里市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、2024年の伊万里市の婚姻件数は160件で、1か月あたり約13件です（当サイト算出）。2019年の215件と比べると約26%の減少で、佐賀県全体の減少率（約23%）をやや上回っています。2023年は201件でした。",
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
  headline: "伊万里市の婚活：市の婚活登録と無料相談、令和8年度の婚活イベント、結婚新生活支援補助金、婚姻件数と未婚率、民間の結婚相談所との比較",
  description:
    "伊万里市の婚活登録（対象・必要書類・オンライン登録）と無料の婚活相談、伊万里市婚活応援推進協議会（i-marriage）、令和8年度の婚活イベント、伊万里市結婚新生活支援事業補助金、人口動態統計による婚姻件数、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/imari/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "伊万里市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/imari/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeImari() {
  const first = vitalTrend[0];
  const last = vitalTrend[vitalTrend.length - 1];
  const imariDrop = (((first.imari - last.imari) / first.imari) * 100).toFixed(0);
  const sagaDrop = (((first.saga - last.saga) / first.saga) * 100).toFixed(0);
  const perMonth = (last.imari / 12).toFixed(0);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "伊万里市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          伊万里市の婚活：市の婚活登録と無料相談、令和8年度の婚活イベント、結婚新生活支援補助金、婚姻件数と未婚率、民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月2日（伊万里市の婚活関連ページ・婚活イベント情報・結婚新生活支援事業補助金、さが出会いサポートセンターのサテライト会場は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />伊万里市では、市役所が婚活登録・無料相談・婚活イベントを行っています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>伊万里市は、<strong>市役所1階の暮らしづくり課 男女協働・婚活応援係</strong>で婚活登録を受け付け、結婚支援相談員による<strong>無料のアドバイス</strong>を行っています。毎月<strong>第1・第3土曜日</strong>にも予約制で相談を受け付けており、2026年4月からは<strong>オンライン登録</strong>も始まっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>平成22年度からの成婚者数は<strong>379人</strong>（うち登録者同士67組）、令和8年3月31日現在の実登録者数は<strong>315人（男性202人・女性113人）</strong>です（市の公表値）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和8年度は7月から翌年1月までに<strong>6回の婚活・恋活イベント</strong>が案内されています。2026年12月2日時点で申込みを受け付けているのは、<strong>2027年1月23日のスイーツビュッフェ（20歳代・30歳代、締切1月11日）</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市の結婚新生活支援事業補助金は<strong>最大60万円</strong>で、令和9年2月28日までに婚姻届を提出した夫婦が対象です。夫婦ともに市内在住の場合は<strong>市の婚活登録をしていたことが要件</strong>です。担当者からの紹介や交際中の助言を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">伊万里市の婚活登録と相談窓口</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでは、伊万里市公式サイトの「婚活♡恋活」と「婚活相談（無料）のご案内」に掲載されている各ページを2026年12月2日に確認し、市の婚活登録と相談の窓口を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録の対象者</td><td className={td}>伊万里市内在住、または市内の事業所に勤務する20歳以上の未婚の方。日本国内に住所があり、結婚後に伊万里市内に住む意思のある方を含む</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>窓口での登録に必要なもの</td><td className={td}>伊万里市婚活登録申込書兼同意書／本人の写真1枚（5×6cm程度・6か月以内）／顔写真つきの本人確認書類（運転免許証・マイナンバーカードなど）／独身証明書（本籍地の市町村役場で交付）または戸籍抄本</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>オンライン登録</td><td className={td}>仮登録フォームに入力（24時間受付）→市からのメールで日程や書類を案内→web面談と書類確認で正式登録</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>平日の窓口</td><td className={td}>市役所1階 暮らしづくり課 男女協働・婚活応援係（正面玄関を入って左手）。電話0955-23-2950</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>第1・第3土曜日の婚活相談</td><td className={td}>登録の受付やプロフィールの閲覧など。市役所1階 市民相談室で、相談日の前日17時までの事前予約制（土曜日のみの電話080-1774-4172）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚支援相談員のアドバイス</td><td className={td}>交際が続かない、会話に困るといった悩みについて無料で相談可能</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>メール</td><td className={td}>deai@city.imari.lg.jp</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の案内では、登録しなくても婚活イベントに参加でき、登録はその後でもよいとされています。また、令和7年度からは婚活に加えて、出会いのきっかけとしての「恋活」イベントも行われています。
            </p>
            <p>
              電話の受付時間は、ページによって「月〜金曜日 8時30分〜17時」と「月曜〜金曜 午前9時30分〜午後5時15分」の2通りの記載がありました（2026年12月2日確認）。来庁や電話の前に、市の最新の案内をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_KONKATSU_URL} {...ext}>伊万里市「婚活♡恋活」</a>・<a href={CITY_TOUROKU_URL} {...ext}>「婚活♡恋活してみませんか？」（2025年5月15日更新）</a>・<a href={CITY_ONLINE_URL} {...ext}>「婚活事業のオンライン登録がはじまりました！」（2026年4月30日更新）</a>・<a href={CITY_SATURDAY_URL} {...ext}>「第1・3土曜婚活相談は事前予約制です」（2024年6月20日更新）</a>・<a href={CITY_ADVICE_URL} {...ext}>「婚活の《アドバイス》を受けてみませんか？（無料）」（2024年7月30日更新）</a>（いずれも2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">登録者数・成婚者数と婚活応援推進協議会（i-marriage）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>市の公表値</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録者数（平成22年度からの総数）</td><td className={td}>1,641人（男性832人・女性774人）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>成婚者数（平成22年度からの総数）</td><td className={td}>379人（うちイベントや引合せによる登録者同士は67組・134人）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>実登録者数（令和8年3月31日現在）</td><td className={td}>315人（男性202人・女性113人）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              令和8年3月31日現在の実登録者は、男性が女性の約1.8倍です（当サイト算出）。なお、登録者数の総数1,641人は、併記されている男女の人数の合計（1,606人）と一致していません。当サイトでは市の掲載どおりに転記しています。
            </p>
            <p>
              伊万里市婚活応援推進協議会は、市内の結婚活動を応援するため、婚活に関する情報や意見交換を行い、婚活応援推進事業を円滑に進めることを目的とする協議会で、結婚活動のための情報提供や講座・イベントの事業を行っています。令和8年4月に愛称を募集し（応募総数1,015件）、7月8日の総会で「i-marriage（イ♡マリッジ）」に決まりました。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_JOKYO_URL} {...ext}>伊万里市「登録・成婚の状況」（2026年4月1日更新）</a>・<a href={CITY_KYOGIKAI_URL} {...ext}>「伊万里市婚活応援推進協議会の愛称を募集します！」（2026年3月31日更新）</a>・<a href={CITY_AISHO_URL} {...ext}>「伊万里市婚活応援推進協議会の愛称は『i-marriage（イ♡マリッジ）』に決定！」（2026年7月23日更新）</a>（いずれも2026年12月2日確認）。男女比は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">令和8年度の伊万里市の婚活イベント</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              伊万里市の「令和8年度の婚活イベント情報」に掲載されているイベントは次の6件です（2026年12月2日時点）。いずれも申込み多数の場合は抽選で、申込みは市の専用フォームから行います。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>イベント</th><th className={th}>場所</th><th className={th}>参加対象（独身の方）</th><th className={th}>募集人数</th><th className={th}>参加費</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top"><td className={td}>{e.date}</td><td className={td}><a href={e.url} {...ext}>{e.name}</a></td><td className={td}>{e.place}</td><td className={td}>{e.target}</td><td className={td}>{e.cap}</td><td className={td}>{e.fee}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2026年12月5日の牡蠣焼き婚活は申込締切（11月26日）を過ぎています。2026年12月2日時点で申込みを受け付けているのは、2027年1月23日（土）14時〜17時（予定）に伊万里迎賓館で開かれる「ときめきアフタヌーンスイーツビュッフェ」で、申込締切は2027年1月11日（月・祝）です。
            </p>
            <p>
              令和8年度のイベントは、20〜30歳代、35〜45歳、40〜50歳代など年代を分けて開かれており、参加費は2,000円〜4,000円です。市内在住・在勤、または結婚後に市内に住む意思のある方に限ったイベントが多い一方、10月のハロウィン恋活パーティのように居住地を問わない回もありました。参加を検討する場合は、各回の参加対象を確認するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_EVENT_URL} {...ext}>伊万里市「令和8年度の婚活イベント情報」</a>と各月のイベントページ（表内のリンク先。2026年6月2日〜12月1日更新、いずれも2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">伊万里市結婚新生活支援事業補助金（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              伊万里市は、市内で新婚生活を始める夫婦の住宅費や引越費用を補助する「伊万里市結婚新生活支援事業補助金」を設けています。夫婦ともに市内に住所がある場合は、<strong>双方またはどちらかが市の婚活推進事業に登録していたことが要件</strong>とされている点が特徴です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象となる婚姻</td><td className={td}>令和8年1月1日から令和9年2月28日までに婚姻届を提出した夫婦</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>居住・登録の要件</td><td className={td}>夫婦の双方が市内に住所があり、双方またはどちらかが市の婚活推進事業に登録していた夫婦、または、夫婦の双方またはどちらかが市外に住所があり、結婚を機に市内に転入した夫婦</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主なその他の要件</td><td className={td}>婚姻届提出時に夫婦ともに39歳以下／令和7年の夫婦の合計所得金額が500万円未満／申請時点で対象住宅が市内にあり住所地になっている／他の公的制度の補助を受けていない／市税等の滞納がない／過去にこの制度の補助を受けていない（継続補助対象夫婦を除く）／市が指定する講座を年度内に夫婦ともに受講</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助の上限</td><td className={td}>夫婦ともに29歳以下は最大60万円、夫婦ともに39歳以下は最大30万円（婚姻届提出時の年齢）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>令和8年4月1日〜令和9年2月28日に支払った住宅取得費用・住宅リフォーム費用・住宅賃借費用（賃料・敷金・礼金・共益費・仲介手数料）・引越費用。勤務先から支給された額は除く</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間・問合せ</td><td className={td}>令和8年7月1日〜令和9年2月28日（申請前に必ず一度相談）。市役所1階 暮らしづくり課 男女協働・婚活応援係 0955-23-2950</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              婚姻届の提出前に住宅の取得や賃借などをした場合でも、結婚を機としたもので、取得日等が婚姻届の提出日から1年以内であれば対象になるとされています。市のページには、要件をセルフチェックできる「要件チェックシート」も掲載されています。令和9年3月以降に婚姻届を提出する夫婦向けの制度が設けられるかどうかは、2026年12月2日時点で確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SHINSEIKATSU_URL} {...ext}>伊万里市「伊万里ではじめる新婚生活、伊万里市が応援します」（2026年8月12日更新）</a>（2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">伊万里市の婚姻件数の推移（2019〜2024年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、伊万里市と佐賀県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>伊万里市</th><th className={th}>佐賀県</th></tr></thead>
                <tbody>
                  {vitalTrend.map((v) => (
                    <tr key={v.year} className="border-t border-[#E5DCCF]"><td className={td}>{v.year}年</td><td className={td}>{v.imari}件</td><td className={td}>{v.saga.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2024年の伊万里市の婚姻件数は{last.imari}件で、1か月あたり約{perMonth}件に相当します。2019年の{first.imari}件と比べると約{imariDrop}%減少しており、佐賀県全体の減少率（約{sagaDrop}%）をやや上回っています（いずれも当サイト算出）。2023年は201件と前年を上回りましたが、2024年は再び減少しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域（2024年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {vital2024.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{v.divorce.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              件数は人口の規模に左右されるため、市町の比較は目安としてご覧ください。この統計からは、伊万里市の婚姻件数が減っている理由は断定できません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2024_URL} {...ext}>厚生労働省「人口動態統計（確定数）2024年 中巻 総覧 第2表（41佐賀県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat・2025年9月16日公開）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2023年の同表（いずれも2026年12月2日確認）。減少率と1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">伊万里市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>伊万里市 男性</th><th className={th}>伊万里市 女性</th><th className={th}>佐賀県 男性</th><th className={th}>佐賀県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.iM}</td><td className={td}>{c.iF}</td><td className={td}>{c.sM}</td><td className={td}>{c.sF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。伊万里市の男性の未婚率は、25〜49歳のどの年代でも佐賀県全体をやや上回っています（30〜34歳で46.4%、佐賀県45.1%）。一方、女性の未婚率はどの年代でも佐賀県・全国を下回り、25〜29歳では51.9%（佐賀県59.1%・全国62.4%）です。
            </p>
            <p>
              未婚者の人数で見ると、伊万里市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。市の婚活登録の実登録者も男性が多いため、男性の方は、市の登録やイベントに加えて、県全域の会員から相手を探せる<Link href="/knowledge/saga/" className="text-[#A08447] underline">さが出会いサポートセンター</Link>や、オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月2日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>伊万里市からの利用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>伊万里市の婚活登録・婚活相談</td><td className={td}>相談員のアドバイスは無料。イベントの参加費は令和8年度で2,000円〜4,000円</td><td className={td}>市役所1階の窓口、第1・第3土曜日の相談（予約制）、オンライン登録</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/saga/" className="text-[#A08447] underline">さが出会いサポートセンター</Link></td><td className={td}>会員登録料5,000円／1年。伊万里市の婚活推進事業の登録者は、上限5,000円の補助あり（令和8年4月1日〜令和9年3月31日の登録分）</td><td className={td}>センター（モラージュ佐賀）または唐津・鳥栖のサテライト会場へ来所予約。伊万里市内のサテライト会場はなし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>近隣市の店舗、またはオンライン型</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、まず市の婚活登録が選択肢になります。市の登録をしておくと、さが出会いサポートセンターの登録料の補助と、市内在住同士の夫婦が結婚新生活支援事業補助金を申請する際の要件にも関わります。センターの申込みのルールや会員数は<Link href="/knowledge/saga/" className="text-[#A08447] underline">さが出会いサポートセンター（佐賀県）</Link>で整理しています。伊万里市から近いサテライト会場は唐津市民交流プラザで、2026年12月2日時点の掲載では12月13日・2027年1月10日などの第2日曜日に開所しています。
            </p>
            <p>
              担当者による継続的なお相手の提案や、交際中の助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。なお、当サイトのデータベースには佐賀県内の結婚相談所の店舗情報を収録していないため、伊万里市内の相談所の一覧は掲載していません。自宅から活動できる相談所は<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。出典：<a href={CITY_SAGADEAI_URL} {...ext}>伊万里市「さが出会いサポートセンターの会員登録料を補助します。」（2026年7月1日更新）</a>・<a href={SAGADEAI_SATELLITE_URL} {...ext}>さが出会いサポートセンター「サテライト会場のご案内」</a>（いずれも2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/saga/" className={pill}>さが出会いサポートセンター（佐賀県）</Link>
            <Link href="/knowledge/sasebo/" className={pill}>佐世保市の婚活支援</Link>
            <Link href="/knowledge/nagasaki/" className={pill}>長崎県の婚活支援</Link>
            <Link href="/knowledge/kitakyushu/" className={pill}>北九州市の婚活支援</Link>
            <Link href="/knowledge/chikugo/" className={pill}>筑後市の婚活支援</Link>
            <Link href="/knowledge/kumamoto/" className={pill}>熊本県の婚活支援</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/marugame/" className={pill}>丸亀市の婚活支援</Link>
            <Link href="/knowledge/tahara/" className={pill}>田原市の婚活支援</Link>
            <Link href="/knowledge/kaga/" className={pill}>加賀市の婚活支援</Link>
            <Link href="/knowledge/nyuzen/" className={pill}>入善町の婚活支援</Link>
            <Link href="/knowledge/sakura/" className={pill}>佐倉市の婚活支援</Link>
            <Link href="/knowledge/stalker/" className={pill}>婚活で知り合った相手のストーカー被害と相談先</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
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

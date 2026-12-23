import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-09 確認）。
// ・木更津市結婚新生活支援事業補助金（令和8年度・申請期間 令和8年6月15日〜令和9年3月31日・予算上限到達で受付終了・受付 平日9時〜16時30分・朝日庁舎こども政策課へ持参または郵送・上限 夫婦ともに39歳以下30万円/29歳以下60万円・婚姻届受理 令和8年1月1日〜令和9年3月31日・令和7年中の夫婦の合計所得500万円未満（貸与型奨学金の返済額を控除）・2年以上居住の意思・自治会に加入する意思・夫婦双方が対象講座4種のいずれかを実施・対象経費 令和8年4月1日〜令和9年3月31日支払の住宅購入費/住宅賃借費/住宅リフォーム費/引越費・土地購入費は対象外・1,000円未満切捨て・交付請求から1カ月程度で振込・申請要件セルフチェックフォーム・【フラット35】地域連携型（令和4年12月1日〜）・こども未来部こども政策課 子育て給付係 0438-23-7243）：
//   木更津市「結婚新生活支援事業」ページID 4455（2026年9月1日更新）／同内容のページID 8324（くらし・手続き＞結婚・離婚、2026年9月1日更新）
// ・事業開始年度 令和4年度・総事業費12,000,000円・申請見込 新規28世帯（うち夫婦ともに29歳以下12世帯）・令和7年度の申請世帯数見込20世帯（12月まで実績9世帯）・チラシ3,000枚・SNS広報・本事業の認知度55%（R6年度実績）：木更津市「令和8年度地域少子化対策重点推進交付金実施計画書」（PDF。表題欄は「令和７年度予算分」、実施期間は令和8年4月1日〜令和9年3月31日）
// ・市の「結婚・離婚」カテゴリの掲載は 結婚新生活支援事業・婚姻届・離婚届 の3ページのみ：木更津市「結婚・離婚」
// ・木更津市社会福祉協議会の結婚相談（お相手探しの手伝い・女性相談員2名・初回登録書類＝登録申込書/履歴書/独身証明書（発行1か月以内）/写真2枚・木更津市民総合福祉会館1階第2面接室・毎週火曜（祝祭日・12/28〜12/31・1/2〜1/4・奇数月の第3火曜を除く）・午前10時〜午後4時・来所/電話・来所前に電話で確認・0438-25-2089）：木更津市社会福祉協議会「相談事業」（更新日の記載なし。料金の記載なし）
// ・市の福祉相談課ページの関連情報に「心配ごと相談 法律相談 結婚相談」「社会福祉協議会の相談窓口（無料）」：木更津市「福祉相談課」ページID 3537（2026年3月4日更新）
// ・独身証明書 1通300円・本人のみ（委任状不可）・令和7年4月1日から本籍地が市外でも発行可（広域交付）：木更津市「戸籍関係証明書の交付請求」ページID 10150（2026年4月1日更新）
// ・令和5年8月22日の記者発表「オンラインを活用した婚活支援の促進」（オンライン相談窓口 毎週月・水曜 18〜21時・無料・相談先 一般社団法人メタバース婚活協会・パートナーの紹介は行わない／「きさらづメタ婚」11月19日 男女各12名・無料）：木更津市「令和5年8月定例記者会見」ページID 4324（2024年2月29日更新）と添付PDF。現在も続いているかは確認できず
// ・市が掲載していた「第2回ちばメタ婚の開催（千葉県主催事業）」（kosodateshien/5/10858.html）は 2026-12-09 時点で「ご指定のページは見つかりませんでした」
// ・千葉県の令和8年度交付金の活用事業 38市町村・新婚補助30市町村。木更津市の事業は「木更津市結婚新生活支援事業」と「木更津市結婚新生活広報事業」。周辺は 君津市「君津市男性の家事・育児参画促進事業」、富津市「富津市結婚新生活支援事業」「令和8年度富津市結婚新生活支援事業補助金」「ふっつ子育てきずなLINE」、袖ケ浦市「袖ケ浦市結婚支援事業」：千葉県「令和8年度地域少子化対策重点推進交付金（結婚・妊娠・共育ての相談機会提供・支援プログラム 等）」（2026年8月27日更新）
// ・千葉県の令和8年度の県事業（ライフデザインセミナー・千葉県広域連携婚活支援事業・千葉県結婚支援コンシェルジュ事業・若者の仲間づくり支援事業（ちば部）ほか）：千葉県「地域少子化対策重点推進交付金の活用について」（2026年9月24日更新）
// ・ミラチバプロジェクトと「ちば部」の概要：千葉県「ミラチバプロジェクトについて」（2026年12月1日更新）
// ・「オケ友ランチ＆コンサート」（令和9年3月20日・千葉市中央区・参加費3,000円＋システム利用料165円・定員24名先着・千葉県在住/在勤/在学/出身の18歳以上・募集 令和8年12月1日〜令和9年2月26日）：千葉県 報道発表（2026年12月1日）
// ・2019〜2025年の婚姻件数・離婚件数・出生数（木更津市・千葉県）、2019年・2025年の婚姻件数と2025年の離婚件数（君津市・袖ケ浦市・富津市）、2025年の千葉県内の市別婚姻件数（順位算出用）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（12千葉県）（e-Stat・各年CSV。stat_infid 2019=000031981468／2020=000032118491／2021=000032235732／2022=000040101485／2023=000040207078／2024=000040320340／2025=000040503604）。減少率・割合・順位は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（木更津市・千葉県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・当サイトDBの木更津市の店舗：data-agencies-chiba.json（Googleマップの公開情報、2026年9月2日取得）に所在地が木更津市のものは3件、うち個別ページがあるのは2件（評点・口コミ数は掲載しない）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・木更津市主催の婚活イベント（令和8年度）、オンライン婚活相談窓口の現在の実施状況、社会福祉協議会の結婚相談の料金・登録者数、民間結婚相談所の利用助成、補助金の予算残額、千葉県広域連携婚活支援事業の開催地・日程は確認できず（本文に記載）

const CITY = "https://www.city.kisarazu.lg.jp";
const SHINSEIKATSU_URL = `${CITY}/soshiki/kenkokodomo/kosodateshien/1/4455.html`;
const PLAN_PDF = `${CITY}/material/files/group/24/jisshikeikakusyo3.pdf`;
const LIFE_URL = `${CITY}/kurashi/todokede_shomei/kekkon_rikon/index.html`;
const FUKUSHI_URL = `${CITY}/soshiki/fukushi/fukushisodan/1/3537.html`;
const KOSEKI_URL = `${CITY}/soshiki/shimin/shimin/1/10150.html`;
const KAIKEN_R5_URL = `${CITY}/soshiki/kikaku/citypromotion/1/teireikishakaiken/4324.html`;
const KAIKEN_R5_PDF = `${CITY}/material/files/group/4/822_1.pdf`;
const SHAKYO_URL = "https://www.kisarazushakyo.or.jp/soudan/";
const PREF_R8_LIST_URL = "https://www.pref.chiba.lg.jp/kosodate/shoshikataisaku/r8sicyousonzigyou.html";
const PREF_KOUFUKIN_URL = "https://www.pref.chiba.lg.jp/kosodate/syousikakouhukin.html";
const PREF_MIRACHIBA_URL = "https://www.pref.chiba.lg.jp/kosodate/shoshikataisaku/mirachibaproject.html";
const PREF_CHIBABU07_URL = "https://www.pref.chiba.lg.jp/kodowaka/press/2026/r8chibabu07.html";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503604";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981468";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（12千葉県）から転記（各年・件数）
const trend = [
  { year: 2019, kisarazu: 629, divorce: 259, birth: 931, chiba: 28649 },
  { year: 2020, kisarazu: 618, divorce: 279, birth: 980, chiba: 24996 },
  { year: 2021, kisarazu: 592, divorce: 245, birth: 923, chiba: 24234 },
  { year: 2022, kisarazu: 591, divorce: 228, birth: 949, chiba: 24824 },
  { year: 2023, kisarazu: 577, divorce: 253, birth: 848, chiba: 23251 },
  { year: 2024, kisarazu: 563, divorce: 268, birth: 866, chiba: 24093 },
  { year: 2025, kisarazu: 566, divorce: 229, birth: 800, chiba: 24539 },
];

// 同 2019年・2025年（木更津市と君津保健所管内の3市・千葉県）
const area = [
  { area: "木更津市", m2019: 629, m2025: 566, divorce: 229 },
  { area: "君津市", m2019: 326, m2025: 239, divorce: 118 },
  { area: "袖ケ浦市", m2019: 288, m2025: 234, divorce: 110 },
  { area: "富津市", m2019: 137, m2025: 70, divorce: 46 },
  { area: "千葉県", m2019: 28649, m2025: 24539, divorce: 8749 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", kM: "67.0%", kF: "52.0%", cM: "74.1%", cF: "63.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", kM: "45.7%", kF: "29.2%", cM: "48.2%", cF: "35.2%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", kM: "36.0%", kF: "20.1%", cM: "35.9%", cF: "23.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", kM: "28.6%", kF: "17.0%", cM: "30.7%", cF: "19.1%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", kM: "29.9%", kF: "16.0%", cM: "28.9%", cF: "17.1%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 木更津市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [2029, 1650, 1452];
const unmarriedFemale = [1489, 941, 782];

// 当サイトDB（data-agencies-chiba.json、Googleマップの公開情報 2026年9月2日取得）に所在地が木更津市の結婚相談所は3件。個別ページがある2件
const dbAgencies = [
  { name: "結婚相談所 アイマリッジ", town: "太田", href: "/agency/結婚相談所-アイマリッジ-8ccd/" },
  { name: "結婚相談所｜婚活コンシェルジュ Raise【IBJ正規加盟店】", town: "港南台", href: "/agency/結婚相談所-婚活コンシェルジュ-Raise-IBJ正規加盟店-7de5/" },
];

export const metadata: Metadata = {
  title: "木更津市の婚活｜社会福祉協議会の結婚相談は毎週火曜、新婚補助は夫婦29歳以下で最大60万円",
  description:
    "木更津市の婚活支援を公式情報で整理しています。木更津市社会福祉協議会の結婚相談（毎週火曜・女性相談員2名）、市の結婚新生活支援補助金（夫婦ともに29歳以下60万円・39歳以下30万円）、婚姻件数の推移（2019年629件→2025年566件）と未婚率をまとめています。",
  alternates: { canonical: "/knowledge/kisarazu/" },
};

const faqs = [
  {
    q: "木更津市に公的な結婚相談の窓口はありますか？",
    a: "木更津市社会福祉協議会が、結婚を望む方のお相手探しを手伝う「結婚相談」を行っています。女性相談員2名が対応し、場所は木更津市民総合福祉会館1階（潮見）、開設日は毎週火曜日（祝祭日・年末年始・奇数月の第3火曜日を除く）の午前10時から午後4時で、来所または電話で相談できます。初回登録には、登録申込書・履歴書・独身証明書（発行から1か月以内）・写真2枚が必要です。木更津市の福祉相談課のページでは、社会福祉協議会の無料の相談窓口の一つとして案内されています。登録の費用や登録者数は、2026年12月9日時点で社会福祉協議会のページには記載がありませんでした。来所前に電話（0438-25-2089）で確認するよう案内されています。",
  },
  {
    q: "木更津市主催の婚活イベントはありますか？",
    a: "2026年12月9日に当サイトが確認した範囲では、木更津市が主催する令和8年度の婚活イベントの案内はありませんでした。木更津市は令和5年8月に、オンラインの結婚相談窓口の開設と、メタバース空間での婚活イベント「きさらづメタ婚」の実施を発表していますが、現在も続いているかどうかは確認できませんでした。千葉県が公表している令和8年度の交付金の活用事業でも、木更津市の事業は結婚新生活支援事業とその広報事業の2つです。千葉県が行う若者の仲間づくり事業「ちば部」のイベントは、婚活を目的としたものではありませんが、千葉県在住・在勤・在学・出身の18歳以上の方が参加できます。",
  },
  {
    q: "木更津市の結婚新生活支援補助金はいくらもらえますか？",
    a: "夫婦ともに29歳以下の世帯は上限60万円、夫婦ともに39歳以下の世帯は上限30万円です。2026年1月1日から2027年3月31日までに婚姻届が受理された夫婦のうち、令和7年中の夫婦の合計所得が500万円未満（貸与型奨学金の返済額は控除）であること、夫婦ともに補助を受ける住宅に住民票があること、2年以上木更津市に住む意思と自治会に加入する意思があること、夫婦の双方が市の定める講座などのいずれかを実施していることなどが条件です。申請期間は2026年6月15日から2027年3月31日までで、申請額が予算の上限に達した時点で受付を終了します。",
  },
  {
    q: "補助金の予算はどのくらいありますか？",
    a: "木更津市が公表している令和8年度の実施計画書では、総事業費は1,200万円で、新規の申請を28世帯（うち夫婦ともに29歳以下が12世帯）と見込んでいます。令和7年度の申請世帯数は20世帯の見込み（12月までの実績は9世帯）とされています。令和8年度の予算の残りは、2026年12月9日時点で公式サイトでは確認できませんでした。申請を予定している方は、こども政策課（0438-23-7243）に事前に確認するのが目安です。",
  },
  {
    q: "木更津市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、木更津市の婚姻件数は2019年の629件から2025年は566件となり、6年間で約10.0%減少しました（当サイト算出）。同じ期間の千葉県全体の減少率は約14.3%で、木更津市の減り方は県全体より小さくなっています。周辺の君津市（約26.7%減）・袖ケ浦市（約18.8%減）・富津市（約48.9%減）と比べても、減少率は最も小さい水準です。2025年の566件は前年の563件をわずかに上回り、千葉県内37市の中で11番目の件数です（当サイト算出）。",
  },
  {
    q: "木更津市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査によると、木更津市の25〜39歳の未婚者は男性5,131人、女性3,212人で、男性が女性の約1.6倍です（当サイト算出）。配偶関係「不詳」を除いて算出した未婚率は、女性ではすべての年代で千葉県・全国を下回り、たとえば25〜29歳の女性は52.0%（千葉県63.4%・全国62.4%）でした。男性は25〜34歳で千葉県を下回る一方、35〜39歳は36.0%（千葉県35.9%）、45〜49歳は29.9%（千葉県28.9%）と県をやや上回っています。",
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
  headline: "木更津市で婚活をする方へ：社会福祉協議会の結婚相談、結婚新生活支援補助金（最大60万円）、婚姻件数と未婚率、結婚相談所の掲載状況",
  description:
    "木更津市社会福祉協議会の結婚相談、木更津市結婚新生活支援補助金の条件と予算、千葉県の令和8年度の結婚支援事業と若者交流事業「ちば部」、人口動態統計による木更津市の婚姻件数の推移、国勢調査から算出した未婚率、当サイトに掲載している市内の結婚相談所を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kisarazu/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "木更津市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/kisarazu/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeKisarazu() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const kisarazuDrop = pct(first.kisarazu, last.kisarazu);
  const chibaDrop = pct(first.chiba, last.chiba);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  const fourCities = area.filter((a) => a.area !== "千葉県");
  const fourSum2025 = fourCities.reduce((s, a) => s + a.m2025, 0);
  const share4 = ((last.kisarazu / fourSum2025) * 100).toFixed(0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "木更津市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          木更津市で婚活をする方へ：社会福祉協議会の結婚相談、結婚新生活支援補助金（最大60万円）、婚姻件数と未婚率、結婚相談所の掲載状況
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月9日（木更津市の結婚新生活支援事業・実施計画書・福祉相談課・戸籍関係証明書の各ページ、木更津市社会福祉協議会の相談事業のページ、千葉県の交付金の実施計画・ミラチバプロジェクトの各ページは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />木更津市では、社会福祉協議会の結婚相談と、新婚世帯への最大60万円の補助を利用できます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>木更津市社会福祉協議会</strong>が、お相手探しを手伝う<strong>結婚相談</strong>を行っています。<strong>毎週火曜日の午前10時〜午後4時</strong>、木更津市民総合福祉会館で<strong>女性相談員2名</strong>が対応し、来所または電話で相談できます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は<strong>木更津市結婚新生活支援補助金</strong>を利用でき、上限は<strong>夫婦ともに29歳以下なら60万円、39歳以下なら30万円</strong>です。令和8年度の申請期間は2027年3月31日までですが、<strong>予算の上限に達した時点で受付を終了</strong>します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>木更津市の婚姻件数は2019年の<strong>{first.kisarazu}件から2025年は{last.kisarazu}件</strong>（約{kisarazuDrop}%減）で、千葉県全体（約{chibaDrop}%減）より減り方が小さく、2025年は前年をわずかに上回りました。25〜34歳の未婚率は、男女とも千葉県・全国を下回っています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトのデータベースには、所在地が木更津市の結婚相談所を3件掲載しています（うち個別ページは2件）。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">木更津市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              木更津市と木更津市社会福祉協議会、千葉県の公式サイトを当サイトで2026年12月9日に確認し、木更津市在住の方が利用できる主な公的支援を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用・補助額</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHAKYO_URL} {...ext}>結婚相談</a><br />木更津市社会福祉協議会</td><td className={td}>結婚を望む方のお相手探しの手伝い（女性相談員2名）</td><td className={td}>社会福祉協議会のページに料金の記載なし（市のページでは無料の相談窓口として案内）</td><td className={td}>初回登録時に登録申込書・履歴書・独身証明書・写真2枚が必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={SHINSEIKATSU_URL} {...ext}>木更津市結婚新生活支援補助金</a><br />木更津市</td><td className={td}>新婚世帯の住宅購入費・住宅賃借費・住宅リフォーム費・引越費を補助</td><td className={td}>上限60万円（夫婦ともに29歳以下）、上限30万円（夫婦ともに39歳以下）</td><td className={td}>夫婦の合計所得500万円未満、対象講座等の実施、2年以上の居住の意思、自治会に加入する意思など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_MIRACHIBA_URL} {...ext}>若者の仲間づくり支援事業「ちば部」</a><br />千葉県</td><td className={td}>趣味や関心をきっかけに若者が交流するイベント（婚活を目的とした事業ではない）</td><td className={td}>イベントごとに異なる（例：3,000円＋システム利用料165円）</td><td className={td}>イベントごとに異なる（例：千葉県在住・在勤・在学・出身の18歳以上）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_KOUFUKIN_URL} {...ext}>千葉県広域連携婚活支援事業</a><br />千葉県</td><td className={td}>対象エリアを限定し、地元企業・団体と連携したモデル的な官製婚活を実施する計画</td><td className={td}>確認できませんでした</td><td className={td}>開催地・日程は確認できませんでした（2026年12月9日時点）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              木更津市の公式サイトの「結婚・離婚」のページに掲載されているのは、結婚新生活支援事業・婚姻届・離婚届の3ページです。千葉県が公表している令和8年度の交付金の活用事業でも、木更津市の事業は「木更津市結婚新生活支援事業」と「木更津市結婚新生活広報事業」の2つです。木更津市が主催する令和8年度の婚活イベントや、民間の結婚相談所の入会費用を助成する制度は、公式サイトでは確認できませんでした（2026年12月9日時点）。
            </p>
            <p>
              なお、木更津市は令和5年8月22日の定例記者会見で、結婚に関する悩み相談やパートナーシップ診断を無料で受けられるオンライン相談窓口（毎週月・水曜日の午後6時〜9時、相談先は一般社団法人メタバース婚活協会、パートナーの紹介は行わない）の開設と、メタバース空間での婚活イベント「きさらづメタ婚」の実施を発表していました。この相談窓口が現在も続いているかどうかは、2026年12月9日時点で確認できませんでした。また、市が掲載していた千葉県主催の「第2回ちばメタ婚」の案内ページは、同日時点で閲覧できなくなっています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={LIFE_URL} {...ext}>木更津市「結婚・離婚」</a>・<a href={SHINSEIKATSU_URL} {...ext}>「結婚新生活支援事業」（2026年9月1日更新）</a>・<a href={FUKUSHI_URL} {...ext}>「福祉相談課」（2026年3月4日更新）</a>・<a href={KAIKEN_R5_URL} {...ext}>「令和5年8月定例記者会見」（2024年2月29日更新）</a>・<a href={KAIKEN_R5_PDF} {...ext}>同 発表資料「オンラインを活用した婚活支援の促進」（PDF）</a>・<a href={SHAKYO_URL} {...ext}>木更津市社会福祉協議会「相談事業」</a>・<a href={PREF_R8_LIST_URL} {...ext}>千葉県「令和8年度地域少子化対策重点推進交付金（結婚・妊娠・共育ての相談機会提供・支援プログラム 等）」（2026年8月27日更新）</a>・<a href={PREF_KOUFUKIN_URL} {...ext}>「地域少子化対策重点推進交付金の活用について」（2026年9月24日更新）</a>・<a href={PREF_MIRACHIBA_URL} {...ext}>「ミラチバプロジェクトについて」（2026年12月1日更新）</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">木更津市社会福祉協議会の結婚相談</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>内容</td><td className={td}>結婚を望む方のお相手を探す手伝い。女性相談員2名が対応</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>場所</td><td className={td}>木更津市民総合福祉会館 1階 第2面接室（木更津市潮見2-9）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>開設日・時間</td><td className={td}>毎週火曜日 午前10時〜午後4時（祝祭日、12月28日〜12月31日、1月2日〜1月4日、奇数月の第3火曜日を除く）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相談方法</td><td className={td}>来所・電話。来所の前に電話で確認するよう案内されています（0438-25-2089）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>初回登録時の書類</td><td className={td}>登録申込書（相談所と社会福祉協議会に用意されている指定の用紙）、履歴書（市販のもので可）1通、独身証明書（発行から1か月以内）1通、写真（全身と上半身のLサイズ各1枚）2枚</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              独身証明書は、木更津市の市民課などの窓口で1通300円で発行されます。請求できるのは本人のみで、委任状による代理請求はできません。2025年4月1日からは、本籍地が木更津市外の方も木更津市で独身証明書を取得できるようになっています（広域交付）。
            </p>
            <p>
              登録の費用、登録者数、お相手の紹介方法の詳細は、2026年12月9日時点で社会福祉協議会のページには記載がありませんでした。木更津市の福祉相談課のページでは、心配ごと相談・法律相談とあわせて、社会福祉協議会の無料の相談窓口として案内されています。費用や紹介の方法を事前に知りたい方は、来所前の電話で確認するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHAKYO_URL} {...ext}>木更津市社会福祉協議会「相談事業」</a>・<a href={FUKUSHI_URL} {...ext}>木更津市「福祉相談課」（2026年3月4日更新）</a>・<a href={KOSEKI_URL} {...ext}>「戸籍関係証明書の交付請求」（2026年4月1日更新）</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">千葉県の結婚支援と若者の交流事業</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              千葉県が公表している令和8年度の実施計画では、県の事業として、働く若い世代を対象とした「ライフデザインセミナー」、対象エリアを限定して地元企業・団体と連携したモデル的な官製婚活を行う「千葉県広域連携婚活支援事業」、市町村の結婚支援を技術面・情報面から支援する「千葉県結婚支援コンシェルジュ事業」、若者の仲間づくりを支援する「若者の仲間づくり支援事業（ちば部）」などが挙げられています。他県のような会員登録制の県の結婚支援センター（お見合いの仲介など）は、県の実施計画には掲載されていません。
            </p>
            <p>
              周辺の市が令和8年度に交付金を活用する事業として、県の一覧には、君津市「君津市男性の家事・育児参画促進事業」、富津市「富津市結婚新生活支援事業」「ふっつ子育てきずなLINE」など、袖ケ浦市「袖ケ浦市結婚支援事業」が掲載されています。各事業の詳細は、それぞれの市の公式サイトでご確認ください。
            </p>
            <p>
              「ちば部」は、スポーツやグルメなどの趣味や関心をきっかけに若者同士がつながる「部活動」のようなコミュニティで、婚活を目的とした事業ではありません。2026年12月1日に千葉県が発表したイベントは次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>オケ友ランチ＆コンサート「FRIEND LIKE CHIBAKYO」</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2027年3月20日（土）11時30分〜17時（11時から受付）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>ランチ交流：Inizio（千葉市中央区中央）、オーケストラ鑑賞：千葉県文化会館 大ホール（千葉市中央区市場町）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費・定員</td><td className={td}>3,000円（別途システム利用料165円）・24名（先着順）。複数人での申込みは2名まで</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>千葉県在住・在勤・在学・出身のいずれかを満たす18歳以上の若者</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>募集期間・申込み</td><td className={td}>2026年12月1日（火）〜2027年2月26日（金）。「ちば部」公式ホームページから申込み</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              千葉県広域連携婚活支援事業が木更津市を含むエリアで開かれるかどうか、また開催地や日程は、2026年12月9日時点で確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_KOUFUKIN_URL} {...ext}>千葉県「地域少子化対策重点推進交付金の活用について」（2026年9月24日更新）</a>・<a href={PREF_R8_LIST_URL} {...ext}>「令和8年度地域少子化対策重点推進交付金（結婚・妊娠・共育ての相談機会提供・支援プログラム 等）」（2026年8月27日更新）</a>・<a href={PREF_MIRACHIBA_URL} {...ext}>「ミラチバプロジェクトについて」（2026年12月1日更新）</a>・<a href={PREF_CHIBABU07_URL} {...ext}>「若者の仲間づくり支援事業『ちば部』千葉交響楽団と楽しむ！音楽交流イベントの参加者募集について」（2026年12月1日発表）</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">木更津市結婚新生活支援補助金（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象者</td><td className={td}>2026年1月1日〜2027年3月31日に婚姻届が受理された夫婦で、要件をすべて満たす世帯</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助の上限</td><td className={td}>夫婦ともに29歳以下の世帯：60万円／夫婦ともに39歳以下の世帯：30万円（1,000円未満の端数は切り捨て）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>夫婦ともに居所と住民票の住所が補助を受ける住宅であること／婚姻届受理日に夫婦ともに39歳以下／令和7年中の夫婦の合計所得が500万円未満（貸与型奨学金の返済額は控除）／申請日から2年以上木更津市に住む意思／自治会に加入する意思／他の公的制度による家賃補助等や、市の街なか居住マンション取得助成・空家リフォーム助成・子育て世帯等定住促進中古住宅取得支援の補助を受けていない／夫婦ともに市税の滞納がない／アンケート等への協力／今年度内に夫婦の双方が対象の講座等のいずれかを実施、など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象の講座等</td><td className={td}>ライフデザイン支援講座（乳幼児とふれあう体験や子育て世帯との意見交換を含む）、プレコンセプションケアに関する講座、医療機関への妊娠・出産に関する相談、共家事・共育て講座（男性の家事・育児参画のための講座を含む）のいずれか</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>2026年4月1日〜2027年3月31日に結婚に伴い支払った、住宅購入費（土地購入費は対象外）、住宅賃借費（賃料・敷金・礼金・共益費・仲介手数料）、住宅リフォーム費、引越業者または運送業者へ支払った引越費</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期間・方法</td><td className={td}>2026年6月15日〜2027年3月31日。申請額が予算の上限に達した時点で受付終了。平日午前9時〜午後4時30分に、木更津市役所朝日庁舎 こども政策課へ持参または郵送（子育て給付係 0438-23-7243）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              申請を検討している方は、市のページにある「申請要件セルフチェック」のフォームで、要件を満たしているかを事前に確認できます。補助金は、実績報告と交付請求の後、交付請求書の提出から1カ月程度で振り込まれます。住宅取得で本事業の補助の対象となる方は、住宅金融支援機構の【フラット35】地域連携型も利用できます。
            </p>
            <p>
              木更津市が公表している令和8年度の実施計画書によると、この事業は令和4年度に始まり、令和8年度の総事業費は1,200万円です。新規の申請は28世帯（うち夫婦ともに29歳以下が12世帯）を見込んでいます。令和7年度の申請世帯数は20世帯の見込み（12月までの実績は9世帯）、令和6年度のアンケートでの本事業の認知度は55%とされています。令和8年度の予算の残りは、2026年12月9日時点で公式サイトでは確認できませんでした。婚姻届の提出や住居の契約を予定している方は、早めにこども政策課へ確認するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>木更津市「結婚新生活支援事業」（2026年9月1日更新）</a>・<a href={PLAN_PDF} {...ext}>「令和8年度地域少子化対策重点推進交付金実施計画書」（PDF）</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">木更津市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、木更津市の婚姻件数・離婚件数・出生数と、千葉県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>木更津市 婚姻件数</th><th className={th}>木更津市 離婚件数</th><th className={th}>木更津市 出生数</th><th className={th}>千葉県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.kisarazu}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.chiba.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              木更津市の婚姻件数は6年間で{first.kisarazu - last.kisarazu}件、約{kisarazuDrop}%減少しました。千葉県全体の減少率（約{chibaDrop}%）より小さい減り方です（当サイト算出）。2024年までは毎年減っていましたが、2025年は{last.kisarazu}件と前年の563件をわずかに上回りました。2025年の{last.kisarazu}件は、1か月あたり約{(last.kisarazu / 12).toFixed(0)}件に相当します。出生数は2019年の931人から2025年は800人に減少しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>2019年 婚姻件数</th><th className={th}>2025年 婚姻件数</th><th className={th}>減少率</th><th className={th}>2025年 離婚件数</th></tr></thead>
                <tbody>
                  {area.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF]"><td className={td}>{a.area}</td><td className={td}>{a.m2019.toLocaleString("ja-JP")}件</td><td className={td}>{a.m2025.toLocaleString("ja-JP")}件</td><td className={td}>約{pct(a.m2019, a.m2025)}%</td><td className={td}>{a.divorce.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の木更津市の婚姻件数は千葉県全体の約{((last.kisarazu / last.chiba) * 100).toFixed(1)}%で、千葉県内37市の中では11番目の件数です（当サイト算出）。木更津市・君津市・袖ケ浦市・富津市の4市の合計{fourSum2025.toLocaleString("ja-JP")}件のうち、木更津市が約{share4}%を占めています。2019年からの減少率は、君津市（約{pct(326, 239)}%）・袖ケ浦市（約{pct(288, 234)}%）・富津市（約{pct(137, 70)}%）と比べて木更津市が最も小さくなっています。婚姻件数は年齢構成や転入・転出などの影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（12千葉県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月9日確認）。減少率・割合・県内の順位・4市に占める割合・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">木更津市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>木更津市 男性</th><th className={th}>木更津市 女性</th><th className={th}>千葉県 男性</th><th className={th}>千葉県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.kM}</td><td className={td}>{c.kF}</td><td className={td}>{c.cM}</td><td className={td}>{c.cF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。木更津市の女性の未婚率は25〜49歳のすべての年代で千葉県・全国を下回っており、25〜29歳は52.0%（千葉県63.4%・全国62.4%）、30〜34歳は29.2%（千葉県35.2%・全国35.2%）でした。男性は25〜29歳が67.0%（千葉県74.1%）、30〜34歳が45.7%（千葉県48.2%）と県を下回る一方、35〜39歳は36.0%（千葉県35.9%）、45〜49歳は29.9%（千葉県28.9%）と県をやや上回っています。
            </p>
            <p>
              未婚者の人数で見ると、木更津市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。国勢調査は常住地による集計のため、通勤・通学先を含めた出会いの範囲とは一致しません。男女比の全国的な傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で解説しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月9日確認）。未婚率と人数の合計・倍率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>木更津市社会福祉協議会の結婚相談</td><td className={td}>社会福祉協議会のページに記載なし（市のページでは無料の相談窓口として案内）</td><td className={td}>女性相談員2名によるお相手探しの手伝い</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>千葉県「ちば部」のイベント</td><td className={td}>イベントごとに異なる（例：3,000円＋システム利用料165円）</td><td className={td}>趣味をきっかけにした交流（婚活目的の事業ではない）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              木更津市では、社会福祉協議会の結婚相談で、相談員にお相手探しを手伝ってもらうことができます。ただし、開設日は週1回で、登録者数や紹介の方法は公表されていないため、紹介の頻度や交際中の助言の手厚さを重視する場合は、民間の結婚相談所と比べて検討するのが目安です。木更津市には民間の結婚相談所の入会費用を助成する制度が確認できなかったため（2026年12月9日時点）、民間を利用する場合の費用は全額自己負担となる前提で比較してください。結婚が決まった後は、木更津市の結婚新生活支援補助金を新居の費用に充てられる可能性があります。
            </p>
            <p>
              当サイトのデータベースには、所在地が木更津市の結婚相談所を3件掲載しており（2026年9月2日取得のデータ）、うち次の{dbAgencies.length}か所は個別ページを設けています。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {dbAgencies.map((a) => (
                <li key={a.href}><Link href={a.href} className="underline">{a.name}</Link><span className="text-[#2C2C2C]/55">（木更津市{a.town}）</span></li>
              ))}
            </ul>
            <p>
              千葉県内のほかの結婚相談所は<Link href="/area/chiba/" className="underline">千葉の結婚相談所</Link>で探すことができます。千葉駅周辺の相談所と千葉市の新婚世帯向けの補助は<Link href="/knowledge/chiba-station/" className="underline">千葉駅（千葉市中央区）の結婚相談所</Link>、同じ千葉県の成田市の支援は<Link href="/knowledge/narita/" className="underline">成田市の婚活支援</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。データベースの掲載は、Googleマップの公開情報（2026年9月2日取得）をもとにしており、市内のすべての結婚相談所を網羅しているものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/iwata/" className={pill}>磐田市の婚活支援</Link>
            <Link href="/knowledge/hirosaki/" className={pill}>弘前市の婚活支援</Link>
            <Link href="/knowledge/tajimi/" className={pill}>多治見市の婚活支援</Link>
            <Link href="/knowledge/higashihiroshima/" className={pill}>東広島市の婚活支援</Link>
            <Link href="/knowledge/narita/" className={pill}>成田市の婚活支援</Link>
            <Link href="/knowledge/sakura/" className={pill}>佐倉市の婚活支援</Link>
            <Link href="/knowledge/chiba-station/" className={pill}>千葉駅（千葉市中央区）の結婚相談所</Link>
            <Link href="/area/chiba/" className={pill}>千葉の結婚相談所</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/knowledge/odawara/" className={pill}>小田原市の婚活支援</Link>
            <Link href="/knowledge/kumagaya/" className={pill}>熊谷市の婚活支援</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の流れ</Link>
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

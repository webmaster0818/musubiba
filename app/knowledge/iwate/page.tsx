import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-06 確認）。
// ・i-サポの概要（盛岡・宮古・奥州の3センター、会員登録制の1対1の出会い、おでかけi-サポ（釜石・久慈・二戸・一関で月2回）、2024年12月18日のマッチングシステムのリニューアル内容（性格診断マッチング・趣味検索・オンライン登録・自宅閲覧）、入会条件、予約制、150組以上の成婚）：岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』」（令和6年12月3日更新）
// ・3センターの所在地・電話・開所時間・休所日：同ページ掲載の案内図（画像）。i-サポ奥州の所在地・開所時間・休所日は奥州市のページでも確認
// ・登録料（通常1万円）・会員有効期間2年間・登録後の追加費用なし・30市町村が全額または半額を助成（令和7年10月1日現在）・AIを活用したマッチング：岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』登録料助成について」（令和7年10月24日更新）
// ・入会登録料1万円・登録から2年間有効・運営（公益財団法人いきいき岩手支援財団）・メールマガジンは会員以外も登録可：盛岡市「“いきいき岩手”結婚サポートセンター『i‐サポ』」（令和6年7月22日更新）
// ・年度別会員数（男女別）と成婚数（令和5年度〜令和7年度1月末）：岩手県「令和8年度における施策推進方針（盛岡広域振興局）」資料2（PDF）
// ・会員数840人・会員同士成婚数12組（令和8年8月末）、県主催出会いイベントは12月以降開催予定：岩手県人口問題対策本部「人口動向等について」（令和8年9月15日・PDF）
// ・センター運営の内容（週7日開所、宮古・奥州は週6日、出張相談会など）、運営費の総事業費：岩手県「地域少子化対策重点推進交付金 活用状況」（令和8年6月5日現在・PDF）
// ・県主催の縁結びイベント（令和7年度・4回の日時・会場・参加者数・カップル成立数）：岩手県「令和7年度 県主催～縁結びイベントのお知らせ～」
// ・i-サポ会員向けスキルアップセミナー（令和8年度・会員限定）：岩手県「結婚支援イベント情報」（令和8年8月5日更新）
// ・県の結婚新生活支援事業（令和8年度の対象世帯・補助上限・実施30市町村）：岩手県「結婚新生活支援事業」（令和8年12月2日更新）
// ・市の登録料助成：一関市「『i‐サポ』および『みやマリ』の入会登録料を助成します」（2025年6月12日更新）、奥州市「“いきいき岩手”結婚サポートセンター『i－サポ』で素敵な出会いを応援します」（2026年4月9日更新）、久慈市「いきいき岩手結婚サポートセンター『i‐サポ』の入会登録料を全額助成します!」（2026年4月8日更新）
// ・盛岡市の「盛岡であい応援プロジェクト」（令和8年度・補助額470,000円）：盛岡市「令和8年度盛岡市こども・子育て支援事業が決定しました」（令和8年11月19日更新）
// ・婚姻件数（岩手県・市別、令和元年・令和6年・令和7年）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（03岩手県）（e-Stat）
// ・婚姻件数と婚姻率（全国・岩手県、令和元年・令和7年）：同 中巻 総覧 第1表（e-Stat）。増減率は当サイト算出
// ・i-サポ公式サイト（www.ikiiki-iwate.com）：2026年12月6日に接続を試み、メンテナンス中の表示で内容を確認できず。助成30市町村の一覧（同サイト掲載）は確認できなかった
// ・秋田県・青森県・山形県のセンターの料金：当サイト /knowledge/akita/・/knowledge/aomori/・/knowledge/yamagata/ の確認内容
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const PREF = "https://www.pref.iwate.jp/kurashikankyou/kosodate/shoushika/1003458";
const PREF_ISAPO_URL = `${PREF}/1003467.html`;
const PREF_JOSEI_URL = `${PREF}/1067589.html`;
const PREF_SHINSEIKATSU_URL = `${PREF}/1043051.html`;
const PREF_EVENT_R7_URL = `${PREF}/1089764.html`;
const PREF_EVENT_INFO_URL = `${PREF}/1003468.html`;
const PREF_RES = "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001";
const PREF_KOUFUKIN_PDF = `${PREF_RES}/003/479/r8sixtukou03.pdf`;
const PREF_POLICY_PDF = `${PREF_RES}/101/675/080708shiryou2.pdf`;
const PREF_JINKO_PDF = `${PREF_RES}/102/032/080915shiryou.pdf`;
const MORIOKA_ISAPO_URL = "https://www.city.morioka.iwate.jp/kurashi/sodan/1036660/1024412.html";
const MORIOKA_R8_URL = "https://www.city.morioka.iwate.jp/shisei/keikaku/kosodatekeikaku/1016503/1017924/1056830.html";
const ICHINOSEKI_JOSEI_URL = "https://www.city.ichinoseki.iwate.jp/archive/contents-144387";
const OSHU_URL = "https://www.city.oshu.iwate.jp/soshiki/2/furusatokouryu/ijusien/kekkon/2167.html";
const KUJI_URL = "https://www.city.kuji.lg.jp/soshiki/kosodatesedaihokatsushien/1/11/1205.html";
const ESTAT = "https://www.e-stat.go.jp/stat-search/file-download?fileKind=1&statInfId=";
const ESTAT_T2_2025 = `${ESTAT}000040503595`;
const ESTAT_T2_2024 = `${ESTAT}000040320331`;
const ESTAT_T2_2019 = `${ESTAT}000031981459`;
const ESTAT_T1_2025 = `${ESTAT}000040503592`;
const ESTAT_T1_2019 = `${ESTAT}000031981456`;

const fee = 10000;

// 岩手県「令和8年度における施策推進方針（盛岡広域振興局）」資料2（令和7年度は1月末現在）
const members = [
  { fy: "令和5年度", total: 1034, men: 698, women: 336, seikon: "26組" },
  { fy: "令和6年度", total: 950, men: 646, women: 304, seikon: "25組" },
  { fy: "令和7年度（1月末現在）", total: 813, men: 572, women: 241, seikon: "16組" },
];

const centers = [
  { name: "i-サポ盛岡", addr: "盛岡市菜園1-3-6 農林会館6階／019-601-9955", hours: "平日10:00〜19:00、土日9:00〜18:00", closed: "祝日、お盆（8月13日〜16日）、年末年始（12月29日〜1月3日）" },
  { name: "i-サポ宮古", addr: "宮古市宮町1-3-5 陸中ビル3階／0193-65-7222", hours: "平日10:00〜19:00、土日9:00〜18:00", closed: "火曜日、祝日、お盆（8月13日〜16日）、年末年始（12月29日〜1月3日）" },
  { name: "i-サポ奥州", addr: "奥州市水沢横町2-1 メイプル地階／0197-34-1188", hours: "平日9:45〜18:45、土日9:00〜18:00", closed: "火曜日、祝日、お盆（8月13日〜16日）、年末年始（12月29日〜1月3日）" },
];

const cityRules = [
  { city: "一関市", rule: "市内に住所があるi-サポ会員。入会登録料10,000円を市が負担し、入会時に同意書をi-サポへ提出", href: ICHINOSEKI_JOSEI_URL, updated: "2025年6月12日更新" },
  { city: "奥州市", rule: "入会日に奥州市に住所があり20歳以上の独身で、市税の滞納がない方。入会登録料を全額助成し、市がi-サポへ直接支払うため入会時の実費負担はなし。市役所での手続きは不要", href: OSHU_URL, updated: "2026年4月9日更新" },
  { city: "久慈市", rule: "i-サポの入会条件を満たし、入会日に久慈市に住民登録があり、市税等の滞納がない方。入会登録料全額（1万円・1人1回限り）。予算の範囲内で実施し、予算枠に達すると自己負担になる場合あり", href: KUJI_URL, updated: "2026年4月8日更新" },
];

// 県主催の縁結びイベント（令和7年度）：岩手県「令和7年度 県主催～縁結びイベントのお知らせ～」
const events = [
  { date: "2025年9月23日", area: "県北（二戸市）", name: "南部美人酒蔵見学と呑香稲荷神社参拝バスツアー", men: 12, women: 9, couples: "3組" },
  { date: "2025年11月22日", area: "県南（奥州市）", name: "炊き立て新米で「おにぎらず」作りde交流会", men: 9, women: 7, couples: "4組" },
  { date: "2025年12月7日", area: "県央（盛岡市）", name: "クリスマス スイーツブッフェde交流会", men: 43, women: 27, couples: "27組（重複あり）" },
  { date: "2026年2月11日", area: "沿岸（大船渡市）", name: "チョコレートセミナー＆交流会", men: 12, women: 8, couples: "3組" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（03岩手県）の婚姻件数
const marriages = [
  { name: "岩手県（全体）", y2019: 4489, y2024: 3284, y2025: 3234 },
  { name: "盛岡市", y2019: 1344, y2024: 946, y2025: 1021 },
  { name: "北上市", y2019: 389, y2024: 365, y2025: 328 },
  { name: "奥州市", y2019: 389, y2024: 271, y2025: 297 },
  { name: "花巻市", y2019: 307, y2024: 265, y2025: 267 },
  { name: "一関市", y2019: 336, y2024: 244, y2025: 256 },
  { name: "滝沢市", y2019: 232, y2024: 181, y2025: 149 },
  { name: "宮古市", y2019: 184, y2024: 134, y2025: 100 },
];
const national = { y2019: 599007, y2025: 489158 };

const shinseikatsuTowns = [
  "宮古市", "大船渡市", "花巻市", "北上市", "遠野市", "一関市", "陸前高田市", "釜石市", "二戸市", "八幡平市",
  "奥州市", "雫石町", "葛巻町", "岩手町", "紫波町", "矢巾町", "西和賀町", "金ケ崎町", "平泉町", "住田町",
  "大槌町", "山田町", "岩泉町", "田野畑村", "普代村", "軽米町", "野田村", "九戸村", "洋野町", "一戸町",
];

const pct = (a: number, b: number) => {
  const r = ((a - b) / b) * 100;
  return `${Math.abs(r).toFixed(1)}％${r < 0 ? "減" : "増"}`;
};

export const metadata: Metadata = {
  title: "岩手県の婚活支援｜県のi-サポは登録料1万円・2年有効、30市町村が登録料を助成【2026年】",
  description:
    "岩手県の公的な婚活支援「i-サポ」は登録料1万円・会員有効期間2年間で、登録後の追加費用はありません。30市町村の登録料助成、会員数840人・会員同士の成婚12組（2026年8月末）、県の婚姻件数3,234組（2025年）を公式情報で整理しています。",
  alternates: { canonical: "/knowledge/iwate/" },
};

const faqs = [
  {
    q: "i-サポの料金はいくらですか？",
    a: "岩手県の案内では、登録料は通常1万円、会員有効期間は2年間で、登録後の追加費用はありません。県内30市町村（令和7年10月1日現在）が登録料の全額または半額を助成しており、たとえば奥州市・久慈市・一関市にお住まいの方は、条件を満たせば登録料の負担が実質0円になります。お見合いの際の飲食代などの扱いは当サイトでは確認できなかったため、入会時にi-サポへご確認ください。",
  },
  {
    q: "岩手県外に住んでいても入会できますか？",
    a: "入会できる方は、岩手県にお住まいかお勤めの方、または県外にお住まいでも結婚後にお相手の方と岩手県に居住できる方で、結婚を希望し自ら努力される20歳以上の独身の方とされています（岩手県のi-サポ紹介ページ）。県外在住の方でも、結婚後に岩手県で暮らせる場合は対象となります。",
  },
  {
    q: "センターに行かなくても活動できますか？",
    a: "2024年12月18日のマッチングシステムのリニューアルにより、書類や写真のオンライン提出が可能になり、スタッフとの面談は来所かオンラインかを選べるようになりました（面談は必須です）。また、自分のスマートフォンなどで自宅からお相手の写真やプロフィールの閲覧、お見合いの申込みができます。ただし、マイページの閲覧は自宅のみとされ、電車やカフェなど人目のある場所での閲覧は禁止されています。",
  },
  {
    q: "i-サポの会員数や成婚数はどのくらいですか？",
    a: "岩手県人口問題対策本部の資料では、令和8年8月末時点の会員数は840人（前年同月比93人減）、会員同士の成婚数は12組（同3組増）です。県の別の資料では、会員数は令和5年度1,034人、令和6年度950人、令和7年度813人（1月末現在）と推移しており、県は登録者数に減少傾向がみられるとしています。",
  },
  {
    q: "盛岡市に住んでいると、登録料の助成はありますか？",
    a: "県は30市町村が登録料を助成していると案内していますが、実施市町村の一覧はi-サポの公式サイトに掲載されており、当サイトが確認した2026年12月6日時点では同サイトがメンテナンス中で閲覧できませんでした。盛岡市の公式ページ（令和6年7月22日更新）にも助成の記載はなく、盛岡市の助成の有無は確認できませんでした。盛岡市にお住まいの方は、i-サポ盛岡（019-601-9955）か市の担当窓口にお問い合わせください。",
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
  headline: "岩手県の婚活支援：県の「i-サポ」の料金・入会条件・会員数と、市町村の登録料助成、婚姻件数の推移",
  description: "岩手県の「いきいき岩手」結婚サポートセンター（i-サポ）の料金・入会条件・拠点・会員数と成婚数、市町村の登録料助成、県の結婚新生活支援事業、婚姻件数の推移、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/iwate/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "岩手県の婚活支援（i-サポ）", item: "https://mu-su-bi-ba.com/knowledge/iwate/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeIwate() {
  const perYear = fee / 2;
  const latest = members[members.length - 1];
  const menPerWoman = (latest.men / latest.women).toFixed(1);
  const pref = marriages[0];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "岩手県の婚活支援（i-サポ）" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          岩手県の婚活支援：県の「i-サポ」の料金・入会条件・会員数と、市町村の登録料助成、婚姻件数の推移
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月6日（料金・入会条件・拠点・会員数・助成制度・婚姻件数は同日に岩手県公式サイト、盛岡市・一関市・奥州市・久慈市の公式サイト、e-Statの人口動態統計で確認）</p>

        <CenterStopNotice center="iwate" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />岩手県の公的な婚活支援「i-サポ」は、登録料1万円で2年間利用できます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>「“いきいき岩手”結婚サポートセンター（i-サポ）」は、<strong>盛岡・宮古・奥州</strong>の3センターで会員登録制の1対1の出会いを提供しています。釜石・久慈・二戸・一関では、スタッフが出張する<strong>「おでかけi-サポ」</strong>が月2回開催されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>登録料は<strong>通常{fee.toLocaleString()}円（会員有効期間2年間）</strong>で、<strong>登録後の追加費用はありません</strong>。1年あたりに換算すると{perYear.toLocaleString()}円です（当サイト算出）。県内<strong>30市町村</strong>が登録料の全額または半額を助成しています（令和7年10月1日現在）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>会員数は<strong>840人</strong>、会員同士の成婚数は<strong>12組</strong>です（令和8年8月末時点・岩手県人口問題対策本部の資料）。令和7年度1月末の会員は男性{latest.men}人・女性{latest.women}人で、女性1人に対して男性は約{menPerWoman}人です（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>岩手県の婚姻件数は<strong>令和7年に{pref.y2025.toLocaleString()}組</strong>で、令和元年（{pref.y2019.toLocaleString()}組）から{pct(pref.y2025, pref.y2019)}です（人口動態統計の確定数から当サイト算出）。民間の結婚相談所は、当サイトが料金を確認した22社の1年総額が125,400円〜807,400円です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">i-サポの料金と入会条件</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>運営</td><td className={td}>公益財団法人いきいき岩手支援財団。岩手県、県内全市町村、主要団体と連携して運営（盛岡市の案内）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録料</td><td className={td}>通常1万円。会員有効期間は2年間で、登録後の追加費用はなし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市町村の助成</td><td className={td}>県内30市町村が登録料の全額または半額を助成（令和7年10月1日現在）。申請方法や助成金額は市町村ごとに異なる</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会できる方</td><td className={td}>岩手県にお住まいかお勤めの方、または県外にお住まいでも結婚後にお相手の方と岩手県に居住できる方で、結婚を希望し自ら努力される20歳以上の独身の方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込方法</td><td className={td}>i-サポのホームページから入会申込。ホームページから申し込めない場合は、センターに電話で来所予約することも可能。センターは予約制</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>マッチングの仕組み</td><td className={td}>AIを活用したマッチングシステムでお相手を探し、1対1のお見合いをセッティング。条件面のマッチングに加え、性格診断（全36問）の結果によるタイプ別の閲覧・申込みと、趣味のキーワード検索が可能</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              必要書類やお見合い時の費用負担については、今回確認した県・市の公式ページには記載がありませんでした。i-サポ公式サイト（www.ikiiki-iwate.com）は、当サイトが2026年12月6日に接続を試みた時点でメンテナンス中の表示となっており、内容を確認できませんでした。本ページのi-サポの情報は、岩手県と各市の公式ページの記載にもとづいています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_ISAPO_URL} {...ext}>岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』」</a>（令和6年12月3日更新）・<a href={PREF_JOSEI_URL} {...ext}>岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』登録料助成について」</a>（令和7年10月24日更新）・<a href={MORIOKA_ISAPO_URL} {...ext}>盛岡市「“いきいき岩手”結婚サポートセンター『i‐サポ』」</a>（令和6年7月22日更新）（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">2024年12月のリニューアルで変わった点</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>機能</th><th className={th}>リニューアル前</th><th className={th}>リニューアル後（2024年12月18日〜）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お相手の探し方</td><td className={td}>年齢・年収・居住地などの条件がマッチングした相手のみ閲覧・申込み</td><td className={td}>性格診断の結果による「自分と似ているタイプ」「異なるタイプ」などの閲覧・申込みと、趣味のキーワード検索が可能。条件面でのマッチングも継続</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録手続き</td><td className={td}>必ずセンターに来所し、書類を持参して面談</td><td className={td}>書類・写真のオンライン提出が可能。面談は必須で、来所かオンラインかを選択</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>プロフィールの閲覧</td><td className={td}>センターに来所して専用タブレットで閲覧・申込み</td><td className={td}>自分のスマートフォンなどで自宅から閲覧・申込みが可能（閲覧は自宅のみ。センターでの閲覧も継続）。自宅閲覧での写真の公開・非公開は任意</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              県の案内では、安全に利用するため、マイページを電車やカフェなど人目のある場所で閲覧することは禁止されており、スクリーンショット等の対策もとられていると記載されています。遠方にお住まいの方にとっては、来所の回数を減らせる仕組みになっています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_ISAPO_URL} {...ext}>岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』」</a>（2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">会員数と成婚数の推移</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年度</th><th className={th}>会員数（計）</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>成婚数</th></tr></thead>
                <tbody>
                  {members.map((m) => (
                    <tr key={m.fy} className="border-t border-[#E5DCCF] align-top"><td className={td}>{m.fy}</td><td className={td}>{m.total.toLocaleString()}人</td><td className={td}>{m.men}人</td><td className={td}>{m.women}人</td><td className={td}>{m.seikon}</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>令和8年8月末時点</td><td className={td}>840人（前年同月比 △93人・△10.0％）</td><td className={td}>—</td><td className={td}>—</td><td className={td}>会員同士成婚数 12組（前年同月比 +3組）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              令和5年度〜令和7年度の値は盛岡広域振興局の施策推進方針の資料、令和8年8月末の値は岩手県人口問題対策本部の資料に掲載されたものです。資料によって「成婚数」と「会員同士成婚数」の表記が異なり、集計時点もそろっていないため、年度間の単純な比較には注意が必要です。県は、i-サポの登録者数に減少傾向がみられることから、認知度の向上が必要としています。
            </p>
            <p>
              男女比をみると、令和7年度（1月末現在）の会員は男性{latest.men}人・女性{latest.women}人で、女性1人に対して男性は約{menPerWoman}人です（当サイト算出）。なお、県のi-サポ紹介ページ（令和6年12月3日更新）には「150組以上の成婚カップルが誕生」と記載されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_POLICY_PDF} {...ext}>岩手県「令和8年度における施策推進方針（盛岡広域振興局）」資料2（PDF）</a>・<a href={PREF_JINKO_PDF} {...ext}>岩手県人口問題対策本部「人口動向等について」（令和8年9月15日・PDF）</a>・<a href={PREF_ISAPO_URL} {...ext}>岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』」</a>（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">3つのセンターとおでかけi-サポ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>センター</th><th className={th}>所在地・電話</th><th className={th}>開所時間</th><th className={th}>休所日</th></tr></thead>
                <tbody>
                  {centers.map((c) => (
                    <tr key={c.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{c.name}</td><td className={td}>{c.addr}</td><td className={td}>{c.hours}</td><td className={td}>{c.closed}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              所在地・開所時間は、県のi-サポ紹介ページに掲載された案内図の記載です（i-サポ奥州は奥州市のページでも同じ内容を確認しています）。県の交付金の活用状況（令和8年6月5日現在）では、センターは週7日（宮古・奥州は週6日）開所し、対面での相談、マッチングシステムによる引き合わせ、定期的な出張相談会（おでかけi-サポ）を行うとされています。いずれのセンターも予約制のため、来所の前にオンラインか電話で予約が必要です。
            </p>
            <p>
              おでかけi-サポは、スタッフが出張して会員登録やお相手検索などを行うもので、釜石（しごと・くらしサポートセンター、イオンタウン釜石2階）、久慈（久慈市立中央公民館）、二戸（広域観光物産センター「なにゃーと」）、一関（一関市民センター「なのはなプラザ」）の4会場で月2回開催されています。久慈会場の予約はi-サポ宮古が受け付けていると久慈市が案内しています。開催日時はi-サポ公式サイトに掲載されていますが、上記のとおり当サイトでは確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_ISAPO_URL} {...ext}>岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』」</a>・<a href={OSHU_URL} {...ext}>奥州市の案内</a>・<a href={KUJI_URL} {...ext}>久慈市の案内</a>・<a href={PREF_KOUFUKIN_PDF} {...ext}>岩手県「地域少子化対策重点推進交付金 活用状況」（令和8年6月5日現在・PDF）</a>（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">市町村の登録料助成</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              県の案内では、令和7年10月1日現在、県内30市町村がi-サポの会員登録料の全額または半額を助成しています。実施市町村の一覧はi-サポ公式サイトに掲載されていますが、当サイトの確認時には閲覧できなかったため、当サイトが各市の公式ページで条件を確認できた3市を掲載しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市</th><th className={th}>対象・条件</th><th className={th}>出典</th></tr></thead>
                <tbody>
                  {cityRules.map((c) => (
                    <tr key={c.city} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{c.city}</td>
                      <td className={td}>{c.rule}</td>
                      <td className={td}><a href={c.href} {...ext}>{c.city}公式</a>（{c.updated}）</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              3市とも、i-サポへの入会手続きの際に同意書や必要事項を記入する方式で、奥州市と久慈市は市役所での手続きは不要と案内しています。一関市は宮城県の「みやぎ結婚支援センター（みやマリ）」の入会登録料も一部助成しており、詳しくは<Link href="/knowledge/ichinoseki/" className="underline">一関市の婚活支援</Link>で整理しています。盛岡市の助成の有無は、盛岡市の公式ページに記載がなく、確認できませんでした。上記3市以外の市町村にお住まいの方は、お住まいの市町村の担当窓口かi-サポにお問い合わせください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_JOSEI_URL} {...ext}>岩手県「“いきいき岩手”結婚サポートセンター『i‐サポ』登録料助成について」</a>、<a href={ICHINOSEKI_JOSEI_URL} {...ext}>一関市</a>・<a href={OSHU_URL} {...ext}>奥州市</a>・<a href={KUJI_URL} {...ext}>久慈市</a>・<a href={MORIOKA_ISAPO_URL} {...ext}>盛岡市</a>の各公式ページ（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">県主催の出会いイベントと盛岡市の取組み</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>岩手県は、県北・県南・県央・沿岸の各エリアで出会いイベントを開催しています。令和7年度の4回の結果は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>エリア</th><th className={th}>イベント</th><th className={th}>参加者</th><th className={th}>カップル成立</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top"><td className={td}>{e.date}</td><td className={td}>{e.area}</td><td className={td}>{e.name}</td><td className={td}>男性{e.men}名・女性{e.women}名</td><td className={td}>{e.couples}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              カップル成立数はイベント当日の数で、交際や成婚の数ではありません。県の資料（令和8年9月15日）では、令和8年度の県主催出会いイベントは12月以降に開催予定とされています。また、令和8年度は、i-サポ会員限定のスキルアップセミナー（全4回・2026年9月5日〜11月14日）の開催が案内されていました。
            </p>
            <p>
              盛岡市では、市の「こども・子育て支援事業」として、いわて結婚支援センターが実施する「盛岡であい応援プロジェクト」（結婚相談会やマッチングイベントなど）に令和8年度は470,000円の補助が決定しています。イベントの日程や参加条件は、市のページには記載されていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_EVENT_R7_URL} {...ext}>岩手県「令和7年度 県主催～縁結びイベントのお知らせ～」</a>・<a href={PREF_EVENT_INFO_URL} {...ext}>岩手県「結婚支援イベント情報」</a>（令和8年8月5日更新）・<a href={PREF_JINKO_PDF} {...ext}>岩手県人口問題対策本部「人口動向等について」（PDF）</a>・<a href={MORIOKA_R8_URL} {...ext}>盛岡市「令和8年度盛岡市こども・子育て支援事業が決定しました」</a>（令和8年11月19日更新）（いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚後の支援：県の結婚新生活支援事業</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（令和8年度）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象世帯</td><td className={td}>令和8年1月1日〜令和9年3月31日に入籍／夫婦の所得の合計が500万円未満（奨学金を返還している世帯は年間返済額を控除）／夫婦ともに婚姻日の年齢が39歳以下／市町村の要件を満たす／家事育児参画促進講座または市町村が指定する講習会等を受講</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助上限</td><td className={td}>夫婦ともに39歳以下：上限30万円（新居の住宅費と引越費用）。夫婦ともに29歳以下：上限70万円（住宅費・引越費用の上限60万円＋県独自上乗せのその他新生活に必要な経費10万円）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>実施市町村</td><td className={td}>30市町村（下記）。一部市町村では入籍日等の要件や補助金額が異なる場合あり</td></tr>
                </tbody>
              </table>
            </div>
            <p className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-xl p-4">{shinseikatsuTowns.join("・")}</p>
            <p>
              県のページに掲載された令和8年度の実施市町村に、盛岡市は含まれていません。申請先はお住まいの市町村です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_SHINSEIKATSU_URL} {...ext}>岩手県「結婚新生活支援事業」</a>（令和8年12月2日更新・2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">岩手県の婚姻件数の推移（人口動態統計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>令和元年（2019年）</th><th className={th}>令和6年（2024年）</th><th className={th}>令和7年（2025年）</th><th className={th}>令和元年比（当サイト算出）</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{m.name}</td><td className={td}>{m.y2019.toLocaleString()}組</td><td className={td}>{m.y2024.toLocaleString()}組</td><td className={td}>{m.y2025.toLocaleString()}組</td><td className={td}>{pct(m.y2025, m.y2019)}</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>全国（参考）</td><td className={td}>{national.y2019.toLocaleString()}組</td><td className={td}>—</td><td className={td}>{national.y2025.toLocaleString()}組</td><td className={td}>{pct(national.y2025, national.y2019)}</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              岩手県の婚姻件数は、令和元年の{pref.y2019.toLocaleString()}組から令和7年は{pref.y2025.toLocaleString()}組となり、{pct(pref.y2025, pref.y2019)}です。同じ期間の全国は{pct(national.y2025, national.y2019)}で、岩手県の減少幅は全国より大きくなっています（いずれも当サイト算出）。人口千人あたりの婚姻率は、令和7年に岩手県2.9・全国4.1、令和元年は岩手県3.7・全国4.8です。
            </p>
            <p>
              市別では、表に掲載した7市はいずれも令和元年より減少しています。盛岡市は令和6年の946組から令和7年は1,021組に増えていますが、令和元年の水準には戻っていません。婚姻件数は地域の婚姻全体の数で、i-サポなどの婚活支援の成果だけを表す数値ではありません。表の7市は令和7年の婚姻件数が100組以上の市を当サイトが抜き出したものです。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（03岩手県）<a href={ESTAT_T2_2025} {...ext}>令和7年</a>・<a href={ESTAT_T2_2024} {...ext}>令和6年</a>・<a href={ESTAT_T2_2019} {...ext}>令和元年</a>、同 中巻 総覧 第1表 <a href={ESTAT_T1_2025} {...ext}>令和7年</a>・<a href={ESTAT_T1_2019} {...ext}>令和元年</a>（e-Stat、いずれも2026年12月6日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">近隣県のセンター・民間の結婚相談所との費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス・条件</th><th className={th}>登録費用の目安</th><th className={th}>登録の有効期間</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>i-サポ（通常）</td><td className={td}>10,000円（1年あたり換算5,000円）</td><td className={td}>2年</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>i-サポ・奥州市／久慈市／一関市在住（市の助成を利用）</td><td className={td}>実質0円（条件あり。久慈市は予算の範囲内）</td><td className={td}>2年</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/akita/" className="text-[#A08447] underline">秋田県「あきた結婚支援センター」</Link></td><td className={td}>10,000円</td><td className={td}>2年</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/aomori/" className="text-[#A08447] underline">青森県「AI（あい）であう」</Link></td><td className={td}>10,000円（県内在住。弘前市と県外は12,000円）</td><td className={td}>2年</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/yamagata/" className="text-[#A08447] underline">山形県「Aiナビやまがた」</Link></td><td className={td}>5,000円/年</td><td className={td}>1年</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              上の表は、公式に公表されている登録料と市の助成内容から当サイトが整理した目安です。i-サポの登録料は秋田県・青森県のセンターと同じ水準で、全額を助成する市町村では実質無料になります。お見合いの際の交通費や飲食代などの扱いは、当サイトでは確認できませんでした。
            </p>
            <p>
              民間の結婚相談所は、費用がかかる代わりに、担当者がお相手を提案したり、交際中の相談に継続的に応じたりするところが多くあります。i-サポは会員数が840人（令和8年8月末）で、男性会員が女性会員の約{menPerWoman}倍という構成のため、公的センターと民間の結婚相談所やオンライン型の結婚相談所を併用する方法もあります。費用と支援の手厚さのどちらを重視するかを整理したうえで比較することをおすすめします。選び方は<Link href="/knowledge/how-to-choose/" className="underline">結婚相談所の選び方</Link>、入会から成婚までの流れは<Link href="/knowledge/flow/" className="underline">結婚相談所の流れ</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。各社の料金は<Link href="/compare/" className="underline">料金比較</Link>で整理しています。秋田県・青森県・山形県のセンターの料金は、当サイトの各ページで各公式サイトの情報を確認した内容です。料金や助成の内容は変更される場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ehime/" className={pill}>愛媛県の婚活支援（えひめ結婚支援センター）</Link>
            <Link href="/knowledge/kanazawa/" className={pill}>金沢市の婚活支援</Link>
            <Link href="/knowledge/himeji/" className={pill}>姫路市の婚活支援</Link>
            <Link href="/knowledge/sendai/" className={pill}>仙台の婚活支援（みやマリ！・仙台市）</Link>
            <Link href="/knowledge/ichinoseki/" className={pill}>一関市の婚活支援</Link>
            <Link href="/knowledge/aomori/" className={pill}>青森県の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/hachinohe/" className={pill}>八戸市の婚活支援</Link>
            <Link href="/knowledge/akita/" className={pill}>あきた結婚支援センター（秋田県）</Link>
            <Link href="/knowledge/yamagata/" className={pill}>山形県の結婚支援（Aiナビやまがた）</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の流れ</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
            <Link href="/knowledge/" className={pill}>結婚相談所の基礎知識</Link>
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

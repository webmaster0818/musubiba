import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-01 確認）。
// ・市の「結婚への支援」事業（県央ネットやまなし主催の大規模婚活イベント「12市町特産品de婚活」1月31日開催、終了した「結婚式場の豪華スイーツ婚活」2月15日・「美味しい料理ビュッフェ恋活」3月1日、県の20代初期費用支援の案内）：甲府市「『結婚への支援』事業」（2026年11月24日更新）
// ・甲府市結婚新生活支援事業補助金（令和8年度。婚姻届の受理期間・年齢・所得・5年以上の居住意思・講座等の受講要件・対象費用・最大30万円／60万円・1,000円未満切捨て・申請の1か月以上前の申込フォーム入力・約2週間で連絡・提出先 連携共創課 自治体連携係・提出期限 令和9年2月26日）：甲府市「新婚世帯の新生活にかかる費用を支援します」（2026年9月30日更新）
// ・令和8年度地域少子化対策重点推進交付金事業実施計画（甲府市。婚姻件数735件・婚姻率4.05（R5）、県央ネットやまなし婚活支援事業 総事業費1,357,000円・交流イベント定員30名（20代）・大規模婚活イベント定員100名（20〜40代）・マッチング目標20組、農業体験婚活ツアー 総事業費1,892,000円・参加者23人（R7年度）・マッチング4組（R6年度）、結婚新生活支援事業 総事業費35,749,000円・新規見込77世帯（うち29歳以下49世帯）・継続見込30世帯・令和7年度の申請 12月まで実績37世帯／見込87世帯・R6支給実績率96%・本事業の認知度56%（R6））：甲府市 同ページ添付「令和8年度地域少子化対策重点推進交付金事業実施計画」（PDF）
// ・「12市町特産品de婚活」（2027年1月31日・イオンモール甲府昭和3階イオンホール・参加費 男性3,000円 女性1,000円・男性は抽選で締切1月19日、抽選結果1月22日・女性は先着順）：県央ネットやまなしポータルサイト「大規模婚活イベント『12市町特産品de婚活』」（2026年11月24日更新）
// ・同イベントの対象（構成12市町に在住・在勤の25〜45歳の独身男女）・募集人数（男女各60名）・主催者電話（055-237-5319 甲府市連携共創課）：同ページの「申込専用フォーム」リンク先（運営事業者の告知ページ）
// ・「結婚式場の豪華スイーツ婚活」（2026年2月15日・ベルクラシック甲府・男性5,000円 女性1,000円）：同ポータル（2026年1月20日更新）
// ・「美味しい料理ビュッフェ恋活」（2026年3月1日・TheCAFE L.D.K・男性6,000円 女性1,000円・20代中心）：同ポータル（2026年1月20日更新）
// ・ライフデザインセミナー（オンライン・無料・動画配信）：同ポータル（2026年3月5日更新）
// ・農業婚活ツアー（2026年2月14日・男女各15名・参加料金 男女とも5,000円・男性は県央ネット圏域内の農業従事者・集合 甲州市役所）：婚活やまなし「農業婚活ツアー（いちご狩り＆豪華ランチde婚活）」（2026年2月20日更新）
// ・婚活やまなし「甲府市」地域のイベント掲載（11件、うち2026年12月1日以降の開催8件）：婚活やまなし「甲府市」イベント一覧（2026年12月1日閲覧時点）
// ・甲府市の4事業と担当課（結婚新生活支援事業・空き家バンク活用促進助成金・“婚活×農業”マッチングツアー・結婚への支援（県央ネットやまなし連携事業））：山梨県「令和８年度 市町村結婚支援事業一覧表」（PDF）
// ・市町村の結婚相談窓口一覧（令和8年度）に甲府市の掲載なし：山梨県「市町村の結婚相談・お見合い登録事業窓口一覧表（令和８年度）」（PDF）
// ・空き家バンク活用促進助成金（買い主の改修工事費 3分の1・上限30万円、子育て世帯・新婚世帯・移住世帯は上限40万円、居住誘導区域内かつ子育て世帯等またはまちなかエリア内は上限50万円・5年以上定住・自治会加入）：甲府市「甲府市空き家バンク活用促進助成制度をぜひご活用ください」（2026年4月1日更新）
// ・記念撮影用ウェディングボード（本庁舎2階市民課窓口・利用時間）：甲府市「記念撮影用ウェディングボードを設置しています」（2024年11月21日更新）
// ・婚姻件数・婚姻率（令和2〜6年、甲府市・山梨県・県内13市）：山梨県「令和2年〜令和6年 人口動態統計」第2表 人口動態実数・率、市町村・保健所別（令和6年分は2026年2月9日更新）。県内13市の順位は当サイト算出
// ・全国の婚姻率（令和2〜6年）：山梨県「令和6年人口動態統計」第45表 婚姻数・率、年次別－全国、山梨県
// ・年齢5歳階級別・男女別の未婚者数（甲府市・山梨県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
// ・対象結婚相談所18件（令和8年11月12日時点）：婚活やまなし「【20代応援】婚活スタート！最大10万円サポート」（2026年11月12日更新）掲載の対象結婚相談所一覧（PDF）
// ・やまなし縁結び応援センターの所在地（甲府市丸の内1-20-8 山梨中央銀行）・電話：婚活やまなし「やまなし縁結び応援ネットワーク」（2026年9月17日更新）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・当サイトDBの相談所：data-agencies-yamanashi.json は存在せず、山梨県の相談所はDBに未収録（2026-12-01 確認）

const CITY = "https://www.city.kofu.lg.jp";
const CITY_KEKKON_URL = `${CITY}/k023/p002007.html`;
const CITY_SHINSEIKATSU_URL = `${CITY}/k023/p001898.html`;
const CITY_PLAN_PDF = `${CITY}/documents/31225/r8syousikataisakukeikaku.pdf`;
const CITY_YOUKOU_PDF = `${CITY}/documents/31225/r8kokkonnyoukou.pdf`;
const CITY_AKIYA_URL = `${CITY}/k075/p001663.html`;
const CITY_WEDDING_URL = `${CITY}/k027/p000123.html`;
const KENOU_EVENT_URL = "https://kenounetyamanashi.jp/event/180.html";
const KENOU_SWEETS_URL = "https://kenounetyamanashi.jp/event/159.html";
const KENOU_KOIKATSU_URL = "https://kenounetyamanashi.jp/event/160.html";
const KENOU_LIFEDESIGN_URL = "https://kenounetyamanashi.jp/event/164.html";
const KENOU_ENTRY_URL = "https://www.wincere2012.com/marriage2027-01-31/";
const PORTAL_AGRI_URL = "https://www.pref.yamanashi.jp/kekkon-portal/event/kaisai/20260214-1759-1.html";
const PORTAL_KOFU_URL = "https://www.pref.yamanashi.jp/kekkon-portal/event/kofu.html";
const PORTAL_SUPPORT_URL = "https://www.pref.yamanashi.jp/kekkon-portal/jigyo/oshirase/oshirase097.html";
const PORTAL_NETWORK_URL = "https://www.pref.yamanashi.jp/kekkon-portal/enmusubi-ouen-nw.html";
const PREF_CITY_LIST_PDF = "https://www.pref.yamanashi.jp/documents/40109/r8kekkonshienjigyou.pdf";
const PREF_MADOGUCHI_PDF = "https://www.pref.yamanashi.jp/documents/40109/r8kekkonsoudanmadoguchi.pdf";
const PREF_DOUTAI_R6_URL = "https://www.pref.yamanashi.jp/imuka/r6doutai.html";
const PREF_DOUTAI_INDEX_URL = "https://www.pref.yamanashi.jp/imuka/kouseitoukei.html";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 山梨県「人口動態統計」第2表（市町村・保健所別）と第45表（全国）から転記。婚姻率は人口千対
const marriages = [
  { year: "令和2年（2020年）", kofu: 874, kofuRate: "4.73", pref: 3182, prefRate: "4.01", japanRate: "4.3" },
  { year: "令和3年（2021年）", kofu: 823, kofuRate: "4.47", pref: 2974, prefRate: "3.77", japanRate: "4.1" },
  { year: "令和4年（2022年）", kofu: 822, kofuRate: "4.49", pref: 2875, prefRate: "3.67", japanRate: "4.1" },
  { year: "令和5年（2023年）", kofu: 735, kofuRate: "4.05", pref: 2763, prefRate: "3.56", japanRate: "3.9" },
  { year: "令和6年（2024年）", kofu: 772, kofuRate: "4.30", pref: 2781, prefRate: "3.62", japanRate: "4.0" },
];

// 令和6年の婚姻率（人口千対）上位3市。山梨県「令和6年人口動態統計」第2表の13市の値を当サイトで並べ替え
const cityRank2024 = [
  { city: "甲府市", count: 772, rate: "4.30" },
  { city: "甲斐市", count: 316, rate: "4.25" },
  { city: "中央市", count: 121, rate: "4.20" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。un=未婚、base=総数−配偶関係不詳
const census = {
  ages: ["25〜29歳", "30〜34歳", "35〜39歳", "40〜44歳", "45〜49歳"],
  kofu: {
    m: { un: [2881, 1993, 1674, 1652, 1830], base: [4010, 4333, 4772, 5683, 6880] },
    f: { un: [2307, 1359, 1121, 1020, 1136], base: [3816, 4197, 4891, 5638, 6744] },
  },
  yamanashi: {
    m: { un: [12852, 9279, 7695, 7278, 7938], base: [17240, 18473, 20829, 24127, 29000] },
    f: { un: [9563, 5839, 4496, 4038, 4227], base: [15657, 17234, 20034, 23554, 27975] },
  },
  japan: {
    m: { un: [2009359, 1440358, 1197991, 1154540, 1254286], base: [2757206, 3041719, 3468049, 3971525, 4619747] },
    f: { un: [1720868, 1070318, 822942, 769440, 813608], base: [2756563, 3036367, 3481229, 3967712, 4630911] },
  },
};

const pct = (un: number, base: number) => ((un / base) * 100).toFixed(1);
const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);

export const metadata: Metadata = {
  title: "甲府市で結婚相談所を探す方へ｜新婚世帯への補助最大60万円・県央12市町の婚活イベントと婚姻率",
  description:
    "甲府市の結婚支援は、新婚世帯に最大60万円を補助する結婚新生活支援事業と、県央ネットやまなし12市町の婚活イベントが中心です。市の婚姻件数・婚姻率（令和6年は県内13市で最高）、国勢調査の未婚率、民間の結婚相談所との費用の違いを公式統計で整理しています。",
  alternates: { canonical: "/knowledge/kofu/" },
};

const faqs = [
  {
    q: "甲府市に市営の結婚相談所はありますか？",
    a: "山梨県の「市町村の結婚相談・お見合い登録事業窓口一覧表（令和8年度）」に掲載されている6市町に甲府市は含まれておらず、2026年12月1日時点で、甲府市の公式サイトでも市が運営する結婚相談所は確認できませんでした。甲府市の結婚支援は、新婚世帯への結婚新生活支援事業補助金と、県央ネットやまなし（12市町）の婚活イベント・農業婚活ツアーが中心です。無料で結婚の相談をしたい場合は、甲府市丸の内にある山梨県の「やまなし縁結び応援センター」（予約制）を利用できます。",
  },
  {
    q: "甲府市の結婚新生活支援事業補助金はいくらですか？",
    a: "令和8年度は、令和8年1月1日から令和9年2月26日までに婚姻届が受理され、結婚した日に夫婦ともに39歳以下、新婚世帯の合計所得が500万円未満の世帯などが対象です。補助額は1世帯あたり最大30万円で、結婚した日に夫婦とも29歳以下の場合は最大60万円です。対象は令和8年4月1日から令和9年2月26日までに支払った住居費（住宅購入費・リフォーム費用・家賃・敷金・礼金・仲介手数料）と引越費用です。夫婦それぞれがライフデザイン支援講座などの受講（動画視聴を含む）をしていることも要件です。",
  },
  {
    q: "結婚新生活支援事業補助金は、いつまでに何をすればよいですか？",
    a: "提出期限は令和9年2月26日です。市のページでは、申請する方は申請の1か月以上前までに申込フォームへ入力するよう案内されており、入力後、市の担当者から約2週間で連絡があります。予算がなくなった場合は期限前に受付を終了することがあります。提出先は甲府市 連携共創課 自治体連携係で、郵送または持参で提出します。",
  },
  {
    q: "甲府市で参加できる公的な婚活イベントの予定はありますか？",
    a: "県央ネットやまなし（甲府市など12市町）主催の大規模婚活イベント「12市町特産品de婚活」が、2027年1月31日（日）にイオンモール甲府昭和（昭和町）で開かれます。対象は12市町に在住・在勤の25〜45歳の独身男女で、募集は男女各60名、参加費は男性3,000円・女性1,000円です。男性は抽選で申込締切は1月19日、女性は先着順です。",
  },
  {
    q: "20代の甲府市民は、山梨県の結婚相談所の初期費用支援を使えますか？",
    a: "使えます。山梨県内に在住または在勤し、入会時点で20歳以上29歳以下の未婚の方が、令和8年7月1日から令和9年2月28日までに県に登録された民間結婚相談所へ新規入会すると、入会料・登録料などの初期費用が最大10万円減額されます。甲府市の「結婚への支援」のページでもこの制度が案内されています。制度の詳細は当サイトの山梨県のページで整理しています。",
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
  headline: "甲府市で結婚相談所を探す方へ：市の結婚新生活支援事業補助金、県央ネットやまなし12市町の婚活イベント、甲府市の婚姻件数・未婚率と民間の結婚相談所との比較",
  description:
    "甲府市の結婚新生活支援事業補助金（最大60万円・30万円）、県央ネットやまなし12市町の婚活イベントと農業婚活ツアー、人口動態統計による甲府市の婚姻件数・婚姻率、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-01",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kofu/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "甲府市の結婚相談所と婚活支援", item: "https://mu-su-bi-ba.com/knowledge/kofu/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeKofu() {
  const first = marriages[0];
  const last = marriages[marriages.length - 1];
  const diff = first.kofu - last.kofu;
  const diffPct = ((diff / first.kofu) * 100).toFixed(1);
  const sharePct = ((last.kofu / last.pref) * 100).toFixed(1);
  const unMen = sum(census.kofu.m.un);
  const unWomen = sum(census.kofu.f.un);
  const censusRows = [
    { label: "甲府市", d: census.kofu },
    { label: "山梨県", d: census.yamanashi },
    { label: "全国", d: census.japan },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "甲府市の結婚相談所と婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          甲府市で結婚相談所を探す方へ｜市の結婚新生活支援事業補助金、県央ネットやまなし12市町の婚活イベント、甲府市の婚姻件数・未婚率と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月29日（甲府市内の開催予定を婚活やまなしで確認）。前回更新: 2026年12月1日（甲府市の結婚支援・補助金・実施計画、県央ネットやまなしのイベント、山梨県の市町村結婚支援事業一覧・人口動態統計、婚活やまなしの掲載は、同日に各公式サイトで確認。未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />甲府市の公的な結婚支援は、新婚世帯への補助と県央12市町の婚活イベントが中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>甲府市は、市内で新生活を始めた新婚世帯の住居費・引越費用を<strong>最大60万円</strong>（夫婦とも29歳以下。それ以外は最大30万円）補助しています。令和8年度の提出期限は<strong>令和9年2月26日</strong>で、申請の<strong>1か月以上前</strong>に申込フォームへの入力が必要です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>出会いの場は、甲府市が事業者との契約を担う<strong>県央ネットやまなし（12市町）</strong>の婚活イベントです。次回は<strong>2027年1月31日</strong>の「12市町特産品de婚活」（25〜45歳・男女各60名）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>甲府市の令和6年の婚姻件数は{last.kofu}件、婚姻率（人口千対）は{last.kofuRate}で、<strong>県内13市で最も高い値</strong>でした（当サイト算出の順位）。令和2年の{first.kofu}件からは{diff}件（{diffPct}%）減っています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市営の結婚相談所は確認できませんでした（2026年12月1日時点）。担当者から継続してお相手の紹介を受けたい場合は民間の結婚相談所が選択肢になり、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">甲府市の結婚支援事業の一覧（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>山梨県の「令和8年度 市町村結婚支援事業一覧表」に、甲府市の事業として次の4つが掲載されています。担当課が事業ごとに分かれている点が甲府市の特徴です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>事業</th><th className={th}>内容</th><th className={th}>担当課・電話</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚新生活支援事業</td><td className={td}>39歳以下の新婚世帯の住居費・引越費用を補助（最大60万円・30万円）</td><td className={td}>企画部 財政経営室 連携共創課 自治体連携係／055-237-5319</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>甲府市空き家バンク活用促進助成金</td><td className={td}>空き家バンク登録物件を購入した新婚世帯などの改修工事費を補助</td><td className={td}>まちづくり部 まちづくり総室 空き家対策課／055-237-5350</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>“婚活×農業”マッチングツアー</td><td className={td}>県央ネットやまなし圏域の農業従事男性とのツアー型の婚活イベント</td><td className={td}>産業部 農林振興室 就農支援課／055-241-5616</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚への支援（県央ネットやまなし連携事業）</td><td className={td}>12市町の住民を対象とする婚活・交流イベント</td><td className={td}>企画部 財政経営室 連携共創課／055-237-5319</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              一方、県の「市町村の結婚相談・お見合い登録事業窓口一覧表（令和8年度）」に掲載されている6市町に甲府市は含まれていません。甲府市の公式サイトでも、市が運営する結婚相談の窓口やお見合いの仲介は確認できませんでした（2026年12月1日時点）。結婚に関する無料の相談先としては、山梨県の委託で運営される「やまなし縁結び応援センター」が甲府市丸の内1-20-8（山梨中央銀行）にあります（相談窓口 070-7373-1881・予約制）。センターの業務内容と、20代向けの民間結婚相談所の初期費用支援（最大10万円）は、<Link href="/knowledge/yamanashi/" className="text-[#A08447] underline">山梨県の結婚支援のページ</Link>で整理しています。初期費用支援の対象結婚相談所は、令和8年11月12日時点の県の一覧で18件です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_CITY_LIST_PDF} {...ext}>山梨県「令和８年度 市町村結婚支援事業一覧表」（PDF）</a>・<a href={PREF_MADOGUCHI_PDF} {...ext}>山梨県「市町村の結婚相談・お見合い登録事業窓口一覧表（令和８年度）」（PDF）</a>・<a href={PORTAL_NETWORK_URL} {...ext}>婚活やまなし「やまなし縁結び応援ネットワーク」（2026年9月17日更新）</a>・<a href={PORTAL_SUPPORT_URL} {...ext}>婚活やまなし「【20代応援】婚活スタート！最大10万円サポート」（2026年11月12日更新）</a>（いずれも2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">甲府市結婚新生活支援事業補助金（令和8年度・最大60万円）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              甲府市は、新婚世帯の新生活にかかる住居費と引越費用を補助しています。制度の内容は次のとおりです（2026年9月30日更新の市公式ページより）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚姻の時期</td><td className={td}>令和8年1月1日から令和9年2月26日までに婚姻届を提出し、受理されていること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>年齢・所得</td><td className={td}>結婚した日に夫婦ともに39歳以下、新婚世帯の合計所得が500万円未満（貸与型奨学金を返済している場合は返済額を差し引ける場合あり）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>居住の要件</td><td className={td}>申請時に夫婦ともに申請する住宅の住所で甲府市に住民登録していること、申請日から5年以上甲府市に住み続ける意思があること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座等の受講</td><td className={td}>夫婦それぞれが令和8年4月1日から申請日までに、ライフデザイン支援講座・プレコンセプションに関する講座・医療機関への妊娠・出産に関する相談・共家事・共育て講座のいずれかを受講（動画視聴を含む）または実施していること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>その他の主な要件</td><td className={td}>市税の滞納がないこと、公的制度による家賃補助を受けていないこと、過去に同じ制度の補助を受けていないこと（他の自治体を含む）など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象費用</td><td className={td}>令和8年4月1日から令和9年2月26日までに支払った住居費（住宅購入費（土地代を除く）・リフォーム費用・家賃（共益費を含み駐車場代を除く）・敷金・礼金・仲介手数料）と引越費用。勤務先の住宅手当分は差し引く</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助額</td><td className={td}>1世帯あたり最大30万円。結婚した日に夫婦とも29歳以下の場合は最大60万円（1,000円未満切り捨て）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請の流れ</td><td className={td}>申請の1か月以上前までに申込フォームへ入力 → 約2週間で市の担当者から連絡 → 必要書類を郵送または持参（連携共創課 自治体連携係）。提出期限は令和9年2月26日。予算がなくなった場合は期限前に受付終了の場合あり</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の「令和8年度地域少子化対策重点推進交付金事業実施計画」では、この事業の令和8年度の総事業費は35,749,000円で、新規の申請を77世帯（うち夫婦とも29歳以下49世帯）、前年度からの継続補助を30世帯と見込んでいます。令和7年度の申請は、12月までの実績が37世帯、年度全体の見込みが87世帯と記載されています。計画には、令和6年度の支給実績が見込みの96%だったこと、市のアンケートでの本事業の認知度が56%（令和6年度）だったことも記載されています。結婚を予定している方は、制度を知らないまま期限を過ぎることのないよう、婚姻届の提出前後から要件を確認しておくことをおすすめします。
            </p>
            <p>
              また、甲府市空き家バンクに登録された空き家を購入し、自ら住むために改修する場合は、改修工事費の3分の1（上限30万円）が助成されます。新婚世帯・子育て世帯・移住世帯は上限が40万円、さらに居住誘導区域内やまちなかエリア内の空き家では上限が50万円になります（5年以上の定住・自治会への加入などが要件）。結婚新生活支援事業補助金とは、空き家バンクの助成金の対象となったリフォーム費用を重ねて使えない点にご注意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SHINSEIKATSU_URL} {...ext}>甲府市「新婚世帯の新生活にかかる費用を支援します」（2026年9月30日更新）</a>・<a href={CITY_YOUKOU_PDF} {...ext}>「令和8年度甲府市結婚新生活支援事業補助金交付要綱」（PDF）</a>・<a href={CITY_PLAN_PDF} {...ext}>「令和8年度地域少子化対策重点推進交付金事業実施計画」（PDF）</a>・<a href={CITY_AKIYA_URL} {...ext}>甲府市「甲府市空き家バンク活用促進助成制度をぜひご活用ください」（2026年4月1日更新）</a>（いずれも2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">県央ネットやまなし12市町の婚活イベントと農業婚活ツアー</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              県央ネットやまなしは、甲府市・韮崎市・南アルプス市・甲斐市・笛吹市・北杜市・山梨市・甲州市・中央市・昭和町・市川三郷町・富士川町の12市町で構成する連携中枢都市圏です。婚活イベントは甲府市が費用を負担し、事業者との契約も甲府市が担い、各市町が広報と当日の受付を分担しています（市の実施計画より）。2026年12月1日時点で募集中のイベントは次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>「12市町特産品de婚活」</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2027年1月31日（日）12時45分〜16時30分</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>イオンモール甲府昭和 3階 イオンホール（昭和町）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象・募集人数</td><td className={td}>12市町に在住・在勤の25〜45歳の独身男女。男女各60名</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費</td><td className={td}>男性3,000円、女性1,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み</td><td className={td}>男性は抽選（締切1月19日（火）、抽選結果は1月22日（金）前後に連絡）。女性は先着順で定員になり次第終了。申込専用フォームまたはメール</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              令和7年度には、「結婚式場の豪華スイーツ婚活」（2026年2月15日・ベルクラシック甲府・参加費 男性5,000円／女性1,000円）と、20代中心の「美味しい料理ビュッフェ恋活」（2026年3月1日・参加費 男性6,000円／女性1,000円）が開かれました。令和8年度の実施計画では、20代向けの交流イベント（定員30名）と20〜40代向けの大規模婚活イベント（定員100名、マッチング20組が目標）を各年1回開く予定とされており、今回の「12市町特産品de婚活」は計画の定員を上回る男女各60名で募集されています。結婚新生活支援事業補助金の受講要件に使えるライフデザインセミナーも、県央ネットやまなしのサイトで動画が配信されています（参加無料・申込制）。
            </p>
            <p>
              甲府市の就農支援課が担当する農業婚活ツアーは、圏域内で農業に従事する男性と、農業や移住に関心のある女性（県内外を問わない）を対象とする企画です。令和7年度は2026年2月14日に「いちご狩り＆豪華ランチde婚活」（男女各15名・参加料金 男女とも5,000円・甲州市役所集合）として開かれました。実施計画には、令和7年度の参加者が23人、令和6年度のマッチングが4組だったことが記載されています。令和8年度の開催日は、2026年12月1日時点で確認できませんでした。
            </p>
            <p>
              このほか、山梨県の婚活サイト「婚活やまなし」で地域を「甲府市」に絞ると、2027年の開催分として、1月9日（土）の「ラペ婚」と1月17日（日）の「明日をになう若人の会 新春マッチングイベント」の2件が掲載されています（2026年12月29日閲覧時点）。県主催の「やまなし恋フェス in 峡中エリア」（12月13日）は終了しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KENOU_EVENT_URL} {...ext}>県央ネットやまなし「大規模婚活イベント『12市町特産品de婚活』」（2026年11月24日更新）</a>・<a href={KENOU_ENTRY_URL} {...ext}>同ページの申込専用フォーム（運営事業者の告知ページ。対象・募集人数）</a>・<a href={KENOU_SWEETS_URL} {...ext}>「結婚式場の豪華スイーツ婚活」</a>・<a href={KENOU_KOIKATSU_URL} {...ext}>「美味しい料理ビュッフェ恋活」</a>・<a href={KENOU_LIFEDESIGN_URL} {...ext}>「ライフデザインセミナー」</a>・<a href={PORTAL_AGRI_URL} {...ext}>婚活やまなし「農業婚活ツアー（いちご狩り＆豪華ランチde婚活）」（2026年2月20日更新）</a>・<a href={PORTAL_KOFU_URL} {...ext}>婚活やまなし「甲府市」のイベント一覧</a>・<a href={CITY_KEKKON_URL} {...ext}>甲府市「『結婚への支援』事業」（2026年11月24日更新）</a>・<a href={CITY_PLAN_PDF} {...ext}>甲府市「令和8年度地域少子化対策重点推進交付金事業実施計画」（PDF）</a>（いずれも2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">甲府市の婚姻件数・婚姻率の推移（人口動態統計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              山梨県が公表している人口動態統計（第2表 市町村・保健所別）から、甲府市と山梨県の婚姻件数・婚姻率を転記しました。婚姻率は人口千人あたりの婚姻件数です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>甲府市 婚姻件数</th><th className={th}>甲府市 婚姻率</th><th className={th}>山梨県 婚姻件数</th><th className={th}>山梨県 婚姻率</th><th className={th}>全国 婚姻率</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.year} className="border-t border-[#E5DCCF]"><td className={td}>{m.year}</td><td className={td}>{m.kofu}件</td><td className={td}>{m.kofuRate}</td><td className={td}>{m.pref.toLocaleString()}件</td><td className={td}>{m.prefRate}</td><td className={td}>{m.japanRate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              甲府市の婚姻件数は、令和2年の{first.kofu}件から令和6年の{last.kofu}件へ{diff}件減りました（当サイトの計算で{diffPct}%減）。令和5年の{marriages[3].kofu}件から令和6年はやや増えています。令和6年に山梨県全体で届け出られた婚姻{last.pref.toLocaleString()}件のうち、甲府市は{sharePct}%を占めます（当サイト算出）。
            </p>
            <p>
              婚姻率は各年とも山梨県の値を上回っており、令和6年の{last.kofuRate}は全国（{last.japanRate}）も上回っています。令和6年の県内13市の婚姻率を当サイトで並べると、上位は次のとおりで、甲府市が最も高い値でした（町村を含めると、中巨摩郡などの郡の値が甲府市を上回ります）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>順位（13市中）</th><th className={th}>市</th><th className={th}>婚姻件数</th><th className={th}>婚姻率</th></tr></thead>
                <tbody>
                  {cityRank2024.map((c, i) => (
                    <tr key={c.city} className="border-t border-[#E5DCCF]"><td className={td}>{i + 1}位</td><td className={td}>{c.city}</td><td className={td}>{c.count}件</td><td className={td}>{c.rate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              なお、甲府市役所本庁舎2階の市民課窓口には、婚姻届を提出する方の記念撮影用のウェディングボードが設けられています（平日8時30分〜17時15分、日曜窓口の開設日も利用可）。撮影は同伴者または自撮りで行い、婚姻届は受理後に返却されないため、撮影は提出前に行うよう案内されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_DOUTAI_R6_URL} {...ext}>山梨県「令和6年人口動態統計」第2表・第45表（2026年2月9日更新）</a>・<a href={PREF_DOUTAI_INDEX_URL} {...ext}>山梨県「保健・衛生に関する統計（人口動態統計）」の令和2〜5年分の第2表</a>・<a href={CITY_WEDDING_URL} {...ext}>甲府市「記念撮影用ウェディングボードを設置しています」（2024年11月21日更新）</a>（いずれも2026年12月1日確認）。婚姻率は県の表の値を小数第2位に四捨五入（全国は第45表の表示どおり）しています。13市の順位と甲府市の占める割合は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">国勢調査でみる甲府市の年代別の未婚率</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査から、甲府市・山梨県・全国の年代別の未婚率を当サイトで算出すると次のとおりです（配偶関係「不詳」を除いて算出）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域・性別</th>{census.ages.map((a) => (<th key={a} className={th}>{a}</th>))}</tr></thead>
                <tbody>
                  {censusRows.flatMap((row) => [
                    <tr key={`${row.label}-m`} className="border-t border-[#E5DCCF] align-top"><td className={td}>{row.label}・男性</td>{row.d.m.un.map((u, i) => (<td key={i} className={td}>{pct(u, row.d.m.base[i])}%</td>))}</tr>,
                    <tr key={`${row.label}-f`} className="border-t border-[#E5DCCF] align-top"><td className={td}>{row.label}・女性</td>{row.d.f.un.map((u, i) => (<td key={i} className={td}>{pct(u, row.d.f.base[i])}%</td>))}</tr>,
                  ])}
                </tbody>
              </table>
            </div>
            <p>
              甲府市の男性の未婚率は、30〜34歳で{pct(census.kofu.m.un[1], census.kofu.m.base[1])}%（山梨県{pct(census.yamanashi.m.un[1], census.yamanashi.m.base[1])}%・全国{pct(census.japan.m.un[1], census.japan.m.base[1])}%）で、25〜49歳の各年代で山梨県より低くなっています。女性は25〜34歳で山梨県より低い一方、35〜49歳では山梨県を上回り、全国よりは低い水準です。25〜49歳の未婚者数は、男性{unMen.toLocaleString()}人に対して女性{unWomen.toLocaleString()}人で、男性が女性の約{(unMen / unWomen).toFixed(1)}倍です（当サイト算出）。市内だけでなく、12市町の住民が参加する県央ネットやまなしのイベントや、民間の結婚相談所を組み合わせると、出会いの範囲を広げやすくなります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月1日確認）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出です。国勢調査は2020年10月1日時点の値で、常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>県央ネットやまなし「12市町特産品de婚活」</td><td className={td}>参加費 男性3,000円・女性1,000円</td><td className={td}>1日のイベントで最大男女各60名と交流</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>やまなし縁結び応援センター（甲府市丸の内）</td><td className={td}>相談無料（予約制）</td><td className={td}>婚活の進め方の相談とイベント情報の提供</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/yamanashi/" className="text-[#A08447] underline">山梨県の20代向け初期費用支援</Link></td><td className={td}>民間結婚相談所の初期費用を最大10万円減額（月会費・成婚料は自己負担）</td><td className={td}>県に登録された18件の民間結婚相談所（令和8年11月12日時点）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による（担当者による紹介・助言を行う会社が多い）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              甲府市の公的な結婚支援は、出会いの場としてはイベント中心で、開催回数と定員が限られます。担当者からお相手の提案を継続して受けたい方や、交際中の相談をしたい方は、民間の結婚相談所も比べて検討するのが目安です。20代の方は県の初期費用支援の対象になるかを、30代の方は<Link href="/compare/30s/" className="text-[#A08447] underline">30代の結婚相談所の比較</Link>を、40代の方は<Link href="/knowledge/40s/" className="text-[#A08447] underline">40代の婚活の現状</Link>もあわせてご確認ください。また、成婚後に甲府市で新生活を始める場合は、出会った方法にかかわらず、結婚新生活支援事業補助金（最大60万円または30万円）の対象になるかを確認しておくと、結婚後の費用の見通しを立てやすくなります。
            </p>
            <p>
              当サイトの結婚相談所データベースには、2026年12月1日時点で山梨県内の結婚相談所の店舗情報を収録していません。甲府市内の店舗を探す場合は、県の初期費用支援の対象結婚相談所一覧や、各社の公式サイトの店舗案内をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、甲府市・県央ネットやまなし・山梨県の公式サイトで2026年12月1日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/yamanashi/" className={pill}>山梨県の結婚支援（20代の初期費用支援）</Link>
            <Link href="/knowledge/matsumoto/" className={pill}>松本市の結婚支援</Link>
            <Link href="/knowledge/shiojiri/" className={pill}>塩尻市の婚活支援</Link>
            <Link href="/knowledge/ueda/" className={pill}>上田市の婚活支援</Link>
            <Link href="/knowledge/nagano/" className={pill}>NAGANO ai MATCH（長野県）</Link>
            <Link href="/knowledge/mito/" className={pill}>水戸市の婚活支援</Link>
            <Link href="/knowledge/tahara/" className={pill}>田原市の婚活支援</Link>
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/yokkaichi/" className={pill}>四日市市の婚活支援</Link>
            <Link href="/knowledge/marugame/" className={pill}>丸亀市の婚活支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所の比較</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所</Link>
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

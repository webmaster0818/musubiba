import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-02 確認）。
// ・入善町 結婚応援サイトのトップの掲載内容（2026年度のイベント予定と結果：6/6 初夏のラベンダーでリース作り 2組／8/22 恋旅にゅうぜん 6組／9/26 にゅうぜんカキ婚2026 男女各19名 計38名 6組／11/14 にゅうぜん再婚活 3組／2/20 ペア合コン飲み会（仮称）、お見合いサポート・入善世話やき隊・令和7年度からの移住婚支援、担当 結婚・子育て応援課 少子化対策係 0765-72-1853）：入善町「結婚応援サイト」トップ（更新日の表示なし）
// ・「それ行け！結婚プロジェクト」（略称「それ婚」）の名称と趣旨：入善町「『それ行け！結婚プロジェクト』メディア掲載等」（2026年7月15日更新）
// ・お見合いサポート（25歳から概ね50歳未満の独身男女・町内在住または結婚後に住みたい人・定職または安定した所得・登録料入会金無料・交通費や飲み物代は実費・申込み→町職員の面談→登録→紹介→町職員と婚活サポーター同席のお引き合わせ→意向確認、面談の持ち物）：入善町「お見合いサポート(お見合い会員を募集中!)」（2026年8月13日更新）
// ・移住婚（一般社団法人日本婚活支援協会と連携・令和7年4月1日開始・オンラインお見合いの仲介・町の移住担当者の紹介）：入善町「『移住婚』支援を開始しました」（2025年4月14日更新）
// ・第6期入善世話やき隊（2025年4月23日出陣式・再任13人＋新任7人＝20人・委嘱期間 令和7年4月1日〜令和9年3月31日・活動内容）：入善町「婚活サポーター『入善世話やき隊』が結婚を支援します」（2025年5月23日更新）
// ・令和8年度 婚活サークル（随時募集型・マッチングなし・年4期の募集・料理体験／ゲーム／スポーツは男女各4名〜で開催・対象18歳から概ね40歳・町外在住も可・費用は事前に連絡）：入善町「令和8年度 婚活サークルの参加者募集について」（2026年6月25日更新）
// ・6月6日のイベントの会場・時間・参加者数（男性10名・女性5名）・カップル応援券の支給：入善町「【報告】『初夏のラベンダーでリース作り』を開催しました！」（2026年6月8日更新）
// ・入善町カップル応援券（町婚活イベントでマッチングした1組に町内飲食店で使える10,000円分・有効期限1年）：入善町「入善町カップル応援券」（2025年9月1日更新）
// ・それ婚で結婚した夫婦21組（21組目は令和8年1月入籍）：入善町「結婚報告」一覧（2026年1月9日更新）・「ご成婚の報告(21組目ご夫婦)」（2026年1月8日更新）
// ・令和8年度の事業計画（体験型年2回・パーティー形式年3回・対象おおむね20〜45歳・参加費の予定額・婚活サークルの計画・事業所内の婚活担当者の選任・県と連携したお見合い会員出張登録会、新婚補助の支給世帯見込み13組、町独自要件）：入善町「地域少子化対策重点推進交付金を活用した事業について」（2026年6月10日更新）添付の令和8年度実施計画書（個別事業①②・支援プログラム①、PDF作成日2026年6月9日）
// ・新婚世帯住居費等支援事業補助金（基本要件で最大30万円・追加要件1で最大60万円・追加要件2で最大30万円・合計年齢100歳以下・2年以上定住・令和8年度からの講座受講等の要件・婚姻届受理日と支払期間・対象経費・1,000円未満切捨て・2年以内の転出等で返還・一時所得）：入善町「新婚さんの新生活を応援！新居入居費や引っ越し代を最大60万円まで補助します（令和8年度）」（2026年4月1日更新）
// ・結婚祝い金（婚姻届提出後3か月以内に町に居住し2年以上定住する意思のある夫婦に1組10,000円）：入善町「結婚祝い金」（2024年6月4日更新）
// ・結婚記念パネル（平成30年4月1日から・婚姻届を提出した夫婦・本籍住所不問・無料・住民環境課）：入善町「結婚記念パネルを贈呈します」（2026年9月1日更新）
// ・ご当地婚姻届（チューリップ・ジャンボ西瓜）：入善町「ご当地婚姻届を発行しました」（2022年4月11日更新）
// ・結婚応援メールマガジン（登録無料）：入善町「結婚応援メールマガジン」（2021年2月1日更新）
// ・結婚に関する町民意識調査（平成27年実施・20〜49歳1,800人・回収622人34.5%・独身者の70.1%が結婚したい・68.6%が交際相手なし（男性78.3%・女性56.2%）・既婚者等の69.9%が町は積極的に取り組むべき）：入善町「『結婚に関する町民意識調査』の結果について」（2021年2月1日更新）と結果PDF
// ・2019〜2025年の婚姻件数・出生数（入善町・富山県）、2025年の婚姻件数・離婚件数（入善町・黒部市・朝日町）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（16富山県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年）。減少率は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（入善町・富山県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・とやまマリッジサポートセンター（adoor）の入会登録料10,000円（2年間有効・20代までは無料）・お引き合わせ1回2,000円・会員数693人・成婚数186組：同センター「マッチングシステム」・トップページ。同センターが「【入善町】にゅうぜん再婚活」を2026年10月13日に告知
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・当サイトDBに富山県の相談所データはなく、/agency/ へのリンクは掲載しない

const TOWN = "https://www.town.nyuzen.toyama.jp";
const KEKKON_TOP_URL = `${TOWN}/kekkon/index.html`;
const SOREKON_URL = `${TOWN}/kekkon/event/4226.html`;
const OMIAI_URL = `${TOWN}/kekkon/omiai/2120.html`;
const IJUKON_URL = `${TOWN}/kekkon/omiai/6335.html`;
const SEWAYAKI_URL = `${TOWN}/kekkon/1/2918.html`;
const CIRCLE_URL = `${TOWN}/kekkon/event/3/4726.html`;
const REPORT_0606_URL = `${TOWN}/kekkon/event/1/1/6869.html`;
const COUPON_URL = `${TOWN}/kekkon/event/2/6428.html`;
const HOKOKU_URL = `${TOWN}/kekkon/hokoku/index.html`;
const HOKOKU_21_URL = `${TOWN}/kekkon/hokoku/6636.html`;
const KOFUKIN_URL = `${TOWN}/kekkon/tyousa/4223.html`;
const PLAN1_URL = `${TOWN}/material/files/group/8/R8kohyo1.pdf`;
const PLAN2_URL = `${TOWN}/material/files/group/8/R8kohyo2.pdf`;
const PLAN_SIEN_URL = `${TOWN}/material/files/group/8/R8sien1.pdf`;
const SHINSEIKATSU_URL = `${TOWN}/kekkon/tetsuzuki/2130.html`;
const IWAIKIN_URL = `${TOWN}/kekkon/tetsuzuki/2129.html`;
const PANEL_URL = `${TOWN}/kekkon/tetsuzuki/3495.html`;
const GOTOCHI_URL = `${TOWN}/kekkon/tetsuzuki/4918.html`;
const MAILMAG_URL = `${TOWN}/kekkon/joho/3441.html`;
const ISHIKI_URL = `${TOWN}/kekkon/tyousa/2119.html`;
const ISHIKI_PDF_URL = `${TOWN}/material/files/group/8/2707kekkonnishiki.pdf`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503608";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981472";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";
const MSC_TOP_URL = "https://www.msc-toyama.jp/";
const MSC_OMIAI_URL = "https://www.msc-toyama.jp/omiai/index.php";
const MSC_SAIKON_URL =
  "https://www.msc-toyama.jp/archive/news/info/cities/%e3%80%90%e5%85%a5%e5%96%84%e7%94%ba%e3%80%91%e3%81%ab%e3%82%85%e3%81%86%e3%81%9c%e3%82%93%e5%86%8d%e5%a9%9a%e6%b4%bb/";

// 人口動態統計（確定数）中巻 総覧 第2表（16富山県）から転記（各年・件数）
const trend = [
  { year: 2019, nyuzen: 72, nyuzenBirth: 100, toyama: 4226 },
  { year: 2020, nyuzen: 63, nyuzenBirth: 108, toyama: 3720 },
  { year: 2021, nyuzen: 54, nyuzenBirth: 94, toyama: 3548 },
  { year: 2022, nyuzen: 47, nyuzenBirth: 90, toyama: 3496 },
  { year: 2023, nyuzen: 53, nyuzenBirth: 62, toyama: 3276 },
  { year: 2024, nyuzen: 45, nyuzenBirth: 77, toyama: 3324 },
  { year: 2025, nyuzen: 43, nyuzenBirth: 80, toyama: 3336 },
];

// 同 2025年 新川地域の近隣市町（件数）
const neighbors = [
  { area: "黒部市", marriage: 100, divorce: 31 },
  { area: "入善町", marriage: 43, divorce: 21 },
  { area: "朝日町", marriage: 18, divorce: 8 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", nM: "82.5%", nF: "65.4%", tM: "74.2%", tF: "60.7%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", nM: "55.3%", nF: "38.1%", tM: "49.8%", tF: "33.3%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", nM: "44.1%", nF: "24.3%", tM: "36.8%", tF: "21.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", nM: "38.3%", nF: "21.7%", tM: "31.2%", tF: "18.0%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", nM: "34.0%", nF: "15.5%", tM: "27.5%", tF: "15.2%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 入善町の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [354, 265, 270];
const unmarriedFemale = [212, 181, 138];

// 入善町 結婚応援サイト トップ「今年度のイベント予定」から転記（2026年12月2日時点）
const events = [
  { date: "6月6日（土）", name: "初夏のラベンダーでリース作り", result: "2組カップル成立（参加者15名：男性10名・女性5名）" },
  { date: "8月22日（土）", name: "恋旅にゅうぜん（町内のスポットをバスで巡る）", result: "6組カップル成立" },
  { date: "9月26日（土）", name: "にゅうぜんカキ婚2026（深層水仕込カキ）", result: "男女各19名・計38名で開催、6組カップル成立" },
  { date: "11月14日（土）", name: "にゅうぜん再婚活（再婚を希望する方向け）", result: "3組カップル成立" },
  { date: "2027年2月20日（土）", name: "ペア合コン飲み会（仮称・ペア参加限定）", result: "開催予定（2026年12月2日時点で詳細の掲載なし）" },
];

export const metadata: Metadata = {
  title: "入善町で婚活する方へ｜町のお見合いサポート（登録無料）・婚活イベント・新婚補助最大60万円・婚姻件数の推移",
  description:
    "入善町の結婚応援事業「それ行け！結婚プロジェクト」は、登録無料のお見合いサポート、年5回の婚活イベント、婚活サークルを行っています。最大60万円の新婚世帯住居費補助、2019〜2025年の婚姻件数、未婚率、民間の結婚相談所との費用の違いを公式情報で整理しています。",
  alternates: { canonical: "/knowledge/nyuzen/" },
};

const faqs = [
  {
    q: "入善町のお見合いサポートは誰が登録できますか？",
    a: "入善町の案内によると、自ら努力して結婚しようとする25歳から概ね50歳未満の独身男女で、入善町に住んでいる方または結婚後に入善町に住みたいと考えている方、定職に就いている方または安定した所得のある方（家事手伝いは可）が対象です。申込み後に町職員との面談で本人確認を行い、本登録となります。面談には印鑑、写真付きの身分証明書、写真1枚（L判程度・3か月以内に撮影）が必要です（2026年12月2日確認）。",
  },
  {
    q: "入善町のお見合いサポートに費用はかかりますか？",
    a: "登録料・入会金は無料です。交通費や、お引き合わせの際の飲み物代などは実費の負担となります。お見合いは、町職員と婚活ボランティア「入善世話やき隊」が同席して行われます。",
  },
  {
    q: "入善町の婚活イベントにはどのようなものがありますか？",
    a: "2026年度は、リース作り（6月6日）、町内をバスで巡る「恋旅にゅうぜん」（8月22日）、「にゅうぜんカキ婚2026」（9月26日）、「にゅうぜん再婚活」（11月14日）が開催され、4回で合計17組のカップルが成立したと町のサイトに掲載されています（当サイト集計）。2027年2月20日には「ペア合コン飲み会（仮称）」が予定されています。参加条件や参加費は、各イベントの募集ページでご確認ください。",
  },
  {
    q: "入善町の新婚世帯住居費等支援事業補助金はいくらですか？",
    a: "夫婦ともに婚姻日の年齢が29歳以下で、夫婦の所得合計が500万円未満などの追加要件1を満たす場合は最大60万円、夫婦ともに39歳以下で同様の要件を満たす場合（追加要件2）は最大30万円です。追加要件に当てはまらない場合も、婚姻日の夫婦の合計年齢が100歳以下で入善町に2年以上定住することなどの基本要件を満たせば最大30万円の補助対象です。令和8年度からは、ライフデザイン講座の受講などいずれか1つが必要になりました。",
  },
  {
    q: "入善町の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、入善町の婚姻件数は2025年が43件で、2019年の72件から約40.3%減っています（当サイト算出）。同じ期間の富山県全体の減少率は約21.1%で、入善町の減り方は県全体より大きくなっています。町の規模が小さく年ごとの増減もあるため、傾向は目安としてご覧ください。",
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
  headline: "入善町で婚活する方へ：「それ行け！結婚プロジェクト」のお見合いサポートと婚活イベント、新婚世帯の住居費補助、婚姻件数と未婚率、民間の結婚相談所との比較",
  description:
    "入善町の結婚応援事業「それ行け！結婚プロジェクト」のお見合いサポート・婚活イベント・婚活サークル・移住婚、新婚世帯住居費等支援事業補助金と結婚祝い金、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、県のとやまマリッジサポートセンター、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/nyuzen/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "入善町の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/nyuzen/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeNyuzen() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const nyuzenDrop = (((first.nyuzen - last.nyuzen) / first.nyuzen) * 100).toFixed(1);
  const toyamaDrop = (((first.toyama - last.toyama) / first.toyama) * 100).toFixed(1);
  const perMonth = (last.nyuzen / 12).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "入善町の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          入善町で婚活する方へ：「それ行け！結婚プロジェクト」のお見合いサポートと婚活イベント、新婚世帯の住居費補助、婚姻件数と未婚率、民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月2日（入善町の結婚応援サイトと各ページ・令和8年度実施計画書、とやまマリッジサポートセンターは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から転記・算出）</p>

        <CenterStopNotice center="toyama" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />入善町は「それ行け！結婚プロジェクト」として、無料のお見合いサポートと婚活イベントを町が直接行っています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>町の<strong>「お見合いサポート」は登録料・入会金無料</strong>です。25歳から概ね50歳未満の独身の方が対象で、町内在住の方のほか、結婚後に入善町に住みたい方も登録できます。お見合いには町職員と婚活ボランティア「入善世話やき隊」（第6期20人）が同席します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年度は<strong>婚活イベントを5回</strong>計画しており、開催済みの4回で<strong>合計17組のカップル</strong>が成立したと掲載されています（当サイト集計）。次回は2027年2月20日の「ペア合コン飲み会（仮称）」の予定です（2026年12月2日時点）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、新居の家賃・購入費や引越費用に<strong>最大60万円</strong>（夫婦ともに29歳以下・所得合計500万円未満など。それ以外は最大30万円）の新婚世帯住居費等支援事業補助金と、<strong>結婚祝い金1組10,000円</strong>があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>入善町の婚姻件数は2025年が<strong>{last.nyuzen}件</strong>で、2019年の{first.nyuzen}件から<strong>約{nyuzenDrop}%減少</strong>しました（富山県全体は約{toyamaDrop}%減・当サイト算出）。30〜34歳男性の未婚率は55.3%で、県（49.8%）より高い水準です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の<strong>とやまマリッジサポートセンター（adoor）</strong>も利用できます。担当者による紹介や交際中の助言を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">入善町の結婚支援の全体像（それ行け！結婚プロジェクト）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              入善町は、結婚を希望する方が気軽に安心して婚活できるよう、出会いの機会の提供と婚活の支援を「それ行け！結婚プロジェクト」（略称「それ婚」）として行っています。担当は結婚・子育て応援課 少子化対策係（電話 0765-72-1853）です。町の結婚応援サイトに掲載されている事業を、当サイトが2026年12月2日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>事業</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お見合いサポート</td><td className={td}>会員登録した独身男女に、町と婚活サポーターが1対1のお見合い相手を紹介（登録無料）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚活イベント</td><td className={td}>体験型・パーティー形式のイベント（2026年度は5回の予定）。マッチングしたカップルに町内飲食店で使える「カップル応援券」10,000円分を支給</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚活サークル</td><td className={td}>料理体験・ゲーム・スポーツなどで交流する随時募集型のサークル（マッチングなし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>移住婚</td><td className={td}>一般社団法人日本婚活支援協会と連携し、移住を希望する独身の方に町内のお相手をオンラインお見合いで紹介（令和7年4月1日開始）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚応援メールマガジン</td><td className={td}>町の婚活イベントなどの情報をメールで配信（登録無料）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚後の支援</td><td className={td}>新婚世帯住居費等支援事業補助金（最大60万円）、結婚祝い金（1組10,000円）、結婚記念パネルの贈呈、ご当地婚姻届</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              町の結婚報告のページによると、それ婚で出会って結婚した夫婦は21組です（21組目は令和8年1月に入籍。2026年1月9日更新）。町の令和8年度の実施計画書では、町内の事業所に「婚活担当者」を選任してもらい従業員にイベントへの参加を促す取組や、県と連携した「お見合い会員出張登録会」の開催も予定されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KEKKON_TOP_URL} {...ext}>入善町「結婚応援サイト」</a>・<a href={SOREKON_URL} {...ext}>「『それ行け！結婚プロジェクト』メディア掲載等」（2026年7月15日更新）</a>・<a href={HOKOKU_URL} {...ext}>「結婚報告」（2026年1月9日更新）</a>・<a href={HOKOKU_21_URL} {...ext}>「ご成婚の報告(21組目ご夫婦)」（2026年1月8日更新）</a>・<a href={MAILMAG_URL} {...ext}>「結婚応援メールマガジン」</a>・<a href={KOFUKIN_URL} {...ext}>「地域少子化対策重点推進交付金を活用した事業について」（2026年6月10日更新）</a>添付の<a href={PLAN1_URL} {...ext}>令和8年度実施計画書（個別事業①）</a>（いずれも2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お見合いサポートの登録条件と流れ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録できる人</td><td className={td}>次のすべてを満たす方：自ら努力して結婚しようとする25歳から概ね50歳未満の独身男女／入善町に住んでいる方、または結婚後に住みたいと思っている方／定職に就いている方、または安定した所得のある方（家事手伝いは可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>費用</td><td className={td}>登録料・入会金は無料（交通費やお引き合わせ時の飲み物代などは実費）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み方法</td><td className={td}>Webの申込みフォーム、または申込書を結婚・子育て応援課へ郵送などで提出（随時受付）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>面談の持ち物</td><td className={td}>印鑑、写真付きの身分証明書（運転免許証など）、写真1枚（L判程度・3か月以内に撮影。後日の提出も可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>流れ</td><td className={td}>申込み→町職員の面談・本人確認→本登録→町と婚活サポーターが会員の中から相手を選び双方に意向を確認→町職員と婚活サポーターの同席でお引き合わせ→交際の意向を確認して双方に連絡→交際スタート</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              お見合いに同席する婚活サポーター「入善世話やき隊」は、町が委嘱するボランティアです。第6期は第5期からの再任13人と新任7人の計20人で、委嘱期間は令和7年4月1日から令和9年3月31日までの2年間です。お見合いの立ち会いのほか、婚活イベントの参加者募集や結婚相談も担っています。
            </p>
            <p>
              町外にお住まいで入善町への移住を考えている方は、「移住婚」の申込みフォームから入善町のお見合い会員に登録できます。町が希望に合う町内のお相手を紹介してオンラインお見合いを仲介し、カップル成立後は結婚までのサポートと町の移住担当者の紹介を受けられると案内されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={OMIAI_URL} {...ext}>入善町「お見合いサポート(お見合い会員を募集中!)」（2026年8月13日更新）</a>・<a href={SEWAYAKI_URL} {...ext}>「婚活サポーター『入善世話やき隊』が結婚を支援します」（2025年5月23日更新）</a>・<a href={IJUKON_URL} {...ext}>「『移住婚』支援を開始しました」（2025年4月14日更新）</a>（いずれも2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">2026年度の入善町の婚活イベントと婚活サークル</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              町の結婚応援サイトに掲載されている2026年度（令和8年度）のイベントの予定と結果は次のとおりです（2026年12月2日時点）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>日程</th><th className={th}>イベント</th><th className={th}>結果・状況</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top"><td className={td}>{e.date}</td><td className={td}>{e.name}</td><td className={td}>{e.result}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              6月6日のリース作りは健康交流プラザサンウェルで10時から12時30分まで行われ、カップルになった方には町内の飲食店で使える「カップル応援券」（10,000円分・1,000円券10枚、有効期限はマッチング成立日から1年間）が支給されました。町の令和8年度の実施計画書では、イベントの対象はおおむね20〜45歳の独身者とされ、参加費の予定額は体験型で男性4,000円・女性2,000円、カキ婚活で男性5,000円・女性2,000円、再婚活で男性2,000円・女性1,000円、ペア合コンで男性4,000円・女性2,000円です。実際の条件と参加費は、各回の募集ページでご確認ください。
            </p>
            <p>
              このほか町は、令和8年度から随時募集型の「婚活サークル」を行っています。料理体験・ゲーム・スポーツのメニューは男女各4名から開催し、年4期（4〜6月・7〜9月・10〜12月・1〜3月）の募集期間中に定員に達した時点で開催します。マッチングは行わず、対象は18歳から概ね40歳までの独身男女で、入善町以外にお住まいの方も参加できます。講師や材料などの費用は事前に連絡すると案内されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KEKKON_TOP_URL} {...ext}>入善町「結婚応援サイト」</a>・<a href={REPORT_0606_URL} {...ext}>「【報告】『初夏のラベンダーでリース作り』を開催しました！」（2026年6月8日更新）</a>・<a href={COUPON_URL} {...ext}>「入善町カップル応援券」（2025年9月1日更新）</a>・<a href={CIRCLE_URL} {...ext}>「令和8年度 婚活サークルの参加者募集について」（2026年6月25日更新）</a>・<a href={PLAN1_URL} {...ext}>令和8年度実施計画書（個別事業①）</a>・<a href={MSC_SAIKON_URL} {...ext}>とやまマリッジサポートセンター「【入善町】にゅうぜん再婚活」（2026年10月13日）</a>（いずれも2026年12月2日確認）。17組は当サイトが4回の結果を合計したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">新婚世帯住居費等支援事業補助金（最大60万円）と結婚祝い金</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分（令和8年度）</th><th className={th}>上限</th><th className={th}>年齢・所得</th><th className={th}>婚姻届受理日・支払期間</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>追加要件1</td><td className={td}>60万円</td><td className={td}>夫婦ともに29歳以下・夫婦の所得合計500万円未満</td><td className={td}>受理日 令和8年1月1日〜令和9年3月31日／支払い 令和8年4月1日〜令和9年3月31日</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>追加要件2</td><td className={td}>30万円</td><td className={td}>夫婦ともに39歳以下・夫婦の所得合計500万円未満</td><td className={td}>追加要件1と同じ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>基本要件のみ</td><td className={td}>30万円</td><td className={td}>婚姻日の夫婦の合計年齢100歳以下（所得要件なし）</td><td className={td}>申請日前1年以内</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              基本要件は、婚姻届が受理された夫婦であること、入善町に住民登録して2年以上定住すること、町税の滞納がないこと、賃貸借契約や引越費用の支払いを済ませていることなどです。令和8年度からは、ライフデザイン支援・共家事・共育て講座、プレコンセプションケア講座、医療機関での妊娠・出産相談のいずれか1つが必要になりました。対象経費は、賃貸住宅の家賃・敷金・礼金・共益費・仲介手数料、住宅の購入・新築・増築・リフォーム費用、引越業者への支払いです。基本要件のみの夫婦は家賃が1か月分に限られ、追加要件に該当する夫婦は上限に達するまで家賃が補助されます。
            </p>
            <p>
              交付決定から2年以内に夫婦とも町外へ転出した場合や離婚した場合などは返還が必要です。補助金は所得税法上の一時所得に当たるため、確定申告が必要になる場合があります。町の実施計画書では、令和8年度の支給世帯の見込みを13組としています。申請書類は申請者によって異なるため、事前に結婚・子育て応援課の窓口で確認するよう案内されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>その他の結婚時の支援</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚祝い金</td><td className={td}>婚姻届の提出後3か月以内に入善町に住み、2年以上定住する意思がある夫婦に1組10,000円（結婚・子育て応援課へ申請）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚記念パネル</td><td className={td}>入善町に婚姻届を提出した夫婦（本籍・住所は問わない）に無料で贈呈。届出時に写真を撮影してメモリアル結婚届に差し込む（住民環境課）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ご当地婚姻届</td><td className={td}>チューリップとジャンボ西瓜をモチーフにした2種類（住民環境課の窓口または印刷用データ）</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>入善町「新婚さんの新生活を応援！新居入居費や引っ越し代を最大60万円まで補助します（令和8年度）」（2026年4月1日更新）</a>・<a href={PLAN2_URL} {...ext}>令和8年度実施計画書（個別事業②）</a>・<a href={PLAN_SIEN_URL} {...ext}>同（支援プログラム①）</a>・<a href={IWAIKIN_URL} {...ext}>「結婚祝い金」（2024年6月4日更新）</a>・<a href={PANEL_URL} {...ext}>「結婚記念パネルを贈呈します」（2026年9月1日更新）</a>・<a href={GOTOCHI_URL} {...ext}>「ご当地婚姻届を発行しました」（2022年4月11日更新）</a>（いずれも2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">入善町の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）の市区町村別の表から、入善町と富山県の婚姻件数、入善町の出生数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>入善町 婚姻件数</th><th className={th}>入善町 出生数</th><th className={th}>富山県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.nyuzen}件</td><td className={td}>{t.nyuzenBirth}人</td><td className={td}>{t.toyama.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              入善町の婚姻件数は2019年の{first.nyuzen}件から2025年の{last.nyuzen}件へ、約{nyuzenDrop}%減りました。同じ期間の富山県全体の減少率は約{toyamaDrop}%です（いずれも当サイト算出）。2025年の{last.nyuzen}件は、1か月あたり約{perMonth}件に相当します。件数が少ないため年ごとの増減が大きく（2023年は53件と前年より増加）、減少の理由もこの統計からは断定できません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>近隣の市町（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {neighbors.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage}件</td><td className={td}>{v.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（16富山県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月2日確認）。減少率と1か月あたりの件数は当サイトが算出したものです。人口千人当たりの婚姻率は掲載していません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">入善町の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>入善町 男性</th><th className={th}>入善町 女性</th><th className={th}>富山県 男性</th><th className={th}>富山県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.nM}</td><td className={td}>{c.nF}</td><td className={td}>{c.tM}</td><td className={td}>{c.tF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。入善町は男女ともにどの年代も富山県より未婚率が高く、男性は30〜34歳で55.3%（富山県49.8%・全国47.4%）、35〜39歳で44.1%（同36.8%・34.5%）です。女性も30〜34歳で38.1%と、富山県（33.3%）・全国（35.2%）を上回っています。
            </p>
            <p>
              入善町の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。同じ年代の人口そのものも男性が多くなっています（25〜29歳で男性441人・女性331人）。町内だけでお相手を探すと選択肢が限られやすいため、町のお見合いサポートやイベントに加えて、県のセンターや、オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月2日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">町が行った「結婚に関する町民意識調査」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              入善町は、結婚支援策を検討するため、平成27年（2015年）5〜6月に町内の20〜49歳の男女1,800人を対象に意識調査を行いました（有効回答622人・回収率34.5%）。調査から10年以上たっているため現在の状況とは異なる可能性がありますが、町が結婚支援に取り組む背景として、主な結果を紹介します。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>質問</th><th className={th}>結果</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>独身者：結婚したいか</td><td className={td}>「結婚したい」70.1%（男性67.8%・女性73.0%）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>独身者：交際相手の有無</td><td className={td}>「結婚を前提に付き合っている相手や恋人はいない」68.6%（男性78.3%・女性56.2%）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>独身者：結婚したくない理由（1位）</td><td className={td}>「家庭を持つ経済力がないから」37.3%</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>既婚者：町が結婚支援に取り組むことについて</td><td className={td}>「個人の問題ではあるが積極的に取り組むべき」69.9%</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ISHIKI_URL} {...ext}>入善町「『結婚に関する町民意識調査』の結果について」</a>・<a href={ISHIKI_PDF_URL} {...ext}>同 結果（PDF）</a>（2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入善町 お見合いサポート</td><td className={td}>登録料・入会金無料（交通費・飲み物代などは実費）</td><td className={td}>町と婚活サポーターが会員の中から紹介し、同席のうえお引き合わせ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>とやまマリッジサポートセンター（adoor）</td><td className={td}>入会登録料10,000円（2年間有効。20代までは無料）、お引き合わせ1回2,000円</td><td className={td}>会員制のマッチングシステムで検索し、サポーター同席でお引き合わせ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              入善町にお住まいの方、または結婚後に入善町に住みたい方は、まず無料の町のお見合いサポートとイベントが選択肢になります。県のとやまマリッジサポートセンター（adoor）は会員693人（2026年12月2日時点のトップページ表示）から自分で検索できるため、町の会員より広い範囲でお相手を探せます。料金・会場・入会手続きの詳細は、当サイトの<Link href="/knowledge/toyama/" className="text-[#A08447] underline">富山県の結婚相談所と県の結婚支援（adoor）</Link>で整理しています。担当者との継続的な面談や交際中の細かな助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。なお、当サイトの相談所データベースには、2026年12月2日時点で富山県内の結婚相談所の収録はありません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、<a href={OMIAI_URL} {...ext}>入善町「お見合いサポート」</a>・<a href={MSC_OMIAI_URL} {...ext}>とやまマリッジサポートセンター「マッチングシステム」</a>・<a href={MSC_TOP_URL} {...ext}>同 トップページ</a>で2026年12月2日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/toyama/" className={pill}>富山県の結婚支援（adoor）</Link>
            <Link href="/knowledge/ishikawa/" className={pill}>石川県の結婚支援</Link>
            <Link href="/knowledge/fukui/" className={pill}>福井県の結婚支援</Link>
            <Link href="/knowledge/niigata/" className={pill}>新潟県の結婚支援</Link>
            <Link href="/knowledge/joetsu/" className={pill}>上越市の婚活支援</Link>
            <Link href="/knowledge/saikon/" className={pill}>再婚の婚活</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/compare/online/" className={pill}>オンライン型の結婚相談所</Link>
            <Link href="/knowledge/tahara/" className={pill}>田原市の婚活支援</Link>
            <Link href="/knowledge/marugame/" className={pill}>丸亀市の婚活支援</Link>
            <Link href="/knowledge/imari/" className={pill}>伊万里市の婚活支援</Link>
            <Link href="/knowledge/kaga/" className={pill}>加賀市の婚活支援</Link>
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

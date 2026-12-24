import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-11-29 確認）。
// ・刈谷市の「結婚・離婚」「結婚」ページの掲載内容（婚姻届・刈谷市オリジナル婚姻届・婚姻届提出お祝い企画・国民健康保険）：刈谷市「結婚・離婚」（ページID 1006618）・「結婚」（ページID 1006999）
// ・オリジナル婚姻届（桜まつりをイメージ・全国の市区町村へ届出可・A3印刷・婚姻届手続き早わかりBOOK・配布場所）：刈谷市「刈谷市オリジナル婚姻届」（2026年2月1日更新）
// ・市民課1階の記念撮影用特設ブース（月〜金 9時〜16時）・休日夜間受付と富士松支所のメモリアルボード：刈谷市「婚姻届提出お祝い企画」（2026年11月2日更新）
// ・結婚相談活動等支援事業（令和2年度のみ・刈谷市婦人会連絡協議会への交付金20万円・結婚相談見合件数34件・貸衣裳貸出回数184回・今後の方向性「休止・廃止」）：刈谷市「令和3年度事務事業評価結果」市民協働課 事務事業評価シート（PDF）
// ・令和8年度事務事業評価結果（令和7年度に実施した一般会計の事業）の評価シート61件に、婚活・結婚相談を目的とする事業の記載がないこと：刈谷市「令和8年度事務事業評価結果」（2026年9月29日更新）の全PDFを当サイトが検索
// ・県のリーフレット第2弾・第3弾に掲載された県内自治体主催の婚活イベント（刈谷市の掲載なし、近隣では安城市・岡崎市・豊田市・みよし市・東海市など）：愛知県「令和8年度愛知県結婚支援事業及び県内自治体が開催する婚活イベント等について」（2026年11月19日更新）
// ・2024年の婚姻件数・婚姻率（人口千対）・出生率・離婚件数（刈谷市・碧南市・安城市・知立市・高浜市・衣浦東部保健所・愛知県）、愛知県54市町村の婚姻率：愛知県「2024年愛知県の人口動態統計（確定数）の概況」表-5（PDF）。順位は当サイトが表から並べ替え
// ・年齢別未婚者数・配偶関係不詳（刈谷市・愛知県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計は当サイト算出
// ・あいマリの料金（入会料・登録更新料・成婚料なし）・会員数4,890名等（2026年11月30日時点）・相談員の対応時間・電話：あいち結婚サポートセンター トップページ・「初めての方へ」（2026-12-24 再確認で更新）
// ・婚活サポート相談会（非会員対象・8月2日碧南市・8月8日大府市・9月12日知立市・10月4日豊田市・12月5日豊橋市・冬頃名古屋市・無料・対象）：同センター イベント情報
// ・出張登録会（12月13日名古屋市・12月19日東浦町）：同センター イベント情報
// ・安城市縁むすびプロジェクト（2026年度3回の日程・会場・対象年齢・参加条件「安城市に関心のある独身男女」を含む・定員・参加費・第3回の募集期間9/30〜11/24・過去2年間のマッチング65組/平均58%）：安城市 報道機関配付資料（2026年6月26日）（PDF）
// ・刈谷市内の会場で開かれる民間団体の婚活イベント（婚活プロジェクト三河・2027年2月7日・2月28日・会場・参加費）：あいち出会いサポートポータルサイト「あいこんナビ」イベント詳細
// ・三世代同居等住宅取得等支援補助金（孫は中学生以下・補助額・令和9年3月31日までの期限・補正予算で受付継続）：刈谷市「三世代同居等住宅取得等支援補助金」（2026年9月25日更新）
// ・市営住宅の婚姻予定者の申込条件：刈谷市 よくある質問「市営住宅は婚姻予定でも申し込みできますか？」
// ・結婚新生活支援：刈谷市公式サイトで掲載を確認できず（本文に記載）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.kariya.lg.jp";
const CITY_KEKKON_URL = `${CITY}/lifeevent/l_kekkon/index.html`;
const CITY_ORIGINAL_URL = `${CITY}/lifeevent/l_kekkon/1006999/1007002.html`;
const CITY_IWAI_URL = `${CITY}/lifeevent/l_kekkon/1006999/1007003.html`;
const CITY_HYOKA_R3_URL = `${CITY}/shisei/seisaku_keikaku/gyoseihyoka/1004523/1009574.html`;
const CITY_HYOKA_R3_PDF = `${CITY}/_res/projects/default_project/_page_/001/009/574/0313siminkyoudou.pdf`;
const CITY_HYOKA_R8_URL = `${CITY}/shisei/seisaku_keikaku/gyoseihyoka/1004523/1023311.html`;
const CITY_SANSEDAI_URL = `${CITY}/kurashi/sumai/jyosei/1007083.html`;
const CITY_SHIEI_FAQ_URL = `${CITY}/faq/q_kurashi/q_sumai/1002436/1002443.html`;
const PREF_KEKKON_URL = "https://www.pref.aichi.jp/soshiki/kosodate/kekkonshien.html";
const PREF_JINKO_URL = "https://www.pref.aichi.jp/soshiki/iryo-keikaku/0000000028.html";
const PREF_JINKO_PDF = "https://www.pref.aichi.jp/uploaded/attachment/586113.pdf";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";
const AIMARI_TOP_URL = "https://ai-mari.pref.aichi.jp/";
const AIMARI_BEGINNER_URL = "https://ai-mari.pref.aichi.jp/beginner";
const AIMARI_EVENT_URL = "https://ai-mari.pref.aichi.jp/event";
const AIMARI_SOUDAN_URL =
  "https://ai-mari.pref.aichi.jp/event/%e3%80%90%e5%88%9d%e9%96%8b%e5%82%ac%e3%80%91%e5%a9%9a%e6%b4%bb%e3%82%b5%e3%83%9d%e3%83%bc%e3%83%88%e7%9b%b8%e8%ab%87%e4%bc%9a%e3%82%92%e9%96%8b%e5%82%ac%e3%81%97%e3%81%be%e3%81%99/";
const ANJO_PDF_URL = "https://www.city.anjo.aichi.jp/shisei/pressrelease/documents/26062605.pdf";
const AICON_EV1_URL = "https://www.aiconnavi.jp/event/detail/13035";
const AICON_EV2_URL = "https://www.aiconnavi.jp/event/detail/13033";
const AICON_EV3_URL = "https://www.aiconnavi.jp/event/detail/13037";

// 愛知県「2024年愛知県の人口動態統計（確定数）の概況」表-5 から転記（日本人の事象）
const vital = [
  { area: "刈谷市", marriage: 924, rate: "6.0", birthRate: "7.7", divorce: 214 },
  { area: "知立市", marriage: 405, rate: "5.6", birthRate: "7.9", divorce: 94 },
  { area: "安城市", marriage: 865, rate: "4.7", birthRate: "6.6", divorce: 248 },
  { area: "高浜市", marriage: 207, rate: "4.5", birthRate: "6.6", divorce: 72 },
  { area: "碧南市", marriage: 209, rate: "2.9", birthRate: "6.0", divorce: 107 },
  { area: "愛知県", marriage: 32250, rate: "4.5", birthRate: "6.4", divorce: 11109 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", kM: "71.8%", kF: "53.5%", aM: "72.2%", aF: "58.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", kM: "44.7%", kF: "24.9%", aM: "45.4%", aF: "29.9%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", kM: "33.2%", kF: "16.1%", aM: "33.0%", aF: "19.4%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", kM: "28.3%", kF: "13.6%", aM: "28.1%", aF: "16.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", kM: "26.2%", kF: "11.9%", aM: "26.4%", aF: "14.5%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 刈谷市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [3776, 2335, 1703];
const unmarriedFemale = [2300, 1086, 726];

export const metadata: Metadata = {
  title: "刈谷市で結婚相談所を探す方へ｜婚姻率は愛知県54市町村で最高・県のあいマリ（無料）と民間22社の費用比較",
  description:
    "刈谷市の婚姻率は人口千人当たり6.0（2024年）で愛知県の54市町村で最も高い一方、市が運営する婚活事業は確認できません。県の無料の結婚支援センター「あいマリ」、近隣市の婚活イベント、国勢調査の未婚率、民間の結婚相談所との費用の違いを公式情報で整理しています。",
  alternates: { canonical: "/knowledge/kariya/" },
};

const faqs = [
  {
    q: "刈谷市に市営の結婚相談所や婚活イベントはありますか？",
    a: "2026年11月29日時点で、刈谷市公式サイトの「結婚・離婚」のページに掲載されているのは、婚姻届・刈谷市オリジナル婚姻届・婚姻届提出お祝い企画・国民健康保険の手続きで、市が運営する結婚相談や婚活イベントの案内は確認できませんでした。令和8年度の事務事業評価結果（令和7年度に実施した一般会計の事業）の評価シートにも、婚活・結婚相談を目的とする事業は見当たりませんでした。愛知県が公表している県内自治体主催の婚活イベントの一覧（2026年度第2弾・第3弾）にも、刈谷市の掲載はありません。",
  },
  {
    q: "以前、刈谷市に結婚相談の支援はありましたか？",
    a: "刈谷市の令和3年度事務事業評価シートによると、令和2年度の1年間、刈谷市婦人会連絡協議会が行う結婚相談事業と貸衣裳事業の感染症対策を支援するため、「結婚相談活動等支援交付金」として20万円を交付しました。同年度の結婚相談の見合件数は34件、貸衣裳の貸出回数は184回と記載されています。評価シートでの今後の方向性は「休止・廃止」で、2026年11月29日時点で現在の結婚相談事業の案内は市の公式サイトで確認できませんでした。",
  },
  {
    q: "刈谷市に住んでいる場合、どの公的な婚活支援を利用できますか？",
    a: "愛知県のあいち結婚サポートセンター（あいマリ）を利用できます。入会料・登録更新料・成婚料はかからず、18歳から概ね49歳までで愛知県内に在住・在勤・在学の独身の方などが対象です。また、安城市の婚活イベント「安城市縁むすびプロジェクト」は、参加条件に「安城市に関心のある独身男女」を含めており、2026年度は全3回が開かれています（第3回の募集期間は11月24日で終了）。参加条件は回ごとに主催者の募集要項でご確認ください。",
  },
  {
    q: "刈谷市の婚姻件数はどのくらいですか？",
    a: "愛知県の人口動態統計（確定数）によると、2024年の刈谷市の婚姻件数は924件、婚姻率は人口千人当たり6.0です。当サイトが同じ表で県内54市町村を並べたところ、刈谷市の婚姻率が最も高く、愛知県全体（4.5）を1.5ポイント上回っていました。年齢構成などの影響も考えられますが、理由は統計からは断定できません。",
  },
  {
    q: "刈谷市に結婚新生活支援（新婚世帯の家賃・引越費用の補助）はありますか？",
    a: "2026年11月29日時点で、刈谷市公式サイトでは新婚世帯の住居費や引越費用を補助する結婚新生活支援事業の掲載を確認できませんでした。市の住宅関連の補助として「三世代同居等住宅取得等支援補助金」がありますが、対象は中学生以下の孫がいる子育て世帯が親世帯と同居・近居する場合で、新婚世帯だけを対象とする制度ではありません。市営住宅は、入居可能日から3か月以内に入籍することなどを条件に、婚姻予定の方も申し込めると案内されています。",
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
  headline: "刈谷市で結婚相談所を探す方へ：市の婚活支援の状況、婚姻率と未婚率、あいち結婚サポートセンター・近隣市の婚活イベントと民間の結婚相談所との比較",
  description:
    "刈谷市の結婚支援の状況（過去の結婚相談活動への交付金を含む）、愛知県の人口動態統計による婚姻件数・婚姻率、国勢調査から算出した未婚率、あいち結婚サポートセンター（あいマリ）、安城市の婚活イベント、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-11-29",
  dateModified: "2026-11-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kariya/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "刈谷市の結婚相談所と婚活支援", item: "https://mu-su-bi-ba.com/knowledge/kariya/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeKariya() {
  const kariya = vital[0];
  const aichi = vital[vital.length - 1];
  const perMonth = (kariya.marriage / 12).toFixed(0);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "刈谷市の結婚相談所と婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          刈谷市で結婚相談所を探す方へ：市の婚活支援の状況、婚姻率と未婚率、あいち結婚サポートセンター・近隣市の婚活イベントと民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年11月29日（刈谷市の結婚関連ページ・事務事業評価・住宅補助、愛知県の人口動態統計と結婚支援事業、あいち結婚サポートセンター、安城市の婚活イベントは、同日に各公式サイトで確認。未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />刈谷市には市の婚活事業がなく、公的な支援は愛知県の「あいマリ」と近隣市のイベントが中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年11月29日時点で、<strong>刈谷市が運営する結婚相談・婚活イベントの案内は確認できませんでした</strong>。市の結婚関連の取組は、オリジナル婚姻届と市役所の記念撮影ブースです。令和2年度には婦人会の結婚相談事業に交付金（20万円）を出していましたが、その後は「休止・廃止」とされています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>刈谷市の2024年の婚姻件数は<strong>{kariya.marriage}件</strong>、婚姻率は人口千人当たり<strong>{kariya.rate}</strong>で、当サイトが県の統計表で並べたところ<strong>愛知県54市町村で最も高い</strong>値でした（県全体は{aichi.rate}）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査では、刈谷市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人・女性{sumF.toLocaleString("ja-JP")}人で、<strong>男性が女性の約{ratio}倍</strong>です（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>会員登録してお相手を探す公的な窓口は、愛知県の<strong>あいち結婚サポートセンター（あいマリ・無料）</strong>です。担当者からの紹介や交際中の助言を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">刈谷市の結婚支援の現状</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでは、刈谷市公式サイトの結婚関連ページ、事務事業評価の結果、愛知県が公表している県内自治体の婚活イベントの一覧を2026年11月29日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>確認した資料</th><th className={th}>確認できた内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>刈谷市「結婚・離婚」のページ</td><td className={td}>婚姻届、刈谷市オリジナル婚姻届、婚姻届提出お祝い企画、国民健康保険の手続き。結婚相談・婚活イベントの案内はなし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>令和8年度事務事業評価結果（令和7年度に実施した一般会計の事業）</td><td className={td}>掲載されている評価シート61件に、婚活・結婚相談を目的とする事業の記載なし（当サイトが全PDFを検索）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>令和3年度事務事業評価結果（令和2年度の事業）</td><td className={td}>「結婚相談活動等支援事業」を令和2年度の1年間実施（下記）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>愛知県のリーフレット「あなたの婚活 愛知県が応援します」第2弾・第3弾</td><td className={td}>県内自治体主催の婚活イベントとして、安城市・岡崎市・豊田市・みよし市・東海市などが掲載。刈谷市の掲載はなし</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              刈谷市の令和3年度事務事業評価シート（市民協働課）によると、市は令和2年度に、新型コロナウイルス感染症の影響で自粛していた活動を再開するための感染症対策を支援する目的で、刈谷市婦人会連絡協議会に「結婚相談活動等支援交付金」を交付しました。事業費は20万円で、同年度の指標として<strong>結婚相談の見合件数34件</strong>、貸衣裳の貸出回数184回が記載されています。今後の方向性は「休止・廃止」で、「感染症の状況を判断しながら、支援が必要かどうかを判断する」とされています。この結婚相談事業が現在も行われているかどうかは、2026年11月29日時点で市の公式サイトで確認できませんでした。
            </p>
            <p>
              結婚する方に向けた市の取組としては、刈谷市の桜まつりをイメージした「刈谷市オリジナル婚姻届」（全国の市区町村に提出可能・A3用紙で印刷）と、記載例をまとめた「婚姻届手続き早わかりBOOK」があり、市役所市民課・富士松支所・各市民センター内出張所・休日夜間受付で配布しています。市役所市民課（1階）には記念撮影用の特設ブース（月曜日〜金曜日の9時〜16時、祝日・年末年始を除く）が設けられています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_KEKKON_URL} {...ext}>刈谷市「結婚・離婚」</a>・<a href={CITY_ORIGINAL_URL} {...ext}>「刈谷市オリジナル婚姻届」（2026年2月1日更新）</a>・<a href={CITY_IWAI_URL} {...ext}>「婚姻届提出お祝い企画」（2026年11月2日更新）</a>・<a href={CITY_HYOKA_R8_URL} {...ext}>「令和8年度事務事業評価結果」（2026年9月29日更新）</a>・<a href={CITY_HYOKA_R3_URL} {...ext}>「令和3年度事務事業評価結果」</a>・<a href={CITY_HYOKA_R3_PDF} {...ext}>市民協働課 事務事業評価シート（PDF）</a>・<a href={PREF_KEKKON_URL} {...ext}>愛知県「令和8年度愛知県結婚支援事業及び県内自治体が開催する婚活イベント等について」（2026年11月19日更新）</a>（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">刈谷市と近隣市の婚姻件数・婚姻率（2024年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              愛知県の人口動態統計（確定数）から、刈谷市と同じ衣浦東部保健所管内の市、愛知県全体の値を転記しました。率はいずれも人口千人当たりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>婚姻件数</th><th className={th}>婚姻率</th><th className={th}>出生率</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {vital.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{v.rate}</td><td className={td}>{v.birthRate}</td><td className={td}>{v.divorce.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              刈谷市の婚姻件数{kariya.marriage}件は、1か月あたり約{perMonth}件に相当します（当サイト算出）。同じ表で県内54市町村の婚姻率を当サイトが高い順に並べると、1位が刈谷市（6.0）、2位が知立市（5.6）、3位が岩倉市・名古屋市（5.3）でした（名古屋市は市全体の値です。区別に見ると中村区が7.1、中川区が5.8です）。年齢構成なども婚姻率に影響している可能性がありますが、この統計からは理由を断定できません。なお、この統計は日本における日本人の事象を集計したものです。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_JINKO_PDF} {...ext}>愛知県「2024年愛知県の人口動態統計（確定数）の概況」表-5 人口動態総覧 二次医療圏・保健所・市区町村別（PDF）</a>・<a href={PREF_JINKO_URL} {...ext}>愛知県「愛知県の人口動態統計」（2025年10月10日更新）</a>（いずれも2026年11月29日確認）。順位は当サイトが表から並べ替えたものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">刈谷市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>刈谷市 男性</th><th className={th}>刈谷市 女性</th><th className={th}>愛知県 男性</th><th className={th}>愛知県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.kM}</td><td className={td}>{c.kF}</td><td className={td}>{c.aM}</td><td className={td}>{c.aF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。刈谷市の女性の未婚率はどの年代も愛知県・全国より低く、30〜34歳では24.9%（愛知県29.9%・全国35.2%）です。男性は愛知県・全国とほぼ同じ水準です。
            </p>
            <p>
              未婚者の人数で見ると、刈谷市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です。同じ年代の人口そのものも男性が多くなっています（25〜29歳で男性5,893人・女性4,487人）。市内の未婚者だけで見ると男性の比率が高いため、男性の方は、市外在住の方とも出会える県のあいマリや、近隣市・オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年11月29日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">刈谷市から利用できるあいち結婚サポートセンター（あいマリ）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              愛知県のあいち結婚サポートセンター（愛称：あいマリ）は、AIマッチングシステムによる出会いの提供と成婚までの伴走型のサポートを行うオンライン型のセンターです。入会料・登録更新料・成婚料はかかりません。入会条件・必要書類・お相手の探し方の詳細は、当サイトの<Link href="/knowledge/ichinomiya/" className="text-[#A08447] underline">一宮市の婚活支援（いち婚・あいマリ）</Link>で整理していますので、ここでは刈谷市から利用する際に関係する点をまとめます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会員数など</td><td className={td}>会員数4,890名、マッチング数（累計）6,542組、成婚数（累計）65組（2026年11月30日時点）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚活サポート相談会（非会員向け・無料）</td><td className={td}>相談員と1対1で婚活の進め方などを相談できる相談会。2026年度は8月2日碧南市・8月8日大府市・9月12日知立市・10月4日豊田市・12月5日豊橋市・冬頃名古屋市で開催と案内。対象は18歳から概ね49歳の独身で、県内在住・在勤・在学または愛知県に移住する意思のある方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>出張登録会</td><td className={td}>2026年11月29日時点の掲載は12月13日（名古屋市）と12月19日（東浦町）。刈谷市内での開催は掲載されていませんでした。本人確認の面談はオンラインでも受けられます</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相談員の対応時間</td><td className={td}>月・木・金曜日 12時〜20時、土・日曜日・祝日 10時〜18時（火・水曜日と年末年始は休所）。電話 052-898-4224</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              刈谷市に隣接する知立市での婚活サポート相談会（9月12日）は終了しています。2026年11月29日時点で残っている日程は、12月5日の豊橋市と冬頃の名古屋市です。本人確認の面談はオンラインでも受けられるため、相談会・登録会の会場に行けない場合はオンラインでの手続きも選択肢になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={AIMARI_TOP_URL} {...ext}>あいち結婚サポートセンター トップページ</a>・<a href={AIMARI_BEGINNER_URL} {...ext}>「初めての方へ」</a>・<a href={AIMARI_SOUDAN_URL} {...ext}>「【初開催】婚活サポート相談会を開催します」</a>・<a href={AIMARI_EVENT_URL} {...ext}>「イベント情報」</a>・<a href={PREF_KEKKON_URL} {...ext}>愛知県「令和8年度愛知県結婚支援事業及び県内自治体が開催する婚活イベント等について」</a>（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">近隣市の婚活イベントと刈谷市内の会場で開かれるイベント</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              隣の安城市は、市主催の婚活イベント「安城市縁むすびプロジェクト」を開いています。参加条件は「安城市内に在住・在勤・在学、または安城市に関心のある独身男女」で、刈谷市在住の方も条件にあてはまる場合があります。2026年度の内容は次のとおりです（2026年6月26日の安城市の報道資料より）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>回・日時</th><th className={th}>会場</th><th className={th}>対象年齢</th><th className={th}>参加費</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>第1回 8月23日（日）13時〜16時30分（開催済み）</td><td className={td}>ホテルグランドティアラ南名古屋</td><td className={td}>26〜39歳</td><td className={td}>2,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>第2回 10月18日（日）13時〜16時30分（開催済み）</td><td className={td}>碧海信用金庫本部</td><td className={td}>20〜34歳</td><td className={td}>無料</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>第3回 12月13日（日）13時〜16時30分（募集期間 9月30日〜11月24日・終了）</td><td className={td}>ホテルグランドティアラ南名古屋</td><td className={td}>24〜36歳</td><td className={td}>2,000円</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              定員は各回男女20名ずつです。安城市は、過去2年間の実績としてマッチング成立カップル65組・平均マッチング率58%と公表しています。
            </p>
            <p>
              このほか、愛知県のポータルサイト「あいこんナビ」には、民間団体「婚活プロジェクト三河」が刈谷市内の会場で開くイベントが掲載されています（いずれも刈谷市の事業ではありません）。2026年11月29日時点の掲載は、2027年2月7日（日）の<a href={AICON_EV1_URL} {...ext}>「愛知県の真ん中で婚活交流会（20代・30代）」</a>と<a href={AICON_EV2_URL} {...ext}>「同（30代・40代）」</a>（刈谷市総合文化センター・男性3,500円／女性500円）、2027年2月28日（日）の<a href={AICON_EV3_URL} {...ext}>「第２の人生のパートナー探し（50代以上）」</a>（刈谷市産業振興センター・男性4,000円／女性1,000円）です。参加条件や申込方法は、主催者の案内でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ANJO_PDF_URL} {...ext}>安城市 報道機関配付資料「安城市主催の婚活イベントの参加者を募集します」（2026年6月26日）（PDF）</a>・あいち出会いサポートポータルサイト「あいこんナビ」の各イベント詳細ページ（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚後の住まいの支援</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              2026年11月29日時点で、刈谷市公式サイトでは、新婚世帯の住居費や引越費用を補助する結婚新生活支援事業の掲載を確認できませんでした。
            </p>
            <p>
              市の住宅関連の補助には「三世代同居等住宅取得等支援補助金」があります。対象は、中学生以下の孫（出産予定を含む）がいる子育て世帯が、親世帯と同居または近居するために住宅を取得・新築・リフォームする場合で、同居のための新築・取得は補助対象経費の2分の1（上限80万円）、近居のための新築・取得は定額20万円などとされています。令和8年度は7月に当初予算額に達しましたが、9月定例会で補正予算が認められて受付が続いています。制度の期限は令和9年3月31日で、それ以降の扱いは決まり次第市のページで知らせるとされています。
            </p>
            <p>
              また、市営住宅は、入居可能日から15日以内に1人が入居し、入居可能日から3か月以内に入籍・入居することを条件に、婚姻予定の方も申し込めると案内されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SANSEDAI_URL} {...ext}>刈谷市「三世代同居等住宅取得等支援補助金」（2026年9月25日更新）</a>・<a href={CITY_SHIEI_FAQ_URL} {...ext}>刈谷市 よくある質問「市営住宅は婚姻予定でも申し込みできますか？」</a>（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>あいち結婚サポートセンター（あいマリ）</td><td className={td}>入会料・登録更新料・成婚料なし（書類の取得手数料や飲食代などは実費）</td><td className={td}>AIによる紹介と会員自身の検索、相談員によるオンラインの相談</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>安城市縁むすびプロジェクト（2026年度）</td><td className={td}>1回 無料〜2,000円</td><td className={td}>イベントでの交流（希望者はイベント後の個別相談）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、まず無料のあいマリが選択肢になります。ただし、お見合いの申込みは会員ご自身で進める部分が大きく、刈谷市内に常設の窓口はありません。担当者による継続的なお相手の提案や、対面での交際中の助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。刈谷駅・名古屋駅周辺の相談所や、自宅から活動できるオンライン型も含めて比べる場合は、<Link href="/area/nagoya/" className="underline">名古屋・愛知の結婚相談所</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、各公式サイトで2026年11月29日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ichinomiya/" className={pill}>一宮市の婚活支援（いち婚・あいマリ）</Link>
            <Link href="/area/nagoya/" className={pill}>名古屋・愛知の結婚相談所</Link>
            <Link href="/knowledge/mito/" className={pill}>水戸市の婚活支援</Link>
            <Link href="/knowledge/sasebo/" className={pill}>佐世保市の婚活支援</Link>
            <Link href="/knowledge/shimonoseki/" className={pill}>下関市の婚活支援</Link>
            <Link href="/knowledge/ueno/" className={pill}>上野・台東区の結婚相談所</Link>
            <Link href="/knowledge/gifu/" className={pill}>おみサポ・ぎふ（岐阜県）</Link>
            <Link href="/knowledge/anjo/" className={pill}>安城市の婚活支援と相談所の料金</Link>
            <Link href="/knowledge/mie/" className={pill}>三重県の結婚支援</Link>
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

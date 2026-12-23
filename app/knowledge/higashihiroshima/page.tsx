import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-09 確認）。
// ・東広島市の「結婚支援」ページ（こども家庭課）の掲載内容は、県の「こいのわ出会いサポートセンター」への外部リンク1件のみ：
//   東広島市「結婚支援」 https://www.city.higashihiroshima.lg.jp/soshiki/kodomomirai/1/kekkonshien/index.html
// ・市の「結婚・離婚」ページに載っているのは、婚姻届・オリジナル婚姻届などの手続きとひとり親家庭への支援で、婚活支援事業は掲載なし：
//   東広島市「結婚・離婚」 https://www.city.higashihiroshima.lg.jp/scene/4/index.html
// ・こいのわの会員登録の一時停止、会員数19,070名・成婚1,097件（2026年9月末）、「こいのわカフェ」「こいのわボランティア」、問い合わせ先（2026-12-23 再確認・掲載日 2026年12月18日）：
//   広島県「こいのわ（こいのわ出会いサポートセンター）」 https://www.pref.hiroshima.lg.jp/site/koinowadeai/ （旧URL 2件 soshiki/248/kekkonhonnekoinowa.html・hirosapo.html は 2026-12-23 に404）
// ・募集中のイベント（尾道市 2027-01-17 締切12-23・三原市 2027-01-24 締切01-10）：同 koinowaivent0.html（掲載日 2026年12月21日）
// ・竹原市の結婚新生活支援は令和7年度で新規受付終了：竹原市 1775.html（2026-06-29 更新・2026-12-23 確認）
// ・こいのわ公式サイトは2026-12-09 に「メンテナンスのお知らせ」のみを表示。事務局は公益財団法人ひろしまこども夢財団：https://www.hirosapo.jp/
// ・地域少子化対策重点推進交付金：令和8年度の市町事業に東広島市の記載なし。結婚新生活支援事業は竹原市・三原市・江田島市・神石高原町が掲載されている。
//   東広島市は令和3年度（475千円・ライフデザインセミナー／子育て支援カフェ）、平成28〜30年度（こども未来プロジェクト推進事業）に活用（掲載日 2026年6月19日）：
//   広島県「広島県地域少子化対策重点推進交付金について」 https://www.pref.hiroshima.lg.jp/soshiki/248/syoushikakouhukin.html
// ・令和8年度の移住・定住に関する市の支援制度の一覧（2026年4月23日更新）に、結婚新生活支援事業の掲載なし：
//   https://www.city.higashihiroshima.lg.jp/soshiki/chiikishinko/1/teiju/20857.html
// ・人口減少地域移住等住宅改修支援事業補助金（若年夫婦世帯＝年齢の合計が満80歳以下の夫婦または婚姻予定の者・対象地域・補助率3分の1・上限30万円・改修前の申請・住宅課 082-420-0946）（2026年3月31日更新）：
//   https://www.city.higashihiroshima.lg.jp/soshiki/kensetsu/4_1/akiyahojyokin/42764.html
// ・東広島市提携融資制度（市内に勤務・居住する勤労者・資金使途に冠婚葬祭費・その他の融資200万円以内・年2.02%（保証料込み・令和8年4月1日〜令和9年3月31日適用）・融資期間7年以内・保証人不要・中国労働金庫西条支店 082-422-6655）（2026年4月1日更新）：
//   https://www.city.higashihiroshima.lg.jp/sangyo/koyo/1/6771.html
// ・東広島市オリジナル婚姻届（酒蔵の杉玉・なまこ壁・市の木の松・市の花のつつじ・A3拡大印刷・市民課と支所・出張所で配布）（2024年11月15日更新）：
//   https://www.city.higashihiroshima.lg.jp/soshiki/seikatsukankyo/4/6/3383.html
// ・市民活動団体「恋まち東広島」の令和6年度の活動（婚活イベント3回・12組マッチング（男女各12名で3組、男女各8名で4組、男女各12名で5組）・伴走型の支援）：
//   東広島市「市民協働のまちづくり 活動応援補助金 活動集（R6）」 https://www.city.higashihiroshima.lg.jp/material/files/group/16/R6houkokusassi.pdf
//   ※団体の現在の活動状況は確認できず（本文に記載）。代表者名・電話番号は掲載しない
// ・独身証明書（手数料1通300円・本人のみ請求可、本人以外は委任状が必要・令和2年4月1日に200円から改定）：東広島市「戸籍謄本・抄本などの請求」（2024年5月14日更新）
//   https://www.city.higashihiroshima.lg.jp/soshiki/seikatsukankyo/4/6/3113.html
// ・東広島市消費生活センター（082-421-7189・月〜金 9時〜12時/13時〜17時・受付は16時30分まで・市役所北館1階）（2025年9月2日更新）：
//   https://www.city.higashihiroshima.lg.jp/soshiki/seikatsukankyo/14/11/sodan/31918.html
// ・2019〜2025年の婚姻件数・離婚件数・出生数（東広島市・広島県）、2019年・2025年の婚姻件数（広島市・福山市・呉市・竹原市・三原市）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（34広島県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat CSV）
//   2019=000031981490 / 2020=000032118513 / 2021=000032235754 / 2022=000040101507 / 2023=000040207100 / 2024=000040320362 / 2025=000040503626（stat_infid）
//   減少率・割合・県内順位・1か月あたりの件数は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（東広島市・広島県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat statInfId=000032142476）。
//   未婚率（未婚 ÷（総数 − 配偶関係不詳））と人数の合計・倍率は当サイト算出
// ・当サイトDBの東広島市の店舗：/agency/ の2ページ（評点・口コミ数は掲載しない）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・東広島市主催の婚活イベント、市独自の結婚相談窓口、結婚新生活支援事業、民間結婚相談所の利用助成、こいのわの会員登録の料金・条件（メンテナンス中のため）は確認できず（本文に記載）

const CITY = "https://www.city.higashihiroshima.lg.jp";
const KEKKON_URL = `${CITY}/soshiki/kodomomirai/1/kekkonshien/index.html`;
const SCENE_URL = `${CITY}/scene/4/index.html`;
const TEIJU_URL = `${CITY}/soshiki/chiikishinko/1/teiju/20857.html`;
const KAISHU_URL = `${CITY}/soshiki/kensetsu/4_1/akiyahojyokin/42764.html`;
const YUSHI_URL = `${CITY}/sangyo/koyo/1/6771.html`;
const KONIN_URL = `${CITY}/soshiki/seikatsukankyo/4/6/3383.html`;
const KATSUDO_PDF = `${CITY}/material/files/group/16/R6houkokusassi.pdf`;
const KOSEKI_URL = `${CITY}/soshiki/seikatsukankyo/4/6/3113.html`;
const SHOHI_URL = `${CITY}/soshiki/seikatsukankyo/14/11/sodan/31918.html`;
const PREF_KOINOWA_URL = "https://www.pref.hiroshima.lg.jp/site/koinowadeai/";
const PREF_EVENT_URL = "https://www.pref.hiroshima.lg.jp/site/koinowadeai/koinowaivent0.html";
const TAKEHARA_SHIN_URL = "https://www.city.takehara.lg.jp/soshikikarasagasu/kenkofukushika/hojokin_joseikin/1775.html";
const PREF_KOUFU_URL = "https://www.pref.hiroshima.lg.jp/soshiki/248/syoushikakouhukin.html";
const HIROSAPO_TOP_URL = "https://www.hirosapo.jp/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503626";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981490";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（34広島県）から転記（各年・件数）
const trend = [
  { year: 2019, city: 928, divorce: 298, birth: 1457, pref: 13185 },
  { year: 2020, city: 823, divorce: 259, birth: 1424, pref: 11765 },
  { year: 2021, city: 751, divorce: 287, birth: 1370, pref: 11116 },
  { year: 2022, city: 785, divorce: 285, birth: 1374, pref: 10883 },
  { year: 2023, city: 701, divorce: 297, birth: 1234, pref: 10083 },
  { year: 2024, city: 714, divorce: 314, birth: 1225, pref: 10099 },
  { year: 2025, city: 735, divorce: 292, birth: 1174, pref: 10249 },
];

// 同 2019年・2025年（東広島市と近隣の市・広島県）
const area = [
  { area: "東広島市", m2019: 928, m2025: 735 },
  { area: "広島市", m2019: 6236, m2025: 5166 },
  { area: "福山市", m2019: 2309, m2025: 1707 },
  { area: "呉市", m2019: 874, m2025: 639 },
  { area: "三原市", m2019: 353, m2025: 223 },
  { area: "竹原市", m2019: 86, m2025: 67 },
  { area: "広島県", m2019: 13185, m2025: 10249 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", cM: "71.0%", cF: "55.6%", pM: "69.0%", pF: "57.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: "40.9%", cF: "26.9%", pM: "43.8%", pF: "31.8%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: "29.8%", cF: "17.2%", pM: "31.7%", pF: "21.5%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: "25.5%", cF: "13.3%", pM: "27.4%", pF: "18.2%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: "23.5%", cF: "12.8%", pM: "25.5%", pF: "16.7%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 東広島市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [3483, 2147, 1691];
const unmarriedFemale = [2467, 1312, 925];

// 当サイトDBに収録している、所在地が東広島市の結婚相談所（2026-12-09 時点）
const dbAgencies = [
  { name: "結日和結婚相談所", town: "八本松東", href: "/agency/結日和結婚相談所-4d73/" },
  { name: "結婚相談所 Rose Bridge", town: "西条岡町", href: "/agency/結婚相談所-Rose-Bridge-d787/" },
];

export const metadata: Metadata = {
  title: "東広島市の婚活｜2025年の婚姻は735件で県内の市で3番目、若年夫婦も対象の住宅改修補助は上限30万円",
  description:
    "東広島市の婚活に関する公的な情報を整理しています。市が案内する県の「こいのわ出会いサポートセンター」（2026年12月23日時点で会員登録を一時停止中）、若年夫婦も対象の住宅改修補助（上限30万円）、2019〜2025年の婚姻件数と未婚率をまとめています。",
  alternates: { canonical: "/knowledge/higashihiroshima/" },
};

const faqs = [
  {
    q: "東広島市に公的な結婚相談所はありますか？",
    a: "2026年12月9日時点で、東広島市が独自に運営する結婚相談窓口は、市の公式サイトでは確認できませんでした。市の「結婚支援」のページ（こども家庭課）に掲載されているのは、広島県が活動を支援する「こいのわ出会いサポートセンター」へのリンクのみです。ただし、こいのわは2026年12月23日時点で、メンテナンスのため会員登録を一時停止しています。問い合わせ先は、こいのわ出会いサポートセンター（電話 082-511-1216）です。",
  },
  {
    q: "東広島市主催の婚活イベントはありますか？",
    a: "2026年12月9日時点で、東広島市が主催する婚活イベントの案内は、市の公式サイトでは確認できませんでした。市の「市民協働のまちづくり 活動応援補助金」の令和6年度の活動集には、市民活動団体「恋まち東広島」が市内の店舗や施設で婚活イベントを3回開き、12組がマッチングしたと掲載されています。この団体の現在の活動状況は、当サイトでは確認できていません。",
  },
  {
    q: "東広島市に結婚新生活支援（新婚世帯への住居費補助）はありますか？",
    a: "2026年12月9日時点で、東広島市の公式サイトに結婚新生活支援事業の案内は確認できませんでした。広島県が公表している地域少子化対策重点推進交付金の活用事業の一覧でも、令和8年度に結婚新生活支援事業を実施する市町として掲載されているのは竹原市・三原市・江田島市・神石高原町で、東広島市は含まれていません（このうち竹原市は、令和7年度で新規の受付を終了しています）。新婚世帯も対象になりうる市の制度としては、人口減少地域で親世帯と同居するためのリフォームや中古住宅のリフォームに、費用の3分の1（上限30万円）を補助する「人口減少地域移住等住宅改修支援事業補助金」があります。",
  },
  {
    q: "人口減少地域移住等住宅改修支援事業補助金は、どのような世帯が対象ですか？",
    a: "18歳未満の子を扶養し同居している子育て世帯と、年齢の合計が満80歳以下の夫婦または婚姻予定の方（若年夫婦世帯）が対象です。対象地域は、八本松町の一部（原小学校・吉川小学校の学区）、志和町、高屋町の一部（高屋東小学校・造賀小学校の学区）、黒瀬町の一部（板城西小学校・上黒瀬小学校・乃美尾小学校の学区）、福富町、豊栄町、河内町、安芸津町です。補助金の交付申請は必ず改修前に行い、交付決定後に工事に着手する必要があります。担当は住宅課（082-420-0946）です。",
  },
  {
    q: "東広島市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、東広島市の婚姻件数は2019年の928件から2025年は735件となり、6年間で約20.8%減少しました（当サイト算出）。広島県全体の減少率（約22.3%）よりやや小さい減り方です。2023年の701件を底に、2024年は714件、2025年は735件と2年続けて増えています。2025年の件数は広島市・福山市に次いで県内の市で3番目です（当サイト算出）。",
  },
  {
    q: "東広島市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査によると、東広島市の25〜39歳の未婚者は男性7,321人、女性4,704人で、男性が女性の約1.6倍です（当サイト算出）。配偶関係「不詳」を除いて算出した未婚率は、女性は25〜49歳のすべての年代で広島県・全国を下回っています。男性は30〜49歳で県・全国を下回る一方、25〜29歳は71.0%で、広島県（69.0%）を上回りました。",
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
  headline: "東広島市で婚活をする方へ：市の結婚支援の案内先（こいのわ）、新婚世帯も対象になりうる住宅改修補助、婚姻件数の推移と未婚率",
  description:
    "東広島市の結婚支援のページが案内する広島県の「こいのわ出会いサポートセンター」の状況、結婚新生活支援事業の有無と住宅改修補助、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-09",
  dateModified: "2026-12-23",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/higashihiroshima/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "東広島市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/higashihiroshima/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeHigashihiroshima() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const cityDrop = pct(first.city, last.city);
  const prefDrop = pct(first.pref, last.pref);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "東広島市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          東広島市で婚活をする方へ：市の結婚支援の案内先（こいのわ）、新婚世帯も対象になりうる住宅改修補助、婚姻件数の推移と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月23日（こいのわの会員登録の停止と竹原市の新規受付の終了は12月23日に広島県・竹原市の公式ページで確認。東広島市の結婚支援・移住定住支援・住宅改修補助・提携融資・戸籍証明のページ、広島県の地域少子化対策重点推進交付金のページは、12月9日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />東広島市の結婚支援は、県の「こいのわ」への案内が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東広島市の「結婚支援」のページに掲載されているのは、<strong>広島県が活動を支援する「こいのわ出会いサポートセンター」へのリンクのみ</strong>です。こいのわは、<strong>メンテナンスのため会員登録を一時停止</strong>しています（県のページの2026年12月18日掲載分）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市主催の婚活イベント、市独自の結婚相談窓口、<strong>結婚新生活支援事業</strong>の案内は、市の公式サイトでは確認できませんでした（2026年12月9日時点）。県の交付金活用事業の一覧でも、令和8年度に結婚新生活支援事業を行う市町に東広島市は含まれていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>人口減少地域で親世帯と同居する場合などのリフォームに、<strong>費用の3分の1（上限30万円）を補助する制度</strong>があり、年齢の合計が満80歳以下の夫婦または婚姻予定の方も対象です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東広島市の婚姻件数は2019年の<strong>{first.city}件から2025年は{last.city}件</strong>（約{cityDrop}%減）で、県全体（約{prefDrop}%減）よりやや小さい減り方です。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東広島市から利用できる公的な結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでは2026年12月9日に東広島市と広島県の公式サイトを確認し、東広島市にお住まいの方が利用できる結婚に関連する主な制度を次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>名称・運営</th><th className={th}>内容</th><th className={th}>費用・補助額</th><th className={th}>主な条件・状況</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={PREF_KOINOWA_URL} {...ext}>こいのわ出会いサポートセンター</a><br />広島県が活動を支援（事務局 公益財団法人ひろしまこども夢財団）</td><td className={td}>県内の出会いイベントの掲載、ボランティアが参加者をサポートする「こいのわカフェ」の案内</td><td className={td}>会員登録の料金は県のページに記載なし。イベントの参加費は回ごとに異なる</td><td className={td}>会員登録を一時停止中（2026年12月23日確認）。東広島市の「結婚支援」のページの案内先</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KAISHU_URL} {...ext}>人口減少地域移住等住宅改修支援事業補助金</a><br />東広島市（住宅課）</td><td className={td}>人口減少地域で親世帯と同居するためのリフォーム、移住のために取得した中古住宅のリフォームの費用を補助</td><td className={td}>補助対象経費の3分の1（上限30万円）</td><td className={td}>子育て世帯、または年齢の合計が満80歳以下の夫婦・婚姻予定の方。対象地域内の住宅に限る</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={YUSHI_URL} {...ext}>東広島市提携融資制度</a><br />東広島市・中国労働金庫</td><td className={td}>冠婚葬祭費などの資金を低利で融資</td><td className={td}>年2.02%（保証料込み・固定）。教育費・住宅費以外は200万円以内・7年以内</td><td className={td}>市内に勤務または居住する勤労者。金利は令和8年4月1日〜令和9年3月31日の適用分</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={KONIN_URL} {...ext}>東広島市オリジナル婚姻届</a><br />東広島市（市民課）</td><td className={td}>酒蔵の杉玉、なまこ壁、市の木の松、市の花のつつじなどを取り入れた婚姻届</td><td className={td}>無料（市民課・支所・出張所で配布、A3に拡大印刷して利用も可）</td><td className={td}>全国どの市区町村の窓口でも届出に利用できる</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              東広島市の公式サイトの「結婚・離婚」のページに掲載されているのは、婚姻届などの戸籍の届出とひとり親家庭への支援です。市が運営する結婚相談窓口、市主催の婚活イベント、民間の結婚相談所の入会費用を助成する制度は、公式サイトでは確認できませんでした（2026年12月9日時点）。
            </p>
            <p>
              なお、市の「市民協働のまちづくり 活動応援補助金」の令和6年度の活動集には、市民活動団体「恋まち東広島」の活動が掲載されています。市内の店舗や施設で婚活イベントを3回開き、12組がマッチング（男女各12名で3組、男女各8名で4組、男女各12名で5組）したこと、マッチング後も交際や結婚に向けた相談に応じる伴走型の支援を行っていることが記載されています。市が主催する事業ではなく、現在の活動状況も当サイトでは確認できていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KEKKON_URL} {...ext}>東広島市「結婚支援」</a>・<a href={SCENE_URL} {...ext}>「結婚・離婚」</a>・<a href={KAISHU_URL} {...ext}>「人口減少地域移住等住宅改修支援事業補助金」（2026年3月31日更新）</a>・<a href={YUSHI_URL} {...ext}>「低利で安心な勤労者のための東広島市提携融資制度」（2026年4月1日更新）</a>・<a href={KONIN_URL} {...ext}>「東広島市オリジナル婚姻届があります」（2024年11月15日更新）</a>・<a href={KATSUDO_PDF} {...ext}>「市民協働のまちづくり 活動応援補助金 活動集（R6）」（PDF）</a>・<a href={PREF_KOINOWA_URL} {...ext}>広島県「こいのわ（こいのわ出会いサポートセンター）」（掲載日 2026年12月18日）</a>（こいのわは2026年12月23日、ほかは12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">県の「こいのわ出会いサポートセンター」の状況（2026年12月23日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              「こいのわ（こいのわ出会いサポートセンター）」は、結婚を希望する男女を応援するプロジェクトで、広島県はその活動を支援しています。県の案内によると、こいのわは県内各地の出会いイベントを掲載しているほか、地域・企業・団体と連携した取組を行っています。地域のレストランやカフェなどが主催する「こいのわカフェ」では、「こいのわボランティア」が会話の盛り上げやイベント後のカップルのフォローを担当しています。2026年9月末時点の会員数は19,070名、会員から寄せられた成婚の報告は1,097件です。
            </p>
            <p>
              広島県のページには、2026年12月23日時点で「現在メンテナンス中のため会員登録を一時停止しております」と記載されています。こいのわの公式サイト（hirosapo.jp）は「メンテナンスのお知らせ」のみを表示しており、再開の時期はどちらにも記載がありません。問い合わせ先は、こいのわ出会いサポートセンター（電話 082-511-1216、メール info@hirosapo.jp）です。
            </p>
            <p>
              2026年12月21日掲載の県のイベント一覧では、三原市で2027年1月24日に開かれる「新春の恋活イベント」（20〜35歳、男女とも2,500円）が、1月10日を締切として参加者を募集しています。県のページには「イベントに参加するためには、会員登録が必要です」と記載されているため、未登録の方が申し込めるかどうかは、申込み前に主催者へご確認ください。
            </p>
            <p>
              広島県の地域少子化対策重点推進交付金の活用事業によると、県は令和8年度、「出会い・結婚支援こいのわ事業」としてボランティアの育成等（交付決定額4,085千円）、結婚に関するポジティブなイメージの浸透に向けたワークショップの開催等（3,000千円）、出会い・結婚支援センターの運営支援（7,526千円）を実施しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_KOINOWA_URL} {...ext}>広島県「こいのわ（こいのわ出会いサポートセンター）」（掲載日 2026年12月18日）</a>・<a href={PREF_EVENT_URL} {...ext}>広島県「【イベント参加者募集中！】こいのわ出会いサポートセンター」（掲載日 2026年12月21日）</a>・<a href={HIROSAPO_TOP_URL} {...ext}>こいのわ出会いサポートセンター 公式サイト</a>・<a href={PREF_KOUFU_URL} {...ext}>広島県「広島県地域少子化対策重点推進交付金について」（掲載日 2026年6月19日）</a>（いずれも2026年12月23日確認）。メンテナンス終了後の内容は、公式サイトでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚新生活支援事業の状況と、新婚世帯も対象になりうる住宅改修補助</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚に伴う住居費や引越費用を補助する結婚新生活支援事業について、当サイトでは2026年12月9日時点で、東広島市の公式サイトに案内を確認できませんでした。市が住まい・仕事・子育ての支援をまとめた「令和8年度の移住・定住に関する市の支援制度」の一覧（2026年4月23日更新）にも掲載はありません。
            </p>
            <p>
              広島県が公表している地域少子化対策重点推進交付金の活用事業の一覧では、令和8年度に結婚新生活支援事業を実施する市町として竹原市・三原市・江田島市・神石高原町が掲載されており、東広島市は含まれていません。このうち<a href={TAKEHARA_SHIN_URL} {...ext}>竹原市は、令和7年度で新規の受付を終了</a>しており、令和8年度の対象は、令和7年度に補助の決定を受けて上限額に達していない世帯のみです（2026年12月23日確認）。東広島市がこの交付金を活用したのは、令和3年度（交付決定額475千円・ライフデザインセミナー、子育て支援カフェ）と、平成28〜30年度（こども未来プロジェクト推進事業）です。
            </p>
            <p>
              新婚世帯も対象になりうる市の制度として、住宅課の「人口減少地域移住等住宅改修支援事業補助金」があります。内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象世帯</td><td className={td}>18歳未満の子を扶養し同居している子育て世帯、または年齢の合計が満80歳以下の夫婦・婚姻予定の方（若年夫婦世帯）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象工事</td><td className={td}>親世帯（5年以上居住）と新たに同居するための親世帯住宅の改修、または申請日前3年以内に取得した戸建て中古住宅の改修。改修後は5年以上居住すること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象地域</td><td className={td}>八本松町の一部（原小学校・吉川小学校の学区）、志和町、高屋町の一部（高屋東小学校・造賀小学校の学区）、黒瀬町の一部（板城西小学校・上黒瀬小学校・乃美尾小学校の学区）、福富町、豊栄町、河内町、安芸津町。土砂災害特別警戒区域の区域外に限る</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助金額</td><td className={td}>補助対象経費の3分の1（上限30万円）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>手続き</td><td className={td}>改修工事の契約を結ぶ前に交付申請し、交付決定後に着手する。申請した年度中に完了し、実績報告が必要。担当は住宅課（082-420-0946）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              この補助金は結婚そのものを要件とする制度ではなく、対象地域も市の一部に限られます。西条町など対象地域外の住宅は対象になりません。結婚資金の借入れについては、市内に勤務または居住する勤労者が中国労働金庫を通じて利用できる「東広島市提携融資制度」があり、資金使途に冠婚葬祭費が含まれています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TEIJU_URL} {...ext}>東広島市「令和8年度の移住・定住に関する市の支援制度を取りまとめました」（2026年4月23日更新）</a>・<a href={KAISHU_URL} {...ext}>「人口減少地域移住等住宅改修支援事業補助金」（2026年3月31日更新）</a>・<a href={YUSHI_URL} {...ext}>「低利で安心な勤労者のための東広島市提携融資制度」（2026年4月1日更新）</a>・<a href={PREF_KOUFU_URL} {...ext}>広島県「広島県地域少子化対策重点推進交付金について」（掲載日 2026年6月19日）</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東広島市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、東広島市の婚姻件数・離婚件数・出生数と、広島県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>東広島市 婚姻件数</th><th className={th}>東広島市 離婚件数</th><th className={th}>東広島市 出生数</th><th className={th}>広島県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.city}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.pref.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              東広島市の婚姻件数は6年間で{first.city - last.city}件、約{cityDrop}%減少し、広島県全体の減少率（約{prefDrop}%）よりやや小さい減り方でした（当サイト算出）。2020年に前年から約11.3%減った後は700件台で推移し、2023年の701件を底に、2024年は714件、2025年は{last.city}件と2年続けて増えています。2025年の{last.city}件は、1か月あたり約{(last.city / 12).toFixed(0)}件に相当します。出生数は2019年の1,457人から2025年は1,174人に減少しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>2019年 婚姻件数</th><th className={th}>2025年 婚姻件数</th><th className={th}>減少率</th></tr></thead>
                <tbody>
                  {area.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF]"><td className={td}>{a.area}</td><td className={td}>{a.m2019.toLocaleString("ja-JP")}件</td><td className={td}>{a.m2025.toLocaleString("ja-JP")}件</td><td className={td}>約{pct(a.m2019, a.m2025)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の東広島市の婚姻件数は広島県全体の約{((last.city / last.pref) * 100).toFixed(1)}%で、広島市（5,166件）・福山市（1,707件）に次いで県内の市で3番目の件数です（当サイト算出）。2019年からの減少率は、近隣の呉市（約26.9%）・三原市（約36.8%）・竹原市（約22.1%）より小さく、広島市（約17.2%）より大きくなっています。婚姻件数は年齢構成や転入・転出の影響も受けるため、この統計だけで増減の理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（34広島県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月9日確認）。減少率・割合・県内の順位・1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東広島市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>東広島市 男性</th><th className={th}>東広島市 女性</th><th className={th}>広島県 男性</th><th className={th}>広島県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.cM}</td><td className={td}>{c.cF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。東広島市の女性の未婚率は、25〜49歳のすべての年代で広島県・全国を下回っており、35〜39歳は17.2%（広島県21.5%・全国23.6%）、40〜44歳は13.3%（広島県18.2%・全国19.4%）でした。男性は30〜49歳で県・全国を下回る一方、25〜29歳は71.0%で広島県（69.0%）を上回っています。
            </p>
            <p>
              未婚者の人数で見ると、東広島市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。国勢調査は常住地による集計のため、通勤・通学先を含めた出会いの範囲とは一致しません。未婚者の男女比の全国的な傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口（e-Stat）</a>（2026年12月9日確認）。未婚率と人数の合計・倍率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>こいのわ出会いサポートセンター（広島県が支援）</td><td className={td}>会員登録の料金は県のページに記載なし。会員登録は一時停止中（2026年12月23日確認）</td><td className={td}>県内の出会いイベントへの参加、ボランティアがサポートする「こいのわカフェ」</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2026年12月9日時点で、東広島市には市独自の結婚相談窓口や、民間の結婚相談所の入会費用を助成する制度は確認できませんでした。県のこいのわも会員登録を停止しているため、こいのわの再開を待つか、民間の結婚相談所を全額自己負担で利用する前提で比較するのが目安です。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所が選択肢になります。
            </p>
            <p>
              当サイトのデータベースに掲載している、所在地が東広島市の結婚相談所は次の{dbAgencies.length}か所です。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {dbAgencies.map((a) => (
                <li key={a.href}><Link href={a.href} className="underline">{a.name}</Link><span className="text-[#2C2C2C]/55">（東広島市{a.town}）</span></li>
              ))}
            </ul>
            <p>
              広島市内の相談所や、自宅から活動できるオンライン型も含めて比べる場合は、<Link href="/area/hiroshima/" className="underline">広島の結婚相談所</Link>と<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>をご覧ください。結婚相談所に入会する際に求められることが多い独身証明書は本籍地の市区町村で発行され、東広島市に本籍がある方の手数料は1通300円です（本人のみ請求でき、本人以外が請求する場合は本人が作成した委任状が必要）。結婚相手紹介サービスの契約でトラブルが生じた場合は、東広島市消費生活センター（082-421-7189・月〜金曜の9時〜12時、13時〜17時、受付は16時30分まで）に相談できます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。独身証明書の手数料は<a href={KOSEKI_URL} {...ext}>東広島市「戸籍謄本・抄本などの請求」（2024年5月14日更新）</a>、消費生活センターの案内は<a href={SHOHI_URL} {...ext}>東広島市「東広島市消費生活センター相談窓口」（2025年9月2日更新）</a>で、2026年12月9日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kisarazu/" className={pill}>木更津市の婚活支援</Link>
            <Link href="/knowledge/iwata/" className={pill}>磐田市の婚活支援</Link>
            <Link href="/knowledge/hirosaki/" className={pill}>弘前市の婚活支援</Link>
            <Link href="/knowledge/tajimi/" className={pill}>多治見市の婚活支援</Link>
            <Link href="/area/hiroshima/" className={pill}>広島の結婚相談所</Link>
            <Link href="/knowledge/kure/" className={pill}>呉市の婚活と相談所の料金</Link>
            <Link href="/knowledge/kurashiki/" className={pill}>倉敷市の婚活（くら婚・同窓会補助金）</Link>
            <Link href="/knowledge/okayama/" className={pill}>岡山県の結婚支援（おかやま縁むすびネット）</Link>
            <Link href="/knowledge/yamaguchi/" className={pill}>やまぐち結婚応縁センター（山口県）</Link>
            <Link href="/knowledge/shimane/" className={pill}>島根県の結婚支援</Link>
            <Link href="/knowledge/tottori/" className={pill}>えんトリー（鳥取県）</Link>
            <Link href="/knowledge/ehime/" className={pill}>愛媛県の結婚支援</Link>
            <Link href="/knowledge/kitakyushu/" className={pill}>北九州市の婚活支援</Link>
            <Link href="/knowledge/okazaki/" className={pill}>岡崎市の婚活支援</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の流れ</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

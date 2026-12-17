import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-18 確認）。
// ・縁むすび応援センターかかみがはら愛meets（各務原市結婚相談所）の所在地・開所日時・予約・持参品・費用不要・独身証明書（令和8年4月1日以降）：
//   各務原市（ページ番号1005629・令和8年5月28日更新）https://www.city.kakamigahara.lg.jp/shisei/shisetsu/1005628/1005629.html
// ・初回登録後はオンライン面談でも利用可：同「婚活相談会」（1025252・令和8年7月14日更新）https://www.city.kakamigahara.lg.jp/shisei/torikumi/1019425/1025252.html
// ・各務原市おせっかいさん（令和7年8月7日に4名認定・無償・担当制）：同（1025482・令和8年7月14日更新）https://www.city.kakamigahara.lg.jp/shisei/torikumi/1019425/1025482.html
// ・会員登録数162人（令和6年度12月）、引き合わせ成立202人（令和5年度）、来訪者757人（令和5年度）、令和6年度の空宙婚79人・マッチング率44.7%・女性の募集が課題：
//   同「令和6年度補正分 地域少子化対策重点推進交付金 実施計画書」PDF https://www.city.kakamigahara.lg.jp/_res/projects/default_project/_page_/001/005/629/r7koufukin_keikaku.pdf
// ・会員限定イベント「であえーる」：同（1029739・令和8年11月26日更新）https://www.city.kakamigahara.lg.jp/shisei/torikumi/1019425/1029739.html ／申込サイト https://rarara-deaeru.com/
// ・空宙婚：令和6年度（1022128）・令和7年度（1024786）・令和8年度（1027749）。終了の表示は https://rarara-soracon.com/
// ・マリサポカフェ（令和8年7月20日・終了）：同（1025555・令和8年7月14日更新）
// ・県センターの全システム停止：岐阜県「結婚支援」（記事ID 0008309・2026年12月15日更新）https://www.pref.gifu.lg.jp/page/8309.html（停止の原因はメンテナンスとのみ記載。それ以上は書かない）
// ・結婚新生活支援：岐阜県（記事ID 0221752・2026年6月19日更新）の26市町村に各務原市なし https://www.pref.gifu.lg.jp/page/221752.html
//   各務原市「令和8年度 各務原市の補助金一覧」PDF（1022117）に結婚関係の補助金なし。令和5年6月受付の提案への回答（1018791・令和7年4月25日更新）「現時点においては実施の予定はございません」
// ・移住支援金（1007933・令和8年5月11日更新）、空家バンク登録物件改修補助（1021658・令和7年8月26日更新）、独身証明書300円（1001385・令和8年10月1日更新）
// ・婚姻件数：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（21岐阜県）e-Stat 各年CSV
//   2019=000031981477 / 2020=000032118500 / 2021=000032235741 / 2022=000040101494 / 2023=000040207087 / 2024=000040320349 / 2025=000040503613
// ・未婚者数：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚率＝未婚÷（総数−配偶関係不詳）
// ・IBJ の市別の相談所数と ANGEL の料金：IBJ 公式の市別ページ https://www.ibjapan.com/area/gifu/kakamigahara/ ほか・https://www.ibjapan.com/area/gifu/62067/
//   ANGEL の1年総額＝110,000＋13,200×12＋110,000＝378,400円（お見合い料5,000円/回は別）
// ・民間24社の1年総額：当サイト /knowledge/cost/ の実査値

const CITY = "https://www.city.kakamigahara.lg.jp";
const SOUDAN_URL = `${CITY}/shisei/shisetsu/1005628/1005629.html`;
const RENEWAL_URL = `${CITY}/shisei/torikumi/1019425/1025252.html`;
const OSEKKAI_URL = `${CITY}/shisei/torikumi/1019425/1025482.html`;
const PLAN_URL = `${CITY}/_res/projects/default_project/_page_/001/005/629/r7koufukin_keikaku.pdf`;
const DEAERU_URL = `${CITY}/shisei/torikumi/1019425/1029739.html`;
const DEAERU_SITE_URL = "https://rarara-deaeru.com/";
const SORACON_SITE_URL = "https://rarara-soracon.com/";
const EV_R6_URL = `${CITY}/shisei/torikumi/1019425/1024778/1022128.html`;
const EV_R7_URL = `${CITY}/shisei/torikumi/1019425/1024778/1024786.html`;
const EV_R8_URL = `${CITY}/shisei/torikumi/1019425/1024778/1027749.html`;
const CAFE_URL = `${CITY}/shisei/torikumi/1019425/1025555.html`;
const SHOMEI_URL = `${CITY}/life/koseki/1001384/1001385.html`;
const HOJO_URL = `${CITY}/shisei/zaisei/1022117.html`;
const KAITOU_URL = `${CITY}/shisei/message/1006142/1006145/1006205/1018791.html`;
const IJU_URL = `${CITY}/shisei/koho/1007930/1007933.html`;
const AKIYA_URL = `${CITY}/life/sumai/1001763/1021658.html`;
const PREF_KEKKON_URL = "https://www.pref.gifu.lg.jp/page/8309.html";
const PREF_SHINSEIKATSU_URL = "https://www.pref.gifu.lg.jp/page/221752.html";
const IBJ_CITY_URL = "https://www.ibjapan.com/area/gifu/kakamigahara/";
const IBJ_ANGEL_URL = "https://www.ibjapan.com/area/gifu/62067/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503613";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981477";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 市の婚活イベントの回数・定員（各年度の市のページから集計）
const events = [
  { year: "令和6年度", name: "空宙婚", count: 2, seats: 80, detail: "9月23日に航空宇宙博物館で2回。各回 男女各20名" },
  { year: "令和7年度", name: "空宙婚", count: 6, seats: 180, detail: "9月20日〜10月5日に3会場で6回。各回 男女各15名" },
  { year: "令和8年度", name: "空宙婚", count: 6, seats: 180, detail: "9月12日〜10月11日に3会場で6回。各回 男女各15名（終了）" },
  { year: "令和8年度", name: "であえーる（相談所の会員限定）", count: 4, seats: 48, detail: "12月5日に2回（終了）、2027年1月30日に2回。各回 男女各6名" },
];

// 人口動態統計（確定数）中巻 総覧 第2表（21岐阜県）
const trend = [
  { year: 2019, city: 642, divorce: 241, gifu: 8227 },
  { year: 2020, city: 526, divorce: 203, gifu: 7003 },
  { year: 2021, city: 528, divorce: 176, gifu: 6589 },
  { year: 2022, city: 541, divorce: 185, gifu: 6525 },
  { year: 2023, city: 504, divorce: 182, gifu: 6076 },
  { year: 2024, city: 507, divorce: 193, gifu: 6263 },
  { year: 2025, city: 501, divorce: 196, gifu: 6051 },
];

// 近隣の市との比較（婚姻件数＝同上、支援＝岐阜県の実施市町村一覧、相談所数＝IBJ公式の市別ページ）
const neighbors = [
  { area: "各務原市", m2019: 642, m2025: 501, support: "掲載なし", ibj: 1 },
  { area: "岐阜市", m2019: 1885, m2025: 1490, support: "掲載あり", ibj: 19 },
  { area: "関市", m2019: 337, m2025: 245, support: "掲載あり", ibj: 1 },
  { area: "羽島市", m2019: 243, m2025: 204, support: "掲載なし", ibj: 3 },
  { area: "美濃加茂市", m2019: 230, m2025: 199, support: "掲載なし", ibj: 1 },
  { area: "可児市", m2019: 419, m2025: 305, support: "掲載なし", ibj: 1 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は各務原市の未婚者数、率は配偶関係不詳を除いて算出
const census = [
  { age: "25〜29歳", cM: 2391, cF: 1727, rM: "73.3%", rF: "58.7%", gM: "73.1%", gF: "60.2%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 1648, cF: 928, rM: "44.8%", rF: "27.4%", gM: "47.6%", gF: "31.5%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 1266, cF: 713, rM: "31.6%", rF: "18.4%", gM: "33.7%", gF: "19.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 1279, cF: 742, rM: "26.6%", rF: "16.2%", gM: "28.2%", gF: "16.0%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 1449, cF: 757, rM: "24.9%", rF: "13.3%", gM: "25.5%", gF: "13.8%", jM: "27.2%", jF: "17.6%" },
];

export const metadata: Metadata = {
  title: "各務原の婚活｜市の結婚相談所は週3日・登録無料、会員限定イベントは2027年1月30日開催",
  description:
    "各務原市で使える婚活の場と費用を整理しています。市の結婚相談所「愛meets」は水・土・金曜夜の週3日開所で登録無料。会員限定イベントの申込期限、県のシステム停止の状況、市内の民間相談所の料金、未婚率も掲載しています。",
  alternates: { canonical: "/knowledge/kakamigahara/" },
};

const faqs = [
  {
    q: "各務原市の結婚相談所はどこにあり、いつ開いていますか？",
    a: "「縁むすび応援センターかかみがはら愛meets（各務原市結婚相談所）」は、産業文化センター4階（那加桜町2-186）にあります。開所は毎週水曜日・土曜日の午前9時30分〜午後3時（正午〜午後1時は昼休み）と、毎週金曜日の午後6時〜午後9時で、いずれも祝日を除きます。金曜日の夜間は令和7年9月からの試行です。予約制で、来所の3日前までにオンラインで予約します（2026年12月18日確認）。",
  },
  {
    q: "各務原市の結婚相談所は登録に費用がかかりますか？",
    a: "市の公式ページには「登録料、手数料などの費用は一切不要です」と記載されています。ただし、登録時には発行から3か月以内の独身証明書または戸籍抄本が必要で、独身証明書を各務原市で取る場合の手数料は300円です。",
  },
  {
    q: "おみサポ・ぎふは今使えますか？",
    a: "岐阜県の2026年12月15日更新のページでは、ぎふマリッジサポートセンターのホームページとマッチングシステムなど全てのシステムがメンテナンスのため停止中で、復旧時期の見込みは立っていないと案内されています。電話（058-201-0141）やメールでの相談は受け付けています。",
  },
  {
    q: "これから申し込める各務原市の婚活イベントはありますか？",
    a: "2026年12月18日時点で募集しているのは、相談所の会員限定イベント「であえーる」の2027年1月30日（土）の2回です。対象は概ね40〜59歳の回と概ね50〜69歳の回で、定員は各回男女各6名、参加費は無料、応募期限は2026年12月23日（水）です。20代〜40代前半を対象とした令和8年度の「空宙婚」は、10月11日の回で終了しています。",
  },
  {
    q: "各務原市に結婚新生活支援補助金はありますか？",
    a: "確認できませんでした。岐阜県が公表している令和8年度の実施26市町村の一覧に各務原市はなく、市の「令和8年度 補助金一覧」にも結婚に関する補助金は掲載されていません。市は、令和5年6月に受け付けた提案への回答で「現時点においては実施の予定はございません」と説明しています。近隣では岐阜市と関市が県の一覧に掲載されています。",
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
  headline: "各務原市の婚活の場と費用：市の結婚相談所「愛meets」、市の婚活イベント、民間の結婚相談所",
  description:
    "各務原市結婚相談所の開所日・登録方法・費用、空宙婚とであえーるの開催状況、岐阜県のシステム停止、市内の民間相談所の料金、婚姻件数と未婚率を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kakamigahara/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "各務原市の婚活", item: "https://mu-su-bi-ba.com/knowledge/kakamigahara/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const table = "w-full min-w-[560px] text-sm border border-[#E5DCCF]";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);
const num = (n: number) => n.toLocaleString("ja-JP");

export default function KnowledgeKakamigahara() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const young = census.slice(0, 3);
  const sumM = young.reduce((s, c) => s + c.cM, 0);
  const sumF = young.reduce((s, c) => s + c.cF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "各務原市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          各務原市の婚活の場と費用：市の結婚相談所「愛meets」、市の婚活イベント、民間の結婚相談所
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月18日（開所日時・イベント・料金・県のシステムの状況は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />費用をかけずに始めるなら、週3日開所している市の結婚相談所が窓口になります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>各務原市の結婚相談所「縁むすび応援センターかかみがはら愛meets（あいみーつ）」は、<strong>水曜・土曜の日中と金曜の夜に開所し、登録料・手数料は無料</strong>です。会員には、市が認定した「おせっかいさん」が担当制で無償のサポートを行う制度もあります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市のイベントで現在募集中なのは、<strong>会員限定「であえーる」の2027年1月30日の2回（概ね40〜59歳、概ね50〜69歳）</strong>です。応募期限は2026年12月23日で、参加費は無料です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>お相手探しに使う<strong>岐阜県のマッチングシステム「おみサポ・ぎふ」は停止中</strong>で、復旧時期は示されていません。登録の前に、利用できる範囲を相談所へご確認ください。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>民間では、IBJの公式サイトで所在地が各務原市の加盟相談所は1件です。公表されている料金で1年間活動して成婚した場合は<strong>378,400円</strong>（お見合い料は別）となります。</span></li>
          </ul>
        </div>

        <div className="border border-[#C9A36A] bg-[#FFF9EE] rounded-2xl p-5 sm:p-6 mb-10 text-sm text-[#2C2C2C]/85 leading-relaxed">
          <p className="font-medium text-[#2C2C2C] mb-2">【重要】岐阜県の「おみサポ・ぎふ」はシステムとホームページを停止しています（2026年12月18日確認）</p>
          <p className="mb-2">岐阜県の発表（2026年12月15日更新）によると、ぎふマリッジサポートセンターのホームページ、マッチングシステムなど全てのシステムが、メンテナンスのためサービスを停止しています。復旧時期の見込みは立っていないとされています。</p>
          <p className="mb-2">電話とメールによる相談は受け付けています。電話は058-201-0141で、受付は月曜日〜日曜日の午前9時〜午後5時、水曜日・金曜日はオンラインで午後8時30分まで対応しています（祝日・お盆・年末年始などを除く）。</p>
          <p className="text-xs text-[#2C2C2C]/60">出典：<a href={PREF_KEKKON_URL} {...ext}>岐阜県「結婚支援」（2026年12月15日更新）</a></p>
        </div>

        <section className={section}>
          <h2 className={h2}>各務原市で使える婚活の場と費用の一覧</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>婚活の場</th><th className={th}>費用</th><th className={th}>対象</th><th className={th}>2026年12月18日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={SOUDAN_URL} {...ext}>かかみがはら愛meets</a><br />（市の結婚相談所）</td><td className={td}>登録料・手数料は無料</td><td className={td}>結婚・再婚を望む独身の方</td><td className={td}>開所日の相談を案内中。連携する県のシステムは停止中</td></tr>
                  <tr className={tr}><td className={td}><a href={DEAERU_URL} {...ext}>であえーる</a><br />（市主催）</td><td className={td}>無料</td><td className={td}>市の結婚相談所の会員。回ごとに対象年齢あり</td><td className={td}>2027年1月30日の2回を募集中（12月23日まで）</td></tr>
                  <tr className={tr}><td className={td}><a href={EV_R8_URL} {...ext}>空宙婚（そらこん）</a><br />（市主催）</td><td className={td}>無料</td><td className={td}>市内在住・在勤、または市への観光や移住に関心のある独身の方</td><td className={td}>令和8年度の6回は終了</td></tr>
                  <tr className={tr}><td className={td}><a href={CAFE_URL} {...ext}>マリサポカフェ</a><br />（岐阜県主催）</td><td className={td}>無料</td><td className={td}>県内在住・在勤の独身の方</td><td className={td}>市役所での開催は2026年7月20日に終了</td></tr>
                  <tr className={tr}><td className={td}><a href={IBJ_ANGEL_URL} {...ext}>ANGEL</a><br />（民間・IBJ加盟）</td><td className={td}>初期費用110,000円、月会費13,200円、成婚料110,000円、お見合い料5,000円（税込）</td><td className={td}>相談所の入会条件による</td><td className={td}>IBJの公式サイトに掲載</td></tr>
                  <tr className={tr}><td className={td}>民間の結婚相談所<br />（当サイト実査24社）</td><td className={td}>1年の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td><td className={td}><Link href="/knowledge/cost/" className="underline">料金の内訳</Link></td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：表内の各公式ページ（いずれも2026年12月18日確認）。空宙婚の終了は<a href={SORACON_SITE_URL} {...ext}>専用ウェブサイト</a>の表示によります。24社の総額は、1年で成婚退会した場合の当サイトの計算値です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市の結婚相談所「かかみがはら愛meets」の利用方法</h2>
          <div className={body}>
            <p>
              各務原市結婚相談所は、令和7年9月に「縁むすび応援センターかかみがはら愛meets」へリニューアルしました。愛称は、市内の高校生・大学生や来庁者などの投票で決まったものです。リニューアルに合わせて、金曜日の夜間開所とオンラインでの予約・登録申請が始まりました。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>場所</td><td className={td}>産業文化センター4階（各務原市那加桜町2-186）。同センターなどの駐車場は、認証機の利用で3時間まで無料</td></tr>
                  <tr className={tr}><td className={td}>開所日時</td><td className={td}>毎週水曜日・土曜日 午前9時30分〜午後3時（正午〜午後1時は昼休み）／毎週金曜日 午後6時〜午後9時（試行）。祝日を除く</td></tr>
                  <tr className={tr}><td className={td}>予約</td><td className={td}>来所の3日前までにオンラインで予約（90日先まで）。当日の予約は相談所の電話（058-383-6212、開所日のみ応対）で受付</td></tr>
                  <tr className={tr}><td className={td}>1回の時間</td><td className={td}>初回登録は30〜60分、2回目以降は30分（パソコンでの閲覧15分、残りは希望により相談）</td></tr>
                  <tr className={tr}><td className={td}>登録に必要なもの</td><td className={td}>顔写真のある本人確認書類の写し、独身証明書または戸籍抄本（発行から3か月以内・コピー可）、写真2枚（顔・全身。データ可）、本人のメールアドレス</td></tr>
                  <tr className={tr}><td className={td}>費用</td><td className={td}>登録料・手数料は不要</td></tr>
                  <tr className={tr}><td className={td}>問い合わせ</td><td className={td}>開所時間以外は、まちづくり推進課（058-383-1884、平日8時30分〜17時15分）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              昼休みを除いた開所時間は、祝日のない週で合計12時間です（当サイト算出）。平日の日中に都合がつかない方は、土曜日か金曜日の夜を選べます。登録申請はオンラインで済ませられますが、登録の完了には来所が必要です。市の案内では、登録後はオンラインの面談により来所せずに利用することもできるとされています。
            </p>
            <p>
              独身証明書の提出は、令和8年4月1日以降の新規登録・更新・再登録で必須となりました。各務原市の市民課または市民サービスセンターで取得でき、手数料は300円です。令和8年3月1日からは、本籍地が市外の方も本人に限り請求できます。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">担当制で支援する「各務原市おせっかいさん」</h3>
            <p>
              市が認定した支援者が、相談所の会員を無償でサポートする制度です。市は県内初の取組と説明しており、令和7年8月7日に4名が認定されました。定期的な相談、服装やプロフィールの助言、引き合わせへの同席、交際後の悩みの相談などに利用できます。対応できる人数に限りがあるため、希望しても利用できない場合があります。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">会員の規模</h3>
            <p>
              市が公表している交付金の実施計画書によると、会員登録数は162人（令和6年度の12月時点）、引き合わせが成立した人数は202人（令和5年度）です。市内の会員に加えて、「おみサポ・ぎふ」を通じて県内の他の相談所の会員ともお見合いができます。同システムが停止している間は、相談や独身証明書などの準備を先に進め、閲覧・申込みの再開時期を相談所で確認する進め方が考えられます。システムの通常時の使い方は<Link href="/knowledge/gifu/" className="text-[#A08447] underline">岐阜県のおみサポ・ぎふ</Link>で説明しています。
            </p>
            <p className={src}>出典：<a href={SOUDAN_URL} {...ext}>各務原市「縁むすび応援センターかかみがはら愛meets（結婚相談所）」（令和8年5月28日更新）</a>・<a href={RENEWAL_URL} {...ext}>「婚活相談会」（令和8年7月14日更新）</a>・<a href={OSEKKAI_URL} {...ext}>「各務原市おせっかいさん」（令和8年7月14日更新）</a>・<a href={PLAN_URL} {...ext}>地域少子化対策重点推進交付金 実施計画書（PDF）</a>・<a href={SHOMEI_URL} {...ext}>「主な証明書の一覧」（令和8年10月1日更新）</a>（いずれも2026年12月18日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市主催の婚活イベント：募集中の回と終了した回</h2>
          <div className={body}>
            <h3 className="text-base font-medium text-[#2C2C2C]">募集中：会員限定「であえーる」（2027年1月30日）</h3>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>午前の回</th><th className={th}>午後の回</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>時間</td><td className={td}>午前10時30分〜正午</td><td className={td}>午後1時30分〜午後3時</td></tr>
                  <tr className={tr}><td className={td}>対象年齢（開催時点）</td><td className={td}>概ね40歳〜59歳</td><td className={td}>概ね50歳〜69歳</td></tr>
                  <tr className={tr}><td className={td}>定員・費用</td><td className={td}>男女各6名・無料</td><td className={td}>男女各6名・無料</td></tr>
                  <tr className={tr}><td className={td}>応募期限・抽選結果</td><td className={td} colSpan={2}>2026年12月23日（水）まで。応募者多数の場合は抽選で、結果は12月25日（金）に発表</td></tr>
                  <tr className={tr}><td className={td}>事前セミナー（原則必須）</td><td className={td} colSpan={2}>2027年1月8日（金）か15日（金）のいずれか1回。女性は午後6時〜6時40分、男性は午後7時30分〜8時10分</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              会場は、相談所のある産業文化センター4階です。参加者全員と1対1で話す形式で、マッチングの結果は後日メールで届きます。相談所に未登録の方は、予約のうえ来所して登録を終えてからの応募となるため、期限までの開所日に注意が必要です。12月5日に開かれた概ね20〜39歳と概ね30〜49歳の回は終了しました。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">終了：空宙婚（令和6〜8年度）と定員の推移</h3>
            <p>
              「空宙婚」は、市の婚活セミナーの受講を条件に参加できる、抽選制・参加費無料のイベントです。令和7・8年度は、概ね20歳代後半〜30歳代前半の回と、概ね30歳代後半〜40歳代前半の回が3会場で開かれました。会場は、学びの森のKAKAMIGAHARA STAND、オアシスパーク、岐阜かかみがはら航空宇宙博物館です。市の各年度のページから、開催回数と定員を集計しました。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年度</th><th className={th}>イベント</th><th className={th}>回数</th><th className={th}>定員の合計</th><th className={th}>内訳</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.year + e.name} className={tr}><td className={td}>{e.year}</td><td className={td}>{e.name}</td><td className={td}>{e.count}回</td><td className={td}>{e.seats}名</td><td className={td}>{e.detail}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              令和8年度は2つのイベントを合わせて10回、定員は228名で、令和6年度の80名の約2.9倍です（当サイト集計）。令和6年度の空宙婚には79人が参加し、マッチング率は44.7%でした。市は同じ資料で、申込みが定員を超えて参加できなかった方がいたことと、女性の参加者の募集を課題に挙げています。空宙婚は直近2年度とも9月〜10月に開かれており、令和8年度の申込みは6月15日に始まりました。令和9年度の予定は、2026年12月18日時点で公表されていません。
            </p>
            <p className={src}>出典：各務原市<a href={DEAERU_URL} {...ext}>「であえーる開催」（令和8年11月26日更新）</a>・<a href={DEAERU_SITE_URL} {...ext}>「であえーる」申込サイト</a>・<a href={EV_R6_URL} {...ext}>令和6年度</a>・<a href={EV_R7_URL} {...ext}>令和7年度</a>・<a href={EV_R8_URL} {...ext}>令和8年度「婚活イベント」</a>・<a href={PLAN_URL} {...ext}>実施計画書（PDF）</a>（いずれも2026年12月18日確認）。定員は募集時の人数で、実際の参加者数とは異なります。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>市内の民間の結婚相談所と料金</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトで岐阜県の加盟相談所を市別に調べたところ、2026年12月18日時点で各務原市は1件、隣の岐阜市は19件でした。市内の1件は、各務おがせ町の「ANGEL」（名鉄各務原線 苧ヶ瀬駅から徒歩13分、営業時間11時〜19時、水曜・木曜定休）です。
            </p>
            <p>
              ANGELの「ゴールド」プランは、初期費用110,000円、月会費13,200円、成婚料110,000円です。12か月活動して成婚した場合は、110,000円＋13,200円×12か月＋110,000円＝378,400円となり、当サイトが調べた24社の中央値399,200円をやや下回ります。お見合い料5,000円が別にかかるため、10回お見合いをすると50,000円が加わります。掲載ページには、料金が最新ではない可能性があると注記されているため、入会前の無料相談でご確認ください。
            </p>
            <p>
              市内の選択肢は少ないため、岐阜市や<Link href="/area/nagoya/" className="text-[#A08447] underline">名古屋市内の相談所</Link>、自宅から利用できる<Link href="/compare/online/" className="text-[#A08447] underline">オンライン型の結婚相談所</Link>も含めて比べることをおすすめします。担当者による継続的な提案が必要な方は民間、費用を抑えて地元の支援を受けたい方は市の相談所が目安です。
            </p>
            <p className={src}>出典：<a href={IBJ_CITY_URL} {...ext}>IBJ「岐阜県各務原市の結婚相談所」</a>・<a href={IBJ_ANGEL_URL} {...ext}>同「ANGEL」</a>（いずれも2026年12月18日確認）。件数はIBJの加盟相談所のみで、他の連盟や独立系の相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>結婚後の支援と、近隣の市との違い</h2>
          <div className={body}>
            <p>
              新居の費用や引越費用を補助する「結婚新生活支援」は、各務原市では確認できませんでした。岐阜県が公表している令和8年度の実施26市町村に各務原市は含まれず、市の「令和8年度 補助金一覧」にも該当する補助金はありません。市は、令和5年6月に受け付けた提案への回答で、効果が限定的になるとの考えから「現時点においては実施の予定はございません」と説明しています。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市</th><th className={th}>結婚新生活支援（県の一覧）</th><th className={th}>IBJ加盟の相談所</th><th className={th}>婚姻件数 2019年→2025年</th><th className={th}>減少率</th></tr></thead>
                <tbody>
                  {neighbors.map((n) => (
                    <tr key={n.area} className={tr}><td className={td}>{n.area}</td><td className={td}>{n.support}</td><td className={td}>{n.ibj}件</td><td className={td}>{num(n.m2019)}件→{num(n.m2025)}件</td><td className={td}>約{pct(n.m2019, n.m2025)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              近隣の市で県の一覧に掲載されているのは、岐阜市と関市です。県の一覧には、掲載のない市町村でも結婚支援を行っている場合があると注記されています。新居の場所をこれから決める方は、住む予定の市町村の制度を先に確認すると比較しやすくなります。
            </p>
            <p>各務原市の制度で、結婚に伴う移住や住まい探しの際に条件が合えば利用できるものは、次の2つです。</p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>東京圏からの移住支援金</strong>：東京23区に在住または通勤していた方が、就業・起業などの要件を満たして移住した場合、2人以上の世帯は100万円、単身者は60万円です（テレワークで就業を続ける場合は50万円・30万円）。令和8年度の申請は令和9年1月29日までで、予算の状況により早く終了する場合があります。</li>
              <li><strong>空家バンク登録物件の改修補助</strong>：市の空家バンクに登録された住宅を購入して改修する場合、対象経費の2分の1、上限50万円が補助されます（市外の業者による施工は上限30万円）。着工前の申請と、3年以上居住する意思が必要です。</li>
            </ul>
            <p className={src}>出典：<a href={PREF_SHINSEIKATSU_URL} {...ext}>岐阜県「結婚・妊娠・共育ての相談機会提供・支援プログラム」（2026年6月19日更新）</a>、各務原市<a href={HOJO_URL} {...ext}>「補助金一覧」（令和8年4月1日更新）</a>・<a href={KAITOU_URL} {...ext}>提案への回答</a>・<a href={IJU_URL} {...ext}>「東京圏からの移住支援事業」（令和8年5月11日更新）</a>・<a href={AKIYA_URL} {...ext}>「空家バンク登録物件改修補助」（令和7年8月26日更新）</a>、<a href={IBJ_CITY_URL} {...ext}>IBJ公式の市別ページ</a>、人口動態統計（次の節の出典）。いずれも2026年12月18日確認。減少率は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>各務原市の婚姻件数の推移</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>各務原市の婚姻</th><th className={th}>各務原市の離婚</th><th className={th}>岐阜県の婚姻</th><th className={th}>県に占める割合</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{t.city}件</td><td className={td}>{t.divorce}件</td><td className={td}>{num(t.gifu)}件</td><td className={td}>{((t.city / t.gifu) * 100).toFixed(1)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2019年から2025年までに{first.city - last.city}件（約{pct(first.city, last.city)}%）減りましたが、このうち116件は2020年の1年間の減少です。2020年以降は501件〜541件の範囲で推移しています。県全体は同じ6年間で約{pct(first.gifu, last.gifu)}%減っており、各務原市の減り方は県より小さくなっています。2025年の件数は、岐阜市・大垣市に次いで県内の市で3番目です。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（21岐阜県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月18日確認）。割合・減少率・順位は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>年代別の未婚率と未婚者の人数</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>市の未婚男性</th><th className={th}>市の未婚女性</th><th className={th}>女性1人に対する男性</th><th className={th}>男性の未婚率<br />市／県／全国</th><th className={th}>女性の未婚率<br />市／県／全国</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.cM)}人</td><td className={td}>{num(c.cF)}人</td><td className={td}>約{(c.cM / c.cF).toFixed(1)}人</td><td className={td}>{c.rM}／{c.gM}／{c.jM}</td><td className={td}>{c.rF}／{c.gF}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              各務原市では、30〜34歳の女性の未婚率が27.4%で、岐阜県より4.1ポイント、全国より7.8ポイント低くなっています。25〜39歳の未婚者は男性{num(sumM)}人、女性{num(sumF)}人で、女性1人に対して男性は約{(sumM / sumF).toFixed(1)}人です。同じ計算で県は約1.5人、全国は約1.3人となり、市内に限ると男性から見たお相手の候補が少ない構成です。男性は、岐阜市や愛知県側まで活動の範囲を広げることも選択肢になります。
            </p>
            <p>
              令和2年（2020年）10月時点の常住者の集計で、結婚を希望しているかどうかは含まれません。実際に婚活をしている方の人数や男女比とは異なる点にご留意ください。
            </p>
            <p className={src}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月18日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>市の相談所の登録条件</strong>：市のページに、年齢や住所の条件は明記されていません。ぎふマリッジサポートセンターの窓口案内では、2026年11月20日時点で20歳以上とされていましたが、同サイトは停止中のため再確認できていません。</li>
              <li><strong>県のシステム停止中の愛meetsでの手続き</strong>：市のページには、2026年12月18日時点で停止に関する案内がありません。お相手の閲覧や引き合わせの申込みができるかは、予約の際にご確認ください。</li>
              <li><strong>商工会議所・社会福祉協議会の婚活イベント</strong>：各務原市社会福祉協議会の公式トップページには、婚活に関する案内は見当たりませんでした。各務原商工会議所の公式サイトは閲覧できず、開催の有無を確認できていません。</li>
              <li><strong>年末年始の開所日</strong>：市のページには祝日を除くとのみ記載されているため、年末年始に利用する方は事前にお問い合わせください。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/gifu/" className={pill}>岐阜県のおみサポ・ぎふ</Link>
            <Link href="/knowledge/ogaki/" className={pill}>大垣市の婚活支援</Link>
            <Link href="/knowledge/tajimi/" className={pill}>多治見市の婚活支援</Link>
            <Link href="/knowledge/ichinomiya/" className={pill}>一宮市の婚活支援</Link>
            <Link href="/area/nagoya/" className={pill}>名古屋・愛知の結婚相談所</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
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

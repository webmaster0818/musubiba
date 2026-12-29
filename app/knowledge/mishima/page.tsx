import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-04 確認）。
// ・ハッピーマリッジ事業（担当 こども・健幸まちづくり部 こども未来課 一緒に描く未来室・北田町4-47・電話055-983-2755）と新着情報の一覧：三島市「ハッピーマリッジ事業」（新着一覧 index-2.html）
// ・2026年度の市主催イベント（日時・会場・対象・定員・参加費・開催報告の参加者数とマッチング数）：三島市「収穫体験＆クッキング体験縁結びイベント」（2026年6月1日更新）・「親ができる婚活サポートセミナーin三島及び三島で出会う大人の縁結びパーティー」（2026年7月8日更新）・「謎解きロゲイニング縁結びイベント」（2026年7月13日更新）・「Quattro Kitchen」（2026年8月1日更新）・「つながる和菓子時間」（2026年8月14日更新）・「三島でつながる縁結びパーティー」（2026年11月18日更新）・「一緒に盛り上がる恋活バスツアー」（2026年12月4日更新、女性のみ若干名の追加募集）。参加者数・マッチング数の合計は当サイト算出
// ・2026年12月19日のツアーが三島市主催・受託運営 株式会社東海道シグマであること：しずおかマリッジ「イベント・セミナー一覧」
// ・令和8年度地域少子化対策重点推進交付金実施計画（縁結びイベント事業 総事業費3,951,600円・予定イベント7種・女性の集客が課題・KPI 参加者83人（R7）→140人（R8目標）、マッチング20件（R7）→30件（R8目標）／しずおかマリッジ登録優待事業 総事業費235,000円・申請者17人（R7）→20人（R8目標）／結婚新生活支援事業 総事業費9,900,000円・新規16世帯（うち夫婦ともに29歳以下8世帯）・継続13世帯・令和7年度申請見込35世帯（12月まで実績14世帯）／参考指標 婚姻件数373件（R4静岡県人口動態統計）／「令和6年度の婚姻件数は1,003件」）：三島市「地域少子化対策重点推進事業計画」（2026年6月12日更新）掲載PDF
// ・三島市結婚新生活支援補助金（要件・上限30万円/60万円・対象経費・継続補助・受付 令和9年2月26日まで・平日8時30分〜17時15分・予算上限で終了）：三島市「結婚新生活支援補助金について」（2026年4月1日更新）
// ・しずおかマリッジの三島市登録優待（令和7年5月1日開始・39歳以下・1年5,000円/2年8,000円・令和9年2月末までに申込と入金）・2026年8月22日の出張登録・相談会（市役所大社町別館）：三島市「しずおかマリッジの会員を募集します」（2026年7月15日更新）
// ・優待の申請期間 R8.4.1〜R9.2.28・導入12市町：しずおかマリッジ「登録優待制度のご案内」（2026年12月1日掲載）。会員数1,221名・成婚数130件（令和8年10月31日時点）：同トップページ
// ・みしまの未来に繋げる同窓会開催事業費補助金（1人3,000円・1同窓会60,000円上限・令和8年4月1日〜令和9年2月28日開催分・20〜39歳の男女混合10人以上で半数以上が独身・協力店舗・開催2週間前までに申請）：三島市（2026年4月1日更新）
// ・オリジナル婚姻届（配布場所・デザイン・全国の窓口で提出可）：三島市「三島市限定 オリジナル婚姻届」（2026年2月5日更新）
// ・三島市社会福祉協議会の結婚相談：2026-12-04 に同協議会公式サイト（mishimashakyo.jp）の「相談したい」「利用したい」「知りたい」ほか21ページを確認し、「結婚」「婚活」「縁結」の語を含むページは0件。本文では「確認できませんでした」と表記
// ・婚姻件数（三島市・静岡県、2016〜2025年）：厚生労働省「人口動態統計 中巻 総覧 第２表（静岡県）」各年（e-Stat CSV、婚姻件数列）。2022年373件は市計画書の参考指標と一致。増減率・県内割合・月平均は当サイト算出
// ・年齢別未婚率・未婚者数（三島市・静岡県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat、国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出。同じ方法で沼津市を計算すると /knowledge/numazu/ の掲載値と一致することを確認
// ・住所が三島市の相談所1件（結婚相談所ムスベル 三島店・西本町11-5 TOKENビル2階・口コミ23件のため /agency/ 詳細ページあり）：当サイトDB data-agencies-shizuoka.json（surveyedAt 2026-09-08、県内98件）を住所で数えた結果
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// 確認できなかったこと：三島市社協・三島市による結婚相談（お相手の紹介）の実施、2027年1月以降の市主催イベントの予定、R7年度KPIの参加者数にセミナー参加者を含むかどうか

const CITY = "https://www.city.mishima.shizuoka.jp";
const HM_TOP_URL = `${CITY}/site/happy-marriage/`;
const HM_NEWS_URL = `${CITY}/site/happy-marriage/index-2.html`;
const EV_0613_URL = `${CITY}/site/happy-marriage/30733.html`;
const EV_0705_URL = `${CITY}/site/happy-marriage/30789.html`;
const EV_0912_URL = `${CITY}/site/happy-marriage/33133.html`;
const EV_1003_URL = `${CITY}/site/happy-marriage/33207.html`;
const EV_1017_URL = `${CITY}/site/happy-marriage/33218.html`;
const EV_1115_URL = `${CITY}/site/happy-marriage/35928.html`;
const EV_0220_URL = `${CITY}/site/happy-marriage/37791.html`;
const EV_1219_URL = `${CITY}/site/happy-marriage/36725.html`;
const SHINSEIKATSU_URL = `${CITY}/site/happy-marriage/2597.html`;
const CITY_MSC_URL = `${CITY}/site/happy-marriage/2959.html`;
const DOSOKAI_URL = `${CITY}/site/happy-marriage/3469.html`;
const KEIKAKU_URL = `${CITY}/site/happy-marriage/2572.html`;
const KEIKAKU_PDF = `${CITY}/uploaded/attachment/15622.pdf`;
const KONIN_URL = `${CITY}/page/3106.html`;
const SHAKYO_URL = "https://mishimashakyo.jp/pages/111/";
const MSC_TOP_URL = "https://www.shizuoka-msc.jp/";
const MSC_YUTAI_URL = "https://www.shizuoka-msc.jp/news/tourokuyutai/";
const MSC_EVENT_URL = "https://www.shizuoka-msc.jp/event/eventlist.php";
const PREF_SHINSEI_URL = "https://www.pref.shizuoka.jp/kodomokyoiku/kodomokosodate/shoshika/1022149.html";
const ESTAT = "https://www.e-stat.go.jp/stat-search/file-download?fileKind=1&statInfId=";
const ESTAT_2025_URL = `${ESTAT}000040503614`;
const ESTAT_2024_URL = `${ESTAT}000040320350`;
const ESTAT_2016_URL = `${ESTAT}000032027027`;
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計 中巻 総覧 第２表（静岡県）各年から転記
// statInfId: 2016=000032027027 / 2017=000032027081 / 2018=000031881278 / 2019=000031981478 / 2020=000032118501 /
//            2021=000032235742 / 2022=000040101495 / 2023=000040207088 / 2024=000040320350 / 2025=000040503614
const vital = [
  { year: 2016, city: 493, pref: 17083 },
  { year: 2017, city: 468, pref: 16573 },
  { year: 2018, city: 413, pref: 15768 },
  { year: 2019, city: 446, pref: 15848 },
  { year: 2020, city: 362, pref: 13846 },
  { year: 2021, city: 321, pref: 13341 },
  { year: 2022, city: 373, pref: 13127 },
  { year: 2023, city: 371, pref: 12387 },
  { year: 2024, city: 341, pref: 12316 },
  { year: 2025, city: 329, pref: 12440 },
];

// 2026年度（令和8年度）の三島市主催の縁結びイベント。参加者数・マッチング数は各ページの開催報告から転記
const events = [
  { date: "2026年6月13日（土）", name: "収穫体験＆クッキング体験縁結びイベント（市内川原ケ谷の農園、静岡ガスエネリアショールーム柿田川）", fee: "2,000円", cap: "男女各10名", m: 9, f: 4, match: 3, url: EV_0613_URL },
  { date: "2026年7月5日（日）", name: "三島で出会う大人の縁結びパーティー（ザ・ラグシエナ）", fee: "1,500円", cap: "男女各12名（応募多数のため拡充）", m: 14, f: 14, match: 9, url: EV_0705_URL },
  { date: "2026年9月12日（土）", name: "謎解きロゲイニング縁結びイベント（富士山三島東急ホテル）", fee: "2,000円", cap: "男女各10名", m: 9, f: 8, match: 3, url: EV_0912_URL },
  { date: "2026年10月3日（土）", name: "Quattro Kitchen（鈴木学園中央歯科衛生士調理製菓専門学校）", fee: "1,500円", cap: "男女各10名", m: 9, f: 9, match: 5, url: EV_1003_URL },
  { date: "2026年10月17日（土）", name: "つながる和菓子時間（三島市民生涯学習センター）", fee: "1,500円", cap: "男女各10名", m: 10, f: 8, match: 4, url: EV_1017_URL },
  { date: "2026年11月15日（日）", name: "三島でつながる縁結びパーティー（ザ・ラグシエナ）", fee: "500円", cap: "男女各15名", m: 13, f: 15, match: 5, url: EV_1115_URL },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", mRate: "73.1%", fRate: "60.2%", pM: "74.0%", pF: "59.3%", jM: "72.9%", jF: "62.4%", mNum: 1612, fNum: 1290 },
  { age: "30〜34歳", mRate: "48.4%", fRate: "34.2%", pM: "49.0%", pF: "32.3%", jM: "47.4%", jF: "35.2%", mNum: 1239, fNum: 843 },
  { age: "35〜39歳", mRate: "36.8%", fRate: "21.5%", pM: "35.4%", pF: "20.8%", jM: "34.5%", jF: "23.6%", mNum: 1057, fNum: 592 },
  { age: "40〜44歳", mRate: "27.9%", fRate: "16.1%", pM: "30.0%", pF: "16.9%", jM: "29.1%", jF: "19.4%", mNum: 998, fNum: 555 },
  { age: "45〜49歳", mRate: "27.6%", fRate: "15.0%", pM: "28.3%", pF: "15.6%", jM: "27.2%", jF: "17.6%", mNum: 1166, fNum: 652 },
];

export const metadata: Metadata = {
  title: "三島市で結婚相談所を探す方へ｜市の縁結びイベント実績・新婚補助（上限60万円）・婚姻件数と未婚者の男女差",
  description:
    "三島市では社会福祉協議会の結婚相談は確認できず、市が縁結びイベント（2026年度は6回で参加122人・マッチング29組）、結婚新生活支援補助金（上限60万円）、しずおかマリッジの半額優待を実施しています。婚姻件数の推移、未婚者の男女差、市内の相談所を公式情報と統計で整理しています。",
  alternates: { canonical: "/knowledge/mishima/" },
};

const faqs = [
  {
    q: "三島市に公的な結婚相談の窓口はありますか？",
    a: "2026年12月4日に当サイトが三島市と三島市社会福祉協議会の公式サイトを確認した範囲では、独身の方にお相手を紹介する結婚相談の窓口は確認できませんでした。三島市は「ハッピーマリッジ事業」として、市主催の縁結びイベント、結婚新生活支援補助金、しずおかマリッジの登録料の半額優待などを行っています。担当はこども未来課 一緒に描く未来室（電話055-983-2755）です。相談員による結婚相談を希望する場合は、県と市町が運営するしずおかマリッジの相談が選択肢になります。",
  },
  {
    q: "三島市の縁結びイベントには誰が参加できますか？費用はいくらですか？",
    a: "2026年度の市主催イベントは、いずれも三島市在住・在勤、または三島市への移住を検討している20〜39歳の独身の方が対象です。参加費は1回500円〜3,000円で、応募者が多い場合は抽選です。2026年12月29日時点で募集中なのは、2027年2月20日（土）11時〜14時の「箱根西麓三島野菜クッキング縁結びイベント」（静岡ガス エネリアショールーム柿田川、男女各10名、1,500円）で、申込みは2027年1月31日までです。12月19日の恋活バスツアーは終了しました。",
  },
  {
    q: "三島市の結婚新生活支援補助金はいくらで、いつまで申請できますか？",
    a: "婚姻日に夫婦ともに39歳以下の場合は1世帯30万円、夫婦ともに29歳以下の場合は60万円が上限です。令和8年1月1日〜令和9年3月31日に婚姻届を提出・受理された夫婦で、直近の夫婦の合計所得金額が500万円未満であることや、市が定める講座の受講などが要件です。受付は令和9年2月26日（金）まで（平日8時30分〜17時15分）で、予算上限に達し次第終了します。前年度の受給額が上限に満たなかった世帯は、差額の範囲で継続して申請できます。",
  },
  {
    q: "しずおかマリッジは三島市民だといくらで利用できますか？",
    a: "通常は1年会員10,000円、2年会員16,000円です。三島市の登録優待制度により、会員登録（更新を含む）時に39歳以下で、市税の滞納がなく、過去にこの制度による補助を受けていない三島市民は、1年会員5,000円・2年会員8,000円で入会できます。令和9年2月末までに申し込みと入金を完了する必要があり、予算の範囲内での対応です。",
  },
  {
    q: "三島市の婚姻件数と、未婚者の男女比はどのくらいですか？",
    a: "厚生労働省の人口動態統計によると、2025年の三島市の婚姻件数は329件で、2016年（493件）から約33%減少しています（当サイト算出）。令和2年国勢調査では、三島市の25〜49歳の未婚者は男性6,072人・女性3,932人で、未婚女性100人に対して未婚男性は約154人です（当サイト算出）。市の交付金実施計画でも、縁結びイベントは女性の集客が課題とされています。",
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
  headline: "三島市で結婚相談所を探す方へ：市の縁結びイベントの開催実績、結婚新生活支援補助金としずおかマリッジの優待、婚姻件数の推移と未婚者の男女差、民間の結婚相談所との比較",
  description:
    "三島市のハッピーマリッジ事業（縁結びイベント・結婚新生活支援補助金・しずおかマリッジ登録優待・同窓会開催補助）、2026年度の市主催イベントの参加者数とマッチング数、人口動態統計による婚姻件数の推移、国勢調査から算出した年代別未婚率と未婚者の男女差、市内の結婚相談所と民間の費用を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-04",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/mishima/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "三島市の結婚相談所と婚活支援", item: "https://mu-su-bi-ba.com/knowledge/mishima/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeMishima() {
  const first = vital[0];
  const last = vital[vital.length - 1];
  const cityChange = ((1 - last.city / first.city) * 100).toFixed(1);
  const prefChange = ((1 - last.pref / first.pref) * 100).toFixed(1);
  const share = ((last.city / last.pref) * 100).toFixed(1);
  const perMonth = (last.city / 12).toFixed(0);
  const evM = events.reduce((s, e) => s + e.m, 0);
  const evF = events.reduce((s, e) => s + e.f, 0);
  const evMatch = events.reduce((s, e) => s + e.match, 0);
  const sumM = census.reduce((s, c) => s + c.mNum, 0);
  const sumF = census.reduce((s, c) => s + c.fNum, 0);
  const per100 = ((sumM / sumF) * 100).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "三島市の結婚相談所と婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          三島市で結婚相談所を探す方へ｜市の縁結びイベントの開催実績、新婚補助としずおかマリッジの優待、婚姻件数と未婚者の男女差
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月29日（恋活バスツアーの終了と、2027年2月20日のイベントの募集を三島市公式サイトで確認）。前回更新: 2026年12月4日（三島市の「ハッピーマリッジ事業」の各ページ・交付金実施計画、三島市社会福祉協議会、しずおかマリッジ、人口動態統計は同日に各公式サイトで確認。未婚率は令和2年国勢調査から当サイトが算出）</p>

        <CenterStopNotice center="shizuoka" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />三島市の公的な婚活支援は、市主催の縁結びイベントとしずおかマリッジの半額優待が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>三島市と三島市社会福祉協議会による<strong>お相手紹介型の結婚相談は確認できませんでした</strong>（2026年12月4日時点）。市は「ハッピーマリッジ事業」として、20〜39歳を対象とした縁結びイベントを開いています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年度に開催報告が掲載された市のイベントは<strong>6回で、参加者は延べ{evM + evF}人（男性{evM}人・女性{evF}人）、マッチングは計{evMatch}組</strong>です（当サイト集計）。参加費は1回500円〜2,000円で、2027年2月20日には1,500円のクッキングイベントが予定されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>39歳以下の三島市民は<strong>しずおかマリッジに半額（1年5,000円）</strong>で入会できます。結婚後は<strong>結婚新生活支援補助金（上限30万円、夫婦ともに29歳以下は60万円）</strong>を令和9年2月26日まで申請できます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の三島市の婚姻件数は<strong>{last.city}件</strong>です。25〜49歳の未婚者は<strong>男性が女性より{(sumM - sumF).toLocaleString("ja-JP")}人多く</strong>、男性は市外の方とも出会える仕組みの併用が目安です。当サイトのデータベースで住所が三島市の結婚相談所は1件で、<Link href="/knowledge/cost/" className="underline">料金を確認した民間22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">三島市から利用できる公的な結婚支援の一覧（2026年12月4日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>支援</th><th className={th}>運営</th><th className={th}>内容と費用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>縁結びイベント</td><td className={td}>三島市（こども未来課）</td><td className={td}>20〜39歳の独身の方が対象の体験型イベント・パーティー。2026年度は1回500円〜3,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>しずおかマリッジ登録優待</td><td className={td}>三島市（センターは静岡県と35市町が運営）</td><td className={td}>39歳以下の三島市民は登録料が半額（1年5,000円・2年8,000円）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚新生活支援補助金</td><td className={td}>三島市</td><td className={td}>新婚世帯の住居費・引越費用・リフォーム費用を上限30万円（夫婦ともに29歳以下は60万円）まで補助</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>同窓会開催事業費補助金</td><td className={td}>三島市</td><td className={td}>市内小中学校の同窓会（20〜39歳・男女混合10人以上・半数以上が独身）の飲食代を1人3,000円まで補助</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>社会福祉協議会の結婚相談</td><td className={td}>三島市社会福祉協議会</td><td className={td}>確認できませんでした（協議会の「相談したい」のページは福祉サービス・生活資金・成年後見などの相談を案内）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の結婚支援の窓口は、こども・健幸まちづくり部 こども未来課 一緒に描く未来室（三島市北田町4-47、電話055-983-2755）です。隣接する沼津市では社会福祉協議会が無料の結婚相談を行っていますが、三島市社会福祉協議会の公式サイトでは同様の事業は確認できませんでした。沼津市の窓口の利用条件は<Link href="/knowledge/numazu/" className="underline">沼津市のページ</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HM_TOP_URL} {...ext}>三島市「ハッピーマリッジ事業」</a>・<a href={SHINSEIKATSU_URL} {...ext}>同「結婚新生活支援補助金について」（2026年4月1日更新）</a>・<a href={CITY_MSC_URL} {...ext}>同「しずおかマリッジの会員を募集します」（2026年7月15日更新）</a>・<a href={DOSOKAI_URL} {...ext}>同「みしまの未来に繋げる同窓会開催事業費補助金」（2026年4月1日更新）</a>・<a href={SHAKYO_URL} {...ext}>三島市社会福祉協議会「相談したい」</a>（いずれも2026年12月4日確認）。「確認できませんでした」とした項目は、当サイトが同日に三島市社会福祉協議会の公式サイト21ページを確認した範囲での判断です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">2026年度の三島市の縁結びイベントと開催実績</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              三島市は、しずおかマリッジの結婚支援コンシェルジュと連携して縁結びイベントを開いています。2026年度（令和8年度）に市のページで開催報告が掲載されたイベントは次の6回です。対象はいずれも、三島市在住・在勤または三島市への移住を検討している20〜39歳の独身の方です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>イベント（会場）</th><th className={th}>参加費・定員</th><th className={th}>参加者</th><th className={th}>マッチング</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}</td>
                      <td className={td}><a href={e.url} {...ext}>{e.name}</a></td>
                      <td className={td}>{e.fee}・{e.cap}</td>
                      <td className={td}>男性{e.m}人・女性{e.f}人</td>
                      <td className={td}>{e.match}組</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>6回の合計</td><td className={td}>—</td><td className={td}>—</td><td className={td}>男性{evM}人・女性{evF}人</td><td className={td}>{evMatch}組</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              このほか、2026年7月4日には独身の子や孫を持つ親などを対象とした「親ができる婚活サポートセミナー in 三島」（楽寿園 梅御殿、参加無料・入園料300円は別途）が開かれ、16名が参加しました。また、2026年12月19日（土）の「一緒に盛り上がる恋活バスツアー」（JR三島駅北口ロータリー集合、ランチ交流とプロバスケットボールチーム「ベルテックス静岡」の試合観戦、参加費3,000円、男女各12名）は終了しています。次回は2027年2月20日（土）11時〜14時の<a href={EV_0220_URL} {...ext}>「箱根西麓三島野菜クッキング縁結びイベント」</a>（清水町の静岡ガス エネリアショールーム柿田川、男女各10名・応募者多数の場合は抽選、参加費1,500円）で、三島市在住・在勤または三島市への移住を検討している20〜39歳の独身の方が対象です。申込みは2027年1月31日（日）までです（2026年12月29日確認）。
            </p>
            <p>
              6回の参加者を当サイトで集計すると、男性{evM}人・女性{evF}人で、6月の収穫体験イベントは男性9人に対して女性4人でした。6月・10月の2回・12月のイベントでは、いずれも女性のみの追加募集が行われています。市の令和8年度の交付金実施計画でも「縁結びイベントでは、女性の集客に課題があった」と記載され、女性が集まりやすい内容のイベントを実施する方針が示されています。同計画のKPIは、縁結びイベントの参加者が令和7年度83人に対して令和8年度目標140人、マッチング件数が令和7年度20件に対して目標30件です。集計方法が同じとは限らないため参考値ですが、2026年度は11月までの6回で延べ{evM + evF}人・{evMatch}組となっています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HM_NEWS_URL} {...ext}>三島市「ハッピーマリッジ事業」新着情報一覧</a>・表中の各イベントページ・<a href={EV_0705_URL} {...ext}>「親ができる婚活サポートセミナーin三島及び三島で出会う大人の縁結びパーティー」（2026年7月8日更新）</a>・<a href={EV_1219_URL} {...ext}>「一緒に盛り上がる恋活バスツアー」（2026年12月4日更新）</a>・<a href={MSC_EVENT_URL} {...ext}>しずおかマリッジ「イベント・セミナー一覧」</a>・<a href={KEIKAKU_URL} {...ext}>三島市「地域少子化対策重点推進事業計画」（2026年6月12日更新）</a>（<a href={KEIKAKU_PDF} {...ext}>令和8年度実施計画 PDF</a>）（いずれも2026年12月4日確認）。参加者数・マッチング数の合計は各ページの開催報告から当サイトが集計しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">しずおかマリッジの三島市登録優待と同窓会開催補助</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>しずおかマリッジの利用料金</td><td className={td}>1年会員10,000円、2年会員16,000円（20歳以上の独身で、静岡県内在住・在勤または将来的に静岡県への移住を考えている方）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>三島市民優待価格</td><td className={td}>1年会員5,000円、2年会員8,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>優待の要件</td><td className={td}>会員登録（更新含む）時に三島市民であること、39歳以下であること、市税の滞納がないこと、過去にこの制度の補助を受けていないこと、令和9年2月末までに申し込みと入金を完了していること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>同窓会開催事業費補助金</td><td className={td}>市内の小・中学校の同一学年の同窓会で、令和8年4月1日〜令和9年2月28日に市の協力店舗で開催し、出席者が20〜39歳の男女混合10人以上・半数以上が独身のもの。飲食代（酒類を除く）を1人3,000円、1同窓会60,000円まで補助。開催予定日の2週間前までに申請</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              三島市のしずおかマリッジ登録優待は令和7年5月1日に始まった制度で、市の交付金実施計画では令和7年度の申請者が17人、令和8年度の目標が20人とされています。2026年8月22日には三島市役所大社町別館で、しずおかマリッジの相談員による出張登録・相談会も開かれました。しずおかマリッジの会員数は1,221名、成婚数は130件です（令和8年10月31日時点）。センターの所在地や本登録に必要な書類は、<Link href="/knowledge/numazu/" className="underline">沼津市のページ</Link>と<Link href="/knowledge/fujinomiya/" className="underline">富士宮市のページ</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_MSC_URL} {...ext}>三島市「しずおかマリッジの会員を募集します」（2026年7月15日更新）</a>・<a href={MSC_YUTAI_URL} {...ext}>しずおかマリッジ「登録優待制度のご案内」（2026年12月1日掲載）</a>・<a href={MSC_TOP_URL} {...ext}>しずおかマリッジ トップページ</a>・<a href={DOSOKAI_URL} {...ext}>三島市「みしまの未来に繋げる同窓会開催事業費補助金」（2026年4月1日更新）</a>・<a href={KEIKAKU_PDF} {...ext}>三島市「令和8年度地域少子化対策重点推進交付金実施計画」（PDF）</a>（いずれも2026年12月4日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">三島市結婚新生活支援補助金（2026年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助上限額</td><td className={td}>1世帯30万円（婚姻日に夫婦ともに29歳以下の場合は60万円）。他の補助金や勤務先の住宅手当は控除</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>令和8年1月1日〜令和9年3月31日に婚姻届を提出・受理／申請時の直近の夫婦の合計所得金額が500万円未満（貸与型奨学金の年間返済額は控除可）／婚姻日に夫婦ともに39歳以下／申請対象の住宅に住所があること／市税の滞納がないこと</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座の受講</td><td className={td}>静岡県のホームページの動画を視聴し、県の電子申請で受講証明書を発行して添付（医療機関での妊娠・出産に関する相談で申請する場合は事前に市へ相談）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>婚姻を機にした住宅の購入費・工事請負費（土地代を除く）、賃料・敷金・礼金・共益費・仲介手数料、引越業者への作業費・運送費、リフォーム費用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>継続補助</td><td className={td}>前年度の受給額が上限額に満たなかった世帯は、上限額から前年度受給額を差し引いた額まで申請可能</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>受付期間</td><td className={td}>令和9年2月26日（金）まで、平日8時30分〜17時15分。予算上限に達し次第終了（令和9年2月以降に結婚した夫婦は3月に申請可、要事前相談）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の令和8年度実施計画では、この事業の総事業費を990万円とし、新規16世帯（うち夫婦ともに29歳以下8世帯）と継続補助13世帯を見込んでいます。令和7年度の申請は35世帯の見込み（12月までの実績14世帯）と記載されています。予算上限に達した時点で受付が終了するため、対象となる方は早めにこども未来課へ相談するのが目安です。静岡県全体の実施市町は<a href={PREF_SHINSEI_URL} {...ext}>静岡県の結婚新生活支援事業のページ</a>で公表されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>三島市「結婚新生活支援補助金について」（2026年4月1日更新）</a>・<a href={KEIKAKU_PDF} {...ext}>三島市「令和8年度地域少子化対策重点推進交付金実施計画」（PDF）</a>・<a href={PREF_SHINSEI_URL} {...ext}>静岡県「結婚・妊娠・共育ての相談機会提供・支援プログラム（結婚新生活支援事業）」</a>（いずれも2026年12月4日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">三島市の婚姻件数の推移（2016〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計から、三島市と静岡県全体の婚姻件数を10年分転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>三島市</th><th className={th}>静岡県</th><th className={th}>県内に占める三島市の割合</th></tr></thead>
                <tbody>
                  {vital.map((v) => (
                    <tr key={v.year} className="border-t border-[#E5DCCF]"><td className={td}>{v.year}年</td><td className={td}>{v.city.toLocaleString("ja-JP")}件</td><td className={td}>{v.pref.toLocaleString("ja-JP")}件</td><td className={td}>{((v.city / v.pref) * 100).toFixed(1)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の三島市の婚姻件数{last.city}件は、1か月あたり約{perMonth}件、静岡県全体の約{share}%にあたります。2016年からの減少率は三島市が約{cityChange}%、静岡県全体が約{prefChange}%です（いずれも当サイト算出）。三島市は2021年の321件から2022年に373件へ増えましたが、その後は371件、341件、329件と減少が続いています。2025年は静岡県全体が前年より124件増えた一方、三島市は12件減っています。人口構成の変化なども件数に影響するため、この統計だけで増減の理由は断定できません。
            </p>
            <p>
              なお、市の交付金実施計画には「令和6年度の婚姻件数は1,003件」との記載があります。住所地で集計する人口動態統計とは集計の対象が異なると考えられるため、このページでは人口動態統計の値を使用しています。同計画の参考指標に記載された「婚姻件数373（R4静岡県人口動態統計）」は、上の表の2022年の値と一致しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ESTAT_2025_URL} {...ext}>厚生労働省「人口動態統計 中巻 総覧 第２表（22静岡県）」2025年（e-Stat・CSV）</a>・<a href={ESTAT_2024_URL} {...ext}>同 2024年</a>・<a href={ESTAT_2016_URL} {...ext}>同 2016年</a>ほか各年・<a href={KEIKAKU_PDF} {...ext}>三島市「令和8年度地域少子化対策重点推進交付金実施計画」（PDF）</a>（いずれも2026年12月4日確認）。割合・減少率・月平均は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">三島市の年代別未婚率と未婚者の男女差（令和2年国勢調査・当サイト算出）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>三島市 男性</th><th className={th}>三島市 女性</th><th className={th}>静岡県 男性</th><th className={th}>静岡県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.mRate}</td><td className={td}>{c.fRate}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は「未婚者数 ÷（総数 − 配偶関係不詳）」で計算しました。三島市の未婚率は、男女とも静岡県全体との差がおおむね2ポイント以内で、県全体と近い水準です。男性は35〜39歳を除く年齢階級で県全体をやや下回り、女性は25〜39歳で県全体をやや上回っています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>未婚男性</th><th className={th}>未婚女性</th><th className={th}>未婚女性100人あたりの未婚男性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.mNum.toLocaleString("ja-JP")}人</td><td className={td}>{c.fNum.toLocaleString("ja-JP")}人</td><td className={td}>{((c.mNum / c.fNum) * 100).toFixed(1)}人</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>25〜49歳 計</td><td className={td}>{sumM.toLocaleString("ja-JP")}人</td><td className={td}>{sumF.toLocaleString("ja-JP")}人</td><td className={td}>{per100}人</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              三島市の25〜49歳の未婚者は男性が女性より{(sumM - sumF).toLocaleString("ja-JP")}人多く、未婚女性100人に対して未婚男性は約{Math.round(Number(per100))}人です。差は年齢とともに広がり、35〜49歳ではいずれの年齢階級も約1.8倍です。市のイベントで女性の追加募集が続いている状況とも整合します。男性の方は、市のイベントに加えて、県内全域の会員と出会えるしずおかマリッジや、市外の会員も紹介される民間の結婚相談所を併用すると、お相手の候補を広げやすくなります。女性の方にとっては、市のイベントは同年代の男性と出会える機会が比較的多い場といえます。なお、配偶関係が「不詳」の方の割合は三島市では男性1.9〜2.6%、女性0.5〜1.2%です。2020年10月時点の値である点にもご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat、Excel）</a>（2026年12月4日確認）。未婚率・合計・比率・不詳の割合は同表の国籍総数の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">三島市内の結婚相談所（当サイトのデータベースより）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに2026年9月8日に調査、静岡県内98件）で、住所が三島市の結婚相談所は<Link href="/agency/結婚相談所ムスベル-三島店-d177/" className="text-[#A08447] underline">結婚相談所ムスベル 三島店</Link>（三島市西本町）の1件です。隣接する沼津市には同じデータベースで7件が掲載されており、市外のサロンやオンライン面談を行う相談所も含めると選択肢が広がります。
            </p>
            <p>
              静岡県内の一覧は<Link href="/area/shizuoka/" className="text-[#A08447] underline">静岡の結婚相談所一覧</Link>に、オンライン型の相談所は<Link href="/compare/online/" className="text-[#A08447] underline">オンライン結婚相談所の比較</Link>に掲載しています。料金やサービス内容は、各相談所の公式情報でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※当サイトのデータベースは、Googleマップに掲載された情報をもとに当サイトが調査したもので、2026年9月8日時点の内容です。データベースに載っていない相談所もあり、営業状況は変わる場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>三島市の縁結びイベント（2026年度）</td><td className={td}>1回 500円〜3,000円</td><td className={td}>体験・パーティーでの交流と1対1トーク、マッチング</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>しずおかマリッジ</td><td className={td}>1年10,000円・2年16,000円（39歳以下の三島市民は1年5,000円・2年8,000円）</td><td className={td}>マッチングシステムでの検索と相談員への相談、婚活イベント</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、市の縁結びイベントと、しずおかマリッジ（39歳以下の市民は半額）の併用が選択肢になります。ただし、市のイベントは2026年度で月1回程度、対象は20〜39歳に限られます。40歳以上の方や、担当者による継続的なお相手の提案・交際中の助言を重視する方は、民間の結婚相談所と比較して検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。最も低い額の相談所は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。各社の料金は<Link href="/compare/" className="underline">料金比較</Link>で整理しています。公的な支援の費用は、各公式サイトで2026年12月4日に確認した内容です。三島市はオリジナル婚姻届（4種類、全国の窓口で提出可）も配布しています（<a href={KONIN_URL} {...ext}>三島市「三島市限定 オリジナル婚姻届」</a>）。</p>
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

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/numazu/" className={pill}>沼津市の結婚相談所と婚活支援</Link>
            <Link href="/knowledge/fujinomiya/" className={pill}>富士宮市の結婚相談所と婚活支援</Link>
            <Link href="/area/shizuoka/" className={pill}>静岡の結婚相談所一覧</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>料金比較</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/knowledge/yamanashi/" className={pill}>山梨県の結婚支援</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の結婚相談所・公的な結婚支援</Link>
            <Link href="/knowledge/asahi-toyama/" className={pill}>富山県朝日町の婚活支援</Link>
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

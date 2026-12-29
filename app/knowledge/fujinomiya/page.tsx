import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-03 確認）。
// ・社会福祉協議会の結婚相談（相談日 毎月第2水曜日・第3土曜日・第4日曜日 10時〜12時・13時〜15時、総合福祉会館1階 第2相談室、対象 独身の男女・住所地不問、30代〜40代中心、登録料無料、身分証を持参し申込書に記入、1対1のお見合いと複数対複数のパーティー、電話 0544-22-0294）：富士宮市「出会いが広がる『結婚相談』(富士宮市社会福祉協議会事業)」（2026年6月4日更新）
// ・同 しおり（相談の流れ STEP1〜6・交際中は月1度経過を報告・協議会 TEL 0544-22-0054・駐車場）：富士宮市掲載「『結婚相談』のしおり」（PDF・2026年6月3日作成）
// ・出会い交流応援事業（令和8年4月1日〜令和9年3月31日・交付決定額1,600千円・担当 市民交流課女性が輝くまちづくり推進室 0544-22-1307）：富士宮市「富士宮市出会い交流応援事業」（2026年6月16日更新）
// ・同 実施計画書（事業開始 平成28年度・総事業費2,400,000円・セミナー付き婚活イベントと食事付き婚活イベント 各定員24人（男女各12人）×2回・対象20〜44歳・男性のみ居住地要件等・しずおかマリッジ登録案内、KPI：参加者 69人(R7)→96人(R8目標)・申込者 106人→144人・定員に対する参加率 62.7%→90%・満足度 78.3%→85.0%・マッチング 20組→24組、参考指標 婚姻件数398・婚姻率3.2(R4)）：同ページ添付「実施計画」（PDF r8_kohyou_4.pdf、2026年5月15日作成）
// ・若者・女性応援事業（2026年8月16日 ふじのみや和ごころ恋時間・10月10日 おとうふ先生の恋愛教室＆マッチング交流会 終了、12月20日 恋愛セミナー＆マッチング交流会）：富士宮市「若者・女性応援事業」（2026年11月10日更新）
// ・2026年12月20日のイベント詳細（駅前交流センターきらら・男性13時〜/女性13時35分〜16時30分・参加費500円・男性は概ね20〜44歳で市内在住または在勤・女性は概ね20〜44歳・定員男女各12名・抽選・女性追加募集 締切12月15日・受託運営 株式会社東海道シグマ）：株式会社東海道シグマ「富士宮市主催 宮正樹 Presents 恋愛セミナー&マッチング交流会 in 富士宮」（市の委託事業の告知ページ）
// ・ハピネスふじやま主催出会い応援事業（2026年9月6日・MUKUten.舎・25〜45歳前後・富士宮市/富士市に在住または在勤、移住検討者・参加費3,500円・男女各7人・主催 富士宮市勤労者共済会・後援 富士宮市ほか）：富士宮市「ハピネスふじやま主催出会い応援事業」（2026年7月10日更新）
// ・結婚新生活支援補助金（34歳以下 上限60万円・それ以外 上限30万円・婚姻 令和8年1月1日〜令和9年2月28日・夫婦とも39歳以下・直近所得合計500万円未満・1年以上定住の意思・県の講座受講・対象経費の支出期間 令和8年4月1日〜令和9年2月28日・申請期限 令和9年2月28日・予算上限で早期締切・企画戦略課地域政策推進室 0544-22-1215）：富士宮市「富士宮市結婚新生活支援補助金」（2026年7月21日更新）
// ・同 実施計画書（事業開始 令和3年度・総事業費12,000,000円・国基準は29歳以下60万円、34歳以下60万円は要件緩和分を市単費で実施・新規40世帯見込・継続18世帯見込・令和7年度申請 40世帯見込（12月まで実績11世帯））：富士宮市「富士宮市結婚新生活支援事業」（2026年6月16日更新）添付 PDF r8.pdf（2026年6月15日作成）
// ・しずおかマリッジの料金（1年10,000円・2年16,000円）と登録に必要なもの：富士宮市「しずおかマリッジ」（2026年11月27日更新）
// ・しずおかマリッジ「登録優待制度のご案内」の導入市町一覧12市町に富士宮市は含まれない（富士市は1年10,000円・2年16,000円の補助）：しずおかマリッジ「登録優待制度のご案内」
// ・ハッピネスFUJI（富士市の事業・会員登録に居住地の制限なし・富士市フィランセで登録）：富士宮市「【富士市】結婚相談・縁結び支援事業『ハッピネスFUJI』」（2025年5月21日更新）
// ・市内の結婚相談所3事業者（富士山縁結びサロン・ご縁結びすずらん・BasketMarriage）：富士宮市「富士宮市内の結婚相談所」（2026年11月26日更新）
// ・婚姻件数・出生数（富士宮市・静岡県、2016〜2025年）：厚生労働省「人口動態統計 中巻 総覧 第２表（静岡県）」各年（e-Stat CSV）。減少率・県内に占める割合・月平均は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（富士宮市・静岡県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・住所が富士宮市の結婚相談所1件（口コミ0件のため /agency/ の詳細ページなし）：当サイトDB data-agencies-shizuoka.json（Googleマップの公開情報をもとに2026年9月8日調査）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.fujinomiya.lg.jp";
const SHAKYO_URL = `${CITY}/1023150000/p000953.html`;
const SHAKYO_PDF = `${CITY}/documents/841/kekkonsoudan.pdf`;
const DEAI_URL = `${CITY}/1023150000/p000954.html`;
const DEAI_PLAN_PDF = `${CITY}/documents/842/r8_kohyou_4.pdf`;
const WAKAMONO_URL = `${CITY}/1023150000/p004151.html`;
const EVENT_1220_URL = "https://sigma-jp.co.jp/education/public/fujinomiya_event_20261220/";
const HAPPINESS_FUJIYAMA_URL = `${CITY}/1025300000/p004137.html`;
const SHINSEIKATSU_URL = `${CITY}/1015100000/p000956.html`;
const SHINSEIKATSU_JIGYO_URL = `${CITY}/1015100000/p000955.html`;
const SHINSEIKATSU_PLAN_PDF = `${CITY}/documents/843/r8.pdf`;
const CITY_MSC_URL = `${CITY}/1023150000/p000949.html`;
const HAPPINESS_FUJI_URL = `${CITY}/1023150000/p000952.html`;
const AGENCIES_URL = `${CITY}/1023150000/p000951.html`;
const MSC_YUTAI_URL = "https://www.shizuoka-msc.jp/news/tourokuyutai/";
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
  { year: 2016, city: 581, birth: 977, pref: 17083 },
  { year: 2017, city: 596, birth: 899, pref: 16573 },
  { year: 2018, city: 523, birth: 856, pref: 15768 },
  { year: 2019, city: 529, birth: 809, pref: 15848 },
  { year: 2020, city: 481, birth: 717, pref: 13846 },
  { year: 2021, city: 432, birth: 703, pref: 13341 },
  { year: 2022, city: 398, birth: 661, pref: 13127 },
  { year: 2023, city: 383, birth: 592, pref: 12387 },
  { year: 2024, city: 383, birth: 525, pref: 12316 },
  { year: 2025, city: 385, birth: 512, pref: 12440 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", fM: "75.2%", fF: "61.1%", sM: "74.0%", sF: "59.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", fM: "50.5%", fF: "32.7%", sM: "49.0%", sF: "32.3%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", fM: "36.7%", fF: "20.9%", sM: "35.4%", sF: "20.8%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", fM: "31.2%", fF: "15.2%", sM: "30.0%", sF: "16.9%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", fM: "28.4%", fF: "13.7%", sM: "28.3%", sF: "15.6%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 富士宮市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [1617, 1393, 1364];
const unmarriedFemale = [1002, 726, 605];

export const metadata: Metadata = {
  title: "富士宮市の婚活｜社協の無料結婚相談・市の婚活イベント・新婚補助は夫婦とも34歳以下で上限60万円",
  description:
    "富士宮市では社会福祉協議会が登録無料の結婚相談を行い、市は婚活イベントと結婚新生活支援補助金（夫婦とも34歳以下で上限60万円）を実施しています。2016〜2025年の婚姻件数、未婚率、民間の結婚相談所との費用の違いを公式情報で整理しています。",
  alternates: { canonical: "/knowledge/fujinomiya/" },
};

const faqs = [
  {
    q: "富士宮市に公的な結婚相談の窓口はありますか？",
    a: "富士宮市社会福祉協議会が、総合福祉会館（富士宮市宮原7番地の1）1階の第2相談室で結婚相談を行っています。相談日は毎月第2水曜日・第3土曜日・第4日曜日の10時〜12時と13時〜15時で、登録料は無料です。対象は独身の男女で、住所地は問いません。身分を証明できるものを持参して来所し、申込書を記入して登録します。相談日は変更となる場合があるため、事前に電話（0544-22-0294）で確認するよう案内されています（2026年12月3日確認）。",
  },
  {
    q: "富士宮市の婚活イベントには誰が参加できますか？",
    a: "2026年12月20日（日）に駅前交流センターきららで開かれた「恋愛セミナー＆マッチング交流会in富士宮」の場合、男性は概ね20〜44歳の独身で富士宮市在住または在勤の方、女性は概ね20〜44歳の独身の方が対象で、定員は男女各12名、参加費は500円でした（この回は終了しています）。次回は2027年2月27日（土）に掬水ミズトキトで開催予定と案内されています（2026年12月29日時点）。対象条件は回ごとに異なるため、市の「若者・女性応援事業」のページで各回の案内をご確認ください。",
  },
  {
    q: "富士宮市の結婚新生活支援補助金はいくらですか？",
    a: "婚姻日に夫婦ともに34歳以下の世帯は上限60万円、それ以外の世帯は上限30万円です。令和8年1月1日〜令和9年2月28日に結婚し、夫婦ともに婚姻日に39歳以下で、直近の所得の合計が500万円未満であること、静岡県の講座を受講することなどが要件です。申請期限は令和9年2月28日ですが、予算が上限に達した場合はそれより早く受付を締め切ると案内されています。",
  },
  {
    q: "しずおかマリッジは富士宮市民だと割引がありますか？",
    a: "2026年12月3日時点で、しずおかマリッジの「登録優待制度のご案内」に掲載されている導入市町（12市町）に富士宮市は含まれていません。富士宮市のページに掲載されている利用料金は、1年間10,000円、2年間16,000円です。",
  },
  {
    q: "富士宮市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計によると、2025年の富士宮市の婚姻件数は385件で、2016年（581件）から約33.7%減少しています（当サイト算出）。同じ期間の静岡県全体の減少率は約27.2%です。2023年以降は383件、383件、385件と、ほぼ横ばいで推移しています。",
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
  headline: "富士宮市の婚活：社会福祉協議会の無料結婚相談、市の婚活イベントと結婚新生活支援補助金、婚姻件数の推移と民間の結婚相談所との比較",
  description:
    "富士宮市社会福祉協議会の結婚相談、富士宮市の出会い交流応援事業による婚活イベント、結婚新生活支援補助金（夫婦とも34歳以下で上限60万円）、しずおかマリッジ、市内の結婚相談所、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-03",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/fujinomiya/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "富士宮市の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/fujinomiya/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeFujinomiya() {
  const first = vital[0];
  const last = vital[vital.length - 1];
  const cityChange = ((1 - last.city / first.city) * 100).toFixed(1);
  const prefChange = ((1 - last.pref / first.pref) * 100).toFixed(1);
  const share = ((last.city / last.pref) * 100).toFixed(1);
  const perMonth = (last.city / 12).toFixed(0);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "富士宮市の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          富士宮市の婚活｜社会福祉協議会の無料結婚相談、市の婚活イベントと新婚補助、婚姻件数の推移と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月29日（12月20日の回の終了と次回の開催予定を富士宮市公式サイトで確認）。前回更新: 2026年12月3日（富士宮市の出会い・交流応援の各ページと交付金実施計画書、富士宮市社会福祉協議会の結婚相談、しずおかマリッジ、人口動態統計は、同日に各公式サイトで確認。未婚率は令和2年国勢調査から算出）</p>

        <CenterStopNotice center="shizuoka" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />富士宮市には登録無料の結婚相談窓口があり、市は婚活イベントと新婚世帯への補助で結婚を支援しています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>富士宮市社会福祉協議会</strong>が、総合福祉会館で登録料無料の結婚相談を行っています（毎月第2水曜日・第3土曜日・第4日曜日）。<strong>住所地を問わず</strong>独身の方が登録でき、相談員を通じた1対1のお見合いのほか、複数対複数のパーティーも開かれています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市は「出会い交流応援事業」として、2026年度に<strong>定員24人（男女各12人）の婚活イベントを4回</strong>計画しています。2026年8月16日・10月10日・12月20日（参加費500円）の3回は開催日を過ぎており、残る1回の日程は市のページでご確認ください。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、<strong>結婚新生活支援補助金（夫婦とも34歳以下は上限60万円、それ以外は上限30万円）</strong>を申請できます。国の基準では上限60万円は29歳以下ですが、富士宮市は30〜34歳への拡大分を市の財源で実施しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の富士宮市の婚姻件数は<strong>{last.city}件</strong>で、2016年から約{cityChange}%減少しました（当サイト算出）。担当者からの紹介や交際中の助言を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">富士宮市から利用できる公的な結婚支援の一覧（2026年12月3日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>支援</th><th className={th}>運営・担当</th><th className={th}>内容と費用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚相談</td><td className={td}>富士宮市社会福祉協議会</td><td className={td}>相談員による相談と、1対1のお見合い・複数対複数のパーティー。登録料は無料</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚活イベント（出会い交流応援事業）</td><td className={td}>富士宮市（市民交流課女性が輝くまちづくり推進室）</td><td className={td}>セミナー付き・食事付きの婚活イベント（2026年度は4回の計画）。12月20日の回は参加費500円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚新生活支援補助金</td><td className={td}>富士宮市（企画戦略課地域政策推進室）</td><td className={td}>新婚世帯の住居費・引越費用を上限30万円（夫婦とも34歳以下は60万円）まで補助</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>しずおかマリッジ</td><td className={td}>静岡県と県内市町</td><td className={td}>お相手の検索と相談員による相談。1年10,000円・2年16,000円</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              富士宮市は、市公式サイトの「出会い・交流応援」のページに、社会福祉協議会の結婚相談、市主催のイベント、しずおかマリッジ、市内の民間の結婚相談所、隣接する富士市の結婚相談事業「ハッピネスFUJI」をまとめて掲載しています。婚活全般の窓口は市民交流課女性が輝くまちづくり推進室（電話 0544-22-1307）、結婚新生活支援補助金の窓口は企画戦略課地域政策推進室（電話 0544-22-1215）です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHAKYO_URL} {...ext}>富士宮市「出会いが広がる『結婚相談』(富士宮市社会福祉協議会事業)」（2026年6月4日更新）</a>・<a href={DEAI_URL} {...ext}>「富士宮市出会い交流応援事業」（2026年6月16日更新）</a>・<a href={SHINSEIKATSU_URL} {...ext}>「富士宮市結婚新生活支援補助金」（2026年7月21日更新）</a>・<a href={CITY_MSC_URL} {...ext}>「しずおかマリッジ」（2026年11月27日更新）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">富士宮市社会福祉協議会の結婚相談（登録無料）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相談日・時間</td><td className={td}>毎月第2水曜日、第3土曜日、第4日曜日の10時〜12時、13時〜15時（変更となる場合があるため、事前に電話で確認）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>富士宮市総合福祉会館（富士宮市宮原7番地の1）1階 第2相談室</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>独身の男女（住所地は問わない）。市のページでは、30代から40代を中心に登録があると案内されています</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>費用</td><td className={td}>登録料は無料</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み方法</td><td className={td}>身分を証明できるものを持参して来所し、申込書を記入</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>紹介の流れ</td><td className={td}>来所→相談員が話を伺い、同意のうえ申込み→条件の合う方が見つかればお見合い→結果を相談員に報告→双方の意向が合えば交際（交際中は月に1度、経過を報告）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>結婚相談 0544-22-0294（市のページの記載）／富士宮市社会福祉協議会 0544-22-0054（しおりの記載）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              住所地を問わずに登録できるため、富士宮市外にお住まいの方も利用を検討できます。一方で、登録できる年齢の範囲、会員数、成婚数は、市のページとしおりでは確認できませんでした（2026年12月3日時点）。利用を検討する場合は、事前に協議会へお問い合わせください。総合福祉会館には場内45台・場外68台の駐車場があると、しおりに記載されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHAKYO_URL} {...ext}>富士宮市「出会いが広がる『結婚相談』(富士宮市社会福祉協議会事業)」（2026年6月4日更新）</a>・<a href={SHAKYO_PDF} {...ext}>「『結婚相談』のしおり」（PDF）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">富士宮市の婚活イベント（出会い交流応援事業）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              富士宮市は、平成28年度から出会い交流応援事業を行っています。市の令和8年度の実施計画書では、セミナー付き婚活イベントと食事付き婚活イベントを各2回（各回の定員24人・男女各12人）開く計画で、対象は20〜44歳の独身男女（男性のみ居住地要件等あり）です。各回の集計時間には、しずおかマリッジの登録案内も行うとされています。交付決定額は1,600千円、総事業費は240万円です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>イベント</th><th className={th}>対象・参加費</th><th className={th}>状況</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年8月16日</td><td className={td}>ふじのみや和ごころ恋時間</td><td className={td}>市のページに詳細の掲載なし</td><td className={td}>終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年10月10日</td><td className={td}>おとうふ先生の恋愛教室＆マッチング交流会in富士宮</td><td className={td}>市のページに詳細の掲載なし</td><td className={td}>終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2026年12月20日（日）男性13時〜・女性13時35分〜16時30分</td><td className={td}>恋愛セミナー＆マッチング交流会in富士宮（駅前交流センターきらら）</td><td className={td}>男性は概ね20〜44歳の独身で市内在住または在勤、女性は概ね20〜44歳の独身。定員男女各12名（超過時は抽選）。参加費500円（当日現金）</td><td className={td}>終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2027年2月27日（土）</td><td className={td}>名称は未掲載（会場：掬水ミズトキト）</td><td className={td}>市のページに詳細の掲載なし</td><td className={td}>開催予定（2026年12月29日時点）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              12月20日の回は、男女別のセミナー、全参加者と1対1で話す個別トークタイム、フリートークタイムで構成され、当日は顔写真付きの本人確認書類が必要とされていました。運営は市の委託を受けた株式会社東海道シグマで、申込みは同社の告知ページの応募フォームから受け付けていました。計画している4回のうち残る1回は、2027年2月27日（土）に開催予定と市のページに掲載されています（2026年12月21日更新）。
            </p>
            <p>
              市の実施計画書に記載された令和7年度の実績は、参加者69人、申込者106人、募集定員に対する参加者の割合62.7%、マッチング20組、参加者の満足度78.3%です。令和8年度の目標は、参加者96人、申込者144人、定員に対する参加率90%、マッチング24組、満足度85.0%とされています。同計画書では、女性の参加者を増やすことや、マッチング後に関係が続かなかったという声を受けて交際の進め方を伝えることが課題として挙げられています。
            </p>
            <p>
              このほか、富士宮市勤労者共済会（ハピネスふじやま事務局）も、市の後援で出会い応援イベントを開いています。2026年9月6日（日）には市内の会場で、富士宮市・富士市に在住または在勤の25〜45歳前後の独身の方などを対象としたコーヒーのドリップレッスン付きのイベント（参加費3,500円・男女各7人）が開催されました。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={DEAI_URL} {...ext}>富士宮市「富士宮市出会い交流応援事業」（2026年6月16日更新）</a>・同ページ添付の<a href={DEAI_PLAN_PDF} {...ext}>実施計画（PDF）</a>・<a href={WAKAMONO_URL} {...ext}>「若者・女性応援事業」（2026年11月10日更新）</a>・<a href={EVENT_1220_URL} {...ext}>株式会社東海道シグマ「富士宮市主催 宮正樹 Presents 恋愛セミナー&マッチング交流会 in 富士宮」</a>・<a href={HAPPINESS_FUJIYAMA_URL} {...ext}>富士宮市「ハピネスふじやま主催出会い応援事業」（2026年7月10日更新）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">富士宮市結婚新生活支援補助金（2026年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助上限額</td><td className={td}>婚姻日に夫婦ともに34歳以下：60万円／それ以外の世帯：30万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>令和8年1月1日〜令和9年2月28日に結婚／婚姻日に夫婦ともに39歳以下／夫婦の直近の所得の合計が500万円未満（貸与型奨学金の返済額は控除）／申請時に夫婦の双方または一方の住民票の住所が対象の住宅／交付から1年以上市内に定住する意思／過去に同じ補助金を受けていない（他の自治体を含む）／市税の滞納がない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座の受講</td><td className={td}>静岡県が実施するライフデザイン支援講座、プレコンセプションケアに関する講座、共家事・共育て講座のいずれか（動画視聴）を受講し、受講証明書を提出</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>令和8年4月1日〜令和9年2月28日に支出した、婚姻に伴う住宅取得費用（建物の購入費用のみ）、住宅賃借費用（賃料・敷金・礼金・共益費・仲介手数料等）、住宅リフォーム費用、引越し費用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請</td><td className={td}>市役所3階 企画戦略課へ申請。期限は令和9年2月28日（予算が上限に達した場合はそれより早く締切）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の実施計画書によると、国の基準では上限60万円の対象は夫婦ともに29歳以下ですが、富士宮市は34歳以下まで対象を広げており、この要件緩和分は市の単独予算で実施しています。令和8年度の総事業費は1,200万円で、新規40世帯・継続18世帯の申請を見込んでいます。令和7年度の申請は40世帯の見込み（12月までの実績は11世帯）と記載されています。前年度に交付を受けて上限額に達しなかった世帯は、継続して申請できます。
            </p>
            <p>
              予算が上限に達した時点で受付が終了するため、対象となる方は早めの申請が目安です。静岡県内の他市町の結婚新生活支援の状況は、静岡県のページで確認できます。沼津市の制度（上限60万円は夫婦ともに29歳以下）との比較は、<Link href="/knowledge/numazu/" className="text-[#A08447] underline">沼津市の結婚相談所と婚活支援</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>富士宮市「富士宮市結婚新生活支援補助金」（2026年7月21日更新）</a>・<a href={SHINSEIKATSU_JIGYO_URL} {...ext}>「富士宮市結婚新生活支援事業」（2026年6月16日更新）</a>添付の<a href={SHINSEIKATSU_PLAN_PDF} {...ext}>実施計画書（PDF）</a>・<a href={PREF_SHINSEI_URL} {...ext}>静岡県「結婚・妊娠・共育ての相談機会提供・支援プログラム（結婚新生活支援事業）」</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">しずおかマリッジと近隣の結婚相談事業</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              富士宮市のページでは、静岡県と県内市町で運営する「しずおかマリッジ」の利用料金を1年間10,000円、2年間16,000円と案内しています。登録には、写真付きの身分証明書、本籍地の市町村が発行する独身証明書、直近の所得を確認できる書類、本人の写真1〜2枚が必要です。入会条件・会員数・センターの所在地は、<Link href="/knowledge/numazu/" className="text-[#A08447] underline">沼津市のページ</Link>で整理しています。
            </p>
            <p>
              しずおかマリッジの利用料金を補助する「登録優待制度」は、2026年12月3日時点で県内12市町が導入していますが、富士宮市は導入市町の一覧に含まれていません。隣接する富士市は、富士市に住所があり定住する意思のある方を対象に、1年会員10,000円・2年会員16,000円を補助しています（富士市民のみが対象）。
            </p>
            <p>
              また、富士宮市のページには、富士市の結婚相談事業「ハッピネスFUJI」も掲載されています。会員登録に居住地の制限はなく、専用サイトでお見合い相手を検索でき、登録は富士市フィランセ（富士市本市場432番地の1）で行うと案内されています。ただし、このページの更新日は2025年5月21日のため、最新の条件はハッピネスFUJIへお問い合わせください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_MSC_URL} {...ext}>富士宮市「しずおかマリッジ」（2026年11月27日更新）</a>・<a href={MSC_YUTAI_URL} {...ext}>しずおかマリッジ「登録優待制度のご案内」</a>・<a href={HAPPINESS_FUJI_URL} {...ext}>富士宮市「【富士市】結婚相談・縁結び支援事業『ハッピネスFUJI』」（2025年5月21日更新）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">富士宮市内の民間の結婚相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              富士宮市のページ「富士宮市内の結婚相談所」には、2026年12月3日時点で次の3事業者が掲載されています。内容は各事業者の説明にもとづくもので、市は掲載情報の正確性を保証しないと明記しています。掲載順は市のページの順で、当サイトによる順位付けではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>市のページに掲載された内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>富士山縁結びサロン～コノハナサクヤヒメの縁結び～</td><td className={td}>IBJの正規加盟店。所在地は富士宮市宮町。定休日は水曜日と第2・第4木曜日</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ご縁結びすずらん</td><td className={td}>仲人型の結婚相談所で、20歳以上60歳位までの独身の方が対象。シングルマザーや経済的に不安のある20歳以上の独身女性向けの特別コース（初回登録料5,500円・活動費の自己負担なし）を案内</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>BasketMarriage（株式会社かごや）</td><td className={td}>出会いのサポートから成婚後の写真撮影・式場選び・新居探しまでを案内。定休日は水曜日</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに2026年9月8日に調査）で住所が富士宮市の結婚相談所は、リアルリンクス結婚相談所（富士宮市大宮町）の1件です。口コミの件数が少ないため、当サイトでは詳細ページを設けていません。静岡県内の98件の一覧は、<Link href="/area/shizuoka/" className="text-[#A08447] underline">静岡の結婚相談所一覧</Link>に掲載しています。料金やサービス内容は、各相談所の公式情報でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={AGENCIES_URL} {...ext}>富士宮市「富士宮市内の結婚相談所」（2026年11月26日更新）</a>（2026年12月3日確認）。※当サイトのデータベースは2026年9月8日時点の内容で、営業状況は変わる場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">富士宮市の婚姻件数の推移（2016〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、富士宮市と静岡県全体の婚姻件数、富士宮市の出生数を10年分転記しました。人口動態統計は、届け出られた婚姻を住所地で集計した統計です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>富士宮市 婚姻件数</th><th className={th}>富士宮市 出生数</th><th className={th}>静岡県 婚姻件数</th><th className={th}>県内に占める富士宮市の割合</th></tr></thead>
                <tbody>
                  {vital.map((v) => (
                    <tr key={v.year} className="border-t border-[#E5DCCF]"><td className={td}>{v.year}年</td><td className={td}>{v.city}件</td><td className={td}>{v.birth}人</td><td className={td}>{v.pref.toLocaleString("ja-JP")}件</td><td className={td}>{((v.city / v.pref) * 100).toFixed(1)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の富士宮市の婚姻件数{last.city}件は、1か月あたり約{perMonth}件、静岡県全体の約{share}%にあたります。2016年からの減少率は富士宮市が約{cityChange}%、静岡県全体が約{prefChange}%です（いずれも当サイト算出）。富士宮市は2022年までに大きく減少した後、2023年から2025年は383件・383件・385件とほぼ横ばいです。出生数は2016年の977人から2025年の512人へ減少しています。人口構成の変化なども件数に影響しているため、この統計だけで増減の理由は断定できません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ESTAT_2025_URL} {...ext}>厚生労働省「人口動態統計 中巻 総覧 第２表（22静岡県）」2025年（e-Stat・CSV）</a>・<a href={ESTAT_2024_URL} {...ext}>同 2024年</a>・<a href={ESTAT_2016_URL} {...ext}>同 2016年</a>ほか各年（いずれも2026年12月3日確認）。割合・減少率・月平均は当サイトが算出したものです。市の交付金実施計画書に参考指標として記載された「婚姻件数398（R4年度）」は、この統計の2022年の値と一致しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">富士宮市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>富士宮市 男性</th><th className={th}>富士宮市 女性</th><th className={th}>静岡県 男性</th><th className={th}>静岡県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.fM}</td><td className={td}>{c.fF}</td><td className={td}>{c.sM}</td><td className={td}>{c.sF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。富士宮市の男性は25〜44歳のどの年代も静岡県・全国より未婚率がやや高く、30〜34歳で50.5%（静岡県49.0%・全国47.4%）です。女性は25〜29歳が61.1%（静岡県59.3%）とやや高く、30〜39歳は静岡県とほぼ同じ水準で、40歳以上では静岡県・全国より低くなっています。
            </p>
            <p>
              富士宮市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。市の婚活イベントは男性のみ市内在住・在勤を条件とし、女性は居住地を問わない募集です。男性の方は、市のイベントに加えて、住所地を問わない社会福祉協議会の結婚相談、県内の方と出会えるしずおかマリッジ、民間の結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月3日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>富士宮市社会福祉協議会の結婚相談</td><td className={td}>登録料無料</td><td className={td}>相談員を通じた1対1のお見合い、複数対複数のパーティー</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>富士宮市の婚活イベント</td><td className={td}>2026年12月20日の回は500円</td><td className={td}>セミナーと個別トーク・フリートークでの交流</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>しずおかマリッジ</td><td className={td}>1年10,000円・2年16,000円（富士宮市の登録優待はなし）</td><td className={td}>会員自身によるお相手の検索と相談員への相談</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、登録料無料の社会福祉協議会の結婚相談と、市の婚活イベントの併用が選択肢になります。ただし、社会福祉協議会の相談日は月3回で、市の婚活イベントは年4回の計画です。担当者による継続的なお相手の提案や交際中の助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、各公式サイトで2026年12月3日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/bungotakada/" className={pill}>豊後高田市の婚活支援</Link>
            <Link href="/knowledge/hokkaido/" className={pill}>北海道の婚活支援</Link>
            <Link href="/knowledge/obama/" className={pill}>小浜市の婚活支援</Link>
            <Link href="/knowledge/miyama/" className={pill}>みやま市の婚活支援</Link>
            <Link href="/knowledge/numazu/" className={pill}>沼津市の結婚相談所と婚活支援</Link>
            <Link href="/area/shizuoka/" className={pill}>静岡の結婚相談所一覧</Link>
            <Link href="/knowledge/yamanashi/" className={pill}>山梨県の結婚支援</Link>
            <Link href="/knowledge/kofu/" className={pill}>甲府市の婚活支援</Link>
            <Link href="/knowledge/saikon/" className={pill}>再婚の婚活</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
            <Link href="/compare/online/" className={pill}>オンライン型の結婚相談所</Link>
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

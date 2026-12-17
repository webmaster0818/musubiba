import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-11-30 確認）。
// ・つばコンdeハッピー∞プロジェクトの概要（2015年度開始・地域振興課）、成婚カップル数15組・成立カップル数175組（2026年3月末現在）、2025年10月に1組成婚、ラフに恋バナを令和7年度から年3回、燕縁の会の案内：燕市「つばコンdeハッピー∞(無限大)プロジェクト」（2026年3月31日更新）
// ・つばコンの開催結果（2015年7月〜2026年2月の24回、各回の開催日・参加数・カップル成立数）、「現在募集中のイベントはありません」：燕市「つばコン イベント開催情報」（2026年6月30日更新）。22回分のカップル成立数の合計168組と直近6回の集計は当サイト算出
// ・ハートマッチにいがた登録料補助金（燕市民・20歳以上で婚姻していない・市税等の滞納なし・過去に交付を受けていない、初回または更新の登録料の全額・1人1回限り、受付令和8年4月1日〜令和9年3月31日・予算到達で終了、提出書類、窓口は地域振興課3階13番窓口または申請フォーム、問合せ先0256-77-8364）：燕市「新潟県婚活マッチングシステム「ハートマッチにいがた」の登録料を補助します」（2026年4月1日更新）
// ・20代・30代は登録料無料：同補助金チラシ（PDF）
// ・登録と登録料の支払い後に申請、半年会員も対象、交付決定まで概ね2週間、振込は申請書類提出から約1か月以内、代理申請不可：令和8年度 同補助金Q&A（PDF）
// ・ラフに恋バナ（恋愛相談会）の日時・会場・定員・参加費無料・本人確認書類、第3回は令和9年2月13日、ハートマッチにいがた臨時窓口の同日開設：燕市「出会いを求めるあなたへ。ラフに恋バナ（恋愛相談会）を開催します」（2026年9月14日更新）
// ・燕市結婚新生活支援金（2026年1月1日〜2027年3月31日に婚姻、夫婦ともに39歳以下、所得500万円未満、講座等の受講要件、上限60万円・30万円、対象経費、新規申請は令和9年3月5日まで）：燕市「燕市結婚新生活支援金」（2026年7月1日更新）
// ・燕結び隊と世話焼き活動研修会（令和7年9月20日開催、活動例にお引き合わせ）：燕市「燕市で結婚サポートしたい人を募集します！【燕市世話焼き活動研修会】」（2025年7月30日更新）
// ・ドキラボ（令和8年度は全3回・第2回は中止・終了）：燕市「ドキラボ」（2026年11月17日更新）
// ・燕縁の会（2015年1月設立、年会費 男性1,000円・女性無料、お見合い 男性2,000円・女性500円、婚活パーティー年4回ほど、2026年12月13日のイベントの対象・定員・参加費・申込期限）：結婚応援団 燕縁の会 公式サイト トップページ・イベントスケジュール
// ・燕市の婚姻件数・婚姻率（令和4〜6年）、新潟県の婚姻件数・婚姻率：新潟県「新潟県統計年鑑」第134回（2023）・第135回（2024）・第136回（2025）第2章 表2-19（資料 厚生労働省「人口動態統計」）
// ・年齢別の未婚者数・配偶関係不詳（燕市・新潟県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計は当サイト算出
// ・ハートマッチにいがたの登録料（29歳以下9,000円・30歳以上11,000円・半年会員3,000円）・登録期間2年・お引合せ費用2,100円：にいがた出会いサポートセンター「利用規約」
// ・会員同士の成婚296組（592名・2026年11月29日現在）：同センター トップページ
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const PROJECT_URL = "https://www.city.tsubame.niigata.jp/soshiki/kikaku_zaisei/2/21/1317.html";
const EVENTS_URL = "https://www.city.tsubame.niigata.jp/soshiki/kikaku_zaisei/2/21/1331.html";
const HOJO_URL = "https://www.city.tsubame.niigata.jp/soshiki/kikaku_zaisei/2/21/17662.html";
const HOJO_FLYER_PDF = "https://www.city.tsubame.niigata.jp/material/files/group/6/R8heartmatch_tirashi_pdf.pdf";
const HOJO_QA_PDF = "https://www.city.tsubame.niigata.jp/material/files/group/6/R7heartmatch_QA.pdf";
const KOIBANA_URL = "https://www.city.tsubame.niigata.jp/soshiki/kikaku_zaisei/2/21/19413.html";
const SHINSEIKATSU_URL = "https://www.city.tsubame.niigata.jp/soshiki/kikaku_zaisei/2/21/17652.html";
const SEWAYAKI_URL = "https://www.city.tsubame.niigata.jp/soshiki/kikaku_zaisei/2/21/18535.html";
const DOKILABO_URL = "https://www.city.tsubame.niigata.jp/soshiki/kikaku_zaisei/2/21/22630.html";
const ENISHI_URL = "https://marriage-tsubame.sunnyday.jp/";
const ENISHI_EVENT_URL = "https://marriage-tsubame.sunnyday.jp/event_info.html";
const NENKAN_2025_URL = "https://www.pref.niigata.lg.jp/site/tokei/nenkanr7syou2.html";
const NENKAN_2024_URL = "https://www.pref.niigata.lg.jp/site/tokei/nenkanr6syou2.html";
const NENKAN_2023_URL = "https://www.pref.niigata.lg.jp/site/tokei/nenkanr5syou2.html";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032142476";
const MSC_TOP_URL = "https://www.msc-niigata.jp/";
const MSC_TERMS_URL = "https://www.msc-niigata.jp/matching/terms/";

// 燕市「つばコン イベント開催情報」から転記（直近6回・2026年11月30日時点の掲載分）
const tsubakon = [
  { date: "2026年2月28日（土）", name: "つばコン de MAGNETICな出会い～和スイーツ×Love Type～", men: 15, women: 15, couples: 9 },
  { date: "2025年7月21日（月・祝）", name: "恐怖！つばコン学園～台湾夜市と恋の旅～", men: 18, women: 14, couples: 7 },
  { date: "2025年2月8日（土）", name: "つばコン de Valentine！", men: 18, women: 10, couples: 4 },
  { date: "2024年7月28日（日）", name: "つばコンin恋花火大会2024", men: 18, women: 17, couples: 9 },
  { date: "2023年11月12日（日）", name: "つばコンdeホカキャン", men: 20, women: 20, couples: 6 },
  { date: "2023年7月23日（日）", name: "つばコンin復活恋花火大会", men: 21, women: 21, couples: 10 },
];

// 新潟県統計年鑑 表2-19「市町村別出生，死亡，婚姻及び離婚数」（資料 人口動態統計）から転記
const marriages = [
  { year: "令和4年（2022年）", city: 246, cityRate: "3.2", pref: 6823, prefRate: "3.2" },
  { year: "令和5年（2023年）", city: 231, cityRate: "3.1", pref: 6262, prefRate: "3.0" },
  { year: "令和6年（2024年）", city: 271, cityRate: "3.6", pref: 6352, prefRate: "3.1" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", tM: "75.0%", tF: "63.0%", nM: "73.2%", nF: "61.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", tM: "49.3%", tF: "34.7%", nM: "50.4%", nF: "35.5%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", tM: "39.0%", tF: "24.3%", nM: "37.1%", nF: "23.6%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", tM: "30.4%", tF: "20.2%", nM: "30.7%", nF: "19.1%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", tM: "29.7%", tF: "17.3%", nM: "28.7%", nF: "16.6%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 燕市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [1264, 1010, 865];
const unmarriedFemale = [1000, 640, 525];

export const metadata: Metadata = {
  title: "燕市で婚活する方へ｜市の婚活イベント「つばコン」の実績（成立175組・成婚15組）とハートマッチにいがた登録料の全額補助、結婚新生活支援金（上限60万円）",
  description:
    "燕市は2015年度から婚活イベント「つばコン」を開き、成立カップル175組・成婚15組の実績があります。ハートマッチにいがたの登録料の全額補助、2027年2月13日の恋愛相談会、結婚新生活支援金、未婚率、民間の結婚相談所との費用の違いを公式情報で整理しています。",
  alternates: { canonical: "/knowledge/tsubame/" },
};

const faqs = [
  {
    q: "燕市の婚活イベント「つばコン」には、次はいつ参加できますか？",
    a: "燕市の「つばコン イベント開催情報」（2026年6月30日更新）には「現在募集中のイベントはありません」と掲載されており、2026年11月30日時点で次回の日程は確認できませんでした。直近の開催は2026年2月28日（男性15名・女性15名が参加し、カップル成立9組）です。開催予定は、地域振興課 交流推進係（電話0256-77-8364）にお問い合わせください。",
  },
  {
    q: "燕市のハートマッチにいがた登録料の補助はいくらですか？",
    a: "燕市民で20歳以上の婚姻をしていない方などを対象に、令和8年4月1日から令和9年3月31日までに支払ったハートマッチにいがたの初回または更新の登録料の全額を補助します。補助は1人1回限りで、予算に達し次第終了します。ハートマッチにいがたへの会員登録と登録料の支払いを済ませてから申請する仕組みです。なお、20代・30代は登録料が無料のため、補助の対象となる支払いが生じるのは主に40歳以上の方です。",
  },
  {
    q: "燕市に結婚の相談ができる窓口はありますか？",
    a: "燕市は、恋愛相談会「ラフに恋バナ」を燕市中央公民館で年3回開いています。令和8年度の第3回は令和9年2月13日（土）午前10時30分〜午後2時30分で、参加費は無料、1人30分程度、各時間帯2人までの予約制です。同じ日に、ハートマッチにいがたの臨時窓口（午前10時30分〜午後4時）も同会場に開設されます。第3回の申込締切日は、2026年11月30日時点で市のページに記載がありませんでした。",
  },
  {
    q: "燕市の結婚新生活支援金はいくらですか？",
    a: "2026年1月1日から2027年3月31日までに婚姻し、夫婦ともに婚姻日の年齢が39歳以下で、世帯の令和7年分の合計所得が500万円未満などの要件を満たす世帯が対象です。上限は、夫婦ともに29歳以下の場合は60万円、39歳以下の場合は30万円です。夫婦ともにライフデザイン支援講座などの講座等を受講する要件があります。令和8年度の新規申請は令和9年3月5日までです。",
  },
  {
    q: "燕縁の会とは何ですか？",
    a: "燕縁の会は、2015年1月に設立された燕市の結婚応援団で、燕市の公式サイトでも案内されています。世話人による個別紹介・お見合いと、年4回ほどの婚活パーティーを行っています。公式サイトに掲載されている費用は、年会費が男性1,000円・女性無料、お見合いが男性2,000円・女性500円です（2026年11月30日確認）。",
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
  headline: "燕市で婚活する方へ：市の婚活イベント「つばコン」の実績、ハートマッチにいがたの登録料補助、恋愛相談会、結婚新生活支援金と民間の結婚相談所との比較",
  description:
    "燕市の婚活イベント「つばコン」の開催結果と累計実績、ハートマッチにいがたの登録料の全額補助、恋愛相談会「ラフに恋バナ」、燕縁の会、結婚新生活支援金、燕市の婚姻件数と未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-11-30",
  dateModified: "2026-11-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/tsubame/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "燕市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/tsubame/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeTsubame() {
  const recentMen = tsubakon.reduce((s, e) => s + e.men, 0);
  const recentWomen = tsubakon.reduce((s, e) => s + e.women, 0);
  const recentCouples = tsubakon.reduce((s, e) => s + e.couples, 0);
  const recentAvg = (recentCouples / tsubakon.length).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(2);
  const firstM = marriages[0];
  const lastM = marriages[marriages.length - 1];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "燕市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          燕市で婚活する方へ：市の婚活イベント「つばコン」の実績、ハートマッチにいがたの登録料補助、恋愛相談会、結婚新生活支援金と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年11月30日（燕市の婚活事業・補助制度、新潟県統計年鑑、にいがた出会いサポートセンターの規約、燕縁の会の費用とイベントは、同日に各公式サイトで確認。未婚率は令和2年国勢調査から当サイトが算出）</p>

        <CenterStopNotice center="niigata" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />燕市の公的な婚活支援は、市の婚活イベント「つばコン」と登録料の全額補助が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>燕市地域振興課は、2015年度から婚活イベント「<strong>つばコン</strong>」を開いています。プロジェクト全体の実績は<strong>成立カップル175組・成婚15組</strong>（2026年3月末現在）です。2026年11月30日時点で募集中のイベントはありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>新潟県の婚活マッチングシステム「ハートマッチにいがた」の登録料は、燕市が<strong>全額を補助</strong>します（1人1回限り・登録と支払いの後に申請・令和9年3月31日まで）。20代・30代は登録料が無料のため、主に40歳以上の方が対象になります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>無料の恋愛相談会「<strong>ラフに恋バナ</strong>」の令和8年度第3回は<strong>令和9年2月13日（土）</strong>で、同じ会場にハートマッチにいがたの臨時窓口が開設されます。結婚後の住居費などを補助する<strong>結婚新生活支援金</strong>は上限60万円です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>担当者からお相手の紹介を継続して受けたい場合は、民間の結婚相談所が選択肢になります。<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜709,500円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">燕市の婚活イベント「つばコン」の開催結果</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              燕市は、未婚化・晩婚化の解消につなげるため、2015年度から「男女の出会いサポート事業」を実施しています。その愛称が「つばコンdeハッピー∞（無限大）プロジェクト」で、担当は企画財政部 地域振興課 交流推進係です。市の公式ページに掲載されている直近6回の開催結果は次のとおりです（2026年11月30日時点）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>イベント名</th><th className={th}>参加者</th><th className={th}>カップル成立数</th></tr></thead>
                <tbody>
                  {tsubakon.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top"><td className={td}>{e.date}</td><td className={td}>{e.name}</td><td className={td}>男性{e.men}名・女性{e.women}名</td><td className={td}>{e.couples}組</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              直近6回の参加者は、当サイトの集計で合計{recentMen + recentWomen}名（男性{recentMen}名・女性{recentWomen}名）、カップル成立は合計{recentCouples}組（1回あたり平均{recentAvg}組）です。会場は市内企業の芝生広場、大河津資料館、旧燕市立松長小学校、まちトープなど回ごとに異なり、市内企業の製品を使ったゲームや、燕大花火大会に合わせた回もあります。市の公式ページには、各回の対象年齢と参加費の記載はありません。
            </p>
            <p>
              同じページに掲載されている2015年7月から2026年2月までの24回のうち、カップル成立数が公表されている22回の合計は、当サイトの集計で168組です。プロジェクトのページでは、成立カップル数175組・成婚カップル数15組（2026年3月末現在）と案内されています（168組との差の内訳は、市の公式ページでは確認できませんでした）。成立カップル175組のうち成婚に至った割合は、当サイトの計算で約8.6%です。
            </p>
            <p>
              2026年11月30日時点で、イベント開催情報には「現在募集中のイベントはありません」と掲載されています（2026年6月30日更新）。次回の予定は、地域振興課 交流推進係（電話0256-77-8364）にお問い合わせください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={EVENTS_URL} {...ext}>燕市「つばコン イベント開催情報」</a>・<a href={PROJECT_URL} {...ext}>燕市「つばコンdeハッピー∞(無限大)プロジェクト」</a>（いずれも2026年11月30日確認）。参加者・カップル成立数の合計と平均、成婚の割合は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ハートマッチにいがたの登録料補助（燕市は全額補助）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              燕市は、新潟県が運営する1対1の婚活マッチングシステム「ハートマッチにいがた」の登録料を補助しています。制度の内容は次のとおりです（2026年4月1日更新の市公式ページと、令和8年度のチラシ・Q&Aより）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象者</td><td className={td}>燕市民であること、20歳以上で現に婚姻をしていないこと、市税等を滞納していないこと、過去にこの補助金の交付を受けていないこと（すべてに該当すること）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助額</td><td className={td}>本人が負担した初回または更新の会員登録料の全額。1人につき1回限り（新規・更新のどちらか一方）。キャンペーン等で通常と異なる金額を支払った場合も、支払った金額の全額。半年会員も対象</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象となる登録</td><td className={td}>令和8年4月1日から令和9年3月31日までに会員登録または更新し、登録料を支払ったもの</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請の時期</td><td className={td}>ハートマッチにいがたへの会員登録と登録料の支払いを済ませた後に申請します。受付は令和9年3月31日（水）まで、予算に達し次第終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>提出書類</td><td className={td}>交付申請書兼請求書（様式第1号）、会員登録証の写し、登録料の領収書の写し、振込口座が分かる書類の写し、納税証明書（令和8年1月1日以前から燕市に住民登録している方は省略可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請方法</td><td className={td}>地域振興課（市役所3階13番窓口）または申請フォーム。代理申請はできません</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>交付まで</td><td className={td}>申請書の受理から概ね2週間で交付決定、申請書類の提出から約1か月以内に口座へ振込</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市のチラシには「20代・30代は登録料無料」と記載されています。センターの利用規約に掲載されている登録料は、30歳以上の方11,000円（2年間）、半年会員3,000円（初回登録に限る）です。このため、燕市の補助で実際に負担がなくなるのは、主に40歳以上の方の登録料と考えられます。40歳以上の方が2年間の通常登録（11,000円）をする場合、いったん11,000円を支払い、申請後に全額が振り込まれます。お引合せのたびにかかる1人2,100円（茶菓代1,100円・サポーター交通通信費1,000円）は補助の対象に含まれていません。
            </p>
            <p>
              上越市は同じ登録料の2分の1を「登録前の申請」で助成しており、燕市は「全額」を「登録・支払い後の申請」で補助する点が異なります。ハートマッチにいがたの登録条件や活動のルールは、当サイトの<Link href="/knowledge/niigata/" className="text-[#A08447] underline">新潟市の婚活（ハートマッチにいがた）</Link>と<Link href="/knowledge/joetsu/" className="text-[#A08447] underline">上越市の結婚相談所と婚活支援</Link>で整理しています。会員同士の成婚は県全体で296組（592名・2026年11月29日現在）と表示されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HOJO_URL} {...ext}>燕市「新潟県婚活マッチングシステム「ハートマッチにいがた」の登録料を補助します」</a>・<a href={HOJO_FLYER_PDF} {...ext}>同 令和8年度チラシ（PDF）</a>・<a href={HOJO_QA_PDF} {...ext}>同 令和8年度Q&A（PDF）</a>・<a href={MSC_TERMS_URL} {...ext}>にいがた出会いサポートセンター「利用規約」</a>・<a href={MSC_TOP_URL} {...ext}>同 トップページ</a>（いずれも2026年11月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">恋愛相談会「ラフに恋バナ」とハートマッチにいがた臨時窓口</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              燕市は令和7年度から、結婚を希望する方を対象とした恋愛相談会「ラフに恋バナ」を、ハートマッチにいがたの臨時窓口に合わせて年3回開いています。市の結婚支援ボランティア「燕結び隊」が、婚活支援情報の提供などの相談に応じます。令和8年度の日程は次のとおりです（2026年9月14日更新の市公式ページより）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日程</td><td className={td}>第1回 2026年6月6日（土）・第2回 2026年10月4日（日）は終了。<strong>第3回 令和9年（2027年）2月13日（土）</strong>午前10時30分〜午後2時30分</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>燕市中央公民館 3階 小ホール（第2・3回）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象・定員</td><td className={td}>結婚を希望する男女。10時30分・11時30分・12時30分・13時30分の各時間帯2人（1人30分程度）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費・持ち物</td><td className={td}>無料。本人確認書類</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込方法</td><td className={td}>市の申込フォーム（3回とも同じフォーム）。第3回の締切日は、2026年11月30日時点で市のページに記載がありませんでした（第2回は開催3日前の10月1日締切でした）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ハートマッチにいがた臨時窓口</td><td className={td}>同日・同会場で午前10時30分〜午後4時。会員登録や、お引合せのお相手の写真等の閲覧ができます</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              燕結び隊は、市の「世話焼き活動研修会」（令和7年度は2025年9月20日に燕市役所で開催）を受講した方が活動する結婚支援ボランティアです。市のページでは、活動例として、婚活イベントの情報提供、結婚希望者同士のお引き合わせ（1対1のお見合い形式や少人数婚活イベント等）、ハートマッチにいがた等のプロフィールの書き方の助言、結婚に関する相談が挙げられています。燕結び隊に個別のお引き合わせを依頼する方法は、市の公式ページでは確認できませんでした（2026年11月30日時点）。
            </p>
            <p>
              このほか、燕市は令和8年度に、結婚・恋愛を希望する方などを対象とした講座「ドキラボ」を全3回の予定で開催しました（男性向け出会い力アップ講座、未来のマネー講座。女性向け講座は参加者が所定数に達せず中止）。2026年11月17日の更新で、令和8年度の講座は終了と案内されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KOIBANA_URL} {...ext}>燕市「出会いを求めるあなたへ。ラフに恋バナ（恋愛相談会）を開催します」</a>・<a href={SEWAYAKI_URL} {...ext}>燕市「燕市で結婚サポートしたい人を募集します！【燕市世話焼き活動研修会】」</a>・<a href={DOKILABO_URL} {...ext}>燕市「ドキラボ」</a>（いずれも2026年11月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚応援団「燕縁の会」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              燕市のプロジェクトのページでは、結婚を希望する方のサポートを行う団体として、結婚応援団「燕縁の会」が案内されています。燕縁の会は2015年1月に設立され、世話人による個別紹介・お見合い（少人数の合コンを含む）と、男女各10名ほどの婚活パーティー（年4回ほど）を行っています。公式サイトに掲載されている費用は次のとおりです（2026年11月30日確認）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>男性</th><th className={th}>女性</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>年会費（1年間有効）</td><td className={td}>1,000円</td><td className={td}>無料</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>お見合い（会員登録が必要）</td><td className={td}>2,000円</td><td className={td}>500円</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>婚活パーティー（会員登録なしでも参加可）</td><td className={td} colSpan={2}>開催ごとに案内</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              公式サイトのイベントスケジュールには、2026年12月13日（日）に燕市役所4階スカイラウンジで開催するイベント「数秘＆パーソナルカラー診断で印象アップ体験」が掲載されています。対象はおおよそ32〜42歳の独身男女、定員は男女各10名（応募多数の場合は抽選）、参加費は男性3,500円・女性1,900円、<strong>申込期限は2026年12月1日（火）午後6時</strong>です。同じページ内で開催時刻の記載が「14:00〜16:00」と「17:15受付開始」の2通りになっているため、参加を検討される方は燕縁の会に直接ご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENISHI_URL} {...ext}>結婚応援団 燕縁の会 公式サイト</a>・<a href={ENISHI_EVENT_URL} {...ext}>同「イベントスケジュール」</a>・<a href={PROJECT_URL} {...ext}>燕市「つばコンdeハッピー∞(無限大)プロジェクト」</a>（いずれも2026年11月30日確認）。燕縁の会は市が運営する団体ではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">燕市の婚姻件数と年代別未婚率</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              新潟県統計年鑑に掲載されている燕市の婚姻件数と婚姻率（人口千対）は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>燕市 婚姻件数</th><th className={th}>燕市 婚姻率</th><th className={th}>新潟県 婚姻件数</th><th className={th}>新潟県 婚姻率</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.year} className="border-t border-[#E5DCCF]"><td className={td}>{m.year}</td><td className={td}>{m.city}件</td><td className={td}>{m.cityRate}</td><td className={td}>{m.pref.toLocaleString()}件</td><td className={td}>{m.prefRate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              燕市の婚姻件数は令和4年の{firstM.city}件から令和5年に{marriages[1].city}件へ減り、令和6年は{lastM.city}件に増えました。令和6年の婚姻率は{lastM.cityRate}で、新潟県の{lastM.prefRate}を上回っています。単年の件数は増減するため、傾向は複数年でご確認ください。
            </p>
            <p>
              令和2年国勢調査から、燕市・新潟県・全国の年代別の未婚率を当サイトで算出した結果は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>燕市 男性</th><th className={th}>燕市 女性</th><th className={th}>新潟県 男性</th><th className={th}>新潟県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.tM}</td><td className={td}>{c.tF}</td><td className={td}>{c.nM}</td><td className={td}>{c.nF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として算出しました。燕市の男性の未婚率は35〜39歳で39.0%と、新潟県（37.1%）・全国（34.5%）を上回っています。女性は新潟県・全国とおおむね同じ水準です。25〜39歳の燕市の未婚者数は、男性{sumM.toLocaleString()}人・女性{sumF.toLocaleString()}人で、男性が女性の約{ratio}倍です。国勢調査は常住地による集計で、市外に通勤・通学している方も含みます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={NENKAN_2025_URL} {...ext}>新潟県「第136回 新潟県統計年鑑 2025」第2章 人口・世帯</a>・<a href={NENKAN_2024_URL} {...ext}>「第135回 新潟県統計年鑑 2024」第2章</a>・<a href={NENKAN_2023_URL} {...ext}>「第134回 新潟県統計年鑑 2023」第2章</a>（表2-19「市町村別出生，死亡，婚姻及び離婚数」、資料 厚生労働省「人口動態統計」）・<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（いずれも2026年11月30日確認）。未婚率・人数の合計・倍率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">燕市結婚新生活支援金</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              燕市は、結婚に伴う新生活を支援するため、新婚世帯の住宅の取得・賃借・リフォーム・引越の費用を補助しています。令和8年度の内容は次のとおりです（2026年7月1日更新の市公式ページより）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象世帯</td><td className={td}>2026年1月1日から2027年3月31日までに婚姻し、夫婦ともに婚姻日の年齢が39歳以下、世帯の令和7年分の合計所得が500万円未満（貸与型奨学金の年間返済額を控除可）、夫婦ともに燕市に住民登録して同居、2年以上燕市に住む意思があることなど</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座等の受講</td><td className={td}>夫婦ともに、ライフデザイン支援講座、プレコンセプションケアに関する講座、医療機関での妊娠・出産に関する相談、共家事・共育て講座のいずれかを交付決定年度内に受講等すること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>婚姻を機に2026年4月1日から2027年3月31日までに支払った住居費（賃借・購入）、リフォーム費用、引越費用（駐車場代・土地購入費・家電購入費などは対象外）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>上限額</td><td className={td}>夫婦ともに29歳以下：60万円／夫婦ともに39歳以下：30万円（千円未満切捨て、住宅手当や他の公的補助は控除）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期限</td><td className={td}>新規申請は令和9年（2027年）3月5日まで。3月5日以降に婚姻予定の方は事前に相談</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請先</td><td className={td}>地域振興課 交流推進係（市役所3階12番窓口）。窓口へ直接提出</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市のページでは、申請前に地域振興課へ一度問い合わせるとスムーズに申請できると案内されており、対象になるかを確かめるセルフチェックフォームも設けられています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>燕市「燕市結婚新生活支援金」</a>（2026年11月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援・地域の団体と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>燕市「つばコン」</td><td className={td}>市の公式ページに記載なし（2026年11月30日時点）</td><td className={td}>イベント形式（1回あたり男女計28〜42名が参加）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>恋愛相談会「ラフに恋バナ」</td><td className={td}>無料</td><td className={td}>相談のみ（同日にハートマッチにいがた臨時窓口）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ハートマッチにいがた（20〜39歳）</td><td className={td}>登録料無料＋お引合せ1回2,100円</td><td className={td}>会員がシステムで検索し、サポーター立会いでお引合せ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ハートマッチにいがた（40歳以上・燕市の補助を利用）</td><td className={td}>2年登録11,000円を全額補助（1人1回）＋お引合せ1回2,100円</td><td className={td}>同上</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>燕縁の会</td><td className={td}>年会費 男性1,000円・女性無料、お見合い 男性2,000円・女性500円</td><td className={td}>世話人による個別紹介・婚活パーティー</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜709,500円（中央値399,200円）</td><td className={td}>各社の規定による（担当者による紹介・助言を行う会社が多い）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用だけを比べると、燕市の公的な支援と地域の団体は、民間の結婚相談所よりも大幅に低く抑えられます。一方で、つばコンは2026年11月30日時点で募集中のイベントがなく、ラフに恋バナとハートマッチにいがたの臨時窓口も年3回の開催です。担当者からお相手の提案を継続して受けたい方や、交際中の相談をしたい方は、民間の結婚相談所も比べて検討するのが目安です。燕市から利用する場合は、自宅から活動できるオンライン型の結婚相談所や、新潟市・長岡市の結婚相談所も選択肢になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援と燕縁の会の費用は、各公式サイトで2026年11月30日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/niigata/" className={pill}>新潟市の婚活（ハートマッチにいがた）</Link>
            <Link href="/knowledge/joetsu/" className={pill}>上越市の結婚相談所と婚活支援</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の流れ</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
            <Link href="/knowledge/aomori/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">青森県の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/shimane/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">島根県の結婚支援（はぴこ・しまコ）</Link>
            <Link href="/knowledge/nakano/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">中野区の結婚相談所</Link>
            <Link href="/knowledge/ichinoseki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">一関市の婚活支援</Link>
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

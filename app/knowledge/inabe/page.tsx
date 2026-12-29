import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-05 確認）。
// ・結婚応援事業の掲載一覧（市主催婚活イベント・みえ結婚支援プロジェクト・みえむすび・出逢いイベント会場募集・結婚新生活支援事業補助金）：いなべ市「結婚応援事業」（ページ番号1005197）
// ・いなべ市主催婚活イベント「古民家カフェで逢いましょう」（令和8年12月5日 11:15〜12:45・北勢のコーヒー屋 MSSN・25歳〜33歳程度の未婚者・男女各8名・抽選・男性は市および近隣市町在住でいなべ市に興味のある方／女性はどなたでも・参加費男女とも2,000円・申込締切11月23日・問い合わせ 株式会社デルタスタジオ（みえ出逢いサポートセンター内））：いなべ市 同イベントページ（令和8年10月21日更新）
// ・出逢いイベント会場募集（市内・飲食可・駐車場・15対15で話し食事ができるスペース・貸切等）：いなべ市「出逢いイベント会場募集」（平成31年1月29日更新）
// ・令和8年度 いなべ市結婚新生活支援事業補助金（婚姻届 令和8年1月1日〜令和9年3月31日・夫婦の所得合算500万円未満（奨学金返納額を除く）・夫婦共に婚姻日40歳未満・市内住居の購入/賃借と住民票・同一趣旨の補助を受けていない・滞納なし・ライフデザイン動画の視聴・上限30万円・対象経費・支払期間 令和8年4月1日〜令和9年3月31日・申請期限 令和9年3月31日必着・予算到達で終了）：いなべ市 同補助金ページ（令和8年4月2日更新）
// ・同 Q&A（年齢は戸籍謄本の婚姻日時点・再婚も対象・実家への転入は引越し費用があれば対象・対象外費用の例・2回目以降の引越は対象外）：いなべ市「令和8年度いなべ市結婚新生活支援事業 Q＆A」（PDF）
// ・いなべ市オリジナル婚姻届・オリジナル婚姻届受理証明書（市民課）：いなべ市 同ページ（令和4年2月17日更新）
// ・みえむすびの概要（18歳以上の独身・県内在住/在勤/在学またはゆかり・登録やシステム利用は無料・顔合わせ同席は1回1,000円）：いなべ市「AIマッチングシステム『みえむすび』」（令和7年12月1日更新）。詳細は当サイト /knowledge/mie/
// ・みえむすび1周年記念イベント（令和9年2月14日・なばなの里 長島ビール園・県内在住/在勤の20〜39歳・最大200名程度・参加費2,000円・申込締切令和9年1月17日・主催 三重県、みえ出逢いサポートセンター）：いなべ市 同イベントページ（令和8年12月4日更新）
// ・みえ結婚支援プロジェクト（県が市町と共に北勢・中勢・南勢でプロジェクトチーム）・Candle Time Matching（11月21日・亀山市・30〜39歳程度・参加費無料）：いなべ市 同イベントページ（令和8年10月15日更新）
// ・出会い・結婚支援窓口＝健康こども部こども政策課 0594-86-7821：みえ出逢いサポートセンター「市町の取り組み いなべ市」
// ・2019〜2025年の婚姻件数・出生数（いなべ市・三重県）、2025年の婚姻・離婚件数（桑名市・いなべ市・東員町）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（24三重県）（e-Stat・各年）。減少率等は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（いなべ市・三重県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.inabe.mie.jp";
const OUEN_URL = `${CITY}/kurashi/sodan/1005197/index.html`;
const EVENT_URL = `${CITY}/kurashi/sodan/1005197/1013413.html`;
const VENUE_URL = `${CITY}/kurashi/sodan/1005197/1005231.html`;
const SHINSEIKATSU_URL = `${CITY}/kurashi/sodan/1005197/1000852.html`;
const SHINSEIKATSU_QA_URL = `${CITY}/_res/projects/default_project/_page_/001/000/852/r8qa.pdf`;
const MIEMUSUBI_CITY_URL = `${CITY}/kurashi/sodan/1005197/1013566.html`;
const FES_URL = `${CITY}/kurashi/sodan/1005197/1013396.html`;
const CANDLE_URL = `${CITY}/kurashi/sodan/1005197/1013216.html`;
const KONIN_URL = `${CITY}/kurashi/koseki/koseki/1010276.html`;
const DEAI_INABE_URL = "https://deai-mie.jp/cityiniti/inabe/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503616";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981480";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（24三重県）から転記（各年・件数）
const trend = [
  { year: 2019, inabe: 165, inabeBirth: 275, mie: 7743 },
  { year: 2020, inabe: 151, inabeBirth: 285, mie: 6855 },
  { year: 2021, inabe: 161, inabeBirth: 285, mie: 6474 },
  { year: 2022, inabe: 138, inabeBirth: 294, mie: 6443 },
  { year: 2023, inabe: 121, inabeBirth: 243, mie: 6039 },
  { year: 2024, inabe: 132, inabeBirth: 247, mie: 6095 },
  { year: 2025, inabe: 123, inabeBirth: 244, mie: 5906 },
];

// 同 2025年 近隣の市町（件数）
const neighbors = [
  { area: "桑名市", marriage: 499, divorce: 156 },
  { area: "いなべ市", marriage: 123, divorce: 60 },
  { area: "東員町", marriage: 65, divorce: 17 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", iM: "76.2%", iF: "59.9%", mM: "73.2%", mF: "59.5%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", iM: "52.1%", iF: "31.1%", mM: "47.1%", mF: "31.1%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", iM: "41.0%", iF: "18.9%", mM: "33.9%", mF: "20.8%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", iM: "32.6%", iF: "14.2%", mM: "27.9%", mF: "16.7%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", iM: "27.6%", iF: "11.9%", mM: "25.0%", mF: "14.3%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 いなべ市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [947, 697, 570];
const unmarriedFemale = [603, 321, 218];

export const metadata: Metadata = {
  title: "いなべ市で婚活する方へ｜市主催の婚活イベント・新婚補助最大30万円・婚姻件数123件（2025年）",
  description:
    "いなべ市は市主催の婚活イベントを行い、令和8年度は夫婦ともに40歳未満・所得合計500万円未満の新婚世帯に最大30万円を補助しています。2019〜2025年の婚姻件数と未婚率、県のみえむすび、民間の結婚相談所との費用の違いを公式情報で整理しています。",
  alternates: { canonical: "/knowledge/inabe/" },
};

const faqs = [
  {
    q: "いなべ市は婚活イベントを行っていますか？",
    a: "はい。いなべ市の「結婚応援事業」のページに、市主催の婚活イベント「古民家カフェで逢いましょう」（2026年12月5日開催、市内北勢町阿下喜のカフェを貸し切り）が掲載されています。対象は25歳〜33歳程度の未婚者で、定員は男女各8名、参加費は男女ともに2,000円です。男性は「いなべ市および近隣市町に在住で、いなべ市に興味のある方」、女性は在住地を問わず参加できる条件でした。申込みは2026年11月23日で終了しています（2026年12月5日確認）。次回の予定は、同日時点では掲載されていません。",
  },
  {
    q: "いなべ市の結婚新生活支援事業補助金はいくらですか？",
    a: "令和8年度は1夫婦あたり30万円が上限です。令和8年1月1日から令和9年3月31日までに婚姻届が受理されていること、夫婦の所得の合算が500万円未満であること（奨学金の返納額を除く）、夫婦ともに婚姻日の年齢が40歳未満であること、市が指定するライフデザインに関する動画を申請時に視聴していることなどが条件です。対象は住居費・リフォーム費用・引越し費用で、申請期限は令和9年3月31日（必着）ですが、予算額に達した時点で受付を終了します。",
  },
  {
    q: "再婚でも結婚新生活支援事業補助金の対象になりますか？",
    a: "市のQ&Aでは、再婚した夫婦も対象になるとされています。ただし、夫婦のいずれかまたは両方が、過去にこの補助と同じ趣旨の補助金を受けたことがある場合は対象外です（他の自治体での受給を含みます）。",
  },
  {
    q: "いなべ市から県の「みえむすび」は利用できますか？",
    a: "利用できます。いなべ市のページでも、三重県のAIマッチングシステム「みえむすび」が案内されています。18歳以上の独身で、三重県に在住・在勤・在学している方、または三重県にゆかりのある方が対象で、登録やシステム利用の費用はかかりません。顔合わせに地域サポーターの同席を希望する場合は1回1,000円です。詳しくは当サイトの三重県のページで整理しています。",
  },
  {
    q: "いなべ市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、いなべ市の婚姻件数は2025年が123件で、2019年の165件から約25.5%減っています（当サイト算出）。同じ期間の三重県全体の減少率は約23.7%です。2024年は132件と前年より増えており、年ごとの増減もあるため、傾向は目安としてご覧ください。",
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
  headline: "いなべ市で婚活する方へ：市主催の婚活イベント、結婚新生活支援事業補助金（最大30万円）、婚姻件数と未婚率、県のみえむすびと民間の結婚相談所との比較",
  description:
    "いなべ市の結婚応援事業（市主催の婚活イベント・県と連携した出逢いイベント）、令和8年度結婚新生活支援事業補助金の要件、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、県のみえむすび、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-05",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/inabe/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "いなべ市の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/inabe/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeInabe() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const inabeDrop = (((first.inabe - last.inabe) / first.inabe) * 100).toFixed(1);
  const mieDrop = (((first.mie - last.mie) / first.mie) * 100).toFixed(1);
  const perMonth = (last.inabe / 12).toFixed(1);
  const share = ((last.inabe / last.mie) * 100).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "いなべ市の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          いなべ市で婚活する方へ：市主催の婚活イベント、結婚新生活支援事業補助金（最大30万円）、婚姻件数と未婚率、県のみえむすびと民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月29日（終了した催しの表記を更新。次回の掲載がないことをいなべ市公式サイトで確認）。前回更新: 2026年12月5日（いなべ市の結婚応援事業の各ページと補助金のQ&A、みえ出逢いサポートセンターの市町紹介ページは、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から転記・算出）</p>

        <CenterStopNotice center="mie" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />いなべ市は、市主催の婚活イベントと、新婚世帯への最大30万円の補助を行っています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚支援の窓口は<strong>健康こども部 こども政策課（電話 0594-86-7821）</strong>です。市の「結婚応援事業」のページには、市主催の婚活イベントのほか、県の「みえ結婚支援プロジェクト」や「みえむすび」のイベントが掲載されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市主催の<strong>「古民家カフェで逢いましょう」</strong>は2026年12月5日の開催分が終了しました（25歳〜33歳程度・男女各8名・参加費2,000円）。次回の予定は、2026年12月29日時点で市の結婚応援事業のページに掲載されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和8年度の<strong>結婚新生活支援事業補助金は1夫婦30万円が上限</strong>です。夫婦ともに婚姻日の年齢が40歳未満で、所得の合算が500万円未満であることなどが条件です（申請期限は令和9年3月31日必着。予算に達した時点で終了）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>いなべ市の婚姻件数は2025年が<strong>{last.inabe}件</strong>で、2019年の{first.inabe}件から<strong>約{inabeDrop}%減少</strong>しました（三重県全体は約{mieDrop}%減・当サイト算出）。30〜34歳男性の未婚率は52.1%で、県（47.1%）より高い水準です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の<Link href="/knowledge/mie/" className="underline">マッチングシステム「みえむすび」</Link>は登録無料で利用できます。担当者による紹介や交際中の助言を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">いなべ市の結婚支援の全体像</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              いなべ市は「結婚応援事業」として、出会いの場の提供と結婚後の新生活の支援を行っています。みえ出逢いサポートセンターの市町紹介ページでは、市の取り組みとして「結婚へつながる出会いの場の提供や、セミナー、相談会等」が挙げられ、出会い・結婚支援の窓口は健康こども部 こども政策課とされています。市のページに掲載されている内容を当サイトが2026年12月5日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>事業</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市主催の婚活イベント</td><td className={td}>2026年度は「古民家カフェで逢いましょう」（12月5日・市内の古民家リノベカフェを貸し切り）を掲載。運営・問い合わせ先は株式会社デルタスタジオ（みえ出逢いサポートセンター内）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>県・県センターのイベントの案内</td><td className={td}>三重県が市町と共に北勢・中勢・南勢の3地域で取り組む「みえ結婚支援プロジェクト」のイベントや、「みえむすび」1周年記念イベントを市のページでも案内</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>みえむすびの案内</td><td className={td}>三重県のAIマッチングシステム「みえむすび」（登録・利用無料）の概要と登録の流れを掲載</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>出逢いイベント会場募集</td><td className={td}>市内でイベントを開ける飲食店などを募集（15対15の人数で話し、食事ができる広さ、駐車場の確保、貸切または一般客と別室にできることなど）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚後の支援</td><td className={td}>結婚新生活支援事業補助金（上限30万円）、オリジナル婚姻届・オリジナル婚姻届受理証明書（市民課）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              当サイトが確認した範囲では、市独自の1対1のお見合い紹介（会員登録制）、結婚祝い金、県のセンターへの登録料補助は、市のページに掲載がありませんでした。みえむすびは登録料がかからないため、登録料補助の対象になる費用もありません。最新の取り組みは、こども政策課にご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={OUEN_URL} {...ext}>いなべ市「結婚応援事業」</a>・<a href={VENUE_URL} {...ext}>「出逢いイベント会場募集」（平成31年1月29日更新）</a>・<a href={KONIN_URL} {...ext}>「いなべ市オリジナル婚姻届・オリジナル受理証明書」（令和4年2月17日更新）</a>・<a href={DEAI_INABE_URL} {...ext}>みえ出逢いサポートセンター「市町の取り組み いなべ市」</a>（いずれも2026年12月5日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">いなべ市主催の婚活イベントと、市が案内する県のイベント</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              市の「結婚応援事業」のページに掲載されているイベントは次のとおりです（2026年12月5日時点）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>イベント</th><th className={th}>日程・会場</th><th className={th}>対象・定員</th><th className={th}>参加費・申込み</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>いなべ市主催「古民家カフェで逢いましょう」</td><td className={td}>2026年12月5日（土）11時15分〜12時45分／北勢のコーヒー屋 MSSN（いなべ市北勢町阿下喜）。終了</td><td className={td}>25歳〜33歳程度の未婚者・男女各8名（応募多数は抽選）</td><td className={td}>男女ともに2,000円／申込みは11月23日で終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>みえむすび1周年記念イベント「大規模交流FESinなばなの里」</td><td className={td}>2027年2月14日（日）13時45分〜17時40分頃／なばなの里 長島ビール園（桑名市）</td><td className={td}>三重県に在住・在勤の20〜39歳の独身の方・最大200名程度（応募多数は抽選）</td><td className={td}>2,000円（なばなの里入村とベゴニアガーデン入館付きチケット込み）／締切 2027年1月17日</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>みえ結婚支援プロジェクト「Candle Time Matching」</td><td className={td}>2026年11月21日（土）／関宿 旧落合家（亀山市）</td><td className={td}>30〜39歳程度の独身の方で、北勢エリアを中心とした三重県に在住・在勤またはこの地域での出逢いに興味のある方・最大20名程度</td><td className={td}>無料／開催済み（申込みは11月15日で終了）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市主催のイベントでは、参加者全員と話せる時間を設けたうえでマッチングを行うこと、問い合わせ窓口と当日の運営は女性スタッフが中心であることが案内されています。男性の参加条件は「いなべ市および近隣市町に在住で、いなべ市に興味のある方」、女性は「どなたでも」とされています。参加決定後のキャンセルにはキャンセル料がかかる場合があります。市主催イベントの開催回数や過去のカップル成立数は、市のページに掲載がなく確認できませんでした。
            </p>
            <p>
              みえむすび1周年記念イベントは三重県とみえ出逢いサポートセンターの主催で、インターネットに接続できるスマートフォンの持参が必要です（会場にWi-Fiはありません）。県のイベントは市外の会場で開かれることが多いため、日程と会場をあわせてご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：いなべ市「【申込期限11/23】いなべ市主催婚活イベント『古民家カフェで逢いましょう』」（令和8年10月21日更新・現在は公開終了）・<a href={FES_URL} {...ext}>「【申込〆切1/17】みえむすび1周年記念イベント『花咲く出会いがここからはじまる！ 大規模交流FESinなばなの里』」（令和8年12月4日更新）</a>・<a href={CANDLE_URL} {...ext}>「【申込〆切11/15】みえ結婚支援プロジェクト『特別な出会いのひととき Candle Time Matching』」（令和8年10月15日更新）</a>（いずれも2026年12月5日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">令和8年度 いなべ市結婚新生活支援事業補助金（上限30万円）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（令和8年度）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助額</td><td className={td}>1夫婦あたり30万円が上限</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚姻届</td><td className={td}>令和8年1月1日から令和9年3月31日までに提出し、受理されていること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>年齢</td><td className={td}>夫婦ともに婚姻日の年齢が40歳未満（戸籍謄本に記載の婚姻日時点の満年齢）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所得</td><td className={td}>令和7年中（確認できない場合は令和6年中）の夫婦の所得の合算が500万円未満（その年に奨学金の返納がある場合は返納額を除く）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>住居</td><td className={td}>結婚を機に市内の住居を新たに購入・賃借し、夫婦の住民票上の住所になっていること</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>その他の条件</td><td className={td}>過去に同じ趣旨の補助を受けていない（他の自治体を含む）／市税・国民健康保険税・水道料金などの滞納がない／申請時に市が指定するライフデザインに関する動画を視聴している</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>令和8年4月1日から令和9年3月31日までに支払った住居費（住宅取得費、賃料・礼金・敷金・共益費・仲介手数料）、リフォーム費用、引越業者・運送業者への引越し費用</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期限</td><td className={td}>令和9年3月31日（水）必着。期限内でも予算額に達した時点で受付終了</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              勤務先から住宅手当が出ている場合や、他の公的制度で家賃補助を受けている場合は、その分を除いて計算します。倉庫・車庫・外構の工事費、家電の購入費、家族や知人に手伝ってもらった引越しの謝礼は対象外です。市のQ&Aでは、クリーニング代、土地の購入費、保険料、駐車場代、光熱水費なども対象外とされ、2回目以降の引越しの費用も対象になりません。
            </p>
            <p>
              Q&Aによると、再婚の夫婦も対象です。夫の実家に転入した場合も、引越し費用があれば対象になります。申請には補助金交付申請書、婚姻届受理証明書または婚姻後の戸籍謄本、夫婦2人分の所得証明書（令和8年1月1日にいなべ市に住所があった場合は不要）などが必要で、賃貸の場合は住宅手当の有無にかかわらず住宅手当支給証明書を提出します。必要書類は条件によって異なるため、市のQ&Aで確認するか、こども政策課にお問い合わせください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEIKATSU_URL} {...ext}>いなべ市「令和8年度 いなべ市結婚新生活支援事業補助金」（令和8年4月2日更新）</a>・<a href={SHINSEIKATSU_QA_URL} {...ext}>「令和8年度いなべ市結婚新生活支援事業 Q＆A」（PDF）</a>（いずれも2026年12月5日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">いなべ市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）の市区町村別の表から、いなべ市と三重県の婚姻件数、いなべ市の出生数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>いなべ市 婚姻件数</th><th className={th}>いなべ市 出生数</th><th className={th}>三重県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.inabe}件</td><td className={td}>{t.inabeBirth}人</td><td className={td}>{t.mie.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              いなべ市の婚姻件数は2019年の{first.inabe}件から2025年の{last.inabe}件へ、約{inabeDrop}%減りました。同じ期間の三重県全体の減少率は約{mieDrop}%で、いなべ市の減り方は県全体よりやや大きくなっています（いずれも当サイト算出）。2025年の{last.inabe}件は1か月あたり約{perMonth}件で、三重県全体の約{share}%にあたります。2021年と2024年は前年より増えており、年ごとの増減があるため、減少の理由をこの統計から断定することはできません。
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
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（24三重県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月5日確認）。減少率・1か月あたりの件数・県内の割合は当サイトが算出したものです。人口千人当たりの婚姻率は掲載していません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">いなべ市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>いなべ市 男性</th><th className={th}>いなべ市 女性</th><th className={th}>三重県 男性</th><th className={th}>三重県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.iM}</td><td className={td}>{c.iF}</td><td className={td}>{c.mM}</td><td className={td}>{c.mF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。いなべ市の男性は25〜49歳のすべての年代で三重県・全国より未婚率が高く、30〜34歳で52.1%（三重県47.1%・全国47.4%）、35〜39歳で41.0%（同33.9%・34.5%）です。一方、女性は30歳以上で三重県と同じかそれより低い水準です（30〜34歳31.1%、35〜39歳18.9%）。
            </p>
            <p>
              いなべ市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。同じ年代の人口そのものも男性が多くなっています（25〜29歳で男性1,335人・女性1,028人）。とくに男性は市内だけでお相手を探すと選択肢が限られやすいため、市のイベントに加えて、県全体の会員から探せるみえむすびや県主催のイベント、オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月5日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>いなべ市主催の婚活イベント</td><td className={td}>2026年12月5日の回は男女ともに2,000円</td><td className={td}>イベント当日に参加者全員と話し、マッチングを行う</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>三重県「みえむすび」</td><td className={td}>登録・システム利用は無料（地域サポーターの顔合わせ同席は1回1,000円）</td><td className={td}>スマートフォンなどで会員を検索・申込み、AIによる紹介機能もあり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、まず市のイベントとみえむすびを利用する方法があります。みえむすびの登録要件、必要書類、申込み数の上限は、当サイトの<Link href="/knowledge/mie/" className="text-[#A08447] underline">三重県の結婚支援（みえむすび）</Link>で整理しています。担当者との定期的な面談や交際中の助言を重視する場合は、<Link href="/compare/" className="text-[#A08447] underline">結婚相談所の料金比較</Link>や<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">結婚相談所の選び方</Link>を参考に、民間の結婚相談所と比べて検討するのが目安です。近隣の四日市市の取り組みは<Link href="/knowledge/yokkaichi/" className="text-[#A08447] underline">四日市市の婚活支援</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、いなべ市の婚活イベントのページ（現在は公開終了）・<a href={MIEMUSUBI_CITY_URL} {...ext}>いなべ市「AIマッチングシステム『みえむすび』」（令和7年12月1日更新）</a>で2026年12月5日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/mie/" className={pill}>三重県の結婚支援（みえむすび）</Link>
            <Link href="/knowledge/yokkaichi/" className={pill}>四日市市の婚活支援</Link>
            <Link href="/knowledge/kuwana/" className={pill}>桑名市の婚活イベントと新婚補助</Link>
            <Link href="/area/nagoya/" className={pill}>名古屋の結婚相談所</Link>
            <Link href="/knowledge/ogaki/" className={pill}>大垣市の婚活支援</Link>
            <Link href="/knowledge/shiga/" className={pill}>滋賀県の結婚支援</Link>
            <Link href="/knowledge/saikon/" className={pill}>再婚の婚活</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
            <Link href="/compare/online/" className={pill}>オンライン型の結婚相談所</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/kurobe/" className={pill}>黒部市の婚活支援</Link>
            <Link href="/knowledge/shiso/" className={pill}>宍粟市の婚活支援</Link>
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

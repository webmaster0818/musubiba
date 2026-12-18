import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 婚活と男性の体型（太っている）について、公的統計と結婚相談所・連盟の公式ページを 2026-12-19 に当サイトが直接取得して確認したもの。
// 推測で埋めた値はない。計算した値は計算式を併記。
//
// 【統計1】厚生労働省「令和6年 国民健康・栄養調査」第2部 身体状況調査の結果
//   第17表「BMIの状況 - 年齢階級、肥満度（BMI）別、人数、割合 - 全国補正値、総数・男性・女性、15歳以上〔妊婦除外〕」
//   e-Stat statInfId=000040502150（公開日 2026-09-11。file-download?statInfId=000040502150&fileKind=0 で xlsx を取得）
//   使用した行：男性 20-29歳・30-39歳・40-49歳・50-59歳、（再掲）20-39歳・20歳以上。
//   列：人数（総数）、やせ（18.5未満）％、普通（18.5以上25未満）％、肥満（25以上）％、（再掲）25以上30未満％、（再掲）30以上％。
//   割合は全国補正値（同表 注1）。BMIの判定（同表 注4）：やせ 18.5未満／普通 18.5以上25未満／肥満 25以上。
//
// 【統計2】国立社会保障・人口問題研究所「第17回出生動向基本調査」結果の概要 図表3-3「調査別にみた、結婚相手の条件として重視・考慮する割合」
//   グラフデータ CSV https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure3-3.csv（cp932）
//   使用した行：第17回(2025) 女性 総数1,388。容姿 重視する341（24.6%）・考慮する803、人がら 重視する1,212（87.3%）・考慮する130。
//   「重視＋考慮」＝（重視の度数＋考慮の度数）÷総数×100：容姿 (341+803)/1388=82.4%、人がら (1212+130)/1388=96.7%（当サイトの計算）。
//   対象は「いずれ結婚するつもり」と回答した18～34歳の未婚者。容姿の推移と8項目の比較は /knowledge/youshi-dansei/ に掲載済みのため、本ページは要点のみ。
//
// 【結婚相談所のデータ】IBJ結婚みらい研究所「『痩せ＝モテる』は本当か。データで読み解く、過度なダイエット信仰と女性の成婚率」（2026-06-11 公開）
//   https://www.ibjapan.jp/mirai-lab/seikon-hakusho/738/
//   図「男女別 BMIと成婚率の推移」（画像 2026-10-graph1-3-1.png）の男性の値：BMI18未満 34.3%／18〜20 33.6%／20〜22 38.3%／22〜24 35.6%／24〜26 32.7%／26以上 29.5%。
//   同図の注記「BMI26以上はサンプル数が少ないため参考値として掲載」。
//   データ概要：対象 男性28,090名（成婚9,569・退会18,521）。BMI・体重別の成婚率は体重を登録している会員（男性27,306名）を対象に集計。
//   成婚率＝成婚者数÷（成婚者数＋退会者数）。外成婚を含む。BMIは「身長・体重は会員の登録値を使用」。
//   当サイトの計算：男性全体の成婚率 9,569÷28,090＝34.1%（体重未登録の会員を含む全体の値）。各区分の差＝区分の値−34.1（小数第1位）。
//   体重を登録している男性の割合 27,306÷28,090＝97.2%。
//   身長別の体重の目安＝BMI×身長(m)の2乗（小数第2位を四捨五入）。IBJ の区分の境界値（20・22・24・26 を含むかどうか）は記載がないため、目安として掲載。
//
// 【公式ページ】（いずれも 2026-12-19 確認）
//   IBJ「会員検索システム」https://www.ibjapan.com/reason/method/system/ 主な検索条件（会員の属性）に「身長」「体重」。
//   IBJ「プロフィール・写真撮影のコツ」https://www.ibjapan.com/success/profile お見合い写真の撮影時のポイント「清潔感」。
//   IBJ「男性が初めてのお見合いで好印象を与えるポイントと注意すべきこと」https://www.ibjapan.com/marriage/p_4882/（投稿日 2019/01/09）。
//   パートナーエージェント「会員特典メニュー」https://www.p-a.jp/option/ パーソナルトレーニング・ダイエットプログラムの提携特典の掲載。
//   リングベル「よくある質問」https://ringbell-marriage.com/faq 〈プロフィールにはどのような項目がありますか？〉「すべてが必須入力ではありません」基本情報に身長・体重。
//   オーネット「自分磨きサービス」https://onet.co.jp/service/entry/option/ 自分磨き パーソナルレッスン 55,000円・オンライン 33,000円（税込）の内容。
//
// 【書き分け】身長は /knowledge/shincho/、容姿全般と写真・身だしなみは /knowledge/youshi-dansei/ と /knowledge/omiai-shashin-dansei/。
//   本ページは体型（BMI・体重）に絞る。

const CHECKED = "2026年12月19日";
const ES_T17 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040502150";
const IBJ_BMI = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/738/";
const IBJ_SEARCH = "https://www.ibjapan.com/reason/method/system/";
const IBJ_PROFILE = "https://www.ibjapan.com/success/profile";
const IBJ_MALE = "https://www.ibjapan.com/marriage/p_4882/";
const PA_OPTION = "https://www.p-a.jp/option/";
const ONET_OPTION = "https://onet.co.jp/service/entry/option/";
const RINGBELL_FAQ = "https://ringbell-marriage.com/faq";
const IPSS_PDF ="https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const IPSS_CSV = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure3-3.csv";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 令和6年 国民健康・栄養調査 第17表（男性・全国補正値）
const nhns = [
  { age: "20〜29歳", n: 355, yase: "11.5", futsu: "67.6", himan: "21.0", b2530: "17.0", b30: "3.9" },
  { age: "30〜39歳", n: 528, yase: "5.1", futsu: "60.6", himan: "34.3", b2530: "26.6", b30: "7.7" },
  { age: "40〜49歳", n: 821, yase: "2.0", futsu: "62.2", himan: "35.8", b2530: "28.1", b30: "7.7" },
  { age: "50〜59歳", n: 920, yase: "2.0", futsu: "59.6", himan: "38.3", b2530: "31.1", b30: "7.2" },
  { age: "（再掲）20〜39歳", n: 883, yase: "7.8", futsu: "63.5", himan: "28.7", b2530: "22.6", b30: "6.1" },
];

// IBJ結婚みらい研究所の男性のBMI別成婚率と、当サイトが計算した身長別の体重の目安・全体との差
const ibjBmi = [
  { band: "18未満", w170: "52.0kg未満", w175: "55.1kg未満", rate: "34.3", diff: "+0.2" },
  { band: "18〜20", w170: "52.0〜57.8kg", w175: "55.1〜61.3kg", rate: "33.6", diff: "−0.5" },
  { band: "20〜22", w170: "57.8〜63.6kg", w175: "61.3〜67.4kg", rate: "38.3", diff: "+4.2", hl: true },
  { band: "22〜24", w170: "63.6〜69.4kg", w175: "67.4〜73.5kg", rate: "35.6", diff: "+1.5" },
  { band: "24〜26", w170: "69.4〜75.1kg", w175: "73.5〜79.6kg", rate: "32.7", diff: "−1.4" },
  { band: "26以上（参考値）", w170: "75.1kg以上", w175: "79.6kg以上", rate: "29.5", diff: "−4.6" },
];

export const metadata: Metadata = {
  title: "婚活で太っている男性の成婚率｜IBJのBMI別38.3%〜29.5%、30代男性の34.3%がBMI25以上【統計】",
  description:
    "IBJ結婚みらい研究所の公表データでは、男性の成婚率はBMI20〜22で38.3%、24〜26で32.7%、26以上で29.5%（参考値）です。30代男性の34.3%はBMI25以上です（令和6年国民健康・栄養調査）。身長別の体重の目安と相談所での体重の扱いを整理しています。",
  alternates: { canonical: "/knowledge/taikei-dansei/" },
};

const faqs = [
  {
    q: "太っている男性は、結婚相談所で成婚しにくいのですか？",
    a: "IBJ結婚みらい研究所が男性27,306名の活動データを集計した結果では、成婚率はBMI20〜22が38.3%で最も高く、22〜24が35.6%、24〜26が32.7%、26以上が29.5%でした。BMI26以上は、IBJがサンプル数が少ないため参考値としている区分です。男性全体の成婚率（当サイトの計算で34.1%）との差は、24〜26で1.4ポイント、26以上で4.6ポイントです。成婚率には年齢・年収・活動量なども関係しており、このデータは体型が成婚を左右する因果関係を示すものではありません。",
  },
  {
    q: "BMI25以上の男性はどのくらいいますか？",
    a: "厚生労働省の令和6年国民健康・栄養調査では、BMI25以上（同調査の判定で「肥満」）の男性の割合は、20〜29歳で21.0%、30〜39歳で34.3%、40〜49歳で35.8%、50〜59歳で38.3%です。30代・40代の男性では、およそ3人に1人がBMI25以上にあたります。",
  },
  {
    q: "結婚相談所では体重をお相手に見られますか？",
    a: "IBJは公式サイトの「会員検索システム」で、主な検索条件（会員の属性）に身長とともに体重を挙げています。また、IBJ結婚みらい研究所の集計では、対象の男性28,090名のうち27,306名（当サイトの計算で97.2%）が体重を登録していました。体重の登録が必須かどうかは公式サイトで確認できなかったため、入会前の無料相談でご確認ください。",
  },
  {
    q: "痩せている男性のほうが成婚しやすいのですか？",
    a: "IBJの公表データでは、BMI18未満の男性の成婚率は34.3%、18〜20は33.6%で、最も高いBMI20〜22（38.3%）を下回っています。痩せているほど成婚率が高いという結果ではありません。なお、女性についてIBJは、BMI26未満ではどの区分でも成婚率の差は2〜3%程度にとどまると説明しています。",
  },
  {
    q: "女性は結婚相手の体型を重視していますか？",
    a: "第17回出生動向基本調査（2025年）では、結婚の意思がある18〜34歳の未婚女性の82.4%が、結婚相手の「容姿」を重視または考慮すると回答しています。「重視する」に限ると24.6%で、人がら（重視87.3%）を大きく下回ります。ただし設問は「相手の容姿」であり、体型をどの程度想定した回答かは調査からはわかりません。",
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
  headline: "婚活と男性の体型｜BMI別の成婚率と年代別の肥満者の割合、結婚相談所での体重の扱い",
  description:
    "IBJ結婚みらい研究所が公表した男性のBMI別成婚率、令和6年国民健康・栄養調査による年代別のBMI25以上の男性の割合、身長別の体重の目安（当サイトの計算）、結婚相談所での体重の登録・検索と身だしなみの支援を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-19",
  dateModified: "2026-12-19",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/taikei-dansei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "婚活と男性の体型", item: "https://mu-su-bi-ba.com/knowledge/taikei-dansei/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const linkCls = "text-[#A08447] underline";
const fmt = (n: number) => n.toLocaleString("ja-JP");

export default function KnowledgeTaikeiDansei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "婚活と男性の体型" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活と男性の体型｜BMI別の成婚率と年代別の肥満者の割合、結婚相談所での体重の扱い
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月19日（統計は同日に e-Stat と国立社会保障・人口問題研究所の公開データで確認。結婚相談所の情報は同日に各社の公式サイトで確認。体重の目安と差の値は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />IBJの男性の成婚率はBMI20〜22の38.3%が最も高く、24〜26は32.7%です。体型の差はありますが、成婚率を決める要因の一つにとどまります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ結婚みらい研究所の公表データ（男性27,306名）では、成婚率は<strong>BMI20〜22で38.3%</strong>、22〜24で35.6%、<strong>24〜26で32.7%</strong>、26以上で29.5%（参考値）でした。男性全体の34.1%（当サイトの計算）との差は、24〜26で1.4ポイントです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>厚生労働省の令和6年国民健康・栄養調査では、<strong>30〜39歳男性の34.3%</strong>、40〜49歳男性の35.8%がBMI25以上です。婚活の年代でBMI25以上の男性は少数ではありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>身長170cmの場合、BMI24は約69.4kg、BMI26は約75.1kgです（当サイトの計算）。IBJは会員検索の主な条件に体重を含めており、集計対象の男性の97.2%が体重を登録していました。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          本ページでは、婚活で体型、とくに「太っていること」がどの程度影響するのかを、官公庁の統計と結婚相談所の連盟が公表したデータで確認します。体型を評価する言葉は人によって受け止め方が異なるため、本ページでは体重と身長から計算する<strong>BMI</strong>（体重kg÷身長mの2乗）を共通の物差しとして用います。身長については<Link href="/knowledge/shincho/" className={linkCls}>身長と婚活</Link>、顔立ちや身だしなみを含む容姿全般については<Link href="/knowledge/youshi-dansei/" className={linkCls}>結婚相談所と男性の容姿</Link>のページで整理しています。
        </p>

        <section className="mb-12 w-full min-w-0">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">年代別の男性のBMIの状況（令和6年 国民健康・栄養調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国民健康・栄養調査は、厚生労働省が毎年実施している調査で、BMIは調査会場で計測した身長と体重から算出されています。同調査ではBMI18.5未満を「やせ」、18.5以上25未満を「普通」、25以上を「肥満」と判定しています。男性の年代別の割合は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>男性の年齢</th><th className={th}>人数</th><th className={th}>やせ（18.5未満）</th><th className={th}>普通（18.5以上25未満）</th><th className={th}>BMI25以上</th><th className={th}>うち25以上30未満</th><th className={th}>うち30以上</th></tr></thead>
                <tbody>
                  {nhns.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={`${td} font-medium`}>{r.age}</td><td className={td}>{fmt(r.n)}人</td><td className={td}>{r.yase}%</td><td className={td}>{r.futsu}%</td><td className={`${td} bg-[#FAF7F2] font-medium`}>{r.himan}%</td><td className={td}>{r.b2530}%</td><td className={td}>{r.b30}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              BMI25以上の男性は、20代では21.0%ですが、30代で34.3%、40代で35.8%と、年代が上がるにつれて多くなります。30代・40代では、およそ3人に1人がBMI25以上です。その大半は25以上30未満の範囲で、BMI30以上は30代・40代とも7.7%でした。
            </p>
            <p>
              結婚相談所で活動する男性も、この年代が中心です。婚活の場でBMI25以上の男性は特別な存在ではなく、体型だけを理由に活動をためらう必要はないと当サイトでは考えています。ただし、本調査は全国の男性を対象としたもので、結婚相談所の会員の体型の分布を示すものではありません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：厚生労働省「令和6年 国民健康・栄養調査」<a href={ES_T17} {...ext}>第17表 BMIの状況（年齢階級、肥満度（BMI）別、人数、割合 - 全国補正値、総数・男性・女性、15歳以上〔妊婦除外〕）</a>（政府統計の総合窓口 e-Stat、{CHECKED}確認）。割合は全国補正値で、単純な人数比とは異なります。20〜39歳は同表の（再掲）欄の値です。</p>
          </div>
        </section>

        <section className="mb-12 w-full min-w-0">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">男性のBMI別の成婚率と身長別の体重の目安</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJ結婚みらい研究所は2026年6月、成婚退会者と退会者の活動データをもとに、男女別のBMIと成婚率の関係を公表しました。男性は、体重を登録している27,306名が集計の対象です。成婚率は「成婚者数÷（成婚者数＋退会者数）」で、結婚相談所以外で知り合った方との成婚退会も含みます。
            </p>
            <p>
              下の表は、IBJが公表した成婚率に、当サイトが計算した身長170cm・175cmでの体重の範囲と、男性全体の成婚率との差を加えたものです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>BMI</th><th className={th}>身長170cmの体重</th><th className={th}>身長175cmの体重</th><th className={th}>成婚率（IBJ）</th><th className={th}>男性全体34.1%との差</th></tr></thead>
                <tbody>
                  {ibjBmi.map((r) => (
                    <tr key={r.band} className={`border-t border-[#E5DCCF]${r.hl ? " bg-[#FAF7F2]" : ""}`}><td className={`${td} font-medium`}>{r.band}</td><td className={td}>{r.w170}</td><td className={td}>{r.w175}</td><td className={td}><strong>{r.rate}%</strong></td><td className={td}>{r.diff}ポイント</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              成婚率が最も高いのはBMI20〜22の38.3%で、そこからBMIが上がるにつれて、22〜24で35.6%、24〜26で32.7%と下がっています。BMI26以上は29.5%ですが、IBJはこの区分をサンプル数が少ないため参考値として掲載しています。一方で、BMI18未満（34.3%）と18〜20（33.6%）も20〜22を下回っており、痩せているほど成婚率が高いという結果ではありません。
            </p>
            <p>
              男性全体の成婚率は、IBJが公表した対象件数（成婚9,569名・退会18,521名）から計算すると34.1%です。BMI24〜26の32.7%は全体を1.4ポイント下回る水準で、体型による差はあるものの、成婚している方も3割を超えています。成婚率には年齢・年収・活動量など多くの要因が関係しており、このデータは体型と成婚の因果関係を示すものではありません。
            </p>
            <p>
              なお、国民健康・栄養調査の「BMI25以上」とIBJの「24〜26」は区切りが異なるため、両者を直接に対応させることはできません。体重の目安は、BMI×身長(m)の2乗で当サイトが計算した値です。IBJの資料には、区分の境界値（20・22・24など）がどちらの区分に含まれるかの記載がないため、目安としてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_BMI} {...ext}>IBJ結婚みらい研究所「『痩せ＝モテる』は本当か。データで読み解く、過度なダイエット信仰と女性の成婚率」（2026年6月11日公開）</a> 図「男女別 BMIと成婚率の推移」・本レポートのデータ概要（{CHECKED}確認）。身長・体重は会員の登録値です。男性全体の成婚率（9,569÷28,090）、全体との差、身長別の体重は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12 w-full min-w-0">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">女性が結婚相手に求める条件と「容姿」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国立社会保障・人口問題研究所の第17回出生動向基本調査（2025年）は、結婚の意思がある18〜34歳の未婚者に、結婚相手を決めるときに各項目をどの程度重視するかをたずねています。女性（1,388人）の回答では、「相手の容姿」を重視または考慮する方は<strong>82.4%</strong>で、このうち「重視する」は<strong>24.6%</strong>でした。同じ女性の「人がら」は重視・考慮が96.7%、重視が87.3%です。
            </p>
            <p>
              容姿は多くの女性が考慮する項目ですが、強く重視される割合は人がらを大きく下回ります。また、設問は「相手の容姿」とだけ示されており、体型・顔立ち・清潔感のどれを想定した回答かは、この調査からはわかりません。容姿を重視する割合の1992年からの推移や、他の項目との比較は<Link href="/knowledge/youshi-dansei/" className={linkCls}>結婚相談所と男性の容姿</Link>のページに掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_PDF} {...ext}>結果の概要</a> 図表3-3「調査別にみた、結婚相手の条件として重視・考慮する割合」、<a href={IPSS_CSV} {...ext}>同 グラフデータ（CSV）</a>（{CHECKED}確認）。「重視する＋考慮する」は度数から当サイトが計算しました（容姿 (341＋803)÷1,388、人がら (1,212＋130)÷1,388）。</p>
          </div>
        </section>

        <section className="mb-12 w-full min-w-0">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所での体重の扱いと身だしなみの支援</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJは公式サイトの「会員検索システム」のページで、主な検索条件（会員の属性）として、年齢・居住地・年収・職業・最終学歴・身長とともに<strong>体重</strong>を挙げています。IBJ結婚みらい研究所の集計でも、対象の男性28,090名のうち27,306名（当サイトの計算で97.2%）が体重を登録していました。IBJに加盟する結婚相談所のリングベルも、よくある質問でプロフィールの基本情報に「身長・体重」があると説明しています。お相手が体重を見て、あるいは体重を条件に検索してお見合いを申し込む仕組みがあることは、活動前に知っておく必要があります。リングベルは「すべてが必須入力ではありません」としていますが、体重が必須の項目かどうかは、IBJ・リングベルとも公式サイトでは確認できませんでした。
            </p>
            <p>
              一方、見た目について各社が公式に案内している内容は、体型そのものよりも身だしなみが中心です。IBJは、お見合い写真の撮影時のポイントとして「清潔感」と「自然な笑顔や表情」を挙げています。また、IBJの男性向けの解説記事（2019年1月投稿）では、お見合いで見られる見た目について「美人やイケメン、スタイルの良さなどではなく、清潔感があるかどうか（つまり雰囲気）です。」と説明しています。
            </p>
            <p>体型に関係する支援として、当サイトが公式ページで確認した内容は次のとおりです。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>パートナーエージェントは、会員特典メニューにパーソナルトレーニングジムやオンラインのダイエットプログラムなど、ボディメイク・ダイエットの提携特典を掲載しています。</li>
              <li>オーネットの「自分磨き パーソナルレッスン」（55,000円、オンラインは33,000円、いずれも税込）は男女とも対象で、内容はパーソナルカラー診断・ファッションのアテンドショッピング・模擬デートでの会話や所作のアドバイスなどです。体重を減らすことを目的としたサービスではありません。</li>
            </ul>
            <p>
              上記をふまえ、当サイトでは、体型が気になる方には、体重を落としてから入会することを前提にするよりも、まず服のサイズが合っているか、写真や当日の身だしなみに清潔感があるかを整えることをおすすめします。体重の管理については、健康面の判断を優先し、必要に応じて医療機関などにご相談ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_SEARCH} {...ext}>IBJ「会員検索システム」</a>、<a href={IBJ_PROFILE} {...ext}>IBJ「プロフィール・写真撮影のコツ」</a>、<a href={IBJ_MALE} {...ext}>IBJ「男性が初めてのお見合いで好印象を与えるポイントと注意すべきこと」</a>、<a href={PA_OPTION} {...ext}>パートナーエージェント「会員特典メニュー」</a>、<a href={ONET_OPTION} {...ext}>オーネット「自分磨きサービス」</a>、<a href={RINGBELL_FAQ} {...ext}>リングベル「よくある質問」</a>（いずれも{CHECKED}確認）。提携特典の内容・割引は変更される場合があります。ご利用前に、公式サイトにて最新情報をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12 w-full min-w-0">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">確認できなかった情報</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>IBJの男性のBMI区分ごとの人数（成婚者数・退会者数）。公表されていないため、各区分の成婚率の誤差の大きさは確認できません。</li>
              <li>BMIと年齢・年収を組み合わせた成婚率。IBJは身長については年収との組み合わせを公表していますが、BMIについては確認できませんでした。</li>
              <li>結婚相談所の会員の体型の分布、お見合いの申込みや検索で体重を条件に指定している会員の割合、お断りの理由に体型が占める割合（連盟・各社とも公表を確認できませんでした）。</li>
              <li>IBJで体重の登録が必須かどうか、登録された体重を確認する仕組みがあるかどうか。IBJ以外の連盟で、プロフィールに体重や体型の項目があるかどうか。</li>
            </ul>
            <p>いずれも{CHECKED}時点で当サイトが確認した範囲です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/shincho/" className={pill}>身長と婚活</Link>
            <Link href="/knowledge/youshi-dansei/" className={pill}>結婚相談所と男性の容姿</Link>
            <Link href="/knowledge/omiai-shashin-dansei/" className={pill}>お見合い写真（男性）の決まりと撮影料金</Link>
            <Link href="/knowledge/ibj-profile/" className={pill}>IBJのプロフィール</Link>
            <Link href="/knowledge/konkatsu-tettai-dansei/" className={pill}>婚活を撤退する男性</Link>
            <Link href="/knowledge/kekkon-fuan-dansei/" className={pill}>結婚に不安がある男性</Link>
            <Link href="/knowledge/omiai-shitsumon/" className={pill}>お見合いの質問</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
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

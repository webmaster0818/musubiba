import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次統計・公式公表値から転記・計算（2026-12-17 に当サイトが直接取得して確認）。
// ■ 総務省「令和4年就業構造基本調査」（2022年10月1日現在・全国）
//   ・全国結果 第40表（e-Stat statInfId=000040077301、xlsx）：女・うち未婚×年齢×従業上の地位・雇用形態×所得（主な仕事からの年間収入・収益）×教育。対象は有業者
//   ・地域結果 第1-1表（statInfId=000040077221、xlsx）全国・女・未婚：人口 25〜29歳2,096,100／30〜34歳1,225,300／35〜39歳966,000（有業者数は第40表と一致）
//   ・年収の四分位：年収階級内で人数が均等に分布すると仮定した線形補間による当サイトの推計。年収不詳（1.4〜1.7%）は除外。
//     有業者の第1四分位／中央値／第3四分位：25〜29歳 217／286／375、30〜34歳 206／285／392、35〜39歳 199／278／402（万円）。正規の中央値 322／344／354、非正規 187／189／184
//   ・年収帯の割合の分母は有業者（不詳を含む）1,848,300／1,063,700／818,200
//   ・働き方の割合の分母は未婚女性の人口。「その他」＝有業者−正規−非正規（自営業主・家族従業者・会社役員など）
//   ・条件の重なり：第40表の雇用形態×所得×教育の人数を、未婚女性の人口で割った（掛け算による推計ではなく実際の集計値）。
//     200〜399万円 1,158,800／563,900／399,300、うち正規 964,800／415,500／277,500、うち大学・大学院卒 570,800／188,100／90,100
//     正規 1,370,600／697,100／499,100、うち大学・大学院卒 848,600／375,600／219,000、うち400万円以上 248,200／171,400／121,600
// ■ 総務省「令和2年国勢調査 就業状態等基本集計」第11-1表（statInfId=000032201216、xlsx）全国・女・未婚
//   学歴の割合＝各学歴÷学歴が判明している卒業者（1,506,794／959,327／742,048）。中学には小学校を含む。専門学校（専門課程）は「短大・高専」に含まれる区分あり（用語の解説 ug_03.pdf）
// ■ 総務省「令和7年国勢調査 人口等基本集計【不詳補完値】」第4-1表（statInfId=000040506664、xlsx）全国・国籍総数・女。各歳を5歳ごとに合算
//   未婚率＝未婚÷（総数−不詳）：68.9%／41.9%／29.7%。独身女性＝未婚＋離別＋死別。離別の割合 56,736÷2,245,739=2.5%、123,491÷1,431,078=8.6%、198,683÷1,183,583=16.8%
// ■ 厚生労働省「令和6年 国民健康・栄養調査」第14表（statInfId=000040502147、xlsx）女性の身長：20〜29歳 158.0cm（SD5.0・468人）、30〜39歳 158.0cm（SD4.4・601人）。全国補正値
// ■ 国立社会保障・人口問題研究所「第17回出生動向基本調査」（2025年）グラフデータCSV（cp932）
//   図表1-2 結婚の意思／図表3-1 ライフコース／図表3-3 結婚相手の条件（男性 総数1,259）／図表3-5 希望子ども数／図表10-6 年収／図表10-12 親との同居
// ■ 結婚相談所：IBJ「数字でIBJチェック！」（2026年9月時点）、IBJ「プロフィール・写真撮影のコツ」（年収は男性のみ必須）、オーネット「会員プロフィール」（2026年1月1日現在。学歴・20〜39歳の割合は「会員全体」＝IBJ会員を含む）、
//   パートナーエージェント「会員プロフィールと活動実績」（2023年9月1日時点）
//   全国値の年齢調整：IBJ女性会員の年齢構成（20代16.5%・30代前半27.9%・30代後半25.7%・40代前半14.8%・40代後半6.5%・50代以上8.6%）で、全国の未婚女性の年齢別の割合を加重平均。
//   20代は25〜29歳、50代以上は50〜54歳の値を使用。大卒以上（令和2年国勢調査）49.7／41.0／33.9／26.9／20.9／18.7% → 35.3%
//   年収400万円以上（就業構造・有業者）17.8／22.8／24.8／28.4／31.0／34.2% → 24.8%。正規に限ると36.4%
// ■ 確認できなかったこと：婚活での「普通の女性」の公的な定義、未婚女性に限った身長の統計、令和7年国勢調査の学歴別集計（未公表）、IBJ の年収未登録者の扱い
// ■ 書き分け：500万円以上は income-female-500、身長は shincho、学歴別未婚率は gakureki、30歳の未婚率は 30sai、男性が望む条件8項目は omiai-shitsumon、活動量は konkatsu-umakuikanai-josei

const CHECKED = "2026年12月17日";
const ESS_T40_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077301";
const ESS_B1_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077221";
const CENSUS20_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032201216";
const CENSUS25_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506664";
const HEIGHT_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040502147";
const IPSS_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const IPSS_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const IBJ_PROFILE_URL = "https://www.ibjapan.com/success/profile";
const ONET_URL = "https://onet.co.jp/service/profile/";
const PA_URL = "https://www.p-a.jp/introduce/data/";

const TITLE = "婚活の「普通の女性」とは｜30代前半の未婚女性は年収中央値285万円・正規雇用56.9%【公的統計】";
const DESCRIPTION =
  "婚活で言われる「普通の女性」を公的統計で確認しました。30〜34歳の未婚女性は、働く人の年収の中央値が推計285万円、正規雇用56.9%、大卒以上41.0%です。年齢別の分布と、条件を重ねたときの該当割合、結婚相談所の会員との違いを掲載しています。";

// 年齢別の早見表（当サイト集計）
const profileRows = [
  { label: "年収の中央値（働く未婚女性・推計）", a: "約286万円", b: "約285万円", c: "約278万円", src: "①" },
  { label: "年収の中央の50%が入る範囲（同）", a: "約217万〜375万円", b: "約206万〜392万円", c: "約199万〜402万円", src: "①" },
  { label: "正規の職員・従業員の割合", a: "65.4%", b: "56.9%", c: "51.7%", src: "①" },
  { label: "大学・大学院卒の割合", a: "49.7%", b: "41.0%", c: "33.9%", src: "②" },
  { label: "女性全体に占める未婚の割合", a: "68.9%", b: "41.9%", c: "29.7%", src: "③" },
  { label: "独身女性のうち離婚経験のある方（離別）", a: "2.5%", b: "8.6%", c: "16.8%", src: "③" },
];

// 就業構造基本調査 第40表（有業の未婚女性に占める割合）
const incomeRows = [
  { label: "200万円未満", a: "18.1%", b: "22.5%", c: "24.7%" },
  { label: "200万〜299万円", a: "35.5%", b: "30.6%", c: "30.1%" },
  { label: "300万〜399万円", a: "27.2%", b: "22.4%", c: "18.7%" },
  { label: "400万〜499万円", a: "12.9%", b: "12.3%", c: "11.6%" },
  { label: "500万円以上", a: "4.9%", b: "10.5%", c: "13.2%" },
];

const workRows = [
  { label: "正規の職員・従業員", a: "65.4%", b: "56.9%", c: "51.7%" },
  { label: "非正規の職員・従業員（パート・派遣・契約社員など）", a: "20.6%", b: "26.1%", c: "27.5%" },
  { label: "自営業・会社役員など", a: "2.2%", b: "3.8%", c: "5.5%" },
  { label: "仕事をしていない方（学生・家事などを含む）", a: "11.8%", b: "13.2%", c: "15.3%" },
];

const eduRows = [
  { label: "中学", a: "2.5%", b: "3.9%", c: "4.7%" },
  { label: "高校", a: "25.0%", b: "30.7%", c: "34.3%" },
  { label: "短大・高専（専門学校の一部を含む）", a: "22.7%", b: "24.3%", c: "27.1%" },
  { label: "大学・大学院", a: "49.7%", b: "41.0%", c: "33.9%" },
];

// 第40表の雇用形態×所得×教育の人数 ÷ 未婚女性の人口（当サイト集計）
const stackRows = [
  { group: "年収が真ん中の帯", label: "年収200万〜399万円", a: "55.3%", b: "46.0%", c: "41.3%" },
  { group: "年収が真ん中の帯", label: "＋正規雇用", a: "46.0%", b: "33.9%", c: "28.7%" },
  { group: "年収が真ん中の帯", label: "＋大学・大学院卒", a: "27.2%", b: "15.4%", c: "9.3%" },
  { group: "年収が高めの帯", label: "正規雇用", a: "65.4%", b: "56.9%", c: "51.7%" },
  { group: "年収が高めの帯", label: "＋大学・大学院卒", a: "40.5%", b: "30.7%", c: "22.7%" },
  { group: "年収が高めの帯", label: "＋年収400万円以上", a: "11.8%", b: "14.0%", c: "12.6%" },
];

// 第17回出生動向基本調査 図表3-3（結婚の意思がある18〜34歳の未婚男性1,259人）
const menRows = [
  { label: "人がら", strong: "78.7%", both: "94.8%" },
  { label: "仕事への理解と協力", strong: "40.0%", both: "86.5%" },
  { label: "家事・育児の能力や姿勢", strong: "35.3%", both: "88.6%" },
  { label: "共通の趣味", strong: "27.4%", both: "75.5%" },
  { label: "経済力", strong: "6.9%", both: "55.6%" },
  { label: "職業", strong: "5.8%", both: "48.5%" },
  { label: "学歴", strong: "3.3%", both: "28.2%" },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/futsuu-josei/" },
};

const faqs = [
  {
    q: "婚活で言う「普通の女性」に定義はありますか？",
    a: "公的な定義は確認できませんでした。人によって思い浮かべる年齢や条件が異なるため、本ページでは統計の中央値と分布で示しています。30〜34歳の未婚女性では、働いている方の年収の中央値が推計約285万円、正規雇用の割合が56.9%、大学・大学院卒の割合が41.0%です。",
  },
  {
    q: "30代の未婚女性の年収は、どのくらいが真ん中ですか？",
    a: "総務省の令和4年就業構造基本調査から当サイトが推計した中央値は、働いている未婚女性で30〜34歳が約285万円、35〜39歳が約278万円です。正規雇用に限ると約344万円と約354万円になります。2022年10月時点の調査のため、現在の水準はこれより高い可能性があります。",
  },
  {
    q: "「正社員で大卒、年収400万円以上」の未婚女性はどのくらいいますか？",
    a: "令和4年就業構造基本調査から当サイトが集計すると、未婚女性のうち正規雇用・大学または大学院卒・年収400万円以上のすべてに当てはまる方は、25〜29歳で11.8%、30〜34歳で14.0%、35〜39歳で12.6%でした。30〜34歳では、およそ7人に1人です。",
  },
  {
    q: "結婚相談所の女性会員は、全国の未婚女性と比べて違いがありますか？",
    a: "学歴の構成に違いがあります。IBJの女性会員は大卒・大学院卒が69.0%（2026年9月時点）で、年齢構成をそろえて当サイトが計算した全国の未婚女性の35.3%を大きく上回ります。相談所で出会う方の平均を、未婚女性全体の平均と考えないことが大切です。",
  },
  {
    q: "平均的な条件に当てはまらないと、婚活では不利ですか？",
    a: "統計の真ん中に当てはまるかどうかで、結婚のしやすさが決まることを示すデータは確認できませんでした。第17回出生動向基本調査では、結婚の意思がある未婚男性が相手に「重視する」と答えた割合は、人がらが78.7%、経済力が6.9%、学歴が3.3%でした。",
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
  headline: TITLE,
  description: DESCRIPTION,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/futsuu-josei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "婚活の「普通の女性」とは", item: "https://mu-su-bi-ba.com/knowledge/futsuu-josei/" },
  ],
};

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";
const h2Cls = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

type AgeRow = { label: string; a: string; b: string; c: string };

function AgeTable({ head, rows }: { head: string; rows: AgeRow[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
        <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>{head}</th><th className={th}>25〜29歳</th><th className={th}>30〜34歳</th><th className={th}>35〜39歳</th></tr></thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={cell}>{r.label}</td><td className={td}>{r.a}</td><td className={td}>{r.b}</td><td className={td}>{r.c}</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function KnowledgeFutsuuJosei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "婚活の「普通の女性」とは" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活で言われる「普通の女性」とは｜未婚女性の年収・働き方・学歴を年齢別の公的統計で確認
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（同日にe-Stat、国立社会保障・人口問題研究所と結婚相談所各社の公式サイトで確認。割合の集計・中央値の推計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />30代前半の未婚女性は、年収の中央値が約285万円、正規雇用が56.9%です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>統計上の真ん中</strong>：30〜34歳の未婚女性では、働いている方の年収の中央値が推計<strong>約285万円</strong>、正規雇用が<strong>56.9%</strong>、大学・大学院卒が<strong>41.0%</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>条件を重ねると少数になります</strong>：「年収200万〜399万円」は30〜34歳の46.0%ですが、「正規雇用」「大学・大学院卒」も加えると<strong>15.4%</strong>です。一つひとつは珍しくない条件でも、すべてを満たす方は多くありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>結婚相談所の会員は全国の平均と異なります</strong>：IBJの女性会員は大卒以上が69.0%で、年齢構成をそろえた全国の未婚女性は35.3%です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>本ページの「普通」は、統計の中央値や割合の大きい区分を指します。人柄や結婚相手としての評価を示すものではありません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2Cls}>年齢別に見た未婚女性の「真ん中」（早見表）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              婚活で言われる「普通の女性」に、公的な定義は確認できませんでした。そこで当サイトでは、総務省の3つの統計から25〜39歳の未婚女性の値を集計し、年齢別に並べました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>25〜29歳</th><th className={th}>30〜34歳</th><th className={th}>35〜39歳</th><th className={th}>出典</th></tr></thead>
                <tbody>
                  {profileRows.map((r) => (
                    <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={cell}>{r.label}</td><td className={td}>{r.a}</td><td className={td}><strong>{r.b}</strong></td><td className={td}>{r.c}</td><td className={td}>{r.src}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年収の中央値は3つの年齢層でほとんど変わりません。一方、正規雇用と大学・大学院卒の割合は、年齢層が上がるほど低くなります。20代後半の平均像を30代後半の方に当てはめると、実際の分布とずれることになります。
            </p>
            <p>
              身長は、20〜29歳・30〜39歳の女性とも平均<strong>158.0cm</strong>です（令和6年国民健康・栄養調査。既婚の方を含む）。標準偏差は30代で4.4cmのため、約154〜162cmが平均に近い範囲の目安です。婚活での身長の扱いは<Link href="/knowledge/shincho/" className={linkCls}>身長と婚活</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：①総務省「令和4年就業構造基本調査」<a href={ESS_T40_URL} {...ext}>全国結果 第40表</a>・<a href={ESS_B1_URL} {...ext}>地域結果 第1-1表</a>（2022年10月1日現在）、②同「令和2年国勢調査」<a href={CENSUS20_URL} {...ext}>就業状態等基本集計 第11-1表</a>（学歴が判明している卒業者に対する割合）、③同「令和7年国勢調査」<a href={CENSUS25_URL} {...ext}>人口等基本集計 不詳補完値 第4-1表</a>、身長は厚生労働省「令和6年国民健康・栄養調査」<a href={HEIGHT_URL} {...ext}>第14表</a>（いずれも{CHECKED}確認）。独身女性は未婚・離別・死別の合計です。調査年が異なるため、項目をまたぐ比較は目安としてご覧ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>年収の分布：働く未婚女性の約半数は200万〜399万円です</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              働いている未婚女性のうち、年収200万〜399万円の方は25〜29歳で62.7%、30〜34歳で53.0%、35〜39歳で48.8%です。30代は200万円未満と500万円以上の両方の割合が20代後半より高く、年収の幅が広がっています。
            </p>
            <AgeTable head="年収（主な仕事）" rows={incomeRows} />
            <p>
              年収は働き方によっても大きく異なります。30〜34歳の中央値は、正規雇用で約344万円、非正規雇用で約189万円と推計されます。「普通の年収」を考える際は、どの働き方の方を想定しているかを確認すると、認識のずれを減らせます。
            </p>
            <p>
              なお、この調査は2022年時点のものです。2025年の第17回出生動向基本調査では、25〜34歳の未婚女性（無職・学生を含む）で最も多い年収は300万円台の26.9%で、2021年に最多だった200万円台（29.6%から24.8%に減少）と入れ替わりました。現在の中央値は、表の値より高い可能性があります。年収500万円以上の方の人数と割合は<Link href="/knowledge/income-female-500/" className={linkCls}>年収500万円以上の女性と結婚</Link>のページをご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：総務省「令和4年就業構造基本調査」<a href={ESS_T40_URL} {...ext}>全国結果 第40表</a>、国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_PDF_URL} {...ext}>結果の概要</a> 図表10-6・<a href={IPSS_DATA_URL} {...ext}>グラフデータ</a>（いずれも{CHECKED}確認）。年収不詳の方がいるため合計は100%になりません。中央値は、各年収区分のなかで人数が均等に分布すると仮定した当サイトの推計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>働き方と学歴の分布</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              働き方は、どの年齢層でも正規雇用が最多です。ただし、35〜39歳では正規雇用が約半数で、非正規雇用が27.5%、仕事をしていない方が15.3%となっています。
            </p>
            <AgeTable head="働き方（未婚女性全体に対する割合）" rows={workRows} />
            <p>
              学歴は、25〜29歳で大学・大学院卒がほぼ半数を占めます。35〜39歳では高校卒（34.3%）と大学・大学院卒（33.9%）がほぼ同じ割合で、一つの学歴を「普通」とは言いにくい構成です。
            </p>
            <AgeTable head="最終学歴（学歴が判明している卒業者）" rows={eduRows} />
            <p>
              暮らし方では、18〜34歳の未婚女性の<strong>68.3%</strong>が親と同居しています。正規雇用の方に限っても62.3%で、実家で暮らしながら働くことは珍しくありません。学歴別の未婚率は<Link href="/knowledge/gakureki/" className={linkCls}>婚活と学歴</Link>のページで確認できます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：総務省「令和4年就業構造基本調査」<a href={ESS_T40_URL} {...ext}>全国結果 第40表</a>・<a href={ESS_B1_URL} {...ext}>地域結果 第1-1表</a>、同「令和2年国勢調査」<a href={CENSUS20_URL} {...ext}>就業状態等基本集計 第11-1表</a>、国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_DATA_URL} {...ext}>グラフデータ</a> 図表10-12（いずれも{CHECKED}確認）。四捨五入のため、合計が100%にならない場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>条件を重ねると、当てはまる方はどのくらい減るか</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              「高望みはしない、普通でよい」と考えていても、条件の数が増えると該当者は少なくなります。就業構造基本調査には働き方・年収・学歴を組み合わせた集計表があるため、当サイトでは、すべての条件に当てはまる未婚女性の割合を計算しました。割合どうしを掛け合わせた推計ではなく、実際に条件が重なる人数にもとづく値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>条件の組み合わせ</th><th className={th}>上から順に条件を追加</th><th className={th}>25〜29歳</th><th className={th}>30〜34歳</th><th className={th}>35〜39歳</th></tr></thead>
                <tbody>
                  {stackRows.map((r) => (
                    <tr key={r.group + r.label} className="border-t border-[#E5DCCF]"><td className={td}>{r.group}</td><td className={cell}>{r.label}</td><td className={td}>{r.a}</td><td className={td}><strong>{r.b}</strong></td><td className={td}>{r.c}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>真ん中の条件でも、3つ重なると少数</strong>：30〜34歳では46.0%から33.9%、15.4%へと減り、3つすべてに当てはまる方は約6〜7人に1人です。35〜39歳では9.3%になります。</li>
              <li><strong>年収400万円以上を含めた場合</strong>：「正規雇用・大学または大学院卒・年収400万円以上」は、30〜34歳で14.0%です。未婚女性の標準というより、一部の方に当てはまる条件といえます。</li>
              <li><strong>ほかの条件を加えると、さらに減ります</strong>：表は年齢・働き方・年収・学歴だけの集計です。居住地や身長、交際相手の有無、結婚の意思は含まれていません。</li>
            </ul>
            <p>
              お相手を探している男性は、「普通」という言葉を「年齢」「働き方」「年収」などに分け、譲れない条件を絞ると、検討できる方の幅を保ちやすくなります。女性の方にとっても、この表の3つの条件をすべて満たさない方のほうが多数派であることは、ご自身の状況を考える際の参考になります。男性の年収の分布は<Link href="/knowledge/income-male-400/" className={linkCls}>年収400万円の男性と結婚</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：総務省「令和4年就業構造基本調査」<a href={ESS_T40_URL} {...ext}>全国結果 第40表</a>・<a href={ESS_B1_URL} {...ext}>地域結果 第1-1表</a>（{CHECKED}確認）から当サイトが集計。分母は、仕事をしていない方を含む未婚女性の人口（25〜29歳209万6,100人、30〜34歳122万5,300人、35〜39歳96万6,000人）です。標本調査にもとづく推計値のため、目安としてご覧ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>結婚相談所の女性会員と、全国の未婚女性の違い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相談所で紹介される方の平均像は、未婚女性全体の平均像とは異なります。会員の年齢構成の違いが影響しないよう、全国の値はIBJの女性会員の年齢構成に合わせて当サイトが計算し直しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目（女性）</th><th className={th}>全国の未婚女性（年齢調整後）</th><th className={th}>IBJ</th><th className={th}>オーネット（IBJを含む会員全体）</th><th className={th}>パートナーエージェント</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={cell}>大卒以上</td><td className={cell}><strong>35.3%</strong></td><td className={cell}>69.0%</td><td className={cell}>約67%</td><td className={cell}>69.0%</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={cell}>年収400万円以上</td><td className={cell}><strong>24.8%</strong>（働いている方。正規雇用に限ると36.4%）</td><td className={cell}>82.7%</td><td className={cell}>確認できず</td><td className={cell}>確認できず（500万円以上は34.7%）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={cell}>年齢構成</td><td className={cell}>IBJと同じ構成に調整</td><td className={cell}>20代16.5%、30代前半27.9%、30代後半25.7%、40代以上29.9%</td><td className={cell}>20〜39歳が約67%</td><td className={cell}>20代13.2%、30代52.7%、40代以上34.1%</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={cell}>時点</td><td className={cell}>学歴は2020年、年収は2022年</td><td className={cell}>2026年9月</td><td className={cell}>2026年1月1日</td><td className={cell}>2023年9月1日</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              大卒以上の割合は、3社の公表値とも全国の約2倍です。年収の差はさらに大きく見えますが、この比較には注意が必要です。IBJのプロフィールで年収が必須なのは男性のみで、年収を登録していない女性がどう扱われているかは公表されていません。登録した方だけの集計であれば、女性会員全体の実態より高く出ている可能性があります。
            </p>
            <p>
              そのため、相談所の会員データを見て「自分は平均より下」と判断する必要はありません。男性の方も、会員データの数値を未婚女性全体の「普通」と考えないようご注意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>、<a href={IBJ_PROFILE_URL} {...ext}>IBJ「プロフィール・写真撮影のコツ」</a>、<a href={ONET_URL} {...ext}>オーネット「会員プロフィール」</a>、<a href={PA_URL} {...ext}>パートナーエージェント「会員プロフィールと活動実績」</a>、全国は令和2年国勢調査 <a href={CENSUS20_URL} {...ext}>第11-1表</a>と令和4年就業構造基本調査 <a href={ESS_T40_URL} {...ext}>第40表</a>（いずれも{CHECKED}確認）。IBJの大卒以上は大卒62.1%と大学院卒6.9%、年収400万円以上は4区分の合計です。全国の値は、20代に25〜29歳、50代以上に50〜54歳の割合を用いた概算です。オーネットの学歴は、IBJ会員を含む会員全体の値として掲載されています。会員には再婚の方も含まれます。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>男性が結婚相手に重視する条件は、年収や学歴より「人がら」です</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              年収・職業・学歴は統計で比べやすい項目ですが、男性が重視する割合は高くありません。第17回出生動向基本調査（2025年）で、結婚の意思がある18〜34歳の未婚男性が、結婚相手の条件として挙げた割合は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚相手の条件（男性の回答）</th><th className={th}>重視する</th><th className={th}>重視する＋考慮する</th></tr></thead>
                <tbody>
                  {menRows.map((r) => (
                    <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={td}>{r.label}</td><td className={td}><strong>{r.strong}</strong></td><td className={td}>{r.both}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              経済力は「考慮する」を含めると55.6%になるため、まったく見られないわけではありません。ただし「重視する」は6.9%で、人がらの78.7%とは大きな差があります。調査の8項目のうち、本ページの内容と関わる7項目を掲載しました。男女の回答の比較は<Link href="/knowledge/omiai-shitsumon/" className={linkCls}>お見合いで聞くこと・控える話題</Link>のページで確認できます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_PDF_URL} {...ext}>結果の概要</a> 図表3-3・<a href={IPSS_DATA_URL} {...ext}>グラフデータ</a>（{CHECKED}確認）。総数1,259人。「重視する＋考慮する」は度数から当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>結婚の意思と、希望する働き方・子どもの人数</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>年収や学歴のほかに、結婚後の生活についての考え方も一様ではありません。同じ調査から、主な結果をまとめました。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>結婚の意思</strong>：「いずれ結婚するつもり」と答えた未婚女性は、25〜29歳で77.0%、30〜34歳で70.0%です。</li>
              <li><strong>理想の働き方</strong>：18〜34歳の未婚女性の理想は、結婚・出産後も仕事を続ける「両立コース」が36.5%で最多です。「再就職コース」は21.8%、「専業主婦コース」は10.2%でした。男性がパートナーに望むコースも「両立」が39.2%で最多、「専業主婦」は4.2%です。</li>
              <li><strong>希望する子どもの人数</strong>：結婚の意思がある女性の平均は、25〜29歳で1.68人、30〜34歳で1.44人です。</li>
            </ul>
            <p>
              最も多い「両立コース」でも4割に届かず、多数派と言える考え方はありません。「普通は仕事を続ける」「普通は子どもを持つ」と前提を置かず、交際の段階でお互いの希望を確認することをおすすめします。共働きの希望は<Link href="/knowledge/tomobataraki/" className={linkCls}>婚活と共働き</Link>、確認の進め方は<Link href="/knowledge/kari-kousai-kakunin/" className={linkCls}>仮交際で確認すること</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_PDF_URL} {...ext}>結果の概要</a>・<a href={IPSS_DATA_URL} {...ext}>グラフデータ</a> 図表1-2・3-1・3-5（{CHECKED}確認）。ライフコースの割合は、結婚の意思がない方を含む18〜34歳の未婚者に対するものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>確認できなかった情報</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>婚活における「普通の女性」の公的な定義と、男性が「普通」として想定する年収や学歴の具体的な水準</li>
              <li>未婚女性に限った身長の統計（本ページの平均は既婚の方を含む値）</li>
              <li>令和7年国勢調査の学歴別の集計（確認日の時点で未公表のため、令和2年の値を掲載）</li>
              <li>IBJの女性会員の年収データに、年収を登録していない方が含まれるかどうか</li>
              <li>統計上の平均に近い女性とそうでない女性の、成婚率の違い</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/konkatsu-umakuikanai-josei/" className={pill}>婚活がうまくいかない女性へ</Link>
            <Link href="/knowledge/income-female-500/" className={pill}>年収500万円以上の女性と結婚</Link>
            <Link href="/knowledge/30sai/" className={pill}>30歳で結婚できないと感じたら</Link>
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>年齢別の未婚者の男女比</Link>
            <Link href="/knowledge/toshinosa/" className={pill}>年の差婚と夫婦の年齢差</Link>
            <Link href="/knowledge/saikon/" className={pill}>再婚の婚活</Link>
            <Link href="/knowledge/youshi-dansei/" className={pill}>結婚相談所と男性の容姿</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>よくある質問</h2>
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

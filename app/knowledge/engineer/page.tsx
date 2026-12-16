import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次情報から転記（2026-12-16 確認）。e-Stat の表は file-download?statInfId=<ID>&fileKind=0（DB型）または fileKind=4 で取得。
// ・未婚率（主表）：総務省統計局「令和4年就業構造基本調査」全国結果 第25表（statInfId 000040077283・fileKind=0）
//   「男女、配偶関係、年齢、職業、従業者規模、従業上の地位・雇用形態別人口（有業者）－全国」の従業者規模「総数」・従業上の地位「総数」列。
//   職業「02021_Ｂ10a～Ｂ10c情報処理技術者」と「00_総数」について、うち未婚 ÷ 総数 で当サイトが計算。
//   この表の配偶関係は「総数」「うち未婚」の2区分で「不詳」の区分が無いため、分母は総数（国勢調査を使う兄弟ページは「総数−不詳」）。
//   例）男30〜34歳 106,500÷184,800=57.6%、女30〜34歳 30,300÷57,400=52.8%。有業者全体 男 1,447,600÷3,007,300=48.1%、女 1,063,700÷2,540,000=41.9%。
//   女性比率 347,000÷1,968,900=17.6%。30〜34歳の未婚者の男女比 106,500÷30,300=3.5倍。
// ・国勢調査の参考値：令和2年国勢調査 抽出詳細集計 第7表（000032266803 総数・000032266805 不詳・000032266818 未婚、fileKind=0）。
//   同表の職業は「06_技術者」までで、情報処理・通信技術者だけの区分は無い。未婚÷（総数−不詳）で 30〜34歳 男47.6%（119,250÷(250,340−70)）・女47.1%（23,390÷(49,630−20)）。
//   就業者全体 男45.7%・女41.8% は兄弟ページ（kenkyuusha ほか）と一致。
// ・男女別の人数（小分類）：同 第9-1表（000032266820・fileKind=0）。
//   10a システムコンサルタント・設計者 男555,360/女101,410、104 ソフトウェア作成者 男317,450/女72,310、10c その他の情報処理・通信技術者 男168,620/女38,780。
//   3区分計 1,253,930人（男1,041,430・女212,500=16.9%）は、技術者 2,693,290人の46.6%。計と割合は当サイトの計算。
// ・年収・労働時間：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 第1表（000040421116）・第5表（000040421120）、fileKind=4、企業規模計（10人以上）。
//   年収換算 = きまって支給する現金給与額×12＋年間賞与その他特別給与額（当サイトの計算・1万円未満四捨五入）。例）ソフトウェア作成者 390.8千円×12＋1,095.1千円＝578万円。
// ・テレワーク：国土交通省「令和7年度テレワーク人口実態調査」調査結果（001989230.pdf）12ページ 業種別。テレワーカー＝これまでテレワークをしたことがある人。
// ・IBJ：「数字でIBJチェック！」職業（2026年9月時点）、IBJ結婚みらい研究所「職業別『結婚の相性』マトリクス」（2026.05.28・本文と画像内の表）。
// ・CODE FOR MARRIAGE：公式サイト cf-m.jp の /faq・/service・/reason。料金は /review/code-for-marriage/ に集約し、本ページには載せない。
// ・オトコンの検索結果（2026-12-16）：キーワード「エンジニア」「IT」「SE」「プログラマー」は各0件、「公務員」は19件。

const SHUGYO_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077283";
const CENSUS7_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const CENSUS9_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032266820";
const CHINGIN1_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421116";
const CHINGIN5_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040421120";
const TELEWORK_PDF = "https://www.mlit.go.jp/toshi/kankyo/content/001989230.pdf";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const IBJ_JOB_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/680/";
const IBJ_SEARCH_URL = "https://www.ibjapan.com/reason/method/system/";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const CFM_FAQ_URL = "https://cf-m.jp/faq";
const CFM_SERVICE_URL = "https://cf-m.jp/service";
const ONET_SUPPORT_URL = "https://onet.co.jp/service/support/";
const PA_FAQ_URL = "https://www.p-a.jp/visitor/questions/";
const OTOCON_URL = "https://www.otocon.jp/search";
const IBJ_PARTY_URL = "https://www.partyparty.jp/party_hope_search";
const IBJ_PARTY_JUDGE_URL = "https://www.partyparty.jp/party_hope_search/judging/search";

const mikon = [
  { age: "25〜29歳", em: "87.5%", am: "75.1%", ef: "80.3%", af: "70.1%" },
  { age: "30〜34歳", em: "57.6%", am: "48.1%", ef: "52.8%", af: "41.9%" },
  { age: "35〜39歳", em: "47.1%", am: "34.9%", ef: "39.7%", af: "29.3%" },
  { age: "40〜44歳", em: "35.0%", am: "27.8%", ef: "37.3%", af: "22.4%" },
  { age: "45〜49歳", em: "33.1%", am: "25.0%", ef: "26.4%", af: "18.9%" },
  { age: "50〜54歳", em: "28.9%", am: "22.1%", ef: "38.5%", af: "16.7%" },
];

const danjo = [
  { job: "システムコンサルタント・設計者", m: "555,360人", f: "101,410人", r: "15.4%" },
  { job: "ソフトウェア作成者（プログラマーなど）", m: "317,450人", f: "72,310人", r: "18.6%" },
  { job: "その他の情報処理・通信技術者", m: "168,620人", f: "38,780人", r: "18.7%" },
  { job: "3区分の合計（当サイトの計算）", m: "1,041,430人", f: "212,500人", r: "16.9%" },
];

const nenshu = [
  { age: "全年齢", sw: "578万円", sc: "889万円" },
  { age: "25〜29歳", sw: "485万円", sc: "642万円" },
  { age: "30〜34歳", sw: "560万円", sc: "866万円" },
  { age: "35〜39歳", sw: "636万円", sc: "968万円" },
  { age: "40〜44歳", sw: "686万円", sc: "1,189万円" },
  { age: "45〜49歳", sw: "729万円", sc: "1,226万円" },
];

const services = [
  {
    name: "CODE FOR MARRIAGE",
    href: CFM_FAQ_URL,
    job: "ITエンジニア専門を掲げる結婚相談所（IBJ加盟）。入会者の年齢・職業に制限はないと案内",
    online: "オンライン面談・オンラインお見合いに対応。日程調整はカウンセラーが間に入る",
    docs: "身分証明書、独身証明書などの必要書類",
  },
  {
    name: "IBJの加盟相談所",
    href: IBJ_SEARCH_URL,
    job: "会員検索システムの主な検索条件に「職業」「年収」がある",
    online: "相談所ごとに異なるため、各相談所に確認",
    docs: "独身証明書、収入証明書、本人確認書類、現住所証明書、卒業証明書（短大以上の卒業者）など",
  },
  {
    name: "オーネット",
    href: ONET_SUPPORT_URL,
    job: "データマッチングで設定する条件に「職業」「年収」がある",
    online: "データマッチングや会員検索に「オンライン対応」の表示",
    docs: "確認したページには書類の一覧の記載なし。入会前に確認",
  },
  {
    name: "パートナーエージェント",
    href: PA_FAQ_URL,
    job: "写真付きプロフィールを自分で検索できる。職業を検索条件にできるかは記載を確認できず",
    online: "オンラインで活動できるコースがある",
    docs: "独身証明書など。男性は安定した収入があることが入会の対象",
  },
];

export const metadata: Metadata = {
  title: "エンジニアの婚活｜30代前半の未婚率は男性57.6%・女性52.8%、年収の目安と職業で探せる結婚相談所",
  description:
    "ITエンジニア（情報処理技術者）の30〜34歳の未婚率は男性57.6%・女性52.8%で、有業者全体より約10ポイント高い水準です（令和4年就業構造基本調査から当サイトが計算）。男女比、職種別の年収、テレワークの割合、結婚相談所4件の職業の扱い・オンライン対応・提出書類を整理しています。",
  alternates: { canonical: "/knowledge/engineer/" },
};

const faqs = [
  {
    q: "ITエンジニアは結婚しにくい職業なのですか？",
    a: "令和4年就業構造基本調査から当サイトが計算した情報処理技術者の未婚率は、30〜34歳で男性57.6%・女性52.8%で、有業者全体（男性48.1%・女性41.9%）より高い水準です。ただし、未婚率は調査時点の状態を示すもので、結婚を希望していない方も含まれ、理由も統計からは分かりません。一方、IBJが公表した2025年の成婚データでは、男性の「IT関連職」の成婚率は45.2%で、職業別の4位でした。未婚率が高いことだけをもって、婚活で不利な職業とはいえません。",
  },
  {
    q: "エンジニア同士の結婚は多いのですか？",
    a: "IBJ結婚みらい研究所の集計（2025年の成婚カップル9,427組）では、男性・女性ともIT関連職の組み合わせは111組で、職業ペアの2位でした。IT関連職の男性のお相手は、IT関連職が9.1%、看護師が6.0%、公務員が5.5%の順です。いずれも女性の「事務・管理系職種」「会社員（その他）」を除いた集計のため、IT関連職以外の方と結婚した男性のほうが多い点にご留意ください。",
  },
  {
    q: "フリーランスのエンジニアでも結婚相談所に入会できますか？",
    a: "入会条件は相談所ごとに異なります。CODE FOR MARRIAGEの公式FAQでは、年齢や職業に制限はないと案内しています。パートナーエージェントは、男性は安定した収入がある方を対象としています。IBJの公式サイトに掲載されている提出書類には収入証明書が含まれるため、確定申告書など、どの書類で年収を証明できるかを無料相談で確認されることをおすすめします。",
  },
  {
    q: "エンジニア限定の婚活パーティーはありますか？",
    a: "2026年12月16日に婚活パーティー「オトコン」の公式サイトでキーワード検索をしたところ、「エンジニア」「IT」「SE」「プログラマー」はいずれも0件で、「公務員」は19件でした。IBJ Matchingの「お相手条件から探す」のページにも、エンジニアやITという名称の項目はありませんでした。開催内容は日々変わり、すべての主催会社を確認したものではありません。",
  },
  {
    q: "在宅勤務が中心でも、オンラインだけで婚活できますか？",
    a: "面談やお見合いの一部をオンラインで行える結婚相談所はありますが、最後まで対面なしで進むとは限りません。CODE FOR MARRIAGEの公式FAQでは、初回のお見合いはホテルのラウンジやカフェでの1時間程度の対面が基本で、遠方の場合や対面が難しい場合はオンラインも可能と案内しています。オンラインで対応できる範囲は、入会前にご確認ください。",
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
  headline: "エンジニアの婚活｜統計で見るITエンジニアの未婚率・男女比・年収と、職業で探せる結婚相談所",
  description: "令和4年就業構造基本調査から計算した情報処理技術者の年齢別未婚率、国勢調査の男女比、賃金構造基本統計調査の職種別年収、テレワークの割合と、結婚相談所の公式条件を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/engineer/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "エンジニアの婚活", item: "https://mu-su-bi-ba.com/knowledge/engineer/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const note = "text-xs text-[#2C2C2C]/55";
const link = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" };

export default function KnowledgeEngineer() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "エンジニアの婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          エンジニアの婚活｜統計で見るITエンジニアの未婚率・男女比・年収と、職業で探せる結婚相談所
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月16日（統計は総務省統計局・厚生労働省・国土交通省の公表資料、サービスの条件は各社の公式サイトで同日に確認。未婚率・年収換算・割合の一部は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />ITエンジニアは未婚率が高く、職場の男女比も偏っています。職場の外に出会いの場を持ち、年収の証明と面談方法を先に確認しておくと動きやすくなります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>30〜34歳の未婚率は<strong>男性57.6%・女性52.8%</strong>で、有業者全体（男性48.1%・女性41.9%）より約10ポイント高い水準です（令和4年就業構造基本調査から当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>ITエンジニアのうち女性の割合は<strong>17.6%</strong>です。30〜34歳の未婚のITエンジニアは、男性が女性の約3.5倍で、男性が同じ職種の中だけで相手を探すことには限りがあります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>30〜34歳の年収換算額は、ソフトウェア作成者が<strong>約560万円</strong>、システムコンサルタント・設計者が<strong>約866万円</strong>です（令和7年賃金構造基本統計調査から当サイトが計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの公表データでは、男性の「IT関連職」の成婚率は<strong>45.2%で職業別の4位</strong>です。統計上の未婚率の高さは、婚活で選ばれにくいことを意味するものではありません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>ITエンジニアの年齢別未婚率（当サイトの計算）</h2>
          <div className={body}>
            <p>
              令和4年就業構造基本調査には、職業・年齢・配偶関係を組み合わせた表があり、「情報処理技術者」の区分があります。システムコンサルタント・設計者、ソフトウェア作成者、その他の情報処理・通信技術者をまとめた区分で、一般にSEやプログラマーと呼ばれる職種が含まれます。当サイトでは、年齢階級ごとに「未婚の人数 ÷ 総数」で未婚率を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>ITエンジニア・男性</th><th className={th}>有業者全体・男性</th><th className={th}>ITエンジニア・女性</th><th className={th}>有業者全体・女性</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.em}</td><td className={td}>{r.am}</td><td className={td}>{r.ef}</td><td className={td}>{r.af}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              表のすべての年齢階級で、男女ともITエンジニアの未婚率が有業者全体を上回っています。男性の差は6.8〜12.4ポイントです。女性も差があり、40〜44歳では37.3%（有業者全体22.4%）です。
            </p>
            <p>
              この調査は標本調査で、人数は推定値です。女性のITエンジニアは45歳以上の各年齢階級で3万人未満と少なく、45〜49歳より50〜54歳の未婚率が高くなっているのも、標本誤差の影響を受けている可能性があります。また、未婚率が高い理由は、この表からは分かりません。
            </p>
            <p>
              当サイトのほかの職業別ページでは、令和2年国勢調査から未婚率を計算しています。国勢調査の該当する表には情報処理・通信技術者だけの区分がなく、機械・電気・建築などを含む「技術者」としての集計です。参考として、30〜34歳の技術者の未婚率は男性47.6%・女性47.1%（就業者全体は男性45.7%・女性41.8%）でした。調査と計算の分母が異なるため、上の表とは直接比較できません。
            </p>
            <p className={note}>出典：<a href={SHUGYO_URL} {...ext}>総務省統計局「令和4年就業構造基本調査」全国結果 第25表（e-Stat）</a>、<a href={CENSUS7_URL} {...ext}>同「令和2年国勢調査 抽出詳細集計」第7表（e-Stat）</a>（いずれも2026年12月16日確認）。未婚率は当サイトの計算で、国勢調査は「未婚 ÷（総数 − 配偶関係不詳）」で計算しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>男女比は職種を問わず男性が8割以上です</h2>
          <div className={body}>
            <p>令和2年国勢調査から、より細かい職種別に男女の人数をまとめました。女性の割合は15.4〜18.7%で、いずれの職種も男性が8割を超えています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職種</th><th className={th}>男性</th><th className={th}>女性</th><th className={th}>女性の割合</th></tr></thead>
                <tbody>
                  {danjo.map((r) => (
                    <tr key={r.job} className="border-t border-[#E5DCCF]"><td className={td}>{r.job}</td><td className={td}>{r.m}</td><td className={td}>{r.f}</td><td className={td}>{r.r}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              令和4年就業構造基本調査でも、情報処理技術者196万8,900人のうち女性は34万7,000人（17.6%）です。30〜34歳の未婚者に限ると、男性10万6,500人に対して女性は3万300人でした。男性のエンジニアの場合、同じ職種の女性の人数が限られるため、職場や業界の外にも出会いの場を広げることが現実的な方法になります。年代別の未婚者全体の男女比は<Link href="/knowledge/mikon-danjohi/" className={link}>未婚者の男女比</Link>のページで紹介しています。
            </p>
            <p className={note}>出典：<a href={CENSUS9_URL} {...ext}>総務省統計局「令和2年国勢調査 抽出詳細集計」第9-1表（e-Stat）</a>、<a href={SHUGYO_URL} {...ext}>同「令和4年就業構造基本調査」全国結果 第25表（e-Stat）</a>（いずれも2026年12月16日確認）。割合と合計は当サイトの計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>年収と労働時間：同じエンジニアでも職種によって差があります</h2>
          <div className={body}>
            <p>令和7年賃金構造基本統計調査の職種別の表から、年収に換算した金額を計算しました（男女計、企業規模10人以上、一般労働者）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>ソフトウェア作成者</th><th className={th}>システムコンサルタント・設計者</th></tr></thead>
                <tbody>
                  {nenshu.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.sw}</td><td className={td}>{r.sc}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              月の労働時間は、ソフトウェア作成者が所定内159時間・超過12時間、システムコンサルタント・設計者が所定内173時間・超過11時間です。これは平均値のため、納期前や障害対応の時期の忙しさは反映されていません。金額も平均値で、実際の年収は勤務先や役職によって大きく異なります。
            </p>
            <p>
              婚活では年収が検索条件に使われることがあります。IBJの会員データ（2026年9月時点）では、男性会員の年収は400万〜599万円が36.0%で最も多く、600万〜799万円が28.2%です。ソフトウェア作成者の平均を年代別に見ると、20代後半から30代前半は前者、30代後半から40代は後者の範囲にあたります。年収別の状況は<Link href="/knowledge/income-male-600/" className={link}>年収600万円の男性と婚活</Link>のページで詳しくご案内しています。
            </p>
            <p className={note}>出典：厚生労働省「令和7年賃金構造基本統計調査」一般労働者・職種 <a href={CHINGIN1_URL} {...ext}>第1表</a>・<a href={CHINGIN5_URL} {...ext}>第5表（e-Stat）</a>、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>（いずれも2026年12月16日確認）。年収換算額は「きまって支給する現金給与額 × 12 ＋ 年間賞与その他特別給与額」による当サイトの計算で、1万円未満を四捨五入しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>テレワーク経験者は情報通信業で74.1%です</h2>
          <div className={body}>
            <p>
              国土交通省の令和7年度テレワーク人口実態調査では、雇用されて働く人のうち、これまでにテレワークをしたことがある人の割合は、情報通信業が74.1%で業種別の最高でした。全業種では25.2%です。業種別の集計のため、情報通信業で働くエンジニア以外の方を含み、ほかの業種の社内SEなどは含まれていません。
            </p>
            <p>
              在宅勤務の日がある方は、平日の夜にオンライン面談を入れやすい一方、職場で人と会う機会は少なくなることが考えられます。面談はオンライン、お見合いやデートは対面というように、使い分けを先に決めておく方法が考えられます。オンラインに対応する相談所は<Link href="/compare/online/" className={link}>オンライン対応の結婚相談所の比較</Link>のページでご確認いただけます。
            </p>
            <p className={note}>出典：<a href={TELEWORK_PDF} {...ext}>国土交通省「令和7年度テレワーク人口実態調査」調査結果</a> 業種別テレワーカーの割合（12ページ）ほか（2026年12月16日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所でのIT関連職：会員の割合と成婚率</h2>
          <div className={body}>
            <p>
              IBJの会員データ（2026年9月時点）では、「IT関連職」は男性会員の9.4%、女性会員の4.3%です。IBJ結婚みらい研究所が2025年の成婚データを職業別に集計した結果では、次の傾向が公表されています。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>男性の成婚率は、IT関連職が45.2%で4位です（1位は「その他金融系職種」の47.9%）。女性の上位5職種に、IT関連職は入っていません。</li>
              <li>IT関連職の男性のお相手の職業は、IT関連職9.1%、看護師6.0%、公務員5.5%の順です。</li>
              <li>職業の組み合わせでは、IT関連職同士が111組で2位です。</li>
            </ul>
            <p>
              成婚率は「成婚者数 ÷（成婚者数 + 退会者数）」で計算され、母数100人以上の職業が対象です。お相手の職業と組み合わせの集計では、人数の多い女性の「事務・管理系職種」「会社員（その他）」が除かれています。また、「IT関連職」にはエンジニア以外の職種が含まれる可能性があり、結婚相談所の会員に限った自社データである点にもご留意ください。
            </p>
            <p className={note}>出典：<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>、<a href={IBJ_JOB_URL} {...ext}>IBJ結婚みらい研究所「職業別『結婚の相性』マトリクス」（2026年5月28日公開）</a>（いずれも2026年12月16日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>エンジニアの婚活で候補になる結婚相談所4件の公式条件</h2>
          <div className={body}>
            <p>ITエンジニア専門の相談所と、会員検索やマッチングの仕組みを公式サイトで確認できた相談所を、職業の扱い、オンライン対応、提出書類の3点で比較しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>職業の扱い</th><th className={th}>オンライン対応</th><th className={th}>提出書類・入会条件</th></tr></thead>
                <tbody>
                  {services.map((s) => (
                    <tr key={s.name} className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={s.href} {...ext}>{s.name}</a></td><td className={td}>{s.job}</td><td className={td}>{s.online}</td><td className={td}>{s.docs}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              CODE FOR MARRIAGEは、IT業界の仕事を前提に相談したい方の選択肢です。公式サイトでは、元エンジニアのカウンセラーが担当し、職種を「サーバーサイド」「インフラ」などの単位で把握すると説明しています。料金プランや中途解約の条件は<Link href="/review/code-for-marriage/" className={link}>Code For Marriageの詳細ページ</Link>にまとめています。お相手の職業を条件にして幅広く探したい方は、職業を検索条件に含む相談所が候補になります。料金は<Link href="/compare/" className={link}>結婚相談所の料金比較</Link>でご確認ください。
            </p>
            <p>
              婚活パーティーでは、オトコンの公式サイトで「エンジニア」「IT」「SE」「プログラマー」を検索した結果はいずれも0件でした（「公務員」は19件）。IBJ Matchingの「お相手条件から探す」にもエンジニアやITという名称の項目はなく、資格や年収証明書の提出などを条件とする審査制のパーティーが掲載されています。開催内容は日々変わるため、各社の公式サイトでご確認ください。
            </p>
            <p className={note}>出典：CODE FOR MARRIAGE公式サイト<a href={CFM_FAQ_URL} {...ext}>「FAQ」</a>・<a href={CFM_SERVICE_URL} {...ext}>「ITエンジニア特化型サービス」</a>、IBJ公式サイト<a href={IBJ_SEARCH_URL} {...ext}>「会員検索システム」</a>・<a href={IBJ_FLOW_URL} {...ext}>「婚活の流れ」</a>、<a href={ONET_SUPPORT_URL} {...ext}>オーネット公式サイト</a>、<a href={PA_FAQ_URL} {...ext}>パートナーエージェント公式サイト「よくある質問」</a>、<a href={OTOCON_URL} {...ext}>オトコン「パーティー検索」</a>、IBJ Matching<a href={IBJ_PARTY_URL} {...ext}>「お相手条件から探す」</a>・<a href={IBJ_PARTY_JUDGE_URL} {...ext}>「審査制／資格・年収証明有」</a>（いずれも2026年12月16日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>エンジニアの方が婚活を始める前に整えておきたいこと</h2>
          <div className={body}>
            <p>ここまでの統計と公式条件をふまえた、当サイトからのご提案です。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>年収を証明する書類を用意する</strong>：IBJの提出書類には収入証明書が含まれます。転職した直後の方や独立した方は、どの期間の書類が必要かを先にご確認ください。年収欄の記入ルールは<Link href="/knowledge/ibj-profile/" className={link}>IBJのプロフィールの書き方</Link>、独立している方は<Link href="/knowledge/jieigyou/" className={link}>自営業の方の婚活</Link>のページもご参照ください。</li>
              <li><strong>仕事内容を専門用語を使わずに書く</strong>：担当しているサービスの種類、在宅勤務の頻度、繁忙期や夜間対応の有無など、結婚後の生活に関わる情報を中心にまとめると、業界の外の方にも伝わりやすくなります。</li>
              <li><strong>活動できる曜日と時間帯を決める</strong>：リリース前などの忙しい時期が分かっている場合は、面談時間、休会の制度、お見合いの日程調整を担当者に任せられるかを無料相談で確認します。</li>
              <li><strong>相手の職業を絞りすぎない</strong>：IT関連職同士の成婚は組み合わせの上位にありますが、同じ職種の女性は人数が限られます。職業だけでなく、働き方や家事の分担の考え方も条件に加える方法があります。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>エンジニアの方をお相手として考える場合の確認点</h2>
          <div className={body}>
            <p>働き方や収入は、同じエンジニアでも勤務先と職種によって異なります。職業のイメージで判断せず、次の点をお相手に確認されることをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>在宅勤務の頻度と、結婚後に自宅で仕事をする場所が必要かどうか</li>
              <li>夜間・休日の障害対応や当番の有無</li>
              <li>正社員・契約社員・フリーランスなどの働き方と、今後の転職や独立の予定</li>
            </ul>
            <p>
              結婚相手の条件として「仕事への理解と協力」を重視・考慮する未婚者の割合は<Link href="/knowledge/tomobataraki/" className={link}>婚活で共働きを希望する方へ</Link>のページ、お見合いでの話題の選び方は<Link href="/knowledge/omiai-shitsumon/" className={link}>お見合いで聞くこと・控える話題</Link>のページで紹介しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/review/code-for-marriage/" className={pill}>Code For Marriageの詳細</Link>
            <Link href="/compare/online/" className={pill}>オンライン対応の比較</Link>
            <Link href="/knowledge/kenkyuusha/" className={pill}>研究者の結婚と婚活</Link>
            <Link href="/knowledge/koumuin/" className={pill}>公務員の婚活</Link>
            <Link href="/knowledge/kangoshi/" className={pill}>看護師の出会い</Link>
            <Link href="/knowledge/income-male-400/" className={pill}>年収400万円の男性の婚活</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>タイプ別の選び方</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
          </div>
        </section>

        <section className="mb-12">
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

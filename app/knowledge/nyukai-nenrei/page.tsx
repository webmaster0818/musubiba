import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 入会年齢はすべて各社の公式サイトを 2026-12-10 に当サイトが直接開いて確認したもの（推測で埋めていない）。
// ・表示できなかった社（スマリッジ＝メンテナンス表示）は「確認できず」とし、集計では別枠に数える。
// ・ツヴァイは 2026-12-10 に HTTP 403 で確認できなかったが、2026-12-24 に公式トップの「よくある質問」をブラウザ描画で確認（男女とも18歳以上・高校生を除く、男性は一定収入のある仕事）。
// ・nikoブライダルの年収条件は 2026-12-24 に公式「料金プラン」で再確認（年収250万円以上）。
// ・年齢の記載が見つからなかった社は「公式に記載なし（2026年12月10日時点）」とする。
// ・集計（20歳以上16社・上限あり5社など）は下の nyukai 配列の24行から当サイトが数えたもの。行を変えたら集計も直す。
// ・婚姻適齢：民法第731条（e-Gov法令検索 API で 2026-12-10 確認）。2022年4月1日施行の改正：法務省「民法の一部を改正する法律（成年年齢関係）について」。
// ・IBJの入会資格：IBJ公式「よくある質問」（2026-12-10 確認）。

const CHECKED = "2026年12月10日";
const CIVIL_CODE_URL = "https://laws.e-gov.go.jp/law/129AC0000000089";
const MOJ_URL = "https://www.moj.go.jp/MINJI/minji07_00218.html";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const FOLLI_FAQ_URL = "https://folli.jp/faq/";

type Row = { slug: string; name: string; min: string; max: string; note: string; url: string };

// 24行。下限・上限の分類は集計（minCount・maxCount）と一致させること。
const nyukai: Row[] = [
  { slug: "naco-do", name: "naco-do（ナコード）", min: "20歳", max: "記載なし（下限のみ記載）", note: "20歳以上で結婚・内縁関係のない独身の方、日本在住の方。男性は定職に就いている方", url: "https://naco-do.com/question/" },
  { slug: "seven", name: "セブン結婚相談所", min: "20歳", max: "59歳", note: "入会資格（男女共通）は20歳〜59歳の独身の方", url: "https://seven-007.net/price/" },
  { slug: "bridal-tulip", name: "Bridalチューリップ", min: "20歳", max: "記載なし（下限のみ記載）", note: "20歳以上で未婚、結婚に前向きな方が対象。入会審査あり", url: "https://bridal-tulip.info/" },
  { slug: "excellence-aoyama", name: "エクセレンス青山", min: "女性21歳・男性23歳", max: "上限なしと明記", note: "心身ともに健康で社会的良識のある、21歳以上の女性・23歳以上の男性であれば上限はないと記載", url: "https://www.excellence-aoyama.jp/question.html" },
  { slug: "smartread", name: "スマリッジ", min: "確認できず", max: "確認できず", note: "公式サイトがメンテナンス表示のため、当日は入会資格のページを確認できませんでした。2026年12月29日に確認したところ「満20歳以上65歳未満の独身者」で、男性は定職と一定の安定した収入が条件です", url: "https://s-marriage.jp/join/" },
  { slug: "bellroad", name: "ベルロード縁結びサポート", min: "公式に記載なし", max: "公式に記載なし", note: "よくある質問・料金・入会時に必要な書類・ご利用ガイドの各ページに入会年齢の記載は見つかりませんでした（2026年12月10日時点）", url: "https://online.bell-road.com/sitsu/" },
  { slug: "nagareyama-otakanomori", name: "流山おおたかの森の相談所", min: "公式に記載なし", max: "公式に記載なし", note: "よくある質問に入会年齢の条件の記載はなく、在籍者は「20代半ばから70代の方まで」で30代が最も多いと記載（2026年12月10日時点）", url: "https://n-otakanomori.com/faq/" },
  { slug: "mars-cafe", name: "マーズカフェ", min: "20歳", max: "記載なし（下限のみ記載）", note: "20歳以上で定職をお持ちの方。独自の基準により断る場合があると記載", url: "https://marzcafe.com/qa/" },
  { slug: "code-for-marriage", name: "Code For Marriage", min: "制限なしと明記", max: "制限なしと明記", note: "独身で真剣に結婚を希望している方であれば入会でき、年齢や職業に制限はないと記載（30歳以下限定のプランあり）", url: "https://cf-m.jp/faq" },
  { slug: "pitto", name: "P!っと縁結び", min: "20歳", max: "記載なし（下限のみ記載）", note: "男女ともに20歳以上の独身者で、経済的・身体的・精神的に支障のない方など", url: "https://pi-enmusubi.pipjapan.co.jp/faq" },
  { slug: "wellsma", name: "ウェルスマ", min: "20歳", max: "65歳未満", note: "満20歳以上65歳未満の独身者。男性は定職に就いている方", url: "https://www.wealsma.com/faq/" },
  { slug: "niko-bridal", name: "nikoブライダル", min: "20歳", max: "記載なし（下限のみ記載）", note: "男女とも20歳以上で、定職・定収入（年収250万円以上）のある方（2026年12月24日確認）", url: "https://www.niko-bridal.jp/plan" },
  { slug: "en-konkatsu", name: "エン婚活エージェント", min: "20歳", max: "男性60歳以下・女性55歳以下", note: "男性20歳以上60歳以下、女性20歳以上55歳以下の独身の方。男性は定職・安定収入があること", url: "https://en-konkatsu.com/faq/" },
  { slug: "hero-marriage", name: "ヒーローマリッジ", min: "20歳", max: "記載なし（下限のみ記載）", note: "入会は20歳以上で、男性は安定した収入があることが条件（男性専門の相談所）", url: "https://heromarriage.jp/" },
  { slug: "musbell", name: "ムスベル", min: "20歳", max: "上限なしと明記", note: "20歳以上で現在独身の方であれば、年齢に限らず入会できると記載", url: "https://www.musbell.co.jp/faq/" },
  { slug: "zwei", name: "ツヴァイ", min: "18歳（高校生を除く）", max: "記載なし（下限のみ記載）", note: "独身で必要書類を提出した方。男性は18歳以上で一定収入のある仕事に就いていること、女性は18歳以上（男女とも高校生は除く）。2026年12月24日に公式サイトの「よくある質問」で確認", url: "https://www.zwei.com/" },
  { slug: "onet", name: "オーネット", min: "20歳", max: "記載なし（下限のみ記載）", note: "20歳以上で結婚・内縁関係のない独身の方、日本在住の方。男性は定職に就いている方", url: "https://onet.co.jp/service/qa/" },
  { slug: "sunmarie", name: "サンマリエ", min: "20歳", max: "記載なし（下限のみ記載）", note: "男性は20歳以上で定職をお持ちの方、女性は20歳以上の方（独身で事実上の婚姻関係がないこと）", url: "https://www.sunmarie.co.jp/merit/" },
  { slug: "folli-partner", name: "東京フォリパートナー", min: "20歳", max: "上限なしと明記", note: "20歳以上であれば入会でき、上限の年齢はないと記載。男性は安定した収入がある方", url: FOLLI_FAQ_URL },
  { slug: "ibj-members", name: "IBJメンバーズ", min: "女性20歳・男性25歳", max: "女性39歳・男性44歳", note: "女性20〜39歳・年収250万円以上、男性25〜44歳・年齢とエリア別の年収基準あり", url: "https://www.loungemembers.com/faq" },
  { slug: "partner-agent", name: "パートナーエージェント", min: "20歳", max: "記載なし（下限のみ記載）", note: "20歳以上で結婚・内縁関係のない独身の方。男性は安定した収入がある方。再婚の方も入会可", url: "https://www.p-a.jp/visitor/questions/" },
  { slug: "fiore", name: "FIORE（フィオーレ）", min: "20歳", max: "記載なし（下限のみ記載）", note: "法律上の独身で、男女ともに20歳以上の方。各コースの入会規定にもとづく審査あり", url: "https://www.total-marriage.com/pricing/" },
  { slug: "marriage-pro", name: "マリッジプロ", min: "公式に記載なし", max: "公式に記載なし", note: "入会の流れ・料金ページに一般の入会年齢の記載は見つかりませんでした。28歳以下の女性向け「U-28プラン」はあります（2026年12月10日時点）", url: "https://prop-p.com/price/" },
  { slug: "ringbell", name: "リングベル", min: "20歳", max: "男性49歳・女性39歳", note: "男性は満20歳以上49歳以下、女性は満20歳以上39歳以下。男性は年収500万円以上かつ安定した職業", url: "https://ringbell-marriage.com/faq" },
];

// 当サイトの集計（上の24行から数えたもの）
const minCount = [
  { label: "男女とも20歳以上", n: 16 },
  { label: "男女で下限が異なる（女性20〜21歳・男性23〜25歳）", n: 2 },
  { label: "年齢に制限なしと明記", n: 1 },
  { label: "公式に記載なし", n: 3 },
  { label: "18歳以上（高校生を除く）と明記", n: 1 },
  { label: "確認できず", n: 1 },
];
const maxCount = [
  { label: "上限あり", n: 5 },
  { label: "上限なし（制限なし）と明記", n: 4 },
  { label: "下限のみ記載で、上限の記載なし", n: 11 },
  { label: "年齢の記載なし", n: 3 },
  { label: "確認できず", n: 1 },
];

export const metadata: Metadata = {
  title: "結婚相談所は何歳から入会できる？24社の公式を確認、16社が「20歳以上」・上限ありは5社【2026年12月】",
  description:
    "結婚相談所に入会できる年齢を、当サイトのレビュー対象24社の公式サイトで2026年12月10日に確認しました。男女とも20歳以上とする社が16社、年齢の上限を設けている社が5社です。民法の婚姻年齢（18歳）とIBJの入会資格もあわせて整理しています。",
  alternates: { canonical: "/knowledge/nyukai-nenrei/" },
};

const faqs = [
  {
    q: "20代前半でも結婚相談所に入会できますか？",
    a: "当サイトが2026年12月10日に24社の公式サイトを確認したところ、16社が男女とも20歳以上を入会の条件としており、20歳から入会できます。ただし、エクセレンス青山は女性21歳以上・男性23歳以上、IBJメンバーズは男性25歳以上（女性は20歳以上）としています。男性には定職や安定した収入を条件とする社も多いため、年齢とあわせてご確認ください。",
  },
  {
    q: "結婚相談所の入会に年齢の上限はありますか？",
    a: "24社のうち、公式サイトに上限を明記していたのは5社です（セブン結婚相談所59歳、ウェルスマ65歳未満、エン婚活エージェント男性60歳以下・女性55歳以下、IBJメンバーズ女性39歳・男性44歳、リングベル男性49歳・女性39歳）。エクセレンス青山・ムスベル・東京フォリパートナー・Code For Marriageの4社は上限がない（年齢に制限がない）と記載しています。上限の記載がない社も、入会審査があるため、無料相談で直接ご確認ください（2026年12月10日確認）。",
  },
  {
    q: "18歳・19歳でも入会できますか？",
    a: "民法第731条により、婚姻は男女とも18歳からできます（2022年4月1日施行の改正による）。当サイトが確認した24社の公式サイトでは、ツヴァイが男女とも18歳以上（高校生を除く。男性は一定収入のある仕事に就いていること）を入会資格としています（2026年12月24日確認）。ほかの23社で18歳または19歳から入会できると明記している社はありませんでした。なお、IBJの公式サイトの「よくある質問」では、入会資格を「18歳以上の独身男女、男性は一定所得を有している方」と案内しています。実際に入会できるかは加盟する相談所ごとの規定によるため、各社にお問い合わせください（2026年12月10日確認）。",
  },
  {
    q: "学生でも結婚相談所に入会できますか？",
    a: "24社の公式サイトのうち、学生の入会について記載していたのはヒーローマリッジ1社で、「20歳以上で、男性は安定した収入があることが条件のため、多くの方は就職後のご入会」と案内しています。ほかにも、男性に定職や安定した収入を求める社（naco-do、オーネット、パートナーエージェントなど）や、男女とも定職・定収入を求める社（マーズカフェ、nikoブライダル）があります。学生の方は、在学中に入会できるかを無料相談で確認することをおすすめします（2026年12月10日確認）。",
  },
  {
    q: "若い年代向けの割引や料金プランはありますか？",
    a: "2026年12月10日に公式サイトで確認したものとして、Code For Marriageの「ライトU-30」（30歳以下限定・毎月1名、入会費33,000円・月会費7,700円）、マリッジプロの「U-28プラン」（28歳以下の女性、入会金30,000円＋登録料50,000円・月会費11,000円）、リングベルの「20代割」（契約日時点で29歳以下の方は入会金から20,000円割引）があります。金額はいずれも税込で、変更される場合があります。",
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
  headline: "結婚相談所は何歳から入会できる？24社の公式サイトで確認した入会年齢の下限と上限",
  description: "当サイトのレビュー対象24社の公式サイトで入会できる年齢（下限・上限）を確認し、一覧と集計にまとめています。民法の婚姻年齢とIBJの入会資格もあわせて整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/nyukai-nenrei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚相談所は何歳から入会できるか", item: "https://mu-su-bi-ba.com/knowledge/nyukai-nenrei/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

export default function KnowledgeNyukaiNenrei() {
  const total = nyukai.length;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚相談所は何歳から入会できるか" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所は何歳から入会できる？24社の公式サイトで確認した入会年齢の下限と上限
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月10日（各社の入会年齢は同日に公式サイトで確認。集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />多くの結婚相談所は「20歳以上」から入会でき、上限を設けている社は一部です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトのレビュー対象{total}社の公式サイトを{CHECKED}に確認したところ、<strong>男女とも20歳以上を条件とする社が16社</strong>でした。18歳から入会できると明記していたのはツヴァイ1社（高校生を除く。2026年12月24日確認）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>年齢の上限を明記していたのは5社</strong>（39歳〜65歳未満。男女で異なる社もあります）で、上限がない・年齢に制限がないと明記していたのは4社です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>民法上、婚姻は<strong>男女とも18歳から</strong>できます（民法第731条・2022年4月1日施行の改正で女性も16歳から18歳に）。IBJの公式サイトでは入会資格を「18歳以上の独身男女」と案内していますが、加盟する相談所ごとに独自の条件を設けています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>年齢のほか、<strong>男性に定職や安定した収入を求める社</strong>が多く見られます。年齢の条件を満たしていても入会審査がある点にご留意ください。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">24社の入会年齢一覧（{CHECKED}確認）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトがレビューしている{total}社について、各社の公式サイト（よくある質問・料金・入会資格のページ）に記載されている入会年齢を確認し、一覧にまとめました。記載が見つからなかった社は「公式に記載なし」とし、推測で補っていません。公式サイトを表示できなかった社は「確認できず」としています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>下限</th><th className={th}>上限</th><th className={th}>公式サイトの記載（要約）</th><th className={th}>確認したページ</th></tr></thead>
                <tbody>
                  {nyukai.map((r) => (
                    <tr key={r.slug} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><Link href={`/review/${r.slug}/`} className="text-[#A08447] underline">{r.name}</Link></td>
                      <td className={td}>{r.min}</td>
                      <td className={td}>{r.max}</td>
                      <td className={td}>{r.note}</td>
                      <td className={td}><a href={r.url} {...ext}>公式サイト</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：各社の公式サイト（表の「確認したページ」、いずれも{CHECKED}確認）。要約は当サイトによるもので、入会審査の基準をすべて網羅したものではありません。入会条件は変更される場合があるため、最新の内容は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">集計：下限は20歳が多く、上限を設けている社は5社</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>上の一覧{total}社を、当サイトで下限と上限の記載ごとに数えた結果です。</p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-[#E5DCCF]">
                  <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>下限の記載</th><th className={th}>社数</th></tr></thead>
                  <tbody>
                    {minCount.map((r) => (
                      <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={td}>{r.label}</td><td className={td}>{r.n}社</td></tr>
                    ))}
                    <tr className="border-t border-[#E5DCCF]"><td className={td}>合計</td><td className={td}>{minCount.reduce((s, r) => s + r.n, 0)}社</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-[#E5DCCF]">
                  <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>上限の記載</th><th className={th}>社数</th></tr></thead>
                  <tbody>
                    {maxCount.map((r) => (
                      <tr key={r.label} className="border-t border-[#E5DCCF]"><td className={td}>{r.label}</td><td className={td}>{r.n}社</td></tr>
                    ))}
                    <tr className="border-t border-[#E5DCCF]"><td className={td}>合計</td><td className={td}>{maxCount.reduce((s, r) => s + r.n, 0)}社</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
            <p>
              上限を設けている5社のうち、IBJメンバーズ（女性39歳・男性44歳）とリングベル（男性49歳・女性39歳）は、年収の基準もあわせて設けています。一方、上限の記載がない10社は「20歳以上」とだけ記載しており、上限がないと明記しているわけではありません。年齢が高い方は、無料相談で入会できるかを確認することをおすすめします。
            </p>
            <p>
              なお、入会できる年齢と、実際に結婚する人が多い年齢は別の話です。年齢別の初婚の状況は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期は何歳？平均初婚年齢と年齢別の初婚率</Link>で、20代の婚活については<Link href="/knowledge/20s/" className="text-[#A08447] underline">20代女性の婚活</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※集計は当サイトによるもので、表の{total}行と一致します。「確認できず」の1社（スマリッジ）は、2026年12月29日に入会資格（満20歳以上65歳未満）を確認しましたが、集計は{CHECKED}時点の結果のため含めていません。ツヴァイは2026年12月24日に確認できたため、集計に反映しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">民法の婚姻年齢は男女とも18歳</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              民法第731条（婚姻適齢）は「婚姻は、十八歳にならなければ、することができない。」と定めています。法務省によると、2018年6月13日に成立した民法の一部を改正する法律が2022年4月1日から施行され、それまで16歳とされていた女性の婚姻開始年齢が18歳に引き上げられ、男女の婚姻開始年齢が統一されました。同じ改正で、成年年齢も20歳から18歳に引き下げられています。
            </p>
            <p>
              このように、法律上は18歳から結婚できますが、当サイトが確認した24社で18歳から入会できると明記していたのはツヴァイ1社（高校生を除く）で、多くは20歳以上を条件としています。相談所の入会年齢は、法律ではなく各社の規定で定められている点にご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CIVIL_CODE_URL} {...ext}>民法（e-Gov法令検索）</a> 第731条、<a href={MOJ_URL} {...ext}>法務省「民法の一部を改正する法律（成年年齢関係）について」</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">連盟（IBJ）の入会資格と、加盟店ごとの条件</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              多くの結婚相談所は、会員情報を共有する「連盟」に加盟しています。連盟の仕組みは<Link href="/knowledge/renmei/" className="text-[#A08447] underline">結婚相談所の「連盟」とは</Link>で解説しています。
            </p>
            <p>
              IBJ（日本結婚相談所連盟）の公式サイトの「よくある質問」では、入会資格を「18歳以上の独身男女、男性は一定所得を有している方が対象です。」と案内しています。一方、IBJ加盟店である東京フォリパートナーは、公式のよくある質問で「20歳以上の方であればご入会は可能です。上限のご年齢はございません。これはフォリパートナーが加盟しておりますIBJの入会規定となります」と説明しています。このように、連盟の案内と加盟店の案内で下限の年齢が異なる場合があるため、実際に入会できる年齢は、入会を検討している相談所に直接ご確認ください。
            </p>
            <p>
              また、IBJメンバーズやリングベルのように、連盟の条件とは別に、年齢の上限や年収の基準を独自に設けている相談所もあります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>、<a href={FOLLI_FAQ_URL} {...ext}>東京フォリパートナー「よくある質問」</a>（いずれも{CHECKED}確認）。BIU・良縁ネットなど他の連盟の入会年齢は、今回は確認していません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">若い年代向けの料金プラン</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>24社のうち、{CHECKED}に公式サイトで確認できた若い年代向けのプラン・割引は次のとおりです（金額は税込）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>対象</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/review/code-for-marriage/" className="text-[#A08447] underline">Code For Marriage</Link></td><td className={td}>30歳以下（毎月1名限定）</td><td className={td}>ライトU-30：入会費33,000円・月会費7,700円・成婚費220,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/review/marriage-pro/" className="text-[#A08447] underline">マリッジプロ</Link></td><td className={td}>28歳以下の女性</td><td className={td}>U-28プラン：入会金30,000円＋登録料50,000円・月会費11,000円・成婚料180,000円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/review/ringbell/" className="text-[#A08447] underline">リングベル</Link></td><td className={td}>契約日時点で29歳以下</td><td className={td}>20代割：入会金から20,000円割引</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              結婚相談所の費用の内訳と総額の考え方は<Link href="/knowledge/cost/" className="text-[#A08447] underline">結婚相談所の料金</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href="https://cf-m.jp/price" {...ext}>Code For Marriage 料金</a>、<a href="https://prop-p.com/price/" {...ext}>マリッジプロ 料金</a>、<a href="https://ringbell-marriage.com/faq" {...ext}>リングベル よくある質問</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と平均初婚年齢</Link>
            <Link href="/knowledge/20s/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">20代女性の婚活</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/freeter/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">フリーターの婚活</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">24社の料金比較</Link>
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

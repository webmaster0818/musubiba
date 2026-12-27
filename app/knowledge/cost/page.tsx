import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { FeeAllTable, FeeTotalTable } from "@/components/FeeTables";
import { feeCheckedOn } from "@/data/fees";

export const metadata: Metadata = {
  title: "結婚相談所の料金を24社実査｜1年の総額は約13万〜81万円【2026年】",
  description:
    "当サイトが公式サイトを実査した結婚相談所24社の初期費用・月会費・成婚料を一覧で掲載。3項目すべてを公表している22社について1年で成婚退会した場合の総額を計算すると125,400円〜807,400円（中央値399,200円）でした。月会費の中央値、成婚料なしの社数まで実数で示します。",
  alternates: { canonical: "/knowledge/cost/" },
};

const faqs = [
  {
    q: "結婚相談所の料金は総額でいくらくらいかかりますか？",
    a: "タイプや活動期間により幅がありますが、1年間活動して成婚した場合でおおよそ30万〜60万円程度が一般的な目安とされます。オンライン型は総額を抑えやすく、仲人型・大手型は手厚いサポートの分だけ高くなる傾向があります。成婚料の有無で総額は大きく変わるため、事前に無料相談で見積もりを確認することをおすすめします（金額は目安で、各社で異なります）。",
  },
  {
    q: "初期費用の相場はどのくらいですか？",
    a: "初期費用（入会金・登録料・活動初期費用などの合計）は、オンライン型で数千円〜数万円、仲人型・大手型で10万〜30万円程度が一般的な目安とされます。名称や内訳は各社で異なるため、何が含まれるかを確認することが大切です。",
  },
  {
    q: "月会費はどのくらいが相場ですか？",
    a: "月会費はオンライン型で月7,000〜10,000円前後、仲人型・大手型で月15,000〜20,000円前後が1つの目安です。サポートの手厚さや紹介人数の多さによって料金帯が変わります。",
  },
  {
    q: "成婚料は必ずかかりますか？",
    a: "成婚料は成婚退会時に支払う費用で、10万〜30万円程度が一般的な目安ですが、成婚料が0円の相談所もあります。月会費が安くても成婚料が高い場合は総額が上がることがあるため、成婚料の有無と金額もあわせてご確認ください。",
  },
  {
    q: "成婚料0円の結婚相談所はどこですか？",
    a: `当サイトの検証済みデータでは、オンライン型のスマリッジ・エン婚活結婚相談所・naco-doは成婚料0円です（エン婚活は${feeCheckedOn("en-konkatsu")}、スマリッジは${feeCheckedOn("smartread")}に公式サイトで確認。スマリッジは2026年11月19日からサービスを一時停止しています）。一方、ウェルスマは成婚料109,800円〜149,800円（プラン別・2026年12月16日公式確認）、仲人型のIBJメンバーズは275,000円（2026年12月7日公式確認）、サンマリエ・ムスベルなども成婚料がかかります。成婚料0円型は「早く成婚するほど得」、成婚料あり型は「成婚まで伴走する動機がサポート側にある」とも言われ、一長一短です。`,
  },
  {
    q: "結婚相談所の月会費が一番安いのはどこですか？",
    a: "当サイトが各社の公式サイトで料金を確認した24社のうち、月会費を公表している24社では、FIORE（フィオーレ）の月会費5,830円（税込）がもっとも低く、Bridalチューリップの7,550円、エクセレンス青山・マーズカフェの7,700円が続きます（複数のコースがある場合は下限の金額です）。ただし、フィオーレの月会費5,830円は成婚料0円の「フィオーレコース」の金額で、入会時支払い金額が320,100円〜438,900円（通常価格・税込、活動期間12〜24ヶ月）に設定されています（2026年10月19日に公式料金ページで確認）。月会費が低くても入会時の費用やお見合い料で総額が大きくなる場合があるため、1年総額での比較をおすすめします。上の一覧で1年総額を計算できる22社では、スマリッジの125,400円（登録料6,600円＋月会費9,900円×12ヶ月、成婚料0円）がもっとも低い目安です（スマリッジは2026年11月19日からサービスを一時停止しており、再開後の料金は公式サイトでご確認ください）。",
  },
  {
    q: "お見合い料とは何ですか？かからない相談所はありますか？",
    a: `お見合いが成立するたびに支払う費用で、1回5,000〜10,000円程度の相談所があります。月会費が安く見えてもお見合い料で総額が増えるケースがあるため、注意が必要です。当サイト検証ではスマリッジ（毎月8件目まで0円・9件目以降1,100円/件）・エン婚活・naco-doなどはお見合い料0円型です（スマリッジは${feeCheckedOn("smartread")}、エン婚活は${feeCheckedOn("en-konkatsu")}に公式サイトで確認。スマリッジは2026年11月19日からサービスを一時停止しています。条件は各社の最新情報をご確認ください）。`,
  },
  {
    q: "費用を抑えるにはどうすればよいですか？",
    a: "月会費だけでなく総額（初期費用＋月会費×活動月数＋お見合い料＋成婚料）で比較すること、活動期間を短く保てるようサポートを活用すること、成婚料0円やオンライン型を検討することなどが挙げられます。複数社の無料相談を受けて見積もりを比べるのも有効です。",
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
  headline: "結婚相談所の料金相場は？初期費用・月会費・成婚料の目安【2026年】",
  description:
    "結婚相談所の料金相場を、初期費用・月会費・お見合い料・成婚料に分けて解説しています。総額の目安と費用を抑えるポイントをまとめました。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-07-01",
  dateModified: "2026-07-31",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/cost/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "料金相場", item: "https://mu-su-bi-ba.com/knowledge/cost/" },
  ],
};

const relatedLinks = [
  { href: "/compare/cheap/", label: "安い結婚相談所を1年総額で比較する（検証済み24社ランキング）" },
  { href: "/compare/", label: "結婚相談所の料金比較（24社一覧）で実際の料金を見比べる" },
  { href: "/review/wellsma/", label: "ウェルスマの料金・評判を見る（月会費9,800円〜のオンライン仲人型）" },
  { href: "/review/musbell/", label: "ムスベルの料金・評判を見る（成婚料を含む総額の目安）" },
  { href: "/review/ringbell/", label: "リングベルの料金・評判を見る（IBJ加盟のオンライン結婚相談所）" },
  { href: "/review/marriage-pro/", label: "マリッジプロの料金・評判を見る（成婚料の考え方の参考に）" },
  { href: "/knowledge/seikonryou/", label: "成功報酬（成婚料）を24社で比較し、成婚の定義を見る" },
  { href: "/knowledge/how-to-choose/", label: "結婚相談所の選び方｜タイプ別の違いを見る" },
  { href: "/knowledge/flow/", label: "入会から成婚までの流れ・活動期間の目安を見る" },
];

export default function KnowledgeCost() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "料金相場" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所の料金相場は？初期費用・月会費・成婚料の目安【2026年】
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年10月19日（よくある質問・ページ説明の金額を24社の料金データに合わせて更新）</p>

        <div className="rounded-2xl overflow-hidden mb-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/mb-cost.jpg" alt="結婚相談所の費用を確認するイメージ" className="w-full h-auto" />
        </div>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />料金は「総額」で比較することをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所の費用は<strong>初期費用＋月会費＋お見合い料＋成婚料</strong>の合計で決まります。月会費だけで比較しないことが大切です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>1年活動して成婚した場合の総額は、一般に<strong>おおよそ30万〜60万円程度</strong>が1つの目安とされます（タイプや活動期間により異なります）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>オンライン型は費用を抑えやすく</strong>、仲人型・大手型はサポートが手厚い分だけ高くなる傾向があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>各社の具体的な料金は<Link href="/compare/" className="text-[#A08447] underline">料金比較ページ</Link>や個別レビューで確認できます。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 mt-4 leading-relaxed">※本ページの金額は一般的な相場の目安です。実際の料金・内訳・時期は各社・プランにより異なるため、正確な金額は各<strong>公式サイトおよび無料相談</strong>でご確認ください。</p>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所の料金を構成する4つの費用</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            結婚相談所の料金は、大きく分けて次の4種類の費用で構成されています。名称や内訳は相談所ごとに異なりますが、この枠組みで整理すると比較しやすくなります。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
              <tbody>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 bg-[#FAF7F2] w-32">初期費用</td><td className="px-4 py-3">入会金・登録料・活動初期費用などの合計です。数千円〜30万円程度と幅があります（目安）。</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 bg-[#FAF7F2]">月会費</td><td className="px-4 py-3">活動期間中、毎月かかる費用です。おおむね月7,000〜20,000円前後です（目安）。</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 bg-[#FAF7F2]">お見合い料</td><td className="px-4 py-3">お見合い1回ごとにかかる費用です。無料の相談所も多くあります（1回数千円程度の場合もあります）。</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 bg-[#FAF7F2]">成婚料</td><td className="px-4 py-3">成婚退会時に支払う費用です。10万〜30万円程度が目安で、0円の相談所もあります。</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">※上記の金額は一般的な相場の目安です。同じ名称でも含まれる内容が異なることがあるため、内訳を確認することが大切です。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">費用項目ごとの相場の目安</h2>

          <h3 className="font-medium text-lg mb-2 text-[#A08447] tracking-wider">初期費用の目安</h3>
          <p className="text-sm text-[#2C2C2C]/70 leading-relaxed mb-6">
            オンライン型では数千円〜数万円と手頃な傾向がありますが、仲人型・大手型では10万〜30万円程度になることもあります。初期費用にはプロフィール作成や写真撮影のサポートが含まれる場合もあるため、金額だけでなく内容もあわせてご確認ください。
          </p>

          <h3 className="font-medium text-lg mb-2 text-[#A08447] tracking-wider">月会費の目安</h3>
          <p className="text-sm text-[#2C2C2C]/70 leading-relaxed mb-6">
            月会費はオンライン型で月7,000〜10,000円前後、仲人型・大手型で月15,000〜20,000円前後が一般的な目安です。専任カウンセラーによる手厚いサポートや紹介人数の多さは、月会費に反映されやすい部分です。
          </p>

          <h3 className="font-medium text-lg mb-2 text-[#A08447] tracking-wider">成婚料の目安</h3>
          <p className="text-sm text-[#2C2C2C]/70 leading-relaxed">
            成婚料は10万〜30万円程度が一般的な目安ですが、成婚料が0円の相談所もあります。成婚料は「成婚したときに支払う費用」であるため、活動費（初期費用・月会費）と分けて考えると総額を把握しやすくなります。成婚料を含む具体的な金額例は<Link href="/review/musbell/" className="text-[#A08447] underline">ムスベルのレビュー</Link>や<Link href="/review/marriage-pro/" className="text-[#A08447] underline">マリッジプロのレビュー</Link>で確認できます。
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">【実データ】公式サイトを実査した24社の料金</h2>
          <FeeAllTable />
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">【実データ】1年活動した場合の総額ランキング</h2>
          <FeeTotalTable />
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">費用を抑えるためのポイント</h2>
          <div className="space-y-3">
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-medium text-[#2C2C2C] mb-1">ポイント①：月会費ではなく総額で比較する</h3>
              <p className="text-sm text-[#2C2C2C]/70">月会費が安くても成婚料が高いと総額が上がることがあります。「初期費用＋月会費×想定活動月数＋お見合い料＋成婚料」で比較することをおすすめします。</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-medium text-[#2C2C2C] mb-1">ポイント②：活動期間を意識する</h3>
              <p className="text-sm text-[#2C2C2C]/70">月会費は活動が長引くほど積み上がります。サポートを活用して効率よく活動することが、結果的に費用を抑えることにつながります。<Link href="/knowledge/flow/" className="text-[#A08447] underline">活動の流れと期間の目安</Link>もあわせてご確認ください。</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-5">
              <h3 className="font-medium text-[#2C2C2C] mb-1">ポイント③：複数社の無料相談で見積もりを比べる</h3>
              <p className="text-sm text-[#2C2C2C]/70">同じ「仲人型」でも料金やサポート内容は相談所ごとに異なります。複数社の無料相談を受け、総額とサポートのバランスを比較することで、納得して選ぶことができます。</p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-[#FAFAF8] rounded-xl border border-gray-100">
                <summary className="cursor-pointer px-6 py-4 font-normal text-[#2C2C2C] flex items-center justify-between tracking-wider">
                  <span className="pr-4">{faq.q}</span>
                  <span className="text-[#A08447] text-xl group-open:rotate-45 transition-transform shrink-0">+</span>
                </summary>
                <div className="px-6 pb-4 text-sm text-[#2C2C2C]/60 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <ul className="space-y-2 text-sm">
            {relatedLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="text-[#A08447] underline">{l.label}</Link></li>
            ))}
          </ul>
        </section>

        <section className="bg-[#333333] rounded-2xl p-10 text-white text-center mb-12">
          <h2 className="text-xl font-light mb-4 tracking-widest">料金を見比べて相談所を選ぶ</h2>
          <p className="text-white/50 text-sm mb-8 tracking-wider">実査24社の月会費・入会金・成婚料を一覧で比較いただけます</p>
          <Link href="/compare/" className="inline-block bg-[#A08447] hover:bg-[#8A7239] text-white font-normal py-3 px-8 rounded-full transition-colors tracking-widest">料金比較を見る</Link>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

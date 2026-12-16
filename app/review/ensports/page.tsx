import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 2026-12-14 新設（受け皿・A8提携：エンスポーツ）。料金・機能・運営会社は https://www.ensports.com/ ・/pricing ・/terms/law/ ・corp.ensports.com/company で 2026-12-14 に確認。
const CHECKED = "2026年12月16日";
const ext = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

export const metadata = {
  title: "エンスポーツ（ENSPORTS）の評判・料金｜スポーツで繋がる恋活・婚活マッチングアプリを公式で確認【2026年12月確認】",
  description:
    "スポーツ好きの恋活・婚活マッチングアプリ「エンスポーツ（ENSPORTS）」（株式会社エンスポーツ）の料金（男性1ヶ月4,500円〜・女性無料）、機能、年齢層、本人確認、退会方法を2026年12月16日に公式サイトで確認しました。",
};

const overview: Record<string, string> = {
  "サービス名": "エンスポーツ（ENSPORTS）",
  "種類": "恋活・婚活マッチングアプリ（iOS・Android）",
  "料金": "女性：本人確認後、基本機能無料／男性：1ヶ月4,500円〜（税込・アプリ内購入）",
  "対象": "高校生を除く18歳以上の独身者（日本国内での利用）",
  "年齢層": "20代43.2%・30代34.4%・40代13.8%・50代5.1%（2026年8月時点・公式）",
  "届出": "インターネット異性紹介事業 受理番号1012301734",
  "運営会社": "株式会社エンスポーツ（代表取締役 薦田典佳）",
  "所在地": "〒060-0042 札幌市中央区大通西18丁目2-7 アジエステート大通西プラザ2階",
  "設立・資本金": "2023年6月20日・7,000万円",
  "公式サイト": "https://www.ensports.com/",
};

const faqs = [
  { q: "エンスポーツの料金はいくらですか？", a: "2026年12月16日に公式サイトで確認した男性有料会員の料金（税込）は、1ヶ月4,500円・3ヶ月10,800円・6ヶ月14,800円・12ヶ月21,800円です。女性は本人確認後、基本機能を無料で使えます。料金はすべてアプリ内購入です。" },
  { q: "スポーツをしていなくても使えますか？", a: "公式のよくあるご質問では「ご利用いただけます」と案内されています。自分でプレイしている競技に限らず、観るのが好きなスポーツや、これから始めたいスポーツも選べます。" },
  { q: "エンスポーツはどんな年齢層が多いですか？", a: "公式サイトに掲載されている年齢層は、20代43.2%・30代34.4%・40代13.8%・50代5.1%（2026年8月時点）です。" },
  { q: "退会すれば料金は止まりますか？", a: "止まりません。公式サイトでは、退会と自動更新の停止は別の操作で、退会やアプリの削除だけでは購読は停止されないと案内されています。App StoreまたはGoogle Playで自動更新を停止してください。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function EnsportsReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "エンスポーツ（ENSPORTS）" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          エンスポーツ（ENSPORTS）の評判・料金｜スポーツ好きの男女が出会う恋活・婚活マッチングアプリ
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金・機能・運営会社・届出を{CHECKED}に<a href="https://www.ensports.com/" {...ext} className="underline">公式サイト</a>で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />エンスポーツ（ENSPORTS）の特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんなサービスか</strong>：「スポーツ」や「運動」の趣味をきっかけに出会う恋活・婚活マッチングアプリです。運営は株式会社エンスポーツ（札幌市中央区）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：女性は本人確認後、基本機能が無料。男性の有料会員は<strong>1ヶ月4,500円</strong>〜、12ヶ月プランなら1ヶ月あたり1,817円です（税込・{CHECKED}公式確認）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>特徴</strong>：好きなスポーツをプロフィールに設定する「スポーツタグ」、一緒に楽しむ活動を募集する「スポ活」、30分の散歩に誘える「サクッとWALK」などの機能があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>注意点</strong>：料金はアプリ内購入のみで、返金はされません。退会しても自動更新は止まらないため、別途停止が必要です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：スポーツ観戦や運動を一緒に楽しめるお相手を探したい方、結婚相談所より費用を抑えて出会いを探したい方に適しています。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 mt-4 leading-relaxed">※本ページの料金・条件は公式サイトの記載にもとづきます（{CHECKED}確認）。ご利用前に、公式サイトにて最新の料金・契約条件をご確認ください。</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-12">
          <div className="bg-[#A08447] text-white px-6 py-3.5 font-normal tracking-widest">基本情報（{CHECKED}公式確認）</div>
          <div className="divide-y divide-gray-50">
            {Object.entries(overview).map(([k, v]) => (
              <div key={k} className="flex px-6 py-3.5 text-sm">
                <span className="w-28 shrink-0 font-medium text-[#2C2C2C]/50 tracking-wider">{k}</span>
                <span className="text-[#2C2C2C]">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <section className="mb-12" id="price">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">料金プラン（税込）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">登録・お相手検索・いいね・マッチングは男女とも無料です。女性は本人確認後、基本機能をすべて無料で使えます。男性はメッセージの送受信を続けるために有料会員への登録が必要で、料金は次のとおりです。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
              <thead><tr className="bg-[#FAF7F2]"><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">男性有料会員</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">支払額（税込）</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">1ヶ月あたり（公式表記）</th></tr></thead>
              <tbody>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">1ヶ月</td><td className="px-4 py-3">4,500円</td><td className="px-4 py-3">4,500円</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">3ヶ月</td><td className="px-4 py-3">10,800円</td><td className="px-4 py-3">3,600円</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">6ヶ月</td><td className="px-4 py-3">14,800円</td><td className="px-4 py-3">2,467円</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">12ヶ月</td><td className="px-4 py-3">21,800円</td><td className="px-4 py-3">1,817円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">料金はすべてアプリ内購入で、Webでの購入はできません。支払いはiOSはApple、AndroidはGoogleの決済となり、特定商取引法に基づく表示では「サービス利用料金の返金は、サービスの性質上いかなる場合も行いません」と記載されています。男性の無料会員は、メッセージの送信が1通目のみで、メッセージの閲覧はできません。このほか「V.I.Pプラン」「プライベートモード」のオプションがあります。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.ensports.com/pricing" {...ext} className="underline">料金プラン</a>・<a href="https://www.ensports.com/terms/law/" {...ext} className="underline">特定商取引法に基づく表示</a>（{CHECKED}確認）。公式には「記載されている料金は通常料金です。実際に適用される金額は、購入手続の際に画面に表示されます」とあります。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">スポーツで繋がるための機能</h2>
          <ul className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li><strong>スポーツタグ</strong>：興味のあるスポーツやアクティビティをプロフィールに設定する機能。球技・陸上・武道・格闘技・水中/水上などの区分があり、ウォーキング・登山・フィッシングなども選べます。観るのが好きなスポーツや、これから始めたいスポーツも設定できます。</li>
            <li><strong>SPTI</strong>：ふたりとも登録していると、お相手のプロフィールを開いたときに共通点が表示されます。</li>
            <li><strong>スポ活</strong>：観戦やプレイ、スポーツトークなど、一緒に楽しみたい活動を募集できる機能（募集は男性は有料会員の機能）。</li>
            <li><strong>サクッとWALK</strong>：マッチングしたお相手を30分のお散歩・ウォーキング・ジョギングに誘える機能。</li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.ensports.com/" {...ext} className="underline">エンスポーツ 公式トップ</a>・<a href="https://www.ensports.com/pricing" {...ext} className="underline">料金プラン</a>（{CHECKED}確認）。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">安全面と利用者層</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式サイトでは、インターネット異性紹介事業の届出（受理番号1012301734）、電気通信事業の届出（J-5-842）、TRUSTe認証の取得が掲載されています。メッセージのやり取りには公的書類による本人確認が必須で、高校生を除く18歳以上の独身者が登録でき、既婚者は利用できません。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式トップのよくある質問に掲載されている年齢層は、20代43.2%・30代34.4%・40代13.8%・50代5.1%（2026年8月時点）です。月間のマッチ組数は「約10万組（2025年7月〜2025年11月のマッチング数から算出）」と掲載されています。正式サービス開始日は2024年7月3日です。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">エンスポーツは、会員同士が自分で検索・いいねをして出会うマッチングアプリです。結婚相談所のように担当者がお相手を紹介したり、独身証明書の提出を求めたりするサービスではありません。結婚を前提にした出会いを重視する場合は、結婚相談所と比べて選ぶことをおすすめします。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.ensports.com/" {...ext} className="underline">エンスポーツ 公式トップ</a>（{CHECKED}確認）。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">退会と自動更新の停止</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">退会はマイページの設定から手続きできます。公式サイトでは「退会と自動更新の停止は別の操作です。退会やアプリの削除だけでは購読は停止されません」と案内されています。有料会員の方は、退会前にApp StoreまたはGoogle Playで自動更新を停止してください。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.ensports.com/" {...ext} className="underline">エンスポーツ 公式トップ（よくあるご質問）</a>・<a href="https://support.ensports.com/how-to-withdraw/" {...ext} className="underline">退会の方法</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-green-50/50 rounded-xl p-6">
            <h3 className="font-medium text-green-800 mb-4 tracking-wider">メリット</h3>
            <ul className="space-y-2">
              {["女性は本人確認後、基本機能を無料で使える", "男性も12ヶ月プランなら1ヶ月あたり1,817円", "好きなスポーツで共通点を探せる機能がある", "メッセージには公的書類による本人確認が必須"].map((x) => (<li key={x} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-green-500 shrink-0">+</span>{x}</li>))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">注意点</h3>
            <ul className="space-y-2">
              {["料金はアプリ内購入のみで、返金はされない", "退会しても自動更新は止まらない（別途停止が必要）", "結婚相談所のような担当者の紹介や独身証明書の提出はない", "年齢層は20〜30代が中心（50代は5.1%）"].map((x) => (<li key={x} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-red-400 shrink-0">-</span>{x}</li>))}
            </ul>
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

        <A8Banner ad="ensports" />

        <section className="mb-12">
          <h2 className="text-lg font-light mb-4 tracking-widest">あわせて確認したいページ</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/review/photojoy/" className="text-[#A08447] underline">Photojoy（マッチングアプリ用プロフィール写真の撮影）の評判・料金</Link></li>
            <li><Link href="/review/angel/" className="text-[#A08447] underline">エンジェル（性格分析で紹介する結婚情報サービス）の評判・料金</Link></li>
            <li><Link href="/review/ibj-matching/" className="text-[#A08447] underline">IBJ Matching（旧PARTY☆PARTY）の口コミ・評判</Link></li>
            <li><Link href="/compare/online/" className="text-[#A08447] underline">オンライン結婚相談所の比較</Link></li>
          </ul>
        </section>
        <AuthorBox />
      </article>
    </>
  );
}

import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 2026-12-14 新設（受け皿・A8提携：エンジェル s00000000339003）。アークエンジェル等の別サービスとは無関係。料金・規約・会社情報は https://www.angelclub.jp/ ・/price/ ・/asct/ ・/company/ ・/service/ ・/faq/ ・/law/ で 2026-12-14 に確認。
const CHECKED = "2026年12月16日";
const ext = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

export const metadata = {
  title: "エンジェル（恋愛・結婚情報サービス）の評判・料金｜性格分析で紹介する婚活サービスを公式で確認【2026年12月確認】",
  description:
    "性格分析（AIPC分析）でお相手を紹介する恋愛・結婚情報サービス「エンジェル」（株式会社カンキョーアイ）の料金（月額1,980円〜・初月無料・税込）、入会資格と審査、解約・返金のルール、運営会社を2026年12月16日に公式サイトで確認しました。",
};

const overview: Record<string, string> = {
  "サービス名": "エンジェル（恋愛・結婚情報サービス）",
  "種類": "性格分析による紹介と検索・メッセージを組み合わせたオンラインの結婚情報サービス",
  "料金": "入会月無料・月額1,980円〜3,980円（税込・プランにより異なる）",
  "お見合い料・成婚料": "0円",
  "入会資格": "男女とも18歳以上の独身の方（公的身元証明書の提出と審査あり）",
  "支払方法": "クレジットカードのみ",
  "運営会社": "株式会社カンキョーアイ（代表取締役 神谷 誠一郎）",
  "所在地": "〒108-0075 東京都港区港南2-16-4 品川グランドセントラルタワー 8F",
  "届出": "インターネット異性紹介事業 東京都公安委員会 届出受理番号30090312000",
  "公式サイト": "https://www.angelclub.jp/",
};

const faqs = [
  { q: "エンジェルの料金はいくらですか？", a: "2026年12月16日に公式サイトで確認した通常プランの料金（税込）は、1ヶ月プラン3,980円・3ヶ月プラン9,552円・6ヶ月プラン15,522円・12ヶ月プラン23,760円（月あたり1,980円）です。入会月の料金は無料で、お見合い料・成婚料はかかりません。" },
  { q: "エンジェルとアークエンジェルは同じサービスですか？", a: "別のサービスです。このページで紹介しているエンジェルは、株式会社カンキョーアイが運営する恋愛・結婚情報サービス（公式サイト angelclub.jp）です。" },
  { q: "無料で試すことはできますか？", a: "体験入会の制度はありませんが、性格分析（AIPC分析）は無料で体験できます。また、入会月の利用料金は無料で、翌月から料金が発生します。" },
  { q: "途中で退会したら返金されますか？", a: "特定商取引法の表示では、契約期間の途中で退会する場合でも、料金の日割り計算・払い戻しはできないと記載されています。また、特定継続的役務に該当しないため、クーリングオフの適用はないと記載されています。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function AngelReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "エンジェル" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          エンジェル（恋愛・結婚情報サービス）の評判・料金｜性格分析でお相手を紹介する婚活サイトの特徴と注意点
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金・入会資格・特定商取引法の表示・会社案内を{CHECKED}に<a href="https://www.angelclub.jp/" {...ext} className="underline">公式サイト</a>で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />エンジェルの特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんなサービスか</strong>：独自の性格分析（AIPC分析）にもとづいて、相性の良いお相手を毎月2回紹介する結婚情報サービスです。運営は株式会社カンキョーアイ（東京都港区）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：入会月は無料で、翌月から<strong>月額1,980円（12ヶ月プラン・一括23,760円）</strong>〜3,980円（1ヶ月プラン）。お見合い料・成婚料はかかりません（税込・{CHECKED}公式確認）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>サポート</strong>：アドバイザーによる紹介と交際アドバイスに加え、自分で条件検索・メッセージもできます。会員同士の成婚後は3年間のフォローが案内されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>注意点</strong>：途中退会しても日割り・払い戻しはなく、クーリングオフの適用もありません。支払いはクレジットカードのみです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：性格や価値観の相性を重視してお相手を探したい方、結婚相談所より費用を抑えて紹介を受けたい方に適しています。</span></li>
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
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">入会月の利用料金は無料で、翌月から料金が発生します。お見合い料・成婚料はかかりません。通常プランの料金は次のとおりです。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
              <thead><tr className="bg-[#FAF7F2]"><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">プラン</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">一括の支払額（税込）</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">1ヶ月あたり（公式表記）</th></tr></thead>
              <tbody>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">1ヶ月プラン</td><td className="px-4 py-3">3,980円</td><td className="px-4 py-3">3,980円</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">3ヶ月プラン</td><td className="px-4 py-3">9,552円</td><td className="px-4 py-3">3,184円</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">6ヶ月プラン</td><td className="px-4 py-3">15,522円</td><td className="px-4 py-3">2,587円</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">12ヶ月プラン</td><td className="px-4 py-3">23,760円</td><td className="px-4 py-3">1,980円</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">支払いはクレジットカードのみです。契約プランの終了月の25日までにプラン変更がない場合は、同じプランで自動更新されます。契約期間の途中で退会しても、料金の日割り計算・払い戻しはありません。特定商取引法の表示では「当サービスは特定継続的役務には該当しませんので、クーリングオフの適用はございません」と記載されています。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.angelclub.jp/price/" {...ext} className="underline">ご利用プラン</a>・<a href="https://www.angelclub.jp/asct/" {...ext} className="underline">特定商取引法の表示</a>・<a href="https://www.angelclub.jp/faq/" {...ext} className="underline">よくあるご質問</a>（{CHECKED}確認）。特定商取引法の表示には、通常プランとは別に法人プランの料金も記載されています。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">性格分析による紹介とサポート</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">エンジェルは、独自の性格分析技術（AIPC分析）をもとに、相性の良いお相手を毎月2回（1〜2名）紹介する結婚情報サービスです。公式サイトでは、この技術に「特許取得実績」があると記載しています。性格分析は会員登録前に無料で体験でき、体験入会の制度はありません。</p>
          <ul className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li><strong>紹介・検索・メッセージ</strong>：アドバイザーからの紹介のほか、外見・年収・勤務地や休日の過ごし方・育児への考え方などの条件で自分から検索し、メッセージでアプローチできます。</li>
            <li><strong>交際アドバイス</strong>：性格分析の結果にもとづく交際アドバイスを受けられます。分析結果を138項目のチェックポイントにあてはめた「ブラッシュアップシート」も案内されています。</li>
            <li><strong>成婚後3年間のフォロー</strong>：会員同士で成婚した場合、成婚後3年間は専任アドバイザーが結婚生活の相談に応じると案内されています。</li>
            <li><strong>その他</strong>：毎月1回のメールマガジン（マリッジレクチャー）、交際希望を自動でお断りする「自動お断りサービス」があります。</li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.angelclub.jp/" {...ext} className="underline">エンジェル 公式トップ</a>・<a href="https://www.angelclub.jp/service/" {...ext} className="underline">エンジェルのサービス</a>・<a href="https://www.angelclub.jp/price/" {...ext} className="underline">ご利用プラン</a>（{CHECKED}確認）。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">入会資格と審査</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">入会資格は、男女とも18歳以上の独身で、既婚・内縁・同棲関係がなく、恋愛と結婚を誠実に考えている方です。入会時には運転免許証・健康保険証・パスポート・住民票・戸籍謄本のいずれかの公的身元証明書のコピーを提出し、審査官による登録内容の確認を受けます（完全審査制）。インターネット異性紹介事業の届出（東京都公安委員会 届出受理番号30090312000）が特定商取引法の表示に記載されています。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">独身証明書の提出は、入会資格・ご利用プランのページには記載がありません。当サイトが確認したページ（トップ・サービス・ご利用プラン・会社案内）には、IBJなどの結婚相談所の連盟に加盟している旨の記載はなく、エンジェルの会員の中からお相手を探す形です。結婚相談所のように担当者がお見合いを調整するサービスではないため、費用とサポートの範囲をあわせて比較してください。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.angelclub.jp/price/" {...ext} className="underline">ご利用プラン（ご入会資格）</a>・<a href="https://www.angelclub.jp/law/" {...ext} className="underline">法律遵守の取り組み</a>・<a href="https://www.angelclub.jp/asct/" {...ext} className="underline">特定商取引法の表示</a>（{CHECKED}確認）。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">運営会社と公式に掲載されている実績</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">運営は株式会社カンキョーアイ（東京都港区）です。会社案内では、経済産業省の中小企業新事業活動促進法にもとづく経営革新事業の認定（結婚情報事業者として日本初）、東京都中小企業振興公社の新製品・新技術開発助成事業の認定などを実績として挙げています。公式のお知らせでは、平成18年11月20日に経営革新事業として神奈川県知事の承認を受けたと案内しています（公式トップには平成18年12月5日付けで掲載）。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">会社案内の社長メッセージには「エンジェルを運営して早18年」「30,000組を超える会員様のご成婚」、サービスのページには「創業から26年間」と記載されています。いずれも掲載時期や算出方法の記載はなく、当サイトでは確認できていません。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.angelclub.jp/company/" {...ext} className="underline">会社案内</a>・<a href="https://www.angelclub.jp/" {...ext} className="underline">エンジェル 公式トップ</a>（{CHECKED}確認）。なお、当サイトは利用者の口コミを独自に集めていません。</p>
        </section>

        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-green-50/50 rounded-xl p-6">
            <h3 className="font-medium text-green-800 mb-4 tracking-wider">メリット</h3>
            <ul className="space-y-2">
              {["入会月は無料で、12ヶ月プランなら月額1,980円", "お見合い料・成婚料がかからない", "性格分析にもとづく紹介を毎月2回受けられる", "入会時に公的身元証明書の提出と審査がある"].map((x) => (<li key={x} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-green-500 shrink-0">+</span>{x}</li>))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">注意点</h3>
            <ul className="space-y-2">
              {["途中退会しても日割り・払い戻しはない", "クーリングオフの適用はない（公式の記載）", "支払いはクレジットカードのみ", "独身証明書の提出は入会資格に記載がない"].map((x) => (<li key={x} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-red-400 shrink-0">-</span>{x}</li>))}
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

        <A8Banner ad="angel" />

        <section className="mb-12">
          <h2 className="text-lg font-light mb-4 tracking-widest">あわせて確認したいページ</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/review/ensports/" className="text-[#A08447] underline">エンスポーツ（スポーツで繋がる恋活・婚活マッチングアプリ）の評判・料金</Link></li>
            <li><Link href="/review/photojoy/" className="text-[#A08447] underline">Photojoy（婚活用プロフィール写真の撮影）の評判・料金</Link></li>
            <li><Link href="/compare/online/" className="text-[#A08447] underline">オンライン結婚相談所の比較</Link></li>
            <li><Link href="/compare/cheap/" className="text-[#A08447] underline">安い結婚相談所を1年総額で比較する</Link></li>
          </ul>
        </section>
        <AuthorBox />
      </article>
    </>
  );
}

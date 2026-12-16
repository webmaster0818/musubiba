import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 2026-12-14 新設（受け皿・A8提携：Photojoy）。料金・規約・運営会社は https://photojoy.jp/ ・/help/tradelaw ・/help/agreement で 2026-12-14 に確認。
const CHECKED = "2026年12月16日";
const ext = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

export const metadata = {
  title: "Photojoy（フォトジョイ）の評判・料金｜マッチングアプリ・婚活用プロフィール写真の出張撮影を公式で確認【2026年12月確認】",
  description:
    "マッチングアプリ・結婚相談所向けのプロフィール写真撮影サービスPhotojoy（株式会社アルファブル）の料金（14,300円〜・税込）、撮影内容、再撮影保証の条件、キャンセル・返金のルールを2026年12月16日に公式サイトで確認しました。",
};

const overview: Record<string, string> = {
  "サービス名": "Photojoy（フォトジョイ）",
  "内容": "マッチングアプリ・結婚相談所向けプロフィール写真の出張撮影",
  "料金": "14,300円〜67,100円（税込・プランにより異なる）",
  "納品": "撮影日から3営業日以内（Googleフォトで納品）",
  "支払方法": "クレジットカード・コンビニ決済",
  "運営会社": "株式会社アルファブル（運営責任者：香美 惇）",
  "所在地": "東京都中野区中央3丁目20−2",
  "問い合わせ": "050-1722-7940（平日10:00〜19:00）",
  "公式サイト": "https://photojoy.jp/",
};

const faqs = [
  { q: "Photojoyの料金はいくらですか？", a: "2026年12月16日に公式サイトで確認した料金（税込）は、オールスマホ14,300円・一眼×スマホの定番プラン17,600円・プロフ作成20,900円・コーディネート36,300円・ヘアメイク36,300円・コンプリート67,100円です。オプションは3,300円〜6,600円です。" },
  { q: "撮影後にマッチングが増えなかったらどうなりますか？", a: "公式トップには、撮影後にマッチング数が増えなかった場合は同じプランで無償再撮影する保証が掲載されています。撮影前日22時までに専用フォームで事前申請し、納品された写真をメイン写真に設定して1ヶ月間アプリを使うことが条件です。" },
  { q: "キャンセルはいつまで無料ですか？", a: "利用規約では、撮影日の4日前までのキャンセルは全額返金（コンビニ決済の場合を除く）、3日前〜当日は返金なしと定められています。コンビニ決済を選んだ場合は、4日前まででも返金されません。" },
  { q: "結婚相談所のお見合い写真にも使えますか？", a: "公式サイトでは、撮影用途（マッチングアプリ・結婚相談所）に合わせてプランを選べると案内しています。相談所によっては写真の規定がある場合があるため、入会先に確認してから予約することをおすすめします。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function PhotojoyReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "Photojoy" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          Photojoy（フォトジョイ）の評判・料金｜マッチングアプリ・婚活用のプロフィール写真を出張撮影するサービス
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金・プラン・キャンセル規定・運営会社を{CHECKED}に<a href="https://photojoy.jp/" {...ext} className="underline">公式サイト</a>で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />Photojoyの特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんなサービスか</strong>：マッチングアプリや結婚相談所に載せるプロフィール写真を、カメラマンが出張して撮影するサービスです。運営は株式会社アルファブル（東京都中野区）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：スマホ撮影のみのプランが<strong>14,300円</strong>、一眼×スマホの定番プランが<strong>17,600円</strong>（いずれも税込・{CHECKED}公式確認）。服の買い物同行やヘアメイクつきのプランもあります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>保証</strong>：撮影後にマッチング数が増えなかった場合の無償再撮影の保証があります（撮影前日22時までの事前申請が必要）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>注意点</strong>：撮影日の3日前以降のキャンセルは返金されません。コンビニ決済の場合は4日前まででも返金されません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：プロフィール写真を用意できずに婚活が進まない方、自撮りではなく自然な他撮り写真を用意したい方に適しています。</span></li>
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
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">撮影プランと料金（税込）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式サイトのトップには、撮影用途（マッチングアプリ・結婚相談所）や予算に合わせて選べる次のプランが掲載されています。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
              <thead><tr className="bg-[#FAF7F2]"><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">プラン</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">料金（税込）</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">所要時間</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">納品枚数</th></tr></thead>
              <tbody>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">Photojoy定番（一眼×スマホ）</td><td className="px-4 py-3">17,600円</td><td className="px-4 py-3">45分以内</td><td className="px-4 py-3">35枚</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">オールスマホ</td><td className="px-4 py-3">14,300円</td><td className="px-4 py-3">45分以内</td><td className="px-4 py-3">30枚</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">プロフ作成</td><td className="px-4 py-3">20,900円</td><td className="px-4 py-3">45分以内</td><td className="px-4 py-3">35枚</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">コーディネート（買い物同行つき）</td><td className="px-4 py-3">36,300円</td><td className="px-4 py-3">約4時間</td><td className="px-4 py-3">35枚</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">ヘアメイク</td><td className="px-4 py-3">36,300円</td><td className="px-4 py-3">約4時間</td><td className="px-4 py-3">35枚</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">コンプリート</td><td className="px-4 py-3">67,100円</td><td className="px-4 py-3">約6時間</td><td className="px-4 py-3">35枚</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">オプションとして、あんしん振替（撮影当日までリスケ可）4,400円・全データ納品4,400円・スピード納品（翌営業日以内）3,300円・顔と肌補正4,400円・撮影前の服装相談4,400円・最高の1枚を選定6,600円・プロフ作成4,400円・恋愛相談3,300円・スマホ撮影データ増量（5枚）4,400円が掲載されています（いずれも税込）。撮影場所までの交通費や、コーディネートで購入した衣類の代金は利用者の負担です（特定商取引法に基づく表記）。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://photojoy.jp/" {...ext} className="underline">Photojoy 公式トップ</a>・<a href="https://photojoy.jp/help/tradelaw" {...ext} className="underline">特定商取引法に基づく表記</a>（{CHECKED}確認）。料金は時期により変わることがあるため、予約時の画面でご確認ください。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">撮影の内容と保証</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">撮影は「一眼×スマホのハイブリッド撮影」で、一眼カメラとスマホそれぞれで正面の笑顔・目線外し・全身の計6構図を撮ると案内されています。写真は撮影日から3営業日以内にGoogleフォトで納品されます（特定商取引法に基づく表記）。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式トップには「撮影後にマッチング数が増えなかった場合は無償で再撮影」する保証が掲載されています。撮影前日22時までの事前申請と、納品写真をメイン写真に設定して1ヶ月間アプリを使うことが条件です。対応するマッチングアプリとして、Pairs・with・Omiai・marrish・D3（旧Dine）・Goens・ENSPORTS・youbride・ブライダルネットが「公認」として掲載されています。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式トップに掲載されている実績の数値は、撮影実績47,646名（2026年11月時点）・利用後満足度95.2%（母数47,646名のうちサンプル10,257名）です。いずれもPhotojoyの自社集計で、算出の詳細は公式サイトに記載されている範囲にとどまります。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://photojoy.jp/" {...ext} className="underline">Photojoy 公式トップ</a>（{CHECKED}確認）。再撮影の詳しい適用条件は公式サイトでご確認ください。</p>
        </section>
        <section className="mb-12" id="cancel">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">キャンセル・返金のルール</h2>
          <ul className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li><strong>予約内容の変更</strong>：撮影日の4日前までは変更可能。3日前〜当日はキャンセル扱いになります。</li>
            <li><strong>キャンセル時の返金</strong>：撮影日の4日前までのキャンセルは全額返金（コンビニ決済の場合を除く）。コンビニ決済の場合は4日前まででも返金されません。3日前〜当日は決済方法を問わず返金されません。</li>
            <li><strong>遅刻</strong>：プランごとに定められた時間以上遅れた場合は当日キャンセル扱いとなり、返金されません。</li>
            <li><strong>支払方法</strong>：クレジットカード・コンビニ決済。</li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://photojoy.jp/help/agreement" {...ext} className="underline">利用規約</a>（キャンセル・遅刻の条項）・<a href="https://photojoy.jp/help/tradelaw" {...ext} className="underline">特定商取引法に基づく表記</a>（{CHECKED}確認）。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所の利用者にとっての使い道</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">結婚相談所では、お見合いの申し込みを受けるかどうかの判断にプロフィール写真が使われます。Photojoyの公式サイトは、プランを「撮影用途（マッチングアプリ or 結婚相談所）」に合わせて選べると案内しています。ただし、結婚相談所によっては提携する写真スタジオでの撮影を案内している場合や、写真の規定（背景・服装・枚数）がある場合があります。入会先の相談所に規定がないか確認してから予約すると安心です。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">当サイトはPhotojoyの利用者の口コミを独自に集めていません。公式サイトには利用者のインタビュー記事が掲載されていますが、掲載は公式の判断によるものです。</p>
        </section>

        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-green-50/50 rounded-xl p-6">
            <h3 className="font-medium text-green-800 mb-4 tracking-wider">メリット</h3>
            <ul className="space-y-2">
              {["料金・納品枚数・所要時間がプランごとに公開されている", "スマホ撮影を組み合わせ、他撮り風の写真もそろえられる", "マッチング数が増えなかった場合の無償再撮影の保証がある", "服の買い物同行・ヘアメイクつきのプランがある"].map((x) => (<li key={x} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-green-500 shrink-0">+</span>{x}</li>))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">注意点</h3>
            <ul className="space-y-2">
              {["撮影日の3日前以降のキャンセルは返金なし", "コンビニ決済は4日前まででも返金なし", "撮影場所までの交通費は利用者負担", "結婚相談所によっては写真の規定や提携スタジオがある"].map((x) => (<li key={x} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-red-400 shrink-0">-</span>{x}</li>))}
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

        <A8Banner ad="photojoy" />

        <section className="mb-12">
          <h2 className="text-lg font-light mb-4 tracking-widest">あわせて確認したいページ</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/review/ensports/" className="text-[#A08447] underline">エンスポーツ（スポーツで繋がる恋活・婚活マッチングアプリ）の評判・料金</Link></li>
            <li><Link href="/review/angel/" className="text-[#A08447] underline">エンジェル（性格分析で紹介する結婚情報サービス）の評判・料金</Link></li>
            <li><Link href="/compare/online/" className="text-[#A08447] underline">オンライン結婚相談所の比較</Link></li>
            <li><Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">結婚相談所の選び方</Link></li>
          </ul>
        </section>
        <AuthorBox />
      </article>
    </>
  );
}

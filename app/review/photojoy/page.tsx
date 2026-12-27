import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 2026-12-14 新設（受け皿・A8提携：Photojoy）。料金・規約・運営会社は https://photojoy.jp/ ・/help/tradelaw ・/help/agreement で 2026-12-14 に確認。
const CHECKED = "2026年12月27日";
const ext = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

export const metadata = {
  title: "Photojoy（フォトジョイ）の評判・料金｜マッチングアプリ・婚活用プロフィール写真の出張撮影を公式で確認【2026年12月確認】",
  description:
    "マッチングアプリ・結婚相談所向けのプロフィール写真撮影サービスPhotojoy（株式会社アルファブル）の料金（9,900円〜・税込）、結婚相談所プランの内容、再撮影保証の条件（結婚相談所は対象外）、公式アンケートの数値、キャンセル・返金のルールを2026年12月27日に公式サイトで確認しました。",
};

const overview: Record<string, string> = {
  "サービス名": "Photojoy（フォトジョイ）",
  "内容": "マッチングアプリ・結婚相談所向けプロフィール写真の出張撮影",
  "料金": "9,900円〜67,100円（税込・プランにより異なる。公式のプラン一覧に15プランを掲載）",
  "納品": "撮影日から3営業日以内（Googleフォトで納品）",
  "支払方法": "クレジットカード・コンビニ決済",
  "運営会社": "株式会社アルファブル（運営責任者：香美 惇）",
  "所在地": "東京都中野区中央3丁目20−2",
  "問い合わせ": "050-1722-7940（特定商取引法に基づく表記では平日10:00〜19:00。公式トップには土日祝9:30〜16:30も記載されており、公式サイト内で表記が異なります）",
  "公式サイト": "https://photojoy.jp/",
};

const faqs = [
  { q: "Photojoyの料金はいくらですか？", a: "2026年12月27日に公式サイトで確認した主なプランの料金（税込）は、オールスマホ14,300円・一眼×スマホの定番プラン17,600円・プロフ作成20,900円・コーディネート36,300円・ヘアメイク36,300円・コンプリート67,100円です。プラン一覧には、ライト9,900円（25分・一眼レフ10枚）・結婚相談所14,300円・スタンダード14,300円・モーニング18,700円・ナイト18,700円・アプリデビュー30,800円・プロフ＋コーデ41,800円・スタジオ50,600円・ヘアメイク＋コーデ56,100円も掲載されています。オプションは3,300円〜6,600円です。" },
  { q: "撮影後にマッチングが増えなかったらどうなりますか？", a: "公式トップには、撮影後にマッチング数が増えなかった場合は同じプランで無償再撮影する保証が掲載されています。撮影前日22時までに専用フォームで事前申請し、納品された写真をメイン写真に設定して1ヶ月間アプリを使うことが条件です。" },
  { q: "キャンセルはいつまで無料ですか？", a: "利用規約では、撮影日の4日前までのキャンセルは全額返金（コンビニ決済の場合を除く）、3日前〜当日は返金なしと定められています。コンビニ決済を選んだ場合は、4日前まででも返金されません。" },
  { q: "結婚相談所のお見合い写真にも使えますか？", a: "使えます。公式サイトのよくある質問では、結婚相談所に提出するお見合い写真向けに専用の「結婚相談所プラン」（14,300円・税込、撮影45分・一眼レフ10枚のうち2枚を修正加工）を案内しています。ただし、マッチング数が増えなかった場合の無償再撮影の保証は、結婚相談所での利用は対象外です。相談所によっては写真の規定がある場合があるため、入会先に確認してから予約することをおすすめします（2026年12月27日確認）。" },
  { q: "女性のカメラマンを指名できますか？", a: "通常のプランではカメラマンを指名できません。公式サイトでは、女性カメラマンを指名できる上位サービス「Photojoy エキスパート」を案内しています。撮影場所を自由に指定でき、最低50枚以上の全データと女性目線のフィードバックシートが納品されると記載されています。料金は、公式の「Photojoy エキスパート」のページで1時間24,750円（税込）と表示されています（2026年12月27日確認）。" },
  { q: "雨の日や撮影中の着替えはどうなりますか？", a: "公式トップのよくある質問では、雨天でも撮影できる場所を事前に調べているため基本的に雨天決行で、台風などが予想される場合は日時を再調整すると案内しています。トイレなどの個室を使う着替えは45分以上の撮影に限り1回までで、着替えの時間も撮影時間に含まれます。カフェでの撮影は、利用者自身が撮影許可を取った場合に限り対応するとされています（2026年12月27日確認）。" },
  { q: "撮影当日に現地で支払えますか？", a: "現地決済はできません。支払方法はクレジットカードとコンビニ決済で、デビットカード・プリペイドカードも利用できますが、一部で決済エラーになる可能性があると案内されています。コンビニ決済の場合、撮影日の4日前まででもキャンセル時に返金されない点にご注意ください（2026年12月27日確認）。" },
  { q: "撮影できる地域はどこですか？", a: "公式トップでは47都道府県で撮影できると案内しています。ただし、スタジオプランは東京（西新宿周辺）と大阪（福島駅周辺）、ヘアメイク＋コーデプランは東京・大阪、アプリデビュープランは東京・神奈川のみなど、プランによって対応地域が限られます（各プランの詳細ページ・2026年12月27日確認）。" },
  { q: "撮影後のサポートはありますか？", a: "公式トップでは、撮影した方限定の無料サービスとして、女性アドバイザーによる恋愛相談とマッチングアプリ攻略セミナーを案内しています。有料のアフターサポート「Photojoy NEXT」は月額13,200円〜で、Photojoyの利用者限定のサービスのため、初回から利用することはできません（2026年12月27日確認）。" },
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
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：スマホ撮影のみのプランが<strong>14,300円</strong>、一眼×スマホの定番プランが<strong>17,600円</strong>（いずれも税込・{CHECKED}公式確認）。最も安いライトプランは9,900円（25分・一眼レフ10枚）で、結婚相談所のお見合い写真向けの専用プラン（14,300円）もあります。服の買い物同行やヘアメイクつきのプランもあります。</span></li>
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
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式サイトのトップには、撮影用途（マッチングアプリ・結婚相談所）や予算に合わせて選べる主なプランとして、次の6プランが掲載されています。</p>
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
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式の「プラン一覧」には、上の6プランのほかに次のプランも掲載されています（当サイトが重複を除いて数えたところ、全15プランでした）。所要時間・納品枚数・撮影エリアは各プランの詳細ページの記載です。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[600px] text-sm border border-gray-100 rounded-lg overflow-hidden">
              <thead><tr className="bg-[#FAF7F2]"><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">プラン</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">料金（税込）</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">所要時間</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">納品枚数</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">撮影エリア</th></tr></thead>
              <tbody>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">ライト</td><td className="px-4 py-3">9,900円</td><td className="px-4 py-3">25分</td><td className="px-4 py-3">一眼レフ10枚</td><td className="px-4 py-3">47都道府県</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">結婚相談所</td><td className="px-4 py-3">14,300円</td><td className="px-4 py-3">45分</td><td className="px-4 py-3">一眼レフ10枚（うち2枚はニキビ・シミ・シワなどを修正）</td><td className="px-4 py-3">47都道府県</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">スタンダード</td><td className="px-4 py-3">14,300円</td><td className="px-4 py-3">45分</td><td className="px-4 py-3">一眼レフ30枚</td><td className="px-4 py-3">47都道府県</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">モーニング</td><td className="px-4 py-3">18,700円</td><td className="px-4 py-3">45分</td><td className="px-4 py-3">一眼レフ30枚＋スマホ5枚</td><td className="px-4 py-3">47都道府県</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">ナイト</td><td className="px-4 py-3">18,700円</td><td className="px-4 py-3">45分</td><td className="px-4 py-3">スマホ10枚（うち5枚を修正）</td><td className="px-4 py-3">47都道府県</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">アプリデビュー</td><td className="px-4 py-3">30,800円</td><td className="px-4 py-3">撮影45分＋デート練習・アプリ相談 計90分（別日）</td><td className="px-4 py-3">一眼レフ30枚＋スマホ5枚</td><td className="px-4 py-3">東京・神奈川</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">プロフ＋コーデ</td><td className="px-4 py-3">41,800円</td><td className="px-4 py-3">4時間</td><td className="px-4 py-3">一眼レフ30枚＋スマホ5枚</td><td className="px-4 py-3">47都道府県</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">スタジオ</td><td className="px-4 py-3">50,600円</td><td className="px-4 py-3">45分</td><td className="px-4 py-3">一眼レフ30枚＋スマホ5枚</td><td className="px-4 py-3">東京（西新宿周辺）・大阪（福島駅周辺）</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">ヘアメイク＋コーデ</td><td className="px-4 py-3">56,100円</td><td className="px-4 py-3">計6時間（2日間）</td><td className="px-4 py-3">一眼レフ30枚＋スマホ5枚</td><td className="px-4 py-3">東京・大阪</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://photojoy.jp/" {...ext} className="underline">Photojoy 公式トップ</a>・<a href="https://photojoy.jp/products/list" {...ext} className="underline">プラン一覧</a>・各プランの詳細ページ・<a href="https://photojoy.jp/help/tradelaw" {...ext} className="underline">特定商取引法に基づく表記</a>（{CHECKED}確認）。料金は時期により変わることがあるため、予約時の画面でご確認ください。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">撮影の内容と保証</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">撮影は「一眼×スマホのハイブリッド撮影」で、一眼カメラとスマホそれぞれで正面の笑顔・目線外し・全身の計6構図を撮ると案内されています。写真は撮影日から3営業日以内にGoogleフォトで納品されます（特定商取引法に基づく表記）。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式トップには「撮影後にマッチング数が増えなかった場合は無償で再撮影」する保証が掲載されています。撮影前日22時までの事前申請と、納品写真をメイン写真に設定して1ヶ月間アプリを使うことが条件です。公式の「無償再撮影のお申込み条件」では、写真を変えてから1ヶ月間のマッチング数が撮影前の1ヶ月間より1つも増えなかった場合（例：撮影前10人→撮影後9人以下）に限り、1撮影プランにつき1回まで再撮影するとしています。<strong>結婚相談所は「マッチング」の定義が異なるため対象外</strong>で、再撮影の代わりに返金することもできないと明記されています。対応するマッチングアプリとして、Pairs・with・Omiai・marrish・D3（旧Dine）・Goens・ENSPORTS・youbride・ブライダルネットが「公認」として掲載されています。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式トップに掲載されている実績の数値は、撮影実績47,646名（2026年11月時点）・利用後満足度95.2%（母数47,646名のうちサンプル10,257名）です。いずれもPhotojoyの自社集計で、算出の詳細は公式サイトに記載されている範囲にとどまります。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式トップの「撮影の成果」には、撮影後アンケートの回答者のうち「プロフィール写真を変えたときにいいねが増えた」と回答した人が71.0%、「Photojoyでイメージ通りに写真を撮れた」が94.2%、「カメラマンと話しやすかった」が97.9%と掲載されています。また、公式コラム「Photojoy（フォトジョイ）の評判・口コミ」（2026年12月4日掲載）では、撮影後アンケート（2021年8月〜2026年11月・回答14,886件）での担当カメラマンへの満足度が5点満点中4.77点、満足度が5段階中2以下だった方が全体の1.6%（244件）、撮影前カウンセリングの回答のうちPhotojoyの利用が2回目以上の方が7.4%と公表されています。いずれも公式サイトの自社調査で、回答率や集計の詳しい方法は示されていないため、目安としてご覧ください。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://photojoy.jp/" {...ext} className="underline">Photojoy 公式トップ</a>・<a href="https://photojoy.jp/topics/203/" {...ext} className="underline">無償再撮影のお申込み条件</a>・<a href="https://photojoy.jp/topics/238/" {...ext} className="underline">公式コラム「Photojoy（フォトジョイ）の評判・口コミ」</a>（{CHECKED}確認）。再撮影の詳しい適用条件は公式サイトでご確認ください。</p>
        </section>
        <section className="mb-12" id="cancel">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">キャンセル・返金のルール</h2>
          <ul className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li><strong>予約内容の変更</strong>：撮影日の4日前までは変更可能。3日前〜当日はキャンセル扱いになります。</li>
            <li><strong>キャンセル時の返金</strong>：撮影日の4日前までのキャンセルは全額返金（コンビニ決済の場合を除く）。コンビニ決済の場合は4日前まででも返金されません。3日前〜当日は決済方法を問わず返金されません。</li>
            <li><strong>遅刻</strong>：各プランの詳細ページでは、25分の撮影（ライトプラン）は5分以上、それ以外の撮影は15分以上遅れると自動キャンセルになると案内されています。利用規約では、この時間以上遅れた場合は遅れる旨を連絡しても当日キャンセル扱いとなり、返金されません。</li>
            <li><strong>日程変更の手数料</strong>：オプション「あんしん振替」（4,400円）のページには、撮影予定日の3日前以内の日程変更には変更手数料5,500円がかかり、あんしん振替を付けると手数料なしで変更できると記載されています。一方、利用規約では3日前〜当日の変更はキャンセル扱いと定められており、公式サイト内で記載が異なります。直前に日程を変える可能性がある方は、予約前に問い合わせて確認することをおすすめします。</li>
            <li><strong>支払方法</strong>：クレジットカード・コンビニ決済。</li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://photojoy.jp/help/agreement" {...ext} className="underline">利用規約</a>（キャンセル・遅刻の条項）・<a href="https://photojoy.jp/help/tradelaw" {...ext} className="underline">特定商取引法に基づく表記</a>（{CHECKED}確認）。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所の利用者にとっての使い道</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">結婚相談所では、お見合いの申し込みを受けるかどうかの判断にプロフィール写真が使われます。Photojoyの公式サイトは、プランを「撮影用途（マッチングアプリ or 結婚相談所）」に合わせて選べると案内しており、よくある質問では、結婚相談所に提出するお見合い写真向けに専用の「結婚相談所プラン」を案内しています。結婚相談所プランは14,300円（税込）で、撮影45分・一眼レフで撮影した写真10枚の納品に、ニキビやシミ・シワなどを修正する加工2枚が含まれます（加工データは専用フォームの提出後5営業日以内に納品）。なお、撮影後にマッチング数が増えなかった場合の無償再撮影の保証は、結婚相談所での利用は対象外と規定されています。公式コラムが公表している撮影前カウンセリングの自社集計（2021年7月〜2026年12月・32,103件）では、写真の使い道を結婚相談所とした方は9%（マッチングアプリは88%）でした。ただし、結婚相談所によっては提携する写真スタジオでの撮影を案内している場合や、写真の規定（背景・服装・枚数）がある場合があります。入会先の相談所に規定がないか確認してから予約すると安心です。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">当サイトはPhotojoyの利用者の口コミを独自に集めていません。公式サイトには利用者のインタビュー記事や、撮影後アンケートの感想が掲載されていますが、感想は「2022年3月〜2026年11月の回答のうち、掲載に同意し感想を書いた1,898件」からPhotojoyが選んだものと説明されており、掲載は公式の判断によるものです。同じ公式コラムでは、満足度が5段階中2以下だった方の感想に多かった理由として「会話や声かけが少なかった」「ポーズの指示が少なかった」を挙げ、希望は撮影前カウンセリングで伝えるよう案内しています。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://photojoy.jp/products/detail/494" {...ext} className="underline">結婚相談所プラン</a>・<a href="https://photojoy.jp/topics/203/" {...ext} className="underline">無償再撮影のお申込み条件</a>・<a href="https://photojoy.jp/topics/238/" {...ext} className="underline">公式コラム「Photojoy（フォトジョイ）の評判・口コミ」</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-green-50/50 rounded-xl p-6">
            <h3 className="font-medium text-green-800 mb-4 tracking-wider">メリット</h3>
            <ul className="space-y-2">
              {["料金・納品枚数・所要時間がプランごとに公開されている", "結婚相談所のお見合い写真向けの専用プラン（14,300円・加工2枚つき）がある", "スマホ撮影を組み合わせ、他撮り風の写真もそろえられる", "マッチングアプリ利用者には、マッチング数が増えなかった場合の無償再撮影の保証がある", "女性カメラマンを指名できる上位サービス（Photojoy エキスパート）がある", "服の買い物同行・ヘアメイクつきのプランがある"].map((x) => (<li key={x} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-green-500 shrink-0">+</span>{x}</li>))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">注意点</h3>
            <ul className="space-y-2">
              {["無償再撮影の保証は結婚相談所での利用は対象外", "撮影日の3日前以降のキャンセルは返金なし", "コンビニ決済は4日前まででも返金なし", "撮影場所までの交通費は利用者負担", "スタジオ・ヘアメイク＋コーデなど一部のプランは対応地域が限られる", "結婚相談所によっては写真の規定や提携スタジオがある"].map((x) => (<li key={x} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-red-400 shrink-0">-</span>{x}</li>))}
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

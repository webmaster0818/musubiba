import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 2026-12-14 新設（受け皿・A8提携：エンスポーツ）。料金・機能・運営会社は https://www.ensports.com/ ・/pricing ・/terms/law/ ・corp.ensports.com/company で 2026-12-14 に確認。
// 2026-12-27 受け皿強化（ukezara-audit 12/20 差分）：上記に加え /story-explanation・support.ensports.com（mission-to-free-messages・supokatsu・point・age-verification・sakura・safety・how-to-withdraw・cancel-subscription）・App Store（id6471079989）で 2026-12-27 に再確認。App Store の RSS は robots（Disallow: /*/rss/*）のため取得していない。
const CHECKED = "2026年12月27日";
const ext = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

export const metadata = {
  title: "エンスポーツ（ENSPORTS）の評判・料金｜スポーツで繋がる恋活・婚活マッチングアプリを公式で確認【2026年12月確認】",
  description:
    "スポーツ好きの恋活・婚活マッチングアプリ「エンスポーツ（ENSPORTS）」（株式会社エンスポーツ）の料金（男性1ヶ月4,500円〜・女性無料）、V.I.Pプラン・ポイントの料金、機能、年齢層、本人確認、退会方法を2026年12月27日に公式サイトとApp Storeで確認しました。",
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
  "App Store評価": "★4.46（1,704件・2026年12月27日時点のApp Store表示）",
  "公式サイト": "https://www.ensports.com/",
};

const faqs = [
  { q: "エンスポーツの料金はいくらですか？", a: "2026年12月27日に公式サイトで確認した男性有料会員の料金（税込）は、1ヶ月4,500円・3ヶ月10,800円・6ヶ月14,800円・12ヶ月21,800円です。女性は本人確認後、基本機能を無料で使えます。料金はすべてアプリ内購入です。" },
  { q: "スポーツをしていなくても使えますか？", a: "公式のよくあるご質問では「ご利用いただけます」と案内されています。自分でプレイしている競技に限らず、観るのが好きなスポーツや、これから始めたいスポーツも選べます。" },
  { q: "エンスポーツはどんな年齢層が多いですか？", a: "公式サイトに掲載されている年齢層は、20代43.2%・30代34.4%・40代13.8%・50代5.1%（2026年8月時点）です。" },
  { q: "退会すれば料金は止まりますか？", a: "止まりません。公式サイトでは、退会と自動更新の停止は別の操作で、退会やアプリの削除だけでは購読は停止されないと案内されています。App StoreまたはGoogle Playで自動更新を停止してください。" },
  { q: "いいねは無料で送れますか？", a: "いいねは1回につき1ポイントを使います。ポイントは毎日のログインボーナス（無料会員は1日10ポイント、男性有料会員と本人確認済みの女性は1日20ポイント）で無料でもらえるほか、10ポイント150円から購入できます（2026年12月27日 公式の料金プラン・ヘルプで確認）。ログインでもらえるボーナスポイントの有効期限は60日間です。" },
  { q: "本人確認にはどの書類が使えますか？", a: "公式ヘルプでは、運転免許証、パスポート（2020年2月3日以前に申請した日本国発行のものに限る）、マイナンバーカード（通知カードは不可）、在留カード、特別永住者証明書、運転経歴証明書（2012年4月1日以降の発行に限る）の6種類が案内されています。健康保険証と資格確認書は使えません。審査はLiquid社のeKYCで行われ、通常は数分〜30分以内に完了すると案内されています（2026年12月27日確認）。" },
  { q: "サクラや業者はいますか？", a: "公式ヘルプでは「サクラは存在しません」としたうえで、他サイトへ誘導する業者やマルチ商法の勧誘者は一時的に発生してしまうのが現状だと説明しています。運営は毎日パトロールを行い、違反者を強制退会・凍結にしています。利用者にも、信頼できるまではLINEなど外部の連絡先を交換せず、アプリ内でやり取りするよう求めています（2026年12月27日確認）。" },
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
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">登録・お相手検索・マッチングは男女とも無料です。いいねは1回1ポイントを使いますが、ポイントは毎日のログインボーナスで無料でももらえます（詳しくは下の「ポイント」の表をご覧ください）。女性は本人確認後、基本機能をすべて無料で使えます。男性はメッセージの送受信を続けるために有料会員への登録が必要で、料金は次のとおりです。</p>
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
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">料金はすべてアプリ内購入で、Webでの購入はできません。支払いはiOSはApple、AndroidはGoogleの決済となり、特定商取引法に基づく表示では「サービス利用料金の返金は、サービスの性質上いかなる場合も行いません」と記載されています。男性の無料会員は、メッセージの送信が1通目のみで、メッセージの閲覧はできません。このほか男女共通のオプションとして「V.I.Pプラン」「プライベートモード」があります（下表）。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.ensports.com/pricing" {...ext} className="underline">料金プラン</a>・<a href="https://www.ensports.com/terms/law/" {...ext} className="underline">特定商取引法に基づく表示</a>（{CHECKED}確認）。公式には「記載されている料金は通常料金です。実際に適用される金額は、購入手続の際に画面に表示されます」とあります。</p>

          <h3 className="text-base font-medium mt-8 mb-3 text-[#2C2C2C]">オプションプラン（男女共通・税込）</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
              <thead><tr className="bg-[#FAF7F2]"><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">期間</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">V.I.Pプラン</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">プライベートモード</th></tr></thead>
              <tbody>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">1ヶ月</td><td className="px-4 py-3">3,900円</td><td className="px-4 py-3">2,500円</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">3ヶ月</td><td className="px-4 py-3">9,380円（3,126円/月）</td><td className="px-4 py-3">6,000円（2,000円/月）</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">6ヶ月</td><td className="px-4 py-3">12,800円（2,133円/月）</td><td className="px-4 py-3">8,280円（1,380円/月）</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">12ヶ月</td><td className="px-4 py-3">18,800円（1,566円/月）</td><td className="px-4 py-3">12,000円（1,000円/月）</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">V.I.Pプランでは、メッセージの既読確認、ログイン状態を隠すオフラインモード、いいね数・新規登録順での並べ替え、絞り込み検索の強化、お相手のいいね数の閲覧が使えます。公式には「有料会員の基本機能は、V.I.Pプランのみでは開放されません」とあり、男性がメッセージを続けるには有料会員への登録が別に必要です。プライベートモードは、自分からいいねしたお相手とマッチング済みのお相手にだけプロフィールを表示する機能です。</p>

          <h3 className="text-base font-medium mt-8 mb-3 text-[#2C2C2C]">男性の無料会員と有料会員でできること</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
              <thead><tr className="bg-[#FAF7F2]"><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">機能</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">無料会員</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">有料会員</th></tr></thead>
              <tbody>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">いいね・お相手検索・マッチング</td><td className="px-4 py-3">可</td><td className="px-4 py-3">可</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">足あと確認</td><td className="px-4 py-3">時間制限あり</td><td className="px-4 py-3">可（期限なし）</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">メッセージ送信</td><td className="px-4 py-3">1通目のみ</td><td className="px-4 py-3">送受信無制限</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">メッセージ閲覧</td><td className="px-4 py-3">不可（返信が来たかどうかのみ確認可）</td><td className="px-4 py-3">可</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">ログインボーナス</td><td className="px-4 py-3">1日10ポイント</td><td className="px-4 py-3">1日20ポイント</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">音声・ビデオ通話</td><td className="px-4 py-3">不可</td><td className="px-4 py-3">可</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">スポ活の募集</td><td className="px-4 py-3">不可</td><td className="px-4 py-3">可</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">女性は本人確認を済ませると、上表の有料会員と同じ基本機能（ログインボーナス1日20ポイントを含む）を0円で使えます。メッセージの送受信には、男女とも公的書類による本人確認が必要です。</p>

          <h3 className="text-base font-medium mt-8 mb-3 text-[#2C2C2C]">ポイント（いいね・みてね）</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
              <thead><tr className="bg-[#FAF7F2]"><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">使い道</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">消費ポイント</th></tr></thead>
              <tbody>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">いいね</td><td className="px-4 py-3">1ポイント</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">メッセージ付きいいね</td><td className="px-4 py-3">10ポイント</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">みてね（いいね済みのお相手に再アピール・72時間優先表示）</td><td className="px-4 py-3">10ポイント</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">メッセージ付きみてね</td><td className="px-4 py-3">20ポイント</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">購入できるポイントは10ポイント150円・50ポイント750円・100ポイント1,500円・200ポイント3,000円・300ポイント4,500円・600ポイント9,000円・1,000ポイント15,000円（税込）です。当サイトで計算したところ、どの量でも1ポイントあたり15円で、まとめ買いによる割引はありません。ログインボーナスでもらえるボーナスポイントは有効期限が60日間で、購入したポイントより先に消費されます。ログインボーナスだけで、1日あたりいいね10回分（男性有料会員・本人確認済みの女性は20回分）に相当します（当サイト計算・目安）。</p>

          <h3 className="text-base font-medium mt-8 mb-3 text-[#2C2C2C]">男性の無料会員向けのお試し（かんたん条件クリアでメッセージし放題）</h3>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式ヘルプによると、男性の無料会員のマイページには「かんたん条件クリアでメッセージし放題」のバナーが表示されます。専用ページで条件（ミッション）を達成すると、達成内容に応じて有料会員のお試し期間がもらえます。お試し期間が終わっても自動で課金されることはなく、無料会員に戻ります。au・docomo・softbankのいずれかのキャリア決済が使える端末が対象で、楽天モバイルなどキャリア決済が使えない端末では利用できないと案内されています。メッセージし放題を使うには、別に本人確認も必要です。</p>

          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">有料会員・V.I.Pプラン・プライベートモードは、選んだ期間ごとに自動更新されます。停止は、利用期間が終わる24時間以上前に各ストアで手続きします。プランを途中で変更する方法はなく、解約して期限が切れてから再加入する必要があります。料金プランのページには「原則として返金はいたしません。購入の取消と返金の申請窓口は購入した各ストアです」と記載されています。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.ensports.com/pricing" {...ext} className="underline">料金プラン</a>・<a href="https://support.ensports.com/point/" {...ext} className="underline">「ポイント」について</a>・<a href="https://support.ensports.com/mission-to-free-messages/" {...ext} className="underline">「かんたん条件クリアでメッセージし放題」キャンペーンについて</a>・<a href="https://support.ensports.com/cancel-subscription/" {...ext} className="underline">サブスクリプションを解約する方法</a>（{CHECKED}確認）。料金は通常料金で、実際の金額は購入画面に表示されます。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">スポーツで繋がるための機能</h2>
          <ul className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li><strong>スポーツタグ</strong>：興味のあるスポーツやアクティビティをプロフィールに設定する機能。球技・陸上・武道・格闘技・水中/水上などの区分があり、ウォーキング・登山・フィッシングなども選べます。観るのが好きなスポーツや、これから始めたいスポーツも設定できます。</li>
            <li><strong>SPTI</strong>：ふたりとも登録していると、お相手のプロフィールを開いたときに共通点が表示されます。</li>
            <li><strong>スポ活</strong>：観戦やプレイ、スポーツトークなど、一緒に楽しみたい活動を募集できる機能です。閲覧と応募はどなたでもできますが、募集できるのは本人確認を済ませた女性と有料会員の男性です。同時に出せる募集は1件までで、募集は公開から30日で自動的に終了します。応募者の中から1人を選ぶとマッチングが成立します。成立後にメッセージを続けるには、男性は本人確認と有料会員への登録、女性は本人確認が必要です。</li>
            <li><strong>サクッとWALK</strong>：マッチングしたお相手を30分のお散歩・ウォーキング・ジョギングに誘える機能。</li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.ensports.com/" {...ext} className="underline">エンスポーツ 公式トップ</a>・<a href="https://www.ensports.com/pricing" {...ext} className="underline">料金プラン</a>・<a href="https://support.ensports.com/supokatsu/" {...ext} className="underline">「スポ活」について</a>（{CHECKED}確認）。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">安全面と利用者層</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式サイトでは、インターネット異性紹介事業の届出（受理番号1012301734）、電気通信事業の届出（J-5-842）、TRUSTe認証の取得が掲載されています。メッセージのやり取りには公的書類による本人確認が必須で、高校生を除く18歳以上の独身者が登録でき、既婚者は利用できません。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式トップのよくある質問に掲載されている年齢層は、20代43.2%・30代34.4%・40代13.8%・50代5.1%（2026年8月時点）です。月間のマッチ組数は「約10万組（2025年7月〜2025年11月のマッチング数から算出）」と掲載されています。正式サービス開始日は2024年7月3日です。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4"><strong>本人確認</strong>：本人確認には、Liquid社のeKYCシステムが使われています。使える書類は、運転免許証、パスポート（2020年2月3日以前に申請した日本国発行のものに限る）、マイナンバーカード（通知カードは不可）、在留カード、特別永住者証明書、運転経歴証明書（2012年4月1日以降の発行に限る）の6種類です。健康保険証と資格確認書は使えません。書類を提出すると、通常は数分〜30分以内に審査が完了します。提出した画像は、審査が終わってから一定時間後にすべて削除されると案内されています。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4"><strong>監視体制</strong>：公式ヘルプでは、24時間365日オペレーターが監視していると案内されています。監視の内容は、プロフィール画像・趣味画像のチェック、悪質な会員の強制退会、不快な文章や公序良俗に反する内容の削除です。マルチ商法・ネットワークビジネスなどの勧誘は禁止されています。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4"><strong>サクラ・業者</strong>：公式ヘルプでは、基本が月額制のためサクラを雇う必要はなく「サクラは存在しません」と説明しています。一方で、他の出会い系サイトへ誘導する業者やマルチ業者は一時的に発生してしまうのが現状だとも書かれており、利用者にも自衛を求めています。公式が挙げている注意点は、翻訳したような自己紹介文、加工が強い写真、LINEへ誘導したうえで外部のアプリやサイトへ誘う手口です。当サイトでは、お相手を信頼できるまではアプリ内でやり取りし、不審なユーザーは通報機能で報告することをおすすめします。</p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">エンスポーツは、会員同士が自分で検索・いいねをして出会うマッチングアプリです。結婚相談所のように担当者がお相手を紹介したり、独身証明書の提出を求めたりするサービスではありません。結婚を前提にした出会いを重視する場合は、結婚相談所と比べて選ぶことをおすすめします。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.ensports.com/" {...ext} className="underline">エンスポーツ 公式トップ</a>・<a href="https://support.ensports.com/age-verification/" {...ext} className="underline">本人確認の流れ</a>・<a href="https://support.ensports.com/safety/" {...ext} className="underline">安全性について</a>・<a href="https://support.ensports.com/sakura/" {...ext} className="underline">サクラ・業者について</a>（{CHECKED}確認）。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">退会と自動更新の停止</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">退会はマイページの設定から手続きできます。公式サイトでは「退会と自動更新の停止は別の操作です。退会やアプリの削除だけでは購読は停止されません」と案内されています。有料会員の方は、退会前にApp StoreまたはGoogle Playで自動更新を停止してください。</p>
          <ol className="list-decimal pl-5 space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>アプリを起動し、画面下部の「マイページ」をタップします。</li>
            <li>画面上部の歯車マークをタップし、設定ページ下部の「退会」を開きます。</li>
            <li>有料会員などのサブスクリプションを使っている場合は、「停止方法はこちら」から停止の手続きを済ませ、「確認しました」にチェックを入れて「退会手続きへすすむ」をタップします。</li>
            <li>アンケートのすべての項目に回答して「次へ」をタップします。</li>
            <li>最後の確認画面で「退会する」をタップし、「退会が完了いたしました」と表示されれば完了です。</li>
          </ol>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">退会すると、所持しているポイントと、いいね・マッチング・メッセージなどの履歴はすべて失われます。電話番号やメールアドレスを含む登録情報は退会と同時に削除され、アカウントは復旧できません。一時的に休みたい場合は、退会せずにプロフィールを非公開にできる「休憩モード」も用意されています。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.ensports.com/" {...ext} className="underline">エンスポーツ 公式トップ（よくあるご質問）</a>・<a href="https://support.ensports.com/how-to-withdraw/" {...ext} className="underline">退会の方法</a>（{CHECKED}確認）。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">カップル成立・結婚時のギフト（カップルストーリー）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">エンスポーツでは、アプリで出会ってカップルになった方の体験談（カップルストーリー）を募集しています。掲載が決まった場合のギフトは次のとおりです（{CHECKED}公式確認）。</p>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li><strong>カップル成立の場合</strong>：掲載決定でAmazonギフト券2万円分、オンラインインタビューに協力すると1万円分を追加。</li>
            <li><strong>結婚が決まった場合</strong>：掲載決定でAmazonギフト券3万円分、オンラインインタビューに協力すると2万円分を追加（最大5万円分）。</li>
            <li>希望者には、カップルフォトの撮影が無料で付きます（協力：Photojoy）。</li>
          </ul>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">応募した写真や内容は、エンスポーツのWebサイトやSNSなどに掲載されます。撮影を担当するPhotojoyについては、<Link href="/review/photojoy/" className="text-[#A08447] underline">Photojoyの評判・料金</Link>のページで紹介しています。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.ensports.com/story-explanation" {...ext} className="underline">カップルストーリーへのご応募</a>（{CHECKED}確認）。</p>
        </section>
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">App Storeの評価の内訳（当サイト集計）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">2026年12月27日時点のApp Storeでの評価は★4.46（1,704件）です。App Storeの製品ページに表示されている星の数ごとの件数をもとに、当サイトで割合を計算しました。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
              <thead><tr className="bg-[#FAF7F2]"><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">評価</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">件数</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">割合（当サイト計算）</th></tr></thead>
              <tbody>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">★5</td><td className="px-4 py-3">1,294件</td><td className="px-4 py-3">75.9%</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">★4</td><td className="px-4 py-3">147件</td><td className="px-4 py-3">8.6%</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">★3</td><td className="px-4 py-3">129件</td><td className="px-4 py-3">7.6%</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">★2</td><td className="px-4 py-3">25件</td><td className="px-4 py-3">1.5%</td></tr>
                <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3">★1</td><td className="px-4 py-3">109件</td><td className="px-4 py-3">6.4%</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">★4以上が約85%を占める一方、★1も6.4%あります。これはiOS版だけの、配信開始（2024年1月）からの累計の評価で、文章のない星だけの評価も含みます。Android版（Google Play）や最近の傾向とは異なる可能性があるため、目安としてご覧ください。</p>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://apps.apple.com/jp/app/id6471079989" {...ext} className="underline">App Store「マッチングアプリ エンスポーツ」</a>（{CHECKED}確認・バージョン2.15.6）。</p>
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

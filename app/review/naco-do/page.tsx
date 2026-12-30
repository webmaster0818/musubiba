import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { feeOf, yen, checkedByDate, rateCheckedOn } from "@/data/fees";
import FeePosition from "@/components/FeePosition";
import AuthorBox from "@/components/AuthorBox";
import A8Banner from "@/components/A8Banner";
import FlowGuide from "@/components/FlowGuide";
import ReviewFacts from "@/components/ReviewFacts";
import ReviewExtra from "@/components/ReviewExtra";

// 2026-12-31: 公式トップ・/price・/premium の料金画像で照合（初期費用・月会費・成婚料・お祝い金は変更なし）。のりかえ割（初期費用33,000円引き・公式LINEで随時）は
// シンプルプランの料金画像（08_Price02_Simple_Full_20261116.png）に記載あり＝12/18 の「記載なし」を是正。利用規約（/tos）は12/18確認のまま。
const CHECKED = "2026年12月31日";

export const metadata = {
  title: "naco-do（ナコード）の口コミ・評判｜料金・成婚料0円・返金保証・古い料金情報の注意【2026年12月】",
  description:
    `naco-do（ナコード）の口コミ・評判を、掲載媒体を明記して整理しています。初期費用66,000円・月会費16,800円・成婚料0円（${CHECKED}公式確認）、1年総額、3連盟の検索会員数19.1万人、90日返金保証、運営会社のほか、古い記事の料金との違いも掲載しています。`,
};

const overview = {
  name: "naco-do（ナコード）",
  type: "オンライン完結型（パーソナル婚活・担当サポーター制）",
  members: "検索会員数19.1万人（JBA・CONNECT-ship・SCRUMの3つのデータベースの合計・公式サイトに時点の記載なし・2026年11月12日公式確認）。追加料金なしで検索できます",
  area: "全国対応（オンライン）",
  initialFee: "66,000円",
  monthlyFee: "16,800円（シンプルプラン）／17,600円（プレミアムプラン）",
  matchingFee: "0円",
  age: "公式トップの「naco-do 会員データ」（2022年12月時点）では、女性は〜20代31%・30代前半29%・30代後半21%、男性は30代前半31%・40代前半21%・〜20代17%・30代後半17%。男女比は男性56%・女性44%。同じ会員データの学歴は、女性が大卒67%・短大卒12%、男性が大卒62%・大学院卒21%です（2026年12月18日確認）",
  successRate: `公式サイトに成婚率の数値の記載なし（${rateCheckedOn("naco-do")}確認）／婚約までの平均期間6.6ヶ月`,
};

const strengths = [
  {
    title: "成婚料0円・初期費用と月会費のわかりやすい料金",
    desc: `シンプルプランは初期費用66,000円・月会費16,800円、プレミアムプランは初期費用220,000円・月会費17,600円で、どちらも成婚料0円です（${CHECKED}に公式料金ページで確認）。公式サイトはシンプルプランで活動7ヶ月の目安を183,600円と示しています（${CHECKED}確認）。`,
  },
  {
    title: "JBA・CONNECT-ship・SCRUMの3連盟（検索会員数19.1万人）から探せる",
    desc: "追加料金なしで3つの連盟・プラットフォームの会員を検索できます。公式サイトは成婚までの平均活動期間を6.6ヶ月と公表しています（算出方法は記載されていません）。",
  },
  {
    title: "90日間お見合い不成立なら全額返金（条件あり）",
    desc: "公式サイトに「90日間お見合い不成立で全額返金（適用条件あり）」と記載があります。利用規約第14条では、入会から45日以内の写真準備とプロフィール作成、90日以内に3つのデータベースで合計60件以上のお見合い申し込みなど6つの条件をすべて満たす必要があります（2026年12月18日に利用規約で確認）。詳しくは下のよくある質問をご覧ください。",
  },
];

const pros = [
  "成婚料0円で、活動7ヶ月の目安は183,600円",
  "3連盟の検索会員数19.1万人を追加料金なしで検索できる",
  "完全オンラインで来店不要",
];

const cons = [
  "月会費が16,800円のため、活動が長引くと総額が増える",
  "対面でのサポートは受けられない",
  "お見合い成立後の会員都合のキャンセルや日程変更には、利用規約で違約金が定められている",
  "成婚率の算出方法は公式で確認できない",
];

const faqs = [
  {
    q: "naco-do（ナコード）の料金はいくらですか？",
    a: "2026年12月31日に公式の料金ページで確認した料金（税込）は、シンプルプランが初期費用66,000円・月会費16,800円、プレミアムプランが初期費用220,000円・月会費17,600円で、どちらも成婚料0円です。プレミアムプランの初期費用の内訳は、登録料33,000円・入会金33,000円・プロデュースと撮影の一式費用154,000円です。公式の目安はシンプルプランで活動7ヶ月183,600円です。ほかの結婚相談所などを利用中の方には、初期費用が33,000円引きになる「のりかえ割」が案内されています。12月19日までの予約が対象だった「冬の入会金0円キャンペーン」は終了しており、2026年12月31日時点の公式トップにキャンペーンの掲載はありませんでした。",
  },
  {
    q: "以前の「月額6,980円〜」という料金はなくなりましたか？",
    a: "2026年12月31日時点の公式料金ページは、シンプルプラン（月会費16,800円）とプレミアムプラン（月会費17,600円）の2プランで、6,980円のプランは掲載されていません。古い比較記事の金額とは異なりますので、ご注意ください。",
  },
  {
    q: "naco-doの成婚お祝い金とは何ですか？",
    a: "成婚退会した会員に naco-do がお祝い金を支給する制度で、2026年10月22日に始まりました。公式サイトでは、シンプルプランは1万円、プレミアムプランは5万円を上限に、支払総額の20%までを支給すると案内されています。成婚退会後に所定の手続きを完了することが条件です。プレミアムプランのページには、2026年10月22日時点で活動中の会員も対象と記載されています（出典：https://naco-do.com/ ・ https://naco-do.com/premium 、2026年12月31日確認）。詳しい条件はプレミアムプランの利用規約などでご確認ください。",
  },
  {
    q: "naco-doの返金保証にはどのような条件がありますか？",
    a: "利用規約第14条では、会員期間の開始から90日間（初日を含む）にお見合いが成立せず、次の条件をすべて満たした場合に、その期間に支払った利用料金（入会金・登録料・月会費）を返金すると定めています。(1) 会員資格の確認書類を提出し、登録手続きから30日以内に確認が済んでいること、(2) 入会から45日以内に担当サポーターが紹介するスタジオで写真（バストアップ1枚・全身1枚）を準備してプロフィールを作成し、90日以内にJBA・コネクトシップ・SCRUMで合計60件以上のお見合いを申し込んでいること、(3) 紹介された相手へのお見送り操作を期限内に行っていること、(4) 申し込みへの自動見送り（期限内に返答しないこと）をしていないこと、(5) 会員期間の開始から30日以内にビデオ面談を行っていること、(6) 90日以内に振り返りのビデオ面談を1回以上行っていること。90日以内にお見合いが成立していれば、実際の面談が期間後になった場合やキャンセルになった場合も対象外です。割引プランや他のキャンペーンとは併用できず、適用は再登録を含めて1回のみで、オプションサービス料は返金されません（出典：https://naco-do.com/tos ・2026年12月18日確認）。",
  },
  {
    q: "naco-doを途中で解約するとお金は戻りますか？",
    a: "利用規約第16条では、契約書面の受領から8日以内はクーリング・オフができ、受領した金額は全額返金されます（別途指定のオプションサービスのキャンセル料を除く）。8日を過ぎた後も中途解約はでき、退会希望日の5日前までに担当サポーターへ連絡します。精算は、支払い済みの入会金・登録料・月額料金から、(1) 登録料と入会金、(2) 会員期間の開始日から解約日までの日割り利用料金、(3) 2万円または「利用料金総額から(1)と(2)を引いた金額の20%」のいずれか低い額、を差し引いた額で、プラスなら返金、マイナスなら追加請求となります。契約から13ヶ月目以降の解約では残り期間分の返金は行わないこと、休会（通算最長6ヶ月・在籍管理費あり）の満了による自動退会では返金がないことも定められています（出典：https://naco-do.com/tos ・2026年12月18日確認）。",
  },
  {
    q: "他の結婚相談所からの乗り換え割引はありますか？",
    a: "あります。公式の料金ページにあるシンプルプランの詳細に、他社サービスを利用中の方を対象に初期費用を33,000円引きにする「のりかえ割」が掲載され、「公式LINEにて随時開催中」と記載されています（出典：https://naco-do.com/price ・2026年12月31日確認）。適用された場合、シンプルプランの初期費用は66,000円から33,000円になり、1年間活動した場合の総額は267,600円から234,600円になる計算です（当サイト計算）。対象になるサービスの範囲、必要な証明書類、プレミアムプランへの適用の可否は料金ページに記載がないため、公式LINEまたは無料相談でご確認ください。なお、利用規約第14条では、返金保証は割引プランやほかのキャンペーンと併用できないと定められています（2026年12月18日確認）。のりかえ割を使う場合に返金保証の対象になるかも、あわせてご確認ください。",
  },
  {
    q: "naco-doの担当サポーターにはどのくらいの頻度で相談できますか？",
    a: "公式の料金ページでは、月会費に含まれる内容として、定期面談（活動の停滞・進捗に合わせて柔軟に対応）、24時間以内のLINE対応（定休日を除く）、改善提案のコンサルティング、デートの日程調整代行などが挙げられています。定期面談の回数は明記されていません（出典：https://naco-do.com/price ・2026年12月31日確認）。みん評では連絡や返信の遅さを挙げる投稿も見られるため、面談の回数の目安、定休日、担当者の変更ができるかを無料相談で確認しておくことをおすすめします。",
  },
  {
    q: "naco-doの支払い方法は何がありますか？",
    a: "クレジットカード（Visa・Mastercard・JCB・Diners Club・American Express）と銀行振込です。シンプルプランの月会費は1ヶ月ごとの支払いと案内されています（出典：https://naco-do.com/price ・2026年12月31日確認）。",
  },
  {
    q: "naco-doのサポート体制はどのようになっていますか？",
    a: "公式料金ページのプラン比較では、シンプルプラン・プレミアムプランのどちらにも「専属サポーター」と「価値観整理・活動サポート」が付いています。プレミアムプランには、価値観に合うお相手の紹介（毎月3人まで・真剣交際に進むまで）と、お見合い申し込み時の担当者推薦（12ヶ月で20件まで）が加わります。公式の「ご利用の流れ」では、初回セッションで相手像と課題を整理し、プロフィール作成、3つの検索サイトでの相手選び（任意）、交際から婚約までの面談のあと、成婚後も最大6ヶ月間カップル向けのコーチングを提供すると案内されています（出典：https://naco-do.com/price ・ https://naco-do.com/ ・2026年12月18日確認）。",
  },
  {
    q: "naco-doのお見合いはオンラインですか、対面ですか？",
    a: "公式の「ご利用の流れ」では、リアルで会う前にオンラインで60分のデートを行うことを推奨しており、1回目から対面で会うこともできると案内されています。利用規約第13条では、naco-do内・JBA経由・SCRUM経由のお見合いについて、成立後の会員都合のキャンセルは1件10,000円、お見合い前日13時以降の日程変更は1件20,000円に加えて相手の交通費や飲食店のキャンセル料などの実費、15分以上の遅刻は当日キャンセル扱いなどの違約金が定められています（コネクトシップ経由は成立後のキャンセル1件550円など別の金額です）。お見合いの場所の決め方は、公式サイトでは確認できませんでした（出典：https://naco-do.com/ ・ https://naco-do.com/tos ・2026年12月18日確認）。",
  },
  {
    q: "naco-doの運営会社はどこですか？",
    a: "株式会社いろもの（iromono inc.・東京都渋谷区笹塚・2016年4月設立・代表取締役 山田陵）です。結婚相手紹介サービス業認証制度（IMS）の認証を受けています。",
  },
  {
    q: "naco-doの口コミ・評判はどのような内容ですか？",
    a: "口コミサイトのみん評では、2026年12月18日時点でnaco-doの口コミが64件・満足度の平均2.88（5点満点）です。標準の並び順で表示された1ページ目の10件は、満足度4以上が5件、2以下が5件でした。低い評価では担当者からの連絡や返信の少なさ・遅さ、アドバイスの具体性を挙げる投稿が多く、高い評価ではオンラインで続けやすいこと、3つのデータベースで出会いの機会が多いこと、料金を挙げる投稿が見られます。オリコン顧客満足度調査のページには、2026年10月14日時点で利用者コメントが1件掲載されています。口コミは個人の感想のため、料金・返金条件・サポートの頻度を無料相談で確認したうえでご判断ください。",
  },
  {
    q: "naco-doの成婚退会までの平均期間はどのくらいですか？",
    a: "公式サイトは「成婚までの平均活動期間6.6ヶ月」と公表しています（対象者数・算出方法は記載されていません）。",
  },
];
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

const relatedServices = [
  { name: "スマリッジ", path: "/review/smartread/" },
  { name: "エン婚活エージェント", path: "/review/en-konkatsu/" },
  { name: "マーズカフェ", path: "/review/mars-cafe/" },
  { name: "結婚相談所セブン", path: "/review/seven/" },
];

// 競合上位記事との差分（2026-10-14 競合比較で追加）
const REVIEW_EXTRA = {
  "name": "naco-do（ナコード）",
  "ratings": [
    {
      "media": "オリコン顧客満足度 naco-do",
      "score": "総合得点の掲載なし",
      "count": "利用者コメント1件",
      "detail": "コメントが1件のみのため、評価の傾向は判断できない状態です（2026年10月14日時点）。",
      "url": "https://life.oricon.co.jp/rank_marriage/company/naco-do/"
    },
    {
      "media": "みん評 naco-do",
      "score": "満足度 平均2.88（5点満点）",
      "count": "口コミ64件（2026年12月18日取得）",
      "detail": "標準順の1ページ目10件は満足度4以上が5件・2以下が5件。低評価は担当者の連絡・返信の少なさや遅さ、高評価はオンラインで続けやすい点や出会いの数を挙げる投稿が中心です。",
      "url": "https://minhyo.jp/naco-do"
    }
  ],
  "ratingNotes": [
    "上位記事の多くは「編集部独自アンケート」の口コミ（回答者数・時期の記載なし）を使っています。当サイトでは、件数・出典を確認できない口コミは掲載していません。"
  ],
  "fitYes": [
    "成婚料0円で、総額を先に計算しておきたい方",
    "来店せずにオンラインだけで活動したい方",
    "JBA・CONNECT-ship・SCRUMの3つのデータベースで相手を探したい方",
    "担当サポーターと一緒に活動の方針を決めたい方"
  ],
  "fitNo": [
    "対面のサロンで相談したい方",
    "IBJの会員と出会いたい方（naco-doの検索対象はJBA・CONNECT-ship・SCRUM）",
    "活動が長引きそうで、月会費16,800円の累計が気になる方"
  ],
  "facts": [
    "公式の利用者インタビューは50件（30代女性15・20代女性13・30代男性13・20代男性5・40代以上女性2・40代以上男性2・2026年12月7日確認）。20〜30代女性の事例が多い構成です。",
    "公式サイトはIBJメンバーズ（直営店）・リングベル（ベーシックプラン）との比較表を掲載し、「成婚までにかかる費用の目安（活動7ヶ月）」をnaco-do 183,600円としています（比較表の注記は「2026年10月14日時点、各社公式サイト掲載情報より」・2026年12月31日確認）。",
    "公式トップに掲載されている受賞歴は、TMS AWARD 2024の新規入会部門・お見合い部門・成婚数部門のゴールド賞と、TMS AWARD 2025のお見合い部門・成婚数部門のゴールド賞、新規入会部門のTOP20です（2026年12月31日確認）。件数は公表されていません。",
    "インターネット異性紹介事業の届出済み（受理番号30180080000）、結婚相手紹介サービス業認証制度（IMS）の認定を受けていると公式サイトに記載があります。"
  ],
  "factsTitle": "naco-doの公式サイトで確認できた実績・届出",
  "outdated": [
    {
      "seen": "お試し1ヶ月2,980円・初期費用29,800円・月16,800円（3ヶ月一括43,800円）",
      "source": "駅探PICKS婚活（2023年6月29日更新）",
      "now": `シンプルプラン（初期費用66,000円・月会費16,800円）とプレミアムプラン（初期費用220,000円・月会費17,600円）の2プランで、どちらも成婚料0円です（${CHECKED}公式確認）。お試しプランの記載はありません。`
    },
    {
      "seen": "成婚率37.8%／50.5%（期間・定義が異なる2つの数値）",
      "source": "駅探PICKS婚活（2023年6月29日更新）",
      "now": "公式トップに成婚率の記載はなく、「成婚までの平均活動期間6.6ヶ月」を公表しています。"
    },
    {
      "seen": "JBA・良縁ネット（Rnet）・コネクトシップの3連盟",
      "source": "駅探PICKS婚活（2023年6月29日更新）",
      "now": "JBA・CONNECT-ship・SCRUMの3つのデータベース（検索会員数19.1万人）を追加料金なしで利用できると記載されています（2026年11月12日公式確認・公式サイトに時点の記載はありません）。"
    }
  ]
};

export default function NacoDoReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "naco-do（ナコード）" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          naco-do（ナコード）の口コミ・評判｜料金・返金保証・運営会社を公式情報で確認
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金・のりかえ割・成婚お祝い金・支払い方法・受賞歴は{CHECKED}、返金保証・中途解約・お見合いの違約金・会員データは2026年12月18日、運営会社・利用者インタビューの件数は2026年12月7日に公式サイトで確認。みん評の口コミは2026年12月18日、オリコンの口コミは2026年10月14日時点）</p>

        <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm mb-8">
          <img src="/ss-naco-do.jpg" alt="naco-do（ナコード） 公式サイト" className="w-full h-auto" />
          <p className="text-[10px] text-gray-400 p-2 text-right">画像引用: 公式サイトより</p>
        </div>

        <p className="mb-6 text-sm">
          <a href="https://t.felmat.net/fmcl?ak=Z50330.1.2894055.Z1361712" target="_blank" rel="nofollow noopener noreferrer" className="text-[#A08447] underline hover:text-[#8A7239] tracking-wider">naco-do の公式サイトはこちら</a>
        </p>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-12">
          <div className="bg-[#A08447] text-white px-6 py-3.5 font-normal tracking-widest">基本情報</div>
          <div className="divide-y divide-gray-50">
            {Object.entries({
              サービス名: overview.name, タイプ: overview.type, 会員数: overview.members,
              対応エリア: overview.area, 初期費用: overview.initialFee, 月会費: overview.monthlyFee,
              成婚料: overview.matchingFee, 年齢層: overview.age, 成婚率: overview.successRate,
            }).map(([k, v]) => (
              <div key={k} className="flex px-6 py-3.5 text-sm">
                <span className="w-28 shrink-0 font-medium text-[#2C2C2C]/50 tracking-wider">{k}</span>
                <span className="text-[#2C2C2C]">{v}</span>
              </div>
            ))}
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ナコードの強み・特徴</h2>
          <div className="space-y-6">
            {strengths.map((s, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-medium text-lg mb-2 text-[#A08447] tracking-wider">{s.title}</h3>
                <p className="text-sm text-[#2C2C2C]/60 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-green-50/50 rounded-xl p-6">
            <h3 className="font-medium text-green-800 mb-4 tracking-wider">メリット</h3>
            <ul className="space-y-2">
              {pros.map((p) => (<li key={p} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-green-500 shrink-0">+</span>{p}</li>))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">デメリット</h3>
            <ul className="space-y-2">
              {cons.map((c) => (<li key={c} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-red-400 shrink-0">-</span>{c}</li>))}
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 tracking-widest">他社との比較</h2>
          <p className="text-xs text-[#2C2C2C]/50 mb-3">{`※各社の公式サイトで料金を確認した日は、${checkedByDate([{ slug: "naco-do", label: "naco-do" }, { slug: "en-konkatsu", label: "エン婚活エージェント" }, { slug: "smartread", label: "スマリッジ" }], "＝")}です（金額は税込）。`}</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-100 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-[#F5F0EB]">
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">比較項目</th>
                  <th className="px-4 py-3 text-center font-medium text-[#A08447]">naco-do（ナコード）</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">エン婚活エージェント</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">スマリッジ</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">月会費</td><td className="px-4 py-3 text-center">16,800円</td><td className="px-4 py-3 text-center">16,500円</td><td className="px-4 py-3 text-center">9,900円</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">初期費用</td><td className="px-4 py-3 text-center">66,000円</td><td className="px-4 py-3 text-center">33,000円</td><td className="px-4 py-3 text-center">6,600円</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">会員数</td><td className="px-4 py-3 text-center">検索会員数19.1万人（3連盟・2026年11月12日公式確認）</td><td className="px-4 py-3 text-center">17.4万人以上（紹介可能）</td><td className="px-4 py-3 text-center">約5.1万人</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">タイプ</td><td className="px-4 py-3 text-center">オンライン完結型</td><td className="px-4 py-3 text-center">オンライン完結型</td><td className="px-4 py-3 text-center">オンライン完結型</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">特徴</td><td className="px-4 py-3 text-center">成婚料0円・90日返金保証</td><td className="px-4 py-3 text-center">成婚料0円・3ヶ月返金保証</td><td className="px-4 py-3 text-center">成婚料0円・3ヶ月返金保証</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <ReviewFacts
          name="naco-do（ナコード）"
          checkedOn={CHECKED}
          voicesCheckedOn="2026年12月18日"
          officialUrl="https://naco-do.com/"
          feeHead={["項目", "金額", "補足"]}
          feeRows={[
            ["初期費用", "66,000円", `シンプルプラン（${CHECKED}確認）。他社サービスを利用中の方は「のりかえ割」で33,000円引き（公式LINEで案内）`],
            ["月会費", "16,800円", "シンプルプラン・1ヶ月ごとの支払い（プレミアムプランは初期費用220,000円・月会費17,600円）"],
            ["成婚料", "0円", ""],
            ["成婚お祝い金（支給）", "シンプルプラン上限1万円／プレミアムプラン上限5万円", "2026年10月22日開始。成婚退会後の所定の手続きが条件で、金額は支払総額の20%まで（出典：https://naco-do.com/ ・2026年12月31日確認）"],
            ["活動7ヶ月の目安（公式）", "183,600円", ""],
          ]}
          feeNotes={["公式の料金ページに「金額はすべて税込」と記載されています（2026年12月31日確認）。", "90日間お見合い不成立で全額返金（適用条件あり）と記載されています。条件は利用規約第14条の6項目です（2026年12月18日確認）。", "中途解約の精算は、登録料・入会金と日割り利用料金を差し引き、さらに2万円または残額の20%のいずれか低い額を差し引く方式です（利用規約第16条・2026年12月18日確認）。"]}
          estimate={[
            { label: "シンプルプランで1年活動して成婚退会", formula: "66,000円＋16,800円×12＋0円", total: "267,600円" },
            { label: "シンプルプラン・のりかえ割の適用時", formula: "33,000円＋16,800円×12＋0円", total: "234,600円" },
            { label: "プレミアムプランで1年活動して成婚退会", formula: "220,000円＋17,600円×12＋0円", total: "431,200円" },
          ]}
          company={[
            ["運営", "株式会社いろもの（iromono inc.）"],
            ["代表", "代表取締役 山田 陵"],
            ["所在地", "東京都渋谷区笹塚2-16-2 ウインド笹塚ビル7F"],
            ["設立", "2016年4月"],
            ["認証", "結婚相手紹介サービス業認証制度（IMS）"],
          ]}
          reviewNote="naco-doはオンライン専業のためGoogleマップの店舗口コミはありません。みん評のnaco-doページは2026年12月18日時点で口コミ64件・満足度の平均2.88（5点満点）です。オリコン顧客満足度調査（回答3,922人）のnaco-doページに掲載されている利用者コメントは2026年10月14日時点で1件でした。当サイトでは口コミ本文は転載せず、件数・平均と傾向のみを掲載しています。"
          good={[{ text: "安心して前向きに利用できたという声（50代女性）", source: "オリコン顧客満足度調査 naco-do（2026年10月14日時点）" }, { text: "オンラインで面談を受けられて続けやすい、3つのデータベースで出会いの機会が多い、料金が良心的という趣旨の投稿（満足度4以上）", source: "みん評 naco-do・標準順1ページ目10件中5件（2026年12月18日取得）" }]}
          bad={[{ text: "担当者からの連絡や返信が少ない・遅い、アドバイスが抽象的、お見合い申し込みの確認漏れがあったという趣旨の投稿（満足度2以下）。サポートの頻度や連絡手段は、無料相談で確認しておくことをおすすめします", source: "みん評 naco-do・標準順1ページ目10件中5件（2026年12月18日取得）" }]}
          sources={[{ name: "オリコン顧客満足度 naco-do", url: "https://life.oricon.co.jp/rank_marriage/company/naco-do/" }, { name: "みん評 naco-do（2026年12月18日取得）", url: "https://minhyo.jp/naco-do" }, { name: "naco-do 利用規約（返金・解約・違約金）", url: "https://naco-do.com/tos" }]}
        />

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            naco-do（ナコード）と他社を比較して選ぶ
          </h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            naco-do（ナコード）がご自身に合うか迷われた場合は、料金総額・会員数・サポート形式を他社と比較することをおすすめします。
          </p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/compare/" className="text-[#A08447] underline">結婚相談所の料金比較（24社一覧）を見る</Link></li>
            <li><Link href="/review/smartread/" className="text-[#A08447] underline">スマリッジの評判・料金を見る</Link></li>
            <li><Link href="/review/en-konkatsu/" className="text-[#A08447] underline">エン婚活エージェントの評判・料金を見る</Link></li>
            <li><Link href="/review/seven/" className="text-[#A08447] underline">結婚相談所セブンの評判・料金を見る</Link></li>
            <li><Link href="/review/mars-cafe/" className="text-[#A08447] underline">マーズカフェの口コミ・評判を見る（対面・Zoomの仲人型）</Link></li>
          </ul>
        </section>

        <ReviewExtra {...REVIEW_EXTRA} checkedOn="2026年10月14日" />
        <FlowGuide name={overview.name} initialFee={overview.initialFee} monthlyFee={overview.monthlyFee} matchingFee={overview.matchingFee} />

              <FeePosition slug="naco-do" />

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

        <div className="text-center mb-8">
          <a href="https://t.felmat.net/fmcl?ak=Z50330.1.2894055.Z1361712" target="_blank" rel="nofollow noopener noreferrer">
            <img src="https://t.felmat.net/fmimg/Z50330.2894055.Z1361712" width={936} height={120} alt="naco-do（ナコード）" className="mx-auto max-w-full h-auto" />
          </a>
        </div>

        

        <section className="bg-[#333333] rounded-2xl p-10 text-white text-center mb-12">
          <h2 className="text-xl font-light mb-4 tracking-widest">naco-doの無料相談を予約する</h2>
          <p className="text-white/50 text-sm mb-8 tracking-wider">成婚料0円のオンライン婚活の内容は、無料相談で確認できます</p>
          <a href="https://t.felmat.net/fmcl?ak=Z50330.1.2894055.Z1361712" target="_blank" rel="nofollow noopener noreferrer" className="inline-block bg-[#A08447] hover:bg-[#8A7239] text-white font-normal py-3 px-8 rounded-full transition-colors tracking-widest">公式サイトへ</a>
        </section>

        <section>
          <h2 className="text-lg font-light mb-4 tracking-widest">他の結婚相談所も見る</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {relatedServices.map((s) => (
              <Link key={s.name} href={s.path} className="bg-white border border-gray-100 rounded-lg p-4 text-center text-sm font-normal hover:border-[#A08447] hover:text-[#A08447] transition-colors tracking-wider">{s.name}</Link>
            ))}
          </div>
        </section>
      <A8Banner ad="nacodo" />
      <AuthorBox />
      </article>
    </>
  );
}

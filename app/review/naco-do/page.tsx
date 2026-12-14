import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { feeOf, yen, checkedByDate, feeCheckedOn, rateCheckedOn } from "@/data/fees";
import FeePosition from "@/components/FeePosition";
import AuthorBox from "@/components/AuthorBox";
import A8Banner from "@/components/A8Banner";
import FlowGuide from "@/components/FlowGuide";
import ReviewFacts from "@/components/ReviewFacts";
import ReviewExtra from "@/components/ReviewExtra";

export const metadata = {
  title: "naco-do（ナコード）の口コミ・評判｜料金・成婚料0円・返金保証・古い料金情報の注意【2026年12月】",
  description:
    `naco-do（ナコード）の口コミ・評判を、掲載媒体を明記して整理しています。初期費用66,000円・月会費16,800円・成婚料0円（${feeCheckedOn("naco-do")}公式確認）、1年総額、3連盟の検索会員数19.1万人、90日返金保証、運営会社のほか、古い記事の料金との違いも掲載しています。`,
};

const overview = {
  name: "naco-do（ナコード）",
  type: "オンライン完結型（パーソナル婚活・担当サポーター制）",
  members: "検索会員数19.1万人（JBA・CONNECT-ship・SCRUMの3つのデータベースの合計・公式サイトに時点の記載なし・2026年11月12日公式確認）。追加料金なしで検索できます",
  area: "全国対応（オンライン）",
  initialFee: "66,000円",
  monthlyFee: "16,800円（シンプルプラン）／17,600円（プレミアムプラン）",
  matchingFee: "0円",
  age: "公式トップの「naco-do 会員データ」（2022年12月時点）では、女性は〜20代31%・30代前半29%・30代後半21%、男性は30代前半31%・40代前半21%・〜20代17%・30代後半17%。男女比は男性56%・女性44%（2026年12月7日確認）",
  successRate: `公式サイトに成婚率の数値の記載なし（${rateCheckedOn("naco-do")}確認）／婚約までの平均期間6.6ヶ月`,
};

const strengths = [
  {
    title: "成婚料0円・初期費用と月会費のわかりやすい料金",
    desc: `シンプルプランは初期費用66,000円・月会費16,800円、プレミアムプランは初期費用220,000円・月会費17,600円で、どちらも成婚料0円です（${feeCheckedOn("naco-do")}に公式料金ページで確認）。公式サイトはシンプルプランで活動7ヶ月の目安を183,600円と示しています（2026年12月7日確認）。`,
  },
  {
    title: "JBA・CONNECT-ship・SCRUMの3連盟（検索会員数19.1万人）から探せる",
    desc: "追加料金なしで3つの連盟・プラットフォームの会員を検索できます。公式サイトは成婚までの平均活動期間を6.6ヶ月と公表しています（算出方法は記載されていません）。",
  },
  {
    title: "90日間お見合い不成立なら全額返金（条件あり）",
    desc: "公式サイトに「90日間お見合い不成立で全額返金（適用条件あり）」と記載があります。条件の詳細は無料相談でご確認ください。",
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
  "成婚率の算出方法は公式で確認できない",
];

const faqs = [
  {
    q: "naco-do（ナコード）の料金はいくらですか？",
    a: "2026年12月7日に公式料金ページで確認した料金（税込）は、シンプルプランが初期費用66,000円・月会費16,800円、プレミアムプランが初期費用220,000円・月会費17,600円で、どちらも成婚料0円です。プレミアムプランは、活動開始前の写真撮影（事前相談・当日のスタイリング・屋外ロケーション撮影）が付く点がシンプルプランとの違いです。公式の目安はシンプルプランで活動7ヶ月183,600円です。公式トップでは「冬の入会金0円キャンペーン」として、12月11日〜12月19日に無料面談を予約した方を対象に、入会金33,000円を0円とすることが案内されています（他キャンペーンとの併用不可・入会時に適用。2026年12月14日確認）。",
  },
  {
    q: "以前の「月額6,980円〜」という料金はなくなりましたか？",
    a: "2026年12月7日時点の公式料金ページは、シンプルプラン（月会費16,800円）とプレミアムプラン（月会費17,600円）の2プランで、6,980円のプランは掲載されていません。古い比較記事の金額とは異なりますので、ご注意ください。",
  },
  {
    q: "naco-doの成婚お祝い金とは何ですか？",
    a: "成婚退会した会員に naco-do がお祝い金を支給する制度で、2026年10月22日に始まりました。公式サイトでは、シンプルプランは1万円、プレミアムプランは5万円を上限に、支払総額の20%までを支給すると案内されています。成婚退会後に所定の手続きを完了することが条件です。プレミアムプランのページには、2026年10月22日時点で活動中の会員も対象と記載されています（出典：https://naco-do.com/ ・ https://naco-do.com/premium 、2026年12月7日確認）。詳しい条件はプレミアムプランの利用規約などでご確認ください。",
  },
  {
    q: "naco-doの返金保証にはどのような条件がありますか？",
    a: "公式サイトには「90日間お見合い不成立で全額返金（適用条件あり）」とあり、返金の条件は利用規約で確認するよう案内されています（2026年12月7日確認）。入会前に利用規約と無料相談（LINE）でご確認ください。",
  },
  {
    q: "naco-doの運営会社はどこですか？",
    a: "株式会社いろもの（iromono inc.・東京都渋谷区笹塚・2016年4月設立・代表取締役 山田陵）です。結婚相手紹介サービス業認証制度（IMS）の認証を受けています。",
  },
  {
    q: "naco-doの口コミ・評判はどのような内容ですか？",
    a: "オリコン顧客満足度調査のnaco-doのページには、2026年10月14日時点で利用者コメントが1件（安心して前向きに利用できたという趣旨）掲載されています。件数が少ないため、口コミだけで判断せず、料金と返金条件を確認したうえで選ぶことをおすすめします。",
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
      "detail": "コメントが1件のみのため、評価の傾向は判断できない状態です。",
      "url": "https://life.oricon.co.jp/rank_marriage/company/naco-do/"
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
    "公式サイトはIBJメンバーズ（直営店）・リングベル（ベーシックプラン）との比較表を掲載し、「成婚までにかかる費用の目安（活動7ヶ月）」をnaco-do 183,600円としています（比較表の注記は「2026年10月14日時点、各社公式サイト掲載情報より」・2026年12月7日確認）。",
    "インターネット異性紹介事業の届出済み（受理番号30180080000）、結婚相手紹介サービス業認証制度（IMS）の認定を受けていると公式サイトに記載があります。"
  ],
  "factsTitle": "naco-doの公式サイトで確認できた実績・届出",
  "outdated": [
    {
      "seen": "お試し1ヶ月2,980円・初期費用29,800円・月16,800円（3ヶ月一括43,800円）",
      "source": "駅探PICKS婚活（2023年6月29日更新）",
      "now": `シンプルプラン（初期費用66,000円・月会費16,800円）とプレミアムプラン（初期費用220,000円・月会費17,600円）の2プランで、どちらも成婚料0円です（${feeCheckedOn("naco-do")}公式確認）。お試しプランの記載はありません。`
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
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月14日（料金と成婚お祝い金は{feeCheckedOn("naco-do")}、入会金0円キャンペーンは2026年12月14日、会員データ・実績・運営会社は2026年12月7日に公式サイトで確認。オリコンの口コミは2026年10月14日時点）</p>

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
          checkedOn={feeCheckedOn("naco-do")}
          voicesCheckedOn="2026年10月14日"
          officialUrl="https://naco-do.com/"
          feeHead={["項目", "金額", "補足"]}
          feeRows={[
            ["初期費用", "66,000円", `シンプルプラン（${feeCheckedOn("naco-do")}確認）。公式トップの「冬の入会金0円キャンペーン」は、12月11日〜12月19日に無料面談を予約した方を対象に入会金33,000円を0円としています（他キャンペーンとの併用不可・2026年12月14日確認・出典：https://naco-do.com/ ）`],
            ["月会費", "16,800円", "シンプルプラン（プレミアムプランは初期費用220,000円・月会費17,600円）"],
            ["成婚料", "0円", ""],
            ["成婚お祝い金（支給）", "シンプルプラン上限1万円／プレミアムプラン上限5万円", "2026年10月22日開始。成婚退会後の所定の手続きが条件で、金額は支払総額の20%まで（出典：https://naco-do.com/ ・2026年12月7日確認）"],
            ["活動7ヶ月の目安（公式）", "183,600円", ""],
          ]}
          feeNotes={["公式の料金ページに「金額はすべて税込」と記載されています（2026年12月7日確認）。", "90日間お見合い不成立で全額返金（適用条件あり）と記載されています。"]}
          estimate={[{ label: "1年活動して成婚退会", formula: "66,000円＋16,800円×12＋0円", total: "267,600円" }]}
          company={[
            ["運営", "株式会社いろもの（iromono inc.）"],
            ["代表", "代表取締役 山田 陵"],
            ["所在地", "東京都渋谷区笹塚2-16-2 ウインド笹塚ビル7F"],
            ["設立", "2016年4月"],
            ["認証", "結婚相手紹介サービス業認証制度（IMS）"],
          ]}
          reviewNote="naco-doはオンライン専業のためGoogleマップの店舗口コミはありません。オリコン顧客満足度調査（回答3,922人）のnaco-doページに掲載されている利用者コメントは2026年10月14日時点で1件でした。"
          good={[{ text: "安心して前向きに利用できたという声（50代女性）", source: "オリコン顧客満足度調査 naco-do" }]}
          bad={[{ text: "掲載媒体で確認できた否定的な口コミはありませんでした。件数が少ないため、料金・返金条件・サポート形式（担当サポーター制）を無料相談でご確認のうえ、ご判断ください", source: "当サイト調べ（2026年10月14日）" }]}
          sources={[{ name: "オリコン顧客満足度 naco-do", url: "https://life.oricon.co.jp/rank_marriage/company/naco-do/" }]}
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

import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import FeePosition from "@/components/FeePosition";
import AuthorBox from "@/components/AuthorBox";
import FlowGuide from "@/components/FlowGuide";
import BrandStores from "@/components/BrandStores";
import ReviewFacts from "@/components/ReviewFacts";
import { feeOf, yenOr } from "@/data/fees";

// 比較表のエン婚活エージェントの料金は data/fees.ts（公式料金ページで確認した値）から表示する
const EN_FEE = feeOf("en-konkatsu");

export const metadata = {
  title: "結婚相談所マーズカフェ（Marz cafe）の口コミ・評判｜IBJ44件・エキテン13件の集計と最新料金【2026年11月】",
  description:
    "東京・中野の結婚相談所マーズカフェの口コミ・評判を、IBJの口コミ44件とエキテン13件の集計で整理しています。入会金88,000円に変わった最新料金（2026年12月30日公式確認）、1年総額、成婚率72.5%の定義も掲載しています。",
};

const overview = {
  name: "結婚相談所マーズカフェ（Marz cafe）",
  type: "仲人型（IBJ・TMS加盟）",
  members: "IBJ＋TMSで約18万人（公式「サービスの特徴」ではIBJ 107,597人〈2026年3月時点〉・TMS 84,752人〈2025年6月時点〉、2026年12月14日確認）。2団体加盟は月額＋2,200円のオプション・重複あり",
  area: "東京・中野（Zoom面談で全国対応）",
  initialFee: "入会金88,000円＋登録料22,000円",
  monthlyFee: "7,700円（Aコース）／11,000円（Bコース）",
  matchingFee: "220,000円",
  age: "20代〜60代が活動し、男女とも30歳〜45歳が多い（公式「よくあるご質問」）。公式トップでは30代〜40代が約7割としています（2026年12月14日確認）",
  successRate: "72.5%（2025年・成婚退会者÷全退会者／自社発表。公式「サービスの特徴」では対象年齢を20代〜50代と注記・2026年12月14日確認）",
};

const strengths = [
  {
    title: "成婚率72.5%を算出方法とあわせて公表",
    desc: "公式サイトは成婚率を「2025年1〜12月の成婚退会者÷全退会者＝72.5%」と定義を明記して公表し、成婚数は250人以上としています（2026年12月30日に公式トップで再確認）。公式「サービスの特徴」ページでは、同じ成婚率に「対象年齢：20代〜50代」と注記しています（2026年12月14日確認）。分母が「全退会者」の算出方法なので、他社の成婚率と比べるときは定義と対象年齢をそろえて比較することをおすすめします。",
  },
  {
    title: "IBJとTMSの2団体に加盟し、オプションで約18万人から探せる",
    desc: "IBJとTMSに加盟しています。会員数は、公式トップではIBJ 104,859人（2025年12月時点）・TMS 87,430人（2023年11月時点）、「サービスの特徴」ページではIBJ 107,597人（2026年3月時点）・TMS 84,752人（2025年6月時点）と、ページにより時点の異なる数字が掲載されています（2026年12月14日確認）。両団体の会員は一部が重複しており、公式トップは重複を約1〜2割としています。なお、料金ページでは2団体で活動する場合を「オプション」とし、月額費に2,200円を加算（最初の2か月は無料）としています（2026年12月14日確認）。公式サイトは、IBJの「最優秀成婚賞」を2019年から6年連続で受賞し、IBJ AWARD（2025年下半期）で10期連続の受賞と掲載しています。",
  },
  {
    title: "お見合い料の有無でコースを選べる",
    desc: "月会費7,700円でお見合い1件2,200円のAコースと、月会費11,000円でお見合い料0円のBコースがあり、どちらも申し込みは月100名まで、紹介は月3名以上、面談は無制限です。他社からの乗り換え限定コースは入会金が77,000円です（2026年12月30日に公式料金ページで確認）。公式トップによると、登録後1か月以内は料金プランを変更でき、会員の7割がお見合い料無料のBコース、3割がAコースを選んでいます（2026年12月14日確認）。",
  },
  {
    title: "成婚カップルの年齢差の最頻値は4歳差と公表",
    desc: "公式トップでは、成婚退会した方の年齢差の最頻値を「4歳差」（男性が4歳上、女性が4歳下のケースが最も多い）としています。また、会員は30代〜40代が約7割で、男女とも30代が最も多いとしています（2026年12月14日確認）。同じ箇所の見出しは「30代〜40代が8割」となっており本文と数字が異なるため、当サイトでは本文の「約7割」を記載しています。",
  },
  {
    title: "代理申し込み・プロフィール交換会など、カウンセラーが直接ご縁をつなぐ",
    desc: "公式「サービスの特徴」によると、会員の了解を得てカウンセラーがお相手に直接申し込む「代理申し込み」を行っており、年間10名ほどがこの方法で成婚しています。ほかに、カウンセラーが参加するプロフィール交換会（希望者のみ・紹介人数に制限あり）、プロの講師による婚活力アップ講座（服装・マナー・メイク・会話）、成婚退会後の相談対応を掲載しています。連絡は原則12時間以内に返信するとしており、会員はアプリで検索し、AIによるマッチングも利用できます。写真は提携スタジオを紹介しています（2026年12月14日確認）。",
  },
];

const pros = [
  "IBJの相談所ページの口コミ44件は、すべて星5でした（2026年11月14日確認）",
  "成婚率72.5%を定義とあわせて公表している",
  "IBJ＋TMSで約18万人から探せる（TMS併用は月額＋2,200円）",
  "年中無休・10〜21時受付、Zoom面談で全国から相談できる",
];

const cons = [
  "入会金が88,000円に変わり（2026年10月28日確認時は66,000円）、1年で成婚した場合の総額は42万円台になる",
  "公式サイトのカウンセラー紹介に掲載されているのは代表1名で、組織的なサポートを求める方には合わない可能性がある（IBJの口コミ1件も同じ点に触れている）",
  "拠点は中野の1か所のみ",
  "Aコースはお見合いのたびに2,200円かかる",
  "2団体（IBJ＋TMS）で活動する場合は月額費に2,200円が加算される（最初の2か月は無料）",
];

const faqs = [
  {
    q: "マーズカフェの料金はいくらですか？",
    a: "Aコースは入会金88,000円＋登録料22,000円、月会費7,700円、お見合い料1件2,200円、成婚料220,000円です。Bコースは月会費11,000円でお見合い料0円です（その他はAコースと同じ）。乗り換え限定コースは入会金77,000円です（税込・2026年12月30日に公式料金ページで確認）。当サイトが2026年10月28日に確認した時点では、入会金はA・Bコース66,000円、乗り換え限定コース55,000円でした。",
  },
  {
    q: "マーズカフェの成婚率72.5%はどう計算されていますか？",
    a: "公式サイトでは「成婚退会者÷全退会者（2025年1月〜12月）」と定義しています。公式「サービスの特徴」ページでは、対象年齢を20代〜50代と注記しています（2026年12月14日確認）。在籍会員全体を分母にした数字ではないため、他社の成婚率と比べる場合は定義の違いにご注意ください。",
  },
  {
    q: "マーズカフェの口コミ・評判を教えてください",
    a: "IBJの相談所ページには口コミ44件が掲載され、すべて星5です（2026年11月14日確認）。当サイトの集計では、プロフィールのPR文に触れた投稿が10件、返信の早さや年中無休の連絡体制に触れた投稿が12件、料金の手ごろさに触れた投稿が6件でした。エキテンの口コミ13件（2019〜2023年投稿）も、カウンセラーの対応に関する内容が中心で、否定的な投稿はありませんでした。いずれも成婚退会した方の投稿が中心で、退会者全体の評価を示すものではありません。",
  },
  {
    q: "マーズカフェの悪い口コミや注意点はありますか？",
    a: "IBJ（44件）とエキテン（13件）の口コミに、否定的な評価の投稿はありませんでした（2026年11月14日確認）。注意点として、IBJの口コミ1件は「カウンセラーは1人のため、組織力ではなく気軽に相談できるサポートを求める方に向いている」と書いています。また、口コミで「料金が手ごろ」とされている6件はいずれもIBJの表示で「2年前」以前の投稿で、現在は入会金が88,000円に変わっています。",
  },
  {
    q: "口コミで評価されているPR文は、どのように作られますか？",
    a: "公式サイトのプロフィール作成ページによると、元放送作家・コピーライターのカウンセラーが、仕事・趣味・家族などのヒアリングをもとに800〜1,000文字程度のPR文を作成し、活動開始後もお相手の反応を聞いて修正します。公式サイトは、成婚者のお相手がお見合いを決めた理由で最も多いのが「カウンセラーからのPR文」だったとしています（2026年11月14日確認）。",
  },
  {
    q: "マーズカフェの2団体加盟（IBJ＋TMS）に追加料金はかかりますか？",
    a: "料金ページでは、2団体加盟の場合は月額費に2,200円を加算し、最初の2か月は無料としています。休会費はIBJのみの場合で月額300円で、公式の「よくあるご質問」では休会は原則3か月、退会に費用はかからないとしています（2026年12月14日に公式サイトで確認）。",
  },
  {
    q: "マーズカフェの口コミでは、成婚までの期間はどのくらいですか？",
    a: "エキテンに掲載されている口コミ13件（2019〜2023年投稿）のうち、活動期間に触れている9件を当サイトで集計すると、6か月以内が4件、7か月〜1年が4件、1年半が1件でした。IBJの口コミ44件では、期間に触れた17件のうち6か月以内が3件、7か月〜1年が9件、1年超が5件でした。投稿は成婚退会した方のものが中心で、全会員の平均ではありません。なお、公式の「よくあるご質問」では、成婚退会者の平均活動期間を約10か月、最頻値を6か月としています（2026年11月14日確認）。",
  },
  {
    q: "マーズカフェでは何歳くらいの方が成婚していますか？",
    a: "公式サイトの「成婚STORY」125件を当サイトで集計すると、30代が71件（57％）、40代が36件（29％）、20代が12件、50歳以上が6件でした（2026年12月28日確認）。最年少は24歳、最年長は67歳です。相談所が選んで掲載している記事の集計のため、年代別の成婚率を示すものではありません。",
  },
  {
    q: "マーズカフェはカフェなのですか？",
    a: "いいえ、飲食店ではなく東京都中野区の結婚相談所です（運営は株式会社マーズ）。中野駅南口から徒歩3分のオルド中野ビル2Fにあります。",
  },
  {
    q: "マーズカフェはオンラインでも活動できますか？",
    a: "Zoomでの面談に全国から対応しています。受付は10:00〜21:00で定休日はありません（公式サイトより）。",
  },
  {
    q: "マーズカフェで成婚するまでの期間と費用の目安を教えてください",
    a: "公式サイトは、成婚者の活動期間の最頻値6か月・平均お見合い回数11回を前提に、Aコースで合計400,400円（約40万円前後）という目安を掲載しています（2026年12月30日確認。入会金の変更前は378,400円でした）。",
  },
  {
    q: "マーズカフェには誰でも入会できますか？離婚歴があっても入会できますか？",
    a: "公式の「よくあるご質問」では、20歳以上で定職をお持ちの方は入会できるとしたうえで、独自の基準により入会を断る場合があるとしています。離婚歴がある方も入会でき、男女とも離婚歴の有無で成婚率はほぼ同じとしています（2026年12月14日確認）。",
  },
  {
    q: "マーズカフェの成婚退会とは、どの時点を指しますか？",
    a: "公式の「入会からご結婚までのサポート」ページでは、プロポーズ後にお互いの親に紹介し、承諾が得られた時点で成婚（婚約）退会としています。また「よくあるご質問」では、成婚料は相談所内の出会いのみに発生し、活動中に相談所外で出会って退会する場合は成婚料がかからないとしています（2026年12月14日確認）。",
  },
  {
    q: "マーズカフェのクーリングオフや中途解約はできますか？",
    a: "公式の「特定商取引法について」では、入会契約を交わした日を含めて8日間は理由を問わず無条件で解約でき、受領した金額は全額返還するとしています。8日を経過した後は、書面により将来に向かって契約を解除（中途解約）できるとしています（2026年12月14日確認）。中途解約時の返金額の計算方法は同ページに記載がないため、契約書面でご確認ください。",
  },
  {
    q: "写真を公開せずに活動できますか？",
    a: "公式の「よくあるご質問」では、写真の公開は必須ではなく、「非公開」または「申込時のみ公開」を選べるとしています（2026年12月14日確認）。",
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
  { name: "ツヴァイ", path: "/review/zwei/" },
  { name: "naco-do", path: "/review/naco-do/" },
  { name: "スマリッジ", path: "/review/smartread/" },
  { name: "エン婚活エージェント", path: "/review/en-konkatsu/" },
];

export default function MarsCafeReview() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "マーズカフェ" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所マーズカフェの口コミ・評判｜料金3コース・成婚率の定義・運営会社
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月30日（料金プラン〈3コース・オプション・休会費〉と公式トップの成婚率72.5%〈成婚退会者÷全退会者・2025年1月〜12月〉・成婚数250人以上を公式サイトで照合し、変更がないことを確認）。2026年12月28日（成婚STORY125件の年齢・性別の集計を追加し、月別の成婚退会者数に2026年11月分を反映。料金・成婚率・会員数・入会条件・入会から成婚までの流れ・サポート内容・クーリングオフは2026年12月14日に公式サイトで確認。IBJの口コミ44件は2026年11月14日に集計）</p>

        <nav className="bg-white border border-gray-100 rounded-xl p-5 mb-8 text-sm" aria-label="目次">
          <p className="font-medium text-[#2C2C2C] mb-2 tracking-wider">目次</p>
          <ol className="list-decimal pl-5 space-y-1 text-[#A08447]">
            <li><a href="#strengths" className="underline">マーズカフェの強み・特徴</a></li>
            <li><a href="#ibj-reviews" className="underline">IBJの口コミ44件の集計</a></li>
            <li><a href="#ekiten-reviews" className="underline">エキテンの口コミ13件の集計</a></li>
            <li><a href="#monthly" className="underline">月別の成婚退会者数</a></li>
            <li><a href="#story" className="underline">成婚STORY125件の年齢・性別の集計</a></li>
            <li><a href="#flow" className="underline">入会条件・必要書類・成婚までの流れ</a></li>
            <li><a href="#course-calc" className="underline">AコースとBコースの損益分岐と6か月の総額</a></li>
            <li><a href="#fit" className="underline">マーズカフェが向いている方・向いていない方</a></li>
            <li><a href="#faq" className="underline">よくある質問</a></li>
          </ol>
        </nav>

        <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm mb-8">
          <img src="/ss-mars-cafe.jpg" alt="マーズカフェ 公式サイト" className="w-full h-auto" />
          <p className="text-[10px] text-gray-400 p-2 text-right">画像引用: 公式サイトより</p>
        </div>

        <div className="bg-[#FAF7F2] border border-[#A08447]/30 rounded-xl p-5 mb-8 text-sm leading-relaxed">
          <p className="font-medium text-[#2C2C2C] mb-2 tracking-wider">マーズカフェの口コミ・評判の要点（2026年11月14日時点）</p>
          <ul className="space-y-1.5 text-[#2C2C2C]/80">
            <li>・<strong>IBJの相談所ページの口コミは44件で、すべて星5</strong>です。エキテンの13件（2019〜2023年投稿）にも否定的な投稿はありませんでした。</li>
            <li>・評価されている点は、<strong>プロフィールのPR文（10件）</strong>、<strong>返信の早さ・年中無休の連絡体制（12件）</strong>、料金の手ごろさ（6件）です（当サイトの集計）。</li>
            <li>・注意点は、公式サイトのカウンセラー紹介に掲載されているのが代表1名であることと、<strong>入会金が66,000円から88,000円に変わった</strong>ことです（1年で成婚した場合の総額はAコースで422,400円＋お見合い料）。</li>
            <li>・口コミは成婚退会した方の投稿が中心です。成婚率72.5%は「2025年の成婚退会者÷全退会者」という自社発表の数字です。</li>
          </ul>
        </div>

        <p className="mb-6 text-sm">
          <a href="https://t.felmat.net/fmcl?ak=K2473Q.1.A49782R.Z1361712" target="_blank" rel="nofollow noopener noreferrer" className="text-[#A08447] underline hover:text-[#8A7239] tracking-wider">マーズカフェ の公式サイトはこちら</a>
        </p>

        {/* Overview table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-12">
          <div className="bg-[#A08447] text-white px-6 py-3.5 font-normal tracking-widest">基本情報</div>
          <div className="divide-y divide-gray-50">
            {Object.entries({
              サービス名: overview.name,
              タイプ: overview.type,
              会員数: overview.members,
              対応エリア: overview.area,
              初期費用: overview.initialFee,
              月会費: overview.monthlyFee,
              成婚料: overview.matchingFee,
              年齢層: overview.age,
              成婚率: overview.successRate,
            }).map(([k, v]) => (
              <div key={k} className="flex px-6 py-3.5 text-sm">
                <span className="w-28 shrink-0 font-medium text-[#2C2C2C]/50 tracking-wider">{k}</span>
                <span className="text-[#2C2C2C]">{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths */}
        <section id="strengths" className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            マーズカフェの強み・特徴
          </h2>
          <div className="space-y-6">
            {strengths.map((s, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-medium text-lg mb-2 text-[#A08447] tracking-wider">{s.title}</h3>
                <p className="text-sm text-[#2C2C2C]/60 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <ul className="text-xs text-[#2C2C2C]/60 leading-relaxed space-y-1 mt-4">
            <li>※ 出典：<a href="https://marzcafe.com/" target="_blank" rel="noopener noreferrer" className="underline">マーズカフェ公式トップ</a>・<a href="https://marzcafe.com/service/" target="_blank" rel="noopener noreferrer" className="underline">サービスの特徴</a>・<a href="https://marzcafe.com/step/" target="_blank" rel="noopener noreferrer" className="underline">入会からご結婚までのサポート</a>・<a href="https://marzcafe.com/price/" target="_blank" rel="noopener noreferrer" className="underline">料金プラン</a>（2026年12月14日確認）</li>
            <li>※ 「最優秀成婚賞」「IBJ AWARD」の受賞は公式サイトの掲載内容で、当サイトはIBJ側の発表では確認していません。</li>
          </ul>
        </section>

        {/* Pros / Cons */}
        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-green-50/50 rounded-xl p-6">
            <h3 className="font-medium text-green-800 mb-4 tracking-wider">メリット</h3>
            <ul className="space-y-2">
              {pros.map((p) => (
                <li key={p} className="text-sm text-[#2C2C2C]/70 flex gap-2">
                  <span className="text-green-500 shrink-0">+</span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">デメリット</h3>
            <ul className="space-y-2">
              {cons.map((c) => (
                <li key={c} className="text-sm text-[#2C2C2C]/70 flex gap-2">
                  <span className="text-red-400 shrink-0">-</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="ibj-reviews" className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            IBJの口コミ44件を当サイトで集計
          </h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            日本結婚相談所連盟（IBJ）の公式サイトにあるマーズカフェの相談所ページには、口コミが44件掲載されています（平均評価5.0・星5が100%）。当サイトが2026年11月14日に全件を読み、内容に触れている項目ごとに件数を数えました。本文は転載せず、件数のみを掲載しています。1件の投稿が複数の項目に触れている場合は、それぞれに数えています。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-[#F5F0EB]">
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">集計項目</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">件数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">評価の内訳（星5／星4以下）</td><td className="px-4 py-3 text-center">44件／0件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">投稿時期（IBJの表示で1年未満／1年前／2年前／3年前／4年前）</td><td className="px-4 py-3 text-center">8／6／12／12／6件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">カウンセラーが書くプロフィールのPR文に触れている</td><td className="px-4 py-3 text-center">10件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">返信の早さ・定休日のない連絡体制に触れている</td><td className="px-4 py-3 text-center">12件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">料金の手ごろさに触れている</td><td className="px-4 py-3 text-center">6件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">友人・同僚・職場の紹介で入会したと書いている</td><td className="px-4 py-3 text-center">6件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">他の結婚相談所から乗り換えたと書いている</td><td className="px-4 py-3 text-center">4件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">成婚までの活動期間に触れている</td><td className="px-4 py-3 text-center">17件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">　うち6か月以内（3か月・半年×2）</td><td className="px-4 py-3 text-center">3件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">　うち7か月〜1年（7か月×2・9か月・10か月・11か月・1年弱・1年足らず・約1年・1年）</td><td className="px-4 py-3 text-center">9件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">　うち1年超（1年と数か月・1年以上・約2年・休会を挟んで2年ちょっと・婚活パーティ時代から13年）</td><td className="px-4 py-3 text-center">5件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">注意点に触れている（カウンセラーは1人のため、組織力より気軽に相談できるサポートを求める方向け）</td><td className="px-4 py-3 text-center">1件</td></tr>
              </tbody>
            </table>
          </div>
          <ul className="text-xs text-[#2C2C2C]/60 leading-relaxed space-y-1">
            <li>※ 44件のうち1件は、会員ではなく同業の結婚相談所による投稿です（件数の合計には含めています）。</li>
            <li>※ 料金の手ごろさに触れた6件は、いずれもIBJの表示で「2年前」以前の投稿で、現在の入会金88,000円（2026年11月14日確認）より前の料金に対する評価と考えられます。</li>
            <li>※ IBJの口コミは成婚退会の報告が中心で、退会者全体の評価を示すものではありません。</li>
            <li>※ 出典：<a href="https://www.ibjapan.com/area/tokyo/78300/review/" target="_blank" rel="noopener noreferrer" className="underline">IBJ「マーズカフェ」クチコミ一覧</a>（2026年11月14日確認）</li>
          </ul>
        </section>

        <section id="ekiten-reviews" className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            エキテンの口コミ13件を当サイトで集計
          </h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            口コミサイト「エキテン」に掲載されているマーズカフェの口コミ13件（投稿日2019年1月〜2023年7月）を、当サイトが2026年10月22日に確認し（2026年11月14日の再確認でも13件で、新しい投稿はありませんでした）、活動期間と費用に触れた記述を数えました。本文は転載せず、件数のみを掲載しています。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-[#F5F0EB]">
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">集計項目</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">件数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">投稿年（2019年／2020年／2021年／2022年／2023年）</td><td className="px-4 py-3 text-center">3／3／3／3／1件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">成婚・婚約までの活動期間に触れている口コミ</td><td className="px-4 py-3 text-center">9件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">　うち6か月以内（3か月・4か月・5か月・半年）</td><td className="px-4 py-3 text-center">4件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">　うち7か月〜1年（7か月×2・1年以内・1年近く）</td><td className="px-4 py-3 text-center">4件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">　うち1年超（1年半）</td><td className="px-4 py-3 text-center">1件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">費用の総額に触れている口コミ（「20万円ちょっと」「25万円くらい」・いずれも2019〜2020年投稿）</td><td className="px-4 py-3 text-center">2件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">否定的な内容の口コミ</td><td className="px-4 py-3 text-center">0件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">相談所からの返信が付いている口コミ</td><td className="px-4 py-3 text-center">13件</td></tr>
              </tbody>
            </table>
          </div>
          <ul className="text-xs text-[#2C2C2C]/60 leading-relaxed space-y-1">
            <li>※ 投稿は成婚・婚約に至った方のものが中心で、退会者全体の傾向を示すものではありません。</li>
            <li>※ 費用に触れた2件は現在の料金（入会金88,000円・登録料22,000円・成婚料220,000円）より前の投稿です。現在の総額は料金表と1年総額の試算をご確認ください。</li>
            <li>※ 出典：<a href="https://www.ekiten.jp/shop_19195293/review/" target="_blank" rel="noopener noreferrer" className="underline">エキテン「結婚相談所マーズカフェ」の口コミ</a>（2026年10月22日確認）</li>
          </ul>
        </section>

        <section id="monthly" className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            公式のお知らせから集計した月別の成婚退会者数
          </h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            マーズカフェは、公式トップページのお知らせで毎月の成婚退会者数を男女別に公表しています。当サイトが2026年12月28日に確認し、2025年1月〜2026年11月分を集計しました。<strong>2025年は年間38名（男性19名・女性19名）、2026年は1〜11月で35名（男性16名・女性19名）</strong>です。1か月あたり2〜5名で推移していましたが、2026年10月は7名、11月は2名（いずれも女性）でした。2025年1〜11月の33名と比べると、2026年の同時期は35名です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-[#F5F0EB]">
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">月</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">2025年</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">2026年</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">1月</td><td className="px-4 py-3 text-center">3名（男性1・女性2）</td><td className="px-4 py-3 text-center">3名（男性1・女性2）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">2月</td><td className="px-4 py-3 text-center">4名（男性3・女性1）</td><td className="px-4 py-3 text-center">2名（男性1・女性1）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">3月</td><td className="px-4 py-3 text-center">3名（男性1・女性2）</td><td className="px-4 py-3 text-center">2名（男性1・女性1）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">4月</td><td className="px-4 py-3 text-center">3名（男性2・女性1）</td><td className="px-4 py-3 text-center">3名（男性2・女性1）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">5月</td><td className="px-4 py-3 text-center">2名（男性1・女性1）</td><td className="px-4 py-3 text-center">4名（男性2・女性2）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">6月</td><td className="px-4 py-3 text-center">3名（男性1・女性2）</td><td className="px-4 py-3 text-center">4名（男性2・女性2）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">7月</td><td className="px-4 py-3 text-center">4名（男性2・女性2）</td><td className="px-4 py-3 text-center">2名（男性1・女性1）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">8月</td><td className="px-4 py-3 text-center">3名（男性1・女性2）</td><td className="px-4 py-3 text-center">3名（男性1・女性2）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">9月</td><td className="px-4 py-3 text-center">3名（男性2・女性1）</td><td className="px-4 py-3 text-center">3名（男性2・女性1）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">10月</td><td className="px-4 py-3 text-center">2名（男性1・女性1）</td><td className="px-4 py-3 text-center">7名（男性3・女性4）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">11月</td><td className="px-4 py-3 text-center">3名（男性2・女性1）</td><td className="px-4 py-3 text-center">2名（女性2）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">12月</td><td className="px-4 py-3 text-center">5名（男性2・女性3）</td><td className="px-4 py-3 text-center">－</td></tr>
                <tr className="border-t border-gray-100 bg-[#FAF7F2]"><td className="px-4 py-3 font-medium">合計</td><td className="px-4 py-3 text-center font-medium">38名（男性19・女性19）</td><td className="px-4 py-3 text-center font-medium">35名（1〜11月・男性16・女性19）</td></tr>
              </tbody>
            </table>
          </div>
          <ul className="text-xs text-[#2C2C2C]/60 leading-relaxed space-y-1">
            <li>※ 人数は公式のお知らせ（例：2026年11月2日「10月は7名(男性3名・女性4名)が成婚退会されました」）の記載をそのまま集計したものです。成婚率72.5%（2025年1〜12月の全退会者に占める成婚退会者の割合・公式）の算出に使われた退会者総数は公表されていません。</li>
            <li>※ 公式サイトの「成婚STORY」は2026年12月25日掲載の125件目が最新です（2026年12月28日確認）。</li>
            <li>※ 出典：<a href="https://marzcafe.com/" target="_blank" rel="noopener noreferrer" className="underline">マーズカフェ公式サイト（お知らせ）</a>（2026年12月28日確認）</li>
          </ul>
        </section>

        <section id="story" className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            公式の成婚STORY125件を年齢・性別で集計
          </h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            マーズカフェの公式サイトには、成婚した会員のエピソードを紹介する「成婚STORY」が125件掲載されています。当サイトが2026年12月28日に一覧の全7ページを確認し、表示されている年齢と性別を集計しました。<strong>30代が71件（57％）、40代が36件（29％）</strong>で、掲載年齢の中央値は男性38歳・女性36歳です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-[#F5F0EB]"><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">掲載年齢</th><th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">男性</th><th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">女性</th><th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">合計</th></tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">20代</td><td className="px-4 py-3 text-center">4件</td><td className="px-4 py-3 text-center">8件</td><td className="px-4 py-3 text-center">12件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">30〜34歳</td><td className="px-4 py-3 text-center">14件</td><td className="px-4 py-3 text-center">23件</td><td className="px-4 py-3 text-center">37件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">35〜39歳</td><td className="px-4 py-3 text-center">17件</td><td className="px-4 py-3 text-center">17件</td><td className="px-4 py-3 text-center">34件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">40〜44歳</td><td className="px-4 py-3 text-center">12件</td><td className="px-4 py-3 text-center">13件</td><td className="px-4 py-3 text-center">25件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">45〜49歳</td><td className="px-4 py-3 text-center">6件</td><td className="px-4 py-3 text-center">5件</td><td className="px-4 py-3 text-center">11件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">50歳以上</td><td className="px-4 py-3 text-center">3件</td><td className="px-4 py-3 text-center">3件</td><td className="px-4 py-3 text-center">6件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">合計</td><td className="px-4 py-3 text-center">56件</td><td className="px-4 py-3 text-center">69件</td><td className="px-4 py-3 text-center">125件</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">最年少／最年長</td><td className="px-4 py-3 text-center">25歳／67歳</td><td className="px-4 py-3 text-center">24歳／53歳</td><td className="px-4 py-3 text-center">24歳／67歳</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            タイトルにお見合いの回数が書かれている記事は8件あり、2回・4回（2件）・38回・60回・100回・153回・200回超と差があります。お見合いの回数が多くなる場合、1件ごとに2,200円がかかるAコースより、お見合い料0円のBコースのほうが費用を抑えられます（<a href="#course-calc" className="underline">損益分岐の計算</a>）。
          </p>
          <ul className="text-xs text-[#2C2C2C]/60 leading-relaxed space-y-1">
            <li>※ 相談所が選んで掲載している成婚者の記事の集計です。会員全体の年齢構成や、年代別の成婚率を示すものではありません。</li>
            <li>※ 出典：<a href="https://marzcafe.com/voice/" target="_blank" rel="noopener noreferrer" className="underline">マーズカフェ公式「成婚STORY」</a>（Vol.1〜Vol.125・2026年12月28日確認）</li>
          </ul>
        </section>

        <section id="flow" className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            入会条件・必要書類・成婚までの流れ
          </h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            公式の「よくあるご質問」と「入会からご結婚までのサポート」に掲載されている内容を、当サイトで表にまとめました（2026年12月14日確認）。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-[#F5F0EB]">
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">項目</th>
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">公式の記載</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">入会条件</td><td className="px-4 py-3">20歳以上で定職をお持ちの方。独自の基準により入会を断る場合あり。離婚歴があっても入会可</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">入会時の必要書類</td><td className="px-4 py-3">身分証明書（運転免許証またはパスポートのコピー）、住民票・独身証明書（いずれも過去3か月以内の原本）、銀行印、契約書・申込書、最終学歴証明書（卒業証書のコピーまたは卒業証明書・高卒の方は不要）、収入証明書（男性のみ・源泉徴収票など）、資格証明書（資格をお持ちの方のみ）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">遠方の方の契約</td><td className="px-4 py-3">Zoomで説明を受け、契約書・プロフィールシートと必要書類を郵送でやり取りして入会可能</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">写真・プロフィール</td><td className="px-4 py-3">提携スタジオを紹介。写真は「非公開」「申込時のみ公開」も選択可</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">お見合い</td><td className="px-4 py-3">約1時間。原則は対面で、双方が同意した場合はオンライン。結果の返答期限は翌日13時</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">交際期間の目安</td><td className="px-4 py-3">仮交際2か月（他の方とのお見合い・仮交際も可）→ 真剣交際1か月（他の方との交際・お見合いは不可）。公式は「3か月はあくまでも目安」としています</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">成婚（婚約）退会の時点</td><td className="px-4 py-3">プロポーズ後、お互いの親に紹介し承諾が得られた時点</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">成婚料がかからない場合</td><td className="px-4 py-3">活動中に相談所外で出会い、退会する場合</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">休会・退会</td><td className="px-4 py-3">休会費は月300円（料金ページではIBJのみの場合）・休会は原則3か月。退会に費用はかからない</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">クーリングオフ・中途解約</td><td className="px-4 py-3">契約日を含め8日間は無条件で解約でき、受領金額は全額返還。8日経過後は書面により中途解約が可能</td></tr>
              </tbody>
            </table>
          </div>
          <ul className="text-xs text-[#2C2C2C]/60 leading-relaxed space-y-1">
            <li>※ 書類の細目や中途解約時の返金額は、契約前に相談所へご確認ください。</li>
            <li>※ 出典：<a href="https://marzcafe.com/qa/" target="_blank" rel="noopener noreferrer" className="underline">よくあるご質問</a>・<a href="https://marzcafe.com/step/" target="_blank" rel="noopener noreferrer" className="underline">入会からご結婚までのサポート</a>・<a href="https://marzcafe.com/price/" target="_blank" rel="noopener noreferrer" className="underline">料金プラン</a>・<a href="https://marzcafe.com/tsccl/" target="_blank" rel="noopener noreferrer" className="underline">特定商取引法について</a>（いずれも2026年12月14日確認）</li>
          </ul>
        </section>

        <section id="course-calc" className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            AコースとBコースの損益分岐と6か月の総額（当サイト試算）
          </h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            公式料金（2026年12月30日確認）をもとに当サイトで計算しました。月会費の差は3,300円（11,000円−7,700円）で、Aコースのお見合い料は1件2,200円です。3,300円÷2,200円＝1.5のため、<strong>お見合いが月1.5件より多い場合はBコース、少ない場合はAコースのほうが費用を抑えられる</strong>計算になります。公式の目安（6か月でお見合い11回＝月約1.8回）の前提では、Bコースのほうが4,400円安くなります。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-[#F5F0EB]">
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">6か月活動した場合</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">Aコース</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">Bコース</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">成婚した場合（入会金＋登録料＋月会費6か月＋成婚料）</td><td className="px-4 py-3 text-center">376,200円＋お見合い料</td><td className="px-4 py-3 text-center">396,000円</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">　うちお見合い11回の場合（公式の目安と同じ前提）</td><td className="px-4 py-3 text-center">400,400円</td><td className="px-4 py-3 text-center">396,000円</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">成婚せずに退会した場合（入会金＋登録料＋月会費6か月）</td><td className="px-4 py-3 text-center">156,200円＋お見合い料</td><td className="px-4 py-3 text-center">176,000円</td></tr>
              </tbody>
            </table>
          </div>
          <ul className="text-xs text-[#2C2C2C]/60 leading-relaxed space-y-1">
            <li>※ 金額は税込です。2団体加盟（IBJ＋TMS）のオプション（月額＋2,200円・最初の2か月は無料）、写真撮影費、お見合い時の飲食代などは含みません。</li>
            <li>※ お見合い料は「お見合い成立1回につき」かかる料金です（公式の料金説明）。登録後1か月以内はコースを変更できます（公式トップ）。</li>
            <li>※ 出典：<a href="https://marzcafe.com/price/" target="_blank" rel="noopener noreferrer" className="underline">マーズカフェ 料金プラン</a>（2026年12月30日確認）</li>
          </ul>
        </section>

        <section id="fit" className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            マーズカフェが向いている方・向いていない方
          </h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            公式サイトの掲載内容と、当サイトで集計した口コミの傾向から整理しました。最終的には無料カウンセリングでご確認ください。
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="font-medium text-[#A08447] mb-3 tracking-wider">向いている方</h3>
              <ul className="space-y-2 text-sm text-[#2C2C2C]/70 leading-relaxed">
                <li>・30代〜40代で活動する方（公式トップでは会員の約7割）</li>
                <li>・カウンセラーにPR文を作成してもらいたい方（IBJの口コミ44件中10件が言及）</li>
                <li>・連絡の速さを重視する方（公式は原則12時間以内に返信・年中無休）</li>
                <li>・地方在住でZoomと郵送で契約・活動したい方</li>
                <li>・他の結婚相談所からの乗り換えを考えている方（乗り換え限定コースは入会金77,000円）</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 p-6">
              <h3 className="font-medium text-[#2C2C2C]/70 mb-3 tracking-wider">向いていない可能性がある方</h3>
              <ul className="space-y-2 text-sm text-[#2C2C2C]/70 leading-relaxed">
                <li>・複数のカウンセラーが在籍する組織的なサポートを求める方（公式のカウンセラー紹介は代表1名）</li>
                <li>・中野以外の店舗で対面相談をしたい方（拠点は1か所）</li>
                <li>・初期費用を抑えたい方（入会金88,000円＋登録料22,000円）</li>
                <li>・定職のない方、20歳未満の方（公式の入会条件の対象外）</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 tracking-widest">他社との比較</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-100 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-[#F5F0EB]">
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">比較項目</th>
                  <th className="px-4 py-3 text-center font-medium text-[#A08447]">マーズカフェ</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">naco-do</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">エン婚活エージェント</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">月会費</td><td className="px-4 py-3 text-center">7,700円〜11,000円</td><td className="px-4 py-3 text-center">16,800円</td><td className="px-4 py-3 text-center">{yenOr(EN_FEE.monthly)}</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">初期費用</td><td className="px-4 py-3 text-center">110,000円</td><td className="px-4 py-3 text-center">66,000円</td><td className="px-4 py-3 text-center">{yenOr(EN_FEE.initial)}</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">会員数</td><td className="px-4 py-3 text-center">約18万人（2団体加盟時）</td><td className="px-4 py-3 text-center">検索会員数19.1万人（3連盟・2026年11月12日公式確認）</td><td className="px-4 py-3 text-center">紹介可能17.4万人以上（全DB合計・2026年6月時点）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">タイプ</td><td className="px-4 py-3 text-center">仲人型</td><td className="px-4 py-3 text-center">オンライン完結型</td><td className="px-4 py-3 text-center">オンライン完結型</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">特徴</td><td className="px-4 py-3 text-center">成婚率72.5%（自社発表）</td><td className="px-4 py-3 text-center">低価格帯のオンライン型</td><td className="px-4 py-3 text-center">全額返金保証</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <ReviewFacts
          name="マーズカフェ"
          checkedOn="2026年12月30日"
          voicesCheckedOn="2026年12月14日"
          officialUrl="https://marzcafe.com/"
          feeHead={["項目", "Aコース", "Bコース", "乗り換え限定"]}
          feeRows={[
            ["入会金", "88,000円", "88,000円", "77,000円"],
            ["登録料", "22,000円", "22,000円", "22,000円"],
            ["月会費", "7,700円", "11,000円", "11,000円"],
            ["お見合い料", "2,200円／件", "0円", "0円"],
            ["成婚料", "220,000円", "220,000円", "220,000円"],
          ]}
          feeNotes={["金額は税込です。各コースとも、お見合い申し込みは月100名まで、紹介は月3名以上、面談は無制限です。", "入会金は、当サイトが2026年10月28日に確認した時点ではA・Bコース66,000円、乗り換え限定コース55,000円でした。", "公式の目安：Aコースで活動6か月・お見合い11回の場合、合計400,400円。", "オプション：2団体加盟（IBJ＋TMS）は月額費＋2,200円（最初の2か月は無料）、休会費はIBJのみ月額300円。"]}
          estimate={[
            { label: "Aコース（お見合い料は件数分を別途）", formula: "88,000円＋22,000円＋7,700円×12＋220,000円", total: "422,400円＋お見合い料" },
            { label: "Bコース", formula: "88,000円＋22,000円＋11,000円×12＋220,000円", total: "462,000円" },
          ]}
          company={[
            ["運営", "株式会社マーズ（運営組織名：マーズカフェ）"],
            ["代表", "増田修蔵"],
            ["設立", "2009年4月"],
            ["所在地", "東京都中野区中野2丁目28-3 オルド中野ビル2F（中野駅南口 徒歩3分）"],
            ["加盟", "IBJ・TMS"],
            ["受付", "10:00〜21:00・定休日なし"],
            ["電話", "03-5937-2436（公式サイト掲載・2026年12月14日確認）"],
          ]}
          reviewNote="Googleマップの「結婚相談所マーズカフェ」は口コミ39件・評価5.0でした（当サイトが2026年8月18日に取得）。口コミ件数が少ない段階での評価のため、件数とあわせてご覧ください。"
          good={[
            { text: "カウンセラーが書くプロフィールのPR文でお見合いが組みやすくなったという声（44件中10件）", source: "IBJ クチコミ一覧（2026年11月14日に当サイトが集計）" },
            { text: "返信が早く、定休日なく相談できるという声（44件中12件）", source: "同上" },
            { text: "一人ひとりの考えや条件に合わせてアドバイスしてくれるという声", source: "比較記事（M2W）に掲載のエキテン口コミ・独自アンケート" },
            { text: "不安な気持ちに寄り添い励ましてくれたという声", source: "比較記事（M2W）" },
            { text: "他社から乗り換えて成婚できたという声", source: "比較記事（M2W）" },
          ]}
          bad={[
            { text: "否定的な口コミは確認した範囲では見当たりませんでした。比較記事が挙げる注意点は「入会書類が多い」「Aコースはお見合い料がかかる」の2点です", source: "比較記事（M2W）" },
            { text: "カウンセラーは1人のため、組織力より気軽に相談できるサポートを求める方に向いているという指摘（44件中1件）", source: "IBJ クチコミ一覧（2026年11月14日確認）" },
          ]}
          sources={[
            { name: "マーズカフェ 料金（公式）", url: "https://marzcafe.com/price/" },
            { name: "マーズカフェ 相談所概要（公式）", url: "https://marzcafe.com/company/" },
            { name: "マーズカフェ プロフィール作成（公式）", url: "https://marzcafe.com/profile/" },
            { name: "マーズカフェ よくあるご質問（公式）", url: "https://marzcafe.com/qa/" },
            { name: "マーズカフェ サービスの特徴（公式・2026年12月14日確認）", url: "https://marzcafe.com/service/" },
            { name: "マーズカフェ 入会からご結婚までのサポート（公式・2026年12月14日確認）", url: "https://marzcafe.com/step/" },
            { name: "マーズカフェ 特定商取引法について（公式・2026年12月14日確認）", url: "https://marzcafe.com/tsccl/" },
            { name: "M2W マーズカフェの口コミ・評判", url: "https://matching-two.com/marzcafe/" },
            { name: "エキテン 結婚相談所マーズカフェの口コミ（2026年10月22日確認・11月14日再確認）", url: "https://www.ekiten.jp/shop_19195293/review/" },
            { name: "IBJ マーズカフェ クチコミ一覧（2026年11月14日確認）", url: "https://www.ibjapan.com/area/tokyo/78300/review/" },
          ]}
        />

              <FeePosition slug="mars-cafe" />

<section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            マーズカフェと他社を比較して選ぶ
          </h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            マーズカフェがご自身に合うかを判断する際は、料金総額・会員数・サポート形式を他社と比較することをおすすめします。
          </p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/compare/" className="text-[#A08447] underline">結婚相談所の料金比較（24社一覧）を見る</Link></li>
            <li><Link href="/review/zwei/" className="text-[#A08447] underline">ツヴァイの評判・料金を見る</Link></li>
            <li><Link href="/review/naco-do/" className="text-[#A08447] underline">naco-doの評判・料金を見る</Link></li>
            <li><Link href="/review/smartread/" className="text-[#A08447] underline">スマリッジの評判・料金を見る</Link></li>
          </ul>
        </section>

        {/* FAQ */}

        <FlowGuide name={overview.name} initialFee={overview.initialFee} monthlyFee={overview.monthlyFee} matchingFee={overview.matchingFee} />
        <section id="faq" className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            よくある質問
          </h2>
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
          <a href="https://t.felmat.net/fmcl?ak=K2473Q.1.A49782R.Z1361712" target="_blank" rel="nofollow noopener noreferrer">
            <img src="https://t.felmat.net/fmimg/K2473Q.A49782R.Z1361712" width={300} height={250} alt="マーズカフェ" className="mx-auto max-w-full h-auto" />
          </a>
        </div>

        {/* CTA */}
        

        <section className="bg-[#333333] rounded-2xl p-10 text-white text-center mb-12">
          <h2 className="text-xl font-light mb-4 tracking-widest">マーズカフェの無料相談を予約する</h2>
          <p className="text-white/50 text-sm mb-8 tracking-wider">無料相談で、コースの違いと総額をご確認いただけます</p>
          <a href="https://t.felmat.net/fmcl?ak=K2473Q.1.A49782R.Z1361712" target="_blank" rel="nofollow noopener noreferrer" className="inline-block bg-[#A08447] hover:bg-[#8A7239] text-white font-normal py-3 px-8 rounded-full transition-colors tracking-widest">公式サイトへ</a>
        </section>

        {/* Related */}
        <section>
          <h2 className="text-lg font-light mb-4 tracking-widest">他の結婚相談所も見る</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {relatedServices.map((s) => (
              <Link
                key={s.name}
                href={s.path}
                className="bg-white border border-gray-100 rounded-lg p-4 text-center text-sm font-normal hover:border-[#A08447] hover:text-[#A08447] transition-colors tracking-wider"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </section>
      <AuthorBox />
      <BrandStores href="/review/mars-cafe/" brandName="マーズカフェ" />

      </article>
    </>
  );
}

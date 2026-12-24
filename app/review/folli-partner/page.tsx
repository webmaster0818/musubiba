import Link from "next/link";
import { feeCheckedOn } from "@/data/fees";
import BrandStores from "@/components/BrandStores";
import { ReviewVoices } from "@/components/ReviewFacts";
import Breadcrumb from "@/components/Breadcrumb";
import FeePosition from "@/components/FeePosition";
import AuthorBox from "@/components/AuthorBox";
import A8Banner from "@/components/A8Banner";
import FlowGuide from "@/components/FlowGuide";
import ReviewExtra from "@/components/ReviewExtra";

export const metadata = {
  title: "東京フォリパートナーの口コミ・評判｜IBJ口コミ89件をテーマ別に集計・成婚率71.5%の定義・5コース料金【2026年10月】",
  description:
    `東京フォリパートナー（IBJ加盟の仲人型）の口コミ・評判を、IBJ公式サイトの口コミ89件（平均4.8）の全件テーマ別集計と低評価2件の内容、エキテンの掲載状況で整理しています。5コースの料金（${feeCheckedOn("folli-partner")}公式確認）・申込上限・紹介人数、成婚率71.5%（自社公称）の定義、解約条件も掲載しています。`,
};

const overview = {
  name: "東京フォリパートナー（FOLLI PARTNER）",
  company: "株式会社フォリパートナー（東京都渋谷区代々木1-25-5）",
  type: "仲人型（IBJ正規加盟・優良認定加盟店）",
  founded: "2014年9月設立（結婚相談所事業は2009年から）・代表 守部弘昭・資本金1,000万円",
  area: "東京4店舗（代々木本店/神田・秋葉原/日本橋・茅場町/青山）＋横浜1店舗＋Zoomで全国対応",
  initialFee: "110,000円〜250,000円（コース別・税込）",
  monthlyFee: "16,500円〜22,000円（コース別・税込）",
  matchingFee: "250,000円〜300,000円（コース別・税込）",
  omiaiFee: "全コース0円",
  successRate:
    "71.5%（自社公称。直近1年〈公式の算出期間の表記は2025年12月〜2026年12月・2026年12月14日確認〉の成婚退会者÷全退会者〈相談所以外での成婚を除く〉）",
};

const plans = [
  { name: "ライト", initial: "110,000円", monthly: "16,500円", seikon: "250,000円", total6: "約459,000円", total: "約558,000円" },
  { name: "スタンダード", initial: "150,000円", monthly: "18,700円", seikon: "260,000円", total6: "約522,200円", total: "約634,400円" },
  { name: "スーペリア", initial: "250,000円", monthly: "22,000円", seikon: "300,000円", total6: "約682,000円", total: "約814,000円" },
  { name: "リスタート（再婚向け）", initial: "220,000円", monthly: "22,000円", seikon: "280,000円", total6: "約632,000円", total: "約764,000円" },
  { name: "メンズ", initial: "180,000円", monthly: "22,000円", seikon: "280,000円", total6: "約592,000円", total: "約724,000円" },
];

const strengths = [
  {
    title: "成婚率71.5%を算出定義とあわせて公表（自社公称）",
    desc: "公表されている成婚率71.5%は「直近1年（公式の算出期間の表記は2025年12月〜2026年12月。公式「よくある質問」には「2025年9月〜2026年9月実績」の表記が残っています・2026年12月14日確認）の成婚退会者÷全退会者（相談所以外での成婚を除く）」という算出定義が明示されています。在籍300名以上の大手基準での算出で、定義を示さずに高い数字だけを掲げる相談所と比べて検証しやすいのが特徴です。平均成婚期間は10ヶ月（自社公称）とされています。",
  },
  {
    title: "マーケティングの考え方を取り入れた婚活設計と少人数担当制",
    desc: "市場分析の考え方を婚活に応用した「戦略的な婚活設計」を掲げ、カウンセラー1名あたりの担当会員を30名程度までに抑える少人数担当制をとっています。担当あたりの人数を絞ることで、活動計画の立案やお見合い後のフィードバックに時間をかけやすい体制です。",
  },
  {
    title: "毎月の紹介人数保証と全コースお見合い料無料",
    desc: "コース別に毎月1〜3名の紹介人数保証があり、「入会したのに紹介がない」という事態を防ぐ設計です。また全コースでお見合い料が0円のため、お見合いの回数を気にせず活動できます。料金は初期費用・月会費・成婚料の3項目のみと明示されています。",
  },
  {
    title: "IBJサミット・IBJ Awardの受賞実績",
    desc: "IBJサミット2023（2023年10月）では成婚数・成婚率の2部門でTOP7表彰、さらに「IBJ AWARD 2026上期」を受賞したと公式サイトで告知しています（2026年7月9日のお知らせ）。公式サイトによると、サミット当時のIBJ加盟相談所は全国約4,050社で、成婚数と成婚率の両部門のTOP10に入ったのはフォリパートナーを含めて3社（同社発表）です。このほか、2020年度に入会者数・成婚者数で全国TOP10の表彰を受けたと記載しています。公式サイトのコラムでは、IBJ AWARD 2026上期のPREMIUM部門の受賞は547社（対象3,273社）とIBJ公式サイトの表彰実績を引用して説明しています（いずれも2026年12月14日確認）。IBJ加盟店の中での相対的な実績を第三者（IBJ連盟）の表彰制度で確認できる点は、数字の裏付けとして参考になります。",
  },
];

const pros = [
  "成婚率71.5%（自社公称）を算出定義とあわせて公表しており、検証しやすい",
  "全コースお見合い料0円・料金は初期/月会費/成婚料の3項目のみで明確",
  "コース別に毎月1〜3名の紹介人数保証がある",
  "カウンセラー1名につき30名程度までの少人数担当制",
  "東京4店舗＋横浜1店舗に加えZoomで全国対応",
];

const cons = [
  "広告の「会員数・成婚数No.1」はIBJ連盟自体の実績で、フォリパートナー単体のNo.1ではない点に注意が必要",
  "成婚料が250,000円〜300,000円と、成婚料無料のオンライン型より総額は高くなりやすい",
  "店舗は東京・横浜のみで、対面サポートを受けられるのは首都圏中心",
  "IBJの口コミは成婚者の投稿が中心で、紹介や面談の対応が形式的だったという低評価も1件ある（2026年12月14日確認）",
];

const faqs = [
  {
    q: "フォリパートナーの成婚率71.5%はどうやって算出されていますか？",
    a: "自社公称の数値で、算出定義は「直近1年（公式の算出期間の表記は2025年12月〜2026年12月・2026年12月14日確認）の成婚退会者÷全退会者（相談所以外での成婚を除く）」です。在籍300名以上の大手基準での算出とされています。なお一部の紹介記事に見られる「成婚率68%」は旧数値です。最新の数値と定義は無料相談で直接確認することをおすすめします。",
  },
  {
    q: "広告の「会員数・成婚数No.1」はフォリパートナーがNo.1という意味ですか？",
    a: "いいえ。この表記はフォリパートナーが加盟するIBJ（日本結婚相談所連盟）自体の実績（日本マーケティングリサーチ機構調べ）を指すもので、フォリパートナー単体が業界No.1という意味ではありません。IBJ加盟店の多くが同様の表記を使っているため、「どの主体のNo.1なのか」を確認して読むことが大切です。",
  },
  {
    q: "フォリパートナーのお見合い料はかかりますか？",
    a: "全コースでお見合い料は0円です。料金は初期費用・月会費・成婚料の3項目のみで、コースにより初期費用110,000円〜250,000円、月会費16,500円〜22,000円、成婚料250,000円〜300,000円（いずれも税込）です。別途、担当カウンセラー指名11,000円、撮影同行16,500円などのオプションがあります。",
  },
  {
    q: "フォリパートナーの会員期間と2年目以降の費用を教えてください",
    a: "会員期間は12ヶ月です。2年目以降は月会費のみで活動を継続できます（初期費用の再納入は不要）。",
  },
  {
    q: "途中で退会した場合、違約金はかかりますか？",
    a: "公式の料金ページの特定商取引法の表記では、契約書面の交付から8日以内であればクーリングオフが可能です（よくある質問では「入会契約日から8日以内」と記載・2026年11月19日確認）。中途解約の場合の負担は、サービス提供前であれば3万円のみ、提供後は提供済みのサービス（入会金・初期費用・月会費）のみとされています。契約条件の詳細は、入会前の説明時に書面にてご確認ください。",
  },
  {
    q: "フォリパートナーは地方在住でも利用できますか？",
    a: "店舗は東京4店舗（代々木本店・神田/秋葉原・日本橋/茅場町・青山）と横浜1店舗ですが、Zoomでの面談に対応しており全国から利用できます。対面での手厚い面談を重視する場合は、通える範囲に店舗があるかをご確認ください。",
  },
  {
    q: "フォリパートナーに悪い口コミはありますか？",
    a: "IBJ公式サイトの口コミ89件のうち、星3以下は2件です（星2・星1が各1件、2026年12月14日確認）。星1（2026年12月14日時点で「3ヵ月前」の表示）は、契約上の紹介が形式的で、面談の対応にも積極性を感じず、IBJのシステムを提供しているだけに感じたという内容です。星2（「2年前」の表示）は、入会前のZoom面談でのカウンセラーの態度に不満があり入会しなかったという内容です。残る87件は星4以上です。",
  },
  {
    q: "コースごとのお見合い申込み上限と紹介人数は？",
    a: "公式の料金ページ（2026年12月14日確認）では、お見合い申込みの上限は月にライト75名・スタンダード100名・スーペリア100名（活動状況に応じて増加可）・リスタート150名・メンズ150名、紹介人数は月にライト1名以上・スタンダード2名以上・スーペリア3名以上・リスタート2名以上・メンズ2名以上です。なお、IBJ公式サイトの相談所ページではスーペリアの申込上限が200件/月と記載されており（2026年12月14日確認）、表記が異なります。",
  },
  {
    q: "休会はできますか？費用はかかりますか？",
    a: "公式の「よくある質問」（2026年12月25日確認）では、契約期間中は何回でも休会でき、連続で休会できるのは最長1年間とされています。休会中はデータ保持料として1か月につき2,200円（税込）がかかり、休会開始の10日前までに申し出る必要があります。お見合いが成立している間や、申し込み中・返答待ちの間は休会できず、その状態で休会する場合は1件につき1万円（税込）の違約金がかかると記載されています。",
  },
  {
    q: "入会後に担当カウンセラーを変更できますか？",
    a: "公式の「よくある質問」（2026年12月14日確認）では、初回の説明から成婚まで同じ専属カウンセラーが担当する体制のため、希望に応じて都度変更することは受け付けていないとしています。そのうえで、相性などの問題がある場合は、理由や状況を客観的に判断し、必要であれば担当変更も可能と記載しています。女性カウンセラーなどの希望がある場合は、説明前または入会手続き前に申し出る必要があります。",
  },
  {
    q: "6ヶ月で成婚した場合の費用はいくらですか？",
    a: "初期費用＋月会費6ヶ月分＋成婚料で当サイトが算出すると、ライト約459,000円、スタンダード約522,200円、スーペリア約682,000円、リスタート約632,000円、メンズ約592,000円です（オプション費用は含みません）。公式の「よくある質問」では、ライトコースで平均成婚期間10ヶ月の場合の費用を「おおよそ50万円程度」と案内しています（当サイトの同条件の算出では525,000円・2026年12月14日確認）。",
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
  { name: "nikoブライダル", path: "/review/niko-bridal/" },
  { name: "ツヴァイ", path: "/review/zwei/" },
  { name: "naco-do", path: "/review/naco-do/" },
  { name: "エン婚活エージェント", path: "/review/en-konkatsu/" },
];

// 競合上位記事との差分（2026-10-14 競合比較で追加）
const REVIEW_EXTRA = {
  "name": "東京フォリパートナー",
  "ratings": [
    {
      "media": "IBJ公式サイト 東京フォリパートナーのクチコミ",
      "score": "平均4.8",
      "count": "92件（2026年12月25日時点）",
      "detail": "12月14日に全9ページを確認した89件の内訳は、星5が82件（92%）・星4が5件（6%）・星2と星1が各1件です。12月25日の再確認では92件に増え、増えた3件はいずれも星5でした。IBJの相談所ページの成婚者エピソードは30件です。",
      "url": "https://www.ibjapan.com/area/tokyo/70545/"
    },
    {
      "media": "エキテン 結婚相談所 東京 フォリパートナー",
      "score": "3.22",
      "count": "6件",
      "detail": "ページに表示されている3件は2017年10月〜11月の投稿で、評価は4.50・5.00・5.00です。エキテン独自の算出による表示値のため、表示中の3件の評価とは一致しません（2026年10月25日確認）。",
      "url": "https://www.ekiten.jp/shop_6890530/"
    }
  ],
  "ratingNotes": [
    "IBJ公式サイト（日本結婚相談所連盟の運営サイト）の相談所ページに掲載されている口コミです。",
    "「フォリパートナー 口コミ」の検索上位では、IBJ公式サイトのほか、結婚相談所の口コミ評判サイト（jm-h.com）にも277件の投稿が掲載されています（直近5年の星評価172件の平均4.61・2026年12月3日確認）。同サイトは利用者が投稿する形式で、当サイトでは各投稿の内容を検証していません。"
  ],
  "fitYes": [
    "東京・横浜のサロンに通える人、またはZoomで十分な人",
    "担当1人あたり30名程度の少人数担当制を重視する人",
    "お見合い料0円で、毎月の紹介人数保証がほしい人",
    "外国籍の人・再婚の人（公式FAQで入会可と明記）"
  ],
  "fitNo": [
    "成婚料250,000〜300,000円を避けたい人",
    "首都圏から離れていて対面サポートを重視する人",
    "広告の「No.1」表記をフォリパートナー単体の実績として重視していた人（同表記はIBJ連盟の実績です）"
  ],
  "entry": [
    [
      "入会資格",
      "20歳以上の独身の方が対象です。男性は安定した収入があることが条件です。面談・カウンセリングと審査を経て入会となります。年齢の上限はありません（IBJの入会規定）。"
    ],
    [
      "必要書類",
      "住民票（3ヶ月以内の原本）、独身証明書（3ヶ月以内の原本）、写真付き身分証明書のコピー、最終学歴証明書（短大卒以上）、収入証明書（源泉徴収票・確定申告書等）などが必要です。"
    ],
    [
      "外国籍・再婚",
      "外国籍の方も入会できます（語学に強いカウンセラーが在籍）。婚歴のある方も入会できます。"
    ]
  ],
  "entrySource": "東京フォリパートナー公式「よくある質問」"
};

export default function FolliPartnerReview() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "東京フォリパートナー" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          東京フォリパートナーの口コミ・評判｜成婚率71.5%の算出定義・5コース料金・No.1表記の読み方を検証
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月25日（公式の成婚退会者アンケートにもとづく年代別の活動期間とお見合い件数、休会の条件、IBJ公式サイトの2025年度の成婚数と、12月14日以降に増えた口コミ3件の内容を追加。料金・申込上限・紹介人数・成婚率の算出期間・受賞歴を2026年12月14日に公式サイトで再確認し、料金は変更なし。IBJ公式サイトの口コミを89件に更新し、増えた2件をテーマ別集計に追加。6ヶ月で成婚した場合の総額目安、担当カウンセラー変更の扱い、IBJサミット2023・IBJ AWARD 2026上期の受賞の範囲を公式の記載にもとづき追加）</p>

        {/* 結論box */}
        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />東京フォリパートナーの特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>特徴</strong>：IBJ正規加盟・優良認定加盟店の仲人型相談所です。<strong>成婚率71.5%（自社公称）を算出定義とあわせて公表</strong>（直近1年の成婚退会者÷全退会者・相談所以外での成婚を除く）しており、IBJサミット2023で成婚数/成婚率2部門TOP7表彰（両部門のTOP10入りは全国約4,050社中3社・同社発表）、IBJ AWARD 2026上期も受賞しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：5コース制で初期費用110,000円〜・月会費16,500円〜・成婚料250,000円〜（税込・全コースお見合い料0円）。<strong>スタンダードで1年活動した場合の総額目安は約63.4万円</strong>、6ヶ月で成婚した場合は約52.2万円です（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>注意点</strong>：広告で見かける「会員数・成婚数No.1」は<strong>IBJ連盟自体の実績（日本マーケティングリサーチ機構調べ）で、フォリパートナー単体のNo.1ではありません</strong>。この点を踏まえてご検討ください（詳細は本文で説明しています）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>口コミの傾向</strong>：IBJ公式サイトの口コミ89件（平均4.8・2026年12月14日確認）では、成婚の報告が63件、カウンセラーの親身さ・丁寧さに触れた投稿が51件、プロフィール作成の支援に触れた投稿が43件です。星3以下は2件です（<a href="#review-themes" className="underline text-[#A08447]">テーマ別の集計</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：首都圏（東京・横浜）で店舗面談を受けたい方、数字の算出根拠を示す相談所を選びたい方、お見合いの回数を気にせず活動したい方に適しています。Zoomに対応しているため、地方からも利用できます。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 mt-4 leading-relaxed">※本ページの料金・成婚率の算出期間・受賞歴は2026年12月14日に公式サイトで確認した公表情報（税込）にもとづきます。成婚率等は自社公称値です。ご利用前に、<strong>公式サイトおよび無料相談</strong>にて最新の数値・契約条件をご確認ください。</p>
        </div>

        <A8Banner ad="folli" />

        {/* Overview table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-12">
          <div className="bg-[#A08447] text-white px-6 py-3.5 font-normal tracking-widest">基本情報</div>
          <div className="divide-y divide-gray-50">
            {Object.entries({
              サービス名: overview.name,
              運営会社: overview.company,
              タイプ: overview.type,
              設立: overview.founded,
              店舗: overview.area,
              初期費用: overview.initialFee,
              月会費: overview.monthlyFee,
              成婚料: overview.matchingFee,
              お見合い料: overview.omiaiFee,
              成婚率: overview.successRate,
            }).map(([k, v]) => (
              <div key={k} className="flex px-6 py-3.5 text-sm">
                <span className="w-28 shrink-0 font-medium text-[#2C2C2C]/50 tracking-wider">{k}</span>
                <span className="text-[#2C2C2C]">{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* No.1表記の読み方 */}
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            「会員数・成婚数No.1」表記の読み方
          </h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            フォリパートナーの広告では「会員数・成婚数No.1」という表記を目にすることがあります。この<strong>No.1は、フォリパートナーが加盟するIBJ（日本結婚相談所連盟）自体の実績（日本マーケティングリサーチ機構調べ）を指します</strong>。フォリパートナー単体が結婚相談所業界でNo.1という意味ではありません。
          </p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            これはフォリパートナーに限ったことではなく、IBJ加盟店の多く（全国4,000社以上）が同様の連盟実績を広告に使用しています。そのため「No.1」の部分は<strong>どのIBJ加盟店に入会しても共通して得られる会員ネットワークの規模</strong>を表しており、相談所ごとの違いはそこには表れません。
          </p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed">
            相談所を比較する際は、連盟の実績ではなく<strong>その相談所固有の情報</strong>（成婚率の算出定義、担当制の体制、料金の内訳、解約条件）で判断することをおすすめします。フォリパートナーの場合、成婚率71.5%（自社公称・定義公表あり）やIBJサミット2023のTOP7表彰、IBJ AWARD 2026上期受賞といった「加盟店単体としての実績」が比較対象になります。
          </p>
        </section>

        {/* 料金 */}
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            料金プラン（税込・全コースお見合い料0円）
          </h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-[#F5F0EB]">
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">コース</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">初期費用</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">月会費</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">成婚料</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">6ヶ月で成婚した場合の総額目安</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">1年活動の総額目安</th>
                </tr>
              </thead>
              <tbody>
                {plans.map((p) => (
                  <tr key={p.name} className="border-t border-gray-50">
                    <td className="px-4 py-3 font-medium text-[#2C2C2C]/70">{p.name}</td>
                    <td className="px-4 py-3 text-center">{p.initial}</td>
                    <td className="px-4 py-3 text-center">{p.monthly}</td>
                    <td className="px-4 py-3 text-center">{p.seikon}</td>
                    <td className="px-4 py-3 text-center">{p.total6}</td>
                    <td className="px-4 py-3 text-center">{p.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/70 mb-4">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span>総額目安は「初期費用＋月会費6ヶ月分または12ヶ月分＋成婚料」を単純に合算した金額です（当サイト算出）。オプション費用は含みません。公式の「よくある質問」では、平均成婚期間を約10ヶ月（2014年〜2026年の自社実績）とし、ライトコースで10ヶ月の場合の費用を「おおよそ50万円程度」と案内しています（当サイトの同条件の算出では525,000円）。</li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span>毎月の紹介人数保証があります（ライト1名以上・スタンダード2名以上・スーペリア3名以上・リスタート2名以上・メンズ2名以上）。お見合い申込みの上限は月にライト75名・スタンダード100名・スーペリア100名（活動状況に応じて増加可）・リスタート150名・メンズ150名です。</li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span>初期費用は「入会金・登録料」と「活動サポート費」の半額ずつで構成されています（例：スタンダード150,000円＝75,000円＋75,000円）。活動サポート費は、中途解約時に特定商取引法に則って返金清算すると記載されています。</li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span>公式サイトでは、入会当初は月に平均4〜6人とお見合いしている（2015年〜2026年の自社実績）と説明しています。お見合い料0円のため、この回数でも追加費用はかかりません。</li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span>オプションの例として、担当カウンセラー指名11,000円、プロフィール撮影同行16,500円などがあります。</li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span>会員期間は12ヶ月です。2年目以降は月会費のみで継続できます。</li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span>クーリングオフは、料金ページの特定商取引法の表記では契約書面の交付から8日以内です（よくある質問では入会契約日から8日以内と記載・2026年11月19日確認）。中途解約の負担は、サービス提供前であれば3万円のみです。</li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">※2026年12月14日に<a href="https://folli.jp/price/" target="_blank" rel="noopener noreferrer" className="underline">公式の料金ページ</a>で確認した税込価格です（7月31日・10月14日・10月25日・11月21日・12月2日の確認時から変更はありません）。改定される場合があるため、ご契約前に、公式サイトにて最新の料金表をご確認ください。</p>
        </section>

        {/* Strengths */}
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            東京フォリパートナーの強み・特徴
          </h2>
          <div className="space-y-6">
            {strengths.map((s, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 p-6">
                <h3 className="font-medium text-lg mb-2 text-[#A08447] tracking-wider">{s.title}</h3>
                <p className="text-sm text-[#2C2C2C]/60 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#2C2C2C]/50 mt-4 leading-relaxed">※受賞歴の出典：<a href="https://follipartner.com/" target="_blank" rel="noopener noreferrer" className="underline">東京フォリパートナー公式サイト</a>（IBJサミット2023の表彰・2020年度の表彰）、<a href="https://folli.jp/matchmaking/24820/" target="_blank" rel="noopener noreferrer" className="underline">公式コラム「IBJ AWARDとは？」</a>（IBJ AWARD 2026上期の受賞数）。いずれも2026年12月14日確認です。「両部門のTOP10入りは3社」は同社の発表で、当サイトではIBJ側の資料を確認していません。</p>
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
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">デメリット・注意点</h3>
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

        {/* 他社との比較 */}
        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 tracking-widest">他社との比較</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-100 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-[#F5F0EB]">
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">比較項目</th>
                  <th className="px-4 py-3 text-center font-medium text-[#A08447]">フォリパートナー</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">nikoブライダル</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">naco-do</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">初期費用</td><td className="px-4 py-3 text-center">110,000円〜（スタンダード150,000円）</td><td className="px-4 py-3 text-center">110,000円</td><td className="px-4 py-3 text-center">66,000円</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">月会費</td><td className="px-4 py-3 text-center">16,500円〜22,000円</td><td className="px-4 py-3 text-center">13,200円</td><td className="px-4 py-3 text-center">16,800円</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">タイプ</td><td className="px-4 py-3 text-center">仲人型（IBJ・首都圏5店舗＋Zoom）</td><td className="px-4 py-3 text-center">仲人型（IBJ・大阪1名運営）</td><td className="px-4 py-3 text-center">オンライン完結型</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">成婚率の公表</td><td className="px-4 py-3 text-center">71.5%（自社公称・定義公表あり）</td><td className="px-4 py-3 text-center">56.3%（自社公称・定義公表あり）</td><td className="px-4 py-3 text-center">—</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">特徴</td><td className="px-4 py-3 text-center">紹介人数保証・お見合い料0円</td><td className="px-4 py-3 text-center">出張面談・お見合い料無料</td><td className="px-4 py-3 text-center">低価格帯のオンライン型</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#2C2C2C]/50 mt-3 leading-relaxed">※各社の数値は当サイトの各レビュー記事の調査時点の情報です。成婚率は各社とも自社公称値であり算出定義が異なるため、数値の単純比較はできません。</p>
        </section>

        {/* 評判・口コミについて */}
        <ReviewVoices
          name="東京フォリパートナー"
          checkedOn="2026年10月25日"
          reviewNote="Googleマップの「結婚相談所 東京フォリパートナー」には口コミ58件・評価4.9が掲載されていました（当サイトが2026年8月18日に取得）。2026年10月14日に公式の料金ページを再確認し、ライト（初期費用110,000円・月会費16,500円・成婚料250,000円・紹介1名以上/月）〜スーペリア（250,000円・22,000円・300,000円・3名以上/月）の5コース、全コースお見合い料0円・2年目以降の更新料無料は変更ありませんでした。店舗は代々木（本店）・神田秋葉原・日本橋茅場町・青山・横浜湘南で、Zoom相談は全国対応です。"
        />


        <section id="review-themes" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東京フォリパートナーのIBJ口コミ89件のテーマ別集計（2026年12月14日確認）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            フォリパートナーの口コミが最も多く掲載されている媒体は、IBJ公式サイトの相談所ページです。当サイトでは2026年10月25日に掲載中の87件（全9ページ）を全件確認し、本文に各テーマの語句を含む投稿の件数を数えました。2026年12月14日の再確認で89件（全9ページ）に増えていたため、増えた2件（いずれも星5・「3週間前」の表示）を同じ基準で追加しています。1件に複数のテーマが含まれる場合は、それぞれで数えています。本文のない投稿1件を除く88件が集計対象です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-gray-100 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-[#F5F0EB]">
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">テーマ</th>
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C] whitespace-nowrap">件数</th>
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">内容の傾向</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">成婚の報告</td><td className="px-4 py-3">63件</td><td className="px-4 py-3">成婚退会した、または成婚予定であるという投稿。投稿の7割以上を占めます</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">カウンセラーの親身さ・丁寧さ</td><td className="px-4 py-3">51件</td><td className="px-4 py-3">担当カウンセラーの相談対応や気持ちへの寄り添いに触れた投稿</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">プロフィール作成</td><td className="px-4 py-3">43件</td><td className="px-4 py-3">プロフィール文やカウンセラーPRの完成度に触れた投稿（写真に触れた投稿は13件）</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">お見合い・交際中の助言</td><td className="px-4 py-3">33件</td><td className="px-4 py-3">お見合いの日程管理や交際の進め方、相手側カウンセラーとの連携（真剣交際へ進む際の相談所間の調整など）に触れた投稿</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">返信・レスポンス</td><td className="px-4 py-3">29件</td><td className="px-4 py-3">返信の早さに触れた投稿。少人数担当制と結びつけて評価する内容もあります</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">他社と比較して選んだ</td><td className="px-4 py-3">12件</td><td className="px-4 py-3">複数の相談所を比較した、または他の相談所から移ったという投稿</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3">率直・厳しい助言</td><td className="px-4 py-3">6件</td><td className="px-4 py-3">入会前面談などで厳しい点も含めて具体的に助言されたという投稿</td></tr>
                <tr className="border-t border-gray-50 bg-red-50/40"><td className="px-4 py-3">星3以下の投稿</td><td className="px-4 py-3">2件</td><td className="px-4 py-3">星1：契約上の紹介が形式的で、面談の対応にも積極性を感じなかった（2026年12月14日時点で「3ヵ月前」の表示）／星2：入会前のZoom面談でのカウンセラーの態度に不満があり入会しなかった（「2年前」の表示）</td></tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-1 text-xs text-[#2C2C2C]/60 leading-relaxed">
            <li>※出典：<a href="https://www.ibjapan.com/area/tokyo/70545/review/" target="_blank" rel="nofollow noopener noreferrer" className="underline">IBJ公式サイト 東京フォリパートナーのクチコミ一覧</a>（2026年10月25日と2026年12月14日に全9ページを確認）。分類は当サイトによる語句の集計で、口コミの本文は転載していません。</li>
            <li>※投稿時期は相対表記のみで、2026年12月14日時点で直近1年以内（「〇週間前」「〇ヵ月前」の表示）の投稿は15件（星5が13件・星4が1件・星1が1件）、残る74件は「1年前」〜「7年前」の表示です。星別の内訳は星5が82件（92%）・星4が5件（6%）・星2と星1が各1件です。</li>
            <li>※2026年10月25日時点の87件には、本文が完全に一致する投稿が3組（8件）あり、うち1組は4件が同じ文面です。上の件数はそれらを含めて数えています。口コミは投稿者個人の見解で、当サイトでは事実関係を確認していません。</li>
            <li>※2026年12月25日の再確認では、口コミは92件・平均4.8（星5が92%・星4が5%・星2と星1が各1%）に増えていました。増えた3件はいずれも星5で、プロフィールの作り込み、お見合いの日程調整の早さ、無料面談から成婚まで同じ担当者が付く点、カウンセラーの返信の早さに触れた内容です。上の表は12月14日時点の89件の集計で、この3件は含めていません。</li>
            <li>※IBJ公式サイトの相談所ページでは、2025年度の成婚数は132組（結婚相談所以外での成婚を含む）と記載されています（2026年12月25日確認・自社掲載値）。12月14日の確認時は「2024年度に127組」の記載でした。成婚率71.5%は相談所以外での成婚を除いて算出されているため、この132組とは数え方が異なります。</li>
            <li>※IBJ公式サイトの成婚者エピソードは、2026年12月2日の確認時は22件、12月14日は27件、12月25日は30件です。</li>
          </ul>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mt-4">
            集計からは、成婚した会員がプロフィール作成と返信の早さを評価している投稿が多いことがわかります。一方で、直近の星1の投稿は紹介や面談が形式的だったという内容で、担当者によって対応の感じ方が異なる可能性があります。無料相談では、ご自身の担当予定者の受け持ち人数と、紹介人数保証の紹介がどのような基準で選ばれるかを確認しておくことをおすすめします。
          </p>
        </section>

        <section id="seikon-survey" className="mb-12 scroll-mt-20">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">成婚までの期間とお見合い件数の例（公式の成婚退会者アンケート）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            公式サイトでは、成婚退会者へのアンケートをもとにした記事を年代別に公開しています。記事に活動の記録が掲載されている22名について、当サイトで期間と件数の範囲を整理しました。記録が載っているのは同社が選んだ代表例で、回答者全員の平均ではありません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-gray-100 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-[#F5F0EB]">
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C] whitespace-nowrap">年代（回答者数）</th>
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">記録の掲載人数</th>
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">活動期間</th>
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">お見合い件数</th>
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">交際人数</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 whitespace-nowrap">20代（88名）</td><td className="px-4 py-3">6名（女性3名・男性3名）</td><td className="px-4 py-3">2〜9か月</td><td className="px-4 py-3">1〜22件</td><td className="px-4 py-3">1〜13人</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 whitespace-nowrap">30代（85名）</td><td className="px-4 py-3">14名（女性7名・男性7名）</td><td className="px-4 py-3">5〜18か月（14名中12名は8か月以内）</td><td className="px-4 py-3">6〜52件（14名中12名は12〜25件）</td><td className="px-4 py-3">1〜12人</td></tr>
                <tr className="border-t border-gray-50"><td className="px-4 py-3 whitespace-nowrap">40代（72名）</td><td className="px-4 py-3">2名（いずれも40歳の女性）</td><td className="px-4 py-3">4か月</td><td className="px-4 py-3">1件・13件</td><td className="px-4 py-3">1人・6人</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            30代では12〜25件のお見合いを経験した方が中心です。お見合い料が全コース0円のため、件数が増えても費用は変わらず、総額は活動した月数で決まります。40代は記録が女性2名分だけのため、男性や40代後半の方の目安としては使えません。ご自身の年齢に近い方の実績は、無料相談でご確認ください。
          </p>
          <ul className="space-y-1 text-xs text-[#2C2C2C]/60 leading-relaxed">
            <li>※出典：東京フォリパートナー公式サイトの成婚退会者アンケート記事（<a href="https://folli.jp/matchmaking/25262/" target="_blank" rel="noopener noreferrer" className="underline">20代</a>・<a href="https://folli.jp/matchmaking/25267/" target="_blank" rel="noopener noreferrer" className="underline">30代</a>・<a href="https://folli.jp/matchmaking/25272/" target="_blank" rel="noopener noreferrer" className="underline">40代</a>、2026年12月25日確認）。交際人数には、公式の表に「仮交際」と注記された値を含みます。成婚した方だけを対象とした調査のため、成婚せずに退会した方の記録は含まれません。</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            東京フォリパートナーの評判・口コミについて
          </h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            「フォリパートナー 評判」「フォリパートナー 口コミ」で検索すると、比較記事や体験談をまとめた記事が多く表示されます。当サイトで件数を確認できた媒体は、IBJ公式サイト（92件・2026年12月25日確認・12月14日時点の89件のテーマ別集計は前述）、Googleマップ（58件・2026年8月18日取得）、エキテン（6件・表示中の投稿は2017年）です。第三者のまとめ記事に掲載されている体験談は投稿元をたどれないものが多いため、当サイトでは引用していません（なお一部の紹介記事にある「成婚率68%」は旧数値で、現在の公表値は71.5%〈自社公称〉です）。
          </p>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            そのため本ページでは、公式の公表情報をもとに<strong>入会前にご自身で確認いただきたいポイント</strong>を整理しています。無料相談で以下の点を直接確認することで、口コミに頼らずにご自身との相性を判断できます。
          </p>
          <div className="bg-[#FAFAF8] rounded-xl border border-gray-100 p-6">
            <h3 className="font-medium text-[#A08447] mb-4 tracking-wider">無料相談で確認したい5つのポイント</h3>
            <ul className="space-y-3 text-sm text-[#2C2C2C]/70 leading-relaxed">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>成婚率の最新値と定義</strong>：公表されている71.5%の算出期間（2026年12月14日時点の公式表記は2025年12月〜2026年12月）と定義（成婚退会者÷全退会者）を口頭でも確認し、説明が一貫しているかをご確認ください。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>担当カウンセラーの受け持ち人数と変更の扱い</strong>：公称の「1名30名程度まで」がご自身の担当予定者にも当てはまるかをご確認ください。公式の「よくある質問」では、担当の変更は希望に応じて都度行うものではなく、理由や状況を判断したうえで必要であれば可能とされています（2026年12月14日確認）。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>紹介人数保証の条件</strong>：検討中のコースで毎月何名の紹介が保証されるか（コース別1〜3名）、保証が適用されない条件があるかをご確認ください。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">4.</span><span><strong>総額とオプションの線引き</strong>：初期費用・月会費・成婚料の3項目以外に発生しうる費用（指名11,000円・撮影同行16,500円など）を書面でご確認ください。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">5.</span><span><strong>解約条件</strong>：クーリングオフ（8日以内）と中途解約（サービス提供前3万円のみ）、初期費用のうち活動サポート費の返金清算の計算方法を契約書面でご確認ください。</span></li>
            </ul>
          </div>
          <p className="text-xs text-[#2C2C2C]/50 mt-4 leading-relaxed">※当サイトは出典を確認できない体験談・口コミを掲載しない方針です。実際のサポートの質は担当者やコースによっても異なるため、無料相談にてご自身でご確認ください。</p>
        </section>

        {/* 他社比較リンク */}
              <FeePosition slug="folli-partner" />

<section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">
            東京フォリパートナーと他社を比較して選ぶ
          </h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            フォリパートナーがご自身に合うかを判断する際は、料金総額・成婚率の算出定義・サポート形式を他社と比較することをおすすめします。
          </p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/compare/" className="text-[#A08447] underline">結婚相談所の料金比較（24社一覧）を見る</Link></li>
            <li><Link href="/compare/folli-vs-musbell/" className="text-[#A08447] underline">フォリパートナーとムスベルを比較する（料金・成婚率・サポート）</Link></li>
            <li><Link href="/review/niko-bridal/" className="text-[#A08447] underline">nikoブライダルの評判・料金を見る</Link></li>
            <li><Link href="/review/zwei/" className="text-[#A08447] underline">ツヴァイの評判・料金を見る</Link></li>
            <li><Link href="/review/naco-do/" className="text-[#A08447] underline">naco-doの評判・料金を見る</Link></li>
          </ul>
        </section>

        {/* FAQ */}

        <ReviewExtra {...REVIEW_EXTRA} checkedOn="2026年10月25日" />
        <FlowGuide name={overview.name} initialFee={overview.initialFee} monthlyFee={overview.monthlyFee} matchingFee={overview.matchingFee} />
        <section className="mb-12">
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
      <A8Banner ad="folli" />
      <AuthorBox />
        <BrandStores href="/review/folli-partner/" brandName="東京フォリパートナー" />
      </article>
    </>
  );
}

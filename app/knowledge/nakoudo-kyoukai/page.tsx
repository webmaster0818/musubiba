import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「日本仲人協会 怪しい」。公式情報で確認できること・できないことを分けて示す。当サイトは「怪しい」「安全」の判定をしない。第三者の口コミは引用しない。
// すべて 2026-12-18 に当サイトが直接取得して確認。原本は /tmp/kw1218n2-mu/nakoudo-kyoukai/。
//
// ■ 団体の特定
// ・公式サイト https://omiaink.com/ （title「日本仲人協会 公式ホームページ」）。nakoudo.or.jp はサーバーの初期ページのみで、協会のサイトとは確認できない。
// ・大阪本部「大阪市北区万歳町5-12 ローレルタワー梅田3801」＝国税庁法人番号公表サイトの株式会社日本仲人協会（6120001145512）の所在地「大阪府大阪市北区万歳町５番１２－３８０１号」と一致。
//   「日本仲人協会」の部分一致検索は、閉鎖等を含めて1件。
// ・2012-03-23 のプレスリリース（発行：NPO法人全国結婚相談業教育センター）に【商号】株式会社日本仲人協会【代表取締役】中西 圭司、URL omiaink.com。
// ・別団体：日本仲人連盟（NNR・nakodo.co.jp）、全国結婚相談事業者連盟（TMS・nakoudonet.com）、全国仲人連合会。
// ■ 日本仲人協会の公式ページ：/message/（概要）/commerce/（特商法表記・規約・料金）/member/（料金・税抜）/member/flow/ /member/faq/ /member/performance/ /member/comparison/ /advisor/ /advisor/faq/ /nakoudoshi/ /privacy/
// ■ 費用の計算（fees.csv・calc.py）
//   特商法表記（税込）：33,000＋11,000＋11,000×12＝176,000。＋お見合い料11,000×5＝231,000。＋成婚料330,000＝561,000
//   婚活希望者サイトの上限（税抜）：50,000＋15,000×12＋500,000＝730,000（税込803,000）。平均（税抜）：20,000＋5,000×12＋200,000＝280,000（税込308,000）
// ■ 認証：IMS 店舗型の認証付与事業者一覧（information_01・02、令和8年10月16日現在と表示）、JLCA 店舗型 取得事業所を、協会名・所在地・ドメイン・代表者名で検索し該当なし。
//   IMS の一覧に株式会社日本仲人連盟・株式会社トータルマリアージュサポート（TMSのグループ会社）、JLCA の一覧に株式会社IBJ（IBJメンバーズ）の掲載あり。
// ■ IBJ の会員数・加盟店数：https://www.ibjapan.com/assign_ibjs_api/ （member 111,442・soudanjo 4,910・2026年11月末時点）
// ■ 法令：特定商取引法（351AC0000000057）41・42・48・49条、同施行令（351CO0000000295）24条・別表第四の七の項（e-Gov API v2・asof=2026-12-18）

const CHECKED = "2026年12月18日";

const TOP_URL = "https://omiaink.com/";
const MESSAGE_URL = "https://omiaink.com/message/";
const COMMERCE_URL = "https://omiaink.com/commerce/";
const MEMBER_URL = "https://omiaink.com/member/";
const FLOW_URL = "https://omiaink.com/member/flow/";
const MFAQ_URL = "https://omiaink.com/member/faq/";
const PERF_URL = "https://omiaink.com/member/performance/";
const COMP_URL = "https://omiaink.com/member/comparison/";
const SEARCH_URL = "https://omiaink.com/member/search/";
const ADVISOR_URL = "https://omiaink.com/advisor/";
const AFAQ_URL = "https://omiaink.com/advisor/faq/";
const SHIKAKU_URL = "https://omiaink.com/nakoudoshi/";
const PRIVACY_URL = "https://omiaink.com/privacy/";
const HOUJIN_URL = "https://www.houjin-bangou.nta.go.jp/henkorireki-johoto.html?selHouzinNo=6120001145512";
const HOUJIN_TOP_URL = "https://www.houjin-bangou.nta.go.jp/";
const RELEASE_URL = "https://www.atpress.ne.jp/news/25900";
const IMS_LIST_URL = "https://www.ims-npo.org/store/information_01.html";
const IMS_LIST2_URL = "https://www.ims-npo.org/store/information_02.html";
const JLCA_URL = "https://www.counselors.jp/cms/";
const JLCA_LIST_URL = "https://www.counselors.jp/cms/list/";
const JMIC_URL = "https://www.jmic.gr.jp/outline.html";
const IBJ_CORP_URL = "https://www.ibjapan.jp/corporate/overview";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const NNR_CORP_URL = "https://www.nakodo.co.jp/about-nnr/company";
const NNR_FAQ_URL = "https://www.nakodo.co.jp/nakodo/faq";
const NNR_TOP_URL = "https://www.nakodo.co.jp/nakodo";
const NNR_GUIDE_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";
const TMS_CORP_URL = "https://www.nakoudonet.com/company/outline/";
const TMS_DATA_URL = "https://www.nakoudonet.com/reason/data/";
const TMS_ABOUT_URL = "https://www.nakoudonet.com/aboutus/";
const TMS_FAQ_URL = "https://www.nakoudonet.com/faq/";
const LAW_URL = "https://laws.e-gov.go.jp/law/351AC0000000057";
const ORDER_URL = "https://laws.e-gov.go.jp/law/351CO0000000295";
const CAA_GUIDE_URL = "https://www.no-trouble.caa.go.jp/what/continuousservices/";
const HOTLINE_URL = "https://www.caa.go.jp/policies/policy/local_cooperation/local_consumer_administration/hotline/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

const factRows = [
  { item: "組織名・代表", value: "日本仲人協会。理事長・運営責任者は中西圭司氏", url: MESSAGE_URL, doc: "協会概要" },
  { item: "所在地", value: "東京本部：東京都渋谷区渋谷1丁目7-5 青山セブンハイツ11階／大阪本部：大阪市北区万歳町5-12 ローレルタワー梅田3801", url: COMMERCE_URL, doc: "特定商取引法に基づく表記" },
  { item: "法人登録", value: "株式会社日本仲人協会（法人番号6120001145512）。所在地は大阪府大阪市北区万歳町5番12-3801号で、大阪本部と一致", url: HOUJIN_URL, doc: "国税庁法人番号公表サイト" },
  { item: "創業・設立", value: "創業1984年6月20日、設立1992年8月5日", url: MESSAGE_URL, doc: "協会概要" },
  { item: "加盟仲人数", value: "約1,000人（2022年12月時点）", url: MESSAGE_URL, doc: "協会概要" },
  { item: "会員数", value: "7,000人近く（集計時点の記載なし）", url: MESSAGE_URL, doc: "協会概要" },
  { item: "成婚の実績", value: "創業以来15,000組以上（集計方法と年ごとの件数の記載なし）", url: PERF_URL, doc: "私たちの実績" },
  { item: "年商", value: "2億5,000万円（2022年度）", url: MESSAGE_URL, doc: "協会概要" },
  { item: "個人情報の扱い", value: "プライバシーポリシーを公開。氏名・連絡先は交際が成立した相手にのみ知らせると案内", url: PRIVACY_URL, doc: "プライバシーポリシー" },
];

const feeRows = [
  { item: "入会時の費用", law: "入会金33,000円＋登録料11,000円", max: "0円〜最大5万円", avg: "2万円" },
  { item: "月会費", law: "11,000円", max: "0円〜最大15,000円", avg: "5,000円" },
  { item: "お見合い料", law: "11,000円", max: "お見合い料などの有料オプションはないと案内", avg: "—" },
  { item: "成婚料", law: "330,000円", max: "0円〜最大50万円", avg: "20万円" },
];

const compareRows = [
  {
    name: "日本仲人協会",
    corp: "公式サイトの表記は「日本仲人協会」。法人番号公表サイトに株式会社日本仲人協会の登録あり",
    since: "創業1984年・設立1992年",
    size: "加盟仲人 約1,000人（2022年12月時点）、会員7,000人近く（時点の記載なし）",
    seikon: "婚約が決まった後、婚活アドバイザーに連絡して成婚退会",
    single: "入会時に必要なものの一覧に記載なし（本人確認書類は必要）",
    cert: "IMS・JLCAの一覧に協会名の掲載を確認できず",
    links: [{ url: MESSAGE_URL, doc: "協会概要" }, { url: FLOW_URL, doc: "成婚までの流れ" }],
  },
  {
    name: "IBJ（日本結婚相談所連盟）",
    corp: "株式会社IBJ（東証プライム上場）",
    since: "設立2006年",
    size: "加盟相談所4,910社、会員111,442名（2026年11月末時点）",
    seikon: "二人の意思が固まり婚約したこと",
    single: "必須",
    cert: "直営のIBJメンバーズがJLCAの一覧に掲載",
    links: [{ url: IBJ_CORP_URL, doc: "会社概要" }, { url: IBJ_DATA_URL, doc: "数字でIBJチェック" }, { url: IBJ_FLOW_URL, doc: "婚活の流れ" }],
  },
  {
    name: "NNR（日本仲人連盟）",
    corp: "株式会社日本仲人連盟",
    since: "1974年5月7日（創立）",
    size: "登録会員総数83,203と表示（他連盟などの会員を含むSCRUMとコネクトシップの合算と説明）",
    seikon: "交際から3か月で結婚の意思が固まれば成婚。成婚料を納めた時点で成婚退会",
    single: "必要",
    cert: "株式会社日本仲人連盟がIMSの一覧に掲載",
    links: [{ url: NNR_CORP_URL, doc: "会社情報" }, { url: NNR_TOP_URL, doc: "結婚相談所を探す" }, { url: NNR_FAQ_URL, doc: "よくある質問" }, { url: NNR_GUIDE_URL, doc: "手引き" }],
  },
  {
    name: "TMS（全国結婚相談事業者連盟）",
    corp: "株式会社TMS",
    since: "創業1985年・設立2003年",
    size: "加盟店1,400以上、会員68,406名（2026年7月時点・SCRUM登録会員数）",
    seikon: "プロポーズをして結婚を約束したタイミング",
    single: "必要",
    cert: "グループ会社の株式会社トータルマリアージュサポート（フィオーレ）がIMSの一覧に掲載",
    links: [{ url: TMS_CORP_URL, doc: "会社概要" }, { url: TMS_ABOUT_URL, doc: "TMSについて" }, { url: TMS_DATA_URL, doc: "数字で見るTMS" }, { url: TMS_FAQ_URL, doc: "よくある質問" }],
  },
];

const TITLE = "日本仲人協会とは｜怪しいと感じたときに確認したい運営法人・料金（成婚料33万円）・認証の有無";
const DESCRIPTION =
  "日本仲人協会が怪しいかどうかを自分で確かめたい方へ、公式サイトと法人番号公表サイトで確認できた運営法人・所在地・料金・規約と、確認できなかった点を分けて整理しています。IBJ・NNR・TMSとの公表項目の比較と、契約前の確認手順も掲載しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/nakoudo-kyoukai/" },
};

const faqs = [
  {
    q: "日本仲人協会の運営会社はどこですか？",
    a: "公式サイトの特定商取引法に基づく表記では、組織名は「日本仲人協会」、運営責任者は中西圭司氏です。国税庁の法人番号公表サイトには、大阪本部と同じ所在地で株式会社日本仲人協会（法人番号6120001145512）が登録されています。2012年のプレスリリースにも、同社の商号と、代表取締役として中西圭司氏の名前が記載されています。",
  },
  {
    q: "日本仲人協会と日本仲人連盟（NNR）は同じ団体ですか？",
    a: "別の団体です。日本仲人連盟（NNR）は、東京都渋谷区に本社を置く株式会社日本仲人連盟が運営しています。全国結婚相談事業者連盟（TMS）を運営する株式会社TMSも別の法人です。名称が似ているため、契約書面に記載された事業者名と所在地でご確認ください。",
  },
  {
    q: "日本仲人協会の料金はいくらですか？",
    a: "特定商取引法に基づく表記の通常会員価格は、入会金33,000円、登録料11,000円、月会費11,000円、お見合い料11,000円、成婚料330,000円です（税込）。一方、婚活希望者向けのページでは、入会時費用は最大5万円、月会費は最大15,000円、成婚料は最大50万円と案内されています（税抜）。実際の金額は婚活アドバイザーによって異なるため、契約前に書面でご確認ください。",
  },
  {
    q: "入会した後にクーリング・オフはできますか？",
    a: "日本仲人協会は、入会日より8日以内は契約を解除できると案内しています。法律では、期間が2か月を超え、金額が5万円を超える結婚相手紹介サービスの契約は、契約書面を受け取った日から数えて8日以内であれば、書面または電磁的記録で解除できます。8日を過ぎた後も中途解約ができ、事業者が請求できる額には上限があります。",
  },
  {
    q: "仲人士は国家資格ですか？",
    a: "国家資格ではなく、日本仲人協会が創設した資格です。認定試験はNPO法人全国結婚相談業教育センターが行い、協会の理事長が同センターの理事長も務めています。協会の婚活アドバイザーとして活動するうえで、特別な資格は必要ないと案内されています。",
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
  headline: TITLE,
  description: DESCRIPTION,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/nakoudo-kyoukai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "日本仲人協会とは", item: "https://mu-su-bi-ba.com/knowledge/nakoudo-kyoukai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const sec = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const dot = <span className="text-[#A08447] shrink-0">●</span>;

export default function KnowledgeNakoudoKyoukai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "日本仲人協会とは" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          日本仲人協会とは｜怪しいと感じたときに確認したい運営法人・料金・認証の有無
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（日本仲人協会の公式サイト、国税庁法人番号公表サイト、認証機関の一覧、各連盟の公式サイト、e-Gov法令検索で同日に確認。費用の合計は当サイトの計算）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />運営者・所在地・料金は公式情報で確認でき、第三者認証と実績の集計方法は確認できませんでした
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2">{dot}<span><strong>どのような団体か</strong>：1984年創業で、全国の婚活アドバイザー・結婚相談所が加盟する組織です。大阪本部と同じ所在地に<strong>株式会社日本仲人協会（法人番号6120001145512）</strong>が登録されています。</span></li>
            <li className="flex gap-2">{dot}<span><strong>料金</strong>：入会金33,000円・登録料11,000円・月会費11,000円・お見合い料11,000円・<strong>成婚料330,000円</strong>（税込）が公開されています。別のページには異なる上限額も記載されています。</span></li>
            <li className="flex gap-2">{dot}<span><strong>確認できなかったこと</strong>：IMS・JLCAの認証取得者の一覧に協会名の掲載はなく、成婚率と、成婚15,000組以上の集計方法も記載を確認できませんでした。</span></li>
            <li className="flex gap-2">{dot}<span><strong>判断の進め方</strong>：契約の相手と費用は担当する婚活アドバイザーによって異なります。<strong>契約前に渡される概要書面で、事業者名・総額・解約条件を確認する</strong>ことが判断の基準になります。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/55 mt-4 leading-relaxed">※当サイトは、特定の団体が「怪しい」または「安全」であるという判定は行っていません。認証の掲載がないことは、法令違反や問題があることを示すものではありません。</p>
        </div>

        <section className={sec}>
          <h2 className={h2}>日本仲人協会について公式情報で確認できたこと</h2>
          <div className={bodyCls}>
            <p>
              <a href={TOP_URL} {...ext}>日本仲人協会の公式サイト</a>は、婚活アドバイザーを育成し、活躍する場を提供する組織と説明しています。お見合い相手の紹介やお見合いのセッティングは、加盟する婚活アドバイザー・結婚相談所が行います。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>項目</th>
                    <th className={th}>確認できた内容</th>
                    <th className={th}>確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {factRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.item}</td>
                      <td className={cell}>{r.value}</td>
                      <td className={cell}><a href={r.url} {...ext}>{r.doc}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              公式サイトの協会概要と特定商取引法に基づく表記では、組織名が「日本仲人協会」となっており、株式会社などの法人の種類は記載されていません。国税庁の法人番号公表サイトで「日本仲人協会」を検索すると、該当は株式会社日本仲人協会の1件で、所在地が大阪本部と一致します。<a href={RELEASE_URL} {...ext}>2012年3月のプレスリリース</a>にも、日本仲人協会の商号は株式会社日本仲人協会、代表取締役は中西圭司氏と記載されています。
            </p>
            <p>
              名称の似た団体に、日本仲人連盟（NNR）、全国結婚相談事業者連盟（TMS）、全国仲人連合会がありますが、いずれも日本仲人協会とは別の団体です。検索結果や広告から問い合わせる場合は、公式サイトのURLと運営者の表記をご確認ください。
            </p>
            <p className={src}>出典：表内の各ページ（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>料金の仕組みと、ページによって異なる金額</h2>
          <div className={bodyCls}>
            <p>
              日本仲人協会は、婚約が成立した段階で成婚料を受け取る「成功報酬制」を基本理念としています。成婚前にも、入会時の費用と月会費がかかります。公開されている金額は、次のとおりページによって異なります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>項目</th>
                    <th className={th}>特定商取引法に基づく表記（通常会員価格・税込）</th>
                    <th className={th}>婚活希望者サイト（範囲・税抜）</th>
                    <th className={th}>同（平均・税抜）</th>
                  </tr>
                </thead>
                <tbody>
                  {feeRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.item}</td>
                      <td className={cell}>{r.law}</td>
                      <td className={cell}>{r.max}</td>
                      <td className={cell}>{r.avg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              1年間活動し、お見合いを5回行って成婚した場合の合計を当サイトで計算すると、特定商取引法に基づく表記の金額では<strong>561,000円（税込）</strong>です。婚活希望者サイトの上限額で計算すると730,000円（税抜、税込803,000円）、平均額では280,000円（税抜、税込308,000円）となります。
            </p>
            <p>
              婚活アドバイザー向けのよくあるご質問には、規約で入会金33,000円、成婚料330,000円などの上限があり、その範囲で自由に設定できるとの説明があります。婚活希望者サイトの「成婚料は最大50万円」とは金額が異なるため、どの金額が適用されるかは、担当する婚活アドバイザーにご確認ください。お見合い料の有無も同様です。
            </p>
            <p className={src}>
              出典：<a href={COMMERCE_URL} {...ext}>特定商取引法に基づく表記</a>、<a href={MEMBER_URL} {...ext}>婚活希望者サイト「料金について」</a>、<a href={COMP_URL} {...ext}>日本仲人協会が選ばれる理由</a>、<a href={AFAQ_URL} {...ext}>婚活アドバイザーサイト「よくあるご質問」</a>（{CHECKED}確認）。上限額・平均額の合計は、お見合い料を0円として計算しています。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>入会前に読んでおきたい規約の内容</h2>
          <div className={bodyCls}>
            <p>特定商取引法に基づく表記のページには、利用規約のペナルティー規定も掲載されています。費用に関わる主な項目は次のとおりです。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>登録内容の誤り</strong>：学歴・婚歴・年収などの記載に誤りがあった場合や、変更を連絡しなかった場合は5万円</li>
              <li><strong>お見合いの取り消し</strong>：成立したお見合いの取り消しは1万円、連絡なく現れなかった場合は2万円</li>
              <li><strong>交際期間</strong>：お見合い日から6か月を経過した場合は、協会が了承した場合を除き成婚料相当額</li>
              <li><strong>結婚の意思の報告</strong>：意思を確認し合った翌日までに報告がない場合は成婚料の倍額</li>
              <li><strong>退会後の交際・婚約</strong>：在籍中に知り得た方と退会後に交際または婚約した場合は成婚料の倍額</li>
              <li><strong>退会の連絡</strong>：1か月前の受付。退会手続きが行われるまで、月会費は毎月課金</li>
            </ul>
            <p>
              同様の規定は、ほかの連盟にもあります。IBJは、交際期間が6か月を経過した場合や、退会後に過去のお見合い相手と結婚した場合に成婚料が発生すると案内しています。NNRの手引きには、退会後などに相談室を通さずに交際相手と成婚した場合、違約金として成婚料の倍額を支払うとの記載があります。
            </p>
            <p>
              また、日本仲人協会には「仮交際」の仕組みがなく、同時に2名以上と交際することは禁止されています。婚活アドバイザーはそれぞれ独立して活動しているため、担当を変える場合は、いったん退会して別の婚活アドバイザーのもとに入会し直す流れです。
            </p>
            <p className={src}>
              出典：<a href={COMMERCE_URL} {...ext}>特定商取引法に基づく表記</a>、<a href={MFAQ_URL} {...ext}>よくあるご質問</a>、<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>、<a href={NNR_GUIDE_URL} {...ext}>NNR「お見合い・交際～ご成婚までの手引き」</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>IBJ・NNR・TMSとの公表項目の比較</h2>
          <div className={bodyCls}>
            <p>結婚相談所が加盟する4つの団体について、運営法人や会員数などの公表状況を、それぞれの公式サイトと認証機関の一覧で確認しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1080px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>団体</th>
                    <th className={th}>運営法人</th>
                    <th className={th}>創業・設立</th>
                    <th className={th}>加盟数・会員数の公表値</th>
                    <th className={th}>成婚の定義</th>
                    <th className={th}>入会時の独身証明書</th>
                    <th className={th}>第三者認証の掲載</th>
                    <th className={th}>確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><strong>{r.name}</strong></td>
                      <td className={cell}>{r.corp}</td>
                      <td className={cell}>{r.since}</td>
                      <td className={cell}>{r.size}</td>
                      <td className={cell}>{r.seikon}</td>
                      <td className={cell}>{r.single}</td>
                      <td className={cell}>{r.cert}</td>
                      <td className={cell}>
                        {r.links.map((l, i) => (
                          <span key={l.url}>{i > 0 && "、"}<a href={l.url} {...ext}>{l.doc}</a></span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              会員数は集計の時点と範囲が異なります。NNRとTMSの人数は、複数の連盟が参加するデータベースの会員を含む値です。そのため、団体の規模の順位としてはご利用いただけません。
            </p>
            <p>
              結婚相手紹介サービスの認証には、NPO法人結婚相手紹介サービス業認証機構（IMS）によるものと、JLCAが発行するマル適マークがあります。認証は連盟全体ではなく、申請した事業者ごとに与えられます。日本仲人協会に加盟する個々の相談所が、独自に認証を取得している可能性はあります。
            </p>
            <p>
              業界団体の日本結婚相手紹介サービス協議会（JMIC）では、IBJ・TMS・NNRの運営会社の代表者が役員を務めています（2026年10月現在）。この役員一覧に日本仲人協会の記載はありませんでした。JMICの加盟会社は17社と公表されていますが、加盟会社名の一覧は確認できていません。
            </p>
            <p className={src}>
              出典：表内の各ページ、<a href={IMS_LIST_URL} {...ext}>IMS 店舗型の認証付与事業者一覧</a>（<a href={IMS_LIST2_URL} {...ext}>2ページ目</a>）、<a href={JLCA_URL} {...ext}>JLCA「マル適マーク認証制度」</a>、<a href={JLCA_LIST_URL} {...ext}>JLCA「店舗型 取得事業所」</a>、<a href={JMIC_URL} {...ext}>JMIC「組織概要」</a>（{CHECKED}確認）。日本仲人協会の掲載の有無は、協会名・所在地・公式サイトのURL・代表者名で検索しました。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>「仲人士」の資格と婚活アドバイザーの開業講座</h2>
          <div className={bodyCls}>
            <p>
              日本仲人協会は、結婚相手を探す方だけでなく、婚活アドバイザーとして開業したい方も募集しています。婚活の相談と開業の案内は別のサービスですので、問い合わせの際は目的をお伝えください。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>仲人士</strong>：日本仲人協会が創設した資格です。講座受講料と受験料の合計は29,800円（税込）で、協会はこの通信講座をクーリング・オフの対象外と案内しています。</li>
              <li><strong>認定試験の実施団体</strong>：NPO法人全国結婚相談業教育センターが行います。協会の理事長が同センターの理事長も務めていると、公式サイトに記載されています。</li>
              <li><strong>活動の条件</strong>：婚活アドバイザーとして活動するために、特別なスキルや資格は必要ないと案内されています。</li>
              <li><strong>加盟の費用</strong>：通常45万円の加盟金は、講座・説明会の参加後1週間以内の加盟で無料になります。このほか、システム登録料33,000円と月会費11,000円がかかります（税込）。</li>
            </ul>
            <p>
              婚活の相談先として選ぶ場合は、担当者が仲人士の資格を持っているかに加えて、活動年数や担当している会員数もご確認ください。公式サイトでは、<a href={SEARCH_URL} {...ext}>都道府県ごとに婚活アドバイザーを探す</a>ことができます。
            </p>
            <p className={src}>
              出典：<a href={SHIKAKU_URL} {...ext}>仲人士資格取得講座</a>、<a href={ADVISOR_URL} {...ext}>婚活アドバイザーサイト</a>、<a href={AFAQ_URL} {...ext}>同「よくあるご質問」</a>（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>契約した場合に法律で守られること</h2>
          <div className={bodyCls}>
            <p>
              期間が2か月を超え、支払う金額が5万円を超える結婚相手紹介サービスの契約は、特定商取引法の「特定継続的役務提供」にあたります。どの連盟の相談所でも、この条件を満たす契約には次の規定が適用されます。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>書面の交付</strong>：契約の前に概要書面、契約の後に契約書面を渡すことが事業者に義務付けられています。</li>
              <li><strong>クーリング・オフ</strong>：契約書面を受け取った日から数えて8日以内は、書面または電磁的記録で解除でき、違約金は請求されません。</li>
              <li><strong>中途解約（活動の開始前）</strong>：事業者が請求できる額の上限は3万円です。</li>
              <li><strong>中途解約（活動の開始後）</strong>：提供済みのサービスの対価に、2万円または契約残額の20％のいずれか低い額を加えた額が上限です。</li>
              <li><strong>不利な特約</strong>：これらの規定に反し、利用者に不利な特約は無効とされています。</li>
            </ul>
            <p>
              日本仲人協会の案内では、クーリング・オフの期間は「入会日より8日以内」とされています。法律上の起算日は契約書面を受け取った日ですので、書面を受け取った日付を控えておいてください。解約時の計算例は<Link href="/knowledge/kaiyaku/" className={linkCls}>結婚相談所の解約・返金のページ</Link>でご説明しています。
            </p>
            <p className={src}>
              出典：<a href={LAW_URL} {...ext}>特定商取引に関する法律</a>第41条・第42条・第48条・第49条、<a href={ORDER_URL} {...ext}>同施行令</a>第24条・別表第四、<a href={CAA_GUIDE_URL} {...ext}>消費者庁「特定継続的役務提供」</a>（{CHECKED}確認）。上限額には、別途、法定利率による遅延損害金が加わる場合があります。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>入会前に自分で確かめる6つの手順</h2>
          <div className={bodyCls}>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>契約の相手を確認する</strong>：協会と契約するのか、担当する婚活アドバイザーの相談所と契約するのかをたずね、事業者名・住所・電話番号・代表者名を書面で確認します。</li>
              <li><strong>法人番号を調べる</strong>：事業者が法人の場合は、<a href={HOUJIN_TOP_URL} {...ext}>国税庁法人番号公表サイト</a>で名称と所在地を照合します。個人事業者には法人番号がないため、契約書面の氏名と住所で確認します。</li>
              <li><strong>総額を書面で受け取る</strong>：入会時の費用、月会費、お見合い料の有無、成婚料を、税込の金額で確認します。</li>
              <li><strong>成婚料が発生する条件を確認する</strong>：婚約、同居、交際6か月の経過、退会後の交際など、対象となる場合をすべてたずねます。</li>
              <li><strong>独身の確認方法をたずねる</strong>：独身証明書の提出が全会員に必須かどうかと、収入・学歴の証明書の扱いを確認します。</li>
              <li><strong>会員数と成婚の実績をたずねる</strong>：自分の年代と地域で紹介を受けられる人数、担当者の昨年の成婚数、成婚率の計算方法を確認します。</li>
            </ol>
            <p>
              その場で契約を急ぐ必要はありません。説明と書面の内容が異なる場合や、解約でお困りの場合は、<a href={HOTLINE_URL} {...ext}>消費者ホットライン188</a>から、お近くの消費生活センターなどにご相談いただけます。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>現在の公式サイト上での、株式会社日本仲人協会と日本仲人協会の関係についての説明</li>
              <li>会員数「7,000人近く」の集計時点と、2023年以降の加盟仲人数</li>
              <li>現在の成婚率と、「15,000組以上」の成婚の集計方法</li>
              <li>独身証明書の提出が、すべての会員に必須かどうか</li>
              <li>加盟する個々の相談所による、第三者認証の取得状況</li>
              <li>個別の契約で使われる概要書面・契約書面の内容</li>
            </ul>
            <p>記載を確認できなかった項目は、協会または担当する婚活アドバイザーに直接おたずねください。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟の違い</Link>
            <Link href="/knowledge/kekkonsoudanjo-toha/" className={pill}>結婚相談所とは</Link>
            <Link href="/knowledge/kaiyaku/" className={pill}>結婚相談所の解約・返金</Link>
            <Link href="/knowledge/kojinjouhou/" className={pill}>結婚相談所の個人情報の扱い</Link>
            <Link href="/knowledge/propose/" className={pill}>プロポーズと成婚の定義</Link>
            <Link href="/knowledge/seikon-ritsu/" className={pill}>成婚率の見方</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="border border-[#E5DCCF] rounded-xl">
                <summary className="cursor-pointer px-5 py-4 text-sm font-medium text-[#2C2C2C]">{f.q}</summary>
                <p className="px-5 pb-5 text-sm text-[#2C2C2C]/70 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

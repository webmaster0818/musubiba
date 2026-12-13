import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { feeOf, oneYearTotal, yen, feeCheckedOn } from "@/data/fees";

// 結婚相談所の売上・利益と料金の使い道（2026-12-14 新設）。数値はすべて同日に当サイトが一次資料を直接取得して確認したもの。
//
// ■ 経済センサス‐活動調査（総務省・経済産業省）
// ・平成28年経済センサス‐活動調査 事業所に関する集計－産業別集計（サービスＢ）
//   第５表「サービス関連産業Ｂ（細分類）、経営組織（３区分）別民営事業所数、従業者数及び売上（収入）金額―全国」
//   statInfId=000031674880（fileKind=1 で CSV。https://www.e-stat.go.jp/stat-search/files?stat_infid=000031674880 ）
//   行「7992 結婚相談業，結婚式場紹介業」・地域「全国」。取得列：総数／個人／会社／会社以外の法人及び法人でない団体 の
//   事業所数・従業者数（人）・売上（収入）金額（百万円）。総数 663事業所・4,394人・35,883百万円、個人 138・235・564、
//   会社 511・4,090・34,885、会社以外の法人等 14・69・434。売上（収入）金額は2015年1年間の値。
// ・同 第７表「サービス関連産業Ｂ（細分類）、単独・本所・支所（３区分）別民営事業所数、従業者数、売上（収入）金額及び収入を得た相手先別収入額―全国、都道府県」
//   statInfId=000031674929（fileKind=1 で CSV）。行「7992」・全国・総数（単独・本所・支所）。
//   取得列：収入を得た相手先別収入額「個人（一般消費者）」32,361百万円・「民間（他の企業・団体）」3,299百万円・「公務」147百万円・「同一企業内取引」38百万円。
// ・当サイトによる計算：1事業所当たり売上 35,883÷663＝54.1百万円、従業者1人当たり 35,883÷4,394＝8.2百万円、
//   1事業所当たり従業者 4,394÷663＝6.6人、個人経営1事業所当たり 564÷138＝4.1百万円、会社1事業所当たり 34,885÷511＝68.3百万円、
//   個人（一般消費者）からの収入の割合 32,361÷35,883＝90.2%。
// ・令和3年経済センサス‐活動調査：サービス関連産業に関する集計（例：statInfId=000040032976 第１表）は産業小分類（799 他に分類されない生活関連サービス業）までの表章で、
//   細分類7992の値は公表表で確認できなかった（2026-12-14、e-Stat を「結婚相談業」「7992」「産業(細分類)」で検索）。
// ・令和3年経済センサス‐活動調査 企業等に関する集計－産業横断的集計－建設・サービス収入の内訳
//   第２表（企業産業(大分類)…全国、都道府県）statInfId=000040028092（fileKind=0 で xlsx）列「15-26_結婚相談・結婚式場紹介・結婚式プロデュースサービス」
//   行「00_全国・AR_全産業（S_公務を除く）・0_総数」＝82,663百万円（法人の2020年1年間の建設・サービス収入）。
//   第１表（企業産業(小分類)…全国）statInfId=000040028091 同列：79B_結婚式場業 47,928百万円、799/79E_他に分類されないその他の生活関連サービス業 32,677百万円。
//   当サイトによる計算：47,928÷82,663＝58.0%、32,677÷82,663＝39.5%。
//
// ■ 株式会社IBJ（証券コード6071）
// ・有価証券報告書 第20期（2025年1月1日〜12月31日、2026年3月26日提出）https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XUID.pdf
//   「主要な経営指標等の推移」連結売上高20,172,914千円・経常利益3,471,430千円・親会社株主に帰属する当期純利益2,077,304千円、
//   「経営成績等の状況」営業利益3,608,697千円、「事業の内容」直営店事業＝IBJメンバーズ・サンマリエ・ZWEI の3ブランド、
//   「注記事項（セグメント情報等）」2025年度：加盟店事業 売上高計4,011,131千円・セグメント利益2,559,882千円、直営店事業 9,503,006・1,941,494、
//   マッチング事業 1,656,688・239,936、ライフデザイン事業 2,078,752・597,823、K Village事業 3,292,626・375,196、調整額（全社費用等）△2,105,636。
//   直営店事業の外部顧客への売上高9,444,873千円のうち「一時点で移転されるサービス」3,105,295千円・「一定の期間にわたり移転されるサービス」6,339,577千円。
//   「重要な会計方針（収益認識）」直営店事業の収益は入会費・月会費・サポート費・成婚料。入会費・成婚料は一時点、月会費・サポート費は一定期間で認識。
//   当サイトによる計算：利益率＝セグメント利益÷売上高計（セグメント間取引を含む）。63.8%／20.4%／14.5%／28.8%／11.4%、連結営業利益率 3,608,697÷20,172,914＝17.9%。
//   直営店の一時点の割合 3,105,295÷9,444,873＝32.9%、一定期間 6,339,577÷9,444,873＝67.1%。
// ・2025年12月期 通期決算説明資料 https://www.ibjapan.jp/information/wp-content/uploads/2026/02/296d3e99673ae2ea6ff274b1e8ed7f46.pdf
//   p.58 KPI表：2025年12月末 結婚相談所数4,766社・IBJ登録会員数104,859名・2025年の成婚組数20,970組（成婚組数の定義は p.10 の注記）。
//   p.61 結婚相談所事業のビジネスモデル：加盟金 個人200万円・法人400万円、加盟店がIBJに払う月会費は平均単価3.5万円（相談所ごとの会員数に応じて異なる）、
//   IBJ加盟店会員の価格例 初期費用10万円〜・月会費1万円・成婚料20万円（価格設定は加盟店ごとに異なる）、IBJ直営店会員 初期費用9〜30万円・月会費1.5万円・成婚料20万円。
// ・2026年12月期 第3四半期決算説明資料 https://www.ibjapan.jp/information/wp-content/uploads/2026/11/0e920da591df742a327bed4efaeeaf58.pdf
//   p.55 KPI表：2026年9月末 結婚相談所数4,869社・IBJ登録会員数111,160名。
//   p.17「婚活フェーズ 入会金/月会費/活動サポート費＋成婚料 約40万円」。
//   p.34 開業者の試算（個人事業主・婚活カウンセラー1名・会員数50名・入会2名/月・成婚1名/月・12か月）：年間売上高1,380万円
//   （入会金72万円・活動サポート費168万円・成婚料売上240万円・お見合い料300万円・月会費売上600万円）、粗利1,307万円、「粗利率約95%」、加盟金200万円。
//   当サイトによる計算：1,307÷1,380＝94.7%。原価の内訳は資料に記載なし。
//
// ■ タメニー株式会社（証券コード6181）
// ・有価証券報告書 第22期（2025年4月1日〜2026年3月31日、2026年6月23日提出）https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YHBC.pdf
//   「経営成績」売上高6,036百万円・営業利益81百万円・当期純損失220百万円、婚活事業 売上高1,935百万円（前期比7.3%減）・営業利益200百万円（同39.2%減）、
//   同事業の主要指標（新規入会者数3,387名・成婚退会者数1,382名・成婚率18.7%・期末在籍会員数7,450名）、
//   「セグメント情報」婚活事業 売上高計1,935,501千円・セグメント利益200,861千円・全社費用△507,113千円、
//   減損損失のうち婚活事業 260,329千円。当サイトによる計算：200,861÷1,935,501＝10.4%、全社の営業利益率 81,312÷6,036,249＝1.3%。
//
// ■ 法令（e-Gov法令検索 API v2 で2026-12-14に取得）
// ・特定商取引に関する法律（351AC0000000057）第41条（特定継続的役務提供）・第48条（8日間のクーリング・オフ）・第49条（中途解約）
// ・特定商取引に関する法律施行令（351CO0000000295）第24条（期間は別表第四第二欄・金額は5万円）・第30条・第31条、
//   別表第四 七「結婚を希望する者への異性の紹介」：期間2月／契約の解除によって通常生ずる損害の額 2万円又は契約残額の20%のいずれか低い額／
//   契約の締結及び履行のために通常要する費用の額 3万円。
//
// ■ 国民生活センター
// ・結婚相手紹介サービス全体の最新の年度別相談件数（PIO-NET）は、2026-12-14時点の公開ページで確認できなかった
//   （旧「各種相談の件数や傾向」kekkon.html は存在しないページ、「2025年度 全国の消費生活相談の状況」n-20260805_1.pdf に記載なし、
//    消費生活年報は2022年版まで公開で、商品別上位に該当なし）。
// ・参考：2017-10-19 公表「子の未婚は親の責任？」https://www.kokusen.go.jp/news/data/n-20171019_1.html
//   親が関与する結婚相手紹介サービスの相談件数 2012年度783件・2013年度769件・2014年度714件・2015年度646件・2016年度549件（2017年9月30日までの登録分）。
//
// ■ 当サイト掲載料金の内訳例：data/fees.ts の FEES（各社公式の下限値・税込）から 初期費用＋月会費×12＋成婚料 を oneYearTotal() で計算。
//   お見合い料・交際成立時の費用は含めない。各費目の割合は当サイトによる計算。

const CENSUS_H28_T5 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031674880";
const CENSUS_H28_T7 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031674929";
const CENSUS_R3_T2 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040028092";
const CENSUS_R3_T1 = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040028091";
const IBJ_YUHO = "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100XUID.pdf";
const IBJ_FY25 = "https://www.ibjapan.jp/information/wp-content/uploads/2026/02/296d3e99673ae2ea6ff274b1e8ed7f46.pdf";
const IBJ_Q3_26 = "https://www.ibjapan.jp/information/wp-content/uploads/2026/11/0e920da591df742a327bed4efaeeaf58.pdf";
const TAMENY_YUHO = "https://disclosure2dl.edinet-fsa.go.jp/searchdocument/pdf/S100YHBC.pdf";
const TOKUSHO_LAW = "https://laws.e-gov.go.jp/law/351AC0000000057";
const TOKUSHO_ORDER = "https://laws.e-gov.go.jp/law/351CO0000000295";
const KOKUSEN_2017 = "https://www.kokusen.go.jp/news/data/n-20171019_1.html";

const censusRows = [
  { org: "総数", est: "663", emp: "4,394人", sales: "358億8300万円", per: "5,412万円" },
  { org: "会社", est: "511", emp: "4,090人", sales: "348億8500万円", per: "6,827万円" },
  { org: "個人経営", est: "138", emp: "235人", sales: "5億6400万円", per: "409万円" },
  { org: "会社以外の法人・法人でない団体", est: "14", emp: "69人", sales: "4億3400万円", per: "3,100万円" },
];

const ibjSegments = [
  { seg: "加盟店事業（IBJへの加盟・システム利用）", sales: "40億1113万円", profit: "25億5988万円", rate: "63.8%" },
  { seg: "直営店事業（IBJメンバーズ・サンマリエ・ZWEI）", sales: "95億0301万円", profit: "19億4149万円", rate: "20.4%" },
  { seg: "マッチング事業（パーティー・アプリ）", sales: "16億5669万円", profit: "2億3994万円", rate: "14.5%" },
  { seg: "ライフデザイン事業（住まい・保険・ウエディング）", sales: "20億7875万円", profit: "5億9782万円", rate: "28.8%" },
  { seg: "K Village事業（語学・音楽教室など）", sales: "32億9263万円", profit: "3億7520万円", rate: "11.4%" },
  { seg: "連結（全社費用 約21億円を差し引いた後）", sales: "201億7291万円", profit: "36億0870万円（営業利益）", rate: "17.9%" },
];

const examples = ["seven", "en-konkatsu", "sunmarie", "ibj-members"].map((slug) => {
  const f = feeOf(slug);
  const total = oneYearTotal(slug);
  if (total === null || f.initial === null || f.monthly === null || f.success === null) {
    throw new Error(`${slug} の1年総額を計算できません`);
  }
  const monthly12 = f.monthly * 12;
  const pct = (n: number) => `${Math.round((n / total) * 1000) / 10}%`;
  return {
    slug,
    name: f.name,
    initial: `${yen(f.initial)}（${pct(f.initial)}）`,
    monthly: `${yen(monthly12)}（${pct(monthly12)}）`,
    success: `${yen(f.success)}（${pct(f.success)}）`,
    total: yen(total),
    checked: feeCheckedOn(slug),
  };
});

export const metadata: Metadata = {
  title: "結婚相談所は儲かるのか｜IBJ・タメニーの決算と経済センサスで見る売上・利益と料金の使い道",
  description:
    "結婚相談所の料金の使い道と事業者の利益を、IBJ・タメニーの有価証券報告書と経済センサスで確認しました。直営の結婚相談所事業の利益率はIBJが約20%（2025年12月期）、タメニーが約10%（2026年3月期）です。料金の内訳例も当サイト掲載の料金から計算しています。",
  alternates: { canonical: "/knowledge/moukaru/" },
};

const faqs = [
  {
    q: "結婚相談所は「ぼろ儲け」と言われますが、実際の利益率はどのくらいですか？",
    a: "上場企業の有価証券報告書で確認できる範囲では、IBJの直営店事業（IBJメンバーズ・サンマリエ・ZWEI）は2025年12月期の売上高約95億円に対してセグメント利益が約19億円で、利益率は20.4%です（当サイトによる計算）。タメニーの婚活事業（パートナーエージェントなど）は2026年3月期の売上高約19億円に対してセグメント利益が約2億円で、利益率は10.4%です。いずれも本社の管理費などの全社費用を配分する前の数値で、タメニーは全社では営業利益率1.3%、婚活事業で約2.6億円の減損損失を計上しています。事業者によって収益性に大きな差があり、業界全体が一律に高い利益を上げているとは言えません。",
  },
  {
    q: "IBJの加盟店事業の利益率が高いのはなぜですか？",
    a: "IBJの加盟店事業は、全国の結婚相談所（2025年12月末で4,766社）からの加盟金や月会費、会員管理・お見合いセッティングのシステム利用料を収益とする事業です。有価証券報告書では、2025年12月期の売上高約40億円に対してセグメント利益が約26億円（利益率63.8%、当サイトによる計算）でした。店舗での対面サポートを主に行う直営店事業とは費用の構造が異なるため、利益率も大きく異なります。利用者が支払う料金の多くは、加盟している各相談所の売上になります。",
  },
  {
    q: "結婚相談所の業界全体の売上はどのくらいですか？",
    a: "平成28年経済センサス‐活動調査では、産業細分類「結婚相談業，結婚式場紹介業」の民営事業所は663、従業者は4,394人、2015年1年間の売上（収入）金額は約359億円でした。令和3年調査の公表表では、この細分類単独の値を当サイトでは確認できませんでした。同調査の企業等に関する集計では、法人が2020年に得た「結婚相談・結婚式場紹介・結婚式プロデュースサービス」の収入は約827億円です。いずれも結婚式場の紹介などを含む数値で、結婚相談所だけの市場規模ではありません。",
  },
  {
    q: "料金のうち、どの費用の割合が大きいですか？",
    a: "相談所によって異なります。当サイトが掲載している料金（各社公式の下限の金額）で、初期費用＋月会費12か月分＋成婚料を計算すると、セブン結婚相談所は月会費が約66%、IBJメンバーズは初期費用が約38%と最も大きく、成婚料が0円のエン婚活エージェントは月会費が約86%を占めます。IBJの直営店事業の売上でも、月会費・サポート費など期間に応じて計上される収入が約67%、入会費・成婚料など一時点で計上される収入が約33%です。",
  },
  {
    q: "途中で解約した場合、支払った料金はどうなりますか？",
    a: "結婚相手紹介サービスは、契約期間が2か月を超え、金額が5万円を超える場合に特定商取引法の「特定継続的役務提供」に当たります。契約書面を受け取った日から8日以内であればクーリング・オフができ、8日を過ぎた後も中途解約ができます。中途解約の際に事業者が請求できる額には上限があり、サービス開始前は3万円、開始後は提供済みのサービスの対価に加えて2万円または契約残額の20%のいずれか低い額までです（特定商取引法施行令 別表第四）。詳しくは当サイトの「結婚相談所の解約・返金」のページで説明しています。",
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
  headline: "結婚相談所は儲かるのか？上場企業の決算と経済センサスで見る売上・利益と、料金の使い道",
  description:
    "IBJ・タメニーの有価証券報告書のセグメント情報、経済センサス‐活動調査の結婚相談業の事業所数・売上、IBJが公表する加盟店の費用、当サイト掲載料金の内訳から、結婚相談所の料金の使い道と事業者の利益を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/moukaru/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚相談所は儲かるのか", item: "https://mu-su-bi-ba.com/knowledge/moukaru/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const link = "text-[#A08447] underline";

export default function KnowledgeMoukaru() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚相談所は儲かるのか" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所は儲かるのか？上場企業の決算と経済センサスで見る売上・利益と、料金の使い道
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月14日（売上・利益は同日にEDINETの有価証券報告書、IBJの決算説明資料、政府統計の総合窓口 e-Stat、e-Gov法令検索で確認。利益率・割合は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />上場企業の結婚相談所事業の利益率は10〜20%程度で、事業者によって差があります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの直営店事業（IBJメンバーズ・サンマリエ・ZWEI）は、2025年12月期の売上高約95億円に対してセグメント利益が約19億円で、利益率は<strong>20.4%</strong>です。タメニーの婚活事業（パートナーエージェントなど）は2026年3月期に<strong>10.4%</strong>でした（いずれも全社費用の配分前）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>全国の結婚相談所に会員管理・お見合いのシステムを提供するIBJの加盟店事業は、利益率<strong>63.8%</strong>です。利用者が支払う料金の多くは加盟相談所の売上となり、その一部が加盟金・月会費としてIBJに支払われる仕組みです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>経済センサスでは「結婚相談業，結婚式場紹介業」の事業所は<strong>663</strong>、1事業所当たりの年間売上は約5,400万円（2015年）です。個人経営の事業所は1事業所当たり約409万円にとどまります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>利用者の料金は、月会費など期間に応じて支払う費用の割合が大きい傾向です。IBJの直営店事業の売上でも、月会費・サポート費が約<strong>67%</strong>、入会費・成婚料が約33%を占めます。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">上場企業2社の結婚相談所事業の売上と利益</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相談所の事業者で、事業別の売上・利益を有価証券報告書で開示している上場企業として、IBJ（証券コード6071）とタメニー（同6181）の数値を確認しました。IBJは2025年12月期の連結売上高が201億7291万円、営業利益が36億0870万円、親会社株主に帰属する当期純利益が20億7730万円です。事業別（セグメント別）の内訳は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>IBJの事業（2025年12月期）</th><th className={th}>売上高</th><th className={th}>セグメント利益</th><th className={th}>利益率</th></tr></thead>
                <tbody>
                  {ibjSegments.map((r) => (
                    <tr key={r.seg} className="border-t border-[#E5DCCF]"><td className={td}>{r.seg}</td><td className={td}>{r.sales}</td><td className={td}>{r.profit}</td><td className={td}>{r.rate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              売上高はセグメント間の取引を含む金額です。利益率はセグメント利益を売上高で割った値で、当サイトが計算しました。各事業のセグメント利益は、本社の管理部門などの全社費用（2025年12月期は約21億円）を配分する前の金額です。
            </p>
            <p>
              タメニーは、結婚相談所「パートナーエージェント」、婚活パーティー「OTOCON」などを運営しています。2026年3月期の婚活事業の売上高は19億3550万円（前期比7.3%減）、セグメント利益は2億0086万円（同39.2%減）で、利益率は10.4%です。会社全体では、売上高60億3600万円に対して営業利益は8100万円（営業利益率1.3%）で、婚活事業の資産について2億6033万円の減損損失を計上し、当期純損失は2億2000万円でした。同社は、結婚相談所の新規入会者数と在籍会員数が想定を下回ったことを減収の理由に挙げています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>タメニー 婚活事業の主要指標</th><th className={th}>2025年3月期</th><th className={th}>2026年3月期</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>新規入会者数</td><td className={td}>3,765名</td><td className={td}>3,387名</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>成婚退会者数</td><td className={td}>1,566名</td><td className={td}>1,382名</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>成婚率（同社の定義による）</td><td className={td}>20.1%</td><td className={td}>18.7%</td></tr>
                  <tr className="border-t border-[#E5DCCF]"><td className={td}>在籍会員数（期末）</td><td className={td}>7,502名</td><td className={td}>7,450名</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2社の数値から、結婚相談所の運営は利益が出る事業である一方、会員数の増減によって利益が大きく変わり、赤字や減損に至る場合もあることがわかります。上場していない中小の相談所の利益率は、当サイトでは一次資料で確認できていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_YUHO} target="_blank" rel="noopener noreferrer" className="underline">株式会社IBJ 有価証券報告書 第20期（2025年1月1日〜12月31日）</a> 主要な経営指標等の推移・事業の内容・注記事項（セグメント情報等）、<a href={TAMENY_YUHO} target="_blank" rel="noopener noreferrer" className="underline">タメニー株式会社 有価証券報告書 第22期（2025年4月1日〜2026年3月31日）</a> 経営成績等の状況・注記事項（セグメント情報等）・減損損失（いずれもEDINET、2026年12月14日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">統計で見る結婚相談業の事業所数と売上</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              日本標準産業分類では、結婚相談所は細分類「7992 結婚相談業，結婚式場紹介業」に分類されます。平成28年経済センサス‐活動調査では、この細分類の全国の民営事業所数・従業者数・売上（収入）金額（2015年1年間）が経営組織別に公表されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>経営組織</th><th className={th}>事業所数</th><th className={th}>従業者数</th><th className={th}>売上（収入）金額</th><th className={th}>1事業所当たり売上</th></tr></thead>
                <tbody>
                  {censusRows.map((r) => (
                    <tr key={r.org} className="border-t border-[#E5DCCF]"><td className={td}>{r.org}</td><td className={td}>{r.est}</td><td className={td}>{r.emp}</td><td className={td}>{r.sales}</td><td className={td}>{r.per}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              1事業所当たりの売上は当サイトが計算した値です。総数では1事業所当たり約5,400万円、従業者1人当たり約817万円、1事業所当たりの従業者は約6.6人です。会社の事業所は1事業所当たり約6,800万円である一方、個人経営の事業所は約409万円で、売上の規模に大きな差があります。また、売上（収入）金額のうち90.2%（約324億円）は個人（一般消費者）から得た収入です。
            </p>
            <p>
              なお、IBJの加盟相談所数は2025年12月末で4,766社（2026年9月末は4,869社）と公表されており、経済センサスの事業所数とは大きく異なります。自宅で開業する個人の相談所や、他の事業を主とする事業所の副業として運営される相談所は、統計上は別の産業に分類されたり、把握されにくかったりするためと考えられますが、差の理由は当サイトでは確認できていません。調査時点も異なるため、両者は単純に比較できません。
            </p>
            <p>
              令和3年経済センサス‐活動調査では、当サイトが確認した公表表は産業小分類（他に分類されない生活関連サービス業）までの集計で、結婚相談業単独の事業所数・売上は確認できませんでした。一方、企業等に関する集計の「建設・サービス収入の内訳」では、法人が2020年1年間に得た「結婚相談・結婚式場紹介・結婚式プロデュースサービス」の収入は826億6300万円でした。このうち58.0%（479億2800万円）は結婚式場業の企業、39.5%（326億7700万円）は結婚相談業を含む「他に分類されないその他の生活関連サービス業」の企業の収入です（割合は当サイトによる計算）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_H28_T5} target="_blank" rel="noopener noreferrer" className="underline">総務省・経済産業省「平成28年経済センサス‐活動調査」事業所に関する集計－産業別集計（サービスＢ） 第５表</a>、<a href={CENSUS_H28_T7} target="_blank" rel="noopener noreferrer" className="underline">同 第７表（収入を得た相手先別収入額）</a>、<a href={CENSUS_R3_T2} target="_blank" rel="noopener noreferrer" className="underline">「令和3年経済センサス‐活動調査」企業等に関する集計－建設・サービス収入の内訳 第２表</a>、<a href={CENSUS_R3_T1} target="_blank" rel="noopener noreferrer" className="underline">同 第１表</a>（いずれも政府統計の総合窓口 e-Stat、2026年12月14日確認）。IBJの加盟相談所数は<a href={IBJ_FY25} target="_blank" rel="noopener noreferrer" className="underline">IBJ 2025年12月期 通期決算説明資料</a> p.58、<a href={IBJ_Q3_26} target="_blank" rel="noopener noreferrer" className="underline">2026年12月期 第3四半期決算説明資料</a> p.55。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">利用者が支払う料金の流れと、相談所側の費用</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJの有価証券報告書では、直営店事業の収益は入会費・月会費・サポート費・成婚料で構成されると説明されています。2025年12月期の直営店事業の売上高（外部顧客分）94億4487万円のうち、月会費・サポート費など期間に応じて計上される収入が63億3958万円（67.1%）、入会費・成婚料など一時点で計上される収入が31億0530万円（32.9%）でした（割合は当サイトによる計算）。IBJの決算説明資料では、婚活の期間中に会員1人が支払う入会金・月会費・活動サポート費・成婚料の合計を「約40万円」と示しています。
            </p>
            <p>
              IBJに加盟する結婚相談所の場合、利用者が支払う料金は加盟相談所の売上となり、相談所はIBJに加盟金と月会費を支払います。IBJの資料に記載された金額は次のとおりです。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>加盟金（開業時）：個人200万円、法人400万円</li>
              <li>加盟相談所がIBJに支払う月会費：平均単価3.5万円（相談所ごとの会員数に応じて異なる）</li>
              <li>IBJ加盟店の会員1人当たりの価格例：初期費用10万円〜、月会費1万円、成婚料20万円（価格設定は加盟店ごとに異なる）</li>
            </ul>
            <p>
              また、IBJは開業希望者向けの資料で、個人事業主が開業し、カウンセラー1名・会員50名・毎月2名入会・毎月1名成婚という条件で1年間運営した場合の試算を示しています。年間売上高1,380万円（月会費600万円・お見合い料300万円・成婚料240万円・活動サポート費168万円・入会金72万円）に対し、粗利は1,307万円で、粗利率は約95%とされています。ただし、これはIBJが示した前提条件にもとづく試算で、実績ではありません。資料には原価の内訳が記載されておらず、事務所の賃料、広告費、カウンセラー本人の生活費となる報酬などを差し引いた後の利益は示されていません。開業時には別途、加盟金200万円が必要です。
            </p>
            <p>
              このように、結婚相談所の料金は、相談所の人件費（カウンセラーによる面談・お見合いの調整・交際中の相談）、店舗の賃料、集客のための広告費、連盟やシステムの利用料などに充てられています。各費目の割合を業界全体で示した公的な統計は、当サイトでは確認できていません。連盟の仕組みと各社の加盟状況は<Link href="/knowledge/renmei/" className={link}>結婚相談所の「連盟」とは</Link>のページで説明しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_YUHO} target="_blank" rel="noopener noreferrer" className="underline">株式会社IBJ 有価証券報告書 第20期</a> 重要な会計方針（収益及び費用の計上基準）・注記事項（セグメント情報等）、<a href={IBJ_FY25} target="_blank" rel="noopener noreferrer" className="underline">IBJ 2025年12月期 通期決算説明資料</a> p.61、<a href={IBJ_Q3_26} target="_blank" rel="noopener noreferrer" className="underline">IBJ 2026年12月期 第3四半期決算説明資料</a> p.17・p.34（いずれも2026年12月14日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイト掲載の料金で見る、1年間の費用の内訳例</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              利用者の側から見た費用の内訳を、当サイトが各社の公式サイトで確認して掲載している料金（範囲がある場合は下限の金額・税込）で計算しました。1年間活動して成婚した場合を想定し、初期費用＋月会費12か月分＋成婚料の合計と、各費目の割合を示しています。お見合い料や交際成立時の費用は含めていません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>初期費用</th><th className={th}>月会費×12か月</th><th className={th}>成婚料</th><th className={th}>合計</th></tr></thead>
                <tbody>
                  {examples.map((r) => (
                    <tr key={r.slug} className="border-t border-[#E5DCCF]"><td className={td}><Link href={`/review/${r.slug}/`} className={link}>{r.name}</Link><br /><span className="text-xs">（{r.checked}確認）</span></td><td className={td}>{r.initial}</td><td className={td}>{r.monthly}</td><td className={td}>{r.success}</td><td className={td}>{r.total}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              合計額と割合は当サイトによる計算です。月会費が安く成婚料のかからない相談所では月会費の割合が大きく、初期費用や成婚料が高い相談所ではそれらの割合が大きくなります。IBJメンバーズとサンマリエは、IBJの有価証券報告書で直営店事業のブランドとして記載されている相談所です。活動期間が長くなるほど月会費の合計が増えるため、実際の総額は活動期間によって変わります。24社の料金と1年間の総額は<Link href="/knowledge/cost/" className={link}>結婚相談所の料金</Link>のページで比較しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所と契約するときに確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相手紹介サービスは、契約期間が2か月を超え、支払う金額が5万円を超える場合、特定商取引法の「特定継続的役務提供」に当たります。この場合、事業者には契約書面の交付が義務付けられ、利用者は書面を受け取った日から8日以内であればクーリング・オフができます。8日を過ぎた後も中途解約ができ、事業者が請求できる額には次の上限があります。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>サービスの提供開始前：3万円</li>
              <li>サービスの提供開始後：提供済みのサービスの対価に加え、2万円または契約残額の20%のいずれか低い額</li>
            </ul>
            <p>
              料金の高い・安いだけで判断せず、次の点を契約前に確認されることをおすすめします。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>初期費用に含まれるサービスの内容と、中途解約時に返金される範囲</li>
              <li>月会費のほかにお見合い料や交際成立時の費用がかかるかどうか</li>
              <li>成婚料の金額と、どの時点を「成婚」とするかの定義（退会後に結婚した場合の扱いを含む）</li>
              <li>加盟している連盟と、紹介を受けられる会員の範囲</li>
            </ul>
            <p>
              解約・返金の詳しい仕組みは<Link href="/knowledge/kaiyaku/" className={link}>結婚相談所の解約・返金</Link>、退会後に結婚した場合の成婚料は<Link href="/knowledge/seikonryou-taikaigo/" className={link}>退会後に結婚した場合の成婚料</Link>のページで説明しています。
            </p>
            <p>
              なお、国民生活センターは2017年10月に、親が関与する結婚相手紹介サービスの契約トラブルについて注意を呼びかけています。同センターの資料では、親が関与する相談の件数は2012年度783件、2016年度549件でした。結婚相手紹介サービス全体の最新の年度別相談件数は、当サイトでは同センターの公開資料で確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TOKUSHO_LAW} target="_blank" rel="noopener noreferrer" className="underline">特定商取引に関する法律（e-Gov法令検索）</a> 第41条・第48条・第49条、<a href={TOKUSHO_ORDER} target="_blank" rel="noopener noreferrer" className="underline">特定商取引に関する法律施行令（e-Gov法令検索）</a> 第24条・第30条・第31条・別表第四 七、<a href={KOKUSEN_2017} target="_blank" rel="noopener noreferrer" className="underline">国民生活センター「子の未婚は親の責任？－結婚相手紹介サービスの、親への訪問や電話勧誘にご注意ください－」</a>（2017年10月19日公表）（いずれも2026年12月14日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/konzen-kosho/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婚前交渉と体の相性のルール</Link>
            <Link href="/knowledge/deai-nenrei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相手と出会う年齢</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/knowledge/kaiyaku/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">解約・返金のルール</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">退会後に結婚した場合の成婚料</Link>
            <Link href="/knowledge/seikon-ritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">成婚率の見方</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">24社の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">よくある質問</h2>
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

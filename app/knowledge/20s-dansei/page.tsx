import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「婚活 20代 男」。20代男性の未婚率・初婚の年齢・年収別の結婚経験・結婚意思と、20代男性が入会できる結婚相談所の条件と料金。
// 数値はすべて 2026-12-20 に当サイトが一次情報から直接取得・計算して確認。20代女性向けは /knowledge/20s/（文章・表は共有しない）。
//
// ■ 国勢調査（各歳の未婚率）
// ・令和7年（2025年）国勢調査 人口等基本集計【不詳補完値】第4-1表「男女、年齢（各歳）、配偶関係、国籍総数か日本人別人口及び平均年齢（15歳以上）」
//   e-Stat statInfId=000040506664（file-download?statInfId=000040506664&fileKind=0 の xlsx）。全国・国籍総数・男 の「総数」「未婚」「配偶関係「不詳」」行。
//   未婚率＝未婚÷（総数−配偶関係「不詳」）×100（当サイト計算。/knowledge/30sai/ と同じ式。30歳 60.56% で一致を確認）。
//   20〜24歳 3,076,748÷(3,180,541−25)=96.7%、25〜29歳 2,566,911÷(3,330,331−20)=77.1%、20〜29歳 5,643,659÷(6,510,872−45)=86.7%。
// ・令和2年（2020年）国勢調査【不詳補完値】第4-2表（statInfId=000040317856、xlsx）全国・国籍総数・男・未婚 の構成比を転記。
// ・元の行：census_male_20s.csv
//
// ■ 人口動態統計（夫の初婚の年齢）
// ・厚生労働省「人口動態統計（確定数）」令和7年（2025年）保管統計表 婚姻 第1表「婚姻件数，届出時の年齢（各歳）・夫－妻・初婚－再婚別」
//   e-Stat statInfId=000040503822（fileKind=1 の CSV、cp932）。夫－初婚の各歳・総数（403,606件）・平均婚姻年齢（30.8歳）。
//   20〜29歳の合計 222,697件÷403,606＝55.2%（20〜24歳 43,822件・10.9%、25〜29歳 178,875件・44.3%）。最多は27歳 39,998件。
//   累積割合は28歳まで47.2%・29歳まで55.6%で、中央の年齢は29歳（当サイト計算）。20代の夫の婚姻229,511件のうち再婚は6,814件（3.0%）。
//   元の行：vs2025_husband_first.csv
// ・初婚する割合の目安（当サイト計算）＝2025年の夫－初婚件数（各歳）÷2025年国勢調査 第4-1表「うち日本人」男・未婚（各歳）。
//   人口動態統計は日本における日本人、年齢は届出時、国勢調査は2025年10月1日現在のため、年齢・時点がずれる目安値。28歳 38,269÷416,527＝9.19% が最大。
//   元の行：first_marriage_rate_calc.csv
//
// ■ 就業構造基本調査（年収別の結婚経験）
// ・総務省「令和4年就業構造基本調査」全国編 第40表「男女、配偶関係、年齢、従業上の地位・雇用形態・起業の有無、所得（主な仕事からの年間収入・収益）、教育別人口（有業者）－全国」
//   statInfId=000040077301（fileKind=0 の xlsx、シート a040）。男・20〜24歳／25〜29歳・従業上の地位「0_総数」「22_うち正規の職員・従業員」・教育「0_総数」。
//   配偶関係は「総数」「うち未婚」の2区分のみ。結婚経験がある割合＝（総数−うち未婚）÷総数（有配偶・離別・死別を含む。有配偶率ではない）。
//   年収の区分は当サイトが16区分を6区分に合算。400万円以上・500万円以上の割合の分母は所得の区分の合計（所得不詳を除く）。
//   元の行：shugyo_t40_male_20s_rows.csv、計算：shugyo_calc.csv・income_threshold_calc.csv
//
// ■ 出生動向基本調査（未婚男性の意識）
// ・国立社会保障・人口問題研究所「第17回出生動向基本調査」結果の概要 グラフデータ（https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html、CSV・cp932）
//   図表1-2（年齢別の生涯の結婚意思）、図表1-4（就業状況別の一年以内に結婚する意思）、図表2-1（恋人または婚約者がいる割合）、
//   図表2-2（交際相手なし－交際を望む／望まない）、図表2-3（異性との交際経験なし）。男性・第16回(2021)・第17回(2025)の行を転記。
//   「一生結婚するつもりはない」は図表1-2の3区分の度数を当サイトが合算（25〜29歳 2025年 (29+83+2)÷485＝23.5%）。
//
// ■ 結婚相談所（公式ページ、2026-12-20 確認）
// ・パートナーエージェント「U29プラン」https://www.p-a.jp/uvalue/（入会資格 男性20〜29歳・安定した収入、成婚料220,000円。料金表は画像 uvalue-price_ph-20261028.png）
// ・リングベル「20代割について」https://ringbell-marriage.com/price/20s、「料金プラン」https://ringbell-marriage.com/price、「よくある質問」https://ringbell-marriage.com/faq
// ・フィオーレ「20代応援プラン」https://www.total-marriage.com/pricing/twenties/（入会資格・20代応援プランの料金表・成婚データ）
// ・IBJメンバーズ「よくあるご質問」https://www.loungemembers.com/faq、「料金・費用」https://www.loungemembers.com/price
// ・1年総額＝初期費用（登録料・入会金等）＋月会費×12＋成婚料（当サイト計算。お見合い料・オプションは含まない）。元の行：agencies_20s_male.csv
// ・IBJ「数字でIBJチェック！」https://www.ibjapan.com/ibj/data/（2026年9月時点の男性会員の年代）、
//   IBJ結婚みらい研究所 https://www.ibjapan.jp/mirai-lab/seikon-hakusho/286/（2026年4月9日、20代の入会者が5年で男性約3.4倍）
// ・全国の比較は /knowledge/cost/ の「24社・中央値399,200円（125,400〜807,400円）」。
//
// ■ 確認できなかったこと：20代男性だけの有配偶率と年収の関係（第40表は配偶関係2区分）、相談所ごとの20代男性の成婚率、
//   エン婚活エージェントの入会資格と料金（2026-12-20 に公式サイトが503を返し取得できず）。

const CHECKED = "2026年12月20日";
const CENSUS2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040506664";
const CENSUS2020_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040317856";
const VS2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503822";
const SHUGYO_T40_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077301";
const IPSS_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const IPSS_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const PA_U29_URL = "https://www.p-a.jp/uvalue/";
const RB_20S_URL = "https://ringbell-marriage.com/price/20s";
const RB_PRICE_URL = "https://ringbell-marriage.com/price";
const RB_FAQ_URL = "https://ringbell-marriage.com/faq";
const FIORE_20S_URL = "https://www.total-marriage.com/pricing/twenties/";
const IBJM_FAQ_URL = "https://www.loungemembers.com/faq";
const IBJM_PRICE_URL = "https://www.loungemembers.com/price";
const IBJ_DATA_URL = "https://www.ibjapan.com/ibj/data/";
const IBJ_LAB_286_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/286/";

// 国勢調査（男性の未婚率）と人口動態統計（夫の初婚件数）を各歳で並べた当サイトの集計
const byAge = [
  { age: "20歳", r25: "99.1%", r20: "98.7%", first: "2,427件", rate: "0.4%" },
  { age: "21歳", r25: "98.5%", r20: "97.8%", first: "3,890件", rate: "0.7%" },
  { age: "22歳", r25: "97.5%", r20: "96.3%", first: "6,494件", rate: "1.2%" },
  { age: "23歳", r25: "95.9%", r20: "94.3%", first: "11,410件", rate: "2.0%" },
  { age: "24歳", r25: "93.1%", r20: "91.3%", first: "19,601件", rate: "3.6%" },
  { age: "25歳", r25: "88.9%", r20: "87.2%", first: "29,617件", rate: "5.6%" },
  { age: "26歳", r25: "83.2%", r20: "82.1%", first: "37,050件", rate: "7.6%" },
  { age: "27歳", r25: "77.0%", r20: "76.3%", first: "39,998件", rate: "8.7%" },
  { age: "28歳", r25: "70.7%", r20: "70.6%", first: "38,269件", rate: "9.2%" },
  { age: "29歳", r25: "65.3%", r20: "64.9%", first: "33,941件", rate: "8.8%" },
  { age: "（参考）30歳", r25: "60.6%", r20: "59.9%", first: "29,255件", rate: "8.0%" },
  { age: "（参考）32歳", r25: "53.2%", r20: "51.7%", first: "19,388件", rate: "6.1%" },
];

// 就業構造基本調査 第40表（男・25〜29歳／20〜24歳、2022年10月）。結婚経験がある割合＝（総数−うち未婚）÷総数
const byIncome = [
  { inc: "200万円未満", all2529: "9.3%", reg2529: "15.1%", all2024: "2.3%" },
  { inc: "200〜299万円", all2529: "15.4%", reg2529: "16.3%", all2024: "4.6%" },
  { inc: "300〜399万円", all2529: "24.0%", reg2529: "24.1%", all2024: "8.1%" },
  { inc: "400〜499万円", all2529: "33.2%", reg2529: "33.0%", all2024: "12.3%" },
  { inc: "500〜599万円", all2529: "42.0%", reg2529: "42.1%", all2024: "10.0%" },
  { inc: "600万円以上", all2529: "38.9%", reg2529: "38.8%", all2024: "8.5%" },
  { inc: "全体", all2529: "24.9%", reg2529: "27.4%", all2024: "5.2%" },
];

// 第17回・第16回出生動向基本調査（未婚男性）。グラフデータの割合を転記、「一生結婚するつもりはない」は度数から合算
const attitude = [
  { item: "いずれ結婚するつもり", a24: "79.7%（85.4%）", a29: "75.7%（83.1%）" },
  { item: "一生結婚するつもりはない", a24: "19.3%（13.4%）", a29: "23.5%（16.1%）" },
  { item: "恋人または婚約者がいる", a24: "23.3%（24.0%）", a29: "23.9%（26.1%）" },
  { item: "交際相手がおらず、交際を望んでいる", a24: "28.7%（30.0%）", a29: "33.6%（33.7%）" },
  { item: "異性と交際した経験がない", a24: "39.7%（37.3%）", a29: "42.3%（34.9%）" },
];

// 20代男性が入会できる相談所の公式料金（税込）。1年総額＝初期費用＋月会費×12＋成婚料（当サイト計算）
const agencies = [
  { name: "フィオーレ", plan: "フィオーレコース ショートプラン（20代応援プラン適用）", cond: "男女とも20歳以上・入会審査あり。20代応援プランは契約日に20〜29歳", init: "272,052円", mon: "5,830円", succ: "0円", total: "342,012円", href: "/review/fiore/" },
  { name: "リングベル", plan: "ベーシックプラン（20代割適用）", cond: "男性は満20〜49歳・年収500万円以上かつ安定した職業（収入証明書で確認）", init: "35,000円", mon: "17,600円", succ: "109,800円", total: "356,000円", href: "/review/ringbell/" },
  { name: "パートナーエージェント", plan: "U29プラン オンラインコース", cond: "男性20〜29歳・安定した収入のある方", init: "77,000円", mon: "12,100円", succ: "220,000円", total: "442,200円", href: "/review/partner-agent/" },
  { name: "パートナーエージェント", plan: "U29プラン コンシェルジュコース", cond: "同上", init: "143,000円", mon: "16,500円", succ: "220,000円", total: "561,000円", href: "/review/partner-agent/" },
  { name: "IBJメンバーズ", plan: "通常料金（20代向けの割引の記載なし）", cond: "男性25〜44歳。25〜29歳は年収450万円以上（東京・横浜の店舗）／400万円以上（名古屋・大阪・神戸・福岡の店舗。神戸店は2026年12月末で営業終了）", init: "308,000円", mon: "18,700円", succ: "275,000円", total: "807,400円", href: "/review/ibj-members/" },
];

export const metadata: Metadata = {
  title: "20代男性の婚活｜25〜29歳の未婚率77.1%、2025年に初婚した夫の55.2%が20代",
  description:
    "2025年国勢調査で25〜29歳男性の未婚率は77.1%、2025年の人口動態統計では初婚の夫の55.2%が20代でした。年収別の結婚経験の割合、未婚男性の結婚意思、20代男性が入会できる結婚相談所の年齢・年収条件と1年総額を一次情報で整理しています。",
  alternates: { canonical: "/knowledge/20s-dansei/" },
};

const faqs = [
  {
    q: "20代男性で結婚している人はどのくらいいますか？",
    a: "2025年国勢調査（不詳補完値）から当サイトが計算すると、男性の未婚率は25歳88.9%、27歳77.0%、29歳65.3%です。25〜29歳をまとめると77.1%が未婚で、結婚したことがある人は約4人に1人です。20〜24歳では96.7%が未婚です。2020年の同じ年齢と比べると、20代のすべての年齢で未婚率がわずかに上がっています。",
  },
  {
    q: "男性は何歳ごろに初婚する人が多いのですか？",
    a: "厚生労働省「人口動態統計」によると、2025年に婚姻届を出した初婚の夫403,606人のうち、最も多い年齢は27歳（39,998人）でした。20〜29歳の合計は222,697人で、初婚の夫の55.2%に当たります（当サイト計算）。届出時の夫の平均初婚年齢は30.8歳ですが、年齢順に並べたときの中央は29歳で、初婚の夫の半数以上は20代で結婚しています。",
  },
  {
    q: "20代で年収が低いと結婚は難しいのでしょうか？",
    a: "総務省「令和4年就業構造基本調査」で当サイトが計算すると、25〜29歳の有業男性で結婚経験がある割合は、年収200〜299万円で15.4%、400〜499万円で33.2%、500〜599万円で42.0%と、年収が高い区分ほど高くなっています。ただし、これは年収と結婚の有無を同時に集計した数字で、年収が結婚の可否を決めることを示すものではありません。年齢・勤続年数・地域などの影響も含まれます。結婚相談所では入会資格に年収の条件を設けているところがあるため、入会前に条件をご確認ください。",
  },
  {
    q: "20代男性でも結婚相談所に入会できますか？",
    a: "当サイトが公式サイトで確認した範囲では、パートナーエージェントのU29プラン（男性20〜29歳・安定した収入）、リングベル（男性20〜49歳・年収500万円以上）、フィオーレ（20歳以上）は20代前半から入会の対象です。IBJメンバーズは男性の年齢条件が25〜44歳のため、24歳以下は対象外です。年収の条件の有無は相談所ごとに大きく異なります。",
  },
  {
    q: "20代男性の結婚相談所の費用はどのくらいですか？",
    a: "20代向けの割引を適用した公式料金で1年間活動して成婚退会した場合の総額（初期費用＋月会費×12＋成婚料）は、フィオーレのショートプランが342,012円、リングベルのベーシックプランが356,000円、パートナーエージェントのU29プラン（オンラインコース）が442,200円です（当サイト計算、2026年12月20日確認）。割引のないIBJメンバーズは807,400円です。",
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
  headline: "20代男性の婚活を統計で確認｜未婚率・初婚の年齢・年収別の結婚経験と相談所の条件",
  description:
    "2025年国勢調査の20代男性の各歳の未婚率、2025年人口動態統計の夫の初婚の年齢、令和4年就業構造基本調査の年収別の結婚経験、第17回出生動向基本調査の結婚意思、20代男性が入会できる結婚相談所の条件と料金を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/20s-dansei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "20代男性の婚活", item: "https://mu-su-bi-ba.com/knowledge/20s-dansei/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const table = "w-full min-w-[560px] text-sm border border-[#E5DCCF]";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function Knowledge20sDansei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "20代男性の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          20代男性の婚活を統計で確認｜未婚率・初婚の年齢・年収別の結婚経験と相談所の条件
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（未婚率は2025年国勢調査、初婚の年齢は2025年人口動態統計、年収別の割合は2022年就業構造基本調査、結婚意思は2025年出生動向基本調査、相談所の料金は各社の公式サイトを同日に確認。割合と1年総額は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />初婚の夫の半数以上は20代で結婚しており、20代後半は結婚が最も多い年代です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年国勢調査で、25〜29歳の男性の未婚率は<strong>77.1%</strong>、20〜24歳は96.7%です。29歳でも65.3%が未婚で、同年代の未婚男性は多数派です（当サイト計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年に初婚した夫403,606人のうち<strong>55.2%</strong>が20代で、最も多い年齢は27歳でした。未婚男性のうちその年に初婚する割合の目安は<strong>28歳の約9.2%</strong>が最も高くなっています（当サイト計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>20代男性が入会できる相談所の1年総額は、20代向け割引を適用した4プランで<strong>342,012円〜561,000円</strong>です（当サイト計算）。リングベルは年収500万円以上、IBJメンバーズは25歳以上で年収基準があるなど、条件は相談所ごとに異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>統計は集団の傾向を示すもので、個人が結婚できるかどうかを示すものではありません。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>20代男性の各歳の未婚率と、その年に初婚した人数</h2>
          <div className={body}>
            <p>
              当サイトでは、2025年国勢調査の男性の未婚率と、同じ2025年に婚姻届を出した初婚の夫の人数を、20代の各歳で並べました。さらに、初婚した人数をその年齢の未婚の日本人男性の人数で割り、未婚男性のうち1年間に初婚する割合の目安を計算しています。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>未婚率（2025年）</th><th className={th}>未婚率（2020年）</th><th className={th}>初婚の夫（2025年）</th><th className={th}>未婚男性のうち初婚した割合の目安</th></tr></thead>
                <tbody>
                  {byAge.map((r) => (
                    <tr key={r.age} className={tr}><td className={td}>{r.age}</td><td className={td}>{r.r25}</td><td className={td}>{r.r20}</td><td className={td}>{r.first}</td><td className={td}>{r.rate}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は24歳までは90%を超えていますが、25歳から29歳の5年間で88.9%から65.3%へ下がります。初婚の人数も25歳から急に増え、26〜29歳はいずれも年間3万人を超えています。未婚男性のうち1年間に初婚する割合の目安は、24歳の3.6%から28歳の9.2%まで上がり、29歳以降は下がっていきます。
            </p>
            <p>
              2020年と比べると、20代のすべての年齢で2025年の未婚率のほうが高く、23〜24歳では1.6〜1.8ポイント上がっています。20代で結婚する男性の割合は5年前より少し減っています。
            </p>
            <p>
              右端の割合は、異なる2つの統計を組み合わせた目安です。人口動態統計は日本における日本人の届出時の年齢、国勢調査は2025年10月1日現在の年齢であり、時点と年齢の数え方が一致しないため、おおよその水準を示す値としてご覧ください。
            </p>
            <p className={src}>出典：<a href={CENSUS2025_URL} {...ext}>総務省統計局「令和7年国勢調査」人口等基本集計【不詳補完値】第4-1表（e-Stat）</a>、<a href={CENSUS2020_URL} {...ext}>「令和2年国勢調査」同 第4-2表（e-Stat）</a>、<a href={VS2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」令和7年 保管統計表 婚姻 第1表（e-Stat）</a>（{CHECKED}確認）。2025年の未婚率は 未婚÷（総数−配偶関係「不詳」）で当サイトが計算し、2020年は第4-2表の構成比を転記しました。初婚した割合の目安は、夫－初婚の件数÷第4-1表「うち日本人」の男性未婚人口で当サイトが計算しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>初婚の夫に占める20代の割合（2025年）</h2>
          <div className={body}>
            <p>
              人口動態統計によると、2025年の初婚の夫は403,606人で、届出時の平均初婚年齢は30.8歳です。年齢別の人数を合計すると次のとおりです（当サイト計算）。
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>20〜24歳：43,822人（初婚の夫の10.9%）</li>
              <li>25〜29歳：178,875人（44.3%）</li>
              <li>20〜29歳の合計：222,697人（<strong>55.2%</strong>）</li>
              <li>初婚の夫を年齢の若い順に数えると、28歳までで47.2%、29歳までで55.6%に達します。中央に当たる年齢は29歳です。</li>
            </ul>
            <p>
              平均初婚年齢の30.8歳は、30代後半以降の初婚が平均を押し上げているためで、実際には初婚の夫の半数以上が20代で結婚しています。また、2025年に婚姻届を出した20代の夫229,511人のうち再婚は6,814人（3.0%）で、20代の男性の結婚のほとんどは夫が初婚の結婚です。
            </p>
            <p className={src}>出典：<a href={VS2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」令和7年 保管統計表 婚姻 第1表「婚姻件数，届出時の年齢（各歳）・夫－妻・初婚－再婚別」（e-Stat）</a>（{CHECKED}確認）。合計・割合・累積割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>年収別に見た20代男性の結婚経験</h2>
          <div className={body}>
            <p>
              総務省「令和4年就業構造基本調査」第40表は、有業者の人数を年齢・主な仕事からの年間収入・配偶関係（総数とうち未婚）別に公表しています。当サイトでは、20代男性について、年収の区分ごとに結婚したことがある人の割合を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>主な仕事からの年間収入</th><th className={th}>25〜29歳（有業者全体）</th><th className={th}>25〜29歳（正規の職員・従業員）</th><th className={th}>20〜24歳（有業者全体）</th></tr></thead>
                <tbody>
                  {byIncome.map((r) => (
                    <tr key={r.inc} className={tr}><td className={td}>{r.inc}</td><td className={td}>{r.all2529}</td><td className={td}>{r.reg2529}</td><td className={td}>{r.all2024}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              25〜29歳では、年収200〜299万円の区分で結婚経験がある人は15.4%、400〜499万円で33.2%、500〜599万円で42.0%です。正規の職員・従業員に限っても、ほぼ同じ傾向です。20〜24歳はどの年収の区分でも結婚経験がある人は12%台以下です。
            </p>
            <p>
              また、25〜29歳の未婚の有業男性のうち、年収400万円以上の人は31.7%、500万円以上の人は12.0%です（所得不詳を除いて当サイトが計算）。後述のとおり、結婚相談所の中には年収400万〜500万円以上を入会資格とするところがあり、20代後半の未婚男性の多くはこの基準に届いていないことになります。
            </p>
            <p>
              この表は2022年10月時点の年収と配偶関係を同時に集計したもので、年収が結婚の可否を決めることを示すものではありません。結婚した後に年収が上がった人も含まれます。配偶関係は「総数」と「うち未婚」の2区分のため、結婚経験がある割合には離別・死別の人も含まれます。年収別の結婚経験を全年齢で見る場合は<Link href="/knowledge/income-male-300/" className={linkCls}>年収300万円の男性と結婚</Link>をご覧ください。
            </p>
            <p className={src}>出典：<a href={SHUGYO_T40_URL} {...ext}>総務省統計局「令和4年就業構造基本調査」全国編 第40表（e-Stat）</a>（2022年10月1日現在、{CHECKED}確認）。男・教育総数。結婚経験がある割合＝（総数−うち未婚）÷総数、年収の区分は16区分を当サイトが6区分に合算しました。標本調査の推計値（百人単位）です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>20代の未婚男性の結婚意思と交際の状況</h2>
          <div className={body}>
            <p>
              国立社会保障・人口問題研究所「第17回出生動向基本調査」（2025年6月実施）の未婚男性の回答です。かっこ内は第16回（2021年）の値です。回答者数は2025年が20〜24歳575人、25〜29歳485人です。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>20〜24歳の未婚男性</th><th className={th}>25〜29歳の未婚男性</th></tr></thead>
                <tbody>
                  {attitude.map((r) => (
                    <tr key={r.item} className={tr}><td className={td}>{r.item}</td><td className={td}>{r.a24}</td><td className={td}>{r.a29}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              25〜29歳の未婚男性の75.7%は「いずれ結婚するつもり」と回答しています。2021年の83.1%からは下がり、「一生結婚するつもりはない」は16.1%から23.5%に増えました。恋人または婚約者がいる人は23.9%で、33.6%は交際相手がおらず交際を望んでいる状態です。結婚の意思があっても、相手が見つかっていない人が一定数いることが分かります。
            </p>
            <p>
              同じ調査で、18〜34歳の未婚男性のうち一年以内に結婚する意思がある人の割合を就業状況別に見ると、正規の職員は50.7%、パート・アルバイトは28.6%でした（年齢をまとめた値で、20代だけの集計ではありません）。
            </p>
            <p className={src}>出典：国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_PDF_URL} {...ext}>結果の概要</a>・<a href={IPSS_DATA_URL} {...ext}>グラフデータ</a> 図表1-2・1-4・2-1・2-2・2-3（{CHECKED}確認）。「一生結婚するつもりはない」は図表1-2の3区分の度数を当サイトが合計して計算しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>20代男性が入会できる結婚相談所の条件と1年総額</h2>
          <div className={body}>
            <p>
              当サイトが各社の公式サイトで、男性の年齢・年収の条件と、20代向けの割引を適用した料金を確認しました。1年総額は、1年間活動して成婚退会した場合の「初期費用＋月会費×12か月＋成婚料」で、お見合い料やオプションは含みません（金額はすべて税込）。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>男性の入会条件</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {agencies.map((r) => (
                    <tr key={r.plan} className={tr}><td className={td}><Link href={r.href} className={linkCls}>{r.name}</Link><br />{r.plan}</td><td className={td}>{r.cond}</td><td className={td}>{r.init}</td><td className={td}>{r.mon}</td><td className={td}>{r.succ}</td><td className={td}>{r.total}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>パートナーエージェントのU29プランは、登録料33,000円と初期費用（オンラインコース44,000円・コンシェルジュコース110,000円）の合計を初期費用としています。通常の初期費用・月会費からそれぞれ22,000円・2,200円の割引です。</li>
              <li>リングベルの20代割は、入会時点で20〜29歳の方の入会金を20,000円割り引くもので、月会費・成婚料は通常どおりです。男性の入会資格は年収500万円以上のため、20代では対象となる方が限られます。</li>
              <li>フィオーレの20代応援プランは、フィオーレコースの入会時初期費用が15%割引になるもので、ショートプランの会員活動権利期間は12か月です。成婚料はかかりません。</li>
              <li>IBJメンバーズは男性の対象が25歳からで、25〜29歳の年収基準は店舗のエリアにより450万円以上または400万円以上です（資産3,000万円以上の方は対象、男性のパート・アルバイトは対象外）。</li>
            </ul>
            <p>
              当サイトが料金を確認した<Link href="/knowledge/cost/" className={linkCls}>全国の22社の1年総額は中央値399,200円（125,400円〜807,400円）</Link>で、20代向けの割引を適用したフィオーレとリングベルはこれを下回ります。年収の条件がない相談所もあるため、ご自身の年収で入会できるかを先に確認すると、比較の手間を減らせます。
            </p>
            <p>
              IBJが公表している2026年9月時点の会員データでは、男性会員に占める20代は8.3%です。一方、IBJ結婚みらい研究所は、20代の結婚相談所の入会者が過去5年間で男性約3.4倍・女性約1.9倍に増えたと公表しています。
            </p>
            <p className={src}>出典：<a href={PA_U29_URL} {...ext}>パートナーエージェント「U29プラン」</a>、<a href={RB_20S_URL} {...ext}>リングベル「20代割について」</a>・<a href={RB_PRICE_URL} {...ext}>「料金プラン」</a>・<a href={RB_FAQ_URL} {...ext}>「よくある質問」</a>、<a href={FIORE_20S_URL} {...ext}>フィオーレ「20代応援プラン」</a>、<a href={IBJM_FAQ_URL} {...ext}>IBJメンバーズ「よくあるご質問」</a>・<a href={IBJM_PRICE_URL} {...ext}>「料金・費用」</a>、<a href={IBJ_DATA_URL} {...ext}>IBJ「数字でIBJチェック！」</a>、<a href={IBJ_LAB_286_URL} {...ext}>IBJ結婚みらい研究所（2026年4月9日）</a>（いずれも{CHECKED}確認）。1年総額は当サイトによる計算です。料金・条件は変更されることがあるため、申し込み前に公式サイトでご確認ください。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>20代男性の年収別の有配偶率</strong>：就業構造基本調査の第40表は配偶関係を「総数」と「うち未婚」の2区分で公表しているため、離別・死別を除いた有配偶率は計算していません。</li>
              <li><strong>相談所ごとの20代男性の成婚率</strong>：フィオーレは20代会員の成婚率60.1%（2025年退会の20代本会員293名中176名）を公表していますが、男女別の値は確認できませんでした。ほかの相談所の公式ページにも20代男性に限った成婚率の記載はありませんでした。</li>
              <li><strong>エン婚活エージェントの入会資格と料金</strong>：{CHECKED}に公式サイトが応答しなかったため、表に含めていません。</li>
              <li><strong>フィオーレの期間限定の告知</strong>：2026年12月29日〜2027年1月4日に無料相談を予約し、1月31日までに入会すると、フィオーレコースの入会時初期費用が20％オフになる「お年玉キャンペーン」が案内されています（ショート320,100円→256,080円）。20代応援プラン（15％オフ、ショート272,052円）との併用はできないと記載されているため、条件を満たす方はどちらを使うかを無料相談でご確認ください（<a href="https://www.total-marriage.com/news/news-1548/" {...ext}>公式のお知らせ</a>・2026年12月29日確認）。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/20s/" className={pill}>20代女性の婚活</Link>
            <Link href="/knowledge/30sai/" className={pill}>30歳の未婚率と婚活</Link>
            <Link href="/knowledge/income-male-300/" className={pill}>年収300万円の男性と結婚</Link>
            <Link href="/knowledge/income-male-400/" className={pill}>年収400万円の男性と結婚</Link>
            <Link href="/knowledge/kekkon-fuan-dansei/" className={pill}>結婚できる気がしない男性へ</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>結婚相談所の入会年齢</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/cheap/" className={pill}>安い結婚相談所を1年総額で比較</Link>
          </div>
        </section>

        <section className={section}>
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

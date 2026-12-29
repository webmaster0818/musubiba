import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「医療従事者 婚活」。職種の横並び比較と、医療職向けの割引・専門の相談所・イベントに絞る。
// 個別職種の詳細は /knowledge/ishi/・kangoshi/・kangoshi-dansei/・yakuzaishi/・rigaku-ryouhoushi/・shinkyuushi/ に任せる。
// 特記のないものは 2026-12-27 に当サイトが直接取得して確認。
//
// ■ 未婚率：総務省「令和４年就業構造基本調査」全国編 第25表（statInfId=000040077283、fileKind=0 の xlsx）
//   従業者規模「00_総数」・従業上の地位「0_総数」。未婚率＝「1_うち未婚」÷「0_総数」（当サイト計算、10歳階級は人数を合算してから計算）。mikon_by_occ.csv
//   医療の職業区分は「Ｂ12保健医療従事者」と内訳3つ（医師／看護師（准看護師を含む）／その他の保健医療従事者）、別の大分類に「Ｅ37保健医療サービス職業従事者」。
//   「その他」＝Ｂ122～Ｂ132，Ｂ141～Ｂ15a。区分の中身は日本標準職業分類（総務省 000661290.pdf）の122〜132・141〜159で確認。
// ■ 交替制・深夜業務：厚生労働省「令和7年労働安全衛生調査（実態調査）」個人調査 第00-05表（000040464243）・第00-06表（000040464244）
// ■ 夜勤形態：日本看護協会「2025年 病院看護実態調査 報告書」（/knowledge/kangoshi/ と同じ値。2026-12-10 確認）
// ■ 割引：Bridalチューリップ SpecialCourse.htm・BasicPlan.htm、エクセレンス青山 doctor.html・elitewoman.html・price.html、
//   ツヴァイ /price/（2026-12-22 確認分。12-27 は 403 で閲覧できず）、IBJの相談所ページ 28032・72872・69073（12-27 に再取得し 12-25 の値と一致）
//   24社の点検記録は off24.csv・off24b.csv。閲覧できなかったのは ツヴァイ(403)・スマリッジ(停止中)・naco-do(本文が描画されず)・エン婚活(503)。
// ■ 名古屋市143件・福岡市73件：IBJの相談所ページ（2026-12-25 取得、297プラン＋151プラン）。プラン名・説明文と「この相談所の特徴」欄を検索。
// ■ IBJ特集：multi/37（医師・5件）、multi/23（忙しい人・230件）
// ■ TMSイベントポータル：/keyword/highstatus（60ページ1,074件）・/keyword/koumuin（126件）・/keyword/heijitsu（341件）、重複を除き1,333件。exeo_events.csv

const CHECKED = "2026年12月27日";
const T25_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040077283";
const JSCO_URL = "https://www.soumu.go.jp/main_content/000661290.pdf";
const ANZEN5_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464243";
const ANZEN6_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040464244";
const JNA_URL = "https://www.nurse.or.jp/nursing/assets/102.pdf";
const TULIP_URL = "https://bridal-tulip.info/SpecialCourse.htm";
const TULIP_BASIC_URL = "https://bridal-tulip.info/BasicPlan.htm";
const EX_DOCTOR_URL = "https://www.excellence-aoyama.jp/doctor.html";
const EX_WOMAN_URL = "https://www.excellence-aoyama.jp/elitewoman.html";
const EX_PRICE_URL = "https://www.excellence-aoyama.jp/price.html";
const ZWEI_URL = "https://www.zwei.com/price/";
const IBJ = "https://www.ibjapan.com/area/";
const IBJ_DOCTOR_URL = "https://www.ibjapan.com/area/search/pickup/multi/37/";
const IBJ_BUSY_URL = "https://www.ibjapan.com/area/search/pickup/multi/23/";
const TMS_KEYWORD_URL = "https://www.exeo-japan.co.jp/keyword";
const TMS_HEIJITSU_URL = "https://www.exeo-japan.co.jp/keyword/heijitsu";

// 就業構造基本調査 第25表（2022年10月1日現在）。未婚率は当サイト計算
const mikon = [
  { job: "有業者全体", m30: "41.1%", m30n: "2,633,000人／6,405,700人", f30: "35.3%", f30n: "1,881,900人／5,328,100人", m40: "26.3%", f40: "20.5%" },
  { job: "保健医療従事者（計）", m30: "30.6%", m30n: "81,800人／267,200人", f30: "28.0%", f30n: "151,800人／541,500人", m40: "16.9%", f40: "17.3%" },
  { job: "　医師", m30: "30.0%", m30n: "15,200人／50,600人", f30: "24.2%", f30n: "5,600人／23,100人", m40: "5.3%", f40: "19.8%" },
  { job: "　看護師（准看護師を含む）", m30: "26.8%", m30n: "12,000人／44,800人", f30: "25.5%", f30n: "69,500人／272,100人", m40: "15.1%", f40: "15.7%" },
  { job: "　その他の保健医療従事者", m30: "31.8%", m30n: "54,600人／171,700人", f30: "31.1%", f30n: "76,700人／246,400人", m40: "20.9%", f40: "19.6%" },
  { job: "保健医療サービス職業従事者", m30: "40.3%", m30n: "2,500人／6,200人", f30: "35.7%", f30n: "25,300人／70,800人", m40: "33.3%", f40: "15.7%" },
];

const shokushu = [
  { job: "医師", href: "/knowledge/ishi/", table: "「医師」として単独で集計", page: "医師の年齢・勤務先の分布、時間外労働の上限" },
  { job: "看護師・准看護師", href: "/knowledge/kangoshi/", table: "「看護師（准看護師を含む）」として単独で集計", page: "男女比、夜勤の形、出会いの経路" },
  { job: "男性の看護師", href: "/knowledge/kangoshi-dansei/", table: "同上（男女別の値がある）", page: "年齢別の未婚率と人数の推移、年収の目安" },
  { job: "薬剤師", href: "/knowledge/yakuzaishi/", table: "「その他の保健医療従事者」に含まれ、単独の値はない", page: "勤務先・年齢の分布、年収の目安" },
  { job: "理学療法士・作業療法士", href: "/knowledge/rigaku-ryouhoushi/", table: "同上", page: "年齢構成、年収の目安" },
  { job: "はり師・きゅう師など", href: "/knowledge/shinkyuushi/", table: "同上", page: "開業の割合、男女比" },
];

// 割引・専用プラン（税込）。差額は当サイト計算
const plans = [
  { name: "Bridalチューリップ", plan: "白衣コンプラン", who: "看護師", detail: "月会費が2割引（Aプラン 7,550円→6,040円、Bプラン 12,950円→10,360円、42歳以上 11,250円→9,000円）。個別面談は土日祝日以外に限定", diff: "18,120〜31,080円", href: TULIP_URL },
  { name: "エクセレンス青山", plan: "ドクターコース", who: "男性の医師・歯科医師", detail: "入会金 110,000円→66,000円。月会費7,700円、お見合い料5,500円、成婚料220,000円。審査あり", diff: "44,000円", href: EX_DOCTOR_URL },
  { name: "エクセレンス青山", plan: "花形プラン", who: "女性（職業の例に医師・歯科医師・国家資格職）", detail: "入会金 110,000円→66,000円。月会費14,300円、成婚料220,000円。審査あり", diff: "44,000円", href: EX_WOMAN_URL },
  { name: "ツヴァイ", plan: "メディカルワーカー割", who: "医療に従事する女性", detail: "入会時の費用 107,800円（2026年12月22日確認）", diff: "適用前のプランを確認できず未計算", href: ZWEI_URL },
  { name: "ピュアレスト 名古屋（IBJ加盟）", plan: "医療従事者応援プラン", who: "医療従事者", detail: "初期費用 110,000円→77,000円、月会費 13,200円→11,000円、成婚料200,000円は同額", diff: "59,400円", href: `${IBJ}aichi/28032/` },
  { name: "婚活サロン 一期一結（IBJ加盟・名古屋市）", plan: "スタンダードプラン（医療従事者専用）", who: "医療従事者", detail: "初期費用 88,000円→55,000円。月会費11,000円、成婚料220,000円は同額", diff: "33,000円", href: `${IBJ}aichi/72872/` },
  { name: "アヴェニール 福島（IBJ加盟）", plan: "メディカルスタッフプラン", who: "医療・福祉施設のスタッフ", detail: "初期費用110,000円、月会費11,000円、成婚料220,000円、お見合い料0円。日時を合わせ、指定の場所で面談", diff: "条件のない通常プランの掲載がなく比較不可", href: `${IBJ}fukushima/69073/` },
];

// IBJの相談所ページの料金（税込）。1年総額＝入会時初期費用＋月会費×12＋成婚料（お見合い料は含めない）。ibj_medical_plans.csv
const senmon = [
  { name: "医師婚（東京都渋谷区）", kind: "医師特集に掲載", plan: "料金プラン", init: "181,500円", month: "16,500円", fee: "330,000円", omiai: "11,000円", total: "709,500円", href: `${IBJ}tokyo/40825/` },
  { name: "Mariage Prive（東京都中央区）", kind: "医師特集に掲載", plan: "ダイヤモンドコース", init: "352,000円", month: "22,000円", fee: "198,000円", omiai: "0円", total: "814,000円", href: `${IBJ}tokyo/07108/` },
  { name: "ドクターズコンシェル リンク大阪（大阪市）", kind: "医師特集に掲載", plan: "プラチナプラン", init: "30,000円", month: "15,000円", fee: "150,000円", omiai: "10,000円", total: "360,000円", href: `${IBJ}osaka/60217/` },
  { name: "東洋ブライダル（西宮市）", kind: "医師特集に掲載", plan: "お見合い料コース", init: "88,000円", month: "5,500円", fee: "330,000円", omiai: "11,000円", total: "484,000円", href: `${IBJ}hyogo/54744/` },
  { name: "結婚相談所グレイスマリー（広島市）", kind: "医師特集に掲載", plan: "スタンダードプラン", init: "165,000円", month: "13,200円", fee: "220,000円", omiai: "記載なし", total: "543,400円", href: `${IBJ}hiroshima/06103/` },
  { name: "ディクシー（福岡市）", kind: "「医療従事者に特化」と記載", plan: "基本プラン", init: "88,000円", month: "8,800円", fee: "330,000円", omiai: "5,500円・11,000円の2つを併記", total: "523,600円", href: `${IBJ}fukuoka/71023/` },
  { name: "婚活サロン 一期一結（名古屋市）", kind: "「主に医師、看護師、その他医療従事者を対象」と記載", plan: "スタンダードプラン（医療従事者専用）", init: "55,000円", month: "11,000円", fee: "220,000円", omiai: "0円（月会費に含む）", total: "407,000円", href: `${IBJ}aichi/72872/` },
];

const TITLE = "医療従事者の婚活｜30代の未婚率は男性30.6%・女性28.0%、医療職向け割引のある相談所と料金差";
const DESC =
  "医療従事者の30代の未婚率は男性30.6%・女性28.0%で、有業者全体を下回ります（令和4年就業構造基本調査から計算）。医師・看護師などの職種別比較と、医療職向けのプラン・割引がある結婚相談所6社の料金、勤務に合わせて確認したい条件を整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/knowledge/iryou-jujisha/" },
};

const faqs = [
  {
    q: "医療従事者は結婚しにくいのですか？",
    a: "未婚率の統計からは、そのような傾向は確認できません。令和4年就業構造基本調査から計算すると、保健医療従事者の30代の未婚率は男性30.6%、女性28.0%で、有業者全体（男性41.1%、女性35.3%）を下回っています。ただし、職業が結婚に影響していることを示す統計ではなく、雇用形態や年齢構成の違いも含まれます。",
  },
  {
    q: "医療従事者向けの割引がある結婚相談所はありますか？",
    a: "当サイトでは、Bridalチューリップ（看護師）、エクセレンス青山（医師・歯科医師など）、ツヴァイ（医療に従事する女性）と、IBJ加盟のピュアレスト 名古屋、婚活サロン 一期一結、アヴェニール 福島の計6社で、医療職を対象にしたプランや割引を確認しました。通常の料金との差を計算できた4社では、1年間で18,120円から59,400円です。対象の職種と条件は各社で異なります。",
  },
  {
    q: "夜勤や交替制の勤務でも結婚相談所で活動できますか？",
    a: "IBJは公式サイトで、平日の仕事終わりにもお見合いができること、日程の調整は婚活カウンセラーが行うこと、活動を一時的に休止できる休会制度があることを案内しています。一方、成立したお見合いのキャンセルは原則として控えるルールです。勤務表が確定する時期と、面談に対応できる曜日・時間帯を入会前にご確認ください。",
  },
  {
    q: "医療従事者限定の婚活パーティーはありますか？",
    a: "2026年12月27日にTMSイベントポータルの3つの特集（ハイステータス・公務員特集・平日休み）に掲載されていた1,333件を確認した範囲では、医療職を対象と明記した企画はありませんでした。ほかの運営会社や地域の企画は調べていないため、医療職限定のパーティーが存在しないという意味ではありません。",
  },
  {
    q: "薬剤師や理学療法士の未婚率はわかりますか？",
    a: "就業構造基本調査の第25表では、薬剤師や理学療法士は「その他の保健医療従事者」にまとめられており、職種ごとの値は確認できません。この区分の30代の未婚率は男性31.8%、女性31.1%です。歯科医師、保健師、助産師、臨床検査技師、歯科衛生士、栄養士なども含む値のため、個別の職種の目安としてはご注意ください。",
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
  headline: "医療従事者の婚活：職種別の未婚率の比較と、医療職向けの割引・専門の結婚相談所",
  description: DESC,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/iryou-jujisha/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "医療従事者の婚活", item: "https://mu-su-bi-ba.com/knowledge/iryou-jujisha/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const table = "w-full min-w-[720px] text-sm border border-[#E5DCCF]";
const tableWide = "w-full min-w-[960px] text-sm border border-[#E5DCCF]";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 min-w-[11rem]";
const tdText = "px-4 py-3 text-[#2C2C2C]/75 min-w-[16rem]";
const small = "block text-xs text-[#2C2C2C]/55";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeIryouJujisha() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "医療従事者の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          医療従事者の婚活：職種別の未婚率の比較と、医療職向けの割引・専門の結婚相談所
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（統計は公表資料、料金は各社の公式サイトとIBJの相談所ページで確認。別の日に確認した値には日付を記載。未婚率・差額・1年総額は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />医療従事者の未婚率は有業者全体より低く、医療職向けの割引は一部の相談所にあります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>未婚率</strong>：保健医療従事者の30代は<strong>男性30.6%・女性28.0%</strong>で、有業者全体（41.1%・35.3%）を下回ります（2022年）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>働き方</strong>：「医療，福祉」で働く人の<strong>36.4%が交替制</strong>、25.7%に深夜業務があります（労働者全体は22.4%・18.9%）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>割引</strong>：医療職向けのプランや割引を<strong>6社</strong>で確認しました。差額を計算できた4社では、1年間で<strong>18,120〜59,400円</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>割引の少なさ</strong>：IBJ加盟の名古屋市143件と福岡市73件のうち、医療従事者向けの割安なプランを掲載していたのは2件です。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>医療職の未婚率の比較（30代・40代、男女別）</h2>
          <div className={body}>
            <p>
              総務省「令和４年就業構造基本調査」の第25表は、職業別に有業者数と未婚の人数を公表しています。医療の職業は、保健医療従事者の内訳として「医師」「看護師（准看護師を含む）」「その他の保健医療従事者」の3区分があり、看護助手や歯科助手などは「保健医療サービス職業従事者」に分かれています。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職業（表の区分名）</th><th className={th}>30代男性</th><th className={th}>30代女性</th><th className={th}>40代男性</th><th className={th}>40代女性</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.job} className={tr}><td className={tdName}>{r.job}</td><td className={td}>{r.m30}<span className={small}>{r.m30n}</span></td><td className={td}>{r.f30}<span className={small}>{r.f30n}</span></td><td className={td}>{r.m40}</td><td className={td}>{r.f40}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>30代</strong>：3つの内訳はいずれも、男女とも有業者全体を下回ります。最も低いのは男性が看護師（26.8%）、女性が医師（24.2%）です。</li>
              <li><strong>医師は30代の前半と後半で差があります</strong>：30〜34歳の男性42.9%・女性35.7%に対し、35〜39歳は男性16.6%・女性10.5%です。40代の男性は5.3%まで下がります。</li>
              <li><strong>40代の女性</strong>：医師は19.8%で、有業女性全体の20.5%とほぼ同じ水準です。看護師は15.7%です。</li>
              <li><strong>保健医療サービス職業従事者</strong>：30代の未婚率は男性40.3%・女性35.7%で、有業者全体に近い値です。男性は30代の有業者が6,200人と少なく、参考値としてご覧ください。</li>
            </ul>
            <p>
              30代の未婚の保健医療従事者は、男性が81,800人、女性が151,800人で、女性は男性の約1.9倍です。看護師に限ると男性12,000人、女性69,500人で約5.8倍になります。同じ職種の中で相手を探す場合、女性は候補が少なくなりやすいといえます。
            </p>
            <p>
              この調査は標本調査で、人数は百人単位の推計値です。人数の少ない区分ほど誤差が大きくなるため、数ポイントの差は順位として扱わないようご注意ください。未婚は一度も結婚していない人を指し、離別・死別の方は含みません。また、職業によって正規雇用の割合などが異なるため、未婚率の差は職業の影響を示すものではありません。
            </p>
            <p className={src}>出典：<a href={T25_URL} {...ext}>総務省統計局「令和４年就業構造基本調査」全国編 第25表（e-Stat）</a>（2022年10月1日現在、{CHECKED}確認）。未婚率は「うち未婚」÷「総数」による当サイトの計算で、表の小さい数字は「未婚の人数／有業者数」です。2020年の国勢調査から計算した<Link href="/knowledge/heijitsu-yasumi/" className="underline">平日休みのページ</Link>などの値とは、調査と年が異なるため一致しません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>職種ごとに確認できる統計と詳しいページ</h2>
          <div className={body}>
            <p>
              「その他の保健医療従事者」には、歯科医師、獣医師、薬剤師、保健師、助産師、診療放射線技師、臨床検査技師、理学療法士、歯科衛生士、栄養士、はり師などが含まれます。これらの職種は、第25表では単独の未婚率を計算できません。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職種</th><th className={th}>第25表での扱い</th><th className={th}>職種別ページの内容</th></tr></thead>
                <tbody>
                  {shokushu.map((r) => (
                    <tr key={r.job} className={tr}><td className={tdName}><Link href={r.href} className={linkCls}>{r.job}</Link></td><td className={tdText}>{r.table}</td><td className={tdText}>{r.page}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>出典：上記の第25表の職業区分（Ｂ122〜Ｂ132、Ｂ141〜Ｂ15a）と、<a href={JSCO_URL} {...ext}>総務省「日本標準職業分類」説明及び内容例示</a>の小分類（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>交替制・深夜業務の割合と、婚活の日程への影響</h2>
          <div className={body}>
            <p>
              厚生労働省「令和7年労働安全衛生調査」の個人調査では、産業別・職種別に交替制と深夜業務の割合を確認できます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>交替制である</th><th className={th}>深夜業務がある</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={tdName}>労働者全体</td><td className={td}>22.4%</td><td className={td}>18.9%</td></tr>
                  <tr className={tr}><td className={tdName}>産業「医療，福祉」</td><td className={td}>36.4%</td><td className={td}>25.7%</td></tr>
                  <tr className={tr}><td className={tdName}>職種「介護サービス職業従事者及び保健医療サービス職業従事者」</td><td className={td}>56.1%</td><td className={td}>41.7%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              「医療，福祉」には介護施設や保育所、事務職の方も含まれます。一方で62.8%は交替制ではなく、医療職がすべて不規則な勤務というわけではありません。病院の看護職員に限ると、最も多くの職員に適用される夜勤の形は、66.0%の病院で「二交代制（夜勤1回あたり16時間以上）」です。夜勤の詳しい内容は<Link href="/knowledge/kangoshi/" className={linkCls}>看護師の出会いと婚活</Link>で紹介しています。
            </p>
            <p>
              交替制の場合、休日が週末に固定されず、翌月の勤務表が決まるまでお見合いの候補日を出しにくいことが考えられます。勤務先の種類によって事情が変わるため、職種名だけでなく、夜勤の有無と勤務表の確定時期をお相手や担当者に伝えておくと日程を調整しやすくなります。
            </p>
            <p className={src}>出典：厚生労働省「令和7年労働安全衛生調査（実態調査）」個人調査 <a href={ANZEN5_URL} {...ext}>第00-05表</a>・<a href={ANZEN6_URL} {...ext}>第00-06表（e-Stat）</a>（{CHECKED}確認）、<a href={JNA_URL} {...ext}>日本看護協会「2025年 病院看護実態調査 報告書」</a>（有効回答3,502病院、2026年12月10日確認）。日程への影響は当サイトの考察です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>医療職向けのプラン・割引がある結婚相談所</h2>
          <div className={body}>
            <p>
              当サイトで料金を比較している24社の公式サイトと、IBJ加盟相談所の一部のページを調べ、医療職を対象と明記したプランや割引を6社・7プランで確認しました。金額はすべて税込です。
            </p>
            <div className="overflow-x-auto">
              <table className={tableWide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>対象</th><th className={th}>内容</th><th className={th}>1年間の差額（通常の料金との比較）</th></tr></thead>
                <tbody>
                  {plans.map((r) => (
                    <tr key={r.name + r.plan} className={tr}><td className={tdName}><a href={r.href} {...ext}>{r.name}</a><span className={small}>{r.plan}</span></td><td className={tdName}>{r.who}</td><td className={tdText}>{r.detail}</td><td className={tdName}>{r.diff}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>対象の職種</strong>：「医療従事者」と広く示すプランと、看護師だけ、医師・歯科医師だけを対象とするプランがあります。薬剤師や技師の方は、対象に含まれるかをご確認ください。</li>
              <li><strong>割引の条件</strong>：白衣コンプランは、面談が土日祝日以外に限られる代わりに月会費が下がる仕組みです。平日に休みがある方に向く条件といえます。</li>
              <li><strong>期間</strong>：エクセレンス青山の2つのプランは登録する月が限定されており、予告なく終了する場合があると記載されています。</li>
              <li><strong>お相手が医療従事者の方</strong>：ピュアレスト 名古屋には、医療従事者との結婚を強く希望する方に向けた別のプランもあります。初期費用165,000円、月会費16,500円、成婚料300,000円で、同社の通常プランより1年総額で194,600円高くなります。</li>
            </ul>
            <p>
              24社のうち、当日に料金の案内を閲覧できた20社では、医療職向けの割引を確認できたのは2社（Bridalチューリップ、エクセレンス青山）です。ツヴァイは別の日の確認です。また、IBJ加盟の名古屋市143件・297プランと福岡市73件・151プランを2026年12月25日時点のページで調べたところ、医療従事者向けの割安なプランがあったのは名古屋市の2件でした。割引を前提に探すより、総額と対応時間で比べたうえで、割引があるかを確認する進め方が現実的です。
            </p>
            <p className={src}>出典：表内の各社のページのほか、<a href={TULIP_BASIC_URL} {...ext}>Bridalチューリップ「基本プラン」</a>、<a href={EX_PRICE_URL} {...ext}>エクセレンス青山「料金プラン」</a>（{CHECKED}確認）。差額は、入会時の費用の差＋月会費の差×12か月で当サイトが計算しました。エクセレンス青山はプライムコースの通常の初期費用110,000円との差です。IBJの相談所ページには、掲載している料金が最新ではない可能性があると記載されています。各社の詳細は<Link href="/review/bridal-tulip/" className="underline">Bridalチューリップ</Link>・<Link href="/review/excellence-aoyama/" className="underline">エクセレンス青山</Link>・<Link href="/review/zwei/" className="underline">ツヴァイ</Link>のページをご覧ください。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>医師・医療職を主な対象とする相談所の料金</h2>
          <div className={body}>
            <p>
              IBJは「医師におすすめの結婚相談所特集」で、在籍会員のうち医師の割合が高い相談所を選んで掲載しており、{CHECKED}時点の掲載は5件です。これに、医療職を主な対象と記載している福岡市と名古屋市の2件を加え、料金を並べました。
            </p>
            <div className="overflow-x-auto">
              <table className={tableWide}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>プラン</th><th className={th}>入会時</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>お見合い料（1回）</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {senmon.map((r) => (
                    <tr key={r.name} className={tr}><td className={tdName}><a href={r.href} {...ext}>{r.name}</a><span className={small}>{r.kind}</span></td><td className={td}>{r.plan}</td><td className={td}>{r.init}</td><td className={td}>{r.month}</td><td className={td}>{r.fee}</td><td className={td}>{r.omiai}</td><td className={td}>{r.total}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              1年総額は360,000円から814,000円です。当サイトが料金を確認した24社のうち、3項目を公表している22社の中央値は399,200円で、7件のうち6件がこれを上回ります。医師や医療職が多いことは、料金が割安であることを意味しません。お見合い料がかかる相談所では、10回で5万円から11万円ほどが別に必要です。
            </p>
            <p>
              医師以外の医療職の方や、医師との結婚を希望する方が入会できるかどうかは、相談所によって異なります。IBJ加盟の相談所は共通の会員検索システムを使うため、専門の相談所でなくても医療職の会員に申し込める場合があります。検索の条件は<Link href="/knowledge/ibj-profile/" className={linkCls}>IBJのプロフィールの項目</Link>で紹介しています。
            </p>
            <p className={src}>出典：<a href={IBJ_DOCTOR_URL} {...ext}>IBJ「医師におすすめの結婚相談所特集」</a>と表内の各相談所のページ（{CHECKED}確認・税込）。1年総額は入会時の費用＋月会費×12＋成婚料で、お見合い料を含みません。複数のプランがある東洋ブライダルとグレイスマリーは、年齢などの条件がないプランのうち総額が最も低いものを掲載しています。22社の料金は<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>をご覧ください。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>医療職を対象にした婚活パーティーの掲載状況</h2>
          <div className={body}>
            <p>
              婚活パーティーを全国で扱うTMSイベントポータルで、「ハイステータス」1,074件、「公務員特集」126件、「平日休み」341件の3つの特集を確認しました。重複を除いた<strong>1,333件</strong>（2026年12月27日〜2027年2月28日開催分）のうち、企画名に医療・医師・看護師・薬剤師・歯科などの語を含むものは<strong>0件</strong>でした。同サイトの特集キーワードの一覧にも、医療職の項目はありません。
            </p>
            <p>
              勤務に合わせて選ぶ場合は「平日休み」の特集が利用できます。341件はすべて月曜・火曜・木曜・金曜の開催で、金曜が168件と約半数です。早割を適用しない参加費の中央値は男性4,800円、女性1,500円で、早割が適用されると男性3,300円、女性0円です。医療職に限定した企画ではないため、お相手の勤務や休日は会話の中で確認する必要があります。
            </p>
            <p className={src}>出典：<a href={TMS_KEYWORD_URL} {...ext}>TMSイベントポータル「特集キーワード」</a>・<a href={TMS_HEIJITSU_URL} {...ext}>「平日休み」</a>など（{CHECKED}確認、件数・中央値は当サイトの集計）。掲載内容は随時変わります。同サイトの全企画や、ほかの運営会社の企画は集計していません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>勤務に合わせて確認したい相談所の条件</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>確認する条件</th><th className={th}>公式に確認できた案内</th><th className={th}>入会前に質問したいこと</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={tdName}>面談の時間帯</td><td className={tdText}>ピュアレスト 名古屋は、面談がすべてオンラインで、平日は23時まで対応と記載</td><td className={tdText}>夜勤明けや平日の日中に面談できるか</td></tr>
                  <tr className={tr}><td className={tdName}>お見合いの日程</td><td className={tdText}>IBJは、平日の仕事終わりにもお見合いができ、日程の調整はカウンセラーが行うと案内</td><td className={tdText}>勤務表が決まる前の申し込みをどう扱うか</td></tr>
                  <tr className={tr}><td className={tdName}>急な勤務への対応</td><td className={tdText}>IBJは医師向けの案内で、万が一の予定変更も代行するとする一方、成立したお見合いのキャンセルは原則として控えるルールと説明</td><td className={tdText}>当直や急患で変更する場合の連絡方法と費用</td></tr>
                  <tr className={tr}><td className={tdName}>活動の休止</td><td className={tdText}>IBJは「休会制度」があり、仕事の都合に合わせて一時的に休止できると案内</td><td className={tdText}>休会できる期間と、休会中の月会費</td></tr>
                  <tr className={tr}><td className={tdName}>資格の証明</td><td className={tdText}>エクセレンス青山のドクターコースは対象を医師・歯科医師と明記し、審査がある</td><td className={tdText}>割引の適用に必要な書類（免許証の写しなど）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              IBJの「忙しい人におすすめの結婚相談所特集」には、平日の夜間や土日祝日の連絡・面談に柔軟に対応できると回答した相談所が230件掲載されています。医療職の専門ではない相談所も含め、地域と時間帯で絞り込む際の手がかりになります。平日の営業時間と定休日は<Link href="/knowledge/heijitsu-yasumi/" className={linkCls}>平日休みの方の婚活</Link>で8社を比較しています。
            </p>
            <p className={src}>出典：<a href={IBJ_BUSY_URL} {...ext}>IBJ「忙しい人におすすめの結婚相談所特集」</a>、<a href={IBJ_DOCTOR_URL} {...ext}>同「医師におすすめの結婚相談所特集」</a>、<a href={`${IBJ}aichi/28032/`} {...ext}>ピュアレスト 名古屋の相談所ページ</a>、<a href={EX_DOCTOR_URL} {...ext}>エクセレンス青山「ドクターコース」</a>（{CHECKED}確認）。質問の項目は当サイトの整理です。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>薬剤師・歯科医師・技師などの職種別の未婚率</strong>：第25表では「その他の保健医療従事者」にまとめられています。</li>
              <li><strong>夜勤の有無別の未婚率</strong>：当サイトが確認した統計には、勤務の形と配偶関係を組み合わせた値はありませんでした。</li>
              <li><strong>4社の{CHECKED}時点の割引</strong>：ツヴァイ、エン婚活エージェント、naco-doは料金の案内を閲覧できず、スマリッジはサービスを停止していたため、確認できませんでした。スマリッジは12月29日に公式の料金案内を確認し、医療職を対象と明記した割引の記載は見当たりませんでした。ツヴァイは2026年12月22日に確認した内容を掲載しています。</li>
              <li><strong>ツヴァイのメディカルワーカー割の適用前の料金</strong>：割引後の金額のみを確認しており、差額は計算していません。</li>
              <li><strong>IBJ加盟相談所の全国の状況</strong>：プランを全件調べたのは名古屋市と福岡市です。ほかの地域にも医療職向けのプランがある可能性があります。</li>
              <li><strong>相談所に在籍する医療従事者の人数と成婚率</strong>：職種別の会員数と成婚率を、共通の基準で比較できる資料は確認できませんでした。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ishi/" className={pill}>医師との婚活</Link>
            <Link href="/knowledge/kangoshi/" className={pill}>看護師の出会いと婚活</Link>
            <Link href="/knowledge/kangoshi-dansei/" className={pill}>男性看護師の結婚</Link>
            <Link href="/knowledge/yakuzaishi/" className={pill}>薬剤師の婚活</Link>
            <Link href="/knowledge/rigaku-ryouhoushi/" className={pill}>理学療法士の婚活</Link>
            <Link href="/knowledge/shinkyuushi/" className={pill}>鍼灸師の結婚</Link>
            <Link href="/knowledge/heijitsu-yasumi/" className={pill}>平日休みの婚活</Link>
            <Link href="/knowledge/shika-ishi/" className={pill}>歯科医師の勤務先と職場の人数</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

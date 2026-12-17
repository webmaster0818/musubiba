import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値はすべて一次資料から転記・計算（2026-12-18 に当サイトが直接取得して確認）。
// ■ 夫婦の婚前同棲：Mogi, Raymo, Iwasawa, Yoda (2023) "Changing pathways to first marriage in Japan", Demographic Research 49(16)
//   https://www.demographic-research.org/volumes/vol49/16/49-16.pdf （436ページ Figure 1 の棒の数値を目視で転記）
//   出生動向基本調査 第14回（2010年）・第15回（2015年）の初婚どうしの夫婦の妻 10,979人。結婚年＝婚姻届を出した年。
//   区分：No cohabitation／Conventional（結婚生活を始める前の同棲）／Transitional（結婚生活の開始から届出までの同居）／Both
//   Table A-3（同棲期間の中央値）、Table A-4（届出時の平均年齢）
// ■ 届出までの期間：人口動態統計（確定数）2025年 上巻 婚姻 第9-16表（百分率・statInfId=000040503712）・第9-17表（累積百分率・statInfId=000040503713）
//   「1か月未満」＝第9-16表の値。「1年以上」＝100−第9-17表「11～12月」（12か月未満までの累積）。
//   複数年の値は各年の百分率の単純平均（婚姻件数での加重はしていない）。元の行は agg_rows.csv・agg_cohort.csv
// ■ 未婚者の同棲経験：第17回出生動向基本調査（2025年）図表2-7（2-7.csv）。「経験あり」＝（過去にあり＋現在している）÷総数（不詳を含む）
//   25～29歳 男性 (24+29)÷485=10.9%・女性 (41+43)÷534=15.7%、30～34歳 男性 (20+10)÷405=7.4%・女性 (35+17)÷343=15.2%、総数 男性 112÷1,676=6.7%・女性 175÷1,783=9.8%
//   2021年 25～29歳 男性 63÷579=10.9%・女性 71÷549=12.9%、30～34歳 男性 41÷452=9.1%・女性 60÷383=15.7%、総数 男性 131÷2,033=6.4%・女性 169÷2,053=8.2%
// ■ 同棲への考え方：同 図表12-1・12-2・12-3・12-4「男女が一緒に暮らすなら結婚すべきである」への賛成
// ■ 結婚相手の条件：同 図表3-3「重視する」＋「考慮する」の度数÷総数（女性1,388・男性1,259）
//   家事・育児 (950+368)・(444+672)、経済力 (541+712)・(87+613)、仕事への理解と協力 (748+520)・(504+585)
// ■ 内閣府男女共同参画局「令和3年度 人生100年時代における結婚・仕事・収入に関する調査」22ページ（20～39歳の既婚者。hyakunen_r03/10.pdf）
// ■ 婚姻届の様式：法務省 https://www.moj.go.jp/content/001295264.pdf （記載例。画像のため目視）
// ■ 相談所の規定：agencyRows の url 列。naco-do は JavaScript 描画のため headless で取得。「7社」は行数（行を変えたら本文の数も直す）
// ■ 確認できなかったこと：2016年以降に結婚した夫婦の同棲の有無、日本の夫婦について婚前同棲の有無で離婚率を比べた研究

const CHECKED = "2026年12月18日";
const MOGI_URL = "https://www.demographic-research.org/articles/volume/49/16";
const MOGI_PDF_URL = "https://www.demographic-research.org/volumes/vol49/16/49-16.pdf";
const T916_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503712";
const T917_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503713";
const IPSS_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const IPSS_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const GENDER_URL = "https://www.gender.go.jp/research/kenkyu/pdf/hyakunen_r03/10.pdf";
const MOJ_FORM_URL = "https://www.moj.go.jp/content/001295264.pdf";
const SUNMARIE_QA_URL = "https://www.sunmarie.co.jp/qa/";
const WEALSMA_FAQ_URL = "https://www.wealsma.com/faq/";

const TITLE = "同棲なしの結婚は約6割｜2010〜15年に結婚した初婚夫婦の割合と届出前の確認項目";
const DESCRIPTION =
  "同棲なしで結婚した夫婦の割合を、出生動向基本調査を用いた研究と人口動態統計で整理しました。2010〜15年に結婚した初婚夫婦では61%です。未婚者の同棲経験、結婚相談所7社の同棲の扱い、届出前に確認したい項目も掲載しています。";

// 左3列：Mogi ほか (2023) Figure 1。右2列：人口動態統計 第9-16表・第9-17表の各年の値の単純平均（当サイト計算）
const cohortRows = [
  { years: "1978〜1989年", none: "82%", before: "8%", trans: "10%", m1: "68.9%", y1: "4.2%" },
  { years: "1990〜1994年", none: "81%", before: "9%", trans: "10%", m1: "72.3%", y1: "4.5%" },
  { years: "1995〜1999年", none: "80%", before: "12%", trans: "9%", m1: "75.1%", y1: "4.7%" },
  { years: "2000〜2004年", none: "74%", before: "18%", trans: "8%", m1: "74.8%", y1: "5.8%" },
  { years: "2005〜2009年", none: "67%", before: "27%", trans: "6%", m1: "71.1%", y1: "8.2%" },
  { years: "2010〜2015年", none: "61%", before: "32%", trans: "7%", m1: "68.1%", y1: "10.2%" },
  { years: "2016〜2020年", none: "未確認", before: "未確認", trans: "未確認", m1: "61.9%", y1: "13.0%" },
  { years: "2021〜2025年", none: "未確認", before: "未確認", trans: "未確認", m1: "51.2%", y1: "21.3%" },
];

// 第17回・第16回 図表2-7
const experienceRows = [
  { group: "男性 25〜29歳", none: "88.7%", now: "6.0%", a: "10.9%", b: "10.9%", n: "485人" },
  { group: "男性 30〜34歳", none: "92.3%", now: "2.5%", a: "7.4%", b: "9.1%", n: "405人" },
  { group: "男性 18〜34歳", none: "92.9%", now: "3.5%", a: "6.7%", b: "6.4%", n: "1,676人" },
  { group: "女性 25〜29歳", none: "84.1%", now: "8.1%", a: "15.7%", b: "12.9%", n: "534人" },
  { group: "女性 30〜34歳", none: "84.8%", now: "5.0%", a: "15.2%", b: "15.7%", n: "343人" },
  { group: "女性 18〜34歳", none: "89.9%", now: "4.7%", a: "9.8%", b: "8.2%", n: "1,783人" },
];

// 各社公式の記載（2026-12-18 確認）
const agencyRows = [
  {
    name: "IBJ",
    note: "よくある質問で、「結婚の口約束、同居、同棲した場合（短期間や宿泊・宿泊を伴う旅行も含む）」は成婚料が発生すると回答",
    doc: "よくあるご質問",
    url: "https://www.ibjapan.com/faq/",
  },
  {
    name: "リングベル",
    note: "宿泊・婚前交渉・同棲などを「成婚」とみなすと規定（第4条1項⑥）",
    doc: "利用規約",
    url: "https://ringbell-marriage.com/terms",
  },
  {
    name: "ウェルスマ",
    note: "成婚の定義はIBJ共通とし、同棲などを「成婚」とみなすと回答",
    doc: "よくある質問",
    url: WEALSMA_FAQ_URL,
  },
  {
    name: "P!っと縁結び",
    note: "成婚料の支払時期を「ご婚約が決まった時点」とし、婚約には同居・同棲などの事実を含むと記載",
    doc: "お支払い時期について",
    url: "https://pi-enmusubi.pipjapan.co.jp/terms",
  },
  {
    name: "東京フォリパートナー",
    note: "同居、同棲や宿泊旅行などのいずれかに当たる場合に成婚とみなすと回答",
    doc: "よくある質問",
    url: "https://folli.jp/faq/",
  },
  {
    name: "ヒーローマリッジ",
    note: "成婚料の支払時期の説明で、成婚には婚前交渉・同居・同棲などの事実を含むと記載",
    doc: "特定商取引法に基づく表記",
    url: "https://heromarriage.jp/help-tradelaw/",
  },
  {
    name: "naco-do",
    note: "「成婚とみなされる行為（宿泊、同棲、婚前交渉）」を交際期間中に行うことを禁止行為と規定（第8条(12)）",
    doc: "利用規約",
    url: "https://naco-do.com/tos",
  },
];

// 確認項目。basis は公的調査・届出様式の値、ask は当サイトが整理した確認の例
const checkRows = [
  {
    item: "家計",
    basis: "結婚相手の経済力を重視・考慮する未婚者は女性90.3%・男性55.6%（出生動向基本調査）。「金銭感覚が近い」ことを現在の配偶者に求める既婚者は女性24.3%・男性15.6%（内閣府）",
    ask: "毎月の収入と支出／貯蓄と借入れの有無／生活費の分担方法／一人で決めてよい金額の目安",
  },
  {
    item: "家事・育児",
    basis: "家事・育児の能力や姿勢を重視・考慮する未婚者は女性95.0%・男性88.6%（出生動向基本調査）。既婚女性では「家事力・家事分担できる」が結婚前の24.4%から結婚後の36.8%に上昇（内閣府）",
    ask: "現在ご自身で行っている家事／負担に感じる家事／平日と休日の分担／外部サービスや家電の利用",
  },
  {
    item: "仕事と生活時間",
    basis: "自分の仕事への理解と協力を重視・考慮する未婚者は女性91.4%・男性86.5%（出生動向基本調査）",
    ask: "起床・就寝・帰宅の時刻／夜勤や休日出勤／転勤の可能性／一人で過ごしたい時間",
  },
  {
    item: "住まい",
    basis: "婚姻届の様式に、住所と「同居を始めたとき」の記入欄がある（法務省）",
    ask: "同居を始める日と届出日の順番／住む地域と家賃の上限／契約の名義／双方の実家との距離",
  },
  {
    item: "くつろぎ方・衛生感覚",
    basis: "現在の配偶者に「一緒にいて落ち着ける・気を遣わない」ことを求める既婚者は女性52.1%・男性38.4%（内閣府）",
    ask: "室温や音の好み／掃除と入浴の頻度／喫煙・飲酒／ペット／来客の可否",
  },
  {
    item: "親族との付き合い",
    basis: "「親兄弟・親族と上手く付き合う」ことを現在の配偶者に求める既婚者は女性9.0%・男性4.1%で、いずれも結婚前より高い（内閣府）",
    ask: "帰省の頻度／親との同居や介護についての考え／結婚の報告の順番",
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/dousei-nashi/" },
};

const faqs = [
  {
    q: "同棲なしで結婚する夫婦はどのくらいいますか？",
    a: "出生動向基本調査を用いた研究では、2010〜2015年に婚姻届を出した初婚どうしの夫婦の61%が、届出の前に同居をしていませんでした。1978〜1989年の82%からは下がっています。2016年以降に結婚した夫婦について、同じ方法で集計した割合は確認できませんでした。",
  },
  {
    q: "同棲せずに結婚すると離婚しやすいのですか？",
    a: "日本の夫婦について、結婚前の同棲の有無で離婚のしやすさを比べた研究は、当サイトでは確認できませんでした。そのため、離婚しやすいとも、しにくいともお伝えできません。届出前に家計・家事・住まいなどを話し合い、違いを確認しておくことをおすすめします。",
  },
  {
    q: "結婚相談所で出会った相手と、結婚前に同棲できますか？",
    a: "交際中の同棲は、成婚とみなす、または禁止すると定める相談所があります。当サイトが確認した7社はいずれも、同棲を成婚や婚約に当たる事実として扱っていました。婚約して成婚退会の手続きをした後、婚姻届を出す前に同居を始める進め方もあります。時期は担当者にご確認ください。",
  },
  {
    q: "婚姻届はいつ出す人が多いですか？",
    a: "2025年の人口動態統計では、結婚式または同居開始の早いほうから1か月未満に届け出た夫婦が47.2%で最も多く、1年以上たってから届け出た夫婦は24.8%でした。1995年はそれぞれ74.4%、4.5%で、同居を始めてから届け出るまでの期間は長くなっています。",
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
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/dousei-nashi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "同棲なしの結婚", item: "https://mu-su-bi-ba.com/knowledge/dousei-nashi/" },
  ],
};

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";
const sectionCls = "mb-12 w-full min-w-0";
const h2Cls = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeDouseiNashi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "同棲なしの結婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          同棲なしの結婚は約6割｜公的調査でみる夫婦の割合と、届出前に確認したいこと
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（同日に国立社会保障・人口問題研究所、e-Stat、内閣府男女共同参画局、法務省と結婚相談所各社の公式サイト、学術誌で確認。期間ごとの平均と割合の合算は当サイトの計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />同棲せずに結婚する夫婦は珍しくありません
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>夫婦の割合</strong>：2010〜2015年に結婚した初婚どうしの夫婦では、<strong>61%</strong>が婚姻届の前に同居をしていませんでした。同棲を経た夫婦は増える傾向にあり、現在の割合はこれより低い可能性があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>離婚との関係</strong>：同棲の有無で離婚のしやすさが変わるかどうかを、日本の夫婦で確かめた研究は、当サイトでは確認できませんでした。同棲をしないと離婚しやすい、と判断できる根拠は得られていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>結婚相談所の場合</strong>：当サイトが確認した{agencyRows.length}社はいずれも、同棲を成婚に当たる事実として扱っています。交際中は同棲をせず、婚約まで進むのが基本です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>届出前の確認</strong>：同棲をしない場合は、家計・家事・生活時間・住まいなど、暮らし始めてから分かる事柄を話し合いで確認しておくと安心です。</span></li>
          </ul>
        </div>

        <section className={sectionCls}>
          <h2 className={h2Cls}>同棲なしで結婚した夫婦の割合（結婚した年別）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国立社会保障・人口問題研究所の出生動向基本調査（2010年・2015年）を用いた研究では、初婚どうしの夫婦の妻10,979人について、現在の夫と結婚前に同居していたかどうかを集計しています。次の表は、その結果と、人口動態統計の「結婚生活に入ったときから婚姻届出までの期間」を、同じ年の区切りで並べたものです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left"><th className={th} rowSpan={2}>婚姻届を出した年</th><th className={th} colSpan={3}>初婚どうしの夫婦（研究論文）</th><th className={th} colSpan={2}>届出までの期間（人口動態統計・年平均）</th></tr>
                  <tr className="bg-[#FAF7F2] text-left"><th className={th}>同棲なし</th><th className={th}>結婚生活の前に同棲</th><th className={th}>届出までの間だけ同居</th><th className={th}>1か月未満</th><th className={th}>1年以上</th></tr>
                </thead>
                <tbody>
                  {cohortRows.map((r) => (
                    <tr key={r.years} className="border-t border-[#E5DCCF]"><td className={td}>{r.years}</td><td className={td}><strong>{r.none}</strong></td><td className={td}>{r.before}</td><td className={td}>{r.trans}</td><td className={td}>{r.m1}</td><td className={td}>{r.y1}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>同棲なしは82%から61%へ</strong>：減少したものの、2010〜2015年でも多数派です。</li>
              <li><strong>増えたのは「結婚生活の前の同棲」</strong>：8%から32%に増えました。2010〜2015年に結婚した夫婦のうち、この形の同棲だけを経た方の同棲期間は、中央値で30か月です。</li>
              <li><strong>届出までの期間は2016年以降も長期化</strong>：1か月未満の割合は2025年の1年間では47.2%で、1年以上は24.8%でした。1995年は74.4%と4.5%です。</li>
            </ul>
            <p>
              人口動態統計の期間は、婚姻届の「同居を始めたとき」の欄をもとにしています。この欄には結婚式と同居開始の早いほうを書くため、1か月未満の届出がすべて「同棲なし」に当たるわけではありません。同棲をしていた時期を含めずに書く方もいると考えられます。それでも、同居が先で届出が後になる夫婦が増えている流れは読み取れるため、最近結婚した夫婦では、同棲なしの割合が61%を下回っている可能性があります。
            </p>
            <p>
              なお、法務省が公開している婚姻届の記載例には、「結婚式をあげる日または同居を始める日に出すように」との注意書きがあります。届出と同時に暮らし始める進め方は、届出の様式でも想定されている形です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MOGI_URL} {...ext}>Mogi・Raymo・Iwasawa・Yoda「Changing pathways to first marriage in Japan」（Demographic Research 第49巻16号、2023年）</a>の<a href={MOGI_PDF_URL} {...ext}>Figure 1・Table A-3（PDF）</a>、厚生労働省「人口動態統計（確定数）」2025年 <a href={T916_URL} {...ext}>上巻 婚姻 第9-16表</a>・<a href={T917_URL} {...ext}>第9-17表（e-Stat）</a>、法務省<a href={MOJ_FORM_URL} {...ext}>婚姻届の記載例（PDF）</a>（いずれも{CHECKED}確認）。「結婚生活の前に同棲」は、届出までの間にも同居していた夫婦を含みます。論文の割合は四捨五入のため合計が100%にならない場合があります。人口動態統計は再婚を含み、年平均は各年の割合を当サイトが単純平均した値です。1年以上は、100%から12か月未満の累積を差し引いて計算しました。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>未婚者の同棲経験と、同棲についての考え方（2025年調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              2026年に公表された第17回出生動向基本調査（2025年）によると、25〜29歳の未婚者のうち同棲の経験がある方は、男性<strong>10.9%</strong>、女性<strong>15.7%</strong>でした。未婚の時点では、8割以上の方に同棲の経験がありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>未婚者</th><th className={th}>同棲経験なし</th><th className={th}>現在同棲している</th><th className={th}>経験あり（2025年）</th><th className={th}>経験あり（2021年）</th><th className={th}>2025年の集計数</th></tr></thead>
                <tbody>
                  {experienceRows.map((r) => (
                    <tr key={r.group} className="border-t border-[#E5DCCF]"><td className={td}>{r.group}</td><td className={td}><strong>{r.none}</strong></td><td className={td}>{r.now}</td><td className={td}>{r.a}</td><td className={td}>{r.b}</td><td className={td}>{r.n}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              夫婦の割合より低いのは、同棲した相手と結婚した方が、この集計の対象である「未婚者」から外れるためです。同棲から結婚に進んだ割合を示す数値ではありません。
            </p>
            <p>
              考え方については、「男女が一緒に暮らすなら結婚すべきである」に賛成した未婚者が、男性61.8%、女性52.3%でした。2015年の男性74.8%、女性70.5%からは下がりましたが、2021年（60.5%、47.5%）と比べるとやや上がっています。50歳未満の初婚どうしの夫婦の妻では55.6%です。賛否は分かれており、同棲をしたい気持ちと、結婚してから暮らし始めたい気持ちのどちらも、少数の考えとはいえません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_PDF_URL} {...ext}>結果の概要</a> 図表2-7・図表12-1〜12-4、<a href={IPSS_DATA_URL} {...ext}>同 グラフデータ（CSV）</a>（いずれも{CHECKED}確認）。「経験あり」は「過去に同棲経験あり」と「現在同棲している」の合計で、総数には不詳を含みます。考え方の対象は18〜34歳の未婚者です。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>同棲と離婚の関係について、確認できたこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              「同棲をしないと離婚しやすい」「同棲をすると離婚しやすい」という両方の説明が見られますが、日本の夫婦で両者を比べた研究を、当サイトでは確認できませんでした。前の節で紹介した研究も、調査の時点で結婚を続けている夫婦だけを対象としており、離婚した夫婦は含まれていません。そのため、離婚のしやすさの比較には使えません。
            </p>
            <p>
              同研究で分かるのは、結婚の時期の違いです。2010〜2015年に届け出た妻の平均年齢は、同棲なしが29.0歳、結婚生活の前に同棲した方が27.6歳でした。同棲の有無で夫婦の年齢なども異なるため、仮に離婚の割合に差が見つかっても、同棲だけが原因とは判断できません。
            </p>
            <p>
              同棲をするかどうかは、離婚への不安だけで決めるのではなく、お二人の住まいの事情や、確認したい事柄が話し合いで確かめられるかどうかをもとに判断することをおすすめします。同棲と結婚の法律上の違いは<Link href="/knowledge/dousei-kekkon-chigai/" className={linkCls}>同棲と結婚の違い</Link>のページで説明しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MOGI_PDF_URL} {...ext}>Mogi ほか（2023年）3.1節・Table A-4（PDF）</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>結婚相談所では、交際中の同棲が「成婚」の扱いになります</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相談所で出会った場合、お試しで同棲してから結婚を決めるという進め方は、規約上とりにくくなっています。公式サイトで同棲の扱いを確認できた{agencyRows.length}社の記載は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>同棲についての記載</th><th className={th}>確認したページ</th></tr></thead>
                <tbody>
                  {agencyRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={cell}>{r.note}</td><td className={td}><a href={r.url} {...ext}>{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              このため、交際中は別々に暮らしながら結婚の意思を固め、婚約と成婚退会の手続きを済ませた後に、新居や同居の時期を決める流れになります。退会してから届出までの間に同居を始めることもできますが、退会の時期と成婚料の支払時期は、先に担当者へご確認ください。
            </p>
            <p>
              また、現在ほかの方と同棲している場合は入会できないことがあります。<a href={SUNMARIE_QA_URL} {...ext}>サンマリエ</a>と<a href={WEALSMA_FAQ_URL} {...ext}>ウェルスマ</a>は、同棲関係を含む事実上の婚姻関係にないことを入会の条件に挙げています。各社の成婚料の金額と発生条件は<Link href="/knowledge/seikonryou-taikaigo/" className={linkCls}>成婚料と退会後の扱い</Link>、宿泊や婚前交渉の規定は<Link href="/knowledge/konzen-kosho/" className={linkCls}>結婚相談所の婚前交渉のルール</Link>で比較しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内および本文中の各公式ページ（いずれも{CHECKED}確認）。掲載順は優劣を示すものではありません。IBJの加盟相談所では、所属する相談所の規約もあわせてご確認ください。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>同棲しない場合に、届出前に確認したい6項目</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              公的調査で、未婚者が結婚相手に求める条件と、20〜39歳の既婚者が結婚後に相手へ求めている事柄を確認し、届出前に話し合う項目として整理しました。既婚女性では、「家事力・家事分担できる」を求める割合が結婚前より<strong>12.4ポイント</strong>高く、暮らし始めてから重みが増す項目といえます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>根拠とした調査・様式</th><th className={th}>話し合う内容の例</th></tr></thead>
                <tbody>
                  {checkRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top"><td className={td}><strong>{r.item}</strong></td><td className={cell}>{r.basis}</td><td className={cell}>{r.ask}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              家事の分担や生活時間は、「できる・できない」だけでなく、普段の一週間の予定を互いに書き出すと違いが見えやすくなります。結婚相談所で活動している方は、宿泊を伴わない範囲で、買い物や食事の支度を一緒にする日を設ける方法もあります。お相手の自宅を訪ねてよいかどうかは相談所によって異なるため、担当者にご確認ください。交際の段階ごとに話し合う内容は<Link href="/knowledge/shinken-kousai/" className={linkCls}>真剣交際の進め方</Link>、結婚の意思を伝える時期は<Link href="/knowledge/propose/" className={linkCls}>結婚相談所のプロポーズ</Link>のページをご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_DATA_URL} {...ext}>図表3-3（CSV）</a>（結婚の意思がある18〜34歳の未婚者。「重視する」と「考慮する」の合計）、内閣府男女共同参画局<a href={GENDER_URL} {...ext}>「人生100年時代における結婚・仕事・収入に関する調査」（令和3年度）</a>22ページ（事実婚を含む20〜39歳の既婚女性1,515人・既婚男性1,259人）、法務省<a href={MOJ_FORM_URL} {...ext}>婚姻届の記載例（PDF）</a>（いずれも{CHECKED}確認）。「話し合う内容の例」は当サイトがまとめたもので、調査の設問ではありません。</p>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>確認できなかった情報</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>2016年以降に結婚した夫婦について、同棲の有無を同じ方法で集計した割合（第17回出生動向基本調査の概要では、夫婦の婚前同棲は公表されていません）</li>
              <li>日本の夫婦について、結婚前の同棲の有無で離婚率を比べた研究</li>
              <li>結婚相談所で成婚した方のうち、届出の前に同居を始めた方の割合</li>
              <li>同棲をしなかった夫婦が、結婚後に困った事柄を調べた公的統計</li>
            </ul>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/dousei-kekkon-chigai/" className={pill}>同棲と結婚の違い</Link>
            <Link href="/knowledge/konzen-kosho/" className={pill}>結婚相談所の婚前交渉のルール</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className={pill}>成婚料と退会後の扱い</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間の平均</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className={pill}>仮交際で確認すること</Link>
            <Link href="/knowledge/shinken-kousai/" className={pill}>真剣交際の進め方</Link>
            <Link href="/knowledge/propose/" className={pill}>結婚相談所のプロポーズ</Link>
            <Link href="/knowledge/tomobataraki/" className={pill}>婚活と共働き</Link>
            <Link href="/knowledge/seikon-hadan/" className={pill}>成婚後の破談</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
          </div>
        </section>

        <section className={sectionCls}>
          <h2 className={h2Cls}>よくある質問</h2>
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

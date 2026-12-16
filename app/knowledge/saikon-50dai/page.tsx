import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文・制度はすべて一次情報から転記・計算（2026-12-16 確認）。
// ■ 50代の再婚件数（2025年）
// ・厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 第1表「婚姻件数，届出時の年齢（各歳）・夫－妻・初婚－再婚別」
//   e-Stat statInfId=000040503822（file-download?statInfId=000040503822&fileKind=1 で CSV・cp932）。50〜59歳の行をそのまま転記。
//   再婚の合計：夫 50〜54歳 9,513・55〜59歳 6,996・50代計 16,509、妻 8,645・5,783・14,428。
//   婚姻の合計（初婚＋再婚）：夫 13,670・8,873・22,543、妻 11,304・7,021・18,325。再婚の総数：夫 85,552、妻 75,378。
//   50代の婚姻に占める再婚＝16,509÷22,543=73.2%、14,428÷18,325=78.7%。再婚全体に占める50代＝16,509÷85,552=19.3%、14,428÷75,378=19.1%。
//   /knowledge/saikon-age/ の年齢階級別は「結婚生活に入ったときの年齢」（上巻 第9.7表）で、本ページの「届出時の年齢」とは件数が異なる。
// ■ 50代の離別・死別の人数（2025年）
// ・総務省統計局「令和7年国勢調査 人口等基本集計」不詳補完値 第4-1表（全国・国籍総数）e-Stat statInfId=000040506664（fileKind=0 で xlsx）。50〜59歳の各歳列を合算。
//   男性：離別 346,704＋358,912=705,616、死別 33,156＋50,251=83,407、計 789,023（50〜54歳 379,860・55〜59歳 409,163）
//   女性：離別 575,726＋561,531=1,137,257、死別 86,851＋142,961=229,812、計 1,367,069（50〜54歳 662,577・55〜59歳 704,492）
//   列の位置は、同じ表の30歳の未婚（男性403,064・女性310,796）が /knowledge/30sai/ の値と一致することで確認。
// ・1,000人あたりの再婚＝再婚件数÷（離別＋死別）×1,000（当サイト算出）。50代 男性20.9・女性10.6、50〜54歳 25.0・13.0、55〜59歳 17.1・8.2
// ■ 公表されている再婚率（2020年）
// ・国立社会保障・人口問題研究所「人口統計資料集（2026年版）」表6-10。夫 50〜54歳 20.50‰・55〜59歳 12.95‰、妻 9.59‰・5.12‰
//   分子は届出年に結婚生活に入ったもの（表6-5の注）、分母は不詳補完値の死・離別人口。
// ■ 再婚の意思：内閣府男女共同参画局「令和3年度 人生100年時代における結婚・仕事・収入に関する調査報告書」第2章。
//   離婚・死別経験がある独身者の「結婚意思あり」50代 女性11.0%・男性29.0%
// ■ 法律：e-Gov 法令API v2（law_data・asof=2026-12-16）で民法 739・750・762・767・791・798・809・877・887・890・900・903・1028・1030・1037・1042条、
//   厚生年金保険法 3・44・63・78の2・78の6条、国民年金法 7・40条の本文を確認。厚生年金保険法は2028年4月1日施行予定の条文（44・63条）も確認。
//   相続の割合の例は民法900条・1042条から当サイトが計算（例：配偶者の遺留分=1/2×1/2=1/4、子2人の遺留分=1/2×1/4=各1/8）。
// ■ 年金：日本年金機構・厚生労働省の各ページ（下の定数）
// ■ 結婚相談所：各社公式の「よくある質問」
// ・確認できなかったこと：50代で再婚して後悔した人の割合、年収別にみた50代の再婚率、再婚が年金分割に与える影響を明記した公式の文章

const ES = "https://www.e-stat.go.jp/stat-search/files?stat_infid=";
const KONIN_URL = `${ES}000040503822`;
const CENSUS_URL = `${ES}000040506664`;
const IPSS_URL = "https://www.ipss.go.jp/syoushika/tohkei/Popular/Popular2026.asp?chap=6";
const GENDER_URL = "https://www.gender.go.jp/research/kenkyu/hyakunen_r03.html";
const MINPO_URL = "https://laws.e-gov.go.jp/law/129AC0000000089";
const KOUSEI_URL = "https://laws.e-gov.go.jp/law/329AC0000000115";
const MOJ_HOME_URL = "https://www.moj.go.jp/MINJI/minji07_00028.html";
const IZOKU_URL = "https://www.nenkin.go.jp/service/jukyu/tetsuduki/izoku/jukyu/20140421-19.html";
const BUNKATSU_URL = "https://www.nenkin.go.jp/service/jukyu/seido/kyotsu/rikon/20140421-04.html";
const GOUI_URL = "https://www.nenkin.go.jp/service/jukyu/seido/kyotsu/rikon/20140421-02.html";
const SANGO_URL = "https://www.nenkin.go.jp/service/kokunen/kanyu/20150119.html";
const KAKYU_URL = "https://www.nenkin.go.jp/service/jukyu/seido/roureinenkin/kakyu-hurikae/20150401.html";
const MHLW_IZOKU_URL = "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000147284_00020.html";
const MHLW_KAISEI_URL = "https://www.mhlw.go.jp/content/12500000/001496971.pdf";

const CHECKED = "2026年12月16日";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 人口動態統計 婚姻 第1表（2025年・届出時の年齢）
const byAge = [
  { age: 50, hF: 1123, hR: 2025, wF: 712, wR: 1819 },
  { age: 51, hF: 1002, hR: 1972, wF: 589, wR: 1804 },
  { age: 52, hF: 826, hR: 1929, wF: 509, wR: 1875 },
  { age: 53, hF: 655, hR: 1825, wF: 441, wR: 1606 },
  { age: 54, hF: 551, hR: 1762, wF: 408, wR: 1541 },
  { age: 55, hF: 493, hR: 1624, wF: 325, wR: 1384 },
  { age: 56, hF: 429, hR: 1555, wF: 280, wR: 1367 },
  { age: 57, hF: 350, hR: 1438, wF: 240, wR: 1166 },
  { age: 58, hF: 334, hR: 1226, wF: 209, wR: 1027 },
  { age: 59, hF: 271, hR: 1153, wF: 184, wR: 839 },
];

const fmt = (n: number) => n.toLocaleString("ja-JP");
const share = (r: number, f: number) => ((r / (r + f)) * 100).toFixed(1);
const sum = (k: "hF" | "hR" | "wF" | "wR") => byAge.reduce((a, r) => a + r[k], 0);

// 国勢調査（2025年・不詳補完値）の離別・死別と、人口動態統計の再婚件数
const base = [
  { label: "男性 50〜54歳", div: 346704, wid: 33156, re: 9513, ipss: "20.5" },
  { label: "男性 55〜59歳", div: 358912, wid: 50251, re: 6996, ipss: "13.0" },
  { label: "男性 50代計", div: 705616, wid: 83407, re: 16509, ipss: "―" },
  { label: "女性 50〜54歳", div: 575726, wid: 86851, re: 8645, ipss: "9.6" },
  { label: "女性 55〜59歳", div: 561531, wid: 142961, re: 5783, ipss: "5.1" },
  { label: "女性 50代計", div: 1137257, wid: 229812, re: 14428, ipss: "―" },
];
const per1000 = (re: number, pop: number) => ((re / pop) * 1000).toFixed(1);

// 民法900条・1042条から当サイトが計算
const inherit = [
  { c: "再婚していない（前婚の子が2人）", s: "子 各2分の1", r: "子 各4分の1" },
  { c: "再婚した（前婚の子が2人・相手の子とは養子縁組なし）", s: "配偶者 2分の1、子 各4分の1", r: "配偶者 4分の1、子 各8分の1" },
  { c: "再婚し、相手の子1人と養子縁組した（前婚の子が2人）", s: "配偶者 2分の1、子3人（養子を含む）各6分の1", r: "配偶者 4分の1、子 各12分の1" },
  { c: "再婚した（子も父母・祖父母もなく、兄弟姉妹がいる）", s: "配偶者 4分の3、兄弟姉妹 合わせて4分の1", r: "兄弟姉妹にはない（配偶者にはある）" },
];

const agencies = [
  { slug: "partner-agent", name: "パートナーエージェント", re: "「再婚の方もご入会できます」と記載", cond: "20歳以上の独身の方（独身証明書が必要）。男性は安定した収入がある方。審査あり", url: "https://www.p-a.jp/visitor/questions/" },
  { slug: "onet", name: "オーネット", re: "「再婚の方もご入会いただけます」と記載", cond: "20歳以上の独身の方（独身証明書の提出が必要）。男性は定職に就いている方。審査あり", url: "https://onet.co.jp/service/qa/" },
  { slug: "naco-do", name: "naco-do", re: "「再婚の方もご入会できます」と記載", cond: "20歳以上の独身の方で、必要書類を提出できる方。男性は定職に就いている方", url: "https://naco-do.com/question/" },
  { slug: "musbell", name: "ムスベル", re: "再婚を希望する方、お子さまがいる方が活動していると記載", cond: "20歳以上で現在独身なら年齢に限らず入会可。独身証明書が必要で、離婚が成立していない方は入会不可", url: "https://www.musbell.co.jp/faq/" },
  { slug: "folli-partner", name: "東京フォリパートナー", re: "婚歴のある方も多く活動していると記載", cond: "20歳以上。年齢の上限はないと明記。独身証明書（3か月以内の原本）が必要", url: "https://folli.jp/faq/" },
  { slug: "wellsma", name: "ウェルスマ", re: "離婚歴があり再婚を目指す会員も多く在籍していると記載", cond: "満20歳以上65歳未満の独身の方。男性は定職に就いている方", url: "https://www.wealsma.com/faq/" },
];

export const metadata: Metadata = {
  title: "50代の再婚で後悔しないために｜届出前に確認したい相続・年金・住まいと、50代の再婚件数【2025年】",
  description:
    "2025年に50代で再婚した人は夫16,509人・妻14,428人でした。配偶者の相続分、前婚の子への影響、遺族年金の失権、加給年金、自宅に住み続ける権利、姓など、50代の再婚で婚姻届を出す前に確認したい点を、民法の条文と日本年金機構の案内にもとづいて整理しています。",
  alternates: { canonical: "/knowledge/saikon-50dai/" },
};

const faqs = [
  {
    q: "50代で再婚して後悔した人の割合は分かりますか？",
    a: "50代で再婚した人のうち後悔した人の割合を示す公的統計は、2026年12月16日時点で当サイトでは確認できませんでした。そのため本ページでは割合や体験談を掲載せず、婚姻届を出すことで法律・年金の扱いが変わる点を、届出前の確認点として整理しています。",
  },
  {
    q: "50代で再婚できる確率はどのくらいですか？",
    a: "2025年の50代の再婚件数を、同年の国勢調査の50代の離別・死別の人数で割ると、男性は1,000人あたり約21人（約48人に1人）、女性は約11人（約95人に1人）です（当サイト算出の目安）。1年間に再婚した人の割合であり、再婚を希望していない人も分母に含むため、婚活をした場合に再婚できる確率を示すものではありません。",
  },
  {
    q: "50代の男性は、年収がどのくらいあれば再婚できますか？",
    a: "年収別にみた50代の再婚率を示す公的統計は、当サイトでは確認できませんでした。結婚相談所の入会条件では、パートナーエージェントが男性に「安定した収入」、オーネットとnaco-doが男性に「定職」を求めています（2026年12月16日公式確認）。年収の基準額を設けている相談所もあるため、入会前にご確認ください。",
  },
  {
    q: "再婚相手の子どもにも、自分の財産の相続権がありますか？",
    a: "養子縁組をしていない場合、再婚相手の子は法定相続人になりません。民法第887条で相続人とされるのは「被相続人の子」で、配偶者の子は婚姻だけでは自分の子にならないためです。養子縁組をすると、縁組の日から嫡出子の身分を取得し（民法第809条）、実の子と同じ割合で相続人になります。",
  },
  {
    q: "婚姻届を出さずに事実婚にすれば、相続や年金の問題は起きませんか？",
    a: "確認点が変わるだけで、なくなるわけではありません。婚姻は届出によって効力を生じるため（民法第739条）、事実婚の相手は法定相続人になりません。一方、厚生年金保険法は事実婚の相手も「配偶者」に含めており（第3条第2項）、遺族厚生年金は事実婚でも受給権が消滅します（第63条）。",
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
  headline: "50代の再婚で後悔しないために｜届出前に確認したい相続・年金・住まいと、50代の再婚件数",
  description: "50代の再婚件数と離別・死別の人数、婚姻届を出す前に確認したい相続・住まい・年金・姓のルールを、統計と条文にもとづいて整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/saikon-50dai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "50代の再婚", item: "https://mu-su-bi-ba.com/knowledge/saikon-50dai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const lnk = "text-[#A08447] underline";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeSaikon50dai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "50代の再婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          50代の再婚で後悔しないために｜届出前に確認したい相続・年金・住まいと、50代の再婚件数
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（統計・条文・年金制度・相談所の入会条件は同日に公式資料で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />50代の再婚では、相続・住まい・年金・姓の4点を婚姻届の前に確認することが大切です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>相続</strong>：前婚の子がいる方が再婚すると、<strong>配偶者の法定相続分は2分の1</strong>になり、子の取り分は再婚前の半分になります。相手の子は、養子縁組をしない限り相続人になりません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>住まい</strong>：自宅の所有者が亡くなった後も配偶者が住み続けるための<strong>配偶者居住権は、自動的には発生しません</strong>。遺言や遺産分割で取得します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>年金</strong>：受け取っている<strong>遺族年金は、再婚（事実婚を含む）で受給権がなくなります</strong>。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>姓</strong>：夫婦のどちらかの姓を選びます。親の姓が変わっても、子の姓は自動的には変わりません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年に50代で再婚した人は<strong>夫{fmt(sum("hR"))}人・妻{fmt(sum("wR"))}人</strong>でした。後悔した人の割合を示す公的統計は確認できなかったため、本ページでは掲載していません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>50代で再婚した人の数（2025年・各歳）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            厚生労働省の人口動態統計（確定数）から、婚姻届を出したときの年齢が50〜59歳の再婚の件数を抜き出しました。「再婚の割合」は、その年齢の婚姻（初婚と再婚の合計）に占める再婚の割合で、当サイトが計算しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>届出時の年齢</th><th className={th}>夫の再婚</th><th className={th}>再婚の割合（夫）</th><th className={th}>妻の再婚</th><th className={th}>再婚の割合（妻）</th></tr></thead>
              <tbody>
                {byAge.map((r) => (
                  <tr key={r.age} className="border-t border-[#E5DCCF]">
                    <td className={td}>{r.age}歳</td><td className={td}>{fmt(r.hR)}人</td><td className={td}>{share(r.hR, r.hF)}%</td><td className={td}>{fmt(r.wR)}人</td><td className={td}>{share(r.wR, r.wF)}%</td>
                  </tr>
                ))}
                <tr className="border-t border-[#E5DCCF] bg-[#FAF7F2]">
                  <td className={`${td} font-medium`}>50代計</td><td className={`${td} font-medium`}>{fmt(sum("hR"))}人</td><td className={`${td} font-medium`}>{share(sum("hR"), sum("hF"))}%</td><td className={`${td} font-medium`}>{fmt(sum("wR"))}人</td><td className={`${td} font-medium`}>{share(sum("wR"), sum("wF"))}%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            50代で結婚した人のうち、夫の約7割、妻の約8割が再婚です。また、2025年に再婚した夫の19.3%、妻の19.1%が50代でした（当サイト算出）。ほかの年代との比較や前婚の解消から再婚までの期間は、<Link href="/knowledge/saikon-age/" className={lnk}>再婚の平均年齢</Link>のページで整理しています。同ページの年齢別の表は「結婚生活に入ったときの年齢」で集計しているため、本ページの件数とは一致しません。
          </p>
          <p className="text-xs text-[#2C2C2C]/55">出典：厚生労働省「人口動態統計（確定数）」保管統計表 婚姻 <a href={KONIN_URL} {...ext}>第1表「婚姻件数，届出時の年齢（各歳）・夫－妻・初婚－再婚別」</a>（令和7年、e-Stat。{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>50代の離別・死別の人数からみた再婚の割合</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            2025年の国勢調査で離別・死別と集計された50代の人数と、同じ年の再婚件数を比べました。「1,000人あたりの再婚」は、2つの統計を組み合わせた当サイトの計算値です。右端には、国立社会保障・人口問題研究所が公表している2020年の再婚率を参考として並べています。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>性別・年齢</th><th className={th}>離別</th><th className={th}>死別</th><th className={th}>再婚件数</th><th className={th}>1,000人あたりの再婚（目安）</th><th className={th}>公表の再婚率（2020年・1,000人あたり）</th></tr></thead>
              <tbody>
                {base.map((r) => {
                  const total = r.label.endsWith("計");
                  const c = total ? `${td} font-medium` : td;
                  return (
                    <tr key={r.label} className={`border-t border-[#E5DCCF]${total ? " bg-[#FAF7F2]" : ""}`}>
                      <td className={c}>{r.label}</td><td className={c}>{fmt(r.div)}人</td><td className={c}>{fmt(r.wid)}人</td><td className={c}>{fmt(r.re)}人</td><td className={c}>{per1000(r.re, r.div + r.wid)}人</td><td className={c}>{r.ipss === "―" ? "―" : `${r.ipss}人`}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>50代の離別・死別の人のうち、1年間に再婚した人は<strong>男性で約48人に1人、女性で約95人に1人</strong>という計算になります。分母には再婚を希望していない人も含まれるため、婚活をした場合の成功率ではありません。</p>
            <p>再婚を希望する割合にも男女差があります。内閣府の令和3年度の調査では、離婚・死別の経験がある50代の独身者のうち、今後の結婚意思がある人は<strong>男性29.0%・女性11.0%</strong>でした。未婚の方を含む50代の独身の割合は<Link href="/knowledge/50s/" className={lnk}>50代の婚活の現状</Link>をご覧ください。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：総務省統計局「令和7年国勢調査 人口等基本集計」不詳補完値 <a href={CENSUS_URL} {...ext}>第4-1表</a>（全国・国籍総数、e-Stat）、人口動態統計（上の表と同じ）、国立社会保障・人口問題研究所<a href={IPSS_URL} {...ext}>「人口統計資料集（2026年版）」</a>表6-10、内閣府男女共同参画局<a href={GENDER_URL} {...ext}>「令和3年度 人生100年時代における結婚・仕事・収入に関する調査報告書」</a>第2章（いずれも{CHECKED}確認）。公表の再婚率は、届出をした年に結婚生活に入った再婚だけを対象としており、届出のあった再婚をすべて数えた当サイトの目安とは計算方法が異なります。</p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>相続：前婚の子と新しい配偶者の取り分</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            婚姻届を出すと、配偶者は常に相続人になります（民法第890条）。遺言がない場合の目安になる法定相続分と、遺言があっても一定の相続人に保障される遺留分が、再婚でどのように変わるかを例で示します。財産を残す本人が亡くなった場合の割合です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>本人の状況</th><th className={th}>法定相続分（民法第900条）</th><th className={th}>遺留分（民法第1042条）</th></tr></thead>
              <tbody>
                {inherit.map((r) => (
                  <tr key={r.c} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.c}</td><td className={td}>{r.s}</td><td className={td}>{r.r}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>前婚の子の相続権は、離婚や再婚ではなくなりません。</strong>離れて暮らしている子も「被相続人の子」として相続人になります（民法第887条）。相手にも前婚の子がいるかどうかを、お互いに伝えておくことをおすすめします。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>自分から配偶者に渡った財産は、その後、自分の子には相続されません。</strong>配偶者が亡くなったときの相続人は配偶者の子や親族などで、養子縁組をしていない自分の子は含まれないためです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>相手の子に財産を残したい場合は、養子縁組か遺言が必要です。</strong>養子縁組をすると養子も相続人に加わり、前婚の子1人あたりの割合は下がります。縁組の手続きは<Link href="/knowledge/saikon/" className={lnk}>離婚後の再婚</Link>のページで紹介しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>遺言を書く場合は、遺留分を踏まえて内容を決めます。</strong>配偶者と子には遺留分があり、兄弟姉妹にはありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>婚姻前からの財産は、それぞれの個人の財産です</strong>（民法第762条）。どちらのものか分からない財産は共有と推定されるため、婚姻時点の預貯金や不動産を一覧にしておくと、後の確認に役立ちます。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MINPO_URL} {...ext}>民法（e-Gov法令検索）</a>第762条・第809条・第887条・第890条・第900条・第1042条（{CHECKED}確認）。表の割合は条文から当サイトが計算しました。</p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>住まい：自宅の所有者が亡くなった後も住み続けられるか</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>どちらかが所有する家に同居する場合は、所有者が先に亡くなったときの住まいを決めておく必要があります。前婚の子と配偶者が共同で相続すると、自宅を分ける話し合いが必要になるためです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>制度</th><th className={th}>内容</th><th className={th}>確認点</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>配偶者居住権（民法第1028条・第1030条）</td><td className={td}>亡くなった方が所有していた自宅に、配偶者が無償で住み続けられる権利。期間は原則として終身</td><td className={td}>遺産分割または遺言による遺贈などで取得する。<strong>自宅が子や親など配偶者以外の人との共有になっている場合は取得できない</strong></td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>配偶者短期居住権（民法第1037条）</td><td className={td}>相続開始のときに無償で住んでいた配偶者が、少なくとも6か月間は無償で住み続けられる権利</td><td className={td}>一時的な保護であり、長く住み続ける権利ではない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>居住用不動産の贈与等の特例（民法第903条第4項）</td><td className={td}>配偶者に贈与・遺贈した自宅を、原則として相続分の先渡しとして扱わない</td><td className={td}><strong>婚姻期間が20年以上の夫婦が対象</strong>。50歳で再婚した場合、対象になるのは70歳以降</td></tr>
                </tbody>
              </table>
            </div>
            <p>配偶者居住権を第三者に主張するには登記が必要です。自宅を前婚の子に残したい場合も、配偶者が住む期間をどうするかを、遺言の内容とあわせて検討することをおすすめします。</p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MINPO_URL} {...ext}>民法（e-Gov法令検索）</a>、<a href={MOJ_HOME_URL} {...ext}>法務省「残された配偶者の居住権を保護するための方策が新設されます。」</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>年金：再婚で変わるもの・変わらないもの</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年金の種類</th><th className={th}>再婚したときの扱い</th><th className={th}>50代の方の確認点</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>遺族年金（受給中の方）</td><td className={td}><strong>受給権がなくなる</strong>。事実婚（内縁関係）も同じ（厚生年金保険法第63条ほか）</td><td className={td}>遺族厚生年金は10日以内、遺族基礎年金は14日以内に失権届を提出。再婚後の家計を、遺族年金のない金額で試算しておく</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>離婚時の年金分割</td><td className={td}>分割後の記録にもとづいて、それぞれの老齢厚生年金が計算される。<strong>再婚を理由に記録を元に戻すという規定や案内は確認できなかった</strong></td><td className={td}>請求期限は、原則として離婚の翌日から5年以内（2026年4月1日より前の離婚は2年以内）。未請求の場合は期限を確認する</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>国民年金の第3号被保険者</td><td className={td}>厚生年金に加入する配偶者に扶養される、20歳以上60歳未満の方が対象</td><td className={td}><strong>相手が65歳になり老齢基礎年金の受給権を満たすと、対象から外れる</strong>。その後は60歳になるまで、自分で国民年金保険料を納める</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>加給年金（配偶者の加算）</td><td className={td}>厚生年金の加入期間が20年以上ある方が65歳になった時点などで、生計を維持している65歳未満の配偶者がいる場合に加算。年423,700円（2026年度。昭和18年4月2日以後生まれの方の特別加算を含む）</td><td className={td}>条文は年金の受給権を得た「当時」の配偶者を対象としているため、<strong>65歳より前の婚姻か後の婚姻かで扱いが変わる場合がある</strong>。配偶者に加入期間20年以上の老齢厚生年金を受け取る権利がある間などは支給停止</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <h3 className="font-medium text-[#2C2C2C]">2028年4月に予定されている見直し</h3>
            <ul className="space-y-2.5">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>遺族厚生年金</strong>：18歳年度末までの子がいない60歳未満の男性が、新たに原則5年間の有期給付の対象になります。すでに受給している方と、2028年度に40歳以上になる女性は、見直しの影響を受けません。施行後の条文でも、婚姻は受給権が消滅する事由です。</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>配偶者の加給年金</strong>：これから受け取り始める方の額が、年408,100円から367,200円に見直されます（いずれも2024年度の価格）。すでに受給している方の額は維持されます。</span></li>
            </ul>
            <p>死別後に再婚する方の届出は、<Link href="/knowledge/shibetsu-saikon/" className={lnk}>死別後の再婚で確認したい手続き</Link>のページで詳しく紹介しています。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：日本年金機構<a href={IZOKU_URL} {...ext}>「遺族年金を受けている方が結婚や養子縁組などをしたとき」</a>・<a href={BUNKATSU_URL} {...ext}>「離婚時の年金分割」</a>・<a href={GOUI_URL} {...ext}>「合意分割制度」</a>・<a href={SANGO_URL} {...ext}>「第3号被保険者の配偶者が65歳になったときの手続き」</a>・<a href={KAKYU_URL} {...ext}>「加給年金額と振替加算」</a>、厚生労働省<a href={MHLW_IZOKU_URL} {...ext}>「遺族厚生年金の見直しについて」</a>・<a href={MHLW_KAISEI_URL} {...ext}>年金制度改正法の概要（PDF）</a>、<a href={KOUSEI_URL} {...ext}>厚生年金保険法（e-Gov法令検索）</a>（いずれも{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>姓・子ども・親の介護</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>民法の定め（要旨）</th><th className={th}>届出前に話し合いたいこと</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>夫婦の姓</td><td className={td}>婚姻の際に、夫または妻の氏のどちらかを選ぶ（第750条）</td><td className={td}>仕事で使う姓、免許証・預金口座・不動産登記など、変更が必要な名義</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>子の姓</td><td className={td}>親と氏が異なる子が親の氏を称するには、届出などの手続きが必要（第791条）</td><td className={td}>子の姓は自動的には変わらない。成人している子にも、婚姻の時期と姓の変更を事前に伝える</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>親の介護・扶養</td><td className={td}>互いに扶養義務を負うのは直系血族と兄弟姉妹。三親等内の親族には、特別の事情がある場合に家庭裁判所が義務を負わせることができる（第877条）</td><td className={td}>双方の親の介護を誰が担い、費用をどのように負担するか</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            18歳未満の子がいる場合の児童扶養手当や養育費については、<Link href="/knowledge/single-mother/" className={lnk}>シングルマザーの婚活・再婚</Link>・<Link href="/knowledge/single-father/" className={lnk}>シングルファザーの再婚</Link>のページをご覧ください。
          </p>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MINPO_URL} {...ext}>民法（e-Gov法令検索）</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>婚姻届を出す前の確認リスト</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span>前婚の子・養子の有無と、それぞれの子に再婚を伝える時期</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span>婚姻前からの預貯金・不動産・保険・借入れの一覧（保険は受取人の名義も確認）</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span>自宅の名義と、所有者が先に亡くなった場合の住まい</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">4.</span><span>遺言を作成するか、相手の子と養子縁組をするか</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">5.</span><span>受給中の年金と、65歳以降に受け取る年金の見込み額</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">6.</span><span>どちらの姓にするか、生活費と双方の親の介護をどのように分担するか</span></li>
          </ol>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed">
            本ページは法律・年金制度の一般的な説明です。財産や家族の状況によって結果が変わるため、個別の判断は弁護士・司法書士・税理士などの専門家や、年金事務所にご相談ください。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>50代の再婚の方が入会できる結婚相談所の条件</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            公式の「よくある質問」で、再婚の方や離婚歴のある方の受け入れを確認でき、50代を対象外とする年齢条件が見当たらなかった相談所の例です。掲載順は、順位や優劣を示すものではありません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>再婚に関する記載</th><th className={th}>入会条件・必要書類</th><th className={th}>出典</th></tr></thead>
              <tbody>
                {agencies.map((a) => (
                  <tr key={a.slug} className="border-t border-[#E5DCCF] align-top">
                    <td className={td}><Link href={`/review/${a.slug}/`} className={lnk}>{a.name}</Link></td><td className={td}>{a.re}</td><td className={td}>{a.cond}</td><td className={td}><a href={a.url} {...ext}>公式</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>独身証明書は、本籍地の市区町村で取得します。離婚が成立していない段階では入会できない相談所があるため、離婚の届出を済ませてから申し込みます。</p>
            <p>年齢の上限を設けていて、50代が対象にならない相談所もあります。各社の年齢条件は<Link href="/knowledge/nyukai-nenrei/" className={lnk}>結婚相談所に入会できる年齢</Link>、50代の成婚に関する公表データは<Link href="/knowledge/50s/" className={lnk}>50代の婚活の現状</Link>で確認できます。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：各社の公式サイト（{CHECKED}確認）。入会条件は変更される場合があるため、申込み前に公式サイトまたは無料相談でご確認ください。</p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/saikon/" className={pill}>離婚後の再婚</Link>
            <Link href="/knowledge/saikon-age/" className={pill}>再婚の平均年齢</Link>
            <Link href="/knowledge/shibetsu-saikon/" className={pill}>死別後の再婚</Link>
            <Link href="/knowledge/50s/" className={pill}>50代の婚活の現状</Link>
            <Link href="/knowledge/senior/" className={pill}>60代以上のシニア婚活</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>結婚相談所に入会できる年齢</Link>
            <Link href="/review/rkon/" className={pill}>R婚（中高年向け）</Link>
            <Link href="/knowledge/cost/" className={pill}>24社の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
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

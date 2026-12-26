import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 2026-12-26 確認。手取りは当サイトの試算（計算スクリプト：kw1226n2-mu/nenshu-tedori/scripts/calc_tedori.py）。
// ・前提：独身・扶養なし・東京都23区・協会けんぽ（東京支部）の一般被保険者・賞与なし（年収÷12の月給）・通勤手当なし。控除は社会保険料控除と基礎控除のみ。
// ・健康保険 9.85%（40〜64歳は介護保険込み 11.47%）・子ども・子育て支援金 0.23%・厚生年金 18.3%（いずれも労使折半、標準報酬月額）：協会けんぽ 令和8年3月分からの保険料額表（東京支部）
// ・雇用保険 労働者負担 5/1,000（一般の事業・令和8年度）：厚生労働省
// ・給与所得控除：国税庁 No.1410（令和8年分）。660万円未満は別表第五の4,000円単位。基礎控除：No.1199（令和8年分。489万円以下104万円・655万円以下67万円・2,350万円以下62万円）。税率：No.2260。復興特別所得税2.1%込み・100円未満切捨て
// ・住民税：所得割10%（基礎控除43万円・調整控除あり）＋均等割4,000円＋森林環境税1,000円：総務省・品川区
// ・年収は額面：マール・ザベストマリアージュ・しろはと縁結びエージェントの公式ブログ。IBJの公式ページは「収入証明書」が必要とするだけで、額面か手取りかの記載は確認できず
// ・逆算（手取り月額→年収）：同じ式を1万円刻みで計算し、手取りが初めて到達する年収

const CHECKED = "2026年12月26日";
const TITLE = "婚活の年収は手取りではなく額面｜年収300万〜1,000万円の手取り早見表【2026年の税率で試算】";
const DESC =
  "結婚相談所のプロフィールの年収は、税金や社会保険料が引かれる前の額面（源泉徴収票の支払金額）が原則です。独身・東京23区・40歳未満の会社員で試算すると、手取りは年収400万円で約317万円、500万円で約394万円、600万円で約466万円でした。計算の前提と内訳、手取り月額からの逆算を掲載しています。";

const URL_MARL = "https://bridal-marl.com/blog/marriageagency-annual-income-proof/";
const URL_BEST = "https://www.mie-bestmariage.com/campaign/%e7%b5%90%e5%a9%9a%e7%9b%b8%e8%ab%87%e6%89%80%e3%81%a7%e5%a9%9a%e6%b4%bb%e3%81%99%e3%82%8b%e9%9a%9b%e3%81%ae%e5%b9%b4%e5%8f%8e%e8%a8%bc%e6%98%8e%e3%81%af%e6%89%8b%e5%8f%96%e3%82%8a%ef%bc%9f%e7%b7%8f/";
const URL_SHIRO = "https://shirohato-enmusubi.jp/column/detail/20251207130002/";
const URL_IBJ_FLOW = "https://www.ibjapan.com/ibj/flow/";
const URL_1410 = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm";
const URL_1199 = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm";
const URL_2260 = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm";
const URL_KENPO = "https://www.kyoukaikenpo.or.jp/assets/R8_13tokyo.pdf";
const URL_KOYOU = "https://www.mhlw.go.jp/content/001692566.pdf";
const URL_SOUMU = "https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/150790_06.html";
const URL_SHINAGAWA = "https://www.city.shinagawa.tokyo.jp/kurashi/zeikin/1001684/1001685/1001691.html";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// g=年収（万円）、sha=社会保険料、it=所得税（復興込み）、jt=住民税、net=手取り年額、m=手取り月額（年額÷12）、r=手取り率、net40=40〜64歳の手取り年額
const rows = [
  { g: 300, sha: 457728, it: 26600, jt: 115600, net: 2400072, m: 200006, r: "80.0", net40: 2378600 },
  { g: 350, sha: 528336, it: 40800, jt: 143500, net: 2787364, m: 232280, r: "79.6", net40: 2762504 },
  { g: 400, sha: 598956, it: 57200, jt: 175500, net: 3168344, m: 264029, r: "79.2", net40: 3140496 },
  { g: 450, sha: 669564, it: 74000, jt: 208500, net: 3547936, m: 295661, r: "78.8", net40: 3516700 },
  { g: 500, sha: 723132, it: 91600, jt: 243000, net: 3942268, m: 328522, r: "78.8", net40: 3908316 },
  { g: 550, sha: 827808, it: 114000, jt: 272600, net: 4285592, m: 357133, r: "77.9", net40: 4249208 },
  { g: 600, sha: 881400, it: 149300, jt: 307200, net: 4662100, m: 388508, r: "77.7", net40: 4623100 },
  { g: 650, sha: 934968, it: 184800, jt: 342000, net: 5038232, m: 419853, r: "77.5", net40: 4997416 },
  { g: 700, sha: 1039644, it: 276100, jt: 375500, net: 5308756, m: 442396, r: "75.8", net40: 5268808 },
  { g: 750, sha: 1093236, it: 357000, jt: 415000, net: 5634764, m: 469564, r: "75.1", net40: 5592800 },
  { g: 800, sha: 1164960, it: 434400, jt: 453000, net: 5947640, m: 495637, r: "74.3", net40: 5902044 },
  { g: 850, sha: 1185600, it: 522000, jt: 495800, net: 6296600, m: 524717, r: "74.1", net40: 6248488 },
  { g: 900, sha: 1212288, it: 628800, jt: 543100, net: 6615812, m: 551318, r: "73.5", net40: 6565112 },
  { g: 950, sha: 1238976, it: 725600, jt: 590500, net: 6944924, m: 578744, r: "73.1", net40: 6891536 },
  { g: 1000, sha: 1265676, it: 822200, jt: 637800, net: 7274324, m: 606194, r: "72.7", net40: 7218348 },
];

// 手取り月額（年額÷12）に初めて到達する年収（万円・1万円刻み）
const reverse = [
  { m: 20, y: 240, g: 297 },
  { m: 25, y: 300, g: 378 },
  { m: 30, y: 360, g: 456 },
  { m: 35, y: 420, g: 535 },
  { m: 40, y: 480, g: 617 },
  { m: 50, y: 600, g: 808 },
];

const man = (n: number) => `約${Math.round(n / 10000).toLocaleString("ja-JP")}万円`;
const man1 = (n: number) => `約${(n / 10000).toFixed(1)}万円`;
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/knowledge/nenshu-tedori/" },
};

const faqs = [
  {
    q: "婚活のプロフィールに書く年収は、手取りと額面のどちらですか？",
    a: "結婚相談所では、税金や社会保険料が引かれる前の額面の年収を記載するのが原則です。当サイトが確認した3つの結婚相談所の公式ブログは、いずれも額面と案内していました。会社員の場合は、源泉徴収票の「支払金額」の欄が基準になります。",
  },
  {
    q: "年収500万円の手取りはいくらですか？",
    a: "独身・扶養なし・東京23区在住・40歳未満・賞与なしの会社員として2026年の税率と保険料率で試算すると、年間で約394万円、12か月で割ると月額約32.9万円でした。社会保険料が約72万円、所得税が約9万円、住民税が約24万円です。賞与の有無、扶養家族、加入する健康保険、お住まいの地域によって変わります。",
  },
  {
    q: "手取りで月30万円の人の年収はいくらですか？",
    a: "同じ前提で逆算すると、手取りの年額が360万円（月30万円×12か月）に届くのは年収約456万円でした。賞与がある方は、毎月の手取りが30万円でも年収はこれより高くなります。",
  },
  {
    q: "自営業の場合、プロフィールの年収には何を書きますか？",
    a: "大阪の結婚相談所マールは、確定申告書の控えで確認されるのは売上ではなく、売上から経費を差し引いた所得の金額と説明しています。どの欄を基準にするかは相談所によって異なる可能性があるため、登録前に担当者へご確認ください。",
  },
  {
    q: "年収を手取りで申告してしまうと、どうなりますか？",
    a: "証明書の金額と食い違う原因になります。実際の額面より低い金額で登録すると、お相手の希望年収の条件から外れることもあります。源泉徴収票の「支払金額」を確認し、異なる金額を登録していた場合は担当者に訂正を依頼してください。",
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
  description: DESC,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/nenshu-tedori/",
};
const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "婚活の年収と手取り", item: "https://mu-su-bi-ba.com/knowledge/nenshu-tedori/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C] whitespace-nowrap";
const td = "px-4 py-3 text-[#2C2C2C]/75 whitespace-nowrap";
const lk = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const para = "space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4";
const note = "text-xs text-[#2C2C2C]/55";

export default function KnowledgeNenshuTedori() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "婚活の年収と手取り" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活の年収は手取りではなく額面：年収300万〜1,000万円の手取り早見表
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（税率・保険料率は同日に国税庁・協会けんぽ・厚生労働省・総務省の公式ページで確認。手取りは当サイトの試算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />プロフィールの年収は額面で、手取りはその7〜8割が目安です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>記載する金額</strong>：税金や社会保険料が引かれる前の額面が原則です。会社員は源泉徴収票の「支払金額」を確認します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>手取りの目安</strong>：独身・東京23区・40歳未満の会社員で試算すると、年収400万円で約317万円、500万円で約394万円、600万円で約466万円、800万円で約595万円でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>手取りの割合</strong>：年収300万円では80.0%、1,000万円では72.7%で、年収が高いほど手取りの割合は下がります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>逆算</strong>：手取りが月平均30万円になる年収は約456万円、40万円になる年収は約617万円でした。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>年収別の手取り早見表（独身・40歳未満の会社員）</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            2026年（令和8年）の税率と保険料率を使い、当サイトが試算しました。「手取り月額」は手取り年額を12で割った平均で、賞与がある方の毎月の振込額とは異なります。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年収（額面）</th><th className={th}>手取り年額</th><th className={th}>手取り月額</th><th className={th}>手取りの割合</th><th className={th}>社会保険料</th><th className={th}>所得税</th><th className={th}>住民税</th></tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.g} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.g.toLocaleString("ja-JP")}万円</td>
                    <td className={td}><strong>{man(r.net)}</strong></td>
                    <td className={td}>{man1(r.m)}</td>
                    <td className={td}>{r.r}%</td>
                    <td className={td}>{man1(r.sha)}</td>
                    <td className={td}>{man1(r.it)}</td>
                    <td className={td}>{man1(r.jt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={note}>
            当サイトの試算です。出典と計算の前提は本ページの「計算の前提」に記載しています（{CHECKED}確認）。四捨五入した金額のため、内訳の合計が一致しない場合があります。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>手取り月額から年収を逆算する</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            お相手への希望を手取りで考えている場合は、額面に直してから希望年収を設定する必要があります。同じ前提で年収を1万円ずつ変えて計算し、手取りが初めてその金額に届く年収を求めました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>手取り月額（平均）</th><th className={th}>手取り年額</th><th className={th}>必要な年収（額面）</th></tr>
              </thead>
              <tbody>
                {reverse.map((r) => (
                  <tr key={r.m} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.m}万円</td>
                    <td className={td}>{r.y}万円</td>
                    <td className={td}><strong>約{r.g}万円</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            たとえば「手取りで500万円以上」を希望する場合、額面では約646万円以上が条件になります。「年収500万円以上」とは対象になる方の人数が変わるため、担当者へ希望を伝えるときは、額面か手取りかを添えると行き違いを防げます。
          </p>
          <p className={note}>当サイトの試算です。賞与の有無や扶養家族などによって変わる目安です。</p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>プロフィールの年収が額面とされる根拠</h2>
          <div className={para}>
            <p>結婚相談所3社の公式ブログで、年収の書き方の案内を確認しました。いずれも額面としています。</p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>マール（大阪）</strong>：プロフィールの年収は、原則として税金や社会保険料が差し引かれる前の額面年収で、源泉徴収票では「支払金額」の欄が基準になると説明しています。</li>
              <li><strong>ザベストマリアージュ（三重）</strong>：提出する年収証明は「総額（額面）」がルールで、IBJなどの主要な連盟で統一されていると説明しています。</li>
              <li><strong>しろはと縁結びエージェント（大阪）</strong>：提出する年収証明は、基本的に「額面年収」を指すと説明しています。</li>
            </ul>
            <p>IBJの公式サイトは、入会時に提出する書類に「収入証明書」を挙げています。ただし、額面と手取りのどちらを記載するかの説明は、当サイトが確認した「婚活の流れ」のページにはありませんでした。登録時の扱いは、所属する相談所でご確認ください。</p>
            <p>IBJのプロフィールで年収の記載が必要な方や、証明書の扱いは<Link href="/knowledge/ibj-profile/" className={lk}>IBJのプロフィール項目</Link>のページで整理しています。</p>
          </div>
          <p className={note}>
            出典：<a href={URL_MARL} {...ext}>マール「結婚相談所の入会には年収の証明書が必要？」</a>、<a href={URL_BEST} {...ext}>ザベストマリアージュ「年収証明は手取り？総額（額面）のどちら？」</a>、<a href={URL_SHIRO} {...ext}>しろはと縁結びエージェント「結婚相談所で年収が婚活に与える影響」</a>、<a href={URL_IBJ_FLOW} {...ext}>IBJ「婚活の流れ」</a>（いずれも{CHECKED}確認）。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>自営業・フリーランスの年収の見方</h2>
          <div className={para}>
            <p>マールの公式ブログは、自営業やフリーランスの方の年収は確定申告書の控えで確認するのが一般的で、確認されるのは売上ではなく、売上から経費を差し引いた所得の金額と説明しています。</p>
            <p>会社員の額面とは計算の仕方が異なるため、同じ「年収500万円」でも手取りは一致しません。自営業の方は国民健康保険や国民年金に加入することが多く、本ページの早見表は当てはまりません。自営業の方の婚活については<Link href="/knowledge/jieigyou/" className={lk}>自営業の方の婚活</Link>のページをご覧ください。</p>
          </div>
          <p className={note}>出典：<a href={URL_MARL} {...ext}>マール「結婚相談所の入会には年収の証明書が必要？」</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>40歳以上の手取りは年2万〜6万円ほど少なくなります</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            40〜64歳の会社員は、健康保険料に介護保険料（協会けんぽでは1.62%、労使折半）が加わります。ほかの条件を同じにして比較しました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2] text-left"><th className={th}>年収（額面）</th><th className={th}>40歳未満の手取り</th><th className={th}>40〜64歳の手取り</th><th className={th}>差（年額）</th></tr>
              </thead>
              <tbody>
                {rows.filter((r) => r.g % 100 === 0).map((r) => (
                  <tr key={r.g} className="border-t border-[#E5DCCF]">
                    <td className={`${td} font-medium`}>{r.g.toLocaleString("ja-JP")}万円</td>
                    <td className={td}>{man1(r.net)}</td>
                    <td className={td}>{man1(r.net40)}</td>
                    <td className={td}>{yen(r.net - r.net40)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={note}>当サイトの試算です。前提は「計算の前提」に記載しています。</p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>計算の前提</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["対象", "独身・扶養家族なし・東京23区在住の会社員。賞与と通勤手当はなく、年収を12等分した月給を受け取るものとして計算"],
                  ["健康保険", "協会けんぽ東京支部 9.85%（40〜64歳は介護保険料を含め11.47%）を労使で折半"],
                  ["子ども・子育て支援金", "0.23%を労使で折半"],
                  ["厚生年金", "18.3%を労使で折半（標準報酬月額の上限65万円）"],
                  ["雇用保険", "労働者負担 1,000分の5（一般の事業・令和8年度）"],
                  ["所得税", "令和8年分の給与所得控除と基礎控除（合計所得489万円以下は104万円）を適用。復興特別所得税を含む"],
                  ["住民税", "所得割10%（基礎控除43万円・調整控除あり）、均等割4,000円、森林環境税1,000円。同じ年収が続くものとして計算"],
                  ["含めていないもの", "生命保険料控除、iDeCo、住宅ローン控除、ふるさと納税など"],
                ].map(([k, v]) => (
                  <tr key={k} className="border-t border-[#E5DCCF] align-top">
                    <th className="px-4 py-3 font-medium text-left text-[#2C2C2C] bg-[#FAF7F2] min-w-[130px]">{k}</th>
                    <td className="px-4 py-3 text-[#2C2C2C]/75">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={para}>
            <p>社会保険料は、月給を区切りのある等級（標準報酬月額）に当てはめて計算します。そのため、年収が少し上がっただけでも等級が変わると、手取りの増え方が小さくなることがあります。健康保険組合に加入している方、東京都以外にお住まいの方、賞与がある方は、実際の金額と差が出ます。正確な金額は給与明細と源泉徴収票でご確認ください。</p>
          </div>
          <p className={note}>
            出典：<a href={URL_KENPO} {...ext}>協会けんぽ「令和8年3月分からの保険料額表（東京支部）」</a>、<a href={URL_KOYOU} {...ext}>厚生労働省「令和8年度 雇用保険料率のご案内」</a>、国税庁 <a href={URL_1410} {...ext}>No.1410 給与所得控除</a>・<a href={URL_1199} {...ext}>No.1199 基礎控除</a>・<a href={URL_2260} {...ext}>No.2260 所得税の税率</a>、<a href={URL_SOUMU} {...ext}>総務省「個人住民税」</a>、<a href={URL_SHINAGAWA} {...ext}>品川区「人的控除の差の一覧」</a>（いずれも{CHECKED}確認）。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={h2}>お相手の年収を見るときの確認点</h2>
          <ul className="list-disc pl-5 space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li>プロフィールの年収は前年など過去の収入です。転職や育児休業などで現在の収入と異なる場合があります。</li>
            <li>同じ年収でも、扶養家族、住宅ローン、奨学金の返済によって、使える金額は変わります。</li>
            <li>2人の収入で考える場合は、それぞれの手取りを足します。年収400万円の方同士であれば、試算上の手取りの合計は約634万円です。共働きの考え方は<Link href="/knowledge/tomobataraki/" className={lk}>共働きを希望する方の婚活</Link>、貯金額の扱いは<Link href="/knowledge/chokin/" className={lk}>結婚相談所と貯金額</Link>のページで整理しています。</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className={h2}>本ページで確認できなかったこと</h2>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li>IBJなど各連盟が、年収を額面で記載すると定めた規約の原文（公開ページでは確認できませんでした）</li>
            <li>額面と手取りを取り違えて登録した会員の件数などの統計</li>
          </ul>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ibj-profile/" className={pill}>IBJのプロフィール項目</Link>
            <Link href="/knowledge/income-male-400/" className={pill}>年収400万円の男性と結婚</Link>
            <Link href="/knowledge/income-male-600/" className={pill}>年収600万円の男性と婚活</Link>
            <Link href="/knowledge/income-male-700/" className={pill}>20代・年収700万円の男性の婚活</Link>
            <Link href="/knowledge/income-male-1000/" className={pill}>年収1000万円の男性と婚活</Link>
            <Link href="/knowledge/income-female-500/" className={pill}>年収500万円の女性と結婚</Link>
            <Link href="/knowledge/chokin/" className={pill}>結婚相談所と貯金額の扱い</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

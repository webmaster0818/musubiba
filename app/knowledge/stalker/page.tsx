import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-02 確認）。
// ・ストーカー事案の相談等件数（令和3年〜令和7年）、被害者の性別・年齢、被害者と行為者の関係、行為形態別、警告・禁止命令等、検挙、警察本部長等の援助：
//   警察庁生活安全局人身安全・少年課「令和７年におけるストーカー事案、配偶者からの暴力事案等、児童虐待事案等への対応状況について」（令和8年3月19日）PDF と 同「統計データ：ストーカー」CSV
//   相談等件数の年別合計は CSV の「特定の者」＋「密接関係者」で、PDF の22,881件と一致することを当サイトが確認。前年からの増加率（交際相手）は当サイト算出
// ・統計は「交際相手（元含む）」「知人友人」等の区分で、婚活・結婚相談所・マッチングアプリで知り合ったかどうかの区分はない（本文に記載）
// ・つきまとい等の定義（第2条第1項1〜8号）・位置情報無承諾取得等（第2条第3項）・ストーカー行為（第2条第4項）・禁止（第3条）・警告（第4条）・禁止命令等（第5条）・特定相手方情報の提供の禁止等（第6条）・援助（第7条）・罰則（第18条〜第20条）：
//   e-Gov法令検索「ストーカー行為等の規制等に関する法律」（平成12年法律第81号。法令API v2 で取得した 2026年5月21日施行時点の現行条文）
// ・令和7年改正（令和7年12月10日公布、12月30日施行：紛失防止タグ・職権警告・勤務先と学校の援助の努力義務・住居地の公安委員会。令和8年3月10日施行：情報提供をしないよう求める措置）：警察庁「ストーカー規制法が改正されました！」
// ・規制対象の10類型の具体例、相談窓口（最寄りの警察署24時間・#9110・110番・#8778）、証拠の残し方、援助の内容、110番緊急通報登録システム、住民票閲覧制限の支援：政府広報オンライン「ストーカー行為は犯罪です！迷わず警察に相談を」（2026年3月3日、取材協力：警察庁）
// ・法テラス 犯罪被害者支援ダイヤル 0120-079714（IP電話 03-6745-5601、平日9時〜21時・土曜9時〜17時）、DV等被害者法律相談援助：法テラス「犯罪の被害にあわれた方へ」
// ・ストーカー規制法の在り方に関する有識者検討会（令和8年〜、第1回 令和8年10月19日）：警察庁「ストーカー総合対策・有識者検討会・調査研究」
// ・IBJの入会時の必要書類（独身証明書・収入証明書・本人確認書類・現住所証明書ほか）：IBJ「婚活の流れ」
// ・IBJのお見合い後の返事と交際成立後の連絡先交換はシステムを介して行うこと：IBJ「よくある質問」
// ・IBJの通報窓口と、注意・警告・強制退会などの措置、通報者の情報をお相手に伝えないこと：株式会社IBJ「健全で安心な出会いの場の提供」
// ・結婚相手紹介サービス業の認証制度（IMS認証・マル適マークCMS認証、本人確認と独身証明の取得などを審査）：大阪府「マッチングアプリ等を安全に利用するために」（更新日2026年5月29日）、
//   結婚相手紹介サービス業認証機構「インターネット型結婚相手紹介サービス業認証制度について」、日本ライフデザインカウンセラー協会「マル適マークCMS認証制度」
// ・確認できなかったこと：婚活サービスで知り合った相手によるストーカー事案の件数（公的統計に区分なし）、IBJ以外の連盟の連絡先交換の規約（本文に記載）

const NPA_R7_PDF = "https://www.npa.go.jp/bureau/safetylife/stalker/R7_STDVRPCA_kouhou.pdf";
const NPA_R7_CSV = "https://www.npa.go.jp/bureau/safetylife/stalker/01_R7_ST.csv";
const NPA_STAT_URL = "https://www.npa.go.jp/publications/statistics/safetylife/dv.html";
const NPA_KAISEI_URL = "https://www.npa.go.jp/bureau/safetylife/stalker/kaisei/index.html";
const NPA_KENTOU_URL = "https://www.npa.go.jp/bureau/safetylife/stalker/index.html";
const LAW_URL = "https://laws.e-gov.go.jp/law/412AC0100000081";
const GOV_ONLINE_URL = "https://www.gov-online.go.jp/article/202603/entry-11158.html";
const HOUTERASU_URL = "https://www.houterasu.or.jp/site/higaishashien/";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const IBJ_SAFETY_URL = "https://www.ibjapan.jp/sustainability/society/service";
const OSAKA_URL = "https://www.pref.osaka.lg.jp/o090135/kosodateshien/enzyoi/ninsyo.html";
const IMS_URL = "https://www.ims-npo.org/net/about.html";
const CMS_URL = "https://www.counselors.jp/cms/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 警察庁 CSV「統計データ：ストーカー」2（3）被害者と加害者の関係（件）。合計＝特定の者＋密接関係者
const relation = [
  { label: "交際相手（元含む）", r3: 7472, r4: 7115, r5: 7389, r6: 7258, r7: 8910, share: "38.9" },
  { label: "知人友人", r3: 2524, r4: 2420, r5: 2750, r6: 2623, r7: 3059, share: "13.4" },
  { label: "勤務先同僚・職場関係", r3: 2493, r4: 2532, r5: 2653, r6: 2459, r7: 2757, share: "12.0" },
  { label: "配偶者（内縁・元含む）", r3: 1381, r4: 1345, r5: 1353, r6: 1333, r7: 1392, share: "6.1" },
  { label: "面識なし", r3: 1877, r4: 1804, r5: 1756, r6: 1722, r7: 2021, share: "8.8" },
  { label: "その他", r3: 1681, r4: 1734, r5: 1632, r6: 1681, r7: 2083, share: "9.1" },
  { label: "関係（行為者）不明", r3: 1851, r4: 1767, r5: 1911, r6: 2102, r7: 2260, share: "9.9" },
  { label: "密接関係者", r3: 449, r4: 414, r5: 399, r6: 389, r7: 399, share: "1.7" },
];
const TOTAL = { r3: 19728, r4: 19131, r5: 19843, r6: 19567, r7: 22881 };

// 同 3（1）警告・禁止命令等、4 検挙状況、5 援助（件）
const measures = [
  { label: "警告", r5: 1534, r6: 1479, r7: 1577 },
  { label: "禁止命令等", r5: 1963, r6: 2415, r7: 3037 },
  { label: "うち緊急禁止命令等", r5: 1179, r6: 1466, r7: 1840 },
  { label: "ストーカー規制法違反の検挙", r5: 1081, r6: 1341, r7: 1546 },
  { label: "関連する刑法犯・他の特別法犯の検挙", r5: 1708, r6: 1743, r7: 2171 },
  { label: "警察本部長等の援助の申出受理", r5: 8105, r6: 7180, r7: 8373 },
];

// ストーカー規制法 第2条第1項各号・第3項各号（条文の要約）と 令和7年の相談等件数（行為形態別・複数計上）
const acts = [
  { no: "第2条第1項第1号", body: "つきまとい、待ち伏せ、進路に立ちふさがること、住居・勤務先・学校など現に所在する場所や通常所在する場所の付近での見張り、押し掛け、みだりにうろつくこと", n: 12181 },
  { no: "同第2号", body: "その行動を監視していると思わせるような事項を告げ、または知り得る状態に置くこと", n: 1072 },
  { no: "同第3号", body: "面会、交際その他の義務のないことを行うよう要求すること", n: 7548 },
  { no: "同第4号", body: "著しく粗野または乱暴な言動をすること", n: 4018 },
  { no: "同第5号", body: "無言電話、または拒まれたにもかかわらず連続して電話・文書・ファクシミリ・電子メール等（SNSのメッセージ機能などを含む）を送ること", n: 4911 },
  { no: "同第6号", body: "汚物、動物の死体など著しく不快・嫌悪の情を催させる物を送付し、または知り得る状態に置くこと", n: 238 },
  { no: "同第7号", body: "名誉を害する事項を告げ、または知り得る状態に置くこと", n: 910 },
  { no: "同第8号", body: "性的羞恥心を害する事項を告げ、または性的羞恥心を害する文書・画像・電磁的記録などを送付・送信し、知り得る状態に置くこと", n: 1268 },
  { no: "第2条第3項各号", body: "承諾を得ないで、GPS機器などの位置情報記録・送信装置や、紛失防止タグなどの位置特定用識別情報送信装置により位置情報を取得すること、またはこれらの装置を所持品に取り付けるなどすること", n: null },
];

export const metadata: Metadata = {
  title: "婚活で知り合った相手のストーカー被害｜相談2万2,881件・行為者の38.9%が交際相手、規制法と相談先",
  description:
    "警察庁の統計では2025年のストーカー相談等は22,881件で、行為者の38.9%が交際相手（元を含む）でした。ストーカー規制法の対象行為・警告・禁止命令・罰則、#9110などの相談先、結婚相談所の本人確認の仕組みを一次情報で整理しています。",
  alternates: { canonical: "/knowledge/stalker/" },
};

const faqs = [
  {
    q: "婚活で知り合った相手から、断った後も連絡が続きます。ストーカー規制法の対象になりますか？",
    a: "ストーカー規制法は、恋愛感情その他の好意の感情、またはそれが満たされなかったことに対する怨恨の感情を充足する目的で行う「つきまとい等」を規制しています。拒まれたにもかかわらず連続して電話・メール・SNSのメッセージなどを送る行為や、面会・交際を要求する行為は、第2条第1項の類型に含まれています。同じ相手に対して反復して行うと「ストーカー行為」となり、罰則の対象です。ただし、個別の事案が該当するかどうかは警察が事実関係にもとづいて判断します。当サイトでは判断できませんので、不安を感じた段階で警察にご相談ください。",
  },
  {
    q: "どこに相談すればよいですか？",
    a: "政府広報オンラインでは、最寄りの警察署（ストーカーに関する相談に24時間対応）、警察相談専用電話「#9110」（各都道府県警察本部の総合窓口につながります）、緊急時の110番が案内されています。女性からの相談には女性相談支援センターの全国共通短縮ダイヤル「#8778」もあります。弁護士への相談は、法テラスの犯罪被害者支援ダイヤル（0120-079714）で制度の案内を受けられます。",
  },
  {
    q: "警察に相談すると、必ず相手に警告されますか？",
    a: "政府広報オンラインは、警察は相談者の意向などを十分に尊重しながら対応すると説明しています。警告（第4条）や禁止命令等（第5条）は、被害者の申出または職権で行われます。令和7年の法改正で、被害者からの申出がなくても警察の職権で警告ができるようになりました。どのような措置をとるかは、相談の際に警察とご確認ください。",
  },
  {
    q: "結婚相談所で知り合った相手のほうが安全ですか？",
    a: "結婚相談所では、本人確認書類や独身証明書の提出を求める例が多くあります。たとえばIBJは、入会時に独身証明書・収入証明書・本人確認書類などの提出を必要とし、お見合い後の返事や交際成立後の連絡先交換をシステムを介して行うと案内しています。一方、警察庁の統計には、知り合ったきっかけ（結婚相談所・マッチングアプリなど）別の件数がなく、サービスの種類による被害の多さは比較できません。本人確認は相手の身元を明らかにする仕組みであり、トラブルが起きないことを保証するものではありません。",
  },
  {
    q: "結婚相談所や婚活サービスが、相手に私の住所を教えることはありますか？",
    a: "ストーカー規制法第6条は、ストーカー行為等をするおそれがある者であることを知りながら、その者に相手方の氏名・住所などの情報を提供してはならないと、すべての人を対象に定めています。令和8年3月10日からは、警察が情報を保有する事業者などに対し、情報を提供しないよう求めることができるようになりました。サービスごとの個人情報の扱いは、各社の利用規約・個人情報保護方針でご確認いただき、不安がある場合は担当カウンセラーや運営会社の窓口に早めに相談することをおすすめします。",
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
  headline: "婚活で知り合った相手からのストーカー被害｜相談件数・規制法の内容・相談先と結婚相談所の安全の仕組み",
  description: "警察庁の令和7年の統計、ストーカー規制法の対象行為・警告・禁止命令・罰則と令和7年改正、警察・法テラスなどの相談先、結婚相談所と認証制度の安全の仕組みを一次情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/stalker/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "婚活とストーカー被害", item: "https://mu-su-bi-ba.com/knowledge/stalker/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const fmt = (n: number) => n.toLocaleString("ja-JP");

export default function KnowledgeStalker() {
  const partner = relation[0];
  const partnerUp = partner.r7 - partner.r6;
  const partnerUpPct = ((partnerUp / partner.r6) * 100).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "婚活とストーカー被害" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活で知り合った相手からのストーカー被害｜相談件数・規制法の内容・相談先と結婚相談所の安全の仕組み
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月2日（統計・条文・相談窓口・各社の仕組みは、いずれも同日に警察庁、e-Gov法令検索、政府広報オンライン、法テラス、各社・各団体の公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結論：断った後の連絡やつきまといが続く場合は、早めに警察（#9110・緊急時は110番）へご相談ください
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>警察庁によると、2025年（令和7年）の<strong>ストーカー事案の相談等件数は22,881件</strong>で、前年より3,314件（16.9%）増えました。行為者との関係は<strong>「交際相手（元含む）」が8,910件・38.9%</strong>でもっとも多く、被害者の86.9%が女性、35.6%が20歳代です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>ストーカー規制法は、好意やそれが満たされなかった怨恨の感情から行う<strong>つきまとい、面会・交際の要求、拒まれた後の連続したメッセージ送信、GPS機器や紛失防止タグによる位置情報の取得</strong>などを規制しています。反復して行う「ストーカー行為」は<strong>1年以下の拘禁刑または100万円以下の罰金</strong>の対象です（第18条）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>警察は警告（第4条）や、都道府県公安委員会による禁止命令等（第5条）を行います。2025年の禁止命令等は3,037件で、法施行後最多でした。令和7年の改正により、<strong>被害者の申出がなくても職権で警告</strong>ができるようになりました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所には、独身証明書や本人確認書類の提出を求め、連絡先交換をシステム経由で行う仕組みがあります。ただし、公的統計には婚活サービス別の被害件数がなく、どの出会い方が安全かを数値で比べることはできません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ストーカー事案の相談件数と、被害者と行為者の関係</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            警察が受理したストーカー事案の相談等の件数を、被害者と行為者の関係別に示します。婚活で知り合い、交際に至った相手は「交際相手（元含む）」に、交際に至らなかった相手は「知人友人」などに計上されると考えられますが、統計に知り合ったきっかけの区分はありません。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>被害者と行為者の関係</th><th className={th}>2021年</th><th className={th}>2022年</th><th className={th}>2023年</th><th className={th}>2024年</th><th className={th}>2025年</th><th className={th}>2025年の割合</th></tr></thead>
              <tbody>
                {relation.map((r) => (
                  <tr key={r.label} className={`border-t border-[#E5DCCF]${r === partner ? " bg-[#FAF7F2]" : ""}`}>
                    <td className={`${td}${r === partner ? " font-medium" : ""}`}>{r.label}</td>
                    <td className={td}>{fmt(r.r3)}</td><td className={td}>{fmt(r.r4)}</td><td className={td}>{fmt(r.r5)}</td><td className={td}>{fmt(r.r6)}</td><td className={td}>{fmt(r.r7)}</td><td className={td}>{r.share}%</td>
                  </tr>
                ))}
                <tr className="border-t border-[#E5DCCF] font-medium"><td className={td}>合計（相談等件数）</td><td className={td}>{fmt(TOTAL.r3)}</td><td className={td}>{fmt(TOTAL.r4)}</td><td className={td}>{fmt(TOTAL.r5)}</td><td className={td}>{fmt(TOTAL.r6)}</td><td className={td}>{fmt(TOTAL.r7)}</td><td className={td}>100%</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>「交際相手（元含む）」は2021年から2024年まで7,000件台で推移していましたが、2025年は{fmt(partner.r7)}件となり、前年より{fmt(partnerUp)}件（{partnerUpPct}%）増えました（増加率は当サイト算出）。「密接関係者」は、恋愛感情等の対象となった方の家族や友人などが被害を受けた件数です。</p>
            <p>被害者は女性が19,880件（86.9%）、男性が3,001件（13.1%）で、年齢では20歳代が7,993件（35.6%）、30歳代が4,628件（20.6%）でした。行為の動機は「好意の感情」が14,649件、「好意が満たされず怨恨の感情」が3,689件です。年齢の割合は、密接関係者を除いた22,482件に占める割合です。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：警察庁生活安全局人身安全・少年課「<a href={NPA_R7_PDF} {...ext}>令和７年におけるストーカー事案、配偶者からの暴力事案等、児童虐待事案等への対応状況について</a>」（令和8年3月19日）、同「<a href={NPA_R7_CSV} {...ext}>統計データ：ストーカー</a>」（<a href={NPA_STAT_URL} {...ext}>警察庁の統計ページ</a>に掲載）。2026年12月2日確認。合計は「特定の者」と「密接関係者」の和で、公表値22,881件と一致します。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ストーカー規制法が規制する行為</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            ストーカー規制法は、特定の者に対する恋愛感情その他の好意の感情、またはそれが満たされなかったことに対する怨恨の感情を充足する目的で、その方本人や、配偶者・親族など社会生活で密接な関係を持つ方に対して次の行為をすることを「つきまとい等」「位置情報無承諾取得等」と定義しています（第2条第1項・第3項）。右の列は、2025年に警察が受理した相談等を行為形態別に数えた件数です（1件が複数の類型に該当する場合はそれぞれに計上）。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>条文</th><th className={th}>行為の内容（条文の要約）</th><th className={th}>2025年の相談等</th></tr></thead>
              <tbody>
                {acts.map((a) => (
                  <tr key={a.no} className="border-t border-[#E5DCCF] align-top">
                    <td className={`${td} whitespace-nowrap`}>{a.no}</td><td className={td}>{a.body}</td><td className={td}>{a.n === null ? "※" : `${fmt(a.n)}件`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>同じ方に対してこれらを<strong>反復して行うこと</strong>が「ストーカー行為」です（第2条第4項）。第1項第1号から第4号と、第5号のうち電子メール・SNSのメッセージなどの送信は、身体の安全、住居等の平穏、名誉が害され、または行動の自由が著しく害される不安を覚えさせるような方法で行われた場合に限られます。また、つきまとい等や位置情報無承諾取得等によって相手に不安を覚えさせること自体も禁止されています（第3条）。</p>
            <p>政府広報オンラインは、具体例として「拒否しているのに面会や交際、復縁を求める」「拒否しているのに、手紙や電子メール、SNSのメッセージなどをしつこく送る」「交際中にインストールした位置情報共有アプリから、破局後に共有を拒絶したにもかかわらず位置情報を取得する」などを挙げています。お見合いや交際をお断りした後に、このような行為が続く場合が想定されます。</p>
            <p>※位置情報無承諾取得等（第2条第3項）の2025年の相談等は、GPS機器等による位置情報の取得が118件、GPS機器等の取り付け等が393件です（令和7年12月30日施行前の規定による区分）。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={LAW_URL} {...ext}>e-Gov法令検索「ストーカー行為等の規制等に関する法律」</a>（平成12年法律第81号、2026年5月21日施行時点の条文）、<a href={NPA_R7_PDF} {...ext}>警察庁「令和７年におけるストーカー事案…への対応状況について」</a>（行為形態別）、<a href={GOV_ONLINE_URL} {...ext}>政府広報オンライン「ストーカー行為は犯罪です！迷わず警察に相談を」</a>（2026年3月3日）。いずれも2026年12月2日確認。条文は当サイトが要約したもので、正確な文言は法令本文をご覧ください。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">警告・禁止命令等と罰則</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>措置・罰則</th><th className={th}>内容</th><th className={th}>条文</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>警告</td><td className={td}>警察本部長等（警視総監・道府県警察本部長・警察署長）が、相手方の申出により、または職権で、更に反復してはならない旨を警告します。警告しなかったときは、申出をした方に書面で理由が通知されます</td><td className={td}>第4条</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>禁止命令等</td><td className={td}>都道府県公安委員会が、更に反復してはならないことなどを命じます。原則として聴聞を行いますが、緊急の必要があるときは聴聞などを行わずに命令できます。効力は1年で、必要があれば1年ずつ延長できます</td><td className={td}>第5条</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>援助</td><td className={td}>被害を自ら防止するための措置の教示などの援助を、警察本部長等に申し出ることができます</td><td className={td}>第7条</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ストーカー行為をした者</td><td className={td}>1年以下の拘禁刑または100万円以下の罰金</td><td className={td}>第18条</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>禁止命令等に違反してストーカー行為をした者</td><td className={td}>2年以下の拘禁刑または200万円以下の罰金</td><td className={td}>第19条</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>上記のほか禁止命令等に違反した者</td><td className={td}>6月以下の拘禁刑または50万円以下の罰金</td><td className={td}>第20条</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">警察の措置と検挙の件数は次のとおりです。禁止命令等とストーカー規制法違反の検挙は、2025年にいずれも法施行後最多となりました。</p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>2023年</th><th className={th}>2024年</th><th className={th}>2025年</th></tr></thead>
              <tbody>
                {measures.map((m) => (
                  <tr key={m.label} className="border-t border-[#E5DCCF]"><td className={td}>{m.label}</td><td className={td}>{fmt(m.r5)}件</td><td className={td}>{fmt(m.r6)}件</td><td className={`${td} font-medium`}>{fmt(m.r7)}件</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">警察庁は、2024年から集計方法を変更し、その年に受理した相談の有無にかかわらず、その年に実施した行政措置・検挙・援助をすべて計上しています。2023年以前との単純な比較にはご注意ください。</p>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={LAW_URL} {...ext}>e-Gov法令検索「ストーカー行為等の規制等に関する法律」</a>第4条・第5条・第7条・第18条〜第20条、<a href={NPA_R7_PDF} {...ext}>警察庁「令和７年におけるストーカー事案…への対応状況について」</a>（令和8年3月19日）。いずれも2026年12月2日確認。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">令和7年のストーカー規制法改正</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>元交際相手などの自動車に紛失防止タグをひそかに取り付けて位置情報を取得する事案がみられることなどを踏まえ、令和7年12月10日に改正法が公布されました。警察庁によると、令和7年12月30日から次の改正が施行されています。</p>
            <ul className="space-y-2">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>紛失防止タグを用いた位置情報の無承諾取得等を規制対象行為に追加</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>職権での警告を創設</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>被害者を雇用する者や被害者が就学する学校の長を、援助の努力義務の主体に追加</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>違反行為が行われた時の被害者の住居の所在地を管轄する都道府県公安委員会等を、禁止命令等の主体に追加</span></li>
            </ul>
            <p>さらに令和8年3月10日からは、ストーカー行為等の相手方の情報を提供するおそれがある者に対し、警察本部長等が、提供先がストーカー行為等をするおそれがある者であることを通知して、情報提供を行わないよう求めることができるようになりました（第6条第2項）。もともと、ストーカー行為等をするおそれがある者と知りながら相手方の氏名・住所などの情報を提供することは、すべての人に禁止されています（第6条第1項）。</p>
            <p>なお、警察庁は令和8年10月から「ストーカー行為等の規制等の在り方に関する有識者検討会」を開いています（第1回 令和8年10月19日）。今後、制度がさらに見直される可能性があります。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={NPA_KAISEI_URL} {...ext}>警察庁「ストーカー規制法が改正されました！」</a>、<a href={LAW_URL} {...ext}>e-Gov法令検索「ストーカー行為等の規制等に関する法律」</a>第6条、<a href={NPA_KENTOU_URL} {...ext}>警察庁「ストーカー総合対策・有識者検討会・調査研究」</a>。いずれも2026年12月2日確認。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">相談先</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>窓口</th><th className={th}>連絡先</th><th className={th}>内容・受付時間</th></tr></thead>
              <tbody>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={`${td} font-medium`}>緊急の場合</td><td className={td}>110番</td><td className={td}>身の危険を感じるときなど</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>最寄りの警察署</td><td className={td}>各警察署</td><td className={td}>ストーカーに関する相談に24時間対応</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>警察相談専用電話</td><td className={td}>#9110</td><td className={td}>お近くの都道府県警察本部の総合窓口につながります。平日8時30分〜17時15分（都道府県警察により異なります）</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>女性相談支援センター</td><td className={td}>#8778（全国共通短縮ダイヤル）</td><td className={td}>ストーカーやDV（配偶者や交際相手からの暴力）など、女性からのさまざまな相談。受付時間は都道府県により異なり、電話回線によっては利用できない地域があります</td></tr>
                <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>法テラス 犯罪被害者支援ダイヤル</td><td className={td}>0120-079714（IP電話からは03-6745-5601）</td><td className={td}>平日9時〜21時、土曜9時〜17時（日曜祝日・年末年始は休業）。被害の内容に応じた制度や、犯罪被害者支援の経験のある弁護士の紹介などを案内。ストーカー被害を受けている方向けの「DV等被害者法律相談援助」があります（利用には要件があります）</td></tr>
              </tbody>
            </table>
          </div>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <p>政府広報オンラインは、警察へ相談に行く際は、証拠となる物や記録したメモを廃棄（削除）せずに持参するよう案内しています。記録の方法として、次の点が挙げられています。</p>
            <ul className="space-y-2">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>被害の日時、場所、状況などをメモ帳などに記録する</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>手紙などの送付物、着信履歴、電子メール、留守番電話の記録や内容を残す</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>SNSのメッセージはスクリーンショットをとる。電話の内容を録音する</span></li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>つきまといなどの行為をカメラやスマートフォンで撮影する</span></li>
            </ul>
            <p>警察は、警告・禁止命令等や検挙のほか、防犯対策の教示、被害防止交渉のための相手方への連絡、110番緊急通報登録システムへの登録、パトロールの強化、市区町村での住民票の閲覧制限に関する支援などを行っています。2025年に警察が受理した援助の申出は8,373件でした。婚活サービスのメッセージなども、相談の前に保存しておくことをおすすめします。</p>
          </div>
          <p className="text-xs text-[#2C2C2C]/55">出典：<a href={GOV_ONLINE_URL} {...ext}>政府広報オンライン「ストーカー行為は犯罪です！迷わず警察に相談を」</a>（2026年3月3日、取材協力：警察庁）、<a href={HOUTERASU_URL} {...ext}>法テラス「犯罪の被害にあわれた方へ」</a>、<a href={NPA_R7_PDF} {...ext}>警察庁「令和７年におけるストーカー事案…への対応状況について」</a>。いずれも2026年12月2日確認。受付時間は変更される場合があります。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所・婚活サービスの安全の仕組み</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトが公式サイトで確認できた範囲では、次のような仕組みがあります。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>仕組み</th><th className={th}>公式に掲載されている内容</th><th className={th}>出典</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会時の書類提出（IBJ）</td><td className={td}>独身証明書、収入証明書、本人確認書類、現住所証明書、卒業証明書（短大以上の卒業者のみ）、国家資格免許証のコピー（該当する職種のみ）</td><td className={td}><a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a></td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>連絡先の交換（IBJ）</td><td className={td}>お見合いはホテルのラウンジなどで1時間ほど。お見合い後の返事や交際成立後の連絡先交換は、すべてシステムを介して行う</td><td className={td}><a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a></td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>通報窓口と措置（株式会社IBJ）</td><td className={td}>各サービスサイトに、不適切な投稿や嫌がらせを受けた場合の問い合わせ窓口を設置。通報があれば確認のうえ、注意・警告・強制退会などの措置を講じ、通報者の情報はお相手に伝えない</td><td className={td}><a href={IBJ_SAFETY_URL} {...ext}>株式会社IBJ「健全で安心な出会いの場の提供」</a></td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>第三者の認証制度</td><td className={td}>「結婚相手紹介サービス業認証制度に関するガイドライン」にもとづき、民間の第三者機関が、利用者への情報提供、契約・解約、確実な本人確認と独身証明の取得、利用者相談窓口などを審査し、マル適マークを発行。インターネット型（IMS認証）と店舗型（マル適マークCMS認証）がある</td><td className={td}><a href={OSAKA_URL} {...ext}>大阪府「マッチングアプリ等を安全に利用するために」</a>（更新日2026年5月29日）、<a href={IMS_URL} {...ext}>結婚相手紹介サービス業認証機構</a>、<a href={CMS_URL} {...ext}>日本ライフデザインカウンセラー協会</a></td></tr>
                </tbody>
              </table>
            </div>
            <p>結婚相談所が加盟する連盟については<Link href="/knowledge/renmei/" className="text-[#A08447] underline">結婚相談所の連盟の違い</Link>で整理しています。なお、IBJ以外の連盟の連絡先交換のルールは、今回公式サイトで確認できませんでした。</p>
            <p>これらの仕組みは、相手の身元を確認し、トラブルの際に事業者が対応するためのものです。被害が生じないことを保証するものではなく、つきまといなどの被害がある場合は、相談所への連絡とあわせて警察にご相談ください。</p>
            <p className="text-xs text-[#2C2C2C]/55">出典：上表の各公式ページ。いずれも2026年12月2日確認。掲載していない相談所・サービスに同様の仕組みがないことを示すものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">入会前・活動中に確認したい3つのこと</h2>
          <ol className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>相手に伝わる個人情報と、そのタイミング</strong>：氏名・連絡先・勤務先などが、お見合い・交際のどの段階で相手に開示されるかは相談所や連盟の規約によって異なります。無料相談の際に確認しておくと安心です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>交際をお断りした後に連絡が続いた場合の対応</strong>：相談所の窓口や担当カウンセラーがどのように対応するか、相手への注意や退会措置の規定があるかを確認しておくことが目安になります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>SNSなどで公開している情報</strong>：政府広報オンラインは、SNSに勤務先や自宅の住所、それらが推測できる情報を載せないこと、投稿時に位置情報をオフにすること、アカウントを非公開にすることなどを未然防止策として挙げています。プロフィールの写真や自己紹介の内容もあわせて見直すことをおすすめします。</span></li>
          </ol>
          <p className="text-xs text-[#2C2C2C]/55 mt-4">3の出典：<a href={GOV_ONLINE_URL} {...ext}>政府広報オンライン「ストーカー行為は犯罪です！迷わず警察に相談を」</a>（2026年12月2日確認）。1・2は当サイトが確認をおすすめする項目で、各相談所の対応を調査した結果ではありません。</p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟の違い</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/knowledge/kaiyaku/" className={pill}>結婚相談所の解約・返金</Link>
            <Link href="/knowledge/kekkon-sagi/" className={pill}>結婚相談所の結婚詐欺と相談先</Link>
            <Link href="/knowledge/miai-renai/" className={pill}>お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

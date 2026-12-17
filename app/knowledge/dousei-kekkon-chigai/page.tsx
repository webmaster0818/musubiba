import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「同棲 結婚 違い」。同棲・事実婚（内縁）・法律婚の3つで、法律・お金・手続きの扱いがどう変わるか。
// すべて 2026-12-18 に当サイトが直接取得して確認。原本は /tmp/kw1218n2-mu/dousei-kekkon-chigai/raw/、照合表は verify.md。
//
// ■ 法令（e-Gov法令API v2・2026-12-18時点の現行版）
// ・民法（129AC0000000089・2026-06-24施行版）739・750・752・760・768・772・779・789・790・819・890・900・958の2条。
//   768条2項の「五年」、819条1項・4項の「双方又は一方」「双方又は父」は2026年4月施行の改正後の条文。
// ・戸籍法16条、健康保険法3条7項1号（2026-10-01施行版）、国民年金法5条7項・7条1項3号・37条の2、厚生年金保険法3条2項・59条、
//   所得税法83条・2条1項33号、相続税法18条・19条の2・21条の6、住民基本台帳法22条・23条、番号法17条6項・8項、道路交通法93条・94条、DV防止法1条3項・28条の2。
//
// ■ 国税庁（12/18未明は nta.go.jp が503のため、Internet Archive の保存版で確認）
// ・No.1191 配偶者控除（保存 2026-12-06）「民法の規定による配偶者であること（内縁関係の人は該当しません。）」
// ・No.4158 配偶者の税額の軽減（保存 2026-11-09）、No.4157 相続税額の2割加算（保存 2026-12-04）
// ・相続税法基本通達19の2－2（保存 2025-09-25）内縁関係にある者は配偶者に該当しない
//
// ■ その他の公的資料
// ・法テラス「内縁とは何ですか？」「内縁の夫婦にはどのような権利・義務がありますか？」「財産分与とは何ですか？」
// ・総務省 住民基本台帳事務処理要領 main_content/001094645.pdf（世帯主との続柄の記載方法）
// ・日本年金機構 被扶養者（異動）届 01.pdf（夫(未届)・妻(未届)、両人の戸籍謄（抄）本等）、「年金に加入している方が結婚したときの手続き」
// ・厚生労働省 年発0323第1号（生計維持関係等の認定基準）5 事実婚関係(1) 認定の要件
// ・法務省「婚姻届」、裁判所「内縁関係調整調停」
//
// ■ 第17回出生動向基本調査（2025年）図表2-7 JNFS17gaiyoFigure2-7.csv
//   同棲経験あり＝（過去に同棲経験あり＋現在同棲している）の度数÷不詳を含む合計（当サイトによる計算）。
//   男性 (54+58)/1676=6.7・女性 (91+84)/1783=9.8。報告書本文の値（6.7・9.8、20代後半10.9・15.7）と一致。
//
// ■ 3列比較表（rows の12件）。near＝事実婚の扱いが法律婚に近い項目（5件）。行を変えたら title・本文・FAQ の件数も確認する。
//   分類は当サイトの整理で、法令上の区分ではない。
//
// ■ 結婚相談所（同棲を成婚とみなす記載。/knowledge/seikonryou-taikaigo/ の出典から取り直し）
//   IBJ /faq/、P!っと縁結び /faq、東京フォリパートナー /faq/、リングベル /terms、ヒーローマリッジ /help-tradelaw/、
//   流山おおたかの森の相談所 /price/、ウェルスマ /faq/、Bridalチューリップ /BasicPlan.htm。naco-do は /tos 第8条(12)で交際中の同棲を禁止（headlessで取得）。

const CHECKED = "2026年12月18日";
const egov = (id: string) => `https://laws.e-gov.go.jp/law/${id}`;
const MINPO_URL = egov("129AC0000000089");
const KOSEKI_URL = egov("322AC0000000224");
const KENPO_URL = egov("211AC0000000070");
const KOKUNEN_URL = egov("334AC0000000141");
const KONEN_URL = egov("329AC0000000115");
const SOZOKU_URL = egov("325AC0000000073");
const JUKI_URL = egov("342AC0000000081");
const MYNUMBER_URL = egov("425AC0000000027");
const DOURO_URL = egov("335AC0000000105");
const DV_URL = egov("413AC0100000031");
const NTA_1191_URL = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm";
const NTA_4158_URL = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4158.htm";
const NTA_4157_URL = "https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4157.htm";
const NTA_TSUTATSU_URL = "https://www.nta.go.jp/law/tsutatsu/kihon/sisan/sozoku2/02/06.htm";
const HT_NAIEN_URL = "https://www.houterasu.or.jp/site/faq/rikon-kosai-005.html";
const HT_KENRI_URL = "https://www.houterasu.or.jp/site/faq/rikon-kosai-006.html";
const HT_BUNYO_URL = "https://www.houterasu.or.jp/site/faq/rikon-bunyo-001.html";
const SOUMU_URL = "https://www.soumu.go.jp/main_content/001094645.pdf";
const NENKIN_TODOKE_URL = "https://www.nenkin.go.jp/shinsei/kounen/tekiyo/hihokensha/20141224.files/01.pdf";
const NENKIN_KEKKON_URL = "https://www.nenkin.go.jp/service/kokunen/kanyu/20120325.html";
const MHLW_NINTEI_URL = "https://www.mhlw.go.jp/web/t_doc?dataId=00tb7209&dataType=1&pageNo=1";
const MOJ_URL = "https://www.moj.go.jp/ONLINE/FAMILYREGISTER/5-2.html";
const COURT_URL = "https://www.courts.go.jp/saiban/syurui/syurui_kazi/kazi_07_19/index.html";
const IPSS_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const NACODO_URL = "https://naco-do.com/tos";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type Row = { item: string; dousei: string; jijitsu: string; houritsu: string; near: boolean; refs: { t: string; u: string }[] };

// near＝事実婚の扱いが法律婚に近い（当サイトの整理）
const rows: Row[] = [
  {
    item: "成立の条件",
    dousei: "法律上の定義や届出はない",
    jijitsu: "婚姻の意思をもって共同生活し、社会的にも夫婦と認められる実態があること。婚姻届は出していない",
    houritsu: "婚姻届を出すことで効力が生じる",
    near: false,
    refs: [{ t: "民法739条", u: MINPO_URL }, { t: "法テラス", u: HT_NAIEN_URL }],
  },
  {
    item: "戸籍・住民票",
    dousei: "戸籍は変わらない。同じ世帯にした場合の続柄は「同居人」など",
    jijitsu: "戸籍は変わらない。住民票の続柄は「妻（未届）」「夫（未届）」と記載できる",
    houritsu: "原則として夫婦の新しい戸籍が作られる。続柄は「妻」「夫」",
    near: false,
    refs: [{ t: "戸籍法16条", u: KOSEKI_URL }, { t: "総務省の事務処理要領", u: SOUMU_URL }],
  },
  {
    item: "姓（氏）",
    dousei: "変わらない",
    jijitsu: "変わらない",
    houritsu: "夫または妻のどちらかの氏にそろえる",
    near: false,
    refs: [{ t: "民法750条", u: MINPO_URL }],
  },
  {
    item: "同居・扶養の義務と生活費",
    dousei: "夫婦としての義務の規定は及ばない。分担は2人の取り決めによる",
    jijitsu: "同居・扶養の義務、婚姻費用の分担が認められる",
    houritsu: "同居・協力・扶助の義務があり、収入などに応じて婚姻費用を分担する",
    near: true,
    refs: [{ t: "民法752条・760条", u: MINPO_URL }, { t: "法テラス", u: HT_KENRI_URL }],
  },
  {
    item: "関係を解消するとき",
    dousei: "離婚の手続きも、夫婦としての財産分与の規定もない",
    jijitsu: "届出は不要。財産分与や慰謝料の請求が認められ、家庭裁判所の調停も利用できる",
    houritsu: "離婚の手続きが必要。財産分与を請求でき、家庭裁判所への請求は離婚から5年以内",
    near: true,
    refs: [{ t: "民法768条", u: MINPO_URL }, { t: "法テラス", u: HT_KENRI_URL }, { t: "裁判所", u: COURT_URL }],
  },
  {
    item: "相続",
    dousei: "相続人にならない",
    jijitsu: "相続人にならない。遺言や生前贈与などの準備が必要",
    houritsu: "配偶者は常に相続人になる。子がいる場合の法定相続分は2分の1",
    near: false,
    refs: [{ t: "民法890条・900条", u: MINPO_URL }, { t: "法テラス", u: HT_KENRI_URL }],
  },
  {
    item: "相続税（遺言で財産を受け取った場合など）",
    dousei: "配偶者の税額軽減は対象外。税額は原則2割加算",
    jijitsu: "配偶者の税額軽減は対象外。税額は原則2割加算",
    houritsu: "1億6千万円か法定相続分相当額の多いほうまで、配偶者に相続税はかからない",
    near: false,
    refs: [{ t: "相続税法18条・19条の2", u: SOZOKU_URL }, { t: "国税庁 No.4158", u: NTA_4158_URL }, { t: "相続税法基本通達19の2－2", u: NTA_TSUTATSU_URL }],
  },
  {
    item: "所得税の配偶者控除",
    dousei: "対象外",
    jijitsu: "対象外（内縁関係の人は該当しないと国税庁が明記）",
    houritsu: "所得などの要件を満たせば最大38万円（70歳以上の配偶者は最大48万円）",
    near: false,
    refs: [{ t: "国税庁 No.1191", u: NTA_1191_URL }],
  },
  {
    item: "健康保険の扶養",
    dousei: "配偶者としては対象外",
    jijitsu: "主に被保険者の収入で生計を維持するなどの要件を満たせば対象",
    houritsu: "主に被保険者の収入で生計を維持するなどの要件を満たせば対象",
    near: true,
    refs: [{ t: "健康保険法3条7項", u: KENPO_URL }],
  },
  {
    item: "国民年金の第3号被保険者",
    dousei: "対象外",
    jijitsu: "会社員などに扶養される20歳以上60歳未満であれば対象",
    houritsu: "会社員などに扶養される20歳以上60歳未満であれば対象",
    near: true,
    refs: [{ t: "国民年金法5条7項・7条", u: KOKUNEN_URL }],
  },
  {
    item: "遺族年金",
    dousei: "対象外",
    jijitsu: "事実婚の認定と、生計維持などの要件を満たせば対象",
    houritsu: "生計維持などの要件を満たせば対象",
    near: true,
    refs: [{ t: "厚生年金保険法3条2項・59条", u: KONEN_URL }, { t: "国民年金法37条の2", u: KOKUNEN_URL }],
  },
  {
    item: "子ども",
    dousei: "父子関係には認知が必要。子は母の氏を称する",
    jijitsu: "父子関係には認知が必要。子は母の氏を称する",
    houritsu: "妻が婚姻中に妊娠した子は夫の子と推定される。子は父母の氏を称する",
    near: false,
    refs: [{ t: "民法772条・779条・790条", u: MINPO_URL }],
  },
];
const total = rows.length;
const nearCount = rows.filter((r) => r.near).length;
const farCount = total - nearCount;

// 図表2-7 第17回（2025年）。past・now・n は度数（n は不詳を含む合計）
const expRows = [
  { age: "18～34歳（全体）", m: { past: 54, now: 58, n: 1676 }, f: { past: 91, now: 84, n: 1783 } },
  { age: "20～24歳", m: { past: 10, now: 19, n: 575 }, f: { past: 15, now: 23, n: 648 } },
  { age: "25～29歳", m: { past: 24, now: 29, n: 485 }, f: { past: 41, now: 43, n: 534 } },
  { age: "30～34歳", m: { past: 20, now: 10, n: 405 }, f: { past: 35, now: 17, n: 343 } },
];
const rate = (a: number, n: number) => `${((a / n) * 100).toFixed(1)}%`;

const stepRows = [
  { what: "婚姻届", when: "随時（届け出た時点で婚姻の効力が生じる）", how: "本籍地または所在地の市区町村に提出。成年の証人2名の署名が必要で、手数料はかからない", ref: "法務省", url: MOJ_URL },
  { what: "転入届・転居届（引っ越した場合）", when: "14日以内", how: "新しい住所の市区町村に届け出る。同棲を始めるときの引っ越しでも必要", ref: "住民基本台帳法22条・23条", url: JUKI_URL },
  { what: "マイナンバーカード", when: "氏名などの変更から14日以内（転入届・転居届と同時の場合はその届出の際）", how: "住所地の市区町村でカードの記録事項を変更する", ref: "番号法17条", url: MYNUMBER_URL },
  { what: "運転免許証", when: "速やかに", how: "本籍・住所・氏名が変わったときに、住所地の公安委員会へ届け出る", ref: "道路交通法93条・94条", url: DOURO_URL },
  { what: "健康保険の扶養・第3号被保険者", when: "扶養に入るとき", how: "会社員などの配偶者が、勤務先を通じて届け出る（健康保険組合の場合は各組合を通じて手続き）", ref: "日本年金機構", url: NENKIN_KEKKON_URL },
];

const TITLE = `同棲と結婚の違いは？相続・税金・年金など${total}項目を事実婚も含めて比較`;
const DESCRIPTION =
  "同棲と結婚の違いは、婚姻届を出しているかどうかです。相続・配偶者控除・健康保険・年金・姓・子どもなど12項目を、同棲・事実婚・法律婚の3列で比較しました。事実婚が結婚に近い扱いになる5項目と、異なる7項目を、現行の法令と公的資料で確認しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/dousei-kekkon-chigai/" },
};

const faqs = [
  {
    q: "同棲を長く続けると、自動的に事実婚になりますか？",
    a: "年数だけで決まるものではありません。法テラスは、内縁を「婚姻の意思をもって共同生活し、社会的にも夫婦と認められているものの、婚姻届を提出していない」関係と説明し、同居期間の長さや挙式をしているなどの事情から判断されるとしています。公的年金でも、夫婦の共同生活を成立させようとする合意と、その実態の両方が必要です。",
  },
  {
    q: "事実婚でも配偶者控除や健康保険の扶養は使えますか？",
    a: "所得税の配偶者控除は使えません。国税庁は、民法の規定による配偶者であることを要件とし、内縁関係の人は該当しないと案内しています。一方、健康保険の扶養と国民年金の第3号被保険者は、事実上婚姻関係と同様の事情にある人も、生計維持などの要件を満たせば対象になります。",
  },
  {
    q: "同棲や事実婚の相手に財産を残せますか？",
    a: "同棲・事実婚の相手は法定相続人になりませんが、遺言による贈与（遺贈）や生前贈与で財産を渡すことはできます。ただし、相続税では配偶者の税額軽減を受けられず、税額は原則として2割加算されます。ほかの相続人との関係もあるため、弁護士や税理士などにご相談ください。",
  },
  {
    q: "結婚前に生まれた子どもは、結婚するとどうなりますか？",
    a: "父が認知した子は、父母の婚姻によって嫡出子の身分を取得します（民法第789条）。婚姻後に父母が認知した場合は、認知の時から嫡出子の身分を取得します。氏や戸籍の手続きは状況によって異なるため、市区町村の戸籍の窓口でご確認ください。",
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
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/dousei-kekkon-chigai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "同棲と結婚の違い", item: "https://mu-su-bi-ba.com/knowledge/dousei-kekkon-chigai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const sec = "mb-12 w-full min-w-0";

export default function KnowledgeDouseiKekkonChigai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "同棲と結婚の違い" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          同棲と結婚の違いは？法律・お金・手続きの{total}項目を、同棲・事実婚・法律婚で比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（法令はe-Gov法令検索の同日時点の条文、制度の扱いは国税庁・日本年金機構・総務省・法務省・裁判所・法テラスの公表資料で確認。項目の整理と件数は当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 shrink-0 bg-[#A08447] rounded-full" />違いは婚姻届を出しているかどうかです。相続・税金・姓・子どもの扱いが変わります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>結婚（法律婚）</strong>：婚姻届によって効力が生じます。配偶者は<strong>常に相続人</strong>になり、要件を満たせば配偶者控除の対象になります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>同棲</strong>：一緒に暮らしていても、法律上の夫婦ではありません。相続権はなく、税金や社会保険でも配偶者として扱われません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>事実婚（内縁）</strong>：婚姻届は出していないものの、夫婦としての意思と生活の実態がある関係です。{total}項目のうち、生活費の分担・解消時の財産分与・健康保険・年金の<strong>{nearCount}項目は結婚に近い扱い</strong>ですが、相続・税金など<strong>{farCount}項目は異なります</strong>。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>同棲・事実婚・法律婚の比較表（{total}項目）</h2>
          <div className={bodyCls}>
            <p>
              現行の法令と公的機関の資料をもとに、3つの関係での扱いを項目ごとに整理しました。「同棲」の列は、夫婦としての意思や実態がなく、事実婚に当たらない場合の扱いです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>項目</th>
                    <th className={th}>同棲</th>
                    <th className={th}>事実婚（内縁）</th>
                    <th className={th}>法律婚（結婚）</th>
                    <th className={th}>事実婚と法律婚</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>
                        <strong>{r.item}</strong>
                        <span className={`block mt-1 ${src}`}>
                          {r.refs.map((x, i) => (
                            <span key={x.t}>{i > 0 && "、"}<a href={x.u} {...ext}>{x.t}</a></span>
                          ))}
                        </span>
                      </td>
                      <td className={cell}>{r.dousei}</td>
                      <td className={cell}>{r.jijitsu}</td>
                      <td className={cell}>{r.houritsu}</td>
                      <td className={`${td} whitespace-nowrap`}>{r.near ? <strong>近い</strong> : "異なる"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>
              {CHECKED}確認。右端の「近い」「異なる」は当サイトの整理です。社会保険と税金は、いずれも所得や生計維持などの要件があります。国税庁の資料は、確認時に公式サイトが閲覧できなかったため、公式ページの保存版（No.1191は2026年12月6日、No.4158は同年11月9日、No.4157は同年12月4日、基本通達は2025年9月25日保存）で確認しました。
            </p>
            <p>
              事実婚は、法律ごとに「配偶者」に含まれるかどうかが異なります。健康保険法・国民年金法・厚生年金保険法は、婚姻の届出をしていなくても「事実上婚姻関係と同様の事情にある者」を配偶者に含めると定めています。これに対し、相続や配偶者控除では、民法上の配偶者であることが前提です。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>同棲と事実婚の分かれ目</h2>
          <div className={bodyCls}>
            <p>
              法テラスは、内縁関係を「婚姻の意思をもって共同生活し、社会的にも夫婦と認められているものの、婚姻届を提出していないため、法律上の正式な夫婦と認められない関係」と説明しています。成立の有無は、同居期間の長さや挙式をしているなどの事情から判断されます（<a href={HT_NAIEN_URL} {...ext}>法テラス</a>）。何年同居すれば事実婚になるという一律の基準は、当サイトが確認した資料にはありませんでした。
            </p>
            <p>公的年金で事実婚と認められるには、次の2つの要件を備える必要があります（<a href={MHLW_NINTEI_URL} {...ext}>厚生労働省の通知</a>）。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>夫婦の共同生活と認められる事実関係を成立させようとする、2人の合意があること</li>
              <li>夫婦の共同生活と認められる事実関係が、実際に存在すること</li>
            </ul>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">住民票の「妻（未届）」「夫（未届）」</h3>
            <p>
              総務省の住民基本台帳事務処理要領は、内縁の夫婦について、世帯主との続柄を「夫（未届）」「妻（未届）」と記載するとしています。法律上の妻がいる場合には、「妻（未届）」と記載すべきではないとも定めています（<a href={SOUMU_URL} {...ext}>事務処理要領</a>）。届出に必要な書類は、お住まいの市区町村の窓口でご確認ください。
            </p>
            <p>
              健康保険の扶養と第3号被保険者の届書にも、続柄として「夫（未届）」「妻（未届）」の欄があります。日本年金機構は、内縁関係の場合に両人の戸籍謄（抄）本等を添付するよう案内しています（<a href={NENKIN_TODOKE_URL} {...ext}>届書の記入方法</a>）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>お金の違い：相続・税金・社会保険</h2>
          <div className={bodyCls}>
            <h3 className="text-base font-medium text-[#2C2C2C]">相続</h3>
            <p>
              配偶者は常に相続人となり、子がいる場合の法定相続分は2分の1、子がなく父母などの直系尊属がいる場合は3分の2、兄弟姉妹の場合は4分の3です（<a href={MINPO_URL} {...ext}>民法第890条・第900条</a>）。同棲や事実婚の相手は、この相続人に含まれません。
            </p>
            <p>
              財産を残すには、遺言や生前贈与などの準備が必要です。相続人がいない場合に限り、家庭裁判所が、生計を同じくしていた人などの「特別縁故者」に財産を分けることもあります（民法第958条の2）。ただし、裁判所が相当と認めることが条件です。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">税金</h3>
            <p>
              配偶者控除は、納税者本人の合計所得金額が1,000万円以下で、配偶者の合計所得金額が62万円以下（給与のみの場合は給与収入136万円以下、2026年分）であることなどが要件です。控除額は最大38万円で、内縁関係の相手は対象になりません（<a href={NTA_1191_URL} {...ext}>国税庁 No.1191</a>）。
            </p>
            <p>
              相続税では、配偶者が実際に取得した財産のうち、1億6千万円か法定相続分相当額の多いほうまでは税金がかかりません（<a href={NTA_4158_URL} {...ext}>国税庁 No.4158</a>）。この軽減は、婚姻の届出をした人に限られます。配偶者や一親等の血族などに当たらない人が遺言で財産を受け取った場合は、税額に2割が加算されます（<a href={NTA_4157_URL} {...ext}>国税庁 No.4157</a>）。
            </p>
            <h3 className="text-base font-medium text-[#2C2C2C] pt-2">健康保険・年金</h3>
            <p>
              健康保険の扶養、国民年金の第3号被保険者、遺族年金は、事実婚の配偶者も対象に含まれます。いずれも生計維持などの要件があり、届け出れば必ず認められるものではありません。相手に法律上の配偶者がいる場合は、さらに別の認定基準があります。勤務先や年金事務所にご確認ください。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>子どもが生まれたときの違い</h2>
          <div className={bodyCls}>
            <p>
              結婚している場合、妻が婚姻中に妊娠した子は夫の子と推定されます。結婚前に妊娠し、結婚後に生まれた子も同様です（民法第772条）。同棲や事実婚では、この推定がはたらかないため、法律上の父子関係には認知が必要です（民法第779条）。
            </p>
            <p>
              父が認知した子の親権は、原則として母が行います。父母の協議で、双方または父を親権者と定めることもできます（民法第819条第4項）。父母の双方を親権者とする選択肢は、2026年4月に施行された改正によるものです。子の氏は母の氏です。また、子が父の相続人になるには、認知などによる法律上の父子関係が必要です。
            </p>
            <p className={src}>出典：<a href={MINPO_URL} {...ext}>e-Gov法令検索「民法」</a>（{CHECKED}時点の現行条文）。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>別れるときの違い</h2>
          <div className={bodyCls}>
            <p>
              結婚している場合は、離婚の手続きが必要です。夫婦で協力して築いた財産は財産分与の対象となり、話し合いがまとまらないときは、離婚から5年以内であれば家庭裁判所に請求できます。2026年3月31日までに離婚した場合は2年以内です（<a href={HT_BUNYO_URL} {...ext}>法テラス</a>）。
            </p>
            <p>
              事実婚の解消に届出はありませんが、財産分与や慰謝料の請求が認められます。話し合いがまとまらない場合は、家庭裁判所の<a href={COURT_URL} {...ext}>内縁関係調整調停</a>を利用できます。事実婚に当たらない同棲には、夫婦としての財産分与の規定がありません。家賃・家具・貯金の負担と名義を、同居を始める前に書面で残しておくことをおすすめしています。
            </p>
            <p>
              なお、暴力からの保護は結婚している人に限られません。配偶者暴力防止法は、事実婚の相手を配偶者に含めるほか、生活の本拠を共にする交際相手からの暴力にも、原則として規定を準用しています（<a href={DV_URL} {...ext}>同法第1条・第28条の2</a>）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>同棲から結婚するときの手続き</h2>
          <div className={bodyCls}>
            <p>同棲中の2人が結婚する場合の主な手続きは次のとおりです。すでに同居していて住所が変わらない場合、転入届・転居届は必要ありません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>手続き</th>
                    <th className={th}>時期</th>
                    <th className={th}>内容</th>
                    <th className={th}>出典</th>
                  </tr>
                </thead>
                <tbody>
                  {stepRows.map((s) => (
                    <tr key={s.what} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><strong>{s.what}</strong></td>
                      <td className={cell}>{s.when}</td>
                      <td className={cell}>{s.how}</td>
                      <td className={cell}><a href={s.url} {...ext}>{s.ref}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年金の氏名・住所の変更は、マイナンバーと基礎年金番号が結びついている場合、原則として届出は不要です（<a href={NENKIN_KEKKON_URL} {...ext}>日本年金機構</a>）。銀行口座やクレジットカードなどの名義変更は、各社の案内をご確認ください。妻の氏を選ぶ場合の手続きは、<Link href="/knowledge/mukoyoushi/" className={linkCls}>婿養子と婿入りの違い</Link>で説明しています。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>同棲を経験した未婚者の割合</h2>
          <div className={bodyCls}>
            <p>
              国立社会保障・人口問題研究所の第17回出生動向基本調査（2025年）によると、18～34歳の未婚者のうち、過去または現在に同棲の経験がある人は男性6.7%・女性9.8%でした。20代後半では男性10.9%・女性15.7%です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>年齢</th>
                    <th className={th}>男性：経験あり</th>
                    <th className={th}>うち現在同棲中</th>
                    <th className={th}>女性：経験あり</th>
                    <th className={th}>うち現在同棲中</th>
                  </tr>
                </thead>
                <tbody>
                  {expRows.map((e) => (
                    <tr key={e.age} className="border-t border-[#E5DCCF]">
                      <td className={`${td} whitespace-nowrap`}>{e.age}</td>
                      <td className={td}><strong>{rate(e.m.past + e.m.now, e.m.n)}</strong></td>
                      <td className={td}>{rate(e.m.now, e.m.n)}</td>
                      <td className={td}><strong>{rate(e.f.past + e.f.now, e.f.n)}</strong></td>
                      <td className={td}>{rate(e.f.now, e.f.n)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>
              出典：<a href={IPSS_URL} {...ext}>第17回出生動向基本調査 図表2-7</a>のCSVから当サイトが計算（不詳を含む合計に対する割合、{CHECKED}確認）。割合は、いずれも各年齢の未婚者全体に対するものです。調査時点で未婚の人が対象のため、同棲を経て結婚した人は含まれません。
            </p>
            <p>
              同棲をせずに結婚した人の割合は、<Link href="/knowledge/dousei-nashi/" className={linkCls}>同棲なしの結婚</Link>のページで扱っています。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>結婚相談所では、交際中の同棲が「成婚」とみなされることがあります</h2>
          <div className={bodyCls}>
            <p>
              結婚相談所の規約では、婚姻届を出す前でも、同棲を始めた時点で成婚として扱われ、成婚料が発生する場合があります。IBJ（日本結婚相談所連盟）は、「結婚の口約束、同居、同棲した場合（短期間や宿泊・宿泊を伴う旅行も含む）」を、成婚料が発生する場合の一つに挙げています（<a href={IBJ_FAQ_URL} {...ext}>よくある質問</a>）。
            </p>
            <p>
              当サイトが{CHECKED}に公式サイトを確認したところ、<a href="https://pi-enmusubi.pipjapan.co.jp/faq" {...ext}>P!っと縁結び</a>、<a href="https://folli.jp/faq/" {...ext}>東京フォリパートナー</a>、<a href="https://ringbell-marriage.com/terms" {...ext}>リングベル</a>、<a href="https://heromarriage.jp/help-tradelaw/" {...ext}>ヒーローマリッジ</a>、<a href="https://n-otakanomori.com/price/" {...ext}>流山おおたかの森の相談所</a>、<a href="https://www.wealsma.com/faq/" {...ext}>ウェルスマ</a>、<a href="https://bridal-tulip.info/BasicPlan.htm" {...ext}>Bridalチューリップ</a>の7社にも、同棲を成婚または成婚料の対象に含める記載がありました。naco-doは、交際期間中の同棲を<a href={NACODO_URL} {...ext}>利用規約</a>の禁止行為に挙げています。
            </p>
            <p>
              これは各社と会員との契約上の取り決めであり、法律上の結婚や事実婚が成立したという意味ではありません。会員同士で同棲を考える場合は、始める前に担当者へご確認ください。各社の条件は<Link href="/knowledge/seikonryou-taikaigo/" className={linkCls}>退会後の結婚と成婚料</Link>で比較しています。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>個別の事情に関する相談先</h2>
          <div className={bodyCls}>
            <p>このページは制度の一般的な説明であり、法律相談や税務相談ではありません。個別の判断は、次の窓口や専門家にご確認ください。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>事実婚に当たるかどうか、財産分与、遺言：弁護士、<a href="https://www.houterasu.or.jp/" {...ext}>法テラス</a></li>
              <li>第3号被保険者、遺族年金：勤務先、年金事務所</li>
              <li>健康保険の扶養：勤務先、加入している健康保険の窓口</li>
              <li>相続税、贈与税、配偶者控除：税務署、税理士</li>
              <li>婚姻届、認知、住民票の続柄：市区町村の窓口</li>
            </ul>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>同棲が事実婚と認められるまでの同居年数の一律の基準</li>
              <li>住民票の続柄を「未届」とする際の、全国の市区町村の必要書類</li>
              <li>健康保険組合ごとの、事実婚の扶養認定に必要な書類</li>
              <li>国税庁サイトの{CHECKED}時点の表示（確認時に閲覧できず、保存版で確認しました）</li>
            </ul>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/dousei-nashi/" className={pill}>同棲なしの結婚</Link>
            <Link href="/knowledge/propose/" className={pill}>プロポーズと成婚</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間の平均</Link>
            <Link href="/knowledge/konzen-kosho/" className={pill}>相談所の宿泊・同棲のルール</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className={pill}>退会後の結婚と成婚料</Link>
            <Link href="/knowledge/saikon-50dai/" className={pill}>50代の再婚と相続・年金</Link>
            <Link href="/knowledge/tomobataraki/" className={pill}>共働きを希望する方の婚活</Link>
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

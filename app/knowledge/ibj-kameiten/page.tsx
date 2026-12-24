import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { feeOf, planFee, yen } from "@/data/fees";

// IBJ加盟店の選び方。加盟店で共通の点と、店ごとに違う点（料金・申込数・面談・入会条件）を公式の値で比べるページ。
// すべて 2026-12-25 に当サイトが公式サイトを直接取得して確認（推測で埋めていない）。
//
// ■ IBJ公式
// ・加盟相談所 4,910社・会員 111,442名：https://www.ibjapan.com/ （数値は /assign_ibjs_api/ から読み込み。update 2026年11月・member 111,442・soudanjo 4,910。会員数は「先月末時点」）
// ・IBJと加盟相談所の違い・入会資格・成婚の定義・成婚料の発生条件：https://www.ibjapan.com/faq/
// ・データベースの共有：https://www.ibjapan.com/ibj/introduction/ 、必要書類：https://www.ibjapan.com/reason/amount/ 、ルール：https://www.ibjapan.com/success/manners/
// ・IBJ AWARD：https://www.ibjapan.com/area/lp/award/ （2026年上期 PREMIUM 547社/3,273社・BEST ROOKIE 98社/1,524社）
// ・特集の掲載社数：https://www.ibjapan.com/area/pickup/ 、検索条件：https://www.ibjapan.com/area/tokyo/ （795件）
// ■ 15社の料金：各社の公式料金ページ（rows の url）。金額は data/fees.ts から取得（2026-12-25 に公式と一致を確認）。
//   対象の選び方：レビュー対象24社のうち、IBJ会員の検索を基本プランの中心とする加盟店14社と、直営のIBJメンバーズ。
// ■ IBJ公式の相談所ページ（13社）：IBJ_PAGE。セブン・ベルロードの相談所ページは見つけられなかった。
// 計算：fees15.csv・scripts/table.py。詳細は verify.md。

const CHECKED = "2026年12月25日";
const IBJ_TOP = "https://www.ibjapan.com/";
const IBJ_FAQ = "https://www.ibjapan.com/faq/";
const IBJ_INTRO = "https://www.ibjapan.com/ibj/introduction/";
const IBJ_AMOUNT = "https://www.ibjapan.com/reason/amount/";
const IBJ_MANNERS = "https://www.ibjapan.com/success/manners/";
const IBJ_AWARD = "https://www.ibjapan.com/area/lp/award/";
const IBJ_PICKUP = "https://www.ibjapan.com/area/pickup/";
const IBJ_TOKYO = "https://www.ibjapan.com/area/tokyo/";
const MEMBERS = "111,442名";
const AGENCIES = 4910;

type Fee3 = { initial: number; monthly: number; success: number };
type Row = {
  slug: string;
  name: string;
  plan: string;
  fee: Fee3;
  /** お見合い1件の料金・交際成立1件の費用（公式の料金ページ） */
  omiai: number;
  kosai?: number;
  apply: string;
  meeting: string;
  url: string;
};

function fee(slug: string): Fee3 {
  const f = feeOf(slug);
  if (f.initial === null || f.monthly === null || f.success === null) throw new Error(`FEES の ${slug} に未確認の項目があります`);
  return { initial: f.initial, monthly: f.monthly, success: f.success };
}

const MPRO_M = planFee("marriage-pro", "男性プラン");
const EXC_MALE_OMIAI = 8800;

const base = (f: Fee3) => f.initial + f.monthly * 12 + f.success;
/** 1年総額（お見合い月1回・年12回、交際成立1件を含む） */
const total = (r: Row) => base(r.fee) + r.omiai * 12 + (r.kosai ?? 0);

const rows: Row[] = [
  { slug: "seven", name: "セブン結婚相談所", plan: "基本プラン", fee: fee("seven"), omiai: 0, apply: "50人", meeting: "電話・メッセージ・Zoomの相談は回数無制限", url: "https://seven-007.net/price/" },
  { slug: "bellroad", name: "ベルロード縁結びサポート", plan: "1ヶ月プラン", fee: fee("bellroad"), omiai: 0, apply: "50件", meeting: "チャット・メール。活動中の電話相談には対応していない", url: "https://online.bell-road.com/plan/" },
  { slug: "wellsma", name: "ウェルスマ", plan: "マイペースプラン", fee: fee("wellsma"), omiai: 0, apply: "30名", meeting: "LINEのみ。カウンセラーからの紹介はなし", url: "https://www.wealsma.com/plan-2/" },
  { slug: "ringbell", name: "リングベル", plan: "ベーシックプラン", fee: fee("ringbell"), omiai: 0, apply: "100件", meeting: "初月と真剣交際時の2回。LINE相談あり", url: "https://ringbell-marriage.com/price" },
  { slug: "code-for-marriage", name: "Code For Marriage", plan: "スタンダード", fee: fee("code-for-marriage"), omiai: 0, apply: "100名", meeting: "面談あり。メッセージは無制限", url: "https://cf-m.jp/price" },
  { slug: "excellence-aoyama", name: "エクセレンス青山", plan: "スタンダードコース（女性）", fee: fee("excellence-aoyama"), omiai: 5500, apply: "最大200名", meeting: "メール・電話・対面のカウンセリングは無料", url: "https://www.excellence-aoyama.jp/price.html" },
  { slug: "mars-cafe", name: "マーズカフェ", plan: "Aコース", fee: fee("mars-cafe"), omiai: 2200, apply: "100件", meeting: "無制限", url: "https://marzcafe.com/price/" },
  { slug: "marriage-pro", name: "マリッジプロ", plan: "女性プラン", fee: planFee("marriage-pro", "女性プラン"), omiai: 0, apply: "100件（無料で100件追加可）", meeting: "来店・オンラインとも制限なし", url: "https://prop-p.com/price/" },
  { slug: "niko-bridal", name: "nikoブライダル", plan: "niko婚活プラン", fee: fee("niko-bridal"), omiai: 0, apply: "100名", meeting: "随時（予約制・基本はZoom）", url: "https://www.niko-bridal.jp/plan" },
  { slug: "bridal-tulip", name: "Bridalチューリップ", plan: "Aプラン（42歳未満）", fee: fee("bridal-tulip"), omiai: 8800, kosai: 20300, apply: "30名（追加可）", meeting: "無制限。定期面談は月1回が目安", url: "https://bridal-tulip.info/BasicPlan.htm" },
  { slug: "nagareyama-otakanomori", name: "流山おおたかの森結婚相談所", plan: "フルサポート", fee: fee("nagareyama-otakanomori"), omiai: 0, apply: "料金ページに記載なし", meeting: "都度。電話またはオンライン", url: "https://n-otakanomori.com/price/" },
  { slug: "pitto", name: "P!っと縁結び", plan: "エントリープラン", fee: fee("pitto"), omiai: 5500, apply: "20名", meeting: "6か月に1回が目安。30分以内の相談は無制限", url: "https://pi-enmusubi.pipjapan.co.jp/plan/" },
  { slug: "hero-marriage", name: "ヒーローマリッジ", plan: "ライト（男性専門）", fee: fee("hero-marriage"), omiai: 0, apply: "50件", meeting: "定期面談なし。LINE相談あり", url: "https://heromarriage.jp/newplan/" },
  { slug: "folli-partner", name: "東京フォリパートナー", plan: "ライトコース", fee: fee("folli-partner"), omiai: 0, apply: "75名", meeting: "節目に面談可。電話・メールの相談あり", url: "https://folli.jp/price/" },
  { slug: "ibj-members", name: "IBJメンバーズ（直営）", plan: "1コースのみ", fee: fee("ibj-members"), omiai: 0, apply: "40件（IBJの相談所ページの記載）", meeting: "回数は料金ページに記載なし", url: "https://www.loungemembers.com/price" },
];

const sorted = [...rows].sort((a, b) => total(a) - total(b));
const lo = sorted[0];
const hi = sorted[sorted.length - 1];
const kamei = sorted.filter((r) => r.slug !== "ibj-members");
const kLo = kamei[0];
const kHi = kamei[kamei.length - 1];
const kRatio = (total(kHi) / total(kLo)).toFixed(1);
const freeOmiai = rows.filter((r) => r.omiai === 0).length;
const man = (n: number) => (Math.floor(n / 1000) / 10).toFixed(1);
const find = (slug: string) => {
  const r = rows.find((x) => x.slug === slug);
  if (!r) throw new Error(`rows に ${slug} がありません`);
  return r;
};
const tulip = find("bridal-tulip");
const exc = find("excellence-aoyama");
const excMale = base(exc.fee) + EXC_MALE_OMIAI * 12;

/** 入会条件（各社の公式サイトで確認できた社） */
const entryRows = [
  { name: "リングベル", cond: "男性は20〜49歳で年収500万円以上、女性は20〜39歳", url: "https://ringbell-marriage.com/faq" },
  { name: "IBJメンバーズ（直営）", cond: "男性は25〜44歳で年収400万〜650万円以上（年齢・店舗別）、女性は20〜39歳で年収250万円以上。資産3,000万円以上の場合の例外あり", url: "https://www.loungemembers.com/faq" },
  { name: "nikoブライダル", cond: "男女とも20歳以上で、定職・定収入があり年収250万円以上", url: "https://www.niko-bridal.jp/plan" },
  { name: "セブン結婚相談所", cond: "男女とも20〜59歳", url: "https://seven-007.net/price/" },
  { name: "ウェルスマ", cond: "20歳以上65歳未満。男性は定職に就いていること", url: "https://www.wealsma.com/faq/" },
  { name: "エクセレンス青山", cond: "女性は21歳以上、男性は23歳以上", url: "https://www.excellence-aoyama.jp/nyukai.html" },
  { name: "マーズカフェ", cond: "20歳以上で定職があること", url: "https://marzcafe.com/qa/" },
  { name: "東京フォリパートナー", cond: "20歳以上（上限なし）。男性は安定した収入があること", url: "https://folli.jp/faq/" },
  { name: "P!っと縁結び", cond: "男女とも20歳以上。生活に経済的・身体的・精神的な支障がないこと", url: "https://pi-enmusubi.pipjapan.co.jp/faq" },
  { name: "ヒーローマリッジ", cond: "20歳以上の男性で、安定した収入があること", url: "https://heromarriage.jp/faq/" },
];

/** 申込数の表記が、自社サイトとIBJの相談所ページで異なる5社 */
const diffRows = [
  { name: "マーズカフェ", own: "月100件", ibj: "月200件", url: "https://www.ibjapan.com/area/tokyo/78300/" },
  { name: "Code For Marriage", own: "月100名", ibj: "月200件", url: "https://www.ibjapan.com/area/tokyo/57058/" },
  { name: "nikoブライダル", own: "月100名", ibj: "月200件", url: "https://www.ibjapan.com/area/osaka/71366/" },
  { name: "東京フォリパートナー（スーペリア）", own: "月100名（活動状況により増加可）", ibj: "月200件", url: "https://www.ibjapan.com/area/tokyo/70545/" },
  { name: "マリッジプロ", own: "月100件（無料で100件追加可）", ibj: "月200件", url: "https://www.ibjapan.com/area/tokyo/37284/" },
];

const groupRows = [
  { slug: "onet", name: "オーネット", ibj: "プランにより毎月10名または20名（10名のプランは入会3か月後から）", url: "https://onet.co.jp/service/entry/" },
  { slug: "partner-agent", name: "パートナーエージェント", ibj: "コミットメントコースは月30名。ほかの2コースはオプション", url: "https://www.p-a.jp/guide/course/" },
  { slug: "sunmarie", name: "サンマリエ（IBJグループ）", ibj: "追加するセットにより月10名・20名・30名", url: "https://www.sunmarie.co.jp/price/" },
  { slug: "musbell", name: "ムスベル", ibj: "月50名まで（地域による例外あり。一部の連盟は別途オプション）", url: "https://www.musbell.co.jp/price/" },
];

const pickRows = [
  { name: "出張面談に対応している", n: 1204 },
  { name: "シングルマザー・ファザーにおすすめ", n: 774 },
  { name: "お見合い料無料", n: 682 },
  { name: "IBJ AWARD 2026上期 受賞", n: 618 },
  { name: "オンラインで全国サポート対応", n: 476 },
  { name: "バツイチ・再婚に強い", n: 217 },
  { name: "20代割プランがある", n: 145 },
  { name: "カウンセラーが複数人在籍", n: 120 },
];
const pct = (n: number) => `${((n / AGENCIES) * 100).toFixed(1)}%`;

const TITLE = "IBJの結婚相談所・加盟店の選び方｜4,910社の共通点と15社の1年総額17.7万〜80.7万円";

export const metadata: Metadata = {
  title: TITLE,
  description: "IBJ加盟店は会員データベースが共通で、料金・申込数・面談・入会条件が店ごとに異なります。加盟14社と直営1社の1年総額を公式の料金で計算し、安い順に比較しました。IBJ AWARDの評価基準と、IBJ公式サイトでの探し方も紹介します。",
  alternates: { canonical: "/knowledge/ibj-kameiten/" },
};

const faqs = [
  {
    q: "IBJの加盟店はどこに入会しても、出会える相手は同じですか？",
    a: "検索できる会員データベースは共通です。IBJは、会員データベースはすべての加盟相談所で共有され、異なる加盟相談所の会員ともお見合いを組めると説明しています。ただし、1か月に申し込める人数とカウンセラーからの紹介の有無は、相談所とプランによって異なります。",
  },
  {
    q: "IBJ加盟店の料金はなぜ違うのですか？",
    a: `料金とサポートの内容を、相談所ごとに定めているためです。当サイトが確認した加盟14社では、お見合いを月1回とした場合の1年総額が${yen(total(kLo))}から${yen(total(kHi))}まで、約${kRatio}倍の差がありました（${CHECKED}確認）。面談の回数、お見合い料の有無、成婚料の金額が主な違いです。`,
  },
  {
    q: "IBJ AWARDを受賞している相談所を選べばよいですか？",
    a: "候補を絞る材料の一つになります。IBJは、入会数と成婚者数の実績、成婚主義の実践、コンプライアンスの遵守の3点を主な評価基準としています。一方、料金の安さやご自身との相性は、公表されている評価基準に含まれていません。料金と担当者の対応は、別に確認する必要があります。",
  },
  {
    q: "IBJメンバーズとIBJ加盟店の違いは何ですか？",
    a: `IBJメンバーズは、連盟を運営する株式会社IBJの直営店です。加盟店は、IBJの連盟に加盟して営業する相談所です。IBJメンバーズの1年総額は${yen(total(hi))}で、男性25〜44歳・女性20〜39歳などの入会条件があります。検索できる会員データベースは共通です。`,
  },
  {
    q: "何社くらい比較すればよいですか？",
    a: "IBJ公式サイトは、3社程度への問い合わせを勧めており、入会者の問い合わせは平均3.3回としています。同じ条件で比べられるように、1年総額、1か月の申込数、面談の回数、入会条件の4点を各社に確認する方法があります。",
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
  description: "IBJ加盟店で共通の点と店ごとに違う点を、IBJと15社の公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-25",
  dateModified: "2026-12-25",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/ibj-kameiten/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "IBJ加盟店の選び方", item: "https://mu-su-bi-ba.com/knowledge/ibj-kameiten/" },
  ],
};

const H2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const H3 = "text-base font-medium text-[#2C2C2C] pt-2";
const BODY = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const NOTE = "text-xs text-[#2C2C2C]/55";
const LINK = "text-[#A08447] underline";
const PILL = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const numTd = "px-4 py-3 text-[#2C2C2C]/75 whitespace-nowrap";
const nameTd = "px-4 py-3 text-[#2C2C2C]/75 min-w-[150px]";
const HEAD = "bg-[#FAF7F2] text-left";
const TR = "border-t border-[#E5DCCF] align-top";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

export default function KnowledgeIbjKameiten() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "IBJ加盟店の選び方" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          IBJの結婚相談所・加盟店の選び方：共通の点と、店ごとに違う点
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金・申込数・入会条件は、同日にIBJと各社の公式サイトで確認。総額と割合の計算は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />会員データベースは共通のため、料金・申込数・面談・入会条件で選びます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJの加盟相談所は<strong>4,910社</strong>、会員は<strong>{MEMBERS}</strong>です（会員数は2026年11月末時点）。どの加盟店でも、同じ会員データベースから相手を探せます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが確認した加盟{kamei.length}社の1年総額は、<strong>{yen(total(kLo))}〜{yen(total(kHi))}</strong>で約{kRatio}倍の差があります（お見合い月1回・1年で成婚した場合）。直営のIBJメンバーズは{yen(total(hi))}です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>1か月に申し込める人数は、最も安いプランどうしで比べても<strong>20名〜最大200名</strong>と異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>入会時の年齢の上限や年収の条件を設けている相談所があります。料金より先に、<strong>ご自身が入会条件に合うか</strong>を確認すると候補を絞れます。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={H2}>IBJ加盟店で共通の点と、店ごとに違う点</h2>
          <div className={BODY}>
            <p>
              IBJは株式会社IBJが運営する連盟で、加盟相談所が会員に直接サポートを提供します。IBJ公式サイトのよくある質問は、両者の違いを「出会える会員様のデータベースは共通ですが、サポート方針や雰囲気は各相談所によって異なります」と説明しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className={HEAD}><th className={th}>項目</th><th className={th}>共通の点（IBJ公式の記載）</th><th className={th}>店ごとに違う点</th></tr></thead>
                <tbody>
                  <tr className={TR}><td className={nameTd}>探せる相手</td><td className={td}>全加盟相談所の会員を検索でき、異なる相談所の会員ともお見合いできる</td><td className={td}>1か月の申込数、カウンセラーからの紹介人数、ほかの連盟の利用</td></tr>
                  <tr className={TR}><td className={nameTd}>入会条件</td><td className={td}>18歳以上の独身者。男性は一定の所得があること</td><td className={td}>年齢の下限・上限、年収の基準、審査の有無</td></tr>
                  <tr className={TR}><td className={nameTd}>提出書類</td><td className={td}>独身証明書・収入証明書・本人確認書類・現住所証明書など</td><td className={td}>女性の収入証明書を任意とする相談所がある</td></tr>
                  <tr className={TR}><td className={nameTd}>成婚の定義</td><td className={td}>すべての加盟相談所で「成婚＝婚約」</td><td className={td}>成婚料の金額と、契約書に定める発生条件</td></tr>
                  <tr className={TR}><td className={nameTd}>活動のルール</td><td className={td}>お見合いの成立後は原則として取り消せず、キャンセル料がかかる</td><td className={td}>面談の方法と回数、休会の条件、返金保証</td></tr>
                  <tr className={TR}><td className={nameTd}>料金</td><td className={td}>IBJ公式サイトに、加盟店共通の料金表は見当たらない</td><td className={td}>入会時の費用、月会費、お見合い料、成婚料</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              IBJは、成婚料が発生する場合として、婚前交渉、結婚の口約束・同居・同棲、お見合いの日から6か月を経過した交際、退会後にお見合い相手と結婚した場合の4つを挙げています。実際の契約では各社の会員規約が適用されるため、入会前に条文をご確認ください。詳しくは<Link href="/knowledge/seikonryou-taikaigo/" className={LINK}>退会後の成婚料</Link>で説明しています。
            </p>
            <p className={NOTE}>出典：IBJ<a href={IBJ_TOP} {...ext}>公式トップ</a>、<a href={IBJ_FAQ} {...ext}>よくある質問</a>、<a href={IBJ_INTRO} {...ext}>結婚相談所の特徴</a>、<a href={IBJ_AMOUNT} {...ext}>会員基盤と3つの出会い方</a>、<a href={IBJ_MANNERS} {...ext}>ルール＆マナー</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>IBJ加盟{kamei.length}社と直営1社の1年総額</h2>
          <div className={BODY}>
            <p>
              当サイトのレビュー対象24社のうち、IBJ会員の検索を基本プランの中心とする加盟{kamei.length}社と、直営のIBJメンバーズを比べました。1年総額は「入会時の費用＋月会費12か月＋成婚料」に、お見合い料12回分（月1回）と、交際成立1件の費用を加えた金額です。
            </p>
            <p>
              月ごとの会費を基準に各社で最も安いプランを使い、年齢の限定・乗り換え・地域などの条件がつくプランは除きました。並び順は1年総額の安い順です。提携の有無は並び順に影響しません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className={HEAD}><th className={th}>相談所・プラン</th><th className={th}>1年総額</th><th className={th}>入会時</th><th className={th}>月会費</th><th className={th}>お見合い料</th><th className={th}>成婚料</th><th className={th}>料金の出典</th></tr></thead>
                <tbody>
                  {sorted.map((r) => (
                    <tr key={r.slug} className={TR}>
                      <td className="px-4 py-3 text-[#2C2C2C]/75 min-w-[180px]"><Link href={`/review/${r.slug}/`} className={LINK}>{r.name}</Link><br /><span className="text-xs">{r.plan}</span></td>
                      <td className="px-4 py-3 font-medium text-[#2C2C2C] whitespace-nowrap">{yen(total(r))}</td>
                      <td className={numTd}>{yen(r.fee.initial)}</td>
                      <td className={numTd}>{yen(r.fee.monthly)}</td>
                      <td className={numTd}>{yen(r.omiai)}</td>
                      <td className={numTd}>{yen(r.fee.success)}</td>
                      <td className={numTd}><a href={r.url} {...ext}>公式</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li>男性の場合、エクセレンス青山はお見合い料が{yen(EXC_MALE_OMIAI)}のため{yen(excMale)}、マリッジプロは男性プランで{yen(base(MPRO_M))}です。</li>
              <li>Bridalチューリップは、交際成立1件につき{yen(tulip.kosai ?? 0)}がかかります。42歳以上の方は別のプランです。</li>
              <li>ベルロード縁結びサポートは、契約期間による割引があります。6ヶ月プラン（49,800円）を2回続けた場合の1年総額は{yen(30000 + 49800 * 2 + 80000)}です。</li>
              <li>セブン結婚相談所の総額には、1年ごとの更新料16,200円と、退会・成婚退会の手数料1,800円を含めていません。</li>
              <li>IBJメンバーズは1コースのみで、後述の入会条件を満たす方が対象です。</li>
            </ul>
            <h3 className={H3}>お見合い料の有無で順番が変わります</h3>
            <p>
              お見合い料が0円のプランは、15社中{freeOmiai}社でした。15社の表で月会費が最も安いBridalチューリップのAプラン（{yen(tulip.fee.monthly)}）は、お見合い料と交際成立時の費用を除くと{yen(base(tulip.fee))}ですが、お見合いを月1回とすると{yen(total(tulip))}になります。月会費だけで比べず、希望するお見合いの回数を入れて計算することが大切です。
            </p>
            <p className={NOTE}>出典：表内の各社公式料金ページ（{CHECKED}確認・税込）。写真撮影、オプション、休会、ほかの連盟の追加にかかる費用は含みません。24社全体の比較は<Link href="/compare/" className="underline">料金比較</Link>、お見合い料を除いた順位は<Link href="/compare/cheap/" className="underline">1年総額の比較</Link>に掲載しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>申込数と面談の違い</h2>
          <div className={BODY}>
            <p>上の表と同じプランについて、各社の公式サイトに記載された1か月の申込数の上限と、面談・相談の方法を並べました。順番は上の表と同じです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className={HEAD}><th className={th}>相談所</th><th className={th}>1か月の申込数</th><th className={th}>面談・相談</th></tr></thead>
                <tbody>
                  {sorted.map((r) => (
                    <tr key={r.slug} className={TR}><td className={nameTd}>{r.name}</td><td className="px-4 py-3 text-[#2C2C2C]/75 min-w-[130px]">{r.apply}</td><td className={td}>{r.meeting}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたプランでは、面談や紹介が少なくなる例があります。ウェルスマのマイペースプランは相談がLINEのみで、カウンセラーからの紹介はありません。同社のサポートプランでは、電話・ビデオ通話の相談と月3名の紹介が加わります。
            </p>
            <h3 className={H3}>自社サイトとIBJの相談所ページで、申込数の表記が異なる5社</h3>
            <p>
              IBJ公式サイトには、相談所ごとの紹介ページがあります。当サイトが相談所ページを確認できた13社のうち、同じプランの申込数を両方に掲載していたのは9社で、5社は表記が異なりました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-sm border border-[#E5DCCF]">
                <thead><tr className={HEAD}><th className={th}>相談所</th><th className={th}>自社の公式サイト</th><th className={th}>IBJの相談所ページ</th></tr></thead>
                <tbody>
                  {diffRows.map((r) => (
                    <tr key={r.name} className={TR}><td className={nameTd}>{r.name}</td><td className={td}>{r.own}</td><td className={td}><a href={r.url} {...ext}>{r.ibj}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              料金では、マーズカフェの入会時の費用が、自社サイトで110,000円、IBJの相談所ページで88,000円でした。IBJの相談所ページには「掲載している料金情報は最新ではない可能性があります」との注記があります。このページでは自社サイトの値を使いました。契約前に、最新の金額と申込数を書面でご確認ください。
            </p>
            <p className={NOTE}>出典：各社の公式料金ページ、ベルロード縁結びサポートの<a href="https://online.bell-road.com/" {...ext}>公式トップ</a>と<a href="https://online.bell-road.com/sitsu/" {...ext}>よくある質問</a>、IBJメンバーズの<a href="https://www.ibjapan.com/area/tokyo/23929/" {...ext}>新宿西口店のページ</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>入会条件の違い</h2>
          <div className={BODY}>
            <p>各社の公式サイトで年齢・収入の条件を確認できた{entryRows.length}社です。条件を満たしていても、審査により入会できない場合があります。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className={HEAD}><th className={th}>相談所</th><th className={th}>年齢・収入などの条件</th></tr></thead>
                <tbody>
                  {entryRows.map((r) => (
                    <tr key={r.name} className={TR}><td className={nameTd}><a href={r.url} {...ext}>{r.name}</a></td><td className={td}>{r.cond}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={NOTE}>出典：表内の各公式ページ（{CHECKED}確認）。いずれも独身であることが前提です。年齢別の傾向は<Link href="/knowledge/nyukai-nenrei/" className="underline">結婚相談所の入会年齢</Link>をご覧ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>目的別：どの条件なら候補になるか</h2>
          <div className={BODY}>
            <p>上の15社を、公式に記載された条件で分けました。成婚のしやすさを示すものではありません。</p>
            <ul className="list-disc pl-6 space-y-3">
              <li><strong>1年の費用を25万円以内に抑えたい方</strong>：セブン結婚相談所、ベルロード縁結びサポート、ウェルスマのマイペースプランが当てはまります。相談の方法が電話に対応しているか、紹介があるかをあわせて確認します。</li>
              <li><strong>お見合いの回数を増やしたい方</strong>：お見合い料が0円で、申込数が月100件以上のプランが候補です。リングベル、Code For Marriage、マリッジプロ、nikoブライダルが当てはまります。</li>
              <li><strong>面談を受けながら進めたい方</strong>：Bridalチューリップ、マーズカフェ、マリッジプロは、面談の回数を無制限または制限なしと案内しています。</li>
              <li><strong>50代以上の方</strong>：年齢の上限を先に確認します。セブン結婚相談所は59歳まで、ウェルスマは65歳未満、東京フォリパートナーは上限なしです。リングベルは男性49歳・女性39歳まで、IBJメンバーズは男性44歳・女性39歳までのため対象外です。</li>
              <li><strong>対象を絞った相談所を探している方</strong>：ヒーローマリッジは男性専門、Code For MarriageはITエンジニア専門です。</li>
              <li><strong>近くで対面の相談を受けたい方</strong>：15社に限らず、次に説明するIBJ公式サイトの地域別の検索をご利用ください。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>IBJ公式サイトでの探し方と、条件別の掲載社数</h2>
          <div className={BODY}>
            <p>
              IBJ公式サイトでは、都道府県・市区町村ごとに加盟相談所を検索できます。東京都の検索結果は795件でした。「IBJ AWARD受賞」「お見合い料が無料」「カウンセラーの性別」などで絞り込み、クチコミや成婚者エピソードの多い順に並べ替えられます。初期設定の「おすすめ順」の基準は、検索結果のページでは確認できませんでした。
            </p>
            <p>
              条件ごとの特集ページもあります。掲載社数と、加盟相談所4,910社に対する割合は次のとおりです。特集に載っていない相談所が、その条件に対応していないとは限りません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className={HEAD}><th className={th}>特集</th><th className={th}>掲載社数</th><th className={th}>4,910社に対する割合</th></tr></thead>
                <tbody>
                  {pickRows.map((r) => (
                    <tr key={r.name} className={TR}><td className={nameTd}>{r.name}</td><td className={numTd}>{r.n.toLocaleString("ja-JP")}社</td><td className={numTd}>{pct(r.n)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3 className={H3}>相談所ページで確認する項目</h3>
            <ol className="list-decimal pl-6 space-y-2">
              <li>料金プランの入会時初期費用・月会費・成婚料・お見合い料。自社サイトの金額と一致するかも確認します。</li>
              <li>1か月の「申込み」の件数と、「申受け」が無制限かどうか</li>
              <li>IBJ AWARDの受賞履歴と、最後に受賞した時期</li>
              <li>クチコミの件数と、低い評価の内容</li>
              <li>オンライン面談・出張面談への対応と、担当するカウンセラー</li>
            </ol>
            <p className={NOTE}>出典：IBJ<a href={IBJ_TOKYO} {...ext}>東京都の結婚相談所</a>、<a href={IBJ_PICKUP} {...ext}>特集から探す</a>（{CHECKED}確認）。割合は当サイトの計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>IBJ AWARDの評価基準と受賞の割合</h2>
          <div className={BODY}>
            <p>
              IBJ AWARDは、IBJが加盟相談所を半年ごとに表彰する制度です。主な評価基準は、入会数と成婚者数の実績、「成婚主義」の実践、コンプライアンスの遵守の3点です。審査では、実績の基準を満たした相談所について研修の参加状況やクレームの履歴を調べ、第三者を加えた審査員が受賞を決めます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className={HEAD}><th className={th}>部門</th><th className={th}>対象</th><th className={th}>2026年上期の受賞</th></tr></thead>
                <tbody>
                  <tr className={TR}><td className={nameTd}>PREMIUM</td><td className={td}>加盟から2年を超える相談所</td><td className={numTd}>547社／3,273社（16.7%）</td></tr>
                  <tr className={TR}><td className={nameTd}>BEST ROOKIE</td><td className={td}>加盟から2年以内の相談所</td><td className={numTd}>98社／1,524社（6.4%）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              IBJの相談所ページを確認できた13社のうち、2026年上期の受賞が表示されていたのは10社です。Bridalチューリップ、エクセレンス青山、マーズカフェ、P!っと縁結び、ヒーローマリッジ、東京フォリパートナー、nikoブライダル、マリッジプロ、流山おおたかの森結婚相談所、リングベルが該当します。ウェルスマは2023年下期が最後の受賞で、Code For MarriageとIBJメンバーズには受賞履歴の表示がありませんでした。
            </p>
            <p>
              受賞した10社の中でも、1年総額は{yen(total(find("ringbell")))}から{yen(total(find("folli-partner")))}まで差があります。受賞の基準となる具体的な入会数・成婚者数は、公式ページでは公表されていません。受賞の有無に加えて、料金とサポートの内容を確認することをおすすめします。
            </p>
            <p className={NOTE}>出典：<a href={IBJ_AWARD} {...ext}>IBJ AWARD公式ページ</a>、各社のIBJ相談所ページ（{CHECKED}確認）。特集ページの受賞相談所は618社で、受賞社数の合計645社とは一致しません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>直営店と、IBJ会員も検索できる大手相談所</h2>
          <div className={BODY}>
            <p>
              IBJ公式サイトは、IBJメンバーズ・サンマリエ・ZWEI（ツヴァイ）を「IBJ直営 結婚相談所」として案内しています。加盟店とは別に、大手の相談所でもIBJの会員を検索できる場合があります。ただし、IBJ会員に申し込める人数はコースによって限られます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className={HEAD}><th className={th}>相談所</th><th className={th}>IBJ会員の検索・申込みの上限</th></tr></thead>
                <tbody>
                  {groupRows.map((r) => (
                    <tr key={r.slug} className={TR}><td className={nameTd}><Link href={`/review/${r.slug}/`} className={LINK}>{r.name}</Link></td><td className={td}><a href={r.url} {...ext}>{r.ibj}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              オーネットは、IBJ会員と成婚した場合に220,000円の成婚料がかかり、オーネット会員どうしの成婚では0円です。IBJ以外の連盟との違いは<Link href="/knowledge/renmei/" className={LINK}>結婚相談所の連盟</Link>で説明しています。
            </p>
            <p className={NOTE}>出典：IBJ<a href={IBJ_FAQ} {...ext}>公式サイト（ページ下部の案内）</a>、表内の各公式ページ（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>確認できなかった情報</h2>
          <div className={BODY}>
            <ul className="list-disc pl-6 space-y-2">
              <li>4,910社すべての料金の平均・中央値。このページの金額は当サイトのレビュー対象15社のもので、IBJ加盟店全体を代表する値ではありません。</li>
              <li>加盟相談所ごとの成婚率を同じ基準で比べた公表値。</li>
              <li>IBJ AWARDの部門別の入会数・成婚者数の基準値。</li>
              <li>セブン結婚相談所とベルロード縁結びサポートの、IBJ公式サイトの相談所ページ。加盟は両社の公式サイトの記載で確認しました。</li>
              <li>Code For Marriage、Bridalチューリップ、流山おおたかの森結婚相談所、マリッジプロ、ベルロード縁結びサポートの、年齢・年収の入会条件。確認したページには記載がありませんでした。</li>
              <li>ツヴァイの現在の料金。公式サイトを閲覧できなかったため、このページには掲載していません。</li>
            </ul>
            <p>このページの記載は{CHECKED}時点のものです。ご契約の前に、各社の契約書面で最新の内容をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ibj-counselor/" className={PILL}>IBJのカウンセラーと担当変更</Link>
            <Link href="/knowledge/renmei/" className={PILL}>結婚相談所の連盟</Link>
            <Link href="/knowledge/how-to-choose/" className={PILL}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={PILL}>24社の料金比較</Link>
            <Link href="/compare/cheap/" className={PILL}>1年総額の比較</Link>
            <Link href="/knowledge/omiai-moshikomi/" className={PILL}>お見合いの申し込み件数</Link>
            <Link href="/knowledge/seikon-ritsu/" className={PILL}>成婚率の読み方</Link>
            <Link href="/knowledge/kakemochi/" className={PILL}>結婚相談所の掛け持ち</Link>
            <Link href="/knowledge/kaiyaku/" className={PILL}>解約・休会の条件</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>よくある質問</h2>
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

import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import A8Banner from "@/components/A8Banner";

// 2026-12-27 に両社の公式ページを直接取得して確認した値だけで作成（競合の文章・構成は不使用）。
// ■ サンマリエ https://www.sunmarie.co.jp/price/ （HTML 本文）
//   ベーシックサポート：入会金33,000円・初期活動費132,000円（税込）。安心セット＋82,500円、プレミアムセット＋132,297円（税込・セット価格）。
//   月会費18,700円・成婚料220,000円（税込・「成功報酬として一律」）。お見合い料0円。IBJS検索の申込可能数 10名/月（ベーシック）・20名/月（安心）・30名/月（プレミアム）。
//   乗り換え割 30,000円OFF。全国23店舗。会員数「IBJの加盟会員数を含みます。2025年8月実績（101,240名）」。
//   「1年以内の成婚率86.3%」※2023年1月〜2024年12月の成婚退会者実績（分母の記載なし）。
// ■ IBJメンバーズ https://www.loungemembers.com/price ・ /faq ・ /norikae
//   登録料33,000円・活動サポート費275,000円・月会費18,700円・成婚料275,000円（税込）。
//   入会資格：男性 年齢25〜44歳・年収基準あり／女性 年齢20〜39歳・年収基準あり。カウンセラー1人あたり約60人。IBJの登録会員数 約11万人（2026年9月時点）。
//   FAQ：休会は1か月単位で最長3か月（休会中の月会費なし）、中途退会時は活動サポート費の未活動分を返金、クーリングオフは契約書面受領日から8日以内。
//   のりかえ割：初期費用30,000円OFF・過去1年以内に他社結婚相談所で活動した方・他キャンペーンと併用不可・「IBJ加盟店からの乗り換えは対象外」。
//   料金ページ・FAQ にお見合い料の記載なし（/review/ibj-members/ と同じ扱い）。
// ■ 総額は当サイト計算：初期費用＋月会費×月数＋成婚料（オプション・お見合い料・割引は含まない）。
//   サンマリエ ベーシック 12か月 389,400／成婚込み 609,400、6か月 成婚込み 497,200。
//   IBJメンバーズ 12か月 532,400／成婚込み 807,400、6か月 成婚込み 695,200。差：12か月 143,000・成婚込み 198,000・6か月 198,000。
//   サンマリエ 安心セット 成婚込み12か月 691,900、プレミアム 741,697。

const CHECKED = "2026年12月27日";
const SUN_PRICE = "https://www.sunmarie.co.jp/price/";
const IBJM_PRICE = "https://www.loungemembers.com/price";
const IBJM_FAQ = "https://www.loungemembers.com/faq";
const IBJM_NORIKAE = "https://www.loungemembers.com/norikae";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

const SUN = { init: 165000, month: 18700, success: 220000 };
const IBJM = { init: 308000, month: 18700, success: 275000 };
const total = (p: { init: number; month: number; success: number }, months: number, withSuccess: boolean) =>
  p.init + p.month * months + (withSuccess ? p.success : 0);
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

type Row = { item: string; sun: string; ibjm: string };
const rows: Row[] = [
  { item: "初期費用", sun: "165,000円（入会金33,000円＋初期活動費132,000円・ベーシックサポート）", ibjm: "308,000円（登録料33,000円＋活動サポート費275,000円）" },
  { item: "月会費", sun: "18,700円", ibjm: "18,700円" },
  { item: "成婚料", sun: "220,000円", ibjm: "275,000円" },
  { item: "お見合い料", sun: "0円（料金ページに記載）", ibjm: "料金ページ・よくあるご質問に記載なし" },
  { item: "オプションのセット", sun: "安心セット＋82,500円、プレミアムセット＋132,297円", ibjm: "料金ページは1体系のみ" },
  { item: "会員検索での申し込み", sun: "IBJS検索で月10名（ベーシック）・20名（安心）・30名（プレミアム）", ibjm: "IBJ会員サイトで検索（料金ページに件数の記載なし）" },
  { item: "公表している会員数", sun: "101,240名（IBJの加盟会員数を含む・2025年8月実績）", ibjm: "約11万人（IBJの登録会員数・2026年9月時点）" },
  { item: "入会できる年齢", sun: "料金ページに記載なし", ibjm: "男性25〜44歳・女性20〜39歳（いずれも年収基準あり）" },
  { item: "担当の人数", sun: "料金ページに記載なし", ibjm: "カウンセラー1人あたり約60人" },
  { item: "乗り換えの割引", sun: "乗り換え割 30,000円OFF", ibjm: "のりかえ割 初期費用30,000円OFF（IBJ加盟店からの乗り換えは対象外）" },
  { item: "店舗", sun: "全国23店舗（料金ページの店舗一覧）", ibjm: "公式サイトの店舗案内を参照" },
];

const cases = [
  { label: "6か月で成婚退会した場合", m: 6, s: true },
  { label: "12か月活動（成婚なし）", m: 12, s: false },
  { label: "12か月で成婚退会した場合", m: 12, s: true },
];

const TITLE = "サンマリエとIBJメンバーズの違い｜同じIBJの会員から探す2社の料金差は1年成婚で198,000円";
const DESCRIPTION =
  "サンマリエとIBJメンバーズはどちらもIBJの会員約10万人から相手を探せます。2026年12月27日に両社の公式料金を確認したところ、月会費は同じ18,700円で、初期費用と成婚料の差により1年で成婚した場合の総額はサンマリエが198,000円低くなりました。入会条件・申込数・乗り換え割の違いも整理しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/compare/sunmarie-vs-ibj-members/" },
};

const faqs = [
  {
    q: "サンマリエとIBJメンバーズは、出会える会員が違いますか？",
    a: "どちらもIBJの会員から相手を探す仕組みです。サンマリエは料金ページで「IBJの加盟会員数を含みます。2025年8月実績（101,240名）」、IBJメンバーズは「約11万人（2026年9月時点 IBJの登録会員数）」と案内しています。時点が異なるため数字は一致しませんが、検索できる会員の母体は同じIBJです（2026年12月27日に両社の公式サイトで確認）。",
  },
  {
    q: "料金はどちらが安いですか？",
    a: "公式の料金で計算すると、サンマリエのほうが安くなります。月会費はどちらも18,700円ですが、初期費用（サンマリエ165,000円・IBJメンバーズ308,000円）と成婚料（220,000円・275,000円）が違うため、12か月で成婚退会した場合の総額はサンマリエ609,400円、IBJメンバーズ807,400円で、差は198,000円です（当サイト計算・税込）。サンマリエでオプションの安心セット（＋82,500円）を付けても691,900円です。",
  },
  {
    q: "IBJメンバーズに入会条件はありますか？",
    a: "IBJメンバーズの料金ページでは、男性は25〜44歳、女性は20〜39歳で、いずれも年収基準があると案内しています。サンマリエの料金ページには年齢や年収の条件の記載がないため、入会条件は無料カウンセリングで確認してください。",
  },
  {
    q: "サンマリエからIBJメンバーズに移る場合、のりかえ割は使えますか？",
    a: "IBJメンバーズののりかえ割（初期費用30,000円OFF）は、過去1年以内に他社の結婚相談所で活動した方が対象ですが、「IBJ加盟店からの乗り換えは対象外」と記載されています。サンマリエはIBJの会員検索を使う相談所のため、対象になるかどうかは無料カウンセリングで確認することをおすすめします。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function SunmarieVsIbjMembersPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "ホーム", href: "/" }, { name: "料金比較", href: "/compare/" }, { name: "サンマリエとIBJメンバーズを比較" }]} />

      <main className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl md:text-3xl font-light mb-4 tracking-wide text-[#2C2C2C]">
          サンマリエとIBJメンバーズの違い｜料金・入会条件・申込数を公式情報で比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金・条件は同日に両社の公式サイトで確認・税込）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest">結論：会員の母体は同じIBJで、違いは料金と入会条件です</h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>どちらも<strong>IBJの会員（約10万人）から相手を探せます</strong>。サンマリエは101,240名（2025年8月）、IBJメンバーズは約11万人（2026年9月）と案内しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>月会費は同じ18,700円です。<strong>初期費用と成婚料の差で、1年で成婚した場合の総額はサンマリエが{yen(total(IBJM, 12, true) - total(SUN, 12, true))}低く</strong>なります（当サイト計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJメンバーズは<strong>男性25〜44歳・女性20〜39歳で年収基準あり</strong>の審査制で、カウンセラー1人あたりの担当は約60人と公表しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>サンマリエは<strong>お見合い料0円</strong>と明記し、オプションのセットで月の申込数を10名から20名・30名に増やせます。</span></li>
          </ul>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-light mb-4 border-l-4 border-[#A08447] pl-4 tracking-widest">公式情報の比較表</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm border border-gray-100 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-[#F5F0EB]">
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">比較項目</th>
                  <th className="px-4 py-3 text-left font-medium text-[#A08447]">サンマリエ</th>
                  <th className="px-4 py-3 text-left font-medium text-[#A08447]">IBJメンバーズ</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.item} className="border-t border-gray-50 align-top">
                    <td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">{r.item}</td>
                    <td className="px-4 py-3 text-[#2C2C2C]/80">{r.sun}</td>
                    <td className="px-4 py-3 text-[#2C2C2C]/80">{r.ibjm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#2C2C2C]/55 mt-3 leading-relaxed">出典：<a href={SUN_PRICE} {...ext}>サンマリエ「料金コース・割引制度」</a>、<a href={IBJM_PRICE} {...ext}>IBJメンバーズ「料金・費用」</a>・<a href={IBJM_FAQ} {...ext}>「よくあるご質問」</a>・<a href={IBJM_NORIKAE} {...ext}>「他社のりかえ割」</a>（いずれも{CHECKED}確認・税込）。「記載なし」は、当サイトが確認したページに記載が見当たらなかったことを示します。</p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-light mb-4 border-l-4 border-[#A08447] pl-4 tracking-widest">活動期間別の総額の比較</h2>
          <div className="overflow-x-auto mb-3">
            <table className="w-full min-w-[560px] text-sm border border-gray-100 rounded-lg overflow-hidden">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">ケース</th>
                  <th className="px-4 py-3 text-center font-medium text-[#A08447]">サンマリエ（ベーシック）</th>
                  <th className="px-4 py-3 text-center font-medium text-[#A08447]">IBJメンバーズ</th>
                  <th className="px-4 py-3 text-center font-medium text-[#2C2C2C]">差</th>
                </tr>
              </thead>
              <tbody>
                {cases.map((c) => (
                  <tr key={c.label} className="border-t border-gray-50">
                    <td className="px-4 py-3 font-medium text-[#2C2C2C]/70">{c.label}</td>
                    <td className="px-4 py-3 text-center">{yen(total(SUN, c.m, c.s))}</td>
                    <td className="px-4 py-3 text-center">{yen(total(IBJM, c.m, c.s))}</td>
                    <td className="px-4 py-3 text-center">{yen(total(IBJM, c.m, c.s) - total(SUN, c.m, c.s))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-3">
            総額は「初期費用＋月会費×活動月数（＋成婚料）」の当サイトの試算です。月会費が同じため、<strong>差は活動期間にかかわらず初期費用の差143,000円が基本</strong>で、成婚退会するとさらに成婚料の差55,000円が加わります。サンマリエでオプションの安心セット（＋82,500円）を付けた場合、12か月で成婚退会したときの総額は{yen(total(SUN, 12, true) + 82500)}、プレミアムセット（＋132,297円）では{yen(total(SUN, 12, true) + 132297)}で、いずれもIBJメンバーズより低くなります。
          </p>
          <p className="text-xs text-[#2C2C2C]/55 leading-relaxed">※お見合い料・オプション・割引（両社の乗り換え割など）は含みません。IBJメンバーズは中途退会時に活動サポート費の未活動分を返金すると案内しており、途中で退会した場合の実際の負担は上の表と異なります。</p>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-light mb-4 border-l-4 border-[#A08447] pl-4 tracking-widest">料金以外の違い</h2>
          <div className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p><strong>入会の条件</strong>：IBJメンバーズは男性25〜44歳・女性20〜39歳で、男女とも年収基準があると料金ページに明記しています。同じページで「大手結婚相談所」は年齢20歳以上・年収基準なしと比較しており、入会の審査で会員層を絞る方針です。サンマリエの料金ページには入会条件の記載がありません。年齢の条件は<Link href="/knowledge/nyukai-nenrei/" className="text-[#A08447] underline">結婚相談所に入会できる年齢</Link>でも整理しています。</p>
            <p><strong>申し込みの件数</strong>：サンマリエはIBJの会員検索（IBJS検索）で申し込める人数を、ベーシックで月10名、安心セットで月20名、プレミアムセットで月30名としています。IBJメンバーズの料金ページとよくあるご質問には、月の申込件数の記載がありませんでした。申し込み件数の目安は<Link href="/knowledge/omiai-moshikomi/" className="text-[#A08447] underline">お見合いの申し込み</Link>のページをご覧ください。</p>
            <p><strong>休会・退会</strong>：IBJメンバーズは、1か月単位で最長3か月まで休会でき、休会中の月会費はかからないと案内しています。中途退会時は活動サポート費の未活動分を返金し、契約書面の受領日から8日以内はクーリングオフができます。解約時の扱いの一般的な考え方は<Link href="/knowledge/kaiyaku/" className="text-[#A08447] underline">結婚相談所の解約・返金</Link>で解説しています。</p>
            <p><strong>成婚率の表記</strong>：サンマリエは「1年以内の成婚率86.3%」（2023年1月〜2024年12月の成婚退会者実績）を掲載していますが、分母の記載はありません。成婚率は各社で定義が異なるため、<Link href="/knowledge/seikon-ritsu/" className="text-[#A08447] underline">成婚率の見方</Link>を参考に、無料カウンセリングで算出方法を確認することをおすすめします。</p>
          </div>
        </section>

        <section className="mb-10 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="text-lg font-medium text-[#A08447] mb-3 tracking-wider">サンマリエを検討したい方</h2>
            <ul className="space-y-2 text-sm text-[#2C2C2C]/70">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span>同じIBJの会員から、総額を抑えて相手を探したい方</li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span>お見合い料0円の明記を重視する方</li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span>オプションで月の申込数を増やしたい方</li>
            </ul>
            <p className="mt-4 text-sm"><Link href="/review/sunmarie/" className="text-[#A08447] underline">サンマリエの料金・特徴を詳しく見る</Link></p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-6">
            <h2 className="text-lg font-medium text-[#A08447] mb-3 tracking-wider">IBJメンバーズを検討したい方</h2>
            <ul className="space-y-2 text-sm text-[#2C2C2C]/70">
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span>年齢・年収の基準がある審査制の相談所で活動したい方</li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span>担当人数（1人あたり約60人）を公表している相談所を選びたい方</li>
              <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span>休会（最長3か月・月会費なし）を使う可能性がある方</li>
            </ul>
            <p className="mt-4 text-sm"><Link href="/review/ibj-members/" className="text-[#A08447] underline">IBJメンバーズの料金・特徴を詳しく見る</Link></p>
          </div>
        </section>

        <A8Banner ad="sunmarie" />

        <section className="mb-10">
          <h2 className="text-xl font-light mb-4 border-l-4 border-[#A08447] pl-4 tracking-widest">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="bg-white border border-gray-100 rounded-lg p-4">
                <summary className="font-medium text-[#2C2C2C] cursor-pointer">{f.q}</summary>
                <p className="text-sm text-[#2C2C2C]/70 mt-2 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-lg bg-[#FAF7F2] border border-gray-100 p-6">
          <h2 className="font-medium mb-3">関連ページ</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/compare/sunmarie-vs-musbell/" className="text-[#A08447] underline">サンマリエとムスベルを比較する</Link></li>
            <li><Link href="/compare/ibj-vs-musbell/" className="text-[#A08447] underline">IBJメンバーズとムスベルを比較する</Link></li>
            <li><Link href="/knowledge/ibj-kameiten/" className="text-[#A08447] underline">IBJの加盟店と直営店の違い</Link></li>
            <li><Link href="/compare/cheap/" className="text-[#A08447] underline">安い結婚相談所を1年総額で比較する</Link></li>
            <li><Link href="/compare/" className="text-[#A08447] underline">結婚相談所の料金比較（24社一覧）</Link></li>
          </ul>
        </section>
      </main>
    </>
  );
}

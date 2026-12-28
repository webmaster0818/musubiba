import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import FlowGuide from "@/components/FlowGuide";
import { yen } from "@/data/fees";
import { IBJ_MEMBERS_LABEL } from "@/data/ibj";

// 2026-12-03 新設：結婚相談所ハッピーカムカム（株式会社ハッピーカムカム・恵比寿／銀座の2サロン・IBJ加盟）のブランド単位の口コミ・評判（受け皿）。
// 店舗ページ（/agency/ 恵比寿・銀座）はGoogleマップの店舗データ中心で、ブランド全体の料金・成婚率の定義・退会規定・会社概要はここにまとめる。
// 店舗ページからは lib/agencies.ts の BRAND_REVIEWS で本ページへ導線を張る（同じ事実を店舗ページに複製しない）。
// 料金・成婚率・退会規定・会社概要は公式（1rankue.com の /system/・トップ・/faq/・/company/）で 2026-12-03 に確認。
// Googleマップの口コミ件数は Places API で 2026-12-03 に取得（恵比寿86件・銀座76件）。評価点は転記しない。
// 2026-12-17（12:00成長）: IBJ公式サイトの相談所ページ（加盟番号48385）を特定。料金5項目・成婚率・累計成婚の表記が一致することを確認し、
// クチコミ68件・エピソード1件、申込み数・支払い方法を追加。JM（jm-h.com）の件数と直近8件の傾向を当サイトで集計（評価点・本文は転記しない）。
// 同日、公式 1rankue.com は証明書の不一致で閲覧できなかったため、公式サイト由来の記載の確認日は 12/3 のまま据え置く。

// 2026-12-28（12:00成長）: 公式 1rankue.com の復旧を確認し、トップ・/system/・/qa/・/company/・/results/・/support/・/stick/・/nyukai/・両サロンページで再照合（料金・成婚率・退会規定・所在地は一致）。
// 年代別の成婚率・紹介人数・支払い方法（特商法表記）・中途解約の表記を追加。アドバイザー数は公式内で12名と17名が混在。JM の件数（264件）と直近8件を再集計。
// IBJ の相談所ページ（12/17）と Googleマップの件数（12/3）は再取得していないため確認日を据え置く。
const CHECKED = "2026年12月28日";
const GMAP_CHECKED = "2026年12月3日";
const IBJ_CHECKED = "2026年12月17日";
const IBJ_PAGE = "https://www.ibjapan.com/area/tokyo/48385/";
const JMH = "https://jm-h.com/kuchikomi-kamukamu";
const OFFICIAL = "https://www.1rankue.com";
const EBISU_SLUG = "結婚相談所ハッピーカムカム恵比寿サロン-7874";
const GINZA_SLUG = "結婚相談所ハッピーカムカム銀座サロン-becd";

export const metadata: Metadata = {
  title: "ハッピーカムカムの口コミ・評判と料金｜恵比寿・銀座・1年以内成婚率51.0%の定義【2026年12月確認】",
  description:
    "結婚相談所ハッピーカムカム（恵比寿・銀座）の口コミ・評判と料金を公式サイトとIBJの相談所ページで確認しました。入会金88,000円・月会費16,500円・成婚料242,000円（税込）、1年以内成婚率51.0%の定義、退会規定、両サロンの口コミ件数を整理しています。",
  alternates: { canonical: "/review/happy-comecome/" },
};

const fee = { admission: 88000, registration: 33000, omiai: 11000, monthly: 16500, success: 242000 };
const initial = fee.admission + fee.registration;
const yearTotal = initial + fee.monthly * 12 + fee.omiai * 6 + fee.success;

const faqs = [
  {
    q: "ハッピーカムカムの口コミ・評判はどうですか？",
    a: "2026年12月3日に当サイトがGoogleマップの掲載情報を取得したところ、口コミ件数は恵比寿サロン86件・銀座サロン76件でした。IBJ公式サイトの相談所ページにはクチコミ68件、結婚相談所の口コミサイト「JM」には264件が掲載されています（IBJは2026年12月17日、JMは12月28日確認）。JMの直近8件では、6件が担当者のサポートや連絡の速さを評価する一方、連絡の遅さや急な入金依頼に触れた投稿も1件ありました。料金は月会費16,500円・成婚料242,000円と、当サイトが料金を掲載している相談所の中では高めの水準のため、公式が示す成婚率の定義とあわせて判断することをおすすめします。",
  },
  {
    q: "ハッピーカムカムの料金は総額いくらですか？",
    a: "公式サイトの料金（税込・2026年12月28日確認）は、入会金88,000円・登録料33,000円（初回のみ）・月会費16,500円・お見合い料11,000円/件・成婚料242,000円の1プランです。公式は在籍10か月・お見合い6件の場合の総額例を約594,000円としています。当サイトで12か月・お見合い6件として計算すると約627,000円です。",
  },
  {
    q: "1年以内成婚率51.0%はどのように計算されていますか？",
    a: "公式サイトでは「2024年4月1日〜2025年3月31日にご入会された方のうち、1年以内に成婚退会された方の割合」と注記されています。入会者を分母にした数値で、退会者を分母にする成婚率とは算出方法が異なります。あわせて、成婚まで平均10か月、累計2,800組（成婚退会者の全体数）、成婚者の平均お見合い回数6件と記載されています（2026年12月28日確認）。",
  },
  {
    q: "ハッピーカムカムの退会方法と違約金を教えてください",
    a: "公式FAQでは、契約期間（2年間）中いつでも退会でき、退会に必要な金額はないと記載されています。毎月10日17時までに申し出ると当月末日に退会となります。マル適マーク（CMS）を取得しており、その基準に沿った退会ポリシーとされています。一方、会社概要ページの特定商取引法の表記には、中途解約の返金額・違約金等は法令と契約内容にもとづき精算すると記載されています。契約前に契約書面で精算方法をご確認ください（2026年12月28日確認）。",
  },
  {
    q: "ハッピーカムカムに年齢制限はありますか？",
    a: "公式サイトでは、年齢によって入会を制限しておらず、これまで23〜80歳の方の成婚実績があると記載されています。サービスの質を保つため、月の新規入会者を50名に絞っているとも案内されています（2026年12月28日確認）。",
  },
  {
    q: "ハッピーカムカムの年代別の成婚率は公表されていますか？",
    a: "公式サイトの「会員データと成婚実績」には、30代男性69%・30代女性55%、40代男性49%・40代女性37%などの年代別の成婚率が掲載されています（2024年1月時点）。算出方法と各年代の人数は記載されていません。また、公式の「よくある質問」では年代別の成婚率の割合は非公開と説明されており、公式サイト内で記載が分かれています（2026年12月28日確認）。",
  },
  {
    q: "ハッピーカムカムでは月に何人までお見合いを申し込めますか？",
    a: "IBJの相談所ページでは、申込みは月100件まで、申受けは無制限と記載されています。公式サイトでは、アドバイザーからの紹介は1か月平均2〜30人で、申し込んだ全員に推薦を付けて取り次ぐと案内されています（2026年12月28日確認）。お見合い料は1件11,000円のため、成立した件数に応じて費用が増えます。支払い方法は、IBJの相談所ページ（2026年12月17日確認）では振込・口座振替・現金、公式の特定商取引法の表記では銀行振込・クレジットカード決済と記載されています。",
  },
  {
    q: "恵比寿サロンと銀座サロンのどちらで相談できますか？",
    a: "無料相談は恵比寿サロン（渋谷区広尾・恵比寿駅と広尾駅から徒歩6分ほど）、銀座サロン（中央区銀座4丁目・東銀座駅徒歩1分）、オンライン（Zoom）で受けられます。相談予約の電話は年中無休・8時〜22時です。無料相談は2時間程度と案内されています（2026年12月28日確認）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "ハッピーカムカムの口コミ・評判", item: "https://mu-su-bi-ba.com/review/happy-comecome/" },
  ],
};

const H2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const P = "text-sm text-[#2C2C2C]/80 leading-relaxed mb-4";
const NOTE = "text-xs text-[#2C2C2C]/55 leading-relaxed";
const TD = "p-3 border-b border-[#E5DCCF] align-top leading-relaxed";

export default function HappyComecomeReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "ハッピーカムカム" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          ハッピーカムカムの口コミ・評判と料金｜恵比寿・銀座の仲人型結婚相談所
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金・成婚実績・退会規定・会社概要は同日に<a href={`${OFFICIAL}/`} target="_blank" rel="noopener noreferrer" className="underline">公式サイト</a>、<a href={IBJ_PAGE} target="_blank" rel="noopener noreferrer" className="underline">IBJの相談所ページ</a>は{IBJ_CHECKED}に確認）／当ページは提携広告（PR）を含みます</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />ハッピーカムカムの特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんな相談所か</strong>：東京の恵比寿・銀座にサロンを置くIBJ加盟の仲人型結婚相談所です。運営は株式会社ハッピーカムカム（2002年設立）で、アドバイザーがお相手を厳選して紹介する「時短婚活®」を掲げています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>実績</strong>：<strong>1年以内成婚率51.0%</strong>（2024年4月〜2025年3月の入会者のうち1年以内に成婚退会した割合）、成婚まで平均10か月、累計2,800組と公表しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：初期費用121,000円（入会金＋登録料）、月会費16,500円、お見合い料11,000円/件、成婚料242,000円（税込）の1プランです。1年で成婚した場合の総額目安は<strong>約62.7万円</strong>（当サイト計算）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>口コミ・評判</strong>：Googleマップに計162件（恵比寿86件・銀座76件・2026年12月3日取得）、IBJ公式サイトに68件、口コミサイト「JM」に264件が掲載されています。担当者のサポートを評価する声が多く、費用面では評価が分かれます（<a href="#reviews" className="underline text-[#A08447]">詳細</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：費用よりも、少ないお見合い回数で早く成婚することを重視する方、都内のサロンで対面の相談を受けたい方に適しています。</span></li>
          </ul>
          <p className={`${NOTE} mt-4`}>※本ページの料金・実績は、公式サイト（{CHECKED}確認）とIBJの相談所ページ（{IBJ_CHECKED}確認）の公表情報にもとづきます。ご利用前に、公式サイトおよび無料相談にて最新の料金・契約条件をご確認ください。</p>
        </div>

        <section className="mb-12">
          <h2 className={H2}>ハッピーカムカムの基本情報</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["運営会社", "株式会社ハッピーカムカム（代表取締役社長 峰尾晋一・2002年8月8日設立・資本金1,000万円）"],
                  ["本社", "東京都港区虎ノ門4-3-20 神谷町MTビル14F"],
                  ["サロン", "恵比寿サロン（渋谷区広尾1-9-19 FLEG広尾FUSE 501）・銀座サロン（中央区銀座4-13-8 ソフィアスクエア銀座404）"],
                  ["タイプ・加盟連盟", `仲人型（担当制＋男女チームのサポート）・IBJ加盟店。お相手探しはIBJの会員が対象（IBJ全体 ${IBJ_MEMBERS_LABEL}）`],
                  ["アドバイザー", "12名（公式トップのアドバイザー紹介と料金ページの記載）。サポート内容のページには「17名在籍」とあり、公式サイト内で人数が異なります"],
                  ["認証", "マル適マーク（CMS）取得"],
                  ["お見合いの申込み", "申込みは月100件まで・申受けは無制限。申し込んだ全員に、アドバイザーが推薦を付けて取り次ぎ"],
                  ["お相手の紹介", "1か月平均2〜30人・最大100人。会員が自分で検索することも可能"],
                  ["会員の年代", "女性は30代前半〜40代前半、男性は30代後半〜40代後半が多い（公式「よくある質問」）。同じ回答に「女性は20代半ば〜33歳くらいが圧倒的に多い」との説明もあり、記載が分かれています"],
                  ["月会費に含まれるもの", "お見合いの申込み・システム利用・カウンセリング・コンシェルジュ（会員制の店や予約の手配など）"],
                  ["支払い方法", "公式の特定商取引法の表記は銀行振込・クレジットカード決済。IBJの相談所ページは振込・口座振替・現金"],
                  ["対応地域", "日本全国・オンライン面談可能（IBJの相談所ページ）"],
                  ["受付", "相談予約の電話は年中無休 8:00〜22:00。無料相談はサロンまたはオンライン（Zoom）"],
                  ["入会の受け入れ", "月の新規入会者を50名に限定。年齢・学歴などの条件による審査基準は設けていないとしつつ、成婚へ導けるかを無料相談で判断すると記載"],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th className={`${TD} text-left bg-[#FAF7F2] font-medium w-[28%]`}>{k}</th>
                    <td className={TD}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            出典：<a href={`${OFFICIAL}/company/`} target="_blank" rel="noopener noreferrer" className="underline">公式「会社概要」</a>／<a href={`${OFFICIAL}/system/`} target="_blank" rel="noopener noreferrer" className="underline">システム・料金</a>／<a href={`${OFFICIAL}/qa/`} target="_blank" rel="noopener noreferrer" className="underline">よくある質問</a>／<a href={`${OFFICIAL}/`} target="_blank" rel="noopener noreferrer" className="underline">公式トップ</a>／<a href={`${OFFICIAL}/support/`} target="_blank" rel="noopener noreferrer" className="underline">サポート内容</a>／<a href={`${OFFICIAL}/nyukai/`} target="_blank" rel="noopener noreferrer" className="underline">ご入会方法</a>（{CHECKED}確認）／<a href={IBJ_PAGE} target="_blank" rel="noopener noreferrer" className="underline">IBJ「ハッピーカムカム」</a>（加盟番号48385・{IBJ_CHECKED}確認）。公式トップでは加盟連盟の会員数を「10万人（2026年3月時点）」と記載しています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>ハッピーカムカムの料金と総額の目安</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["入会金", yen(fee.admission)],
                  ["登録料（初回のみ）", yen(fee.registration)],
                  ["月会費", `${yen(fee.monthly)}（お見合い申込費用・システム利用料・カウンセリング・コンシェルジュ利用料を含む）`],
                  ["お見合い料", `${yen(fee.omiai)}／件`],
                  ["成婚料", yen(fee.success)],
                  ["公式の総額例", "約594,000円（在籍10か月・お見合い6件＝当社平均で計算した例）"],
                  ["1年で成婚した場合（当サイト計算）", `約${yen(yearTotal)}（${yen(initial)}＋${yen(fee.monthly)}×12＋${yen(fee.omiai)}×6件＋${yen(fee.success)}）`],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th className={`${TD} text-left bg-[#FAF7F2] font-medium w-[32%]`}>{k}</th>
                    <td className={TD}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            ※すべて税込で、公式「<a href={`${OFFICIAL}/system/`} target="_blank" rel="noopener noreferrer" className="underline">システム・料金</a>」の「アガペAコース（1プランのみ）」の表記です（{CHECKED}確認）。<a href={IBJ_PAGE} target="_blank" rel="noopener noreferrer" className="underline">IBJの相談所ページ</a>でも、入会時初期費用121,000円・月会費16,500円・お見合い料11,000円・成婚料242,000円（税込）と同額です（{IBJ_CHECKED}確認）。同ページには期間限定の特典の案内がありますが、内容が変わるため本ページには掲載していません。公式は、1年間の活動費用の業界相場を約32万〜45万円（2025年度「IBJ成婚白書」をもとに同社が算出）とし、同社は約50万〜60万円と説明しています（いずれも活動期間10か月の場合）。成婚率は業界平均29.7%に対し同社51.0%と並べていますが、業界平均の算出方法は記載がないため、同じ基準の比較とは限りません。初期費用・月会費・成婚料の相場は<Link href="/knowledge/cost/" className="underline">結婚相談所の料金相場</Link>で整理しています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>成婚実績の数値と定義</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="text-left p-3 border-b border-[#E5DCCF]">公表値</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">公式の注記・定義</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={TD}>1年以内成婚率 51.0%</td><td className={TD}>2024年4月1日〜2025年3月31日に入会した方のうち、1年以内に成婚退会した方の割合（分母は入会者）</td></tr>
                <tr><td className={TD}>成婚まで平均10か月</td><td className={TD}>算出期間の注記なし</td></tr>
                <tr><td className={TD}>累計2,800組</td><td className={TD}>成婚退会した方の全体数</td></tr>
                <tr><td className={TD}>平均お見合い回数6件／初回お見合いまで平均33日</td><td className={TD}>成婚した方の平均お見合い回数／契約から初回お見合いまでの平均日数。公式の料金ページは「平均5〜6人」、サポート内容のページは「平均5〜6回」、IBJの相談所ページは「平均5回」と記載され、表記に幅があります</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-base font-medium mb-3 text-[#2C2C2C]">年代別の成婚率（公式の公表値・2024年1月時点）</h3>
          <div className="overflow-x-auto mb-4">
            <table className="w-full text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  {["年代", "男性", "女性"].map((h) => <th key={h} className="text-left p-3 border-b border-[#E5DCCF]">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[["20代", "67%", "64%"], ["30代", "69%", "55%"], ["40代", "49%", "37%"], ["50代", "24%", "76%"]].map((r) => (
                  <tr key={r[0]}>{r.map((c, i) => <td key={i} className={TD}>{c}</td>)}</tr>
                ))}
                <tr><td className={TD}>60代</td><td className={TD} colSpan={2}>32%（男女の区分なし）</td></tr>
              </tbody>
            </table>
          </div>
          <p className={P}>
            男女とも40代は30代より低く、40代女性は37%です。ただし、算出方法と各年代の人数は記載されておらず、1年以内成婚率51.0%とは時点も異なります。50代女性の76%のように年代の傾向と離れた値もあるため、目安としてご覧ください。公式の「よくある質問」には、年代別の成婚率の割合は非公開との説明も残っています。無料相談では、ご自身の年代の直近の成婚率と人数を確認しておくことをおすすめします。
          </p>
          <p className={NOTE}>
            出典：<a href={`${OFFICIAL}/`} target="_blank" rel="noopener noreferrer" className="underline">公式トップ</a>・<a href={`${OFFICIAL}/results/`} target="_blank" rel="noopener noreferrer" className="underline">会員データと成婚実績</a>・<a href={`${OFFICIAL}/qa/`} target="_blank" rel="noopener noreferrer" className="underline">よくある質問</a>（{CHECKED}確認）。成婚率は相談所ごとに分母（入会者・退会者・在籍者）が異なるため、他社の数値と単純に比較できません。算出方法の違いは<Link href="/knowledge/seikon-ritsu/" className="underline">成婚率の見方</Link>で解説しています。
          </p>
        </section>

        <section className="mb-12" id="reviews">
          <h2 className={H2}>ハッピーカムカムの口コミ・評判（掲載状況）</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="text-left p-3 border-b border-[#E5DCCF]">媒体</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">口コミ件数</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">当サイトの店舗ページ</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className={TD}>Googleマップ（恵比寿サロン）</td><td className={TD}>86件</td><td className={TD}><Link href={`/agency/${encodeURIComponent(EBISU_SLUG)}/`} className="text-[#A08447] underline">恵比寿サロンの店舗ページ</Link></td></tr>
                <tr><td className={TD}>Googleマップ（銀座サロン）</td><td className={TD}>76件</td><td className={TD}><Link href={`/agency/${encodeURIComponent(GINZA_SLUG)}/`} className="text-[#A08447] underline">銀座サロンの店舗ページ</Link></td></tr>
                <tr><td className={TD}><a href={IBJ_PAGE} target="_blank" rel="noopener noreferrer" className="underline">IBJ公式サイト（相談所ページ）</a></td><td className={TD}>クチコミ68件・成婚者エピソード1件</td><td className={TD}>－</td></tr>
                <tr><td className={TD}><a href={JMH} target="_blank" rel="noopener noreferrer nofollow" className="underline">JM（結婚相談所の口コミサイト）</a></td><td className={TD}>264件</td><td className={TD}>－</td></tr>
                <tr><td className={TD}><a href={`${OFFICIAL}/voice/`} target="_blank" rel="noopener noreferrer" className="underline">公式サイト「成婚者の喜びの声」</a></td><td className={TD}>体験談・成婚者の手紙を掲載</td><td className={TD}>－</td></tr>
              </tbody>
            </table>
          </div>
          <h3 className="text-base font-medium mb-3 text-[#2C2C2C]">直近の口コミで触れられている内容（JMの8件を当サイトで分類）</h3>
          <p className={P}>
            口コミサイト「JM」の最新8件（2026年2月17日〜12月17日の投稿・{CHECKED}確認）を、触れられている内容ごとに数えました。1件の投稿が複数の項目に該当する場合があります。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
              <thead><tr className="bg-[#FAF7F2]"><th className="text-left p-3 border-b border-[#E5DCCF]">内容</th><th className="text-left p-3 border-b border-[#E5DCCF]">件数</th></tr></thead>
              <tbody>
                {[
                  ["担当者のサポート・助言、連絡の速さを評価", "6件"],
                  ["成婚退会（成婚）に至ったと記載", "5件"],
                  ["連絡の遅さ・急な入金依頼に戸惑った", "1件"],
                  ["男性側の負担が大きい料金の仕組みに違和感", "1件"],
                ].map((r) => (
                  <tr key={r[0]}>{r.map((c) => <td key={c} className={TD}>{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={P}>
            同サイトが2026年11月15日時点の260件を分析した結果でも、サポート・カウンセラーに関する意見は89.1%が肯定的である一方、料金・費用対効果では肯定的な意見が29.7%、否定的な意見が45.3%とされています。無料相談では、お見合いの件数を含めた総額と、担当者との連絡方法・返信の目安を確認しておくことをおすすめします。
          </p>
          <p className={P}>
            公式サイトでは、無料相談に2時間程度かけて要望を聞くこと、無料相談で無理に入会を勧めないこと、専任の担当者と男女のアドバイザーがチームでサポートすることを特徴としています。一方、月会費16,500円・お見合い料11,000円/件・成婚料242,000円は、当サイトが料金を掲載している相談所の中でも高めの水準です。費用と、公表されている成婚率・活動期間の両方を踏まえてご検討ください。
          </p>
          <p className={NOTE}>
            ※Googleマップの件数は当サイトが Google Places API で{GMAP_CHECKED}に取得した値です（店舗ページの数値は2026年8月18日取得のため、件数が異なります）。IBJ公式サイトの件数は{IBJ_CHECKED}、JMの件数は{CHECKED}時点で、口コミの本文は転載せず内容のみを分類しています。当サイトでは各媒体の評価点は転記していません。公式サイトの体験談は相談所が掲載している声です。
          </p>
        </section>

        <FlowGuide name="ハッピーカムカム" initialFee="121,000円（入会金88,000円＋登録料33,000円・税込）" monthlyFee="16,500円（税込）" matchingFee="242,000円（税込）" />

        <A8Banner ad="happycomecome" />

        <section className="mb-12">
          <h2 className={H2}>よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="group bg-[#FAFAF8] rounded-xl border border-gray-100">
                <summary className="cursor-pointer px-6 py-4 font-normal text-[#2C2C2C] flex items-center justify-between tracking-wider">
                  <span className="pr-4">{f.q}</span>
                  <span className="text-[#A08447] text-xl group-open:rotate-45 transition-transform shrink-0">+</span>
                </summary>
                <div className="px-6 pb-4 text-sm text-[#2C2C2C]/60 leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/tokyo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">東京の結婚相談所</Link>
            <Link href="/review/marriage-pro/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">マリッジプロ（新宿・IBJ加盟）</Link>
            <Link href="/review/excellence-aoyama/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">エクセレンス青山</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">料金比較（確認日記載）</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>出典</h2>
          <ul className="space-y-2 text-xs text-[#2C2C2C]/65 leading-relaxed">
            <li>・結婚相談所ハッピーカムカム 公式サイト「トップ」「システム・料金」「よくある質問」「会社概要」「会員データと成婚実績」「サポート内容」「ご入会方法」「恵比寿サロン」「銀座サロン」（1rankue.com・{CHECKED}確認）</li>
            <li>・IBJ公式サイト「ハッピーカムカム」（加盟番号48385・{IBJ_CHECKED}確認）</li>
            <li>・JM「ハッピーカムカムの口コミと評判」（jm-h.com・{CHECKED}確認）</li>
            <li>・Googleマップの口コミ件数：当サイトが Google Places API で取得（{GMAP_CHECKED}）</li>
          </ul>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

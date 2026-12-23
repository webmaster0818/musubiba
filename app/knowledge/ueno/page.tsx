import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-11-29 確認）。
// ・台東区「結婚を考えている方へ」（ページID 746367390、2021年10月15日更新）：区のページは東京都の結婚支援ポータルサイト（TOKYOふたりSTORY）を案内する内容。問い合わせ 企画課 03-5246-1012
// ・台東区が運営する結婚相談・婚活イベント・新婚世帯向けの家賃補助の案内が確認できないこと：2026-11-29 に当サイトが台東区公式サイト（「結婚・離婚」ライフイベント、「相談窓口」、住宅関連ページを含む）を確認した範囲（本文では「確認できませんでした（2026年11月29日時点）」と表記）
// ・地域少子化対策重点推進交付金を活用した令和8年度の区市町村実施事業に台東区の掲載がないこと（区部は品川区・大田区・世田谷区・北区・板橋区・練馬区・江戸川区）：東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）
// ・台東区の婚姻件数・離婚件数（平成26年〜令和5年、資料：東京都「人口動態統計」）：台東区次世代育成支援計画（第三期）第2章（PDF）。増減は当サイト算出
// ・新婚家庭家賃補助（平成2年7月〜平成8年度）・後継の定住促進施策（マイホーム取得支援・ファミリー世帯家賃支援など）は平成24年度で新規募集を終了・令和5年の区民アンケートで若年夫婦世帯の約70％が住み替えを希望：台東区住宅マスタープラン（令和7年3月）本編（PDF）
// ・都営住宅の毎月募集に「結婚予定者向」などがあること：台東区「住宅総合ガイドブック」（2026年版、PDF）
// ・婚姻届の届出先・夜間休日受付窓口（区役所1階）・問い合わせ 戸籍住民サービス課届出担当 03-5246-1162：台東区「婚姻届」（2024年4月1日更新）
// ・台東区・特別区部・全国の年齢別未婚者数・配偶関係不詳：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）・未婚者数の合計・男女差・不詳の割合は当サイト算出
// ・TOKYO縁結びの入会条件・登録料11,000円（2年間）・累計入会申込数約42,000人（令和8年11月15日時点）：TOKYOふたりSTORY「AIマッチングシステム」。男女比（男性61%・女性39%）：同「会員データ」（PDF）
// ・お試し結婚相談（令和8年6月8日〜令和9年1月31日・定員888人（毎月111人・先着順））：東京都 報道発表（2026年5月25日）
// ・台東区内の相談所：当サイトの相談所データベース data-agencies-tokyo.json（Googleマップの公開情報、2026年8月18日取得）。所在地が台東区の相談所は3件（上野2丁目・上野3丁目・蔵前1丁目）で、いずれも口コミ3件未満のため個別ページなし
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const TAITO_KEKKON_URL = "https://www.city.taito.lg.jp/kurashi/soudan/ketukon.html";
const TAITO_LIFE_URL = "https://www.city.taito.lg.jp/lifeevent/kekkon.html";
const TAITO_KONIN_URL = "https://www.city.taito.lg.jp/kurashi/todokede/koseki/kosekitodokede/konin.html";
const JISEDAI_URL = "https://www.city.taito.lg.jp/kosodatekyouiku/kosodate/mokutei/torikumi/keikaku/publiccomment.html";
const JISEDAI_CH2_URL = "https://www.city.taito.lg.jp/kosodatekyouiku/kosodate/mokutei/torikumi/keikaku/publiccomment.files/keikakusyo_2.pdf";
const MASTERPLAN_URL = "https://www.city.taito.lg.jp/kenchiku/jutaku/sumaikeikaku/keikaku/masterplan.html";
const MASTERPLAN_PDF_URL = "https://www.city.taito.lg.jp/kenchiku/jutaku/sumaikeikaku/keikaku/masterplan.files/honpen0703.pdf";
const GUIDEBOOK_URL = "https://www.city.taito.lg.jp/kenchiku/jutaku/sumai/housing_guidebook.files/2026jyuutakuguidebook.pdf";
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_DATA_URL = `${FS}/ai-matching/file/enmusubi_data.pdf`;
const PRESS_OTAMESHI_URL = "https://www.metro.tokyo.lg.jp/information/press/2026/05/2026052504";

// 台東区次世代育成支援計画（第三期）第2章「婚姻件数・離婚件数の推移」（資料：東京都「人口動態統計」）
const marriages = [
  { year: "平成26年", kon: "1,621", rikon: "376" },
  { year: "平成27年", kon: "1,624", rikon: "452" },
  { year: "平成28年", kon: "1,721", rikon: "382" },
  { year: "平成29年", kon: "1,692", rikon: "352" },
  { year: "平成30年", kon: "1,788", rikon: "382" },
  { year: "令和元年", kon: "1,921", rikon: "397" },
  { year: "令和2年", kon: "1,719", rikon: "309" },
  { year: "令和3年", kon: "1,665", rikon: "329" },
  { year: "令和4年", kon: "2,029", rikon: "331" },
  { year: "令和5年", kon: "2,069", rikon: "327" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", tM: "71.4%", tF: "59.8%", kuM: "77.0%", kuF: "69.5%", jpM: "72.9%", jpF: "62.4%" },
  { age: "30〜34歳", tM: "47.4%", tF: "37.5%", kuM: "48.7%", kuF: "40.9%", jpM: "47.4%", jpF: "35.2%" },
  { age: "35〜39歳", tM: "35.8%", tF: "27.8%", kuM: "34.0%", kuF: "27.6%", jpM: "34.5%", jpF: "23.6%" },
  { age: "40〜44歳", tM: "31.7%", tF: "25.2%", kuM: "28.3%", kuF: "23.3%", jpM: "29.1%", jpF: "19.4%" },
  { age: "45〜49歳", tM: "31.4%", tF: "26.6%", kuM: "27.5%", kuF: "22.5%", jpM: "27.2%", jpF: "17.6%" },
];

// 同表の台東区の未婚者数（国籍総数・人）。差は当サイト算出
const singles = [
  { age: "25〜29歳", m: "4,145", f: "3,596", diff: "549" },
  { age: "30〜34歳", m: "3,037", f: "2,464", diff: "573" },
  { age: "35〜39歳", m: "2,467", f: "1,823", diff: "644" },
  { age: "40〜44歳", m: "2,246", f: "1,742", diff: "504" },
  { age: "45〜49歳", m: "2,380", f: "2,006", diff: "374" },
];

export const metadata: Metadata = {
  title: "上野で結婚相談所を探す方へ｜台東区の婚活事業の状況、区の婚姻件数（令和5年2,069件）と年代別未婚率",
  description:
    "上野（台東区）で結婚相談所を探す方向けに、台東区の結婚支援の状況、区の婚姻件数（令和5年2,069件）、国勢調査から算出した台東区の年代別未婚率、TOKYO縁結びと民間22社の費用を整理しています。",
  alternates: { canonical: "/knowledge/ueno/" },
};

const faqs = [
  {
    q: "上野のある台東区に、区営の結婚相談所や婚活イベントはありますか？",
    a: "2026年11月29日に当サイトが台東区公式サイトを確認した範囲では、区が独身の方にお相手を紹介する結婚相談や、区が主催する婚活イベントの案内は確認できませんでした。区の「結婚を考えている方へ」のページは、東京都の結婚支援ポータルサイト「TOKYOふたりSTORY」を案内する内容です。東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業の一覧にも、台東区の事業は掲載されていません。",
  },
  {
    q: "台東区に新婚世帯向けの家賃補助はありますか？",
    a: "2026年11月29日に当サイトが確認した範囲では、現在募集している新婚世帯向けの家賃補助は確認できませんでした。台東区住宅マスタープラン（令和7年3月）によると、区は平成2年7月から平成8年度まで「新婚家庭家賃補助」を実施し、その後のマイホーム取得支援やファミリー世帯家賃支援なども平成24年度で新規募集を終了しています。最新の制度は区役所でご確認ください。",
  },
  {
    q: "台東区では年間何組が結婚していますか？",
    a: "台東区次世代育成支援計画（第三期）に掲載されている東京都「人口動態統計」の値では、台東区の婚姻件数は令和5年に2,069件で、令和3年の1,665件から2年続けて増えています。平成26年（1,621件）と比べると448件多い水準です（増減は当サイト算出）。",
  },
  {
    q: "台東区の未婚率は特別区部と比べて高いですか？",
    a: "令和2年国勢調査から当サイトが算出した台東区の男性の未婚率は、35歳以上の各年齢階級で特別区部を上回り、45〜49歳では31.4%（特別区部27.5%）です。一方、25〜34歳では男女とも特別区部より低くなっています。台東区は配偶関係が「不詳」の方の割合が高く（25〜29歳の男性で34.0%）、未婚率は不詳を除いて計算しているため、目安としてご覧ください。",
  },
  {
    q: "上野に結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月18日に取得）では、所在地が台東区の相談所を3件（上野2丁目・上野3丁目・蔵前1丁目）収録していますが、いずれも口コミが3件未満のため個別ページは設けていません。データベースに載っていない相談所や、オンラインで面談を行う相談所もあるため、料金や面談場所は各社の公式サイトでご確認ください。",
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
  headline: "上野で結婚相談所を探す方へ：台東区の結婚支援の状況、区の婚姻件数の推移、台東区の年代別未婚率と民間の結婚相談所との比較",
  description:
    "台東区の結婚支援の状況と過去の新婚家庭家賃補助、東京都「人口動態統計」による台東区の婚姻件数の推移、国勢調査から算出した台東区の年代別未婚率と未婚者数、当サイトのデータベースに収録している台東区の相談所、TOKYO縁結びと民間の結婚相談所の費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-11-29",
  dateModified: "2026-11-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/ueno/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "上野（台東区）の結婚相談所・婚活支援", item: "https://mu-su-bi-ba.com/knowledge/ueno/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeUeno() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "上野（台東区）の結婚相談所・婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          上野で結婚相談所を探す方へ：台東区の結婚支援の状況、区の婚姻件数の推移、台東区の年代別未婚率と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年11月29日（区の取組は同日に台東区公式サイトと東京都福祉局、婚姻件数は台東区次世代育成支援計画（第三期）、未婚率は令和2年国勢調査、都の事業はTOKYOふたりSTORYと東京都の報道発表で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />上野（台東区）の方が使える公的な婚活支援は、東京都の「TOKYO縁結び」が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>上野は台東区に属します。<strong>台東区が運営する結婚相談・婚活イベント・新婚世帯向けの家賃補助は確認できませんでした（2026年11月29日時点）</strong>。区の「結婚を考えている方へ」のページは、東京都の結婚支援ポータルサイトを案内しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東京都「人口動態統計」による台東区の婚姻件数は、<strong>令和5年に2,069件</strong>で、令和3年（1,665件）から2年続けて増えています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査から当サイトが算出した台東区の男性の未婚率は、<strong>45〜49歳で31.4%</strong>と特別区部（27.5%）・全国（27.2%）を上回ります。25〜49歳の未婚者は<strong>男性が女性より2,644人多く</strong>なっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東京都の<strong>「TOKYO縁結び」は登録料11,000円（2年間）</strong>です。担当者による支援を求める場合、当サイトが料金を確認した民間22社の1年総額は125,400円〜807,400円です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">台東区の結婚に関する取組（2026年11月29日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              2026年11月29日に当サイトが台東区公式サイトを確認した範囲では、区が独身の方にお相手を紹介する結婚相談や、区が主催する婚活イベント、新婚世帯の住居費を補助する制度の案内は確認できませんでした。区の「結婚を考えている方へ」のページ（企画課）は、東京都が開設している結婚支援ポータルサイトを紹介する内容です。東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業でも、区部で掲載されているのは品川区・大田区・世田谷区・北区・板橋区・練馬区・江戸川区で、台東区の掲載はありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>台東区の状況（2026年11月29日時点）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>区の結婚相談（お相手の紹介）</td><td className={td}>確認できませんでした（区のページは東京都の結婚支援ポータルサイトを案内）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>区主催の婚活イベント</td><td className={td}>確認できませんでした（都福祉局の令和8年度一覧にも台東区の掲載なし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>新婚世帯向けの家賃補助</td><td className={td}>現在の募集は確認できませんでした（平成2年7月〜平成8年度に「新婚家庭家賃補助」を実施）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚姻届の提出</td><td className={td}>区役所（東上野4丁目）で受付。開庁時間外は区役所1階の夜間休日受付窓口</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              台東区住宅マスタープラン（令和7年3月）によると、区は若年層の人口が大きく減っていたことを受けて、平成2年7月から平成8年度まで定住支援策として「新婚家庭家賃補助」を実施していました。その後はファミリー世帯住み替え家賃支援、マイホーム取得支援、ファミリー世帯家賃支援などに引き継がれましたが、区の人口や子育て世帯の増加を踏まえ、平成24年度で新規募集を終了しています。同プランでは、令和5年の区民アンケートで若年夫婦世帯の約70%が住み替えを希望していると整理されています。
            </p>
            <p>
              なお、区の「住宅総合ガイドブック」（2026年版）では、東京都が募集する都営住宅の毎月募集（抽せん方式）の区分に「結婚予定者向」などが含まれると案内されています。都営住宅は都の制度で、所得などの入居資格があります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TAITO_KEKKON_URL} {...ext}>台東区「結婚を考えている方へ」（2021年10月15日更新）</a>・<a href={TAITO_LIFE_URL} {...ext}>同「結婚・離婚」</a>・<a href={TAITO_KONIN_URL} {...ext}>同「婚姻届」（2024年4月1日更新）</a>・<a href={MASTERPLAN_URL} {...ext}>同「台東区住宅マスタープラン（令和7年3月）」</a>（<a href={MASTERPLAN_PDF_URL} {...ext}>本編PDF</a>）・<a href={GUIDEBOOK_URL} {...ext}>同「住宅総合ガイドブック」（PDF）</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）</a>（いずれも2026年11月29日確認）。「確認できませんでした」とした項目は、当サイトが同日に台東区公式サイトを確認した範囲での判断です。実施の有無は年度によって変わる可能性があるため、区役所でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">台東区の婚姻件数・離婚件数の推移（東京都「人口動態統計」）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              台東区次世代育成支援計画（第三期）には、東京都「人口動態統計」による台東区の婚姻件数・離婚件数の推移が掲載されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.year} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{m.year}</td>
                      <td className={td}>{m.kon}件</td>
                      <td className={td}>{m.rikon}件</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              婚姻件数は令和2年・3年に減った後、令和4年に2,029件へ増え、令和5年は2,069件でした。当サイトで計算すると、令和5年は令和3年より404件（約24%）、平成26年より448件多くなっています。離婚件数は令和2年以降300件台前半で推移しています。婚姻件数は年ごとの変動があるため、区内の結婚の動きを示す目安としてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JISEDAI_URL} {...ext}>台東区「台東区次世代育成支援計画（第三期）」</a>・<a href={JISEDAI_CH2_URL} {...ext}>同 第2章 台東区の子供・若者・子育て家庭を取り巻く状況（PDF）</a>（資料：東京都「人口動態統計」、2026年11月29日確認）。増減は同計画の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">台東区の年代別未婚率と未婚者数（令和2年国勢調査・当サイト算出）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の配偶関係別人口から、台東区・東京都特別区部・全国の未婚率を当サイトで算出しました。未婚率は「未婚者数 ÷（総数 − 配偶関係不詳）」で計算しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>台東区 男性</th><th className={th}>台東区 女性</th><th className={th}>特別区部 男性</th><th className={th}>特別区部 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{c.age}</td>
                      <td className={td}>{c.tM}</td>
                      <td className={td}>{c.tF}</td>
                      <td className={td}>{c.kuM}</td>
                      <td className={td}>{c.kuF}</td>
                      <td className={td}>{c.jpM}</td>
                      <td className={td}>{c.jpF}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              台東区の男性の未婚率は、35歳以上の各年齢階級で特別区部を上回り、40〜49歳では特別区部より3.4〜3.9ポイント高くなっています。女性も40〜49歳では特別区部より1.9〜4.1ポイント高い一方、25〜29歳では59.8%と特別区部（69.5%）より9.7ポイント低くなっています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>台東区 未婚男性</th><th className={th}>台東区 未婚女性</th><th className={th}>男性が多い人数</th></tr></thead>
                <tbody>
                  {singles.map((s) => (
                    <tr key={s.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{s.age}</td>
                      <td className={td}>{s.m}人</td>
                      <td className={td}>{s.f}人</td>
                      <td className={td}>{s.diff}人</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>25〜49歳 計</td><td className={td}>14,275人</td><td className={td}>11,631人</td><td className={td}>2,644人</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              台東区では25〜49歳のすべての年齢階級で未婚男性が未婚女性より多く、25〜49歳の合計では未婚女性100人に対して未婚男性は122.7人です（当サイト算出）。ただし、台東区は配偶関係が「不詳」の方の割合が高く、25〜29歳の男性では34.0%（特別区部25.6%、全国10.3%）です。未婚率は不詳を除いて計算しているため実際の値とずれる可能性があり、2020年10月時点の値である点にもご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat、Excel）</a>（2026年11月29日確認）。未婚率・合計・差・比率・不詳の割合は同表の国籍総数の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東京都の「TOKYO縁結び」と「お試し結婚相談」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              台東区には区の婚活事業が確認できないため、公的な仕組みでお相手を探す場合は東京都のAIマッチングシステム「TOKYO縁結び」が選択肢になります。都内在住・在勤・在学の18歳以上の独身の方が対象で、登録料は11,000円（2年間）、累計入会申込数は約42,000人（2026年11月15日時点）、会員の男女比は男性61%・女性39%です。上野周辺の職場に勤めている方は、都外にお住まいでも在勤の条件を満たします。入会条件・必要書類・費用の詳細は<Link href="/knowledge/setagaya/" className="underline">世田谷区のページ</Link>や<Link href="/knowledge/ota/" className="underline">大田区のページ</Link>で整理しています。
            </p>
            <p>
              東京都は2026年6月8日〜2027年1月31日に、TOKYO縁結びの会員が結婚相談所のサービスを無料で体験できる「お試し結婚相談」（定員888人、毎月111人・先着順）を実施しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム（TOKYO縁結び）」</a>・<a href={ENMUSUBI_DATA_URL} {...ext}>同「会員データ」（PDF、2026年11月15日時点）</a>・<a href={PRESS_OTAMESHI_URL} {...ext}>東京都 報道発表「お試し結婚相談を開始します」（2026年5月25日）</a>（いずれも2026年11月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイトのデータベースに収録している台東区の相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月18日に取得）では、所在地が台東区の相談所を3件（上野2丁目・上野3丁目・蔵前1丁目）収録しています。いずれもGoogleマップの口コミが3件未満のため、当サイトでは個別ページを設けていません。
            </p>
            <p>
              区外のサロンに通う方法や、オンラインで面談を行う相談所を利用する方法もあります。都内の相談所は<Link href="/area/tokyo/" className="underline">東京の結婚相談所一覧</Link>で整理しています。料金・面談場所・営業状況は変わる可能性があるため、各社の公式サイトで最新の情報をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※件数と所在地は当サイトの相談所データベース（Googleマップの公開情報、2026年8月18日取得）によります。データベースに載っていない相談所もあります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>料金</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>TOKYO縁結び（東京都）</td><td className={td}>11,000円/2年（1年あたり5,500円・当サイト算出）</td><td className={td}>AIによる紹介・会員自身の検索</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お試し結婚相談（東京都）</td><td className={td}>無料（TOKYO縁結びの会員が対象・2027年1月31日まで・定員888人）</td><td className={td}>結婚相談所の相談員による婚活相談・プロフィール作成など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>担当者によるお相手の提案や交際中の相談を行うところが多い</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              <Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。費用を抑えて始める場合は、TOKYO縁結びで活動し、担当者の支援が必要と感じた段階でお試し結婚相談を利用する順序が目安になります。お相手の提案や交際中の助言を継続して受けたい方は、民間の結婚相談所への入会を検討する方法があります。料金体系は各社で大きく異なるため、入会前に1年間の総額を確認することをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。各社の料金は<Link href="/compare/" className="underline">料金比較</Link>で整理しています。公的な支援の料金は、本ページの各出典（2026年11月29日確認）によります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/setagaya/" className={pill}>世田谷区の結婚相談・婚活支援</Link>
            <Link href="/knowledge/ota/" className={pill}>大田区の結婚相談・婚活支援</Link>
            <Link href="/knowledge/jiyugaoka/" className={pill}>自由が丘（目黒区）の結婚相談・婚活支援</Link>
            <Link href="/knowledge/kariya/" className={pill}>刈谷市の婚活支援</Link>
            <Link href="/knowledge/mito/" className={pill}>水戸市の婚活支援</Link>
            <Link href="/knowledge/sasebo/" className={pill}>佐世保市の婚活支援</Link>
            <Link href="/knowledge/shimonoseki/" className={pill}>下関市の婚活支援</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
            <Link href="/knowledge/bunkyo/" className={pill}>文京区の結婚相談所と料金</Link>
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

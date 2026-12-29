import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-11-30 確認）。
// ・中野区が運営する結婚相談・婚活イベント・新婚世帯向けの家賃補助の案内が確認できないこと：2026-11-30 に当サイトが中野区公式サイト（「こんなとき 結婚・離婚」、「住まいに関する情報」「住宅すまいの支援」、サイト内検索）を確認した範囲（本文では「確認できませんでした（2026年11月30日時点）」と表記）。「結婚・離婚」のページは婚姻届・世帯変更届などの手続きの案内
// ・地域少子化対策重点推進交付金を活用した令和8年度の区市町村実施事業に中野区の掲載がないこと（区部は品川区・大田区・世田谷区・北区・板橋区・練馬区・江戸川区）：東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）
// ・中野区の婚姻件数・離婚件数（平成28年〜令和2年、資料：戸籍住民課、非本籍分を含む）：中野区統計書2021（令和3年中野区統計書）統計表 11「自然動態」（Excel、2023年8月3日更新）
// ・中野区の婚姻件数・離婚件数（令和3年〜令和7年）・婚姻率（人口1,000人当たり）：中野区統計書2026 統計表 11「自然動態」・13「人口動態率の推移」（Excel、2026年3月30日更新）。増減・増減率は当サイト算出
// ・婚姻届の届出先・オリジナルデザインの婚姻届・問い合わせ 戸籍住民課戸籍係 03-3228-5503・区役所の所在地（中野四丁目11番19号）：中野区「婚姻届」（2026年6月28日更新）
// ・戸籍係（区役所2階5番窓口）平日8時30分〜17時・区役所1階宿直窓口（夜間・休日）・宿直窓口で受け付けた婚姻届は届出をした日が婚姻日・受理証明書1通350円：中野区「戸籍の届出（受付時間と受付窓口）」（2026年7月3日更新）
// ・独身証明書（本籍地で申請・本人のみ・1通300円）：中野区「独身証明書」（2025年12月24日更新）
// ・ハッピーフォトパネル（区役所1階エスカレーター東側、月〜金8時30分〜21時30分・土日9時〜21時30分、婚姻届（七福神）などの様式）：中野区「記念撮影用『ハッピーフォトパネル』を設置しています」（2025年2月28日更新）
// ・都営住宅の毎月中旬の募集に「結婚予定者・新婚世帯向」、5月上旬・11月上旬の定期募集に「定期使用住宅（若年夫婦・子育て世帯向）」：中野区「すまいのしおり（賃貸住宅住み替え編）」（ページは2026年4月9日更新、PDFは令和8年2月現在）
// ・中野区・特別区部・全国の年齢別未婚者数・配偶関係不詳：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）・未婚者数の合計・男女差・不詳の割合は当サイト算出
// ・TOKYO縁結びの入会条件・必要書類・登録料11,000円（2年間）・累計入会申込数約42,000人（令和8年11月15日時点）・問い合わせ先：TOKYOふたりSTORY「AIマッチングシステム」。男女比（男性61%・女性39%）：同「会員データ」（PDF、令和8年11月15日時点）
// ・登録料以外の費用がないこと（月会費・お見合い料・成婚料なし）・更新時11,000円：同「よくあるご質問」
// ・お試し結婚相談（令和8年6月8日〜令和9年1月31日・定員888人（毎月111人・先着順）・A/Bコース・Aコースは各相談所の入会資格が必要・交際サポートは対象外）：東京都 報道発表（2026年5月25日）
// ・中野区内の相談所（名称・所在地）：当サイトの相談所データベース data-agencies-tokyo.json（Googleマップの公開情報、2026年8月18日取得）。所在地が中野区の相談所は4件で、いずれも口コミ3件以上のため個別ページあり（indexableAgencies の条件）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const NAKANO = "https://www.city.tokyo-nakano.lg.jp";
const NAKANO_KEKKON_URL = `${NAKANO}/case/kekkon/index.html`;
const NAKANO_JUTAKU_SHIEN_URL = `${NAKANO}/machizukuri/jyutaku/shien/index.html`;
const NAKANO_KONIN_URL = `${NAKANO}/kurashi/koseki/koseki/konintodoke.html`;
const NAKANO_TODOKEDE_URL = `${NAKANO}/kurashi/koseki/koseki/todokede.html`;
const NAKANO_DOKUSHIN_URL = `${NAKANO}/kurashi/koseki/koseki/dokushinsyomeisyo.html`;
const NAKANO_PHOTO_URL = `${NAKANO}/kanko/city-promotion/happyphoto.html`;
const SHIORI_URL = `${NAKANO}/machizukuri/jyutaku/shiori/sumainoshiori.html`;
const SHIORI_PDF_URL = `${NAKANO}/machizukuri/jyutaku/shiori/sumainoshiori.files/sumainoshiori2026ver.2.pdf`;
const TOUKEI2026_URL = `${NAKANO}/kusei/toukei-cyousa/toukeisyo/nakanokutoukeisho2026.html`;
const TOUKEI2026_XLSX_URL = `${NAKANO}/kusei/toukei-cyousa/toukeisyo/nakanokutoukeisho2026.files/toukeihyou.xlsx`;
const TOUKEI2021_URL = `${NAKANO}/kusei/toukei-cyousa/toukeisyo/toukei2021.html`;
const TOUKEI2021_XLSX_URL = `${NAKANO}/kusei/toukei-cyousa/toukeisyo/toukei2021.files/toukeisyor3-deta.xlsx`;
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_DATA_URL = `${FS}/ai-matching/file/enmusubi_data.pdf`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const PRESS_OTAMESHI_URL = "https://www.metro.tokyo.lg.jp/information/press/2026/05/2026052504";

// 中野区統計書 統計表11「自然動態」（資料：戸籍住民課、婚姻・離婚は非本籍分を含む）。平成28年〜令和2年は2021年版、令和3年〜令和7年は2026年版
// 婚姻率は同2026年版 統計表13「人口動態率の推移」（人口1,000人当たりの件数、小数第2位を四捨五入）
const marriages = [
  { year: "平成28年", kon: "2,862", rikon: "592", rate: "8.8" },
  { year: "平成29年", kon: "2,903", rikon: "590", rate: "8.8" },
  { year: "平成30年", kon: "2,735", rikon: "591", rate: "8.2" },
  { year: "平成31年・令和元年", kon: "2,915", rikon: "613", rate: "8.7" },
  { year: "令和2年", kon: "2,471", rikon: "561", rate: "7.4" },
  { year: "令和3年", kon: "2,264", rikon: "441", rate: "6.8" },
  { year: "令和4年", kon: "2,405", rikon: "459", rate: "7.2" },
  { year: "令和5年", kon: "2,550", rikon: "489", rate: "7.6" },
  { year: "令和6年", kon: "2,406", rikon: "475", rate: "7.0" },
  { year: "令和7年", kon: "2,643", rikon: "473", rate: "7.7" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", nM: "82.0%", nF: "73.9%", kuM: "77.0%", kuF: "69.5%", jpM: "72.9%", jpF: "62.4%" },
  { age: "30〜34歳", nM: "55.8%", nF: "45.9%", kuM: "48.7%", kuF: "40.9%", jpM: "47.4%", jpF: "35.2%" },
  { age: "35〜39歳", nM: "42.3%", nF: "32.9%", kuM: "34.0%", kuF: "27.6%", jpM: "34.5%", jpF: "23.6%" },
  { age: "40〜44歳", nM: "34.4%", nF: "28.5%", kuM: "28.3%", kuF: "23.3%", jpM: "29.1%", jpF: "19.4%" },
  { age: "45〜49歳", nM: "34.2%", nF: "27.8%", kuM: "27.5%", kuF: "22.5%", jpM: "27.2%", jpF: "17.6%" },
];

// 同表の中野区の未婚者数（国籍総数・人）。差は当サイト算出
const singles = [
  { age: "25〜29歳", m: "11,014", f: "9,843", diff: "1,171" },
  { age: "30〜34歳", m: "6,860", f: "5,513", diff: "1,347" },
  { age: "35〜39歳", m: "5,066", f: "3,644", diff: "1,422" },
  { age: "40〜44歳", m: "3,938", f: "3,069", diff: "869" },
  { age: "45〜49歳", m: "3,946", f: "3,134", diff: "812" },
];

// 当サイトの相談所データベース（Googleマップの公開情報、2026年8月18日取得）のうち、所在地が中野区で個別ページがあるもの
const dbAgencies = [
  { slug: "結婚相談所-マリチャレ-6758", name: "結婚相談所 マリチャレ", address: "東京都中野区中央1丁目46-5 シャングリラ・ベル新宿 401" },
  { slug: "結婚相談所マーズカフェ-6bdc", name: "結婚相談所マーズカフェ", address: "東京都中野区中野2丁目28-3 オルド中野ビル2F" },
  { slug: "努力女子-専門結婚相談所-マリッジサロン-フリッカ-aedc", name: "努力女子™専門結婚相談所 マリッジサロン フリッカ", address: "東京都中野区新井1丁目16-14 CICADA NAKANO 203" },
  { slug: "結婚相談所-ブライダルサロンテラス-c023", name: "結婚相談所 ブライダルサロンテラス", address: "東京都中野区（データベースの所在地表記に不備があるため町名は省略）" },
];

export const metadata: Metadata = {
  title: "中野区で結婚相談所を探す方へ｜区の婚活事業の状況、区の婚姻件数（令和7年2,643件）と年代別未婚率",
  description:
    "中野区（「中野」で探す方を含む）で結婚相談所を探す方向けに、区の結婚支援の状況、中野区統計書の婚姻件数（令和7年2,643件）、国勢調査から算出した中野区の年代別未婚率、区内の相談所4件、TOKYO縁結びと民間22社の費用を整理しています。",
  alternates: { canonical: "/knowledge/nakano/" },
};

const faqs = [
  {
    q: "中野区に、区営の結婚相談所や婚活イベントはありますか？",
    a: "2026年11月30日に当サイトが中野区公式サイトを確認した範囲では、区が独身の方にお相手を紹介する結婚相談や、区が主催する婚活イベントの案内は確認できませんでした。区の「結婚・離婚」のページは、婚姻届や世帯変更届などの手続きを案内する内容です。東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業の一覧にも、中野区の事業は掲載されていません。",
  },
  {
    q: "中野区に新婚世帯向けの家賃補助はありますか？",
    a: "2026年11月30日に当サイトが中野区公式サイトの住宅関連ページを確認した範囲では、新婚世帯を対象とした家賃補助は確認できませんでした。区の「すまいのしおり（賃貸住宅住み替え編）」（令和8年2月現在）では、東京都が募集する都営住宅の毎月募集に「結婚予定者・新婚世帯向」の区分があること、5月上旬と11月上旬の定期募集に「定期使用住宅（若年夫婦・子育て世帯向）」があることが案内されています。都営住宅には所得などの入居資格があります。最新の制度は区役所でご確認ください。",
  },
  {
    q: "中野区では年間何組が結婚していますか？",
    a: "中野区統計書（資料：戸籍住民課）によると、中野区の婚姻件数は令和7年に2,643件で、令和3年の2,264件から379件（約16.7%）増えています（増減は当サイト算出）。この件数は中野区で受け付けた届出をもとにした値で、本籍が中野区以外の方の届出も含みます。",
  },
  {
    q: "中野区の未婚率は特別区部と比べて高いですか？",
    a: "令和2年国勢調査から当サイトが算出した中野区の未婚率は、25〜49歳の5つの年齢階級すべてで、男女とも特別区部を上回っています。男性は特別区部より5.0〜8.3ポイント、女性は4.4〜5.3ポイント高く、35〜39歳の男性では42.3%（特別区部34.0%）です。未婚率は配偶関係が「不詳」の方を除いて計算しているため、目安としてご覧ください。",
  },
  {
    q: "中野に結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月18日に取得）では、所在地が中野区の相談所を4件（中央1丁目・中野2丁目・新井1丁目ほか）収録しており、いずれも個別ページを設けています。データベースに載っていない相談所や、オンラインで面談を行う相談所もあるため、料金や面談場所は各社の公式サイトでご確認ください。",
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
  headline: "中野区で結婚相談所を探す方へ：中野区の結婚支援の状況、区の婚姻件数の推移、中野区の年代別未婚率と民間の結婚相談所との比較",
  description:
    "中野区の結婚支援の状況と婚姻届の手続き、中野区統計書による婚姻件数の推移、国勢調査から算出した中野区の年代別未婚率と未婚者数、当サイトのデータベースに収録している中野区の相談所、TOKYO縁結びと民間の結婚相談所の費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-11-30",
  dateModified: "2026-11-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/nakano/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "中野区の結婚相談所・婚活支援", item: "https://mu-su-bi-ba.com/knowledge/nakano/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeNakano() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "中野区の結婚相談所・婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          中野区で結婚相談所を探す方へ：中野区の結婚支援の状況、区の婚姻件数の推移、中野区の年代別未婚率と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年11月30日（区の取組は同日に中野区公式サイトと東京都福祉局、婚姻件数は中野区統計書、未婚率は令和2年国勢調査、都の事業はTOKYOふたりSTORYと東京都の報道発表で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />中野区の方が使える公的な婚活支援は、東京都の「TOKYO縁結び」が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>中野区が運営する結婚相談・婚活イベント・新婚世帯向けの家賃補助は確認できませんでした（2026年11月30日時点）</strong>。区の「結婚・離婚」のページは、婚姻届などの手続きを案内しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>中野区統計書による中野区の婚姻件数は、<strong>令和7年に2,643件</strong>で、令和3年（2,264件）より379件多くなっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査から当サイトが算出した中野区の未婚率は、<strong>25〜49歳のすべての年齢階級で男女とも特別区部を上回ります</strong>。25〜49歳の未婚者は<strong>男性が女性より5,621人多く</strong>なっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東京都の<strong>「TOKYO縁結び」は登録料11,000円（2年間）</strong>です。担当者による支援を求める場合、当サイトが料金を確認した民間22社の1年総額は125,400円〜807,400円です。当サイトのデータベースには、所在地が中野区の相談所が4件あります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">中野区の結婚に関する取組（2026年11月30日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              本ページは、「中野」で結婚相談所を探している方も対象として、中野区の情報を整理しています。2026年11月30日に当サイトが中野区公式サイトを確認した範囲では、区が独身の方にお相手を紹介する結婚相談や、区が主催する婚活イベント、新婚世帯の住居費を補助する制度の案内は確認できませんでした。区の「こんなとき 結婚・離婚」のページは、婚姻届・世帯変更届・国民健康保険や国民年金の手続きを案内する内容です。東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業でも、区部で掲載されているのは品川区・大田区・世田谷区・北区・板橋区・練馬区・江戸川区で、中野区の掲載はありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>中野区の状況（2026年11月30日時点）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>区の結婚相談（お相手の紹介）</td><td className={td}>確認できませんでした（区の「結婚・離婚」のページは手続きの案内）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>区主催の婚活イベント</td><td className={td}>確認できませんでした（都福祉局の令和8年度一覧にも中野区の掲載なし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>新婚世帯向けの家賃補助</td><td className={td}>確認できませんでした（区の住宅支援のページにも新婚世帯向けの案内なし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚姻届の提出</td><td className={td}>区役所（中野四丁目11番19号）2階の戸籍係で平日8時30分〜17時に受付。時間外・休日は区役所1階の宿直窓口</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>区独自の取組</td><td className={td}>中野区役所オリジナルデザインの婚姻届（七福神のデザイン）と、区役所1階の記念撮影用「ハッピーフォトパネル」</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              中野区の「戸籍の届出（受付時間と受付窓口）」によると、宿直窓口で受け付けた婚姻届は書類を預かる扱いとなり、翌開庁日に戸籍係が確認して不備がなければ、宿直窓口に届け出た日が婚姻日になります。届出が受理されたことを証明する受理証明書は1通350円です。区役所1階のエスカレーター東側には、婚姻届などの手続きで来庁した際に使える記念撮影用のパネルが設置されており、平日は午前8時30分〜午後9時30分、土日は午前9時〜午後9時30分に利用できます。
            </p>
            <p>
              住まいについては、区の「すまいのしおり（賃貸住宅住み替え編）」（令和8年2月現在）で、東京都が募集する都営住宅の毎月中旬の募集に「結婚予定者・新婚世帯向」の区分があること、5月上旬と11月上旬の定期募集に「定期使用住宅（若年夫婦・子育て世帯向）」があることが案内されています。都営住宅は都の制度で、所得などの入居資格があります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={NAKANO_KEKKON_URL} {...ext}>中野区「こんなとき 結婚・離婚」</a>・<a href={NAKANO_KONIN_URL} {...ext}>同「婚姻届」（2026年6月28日更新）</a>・<a href={NAKANO_TODOKEDE_URL} {...ext}>同「戸籍の届出（受付時間と受付窓口）」（2026年7月3日更新）</a>・<a href={NAKANO_PHOTO_URL} {...ext}>同「記念撮影用『ハッピーフォトパネル』を設置しています」（2025年2月28日更新）</a>・<a href={NAKANO_JUTAKU_SHIEN_URL} {...ext}>同「住宅すまいの支援」</a>・<a href={SHIORI_URL} {...ext}>同「すまいのしおり（賃貸住宅住み替え編）」（2026年4月9日更新）</a>（<a href={SHIORI_PDF_URL} {...ext}>PDF</a>）・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）</a>（いずれも2026年11月30日確認）。「確認できませんでした」とした項目は、当サイトが同日に中野区公式サイトを確認した範囲での判断です。実施の有無は年度によって変わる可能性があるため、区役所でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">中野区の婚姻件数・離婚件数の推移（中野区統計書）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              中野区統計書には、戸籍住民課の資料による中野区の婚姻件数・離婚件数と、人口1,000人当たりの婚姻率が掲載されています。平成28年〜令和2年は2021年版、令和3年〜令和7年は2026年版の値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th><th className={th}>婚姻率（人口1,000人当たり）</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.year} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{m.year}</td>
                      <td className={td}>{m.kon}件</td>
                      <td className={td}>{m.rikon}件</td>
                      <td className={td}>{m.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              婚姻件数は平成31年・令和元年の2,915件から令和2年・3年に減り、令和3年は2,264件でした。その後は増減を繰り返しながら増え、令和7年は2,643件です。当サイトで計算すると、令和7年は令和3年より379件（約16.7%）多い一方、平成31年・令和元年と比べると272件少ない水準です。離婚件数は令和3年以降、400件台で推移しています。
            </p>
            <p>
              統計書の注記では、婚姻・離婚の件数は「非本籍分も含む」とされています。中野区で受け付けた届出の件数を集計した値と考えられ、区内に住む方の婚姻件数とは一致しない可能性があります。他の区のページで紹介している東京都「人口動態統計」の値とは集計の方法が異なるため、区どうしの比較には使わず、中野区の推移を示す目安としてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TOUKEI2026_URL} {...ext}>中野区「中野区統計書2026」（2026年3月30日更新）</a>（<a href={TOUKEI2026_XLSX_URL} {...ext}>統計表 11 自然動態・13 人口動態率の推移（Excel）</a>）・<a href={TOUKEI2021_URL} {...ext}>同「中野区統計書2021」（2023年8月3日更新）</a>（<a href={TOUKEI2021_XLSX_URL} {...ext}>統計表 11 自然動態（Excel）</a>）（資料：戸籍住民課、いずれも2026年11月30日確認）。婚姻率は小数第2位を四捨五入し、増減は同統計書の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">中野区の年代別未婚率と未婚者数（令和2年国勢調査・当サイト算出）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の配偶関係別人口から、中野区・東京都特別区部・全国の未婚率を当サイトで算出しました。未婚率は「未婚者数 ÷（総数 − 配偶関係不詳）」で計算しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>中野区 男性</th><th className={th}>中野区 女性</th><th className={th}>特別区部 男性</th><th className={th}>特別区部 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{c.age}</td>
                      <td className={td}>{c.nM}</td>
                      <td className={td}>{c.nF}</td>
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
              中野区の未婚率は、25〜49歳の5つの年齢階級すべてで男女とも特別区部を上回っています。男性は特別区部より5.0〜8.3ポイント高く、差が最も大きいのは35〜39歳（中野区42.3%、特別区部34.0%）です。女性は4.4〜5.3ポイント高く、40歳以上でも中野区は27%台後半〜28%台です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>中野区 未婚男性</th><th className={th}>中野区 未婚女性</th><th className={th}>男性が多い人数</th></tr></thead>
                <tbody>
                  {singles.map((s) => (
                    <tr key={s.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{s.age}</td>
                      <td className={td}>{s.m}人</td>
                      <td className={td}>{s.f}人</td>
                      <td className={td}>{s.diff}人</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>25〜49歳 計</td><td className={td}>30,824人</td><td className={td}>25,203人</td><td className={td}>5,621人</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              中野区では25〜49歳のすべての年齢階級で未婚男性が未婚女性より多く、25〜49歳の合計では未婚女性100人に対して未婚男性は122.3人です（当サイト算出）。また、配偶関係が「不詳」の方の割合は、35〜39歳の男性で22.3%（特別区部16.9%、全国6.2%）です。未婚率は不詳を除いて計算しているため実際の値とずれる可能性があり、2020年10月時点の値である点にもご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat、Excel）</a>（2026年11月30日確認）。未婚率・合計・差・比率・不詳の割合は同表の国籍総数の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東京都の「TOKYO縁結び」と「お試し結婚相談」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              中野区には区の婚活事業が確認できないため、公的な仕組みでお相手を探す場合は東京都のAIマッチングシステム「TOKYO縁結び」が選択肢になります。都内在住・在勤・在学の18歳以上の独身の方が対象で、登録料は11,000円（2年間）です。月会費・お見合い料・成婚料はかかりません。累計入会申込数は約42,000人（2026年11月15日時点）、会員の男女比は男性61%・女性39%です。累計入会申込数は申し込みの累計で、現在活動中の会員数ではありません。
            </p>
            <p>
              入会には独身証明書が必要で、本籍のある区市町村で取得します。本籍が中野区の方は、区役所2階の戸籍住民課で申請できます（本人のみ、1通300円）。本籍が中野区以外の方は、本籍地の区市町村に申請します。
            </p>
            <p>
              東京都は2026年6月8日〜2027年1月31日に、TOKYO縁結びの会員が結婚相談所のサービスを無料で体験できる「お試し結婚相談」を実施しています。定員は888人（毎月111人・先着順）で、婚活相談・プロフィール作成・無料お見合い1回のAコース（各結婚相談所の入会資格を満たす方が対象、お見合い後の交際サポートは対象外）と、婚活相談・プロフィール作成のBコースがあります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム（TOKYO縁結び）」</a>・<a href={ENMUSUBI_DATA_URL} {...ext}>同「会員データ」（PDF、2026年11月15日時点）</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={PRESS_OTAMESHI_URL} {...ext}>東京都 報道発表「お試し結婚相談を開始します」（2026年5月25日）</a>・<a href={NAKANO_DOKUSHIN_URL} {...ext}>中野区「独身証明書」（2025年12月24日更新）</a>（いずれも2026年11月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイトのデータベースに掲載している中野区の相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月18日に取得）では、所在地が中野区の相談所を4件収録しており、いずれも個別ページを設けています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>所在地（データベース掲載値）</th></tr></thead>
                <tbody>
                  {dbAgencies.map((a) => (
                    <tr key={a.slug} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><Link href={`/agency/${a.slug}/`} className="text-[#A08447] underline">{a.name}</Link></td>
                      <td className={td}>{a.address}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              区外のサロンに通う方法や、オンラインで面談を行う相談所を利用する方法もあります。都内の相談所は<Link href="/area/tokyo/" className="underline">東京の結婚相談所一覧</Link>で整理しています。料金・面談場所・営業状況は変わる可能性があるため、各社の公式サイトで最新の情報をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※相談所名と所在地は当サイトの相談所データベース（Googleマップの公開情報、2026年8月18日取得）によります。掲載順は推奨順ではありません。データベースに載っていない相談所もあります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>料金</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>TOKYO縁結び（東京都）</td><td className={td}>11,000円/2年（1年あたり5,500円・当サイト算出）。月会費・お見合い料・成婚料なし</td><td className={td}>AIによる紹介・会員自身の検索</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お試し結婚相談（東京都）</td><td className={td}>無料（TOKYO縁結びの会員が対象・2027年1月31日まで・定員888人）</td><td className={td}>結婚相談所の相談員による婚活相談・プロフィール作成・お見合い1回（Aコース）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>担当者によるお相手の提案や交際中の相談を行うところが多い</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              <Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。費用を抑えて始める場合は、TOKYO縁結びで活動し、担当者の支援が必要と感じた段階でお試し結婚相談を利用して結婚相談所のサポートを体験する順序が目安になります。お相手の提案や交際中の助言を継続して受けたい方は、民間の結婚相談所への入会を検討する方法があります。料金体系は各社で大きく異なるため、入会前に1年間の総額を確認することをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。最も低い額の相談所は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。各社の料金は<Link href="/compare/" className="underline">料金比較</Link>で整理しています。公的な支援の料金は、本ページの各出典（2026年11月30日確認）によります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ueno/" className={pill}>上野（台東区）の結婚相談・婚活支援</Link>
            <Link href="/knowledge/setagaya/" className={pill}>世田谷区の結婚相談・婚活支援</Link>
            <Link href="/knowledge/ota/" className={pill}>大田区の結婚相談・婚活支援</Link>
            <Link href="/knowledge/jiyugaoka/" className={pill}>自由が丘（目黒区）の結婚相談・婚活支援</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
            <Link href="/knowledge/aomori/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">青森県の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/shimane/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">島根県の結婚支援（はぴこ・しまコ）</Link>
            <Link href="/knowledge/tsubame/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">燕市の婚活支援</Link>
            <Link href="/knowledge/ichinoseki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">一関市の婚活支援</Link>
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

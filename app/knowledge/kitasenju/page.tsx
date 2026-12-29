import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-04 確認）。
// ・足立区が運営する結婚相談（お相手の紹介）・区主催の婚活イベント・新婚世帯向けの家賃補助・結婚新生活支援事業の案内が確認できないこと：2026-12-04 に当サイトが足立区公式サイト（検索トップ「結婚します」、「住宅」「助成・減税」「公的賃貸住宅」「都営住宅・区営住宅について」、「住まいるインフォメーション2026（令和８年度版）」PDF の全文検索）を確認した範囲（本文では「確認できませんでした（2026年12月4日時点）」と表記）。区公式サイトのサイト内検索は JavaScript 必須のため利用できず、検索エンジンでも区公式の該当ページは見つからなかった
// ・「結婚します」のページ（2012年8月1日更新）は婚姻届・所得控除・国民健康保険などの手続きと、男女参画プラザの女性相談（マリッジブルーなど結婚にまつわる悩みも受付）の案内：足立区「結婚します」
// ・住宅の助成・減税のページに掲載されているのは住宅用家屋証明書と住宅改良助成制度のみ：足立区「助成・減税」。住まいるインフォメーション2026の助成制度は防災・道路・バリアフリー・環境に関するもので、「新婚」「結婚」「若年夫婦」の語は含まれない：足立区「住まいるインフォメーション２０２６(令和８年度版)」（2026年7月17日更新、PDF）
// ・都営住宅の東京都公募（抽せん方式 5月上旬・11月上旬に若年夫婦・子育て世帯向（定期使用住宅）、毎月中旬〜下旬に若年夫婦・子育て世帯等）・区営住宅（家族向は区内に継続して1年以上居住・同居親族がいること・所得基準など。5月下旬・11月下旬に募集予定・すべて抽せん）：足立区「都営住宅・区営住宅について」（2026年11月28日更新）
// ・地域少子化対策重点推進交付金を活用した令和8年度の区市町村実施事業に足立区の掲載がないこと（区部は品川区・大田区・世田谷区・北区・板橋区・練馬区・江戸川区）：東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）
// ・婚姻届の届出地（夫または妻の本籍地あるいは所在地）・届書1通と本人確認資料・婚姻できる年齢は男女とも18歳以上・令和6年3月1日から戸籍謄本の添付不要・届出窓口は区役所南館1階戸籍住民課戸籍届出係（土日祝と12月29日〜1月3日（1月1日を除く）を除く8時30分〜17時）・区民事務所では届出不可・時間外受付は中央館地下1階で受領（仮受付）・3種類のオリジナル婚姻届（風景・ひと・花、複写式、戸籍届出係と各区民事務所で配布）・問い合わせ 戸籍住民課戸籍届出係 03-3880-5065：足立区「戸籍関係の届出一覧」（2026年11月25日更新）
// ・大安、友引、天赦日、一粒万倍日、2月14日、7月7日、11月22日は婚姻届の提出が多く時間を要すること：足立区「婚姻届の提出をお考えの方へ」（2026年11月25日更新）
// ・独身証明書（結婚情報サービス提出用の証明書。本人のみ申請可・本籍が足立区以外は当分の間取り扱いなし・300円）・受理証明書（350円・区民事務所での取り扱いなし）：足立区「足立区の戸籍証明書の発行について」（2026年10月23日更新）
// ・女性相談（DV相談）・男性相談（DV相談）（夫婦やパートナーとの問題などの相談・女性相談は月火金 午前10時〜午後5時（正午〜午後1時を除く）、水木 午後2時〜8時・エル・ソフィア2階・完全予約制・予約電話 03-3880-5222）：足立区「女性相談（DV相談）・男性相談（DV相談）のご案内（保育付き）」（2026年4月1日更新）
// ・足立区役所の所在地（中央本町一丁目17番1号）：足立区公式サイト フッター
// ・足立区・特別区部の婚姻件数・離婚件数（平成27年〜令和6年、届出時の夫の住所により分類）：東京都保健医療局「年次推移（区市町村別）」婚姻・離婚件数（平成14年〜令和6年）（Excel、ページ2025年12月12日更新）。増減・増減率・区部に占める割合は当サイト算出
// ・足立区・特別区部・全国の年齢別未婚者数・配偶関係不詳：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat、国籍総数）。未婚率（配偶関係不詳を除いて算出）・未婚者数の合計・男女差・比率・不詳の割合は当サイト算出
// ・TOKYO縁結びの入会条件・必要書類・登録料11,000円（2年間）・累計入会申込数約42,000人（令和8年11月15日時点）：TOKYOふたりSTORY「AIマッチングシステム」
// ・登録料以外の費用がないこと（月会費・お見合い料・成婚料なし）・更新時11,000円：同「よくあるご質問」
// ・お試し結婚相談（実施期間 令和8年6月8日〜令和9年3月31日・全888人・毎月111名先着順・一人1回限り・A/Bコース・Aコースは各相談所の入会資格が必要・交際サポートは対象外）：TOKYOふたりSTORY「お試し結婚相談」（2026-12-04 確認）。報道発表（2026年5月25日）時点の期間は令和9年1月31日まで
// ・足立区内の相談所：当サイトの相談所データベース data-agencies-tokyo.json（Googleマップの公開情報、2026年8月18日取得、都内304件）で所在地が足立区の相談所は0件（「足立」「千住」を含む掲載なし）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const ADACHI = "https://www.city.adachi.tokyo.jp";
const ADACHI_KEKKON_URL = `${ADACHI}/scene/kekkon/index.html`;
const ADACHI_TODOKE_URL = `${ADACHI}/koseki/kurashi/todokede/koseki-todokede.html`;
const ADACHI_KONIN_CHUI_URL = `${ADACHI}/koseki/todokede/konninntodoke.html`;
const ADACHI_SHOME_URL = `${ADACHI}/koseki/kurashi/todokede/koseki-shome.html`;
const ADACHI_SODAN_URL = `${ADACHI}/sankaku/chiikibunka/kuminsanka/danjo-jose.html`;
const ADACHI_JOSE_URL = `${ADACHI}/machi/jutaku/jose/index.html`;
const ADACHI_SUMAIRU_URL = `${ADACHI}/juutaku/machi/jutaku/shisaku.html`;
const ADACHI_SUMAIRU_PDF_URL = `${ADACHI}/documents/2780/sumairuinfo2026.pdf`;
const ADACHI_KOEI_URL = `${ADACHI}/juutaku/machi/jutaku/kuejutaku.html`;
const TOKYO_KUSHI_URL = "https://www.hokeniryo.metro.tokyo.lg.jp/kiban/chosa_tokei/jinkodotaitokei/kushityosonbetsu";
const TOKYO_KUSHI_XLSX_URL = "https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/a0517-xlsx";
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const PRESS_OTAMESHI_URL = "https://www.metro.tokyo.lg.jp/information/press/2026/05/2026052504";

// 東京都人口動態統計「年次推移（区市町村別）」婚姻・離婚件数。届出時の夫の住所により分類
const marriages = [
  { year: "平成27年", kon: "3,736", rikon: "1,448" },
  { year: "平成28年", kon: "3,782", rikon: "1,471" },
  { year: "平成29年", kon: "3,801", rikon: "1,318" },
  { year: "平成30年", kon: "3,762", rikon: "1,314" },
  { year: "平成31年・令和元年", kon: "3,921", rikon: "1,314" },
  { year: "令和2年", kon: "3,272", rikon: "1,262" },
  { year: "令和3年", kon: "3,216", rikon: "1,121" },
  { year: "令和4年", kon: "3,390", rikon: "1,101" },
  { year: "令和5年", kon: "3,386", rikon: "1,131" },
  { year: "令和6年", kon: "3,653", rikon: "1,160" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", aM: "75.9%", aF: "65.7%", kuM: "77.0%", kuF: "69.5%", jpM: "72.9%", jpF: "62.4%" },
  { age: "30〜34歳", aM: "50.1%", aF: "38.4%", kuM: "48.7%", kuF: "40.9%", jpM: "47.4%", jpF: "35.2%" },
  { age: "35〜39歳", aM: "35.7%", aF: "25.2%", kuM: "34.0%", kuF: "27.6%", jpM: "34.5%", jpF: "23.6%" },
  { age: "40〜44歳", aM: "30.4%", aF: "20.8%", kuM: "28.3%", kuF: "23.3%", jpM: "29.1%", jpF: "19.4%" },
  { age: "45〜49歳", aM: "31.3%", aF: "20.3%", kuM: "27.5%", kuF: "22.5%", jpM: "27.2%", jpF: "17.6%" },
];

// 同表の足立区の未婚者数（国籍総数・人）。差は当サイト算出
const singles = [
  { age: "25〜29歳", m: "13,030", f: "11,570", diff: "男性が1,460人多い" },
  { age: "30〜34歳", m: "8,511", f: "6,607", diff: "男性が1,904人多い" },
  { age: "35〜39歳", m: "6,730", f: "4,743", diff: "男性が1,987人多い" },
  { age: "40〜44歳", m: "6,507", f: "4,416", diff: "男性が2,091人多い" },
  { age: "45〜49歳", m: "8,185", f: "5,098", diff: "男性が3,087人多い" },
];

export const metadata: Metadata = {
  title: "北千住で結婚相談所を探す方へ｜足立区の婚活支援の状況、婚姻件数（令和6年3,653件）と年代別未婚率",
  description:
    "北千住で結婚相談所を探す方向けに、足立区の結婚支援の状況と婚姻届の窓口、東京都人口動態統計による区の婚姻件数（令和6年3,653件）、国勢調査から算出した年代別未婚率と未婚者の男女差、TOKYO縁結びと民間22社の費用を整理しています。",
  alternates: { canonical: "/knowledge/kitasenju/" },
};

const faqs = [
  {
    q: "足立区に、区営の結婚相談所や婚活イベントはありますか？",
    a: "2026年12月4日に当サイトが足立区公式サイトを確認した範囲では、区が独身の方にお相手を紹介する結婚相談や、区が主催する婚活イベントの案内は確認できませんでした。区の「結婚します」のページは、婚姻届や国民健康保険などの手続きを案内する内容です。東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業の一覧にも、足立区の事業は掲載されていません。なお、区の男女参画プラザの女性相談では、マリッジブルーなど結婚にまつわる悩みの相談も受け付けています（予約電話03-3880-5222）。",
  },
  {
    q: "足立区に新婚世帯向けの家賃補助はありますか？",
    a: "2026年12月4日に当サイトが足立区公式サイトの住宅関連ページと「住まいるインフォメーション2026（令和８年度版）」を確認した範囲では、新婚世帯を対象とした家賃補助や、国の結婚新生活支援事業の案内は確認できませんでした。区の住宅の「助成・減税」のページに掲載されているのは、住宅用家屋証明書と住宅改良助成制度です。都営住宅については、東京都が5月上旬と11月上旬に行う抽せん方式の募集に若年夫婦・子育て世帯向（定期使用住宅）があることが区のページで案内されています。最新の制度は区役所でご確認ください。",
  },
  {
    q: "足立区では年間何組が結婚していますか？",
    a: "東京都の人口動態統計（届出時の夫の住所により分類）によると、足立区の婚姻件数は令和6年に3,653件で、令和5年の3,386件から267件（約7.9%）増えました。平成31年・令和元年の3,921件と比べると268件（約6.8%）少ない水準です（増減は当サイト算出）。令和6年の婚姻件数は特別区部全体（61,219件）の約6.0%にあたります。",
  },
  {
    q: "足立区の未婚率や未婚者の男女比には、どのような特徴がありますか？",
    a: "令和2年国勢調査から当サイトが算出した足立区の未婚率は、女性は25〜49歳の5つの年齢階級すべてで特別区部を2.2〜3.8ポイント下回っています。男性は25〜29歳で特別区部を下回る一方、30〜49歳では1.4〜3.8ポイント上回っています。25〜49歳の未婚者数は男性42,963人・女性32,434人で、男性が10,529人多く、未婚女性100人に対して未婚男性は132.5人です。未婚率は配偶関係が「不詳」の方を除いて計算しているため、目安としてご覧ください。",
  },
  {
    q: "北千住に結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月18日に取得、都内304件）には、所在地が足立区の相談所は掲載されていません。データベースに載っていない相談所や、オンラインで面談を行う相談所、近隣の上野などで面談を行う相談所もあるため、料金や面談場所は各社の公式サイトでご確認ください。",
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
  headline: "北千住で結婚相談所を探す方へ：足立区の結婚支援の状況、区の婚姻件数の推移、足立区の年代別未婚率と民間の結婚相談所との比較",
  description:
    "足立区の結婚支援の状況と婚姻届の手続き、東京都人口動態統計による足立区の婚姻件数の推移、国勢調査から算出した足立区の年代別未婚率と未婚者数の男女差、当サイトのデータベースの掲載状況、TOKYO縁結びと民間の結婚相談所の費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-04",
  dateModified: "2026-12-04",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kitasenju/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "北千住（足立区）の結婚相談所・婚活支援", item: "https://mu-su-bi-ba.com/knowledge/kitasenju/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeKitasenju() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "北千住（足立区）の結婚相談所・婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          北千住で結婚相談所を探す方へ：足立区の結婚支援の状況、区の婚姻件数の推移、足立区の年代別未婚率と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月4日（区の取組は同日に足立区公式サイトと東京都福祉局、婚姻件数は東京都保健医療局の人口動態統計、未婚率は令和2年国勢調査、都の事業はTOKYOふたりSTORYと東京都の報道発表で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />北千住（足立区）の方が使える公的な婚活支援は、東京都の「TOKYO縁結び」が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>足立区が運営する結婚相談・婚活イベント・新婚世帯向けの家賃補助は確認できませんでした（2026年12月4日時点）</strong>。結婚にまつわる悩みは、区の男女参画プラザの女性相談でも受け付けています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東京都の人口動態統計による足立区の婚姻件数は、<strong>令和6年に3,653件</strong>で、前年より267件（約7.9%）増えました。平成27年〜令和元年は3,700件〜3,900件台でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査から当サイトが算出した足立区の25〜49歳の未婚者は、<strong>男性が女性より10,529人多く</strong>、未婚女性100人に対して未婚男性は132.5人です。女性の未婚率はすべての年齢階級で特別区部を下回っています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東京都の<strong>「TOKYO縁結び」は登録料11,000円（2年間）</strong>です。担当者による支援を求める場合、当サイトが料金を確認した民間22社の1年総額は125,400円〜807,400円です。当サイトのデータベースに、所在地が足立区の相談所は掲載されていません。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">足立区の結婚に関する取組（2026年12月4日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              2026年12月4日に当サイトが足立区公式サイトを確認した範囲では、区が独身の方にお相手を紹介する結婚相談や、区が主催する婚活イベント、新婚世帯の住居費を補助する制度の案内は確認できませんでした。区の「結婚します」のページは、婚姻届・所得控除・国民健康保険・国民年金などの手続きを案内する内容です。東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業でも、区部で掲載されているのは品川区・大田区・世田谷区・北区・板橋区・練馬区・江戸川区で、足立区の掲載はありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>足立区の状況（2026年12月4日時点）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>区の結婚相談（お相手の紹介）</td><td className={td}>確認できませんでした</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>区主催の婚活イベント</td><td className={td}>確認できませんでした（都福祉局の令和8年度一覧にも足立区の掲載なし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚にまつわる悩みの相談</td><td className={td}>男女参画プラザの女性相談（DV相談）。女性相談は月・火・金曜日 午前10時〜午後5時（正午〜午後1時を除く）、水・木曜日 午後2時〜8時。会場はエル・ソフィア2階、完全予約制（予約電話03-3880-5222）。男性相談の窓口もあり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>新婚世帯向けの家賃補助</td><td className={td}>確認できませんでした（区の住宅の「助成・減税」に掲載されているのは住宅用家屋証明書と住宅改良助成制度）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚姻届の提出</td><td className={td}>区役所南館1階 戸籍住民課戸籍届出係で受付。区民事務所では届出不可（次の節で説明）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>区独自の取組</td><td className={td}>3種類のオリジナル婚姻届（テーマ＜風景＞＜ひと＞＜花＞、複写式）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              住まいについては、区の「都営住宅・区営住宅について」のページで、東京都が5月上旬と11月上旬に行う都営住宅の抽せん方式の募集に若年夫婦・子育て世帯向（定期使用住宅）があること、毎月中旬〜下旬にも若年夫婦・子育て世帯等の募集があることが案内されています。区営住宅の家族向は、足立区内に継続して1年以上居住していること・同居親族がいること・所得が基準内であることなどが入居資格で、5月下旬と11月下旬に抽せんでの募集が予定されています。いずれも新婚世帯に限った制度ではありません。区の住宅施策をまとめた「住まいるインフォメーション2026（令和８年度版）」でも、掲載されている助成制度は防災・道路・バリアフリー・環境に関するもので、新婚世帯を対象とした制度は当サイトが確認した範囲では見当たりませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ADACHI_KEKKON_URL} {...ext}>足立区「結婚します」（2012年8月1日更新）</a>・<a href={ADACHI_SODAN_URL} {...ext}>同「女性相談（DV相談）・男性相談（DV相談）のご案内（保育付き）」（2026年4月1日更新）</a>・<a href={ADACHI_JOSE_URL} {...ext}>同「助成・減税」</a>・<a href={ADACHI_KOEI_URL} {...ext}>同「都営住宅・区営住宅について」（2026年11月28日更新）</a>・<a href={ADACHI_SUMAIRU_URL} {...ext}>同「住まいるインフォメーション２０２６(令和８年度版)」（2026年7月17日更新）</a>（<a href={ADACHI_SUMAIRU_PDF_URL} {...ext}>PDF</a>）・<a href={ADACHI_TODOKE_URL} {...ext}>同「戸籍関係の届出一覧」（2026年11月25日更新）</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）</a>（いずれも2026年12月4日確認）。「確認できませんでした」とした項目は、当サイトが同日に足立区公式サイトを確認した範囲での判断です。実施の有無は年度によって変わる可能性があるため、区役所でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">足立区の婚姻届の窓口と受付時間</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              婚姻届は、夫または妻の本籍地か所在地の区市町村に届け出ます。足立区の「戸籍関係の届出一覧」によると、必要なものは届書1通と本人確認資料（マイナンバーカード、運転免許証、パスポートなど）で、証人2人の署名が必要です。令和6年3月1日から、届け出る自治体が本籍地かどうかにかかわらず戸籍謄本の添付は不要になりました。婚姻できる年齢は男女とも18歳以上です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>窓口と受付時間</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>窓口受付</td><td className={td}>区役所南館1階 戸籍住民課戸籍届出係。土曜日・日曜日・祝日と12月29日〜31日、1月2日・3日を除く午前8時30分〜午後5時</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>時間外受付（受領のみ）</td><td className={td}>区役所中央館地下1階。受領（仮受付）となるため、受理証明書等はその場で交付されません。届書は翌日以降の窓口受付時間に審査</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>区民事務所</td><td className={td}>婚姻届の届出はできません（オリジナル婚姻届の配布は各区民事務所でも実施）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              区の「婚姻届の提出をお考えの方へ」では、大安・友引・天赦日・一粒万倍日などの縁起が良いとされる日や、2月14日・7月7日・11月22日は婚姻届を提出する方が多く、手続きにかなりの時間を要すると案内されています。婚姻届を反映した住民票や証明書が必要な場合は、午前中などの早めの時間に届け出ることが勧められています。
            </p>
            <p>
              婚姻届が受理されたことを証明する受理証明書は1通350円で、区民事務所では取り扱っていないため区役所南館1階の戸籍住民課で請求します。区役所の所在地は中央本町一丁目17番1号、問い合わせ先は戸籍住民課戸籍届出係（電話03-3880-5065）です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ADACHI_TODOKE_URL} {...ext}>足立区「戸籍関係の届出一覧」（2026年11月25日更新）</a>・<a href={ADACHI_KONIN_CHUI_URL} {...ext}>同「婚姻届の提出をお考えの方へ」（2026年11月25日更新）</a>・<a href={ADACHI_SHOME_URL} {...ext}>同「足立区の戸籍証明書の発行について」（2026年10月23日更新）</a>（いずれも2026年12月4日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">足立区の婚姻件数・離婚件数の推移（東京都人口動態統計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              東京都保健医療局が公表している人口動態統計の「年次推移（区市町村別）」から、足立区の婚姻件数・離婚件数を転記しました。届出時の夫の住所により分類された値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[400px] text-sm border border-[#E5DCCF]">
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
              婚姻件数は平成27年〜令和元年は3,700件〜3,900件台で推移していましたが、令和2年に3,272件へ減少し、令和3年は3,216件でした。その後は増加に転じ、令和6年は3,653件です。当サイトで計算すると、令和6年は令和5年より267件（約7.9%）、令和3年より437件（約13.6%）多い一方、令和元年の3,921件と比べると268件（約6.8%）少ない水準です。特別区部全体の婚姻件数も令和5年の56,920件から令和6年は61,219件へ約7.6%増えており、足立区の令和6年の婚姻件数は特別区部の約6.0%にあたります。離婚件数は平成28年の1,471件から減少傾向で、令和4年以降は1,100件台です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TOKYO_KUSHI_URL} {...ext}>東京都保健医療局「年次推移（区市町村別）」（2025年12月12日更新）</a>（<a href={TOKYO_KUSHI_XLSX_URL} {...ext}>婚姻・離婚件数（平成14年〜令和6年）（Excel）</a>、届出時の夫の住所により分類）（2026年12月4日確認）。増減・増減率・特別区部に占める割合は同統計の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">足立区の年代別未婚率と未婚者数（令和2年国勢調査・当サイト算出）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の配偶関係別人口から、足立区・東京都特別区部・全国の未婚率を当サイトで算出しました。未婚率は「未婚者数 ÷（総数 − 配偶関係不詳）」で計算しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>足立区 男性</th><th className={th}>足立区 女性</th><th className={th}>特別区部 男性</th><th className={th}>特別区部 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{c.age}</td>
                      <td className={td}>{c.aM}</td>
                      <td className={td}>{c.aF}</td>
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
              足立区の女性の未婚率は、25〜49歳の5つの年齢階級すべてで特別区部を2.2〜3.8ポイント下回っています。男性は25〜29歳では特別区部より1.1ポイント低いものの、30〜34歳で1.4ポイント、45〜49歳では3.8ポイント上回り、年齢が上がるほど差が大きくなっています。男女の未婚率の差も大きく、40〜44歳では男性30.4%に対して女性20.8%、45〜49歳では男性31.3%に対して女性20.3%です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>足立区 未婚男性</th><th className={th}>足立区 未婚女性</th><th className={th}>男女差</th></tr></thead>
                <tbody>
                  {singles.map((s) => (
                    <tr key={s.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{s.age}</td>
                      <td className={td}>{s.m}人</td>
                      <td className={td}>{s.f}人</td>
                      <td className={td}>{s.diff}</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>25〜49歳 計</td><td className={td}>42,963人</td><td className={td}>32,434人</td><td className={td}>男性が10,529人多い</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              足立区では、25〜49歳のすべての年齢階級で未婚男性が未婚女性より多く、差は年齢が上がるにつれて広がり、45〜49歳では男性が3,087人多くなっています。25〜49歳の合計では、未婚女性100人に対して未婚男性は132.5人です（当サイト算出）。区内だけでお相手を探す場合、男性は同じ年代の未婚女性の人数が少ない点を踏まえ、都内全域を対象とする仕組みや、区外の方とも出会える結婚相談所を併用する方法が考えられます。なお、配偶関係が「不詳」の方の割合は、25〜29歳の男性で21.9%（特別区部25.6%、全国10.3%）です。未婚率は不詳を除いて計算しているため実際の値とずれる可能性があり、2020年10月時点の値である点にもご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat、Excel）</a>（2026年12月4日確認）。未婚率・合計・差・比率・不詳の割合は同表の国籍総数の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東京都の「TOKYO縁結び」と「お試し結婚相談」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              足立区には区の婚活事業が確認できないため、公的な仕組みでお相手を探す場合は東京都のAIマッチングシステム「TOKYO縁結び」が選択肢になります。都内在住・在勤・在学の18歳以上の独身の方が対象で、登録料は11,000円（2年間）です。月会費・お見合い料・成婚料はかかりません。累計入会申込数は約42,000人（2026年11月15日時点）です。累計入会申込数は申し込みの累計で、現在活動中の会員数ではありません。
            </p>
            <p>
              入会には独身証明書が必要で、本籍のある区市町村で取得します。足立区では「結婚情報サービス提出用の証明書（独身証明書）」として1通300円で発行しており、申請は本人のみ可能です。本籍が足立区以外の方の独身証明書は当分の間取り扱っていないため、本籍地の区市町村で取得してください。
            </p>
            <p>
              東京都は、TOKYO縁結びの会員が結婚相談所のサービスを無料で体験できる「お試し結婚相談」を実施しています。2026年12月4日に確認した事業ページでは、実施期間は2026年6月8日〜2027年3月31日（2026年5月25日の報道発表時点では2027年1月31日まで）、定員は全888人（毎月111名・先着順、一人1回限り）です。婚活相談・プロフィール作成・無料お見合い1回のAコース（各結婚相談所の入会資格を満たす方が対象、お見合い後の交際サポートは対象外）と、婚活相談・プロフィール作成のBコースがあります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム（TOKYO縁結び）」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={PRESS_OTAMESHI_URL} {...ext}>東京都 報道発表「お試し結婚相談を開始します」（2026年5月25日）</a>・<a href={ADACHI_SHOME_URL} {...ext}>足立区「足立区の戸籍証明書の発行について」（2026年10月23日更新）</a>（いずれも2026年12月4日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイトのデータベースに掲載している足立区の相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月18日に取得、都内304件）には、所在地が足立区の相談所は掲載されていません。北千住駅周辺を含め、足立区内で面談を行う相談所が存在しないという意味ではなく、当サイトの収録範囲に含まれていないという状況です。
            </p>
            <p>
              そのため、北千住から通いやすい区外のサロンに通う方法や、オンラインで面談を行う相談所を利用する方法もあわせてご検討ください。台東区の状況は<Link href="/knowledge/ueno/" className="underline">上野（台東区）のページ</Link>で、都内の相談所は<Link href="/area/tokyo/" className="underline">東京の結婚相談所一覧</Link>で、オンライン型の相談所は<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>で整理しています。料金・面談場所・営業状況は変わる可能性があるため、各社の公式サイトで最新の情報をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※当サイトの相談所データベース（Googleマップの公開情報、2026年8月18日取得）の掲載状況です。データベースに載っていない相談所もあります。</p>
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
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お試し結婚相談（東京都）</td><td className={td}>無料（TOKYO縁結びの会員が対象・2027年3月31日まで・全888人）</td><td className={td}>結婚相談所の相談員による婚活相談・プロフィール作成・お見合い1回（Aコース）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>担当者によるお相手の提案や交際中の相談を行うところが多い</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              <Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。費用を抑えて始める場合は、TOKYO縁結びで活動し、担当者の支援が必要と感じた段階でお試し結婚相談を利用して結婚相談所のサポートを体験する順序が目安になります。足立区では未婚男性が未婚女性より多いため、男性は都内全域や近隣県の会員とも出会える仕組みを選ぶと、お相手の候補を広げやすくなります。料金体系は各社で大きく異なるため、入会前に1年間の総額を確認することをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。最も低い額の相談所は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。各社の料金は<Link href="/compare/" className="underline">料金比較</Link>で整理しています。公的な支援の料金は、本ページの各出典（2026年12月4日確認）によります。</p>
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

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ueno/" className={pill}>上野（台東区）の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/akihabara/" className={pill}>秋葉原の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/suginami/" className={pill}>杉並区の結婚相談所・婚活支援</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>料金比較</Link>
            <Link href="/knowledge/kasai/" className={pill}>加西市の婚活支援</Link>
            <Link href="/knowledge/shimanto/" className={pill}>四万十市の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/ube/" className={pill}>宇部市の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/oogata/" className={pill}>大潟村の婚活支援</Link>
            <Link href="/knowledge/katsushika/" className={pill}>葛飾区の結婚相談所の料金</Link>
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

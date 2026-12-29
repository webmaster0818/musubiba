import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-03 確認）。
// ・武蔵野市が運営する結婚相談・婚活イベント・新婚世帯向けの家賃補助・結婚新生活支援事業の案内が確認できないこと：2026-12-03 に当サイトが武蔵野市公式サイト（ライフイベント「結婚・離婚」、「住宅に関する支援・助成制度について(制度全般)」、「公的住宅」、同サイトを対象としたキーワード検索）を確認した範囲（本文では「確認できませんでした（2026年12月3日時点）」と表記）。市のサイト内検索（server4.musashino.ficsc.jp）は同日に接続できなかったため、検索エンジンでの city.musashino.lg.jp 内検索で代替。「結婚・離婚」のページ（2023年12月28日更新）は婚姻届・離婚届などの手続きと相談窓口の案内
// ・友好都市 富山県南砺市の婚活イベント（令和5年10月8日〜9日・南砺市で開催・武蔵野市は共催ではない・広報協力）：武蔵野市「武蔵野市の友好都市『富山県南砺市』から婚活イベントのお知らせです」（2023年8月24日掲載）
// ・地域少子化対策重点推進交付金を活用した令和8年度の区市町村実施事業に武蔵野市の掲載がないこと（掲載は品川区・大田区・世田谷区・北区・板橋区・練馬区・江戸川区・八王子市・立川市・青梅市・日野市・東大和市・多摩市・西東京市・瑞穂町の15区市町。結婚新生活支援事業は立川市）：東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）
// ・婚姻届の届出先（夫または妻の本籍地・住所地）・市民課（本庁舎東棟1階）平日8時30分〜17時・当直室（本庁舎西棟1階）平日17時〜翌8時30分と土日祝24時間・吉祥寺/武蔵境/中央の各市政センター平日8時30分〜17時・令和8年10月から休日開庁での戸籍届出の取り扱いを終了・令和6年3月1日から戸籍謄本の添付不要・問い合わせ 市民課戸籍係 0422-60-1840：武蔵野市「婚姻届」（2026年9月28日更新）
// ・吉祥寺市政センターの所在地（吉祥寺本町1丁目10番7号 武蔵野商工会館2階）・電話 0422-22-1821・吉祥寺駅北口より徒歩5分・土日祝は閉庁：武蔵野市「吉祥寺市政センター」（2025年9月5日更新）
// ・独身証明書（武蔵野市に本籍がある方・本人のみ・市民課/吉祥寺/武蔵境/中央の各市政センター・オンライン請求可・窓口/郵送/オンラインとも1通300円）：武蔵野市「身分証明書・独身証明書」（2025年10月21日掲載）
// ・受理証明書（1通350円・賞状型1通1,400円・賞状型は市民課のみ）：武蔵野市「受理証明書」（2023年3月20日掲載）
// ・武蔵野市パートナーシップ制度（令和4年4月1日開始・事実婚の方も利用可・法律上の効力はない・東京都との連携協定 令和4年11月1日・事前予約 男女平等推進センター 0422-37-3410）：武蔵野市「武蔵野市パートナーシップ制度」（2026年10月1日更新）
// ・市営住宅（世帯用110戸・うち障害者用8戸）・福祉型住宅（計175戸、子育て世帯用10戸など）・募集は市報で告知：武蔵野市「公的住宅（市営住宅・福祉型住宅・都営住宅など）」
// ・武蔵野市の総人口148,392人・世帯数80,052世帯（令和8年11月1日現在）：武蔵野市公式サイト 各ページ下部の「人口と世帯」
// ・武蔵野市の婚姻件数・離婚件数（平成27年〜令和6年、届出時の夫の住所により分類）：東京都保健医療局「年次推移（区市町村別）」婚姻・離婚件数（平成14年〜令和6年）（Excel、ページ2025年12月12日更新）。増減・増減率は当サイト算出
// ・武蔵野市に本籍を有する方の婚姻件数（平成27年〜令和6年、各年12月末日、届出件数・他市区町村受理分を含む、資料：市民部市民課）：武蔵野市「オープンデータ市勢統計」人口動態の推移（Excel、ページ2026年3月2日更新）。増減・増減率は当サイト算出
// ・武蔵野市・東京都・全国の年齢別未婚者数・配偶関係不詳：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat、国籍総数）。武蔵野市の値は武蔵野市「オープンデータ市勢統計」配偶関係別人口(15歳以上)と一致することを確認。未婚率（配偶関係不詳を除いて算出）・未婚者数の合計・男女差・不詳の割合は当サイト算出
// ・TOKYO縁結びの入会条件・必要書類・登録料11,000円（2年間）・累計入会申込数約42,000人（令和8年11月15日時点）・問い合わせ先：TOKYOふたりSTORY「AIマッチングシステム」。男女比（男性61%・女性39%）：同「会員データ」（PDF、令和8年11月15日時点）
// ・登録料以外の費用がないこと（月会費・お見合い料・成婚料なし）・更新時11,000円：同「よくあるご質問」
// ・お試し結婚相談（令和8年6月8日〜令和9年3月31日（TOKYOふたりSTORY「お試し結婚相談」2026-12-03確認。5月25日の報道発表時点では1月31日まで）・定員888人（毎月111人・先着順）・A/Bコース・Aコースは各相談所の入会資格が必要・交際サポートは対象外）：東京都 報道発表（2026年5月25日）
// ・武蔵野市内の相談所（名称・所在地）：当サイトの相談所データベース data-agencies-tokyo.json（Googleマップの公開情報、2026年8月18日取得）。所在地が武蔵野市の相談所は13件で、うち口コミ3件以上で個別ページがある（indexableAgencies の条件）10件のみリンク。残り3件は件数のみ記載
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const MUSASHINO = "https://www.city.musashino.lg.jp";
const KEKKON_URL = `${MUSASHINO}/mokutekikarasagasu/life_event/kekkon_rikon/index.html`;
const KONIN_URL = `${MUSASHINO}/kurashi_tetsuzuki/todokede_shomei/kosekitodokede/1004538.html`;
const KICHIJOJI_CENTER_URL = `${MUSASHINO}/shisetsu_annai/musashinoshi_kanren/shiseicenter/1000378.html`;
const DOKUSHIN_URL = `${MUSASHINO}/kurashi_tetsuzuki/todokede_shomei/juminhyo_jumintoroku_kosekishomei/1004516.html`;
const JURI_URL = `${MUSASHINO}/kurashi_tetsuzuki/todokede_shomei/juminhyo_jumintoroku_kosekishomei/1017753.html`;
const PARTNERSHIP_URL = `${MUSASHINO}/heiwa_bunka_sports/danjobyodosuisincenter/1040376/1036016.html`;
const JUTAKU_SHIEN_URL = `${MUSASHINO}/kurashi_tetsuzuki/jutaku_shinchiku_zokaichiku/jutaku/1014337.html`;
const KOTEKI_URL = `${MUSASHINO}/kurashi_tetsuzuki/jutaku_shinchiku_zokaichiku/jutaku/kotekijutaku/index.html`;
const NANTO_URL = `${MUSASHINO}/shiseijoho/koho/pressrelease/r5/1044713/1045213.html`;
const OPENDATA_URL = `${MUSASHINO}/shiseijoho/tokeishiryo/shiseitokei/1046163.html`;
const OPENDATA_DOTAI_URL = `${MUSASHINO}/_res/projects/default_project/_page_/001/046/163/opendate-2025/02106.xls`;
const TOKYO_KUSHI_URL = "https://www.hokeniryo.metro.tokyo.lg.jp/kiban/chosa_tokei/jinkodotaitokei/kushityosonbetsu";
const TOKYO_KUSHI_XLSX_URL = "https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/a0517-xlsx";
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_DATA_URL = `${FS}/ai-matching/file/enmusubi_data.pdf`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const PRESS_OTAMESHI_URL = "https://www.metro.tokyo.lg.jp/information/press/2026/05/2026052504";

// 東京都人口動態統計（届出時の夫の住所により分類）と、武蔵野市 市勢統計（武蔵野市に本籍を有する方。届出件数・他市区町村受理分を含む）
const marriages = [
  { year: "平成27年", kon: "988", rikon: "189", honseki: "1,648" },
  { year: "平成28年", kon: "985", rikon: "193", honseki: "1,558" },
  { year: "平成29年", kon: "944", rikon: "191", honseki: "1,567" },
  { year: "平成30年", kon: "955", rikon: "178", honseki: "1,577" },
  { year: "平成31年・令和元年", kon: "942", rikon: "189", honseki: "1,570" },
  { year: "令和2年", kon: "813", rikon: "158", honseki: "1,357" },
  { year: "令和3年", kon: "746", rikon: "175", honseki: "1,283" },
  { year: "令和4年", kon: "833", rikon: "170", honseki: "1,359" },
  { year: "令和5年", kon: "750", rikon: "174", honseki: "1,234" },
  { year: "令和6年", kon: "801", rikon: "187", honseki: "1,349" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", mM: "77.7%", mF: "70.8%", tM: "77.3%", tF: "69.3%", jpM: "72.9%", jpF: "62.4%" },
  { age: "30〜34歳", mM: "47.0%", mF: "40.9%", tM: "48.9%", tF: "40.1%", jpM: "47.4%", jpF: "35.2%" },
  { age: "35〜39歳", mM: "32.2%", mF: "28.6%", tM: "34.2%", tF: "26.6%", jpM: "34.5%", jpF: "23.6%" },
  { age: "40〜44歳", mM: "27.3%", mF: "25.2%", tM: "28.5%", tF: "22.0%", jpM: "29.1%", jpF: "19.4%" },
  { age: "45〜49歳", mM: "26.1%", mF: "23.3%", tM: "27.7%", tF: "21.0%", jpM: "27.2%", jpF: "17.6%" },
];

// 同表の武蔵野市の未婚者数（国籍総数・人）。差は当サイト算出（正の値は男性が多い、負の値は女性が多い）
const singles = [
  { age: "25〜29歳", m: "2,948", f: "2,989", diff: "女性が41人多い" },
  { age: "30〜34歳", m: "1,911", f: "1,816", diff: "男性が95人多い" },
  { age: "35〜39歳", m: "1,477", f: "1,453", diff: "男性が24人多い" },
  { age: "40〜44歳", m: "1,330", f: "1,360", diff: "女性が30人多い" },
  { age: "45〜49歳", m: "1,371", f: "1,345", diff: "男性が26人多い" },
];

// 当サイトの相談所データベース（Googleマップの公開情報、2026年8月18日取得）のうち、所在地が武蔵野市で個別ページがあるもの
const dbAgencies = [
  { slug: "結婚相談所-マリッジ-デザイン-エージェンシー-0977", name: "結婚相談所 マリッジ・デザイン・エージェンシー", address: "東京都武蔵野市吉祥寺本町2丁目11-7" },
  { slug: "Ivory-Salon-Hair-Marriage-ff77", name: "Ivory Salon ‐Hair＆Marriage‐", address: "東京都武蔵野市御殿山1丁目8-2 セシリアルーム 101" },
  { slug: "結婚相談NPO-ブライダルサポーター-9aab", name: "結婚相談NPO ブライダルサポーター", address: "東京都武蔵野市吉祥寺南町2丁目13-4 ユニアスオフィス・ワン 405" },
  { slug: "マリアージュサロン-ブーゼ-6129", name: "マリアージュサロン ブーゼ", address: "東京都武蔵野市吉祥寺北町4丁目4-1 グローリオ吉祥寺アークス" },
  { slug: "結縁-Yue-a219", name: "結縁〜Yue", address: "東京都武蔵野市吉祥寺本町1丁目（データベースの所在地表記に不備があるため番地は省略）" },
  { slug: "Hasegawa-Marriage-Agency-5699", name: "Hasegawa Marriage Agency", address: "東京都武蔵野市吉祥寺本町1丁目20-1 吉祥寺永谷シティプラザ" },
  { slug: "ル-ブーケ-Le-bouquet-82be", name: "ル・ブーケ Le bouquet", address: "東京都武蔵野市吉祥寺南町1丁目2" },
  { slug: "結婚相談所Salon-de-nana-ac6f", name: "結婚相談所Salon de nana", address: "東京都武蔵野市桜堤2丁目7-23" },
  { slug: "結婚相談所えんむすび-8cfa", name: "結婚相談所えんむすび", address: "東京都武蔵野市吉祥寺本町1丁目15-9 岩﨑吉祥寺ビル" },
  { slug: "スイートメイプル-5e23", name: "スイートメイプル", address: "東京都武蔵野市吉祥寺北町1丁目1-1 桜井ビル 2階" },
];

export const metadata: Metadata = {
  title: "吉祥寺（武蔵野市）で結婚相談所を探す方へ｜市の婚活支援の状況、婚姻件数（令和6年801件）と年代別未婚率",
  description:
    "吉祥寺で結婚相談所を探す方向けに、武蔵野市の結婚支援の状況、東京都人口動態統計の市の婚姻件数（令和6年801件）、国勢調査から算出した年代別未婚率、市内の相談所13件、TOKYO縁結びと民間22社の費用を整理しています。",
  alternates: { canonical: "/knowledge/kichijoji/" },
};

const faqs = [
  {
    q: "武蔵野市に、市営の結婚相談所や婚活イベントはありますか？",
    a: "2026年12月3日に当サイトが武蔵野市公式サイトを確認した範囲では、市が独身の方にお相手を紹介する結婚相談や、市が主催する婚活イベントの案内は確認できませんでした。市の「結婚・離婚」のページは、婚姻届や離婚届などの手続きを案内する内容です。東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業の一覧にも、武蔵野市の事業は掲載されていません。なお、2023年には友好都市の富山県南砺市が実施する婚活イベントを市が広報協力として紹介していますが、武蔵野市の共催ではないと明記されています。",
  },
  {
    q: "武蔵野市に新婚世帯向けの家賃補助はありますか？",
    a: "2026年12月3日に当サイトが武蔵野市公式サイトの住宅関連ページ（「住宅に関する支援・助成制度について(制度全般)」「公的住宅」）を確認した範囲では、新婚世帯を対象とした家賃補助や、国の結婚新生活支援事業の案内は確認できませんでした。東京都福祉局の令和8年度の一覧でも、結婚新生活支援事業が掲載されている多摩地域の市は立川市で、武蔵野市の掲載はありません。最新の制度は市役所でご確認ください。",
  },
  {
    q: "武蔵野市では年間何組が結婚していますか？",
    a: "東京都の人口動態統計（届出時の夫の住所により分類）によると、武蔵野市の婚姻件数は令和6年に801件で、令和5年の750件から51件増えました。平成31年・令和元年の942件と比べると141件（約15.0%）少ない水準です（増減は当サイト算出）。武蔵野市の市勢統計には、武蔵野市に本籍がある方の婚姻件数（令和6年1,349件）も掲載されていますが、集計の基準が異なるため、両者を直接比べることはできません。",
  },
  {
    q: "武蔵野市の未婚率は東京都全体と比べて高いですか？",
    a: "令和2年国勢調査から当サイトが算出した武蔵野市の未婚率は、女性は25〜49歳の5つの年齢階級すべてで東京都全体を0.8〜3.2ポイント上回っています。男性は25〜29歳で東京都をわずかに上回る一方、30〜49歳では東京都より1.2〜2.0ポイント低くなっています。25〜49歳の未婚者数は男性9,037人・女性8,963人で、男女の人数はほぼ同じです。未婚率は配偶関係が「不詳」の方を除いて計算しているため、目安としてご覧ください。",
  },
  {
    q: "吉祥寺に結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月18日に取得）では、所在地が武蔵野市の相談所を13件収録しています。このうち10件は個別ページを設けており、多くが吉祥寺本町・吉祥寺南町・吉祥寺北町に所在しています。データベースに載っていない相談所や、オンラインで面談を行う相談所もあるため、料金や面談場所は各社の公式サイトでご確認ください。",
  },
  {
    q: "TOKYO縁結びや結婚相談所に提出する独身証明書は、吉祥寺で取得できますか？",
    a: "武蔵野市に本籍がある方は、吉祥寺駅北口から徒歩5分の吉祥寺市政センター（吉祥寺本町1丁目10番7号 武蔵野商工会館2階）で独身証明書を請求できます。請求できるのは本人のみ（本人以外は委任状が必要）で、手数料は1通300円です。市役所1階の市民課、武蔵境・中央の各市政センター、マイナンバーカードを使ったオンライン請求でも取得できます。本籍が武蔵野市以外の方は、本籍地の区市町村に請求します。",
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
  headline: "吉祥寺（武蔵野市）で結婚相談所を探す方へ：武蔵野市の結婚支援の状況、市の婚姻件数の推移、武蔵野市の年代別未婚率と民間の結婚相談所との比較",
  description:
    "武蔵野市の結婚支援の状況と婚姻届・独身証明書の手続き、東京都人口動態統計と市勢統計による婚姻件数の推移、国勢調査から算出した武蔵野市の年代別未婚率と未婚者数、当サイトのデータベースに収録している武蔵野市の相談所、TOKYO縁結びと民間の結婚相談所の費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kichijoji/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "吉祥寺（武蔵野市）の結婚相談所・婚活支援", item: "https://mu-su-bi-ba.com/knowledge/kichijoji/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeKichijoji() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "吉祥寺（武蔵野市）の結婚相談所・婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          吉祥寺（武蔵野市）で結婚相談所を探す方へ：武蔵野市の結婚支援の状況、市の婚姻件数の推移、武蔵野市の年代別未婚率と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月3日（市の取組は同日に武蔵野市公式サイトと東京都福祉局、婚姻件数は東京都保健医療局の人口動態統計と武蔵野市の市勢統計、未婚率は令和2年国勢調査、都の事業はTOKYOふたりSTORYと東京都の報道発表で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />武蔵野市の方が使える公的な婚活支援は、東京都の「TOKYO縁結び」が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>武蔵野市が運営する結婚相談・婚活イベント・新婚世帯向けの家賃補助は確認できませんでした（2026年12月3日時点）</strong>。市の「結婚・離婚」のページは、婚姻届などの手続きを案内しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東京都の人口動態統計による武蔵野市の婚姻件数は、<strong>令和6年に801件</strong>で、令和5年（750件）より51件多くなっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査から当サイトが算出した武蔵野市の未婚率は、<strong>女性は25〜49歳のすべての年齢階級で東京都全体を上回り</strong>、男性は30〜49歳で東京都を下回ります。25〜49歳の未婚者数は<strong>男性9,037人・女性8,963人でほぼ同数</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東京都の<strong>「TOKYO縁結び」は登録料11,000円（2年間）</strong>です。担当者による支援を求める場合、当サイトが料金を確認した民間22社の1年総額は125,400円〜807,400円です。当サイトのデータベースには、所在地が武蔵野市の相談所が13件あります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">武蔵野市の結婚に関する取組（2026年12月3日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              吉祥寺駅の周辺は武蔵野市に位置するため、本ページでは「吉祥寺」で結婚相談所を探している方を対象に、武蔵野市の情報を整理しています。武蔵野市の総人口は148,392人、世帯数は80,052世帯です（令和8年11月1日現在）。2026年12月3日に当サイトが武蔵野市公式サイトを確認した範囲では、市が独身の方にお相手を紹介する結婚相談や、市が主催する婚活イベント、新婚世帯の住居費を補助する制度の案内は確認できませんでした。市の「結婚・離婚」のページは、婚姻届・離婚届・国民年金などの手続きと、女性や外国人の方向けの相談窓口を案内する内容です。
            </p>
            <p>
              東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業には15区市町が掲載されており、多摩地域の市では八王子市・立川市・青梅市・日野市・東大和市・多摩市・西東京市の事業が載っていますが、武蔵野市の掲載はありません。新婚世帯の家賃や引越費用を支援する結婚新生活支援事業は、同じ一覧では立川市の事業として掲載されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>武蔵野市の状況（2026年12月3日時点）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市の結婚相談（お相手の紹介）</td><td className={td}>確認できませんでした（市の「結婚・離婚」のページは手続きの案内）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市主催の婚活イベント</td><td className={td}>確認できませんでした（2023年に友好都市の富山県南砺市の婚活イベントを広報協力として紹介。武蔵野市は共催ではないと明記）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>新婚世帯向けの家賃補助・結婚新生活支援事業</td><td className={td}>確認できませんでした（市の住宅支援の一覧にも、都福祉局の令和8年度一覧にも掲載なし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚姻届の提出</td><td className={td}>市民課（本庁舎東棟1階）と吉祥寺・武蔵境・中央の各市政センターで平日8時30分〜17時に受付。夜間・土日祝は本庁舎西棟1階の当直室</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>パートナーシップ制度</td><td className={td}>令和4年4月1日開始。同性同士に限らず事実婚の方も利用可能（法律上の効力はありません）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              武蔵野市の「婚姻届」のページによると、令和8年10月から休日開庁での戸籍届出の取り扱いは終了しており、夜間や休日の届出は当直室で受け付けています。令和6年3月1日からは戸籍謄本の添付が不要になりました。吉祥寺市政センターは吉祥寺駅北口から徒歩5分の武蔵野商工会館2階にあり、平日の開庁時間内であれば婚姻届を提出できます。届出の受理を証明する受理証明書は1通350円で、賞状型の受理証明書（1通1,400円）は市民課でのみ請求できます。
            </p>
            <p>
              住まいについては、市の「公的住宅」のページで、市営住宅（世帯用110戸、うち障害者用8戸）と福祉型住宅（子育て世帯用10戸を含む計175戸）が案内されており、募集は市報で告知されます。いずれも新婚世帯を対象とした区分ではなく、所得などの入居資格があります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KEKKON_URL} {...ext}>武蔵野市「結婚・離婚」（2023年12月28日更新）</a>・<a href={KONIN_URL} {...ext}>同「婚姻届」（2026年9月28日更新）</a>・<a href={KICHIJOJI_CENTER_URL} {...ext}>同「吉祥寺市政センター」（2025年9月5日更新）</a>・<a href={JURI_URL} {...ext}>同「受理証明書」（2023年3月20日掲載）</a>・<a href={PARTNERSHIP_URL} {...ext}>同「武蔵野市パートナーシップ制度」（2026年10月1日更新）</a>・<a href={JUTAKU_SHIEN_URL} {...ext}>同「住宅に関する支援・助成制度について(制度全般)」（2024年9月5日更新）</a>・<a href={KOTEKI_URL} {...ext}>同「公的住宅（市営住宅・福祉型住宅・都営住宅など）」</a>・<a href={NANTO_URL} {...ext}>同「武蔵野市の友好都市『富山県南砺市』から婚活イベントのお知らせです」（2023年8月24日掲載）</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）</a>（いずれも2026年12月3日確認）。人口と世帯数は武蔵野市公式サイトの掲載値（令和8年11月1日現在）です。「確認できませんでした」とした項目は、当サイトが同日に武蔵野市公式サイトを確認した範囲での判断です。実施の有無は年度によって変わる可能性があるため、市役所でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">武蔵野市の婚姻件数・離婚件数の推移（東京都人口動態統計・武蔵野市市勢統計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              武蔵野市の婚姻件数は、集計の基準が異なる2つの統計で確認できます。東京都保健医療局の人口動態統計は、届出時の夫の住所が武蔵野市である婚姻を集計した値です。武蔵野市の市勢統計は、武蔵野市に本籍がある方の婚姻を集計した値で、他の区市町村で受理された届出も含みます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>婚姻件数（都の人口動態統計）</th><th className={th}>離婚件数（同）</th><th className={th}>参考：本籍が武蔵野市の方の婚姻件数（市勢統計）</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.year} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{m.year}</td>
                      <td className={td}>{m.kon}件</td>
                      <td className={td}>{m.rikon}件</td>
                      <td className={td}>{m.honseki}件</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              東京都の人口動態統計では、武蔵野市の婚姻件数は平成27年から平成31年・令和元年まで900件台で推移し、令和2年に813件、令和3年に746件へ減少しました。その後は増減を繰り返し、令和6年は801件です。当サイトで計算すると、令和6年は令和3年より55件（約7.4%）多い一方、平成31年・令和元年と比べると141件（約15.0%）少ない水準です。離婚件数は令和2年以降、150件台〜180件台で推移しています。
            </p>
            <p>
              本籍が武蔵野市の方の婚姻件数も、平成31年・令和元年の1,570件から令和6年の1,349件へと221件（約14.1%）減っており、2つの統計で減少の幅はおおむね同じです。本籍を基準とする件数には市外に住む方の婚姻も含まれるため、市内に住む方の動向を見る場合は都の人口動態統計の値を目安としてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TOKYO_KUSHI_URL} {...ext}>東京都保健医療局「年次推移（区市町村別）」（2025年12月12日更新）</a>（<a href={TOKYO_KUSHI_XLSX_URL} {...ext}>婚姻・離婚件数（平成14年〜令和6年）（Excel）</a>、届出時の夫の住所により分類）・<a href={OPENDATA_URL} {...ext}>武蔵野市「オープンデータ市勢統計」（2026年3月2日更新）</a>（<a href={OPENDATA_DOTAI_URL} {...ext}>人口動態の推移（Excel）</a>、資料：市民部市民課、各年12月末日）（いずれも2026年12月3日確認）。増減・増減率は同統計の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">武蔵野市の年代別未婚率と未婚者数（令和2年国勢調査・当サイト算出）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の配偶関係別人口から、武蔵野市・東京都・全国の未婚率を当サイトで算出しました。未婚率は「未婚者数 ÷（総数 − 配偶関係不詳）」で計算しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>武蔵野市 男性</th><th className={th}>武蔵野市 女性</th><th className={th}>東京都 男性</th><th className={th}>東京都 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{c.age}</td>
                      <td className={td}>{c.mM}</td>
                      <td className={td}>{c.mF}</td>
                      <td className={td}>{c.tM}</td>
                      <td className={td}>{c.tF}</td>
                      <td className={td}>{c.jpM}</td>
                      <td className={td}>{c.jpF}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              武蔵野市の女性の未婚率は、25〜49歳の5つの年齢階級すべてで東京都全体を0.8〜3.2ポイント上回っており、差が最も大きいのは40〜44歳（武蔵野市25.2%、東京都22.0%）です。男性は25〜29歳で東京都を0.4ポイント上回りますが、30〜49歳では東京都より1.2〜2.0ポイント低くなっています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>武蔵野市 未婚男性</th><th className={th}>武蔵野市 未婚女性</th><th className={th}>男女の差</th></tr></thead>
                <tbody>
                  {singles.map((s) => (
                    <tr key={s.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{s.age}</td>
                      <td className={td}>{s.m}人</td>
                      <td className={td}>{s.f}人</td>
                      <td className={td}>{s.diff}</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>25〜49歳 計</td><td className={td}>9,037人</td><td className={td}>8,963人</td><td className={td}>男性が74人多い</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              武蔵野市では、25〜49歳の未婚者数の男女差が年齢階級ごとに数十人程度で、合計では未婚女性100人に対して未婚男性は100.8人です（当サイト算出）。配偶関係が「不詳」の方の割合は、35〜39歳の男性で13.0%（東京都15.0%、全国6.2%）です。未婚率は不詳を除いて計算しているため実際の値とずれる可能性があり、2020年10月時点の値である点にもご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat、Excel）</a>（2026年12月3日確認）。武蔵野市の値は<a href={OPENDATA_URL} {...ext}>武蔵野市「オープンデータ市勢統計」</a>の「配偶関係別人口(15歳以上)」とも一致しています。未婚率・合計・差・比率・不詳の割合は同表の国籍総数の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東京都の「TOKYO縁結び」と「お試し結婚相談」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              武蔵野市には市の婚活事業が確認できないため、公的な仕組みでお相手を探す場合は東京都のAIマッチングシステム「TOKYO縁結び」が選択肢になります。都内在住・在勤・在学の18歳以上の独身の方が対象で、登録料は11,000円（2年間）です。月会費・お見合い料・成婚料はかかりません。累計入会申込数は約42,000人（2026年11月15日時点）、会員の男女比は男性61%・女性39%です。累計入会申込数は申し込みの累計で、現在活動中の会員数ではありません。
            </p>
            <p>
              入会には独身証明書が必要で、本籍のある区市町村で取得します。本籍が武蔵野市の方は、市役所1階の市民課のほか、吉祥寺・武蔵境・中央の各市政センターやオンライン請求で取得できます（本人のみ、1通300円）。本籍が武蔵野市以外の方は、本籍地の区市町村に請求します。
            </p>
            <p>
              東京都は2026年6月8日〜2027年3月31日に、TOKYO縁結びの会員が結婚相談所のサービスを無料で体験できる「お試し結婚相談」を実施しています。定員は888人（毎月111人・先着順）で、婚活相談・プロフィール作成・無料お見合い1回のAコース（各結婚相談所の入会資格を満たす方が対象、お見合い後の交際サポートは対象外）と、婚活相談・プロフィール作成のBコースがあります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム（TOKYO縁結び）」</a>・<a href={ENMUSUBI_DATA_URL} {...ext}>同「会員データ」（PDF、2026年11月15日時点）</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={PRESS_OTAMESHI_URL} {...ext}>東京都 報道発表「お試し結婚相談を開始します」（2026年5月25日）</a>・<a href={DOKUSHIN_URL} {...ext}>武蔵野市「身分証明書・独身証明書」（2025年10月21日掲載）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイトのデータベースに掲載している武蔵野市の相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月18日に取得）では、所在地が武蔵野市の相談所を13件収録しています。このうち個別ページを設けている10件を以下に掲載します。残りの3件はGoogleマップの掲載情報が少ないため、個別ページを設けていません。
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
              10件のうち8件は吉祥寺本町・吉祥寺南町・吉祥寺北町に所在しています。市外のサロンに通う方法や、オンラインで面談を行う相談所を利用する方法もあります。都内の相談所は<Link href="/area/tokyo/" className="underline">東京の結婚相談所一覧</Link>で整理しています。料金・面談場所・営業状況は変わる可能性があるため、各社の公式サイトで最新の情報をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※相談所名と所在地は当サイトの相談所データベース（Googleマップの公開情報、2026年8月18日取得）によります。所在地の数字は半角に統一しています。掲載順は推奨順ではありません。データベースに載っていない相談所もあります。</p>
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
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お試し結婚相談（東京都）</td><td className={td}>無料（TOKYO縁結びの会員が対象・2027年3月31日まで・定員888人）</td><td className={td}>結婚相談所の相談員による婚活相談・プロフィール作成・お見合い1回（Aコース）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>担当者によるお相手の提案や交際中の相談を行うところが多い</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              <Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。費用を抑えて始める場合は、TOKYO縁結びで活動し、担当者の支援が必要と感じた段階でお試し結婚相談を利用して結婚相談所のサポートを体験する順序が目安になります。対面での面談を重視する方は、吉祥寺駅周辺など通いやすい場所にサロンがある相談所を比較する方法もあります。料金体系は各社で大きく異なるため、入会前に1年間の総額を確認することをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。最も低い額の相談所は2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。各社の料金は<Link href="/compare/" className="underline">料金比較</Link>で整理しています。公的な支援の料金は、本ページの各出典（2026年12月3日確認）によります。</p>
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
            <Link href="/knowledge/nakano/" className={pill}>中野区の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/setagaya/" className={pill}>世田谷区の結婚相談・婚活支援</Link>
            <Link href="/knowledge/jiyugaoka/" className={pill}>自由が丘（目黒区）の結婚相談・婚活支援</Link>
            <Link href="/knowledge/suginami/" className={pill}>杉並区の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/saikon-age/" className={pill}>再婚の平均年齢</Link>
            <Link href="/knowledge/chiba-station/" className={pill}>千葉駅周辺の結婚相談所</Link>
            <Link href="/knowledge/numazu/" className={pill}>沼津市の結婚相談所・婚活支援</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

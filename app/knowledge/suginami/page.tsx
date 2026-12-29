import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-03 確認）。
// ・杉並区が運営する結婚相談（お相手の紹介）・区主催の婚活イベント・新婚世帯向けの家賃補助が確認できないこと：2026-12-03 に当サイトが杉並区公式サイト（「戸籍・住民票」「戸籍の届出」「住まい」「住まいに関する助成・支援」「公的住宅入居者募集」「交流自治体の実施イベント一覧」、site:city.suginami.tokyo.jp での検索）を確認した範囲（本文では「確認できませんでした（2026年12月3日時点）」と表記）
// ・平成31年度〜令和3年度の総合戦略に「結婚に向けた出会いの場の創出」（民間事業者等が実施する婚活イベントを区が支援）・「交流自治体との連携による若者の出会いの場の創出支援」が掲げられていたこと：杉並区「杉並区まち・ひと・しごと創生総合戦略（平成31年度〜33年度）」資料８（PDF）
// ・交流自治体の今年度の実施イベント一覧に結婚・出会いに関するイベントの掲載がないこと：杉並区「交流自治体の実施イベント一覧」（2026年7月16日更新）
// ・地域少子化対策重点推進交付金を活用した令和8年度の区市町村実施事業に杉並区の掲載がないこと（区部は品川区・大田区・世田谷区・北区・板橋区・練馬区・江戸川区）：東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）
// ・男女平等推進センター一般相談（恋愛・結婚などの悩み、電話03-5307-0619、月火木金9時〜17時・水9時〜20時、面接は火・金の予約制）：杉並区「家族や生き方などの悩み相談」（2026年1月21日更新）
// ・家賃助成（区営住宅の優遇抽せんに落選したひとり親・多子世帯、30万円）：杉並区「家賃助成」（2025年4月1日更新）。転居費用助成（低所得世帯の区内転居、単身上限15万円・2人以上上限20万円）：同「転居費用助成」（2025年12月22日更新）
// ・都営住宅の5月・11月の募集で若年夫婦・子育て世帯向け定期使用住宅も同時募集・区営住宅の同居親族に内縁関係者・パートナーシップ関係にある方を含むこと：杉並区「区営住宅・都営住宅」（2026年8月18日更新）
// ・東京広域勤労者サービスセンター（フレンドリーげんき）の結婚祝い金20,000円（杉並区・豊島区・北区・荒川区の従業員500人以下の事業所単位で加入、入会金200円・月会費500円）：杉並区「勤労者支援」（2026年4月8日更新）
// ・婚姻届の届出先・なみすけの婚姻届・戸籍証明書の添付が原則不要（令和6年3月1日から）・受付窓口と時間・休日夜間は区役所地下1階（青梅街道側）・問い合わせ 区民課戸籍係 03-5307-0624：杉並区「婚姻届」（2026年12月1日更新）
// ・婚姻届などの届出が特に多い日（1月1日、2月14日、7月7日、11月22日、11月23日、12月24日、12月25日、ゾロ目の日、大型連休明けなど）：杉並区「戸籍の届出の注意点」（2026年12月1日更新）
// ・庁内での撮影は原則禁止だが、婚姻等の届出の記念を目的に行う撮影は除くこと（令和6年4月から）：杉並区「庁舎内での撮影等の禁止について（6年4月26日）」（2025年4月1日更新）
// ・独身証明書（杉並区に本籍のある方・本人のみ・1通300円・区民課区民係（区役所東棟1階）と区民事務所）：杉並区「独身証明書がほしいとき」（2026年11月11日更新）
// ・杉並区の婚姻件数・離婚件数・婚姻率（令和2年〜令和6年、杉並区に住所を有する日本人、婚姻率は日本人人口千対）：杉並区「令和6年杉並区の人口動態統計（確定数）」（ページ2026年2月4日更新、PDF 表１・表２）。増減・増減率は当サイト算出
// ・戸籍届出取扱件数のうち婚姻（令和2年度〜令和6年度、資料：区民生活部区民課）：杉並区統計書 令和7年（2025年）版 2-11（2026年4月1日更新）
// ・杉並区・特別区部・全国の年齢別未婚者数・配偶関係不詳：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）・未婚者数の合計・男女差・不詳の割合は当サイト算出
// ・TOKYO縁結びの入会条件・必要書類・登録料11,000円（2年間）・累計入会申込数約42,000人（令和8年11月15日時点）：TOKYOふたりSTORY「AIマッチングシステム」。男女比（男性61%・女性39%）：同「会員データ」（PDF、令和8年11月15日時点）
// ・登録料以外の費用がないこと（月会費・お見合い料・成婚料なし）・更新時11,000円：同「よくあるご質問」
// ・お試し結婚相談（実施期間 令和8年6月8日〜令和9年3月31日・全888人・毎月111名先着順・一人1回限り・A/Bコース・Aコースは各相談所の入会資格が必要・交際サポートは対象外）：TOKYOふたりSTORY「お試し結婚相談」。報道発表（2026年5月25日）時点の期間は令和9年1月31日まで
// ・杉並区内の相談所（名称・所在地）：当サイトの相談所データベース data-agencies-tokyo.json（Googleマップの公開情報、2026年8月18日取得）。所在地が杉並区の相談所は1件（WishBell Communications、南荻窪1丁目）。件数が3件未満のため個別ページへのリンクは設けていない。同社公式サイトのタイトル「吉祥寺・杉並区荻窪の結婚相談所ならWishBell」は2026-12-03 確認
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const SUGI = "https://www.city.suginami.tokyo.jp";
const SUGI_KONIN_URL = `${SUGI}/s018/10726.html`;
const SUGI_TODOKE_CHUI_URL = `${SUGI}/s018/10739.html`;
const SUGI_SATSUEI_URL = `${SUGI}/s011/news/17570.html`;
const SUGI_DOKUSHIN_URL = `${SUGI}/s018/10746.html`;
const SUGI_SOUDAN_URL = `${SUGI}/s017/1811.html`;
const SUGI_YACHIN_URL = `${SUGI}/s093/19877.html`;
const SUGI_TENKYO_URL = `${SUGI}/s093/19882.html`;
const SUGI_KOEI_URL = `${SUGI}/s093/1852.html`;
const SUGI_KINRO_URL = `${SUGI}/s121/18897.html`;
const SUGI_KORYU_URL = `${SUGI}/s030/594.html`;
const SUGI_SENRYAKU_URL = `${SUGI}/documents/5969/siryou8.pdf`;
const SUGI_DOUTAI_URL = `${SUGI}/s045/24895.html`;
const SUGI_DOUTAI_PDF_URL = `${SUGI}/documents/24895/r6jinkoudoutai.pdf`;
const SUGI_TOUKEI_URL = `${SUGI}/s016/25271.html`;
const SUGI_TOUKEI_211_URL = `${SUGI}/documents/25271/r7-2-11.xls`;
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_DATA_URL = `${FS}/ai-matching/file/enmusubi_data.pdf`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const PRESS_OTAMESHI_URL = "https://www.metro.tokyo.lg.jp/information/press/2026/05/2026052504";

// 令和6年杉並区の人口動態統計（確定数）表１・表２。杉並区に住所を有する日本人の届出。婚姻率は日本人人口千対
const marriages = [
  { year: "令和2年", kon: "3,368", rikon: "695", rate: "6.0" },
  { year: "令和3年", kon: "3,201", rikon: "693", rate: "5.8" },
  { year: "令和4年", kon: "3,379", rikon: "642", rate: "6.1" },
  { year: "令和5年", kon: "3,214", rikon: "663", rate: "5.8" },
  { year: "令和6年", kon: "3,415", rikon: "730", rate: "6.1" },
];

// 杉並区統計書 令和7年版 2-11 戸籍届出取扱件数（年度、資料：区民生活部区民課）
const koninToriatsukai = [
  { year: "令和2年度", n: "6,134" },
  { year: "令和3年度", n: "6,482" },
  { year: "令和4年度", n: "6,150" },
  { year: "令和5年度", n: "5,991" },
  { year: "令和6年度", n: "6,560" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", sM: "78.8%", sF: "74.1%", kuM: "77.0%", kuF: "69.5%", jpM: "72.9%", jpF: "62.4%" },
  { age: "30〜34歳", sM: "51.7%", sF: "47.2%", kuM: "48.7%", kuF: "40.9%", jpM: "47.4%", jpF: "35.2%" },
  { age: "35〜39歳", sM: "35.3%", sF: "32.2%", kuM: "34.0%", kuF: "27.6%", jpM: "34.5%", jpF: "23.6%" },
  { age: "40〜44歳", sM: "29.0%", sF: "27.7%", kuM: "28.3%", kuF: "23.3%", jpM: "29.1%", jpF: "19.4%" },
  { age: "45〜49歳", sM: "28.3%", sF: "25.7%", kuM: "27.5%", kuF: "22.5%", jpM: "27.2%", jpF: "17.6%" },
];

// 同表の杉並区の未婚者数（国籍総数・人）。差は当サイト算出
const singles = [
  { age: "25〜29歳", m: "12,231", f: "13,722", diff: "女性が1,491人多い" },
  { age: "30〜34歳", m: "8,642", f: "8,926", diff: "女性が284人多い" },
  { age: "35〜39歳", m: "6,414", f: "6,292", diff: "男性が122人多い" },
  { age: "40〜44歳", m: "5,462", f: "5,579", diff: "女性が117人多い" },
  { age: "45〜49歳", m: "5,505", f: "5,550", diff: "女性が45人多い" },
];

export const metadata: Metadata = {
  title: "杉並区で結婚相談所を探す方へ｜区の結婚支援の状況、婚姻件数（令和6年3,415組）と年代別未婚率",
  description:
    "杉並区で結婚相談所を探す方向けに、区の結婚支援の状況と婚姻届の窓口、区の人口動態統計による婚姻件数（令和6年3,415組）、国勢調査から算出した年代別未婚率、TOKYO縁結びと民間22社の費用を整理しています。",
  alternates: { canonical: "/knowledge/suginami/" },
};

const faqs = [
  {
    q: "杉並区に、区営の結婚相談所や婚活イベントはありますか？",
    a: "2026年12月3日に当サイトが杉並区公式サイトを確認した範囲では、区が独身の方にお相手を紹介する結婚相談や、区が主催する婚活イベントの案内は確認できませんでした。東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業の一覧にも、杉並区の事業は掲載されていません。なお、区の男女平等推進センターの一般相談では、恋愛や結婚に関する悩みも専門の相談員が受け付けています（電話03-5307-0619）。",
  },
  {
    q: "杉並区に新婚世帯向けの家賃補助はありますか？",
    a: "2026年12月3日に当サイトが杉並区公式サイトの住宅関連ページを確認した範囲では、新婚世帯を対象とした家賃補助は確認できませんでした。区の家賃助成は区営住宅の優遇抽せんに落選したひとり親世帯・多子世帯が対象で、転居費用助成は所得などの要件を満たす世帯の区内転居が対象です。都営住宅については、5月と11月の募集で若年夫婦・子育て世帯向けの定期使用住宅も同時に募集されることが区のページで案内されています。最新の制度は区役所でご確認ください。",
  },
  {
    q: "杉並区では年間何組が結婚していますか？",
    a: "杉並区の人口動態統計（確定数）によると、杉並区に住所がある日本人の婚姻件数は令和6年に3,415組で、令和3年の3,201組から214組（約6.7%）増えています（増減は当サイト算出）。令和2年〜令和6年は3,200組〜3,400組台で推移しており、人口千人当たりの婚姻率は5.8〜6.1です。",
  },
  {
    q: "杉並区の未婚率は特別区部と比べて高いですか？",
    a: "令和2年国勢調査から当サイトが算出した杉並区の未婚率は、25〜49歳の5つの年齢階級すべてで、男女とも特別区部を上回っています。差は女性のほうが大きく、女性は特別区部より3.2〜6.3ポイント、男性は0.7〜3.0ポイント高くなっています。未婚率は配偶関係が「不詳」の方を除いて計算しているため、目安としてご覧ください。",
  },
  {
    q: "杉並区内に結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月18日に取得）で所在地が杉並区の相談所は、南荻窪1丁目の1件（WishBell Communications）です。データベースに載っていない相談所や、オンラインで面談を行う相談所、近隣の吉祥寺・中野・新宿などで面談を行う相談所もあるため、料金や面談場所は各社の公式サイトでご確認ください。",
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
  headline: "杉並区で結婚相談所を探す方へ：杉並区の結婚支援の状況、区の婚姻件数の推移、杉並区の年代別未婚率と民間の結婚相談所との比較",
  description:
    "杉並区の結婚支援の状況と婚姻届の手続き、杉並区の人口動態統計による婚姻件数の推移、国勢調査から算出した杉並区の年代別未婚率と未婚者数、当サイトのデータベースに収録している杉並区の相談所、TOKYO縁結びと民間の結婚相談所の費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-03",
  dateModified: "2026-12-03",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/suginami/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "杉並区の結婚相談所・婚活支援", item: "https://mu-su-bi-ba.com/knowledge/suginami/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeSuginami() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "杉並区の結婚相談所・婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          杉並区で結婚相談所を探す方へ：杉並区の結婚支援の状況、区の婚姻件数の推移、杉並区の年代別未婚率と民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月3日（区の取組は同日に杉並区公式サイトと東京都福祉局、婚姻件数は杉並区の人口動態統計と杉並区統計書、未婚率は令和2年国勢調査、都の事業はTOKYOふたりSTORYと東京都の報道発表で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />杉並区の方が使える公的な婚活支援は、東京都の「TOKYO縁結び」が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>杉並区が運営する結婚相談・婚活イベント・新婚世帯向けの家賃補助は確認できませんでした（2026年12月3日時点）</strong>。恋愛や結婚の悩みは、区の男女平等推進センターの一般相談で受け付けています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>杉並区の人口動態統計による杉並区民（日本人）の婚姻件数は、<strong>令和6年に3,415組</strong>で、令和2年〜令和6年は3,200組〜3,400組台で推移しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査から当サイトが算出した杉並区の未婚率は、<strong>25〜49歳のすべての年齢階級で男女とも特別区部を上回り、特に女性の差が大きく</strong>なっています（3.2〜6.3ポイント）。25〜49歳の未婚者は<strong>女性が男性より1,815人多く</strong>なっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東京都の<strong>「TOKYO縁結び」は登録料11,000円（2年間）</strong>です。担当者による支援を求める場合、当サイトが料金を確認した民間22社の1年総額は125,400円〜807,400円です。当サイトのデータベースで所在地が杉並区の相談所は1件です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">杉並区の結婚に関する取組（2026年12月3日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              2026年12月3日に当サイトが杉並区公式サイトを確認した範囲では、区が独身の方にお相手を紹介する結婚相談や、区が主催する婚活イベント、新婚世帯の住居費を補助する制度の案内は確認できませんでした。区の交流自治体（名寄市・東吾妻町・小千谷市など）の今年度の実施イベント一覧も、特産品の販売や写真展が中心で、結婚や出会いに関するイベントは掲載されていません。東京都福祉局が公表している令和8年度の地域少子化対策重点推進交付金の区市町村実施事業でも、区部で掲載されているのは品川区・大田区・世田谷区・北区・板橋区・練馬区・江戸川区で、杉並区の掲載はありません。
            </p>
            <p>
              なお、区の「杉並区まち・ひと・しごと創生総合戦略（平成31年度〜33年度）」には、「結婚に向けた出会いの場の創出」として民間事業者等が実施する婚活イベントを区が支援すること、「交流自治体との連携による若者の出会いの場の創出支援」が掲げられていました。これは2019年度〜2021年度の計画で、2026年12月3日時点で現行の事業として案内されているページは確認できませんでした。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>杉並区の状況（2026年12月3日時点）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>区の結婚相談（お相手の紹介）</td><td className={td}>確認できませんでした</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>区主催の婚活イベント</td><td className={td}>確認できませんでした（都福祉局の令和8年度一覧にも杉並区の掲載なし）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>恋愛・結婚の悩みの相談</td><td className={td}>男女平等推進センター一般相談（電話03-5307-0619、月・火・木・金曜日は午前9時〜午後5時、水曜日は午前9時〜午後8時。面接相談は火・金曜日の予約制）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>新婚世帯向けの家賃補助</td><td className={td}>確認できませんでした（区の家賃助成はひとり親・多子世帯、転居費用助成は所得要件を満たす世帯の区内転居が対象）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚姻届の提出</td><td className={td}>区民課戸籍係（区役所1階3番）で平日午前8時30分〜午後5時に受付。区民事務所・土曜日・休日夜間の窓口もあり（次の節で説明）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>区独自の取組</td><td className={td}>杉並区公式アニメキャラクター「なみすけ」がデザインされた婚姻届</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              住まいについては、区の「区営住宅・都営住宅」のページで、東京都が5月と11月に行う都営住宅の抽せん方式の募集では若年夫婦・子育て世帯向けの定期使用住宅も同時に募集されることが案内されています。区営住宅は区内に引き続き2年以上住んでいることや所得基準などの申込資格があり、同居親族には内縁関係やパートナーシップ関係にある方も含まれます。いずれも新婚世帯に限った制度ではありません。
            </p>
            <p>
              また、杉並区・豊島区・北区・荒川区の従業員500人以下の事業所を対象とする東京広域勤労者サービスセンター（フレンドリーげんき）では、会員向けの給付金の一つとして結婚祝い金20,000円が設けられています。事業所単位での加入（入会金200円・月会費500円）が前提で、個人で申し込む制度ではありません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SUGI_SOUDAN_URL} {...ext}>杉並区「家族や生き方などの悩み相談」（2026年1月21日更新）</a>・<a href={SUGI_YACHIN_URL} {...ext}>同「家賃助成」（2025年4月1日更新）</a>・<a href={SUGI_TENKYO_URL} {...ext}>同「転居費用助成」（2025年12月22日更新）</a>・<a href={SUGI_KOEI_URL} {...ext}>同「区営住宅・都営住宅」（2026年8月18日更新）</a>・<a href={SUGI_KINRO_URL} {...ext}>同「勤労者支援」（2026年4月8日更新）</a>・<a href={SUGI_KORYU_URL} {...ext}>同「交流自治体の実施イベント一覧」（2026年7月16日更新）</a>・<a href={SUGI_SENRYAKU_URL} {...ext}>同「杉並区まち・ひと・しごと創生総合戦略（平成31年度〜33年度）」（PDF）</a>・<a href={SUGI_KONIN_URL} {...ext}>同「婚姻届」（2026年12月1日更新）</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」（2026年10月1日更新）</a>（いずれも2026年12月3日確認）。「確認できませんでした」とした項目は、当サイトが同日に杉並区公式サイトを確認した範囲での判断です。実施の有無は年度によって変わる可能性があるため、区役所でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">杉並区の婚姻届の窓口と受付時間</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              婚姻届は、夫または妻の本籍地か所在地の区市町村に届け出ます。杉並区の「婚姻届」のページによると、必要なものは届書1通と本人確認資料で、令和6年3月1日から戸籍証明書の添付は原則不要になりました。区では「なみすけ」がデザインされた婚姻届を用意しており、雑誌の付録などの婚姻届も必要事項が適切に記入されていれば利用できます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>曜日・時間帯</th><th className={th}>窓口と受付時間</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>平日</td><td className={td}>区民課戸籍係（区役所1階3番）月〜金曜日 午前8時30分〜午後5時。区民事務所は月・火・木・金曜日 午前8時30分〜午後5時、水曜日 午前8時30分〜午後7時（水曜日の午後5時以降は預かりのみ）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>土曜日（預かりのみ）</td><td className={td}>区民課区民係 第1・3・5土曜日 午前9時〜午後5時、区民事務所 第2・4土曜日 午前9時〜午後5時（いずれも祝日を除く）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>休日・夜間（預かりのみ）</td><td className={td}>区役所地下1階（青梅街道側）。平日は午後5時〜翌日午前8時30分、土曜日・日曜日・祝日は終日（第1・3・5土曜日の午前9時〜午後5時を除く）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              預かりとなった届書は翌開庁日に審査され、受理となった場合は届け出た日が戸籍に記載される婚姻日になります。区民事務所で届け出られるのは日本国内で婚姻する日本人同士の方に限られ、夫妻の一方が外国人の場合は区民課戸籍係で届け出ます。区の「戸籍の届出の注意点」では、1月1日・2月14日・7月7日・11月22日・11月23日・12月24日・12月25日・ゾロ目の日・大型連休明けなどは例年届出が特に多く、待ち時間が長くなる場合があると案内されています。
            </p>
            <p>
              区役所の庁舎内での撮影は令和6年4月から原則として禁止されていますが、婚姻等の届出の記念を目的に行う撮影は、庁内の秩序や公務に支障をきたさない行為として禁止の対象から除かれています。問い合わせ先は区民生活部区民課戸籍係（電話03-5307-0624、区役所は阿佐谷南1丁目15番1号）です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SUGI_KONIN_URL} {...ext}>杉並区「婚姻届」（2026年12月1日更新）</a>・<a href={SUGI_TODOKE_CHUI_URL} {...ext}>同「戸籍の届出の注意点」（2026年12月1日更新）</a>・<a href={SUGI_SATSUEI_URL} {...ext}>同「庁舎内での撮影等の禁止について（6年4月26日）」（2025年4月1日更新）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">杉並区の婚姻件数・離婚件数の推移（杉並区の人口動態統計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              杉並保健所が公表している「令和6年杉並区の人口動態統計（確定数）」には、杉並区に住所がある日本人の婚姻件数・離婚件数と、日本人人口千人当たりの婚姻率・離婚率が掲載されています。区が厚生労働省の人口動態統計の情報を利用して独自に集計した値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th><th className={th}>婚姻率（人口千対）</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.year} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{m.year}</td>
                      <td className={td}>{m.kon}組</td>
                      <td className={td}>{m.rikon}組</td>
                      <td className={td}>{m.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              婚姻件数は令和2年の3,368組から令和3年に3,201組へ減り、その後は増減を繰り返しています。令和6年は3,415組で、当サイトで計算すると令和3年より214組（約6.7%）、令和2年より47組多い水準です。婚姻率は5.8〜6.1の範囲で推移しています。離婚件数は640組〜730組で、令和6年の730組は5年間で最も多い値です。
            </p>
            <p>
              参考として、杉並区統計書の「戸籍届出取扱件数」では、区が取り扱った婚姻の届出は令和6年度に6,560件でした。こちらは年度単位で区が取り扱った届出の件数で、杉並区に住む方の婚姻件数とは集計の対象が異なるため、上の表の値とは一致しません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[360px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年度</th><th className={th}>戸籍届出取扱件数のうち婚姻</th></tr></thead>
                <tbody>
                  {koninToriatsukai.map((k) => (
                    <tr key={k.year} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{k.year}</td>
                      <td className={td}>{k.n}件</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SUGI_DOUTAI_URL} {...ext}>杉並区「令和6年杉並区の人口動態統計（確定数）」（2026年2月4日更新）</a>（<a href={SUGI_DOUTAI_PDF_URL} {...ext}>PDF 表１ 人口動態総覧・表２ 人口動態率</a>）・<a href={SUGI_TOUKEI_URL} {...ext}>同「杉並区統計書 令和7年（2025年）版 2 人口」（2026年4月1日更新）</a>（<a href={SUGI_TOUKEI_211_URL} {...ext}>2-11 戸籍届出取扱件数（Excel）</a>、資料：区民生活部区民課）（いずれも2026年12月3日確認）。人口動態統計の値は東京都保健医療局の公表値と異なる場合があると注記されています。増減は同資料の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">杉並区の年代別未婚率と未婚者数（令和2年国勢調査・当サイト算出）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の配偶関係別人口から、杉並区・東京都特別区部・全国の未婚率を当サイトで算出しました。未婚率は「未婚者数 ÷（総数 − 配偶関係不詳）」で計算しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>杉並区 男性</th><th className={th}>杉並区 女性</th><th className={th}>特別区部 男性</th><th className={th}>特別区部 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{c.age}</td>
                      <td className={td}>{c.sM}</td>
                      <td className={td}>{c.sF}</td>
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
              杉並区の未婚率は、25〜49歳の5つの年齢階級すべてで男女とも特別区部を上回っています。男性の差は0.7〜3.0ポイントにとどまる一方、女性は3.2〜6.3ポイント高く、差が最も大きいのは30〜34歳（杉並区47.2%、特別区部40.9%）です。35歳以上の女性でも、杉並区は25%台〜32%台と特別区部より高い水準です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>杉並区 未婚男性</th><th className={th}>杉並区 未婚女性</th><th className={th}>男女差</th></tr></thead>
                <tbody>
                  {singles.map((s) => (
                    <tr key={s.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{s.age}</td>
                      <td className={td}>{s.m}人</td>
                      <td className={td}>{s.f}人</td>
                      <td className={td}>{s.diff}</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>25〜49歳 計</td><td className={td}>38,254人</td><td className={td}>40,069人</td><td className={td}>女性が1,815人多い</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              杉並区では、35〜39歳を除く年齢階級で未婚女性が未婚男性より多く、特に25〜29歳では女性が1,491人多くなっています。25〜49歳の合計では、未婚女性100人に対して未婚男性は95.5人です（当サイト算出）。また、配偶関係が「不詳」の方の割合は、25〜29歳の男性で27.0%（特別区部25.6%、全国10.3%）です。未婚率は不詳を除いて計算しているため実際の値とずれる可能性があり、2020年10月時点の値である点にもご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat、Excel）</a>（2026年12月3日確認）。未婚率・合計・差・比率・不詳の割合は同表の国籍総数の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東京都の「TOKYO縁結び」と「お試し結婚相談」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              杉並区には区の婚活事業が確認できないため、公的な仕組みでお相手を探す場合は東京都のAIマッチングシステム「TOKYO縁結び」が選択肢になります。都内在住・在勤・在学の18歳以上の独身の方が対象で、登録料は11,000円（2年間）です。月会費・お見合い料・成婚料はかかりません。累計入会申込数は約42,000人（2026年11月15日時点）、会員の男女比は男性61%・女性39%です。累計入会申込数は申し込みの累計で、現在活動中の会員数ではありません。
            </p>
            <p>
              入会には独身証明書が必要で、本籍のある区市町村で取得します。本籍が杉並区の方は、区民課区民係（区役所東棟1階）または区民事務所で申請できます（本人のみ、1通300円）。区役所の窓口は平日午前8時30分〜午後5時と第1・3・5土曜日午前9時〜午後5時、区民事務所は平日午前8時30分〜午後5時（水曜日は午後7時まで）と第2・4土曜日午前9時〜午後5時です。指定の用紙がある場合は区役所での申請となります。
            </p>
            <p>
              東京都は、TOKYO縁結びの会員が結婚相談所のサービスを無料で体験できる「お試し結婚相談」を実施しています。2026年12月3日に確認した事業ページでは、実施期間は2026年6月8日〜2027年3月31日（2026年5月25日の報道発表時点では2027年1月31日まで）、定員は全888人（毎月111名・先着順、一人1回限り）です。婚活相談・プロフィール作成・無料お見合い1回のAコース（各結婚相談所の入会資格を満たす方が対象、お見合い後の交際サポートは対象外）と、婚活相談・プロフィール作成のBコースがあります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム（TOKYO縁結び）」</a>・<a href={ENMUSUBI_DATA_URL} {...ext}>同「会員データ」（PDF、2026年11月15日時点）</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>同「よくあるご質問」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={PRESS_OTAMESHI_URL} {...ext}>東京都 報道発表「お試し結婚相談を開始します」（2026年5月25日）</a>・<a href={SUGI_DOKUSHIN_URL} {...ext}>杉並区「独身証明書がほしいとき」（2026年11月11日更新）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイトのデータベースに掲載している杉並区の相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月18日に取得）で、所在地が杉並区の相談所は1件です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>所在地（データベース掲載値）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>WishBell Communications</td><td className={td}>東京都杉並区南荻窪1丁目42-8</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              同社の公式サイトでは、吉祥寺と杉並区荻窪の結婚相談所として案内されています（2026年12月3日確認）。区内の相談所の掲載数が少ないため、区外のサロンに通う方法や、オンラインで面談を行う相談所を利用する方法もあわせてご検討ください。都内の相談所は<Link href="/area/tokyo/" className="underline">東京の結婚相談所一覧</Link>で、隣接する地域は<Link href="/knowledge/nakano/" className="underline">中野区</Link>・<Link href="/knowledge/kichijoji/" className="underline">吉祥寺（武蔵野市）</Link>のページで整理しています。料金・面談場所・営業状況は変わる可能性があるため、各社の公式サイトで最新の情報をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※相談所名と所在地は当サイトの相談所データベース（Googleマップの公開情報、2026年8月18日取得）によります。掲載は推奨を意味するものではありません。データベースに載っていない相談所もあります。</p>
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
              <Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。費用を抑えて始める場合は、TOKYO縁結びで活動し、担当者の支援が必要と感じた段階でお試し結婚相談を利用して結婚相談所のサポートを体験する順序が目安になります。お相手の提案や交際中の助言を継続して受けたい方は、民間の結婚相談所への入会を検討する方法があります。料金体系は各社で大きく異なるため、入会前に1年間の総額を確認することをおすすめします。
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
            <Link href="/knowledge/nerima/" className={pill}>練馬区の結婚相談所の料金</Link>
            <Link href="/knowledge/nakano/" className={pill}>中野区の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/kichijoji/" className={pill}>吉祥寺（武蔵野市）の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/setagaya/" className={pill}>世田谷区の結婚相談・婚活支援</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/saikon-age/" className={pill}>再婚の平均年齢</Link>
            <Link href="/knowledge/chiba-station/" className={pill}>千葉駅周辺の結婚相談所</Link>
            <Link href="/knowledge/numazu/" className={pill}>沼津市の結婚相談所・婚活支援</Link>
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

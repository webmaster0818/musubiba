import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-04 確認）。
// ・千代田区婚活支援事業助成（TOKYO縁結びの利用登録料・更新料11,000円を全額助成・1人1回限り・区内在住・独身・申請日が属する年度の4月1日時点で20歳以上49歳未満・令和8年度は令和8年10月1日〜令和9年3月31日に支払った方・区民ポータルサイトから申請・会員証のスクリーンショットと支払いを確認できる書類・問い合わせ コミュニティ総務課管理係 03-5211-4181）：千代田区「TOKYO縁結び登録費用助成」（2026年11月16日更新）
// ・令和8年10月1日開始・自治体が登録料を全額助成する取組は都内初・若年・ミドル世代単身者等支援施策の一環：千代田区 報道発表（令和8年10月1日配信）
// ・区が東京都の結婚支援事業（TOKYOふたりSTORY・TOKYO縁結び・交流イベント・Web相談）を案内していること：千代田区「東京都 結婚支援事業についてのお知らせ」（2025年10月10日更新）
// ・次世代育成住宅助成（親元近居助成の対象は区内に引き続き5年以上居住する親がいる新婚世帯・子育て世帯、新婚世帯は婚姻届出日から2年以内の夫婦またはパートナーシップ関係の方のみの世帯、区内転居助成は子育て世帯のみ、2人世帯の年間所得189万6千円〜1,038万8千円・専有面積30.0平方メートル以上、2人世帯の家賃助成は1年目月44,000円〜8年目月16,000円、転居費用助成一律10万円（初回のみ）、原則として契約締結前に仮申請、先着順、問い合わせ 住宅課住宅管理係 03-5211-4319）：千代田区「次世代育成住宅助成」（2026年7月5日更新）。8年間の合計は当サイト算出（世帯人数が2人のまま変わらない場合）
// ・千代田区の婚姻件数・離婚件数（平成14年〜令和6年）：東京都保健医療局「人口動態統計 年次推移（区市町村別）」婚姻・離婚件数（CSV）。増減・倍率は当サイト算出
// ・千代田区・特別区部・全国の年齢別未婚者数・配偶関係不詳：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）・未婚者数の合計・男女差・不詳の割合は当サイト算出
// ・TOKYO縁結びの入会条件（18歳以上の独身・都内在住・在勤・在学）・登録料11,000円（2年間）・累計入会申込数約42,000人（令和8年11月15日時点）：TOKYOふたりSTORY「AIマッチングシステム」
// ・お試し結婚相談（実施期間 令和8年6月8日〜令和9年3月31日・全888人・毎月111名先着順・一人1回限り・A/Bコース・交際サポートは対象外）：TOKYOふたりSTORY「お試し結婚相談」。報道発表（2026年5月25日）時点の期間は令和9年1月31日まで
// ・千代田区内の相談所（名称・所在地）：当サイトの相談所データベース data-agencies-tokyo.json（Googleマップの公開情報、2026年8月18日取得）。所在地が千代田区の相談所は7件（有楽町3・丸の内2・紀尾井町1・九段南1）で、いずれも個別ページあり。外神田・神田・台東区秋葉原を所在地とする相談所は0件。台東区は3件（上野2丁目・上野3丁目・蔵前1丁目、/knowledge/ueno/ で紹介）。料金・評点は掲載しない
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CHIYODA = "https://www.city.chiyoda.lg.jp";
const CHIYODA_JOSEI_URL = `${CHIYODA}/koho/kurashi/volunteer/tokyoemmusubi-josei.html`;
const CHIYODA_PRESS_URL = `${CHIYODA}/koho/kuse/koho/pressrelease/r8/r810/20261001.html`;
const CHIYODA_KEKKONSHIEN_URL = `${CHIYODA}/koho/kurashi/volunteer/tokyo-kekkonshien.html`;
const CHIYODA_JISEDAI_URL = `${CHIYODA}/koho/machizukuri/sumai/jose/jisedai.html`;
const HOKENIRYO_KUSHI_URL = "https://www.hokeniryo.metro.tokyo.lg.jp/kiban/chosa_tokei/jinkodotaitokei/kushityosonbetsu";
const HOKENIRYO_KON_CSV_URL = "https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/05konninnrikon-1-csv";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const OTAMESHI_URL = `${FS}/ai-matching/otameshi/introduction.html`;
const PRESS_OTAMESHI_URL = "https://www.metro.tokyo.lg.jp/information/press/2026/05/2026052504";

// 東京都保健医療局「人口動態統計 年次推移（区市町村別）」婚姻・離婚件数
const marriages = [
  { year: "平成26年", kon: "542", rikon: "94" },
  { year: "平成27年", kon: "579", rikon: "117" },
  { year: "平成28年", kon: "625", rikon: "125" },
  { year: "平成29年", kon: "635", rikon: "119" },
  { year: "平成30年", kon: "584", rikon: "121" },
  { year: "令和元年", kon: "684", rikon: "134" },
  { year: "令和2年", kon: "590", rikon: "131" },
  { year: "令和3年", kon: "565", rikon: "109" },
  { year: "令和4年", kon: "630", rikon: "115" },
  { year: "令和5年", kon: "612", rikon: "118" },
  { year: "令和6年", kon: "604", rikon: "115" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", cM: "78.7%", cF: "65.7%", kuM: "77.0%", kuF: "69.5%", jpM: "72.9%", jpF: "62.4%" },
  { age: "30〜34歳", cM: "49.3%", cF: "34.7%", kuM: "48.7%", kuF: "40.9%", jpM: "47.4%", jpF: "35.2%" },
  { age: "35〜39歳", cM: "31.6%", cF: "22.4%", kuM: "34.0%", kuF: "27.6%", jpM: "34.5%", jpF: "23.6%" },
  { age: "40〜44歳", cM: "25.8%", cF: "19.8%", kuM: "28.3%", kuF: "23.3%", jpM: "29.1%", jpF: "19.4%" },
  { age: "45〜49歳", cM: "20.6%", cF: "20.6%", kuM: "27.5%", kuF: "22.5%", jpM: "27.2%", jpF: "17.6%" },
];

// 同表の千代田区の未婚者数（国籍総数・人）。差は当サイト算出（マイナスは女性が多いことを示す）
const singles = [
  { age: "25〜29歳", m: "1,559", f: "1,235", diff: "324" },
  { age: "30〜34歳", m: "1,049", f: "745", diff: "304" },
  { age: "35〜39歳", m: "771", f: "544", diff: "227" },
  { age: "40〜44歳", m: "645", f: "512", diff: "133" },
  { age: "45〜49歳", m: "502", f: "533", diff: "−31（女性が多い）" },
];

// 千代田区「次世代育成住宅助成」家賃助成額一覧（新婚世帯＝2人世帯・親元近居、月額）
const rent = [
  { y: "1年目", v: "44,000円" },
  { y: "2年目", v: "40,000円" },
  { y: "3年目", v: "36,000円" },
  { y: "4年目", v: "32,000円" },
  { y: "5年目", v: "28,000円" },
  { y: "6年目", v: "24,000円" },
  { y: "7年目", v: "20,000円" },
  { y: "8年目", v: "16,000円" },
];

// 当サイトの相談所データベース（Googleマップの公開情報、2026年8月18日取得）で所在地が千代田区の相談所。所在地の数字は半角に統一
const dbAgencies = [
  { slug: "結婚相談所IBJメンバーズ-有楽町店-0800", name: "結婚相談所IBJメンバーズ 有楽町店", address: "東京都千代田区有楽町2丁目10-1 東京交通会館 6F" },
  { slug: "結婚相談所パートナーエージェント銀座店-c4d5", name: "結婚相談所パートナーエージェント銀座店", address: "東京都千代田区有楽町2丁目5-1 有楽町センタービル 14階" },
  { slug: "結婚相談所ボンデクリック-有楽町サロン-6aad", name: "結婚相談所ボンデクリック 有楽町サロン", address: "東京都千代田区有楽町1丁目6-3 日比谷頴川ビル" },
  { slug: "結婚相談所-M-sブライダルジャパンインターナショナル-東京-5e46", name: "結婚相談所 M'sブライダルジャパンインターナショナル 東京", address: "東京都千代田区丸の内1丁目11-1 パシフィックセンチュリープレイス丸の内" },
  { slug: "Clarence-国際結婚相談所-b592", name: "Clarence 国際結婚相談所", address: "東京都千代田区丸の内2丁目3-2 1階" },
  { slug: "結婚相談所-ホテルニューオータニ-マリッジ-コンシェルジュ-2ef4", name: "【結婚相談所】ホテルニューオータニ マリッジ コンシェルジュ", address: "東京都千代田区紀尾井町4-1 ザ・メイン 宴会場階（データベースの表記を一部整理）" },
  { slug: "千代田区九段の結婚相談所-坂の上マリッジ-ff78", name: "千代田区九段の結婚相談所 坂の上マリッジ", address: "東京都千代田区九段南2丁目4-15" },
];

export const metadata: Metadata = {
  title: "秋葉原で結婚相談所を探す方へ｜千代田区のTOKYO縁結び登録料全額助成と区内の相談所7件",
  description:
    "秋葉原周辺で結婚相談所を探す方向けに、千代田区のTOKYO縁結び登録料11,000円の全額助成、新婚世帯の親元近居助成、区の婚姻件数（令和6年604件）、年代別未婚率、区内の相談所7件と民間22社の費用を整理しています。",
  alternates: { canonical: "/knowledge/akihabara/" },
};

const faqs = [
  {
    q: "秋葉原のある千代田区に、婚活の支援はありますか？",
    a: "千代田区は2026年10月1日から「千代田区婚活支援事業助成」として、東京都のAIマッチングシステム「TOKYO縁結び」の利用登録料11,000円を全額助成しています。対象は、千代田区に住所があり、独身で、申請日が属する年度の4月1日時点で20歳以上49歳未満の方です。令和8年度は2026年10月1日〜2027年3月31日に登録料または更新料を支払った方が対象で、助成は1人1回限りです。区の報道発表では、TOKYO縁結びの登録料を自治体が全額助成する取組は都内初とされています（2026年12月4日確認）。",
  },
  {
    q: "秋葉原で働いていますが、千代田区の助成は受けられますか？",
    a: "千代田区の登録料助成は「千代田区に住所を有する方」が対象のため、区外にお住まいで秋葉原に勤務している方は対象外です。一方、TOKYO縁結び自体は都内在住・在勤・在学の18歳以上の独身の方が入会できるため、在勤の方は登録料11,000円（2年間）を自己負担すれば利用できます（2026年12月4日確認）。",
  },
  {
    q: "秋葉原駅の近くに結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月18日に取得）では、外神田・神田・台東区秋葉原を所在地とする相談所は収録されていません。千代田区内では7件（有楽町3件・丸の内2件・紀尾井町1件・九段南1件）、台東区内では3件（上野2件・蔵前1件）を収録しています。データベースに載っていない相談所や、オンラインで面談を行う相談所もあるため、面談場所は各社の公式サイトでご確認ください。",
  },
  {
    q: "千代田区に新婚世帯向けの家賃助成はありますか？",
    a: "千代田区の「次世代育成住宅助成」の親元近居助成は、区内に引き続き5年以上住んでいる親がいる新婚世帯（婚姻届出日から2年以内の夫婦またはパートナーシップ関係の方のみの世帯）が、区内の民間賃貸住宅などに住み替える場合に利用できます。2人世帯の家賃助成は1年目が月44,000円で、8年目の月16,000円まで段階的に減ります。親が区内にいない新婚世帯だけで利用できる区の家賃助成は、同ページでは案内されていません（2026年12月4日確認）。",
  },
  {
    q: "千代田区では年間何組が結婚していますか？",
    a: "東京都保健医療局の人口動態統計によると、千代田区の婚姻件数は令和6年に604件でした。最も多かった令和元年（684件）と比べると80件少ない一方、平成14年（235件）と比べると約2.6倍です（増減・倍率は当サイト算出）。",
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
  headline: "秋葉原で結婚相談所を探す方へ：千代田区のTOKYO縁結び登録料の全額助成、新婚世帯の住宅助成、区の婚姻件数と年代別未婚率、区内の相談所",
  description:
    "千代田区のTOKYO縁結び登録料全額助成と次世代育成住宅助成（親元近居）、東京都の人口動態統計による千代田区の婚姻件数の推移、国勢調査から算出した千代田区の年代別未婚率と未婚者数、当サイトのデータベースに収録している千代田区の相談所、TOKYO縁結びと民間の結婚相談所の費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-04",
  dateModified: "2026-12-04",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/akihabara/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "秋葉原（千代田区）の結婚相談所・婚活支援", item: "https://mu-su-bi-ba.com/knowledge/akihabara/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeAkihabara() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "秋葉原（千代田区）の結婚相談所・婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          秋葉原で結婚相談所を探す方へ：千代田区のTOKYO縁結び登録料の全額助成、新婚世帯の住宅助成、区の婚姻件数と年代別未婚率、区内の相談所
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月4日（区の取組は同日に千代田区公式サイト、婚姻件数は東京都保健医療局の人口動態統計、未婚率は令和2年国勢調査、都の事業はTOKYOふたりSTORYと東京都の報道発表で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />千代田区にお住まいの方は、TOKYO縁結びの登録料11,000円を区の助成で全額まかなえます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>秋葉原は千代田区と台東区にまたがる地域です。本ページでは千代田区を中心に整理しています（台東区は<Link href="/knowledge/ueno/" className="underline">上野のページ</Link>で整理しています）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>千代田区は2026年10月1日から、<strong>東京都の「TOKYO縁結び」の登録料11,000円を全額助成</strong>しています。対象は区内在住・独身・20歳以上49歳未満（年度の4月1日時点）の方で、1人1回限りです。区外にお住まいで秋葉原に勤務している方は対象外です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>東京都の人口動態統計による千代田区の婚姻件数は<strong>令和6年に604件</strong>です。新婚世帯は、区内に5年以上住む親がいる場合に<strong>家賃助成（2人世帯は1年目月44,000円）</strong>を利用できます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトのデータベースでは、<strong>外神田・神田・台東区秋葉原を所在地とする相談所はなく</strong>、千代田区内の7件は有楽町・丸の内・紀尾井町・九段南にあります。民間22社の1年総額は125,400円〜807,400円です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">千代田区の「TOKYO縁結び」登録料の全額助成（2026年12月4日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              千代田区は、若年・ミドル世代単身者等支援施策の一環として、2026年10月1日から「千代田区婚活支援事業助成」を始めました。東京都のAIマッチングシステム「TOKYO縁結び」の利用登録料（または更新料）11,000円を全額助成する制度で、区の報道発表では、TOKYO縁結びの登録料を自治体が全額助成する取組は都内初とされています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容（2026年12月4日時点）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>助成額</td><td className={td}>1人につき11,000円（TOKYO縁結びの登録料の全額）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象者</td><td className={td}>千代田区に住所があり、独身で、申請日が属する年度の4月1日時点で20歳以上49歳未満の方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象となる支払い</td><td className={td}>申請年度内に支払ったTOKYO縁結びの利用登録または更新の費用（令和8年度は2026年10月1日〜2027年3月31日の支払い）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>回数</td><td className={td}>1人1回限り</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請方法</td><td className={td}>区民ポータルサイトでアカウント登録（無料）のうえ申請。会員証のスクリーンショット（会員番号・氏名・期限・紹介開始日が載ったもの）と、クレジットカード利用明細など支払いを確認できる書類が必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ</td><td className={td}>千代田区 地域振興部コミュニティ総務課管理係（03-5211-4181）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              この助成の対象は千代田区にお住まいの方に限られます。秋葉原の職場に通っている区外在住の方は助成の対象外ですが、TOKYO縁結び自体は都内在勤の方も入会できます。区はこのほか、東京都の結婚支援ポータルサイト「TOKYOふたりSTORY」、交流イベント、Web相談も区のページで案内しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CHIYODA_JOSEI_URL} {...ext}>千代田区「TOKYO縁結び登録費用助成」（2026年11月16日更新）</a>・<a href={CHIYODA_PRESS_URL} {...ext}>同 報道発表「都内初AIマッチングシステム「TOKYO縁結び」登録料の全額助成を開始」（令和8年10月1日配信）</a>・<a href={CHIYODA_KEKKONSHIEN_URL} {...ext}>同「東京都 結婚支援事業についてのお知らせ」（2025年10月10日更新）</a>（いずれも2026年12月4日確認）。助成の内容や受付期間は年度によって変わる可能性があるため、申請前に区のページでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">新婚世帯が使える千代田区の住宅助成（次世代育成住宅助成）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              千代田区の「次世代育成住宅助成」には、親元近居助成と区内転居助成があります。新婚世帯が対象になるのは親元近居助成で、区内に引き続き5年以上住んでいる親がいる新婚世帯（本申請日時点で婚姻届出日から2年以内の夫婦、または受理日から2年以内のパートナーシップ関係の方のみで構成される世帯）が、区外から区内へ、または区内で住み替える場合に利用できます。区内転居助成は子育て世帯のみが対象です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>助成年</th><th className={th}>家賃助成の月額（2人世帯・親元近居）</th></tr></thead>
                <tbody>
                  {rent.map((r) => (
                    <tr key={r.y} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.y}</td>
                      <td className={td}>{r.v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              主な要件は、2人世帯の年間所得の合計が189万6千円〜1,038万8千円であること、住み替え先の専有面積が30.0平方メートル以上であること、住み替え先の地域の町会に加入することなどです。原則として住み替え先の契約締結前に「仮申請」が必要で、受付は先着順です。初回の転居時には転居費用として一律10万円の助成もあります。2人世帯のまま8年間助成を受けた場合、家賃助成の合計は288万円になります（当サイト算出。子どもが生まれて世帯人数が変わると月額も変わります）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CHIYODA_JISEDAI_URL} {...ext}>千代田区「次世代育成住宅助成」（2026年7月5日更新）</a>（2026年12月4日確認）。8年間の合計は同ページの助成額一覧から当サイトが算出しました。問い合わせは千代田区住宅課住宅管理係（03-5211-4319）です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">千代田区の婚姻件数・離婚件数の推移（東京都「人口動態統計」）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              東京都保健医療局は、区市町村別の婚姻件数・離婚件数の年次推移を公表しています。千代田区の平成26年以降の値は次のとおりです。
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
              千代田区の婚姻件数は平成14年の235件から増え、令和元年に684件となりました。令和2年以降は565件〜630件で推移しており、令和6年は604件です。当サイトで計算すると、令和6年は令和元年より80件（約12%）少なく、平成14年の約2.6倍です。区の人口規模が小さいため、年ごとの増減は区内の結婚の動きを示す目安としてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HOKENIRYO_KUSHI_URL} {...ext}>東京都保健医療局「人口動態統計 年次推移（区市町村別）」</a>（<a href={HOKENIRYO_KON_CSV_URL} {...ext}>婚姻・離婚件数（平成14年〜令和6年）CSV</a>、2026年12月4日確認）。増減・倍率は同資料の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">千代田区の年代別未婚率と未婚者数（令和2年国勢調査・当サイト算出）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の配偶関係別人口から、千代田区・東京都特別区部・全国の未婚率を当サイトで算出しました。未婚率は「未婚者数 ÷（総数 − 配偶関係不詳）」で計算しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>千代田区 男性</th><th className={th}>千代田区 女性</th><th className={th}>特別区部 男性</th><th className={th}>特別区部 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{c.age}</td>
                      <td className={td}>{c.cM}</td>
                      <td className={td}>{c.cF}</td>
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
              千代田区の男性の未婚率は、25〜34歳では特別区部をやや上回る一方、35歳以上では特別区部を下回り、45〜49歳では20.6%と特別区部（27.5%）より6.9ポイント低くなっています。女性はすべての年齢階級で特別区部を下回り、30〜34歳では34.7%と特別区部（40.9%）より6.2ポイント低い値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>千代田区 未婚男性</th><th className={th}>千代田区 未婚女性</th><th className={th}>男性が多い人数</th></tr></thead>
                <tbody>
                  {singles.map((s) => (
                    <tr key={s.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{s.age}</td>
                      <td className={td}>{s.m}人</td>
                      <td className={td}>{s.f}人</td>
                      <td className={td}>{s.diff}人</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>25〜49歳 計</td><td className={td}>4,526人</td><td className={td}>3,569人</td><td className={td}>957人</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              千代田区の25〜49歳の未婚者は男性4,526人・女性3,569人で、未婚女性100人に対して未婚男性は126.8人です（当サイト算出）。45〜49歳のみ未婚女性が未婚男性より31人多くなっています。ただし、千代田区は配偶関係が「不詳」の方の割合が高く、25〜29歳の男性では32.9%（特別区部25.6%、全国10.3%）です。未婚率は不詳を除いて計算しているため実際の値とずれる可能性があり、2020年10月時点の値である点にもご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat、Excel）</a>（2026年12月4日確認）。未婚率・合計・差・比率・不詳の割合は同表の国籍総数の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">東京都の「TOKYO縁結び」と「お試し結婚相談」</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              東京都のAIマッチングシステム「TOKYO縁結び」は、都内在住・在勤・在学で結婚を希望する18歳以上の独身の方が対象です。登録料は11,000円（本登録が完了し活動を始めた日の翌月1日から2年間）で、累計入会申込数は約42,000人（2026年11月15日時点）です。千代田区にお住まいで条件を満たす方は、前述の区の助成で登録料の全額が戻ります。入会の流れは<Link href="/knowledge/suginami/" className="underline">杉並区のページ</Link>や<Link href="/knowledge/kichijoji/" className="underline">吉祥寺のページ</Link>でも整理しています。
            </p>
            <p>
              東京都は、TOKYO縁結びの会員が結婚相談所のサービスを無料で体験できる「お試し結婚相談」を実施しています。2026年12月4日に確認した事業ページでは、実施期間は2026年6月8日〜2027年3月31日（2026年5月25日の報道発表時点では2027年1月31日まで）、定員は全888人（毎月111名・先着順、一人1回限り）です。婚活相談・プロフィール作成・無料お見合い1回のAコースと、婚活相談・プロフィール作成のBコースがあり、お見合い後の交際サポートは対象外です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム（TOKYO縁結び）」</a>・<a href={OTAMESHI_URL} {...ext}>同「お試し結婚相談」</a>・<a href={PRESS_OTAMESHI_URL} {...ext}>東京都 報道発表「お試し結婚相談を開始します」（2026年5月25日）</a>（いずれも2026年12月4日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイトのデータベースに掲載している千代田区の相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに2026年8月18日に取得）では、秋葉原駅周辺の外神田・神田・台東区秋葉原を所在地とする相談所は収録されていません。千代田区内では次の7件を収録しており、いずれも個別ページを設けています。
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
              7件の所在地は有楽町3件・丸の内2件・紀尾井町1件・九段南1件です。台東区内の3件（上野2丁目・上野3丁目・蔵前1丁目）は<Link href="/knowledge/ueno/" className="underline">上野のページ</Link>で紹介しています。オンラインで面談を行う相談所は<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>、都内の相談所は<Link href="/area/tokyo/" className="underline">東京の結婚相談所一覧</Link>で整理しています。料金・面談場所・営業状況は変わる可能性があるため、各社の公式サイトで最新の情報をご確認ください。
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
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>TOKYO縁結び（東京都）</td><td className={td}>11,000円/2年（千代田区在住・20歳以上49歳未満の独身の方は区の助成で実質0円、1人1回限り）</td><td className={td}>AIによる紹介・会員自身の検索</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お試し結婚相談（東京都）</td><td className={td}>無料（TOKYO縁結びの会員が対象・2027年3月31日まで・全888人）</td><td className={td}>結婚相談所の相談員による婚活相談・プロフィール作成・お見合い1回（Aコース）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>担当者によるお相手の提案や交際中の相談を行うところが多い</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              <Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。千代田区にお住まいの方は、区の助成を使ってTOKYO縁結びを始め、担当者の支援が必要と感じた段階でお試し結婚相談を利用する順序が、費用を抑える目安になります。お相手の提案や交際中の助言を継続して受けたい方は、民間の結婚相談所への入会を検討する方法があります。料金体系は各社で大きく異なるため、入会前に1年間の総額を確認することをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。各社の料金は<Link href="/compare/" className="underline">料金比較</Link>で整理しています。公的な支援の料金は、本ページの各出典（2026年12月4日確認）によります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ueno/" className={pill}>上野（台東区）の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/suginami/" className={pill}>杉並区の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/kichijoji/" className={pill}>吉祥寺の結婚相談所・婚活支援</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/review/otakon/" className={pill}>ヲタ婚（アニメ・マンガ・ゲーム好き男女専門）の評判・料金</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
            <Link href="/knowledge/kudanshita/" className={pill}>九段下の結婚相談所の料金と所在地</Link>
            <Link href="/knowledge/kitasenju/" className={pill}>北千住（足立区）の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/oogata/" className={pill}>大潟村の婚活支援</Link>
            <Link href="/knowledge/shimanto/" className={pill}>四万十市の婚活支援</Link>
            <Link href="/knowledge/ube/" className={pill}>宇部市の婚活支援</Link>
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

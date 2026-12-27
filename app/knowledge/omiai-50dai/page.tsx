import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「お見合い 50代」。50代で成婚した人のお見合い件数・期間、50代が入会できる相談所の費用、自治体センターと婚活パーティーの年齢条件。
// すべて 2026-12-17 に当サイトが直接取得して確認。独身割合・相談所の年代別成婚率は /knowledge/50s/、24社の入会年齢一覧は /knowledge/nyukai-nenrei/ にあるため繰り返さない。
//
// ■ IBJ「成婚白書」2023年度版 PDF（2023IBJseikon_hakusyo.pdf）
//   ・p.36「年齢別の成婚者像 -全国 男性-」、p.37「同 女性」（表は画像。中央値の行を転記）。対象は2023年の成婚退会者13,516名（p.27）。
//   ・p.34「年齢と『成婚しやすさ』」。成婚者に占める年代の比率÷活動会員に占める年代の比率（100%が平均）。
//   ・年齢を5歳刻みで50代まで示した件数・日数は2023年度版が最新。2024年度版は「40代以上」「45歳～」までの区分（下記）。
// ■ IBJ「成婚白書」2024年度版 PDF（2024IBJseikon_hakusyo.pdf）
//   ・図2_4・図2_5（p.17）年代別 お見合い・交際の代表値（中央値）。図2_7（p.19）年齢層ごとの成婚率＝成婚者÷（成婚者＋退会者）。
// ■ IBJ結婚みらい研究所
//   ・/seikon-hakusho/871/（2026-07-09）50代以上の成婚者 2017年348名→2025年1,389名（男性869・女性520）。外成婚を含む。子どもの希望別の成婚しやすさ。
//   ・/seikon-hakusho/664/（2026-05-21）50代の夫婦の平均年齢差 2017年7.66歳→2025年3.57歳。外成婚は含まない。
//   ・/seikon-hakusho/760/（2026-06-18）図「1ヶ月あたりの申受数（年代別・成婚女性）」50代13.8（中央値）。
//
// ■ 費用の表（feeRows の13件）。金額は各社公式の料金ページ（税込・割引適用前）。入会時の費用がもっとも低く、50代が選べるプランを採用。
//   エクセレンス青山のお見合い料は女性5,500円・男性8,800円（2026-12-27 公式 price.html で確認。男性の試算は8,800円×13回）。
//   女性の試算＝入会時＋月会費×8か月＋お見合い料×7回＋成婚料（241日÷30.4＝7.9→8か月。50～54歳女性の中央値）
//   男性の試算＝入会時＋月会費×14か月＋お見合い料×13回＋成婚料（406日÷30.4＝13.4→14か月。50～54歳男性の中央値）
//   セブンは退会手数料1,800円（男女）と1年ごとの更新料16,200円（男性のみ1回）を加算。ムスベルの更新料55,000円は更新の時期の記載がないため含めていない。
//   フィオーレ（スマートコース）は会員活動権利期間が12ヶ月のため、14か月の試算は出していない。
//   スーペリアの「お引き合わせ」（1回5,500円）は有料オプション。全回をお引き合わせで会うと仮定した上限寄りの値。
//   計算結果は cost.csv。行や金額を変えたら title・本文・FAQ の範囲も直す。
// ■ なにわ縁結びの試算：38,500＋6,600×7＋66,000＝150,700円、38,500＋6,600×13＋66,000＝190,300円。
//
// ■ TMSイベントポータル「50代対象」一覧（/keyword/age50、全51ページ・914件、12/18～2/28開催分）を 2026-12-17 21時台に取得。
//   早割のある企画は通常価格を使用。分類は男女それぞれの参加資格年齢の下限で当サイトが行ったもの。元の行は tms_age50.csv、集計は agg.py。
//   一覧は随時変わるため、再取得では一致しない。

const CHECKED = "2026年12月17日";
const HAKUSHO23_URL = "https://www.ibjapan.jp/information/wp-content/uploads/2024/04/2023IBJseikon_hakusyo.pdf";
const HAKUSHO24_URL = "https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf";
const LAB_SENIOR_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/871/";
const LAB_AGEGAP_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/664/";
const LAB_WOMEN_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/760/";
const IBJ_OMIAI_URL = "https://www.ibjapan.com/success/omiai/";
const SUPERIOR_URL = "https://superior.onet.co.jp/fee/";
const SUPERIOR_OMIAI_URL = "https://superior.onet.co.jp/service/matchmaking/";
const SUPERIOR_FAQ_URL = "https://superior.onet.co.jp/faq/";
const IBJM_FAQ_URL = "https://www.loungemembers.com/faq";
const RINGBELL_URL = "https://ringbell-marriage.com/faq";
const TMS_URL = "https://www.exeo-japan.co.jp/keyword/age50";
const TMS_FAQ_URL = "https://www.exeo-japan.co.jp/faq";

const OKAYAMA_URL = "https://www.pref.okayama.lg.jp/page/1070417.html";
const KAGOSHIMA_URL = "https://www.pref.kagoshima.jp/ab14/kagosapo-deai.html";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 成婚白書2023年度版 p.36・p.37（中央値）
const ageRows = [
  { item: "お見合い数", m50: "13回", m55: "10回", f50: "7回", f55: "8回" },
  { item: "自分から申し込んだ数", m50: "86件", m55: "45件", f50: "11件", f55: "21件" },
  { item: "相手から申し込まれた数", m50: "25件", m55: "25件", f50: "53件", f55: "53.5件" },
  { item: "交際した人数", m50: "5人", m55: "4人", f50: "3人", f55: "3人" },
  { item: "入会から成婚退会までの日数", m50: "406日", m55: "329日", f50: "241日", f55: "241.5日" },
  { item: "成婚相手との交際日数", m50: "122日", m55: "115.5日", f50: "108日", f55: "99.5日" },
  { item: "成婚相手の年齢", m50: "46歳", m55: "52歳", f50: "54歳", f55: "59歳" },
];

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

type FeeRow = {
  name: string;
  review?: string;
  plan: string;
  age: string;
  initial: number;
  monthly: number;
  omiai: number;
  /** 男性のお見合い料が女性と違う場合のみ */
  omiaiM?: number;
  success: number;
  /** 女性 50～54歳の中央値（8か月・7回） */
  f: number;
  /** 男性 50～54歳の中央値（14か月・13回）。null は試算なし */
  m: number | null;
  url: string;
};

// 女性の試算が安い順
const feeRows: FeeRow[] = [
  { name: "セブン結婚相談所", review: "seven", plan: "1プラン", age: "20〜59歳", initial: 9800, monthly: 9800, omiai: 0, success: 50000, f: 140000, m: 215000, url: "https://seven-007.net/price/" },
  { name: "オーネット スーペリア", plan: "基本サービス＋お引き合わせ", age: "45歳以上", initial: 33000, monthly: 12100, omiai: 5500, success: 0, f: 168300, m: 273900, url: SUPERIOR_URL },
  { name: "ウェルスマ", review: "wellsma", plan: "マイペース", age: "20歳以上65歳未満", initial: 19800, monthly: 9800, omiai: 0, success: 109800, f: 208000, m: 266800, url: "https://www.wealsma.com/plan-2/" },
  { name: "ツヴァイ", review: "zwei", plan: "ご紹介プラン", age: "18歳以上（上限の記載なし）", initial: 118800, monthly: 15950, omiai: 0, success: 0, f: 246400, m: 342100, url: "https://www.zwei.com/price/" },
  { name: "エクセレンス青山", review: "excellence-aoyama", plan: "スタンダード", age: "上限なしと明記", initial: 55000, monthly: 7700, omiai: 5500, omiaiM: 8800, success: 220000, f: 375100, m: 497200, url: "https://www.excellence-aoyama.jp/price.html" },
  { name: "Code For Marriage", review: "code-for-marriage", plan: "スタンダード", age: "制限なしと明記", initial: 77000, monthly: 11000, omiai: 0, success: 220000, f: 385000, m: 451000, url: "https://cf-m.jp/price" },
  { name: "マーズカフェ", review: "mars-cafe", plan: "Aコース", age: "20歳以上（上限の記載なし）", initial: 110000, monthly: 7700, omiai: 2200, success: 220000, f: 407000, m: 466400, url: "https://marzcafe.com/price/" },
  { name: "パートナーエージェント", review: "partner-agent", plan: "オンライン", age: "20歳以上（上限の記載なし）", initial: 99000, monthly: 14300, omiai: 0, success: 220000, f: 433400, m: 519200, url: "https://www.p-a.jp/guide/course/" },
  { name: "P!っと縁結び", review: "pitto", plan: "エントリー", age: "20歳以上（上限の記載なし）", initial: 88000, monthly: 11000, omiai: 5500, success: 220000, f: 434500, m: 533500, url: "https://pi-enmusubi.pipjapan.co.jp/plan" },
  { name: "東京フォリパートナー", review: "folli-partner", plan: "ライト", age: "上限なしと明記", initial: 110000, monthly: 16500, omiai: 0, success: 250000, f: 492000, m: 591000, url: "https://folli.jp/price/" },
  { name: "フィオーレ", review: "fiore", plan: "スマート", age: "20歳以上（上限の記載なし）", initial: 126500, monthly: 17600, omiai: 3300, success: 220000, f: 510400, m: null, url: "https://www.total-marriage.com/pricing/" },
  { name: "サンマリエ", review: "sunmarie", plan: "ベーシックサポート", age: "20歳以上（上限の記載なし）", initial: 165000, monthly: 18700, omiai: 0, success: 220000, f: 534600, m: 646800, url: "https://www.sunmarie.co.jp/price/" },
  { name: "ムスベル", review: "musbell", plan: "カジュアル", age: "上限なしと明記", initial: 181500, monthly: 16500, omiai: 11000, success: 330000, f: 720500, m: 885500, url: "https://www.musbell.co.jp/price/" },
];

const centerRows = [
  { name: "きょうと婚活応援センター（京都府）", ok: "入会できる", age: "20歳以上。年齢の上限はないと明記", fee: "利用実費3,000円（1回限り）。月会費・成婚料なし", url: "https://pref-kyoto-konkatsu.jp/faq/", link: "/knowledge/fukuchiyama/" },
  { name: "SAITAMA出会いサポートセンター 恋たま（埼玉県）", ok: "入会できる", age: "20歳以上であれば上限はないと明記", fee: "2年間16,000円（市町村や勤務先が会員の場合は11,000円）。月会費・成婚料なし", url: "https://koitama.jp/faq/", link: "/knowledge/kawagoe/" },
  { name: "TOKYO縁結び（東京都のAIマッチングシステム）", ok: "入会できる", age: "18歳以上。入会条件に上限の記載なし", fee: "約2年間11,000円", url: "https://www.futari-story.metro.tokyo.lg.jp/ai-matching/", link: "/knowledge/kanto/" },
  { name: "なにわ縁結び（大阪府・JBA）", ok: "入会できる", age: "20歳以上。上限の記載なし", fee: "2年間38,500円・お見合い料1回6,600円・成婚料66,000円。月会費なし", url: "https://osaka-marriage.jp/membership/", link: "/knowledge/izumisano/" },
  { name: "ひろさき広域出愛サポートセンター（青森県弘前圏域）", ok: "入会できる", age: "18歳以上60歳未満", fee: "会員登録無料", url: "https://www.city.hirosaki.aomori.jp/jouhou/seido/hirosaki-deai.html", link: "/knowledge/hirosaki/" },
  { name: "しが結（滋賀県）", ok: "要確認", age: "登録時の年齢が概ね50歳まで", fee: "2年間15,000円", url: "https://www.pref.shiga.lg.jp/ja00/11635.html", link: "/knowledge/shiga/" },
  { name: "みやマリ！（宮城県）", ok: "対象外", age: "登録時の年齢が20〜49歳", fee: "—", url: "https://miya-mari.net/", link: "/knowledge/sendai/" },
  { name: "あいち結婚サポートセンター あいマリ（愛知県）", ok: "対象外", age: "18歳から概ね49歳まで", fee: "—", url: "https://ai-mari.pref.aichi.jp/faq/", link: "/knowledge/ichinomiya/" },
  { name: "OITAえんむす部 出会いサポートセンター（大分県）", ok: "対象外", age: "20歳以上で概ね40代まで", fee: "—", url: "https://oita-enmusubu.com/question/", link: "/knowledge/oita/" },
];

// TMS「50代対象」914件の集計（tms_age50.csv）
const partyRows = [
  { label: "男女とも50歳以上", n: 304, m: "5,400円", f: "1,500円" },
  { label: "男女とも45歳以上（上の行を除く）", n: 111, m: "5,300円", f: "1,500円" },
  { label: "男女とも40歳以上（上の2行を除く）", n: 277, m: "5,800円", f: "1,500円" },
  { label: "上記以外（30代以下から参加できる企画など）", n: 222, m: "5,300円", f: "1,500円" },
  { label: "合計", n: 914, m: "5,500円", f: "1,500円" },
];

const TITLE = "お見合いは50代でもできる？成婚者は50代前半で男性13回・女性7回、費用と年齢条件を比較";
const DESCRIPTION =
  "50代でもお見合いはできます。IBJの成婚白書では、50代前半の成婚者のお見合い数は男性13回・女性7回（中央値）でした。50代が入会できる相談所13件の費用試算、自治体センターの年齢条件、50代対象の婚活パーティー914件の参加費を比較しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/omiai-50dai/" },
};

const faqs = [
  {
    q: "50代でもお見合いはできますか？",
    a: "できます。IBJでは2025年に50代以上の会員1,389名（男性869名・女性520名）が成婚退会しており、2017年の348名から約4倍に増えています。ただし、IBJメンバーズ（女性39歳・男性44歳まで）やリングベル（男性49歳・女性39歳まで）のように50代が入会できない相談所もあるため、年齢条件を先に確認することをおすすめします（2026年12月17日確認）。",
  },
  {
    q: "50代は何回くらいのお見合いで成婚していますか？",
    a: "IBJの成婚白書（2023年度版）では、成婚した人のお見合い数の中央値は、50〜54歳で男性13回・女性7回、55〜59歳で男性10回・女性8回でした。入会から成婚退会までの日数は、50〜54歳で男性406日・女性241日です。成婚した人だけの数値であり、成婚せずに退会した人は含まれていません。",
  },
  {
    q: "50代のお見合いにはいくらかかりますか？",
    a: "50代前半の成婚者の中央値をもとに当サイトが試算したところ、入会から成婚までの総額は、女性（8か月・お見合い7回）が140,000円〜720,500円、男性（14か月・お見合い13回）が215,000円〜885,500円でした。50代が入会できる相談所13件（男性は12件）の、入会時の費用がもっとも低いプランでの比較です。お茶代・交通費・写真代は含みません。",
  },
  {
    q: "50代向けのお見合いパーティーの参加費はいくらですか？",
    a: "TMSイベントポータルの「50代対象」の一覧914件（2026年12月18日〜2027年2月28日開催分）を当サイトが集計したところ、参加費の中央値は男性5,500円・女性1,500円でした。このうち男女とも50歳以上を対象とする企画は304件です。早割を除いた価格で、一覧の内容は随時変わります。",
  },
  {
    q: "50代の男性は、年下の相手とお見合いできますか？",
    a: "お見合いの申し込みはできますが、成婚した夫婦の年齢差は縮まっています。IBJの集計では、50代の夫婦の平均年齢差は2017年の7.66歳から2025年の3.57歳になりました。2023年の成婚者では、50〜54歳の男性の相手の年齢は46歳（中央値）です。年下の相手だけに絞らず、同年代も含めて探すことをおすすめします。",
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
  datePublished: "2026-12-17",
  dateModified: "2026-12-27",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-50dai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "50代のお見合い", item: "https://mu-su-bi-ba.com/knowledge/omiai-50dai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const num = "px-4 py-3 text-[#2C2C2C]/75 whitespace-nowrap";
const sec = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeOmiai50dai() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "50代のお見合い" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          お見合いは50代でもできる？成婚までの件数・期間と、入会できる相談所の費用
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: 2026年12月27日（エクセレンス青山の男性のお見合い料を同日に公式サイトで確認し、試算を修正。そのほかは{CHECKED}に確認。成婚者のデータ、各社・各センターの年齢条件と料金は公式資料で確認。費用の試算とパーティーの集計は当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />50代でもお見合いはでき、成婚者は増えています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>件数と期間</strong>：IBJで成婚した50〜54歳の会員のお見合い数は、<strong>男性13回・女性7回</strong>（中央値）です。入会から成婚退会までは男性406日・女性241日でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>費用</strong>：上の件数と期間で試算した総額は、<strong>女性14万円〜約72万円、男性21.5万円〜約89万円</strong>です（50代が入会できる相談所13件、当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>場所</strong>：結婚相談所のほか、年齢の上限がない自治体のセンター、50代対象の婚活パーティーがあります。<strong>50代が入会できない相談所・センターもあります</strong>。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>成婚のしやすさ</strong>：会員全体の平均を100%とすると、50代は46.0〜56.0%です（2023年）。件数と期間に余裕を持った計画をおすすめします。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>50代で成婚した人のお見合い件数と期間</h2>
          <div className={bodyCls}>
            <p>
              日本結婚相談所連盟を運営するIBJは、成婚した会員の活動データを「成婚白書」で公表しています。50代を5歳刻みで示した資料として確認できた最新の2023年度版から、中央値を抜き出しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>成婚者の中央値</th>
                    <th className={th}>男性50〜54歳</th>
                    <th className={th}>男性55〜59歳</th>
                    <th className={th}>女性50〜54歳</th>
                    <th className={th}>女性55〜59歳</th>
                  </tr>
                </thead>
                <tbody>
                  {ageRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.item}</td>
                      <td className={num}>{r.m50}</td>
                      <td className={num}>{r.m55}</td>
                      <td className={num}>{r.f50}</td>
                      <td className={num}>{r.f55}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性と女性では、お見合いまでの進み方が異なります。50〜54歳の男性は自分から86件を申し込み、相手からの申し込みは25件でした。女性は自分からの申し込みが11件、相手からの申し込みが53件で、申し込みを受けて会う機会が中心です。男性は、申し込める件数の上限が多いプランを選ぶことが、お見合いの機会を確保する方法の一つになります。各社の上限は<Link href="/knowledge/omiai-moshikomi/" className={linkCls}>お見合いの申し込み件数のページ</Link>に掲載しています。
            </p>
            <p>
              女性も、年代が上がると受け取る申し込みは少なくなります。2025年に成婚した女性が1か月に受けた申し込みは、30代35.7件、40代24.8件、50代13.8件でした（中央値）。
            </p>
            <p>
              なお、この表は成婚した人だけの数値です。2024年度版では、成婚せずに退会した40代以上の会員のお見合い数は男性2回・女性3回（中央値）で、成婚者の男性14回・女性11回と開きがあります。
            </p>
            <p className={src}>
              出典：IBJ「<a href={HAKUSHO23_URL} {...ext}>成婚白書 2023年度版</a>」p.36・37（2023年の成婚退会者13,516名）、「<a href={HAKUSHO24_URL} {...ext}>成婚白書 2024年度版</a>」p.17、<a href={LAB_WOMEN_URL} {...ext}>IBJ結婚みらい研究所（2026年6月18日公開）</a>（{CHECKED}確認）。IBJ加盟相談所の会員の数値で、お見合い全般の平均ではありません。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>50代の成婚のしやすさと、相手との年齢差</h2>
          <div className={bodyCls}>
            <p>
              IBJで2025年に成婚退会した50代以上の会員は1,389名（男性869名・女性520名）でした。2017年の348名から約4倍に増えており、伸びは女性が約5.8倍、男性が約3.4倍です。
            </p>
            <p>
              一方で、成婚のしやすさは若い年代より低くなります。2023年度版の白書で、会員全体の平均を100%とした「成婚しやすさ」は、50〜54歳が男性47.8%・女性48.6%、55〜59歳が男性46.0%・女性56.0%でした。2024年の成婚率（成婚者÷成婚者と退会者の合計）は、45歳以上の区分で男性23.6%・女性15.7%です。50代だけの成婚率は、確認した白書には掲載されていません。
            </p>
            <p>成婚した人のデータから、希望条件を考える際の参考になる点は次の2つです。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>年齢差は縮まっている</strong>：50代の夫婦の平均年齢差（夫−妻）は、2017年の7.66歳から2025年は3.57歳になりました。</li>
              <li><strong>子どもの希望によって差がある</strong>：50代以上の男性では、子どもを「希望する」人に比べて、「希望しない」人は約2.0倍、「こだわらない」人は約1.7倍、成婚率が高くなっています。子どもを希望すること自体を控える必要はありませんが、お見合いの機会が限られる可能性があります。</li>
            </ul>
            <p>
              50代の独身者の割合と、相談所が公表している年代別の成婚率は<Link href="/knowledge/50s/" className={linkCls}>50代の婚活の現状</Link>、夫婦の年齢差の統計は<Link href="/knowledge/toshinosa/" className={linkCls}>年の差婚のページ</Link>でご説明しています。
            </p>
            <p className={src}>
              出典：IBJ結婚みらい研究所「<a href={LAB_SENIOR_URL} {...ext}>50代以上の成婚、8年で“約4倍”</a>」（2026年7月9日公開。相談所以外で知り合った相手との成婚を含む）、「<a href={LAB_AGEGAP_URL} {...ext}>縮まる夫婦の年齢差</a>」（2026年5月21日公開）、IBJ「成婚白書」<a href={HAKUSHO23_URL} {...ext}>2023年度版</a> p.34・<a href={HAKUSHO24_URL} {...ext}>2024年度版</a> p.19（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>50代が入会できる相談所13件の費用</h2>
          <div className={bodyCls}>
            <p>
              50代前半の成婚者と同じ件数・期間で活動した場合の総額を、当サイトが試算しました。女性は8か月・お見合い7回、男性は14か月・お見合い13回で計算し、女性の総額が低い順に並べています。プランは、50代が選べるもののうち、入会時の費用がもっとも低いものです。年齢条件と料金を公式サイトで確認できた相談所を掲載しており、50代が入会できる相談所のすべてではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>相談所・プラン</th>
                    <th className={th}>入会年齢</th>
                    <th className={th}>入会時</th>
                    <th className={th}>月会費</th>
                    <th className={th}>お見合い料</th>
                    <th className={th}>成婚料</th>
                    <th className={th}>女性の総額</th>
                    <th className={th}>男性の総額</th>
                  </tr>
                </thead>
                <tbody>
                  {feeRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>
                        {r.review ? <Link href={`/review/${r.review}/`} className={linkCls}>{r.name}</Link> : r.name}
                        <br />
                        <span className="text-xs">{r.plan}（<a href={r.url} {...ext}>公式</a>）</span>
                      </td>
                      <td className={cell}>{r.age}</td>
                      <td className={num}>{yen(r.initial)}</td>
                      <td className={num}>{yen(r.monthly)}</td>
                      <td className={num}>{r.omiai === 0 ? "0円" : r.omiaiM ? `1回 女性${yen(r.omiai)}・男性${yen(r.omiaiM)}` : `1回${yen(r.omiai)}`}</td>
                      <td className={num}>{yen(r.success)}</td>
                      <td className={`${num} font-medium`}>{yen(r.f)}</td>
                      <td className={`${num} font-medium`}>{r.m === null ? "試算なし" : yen(r.m)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>計算方法</strong>：入会時の費用＋月会費×月数＋お見合い料×回数＋成婚料。税込・割引適用前の金額で、お茶代・交通費・写真代・オプションは含みません。</li>
              <li><strong>セブン結婚相談所</strong>：退会手数料1,800円と、1年ごとの更新料16,200円（男性の14か月で1回）を加えています。</li>
              <li><strong>オーネット スーペリア</strong>：お見合いにあたる「お引き合わせ」は有料オプションです。全回をお引き合わせで会うと仮定しています。月会費に含まれる毎月2名の紹介書から相手と会う場合、お引き合わせの料金はかかりません。</li>
              <li><strong>ツヴァイ</strong>：ご紹介プランで出会えるのは、ツヴァイの会員です。IBJの会員にも申し込めるIBJプランは、入会時129,800円・月会費18,700円で、IBJのシステムを通じた成婚の場合に成婚料220,000円がかかります。</li>
              <li><strong>フィオーレ</strong>：スマートコースの会員活動権利期間は12ヶ月で、その後の費用を確認できないため、14か月の試算は行っていません。</li>
              <li><strong>ムスベル</strong>：更新時に55,000円の更新料がかかりますが、更新の時期を確認できないため含めていません。</li>
            </ul>
            <p>
              お見合い料がかかるプランでは、件数が増えるほど差が広がります。ムスベルのカジュアルコースは13回で143,000円、エクセレンス青山のスタンダードコースは男性のお見合い料が1回8,800円（女性は5,500円）のため13回で114,400円、P!っと縁結びのエントリープランは13回で71,500円です。件数を多く重ねる予定の方は、お見合い料が0円のプランと総額を比べることをおすすめします。
            </p>
            <p>
              50代が入会できない相談所もあります。{CHECKED}時点で、<a href={IBJM_FAQ_URL} {...ext}>IBJメンバーズ</a>の入会資格は女性20〜39歳・男性25〜44歳、<a href={RINGBELL_URL} {...ext}>リングベル</a>は男性20〜49歳・女性20〜39歳です。当サイトがレビューしている24社の年齢条件は<Link href="/knowledge/nyukai-nenrei/" className={linkCls}>結婚相談所の入会年齢のページ</Link>に一覧があります。
            </p>
            <p className={src}>
              出典：表内の各公式ページ。入会年齢は各社の料金ページまたはよくある質問（いずれも{CHECKED}確認）。上限の記載がない相談所でも入会審査があるため、入会の可否は無料相談でご確認ください。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>45歳以上を対象とするオーネット スーペリア</h2>
          <div className={bodyCls}>
            <p>
              表の13件のうち、中高年に対象を絞っているのはオーネットの「スーペリア」です。入会資格は、独身で45歳以上の方です。男性は定職と定収入があることが条件で、収入を証明する書類には年金の証明書類も認められています。成婚料はかかりません。
            </p>
            <p>
              お引き合わせは、担当アドバイザーが相手を紹介し、双方が承諾すると店舗で待ち合わせる仕組みです。待ち合わせの後は2人で近くのカフェなどへ移動して話し、翌日にプロフィールが交換されます。この時点で断ることもでき、その場合は連絡先は開示されません。
            </p>
            <p>
              店舗は東京（銀座）・大阪（梅田）・名古屋の3か所で、活動地域は関東・関西・東海と案内されています。それ以外の地域の方は、会える相手の人数を入会前に確認する必要があります。なお、中高年を対象とするオンライン型のサービスには<Link href="/review/rkon/" className={linkCls}>R婚</Link>があります。
            </p>
            <p className={src}>
              出典：スーペリア「<a href={SUPERIOR_URL} {...ext}>料金・入会案内</a>」「<a href={SUPERIOR_OMIAI_URL} {...ext}>お引き合わせ</a>」「<a href={SUPERIOR_FAQ_URL} {...ext}>よくある質問</a>」（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>自治体の結婚支援センターは50代も利用できるか</h2>
          <div className={bodyCls}>
            <p>
              自治体のセンターは登録料が低い一方、40代までを対象とするところがあります。公式サイトで年齢条件を確認できた9か所は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>センター</th>
                    <th className={th}>50代</th>
                    <th className={th}>年齢条件</th>
                    <th className={th}>費用</th>
                    <th className={th}>確認先</th>
                  </tr>
                </thead>
                <tbody>
                  {centerRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><Link href={r.link} className={linkCls}>{r.name}</Link></td>
                      <td className={num}>{r.ok}</td>
                      <td className={cell}>{r.age}</td>
                      <td className={cell}>{r.fee}</td>
                      <td className={num}><a href={r.url} {...ext}>公式</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              いずれも独身で、その地域に在住・在勤しているなどの条件があります。なにわ縁結びはお見合い料と成婚料がかかり、上と同じ件数で試算すると、女性（7回）が150,700円、男性（13回）が190,300円です（当サイト算出、登録の有効期間2年以内の場合）。
            </p>
            <p>
              年齢の上限がないセンターでも、イベントには年齢条件が設けられることがあります。また、2026年12月に入り、<a href={OKAYAMA_URL} {...ext}>岡山県</a>や<a href={KAGOSHIMA_URL} {...ext}>鹿児島県</a>など、システムを停止しているセンターがあります。お住まいの地域のセンターの受付状況は、公式サイトまたは自治体のページでご確認ください。
            </p>
            <p className={src}>出典：表内の各公式ページ（{CHECKED}確認）。「入会できる」は年齢条件についての当サイトの整理で、入会を保証するものではありません。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>50代対象のお見合いパーティー914件の参加費</h2>
          <div className={bodyCls}>
            <p>
              入会せずに1回ごとの参加費で会う方法が、婚活パーティー（お見合いパーティー）です。当サイトは、TMSイベントポータルの「50代対象」の一覧に掲載された全914件（2026年12月18日〜2027年2月28日開催分）を集計しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>参加資格年齢の下限</th>
                    <th className={th}>件数</th>
                    <th className={th}>男性の参加費（中央値）</th>
                    <th className={th}>女性の参加費（中央値）</th>
                  </tr>
                </thead>
                <tbody>
                  {partyRows.map((r) => (
                    <tr key={r.label} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.label}</td>
                      <td className={num}>{r.n}件</td>
                      <td className={num}>{r.m}</td>
                      <td className={num}>{r.f}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「50代対象」の一覧でも、男女とも50歳以上に限った企画は304件で、全体の約3分の1です。同年代と会いたい方は、一覧の名称だけでなく、男女それぞれの参加資格年齢をご確認ください。TMSイベントポータルは、資格年齢を1歳でも外れると参加できないと案内しています。55歳で参加できる企画は男性821件・女性747件、59歳では男性686件・女性645件でした。
            </p>
            <p>
              開催地は東京都167件、大阪府146件、愛知県75件の順に多く、都市部に集まっています。結婚相談所と違い、独身証明書の提出を必須とするかどうかは主催者によって異なるため、申し込みの前に確認することをおすすめします。
            </p>
            <p className={src}>
              出典：<a href={TMS_URL} {...ext}>TMSイベントポータル「50代対象」</a>、<a href={TMS_FAQ_URL} {...ext}>同 Q&amp;A</a>（{CHECKED}取得）。早割のある企画は通常の参加費で集計しています。掲載内容は随時変わります。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>50代のお見合いの進み方</h2>
          <div className={bodyCls}>
            <p>結婚相談所でのお見合いの手順に年代による違いはありません。IBJの案内をもとに、50代で確認しておきたい点を添えて整理しました。</p>
            <ol className="list-decimal pl-6 space-y-2">
              <li><strong>年齢条件と会員の年代を確認して入会する</strong>：会員全体の人数ではなく、希望する年代・地域の会員数をたずねます。IBJの会員のうち50代以上の割合は、<Link href="/knowledge/mikon-danjohi/" className={linkCls}>未婚者の男女比のページ</Link>で確認できます。</li>
              <li><strong>検索や紹介で相手を探し、申し込む</strong>：相手が承諾するとお見合いが成立します。</li>
              <li><strong>日程と場所を調整する</strong>：双方の担当者が間に入ります。場所はシティホテルのラウンジなどで、時間は1時間程度が目安です。</li>
              <li><strong>お見合い当日</strong>：IBJでは、女性のお茶代は男性が負担するルールです。話題の選び方は<Link href="/knowledge/omiai-shitsumon/" className={linkCls}>お見合いで聞くこと・控える話題</Link>でご説明しています。</li>
              <li><strong>交際を希望するかを担当者に報告する</strong>：双方が希望すると交際に進みます。期限は<Link href="/knowledge/omiai-kekka/" className={linkCls}>お見合いの結果と返事の期限</Link>をご覧ください。</li>
              <li><strong>交際を経て成婚退会する</strong>：50代前半の成婚者の交際日数は、男性122日・女性108日（中央値）でした。再婚の方やお子さまがいる方は、この間に<Link href="/knowledge/saikon-50dai/" className={linkCls}>相続や年金</Link>についても確認しておくと、その後の話し合いを進めやすくなります。</li>
            </ol>
            <p className={src}>出典：<a href={IBJ_OMIAI_URL} {...ext}>IBJ「お見合いの仕組みと流れ」</a>（{CHECKED}確認）、交際日数は成婚白書 2023年度版。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>2024年以降の成婚者について、50代だけを区分したお見合い数・在籍日数（2024年度版は「40代以上」、成婚率は「45歳以上」の区分）</li>
              <li>50代で成婚せずに退会した会員だけの、お見合い数と活動期間</li>
              <li>エン婚活エージェント（公式サイトがメンテナンス中）とnaco-do（料金ページの金額を取得できず）の{CHECKED}時点の料金。このため費用の表に含めていません</li>
              <li>オーネット スーペリアの会員数と成婚率</li>
              <li>50代対象の婚活パーティーに参加した人のうち、交際・結婚に進んだ割合</li>
            </ul>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/onet-superior/" className={pill}>オーネットスーペリアの料金</Link>
            <Link href="/knowledge/50s/" className={pill}>50代の婚活の現状</Link>
            <Link href="/knowledge/saikon-50dai/" className={pill}>50代の再婚と相続・年金</Link>
            <Link href="/knowledge/senior/" className={pill}>60代・70代のシニア婚活</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>結婚相談所の入会年齢</Link>
            <Link href="/knowledge/omiai-moshikomi/" className={pill}>お見合いの申し込み件数の上限</Link>
            <Link href="/knowledge/omiai-warikan/" className={pill}>お見合いのお茶代</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間</Link>
            <Link href="/review/rkon/" className={pill}>R婚（中高年対象）</Link>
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

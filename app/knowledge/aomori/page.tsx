import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-11-30 確認）。
// ・AI（あい）であうの登録料（青森県内（弘前市を除く）10,000円・弘前市と県外12,000円、令和6年5月1日〜、登録月の2年後の同月末まで有効）・ひとり親家庭の父母は無料・登録条件・Web申込のみ・県ページが掲げる登録料補助の市町村（全額：平内町・深浦町・三戸町、半額：八戸市・十和田市・平川市・七戸町）：青森県「あおもりマッチングシステム『AI（あい）であう』」（2026年5月15日更新）
// ・青森県と県内37市町村の共同運営・所在地・営業時間・利用登録者800人（男性537人・女性263人）・成婚退会165人（利用登録者同士64組128人・外部成婚37人）（令和8年12月1日現在。2026-12-24 確認）・面談90〜120分・月額費用/お見合い料/成婚料なし・独身証明書の発行費用は通常300〜400円程度：あおもり出会いサポートセンター 公式トップページ
// ・登録料を補助する10市町村（振込前申請：八戸市・平川市・深浦町・三戸町、振込後申請：十和田市・横浜町・平内町・七戸町・新郷村・東北町）と補助額・担当課：同「市町村による登録料の補助について」
// ・出張登録会（十和田市12月5日・おいらせ町12月20日）：同「出張登録会」。12月20日 おいらせ町：同イベントページ（2026/11/11/43012）
// ・青森市内のイベント（1月9日・16日・30日×2、12月29日は締切12/28）：同イベント一覧と各イベントページ（2026-12-28 確認）
// ・青森市のAI（あい）であう案内（担当 市民部生活安心課、2025年10月1日更新）：青森市「あおもりマッチングシステム『AI（あい）であう』」
// ・ひろさき広域出愛サポートセンター（弘前圏域8市町村、登録無料、18歳以上60歳未満、会員339名（男性229名・女性110名）、お見合い累計1,050件・連絡先交換553件・交際継続中10件・成婚43件（令和8年10月末時点、平成26年10月〜平成29年3月の前身センターの実績を含む）、出愛サポーター49名、所在地・営業時間・電話、登録方法）：弘前市「ひろさき広域出愛サポートセンター」
// ・同センターの利用期間2年（更新可）・お見合い時にサポーターへ500円：弘前市「地域少子化対策重点推進交付金 実施計画書（出愛サポートセンター運営事業）」（PDF）
// ・令和8年度の県・市町村の交付金事業一覧、結婚新生活支援（結婚・妊娠・共育ての相談機会提供・支援プログラム）の要件と実施16市町村：青森県「地域少子化対策重点推進交付金を活用した取組について」（2026年6月18日更新）
// ・結婚相談所の優待クーポン（AI（あい）であうの新規入会者、1人上限10万円、入会金・月会費、令和7年度は県内6つの結婚相談所が参加し約30名が入会）：青森県「出会い・結婚バックアップ事業（結婚相談所活用支援）」実施計画書（PDF）
// ・AI（あい）であうの新規利用登録数403人・引き合わせ成立1,474人（令和6年度）、センター認知率17.8%（令和5年度）：青森県「あおもり出会いサポートセンター運営事業」実施計画書（PDF）
// ・婚姻件数の年次推移（平成26年〜令和6年）・令和6年の市町村別婚姻件数と婚姻率・平均初婚年齢：青森県「令和6年青森県人口動態統計（確定数）の概況」（PDF）。令和7年の婚姻件数3,134組・婚姻率2.8・平均初婚年齢：同「令和7年青森県人口動態統計（概数）の概況＜詳細版＞」（PDF）。増減は当サイト算出
// ・青森県・青森市・弘前市・全国の年齢別未婚者数・配偶関係不詳：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）・合計・差・比率は当サイト算出
// ・秋田県・山形県のセンターの料金：当サイト /knowledge/akita/・/knowledge/yamagata/ の確認内容
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・当サイトの相談所データベースは青森県を未収録（lib/agencies.ts の DB_PREFS に青森県なし）
// ・県の優待クーポンの申込方法・対象の結婚相談所名、青森市・弘前市の登録料補助：2026-11-30 時点で公式の案内を確認できず（本文に記載）

const PREF_AIDEAU_URL = "https://www.pref.aomori.lg.jp/soshiki/kodomo/kodomo/r4_aideau.html";
const PREF_KOUFUKIN_URL = "https://www.pref.aomori.lg.jp/soshiki/kodomo/kodomo/chiikisyoushika_taisaku.html";
const PREF_COUPON_PDF = "https://www.pref.aomori.lg.jp/soshiki/kodomo/kodomo/files/kekkonsoudannzyokatuyousienn.pdf";
const PREF_CENTER_PDF = "https://www.pref.aomori.lg.jp/soshiki/kodomo/kodomo/files/aomorideaisupportcentreunneizigyou.pdf";
const PREF_STATS_URL = "https://www.pref.aomori.lg.jp/soshiki/kenko/kkenkofu/hokentoukei-index.html";
const R6_KAKUTEI_PDF = "https://www.pref.aomori.lg.jp/soshiki/kenko/kkenkofu/files/R6kakuteisuu_aomori.pdf";
const R7_GAISU_PDF = "https://www.pref.aomori.lg.jp/soshiki/kenko/kkenkofu/files/260608_R7gaisu_syousai.pdf";
const ADSC_TOP_URL = "https://adsc.jp/";
const ADSC_HOJO_URL = "https://adsc.jp/aideau_hojo_2025/";
const ADSC_SHUTCHOU_URL = "https://adsc.jp/category/shutchou/";
const ADSC_EVENTS_URL = "https://adsc.jp/events/";
const AOMORI_CITY_URL = "https://www.city.aomori.aomori.jp/kurashi_kankyo/shouhiseikatsu/1002470/1002483.html";
const HIROSAKI_URL = "https://www.city.hirosaki.aomori.jp/jouhou/seido/hirosaki-deai.html";
const HIROSAKI_PLAN_PDF = "https://www.city.hirosaki.aomori.jp/jouhou/seido/files/r8kouhukin1.pdf";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// あおもり出会いサポートセンター「市町村による登録料の補助について」（2026年11月30日確認）
const hojo = [
  { city: "八戸市", amount: "2分の1（上限5,000円）", timing: "振込前", dept: "若者活躍応援課 0178-43-2319" },
  { city: "平川市", amount: "2分の1（上限5,000円）", timing: "振込前（オンライン申請）", dept: "経営戦略課企画経営係 0172-55-5737" },
  { city: "深浦町", amount: "全額（上限10,000円）", timing: "振込前", dept: "総合戦略課 0173-74-2122" },
  { city: "三戸町", amount: "全額（上限10,000円）", timing: "振込前", dept: "まちづくり課 0179-20-1117" },
  { city: "十和田市", amount: "2分の1（上限5,000円）", timing: "振込後（郵送可）", dept: "シティプロモーション課 0176-51-6712" },
  { city: "横浜町", amount: "全額（上限10,000円）", timing: "振込後（面談後にセンターで手続き）", dept: "企画財政課 0175-78-2111" },
  { city: "平内町", amount: "全額（上限10,000円）", timing: "振込後", dept: "福祉介護課 017-755-2114" },
  { city: "七戸町", amount: "2分の1（上限5,000円）", timing: "振込後（オンライン申請）", dept: "企画調整課 0176-68-2940" },
  { city: "新郷村", amount: "全額（上限10,000円）", timing: "振込後", dept: "企画商工観光課 0178-78-2111" },
  { city: "東北町", amount: "2分の1（上限5,000円）", timing: "振込後", dept: "企画課 0176-56-3111" },
];

// 青森県「令和6年青森県人口動態統計（確定数）の概況」第1表。令和7年は「令和7年青森県人口動態統計（概数）の概況」
const marriages = [
  { year: "平成26年", kon: "5,481" },
  { year: "平成27年", kon: "5,432" },
  { year: "平成28年", kon: "5,135" },
  { year: "平成29年", kon: "5,122" },
  { year: "平成30年", kon: "4,737" },
  { year: "令和元年", kon: "4,601" },
  { year: "令和2年", kon: "4,032" },
  { year: "令和3年", kon: "3,736" },
  { year: "令和4年", kon: "3,656" },
  { year: "令和5年", kon: "3,326" },
  { year: "令和6年", kon: "3,313" },
  { year: "令和7年（概数）", kon: "3,134" },
];

// 同 確定数の概況 別添1（令和6年、婚姻率は人口千対）
const cityMarriages = [
  { city: "青森市", kon: "772", rate: "3.0" },
  { city: "八戸市", kon: "738", rate: "3.5" },
  { city: "弘前市", kon: "454", rate: "2.8" },
  { city: "三沢市", kon: "174", rate: "4.7" },
  { city: "十和田市", kon: "169", rate: "2.9" },
  { city: "むつ市", kon: "153", rate: "3.1" },
  { city: "五所川原市", kon: "110", rate: "2.3" },
  { city: "黒石市", kon: "81", rate: "2.7" },
  { city: "平川市", kon: "62", rate: "2.1" },
  { city: "つがる市", kon: "52", rate: "1.8" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", pM: "72.7%", pF: "59.4%", aM: "73.1%", aF: "62.7%", hM: "70.7%", hF: "60.5%", jpM: "72.9%", jpF: "62.4%" },
  { age: "30〜34歳", pM: "52.3%", pF: "36.9%", aM: "51.4%", aF: "40.1%", hM: "51.3%", hF: "38.4%", jpM: "47.4%", jpF: "35.2%" },
  { age: "35〜39歳", pM: "40.2%", pF: "26.5%", aM: "40.0%", aF: "28.9%", hM: "39.2%", hF: "28.9%", jpM: "34.5%", jpF: "23.6%" },
  { age: "40〜44歳", pM: "33.2%", pF: "21.5%", aM: "32.0%", aF: "22.9%", hM: "31.5%", hF: "24.3%", jpM: "29.1%", jpF: "19.4%" },
  { age: "45〜49歳", pM: "30.2%", pF: "19.0%", aM: "29.4%", aF: "21.0%", hM: "28.7%", hF: "21.3%", jpM: "27.2%", jpF: "17.6%" },
];

// 同表の青森県の未婚者数（国籍総数・人）。差は当サイト算出
const singles = [
  { age: "25〜29歳", m: "16,969", f: "13,000", diff: "3,969" },
  { age: "30〜34歳", m: "13,881", f: "9,520", diff: "4,361" },
  { age: "35〜39歳", m: "12,898", f: "8,441", diff: "4,457" },
  { age: "40〜44歳", m: "12,509", f: "7,999", diff: "4,510" },
  { age: "45〜49歳", m: "12,624", f: "8,048", diff: "4,576" },
];

const EVENT_1229_URL = "https://adsc.jp/2026/11/10/43002/";
const upcomingEvents = [
  {
    url: "https://adsc.jp/2026/12/15/43166/",
    date: "2027年1月9日（土）17:30〜19:00",
    name: "キャンドルナイトカフェ",
    org: "珠手箱",
    detail: "会場：縁結びBar 珠手箱（青森市古川）。25〜45歳の独身の方。男女各10名（定員に達し次第締切）。参加費は男性6,500円・女性1,500円。締切日の記載はありません",
  },
  {
    url: "https://adsc.jp/2026/12/25/43259/",
    date: "2027年1月16日（土）18:00〜20:00",
    name: "恋活-コイカツ-〈vol.8〉",
    org: "株式会社A-PLUS（結婚相談所 Amour eterner）",
    detail: "会場：青森市内（本町または新町。決まり次第連絡）。30〜40代の方。定員20名（増減あり、開催人数10名）。参加費は男性8,000円・女性5,000円（食事・飲み放題付）。応募締切は2027年1月8日",
  },
  {
    url: "https://adsc.jp/2026/12/02/43093/",
    date: "2027年1月30日（土）第1部13:00〜15:00・第2部16:00〜18:00",
    name: "珠結び婚活パーティー",
    org: "珠手箱",
    detail: "会場：縁結びBar 珠手箱（青森市古川）。第1部は20〜30代、第2部は40〜50代の独身の方。各部12名（男女各6名）。参加費は男性6,500円・女性1,500円（税込・事前振込・先着順）。申込みは2027年1月29日まで（定員に達し次第終了）",
  },
  {
    url: "https://adsc.jp/2026/12/25/43268/",
    date: "2027年1月30日（土）18:00〜20:00",
    name: "独身のための友活〈vol.5〉",
    org: "株式会社A-PLUS（結婚相談所 Amour eterner）",
    detail: "会場：青森市内（本町または新町。決まり次第連絡）。30〜50代の方。定員20名（増減あり、開催人数10名）。参加費は男性8,000円・女性5,000円（食事・飲み放題付）。応募締切は2027年1月22日",
  },
];

export const metadata: Metadata = {
  title: "青森県で結婚相談所を探す方へ｜県の「AI（あい）であう」と弘前圏域の無料センター、登録料を補助する10市町村、婚姻件数（令和6年3,313組）と年代別未婚率",
  description:
    "青森県で結婚相談所を探す方向けに、県の「AI（あい）であう」（2年10,000円）と弘前圏域の登録無料のセンター、登録料を補助する10市町村、県の婚姻件数（令和6年3,313組）、国勢調査から算出した年代別未婚率、民間22社との費用の違いを整理しています。",
  alternates: { canonical: "/knowledge/aomori/" },
};

const faqs = [
  {
    q: "青森県に公的な結婚相談所はありますか？",
    a: "青森県と県内37市町村が共同で運営する「あおもり出会いサポートセンター」（青森市古川）が、AIマッチングシステム「AI（あい）であう」を運営しています。登録料は県内（弘前市を除く）にお住まいの方で10,000円（2年間有効）、弘前市と県外の方は12,000円で、月額費用・お見合い料・成婚料はかかりません。このほか、弘前圏域8市町村が連携する「ひろさき広域出愛サポートセンター」（弘前市駅前町）があり、登録は無料です。",
  },
  {
    q: "弘前市に住んでいる場合はどちらを使えばよいですか？",
    a: "弘前市にお住まいの方がAI（あい）であうに登録する場合、登録料は12,000円です（県内の他の市町村は10,000円）。一方、弘前市・黒石市・平川市・藤崎町・板柳町・大鰐町・田舎館村・西目屋村にお住まいの18歳以上60歳未満の独身の方は、ひろさき広域出愛サポートセンターに無料で登録できます。こちらはプロフィールを見て会いたい方を選び、ボランティアのサポーターが同席してお見合いを行う方式で、弘前市の計画書ではお見合いの際にサポーターへ500円を支払うとされています。2つのセンターの併用の可否は、当サイトでは確認できませんでした。",
  },
  {
    q: "AI（あい）であうの登録料を補助している市町村はどこですか？",
    a: "あおもり出会いサポートセンターの案内（2026年11月30日確認）では、八戸市・平川市・十和田市・七戸町・東北町が登録料の2分の1（上限5,000円）、深浦町・三戸町・横浜町・平内町・新郷村が全額（上限10,000円）を補助しています。八戸市・平川市・深浦町・三戸町は登録料を振り込む前の申請が必要です。青森市と弘前市は、同日時点でこの一覧に掲載されていません。",
  },
  {
    q: "青森県には結婚相談所の入会費用を補助する制度がありますか？",
    a: "青森県が公表している令和8年度の実施計画書では、「出会い・結婚バックアップ事業（結婚相談所活用支援）」として、AI（あい）であうの新規入会者に、県が認めた県内の結婚相談所の入会金・月会費に使える優待クーポン（1人上限10万円）を交付するとしています。令和7年度は県内6つの結婚相談所が参加し、約30名が新たに結婚相談所に入会したと記載されています。ただし、2026年11月30日時点で、県とセンターの公式サイトにクーポンの受け取り方や対象の結婚相談所を案内するページは確認できませんでした。利用を検討する場合は、あおもり出会いサポートセンター（017-721-1250）にお問い合わせください。",
  },
  {
    q: "青森県の婚姻件数は減っていますか？",
    a: "青森県の人口動態統計によると、県内の婚姻件数は平成26年の5,481組から、令和6年は3,313組（確定数）、令和7年は3,134組（概数）に減っています。当サイトで計算すると、令和7年は平成26年より2,347組（約42.8％）少ない水準です。令和7年の婚姻率（人口千対）は2.8で、全国の4.1を下回っています。",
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
  headline: "青森県で結婚相談所を探す方へ：県の「AI（あい）であう」と弘前圏域のセンター、市町村の登録料補助、県の婚姻件数の推移と年代別未婚率、民間の結婚相談所との比較",
  description:
    "青森県の公的な結婚支援（あおもり出会いサポートセンター「AI（あい）であう」とひろさき広域出愛サポートセンター）、登録料を補助する10市町村、県の結婚相談所優待の計画、結婚新生活支援の実施市町村、県の婚姻件数の推移、国勢調査から算出した年代別未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-11-30",
  dateModified: "2026-12-28",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/aomori/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "青森県の結婚相談所・婚活支援", item: "https://mu-su-bi-ba.com/knowledge/aomori/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeAomori() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "青森県の結婚相談所・婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          青森県で結婚相談所を探す方へ：県の「AI（あい）であう」と弘前圏域のセンター、市町村の登録料補助、県の婚姻件数の推移と年代別未婚率、民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月28日（青森市のイベント情報を更新。公的な結婚支援は2026年11月30日にあおもり出会いサポートセンター公式サイト、青森県・青森市・弘前市の公式サイトと公表資料、婚姻件数は青森県人口動態統計、未婚率は令和2年国勢調査で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />青森県の公的な結婚支援は、県の「AI（あい）であう」と弘前圏域の「ひろさき広域出愛サポートセンター」が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県と県内37市町村が共同運営する「あおもり出会いサポートセンター」（青森市）のAIマッチング<strong>「AI（あい）であう」は登録料10,000円（2年間有効）</strong>で、月額費用・お見合い料・成婚料はかかりません。<strong>弘前市と県外にお住まいの方は12,000円</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>弘前圏域8市町村が連携する<strong>「ひろさき広域出愛サポートセンター」（弘前市）は登録無料</strong>で、会員は339名（令和8年10月末時点）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>AI（あい）であうの登録料は、<strong>10市町村が半額または全額を補助</strong>しています（青森市・弘前市は掲載なし）。県は、AI（あい）であうの新規入会者に<strong>結婚相談所の入会金・月会費に使える優待クーポン（1人上限10万円）</strong>を交付する計画を公表しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>青森県の婚姻件数は<strong>令和6年に3,313組</strong>（確定数）、令和7年は3,134組（概数）で、平成26年（5,481組）から約4割減っています。令和2年国勢調査から当サイトが算出すると、県内の25〜49歳の未婚者は<strong>男性が女性より21,873人多く</strong>なっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>担当者の継続的な支援を求める場合、当サイトが料金を確認した民間22社の1年総額は125,400円〜807,400円です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">青森県内で利用できる公的な結婚支援センター（2026年11月30日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>あおもり出会いサポートセンター「AI（あい）であう」</th><th className={th}>ひろさき広域出愛サポートセンター</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>運営</td><td className={td}>青森県と県内37市町村の共同運営（NPO法人プラットフォームあおもり）</td><td className={td}>弘前市・黒石市・平川市・藤崎町・板柳町・大鰐町・田舎館村・西目屋村の弘前圏域8市町村が連携</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録できる方</td><td className={td}>18歳以上（本人確認面談時）の独身の方で、青森県内に居住、または結婚後に県内居住を考えている方（18歳到達後最初の年度末までの方を除く）</td><td className={td}>18歳以上60歳未満の独身の方（高校生を除く）で、弘前圏域8市町村に在住、または結婚後に住む意思がある方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>費用</td><td className={td}>登録料10,000円（弘前市・県外は12,000円、登録月の2年後の同月末まで有効）。月額費用・お見合い料・成婚料なし。児童扶養手当を受給しているひとり親家庭の父母は無料</td><td className={td}>登録料・年会費無料（利用期間2年・更新可）。弘前市の計画書では、お見合いの際にサポーターへ500円を支払うとされている</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お相手の探し方</td><td className={td}>スマートフォンで条件検索、AIによる紹介</td><td className={td}>プロフィールを閲覧して会いたい方を選び、センターが仲介。お見合いの冒頭はボランティアの出愛サポーターが同席</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み</td><td className={td}>Web申込みのみ（電話・来所での申込みは不可）。面談・本登録は90〜120分</td><td className={td}>希望日の3日前の19時までに電話またはメールで予約して来所。代理登録は不可</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所在地・営業時間</td><td className={td}>青森市古川1-20-11 メゾンビル2階。火・水・金11:00〜19:00、土・日・祝11:00〜17:00（月・木曜定休）。017-721-1250</td><td className={td}>弘前市駅前町9番地20 ヒロロ3階「ヒロロスクエア」内。火〜土曜10:00〜19:00（日・月曜・祝日定休）。0172-35-1123</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>公表されている会員数</td><td className={td}>800人（男性537人・女性263人、令和8年12月1日現在）</td><td className={td}>339名（男性229名・女性110名、令和8年10月末時点）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>公表されている実績</td><td className={td}>成婚退会165人（利用登録者同士64組128人・外部成婚37人）</td><td className={td}>お見合い実施1,050件・連絡先交換553件（いずれも累計）、成婚43件（平成26年10月〜平成29年3月の前身センターの実績を含む）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2つのセンターは、どちらも会員の男性が女性の約2倍です（AI（あい）であう約2.0倍、ひろさき広域出愛サポートセンター約2.08倍・当サイト算出）。ひろさき広域出愛サポートセンターの公表値から当サイトが算出すると、累計のお見合い件数に対する連絡先交換の割合は約52.7％、成婚の割合は約4.1％です。累計の値には前身センターの実績が含まれるため、目安としてご覧ください。
            </p>
            <p>
              青森県の計画書によると、AI（あい）であうの新規利用登録数は令和6年度に403人、マッチングシステムによる引き合わせが成立した人数は1,474人でした。一方、県の20〜39歳の独身者におけるセンターの認知率は17.8％（令和5年度）にとどまるとされています。AI（あい）であうの必要書類や登録後の利用ルール、八戸市の登録料助成の手順は、<Link href="/knowledge/hachinohe/" className="underline">八戸市のページ</Link>で詳しく整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_AIDEAU_URL} {...ext}>青森県「あおもりマッチングシステム『AI（あい）であう』」（2026年5月15日更新）</a>・<a href={ADSC_TOP_URL} {...ext}>あおもり出会いサポートセンター 公式トップページ</a>（会員数・成婚退会数は2026年12月24日確認）・<a href={AOMORI_CITY_URL} {...ext}>青森市「あおもりマッチングシステム『AI（あい）であう』」（2025年10月1日更新）</a>・<a href={HIROSAKI_URL} {...ext}>弘前市「ひろさき広域出愛サポートセンター」</a>・<a href={HIROSAKI_PLAN_PDF} {...ext}>同「地域少子化対策重点推進交付金 実施計画書（出愛サポートセンター運営事業）」（PDF）</a>・<a href={PREF_CENTER_PDF} {...ext}>青森県「あおもり出会いサポートセンター運営事業」実施計画書（PDF）</a>（いずれも2026年11月30日確認）。倍率・割合は公表値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">AI（あい）であうの登録料を補助している10市町村</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              あおもり出会いサポートセンターの「市町村による登録料の補助について」に掲載されている市町村を、当サイトで一覧にしました。全額を補助するのが5町村、2分の1（上限5,000円）を補助するのが5市町です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市町村</th><th className={th}>補助額</th><th className={th}>申請の時期</th><th className={th}>担当課</th></tr></thead>
                <tbody>
                  {hojo.map((h) => (
                    <tr key={h.city} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{h.city}</td>
                      <td className={td}>{h.amount}</td>
                      <td className={td}>{h.timing}</td>
                      <td className={td}>{h.dept}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「振込前」の市町は、登録料を振り込む前に市町村へ申請し、交付された確認証や助成券をセンターに提示して、補助後の金額を支払います。「振込後」の市町村は、登録料（10,000円）を振り込んだ後に市町村へ申請します。順番を誤ると補助を受けられない場合があるため、登録前にお住まいの市町村の担当課へご確認ください。
            </p>
            <p>
              青森市と弘前市は、2026年11月30日時点でこの一覧に掲載されていません。青森市の公式サイトでは、AI（あい）であうを市民部生活安心課のページで紹介していますが、市独自の登録料補助の案内は確認できませんでした。なお、青森県のAI（あい）であうのページ（2026年5月15日更新）に掲載されている補助の市町村は7市町村で、横浜町・新郷村・東北町はセンターの一覧にのみ掲載されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ADSC_HOJO_URL} {...ext}>あおもり出会いサポートセンター「市町村による登録料の補助について」</a>・<a href={PREF_AIDEAU_URL} {...ext}>青森県「あおもりマッチングシステム『AI（あい）であう』」（2026年5月15日更新）</a>・<a href={AOMORI_CITY_URL} {...ext}>青森市「あおもりマッチングシステム『AI（あい）であう』」</a>（いずれも2026年11月30日確認）。補助の条件は市町村ごとに異なるため、各担当課でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">県の結婚相談所の優待クーポンと、結婚新生活支援の実施市町村</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              青森県が公表している令和8年度の「出会い・結婚バックアップ事業（結婚相談所活用支援）」の実施計画書では、AI（あい）であうの新規入会者に、県が認めた県内の結婚相談所の優待クーポンを交付するとしています。優待額は1人あたり上限10万円で、対象は結婚相談所の入会金と月会費です。対象の結婚相談所は、安全な利用に関する説明を行うことや、適切に運営されていることを県が審査するとされています。同計画書によると、令和7年度は県内6つの結婚相談所が参加し、AI（あい）であうの利用登録者約30名が新たに結婚相談所に入会しました。
            </p>
            <p>
              ただし、2026年11月30日時点で、青森県とあおもり出会いサポートセンターの公式サイトに、クーポンの受け取り方や対象の結婚相談所の一覧を案内するページは確認できませんでした。民間の結婚相談所への入会を検討している方は、入会前にセンター（017-721-1250）へクーポンの有無をお問い合わせください。
            </p>
            <p>
              結婚後の支援として、県の「結婚・妊娠・共育ての相談機会提供・支援プログラム」（旧：結婚新生活支援事業）では、ライフデザイン支援講座などを受講した新婚世帯に、新居の購入費・家賃・リフォーム費用・引越費用を補助しています。対象は令和8年1月1日から令和9年3月31日までに入籍し、夫婦の所得の合計が500万円未満で、夫婦ともに婚姻日の年齢が39歳以下の世帯です。上限額は夫婦ともに29歳以下の世帯で60万円、それ以外の世帯で30万円です（市町村により異なります）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>県の一覧に掲載されている実施市町村（16市町村）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市</td><td className={td}>十和田市・三沢市・つがる市・平川市</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>町</td><td className={td}>藤崎町・大鰐町・板柳町・鶴田町・野辺地町・七戸町・横浜町・東北町・おいらせ町・三戸町・南部町・階上町</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              青森市・弘前市・八戸市は、この一覧に掲載されていません。一覧は国の交付金を使う事業に限られるため、市町村の独自の制度がすべて含まれているとは限りません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_COUPON_PDF} {...ext}>青森県「出会い・結婚バックアップ事業（結婚相談所活用支援）」実施計画書（PDF）</a>・<a href={PREF_KOUFUKIN_URL} {...ext}>同「地域少子化対策重点推進交付金を活用した取組について」（2026年6月18日更新）</a>（いずれも2026年11月30日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">青森県の婚姻件数の推移と市別の婚姻率（青森県人口動態統計）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[360px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>青森県の婚姻件数</th></tr></thead>
                <tbody>
                  {marriages.map((m) => (
                    <tr key={m.year} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{m.year}</td>
                      <td className={td}>{m.kon}組</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              青森県の婚姻件数は、平成26年の5,481組から毎年減り続け、令和6年は3,313組でした。令和7年の概数は3,134組で、当サイトで計算すると平成26年より2,347組（約42.8％）少なくなっています。令和7年の婚姻率（人口千対）は2.8で、全国（4.1）を下回ります。平均初婚年齢は、令和7年に男性30.7歳（全国31.0歳）、女性29.3歳（全国29.7歳）でした。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市</th><th className={th}>令和6年の婚姻件数</th><th className={th}>婚姻率（人口千対）</th></tr></thead>
                <tbody>
                  {cityMarriages.map((c) => (
                    <tr key={c.city} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{c.city}</td>
                      <td className={td}>{c.kon}組</td>
                      <td className={td}>{c.rate}</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>青森県 計</td><td className={td}>3,313組</td><td className={td}>2.9</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              令和6年は、青森市（772組）・八戸市（738組）・弘前市（454組）の3市で県全体の約59％を占めます（当サイト算出）。婚姻率は三沢市が4.7で10市の中で最も高く、つがる市（1.8）・平川市（2.1）・五所川原市（2.3）は10市の中で低い水準です。婚姻件数は届出の年や地域の人口構成の影響を受けるため、地域の結婚の動きを示す目安としてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={R6_KAKUTEI_PDF} {...ext}>青森県「令和6年青森県人口動態統計（確定数）の概況」（PDF）</a>・<a href={R7_GAISU_PDF} {...ext}>同「令和7年青森県人口動態統計（概数）の概況＜詳細版＞」（PDF）</a>・<a href={PREF_STATS_URL} {...ext}>同「保健・医療・福祉統計情報」</a>（いずれも2026年11月30日確認）。増減・割合は公表値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">青森県の年代別未婚率と未婚者数（令和2年国勢調査・当サイト算出）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の配偶関係別人口から、青森県・青森市・弘前市・全国の未婚率を当サイトで算出しました。未婚率は「未婚者数 ÷（総数 − 配偶関係不詳）」で計算しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>青森県 男性</th><th className={th}>青森県 女性</th><th className={th}>青森市 男性</th><th className={th}>青森市 女性</th><th className={th}>弘前市 男性</th><th className={th}>弘前市 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{c.age}</td>
                      <td className={td}>{c.pM}</td>
                      <td className={td}>{c.pF}</td>
                      <td className={td}>{c.aM}</td>
                      <td className={td}>{c.aF}</td>
                      <td className={td}>{c.hM}</td>
                      <td className={td}>{c.hF}</td>
                      <td className={td}>{c.jpM}</td>
                      <td className={td}>{c.jpF}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              青森県の男性の未婚率は、30〜49歳の各年齢階級で全国を3.0〜5.7ポイント上回り、35〜39歳では40.2％（全国34.5％）です。女性は25〜29歳では59.4％と全国（62.4％）より低い一方、30〜49歳では全国を1.4〜2.9ポイント上回っています。青森市と弘前市の女性は、30〜49歳で県全体よりも未婚率が高い傾向があります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>青森県 未婚男性</th><th className={th}>青森県 未婚女性</th><th className={th}>男性が多い人数</th></tr></thead>
                <tbody>
                  {singles.map((s) => (
                    <tr key={s.age} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{s.age}</td>
                      <td className={td}>{s.m}人</td>
                      <td className={td}>{s.f}人</td>
                      <td className={td}>{s.diff}人</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>25〜49歳 計</td><td className={td}>68,881人</td><td className={td}>47,008人</td><td className={td}>21,873人</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              青森県では25〜49歳のすべての年齢階級で未婚男性が未婚女性より多く、合計では未婚女性100人に対して未婚男性は146.5人です（当サイト算出）。同じ計算で青森市は125.6人、弘前市は123.3人で、県全体ほどの差はありません。公的センターの会員で男性が女性の約2倍になっている背景の一つとして、県内の未婚者の男女差が考えられます。青森県は配偶関係が「不詳」の方の割合が低く（25〜29歳の男性で2.3％、全国10.3％）、未婚率への影響は小さいと考えられますが、2020年10月時点の値である点にご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat、Excel）</a>（2026年11月30日確認）。未婚率・合計・差・比率・不詳の割合は同表の国籍総数の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">青森市の開催予定の婚活イベント（2026年12月28日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>あおもり出会いサポートセンターのイベント一覧に掲載されているもののうち、2027年1月に青森市内で開かれる、男女が参加できる交流イベント4件です（個別の相談会と男性のみの催しは除いています）。いずれも各団体が主催しており、申込みは主催団体へ直接行います（センターでは受け付けていません）。八戸市内のイベントは<Link href="/knowledge/hachinohe/" className="underline">八戸市のページ</Link>で整理しています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日時</th><th className={th}>名称・主催</th><th className={th}>募集条件・参加費</th></tr></thead>
                <tbody>
                  {upcomingEvents.map((e) => (
                    <tr key={e.url} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}</td>
                      <td className={td}><a href={e.url} {...ext}>{e.name}</a><br />主催：{e.org}</td>
                      <td className={td}>{e.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2026年12月29日（火）の<a href={EVENT_1229_URL} {...ext}>「珠結び婚活パーティー」</a>（第1部は1980年代生まれ、第2部は1990年代生まれの方が対象・男女各6名）の応募締切は2026年12月28日です（締切時刻の記載はありません）。12月29日以降は申し込めません。
            </p>
            <p>
              AI（あい）であうの出張登録会は、2027年2月27日（土）に大鰐町で開かれる回が一覧に掲載されています。ひろさき広域出愛サポートセンターは、予約不要で当日登録ができる休日登録会も開いています。日程は弘前市のページでご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ADSC_EVENTS_URL} {...ext}>あおもり出会いサポートセンター イベント一覧</a>・<a href={ADSC_SHUTCHOU_URL} {...ext}>同「出張登録会」</a>・各イベントページ（上表のリンク先）・<a href={HIROSAKI_URL} {...ext}>弘前市「ひろさき広域出愛サポートセンター」</a>（イベント一覧と各イベントページは2026年12月28日、そのほかは11月30日確認）。日程・定員・参加費は変更される場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">青森県内の民間の結婚相談所について</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベースは、2026年11月30日時点で青森県を収録していません。そのため、本ページでは県内の民間の結婚相談所の一覧や件数は掲載していません。
            </p>
            <p>
              県内から民間の結婚相談所を利用する方法としては、県内に店舗を置く結婚相談所に通う方法のほか、面談やお見合いの調整をオンラインで行う結婚相談所を利用する方法があります。オンライン型の結婚相談所は<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>、東北地方の都市部の相談所は<Link href="/area/sendai/" className="underline">仙台の結婚相談所一覧</Link>で整理しています。入会前に県の優待クーポンの対象かどうかを確認すると、費用を抑えられる場合があります。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的なセンター・近隣県のセンター・民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>料金</th><th className={th}>登録の有効期間</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>青森県「AI（あい）であう」</td><td className={td}>10,000円（弘前市・県外は12,000円）。10市町村の住民は補助により5,000円または0円</td><td className={td}>登録月の2年後の同月末まで</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ひろさき広域出愛サポートセンター（弘前圏域8市町村）</td><td className={td}>登録料・年会費無料（お見合いの際にサポーターへ500円）</td><td className={td}>2年（更新可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/akita/" className="text-[#A08447] underline">秋田県「あきた結婚支援センター」</Link></td><td className={td}>登録料10,000円</td><td className={td}>2年</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/yamagata/" className="text-[#A08447] underline">山形県「Aiナビやまがた」</Link>（2026年12月24日時点でシステム停止中・再開時期未定）</td><td className={td}>5,000円/年</td><td className={td}>1年</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用だけを比べると、公的なセンターは民間の結婚相談所より大幅に負担が小さく、弘前圏域にお住まいの方は登録料をかけずに始められます。一方で、AI（あい）であうはお相手探しを会員ご自身がシステムで進める仕組みで、センターの拠点は青森市の1か所です。民間の結婚相談所は、費用がかかる代わりに、担当者がお相手を提案したり、交際中の相談に継続的に応じたりするところが多くあります。費用を抑えて始める場合は公的なセンターを利用し、継続的な支援が必要と感じた段階で、県の優待クーポンの対象かどうかを確認したうえで民間の結婚相談所を検討する順序が目安になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。各社の料金は<Link href="/compare/" className="underline">料金比較</Link>で整理しています。秋田県・山形県のセンターの料金は、当サイトの各ページで各公式サイトの情報を確認した内容です。料金や補助の内容は変更される場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/hachinohe/" className={pill}>八戸市の婚活（AI（あい）であう・市の助成）</Link>
            <Link href="/knowledge/akita/" className={pill}>あきた結婚支援センター（秋田県）</Link>
            <Link href="/knowledge/yamagata/" className={pill}>山形県の婚活（Aiナビやまがた）</Link>
            <Link href="/knowledge/iwaki/" className={pill}>いわき市の婚活（はぴ福なび）</Link>
            <Link href="/knowledge/tottori/" className={pill}>鳥取県の結婚支援（えんトリー）</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/area/sendai/" className={pill}>仙台の結婚相談所</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
            <Link href="/knowledge/shimane/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">島根県の結婚支援（はぴこ・しまコ）</Link>
            <Link href="/knowledge/nakano/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">中野区の結婚相談所</Link>
            <Link href="/knowledge/tsubame/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">燕市の婚活支援</Link>
            <Link href="/knowledge/ichinoseki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">一関市の婚活支援</Link>
            <Link href="/knowledge/tohoku/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">東北6県の婚活支援の比較</Link>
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

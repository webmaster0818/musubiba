import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-18 確認）。
// ・八王子鵲祭（かささぎさい）と婚活イベント（2026年8月8日 15:30〜18:30・八王子市学園都市センター ギャラリーホール・20代30代を中心とする独身男女・男女各25名・市内在住/在勤2,000円・その他2,500円・募集は終了・主催 八王子鵲祭実行委員会（事務局 総合政策部 政策推進課）・都事業「TOKYO八結び」と連携）：八王子市「八王子鵲祭（かささぎさい）」（2026年8月3日更新）
// ・同 募集概要（募集期間 7月7日〜7月26日・定員超過は抽選）：八王子市 ニュースリリース 2026年7月7日（080707r.pdf）
// ・8月8日の臨時開庁（本庁舎・八王子駅南口総合事務所・南大沢事務所 8:30〜17:00）：八王子市「結婚を予定されている方へ 結婚記念日を『令和8年8月8日（土）』にしませんか！？」（2026年6月30日更新）
// ・8月8日の婚姻届出数207件（本庁舎107・八王子駅南口総合事務所77・南大沢事務所23）、参考 令和7年度1年間の婚姻届の受付数1,645件：八王子市 ニュースリリース 2026年8月9日（080809f.pdf）。207÷1,645 は当サイト算出
// ・「八王子∞八結び」は終了（2026年10月1日更新）：八王子市「八王子∞八結び～888のはちむすび～」
// ・市サイト内検索（search-hachioji.dga.jp、2026-12-18）：「婚活」2件（鵲祭・ニュースリリース）、「新生活支援」「結婚新生活」「新婚」「TOKYO縁結び」各0件
// ・令和8年度 地域少子化対策重点推進交付金の区市町村実施事業で八王子市は子育て情報発信の2事業（結婚新生活支援事業の掲載は立川市のみ）：東京都福祉局「令和8年度 区市町村実施事業」
// ・八王子de縁結び（2026年12月5日・東京たま未来メッセ 1階展示室B・C・一部 18〜39歳／二部 30歳以上・各200名程度・1,000円・申込締切11月25日・主催 東京都生活文化局）：TOKYOふたりSTORY「交流イベント」とチラシ pamphlet_20261205.pdf（文字は画像のため当サイトで読み取り）
// ・TOKYO縁結び（累計入会申込数 約43,000人・令和8年12月15日時点、入会条件、登録料11,000円・2年間）：TOKYOふたりSTORY「AIマッチングシステム」。月会費・お見合い料・成婚料なし・実店舗なし：同「よくあるご質問」。停止の告知なし：同トップのお知らせ（2026-12-18 閲覧）
// ・他県の停止の例：岡山県「『おかやま縁むすびネット』システム及びホームページの停止に係る対応について」（2026年12月18日更新）
// ・市内の相談所8件：IBJ「東京都八王子市のおすすめ結婚相談所一覧」と各相談所ページ。公式料金との照合：re-marriage-tokyo.jp/plan・flower-mariage.com/plan/・grandflow.jp/price・lala-enmusubi.com/service-price・sakuramusubi-hachioji.com/service-price・hanabusa-pairing.com/service-price・atmariage.net（料金表画像）
//   1年総額 = 初期費用 + 月会費×12 + 成婚料（当サイト算出。お見合い料・オプションは含まない）。元の行は agencies_hachioji.csv
//   基準のプラン：年齢条件のないプランのうち1年総額が最も低いもの。年代別のコースしかない相談所は30代コース
// ・婚姻件数・出生数 2019〜2025年：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（13東京都）
//   e-Stat statInfId 2019=000031981469 / 2020=000032118492 / 2021=000032235733 / 2022=000040101486 / 2023=000040207079 / 2024=000040320341 / 2025=000040503605
//   減少率・市部に占める割合・26市中の順位は当サイト算出（vital_tokyo_cities_2019_2025.csv）
// ・未婚率：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476・国籍総数）。未婚 ÷（総数 − 配偶関係「不詳」）で当サイト算出

const CITY = "https://www.city.hachioji.tokyo.jp";
const KASASAGI_URL = `${CITY}/shisei/003/004/p037596.html`;
const HACHIMUSUBI_URL = `${CITY}/shisei/003/004/p037545.html`;
const KINENBI_URL = `${CITY}/kurashi/kosekijumin/004/001/p037582.html`;
const NEWS_URL = `${CITY}/shisei/001/001/009/001/p033364.html`;
const NEWS_0707_URL = `${CITY}/shisei/001/001/009/001/p033364_d/fil/080707r.pdf`;
const NEWS_0809_URL = `${CITY}/shisei/001/001/009/001/p033364_d/fil/080809f.pdf`;
const FUKUSHI_R8_URL = "https://www.fukushi.metro.tokyo.lg.jp/ja/kodomo/katei/tiikishoushikakyouka/08kushichousonzigyou";
const FS = "https://www.futari-story.metro.tokyo.lg.jp";
const FS_TOP_URL = `${FS}/`;
const ENMUSUBI_URL = `${FS}/ai-matching/`;
const ENMUSUBI_FAQ_URL = `${FS}/ai-matching/questions_and_answers.php`;
const KOURYU_URL = `${FS}/kouryu-event/`;
const PAMPHLET_1205_URL = `${FS}/hachimusubicalendar/assets/pdf/pamphlet_20261205.pdf`;
const OKAYAMA_URL = "https://www.pref.okayama.lg.jp/page/1070417.html";
const IBJ_HACHIOJI_URL = "https://www.ibjapan.com/area/tokyo/hachioji/";
const ibj = (id: string) => `https://www.ibjapan.com/area/tokyo/${id}/`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503605";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981469";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// IBJの八王子市のページに掲載された8件（2026-12-18）。税込
const agencies = [
  { name: "Re-marriage（リマリッジ）東京", id: "04214", access: "南大沢近辺（駅からの距離の記載なし）", plan: "料金プラン（1種類のみ）", init: 66000, month: 11000, fee: 110000, official: "https://www.re-marriage-tokyo.jp/plan" },
  { name: "フラワーマリアージュ天使", id: "42871", access: "八王子駅 徒歩13分", plan: "30代コース", init: 60000, month: 15000, fee: 200000, official: "https://flower-mariage.com/plan/" },
  { name: "Grand Flow", id: "42001", access: "上柚木近辺（駅からの距離の記載なし）", plan: "スタンダードプラン", init: 70000, month: 15000, fee: 200000, official: "https://www.grandflow.jp/price" },
  { name: "LaLa縁結び", id: "13538", access: "台町近辺（駅からの距離の記載なし）", plan: "スタンダード", init: 110000, month: 11000, fee: 220000, official: "https://lala-enmusubi.com/service-price" },
  { name: "結婚相談所桜結び八王子", id: "57832", access: "明神町近辺（駅からの距離の記載なし）", plan: "スタンダードコース", init: 80000, month: 11000, fee: 250000, official: "https://sakuramusubi-hachioji.com/service-price" },
  { name: "Hanabusa Pairing", id: "41714", access: "八王子駅 徒歩5分", plan: "しっかり応援プラン", init: 99000, month: 16500, fee: 165000, official: "https://hanabusa-pairing.com/service-price" },
  { name: "縁結い処 寿々良", id: "29497", access: "北野駅 徒歩10分", plan: "一律料金プラン", init: 55000, month: 16500, fee: 220000, official: "" },
  { name: "Atelier de Mariage", id: "06011", access: "南大沢駅 徒歩10分", plan: "Simple Care（お見合い1回2,530円）", init: 99000, month: 13200, fee: 220000, official: "https://atmariage.net/" },
];

// 同ページの年齢条件つきプラン
const agePlans = [
  { name: "結婚相談所桜結び八王子", plan: "U29コース（公式サイトでは20代特別プラン）", init: 60000, month: 9000, fee: 200000 },
  { name: "フラワーマリアージュ天使", plan: "20代コース", init: 60000, month: 12000, fee: 180000 },
  { name: "Hanabusa Pairing", plan: "UNDER35プラン", init: 66000, month: 14300, fee: 165000 },
  { name: "フラワーマリアージュ天使", plan: "40代コース", init: 80000, month: 18000, fee: 250000 },
  { name: "結婚相談所桜結び八王子", plan: "60代以上フルサポートコース", init: 90000, month: 12000, fee: 300000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（13東京都）
const trend = [
  { year: 2019, city: 2078, birth: 3100, shibu: 18463, tokyo: 86059 },
  { year: 2020, city: 1892, birth: 2905, shibu: 15903, tokyo: 73931 },
  { year: 2021, city: 1795, birth: 2855, shibu: 15218, tokyo: 69813 },
  { year: 2022, city: 1866, birth: 2748, shibu: 15735, tokyo: 75179 },
  { year: 2023, city: 1673, birth: 2624, shibu: 14640, tokyo: 71774 },
  { year: 2024, city: 1662, birth: 2452, shibu: 15012, tokyo: 76441 },
  { year: 2025, city: 1662, birth: 2446, shibu: 15383, tokyo: 79510 },
];

// 同表 2025年の婚姻件数が多い多摩地域の5市（2019年との比較）
const tama = [
  { area: "八王子市", y2019: 2078, y2025: 1662 },
  { area: "町田市", y2019: 1511, y2025: 1293 },
  { area: "調布市", y2019: 1347, y2025: 1126 },
  { area: "府中市", y2019: 1275, y2025: 1068 },
  { area: "三鷹市", y2019: 988, y2025: 891 },
];

// 令和2年国勢調査 第4-3表から算出（未婚者数は八王子市）
const census = [
  { age: "25〜29歳", uM: 9847, uF: 8039, cM: "80.4%", cF: "69.8%", tM: "77.3%", tF: "69.3%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", uM: 6676, uF: 4737, cM: "54.2%", cF: "39.9%", tM: "48.9%", tF: "40.1%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", uM: 5649, uF: 3538, cM: "39.2%", cF: "25.2%", tM: "34.2%", tF: "26.6%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", uM: 5669, uF: 3320, cM: "32.4%", cF: "19.5%", tM: "28.5%", tF: "22.0%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", uM: 6419, uF: 3648, cM: "30.2%", cF: "17.3%", tM: "27.7%", tF: "21.0%", jM: "27.2%", jF: "17.6%" },
];

const DAY888 = 207;
const FY2025_TODOKE = 1645;

export const metadata: Metadata = {
  title: "八王子市の婚活｜IBJ加盟の市内相談所8件は1年総額308,000〜477,400円、市の婚活イベントとTOKYO縁結び",
  description:
    "八王子市で婚活をする方向けに、IBJに掲載された市内の結婚相談所8件の料金（1年総額の中央値462,000円）、2026年8月8日に市の実行委員会が開いた婚活イベント、都のTOKYO縁結び（2年11,000円）、婚姻件数と未婚率を公式情報で整理しています。",
  alternates: { canonical: "/knowledge/hachioji/" },
};

const faqs = [
  {
    q: "八王子市が行っている婚活支援はありますか？",
    a: "2026年8月8日に、八王子鵲祭実行委員会（事務局は市の総合政策部 政策推進課）が、八王子市学園都市センターで婚活イベントを開きました。対象は20代・30代を中心とする独身の男女各25名で、参加費は市内在住・在勤の方が2,000円でした。この催しは市のキャンペーン「八王子∞八結び」の一環で、キャンペーンは終了しています。2026年12月18日時点で、市の公式サイトに次回の婚活イベントや常設の結婚相談窓口の案内は確認できませんでした。",
  },
  {
    q: "八王子市内で東京都の婚活イベントは開かれていますか？",
    a: "東京都の交流イベント「八王子de縁結び」が、2026年12月5日に東京たま未来メッセ（八王子市明神町）で開かれました。一部は18〜39歳、二部は30歳以上が対象で、定員は各200名程度、参加費は1,000円でした。参加にはTOKYO縁結びと同じ会員登録と、本人確認書類・独身証明書の提出が必要です。2026年12月18日時点で、TOKYOふたりSTORYの交流イベントのページに、八王子市内で開かれる次の回は掲載されていません。",
  },
  {
    q: "八王子市内の結婚相談所の料金はどのくらいですか？",
    a: "IBJの八王子市のページに掲載されている8件について、初期費用・月会費12か月分・成婚料を合計すると308,000円〜477,400円、中央値は462,000円です（当サイト算出・税込）。最も低い308,000円は、バツイチ・再婚の方の婚活に特化した相談所です。年齢条件のあるプランでは、29歳以下で368,000円、20代で384,000円の相談所もあります。お見合い料やオプションは含まない目安のため、入会前に各相談所で最新の料金をご確認ください。",
  },
  {
    q: "八王子市に結婚新生活支援補助金はありますか？",
    a: "2026年12月18日に八王子市の公式サイトを「新生活支援」「結婚新生活」「新婚」で検索したところ、該当するページは0件でした。東京都福祉局が公表している令和8年度の区市町村実施事業でも、八王子市の掲載は子育て情報の発信に関する2事業で、結婚新生活支援事業は立川市だけが掲載されています。",
  },
  {
    q: "八王子市は未婚の男性と女性のどちらが多いですか？",
    a: "令和2年国勢調査では、八王子市の25〜39歳の未婚者は男性22,172人、女性16,314人で、男性が女性の約1.36倍です（当サイト算出）。男性の未婚率は25〜49歳のすべての年代で東京都の値を上回り、30〜34歳では54.2%（東京都48.9%）でした。女性は30〜49歳で東京都の値を下回っています。",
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
  headline: "八王子市で婚活をする方へ：市内の結婚相談所8件の料金、8月8日の婚活イベント、東京都の交流イベントとTOKYO縁結び、婚姻件数と未婚率",
  description:
    "IBJに掲載された八王子市内の結婚相談所8件の料金と最寄り駅、八王子鵲祭の婚活イベントと8月8日の婚姻届207件、東京都の「八王子de縁結び」とTOKYO縁結び、人口動態統計の婚姻件数、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/hachioji/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "八王子市の婚活", item: "https://mu-su-bi-ba.com/knowledge/hachioji/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tr = "border-t border-[#E5DCCF] align-top";
const note = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const num = (n: number) => n.toLocaleString("ja-JP");
const total = (p: { init: number; month: number; fee: number }) => p.init + p.month * 12 + p.fee;
const drop = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeHachioji() {
  const totals = agencies.map(total).sort((a, b) => a - b);
  const min = totals[0];
  const max = totals[totals.length - 1];
  const median = (totals[totals.length / 2 - 1] + totals[totals.length / 2]) / 2;
  const first = trend[0];
  const last = trend[trend.length - 1];
  const men = census.slice(0, 3).reduce((s, c) => s + c.uM, 0);
  const women = census.slice(0, 3).reduce((s, c) => s + c.uF, 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "八王子市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          八王子市で婚活をする方へ：市内の結婚相談所8件の料金、8月8日の婚活イベント、東京都の交流イベントとTOKYO縁結び
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月18日（相談所の料金、市と東京都の催し・制度は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />八王子市の婚活は、市内の相談所8件と東京都の仕組みが中心で、市の催しは2026年8月の1回でした
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJに掲載された<strong>市内の結婚相談所は8件</strong>で、1年で成婚した場合の総額は<strong>{yen(min)}〜{yen(max)}（中央値{yen(median)}）</strong>です。8件中7件が40万円台に集まっています。最寄り駅の記載がある4件のうち3件は、八王子駅から徒歩13分以内です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市が関わる婚活の催しは、<strong>2026年8月8日の八王子鵲祭の婚活イベント（男女各25名）</strong>で、募集は終了しています。同日は市役所が臨時開庁し、<strong>1日で{DAY888}件の婚姻届</strong>を受け付けました。次回の予定は12月18日時点で掲載されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>費用を抑える場合は、東京都の<strong>TOKYO縁結び（登録料11,000円で2年間・月会費や成婚料なし）</strong>が使えます。市内では、都の交流イベント「八王子de縁結び」が12月5日に東京たま未来メッセで開かれました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2025年の八王子市の婚姻件数は<strong>{num(last.city)}件</strong>で都内の26市で最も多い一方、2019年からは{drop(first.city, last.city)}%減っています。市独自の結婚新生活支援補助金は、市の公式サイトで確認できませんでした。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>八王子市在住の方が使える婚活の場と費用</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場</th><th className={th}>費用</th><th className={th}>出会い方</th><th className={th}>2026年12月18日時点の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>市内の結婚相談所<br />（IBJ掲載の8件）</td><td className={td}>1年総額 {yen(min)}〜{yen(max)}</td><td className={td}>担当者の支援を受けながら、IBJの会員とお見合いを重ねる</td><td className={td}>8件とも掲載中</td></tr>
                  <tr className={tr}><td className={td}>TOKYO縁結び<br />（東京都）</td><td className={td}>登録料11,000円（2年間）</td><td className={td}>AIによる紹介と、自分での検索・申込み</td><td className={td}>受付中。公式サイトに停止の告知なし</td></tr>
                  <tr className={tr}><td className={td}>東京都の交流イベント<br />（八王子de縁結びなど）</td><td className={td}>12月5日の回は1,000円</td><td className={td}>200名程度が参加する交流イベント</td><td className={td}>市内で開く次の回の掲載なし</td></tr>
                  <tr className={tr}><td className={td}>八王子鵲祭の婚活イベント<br />（市の実行委員会）</td><td className={td}>市内在住・在勤 2,000円</td><td className={td}>夏祭りを会場にした男女各25名の催し</td><td className={td}>2026年8月8日に開催済み。次回の掲載なし</td></tr>
                </tbody>
              </table>
            </div>
            <p className={note}>出典：<a href={IBJ_HACHIOJI_URL} {...ext}>IBJ「東京都八王子市のおすすめ結婚相談所一覧」</a>・<a href={ENMUSUBI_URL} {...ext}>TOKYOふたりSTORY「AIマッチングシステム」</a>・<a href={KOURYU_URL} {...ext}>「交流イベント」</a>・<a href={KASASAGI_URL} {...ext}>八王子市「八王子鵲祭（かささぎさい）」</a>（いずれも2026年12月18日確認）。1年総額は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>八王子市内の結婚相談所8件の料金と所在地</h2>
          <div className={body}>
            <p>
              IBJの公式サイトの八王子市のページには、加盟する相談所が8件掲載されています。各相談所のページの料金から「初期費用＋月会費12か月分＋成婚料」を当サイトで計算し、低い順に並べました。プランが複数ある場合は、年齢条件のないプランのうち総額が最も低いものを、年代別のコースしかない相談所は30代コースを使っています。順番は料金だけによるもので、サービスの評価ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所・プラン</th><th className={th}>所在地・最寄り駅</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {agencies.map((a) => (
                    <tr key={a.id} className={tr}><td className={td}><a href={ibj(a.id)} {...ext}>{a.name}</a><br /><span className="text-xs text-[#2C2C2C]/55">{a.plan}</span></td><td className={td}>{a.access}</td><td className={td}>{yen(a.init)}</td><td className={td}>{yen(a.month)}</td><td className={td}>{yen(a.fee)}</td><td className={`${td} font-medium`}>{yen(total(a))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              最も低いRe-marriage（リマリッジ）東京は、バツイチ・再婚の方の婚活に特化した相談所で、成婚料が110,000円と他の7件より低く設定されています。残りの7件は{yen(440000)}〜{yen(max)}の範囲にあり、差は最大で37,400円です。月会費は11,000円〜16,500円、成婚料は165,000円〜250,000円で、月会費が高い相談所は成婚料を低めにしている例があります（Hanabusa Pairing：月会費16,500円・成婚料165,000円）。
            </p>
            <p>
              IBJのページで最寄り駅の記載があるのは4件で、八王子駅が2件（徒歩5分・13分）、京王線の北野駅が1件（八王子駅からも徒歩13分）、京王相模原線の南大沢駅が1件です。残りの4件は町名までの記載で、このうち1件は南大沢近辺です。面談の場所は予約時に確認する必要があります。再婚の方の婚活については<Link href="/knowledge/saikon/" className="underline">再婚の婚活</Link>でも整理しています。
            </p>
            <p>年齢条件のあるプランは次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>プラン</th><th className={th}>初期費用</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {agePlans.map((p) => (
                    <tr key={p.name + p.plan} className={tr}><td className={td}>{p.name}</td><td className={td}>{p.plan}</td><td className={td}>{yen(p.init)}</td><td className={td}>{yen(p.month)}</td><td className={td}>{yen(p.fee)}</td><td className={`${td} font-medium`}>{yen(total(p))}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              20代や35歳以下のプランは、同じ相談所の基準のプランより総額が約5万〜9万円低くなります。一方、フラワーマリアージュ天使の40代コースや、桜結び八王子の60代以上のコースは50万円台です。
            </p>
            <p>
              IBJの相談所ページの料金には「最新ではない可能性があります」との注記があるため、当サイトでは、公式サイトの記載がない縁結い処 寿々良を除く7件の公式料金ページと照合しました。Re-marriage東京・フラワーマリアージュ天使・Grand Flow・LaLa縁結び・Atelier de Mariage（料金表の画像）の5件は、上の表と同じ金額です。桜結び八王子は、上部の料金表（登録費・入会金・プロフィール作成費の合計80,000円）が一致しましたが、同じページの下部に金額の異なる「スタンダードプラン」の記載もあります。Hanabusa Pairingは、公式の料金表の会員登録費・入会金・サポート費の合計がIBJの初期費用と一致する一方、同じ表に「登録料」の行が別にあり、当サイトでは扱いを確定できませんでした。入会前の無料相談で、初期費用の内訳とお見合い料の有無を書面で確認するのが確実です。
            </p>
            <p>
              当サイトが公式料金を確認した<Link href="/knowledge/cost/" className="underline">全国の22社の1年総額は中央値399,200円（125,400円〜807,400円）</Link>で、市内8件の中央値{yen(median)}はこれを上回ります。
            </p>
            <p className={note}>出典：<a href={IBJ_HACHIOJI_URL} {...ext}>IBJ「東京都八王子市のおすすめ結婚相談所一覧」</a>と各相談所ページ、{agencies.filter((a) => a.official).map((a, i) => (<span key={a.id}>{i > 0 ? "・" : ""}<a href={a.official} {...ext}>{a.name}</a></span>))}の公式料金ページ（いずれも2026年12月18日確認・税込）。8件はIBJの加盟店に限った集計で、他の連盟だけに加盟する相談所は含みません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>2026年8月8日の「八王子∞八結び」と婚活イベント</h2>
          <div className={body}>
            <p>
              八王子市は、「8」が3つ重なる令和8年8月8日を中心に、キャンペーン「八王子∞八結び」を行いました。その中心となった催しが、子安神社を会場にした「八王子鵲祭（かささぎさい）」で、婚活イベントはこの祭りを舞台に開かれています。主催は八王子鵲祭実行委員会で、事務局は市役所の総合政策部 政策推進課に置かれていました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>八王子鵲祭の婚活イベント</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>日時・会場</td><td className={td}>2026年8月8日（土）15時30分〜18時30分、八王子市学園都市センター ギャラリーホール（八王子スクエアビル11階）</td></tr>
                  <tr className={tr}><td className={td}>対象・定員</td><td className={td}>結婚を希望する20代〜30代を中心とする独身の男女。男性25名・女性25名</td></tr>
                  <tr className={tr}><td className={td}>参加費</td><td className={td}>市内在住・在勤の方 2,000円、その他の方 2,500円（当日現金払い）</td></tr>
                  <tr className={tr}><td className={td}>募集</td><td className={td}>2026年7月7日〜26日。定員超過の場合は抽選。女性の募集は8月6日まで延長され、その後男女とも募集を終了</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              同じ日、市は本庁舎・八王子駅南口総合事務所・南大沢事務所で臨時に窓口を開き、婚姻届を受け付けました。市の発表では、受付は過去最高の{DAY888}件（本庁舎107件・八王子駅南口総合事務所77件・南大沢事務所23件）でした。市が参考として示した令和7年度1年間の受付数{num(FY2025_TODOKE)}件と比べると、1日で約{((DAY888 / FY2025_TODOKE) * 100).toFixed(1)}%にあたります（当サイト算出）。なお、届出の受付数は届け出た窓口で数えるため、住所地で数える人口動態統計の婚姻件数とは一致しません。
            </p>
            <p>
              キャンペーンのページは2026年10月1日に「終了しました」と更新されており、12月18日時点で、2027年に市が婚活イベントを開く予定は公式サイトに掲載されていません。市の公式サイトを「婚活」で検索した結果も、鵲祭とニュースリリースの一覧の2件でした。
            </p>
            <p className={note}>出典：<a href={KASASAGI_URL} {...ext}>八王子市「八王子鵲祭（かささぎさい）」（2026年8月3日更新）</a>・<a href={NEWS_0707_URL} {...ext}>ニュースリリース「令和8年8月8日『八王子∞八結び』婚活イベントの参加者を募集！」（2026年7月7日）</a>・<a href={KINENBI_URL} {...ext}>「結婚記念日を『令和8年8月8日（土）』にしませんか！？」</a>・<a href={NEWS_0809_URL} {...ext}>ニュースリリース「令和8年8月8日 過去最高の207組のご夫婦が誕生！」（2026年8月9日）</a>・<a href={HACHIMUSUBI_URL} {...ext}>「八王子∞八結び～888のはちむすび～」（2026年10月1日更新）</a>・<a href={NEWS_URL} {...ext}>ニュースリリース一覧</a>（いずれも2026年12月18日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>八王子で開かれた東京都の交流イベントとTOKYO縁結び</h2>
          <div className={body}>
            <p>
              東京都の令和8年の結婚応援キャンペーン「TOKYO八結び」の交流イベントとして、2026年12月5日に「八王子de縁結び」が東京たま未来メッセ（八王子市明神町、JR八王子駅から徒歩5分）で開かれました。チラシの内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>部</th><th className={th}>時間</th><th className={th}>対象</th><th className={th}>定員</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>一部</td><td className={td}>12時〜15時</td><td className={td}>18〜39歳の独身の方</td><td className={td}>200名程度（男女各100名程度）</td></tr>
                  <tr className={tr}><td className={td}>二部</td><td className={td}>13時〜16時</td><td className={td}>30歳以上の独身の方</td><td className={td}>200名程度（男女各100名程度）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              参加費は1,000円で、申込締切は11月25日でした。いずれも都内在住・在勤・在学の方が対象で、本人確認書類と独身証明書の提出が必要です。後半は貸切バスで「桑都の杜」へ移動して散策する内容でした。12月18日時点で、交流イベントのページに八王子市内で開かれる次の回は掲載されていません。
            </p>
            <p>
              イベントに参加するための会員登録は、東京都のAIマッチングシステム「TOKYO縁結び」と同じ窓口で行います。TOKYO縁結びの登録料は11,000円（税込）で、活動開始の翌月1日から2年間有効です。月会費・お見合い料・成婚料はかかりません。累計入会申込数は約43,000人（2026年12月15日時点）と公表されています。完全オンラインのサービスのため、八王子市内に窓口はありません。
            </p>
            <p>
              2026年12月は、岡山県の「おかやま縁むすびネット」など、他県の結婚支援システムで停止が続いています。TOKYO縁結びについては、12月18日時点でTOKYOふたりSTORYのトップページのお知らせに停止の告知はなく、入会申込数の表示も12月15日時点に更新されていました。TOKYO縁結びの入会の流れや必要書類は、<Link href="/knowledge/tachikawa/" className="underline">立川市の婚活支援</Link>のページで詳しく説明しています。
            </p>
            <p className={note}>出典：<a href={KOURYU_URL} {...ext}>TOKYOふたりSTORY「交流イベント」</a>・<a href={PAMPHLET_1205_URL} {...ext}>「八王子de縁結び」チラシ（PDF）</a>・<a href={ENMUSUBI_URL} {...ext}>「AIマッチングシステム」</a>・<a href={ENMUSUBI_FAQ_URL} {...ext}>「よくあるご質問」</a>・<a href={FS_TOP_URL} {...ext}>トップページ</a>、<a href={OKAYAMA_URL} {...ext}>岡山県「『おかやま縁むすびネット』システム及びホームページの停止に係る対応について」（2026年12月18日更新）</a>（いずれも2026年12月18日確認）。チラシの文字は画像のため、当サイトが画像を読み取って転記しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>八王子市の婚姻件数：都内26市で最多、2019年からは2割減</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>八王子市 婚姻件数</th><th className={th}>八王子市 出生数</th><th className={th}>東京都 市部 婚姻件数</th><th className={th}>東京都 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.birth)}人</td><td className={td}>{num(t.shibu)}件</td><td className={td}>{num(t.tokyo)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              八王子市の婚姻件数は、2019年の{num(first.city)}件から2025年は{num(last.city)}件となり、{drop(first.city, last.city)}%減りました。東京都全体（{drop(first.tokyo, last.tokyo)}%減）や都の市部（{drop(first.shibu, last.shibu)}%減）より減り方が大きく、26市の減少率では9番目です（当サイト算出）。2023年以降は1,662〜1,673件でほぼ横ばいとなり、2024年と2025年は同じ件数でした。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>市（2025年の件数が多い順）</th><th className={th}>2019年</th><th className={th}>2025年</th><th className={th}>減少率</th></tr></thead>
                <tbody>
                  {tama.map((m) => (
                    <tr key={m.area} className={tr}><td className={td}>{m.area}</td><td className={td}>{num(m.y2019)}件</td><td className={td}>{num(m.y2025)}件</td><td className={td}>{drop(m.y2019, m.y2025)}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の{num(last.city)}件は都の市部全体の約{((last.city / last.shibu) * 100).toFixed(1)}%で、2位の町田市を369件上回ります。出生数も2019年の3,100人から2025年は2,446人に減りました。婚姻件数は人口や年齢構成の影響を受けるため、件数の多さや減少率だけで市内の出会いやすさを判断することはできません。
            </p>
            <p className={note}>出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）」2025年 中巻 総覧 第2表（13東京都）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（e-Stat・2026年12月18日確認）。減少率・割合・順位は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>八王子市の年代別の未婚者数と未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>八王子市の未婚者（男性／女性）</th><th className={th}>八王子市の未婚率（男性／女性）</th><th className={th}>東京都（男性／女性）</th><th className={th}>全国（男性／女性）</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.uM)}人／{num(c.uF)}人</td><td className={td}>{c.cM}／{c.cF}</td><td className={td}>{c.tM}／{c.tF}</td><td className={td}>{c.jM}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査では、八王子市の男性の未婚率は25〜49歳のすべての年代で東京都の値を上回り、差が最も大きいのは30〜34歳の5.3ポイントでした。女性は25〜29歳で東京都とほぼ同じ、30〜49歳では東京都を下回っています。25〜39歳の未婚者は男性{num(men)}人、女性{num(women)}人で、女性1人に対して男性は約{(men / women).toFixed(2)}人です（当サイト算出）。
            </p>
            <p>
              国勢調査は住んでいる場所で数えるため、市外へ通勤・通学している方の出会いの範囲とは一致しません。市内に限らずお相手を探したい場合は、都内全体の会員がいるTOKYO縁結びや、全国の会員とお見合いができる連盟に加盟した相談所を併用する方法があります。男女の人数差の全国の傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className={note}>出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>（2026年12月18日確認）。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li>八王子鵲祭の婚活イベントの参加人数やカップル成立数は、市の公式サイトとニュースリリースでは公表されていません。2027年以降に同様の催しを開くかどうかも、12月18日時点で案内はありません。</li>
              <li>八王子市独自の結婚新生活支援補助金、民間の結婚相談所の入会費用の助成、市の常設の結婚相談窓口は、市の公式サイトの検索と「結婚したとき」のページでは確認できませんでした。</li>
              <li>縁結い処 寿々良は、IBJのページに公式サイトの記載がなく、料金はIBJの掲載額のみで計算しています。IBJ以外の連盟に加盟する市内の相談所の総数は、公式情報では確認できませんでした。</li>
              <li>TOKYO縁結びの会員のうち、八王子市に住んでいる方の人数は公表されていません。</li>
            </ul>
            <p className={note}>出典：<a href={`${CITY}/life/002/001/index.html`} {...ext}>八王子市「結婚したとき」</a>・<a href={FUKUSHI_R8_URL} {...ext}>東京都福祉局「令和8年度 区市町村実施事業」</a>（いずれも2026年12月18日確認）。東京都福祉局のページでは、令和8年度の八王子市の実施事業は子育て情報の発信に関する2事業で、結婚新生活支援事業の掲載は立川市だけです。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/tachikawa/" className={pill}>立川市の婚活支援</Link>
            <Link href="/knowledge/machida/" className={pill}>町田市の婚活支援</Link>
            <Link href="/knowledge/kichijoji/" className={pill}>吉祥寺（武蔵野市）の婚活支援</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援</Link>
            <Link href="/area/tokyo/" className={pill}>東京の結婚相談所一覧</Link>
            <Link href="/knowledge/saikon/" className={pill}>再婚の婚活</Link>
            <Link href="/knowledge/tama/" className={pill}>多摩市の結婚相談所</Link>
            <Link href="/knowledge/ibj-profile/" className={pill}>IBJのプロフィール</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
          </div>
        </section>

        <section className={section}>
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

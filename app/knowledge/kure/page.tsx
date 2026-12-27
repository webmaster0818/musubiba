import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-22 確認）。
// ・こいのわ出会いサポートセンター：会員登録の一時停止、会員数19,070名・成婚1,097件（2026年9月末）、イベント参加に会員登録が必要との記載：
//   広島県 https://www.pref.hiroshima.lg.jp/site/koinowadeai/ （掲載日 2026-12-18）。公式サイト hirosapo.jp はメンテナンス表示のみ
// ・募集中のイベント2件（尾道 2027-01-17・三原 2027-01-24）：同 koinowaivent0.html（掲載日 2026-12-21）・koinowaivent10.html・koinowaivent5.html。
//   三原の申込期限は県のページが1月10日、三原市のページ（205416.html）が1月11日で異なる
// ・交付金の活用事業（令和8年度：呉市は子ども祭助成・こどもまんなかキャンペーン・情報発信の3事業で結婚新生活支援なし）：広島県 syoushikakouhukin.html
// ・広島広域都市圏の若者の出会い支援（1回・男女各50人想定）：広島市「令和8年度地域少子化対策重点推進交付金実施計画書」（PDF）
// ・呉市新婚・子育て世帯定住支援事業（2026-12-14 更新・追加受付2件分程度）・移住希望者住宅取得支援事業（2026-04-01 更新）：呉市 住宅政策課
// ・三原市（120777.html）・竹原市（1775.html・2026-06-29 更新、新規受付終了）の結婚新生活支援。江田島市のページは 12-22 にサーバーエラーで条件を確認できず
// ・市の意識調査（令和6年10〜11月・18〜49歳・有効635票）：第5次呉市長期総合計画 後期基本計画（PDF）144〜145ページ
// ・海上自衛隊員 約6,600名：呉市の移住情報サイト「くれと」（掲載日の記載なし）
// ・自衛隊営舎内居住者：令和2年国勢調査 人口等基本集計 第6-1表（000032142481）・第6-2表（000032142482）・第5表（000032142480、県単位まで）→ jieitai.csv
//   定義と常住地の扱い：総務省統計局「令和2年国勢調査 調査結果の利用案内」（u_guide_2020.pdf）
// ・IBJ加盟相談所：www.ibjapan.com/area/hiroshima/{kure,higashihiroshima,takehara,hiroshima}/ の呉市1＋東広島市2＋竹原市1＋広島市南区3＋東区2=9件・21プラン。
//   1年総額 = 入会時の支払い + 月会費×12 + 成婚料（税込）。年齢などの条件がないプランのうち1年の活動費が最も低いもの。中央値は9件の5番目 = 418,000円。
//   ムスベルは公式の額（181,500円）を採用。Brilliant Well-being と CantikCantik は別欄の活動サポート費を加算。→ ibj_plans.csv・ibj_shop_summary.csv（scripts/shops.py）
// ・婚姻・離婚件数：人口動態統計（確定数）中巻 総覧 第2表（34広島県）statInfId 2019=000031981490 / 2020=000032118513 / 2021=000032235754 / 2022=000040101507 / 2023=000040207100 / 2024=000040320362 / 2025=000040503626 → vital.csv
// ・未婚率・未婚者数：令和2年国勢調査 第4-3表（000032142476、国籍総数）。未婚 ÷（総数 − 不詳）→ census.csv・census_ratio_hiroshima.csv（scripts/census.py）

const PREF = "https://www.pref.hiroshima.lg.jp";
const KOINOWA_URL = `${PREF}/site/koinowadeai/`;
const EVENT_LIST_URL = `${PREF}/site/koinowadeai/koinowaivent0.html`;
const EV_ONOMICHI_URL = `${PREF}/site/koinowadeai/koinowaivent10.html`;
const EV_MIHARA_URL = `${PREF}/site/koinowadeai/koinowaivent5.html`;
const MIHARA_EVENT_CITY_URL = "https://www.city.mihara.hiroshima.jp/site/kosodate/205416.html";
const KOUFUKIN_URL = `${PREF}/soshiki/248/syoushikakouhukin.html`;
const HIROSAPO_URL = "https://www.hirosapo.jp/";
const HIROSHIMA_PLAN_URL = "https://www.city.hiroshima.lg.jp/living/kosodate/1021253/1025915/1050988.html";
const CITY = "https://www.city.kure.lg.jp";
const TEIJU_URL = `${CITY}/soshiki/46/kosodatesetainoteizyuusiennzigyou.html`;
const TEIJU_YOKO_PDF = `${CITY}/uploaded/attachment/110043.pdf`;
const IJU_URL = `${CITY}/soshiki/46/zyuutakusyutokusien.html`;
const LIFE_URL = `${CITY}/life/1/1/6/`;
const KOUKI_PDF = `${CITY}/uploaded/life/174108_463682_misc.pdf`;
const JIGYO_PDF = `${CITY}/uploaded/attachment/114105.pdf`;
const SHOMEI_URL = `${CITY}/soshiki/54/shisei080512-0100.html`;
const KURETO_URL = "https://kureto.city.kure.lg.jp/kure/feature/326/";
const MIHARA_SHIN_URL = "https://www.city.mihara.hiroshima.jp/soshiki/21/120777.html";
const TAKEHARA_SHIN_URL = "https://www.city.takehara.lg.jp/soshikikarasagasu/kenkofukushika/hojokin_joseikin/1775.html";
const IBJ = "https://www.ibjapan.com/area/hiroshima";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503626";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981490";
const CENSUS = "https://www.e-stat.go.jp/stat-search/file-download?fileKind=0&statInfId=";
const CENSUS_GUIDE_PDF = "https://www.stat.go.jp/data/kokusei/2020/kekka/pdf/u_guide_2020.pdf";

// IBJ掲載の呉市・東広島市・竹原市と、広島市南区・東区の9件。代表プラン（冒頭の規則）。1年総額の低い順
const shops = [
  { id: "03747", city: "広島市東区", name: "Brilliant Well-being", plan: "カジュアルプラン", ini: 44000, mo: 5500, se: 220000 },
  { id: "39529", city: "竹原市", name: "花福", plan: "スタンダードコース", ini: 50000, mo: 8000, se: 200000 },
  { id: "56244", city: "呉市", name: "マリッジコンサルタント Eden", plan: "シンプルプラン", ini: 40000, mo: 11000, se: 200000 },
  { id: "07201", city: "東広島市", name: "結日和", plan: "ミニマムプラン", ini: 88000, mo: 5500, se: 220000 },
  { id: "94531", city: "広島市南区", name: "ナトゥラーレ", plan: "ライトプラン", ini: 66000, mo: 11000, se: 220000 },
  { id: "70860", city: "東広島市", name: "DEATTE", plan: "ベーシックコース", ini: 88000, mo: 11000, se: 220000 },
  { id: "66357", city: "広島市東区", name: "CantikCantik", plan: "プラチナコース", ini: 176000, mo: 0, se: 275000 },
  { id: "53948", city: "広島市南区", name: "神縁むすひ", plan: "スタンダードコース", ini: 88000, mo: 13200, se: 220000 },
  { id: "70022", city: "広島市南区", name: "ムスベル 広島店", plan: "カジュアルコース（公式サイトの額）", ini: 181500, mo: 16500, se: 330000 },
];

// 人口動態統計（確定数）中巻 総覧 第2表（34広島県）
const trend = [
  { year: 2019, city: 874, divorce: 299, higashi: 928, hiroshima: 6236, pref: 13185 },
  { year: 2020, city: 816, divorce: 289, higashi: 823, hiroshima: 5581, pref: 11765 },
  { year: 2021, city: 742, divorce: 289, higashi: 751, hiroshima: 5310, pref: 11116 },
  { year: 2022, city: 670, divorce: 286, higashi: 785, hiroshima: 5202, pref: 10883 },
  { year: 2023, city: 657, divorce: 269, higashi: 701, hiroshima: 5007, pref: 10083 },
  { year: 2024, city: 640, divorce: 284, higashi: 714, hiroshima: 4992, pref: 10099 },
  { year: 2025, city: 639, divorce: 262, higashi: 735, hiroshima: 5166, pref: 10249 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。cM/cF は呉市の未婚者数、率は配偶関係不詳を除いて算出（市／県／全国）
const census = [
  { age: "25〜29歳", cM: 3269, cF: 2230, rM: "69.3%", rF: "57.3%", kM: "69.0%", kF: "57.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", cM: 2261, cF: 1333, rM: "45.7%", rF: "32.5%", kM: "43.8%", kF: "31.8%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", cM: 1765, cF: 1045, rM: "32.7%", rF: "21.7%", kM: "31.7%", kF: "21.5%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", cM: 1876, cF: 1158, rM: "29.5%", rF: "19.4%", kM: "27.4%", kF: "18.2%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", cM: 2263, cF: 1340, rM: "28.3%", rF: "17.8%", kM: "25.5%", kF: "16.7%", jM: "27.2%", jF: "17.6%" },
];

// 同表の25〜39歳の未婚者数（国籍総数）
const ratios = [
  { area: "呉市", m: 7295, f: 4608 },
  { area: "江田島市", m: 998, f: 381 },
  { area: "東広島市", m: 7321, f: 4704 },
  { area: "広島市", m: 40764, f: 34916 },
  { area: "広島県", m: 97037, f: 71631 },
  { area: "全国", m: 4647708, f: 3614128 },
];

export const metadata: Metadata = {
  title: "呉市の婚活｜市内と近隣の結婚相談所9件の1年総額は中央値418,000円、県のこいのわは会員登録を停止中",
  description:
    "呉市で利用できる婚活の場と費用を公式情報で整理しています。県の「こいのわ」の会員登録停止、三原・尾道の婚活イベント、新婚世帯の住宅購入補助、呉・東広島・竹原・広島の相談所9件の料金、未婚者の男女比を掲載しています。",
  alternates: { canonical: "/knowledge/kure/" },
};

const faqs = [
  {
    q: "呉市が主催する婚活イベントはありますか？",
    a: "2026年12月22日時点で、呉市が主催し参加者を募集している婚活イベントは、市の公式サイトでは確認できませんでした。広島県のページには、尾道市で2027年1月17日、三原市で1月24日に開かれる催しが掲載されています。",
  },
  {
    q: "広島県の「こいのわ」に今から会員登録できますか？",
    a: "2026年12月22日時点では登録できません。広島県のページ（2026年12月18日掲載）で、メンテナンスのため会員登録を一時停止していると案内されています。再開の時期は記載されていません。問い合わせ先は、こいのわ出会いサポートセンター（082-511-1216）です。",
  },
  {
    q: "呉市に新婚世帯の家賃や引越費用の補助はありますか？",
    a: "家賃や引越費用を対象とする結婚新生活支援事業は、呉市の公式サイトでは確認できませんでした。新婚世帯が対象になる制度としては、市内の中古住宅の購入費を補助する「新婚・子育て世帯定住支援事業」があります。基本額は30万円、加算を含めて最大100万円です。",
  },
  {
    q: "呉市内に結婚相談所はありますか？",
    a: "IBJの公式サイトに掲載されている呉市の加盟相談所は、天応大浜の「マリッジコンサルタント Eden」1件です（2026年12月22日時点）。JR呉線の呉ポートピア駅に直結しています。1年で成婚した場合の総額は372,000円です。ほかの連盟に加盟する相談所や独立系の相談所は集計していません。",
  },
  {
    q: "呉市は独身の男性と女性のどちらが多いですか？",
    a: "2020年の国勢調査では、25〜39歳の未婚者は男性7,295人、女性4,608人で、女性100人に対して男性が約158人です。広島県全体の約135人、全国の約129人より男性の割合が高くなっています（当サイト算出）。",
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
  headline: "呉市の婚活の場と費用：県のこいのわの状況、近隣の婚活イベント、新婚世帯の住宅補助、結婚相談所9件の料金",
  description:
    "広島県の「こいのわ」の会員登録停止、三原市・尾道市の婚活イベント、呉市の新婚世帯向け住宅補助、呉市と近隣のIBJ加盟相談所9件の料金、婚姻件数と未婚者の男女比を公式情報で整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kure/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "呉市の婚活", item: "https://mu-su-bi-ba.com/knowledge/kure/" },
  ],
};

const section = "mb-12 w-full min-w-0";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const h3 = "text-base font-medium text-[#2C2C2C] pt-2";
const body = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const table = "w-full min-w-[560px] text-sm border border-[#E5DCCF]";
const wideTable = "w-full min-w-[760px] text-sm border border-[#E5DCCF]";
const headRow = "bg-[#FAF7F2] text-left";
const tr = "border-t border-[#E5DCCF] align-top";
const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const src = "text-xs text-[#2C2C2C]/55";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const inner = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const num = (n: number) => n.toLocaleString("ja-JP");
const total = (s: { ini: number; mo: number; se: number }) => s.ini + s.mo * 12 + s.se;
const drop = (a: number, b: number) => (((a - b) / a) * 100).toFixed(1);
const per100 = (m: number, f: number) => Math.round((m / f) * 100);

export default function KnowledgeKure() {
  const totals = shops.map(total).sort((a, b) => a - b);
  const median = totals[(totals.length - 1) / 2];
  const below = totals.filter((t) => t < 399200).length;
  const first = trend[0];
  const last = trend[trend.length - 1];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "呉市の婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          呉市の婚活の場と費用：県のこいのわの状況、近隣の婚活イベント、新婚世帯の住宅補助、結婚相談所9件の料金
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月22日（募集状況・制度・料金は、同日に各公式サイトで確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-8">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full shrink-0" />2026年12月時点の主な選択肢は、近隣市の婚活イベントと民間の結婚相談所です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の「こいのわ出会いサポートセンター」は、<strong>会員登録を一時停止</strong>しています（県のページの2026年12月18日掲載分）。呉市主催の婚活イベントの募集は確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県のページに掲載されている催しは、<strong>三原市（2027年1月24日・2,500円、申込は1月10日まで）</strong>と尾道市（1月17日・4,000円）の2件です。尾道市の回は、12月23日に申込期限を過ぎています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJ加盟の相談所は市内1件で、1年総額は372,000円です。東広島市・竹原市と広島市の南区・東区を含む9件の<strong>中央値は{num(median)}円</strong>（{num(totals[0])}円〜{num(totals[totals.length - 1])}円）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、市内の中古住宅を購入する40歳未満の新婚夫婦などに<strong>最大100万円の補助</strong>があります。2026年12月14日の時点で、残りは2件分程度です。</span></li>
          </ul>
        </div>

        <section className={section}>
          <h2 className={h2}>県の「こいのわ」は会員登録を一時停止しています</h2>
          <div className={body}>
            <p>
              「こいのわ出会いサポートセンター」は、広島県が運営を支援する結婚支援の窓口です。公式サイト（hirosapo.jp）はメンテナンスのお知らせだけを表示しており、県のページには「現在メンテナンス中のため会員登録を一時停止しております」と記載されています。再開の時期は示されていません。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>項目</th><th className={th}>2026年12月22日時点の内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>会員登録</td><td className={td}>一時停止中</td></tr>
                  <tr className={tr}><td className={td}>イベント情報</td><td className={td}>当面の間、広島県 子供未来応援課のページに掲載</td></tr>
                  <tr className={tr}><td className={td}>会員数</td><td className={td}>19,070名（2026年9月末）</td></tr>
                  <tr className={tr}><td className={td}>会員からの成婚報告</td><td className={td}>1,097件（2026年9月末までの累計）</td></tr>
                  <tr className={tr}><td className={td}>問い合わせ先</td><td className={td}>082-511-1216（電話・ファクス）、info@hirosapo.jp。広島市中区基町10-52</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              県のページには「イベントに参加するためには、会員登録が必要です」とも書かれています。一方で、掲載中の2件の催しは、三原市と尾道市の申込ページから直接申し込む形です。会員登録がなくても参加できるかどうかは、申込み前に主催者またはセンターへご確認ください。
            </p>
            <p className={src}>出典：<a href={KOINOWA_URL} {...ext}>広島県「こいのわ（こいのわ出会いサポートセンター）」（掲載日 2026年12月18日）</a>、<a href={HIROSAPO_URL} {...ext}>こいのわ出会いサポートセンター 公式サイト「メンテナンスのお知らせ」</a>（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>呉市から参加を検討できる婚活イベント（2027年1月）</h2>
          <div className={body}>
            <p>
              県の「イベント参加者募集中」のページに掲載されている催しは、2026年12月22日時点で次の2件です。どちらの案内にも、居住地による参加条件の記載はありません。
            </p>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>開催日・会場</th><th className={th}>内容</th><th className={th}>対象・定員</th><th className={th}>参加費</th><th className={th}>申込期限</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>2027年1月17日（日）12時〜16時<br />尾道市 The RESTAURANT（ONOMICHI U2）</td><td className={td}><a href={EV_ONOMICHI_URL} {...ext}>お食事付き婚活パーティー</a>（尾道市主催）</td><td className={td}>20〜39歳の独身の方・男女各20名（抽選）</td><td className={td}>4,000円</td><td className={td}>2026年12月23日（水）で終了</td></tr>
                  <tr className={tr}><td className={td}>2027年1月24日（日）14時〜17時<br />三原市 広島エアポートホテル</td><td className={td}><a href={EV_MIHARA_URL} {...ext}>新春の恋活イベント</a>（三原市主催・みはら縁結びサポーター運営）</td><td className={td}>20〜35歳の独身の方・男女各12名（多数の場合は抽選）</td><td className={td}>2,500円</td><td className={td}>2027年1月10日（日）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              三原市の催しの申込期限は、県のページでは1月10日、<a href={MIHARA_EVENT_CITY_URL} {...ext}>三原市のページ</a>では1月11日と案内されています。10日までに申し込むと、どちらの期限にも間に合います。開催日の7日前からは、参加費の全額がキャンセル料になります。40歳以上の方が対象の催しは、この2件にはありません。
            </p>
            <h3 className={h3}>呉市が行う結婚支援の状況</h3>
            <p>
              呉市の公式サイトの「結婚・離婚」のページに、婚活や出会いの支援の案内は確認できませんでした。県が公表した令和8年度の交付金の活用事業でも、呉市の事業は「呉子ども祭助成事業」「くれ こどもまんなかキャンペーン」「子育て世代への情報発信・配信事業」の3つで、婚活に関する事業は含まれていません。市の令和8年度の事業をまとめた「構成事業集」にも、「婚活」の語は見つかりませんでした。
            </p>
            <p>
              広域の取組としては、広島市が中心となり、広島広域都市圏の市町と連携した「若者の出会い支援事業」が令和8年度に始まっています。計画書では、圏域の若者を対象にした男女各50人規模の催しを年1回開くとされています。2026年度の回の参加条件や結果の案内ページは、12月22日時点で閲覧できませんでした。
            </p>
            <p className={src}>出典：<a href={EVENT_LIST_URL} {...ext}>広島県「【イベント参加者募集中！】こいのわ出会いサポートセンター」（掲載日 2026年12月21日）</a>と各催しのページ、<a href={LIFE_URL} {...ext}>呉市「結婚・離婚」</a>、<a href={KOUFUKIN_URL} {...ext}>広島県「地域少子化対策重点推進交付金」</a>、<a href={JIGYO_PDF} {...ext}>呉市「第5次呉市長期総合計画 令和8年度 構成事業集」（PDF）</a>、<a href={HIROSHIMA_PLAN_URL} {...ext}>広島市「地域少子化対策重点推進交付金実施計画の公表について」（2026年6月15日更新）</a>（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>呉市と近隣の結婚相談所9件の料金</h2>
          <div className={body}>
            <p>
              IBJ（日本結婚相談所連盟を運営）の公式サイトに掲載されている呉市の加盟相談所は、2026年12月22日時点で1件です。比較のため、東広島市（2件）、竹原市（1件）と、広島駅周辺にあたる広島市の南区（3件）・東区（2件）を加えた{shops.length}件・21プランを確認しました。1年総額は「入会時の支払い＋月会費×12か月＋成婚料」です。年齢などの条件がないプランのうち、1年の活動費が最も低いものを代表値としています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead><tr className={headRow}><th className={th}>所在地</th><th className={th}>相談所</th><th className={th}>プラン</th><th className={th}>入会時の支払い</th><th className={th}>月会費</th><th className={th}>成婚料</th><th className={th}>1年総額</th></tr></thead>
                <tbody>
                  {shops.map((s) => (
                    <tr key={s.id} className={tr}><td className={td}>{s.city}</td><td className={td}><a href={`${IBJ}/${s.id}/`} {...ext}>{s.name}</a></td><td className={td}>{s.plan}</td><td className={td}>{num(s.ini)}円</td><td className={td}>{num(s.mo)}円</td><td className={td}>{num(s.se)}円</td><td className={td}>{num(total(s))}円</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={src}>※Brilliant Well-beingは活動サポート費33,000円、CantikCantikは3か月ごとの活動サポート費16,500円の4回分を「入会時の支払い」に含めています。お見合い料は総額に含みません（1回あたりBrilliant Well-being 5,000円、ナトゥラーレ5,500円、CantikCantikとムスベル11,000円。ほかは無料または記載なし）。</p>
            <p>
              9件の中央値は{num(median)}円で、当サイトが料金を確認した24社のうち3項目をすべて公表している22社の中央値399,200円（範囲125,400円〜807,400円、<Link href="/knowledge/cost/" className={inner}>結婚相談所の料金</Link>）より{num(median - 399200)}円高い水準です。399,200円を下回るのは{below}件で、呉市のEdenも含まれます。
            </p>
            <h3 className={h3}>呉市内の相談所「マリッジコンサルタント Eden」</h3>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>場所</td><td className={td}>呉市天応大浜3-2-3 呉ポートピアパーク シンボルドーム1階（JR呉線 呉ポートピア駅から直結・駐車場あり）</td></tr>
                  <tr className={tr}><td className={td}>営業時間・定休日</td><td className={td}>10時〜19時・水曜日</td></tr>
                  <tr className={tr}><td className={td}>プラン</td><td className={td}>1種類のみ。入会金20,000円、初期登録料20,000円、月会費11,000円、成婚料200,000円、お見合い料0円</td></tr>
                  <tr className={tr}><td className={td}>お見合いの申込み</td><td className={td}>月20件まで。申受けは無制限</td></tr>
                  <tr className={tr}><td className={td}>成婚に至らず1年で退会した場合の支払い</td><td className={td}>172,000円（当サイト計算）</td></tr>
                  <tr className={tr}><td className={td}>面談</td><td className={td}>出張面談・オンライン面談に対応</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              公式サイトには「初期費用51,000円でスタート」との表示もあります。料金表の入会金と初期登録料の合計は40,000円で、1か月分の月会費11,000円を加えると51,000円になります（当サイト計算）。
            </p>
            <h3 className={h3}>市外の相談所を選ぶ場合の確認事項</h3>
            <p>
              東広島市のDEATTEは、呉市に隣接する黒瀬町にあります。IBJのページでは、西条駅からJRバスの呉駅行きで30分と案内されています。竹原市の花福は、JR呉線の竹原駅から徒歩5分です。広島市の一覧には、上の5件を含めて「相談所数44件」と表示されています。広島県全体の相談所は<Link href="/area/hiroshima/" className={inner}>広島の結婚相談所</Link>で紹介しています。
            </p>
            <h3 className={h3}>公式サイトとの照合</h3>
            <p>
              公式サイトで料金を確認できた6件のうち、Eden・結日和・DEATTE・花福の4件は、代表プランの額がIBJの掲載と一致しました。違いや補足があった2件は次のとおりです。
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>ムスベル</strong>：カジュアルコースの入会時の支払いは、公式サイトが181,500円（初期費用33,000円と入会金148,500円）、IBJが214,500円です。上の表では公式サイトの額を採用しました。</li>
              <li><strong>CantikCantik</strong>：プラチナコースの額は、公式サイトの税別表示に消費税10%を加えるとIBJの額と一致します。成婚料まで含めた総額は、カトレアコースの424,600円のほうが低くなりますが、同コースは1回8,800円のお見合い料がかかります。</li>
            </ul>
            <p className={src}>出典：IBJ公式サイトの<a href={`${IBJ}/kure/`} {...ext}>呉市</a>・<a href={`${IBJ}/higashihiroshima/`} {...ext}>東広島市</a>・<a href={`${IBJ}/takehara/`} {...ext}>竹原市</a>・<a href={`${IBJ}/hiroshima/`} {...ext}>広島市</a>の一覧と各相談所ページ、公式サイト（<a href="https://eden-goen.com/blocks/index/00003" {...ext}>Eden</a>・<a href="https://yuibiyori.jp/plan/" {...ext}>結日和</a>・<a href="https://deatte-marriage.com/service" {...ext}>DEATTE</a>・<a href="https://peraichi.com/landing_pages/view/punhi" {...ext}>花福</a>・<a href="https://cantikcantik-wedding.jimdofree.com/%E3%82%B3%E3%83%BC%E3%82%B9%E3%81%A8%E6%96%99%E9%87%91/" {...ext}>CantikCantik</a>・<a href="https://www.musbell.co.jp/price/" {...ext}>ムスベル</a>）（いずれも2026年12月22日確認）。金額は税込です。IBJの掲載ページには「掲載している料金情報は最新ではない可能性があります」と注記されています。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>新婚世帯が対象になる呉市の住宅補助</h2>
          <div className={body}>
            <p>
              呉市の制度は、家賃や引越費用ではなく、住宅の購入費を補助するものです。新婚世帯は「申請日において婚姻日から3年以内、または実績報告までに婚姻する予定で、夫婦ともに40歳未満の世帯」と定められており、婚姻届を出す前でも申請できる場合があります。
            </p>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>制度</th><th className={th}>対象の住宅</th><th className={th}>補助額（購入費の2分の1が上限）</th><th className={th}>受付の状況</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={TEIJU_URL} {...ext}>新婚・子育て世帯定住支援事業</a></td><td className={td}>市内の中古戸建て住宅、新耐震基準を満たす中古集合住宅</td><td className={td}>基本30万円。親世帯との近居10万円、居住誘導区域内10万円、解体建替50万円を加算（最大100万円）</td><td className={td}>キャンセルにより2件分程度の追加受付中（2026年12月14日更新）</td></tr>
                  <tr className={tr}><td className={td}><a href={IJU_URL} {...ext}>移住希望者住宅取得支援事業</a>（中古住宅）</td><td className={td}>市外から移住する方が購入する中古住宅</td><td className={td}>基本50万円。新婚世帯・子育て世帯30万円、近居10万円、居住誘導区域内10万円、島しょ部10万円、解体建替50万円を加算（最大150万円）</td><td className={td}>令和8年度の予算の範囲内（2026年4月1日更新）</td></tr>
                  <tr className={tr}><td className={td}>同（新築戸建て住宅）</td><td className={td}>居住誘導区域内の、省エネ性能の高い新築戸建て住宅</td><td className={td}>新婚世帯・子育て世帯の移住者に基本90万円。近居10万円を加算（最大100万円）</td><td className={td}>同上</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              どちらの制度も、所有権移転登記をする前の交付申請が必要です。5年以上の定住、自治会への加入（結成されている地域）、市税の滞納がないことなども条件になります。解体建替の加算を除くと、定住支援事業の補助額は最大50万円です。残りの件数は変わるため、契約の前に住宅政策課（0823-25-3394）へご確認ください。
            </p>
            <h3 className={h3}>家賃や引越費用の補助は、三原市などで実施</h3>
            <p>
              新婚世帯の家賃や引越費用も対象にする「結婚新生活支援事業」は、呉市の公式サイトでは確認できませんでした。県が公表した令和8年度の実施市町は、竹原市・三原市・江田島市・神石高原町です。公式ページで条件を確認できた2市の内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>市</th><th className={th}>上限額</th><th className={th}>主な条件・受付</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}><a href={MIHARA_SHIN_URL} {...ext}>三原市</a></td><td className={td}>夫婦とも29歳以下は60万円、ほかは30万円。市外からの移住を伴う場合は50万〜100万円</td><td className={td}>令和8年1月1日以降の婚姻、夫婦とも39歳以下、所得の合計500万円未満など。令和9年3月31日まで</td></tr>
                  <tr className={tr}><td className={td}><a href={TAKEHARA_SHIN_URL} {...ext}>竹原市</a></td><td className={td}>夫婦とも29歳以下は60万円、ほかは30万円</td><td className={td}>令和7年度で新規受付を終了。令和7年度に決定を受け、上限額に達していない世帯のみ対象</td></tr>
                </tbody>
              </table>
            </div>
            <p className={src}>出典：呉市<a href={TEIJU_URL} {...ext}>「呉市新婚・子育て世帯定住支援事業」（2026年12月14日更新）</a>・<a href={TEIJU_YOKO_PDF} {...ext}>同 補助金交付要綱（PDF）</a>・<a href={IJU_URL} {...ext}>「呉市移住希望者住宅取得支援事業」（2026年4月1日更新）</a>、<a href={KOUFUKIN_URL} {...ext}>広島県「地域少子化対策重点推進交付金」</a>、<a href={MIHARA_SHIN_URL} {...ext}>三原市「三原市結婚新生活支援事業について」</a>、<a href={TAKEHARA_SHIN_URL} {...ext}>竹原市「結婚新生活支援事業」（2026年6月29日更新）</a>（いずれも2026年12月22日確認）。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>呉市の未婚者の男女比と年代別の未婚率</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>地域（25〜39歳）</th><th className={th}>未婚の男性</th><th className={th}>未婚の女性</th><th className={th}>女性100人に対する男性</th></tr></thead>
                <tbody>
                  {ratios.map((r) => (
                    <tr key={r.area} className={tr}><td className={td}>{r.area}</td><td className={td}>{num(r.m)}人</td><td className={td}>{num(r.f)}人</td><td className={td}>約{per100(r.m, r.f)}人</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              呉市の25〜39歳の未婚者は、女性100人に対して男性が約{per100(7295, 4608)}人です。広島市の約{per100(40764, 34916)}人と比べると、男性の割合が高い地域といえます。男性は、市内だけでなく広島市の女性会員も紹介対象になる相談所や、近隣市の催しを組み合わせると、出会いの範囲を広げられます。
            </p>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>年齢</th><th className={th}>市の未婚男性</th><th className={th}>市の未婚女性</th><th className={th}>女性100人に対する男性</th><th className={th}>男性の未婚率<br />市／県／全国</th><th className={th}>女性の未婚率<br />市／県／全国</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className={tr}><td className={td}>{c.age}</td><td className={td}>{num(c.cM)}人</td><td className={td}>{num(c.cF)}人</td><td className={td}>約{per100(c.cM, c.cF)}人</td><td className={td}>{c.rM}／{c.kM}／{c.jM}</td><td className={td}>{c.rF}／{c.kF}／{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性の未婚率は25〜49歳のすべての年代で県を上回り、40代では全国も上回ります。女性は25〜39歳で全国を下回り、40代は全国とほぼ同じ水準です。
            </p>
            <h3 className={h3}>結婚していない理由は「経済的な不安」と「相手と出会わない」が上位</h3>
            <p>
              呉市が令和6年10〜11月に18〜49歳の市民2,000人を対象に行った意識調査（有効回収635票）では、結婚していない方のうち「ぜひしたい」が24.0%、「できればしたい」が26.6%でした。結婚をしていない理由は「結婚後の収入や住居など経済的な生活基盤が不安だから」が42.9%で最も多く、「理想の相手と出会わないから」が41.4%で続きます。
            </p>
            <p className={src}>出典：<a href={`${CENSUS}000032142476`} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）</a>、<a href={KOUKI_PDF} {...ext}>呉市「第5次呉市長期総合計画 後期基本計画」144〜145ページ（PDF）</a>（いずれも2026年12月22日確認）。国勢調査は2020年10月1日時点の集計で、外国籍の方を含みます。未婚率は、総数から配偶関係「不詳」を除いた人数を分母として当サイトが算出しました。結婚を希望しているかどうかは含まれません。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>海上自衛隊の基地がある呉市の特徴</h2>
          <div className={body}>
            <p>
              呉市には海上自衛隊の呉地方隊などが置かれています。市の移住情報サイト「くれと」は、およそ6,600名の海上自衛隊員が呉で勤務していると紹介しています（掲載日の記載はなく、時点は不明です）。
            </p>
            <div className="overflow-x-auto">
              <table className={table}>
                <thead><tr className={headRow}><th className={th}>自衛隊の営舎内・艦船内の居住者（2020年）</th><th className={th}>人数</th><th className={th}>総人口に占める割合</th></tr></thead>
                <tbody>
                  <tr className={tr}><td className={td}>呉市</td><td className={td}>4,519人</td><td className={td}>約{((4519 / 214592) * 100).toFixed(1)}%</td></tr>
                  <tr className={tr}><td className={td}>広島県</td><td className={td}>6,279人</td><td className={td}>約{((6279 / 2799702) * 100).toFixed(1)}%</td></tr>
                  <tr className={tr}><td className={td}>全国</td><td className={td}>92,473人</td><td className={td}>約{((92473 / 126146099) * 100).toFixed(2)}%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              呉市の4,519人は、市区町村別で横須賀市（8,644人）、佐世保市（4,578人）に次いで全国で3番目に多く、広島県全体の約{Math.round((4519 / 6279) * 100)}%を占めます（当サイト算出）。国勢調査では、艦船内に居住する隊員を、船が籍を置く地方総監部の所在地の人口として数えます。そのため、この人数には航海で市外にいる期間のある方も含まれます。
            </p>
            <h3 className={h3}>男女比への影響</h3>
            <p>
              営舎内・艦船内の居住者の年齢と配偶関係は、県の単位まで公表されています。広島県では6,279人のうち約{Math.round((5921 / 6279) * 100)}%が男性で、25〜39歳の未婚男性は1,447人でした。この1,447人が全員呉市の居住者だったと仮定し、呉市の未婚男性から除いて計算しても、女性100人に対する男性は約{per100(7295 - 1447, 4608)}人です。営舎内・艦船内の居住者は男女差を広げる要因の一つですが、それ以外の住民でも未婚の男性が女性より多いことになります。
            </p>
            <p>
              自衛隊員のお相手を考えている方は、艦船勤務で連絡や面会の間隔が空く時期があるか、転勤の可能性があるかを、交際中に確認しておくと結婚後の住まいを決めやすくなります。営舎内に居住する義務や定年の年齢など、法令上の決まりは<Link href="/knowledge/jieikan/" className={inner}>自衛隊員との婚活</Link>で説明しています。
            </p>
            <p className={src}>出典：<a href={KURETO_URL} {...ext}>呉市「くれと」（呉の特徴）</a>、総務省統計局「令和2年国勢調査 人口等基本集計」<a href={`${CENSUS}000032142482`} {...ext}>第6-2表</a>・<a href={`${CENSUS}000032142480`} {...ext}>第5表</a>（e-Stat）、<a href={CENSUS_GUIDE_PDF} {...ext}>同「調査結果の利用案内」（PDF）</a>（いずれも2026年12月22日確認）。割合・順位・男女比は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>呉市の婚姻件数の推移（2019〜2025年）</h2>
          <div className={body}>
            <div className="overflow-x-auto">
              <table className={wideTable}>
                <thead><tr className={headRow}><th className={th}>年</th><th className={th}>呉市の婚姻</th><th className={th}>呉市の離婚</th><th className={th}>東広島市の婚姻</th><th className={th}>広島市の婚姻</th><th className={th}>広島県の婚姻</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className={tr}><td className={td}>{t.year}年</td><td className={td}>{num(t.city)}件</td><td className={td}>{num(t.divorce)}件</td><td className={td}>{num(t.higashi)}件</td><td className={td}>{num(t.hiroshima)}件</td><td className={td}>{num(t.pref)}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              呉市の婚姻件数は、2019年の{num(first.city)}件から2025年の{num(last.city)}件へ約{drop(first.city, last.city)}%減りました。減少率は、広島県全体（約{drop(first.pref, last.pref)}%）、東広島市（約{drop(first.higashi, last.higashi)}%）、広島市（約{drop(first.hiroshima, last.hiroshima)}%）より大きくなっています。2025年は広島県・東広島市・広島市で前年より増えましたが、呉市は1件の減少で、6年続けて前年を下回りました。
            </p>
            <p>
              婚姻件数は届出の件数で、人口や年齢構成、転出入の影響も受けます。この統計だけで減少の理由を断定することはできません。
            </p>
            <p className={src}>出典：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（34広島県）<a href={VITAL_2025_URL} {...ext}>2025年</a>・<a href={VITAL_2019_URL} {...ext}>2019年</a>ほか各年（e-Stat、2026年12月22日確認）。減少率は当サイト算出。</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>当サイトで確認できなかった情報</h2>
          <div className={body}>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>こいのわの会員登録の料金・条件と再開時期</strong>：公式サイトがメンテナンス中で、県のページにも記載がありません。呉市内の会員数も公表されていません。</li>
              <li><strong>広島広域都市圏の出会いイベントの詳細</strong>：令和8年度の回の案内ページを、呉市・広島市のどちらの公式サイトでも閲覧できませんでした。次回の予定も確認できていません。</li>
              <li><strong>江田島市の結婚新生活支援事業の条件</strong>：県の一覧に実施の記載がありますが、2026年12月22日は市のページがエラーで表示されませんでした。</li>
              <li><strong>3件の相談所の公式サイトの料金</strong>：Brilliant Well-being、神縁むすひ、ナトゥラーレは、IBJのページに公式サイトの掲載がなく、IBJの掲載料金で集計しています。Brilliant Well-beingの活動サポート費は支払いの時期の記載がないため、1年に1回として計算しました。</li>
              <li><strong>独身証明書の手数料</strong>：結婚相談所の入会時に提出を求められる書類ですが、<a href={SHOMEI_URL} {...ext}>呉市の各種証明の料金表（2026年9月11日更新）</a>に記載を確認できませんでした。本籍が呉市にある方は、市民窓口課へご確認ください。</li>
              <li><strong>IBJ以外の連盟に加盟する相談所と独立系の相談所</strong>：件数と料金は集計していません。</li>
            </ul>
          </div>
        </section>

        <section className={section}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/higashihiroshima/" className={pill}>東広島市の婚活支援</Link>
            <Link href="/area/hiroshima/" className={pill}>広島の結婚相談所</Link>
            <Link href="/knowledge/jieikan/" className={pill}>自衛隊員との婚活</Link>
            <Link href="/knowledge/yokosuka/" className={pill}>横須賀市の婚活</Link>
            <Link href="/knowledge/sasebo/" className={pill}>佐世保市の婚活支援</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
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

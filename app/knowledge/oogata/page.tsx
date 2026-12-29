import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-04 確認）。
// ・大潟村ポルダー結婚支援センターの支援内容（婚活イベントの開催／お引き合わせ（要面談）／他団体主催婚活イベントへの参加やマッチングアプリ登録の助成 いずれも一律2,000円／第2・第4水曜日の相談（要予約））、令和8年4月で設立9年目、問合せ 0185-45-2119・平日9:00〜16:00・konkatsu@vill.ogata.lg.jp、イベント情報の掲載先（同ページ・公式Instagram・あきた結婚支援センターHP等）：大潟村「大潟村ポルダー結婚支援センター」（コンテンツ番号3014・2026年11月12日更新）
// ・《シュワっと☆シャンパンナイトinおおがた》（令和8年12月12日（土）17:00〜19:00・受付16:30〜・20〜39歳の独身男女・男性は村在住または勤務の方優先／女性は地域制限なし・参加費3,000円・男女各15名・抽選あり・ホテルサンルーラル大潟 ゲストハウス縁JOY・締切12月3日・女性は別途3,000円で素泊まり可）：同ページ
// ・「実施したイベント」一覧（令和4年9月〜令和8年9月の17件。令和8年9月は大潟村×男鹿市コラボ企画《大人の青春運動会》）：同ページ。年別の件数は当サイトが一覧から数えたもの
// ・結婚新生活応援事業（婚姻届 令和8年1月1日〜令和9年3月31日・夫婦とも39歳以下・世帯所得500万円未満・村内の住居・29歳以下60万円/39歳以下30万円・対象経費）と結婚祝金（婚姻届 令和8年4月1日〜令和9年3月31日・夫婦とも45歳未満・所得要件なし・1世帯20万円）、村税等の滞納がないこと、担当 総務企画課 企画財政班 0185-45-2111：大潟村「結婚新生活応援事業」（コンテンツ番号419・ページの更新日表示は2024年4月12日）
// ・新生活応援の詳細（奨学金返済額の控除・他の公的家賃補助との重複不可・初回限り・他自治体の同種事業の受給歴があると対象外・支払期間 令和8年4月1日〜令和9年3月31日・1,000円未満切捨て）：同ページ掲載「令和8年度結婚新生活応援事業実施要綱」（PDF）
// ・結婚祝金の詳細（婚姻後2か月以内に村へ住民登録・2年以上の居住確約・婚姻日から2か月以内に申請・1年以内転出は100%/2年以内は60%返還・1組1回）：同ページ掲載「大潟村結婚祝金交付要綱」（docx・令和8年4月1日施行）
// ・令和8年度実施計画書（総事業費900,000円・新規見込2世帯・令和6年度実績0件・令和7年度12月まで0世帯・事業開始 令和3年度）、KPI（出生数11人（令和6年）・結婚支援事業を通じた成婚数の累計7組（令和6年）→目標10組（令和11年）・婚姻件数6件（令和6年度）・婚姻率2.0（令和5年）・合計特殊出生率1.96（令和6年度））：同ページ掲載「令和8年度実施計画書」（PDF）
// ・村の出産祝い金10万円・こども園保育料無償化・給食費無償化：大潟村「結婚・子育てまるごとサポート」（コンテンツ番号6332・2026年5月27日更新）
// ・あきた結婚支援センターの入会登録料10,000円（税込・2年間有効）・月会費/成婚料なし・登録できる方：同センター「入会のご案内・初めての方へ」
// ・入会登録料助成制度（住民登録をしている市町村が負担）と、大潟村の同意書（大潟村に住所を有し、入会登録料を大潟村が負担することへの同意）：同センター「市町村との連携」・大潟村の同意書（PDF）。大潟村の助成要綱は同センターのサイトに掲載がなく、年齢・回数などの条件は確認できなかった
// ・2019〜2025年の婚姻件数・離婚件数・出生数（大潟村・秋田県）、2025年の近隣市町村：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（05秋田県）（e-Stat・各年）。減少率・合計・平均は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（大潟村・秋田県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・当サイトDBに秋田県の相談所データ（data-agencies-akita.json）はなく、大潟村内の相談所の収録は0件（2026-12-04 確認）

const VILL = "https://www.vill.ogata.akita.jp";
const POLDER_URL = `${VILL}/archive/p20230420084627`;
const SUPPORT_URL = `${VILL}/genre/education/p20260527141105`;
const SHINSEI_URL = `${VILL}/archive/contents-18`;
const DOCS = `${VILL}/uploads/public/archive_0000000419_00`;
const PLAN_URL = `${DOCS}/%EF%BC%88%E4%BB%A4%E5%92%8C%EF%BC%98%E5%B9%B4%E5%BA%A6%EF%BC%89%E5%AE%9F%E6%96%BD%E8%A8%88%E7%94%BB%E6%9B%B8.pdf`;
const YOKO_URL = `${DOCS}/R8%E7%B5%90%E5%A9%9A%E6%96%B0%E7%94%9F%E6%B4%BB%E5%BF%9C%E6%8F%B4%E4%BA%8B%E6%A5%AD%E5%AE%9F%E6%96%BD%E8%A6%81%E7%B6%B1_.pdf`;
const IWAI_URL = `${DOCS}/%E5%A4%A7%E6%BD%9F%E6%9D%91%E7%B5%90%E5%A9%9A%E7%A5%9D%E9%87%91%E4%BA%A4%E4%BB%98%E8%A6%81%E7%B6%B1.docx`;
const AKITA_ABOUT_URL = "https://www.sukoyaka-akita.com/about/";
const AKITA_MUNI_URL = "https://www.sukoyaka-akita.com/supporter/municipality/";
const OGATA_CONSENT_URL = "https://www.sukoyaka-akita.com/doc/municipality/ogata-consent-form.pdf";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503597";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981461";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（05秋田県）から転記（各年・件数）
const trend = [
  { year: 2019, ogata: 7, divorce: 6, birth: 18, akita: 3161 },
  { year: 2020, ogata: 10, divorce: 5, birth: 16, akita: 2686 },
  { year: 2021, ogata: 6, divorce: 0, birth: 12, akita: 2618 },
  { year: 2022, ogata: 9, divorce: 2, birth: 9, akita: 2447 },
  { year: 2023, ogata: 6, divorce: 2, birth: 12, akita: 2302 },
  { year: 2024, ogata: 9, divorce: 5, birth: 12, akita: 2247 },
  { year: 2025, ogata: 7, divorce: 6, birth: 13, akita: 2240 },
];

// 同 2025年 近隣の市町村（件数）
const neighbors = [
  { area: "潟上市", marriage: 68, divorce: 53 },
  { area: "男鹿市", marriage: 39, divorce: 17 },
  { area: "八郎潟町", marriage: 9, divorce: 8 },
  { area: "井川町", marriage: 9, divorce: 3 },
  { area: "五城目町", marriage: 7, divorce: 5 },
  { area: "大潟村", marriage: 7, divorce: 6 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出。nは大潟村の各年齢の人数（男/女）
const census = [
  { age: "25〜29歳", n: "69人/39人", oM: "73.9%", oF: "51.3%", aM: "73.9%", aF: "60.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", n: "52人/38人", oM: "71.2%", oF: "28.9%", aM: "52.8%", aF: "36.8%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", n: "58人/58人", oM: "22.4%", oF: "13.8%", aM: "39.9%", aF: "25.5%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", n: "80人/84人", oM: "19.2%", oF: "4.8%", aM: "32.9%", aF: "19.6%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", n: "113人/106人", oM: "15.0%", oF: "14.2%", aM: "28.8%", aF: "17.0%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 大潟村の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [51, 37, 13];
const unmarriedFemale = [20, 11, 8];

// 大潟村ポルダー結婚支援センターのページ「実施したイベント」に掲載された件数（当サイトが年別に集計）
const eventCounts = [
  { year: "2022年（令和4年）9〜12月", count: 4, examples: "ゆかたで楽しむ小さな縁日、モノづくり婚活（寄せ植え・クリスマスリース）、喫茶オオガタ" },
  { year: "2023年（令和5年）", count: 3, examples: "恋する日本酒交流会、夕涼みの庭園BBQ、恋活♪Sweets Party" },
  { year: "2024年（令和6年）", count: 5, examples: "第2弾！恋する日本酒交流会、友活BBQ（異業種交流）、平日おとな様ランチ会、夜Cafe、シュワッと☆婚活ナイト" },
  { year: "2025年（令和7年）", count: 3, examples: "第3弾！恋する日本酒交流会、おとなのための小さな縁日、オオガタタキビナイト" },
  { year: "2026年（令和8年）1〜9月", count: 2, examples: "はじめましてのチョコタルト会、大潟村×男鹿市コラボ企画《大人の青春運動会》" },
];

export const metadata: Metadata = {
  title: "大潟村の婚活｜村の結婚支援センターのイベント・結婚祝金20万円・新生活最大60万円",
  description:
    "大潟村は村のポルダー結婚支援センターで婚活イベントとお引き合わせを行い、他団体のイベントやマッチングアプリの登録に一律2,000円を助成しています。結婚祝金20万円、新生活補助最大60万円、婚姻件数と未婚率を村の公式情報と統計で整理しています。",
  alternates: { canonical: "/knowledge/oogata/" },
};

const faqs = [
  {
    q: "大潟村に公的な結婚相談の窓口はありますか？",
    a: "あります。村は「大潟村ポルダー結婚支援センター」を設けており、婚活イベントの開催、結婚を希望する方のお引き合わせ（要面談）、第2・第4水曜日の相談（要予約）を行っています。問い合わせは平日9:00〜16:00、電話0185-45-2119です。センターは令和8年4月で設立9年目と案内されています（2026年12月4日確認）。",
  },
  {
    q: "大潟村の婚活イベントには村外の女性も参加できますか？",
    a: "2026年12月12日の「シュワっと☆シャンパンナイトinおおがた」（終了）の募集では、対象を20〜39歳の独身男女とし、男性は大潟村在住または勤務の方を優先、女性は地域による制限なしとしています。宿泊を希望する女性は別途3,000円で素泊まりができると案内されています。条件は回ごとに異なる可能性があるため、各回の募集内容をご確認ください。",
  },
  {
    q: "マッチングアプリや他の婚活イベントの費用に補助はありますか？",
    a: "ポルダー結婚支援センターは、他団体が主催する婚活イベントへの参加と、マッチングアプリの登録に対して、いずれも一律2,000円を助成すると案内しています。対象者の条件や申請方法はページに記載がなく、当サイトでは確認できませんでした。希望する方はセンターへ連絡するか、直接来所するよう案内されています。",
  },
  {
    q: "大潟村で結婚するともらえるお金はいくらですか？",
    a: "婚姻日に夫婦ともに45歳未満の場合、結婚祝金として1世帯20万円が交付されます（令和8年4月1日〜令和9年3月31日の婚姻届が対象・所得要件なし）。このほか、夫婦ともに39歳以下で世帯所得500万円未満などの要件を満たすと、結婚新生活応援事業として住居費・引越費用を最大60万円（夫婦ともに29歳以下の場合）または30万円補助します。結婚祝金は婚姻日から2か月以内の申請と、2年以上の居住の確約が必要です。",
  },
  {
    q: "大潟村の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、大潟村の婚姻件数は2025年が7件で、2019〜2025年は年6〜10件で推移しています。同じ期間に秋田県全体は3,161件から2,240件へ約29.1%減っていますが、大潟村は件数が少ないため増減の傾向は読み取りにくく、目安としてご覧ください。",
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
  headline: "大潟村の婚活：村のポルダー結婚支援センターのイベントとお引き合わせ、結婚祝金と結婚新生活応援事業、婚姻件数と未婚率、民間の結婚相談所との比較",
  description:
    "大潟村ポルダー結婚支援センターの支援内容とイベント、他団体イベントやマッチングアプリ登録の2,000円助成、結婚祝金20万円と結婚新生活応援事業、あきた結婚支援センターの登録料負担、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-04",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/oogata/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "大潟村の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/oogata/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeOogata() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const akitaDrop = (((first.akita - last.akita) / first.akita) * 100).toFixed(1);
  const sumOgata = trend.reduce((s, t) => s + t.ogata, 0);
  const avgOgata = (sumOgata / trend.length).toFixed(1);
  const minOgata = Math.min(...trend.map((t) => t.ogata));
  const maxOgata = Math.max(...trend.map((t) => t.ogata));
  const sumEvents = eventCounts.reduce((s, e) => s + e.count, 0);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(2);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "大潟村の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          大潟村の婚活：村のポルダー結婚支援センターのイベントとお引き合わせ、結婚祝金と結婚新生活応援事業、婚姻件数と未婚率、民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月29日（終了した催しの表記を更新）。前回更新: 2026年12月4日（大潟村の各ページ・実施計画書・要綱は、同日に大潟村公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から転記・算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />大潟村は村の結婚支援センターでイベントとお引き合わせを行い、結婚時に祝金20万円を交付しています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>村の<strong>「大潟村ポルダー結婚支援センター」</strong>が、婚活イベントの開催、<strong>お引き合わせ（要面談）</strong>、第2・第4水曜日の相談（要予約）を行っています。2022年9月から2026年9月までに実施したイベントとして<strong>{sumEvents}件</strong>が掲載されています（当サイト集計）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>他団体主催の婚活イベントへの参加や<strong>マッチングアプリの登録に一律2,000円</strong>の助成があります。県の<Link href="/knowledge/akita/" className="underline">あきた結婚支援センター</Link>の入会登録料（10,000円・2年間）は、大潟村に住所がある方は村が負担する仕組みです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚時は、夫婦ともに45歳未満なら<strong>結婚祝金20万円</strong>（所得要件なし）、夫婦ともに39歳以下で世帯所得500万円未満なら<strong>住居費・引越費用を最大60万円</strong>補助します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>大潟村の婚姻件数は2025年が<strong>{last.ogata}件</strong>で、2019〜2025年は年{minOgata}〜{maxOgata}件です。村の実施計画書では、結婚支援事業を通じた成婚数は<strong>令和6年までの累計で7組</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトのデータベースに大潟村内の結婚相談所の収録はありません。民間の相談所を使う場合は来店型かオンライン型の比較が中心になり、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">大潟村の結婚支援の一覧</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              大潟村は、結婚・妊娠・出産・子育ての各段階で支援を行っていると案内しており、結婚時の支援として「結婚新生活応援事業」と「出会いの創出」を挙げています。当サイトが2026年12月4日に村の公式サイトで確認した結婚関連の事業は、次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>事業</th><th className={th}>内容</th><th className={th}>担当</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>大潟村ポルダー結婚支援センター</td><td className={td}>季節に合わせた婚活イベント、少人数や1対1のお引き合わせ（要面談）、第2・第4水曜日の相談（要予約）</td><td className={td}>同センター（平日9:00〜16:00・電話 0185-45-2119）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>他団体イベント・アプリの助成</td><td className={td}>他団体主催の婚活イベントへの参加、マッチングアプリの登録に、いずれも一律2,000円を助成</td><td className={td}>同センター</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>あきた結婚支援センターの登録料負担</td><td className={td}>大潟村に住所がある方の入会登録料（10,000円・2年間有効）を村が負担（同意書の提出が必要）</td><td className={td}>あきた結婚支援センター・大潟村</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚祝金</td><td className={td}>婚姻日に夫婦ともに45歳未満の世帯に1組20万円</td><td className={td}>総務企画課 企画財政班（電話 0185-45-2111）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚新生活応援事業</td><td className={td}>新婚世帯の住宅取得費・賃料・引越費用などを最大60万円補助</td><td className={td}>総務企画課 企画財政班</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SUPPORT_URL} {...ext}>大潟村「結婚・子育てまるごとサポート」（2026年5月27日更新）</a>・<a href={POLDER_URL} {...ext}>「大潟村ポルダー結婚支援センター」（2026年11月12日更新）</a>・<a href={SHINSEI_URL} {...ext}>「結婚新生活応援事業」</a>・<a href={AKITA_MUNI_URL} {...ext}>あきた結婚支援センター「市町村との連携」</a>・<a href={OGATA_CONSENT_URL} {...ext}>大潟村の同意書（PDF）</a>（いずれも2026年12月4日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">大潟村ポルダー結婚支援センターのイベントとお引き合わせ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              大潟村ポルダー結婚支援センターは、結婚を希望する方への支援を行う村の機関です（「ポルダー」はオランダ語で干拓地の意味と説明されています）。複数人で交流する婚活イベントと、少人数や1対1でじっくり話すお引き合わせの両方を用意していると案内しています。イベント情報は、同センターのページのほか、公式Instagramやあきた結婚支援センターのサイトなどに掲載されます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>シュワっと☆シャンパンナイトinおおがた（募集内容）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2026年（令和8年）12月12日（土）17:00〜19:00（受付16:30〜16:55）・終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象</td><td className={td}>20〜39歳の独身男女。男性は大潟村在住または勤務の方を優先、女性は地域による制限なし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費・定員</td><td className={td}>3,000円。男女各15名（応募者多数の場合は抽選）。宿泊を希望する女性は別途3,000円で素泊まり可</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>ホテルサンルーラル大潟 ゲストハウス縁JOY</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込締切</td><td className={td}>2026年12月3日（木）。2026年12月4日時点で締め切られています</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              同センターのページには、これまでに実施したイベントが年別に掲載されています。当サイトが件数を数えた結果は次のとおりです。掲載は2022年9月以降の分で、センター設立当初からの全件ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>期間</th><th className={th}>件数</th><th className={th}>主なイベント名</th></tr></thead>
                <tbody>
                  {eventCounts.map((e) => (
                    <tr key={e.year} className="border-t border-[#E5DCCF] align-top"><td className={td}>{e.year}</td><td className={td}>{e.count}件</td><td className={td}>{e.examples}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年3〜5件程度のペースで、日本酒の交流会、BBQ、縁日、お菓子づくりなど体験型の企画が続いています。2026年9月には男鹿市とのコラボ企画も行われました。村の令和8年度の実施計画書では、結婚支援事業を通じた成婚数の累計を令和6年時点で7組、令和11年の目標を10組としています。お引き合わせを希望する場合は面談が必要で、相談は第2・第4水曜日に予約制で受け付けています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={POLDER_URL} {...ext}>大潟村「大潟村ポルダー結婚支援センター」（2026年11月12日更新）</a>・<a href={PLAN_URL} {...ext}>大潟村「令和8年度実施計画書」（PDF）</a>（いずれも2026年12月4日確認）。年別の件数は当サイトが同ページの一覧から数えたものです。各イベントの参加人数やカップル成立数は、掲載資料からは確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">マッチングアプリ等の2,000円助成と、あきた結婚支援センターの登録料</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              ポルダー結婚支援センターは、他団体が主催する婚活イベントへの参加と、マッチングアプリの登録に対して、いずれも一律2,000円を助成すると案内しています。希望する方は連絡するか、直接センターへ来所するよう案内されています。対象者の条件（年齢・住所など）や必要書類は同ページに記載がなく、当サイトでは確認できませんでした。利用前にセンターへ確認することをおすすめします。
            </p>
            <p>
              秋田県の公的な結婚支援として、県と全市町村などが設立した「あきた結婚支援センター（あきまっち）」もあります。入会登録料は10,000円（税込・2年間有効）で、月会費・成婚料はかかりません。登録料は住民登録をしている市町村が負担する制度があり、同センターのサイトには大潟村の同意書（大潟村に住所を有し、入会登録料を大潟村が負担することへの同意）が掲載されています。ただし、大潟村の助成要綱は同センターのサイトに掲載がなく、年齢や回数の条件は当サイトでは確認できませんでした。センターの入会条件・活動の流れ・AI紹介の上限などは<Link href="/knowledge/akita/" className="text-[#A08447] underline">あきた結婚支援センターの料金と入会条件</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={POLDER_URL} {...ext}>大潟村「大潟村ポルダー結婚支援センター」</a>・<a href={AKITA_ABOUT_URL} {...ext}>あきた結婚支援センター「入会のご案内・初めての方へ」</a>・<a href={AKITA_MUNI_URL} {...ext}>同「市町村との連携」</a>・<a href={OGATA_CONSENT_URL} {...ext}>大潟村の同意書（PDF）</a>（いずれも2026年12月4日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚祝金（20万円）と結婚新生活応援事業（最大60万円）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>結婚祝金</th><th className={th}>結婚新生活応援事業（令和8年度）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>金額</td><td className={td}>1組20万円</td><td className={td}>夫婦ともに婚姻日に29歳以下：最大60万円／39歳以下：最大30万円（1,000円未満切捨て）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象の婚姻届</td><td className={td}>令和8年4月1日〜令和9年3月31日に受理</td><td className={td}>令和8年1月1日〜令和9年3月31日に受理</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>年齢・所得</td><td className={td}>夫婦ともに45歳未満。所得要件なし</td><td className={td}>夫婦ともに39歳以下。夫婦の合計所得500万円未満（貸与型奨学金の年間返済額は控除可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>村に居住、または婚姻届後2か月以内に村へ住民登録し、2年以上の居住を確約／村税・国保税・水道料金などの滞納がない／過去に受給していない</td><td className={td}>村内の住居に夫婦の双方または一方が住民登録／他の公的な家賃補助を受けていない／過去に受給していない（他自治体の同種事業を含む）／村税の滞納がない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費・申請</td><td className={td}>婚姻した日から2か月以内に申請書と居住確約書を提出</td><td className={td}>令和8年4月1日〜令和9年3月31日に支払った住宅取得費、賃料・敷金・礼金・共益費・仲介手数料（住宅手当分を除く）、引越業者への支払い</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>返還</td><td className={td}>支給後1年以内の転出は100%、2年以内は60%を返還</td><td className={td}>不正な手段による受給の場合など</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              結婚祝金は所得要件がなく、45歳未満まで対象となる点が特徴です。一方、結婚新生活応援事業は国の基準に沿った制度で、村の令和8年度の実施計画書では、申請見込みを新規2世帯、総事業費を900,000円としています。同計画書によると、令和6年度の実績は0件、令和7年度も12月までの実績は0世帯でした。要件に当てはまる場合は、祝金と合わせて早めに総務企画課 企画財政班へ確認するのが目安です。
            </p>
            <p>
              結婚後の支援として、村は出産祝い金10万円（国の交付金とは別）、こども園保育料の全額助成、こども園と小中学校の給食費の全額助成なども案内しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINSEI_URL} {...ext}>大潟村「結婚新生活応援事業」</a>・<a href={YOKO_URL} {...ext}>同ページ掲載「令和8年度結婚新生活応援事業実施要綱」（PDF）</a>・<a href={IWAI_URL} {...ext}>「大潟村結婚祝金交付要綱」（docx）</a>・<a href={PLAN_URL} {...ext}>「令和8年度実施計画書」（PDF）</a>・<a href={SUPPORT_URL} {...ext}>「結婚・子育てまるごとサポート」（2026年5月27日更新）</a>（いずれも2026年12月4日確認）。結婚新生活応援事業のページの更新日表示は2024年4月12日ですが、掲載内容は令和8年度のものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">大潟村の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）の市区町村別の表から、大潟村の婚姻件数・離婚件数・出生数と、秋田県の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>大潟村 婚姻件数</th><th className={th}>大潟村 離婚件数</th><th className={th}>大潟村 出生数</th><th className={th}>秋田県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.ogata}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth}人</td><td className={td}>{t.akita.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              大潟村の婚姻件数は2019〜2025年の7年間で合計{sumOgata}件、年平均約{avgOgata}件です（当サイト算出）。同じ期間に秋田県全体は{first.akita.toLocaleString("ja-JP")}件から{last.akita.toLocaleString("ja-JP")}件へ約{akitaDrop}%減りましたが、大潟村は年{minOgata}〜{maxOgata}件の範囲で推移しており、件数が少ないため増減の傾向は読み取りにくい状況です。なお、村の実施計画書には婚姻件数6件（令和6年度）、出生数11人（令和6年）と記載されており、暦年で集計した人口動態統計の値（2024年 婚姻9件・出生12人）とは集計期間や方法が異なります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>近隣の市町村（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {neighbors.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage}件</td><td className={td}>{v.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（05秋田県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月4日確認）。合計・平均・減少率は当サイトが算出したものです。2021年の離婚件数は統計表で「-」（該当なし）です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">大潟村の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>大潟村の人数（男/女）</th><th className={th}>大潟村 男性</th><th className={th}>大潟村 女性</th><th className={th}>秋田県 男性</th><th className={th}>秋田県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.n}</td><td className={td}>{c.oM}</td><td className={td}>{c.oF}</td><td className={td}>{c.aM}</td><td className={td}>{c.aF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。大潟村は各年齢の人数が数十人から100人程度と少ないため、数人の違いで率が大きく動きます。そのうえで、30〜34歳の男性は71.2%（52人中37人）と、秋田県（52.8%）・全国（47.4%）を大きく上回ります。一方、35歳以上は男女ともに県・全国より低い水準です。
            </p>
            <p>
              大潟村の25〜39歳の未婚者は男性{sumM}人に対して女性{sumF}人で、男性が女性の約{ratio}倍です（当サイト算出）。村内だけでお相手を探すと選択肢が限られやすいため、村のイベントやお引き合わせに加えて、あきた結婚支援センター（県内の会員から紹介）や、オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月4日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>大潟村ポルダー結婚支援センターのイベント</td><td className={td}>1回3,000円（2026年12月12日の回）</td><td className={td}>イベントでの交流（男女各15名）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>同センターのお引き合わせ・相談</td><td className={td}>費用の記載なし（当サイトでは確認できませんでした）</td><td className={td}>面談のうえ、少人数や1対1で引き合わせ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>あきた結婚支援センター</td><td className={td}>入会登録料10,000円/2年。大潟村に住所がある方は村が負担</td><td className={td}>AI紹介と会員検索（県内の会員）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              大潟村の住民は、村のセンターのイベントとお引き合わせ、県のセンターの登録料負担、マッチングアプリ等の2,000円助成を組み合わせることで、費用を抑えて活動を始められます。一方、村のイベントは年3〜5件程度で、対象年齢も回ごとに区切られています。対象年齢から外れる方や、県外を含めて広くお相手を探したい方、交際中の助言を継続して受けたい方は、民間の結婚相談所と比較して検討するのが目安です。当サイトの相談所データベースには、2026年12月4日時点で大潟村内の結婚相談所の収録はありません。来店せずに活動できる相談所は<Link href="/compare/online/" className="text-[#A08447] underline">オンライン型の結婚相談所</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、上記の各出典で2026年12月4日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/akita/" className={pill}>あきた結婚支援センターの料金と入会条件</Link>
            <Link href="/knowledge/shimanto/" className={pill}>四万十市の婚活支援</Link>
            <Link href="/knowledge/ube/" className={pill}>宇部市の婚活支援</Link>
            <Link href="/knowledge/akihabara/" className={pill}>秋葉原の婚活</Link>
            <Link href="/knowledge/kitasenju/" className={pill}>北千住の婚活</Link>
            <Link href="/knowledge/20s/" className={pill}>20代の婚活</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
            <Link href="/compare/online/" className={pill}>オンライン型の結婚相談所</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

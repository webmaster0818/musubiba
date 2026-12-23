import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-09 確認）。
// ・ひろさき広域出愛サポートセンター（弘前圏域8市町村の連携・会員制のお見合い事業・登録無料・資格 18歳以上60歳未満の独身者（高校生を除く）・登録に必要な書類（申込書・プロフィールカード・同意書兼誓約書・写真2枚・身分証の写し）・3日前19時までに電話/メールで予約して来所・代理登録不可・会員338名（男性232名・女性106名、令和8年11月末時点）・令和8年11月の新規登録 男性4名/女性0名・お見合い実施1,057件/連絡先交換557件（累計）・交際継続中9件・成婚44件（平成26年10月〜平成29年3月の前身センターの実績を含む）・出愛サポーター48名/団体サポーター2団体/協賛団体23団体・所在地 駅前町9番地20 ヒロロ3階・営業 火〜土 10時〜19時・電話0172-35-1123・令和8年度の休日（夜間）登録会の日程表（画像））：弘前市「ひろさき広域出愛サポートセンター」 https://www.city.hirosaki.aomori.jp/jouhou/seido/hirosaki-deai.html （同ページの日程表画像 https://www.city.hirosaki.aomori.jp/jouhou/seido/images/r8kyujitsutourokukai.png ）
// ・センター運営事業（担当 企画部企画課・平成29年度開始・総事業費7,281,000円・出愛コーディネーターが仲介・お見合い冒頭に出愛サポーターが同席・サポーターは知人の非会員を会員に引き合わせ可・利用料 登録料/年会費無料（お見合い時にサポーターへ500円）・利用期間2年（更新可）・課題「男性会員に対し女性会員の割合が少ない」・KPI 新規会員登録者数100人（R7年度見込み100）・引き合わせ成立件数91件（R7年度見込み）→93件（R8目標）・カップル成立38件（R7年度）→50件・成婚件数3件（R7年12月末現在）→7件・弘前市の婚姻件数481件/婚姻率3.0（R5年）・婚姻率目標4.0（R8年））：弘前市「地域少子化対策重点推進交付金 実施計画書（出愛サポートセンター運営事業）」 https://www.city.hirosaki.aomori.jp/jouhou/seido/files/r8kouhukin1.pdf
// ・婚活支援事業（弘前広域婚活支援事業実行委員会・総事業費767,000円・体験型イベント年2回（男女各10〜20人×2回）・魅力アップセミナー年2回・対象おおむね18〜59歳・R7年度 参加者50人/募集定員に対する参加者の割合54.3%/カップリング5件・課題「女性の集客及びカップリング」）：同「実施計画書（婚活支援事業）」 https://www.city.hirosaki.aomori.jp/jouhou/seido/files/r8kouhukin2.pdf
// ・婚活イベント「クラフトビールで繋がる2026」（令和8年12月5日・30代〜40代・男性5,000円/女性4,000円・男女各15名程度・締切11月22日）：弘前市 https://www.city.hirosaki.aomori.jp/oshirase/jouhou/konkatsu_20261010event.html
// ・女性限定プロフィールカード相談会（令和8年12月13日・各回5名・無料・締切12月6日）：弘前市 https://www.city.hirosaki.aomori.jp/oshirase/jouhou/30_01_kyuuzitushucchoutourokukai.html
// ・独身証明書 300円・弘前市に本籍のある方のみ申請可：弘前市「証明書の交付」 https://www.city.hirosaki.aomori.jp/kurashi/todoke/shoumei.html
// ・AI（あい）であうの登録料（青森県内（弘前市を除く）10,000円・弘前市12,000円・県外12,000円、令和6年5月1日〜、登録月の2年後の同月末まで有効）：青森県 https://www.pref.aomori.lg.jp/soshiki/kodomo/kodomo/r4_aideau.html （更新日付 2026年5月15日）
// ・AI（あい）であうの利用登録者800人（男性537人・女性263人）・成婚退会165人（利用登録者同士64組128人・外部成婚37人）（令和8年12月1日現在）・弘前市/県外12,000円：あおもり出会いサポートセンター トップ https://adsc.jp/
// ・登録料補助の市町村一覧（弘前市の掲載なし、平川市は2分の1・上限5,000円・振込前のオンライン申請）：同 https://adsc.jp/aideau_hojo_2025/
// ・中南地域のイベント（12月26日 ハレの日工房・1月31日 アルハート2件）：同 https://adsc.jp/events/?area=chunan と各ページ https://adsc.jp/2026/12/02/43095/ ・ https://adsc.jp/2026/12/03/43112/ ・ https://adsc.jp/2026/12/03/43105/
// ・県の交付金事業一覧（弘前市の事業は出愛サポートセンター運営事業・広域婚活支援事業の2つ、結婚・妊娠・共育ての相談機会提供・支援プログラムの要件、実施市町村に弘前市の掲載なし・圏域では平川市・藤崎町・大鰐町・板柳町が掲載）：青森県 https://www.pref.aomori.lg.jp/soshiki/kodomo/kodomo/chiikisyoushika_taisaku.html （更新日付 2026年6月18日）
// ・2019〜2025年の婚姻件数・離婚件数・出生数（弘前市・青森県）、2019年/2025年の婚姻件数と2025年の離婚件数（青森市・八戸市・黒石市・平川市）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（02青森県）（e-Stat・各年CSV）
//   2019 stat_infid=000031981458 / 2020 000032118481 / 2021 000032235722 / 2022 000040101475 / 2023 000040207068 / 2024 000040320330 / 2025 000040503594。減少率・割合は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（弘前市・青森県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（statInfId=000032142476）。未婚率（配偶関係不詳を除いて算出）と合計・倍率は当サイト算出
// ・当サイトの相談所データベースは青森県を未収録（lib/agencies.ts の DB_PREFS に青森県なし・data-agencies-aomori.json なし）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・弘前市独自の結婚新生活支援（家賃・引越費用の補助）、民間結婚相談所の利用助成、2つのセンターの併用可否：2026-12-09 時点で確認できず（本文に記載）

const CITY = "https://www.city.hirosaki.aomori.jp";
const DEAI_URL = `${CITY}/jouhou/seido/hirosaki-deai.html`;
const PLAN1_PDF = `${CITY}/jouhou/seido/files/r8kouhukin1.pdf`;
const PLAN2_PDF = `${CITY}/jouhou/seido/files/r8kouhukin2.pdf`;
const EVENT_1205_URL = `${CITY}/oshirase/jouhou/konkatsu_20261010event.html`;
const PROFILE_1213_URL = `${CITY}/oshirase/jouhou/30_01_kyuuzitushucchoutourokukai.html`;
const SHOUMEI_URL = `${CITY}/kurashi/todoke/shoumei.html`;
const PREF_AIDEAU_URL = "https://www.pref.aomori.lg.jp/soshiki/kodomo/kodomo/r4_aideau.html";
const PREF_KOUFUKIN_URL = "https://www.pref.aomori.lg.jp/soshiki/kodomo/kodomo/chiikisyoushika_taisaku.html";
const ADSC_TOP_URL = "https://adsc.jp/";
const ADSC_HOJO_URL = "https://adsc.jp/aideau_hojo_2025/";
const ADSC_CHUNAN_URL = "https://adsc.jp/events/?area=chunan";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503594";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981458";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（02青森県）から転記（各年・件数）
const trend = [
  { year: 2019, kon: 657, divorce: 276, birth: 999, pref: 4601 },
  { year: 2020, kon: 546, divorce: 262, birth: 1041, pref: 4032 },
  { year: 2021, kon: 541, divorce: 253, birth: 937, pref: 3736 },
  { year: 2022, kon: 483, divorce: 234, birth: 857, pref: 3656 },
  { year: 2023, kon: 481, divorce: 226, birth: 826, pref: 3326 },
  { year: 2024, kon: 454, divorce: 248, birth: 719, pref: 3313 },
  { year: 2025, kon: 455, divorce: 200, birth: 650, pref: 3135 },
];

// 同 2019年・2025年（弘前市・弘前圏域の黒石市・平川市・県内の他の2市・青森県）
const area = [
  { area: "弘前市", m2019: 657, m2025: 455, divorce: 200 },
  { area: "黒石市", m2019: 96, m2025: 81, divorce: 48 },
  { area: "平川市", m2019: 95, m2025: 57, divorce: 46 },
  { area: "青森市", m2019: 1044, m2025: 738, divorce: 349 },
  { area: "八戸市", m2019: 935, m2025: 651, divorce: 356 },
  { area: "青森県", m2019: 4601, m2025: 3135, divorce: 1669 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", hM: "70.7%", hF: "60.5%", pM: "72.7%", pF: "59.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", hM: "51.3%", hF: "38.4%", pM: "52.3%", pF: "36.9%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", hM: "39.2%", hF: "28.9%", pM: "40.2%", pF: "26.5%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", hM: "31.5%", hF: "24.3%", pM: "33.2%", pF: "21.5%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", hM: "28.7%", hF: "21.3%", pM: "30.2%", pF: "19.0%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 弘前市の未婚者数（25〜29歳・30〜34歳・35〜39歳・40〜44歳・45〜49歳）
const unmarriedMale = [2247, 1897, 1678, 1513, 1518];
const unmarriedFemale = [1973, 1417, 1278, 1264, 1250];

// 弘前市「ひろさき広域出愛サポートセンター」令和8年度スケジュール（予定）のうち、2026年12月9日以降の回
const registerDays = [
  { date: "2027年1月24日（日）", time: "12:00〜16:00", kind: "休日登録会" },
  { date: "2027年2月28日（日）", time: "12:00〜16:00", kind: "休日登録会" },
  { date: "2027年3月28日（日）", time: "12:00〜16:00", kind: "休日登録会" },
];

// あおもり出会いサポートセンター イベント一覧（中南地域）に掲載の、2026年12月9日以降に弘前市で開かれる催し
const chunanEvents = [
  {
    url: "https://adsc.jp/2026/12/02/43095/",
    date: "2026年12月26日（土）14:00〜",
    name: "AIであう会員様限定・婚活女子のおしゃべり会",
    org: "ハレの日工房（結婚相談所・運営 イマジン株式会社）",
    detail: "会場：弘前プラザホテル。AI（あい）であうの女性会員が対象。定員5名（完全予約制）。参加費無料",
  },
  {
    url: "https://adsc.jp/2026/12/03/43112/",
    date: "2027年1月31日（日）13:30／15:00",
    name: "【弘前】45歳からの婚活・再婚・パートナー探し 無料個別相談会",
    org: "アルハート",
    detail: "会場：アートホテル弘前シティ。45歳以上の独身男女（初婚・再婚は問わない）。各回1名。相談無料（飲食代は自己負担）",
  },
  {
    url: "https://adsc.jp/2026/12/03/43105/",
    date: "2027年1月31日（日）10:10〜",
    name: "【弘前】婚活再チャレンジ無料相談会",
    org: "アルハート",
    detail: "会場：アートホテル弘前シティ。結婚相談所や婚活サービスで活動したものの良縁につながらなかった方。定員1名（応募多数の場合は抽選）。相談無料（飲食代は自己負担）",
  },
];

export const metadata: Metadata = {
  title: "弘前市の婚活｜圏域の出愛サポートセンターは登録無料・会員338名、2025年の婚姻455件",
  description:
    "弘前市の婚活支援を公式情報で整理しています。弘前圏域8市町村の「ひろさき広域出愛サポートセンター」（登録無料・会員338名）の仕組みと実績、休日登録会の日程、県の「AI（あい）であう」の弘前市民の登録料12,000円、婚姻件数の推移と未婚率をまとめています。",
  alternates: { canonical: "/knowledge/hirosaki/" },
};

const faqs = [
  {
    q: "弘前市に公的な結婚相談所はありますか？",
    a: "弘前市・黒石市・平川市・藤崎町・板柳町・大鰐町・田舎館村・西目屋村の弘前圏域8市町村が連携して、「ひろさき広域出愛サポートセンター」（弘前市駅前町9番地20 ヒロロ3階「ヒロロスクエア」内）を運営しています。会員制のお見合い事業で、登録料・年会費は無料です。弘前市の実施計画書では、お見合いの際にサポーターへ500円を支払うとされています。このほか、青森県の「あおもり出会いサポートセンター」（青森市）のAIマッチング「AI（あい）であう」も利用できます。",
  },
  {
    q: "ひろさき広域出愛サポートセンターにはどのように登録しますか？",
    a: "希望日の3日前（祝休日・年末年始にあたる場合はその前の平日）の午後7時までに電話（0172-35-1123）またはメールで予約し、センターへ来所して登録します。必要な書類は、会員登録申込書・プロフィールカード・同意書兼誓約書・写真2枚・身分証明書の写しです。代理登録はできません。このほか、予約不要で当日登録できる休日登録会があり、2026年12月9日時点の予定では2027年1月24日・2月28日・3月28日（いずれも日曜日・12時〜16時）に開かれます。",
  },
  {
    q: "弘前市に住んでいる場合、AI（あい）であうの登録料はいくらですか？",
    a: "青森県の案内（2026年5月15日更新）では、弘前市にお住まいの方の利用登録料は12,000円（税込）で、県内の他の市町村の10,000円より2,000円高く、県外の方と同じ金額です。登録月の2年後の同月末まで有効で、月額費用・お見合い料・成婚料はかかりません。あおもり出会いサポートセンターの登録料補助の一覧に弘前市は掲載されておらず、市の補助は2026年12月9日時点で確認できませんでした。",
  },
  {
    q: "弘前市に新婚世帯向けの補助金はありますか？",
    a: "青森県の「結婚・妊娠・共育ての相談機会提供・支援プログラム」（新居の家賃・引越費用などの補助）の実施市町村一覧（2026年6月18日更新）に、弘前市は掲載されていません。弘前圏域では平川市・藤崎町・大鰐町・板柳町が掲載されています。弘前市独自の新婚世帯向けの補助は、2026年12月9日時点で市の公式サイトでは確認できませんでした。",
  },
  {
    q: "弘前市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、弘前市の婚姻件数は2019年の657件から2025年は455件となり、6年間で約30.7%減少しました（当サイト算出）。青森県全体の減少率（約31.9%）とほぼ同じです。2023年以降は481件、454件、455件とほぼ横ばいです。",
  },
  {
    q: "弘前市の未婚率は全国と比べて高いですか？",
    a: "令和2年国勢調査から当サイトが配偶関係「不詳」を除いて算出すると、弘前市の女性の未婚率は30〜49歳の各年代で全国を3.2〜5.3ポイント上回り、青森県全体も上回っています。男性は30〜49歳で全国より高い一方、25〜49歳のすべての年代で青森県全体よりは低くなっています。25〜49歳の未婚者は男性8,853人・女性7,182人で、未婚女性100人に対して未婚男性は約123人です。",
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
  headline: "弘前市で婚活をする方へ：ひろさき広域出愛サポートセンターの仕組みと実績、休日登録会、AI（あい）であうの弘前市民の登録料、婚姻件数と未婚率",
  description:
    "弘前圏域8市町村が連携するひろさき広域出愛サポートセンターの登録方法・会員数・お見合いの実績と市の実施計画書の数値、休日登録会の日程、青森県のAI（あい）であうの弘前市民の登録料、新婚世帯向けの補助の状況、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/hirosaki/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "弘前市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/hirosaki/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeHirosaki() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const cityDrop = pct(first.kon, last.kon);
  const prefDrop = pct(first.pref, last.pref);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const per100 = ((sumM / sumF) * 100).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "弘前市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          弘前市で婚活をする方へ：ひろさき広域出愛サポートセンターの仕組みと実績、休日登録会、AI（あい）であうの弘前市民の登録料、婚姻件数と未婚率
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月9日（ひろさき広域出愛サポートセンターのページ・実施計画書・証明書の交付のページは弘前市公式サイト、AI（あい）であうの料金・登録者数・イベントは青森県とあおもり出会いサポートセンターの公式サイトで同日に確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />弘前市の公的な婚活支援は、登録無料の「ひろさき広域出愛サポートセンター」が中心です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>弘前圏域8市町村が連携する<strong>「ひろさき広域出愛サポートセンター」（ヒロロ3階）は登録料・年会費無料</strong>で、会員は<strong>338名（男性232名・女性106名、令和8年11月末時点）</strong>です。お見合いの冒頭に住民ボランティアの「出愛サポーター」が同席する方式です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>予約不要の<strong>休日登録会は2027年1月24日・2月28日・3月28日</strong>（いずれも日曜日 12時〜16時）に予定されています（2026年12月9日時点）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の「AI（あい）であう」は、<strong>弘前市にお住まいの方の登録料が12,000円</strong>で、県内の他の市町村（10,000円）より高く設定されています。弘前市の登録料補助と、新婚世帯向けの家賃・引越費用の補助は、市の公式サイトでは確認できませんでした（2026年12月9日時点）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>弘前市の婚姻件数は2019年の<strong>{first.kon}件から2025年は{last.kon}件</strong>（約{cityDrop}%減）です。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">弘前市から利用できる公的な結婚支援（2026年12月9日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>ひろさき広域出愛サポートセンター</th><th className={th}>あおもり出会いサポートセンター「AI（あい）であう」</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>運営</td><td className={td}>弘前市・黒石市・平川市・藤崎町・板柳町・大鰐町・田舎館村・西目屋村の弘前圏域8市町村が連携（事務局は弘前市・担当は企画部企画課）</td><td className={td}>青森県（運営はNPO法人プラットフォームあおもり）。拠点は青森市古川</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>弘前市民の費用</td><td className={td}>登録料・年会費無料（利用期間2年・更新可）。お見合いの際にサポーターへ500円</td><td className={td}>利用登録料12,000円（税込・登録月の2年後の同月末まで有効）。月額費用・お見合い料・成婚料なし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録できる方</td><td className={td}>結婚を希望する18歳以上60歳未満の独身者（高校生を除く）で、圏域8市町村に在住、または結婚後に住む意思のある方</td><td className={td}>18歳以上（本人確認面談時）の独身の方で、青森県内に居住、または結婚後に県内居住を考えている方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お相手の探し方</td><td className={td}>会員がプロフィール帳から会いたい相手を選び、出愛コーディネーターが相手に連絡。双方が同意すればお見合いを実施し、冒頭の一定時間は出愛サポーターが同席</td><td className={td}>スマートフォンのマッチングシステムによる検索とAIによる紹介</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録方法</td><td className={td}>希望日の3日前の午後7時までに電話またはメールで予約して来所（休日登録会は予約不要）。代理登録は不可</td><td className={td}>Web申込みのみ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>公表されている会員数</td><td className={td}>338名（男性232名・女性106名、令和8年11月末時点）</td><td className={td}>800人（男性537人・女性263人、令和8年12月1日現在・県全体）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              弘前市にお住まいの方がAI（あい）であうに登録する場合、登録料は12,000円で、県内の他の市町村にお住まいの方（10,000円）より2,000円高く、県外の方と同額です。青森県の「地域少子化対策重点推進交付金を活用した取組」の一覧（2026年6月18日更新）では、弘前市の事業として掲載されているのはひろさき広域出愛サポートセンター運営事業とひろさき広域婚活支援事業の2つです。黒石市・平川市・藤崎町など圏域の他の市町村には、あおもり出会いサポートセンターの運営事業も掲載されています。
            </p>
            <p>
              あおもり出会いサポートセンターの登録料補助の一覧には、弘前圏域では平川市（2分の1・上限5,000円・振込前のオンライン申請）が掲載されており、弘前市は掲載されていません。AI（あい）であうの利用ルールと必要書類は<Link href="/knowledge/hachinohe/" className="underline">八戸市のページ</Link>で、県内の補助市町村の一覧は<Link href="/knowledge/aomori/" className="underline">青森県のページ</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={DEAI_URL} {...ext}>弘前市「ひろさき広域出愛サポートセンター」</a>・<a href={PLAN1_PDF} {...ext}>同「地域少子化対策重点推進交付金 実施計画書（出愛サポートセンター運営事業）」（PDF）</a>・<a href={PREF_AIDEAU_URL} {...ext}>青森県「あおもりマッチングシステム『AI（あい）であう』」（2026年5月15日更新）</a>・<a href={ADSC_TOP_URL} {...ext}>あおもり出会いサポートセンター 公式トップページ</a>・<a href={ADSC_HOJO_URL} {...ext}>同「市町村による登録料の補助について」</a>・<a href={PREF_KOUFUKIN_URL} {...ext}>青森県「地域少子化対策重点推進交付金を活用した取組について」（2026年6月18日更新）</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ひろさき広域出愛サポートセンターの実績と、市の実施計画書に記載された数値</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>公表値</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会員登録者数（令和8年11月末時点）</td><td className={td}>338名（男性232名・女性106名）。令和8年11月の新規登録は男性4名・女性0名</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お見合い実施件数（累計）</td><td className={td}>1,057件</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>連絡先交換件数（累計）</td><td className={td}>557件</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>交際継続中件数</td><td className={td}>9件</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>成婚件数</td><td className={td}>44件（平成26年10月〜平成29年3月の前身「ひろさき出愛サポートセンター」の実績を含む）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>サポーター等の登録数</td><td className={td}>出愛サポーター48名・団体サポーター2団体・協賛団体23団体</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              公表値から当サイトが算出すると、会員の男性は女性の約2.2倍です。累計のお見合い件数に対する連絡先交換の割合は約52.7％、成婚の割合は約4.2％です。累計には前身センターの実績が含まれるため、目安としてご覧ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>実施計画書の指標</th><th className={th}>令和7年度の現状値</th><th className={th}>令和8年度の目標値</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>センター新規会員登録者数</td><td className={td}>100人（見込み）</td><td className={td}>100人</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>引き合わせ成立件数（お見合い実施件数）</td><td className={td}>91件（見込み）</td><td className={td}>93件</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>カップル成立件数（お見合い後の連絡先交換件数）</td><td className={td}>38件</td><td className={td}>50件</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>成婚件数</td><td className={td}>3件（令和7年12月末現在）</td><td className={td}>7件</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>圏域の婚活イベント参加者数</td><td className={td}>50人（募集定員に対する割合54.3％）</td><td className={td}>56人（同80％）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚活イベントのカップリング件数</td><td className={td}>5件</td><td className={td}>13件</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              弘前市の令和8年度の実施計画書では、センター運営事業の総事業費を7,281,000円、圏域の婚活支援事業（体験型イベント年2回・魅力アップセミナー年2回、対象はおおむね18〜59歳）の総事業費を767,000円としています。課題として、センターは「男性会員に対し女性会員の割合が少ない」こと、婚活イベントは「女性の集客及びカップリング」が挙げられています。センターの特徴として、出愛サポーターが会員と自身の知り合いの非会員を引き合わせられる点も記載されています。
            </p>
            <p>
              2026年度は、弘前市内で圏域の婚活イベント「クラフトビールで繋がる2026」（12月5日・30代〜40代・男性5,000円・女性4,000円・男女各15名程度）と、女性限定のプロフィールカード相談会（12月13日・各回5名・無料）が開かれました。いずれも申込締切を過ぎています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={DEAI_URL} {...ext}>弘前市「ひろさき広域出愛サポートセンター」</a>・<a href={PLAN1_PDF} {...ext}>同 実施計画書（出愛サポートセンター運営事業）（PDF）</a>・<a href={PLAN2_PDF} {...ext}>同 実施計画書（婚活支援事業）（PDF）</a>・<a href={EVENT_1205_URL} {...ext}>同「【婚活イベント】クラフトビールで繋がる2026」</a>・<a href={PROFILE_1213_URL} {...ext}>同「【女性限定】プロフィールカード相談会」</a>（いずれも2026年12月9日確認）。倍率・割合は公表値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">今後の休日登録会と、弘前市内で開かれる婚活関連の催し</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>ひろさき広域出愛サポートセンターは、センターの定休日である日曜日などに、予約不要で当日登録ができる登録会を開いています。会場はいずれもヒロロスクエア 多世代交流室A です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>日程</th><th className={th}>時間</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  {registerDays.map((r) => (
                    <tr key={r.date} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.date}</td><td className={td}>{r.time}</td><td className={td}>{r.kind}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>あおもり出会いサポートセンターのイベント一覧（中南地域）には、弘前市内で開かれる次の催しが掲載されています。いずれも民間の結婚相談所などの団体が主催しており、申込みは主催団体へ直接行います（センターでは受け付けていません）。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日時</th><th className={th}>名称・主催</th><th className={th}>対象・定員・参加費</th></tr></thead>
                <tbody>
                  {chunanEvents.map((e) => (
                    <tr key={e.url} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}</td>
                      <td className={td}><a href={e.url} {...ext}>{e.name}</a><br />主催：{e.org}</td>
                      <td className={td}>{e.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={DEAI_URL} {...ext}>弘前市「ひろさき広域出愛サポートセンター」の令和8年度スケジュール（予定）</a>・<a href={ADSC_CHUNAN_URL} {...ext}>あおもり出会いサポートセンター イベント一覧（中南地域）</a>・各イベントページ（上表のリンク先）（いずれも2026年12月9日確認）。日程・会場は変更される場合があります。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">新婚世帯向けの補助と、結婚に関する市の手続き</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              青森県の「結婚・妊娠・共育ての相談機会提供・支援プログラム」は、ライフデザイン支援講座などを受講した新婚世帯に、新居の購入費・家賃・リフォーム費用・引越費用を補助する制度です。対象は令和8年1月1日から令和9年3月31日までに入籍し、夫婦の所得の合計が500万円未満で、夫婦ともに婚姻日の年齢が39歳以下の世帯です。上限額は夫婦ともに29歳以下の世帯で60万円、それ以外の世帯で30万円です（市町村により異なります）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>弘前圏域の市町村</th><th className={th}>県の実施市町村一覧（2026年6月18日更新）への掲載</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>弘前市</td><td className={td}>掲載なし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>平川市・藤崎町・大鰐町・板柳町</td><td className={td}>掲載あり</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>黒石市・田舎館村・西目屋村</td><td className={td}>掲載なし</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              一覧は国の交付金を使う事業に限られますが、弘前市独自の新婚世帯向けの家賃・引越費用の補助も、2026年12月9日時点で市の公式サイトでは確認できませんでした。民間の結婚相談所の入会費用を助成する市の制度も、同日時点で確認できませんでした。
            </p>
            <p>
              AI（あい）であうや民間の結婚相談所の多くは、入会時に独身証明書の提出を求めています。弘前市の独身証明書は1通300円で、弘前市に本籍のある方の申請のみ受け付けています。なお、ひろさき広域出愛サポートセンターの登録書類として市のページに掲載されているのは身分証明書の写しで、独身証明書は記載されていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_KOUFUKIN_URL} {...ext}>青森県「地域少子化対策重点推進交付金を活用した取組について」（2026年6月18日更新）</a>・<a href={SHOUMEI_URL} {...ext}>弘前市「証明書の交付」</a>・<a href={DEAI_URL} {...ext}>同「ひろさき広域出愛サポートセンター」</a>（いずれも2026年12月9日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">弘前市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>厚生労働省の人口動態統計（確定数）から、弘前市の婚姻件数・離婚件数・出生数と、青森県全体の婚姻件数を転記しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>弘前市 婚姻件数</th><th className={th}>弘前市 離婚件数</th><th className={th}>弘前市 出生数</th><th className={th}>青森県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.kon}件</td><td className={td}>{t.divorce}件</td><td className={td}>{t.birth.toLocaleString("ja-JP")}人</td><td className={td}>{t.pref.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              弘前市の婚姻件数は6年間で{first.kon - last.kon}件、約{cityDrop}%減少し、青森県全体の減少率（約{prefDrop}%）とほぼ同じでした（当サイト算出）。2020年に前年から111件減った後は減り方が緩やかになり、2023年以降は481件、454件、455件とほぼ横ばいです。2025年の{last.kon}件は県全体の約{((last.kon / last.pref) * 100).toFixed(1)}%にあたります。出生数は2019年の999人から2025年は650人に減少しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>2019年 婚姻件数</th><th className={th}>2025年 婚姻件数</th><th className={th}>減少率</th><th className={th}>2025年 離婚件数</th></tr></thead>
                <tbody>
                  {area.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF]"><td className={td}>{a.area}</td><td className={td}>{a.m2019.toLocaleString("ja-JP")}件</td><td className={td}>{a.m2025.toLocaleString("ja-JP")}件</td><td className={td}>約{pct(a.m2019, a.m2025)}%</td><td className={td}>{a.divorce.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2019年からの減少率は、青森市（約29.3%）・八戸市（約30.4%）と同程度です。弘前圏域では、黒石市（約15.6%）は減り方が小さく、平川市（約40.0%）は大きくなっています。件数の少ない市は年ごとの変動が大きく出るため、減少率は目安としてご覧ください。弘前市の実施計画書では、市の婚姻率（人口千対）を令和5年の3.0から令和8年に4.0へ高める目標を掲げています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（02青森県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表・<a href={PLAN1_PDF} {...ext}>弘前市 実施計画書（PDF）</a>（いずれも2026年12月9日確認）。減少率・割合は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">弘前市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>弘前市 男性</th><th className={th}>弘前市 女性</th><th className={th}>青森県 男性</th><th className={th}>青森県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.hM}</td><td className={td}>{c.hF}</td><td className={td}>{c.pM}</td><td className={td}>{c.pF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。弘前市の女性の未婚率は、30〜49歳の各年代で全国を3.2〜5.3ポイント、青森県全体を1.5〜2.8ポイント上回っています。特に35〜39歳は28.9%（青森県26.5%・全国23.6%）、40〜44歳は24.3%（青森県21.5%・全国19.4%）です。男性は30〜49歳で全国を上回る一方、25〜49歳のすべての年代で青森県全体を下回っています。
            </p>
            <p>
              未婚者の人数で見ると、弘前市の25〜49歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人、女性{sumF.toLocaleString("ja-JP")}人で、未婚女性100人に対して未婚男性は約{per100}人です（当サイト算出）。センターの会員は男性が女性の約2.2倍で、市内の未婚者の男女比（約1.2倍）より男性に偏っています。国勢調査は2020年10月時点・常住地による集計のため、現在の状況や通勤先を含めた出会いの範囲とは一致しない点にご留意ください。未婚者の男女比の全国的な傾向は<Link href="/knowledge/mikon-danjohi/" className="underline">未婚者の男女比</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口（e-Stat）</a>（2026年12月9日確認）。未婚率と人数の合計・比率は同表の国籍総数の値から当サイトが算出しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>弘前市民の費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>ひろさき広域出愛サポートセンター</td><td className={td}>登録料・年会費無料（お見合いの際にサポーターへ500円・利用期間2年）</td><td className={td}>プロフィール帳から選び、センターが仲介。お見合いの冒頭にサポーターが同席</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>青森県「AI（あい）であう」</td><td className={td}>12,000円（登録月の2年後の同月末まで）</td><td className={td}>スマートフォンのシステムで検索・AIによる紹介</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えて始める場合は、登録無料のひろさき広域出愛サポートセンターが選択肢になります。ただし、会員は338名で男性が女性の約2.2倍であり、お相手の候補は圏域の会員に限られます。県全体の会員からお相手を探す場合はAI（あい）であう（弘前市民は12,000円）が、担当者による継続的なお相手の提案や交際中の助言を重視する場合は民間の結婚相談所が比較の対象になります。弘前市には民間の結婚相談所の入会費用を助成する制度は確認できなかったため（2026年12月9日時点）、民間を利用する場合は全額自己負担となる前提で比較するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、<a href={DEAI_URL} {...ext}>弘前市</a>・<a href={PLAN1_PDF} {...ext}>弘前市の実施計画書</a>・<a href={PREF_AIDEAU_URL} {...ext}>青森県</a>の公式情報で2026年12月9日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">弘前市の民間の結婚相談所について</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベースは、2026年12月9日時点で青森県を収録していません。そのため、本ページでは弘前市内の民間の結婚相談所の一覧や件数は掲載していません。
            </p>
            <p>
              市内に店舗のない結婚相談所でも、面談やお見合いの調整をオンラインで行うところがあります。オンライン型の結婚相談所は<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>で、東北地方の都市部の相談所は<Link href="/area/sendai/" className="underline">仙台の結婚相談所</Link>で整理しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kisarazu/" className={pill}>木更津市の婚活支援</Link>
            <Link href="/knowledge/iwata/" className={pill}>磐田市の婚活支援</Link>
            <Link href="/knowledge/tajimi/" className={pill}>多治見市の婚活支援</Link>
            <Link href="/knowledge/higashihiroshima/" className={pill}>東広島市の婚活支援</Link>
            <Link href="/knowledge/aomori/" className={pill}>青森県の結婚相談所・婚活支援</Link>
            <Link href="/knowledge/hachinohe/" className={pill}>八戸市の婚活（AI（あい）であう・市の助成）</Link>
            <Link href="/knowledge/akita/" className={pill}>あきた結婚支援センター（秋田県）</Link>
            <Link href="/knowledge/morioka/" className={pill}>盛岡市の婚活支援</Link>
            <Link href="/knowledge/ichinoseki/" className={pill}>一関市の婚活支援</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/knowledge/mikon-danjohi/" className={pill}>未婚者の男女比</Link>
            <Link href="/area/sendai/" className={pill}>仙台の結婚相談所</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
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

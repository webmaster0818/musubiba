import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import CenterStopNotice from "@/components/CenterStopNotice";

// 事実はすべて一次情報から転記（2026-12-02 確認）。
// ・加賀市公式サイト「結婚する」の掲載は婚姻届の案内1件のみ：加賀市「結婚する」（ライフシーン 結婚・離婚）
// ・加賀市の窓口（企画課 0761-72-7840）と実施事業（①結婚相談総合サポート事業 ②結婚新生活支援事業）・事業内容の説明：いしかわ結婚支援センター「市町窓口・事業一覧」の南加賀・加賀市の欄
// ・令和8年度「新婚生活支援事業」（対象婚姻 令和8年3月1日〜令和9年3月31日・受付 令和8年4月1日〜令和9年3月31日・要件6項目・支援プログラム（ア）〜（エ）・対象経費・上限 29歳以下60万円／30〜39歳30万円・予算の範囲内・メール提出可・3年以内の転出等で返還・問合せ 企画課）：加賀市「令和8年度『新婚生活支援事業』のご案内」（2026年4月1日更新）
// ・決定通知から振込みまで概ね1か月・国の住宅に係る補助金を受けていないこと：同「R8新婚生活支援事業の手続きについて」（PDF）
// ・令和8年度の新婚生活支援事業の総事業費4,200,000円・新規世帯見込8世帯（ともに29歳以下6・その他2）・令和7年度申請状況（〜12月実績1世帯）・支給世帯実績／見込の割合32%（R6年度実績）・婚姻件数150（令和5年）・婚姻率2.39（令和5年）・「婚活イベントの実施や婚活サポート団体への支援…効果は現れていない」の記載：加賀市「令和8年度地域少子化対策重点推進事業について」（2026年6月5日更新）添付「新婚生活支援事業」実施計画書（PDF）
// ・令和6年度補正分の計画（総事業費9,000,000円・新規世帯見込20世帯・令和6年度申請状況〜12月実績3世帯・支給世帯実績／見込の割合70%（令和5年度））：加賀市「地域少子化対策重点推進事業について」（2025年6月5日更新）添付「新婚生活支援事業」実施計画書（PDF）
// ・加賀市縁結び支援事業（平成27年度開始）・「かがこい」・ボランティア仲人「かが縁結びさん」（平成28年11月から）・16組の成婚（令和3年2月時点）：加賀市 プレスリリース（2021年2月15日更新）添付PDF
// ・団体等の結婚支援イベントを市の広報媒体に掲載する要領：加賀市「広報等における結婚支援イベントの掲載について」（2020年10月15日更新）
// ・「加賀de婚活」（令和6年3月2日・山中温泉ゆげ街道・参加費5,000円・30代の独身男女・問合せ 加賀市企画課）：いしかわ結婚支援センター お知らせ（公開日2024年2月14日）
// ・ライフデザインセミナー（3月18日・えきのわ・加賀市内在住/勤務通学の15〜39歳・無料・主催 加賀市ライフデザイン推進機構）：同 お知らせ（公開日2026年3月6日）
// ・加賀市内を会場とするイベントの掲載（浴衣恋活Party 2026年9月5日、JA加賀青壮年部 恋活パーティー 2025年11月8日、わかもののわ 2025年11月8日 ほか）、各イベントの主催・会場・定員・対象・参加費、2026年12月2日時点で受付中の掲載なし：いしかわ縁結びイベント（いしかわ結婚支援センター）の地域「加賀市」の検索結果と各イベント詳細
// ・浴衣恋活Partyの参加者26名（男性15名・女性11名）・4組のカップル・今年度は同イベントで終了：加賀商工会議所婚活プロジェクト「9/5『浴衣恋活Party』の開催報告」（2026年9月15日投稿）
// ・2019〜2024年の婚姻件数・離婚件数・出生数（加賀市・小松市・能美市・石川県）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（17石川県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年）。増減率は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（加賀市・石川県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・いしかわ縁結びマッチングの利用登録料10,000円／2年・お見合い時の交通費1,000円：いしかわ結婚支援センター「縁結びマッチング」。登録キャンペーン（令和8年10月1日〜令和9年3月31日・新規の20歳代無料・30歳代5,000円）：同 お知らせ（公開日2026年10月1日）。婚カフェの出張相談 小松会場：同「婚カフェいしかわ」。会員登録の対象（県内に在住・在勤または県内での結婚を考えている方）：同「あいきゅん会員登録について」。制度の詳細は /knowledge/ishikawa/ に譲る
// ・当サイトDBに石川県の相談所データはなく、/agency/ へのリンクは掲載しない
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.kaga.ishikawa.jp";
const CITY_KEKKON_URL = `${CITY}/life/8/1/index.html`;
const CITY_SHINKON_URL = `${CITY}/soshiki/somu/seisaku_suishin/jinkogensho_taisaku/6/15108.html`;
const CITY_SHINKON_PDF = `${CITY}/material/files/group/14/r8sinkontebiki.pdf`;
const CITY_R8_PLAN_URL = `${CITY}/soshiki/somu/seisaku_suishin/jinkogensho_taisaku/8/16286.html`;
const CITY_R8_PLAN_PDF = `${CITY}/material/files/group/124/sinnkonnseikatu.pdf`;
const CITY_R7_PLAN_URL = `${CITY}/soshiki/somu/seisaku_suishin/jinkogensho_taisaku/8/1020.html`;
const CITY_R7_PLAN_PDF = `${CITY}/material/files/group/124/9shinkon.pdf`;
const CITY_ENMUSUBI_URL = `${CITY}/soshiki/somu/seisaku_suishin/jinkogensho_taisaku/8/6156.html`;
const CITY_KOHO_URL = `${CITY}/soshiki/somu/seisaku_suishin/jinkogensho_taisaku/8/1015.html`;
const IK_TOWN_URL = "https://kekkon.i-oyacomi.net/town/";
const IK_KAGADE_URL = "https://kekkon.i-oyacomi.net/news/2024/02/14/170/";
const IK_LIFEDESIGN_URL = "https://kekkon.i-oyacomi.net/news/2026/03/06/222";
const IK_MATCHING_URL = "https://kekkon.i-oyacomi.net/matching/";
const IK_CAMPAIGN_URL = "https://kekkon.i-oyacomi.net/news/2026/02/17/219/";
const IK_CAFE_URL = "https://kekkon.i-oyacomi.net/cafe/";
const IK_ABOUT_URL = "https://kekkon.i-oyacomi.net/ikyun/about/";
const EVENT_LIST_URL = "https://www.ishikawa-kekkon.jp/event/event/list.php?place=%E5%8A%A0%E8%B3%80%E5%B8%82";
const EVENT_DETAIL = "https://www.ishikawa-kekkon.jp/event/event/detail.php?id=";
const CCI_URL = "https://kagaworld.or.jp/kkp/";
const VITAL_2024_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040320345";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981473";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（17石川県）から転記
const trend = [
  { year: "2019年", kaga: 240, kagaDivorce: 92, kagaBirth: 339, pref: 4985 },
  { year: "2020年", kaga: 211, kagaDivorce: 89, kagaBirth: 322, pref: 4336 },
  { year: "2021年", kaga: 191, kagaDivorce: 59, kagaBirth: 340, pref: 4214 },
  { year: "2022年", kaga: 187, kagaDivorce: 64, kagaBirth: 314, pref: 4214 },
  { year: "2023年", kaga: 157, kagaDivorce: 66, kagaBirth: 274, pref: 3792 },
  { year: "2024年", kaga: 155, kagaDivorce: 70, kagaBirth: 251, pref: 3761 },
];

// 同 2024年（南加賀の3市と石川県）
const area2024 = [
  { area: "加賀市", marriage: 155, divorce: 70 },
  { area: "小松市", marriage: 408, divorce: 102 },
  { area: "能美市", marriage: 152, divorce: 70 },
  { area: "石川県", marriage: 3761, divorce: 1356 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", kM: "78.6%", kF: "63.6%", iM: "71.7%", iF: "59.5%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", kM: "53.6%", kF: "37.8%", iM: "45.4%", iF: "33.4%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", kM: "41.0%", kF: "25.9%", iM: "33.7%", iF: "22.0%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", kM: "32.7%", kF: "20.2%", iM: "27.8%", iF: "18.3%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", kM: "32.1%", kF: "16.9%", iM: "25.2%", iF: "15.4%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 加賀市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [964, 691, 583];
const unmarriedFemale = [714, 465, 374];

// いしかわ縁結びイベントの地域「加賀市」の検索結果から、2025年以降に加賀市内で開催されたもの（中止を除く）
const events = [
  { id: 923, name: "浴衣恋活Party", date: "2026年9月5日（土）", org: "加賀商工会議所（婚活プロジェクト）", place: "クロスガーデン加賀（小菅波町）", target: "25〜39歳の独身男女（男性は加賀商工会議所会員事業所の従業員を優先）", fee: "男性3,000円・女性2,000円", cap: "男女各15名" },
  { id: 785, name: "JA加賀青壮年部主催 恋活パーティー", date: "2025年11月8日（土）", org: "JA加賀青壮年部", place: "ホテルアローレ（柴山町）", target: "25歳以上の男性（加賀市在住）・25歳以上の女性", fee: "男性7,000円・女性3,000円", cap: "男女各10名" },
  { id: 797, name: "わかもののわ Vol.恋活", date: "2025年11月8日（土）", org: "加賀商工会議所", place: "Cafeよつばハウス（加茂町）", target: "20〜39歳の男女", fee: "男性3,000円・女性2,500円", cap: "男女各12名" },
  { id: 753, name: "わかもののわ vol.ナイトカフェ（異業種交流会）", date: "2025年8月8日（金）", org: "加賀商工会議所（婚活プロジェクト）", place: "クロスガーデン加賀（小菅波町）", target: "20代の男女（チラシに記載の協力企業を優先）", fee: "金額の掲載なし（同僚・友人と一緒の申込みで500円引き）", cap: "男女各15名" },
];

export const metadata: Metadata = {
  title: "加賀市の婚活支援｜新婚生活支援は最大60万円、婚姻件数155件（2024年）と市内の婚活イベント",
  description:
    "加賀市の婚活支援を公式資料で整理しています。市の新婚生活支援事業（令和8年度・上限60万円）の要件、加賀商工会議所などが市内で開く婚活イベント、婚姻件数の推移（2019年240件→2024年155件）と未婚率、県センター・民間の結婚相談所との費用の違いをまとめています。",
  alternates: { canonical: "/knowledge/kaga/" },
};

const faqs = [
  {
    q: "加賀市に市営の結婚相談所や市主催の婚活イベントはありますか？",
    a: "2026年12月2日時点で、加賀市公式サイトの「結婚する」のページに掲載されているのは婚姻届の案内のみで、市が運営する結婚相談所の案内は確認できませんでした。いしかわ結婚支援センターの「市町窓口・事業一覧」では、加賀市（企画課）の事業として、出会いの場を提供するイベントを開く「結婚相談総合サポート事業」と「結婚新生活支援事業」が掲載されています。ただし、同センターのイベントサイトで加賀市を地域に指定して検索した結果に、2026年12月2日時点で受付中のイベントはありませんでした。今後の開催予定は加賀市企画課（0761-72-7840）でご確認ください。",
  },
  {
    q: "加賀市内ではどのような婚活イベントが開かれていますか？",
    a: "いしかわ結婚支援センターのイベントサイト「いしかわ縁結びイベント」に掲載された加賀市内のイベントでは、加賀商工会議所（婚活プロジェクト）とJA加賀青壮年部の主催が中心です。直近では2026年9月5日に加賀商工会議所の「浴衣恋活Party」がクロスガーデン加賀で開かれ、主催者の報告によると参加者は26名（男性15名・女性11名）、カップルは4組でした。同プロジェクトは、令和8年度のイベントはこの回で終了と告知しています（2026年12月2日確認）。",
  },
  {
    q: "加賀市の新婚生活支援事業はいくら補助されますか？",
    a: "令和8年度は、夫婦ともに29歳以下の世帯は上限60万円、夫婦の双方または一方が30〜39歳の世帯は上限30万円です。令和8年3月1日から令和9年3月31日までに婚姻届が受理され、夫婦の所得額が500万円未満、夫婦ともに加賀市民で3年以上住み続ける意思があること、指定の支援プログラムを受講していることなどの要件をすべて満たす必要があります。対象経費は令和8年4月1日から令和9年3月31日までに支払った住居費・リフォーム費・引越費用で、予算の範囲内での交付です。",
  },
  {
    q: "加賀市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、加賀市の婚姻件数は2019年の240件から2024年は155件となり、5年間で約35.4%減少しました（当サイト算出）。同じ期間の石川県全体の減少率は約24.6%です。なお、加賀市の実施計画書には令和5年の婚姻件数150件・婚姻率2.39と記載されており、人口動態統計の2023年の値（157件）とは異なります。集計方法の違いによるものと考えられますが、理由は確認できませんでした。",
  },
  {
    q: "加賀市から県の結婚支援センターを利用できますか？",
    a: "いしかわ結婚支援センター（金沢市鞍月東）の会員登録は、石川県内に在住・在勤の方、または石川県内での結婚を考えている方が対象で、1対1のお見合いを行う「いしかわ縁結びマッチング」の利用登録料は通常10,000円／2年です。令和8年10月1日から令和9年3月31日までは、新規登録の20歳代は無料、30歳代は5,000円となるキャンペーンが実施されています。対面の結婚相談「婚カフェいしかわ」は、小松市の「いしかわ子ども交流センター 小松館」でも出張相談（要予約）を受けられます。制度の詳細は当サイトのいしかわ結婚支援センターのページで整理しています。",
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
  headline: "加賀市で婚活をする方へ：市の新婚生活支援事業、市内の婚活イベント、婚姻件数と未婚率、県センター・民間の結婚相談所との比較",
  description:
    "加賀市の結婚支援の状況、令和8年度の新婚生活支援事業、いしかわ縁結びイベントに掲載された加賀市内の婚活イベント、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、いしかわ結婚支援センターと民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kaga/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "加賀市の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/kaga/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

const pct = (from: number, to: number) => (((from - to) / from) * 100).toFixed(1);

export default function KnowledgeKaga() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const kagaDrop = pct(first.kaga, last.kaga);
  const prefDrop = pct(first.pref, last.pref);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "加賀市の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          加賀市で婚活をする方へ：市の新婚生活支援事業、市内の婚活イベント、婚姻件数と未婚率、県センター・民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月2日（加賀市の結婚関連ページ・新婚生活支援事業・地域少子化対策重点推進事業の実施計画書、いしかわ結婚支援センターの市町窓口一覧・イベントサイト・お知らせ、加賀商工会議所婚活プロジェクトの開催報告は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から算出）</p>

        <CenterStopNotice center="ishikawa" />

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />加賀市の結婚支援の中心は、新婚世帯への最大60万円の補助と、市内の団体が開く婚活イベントです
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>2026年12月2日時点で、<strong>加賀市が運営する結婚相談所の案内は確認できませんでした</strong>。県の一覧では、加賀市（企画課）の事業として出会いのイベントを開く「結婚相談総合サポート事業」と「結婚新生活支援事業」が掲載されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市の<strong>令和8年度「新婚生活支援事業」</strong>は、令和8年3月1日〜令和9年3月31日に婚姻届が受理された39歳以下の夫婦が対象で、上限は<strong>夫婦ともに29歳以下なら60万円、それ以外は30万円</strong>です（予算の範囲内）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市内の婚活イベントは<strong>加賀商工会議所とJA加賀青壮年部の主催</strong>が中心で、2026年9月5日の「浴衣恋活Party」では参加者26名のうち<strong>4組のカップル</strong>が成立したと報告されています。2026年12月2日時点で受付中の加賀市内のイベントは掲載されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>加賀市の婚姻件数は2019年の<strong>{first.kaga}件から2024年は{last.kaga}件</strong>（約{kagaDrop}%減）で、県全体（約{prefDrop}%減）より減り方が大きくなっています。担当者による紹介を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜709,500円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">加賀市の結婚支援の現状</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトでは、加賀市公式サイトの結婚関連ページと人口対策のページ、いしかわ結婚支援センターが公表している市町の窓口・事業一覧とお知らせを2026年12月2日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>確認した資料</th><th className={th}>確認できた内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>加賀市「結婚する」のページ</td><td className={td}>掲載は婚姻届の案内のみ。市が運営する結婚相談所・婚活イベントの案内はなし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>いしかわ結婚支援センター「市町窓口・事業一覧」（南加賀）</td><td className={td}>加賀市の窓口は企画課（0761-72-7840）。実施事業は①結婚相談総合サポート事業（ライフプランを学び、ワークを通じて価値観を知ることで出会いを演出するイベントを開催）②結婚新生活支援事業（最大60万円）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>同センターのお知らせ（加賀市の掲載分）</td><td className={td}>2024年2月14日公開「加賀de婚活」（令和6年3月2日・山中温泉ゆげ街道・30代の独身男女・参加費5,000円・問合せ 加賀市企画課）、2026年3月6日公開のライフデザインセミナー（3月18日・えきのわ・加賀市内在住または勤務・通学の15〜39歳・無料・主催 加賀市ライフデザイン推進機構）の2件。いずれも募集は終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>加賀市「令和8年度地域少子化対策重点推進事業について」</td><td className={td}>国の交付金を活用する8事業のうち、結婚に関するものは新婚生活支援事業。ほかはライフデザインセミナー、プレコンセプションケアの普及啓発、赤ちゃんふれあい体験など</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              加賀市は、結婚を希望する方に出会いと交流の場を提供する「加賀市縁結び支援事業」を平成27年度から行ってきました。令和3年2月のプレスリリースでは、その一つである縁結びサービス「かがこい」で、ボランティア仲人の「かが縁結びさん」がお相手の紹介やお見合いのセッティングを行い、16組が成婚したと公表しています。ただし、「かがこい」の現在の受付状況は、2026年12月2日時点で市の公式サイトから確認できませんでした。
            </p>
            <p>
              市の新婚生活支援事業の実施計画書には、婚活イベントの実施や婚活サポート団体への支援などに取り組んできたものの、婚姻数や18歳以下の人口割合は減り続けており、効果は現れていないと記載されています。なお、市は企業・団体等が実施する結婚支援イベントを市の広報媒体に掲載する要領を定めています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_KEKKON_URL} {...ext}>加賀市「結婚する」</a>・<a href={IK_TOWN_URL} {...ext}>いしかわ結婚支援センター「市町窓口・事業一覧」</a>・<a href={IK_KAGADE_URL} {...ext}>同 お知らせ「【募集終了】加賀de婚活」（2024年2月14日公開）</a>・<a href={IK_LIFEDESIGN_URL} {...ext}>同 お知らせ「【募集終了】人生100年時代の自分だけの『幸福感』を見つけてみませんか？」（2026年3月6日公開）</a>・<a href={CITY_R8_PLAN_URL} {...ext}>加賀市「令和8年度地域少子化対策重点推進事業について」（2026年6月5日更新）</a>・<a href={CITY_ENMUSUBI_URL} {...ext}>同「【プレスリリース】4年間で16組の成婚実績。縁結び支援事業の活動報告会…」（2021年2月15日更新）</a>・<a href={CITY_KOHO_URL} {...ext}>同「広報等における結婚支援イベントの掲載について」（2020年10月15日更新）</a>（いずれも2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">加賀市内で開かれた婚活イベント（2025年以降）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              いしかわ結婚支援センターのイベントサイト「いしかわ縁結びイベント」で地域を「加賀市」に指定して検索し、2025年以降に加賀市内で開催されたイベント（中止を除く）を転記しました。2026年12月2日時点で、受付中の加賀市内のイベントは掲載されていません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日・イベント名</th><th className={th}>主催・会場</th><th className={th}>対象・定員</th><th className={th}>参加費</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.id} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.date}<br /><a href={`${EVENT_DETAIL}${e.id}`} {...ext}>{e.name}</a></td>
                      <td className={td}>{e.org}<br />{e.place}</td>
                      <td className={td}>{e.target}<br />{e.cap}</td>
                      <td className={td}>{e.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              加賀商工会議所の婚活プロジェクトの報告によると、2026年9月5日の「浴衣恋活Party」の参加者は男性15名・女性11名の計26名で、4組のカップルが成立しました。同プロジェクトは、令和8年度は年1回のイベントに集約したため今年度のイベントはこの回で終了とし、来年度も企画する見込みと告知しています。4件とも、同サイトの掲載では参加者を抽選で決定するとされています。
            </p>
            <p>
              市内のイベントは年に数回程度で、対象年齢や居住地の条件もイベントごとに異なります。参加の機会を増やしたい場合は、県内全域のイベントが掲載される同サイトのメルマガ会員登録や、県のマッチングの利用も併せて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={EVENT_LIST_URL} {...ext}>いしかわ縁結びイベント「イベント・セミナー一覧」（地域：加賀市）</a>と各イベントの詳細ページ・<a href={CCI_URL} {...ext}>加賀商工会議所婚活プロジェクト「9/5『浴衣恋活Party』の開催報告」（2026年9月15日投稿）</a>（いずれも2026年12月2日確認）。同じ期間に加賀市内で予定されていた別の団体のイベント2件（2025年9月14日・10月11日）は中止と掲載されているため、表から除いています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">加賀市の新婚生活支援事業（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              加賀市は、若年層の定住を促進するため、39歳以下の新婚世帯に住居費・リフォーム費・引越費用の一部を助成しています。令和8年度の申請受付期間は令和8年4月1日から令和9年3月31日までで、制度は年度ごとに見直すとされています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象となる婚姻</td><td className={td}>令和8年3月1日から令和9年3月31日までに婚姻届が受理された夫婦</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件（すべて満たす）</td><td className={td}>婚姻届の受理日に夫婦ともに39歳以下／夫婦ともに加賀市民で、住民票の住所が新住宅の所在地と同一／申請日から3年以上加賀市に住む意思／夫婦の所得額が500万円未満（貸与型奨学金の年間返済額を控除）／市税等の滞納がない／夫婦ともに支援プログラムを受講</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>支援プログラム（いずれか）</td><td className={td}>ライフデザイン支援講座、プレコンセプションケアに関する講座、医療機関への妊娠・出産に関する相談、共家事・共育て講座（共家事・共育て講座は夫のみの受講で代えられる）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助の上限</td><td className={td}>夫婦ともに29歳以下は60万円、夫婦の双方または一方が30〜39歳は30万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>令和8年4月1日〜令和9年3月31日に支払った住居費（新築・購入、または賃料・敷金・礼金・共益費・仲介手数料）、リフォーム費、引越業者等に支払った引越費用。住宅手当分は除く</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請・交付</td><td className={td}>申請書類をメールで提出（持参・郵送も可）。補助金は予算の範囲内で交付し、申請受理から振込みまで概ね1か月。交付から3年以内の市外転出や住宅の売却・賃貸等は経過年数に応じて返還</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問合せ</td><td className={td}>加賀市 企画課 0761-72-7840</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市が国の交付金の申請に用いた実施計画書では、令和8年度の総事業費は420万円、新規の申請見込みは8世帯（夫婦ともに29歳以下6世帯・その他2世帯）です。令和7年度に実施する計画（令和6年度補正分）では900万円・20世帯を見込んでいましたが、令和6年度の支給実績は見込みの32%、令和7年度の申請は12月までの実績で1世帯にとどまっていました。賃貸住宅の家賃を対象とする申請は3月下旬に多いと市は見込んでいます。結婚を予定している方は、婚姻届の受理日と支払時期が対象期間に入るかを確認したうえで、早めに企画課へ相談するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SHINKON_URL} {...ext}>加賀市「令和8年度『新婚生活支援事業』のご案内」（2026年4月1日更新）</a>・<a href={CITY_SHINKON_PDF} {...ext}>「R8新婚生活支援事業の手続きについて」（PDF）</a>・<a href={CITY_R8_PLAN_PDF} {...ext}>令和8年度 地域少子化対策重点推進交付金 実施計画書「新婚生活支援事業」（PDF）</a>・<a href={CITY_R7_PLAN_URL} {...ext}>加賀市「地域少子化対策重点推進事業について」（2025年6月5日更新）</a>の<a href={CITY_R7_PLAN_PDF} {...ext}>実施計画書（令和6年度補正分・PDF）</a>（いずれも2026年12月2日確認）。令和8年度の予算の残りは確認できませんでした。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">加賀市の婚姻件数の推移（2019〜2024年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）から、加賀市の婚姻件数・離婚件数・出生数と、石川県全体の婚姻件数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>加賀市 婚姻件数</th><th className={th}>加賀市 離婚件数</th><th className={th}>加賀市 出生数</th><th className={th}>石川県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}</td><td className={td}>{t.kaga}件</td><td className={td}>{t.kagaDivorce}件</td><td className={td}>{t.kagaBirth}人</td><td className={td}>{t.pref.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              加賀市の婚姻件数は5年間で{first.kaga - last.kaga}件、約{kagaDrop}%減少し、石川県全体の減少率（約{prefDrop}%）を上回っています（当サイト算出）。2024年の{last.kaga}件は、1か月あたり約{(last.kaga / 12).toFixed(0)}件に相当します。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域（2024年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {area2024.map((a) => (
                    <tr key={a.area} className="border-t border-[#E5DCCF]"><td className={td}>{a.area}</td><td className={td}>{a.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{a.divorce.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              なお、加賀市の実施計画書には、令和5年の婚姻件数150件・婚姻率2.39と記載されており、人口動態統計の2023年の値（157件）と異なります。集計の対象や時点の違いによるものと考えられますが、理由は2026年12月2日時点で確認できませんでした。年齢構成の違いなども件数に影響するため、この統計だけで婚姻件数が減った理由を断定することはできません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2024_URL} {...ext}>厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（17石川県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（2024年）</a>・<a href={VITAL_2019_URL} {...ext}>同（2019年）</a>ほか2020〜2023年の同表（e-Stat）・<a href={CITY_R8_PLAN_PDF} {...ext}>加賀市 実施計画書（PDF）</a>（いずれも2026年12月2日確認）。減少率と1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">加賀市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>加賀市 男性</th><th className={th}>加賀市 女性</th><th className={th}>石川県 男性</th><th className={th}>石川県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.kM}</td><td className={td}>{c.kF}</td><td className={td}>{c.iM}</td><td className={td}>{c.iF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。加賀市の男性の未婚率はどの年代でも石川県・全国を上回り、たとえば30〜34歳は53.6%（石川県45.4%・全国47.4%）です。女性も石川県より高く、30〜34歳は37.8%（石川県33.4%・全国35.2%）でした。
            </p>
            <p>
              未婚者の人数で見ると、加賀市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。市内の未婚者だけでは男性の比率が高いため、男性の方は、市内のイベントに加えて、県内全域の会員から相手を探せる県のマッチングや、近隣市・オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月2日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">県の結婚支援センターと民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>加賀市からの利用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>加賀市内の婚活イベント（2025年以降の掲載分）</td><td className={td}>1回 2,000円〜7,000円（参加費の掲載がある3件。男女・イベントで異なる）</td><td className={td}>年に数回。抽選で参加者を決定</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/ishikawa/" className="text-[#A08447] underline">いしかわ結婚支援センター いしかわ縁結びマッチング</Link></td><td className={td}>利用登録料10,000円／2年（令和9年3月31日までの新規登録は20歳代無料・30歳代5,000円）＋お見合い1回につき交通費1,000円</td><td className={td}>マイページで登録。対面の相談は金沢市の本部か小松市の出張相談（要予約）、オンライン相談も可</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜709,500円（中央値399,200円）</td><td className={td}>近隣市の店舗、またはオンライン型</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、市内のイベントと県のマッチングが選択肢になります。県のマッチングは2026年10月から登録キャンペーンを実施しており、20歳代は登録料が無料です。登録条件や縁結びistによるお見合いの仕組みは、<Link href="/knowledge/ishikawa/" className="text-[#A08447] underline">いしかわ結婚支援センターのページ</Link>で整理しています。担当者による継続的なお相手の提案や、交際中の助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。なお、当サイトのデータベースには石川県内の結婚相談所の店舗情報を収録していないため、加賀市内の相談所の一覧は掲載していません。自宅から活動できる相談所は<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。県のセンターの費用は<a href={IK_MATCHING_URL} {...ext}>「縁結びマッチング」</a>・<a href={IK_CAMPAIGN_URL} {...ext}>お知らせ「いしかわ縁結びマッチング登録キャンペーン！」（2026年10月1日公開）</a>・<a href={IK_CAFE_URL} {...ext}>「婚カフェいしかわ」</a>・<a href={IK_ABOUT_URL} {...ext}>「あいきゅん会員登録について」</a>で、イベントの参加費は各イベントの詳細ページで確認した内容です（いずれも2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ishikawa/" className={pill}>いしかわ結婚支援センター（石川県）</Link>
            <Link href="/knowledge/fukui/" className={pill}>ふく恋（福井県）</Link>
            <Link href="/knowledge/toyama/" className={pill}>とやまマリッジサポートセンター（富山県）</Link>
            <Link href="/knowledge/marugame/" className={pill}>丸亀市の結婚相談所と婚活支援</Link>
            <Link href="/knowledge/tahara/" className={pill}>田原市の婚活支援</Link>
            <Link href="/knowledge/ono/" className={pill}>小野市の結婚相談所と婚活支援</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/imari/" className={pill}>伊万里市の婚活支援</Link>
            <Link href="/knowledge/nyuzen/" className={pill}>入善町の婚活支援</Link>
            <Link href="/knowledge/sakura/" className={pill}>佐倉市の婚活支援</Link>
            <Link href="/knowledge/stalker/" className={pill}>婚活で知り合った相手のストーカー被害と相談先</Link>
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

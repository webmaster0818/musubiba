import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-05 確認）。
// ・宍粟市出会いサポートセンター（市が宍粟市社会福祉協議会に委託・相談員による結婚相談／婚活イベント／婚活セミナー・個人会員／団体会員／協賛団体を随時募集・会員登録無料・
//   所在地 山崎町鹿沢65番地3 宍粟防災センター内・電話0790-62-5530・担当 健康福祉部 子育て支援課 0790-63-3176）：宍粟市「出会いサポートセンター ウェブサイトをリニューアル」（2023年12月28日更新）
// ・宍粟市社会福祉協議会の公式サイトは「ホームページリニューアル準備中」（来春公開を目指す）の1ページのみで、センターのページ（shiso-wel.or.jp/deai/）は2026-12-05に503応答
// ・はばタン会員登録手数料の全額助成（宍粟市に住民登録がある20歳以上39歳以下の未婚の人・令和6年4月以降に未受給・市税等の滞納なし・申請フォームまたは窓口・
//   本人確認書類とデジタル会員証の画像・申請期限は会員登録を行った年度の3月31日）：宍粟市「オンライン婚活を応援 はばタン会員登録手数料を助成」（2024年7月17日更新）
// ・令和8年度のはばタン会員登録料の補助自治体9市町（宍粟市は「登録料 5,000円全額補助」）・センターの連絡先と営業時間：ひょうご出会いサポートセンター お知らせ（2026年8月24日）
// ・はばタン会員登録者3,351人（男性1,920人・女性1,431人）：同センター「はばタン会員TOP」。入会条件（20歳以上の独身・県内在住在勤など）：同「よくあるご質問」
// ・宍粟市結婚新生活支援事業補助金（令和8年1月1日以降に婚姻届・夫婦ともに39歳以下・合計所得500万円未満・講座受講等の要件・夫婦両名29歳以下は最大60万円／それ以外は最大30万円・
//   対象期間 令和8年4月1日〜令和9年3月31日の支払い・申請期限 令和9年3月31日・原則郵送不可・賃料分は上半期分10月／下半期分4月に支給予定）：
//   宍粟市「新婚カップルの新生活を応援 最大60万円を助成」（2026年4月1日更新）と令和8年度チラシ（PDF）
// ・令和7年度の実施計画（事業開始年度 令和3年度・総事業費6,000,000円・新規11世帯（うち夫婦ともに29歳以下8世帯）＋継続2世帯の見込み・令和6年度の申請世帯数見込み13世帯（12月まで実績10世帯））：
//   宍粟市 地域少子化対策重点推進交付金 実施計画書（令和6年度補正分・結婚新生活支援事業）（PDF）
// ・県内の結婚新生活支援事業の実施市町（令和7年度26市町・宍粟市を含む。令和3〜6年度の一覧にも宍粟市を含む）：兵庫県「結婚に伴う新生活支援事業について」（2026年1月27日更新）
// ・西播磨縁結び事業（西播磨縁結び推進員・西播磨結婚応援企業 宍粟市10団体（2025年12月1日現在）・フリーペーパー年2回各4,000部・配布先に西播磨出会いサポートセンター）：
//   兵庫県西播磨県民局「“結婚っていいな！”西播磨縁結び事業」（2026年11月17日更新）
// ・宍粟市内で開かれた婚活イベント3件（2026年1月17日 卓球婚活／3月7日 縁むすび森コン／11月3日 森のアフタヌーンティ）と、たつの市・上郡町の回の居住地優先条件：
//   ひょうご出会いサポートセンター イベント情報（西播磨）のフィード（2026-12-05 取得、掲載30件）と各イベントの掲載内容
// ・2019〜2025年の婚姻件数・出生数（宍粟市・兵庫県）、2025年の婚姻件数・離婚件数（姫路市・たつの市・宍粟市・佐用町・神河町）：
//   厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（28兵庫県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年）。減少率は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（宍粟市・兵庫県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・宍粟市の公式サイトで確認した範囲（目的別「結婚・離婚」、子育て支援課の婚活ページ、移住・定住サイトの掲載ページ）に、結婚祝い金の案内はなかった
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.shiso.lg.jp";
const KONKATSU = `${CITY}/soshiki/kenkofukushi/kosodateshien/tantojoho/konkatsu`;
const CITY_DEAI_URL = `${KONKATSU}/deai.html`;
const CITY_HABATAN_URL = `${KONKATSU}/12403.html`;
const CITY_SHINSEIKATSU_URL = `${KONKATSU}/12377.html`;
const CITY_CHIRASHI_PDF = `${CITY}/material/files/group/89/R8kekkonshinseikatsu_chirashi.pdf`;
const CITY_PLAN_PDF = `${CITY}/material/files/group/89/R7kekkonkeikaku.pdf`;
const CITY_TEIJU_KURASHI_URL = `${CITY}/teiju/kurashi.html`;
const SHAKYO_URL = "https://www.shiso-wel.or.jp/";
const PREF_SHINSEIKATSU_URL = "https://web.pref.hyogo.lg.jp/kf11/kekkonnshien.html";
const PREF_NISHI_URL = "https://web.pref.hyogo.lg.jp/whk02/kekkon/index.html";
const HABATAN_TOP_URL = "https://habatan-hyogo.jp/pages/habatan_top";
const HABATAN_SUBSIDY_URL =
  "https://habatan-hyogo.jp/blogs/news-topics/%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6-%E3%81%AF%E3%81%B0%E3%82%BF%E3%83%B3%E4%BC%9A%E5%93%A1%E7%99%BB%E9%8C%B2%E6%96%99-%E8%A3%9C%E5%8A%A9%E9%87%91%E3%81%AE%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B";
const HABATAN_NISHI_URL = "https://habatan-hyogo.jp/blogs/event/tagged/%E8%A5%BF%E6%92%AD%E7%A3%A8";
const EV = "https://habatan-hyogo.jp/blogs/event/";
const EV_SHISO_0117 = `${EV}%E5%85%B5%E5%BA%AB%E7%9C%8C%E4%B8%BB%E5%82%AC-%E5%88%9D%E5%BF%83%E8%80%85%E3%81%A7%E3%82%82%E6%A5%BD%E3%81%97%E3%82%81%E3%82%8B-%E5%8D%93%E7%90%83%E5%A9%9A%E6%B4%BB-in-%E5%AE%8D%E7%B2%9F%E5%B8%82-1-17-%E5%9C%9F`;
const EV_SHISO_0307 = `${EV}%E5%AE%8D%E7%B2%9F%E5%B8%82%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88-3-7-%E5%9C%9F-%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85`;
const EV_SHISO_1103 = `${EV}%E5%AE%8D%E7%B2%9F%E5%B8%82%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88-11-3-%E7%A5%9D-%E7%81%AB-%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85`;
const EV_TATSUNO_0131 = `${EV}%E3%81%9F%E3%81%A4%E3%81%AE%E5%B8%82-%E3%81%B2%E3%82%87%E3%81%86%E3%81%94%E5%87%BA%E4%BC%9A%E3%81%84%E3%82%B5%E3%83%9D%E3%83%BC%E3%83%88%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC%E5%87%BA%E5%BC%B5%E7%99%BB%E9%8C%B2%E4%BC%9A-%E5%A9%9A%E6%B4%BB%E3%82%BB%E3%83%9F%E3%83%8A%E3%83%BC-1-31-%E6%97%A5-%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85`;
const EV_KAMIGORI_1012 = `${EV}%E9%A4%8A%E7%88%B6%E5%B8%82%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88-11-21-%E5%9C%9F-%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85-backup`;
const EV_TATSUNO_1212 = `${EV}%E3%81%9F%E3%81%A4%E3%81%AE%E5%B8%82%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88-12-12-%E5%9C%9F-%E3%81%AE%E3%81%94%E6%A1%88%E5%86%85`;
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503620";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981484";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（28兵庫県）から転記（各年・件数）
const trend = [
  { year: 2019, shiso: 124, shisoBirth: 176, hyogo: 25109 },
  { year: 2020, shiso: 99, shisoBirth: 174, hyogo: 21964 },
  { year: 2021, shiso: 104, shisoBirth: 155, hyogo: 20938 },
  { year: 2022, shiso: 103, shisoBirth: 177, hyogo: 20844 },
  { year: 2023, shiso: 71, shisoBirth: 126, hyogo: 19629 },
  { year: 2024, shiso: 61, shisoBirth: 143, hyogo: 19676 },
  { year: 2025, shiso: 58, shisoBirth: 119, hyogo: 19734 },
];

// 同 2025年 宍粟市と隣接する市町（件数）
const neighbors = [
  { area: "姫路市", marriage: 2218, divorce: 844 },
  { area: "たつの市", marriage: 170, divorce: 98 },
  { area: "宍粟市", marriage: 58, divorce: 34 },
  { area: "佐用町", marriage: 21, divorce: 13 },
  { area: "神河町", marriage: 15, divorce: 11 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", sM: "78.5%", sF: "64.5%", hM: "71.3%", hF: "62.7%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", sM: "49.5%", sF: "32.8%", hM: "44.5%", hF: "34.7%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", sM: "37.2%", sF: "23.0%", hM: "32.3%", hF: "23.8%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", sM: "29.7%", sF: "18.0%", hM: "27.2%", hF: "19.8%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", sM: "25.2%", sF: "12.9%", hM: "24.5%", hF: "17.5%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 宍粟市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [478, 362, 337];
const unmarriedFemale = [338, 242, 193];

// ひょうご出会いサポートセンター イベント情報（西播磨）に掲載された、宍粟市内で開かれた婚活イベント（2026-12-05 時点・いずれも終了）
const events = [
  {
    date: "2026年1月17日（土）",
    url: EV_SHISO_0117,
    name: "初心者でも楽しめる 卓球婚活 in 宍粟市（兵庫県主催・スポニックパーク一宮 総合体育館）",
    terms: "25〜40歳の独身男女・男女各12名程度（応募多数の場合は抽選）。参加費は男女とも無料",
  },
  {
    date: "2026年3月7日（土）",
    url: EV_SHISO_0307,
    name: "宍粟で出会う縁むすび森コン（主催 兵庫県宍粟市・兵庫県立国見の森公園）",
    terms: "男性は30代〜40代で宍粟市在住の独身の方、女性は30代〜40代の独身の方（居住地不問）・男女各10名。参加費は男女とも2,000円",
  },
  {
    date: "2026年11月3日（火・祝）",
    url: EV_SHISO_1103,
    name: "大人の休日×恋活 森のアフタヌーンティ（兵庫県立国見の森公園）",
    terms: "26歳〜45歳ぐらいの独身男女・各12名（宍粟市在住の方を優先・応募多数の場合は抽選）。参加費2,800円",
  },
];

export const metadata: Metadata = {
  title: "宍粟市で婚活する方へ｜はばタン登録料の全額助成・新婚補助最大60万円・婚姻件数は2025年58件",
  description:
    "宍粟市は社会福祉協議会に委託した「宍粟市出会いサポートセンター」（登録無料）を設け、20〜39歳の市民にはばタン会員登録料5,000円を全額助成しています。最大60万円の新婚補助、婚姻件数（2025年58件）、未婚率、民間との費用差を公式情報で整理しています。",
  alternates: { canonical: "/knowledge/shiso/" },
};

const faqs = [
  {
    q: "宍粟市に市の結婚相談窓口はありますか？",
    a: "宍粟市は、宍粟市社会福祉協議会に委託して「宍粟市出会いサポートセンター」を運営しています。相談員による結婚相談のほか、婚活イベントや婚活セミナーを行っており、会員登録は無料です。所在地は宍粟市山崎町鹿沢65番地3（宍粟防災センター内）、電話番号は0790-62-5530です（宍粟市の案内ページ、2023年12月28日更新）。社会福祉協議会の公式サイトは2026年12月5日時点でリニューアル準備中のため、登録条件や開設日時は電話でご確認ください。",
  },
  {
    q: "ひょうご出会いサポートセンターの登録料に宍粟市の助成はありますか？",
    a: "あります。宍粟市に住民登録がある20歳以上39歳以下の未婚の方（事実婚の状況にある方を除く）で、令和6年4月以降にこの補助金を受けておらず、市税等の滞納がない方は、はばタン会員の登録手数料（5,000円）の全額助成を受けられます。申請は市の申請フォームまたは子育て支援課の窓口で行い、本人確認書類とセンターの「デジタル会員証」の画像が必要です。申請期限は、会員登録を行った年度の3月31日です。",
  },
  {
    q: "宍粟市の結婚新生活支援事業補助金はいくらですか？",
    a: "令和8年1月1日以降に婚姻届を提出し、夫婦ともに婚姻日の年齢が39歳以下で、夫婦の前年の合計所得が500万円未満の世帯などが対象です。夫婦両名が29歳以下の場合は1世帯あたり最大60万円、それ以外の場合は最大30万円です。令和8年度からは、ライフデザイン支援講座やプレコンセプションケアに関する講座など、いずれかの講座等を夫婦ともに受講または実施していることも要件になりました。申請期限は令和9年3月31日で、原則として郵送では申請できません。",
  },
  {
    q: "宍粟市で婚活イベントは開かれていますか？",
    a: "ひょうご出会いサポートセンターのイベント情報には、2026年に宍粟市内で開かれた婚活イベントとして、1月17日の卓球婚活（兵庫県主催・参加無料）、3月7日の「宍粟で出会う縁むすび森コン」（宍粟市主催・2,000円）、11月3日の「森のアフタヌーンティ」（2,800円）の3件が掲載されています（いずれも終了）。たつの市・上郡町・佐用町など近隣の催しでも、宍粟市在住・在勤の方を優先する回があります。",
  },
  {
    q: "宍粟市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、宍粟市の婚姻件数は2025年が58件で、2019年の124件から約53.2%減っています（当サイト算出）。同じ期間の兵庫県全体の減少率は約21.4%で、宍粟市の減り方は県全体より大きくなっています。市の規模が小さく年ごとの増減もあるため、傾向は目安としてご覧ください。",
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
  headline: "宍粟市で婚活する方へ：宍粟市出会いサポートセンターとはばタン会員登録料の助成、新婚世帯の住居費補助、婚姻件数と未婚率、民間の結婚相談所との比較",
  description:
    "宍粟市の結婚支援（宍粟市出会いサポートセンター・はばタン会員登録手数料の全額助成・市内の婚活イベント）、結婚新生活支援事業補助金、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、西播磨の取組、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-05",
  dateModified: "2026-12-30",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shiso/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "宍粟市の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/shiso/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeShiso() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const shisoDrop = (((first.shiso - last.shiso) / first.shiso) * 100).toFixed(1);
  const hyogoDrop = (((first.hyogo - last.hyogo) / first.hyogo) * 100).toFixed(1);
  const perMonth = (last.shiso / 12).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "宍粟市の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          宍粟市で婚活する方へ：宍粟市出会いサポートセンターとはばタン会員登録料の助成、新婚世帯の住居費補助、婚姻件数と未婚率、民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月30日（2027年1月31日の出張登録会とセミナーをひょうご出会いサポートセンター公式サイトで確認して追加）。前回更新: 2026年12月29日（終了した催しの表記を更新）。前回更新: 2026年12月5日（宍粟市の各ページと実施計画書、兵庫県・西播磨県民局のページ、ひょうご出会いサポートセンターのお知らせとイベント情報は、同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から転記・算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />宍粟市は、市の出会いサポートセンター（登録無料）と、県のはばタン会員登録料の全額助成を用意しています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市が宍粟市社会福祉協議会に委託する<strong>「宍粟市出会いサポートセンター」は会員登録無料</strong>で、相談員による結婚相談、婚活イベント、婚活セミナーを行っています（電話 0790-62-5530）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>県の<Link href="/knowledge/hyogo-deai/" className="text-[#A08447] underline">ひょうご出会いサポートセンター</Link>の<strong>はばタン会員登録手数料（5,000円）は、市内在住の20〜39歳の未婚の方なら全額助成</strong>の対象です。令和8年度に登録料を補助している県内9市町の一つです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、新居の家賃・購入費・リフォーム費や引越費用に<strong>最大60万円</strong>（夫婦両名が29歳以下の場合。39歳以下は最大30万円）の結婚新生活支援事業補助金があります。結婚祝い金の案内は、市の公式サイトでは確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>宍粟市の婚姻件数は2025年が<strong>{last.shiso}件</strong>で、2019年の{first.shiso}件から<strong>約{shisoDrop}%減少</strong>しました（兵庫県全体は約{hyogoDrop}%減・当サイト算出）。30〜34歳男性の未婚率は49.5%で、県（44.5%）より高い水準です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>担当者による紹介や交際中の助言を重視する場合は民間の結婚相談所が選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">宍粟市の結婚支援の全体像</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              宍粟市の結婚に関する支援は、健康福祉部 子育て支援課（電話 0790-63-3176）が担当しています。市の公式サイトに掲載されている事業と、宍粟市から利用できる県・西播磨地域の取組を、当サイトが2026年12月5日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>事業</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>宍粟市出会いサポートセンター</td><td className={td}>市が宍粟市社会福祉協議会に委託して運営。相談員による結婚相談、婚活イベント、婚活セミナー。個人会員・団体会員・協賛団体を随時募集（会員登録無料）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>はばタン会員登録手数料の助成</td><td className={td}>県のひょうご出会いサポートセンターの「はばタン会員」の登録手数料を全額助成（市内在住の20〜39歳の未婚の方）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市内の婚活イベント</td><td className={td}>2026年は市主催の「縁むすび森コン」、県主催の卓球婚活などが市内で開催（下の表を参照）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚新生活支援事業補助金</td><td className={td}>新婚世帯の住居費・引越費用を最大60万円まで助成（令和3年度から実施）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>西播磨縁結び事業（兵庫県西播磨県民局）</td><td className={td}>縁結び推進員による結婚相談・引き合わせ、「西播磨結婚応援企業」の登録（宍粟市内は10団体、2025年12月1日現在）、結婚支援情報フリーペーパー「一緒に暮らそう。西播磨。」（年2回・各4,000部）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              宍粟市出会いサポートセンターの所在地は宍粟市山崎町鹿沢65番地3（宍粟防災センター内、社会福祉協議会 山崎支部内）です。市の案内ページでは、センターのウェブサイトが令和3年3月にリニューアルされたと紹介されていますが、2026年12月5日時点で社会福祉協議会の公式サイトは「ホームページリニューアル準備中」（来春公開を目指す）の1ページのみとなっており、センターのページを開くことはできませんでした。登録条件や相談日時は、センターへ電話でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_DEAI_URL} {...ext}>宍粟市「出会いサポートセンター ウェブサイトをリニューアル」（2023年12月28日更新）</a>・<a href={SHAKYO_URL} {...ext}>宍粟市社会福祉協議会 公式サイト</a>・<a href={CITY_PLAN_PDF} {...ext}>宍粟市 地域少子化対策重点推進交付金 実施計画書（結婚新生活支援事業）</a>・<a href={PREF_NISHI_URL} {...ext}>兵庫県西播磨県民局「“結婚っていいな！”西播磨縁結び事業」（2026年11月17日更新）</a>（いずれも2026年12月5日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">はばタン会員登録手数料の全額助成</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              宍粟市は「結婚して宍粟市に住みたい」方の婚活を応援するため、ひょうご出会いサポートセンターの「はばタン会員」（お見合い有料会員）の登録手数料の全額を助成しています。はばタン会員は、スマートフォンで会員を検索してお見合いを申し込む仕組みで、登録手数料は年5,000円です。令和7年度実績の登録者は3,351人（男性1,920人・女性1,431人）です。センターの料金・入会条件・活動の流れは、当サイトの<Link href="/knowledge/hyogo-deai/" className="text-[#A08447] underline">ひょうご出会いサポートセンターの解説</Link>で整理しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象者</td><td className={td}>次のすべてを満たす方：宍粟市に住民登録がある20歳以上39歳以下の未婚の方（事実婚の状況にある方を除く）／令和6年4月以降にこの補助金を受けていない方／市税等の滞納がない方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>助成額</td><td className={td}>はばタン会員の登録手数料の全額（センターの一覧では「登録料 5,000円全額補助」）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請方法</td><td className={td}>市の補助金申請フォーム、または子育て支援課の窓口（紙の申請書も可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>必要なもの</td><td className={td}>本人確認書類（運転免許証・マイナンバーカードなど）の画像、ひょうご出会いサポートセンターの「デジタル会員証」の画像、振込先口座の情報</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請期限</td><td className={td}>会員登録を行った年度の末日（3月31日）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              センターが公表している令和8年度の補助自治体の一覧では、姫路市・加古川市・西脇市・高砂市は「登録料・更新料」、宍粟市は「登録料」と記載されています。市の要件にも「令和6年4月以降でこの補助金を受けていない人」とあるため、2年目以降の更新料が助成の対象になるかどうかは、申請前に子育て支援課へご確認ください。なお、センターの入会条件は20歳以上で、40歳以上の方も入会できますが、市の助成の対象は39歳以下です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_HABATAN_URL} {...ext}>宍粟市「オンライン婚活を応援 はばタン会員登録手数料を助成」（2024年7月17日更新）</a>・<a href={HABATAN_SUBSIDY_URL} {...ext}>ひょうご出会いサポートセンター お知らせ「令和8年度 はばタン会員登録料 補助金のお知らせ」（2026年8月24日）</a>・<a href={HABATAN_TOP_URL} {...ext}>同「はばタン会員TOP」</a>（いずれも2026年12月5日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">2026年に宍粟市内で開かれた婚活イベント</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              ひょうご出会いサポートセンターのイベント情報（西播磨）に掲載されていた30件（2025年2月20日〜2026年11月27日掲載）のうち、2026年に宍粟市内で開かれた婚活イベントは次の3件です（2026年12月5日時点でいずれも終了）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>開催日</th><th className={th}>名称・主催・会場</th><th className={th}>対象・定員・参加費</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.date} className="border-t border-[#E5DCCF] align-top"><td className={td}>{e.date}</td><td className={td}><a href={e.url} {...ext}>{e.name}</a></td><td className={td}>{e.terms}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              3月7日の「縁むすび森コン」は宍粟市の主催で、問い合わせ先は宍粟くらし移住支援舎と案内されていました。11月3日の回は、掲載ページの本文に主催者の記載がありませんでした。このほか、近隣の市町の催しにも宍粟市の方が優先される回があります。2026年12月12日にたつの市で募集された「恋活学活」は、佐用町企画防災課などが主催し、たつの市・宍粟市・上郡町が後援する播磨科学公園都市圏域定住自立圏事業で、20代・30代の独身男女のうち佐用町・たつの市・宍粟市・上郡町に在住・在勤の方が優先されます（開催日を過ぎています）。10月12日に上郡町が主催した回も、同じ4市町の在住・在勤者が優先とされていました。
            </p>
            <p>
              2027年1月31日（日）には、たつの市役所 多目的ホールで<strong>「ひょうご出会いサポートセンター出張登録会＋婚活セミナー」</strong>が開かれます。登録会は要予約（男性13時から・女性15時から、所要約1時間、申込締切1月27日）で、たつの市主催の婚活セミナーは予約不要です。参加費はいずれも無料で、出張登録会に参加すると、登録の要件であるZoom面談が免除されます。2026年12月30日時点で、センターのイベント情報に宍粟市内で開かれる2027年1月・2月の催しは掲載されていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HABATAN_NISHI_URL} {...ext}>ひょうご出会いサポートセンター イベント情報（西播磨）</a>と上表の各ページ・<a href={EV_TATSUNO_1212} {...ext}>「たつの市イベント（12/12（土）のご案内）」</a>・<a href={EV_KAMIGORI_1012} {...ext}>「上郡町イベント（10/12（月・祝）のご案内）」</a>（いずれも2026年12月5日確認）・<a href={EV_TATSUNO_0131} {...ext}>「【たつの市】出張登録会＋婚活セミナー（1/31（日）のご案内）」</a>（2026年12月30日確認）。件数はフィードに掲載されていた記事を当サイトが数えたもので、センターに掲載されていない催しは含まれません。次回以降の予定は、宍粟市出会いサポートセンターやセンターのイベント情報でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚新生活支援事業補助金（最大60万円）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目（令和8年度）</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>上限額</td><td className={td}>夫婦両名が29歳以下の場合は1世帯あたり最大60万円、それ以外の場合は最大30万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象世帯</td><td className={td}>令和8年1月1日以降に婚姻届を提出し、夫婦ともに婚姻日の年齢が39歳以下／申請時に夫婦ともに市内に住民登録／夫婦の合計所得（前年分）が500万円未満（奨学金を返還している場合は年間返済額を控除可）／市税等の滞納がない／過去にこの補助金や国の住宅取得に係る補助金を受けていない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>講座等の要件</td><td className={td}>夫婦ともに次のいずれかを受講または実施：ライフデザイン支援講座／プレコンセプションケアに関する講座／医療機関等への妊娠・出産に関する相談／共家事・共育て講座（共家事・共育て講座は、主として家事や育児に従事していない方のみの受講でも可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>令和8年4月1日〜令和9年3月31日に支払った、市内の住宅の取得費・リフォーム費、賃料・敷金・礼金・共益費・仲介手数料など、引越業者や運送業者に支払った引越費用（住宅手当・引越費用の支給を受けた場合はその額を除く）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請先・期限</td><td className={td}>子育て支援課（市役所北庁舎3階）。令和9年3月31日まで。原則として郵送不可</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              賃貸住宅の場合、入居時の費用は審査完了後1か月以内を目途に、月額賃料分は4〜9月分が10月、10〜3月分が翌年4月に支給される予定です。市の令和7年度の実施計画書では、事業開始は令和3年度、総事業費は600万円で、新規11世帯（うち夫婦ともに29歳以下が8世帯）と継続2世帯の申請を見込んでいます。令和6年度の申請世帯数は13世帯の見込み（12月までの実績10世帯）と記載されています。兵庫県が公表している結婚新生活支援事業の実施市町の一覧でも、宍粟市は令和3年度から令和7年度まで毎年度含まれています。
            </p>
            <p>
              なお、市の移住・定住サイト「宍粟の森林の家族時間」の「森林の暮らし」のページでは、この事業へのリンクが「最大30万円まで」と表示されていますが（2026年12月5日時点）、令和8年度の案内ページとチラシでは、夫婦両名が29歳以下の場合の上限は60万円です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SHINSEIKATSU_URL} {...ext}>宍粟市「新婚カップルの新生活を応援 最大60万円を助成」（2026年4月1日更新）</a>・<a href={CITY_CHIRASHI_PDF} {...ext}>令和8年度 宍粟市結婚新生活支援事業補助金チラシ（PDF）</a>・<a href={CITY_PLAN_PDF} {...ext}>宍粟市 地域少子化対策重点推進交付金 実施計画書（令和6年度補正分・令和7年度実施）</a>・<a href={PREF_SHINSEIKATSU_URL} {...ext}>兵庫県「結婚に伴う新生活支援事業について」（2026年1月27日更新）</a>・<a href={CITY_TEIJU_KURASHI_URL} {...ext}>宍粟市「森林の暮らし」</a>（いずれも2026年12月5日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">宍粟市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）の市区町村別の表から、宍粟市と兵庫県の婚姻件数、宍粟市の出生数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>宍粟市 婚姻件数</th><th className={th}>宍粟市 出生数</th><th className={th}>兵庫県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.shiso}件</td><td className={td}>{t.shisoBirth}人</td><td className={td}>{t.hyogo.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              宍粟市の婚姻件数は2019年の{first.shiso}件から2025年の{last.shiso}件へ、約{shisoDrop}%減りました。同じ期間の兵庫県全体の減少率は約{hyogoDrop}%です（いずれも当サイト算出）。2025年の{last.shiso}件は、1か月あたり約{perMonth}件に相当します。2021年・2022年は100件台を保っていましたが、2023年に71件へ減り、その後も減少が続いています。件数が少ないため年ごとの増減が大きく、減少の理由もこの統計からは断定できません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>隣接する市町（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {neighbors.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{v.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（28兵庫県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月5日確認）。減少率と1か月あたりの件数は当サイトが算出したものです。人口千人当たりの婚姻率は掲載していません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">宍粟市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>宍粟市 男性</th><th className={th}>宍粟市 女性</th><th className={th}>兵庫県 男性</th><th className={th}>兵庫県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.sM}</td><td className={td}>{c.sF}</td><td className={td}>{c.hM}</td><td className={td}>{c.hF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。宍粟市の男性は25〜49歳のどの年代も兵庫県より未婚率が高く、30〜34歳で49.5%（兵庫県44.5%・全国47.4%）、35〜39歳で37.2%（同32.3%・34.5%）です。一方、女性は25〜29歳（64.5%）を除き兵庫県より低く、30〜34歳で32.8%（兵庫県34.7%・全国35.2%）です。
            </p>
            <p>
              宍粟市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。同じ年代の人口そのものも男性が多くなっています（25〜29歳で男性609人・女性524人）。市内だけでお相手を探すと選択肢が限られやすいため、市の出会いサポートセンターに加えて、県全体の会員から探せるはばタン会員（市の助成対象）や、近隣市町の催し、オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係別人口（e-Stat）</a>（2026年12月5日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>宍粟市出会いサポートセンター</td><td className={td}>会員登録無料（イベント・セミナーの参加費は回ごとに確認が必要）</td><td className={td}>相談員による結婚相談、婚活イベント・婚活セミナー</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/hyogo-deai/" className="text-[#A08447] underline">ひょうご出会いサポートセンター（はばタン会員）</Link></td><td className={td}>登録手数料5,000円/年。市内在住の20〜39歳の未婚の方は、市の助成で登録手数料の全額が戻る</td><td className={td}>スマートフォンで会員を検索・AIによる紹介、お見合いはカフェやオンライン</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              宍粟市にお住まいの20〜39歳の方は、市のセンターとはばタン会員を、登録料の自己負担なしで併用できます。担当者との継続的な面談や交際中の細かな助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。宍粟市からは、姫路方面や神戸方面の結婚相談所、自宅から活動できるオンライン型の結婚相談所も選択肢になります。各社の料金は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、<a href={CITY_DEAI_URL} {...ext}>宍粟市「出会いサポートセンター」</a>・<a href={CITY_HABATAN_URL} {...ext}>宍粟市「はばタン会員登録手数料を助成」</a>・<a href={HABATAN_TOP_URL} {...ext}>ひょうご出会いサポートセンター「はばタン会員TOP」</a>で2026年12月5日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/hyogo-deai/" className={pill}>ひょうご出会いサポートセンター（兵庫県）</Link>
            <Link href="/knowledge/ono/" className={pill}>小野市の結婚相談・婚活支援</Link>
            <Link href="/knowledge/toyooka/" className={pill}>豊岡市の婚活（omiai事業・Hapimari）</Link>
            <Link href="/knowledge/kakogawa/" className={pill}>加古川市の婚活（婚活支援補助金）</Link>
            <Link href="/knowledge/miki/" className={pill}>三木市の婚活（みきで愛サポートセンター）</Link>
            <Link href="/area/kobe/" className={pill}>神戸の結婚相談所</Link>
            <Link href="/compare/online/" className={pill}>オンライン型の結婚相談所</Link>
            <Link href="/knowledge/inabe/" className={pill}>いなべ市の婚活支援</Link>
            <Link href="/knowledge/kurobe/" className={pill}>黒部市の婚活支援</Link>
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

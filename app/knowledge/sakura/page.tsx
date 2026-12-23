import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-02 確認）。
// ・佐倉市の結婚相談（市の結婚相談員による無料相談・毎月3回・ミレニアムセンター佐倉3階相談室・原則 第2木曜日／第3日曜日／最終土曜日・10時〜15時（正午〜13時休憩）・令和6年4月からの予約制・電話予約のみ・相談日 043-483-3084／相談日以外 043-484-6128・omiai@city.sakura.lg.jp・必要書類・電話相談不可・本人のみ・相談日は「こうほう佐倉」毎月15日号で確認）：佐倉市「結婚相談」（ページ番号3430・2026年9月14日更新）
// ・紹介の流れ（プロフィールカード・紹介は1人ずつ・お見合いは相談室・婚約成立で登録取下げ）、書類の有効期間3年、登録できる方（結婚しても佐倉市に住み続けたい・結婚したら佐倉市に住みたい方で、相談日に来所できる方）、ミレニアムセンター佐倉の所在地（宮前3-4-1）：同「結婚相談ご案内」（PDF）
// ・令和8年度の婚活イベント第1弾〜第3弾（日時・会場・内容・参加費・対象と定員・申込期間・抽選の優先順位）、第1弾9組・第2弾6組のカップル成立、令和7年度の133名参加・16組成立：佐倉市「婚活支援事業」（ページ番号15842・ページ上の更新日表示は2022年10月31日）
// ・第1弾〜第3弾の当日参加者数（52名・51名・39名）とカップル成立数（9組・6組・6組）：佐倉市婚活支援協議会の開催報告（2026年7月15日・10月1日・11月25日掲載）
// ・第4弾「出会いを結ぶミニパーティー」（2027年1月23日・ウィシュトンホテル・ユーカリ・男性6,000円／女性4,000円・25〜50歳の独身男女各20名・申込 2026年12月14日〜2027年1月3日必着・登録無料）：同協議会 お知らせ（2026年12月2日掲載）
// ・令和8年度の年4回開催予定と令和7年度実績（全3回・133名・16組）、一昨年度の参加者1組の成婚報告：同協議会「令和8年度 婚活イベント開催について」（2026年5月12日）
// ・協議会の構成（佐倉市役所・佐倉商工会議所・佐倉青年会議所・佐倉市社会福祉協議会・JA千葉みらい・佐倉市観光協会）・事務局：同協議会「佐倉市婚活支援協議会とは」
// ・登録無料・イベントは実費・登録年齢 原則25〜50歳（51歳で自動解除）・登録方法：同協議会「よくある質問」「初めての方へ」
// ・平成23年度の協議会設置・令和6年12月末までに198組のカップル成立・19組の成婚報告・令和8年度事業費705,000円・年4回 定員220人・民間事業者による伴走型支援・結婚相談への登録案内・KPI：佐倉市「令和8年度地域少子化対策重点推進交付金 実施計画書」（佐倉市結婚支援事業、市民部自治人権推進課）
// ・令和8年度佐倉市結婚新生活支援事業（上限30万円／夫婦ともに29歳以下60万円・婚姻 令和8年1月1日〜令和9年3月31日・39歳以下・所得500万円未満・4講座のいずれか・対象経費・対象外経費・予算額6,600,000円・申請期間 令和8年4月30日〜令和9年3月31日・住宅課窓口・郵送不可・043-484-6168）：佐倉市「令和8年度佐倉市結婚新生活支援事業について」（ページ番号2843・2026年4月23日更新）
// ・同事業の開始年度（平成29年度）・過去の実績（令和元年度6件〜令和6年度20件・令和7年度14件見込）・令和8年度の申請見込14世帯・佐倉市の婚姻件数445件・婚姻率2.69（R5年）：同ページ掲載の実施計画書（PDF）
// ・佐倉市が令和8年度に交付金を活用する事業（佐倉市結婚新生活支援事業・佐倉市結婚支援事業・佐倉市咲くまるこそだて応援事業）、結婚新生活支援を実施する県内30市町村：千葉県「令和8年度地域少子化対策重点推進交付金」（2026年8月27日更新）
// ・千葉県の令和8年度の県事業（ライフデザインセミナー・千葉県広域連携婚活支援事業 等）：千葉県「地域少子化対策重点推進交付金の活用について」（2026年9月24日更新）
// ・令和5年・令和6年の婚姻件数・婚姻率・離婚件数・離婚率（佐倉市・近隣市町・印旛保健所管内・千葉県）：千葉県「令和6年千葉県衛生統計年報（人口動態調査）」（2026年2月27日更新）・「令和5年…」（2025年4月23日更新）第2-1表
// ・年齢別未婚者数・配偶関係不詳（佐倉市・千葉県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・佐倉市内の相談所：当サイトの相談所データベース data-agencies-chiba.json（Googleマップの公開情報、2026年9月2日取得）で所在地が佐倉市の1件。料金・評点は掲載しない
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const CITY = "https://www.city.sakura.lg.jp";
const CITY_SOUDAN_URL = `${CITY}/soshiki/jichijinkensuishinka/192/3430.html`;
const CITY_SOUDAN_PDF = `${CITY}/material/files/group/16/leaflet.pdf`;
const CITY_KONKATSU_URL = `${CITY}/soshiki/jichijinkensuishinka/192/15842.html`;
const CITY_KONKATSU_PLAN_PDF = `${CITY}/material/files/group/16/R8konkatukouhukin.pdf`;
const CITY_SHINSEIKATSU_URL = `${CITY}/soshiki/jutakuka/103/2843.html`;
const CITY_SHINSEIKATSU_PLAN_PDF = `${CITY}/material/files/group/46/kekonsinsekatuziskeikau.pdf`;
const KYOGIKAI_URL = "https://www.sakura-konkatu.jp/";
const KYOGIKAI_ABOUT_URL = "https://www.sakura-konkatu.jp/about_sakurakonkatsu/";
const KYOGIKAI_FAQ_URL = "https://www.sakura-konkatu.jp/question/";
const KYOGIKAI_BEGINNER_URL = "https://www.sakura-konkatu.jp/beginner/";
const PREF_R8_LIST_URL = "https://www.pref.chiba.lg.jp/kosodate/shoshikataisaku/r8sicyousonzigyou.html";
const PREF_KOUFUKIN_URL = "https://www.pref.chiba.lg.jp/kosodate/syousikakouhukin.html";
const PREF_NENPOU_R6_URL = "https://www.pref.chiba.lg.jp/kenshidou/toukeidata/kakushukousei/eisei/r06-nenpou-1zinkou.html";
const PREF_NENPOU_R5_URL = "https://www.pref.chiba.lg.jp/kenshidou/toukeidata/kakushukousei/eisei/r05-nenpou-1zinkou.html";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 千葉県「令和6年千葉県衛生統計年報（人口動態調査）」第2-1表 から転記。率は人口千対（日本人人口）
const vital = [
  { area: "佐倉市", marriage: 448, rate: "2.7", divorce: 216, divorceRate: "1.32", prevMarriage: 445, prevRate: "2.7" },
  { area: "四街道市", marriage: 296, rate: "3.2", divorce: 172, divorceRate: "1.86", prevMarriage: 298, prevRate: "3.2" },
  { area: "八千代市", marriage: 734, rate: "3.7", divorce: 298, divorceRate: "1.50", prevMarriage: 786, prevRate: "4.0" },
  { area: "成田市", marriage: 502, rate: "4.1", divorce: 185, divorceRate: "1.50", prevMarriage: 537, prevRate: "4.3" },
  { area: "印西市", marriage: 251, rate: "2.3", divorce: 146, divorceRate: "1.35", prevMarriage: 236, prevRate: "2.2" },
  { area: "酒々井町", marriage: 65, rate: "3.4", divorce: 27, divorceRate: "1.41", prevMarriage: 49, prevRate: "2.5" },
  { area: "印旛保健所管内", marriage: 2075, rate: "3.0", divorce: 1067, divorceRate: "1.54", prevMarriage: 2083, prevRate: "3.0" },
  { area: "千葉県", marriage: 24093, rate: "4.0", divorce: 9110, divorceRate: "1.50", prevMarriage: 23251, prevRate: "3.8" },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", sM: "78.0%", sF: "68.2%", cM: "74.1%", cF: "63.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", sM: "53.8%", sF: "38.8%", cM: "48.2%", cF: "35.2%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", sM: "39.5%", sF: "27.0%", cM: "35.9%", cF: "23.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", sM: "33.6%", sF: "21.4%", cM: "30.7%", cF: "19.1%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", sM: "29.7%", sF: "19.2%", cM: "28.9%", cF: "17.1%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 佐倉市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [2450, 1918, 1666];
const unmarriedFemale = [2075, 1380, 1157];

// 佐倉市「婚活支援事業」と佐倉市婚活支援協議会の告知・開催報告から転記（2026年12月2日確認）
const events = [
  { no: "第1弾", name: "恋する準備婚活", date: "2026年7月11日（土）", venue: "佐倉市役所食堂", fee: "3,000円", cap: "第1部 25〜39歳・第2部 36〜50歳 各部 男女各16名", result: "参加52名・9組成立" },
  { no: "第2弾", name: "SAKURAものづくり婚活", date: "2026年9月26日（土）", venue: "sakuraヘルシーテラス（木野子）", fee: "2,500円", cap: "第1部 25〜39歳・第2部 36〜50歳 各部 男女各15名", result: "参加51名・6組成立" },
  { no: "第3弾", name: "パーソナルカラー婚活", date: "2026年11月21日（土）", venue: "佐倉市役所食堂", fee: "3,500円", cap: "第1部 25〜39歳・第2部 36〜50歳 各部 男女各10名", result: "参加39名・6組成立" },
  { no: "第4弾", name: "出会いを結ぶミニパーティー", date: "2027年1月23日（土）", venue: "ウィシュトンホテル・ユーカリ（ユーカリが丘）", fee: "男性6,000円／女性4,000円", cap: "25〜50歳 男女各20名", result: "申込 2026年12月14日〜2027年1月3日（必着）" },
];

// 当サイトの相談所データベース（data-agencies-chiba.json、Googleマップの公開情報 2026年9月2日取得）のうち所在地が佐倉市のもの
const dbAgencies = [
  { slug: "結婚相談所Les-lien-ユーカリが丘-1cb3", name: "結婚相談所Les lien ユーカリが丘", address: "千葉県佐倉市ユーカリが丘4丁目8-1 ウィシュトンホテル 3階 ブライダルサロン" },
];

export const metadata: Metadata = {
  title: "佐倉市の婚活｜市の無料結婚相談・年4回の婚活イベント・新生活補助最大60万円",
  description:
    "佐倉市は市の結婚相談員による無料の結婚相談を毎月3回ミレニアムセンター佐倉で行い、婚活支援協議会が年4回の婚活イベントを開いています。2027年1月23日のイベントの条件、最大60万円の結婚新生活支援、婚姻件数448件と未婚率を公式統計で整理しています。",
  alternates: { canonical: "/knowledge/sakura/" },
};

const faqs = [
  {
    q: "佐倉市の結婚相談は無料ですか？誰が利用できますか？",
    a: "佐倉市は、結婚相談員による無料の結婚相談を毎月3回、ミレニアムセンター佐倉3階の相談室で行っています。案内の資料では、登録できるのは結婚を希望する独身の方で、結婚しても佐倉市に住み続けたい方、または結婚したら佐倉市に住みたい方のうち、相談日に来所できる方とされています。ご家族など代理の方からの相談や電話による相談は受け付けていません。相談は予約制で、予約は電話（相談日は043-483-3084、相談日以外は自治人権推進課 043-484-6128）で受け付けています（2026年12月2日確認）。",
  },
  {
    q: "佐倉市の婚活イベントに参加するには何が必要ですか？",
    a: "佐倉市婚活支援協議会のイベントに初めて参加する方は、イベント利用登録が必要です。登録は無料で、登録申込書に顔写真付きの公的な本人確認書類（免許証等）の写しを添えて、窓口・郵送、またはイベント応募期間中はちば電子申請サービスで提出します。登録できる年齢は原則として男女とも25歳〜50歳で、51歳になると自動的に登録が解除されます。参加費は飲食代などの実費で、イベントごとに異なります。",
  },
  {
    q: "次の佐倉市の婚活イベントはいつですか？",
    a: "2026年12月2日時点で告知されている次回は、令和8年度第4弾「出会いを結ぶミニパーティー～ホテルで楽しむ、とっておきの時間～」です。日時は2027年1月23日（土）13時20分から、会場はウィシュトンホテル・ユーカリ（佐倉市ユーカリが丘四丁目）で、対象は25歳以上50歳以下（イベント当日現在）の独身男女各20名、参加費は男性6,000円・女性4,000円です。申込期間は2026年12月14日（月）〜2027年1月3日（日）必着で、定員を超えた場合は佐倉市内在住の農業従事者、佐倉市在住・在勤の方などを優先して抽選するとされています。",
  },
  {
    q: "佐倉市の結婚新生活支援事業の補助はいくらですか？",
    a: "令和8年度の佐倉市結婚新生活支援事業は、上限30万円、婚姻届出日に夫婦ともに29歳以下の場合は上限60万円です。対象は、令和8年1月1日から令和9年3月31日までに婚姻届が受理され、夫婦ともに39歳以下、夫婦の合計所得が500万円未満で、指定の4講座等のいずれかを受講・相談した世帯などです。対象経費は引越費用、賃貸の敷金・礼金・仲介手数料、住宅の取得・リフォーム費用で、賃料・共益費は対象外です。予算額は6,600,000円で、予算額に達した場合は期間内でも締め切るとされています。",
  },
  {
    q: "佐倉市の婚姻件数はどのくらいですか？",
    a: "千葉県の衛生統計年報によると、令和6年の佐倉市の婚姻件数は448件、婚姻率は人口千人当たり2.7で、千葉県全体（4.0）や印旛保健所管内（3.0）を下回っています。令和5年は445件・2.7でした。婚姻率は人口の年齢構成の影響も受けるため、この値だけで婚活のしやすさを判断することはできません。",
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
  headline: "佐倉市で婚活する方へ：市の無料結婚相談、婚活支援協議会のイベント、結婚新生活支援事業、婚姻率と未婚率、民間の結婚相談所との比較",
  description:
    "佐倉市の結婚相談（市の結婚相談員による無料相談）の利用条件と日程、佐倉市婚活支援協議会の令和8年度の婚活イベントと参加者数、佐倉市結婚新生活支援事業、千葉県の衛生統計年報による婚姻件数・婚姻率、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/sakura/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "佐倉市の婚活支援と結婚相談", item: "https://mu-su-bi-ba.com/knowledge/sakura/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeSakura() {
  const sakura = vital[0];
  const chiba = vital[vital.length - 1];
  const inba = vital[vital.length - 2];
  const perMonth = (sakura.marriage / 12).toFixed(0);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  const done = events.slice(0, 3);
  const r8People = done.reduce((s, e) => s + Number(e.result.match(/参加(\d+)名/)?.[1] ?? 0), 0);
  const r8Couples = done.reduce((s, e) => s + Number(e.result.match(/(\d+)組/)?.[1] ?? 0), 0);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "佐倉市の婚活支援と結婚相談" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          佐倉市で婚活する方へ：市の無料結婚相談、婚活支援協議会のイベント、結婚新生活支援事業、婚姻率と未婚率、民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月2日（佐倉市の結婚相談・婚活支援事業・結婚新生活支援事業のページと実施計画書、佐倉市婚活支援協議会のお知らせ、千葉県の交付金事業の一覧と衛生統計年報は、同日に各公式サイトで確認。未婚率は令和2年国勢調査から算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />佐倉市には、市の無料の結婚相談と、市などでつくる協議会の婚活イベントの2つの公的な窓口があります
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>佐倉市は、<strong>結婚相談員による無料の結婚相談</strong>を毎月3回、ミレニアムセンター佐倉（宮前）で行っています。登録した方どうしをプロフィールカードで紹介し、相談室でお見合いをする仕組みで、予約は電話で受け付けています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市・商工会議所・JAなどでつくる<strong>佐倉市婚活支援協議会</strong>は、令和8年度に婚活イベントを年4回予定しています（登録無料・参加費は実費）。2026年12月2日時点の次回は<strong>2027年1月23日（土）</strong>で、申込は2026年12月14日から受け付けます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和6年の佐倉市の婚姻件数は<strong>{sakura.marriage}件</strong>、婚姻率は人口千人当たり<strong>{sakura.rate}</strong>で、千葉県全体（{chiba.rate}）を下回ります。令和2年国勢調査では、25〜49歳の未婚率が男女とも千葉県・全国より高くなっています（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後の新生活には、市の<strong>結婚新生活支援事業（上限30万円、夫婦ともに29歳以下は60万円）</strong>があります。担当者による継続的な紹介や交際中の助言を重視する場合は民間の結婚相談所も選択肢で、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">佐倉市の結婚相談（市の結婚相談員による無料相談）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              佐倉市は、市民部自治人権推進課が担当する「結婚相談」で、結婚相談員による無料の相談を行っています。令和6年4月の相談分から予約制となり、予約は電話でのみ受け付けています（電子メールでの予約は不可）。当サイトでは、市の案内ページと「結婚相談ご案内」の資料を2026年12月2日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>費用</td><td className={td}>相談は無料</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相談日・時間</td><td className={td}>原則として毎月第2木曜日・第3日曜日・最終土曜日の月3回。午前10時〜午後3時（正午〜午後1時は休憩、予約優先）。日程は「こうほう佐倉」で確認（令和8年8月と令和9年2月は変則日程と案内）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>会場</td><td className={td}>ミレニアムセンター佐倉 3階 相談室（佐倉市宮前3-4-1）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録できる方</td><td className={td}>結婚を希望する独身の方で、結婚しても佐倉市に住み続けたい方、または結婚したら佐倉市に住みたい方のうち、相談日に来所できる方。本人のみ（家族など代理の方の相談・登録は不可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>必要書類</td><td className={td}>申込書、履歴書（いずれも指定用紙）、独身証明書（本籍地の市町村で3か月以内に発行）、写真2枚（3か月以内に撮影した全身と上半身）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>紹介の方法</td><td className={td}>住所・氏名を伏せたプロフィールカードを見て紹介を希望する方を本人が選び、相談員が相手方に連絡。双方が希望するとお見合い（会場は相談室）。複数を希望した場合も紹介は1人ずつ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>登録の有効期間</td><td className={td}>3年間（引き続き登録を希望する場合は申し出）。婚約が成立したら登録を取り下げ</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>予約・問合せ</td><td className={td}>相談日（相談時間内）：043-483-3084（ミレニアムセンター佐倉 相談室）／相談日以外（平日8時30分〜17時15分）：043-484-6128（自治人権推進課）。登録者の連絡用メール omiai@city.sakura.lg.jp</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の結婚相談は、お相手の候補を相談員の紹介で1人ずつ進める仕組みで、検索システムで多数の会員から探す方式ではありません。登録者数や成婚数は、2026年12月2日時点で市の公表資料から確認できませんでした。なお、相談日の掲載号について、市のページでは「こうほう佐倉」の毎月15日号、案内の資料では毎月1日発行の号と記載されています。最新の日程は市のページまたは自治人権推進課でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SOUDAN_URL} {...ext}>佐倉市「結婚相談」（2026年9月14日更新）</a>・<a href={CITY_SOUDAN_PDF} {...ext}>「結婚相談ご案内」（PDF）</a>（いずれも2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">佐倉市婚活支援協議会の婚活イベント（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              佐倉市婚活支援協議会は、地域の農業従事者などの後継者問題を背景に平成23年度に設置された団体で、佐倉市役所・佐倉商工会議所・佐倉青年会議所・佐倉市社会福祉協議会・JA千葉みらい・佐倉市観光協会で構成され、事務局は市の自治人権推進課に置かれています。市の実施計画書では、令和6年12月末までに198組のカップルが成立し、19組から成婚の報告を受けたとされています。
            </p>
            <p>
              令和7年度は全3回のイベントに133名が参加し、16組のカップルが成立しました。令和8年度は1回増やして年4回の開催を予定しており、2026年12月2日時点の開催状況と次回の告知は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>回</th><th className={th}>日時・会場</th><th className={th}>参加費</th><th className={th}>対象・定員</th><th className={th}>結果・申込</th></tr></thead>
                <tbody>
                  {events.map((e) => (
                    <tr key={e.no} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{e.no}<br />{e.name}</td>
                      <td className={td}>{e.date}<br />{e.venue}</td>
                      <td className={td}>{e.fee}</td>
                      <td className={td}>{e.cap}</td>
                      <td className={td}>{e.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              第1弾〜第3弾の参加者は合計{r8People}名、カップル成立は合計{r8Couples}組です（協議会の開催報告の値を当サイトが合計）。参加者数はキャンセル等を反映した当日の人数で、第1弾は第1部が男性16名・女性9名、第3弾は第2部が男性10名・女性9名など、部によって男女の人数に差がありました。第1弾〜第3弾は年齢別の2部制で、第4弾は25〜50歳の1部制です。
            </p>
            <p>
              参加するには、事前に協議会のイベント利用登録（無料）が必要です。登録できる年齢は原則として男女とも25歳〜50歳で、51歳になると事務局で自動的に登録が解除されます。申込者が定員を超えた場合は、佐倉市内在住の農業従事者、佐倉市在住・在勤の方などを優先して抽選するとされています。第4弾の申込期間は2026年12月14日（月）〜2027年1月3日（日）必着です（2026年12月2日時点の告知）。
            </p>
            <p>
              市の実施計画書では、令和8年度の佐倉市結婚支援事業として、協議会への交付金705,000円、婚活イベント年4回（定員220人を予定）、民間事業者によるイベント前後の個別相談・交際サポート、イベント参加者への市の結婚相談の登録案内が挙げられています。民間事業者による伴走型支援の具体的な内容や事業者名は、2026年12月2日時点で確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_KONKATSU_URL} {...ext}>佐倉市「婚活支援事業」</a>・<a href={CITY_KONKATSU_PLAN_PDF} {...ext}>佐倉市「令和8年度地域少子化対策重点推進交付金 実施計画書」（佐倉市結婚支援事業、PDF）</a>・<a href={KYOGIKAI_URL} {...ext}>佐倉市婚活支援協議会 お知らせ・開催報告（2026年5月12日・7月15日・10月1日・11月25日・12月2日掲載）</a>・<a href={KYOGIKAI_ABOUT_URL} {...ext}>同「佐倉市婚活支援協議会とは」</a>・<a href={KYOGIKAI_FAQ_URL} {...ext}>同「よくある質問」</a>・<a href={KYOGIKAI_BEGINNER_URL} {...ext}>同「初めての方へ」</a>（いずれも2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">佐倉市と周辺市町の婚姻件数・婚姻率（令和6年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              千葉県の「令和6年千葉県衛生統計年報（人口動態調査）」から、佐倉市と近隣の市町、佐倉市が属する印旛保健所管内、千葉県全体の値を転記しました。率はいずれも人口千人当たりで、右端の列は前年（令和5年）の値です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>婚姻件数</th><th className={th}>婚姻率</th><th className={th}>離婚件数</th><th className={th}>離婚率</th><th className={th}>令和5年の婚姻件数（率）</th></tr></thead>
                <tbody>
                  {vital.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage.toLocaleString("ja-JP")}件</td><td className={td}>{v.rate}</td><td className={td}>{v.divorce.toLocaleString("ja-JP")}件</td><td className={td}>{v.divorceRate}</td><td className={td}>{v.prevMarriage.toLocaleString("ja-JP")}件（{v.prevRate}）</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              佐倉市の婚姻件数{sakura.marriage}件は、1か月あたり約{perMonth}件に相当します（当サイト算出）。婚姻率{sakura.rate}は、千葉県全体（{chiba.rate}）と印旛保健所管内（{inba.rate}）を下回り、近隣では印西市（2.3）より高く、四街道市（3.2）・八千代市（3.7）・成田市（4.1）より低い水準です。令和5年も445件・2.7で、件数・率ともに大きな変化はありません。
            </p>
            <p>
              この統計からは、佐倉市の婚姻率が県平均を下回る理由を断定できません。市の実施計画書には、令和5年の婚姻件数445件・婚姻率2.69が参考指標として記載されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_NENPOU_R6_URL} {...ext}>千葉県「令和6年千葉県衛生統計年報（人口動態調査）」第2-1表 人口動態総覧、保健所・市町村別（2026年2月27日更新）</a>・<a href={PREF_NENPOU_R5_URL} {...ext}>同「令和5年千葉県衛生統計年報（人口動態調査）」第2-1表（2025年4月23日更新）</a>（いずれも2026年12月2日確認）。市町村の実数は厚生労働省「人口動態統計（確定数）」の公表値、率は千葉県の算出で、1か月あたりの件数は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">佐倉市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>佐倉市 男性</th><th className={th}>佐倉市 女性</th><th className={th}>千葉県 男性</th><th className={th}>千葉県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.sM}</td><td className={td}>{c.sF}</td><td className={td}>{c.cM}</td><td className={td}>{c.cF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。佐倉市の未婚率は、男女ともどの年代でも千葉県・全国より高く、たとえば30〜34歳の男性は53.8%（千葉県48.2%・全国47.4%）、30〜34歳の女性は38.8%（千葉県・全国とも35.2%）です。
            </p>
            <p>
              未婚者の人数で見ると、佐倉市の25〜39歳の未婚者は男性{sumM.toLocaleString("ja-JP")}人に対して女性{sumF.toLocaleString("ja-JP")}人で、男性が女性の約{ratio}倍です（当サイト算出）。国勢調査は常住地による集計のため、市外に通勤・通学している方も含まれます。市内の未婚者は男性の比率が高いため、男性の方は、市の結婚相談や協議会のイベントに加えて、近隣市やオンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口（e-Stat）</a>（2026年12月2日確認）。未婚率と人数の合計・倍率は当サイトが算出したものです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">佐倉市結婚新生活支援事業（令和8年度）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              佐倉市は、結婚に伴う新生活の引越費用や住宅費用の一部を補助する「佐倉市結婚新生活支援事業」を平成29年度から実施しています（担当は都市部住宅課）。令和8年度の内容は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>補助の上限</td><td className={td}>30万円（婚姻届出日に夫婦ともに29歳以下の場合は60万円）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象となる婚姻</td><td className={td}>令和8年1月1日から令和9年3月31日までに婚姻届を提出し、受理された方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な要件</td><td className={td}>婚姻届出日に夫婦ともに39歳以下／夫婦の合計所得が500万円未満（同居者がいる場合はその所得も合算、貸与型奨学金の年間返済額は控除可）／ライフデザイン支援講座、プレコンセプションケアに関する講座、医療機関への妊娠・出産に関する相談、共家事・共育て講座のいずれかを夫婦で受講・相談（共家事・共育て講座は夫のみでも可）／同居者全員に佐倉市税の滞納がないこと など</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象経費</td><td className={td}>令和8年4月1日〜令和9年3月31日に支払った、婚姻を機とする引越費用（引越業者・運送業者への支払い）、賃貸住宅の敷金・礼金・仲介手数料、住宅の取得費用・リフォーム費用（契約日は婚姻日の前1年以内）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象外の主な経費</td><td className={td}>賃料、共益費、駐車場代、ルームクリーニング代、火災保険料、鍵交換代、家賃保証会社費用、土地購入費、住宅ローンの手数料、自分で引越しをした場合の費用など。国の住宅補助制度との併用は不可</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>予算額・申請期間</td><td className={td}>予算額6,600,000円。令和8年4月30日〜令和9年3月31日（予算額に達した場合は期間内でも締切）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申請・問合せ</td><td className={td}>必要書類をそろえて住宅課の窓口で申請（郵送不可）。住宅課 043-484-6168</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市の実施計画書によると、この補助の実績は令和元年度6件、令和2年度6件、令和3年度11件、令和4年度11件、令和5年度18件、令和6年度20件で、令和7年度は14件の見込み、令和8年度は14世帯（うち夫婦ともに29歳以下8世帯）の申請を見込んで予算を組んでいます。2026年12月2日時点の受付状況（予算の残り）は確認できませんでした。申請を予定している方は、住宅課に最新の状況をご確認ください。
            </p>
            <p>
              千葉県の一覧によると、令和8年度に結婚新生活支援を行う県内の市町村は30市町村で、近隣では成田市・四街道市・八街市・白井市・富里市なども掲載されています。結婚後に住む市町村によって条件が異なるため、転居先の市町村の案内もあわせてご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CITY_SHINSEIKATSU_URL} {...ext}>佐倉市「令和8年度佐倉市結婚新生活支援事業について」（2026年4月23日更新）</a>・<a href={CITY_SHINSEIKATSU_PLAN_PDF} {...ext}>同「令和8年度地域少子化対策重点推進交付金 実施計画書」（佐倉市結婚新生活支援事業、PDF）</a>・<a href={PREF_R8_LIST_URL} {...ext}>千葉県「令和8年度地域少子化対策重点推進交付金」（2026年8月27日更新）</a>（いずれも2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">千葉県の結婚支援</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              千葉県が公表している令和8年度の実施計画では、県の事業として、働く若い世代を対象とした「ライフデザインセミナー」や、地元企業・団体と連携してモデル的な官製婚活を行う「千葉県広域連携婚活支援事業」などが挙げられています。広域連携婚活支援事業は対象エリアを限定して行うとされており、佐倉市を含む地域で開かれるかどうかは、2026年12月2日時点で確認できませんでした。他県のような会員登録制の県のお見合いセンターは、この一覧には掲載されていません。千葉県内のほかの市の取組は、<Link href="/knowledge/asahi/" className="text-[#A08447] underline">旭市の婚活（旭市出会いコンシェルジュ）</Link>で整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_KOUFUKIN_URL} {...ext}>千葉県「地域少子化対策重点推進交付金の活用について」（2026年9月24日更新）</a>（2026年12月2日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">当サイトのデータベースに掲載している佐倉市の相談所</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに2026年9月2日に取得）のうち、所在地が佐倉市の相談所は次の1件です。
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
              データベースに載っていない相談所や、オンラインで面談を行う相談所もあります。料金・面談場所・営業状況は変わる可能性があるため、各社の公式サイトで最新の情報をご確認ください。千葉県内のほかの地域の相談所は<Link href="/area/chiba/" className="underline">千葉の結婚相談所一覧</Link>に掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※相談所名と所在地は当サイトの相談所データベース（Googleマップの公開情報、2026年9月2日取得）によります。掲載は推奨を意味するものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>主な条件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>佐倉市の結婚相談</td><td className={td}>無料</td><td className={td}>結婚後に佐倉市に住む意向があり、相談日にミレニアムセンター佐倉へ来所できる独身の方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>佐倉市婚活支援協議会のイベント</td><td className={td}>登録無料。参加費は1回2,500円〜6,000円（令和8年度の4回の例）</td><td className={td}>原則25〜50歳。定員超過時は市内在住の農業従事者・市内在住在勤の方などを優先して抽選</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の入会条件による。市内・近隣の店舗、またはオンライン型</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              費用を抑えたい場合は、まず市の結婚相談と協議会のイベントが選択肢になります。一方で、市の結婚相談は月3回の相談日に来所して進める仕組みで、イベントは年4回・定員制です。お相手の候補を継続的に提案してほしい場合や、交際中の助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。自宅から活動できる相談所は<Link href="/compare/online/" className="underline">オンライン結婚相談所の比較</Link>をご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。市の結婚相談と協議会のイベントの費用は、佐倉市と協議会の公式サイトで確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/area/chiba/" className={pill}>千葉の結婚相談所</Link>
            <Link href="/knowledge/asahi/" className={pill}>旭市の婚活（旭市出会いコンシェルジュ）</Link>
            <Link href="/knowledge/tsukuba/" className={pill}>つくば市の婚活（いばらき出会いサポートセンター）</Link>
            <Link href="/compare/online/" className={pill}>オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/knowledge/imari/" className={pill}>伊万里市の婚活支援</Link>
            <Link href="/knowledge/kaga/" className={pill}>加賀市の婚活支援</Link>
            <Link href="/knowledge/nyuzen/" className={pill}>入善町の婚活支援</Link>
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

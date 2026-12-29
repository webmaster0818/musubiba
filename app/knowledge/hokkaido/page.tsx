import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-03 確認）。
// ・道の結婚支援ページの構成・各ページの更新日：北海道「結婚支援」（2026年12月3日更新）
// ・北海道コンカツ情報コンシェルの設立（平成27年9月1日）・事業概要・委託先（タメニー株式会社）・令和5年度の完全オンライン化と札幌市内の窓口廃止：同センター「わたしたちについて」
// ・同センターがお相手の紹介・マッチングを行わないこと（「婚活におけるお相手様のご紹介・マッチングは行っておりません」）、個別オンライン相談会（無料・約40分）、開所時間：同センター「個別オンライン相談会」
// ・道主催オンライン婚活イベント（令和8年度は全8回・第1〜5回終了、12月11日は30〜45歳、1月29日は25〜39歳、2月26日は35〜49歳、各回男性8名程度・女性8名程度、参加費無料、Zoom、事務局タメニー株式会社、主催 北海道保健福祉部子ども政策局子ども政策企画課）：北海道「オンライン婚活イベントの開催について」（2026年12月3日更新）
// ・12月11日の回の募集締切（12月6日）・最小催行人数（男女各2名）・応募多数の場合は抽選：同センターのイベントページ
// ・結婚サポートセンター委託業務の総合評価一般競争入札（令和8年3月23日入開札・4月1日事業開始）：北海道「結婚サポートセンター委託業務総合評価一般競争入札について」（2026年4月17日更新）
// ・株式会社タップルとの出会い・結婚支援に関する連携協定（令和6年3月締結）：北海道「株式会社タップルと北海道との出会い・結婚支援に関する連携協定」（2026年4月10日更新）
// ・令和8年度 地域少子化対策重点推進交付金の実施計画（道の実施事業15,907千円、うち結婚サポートセンター運営業務5,813千円、市町村の実施事業90,478千円、うち新生活支援77,853千円・61市町村、その他の事業12,625千円・11市町村）：北海道「地域少子化対策重点推進交付金について」（2026年6月22日更新）
// ・道内市町村の結婚支援事業の取組状況（令和7年5月時点の開催計画、管内別の掲載市町村）：北海道「道内市町村の結婚支援に係る取組みについて」（2025年6月12日更新）
// ・結婚新生活支援の令和8年度実施市町村（見出しは61市町村。掲載されている市町村名は当サイトで数えて60件）：北海道「結婚･妊娠･共育ての相談機会提供･支援プログラム（旧結婚新生活支援事業）について」（2026年9月3日更新）
// ・さっぽろ結婚支援センター（2024年7月1日事業開始・オンラインセンター・入会条件・登録料15,000円・2年有効・月会費と成婚料なし・必要書類）：札幌市「若者出会い創出事業の概要」、さっぽろ結婚支援センター「センターについて」「ご入会の流れ」「よくある質問」
// ・同センターの累計実績（入会申込み者数1,970人、お見合い成立数3,962組、お友だち交際1,334組、真剣交際145組、成婚数60組。2026年10月31日時点）：同センター公式トップページ
// ・札幌市の交付金活用（令和8年度 結婚支援センターの運営5,376千円）：札幌市「地域少子化対策重点推進交付金の活用」
// ・婚姻件数・婚姻率（令和6年・令和元年、北海道・札幌市・全国）：厚生労働省「人口動態統計（確定数）」令和6年 統計表 第4表・第5表、令和元年 統計表 第3表-1・第3表-2
// ・未婚率（男女・5歳階級、配偶関係不詳を除く）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-4表（e-Stat）
// ・道内の結婚相談所の件数：当サイトの北海道の相談所データ（Googleマップのデータ、2026年8月29日取得・64件）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値。大分県・三重県のセンターの料金：当サイト /knowledge/oita/・/knowledge/mie/ の確認内容

const PREF_MARRIAGE_URL = "https://www.pref.hokkaido.lg.jp/hf/kms/2/marriage/";
const PREF_ONLINE_URL = "https://www.pref.hokkaido.lg.jp/hf/kms/online-event.html";
const PREF_MUNI_URL = "https://www.pref.hokkaido.lg.jp/hf/kms/dounai-konkatsu.html";
const PREF_SHINSEIKATSU_URL = "https://www.pref.hokkaido.lg.jp/hf/kms/kekkon-sinseikatusien.html";
const PREF_KOUFUKIN_URL = "https://www.pref.hokkaido.lg.jp/hf/kms/chiikisyousikaH31.html";
const PREF_NYUSATSU_URL = "https://www.pref.hokkaido.lg.jp/hf/kms/214233.html";
const PREF_TAPPLE_URL = "https://www.pref.hokkaido.lg.jp/hf/kms/261590.html";
const KIC_ABOUT_URL = "https://hokkaido-kic.com/about/";
const KIC_ONLINE_URL = "https://hokkaido-kic.com/online/";
const KIC_CENTER_EVENT_URL = "https://hokkaido-kic.com/event_list/center/";
const SAPPORO_GAIYO_URL = "https://www.city.sapporo.jp/s061/125197.html";
const SAPPORO_KOUFUKIN_URL = "https://www.city.sapporo.jp/s060/195561.html";
const SAPPORO_CENTER_URL = "https://www.kekkon-center.city.sapporo.jp/";
const SAPPORO_ABOUT_URL = "https://www.kekkon-center.city.sapporo.jp/about";
const SAPPORO_FLOW_URL = "https://www.kekkon-center.city.sapporo.jp/flow";
const SAPPORO_FAQ_URL = "https://www.kekkon-center.city.sapporo.jp/faq";
const MHLW_R6_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/kakutei24/index.html";
const MHLW_R1_URL = "https://www.mhlw.go.jp/toukei/saikin/hw/jinkou/kakutei19/index.html";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000032142477";

// 北海道「道内市町村の結婚支援に係る取組みについて」（令和7年5月時点）と
// 「結婚･妊娠･共育ての相談機会提供･支援プログラム」（令和8年度、2026年9月3日更新）の管内別掲載を当サイトで突き合わせたもの
const regions: { name: string; konkatsu: string[]; shinseikatsu: number; page?: { href: string; label: string } }[] = [
  { name: "空知", konkatsu: ["滝川市", "奈井江町"], shinseikatsu: 10 },
  { name: "石狩", konkatsu: ["札幌市", "当別町", "新篠津村"], shinseikatsu: 1 },
  { name: "後志", konkatsu: ["真狩村", "共和町"], shinseikatsu: 3 },
  { name: "胆振", konkatsu: ["室蘭市", "厚真町"], shinseikatsu: 6, page: { href: "/knowledge/tomakomai/", label: "苫小牧市" } },
  { name: "日高", konkatsu: [], shinseikatsu: 3 },
  { name: "渡島", konkatsu: ["函館市", "北斗市", "知内町"], shinseikatsu: 0 },
  { name: "檜山", konkatsu: ["せたな町"], shinseikatsu: 1 },
  { name: "上川", konkatsu: ["旭川市", "士別市", "富良野市", "上富良野町", "和寒町"], shinseikatsu: 8 },
  { name: "留萌", konkatsu: [], shinseikatsu: 3 },
  { name: "宗谷", konkatsu: ["稚内市", "浜頓別町", "枝幸町", "豊富町"], shinseikatsu: 3 },
  { name: "オホーツク", konkatsu: ["北見市", "美幌町", "津別町", "小清水町", "訓子府町", "湧別町", "雄武町"], shinseikatsu: 6, page: { href: "/knowledge/kitami/", label: "北見市" } },
  {
    name: "十勝",
    konkatsu: ["帯広市", "音更町", "士幌町", "上士幌町", "鹿追町", "新得町", "清水町", "芽室町", "中札内村", "更別村", "大樹町", "幕別町", "本別町", "足寄町", "陸別町", "浦幌町"],
    shinseikatsu: 12,
    page: { href: "/knowledge/obihiro/", label: "帯広市・十勝" },
  },
  { name: "釧路", konkatsu: ["釧路市", "厚岸町", "浜中町", "標茶町", "白糠町"], shinseikatsu: 3 },
  { name: "根室", konkatsu: ["根室市", "中標津町", "標津町"], shinseikatsu: 1 },
];

// 厚生労働省「人口動態統計（確定数）」から転記（婚姻は夫の住所で集計）
const marriage = {
  r6: { hokkaido: 17618, hokkaidoRate: 3.5, sapporo: 8114, sapporoRate: 4.1, japan: 485092, japanRate: 4.0 },
  r1: { hokkaido: 23417, hokkaidoRate: 4.5, sapporo: 10117, sapporoRate: 5.1, japan: 599007, japanRate: 4.8 },
};

// 総務省「令和2年国勢調査」第4-4表から転記（配偶関係「不詳」を除いて算出された構成比、％）
const unmarried = [
  { age: "25〜29歳", hm: 70.8, jm: 72.9, hf: 60.8, jf: 62.4, sm: 71.6, sf: 66.0 },
  { age: "30〜34歳", hm: 47.2, jm: 47.4, hf: 36.8, jf: 35.2, sm: 46.1, sf: 41.0 },
  { age: "35〜39歳", hm: 35.2, jm: 34.5, hf: 26.0, jf: 23.6, sm: 33.9, sf: 28.7 },
  { age: "40〜44歳", hm: 29.7, jm: 29.1, hf: 21.5, jf: 19.4, sm: 28.5, sf: 23.8 },
];

export const metadata: Metadata = {
  title: "北海道の婚活支援｜道のセンターは紹介なし・オンライン婚活は無料、札幌市のセンターは登録料15,000円・2年有効",
  description:
    "北海道の結婚サポートセンター「北海道コンカツ情報コンシェル」は相談と無料のオンライン婚活イベントが中心で、お相手の紹介は行っていません。札幌市の結婚支援センター（登録料15,000円・2年有効）、婚活事業を掲載する53市町村、新生活支援の61市町村、婚姻率3.5を公式資料で整理しています。",
  alternates: { canonical: "/knowledge/hokkaido/" },
};

const faqs = [
  {
    q: "北海道に、県（道）が運営する1対1の紹介の結婚支援センターはありますか？",
    a: "2026年12月3日時点で、道が運営する1対1の紹介の窓口は確認できませんでした。道の結婚サポートセンター「北海道コンカツ情報コンシェル」は、公式サイトに「婚活におけるお相手様のご紹介・マッチングは行っておりません」と記載しており、無料の個別オンライン相談会とオンライン婚活イベントの開催が中心です。会員登録制でお相手の紹介を受けられる公的な窓口としては、札幌市が2024年7月に開設した「さっぽろ結婚支援センター」があり、札幌市と近隣11市町村に在住・在勤または移住を希望する方が対象です。",
  },
  {
    q: "道主催のオンライン婚活イベントには誰が参加できますか？費用はかかりますか？",
    a: "参加費は無料で、インターネットの通信料等は参加者の負担です。北海道在住の方、北海道に移住したい方、北海道に住んでいる方と出会いたい方が対象で、回ごとに対象年齢が決まっています。令和8年度の残りの回は、2027年1月29日（25〜39歳）、2月26日（35〜49歳）で、各回の定員は男性8名程度・女性8名程度です。1月29日の回は1月24日まで申込みを受け付けており、応募多数の場合は抽選です（2026年12月29日時点）。",
  },
  {
    q: "住んでいる市町村が婚活イベントを開いているかは、どこで調べられますか？",
    a: "北海道が「道内市町村の結婚支援に係る取組みについて」で、管内ごとの事業一覧（PDF）を公開しています。令和7年5月時点の開催計画で、53市町村の事業が掲載されています。掲載は道のホームページへの掲載を許可した市町村に限られており、道はこれ以外にも事業を行っている市町村があるとしています。掲載のない市町村にお住まいの方は、お住まいの市町村の担当窓口にお問い合わせください。",
  },
  {
    q: "札幌市・旭川市・函館市で、結婚新生活支援（新居の家賃や引越費用の補助）は受けられますか？",
    a: "北海道の令和8年度実施市町村の一覧（2026年9月3日更新）には、札幌市・旭川市・函館市は掲載されていません。渡島管内は「該当市町村なし」とされています。この一覧は国の交付金を活用した事業の一覧のため、市が独自の制度を設けている場合はこの一覧に含まれない可能性があります。詳しくはお住まいの市の担当窓口でご確認ください。",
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
  headline: "北海道の公的な婚活支援：道の結婚サポートセンター、無料のオンライン婚活イベント、札幌市の結婚支援センター、市町村の婚活事業と新生活支援",
  description: "北海道の結婚サポートセンター「北海道コンカツ情報コンシェル」の支援内容、道主催のオンライン婚活イベント、さっぽろ結婚支援センターの料金・入会条件、道内市町村の婚活事業と結婚新生活支援、婚姻件数・未婚率を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-03",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/hokkaido/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "北海道の婚活支援", item: "https://mu-su-bi-ba.com/knowledge/hokkaido/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

export default function KnowledgeHokkaido() {
  const konkatsuTotal = regions.reduce((s, r) => s + r.konkatsu.length, 0);
  const shinseikatsuListed = regions.reduce((s, r) => s + r.shinseikatsu, 0);
  const noKonkatsu = regions.filter((r) => r.konkatsu.length === 0).map((r) => r.name);
  const declineHokkaido = (((marriage.r1.hokkaido - marriage.r6.hokkaido) / marriage.r1.hokkaido) * 100).toFixed(1);
  const declineJapan = (((marriage.r1.japan - marriage.r6.japan) / marriage.r1.japan) * 100).toFixed(1);
  const sapporoShare = ((marriage.r6.sapporo / marriage.r6.hokkaido) * 100).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "北海道の婚活支援" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          北海道の婚活支援：道の結婚サポートセンターと無料のオンライン婚活イベント、札幌市の結婚支援センター、市町村の婚活事業と新生活支援
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月29日（道主催オンライン婚活イベントの開催状況を北海道公式サイトと北海道コンカツ情報コンシェルで確認）。前回更新: 2026年12月3日（道の結婚支援事業・オンライン婚活イベント・市町村の取組状況・交付金の実施計画は北海道公式サイト、センターの支援内容は各センターの公式サイト、婚姻件数・未婚率は厚生労働省・総務省の統計で同日に確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />北海道の結婚サポートセンターは相談とオンライン婚活イベントが中心で、1対1の紹介は行っていません
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>道の結婚サポートセンター「<strong>北海道コンカツ情報コンシェル</strong>」（2015年開設・タメニー株式会社に委託）は、無料の個別オンライン相談会とイベントの開催が中心で、<strong>お相手の紹介・マッチングは行っていません</strong>。令和5年度から完全オンライン化しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>道主催のオンライン婚活イベントは<strong>参加費無料</strong>で、令和8年度の残りは<strong>2027年1月29日（25〜39歳）・2月26日（35〜49歳）</strong>の2回です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>会員登録制でお相手の紹介を受けられる公的な窓口は、札幌市の「<strong>さっぽろ結婚支援センター</strong>」です。<strong>登録料15,000円・2年有効</strong>で月会費・成婚料はかからず、札幌市と近隣11市町村に在住・在勤・移住希望の18歳以上が対象です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>道の取りまとめでは、婚活事業を掲載している市町村が<strong>{konkatsuTotal}市町村</strong>（令和7年5月時点）、結婚新生活支援を行う市町村が<strong>61市町村</strong>（令和8年度）です。令和6年の道の婚姻率は<strong>人口千対{marriage.r6.hokkaidoRate}</strong>で、全国の{marriage.r6.japanRate.toFixed(1)}を下回っています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">北海道が行っている結婚支援の全体像</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              北海道の結婚支援は、保健福祉部子ども政策局子ども政策企画課が担当しています。道の「結婚支援」のページと地域少子化対策重点推進交付金の実施計画をもとに、道が行っている事業を整理すると次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>事業</th><th className={th}>内容</th><th className={th}>利用者の費用</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚サポートセンター「北海道コンカツ情報コンシェル」</td><td className={td}>個別オンライン相談会、結婚応援フォーラム、婚活イベント情報の提供、市町村・企業の結婚支援への助言</td><td className={td}>無料（通信料は自己負担）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>道主催のオンライン婚活イベント</td><td className={td}>Zoomを使った婚活イベント。令和8年度は7月から2月まで全8回</td><td className={td}>無料</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>市町村の取組の取りまとめ</td><td className={td}>道内市町村の婚活事業（管内別PDF）と、結婚新生活支援の実施市町村の一覧を公表</td><td className={td}>事業ごとに異なる</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間企業との連携協定</td><td className={td}>2024年3月に株式会社タップルと出会い・結婚支援に関する連携協定を締結</td><td className={td}>道のページに具体的な料金の記載なし</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              令和8年度の交付金の実施計画では、道の実施事業の交付決定総額は15,907千円で、そのうち結婚サポートセンター運営業務は5,813千円です。道内市町村の実施事業は総額90,478千円で、そのうち結婚新生活支援が77,853千円（61市町村）、その他の結婚・子育て関連事業が12,625千円（11市町村）です。その他の事業には、札幌市の「さっぽろ結婚支援センターの運営」、旭川市の「縁結びネットワーク活動促進事業」、様似町の「成婚サポート事業」、厚岸町の「体験型婚活イベント事業」などが含まれています。
            </p>
            <p>
              道の「結婚支援」のページと結婚サポートセンターの公式サイトには、道として会員登録を受け付けてお相手を紹介する仕組み（他県の「出会いサポートセンター」のような会員制のマッチングシステム）の案内はありませんでした。道の結婚サポートセンターは2026年4月から新たな委託期間に入っており（同年3月に総合評価一般競争入札を実施）、オンライン婚活イベントの事務局は引き続きタメニー株式会社です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_MARRIAGE_URL} {...ext}>北海道「結婚支援」</a>（2026年12月3日更新）・<a href={PREF_KOUFUKIN_URL} {...ext}>北海道「地域少子化対策重点推進交付金について」</a>（2026年6月22日更新）・<a href={PREF_NYUSATSU_URL} {...ext}>北海道「結婚サポートセンター委託業務総合評価一般競争入札について」</a>・<a href={PREF_TAPPLE_URL} {...ext}>北海道「株式会社タップルと北海道との出会い・結婚支援に関する連携協定」</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">道の結婚サポートセンターと、無料のオンライン婚活イベント</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>名称・設立</td><td className={td}>結婚サポートセンター 北海道コンカツ情報コンシェル。平成27年（2015年）9月1日設立</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>運営</td><td className={td}>北海道の委託事業（受託者：タメニー株式会社）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>お相手の紹介</td><td className={td}>行っていない（公式サイトに「婚活におけるお相手様のご紹介・マッチングは行っておりません」と記載）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>相談の方法</td><td className={td}>令和5年度から完全オンライン化し、札幌市内の窓口は廃止。個別オンライン相談会（約40分・無料）、電話・メール</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>開所時間</td><td className={td}>木曜日〜月曜日 11:00〜18:00（火曜日・水曜日・年末年始は休所。祝日は開所し、翌日が休所）</td></tr>
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>道主催オンライン婚活イベント（令和8年度）</th><th className={th}>対象年齢</th><th className={th}>状況（2026年12月29日時点）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>第1回〜第5回（7月24日〜11月21日）</td><td className={td}>回ごとに設定</td><td className={td}>終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>第6回 2026年12月11日（金）19:30〜「イヤーエンド・ダイアリーde縁結び」</td><td className={td}>30〜45歳</td><td className={td}>終了</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>第7回 2027年1月29日（金）19:30〜「新年の出会いde縁結び」</td><td className={td}>25〜39歳</td><td className={td}>募集中（締切2027年1月24日・応募多数の場合は抽選）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>第8回 2027年2月26日（金）19:30〜「冬レジャー＆スポーツde縁結び」</td><td className={td}>35〜49歳</td><td className={td}>申込準備中</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              各回の定員は男性8名程度・女性8名程度で、参加費は無料です（通信料は自己負担）。道は募集対象を、北海道在住で今後も道内に定住予定の方と、北海道への移住に関心のある道外在住の方としており、募集状況によっては道内在住者同士の回になる場合があるとしています。1月29日の回は、最小催行人数が男女各2名で、カップルになった方のみ連絡先を交換できる形式です。
            </p>
            <p>
              道の結婚サポートセンターの公式サイトには、道内の市町村や団体が開く婚活イベントの情報も掲載されています。十勝・オホーツク・胆振の各地域で掲載されていたイベントは、<Link href="/knowledge/obihiro/" className="text-[#A08447] underline">帯広市・十勝</Link>、<Link href="/knowledge/kitami/" className="text-[#A08447] underline">北見市</Link>、<Link href="/knowledge/tomakomai/" className="text-[#A08447] underline">苫小牧市</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KIC_ABOUT_URL} {...ext}>北海道コンカツ情報コンシェル「わたしたちについて」</a>・<a href={KIC_ONLINE_URL} {...ext}>「個別オンライン相談会」</a>・<a href={KIC_CENTER_EVENT_URL} {...ext}>「センター主催のイベント情報」</a>・<a href={PREF_ONLINE_URL} {...ext}>北海道「オンライン婚活イベントの開催について」</a>（2026年12月3日更新）（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お相手の紹介を受けられる「さっぽろ結婚支援センター」（札幌市）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>運営・開設</td><td className={td}>札幌市（子ども未来局）。2024年7月1日に事業開始。店舗・事務所はなく、オンラインで運営</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入会条件</td><td className={td}>結婚を希望する18歳以上の独身の方／システムにアクセスできるパソコン・スマートフォンを自ら支障なく操作できる方／さっぽろ連携中枢都市圏（札幌市・小樽市・岩見沢市・江別市・千歳市・恵庭市・北広島市・石狩市・当別町・新篠津村・南幌町・長沼町）に在住、在勤または移住を希望する方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>費用</td><td className={td}>入会登録料15,000円（税込）・2年間有効（原則クレジットカード決済）。月会費・成婚料はかからない。登録の継続には更新登録料が必要</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>必要書類</td><td className={td}>顔写真付き身分証明書、独身証明書（3か月以内）、収入証明書（所得証明書・源泉徴収票など）、プロフィール用写真（3か月以内に撮影）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>活動の方法</td><td className={td}>会員専用システムで自ら検索、またはAIの紹介でお見合いを申し込む。オンラインお見合いも可能。結婚支援コーディネーターがオンラインまたは対面で相談に応じる</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>累計実績（2026年10月31日時点）</td><td className={td}>入会申込み者数1,970人、お見合い成立数3,962組、お友だち交際成立数1,334組、真剣交際成立数145組、成婚数60組</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              入会は、専用サイトでの入会申込み、オンラインまたは出張登録会での入会面談、必要書類の提出と登録料の支払いによる本登録の順に進みます。入会申込みから本登録までは45日以内に完了する必要があり、代理での登録はできません。札幌市は令和8年度、このセンターの運営に国の交付金5,376千円を充てています。
            </p>
            <p>
              センターを利用できるのは札幌市と近隣11市町村に関わる方に限られ、旭川市・函館市・帯広市など圏外にお住まいで移住の予定がない方は対象外です。道内の他の市町村で、会員登録制のお相手紹介を自治体が運営している例は、今回確認した道の資料の範囲では見当たりませんでした。圏外の方が1対1の紹介を受けたい場合は、十勝管内の帯広信用金庫「おびしんキューピット」（<Link href="/knowledge/obihiro/" className="text-[#A08447] underline">帯広市・十勝のページ</Link>で掲載）のような地域の窓口や、民間の結婚相談所が選択肢になります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SAPPORO_GAIYO_URL} {...ext}>札幌市「若者出会い創出事業の概要」</a>・<a href={SAPPORO_KOUFUKIN_URL} {...ext}>札幌市「地域少子化対策重点推進交付金の活用」</a>・<a href={SAPPORO_CENTER_URL} {...ext}>さっぽろ結婚支援センター 公式トップページ</a>・<a href={SAPPORO_ABOUT_URL} {...ext}>「センターについて」</a>・<a href={SAPPORO_FLOW_URL} {...ext}>「ご入会の流れ」</a>・<a href={SAPPORO_FAQ_URL} {...ext}>「よくある質問」</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">管内別に見た市町村の婚活事業と結婚新生活支援</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              北海道が公表している2つの一覧（市町村の婚活事業：令和7年5月時点の開催計画／結婚新生活支援：令和8年度実施市町村）を、当サイトで管内別に突き合わせた結果は次のとおりです。婚活事業の一覧は、道のホームページへの掲載を許可した市町村に限られており、道は掲載以外にも事業を行っている市町村があるとしています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>管内</th><th className={th}>婚活事業を掲載している市町村</th><th className={th}>新生活支援の実施市町村数</th><th className={th}>当サイトの詳細ページ</th></tr></thead>
                <tbody>
                  {regions.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.name}</td>
                      <td className={td}>{r.konkatsu.length > 0 ? `${r.konkatsu.join("・")}（${r.konkatsu.length}）` : "該当事業なし"}</td>
                      <td className={td}>{r.shinseikatsu > 0 ? r.shinseikatsu : "該当市町村なし"}</td>
                      <td className={td}>{r.page ? <Link href={r.page.href} className="text-[#A08447] underline">{r.page.label}</Link> : "—"}</td>
                    </tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top bg-[#FAF7F2]"><td className={td}>合計</td><td className={td}>{konkatsuTotal}市町村</td><td className={td}>{shinseikatsuListed}（道の見出しは61市町村）</td><td className={td}>—</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              婚活事業を掲載している市町村は十勝管内が16市町村で最も多く、{noKonkatsu.join("・")}の2管内は「該当事業なし」です。結婚新生活支援は空知管内（10市町）と十勝管内（12町村）に多く、渡島管内は該当市町村がありません。札幌市・旭川市・函館市は、婚活事業の一覧には掲載されていますが、結婚新生活支援の一覧には掲載されていません。
            </p>
            <p>
              結婚新生活支援は、新規に結婚した世帯を対象に、新居の購入費・家賃・リフォーム費用・引越費用などを支援する制度で、国の交付金を活用しています。道のページの見出しは「61市町村」ですが、掲載されている市町村名を当サイトで数えると60件でした。雨竜町・神恵内村は「掲載準備中」、当麻町は継続補助世帯のみが対象で新規募集はないとされています。支給額や要件は市町村ごとに異なるため、各市町村の担当窓口でご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PREF_MUNI_URL} {...ext}>北海道「道内市町村の結婚支援に係る取組みについて」</a>（2025年6月12日更新・令和7年5月時点）・<a href={PREF_SHINSEIKATSU_URL} {...ext}>北海道「結婚･妊娠･共育ての相談機会提供･支援プログラム（旧結婚新生活支援事業）について」</a>（2026年9月3日更新）（いずれも2026年12月3日確認）。管内別の件数は当サイトの集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">統計で見る北海道の結婚：婚姻件数と未婚率</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>地域</th><th className={th}>令和元年（2019年）</th><th className={th}>令和6年（2024年）</th><th className={th}>増減率（当サイト算出）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>北海道</td><td className={td}>{marriage.r1.hokkaido.toLocaleString()}組（人口千対{marriage.r1.hokkaidoRate}）</td><td className={td}>{marriage.r6.hokkaido.toLocaleString()}組（人口千対{marriage.r6.hokkaidoRate}）</td><td className={td}>−{declineHokkaido}%</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>うち札幌市</td><td className={td}>{marriage.r1.sapporo.toLocaleString()}組（人口千対{marriage.r1.sapporoRate}）</td><td className={td}>{marriage.r6.sapporo.toLocaleString()}組（人口千対{marriage.r6.sapporoRate}）</td><td className={td}>−{(((marriage.r1.sapporo - marriage.r6.sapporo) / marriage.r1.sapporo) * 100).toFixed(1)}%</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>全国</td><td className={td}>{marriage.r1.japan.toLocaleString()}組（人口千対{marriage.r1.japanRate}）</td><td className={td}>{marriage.r6.japan.toLocaleString()}組（人口千対{marriage.r6.japanRate.toFixed(1)}）</td><td className={td}>−{declineJapan}%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              令和6年の北海道の婚姻件数は{marriage.r6.hokkaido.toLocaleString()}組で、令和元年から{declineHokkaido}%減少しました。全国の減少率（{declineJapan}%）を上回っています。道内の婚姻件数のうち{sapporoShare}%は札幌市が占めています。婚姻率（人口千対）は北海道が{marriage.r6.hokkaidoRate}で、47都道府県のうち北海道より高い県が21都府県、同じ値が北海道を含め4道県です。人口動態統計の婚姻は夫の住所で集計されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>男性 北海道</th><th className={th}>男性 全国</th><th className={th}>女性 北海道</th><th className={th}>女性 全国</th><th className={th}>女性 札幌市</th></tr></thead>
                <tbody>
                  {unmarried.map((u) => (
                    <tr key={u.age} className="border-t border-[#E5DCCF] align-top"><td className={td}>{u.age}</td><td className={td}>{u.hm}%</td><td className={td}>{u.jm}%</td><td className={td}>{u.hf}%</td><td className={td}>{u.jf}%</td><td className={td}>{u.sf}%</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2020年の国勢調査では、北海道の男性の未婚率は全国とほぼ同じ水準ですが、女性の未婚率は30代以降で全国を上回っています。特に札幌市の女性は30〜34歳で41.0%、35〜39歳で28.7%と、全国（35.2%・23.6%）より高い値です。札幌市の男性は30〜34歳で46.1%、35〜39歳で33.9%で、全国とほぼ同じです。この値は配偶関係「不詳」を除いて算出された構成比で、小数第2位を四捨五入しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={MHLW_R6_URL} {...ext}>厚生労働省「令和6年(2024)人口動態統計（確定数）」統計表 第4表・第5表</a>・<a href={MHLW_R1_URL} {...ext}>「令和元年(2019)人口動態統計（確定数）」統計表 第3表</a>・<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-4表（e-Stat）</a>（いずれも2026年12月3日確認）。増減率・割合・順位は当サイトの算出です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援・他県のセンター・民間の結婚相談所との費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>1対1の紹介</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>北海道コンカツ情報コンシェル（道）</td><td className={td}>相談は無料</td><td className={td}>なし（相談・情報提供）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>道主催のオンライン婚活イベント</td><td className={td}>無料（通信料は自己負担）</td><td className={td}>なし（イベント形式）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>さっぽろ結婚支援センター（札幌市）</td><td className={td}>15,000円（2年間有効）。月会費・成婚料なし</td><td className={td}>あり（会員専用システム・AI紹介）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/oita/" className="text-[#A08447] underline">大分県「OITAえんむす部」</Link>（参考）</td><td className={td}>10,000円（2年間有効）</td><td className={td}>あり（県のマッチングシステム）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href="/knowledge/mie/" className="text-[#A08447] underline">三重県「みえむすび」</Link>（参考）</td><td className={td}>無料（本登録から2年）</td><td className={td}>あり（県のマッチングシステム）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の規定による</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              大分県や三重県のように県が会員制のマッチングシステムを運営している地域と比べると、北海道は道として紹介の仕組みを持たず、相談とオンラインイベントで広い地域をカバーしている点が特徴です。札幌圏の方はさっぽろ結婚支援センターを低い費用で利用できますが、圏外の方が継続的に紹介を受けたい場合は、民間の結婚相談所も選択肢になります。
            </p>
            <p>
              当サイトが2026年8月29日にGoogleマップのデータで調べた北海道内の結婚相談所は64件で、そのうち札幌市内が47件（中央区29件・その他の区18件）、函館7件、旭川5件、その他の地域5件です。札幌市以外では店舗の選択肢が限られるため、オンライン型の結婚相談所の利用も検討する価値があります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。大分県・三重県のセンターの料金は、各センターの公式サイトで2026年11月17日〜18日に確認した内容です。道内の相談所の件数は<Link href="/area/sapporo/" className="underline">札幌・北海道の結婚相談所一覧</Link>の掲載データにもとづきます。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/bungotakada/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">豊後高田市の婚活支援</Link>
            <Link href="/knowledge/fujinomiya/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">富士宮市の婚活支援</Link>
            <Link href="/knowledge/obama/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">小浜市の婚活支援</Link>
            <Link href="/knowledge/miyama/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">みやま市の婚活支援</Link>
            <Link href="/area/sapporo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">札幌・北海道の結婚相談所</Link>
            <Link href="/knowledge/obihiro/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">帯広市・十勝の婚活支援</Link>
            <Link href="/knowledge/kitami/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">北見市の婚活支援</Link>
            <Link href="/knowledge/tomakomai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">苫小牧市の婚活支援</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/compare/online/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">オンライン結婚相談所の比較</Link>
            <Link href="/knowledge/aomori/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">青森県の婚活支援</Link>
            <Link href="/knowledge/akita/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">あきた結婚支援センター（秋田県）</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">24社の料金比較</Link>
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

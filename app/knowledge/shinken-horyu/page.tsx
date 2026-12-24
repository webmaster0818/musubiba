import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 結婚相談所で真剣交際の打診（申し込み）への返事を「保留」するときのルール（返事の期限・保留中の他の方との交際・
// 保留できる期間・保留後に終了するときの手続き）を、連盟2件・結婚相談所7件・自治体の結婚支援センター2件の公式ページで
// 2026-12-24 に当サイトが直接取得して確認したもの（推測で埋めていない）。原本は /tmp/kw1224e-mu/shinken-horyu/raw/、
// 集計に使った行は rows.json（rows.csv）、集計は scripts/count.py（結果は counts.txt）。e-Stat 等の統計表は使っていない。
// 打診の手順は /knowledge/shinken-dashin/、真剣交際の回数・期間の目安は /knowledge/shinken-kousai/ にあるため繰り返さない。
//
// ■ 比較表（rows の11件。行を変えたら title・description・本文の件数も直す）
// ・IBJ ルール＆マナー https://www.ibjapan.com/success/manners/ 〈交際期間〉〈交際終了の流れ〉
//   よくある質問 https://www.ibjapan.com/faq/ 〈仮交際は何人まで同時に交際できますか？〉〈真剣交際に進んだ後、やっぱりお断りすることはできますか？〉
//   コラム https://www.ibjapan.com/marriage/p_7720/ 〈真剣交際中のルール〉
// ・NNR 手引き（女性用）https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf 〈交際期間について〉〈交際のお断りについて〉（男性用も同文）
// ・ツヴァイ https://www.zwei.com/times/kta001 （dateModified 2026-12-04。Q.真剣交際の申し込みを保留にされたら？）
// ・東京フォリパートナー https://folli.jp/konkatsu-dictionary/22136/ （2026年5月20日。Q4・Q6・Q9・Q10・Q14）
// ・ヒーローマリッジ https://heromarriage.jp/method/shinkenkosai-kokuhaku/ （dateModified 2026-11-30。6.1「少し考えさせてください」と言われたとき）
// ・イノセント https://innocent-bridal.com/archives/9800 （2025年4月17日。〈次に進むことも視野に入れておく〉〈謙虚な姿勢で女性に聞いてみることが大切〉）
// ・あおぞらマリアージュ https://www.ginza-aozora-marigage.jp/blogs/cat241/2_4.html （2023年1月29日）
// ・えひめ結婚相談所カメリア https://ehime-camellia.com/2024/07/22/15410/ （2024年7月22日。〈いつまで待つ？〉〈他の人に目を向ける〉）
// ・結婚相談所 表参道倶楽部 https://omotesando-club-soudan.com/serious-relationship-on-hold/ （2023.11.02。〈真剣交際保留の言葉を言われたときの対処法とは〉）
// ・さっぽろ結婚支援センター よくある質問 https://www.kekkon-center.city.sapporo.jp/faq （7日以内・3つの回答・お友だち交際最大90日・3人まで）
//   停止のお知らせ https://www.kekkon-center.city.sapporo.jp/news/1563 （第2報 2026.12.18。12/24 時点でトップの新着に第3報なし）
// ・あいたか（長崎県）よくある質問 https://konkatu-nagasaki.net/faq （回答期限4日間・お友だち交際30日間・最大3名。chrome-headless-shell --dump-dom で取得）
//   トップ https://konkatu-nagasaki.net/ （令和8年12月8日16時30分頃から当面の間停止。再開時期は示されていない）
//
// ■ 当サイトによる集計（counts.txt）
// ・回答期限を日数で定めた仕組み：2件（札幌7日・長崎4日。いずれも自治体）。民間で日数の目安を示したもの：2件（東京フォリパートナー1週間前後・最長2週間／あおぞらマリアージュ2週間以内）
// ・連盟（IBJ・NNR）は、真剣交際の申し込みへの回答期限の記載なし
// ・保留中に他の方と交際してよいと明記：2件（東京フォリパートナー・カメリア）。並行交際の人数のルール：3件（IBJ 制限なし・札幌3人・長崎3名）
// ・交際終了は相談所（担当者）を通すと明記：5件（IBJ・NNR・ツヴァイ・東京フォリパートナー・表参道倶楽部）
// ・保留された側の対応：期限を確認する2件（東京フォリパートナー・カメリア）／期限を決めずに待つ1件（ヒーローマリッジ）
//
// ■ 確認できなかったこと
// ・日本仲人協会・TMS の公開ページで、真剣交際の返事の保留に関する記載を確認できず
// ・IBJ・NNR の会員規約（会員向け資料）に保留の期限があるか
// ・保留から真剣交際に進んだ割合、保留の平均日数の統計

const CHECKED = "2026年12月24日";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners/";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const IBJ_SHINKEN_URL = "https://www.ibjapan.com/marriage/p_7720/";
const NNR_F_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";
const ZWEI_URL = "https://www.zwei.com/times/kta001";
const FOLLI_URL = "https://folli.jp/konkatsu-dictionary/22136/";
const HERO_URL = "https://heromarriage.jp/method/shinkenkosai-kokuhaku/";
const INNOCENT_URL = "https://innocent-bridal.com/archives/9800";
const AOZORA_URL = "https://www.ginza-aozora-marigage.jp/blogs/cat241/2_4.html";
const CAMELLIA_URL = "https://ehime-camellia.com/2024/07/22/15410/";
const OMOTESANDO_URL = "https://omotesando-club-soudan.com/serious-relationship-on-hold/";
const SAPPORO_FAQ_URL = "https://www.kekkon-center.city.sapporo.jp/faq";
const SAPPORO_STOP_URL = "https://www.kekkon-center.city.sapporo.jp/news/1563";
const NAGASAKI_FAQ_URL = "https://konkatu-nagasaki.net/faq";
const NAGASAKI_TOP_URL = "https://konkatu-nagasaki.net/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type Doc = { label: string; url: string };

type Row = {
  name: string;
  /** 返事の期限 */
  deadline: string;
  /** 保留中の他の方との交際 */
  other: string;
  /** 保留できる期間（上限） */
  period: string;
  /** 保留後に終了するときの手続き */
  end: string;
  docs: Doc[];
};

const rows: Row[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    deadline: "記載なし（お見合い後の返事は当日中、遅くとも翌日の午後1時までと定めていますが、真剣交際の申し込みへの返事の期限は記載なし）",
    other: "仮交際の人数に制限はなし。真剣交際に移行すると、他の会員との交際・紹介・お相手検索がすべて停止",
    period: "保留の上限は記載なし。交際期間はお見合い日から3ヵ月間がルール（延長は婚活カウンセラーに相談。延長して通算6ヵ月を経過すると成婚と同等の扱い）",
    end: "お断りの返事は担当の婚活カウンセラーを通じて行い、お相手に直接伝えない",
    docs: [
      { label: "ルール＆マナー", url: IBJ_MANNERS_URL },
      { label: "よくある質問", url: IBJ_FAQ_URL },
      { label: "真剣交際のコラム", url: IBJ_SHINKEN_URL },
    ],
  },
  {
    name: "NNR（日本仲人連盟）",
    deadline: "記載なし（お見合いの申し込みへの回答期限は申し込み日時から10日以内）",
    other: "記載なし",
    period: "保留の上限は記載なし。交際期間はお見合い日を起点に3か月（双方の相談室に相談し、お相手の同意があれば最長6か月まで延長可）",
    end: "お相手に直接伝えず、必ず所属の相談室に連絡する",
    docs: [{ label: "お見合い・交際～ご成婚までの手引き（女性用）", url: NNR_F_URL }],
  },
  {
    name: "ツヴァイ",
    deadline: "記載なし（お相手が迷っている場合も、すぐに答えを求める必要はないと説明）",
    other: "記載なし（真剣交際が始まると他の方との交際は終了すると説明）",
    period: "記載なし（IBJのルールの交際期間を案内）",
    end: "お相手に直接ではなく、担当者を通して伝える",
    docs: [{ label: "真剣交際のコラム", url: ZWEI_URL }],
  },
  {
    name: "東京フォリパートナー",
    deadline: "保留する側は期限を明確に伝える（例として「1週間以内にお返事します」）。保留された側は期限を確認する",
    other: "保留はまだ真剣交際の成立前のため、仮交際の他のお相手とは継続してよいと説明",
    period: "婚活では1週間前後が目安、最長2週間が現実的と説明（規則ではなくコラムの目安）",
    end: "断りはカウンセラー経由が原則",
    docs: [{ label: "婚活辞典「告白保留とは？」", url: FOLLI_URL }],
  },
  {
    name: "ヒーローマリッジ",
    deadline: "打診した側は、返事の期限を押し付けず、期限を決めずに待つ",
    other: "記載なし",
    period: "記載なし",
    end: "記載なし（待つあいだは催促せず担当アドバイザーに報告し、お相手の気持ちは相談所間連携で確かめる）",
    docs: [{ label: "真剣交際の告白のコラム", url: HERO_URL }],
  },
  {
    name: "イノセント",
    deadline: "記載なし（返事の催促はしないよう案内）",
    other: "保留された側は、次に進むことも視野に入れて婚活を進めるよう案内",
    period: "記載なし",
    end: "記載なし（保留の時点で交際終了になる可能性を認識しておくよう説明）",
    docs: [{ label: "真剣交際の保留のコラム", url: INNOCENT_URL }],
  },
  {
    name: "あおぞらマリアージュ",
    deadline: "その場で返事ができない場合、返事は遅くとも2週間以内に",
    other: "記載なし",
    period: "2週間以内（規則ではなくブログでの案内）",
    end: "記載なし（返事が遅いと、申し出た側の気持ちが下がりお断りされる可能性があると説明）",
    docs: [{ label: "カウンセラーブログ", url: AOZORA_URL }],
  },
  {
    name: "えひめ結婚相談所カメリア",
    deadline: "保留された場合は速やかに相談所に連絡し、いつまで待てば答えが出せそうかを確認する",
    other: "プレ交際中は他の人とお見合いしても交際してもよいと説明",
    period: "記載なし",
    end: "記載なし",
    docs: [{ label: "ブログ「返事は保留」", url: CAMELLIA_URL }],
  },
  {
    name: "結婚相談所 表参道倶楽部",
    deadline: "記載なし",
    other: "記載なし（次を視野に見直すことが可能と説明）",
    period: "記載なし",
    end: "担当者に報告すれば仮交際は終了",
    docs: [{ label: "真剣交際の保留のコラム", url: OMOTESANDO_URL }],
  },
  {
    name: "さっぽろ結婚支援センター（札幌市）",
    deadline: "申し込みがあった日から7日以内に「真剣交際する」「お友だち交際を継続」「お断り」のいずれかを回答",
    other: "お見合い成立からお友だち交際までの人数は3人まで。真剣交際のお相手はお一人のみ",
    period: "「お友だち交際を継続」を選べる。お友だち交際は最大90日間",
    end: "「お友だち交際解除」ボタンでいつでも解消できる",
    docs: [{ label: "よくある質問", url: SAPPORO_FAQ_URL }],
  },
  {
    name: "あいたか（長崎県）",
    deadline: "申し込みに対する回答期限は4日間",
    other: "お友だち交際できる人数は最大3名",
    period: "回答期限より先に30日間のお友だち交際の期限が切れる場合は、お友だち交際の期限が優先され交際が解消",
    end: "記載なし（期限切れによる解消のみ記載）",
    docs: [{ label: "よくある質問", url: NAGASAKI_FAQ_URL }],
  },
];

const TITLE = "真剣交際の保留は何日まで？返事の期限・保留中の交際・終了の手続きを公式11件で比較";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "結婚相談所で真剣交際の返事を保留するときのルールを、連盟・相談所・自治体のセンター計11件の公式情報で比較しました。期限を日数で定めていたのは札幌市の7日と長崎県の4日で、IBJ・NNRは交際期間3か月の中で判断します。",
  alternates: { canonical: "/knowledge/shinken-horyu/" },
};

const faqs = [
  {
    q: "真剣交際の返事は、何日まで保留できますか？",
    a: "当サイトが確認した11件のうち、回答期限を日数で定めていたのは自治体の結婚支援センター2件（札幌市は申し込みから7日以内、長崎県は4日間）でした。IBJ・NNRの公開資料には、真剣交際の申し込みへの回答期限の記載はありません。民間の相談所では、東京フォリパートナーが1週間前後を目安・最長2週間、あおぞらマリアージュが遅くとも2週間以内と案内していますが、いずれも規則ではなくコラムでの目安です。",
  },
  {
    q: "返事を保留している間、ほかの方と仮交際を続けてもよいですか？",
    a: "真剣交際が成立するまでは仮交際の段階のため、並行して交際している方との交際は続けられます。東京フォリパートナーは、保留はまだ真剣交際の成立前のため、仮交際の他のお相手とは継続してよいと説明しています。えひめ結婚相談所カメリアも、プレ交際中は他の方とお見合い・交際してよいとしています。IBJは仮交際の人数に制限はないとしています。真剣交際に移行すると、他の方との交際や紹介は停止します。",
  },
  {
    q: "保留しているうちに交際期間が終わることはありますか？",
    a: "あります。IBJの交際期間はお見合い日から3ヵ月間、NNRはお見合い日を起点に3か月（お相手の同意があれば最長6か月まで延長可）で、保留している期間もこの中に含まれます。長崎県の「あいたか」は、回答期限（4日間）より先に30日間のお友だち交際の期限が切れる場合は、お友だち交際の期限が優先され交際が解消されると定めています。",
  },
  {
    q: "保留した後にお断りする場合は、どうすればよいですか？",
    a: "結婚相談所では、お相手に直接ではなく担当者を通じて伝えます。IBJはお断りの返事を担当の婚活カウンセラーを通じて行うとし、NNRもお相手に直接伝えず所属の相談室に連絡するよう定めています。当サイトが確認した11件のうち5件が、終了は相談所（担当者）を通すと明記していました。自治体のセンターでは、札幌市のように会員がシステム上で交際を解除する方式もあります。",
  },
  {
    q: "真剣交際を保留されている間に、気持ちが冷めてしまいました。どうすればよいですか？",
    a: "保留の期間が長くなると、申し込んだ側の気持ちが下がることは各社も指摘しています。あおぞらマリアージュは、返事がなかなかもらえず、申し出た側から気持ちが下がってお断りされる可能性もあると説明しています。交際を続けるかどうかを決めた場合は、本人どうしで結論を出さず、担当者に伝えてください。待つ側の対応も、期限を確認する（東京フォリパートナー・カメリア）、期限を決めずに待つ（ヒーローマリッジ）と、相談所によって案内が異なります。",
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
  description:
    "結婚相談所で真剣交際の申し込みへの返事を保留するときの期限、保留中の他の方との交際、保留できる期間、保留後に終了するときの手続きを、連盟・結婚相談所・自治体の結婚支援センターの公式情報で比較しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-24",
  dateModified: "2026-12-24",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/shinken-horyu/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "真剣交際の返事の保留", item: "https://mu-su-bi-ba.com/knowledge/shinken-horyu/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const thName = "px-4 py-3 font-medium text-[#2C2C2C] min-w-[140px]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const tdName = "px-4 py-3 text-[#2C2C2C]/75 min-w-[140px]";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const sec = "mb-12 w-full min-w-0";

function DocLinks({ docs }: { docs: Doc[] }) {
  return (
    <ul className="space-y-1">
      {docs.map((d) => (
        <li key={d.url}>
          <a href={d.url} {...ext}>{d.label}</a>
        </li>
      ))}
    </ul>
  );
}

export default function KnowledgeShinkenHoryu() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "真剣交際の返事の保留" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          真剣交際の返事の保留は何日まで？期限・保留中の交際・終了の手続き
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（保留のルールは、同日に連盟・結婚相談所・自治体の結婚支援センターの公式サイトで確認。件数の集計は当サイトによるもの）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />保留の期限を日数で定めた仕組みは11件中2件です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>返事の期限</strong>：回答期限を日数で定めていたのは、自治体のセンター2件（札幌市<strong>7日以内</strong>・長崎県<strong>4日間</strong>）です。IBJ・NNRの公開資料に、真剣交際の申し込みへの回答期限の記載はありませんでした。民間の相談所2件は、<strong>1週間前後〜2週間以内</strong>を目安として案内しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>保留できる期間</strong>：保留の期間は、交際期間の上限（IBJ・NNRはお見合い日から<strong>3か月</strong>）の中に含まれます。長崎県では、お友だち交際の30日間の期限が先に来ると交際が解消されます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>保留中の他の方との交際</strong>：真剣交際の成立前は仮交際の段階のため、続けてよいと明記した相談所が2件ありました。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>保留後に終了する場合</strong>：お相手に直接ではなく、担当者を通じて伝えます（11件中<strong>5件</strong>が明記）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>打診の伝え方は<Link href="/knowledge/shinken-dashin/" className={linkCls}>真剣交際の打診</Link>、真剣交際に入った後のルールは<Link href="/knowledge/shinken-kousai/" className={linkCls}>真剣交際とは</Link>のページでご説明しています。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>真剣交際の返事を保留するときの公式ルール（11件の比較）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              連盟2件（IBJ・NNR）、結婚相談所7件、自治体の結婚支援センター2件の公式ページで、真剣交際の申し込みへの返事の期限、保留中の他の方との交際、保留できる期間、保留後に終了するときの手続きを確認しました。公式ページに記載が見当たらなかった項目は「記載なし」としています。ルールがないという意味ではありません。
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[1100px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={thName}>連盟・相談所・センター</th>
                    <th className={th}>返事の期限</th>
                    <th className={th}>保留中の他の方との交際</th>
                    <th className={th}>保留できる期間</th>
                    <th className={th}>保留後に終了するときの手続き</th>
                    <th className={th}>確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={tdName}>{r.name}</td>
                      <td className={cell}>{r.deadline}</td>
                      <td className={cell}>{r.other}</td>
                      <td className={cell}>{r.period}</td>
                      <td className={cell}>{r.end}</td>
                      <td className={td}><DocLinks docs={r.docs} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：表内の各公式ページ（いずれも{CHECKED}確認）。件数は当サイトが数えた値です。ツヴァイ・東京フォリパートナー・ヒーローマリッジ・イノセント・あおぞらマリアージュ・カメリア・表参道倶楽部の記載は各社の公式コラム・ブログで、利用規約ではありません。NNRの手引きは男性用・女性用で同じ内容です。長崎県のページはJavaScriptで表示されるため、ブラウザで表示した内容を確認しました。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>返事の期限：日数で定めているのは自治体のセンター</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              真剣交際の申し込みへの回答期限を、仕組みとして日数で定めていたのは次の2件です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>さっぽろ結婚支援センター</strong>：真剣交際の申し込みがあった日から7日以内に、「真剣交際する」「お友だち交際を継続」「お断り」のいずれかを回答します。真剣交際は見送り、交際は続けるという回答が用意されています。</li>
              <li><strong>あいたか（長崎県）</strong>：真剣交際の申し込みに対する回答期限は4日間です。</li>
            </ul>
            <p>
              IBJは、お見合い後の返事を当日中、遅くとも翌日の午後1時までに報告するよう定めていますが、真剣交際の申し込みへの返事の期限は公開ページに記載がありませんでした。NNRの手引きも、お見合いの申し込みへの回答期限（申し込み日時から10日以内）は定めていますが、真剣交際の申し込みへの回答期限は記載がありません。
            </p>
            <p>
              民間の相談所では、目安として日数を示している例が2件ありました。東京フォリパートナーは、婚活での保留は1週間前後が目安、最長2週間が現実的とし、保留する側は「1週間以内にお返事します」のように期限を明確に伝えるよう案内しています。あおぞらマリアージュは、その場で返事ができない場合も、遅くとも2週間以内に返事をするよう勧めています。いずれも規則ではなく、各社のコラムでの目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={SAPPORO_FAQ_URL} {...ext}>さっぽろ結婚支援センター「よくある質問」</a>〈真剣交際への移行希望に対する回答期限はありますか？〉、<a href={NAGASAKI_FAQ_URL} {...ext}>あいたか（長崎県）「よくある質問」</a>〈真剣交際とは？〉、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈お見合い後の流れ〉、<a href={NNR_F_URL} {...ext}>NNR「お見合い・交際～ご成婚までの手引き」女性用</a>、<a href={FOLLI_URL} {...ext}>東京フォリパートナー「告白保留とは？」</a>〈Q4〉〈Q10〉、<a href={AOZORA_URL} {...ext}>あおぞらマリアージュ「真剣交際のお返事は遅くとも2週間以内にして！」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>保留できる期間：交際期間の上限の中で判断します</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              保留そのものの上限を定めた公式の記載は、自治体の2件のほかには確認できませんでした。ただし、保留している期間も交際期間に含まれるため、交際期間の上限が実質的な期限になります。
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={thName}>連盟・センター</th>
                    <th className={th}>交際期間の上限</th>
                    <th className={th}>延長・期限切れの扱い</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>IBJ</td>
                    <td className={cell}>お見合い日から3ヵ月間</td>
                    <td className={cell}>延長は婚活カウンセラーに相談。延長して通算6ヵ月を経過すると成婚と同等の扱い</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>NNR</td>
                    <td className={cell}>お見合い日を起点に3か月</td>
                    <td className={cell}>双方の相談室に相談し、お相手の同意があれば最長6か月まで延長可</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>さっぽろ結婚支援センター</td>
                    <td className={cell}>お友だち交際は最大90日間</td>
                    <td className={cell}>回答で「お友だち交際を継続」を選べる</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>あいたか（長崎県）</td>
                    <td className={cell}>お友だち交際は30日間</td>
                    <td className={cell}>回答期限より先にお友だち交際の期限が切れる場合は、交際が解消</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              IBJ・NNRの加盟相談所では、保留が長引くと、真剣交際に入ってから成婚を判断する期間が短くなります。交際期間の残りがどのくらいあるかは、担当者にご確認ください。交際期間の数え方は<Link href="/knowledge/kousai-kikan/" className={linkCls}>結婚までの交際期間</Link>のページでご説明しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈交際期間〉〈交際期間中の禁止事項〉、<a href={NNR_F_URL} {...ext}>NNR「お見合い・交際～ご成婚までの手引き」女性用</a>〈交際期間について〉、<a href={SAPPORO_FAQ_URL} {...ext}>さっぽろ結婚支援センター「よくある質問」</a>〈「お友だち交際」とはなんでしょうか？〉、<a href={NAGASAKI_FAQ_URL} {...ext}>あいたか（長崎県）「よくある質問」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>保留中の他の方との交際</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              真剣交際は、双方が合意して成立するまでは始まりません。保留している間は仮交際（お友だち交際）の段階のままです。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>続けてよいと明記</strong>：東京フォリパートナーは、保留はまだ真剣交際の成立前のため、仮交際の他のお相手とは継続してよいと説明しています。えひめ結婚相談所カメリアも、プレ交際中は他の方とお見合いしても交際してもよいとしています。</li>
              <li><strong>並行交際の人数のルール</strong>：IBJは仮交際の人数に制限はないとしています。札幌市はお見合い成立からお友だち交際までの人数を3人まで、長崎県はお友だち交際できる人数を最大3名までとしています。</li>
              <li><strong>真剣交際に移行した後</strong>：IBJでは、真剣交際に移行すると他の会員との交際と、紹介・お相手検索がすべて停止し、決まっているお見合いもキャンセルになります。札幌市も、真剣交際のお相手はお一人のみとしています。</li>
            </ul>
            <p>
              保留する理由として、ほかに交際中の方がいることを挙げている相談所もあります（カメリア・イノセント）。保留を受けて真剣交際を承諾すると、他の方との交際は終了することになるためです。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={FOLLI_URL} {...ext}>東京フォリパートナー「告白保留とは？」</a>〈Q9〉、<a href={CAMELLIA_URL} {...ext}>えひめ結婚相談所カメリア「返事は保留」</a>、<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>〈仮交際は何人まで同時に交際できますか？〉、<a href={IBJ_SHINKEN_URL} {...ext}>IBJ「結婚相談所の真剣交際とは？」</a>〈真剣交際中のルール〉、<a href={SAPPORO_FAQ_URL} {...ext}>さっぽろ結婚支援センター「よくある質問」</a>、<a href={NAGASAKI_FAQ_URL} {...ext}>あいたか（長崎県）「よくある質問」</a>、<a href={INNOCENT_URL} {...ext}>イノセントのコラム</a>（いずれも{CHECKED}確認）。件数・分類は当サイトによるものです。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>保留された側の対応：相談所によって案内が異なります</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              保留された側の対応は、返事を催促しないという点では一致していましたが、期限の扱いとお相手の気持ちの確かめ方は相談所によって案内が分かれていました。
            </p>
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={thName}>項目</th>
                    <th className={th}>案内の内容</th>
                    <th className={th}>相談所</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>返事の期限</td>
                    <td className={cell}>いつまで待てば答えが出せそうかを確認する</td>
                    <td className={cell}>東京フォリパートナー・カメリア</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>返事の期限</td>
                    <td className={cell}>期限を押し付けず、期限を決めずに待つ</td>
                    <td className={cell}>ヒーローマリッジ</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>お相手の気持ちの確認</td>
                    <td className={cell}>担当者・相談所を通じて確かめる</td>
                    <td className={cell}>ツヴァイ・東京フォリパートナー・ヒーローマリッジ・カメリア</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>お相手の気持ちの確認</td>
                    <td className={cell}>不安なことがないかを本人に尋ねる</td>
                    <td className={cell}>イノセント・表参道倶楽部</td>
                  </tr>
                  <tr className="border-t border-[#E5DCCF] align-top">
                    <td className={tdName}>催促</td>
                    <td className={cell}>返事の催促はしない</td>
                    <td className={cell}>東京フォリパートナー・ヒーローマリッジ・イノセント</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              イノセントは、保留の理由は担当者経由でも聞き出せないことがあるため、お相手に直接聞いてみるべきとしています。一方、ツヴァイ・ヒーローマリッジは担当者を通じてお相手の気持ちを確かめるよう案内しています。所属する相談所の方針を、担当者にご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={FOLLI_URL} {...ext}>東京フォリパートナー「告白保留とは？」</a>〈Q6〉〈Q7〉、<a href={CAMELLIA_URL} {...ext}>えひめ結婚相談所カメリア「返事は保留」</a>〈いつまで待つ？〉、<a href={HERO_URL} {...ext}>ヒーローマリッジ「真剣交際への告白はいつ・どう伝える？」</a>〈「少し考えさせてください」と言われたとき〉、<a href={ZWEI_URL} {...ext}>ツヴァイ「結婚相談所の真剣交際とは？」</a>〈Q.真剣交際の申し込みを保留にされたら？〉、<a href={INNOCENT_URL} {...ext}>イノセントのコラム</a>、<a href={OMOTESANDO_URL} {...ext}>表参道倶楽部のコラム</a>（いずれも{CHECKED}確認）。分類は当サイトによるものです。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>保留中に気持ちが冷めた場合と、保留後に終了するときの手続き</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              保留が長引くと、申し込んだ側の気持ちが下がることを指摘している相談所があります。あおぞらマリアージュは、真剣交際の返事がなかなかもらえず、申し出た側から気持ちが下がってお断りされる可能性もあると説明しています。東京フォリパートナーも、長期の保留はお相手の温度感を下げるとしています。イノセントは、保留にされた時点で交際終了になる可能性を認識しておくよう案内しています。
            </p>
            <p>
              保留した側・保留された側のどちらが交際を終える場合も、手続きは担当者を通じて行います。当サイトが確認した11件のうち5件（IBJ・NNR・ツヴァイ・東京フォリパートナー・表参道倶楽部）が、終了は相談所（担当者）を通すと明記していました。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>IBJ</strong>：お断りの返事は担当の婚活カウンセラーを通じて行い、お相手に直接「NO」の意向を示すことは避けます。交際終了後は、お相手の連絡先を速やかに削除し、直接連絡を取ることは厳禁です。</li>
              <li><strong>NNR</strong>：交際終了を希望する場合は、お相手に直接伝えず、必ず所属の相談室に連絡します。終了後はお相手と連絡を取ることが禁止され、直ちに連絡先を削除します。</li>
              <li><strong>さっぽろ結婚支援センター</strong>：お友だち交際は「お友だち交際解除」ボタンでいつでも解消できます。</li>
            </ul>
            <p>
              なお、IBJは真剣交際に進んだ後のお断りについて、真剣交際は結婚前提の交際のため安易にお断りをしないよう注意を促しています。迷いが残る段階では、保留して交際期間の中で確かめることも選択肢になります。仮交際の終了の伝え方は<Link href="/knowledge/kari-kousai-shuryo/" className={linkCls}>仮交際の終了</Link>、真剣交際に進む前に確かめる項目は<Link href="/knowledge/kari-kousai-kakunin/" className={linkCls}>仮交際で確認すること</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={AOZORA_URL} {...ext}>あおぞらマリアージュのブログ</a>、<a href={FOLLI_URL} {...ext}>東京フォリパートナー「告白保留とは？」</a>〈2週間以上の保留が危険な理由〉、<a href={INNOCENT_URL} {...ext}>イノセントのコラム</a>〈次に進むことも視野に入れておく〉、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈交際終了の流れ〉、<a href={NNR_F_URL} {...ext}>NNR「お見合い・交際～ご成婚までの手引き」女性用</a>〈交際のお断りについて〉、<a href={SAPPORO_FAQ_URL} {...ext}>さっぽろ結婚支援センター「よくある質問」</a>、<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>〈真剣交際に進んだ後、やっぱりお断りすることはできますか？〉（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>札幌市・長崎県のシステムは停止しています（{CHECKED}時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              比較表に掲載した自治体のセンター2件は、外部事業者が運用する別の自治体のシステムで不正アクセスが確認されたことを受け、予防措置としてシステムを一時停止しています。長崎県は令和8年12月8日16時30分頃から当面の間停止しており、再開の時期は示されていません。札幌市は2026年12月18日の第2報で、再開の時期の目処を示せず停止期間は長期化する見通しとし、各種期限等の延長を検討していると案内しています。
            </p>
            <p>
              停止中は、真剣交際の申し込みや回答をシステムで行うことはできません。上の回答期限（7日以内・4日間）は、システムが稼働している場合のルールです。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={SAPPORO_STOP_URL} {...ext}>さっぽろ結婚支援センター「マッチングシステムの一時停止について（第2報）」</a>（2026年12月18日）、<a href={NAGASAKI_TOP_URL} {...ext}>長崎県婚活サポートセンター「あいたか」トップページ</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>日本仲人協会・TMS（全国結婚相談事業者連盟）の公開ページでの、真剣交際の返事の保留に関する定め</li>
              <li>IBJ・NNRの会員規約や会員向けシステムで、真剣交際の申し込みへの回答期限が定められているか（公開ページ・公開資料には記載なし）</li>
              <li>保留から真剣交際に進んだ割合や、保留の平均日数の統計</li>
              <li>比較表で「記載なし」とした項目の、各社の実際の運用</li>
            </ul>
            <p>会員向けの資料や担当者の案内で定められている可能性があります。ご利用前に、所属する相談所・センターの担当者にご確認ください。各連盟の違いは<Link href="/knowledge/renmei/" className={linkCls}>結婚相談所の連盟</Link>のページでご説明しています。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/shinken-dashin/" className={pill}>真剣交際の打診と切り出し方</Link>
            <Link href="/knowledge/shinken-kousai/" className={pill}>真剣交際とは・何回目のデートで進むか</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className={pill}>仮交際で確認すること</Link>
            <Link href="/knowledge/kari-kousai-shuryo/" className={pill}>仮交際の終了</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className={pill}>仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/kousai-kikan/" className={pill}>結婚までの交際期間</Link>
            <Link href="/knowledge/omiai-kekka/" className={pill}>お見合いの結果と返事の期限</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟</Link>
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

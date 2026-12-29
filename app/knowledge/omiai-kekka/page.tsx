import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// お見合い後の結果（交際希望・お断り）の報告期限と、お見合い申し込みへの返事の期限について、
// IBJ（日本結婚相談所連盟）・日本仲人協会と結婚相談所各社の公式文書（ルール＆マナー・利用規約・よくある質問）を
// 2026-12-13 に当サイトが直接取得して確認したもの（推測で埋めていない）。期限の文言は原文に沿って要約。
// ・IBJ https://www.ibjapan.com/success/manners 〈お見合い後の流れ〉〈お見合いの申込みへの返事〉〈お見合い成立後の流れ〉
//   https://www.ibjapan.com/success/omiai 〈お見合い当日の流れ〉7.結果報告、https://www.ibjapan.com/faq/ 〈お見合いはどのような流れで行われますか？〉
// ・結果報告の期限を確認できた5件：IBJ（manners）、IBJメンバーズ https://www.loungemembers.com/faq、ムスベル https://www.musbell.co.jp/faq/、
//   ベルロード縁結びサポート https://online.bell-road.com/sitsu/、エン婚活エージェント https://en-konkatsu.com/rule/ 第8条（2026年7月1日改定）
// ・日本仲人協会 https://omiaink.com/member/flow/ STEP5（期限の記載なし）
// ・naco-do https://naco-do.com/tos 第13条2項(4)（2026年10月22日改定。JavaScript描画のため headless で取得）
// ・期限の記載を確認できなかった社と確認したページは noneRows の url 列。
// ・「5件」「15社」は rows・noneRows の件数（当サイトが数えた値）。行を変えたら本文の数も直す。

const CHECKED = "2026年12月13日";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const IBJ_OMIAI_URL = "https://www.ibjapan.com/success/omiai";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const EN_RULE_URL = "https://en-konkatsu.com/rule/";
const NACODO_TOS_URL = "https://naco-do.com/tos";
const NAKOUDO_FLOW_URL = "https://omiaink.com/member/flow/";

type Row = {
  name: string;
  /** お見合い後の結果報告の期限 */
  deadline: string;
  /** 報告先・方法など */
  how: string;
  doc: string;
  url: string;
};

const rows: Row[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    deadline: "できれば当日中、遅くとも翌日の午後1時まで",
    how: "お相手に直接ではなく婚活カウンセラーへ伝える。お見合い後の返事や連絡先交換はシステムを介して行う",
    doc: "お見合いと交際のルール＆マナー〈お見合い後の流れ〉",
    url: IBJ_MANNERS_URL,
  },
  {
    name: "IBJメンバーズ",
    deadline: "翌日の13時まで",
    how: "交際意思を担当カウンセラーへ報告。お相手のカウンセラーから交際意思を確認できたら、カウンセラー間で連絡先を受け渡す",
    doc: "よくあるご質問〈お相手とどのように連絡先を交換すればよいのですか？〉",
    url: "https://www.loungemembers.com/faq",
  },
  {
    name: "ムスベル",
    deadline: "お見合いを行った翌日の13:00まで",
    how: "担当の専任仲人へ結果を報告。お互いに次回も会いたい場合、双方の専任仲人が連絡先を伝える",
    doc: "よくあるご質問〈お相手の連絡先はいつ、どのように知ることができるのですか？〉",
    url: "https://www.musbell.co.jp/faq/",
  },
  {
    name: "ベルロード縁結びサポート",
    deadline: "お見合い終了から24時間以内が目安",
    how: "システムに「お断り」か「交際へ進む」かを入力。双方が「交際へ進む」の場合に仮交際へ",
    doc: "よくある質問〈お見合い後はどうするのでうか？〉（原文表記のまま）",
    url: "https://online.bell-road.com/sitsu/",
  },
  {
    name: "エン婚活エージェント",
    deadline: "ファーストコンタクト（お見合い）の翌日中",
    how: "回答期限内に会員専用ページから回答する",
    doc: "会員規約 第8条2項（2026年7月1日改定）",
    url: EN_RULE_URL,
  },
];

const noneRows: { name: string; note: string; url: string; label: string }[] = [
  { name: "日本仲人協会", note: "お見合い終了後に結果を婚活アドバイザーに知らせると記載。期限の記載はなし", url: NAKOUDO_FLOW_URL, label: "活動の流れ" },
  { name: "リングベル", note: "お見合い後、お互いが希望すると交際が始まると記載", url: "https://ringbell-marriage.com/faq", label: "よくある質問・利用規約" },
  { name: "東京フォリパートナー", note: "—", url: "https://folli.jp/faq/", label: "よくある質問" },
  { name: "P!っと縁結び", note: "双方が交際を希望した場合のみ電話番号を交換できると記載", url: "https://pi-enmusubi.pipjapan.co.jp/faq", label: "よくある質問" },
  { name: "naco-do（ナコード）", note: "お見合い後の報告期限は記載なし（申し込みへの返答は下記）", url: NACODO_TOS_URL, label: "利用規約" },
  { name: "スマリッジ", note: "「当社からの連絡に対する回答期限等」は別途定めるルールに従うと記載。期間の記載はなし", url: "https://s-marriage.jp/userpolicy/", label: "利用規約" },
  { name: "ツヴァイ", note: "—", url: "https://www.zwei.com/qa/", label: "よくあるご質問" },
  { name: "オーネット", note: "—", url: "https://onet.co.jp/service/qa/", label: "よくある質問" },
  { name: "パートナーエージェント", note: "—", url: "https://www.p-a.jp/visitor/questions/", label: "Q&A" },
  { name: "サンマリエ", note: "—", url: "https://www.sunmarie.co.jp/qa/", label: "よくある質問" },
  { name: "FIORE（フィオーレ）", note: "—", url: "https://www.total-marriage.com/faq/", label: "よくあるご質問" },
  { name: "ヒーローマリッジ", note: "—", url: "https://heromarriage.jp/faq/", label: "よくある質問" },
  { name: "ウェルスマ", note: "サポート内容に「お相手へのお見合い・交際結果のお返事代行」と記載", url: "https://www.wealsma.com/faq/", label: "よくあるご質問" },
  { name: "Code For Marriage", note: "—", url: "https://cf-m.jp/faq", label: "よくある質問" },
  { name: "nikoブライダル", note: "—", url: "https://www.niko-bridal.jp/faq", label: "よくあるご質問" },
];

export const metadata: Metadata = {
  title: "お見合いの結果はいつ？返事の期限を結婚相談所の公式ルールで比較",
  description:
    "お見合い後の交際希望・お断りの返事の期限を、IBJと結婚相談所各社の公式ルール・規約・FAQで確認しました。IBJは「できれば当日中、遅くとも翌日の午後1時まで」と案内しています。お見合い申し込みへの返事の期限もあわせて整理しています。",
  alternates: { canonical: "/knowledge/omiai-kekka/" },
};

const faqs = [
  {
    q: "お見合いの結果はいつまでに伝えればよいですか？",
    a: "IBJは、交際に進むかどうかの結論はできるだけ早く出すのがマナーとし、「できれば当日中に、遅くとも翌日の午後1時まで」に婚活カウンセラーへ報告するよう案内しています。当サイトが2026年12月13日に確認したところ、IBJメンバーズとムスベルも翌日13時まで、ベルロード縁結びサポートはお見合い終了から24時間以内を目安、エン婚活エージェントはお見合いの翌日中を期限としていました。所属する相談所によって期限が異なる場合があるため、担当者にご確認ください。",
  },
  {
    q: "お相手の結果（交際希望かお断りか）はいつわかりますか？",
    a: "IBJメンバーズは、お見合いの翌日13時までに交際意思を報告し、お相手のカウンセラーから交際意思を確認できた後に、カウンセラー間で連絡先を受け渡すと案内しています。ムスベルも、お互いに次回も会いたい場合に双方の専任仲人が連絡先を伝えるとしています。双方の報告がそろってから結果が伝わる仕組みのため、お相手の結果がわかる時刻は報告期限やお相手の報告のタイミングによって変わります。何時に知らされるかを明記した公式文書は、当サイトでは確認できませんでした。",
  },
  {
    q: "お見合い申し込みの返事は何日以内にすればよいですか？",
    a: "IBJは、お見合いの申込みへの返事は「速やかに」するのがマナーと案内していますが、公開ページに日数の記載はありませんでした。エン婚活エージェントは、当社からの紹介への回答期限を「紹介日の翌日から7日目まで」と会員規約で定めています。naco-doは、期限内に返答しないとお見合いを希望しない扱いになる「自動見送り」があると規約に記載していますが、期限の日数は規約では確認できませんでした。具体的な日数は、所属する相談所や連盟のシステムでご確認ください。",
  },
  {
    q: "返事の期限を過ぎるとどうなりますか？",
    a: "エン婚活エージェントは、紹介への回答期限を過ぎると、自動的にその紹介を拒否したものとみなすと定めています。naco-doも、申し込みに期限内に返答しない場合はお見合いを希望しない操作が自動的に行われる（自動見送り）と規約に記載しています。お見合い後の結果報告が期限を過ぎた場合の扱いは、当サイトが確認した公開文書には記載がありませんでした。間に合わない場合は、期限前に担当者へ連絡しておくことをおすすめします。",
  },
  {
    q: "お見合いの結果をお相手に直接伝えてもよいですか？",
    a: "IBJは、お見合い後はお相手に直接返事をするのではなく、婚活カウンセラーへ伝えるのがルールと案内しています。また、IBJのよくある質問では、お見合い後の返事や交際成立後の連絡先交換はすべてシステムを介して行うと説明しています。IBJは、お見合い時に名刺交換を含む当人同士の連絡先交換を禁止しています。",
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
  headline: "お見合いの結果はいつ？返事の期限を結婚相談所の公式ルールで比較",
  description: "お見合い後に交際希望・お断りを伝える期限と、お見合い申し込みへの返事の期限を、IBJのルール＆マナーと結婚相談所各社の利用規約・よくある質問で確認して整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/omiai-kekka/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "お見合いの結果と返事の期限", item: "https://mu-su-bi-ba.com/knowledge/omiai-kekka/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";

export default function KnowledgeOmiaiKekka() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "お見合いの結果と返事の期限" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          お見合いの結果はいつ？返事の期限を結婚相談所の公式ルールで比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（期限は同日に IBJ・日本仲人協会の公式サイトと各社公式サイトの利用規約・よくある質問で確認。社数の集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />お見合いの結果は、翌日の昼ごろまでに担当者へ伝えるルールが一般的です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJは、交際に進むかどうかの結論を<strong>「できれば当日中に、遅くとも翌日の午後1時まで」</strong>に婚活カウンセラーへ報告するよう案内しています。お相手に直接伝えるのではなく、カウンセラーを通すのがルールです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが公式文書で期限を確認できたのはIBJを含む<strong>5件</strong>です。IBJメンバーズ・ムスベルは<strong>翌日13時まで</strong>、ベルロード縁結びサポートは終了から24時間以内が目安、エン婚活エージェントは<strong>翌日中</strong>でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>お相手の結果は、双方の報告がそろった後に担当者から伝えられます。何時に知らされるかを明記した公式文書は確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>お見合い<strong>申し込みへの返事</strong>について、IBJは「速やかに」と案内しており、日数は公開ページに記載がありません。エン婚活エージェントは紹介への回答期限を「紹介日の翌日から7日目まで」と定めています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お見合い後の結果報告の期限（公式文書で確認できた5件）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>IBJのルールと、結婚相談所各社の公式文書でお見合い後の結果報告の期限を確認できたものを、原文の内容に沿って整理しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>結果報告の期限</th><th className={th}>報告先・その後の流れ</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}><strong>{r.deadline}</strong></td><td className={cell}>{r.how}</td><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              5件のうち3件（IBJ・IBJメンバーズ・ムスベル）は、期限を「翌日の13時（午後1時）」としています。ムスベルはIBJのほか、JBU全国結婚相談所連盟・BIU日本ブライダル連盟・TMSの相談所ネットワークも利用していると案内しています。エン婚活エージェントの規約では、お見合いにあたる対面を「ファーストコンタクト」と呼び、「本サービスを通じて会員が他の会員と実際に会うこと」と定義しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式文書、<a href={IBJ_OMIAI_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いの仕組みと流れ」</a>〈お見合い当日の流れ〉、<a href={IBJ_FAQ_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「よくある質問」</a>（いずれも{CHECKED}確認）。件数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お相手の結果がわかるまでの流れ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJの「お見合いの仕組みと流れ」では、お見合い当日の流れを「待ち合わせ→挨拶→着席・注文→会話→お会計→解散→結果報告」としています。解散した後に、交際を希望するかどうかの結果を婚活カウンセラーへ報告します。
            </p>
            <p>
              IBJメンバーズは、翌日13時までに交際意思を報告した後、お相手のカウンセラーから交際意思を確認できたら、双方のカウンセラー間で連絡先を受け渡すと案内しています。IBJのルール＆マナーでは、仮交際が成立したらカウンセラーを通じて連絡先を交換し、連絡先交換の当日に男性から連絡するのがマナーとしています。
            </p>
            <p>
              このように、お相手の結果は<strong>双方の報告がそろった後</strong>に担当者から伝えられます。報告期限が翌日13時の相談所では、お相手が期限ぎりぎりに報告した場合、結果が伝わるのは翌日の午後以降になると考えられます。ただし、結果を知らせる時刻を明記した公式文書は当サイトでは確認できなかったため、目安として受け止めてください。仮交際に進んだ後の流れは、<Link href="/knowledge/kari-kousai-kakuritsu/" className="text-[#A08447] underline">仮交際から真剣交際に進む確率</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_OMIAI_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いの仕組みと流れ」</a>、<a href={IBJ_MANNERS_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いと交際のルール＆マナー」</a>〈連絡先交換とファーストコール〉、<a href="https://www.loungemembers.com/faq" target="_blank" rel="noopener noreferrer" className="underline">IBJメンバーズ「よくあるご質問」</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お見合い申し込みへの返事は何日以内か</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>お見合いの申し込みを受けた側が、受けるか見送るかを返事する期限について、公式文書の記載は次のとおりです。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>IBJ</strong>：申込みへの返事は「速やかに」するのがマナーとし、待たせすぎるとお相手に失礼になり、ご縁のタイミングを逃す可能性があると説明しています。また、1カ月以内にお見合いできるスケジュールが空いていない場合は、安易にOKの返事をしないよう求めています。日数の記載は公開ページにはありませんでした。</li>
              <li><strong>エン婚活エージェント</strong>：当社からの紹介への回答は「紹介日の翌日から7日目まで」が期限で、期限を過ぎると自動的にその紹介を拒否したものとみなすと定めています（会員規約 第8条1項）。会員同士の申し込みではなく、当社からの紹介についての規定です。</li>
              <li><strong>naco-do</strong>：自分への申し込みに期限内に返答しないと、お見合いを希望しない操作が自動的に行われる「自動見送り」があると規約に記載しています。期限の日数は規約では確認できませんでした。また、申し込み後に相手の回答を待っている間に自分の都合で申し込みを取り消す場合、naco-do内・JBA経由・SCRUM経由では1件につき2,000円の違約金がかかると定めています（第13条2項(4)）。</li>
            </ul>
            <p>
              申し込みを受けて成立した後の日程調整についても、期限を設けている例があります。IBJは、お見合い成立後1週間以内にお見合い希望日を婚活カウンセラーへ伝えるよう案内しています（実際のお見合い日は原則1ヵ月以内の日程）。ベルロード縁結びサポートも、成立後は原則1週間以内にお見合い日程を決めるとしています。成立したお見合いを取り消す場合の費用は、<Link href="/knowledge/omiai-cancel/" className="text-[#A08447] underline">お見合いのキャンセル料</Link>のページで各社の規約を比較しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_MANNERS_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「お見合いと交際のルール＆マナー」</a>〈お見合いの申込みへの返事〉〈お見合い成立後の流れ〉、<a href={EN_RULE_URL} target="_blank" rel="noopener noreferrer" className="underline">エン婚活エージェント 会員規約</a> 第8条、<a href={NACODO_TOS_URL} target="_blank" rel="noopener noreferrer" className="underline">naco-do 利用規約</a>（2026年10月22日改定）、<a href="https://online.bell-road.com/sitsu/" target="_blank" rel="noopener noreferrer" className="underline">ベルロード縁結びサポート「よくある質問」</a>（いずれも{CHECKED}確認）。naco-doの利用規約はJavaScriptで表示されるページのため、ブラウザで表示した内容を確認しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">期限の記載を確認できなかった15社</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              次の15社・団体は、公式サイトのよくある質問・利用規約・活動の流れを確認しましたが、お見合い後の結果報告の期限を確認できませんでした。会員向けの資料や担当者からの案内で期限が定められている可能性があるため、「期限がない」という意味ではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>結果報告の期限</th><th className={th}>関連する記載</th><th className={th}>確認したページ</th></tr></thead>
                <tbody>
                  {noneRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>公式で記載を確認できず</td><td className={cell}>{r.note}</td><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.label}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              日本仲人協会は「仮交際」の仕組みがなく、交際が成立した時点で成婚に向けた真剣な交際が始まると案内しています。連盟ごとの仕組みの違いは、<Link href="/knowledge/renmei/" className="text-[#A08447] underline">結婚相談所の連盟</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ（いずれも{CHECKED}確認）。スマリッジの公式トップには、不正アクセスへの対応のためサービスを一時停止する旨の告知が同日時点で表示されていましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結果を伝える前に確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトでは、お見合いの前に担当者へ次の点を確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>お見合い後の結果報告の期限（日時）と、報告の方法（システム入力・電話・チャットなど）</li>
              <li>お相手の結果が伝えられるタイミングと方法</li>
              <li>申し込みを受けた場合の返事の期限と、期限を過ぎた場合の扱い（自動見送りの有無）</li>
              <li>成立後の日程調整の期限</li>
            </ul>
            <p>
              迷って結論が出ない場合も、期限までに担当者へ相談することが大切です。入会からお見合い・交際・成婚までの全体の流れは<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>、お見合い当日のお茶代の扱いは<Link href="/knowledge/omiai-warikan/" className="text-[#A08447] underline">お見合いの割り勘</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、ルール・期限は各社の公式サイトと担当者の案内でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの割り勘</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/kousai-kikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚までの交際期間</Link>
            <Link href="/knowledge/kojinjouhou/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の個人情報の扱い</Link>
            <Link href="/knowledge/gakureki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">学歴と婚活（高卒の婚活）</Link>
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

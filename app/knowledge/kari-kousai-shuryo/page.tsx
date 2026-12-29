import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 仮交際（プレ交際）を終了するときのルール（伝え方・終了後の連絡・一度も会わずに終了した場合の費用・復縁の申し出）を、
// 連盟と結婚相談所各社の公式文書（ルール＆マナー・会員向け手引き・利用規約・よくある質問・公式コラム）で
// 2026-12-14 に当サイトが直接取得して確認したもの（推測で埋めていない）。文言は原文に沿って要約。
// 統計表（e-Stat 等）は使っていない（statInfId なし）。数字は各社の規約・FAQ記載の金額と、当サイトが数えた件数のみ。
// ・IBJ https://www.ibjapan.com/success/manners 〈STEP3交際編〉「交際のキャンセル料」「交際終了の流れ」「交際期間」
//   https://www.ibjapan.com/faq/ 〈真剣交際に進んだ後、やっぱりお断りすることはできますか？〉〈仮交際は何人まで同時に交際できますか？〉
// ・NNR（日本仲人連盟）「NNR お見合い・交際～ご成婚までの手引き」女性用 https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf
//   男性用 https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf 〈交際のお断りについて〉〈交際期間について〉〈交際になったら〉
//   （PDF のプロパティ上の作成日は 2026-10-06。女性用・男性用で「交際のお断りについて」の内容が同じであることを当サイトが照合）
// ・ムスベル https://www.musbell.co.jp/faq/ 〈交際を終了したい場合、自分から伝えないといけませんか？〉
// ・ベルロード縁結びサポート https://online.bell-road.com/sitsu/ 〈交際を終了したい場合は？〉〈交際期間はどれくらいあるのですか？〉
// ・P!っと縁結び https://pi-enmusubi.pipjapan.co.jp/faq 〈相手と合わず、途中でプレ交際や真剣交際をやめたい場合はどうすれば良いですか?〉
// ・リングベル 利用規約 https://ringbell-marriage.com/terms 第11条6項・第18条、よくある質問 https://ringbell-marriage.com/faq〈その他違約金はありますか？〉
// ・エン婚活エージェント 会員規約 https://en-konkatsu.com/rule/ 第16条(7)・第17条(6)（2026年7月1日改定）
// ・naco-do 利用規約 https://naco-do.com/tos 第8条(13)・第13条2項(6)（2026年10月22日改定。JavaScript描画のため headless で取得）
// ・復縁（交際終了後の再交際の申し出）は規約・FAQでの記載を確認できず、各社公式サイトのコラムで確認：
//   エン婚活エージェント https://en-konkatsu.com/column/35623/（2026/07/02）、
//   パートナーエージェント https://www.p-a.jp/word/2022-09-02.html（2022年の記事）、
//   サンマリエ https://www.sunmarie.co.jp/blog/konkatsu-blog-240522-3/（2024/5/22公開・更新）
//   相談所を通さない成婚の違約金：NNR 手引き〈交際期間について〉（成婚料の倍額）、IBJ manners〈交際期間中の禁止事項〉（調査費用および成婚料相当）
// ・「8件」は rows の件数、「9社」は noneNames の件数（当サイトが数えた値）。行を変えたら本文の数も直す。
// ・ツヴァイ（https://www.zwei.com/）は 2026-12-14 に 403 で取得できず、本文に掲載していない。
//   スマリッジは公式サイトに不正アクセス対応のためサービス一時停止の告知（同日確認）があり、本文に掲載していない。

const CHECKED = "2026年12月14日";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const NNR_F_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_female.pdf";
const NNR_M_URL = "https://nnrs.nakodo.co.jp/member/document/file/guidance_male.pdf";
const RINGBELL_TERMS_URL = "https://ringbell-marriage.com/terms";
const EN_RULE_URL = "https://en-konkatsu.com/rule/";
const NACODO_TOS_URL = "https://naco-do.com/tos";
const EN_COLUMN_URL = "https://en-konkatsu.com/column/35623/";
const PA_COLUMN_URL = "https://www.p-a.jp/word/2022-09-02.html";
const SUNMARIE_COLUMN_URL = "https://www.sunmarie.co.jp/blog/konkatsu-blog-240522-3/";

type Row = {
  name: string;
  /** 終了の伝え方 */
  how: string;
  /** 終了後のお相手への連絡・連絡先 */
  after: string;
  /** 一度も会わずに終了した場合 */
  noDate: string;
  doc: string;
  url: string;
};

const rows: Row[] = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    how: "担当の婚活カウンセラーを通じて伝える。お相手に直接「NO」の意向を示すことは避ける",
    after: "連絡先は速やかに登録を削除。終了したお相手への直接の連絡は厳禁（迷惑行為とみなす）",
    noDate: "正当な理由なく一度も会わずに交際中止することはルール＆マナー違反。所定のキャンセル料（金額は公開ページに記載なし）",
    doc: "お見合いと交際のルール＆マナー〈交際終了の流れ〉〈交際のキャンセル料〉",
    url: IBJ_MANNERS_URL,
  },
  {
    name: "NNR（日本仲人連盟）",
    how: "お相手に直接伝えず、必ず所属の相談室に連絡する。お相手からのお断りも相談室を通して来る",
    after: "終了後にお相手と連絡を取ることは禁止。直ちに連絡先を削除",
    noDate: "LINEなどのやり取りの結果、一度も会わずに交際を取りやめた場合は違約金が発生（金額の記載なし）",
    doc: "お見合い・交際～ご成婚までの手引き（女性用・男性用）〈交際のお断りについて〉",
    url: NNR_F_URL,
  },
  {
    name: "ムスベル",
    how: "終了の意思を専任仲人が本人に代わってお相手に伝える",
    after: "公開ページでは記載を確認できず",
    noDate: "公開ページでは記載を確認できず",
    doc: "よくあるご質問〈交際を終了したい場合、自分から伝えないといけませんか？〉",
    url: "https://www.musbell.co.jp/faq/",
  },
  {
    name: "ベルロード縁結びサポート",
    how: "ベルロード縁結びサポートに連絡し、相談所を通じて終了する。当人同士で伝えることはトラブルの原因になると説明",
    after: "公開ページでは記載を確認できず",
    noDate: "公開ページでは記載を確認できず",
    doc: "よくある質問〈交際を終了したい場合は？〉",
    url: "https://online.bell-road.com/sitsu/",
  },
  {
    name: "P!っと縁結び",
    how: "交際の中止など言いづらいことはカウンセラーへ相談し、カウンセラーからお相手の相談所へ取り次ぐ",
    after: "公開ページでは記載を確認できず",
    noDate: "公開ページでは記載を確認できず",
    doc: "よくあるご質問〈途中でプレ交際や真剣交際をやめたい場合はどうすれば良いですか?〉",
    url: "https://pi-enmusubi.pipjapan.co.jp/faq",
  },
  {
    name: "リングベル",
    how: "当社を通じて交際終了の連絡をする（連絡を受けた側の義務として規定）",
    after: "連絡を受けた場合は直ちに通信・交際を停止・終了し、知り得た個人情報を速やかに削除。交際の強要・つきまとい等は禁止",
    noDate: "交際承諾後、一度も会わないまま中止する場合は20,000円（税込）。FAQでは終了を申し出た側が負担と記載",
    doc: "利用規約 第11条6項・第18条",
    url: RINGBELL_TERMS_URL,
  },
  {
    name: "エン婚活エージェント",
    how: "規約では伝え方の記載を確認できず",
    after: "交際中止後は速やかに相手方の連絡先その他個人情報を破棄し、連絡も取ってはならない",
    noDate: "規約では記載を確認できず。交際中・交際中止後に当社を通じて金品の返却をすることや返却を求めることはできない",
    doc: "会員規約 第16条(7)・第17条(6)（2026年7月1日改定）",
    url: EN_RULE_URL,
  },
  {
    name: "naco-do（ナコード）",
    how: "規約では伝え方の記載を確認できず",
    after: "交際中の物品・金銭の授受・貸借は禁止。交際終了後に借りた物品の返却に当社が介入する場合は手数料5,500円",
    noDate: "双方同意のもと仮交際・真剣交際に入ったのに一度も会わずに交際終了した場合は1件10,000円",
    doc: "利用規約 第8条(13)・第13条2項(6)（2026年10月22日改定）",
    url: NACODO_TOS_URL,
  },
];

const noneNames: { name: string; url: string }[] = [
  { name: "オーネット", url: "https://onet.co.jp/service/qa/" },
  { name: "パートナーエージェント", url: "https://www.p-a.jp/visitor/questions/" },
  { name: "サンマリエ", url: "https://www.sunmarie.co.jp/qa/" },
  { name: "東京フォリパートナー", url: "https://folli.jp/faq/" },
  { name: "FIORE（フィオーレ）", url: "https://www.total-marriage.com/faq/" },
  { name: "ヒーローマリッジ", url: "https://heromarriage.jp/faq/" },
  { name: "ウェルスマ", url: "https://www.wealsma.com/faq/" },
  { name: "Code For Marriage", url: "https://cf-m.jp/faq" },
  { name: "nikoブライダル", url: "https://www.niko-bridal.jp/faq" },
];

const TITLE = "仮交際終了は女性からでもよい？伝え方・理由・終了後の連絡・復縁の可否をIBJ・NNRと結婚相談所の公式ルールで比較";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "仮交際の終了を女性から伝える場合のルールを、IBJ・NNRと結婚相談所各社の公式規約・FAQで確認しました。担当者を通じて伝え、終了後はお相手に直接連絡しないという点は男女で同じです。理由の扱い、一度も会わずに終了した場合の費用、復縁の申し出も整理しています。",
  alternates: { canonical: "/knowledge/kari-kousai-shuryo/" },
};

const faqs = [
  {
    q: "仮交際の終了を女性から伝えてもよいですか？",
    a: "問題ありません。当サイトが2026年12月14日に確認した連盟・相談所の公式文書では、交際終了の伝え方に男女の区別はありませんでした。NNR（日本仲人連盟）は女性用・男性用の手引きの両方に、お相手に直接伝えず所属の相談室に連絡すること、終了後はお相手と連絡を取らず連絡先を削除することを同じ内容で記載しています。IBJのルール＆マナーで男性からとされているのは、交際成立後の最初の連絡（ファーストコール）であり、交際終了の伝え方ではありません。",
  },
  {
    q: "仮交際の終了はお相手に直接伝えてもよいですか？",
    a: "公式文書で確認できた範囲では、いずれも担当者を通じて伝える方式です。IBJは担当の婚活カウンセラーを通じて行い、お相手に直接「NO」の意向を示すことは避けるよう案内しています。ベルロード縁結びサポートは、当人同士で交際終了を伝えることはトラブルの原因になるため、結婚相談所を通じて終了すると説明しています。",
  },
  {
    q: "交際を終了する理由をお相手に伝える必要はありますか？",
    a: "理由をお相手に伝えることを義務とする記載は、当サイトが確認した規約・FAQでは見当たりませんでした。ムスベルは、終了の意思を専任仲人が本人に代わってお相手に伝えると案内しています。パートナーエージェントの公式コラムでは、担当者（コンシェルジュ）にはできるだけ詳しく理由を話すよう勧めています。理由がお相手にどこまで伝わるかは所属する相談所によって異なるため、担当者にご確認ください。",
  },
  {
    q: "仮交際の終了に期限はありますか？",
    a: "終了を申し出る期限を定めた公式文書は確認できませんでした。一方で交際期間には上限があり、IBJはお見合い日から3ヵ月、NNRはお見合い日を起点に3か月（双方の同意があれば最長6か月まで延長可）としています。気持ちが決まった時点で早めに担当者へ伝えることをおすすめします。",
  },
  {
    q: "交際終了した相手と復縁（再交際）することはできますか？",
    a: "規約・FAQで復縁の可否を定めた記載は確認できませんでした。各社の公式コラムでは、エン婚活エージェントが「復縁を希望することは可能」とし、担当アドバイザーへの相談を案内しています。パートナーエージェントは復縁の申し込みは可能としつつ、復縁を厳しく制限している相談所もあるため、所属する相談所への確認から始めるよう説明しています。いずれもお相手に直接連絡することはルール違反とされています。",
  },
  {
    q: "一度も会わずに仮交際を終了するとどうなりますか？",
    a: "費用がかかる場合があります。リングベルは交際承諾後に一度も会わずに中止する場合20,000円（税込）、naco-doは双方同意のもと交際に入ったのに一度も会わずに終了した場合1件10,000円と規約で定めています。IBJはルール＆マナー違反として所定のキャンセル料、NNRは違約金が発生すると案内していますが、金額は公開文書に記載がありませんでした。",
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
  description: "仮交際を終了するときの伝え方、終了後の連絡禁止、一度も会わずに終了した場合の費用、復縁の申し出について、IBJ・NNRと結婚相談所各社の公式文書で確認して整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kari-kousai-shuryo/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "仮交際の終了の伝え方と復縁", item: "https://mu-su-bi-ba.com/knowledge/kari-kousai-shuryo/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const inLink = "text-[#A08447] underline";

export default function KnowledgeKariKousaiShuryo() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "仮交際の終了の伝え方と復縁" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">{TITLE}</h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（ルールは同日に IBJ・NNR の公式文書と各社公式サイトの利用規約・よくある質問・コラムで確認。件数の集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />仮交際の終了は女性からでも伝えられ、ルールは男女で同じです
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが確認した連盟・相談所の公式文書では、交際終了の伝え方に<strong>男女の区別はありません</strong>でした。NNR（日本仲人連盟）は女性用・男性用の手引きに同じ内容のルールを記載しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>終了は<strong>お相手に直接伝えず、担当のカウンセラー（相談室・仲人）を通じて</strong>伝えます。公式文書で伝え方を確認できた6件はいずれもこの方式です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>終了後は<strong>お相手への直接の連絡は禁止</strong>で、連絡先の削除を求められます（IBJ・NNR・リングベル・エン婚活エージェント）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>理由をお相手に伝える義務や、終了を申し出る期限を定めた公式文書は確認できませんでした。<strong>一度も会わずに終了</strong>すると、10,000〜20,000円の費用を規約で定めている相談所があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>復縁</strong>の可否を規約で定めた例は確認できませんでした。公式コラムでは、担当者を通じて申し出ることは可能とする一方、制限している相談所もあると説明されています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">仮交際を終了するときの公式ルール（8件の比較）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>連盟と結婚相談所各社の公式文書で、交際終了のルールを確認できたものを原文の内容に沿って整理しました。「確認できず」は公開ページに記載が見当たらなかったという意味で、ルールがないという意味ではありません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>連盟・相談所</th><th className={th}>終了の伝え方</th><th className={th}>終了後の連絡・連絡先</th><th className={th}>一度も会わずに終了した場合</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={cell}>{r.how}</td><td className={cell}>{r.after}</td><td className={cell}>{r.noDate}</td><td className={td}><a href={r.url} {...ext}>{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              8件のうち、終了の伝え方を確認できたのは6件（IBJ・NNR・ムスベル・ベルロード縁結びサポート・P!っと縁結び・リングベル）で、いずれも担当者を通じて伝える方式です。終了後のお相手への連絡を禁止していることを確認できたのは4件（IBJ・NNR・リングベル・エン婚活エージェント）でした。naco-doとエン婚活エージェントの規約には、交際中の物品・金銭のやり取りや、終了後の物品の返却に関する定めがあります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式文書、<a href={NNR_M_URL} {...ext}>NNR「お見合い・交際～ご成婚までの手引き」男性用</a>、<a href="https://ringbell-marriage.com/faq" {...ext}>リングベル「よくある質問」</a>（いずれも{CHECKED}確認）。naco-doの利用規約はJavaScriptで表示されるページのため、ブラウザで表示した内容を確認しました。件数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">女性から終了を伝える場合のルールの違い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトが確認した公式文書には、女性から交際終了を申し出ることを制限する記載や、男女で手続きを分ける記載はありませんでした。NNRは女性用と男性用で別々の手引きを公開していますが、「交際のお断りについて」の内容は、お相手の呼び方（「お相手の男性」「お相手女性」）を除いて同じです。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>女性用</strong>：交際終了を希望する場合は、お相手の男性に直接伝えず、必ず所属の相談室に連絡する。お相手からのお断りも相談室を通して来る。終了後はお相手と連絡を取ることは禁止で、直ちに連絡先を削除する。</li>
              <li><strong>男性用</strong>：交際終了を希望する場合は、お相手女性に直接伝えず、必ず所属の相談室に連絡する。以降は女性用と同じ内容。</li>
            </ul>
            <p>
              なお、IBJのルール＆マナーには男女で役割が分かれている項目があります。仮交際が成立した後の最初の連絡（ファーストコール）は連絡先交換の当日に男性から行うのがマナーとされ、お見合い当日のお茶代も男性が支払うルールです。交際終了の手続きについては、このような男女の区別は記載されていません。お見合いのお茶代の扱いは<Link href="/knowledge/omiai-warikan/" className={inLink}>お見合いの割り勘</Link>のページで比較しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={NNR_F_URL} {...ext}>NNR 手引き（女性用）</a>・<a href={NNR_M_URL} {...ext}>同（男性用）</a>〈交際のお断りについて〉、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈連絡先交換とファーストコール〉〈時間とお会計〉（いずれも{CHECKED}確認。女性用・男性用の照合は当サイトによるもの）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">終了の理由と、申し出の期限について</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              <strong>理由</strong>：お相手に終了の理由を伝えることを義務とする規約・FAQは、当サイトが確認した範囲では見当たりませんでした。ムスベルは、終了の意思を専任仲人が本人に代わってお相手に伝えるとしています。パートナーエージェントの公式コラムでは、担当者（コンシェルジュ）に理由をできるだけ詳しく話すよう勧めており、担当者が間に入ることで誤解が解ける場合もあると説明しています。担当者に伝えた理由がお相手にどこまで伝わるかを定めた公式文書は確認できなかったため、気になる場合は担当者に伝え方を相談してください。
            </p>
            <p>
              <strong>期限</strong>：仮交際の終了を申し出る期限を定めた公式文書は確認できませんでした。ただし交際期間には上限があり、IBJはお見合い日から3ヵ月、NNRはお見合い日を起点に3か月（双方の相談室に相談し、お相手の同意があれば最長6か月まで延長可）、ベルロード縁結びサポートは仮交際・真剣交際を合わせて原則3か月・最大6か月としています。お見合い後の返事の期限は<Link href="/knowledge/omiai-kekka/" className={inLink}>お見合いの結果と返事の期限</Link>、結婚までの交際期間の統計は<Link href="/knowledge/kousai-kikan/" className={inLink}>結婚までの交際期間</Link>のページで整理しています。
            </p>
            <p>
              <strong>真剣交際の場合</strong>：IBJのよくある質問では、真剣交際は結婚前提の交際のため安易に断らないよう注意し、どうしても合わない場合は婚活カウンセラーに相談して慎重に判断するよう勧めています。仮交際から真剣交際へ進む割合は<Link href="/knowledge/kari-kousai-kakuritsu/" className={inLink}>仮交際から真剣交際に進む確率</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href="https://www.musbell.co.jp/faq/" {...ext}>ムスベル「よくあるご質問」</a>、<a href="https://www.p-a.jp/word/2018/08-09/" {...ext}>パートナーエージェント「交際終了はコンシェルジュに連絡を！」</a>（2018年の記事）、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈交際期間〉、<a href={IBJ_FAQ_URL} {...ext}>IBJ「よくある質問」</a>、<a href={NNR_F_URL} {...ext}>NNR 手引き</a>〈交際期間について〉、<a href="https://online.bell-road.com/sitsu/" {...ext}>ベルロード縁結びサポート「よくある質問」</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">交際終了後の復縁・再交際の申し出について</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              交際を終了した同じお相手と再び交際できるか（再申し込み・復縁）について、規約やよくある質問で可否を定めた記載は、当サイトが確認した範囲では見当たりませんでした。各社の公式サイトのコラムでは、次のように説明されています。コラムは規約ではないため、所属する相談所の扱いは担当者にご確認ください。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>エン婚活エージェント</strong>（2026年7月2日のコラム）：一度お断りした相手に復縁を希望することは可能としています。担当アドバイザーに申し出て任せる方法を案内し、一度交際が終了したお相手に直接連絡することはほとんどの結婚相談所でNGとしています。</li>
              <li><strong>パートナーエージェント</strong>（2022年のコラム）：交際終了した場合でも復縁の申し込みは可能としつつ、復縁を厳しく制限している結婚相談所もあるため、登録先に可能かどうかを確認するよう案内しています。担当者がお相手の状況を確認し、お相手に交際相手がいる場合は進展を諦める必要があること、復縁や再交際を申し込む権利は男女平等であることも記載しています。</li>
              <li><strong>サンマリエ</strong>（2024年5月22日のコラム）：交際終了した相手から再交際の申し込みが来ることがあるとし、相談所を介したお伺いの連絡はルール違反ではないと説明しています。終了した相手から直接連絡が来た場合は返信せず、担当者に報告するよう案内しています。</li>
            </ul>
            <p>
              相談所を通さずに元の交際相手と関係を続けることには、規約上の費用が定められています。NNRは、交際終了後や退会後に相談室を通さずに交際相手と成婚した場合、違約金として成婚料の倍額を支払う必要があると案内しています。IBJも、退会後に活動で知り合った方と報告なく成婚した場合は、調査費用および成婚料相当を支払うとしています。終了したお相手から直接連絡が来て困っている場合の相談先は、<Link href="/knowledge/stalker/" className={inLink}>婚活で知り合った相手のストーカー被害</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={EN_COLUMN_URL} {...ext}>エン婚活エージェント「結婚相談所で復縁はできる？一度断った相手に申し込む方法は」</a>、<a href={PA_COLUMN_URL} {...ext}>パートナーエージェント「結婚相談所でお断りした相手との再交際は可能？」</a>、<a href={SUNMARIE_COLUMN_URL} {...ext}>サンマリエ「結婚相談所で交際終了した相手からの連絡への正しい対応とは？」</a>、<a href={NNR_F_URL} {...ext}>NNR 手引き</a>〈交際期間について〉、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈交際期間中の禁止事項〉（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">交際終了のルールを確認できなかった9社</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              次の9社は、公式サイトのよくある質問を確認しましたが、交際終了の伝え方・終了後の連絡に関する記載を確認できませんでした。会員向けの資料や担当者の案内で定められている可能性があります。
            </p>
            <p>
              {noneNames.map((n, i) => (
                <span key={n.name}>{i > 0 ? "、" : ""}<a href={n.url} {...ext}>{n.name}</a></span>
              ))}
            </p>
            <p>
              このほか、ウェルスマはサポート内容に「お相手へのお見合い・交際結果のお返事代行」を挙げています。各社が加盟する連盟の違いは<Link href="/knowledge/renmei/" className={inLink}>結婚相談所の連盟</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：各社の公式ページ（いずれも{CHECKED}確認）。ツヴァイの公式サイトは同日に取得できなかったため掲載していません。スマリッジの公式サイトには、不正アクセスへの対応のためサービスを一時停止する旨の告知が同日時点で表示されていましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所で仮交際を終了する前に確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトでは、入会時または交際の開始時に、担当者へ次の点を確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>交際終了の連絡方法（電話・システム入力・チャットなど）と、担当者に伝えた理由がお相手にどこまで伝わるか</li>
              <li>一度も会わずに終了した場合の費用の有無と金額、どちらが負担するか</li>
              <li>交際期間の上限と延長の条件</li>
              <li>終了後に同じお相手へ再交際を申し出ることができるか、その手続き</li>
              <li>終了したお相手から直接連絡が来た場合の対応</li>
            </ul>
            <p>
              お見合いを含む成立後の取り消しの費用は<Link href="/knowledge/omiai-cancel/" className={inLink}>お見合いのキャンセル料</Link>、退会後の個人情報の削除などは<Link href="/knowledge/kojinjouhou/" className={inLink}>結婚相談所の個人情報の扱い</Link>のページで各社の規約を比較しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、ルール・費用は各社の公式サイトと担当者の案内でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kari-kousai-kakunin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際で確認すること</Link>
            <Link href="/knowledge/kari-kousai-kakuritsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">仮交際から真剣交際に進む確率</Link>
            <Link href="/knowledge/omiai-kekka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの結果と返事の期限</Link>
            <Link href="/knowledge/kousai-kikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚までの交際期間</Link>
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/omiai-warikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの割り勘</Link>
            <Link href="/knowledge/stalker/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婚活で知り合った相手のストーカー被害</Link>
            <Link href="/knowledge/kojinjouhou/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の個人情報の扱い</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/omiai-saimoushikomi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合い不成立の相手への再申し込み</Link>
            <Link href="/knowledge/omiai-shitsumon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いで聞くこと・控える話題</Link>
            <Link href="/knowledge/omiai-temiyage/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの手土産</Link>
            <Link href="/knowledge/30sai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">30歳の未婚率と初婚</Link>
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

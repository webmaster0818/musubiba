import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// IBJ（日本結婚相談所連盟）のプロフィールの項目・見られる範囲・証明書・自己PR／推薦文／写真・登録後の変更について、
// IBJ と加盟相談所の公式ページを 2026-12-16 に当サイトが直接取得して確認したもの（推測で埋めていない）。文言は原文に沿って要約。
// e-Stat・統計表は使っていない（statInfId なし）。計算した値もない。
//
// ■ IBJ の公式ページ
// ・プロフィール・写真撮影のコツ https://www.ibjapan.com/success/profile/ … prof.html
//   〈基本情報・結婚観・価値観〉（年収は「男性のみ必須」）〈お相手への希望〉〈自己PR・担当カウンセラーからのPR〉〈IBJの提携フォトスタジオ〉
// ・会員検索システム https://www.ibjapan.com/reason/method/system/ … msys.html 〈主な検索条件〉〈プロフィールからわかる3つの結婚観〉〈写真投稿から探せる〉
// ・婚活の流れ https://www.ibjapan.com/ibj/flow/ … flow.html 〈提出が必要になる書類〉（6種類）〈プロフィール作成・写真撮影〉（目安1～2週間）
// ・お見合いと交際のルール＆マナー https://www.ibjapan.com/success/manners/ … manners.html 〈プロフィール情報の変更〉〈情報の取り扱い〉
// ・相談所連盟およびラウンジ事業に関する個人情報の取扱い https://www.ibjapan.jp/individual_renmei_lounge … priv.html 〈個人情報の提供利用〉1～3（最終改定 令和8年8月7日）
// ・公式ブログ「結婚相談所の入会審査とは？」 https://www.ibjapan.com/marriage/p_6101/ … p6101.html（投稿日 2019/04/25 と表示）
// ・公式ブログ「お見合いでプロフィールの自己紹介文が重要な理由と書き方を解説」 https://www.ibjapan.com/marriage/p_3816/ … p3816.html（投稿日 2018/10/18 と表示）
// ・公式ブログ「結婚相談所で婚活写真が重要な理由…」 https://www.ibjapan.com/marriage/p_5834/ … p5834.html（投稿日 2019/03/29 と表示）
//
// ■ IBJメンバーズ（IBJ の直営の結婚相談所） https://www.loungemembers.com/faq … lmfaq.html 〈活動するために、必要な書類はありますか？〉〈自分の情報は、他の会員の方にどこまで公開されますか？〉
//
// ■ 加盟相談所の公式ページ（「その相談所の説明」として掲載）
// ・リングベル よくある質問 https://ringbell-marriage.com/faq … ring.html 〈プロフィールにはどのような項目がありますか？〉〈入会にはどのような書類が必要ですか？〉〈年収証明には何が必要ですか？〉〈添削〉
//   利用規約 https://ringbell-marriage.com/terms … ringterms.html 〈提出書類について〉〈休会について〉第11条2・3・4
// ・ベルロード縁結びサポート「プロフィールに記載されていること」（BELL_PROF_URL）… bellprof.html、よくある質問 https://online.bell-road.com/sitsu/ … bell.html
// ・P!っと縁結び よくあるご質問 https://pi-enmusubi.pipjapan.co.jp/faq … pip.html 〈プロフィールはどこまで開示されますか?〉〈提出書類〉
// ・婚活レッツ ブログ（2021/02/12） https://www.ibjapan.com/area/chiba/27503/blog/49724/ … b49724.html（年収は100万円刻みの表示・毎年の証明書類の再提出）
// ・Looking Happy ブログ（2026/08/24） https://www.ibjapan.com/area/tokyo/26802/blog/180194/ … lh180194.html（IBJガイドラインの写真12か月以内・最新データへの更新）
//
// ・itemRows の「確認に使われる書類」は、IBJ・リングベルの書類一覧とプロフィール項目を当サイトが対応させたもの。
// ・確認できなかったこと：IBJガイドライン（2026年2月1日改定）の原文、自己PR・推薦文の文字数、推薦文を会員が事前に確認できるか、
//   必須項目の全一覧、写真の差し替え回数・費用、変更が反映されるまでの日数、証明書のない項目の確認方法。

const CHECKED = "2026年12月16日";
const IBJ_PROFILE_URL = "https://www.ibjapan.com/success/profile/";
const IBJ_SYSTEM_URL = "https://www.ibjapan.com/reason/method/system/";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners/";
const IBJ_PRIVACY_URL = "https://www.ibjapan.jp/individual_renmei_lounge";
const IBJ_SHINSA_URL = "https://www.ibjapan.com/marriage/p_6101/";
const IBJ_PR_URL = "https://www.ibjapan.com/marriage/p_3816/";
const IBJ_PHOTO_URL = "https://www.ibjapan.com/marriage/p_5834/";
const MEMBERS_FAQ_URL = "https://www.loungemembers.com/faq";
const RINGBELL_FAQ_URL = "https://ringbell-marriage.com/faq";
const RINGBELL_TERMS_URL = "https://ringbell-marriage.com/terms";
const BELL_PROF_URL =
  "https://online.bell-road.com/%e3%83%97%e3%83%ad%e3%83%95%e3%82%a3%e3%83%bc%e3%83%ab%e3%81%ab%e8%a8%98%e8%bc%89%e3%81%95%e3%82%8c%e3%81%a6%e3%81%84%e3%82%8b%e3%81%93%e3%81%a8/";
const BELL_FAQ_URL = "https://online.bell-road.com/sitsu/";
const PIP_FAQ_URL = "https://pi-enmusubi.pipjapan.co.jp/faq";
const LETS_URL = "https://www.ibjapan.com/area/chiba/27503/blog/49724/";
const LOOKING_URL = "https://www.ibjapan.com/area/tokyo/26802/blog/180194/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

type ItemRow = { group: string; items: string; proof: string; note: string };

// プロフィールの項目と、確認に使われる書類（対応づけは当サイトによる整理）
const itemRows: ItemRow[] = [
  {
    group: "年齢・住まい",
    items: "年齢（生年）、居住地、出身地、国籍",
    proof: "本人確認書類、現住所証明書（住民票）",
    note: "ベルロード縁結びサポートは、住所の表示は都道府県のみ（市は任意）と説明",
  },
  {
    group: "年収",
    items: "年収",
    proof: "収入証明書",
    note: "IBJは「男性のみ必須」と記載。女性も公開する場合は証明書の提出が必要",
  },
  {
    group: "学歴",
    items: "最終学歴、学校名",
    proof: "卒業証明書（短大以上を卒業した方のみ）",
    note: "ベルロード縁結びサポートは、学校名の公開は任意と説明",
  },
  {
    group: "職業・資格",
    items: "職業、勤務地、資格",
    proof: "国家資格免許証のコピー（国家資格が必要な職種のみ）",
    note: "リングベルは、「資格」の欄に記載する場合は資格証明書が必須と説明",
  },
  {
    group: "婚姻歴・家族",
    items: "婚姻歴、子供の有無、続柄、家族構成",
    proof: "独身証明書（現在独身であることの証明）",
    note: "婚姻歴・子供の有無そのものを確認する書類は、入会書類の一覧に記載なし",
  },
  {
    group: "身体・嗜好",
    items: "身長、体重、血液型、お酒、タバコ",
    proof: "入会書類の一覧に該当する書類の記載なし",
    note: "会員検索の条件にも使われる項目",
  },
  {
    group: "結婚観",
    items: "趣味などへのお金の使い方、家事分担、育児分担",
    proof: "入会書類の一覧に該当する書類の記載なし",
    note: "家事分担は「積極的に自分がしたい」「二人で分担したい」「相手に任せたい」「お相手と相談したい」で表示",
  },
  {
    group: "お相手への希望",
    items: "人柄・印象、年齢・地域、婚姻歴の許容度、子供の希望、家族との同居",
    proof: "入会書類の一覧に該当する書類の記載なし",
    note: "会員検索では、婿養子の可否も条件に含まれる",
  },
  {
    group: "紹介文・写真",
    items: "自己PR、担当カウンセラーからのPR（推薦文）、趣味、写真",
    proof: "入会書類の一覧に該当する書類の記載なし",
    note: "写真はメイン2枚とサブ（カジュアル写真）最大3枚の計5枚まで",
  },
];

type DocRow = { doc: string; ibj: string; members: string; ringbell: string };

const docRows: DocRow[] = [
  {
    doc: "独身証明書",
    ibj: "必要。発行から3ヶ月以内",
    members: "必要。3ヶ月以内の原本",
    ringbell: "必須。発行から3ヶ月以内",
  },
  {
    doc: "本人確認書類",
    ibj: "必要。原則として写真付き",
    members: "必要。運転免許証、パスポートなど",
    ringbell: "必須。原則として顔写真付き",
  },
  {
    doc: "住民票（現住所証明）",
    ibj: "必要。発行から3ヶ月以内の原本",
    members: "必要。3ヶ月以内の原本",
    ringbell: "必須。発行から3ヶ月以内、マイナンバーの記載がないもの",
  },
  {
    doc: "収入証明書",
    ibj: "前年のもの。基本的には男性のみ必須の相談所が多く、女性も年収を公開する場合は必要",
    members: "必要。昨年度の年収が確認できるもの",
    ringbell: "男性は必須、女性は任意（年収を公開する場合は必須）",
  },
  {
    doc: "学歴の証明書",
    ibj: "卒業証明書。短大以上を卒業した方のみ",
    members: "卒業証書のコピーまたは卒業証明書の原本。短大卒以上の方のみ",
    ringbell: "卒業証書または卒業証明書。短期大学卒業以上は必須",
  },
  {
    doc: "資格の証明書",
    ibj: "国家資格免許証のコピー。国家資格が必要な職種のみ",
    members: "資格や免許を有する職業の場合に必要",
    ringbell: "プロフィールの「資格」に記載する場合は必須",
  },
];

type PrRow = { item: string; point: string };

// IBJ公式ブログ p_3816「プロフィール・自己PRに書く内容」の8項目
const prRows: PrRow[] = [
  { item: "冒頭の挨拶", point: "必ず挨拶文から入り、堅苦しさと馴れ馴れしさのどちらも避ける" },
  { item: "婚活のきっかけ", point: "結婚に対する前向きな気持ちを書く" },
  { item: "職業", point: "企業名までは不要。職種を記載し、現在または直近の職業のみにする" },
  { item: "趣味や興味、特技", point: "2～3つほど織り交ぜる。「特になし」とは記入しない" },
  { item: "休日の過ごし方", point: "誰と何をして過ごしているのかを具体的に書く" },
  { item: "性格（長所や短所）", point: "長くせず、友人や同僚から言われた言葉に触れる" },
  { item: "結婚観", point: "条件を並べず、送りたい結婚生活を控えめに書く" },
  { item: "最後の挨拶", point: "読んでくれた方への感謝を伝える" },
];

const TITLE = "IBJのプロフィールに載る項目と見られる範囲｜証明書が必要な項目、自己PR・推薦文・写真、登録後の変更を公式情報で確認";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "IBJ（日本結婚相談所連盟）のプロフィールに載る項目、見られる範囲、証明書が必要な項目を公式ページと加盟相談所の案内で確認しました。お見合いの成立前は氏名と連絡先が提供されません。年収は男性のみ必須です。自己PR、推薦文、写真の枚数、登録後の変更方法もご説明します。",
  alternates: { canonical: "/knowledge/ibj-profile/" },
};

const faqs = [
  {
    q: "IBJのプロフィールに本名は載りますか？",
    a: "IBJの個人情報の取扱いでは、お見合いの成立前に提供される項目に氏名は含まれていません。名前（フルネーム）が加わるのはお見合いの成立後、電話番号・メールアドレス・LINE IDが加わるのは交際の成立後です。ただし、ベルロード縁結びサポートはお見合いの決定時に伝えるのは苗字のみ、IBJメンバーズはフルネームは交際が成立するまで公開されないと説明しており、相談所によって案内が異なります。",
  },
  {
    q: "女性も年収を載せる必要がありますか？",
    a: "IBJは、プロフィールの年収を「男性のみ必須」としています。女性が年収を公開する場合は、収入証明書の提出が必要です。加盟相談所のリングベルは、女性が収入証明書を提出しない場合は年収非公開になると規約に定めています。",
  },
  {
    q: "見込み年収を記載できますか？",
    a: "リングベルは、年収の欄には検索条件になる「選択式の欄」と「フリー記入の備考欄」があり、選択式の欄は源泉徴収票や確定申告書などの書類をもとに記入するため、見込み年収では記入できないと説明しています。見込み年収などの補足は備考欄に書けるとしています。",
  },
  {
    q: "自己PRは自分で書くのですか？",
    a: "IBJは、自己PRの作成にあたり、婚活カウンセラーがアドバイスや添削を行うと案内しています。リングベルのように、作成が難しい場合は担当者が代理で作成する相談所もあります。自己PRとは別に、担当カウンセラーからの推薦文（PR）も掲載されます。",
  },
  {
    q: "写真は何枚まで載せられますか？",
    a: "IBJの公式ブログでは、メインの婚活写真2枚と、サブ写真（カジュアル写真）最大3枚を合わせて、計5枚が掲載可能とされています。撮影時期については、加盟相談所のLooking Happyが、IBJのガイドラインでは撮影後12か月以内の写真を使用すると定めていると説明しています。当サイトではガイドラインの原文を確認できませんでした。",
  },
  {
    q: "登録した後にプロフィールを変更できますか？",
    a: "変更できます。IBJは、提出した情報に変更がある場合は、直ちに担当の婚活カウンセラーへ連絡するよう求めており、古い情報を掲載したままだと虚偽記載になるとしています。年収など証明書が必要な項目は、最新の書類の提出を求められることがあります。反映までの日数や写真の差し替え費用は公開ページで確認できなかったため、担当者にご確認ください。",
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
    "IBJ（日本結婚相談所連盟）のプロフィールについて、掲載される項目、見られる範囲、証明書が必要な項目、自己PR・推薦文・写真の扱い、登録後の変更を、IBJと加盟相談所の公式ページで確認して整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/ibj-profile/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "IBJのプロフィール", item: "https://mu-su-bi-ba.com/knowledge/ibj-profile/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const linkCls = "text-[#A08447] underline";
const h2Cls = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const srcCls = "text-xs text-[#2C2C2C]/55";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeIbjProfile() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "IBJのプロフィール" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          IBJのプロフィールに載る項目と見られる範囲｜証明書が必要な項目と、登録後の変更
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（同日にIBJと加盟相談所の公式ページで確認。プロフィール項目と証明書の対応づけは当サイトによる整理）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />IBJのプロフィールは、証明書で確認される項目と本人の申告による項目で構成されています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>載る項目</strong>：年齢・居住地・最終学歴・職業・年収・婚姻歴などの基本情報、結婚観、お相手への希望、自己PR、担当カウンセラーからの推薦文、写真です。<strong>年収は男性のみ必須</strong>です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>見られる範囲</strong>：IBJシステムで活動中の全ての異性会員と、登録する全ての結婚相談所です。お見合いの成立前は、<strong>氏名と連絡先は提供されません</strong>。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>証明書</strong>：独身であること、現住所、年収、学歴（短大以上）、国家資格は書類の提出対象です。身長・体重や結婚観などは、入会書類の一覧に該当する証明書の記載がありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>登録後の変更</strong>：担当の婚活カウンセラーに連絡して変更します。IBJは、古い情報を掲載したままだと<strong>虚偽記載</strong>になるとしています。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2Cls}>プロフィールに載る項目と、確認に使われる書類</h2>
          <div className={bodyCls}>
            <p>
              IBJの公式ページ「プロフィール・写真撮影のコツ」「会員検索システム」と個人情報の取扱いに記載された項目を、{itemRows.length}つに分類しました。「確認に使われる書類」は、IBJが入会時の提出書類として挙げているものを、当サイトが項目に対応させた整理です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>分類</th>
                    <th className={th}>主な項目</th>
                    <th className={th}>確認に使われる書類</th>
                    <th className={th}>補足</th>
                  </tr>
                </thead>
                <tbody>
                  {itemRows.map((r) => (
                    <tr key={r.group} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><strong>{r.group}</strong></td>
                      <td className={cell}>{r.items}</td>
                      <td className={cell}>{r.proof}</td>
                      <td className={cell}>{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              すべての項目が必須ではありません。リングベルは、細かい項目まで分かるようになっているとしたうえで、「すべてが必須入力ではありません」と説明しています。同社とベルロード縁結びサポートは、上の表のほかに「本人資産」の欄があることも案内しています。必須項目の全一覧は、公開ページでは確認できませんでした。
            </p>
            <p className={srcCls}>
              出典：<a href={IBJ_PROFILE_URL} {...ext}>IBJ「プロフィール・写真撮影のコツ」</a>、<a href={IBJ_SYSTEM_URL} {...ext}>IBJ「会員検索システム」</a>、<a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a>〈提出が必要になる書類〉、<a href={IBJ_PRIVACY_URL} {...ext}>株式会社IBJ「相談所連盟およびラウンジ事業に関する個人情報の取扱い」</a>、<a href={RINGBELL_FAQ_URL} {...ext}>リングベル「よくある質問」</a>、<a href={BELL_PROF_URL} {...ext}>ベルロード縁結びサポート「プロフィールに記載されていること」</a>、<a href={BELL_FAQ_URL} {...ext}>同「よくある質問」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>プロフィールは誰に見えるか</h2>
          <div className={bodyCls}>
            <p>
              IBJの個人情報の取扱いでは、お見合いの成立前に、自己PRや写真を含む「会員様が公開をする全ての情報」を、IBJシステムで活動中の全ての異性会員と、IBJシステムに登録する全ての結婚相談所に提供するとしています。異性会員はお見合いを申し込むかどうかの判断に、結婚相談所は会員へのカウンセリングに利用します。
            </p>
            <p>
              氏名が伝わる時期は、公式の案内に違いがあります。IBJの個人情報の取扱いではお見合いの成立後に名前（フルネーム）が加わりますが、ベルロード縁結びサポートはお見合いの決定時に伝えるのは「苗字」としています。IBJメンバーズは、フルネームや電話番号などは交際が成立するまで公開されないと説明しています。気になる方は、入会前に担当者へご確認ください。
            </p>
            <p>
              会員側にも決まりがあります。IBJは、会員のプロフィール情報を第三者に閲覧させることを禁止し、活動中の事柄やお相手への印象などをSNSやブログに書き込むことも厳禁としています。段階ごとの共有範囲、退会後の保存期間、開示請求の手続きは、<Link href="/knowledge/kojinjouhou/" className={linkCls}>結婚相談所の個人情報の扱い</Link>のページで詳しくご説明しています。
            </p>
            <p className={srcCls}>
              出典：<a href={IBJ_PRIVACY_URL} {...ext}>株式会社IBJ「相談所連盟およびラウンジ事業に関する個人情報の取扱い」</a>〈個人情報の提供利用〉、<a href={MEMBERS_FAQ_URL} {...ext}>IBJメンバーズ「よくあるご質問」</a>、<a href={BELL_PROF_URL} {...ext}>ベルロード縁結びサポート「プロフィールに記載されていること」</a>、<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈情報の取り扱い〉（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>証明書の種類と有効期限の比較</h2>
          <div className={bodyCls}>
            <p>IBJの案内と、IBJメンバーズ、加盟相談所のリングベルの提出書類を比較しました。IBJは、必要書類は結婚相談所ごとに異なる場合があるとしています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>書類</th>
                    <th className={th}>IBJの案内</th>
                    <th className={th}>IBJメンバーズ</th>
                    <th className={th}>リングベル</th>
                  </tr>
                </thead>
                <tbody>
                  {docRows.map((r) => (
                    <tr key={r.doc} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><strong>{r.doc}</strong></td>
                      <td className={cell}>{r.ibj}</td>
                      <td className={cell}>{r.members}</td>
                      <td className={cell}>{r.ringbell}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年収の欄について、リングベルは、お相手の検索条件になる「選択式の欄」と「フリー記入の備考欄」に分かれていると説明しています。選択式の欄は、IBJの規定により、源泉徴収票・確定申告書・所得証明書・直近12ヶ月分の給与明細と賞与明細のいずれかをもとに記入します。給与明細1ヶ月分の12倍や見込み年収では記入できません。加盟相談所の婚活レッツは、年収が100万円刻みで表示されると説明しています（2021年2月の記事）。
            </p>
            <p className={srcCls}>
              出典：<a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a>、<a href={IBJ_SHINSA_URL} {...ext}>IBJ公式ブログ「結婚相談所の入会審査とは？」</a>（投稿日は2019年4月25日と表示）、<a href={MEMBERS_FAQ_URL} {...ext}>IBJメンバーズ「よくあるご質問」</a>、<a href={RINGBELL_FAQ_URL} {...ext}>リングベル「よくある質問」</a>、<a href={LETS_URL} {...ext}>婚活レッツのブログ（2021年2月12日）</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>自己PRに書く内容（IBJ公式ブログの{prRows.length}項目）</h2>
          <div className={bodyCls}>
            <p>IBJの公式ブログは、自己PRへの記入をすすめる内容として、次の{prRows.length}項目を構成順に挙げています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>項目</th>
                    <th className={th}>書き方のポイント（要約）</th>
                  </tr>
                </thead>
                <tbody>
                  {prRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><strong>{r.item}</strong></td>
                      <td className={cell}>{r.point}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              同じ記事では例文も公開されています。たとえば結婚観の良い例は「些細なことも一緒に乗り越えていけるような明るい家庭を築きたいです。」、悪い例は「幼い頃から、マイホームを持つことが夢です。夢を叶えてくれるパートナーが理想です。」です。避けたい例としては、空欄や「特になし」が多いこと、相手への希望が多いこと、自慢が多いこと、お金や娯楽に関する言葉が挙げられています。
            </p>
            <p>趣味の書き方に迷う場合は、<Link href="/knowledge/shumi/" className={linkCls}>趣味と婚活</Link>のページもあわせてご覧ください。</p>
            <p className={srcCls}>
              出典：<a href={IBJ_PR_URL} {...ext}>IBJ公式ブログ「お見合いでプロフィールの自己紹介文が重要な理由と書き方を解説」</a>（投稿日は2018年10月18日と表示。{CHECKED}確認）。例文は同記事からの引用です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>担当カウンセラーの推薦文と写真の扱い</h2>
          <div className={bodyCls}>
            <p>
              <strong>推薦文</strong>：IBJのプロフィールには、本人の自己PRに加えて、担当カウンセラーからの推薦文（PR）が掲載されます。IBJは、客観的なプロの視点から見た人柄や魅力を伝えるものと説明しています。掲載前に会員が内容を確認できるかどうかは、公開ページに記載がありませんでした。当サイトでは、事実と異なる記載を避けるため、公開前に文面を確認できるか担当者にたずねることをおすすめしています。
            </p>
            <p>
              <strong>写真の枚数と加工</strong>：IBJの公式ブログでは、メインの婚活写真2枚とサブ写真（カジュアル写真）最大3枚の計5枚が掲載可能です。肌のトーンを自然に整える程度の加工は構わないとする一方、顔のかたちや目の大きさを変えるような加工は避けるよう案内しています。
            </p>
            <p>
              <strong>写真の撮影時期</strong>：加盟相談所のLooking Happyは、IBJのガイドラインで撮影後12か月以内の写真を使用すると定められていると説明しています。リングベルの利用規約は、提出書類の写真を「6ヶ月以内に撮影したもの」、P!っと縁結びは「3ヶ月以内に撮影したカラー写真」としており、入会時の条件は相談所によって異なります。
            </p>
            <p>
              撮影料金やスタジオの比較は<Link href="/knowledge/omiai-shashin-dansei/" className={linkCls}>男性のお見合い写真</Link>、服装は<Link href="/knowledge/konkatsu-shashin-josei/" className={linkCls}>女性の婚活写真の服装</Link>のページで整理しています。
            </p>
            <p className={srcCls}>
              出典：<a href={IBJ_PROFILE_URL} {...ext}>IBJ「プロフィール・写真撮影のコツ」</a>、<a href={IBJ_PHOTO_URL} {...ext}>IBJ公式ブログの婚活写真の記事</a>（投稿日は2019年3月29日と表示）、<a href={LOOKING_URL} {...ext}>Looking Happyのブログ（2026年8月24日）</a>、<a href={RINGBELL_TERMS_URL} {...ext}>リングベル「利用規約」</a>、<a href={PIP_FAQ_URL} {...ext}>P!っと縁結び「よくあるご質問」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>登録後の変更と更新</h2>
          <div className={bodyCls}>
            <p>
              IBJのルールでは、提出した情報に変更がある場合、直ちに担当の婚活カウンセラーへ連絡することになっています。転職、転居、年収の変化などがあったときは、早めの連絡が必要です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>年収</strong>：婚活レッツは、男性会員に毎年、直近の証明書類の再提出を求めています。年収が下がったまま更新しない場合は、虚偽の記載にあたると説明しています。</li>
              <li><strong>証明書が必要な項目</strong>：Looking Happyは、IBJのガイドラインでは、最新の証明書を提出して確認することとされていると説明しています。</li>
              <li><strong>規約上の義務</strong>：リングベルの利用規約は、登録事項への虚偽の記載を禁止し、提出情報に変更があった場合は直ちに変更または届け出るよう定めています（第11条）。</li>
              <li><strong>活動を休むとき</strong>：リングベルの利用規約では、休会期間中はプロフィールが非公開になります。</li>
            </ul>
            <p className={srcCls}>
              出典：<a href={IBJ_MANNERS_URL} {...ext}>IBJ「お見合いと交際のルール＆マナー」</a>〈プロフィール情報の変更〉、<a href={LETS_URL} {...ext}>婚活レッツのブログ（2021年2月12日）</a>、<a href={LOOKING_URL} {...ext}>Looking Happyのブログ（2026年8月24日）</a>、<a href={RINGBELL_TERMS_URL} {...ext}>リングベル「利用規約」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>プロフィールの公開前に担当者へ確認したいこと</h2>
          <div className={bodyCls}>
            <p>IBJは、プロフィール作成と写真撮影の準備期間の目安を1～2週間としています。当サイトでは、この期間に次の点を確認することをおすすめしています。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>学校名、市区町村、女性の年収、本人資産など、公開が任意の項目をどこまで載せるか</li>
              <li>自己PRと推薦文の最終の文面を、公開前に確認できるか</li>
              <li>お見合いの成立時に、お相手へ伝わるのは苗字のみか、フルネームか</li>
              <li>写真の差し替えや文章の修正に、回数の制限や費用があるか</li>
              <li>年収の証明書を再提出する時期</li>
            </ul>
            <p>
              プロフィールが公開されると、お見合いの申し込みが始まります。申し込み件数の上限や成立までの流れは、<Link href="/knowledge/omiai-moshikomi/" className={linkCls}>お見合いの申し込み</Link>のページでご説明しています。
            </p>
            <p className={srcCls}>
              出典：<a href={IBJ_FLOW_URL} {...ext}>IBJ「婚活の流れ」</a>〈プロフィール作成・写真撮影〉（{CHECKED}確認）。確認項目は当サイトの整理です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>当サイトで確認できなかったこと</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>IBJのガイドライン（2026年2月1日改定）の原文。本ページの該当箇所は、加盟相談所の説明にもとづいています</li>
              <li>自己PR・推薦文の文字数の上限</li>
              <li>プロフィールの必須項目の全一覧</li>
              <li>身長・体重・結婚観など、証明書の記載がない項目の確認方法</li>
              <li>写真の差し替えの回数・費用と、変更が反映されるまでの日数</li>
            </ul>
            <p>会員向けの資料で定められている可能性があるため、「定めがない」という意味ではありません。ご利用前に、所属する相談所の担当者にご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/kojinjouhou/" className={pill}>結婚相談所の個人情報の扱い</Link>
            <Link href="/knowledge/nenshu-tedori/" className={pill}>婚活の年収は額面・手取り早見表</Link>
            <Link href="/knowledge/chokin/" className={pill}>結婚相談所と貯金額の扱い</Link>
            <Link href="/knowledge/omiai-shashin-dansei/" className={pill}>男性のお見合い写真</Link>
            <Link href="/knowledge/konkatsu-shashin-josei/" className={pill}>女性の婚活写真の服装</Link>
            <Link href="/knowledge/omiai-moshikomi/" className={pill}>お見合いは女性から申し込める？</Link>
            <Link href="/knowledge/shumi/" className={pill}>趣味と婚活</Link>
            <Link href="/knowledge/kekkonsoudanjo-toha/" className={pill}>結婚相談所とは</Link>
            <Link href="/knowledge/flow/" className={pill}>入会から成婚までの流れ</Link>
            <Link href="/knowledge/renmei/" className={pill}>結婚相談所の連盟</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2Cls}>よくある質問</h2>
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

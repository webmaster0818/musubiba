import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 結婚相談所の個人情報の扱いについて、2026-12-13 に当サイトが各社・各団体の公式文書と e-Gov法令検索 API v2 を直接取得して確認したもの（推測で埋めていない）。
// ・個人情報保護法（415AC0000000057_20261102_508AC0000000062）第22条・第26条・第27条（第1項・第5項第3号）・第33条・第35条
// ・個人情報保護法施行規則（428M60020000003_20260614_508M60020000002）第7条
// ・IBJ https://www.ibjapan.jp/individual_renmei_lounge 〈個人情報の提供利用〉〈個人情報の利用目的について〉〈個人情報の開示・訂正・削除等について〉
// ・各社プライバシーポリシー：rows の url。ZWEI（https://www.zwei.com/privacy/）は curl・headless とも 403 で未確認。日本仲人協会の公式サイトは omiaink.com（2026-12-27 に /privacy/・/member/faq/・/commerce/ を確認）。
// ・Pマークは各社の自社表示（JIPDEC の付与事業者検索は取得できず）。
// ・JMIC https://www.jmic.gr.jp/policy/approach.html ・ /guide.html ・ /pdf/advice_240327.pdf（令和4年度実績）・ /pdf/shishin_221226.pdf
// ・スマリッジ https://s-marriage.jp/ 〈【重要】不正アクセスの発生およびサービスの一時停止について（第一報）〉2026年11月19日
// ・「8社」は rows の件数（当サイトが数えた値）。行を変えたら本文の数も直す。

const CHECKED = "2026年12月13日";
const LAW_URL = "https://laws.e-gov.go.jp/law/415AC0000000057";
const RULE_URL = "https://laws.e-gov.go.jp/law/428M60020000003";
const PPC_FEATURE_URL = "https://www.ppc.go.jp/news/kaiseihou_feature/";
const PPC_DIAL_URL = "https://www.ppc.go.jp/personalinfo/pipldial/";
const IBJ_PRIVACY_URL = "https://www.ibjapan.jp/individual_renmei_lounge";
const IBJ_FAQ_URL = "https://www.ibjapan.com/faq/";
const IBJ_FLOW_URL = "https://www.ibjapan.com/ibj/flow/";
const JMIC_APPROACH_URL = "https://www.jmic.gr.jp/policy/approach.html";
const JMIC_GUIDE_URL = "https://www.jmic.gr.jp/guide.html";
const JMIC_REPORT_URL = "https://www.jmic.gr.jp/pdf/advice_240327.pdf";
const JMIC_SHISHIN_URL = "https://www.jmic.gr.jp/pdf/shishin_221226.pdf";
const CMS_URL = "https://www.counselors.jp/cms/";
const SMARRIAGE_URL = "https://s-marriage.jp/maintenance/";

type Stage = { stage: string; items: string; to: string };

const ibjStages: Stage[] = [
  {
    stage: "お見合い成立前",
    items: "会員ID、住所、身長、職業、年収、最終学歴、資格、学校名、出身地、体重、勤務地、血液型、子供、国籍、婚暦、生年、続柄、お酒、たばこ、自己PR、希望条件、家族構成、写真など、会員が公開する全ての情報",
    to: "IBJシステムで活動中の全ての異性会員と、IBJシステムに登録する全ての結婚相談所",
  },
  {
    stage: "お見合い成立後",
    items: "上記に名前（フルネーム）を加えた情報",
    to: "お見合いが成立した双方の会員と、双方の結婚相談所",
  },
  {
    stage: "交際成立後",
    items: "上記に電話番号・メールアドレス・LINE IDを加えた情報",
    to: "交際が成立した双方の会員と、双方の結婚相談所",
  },
];

type Row = {
  name: string;
  /** 連盟・他社・グループ会社への提供や共同利用 */
  share: string;
  /** 退会後の保存・削除 */
  retention: string;
  /** 開示請求の手数料 */
  fee: string;
  /** プライバシーマーク（自社の表示） */
  pmark: string;
  doc: string;
  url: string;
};

const rows: Row[] = [
  {
    name: "IBJ（株式会社IBJ）",
    share: "IBJシステムで、上表の段階ごとに会員・加盟相談所間で提供利用。IBJシステム会員の個人情報は、IBJ・グループ会社・提携先の商品・サービスの広告、宣伝、情報提供にも利用し、氏名・生年月日・性別・メールアドレス・電話番号・LINE ID・住所をグループ会社と提供利用",
    retention: "保存期間の記載は確認できず。削除等の申出には、本人確認後に合理的な範囲で対応",
    fee: "開示は手数料2,000円",
    pmark: "取得と表示",
    doc: "相談所連盟およびラウンジ事業に関する個人情報の取扱い",
    url: IBJ_PRIVACY_URL,
  },
  {
    name: "リングベル",
    share: "加盟する連盟IBJの連盟システムで共同利用。お見合い成立前はプロフィール項目を連盟・システム利用事業者・活動中の異性会員と、成立後は苗字、交際成立後は名前・電話番号・メールアドレスを当事者の会員と事業者の間で共同利用",
    retention: "退会時は、法令で保存が必要な情報を除き「合理的な期間内に削除」。AIコンシェルジュの相談内容・チャット履歴は、退会後原則1年以内に削除または匿名加工",
    fee: "記載を確認できず",
    pmark: "記載を確認できず",
    doc: "プライバシーポリシー 第4条・第10条",
    url: "https://ringbell-marriage.com/privacy",
  },
  {
    name: "P!っと縁結び",
    share: "加盟する連盟の連盟システムで共同利用。段階ごとの項目と範囲はリングベルと同じ構成（成立前はプロフィール、成立後は苗字、交際成立後は名前・電話番号・メールアドレス）",
    retention: "記載を確認できず",
    fee: "記載を確認できず",
    pmark: "記載を確認できず",
    doc: "個人情報保護方針 4.（制定日2024/02/27）",
    url: "https://pi-enmusubi.pipjapan.co.jp/privacy",
  },
  {
    name: "naco-do（株式会社いろもの）",
    share: "会員が外部サービスの利用を希望する場合に限り、同意を得て日本結婚相談協会（JBA）、株式会社TMS（SCRUM）、コネクトシップ等の提供事業者へ提供（目的：マッチング）",
    retention: "退会後、契約・会計に関する情報は7年間、利用状況・メッセージ等の活動履歴は3年間、それ以外の個人情報は1年間保管し、期間経過後に復元できない方法で削除または廃棄",
    fee: "開示等の申請案内（PDF）を参照とする記載。手数料は確認できず",
    pmark: "記載を確認できず",
    doc: "プライバシーポリシー 第4条・第10条（2026年10月22日改定）",
    url: "https://naco-do.com/privacy",
  },
  {
    name: "エン婚活エージェント",
    share: "コネクトシップ参画企業と共同利用（情報の種類：氏名、住所、電話番号等の連絡先など）",
    retention: "記載を確認できず",
    fee: "利用目的の通知・開示は1回1,100円（税込）",
    pmark: "記載を確認できず",
    doc: "プライバシーポリシー 第5条（2023年7月1日最終改訂）",
    url: "https://en-konkatsu.com/privacy/",
  },
  {
    name: "オーネット",
    share: "IBJが提供するお見合いシステム（IBJS）を利用する会員の個人情報、IBJから取得する個人情報を、お見合いの取り次ぎに使用。カード会社・信販会社に債務が残っている場合は、その照会に対して連絡先情報を開示",
    retention: "記載を確認できず",
    fee: "無料（書類の作成・提出費用は本人負担）",
    pmark: "記載を確認できず（JMIC・JIPDECの認定個人情報保護団体の対象事業者と記載）",
    doc: "個人情報保護方針・公表事項（2026年7月15日最終改定）",
    url: "https://onet.co.jp/company/privacypolicy/",
  },
  {
    name: "パートナーエージェント（タメニー株式会社）",
    share: "あらかじめ本人の同意を得ずに第三者提供しないと記載。グループ会社（タメニー、タメニーエージェンシー）間で、問い合わせ者の氏名・連絡先・相談内容などを共同利用。連盟への提供の範囲は確認できず",
    retention: "記載を確認できず",
    fee: "利用目的の通知・開示は1回1,000円",
    pmark: "2008年6月に付与認定と表示",
    doc: "個人情報の取扱いについて（2026年7月1日改定）・個人情報保護方針",
    url: "https://tameny.jp/privacy/",
  },
  {
    name: "サンマリエ",
    share: "法令等による場合を除き第三者提供しないと記載。ただし、メールアドレスや電話番号等の一部を、本人が特定されないよう保護措置を講じたうえで広告配信事業者に提供することがある",
    retention: "記載を確認できず",
    fee: "原則無料（調査確認に要する実費を、事前の承諾を得て請求する場合あり）",
    pmark: "認定を受けていると表示",
    doc: "個人情報のお取扱いについて（2026年4月1日最終改定）",
    url: "https://www.sunmarie.co.jp/personal_information/",
  },
];

export const metadata: Metadata = {
  title: "結婚相談所の個人情報の扱い｜連盟内の共有範囲・退会後の削除・開示請求を8社の規約で確認",
  description:
    "結婚相談所の個人情報の扱いを、IBJなど8社のプライバシーポリシーと個人情報保護法で確認しました。IBJではお見合い前のプロフィールと写真が全異性会員と全加盟相談所に提供され、氏名は成立後、連絡先は交際成立後です。退会後の保存期間や開示手数料も比較しています。",
  alternates: { canonical: "/knowledge/kojinjouhou/" },
};

const faqs = [
  {
    q: "結婚相談所に登録した写真やプロフィールは、誰に見られますか？",
    a: "IBJの「相談所連盟およびラウンジ事業に関する個人情報の取扱い」では、お見合い成立前の段階で、写真を含む会員が公開する全ての情報を、IBJシステムで活動中の全ての異性会員と、IBJシステムに登録する全ての結婚相談所に提供利用すると定めています。名前（フルネーム）はお見合い成立後、電話番号・メールアドレス・LINE IDは交際成立後に、当事者の会員と双方の相談所に提供されます。写真を見せる相手を限定できるかどうかは相談所によって異なり、例えばリングベルは、写真を非公開に設定し、自分から申し込んだ相手にだけ表示できると案内しています（2026年12月27日確認）。入会前の無料相談でご確認ください。",
  },
  {
    q: "退会したら、個人情報は削除されますか？",
    a: "保存期間を具体的に公開していたのは、当サイトが確認した8社のうちnaco-doのみでした。退会後、契約・会計に関する情報は7年間、活動履歴は3年間、それ以外の個人情報は1年間保管し、その後削除または廃棄すると定めています。リングベルは、法令で保存が必要な情報を除き「合理的な期間内に削除」するとしています。個人情報保護法第22条は、利用する必要がなくなった個人データを遅滞なく消去するよう努めることを事業者に求めています。また第35条第5項により、事業者が利用する必要がなくなった場合などには、本人が利用停止や消去を請求できます。",
  },
  {
    q: "自分のプロフィールが他の相談所に渡るのは、違法ではないのですか？",
    a: "個人情報保護法第27条第1項は、原則として本人の同意なく個人データを第三者に提供することを禁じています。ただし同条第5項第3号により、共同利用する旨、項目、利用する者の範囲、利用目的、管理責任者をあらかじめ本人に通知するか、本人が容易に知り得る状態に置いている場合、共同利用先は「第三者に該当しない」とされます。リングベルやP!っと縁結びは、連盟システムでの共同利用としてこれらの事項をプライバシーポリシーに記載しています。個別の運用が適法かどうかについて、当サイトでは判断できません。",
  },
  {
    q: "相談所が持っている自分の情報を見せてもらうことはできますか？",
    a: "個人情報保護法第33条により、本人は保有個人データの開示を請求できます。電磁的記録の提供による方法も選べます。当サイトが確認した手数料は、IBJが2,000円、エン婚活エージェントが1,100円（税込）、タメニー（パートナーエージェント）が1,000円でした。オーネットは無料、サンマリエは原則無料です。手続きは各社の窓口や申請書の様式に沿って行います。",
  },
  {
    q: "相談所から個人情報が漏れた場合、知らせてもらえますか？",
    a: "個人情報保護法第26条と施行規則第7条により、事業者は一定の漏えい等が発生した場合、またはそのおそれがある場合に、個人情報保護委員会への報告と本人への通知を義務付けられています。対象は、要配慮個人情報を含むもの、財産的被害のおそれがあるもの、不正の目的によるおそれがあるもの、本人の数が千人を超えるものです。ただし、本人への通知が困難な場合に代わりの措置をとるときは、この限りではないとされています。不安がある場合は相談所の窓口に問い合わせ、解決しない場合は認定個人情報保護団体や個人情報保護委員会の相談ダイヤルをご利用ください。",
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
  headline: "結婚相談所の個人情報の扱い｜連盟内の共有範囲・退会後の削除・開示請求を8社の規約で確認",
  description: "結婚相談所の個人情報が、連盟の会員・加盟相談所にいつ・どこまで提供されるか、退会後の保存期間、開示請求の手数料、プライバシーマークの表示を、IBJなど8社のプライバシーポリシーと個人情報保護法で確認し整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/kojinjouhou/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚相談所の個人情報の扱い", item: "https://mu-su-bi-ba.com/knowledge/kojinjouhou/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeKojinjouhou() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚相談所の個人情報の扱い" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所の個人情報の扱い｜連盟内の共有範囲・退会後の削除・開示請求を8社の規約で確認
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（同日に各社公式サイトのプライバシーポリシー、日本結婚相手紹介サービス協議会・個人情報保護委員会の公式サイト、e-Gov法令検索で確認。社数の集計は当サイトによるもの）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />連盟に加盟する相談所では、プロフィールと写真が連盟内の異性会員と加盟相談所に共有され、氏名・連絡先は段階的に開示されます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>IBJは、お見合い成立前の段階で、<strong>写真を含む会員が公開する全ての情報</strong>を、IBJシステムで活動中の全ての異性会員と、登録する全ての結婚相談所に提供利用すると定めています。<strong>名前（フルネーム）はお見合い成立後、電話番号・メールアドレス・LINE IDは交際成立後</strong>に当事者間で提供されます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>個人情報保護法は本人の同意のない第三者提供を原則禁じています。ただし、項目・範囲・目的・管理責任者を事前に公表した<strong>共同利用</strong>の相手は「第三者に該当しない」とされます（第27条第5項第3号）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが確認した8社のうち、<strong>退会後の保存期間を具体的に公開していたのはnaco-doのみ</strong>でした（契約・会計7年、活動履歴3年、その他1年）。開示請求の手数料は、<strong>無料〜2,000円</strong>と社によって異なります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>プライバシーマークの取得を自社サイトに表示していたのは、IBJ・サンマリエ・タメニー（パートナーエージェント）の3社です。ZWEIは公式文書を取得できず未確認です。日本仲人協会は、プライバシーポリシーと特定商取引法に基づく表記に、プライバシーマークの記載を確認できませんでした。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">IBJの連盟システムで、いつ・誰に・何が提供されるか</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>株式会社IBJは、「相談所連盟およびラウンジ事業に関する個人情報の取扱い」で、IBJシステムにおける会員の個人情報の提供利用を、次の3段階に分けて公表しています。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>段階</th><th className={th}>提供して利用される個人情報の項目</th><th className={th}>提供して利用する者の範囲</th></tr></thead>
                <tbody>
                  {ibjStages.map((s) => (
                    <tr key={s.stage} className="border-t border-[#E5DCCF] align-top"><td className={td}>{s.stage}</td><td className={td}>{s.items}</td><td className={td}>{s.to}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              取得方法は、いずれも「結婚相談所が会員様から書面（PDF）またはウェブシステムにより取得」とされています。同じページで、オンライン型のIBJ onlineシステムについても定めています。やりとり成立後に名前（フルネーム）・電話番号・メールアドレス・LINE ID／リンクを加えた情報を提供しますが、電話番号・メールアドレス・LINE ID／リンクは会員のみに提供し、相談所には提供しないとしています。
            </p>
            <p>
              また、IBJシステムに登録されている会員の個人情報は、IBJ、IBJのグループ会社および提携先が取り扱う商品・サービス（ウェディング、美容、ファッション、ヘルスケア・ボディメイク、ライフスタイル等）の広告、宣伝および情報提供のためにも利用すると記載されています。入会時の提出書類について、IBJは独身証明書、収入証明書、本人確認書類、現住所証明書、卒業証明書（短大以上の卒業者のみ）を挙げています。
            </p>
            <p>
              IBJに加盟するリングベルとP!っと縁結びも、プライバシーポリシーで同じ3段階の共同利用を記載しています。ただし、お見合い成立後に加わる項目は「苗字」と記載されており、IBJの「名前（フルネーム）」とは表記が異なります。どの時点でどこまで相手に伝わるかは、所属する相談所にご確認ください。連盟ごとの違いは<Link href="/knowledge/renmei/" className="text-[#A08447] underline">結婚相談所の連盟</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_PRIVACY_URL} target="_blank" rel="noopener noreferrer" className="underline">株式会社IBJ「相談所連盟およびラウンジ事業に関する個人情報の取扱い」</a>〈個人情報の提供利用〉〈個人情報の利用目的について〉、<a href={IBJ_FLOW_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ「婚活の流れ」</a>〈提出が必要になる書類〉、表内の各社プライバシーポリシー（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">8社のプライバシーポリシーの比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトが公式サイトで取得できた8社のプライバシーポリシーについて、共有・提供の範囲、退会後の扱い、開示請求の手数料、プライバシーマークの表示を、原文の内容に沿って整理しました。「記載を確認できず」は公開文書で記載を確認できなかったという意味です。その扱いがないことを示すものではありません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>相談所</th><th className={th}>連盟・他社・グループへの提供や共同利用</th><th className={th}>退会後の保存・削除</th><th className={th}>開示請求の手数料</th><th className={th}>プライバシーマーク（自社表示）</th><th className={th}>確認した文書</th></tr></thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.name}</td><td className={td}>{r.share}</td><td className={td}>{r.retention}</td><td className={td}>{r.fee}</td><td className={td}>{r.pmark}</td><td className={td}><a href={r.url} target="_blank" rel="noopener noreferrer" className="underline">{r.doc}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              連盟や外部サービスとの関係は、社によって定め方が異なります。リングベルとP!っと縁結びは連盟システムでの「共同利用」、naco-doは会員が希望した場合に同意を得て行う「第三者提供」、エン婚活エージェントはコネクトシップ参画企業との「共同利用」としています。
            </p>
            <p>
              ZWEIのプライバシーポリシーは当サイトの取得環境からアクセスできず、未確認です（{CHECKED}時点）。
            </p>
            <p>
              日本仲人協会の<a href="https://omiaink.com/privacy/" target="_blank" rel="noopener noreferrer" className="underline">プライバシーポリシー</a>には、本人から開示や抹消を求められた場合、本人からの依頼であることを確認したうえで遅滞なく行うと記載されています。名前と連絡先は、<a href="https://omiaink.com/member/faq/" target="_blank" rel="noopener noreferrer" className="underline">交際が成立したお相手にのみ知らせる</a>と案内されています。退会後の保存期間と開示の手数料は、同ページでは記載を確認できませんでした（2026年12月27日確認）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各社公式ページ（いずれも{CHECKED}確認）。naco-doのプライバシーポリシーはJavaScriptで表示されるページのため、ブラウザで表示した内容を確認しました。プライバシーマークは各社サイトの表示によるもので、付与事業者検索での照合は行っていません。社数は当サイトが数えた値です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">個人情報保護法で定められている主なルール</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>第三者提供の制限（第27条第1項）</strong>：法令に基づく場合などを除き、あらかじめ本人の同意を得ないで個人データを第三者に提供してはならないと定めています。</li>
              <li><strong>共同利用（第27条第5項第3号）</strong>：共同して利用する旨、個人データの項目、共同して利用する者の範囲、利用目的、管理について責任を有する者の名称等を、あらかじめ本人に通知するか、本人が容易に知り得る状態に置いている場合は、提供を受ける者は第三者に該当しないとされています。</li>
              <li><strong>データの消去（第22条）</strong>：利用する必要がなくなった個人データを遅滞なく消去するよう努めなければならないと定めています（努力義務）。</li>
              <li><strong>開示（第33条）</strong>：本人は、電磁的記録の提供による方法などで、保有個人データの開示を請求できます。本人や第三者の権利利益を害するおそれがある場合などは、全部または一部を開示しないことができます。</li>
              <li><strong>利用停止等（第35条）</strong>：違法な取扱いや同意のない第三者提供の場合に加え、事業者が利用する必要がなくなった場合や、漏えい等が生じた場合などにも、本人は利用停止・消去や第三者提供の停止を請求できます（第5項）。</li>
            </ul>
            <p>
              日本結婚相手紹介サービス協議会（JMIC）の「個人情報保護指針」は、利用目的の範囲を超えるため本人の同意が必要な事例として、「成婚退会の届出を提出してきた会員を、結婚式場業者や旅行業者に紹介する場合」を挙げています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">個人情報の保護に関する法律（e-Gov法令検索）</a> 第22条・第27条・第33条・第35条、<a href={PPC_FEATURE_URL} target="_blank" rel="noopener noreferrer" className="underline">個人情報保護委員会「令和２年改正個人情報保護法 特集」</a>〈保有個人データの開示方法〉〈個人データの利用の停止・消去等の請求〉、<a href={JMIC_SHISHIN_URL} target="_blank" rel="noopener noreferrer" className="underline">JMIC「個人情報保護指針」</a>（令和4年12月22日改定）3-1-3（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">情報漏えいが起きた場合の報告と通知</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              個人情報保護法第26条は、個人の権利利益を害するおそれが大きい漏えい等が生じたときに、事業者が個人情報保護委員会へ報告し、本人に通知することを定めています。施行規則第7条が定める対象は、次のいずれかの事態です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>要配慮個人情報が含まれる個人データの漏えい等（高度な暗号化などの措置を講じたものを除く）</li>
              <li>不正に利用されることにより財産的被害が生じるおそれがある個人データの漏えい等</li>
              <li>不正の目的をもって行われたおそれがある行為による漏えい等</li>
              <li>本人の数が千人を超える漏えい等</li>
            </ul>
            <p>
              いずれも「発生したおそれがある事態」を含みます。ただし、本人への通知が困難な場合で、本人の権利利益を保護するために必要な代替措置をとるときは、この限りではないとされています。
            </p>
            <p>
              実際の例として、オンライン結婚相談所「スマリッジ」を運営するSEモバイル・アンド・オンライン株式会社は、2026年11月19日付の第一報で、外部から不正アクセスを受けたことが判明し、サービスを一時停止したと公表しました。同社は12月15日付の最終報で、会員・退会者・資料請求者等の氏名・生年月日・住所・電話番号・メールアドレス・会員情報等が、最大3,810人分漏えいしたおそれがあると公表しています。この人数は、実際に漏えいした人数を示すものではないとしています。対象の方には個別に案内しており、12月28日には公式サイトでサービスの再開を告知しています（2026年12月29日確認）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">個人情報の保護に関する法律</a> 第26条、<a href={RULE_URL} target="_blank" rel="noopener noreferrer" className="underline">個人情報の保護に関する法律施行規則</a> 第7条（e-Gov法令検索）（いずれも{CHECKED}確認）、<a href={SMARRIAGE_URL} target="_blank" rel="noopener noreferrer" className="underline">スマリッジ公式サイト「不正アクセスに関するお知らせ」</a>、<a href="https://www.semo.co.jp/" target="_blank" rel="noopener noreferrer" className="underline">SEモバイル・アンド・オンライン「不正アクセスに関するご報告（最終報）」</a>（いずれも2026年12月29日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">業界団体と認証制度による個人情報保護の仕組み</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              <strong>認定個人情報保護団体（JMIC）</strong>：日本結婚相手紹介サービス協議会（JMIC）は、平成20年12月15日付で経済産業大臣から認定個人情報保護団体の認定を受け、現在は個人情報保護委員会の認定を受けている団体です。JMICは、全加盟会社が対象事業者であるとしています。対象事業者の個人情報の取扱いに関する苦情・相談に応じ、申し出内容の調査や、事業者への説明・資料提出の指示などを行います。
            </p>
            <p>
              JMICの加盟会社一覧には、株式会社IBJ、株式会社ZWEI、タメニー株式会社（パートナーエージェント）、株式会社オーネット、エン婚活エージェント株式会社、株式会社サンマリエ、SEモバイル・アンド・オンライン株式会社などが掲載されています。JMICが公表している令和4（2022）年度の実績報告では、個人情報に関する苦情の受付は1件（解決1件）でした。
            </p>
            <p>
              <strong>マル適マークCMS</strong>：日本ライフデザインカウンセラー協会（JLCA）は、経済産業省の「結婚相手紹介サービス業に関するガイドライン」を基に結婚相談所を審査し、マル適マークCMSを発行しています。2種類のうち「総合認証」では、個人情報について、取扱いや保管状況だけでなく、入手から廃棄までのルールが規定され、ルールどおり管理されているかを審査すると説明しています。
            </p>
            <p>
              <strong>プライバシーマーク</strong>：一般財団法人日本情報経済社会推進協会（JIPDEC）が付与する制度です。今回の8社では、IBJ・サンマリエ・タメニーが取得を自社サイトに表示していました。
            </p>
            <p>
              これらの仕組みは、事業者の個人情報の管理体制を確認し、苦情に対応するためのものです。漏えいやトラブルが起きないことを保証するものではありません。認証制度とストーカー被害の相談先は、<Link href="/knowledge/stalker/" className="text-[#A08447] underline">婚活で知り合った相手のストーカー被害</Link>のページでも紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={JMIC_APPROACH_URL} target="_blank" rel="noopener noreferrer" className="underline">JMIC「認定個人情報保護団体の取り組み」</a>、<a href={JMIC_GUIDE_URL} target="_blank" rel="noopener noreferrer" className="underline">JMIC「加盟会社」</a>、<a href={JMIC_REPORT_URL} target="_blank" rel="noopener noreferrer" className="underline">JMIC「個人情報に関する苦情相談処理についての実績報告」</a>（令和4年度、報告年月日 令和5年4月4日）、<a href={CMS_URL} target="_blank" rel="noopener noreferrer" className="underline">JLCA「マル適マーク認証制度」</a>、<a href={IBJ_FAQ_URL} target="_blank" rel="noopener noreferrer" className="underline">IBJ公式サイト</a>のプライバシーマーク表示（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">入会前と退会時に確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトでは、入会前の無料相談で次の点を確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>加盟する連盟や外部サービス（IBJ・コネクトシップなど）に、どの項目が、どの段階で提供されるか</li>
              <li>写真やプロフィールの公開範囲を限定できるか（知人に見られたくない場合など。各社の案内は<Link href="/knowledge/shiriai/" className="text-[#A08447] underline">知り合いに見つかる可能性</Link>のページで比較しています）</li>
              <li>退会後に個人情報を保存する期間と、削除を依頼する方法</li>
              <li>グループ会社や提携先の広告・案内に利用されるか、停止を依頼できるか</li>
              <li>開示請求の窓口と手数料</li>
            </ul>
            <p>
              相談所の対応に納得できない場合は、対象事業者であれば認定個人情報保護団体（JMICなど）に相談できます。個人情報保護委員会の「個人情報保護法相談ダイヤル」（03-6457-9849、受付時間 9:30〜17:30、土日祝日および年末年始を除く）も、事業者の個人情報の取扱いに関する苦情を受け付けています。ただし、同ダイヤルは適法性・違法性の判断を求める相談には応じていないとしています。退会と返金の手続きは<Link href="/knowledge/kaiyaku/" className="text-[#A08447] underline">結婚相談所の解約・返金</Link>、相談所の選び方は<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">結婚相談所の選び方</Link>のページで整理しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PPC_DIAL_URL} target="_blank" rel="noopener noreferrer" className="underline">個人情報保護委員会「個人情報保護法相談ダイヤル」</a>（{CHECKED}確認）。確認項目は当サイトがおすすめするもので、各社の対応を調査した結果ではありません。※掲載情報は変わることがあるため、最新の内容は各社の公式サイトでご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/ibj-profile/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">IBJのプロフィールに載る項目</Link>
            <Link href="/knowledge/shiriai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所で知り合いに見つかる可能性</Link>
            <Link href="/knowledge/stalker/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婚活相手のストーカー被害と相談先</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の連盟</Link>
            <Link href="/knowledge/kaiyaku/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">解約・返金と違約金の上限</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/omiai-cancel/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いのキャンセル料</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/omiai-kekka/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いの結果と返事の期限</Link>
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

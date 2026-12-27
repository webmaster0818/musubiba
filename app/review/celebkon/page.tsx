import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import SteinsKonCommon from "@/components/SteinsKonCommon";
import { KON_BRANDS, KON_MONTHLY_STAT_1214, konUrl } from "@/data/steins-kon";

// 2026-12-14 新設（受け皿・A8提携：セレブ婚）。子持ち婚・R婚・田舎婚・ピュア婚と同じ型。料金・規約・会社情報は姉妹ブランド共通のため
// components/SteinsKonCommon.tsx に置き、このページにはセレブ婚に固有の対象・入会資格を書く。事実はすべて公式サイトで 2026-12-14 に確認。
const B = KON_BRANDS.celebkon;
const CHECKED = B.checked as string;
const ext = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

export const metadata = {
  title: "セレブ婚の評判・口コミ・料金｜年収1,000万円以上の男性専門の婚活サービスを公式で確認【2026年12月】",
  description:
    "セレブ婚（シュタインズ株式会社）の評判・口コミと料金を解説しています。月額21,780円〜・入会金と成婚料0円、男性の年収基準と収入証明書の扱い、公式に掲載された3組のカップルの年齢差、国税庁の統計でみた年間給与1,000万円超の男性の割合、解約の締切日を2026年12月27日に確認しました。",
};

const overview = {
  サービス名: "セレブ婚（せれぶこん）",
  タイプ: "仲人型のオンライン婚活サービス（担当の婚活アドバイザーがお相手を提案）",
  対象: B.target,
  加盟連盟: "公式サイトに連盟加盟の記載なし（自社会員の中から紹介）",
  会員数: `セレブ婚単独の会員数は非公表（トップの「活動会員数${KON_MONTHLY_STAT_1214.activeMembers.toLocaleString("ja-JP")}人」は姉妹ブランドの各サイトで同じ値）`,
  初期費用: "0円（入会金・登録料なし。サービス案内ページでは「現在キャンペーン中」と表記されており、終了時期の記載はありません）",
  月会費: "1ヶ月21,780円／3ヶ月54,780円／6ヶ月98,780円（税込・自動更新）",
  お見合い料: "0円（お茶代は男性負担）",
  成婚料: "0円",
  必要書類: "本人確認書類は必須。独身証明書・収入証明書・学歴証明書は任意（よくあるご質問の記載）",
};

const faqs = [
  {
    q: "セレブ婚の評判・口コミはどうですか？",
    a: "当サイトは利用者の口コミを独自に集めていません。2026年12月27日に公式サイトを確認したところ、利用者の感想文の掲載はなく、トップの「カップルになられた方」は年齢・職業・年収・交際成立までの期間のみの掲載でした。セレブ婚単独の会員数も公表されていないため、無料会員として登録し、紹介されるお相手の人数と内容を確認してから有料プランに進むことをおすすめします。",
  },
  {
    q: "セレブ婚の料金は総額いくらですか？",
    a: "公式サイトの料金（税込）は、1ヶ月プラン21,780円・3ヶ月プラン54,780円・6ヶ月プラン98,780円で、入会金・お見合い料・成婚料はかかりません。6ヶ月プランを2回契約して1年で成婚した場合の総額は197,560円です（当サイト算出）。お見合いを申し込むまでは無料で利用でき、お見合いの際のお茶代は男性が負担します。",
  },
  {
    q: "セレブ婚に入会できるのはどのような人ですか？",
    a: `よくあるご質問では、入会資格を「${B.eligibility}」と案内しています。離婚の手続き中の方は入会できず、法的に離婚が成立してからの入会となります（${B.checked}確認）。`,
  },
  {
    q: "セレブ婚の男性会員は全員年収1,000万円以上ですか？",
    a: "よくあるご質問では、男性の入会資格を「高収入（最低基準：年収1,000万円程度）」と案内しています。一方で、提出書類のうち年収証明書（源泉徴収票）は「任意」とされているため、全員の年収が書類で確認されているとは限りません。お相手の年収を重視する場合は、紹介時に年収証明書の提出状況を確認することをおすすめします（2026年12月27日確認）。",
  },
  {
    q: "セレブ婚の解約方法を教えてください",
    a: "氏名・登録電話番号・登録メールアドレス・現在の会員プランを記載して、サポート窓口のメールアドレス（support@celebkon.jp）に連絡します。会費は自動更新のため、次回更新日の7日前までに連絡する必要があります。よくあるご質問では、1月1日に入会した場合の解約申請の締切日を、1ヶ月プランは1月24日、3ヶ月プランは3月24日、6ヶ月プランは6月23日と例示しています（2026年12月27日確認）。中途退会の場合は、契約残額からその20%（2万円以下）を差し引いて精算すると利用規約に定められています。",
  },
  {
    q: "セレブ婚で提案されたお相手への返事に期限はありますか？",
    a: "利用規約第9条では、同時に提案するお相手は3名までとし、提案中のお相手への回答が済んでから新しいお相手を提案すると定めています。提案から7日以内にお見合いを希望するかどうかを回答しない場合は、提案が取り消されることがあります。また、お相手からお見合いの希望を受け取った場合、返事をする期限は最長30日で、30日を過ぎると自動的に見送りとなります（2026年12月27日確認・規約の最終更新日は2025年6月16日）。",
  },
  {
    q: "年収1,000万円を超える男性は、統計ではどのくらいいますか？",
    a: "国税庁の「令和7年分 民間給与実態統計調査」第16表では、1年を通じて勤務した男性の給与所得者2,933万7千人のうち、年間給与額が1,000万円を超える方は299万9千人で、約10.2%でした（4つの給与階級の人数を当サイトで合計して算出）。既婚・未婚の区別はなく、自営業の方の所得や給与以外の収入は含まれません。セレブ婚の男性の基準「年収1,000万円程度」は、民間の男性給与所得者のおおむね上位1割にあたる目安とお考えください（2026年12月27日確認）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function CelebkonReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "セレブ婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          セレブ婚の評判・口コミ｜年収1,000万円以上の男性専門の婚活サービスの料金と注意点
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金・入会資格・利用規約・会社情報は{CHECKED}に<a href={B.site} {...ext} className="underline">公式サイト</a>で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />セレブ婚の特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんなサービスか</strong>：{B.target}を対象とする仲人型のオンライン婚活サービスです。運営はシュタインズ株式会社（東京都渋谷区）で、子持ち婚・R婚・田舎婚・ピュア婚などと同じ会社が運営しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：入会金・お見合い料・成婚料は0円で、<strong>月額21,780円（1ヶ月プラン）〜</strong>の月額制です。6ヶ月プラン98,780円を2回契約した場合の1年総額は<strong>197,560円</strong>です（{CHECKED}公式確認・当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>評判・口コミ</strong>：公式サイトに利用者の感想文の掲載はありません。当サイトは口コミを独自に集めていないため、評価の根拠には公式の記載だけを使っています（<a href="#reviews" className="underline text-[#A08447]">詳しく</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>注意点</strong>：セレブ婚単独の会員数は公表されていません。独身証明書の提出は任意で、IBJなどの連盟加盟の記載もありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：年収1,000万円以上の男性との出会いを希望する女性、同じ条件で活動したい男性のうち、初期費用をかけずに紹介の内容を確かめてから始めたい方に適しています。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 mt-4 leading-relaxed">※本ページの料金・条件は公式サイトの記載にもとづきます（{CHECKED}確認）。ご利用前に、公式サイトにて最新の料金・契約条件をご確認ください。</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-12">
          <div className="bg-[#A08447] text-white px-6 py-3.5 font-normal tracking-widest">基本情報</div>
          <div className="divide-y divide-gray-50">
            {Object.entries(overview).map(([k, v]) => (
              <div key={k} className="flex px-6 py-3.5 text-sm">
                <span className="w-28 shrink-0 font-medium text-[#2C2C2C]/50 tracking-wider">{k}</span>
                <span className="text-[#2C2C2C]">{v}</span>
              </div>
            ))}
            <div className="flex px-6 py-3.5 text-sm">
              <span className="w-28 shrink-0 font-medium text-[#2C2C2C]/50 tracking-wider">公式サイト</span>
              <span className="text-[#2C2C2C]"><a href={B.site} {...ext} className="text-[#A08447] underline">セレブ婚（celebkon.jp）</a></span>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">セレブ婚の対象と入会資格</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式トップでは、セレブ婚を「年収1000万円以上のハイクラス男性専門の婚活応援サービス」「年収1000万円以上のエグゼクティブ層男性を専門としたオンライン結婚相談所」と説明しています。</p>
            <p>料金・よくあるご質問などの各ページのタイトルには、対象とする男性の例として「医師・経営者・会社役員・投資家・金融マン・商社マン」が挙げられています。ただし、これらの職業に就いていることは入会資格ではなく、入会資格として示されているのは年収の基準のみです。なお、2026年12月27日時点の公式トップのページタイトルには、姉妹ブランドのピュア婚と同じ「恋愛経験が少ない男女専門」という文言が表示されていましたが、本文はセレブ婚の説明となっています。</p>
            <p>よくあるご質問の入会資格は次のとおりです。</p>
            <blockquote className="border-l-4 border-[#E5DCCF] bg-[#FAFAF8] px-4 py-3 text-[#2C2C2C]/70">「{B.eligibility}」</blockquote>
            <p>男性の入会資格は「高収入（最低基準：年収1,000万円程度）」で、ほかのブランドにある「定職に就いている方」という条件の記載はありません。女性には収入・就業の条件がありません。なお、よくあるご質問では年収証明書（源泉徴収票）の提出は「任意」とされており、年収の基準をどのように確認するかは公式サイトに記載がありません。離婚の手続き中の方は入会できません（「法的に離婚手続きが完了後、ご入会ください」）。お見合いまでに提出が必須の書類は本人確認書類のみで、独身証明書・収入証明書・学歴証明書は任意です。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("celebkon", "")} {...ext} className="underline">公式トップ</a>・<a href={konUrl("celebkon", "question")} {...ext} className="underline">よくあるご質問</a>・<a href={konUrl("celebkon", "member")} {...ext} className="underline">会員登録について</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12" id="couples">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公式に掲載されているカップルと、年収1,000万円超の男性の割合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式トップの「セレブ婚でカップルになられた方をご紹介」には、次の3組が掲載されています。成婚に至ったかどうかは記載されていません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className="px-4 py-3 font-medium">女性（年齢・職業・年収）</th>
                    <th className="px-4 py-3 font-medium">男性（年齢・職業・年収）</th>
                    <th className="px-4 py-3 font-medium">年齢差（当サイト算出）</th>
                    <th className="px-4 py-3 font-medium">交際成立までの期間（女性／男性）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-gray-50"><td className="px-4 py-3">27歳・会社員・300万円</td><td className="px-4 py-3">38歳・医師・1000万円以上</td><td className="px-4 py-3">男性が11歳上</td><td className="px-4 py-3">2ヶ月／4ヶ月</td></tr>
                  <tr className="border-t border-gray-50"><td className="px-4 py-3">34歳・会社員・250万円以上</td><td className="px-4 py-3">42歳・会社経営・1500万円以上</td><td className="px-4 py-3">男性が8歳上</td><td className="px-4 py-3">3ヶ月／7ヶ月</td></tr>
                  <tr className="border-t border-gray-50"><td className="px-4 py-3">31歳・看護師・400万円以上</td><td className="px-4 py-3">44歳・弁護士・1500万円以上</td><td className="px-4 py-3">男性が13歳上</td><td className="px-4 py-3">4ヶ月／3ヶ月</td></tr>
                </tbody>
              </table>
            </div>
            <p>3組とも男性が8〜13歳年上で、男性の年収は1,000万円以上または1,500万円以上と表示されています。掲載は3組のみのため、会員全体の傾向を示すものではありません。また、公式トップには会員の構成として「男女比は約5:5」「20代〜40代が中心」「男女ともに約6割が大学卒業以上」と表示されていますが、姉妹ブランドの各サイトにも同じ表示があり、セレブ婚単独の集計かどうかは記載されていません。</p>
            <p>参考として、国税庁の「令和7年分 民間給与実態統計調査」では、1年を通じて勤務した男性の給与所得者2,933万7千人のうち、年間給与額が1,000万円を超える方は299万9千人（約10.2%）でした（4つの給与階級の人数を当サイトで合計して算出）。既婚・未婚の区別はないため、未婚の男性に限るとさらに少なくなると考えられます。未婚男性の年収の分布は<Link href="/knowledge/income-male-1000/" className="text-[#A08447] underline">年収1,000万円以上の男性と結婚するには</Link>で整理しています。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("celebkon", "")} {...ext} className="underline">セレブ婚 公式トップ</a>・<a href="https://www.nta.go.jp/publication/statistics/kokuzeicho/minkan2025/minkan.htm" {...ext} className="underline">国税庁「令和7年分 民間給与実態統計調査」</a>（調査結果報告 第16表「給与階級別給与所得者数・構成割合」）。いずれも2026年12月27日確認。</p>
          </div>
        </section>

        <SteinsKonCommon current="celebkon" />

        <section className="mb-12" id="reviews">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">セレブ婚の評判・口コミについて</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトは利用者の口コミを独自に集めていません。{CHECKED}に公式サイトを確認したところ、利用者の感想文の掲載はなく、トップの「カップルになられた方」には3組の年齢・職業・年収・交際成立までの期間のみが掲載されていました。</p>
            <p>このため当サイトでは、口コミの本文ではなく、公式サイトに書かれている料金・入会資格・利用規約・会員数の表示を確認した結果をもとに、メリットと注意点を整理しています。口コミを参考にする場合は、投稿元や投稿日が確認できるものかどうかをあわせてご確認ください。</p>
            <p className="text-xs text-[#2C2C2C]/50">※投稿元を確認できる口コミが見つかった場合は、投稿元と取得日を付けて追記します。</p>
          </div>
        </section>

        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-green-50/50 rounded-xl p-6">
            <h3 className="font-medium text-green-800 mb-4 tracking-wider">メリット</h3>
            <ul className="space-y-2">
              {["男性会員の入会資格に年収の最低基準（1,000万円程度）がある", "入会金・お見合い料・成婚料が0円の月額制（男女とも同じ料金）", "お見合いを申し込むまでは無料で紹介を受けられる", "担当の婚活アドバイザーがお相手を提案する仲人型"].map((p) => (<li key={p} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-green-500 shrink-0">+</span>{p}</li>))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">注意点</h3>
            <ul className="space-y-2">
              {["年収証明書の提出は任意で、年収基準の確認方法は公式に記載がない", "セレブ婚単独の会員数が公表されていない", "独身証明書の提出も任意", "会費は自動更新で、解約は更新日の7日前までに連絡が必要"].map((c) => (<li key={c} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-red-400 shrink-0">-</span>{c}</li>))}
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details key={i} className="group bg-[#FAFAF8] rounded-xl border border-gray-100">
                <summary className="cursor-pointer px-6 py-4 font-normal text-[#2C2C2C] flex items-center justify-between tracking-wider">
                  <span className="pr-4">{faq.q}</span>
                  <span className="text-[#A08447] text-xl group-open:rotate-45 transition-transform shrink-0">+</span>
                </summary>
                <div className="px-6 pb-4 text-sm text-[#2C2C2C]/60 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </section>

        <A8Banner ad="celebkon" />

        <section className="mb-12">
          <h2 className="text-lg font-light mb-4 tracking-widest">あわせて確認したいページ</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/knowledge/income-male-1000/" className="text-[#A08447] underline">年収1,000万円以上の男性と結婚するには（IBJの公開データ）</Link></li>
            <li><Link href="/compare/cheap/" className="text-[#A08447] underline">安い結婚相談所を1年総額で比較する</Link></li>
            <li><Link href="/compare/online/" className="text-[#A08447] underline">オンライン結婚相談所の比較</Link></li>
            <li><Link href="/knowledge/kaiyaku/" className="text-[#A08447] underline">結婚相談所の解約・中途退会のルール</Link></li>
          </ul>
        </section>
        <AuthorBox />
      </article>
    </>
  );
}

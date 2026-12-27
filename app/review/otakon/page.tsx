import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import SteinsKonCommon from "@/components/SteinsKonCommon";
import { KON_BRANDS, KON_MONTHLY_STAT_1214, konUrl } from "@/data/steins-kon";

// 2026-12-14 新設（受け皿・A8提携：ヲタ婚）。子持ち婚・R婚・田舎婚・ピュア婚と同じ型。料金・規約・会社情報は姉妹ブランド共通のため
// components/SteinsKonCommon.tsx に置き、このページにはヲタ婚に固有の対象・入会資格を書く。事実はすべて公式サイトで 2026-12-14 に確認。
const B = KON_BRANDS.otakon;
const CHECKED = B.checked as string;
const ext = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

export const metadata = {
  title: "ヲタ婚の評判・口コミ・料金｜アニメ・マンガ・ゲーム好き男女専門の婚活サービスを公式で確認【2026年12月】",
  description:
    "ヲタ婚（シュタインズ株式会社）の評判・口コミと料金を解説しています。月額21,780円〜・入会金と成婚料0円、入会資格、支払方法、成婚までの7つのステップ、姉妹サービスの会員が紹介される場合があること、解約条件を2026年12月27日に公式サイトで確認しました。",
};

const overview = {
  サービス名: "ヲタ婚（をたこん）",
  タイプ: "仲人型のオンライン婚活サービス（担当の婚活アドバイザーがお相手を提案）",
  対象: B.target,
  加盟連盟: "公式サイトに連盟加盟の記載なし（自社会員の中から紹介）",
  会員数: `ヲタ婚単独の会員数は非公表（トップの「活動会員数${KON_MONTHLY_STAT_1214.activeMembers.toLocaleString("ja-JP")}人」は姉妹ブランドの各サイトで同じ値）`,
  初期費用: "0円（入会金・登録料なし）",
  月会費: "1ヶ月21,780円／3ヶ月54,780円／6ヶ月98,780円（税込・自動更新）",
  お見合い料: "0円（お茶代は男性負担）",
  成婚料: "0円",
  必要書類: "本人確認書類は必須。独身証明書・収入証明書・学歴証明書は任意（よくあるご質問の記載）",
};

const faqs = [
  {
    q: "ヲタ婚の評判・口コミはどうですか？",
    a: "当サイトは利用者の口コミを独自に集めていません。2026年12月27日に公式サイトを確認したところ、利用者の感想文の掲載はなく、トップの「カップルになられた方」は年齢・職業・年収・交際成立までの期間のみの掲載でした。ヲタ婚単独の会員数も公表されていないため、無料会員として登録し、紹介されるお相手の人数と内容を確認してから有料プランに進むことをおすすめします。",
  },
  {
    q: "ヲタ婚の料金は総額いくらですか？",
    a: "公式サイトの料金（税込）は、1ヶ月プラン21,780円・3ヶ月プラン54,780円・6ヶ月プラン98,780円で、入会金・お見合い料・成婚料はかかりません。6ヶ月プランを2回契約して1年で成婚した場合の総額は197,560円です（当サイト算出）。お見合いを申し込むまでは無料で利用でき、お見合いの際のお茶代は男性が負担します。",
  },
  {
    q: "ヲタ婚に入会できるのはどのような人ですか？",
    a: `よくあるご質問では、入会資格を「${B.eligibility}」と案内しています。離婚の手続き中の方は入会できず、法的に離婚が成立してからの入会となります（${B.checked}確認）。`,
  },
  {
    q: "ヲタ婚はクレジットカードがなくても利用できますか？",
    a: "よくあるご質問では「原則、クレジット決済のみとなりますが、クレジットカードをお持ちでない方は銀行振込でのお支払いで対応させていただいております」と案内されています。特定商取引法に基づく表示にも、支払方法としてクレジットカードと銀行振込が記載されています（2026年12月27日確認）。",
  },
  {
    q: "ヲタ婚の解約方法を教えてください",
    a: "氏名・登録電話番号・登録メールアドレス・現在の会員プランを記載して、サポート窓口のメールアドレス（support@otakon.jp）に連絡します。会費は自動更新のため、次回更新日の7日前までに連絡する必要があります。中途退会の場合は、契約残額からその20%（2万円以下）を差し引いて精算すると利用規約に定められています。",
  },
  {
    q: "ヲタ婚では自分でお相手を検索できますか？",
    a: "サービス案内ページでは「機械によるオートマッチングは行っておりません」と記載されており、担当の婚活アドバイザーがお相手を提案する形式です。双方がお見合いを希望すると、お見合いを申し込まれた側が候補日時を3つ挙げ、申し込んだ側がその中から選びます。会場は、婚活アドバイザーが選んだホテルラウンジやカフェなどの中から、申し込んだ側が選択します（2026年12月27日確認）。",
  },
  {
    q: "紹介されるお相手は全員ヲタ婚の会員ですか？",
    a: "全員とは限りません。利用規約第9条では、プロフィールと希望条件をふまえ、同社が運営する姉妹サービスの会員を提案する場合があると定めています。姉妹サービスの入会資格には「アニメ・マンガ・ゲームが好きなこと」は含まれていないため、趣味が合うことを重視する方は、提案を受けた際にお相手の所属サービスや趣味を担当の婚活アドバイザーにご確認ください（2026年12月27日確認）。",
  },
  {
    q: "一度退会してから再入会する場合、書類や写真は出し直しが必要ですか？",
    a: "よくあるご質問では、一度退会した場合は証明書類と写真を改めて提出する必要があると案内されています。個人情報保護の観点から、提出された証明書類や写真は一定期間が経過した後にすべて破棄しているためです（2026年12月27日確認）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function OtakonReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "ヲタ婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          ヲタ婚の評判・口コミ｜アニメ・マンガ・ゲーム好きの男女専門の婚活サービスの料金と注意点
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金・入会資格・利用規約・会社情報は{CHECKED}に<a href={B.site} {...ext} className="underline">公式サイト</a>で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />ヲタ婚の特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんなサービスか</strong>：{B.target}を対象とする仲人型のオンライン婚活サービスです。運営はシュタインズ株式会社（東京都渋谷区）で、子持ち婚・R婚・田舎婚・ピュア婚などと同じ会社が運営しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：入会金・お見合い料・成婚料は0円で、<strong>月額21,780円（1ヶ月プラン）〜</strong>の月額制です。6ヶ月プラン98,780円を2回契約した場合の1年総額は<strong>197,560円</strong>です（{CHECKED}公式確認・当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>評判・口コミ</strong>：公式サイトに利用者の感想文の掲載はありません。当サイトは口コミを独自に集めていないため、評価の根拠には公式の記載だけを使っています（<a href="#reviews" className="underline text-[#A08447]">詳しく</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>注意点</strong>：ヲタ婚単独の会員数は公表されていません。独身証明書の提出は任意で、IBJなどの連盟加盟の記載もありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：アニメ・マンガ・ゲームの趣味を隠さずに話せるお相手を探したい方、初期費用をかけずに紹介の内容を確かめてから始めたい方に適しています。</span></li>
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
              <span className="text-[#2C2C2C]"><a href={B.site} {...ext} className="text-[#A08447] underline">ヲタ婚（otakon.jp）</a></span>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ヲタ婚の対象と入会資格</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式トップでは、ヲタ婚を「アニメ・マンガ・ゲーム好きのヲタク（オタク）男女専門の婚活サービス」と説明し、「アニメやゲームという共通の趣味を持った方のみにご登録していただいております」と記載しています。交際開始後も相手に無理に合わせず、自分らしく過ごせることを専門婚活の強みとして挙げています。</p>
            <p>よくあるご質問の入会資格は次のとおりです。</p>
            <blockquote className="border-l-4 border-[#E5DCCF] bg-[#FAFAF8] px-4 py-3 text-[#2C2C2C]/70">「{B.eligibility}」</blockquote>
            <p>入会資格の条件は「アニメ・マンガ・ゲームが好きなこと」です。男性には定職に就いていることが求められ、女性には就業の条件がありません。支払方法は、よくあるご質問では「原則、クレジット決済のみとなりますが、クレジットカードをお持ちでない方は銀行振込でのお支払いで対応」と案内されています。離婚の手続き中の方は入会できません（「法的に離婚手続きが完了後、ご入会ください」）。お見合いまでに提出が必須の書類は本人確認書類のみで、独身証明書・収入証明書・学歴証明書は任意です。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("otakon", "")} {...ext} className="underline">公式トップ</a>・<a href={konUrl("otakon", "question")} {...ext} className="underline">よくあるご質問</a>・<a href={konUrl("otakon", "member")} {...ext} className="underline">会員登録について</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12" id="flow">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ヲタ婚の成婚までの流れと、公式に掲載されているカップル</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式の「成婚までの流れ」では、次の7つのステップが案内されています。</p>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>Webサイトで会員登録（登録は無料で、約3分で完了すると記載）</li>
              <li>マイページでご自身のプロフィールとお相手の条件を入力</li>
              <li>婚活アドバイザーが条件に合う会員を探して提案</li>
              <li>双方がお見合いを希望したら、マイページで日程を調整</li>
              <li>お見合い当日（同社推薦のホテルラウンジ等で面会。会話に困らないようガイドブックを用意）</li>
              <li>お互いが交際を希望したら交際スタート（交際中も相談可能）</li>
              <li>プロポーズを経て婚約したら成婚退会（成婚料はかからない）</li>
            </ol>
            <p>料金ページの6ヶ月プランの欄には「多くの会員様が約5ヶ月間で交際を経て成婚退会へ進まれています」「はじめて婚活をされる方は、6ヶ月プランがオススメ」と記載されています。この「約5ヶ月」の算出方法や対象期間は示されていないため、公式の目安としてご覧ください。</p>
            <p>公式トップの「ヲタ婚でカップルになられた方をご紹介」には、28歳の看護師の女性と25歳の介護職の男性（交際成立まで女性3ヶ月・男性2ヶ月）、32歳のクリエイターの女性と36歳のエンジニアの男性（同4ヶ月・5ヶ月）、27歳のアニメ制作関係の女性と38歳のIT関係の男性（同1ヶ月・2ヶ月）の3組が掲載されています。女性が年上の組も含まれていますが、掲載は3組のみで、好きな作品やジャンルは記載されていません。また、会員の構成として「男女比 約5:5」「20代〜40代が中心」「男女とも約6割が大学卒業以上」と表示されていますが、これは姉妹ブランドの各サイトにも同じ表示があり、ヲタ婚単独の集計であるとは明記されていません。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("otakon", "success")} {...ext} className="underline">成婚までの流れ</a>・<a href={konUrl("otakon", "price")} {...ext} className="underline">料金について</a>・<a href={konUrl("otakon", "")} {...ext} className="underline">公式トップ</a>（2026年12月27日確認）。</p>
          </div>
        </section>

        <SteinsKonCommon current="otakon" />

        <section className="mb-12" id="reviews">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ヲタ婚の評判・口コミについて</h2>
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
              {["会員がアニメ・マンガ・ゲーム好きの方に限定されている", "入会金・お見合い料・成婚料が0円の月額制", "クレジットカードがない場合は銀行振込にも対応（よくあるご質問）", "担当の婚活アドバイザーがお相手を提案する仲人型"].map((p) => (<li key={p} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-green-500 shrink-0">+</span>{p}</li>))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">注意点</h3>
            <ul className="space-y-2">
              {["ヲタ婚単独の会員数が公表されていない", "好きな作品やジャンルで絞れるかは公式に記載がない", "姉妹サービスの会員が提案される場合がある（利用規約第9条）", "独身証明書・収入証明書の提出は任意", "会費は自動更新で、解約は更新日の7日前までに連絡が必要"].map((c) => (<li key={c} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-red-400 shrink-0">-</span>{c}</li>))}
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

        <A8Banner ad="otakon" />

        <section className="mb-12">
          <h2 className="text-lg font-light mb-4 tracking-widest">あわせて確認したいページ</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/knowledge/akihabara/" className="text-[#A08447] underline">秋葉原の結婚相談所・婚活支援</Link></li>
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

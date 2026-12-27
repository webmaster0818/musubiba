import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import SteinsKonCommon from "@/components/SteinsKonCommon";
import { KON_BRANDS, KON_MONTHLY_STAT_1214, konUrl } from "@/data/steins-kon";

// 2026-12-14 新設（受け皿・A8提携：お酒婚）。子持ち婚・R婚・田舎婚・ピュア婚と同じ型。料金・規約・会社情報は姉妹ブランド共通のため
// components/SteinsKonCommon.tsx に置き、このページにはお酒婚に固有の対象・入会資格を書く。事実はすべて公式サイトで 2026-12-14 に確認。
const B = KON_BRANDS.osakekon;
const CHECKED = B.checked as string;
const RECHECKED = "2026年12月27日";
const ext = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

export const metadata = {
  title: "お酒婚の評判・口コミ・料金｜お酒好き男女専門の婚活サービスを公式で確認【2026年12月】",
  description:
    "お酒婚（シュタインズ株式会社）の評判・口コミと料金を解説しています。月額21,780円〜・入会金と成婚料0円、入会資格、解約条件、無料でできる範囲、登録から成婚までの流れ、会員数表示の注意点を2026年12月27日に公式サイトで確認しました。",
};

const overview = {
  サービス名: "お酒婚（おさけこん）",
  タイプ: "仲人型のオンライン婚活サービス（担当の婚活アドバイザーがお相手を提案）",
  対象: B.target,
  加盟連盟: "公式サイトに連盟加盟の記載なし（自社会員の中から紹介）",
  会員数: `お酒婚単独の会員数は非公表（トップの「活動会員数${KON_MONTHLY_STAT_1214.activeMembers.toLocaleString("ja-JP")}人」は姉妹ブランドの各サイトで同じ値）`,
  初期費用: "0円（入会金・登録料なし）",
  月会費: "1ヶ月21,780円／3ヶ月54,780円／6ヶ月98,780円（税込・自動更新）",
  お見合い料: "0円（お茶代は男性負担）",
  成婚料: "0円",
  必要書類: "本人確認書類は必須。独身証明書・収入証明書・学歴証明書は任意（よくあるご質問の記載）",
};

const faqs = [
  {
    q: "お酒婚の評判・口コミはどうですか？",
    a: "当サイトは利用者の口コミを独自に集めていません。2026年12月16日に公式サイトを確認したところ、利用者の感想文の掲載はなく、トップの「カップルになられた方」は年齢・職業・年収・交際成立までの期間のみの掲載でした。お酒婚単独の会員数も公表されていないため、無料会員として登録し、紹介されるお相手の人数と内容を確認してから有料プランに進むことをおすすめします。",
  },
  {
    q: "お酒婚の料金は総額いくらですか？",
    a: "公式サイトの料金（税込）は、1ヶ月プラン21,780円・3ヶ月プラン54,780円・6ヶ月プラン98,780円で、入会金・お見合い料・成婚料はかかりません。6ヶ月プランを2回契約して1年で成婚した場合の総額は197,560円です（当サイト算出）。お見合いを申し込むまでは無料で利用でき、お見合いの際のお茶代は男性が負担します。",
  },
  {
    q: "お酒婚に入会できるのはどのような人ですか？",
    a: `よくあるご質問では、入会資格を「${B.eligibility}」と案内しています。離婚の手続き中の方は入会できず、法的に離婚が成立してからの入会となります（${B.checked}確認）。`,
  },
  {
    q: "お酒が飲めないと入会できませんか？",
    a: "よくあるご質問の入会資格は「お酒が好きなこと」で、飲酒量や頻度の基準は記載されていません。当サイトが2026年12月27日に確認した公式ページ（トップ・サービス・成婚までの流れ・料金・会員登録・よくあるご質問・利用規約）には、自分は飲まないがお酒の場が好きな方や、お相手の飲酒に理解がある方を対象とする記載もありませんでした。入会資格に当てはまるか迷う場合は、登録の前にお問い合わせ窓口で確認することをおすすめします。なお利用規約第9条では、同じ会社が運営する姉妹サービスの会員を提案する場合があると定められているため、紹介されたお相手の飲み方（家飲み・外飲み、頻度など）はプロフィールやお見合いで確認する必要があります。",
  },
  {
    q: "お酒婚の解約方法を教えてください",
    a: "氏名・登録電話番号・登録メールアドレス・現在の会員プランを記載して、サポート窓口のメールアドレス（support@osakekon.jp）に連絡します。会費は自動更新のため、次回更新日の7日前までに連絡する必要があります。中途退会の場合は、契約残額からその20%（2万円以下）を差し引いて精算すると利用規約に定められています。",
  },
  {
    q: "無料会員のままでどこまで利用できますか？",
    a: "利用規約第5条では、無料会員は会員登録・マイページの開設・プロフィールシートの作成・担当仲人からのお相手の紹介まで利用できると定められています。お見合いと、それに付随するサポート（会場の手配と調整、お見合い後の連絡先交換と仮交際の開始手続き、仮交際中の支援、成婚退会の手続き）を受けるには、有料会員プランへの変更が必要です。よくあるご質問でも、お見合いを希望する相手が見つかるまでは無料で利用できると案内しています（2026年12月27日確認）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function OsakekonReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "お酒婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          お酒婚の評判・口コミ｜お酒好きの男女専門の婚活サービスの料金と注意点
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {RECHECKED}（料金・入会資格・利用規約・会社情報は{RECHECKED}に<a href={B.site} {...ext} className="underline">公式サイト</a>で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />お酒婚の特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんなサービスか</strong>：{B.target}を対象とする仲人型のオンライン婚活サービスです。運営はシュタインズ株式会社（東京都渋谷区）で、子持ち婚・R婚・田舎婚・ピュア婚などと同じ会社が運営しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：入会金・お見合い料・成婚料は0円で、<strong>月額21,780円（1ヶ月プラン）〜</strong>の月額制です。6ヶ月プラン98,780円を2回契約した場合の1年総額は<strong>197,560円</strong>です（{CHECKED}公式確認・当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>無料でできる範囲</strong>：利用規約第5条では、無料会員は会員登録・マイページの開設・プロフィールシートの作成・担当仲人からのお相手の紹介まで利用でき、お見合いとその後のサポート（会場の手配、連絡先の交換、仮交際中の支援、成婚退会の手続き）を受けるには有料プランへの変更が必要と定められています（{RECHECKED}確認）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>評判・口コミ</strong>：公式サイトに利用者の感想文の掲載はありません。当サイトは口コミを独自に集めていないため、評価の根拠には公式の記載だけを使っています（<a href="#reviews" className="underline text-[#A08447]">詳しく</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>注意点</strong>：お酒婚単独の会員数は公表されていません。独身証明書の提出は任意で、IBJなどの連盟加盟の記載もありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：お酒を一緒に楽しめることをお相手選びの前提にしたい方、初期費用をかけずに紹介の内容を確かめてから始めたい方に適しています。</span></li>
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
              <span className="text-[#2C2C2C]"><a href={B.site} {...ext} className="text-[#A08447] underline">お酒婚（osakekon.jp）</a></span>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お酒婚の対象と入会資格</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式トップでは、お酒婚を「お酒好き男女専門の婚活サービス」「お酒好き男女専門としたオンライン結婚相談所」と説明しています。説明文の内容（専属仲人によるオーダーメイドの紹介、完全オンライン型、担当アドバイザーが成婚までフォロー）は、同じ会社が運営する他の専門ブランドと共通です。</p>
            <p>よくあるご質問の入会資格は次のとおりです。</p>
            <blockquote className="border-l-4 border-[#E5DCCF] bg-[#FAFAF8] px-4 py-3 text-[#2C2C2C]/70">「{B.eligibility}」</blockquote>
            <p>入会資格の条件は「お酒が好きなこと」で、飲む量や頻度などの基準は公式サイトに記載がありません。男性には定職に就いていることが求められ、女性には就業の条件がありません。離婚の手続き中の方は入会できません（「法的に離婚手続きが完了後、ご入会ください」）。お見合いまでに提出が必須の書類は本人確認書類のみで、独身証明書・収入証明書・学歴証明書は任意です。</p>
            <p>公式トップの「どんな人がお酒婚に登録しているの？」では、男女比は約5:5、年齢は20代〜40代が中心、男女とも約6割が大学卒業以上と表示されています。ただし、集計した時点や、お酒婚単独の数字か姉妹ブランドを含む数字かは書かれていません。当サイトが{RECHECKED}に確認したところ、ぽちゃ婚・セレブ婚・ピュア婚の公式トップにも同じ表示がありました。このため、お酒婚の会員だけの内訳とは限らない目安としてご覧ください。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("osakekon", "")} {...ext} className="underline">公式トップ</a>・<a href={konUrl("osakekon", "question")} {...ext} className="underline">よくあるご質問</a>・<a href={konUrl("osakekon", "member")} {...ext} className="underline">会員登録について</a>（入会資格・必要書類は{CHECKED}確認、会員の内訳の表示は{RECHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12" id="flow">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">登録から成婚までの流れ</h2>
          <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">公式サイトの「成婚までの流れ」では、次の7つのステップを案内しています。お見合いを希望するまで（3まで）は無料会員のまま進められ、4以降は有料プランへの変更が必要です。</p>
          <ol className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4 list-decimal pl-5">
            <li><strong>Webで会員登録</strong>：Webから登録します。電話とサロンでの無料相談も実施していると案内されています。</li>
            <li><strong>プロフィールとお相手の条件を入力</strong>：マイページで入力します。写真は顔写真1枚・全身写真1枚を掲載でき、写真を掲載していない会員にはお相手を紹介しないと、よくあるご質問に書かれています。</li>
            <li><strong>お相手の提案</strong>：婚活アドバイザーが条件に合う会員を提案します。機械による自動マッチングは行っていません。利用規約第9条では、同時に提案するのは3名までで、提案から7日以内にお見合い希望の有無を答えないと提案が取り消される場合があると定められています。</li>
            <li><strong>お見合いの日程調整</strong>：双方が希望したら、マイページで調整します。申し込まれた側が候補日時を3つ挙げ、申し込んだ側がその中から選ぶ方式です。日程が確定した後のキャンセルは原則としてできません。</li>
            <li><strong>お見合い当日</strong>：ホテルのラウンジやカフェで会います。お茶代は男性の負担です。お見合いの場では連絡先を交換せず、お見合いの翌々日中に交際を希望するかどうかを回答します（利用規約第10条）。</li>
            <li><strong>交際スタート</strong>：双方が希望すると仮交際が始まります。仮交際の期間は最長180日で、複数の方と並行できますが、成婚退会に進むとほかの方との仮交際はすべて終了します。</li>
            <li><strong>ご成婚</strong>：プロポーズをして婚約したら成婚退会となります。成婚料はかかりません。</li>
          </ol>
          <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href={konUrl("osakekon", "success")} {...ext} className="underline">成婚までの流れ</a>・<a href={konUrl("osakekon", "service")} {...ext} className="underline">サービスについて</a>・<a href={konUrl("osakekon", "question")} {...ext} className="underline">よくあるご質問</a>・<a href={konUrl("osakekon", "userpolicy")} {...ext} className="underline">利用規約（第5条・第9条・第10条）</a>（{RECHECKED}確認）。</p>
        </section>

        <section className="mb-12" id="check-points">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お見合い・仮交際で確認しておきたいこと（飲む量・家計・健康・喫煙）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>お酒好きという共通点があっても、飲む頻度や量、お金のかけ方は人によって異なります。当サイトでは、次の点をお見合いや仮交際の段階で話し合っておくことをおすすめしています。</p>
            <ul className="space-y-2 list-disc pl-5">
              <li><strong>飲む頻度と1回の量</strong>：「よく飲む」「少し飲む」より、下の表の純アルコール量で伝えると、お互いの量を比べやすくなります。</li>
              <li><strong>家飲みと外飲みの割合・月の酒代</strong>：結婚後の家計の分担に関わるため、目安の金額を共有しておくと安心です。</li>
              <li><strong>健康面</strong>：健康診断で指摘されていることや、体調・服薬などで飲めない時期の過ごし方を確認しておくとよいでしょう。</li>
              <li><strong>喫煙の有無</strong>：当サイトが確認したお酒婚の公式ページには、喫煙に関する入会条件の記載がありません。希望がある場合は、お相手の条件として担当アドバイザーに伝えてください。</li>
            </ul>
            <p>厚生労働省の「健康に配慮した飲酒に関するガイドライン」（2024年2月公表）では、お酒に含まれる純アルコール量を「摂取量（ml）×アルコール濃度（度数/100）×0.8」で計算すると示しています。また、健康日本21（第三次）では、生活習慣病のリスクを高める量を1日あたりの純アルコール量で男性40g以上・女性20g以上とし、この量を飲む人を減らすことを目標にしています。ガイドラインは、これらの量は個々人の許容量を示すものではないと説明しています。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2]"><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">お酒の例（量・度数）</th><th className="px-4 py-3 text-left font-medium text-[#2C2C2C]">純アルコール量の目安</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50"><td className="px-4 py-3">ビール 500ml（5％）</td><td className="px-4 py-3">20g（ガイドラインの例）</td></tr>
                  <tr className="border-t border-gray-50"><td className="px-4 py-3">日本酒 1合180ml（15％）</td><td className="px-4 py-3">約21.6g</td></tr>
                  <tr className="border-t border-gray-50"><td className="px-4 py-3">ワイン グラス1杯120ml（12％）</td><td className="px-4 py-3">約11.5g</td></tr>
                  <tr className="border-t border-gray-50"><td className="px-4 py-3">ハイボール缶 350ml（7％）</td><td className="px-4 py-3">約19.6g</td></tr>
                  <tr className="border-t border-gray-50"><td className="px-4 py-3">焼酎 100ml（25％）</td><td className="px-4 py-3">20g</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/50 leading-relaxed">出典：<a href="https://www.mhlw.go.jp/stf/newpage_37908.html" {...ext} className="underline">厚生労働省「健康に配慮した飲酒に関するガイドライン」</a>（{RECHECKED}確認）。ビール以外の値は、ガイドラインの計算式に表の量と度数を当てはめて当サイトが算出した目安です。実際の度数は商品により異なります。</p>
          </div>
        </section>

        <SteinsKonCommon current="osakekon" />

        <section className="mb-12" id="reviews">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お酒婚の評判・口コミについて</h2>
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
              {["会員がお酒好きの方に限定されている（入会資格に記載）", "入会金・お見合い料・成婚料が0円の月額制", "お見合いを申し込むまでは無料で紹介を受けられる", "担当の婚活アドバイザーがお相手を提案する仲人型"].map((p) => (<li key={p} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-green-500 shrink-0">+</span>{p}</li>))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">注意点</h3>
            <ul className="space-y-2">
              {["お酒婚単独の会員数が公表されていない", "「お酒が好き」の基準（頻度・量など）は公式に記載がない", "独身証明書・収入証明書の提出は任意", "会費は自動更新で、解約は更新日の7日前までに連絡が必要"].map((c) => (<li key={c} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-red-400 shrink-0">-</span>{c}</li>))}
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

        <A8Banner ad="osakekon" />

        <section className="mb-12">
          <h2 className="text-lg font-light mb-4 tracking-widest">あわせて確認したいページ</h2>
          <ul className="space-y-2 text-sm">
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

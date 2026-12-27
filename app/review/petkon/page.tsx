import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import SteinsKonCommon from "@/components/SteinsKonCommon";
import { KON_BRANDS, KON_MONTHLY_STAT_1214, konUrl } from "@/data/steins-kon";

// 2026-12-14 新設（受け皿・A8提携：ペット婚）。子持ち婚・R婚・田舎婚・ピュア婚と同じ型。料金・規約・会社情報は姉妹ブランド共通のため
// components/SteinsKonCommon.tsx に置き、このページにはペット婚に固有の対象・入会資格を書く。事実はすべて公式サイトで 2026-12-14 に確認。
const B = KON_BRANDS.petkon;
const CHECKED = B.checked as string;
const ext = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

export const metadata = {
  title: "ペット婚の評判・口コミ・料金｜動物好き男女専門の婚活サービスを公式で確認【2026年12月】",
  description:
    "ペット婚（シュタインズ株式会社）の評判・口コミと料金を解説しています。月額21,780円〜・入会金と成婚料0円、料金ページの税抜表示の読み方、お見合いから仮交際（最長180日）までの決まり、入会資格、解約条件を2026年12月27日に公式サイトで確認しました。",
};

const overview = {
  サービス名: "ペット婚（ぺっとこん）",
  タイプ: "仲人型のオンライン婚活サービス（担当の婚活アドバイザーがお相手を提案）",
  対象: B.target,
  加盟連盟: "公式サイトに連盟加盟の記載なし（自社会員の中から紹介）",
  会員数: `ペット婚単独の会員数は非公表（トップの「活動会員数${KON_MONTHLY_STAT_1214.activeMembers.toLocaleString("ja-JP")}人」は姉妹ブランドの各サイトで同じ値）`,
  初期費用: "0円（入会金・登録料なし）",
  月会費: "1ヶ月21,780円／3ヶ月54,780円／6ヶ月98,780円（税込・自動更新）",
  お見合い料: "0円（お茶代は男性負担）",
  成婚料: "0円",
  必要書類: "本人確認書類は必須。独身証明書・収入証明書・学歴証明書は任意（よくあるご質問の記載）",
};

const faqs = [
  {
    q: "ペット婚の評判・口コミはどうですか？",
    a: "当サイトは利用者の口コミを独自に集めていません。2026年12月27日に公式サイトを確認したところ、利用者の感想文の掲載はなく、トップの「カップルになられた方」は年齢・職業・年収・交際成立までの期間のみの掲載でした。ペット婚単独の会員数も公表されていないため、無料会員として登録し、紹介されるお相手の人数と内容を確認してから有料プランに進むことをおすすめします。",
  },
  {
    q: "ペット婚の料金は総額いくらですか？",
    a: "公式サイトの料金（税込）は、1ヶ月プラン21,780円・3ヶ月プラン54,780円・6ヶ月プラン98,780円で、入会金・お見合い料・成婚料はかかりません。1年で成婚した場合の総額は、6ヶ月プランを2回契約すると197,560円、3ヶ月プランを4回契約すると219,120円、1ヶ月プランを12回更新すると261,360円です（いずれも当サイト算出）。お見合いを申し込むまでは無料で利用でき、お見合いの際のお茶代は男性が負担します。",
  },
  {
    q: "ペット婚に入会できるのはどのような人ですか？",
    a: `よくあるご質問では、入会資格を「${B.eligibility}」と案内しています。離婚の手続き中の方は入会できず、法的に離婚が成立してからの入会となります（${B.checked}確認）。`,
  },
  {
    q: "ペットを飼っていなくても入会できますか？",
    a: "よくあるご質問の入会資格は「動物が好きで、ペットとの生活を希望していること」です。公式トップでも「動物が大好きで将来飼われたい方」を対象に含めているため、現在飼っていなくても入会資格に当てはまります（2026年12月27日確認）。",
  },
  {
    q: "ペット婚の解約方法を教えてください",
    a: "氏名・登録電話番号・登録メールアドレス・現在の会員プランを記載して、サポート窓口のメールアドレス（support@petkon.jp）に連絡します。会費は自動更新のため、次回更新日の7日前までに連絡する必要があります。中途退会の場合は、契約残額からその20%（2万円以下）を差し引いて精算すると利用規約に定められています。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function PetkonReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "ペット婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          ペット婚の評判・口コミ｜動物好き・ペット好きの男女専門の婚活サービスの料金と注意点
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金・入会資格・利用規約・会社情報は{CHECKED}に<a href={B.site} {...ext} className="underline">公式サイト</a>で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />ペット婚の特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんなサービスか</strong>：{B.target}を対象とする仲人型のオンライン婚活サービスです。運営はシュタインズ株式会社（東京都渋谷区）で、子持ち婚・R婚・田舎婚・ピュア婚などと同じ会社が運営しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：入会金・お見合い料・成婚料は0円で、<strong>月額21,780円（1ヶ月プラン）〜</strong>の月額制です。6ヶ月プラン98,780円を2回契約した場合の1年総額は<strong>197,560円</strong>です（{CHECKED}公式確認・当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>評判・口コミ</strong>：公式サイトに利用者の感想文の掲載はありません。当サイトは口コミを独自に集めていないため、評価の根拠には公式の記載だけを使っています（<a href="#reviews" className="underline text-[#A08447]">詳しく</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>注意点</strong>：ペット婚単独の会員数は公表されていません。独身証明書の提出は任意で、IBJなどの連盟加盟の記載もありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：結婚後もペットと暮らすことを前提にお相手を探したい方、初期費用をかけずに紹介の内容を確かめてから始めたい方に適しています。</span></li>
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
              <span className="text-[#2C2C2C]"><a href={B.site} {...ext} className="text-[#A08447] underline">ペット婚（petkon.jp）</a></span>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ペット婚の対象と入会資格</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式トップでは、ペット婚を「動物が大好きな男女専門の婚活サービス」と説明し、「ペットを飼われている方や、動物が大好きで将来飼われたい方のみにご登録していただいております」と記載しています。結婚後にパートナーが愛犬・愛猫と暮らしてくれるか不安な方や、今はペット不可の住まいでも結婚後に動物を飼いたい方を対象に挙げています。</p>
            <p>よくあるご質問の入会資格は次のとおりです。</p>
            <blockquote className="border-l-4 border-[#E5DCCF] bg-[#FAFAF8] px-4 py-3 text-[#2C2C2C]/70">「{B.eligibility}」</blockquote>
            <p>入会資格の条件は「動物が好きで、ペットとの生活を希望していること」で、現在ペットを飼っているかどうかは問われていません。男性には定職に就いていることが求められ、女性には就業の条件がありません。離婚の手続き中の方は入会できません（「法的に離婚手続きが完了後、ご入会ください」）。お見合いまでに提出が必須の書類は本人確認書類のみで、独身証明書・収入証明書・学歴証明書は任意です。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("petkon", "")} {...ext} className="underline">公式トップ</a>・<a href={konUrl("petkon", "question")} {...ext} className="underline">よくあるご質問</a>・<a href={konUrl("petkon", "member")} {...ext} className="underline">会員登録について</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <SteinsKonCommon current="petkon" />

        <section className="mb-12" id="price-display">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ペット婚の料金ページの表示の読み方と、お見合いから仮交際までの決まり</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>料金ページの画像では、1ヶ月プランは「¥19,800／1ヶ月」、3ヶ月プランは「¥16,600／1ヶ月・¥9,600お得」、6ヶ月プランは「¥14,980／1ヶ月・¥29,000お得」と大きく表示されています。これらは税抜の月額で、実際の支払額は各画像の下に小さく書かれている税込の一括額（21,780円・54,780円・98,780円）です。「お得」の金額は、税抜の1ヶ月プラン19,800円を3回・6回続けた場合との差額と一致します。6ヶ月プランの税抜額は89,800円で、6で割ると約14,967円となるため、「¥14,980」は端数を切り上げた表示とみられます。税込で比べると、1ヶ月プランを6回続けた場合（130,680円）との差額は31,900円です（いずれも当サイト算出）。なお、6ヶ月プランの欄には、多くの会員が約5ヶ月で成婚退会に進んでいるとして、はじめての方に6ヶ月プランを勧める記載もあります。</p>
            <p>初期費用0円について、サービス案内ページでは「現在キャンペーン中で、登録料・入会金・初期活動費・成婚料が無料」と記載されています。よくあるご質問では期間の限定なく0円と案内されており、キャンペーンの終了時期は示されていません。申込時の画面でご確認ください。</p>
            <p>公式トップでは、初めてのお見合いから交際開始までの平均が3ヶ月であることに加え、「85%近くの方が6ヶ月以内に交際を開始」と記載されています。ただし、母数や対象期間は示されていません。ページの説明文（meta description）にある「交際成立率60%超」は、トップの本文では数値ではなく「業界最高水準」とのみ書かれています。</p>
            <p>紹介とお見合いの進め方は、よくあるご質問・サービス案内・利用規約で次のように定められています。</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>本人証明（身分証明書）を提出すると、担当の婚活アドバイザーからお相手の紹介が始まります。プロフィール写真は顔写真1枚・全身写真1枚を掲載でき、写真を掲載していない会員には紹介が行われません。</li>
              <li>お見合いの日程は、申し込まれた側が候補日時を3つ挙げ、申し込んだ側が選びます。会場はホテルラウンジやカフェなどから選びます。</li>
              <li>お見合いの場での連絡先交換は禁止されています。お見合い後に交際希望のアンケートに回答し、双方が希望した場合に担当者から連絡先が届きます。お見合い後の回答期限は翌々日中で、電子メールで連絡します（利用規約第10条）。</li>
              <li>交際成立後の仮交際期間は最長180日です。期限までに、仮交際の終了・延長・成婚退会のいずれかを担当の仲人に連絡します。仮交際は複数の方と並行できますが、成婚退会に進む場合はほかの仮交際はすべて終了となります（利用規約第10条）。</li>
              <li>成婚までの流れのページでは、Webでの会員登録のほかに、電話とサロンでの無料相談も実施していると記載されています（サロンの所在地は記載されていません）。</li>
            </ul>
            <p>公式トップの「ペット婚でカップルになられた方をご紹介」には、33歳の会社員の女性と36歳の医療関係者の男性、27歳のエンジニアの女性と28歳の会社員の男性、42歳の事務職の女性と49歳の研究員の男性の3組が、年収と交際成立までの期間（1組あたり2〜5ヶ月）とともに掲載されています。飼っているペットの有無や種類は記載されていません。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("petkon", "price")} {...ext} className="underline">料金について</a>・<a href={konUrl("petkon", "service")} {...ext} className="underline">サービスについて</a>・<a href={konUrl("petkon", "success")} {...ext} className="underline">成婚までの流れ</a>・<a href={konUrl("petkon", "question")} {...ext} className="underline">よくあるご質問</a>・<a href={konUrl("petkon", "userpolicy")} {...ext} className="underline">利用規約（最終更新日 2025年6月16日）</a>・<a href={konUrl("petkon", "")} {...ext} className="underline">公式トップ</a>（2026年12月27日確認）。計算は当サイトによるものです。</p>
          </div>
        </section>

        <section className="mb-12" id="reviews">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ペット婚の評判・口コミについて</h2>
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
              {["会員が動物好き・ペットとの生活を希望する方に限定されている", "入会金・お見合い料・成婚料が0円の月額制", "お見合いを申し込むまでは無料で紹介を受けられる", "担当の婚活アドバイザーがお相手を提案する仲人型"].map((p) => (<li key={p} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-green-500 shrink-0">+</span>{p}</li>))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">注意点</h3>
            <ul className="space-y-2">
              {["ペット婚単独の会員数が公表されていない", "飼いたい動物の種類（犬・猫など）で絞れるかは公式に記載がない", "独身証明書・収入証明書の提出は任意", "会費は自動更新で、解約は更新日の7日前までに連絡が必要"].map((c) => (<li key={c} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-red-400 shrink-0">-</span>{c}</li>))}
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

        <A8Banner ad="petkon" />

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

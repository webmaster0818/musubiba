import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import SteinsKonCommon from "@/components/SteinsKonCommon";
import { KON_BRANDS, KON_CHECKED, konUrl } from "@/data/steins-kon";

// 2026-12-03 新設（受け皿・A8提携：子持ち婚）。料金・規約・会社情報は4ブランド共通のため components/SteinsKonCommon.tsx に置き、
// このページには子持ち婚に固有の対象・入会資格・口コミの調査結果・ひとり親向けプランとの比較を書く。
const B = KON_BRANDS.komochikon;
const CHECKED = B.checked as string; // 公式の再照合日（口コミの調査日は KON_CHECKED のまま）
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const extNofollow = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

export const metadata = {
  title: "子持ち婚の評判・口コミ・料金｜子連れ・シングル専門の婚活サービスを公式で確認【2027年1月】",
  description:
    "子持ち婚（シュタインズ株式会社）の評判・口コミと料金を解説しています。月額21,780円〜・入会金と成婚料0円、入会資格、解約条件、お見合いのキャンセル条件、会員数表示の注意点を2027年1月1日に公式サイトで確認しました。",
};

const overview = {
  サービス名: "子持ち婚（こもちこん）",
  タイプ: "仲人型のオンライン婚活サービス（担当の婚活アドバイザーがお相手を提案）",
  対象: B.target,
  加盟連盟: "公式サイトに連盟加盟の記載なし（自社会員の中から紹介）",
  会員数: "子持ち婚単独の会員数は非公表（トップの「活動会員数118,854人」はR婚・田舎婚・ピュア婚のトップにも同じ値で表示）",
  初期費用: "0円（入会金・登録料なし）",
  月会費: "1ヶ月21,780円／3ヶ月54,780円／6ヶ月98,780円（税込・自動更新）",
  お見合い料: "0円（お茶代は男性負担）",
  成婚料: "0円",
  必要書類: "本人確認書類は必須。独身証明書・収入証明書・学歴証明書は任意（よくあるご質問の記載）",
};

const faqs = [
  {
    q: "子持ち婚の評判・口コミはどうですか？",
    a: `当サイトが${KON_CHECKED}に確認した範囲では、利用者本人が投稿したことを確認できる口コミ（投稿元のURLや投稿日がわかるもの）は見つかりませんでした。口コミを掲載している比較記事はありますが、投稿元の記載はありません。比較記事で多く挙げられている点は「子どもがいることを前提に話せる」という利点と、「大手の結婚相談所より会員が少ない」という懸念です。会員数は子持ち婚単独では公表されていないため、無料会員として登録し、紹介されるお相手の人数を確認してから有料プランに進むことをおすすめします。`,
  },
  {
    q: "子持ち婚の料金は総額いくらですか？",
    a: "公式サイトの料金（税込）は、1ヶ月プラン21,780円・3ヶ月プラン54,780円・6ヶ月プラン98,780円で、入会金・お見合い料・成婚料はかかりません。6ヶ月プランを2回契約して1年で成婚した場合の総額は197,560円です（当サイト算出）。お見合いを申し込むまでは無料で利用でき、お見合いの際のお茶代は男性が負担します。",
  },
  {
    q: "子持ち婚に入会できるのはどのような人ですか？",
    a: `よくあるご質問では、入会資格を「${B.eligibility}」と案内しています。離婚の手続き中の方は入会できず、法的に離婚が成立してからの入会となります（${CHECKED}確認）。`,
  },
  {
    q: "子持ち婚のお相手も全員子どもがいますか？",
    a: "公式トップでは「子持ち婚では、子持ち・子連れの男女のみにご登録していただいております」と記載しています。一方で、同じトップページでは「子育てが落ち着いて第二の人生を歩みたい方」も対象として挙げており、お子さんと同居しているかどうかは会員によって異なると考えられます。お相手の家族構成は、紹介時のプロフィールでご確認ください。",
  },
  {
    q: "子持ち婚の解約方法を教えてください",
    a: "氏名・登録電話番号・登録メールアドレス・現在の会員プランを記載して、サポート窓口のメールアドレス（support@komochikon.jp）に連絡します。会費は自動更新のため、次回更新日の7日前までに連絡する必要があります。中途退会の場合は、契約残額からその20%（2万円以下）を差し引いて精算すると利用規約に定められています。",
  },
  {
    q: "子どもの都合でお見合いの日程を変更できますか？",
    a: `利用規約第10条では、日程が確定したお見合いは原則として変更・キャンセルができないと定めています。やむを得ない事情がある場合は、お見合い予定日の7日前の24時までに連絡が必要です。合理的な理由のないキャンセルには1件5,500円（税込）の手数料がかかります。会員側の事情で当日にお見合いができなかった場合は、理由にかかわらずキャンセルとみなされます。お子さんの急病が「合理的な理由」に当たるかどうかの基準は規約に記載がないため、事前にサポート窓口へご確認ください（${CHECKED}確認）。`,
  },
  {
    q: "子持ち婚は自宅からオンラインでお見合いできますか？",
    a: `公式サイトでは、自宅から参加できるオンラインお見合いを案内しています。マイページからお見合い希望を送り、お見合いの成立後に届く担当者の連絡に、オンラインを希望する旨を返信する流れです（${CHECKED}確認）。`,
  },
  {
    q: "子持ち婚は独身証明書の提出が必要ですか？",
    a: "よくあるご質問では、身分証明書はお見合い開催日までに必須、年収証明書・学歴証明書・独身証明書は任意と案内しています。IBJなどの連盟に加盟する結婚相談所では独身証明書の提出を必須としているところが多いため、身元確認を重視する方はこの違いを踏まえてご検討ください。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function KomochikonReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "子持ち婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          子持ち婚の評判・口コミ｜子連れ・シングルマザー・シングルファザー専門の婚活サービスの料金と注意点
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（料金・入会資格・利用規約・会社情報は{CHECKED}に<a href={B.site} {...ext} className="underline">公式サイト</a>で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />子持ち婚の特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんなサービスか</strong>：子持ち・子連れの男女を対象とする仲人型のオンライン婚活サービスです。運営はシュタインズ株式会社（東京都渋谷区）で、R婚・田舎婚・ピュア婚と同じ会社が運営しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：入会金・お見合い料・成婚料は0円で、<strong>月額21,780円（1ヶ月プラン）〜</strong>の月額制です。6ヶ月プラン98,780円を2回契約した場合の1年総額は<strong>197,560円</strong>です（{CHECKED}公式確認・当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>評判・口コミ</strong>：投稿元を確認できる利用者の口コミは見つかりませんでした。比較記事では「子どもがいる前提で話せる」点と「会員が少ない」点が多く挙げられています（<a href="#reviews" className="underline text-[#A08447]">調査結果</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>注意点</strong>：子持ち婚単独の会員数は公表されていません。独身証明書の提出は任意で、IBJなどの連盟加盟の記載もありません。日程が確定したお見合いは原則として変更・キャンセルができないため、お子さんの予定を確認してから日時を決める必要があります（<a href="#omiai" className="underline text-[#A08447]">お見合いの条件</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：子どもがいることを最初から理解しているお相手を探したい方、初期費用をかけずに紹介の内容を確かめてから始めたい方に適しています。</span></li>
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
              <span className="text-[#2C2C2C]"><a href={B.site} {...ext} className="text-[#A08447] underline">子持ち婚（komochikon.jp）</a></span>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">子持ち婚の対象と入会資格</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式トップでは、子持ち婚を「子持ち男女専門の婚活サービス」と説明し、離婚歴のある方、シングルマザー・シングルファザーの方、一人で子育てをしている方、子育てが落ち着いて第二の人生を歩みたい方を対象に挙げています。</p>
            <p>よくあるご質問の入会資格は次のとおりです。</p>
            <blockquote className="border-l-4 border-[#E5DCCF] bg-[#FAFAF8] px-4 py-3 text-[#2C2C2C]/70">「{B.eligibility}」</blockquote>
            <p>男性には定職に就いていることが求められ、女性には就業の条件がありません。また、離婚の手続き中の方は入会できません（「法的に離婚手続きが完了後、ご入会ください」）。お見合いまでに提出が必須の書類は本人確認書類のみで、独身証明書・収入証明書・学歴証明書は任意です。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("komochikon", "")} {...ext} className="underline">公式トップ</a>・<a href={konUrl("komochikon", "question")} {...ext} className="underline">よくあるご質問</a>・<a href={konUrl("komochikon", "member")} {...ext} className="underline">会員登録について</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12" id="members">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">子持ち婚の会員層とお相手の紹介の仕組み（公式の記載）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式トップの「どんな人が子持ち婚に登録しているの？」では、会員層を次のように案内しています。いずれも運営会社による表示で、集計の時点や対象人数の記載はありません。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">項目</th><th className="px-4 py-3">公式トップの記載</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">男女比</td><td className="px-4 py-3">約5:5（男性と女性がほぼ均等）</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">年齢層</td><td className="px-4 py-3">20代〜40代が中心で、全世代の方が活動</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">学歴</td><td className="px-4 py-3">男女とも約6割が大学卒業以上</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">交際開始までの期間</td><td className="px-4 py-3">初めてのお見合いから交際開始までの平均活動期間は3ヶ月で、85%近くが6ヶ月以内に交際を開始</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">カップルの掲載例</td><td className="px-4 py-3">3組（女性28〜35歳・男性30〜34歳、交際成立まで3〜6ヶ月）。年齢・職業・年収帯・期間のみの掲載で、感想文はありません</td></tr>
                </tbody>
              </table>
            </div>
            <p>お相手の紹介については、利用規約第9条で次のように定められています。</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>お見合いの重複を避けるため、同時に提案されるお相手は<strong>3名まで</strong>です。提案中のお相手に回答した後に、新しいお相手が提案されます。</li>
              <li>提案から<strong>7日以内</strong>にお見合い希望の有無を回答しない場合、提案が取り消されることがあります。</li>
              <li>お見合いの申込みを受け取ってから返事をするまでの期間は最長30日で、過ぎると自動的にお見送りになります。</li>
              <li>毎月の提案人数やお相手との相性、お見合い・交際・成婚などの成果は保証されません。</li>
            </ul>
            <p>子育てをしながら活動する場合は、提案への回答期限（7日）に間に合うよう、通知を確認する時間をあらかじめ決めておくと進めやすくなります。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("komochikon", "")} {...ext} className="underline">子持ち婚 公式トップ</a>・<a href={konUrl("komochikon", "userpolicy")} {...ext} className="underline">利用規約 第9条</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12" id="omiai">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">お見合いの日程変更・キャンセルの条件と交際までの流れ</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>子育て中の方が申し込む前に確認しておきたい条件を、公式サイトと利用規約から整理しました。特に、<strong>日程が確定したお見合いは、原則として変更もキャンセルもできません</strong>。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3 min-w-[7rem]">場面</th><th className="px-4 py-3">公式サイト・利用規約の記載</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">紹介を受ける前</td><td className="px-4 py-3">プロフィール写真（顔写真1枚・全身写真1枚）を掲載していない会員には、お相手が紹介されません</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">日程の調整</td><td className="px-4 py-3">お見合い希望を受けた側が候補日時を3つ挙げ、希望を送った側がその中から選びます。調整はマイページで行います</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">会場</td><td className="px-4 py-3">婚活アドバイザーが選んだホテルラウンジやカフェなど。自宅から参加できるオンラインお見合いもあり、お見合いの成立後に届く担当者の連絡に、希望する旨を返信します</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">変更・キャンセル</td><td className="px-4 py-3">やむを得ない事情がある場合は、お見合い予定日の7日前の24時までに連絡が必要です。合理的な理由のないキャンセルは1件5,500円（税込）で、当日の遅刻や連絡がつかないことなど、会員側の事情でお見合いができなかった場合は、理由にかかわらずキャンセルしたものとみなされます</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">お見合いの後</td><td className="px-4 py-3">交際を希望するかどうかを、翌々日中に電子メールで回答します。当日に連絡先を交換することは認められていません</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">仮交際</td><td className="px-4 py-3">最長180日間です。複数の方との仮交際やお見合いを並行できます。期間内に、終了・延長・成婚退会のいずれかを担当者に連絡します</td></tr>
                </tbody>
              </table>
            </div>
            <p>お子さんの急な発熱などで当日に参加できなくなった場合も、規約の文面ではキャンセルとみなされます。ただし、それが手数料のかからない「合理的な理由」に当たるかどうかの基準は書かれていません。有料会員プランに進む前に、サポート窓口へご確認ください。外出の時間を取りにくい場合は、オンラインお見合いを希望する方法もあります。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("komochikon", "userpolicy")} {...ext} className="underline">利用規約 第10条</a>・<a href={konUrl("komochikon", "service")} {...ext} className="underline">サービスについて</a>・<a href={konUrl("komochikon", "question")} {...ext} className="underline">よくあるご質問</a>・<a href="https://komochikon.jp/web_meetings" {...ext} className="underline">オンラインお見合い</a>（{CHECKED}確認）。</p>
          </div>
        </section>

        <SteinsKonCommon current="komochikon" />

        <section className="mb-12" id="reviews">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">子持ち婚の評判・口コミの調査結果</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトは利用者の口コミを独自に集めていないため、{KON_CHECKED}に「子持ち婚 口コミ」「子持ち婚 評判」で検索して上位に表示された記事と公式サイトを確認しました。結果は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">確認した情報源</th><th className="px-4 py-3">内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">公式サイト</td><td className="px-4 py-3">利用者の感想文の掲載はありません。トップの「カップルになられた方」は、年齢・職業・年収・交際成立までの期間のみの掲載です。</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70"><a href="https://kachigumilady.com/komochikon-kuchikomi" {...extNofollow} className="underline">勝組婚！（2025年3月19日公開・2026年1月4日更新・PR表記あり）</a></td><td className="px-4 py-3">口コミ4件（良い2件・悪い2件）を掲載。良い口コミは「最初から理解のある方と出会える」「仲人が間に入るので安心」、悪い口コミは「大手より登録者が少なく地域によっては出会いが限られる」「担当者によって対応に差がある」という内容です。各口コミの投稿元・投稿日の記載はありません。</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70"><a href="https://www.vertu.co.jp/archives/20475" {...extNofollow} className="underline">vertu（PR表記あり）</a></td><td className="px-4 py-3">X（旧Twitter）・Instagram・Facebook・Googleの口コミ・公式サイトを調べた結果、良い口コミ・悪い口コミとも見つからなかったと記載しています。</td></tr>
                </tbody>
              </table>
            </div>
            <p>投稿元を確認できる口コミが見つからなかったため、当サイトでは口コミの本文を評価の根拠としては扱っていません。比較記事に共通する論点は、<strong>子どもがいる前提で話せること</strong>（公式の対象設定と一致）と、<strong>会員の少なさ</strong>（子持ち婚単独の会員数が非公表であることと一致）の2点です。</p>
            <p>なお、比較記事の中には月あたりの料金を19,800円・16,600円・14,980円と記載しているものがあります。公式の税込支払額（21,780円・54,780円・98,780円）を月数で割ると21,780円・18,260円・約16,463円となるため、比較記事の金額は税抜の値とみられます。料金は公式サイトの税込表記でご確認ください。</p>
            <p className="text-xs text-[#2C2C2C]/50">※みん評などの口コミサイトは今回確認できていません。口コミが見つかった場合は、投稿元と取得日を付けて追記します。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ひとり親向けプランのある結婚相談所との違い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>子持ち婚は「会員全員が子持ち・子連れ」であることが特徴です。一般の結婚相談所にも、ひとり親向けのプランを設けているところがあります。こちらは子どものいない会員も含む会員の中からお相手を探す形になります。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">サービス</th><th className="px-4 py-3">料金</th><th className="px-4 py-3">お相手の範囲</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#A08447]">子持ち婚</td><td className="px-4 py-3">初期費用0円・月額21,780円〜・成婚料0円</td><td className="px-4 py-3">子持ち・子連れの会員（自社会員）</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70"><Link href="/review/marriage-pro/" className="underline">マリッジプロ</Link>（ひとり親限定プラン）</td><td className="px-4 py-3">入会金30,000円・登録料/月会費無料・お見合い料3,000円・成婚料200,000円</td><td className="px-4 py-3">IBJの会員（子どものいない会員を含む）。18歳以下の子と同居するひとり親が対象</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/50">※マリッジプロの料金は当サイトのレビューに掲載している公式確認値（2026年11月21日確認・税込）です。そのほかのひとり親向けプランは<Link href="/knowledge/single-mother/" className="underline">シングルマザーの婚活・再婚</Link>のページに掲載しています。</p>
            <p>再婚に関わる手当や養育費の扱いは、<Link href="/knowledge/single-mother/" className="text-[#A08447] underline">シングルマザーの婚活・再婚</Link>・<Link href="/knowledge/single-father/" className="text-[#A08447] underline">シングルファザーの再婚</Link>・<Link href="/knowledge/saikon/" className="text-[#A08447] underline">離婚後の再婚</Link>のページで公的な資料をもとに解説しています。</p>
          </div>
        </section>

        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-green-50/50 rounded-xl p-6">
            <h3 className="font-medium text-green-800 mb-4 tracking-wider">メリット</h3>
            <ul className="space-y-2">
              {["会員が子持ち・子連れの方に限定されている", "入会金・お見合い料・成婚料が0円の月額制", "お見合いを申し込むまでは無料で紹介を受けられる", "担当の婚活アドバイザーがお相手を提案する仲人型"].map((p) => (<li key={p} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-green-500 shrink-0">+</span>{p}</li>))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">注意点</h3>
            <ul className="space-y-2">
              {["子持ち婚単独の会員数が公表されていない", "成婚率62.1%は「2019年度7月時点」の数値で、算出方法の記載がない", "独身証明書・収入証明書の提出は任意", "会費は自動更新で、解約は更新日の7日前までに連絡が必要", "日程が確定したお見合いは、原則として変更・キャンセルができない"].map((c) => (<li key={c} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-red-400 shrink-0">-</span>{c}</li>))}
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

        <A8Banner ad="komochikon" />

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

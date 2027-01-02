import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import SteinsKonCommon from "@/components/SteinsKonCommon";
import { KON_BRANDS, KON_CHECKED, konUrl } from "@/data/steins-kon";

// 2026-12-03 新設（受け皿・A8提携：R婚）。料金・規約・会社情報は4ブランド共通のため components/SteinsKonCommon.tsx に置き、
// このページにはR婚に固有の対象（中高年）・年齢条件の表記・口コミの調査結果・40代以降の婚活ページへの導線を書く。
// 「35歳以上」は比較記事とページの meta keywords にだけあり、公式の表示文・入会資格には年齢の記載がない（2026-12-03 確認）ため、条件としては書かない。
const B = KON_BRANDS.rkon;
const OFFICIAL_CHECKED = "2027年1月3日"; // 公式サイトの再照合日。KON_CHECKED は比較記事を調べた日
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const extNofollow = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

export const metadata = {
  title: "R婚の評判・口コミ・料金｜中高年専門の婚活サービスの年齢条件と注意点を公式で確認【2027年1月】",
  description:
    "R婚（シュタインズ株式会社）の評判・口コミと料金を解説しています。月額21,780円〜・入会金と成婚料0円、「35歳以上」の表記の有無、入会資格、離婚手続き中の扱いと解約条件を2027年1月3日に公式サイトで確認しました。",
};

const overview = {
  サービス名: "R婚（あーるこん）",
  タイプ: "仲人型のオンライン婚活サービス（担当の婚活アドバイザーがお相手を提案）",
  対象: "中高年の男女（公式トップの記載。具体的な年齢の記載なし）",
  加盟連盟: "公式サイトに連盟加盟の記載なし（自社会員の中から紹介）",
  会員数: "R婚単独の会員数は非公表（トップの「活動会員数118,867人」は姉妹ブランド4サイトで同じ値。2027年1月3日確認時点）",
  初期費用: "0円（入会金・登録料なし）",
  月会費: "1ヶ月21,780円／3ヶ月54,780円／6ヶ月98,780円（税込・自動更新）",
  お見合い料: "0円（お茶代は男性負担）",
  成婚料: "0円",
  必要書類: "本人確認書類は必須。独身証明書・収入証明書・学歴証明書は任意（よくあるご質問の記載）",
};

const faqs = [
  {
    q: "R婚の評判・口コミはどうですか？",
    a: `当サイトが${KON_CHECKED}に確認した範囲では、投稿元のURLや投稿日がわかる利用者の口コミは見つかりませんでした。口コミを掲載している比較記事はありますが、「独自調査より」との記載のみで、個々の口コミの投稿元は示されていません。比較記事では、同じ境遇・年代の方と出会えるという点と、年齢層が高い・自分から検索できないという点が挙げられています。`,
  },
  {
    q: "R婚は何歳から利用できますか？「35歳以上」という条件はありますか？",
    a: `比較記事ではR婚を「35歳以上の男女専門」と紹介しているものがありますが、${OFFICIAL_CHECKED}に当サイトが確認した公式サイトの表示文（トップ・サービス・入会資格・よくあるご質問）には、具体的な年齢の記載はありませんでした。公式トップの記載は「中高年の男女のみにご登録していただいております」で、よくあるご質問の入会資格にも年齢の条件はありません。年齢の条件は無料登録の際にご確認ください。`,
  },
  {
    q: "R婚の料金は総額いくらですか？",
    a: "公式サイトの料金（税込）は、1ヶ月プラン21,780円・3ヶ月プラン54,780円・6ヶ月プラン98,780円で、入会金・お見合い料・成婚料はかかりません。6ヶ月プランを2回契約して1年で成婚した場合の総額は197,560円です（当サイト算出）。お見合いを申し込むまでは無料で利用できます。",
  },
  {
    q: "R婚の「R」は再婚の意味ですか？",
    a: "公式サイトには「R」の意味の説明はありません。R婚の対象は「中高年の男女」とされており、離婚歴のある方やシングルマザー・シングルファザーの方に加え、仕事が忙しく婚期を逃した方、年上の方との結婚を希望する方も対象に挙げられています。再婚の方に限定したサービスではありません。",
  },
  {
    q: "R婚の解約方法を教えてください",
    a: "氏名・登録電話番号・登録メールアドレス・現在の会員プランを記載して、サポート窓口のメールアドレス（support@rkon.jp）に連絡します。会費は自動更新のため、次回更新日の7日前までに連絡する必要があります。公式の例では、1月1日に1ヶ月プランへ入会した場合、次回更新日は2月1日、解約の申請締切日は1月24日です。中途退会の場合は、契約残額からその20%（2万円以下）を差し引いて精算すると利用規約に定められています。",
  },
  {
    q: "R婚は50代・60代でも利用できますか？",
    a: "公式サイトの入会資格に年齢の上限の記載はなく、公式トップでは「全世代の方がご活動されています」と案内しています。ただし、年代別の会員数は公表されておらず、掲載されているカップル3組は女性35〜41歳・男性42〜46歳です（2027年1月3日確認）。利用規約第4条には「当社の定める収入や年齢その他の条件を満たしていること」とあるため、無料登録の際に条件をご確認ください。",
  },
  {
    q: "離婚の手続き中でもR婚に入会できますか？",
    a: "入会できません。よくあるご質問では「独身者限定」のサービスとし、法的に離婚の手続きが完了した後に入会するよう案内しています。利用規約第4条では、婚約中・同棲中など事実上の婚姻関係がある方も対象外とされています（2027年1月3日確認）。",
  },
  {
    q: "初婚でもR婚を利用できますか？",
    a: "利用できると考えられます。よくあるご質問の入会資格に、離婚歴の有無に関する条件はありません。公式トップでは、離婚歴のある方のほかに、仕事が忙しくて婚期を逃してしまった方も対象に挙げています（2027年1月3日確認）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function RkonReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "R婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          R婚の評判・口コミ｜中高年専門の婚活サービスの料金・年齢条件・注意点
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2027年1月3日（料金・入会資格・利用規約・会社情報は2027年1月3日に<a href={B.site} {...ext} className="underline">公式サイト</a>で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />R婚の特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんなサービスか</strong>：中高年の男女を対象とする仲人型のオンライン婚活サービスです。運営はシュタインズ株式会社（東京都渋谷区）で、子持ち婚・田舎婚・ピュア婚と同じ会社が運営しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>年齢条件</strong>：比較記事で見られる「35歳以上」は、公式サイトの表示文・入会資格には記載がありませんでした（{OFFICIAL_CHECKED}確認）。公式の記載は「中高年の男女」です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：入会金・お見合い料・成婚料は0円で、<strong>月額21,780円（1ヶ月プラン）〜</strong>の月額制です。6ヶ月プラン98,780円を2回契約した場合の1年総額は<strong>197,560円</strong>です（当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>評判・口コミ</strong>：投稿元を確認できる利用者の口コミは見つかりませんでした。比較記事では「同じ年代・境遇の方と出会える」点と「年齢層が高い」「自分から検索できない」点が挙げられています（<a href="#reviews" className="underline text-[#A08447]">調査結果</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：40代以降で同年代のお相手を探したい方、初期費用をかけずに紹介の内容を確かめてから始めたい方に適しています。年下のお相手を中心に探したい方には向きにくい可能性があります。</span></li>
          </ul>
          <p className="text-xs text-[#2C2C2C]/50 mt-4 leading-relaxed">※本ページの料金・条件は公式サイトの記載にもとづきます（{OFFICIAL_CHECKED}確認）。ご利用前に、公式サイトにて最新の料金・契約条件をご確認ください。</p>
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
              <span className="text-[#2C2C2C]"><a href={B.site} {...ext} className="text-[#A08447] underline">R婚（rkon.jp）</a></span>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">R婚の対象と年齢条件の表記</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式トップでは「R婚では中高年の男女のみにご登録していただいております」と記載し、仕事が忙しくて婚期を逃してしまった方、離婚歴のある方、シングルマザー・シングルファザーの方、子育てが落ち着いて第二の人生を歩みたい方、年齢が上の方との結婚を希望している方を対象に挙げています。</p>
            <p>よくあるご質問の入会資格は次のとおりで、年齢の条件は記載されていません。</p>
            <blockquote className="border-l-4 border-[#E5DCCF] bg-[#FAFAF8] px-4 py-3 text-[#2C2C2C]/70">「{B.eligibility}」</blockquote>
            <p>当サイトが{OFFICIAL_CHECKED}に公式サイトの表示文を確認したところ、「35歳以上」という表記は見当たらず、ページの検索用キーワード（meta keywords）にのみ含まれていました。また、公式トップの見出しには「恋愛経験が少ない男女専門の婚活サービスです」という文言もあり、対象の説明が統一されていません。年齢の条件や対象となる会員の年代は、無料登録の際に確認されることをおすすめします。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("rkon", "")} {...ext} className="underline">公式トップ</a>・<a href={konUrl("rkon", "question")} {...ext} className="underline">よくあるご質問</a>・<a href={konUrl("rkon", "member")} {...ext} className="underline">入会条件・資格</a>（{OFFICIAL_CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12" id="members">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">R婚の会員層と、カップルになった方の年齢（公式トップの記載）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>R婚の対象は「中高年の男女」ですが、公式トップの会員紹介では、年齢層を「20代〜40代の方々を中心に全世代の方がご活動されています」と案内しています。男女比は約5:5、学歴は男女とも約6割が大学卒業以上という記載です。年代別の人数は公表されていません。</p>
            <p>一方、「カップルになられた方」として掲載されている3組は、女性が35〜41歳、男性が42〜46歳で、いずれも男性が5〜7歳年上です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">カップル</th><th className="px-4 py-3">女性</th><th className="px-4 py-3">男性</th><th className="px-4 py-3">交際成立まで（女性／男性）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">1組目</td><td className="px-4 py-3">39歳・会社員</td><td className="px-4 py-3">44歳・会社員</td><td className="px-4 py-3">5ヶ月／3ヶ月</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">2組目</td><td className="px-4 py-3">41歳・会社員</td><td className="px-4 py-3">46歳・公務員</td><td className="px-4 py-3">2ヶ月／3ヶ月</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">3組目</td><td className="px-4 py-3">35歳・会社員</td><td className="px-4 py-3">42歳・自営業</td><td className="px-4 py-3">4ヶ月／6ヶ月</td></tr>
                </tbody>
              </table>
            </div>
            <p>掲載例は3組のみで、選ばれた基準や時期の記載はなく、<strong>50代以上の方の掲載例はありません</strong>。50代・60代で活動を検討している方は、無料会員のうちに、ご自身の年代の会員がどの程度いるか、条件に合うお相手を実際に提案してもらえるかを確認されることをおすすめします。お見合いを申し込むまでは費用がかかりません。</p>
            <p>費用の目安として、掲載例の「交際成立まで」の期間（2〜6ヶ月）を料金プランに当てはめると、3ヶ月以内であれば3ヶ月プラン1回の54,780円、4〜6ヶ月を1つのプランでまかなう場合は6ヶ月プラン1回の98,780円です（当サイト算出・税込）。6ヶ月間を1ヶ月プランの更新で続けた場合は130,680円、3ヶ月プラン2回の場合は109,560円となります。交際が始まった後も成婚まで会員を続ける場合は、その期間の会費が加わります。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("rkon", "")} {...ext} className="underline">公式トップ</a>・<a href={konUrl("rkon", "question")} {...ext} className="underline">よくあるご質問</a>（2027年1月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12" id="saikon-check">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">離婚歴のある方・再婚を希望する方が入会前に確認したい条件</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式トップでは、離婚歴のある方やシングルマザー・シングルファザーの方も対象に挙げています。一方、入会の条件と提出書類は、よくあるご質問・入会条件のページ・利用規約に分かれて記載されています。再婚を希望する方に関わる項目を整理しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">確認したいこと</th><th className="px-4 py-3">公式サイト・利用規約の記載</th><th className="px-4 py-3">当サイトの見解</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">離婚の手続き中</td><td className="px-4 py-3">入会できません。「法的に離婚手続きが完了後、ご入会ください」と案内されています</td><td className="px-4 py-3">離婚届の受理後に登録を始めることになります</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">独身の範囲</td><td className="px-4 py-3">婚約中・同棲中など、事実上の婚姻関係がある方も対象外です（利用規約第4条）</td><td className="px-4 py-3">戸籍上は独身でも、内縁関係にある場合は入会できません</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">独身証明書</td><td className="px-4 py-3">任意です。提出する場合は、発行から3か月以内のものが必要です</td><td className="px-4 py-3">お相手が提出しているとは限らないため、提出の有無を担当の婚活アドバイザーに確認すると安心です</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">年齢・収入</td><td className="px-4 py-3">「当社の定める収入や年齢その他の条件を満たしていること」が条件です（利用規約第4条）。具体的な基準の記載はありません</td><td className="px-4 py-3">入会を断る場合も、運営会社は理由を開示する義務を負わないと定められています。料金を支払う前に、無料会員の段階で確認することをおすすめします</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">成婚の定義</td><td className="px-4 py-3">プロポーズをし、婚約した時点で「ご成婚退会」となります。成婚料はかかりません</td><td className="px-4 py-3">入籍や同居の時期は、ご家族やお子さまの事情に合わせて、退会後に決めることになります</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("rkon", "question")} {...ext} className="underline">よくあるご質問</a>・<a href={konUrl("rkon", "member")} {...ext} className="underline">入会条件・資格</a>・<a href={konUrl("rkon", "success")} {...ext} className="underline">成婚までの流れ</a>・<a href={konUrl("rkon", "userpolicy")} {...ext} className="underline">利用規約 第4条</a>（{OFFICIAL_CHECKED}確認）。</p>
          </div>
        </section>

        <SteinsKonCommon current="rkon" />

        <section className="mb-12" id="reviews">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">R婚の評判・口コミの調査結果</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトは利用者の口コミを独自に集めていないため、{KON_CHECKED}に「R婚 口コミ」「R婚 評判」で検索して上位に表示された記事と公式サイトを確認しました。結果は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">確認した情報源</th><th className="px-4 py-3">内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">公式サイト</td><td className="px-4 py-3">利用者の感想文の掲載はありません。トップの「カップルになられた方」は、年齢・職業・年収・交際成立までの期間のみの掲載です。</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70"><a href="https://kachigumilady.com/rkon-hyouban" {...extNofollow} className="underline">勝組婚！（2025年2月27日公開・2026年1月4日更新・PR表記あり）</a></td><td className="px-4 py-3">口コミ5件（良い3件・悪い2件）を「勝組婚調査より」として掲載。良い口コミは「同じ境遇の方と出会えた」「趣味の合う方と出会えた」など、悪い口コミは「年齢が上の方が多い」「自分から積極的に探せない」という内容です。個々の口コミの投稿元・投稿日の記載はありません。</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70"><a href="https://www.vertu.co.jp/archives/19091" {...extNofollow} className="underline">vertu（PR表記あり）</a></td><td className="px-4 py-3">Googleの口コミ・X（旧Twitter）・Instagram・Facebook・公式サイトを調べた結果、良い口コミ・悪い口コミとも見つからなかったと記載しています。</td></tr>
                </tbody>
              </table>
            </div>
            <p>投稿元を確認できる口コミが見つからなかったため、当サイトでは口コミの本文を評価の根拠としては扱っていません。比較記事に共通する論点のうち、「自分から検索できない」点は、担当の婚活アドバイザーがお相手を提案するという公式のサービス説明（「機械によるオートマッチングは行っておりません」）と一致しています。</p>
            <p>なお、比較記事の中には月あたりの料金を19,800円・16,600円・14,980円と記載しているものがあります。公式の税込支払額（21,780円・54,780円・98,780円）を月数で割ると21,780円・18,260円・約16,463円となるため、比較記事の金額は税抜の値とみられます。料金は公式サイトの税込表記でご確認ください。</p>
            <p className="text-xs text-[#2C2C2C]/50">※口コミが見つかった場合は、投稿元と取得日を付けて追記します。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">40代以降の婚活で、あわせて確認したいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>一般の結婚相談所には、年齢によって入会資格やプランが変わるところがあります。当サイトの実査では、リングベルの入会資格は男性20〜49歳・女性20〜39歳でした（2026年12月1日公式確認）。年代別の統計や、年齢で条件が変わる相談所の一覧は次のページに掲載しています。</p>
            <ul className="space-y-2">
              <li><Link href="/knowledge/40s/" className="text-[#A08447] underline">42歳・40代の婚活の現状（未婚割合・年齢で条件が変わる相談所）</Link></li>
              <li><Link href="/knowledge/50s/" className="text-[#A08447] underline">50代の婚活の現状（独身の割合と結婚相談所の年代別データ）</Link></li>
              <li><Link href="/knowledge/saikon/" className="text-[#A08447] underline">離婚後の再婚（再婚禁止期間の廃止・再婚の割合）</Link></li>
              <li><Link href="/knowledge/senior/" className="text-[#A08447] underline">シニア婚活（60代・70代）の基礎知識</Link></li>
            </ul>
          </div>
        </section>

        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-green-50/50 rounded-xl p-6">
            <h3 className="font-medium text-green-800 mb-4 tracking-wider">メリット</h3>
            <ul className="space-y-2">
              {["中高年の男女を対象としている", "入会金・お見合い料・成婚料が0円の月額制", "お見合いを申し込むまでは無料で紹介を受けられる", "離婚歴・子どもの有無を問わず対象に含まれる"].map((p) => (<li key={p} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-green-500 shrink-0">+</span>{p}</li>))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">注意点</h3>
            <ul className="space-y-2">
              {["対象年齢の具体的な記載がない", "R婚単独の会員数が公表されていない", "成婚率62.1%は「2019年度7月時点」の数値で、算出方法の記載がない", "会費は自動更新で、解約は更新日の7日前までに連絡が必要"].map((c) => (<li key={c} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-red-400 shrink-0">-</span>{c}</li>))}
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

        <A8Banner ad="rkon" />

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

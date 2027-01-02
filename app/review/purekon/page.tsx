import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import SteinsKonCommon from "@/components/SteinsKonCommon";
import { KON_BRANDS, KON_CHECKED, konUrl } from "@/data/steins-kon";

// 2026-12-03 新設（受け皿・A8提携：ピュア婚）。料金・規約・会社情報は4ブランド共通のため components/SteinsKonCommon.tsx に置き、
// このページにはピュア婚に固有の対象（恋愛経験が少ない男女）・入会資格・口コミの調査結果・交際経験の統計（/knowledge/20s/ の掲載値）を書く。
const B = KON_BRANDS.purekon;
const OFFICIAL_CHECKED = "2027年1月3日"; // 公式サイトの再照合日。KON_CHECKED は比較記事を調べた日
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const extNofollow = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;
const JNFS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou16/doukou16_gaiyo.asp";

export const metadata = {
  title: "ピュア婚の評判・口コミ・料金｜恋愛経験が少ない男女専門の婚活サービスを公式で確認【2027年1月】",
  description:
    "ピュア婚（シュタインズ株式会社）の評判・口コミと料金を解説しています。月額21,780円〜・入会金と成婚料0円、入会資格「恋愛経験が少ないこと」の扱い、無料で利用できる範囲、解約条件を2027年1月3日に公式サイトで確認しました。",
};

const overview = {
  サービス名: "ピュア婚（ぴゅあこん）",
  タイプ: "仲人型のオンライン婚活サービス（担当の婚活アドバイザーがお相手を提案）",
  対象: B.target,
  加盟連盟: "公式サイトに連盟加盟の記載なし（自社会員の中から紹介）",
  会員数: "ピュア婚単独の会員数は非公表（トップの「活動会員数118,867人」は姉妹ブランド4サイトで同じ値。2027年1月3日確認時点）",
  初期費用: "0円（入会金・登録料なし）",
  月会費: "1ヶ月21,780円／3ヶ月54,780円／6ヶ月98,780円（税込・自動更新）",
  お見合い料: "0円（お茶代は男性負担）",
  成婚料: "0円",
  必要書類: "本人確認書類は必須。独身証明書・収入証明書・学歴証明書は任意（よくあるご質問の記載）",
};

const faqs = [
  {
    q: "ピュア婚の評判・口コミはどうですか？",
    a: `当サイトが${KON_CHECKED}に確認した範囲では、投稿元のURLや投稿日がわかる利用者の口コミは見つかりませんでした。口コミを掲載している比較記事はありますが、「独自調査より」との記載のみで、個々の口コミの投稿元は示されていません。比較記事では「同じような状況の会員が多く安心できる」という点と、「会員数が少なく感じる」「自分から検索できず紹介を待つだけ」という点が挙げられています。`,
  },
  {
    q: "「恋愛経験が少ない」とはどの程度のことですか？",
    a: `よくあるご質問の入会資格は「${B.eligibility}」で、「恋愛経験が少ない」の具体的な基準（交際人数・交際期間など）や確認の方法は記載されていません（${OFFICIAL_CHECKED}確認）。交際経験が全くない方だけのサービスではないと考えられるため、お相手の経験の程度は、紹介後のやり取りや担当の婚活アドバイザーを通じて確認されることをおすすめします。`,
  },
  {
    q: "ピュア婚の料金は総額いくらですか？",
    a: "公式サイトの料金（税込）は、1ヶ月プラン21,780円・3ヶ月プラン54,780円・6ヶ月プラン98,780円で、入会金・お見合い料・成婚料はかかりません。6ヶ月プランを2回契約して1年で成婚した場合の総額は197,560円です（当サイト算出）。お見合いを申し込むまでは無料で利用できます。",
  },
  {
    q: "お見合いや会話に自信がなくても利用できますか？",
    a: "公式サイトでは、お見合い当日の流れが不安な場合は婚活アドバイザーが事前に相談に乗ること、人見知りや話すことが苦手な方のためにガイドブックを用意していることを案内しています。よくあるご質問には、お見合いの服装の注意点も掲載されています。お見合い時の連絡先の交換は禁止されており、交際の希望は担当アドバイザーを通じて伝える仕組みです。",
  },
  {
    q: "ピュア婚の解約方法を教えてください",
    a: "氏名・登録電話番号・登録メールアドレス・現在の会員プランを記載して、サポート窓口のメールアドレス（support@purekon.jp）に連絡します。会費は自動更新のため、次回更新日の7日前までに連絡する必要があります。公式の例では、1月1日に6ヶ月プランへ入会した場合、次回更新日は7月1日、解約の申請締切日は6月23日です。中途退会の場合は、契約残額からその20%（2万円以下）を差し引いて精算すると利用規約に定められています。",
  },
  {
    q: "交際が始まるまでに、費用はどのくらいかかりますか？",
    a: "公式トップに掲載されているカップル3組の「交際成立まで」の期間は3〜5ヶ月です。3ヶ月以内であれば3ヶ月プラン1回の54,780円、4〜5ヶ月を1つのプランでまかなう場合は6ヶ月プラン1回の98,780円が目安になります（税込・当サイト算出）。お見合いのお茶代と、交際開始後も会員を続ける場合の会費は別にかかります。交際の成立は保証されていません（利用規約第9条・2027年1月3日確認）。",
  },
  {
    q: "ピュア婚は無料でどこまで利用できますか？",
    a: "会員登録、プロフィールの作成、担当仲人からのお相手の紹介までは無料です。お見合いを希望する段階で、有料会員プラン（1ヶ月21,780円〜・税込）への変更が必要になります。無料会員に契約期間の定めはなく、いつでも退会できます（利用規約第5条・第8条、2027年1月3日確認）。",
  },
  {
    q: "写真を載せずに活動できますか？",
    a: "よくあるご質問には、写真を掲載していない会員にはお相手を紹介していないと記載されています。顔写真1枚と全身写真1枚を掲載できるため、登録前に用意しておくと活動を始めやすくなります（2027年1月3日確認）。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function PurekonReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "ピュア婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          ピュア婚の評判・口コミ｜恋愛経験が少ない男女専門の婚活サービスの料金と注意点
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2027年1月3日（料金・入会資格・利用規約・会社情報は2027年1月3日に<a href={B.site} {...ext} className="underline">公式サイト</a>で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />ピュア婚の特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんなサービスか</strong>：恋愛経験が少ない男女を対象とする仲人型のオンライン婚活サービスです。運営はシュタインズ株式会社（東京都渋谷区）で、子持ち婚・R婚・田舎婚と同じ会社が運営しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：入会金・お見合い料・成婚料は0円で、<strong>月額21,780円（1ヶ月プラン）〜</strong>の月額制です。6ヶ月プラン98,780円を2回契約した場合の1年総額は<strong>197,560円</strong>です（{OFFICIAL_CHECKED}公式確認・当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>入会資格</strong>：「恋愛経験が少ないこと」が条件ですが、具体的な基準や確認方法は公式サイトに記載されていません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>評判・口コミ</strong>：投稿元を確認できる利用者の口コミは見つかりませんでした。比較記事では「同じ状況の会員が多く安心できる」点と「会員数が少ない」「紹介を待つだけ」という点が挙げられています（<a href="#reviews" className="underline text-[#A08447]">調査結果</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：交際経験の少なさを気にせずに婚活を始めたい方、担当者からの提案を受けながら進めたい方に適しています。自分で多くのお相手を検索したい方には向きにくい可能性があります。</span></li>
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
              <span className="text-[#2C2C2C]"><a href={B.site} {...ext} className="text-[#A08447] underline">ピュア婚（purekon.jp）</a></span>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ピュア婚の対象と入会資格</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式トップでは「ピュア婚では恋愛経験の少ない男女のみにご登録していただいております」と記載し、一般的な結婚相談所や恋愛ではマイナスと捉えられがちな恋愛経験・交際経験の少なさを、会員の共通事項として気にせずに活動できると説明しています。</p>
            <p>よくあるご質問の入会資格は次のとおりです。</p>
            <blockquote className="border-l-4 border-[#E5DCCF] bg-[#FAFAF8] px-4 py-3 text-[#2C2C2C]/70">「{B.eligibility}」</blockquote>
            <p>「恋愛経験が少ない」の基準（交際人数・交際期間など）や、入会時の確認方法は記載されていません。お見合いまでに提出が必須の書類は本人確認書類のみで、独身証明書・収入証明書・学歴証明書は任意です。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("purekon", "")} {...ext} className="underline">公式トップ</a>・<a href={konUrl("purekon", "question")} {...ext} className="underline">よくあるご質問</a>・<a href={konUrl("purekon", "member")} {...ext} className="underline">入会条件・資格</a>（{OFFICIAL_CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">交際経験のない未婚者の割合（公的調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>国立社会保障・人口問題研究所の第16回出生動向基本調査（2021年）では、25〜29歳の未婚女性のうち、異性の恋人との交際経験がある人は71.2%でした。言い換えると、同じ年代の未婚女性の約3割は交際経験がないことになります。恋愛経験の少なさは、婚活をする人の中で珍しいことではありません。</p>
            <p>20代の未婚女性の結婚意思や、独身でいる理由の調査結果は<Link href="/knowledge/20s/" className="text-[#A08447] underline">20代女性の婚活</Link>のページに、お見合い結婚と恋愛結婚の割合は<Link href="/knowledge/miai-renai/" className="text-[#A08447] underline">お見合い結婚と恋愛結婚の割合</Link>のページに掲載しています。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={JNFS_URL} {...ext} className="underline">国立社会保障・人口問題研究所「第16回出生動向基本調査」</a>（当サイトの20代のページに掲載している値・2026年12月1日確認）。</p>
          </div>
        </section>

        <section className="mb-12" id="omiai">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">初めてのお見合いまでに準備すること（写真・日程・服装）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>交際やお見合いの経験が少ない方が迷いやすい点について、公式サイトと利用規約の案内を、進む順に整理しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">段階</th><th className="px-4 py-3">公式サイト・利用規約の案内</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">写真</td><td className="px-4 py-3">顔写真1枚・全身写真1枚を掲載できます。写真を掲載していない会員には、お相手が紹介されません</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">お相手の提案</td><td className="px-4 py-3">同時に提案されるのは3名までで、7日以内にお見合いを希望するかどうかを回答します。お見合いの申込みを受けた場合の返事は最長30日です（利用規約第9条）</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">日程と会場</td><td className="px-4 py-3">申込みを受けた側が候補日時を3つ挙げ、申し込んだ側がその中から選びます。会場は、婚活アドバイザーが選んだホテルラウンジやカフェなどから決めます。お見合いの成立後に担当仲人へ伝えると、オンラインでのお見合いも選べます</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">服装（男性）</td><td className="px-4 py-3">避ける例として、昔買ったスーツ、しわのあるスーツ、登山用のバックパックや手ぶら、スーツに白い靴下、スニーカーやくたびれた靴、ジーンズや襟のない服、寝癖や無精ひげの7つを挙げています</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">服装（女性）</td><td className="px-4 py-3">髪型とメイクは自然な印象を基本とし、服装は「結婚式の二次会」のような、カジュアルになりすぎないものを案内しています</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">当日</td><td className="px-4 py-3">お茶代は男性が女性の分も含めて支払います（高くても2,000円前後）。その場での連絡先の交換は禁止されています</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">お見合いの後</td><td className="px-4 py-3">翌々日中に、交際を希望するかどうかを電子メールで回答します（利用規約第10条）。双方が希望すると、担当者からお相手の連絡先が届きます</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">仮交際</td><td className="px-4 py-3">期間は最長180日です。複数の方と並行して仮交際やお見合いを進めることもできます（利用規約第10条）</td></tr>
                </tbody>
              </table>
            </div>
            <h3 className="font-medium text-[#2C2C2C]">カップルになった方の掲載例（公式トップ）</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">カップル</th><th className="px-4 py-3">女性</th><th className="px-4 py-3">男性</th><th className="px-4 py-3">交際成立まで（女性／男性）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">1組目</td><td className="px-4 py-3">23歳・会社員</td><td className="px-4 py-3">27歳・プログラマー</td><td className="px-4 py-3">3ヶ月／4ヶ月</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">2組目</td><td className="px-4 py-3">28歳・事務職</td><td className="px-4 py-3">30歳・SE</td><td className="px-4 py-3">3ヶ月／3ヶ月</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">3組目</td><td className="px-4 py-3">33歳・イラストレーター</td><td className="px-4 py-3">35歳・会社員</td><td className="px-4 py-3">4ヶ月／5ヶ月</td></tr>
                </tbody>
              </table>
            </div>
            <p>3組とも年齢差は2〜4歳で、交際成立までの期間は3〜5ヶ月です。それぞれの交際経験の有無は記載されていません。会員全体の年齢層は20代〜40代が中心、男女比は約5:5と案内されています。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("purekon", "question")} {...ext} className="underline">よくあるご質問</a>・<a href={konUrl("purekon", "service")} {...ext} className="underline">サービスについて</a>・<a href={konUrl("purekon", "userpolicy")} {...ext} className="underline">利用規約 第9条・第10条</a>・<a href={`${B.site}web_meetings`} {...ext} className="underline">オンラインお見合い導入のお知らせ</a>・<a href={konUrl("purekon", "")} {...ext} className="underline">公式トップ</a>（2027年1月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12" id="free">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">無料会員のまま利用できる範囲と、有料会員が必要になる段階</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>ピュア婚は、お見合いを希望するお相手が見つかるまでは無料で利用できます。利用規約第5条に定められた会員種別ごとの内容は次のとおりです。初めての婚活で費用をかける時期を迷う場合の目安になります。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">段階</th><th className="px-4 py-3">無料会員</th><th className="px-4 py-3">有料会員</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">登録・プロフィール</td><td className="px-4 py-3">会員登録、マイページの開設、プロフィールシートの作成ができます</td><td className="px-4 py-3">同じ</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">お相手の紹介</td><td className="px-4 py-3">担当仲人からお相手の紹介を受けられます</td><td className="px-4 py-3">ほかの会員への優先的な紹介があります</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">お見合い</td><td className="px-4 py-3">申し込みには有料会員への変更が必要です</td><td className="px-4 py-3">会場の手配と調整、担当仲人による活動のサポートを受けられます</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">交際・成婚</td><td className="px-4 py-3">対象外</td><td className="px-4 py-3">お見合い後の連絡先の交換、仮交際の手続きと支援、成婚退会の手続きを受けられます</td></tr>
                </tbody>
              </table>
            </div>
            <p>無料会員には契約期間の定めがなく、いつでも退会できます。有料会員になると、選んだプランの期間分の会費を一括で支払い、その後は自動更新となります。また、利用規約第9条では毎月の提案人数は保証されていません。有料会員へ変更する前に、無料会員の期間に紹介されたお相手の人数や希望条件との一致を確かめておくと、必要なプランの期間を判断しやすくなります。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("purekon", "userpolicy")} {...ext} className="underline">利用規約 第5条・第6条・第8条・第9条</a>（{OFFICIAL_CHECKED}確認）。</p>
          </div>
        </section>

        <SteinsKonCommon current="purekon" />

        <section className="mb-12" id="reviews">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ピュア婚の評判・口コミの調査結果</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトは利用者の口コミを独自に集めていないため、{KON_CHECKED}に「ピュア婚 口コミ」「ピュア婚 評判」で検索して上位に表示された記事と公式サイトを確認しました。結果は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">確認した情報源</th><th className="px-4 py-3">内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">公式サイト</td><td className="px-4 py-3">利用者の感想文の掲載はありません。トップの「カップルになられた方」は、年齢・職業・年収・交際成立までの期間のみの掲載です。</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70"><a href="https://kachigumilady.com/purekon-hyouban" {...extNofollow} className="underline">勝組婚！（2025年3月5日公開・2026年1月4日更新・PR表記あり）</a></td><td className="px-4 py-3">口コミ5件（良い3件・悪い2件）を「勝組婚調査より」として掲載。良い口コミは「同じような状況の会員が多く安心できた」「デート場所も提案してもらえる」など、悪い口コミは「実際の会員数が少なく感じた」「自分から検索できず紹介を待つのみ」という内容です。個々の口コミの投稿元・投稿日の記載はありません。</td></tr>
                </tbody>
              </table>
            </div>
            <p>投稿元を確認できる口コミが見つからなかったため、当サイトでは口コミの本文を評価の根拠としては扱っていません。比較記事に共通する論点のうち、「紹介を待つ形式」は、担当の婚活アドバイザーがお相手を提案するという公式のサービス説明（「機械によるオートマッチングは行っておりません」）と一致しています。</p>
            <p>なお、比較記事の中には月あたりの料金を19,800円・16,600円・14,980円と記載しているものがあります。公式の税込支払額（21,780円・54,780円・98,780円）を月数で割ると21,780円・18,260円・約16,463円となるため、比較記事の金額は税抜の値とみられます。料金は公式サイトの税込表記でご確認ください。</p>
            <p className="text-xs text-[#2C2C2C]/50">※口コミが見つかった場合は、投稿元と取得日を付けて追記します。</p>
          </div>
        </section>

        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-green-50/50 rounded-xl p-6">
            <h3 className="font-medium text-green-800 mb-4 tracking-wider">メリット</h3>
            <ul className="space-y-2">
              {["恋愛経験が少ない男女を対象としている", "入会金・お見合い料・成婚料が0円の月額制", "お見合いを申し込むまでは無料で紹介を受けられる", "お見合い前の相談やガイドブックが用意されている"].map((p) => (<li key={p} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-green-500 shrink-0">+</span>{p}</li>))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">注意点</h3>
            <ul className="space-y-2">
              {["「恋愛経験が少ない」の基準が示されていない", "ピュア婚単独の会員数が公表されていない", "成婚率62.1%は「2019年度7月時点」の数値で、算出方法の記載がない", "会費は自動更新で、解約は更新日の7日前までに連絡が必要"].map((c) => (<li key={c} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-red-400 shrink-0">-</span>{c}</li>))}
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

        <A8Banner ad="purekon" />

        <section className="mb-12">
          <h2 className="text-lg font-light mb-4 tracking-widest">あわせて確認したいページ</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/compare/cheap/" className="text-[#A08447] underline">安い結婚相談所を1年総額で比較する</Link></li>
            <li><Link href="/knowledge/flow/" className="text-[#A08447] underline">結婚相談所の入会から成婚までの流れ</Link></li>
            <li><Link href="/knowledge/kaiyaku/" className="text-[#A08447] underline">結婚相談所の解約・中途退会のルール</Link></li>
          </ul>
        </section>
        <AuthorBox />
      </article>
    </>
  );
}

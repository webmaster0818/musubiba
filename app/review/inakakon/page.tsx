import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import SteinsKonCommon from "@/components/SteinsKonCommon";
import { KON_BRANDS, KON_CHECKED, konUrl } from "@/data/steins-kon";

// 2026-12-03 新設（受け皿・A8提携：田舎婚）。料金・規約・会社情報は4ブランド共通のため components/SteinsKonCommon.tsx に置き、
// このページには田舎婚に固有の対象（地方在住の男性と移住希望の女性）・入会資格・口コミの調査結果・自治体の移住婚支援との違いを書く。
// 自治体の制度の値は当サイトの /knowledge/kochi/・/knowledge/tokushima/ の掲載値（各ページの確認日つき）を参照し、ここでは金額を直書きしない。
const B = KON_BRANDS.inakakon;
const OFFICIAL_CHECKED = "2027年1月3日"; // 公式サイトの再照合日。KON_CHECKED は比較記事を調べた日
const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const extNofollow = { target: "_blank", rel: "nofollow noopener noreferrer" } as const;

export const metadata = {
  title: "田舎婚の評判・口コミ・料金｜地方在住の男性と移住希望の女性の婚活サービスを公式で確認【2027年1月】",
  description:
    "田舎婚（シュタインズ株式会社）の評判・口コミと料金を解説しています。月額21,780円〜・入会金と成婚料0円、入会資格、自治体の移住婚支援との違い、提案地域の範囲、解約条件を2027年1月3日に公式サイトで確認しました。",
};

const overview = {
  サービス名: "田舎婚（いなかこん）",
  タイプ: "仲人型のオンライン婚活サービス（担当の婚活アドバイザーがお相手を提案）",
  対象: B.target,
  加盟連盟: "公式サイトに連盟加盟の記載なし（自社会員の中から紹介）",
  会員数: "田舎婚単独の会員数は非公表（トップの「活動会員数118,867人」は姉妹ブランド4サイトで同じ値。2027年1月3日確認時点）",
  初期費用: "0円（入会金・登録料なし）",
  月会費: "1ヶ月21,780円／3ヶ月54,780円／6ヶ月98,780円（税込・自動更新）",
  お見合い料: "0円（お茶代は男性負担）",
  成婚料: "0円",
  対応エリア: "オンライン（利用規約第9条では、お相手を提案する地域は原則として運営会社が指定する地域範囲とされ、範囲外に住む会員は毎月の紹介人数が保証されません。指定範囲と「地方」「田舎」の定義は公式サイトに記載なし。2027年1月3日確認）",
};

const faqs = [
  {
    q: "田舎婚の評判・口コミはどうですか？",
    a: `当サイトが${KON_CHECKED}に確認した範囲では、投稿元のURLや投稿日がわかる利用者の口コミは見つかりませんでした。口コミを掲載している比較記事はありますが、個々の口コミの投稿元は示されていません。比較記事では「移住が前提なので話が進めやすい」という点と、「都会の婚活サービスより選べる相手が少ない」という点が挙げられています。`,
  },
  {
    q: "田舎婚は、地方在住の男性と移住を希望する女性しか利用できませんか？",
    a: `公式トップでは「地方（田舎）に住む男性と都市部（都会）から地方（田舎）に移住したい女性を繋ぐ専門婚活サービス」と説明しています。一方、よくあるご質問の入会資格は「${B.eligibility}」で、性別による区別はありません（${OFFICIAL_CHECKED}確認）。地方在住の女性や移住を希望する男性が利用できるかは、無料登録の際にご確認ください。`,
  },
  {
    q: "田舎婚の料金は総額いくらですか？",
    a: "公式サイトの料金（税込）は、1ヶ月プラン21,780円・3ヶ月プラン54,780円・6ヶ月プラン98,780円で、入会金・お見合い料・成婚料はかかりません。6ヶ月プランを2回契約して1年で成婚した場合の総額は197,560円です（当サイト算出）。遠方のお相手と対面で会う場合の交通費は、料金とは別に自己負担となります。",
  },
  {
    q: "どの地域のお相手を紹介してもらえますか？",
    a: "公式サイトに、紹介の対象となる地域の一覧や、地域別の会員数は掲載されていません。利用規約第9条では、お相手を提案する地域は原則として運営会社が指定する地域範囲とし、範囲外に住む方には毎月の紹介人数を保証しないと定めています。お見合いを申し込むまでは無料で利用できるため、お住まいの地域と移住を希望する地域が対象になるかを、有料会員になる前にご確認ください（2027年1月3日確認）。",
  },
  {
    q: "遠方のお相手とはどのように会いますか？",
    a: "公式サイトでは、2020年4月からオンラインでのお見合い・交際の制度を導入していると案内しています。お見合いの成立後に担当仲人へオンラインを希望する旨を伝える形式です。対面のお見合いは、婚活アドバイザーが選んだホテルラウンジやカフェなどで行います。",
  },
  {
    q: "田舎婚の解約方法を教えてください",
    a: "氏名・登録電話番号・登録メールアドレス・現在の会員プランを記載して、サポート窓口のメールアドレス（support@inakakon.jp）に連絡します。会費は自動更新のため、次回更新日の7日前までに連絡する必要があります。公式の例では、1月1日に3ヶ月プランへ入会した場合、次回更新日は4月1日、解約の申請締切日は3月24日です。中途退会の場合は、契約残額からその20%（2万円以下）を差し引いて精算すると利用規約に定められています。",
  },
  {
    q: "農業や漁業に従事していても利用できますか？",
    a: "公式トップでは、農業や漁業などの第一次産業に従事していて多忙な男性を対象に挙げており、カップルの掲載例にも37歳の専業農家の男性が含まれています（2027年1月3日確認）。男性の入会資格は「法的に婚姻が可能な独身状態の方かつ定職に就いている方」です。自営の場合の収入証明書類の扱いは、無料登録の際にご確認ください。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function InakakonReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "田舎婚" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          田舎婚の評判・口コミ｜地方在住の男性と移住を希望する女性の婚活サービスの料金と注意点
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2027年1月3日（料金・入会資格・利用規約・会社情報は2027年1月3日に<a href={B.site} {...ext} className="underline">公式サイト</a>で確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />田舎婚の特徴と適している方
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どんなサービスか</strong>：地方に住む男性と、都市部から地方への移住を希望する女性をつなぐ仲人型のオンライン婚活サービスです。運営はシュタインズ株式会社（東京都渋谷区）で、子持ち婚・R婚・ピュア婚と同じ会社が運営しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金</strong>：入会金・お見合い料・成婚料は0円で、<strong>月額21,780円（1ヶ月プラン）〜</strong>の月額制です。6ヶ月プラン98,780円を2回契約した場合の1年総額は<strong>197,560円</strong>です（{OFFICIAL_CHECKED}公式確認・当サイト算出）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>評判・口コミ</strong>：投稿元を確認できる利用者の口コミは見つかりませんでした。比較記事では「移住が前提なので話が進めやすい」点と「選べる相手が少ない」点が挙げられています（<a href="#reviews" className="underline text-[#A08447]">調査結果</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>自治体の支援との違い</strong>：県や市町村の結婚支援センターには、2年1万円程度で登録できる窓口や、移住希望者の来県交通費を助成する制度があります。田舎婚は民間の月額制サービスで、お相手を提案する地域は原則として運営会社が指定する範囲です（利用規約第9条・<a href="#public" className="underline text-[#A08447]">比較</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：地方での暮らしや移住を前提に、担当者の提案を受けながらお相手を探したい方に適しています。お相手を全国から自由に探せるとは限らないため、希望する地域が提案の対象になるかを、無料会員のうちに確認することをおすすめします。</span></li>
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
              <span className="text-[#2C2C2C]"><a href={B.site} {...ext} className="text-[#A08447] underline">田舎婚（inakakon.jp）</a></span>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">田舎婚の対象と入会資格</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>公式トップでは、田舎婚を「地方（田舎）に住む男性と都市部（都会）から地方（田舎）に移住したい女性を繋ぐ専門婚活サービス」と説明し、住んでいる地域で異性と出会う機会が少ない男性や、農業・漁業などの第一次産業に従事している男性と、地方での暮らしを希望する女性を対象に挙げています。遠距離での交際になることを、あらかじめ理解している方が登録しているとも記載しています。</p>
            <p>よくあるご質問の入会資格は次のとおりです。</p>
            <blockquote className="border-l-4 border-[#E5DCCF] bg-[#FAFAF8] px-4 py-3 text-[#2C2C2C]/70">「{B.eligibility}」</blockquote>
            <p>入会資格の記載には性別による区別がなく、トップページの「男性」「女性」の説明と表現が異なります。また、「地方」「田舎」に当たる地域の範囲は定義されていません。ご自身の居住地や移住希望先が対象になるかは、無料登録の際に確認されることをおすすめします。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("inakakon", "")} {...ext} className="underline">公式トップ</a>・<a href={konUrl("inakakon", "question")} {...ext} className="underline">よくあるご質問</a>（{OFFICIAL_CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12" id="rules">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">遠方のお相手とお見合いする前に確認したい期限とルール（利用規約）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>田舎婚は、地方と都市部のように離れた地域に住む方同士のお見合いが前提になります。移動の予定を組む前に確認しておきたい決まりを、利用規約から整理しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">場面</th><th className="px-4 py-3">利用規約の定め</th><th className="px-4 py-3">遠方のお相手の場合の注意点</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">お相手の提案</td><td className="px-4 py-3">同時に提案されるのは3名まで。7日以内に回答しない場合、提案が取り消されることがある（第9条）</td><td className="px-4 py-3">農繁期など連絡が取りにくい時期は、提案の停止を申し出ることもできます</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">お見合いの申込みへの返事</td><td className="px-4 py-3">最長30日。過ぎると自動的に見送り（第9条）</td><td className="px-4 py-3">返事を待つ間に、交通手段と費用を調べておくと日程を決めやすくなります</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">日程の確定後</td><td className="px-4 py-3">原則として再調整・キャンセルはできない。やむを得ない事情の場合は、お見合い予定日の7日前の24時までに連絡。期限内に連絡した場合も、キャンセル手数料の規定は適用される（第10条）</td><td className="px-4 py-3">交通の予約は、日程の確定後に取る方が安全です。事情があって変更する場合に手数料がかかるかは、連絡の際に確認してください</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">合理的な理由のないキャンセル</td><td className="px-4 py-3">1件につき5,500円（税込）。当日の遅刻や場所の間違いでお見合いができなかった場合も、キャンセルとみなされる（第10条）</td><td className="px-4 py-3">長距離の移動では、列車や飛行機の遅れを見込んだ到着時刻にしておくことをおすすめします</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">悪天候・災害</td><td className="px-4 py-3">会社の判断で中止になる場合があり、このときキャンセル手数料はかからない（第10条）</td><td className="px-4 py-3">雪や台風の時期は、担当の婚活アドバイザーに早めに相談してください</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">お見合い後の回答</td><td className="px-4 py-3">お見合いの翌々日中に電子メールで回答（第10条）</td><td className="px-4 py-3">回答期限が短いため、会話の内容や確認したい点をお見合いの当日に書き留めておくと判断しやすくなります</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 min-w-[120px]">仮交際の期間</td><td className="px-4 py-3">最長180日。その間に、終了・延長・成婚退会のいずれかを担当仲人に連絡（第10条）</td><td className="px-4 py-3">会う回数が限られるため、移住の時期や仕事の話は早い段階で確認しておくと判断しやすくなります</td></tr>
                </tbody>
              </table>
            </div>
            <p>注意点の欄は当サイトの見解です。移動の負担を減らしたい場合は、オンラインでのお見合いも選べます。お見合いの成立後に届く担当仲人からの連絡に、オンラインを希望する旨を返信すると、当日までの準備は運営会社が行うと案内されています。</p>
            <h3 className="font-medium text-[#2C2C2C]">カップルになった方の掲載例（公式トップ）</h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[580px] text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">カップル</th><th className="px-4 py-3">女性</th><th className="px-4 py-3">男性</th><th className="px-4 py-3">交際成立まで（女性／男性）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">1組目</td><td className="px-4 py-3">29歳・会社員</td><td className="px-4 py-3">37歳・専業農家</td><td className="px-4 py-3">3ヶ月／4ヶ月</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">2組目</td><td className="px-4 py-3">30歳・会社員</td><td className="px-4 py-3">34歳・美容師</td><td className="px-4 py-3">6ヶ月／6ヶ月</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70 whitespace-nowrap">3組目</td><td className="px-4 py-3">38歳・会社員</td><td className="px-4 py-3">40歳・自営業</td><td className="px-4 py-3">3ヶ月／6ヶ月</td></tr>
                </tbody>
              </table>
            </div>
            <p>3組のうち1組は、男性が専業農家です。住んでいる地域や、結婚後にどちらが移住したかの記載はありません。会員全体については、男女比が約5:5、年齢層は20代〜40代が中心と案内されています。移住を希望する方の人数や、地域別の会員数は公表されていません。</p>
            <p className="text-xs text-[#2C2C2C]/50">出典：<a href={konUrl("inakakon", "userpolicy")} {...ext} className="underline">利用規約 第9条・第10条</a>・<a href={`${B.site}web_meetings`} {...ext} className="underline">オンラインお見合い導入のお知らせ</a>・<a href={konUrl("inakakon", "")} {...ext} className="underline">公式トップ</a>（2027年1月3日確認）。</p>
          </div>
        </section>

        <SteinsKonCommon current="inakakon" />

        <section className="mb-12" id="public">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">自治体の移住婚支援・結婚支援センターとの違い</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>移住を前提とした婚活では、県や市町村が運営する結婚支援センターも選択肢になります。当サイトで制度を確認している県の例と、田舎婚の違いは次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">項目</th><th className="px-4 py-3">田舎婚</th><th className="px-4 py-3">県の結婚支援センター（高知県・徳島県の例）</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">費用</td><td className="px-4 py-3">月額21,780円〜（成婚料0円）</td><td className="px-4 py-3">2年1万円程度の登録料（年代による割引や市町村の補助がある県もあります）</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">お相手の範囲</td><td className="px-4 py-3">原則として運営会社が指定する地域範囲（利用規約第9条・範囲は非公表）。自社会員のほか姉妹サービスの会員を提案する場合あり</td><td className="px-4 py-3">主にその県の登録者</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">移住の支援</td><td className="px-4 py-3">公式サイトに移住そのものの支援の記載なし</td><td className="px-4 py-3">高知県では、U・Iターンを検討している独身者が婚活で来県する際の交通費・宿泊費の助成制度や、移住の情報提供と一体になった「移住婚サポート」があります</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/50">※県の制度の金額・条件は、当サイトの<Link href="/knowledge/kochi/" className="underline">高知県の結婚相談所・結婚支援のページ</Link>と<Link href="/knowledge/tokushima/" className="underline">徳島県のページ</Link>に、確認日と出典を付けて掲載しています。制度は年度ごとに変わるため、各自治体の公式サイトでご確認ください。</p>
            <p>移住先の地域がすでに決まっている場合は、その地域の結婚支援センターや交通費の助成制度もあわせて確認されることをおすすめします。移住先が決まっていない場合は、田舎婚のような民間のサービスも選択肢になります。ただし田舎婚の利用規約第9条では、お相手を提案する地域は原則として運営会社が指定する地域範囲とされ、範囲外に住む方は毎月の紹介人数が保証されないため、入会前にご自身の地域が対象かを問い合わせることをおすすめします。</p>
          </div>
        </section>

        <section className="mb-12" id="reviews">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">田舎婚の評判・口コミの調査結果</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトは利用者の口コミを独自に集めていないため、{KON_CHECKED}に「田舎婚 口コミ」「田舎婚 評判」で検索して上位に表示された記事と公式サイトを確認しました。結果は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-gray-100 rounded-lg overflow-hidden">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className="px-4 py-3">確認した情報源</th><th className="px-4 py-3">内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70">公式サイト</td><td className="px-4 py-3">利用者の感想文の掲載はありません。トップの「カップルになられた方」は、年齢・職業・年収・交際成立までの期間のみの掲載です。</td></tr>
                  <tr className="border-t border-gray-50 align-top"><td className="px-4 py-3 font-medium text-[#2C2C2C]/70"><a href="https://kachigumilady.com/inakakon-hyouban" {...extNofollow} className="underline">勝組婚！（2025年3月20日公開・2026年7月8日更新・PR表記あり）</a></td><td className="px-4 py-3">口コミ8件（良い4件・悪い4件）を掲載。良い口コミは「都会の婚活では移住の話をすると引かれることが多かった」「同じ価値観の人と出会えた」など、悪い口コミは「選べる相手が少ない」「条件によってはマッチングしづらい」のほか、移住後の近所付き合いや交通の不便さに触れた内容です。各口コミの投稿元・投稿日・年齢の記載はありません。</td></tr>
                </tbody>
              </table>
            </div>
            <p>投稿元を確認できる口コミが見つからなかったため、当サイトでは口コミの本文を評価の根拠としては扱っていません。比較記事の悪い口コミのうち、移住後の近所付き合いや交通の不便さは、サービスではなく地方での暮らしに関する内容です。移住先の生活環境は、自治体の移住相談窓口などで事前に確認されることをおすすめします。</p>
            <p>なお、比較記事の中には月あたりの料金を19,800円・16,600円・14,980円と記載しているものがあります。公式の税込支払額（21,780円・54,780円・98,780円）を月数で割ると21,780円・18,260円・約16,463円となるため、比較記事の金額は税抜の値とみられます。料金は公式サイトの税込表記でご確認ください。</p>
            <p className="text-xs text-[#2C2C2C]/50">※口コミが見つかった場合は、投稿元と取得日を付けて追記します。</p>
          </div>
        </section>

        <section className="mb-12 grid md:grid-cols-2 gap-6">
          <div className="bg-green-50/50 rounded-xl p-6">
            <h3 className="font-medium text-green-800 mb-4 tracking-wider">メリット</h3>
            <ul className="space-y-2">
              {["地方暮らし・移住を前提にしたお相手を探せる", "入会金・お見合い料・成婚料が0円の月額制", "お見合いを申し込むまでは無料で紹介を受けられる", "オンラインでのお見合い・交際に対応している"].map((p) => (<li key={p} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-green-500 shrink-0">+</span>{p}</li>))}
            </ul>
          </div>
          <div className="bg-red-50/50 rounded-xl p-6">
            <h3 className="font-medium text-red-800 mb-4 tracking-wider">注意点</h3>
            <ul className="space-y-2">
              {["田舎婚単独の会員数が公表されていない", "「地方」「田舎」の範囲の定義がない", "遠方のお相手と会う交通費は自己負担", "会費は自動更新で、解約は更新日の7日前までに連絡が必要"].map((c) => (<li key={c} className="text-sm text-[#2C2C2C]/70 flex gap-2"><span className="text-red-400 shrink-0">-</span>{c}</li>))}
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

        <A8Banner ad="inakakon" />

        <section className="mb-12">
          <h2 className="text-lg font-light mb-4 tracking-widest">あわせて確認したいページ</h2>
          <ul className="space-y-2 text-sm">
            <li><Link href="/knowledge/kochi/" className="text-[#A08447] underline">高知県の結婚支援（こうち出会いサポートセンター・移住婚サポート）</Link></li>
            <li><Link href="/compare/online/" className="text-[#A08447] underline">オンライン結婚相談所の比較</Link></li>
            <li><Link href="/knowledge/kaiyaku/" className="text-[#A08447] underline">結婚相談所の解約・中途退会のルール</Link></li>
          </ul>
        </section>
        <AuthorBox />
      </article>
    </>
  );
}

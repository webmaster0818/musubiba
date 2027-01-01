import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 2026-12-03 新設：結婚相談所見直しの窓口・はじめての窓口の口コミ・評判（受け皿）。
// 2サービスは同じ公式サイト（koisapo-college.jp/minaoshi/）で株式会社コイサポが運営しているため、1ページにまとめた。
// /knowledge/norikae/ は「乗り換えの判断と解約のルール」、本ページは「サービスの評判・運営会社・無料の理由・利用者の声」を扱い、
// 相談内容・流れの詳細と解約ルールは norikae へリンクして重複させない。
// 2026-12-17（12:00成長）: 公式9ページを再照合（声20件の内訳・規約 8/16版・祝い金の条件とも変更なし）。予約フォームの入力項目・LINE追加は任意・認定相談所制度（第1期 全国40社限定で募集中・基準5項目）を追加。
// 公式「利用者の声」の★は運営会社の掲載のため転記しない。件数と分類のみ当サイトで集計（2026-12-03）。

// 2026-12-28（12:00成長）: 公式9ページを再照合。合同無料相談会（1/30・2/20）を追加し、はじめての窓口の予約フォームに相談内容の欄がない点を是正。
// 合同無料相談会の記載は 2027-02-20 の開催後に見直す。ウェブ検索と公式YouTubeの確認は 12/17 のまま。
const CHECKED = "2026年12月28日";
// 2027-01-01：公式のキャンペーンページは「2026年9月1日〜12月31日」のまま（延長・次回の案内なし）。祝い金の記載を、無料相談の対象期間の終了に合わせて更新
const CAMPAIGN_CHECKED = "2027年1月1日";
const SEARCH_CHECKED = "2026年12月17日";
const BASE = "https://koisapo-college.jp/minaoshi";

export const metadata: Metadata = {
  title: "結婚相談所見直しの窓口・はじめての窓口の口コミ・評判｜運営会社と無料の理由【2026年12月確認】",
  description:
    "結婚相談所見直しの窓口とはじめての窓口（運営はどちらも株式会社コイサポ）の口コミ・評判を、公式サイトで確認しました。公式「利用者の声」20件の内訳、相談料0円の理由、認定相談所の仕組み、2026年12月末で無料相談の対象期間を終えた祝い金の条件を整理しています。",
  alternates: { canonical: "/review/minaoshi-madoguchi/" },
};

const services: { label: string; minaoshi: string; hajimete: string }[] = [
  { label: "対象", minaoshi: "すでに結婚相談所で活動している方", hajimete: "これから結婚相談所を探す方（入会するか決めていない段階も可）" },
  { label: "相談できること", minaoshi: "今の相談所を続けるか、活動方法・担当者との進め方の改善、他社との比較", hajimete: "結婚相談所が必要か、必要なサポート、選ぶ基準、候補の相談所の比較" },
  { label: "相談方法", minaoshi: "オンライン・最大60分（全国対応）", hajimete: "オンライン・最大60分（全国対応）" },
  { label: "予約時の入力項目", minaoshi: "希望日時・名前・メールアドレス・相談内容（電話番号の欄なし。LINE追加は任意）", hajimete: "希望日時・名前・メールアドレス（電話番号・相談内容の欄なし。LINE追加は任意）" },
  { label: "料金", minaoshi: "相談料0円（2回目以降も無料）・紹介料0円", hajimete: "相談料0円（2回目以降も無料）・紹介料0円" },
  { label: "紹介先", minaoshi: "希望した場合に「見直しの窓口 認定相談所」から複数を提案", hajimete: "同左（認定相談所以外も比較の相談は可能）" },
];

// 公式「利用者の声」（/minaoshi/voice）の重複表示を除いた20件を、公式の分類タグで当サイトが集計（2026-12-03）
const voiceTally: [string, number][] = [
  ["活動改善（プロフィール・写真・申込先・希望条件の見直し）", 6],
  ["継続を決断", 4],
  ["活動整理", 4],
  ["担当者変更", 3],
  ["他社比較", 2],
  ["乗り換えを決断", 1],
];

const faqs = [
  {
    q: "結婚相談所見直しの窓口の口コミ・評判はどうですか？",
    a: "当サイトのウェブ検索（2026年12月17日）では、第三者の口コミサイトに投稿された口コミは見つかりませんでした。公式サイトの「利用者の声」には20件が掲載されており、公式の分類では活動改善6件・継続を決断4件・活動整理4件・担当者変更3件・他社比較2件・乗り換えを決断1件です。公式は「個人の感想」「プライバシー保護のため一部内容を変更」と注記しています。運営会社が掲載している声のため、相談前に料金や紹介の仕組みを公式サイトでご確認ください。",
  },
  {
    q: "見直しの窓口とはじめての窓口は同じ会社ですか？",
    a: "はい。どちらも株式会社コイサポ（東京都新宿区西新宿7-7-21-B1）が運営し、同じ公式サイト内で案内されています。すでに結婚相談所で活動中の方は「見直しの窓口」、これから相談所を探す方は「はじめての窓口」と、対象で分かれています（2026年12月28日確認）。",
  },
  {
    q: "なぜ無料で相談できるのですか？",
    a: "公式FAQと利用規約では、相談者から相談料・紹介料を受け取らないこと、紹介先の結婚相談所から紹介・入会・成婚に応じた成果報酬を受け取っていないことが記載されています。一方、認定相談所が認定や掲載のために費用を支払うかどうかは、公式サイトに記載がありません（2026年12月28日確認）。なお、当サイトは本サービスの提携広告（PR）を掲載しており、広告経由の申し込みに応じて当サイトが報酬を受け取る場合があります。",
  },
  {
    q: "相談すると、必ず結婚相談所を紹介されますか？",
    a: "公式サイトでは、紹介を前提とせず、まず状況や希望を整理すると案内されています。比較を希望した場合に、独自基準を確認した「見直しの窓口 認定相談所」から複数の相談所が提案されます。認定相談所以外の相談所についても比較の相談はできますが、直接の紹介・取次ぎは認定相談所が対象です（2026年12月28日確認）。",
  },
  {
    q: "今の結婚相談所に、相談したことが伝わりますか？",
    a: "公式FAQでは、本人の許可なく現在活動中の結婚相談所へ連絡することはないと案内されています。相談時に現在の相談所名を伝えることは必須ではありません（2026年12月28日確認）。",
  },
  {
    q: "相談の予約に電話番号は必要ですか？営業電話はありますか？",
    a: "予約フォームで入力するのは、見直しの窓口が希望日時・名前・メールアドレス・相談内容の選択、はじめての窓口が希望日時・名前・メールアドレスで、どちらにも電話番号の欄はありません（2026年12月28日確認）。公式LINEの追加は任意です。公式FAQでは、相談や問い合わせに必要な連絡を除き、無断で営業電話を繰り返すことはないと案内されています。",
  },
  {
    q: "複数の結婚相談所の話を一度に聞けますか？",
    a: "公式サイトでは、認定相談所6社と1社8分ずつ話せる「合同無料相談会」を2027年1月30日（土）と2月20日（土）に開催すると案内されています。オンライン（Zoom）で参加費は無料、各日2部制・定員12名、申込みは公式LINEからです（2026年12月28日確認）。",
  },
  {
    q: "成婚退会祝い金3万円はどのような条件でしたか？",
    a: "公式のキャンペーンページでは、2026年9月1日〜12月31日に無料相談を受け、同社経由で対象の認定相談所に入会し、成婚退会した方に30,000円を贈ると記載されています。期間は無料相談を受ける期間のため、期間中に相談を受けた方は、2027年以降に成婚退会しても対象です。入会期限・申請期限・必要書類などの詳細条件は「正式決定後に反映」とされています。2027年1月以降に無料相談を受ける方向けの祝い金は、2027年1月1日時点で公式のキャンペーンページに案内がありません。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所見直しの窓口・はじめての窓口の口コミ・評判", item: "https://mu-su-bi-ba.com/review/minaoshi-madoguchi/" },
  ],
};

const H2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const P = "text-sm text-[#2C2C2C]/80 leading-relaxed mb-4";
const NOTE = "text-xs text-[#2C2C2C]/55 leading-relaxed";
const TD = "p-3 border-b border-[#E5DCCF] align-top leading-relaxed";

export default function MinaoshiMadoguchiReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "結婚相談所見直しの窓口・はじめての窓口" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所見直しの窓口・はじめての窓口の口コミ・評判｜運営会社と無料で相談できる理由
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CAMPAIGN_CHECKED}（祝い金の対象期間の終了を反映。そのほかの内容は{CHECKED}に<a href={`${BASE}/`} target="_blank" rel="noopener noreferrer" className="underline">公式サイト</a>で確認）／当ページは提携広告（PR）を含みます</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />見直しの窓口・はじめての窓口の評判の要点
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どのようなサービスか</strong>：結婚相談所を自社で運営していない株式会社コイサポが、結婚相談所選びと活動の見直しを<strong>オンライン60分・相談料0円</strong>で受け付ける相談窓口です。活動中の方向けが「見直しの窓口」、これから探す方向けが「はじめての窓口」で、運営会社と公式サイトは同じです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>口コミ・評判</strong>：第三者の口コミサイトでの投稿は確認できませんでした。公式「利用者の声」20件を当サイトで分類すると、<strong>乗り換え・他社比較に進んだ声は3件</strong>で、残る17件は今の相談所での改善・継続・整理でした（<a href="#reviews" className="underline text-[#A08447]">詳細</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>無料の理由</strong>：公式には、相談者からも紹介先からも紹介・入会・成婚に応じた報酬を受け取っていないと記載されています。認定相談所が費用を負担するかどうかは公式に記載がありません。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：今の相談所を続けるか迷っている方、複数社の説明を聞いて決めきれない方に適しています。紹介される相談所は原則として同社の「認定相談所」に限られる点は、事前に把握しておくと判断しやすくなります。</span></li>
          </ul>
          <p className={`${NOTE} mt-4`}>※本ページの内容は公式サイトの表記にもとづきます（{CHECKED}確認）。ご利用前に、公式サイトにて最新情報をご確認ください。</p>
        </div>

        <section className="mb-12">
          <h2 className={H2}>見直しの窓口とはじめての窓口の違い</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="text-left p-3 border-b border-[#E5DCCF] w-[18%]">項目</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">結婚相談所見直しの窓口</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">結婚相談所はじめての窓口</th>
                </tr>
              </thead>
              <tbody>
                {services.map((r) => (
                  <tr key={r.label}>
                    <th className={`${TD} text-left bg-[#FAF7F2] font-medium`}>{r.label}</th>
                    <td className={TD}>{r.minaoshi}</td>
                    <td className={TD}>{r.hajimete}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            出典：<a href={`${BASE}/madoguchi`} target="_blank" rel="noopener noreferrer" className="underline">見直しの窓口</a>／<a href={`${BASE}/hajimete`} target="_blank" rel="noopener noreferrer" className="underline">はじめての窓口</a>／<a href={`${BASE}/faq`} target="_blank" rel="noopener noreferrer" className="underline">よくある質問</a>（{CHECKED}確認）。紹介先の相談所に入会する場合は、その相談所の入会金・月会費などが別途必要です。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>運営会社と相談担当者</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["運営会社", "株式会社コイサポ（代表取締役 安彦大地）"],
                  ["所在地", "東京都新宿区西新宿7-7-21-B1"],
                  ["事業内容（公式記載）", "婚活サービスの企画・運営、婚活業界専門求人サービス「婚キャリ」、婚活パーティー、恋愛アドバイザー等の資格事業など。結婚相談所は運営していません"],
                  ["監修", "一般社団法人日本恋愛結婚コンサルテーション協会"],
                  ["相談担当（公式記載）", "両窓口とも代表取締役の安彦大地氏を相談担当として紹介。結婚相談所の取材200社以上・個別相談4,000件以上と記載"],
                  ["利用規約", "2026年8月16日最終更新版。第7条で中立性、第8条で紹介の扱いを規定"],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th className={`${TD} text-left bg-[#FAF7F2] font-medium w-[30%]`}>{k}</th>
                    <td className={TD}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            出典：<a href={`${BASE}/company`} target="_blank" rel="noopener noreferrer" className="underline">運営会社</a>／<a href={`${BASE}/`} target="_blank" rel="noopener noreferrer" className="underline">公式トップ</a>／<a href={`${BASE}/terms`} target="_blank" rel="noopener noreferrer" className="underline">利用規約</a>（{CHECKED}確認）。取材社数は公式サイトでは「200社以上」と記載されていますが、2026年6〜8月公開の公式YouTube動画のタイトルでは「115社」「120社」と表記されています（{SEARCH_CHECKED}確認）。時点の違いと考えられますが、当サイトでは確認できていません。
          </p>
        </section>

        <section className="mb-12" id="reviews">
          <h2 className={H2}>見直しの窓口の口コミ・評判（掲載状況と公式の声の内訳）</h2>
          <p className={P}>
            当サイトのウェブ検索（{SEARCH_CHECKED}）では、「結婚相談所見直しの窓口」「結婚相談所はじめての窓口」について、第三者の口コミサイトに投稿された口コミは見つかりませんでした。そのため、以下は公式サイトに掲載された声を当サイトで数えた結果です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="text-left p-3 border-b border-[#E5DCCF]">公式の分類（利用者の声ページ）</th>
                  <th className="text-right p-3 border-b border-[#E5DCCF] w-[20%]">件数</th>
                </tr>
              </thead>
              <tbody>
                {voiceTally.map(([k, n]) => (
                  <tr key={k}><td className={TD}>{k}</td><td className={`${TD} text-right`}>{n}件</td></tr>
                ))}
                <tr><td className={`${TD} font-medium`}>合計（男女各10件・27〜41歳）</td><td className={`${TD} text-right font-medium`}>20件</td></tr>
              </tbody>
            </table>
          </div>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・20件のうち、相談所を変えた・比較した声は3件（他社比較2件・乗り換えを決断1件）です。多くはプロフィール・写真・申込先の見直しや、担当者の変更で今の相談所での活動を続けた内容で、公式の「乗り換えありきではない」という説明と一致しています。</li>
            <li>・見直しの窓口のページには別に5件、はじめての窓口のページには5件の声が掲載されています。はじめての窓口の5件は、自分では見つけられなかった相談所の提案、比較の基準の整理、入会を勧められなかったことに触れています。</li>
          </ul>
          <p className={NOTE}>
            ※出典：<a href={`${BASE}/voice`} target="_blank" rel="noopener noreferrer" className="underline">利用者の声</a>（ページ内で同じ20件が繰り返し表示されるため、重複を除いて集計）・<a href={`${BASE}/madoguchi`} target="_blank" rel="noopener noreferrer" className="underline">見直しの窓口</a>・<a href={`${BASE}/hajimete`} target="_blank" rel="noopener noreferrer" className="underline">はじめての窓口</a>（{CHECKED}確認）。公式は「個人の感想であり、結果を保証するものではありません」「一部内容を変更」と注記しています。運営会社が掲載している声のため、否定的な内容は含まれていません。当サイトでは星評価は転記していません。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>無料で相談できる理由と、確認しておきたい点</h2>
          <ol className="space-y-3 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">1.</span><span><strong>公式に記載されていること</strong>：相談料・紹介料は無料、紹介先の相談所から紹介・入会・成婚に応じた成果報酬は受け取っていない、結婚相談所は運営していない（利用規約第7条・FAQ）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">2.</span><span><strong>公式に記載がないこと</strong>：認定相談所の一覧と現在の認定社数、認定相談所が認定・掲載のために費用を支払うかどうか。認定審査の申込フォームには「今後の集客・ブランディングへの取り組み」を尋ねる項目があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">3.</span><span><strong>紹介の範囲</strong>：認定相談所以外の相談所についても比較の相談はできますが、同社から直接紹介・取次ぎができるのは認定相談所です（はじめての窓口のFAQ）。自分で候補を持っている場合は、その相談所名を伝えて比較してもらう使い方もできます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">4.</span><span><strong>特典</strong>：成婚退会祝い金30,000円のキャンペーンは、無料相談の対象期間（2026年9月1日〜12月31日）が終わりました。2027年1月以降に相談を受ける方向けの祝い金は案内されていません。一部の認定相談所では、入会金割引などの優待が案内されています（{CAMPAIGN_CHECKED}確認）。</span></li>
          </ol>
          <h3 className="text-base font-medium mb-3 text-[#2C2C2C]">「認定相談所」はどのように選ばれるか</h3>
          <p className={P}>
            公式の認定相談所制度のページでは、「第1期・全国40社限定」として認定相談所を募集しています。審査は、ホームページなどを確認する一次審査、オンライン面談、最終審査の順に進み、基準として、サポート体制、問い合わせへの対応の速さ、活動改善への取り組み、契約・料金の説明、法令遵守・信頼性の5項目が挙げられています。募集中の制度のため、相談の時点で希望の地域に認定相談所があるかどうかは、予約後の相談で確認することをおすすめします。
          </p>
          <h3 className="text-base font-medium mb-3 text-[#2C2C2C]">認定相談所6社と話せる「合同無料相談会」（2027年1月30日・2月20日）</h3>
          <p className={P}>
            個別の無料相談とは別に、認定相談所と直接話せるオンラインの合同相談会が案内されています。参加する6社の名称は公式ページに記載がなく、エリア・連盟・料金は当日に各社へ直接確認する形式です。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["日時", "2027年1月30日（土）・2月20日（土）。各日とも第1部10:00〜11:00、第2部11:00〜12:00"],
                  ["形式・費用", "オンライン（Zoom）・無料。各日定員12名の2部制"],
                  ["内容", "冒頭講座5分、認定相談所6社と1対1で各8分、まとめ・アンケート約5分"],
                  ["勧誘・紹介", "その場での入会勧誘・契約は禁止。紹介はアンケートで選んだ相談所のみ。参加者リストは出展する相談所へ渡さない"],
                  ["申込み", "公式LINEの友だち追加が必要（個別相談の予約ではLINE追加は任意）"],
                ].map(([k, v]) => (
                  <tr key={k}>
                    <th className={`${TD} text-left bg-[#FAF7F2] font-medium w-[25%]`}>{k}</th>
                    <td className={TD}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            出典：<a href={`${BASE}/terms`} target="_blank" rel="noopener noreferrer" className="underline">利用規約</a>／<a href={`${BASE}/partner`} target="_blank" rel="noopener noreferrer" className="underline">認定相談所制度</a>／<a href={`${BASE}/campaign`} target="_blank" rel="noopener noreferrer" className="underline">キャンペーン・優待特典</a>／<a href={`${BASE}/godo-sodankai`} target="_blank" rel="noopener noreferrer" className="underline">合同無料相談会</a>（キャンペーン・優待特典は{CAMPAIGN_CHECKED}、そのほかは{CHECKED}確認）。祝い金の入会期限・申請期限などの詳細条件は、公式ページで「正式決定後に反映」とされています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>相談する前に準備しておくとよいこと</h2>
          <p className={P}>
            見直しの窓口で相談する場合は、今の相談所の月会費・活動期間・お見合いの件数・担当者との面談頻度を手元にまとめておくと、話が具体的になります。乗り換えを検討する場合は、今の相談所の退会の申し出期限と、お見合い・交際中の案件の扱いを先に確認しておくと、余計な費用を避けられます。乗り換えの判断の進め方と解約のルールは<Link href="/knowledge/norikae/" className="text-[#A08447] underline">結婚相談所の乗り換えガイド</Link>と<Link href="/knowledge/kaiyaku/" className="text-[#A08447] underline">解約・返金のルール</Link>で整理しています。
          </p>
          <p className={P}>
            はじめての窓口で相談する場合は、候補にしている相談所の料金（初期費用・月会費・成婚料）を当サイトの<Link href="/compare/" className="text-[#A08447] underline">料金比較</Link>で確認しておくと、相談の場で比較の基準を整理しやすくなります。
          </p>
        </section>

        <A8Banner ad="minaoshi" />
        <A8Banner ad="hajimete" />

        <section className="mb-12">
          <h2 className={H2}>よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="group bg-[#FAFAF8] rounded-xl border border-gray-100">
                <summary className="cursor-pointer px-6 py-4 font-normal text-[#2C2C2C] flex items-center justify-between tracking-wider">
                  <span className="pr-4">{f.q}</span>
                  <span className="text-[#A08447] text-xl group-open:rotate-45 transition-transform shrink-0">+</span>
                </summary>
                <div className="px-6 pb-4 text-sm text-[#2C2C2C]/60 leading-relaxed">{f.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/norikae/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">乗り換えガイド</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/review/kekkon-hikaku-net/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所比較ネット（資料一括請求）の評判</Link>
            <Link href="/knowledge/renmei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">連盟の違い</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>出典</h2>
          <ul className="space-y-2 text-xs text-[#2C2C2C]/65 leading-relaxed">
            <li>・結婚相談所見直しの窓口 公式サイト「トップ」「見直しの窓口」「はじめての窓口」「よくある質問」「利用者の声」「運営会社」「認定相談所制度」「キャンペーン・優待特典」「合同無料相談会」「利用規約」（koisapo-college.jp/minaoshi/・{CHECKED}確認）</li>
            <li>・第三者の口コミの掲載状況：当サイトによるウェブ検索（{SEARCH_CHECKED}）</li>
          </ul>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

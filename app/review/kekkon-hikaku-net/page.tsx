import type { Metadata } from "next";
import Link from "next/link";
import A8Banner from "@/components/A8Banner";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";
import { feeOf, feeCheckedOn } from "@/data/fees";

// 2026-12-03 新設：結婚相談所比較ネット（資料一括請求・株式会社じげん運営）の口コミ・評判（受け皿）。
// 公式（kekkon.kuraveil.jp）のトップ・FAQ・婚活支援金ページと、じげんの会社概要で 2026-12-03 に確認した表記のみ。
// 一次情報：トップに掲載された相談所ロゴ18社の名称を当サイトで書き出し、当サイトでレビューを掲載している8社の料金（data/fees.ts）と突き合わせた。
// 2026-12-17（12:00成長）: 公式トップ・FAQ・支援金・じげん会社概要・ロゴ18社を再照合（変更なし）。無記名封筒は「フォームで選択」（FAQ）と追記。
// 請求フォーム（/pack_form/step1_5）の1画面目の入力項目を確認（送信はしていない）。知恵袋の質問1件、類似サービス（婚活・結婚おうえんネット）との比較を追加。
// 本文中の「17社」「18社」「3〜6社」「最大5社」は公式ページ内で表記が混在しているため、それぞれの記載箇所を明記する。

// 2026-12-28（12:00成長）: 公式トップ（ロゴ18社）・FAQ・じげん会社概要・請求フォーム1画面目・おうえんネットを再照合（変更なし）。
// 婚活支援金は公式ページが 12/25 に 2027年1月分へ更新されたため、12月分（/intro/campaign-202612）と1月分を併記。2/1 以降に見直す。
const CHECKED = "2026年12月28日";
// 2027-01-01：支援金ページを再確認（1月分・12/25更新のまま）。12月分の記載を外した
const CAMPAIGN_CHECKED = "2027年1月1日"; // 婚活支援金の確認日
const SEARCH_CHECKED = "2026年12月17日"; // ウェブ検索・知恵袋の確認日
const SITE = "https://kekkon.kuraveil.jp";

export const metadata: Metadata = {
  title: "結婚相談所比較ネットの口コミ・評判｜資料一括請求の仕組みと婚活支援金の条件【2026年12月確認】",
  description:
    "結婚相談所比較ネット（運営：株式会社じげん）の口コミ・評判と資料一括請求の仕組みを、公式サイトで確認しました。請求できる相談所18社の一覧、資料請求後の電話連絡、婚活支援金最大10万円の条件を整理しています。",
  alternates: { canonical: "/review/kekkon-hikaku-net/" },
};

// 公式トップ「当サービスでご紹介する優良な結婚相談所」のロゴ（alt）を掲載順に書き出し（2026-12-03）。
// review は当サイトにレビューがある社のみ（料金は data/fees.ts を参照）
const listed: { name: string; review?: string }[] = [
  { name: "ツヴァイ", review: "zwei" },
  { name: "フィオーレ", review: "fiore" },
  { name: "マリッジクラブ ウィッシュ" },
  { name: "アルファライフ" },
  { name: "結婚相談所・成立所ベルバンク" },
  { name: "結婚相談所 for M" },
  { name: "ムスベル", review: "musbell" },
  { name: "結婚相談所 はなえる（はな婚）" },
  { name: "株式会社スマイルモーメント" },
  { name: "WeBCon" },
  { name: "良縁の大進" },
  { name: "エクセレンス青山", review: "excellence-aoyama" },
  { name: "デュオブライダル" },
  { name: "サンマリエ", review: "sunmarie" },
  { name: "リングベル", review: "ringbell" },
  { name: "仲人協会" },
  { name: "オンライン結婚相談所naco-do", review: "naco-do" },
  { name: "パートナーエージェント", review: "partner-agent" },
];
const reviewed = listed.filter((l) => l.review);

const faqs = [
  {
    q: "結婚相談所比較ネットの口コミ・評判はどうですか？",
    a: "当サイトのウェブ検索（2026年12月17日）では、資料請求サービスとしての結婚相談所比較ネットについて、口コミサイトに投稿された口コミは見つかりませんでした。Yahoo!知恵袋には2025年6月の質問が1件あり、請求後の電話について「確認の連絡はあったが無理な勧誘はなかった」という趣旨と「営業電話がかかってくる」という趣旨の回答がついています。資料請求後に相談所から電話がかかることは公式FAQにも記載されているため、電話を受けたくない場合の対応（下記）をあわせてご確認ください。",
  },
  {
    q: "結婚相談所比較ネットの運営会社はどこですか？",
    a: "公式サイトのフッターの会社概要は株式会社じげん（東京都港区虎ノ門3-4-8、東証プライム上場・証券コード3679）の会社概要ページにつながっており、著作権表記も「ZIGExN Co., Ltd.」です（2026年12月28日確認）。同社は求人・不動産・引越し・エネルギーなどの比較サイトも運営しています。",
  },
  {
    q: "資料請求すると電話がかかってきますか？",
    a: "公式FAQでは、住所の確認や資料到着の確認のために電話をする場合があり、入会の勧誘ではないと説明されています。家族に知られたくない場合は自分の携帯電話番号を入力すること、連絡を止めたい場合は連絡が来た際に各相談所へ利用停止を伝えることが案内されています。個人情報の削除も、本人から各相談所へ依頼する方式です（2026年12月28日確認）。",
  },
  {
    q: "何社まで資料請求できますか？",
    a: "公式FAQでは「1回の資料請求で最大5社」と記載され、トップページでは地域などから「3〜6社を厳選してご紹介」と記載されています。対象の相談所数もトップページ内で「厳選大手17社」「厳選大手18社」の両方の表記があり、ロゴは18社分が掲載されています（2026年12月28日確認）。実際に選べる社数は、請求フォームでお住まいの地域などを入力した時点の表示でご確認ください。",
  },
  {
    q: "家族に知られずに資料を受け取れますか？",
    a: "公式サイトでは、デジタルパンフレットに対応している相談所は入力したメールアドレスに届き、対応していない相談所の資料は相談所名のない無記名封筒で送ると案内されています。公式FAQでは、社名の記載がない封筒は請求フォームで選択する方式とされているため、請求時に選択欄をご確認ください（2026年12月28日確認）。",
  },
  {
    q: "資料請求では何を入力しますか？",
    a: "請求フォームの最初の画面で入力するのは、生年月日と性別です（2026年12月28日に画面を確認）。公式サイトでは、その後に職業などを選び、資料を取り寄せたい相談所を選ぶ流れと案内されています。資料の発送と確認のため、住所・電話番号・メールアドレスも必要です。電話番号に不備があると資料を発送できない場合があるとされています。",
  },
  {
    q: "婚活支援金最大10万円はどのような条件ですか？",
    a: "公式ページ（2026年12月28日確認）では、対象月に初めて結婚相談所比較ネット経由で資料請求または無料カウンセリング予約をし、請求日から3か月以内にその相談所へ入会、入会から1か月以内に入会申請、3か月活動後に申請した方に3万円、成婚退会後の成婚レポートの回答・申請で最大7万円（顔写真の掲載可否で金額が変わる）と記載されています。入会契約書と活動証明の画像の提出、アンケート回答の匿名公開への同意が条件で、以前にその相談所へ直接問い合わせていた場合は対象外です。支援金は相談所ではなく運営会社から支払われます。月ごとに募集ページが分かれており、2026年12月1日〜31日の申込み分と、2027年1月1日〜31日の申込み分が案内されています。金額と主な条件は同じです。",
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
    { "@type": "ListItem", position: 2, name: "結婚相談所比較ネットの口コミ・評判", item: "https://mu-su-bi-ba.com/review/kekkon-hikaku-net/" },
  ],
};

const H2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const P = "text-sm text-[#2C2C2C]/80 leading-relaxed mb-4";
const NOTE = "text-xs text-[#2C2C2C]/55 leading-relaxed";
const TD = "p-3 border-b border-[#E5DCCF] align-top leading-relaxed";

export default function KekkonHikakuNetReview() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "口コミ・評判", href: "/" }, { name: "結婚相談所比較ネット" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所比較ネットの口コミ・評判｜資料一括請求の仕組みと注意点
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CAMPAIGN_CHECKED}（婚活支援金の対象期間を2027年1月分に更新。そのほかの内容は{CHECKED}に<a href={`${SITE}/`} target="_blank" rel="noopener noreferrer" className="underline">公式サイト</a>で確認）／当ページは提携広告（PR）を含みます</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />結婚相談所比較ネットの評判の要点
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>どのようなサービスか</strong>：複数の結婚相談所のパンフレットを無料で一括請求できるサイトです。運営は東証プライム上場の<strong>株式会社じげん</strong>で、公式には「サービス開始から18年間」と記載されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>請求できる相談所</strong>：公式トップのロゴは<strong>18社</strong>で、うち8社は当サイトでもレビューを掲載しています（<a href="#companies" className="underline text-[#A08447]">一覧</a>）。IBJメンバーズ・オーネットなど、掲載されていない大手もあります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>口コミ・評判</strong>：口コミサイトへの投稿は確認できず、Q&Aサイトに質問が1件ありました。主な関心は請求後の電話で、公式FAQでも<strong>相談所から確認の電話がある場合がある</strong>と案内されています（<a href="#points" className="underline text-[#A08447]">良い点・注意点</a>）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>適している方</strong>：結婚相談所を数社に絞る前に、料金表やキャンペーンを資料で見比べたい方に適しています。2027年1月中の請求は、入会・3か月活動などの条件を満たすと婚活支援金（最大10万円）の対象になります。</span></li>
          </ul>
          <p className={`${NOTE} mt-4`}>※本ページの内容は公式サイトの表記にもとづきます（{CHECKED}確認）。ご利用前に、公式サイトにて最新情報をご確認ください。</p>
        </div>

        <section className="mb-12">
          <h2 className={H2}>結婚相談所比較ネットの基本情報</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["サービス内容", "結婚相談所の資料（パンフレット）の一括請求・無料カウンセリング予約"],
                  ["料金", "無料（会費・資料手配費なし）"],
                  ["運営会社", "株式会社じげん（東京都港区虎ノ門3-4-8・東証プライム 証券コード3679）"],
                  ["入力項目", "最初の画面は生年月日・性別。続いて職業などを選択し、相談所を選ぶ。住所・電話番号・メールアドレスも必要"],
                  ["対象年齢", "20〜79歳（資料請求・入会とも）"],
                  ["受け取り方", "デジタルパンフレットはメールで届く。非対応の相談所は無記名封筒で郵送（FAQでは、社名のない封筒は請求フォームで選択と記載）"],
                  ["請求できる社数", "FAQでは1回最大5社。トップでは地域などから3〜6社を厳選と記載"],
                  ["掲載基準（公式記載）", "マル適マーク・Pマークなどを審査し通過した相談所を掲載。1社ずつ訪問・利用者へのヒアリングを行っている"],
                  ["複数社への請求の割合（公式記載）", "当サイト経由の約97%が複数社への資料請求"],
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
            出典：<a href={`${SITE}/`} target="_blank" rel="noopener noreferrer" className="underline">結婚相談所比較ネット 公式トップ</a>／<a href={`${SITE}/faq`} target="_blank" rel="noopener noreferrer" className="underline">よくある質問</a>／<a href="https://zigexn.co.jp/about/company" target="_blank" rel="noopener noreferrer" className="underline">株式会社じげん 会社概要</a>（{CHECKED}確認）。掲載基準と97%の数値は公式の記載で、当サイトでは検証していません。
          </p>
        </section>

        <section className="mb-12" id="points">
          <h2 className={H2}>結婚相談所比較ネットの良い点と注意点</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <div className="border border-[#E5DCCF] rounded-xl p-5">
              <p className="text-sm font-medium text-[#A08447] mb-2">良い点</p>
              <ul className="space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed list-disc pl-5">
                <li>会費・資料手配費がかからず、1回で最大5社に請求できる</li>
                <li>デジタルパンフレット対応の相談所は、メールで届いた資料をすぐに確認できる</li>
                <li>郵送の場合も、社名の記載がない封筒を選べる</li>
                <li>条件を満たすと、婚活支援金（最大10万円）の対象になる</li>
              </ul>
            </div>
            <div className="border border-[#E5DCCF] rounded-xl p-5">
              <p className="text-sm font-medium text-[#A08447] mb-2">注意点</p>
              <ul className="space-y-1.5 text-sm text-[#2C2C2C]/80 leading-relaxed list-disc pl-5">
                <li>電話番号の入力が必要で、住所や資料到着の確認のため電話がある場合がある</li>
                <li>連絡の停止や個人情報の削除は、請求した各相談所へ本人が依頼する</li>
                <li>IBJメンバーズ・オーネットなど、掲載されていない大手がある</li>
                <li>先に相談所へ直接問い合わせていると、婚活支援金の対象外になる</li>
              </ul>
            </div>
          </div>
          <p className={P}>
            電話を減らしたい場合は、請求先を本当に比較したい2〜3社に絞り、最初の電話で「資料を確認してからこちらで連絡する」と伝える方法があります。公式FAQでも、不要の旨を伝えればそれ以上の連絡はなくなると説明されています。
          </p>
          <p className={NOTE}>出典：<a href={`${SITE}/`} target="_blank" rel="noopener noreferrer" className="underline">公式トップ</a>・<a href={`${SITE}/faq`} target="_blank" rel="noopener noreferrer" className="underline">よくある質問</a>・<a href={`${SITE}/intro/campaign`} target="_blank" rel="noopener noreferrer" className="underline">婚活支援金について</a>（{CHECKED}確認）。請求先を絞る方法は当サイトの提案です。</p>
        </section>

        <section className="mb-12" id="companies">
          <h2 className={H2}>資料を請求できる結婚相談所18社と、当サイトのレビュー</h2>
          <p className={P}>
            公式トップの「当サービスでご紹介する優良な結婚相談所」に掲載されたロゴを、掲載順に書き出しました。当サイトでレビューを掲載している8社は、公式サイトで確認した料金を並べています。資料が届く前に料金の目安をつかんでおくと、資料の比較がしやすくなります。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  <th className="text-left p-3 border-b border-[#E5DCCF]">相談所（掲載順）</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">月会費（当サイト確認値・税込）</th>
                  <th className="text-left p-3 border-b border-[#E5DCCF]">初期費用・成婚料</th>
                </tr>
              </thead>
              <tbody>
                {listed.map((l) => {
                  const f = l.review ? feeOf(l.review) : null;
                  return (
                    <tr key={l.name}>
                      <td className={TD}>{l.review ? <Link href={`/review/${l.review}/`} className="text-[#A08447] underline">{l.name}の口コミ・評判</Link> : l.name}</td>
                      <td className={TD}>{f ? f.monthlyText : "－（当サイト未掲載）"}</td>
                      <td className={TD}>{f ? `${f.initialText}（${feeCheckedOn(l.review!)}確認）` : "－"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>
            ※相談所名は公式トップのロゴ画像の代替テキストの表記です（{CHECKED}確認）。ページ内には「厳選大手17社」「厳選大手18社」の両方の表記があり、実際に請求できる相談所はお住まいの地域などで変わります。当サイト掲載の{reviewed.length}社の料金は、各社の公式料金ページで確認した値です（確認日は各行に記載）。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>結婚相談所比較ネットの口コミ・評判の掲載状況</h2>
          <p className={P}>
            当サイトのウェブ検索（{SEARCH_CHECKED}）では、資料請求サービスとしての結婚相談所比較ネットについて、口コミサイトに投稿された口コミは見つかりませんでした。同サイトには相談所ごとの「クチコミ比較」ページがありますが、これは各結婚相談所に対する口コミで、資料請求サービス自体の評判ではありません。
          </p>
          <p className={P}>
            Q&Aサイトでは、<a href="https://detail.chiebukuro.yahoo.co.jp/qa/question_detail/q14316483929" target="_blank" rel="noopener noreferrer nofollow" className="text-[#A08447] underline">Yahoo!知恵袋の質問</a>が1件見つかりました（2025年6月19日投稿・回答3件・{SEARCH_CHECKED}確認）。質問の中心は電話営業と個人情報の扱いです。回答のうち1件は、請求後に確認の連絡はあったものの無理な勧誘はなかったという内容、別の1件は、請求した相談所から営業の電話がかかってくるという内容でした。回答には運営会社を別の会社と説明する誤りも含まれるため、個別の体験としてではなく、電話を気にする方が多いことを示す例として紹介しています。
          </p>
          <p className={P}>
            利用前に把握しておきたい点として、公式FAQには次の内容が記載されています。
          </p>
          <ul className="space-y-2 text-sm text-[#2C2C2C]/80 leading-relaxed mb-4">
            <li>・資料請求には電話番号の入力が必要で、住所確認・到着確認のために相談所から電話がある場合があります。</li>
            <li>・電話やメールを止めたい場合、個人情報を削除したい場合は、本人から各相談所へ依頼します。</li>
            <li>・メールのみ、またはWeb上だけでの資料閲覧には対応していません（デジタルパンフレット対応社を除く）。</li>
            <li>・誤って請求した場合は、問い合わせフォームから連絡すると各相談所へ送付停止を依頼してもらえます。</li>
          </ul>
          <p className={NOTE}>出典：<a href={`${SITE}/faq`} target="_blank" rel="noopener noreferrer" className="underline">結婚相談所比較ネット よくある質問</a>（{CHECKED}確認）。</p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>婚活支援金（最大10万円）の条件</h2>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
              <tbody>
                {[
                  ["対象期間", "2027年1月1日〜1月31日に資料請求か無料カウンセリング予約をした方（募集ページは月ごとに分かれています。2026年12月分の条件は、公式の「過去のキャンペーン情報」に掲載されています）"],
                  ["【A】3万円", "請求日から3か月以内にその相談所へ入会し、1か月以内に入会申請、3か月活動後に申請（資料請求日から7か月以内）"],
                  ["【B】最大7万円", "成婚退会後に成婚レポートを回答・申請（顔写真の掲載可否で金額が変わる）"],
                  ["主な条件", "入会した相談所への初回の問い合わせであること／入会契約書・活動証明の画像の提出／アンケート回答の匿名公開への同意"],
                  ["支払い", "相談所ではなく運営会社から、申請月から3か月以内に銀行振込"],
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
            出典：<a href={`${SITE}/intro/campaign`} target="_blank" rel="noopener noreferrer" className="underline">婚活支援金について（2027年1月分・2026年12月25日更新）</a>／<a href={`${SITE}/intro/campaign-202612`} target="_blank" rel="noopener noreferrer" className="underline">2026年12月分（過去のキャンペーン情報）</a>（1月分は{CAMPAIGN_CHECKED}、12月分は{CHECKED}確認）。当選しなかった方への通知はないとされています。期間・金額は変わることがあるため、請求前に公式ページでご確認ください。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>資料一括請求と、ほかの選び方の使い分け</h2>
          <p className={P}>
            資料一括請求は、料金表やキャンペーンを手元で見比べたい方に適しています。一方、資料だけでは担当者との相性やサポートの細かな違いは分かりにくいため、候補を2〜3社に絞った段階で各社の無料相談を受けると判断しやすくなります。第三者に相談しながら選びたい場合は、相談所選びを無料で相談できる<Link href="/review/minaoshi-madoguchi/" className="text-[#A08447] underline">結婚相談所はじめての窓口</Link>という方法もあります。
          </p>
          <p className={P}>
            仲人型とデータマッチング型の違いは<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">結婚相談所の選び方</Link>、初期費用・月会費・成婚料の相場は<Link href="/knowledge/cost/" className="text-[#A08447] underline">料金相場</Link>で整理しています。
          </p>
        </section>

        <section className="mb-12">
          <h2 className={H2}>類似サービス「婚活・結婚おうえんネット」との違い</h2>
          <p className={P}>
            名称や仕組みが似た資料一括請求サービスに「婚活・結婚おうえんネット」があります。運営会社が異なる別のサービスのため、両方の公式サイトの記載を並べました。
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
              <thead>
                <tr className="bg-[#FAF7F2]">
                  {["項目", "結婚相談所比較ネット", "婚活・結婚おうえんネット"].map((h) => <th key={h} className="text-left p-3 border-b border-[#E5DCCF]">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  ["運営会社", "株式会社じげん（東証プライム上場）", "パスクリエイト株式会社（2008年11月設立）"],
                  ["利用料金", "無料", "無料"],
                  ["相談所の数（公式の表記）", "厳選大手17社・18社（ロゴは18社）", "厳選18社"],
                  ["対象年齢", "20〜79歳", "20歳以上（上限なし）"],
                  ["資料の受け取り", "デジタルパンフレット（メール）または郵送", "郵送（結婚相談所と分からない封筒）"],
                  ["電話での請求", "公式FAQに記載なし", "可能（平日9:30〜18:00・通話無料）"],
                  ["請求後の電話", "住所・到着の確認で電話がある場合あり", "資料送付の確認で電話がある場合あり"],
                ].map((r) => (
                  <tr key={r[0]}>
                    <th className={`${TD} text-left bg-[#FAF7F2] font-medium`}>{r[0]}</th>
                    <td className={TD}>{r[1]}</td>
                    <td className={TD}>{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className={NOTE}>出典：<a href={`${SITE}/faq`} target="_blank" rel="noopener noreferrer" className="underline">結婚相談所比較ネット よくある質問</a>／婚活・結婚おうえんネット <a href="https://www.kekkon-ouen.net/faq" target="_blank" rel="noopener noreferrer" className="underline">よくある質問</a>・<a href="https://www.kekkon-ouen.net/company" target="_blank" rel="noopener noreferrer" className="underline">会社概要</a>（{CHECKED}確認）。両サービスに共通して掲載されている相談所もあり、同じ相談所へ重複して請求すると婚活支援金の対象外になる場合があります。</p>
        </section>

        <A8Banner ad="hikakunet" />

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
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">料金比較（確認日記載）</Link>
            <Link href="/compare/cheap/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">安い結婚相談所の1年総額</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/review/minaoshi-madoguchi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">見直しの窓口・はじめての窓口の評判</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={H2}>出典</h2>
          <ul className="space-y-2 text-xs text-[#2C2C2C]/65 leading-relaxed">
            <li>・結婚相談所比較ネット 公式サイト「トップ」「よくある質問」「婚活支援金について」（kekkon.kuraveil.jp・{CHECKED}確認）</li>
            <li>・株式会社じげん「会社概要・アクセス」（zigexn.co.jp・{CHECKED}確認）</li>
            <li>・掲載8社の料金：各社の公式料金ページ（当サイトの各レビューに出典と確認日を記載）</li>
            <li>・婚活・結婚おうえんネット 公式サイト「トップ」「よくある質問」「会社概要」（kekkon-ouen.net・{CHECKED}確認）</li>
            <li>・第三者の口コミの掲載状況：当サイトによるウェブ検索（{SEARCH_CHECKED}）</li>
          </ul>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

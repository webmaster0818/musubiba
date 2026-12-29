import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「オーネットスーペリア 料金」。オーネットが運営する45歳以上向けサービス「スーペリア」の料金・入会資格・店舗を、
// 2026-12-19 に当サイトが公式サイトを直接取得して確認したもの（推測で埋めていない）。原本は /tmp/kw1219n2-mu/onet-superior/ に保存。
//
// ■ スーペリア公式（superior.onet.co.jp）
// ・料金・入会案内 https://superior.onet.co.jp/fee/ 〈料金〉入会金33,000円(税抜30,000円)・月会費12,100円(税抜11,000円)・紹介書 毎月2名まで・ご成婚料はいただいておりません
//   〈オプションサービス〉イベント・パーティー 約3,300円(税込)～／お引き合わせ 1回ごと5,500円(税抜5,000円)／プロフィールフォト制作 18,700円～(税抜17,000円～)
//   〈お支払い方法〉〈クーリング・オフ〉8日以内〈中途解約〉会員登録日の前日まで：違約金3万円を除き返金／会員登録日以降：前払い料金からの返金なし
//   〈ご入会資格〉独身（独身証明書）・男性は45歳以上で定職・定収入・女性は45歳以上・活動は関東・関西・東海
// ・よくある質問 https://superior.onet.co.jp/faq/ 〈会員期間〉登録日より1年間・自動更新・入会金や更新料は不要〈支払い方法〉入会金は現金一括・クレジットカード・振込み／月会費は27日に自動引き落とし
//   〈中途解約〉解約・退会後に月会費は発生しない〈入会資格〉日本在住・再婚の方も入会可〈店舗〉東日本（オーネット銀座店併設）・西日本（大阪梅田店併設）・東海（名古屋店併設）のみ
//   〈スーペリアとオーネットの違い〉スーペリアは男女45歳以上、オーネットは男女20歳以上
// ・お引き合わせ https://superior.onet.co.jp/service/matchmaking/ 、店舗 https://superior.onet.co.jp/branch/east.html ・west.html ・tokai.html（住所・定休日 火曜日・金曜日）
//
// ■ 通常のオーネット https://onet.co.jp/service/entry/ （税込。入会時お支払い費用 99,000／129,800／143,000円、月会費 13,200／20,790／24,200円、
//   交際サポート料27,500円＝オーネット会員同士で本交際に進んだ際、成婚料220,000円＝IBJ会員と成婚した場合のみ・オーネット会員同士は0円）
//   入会資格 20歳以上 https://onet.co.jp/service/qa/
// ■ 茜会 https://www.akanekai.co.jp/price/ （税込。東日本：イベントプラン66,000円・3,300円、プラン01 66,000円・7,700円、プラン02 66,000円・11,000円、成婚料無料。
//   「プランW（60才以上女性限定）」は display:none で非表示のため除外。「自分で選べるプラン」は別ページのため対象外。
//   西日本：スタンダード 入会金・登録費66,000円（初回パーソナルサポート費を利用すると126,500円）・月会費18,700円・成立費220,000円／プレミアム 入会時支払い総額334,400円・管理費5,500円・成立費なし）
//   年齢 https://www.akanekai.co.jp/faq/ （西日本は男性50歳以上・女性45歳以上）
//
// ■ 当サイトによる計算（1年総額＝入会時の費用＋月会費×12＋成婚時の費用。/knowledge/cost/ と同じ式）
// ・スーペリア：33,000＋12,100×12＝178,200円。お引き合わせ6回で＋33,000＝211,200円、12回で＋66,000＝244,200円。2年：33,000＋12,100×24＝323,400円
// ・オーネット：アクティブ 99,000＋13,200×12＝257,400円＋27,500＝284,900円／＋220,000＝477,400円。スタンダード 129,800＋20,790×12＝379,280円＋27,500＝406,780円／＋220,000＝599,280円。
//   プレステージ 143,000＋24,200×12＝433,400円＋27,500＝460,900円／＋220,000＝653,400円
// ・茜会：東日本 105,600／158,400／198,000円、西日本 スタンダード 66,000＋18,700×12＋220,000＝510,400円、プレミアム 334,400＋5,500×12＝400,400円
// ・全国：/knowledge/cost/ の24社（data/fees.ts）のうち1年総額を計算できる22社の中央値399,200円（125,400〜807,400円）。399,200−178,200＝221,000円、178,200÷399,200＝44.6%
//   元の行は fees24-1year.csv、比較表の元の行は compare-1year.csv

const CHECKED = "2026年12月19日";
const SUP_FEE_URL = "https://superior.onet.co.jp/fee/";
const SUP_FAQ_URL = "https://superior.onet.co.jp/faq/";
const SUP_OMIAI_URL = "https://superior.onet.co.jp/service/matchmaking/";
const SUP_BRANCH_URL = "https://superior.onet.co.jp/branch/";
const SUP_EAST_URL = "https://superior.onet.co.jp/branch/east.html";
const SUP_WEST_URL = "https://superior.onet.co.jp/branch/west.html";
const SUP_TOKAI_URL = "https://superior.onet.co.jp/branch/tokai.html";
const ONET_ENTRY_URL = "https://onet.co.jp/service/entry/";
const ONET_QA_URL = "https://onet.co.jp/service/qa/";
const AKANE_PRICE_URL = "https://www.akanekai.co.jp/price/";
const AKANE_FAQ_URL = "https://www.akanekai.co.jp/faq/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

const INITIAL = 33000;
const MONTHLY = 12100;
const HIKIAWASE = 5500;
const MEDIAN_24 = 399200;
const oneYear = INITIAL + MONTHLY * 12; // 178,200

// スーペリアの料金（公式「料金・入会案内」・税込）
const feeRows = [
  { item: "入会金", fee: "33,000円（税抜30,000円）", note: "入会時に1回。現金一括払い・クレジットカード（よくある質問では振込みも可）" },
  { item: "月会費", fee: "12,100円（税抜11,000円）", note: "紹介書（写真付きプロフィール）が毎月2名までマイページに届きます。当月分を毎月27日に口座から自動引き落とし" },
  { item: "成婚料", fee: "なし", note: "公式に「ご成婚料はいただいておりません」と記載" },
  { item: "更新料", fee: "なし", note: "会員期間は登録日から1年間の自動更新。更新時に入会金・更新料は不要" },
  { item: "お引き合わせ（お見合い）", fee: "1回5,500円（税抜5,000円）", note: "有料オプション。担当アドバイザーがお見合いを設定" },
  { item: "イベント・パーティー", fee: "約3,300円〜", note: "有料オプション。会員限定の体験型イベント" },
  { item: "プロフィールフォト制作", fee: "18,700円〜（税抜17,000円〜）", note: "有料オプション" },
];

// スーペリアの1年・2年の総額（当サイトによる計算）
const totalRows = [
  { pattern: "基本サービスのみ（1年）", calc: "33,000円＋12,100円×12か月", total: oneYear },
  { pattern: "お引き合わせを6回利用（1年）", calc: "178,200円＋5,500円×6回", total: oneYear + HIKIAWASE * 6 },
  { pattern: "お引き合わせを毎月1回利用（1年）", calc: "178,200円＋5,500円×12回", total: oneYear + HIKIAWASE * 12 },
  { pattern: "基本サービスのみ（2年）", calc: "33,000円＋12,100円×24か月（更新料なし）", total: INITIAL + MONTHLY * 24 },
];

type CompareRow = {
  name: string;
  plan: string;
  age: string;
  initial: number;
  monthly: number;
  extra: number;
  extraLabel: string;
  url: string;
};

// 1年総額の比較（各社公式・税込、2026-12-19確認。合計は当サイトによる計算）
const compareRows: CompareRow[] = [
  { name: "オーネット スーペリア", plan: "基本サービス（紹介書 毎月2名まで）", age: "男女45歳以上", initial: 33000, monthly: 12100, extra: 0, extraLabel: "成婚料なし", url: SUP_FEE_URL },
  { name: "オーネット", plan: "アクティブ（オーネット会員と成婚）", age: "20歳以上", initial: 99000, monthly: 13200, extra: 27500, extraLabel: "交際サポート料27,500円（成婚料0円）", url: ONET_ENTRY_URL },
  { name: "オーネット", plan: "アクティブ（IBJ会員と成婚）", age: "20歳以上", initial: 99000, monthly: 13200, extra: 220000, extraLabel: "成婚料220,000円", url: ONET_ENTRY_URL },
  { name: "オーネット", plan: "スタンダード（オーネット会員と成婚）", age: "20歳以上", initial: 129800, monthly: 20790, extra: 27500, extraLabel: "交際サポート料27,500円（成婚料0円）", url: ONET_ENTRY_URL },
  { name: "オーネット", plan: "スタンダード（IBJ会員と成婚）", age: "20歳以上", initial: 129800, monthly: 20790, extra: 220000, extraLabel: "成婚料220,000円", url: ONET_ENTRY_URL },
  { name: "オーネット", plan: "プレステージ・招待制（IBJ会員と成婚）", age: "20歳以上", initial: 143000, monthly: 24200, extra: 220000, extraLabel: "成婚料220,000円", url: ONET_ENTRY_URL },
  { name: "茜会（東日本）", plan: "プラン01（定期紹介 1名/月）", age: "年齢制限の記載なし", initial: 66000, monthly: 7700, extra: 0, extraLabel: "成婚料なし", url: AKANE_PRICE_URL },
  { name: "茜会（東日本）", plan: "プラン02（定期紹介 2名/月）", age: "年齢制限の記載なし", initial: 66000, monthly: 11000, extra: 0, extraLabel: "成婚料なし", url: AKANE_PRICE_URL },
  { name: "茜会（西日本）", plan: "スタンダード", age: "男性50歳以上・女性45歳以上", initial: 66000, monthly: 18700, extra: 220000, extraLabel: "成立費220,000円", url: AKANE_PRICE_URL },
  { name: "茜会（西日本）", plan: "プレミアム", age: "男性50歳以上・女性45歳以上", initial: 334400, monthly: 5500, extra: 0, extraLabel: "成立費なし", url: AKANE_PRICE_URL },
];

const branchRows = [
  { name: "スーペリア東日本", place: "オーネット銀座店に併設（東京都中央区銀座2-5-14 銀座マロニエビル8階）", access: "地下鉄「銀座駅」・JR「有楽町駅」から徒歩5分", url: SUP_EAST_URL },
  { name: "スーペリア西日本", place: "オーネット大阪梅田店に併設（大阪市北区大深町3-1 グランフロント大阪タワーB 11階）", access: "JR「大阪駅」から徒歩7分", url: SUP_WEST_URL },
  { name: "スーペリア東海", place: "オーネット名古屋店に併設（名古屋市中村区名駅4-5-28 桜通豊田ビル5階）", access: "「名古屋駅」から徒歩5分", url: SUP_TOKAI_URL },
];

const TITLE = "オーネットスーペリアの料金｜入会金33,000円・月会費12,100円、1年総額178,200円を他社と比較";

export const metadata: Metadata = {
  title: TITLE,
  description:
    "オーネットスーペリア（45歳以上が対象）の料金は入会金33,000円・月会費12,100円（税込）で、成婚料はかかりません。1年総額178,200円を、通常のオーネット・茜会・当サイトが料金を確認した22社の中央値399,200円と計算式つきで比較しています。",
  alternates: { canonical: "/knowledge/onet-superior/" },
};

const faqs = [
  {
    q: "オーネットスーペリアの料金はいくらですか？",
    a: `公式サイトの料金（税込・${CHECKED}確認）は、入会金33,000円、月会費12,100円です。成婚料と更新料はかかりません。お見合いにあたる「お引き合わせ」は1回5,500円、イベント・パーティーは約3,300円から、プロフィールフォト制作は18,700円からの有料オプションです。`,
  },
  {
    q: "1年間活動するといくらかかりますか？",
    a: "オプションを使わない場合、入会金33,000円＋月会費12,100円×12か月＝178,200円です（当サイトによる計算）。お引き合わせを毎月1回利用すると5,500円×12回が加わり、244,200円となります。2年目は更新料がかからないため、2年間の合計は33,000円＋12,100円×24か月＝323,400円です。",
  },
  {
    q: "通常のオーネットとスーペリアはどちらが安いですか？",
    a: "1年総額では、スーペリアの178,200円に対し、通常のオーネットのアクティブプランは入会時費用99,000円＋月会費13,200円×12か月＝257,400円で、オーネット会員と交際に進むと交際サポート料27,500円、IBJ会員と成婚すると成婚料220,000円が加わります（当サイトによる計算）。一方、毎月の紹介人数や出会いの方法は通常のオーネットのほうが多く、公式もスーペリアを「自分のペースでゆっくりと探したい方、リーズナブルに活動したい方」向けと説明しています。",
  },
  {
    q: "入会できる年齢と条件を教えてください。",
    a: "公式の入会資格は、独身であること（独身証明書を提出）、男女とも45歳以上であること、男性は定職・定収入があることです。再婚の方も入会でき、年金受給者は年金受給証明書などを収入の証明書類として提出できます。活動地域は関東・関西・東海と案内されています。",
  },
  {
    q: "途中で解約した場合、お金は戻りますか？",
    a: "入会契約日から8日以内は、書面の通知によるクーリング・オフで支払い済みの料金が全額返金されます。8日経過後から会員登録日の前日までの解約は、違約金3万円を除いた支払い済み料金が返金されます。会員登録日以降は、前払い料金からの返金はありません。月会費は当月分の引き落としのため、退会後の月会費は発生しません。",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description:
    "オーネットが運営する45歳以上向けサービス「スーペリア」の入会金・月会費・オプション料金、入会資格、店舗を公式情報で整理し、1年総額を通常のオーネット・茜会・全国の結婚相談所と比較しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-19",
  dateModified: "2026-12-19",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/onet-superior/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "オーネットスーペリアの料金", item: "https://mu-su-bi-ba.com/knowledge/onet-superior/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const num = "px-4 py-3 text-[#2C2C2C]/75 text-right whitespace-nowrap tabular-nums";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const sec = "mb-12 w-full min-w-0";

export default function KnowledgeOnetSuperior() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "オーネットスーペリアの料金" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          オーネットスーペリアの料金｜入会金・月会費・オプションと1年総額の比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（料金・入会資格・店舗は、同日にスーペリア・オーネット・茜会の公式サイトで確認。総額と差額は当サイトによる計算）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />入会金33,000円・月会費12,100円で、成婚料はかかりません
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>料金（税込）</strong>：入会金<strong>33,000円</strong>、月会費<strong>12,100円</strong>です。成婚料・更新料はなく、お見合いにあたる「お引き合わせ」は1回5,500円の有料オプションです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>1年総額</strong>：オプションなしで<strong>178,200円</strong>（33,000円＋12,100円×12）です。当サイトが料金を確認した全国の結婚相談所の1年総額の中央値399,200円より、221,000円低い水準です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>対象</strong>：男女とも<strong>45歳以上</strong>の独身の方で、再婚の方も入会できます。店舗は銀座・大阪梅田・名古屋の3か所（いずれもオーネットの店舗に併設）で、活動地域は関東・関西・東海です。</span></li>
          </ul>
        </div>

        <section className={sec}>
          <h2 className={h2}>オーネットスーペリアの料金一覧（公式・税込）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              スーペリアは、結婚相談所のオーネット（株式会社オーネット）が運営する45歳以上向けのサービスです。料金は入会金と月会費で構成され、そのほかは利用した分だけ支払う有料オプションです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>項目</th>
                    <th className={th}>金額（税込）</th>
                    <th className={th}>内容・条件</th>
                  </tr>
                </thead>
                <tbody>
                  {feeRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.item}</td>
                      <td className={`${td} whitespace-nowrap`}>{r.fee}</td>
                      <td className={cell}>{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              月会費に含まれる基本サービスは、希望条件を考慮した写真付きプロフィール「紹介書」を毎月2名まで受け取れるものです。紹介書から相手と会う場合、お引き合わせの料金はかかりません。お引き合わせは、担当アドバイザーが相手の希望を確認して日程調整まで行う方法で、イベントで出会った相手ともう一度話したい場合にも利用できると案内されています。
            </p>
            <p>
              料金ページでは、通常のオーネットにある「交際サポート料」や「成婚料」に相当する項目は記載されていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：スーペリア「<a href={SUP_FEE_URL} {...ext}>料金・入会案内</a>」「<a href={SUP_FAQ_URL} {...ext}>よくある質問</a>」「<a href={SUP_OMIAI_URL} {...ext}>お引き合わせ</a>」（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>1年・2年活動した場合の総額</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>入会金・月会費に、お引き合わせの利用回数を加えた総額を当サイトで計算しました。イベント参加費と写真撮影の費用は、金額が回ごとに異なるため含めていません。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>利用のしかた</th>
                    <th className={th}>計算式</th>
                    <th className={`${th} text-right`}>総額</th>
                  </tr>
                </thead>
                <tbody>
                  {totalRows.map((r) => (
                    <tr key={r.pattern} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.pattern}</td>
                      <td className={cell}>{r.calc}</td>
                      <td className={num}>{yen(r.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              成婚料がないため、成婚した時点で追加の費用は発生しません。費用は活動した月数でほぼ決まり、1か月あたり12,100円ずつ増えます。2年目以降も入会金・更新料はかからないと公式のよくある質問に記載されています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：スーペリア「<a href={SUP_FEE_URL} {...ext}>料金・入会案内</a>」「<a href={SUP_FAQ_URL} {...ext}>よくある質問</a>」〈会員期間はどのくらいですか？〉（{CHECKED}確認）。総額は当サイトによる計算です。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>通常のオーネット・茜会との1年総額の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              45歳以上の方が選べるサービスとして、通常のオーネット（20歳以上が対象）と、中高年向けの結婚相談所である茜会の料金を各社の公式サイトで確認し、同じ式（入会時の費用＋月会費×12か月＋成婚時の費用）で1年総額を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>サービス・プラン</th>
                    <th className={th}>対象年齢</th>
                    <th className={`${th} text-right`}>入会時</th>
                    <th className={`${th} text-right`}>月会費</th>
                    <th className={th}>成婚時など</th>
                    <th className={`${th} text-right`}>1年総額</th>
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((r) => (
                    <tr key={`${r.name}-${r.plan}`} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>
                        <a href={r.url} {...ext}>{r.name}</a>
                        <br />
                        <span className="text-xs">{r.plan}</span>
                      </td>
                      <td className={cell}>{r.age}</td>
                      <td className={num}>{yen(r.initial)}</td>
                      <td className={num}>{yen(r.monthly)}</td>
                      <td className={cell}>{r.extraLabel}</td>
                      <td className={`${num} font-medium`}>{yen(r.initial + r.monthly * 12 + r.extra)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              <strong>通常のオーネットとの差</strong>：もっとも安いアクティブプランでも、入会時費用と月会費の1年分だけで257,400円となり、スーペリアより79,200円高くなります。オーネット会員と本交際に進むと交際サポート料27,500円、IBJ会員と成婚すると成婚料220,000円が加わります。一方で、通常のオーネットのアクティブプランは「両想いマッチング（紹介書）」が毎月6名、会員検索が毎月5名などと出会いの手段が多く、毎月2名までの紹介書が中心のスーペリアとは内容が異なります。
            </p>
            <p>
              <strong>茜会との差</strong>：茜会の東日本のプラン02（定期紹介 毎月2名・月会費11,000円）は、1年総額198,000円で、紹介人数が同じスーペリアより19,800円高くなります。入会時の費用は茜会が33,000円高く、月会費はスーペリアが1,100円高い構成です。茜会の西日本は東日本と料金体系が異なり、スタンダードプランには成立費220,000円がかかります。茜会の東日本のお見合い費用は5,500円で、スーペリアのお引き合わせと同額です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：<a href={SUP_FEE_URL} {...ext}>スーペリア「料金・入会案内」</a>、<a href={ONET_ENTRY_URL} {...ext}>オーネット「料金・プラン」</a>、<a href={ONET_QA_URL} {...ext}>オーネット「よくある質問」</a>、<a href={AKANE_PRICE_URL} {...ext}>茜会「コース・料金案内」</a>、<a href={AKANE_FAQ_URL} {...ext}>茜会「よくあるご質問」</a>（いずれも{CHECKED}確認、税込・割引適用前）。オーネットのプレステージプランは招待制です。茜会の西日本スタンダードは、初回パーソナルサポート費（60,500円）を利用しない場合の金額です。茜会の期間限定プランで公式ページに表示されていないもの、および「自分で選べるプラン」は含めていません。1年総額は当サイトによる計算です。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>全国の結婚相談所の1年総額と比べた位置</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトが公式サイトで料金を確認した結婚相談所24社のうち、1年総額を計算できる22社では、1年総額は125,400円〜807,400円、中央値は{yen(MEDIAN_24)}です（同じ式で計算）。スーペリアの{yen(oneYear)}は中央値より{yen(MEDIAN_24 - oneYear)}低く、中央値の約45%（178,200÷399,200＝44.6%）にあたります。
            </p>
            <p>
              22社と並べると、スーペリアより1年総額が低いのは、スマリッジ（125,400円）とセブン結婚相談所（177,400円）の2社です。ただし、22社には年齢を限定しない相談所が多く含まれ、サービスの内容も異なります。また、スマリッジは2026年11月19日から不正アクセスへの対応でサービスを停止していましたが、12月28日に公式サイトで再開を告知しています（12月29日確認）。各社の内訳は<Link href="/knowledge/cost/" className={linkCls}>結婚相談所の料金</Link>のページに掲載しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：当サイト「<Link href="/knowledge/cost/" className="underline">結婚相談所の料金を24社実査</Link>」の各社の料金（各社公式サイトで確認）。中央値・差額・割合は当サイトによる計算です。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>入会資格と店舗</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>年齢</strong>：男女とも45歳以上です（通常のオーネットは20歳以上）。上限の年齢は、確認したページに記載されていません。</li>
              <li><strong>独身の証明</strong>：本籍地の市区町村が発行する「独身証明書」の原本の提出が必須です。再婚の方も入会できます。</li>
              <li><strong>男性の条件</strong>：定職・定収入があることです。収入・職業を証明する書類は、年金受給者の場合、年金受給証明書や年金振込通知書などが認められています。</li>
              <li><strong>そのほかの提出書類</strong>：本人確認書類の写し、最終学歴を証明する書類、L版の写真です。</li>
              <li><strong>活動にはパソコンかスマートフォンが必要</strong>です。紹介書は個人専用のマイページに届き、郵送やメールでは送られません。</li>
            </ul>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>店舗</th>
                    <th className={th}>所在地</th>
                    <th className={th}>アクセス</th>
                  </tr>
                </thead>
                <tbody>
                  {branchRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}><a href={r.url} {...ext}>{r.name}</a></td>
                      <td className={cell}>{r.place}</td>
                      <td className={cell}>{r.access}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              3店舗とも営業開始は10時で、定休日は火曜日・金曜日です。公式のよくある質問では、店舗の近郊以外に住む方の入会を制限するものではないと案内されています。通常のオーネットの店舗は全国39店舗（公式「料金・プラン」ページの店舗一覧による）で、スーペリアを利用できる店舗はこのうち3店舗に限られます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：スーペリア「<a href={SUP_FEE_URL} {...ext}>料金・入会案内</a>」〈ご入会資格〉〈ご提出いただく書類〉、「<a href={SUP_FAQ_URL} {...ext}>よくある質問</a>」、「<a href={SUP_BRANCH_URL} {...ext}>店舗一覧</a>」と各店舗ページ、<a href={ONET_QA_URL} {...ext}>オーネット「よくある質問」</a>、<a href={ONET_ENTRY_URL} {...ext}>オーネット「料金・プラン」</a>（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>支払い方法と解約時の返金</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>支払い</strong>：入会金は現金一括払いまたはクレジットカード（よくある質問では振込みも可）。月会費とオプションは、当月分を毎月27日に口座から自動引き落としです。</li>
              <li><strong>クーリング・オフ</strong>：入会契約日から8日以内であれば、書面の通知により無条件で契約を解除でき、支払い済みの料金は全額返金されます。</li>
              <li><strong>8日経過後〜会員登録日の前日</strong>：違約金3万円を除いた支払い済みの料金が返金されます。</li>
              <li><strong>会員登録日以降</strong>：前払い料金からの返金はありません。解約・退会後に月会費は発生しません。</li>
            </ul>
            <p>
              通常のオーネットは、サービス提供開始後の中途解約で「提供済みサービスの対価相当額＋（2万円または契約残額の20%のいずれか低い額）」と定めており、スーペリアとは記載の方法が異なります。契約前に、書面で返金の条件をご確認ください。解約の一般的な決まりは<Link href="/knowledge/kaiyaku/" className={linkCls}>結婚相談所の解約</Link>のページでご説明しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">
              出典：スーペリア「<a href={SUP_FEE_URL} {...ext}>料金・入会案内</a>」〈お支払い方法〉〈クーリング・オフ〉〈中途解約〉、「<a href={SUP_FAQ_URL} {...ext}>よくある質問</a>」〈料金について〉、<a href={ONET_ENTRY_URL} {...ext}>オーネット「料金・プラン」</a>〈ご契約に関する注意事項〉（いずれも{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>スーペリアの会員数・男女比・成婚者数（公式サイトに数値の記載なし。通常のオーネットの会員数121,727人はスーペリア単独の数ではありません）</li>
              <li>イベント・パーティーの参加費の上限（公式の記載は「約3,300円〜」）</li>
              <li>入会金の割引やキャンペーン（スーペリアの料金ページに記載なし。通常のオーネットの「のりかえ割引」がスーペリアに適用されるかは記載なし）</li>
              <li>入会できる年齢の上限</li>
            </ul>
            <p>料金は改定される場合があります。ご利用前に、公式サイトまたは無料相談で最新の料金をご確認ください。</p>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/review/onet/" className={pill}>オーネットの料金と特徴</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/omiai-50dai/" className={pill}>お見合い 50代</Link>
            <Link href="/knowledge/50s/" className={pill}>50代の結婚相談所</Link>
            <Link href="/knowledge/senior/" className={pill}>シニアの婚活</Link>
            <Link href="/knowledge/saikon-50dai/" className={pill}>50代の再婚</Link>
            <Link href="/knowledge/nyukai-nenrei/" className={pill}>結婚相談所の入会年齢</Link>
            <Link href="/knowledge/kaiyaku/" className={pill}>結婚相談所の解約</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
          </div>
        </section>

        <section className={sec}>
          <h2 className={h2}>よくある質問</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={i} className="border border-[#E5DCCF] rounded-xl">
                <summary className="cursor-pointer px-5 py-4 text-sm font-medium text-[#2C2C2C]">{f.q}</summary>
                <p className="px-5 pb-5 text-sm text-[#2C2C2C]/70 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <AuthorBox />
      </article>
    </>
  );
}

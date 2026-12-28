import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-07 確認）。
// ・良縁親の会（一般社団法人・京都市）：
//   公式トップ（2005年開始・763回以上・延べ60,438名〈2026年11月1日時点〉、親が参加できない場合は兄弟・親族も可）
//   「良縁親の会とは」（2012年9月に一般社団法人・非営利法人、活動の概要、本人の同意がない参加は不可、申込は参加申込書と参加費の到着で完了・締切は通常開催日の2週間前・先着順、
//     締切後のキャンセルは返金なし、参加者の内容は事前確認不可、名簿は開催の約1週間前に発送、身上書は不成立時に特定記録郵便で返送、結婚相談所ではなく報告義務・成婚料なし）
//   「よくあるご質問」（本人の同意は必要、名簿の住所は市区郡まで、事務局は仲介しない、身上書が返還されない件が半年に一度程度）
//   「芳縁の会について」（男女とも40歳以上の独身者と親、1人14,000円〈関東圏16,000円〉、親同伴の本人8,000円）
//   「2026年 開催スケジュール」：掲載39回の種別・開催都府県は当サイトが数えた値（通常21・特別開催9・芳縁の会5・本人限定4、14都府県）
//   「2027年 開催スケジュール」（全ての会場で本人の参加が可能に）
//   開催案内PDF：2026年11月26日 名古屋・12月10日 神戸（22〜50歳の独身の子を持つ親・兄弟親族可・婚歴子持ち不問、1人14,000円・夫婦25,000円、子が複数でも同額、入会金・成婚料・報告義務なし）、
//     12月13日 東京・特別開催（親と本人、1人16,000円、親同伴の本人＋8,000円、夫婦29,000円、定員150名）
// ・LMマリアージュ「親・友の会」：同社「親・友の会トップ」「親同士の代理お見合い会」（関東・関西で開催、登録費 子1名につき2,000円、子の同意を得たうえで申込、
//   開催10日前までのキャンセルは参加費用の半額を返金、交換したプロフィールシートは配達記録の残る郵便で返送、IBJ加盟）。各回の参加費の金額は同ページに記載なし
// ・ホテルニューオータニ マリッジ コンシェルジュ「独身のお子さまを持つ親御さまへ」（親御さま向け婚活セミナー 2027年1月11日・無料・事前予約制、親のみの相談は平日、
//   入会手続きは本人の来館が必要、契約者は子本人で活動は子自身が行う、会員の約8割が親からの問合せがきっかけ）
// ・香川県「かがわ縁結び支援センター(EN-MUSUかがわ)開設10周年記念セミナー参加者募集！！」（2026年10月24日・無料・定員150名程度・対象に独身の子を持つ親）
//   かがわ縁結び支援センター 親向けセミナーのチラシ（2025年9月28日・未婚の子どもを持つ親御さん等・受講料無料・定員60名程度・独身者の登録の説明はなし）
// ・横浜市「結婚支援のプロから学ぶ！みらいにつなげる結婚応援セミナー開催」（2026年2月7日・第1部 支援者（親・家族）向け・無料・事前申込制）、神奈川県 恋カナ！ 同イベント掲載（各部100名）
// ・浜松市 こども若者政策課 主催「親向け婚活セミナー・親同士の交流会」チラシ（2025年11月1日・500円・抽選60名・浜松市在住または在勤の20歳以上の独身の子を持つ親）
// ・前橋市の親向け相談会：当サイト /knowledge/maebashi/（広報まえばし 令和8年1月号〜11月号から集計）
// ・統計：国立社会保障・人口問題研究所「第16回出生動向基本調査 結果の概要」図表1-5（18〜34歳の未婚者が結婚の利点に
//   「親を安心させたり周囲の期待にこたえられる」を挙げた割合 第15回 男性15.9%・女性21.9%→第16回 男性13.4%・女性18.0%、2つまで選択）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値

const PMIA = "https://www.pmia.jp";
const PMIA_ABOUT = `${PMIA}/free/about`;
const PMIA_QA = `${PMIA}/free/qanda`;
const PMIA_HOEN = `${PMIA}/free/hoen`;
const PMIA_SCH2026 = `${PMIA}/free/schedule202469135496564912184266`;
const PMIA_SCH2027 = `${PMIA}/free/schedule2027`;
const PMIA_PDF_KOBE = "https://cdn.goope.jp/12952/260701125205-6a448ee587f14.pdf";
const PMIA_PDF_TOKYO = "https://cdn.goope.jp/12952/260701125225-6a448ef9b8f02.pdf";
const LM_TOP = "https://lm-mariage.jp/oya/";
const LM_DAIRI = "https://lm-mariage.jp/oya/parents/";
const NEWOTANI = "https://www.newotani.co.jp/tokyo/marriage-concierge/parents/";
const KAGAWA_2026 = "https://www.pref.kagawa.lg.jp/kosodate-kyoiku/shoshika-kekkon/1022078/1027149/1026152.html";
const KAGAWA_2025 = "https://www.ems-kagawa.jp/archive/wp-content/uploads/2025/07/2025.9%E8%A6%AA%E3%82%BB%E3%83%9F%E3%83%8A%E3%83%BC.pdf";
const YOKOHAMA = "https://www.city.yokohama.lg.jp/city-info/yokohamashi/org/kodomo/sonota/chosei/work/2025kekkon.html";
const KOIKANA = "https://www.pref.kanagawa.jp/osirase/0214/koikana/support/yokohama_01.html";
const HAMAMATSU = "https://www.city.hamamatsu.shizuoka.jp/documents/168170/oyakonkatsu1101.pdf";
const IPSS = "https://www.ipss.go.jp/ps-doukou/j/doukou16/JNFS16gaiyo.pdf";

type Row = { org: string; type: string; form: string; fee: string; cond: string; src: { label: string; url: string }[] };

const rows: Row[] = [
  {
    org: "一般社団法人 良縁親の会（京都市）",
    type: "民間（非営利法人）",
    form: "親同士の代理お見合い（会場で子の身上書を見せ合い、双方が納得すれば交換）",
    fee: "1人14,000円、夫婦25,000円（2026年12月10日 神戸の例）。関東の特別開催は1人16,000円、親同伴の本人＋8,000円、夫婦29,000円（12月13日 東京の例）。入会金・成婚料なし",
    cond: "22〜50歳の独身の子を持つ親（兄弟・親族も可、婚歴・子の有無は不問）。本人（子）の同意が必須",
    src: [
      { label: "神戸開催の案内", url: PMIA_PDF_KOBE },
      { label: "東京開催の案内", url: PMIA_PDF_TOKYO },
      { label: "良縁親の会とは", url: PMIA_ABOUT },
    ],
  },
  {
    org: "同 芳縁の会",
    type: "民間（非営利法人）",
    form: "40歳以上の独身者を対象とした代理お見合い。親のほか本人も参加可",
    fee: "1人14,000円（関東圏16,000円）。親と同伴の場合のみ本人8,000円",
    cond: "男女とも40歳以上の独身者とその親（婚歴・子の有無は不問）",
    src: [{ label: "芳縁の会について", url: PMIA_HOEN }],
  },
  {
    org: "LMマリアージュ「親・友の会」（東京・恵比寿）",
    type: "民間（IBJ加盟の結婚相談所）",
    form: "親同士の代理お見合い会（関東・関西）とプロフィール閲覧会",
    fee: "登録費 子1名につき2,000円。各回の参加費は開催ごとの案内による（公式ページに金額の記載なし）",
    cond: "未婚の子を持つ親。子の同意を得たうえで申し込む",
    src: [
      { label: "親・友の会", url: LM_TOP },
      { label: "親同士の代理お見合い会", url: LM_DAIRI },
    ],
  },
  {
    org: "ホテルニューオータニ マリッジ コンシェルジュ（東京）",
    type: "民間（結婚相談所）",
    form: "親向け婚活セミナー（2027年1月11日）、親のみの個別相談（平日）",
    fee: "セミナー無料（事前予約制・各回先着順）",
    cond: "子の結婚を考えている親（子の同席も可）。入会手続きは本人の来館が必要で、契約者・活動するのは子本人",
    src: [{ label: "親御さまへ", url: NEWOTANI }],
  },
  {
    org: "香川県 かがわ縁結び支援センター（EN-MUSUかがわ）",
    type: "公的（県の結婚支援センター）",
    form: "親向けセミナー（2025年9月28日）、開設10周年記念セミナー（2026年10月24日・親や婚活中の方などが対象）",
    fee: "いずれも無料",
    cond: "未婚の子どもを持つ親など（2025年は定員60名程度、2026年は150名程度）",
    src: [
      { label: "2025年のチラシ", url: KAGAWA_2025 },
      { label: "香川県 2026年の募集", url: KAGAWA_2026 },
    ],
  },
  {
    org: "横浜市 こども青少年局",
    type: "公的（市）",
    form: "結婚応援セミナー第1部「支援者（親・家族）向け」（2026年2月7日）",
    fee: "無料（事前申込制）",
    cond: "親・家族（各部100名）",
    src: [
      { label: "横浜市", url: YOKOHAMA },
      { label: "恋カナ！", url: KOIKANA },
    ],
  },
  {
    org: "浜松市 こども若者政策課",
    type: "公的（市・運営は委託事業者）",
    form: "親向け婚活セミナーと親同士の交流会（2025年11月1日）",
    fee: "1人500円",
    cond: "浜松市在住または在勤の、20歳以上の独身の子を持つ親（抽選60名）",
    src: [{ label: "浜松市のチラシ", url: HAMAMATSU }],
  },
];

export const metadata: Metadata = {
  title: "代理婚活とは｜親同士の代理お見合いは1人14,000円（良縁親の会）、子の同意が参加条件",
  description:
    "代理婚活は、親が子どもに代わってお見合いや相談を行う婚活です。良縁親の会の代理お見合いは1人14,000円（関東16,000円）で、子の同意が参加条件です。自治体の親向けセミナーや相談所の親向け相談の費用・条件を公式情報で比較しています。",
  alternates: { canonical: "/knowledge/dairi-konkatsu/" },
};

const faqs = [
  {
    q: "代理婚活とは何ですか？",
    a: "親が子どもに代わってお見合い相手を探したり、婚活について相談したりする活動を指して使われる言葉です。当サイトが2026年12月7日に確認した範囲では、親同士が会場で子の身上書を見せ合って交換する「代理お見合い会」（良縁親の会、LMマリアージュの親・友の会など）、自治体や結婚相談所が開く親向けのセミナー・相談会の形があります。いずれも、実際にお相手と会うかどうかは子ども本人が判断します。",
  },
  {
    q: "代理お見合いの参加費はいくらですか？",
    a: "良縁親の会の2026年12月の開催案内では、神戸の回が1人14,000円（夫婦25,000円）、東京の特別開催が1人16,000円（夫婦29,000円、親と同伴する本人は＋8,000円）でした。入会金・成婚料はかかりません。LMマリアージュの親・友の会は登録費が子1名につき2,000円で、各回の参加費は開催ごとの案内によります。",
  },
  {
    q: "子どもに内緒で代理婚活に参加できますか？",
    a: "当サイトが確認した主催者はいずれも本人の同意を前提にしています。良縁親の会は「同意のない参加はできません」と明記しており、LMマリアージュも子の同意を得たうえでの申込みを求めています。ホテルニューオータニ マリッジ コンシェルジュでは、親だけで相談することはできますが、入会手続きには本人の来館が必要で、契約者は子ども本人です。",
  },
  {
    q: "自治体にも親向けの婚活支援はありますか？",
    a: "あります。当サイトが確認した例では、香川県のかがわ縁結び支援センターが親向けセミナー（2025年9月28日・無料）を、横浜市が親・家族向けの結婚応援セミナー（2026年2月7日・無料）を、浜松市が親向け婚活セミナーと親同士の交流会（2025年11月1日・500円）を開いています。いずれも単発の開催で、子の身上書を交換する会ではありません。お住まいの都道府県・市区町村の結婚支援の窓口で、次回の予定をご確認ください。",
  },
  {
    q: "代理お見合いで身上書を交換した後はどうなりますか？",
    a: "良縁親の会の案内では、親が持ち帰った相手の写真と身上書を見て、本人が会うかどうかを判断します。会う場合は親同士または本人同士で連絡を取り、会わない場合は、なるべく1週間以内に一筆添えて特定記録郵便で身上書を返送します。事務局は参加者間の仲介を行いません。",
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
  headline: "代理婚活とは｜親同士の代理お見合い・親向けセミナーの費用と参加条件",
  description:
    "親が子どもに代わって行う代理婚活の形式（代理お見合い会・親向けセミナー・結婚相談所の親向け相談）を、実施主体の公式情報で確認し、参加費と参加条件を比較しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-07",
  dateModified: "2026-12-07",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/dairi-konkatsu/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "代理婚活とは", item: "https://mu-su-bi-ba.com/knowledge/dairi-konkatsu/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const a = "underline";

export default function KnowledgeDairiKonkatsu() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "代理婚活とは" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          代理婚活とは｜親同士の代理お見合い・親向けセミナー・結婚相談所の親向け相談の費用と参加条件
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月7日（各主催者の公式サイト・開催案内、自治体の公式ページ、国立社会保障・人口問題研究所の調査報告で同日に確認）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />代理婚活は、親が子どもに代わって相手探しや相談を行う婚活です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>主な形は<strong>親同士の代理お見合い会</strong>、<strong>自治体の親向けセミナー</strong>、<strong>結婚相談所の親向け相談</strong>の3つです。お相手と会うかどうかは、いずれも子ども本人が判断します。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>良縁親の会の代理お見合いは<strong>1人14,000円（関東の特別開催は16,000円）</strong>で、入会金・成婚料はかかりません（2026年12月の開催案内）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが確認した主催者は、いずれも<strong>子ども本人の同意を前提</strong>としています。良縁親の会は「同意のない参加はできません」と明記しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>自治体の親向けセミナーは無料〜500円の例があり、香川県・横浜市・浜松市で開催を確認しました。いずれも単発の開催です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>子ども本人が結婚相談所で活動する場合、<Link href="/knowledge/cost/" className={a}>当サイトが料金を確認した22社の1年総額は125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">代理婚活の実施主体と費用・参加条件の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトが2026年12月7日に、各実施主体の公式サイトと開催案内で確認した内容です。料金は公式の表記どおり掲載しています。自治体の催しは開催済みの回を含みますが、実施の実績として掲載しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>実施主体</th>
                    <th className={th}>区分</th>
                    <th className={th}>形式</th>
                    <th className={th}>参加費</th>
                    <th className={th}>参加条件</th>
                    <th className={th}>出典</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.org} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.org}</td>
                      <td className={td}>{r.type}</td>
                      <td className={td}>{r.form}</td>
                      <td className={td}>{r.fee}</td>
                      <td className={td}>{r.cond}</td>
                      <td className={td}>
                        {r.src.map((s, i) => (
                          <span key={s.url}>
                            {i > 0 && "／"}
                            <a href={s.url} target="_blank" rel="noopener noreferrer" className={a}>{s.label}</a>
                          </span>
                        ))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              費用の面では、親向けのセミナーは無料から500円、代理お見合い会は1回1万円台という違いがあります。セミナーは婚活の現状や親の関わり方を学ぶ場で、身上書の交換は行いません。代理お見合い会は、親が実際に子の身上書を持参して相手方の親と話し合う場です。このほか前橋市では、未婚の子の結婚に悩む親向けの「こどもの結婚の悩み事相談会」が広報まえばしに毎号掲載されています（<Link href="/knowledge/maebashi/" className={a}>前橋市のページ</Link>で日程を整理しています）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載していない団体・自治体が親向けの支援を行っていないことを示すものではありません。料金・日程・条件は変わることがあるため、ご利用前に各主催者の公式サイトにて最新情報をご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">親同士の代理お見合い会の流れ（良縁親の会の例）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              良縁親の会は2005年に始まり、2012年9月に一般社団法人（非営利法人）となった団体です。公式サイトでは、開催は763回以上、参加者は延べ60,438名（2026年11月1日時点）とされています。結婚相談所ではなく、成婚しても報告義務や成婚料はありません。公式サイトに掲載されている流れは次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>段階</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>1. 申込み</td><td className={td}>資料を請求し、参加申込書と参加費を送る。両方が届いた時点で申込み完了。締切は通常、開催日の2週間前で先着順。締切までにキャンセルの申し出がない場合、参加費は返還されない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>2. 開催前</td><td className={td}>開催日の約1週間前に参加者名簿が届く。名簿の住所は市区郡までの記載。どのような方が参加するかを事前に確認することはできない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>3. 当日</td><td className={td}>子の写真を貼った身上書（当会指定の書式）を持参。男性側・女性側が交互に席を移動して話し合い、双方が納得した場合のみ身上書を交換する。交換の枚数に制限はない</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>4. 開催後</td><td className={td}>子が身上書を見て会うかどうかを判断する。会う場合は親同士または本人同士で連絡を取る。会わない場合は、なるべく1週間以内に一筆添えて特定記録郵便で返送する</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              当サイトが2026年の開催スケジュールを数えたところ、掲載されている39回のうち、親のみが参加する通常の回が21回、本人も参加できる特別開催が9回、40歳以上を対象とする芳縁の会が5回、本人限定の交流会が4回で、開催地は14都府県でした。2027年のスケジュールには「全ての会場でご本人様の参加ができるようになりました」と記載されています。
            </p>
            <p>
              よくある質問のページでは、事務局は参加者間のトラブルを仲介しないこと、交換した身上書が返還されない件が半年に一度程度発生していること（いずれも解決済み）が説明されています。身上書は個人情報を含むため、記載する範囲は本人と相談して決めることをおすすめします。LMマリアージュの親・友の会も同様に、交換したプロフィールシートは配達記録の残る郵便で返送する決まりで、開催10日前までのキャンセルは参加費用の半額が返金されます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={PMIA} target="_blank" rel="noopener noreferrer" className={a}>良縁親の会 公式サイト</a>、<a href={PMIA_ABOUT} target="_blank" rel="noopener noreferrer" className={a}>良縁親の会とは</a>、<a href={PMIA_QA} target="_blank" rel="noopener noreferrer" className={a}>よくあるご質問</a>、<a href={PMIA_SCH2026} target="_blank" rel="noopener noreferrer" className={a}>2026年 開催スケジュール</a>、<a href={PMIA_SCH2027} target="_blank" rel="noopener noreferrer" className={a}>2027年 開催スケジュール</a>、<a href={LM_DAIRI} target="_blank" rel="noopener noreferrer" className={a}>LMマリアージュ「親同士の代理お見合い会」</a>（いずれも2026年12月7日確認）。開催回数の内訳は当サイトによる集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">代理婚活は子ども本人の同意が前提です</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトが確認した主催者は、いずれも子ども本人の同意や本人による手続きを求めています。公式サイトの記載は次のとおりです。</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>良縁親の会：「ご参加は、必ずご本人様(お子様)の同意を得ていただきます。同意のない参加はできません。」（良縁親の会とは）</li>
              <li>LMマリアージュ 親・友の会：「お子様の同意を得た上でお申込みをお願いいたします。」（親同士の代理お見合い会）</li>
              <li>ホテルニューオータニ マリッジ コンシェルジュ：親だけで相談会に参加できる一方、「ご入会の手続きにはご本人さまのご来館が必要」で、「ご契約者はお子さまご本人」「ご活動はお子さまご自身で行っていただきます」と案内しています。</li>
            </ul>
            <p>
              代理お見合い会で身上書を交換しても、実際に会うか、交際するかを決めるのは子ども本人です。結婚相談所に入会する場合も、契約者は本人となります。親が先に情報を集める場合は、子どもと話し合ったうえで参加するかどうかを決めることをおすすめします。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">未婚者は結婚と「親」をどう考えているか（出生動向基本調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国立社会保障・人口問題研究所の第16回出生動向基本調査（2021年）では、18〜34歳の未婚者に結婚の利点を2つまで選んでもらっています。「親を安心させたり周囲の期待にこたえられる」を挙げた割合は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>調査</th><th className={th}>男性</th><th className={th}>女性</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>第15回（2015年）</td><td className={td}>15.9%</td><td className={td}>21.9%</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>第16回（2021年）</td><td className={td}>13.4%</td><td className={td}>18.0%</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              2021年の調査で、結婚の利点として「親を安心させたり周囲の期待にこたえられる」を挙げた未婚者は男性の13.4%、女性の18.0%で、前回の調査より減っています。親の安心を結婚の理由として重く見る未婚者は少数であるため、代理婚活を検討する際は、親の意向よりも本人の希望を確かめることが大切と考えられます。見合い結婚（結婚相談所を含む）の割合の推移は<Link href="/knowledge/miai-renai/" className={a}>お見合い結婚と恋愛結婚の割合</Link>のページでまとめています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IPSS} target="_blank" rel="noopener noreferrer" className={a}>国立社会保障・人口問題研究所「第16回出生動向基本調査 結果の概要」</a> 図表1-5「調査別にみた、各『結婚の利点』を選択した未婚者の割合」（2026年12月7日確認）。対象は18〜34歳の未婚者で、2つまで選択した回答の割合です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">子ども本人が結婚相談所で活動する場合の費用</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              代理お見合い会は1回ごとの参加費で利用できますが、相手との連絡やお見合いの調整は当事者同士で行います。結婚相談所では、本人が入会して担当者の支援を受けながら活動します。当サイトが料金を確認した22社では、1年で成婚退会した場合の総額が125,400円〜807,400円（中央値399,200円）でした。各社の内訳は<Link href="/knowledge/cost/" className={a}>結婚相談所の費用</Link>のページに掲載しています。相談所の選び方は<Link href="/knowledge/how-to-choose/" className={a}>結婚相談所の選び方</Link>、入会から成婚までの手順は<Link href="/knowledge/flow/" className={a}>入会から成婚までの流れ</Link>でご確認いただけます。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の費用</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の選び方</Link>
            <Link href="/knowledge/omiai-oya/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いへの親の同席</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/miai-renai/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合い結婚と恋愛結婚の割合</Link>
            <Link href="/knowledge/maebashi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">前橋市の結婚支援</Link>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">よくある質問</h2>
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

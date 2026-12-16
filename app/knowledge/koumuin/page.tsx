import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記（2026-12-11 確認）。
// ・未婚率：総務省統計局「令和2年国勢調査 抽出詳細集計」第2表（男女，年齢（5歳階級），配偶関係，従業上の地位，産業（中分類）別就業者数・全国）
//   総数（statInfId=000032266769）・未婚（000032266795）・配偶関係「不詳」（000032266771）の「従業上の地位：総数」列から、
//   未婚 ÷（総数 − 不詳）で当サイトが計算。産業は「S_公務（他に分類されるものを除く）」「97_国家公務」「98_地方公務」、比較は「0_総数」。
//   就業者全体の30〜34歳（男45.7%・女41.8%）は兄弟ページ（第7表）の値と一致することを確認済み。
// ・公務の範囲：総務省「日本標準産業分類（平成25年10月改定）」大分類S 総説（公立学校・病院・福祉施設等は公務以外に分類）
// ・地方公共団体の職員数：総務省「令和7年地方公共団体定員管理調査結果のポイント」（2025年4月1日現在）
// ・一般行政職の平均給料月額等：総務省「令和7年地方公務員給与実態調査結果等」2 平均給与月額 第9表 職種別平均給与月額（全地方公共団体）
// ・一般職国家公務員の常勤職員数・女性：内閣官房内閣人事局「一般職国家公務員在職状況統計表（令和8年7月1日現在）概要」
// ・国家公務員採用試験からの女性の採用割合：内閣人事局「女性国家公務員の採用状況のフォローアップ」（令和8年6月5日）
// ・男性国家公務員の育児休業取得率：内閣人事局・人事院「国家公務員の育児休業等の利用状況に関する調査結果について」（令和8年11月27日）
// ・任命の方法・配偶者同行休業・営利企業への従事等の制限・勤務条件の条例主義：地方公務員法 第17条・第24条・第26条の6・第38条（e-Gov法令検索）
// ・育児休業：地方公務員の育児休業等に関する法律 第2条、国家公務員の育児休業等に関する法律 第3条（e-Gov法令検索）
// ・国家公務員の任命の方法・兼業：国家公務員法 第35条・第103条・第104条（e-Gov法令検索）
// ・地方公務員の育児休業取得率：総務省「令和6年度地方公共団体の勤務条件等に関する調査結果」のPDFは文字コードの都合で本文を機械的に読み取れず、未掲載。
// ・当サイトの相談所DB（data-agencies-*.json・data-area-agencies.json）で店舗名に「公務」を含むのは「公務員特化結婚相談所 官公庁マリッジ札幌」1件（2026-12-11 確認）。

const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const JSIC_S_PDF = "https://www.soumu.go.jp/main_content/000290738.pdf";
const TEIIN_URL = "https://www.soumu.go.jp/main_sosiki/jichi_gyousei/c-gyousei/index_00005.html";
const TEIIN_PDF = "https://www.soumu.go.jp/main_content/001047893.pdf";
const KYUYO_URL = "https://www.soumu.go.jp/main_sosiki/jichi_gyousei/c-gyousei/kyuyo_00001.html";
const KYUYO_PDF = "https://www.soumu.go.jp/main_content/000853325.pdf";
const CAS_ZAISHOKU_PDF = "https://www.cas.go.jp/jp/gaiyou/jimu/jinjikyoku/files/ippanshoku_toukei_gaiyou.pdf";
const CAS_SAIYOU_PDF = "https://www.cas.go.jp/jp/gaiyou/jimu/jinjikyoku/pdf/20260605_siryou.pdf";
const CAS_IKUKYU_PDF = "https://www.cas.go.jp/jp/gaiyou/jimu/jinjikyoku/pdf/20261127_siryou_ikukyuriyou.pdf";
const CHIKOU_URL = "https://laws.e-gov.go.jp/law/325AC0000000261";
const CHIKOU_IKUKYU_URL = "https://laws.e-gov.go.jp/law/403AC0000000110";
const KOKKOU_URL = "https://laws.e-gov.go.jp/law/322AC0000000120";
const KOKKOU_IKUKYU_URL = "https://laws.e-gov.go.jp/law/403AC0000000109";

const mikon = [
  { age: "25〜29歳", lm: "60.1%", nm: "66.6%", am: "71.9%", lf: "69.3%", nf: "67.4%", af: "69.1%" },
  { age: "30〜34歳", lm: "28.8%", nm: "35.2%", am: "45.7%", lf: "40.1%", nf: "40.9%", af: "41.8%" },
  { age: "35〜39歳", lm: "14.5%", nm: "19.2%", am: "32.2%", lf: "25.4%", nf: "26.1%", af: "27.8%" },
  { age: "40〜44歳", lm: "11.0%", nm: "14.5%", am: "26.6%", lf: "18.4%", nf: "20.6%", af: "21.5%" },
  { age: "45〜49歳", lm: "10.7%", nm: "14.6%", am: "24.0%", lf: "16.7%", nf: "16.1%", af: "18.4%" },
];

const teiin = [
  { item: "都道府県", n: "1,428,860人" },
  { item: "市町村等（指定都市・特別区・一部事務組合等を含む）", n: "1,380,438人" },
  { item: "合計", n: "2,809,298人" },
];

const bumon = [
  { item: "一般行政部門", n: "950,628人" },
  { item: "教育部門", n: "1,067,557人" },
  { item: "警察部門", n: "286,560人" },
  { item: "消防部門", n: "166,247人" },
  { item: "公営企業等会計部門", n: "338,306人" },
];

const kyuyo = [
  { type: "一般行政職（地方）", age: "42.0歳", base: "326,911円", allow: "87,057円", total: "413,968円" },
  { type: "全職種（地方）", age: "41.8歳", base: "339,616円", allow: "88,973円", total: "428,589円" },
  { type: "（参考）国・行政職俸給表（一）", age: "41.9歳", base: "332,237円", allow: "―", total: "414,480円" },
];

export const metadata: Metadata = {
  title: "公務員との婚活・お見合い｜地方公務員の30〜34歳男性の未婚率28.8%と職員数・給与・異動の制度",
  description:
    "令和2年国勢調査から当サイトが計算した30〜34歳の未婚率は、地方公務で男性28.8%・女性40.1%です（就業者全体は45.7%・41.8%）。地方公務員約281万人の内訳、一般行政職の給与、異動・兼業・育児休業の制度を公的資料で整理しています。",
  alternates: { canonical: "/knowledge/koumuin/" },
};

const faqs = [
  {
    q: "公務員は未婚の人が少ないのですか？",
    a: "当サイトが令和2年国勢調査（抽出詳細集計）の産業中分類「地方公務」の人数から計算したところ、30〜34歳の未婚率は男性28.8%、女性40.1%でした。就業者全体（男性45.7%、女性41.8%）と比べると、男性は大きく下回り、女性はやや低い水準です。国家公務は男性35.2%、女性40.9%でした。この統計の「公務」には警察・消防・自衛隊なども含まれ、行政職だけの値ではありません。また、未婚率は2020年10月1日時点の状態を示すもので、個人の結婚のしやすさを示すものではない点にご留意ください。",
  },
  {
    q: "地方公務員と国家公務員は何人いますか？",
    a: "総務省「令和7年地方公共団体定員管理調査」によると、2025年4月1日現在の地方公共団体の職員数は2,809,298人で、うち一般行政部門は950,628人です。国家公務員については、内閣人事局「一般職国家公務員在職状況統計表」によると、2026年7月1日現在の一般職の常勤職員は272,635人で、うち女性は71,362人（26.2%）です。いずれも集計の対象や基準日が異なるため、単純に合計することはできません。",
  },
  {
    q: "地方公務員（一般行政職）の給与はどのくらいですか？",
    a: "総務省「令和7年地方公務員給与実態調査」の職種別平均給与月額（全地方公共団体）では、一般行政職の平均年齢は42.0歳、平均給料月額は326,911円、諸手当月額は87,057円、合計の平均給与月額は413,968円です。期末手当・勤勉手当（いわゆるボーナス）は含まれていません。給与は条例で定められるため（地方公務員法第24条第5項）、自治体や年齢・職位によって異なります。",
  },
  {
    q: "公務員と結婚すると、転勤や引っ越しはありますか？",
    a: "地方公務員法第17条は、任命権者が採用・昇任・降任・転任のいずれかの方法で職員を任命できると定めており、人事異動は各地方公共団体の任命権者が行います。任命権者は各地方公共団体の機関であるため、異動は原則としてその団体の組織内で行われると考えられますが、頻度や範囲は団体ごとに異なり、当サイトでは全国共通の基準を確認できていません。国家公務員も府省や職種によって異なるため、お相手に所属先の運用を確認されることをおすすめします。",
  },
  {
    q: "公務員と出会える結婚相談所はありますか？",
    a: "当サイトの相談所データベース（Googleマップの公開情報をもとに作成）では、店舗名に「公務」を含む相談所は「公務員特化結婚相談所 官公庁マリッジ札幌」の1件でした（2026年12月11日確認）。同社の公式サイトには、札幌・銀座・名古屋・大阪・WEBで運営している旨の記載があります。そのほかの相談所の会員に公務員がどの程度いるかは、当サイトでは確認できていません。無料相談の際に、希望する職業の会員の状況と、職業をどのような書類で確認しているかをお問い合わせください。",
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
  headline: "公務員との婚活・お見合い｜国勢調査で見る地方公務員・国家公務員の未婚率と、職員数・給与・異動の制度",
  description: "令和2年国勢調査の産業別配偶関係から計算した地方公務・国家公務の年齢別未婚率、令和7年地方公共団体定員管理調査の職員数、地方公務員給与実態調査の一般行政職の給与、一般職国家公務員の在職状況、異動・兼業・育児休業の制度を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-11",
  dateModified: "2026-12-11",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/koumuin/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "公務員との婚活・お見合い", item: "https://mu-su-bi-ba.com/knowledge/koumuin/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeKoumuin() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "公務員との婚活・お見合い" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          公務員との婚活・お見合い｜国勢調査で見る地方公務員・国家公務員の未婚率と、職員数・給与・異動の制度
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月11日（人数・金額・制度は同日に総務省・内閣官房内閣人事局の公表資料、総務省統計局「令和2年国勢調査」（e-Stat）、e-Gov法令検索で確認。未婚率・割合は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />統計上、30代の地方公務員の男性は就業者全体より未婚率が低い水準です。お見合いでは異動の範囲と働き方を確認しておくことをおすすめします
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>令和2年国勢調査から当サイトが計算した30〜34歳の未婚率は、地方公務で<strong>男性28.8%・女性40.1%</strong>、国家公務で男性35.2%・女性40.9%です。就業者全体（男性45.7%・女性41.8%）と比べ、男性で差が大きくなっています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>地方公共団体の職員は<strong>2,809,298人</strong>で、うち一般行政部門は950,628人です（2025年4月1日現在・総務省「令和7年地方公共団体定員管理調査」）。一般職の国家公務員（常勤）は272,635人で、女性は26.2%です（2026年7月1日現在）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>地方の一般行政職の平均給与月額は<strong>413,968円</strong>（平均年齢42.0歳・期末勤勉手当を除く）です（令和7年地方公務員給与実態調査）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>人事異動は任命権者が行い（地方公務員法第17条）、兼業には任命権者の許可が必要です（同第38条）。育児休業は子が<strong>3歳に達する日まで</strong>取得できます（地方公務員の育児休業等に関する法律第2条）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">地方公務・国家公務の年齢別未婚率（令和2年国勢調査から当サイトが計算）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国勢調査の職業分類には「公務員」という区分がないため、当サイトでは、勤め先の産業で分類した表（抽出詳細集計 第2表）を使い、産業中分類「地方公務」「国家公務」と就業者全体について、年齢階級ごとに「未婚の人数 ÷（総数 − 配偶関係が不詳の人数）」で未婚率を計算しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>地方公務・男性</th><th className={th}>国家公務・男性</th><th className={th}>就業者全体・男性</th><th className={th}>地方公務・女性</th><th className={th}>国家公務・女性</th><th className={th}>就業者全体・女性</th></tr></thead>
                <tbody>
                  {mikon.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.lm}</td><td className={td}>{r.nm}</td><td className={td}>{r.am}</td><td className={td}>{r.lf}</td><td className={td}>{r.nf}</td><td className={td}>{r.af}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              男性は、地方公務・国家公務ともに表のすべての年齢階級で就業者全体より未婚率が低く、地方公務の35〜39歳では14.5%（就業者全体32.2%）です。女性は、25〜29歳では地方公務と就業者全体がほぼ同じ水準で、30〜49歳では地方公務が就業者全体より1.7〜3.1ポイント低くなっています（当サイトによる計算）。地方公務の就業者1,459,260人のうち女性は481,640人で、割合は33.0%でした（就業者全体では45.3%。いずれも当サイトによる計算）。
            </p>
            <p>
              注意点として、日本標準産業分類では、公務（大分類S）は国会・裁判所・中央官庁・都道府県庁・市区役所・町村役場など本来の立法・司法・行政事務を行う官公署とされ、公立の学校や病院、保健所、社会福祉施設などは、それぞれ教育や医療・福祉の産業に分類されます。一方で、都道府県警察の警察本部・警察署や消防署、自衛隊は公務に含まれます。このため、上の表は行政職だけの値ではなく、警察官・消防職員などを含んだ値です。また、正規の職員以外の就業者も含まれます（地方公務の就業者のうち正規の職員・従業員は83.9%。当サイトによる計算）。
            </p>
            <p>
              人数は抽出による標本誤差を含み、10人単位に四捨五入されています。未婚率は2020年10月1日時点の状態を示すもので、公務員になる前後のどの時点で結婚したかや、個人の結婚のしやすさを示すものではない点にご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第2表 男女，年齢（5歳階級），配偶関係，従業上の地位，産業（中分類）別就業者数（15歳以上）－全国（総数・未婚・配偶関係「不詳」の各表）、<a href={JSIC_S_PDF} target="_blank" rel="noopener noreferrer" className="underline">総務省「日本標準産業分類（平成25年10月改定）」大分類S 公務（他に分類されるものを除く）説明及び内容例示</a>（いずれも2026年12月11日確認）。未婚率・割合は同表の人数から当サイトが計算しました。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">地方公務員・国家公務員の人数</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>総務省「令和7年地方公共団体定員管理調査」による、2025年4月1日現在の地方公共団体の職員数は次のとおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>団体区分</th><th className={th}>職員数</th></tr></thead>
                <tbody>
                  {teiin.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.n}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>部門</th><th className={th}>職員数</th></tr></thead>
                <tbody>
                  {bumon.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF]"><td className={td}>{r.item}</td><td className={td}>{r.n}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              地方公務員の約4割は教員などの教育部門で、市役所や県庁などで働く一般行政部門は950,628人です。総務省は、一般行政部門が2015年以降11年連続で増加しており、特に防災や児童相談所等の職員が増えていると説明しています。教員の婚活については<Link href="/knowledge/kyouin/" className="text-[#A08447] underline">教員の結婚と婚活</Link>、警察官については<Link href="/knowledge/keisatsu/" className="text-[#A08447] underline">警察官とのお見合い・婚活</Link>のページで個別に紹介しています。
            </p>
            <p>
              国家公務員のうち、一般職の常勤職員は2026年7月1日現在で272,635人です。うち女性は71,362人で、割合は2022年の23.0%から26.2%に上昇しています。年代別では20代以下が61,509人、30代が55,190人です。また、2026年4月1日付けで国家公務員採用試験から採用された9,268人のうち女性は3,885人（41.9%）で、2年連続で40%を超えました。なお、自衛官は特別職の国家公務員で、この統計には含まれません（<Link href="/knowledge/jieikan/" className="text-[#A08447] underline">自衛隊員との婚活</Link>のページで紹介しています）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={TEIIN_PDF} target="_blank" rel="noopener noreferrer" className="underline">総務省「令和7年地方公共団体定員管理調査結果のポイント」</a>、<a href={TEIIN_URL} target="_blank" rel="noopener noreferrer" className="underline">同 調査結果の掲載ページ</a>、<a href={CAS_ZAISHOKU_PDF} target="_blank" rel="noopener noreferrer" className="underline">内閣官房内閣人事局「一般職国家公務員在職状況統計表（令和8年7月1日現在）概要」</a>、<a href={CAS_SAIYOU_PDF} target="_blank" rel="noopener noreferrer" className="underline">同「女性国家公務員の採用状況のフォローアップ」（令和8年6月5日）</a>（いずれも2026年12月11日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">一般行政職の給与（令和7年地方公務員給与実態調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>平均年齢</th><th className={th}>平均給料月額</th><th className={th}>諸手当月額</th><th className={th}>平均給与月額</th></tr></thead>
                <tbody>
                  {kyuyo.map((r) => (
                    <tr key={r.type} className="border-t border-[#E5DCCF]"><td className={td}>{r.type}</td><td className={td}>{r.age}</td><td className={td}>{r.base}</td><td className={td}>{r.allow}</td><td className={td}>{r.total}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              諸手当月額は扶養手当・地域手当・住居手当・時間外勤務手当などの合計で、期末手当・勤勉手当は含まれていません。国の数値は人事院「国家公務員給与等実態調査」によるもので、平均俸給月額と平均給与月額を掲載しています。地方公務員の給与・勤務時間などの勤務条件は条例で定めることとされており（地方公務員法第24条第5項）、自治体や年齢・職位によって金額は異なります。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KYUYO_PDF} target="_blank" rel="noopener noreferrer" className="underline">総務省「令和7年地方公務員給与実態調査結果等」2 平均給与月額 第9表 職種別平均給与月額（全地方公共団体）</a>、<a href={KYUYO_URL} target="_blank" rel="noopener noreferrer" className="underline">同 結果概要</a>、<a href={CHIKOU_URL} target="_blank" rel="noopener noreferrer" className="underline">地方公務員法（e-Gov法令検索）</a> 第24条（いずれも2026年12月11日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">異動・兼業・育児休業の制度</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>地方公務員</th><th className={th}>国家公務員</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>任命の方法</td><td className={td}>任命権者が採用・昇任・降任・転任のいずれかの方法で任命（地方公務員法第17条）</td><td className={td}>任命権者が採用・昇任・降任・転任のいずれかの方法で任命（国家公務員法第35条）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>兼業</td><td className={td}>任命権者の許可を受けなければ、営利企業の役員等を兼ね、自ら営利企業を営み、報酬を得て事業・事務に従事することはできない（第38条）</td><td className={td}>営利企業の役員等の兼職・自営は原則禁止（第103条）。報酬を得て他の事業・事務に従事する場合は内閣総理大臣と所轄庁の長の許可が必要（第104条）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>育児休業</td><td className={td}>任命権者の承認を受けて、子が3歳に達する日まで（地方公務員の育児休業等に関する法律第2条）</td><td className={td}>任命権者の承認を受けて、子が3歳に達する日まで（国家公務員の育児休業等に関する法律第3条）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>配偶者同行休業</td><td className={td}>外国で勤務するなどの配偶者と外国で生活を共にするため、3年を超えない範囲で条例で定める期間の休業を承認できる（地方公務員法第26条の6）</td><td className={td}>本ページでは確認していません</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              任命権者は各地方公共団体の機関であるため、地方公務員の異動は原則としてその団体の組織内（都道府県であれば本庁と県内の出先機関など）で行われると考えられます。ただし、異動の頻度や範囲の具体的な運用は団体ごとに異なり、当サイトでは全国共通の基準を確認できていません。国家公務員の異動の範囲も府省や職種によって異なり、共通の基準は確認できていません。結婚後の住まいや共働きの勤務地を考える際は、お相手の所属先の運用を確認されることをおすすめします。
            </p>
            <p>
              育児休業の取得状況については、2025年度に一般職の男性国家公務員の1週間以上の育児休業取得率は88.7%、1日以上の取得率は89.8%でした（内閣人事局・人事院）。地方公務員については、総務省「令和6年度地方公共団体の勤務条件等に関する調査結果」の資料を確認しましたが、当サイトでは育児休業取得率の数値を読み取って確認することができなかったため、掲載していません（2026年12月11日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CHIKOU_URL} target="_blank" rel="noopener noreferrer" className="underline">地方公務員法（e-Gov法令検索）</a> 第17条・第26条の6・第38条、<a href={CHIKOU_IKUKYU_URL} target="_blank" rel="noopener noreferrer" className="underline">地方公務員の育児休業等に関する法律（e-Gov法令検索）</a> 第2条、<a href={KOKKOU_URL} target="_blank" rel="noopener noreferrer" className="underline">国家公務員法（e-Gov法令検索）</a> 第35条・第103条・第104条、<a href={KOKKOU_IKUKYU_URL} target="_blank" rel="noopener noreferrer" className="underline">国家公務員の育児休業等に関する法律（e-Gov法令検索）</a> 第3条、<a href={CAS_IKUKYU_PDF} target="_blank" rel="noopener noreferrer" className="underline">内閣官房内閣人事局・人事院「国家公務員の育児休業等の利用状況に関する調査結果について」（令和8年11月27日）</a>（いずれも2026年12月11日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公務員との婚活・お見合いで確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              上記の統計と制度をふまえ、当サイトでは、交際の段階で次の点を話し合っておくことをおすすめします。いずれも所属先や職種によって異なるため、一般論ではなくお相手の状況を確認することが大切です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>所属（都道府県・市町村・国の府省）と職種（行政職か、技術職・専門職か）</li>
              <li>異動の範囲（都道府県内の出先機関、府省の地方支分部局など）と、これまでの異動の間隔</li>
              <li>繁忙期や災害対応などで、休日や夜間に勤務する可能性があるか</li>
              <li>結婚後の住まいの場所と、異動があった場合の通勤や共働きの続け方</li>
              <li>育児休業や両立支援の制度を、所属先で実際にどのように利用しているか</li>
            </ul>
            <p>
              年齢別の未婚率の全体像は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と年齢別の未婚率</Link>のページで紹介しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公務員との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              当サイトの相談所データベース（Googleマップの公開情報をもとに作成）では、店舗名に「公務」を含む相談所は「公務員特化結婚相談所 官公庁マリッジ札幌」の1件でした（2026年12月11日時点）。同社の公式サイトには、札幌・銀座・名古屋・大阪・WEBで運営している旨の記載があります。入会条件や料金は、同社の公式サイトと無料相談でご確認ください。そのほかの結婚相談所の会員に公務員がどの程度在籍しているかについて、当サイトでは各社の会員構成を確認できていません。
            </p>
            <p>公務員とのお見合いを希望される場合は、無料相談の際に次の点を確認されることをおすすめします。</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>希望する職業（地方公務員・国家公務員など）の会員がどの程度在籍しているか</li>
              <li>会員の職業や勤務先を、どのような書類で確認しているか</li>
              <li>お相手の勤務地の範囲と、ご自身の住まい・勤務地との距離</li>
            </ul>
            <p>
              料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>で、相談所の選び方は<Link href="/knowledge/how-to-choose/" className="text-[#A08447] underline">タイプ別の選び方</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/engineer/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">エンジニアの婚活</Link>
            <Link href="/knowledge/souryo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">僧侶（お坊さん）との結婚</Link>
            <Link href="/knowledge/jieigyou/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自営業の結婚と婚活</Link>
            <Link href="/knowledge/income-male-300/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収300万円の男性の婚活</Link>
            <Link href="/knowledge/seikonryou-taikaigo/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">退会後の結婚と成婚料</Link>
            <Link href="/knowledge/kyouin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">教員の結婚と婚活</Link>
            <Link href="/knowledge/keisatsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">警察官とのお見合い・婚活</Link>
            <Link href="/knowledge/jieikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自衛隊員との婚活</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/hoikushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">保育士の結婚と婚活</Link>
            <Link href="/knowledge/zeirishi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">税理士との婚活</Link>
            <Link href="/knowledge/how-to-choose/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">タイプ別の選び方</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
            <Link href="/knowledge/cost/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相談所の料金</Link>
            <Link href="/compare/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">24社の料金比較</Link>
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

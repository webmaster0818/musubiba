import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-03 確認）。
// ・出会い応援（婚活促進）事業の全体（モルック＆焚き火のつどい：2027年1月24日（日）11:00〜14:00・空気の森キャンプ場・概ね25〜45歳の独身男女各6名・参加費3,000円（ビュッフェ付）・締切 令和9年1月15日（金）・市内在住者優先の後に抽選・1月20日以降のキャンセルは3,000円、婚活サロン：毎月第2金曜18〜19時・次回 令和8年12月11日・中央公民館研修室1、縁結びお世話人、婚活応援隊、新婚生活応援金10万円、みんなde婚活応援事業、OITAえんむす部登録料10,000円の助成と助成対象者、担当 地域活力創造課定住促進係 0978-25-6392）：豊後高田市「出会い応援（婚活促進）事業【1月24日イベント開催】」（2026年11月24日更新）
// ・新婚生活応援金（婚姻届提出後1年以内に市に居住・支給後2年以上の居住を誓約・夫婦の双方または一方が50歳未満・市税等の滞納なし・夫婦とも過去に未受給・10万円・婚姻届提出日から1年以内に申請・郵送可）：豊後高田市「新婚さん応援事業のご案内」（2024年4月1日更新）
// ・新婚さん・子育て家族応援住宅「ハピネス・ステージ」（来縄3117番地11・募集1戸（302号室）・RC3階建て3DK 68.68平方メートル・駐車場2台無料・入居5年（1年延長の場合あり）・家賃4万円／月（延長中48,000円）・敷金12万円・申込前2年以内に婚姻届または3か月以内に提出確実・いずれかが50歳未満・前年所得合計189万6千円以上584万4千円以下・令和7年4月から未就学児の子育て世帯に拡大・随時受付・先着順）：豊後高田市「【入居者募集中】新婚さん・子育て家族応援住宅『ハピネス・ステージ』」（2026年9月10日更新）
// ・愛ターンお婿（むこ）さん奨励金（Iターン・妻の実家が市内・転入前は大分県外・転勤等は対象外・転入1年以内で5年以上居住の意思・夫または妻が50歳未満・10万円・婚姻日から申請日まで1年以内なら新婚生活応援金も受給可・子連れ転入は商品券等1万円分を追加・他の奨励金との併用不可）：豊後高田市「愛ターンお婿（むこ）さん奨励金」（2024年4月1日更新）
// ・子育て世代ステップファミリー応援金（20万円・再婚した日から1年以内の世帯で申請日から2年以上の定住意思・18歳未満の子を扶養・世帯員全員が市内に住所・市税等の滞納なし）：豊後高田市「子育て世代ステップファミリー応援金」（2022年10月25日更新）。金額と要件はページ内の画像（案内チラシ）から転記
// ・縁結びお世話人（市内在住または市内勤務・養成講座の受講等で市が認定）と縁結び奨励金10万円：豊後高田市「縁結びしてみませんか？～縁結びお世話人・縁結び奨励金のご紹介～」（2022年10月25日更新）
// ・みんなde婚活応援事業（婚活応援隊登録団体の交流会：募集10人以上・上限5万円（飲食部分を除く）、登録飲食店の交流会：参加者1人1,500円、縁結びお世話人のお見合い：1回5,000円・1年度5回まで）：豊後高田市「みんなde婚活応援事業～あなたも婚活応援してみませんか？～」（2022年10月25日更新）
// ・新婚・子育て世帯家賃応援金（ぶんごたかだ生活応援住宅リフォーム事業で改修した民間賃貸住宅に入居した新婚・子育て世帯に36,000円・1回限り・対象物件3件）：豊後高田市「新婚・子育て世帯家賃応援金」（2024年3月12日更新）
// ・オリジナル婚姻届（市の花コスモス）と記念用台紙（地域活力創造課）：豊後高田市「豊後高田市オリジナル婚姻届・出生届」（2022年10月25日更新）
// ・OITAえんむす部の補助一覧に豊後高田市（地域活力創造課 定住促進係・10,000円・新規入会登録料／更新料）：OITAえんむす部 出会いサポートセンター「会員向け費用補助のご案内」
// ・2019〜2025年の婚姻件数・出生数（豊後高田市・大分県）、2025年の婚姻件数・離婚件数（中津市・宇佐市・豊後高田市・国東市）：厚生労働省「人口動態統計（確定数）」中巻 総覧 第2表（44大分県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別（e-Stat・各年）。増減率・平均は当サイト算出
// ・年齢別未婚者数・配偶関係不詳（豊後高田市・大分県・全国）：総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表（e-Stat）。未婚率（配偶関係不詳を除いて算出）と人数の合計・倍率は当サイト算出
// ・結婚新生活支援事業（国の交付金による新居費用の補助）：2026-12-03 時点で市の「結婚促進」「定住支援情報」の分類に案内を確認できず（本文に記載）
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・当サイトDBに大分県の相談所データはなく、/agency/ へのリンクは掲載しない

const CITY = "https://www.city.bungotakada.oita.jp";
const KEKKON_CAT_URL = `${CITY}/life/1/19/63/`;
const DEAI_URL = `${CITY}/soshiki/5/1717.html`;
const SHINKON_URL = `${CITY}/soshiki/5/1718.html`;
const HAPPINESS_URL = `${CITY}/soshiki/5/1556.html`;
const MUKO_URL = `${CITY}/soshiki/5/2285.html`;
const STEP_URL = `${CITY}/soshiki/5/2055.html`;
const ENMUSUBI_URL = `${CITY}/soshiki/5/1720.html`;
const MINNA_URL = `${CITY}/soshiki/5/1719.html`;
const YACHIN_URL = `${CITY}/soshiki/5/1929.html`;
const KONIN_TODOKE_URL = `${CITY}/soshiki/5/1574.html`;
const TEIJU_CAT_URL = `${CITY}/life/1/19/62/`;
const EVENT_FORM_URL = "https://logoform.jp/form/uzbu/1871777";
const ENMUSUBU_SUBSIDY_URL = "https://oita-enmusubu.com/subsidy/";
const VITAL_2025_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503636";
const VITAL_2019_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000031981500";
const CENSUS_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032142476&fileKind=0";

// 人口動態統計（確定数）中巻 総覧 第2表（44大分県）から転記（各年・件数）
const trend = [
  { year: 2019, city: 66, cityBirth: 127, oita: 4954 },
  { year: 2020, city: 53, cityBirth: 148, oita: 4406 },
  { year: 2021, city: 58, cityBirth: 166, oita: 4118 },
  { year: 2022, city: 66, cityBirth: 121, oita: 4037 },
  { year: 2023, city: 50, cityBirth: 105, oita: 3689 },
  { year: 2024, city: 56, cityBirth: 107, oita: 3608 },
  { year: 2025, city: 64, cityBirth: 110, oita: 3742 },
];

// 同 2025年 国東半島・県北の近隣市（件数）
const neighbors = [
  { area: "中津市", marriage: 310, divorce: 142 },
  { area: "宇佐市", marriage: 127, divorce: 70 },
  { area: "豊後高田市", marriage: 64, divorce: 20 },
  { area: "国東市", marriage: 54, divorce: 17 },
];

// 令和2年国勢調査 第4-3表（国籍総数）。未婚率は 未婚 ÷（総数 − 配偶関係不詳）で当サイト算出
const census = [
  { age: "25〜29歳", bM: "66.6%", bF: "52.5%", oM: "68.8%", oF: "57.4%", jM: "72.9%", jF: "62.4%" },
  { age: "30〜34歳", bM: "45.7%", bF: "28.7%", oM: "45.5%", oF: "33.2%", jM: "47.4%", jF: "35.2%" },
  { age: "35〜39歳", bM: "38.1%", bF: "21.7%", oM: "34.9%", oF: "23.7%", jM: "34.5%", jF: "23.6%" },
  { age: "40〜44歳", bM: "31.7%", bF: "21.0%", oM: "29.0%", oF: "20.5%", jM: "29.1%", jF: "19.4%" },
  { age: "45〜49歳", bM: "29.2%", bF: "17.1%", oM: "25.9%", oF: "18.1%", jM: "27.2%", jF: "17.6%" },
];

// 同 第4-3表 豊後高田市の未婚者数（25〜29歳・30〜34歳・35〜39歳）
const unmarriedMale = [253, 205, 197];
const unmarriedFemale = [227, 139, 112];

export const metadata: Metadata = {
  title: "豊後高田市の婚活｜OITAえんむす部の登録料1万円を市が助成、新婚生活応援金10万円・縁結びお世話人と婚姻件数の推移",
  description:
    "豊後高田市は、OITAえんむす部の入会登録料10,000円の助成、市主催の婚活イベント、縁結びお世話人、新婚生活応援金10万円などで結婚を支援しています。2019〜2025年の婚姻件数、年代別未婚率、民間の結婚相談所との費用の違いを公式情報と統計で整理しています。",
  alternates: { canonical: "/knowledge/bungotakada/" },
};

const faqs = [
  {
    q: "豊後高田市のOITAえんむす部の登録料助成は誰が受けられますか？",
    a: "豊後高田市の案内によると、豊後高田市内に住所があり居住している方で、令和8年4月1日以降にOITAえんむす部 出会いサポートセンターへ新たに入会する方、または登録を更新する方が対象です。過去にこの助成を受けたことがないこと、市税の滞納がないことも要件です。助成額は入会登録料と同じ10,000円です（2026年12月3日確認）。申請方法の詳細は、市の地域活力創造課 定住促進係（0978-25-6392）にお問い合わせください。",
  },
  {
    q: "豊後高田市の婚活イベントの予定を教えてください。",
    a: "2026年12月3日時点で市が募集しているのは、2027年1月24日（日）11時〜14時に空気の森キャンプ場で開催される「モルック＆焚き火のつどい」です。対象は概ね25〜45歳の独身男女各6名、参加費は3,000円（ビュッフェ付）で、申込みの締切は2027年1月15日（金）です。応募者が多い場合は市内在住者を優先し、その後に抽選となります。1月20日以降のキャンセルにはキャンセル料3,000円がかかります。",
  },
  {
    q: "豊後高田市の新婚生活応援金はいくらですか？",
    a: "1組10万円です。婚姻届の提出後1年以内に豊後高田市に住み、支給後2年以上住むことを誓約した夫婦で、夫婦の双方または一方が50歳未満であること、市税等の滞納がないこと、夫婦ともに過去に受給していないことが要件です。申請は婚姻届の提出日から1年以内に、市役所の地域活力創造課へ行います（郵送も可）。",
  },
  {
    q: "親や知人が豊後高田市の婚活を手伝う方法はありますか？",
    a: "市は、独身者の親御さんや「縁結びお世話人」などが婚活や縁結びについて話せる「婚活サロン」を、原則として毎月第2金曜日の18時〜19時に中央公民館で開いています（次回は2027年1月8日）。また、養成講座の受講などを経て市から認定を受けた縁結びお世話人が引き合わせた独身者が結婚して市内に定住した場合、お世話人に縁結び奨励金10万円が支給されます。",
  },
  {
    q: "豊後高田市の婚姻件数はどのくらいですか？",
    a: "厚生労働省の人口動態統計（確定数）によると、豊後高田市の婚姻件数は2025年が64件で、2019年の66件とほぼ同じ水準です（約3.0%減・当サイト算出）。同じ期間に大分県全体は4,954件から3,742件へ約24.5%減っています。豊後高田市は年ごとの件数が50〜66件の範囲で増減しており、規模が小さいため傾向は目安としてご覧ください。",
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
  headline: "豊後高田市で婚活する方へ：OITAえんむす部の登録料助成と市の婚活イベント、縁結びお世話人、新婚生活応援金、婚姻件数と未婚率、民間の結婚相談所との比較",
  description:
    "豊後高田市の出会い応援（婚活促進）事業（婚活イベント・婚活サロン・縁結びお世話人・OITAえんむす部の登録料助成）、新婚生活応援金と新婚向けの住宅・奨励金、人口動態統計による婚姻件数の推移、国勢調査から算出した未婚率、民間の結婚相談所との費用の違いを整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-03",
  dateModified: "2026-12-29",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/bungotakada/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "豊後高田市の婚活支援と結婚相談所", item: "https://mu-su-bi-ba.com/knowledge/bungotakada/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

export default function KnowledgeBungotakada() {
  const first = trend[0];
  const last = trend[trend.length - 1];
  const cityDrop = (((first.city - last.city) / first.city) * 100).toFixed(1);
  const oitaDrop = (((first.oita - last.oita) / first.oita) * 100).toFixed(1);
  const cityAvg = (trend.reduce((s, t) => s + t.city, 0) / trend.length).toFixed(1);
  const perMonth = (last.city / 12).toFixed(1);
  const sumM = unmarriedMale.reduce((s, v) => s + v, 0);
  const sumF = unmarriedFemale.reduce((s, v) => s + v, 0);
  const ratio = (sumM / sumF).toFixed(1);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "豊後高田市の婚活支援と結婚相談所" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          豊後高田市で婚活する方へ：OITAえんむす部の登録料助成と市の婚活イベント、縁結びお世話人、新婚生活応援金、婚姻件数と未婚率、民間の結婚相談所との比較
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月29日（婚活サロンの次回日程を豊後高田市公式サイトで確認）。前回更新: 2026年12月3日（豊後高田市の各ページとOITAえんむす部「会員向け費用補助のご案内」は同日に各公式サイトで確認。婚姻件数は人口動態統計、未婚率は令和2年国勢調査から転記・算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />豊後高田市は、県のセンターの登録料助成と市主催のイベント、地域の「縁結びお世話人」で結婚を支援しています
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市内にお住まいの方が県の<strong>「OITAえんむす部 出会いサポートセンター」</strong>に入会・更新する場合、市が<strong>入会登録料10,000円を助成</strong>します（令和8年4月1日以降の入会・更新が対象。助成は1人1回）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市主催の婚活イベントとして、<strong>2027年1月24日（日）に「モルック＆焚き火のつどい」</strong>（概ね25〜45歳の男女各6名・参加費3,000円）が予定されています。申込みの締切は2027年1月15日（金）です（2026年12月3日時点）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>市が認定する<strong>「縁結びお世話人」</strong>が独身者の引き合わせを行い、親御さんなども参加できる<strong>婚活サロン</strong>を毎月開いています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚後は、市に定住する夫婦に<strong>新婚生活応援金10万円</strong>があります。再婚して18歳未満の子を育てる世帯には<strong>ステップファミリー応援金20万円</strong>、県外から妻の実家のある市へ転入する夫には<strong>愛ターンお婿さん奨励金10万円</strong>があります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>豊後高田市の婚姻件数は2025年が<strong>{last.city}件</strong>で、2019年（{first.city}件）とほぼ同じ水準です。同じ期間に大分県全体は<strong>約{oitaDrop}%減少</strong>しました（当サイト算出）。民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">豊後高田市の結婚支援の全体像</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              豊後高田市は、独身の方の出会いと結婚を応援する「出会い応援（婚活促進）事業」を行っています。担当は地域活力創造課 定住促進係（電話 0978-25-6392）です。市公式サイトの「結婚促進」の分類に掲載されている事業を、当サイトが2026年12月3日に確認し、次のとおり整理しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>対象</th><th className={th}>事業</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>独身の方</td><td className={td}>婚活イベント</td><td className={td}>市が企画する独身者向けのイベント・パーティー</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>独身の方</td><td className={td}>OITAえんむす部の登録料助成</td><td className={td}>県のセンターの入会登録料・更新料10,000円を助成</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>親御さん・支援者</td><td className={td}>婚活サロン</td><td className={td}>縁結びお世話人や独身者の親御さんなどが、婚活や縁結びについて話せる場（毎月第2金曜日）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>親御さん・支援者</td><td className={td}>縁結びお世話人・縁結び奨励金</td><td className={td}>市が認定したお世話人が独身者を引き合わせ、結婚・定住につながった場合に奨励金10万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>企業・団体・飲食店</td><td className={td}>婚活応援隊・みんなde婚活応援事業</td><td className={td}>社員や会員にイベント情報を知らせる企業・団体を募集。登録団体・登録飲食店が開く交流会に奨励金</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>結婚した方</td><td className={td}>新婚生活応援金ほか</td><td className={td}>新婚生活応援金10万円、ステップファミリー応援金20万円、愛ターンお婿さん奨励金10万円、新婚向けの市営住宅、オリジナル婚姻届</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              独身者本人だけでなく、親御さんや地域の世話役、市内の企業・飲食店にも役割を設けている点が、豊後高田市の事業の特徴です。なお、市の婚活イベントのこれまでの開催回数や参加者数、カップル成立数、縁結びお世話人の人数は、市の各ページでは確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KEKKON_CAT_URL} {...ext}>豊後高田市「結婚促進」</a>・<a href={DEAI_URL} {...ext}>「出会い応援（婚活促進）事業【1月24日イベント開催】」（2026年11月24日更新）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">OITAえんむす部の登録料助成（10,000円）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>助成額</td><td className={td}>10,000円（OITAえんむす部の入会登録料と同額）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>対象となる手続き</td><td className={td}>令和8年4月1日以降の新規入会、または登録の更新</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>助成対象者</td><td className={td}>豊後高田市内に住所があり居住している方／過去にこの助成を受けたことがない方／市税の滞納がない方</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>問い合わせ先</td><td className={td}>地域活力創造課 定住促進係（0978-25-6392）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              OITAえんむす部は大分県が運営する会員制の結婚支援センターで、入会登録料10,000円（2年間有効）のほかに月会費や成婚料はかかりません。センターの「会員向け費用補助のご案内」には、登録料を補助する6市町が掲載されており、豊後高田市の補助額は10,000円です（中津市は7,000円）。センターの対象年齢・入会条件・お見合いのルール・登録者数は、当サイトの<Link href="/knowledge/oita/" className="text-[#A08447] underline">大分県の結婚支援（OITAえんむす部）</Link>で整理しています。申請の時期や必要書類は市の案内に記載がないため、入会前に定住促進係へ確認することをおすすめします。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={DEAI_URL} {...ext}>豊後高田市「出会い応援（婚活促進）事業」（2026年11月24日更新）</a>・<a href={ENMUSUBU_SUBSIDY_URL} {...ext}>OITAえんむす部 出会いサポートセンター「会員向け費用補助のご案内」</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">市の婚活イベントと婚活サロン（2026年12月29日時点）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>モルック＆焚き火のつどい</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>日時</td><td className={td}>2027年1月24日（日）11時〜14時</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>場所</td><td className={td}>空気の森キャンプ場</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>定員</td><td className={td}>概ね25歳〜45歳の独身男女 各6名（友人などと一緒に申込み可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>参加費</td><td className={td}>3,000円（ビュッフェ付）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>申込み</td><td className={td}>市の案内ページに掲載の応募フォームから。締切は2027年1月15日（金）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>選考・キャンセル</td><td className={td}>応募者多数の場合は市内在住者を優先し、その後に抽選。1月20日（水）以降のキャンセルはキャンセル料3,000円</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              市外にお住まいの方の参加可否は明記されていませんが、応募者が多い場合は市内在住者が優先されます。定員は男女各6名と少人数のため、参加を検討している方は早めの申込みが目安です。
            </p>
            <p>
              婚活サロンは、縁結びお世話人や独身者の親御さんをはじめ、豊後高田市に住む意思のある独身者であればどなたでも参加できる相談の場です。原則として毎月第2金曜日の18時〜19時に中央公民館 研修室1で開かれ、次回は2027年1月8日（金）です（日程は変更になる場合があります）。独身者の身上書を持参すると話がしやすいと案内されていますが、その場合は本人の了承を得るよう求められています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={DEAI_URL} {...ext}>豊後高田市「出会い応援（婚活促進）事業【1月24日イベント開催】」（2026年11月24日更新）</a>（2026年12月3日確認）。応募フォーム（<a href={EVENT_FORM_URL} {...ext}>logoform.jp</a>）は市のページから案内されている外部サービスです。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">縁結びお世話人とみんなde婚活応援事業</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              豊後高田市は、独身男女の縁を結んで結婚・定住まで導く方を「縁結びお世話人」として認定しています。対象は、市内在住または市内の事業所に勤務している方で、市または市の委託先が主催する養成講座を受講するなどして、市から認定証を交付された方です。お世話人には、次の奨励金が用意されています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>奨励金</th><th className={th}>対象</th><th className={th}>金額</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>縁結び奨励金</td><td className={td}>お世話人が引き合わせた独身者が結婚して市内に定住した場合</td><td className={td}>10万円</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>縁結びお世話人お見合い事業</td><td className={td}>結婚後に市内に住む見込みのある独身男女のお見合い（3親等以内の親族は対象外・同じ男女の2回目以降は対象外）</td><td className={td}>1回5,000円（1年度5回まで）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>みんなde婚活応援イベント開催事業</td><td className={td}>婚活応援隊の登録団体が開く、募集人数10人以上の交流会・講習会（参加者の半数以上が市内在住・勤務。企業内のみの交流会は対象外）</td><td className={td}>上限5万円（飲食部分を除く）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>婚活応援店舗イベント開催事業</td><td className={td}>婚活応援隊に登録した飲食店が開く、募集人員10人以上の交流会</td><td className={td}>参加者1人あたり1,500円</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              独身の方にとっては、市主催のイベント以外にも、地域の団体や飲食店が開く交流会、お世話人によるお見合いが出会いの機会になります。ただし、これらの交流会の開催予定は市のページに一覧として掲載されていないため、当サイトでは確認できませんでした。お世話人の紹介を希望する場合は、婚活サロンや定住促進係で相談するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ENMUSUBI_URL} {...ext}>豊後高田市「縁結びしてみませんか？～縁結びお世話人・縁結び奨励金のご紹介～」（2022年10月25日更新）</a>・<a href={MINNA_URL} {...ext}>「みんなde婚活応援事業～あなたも婚活応援してみませんか？～」（2022年10月25日更新）</a>・<a href={DEAI_URL} {...ext}>「出会い応援（婚活促進）事業」（2026年11月24日更新）</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚後の支援（新婚生活応援金10万円・住宅・奨励金）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>制度</th><th className={th}>金額</th><th className={th}>主な要件</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>新婚生活応援金</td><td className={td}>10万円</td><td className={td}>婚姻届の提出後1年以内に市に居住し、支給後2年以上の居住を誓約／夫婦の双方または一方が50歳未満／市税等の滞納なし／夫婦ともに未受給。婚姻届の提出日から1年以内に申請（郵送可）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>子育て世代ステップファミリー応援金</td><td className={td}>20万円</td><td className={td}>再婚した日（婚姻届提出日）から1年以内の世帯で、申請日から2年以上の定住意思がある／18歳未満の子を扶養／同居の世帯員全員が市内に住所／世帯員全員が市税等の滞納なし</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>愛ターンお婿（むこ）さん奨励金</td><td className={td}>10万円（子連れの転入は商品券等1万円分を追加）</td><td className={td}>夫がIターンで、妻の実家（父母のどちらかが居住）が市内／転入前は大分県外（転勤等は対象外）／転入1年以内で5年以上居住の意思／夫または妻が50歳未満</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>新婚・子育て世帯家賃応援金</td><td className={td}>36,000円（1回限り）</td><td className={td}>市の「ぶんごたかだ生活応援住宅リフォーム事業」で改修した民間賃貸住宅（掲載3件）に入居した新婚世帯・子育て世帯</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              愛ターンお婿さん奨励金の案内には、婚姻日から申請日まで1年以内であれば、新婚生活応援金も受け取れると記載されています。一方で、愛ターンお婿さん奨励金は「ウェルカム未来の高田っ子応援金」「女子ターン奨励金」「孫ターン奨励金」とは併用できません。ステップファミリー応援金の金額と要件は、市のページ内の案内画像に記載されているものを転記しました。新婚生活応援金と愛ターンお婿さん奨励金のページは2024年4月1日、ステップファミリー応援金のページは2022年10月25日の更新のため、申請前に最新の要件を市へご確認ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>新婚向けの市営住宅「ハピネス・ステージ」</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>所在地・間取り</td><td className={td}>豊後高田市来縄3117番地11／鉄筋コンクリート造3階建て・3DK（68.68平方メートル）・駐車場2台無料</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>家賃・敷金</td><td className={td}>月4万円（延長期間中は48,000円）／敷金12万円（家賃3か月分）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>入居期間</td><td className={td}>5年間（1年間延長できる場合あり）</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>主な入居要件</td><td className={td}>申込み前2年以内に婚姻届を出した夫婦、または申込日から3か月以内に婚姻届を出すことが確実な男女（令和7年4月からは子が全員未就学児の子育て世帯も対象）／いずれかが50歳未満／前年所得の合計が189万6千円以上584万4千円以下／いずれかが就労または就労予定</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>募集状況</td><td className={td}>1戸（302号室）を随時受付・先着順（2026年9月10日更新の案内）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              このほか、市の花「コスモス」を基調にしたオリジナルの記念用婚姻届があり、届け出の前に地域活力創造課へ持参すると、記入した婚姻届を記念用の台紙にコピーして渡してもらえます。なお、国の交付金を活用して新居の費用を補助する「結婚新生活支援事業」については、2026年12月3日時点で市の「結婚促進」「定住支援情報」の分類に案内を確認できませんでした。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SHINKON_URL} {...ext}>豊後高田市「新婚さん応援事業のご案内」（2024年4月1日更新）</a>・<a href={STEP_URL} {...ext}>「子育て世代ステップファミリー応援金」（2022年10月25日更新）</a>・<a href={MUKO_URL} {...ext}>「愛ターンお婿（むこ）さん奨励金」（2024年4月1日更新）</a>・<a href={YACHIN_URL} {...ext}>「新婚・子育て世帯家賃応援金」（2024年3月12日更新）</a>・<a href={HAPPINESS_URL} {...ext}>「【入居者募集中】新婚さん・子育て家族応援住宅『ハピネス・ステージ』」（2026年9月10日更新）</a>・<a href={KONIN_TODOKE_URL} {...ext}>「豊後高田市オリジナル婚姻届・出生届」（2022年10月25日更新）</a>・<a href={TEIJU_CAT_URL} {...ext}>「定住支援情報」</a>（いずれも2026年12月3日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">豊後高田市の婚姻件数の推移（2019〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              厚生労働省の人口動態統計（確定数）の市区町村別の表から、豊後高田市と大分県の婚姻件数、豊後高田市の出生数を転記しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年</th><th className={th}>豊後高田市 婚姻件数</th><th className={th}>豊後高田市 出生数</th><th className={th}>大分県 婚姻件数</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}年</td><td className={td}>{t.city}件</td><td className={td}>{t.cityBirth}人</td><td className={td}>{t.oita.toLocaleString("ja-JP")}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              豊後高田市の婚姻件数は、2019年の{first.city}件に対して2025年は{last.city}件で、約{cityDrop}%の減少にとどまっています。同じ期間に大分県全体は{first.oita.toLocaleString("ja-JP")}件から{last.oita.toLocaleString("ja-JP")}件へ約{oitaDrop}%減っており、県全体と比べると件数が保たれています（いずれも当サイト算出）。7年間の平均は年{cityAvg}件、2025年の{last.city}件は1か月あたり約{perMonth}件に相当します。ただし、年ごとの件数は50〜66件の範囲で上下しており、この統計だけでは市の結婚支援の効果かどうかを判断できません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>近隣の市（2025年）</th><th className={th}>婚姻件数</th><th className={th}>離婚件数</th></tr></thead>
                <tbody>
                  {neighbors.map((v) => (
                    <tr key={v.area} className="border-t border-[#E5DCCF]"><td className={td}>{v.area}</td><td className={td}>{v.marriage}件</td><td className={td}>{v.divorce}件</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={VITAL_2025_URL} {...ext}>厚生労働省「人口動態統計（確定数）2025年 中巻 総覧 第2表（44大分県）人口動態総覧（件数），都道府県・市部－郡部－保健所－市区町村別」（e-Stat）</a>・<a href={VITAL_2019_URL} {...ext}>同 2019年</a>ほか2020〜2024年の同表（いずれも2026年12月3日確認）。増減率・平均・1か月あたりの件数は当サイトが算出したものです。人口千人当たりの婚姻率は掲載していません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">豊後高田市の年代別未婚率（令和2年国勢調査）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>豊後高田市 男性</th><th className={th}>豊後高田市 女性</th><th className={th}>大分県 男性</th><th className={th}>大分県 女性</th><th className={th}>全国 男性</th><th className={th}>全国 女性</th></tr></thead>
                <tbody>
                  {census.map((c) => (
                    <tr key={c.age} className="border-t border-[#E5DCCF]"><td className={td}>{c.age}</td><td className={td}>{c.bM}</td><td className={td}>{c.bF}</td><td className={td}>{c.oM}</td><td className={td}>{c.oF}</td><td className={td}>{c.jM}</td><td className={td}>{c.jF}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              未婚率は、各年齢の人口から配偶関係「不詳」を除いた人数に占める未婚者の割合として当サイトが算出しました。豊後高田市の女性は、25〜29歳で52.5%、30〜34歳で28.7%と、大分県（57.4%・33.2%）や全国（62.4%・35.2%）より低い水準です。一方、男性は35歳以上の各年代で大分県を上回り、35〜39歳で38.1%（大分県34.9%・全国34.5%）、45〜49歳で29.2%（同25.9%・27.2%）です。
            </p>
            <p>
              豊後高田市の25〜39歳の未婚者は男性{sumM}人に対して女性{sumF}人で、男性が女性の約{ratio}倍です（当サイト算出）。市内だけでお相手を探すと選択肢が限られやすいため、市のイベントやお世話人の紹介に加えて、県全体の会員から探せるOITAえんむす部（市の助成で登録料の負担なく入会可能）や、オンラインで活動できる結婚相談所も含めて検討するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} {...ext}>総務省統計局「令和2年国勢調査 人口等基本集計」第4-3表 男女，年齢（5歳階級），配偶関係，国籍総数か日本人別人口及び平均年齢（15歳以上）（e-Stat）</a>（2026年12月3日確認）。未婚率と人数の合計・倍率は当サイトが算出したもので、国勢調査は常住地による集計です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公的な支援と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>お相手の探し方</th></tr></thead>
                <tbody>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>豊後高田市の婚活イベント</td><td className={td}>1回ごとの参加費（2027年1月24日の回は3,000円）</td><td className={td}>市が企画するイベントで直接出会う</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>縁結びお世話人</td><td className={td}>市の案内に利用者の費用の記載なし</td><td className={td}>市が認定したお世話人が独身者を引き合わせる</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>OITAえんむす部（大分県）</td><td className={td}>入会登録料10,000円（2年間有効）。豊後高田市民は市が10,000円を助成（1回限り）</td><td className={td}>会員制のシステムで検索・AI紹介を受け、支援員の同席でお見合い</td></tr>
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円（中央値399,200円）</td><td className={td}>各社の方式による（担当者の紹介・会員検索など）</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              豊後高田市にお住まいの方は、市の助成を利用すればOITAえんむす部に登録料の負担なく入会できるため、まず県のセンターと市のイベントを利用し、そのうえで必要に応じて民間の結婚相談所を検討する順番が費用面では合理的です。担当者との継続的な面談や、交際中の細かな助言を重視する場合は、民間の結婚相談所と比較して検討するのが目安です。当サイトの相談所データベースには、2026年12月3日時点で大分県内の結婚相談所の収録はありません。県外の拠点では、<Link href="/area/fukuoka/" className="text-[#A08447] underline">福岡の結婚相談所</Link>や<Link href="/knowledge/kitakyushu/" className="text-[#A08447] underline">北九州市の婚活支援</Link>のページもご参照ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。公的な支援の費用は、<a href={DEAI_URL} {...ext}>豊後高田市「出会い応援（婚活促進）事業」</a>・<a href={ENMUSUBU_SUBSIDY_URL} {...ext}>OITAえんむす部「会員向け費用補助のご案内」</a>で2026年12月3日に確認した内容です。OITAえんむす部の料金・有効期間・お見合いの方式は、当サイトの<Link href="/knowledge/oita/" className="underline">大分県のページ</Link>（2026年11月18日確認）にもとづきます。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/fujinomiya/" className={pill}>富士宮市の婚活支援</Link>
            <Link href="/knowledge/hokkaido/" className={pill}>北海道の婚活支援</Link>
            <Link href="/knowledge/obama/" className={pill}>小浜市の婚活支援</Link>
            <Link href="/knowledge/miyama/" className={pill}>みやま市の婚活支援</Link>
            <Link href="/knowledge/oita/" className={pill}>大分県の結婚支援（OITAえんむす部）</Link>
            <Link href="/knowledge/nakatsu/" className={pill}>中津市の婚活支援</Link>
            <Link href="/knowledge/kitakyushu/" className={pill}>北九州市の婚活支援</Link>
            <Link href="/area/fukuoka/" className={pill}>福岡の結婚相談所</Link>
            <Link href="/knowledge/saikon/" className={pill}>離婚後の再婚</Link>
            <Link href="/knowledge/single-father/" className={pill}>シングルファザーの再婚</Link>
            <Link href="/knowledge/single-mother/" className={pill}>シングルマザーの再婚</Link>
            <Link href="/compare/30s/" className={pill}>30代の結婚相談所比較</Link>
            <Link href="/knowledge/40s/" className={pill}>40代の婚活の現状</Link>
            <Link href="/compare/online/" className={pill}>オンライン型の結婚相談所</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/compare/" className={pill}>24社の料金比較</Link>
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

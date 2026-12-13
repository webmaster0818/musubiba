import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 数値・条文はすべて一次情報から転記（2026-12-14 確認）。
// ・未婚率：総務省統計局「令和2年国勢調査 抽出詳細集計」第7表（男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数・全国）
//   総数（statInfId=000032266803）・配偶関係「不詳」（000032266805）・未婚（000032266818）、地域「00000_全国」、
//   職業「62_船舶・航空機運転従事者」と「0_総数」、従業上の地位「0_総数」（列I）、男女「1_男」、年齢 25〜29歳〜50〜54歳。
//   未婚率＝未婚 ÷（総数 − 不詳）で当サイトが計算。就業者全体の30〜34歳（男45.7%・女41.8%）は兄弟ページ（biyoushi・kenkyuusha・hoikushi）と一致することを確認。
//   62 男：25〜29歳 1,420/(2,090−0)=67.9%、30〜34歳 640/2,030=31.5%、35〜39歳 440/2,300=19.1%、40〜44歳 320/2,800=11.4%、
//   45〜49歳 390/3,070=12.7%、50〜54歳 400/3,730=10.7%。就業者全体 男：71.9%・45.7%・32.2%・26.6%・24.0%・20.6%。
//   62 女は総数470人と少ないため年齢別の未婚率は掲載しない。
//   第7表の職業は中分類までで、小分類「航海士」単独の未婚率は算出できない。中分類62は 62a 船長・航海士・運航士（漁労船を除く），水先人／
//   623 船舶機関長・機関士（漁労船を除く）／624 航空機操縦士 からなる。甲板員（63a）は中分類「63_その他の輸送従事者」（車掌等を含む。63a は63の10.4%）、
//   漁船の船長・航海士（482）は中分類「48_漁業従事者」に含まれるため、未婚率の表には使っていない。
// ・小分類別の就業者数・年齢・平均年齢・単独世帯の有配偶就業者数：同 第9-1表（statInfId=000032266820、全国）。
//   62（男）に占める624 航空機操縦士の割合（年齢別）、62に占める62a+623の割合（20,860/27,900=74.8%）、40歳未満・65歳以上の割合、
//   女性の割合、単独世帯の有配偶就業者の割合（就業者数に対する割合）は当サイトによる計算。
// ・船員数：国土交通省「数字で見る海事2026」第3章 船員分野 図表3-1（各年10月1日現在、外国人を除く、乗組員＋予備船員）。
//   https://www.mlit.go.jp/maritime/content/002025890.pdf
// ・船員の分野別年齢構成：同 図表3-2（2025年10月1日現在）。グラフの数値ラベルを読み取り（外航・内航とも合計100.0%を確認）。
//   内航は 海事レポート2026 第5章 図表5-1（〜29歳20.5%・30〜49歳36.0%・50〜59歳20.9%・60〜69歳16.6%・70歳〜6.0%、50歳以上43.5%）と一致。
// ・女性船員数・30歳未満の内航船員数：国土交通省「海事レポート2026」第5章（https://www.mlit.go.jp/maritime/content/002025882.pdf）。
//   女性比率3.5%は 1,078 ÷（外航2,275＋内航28,753）で当サイトが計算。
// ・船員法（e-Gov法令検索 API v2、法令ID 322AC0000000100、2026-05-13 施行時点の版）：第1条・第60条・第61条・第65条の2・第71条・第74条・第75条・第76条・第79条・第87条。
// ・働き方の実態：交通政策審議会海事分科会船員部会「船員の働き方改革の実現に向けて」（令和2年9月）https://www.mlit.go.jp/maritime/content/001363582.pdf
//   Ⅱ（1）内航貨物船員の月間総労働時間238.06時間、Ⅱ（5）転職者96名中「休暇が十分に取れず、毎回長期乗船となる」28名、
//   Ⅱ（6）学生の不安「海上勤務における家族との関係や結婚生活」、Ⅲ（3）下船時期が雇入契約書で「不定」とされる例。
//   国土交通省海事局 説明会資料「船員法等の改正」（2022年4月スタート 船員の働き方改革）https://www.mlit.go.jp/maritime/content/001459357.pdf
//   「長期間乗船（３ヶ月乗船、１ヶ月休暇）」は内航船員の働き方の例として示されたもので、統計値ではない。求人票の「乗下船サイクル」欄も同資料。
// ・船員の賃金（船員労働統計調査）は本ページでは扱っていない。外航船員・航海士個別の乗船期間の統計は確認できなかった（未確認）。

const CENSUS_URL =
  "https://www.e-stat.go.jp/stat-search/files?page=1&toukei=00200521&tstat=000001136464&cycle=0&tclass1=000001136468&layout=datalist&tclass2val=0";
const CENSUS_T7_ALL_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266803&fileKind=0";
const CENSUS_T7_MIKON_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266818&fileKind=0";
const CENSUS_T7_FUSHO_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266805&fileKind=0";
const CENSUS_T9_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000032266820&fileKind=0";
const KAIJI_PAGE_URL = "https://www.mlit.go.jp/maritime/maritime_fr1_000103.html";
const KAIJI_NUM_URL = "https://www.mlit.go.jp/maritime/content/002025890.pdf";
const KAIJI_REPORT5_URL = "https://www.mlit.go.jp/maritime/content/002025882.pdf";
const SENIN_LAW_URL = "https://laws.e-gov.go.jp/law/322AC0000000100";
const HATARAKIKATA_PAGE_URL = "https://www.mlit.go.jp/maritime/maritime_tk4_000026.html";
const HATARAKIKATA_REPORT_URL = "https://www.mlit.go.jp/maritime/content/001363582.pdf";
const HOUKAISEI_URL = "https://www.mlit.go.jp/maritime/content/001459357.pdf";

const mikonM = [
  { age: "25〜29歳", ship: "67.9%", pilot: "33.0%", all: "71.9%" },
  { age: "30〜34歳", ship: "31.5%", pilot: "40.4%", all: "45.7%" },
  { age: "35〜39歳", ship: "19.1%", pilot: "32.2%", all: "32.2%" },
  { age: "40〜44歳", ship: "11.4%", pilot: "26.4%", all: "26.6%" },
  { age: "45〜49歳", ship: "12.7%", pilot: "28.0%", all: "24.0%" },
  { age: "50〜54歳", ship: "10.7%", pilot: "35.7%", all: "20.6%" },
];

const occ = [
  { name: "船長・航海士・運航士（漁労船を除く），水先人", n: "14,390人", f: "250人（1.7%）", avg: "51.4歳", u40: "23.9%", o65: "21.0%" },
  { name: "船舶機関長・機関士（漁労船を除く）", n: "6,470人", f: "30人（0.5%）", avg: "48.8歳", u40: "29.2%", o65: "16.2%" },
  { name: "甲板員，船舶技士・機関員", n: "14,360人", f: "260人（1.8%）", avg: "46.7歳", u40: "34.9%", o65: "13.0%" },
  { name: "船長・航海士・機関長・機関士（漁労船）", n: "6,510人", f: "10人（0.2%）", avg: "58.0歳", u40: "10.4%", o65: "33.2%" },
  { name: "（参考）就業者全体", n: "57,673,630人", f: "26,147,950人（45.3%）", avg: "48.0歳", u40: "31.9%", o65: "15.2%" },
];

const seninTrend = [
  { name: "外航船員", y15: "2,237人", y20: "2,200人", y25: "2,275人" },
  { name: "内航船員", y15: "27,490人", y20: "28,595人", y25: "28,753人" },
  { name: "漁業船員", y15: "19,075人", y20: "16,866人", y25: "13,709人" },
  { name: "その他（官公署船・港内作業船など）", y15: "15,482人", y20: "16,373人", y25: "17,105人" },
  { name: "合計", y15: "64,284人", y20: "64,034人", y25: "61,842人" },
];

const ageComp = [
  { age: "29歳以下", gaikou: "31.3%", naikou: "20.5%" },
  { age: "30〜39歳", gaikou: "33.1%", naikou: "18.0%" },
  { age: "40〜49歳", gaikou: "19.7%", naikou: "18.0%" },
  { age: "50〜59歳", gaikou: "12.6%", naikou: "20.9%" },
  { age: "60〜69歳", gaikou: "3.1%", naikou: "16.6%" },
  { age: "70歳以上", gaikou: "0.2%", naikou: "6.0%" },
];

const law = [
  { item: "労働時間（第60条）", body: "1日8時間以内。1週間は基準労働期間（1年以下の範囲で国土交通省令で定める期間）について平均40時間以内" },
  { item: "休日（第61条）", body: "基準労働期間について1週間あたり平均1日以上" },
  { item: "労働時間の限度（第65条の2）", body: "時間外労働をさせる場合も、1日14時間・1週間72時間が限度" },
  { item: "有給休暇の付与（第74条）", body: "同一事業の船舶で初めて6か月連続して勤務したとき、その後1年以内に付与。航海の途中などは延期できる" },
  { item: "有給休暇の日数（第75条）", body: "最初の6か月で15日、連続勤務3か月ごとに5日を加算。その後は連続勤務1年で25日。国内各港間のみを航海する沿海区域・平水区域の船舶は6か月で10日、1年で15日" },
  { item: "適用除外（第71条・第79条）", body: "労働時間・休日（第60条〜第69条）と有給休暇の章は漁船には適用されない" },
];

export const metadata: Metadata = {
  title: "航海士は結婚できない？国勢調査で見る30代前半男性の未婚率31.5%と、船員の乗船期間・有給休暇の制度",
  description:
    "令和2年国勢調査から当サイトが計算した船舶・航空機運転従事者の30〜34歳男性の未婚率は31.5%で、就業者全体（45.7%）を下回ります。航海士だけの未婚率は算出できない点、船員数・年齢構成と船員法の有給休暇・労働時間の上限も整理しています。",
  alternates: { canonical: "/knowledge/koukaishi/" },
};

const faqs = [
  {
    q: "航海士は結婚できないというのは本当ですか？",
    a: "公表統計で確認できる範囲では、そのような傾向は確認できません。令和2年国勢調査の配偶関係と職業を組み合わせた表は職業中分類までのため、航海士だけの未婚率は算出できません。航海士を含む中分類「船舶・航空機運転従事者」の男性の未婚率は、当サイトの計算で30〜34歳が31.5%、35〜39歳が19.1%で、就業者全体の男性（45.7%・32.2%）を下回ります。ただし、この中分類には航空機操縦士（30〜34歳男性の40.4%）も含まれるため、航海士の値そのものではありません。目安としてご覧ください。",
  },
  {
    q: "航海士や船員は何人いますか？女性はどのくらいですか？",
    a: "国土交通省「数字で見る海事2026」によると、2025年10月1日現在の船員数（外国人を除く）は61,842人で、内訳は外航船員2,275人、内航船員28,753人、漁業船員13,709人、その他17,105人です。「海事レポート2026」では、内航・外航の日本人船員約3万人のうち女性船員は1,078人とされています。令和2年国勢調査では、職業小分類「船長・航海士・運航士（漁労船を除く），水先人」の就業者は14,390人で、女性は250人（1.7%）です（割合は当サイトによる計算）。",
  },
  {
    q: "船員はどのくらいの期間乗船し、どのくらい休めますか？",
    a: "乗船期間を全国でまとめた統計は、当サイトでは確認できませんでした。国土交通省の船員法改正の説明会資料では、内航船員の働き方の例として「長期間乗船（３ヶ月乗船、１ヶ月休暇）」が挙げられています。交通政策審議会の船員部会のとりまとめ（令和2年9月）によると、各船舶の連続乗船の期間は労使の合意で決められており、法令は基準労働期間を通じて最長の連続乗船期間を定めています。実際の乗下船のサイクルは会社や船種によって異なるため、お相手に直接確認されることをおすすめします。",
  },
  {
    q: "船員の有給休暇は何日ですか？",
    a: "船員法第74条・第75条により、同一の事業に属する船舶で初めて6か月連続して勤務した船員には15日（連続勤務3か月を増すごとに5日を加算）、その後1年連続して勤務した船員には25日の有給休暇を与える必要があります。国内各港間のみを航海する沿海区域・平水区域の船舶の船員は、それぞれ10日・15日です。週休日や祝祭日の休日は有給休暇の日数に含めません（第76条）。なお、有給休暇の章は漁船には適用されません（第79条）。",
  },
  {
    q: "航海士と結婚した場合、乗船中は連絡が取れますか？",
    a: "船内の通信環境を全国でまとめた統計は、当サイトでは確認できませんでした。船員部会のとりまとめでは、内航船員のストレス解消法として「携帯電話が使えること」「陸上の家族、友人、恋人と連絡を取ること」が上位に挙がっています。国土交通省の資料に掲載された改正後の船員求人票には「船内LAN,Wi-fi設備への対応状況」の欄があります。乗船する船の航路や設備によって異なるため、交際の段階でお相手に確認されることをおすすめします。",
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
  headline: "航海士は結婚できない？国勢調査で見る未婚率と、船員の乗船期間・休暇の制度",
  description: "令和2年国勢調査の職業別配偶関係から計算した船舶・航空機運転従事者の年齢別未婚率、航海士など船舶関係の職業の人数・年齢、国土交通省の船員数・年齢構成・女性船員数、船員法の労働時間・休日・有給休暇の規定、船員の働き方改革の資料を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-14",
  dateModified: "2026-12-14",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/koukaishi/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "航海士・船員の結婚と婚活", item: "https://mu-su-bi-ba.com/knowledge/koukaishi/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";

export default function KnowledgeKoukaishi() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "航海士・船員の結婚と婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          航海士は結婚できない？国勢調査で見る未婚率と、船員の乗船期間・休暇の制度
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月14日（人数・制度は同日に総務省統計局・国土交通省の公表資料、e-Gov法令検索で確認。未婚率・割合は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />「航海士は結婚できない」と言える統計は確認できません。長期の乗船と休暇の取り方が確認点です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>国勢調査の配偶関係の表は職業中分類までのため、<strong>航海士だけの未婚率は公表されていません</strong>。航海士を含む「船舶・航空機運転従事者」の男性の未婚率は、30〜34歳で<strong>31.5%</strong>と、就業者全体の男性（45.7%）を下回ります（当サイトによる計算。航空機操縦士を含む値です）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>船員数は2025年10月1日現在で<strong>61,842人</strong>（うち内航船員28,753人・外航船員2,275人）です。内航・外航の日本人船員約3万人のうち女性は1,078人です（国土交通省）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>国土交通省の資料では、内航船員の働き方の例として<strong>「３ヶ月乗船、１ヶ月休暇」</strong>が挙げられています。乗船期間を全国でまとめた統計は確認できませんでした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>船員法では、有給休暇は<strong>最初の6か月の連続勤務で15日</strong>、その後1年の連続勤務で25日です（国内の沿海・平水区域のみを航海する船舶は10日・15日）。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">航海士を含む区分の年齢別未婚率（令和2年国勢調査から当サイトが計算）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の抽出詳細集計で、配偶関係と職業を組み合わせた表（第7表）は職業中分類までの集計です。航海士は小分類「船長・航海士・運航士（漁労船を除く），水先人」に含まれ、その上の中分類は「船舶・航空機運転従事者」です。この中分類は、船長・航海士など、船舶機関長・機関士、航空機操縦士の3つの区分からなる27,900人の区分で、船舶関係（船長・航海士などと機関長・機関士）が74.8%、航空機操縦士が25.2%を占めます（第9-1表から当サイトが計算）。
            </p>
            <p>
              当サイトでは、「船舶・航空機運転従事者」と「就業者全体」について、「未婚の人数 ÷（総数 − 配偶関係が不詳の人数）」で未婚率を計算しました。女性はこの中分類で470人と少ないため、男性のみを掲載しています。航海士だけの未婚率ではない点にご注意ください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢（男性）</th><th className={th}>船舶・航空機運転従事者の未婚率</th><th className={th}>就業者全体の未婚率</th><th className={th}>（参考）同区分に占める航空機操縦士の割合</th></tr></thead>
                <tbody>
                  {mikonM.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.ship}</td><td className={td}>{r.all}</td><td className={td}>{r.pilot}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              船舶・航空機運転従事者の男性の未婚率は、25〜54歳のすべての年齢階級で就業者全体を下回り、30〜34歳では31.5%（就業者全体45.7%）、40〜44歳では11.4%（同26.6%）です。ただし、30〜34歳ではこの区分の男性の40.4%が航空機操縦士で、表の値は航空機操縦士を含めた値です。
            </p>
            <p>
              甲板員（小分類「甲板員，船舶技士・機関員」）は、車掌などと同じ中分類「その他の輸送従事者」に含まれ、甲板員などはその10.4%にとどまります。漁船の船長・航海士は中分類「漁業従事者」に含まれます。いずれも中分類の値が船員の実態を表すとは言えないため、当サイトでは未婚率を掲載していません。
            </p>
            <p>
              年齢階級ごとの人数（総数から配偶関係の不詳を除いた人数）は男性の30〜34歳で約2,030人と少なく、人数は抽出による標本誤差を含み、10人単位に四捨五入されています。未婚率は2020年10月1日時点の状態を示すもので、個人の結婚のしやすさを示すものではない点にご留意ください。年齢別の未婚率の全体像は<Link href="/knowledge/tekireiki/" className="text-[#A08447] underline">結婚適齢期と平均初婚年齢</Link>のページで紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」（政府統計の総合窓口 e-Stat）</a> 第7表 男女，年齢（5歳階級），配偶関係，従業上の地位，職業（中分類）別就業者数（<a href={CENSUS_T7_ALL_URL} target="_blank" rel="noopener noreferrer" className="underline">総数</a>・<a href={CENSUS_T7_MIKON_URL} target="_blank" rel="noopener noreferrer" className="underline">未婚</a>・<a href={CENSUS_T7_FUSHO_URL} target="_blank" rel="noopener noreferrer" className="underline">配偶関係「不詳」</a>。全国、従業上の地位「総数」）、<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">第9-1表</a>（いずれも2026年12月14日確認）。未婚率と割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">航海士など船舶関係の職業の人数・年齢</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              令和2年国勢調査の職業小分類「船長・航海士・運航士（漁労船を除く），水先人」の就業者は14,390人で、女性は250人（1.7%）です。平均年齢は51.4歳で、40歳未満が23.9%、65歳以上が21.0%と、就業者全体（40歳未満31.9%・65歳以上15.2%）より年齢の高い人の割合が高くなっています（割合は当サイトによる計算）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>職業（小分類）</th><th className={th}>就業者数</th><th className={th}>うち女性</th><th className={th}>平均年齢</th><th className={th}>40歳未満</th><th className={th}>65歳以上</th></tr></thead>
                <tbody>
                  {occ.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF]"><td className={td}>{r.name}</td><td className={td}>{r.n}</td><td className={td}>{r.f}</td><td className={td}>{r.avg}</td><td className={td}>{r.u40}</td><td className={td}>{r.o65}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              同じ表には「単独世帯の有配偶就業者」（配偶者がいて一人で暮らしている就業者）の人数も掲載されています。男性の「船長・航海士・運航士（漁労船を除く），水先人」では380人で、男性就業者に対する割合は2.7%でした。男性就業者全体は2.0%です。この数字は調査時点で一人で暮らしているかどうかを示すもので、乗船による不在の長さを示すものではありません（割合は当サイトによる計算）。
            </p>
            <p>
              国勢調査の人数は、後述する国土交通省の船員数（2025年10月1日現在で61,842人）とは、調査の時点・対象・職業の区分が異なるため一致しません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CENSUS_T9_URL} target="_blank" rel="noopener noreferrer" className="underline">総務省統計局「令和2年国勢調査 抽出詳細集計」第9-1表 男女，年齢（5歳階級），職業（小分類）別就業者数，単独世帯の有配偶就業者及び自衛隊営舎内居住の単独有配偶就業者数及び平均年齢</a>（全国、2026年12月14日確認）。結果数値は10人単位に四捨五入され、抽出による標本誤差を含みます。割合は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">船員数と年齢構成（国土交通省）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国土交通省「数字で見る海事2026」によると、2025年10月1日現在の船員数は61,842人です。船員数は、日本の船舶所有者に雇用されている船員（外国人を除く）の乗組員数と予備船員数の合計です。2015年（64,284人）と比べると、漁業船員が5,366人減った一方、内航船員は1,263人増えています（増減数は当サイトによる計算）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>区分</th><th className={th}>2015年</th><th className={th}>2020年</th><th className={th}>2025年</th></tr></thead>
                <tbody>
                  {seninTrend.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF]"><td className={td}>{r.name}</td><td className={td}>{r.y15}</td><td className={td}>{r.y20}</td><td className={td}>{r.y25}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              年齢構成をみると、外航船員は39歳以下が64.4%を占める一方、内航船員は50歳以上が43.5%です（2025年10月1日現在）。「海事レポート2026」によると、30歳未満の内航船員は2020年の5,652人（全体の19.8%）から2025年には5,897人（同20.5%）に増えています。また、内航・外航の日本人船員約3万人のうち、女性船員は1,078人です。2025年の外航・内航船員数の合計（31,028人）に対する割合は約3.5%です（当サイトによる計算）。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>年齢</th><th className={th}>外航船員</th><th className={th}>内航船員</th></tr></thead>
                <tbody>
                  {ageComp.map((r) => (
                    <tr key={r.age} className="border-t border-[#E5DCCF]"><td className={td}>{r.age}</td><td className={td}>{r.gaikou}</td><td className={td}>{r.naikou}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={KAIJI_NUM_URL} target="_blank" rel="noopener noreferrer" className="underline">国土交通省「数字で見る海事2026」第3章 船員分野</a> 図表3-1 我が国船員数の推移・図表3-2 我が国船員の分野別年齢構成（各年10月1日現在、海事局調べ）、<a href={KAIJI_REPORT5_URL} target="_blank" rel="noopener noreferrer" className="underline">同「海事レポート2026」第5章 次世代を担う海事人材の確保・育成</a>（<a href={KAIJI_PAGE_URL} target="_blank" rel="noopener noreferrer" className="underline">掲載ページ</a>、いずれも2026年12月14日確認）。年齢構成は図表の数値を転記しています。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">船員法の労働時間・休日・有給休暇</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              船員法の「船員」は、日本船舶などに乗り組む船長・海員と予備船員をいいます（第1条）。船員の労働時間や休暇は、陸上の労働者とは別に船員法で定められています。主な規定は次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目（条文）</th><th className={th}>内容</th></tr></thead>
                <tbody>
                  {law.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.item}</td><td className={td}>{r.body}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              休日は1週間ごとではなく、基準労働期間を通じて平均で確保する仕組みです。このため、乗船中は休日が少なく、下船後にまとめて休むという働き方が制度上可能です。また、船舶所有者は妊娠中の女子を原則として船内で使用してはならず、出産後8週間を経過しない女子も同様です（第87条。医師が支障がないと認めた場合などの例外があります）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={SENIN_LAW_URL} target="_blank" rel="noopener noreferrer" className="underline">船員法（e-Gov法令検索）</a> 第1条・第60条・第61条・第65条の2・第71条・第74条・第75条・第76条・第79条・第87条（2026年12月14日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">乗船期間と休暇の実態（国土交通省の資料）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              乗船期間や休暇日数を全国でまとめた統計は、当サイトでは確認できませんでした（未確認）。国土交通省の資料で確認できた内容は次のとおりです。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>国土交通省海事局の説明会資料「船員法等の改正」では、内航船員の働き方として「長期間乗船（３ヶ月乗船、１ヶ月休暇）」「長時間労働（当直×２、荷役、出入港、事務･･･）」が挙げられています。これは働き方の例として示されたもので、平均値ではありません。</li>
              <li>交通政策審議会海事分科会船員部会のとりまとめ「船員の働き方改革の実現に向けて」（令和2年9月）によると、各船舶の連続乗船の期間は労使間の合意で決められ、法令は基準労働期間などを通じて最長の連続乗船期間を定めています。下船時期が雇入契約書で「不定」と記載される例があるとして、下船時期を明示させるべきとされました。</li>
              <li>同とりまとめに掲載された調査では、内航貨物船員の月間総労働時間は238.06時間で、建設業（180.3時間）、運輸業・郵便業（187.6時間）より長い傾向にあります。</li>
              <li>海上技術学校・海上技術短期大学校の卒業生への調査（回答者325名）では、転職者96名の転職理由として「休暇が十分に取れず、毎回長期乗船となる」が28名でした（複数回答）。</li>
              <li>海事関係の学生への意識調査では、船員として就職した場合に不安に感じることとして、人間関係や安全性のほか、「海上勤務における家族との関係や結婚生活」などが多く挙がっています。</li>
            </ul>
            <p>
              改正後の船員の求人票には「乗下船サイクル（乗船◯か月間・休暇◯か月間）」や「船内LAN,Wi-fi設備への対応状況」の欄が設けられています。乗船と休暇の周期は会社・船種・航路によって異なるため、お相手が実際にどのような周期で働いているかを確認することが大切です。転勤や単身赴任と結婚の関係については<Link href="/knowledge/tenkin/" className="text-[#A08447] underline">転勤族の結婚</Link>のページでも公的調査を紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={HOUKAISEI_URL} target="_blank" rel="noopener noreferrer" className="underline">国土交通省海事局 説明会資料「船員法等の改正」（2022年4月スタート 船員の働き方改革）</a>、<a href={HATARAKIKATA_REPORT_URL} target="_blank" rel="noopener noreferrer" className="underline">交通政策審議会海事分科会船員部会「船員の働き方改革の実現に向けて」（令和2年9月）</a> Ⅱ 船員の働き方・生活の現状、Ⅲ（3）休暇取得のあり方（<a href={HATARAKIKATA_PAGE_URL} target="_blank" rel="noopener noreferrer" className="underline">国土交通省「船員の働き方改革」</a>、いずれも2026年12月14日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">航海士・船員との婚活で確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              上記の統計と制度をふまえ、当サイトでは、交際の段階で次の点を話し合っておくことをおすすめします。いずれも勤務先や船種によって大きく異なるため、一般論ではなくお相手の状況を確認することが大切です。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>乗船している船の種類（外航・内航・漁船・官公署船など）と航路</li>
              <li>乗下船のサイクル（乗船期間と休暇期間）と、下船時期が事前に決まっているかどうか</li>
              <li>乗船中の連絡手段（船内の通信環境）</li>
              <li>結婚後の住まいと、乗船中の家事・育児の分担</li>
              <li>将来の陸上勤務（陸上職への異動や転職）の希望や可能性</li>
            </ul>
            <p className="text-xs text-[#2C2C2C]/55">※この一覧は当サイトの考えに基づくもので、統計から直接導いたものではありません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">航海士・船員との出会いを結婚相談所で探す場合</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              結婚相談所の会員に航海士・船員がどの程度在籍しているかについては、当サイトでは各社の会員構成を確認できていません。航海士・船員との出会いを希望される場合や、ご自身が船員で下船中に活動したい場合は、無料相談の際に、希望する職業の会員の状況、休暇期間に合わせたお見合いの調整のしやすさ、乗船中の活動休止の扱いを質問することをおすすめします。共働きを前提とした婚活については<Link href="/knowledge/tomobataraki/" className="text-[#A08447] underline">共働きを希望する方の婚活</Link>、結婚相談所での活動の流れは<Link href="/knowledge/flow/" className="text-[#A08447] underline">入会から成婚までの流れ</Link>、料金の比較は<Link href="/compare/" className="text-[#A08447] underline">24社の料金比較</Link>でご確認いただけます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、料金・条件は各社の公式サイトと無料相談でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">ほかの職業・働き方の統計</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              勤務地や居住のルールが特殊な職業として、<Link href="/knowledge/jieikan/" className="text-[#A08447] underline">自衛隊員との婚活</Link>（艦艇乗組員の船舶内居住の規定を含みます）、<Link href="/knowledge/keisatsu/" className="text-[#A08447] underline">警察官との婚活</Link>、<Link href="/knowledge/koumuin/" className="text-[#A08447] underline">公務員との婚活</Link>のページで、人数や制度を公的統計と法令で紹介しています。年齢別の未婚者の男女比は<Link href="/knowledge/mikon-danjohi/" className="text-[#A08447] underline">未婚者の男女比</Link>のページもあわせてご覧ください。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/piano-koushi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">ピアノ講師の結婚と婚活</Link>
            <Link href="/knowledge/deai-nenrei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚相手と出会う年齢</Link>
            <Link href="/knowledge/tenkin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">転勤族の結婚</Link>
            <Link href="/knowledge/jieikan/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">自衛隊員との婚活</Link>
            <Link href="/knowledge/keisatsu/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">警察官との婚活</Link>
            <Link href="/knowledge/koumuin/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">公務員との婚活</Link>
            <Link href="/knowledge/tomobataraki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">共働きを希望する方の婚活</Link>
            <Link href="/knowledge/tekireiki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚適齢期と未婚率</Link>
            <Link href="/knowledge/mikon-danjohi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">未婚者の男女比</Link>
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

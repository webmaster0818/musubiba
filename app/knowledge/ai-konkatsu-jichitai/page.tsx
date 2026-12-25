import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 事実はすべて一次情報から転記（2026-12-13 確認）。
// ・AIマッチングシステムの導入は32府県・結婚支援センターは37道府県（令和5年度末時点）、未設置10都府県の名称、都道府県別のセンター設置年度とAI導入年度の一覧：
//   こども家庭庁「若い世代の描くライフデザインや出会いを考えるワーキンググループ」資料5（2024年8月・PDF）
// ・AI導入数の推移（R2年度末17→R3年度末24→R4年度末31→R5年度末32）、センター数の推移（34→35→36→37）、結婚支援センターの実績（R2年度 マッチング数32,018組・成婚数1,748組）と成婚件数が小さく出る可能性の注記、
//   秋田県の交際転換率21.2%→43.9%（令和2年度 内閣府調査）・愛媛県の引合せ実施率13%→29%（平成30年度 愛媛県結婚支援ビッグデータ活用研究会）：こども家庭庁「令和6年度 行政事業レビュー公開プロセス 説明資料 地域少子化対策強化事業」（PDF）
// ・交付金の事業メニュー「自治体の結婚支援センターなどで使用するマッチングシステムについて、AIの活用等によって機能の高度化を図る取組」：こども家庭庁「令和8年度地域少子化対策重点推進交付金実施要領」（PDF）
// ・令和8年度の活用状況（愛知県「結婚支援センター事業」3,845万円・AIマッチングシステムによる引き合わせ、熊本市Kumarry運営事業4,400万円、広島県福山市「出会いの場創出事業」、大阪府泉佐野市「婚活ポータルサイト」）：こども家庭庁「令和8年度地域少子化対策重点推進交付金」活用状況（各都道府県PDF・令和8年6月25日現在）
// ・ハートマッチにいがたの不正アクセス（12月7日18時30分頃に保守管理事業者（株式会社愛媛電算）が感知・会員データ6,529件（退会者を含む）が漏えい・プロフィール写真等の画像は漏えいなし・サービス一時停止）：新潟県「県が運営する婚活マッチングシステムへの不正アクセスによる個人情報の漏えいについて（第1報）」（2026年12月8日更新）・「ハートマッチにいがた会員及び退会された旧会員の皆様へのお知らせ」（2026年12月11日更新）
// ・各県のシステム停止（理由・開始日時・再開時期）：各センター公式サイトのお知らせ・停止表示、岡山県「『おかやま縁むすびネット』システム及びホームページの停止に係る対応について」（2026年12月11日更新）、しずおかマリッジ臨時サイト（いずれも2026-12-13 閲覧）
// ・各センターの登録料・有効期間・実績：表の出典欄の各公式ページ（2026-12-13 確認）。1年あたりの登録料は当サイト算出
// ・民間相談所の1年総額：当サイト /knowledge/cost/ の22社実査値
// ・北海道・福岡県・長崎県・広島県の状況、停止中のシステムの多くの登録料、各県の停止が新潟県の事案と関係するかどうか（理由の記載がないもの）は確認できず（本文に記載）

const CFA_WG_URL =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/922e7b84-c3e8-47d2-b85e-a421f327d21d/5f405ff7/20240808_councils_lifedesign-wg_922e7b84_06.pdf";
const CFA_REVIEW_URL =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/ca6e69f8-26ba-4aed-821b-95831969e310/ba051eeb/20240607_project-review_2024_07.pdf";
const CFA_YORYO_URL =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/7c644ee1-62be-4fd3-908d-bb6ea40e039d/1a18aae8/20260611_policies_shoushika_koufukin_r8_03.pdf";
const CFA_KOUFUKIN_R8_URL = "https://www.cfa.go.jp/policies/shoushika/koufukin/r8";
const CFA_KOITAMA_URL =
  "https://www.cfa.go.jp/assets/contents/node/basic_page/field_ref_resources/922e7b84-c3e8-47d2-b85e-a421f327d21d/10255a25/20240828_councils_lifedesign-wg_922e7b84_13.pdf";
const NIIGATA_1_URL = "https://www.pref.niigata.lg.jp/sec/kodomokatei/0873307.html";
const NIIGATA_2_URL = "https://www.pref.niigata.lg.jp/sec/kodomokatei/0812101.html";
const OKAYAMA_URL = "https://www.pref.okayama.lg.jp/page/1070417.html";
const SHIZUOKA_TMP_URL = "https://sigma-jp.co.jp/education/public/shizumari_temporary/";
const MIE_URL =
  "https://deai-mie.jp/information/%e3%81%bf%e3%81%88%e3%82%80%e3%81%99%e3%81%b3%e3%82%b5%e3%83%bc%e3%83%93%e3%82%b9%e3%81%ae%e4%b8%80%e6%99%82%e5%81%9c%e6%ad%a2%e3%81%ab%e3%81%a4%e3%81%84%e3%81%a6/";
const TOTTORI_URL = "https://entry-tottori.jp/important/10439/";
const SHIMANE_URL = "https://www.shimane-enmusubi.com/archives/4651";
const TOYAMA_URL = "https://www.msc-toyama.jp/";

type Row = {
  pref: string;
  name: string;
  fee: string;
  feeNum: number;
  years: number;
  record: string;
  ai: string;
  src: string;
  srcLabel: string;
  page?: string;
};

// 2026年12月13日に公式サイトを閲覧でき、マッチングシステムの案内を確認できたもの（北から順）
const running: Row[] = [
  { pref: "青森県", name: "AI（あい）であう", fee: "10,000円（弘前市・県外にお住まいの方は12,000円）", feeNum: 10000, years: 2, record: "利用登録者800人・成婚退会165人（令和8年12月1日現在）", ai: "公式サイト", src: "https://adsc.jp/", srcLabel: "あおもり出会いサポートセンター", page: "/knowledge/aomori/" },
  { pref: "岩手県", name: "i‐サポ（12月24日時点で会員向けシステム停止中）", fee: "通常10,000円（県内30市町村が全額または半額を助成・令和7年10月1日現在）", feeNum: 10000, years: 2, record: "公式ページでは確認できず", ai: "県公式ページ", src: "https://www.pref.iwate.jp/kurashikankyou/kosodate/shoushika/1003458/1067589.html", srcLabel: "岩手県「i‐サポ」登録料助成について", page: "/knowledge/iwate/" },
  { pref: "宮城県", name: "みやマリ！", fee: "11,000円（入会面談時点で20歳代は5,500円）", feeNum: 11000, years: 2, record: "会員1,273名・お見合い10,143組・成婚退会267組（2021年11月のマッチング開始から、2026年11月30日現在）", ai: "公式サイト", src: "https://miya-mari.net/guide/", srcLabel: "みやぎ結婚支援センター", page: "/knowledge/sendai/" },
  { pref: "秋田県", name: "あきまっち", fee: "10,000円（県内全市町村が全額を助成）", feeNum: 10000, years: 2, record: "会員858人（令和8年11月末現在）・成婚報告者2,150人（平成23年からの累計）", ai: "公式サイト", src: "https://www.sukoyaka-akita.com/about/", srcLabel: "あきた結婚支援センター", page: "/knowledge/akita/" },
  { pref: "福島県", name: "はぴ福なび", fee: "10,000円（令和8年4月1日から39歳以下は無料）", feeNum: 10000, years: 2, record: "会員1,701人・お見合い実施数10,162人・交際人数4,812人（2026年9月末現在）", ai: "こども家庭庁資料（2016年導入）", src: "https://hapifukunavi.jp/hapifuku/", srcLabel: "ふくしま結婚・子育て応援センター", page: "/knowledge/iwaki/" },
  { pref: "茨城県", name: "であイバ", fee: "11,000円（県内在住・在勤などに該当しない方は22,000円）", feeNum: 11000, years: 3, record: "会員3,644人・新システムの成婚者359組（2021年4月1日から）", ai: "公式サイト", src: "https://www.ibccnet.com/new-system/", srcLabel: "いばらき出会いサポートセンター", page: "/knowledge/deaiba/" },
  { pref: "埼玉県", name: "恋たま", fee: "16,000円（住所地の市町村や勤務先が会員の方は11,000円）", feeNum: 16000, years: 2, record: "成婚退会772組・お見合い47,791組・交際18,294組（2018年10月の開設から）", ai: "こども家庭庁資料（2018年導入）", src: "https://koitama.jp/term/", srcLabel: "恋たま「入会金・条件」", page: "/knowledge/kumagaya/" },
  { pref: "東京都", name: "TOKYO縁結び", fee: "11,000円", feeNum: 11000, years: 2, record: "累計入会申込数 約42,000人（令和8年11月15日時点）", ai: "公式サイト", src: "https://www.futari-story.metro.tokyo.lg.jp/ai-matching/", srcLabel: "TOKYOふたりSTORY「AIマッチングシステム」", page: "/knowledge/kanto/" },
  { pref: "石川県", name: "縁結びマッチング（12月17日時点でシステム停止中）", fee: "10,000円", feeNum: 10000, years: 2, record: "公式ページでは確認できず", ai: "こども家庭庁資料（2022年導入）", src: "https://kekkon.i-oyacomi.net/matching/", srcLabel: "いしかわ結婚支援センター", page: "/knowledge/ishikawa/" },
  { pref: "福井県", name: "ふく恋", fee: "10,000円（新規の女性は半額、嶺南にお住まいの女性は無料のキャンペーンあり・令和9年3月31日まで）", feeNum: 10000, years: 2, record: "公式ページでは確認できず", ai: "公式サイト", src: "https://www.fukui-konkatsucafe.jp/matching_system", srcLabel: "ふくい婚活サポートセンター", page: "/knowledge/fukui/" },
  { pref: "愛知県", name: "あいマリ", fee: "無料（入会料・登録更新料・成婚料なし）", feeNum: 0, years: 2, record: "会員4,890名・マッチング6,542組・成婚65組（2026年11月30日時点）", ai: "公式サイト", src: "https://ai-mari.pref.aichi.jp/beginner", srcLabel: "あいち結婚サポートセンター", page: "/knowledge/okazaki/" },
  { pref: "滋賀県", name: "しが結", fee: "15,000円", feeNum: 15000, years: 2, record: "公式ページでは確認できず", ai: "県公式ページ", src: "https://www.pref.shiga.lg.jp/ja00/11635.html", srcLabel: "滋賀県「しが結」", page: "/knowledge/shiga/" },
  { pref: "京都府", name: "きょう婚ナビ", fee: "利用実費3,000円（1回限り）", feeNum: 3000, years: 2, record: "公式ページでは確認できず", ai: "公式サイト", src: "https://pref-kyoto-konkatsu.jp/faq/", srcLabel: "きょうと婚活応援センター「よくある質問」", page: "/knowledge/fukuchiyama/" },
  { pref: "兵庫県", name: "はばタン会員", fee: "5,000円（年間）", feeNum: 5000, years: 1, record: "会員登録者3,351人（R7年度実績）・累積成婚2,300組（イベント等による成婚を含む）", ai: "公式サイト", src: "https://habatan-hyogo.jp/pages/habatan_top", srcLabel: "ひょうご出会いサポートセンター", page: "/knowledge/hyogo-deai/" },
  { pref: "佐賀県", name: "さが出会いサポートセンター", fee: "5,000円（年間）", feeNum: 5000, years: 1, record: "これまでの成婚数331・現在の交際数49（2026年9月末現在）", ai: "公式サイト", src: "https://sagadeai.com/main/422.html", srcLabel: "さが出会いサポートセンター「ご利用案内」", page: "/knowledge/saga/" },
  { pref: "大分県", name: "OITAえんむす部", fee: "10,000円", feeNum: 10000, years: 2, record: "登録者 男性928名・女性756名、交際266組、成婚295組（2026年12月13日現在）", ai: "公式サイト", src: "https://oita-enmusubu.com/beginner/", srcLabel: "OITAえんむす部 出会いサポートセンター", page: "/knowledge/oita/" },
  { pref: "宮崎県", name: "みやざき結婚サポートセンター（12月17日時点でシステム停止中）", fee: "10,000円＋税", feeNum: 11000, years: 2, record: "成婚383組（うち会員同士194組・2026年11月30日更新）", ai: "こども家庭庁資料（2021年導入）", src: "https://www.miyazakikekkon.com/admission-information", srcLabel: "みやざき結婚サポートセンター「入会のご案内」", page: "/knowledge/miyazaki/" },
];

// 2026年12月13日にシステムの停止を確認したもの
const stopped = [
  { pref: "新潟県", name: "ハートマッチにいがた", status: "12月7日に不正アクセスが確認され、退会者を含む会員データ6,529件が漏えい。サービスは一時停止中", src: NIIGATA_2_URL, srcLabel: "新潟県のお知らせ（12月11日更新）", page: "/knowledge/niigata/" },
  { pref: "富山県", name: "adoor", status: "12月8日17時から当面の間停止（管理委託先のシステムメンテナンス）。再開時期は未定。不正アクセスや漏えいは確認されていないとの記載", src: TOYAMA_URL, srcLabel: "とやまマリッジサポートセンター", page: "/knowledge/toyama/" },
  { pref: "静岡県", name: "しずおかマリッジ", status: "管理委託先（愛媛電算株式会社）から、同社のシステムを使う他の自治体で不正アクセスがあったと報告を受けて停止。被害は確認されていないとの記載。復旧は未定", src: SHIZUOKA_TMP_URL, srcLabel: "しずおかマリッジ 臨時サイト", page: "/knowledge/numazu/" },
  { pref: "三重県", name: "みえむすび", status: "12月8日14時30分頃から予防措置として停止。不正アクセスや漏えいは確認されていないとの記載。再開は未定", src: MIE_URL, srcLabel: "みえ出逢いサポートセンター（12月8日）", page: "/knowledge/mie/" },
  { pref: "鳥取県", name: "えんトリー", status: "12月8日から予防措置として停止。新潟県の事案の原因調査が難航しており、早期の再開は困難との続報（12月10日）。仲人による紹介（ナコード）は通常どおり", src: TOTTORI_URL, srcLabel: "えんトリー（12月10日）", page: "/knowledge/tottori/" },
  { pref: "島根県", name: "しまコ", status: "12月8日17時から予防措置として停止。早期の再開は困難との続報（12月10日）", src: SHIMANE_URL, srcLabel: "しまね縁結びサポートセンター", page: "/knowledge/shimane/" },
  { pref: "岡山県", name: "おかやま縁むすびネット", status: "12月8日から予防措置として停止。不正アクセスは確認されていないとの記載。再開は未定。登録・閲覧の各センターも閉所中", src: OKAYAMA_URL, srcLabel: "岡山県（12月11日更新）", page: "/knowledge/okayama/" },
];

// 2026年12月13日にマッチングシステムのページ（またはセンターの公式サイト）を開いたところ「システムメンテナンス」の表示だけで、閲覧できなかったもの（停止の理由は記載なし）
const maintenance = [
  { pref: "山形県", name: "Aiナビやまがた（マッチングのページ。12月21日の発表で、他自治体の不正アクセスを受けた予防的措置としての停止と案内）", page: "/knowledge/yamagata/" },
  { pref: "長野県", name: "NAGANO ai MATCH", page: "/knowledge/nagano/" },
  { pref: "熊本県（熊本市など）", name: "くまもと出会いサポートセンター Kumarry", page: "/knowledge/kumamoto/" },
  { pref: "鹿児島県", name: "かごしま出会いサポートセンター", page: "/knowledge/kagoshima/" },
];

// こども家庭庁資料による推移（各年度末時点の都道府県数）
const trend = [
  { year: "令和2年度末（2020）", center: 34, ai: 17 },
  { year: "令和3年度末（2021）", center: 35, ai: 24 },
  { year: "令和4年度末（2022）", center: 36, ai: 31 },
  { year: "令和5年度末（2023）", center: 37, ai: 32 },
];

export const metadata: Metadata = {
  title: "自治体のAI婚活｜国の資料では32府県がAIマッチングを導入、確認できた登録料は0円〜16,000円・12月の停止状況も掲載",
  description:
    "自治体の結婚支援センターが運営するAIマッチングを、こども家庭庁の資料と各都道府県の公式情報で整理しています。令和5年度末の導入は32府県です。確認できた登録料は0円〜16,000円で、2026年12月の新潟県の不正アクセス以降に停止しているシステムも一覧にしています。",
  alternates: { canonical: "/knowledge/ai-konkatsu-jichitai/" },
};

const faqs = [
  {
    q: "自治体のAI婚活とはどのようなサービスですか？",
    a: "都道府県などが設置する結婚支援センターが運営する、会員制のマッチングシステムのことです。こども家庭庁の資料では、従来の条件検索に加えて、行動履歴や価値観診断の結果をもとにAIが相性のよさそうな相手を判定して紹介する仕組みを「AIマッチングシステム」と説明しています。会員は独身証明書などで独身であることを確認したうえで登録し、お見合いはセンターの相談員やボランティアが調整する形が一般的です。",
  },
  {
    q: "AIマッチングを導入している自治体はいくつありますか？",
    a: "こども家庭庁の資料によると、令和5年度末時点でAIマッチングシステムを導入している都道府県は32府県で、令和2年度末の17から増えています。結婚支援センターを設置・運営しているのは37道府県です。同じ資料では東京都と愛知県は「なし」とされていましたが、2026年12月13日時点では、東京都の「TOKYO縁結び」と愛知県の「あいマリ」が、それぞれ公式サイトでAIを活用したマッチングシステムとして案内されています。令和6年度末以降の全国の導入数は、こども家庭庁の公表資料では確認できませんでした。",
  },
  {
    q: "自治体のAI婚活の費用はいくらですか？",
    a: "当サイトが2026年12月13日に公式情報で確認できた範囲では、登録料は愛知県（あいマリ）と鳥取県（えんトリー・令和7年4月1日から無償化）の0円から、埼玉県（恋たま）の一般の方16,000円（2年間）までです。月会費や成婚料はかからないセンターがほとんどですが、鳥取県のお見合い費用（1人1,000円）のように、お見合いの際に費用がかかる場合があります。民間の結婚相談所は、当サイトが料金を確認した22社で1年で成婚退会した場合の総額が125,400円〜807,400円（中央値399,200円）です。",
  },
  {
    q: "2026年12月に各県のマッチングシステムが止まっているのはなぜですか？",
    a: "新潟県によると、12月7日に「ハートマッチにいがた」のシステム保守管理事業者（株式会社愛媛電算）が不正アクセスを感知し、退会者を含む会員データ6,529件（氏名・生年月日・住所・電話番号・勤務先・年収など）が漏えいしました。この事案を受けて、岡山県・三重県・鳥取県・島根県・静岡県などのセンターが、自らのシステムで不正アクセスは確認されていないとしたうえで、予防措置としてシステムを停止しています。このほか、2026年12月13日に当サイトが閲覧した時点で、山形県・長野県・熊本県（熊本市など）・鹿児島県のマッチングシステムまたはセンターの公式サイトは「システムメンテナンス」の表示となっていました。これらの表示には停止の理由が書かれておらず、新潟県の事案と関係があるかどうかは確認できませんでした。",
  },
  {
    q: "AIマッチングを使うと成婚しやすくなりますか？",
    a: "効果があると言い切れるだけの全国的なデータは、当サイトでは確認できませんでした。こども家庭庁の資料では、一定の実績がある例として、秋田県で交際転換率（お見合いから交際に至った割合）が21.2%から43.9%に上がったこと、愛媛県で引合せ実施率が13%から29%に上がったことが紹介されています。ただし、同じ資料は指標が県によって異なり、単発の調査・研究報告によるものだと注記しています。結婚支援センター全体の成婚件数についても、成婚報告は任意のため実際より小さい数字になっている可能性があると説明されています。",
  },
  {
    q: "市町村の登録料助成はありますか？",
    a: "あります。たとえば秋田県では県内全市町村が登録料（10,000円）の全額を助成しており、岩手県では令和7年10月1日現在で県内30市町村が全額または半額を助成しています。青森県のページでは、平内町・深浦町・三戸町が全額、八戸市・十和田市・平川市・七戸町が半額（5,000円）を上限に助成すると案内されています。助成の有無や申請方法は市町村ごとに異なるため、お住まいの市町村の担当窓口でご確認ください。",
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
  headline: "自治体のAI婚活（AIマッチング）の全体像：国の資料にある導入状況、各都道府県の登録料と実績、2026年12月のシステム停止状況",
  description:
    "こども家庭庁の資料による都道府県のAIマッチングシステムの導入状況（令和5年度末32府県）と、各都道府県の結婚支援センターの登録料・有効期間・実績、2026年12月の新潟県の不正アクセス以降のシステム停止状況、民間の結婚相談所との費用比較を整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-13",
  dateModified: "2026-12-13",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/ai-konkatsu-jichitai/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "自治体のAI婚活", item: "https://mu-su-bi-ba.com/knowledge/ai-konkatsu-jichitai/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export default function KnowledgeAiKonkatsuJichitai() {
  const perYear = running.map((r) => ({ ...r, perYear: Math.round(r.feeNum / r.years) }));
  const paid = perYear.filter((r) => r.feeNum > 0);
  const maxFee = Math.max(...running.map((r) => r.feeNum));
  const stoppedCount = stopped.length + maintenance.length;
  const checkedCount = running.length + stoppedCount;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "自治体のAI婚活" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          自治体のAI婚活（AIマッチング）の全体像：国の資料にある導入状況、各都道府県の登録料と実績、2026年12月のシステム停止状況
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: 2026年12月25日（岐阜県・山口県・徳島県・愛媛県・高知県の停止と、熊本市の再開見通しを追記）。前回更新: 2026年12月17日（香川県・石川県・熊本市・長野県・宮崎県・鹿児島県の停止状況と、愛媛電算の発表を追記）。前回更新: 2026年12月13日（こども家庭庁の資料と、各都道府県・結婚支援センターの公式サイトを同日に確認。1年あたりの登録料などの計算値は当サイト算出）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />自治体のAI婚活は都道府県の結婚支援センターが中心で、登録料は民間の結婚相談所より大幅に低い水準です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>こども家庭庁の資料によると、AIマッチングシステムを導入している都道府県は<strong>令和5年度末時点で32府県</strong>（令和2年度末は17）です。その後、東京都の「TOKYO縁結び」や愛知県の「あいマリ」も、公式サイトでAIを活用したマッチングとして案内されています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>当サイトが2026年12月13日に公式情報で確認できた登録料は、<strong>0円（愛知県・鳥取県）から{yen(maxFee)}（埼玉県の一般の方・2年間）</strong>まででした。月会費や成婚料はかからないセンターがほとんどです。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>2026年12月7日、新潟県の「ハートマッチにいがた」で不正アクセスがあり、会員データ6,529件が漏えいしました。</strong>これを受けて予防措置として停止したセンターを含め、当サイトが確認した{checkedCount}都府県のうち{stoppedCount}県で、12月13日時点でマッチングシステムが使えない状態でした。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>民間の結婚相談所は、<Link href="/knowledge/cost/" className="underline">当サイトが料金を確認した22社の1年総額が125,400円〜807,400円（中央値399,200円）</Link>です。AIマッチングによって成婚しやすくなるかどうかを示す全国的なデータは、確認できませんでした。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">国の資料にある自治体のAIマッチングの導入状況</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              こども家庭庁は、地域少子化対策重点推進交付金によって、自治体の結婚支援の取組を支援しています。令和8年度の実施要領では、交付対象の事業として「自治体の結婚支援センターなどで使用するマッチングシステムについて、利用者のマッチングの可能性を高めるため、AIの活用等によって機能の高度化を図る取組」が挙げられています。同庁の資料では、AIマッチングシステムを「従来型の検索機能に加えて、行動履歴や価値観診断でAIが相性の良さそうな異性を判定して紹介する」仕組みと説明しています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>時点</th><th className={th}>結婚支援センターを設置している都道府県</th><th className={th}>AIマッチングシステムを導入している都道府県</th></tr></thead>
                <tbody>
                  {trend.map((t) => (
                    <tr key={t.year} className="border-t border-[#E5DCCF]"><td className={td}>{t.year}</td><td className={td}>{t.center}</td><td className={td}>{t.ai}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              令和5年度末時点で結婚支援センターがなかったのは、群馬県・千葉県・東京都・神奈川県・愛知県・大阪府・奈良県・和歌山県・熊本県・沖縄県の10都府県です。センターはあってもAIマッチングシステムを導入していなかったのは、北海道・三重県・島根県・広島県・香川県の5道県とされています。導入が早かったのは愛媛県（2014年）、福島県・徳島県・佐賀県・長崎県（2016年）などです。
            </p>
            <p>
              この資料は令和5年度末時点のもので、その後に状況が変わった県があります。たとえば三重県は「みえむすび」を「AIマッチングシステム」として案内しており、熊本市などが共同で運営する「Kumarry」も、熊本市のページでAIマッチングシステムを活用したお見合い支援と説明されています。令和8年度の交付金の活用状況には、愛知県の「結婚支援センター事業」（総事業費3,845万円・AIマッチングシステムによる引き合わせなど）や、広島県福山市の「AI等の高度化が図られたマッチングシステムを活用した出会いの機会」の創出事業も掲載されています。令和6年度末以降の全国の導入数は、こども家庭庁の公表資料では確認できませんでした（2026年12月13日時点）。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CFA_WG_URL} {...ext}>こども家庭庁「若い世代の描くライフデザインや出会いを考えるワーキンググループ」資料5（2024年8月）</a>・<a href={CFA_REVIEW_URL} {...ext}>「令和6年度 行政事業レビュー公開プロセス 説明資料 地域少子化対策強化事業」</a>（推移は令和4年12月に内閣府が実施した都道府県の結婚支援センター及びマッチングシステムの状況調査をもとに作成されたもの）・<a href={CFA_YORYO_URL} {...ext}>「令和8年度地域少子化対策重点推進交付金実施要領」</a>・<a href={CFA_KOUFUKIN_R8_URL} {...ext}>「令和8年度地域少子化対策重点推進交付金」活用状況（令和8年6月25日現在）</a>（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">2026年12月のマッチングシステム停止の状況</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              新潟県によると、2026年12月7日18時30分頃、「ハートマッチにいがた」のシステム保守管理事業者（株式会社愛媛電算）がサーバーへの不正アクセスを感知し、翌8日に会員登録情報の漏えいが判明しました。漏えいしたのは、退会者を含む会員データ6,529件の氏名・生年月日・性別・住所・メールアドレス・電話番号・身長・最終学歴・職業・家族構成・婚歴・勤務先・年収などで、プロフィール写真などの画像データは漏えいしていないとされています。新潟県は、不審なメール・SMS・電話に注意するよう呼びかけています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>都道府県</th><th className={th}>システム</th><th className={th}>公式の発表内容（2026年12月13日確認）</th></tr></thead>
                <tbody>
                  {stopped.map((s) => (
                    <tr key={s.pref} className="border-t border-[#E5DCCF] align-top"><td className={td}><Link href={s.page} className="underline">{s.pref}</Link></td><td className={td}>{s.name}</td><td className={td}>{s.status}（<a href={s.src} {...ext}>{s.srcLabel}</a>）</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              このほか、次の{maintenance.length}県では、2026年12月13日に当サイトが閲覧した時点で、マッチングシステムのページまたはセンターの公式サイトに「システムメンテナンス」の表示が出ており、閲覧できませんでした。表示には停止の理由が書かれていないため、新潟県の事案と関係があるかどうかは確認できませんでした。
            </p>
            <ul className="grid sm:grid-cols-2 gap-2">
              {maintenance.map((m) => (
                <li key={m.pref}><Link href={m.page} className="underline">{m.pref}</Link><span className="text-[#2C2C2C]/55">：{m.name}</span></li>
              ))}
            </ul>
            <p>
              鳥取県と島根県のセンターは、12月10日の続報で「新潟県の事案において原因調査が難航しているため、早期の再開は困難」としています。岡山県は、システムの停止中に回答期限が来るお見合いの申込みについて、期限を延ばす措置を取ると案内しています。日時と場所が決まっているお見合いは予定どおり実施するとしたセンター（岡山県・静岡県）もあります。登録中の方や登録を考えている方は、各センターの公式サイトや電話窓口で最新の状況をご確認ください。
            </p>
<p>
              <strong>2026年12月17日の追記：</strong>香川県の「EN-MUSUかがわ」は、12月8日17時から予防措置として全てのサービスを一時停止しています（<a href="https://www.pref.kagawa.lg.jp/kosodate-kyoiku/shoshika-kekkon/1022078/1027149/index.html" {...ext}>香川県</a>）。石川県の「あいきゅん」は、緊急メンテナンスのためシステムを停止しており、期間は未定です（<a href="https://kekkon.i-oyacomi.net/" {...ext}>いしかわ結婚支援センター</a>）。上で理由の記載がないとした熊本市などの「Kumarry」は、管理委託先の愛媛電算株式会社から、他の自治体のシステムで不正アクセスが発生したとの報告を受けて一時停止したと、熊本市が公表しています（<a href="https://www.city.kumamoto.jp/kiji00358895/index.html" {...ext}>熊本市・12月15日更新</a>）。長野県の「NAGANO ai MATCH」は、運用事業者が運用する他団体のシステムで不正なアクセスが確認されたため、12月8日から予防措置として停止しています（<a href="https://www.cheerful-nagano.com/news-marriage/33293/" {...ext}>チアフルながの</a>）。宮崎県のセンターも、同様のシステムを導入している他の自治体の事案を受け、12月8日の発表で当面の利用停止を案内しています（<a href="https://www.miyazakikekkon.com/post-news/3848/" {...ext}>みやざき結婚サポートセンター</a>）。鹿児島県のセンターは、不正アクセス防止に向けた対応のためのメンテナンスと説明しています（<a href="https://www.msc-kagoshima.jp/" {...ext}>12月15日付のお知らせ</a>）。これらのセンターはいずれも、自らのセンターでの不正アクセスの被害や個人情報の流出は確認されていない、または発生していないと説明しています。
            </p>
            <p>
              <strong>2026年12月25日の追記：</strong>12月13日の時点で稼働状況を確認できなかった県のうち、岐阜県・山口県・徳島県・愛媛県・高知県のセンターも、県の公式ページでシステムの停止が案内されています（<a href="https://www.pref.gifu.lg.jp/page/8309.html" {...ext}>岐阜県</a>・<a href="https://www.pref.yamaguchi.lg.jp/soshiki/51/372962.html" {...ext}>山口県</a>・<a href="https://www.pref.tokushima.lg.jp/ippannokata/kurashi/kekkonshien/7318653/" {...ext}>徳島県</a>・<a href="https://www.pref.ehime.jp/page/7035.html" {...ext}>愛媛県</a>・<a href="https://www.pref.kochi.lg.jp/doc/2026120900295/" {...ext}>高知県</a>）。熊本市は、管理委託先の愛媛電算から、令和8年度内（令和9年3月末まで）のサービス再開を目指しているとの報告を受けたと公表しており、具体的な時期は確定していないとしています（<a href="https://www.city.kumamoto.jp/kiji00358895/index.html" {...ext}>熊本市・12月24日更新</a>）。同日に確認した範囲では、再開を発表した県はありませんでした。
            </p>
            <p>
              株式会社愛媛電算は12月14日に第1報を公表し（15日更新）、新潟県の「ハートマッチにいがた」で不正アクセスによる情報漏えいが発生したことを認めています。発生原因と影響範囲は調査中で、外部のセキュリティ専門機関に相談しているとしています（<a href="https://www.ehime-densan.co.jp/pdf/top/%E5%BD%93%E7%A4%BE%E3%81%8C%E4%BF%9D%E5%AE%88%E3%83%BB%E9%81%8B%E7%94%A8%E3%82%92%E5%8F%97%E8%A8%97%E3%81%99%E3%82%8B%E3%82%B7%E3%82%B9%E3%83%86%E3%83%A0%E3%81%AB%E3%81%8A%E3%81%91%E3%82%8B%E5%80%8B%E4%BA%BA%E6%83%85%E5%A0%B1%E6%BC%8F%E3%81%88%E3%81%84%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6%EF%BC%88%E7%AC%AC1%E5%A0%B1%EF%BC%89.pdf" {...ext}>愛媛電算「当社が保守・運用を受託するシステムにおける個人情報漏えいについて（第1報）」</a>・2026年12月17日確認）。
            </p>
                        <p className="text-xs text-[#2C2C2C]/55">出典：<a href={NIIGATA_1_URL} {...ext}>新潟県「県が運営する婚活マッチングシステムへの不正アクセスによる個人情報の漏えいについて（第1報）」（2026年12月8日更新）</a>・<a href={NIIGATA_2_URL} {...ext}>「ハートマッチにいがた会員及び退会された旧会員の皆様へのお知らせ」（2026年12月11日更新）</a>、表内の各センター・県の公式ページ（いずれも2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公式サイトで確認できた各都道府県のマッチングの登録料と実績</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              2026年12月13日に公式サイトを閲覧でき、登録料を確認できた{running.length}都府県のマッチングシステムを次のとおり整理しました。「AIの記載」の列は、AIを活用していることを公式サイト・県の公式ページで確認したのか、こども家庭庁の資料（令和5年度末時点）で確認したのかを示しています。実績の数値は、各公式サイトが掲げている時点のものです。集計の方法や期間がセンターごとに異なるため、数値を単純に比べることはできません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>都道府県・名称</th><th className={th}>登録料（税込・有効期間）</th><th className={th}>公式サイトに掲載の実績</th><th className={th}>AIの記載</th></tr></thead>
                <tbody>
                  {running.map((r) => (
                    <tr key={r.pref} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.page ? <Link href={r.page} className="underline">{r.pref}</Link> : r.pref}<br /><a href={r.src} {...ext}>{r.name}</a></td>
                      <td className={td}>{r.fee}・{r.years}年間</td>
                      <td className={td}>{r.record}</td>
                      <td className={td}>{r.ai}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              センターの公式サイトを閲覧できなかった県のうち、県の公式ページで登録料を確認できたのは、栃木県（10,000円・2年間）、愛媛県（「愛結び会員」10,000円・2年間有効）、鹿児島県（2年間で1万円）、鳥取県（令和7年4月1日の新規入会・更新分から登録料・更新料を無償化。お見合い費用1人1,000円は引き続き必要）です。そのほかの停止中のシステムの登録料は、センターの公式サイトを閲覧できなかったため、当日は確認できませんでした。
            </p>
            <p>
              当サイトが2026年12月13日に状況を確認できたのは、上の表の{running.length}都府県と、システムの停止を確認した{stoppedCount}県の合計{checkedCount}都府県です。北海道（札幌市のセンター）、栃木県、岐阜県、山口県、徳島県、香川県、愛媛県、高知県、福岡県、長崎県、広島県などのマッチングシステムの稼働状況は、この日は当サイトでは確認できませんでした。沖縄県の「おきなわ結マッチ」（一般会員の登録料10,000円・2年間）は、紹介ページにAIを活用している旨の記載を確認できなかったため、表には含めていません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ、<a href="https://www.pref.tochigi.lg.jp/a03/kekkonsien-center.html" {...ext}>栃木県「とちぎ結婚支援センター登録会員募集中！」</a>・<a href="https://www.pref.ehime.jp/page/7035.html" {...ext}>愛媛県「えひめ結婚支援センターについて」</a>・<a href="https://www.pref.kagoshima.jp/ab14/kagosapo-deai.html" {...ext}>鹿児島県「かごしま出会いサポートセンターについて」</a>・<a href="https://www.pref.tottori.lg.jp/321847.htm" {...ext}>鳥取県「えんトリー会費を無償化します！」</a>・<a href="https://enmaru.okinawa/yui-match/" {...ext}>沖縄えんまーる「おきなわ結マッチ」</a>・<a href={CFA_WG_URL} {...ext}>こども家庭庁 資料5</a>（いずれも2026年12月13日確認）。埼玉県の恋たまでAIを用いたマッチングを行っていることは、<a href={CFA_KOITAMA_URL} {...ext}>こども家庭庁のワーキンググループでの埼玉県の説明（議事録）</a>でも確認できます。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">AIマッチングの効果について国の資料に書かれていること</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              こども家庭庁の行政事業レビューの資料では、一定の実績がある例として2県が紹介されています。秋田県では、AIマッチング機能の導入で会員が事前に価値観に関する質問に答え、システムから候補者を提案する仕組みになり、交際転換率（お見合いの実施件数のうち交際に至った割合）が21.2%から43.9%に上がりました。愛媛県では、過去の行動データを蓄積したビッグデータをもとに相性がよいと考えられる相手を提案する機能を加え、引合せ実施率（お見合いに至る割合）が13%から29%に上がったとされています。
            </p>
            <p>
              ただし、同じ資料は、県によって算出している指標が異なり、いずれも単発の調査・研究報告によるものだと注記しています。また、令和2年度の結婚支援センター全体の実績（マッチング数32,018組・成婚数1,748組）について、交際後の状況を自治体が継続して把握しているとは限らず、成婚件数は実際より小さい数字になっている可能性があると説明しています。当サイトでは、これらの数値だけでAIマッチングが成婚につながると判断することはできないと考えています。センターを選ぶときは、AIの有無だけでなく、登録料、活動できる地域、相談員やボランティアの関わり方、お見合いの方法をあわせて確認するのが目安です。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={CFA_REVIEW_URL} {...ext}>こども家庭庁「令和6年度 行政事業レビュー公開プロセス 説明資料 地域少子化対策強化事業」</a>（秋田県の値は令和2年度 内閣府「地方自治体における少子化対策の取組状況に関する調査」、愛媛県の値は平成30年度 愛媛県結婚支援ビッグデータ活用研究会の研究報告による。2026年12月13日確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">自治体のAI婚活と民間の結婚相談所の費用の比較</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>サービス</th><th className={th}>費用</th><th className={th}>1年あたりの目安（当サイト算出）</th></tr></thead>
                <tbody>
                  {perYear.map((r) => (
                    <tr key={r.pref} className="border-t border-[#E5DCCF]"><td className={td}>{r.pref}（{r.name}）</td><td className={td}>{r.feeNum === 0 ? "無料" : `${yen(r.feeNum)}／${r.years}年間`}</td><td className={td}>{yen(r.perYear)}</td></tr>
                  ))}
                  <tr className="border-t border-[#E5DCCF] align-top"><td className={td}>民間の結婚相談所（当サイト実査22社）</td><td className={td}>1年で成婚退会した場合の総額 125,400円〜807,400円</td><td className={td}>中央値 399,200円</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              1年あたりの目安は、各センターの一般の登録料を有効期間の年数で割った値です（宮崎県は10,000円＋税を税込11,000円として計算。京都府は1回限りの利用実費3,000円を会員期間2年で割っています）。有料の{paid.length}都府県では、1年あたり{yen(Math.min(...paid.map((r) => r.perYear)))}〜{yen(Math.max(...paid.map((r) => r.perYear)))}でした。市町村の助成や年代・性別によるキャンペーンを使うと、さらに低くなる場合があります。
            </p>
            <p>
              自治体のマッチングは登録料が低い一方で、お見合いの調整やその後のフォローの内容はセンターごとに異なります。民間の結婚相談所は費用が高い代わりに、担当者が継続して相手を提案したり、交際中の相談に応じたりするところが多くあります。費用を抑えたい方は自治体のセンター、担当者の伴走を重視する方は民間の結婚相談所というように、目的に合わせて検討するのが目安です。なお、2026年12月13日時点では、多くの県でマッチングシステムが停止しているため、登録前に再開の状況をご確認ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※民間相談所の1年総額は、当サイトが公式サイトで初期費用・月会費・成婚料を確認した22社の計算値です（<Link href="/knowledge/cost/" className="underline">結婚相談所の料金</Link>）。自治体のセンターの費用は、上の一覧の各公式ページで2026年12月13日に確認した内容です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/nobeoka/" className={pill}>延岡市の婚活支援</Link>
            <Link href="/knowledge/izumisano/" className={pill}>泉佐野市の婚活支援</Link>
            <Link href="/knowledge/fujieda/" className={pill}>藤枝市の婚活支援</Link>
            <Link href="/knowledge/kanto/" className={pill}>関東の公的な結婚支援（恋たま・TOKYO縁結びなど）</Link>
            <Link href="/knowledge/deaiba/" className={pill}>いばらき出会いサポートセンター（であイバ）</Link>
            <Link href="/knowledge/hyogo-deai/" className={pill}>ひょうご出会いサポートセンター</Link>
            <Link href="/knowledge/aomori/" className={pill}>青森県の結婚支援</Link>
            <Link href="/knowledge/akita/" className={pill}>秋田県の結婚支援</Link>
            <Link href="/knowledge/niigata/" className={pill}>新潟県の結婚支援</Link>
            <Link href="/knowledge/okazaki/" className={pill}>岡崎市の婚活支援（あいマリ）</Link>
            <Link href="/knowledge/oita/" className={pill}>大分県の結婚支援</Link>
            <Link href="/knowledge/cost/" className={pill}>結婚相談所の料金</Link>
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の流れ</Link>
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

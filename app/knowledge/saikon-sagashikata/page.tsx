import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「再婚相手 探し方」。探す手段の比較（離婚歴の扱い・費用・書類・子どもの扱い）に絞る。
// 再婚の制度・割合の推移は /knowledge/saikon/、平均年齢は /knowledge/saikon-age/、相続・年金は /knowledge/saikon-50dai/、
// 遺族年金は /knowledge/shibetsu-saikon/、児童扶養手当・養育費・養子縁組は /knowledge/single-mother/・/knowledge/single-father/ に渡し、ここでは繰り返さない。
// すべて 2026-12-17 に当サイトが直接取得して確認。原本は /tmp/kw1217n2-mu/saikon-sagashikata/（verify.md に原文の抜粋）。
//
// ■ 再婚向けの婚活パーティー（eventRows）2026-12-17 3:45頃に一覧を取得し、全件を当サイトが集計
// ・IBJ Matching「バツイチ・婚姻歴理解者」関東 53件（12/19～1/31）https://www.partyparty.jp/party_hope_search/remarried/search（2ページ）
//   「通常価格」または単独表示の価格を使用（早割・初参加の割引前）。男性 最小3,900・中央値5,000・最大6,000、女性 1,000・2,900・3,900。53件すべてで男性＞女性。
// ・TMSイベントポータル「再婚・バツイチ」全国 56件（12/19～2/28）https://www.exeo-japan.co.jp/keyword/remarriage（pageIndex=1～4）
//   早割前の価格を使用。男性 4,300・5,500・6,800、女性 0・1,500・2,000。男女とも対象年齢の下限が40歳以上の企画は50件。
//   53＋56＝109件（運営会社が別のため重複なし）。一覧は随時変わるため、再取得では一致しない。
//
// ■ 結婚相談所の総額（planRows）：1年（12か月）活動して成婚した場合。当サイトによる計算
// ・東京フォリパートナー リスタート 220,000＋22,000×12＋280,000＝764,000円
// ・マリッジプロ パパママキッズ婚活 30,000＋200,000＝230,000円（お見合い料3,000円は別。10回なら260,000円）
// ・子持ち婚 6か月プラン 98,780×2＝197,560円
// ・パートナーエージェントのシングルマザー応援プランは、入会時の費用・月会費が画像のみで文字として確認できないため総額を出していない
//
// ■ IBJのデータ
// ・IBJ結婚みらい研究所 2026-07-02（2025年の成婚退会者・再婚女性1,046名）：相手は初婚男性47.2%・再婚男性47.5%・再々婚以上5.3%。成婚までの中央値 再婚女性7.1か月・初婚女性8.2か月
// ・2024年度版成婚白書 図2_2（中央値）・図4_6（婚姻歴別の成婚率）・図4_7（子供の有無別の成婚率）。成婚率＝成婚者÷（成婚者＋退会者）
//
// ■ 統計
// ・人口動態統計（確定数）2025年 上巻 婚姻 第9.5表（statInfId=000040503697）。一方または両方が再婚 116,390組・23.8%（44,540＋41,012＋30,838）
// ・第17回出生動向基本調査 結果の概要 第Ⅳ部（図表13-5・13-6）。35～49歳の離別・死別者の「いずれ結婚するつもり」男性57.7・女性39.5、恋人・婚約者あり 男性29.8・女性20.3
//   「知り合ったきっかけ」（図表5-3）の対象は初婚どうしの夫婦で、再婚夫婦の値は掲載なし（第Ⅳ部は子ども数など）。

const CHECKED = "2026年12月17日";
const PP_URL = "https://www.partyparty.jp/party_hope_search/remarried/search";
const PP_QA_URL = "https://www.partyparty.jp/qa";
const TMS_URL = "https://www.exeo-japan.co.jp/keyword/remarriage";
const TMS_FAQ_URL = "https://www.exeo-japan.co.jp/faq";
const LAB_URL = "https://www.ibjapan.jp/mirai-lab/seikon-hakusho/795/";
const HAKUSHO_URL = "https://www.ibjapan.jp/information/wp-content/uploads/2025/04/2024IBJseikon_hakusyo.pdf";
const VITAL_URL = "https://www.e-stat.go.jp/stat-search/files?stat_infid=000040503697";
const IPSS_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const FOLLI_URL = "https://folli.jp/price/";
const PROP_URL = "https://prop-p.com/price/";
const PA_URL = "https://www.p-a.jp/singlemother/";
const KOMOCHI_URL = "https://komochikon.jp/question";
const MUSBELL_URL = "https://www.musbell.co.jp/faq/";
const OMIAI_RULE_URL = "https://support.omiai-jp.com/hc/ja/articles/4407789842457";
const WITH_RULE_URL = "https://support.with.is/hc/ja/articles/5387184486169";
const YOKOHAMA_URL = "https://www.city.yokohama.lg.jp/kurashi/koseki-zei-hoken/todokede/koseki-juminhyo/shoumei/dokushin/mado.html";
const KOBE_URL = "https://www.city.kobe.lg.jp/a53715/kurashi/registration/shomeisho/18_dokushin.html";
const KAGOSHIMA_URL = "https://www.city.kagoshima.lg.jp/faq-kurashi/shimin/q65.html";
const NIIGATA_URL = "https://www.pref.niigata.lg.jp/sec/kodomokatei/0812101.html";
const TOYAMA_URL = "https://www.msc-toyama.jp/";
const SHIZUOKA_URL = "https://sigma-jp.co.jp/education/public/shizumari_temporary/";
const MIE_URL = "https://www.pref.mie.lg.jp/TOPICS/m0323600525.htm";
const TOTTORI_URL = "https://entry-tottori.jp/important/10439/";
const SHIMANE_URL = "https://www.shimane-enmusubi.com/archives/4651";
const OKAYAMA_URL = "https://www.pref.okayama.lg.jp/page/1070417.html";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

const methodRows = [
  {
    name: "結婚相談所",
    past: "再婚の方の入会可を明記する相談所が複数ある。再婚希望者向け・ひとり親向けのプランもある",
    cost: "下の3プランでは、1年で成婚した場合に約20万円〜76万円",
    doc: "独身証明書を必須とするところが多い",
    child: "ひとり親限定プランは、子どもの年齢や同居が条件になる場合がある",
  },
  {
    name: "再婚者・理解者向けの婚活パーティー",
    past: "婚姻歴のある方と、婚姻歴に理解のある方を対象にした企画がある",
    cost: "1回あたりの中央値は男性5,000円・5,500円、女性2,900円・1,500円（運営会社別）",
    doc: "当日などに身分証明書で本人確認。独身証明書は案内に記載を確認できず",
    child: "子どもの有無を条件にする企画は少ない",
  },
  {
    name: "マッチングアプリ",
    past: "離婚が成立していれば利用できる。結婚歴で相手を検索できるアプリがある",
    cost: "1か月プランの例は男性3,800円〜5,000円。女性は無料のアプリが多い",
    doc: "本人確認書類。独身の証明は任意で、プロフィールに表示できるアプリがある",
    child: "子どもの有無を登録・表示できるアプリがある",
  },
  {
    name: "自治体の結婚支援センター",
    past: "条件は「独身」。結婚歴はプロフィールの項目として相手に公開されるセンターが多い",
    cost: "下の7センターでは、登録料などが0円〜16,000円（地域に住んでいる方などの場合。有効期間は2年または3年）",
    doc: "独身証明書が必要。戸籍抄本で代用できるセンターもある",
    child: "子どもの有無を登録し、相手の希望条件にも指定できるセンターがある",
  },
];

const planRows = [
  {
    name: "東京フォリパートナー「リスタートコース」",
    href: "/review/folli-partner/",
    target: "再婚を希望する方",
    fee: "初期費用220,000円、月会費22,000円、お見合い料0円、成婚料280,000円",
    total: "764,000円",
    note: "離婚理由を伝える時期やプロフィールの見せ方の助言、月2名以上の紹介を含む",
    url: FOLLI_URL,
  },
  {
    name: "マリッジプロ「パパママキッズ婚活」",
    href: "/review/marriage-pro/",
    target: "18歳以下の子と同居するシングルマザー・シングルファーザー",
    fee: "入会金30,000円、登録料・月会費無料、お見合い料3,000円、成婚料200,000円",
    total: "230,000円＋お見合い料（10回なら260,000円）",
    note: "お見合いを1回するごとに3,000円かかるものとして計算",
    url: PROP_URL,
  },
  {
    name: "子持ち婚",
    href: "/review/komochikon/",
    target: "1人で子どもを育てている独身の方（男性は定職に就いていること）",
    fee: "1か月21,780円、3か月54,780円、6か月98,780円",
    total: "197,560円（6か月プラン2回）",
    note: "独身証明書の提出は任意",
    url: KOMOCHI_URL,
  },
  {
    name: "パートナーエージェント「シングルマザー応援プラン」",
    href: "/review/partner-agent/",
    target: "子どもの年齢が22歳までのシングルマザー",
    fee: "成婚料220,000円。入会時の費用と月会費は、文字情報で確認できず",
    total: "算出していません",
    note: "独身証明書・収入証明書・学歴証明書などを提出",
    url: PA_URL,
  },
];

const eventRows = [
  { name: "IBJ Matching（関東）「バツイチ・婚姻歴理解者」", n: "53件", term: "12月19日〜1月31日", m: "5,000円", mr: "3,900円〜6,000円", f: "2,900円", fr: "1,000円〜3,900円", url: PP_URL },
  { name: "TMSイベントポータル（全国）「再婚・バツイチ」", n: "56件", term: "12月19日〜2月28日", m: "5,500円", mr: "4,300円〜6,800円", f: "1,500円", fr: "0円〜2,000円", url: TMS_URL },
];

const appRows = [
  {
    name: "youbride（ユーブライド）",
    past: "「離婚歴がある方やお子様がいらっしゃる方のご登録も可能」と明記",
    search: "離婚歴・子どもの有無は、プロフィールの該当項目に設定するよう案内",
    single: "独身証明書（発行から3か月以内）を提出すると表示される",
    fee: "1か月5,000円。独身証明を提出した無料会員もメッセージを利用できる",
    links: [
      { label: "離婚歴の案内", url: "https://support.youbride.jp/hc/ja/articles/36763910497945" },
      { label: "独身証明", url: "https://support.youbride.jp/hc/ja/articles/7335924102809" },
      { label: "料金", url: "https://support.youbride.jp/hc/ja/articles/7335906899737" },
    ],
  },
  {
    name: "marrish（マリッシュ）",
    past: "「恋活・婚活・再婚マッチングアプリ」と案内し、再婚希望者向けの特典を用意",
    search: "再婚者やシングルマザーを応援する意思を表す「リボンマーク」がある",
    single: "確認したページに独身証明の機能の記載なし",
    fee: "男性は1か月3,800円（Web）、女性は無料",
    links: [
      { label: "公式サイト", url: "https://marrish.com/" },
      { label: "料金", url: "https://marrish.com/auth/plan" },
    ],
  },
  {
    name: "タップル",
    past: "利用条件は18歳以上（高校生を除く）の独身の方",
    search: "結婚歴・子どもの有無で絞り込める。子どもと同居している方は「シングルペアレントタグ」を表示できる",
    single: "マイナンバーカードで独身証明ができ、証明済みの相手を探せる（有効期限は1年）",
    fee: "男性は1か月4,400円〜（ブラウザ版）、女性はメッセージまで無料",
    links: [
      { label: "検索条件", url: "https://support.tapple.me/hc/ja/articles/360007319214" },
      { label: "独身証明", url: "https://support.tapple.me/hc/ja/articles/39165998929945" },
      { label: "タグ", url: "https://support.tapple.me/hc/ja/articles/37365888685209" },
      { label: "料金", url: "https://tapple.me/about/pricing" },
      { label: "無料の範囲", url: "https://support.tapple.me/hc/ja/articles/360007365374" },
    ],
  },
  {
    name: "Omiai",
    past: "利用は独身の方に限定。離婚調停中・別居中は既婚者として扱う",
    search: "「こだわり条件」で結婚歴を指定できる",
    single: "確認したページに独身証明の機能の記載なし",
    fee: "男性は1か月4,400円（クレジットカード決済）、女性はメッセージまで無料",
    links: [
      { label: "利用条件", url: OMIAI_RULE_URL },
      { label: "検索条件", url: "https://support.omiai-jp.com/hc/ja/articles/4410632718745" },
      { label: "料金", url: "https://fb.omiai-jp.com/price/" },
    ],
  },
  {
    name: "with",
    past: "「独身の方（離婚している方も含む）のみが利用可能」と明記",
    search: "「アピール機能」で、優先したい相手の条件に結婚歴を設定できる",
    single: "確認したページに独身証明の機能の記載なし",
    fee: "女性は基本の機能が無料。男性の料金は確認できず",
    links: [
      { label: "公式サイト", url: "https://with.is/welcome" },
      { label: "アピール機能", url: "https://support.with.is/hc/ja/articles/49817652098841" },
      { label: "女性の料金", url: "https://support.with.is/hc/ja/articles/5387101690521" },
    ],
  },
];

const centerRows = [
  {
    name: "石川県（いしかわ結婚支援センター）",
    href: "/knowledge/ishikawa/",
    cond: "縁結びistの紹介について「登録の時点で独身であれば、登録できます」と再婚の方に回答",
    profile: "確認したページに記載なし",
    fee: "縁結びistは登録無料（お見合い時に交通費1,000円など）。マッチングは10,000円・2年",
    doc: "独身証明書（マッチング。戸籍抄本で代用可）",
    links: [{ label: "よくある質問", url: "https://kekkon.i-oyacomi.net/faq/" }, { label: "マッチング", url: "https://kekkon.i-oyacomi.net/matching/" }],
  },
  {
    name: "東京都（TOKYO縁結び）",
    href: "/knowledge/kanto/",
    cond: "結婚を希望する18歳以上の独身の方",
    profile: "確認したページに結婚歴の記載なし",
    fee: "11,000円・2年",
    doc: "独身証明書（戸籍抄本・謄本で代用可）",
    links: [{ label: "登録条件", url: "https://www.futari-story.metro.tokyo.lg.jp/ai-matching/" }, { label: "Q&A", url: "https://www.futari-story.metro.tokyo.lg.jp/ai-matching/questions_and_answers.php" }],
  },
  {
    name: "埼玉県（恋たま）",
    href: "/knowledge/kumagaya/",
    cond: "結婚を希望し、自ら婚活する意思のある20歳以上の独身の方",
    profile: "結婚歴・子どもの有無を公開。相手の希望条件にも指定できる",
    fee: "16,000円・2年（市町村や勤務先が会員の方は11,000円）",
    doc: "独身証明書",
    links: [{ label: "入会金・条件", url: "https://koitama.jp/term/" }, { label: "よくある質問", url: "https://koitama.jp/faq/" }],
  },
  {
    name: "宮城県（みやマリ！）",
    href: "/knowledge/sendai/",
    cond: "独身の方で、登録時の年齢が20歳〜49歳",
    profile: "結婚歴・子どもの有無を公開。相手の希望条件にも指定できる",
    fee: "11,000円・2年（20歳代は5,500円）",
    doc: "独身証明書",
    links: [{ label: "ご利用案内", url: "https://miya-mari.net/guide/" }, { label: "よくある質問", url: "https://miya-mari.net/faq/" }],
  },
  {
    name: "茨城県（であイバ）",
    href: "/knowledge/deaiba/",
    cond: "結婚を希望する独身の方",
    profile: "結婚歴・子どもの有無を公開",
    fee: "11,000円・3年（県内在住・在勤などに該当しない方は22,000円）",
    doc: "独身証明書または戸籍抄本",
    links: [{ label: "入会条件", url: "https://www.ibccnet.com/new-system/" }, { label: "よくある質問", url: "https://www.ibccnet.com/faq/" }],
  },
  {
    name: "愛知県（あいマリ）",
    href: "/knowledge/okazaki/",
    cond: "18歳からおおむね49歳までの独身の方",
    profile: "結婚歴・子どもの有無・子どもの情報が、登録必須の公開項目",
    fee: "無料・2年",
    doc: "独身証明書",
    links: [{ label: "よくある質問", url: "https://ai-mari.pref.aichi.jp/faq" }],
  },
  {
    name: "京都府（きょう婚ナビ）",
    href: "/knowledge/fukuchiyama/",
    cond: "20歳以上の独身の方（年齢の上限なし）。府内在住・在勤、または結婚後の移住を検討している方",
    profile: "結婚歴・子どもの有無で相手を検索できる",
    fee: "3,000円（1回限り）・2年",
    doc: "独身証明書（戸籍謄本や住民票では代用できない）",
    links: [{ label: "よくある質問", url: "https://pref-kyoto-konkatsu.jp/faq/" }],
  },
];

const ibjRows = [
  { item: "成婚者の年齢（中央値）", m1: "36歳", m2: "46歳", f1: "34歳", f2: "42歳" },
  { item: "在籍日数（中央値）", m1: "313日", m2: "273日", f1: "248日", f2: "221日" },
  { item: "お見合い数（中央値）", m1: "12件", m2: "11件", f1: "11件", f2: "9件" },
  { item: "交際日数（中央値）", m1: "131日", m2: "109日", f1: "129日", f2: "106日" },
  { item: "成婚率", m1: "39.8%", m2: "35.1%", f1: "30.2%", f2: "25.3%" },
];

const TITLE = "再婚相手の探し方4つを比較｜離婚歴・子どもの扱いと費用、再婚向けパーティー109件の参加費";
const DESCRIPTION =
  "再婚相手の探し方を、結婚相談所・再婚者向けの婚活パーティー・マッチングアプリ・自治体の結婚支援センターの4つで比較しました。離婚歴や子どもの扱い、費用、必要書類を各公式サイトで確認し、再婚向けパーティー109件の参加費も集計しています。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/saikon-sagashikata/" },
};

const faqs = [
  {
    q: "離婚歴があっても、マッチングアプリに登録できますか？",
    a: "離婚が成立していれば登録できるアプリがあります。withは「独身の方（離婚している方も含む）のみが利用可能」、youbrideは「離婚歴がある方やお子様がいらっしゃる方のご登録も可能」と案内しています。一方、Omiaiとwithは、離婚調停中や別居中の方を婚姻関係にあるものとして扱い、利用を認めていません（2026年12月17日公式確認）。",
  },
  {
    q: "再婚者向けの婚活パーティーの参加費はいくらですか？",
    a: "当サイトが2026年12月17日に集計した割引前の参加費の中央値は、IBJ Matchingの関東53件で男性5,000円・女性2,900円、TMSイベントポータルの全国56件で男性5,500円・女性1,500円でした。早割や初参加の割引がある企画もあります。掲載内容は随時変わるため、申し込みの前に公式サイトでご確認ください。",
  },
  {
    q: "自治体の結婚支援センターは、再婚でも利用できますか？",
    a: "利用できるセンターがあります。いしかわ結婚支援センターは、縁結びistの紹介について「登録の時点で独身であれば、登録できます」と再婚の方に回答しています。埼玉県・宮城県・茨城県・愛知県のセンターでは、結婚歴と子どもの有無がプロフィールの公開項目に含まれています。2026年12月は停止中のシステムがあるため、申し込みの前にお住まいの地域の状況をご確認ください。",
  },
  {
    q: "再婚の相手は、再婚の方に限られますか？",
    a: "限られません。IBJ結婚みらい研究所によると、2025年にIBJの結婚相談所で成婚した再婚女性1,046名の相手は、初婚の男性が47.2%、再婚の男性が47.5%でした。結婚相談所で成婚した女性の集計であり、再婚する方全体の割合ではありません。",
  },
  {
    q: "子どもがいることは、いつ伝えればよいですか？",
    a: "当サイトでは、会う前にプロフィールで伝えることをおすすめしています。自治体のセンターには子どもの有無が公開項目のところがあり、youbrideもプロフィールの該当項目に設定するよう案内しています。タップルには、子どもと同居していることをカードに表示する機能があります。子どもの名前・学校名・顔写真は公開せず、人数や同居の有無にとどめると安心です。",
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
  description: DESCRIPTION,
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/saikon-sagashikata/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "再婚相手の探し方", item: "https://mu-su-bi-ba.com/knowledge/saikon-sagashikata/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const h2 = "text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest";
const bodyCls = "space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed";
const src = "text-xs text-[#2C2C2C]/55";
const linkCls = "text-[#A08447] underline";
const pill = "text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]";

function SourceLinks({ links }: { links: { label: string; url: string }[] }) {
  return (
    <>
      {links.map((l, i) => (
        <span key={l.url}>
          {i > 0 ? "、" : ""}
          <a href={l.url} {...ext}>{l.label}</a>
        </span>
      ))}
    </>
  );
}

export default function KnowledgeSaikonSagashikata() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "再婚相手の探し方" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          再婚相手の探し方4つを比較｜離婚歴・子どもの扱い、費用、必要書類
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（各サービスの条件・料金は公式サイト、統計は公表資料で同日に確認。参加費の中央値・件数・1年の総額は当サイトの集計）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />再婚相手を探す主な方法は4つあり、離婚が成立していれば離婚歴があっても利用できます
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>担当者の助言を受けたい方</strong>：結婚相談所。再婚希望者向け・ひとり親向けのプランがあり、確認できた3プランでは、1年で成婚した場合の総額が約20万円〜76万円です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>離婚歴への理解を前提に会いたい方</strong>：再婚者・理解者向けの婚活パーティー。109件を集計した参加費の中央値は、<strong>男性5,000円・5,500円、女性2,900円・1,500円</strong>（運営会社別）です。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>空いた時間に探したい方</strong>：マッチングアプリ。結婚歴や子どもの有無で検索できるもの、独身証明を表示できるものを選ぶと、確認の手間を減らせます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>費用を抑えたい方</strong>：自治体の結婚支援センター。確認した7センターの登録料などは、地域に住んでいる方などの場合で<strong>0円〜16,000円</strong>です。2026年12月は停止中のシステムがあります。</span></li>
          </ul>
        </div>

        <p className="text-sm text-[#2C2C2C]/80 leading-relaxed mb-10">
          本ページは、離婚・死別の後に相手を探す手段の比較に絞っています。再婚に関する法律と割合の推移は<Link href="/knowledge/saikon/" className={linkCls}>離婚後の再婚</Link>、年齢の統計は<Link href="/knowledge/saikon-age/" className={linkCls}>再婚の平均年齢</Link>、遺族年金の扱いは<Link href="/knowledge/shibetsu-saikon/" className={linkCls}>死別後の再婚</Link>のページをご覧ください。
        </p>

        <section className="mb-12">
          <h2 className={h2}>再婚相手を探す4つの方法の比較</h2>
          <div className={bodyCls}>
            <p>各サービスの公式サイトで確認した内容を、離婚歴のある方が確認したい項目でまとめました。費用は、後の節で取り上げるプラン・企画・センターの範囲です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>方法</th>
                    <th className={th}>離婚歴の扱い</th>
                    <th className={th}>費用の目安</th>
                    <th className={th}>必要書類</th>
                    <th className={th}>子どもがいる場合</th>
                  </tr>
                </thead>
                <tbody>
                  {methodRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><strong>{r.name}</strong></td>
                      <td className={cell}>{r.past}</td>
                      <td className={cell}>{r.cost}</td>
                      <td className={cell}>{r.doc}</td>
                      <td className={cell}>{r.child}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の婚姻のうち、夫妻の一方または両方が再婚の婚姻は11万6,390組で、全体の23.8%でした。また、35〜49歳の離別・死別の独身者のうち「いずれ結婚するつもり」と答えた方は、男性57.7%・女性39.5%です（2025年の調査）。再婚の意思には個人差があるため、離婚歴があることだけで判断せず、結婚の意思と時期を早めに確かめることが大切です。
            </p>
            <p className={src}>
              出典：表は以下の各節に記載した公式ページ（{CHECKED}確認）。統計は、厚生労働省「人口動態統計（確定数）」2025年 <a href={VITAL_URL} {...ext}>上巻 婚姻 第9.5表</a>、国立社会保障・人口問題研究所「第17回出生動向基本調査」<a href={IPSS_PDF_URL} {...ext}>結果の概要（PDF）</a>第Ⅳ部 図表13-5（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>申し込みの前に：離婚の成立と独身証明書</h2>
          <div className={bodyCls}>
            <p>どの方法でも、法律上の独身であることが前提です。離婚の話し合い中・調停中・別居中の段階では利用できないサービスがあります。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>アプリ</strong>：<a href={OMIAI_RULE_URL} {...ext}>Omiai</a>と<a href={WITH_RULE_URL} {...ext}>with</a>は、離婚調停中・別居中の場合も婚姻関係にあるものとみなし、利用できないと案内しています。</li>
              <li><strong>結婚相談所など</strong>：<a href={MUSBELL_URL} {...ext}>ムスベル</a>は、離婚予定でも正式に離婚していない場合は入会できないと回答しています。<a href={KOMOCHI_URL} {...ext}>子持ち婚</a>も、離婚手続きの完了後に入会するよう案内しています。</li>
            </ul>
            <p>
              結婚相談所や自治体のセンターで求められる独身証明書は、民法第732条の「重婚の禁止」に抵触しないことを証明する書類です。横浜市・神戸市・鹿児島市では、いずれも1通300円でした。請求先は原則として本籍地の市区町村です。神戸市は窓口のほか郵送と電子申請に対応しています。鹿児島市では2025年6月2日から、本人が窓口で請求する場合に限り、本籍地が市外の方も請求できます。
            </p>
            <p>
              発行から3か月以内のものを指定するサービスが多いため、申し込む時期が決まってから取得すると、取り直しを避けられます。離婚届を出した直後は、証明書に反映される時期を本籍地の窓口にご確認ください。
            </p>
            <p className={src}>
              出典：<a href={YOKOHAMA_URL} {...ext}>横浜市「独身証明書を窓口で請求する」</a>、<a href={KOBE_URL} {...ext}>神戸市「独身証明書」</a>、<a href={KAGOSHIMA_URL} {...ext}>鹿児島市「独身であることの証明書が欲しいのですが。」</a>、本文中の各社公式ページ（{CHECKED}確認）。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所：再婚向け・ひとり親向けプランの費用</h2>
          <div className={bodyCls}>
            <p>
              再婚を希望する方、またはひとり親を対象にしたプランを公式サイトで確認できた4件です。「1年の総額」は、12か月活動して成婚した場合を当サイトが計算しました。掲載順は、順位や優劣を示すものではありません。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[940px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>サービス・プラン</th>
                    <th className={th}>対象</th>
                    <th className={th}>料金（税込）</th>
                    <th className={th}>1年の総額</th>
                    <th className={th}>補足</th>
                    <th className={th}>出典</th>
                  </tr>
                </thead>
                <tbody>
                  {planRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><Link href={r.href} className={linkCls}>{r.name}</Link></td>
                      <td className={cell}>{r.target}</td>
                      <td className={cell}>{r.fee}</td>
                      <td className={cell}>{r.total}</td>
                      <td className={cell}>{r.note}</td>
                      <td className={cell}><a href={r.url} {...ext}>公式</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              再婚向けのプランがない相談所でも、入会できないわけではありません。再婚の方の入会可を明記している相談所の入会条件は<Link href="/knowledge/saikon-50dai/" className={linkCls}>50代の再婚</Link>、離婚歴の扱いを公表している相談所の一覧は<Link href="/knowledge/saikon/" className={linkCls}>離婚後の再婚</Link>のページに掲載しています。プランの名称だけで選ばず、通常プランとの料金の差と、再婚に関する支援の内容を比べることをおすすめします。
            </p>

            <h3 className="font-medium text-[#2C2C2C]">IBJの成婚者データにみる初婚と再婚の違い</h3>
            <p>
              IBJの「2024年度版 成婚白書」では、婚姻歴別のデータが公表されています。再婚の方は成婚までの期間が短い一方、成婚率は初婚の方より約5ポイント低くなっています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>項目（2024年）</th>
                    <th className={th}>男性・初婚</th>
                    <th className={th}>男性・再婚</th>
                    <th className={th}>女性・初婚</th>
                    <th className={th}>女性・再婚</th>
                  </tr>
                </thead>
                <tbody>
                  {ibjRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.item}</td>
                      <td className={td}>{r.m1}</td>
                      <td className={td}>{r.m2}</td>
                      <td className={td}>{r.f1}</td>
                      <td className={td}>{r.f2}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              子どもと同居している方の成婚率は男性28.8%・女性21.8%で、子どもがいない方（男性39.7%・女性30.2%）を下回りました。期間の中央値は成婚した方だけの値のため、活動を始めた方全員に当てはまるものではありません。IBJは、再婚の方の年齢が初婚の方より高いことが、成婚率に影響していると考えられるとしています。
            </p>
            <p>
              相手の婚姻歴については、2025年に成婚した再婚女性1,046名のうち、47.2%が初婚の男性、47.5%が再婚の男性と成婚しています。相手を再婚の方だけに絞ると、候補を狭める可能性があります。
            </p>
            <p className={src}>
              出典：表内の各公式ページ、<a href={HAKUSHO_URL} {...ext}>IBJ「2024年度版 成婚白書」（PDF）</a>図2_1・図2_2・図4_6・図4_7、<a href={LAB_URL} {...ext}>IBJ結婚みらい研究所「データで見る、令和の『再婚力』」</a>（2026年7月2日公開）（{CHECKED}確認）。成婚率は「成婚者÷（成婚者＋退会者）」で、IBJの加盟相談所の会員に限った値です。中央値の「再婚」は再々婚以上を含み、成婚率の「再婚」は再々婚以上（男性24.7%・女性22.5%）を含みません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>再婚者・理解者向けの婚活パーティー：109件の参加費</h2>
          <div className={bodyCls}>
            <p>
              婚活パーティーには、婚姻歴のある方と、婚姻歴に理解のある方を対象にした企画があります。2社の特集一覧に{CHECKED}時点で掲載されていた全109件について、割引前の参加費を集計しました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>運営・特集名</th>
                    <th className={th}>件数</th>
                    <th className={th}>開催日</th>
                    <th className={th}>男性の参加費（中央値・範囲）</th>
                    <th className={th}>女性の参加費（中央値・範囲）</th>
                    <th className={th}>出典</th>
                  </tr>
                </thead>
                <tbody>
                  {eventRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.name}</td>
                      <td className={td}>{r.n}</td>
                      <td className={cell}>{r.term}</td>
                      <td className={cell}><strong>{r.m}</strong>（{r.mr}）</td>
                      <td className={cell}><strong>{r.f}</strong>（{r.fr}）</td>
                      <td className={cell}><a href={r.url} {...ext}>一覧</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>対象年齢</strong>：TMSの56件のうち50件は、男女とも対象年齢の下限が40歳以上でした。30代の方が対象に含まれる企画は6件です。IBJ Matchingには30代向けの企画もあります。</li>
              <li><strong>開催地</strong>：TMSの56件は、東京・千葉・茨城・名古屋・関西・福岡・札幌・仙台で開催されます。開催地が限られるため、地域によっては参加しにくい場合があります。</li>
              <li><strong>子どもへの理解</strong>：IBJ Matchingの53件のうち、ひとり親の女性を応援し、婚歴・育児に理解のある男性を対象とする企画は1件でした。子どもと同居している方は、企画の説明を確認してからお申し込みください。</li>
              <li><strong>「理解者」の意味</strong>：参加者には婚姻歴のない方も含まれます。再婚の方だけが集まる企画とは限りません。</li>
              <li><strong>独身の確認</strong>：IBJ Matchingは18歳以上の独身の方を参加資格とし、本人確認書類で年齢と名前を確認しています。TMSは当日に身分証明書で本人確認をします。どちらも、確認したページに独身証明書の提出の案内はありませんでした。</li>
              <li><strong>キャンセル料</strong>：IBJ Matchingは参加費分（無料の場合は1,000円）です。TMSは開催日の3日前から参加費の全額（2,000円以下の場合は2,000円）がかかります。</li>
            </ul>
            <p className={src}>
              出典：表内の一覧、<a href={PP_QA_URL} {...ext}>IBJ Matching「よくあるご質問」</a>、<a href={TMS_FAQ_URL} {...ext}>TMSイベントポータル「Q&A」</a>（{CHECKED}確認）。早割・初参加などの割引は反映していません。特集への分類は各社によるもので、企画名に再婚の記載がないものも含みます。掲載内容は随時変わります。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>マッチングアプリ：離婚歴の登録・検索・独身証明</h2>
          <div className={bodyCls}>
            <p>5つのアプリの公式サイト・公式ヘルプで、離婚歴のある方に関係する項目を確認しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>アプリ</th>
                    <th className={th}>離婚歴・利用条件の案内</th>
                    <th className={th}>結婚歴・子どもの登録や検索</th>
                    <th className={th}>独身の証明</th>
                    <th className={th}>料金の例</th>
                    <th className={th}>出典</th>
                  </tr>
                </thead>
                <tbody>
                  {appRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.name}</td>
                      <td className={cell}>{r.past}</td>
                      <td className={cell}>{r.search}</td>
                      <td className={cell}>{r.single}</td>
                      <td className={cell}>{r.fee}</td>
                      <td className={cell}><SourceLinks links={r.links} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              アプリの本人確認は、年齢や本人であることを確かめるもので、独身であることの証明とは別の手続きです。独身証明の機能がないアプリで知り合った相手とは、交際を始める前に、離婚が成立しているかを直接確かめることをおすすめします。タップルの独身証明も、手続きをした時点の状態を示すもので、その後の変化は反映されません。
            </p>
            <p className={src}>出典：表内の各公式ページ（{CHECKED}確認）。料金は決済方法によって異なります。「記載なし」は、確認したページに説明がなかったことを示します。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>自治体の結婚支援センター：再婚の方の条件と結婚歴の公開</h2>
          <div className={bodyCls}>
            <p>
              都道府県などの結婚支援センターは、「独身であること」を登録の条件としています。公式サイトを確認した7件のうち、再婚の方が登録できることを質問への回答として明記していたのは石川県でした。ほかの6件には再婚の可否を直接示す記載がありませんが、そのうち埼玉・宮城・茨城・愛知・京都の5件は、プロフィールや検索の項目に「結婚歴」を設けています。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[980px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>センター</th>
                    <th className={th}>登録の条件（抜粋）</th>
                    <th className={th}>結婚歴・子どもの有無の扱い</th>
                    <th className={th}>費用・有効期間</th>
                    <th className={th}>独身の確認書類</th>
                    <th className={th}>出典</th>
                  </tr>
                </thead>
                <tbody>
                  {centerRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><Link href={r.href} className={linkCls}>{r.name}</Link></td>
                      <td className={cell}>{r.cond}</td>
                      <td className={cell}>{r.profile}</td>
                      <td className={cell}>{r.fee}</td>
                      <td className={cell}>{r.doc}</td>
                      <td className={cell}><SourceLinks links={r.links} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              結婚歴が公開項目のセンターでは、離婚歴があることを相手が事前に知ったうえでお見合いに進みます。離婚の理由まで公開する必要があるかは、登録の面談でご確認ください。年齢の上限を設けているセンターもあるため、50代以上の方は先に条件を確かめることをおすすめします。
            </p>

            <h3 className="font-medium text-[#2C2C2C]">2026年12月に停止しているシステム</h3>
            <p>
              2026年12月7日に新潟県のマッチングシステムへの不正アクセスが確認され、同県と、安全確認などのために止めた県のシステムが停止しています。{CHECKED}に各公式ページを確認した時点で、<a href={NIIGATA_URL} {...ext}>新潟県</a>・<a href={TOYAMA_URL} {...ext}>富山県</a>・<a href={SHIZUOKA_URL} {...ext}>静岡県</a>・<a href={MIE_URL} {...ext}>三重県</a>・<a href={TOTTORI_URL} {...ext}>鳥取県</a>・<a href={SHIMANE_URL} {...ext}>島根県</a>・<a href={OKAYAMA_URL} {...ext}>岡山県</a>の7県は、停止中との案内を掲載し、再開の日程を示していません。鳥取県では、仲人による紹介（ナコード）は通常どおり利用できます。
            </p>
            <p>
              停止の経緯と、ほかの都道府県の登録料は<Link href="/knowledge/ai-konkatsu-jichitai/" className={linkCls}>自治体のAI婚活</Link>のページで整理しています。停止しているのはマッチングシステムで、相談やイベントの扱いは県によって異なります。
            </p>
            <p className={src}>出典：表内と本文中の各公式ページ（{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>状況別の選び方</h2>
          <div className={bodyCls}>
            <p>ここまでに確認した条件をもとに、当サイトが整理した選び方の目安です。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>子どもと同居している方</strong>：子どもの有無を会う前に伝えられる方法を優先します。ひとり親限定のプラン、子どもの有無を公開するセンター、表示機能のあるアプリが候補です。再婚で変わる手当や養育費は、<Link href="/knowledge/single-mother/" className={linkCls}>シングルマザーの婚活・再婚</Link>・<Link href="/knowledge/single-father/" className={linkCls}>シングルファザーの再婚</Link>で先に確認できます。</li>
              <li><strong>相手が独身かどうかを重視する方</strong>：独身証明書を必須とする結婚相談所か、自治体のセンターが適しています。アプリを使う場合は、独身証明を表示している相手から探します。</li>
              <li><strong>40代・50代の方</strong>：再婚向けのパーティーは40代以上を対象とする企画が中心です。センターは年齢の上限を確認します。</li>
              <li><strong>死別を経験した方</strong>：「再婚」を対象とするプランや企画に死別の方が含まれるかは、確認したページに明記されていないものがありました。申し込みの前にお問い合わせください。</li>
              <li><strong>まず費用をかけずに試したい方</strong>：無料で登録できるアプリやセンターで条件の合う相手がいるかを確かめ、担当者の支援が必要と感じた時点で相談所の無料相談を利用する方法があります。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>当サイトで確認できなかったこと</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>再婚した夫婦が知り合ったきっかけの公的統計（第17回出生動向基本調査の「知り合ったきっかけ」は、初婚どうしの夫婦が対象です）</li>
              <li>4つの方法それぞれの、再婚の方に限った成婚率の比較</li>
              <li>パートナーエージェントの「シングルマザー応援プラン」の入会時の費用と月会費</li>
              <li>withの男性の料金、ペアーズの離婚歴に関する公式の案内</li>
              <li>東京都のセンターで、結婚歴や子どもの有無が相手に公開されるかどうか</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/batsuichi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">バツイチの婚活と再婚の割合</Link>
            <Link href="/knowledge/saikon/" className={pill}>離婚後の再婚</Link>
            <Link href="/knowledge/saikon-age/" className={pill}>再婚の平均年齢</Link>
            <Link href="/knowledge/saikon-50dai/" className={pill}>50代の再婚</Link>
            <Link href="/knowledge/shibetsu-saikon/" className={pill}>死別後の再婚</Link>
            <Link href="/knowledge/single-mother/" className={pill}>シングルマザーの婚活・再婚</Link>
            <Link href="/knowledge/single-father/" className={pill}>シングルファザーの再婚</Link>
            <Link href="/review/komochikon/" className={pill}>子持ち婚</Link>
            <Link href="/knowledge/ai-konkatsu-jichitai/" className={pill}>自治体のAI婚活</Link>
            <Link href="/compare/" className={pill}>結婚相談所の料金比較</Link>
          </div>
        </section>

        <section className="mb-12">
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

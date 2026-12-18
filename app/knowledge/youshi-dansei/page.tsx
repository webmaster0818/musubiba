import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 結婚相談所で男性の容姿がどれくらい見られるかについて、国立社会保障・人口問題研究所の統計と、連盟・結婚相談所の公式ページを
// 2026-12-15 に当サイトが直接取得して確認したもの（推測で埋めていない）。e-Stat の統計表は使用していない（statInfId なし）。
//
// 【統計】国立社会保障・人口問題研究所「第17回出生動向基本調査（結婚と出産に関する全国調査）」（2025年6月実施、2026年9月11日「結果の概要」公表）
//   概要ページ https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html
//   結果の概要 PDF https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf 図表3-3「調査別にみた、結婚相手の条件として重視・考慮する割合」（p.47）
//     設問「あなたは結婚相手を決めるとき、次の①～⑧の項目について、どの程度重視しますか。」（1.重視する 2.考慮する 3.あまり関係ない）。⑤相手の容姿（容姿）
//     対象は「いずれ結婚するつもり」と回答した18～34歳の未婚者。
//     冒頭の要約部分の本文「「容姿」を求める割合は男女ともに前回から増加した（図表 3-3）」。
//   グラフデータ CSV https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure3-3.csv（cp932。列：調査回・性別・重視する項目・重視する程度・度数・割合・総数）
//   取得した行：性別「女性」の全調査回（第10回1992・第11回1997・第12回2002・第14回2010・第15回2015・第16回2021・第17回2025）×各項目×「重視する」「考慮する」。
//     CSV に第13回（2005年）の行はない。第10回は5項目（学歴・職業・経済力・人がら・容姿）のみ。
//     女性の総数：1992年3,291／1997年3,218／2002年3,085／2010年3,044／2015年2,296／2021年1,731／2025年1,388。
//     参考として性別「男性」の容姿（2021年・2025年）も取得（総数 2021年1,654／2025年1,259）。
//   計算方法（当サイトによる計算）：「重視＋考慮」＝（重視するの度数＋考慮するの度数）÷総数×100、小数第2位を四捨五入。
//     「重視」は CSV の割合列の値（度数÷総数と一致）。PDF 図表3-3 の掲載値（女性・容姿 1992年67.6/12.9、2021年81.3/18.8、2025年82.4/24.6、
//     男性・容姿 2021年81.2/24.6、2025年84.4/24.5、女性・人がら 2025年96.7/87.3、女性・経済力 2025年90.3/39.0 など）と一致することを確認。
//   女性・容姿の度数（重視＋考慮）：1992年 423+1,803／1997年 411+1,753／2002年 434+1,824／2010年 474+1,872／2015年 364+1,420／2021年 326+1,081／2025年 341+803。
//   増減（ポイント）は表に掲載した値（小数第1位）どうしの差。1992年→2025年の「重視」24.6÷12.9＝約1.9倍。順位は2025年女性の8項目内の順位。いずれも当サイトによる計算。
//   第17回の単純集計表（JNFS17S_FreqTable.xlsx）は使用していない。
//
// 【連盟・結婚相談所の公式ページ】（いずれも 2026-12-15 確認。IBJ の www.ibjapan.com は素の curl で403、ブラウザ相当のヘッダーで200）
// ・IBJ「プロフィール・写真撮影のコツ」https://www.ibjapan.com/success/profile 〈お見合いでプロフィールが大切な理由〉基本情報の主な内容（年収は男性のみ必須）、
//   〈お見合いで写真が大切な理由〉「プロフィールを読んでもらう前に、まず写真で「会ってみたいか」を判断されることもある」、〈お見合い写真の撮影時のポイント〉「清潔感」「自然な笑顔や表情」
// ・IBJ「会員検索システム」https://www.ibjapan.com/reason/method/system/ 〈主な検索条件〉（年齢・居住地・年収・職業・最終学歴・身長・体重・血液型・出身地 ほか。顔立ちなど容姿そのものの項目は一覧に記載なし）、
//   〈AIに紹介してもらえる〉「会員の趣味や嗜好、活動履歴、顔の好みなど、あらゆるデータをAIが分析」
// ・IBJ「お見合いと交際のルール＆マナー」https://www.ibjapan.com/success/manners 〈STEP2 お見合い当日編〉服装
// ・IBJ「お見合いの仕組みと流れ」https://www.ibjapan.com/success/omiai 〈お見合いにおける服装〉
// ・IBJ「男性が初めてのお見合いで好印象を与えるポイントと注意すべきこと」https://www.ibjapan.com/marriage/p_4882/（投稿日 2019/01/09 と表示）
//   〈男性が好印象を与えるお見合いでの身だしなみ〉「ここで言う見た目とは、美人やイケメン、スタイルの良さなどではなく、清潔感があるかどうか（つまり雰囲気）です。」1〜4の見出し
// ・IBJ結婚みらい研究所「【夏の服装と婚活調査】男性が見落としがちな「細部」を女性はチェック！…」https://www.ibjapan.jp/mirai-lab/survey-report/1103/（2026-08-31 公開）
//   本文の値：「初デートで清潔感がないと感じるポイント」服のシワ・ヨレ・汚れ 女性73.4%／男性41.9%、口臭・体臭・香水の強さ 女性87.2%／男性61.1%、靴の汚れ・かかとの踏み潰し 女性52.3%／男性26.7%。
//   準備時間の平均 男性16.6分・女性28.3分（各回答項目の中央値から算出と注記）。
//   データ概要：オンライン調査、ブライダルネット会員379名（男性270人、女性109人）、2026年8月17日～23日。結婚相談所の会員に限った調査ではない。
//   清潔感の項目の全選択肢を示す図は本文中で確認できなかったため、本文に記載のある3項目のみ使用。
// ・オーネット「活動サポート」https://onet.co.jp/service/support/ 〈両想いマッチング（紹介書）〉「写真や情報の開示は自分のペースで行える」、条件は「職業、年齢、都道府県、学歴、身長、年収、婚姻歴、飲酒、喫煙の有無など200項目以上」、
//   〈オーネット会員検索〉「写真付きプロフィールを見て検索・お申し込みができます」「お相手の見た目の印象、趣味やライフスタイルの相性などをじっくり考えてからお申し込みができます」
// ・オーネット「オプションサービス」https://onet.co.jp/service/entry/option/ 自分磨きパーソナルレッスン 55,000円／同（オンライン）33,000円／プロフィールフォト（ヘアメイク＋衣装）33,000円／
//   ドラマティックチェンジ【N】（名古屋限定）44,000円（いずれも税込、男女とも対象）
// ・オーネット「会員プロフィール」https://onet.co.jp/service/profile/ 〈年齢〉オーネット会員の20～39歳の割合 男性約52%・女性約64%（2026年1月1日現在）
// ・パートナーエージェント「よくある質問」https://www.p-a.jp/visitor/questions/ 「見た目もお人柄もさまざまな方が活動」、紹介情報に「おすすめコメント」が含まれ「写真付きプロフィールだけでは分からないお相手の雰囲気やお人柄」を知ることができる
// ・パートナーエージェント「会員特典メニュー」https://www.p-a.jp/option/ 美容室ヘアセット「税込11,550円→9,680円」「4回分をPA特別価格」、スタイリストのコーディネート借り放題（会員クーポンで全プラン50%OFF）、
//   薄毛治療・増毛・ダイエット／ボディメイク・黄金比メイク レッスン＆お見合い写真 などの提携特典の掲載
// ・記載を確認できなかったこと：結婚相談所の会員に限って容姿の重視度を調べた公的統計、お見合いのお断り理由に容姿が占める割合（連盟・各社とも公表を確認できず）、
//   IBJ・パートナーエージェントの公開ページで写真を非公開にして活動できるかどうか。
//
// 【ページの書き分け】身長の数字は /knowledge/shincho/、写真の規定・撮影料金は /knowledge/omiai-shashin-dansei/、男女8項目の第17回の一覧は /knowledge/omiai-shitsumon/ に掲載済み。
//   本ページは「女性から見た容姿」の1992年からの推移と、第16回→第17回の「重視」の増減、相談所で容姿が伝わる場面・身だしなみの公式案内に絞る。

const CHECKED = "2026年12月15日";
const IPSS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const IPSS_PDF_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/JNFS17gaiyo.pdf";
const IPSS_CSV_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure3-3.csv";
const IBJ_PROFILE_URL = "https://www.ibjapan.com/success/profile";
const IBJ_SEARCH_URL = "https://www.ibjapan.com/reason/method/system/";
const IBJ_MANNERS_URL = "https://www.ibjapan.com/success/manners";
const IBJ_OMIAI_URL = "https://www.ibjapan.com/success/omiai";
const IBJ_MALE_URL = "https://www.ibjapan.com/marriage/p_4882/";
const IBJ_SURVEY_URL = "https://www.ibjapan.jp/mirai-lab/survey-report/1103/";
const ONET_SUPPORT_URL = "https://onet.co.jp/service/support/";
const ONET_OPTION_URL = "https://onet.co.jp/service/entry/option/";
const ONET_PROFILE_URL = "https://onet.co.jp/service/profile/";
const PA_FAQ_URL = "https://www.p-a.jp/visitor/questions/";
const PA_OPTION_URL = "https://www.p-a.jp/option/";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

// 第10〜17回 出生動向基本調査 図表3-3（女性が結婚相手の「容姿」を重視・考慮する割合）
// both＝重視＋考慮（度数から当サイトが計算）、strong＝重視する（CSV の割合列）
const trendRows = [
  { year: "1992年（第10回）", n: "3,291", both: "67.6%", strong: "12.9%" },
  { year: "1997年（第11回）", n: "3,218", both: "67.2%", strong: "12.8%" },
  { year: "2002年（第12回）", n: "3,085", both: "73.2%", strong: "14.1%" },
  { year: "2010年（第14回）", n: "3,044", both: "77.1%", strong: "15.6%" },
  { year: "2015年（第15回）", n: "2,296", both: "77.7%", strong: "15.9%" },
  { year: "2021年（第16回）", n: "1,731", both: "81.3%", strong: "18.8%" },
  { year: "2025年（第17回）", n: "1,388", both: "82.4%", strong: "24.6%" },
];

// 女性が結婚相手に求める8項目：第17回（2025年）と第16回（2021年）の比較
// diff＝2025年「重視」−2021年「重視」（表の値どうしの差・当サイトによる計算）
const itemRows = [
  { item: "人がら", both25: "96.7%", s25: "87.3%", both21: "98.0%", s21: "88.2%", diff: "−0.9" },
  { item: "家事・育児の能力や姿勢", both25: "95.0%", s25: "68.4%", both21: "96.5%", s21: "70.2%", diff: "−1.8" },
  { item: "仕事への理解と協力", both25: "91.4%", s25: "53.9%", both21: "93.4%", s21: "55.9%", diff: "−2.0" },
  { item: "経済力", both25: "90.3%", s25: "39.0%", both21: "91.6%", s21: "36.3%", diff: "+2.7" },
  { item: "容姿", both25: "82.4%", s25: "24.6%", both21: "81.3%", s21: "18.8%", diff: "+5.8", hl: true },
  { item: "職業", both25: "79.8%", s25: "25.9%", both21: "80.7%", s21: "24.2%", diff: "+1.7" },
  { item: "共通の趣味", both25: "70.0%", s25: "24.1%", both21: "72.2%", s21: "23.9%", diff: "+0.2" },
  { item: "学歴", both25: "52.4%", s25: "11.7%", both21: "51.7%", s21: "9.0%", diff: "+2.7" },
];

type SceneRow = { scene: string; what: string; source: string; url: string };

// 結婚相談所で容姿が伝わる場面（公式ページの記載に沿って当サイトが整理）
const sceneRows: SceneRow[] = [
  {
    scene: "プロフィール写真（IBJ）",
    what: "お見合い写真は第一印象を決定づけるもので、プロフィールを読んでもらう前に、写真で「会ってみたいか」を判断されることもあると案内しています。",
    source: "IBJ「プロフィール・写真撮影のコツ」",
    url: IBJ_PROFILE_URL,
  },
  {
    scene: "会員検索の条件（IBJ）",
    what: "主な検索条件に身長・体重が含まれています。顔立ちなど容姿そのものを指定する項目は、主な検索条件の一覧には記載がありません。",
    source: "IBJ「会員検索システム」〈主な検索条件〉",
    url: IBJ_SEARCH_URL,
  },
  {
    scene: "AIによる紹介（IBJ）",
    what: "会員の趣味や嗜好、活動履歴、顔の好みなどのデータをAIが分析して、お相手を紹介する機能があると案内しています。",
    source: "IBJ「会員検索システム」〈AIに紹介してもらえる〉",
    url: IBJ_SEARCH_URL,
  },
  {
    scene: "紹介書（オーネット）",
    what: "双方の希望条件が合うお相手の紹介書が毎月届き、気になるお相手とは掲示板でやり取りします。写真や情報の開示は自分のペースで行えると案内しています。",
    source: "オーネット「活動サポート」〈両想いマッチング（紹介書）〉",
    url: ONET_SUPPORT_URL,
  },
  {
    scene: "会員検索（オーネット）",
    what: "写真付きプロフィールを見て検索・申し込みができ、「お相手の見た目の印象、趣味やライフスタイルの相性などをじっくり考えてから」申し込めると案内しています。",
    source: "オーネット「活動サポート」〈オーネット会員検索〉",
    url: ONET_SUPPORT_URL,
  },
  {
    scene: "担当者の紹介（パートナーエージェント）",
    what: "紹介情報には成婚コンシェルジュの「おすすめコメント」が含まれ、写真付きプロフィールだけでは分からないお相手の雰囲気やお人柄を知ることができると案内しています。",
    source: "パートナーエージェント「よくある質問」",
    url: PA_FAQ_URL,
  },
  {
    scene: "お見合い当日の服装（IBJ）",
    what: "男性は紺やグレーのスーツに明るい色のワイシャツ、またはパンツにジャケットを合わせた装いを勧めています。季節やTPOに合った服装を意識するよう案内しています。",
    source: "IBJ「お見合いと交際のルール＆マナー」〈服装〉",
    url: IBJ_MANNERS_URL,
  },
];

type SupportRow = { name: string; menu: string; price: string; url: string };

// 外見に関する有料オプション・会員特典（公式ページの表示どおり）
const supportRows: SupportRow[] = [
  { name: "オーネット", menu: "自分磨きパーソナルレッスン（パーソナルカラー診断・アテンドショッピング・模擬デート）", price: "55,000円（税込）", url: ONET_OPTION_URL },
  { name: "オーネット", menu: "自分磨きパーソナルレッスン（オンライン）", price: "33,000円（税込）", url: ONET_OPTION_URL },
  { name: "オーネット", menu: "プロフィールフォト（衣装レンタル・ヘアセット・ポイントメイク付き撮影・写真登録）", price: "33,000円（税込）", url: ONET_OPTION_URL },
  { name: "オーネット", menu: "ドラマティックチェンジ【N】（名古屋限定。ヘアアレンジ・コーディネート・撮影）", price: "44,000円（税込）", url: ONET_OPTION_URL },
  { name: "パートナーエージェント", menu: "会員特典：デート前の美容室でのヘアセット", price: "「税込11,550円→9,680円」「4回分をPA特別価格」と表示", url: PA_OPTION_URL },
  { name: "パートナーエージェント", menu: "会員特典：スタイリストが選ぶコーディネートの定額レンタル", price: "会員クーポンで全プラン50%OFFと表示", url: PA_OPTION_URL },
  { name: "IBJ", menu: "提携フォトスタジオでのお見合い写真撮影", price: "スタジオごとに異なる（料金の比較は別ページに掲載）", url: IBJ_PROFILE_URL },
];

export const metadata: Metadata = {
  title: "結婚相談所で男性の容姿はどれくらい見られる？女性の82.4%が重視・考慮、写真と身だしなみの公式案内も整理",
  description:
    "結婚相談所で男性の容姿がどれくらい見られるかを、第17回出生動向基本調査とIBJ・オーネット・パートナーエージェントの公式情報で整理しました。女性が結婚相手の容姿を重視・考慮する割合は82.4%、「重視する」は24.6%です。",
  alternates: { canonical: "/knowledge/youshi-dansei/" },
};

const faqs = [
  {
    q: "結婚相談所では、男性の容姿はどれくらい重視されますか？",
    a: "結婚相談所の会員に限った統計は確認できませんでしたが、国立社会保障・人口問題研究所の第17回出生動向基本調査（2025年）では、結婚の意思がある18〜34歳の未婚女性のうち82.4%が結婚相手の容姿を「重視する」または「考慮する」と回答しています。このうち「重視する」は24.6%で、人がら（87.3%）や経済力（39.0%）より低い割合です。容姿は多くの人が考慮する項目ですが、最も重視される条件ではありません。",
  },
  {
    q: "女性が男性の容姿を重視する割合は増えていますか？",
    a: "同調査で女性が結婚相手の容姿を重視・考慮する割合は、1992年の67.6%から2025年の82.4%へ上がっています。「重視する」に限ると、2021年の18.8%から2025年の24.6%へ5.8ポイント増えており、女性が挙げた8項目のなかで最も大きな増加でした（当サイトによる計算）。報告書も、容姿を求める割合は男女ともに前回から増加したと説明しています。",
  },
  {
    q: "結婚相談所でいう「見た目」とは、顔立ちのことですか？",
    a: "IBJは男性向けのお見合いの解説で、「ここで言う見た目とは、美人やイケメン、スタイルの良さなどではなく、清潔感があるかどうか（つまり雰囲気）です」と説明しています。具体的には、シワのない服装と整えた髪型、ニオイ、靴と靴下、ヒゲ・鼻毛・爪の手入れを挙げています。",
  },
  {
    q: "写真を最初から見せずに活動することはできますか？",
    a: "オーネットは、紹介書（データマッチング）で知り合ったお相手とは掲示板でやり取りし、写真や情報の開示は自分のペースで行えると案内しています。一方、オーネット会員検索やIBJの会員検索は写真付きプロフィールで探す仕組みです。IBJとパートナーエージェントの公開ページでは、写真を非公開にして活動できるかどうかの記載を確認できませんでした。各社の写真の規定は、お見合い写真（男性）の決まりと撮影料金のページで比較しています。",
  },
  {
    q: "身長や体重も見られますか？",
    a: "IBJの会員検索システムでは、主な検索条件に身長と体重が含まれています。オーネットの紹介書も、身長を含む200項目以上の条件で双方の希望が合うお相手を紹介する仕組みです。身長の平均値や、IBJが公表している身長別の成婚率は、身長と婚活のページで紹介しています。",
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
  headline: "結婚相談所で男性の容姿はどれくらい見られる？女性の82.4%が重視・考慮、写真と身だしなみの公式案内も整理",
  description: "女性が結婚相手の容姿を重視・考慮する割合の1992年からの推移を第17回出生動向基本調査で示し、結婚相談所で容姿が伝わる場面と身だしなみの公式案内をIBJ・オーネット・パートナーエージェントの公式ページで整理しています。",
  author: { "@type": "Organization", name: "ムスビバ編集部" },
  publisher: { "@type": "Organization", name: "ムスビバ" },
  datePublished: "2026-12-15",
  dateModified: "2026-12-15",
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/youshi-dansei/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "結婚相談所で男性の容姿はどれくらい見られるか", item: "https://mu-su-bi-ba.com/knowledge/youshi-dansei/" },
  ],
};

const th = "px-4 py-3 font-medium text-[#2C2C2C]";
const td = "px-4 py-3 text-[#2C2C2C]/75";
const cell = "px-4 py-3 text-[#2C2C2C]/75 whitespace-normal";
const lk = "text-[#A08447] underline";

export default function KnowledgeYoushiDansei() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "結婚相談所で男性の容姿はどれくらい見られるか" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          結婚相談所で男性の容姿はどれくらい見られる？女性の82.4%が重視・考慮、写真と身だしなみの公式案内も整理
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">最終更新: {CHECKED}（統計は国立社会保障・人口問題研究所の公表データ、公式案内はIBJ・オーネット・パートナーエージェントの公式サイトで同日に確認。割合の合算と増減は当サイトによる計算）</p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />女性の8割強が結婚相手の容姿を考慮しますが、「重視する」は4人に1人程度です
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>第17回出生動向基本調査（2025年）では、結婚の意思がある18〜34歳の未婚女性の<strong>82.4%</strong>が結婚相手の容姿を「重視する」または「考慮する」と回答しています。「重視する」に限ると<strong>24.6%</strong>で、人がら（87.3%）・経済力（39.0%）を下回ります。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>ただし、容姿を重視・考慮する女性の割合は1992年の67.6%から上がり続けており、「重視する」は2021年の18.8%から<strong>5.8ポイント</strong>増えました。女性が挙げた8項目のなかで最も大きな増加です（当サイトによる計算）。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所では、容姿は主に<strong>プロフィール写真</strong>と<strong>お見合い当日の身だしなみ</strong>で伝わります。IBJは、写真で「会ってみたいか」を判断されることもあるとしたうえで、お見合いで見られる見た目は「美人やイケメン、スタイルの良さなどではなく、清潔感があるかどうか」と説明しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span>結婚相談所の会員に限って容姿の重視度を調べた統計や、お見合いのお断り理由に容姿が占める割合は、当サイトでは確認できませんでした。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">女性が結婚相手の容姿を重視・考慮する割合の推移（1992〜2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              国立社会保障・人口問題研究所の出生動向基本調査は、「いずれ結婚するつもり」と答えた18〜34歳の未婚者に、「あなたは結婚相手を決めるとき、次の①～⑧の項目について、どの程度重視しますか。」とたずねています（選択肢は「重視する」「考慮する」「あまり関係ない」）。項目の一つが「相手の容姿」です。女性の回答を調査回ごとに並べると、次のとおりです。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>調査年（調査回）</th><th className={th}>回答した女性</th><th className={th}>重視＋考慮</th><th className={th}>うち「重視する」</th></tr></thead>
                <tbody>
                  {trendRows.map((r) => (
                    <tr key={r.year} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.year}</td><td className={td}>{r.n}人</td><td className={td}><strong>{r.both}</strong></td><td className={td}>{r.strong}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              容姿を重視・考慮する女性の割合は、1992年の67.6%から2025年の82.4%へ<strong>14.8ポイント</strong>上がりました。「重視する」は1992年の12.9%から2025年の24.6%へ約1.9倍になっており、特に直近の2021年から2025年にかけての伸び（18.8%→24.6%）が大きくなっています（いずれも当サイトによる計算）。同研究所の報告書も、結婚相手に求める条件について「「容姿」を求める割合は男女ともに前回から増加した」と説明しています。
            </p>
            <p>
              参考までに、男性が結婚相手（女性）の容姿を重視・考慮する割合は2025年で84.4%（「重視する」24.5%）です。容姿を考慮する割合は男女でほぼ同じ水準といえます。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IPSS_URL} {...ext}>国立社会保障・人口問題研究所「第17回出生動向基本調査（結婚と出産に関する全国調査）」</a>、<a href={IPSS_PDF_URL} {...ext}>同「結果の概要」</a> 図表3-3（p.47）、<a href={IPSS_CSV_URL} {...ext}>同 図表3-3 グラフデータ（CSV）</a>（いずれも{CHECKED}確認）。「重視＋考慮」は度数から当サイトが計算した値で、報告書の図表の値と一致します。CSVに第13回（2005年）の値は含まれていません。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">容姿と人がら・経済力など8項目の比較（2021年と2025年）</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>女性が結婚相手に求める8項目について、第16回（2021年）と第17回（2025年）の値を並べました。増減は「重視する」の割合の差です。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>項目</th><th className={th}>2025年 重視＋考慮</th><th className={th}>2025年 重視</th><th className={th}>2021年 重視＋考慮</th><th className={th}>2021年 重視</th><th className={th}>「重視」の増減</th></tr></thead>
                <tbody>
                  {itemRows.map((r) => (
                    <tr key={r.item} className={`border-t border-[#E5DCCF] align-top${r.hl ? " bg-[#FAF7F2]" : ""}`}><td className={td}>{r.hl ? <strong>{r.item}</strong> : r.item}</td><td className={td}>{r.both25}</td><td className={td}>{r.s25}</td><td className={td}>{r.both21}</td><td className={td}>{r.s21}</td><td className={td}>{r.hl ? <strong>{r.diff}ポイント</strong> : `${r.diff}ポイント`}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              2025年の女性の回答で、容姿は「重視＋考慮」では8項目中5番目、「重視する」では6番目です。人がら・家事や育児の能力や姿勢・仕事への理解と協力・経済力のほうが、重視する女性の割合は高くなっています。一方で、2021年からの「重視する」の増減を見ると、人がらなど上位3項目がわずかに減ったのに対し、容姿は5.8ポイント増えており、8項目のなかで最も大きな増加でした（当サイトによる計算）。
            </p>
            <p>
              男女8項目の2025年の値と、それぞれをお見合いでどう確かめるかは、<Link href="/knowledge/omiai-shitsumon/" className={lk}>お見合いで聞くこと・控える話題</Link>のページで整理しています。経済力については、<Link href="/knowledge/income-male-400/" className={lk}>年収400万円の男性と結婚</Link>のページもあわせてご覧ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IPSS_PDF_URL} {...ext}>国立社会保障・人口問題研究所「第17回出生動向基本調査 結果の概要」</a> 図表3-3、<a href={IPSS_CSV_URL} {...ext}>同 グラフデータ（CSV）</a>（{CHECKED}確認）。対象は2025年が女性1,388人、2021年が女性1,731人です。順位と増減は当サイトによる計算です。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所で容姿が伝わる場面</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>結婚相談所の活動で、容姿がお相手に伝わる場面を、連盟・結婚相談所の公式ページの記載に沿って整理しました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>場面</th><th className={th}>公式ページの記載</th><th className={th}>確認したページ</th></tr></thead>
                <tbody>
                  {sceneRows.map((r) => (
                    <tr key={r.scene} className="border-t border-[#E5DCCF] align-top"><td className={td}>{r.scene}</td><td className={cell}>{r.what}</td><td className={td}><a href={r.url} {...ext}>{r.source}</a></td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              申し込みの段階では写真付きプロフィールが判断材料になる仕組みが多い一方、オーネットの紹介書のように条件の一致から始まり、写真の開示を自分で選べる仕組みもあります。IBJの基本情報には年齢・居住地・最終学歴・家族構成・職業・年収（男性のみ必須）・婚姻歴・趣味が含まれ、容姿以外の情報もあわせて判断される仕組みです。写真の枚数や撮影時期などの規定は、<Link href="/knowledge/omiai-shashin-dansei/" className={lk}>お見合い写真（男性）の決まりと撮影料金</Link>のページで各社を比較しています。身長については、<Link href="/knowledge/shincho/" className={lk}>身長と婚活</Link>のページでIBJの公表データを紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：表内の各公式ページ、<a href={IBJ_OMIAI_URL} {...ext}>IBJ「お見合いの仕組みと流れ」</a>〈お見合いにおける服装〉（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">公式案内でいう「見た目」は清潔感と身だしなみです</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>
              IBJは男性向けのお見合いの解説で、「人柄や中身が大切なのは言うまでもありませんが、お見合いでは第一印象を左右する見た目も重要です」としたうえで、「ここで言う見た目とは、美人やイケメン、スタイルの良さなどではなく、清潔感があるかどうか（つまり雰囲気）です」と説明しています。挙げている点は次の4つです。
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>清潔感のある服装や髪型（スーツのシワの確認、髪型のセット）</li>
              <li>ニオイ（口臭・体臭、喫煙者はスーツやジャケットのニオイ、香水やコロンの強さ）</li>
              <li>白い靴下や艶のない靴を避ける</li>
              <li>ヒゲや鼻毛、爪の手入れ</li>
            </ul>
            <p>
              IBJの「プロフィール・写真撮影のコツ」でも、お見合い写真で好印象を持ってもらうポイントとして「清潔感」と「自然な笑顔や表情」を挙げています。
            </p>
            <p>
              IBJ結婚みらい研究所が2026年8月に行った調査では、「初デートで清潔感がないと感じるポイント」として、女性の回答は「口臭・体臭・香水の強さ」が87.2%、「服のシワ・ヨレ・汚れ」が73.4%、「靴の汚れ・かかとの踏み潰し」が52.3%でした。同じ選択肢での男性の回答（それぞれ61.1%・41.9%・26.7%）を大きく上回っています。初デート前の身だしなみの準備時間の平均は、男性16.6分・女性28.3分でした。この調査は婚活サービス「ブライダルネット」の会員379名（うち女性109人）を対象としたもので、結婚相談所の会員に限った結果ではない点にご留意ください。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={IBJ_MALE_URL} {...ext}>IBJ「男性が初めてのお見合いで好印象を与えるポイントと注意すべきこと」</a>（投稿日2019年1月9日と表示）、<a href={IBJ_PROFILE_URL} {...ext}>IBJ「プロフィール・写真撮影のコツ」</a>、<a href={IBJ_SURVEY_URL} {...ext}>IBJ結婚みらい研究所「【夏の服装と婚活調査】男性が見落としがちな「細部」を女性はチェック！」</a>（2026年8月31日公開。調査期間2026年8月17日〜23日、オンライン調査）（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">外見に関する結婚相談所のサポートと費用</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>外見の整え方について、有料オプションや会員特典を公式サイトで案内している例は次のとおりです。金額は公式ページの表示どおりです。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead><tr className="bg-[#FAF7F2] text-left"><th className={th}>結婚相談所・連盟</th><th className={th}>内容</th><th className={th}>費用の表示</th></tr></thead>
                <tbody>
                  {supportRows.map((r) => (
                    <tr key={r.menu} className="border-t border-[#E5DCCF] align-top"><td className={td}><a href={r.url} {...ext}>{r.name}</a></td><td className={cell}>{r.menu}</td><td className={td}>{r.price}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              オーネットは、月1回の個別相談「婚活1on1」でも、写真・プロフィールのブラッシュアップや、ファッション・立ち振る舞いのアドバイスを案内しています。パートナーエージェントの会員特典メニューには、このほか薄毛治療・増毛・ダイエットやボディメイク、メイクレッスンとお見合い写真の撮影などの提携サービスが掲載されています。利用は任意で、当サイトでは各サービスの効果は確認していません。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">出典：<a href={ONET_OPTION_URL} {...ext}>オーネット「オプションサービス」</a>、<a href={ONET_SUPPORT_URL} {...ext}>オーネット「活動サポート」</a>、<a href={PA_OPTION_URL} {...ext}>パートナーエージェント「会員特典メニュー」</a>、<a href={IBJ_PROFILE_URL} {...ext}>IBJ「プロフィール・写真撮影のコツ」</a>（いずれも{CHECKED}確認）。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">結婚相談所を利用する前に確認しておきたいこと</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <p>当サイトでは、入会前の面談などで次の点を確認しておくことをおすすめします。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>プロフィール写真の枚数・撮影時期の規定と、写真を公開する範囲（全会員か、マッチング後か）</li>
              <li>会員検索でお相手が指定できる条件（身長・体重など）と、紹介書や担当者の紹介に写真が含まれるかどうか</li>
              <li>写真撮影・身だしなみのアドバイスが料金に含まれるか、有料オプションか</li>
              <li>お見合い当日の服装について、担当者から案内があるか</li>
            </ul>
            <p>
              入会からお見合い・交際・成婚までの流れは<Link href="/knowledge/flow/" className={lk}>入会から成婚までの流れ</Link>、料金は<Link href="/compare/" className={lk}>24社の料金比較</Link>で紹介しています。
            </p>
            <p className="text-xs text-[#2C2C2C]/55">※掲載情報は変わることがあるため、規定・料金は各社の公式サイトと担当者の案内でご確認ください。</p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">データの範囲と注意点</h2>
          <div className="space-y-4 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <ul className="list-disc pl-6 space-y-2">
              <li>出生動向基本調査の対象は、結婚の意思がある18〜34歳の未婚者です。オーネットは、会員のうち20〜39歳の割合を男性約52%・女性約64%（2026年1月1日現在）と公表しており、結婚相談所では35歳以上の会員も活動しています。会員の傾向とは異なる可能性があります（<a href={ONET_PROFILE_URL} {...ext}>オーネット「会員プロフィール」</a>、{CHECKED}確認）。</li>
              <li>「容姿」は設問上「相手の容姿」とだけ示されており、顔立ち・体型・清潔感などのどれを想定して回答したかは調査からはわかりません。</li>
              <li>結婚相談所の会員に限って容姿の重視度を調べた公的統計、お見合いのお断り理由に容姿が占める割合は、連盟・各社の公開情報では確認できませんでした。</li>
              <li>IBJ結婚みらい研究所の清潔感の調査は、ブライダルネット会員を対象とした調査で、女性の回答者は109人です。目安としてご覧ください。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-light mb-6 border-l-4 border-[#A08447] pl-4 tracking-widest">関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/taikei-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">体型（BMI）と男性の成婚率</Link>
            <Link href="/knowledge/kousui/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">婚活と香水</Link>
            <Link href="/knowledge/omiai-moshikomi/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いは女性から申し込める？</Link>
            <Link href="/knowledge/kekkon-fuan-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">結婚できる気がしない男性の現状</Link>
            <Link href="/knowledge/omiai-shashin-dansei/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合い写真（男性）の決まりと撮影料金</Link>
            <Link href="/knowledge/shincho/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">身長と婚活</Link>
            <Link href="/knowledge/omiai-shitsumon/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">お見合いで聞くこと・控える話題</Link>
            <Link href="/knowledge/income-male-400/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">年収400万円の男性と結婚</Link>
            <Link href="/knowledge/gakureki/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">学歴と婚活</Link>
            <Link href="/knowledge/flow/" className="text-sm border border-[#A08447] text-[#A08447] rounded-full px-5 py-2 hover:bg-[#FAF7F2]">入会から成婚までの流れ</Link>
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

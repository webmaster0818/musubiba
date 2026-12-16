import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import AuthorBox from "@/components/AuthorBox";

// 「婚活 自己分析」。何をどの順で整理するか（書き出しシート）、相談所の面談・診断で扱う項目、条件と対象人数の計算例。
// すべて 2026-12-17 に当サイトが直接取得して確認。
//
// ■ 書き出しシート（sheetRows・TEMPLATE）は当サイトが作成した整理表。公的機関・相談所が配布するものではない。
//
// ■ 相談所など9件の面談（interviewRows）：各公式ページに「聞く・伺う・決める」と書かれた内容だけを5項目に分けて数えた。
//   時期・目標5＝IBJ・IBJメンバーズ・ナレソメ予備校・nikoブライダル・Bridalチューリップ
//   結婚観4＝IBJメンバーズ・パートナーエージェント・ムスベル・nikoブライダル
//   相手の希望8＝ナレソメ予備校を除く8件／婚活状況3＝IBJ・ナレソメ予備校・nikoブライダル／自分の情報2＝ナレソメ予備校・エクセレンス青山
//   行を変えたら title・要点・本文・FAQ の件数も直す。
// ■ 診断（testRows）7件。P!っと縁結びの7問は公式ページの画面表示「1 / 7 問」と設問データで確認。
//   ツヴァイは 403、エン婚活エージェントはメンテナンス中で取得できず、オーネットのWEBチャンステストは実施終了の表示のため対象外。
//
// ■ 第17回出生動向基本調査（2025年・国立社会保障・人口問題研究所）CSV（https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure<番号>.csv、cp932）
//   図表3-3：対象は「いずれ結婚するつもり」の18～34歳未婚者（男性1,259・女性1,388）。重視する・考慮するは割合列。
//     「それ以外」＝（総数−重視−考慮）÷総数（当サイト計算。「あまり関係ない」と不詳の合計）。
//   図表1-3・3-6：同じ対象の割合列。図表1-6・3-1・12-1：18～34歳の未婚者全体（男性1,676・女性1,783）の割合列。
//
// ■ 令和4年就業構造基本調査（総務省・2022年10月1日現在）
//   全国結果 第40表（statInfId=000040077301・fileKind=0）：男女×うち未婚×年齢×従業上の地位「総数」×所得×教育。大卒以上＝大学（卒業者）＋大学院（卒業者）。
//     年収400万円以上＝400～499万円から1500万円以上までの階級を合算。500万円以上も同様。30～39歳＝30～34歳＋35～39歳。
//     男性：2,633,000／大卒以上1,242,600／400万以上1,047,400／500万以上569,800／400万以上かつ大卒以上673,600／500万以上かつ大卒以上413,900
//     女性：1,881,900／787,900／445,700／220,100／312,200／169,100
//     30～44歳・500万以上かつ大卒以上：男性553,400・女性246,000
//   地域結果 第23表（statInfId=000040077603・fileKind=0）：東京圏＝埼玉・千葉・東京・神奈川の合計。30～39歳の未婚の有業者 男性939,300（400万以上497,700）・女性683,100（同230,500）。
//     東京圏以外＝全国−東京圏。男性(1,047,400−497,700)÷(2,633,000−939,300)=32.5%、女性(445,700−230,500)÷(1,881,900−683,100)=18.0%。
//     検算：第23表の全国の値は第40表と一致。

const CHECKED = "2026年12月17日";
const IPSS_URL = "https://www.ipss.go.jp/ps-doukou/j/doukou17/doukou17_gaiyo.html";
const IPSS_DATA_URL = "https://www.ipss.go.jp/ps-doukou/j/db_17/db_17GaiyoBaseData.html";
const CSV = "https://www.ipss.go.jp/ps-doukou/j/db_17/17GaiyoBaseData/JNFS17gaiyoFigure";
const SHUGYO_URL = "https://www.stat.go.jp/data/shugyou/2022/index2.html";
const T40_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040077301&fileKind=0";
const T23_URL = "https://www.e-stat.go.jp/stat-search/file-download?statInfId=000040077603&fileKind=0";
const SUNMARIE_URL = "https://www.sunmarie.co.jp/process1/";
const IBJ_URL = "https://www.ibjapan.com/marriage/p_3832/";
const NIKO_URL = "https://www.niko-bridal.jp/flow";

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" } as const;

const sheetRows = [
  {
    no: "1",
    item: "結婚したい理由",
    ask: "結婚で得たいもの、独身のままで困ること、続けたいことは何か",
    tip: "周囲からの期待と、ご自身の希望を分けて書く",
  },
  {
    no: "2",
    item: "時期",
    ask: "いつまでに結婚したいか。その時期にしたい理由は何か",
    tip: "「何歳まで」ではなく「何年何月ごろ」と書くと、月ごとの活動量を決めやすい",
  },
  {
    no: "3",
    item: "結婚後の暮らし",
    ask: "仕事・住む場所・子ども・家事の分担・お金の管理・親との関わりをどうしたいか",
    tip: "決まっていない項目は「相談して決めたい」と書く",
  },
  {
    no: "4",
    item: "現在の自分",
    ask: "働き方と収入、休日の過ごし方、貯蓄や借入、家族の事情、得意なこと・苦手なこと",
    tip: "長所は「何をしたときに、誰に喜ばれたか」まで書くと、自己PRに使いやすい",
  },
  {
    no: "5",
    item: "これまでの活動",
    ask: "試した方法、会った人数、進みにくかった段階、心地よかった関係と負担だった関係",
    tip: "活動が初めての方は、友人や職場での人間関係を振り返る",
  },
  {
    no: "6",
    item: "お相手の条件",
    ask: "必須・希望・問わないの3つに分ける。それぞれの理由と、広げられる範囲は何か",
    tip: "理由を書けない条件は、いったん「希望」に移す",
  },
  {
    no: "7",
    item: "人数の確認と見直し",
    ask: "必須の条件に当てはまる方は何人いるか。1つ広げると何人増えるか",
    tip: "相談所の無料相談で、希望条件に合う会員数をたずねる",
  },
];

const TEMPLATE = `【婚活の自己分析シート】　記入日：　　年　　月　　日

1. 結婚したい理由
　結婚で得たいもの：
　独身のままで困ること：
　結婚後も続けたいこと：

2. 時期
　結婚したい時期：　　年　　月ごろ　／　理由：

3. 結婚後の暮らし（未定の場合は「相談して決めたい」）
　仕事：　　　　　　住む場所：
　子ども：　　　　　家事の分担：
　お金の管理：　　　親との関わり：

4. 現在の自分
　働き方・収入：　　　　貯蓄・借入：
　休日の過ごし方：
　得意なこと（喜ばれた場面）：
　苦手なこと：

5. これまでの活動
　試した方法・会った人数：
　進みにくかった段階（申し込み・初対面・交際・結婚の話し合い）：
　心地よかった関係／負担だった関係：

6. お相手の条件
　必須：　　　　　　　理由：　　　　　　　広げられる範囲：
　希望：　　　　　　　理由：　　　　　　　広げられる範囲：
　問わない：

7. 人数の確認
　必須の条件に当てはまる人数：　　　　　1つ広げた場合の人数：
　次の見直し日：　　年　　月　　日`;

const interviewRows = [
  {
    name: "IBJ（日本結婚相談所連盟）",
    when: "入会前の無料相談",
    note: "現在の婚活の状況や悩み、いつまでに結婚したいか、どんな人と結婚したいか",
    items: "時期・目標／相手の希望／婚活状況",
    doc: "無料相談の解説",
    url: IBJ_URL,
  },
  {
    name: "IBJメンバーズ",
    when: "活動開始時の婚活プラン設計",
    note: "お相手への希望、結婚観や価値観、いつまでに結婚したいか",
    items: "時期・目標／結婚観／相手の希望",
    doc: "活動の流れ",
    url: "https://www.loungemembers.com/flow",
  },
  {
    name: "パートナーエージェント",
    when: "入会後の活動設計インタビュー",
    note: "理想の相手、結婚観",
    items: "結婚観／相手の希望",
    doc: "ご入会後のプロセス",
    url: "https://www.p-a.jp/service/flow/",
  },
  {
    name: "ムスベル",
    when: "入会時",
    note: "希望条件、思い描いている結婚像",
    items: "結婚観／相手の希望",
    doc: "入会から成婚までの流れ",
    url: "https://www.musbell.co.jp/flow/",
  },
  {
    name: "ナレソメ予備校",
    when: "入会前の相談と、入会後の面談",
    note: "婚活状況やプロフィール。入会後の面談で自己PRのためのインタビューと成婚までの目標設定",
    items: "時期・目標／婚活状況／自分の情報",
    doc: "活動の流れ",
    url: "https://naresome.co.jp/yobiko/service/flow",
  },
  {
    name: "nikoブライダル",
    when: "入会前の無料相談（約90分）",
    note: "これまでの婚活状況や理想の結婚観。希望条件に合う方がどれくらい活動しているかも確認できる。いつまでに結婚するかの目標は会員と一緒に決める",
    items: "時期・目標／結婚観／相手の希望／婚活状況",
    doc: "ご成婚までの流れ",
    url: NIKO_URL,
  },
  {
    name: "Bridalチューリップ",
    when: "入会後の初回面談",
    note: "お相手の希望条件を決め、成婚目標時期から逆算して月のお見合い目標件数を設定",
    items: "時期・目標／相手の希望",
    doc: "公式サイト",
    url: "https://bridal-tulip.info/",
  },
  {
    name: "エクセレンス青山",
    when: "カウンセラーとの面談",
    note: "個性やお相手への希望。ライフスタイルも踏まえて提案",
    items: "相手の希望／自分の情報",
    doc: "公式サイト",
    url: "https://www.excellence-aoyama.jp/",
  },
  {
    name: "P!っと縁結び",
    when: "お相手の紹介時",
    note: "理想の相手の情報",
    items: "相手の希望",
    doc: "ご登録・成婚までの流れ",
    url: "https://pi-enmusubi.pipjapan.co.jp/flow",
  },
];

const countRows = [
  { item: "お相手への希望条件・理想の相手", n: "8件", step: "6" },
  { item: "結婚したい時期・成婚までの目標", n: "5件", step: "2" },
  { item: "結婚観・理想の結婚", n: "4件", step: "1・3" },
  { item: "これまで・現在の婚活状況", n: "3件", step: "5" },
  { item: "自分の個性・プロフィール・生活", n: "2件", step: "4" },
];

const testRows = [
  {
    name: "あいち結婚サポートセンター（愛知県）",
    test: "EQアセスメント（価値観診断テスト）・全112問",
    look: "自分が大事にしている価値観と、お相手に求めている価値観",
    care: "会員向け・受検は任意。受検は1回限りで、回答後の変更はできない",
    url: "https://ai-mari.pref.aichi.jp/faq",
  },
  {
    name: "パートナーエージェント",
    test: "婚活EQ診断（無料の簡易版）・20問",
    look: "気持ちの切り替え方、人との関わり方、結婚の時期の希望など",
    care: "結果と資料はメールで届く。氏名や生年月日などの入力が必要",
    url: "https://www.p-a.jp/form/eq/",
  },
  {
    name: "ムスベル",
    test: "シミュレーション・7問",
    look: "重視する条件、結婚したい時期、婚活の状況、良い人がいたときの行動など",
    care: "設問の後に、氏名・電話番号・メールアドレスなどの入力欄がある",
    url: "https://www.musbell.co.jp/c/diagnose/",
  },
  {
    name: "P!っと縁結び",
    test: "婚活パーソナルタイプ診断・7問",
    look: "婚活での強みと、注意したい傾向",
    care: "結果は画面に表示される",
    url: "https://pi-enmusubi.pipjapan.co.jp/diagnosis-quick",
  },
  {
    name: "ナレソメ予備校",
    test: "マッチグラム診断（10分類）、ラブスタイル診断（6つの愛のスタイル）",
    look: "自分の認知特性と、恋愛や結婚に対する期待・思考の癖",
    care: "入会時の面談やアンケートをもとに結果を受け取る",
    url: "https://naresome.co.jp/yobiko/service/self-discovery",
  },
  {
    name: "リングベル",
    test: "婚活スペック診断（無料）",
    look: "自分の情報とお相手の希望条件から、マッチングの可能性を確認",
    care: "結果は公式LINEで受け取る。価値観の診断ではない",
    url: "https://ringbell-marriage.com/shindan/x",
  },
  {
    name: "フィオーレ",
    test: "自己分析できるシステム（5つの婚活力を5段階で表示）",
    look: "活動履歴をもとにした、伸ばしたい力と課題",
    care: "会員の活動実績を使うため、入会後の振り返りに向く",
    url: "https://www.total-marriage.com/service/seminar/",
  },
];

// 図表3-3 第17回。[重視, 考慮, それ以外]
const condRows = [
  { item: "人がら", m: [78.7, 16.1, 5.2], f: [87.3, 9.4, 3.3] },
  { item: "家事・育児の能力や姿勢", m: [35.3, 53.4, 11.4], f: [68.4, 26.5, 5.0] },
  { item: "仕事への理解と協力", m: [40.0, 46.5, 13.5], f: [53.9, 37.5, 8.6] },
  { item: "容姿", m: [24.5, 59.8, 15.6], f: [24.6, 57.9, 17.6] },
  { item: "共通の趣味", m: [27.4, 48.1, 24.5], f: [24.1, 45.9, 30.0] },
  { item: "経済力", m: [6.9, 48.7, 44.4], f: [39.0, 51.3, 9.7] },
  { item: "職業", m: [5.8, 42.7, 51.5], f: [25.9, 53.9, 20.2] },
  { item: "学歴", m: [3.3, 24.9, 71.8], f: [11.7, 40.7, 47.6] },
];
const pct = (n: number) => `${n.toFixed(1)}%`;

const lifeRows = [
  { q: "結婚の時期の考え方（※）", a: "ある程度の年齢までには結婚するつもり", m: "49.6%", f: "48.9%" },
  { q: "", a: "理想的な相手が見つかるまでは結婚しなくてもかまわない", m: "49.2%", f: "49.9%" },
  { q: "希望する子どもの数（※）", a: "2人", m: "57.3%", f: "53.5%" },
  { q: "", a: "子どもはいらない", m: "16.8%", f: "16.6%" },
  { q: "女性の結婚後の働き方", a: "子どもを持ち、仕事も続ける", m: "39.2%", f: "36.5%" },
  { q: "", a: "いったん退職し、子育て後に再び仕事を持つ", m: "23.1%", f: "21.8%" },
  { q: "", a: "退職し、その後は仕事を持たない", m: "4.2%", f: "10.2%" },
  { q: "家族との関わり方", a: "家庭のためには自分の個性や生き方を半分犠牲にするのは当然だ（賛成）", m: "49.9%", f: "33.0%" },
  { q: "", a: "結婚相手や家族とは別の自分だけの目標を持つべきである（賛成）", m: "85.4%", f: "88.7%" },
];

const calcRows = [
  { c: "30〜39歳の未婚の有業者（出発点）", m: "263.3万人", mp: "100%", f: "188.2万人", fp: "100%" },
  { c: "＋大学・大学院卒", m: "124.3万人", mp: "47.2%", f: "78.8万人", fp: "41.9%" },
  { c: "＋年収400万円以上", m: "104.7万人", mp: "39.8%", f: "44.6万人", fp: "23.7%" },
  { c: "＋年収500万円以上", m: "57.0万人", mp: "21.6%", f: "22.0万人", fp: "11.7%" },
  { c: "＋年収400万円以上、かつ大学・大学院卒", m: "67.4万人", mp: "25.6%", f: "31.2万人", fp: "16.6%" },
  { c: "＋年収500万円以上、かつ大学・大学院卒", m: "41.4万人", mp: "15.7%", f: "16.9万人", fp: "9.0%" },
];

const widenRows = [
  { c: "広げる前（30〜39歳・年収500万円以上・大学・大学院卒）", m: "41.4万人", md: "―", f: "16.9万人", fd: "―" },
  { c: "年収を400万円以上に広げる", m: "67.4万人", md: "＋62.7%", f: "31.2万人", fd: "＋84.6%" },
  { c: "学歴を問わない", m: "57.0万人", md: "＋37.7%", f: "22.0万人", fd: "＋30.2%" },
  { c: "年齢を30〜44歳に広げる", m: "55.3万人", md: "＋33.7%", f: "24.6万人", fd: "＋45.5%" },
];

const TITLE = "婚活の自己分析のやり方｜7項目の書き出しシートと相談所など9件の面談内容、条件別の人数を統計で計算";
const DESCRIPTION =
  "婚活の自己分析で整理する7項目を、書き出しシートと記入の順番で紹介します。相談所など9件が面談で聞く内容、診断7件の比較、結婚相手の条件の全体の割合、条件を絞ったときに対象人数がどう変わるかを、各社公式と公的統計で確認しました。";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/knowledge/jiko-bunseki/" },
};

const faqs = [
  {
    q: "婚活の自己分析は、何から始めればよいですか？",
    a: "当サイトでは、結婚したい理由、時期、結婚後の暮らし、現在の自分、これまでの活動、お相手の条件、人数の確認の順に書き出すことをおすすめしています。お相手の条件から始めると、その条件が必要な理由を説明しにくくなるためです。一度に埋める必要はなく、未定の項目は「相談して決めたい」と書いて先に進みます。",
  },
  {
    q: "結婚相談所の面談では、どのようなことを聞かれますか？",
    a: "当サイトが公式サイトを確認した9件では、お相手への希望が8件、結婚したい時期や目標が5件、結婚観が4件、婚活の状況が3件、ご自身の個性やプロフィールなどが2件で案内されていました。公式サイトに書かれている内容の集計であり、実際の面談ではこのほかの項目を聞かれることもあります。",
  },
  {
    q: "お相手の条件は、どのくらいまで絞ってよいですか？",
    a: "適切な数を示す公的統計は確認できませんでした。目安として、令和4年就業構造基本調査では、30〜39歳の未婚で働いている男性263.3万人のうち、年収500万円以上で大学・大学院卒の方は41.4万人（15.7%）、女性では188.2万人のうち16.9万人（9.0%）です。必須の条件を1つ加えるごとに人数を確認し、譲れる条件は「希望」に移すと調整しやすくなります。",
  },
  {
    q: "価値観診断やEQ診断は、受けたほうがよいですか？",
    a: "必須ではありません。愛知県のあいち結婚サポートセンターも、EQアセスメントの受検は任意としたうえで、AIが紹介する際の判断基準になるため受検を推奨しています。診断ごとに調べる内容が異なるため、結果だけで判断せず、シートに書いた内容と比べる材料としてお使いください。氏名や連絡先の入力が必要な診断もあります。",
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
  mainEntityOfPage: "https://mu-su-bi-ba.com/knowledge/jiko-bunseki/",
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "ホーム", item: "https://mu-su-bi-ba.com/" },
    { "@type": "ListItem", position: 2, name: "結婚相談所の基礎知識", item: "https://mu-su-bi-ba.com/knowledge/" },
    { "@type": "ListItem", position: 3, name: "婚活の自己分析", item: "https://mu-su-bi-ba.com/knowledge/jiko-bunseki/" },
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

export default function KnowledgeJikoBunseki() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <Breadcrumb items={[{ name: "結婚相談所の基礎知識", href: "/knowledge/" }, { name: "婚活の自己分析" }]} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-light mb-8 tracking-wider text-[#2C2C2C]">
          婚活の自己分析のやり方｜7項目の書き出しシートと、条件を絞ったときの人数の確かめ方
        </h1>
        <p className="text-xs text-[#8B8580] mb-6">
          最終更新: {CHECKED}（統計は国立社会保障・人口問題研究所と総務省の公表データ、面談と診断の内容は各社・愛知県の公式サイトで同日に確認。件数・合計・割合の一部は当サイトの集計）
        </p>

        <div className="bg-[#FAF7F2] border border-[#E5DCCF] rounded-2xl p-6 sm:p-7 mb-10">
          <h2 className="text-base font-medium text-[#A08447] mb-4 tracking-widest flex items-center gap-2">
            <span className="inline-block w-1.5 h-5 bg-[#A08447] rounded-full" />自己分析は「理由→時期→暮らし→自分→これまで→相手の条件→人数」の順に書き出します
          </h2>
          <ul className="space-y-2.5 text-sm text-[#2C2C2C]/80 leading-relaxed">
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>整理する項目は7つ</strong>：お相手の条件は6番目に置き、「必須・希望・問わない」の3つに分けます。そのまま使える<a href="#sheet" className={linkCls}>書き出しシート</a>を掲載しています。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>相談所の面談で聞かれること</strong>：確認した9件のうち、お相手への希望が<strong>8件</strong>、結婚したい時期や目標が<strong>5件</strong>、結婚観が<strong>4件</strong>です。シートは面談の準備にも使えます。</span></li>
            <li className="flex gap-2"><span className="text-[#A08447] shrink-0">●</span><span><strong>条件と人数</strong>：30〜39歳の未婚で働いている男性263.3万人のうち、年収500万円以上で大学・大学院卒の方は<strong>41.4万人（15.7%）</strong>です。年収を400万円以上に広げると67.4万人になります。</span></li>
          </ul>
        </div>

        <section className="mb-12">
          <h2 className={h2}>自己分析で整理する7つの項目と順番</h2>
          <div className={bodyCls}>
            <p>
              次の表は、相談所の面談で聞かれる内容と公的統計の調査項目を参考に、当サイトが作成した整理表です。公的機関や相談所が配布しているものではありません。結婚の理由と暮らし方を先に書くと、お相手の条件が本当に必要かどうかを判断しやすくなります。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>順番</th>
                    <th className={th}>項目</th>
                    <th className={th}>書き出すこと</th>
                    <th className={th}>書き方の目安</th>
                  </tr>
                </thead>
                <tbody>
                  {sheetRows.map((r) => (
                    <tr key={r.no} className="border-t border-[#E5DCCF] align-top">
                      <td className={td}>{r.no}</td>
                      <td className={cell}><strong>{r.item}</strong></td>
                      <td className={cell}>{r.ask}</td>
                      <td className={cell}>{r.tip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              お相手の条件をはっきりさせることは、相談所も勧めています。サンマリエは、縁談を頼むときの手順として、「いい人であればどなたでも」といった漠然とした言い方を控え、これだけは優先したいという希望を伝えるよう案内しています。
            </p>
            <p className={src}>
              出典：<a href={SUNMARIE_URL} {...ext}>サンマリエ「「お見合い」の手順」</a>（{CHECKED}確認）。項目・順番・書き方の目安は当サイトが作成したものです。
            </p>
          </div>
        </section>

        <section id="sheet" className="mb-12 scroll-mt-24">
          <h2 className={h2}>そのまま使える書き出しシート</h2>
          <div className={bodyCls}>
            <p>
              メモアプリなどにコピーしてお使いください。すべてを埋める必要はありません。書いた日付を残しておくと、お見合いや交際を経験した後に見直しやすくなります。
            </p>
            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#2C2C2C]/80 bg-[#FAF7F2] border border-[#E5DCCF] rounded-xl p-5 sm:p-6">{TEMPLATE}</pre>
            <p>6番の「お相手の条件」は、次の基準で分けると整理しやすくなります。</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>必須</strong>：満たさないと、3番に書いた暮らしが成り立たないもの。例として、子どもの希望、住む場所、喫煙の有無などがあります。</li>
              <li><strong>希望</strong>：あるとうれしいが、ほかの点で補えるもの。「年収はいくら以上」のような数字の条件は、広げられる範囲もあわせて書きます。</li>
              <li><strong>問わない</strong>：結婚後の暮らしに影響しないもの。検索条件から外す候補になります。</li>
            </ul>
            <p>
              シートには、収入や家族の事情など慎重に扱いたい情報も含まれます。相談所に渡す場合は、必要な項目だけを伝えてください。相談所が情報を共有する範囲は<Link href="/knowledge/kojinjouhou/" className={linkCls}>結婚相談所の個人情報の扱い</Link>でご説明しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚相談所の面談で聞かれること（9件の比較）</h2>
          <div className={bodyCls}>
            <p>
              連盟・結婚相談所の公式サイトで、面談やカウンセリングの際に聞く、または会員と決めると書かれている内容を確認し、5つの項目に分けて数えました。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>聞かれる内容</th>
                    <th className={th}>記載があった件数（9件中）</th>
                    <th className={th}>対応するシートの番号</th>
                  </tr>
                </thead>
                <tbody>
                  {countRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.item}</td>
                      <td className={td}><strong>{r.n}</strong></td>
                      <td className={td}>{r.step}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>連盟・相談所</th>
                    <th className={th}>場面</th>
                    <th className={th}>公式サイトに書かれている内容</th>
                    <th className={th}>当サイトの分類</th>
                    <th className={th}>確認したページ</th>
                  </tr>
                </thead>
                <tbody>
                  {interviewRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.name}</td>
                      <td className={cell}>{r.when}</td>
                      <td className={cell}>{r.note}</td>
                      <td className={cell}>{r.items}</td>
                      <td className={cell}><a href={r.url} {...ext}>{r.doc}</a></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              最も多いのはお相手への希望で、結婚したい時期や目標が続きます。この2つに答えを用意しておくと、面談の時間を活動方針の相談に使いやすくなります。件数は公式サイトの記載によるもので、記載のない項目を面談で聞かないという意味ではありません。
            </p>
            <p className={src}>
              出典：表内の各公式ページ、<a href="https://www.niko-bridal.jp/" {...ext}>nikoブライダル公式サイト</a>（目標設定）、<a href="https://bridal-tulip.info/step.html" {...ext}>Bridalチューリップ「ご成婚までの流れ」</a>（成婚目標時期）（{CHECKED}確認）。掲載順は優劣を示すものではありません。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>価値観診断・EQ診断などの比較（7件）</h2>
          <div className={bodyCls}>
            <p>
              一人で書き出しにくい場合は、相談所や自治体の診断を使う方法もあります。「診断」という名称でも、価値観を調べるもの、条件の合う会員がいるかを確認するもの、活動の課題を調べるものに分かれます。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>運営</th>
                    <th className={th}>診断の名称・設問数など</th>
                    <th className={th}>分かること</th>
                    <th className={th}>利用前の確認点</th>
                  </tr>
                </thead>
                <tbody>
                  {testRows.map((r) => (
                    <tr key={r.name} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}><a href={r.url} {...ext}>{r.name}</a></td>
                      <td className={cell}>{r.test}</td>
                      <td className={cell}>{r.look}</td>
                      <td className={cell}>{r.care}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              シートの1番から4番の確認には価値観や性格の傾向を調べる診断、6番と7番の確認には条件の合う会員を調べる診断が向いています。自治体のシステムについては<Link href="/knowledge/ai-konkatsu-jichitai/" className={linkCls}>自治体のAI婚活</Link>のページで取り上げています。
            </p>
            <p className={src}>
              出典：表内の各公式ページ（{CHECKED}確認）。「分かること」は、公式の説明と公開されている設問をもとに当サイトがまとめました。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>お相手の条件を、全体の割合と比べる</h2>
          <div className={bodyCls}>
            <p>
              「第17回出生動向基本調査」（2025年）では、「いずれ結婚するつもり」と答えた18〜34歳の未婚者に、8つの条件を「重視する」「考慮する」「あまり関係ない」のどれにあたるかたずねています。シートの「必須・希望・問わない」と並べて、ご自身の分け方と比べてみてください。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>条件</th>
                    <th className={th}>男性：重視</th>
                    <th className={th}>男性：考慮</th>
                    <th className={th}>男性：それ以外</th>
                    <th className={th}>女性：重視</th>
                    <th className={th}>女性：考慮</th>
                    <th className={th}>女性：それ以外</th>
                    <th className={th}>ご自身（必須・希望・問わない）</th>
                  </tr>
                </thead>
                <tbody>
                  {condRows.map((r) => (
                    <tr key={r.item} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.item}</td>
                      <td className={td}>{pct(r.m[0])}</td>
                      <td className={td}>{pct(r.m[1])}</td>
                      <td className={td}>{pct(r.m[2])}</td>
                      <td className={td}>{pct(r.f[0])}</td>
                      <td className={td}>{pct(r.f[1])}</td>
                      <td className={td}>{pct(r.f[2])}</td>
                      <td className={td}>（記入欄）</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              「重視する」が半数を超えるのは、男性では人がらの1項目、女性では人がら、家事・育児の能力や姿勢、仕事への理解と協力の3項目です。容姿・共通の趣味・職業・学歴は、男女とも「重視する」が3割に届きません。多くの条件を「必須」に入れている場合は、「希望」に移せるものがないか確認する目安になります。
            </p>
            <p>
              一方で、割合の低い条件を必須にすることが誤りというわけではありません。ご自身の暮らしに欠かせない理由があれば、必須のまま残し、その理由を担当者に伝えてください。各条件をお見合いでどう確かめるかは<Link href="/knowledge/omiai-shitsumon/" className={linkCls}>お見合いで聞くこと・控える話題</Link>でご説明しています。
            </p>
            <p className={src}>
              出典：国立社会保障・人口問題研究所「<a href={IPSS_URL} {...ext}>第17回出生動向基本調査</a>」<a href={`${CSV}3-3.csv`} {...ext}>図表3-3（CSV）</a>（{CHECKED}確認）。男性1,259人・女性1,388人。「それ以外」は「あまり関係ない」と不詳の合計で、公表されている度数から当サイトが計算しました。四捨五入のため、合計が100%にならない場合があります。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>結婚の理由・時期・暮らし方を、全体の割合と比べる</h2>
          <div className={bodyCls}>
            <p>
              シートの1番から3番は、同じ調査の次の質問と比べられます。「女性の結婚後の働き方」は、女性がご自身の理想として選んだ割合と、男性がパートナーに望むものとして選んだ割合です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>考えること</th>
                    <th className={th}>回答</th>
                    <th className={th}>男性</th>
                    <th className={th}>女性</th>
                  </tr>
                </thead>
                <tbody>
                  {lifeRows.map((r) => (
                    <tr key={r.a} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.q && <strong>{r.q}</strong>}</td>
                      <td className={cell}>{r.a}</td>
                      <td className={td}>{r.m}</td>
                      <td className={td}>{r.f}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              結婚の時期については、年齢を目安にする人と理想の相手を優先する人が、男女ともほぼ半数ずつです。どちらに近いかを書いておくと、活動の期限を決めるかどうかを判断しやすくなります。「家庭のためには自分の個性や生き方を半分犠牲にするのは当然だ」への賛成は、男性が女性を16.9ポイント上回っており、お相手と考えが分かれやすい点といえます。
            </p>
            <p>
              結婚の利点として選ばれた割合が高いのは、男性では「自分の子どもや家族をもてる」と「精神的な安らぎの場が得られる」（いずれも27.0%）、女性では「自分の子どもや家族をもてる」（31.6%）でした。理由が思い浮かばない場合は、こうした選択肢から近いものを選び、ご自身の言葉に直す方法があります。共働きの希望については<Link href="/knowledge/tomobataraki/" className={linkCls}>婚活と共働き</Link>もご覧ください。
            </p>
            <p className={src}>
              出典：<a href={IPSS_URL} {...ext}>第17回出生動向基本調査</a>の<a href={IPSS_DATA_URL} {...ext}>グラフデータ</a> 図表<a href={`${CSV}1-3.csv`} {...ext}>1-3</a>・<a href={`${CSV}1-6.csv`} {...ext}>1-6</a>・<a href={`${CSV}3-1.csv`} {...ext}>3-1</a>・<a href={`${CSV}3-6.csv`} {...ext}>3-6</a>・<a href={`${CSV}12-1.csv`} {...ext}>12-1</a>（{CHECKED}確認）。※印は「いずれ結婚するつもり」と答えた18〜34歳の未婚者、そのほかは18〜34歳の未婚者全体（男性1,676人・女性1,783人）の割合です。主な回答を抜き出しています。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>条件を絞ると、対象人数はどう変わるか（計算例）</h2>
          <div className={bodyCls}>
            <p>
              シートの7番の例として、総務省「令和4年就業構造基本調査」（2022年10月1日現在）から、30〜39歳の未婚で働いている方の人数を、年収と学歴の条件別に集計しました。男性の列は男性の人数、女性の列は女性の人数です。
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>お相手の条件</th>
                    <th className={th}>男性の人数</th>
                    <th className={th}>出発点に対する割合</th>
                    <th className={th}>女性の人数</th>
                    <th className={th}>出発点に対する割合</th>
                  </tr>
                </thead>
                <tbody>
                  {calcRows.map((r) => (
                    <tr key={r.c} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.c}</td>
                      <td className={td}>{r.m}</td>
                      <td className={td}><strong>{r.mp}</strong></td>
                      <td className={td}>{r.f}</td>
                      <td className={td}><strong>{r.fp}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              条件を2つ重ねた人数は、それぞれの割合を掛け合わせた数とは一致しません。男性の大学・大学院卒（47.2%）と年収500万円以上（21.6%）を掛けると10.2%ですが、実際に両方を満たす方は15.7%です。年収と学歴には関連があるためで、この表では掛け算ではなく、両方を満たす方の実際の集計値を使っています。
            </p>
            <p>次に、最も絞った条件から1つだけ広げた場合の人数を比べました。</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm border border-[#E5DCCF]">
                <thead>
                  <tr className="bg-[#FAF7F2] text-left">
                    <th className={th}>広げ方</th>
                    <th className={th}>男性の人数</th>
                    <th className={th}>増え方</th>
                    <th className={th}>女性の人数</th>
                    <th className={th}>増え方</th>
                  </tr>
                </thead>
                <tbody>
                  {widenRows.map((r) => (
                    <tr key={r.c} className="border-t border-[#E5DCCF] align-top">
                      <td className={cell}>{r.c}</td>
                      <td className={td}>{r.m}</td>
                      <td className={td}><strong>{r.md}</strong></td>
                      <td className={td}>{r.f}</td>
                      <td className={td}><strong>{r.fd}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              この例では、男女とも年収の条件を100万円広げたときに最も人数が増えました。どの条件を広げるかは人数だけで決めるものではありませんが、「希望」に分けた条件のうち、広げたときの増え方が大きいものから検討すると効率的です。
            </p>
            <p>
              住む場所の条件でも人数は変わります。30〜39歳の未婚で年収400万円以上の方は、東京圏（埼玉県・千葉県・東京都・神奈川県）に男性49.8万人・女性23.1万人で、全国の男性の47.5%、女性の51.7%を占めます。同じ年代の未婚の有業者に対する割合は、東京圏で男性53.0%・女性33.7%、東京圏以外の合計で男性32.5%・女性18.0%です。お住まいの地域によって、同じ条件でも人数の減り方が異なります。
            </p>
            <p className="font-medium text-[#2C2C2C]">計算の前提</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>対象は仕事をしている方（有業者）のうち、結婚したことのない方です。離別・死別の方と、仕事をしていない方は含みません。</li>
              <li>年収は主な仕事からの年間収入・収益です。副業や資産による収入は含みません。</li>
              <li>恋人がいる方や結婚の意思がない方も含むため、実際に婚活をしている方の人数はこの表より少なくなります。</li>
              <li>標本調査による推計値で、2022年時点の人数です。結婚相談所の会員数ではありません。</li>
            </ul>
            <p>
              実際に会える可能性のある方の人数は、相談所の会員データで確かめられます。IBJは無料相談で確認する項目の一つに「希望条件にマッチする人の数」を挙げ、nikoブライダルは、年齢・地域・趣味・仕事内容などの希望条件に合う方がどれくらい活動しているかを入会前に確認できると案内しています。
            </p>
            <p className={src}>
              出典：総務省「<a href={SHUGYO_URL} {...ext}>令和4年就業構造基本調査</a>」<a href={T40_URL} {...ext}>全国結果 第40表</a>（年収・学歴別）、<a href={T23_URL} {...ext}>地域結果 第23表</a>（東京圏）、<a href={IBJ_URL} {...ext}>IBJ「結婚相談所のカウンセラーと無料相談（カウンセリング）を徹底解説」</a>、<a href={NIKO_URL} {...ext}>nikoブライダル「ご成婚までの流れ」</a>（{CHECKED}確認）。人数の合算・割合・増え方は当サイトの計算です。
            </p>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>自己分析の結果を、婚活で使う方法</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>無料相談で伝える</strong>：1番・2番・6番を短くまとめて伝え、条件に合う会員数と、条件を1つ広げた場合の会員数をたずねます。相談所の種類は<Link href="/knowledge/how-to-choose/" className={linkCls}>結婚相談所の選び方</Link>でご確認いただけます。</li>
              <li><strong>プロフィールに書く</strong>：4番の「得意なこと」と3番の暮らし方は、自己PRの材料になります。掲載項目と書き方は<Link href="/knowledge/ibj-profile/" className={linkCls}>IBJのプロフィール</Link>でご説明しています。</li>
              <li><strong>交際中の話し合いに使う</strong>：3番で「相談して決めたい」とした項目は、交際中に確かめる項目の一覧になります。話し合う時期と内容は<Link href="/knowledge/kari-kousai-kakunin/" className={linkCls}>仮交際で確認すること</Link>をご覧ください。</li>
              <li><strong>定期的に見直す</strong>：お見合いや交際で感じたことをもとに、6番の「必須」と「希望」を入れ替えます。活動の数字から課題を探す方法は<Link href="/knowledge/konkatsu-umakuikanai-josei/" className={linkCls}>婚活がうまくいかない女性へ</Link>で取り上げています。</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>確認できなかった情報</h2>
          <div className={bodyCls}>
            <ul className="list-disc pl-6 space-y-2">
              <li>自己分析をした方としなかった方の、成婚率や活動期間を比べた公的統計</li>
              <li>お相手の条件をいくつまでにするとよいかを示す公的統計</li>
              <li>価値観診断・EQ診断の受検が成婚につながる効果の数値（あいち結婚サポートセンターは、お見合い後の交際成立率が高まると案内していますが、確認したページに数値の記載はありませんでした）</li>
              <li>35歳以上の方が結婚相手の条件をどの程度重視するか（第17回出生動向基本調査の図表3-3は18〜34歳が対象です）</li>
              <li>ツヴァイ・エン婚活エージェントの面談と診断の内容（{CHECKED}の時点で公式サイトを取得できなかったため、比較に含めていません）</li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className={h2}>関連ページ</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/knowledge/how-to-choose/" className={pill}>結婚相談所の選び方</Link>
            <Link href="/knowledge/flow/" className={pill}>結婚相談所の活動の流れ</Link>
            <Link href="/knowledge/ibj-profile/" className={pill}>IBJのプロフィール</Link>
            <Link href="/knowledge/omiai-shitsumon/" className={pill}>お見合いで聞くこと・控える話題</Link>
            <Link href="/knowledge/kari-kousai-kakunin/" className={pill}>仮交際で確認すること</Link>
            <Link href="/knowledge/shumi/" className={pill}>趣味と婚活</Link>
            <Link href="/knowledge/tomobataraki/" className={pill}>婚活と共働き</Link>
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
